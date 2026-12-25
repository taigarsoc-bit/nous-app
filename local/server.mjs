// Nous pe calculatorul omului: pagina, legile și un AI instalat la el. Nu are nevoie de internet, de abonament sau de altceva
// instalat în afară de Node și de un program cu modele (Ollama sau LM Studio).
//   node server.mjs            pornește și spune adresa de deschis
//   setari.json                (opțional) portul, modelul, câte cuvinte încap; vezi CITESTE-MA.md
import { spawn } from "node:child_process";
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { chat, MULT } from "./chat.mjs";
import { citesteSetari, gaseste, intreaba, undePleaca } from "./model.mjs";
import { tinutPeDisc } from "./tine.mjs";
import { cuModel, trece } from "./trece.mjs";

const AICI = import.meta.dirname;
const FISIERE = {
  "/": ["pagina/index.html", "text/html; charset=utf-8"],
  "/index.html": ["pagina/index.html", "text/html; charset=utf-8"],
  "/nous_atlas.json": ["pagina/nous_atlas.json", "application/json; charset=utf-8"],
  "/invatat.json": ["pagina/invatat.json", "application/json; charset=utf-8"],
  "/lazi.json": ["pagina/lazi.json", "application/json; charset=utf-8"],
};
// Browserul oprește singur orice ar vrea pagina să ia sau să trimită în altă parte decât la serverul ăsta.
const DOAR_AICI =
  "default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src 'self' blob: data:; media-src blob: data:; font-src data:; connect-src 'self' blob: data:; base-uri 'none'; form-action 'none'; frame-ancestors 'none'";
const MAX = { cerere: 30_000_000, text: 240_000, poze: 4 };
const POZA = /^data:image\/(?:jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/;

const json = (r, status, v) => {
  r.writeHead(status, {
    "content-type": "application/json; charset=utf-8",
    "cache-control": "no-store",
  });
  r.end(JSON.stringify(v));
};
const gresit = (status, code, message) =>
  Object.assign(new Error(message), { status, code, aNoastra: true });

async function corp(cerere, max = MAX.cerere) {
  const bucati = [];
  let cat = 0;
  for await (const b of cerere) {
    cat += b.length;
    if (cat > max) throw gresit(413, "prompt_too_large", "cererea e prea mare");
    bucati.push(b);
  }
  return Buffer.concat(bucati);
}
const corpJson = async (cerere) => {
  try {
    return JSON.parse((await corp(cerere)).toString("utf8"));
  } catch (e) {
    if (e.aNoastra) throw e;
    throw gresit(400, "invalid_request", "cererea nu e JSON");
  }
};

// Doar de pe calculatorul ăsta: niciun alt site deschis în browser nu poate citi sau întreba, nici cu un nume de domeniu care
// duce aici. Un program de pe calculator nu trimite „origin”, deci trece.
function eDeAici(cerere) {
  const gazda = /^(?:127\.0\.0\.1|localhost|\[::1\])(?::\d+)?$/;
  if (!gazda.test(cerere.headers.host ?? "")) return false;
  const loc = cerere.headers["sec-fetch-site"];
  if (loc && !["same-origin", "none"].includes(loc)) return false;
  const { origin } = cerere.headers;
  return !origin || origin === `http://${cerere.headers.host}`;
}

function mesajele({ messages, images = [], tier = "default", obiect }) {
  if (!Array.isArray(messages) || !messages.length || messages.length > 60)
    throw gresit(400, "invalid_request", "lipsesc mesajele");
  const curate = messages.map((m) => {
    if (
      !["user", "assistant"].includes(m?.role) ||
      typeof m.content !== "string" ||
      !m.content.trim()
    )
      throw gresit(400, "invalid_request", "un mesaj nu e bun");
    return { role: m.role, content: m.content };
  });
  if (curate.at(-1).role !== "user")
    throw gresit(400, "invalid_request", "ultimul mesaj trebuie să fie al omului");
  if (curate.reduce((s, m) => s + m.content.length, 0) > MAX.text)
    throw gresit(413, "prompt_too_large", "textul e prea lung");
  if (!Array.isArray(images) || images.length > MAX.poze || images.some((p) => !POZA.test(p)))
    throw gresit(400, "invalid_request", `cel mult ${MAX.poze} poze, JPG, PNG sau WEBP`);
  return { messages: curate, images, tier, obiect: obiect === true };
}

function pentruChat(q) {
  const { mesaj = "", fisiere = [], inainte = [], imagini = [] } = q ?? {};
  if (typeof mesaj !== "string" || ![fisiere, inainte, imagini].every(Array.isArray))
    throw gresit(
      400,
      "invalid_request",
      "„mesaj” e un text, iar „fisiere”, „inainte” și „imagini” sunt liste",
    );
  if (!mesaj.trim() && !imagini.length && !fisiere.some((f) => f?.text))
    throw gresit(400, "invalid_request", "lipsește mesajul");
  if (inainte.length > 60) throw gresit(413, "prompt_too_large", "discuția e prea lungă");
  if (mesaj.length + fisiere.reduce((s, f) => s + String(f?.text ?? "").length, 0) > MULT)
    throw gresit(413, "prompt_too_large", "textul e prea lung");
  if (imagini.length > MAX.poze || imagini.some((p) => !POZA.test(p)))
    throw gresit(400, "invalid_request", `cel mult ${MAX.poze} poze, JPG, PNG sau WEBP`);
  return q;
}

// Un singur calculator, un singur model: întrebările se răspund pe rând.
function peRand() {
  let coada = Promise.resolve();
  return (lucru) => {
    const acum = coada.then(lucru, lucru);
    coada = acum.catch(() => {});
    return acum;
  };
}

export function porneste({ dosar = AICI, setari = {}, motor, spune = console.log } = {}) {
  const tine = tinutPeDisc(path.join(dosar, "date"));
  const rand = peRand();
  const atlas = JSON.parse(fs.readFileSync(path.join(dosar, "pagina/nous_atlas.json"), "utf8"));
  const lectii = JSON.parse(fs.readFileSync(path.join(dosar, "pagina/invatat.json"), "utf8"));
  const lazi = JSON.parse(fs.readFileSync(path.join(dosar, "pagina/lazi.json"), "utf8"));
  // Omul poate porni sau schimba modelul cât pagina e deschisă: se caută din nou, dar nu la fiecare cerere.
  let stiut = { cand: 0, m: null };
  const modelul = async (proaspat) => {
    if (proaspat || !stiut.m?.model || Date.now() - stiut.cand > 60_000)
      stiut = { cand: Date.now(), m: await gaseste(setari) };
    return stiut.m;
  };
  const cere = async (q, signal) => {
    const m = await modelul();
    if (!m?.model) throw gresit(503, "unavailable", faraModel(m));
    return intreaba(
      { ...q, messages: [{ role: "system", content: motor.SISTEM }, ...q.messages] },
      m,
      { signal, setari },
    );
  };

  // Un drum lung, cu mai multe întrebări: vine un rând la fiecare pas, la urmă rezultatul.
  const peRanduri = async (r, m, face) => {
    const oprit = new AbortController();
    r.on("close", () => oprit.abort());
    r.writeHead(200, {
      "content-type": "application/x-ndjson; charset=utf-8",
      "cache-control": "no-store",
    });
    const linie = (v) => r.write(`${JSON.stringify(v)}\n`);
    const sample =
      m?.model &&
      cuModel(
        (q, { signal, onText }) =>
          rand(async () => {
            let text = "";
            let taiat = false;
            for await (const b of await cere(q, signal)) {
              if (b.d) {
                text += b.d;
                onText?.({ text, delta: b.d });
              }
              if (b.gata) taiat = b.taiat;
            }
            return { text, taiat };
          }),
        { vede: m.vede, signal: oprit.signal, scurt: setari.scurt !== false },
      );
    try {
      linie({ gata: await face(sample || null, linie) });
    } catch (e) {
      linie({ error: { code: e.code ?? "unavailable", message: e.message } });
    }
    r.end();
  };
  // Ce ține pagina minte despre omul ăsta, pe calculatorul lui: și chemat din alt program, Nous îl știe.
  const despreMine = () =>
    tine.documente().find(([drum]) => /^data\/users\/[^/]+\/despre-mine$/.test(drum))?.[1].randuri;

  const RUTE = {
    async "GET /api/nous"(_, r) {
      const m = await modelul(true);
      json(r, 200, {
        are: !!m?.model,
        images: !!m?.vede,
        disc: true,
        // „"scurt": false” în setari.json: modelul primește toate legile, ca în claude.ai
        scurt: setari.scurt !== false,
        cine: m?.model
          ? `${undePleaca(m) ? `Ce trimiți pleacă de pe calculator la ${undePleaca(m)}: citește ${m.model}` : `Ce trimiți rămâne pe calculatorul tău: citește ${m.model}, prin ${m.program}`}${m.vede ? "" : ". Modelul ăsta nu vede poze"}.`
          : faraModel(m),
      });
    },
    async "POST /api/nous"(cerere, r) {
      const q = mesajele(await corpJson(cerere));
      const m = await modelul();
      if (!m?.model) throw gresit(503, "unavailable", faraModel(m));
      const oprit = new AbortController();
      r.on("close", () => oprit.abort());
      r.writeHead(200, {
        "content-type": "application/x-ndjson; charset=utf-8",
        "cache-control": "no-store",
      });
      const linie = (v) => r.write(`${JSON.stringify(v)}\n`);
      linie({ gandeste: true });
      await rand(async () => {
        if (oprit.signal.aborted) return;
        try {
          for await (const bucata of await cere(q, oprit.signal)) linie(bucata);
        } catch (e) {
          if (!oprit.signal.aborted)
            linie({ error: { code: e.code ?? "unavailable", message: e.message } });
        }
      });
      r.end();
    },
    async "POST /api/local"(cerere, r) {
      const { text } = await corpJson(cerere);
      if (typeof text !== "string" || !text.trim())
        throw gresit(400, "invalid_request", "lipsește textul");
      const { reply, findings } = motor.readTurn(text.slice(0, 4_000), "");
      json(r, 200, { text: reply, legi: findings.map(({ entry }) => entry.id) });
    },
    // Ce legi și învățături se potrivesc cu un text: pentru alt AI sau alt program, ca să scrie știindu-le.
    async "POST /api/legi"(cerere, r) {
      const { text, cate = 8 } = await corpJson(cerere);
      if (typeof text !== "string" || !text.trim())
        throw gresit(400, "invalid_request", "lipsește textul");
      const P = motor.incarca(atlas, lectii, lazi);
      const k = Math.min(20, Number(cate) || 8);
      const ask = text.slice(0, 8_000);
      json(r, 200, {
        legi: P.hLaws(ask, atlas, k).map((e) => ({
          id: e.id,
          titlu: e.title,
          pe_scurt: e.summary,
          cum_o_folosesti: e.design,
          unde_nu_tine: e.limits,
          statut: e.st,
        })),
        la_zi: P.hLaZi(ask, k).map(({ tema, unde, cand, cuvinte, intrebari, ...x }) => x),
      });
    },
    // Un material întreg, prin tot filtrul, fără pagină. Durează minute: vine un rând la fiecare pas, la urmă rezultatul.
    async "POST /api/trece"(cerere, r) {
      const { tot = false, imagini = [], ...c } = await corpJson(cerere);
      const m = await modelul();
      if (!m?.model) throw gresit(503, "unavailable", faraModel(m));
      await peRanduri(r, m, (sample, linie) =>
        trece(motor.incarca(atlas, lectii, lazi), { ...c, imagini }, sample, {
          tot,
          spune: (pas, stare, vorbe) => linie({ pas, stare, vorbe }),
        }),
      );
    },
    // Orice știe chatul din pagină, pentru alt program: un plan, o campanie, un text, o socoteală. Vezi începutul lui chat.mjs.
    // Fără niciun AI pornit răspunde ce se poate număra, ca pagina.
    async "POST /api/chat"(cerere, r) {
      const q = pentruChat(await corpJson(cerere));
      const m = await modelul();
      await peRanduri(r, m, (sample, linie) =>
        chat(motor.incarca(atlas, lectii, lazi), { despre_mine: despreMine(), ...q }, sample, {
          spune: (pas, gata, din) => linie({ pas, gata: gata || 0, din: din || 0 }),
        }),
      );
    },
    "GET /api/tine"(_, r) {
      json(r, 200, { documente: tine.documente(), poze: tine.pozele() });
    },
    async "PUT /api/tine/document"(cerere, r, cale) {
      json(r, 200, tine.pune(cale.get("p"), await corpJson(cerere)));
    },
    async "PATCH /api/tine/document"(cerere, r, cale) {
      const v = tine.schimba(cale.get("p"), await corpJson(cerere));
      if (v === undefined) throw gresit(404, "invalid_argument", "documentul nu există");
      json(r, 200, v);
    },
    "DELETE /api/tine/document"(_, r, cale) {
      tine.sterge(cale.get("p"));
      json(r, 200, {});
    },
    async "PUT /api/tine/poza"(cerere, r, cale) {
      tine.punePoza(cale.get("id"), cerere.headers["content-type"], await corp(cerere));
      json(r, 200, {});
    },
    "GET /api/tine/poza"(_, r, cale) {
      const p = tine.poza(cale.get("id"));
      if (!p) throw gresit(404, "not_found", "poza nu există");
      r.writeHead(200, { "content-type": p.fel, "cache-control": "no-store" });
      r.end(p.continut);
    },
  };

  const server = http.createServer(async (cerere, r) => {
    try {
      if (!eDeAici(cerere))
        throw gresit(403, "not_granted", "Nous răspunde doar de pe calculatorul ăsta");
      const url = new URL(cerere.url, "http://nous");
      const ruta = RUTE[`${cerere.method} ${url.pathname}`];
      if (ruta) return await ruta(cerere, r, url.searchParams);
      const [fisier, fel] = (cerere.method === "GET" && FISIERE[url.pathname]) || [];
      if (!fisier) throw gresit(404, "not_found", "nu există");
      r.writeHead(200, {
        "content-type": fel,
        "cache-control": "no-cache",
        "content-security-policy": DOAR_AICI,
      });
      fs.createReadStream(path.join(dosar, fisier)).pipe(r);
    } catch (e) {
      if (r.headersSent) return r.end();
      if (!e.aNoastra && !(e instanceof TypeError)) spune(`Nous: ${e.message}`);
      json(r, e.status ?? (e instanceof TypeError ? 400 : 500), {
        error: { code: e.code ?? "unavailable", message: e.message },
      });
    }
  });
  // O trecere întreagă pe un calculator fără placă video ține și o oră.
  server.requestTimeout = 0;
  server.headersTimeout = 60_000;
  return { server, modelul };
}

const faraModel = (m) =>
  m
    ? `${m.program ?? "Ollama"} e pornit, dar nu are niciun model instalat. Vezi pasul 2 din CITESTE-MA.`
    : "Nu găsesc niciun AI pornit pe calculator. Pornește Ollama sau LM Studio, apoi reîncarcă pagina.";

// Portul ocupat (alt program sau Nous deja pornit) nu oprește nimic: îl ia pe următorul.
const asculta = (server, port, incercari = 10) =>
  new Promise((gata, nu) => {
    server.once("error", (e) => {
      if (e.code !== "EADDRINUSE" || !incercari) return nu(e);
      asculta(server, port + 1, incercari - 1).then(gata, nu);
    });
    server.listen(port, "127.0.0.1", () => gata(server.address().port));
  });

// Deschide browserul omului; dacă nu merge, adresa e scrisă mai sus.
function deschide(adresa) {
  const [program, ...cu] =
    process.platform === "win32"
      ? ["cmd", "/c", "start", "", adresa]
      : [process.platform === "darwin" ? "open" : "xdg-open", adresa];
  spawn(program, cu, { stdio: "ignore", detached: true })
    .on("error", () => {})
    .unref();
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    const setari = { ...(await import("./modele.mjs")).default, ...citesteSetari(AICI) };
    const motor = await import("./motor.mjs");
    const { server, modelul } = porneste({ setari, motor });
    const port = await asculta(server, setari.port ?? 8123);
    const m = await modelul();
    console.log(`\nNous e pornit. Deschide în browser:  http://127.0.0.1:${port}\n`);
    console.log(m?.model ? `Răspunde ${m.model}, prin ${m.program}.` : faraModel(m));
    console.log("Lasă fereastra asta deschisă cât lucrezi. O închizi cu Ctrl+C.\n");
    if (process.argv.includes("--deschide")) deschide(`http://127.0.0.1:${port}`);
  } catch (e) {
    console.error(`Nous n-a putut porni: ${e.message}`);
    process.exitCode = 1;
  }
}
