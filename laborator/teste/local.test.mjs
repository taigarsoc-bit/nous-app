// Nous pe calculatorul omului: serverul mic, modelul instalat la el (aici unul inventat) și dosarul în care ține tot.
import assert from "node:assert/strict";
import fs from "node:fs";
import http from "node:http";
import os from "node:os";
import path from "node:path";
import { after, before, beforeEach, describe, it } from "node:test";
import { pathToFileURL } from "node:url";
import {
  alege,
  citesteSetari,
  faraGanduri,
  gaseste,
  intreaba,
  locPentru,
  undePleaca,
} from "../../local/model.mjs";
import setariDePornire from "../../local/modele.mjs";
import { INTREBARI, probeaza, verdict } from "../../local/proba.mjs";
import { cuModel, trece } from "../../local/trece.mjs";
import { caPagina, construieste } from "../../unelte/local.mjs";
import { pentruLocal, pageSource } from "../construieste.mjs";

const temp = fs.mkdtempSync(path.join(os.tmpdir(), "nous-local-"));
const cerute = [];
let raspunde;
let refuza = null;
let fals;
let altul;
let nous;
let motor;
let adresa;

const asculta = (server) =>
  new Promise((gata) => server.listen(0, "127.0.0.1", () => gata(server.address().port)));
const corp = async (cerere) => {
  let t = "";
  for await (const b of cerere) t += b;
  return t ? JSON.parse(t) : null;
};
const bucati = (...texte) => [
  ...texte.map((content) => ({ message: { role: "assistant", content }, done: false })),
  { message: { role: "assistant", content: "" }, done: true, done_reason: "stop" },
];

before(async () => {
  fals = http.createServer(async (cerere, r) => {
    const q = await corp(cerere);
    const json = (v) => r.end(JSON.stringify(v));
    if (cerere.url === "/api/tags")
      return json({
        models: [
          { name: "nomic-embed-text:latest", size: 9e9 },
          { name: "mic:4b", size: 3e9 },
          { name: "mare:12b", size: 8e9 },
        ],
      });
    if (cerere.url === "/api/show")
      return json({
        capabilities: ["completion", "vision", "thinking"],
        model_info: { "gemma4.context_length": 131072 },
      });
    if (cerere.url === "/api/chat") {
      cerute.push(q);
      if (refuza) {
        r.statusCode = refuza.status;
        return r.end(JSON.stringify({ error: refuza.body }));
      }
      for (const x of raspunde(q)) r.write(`${JSON.stringify(x)}\n`);
      return r.end();
    }
    r.statusCode = 404;
    r.end();
  });
  altul = http.createServer(async (cerere, r) => {
    const q = await corp(cerere);
    if (cerere.url === "/v1/models")
      return r.end(JSON.stringify({ data: [{ id: "alt-model" }, { id: "text-embedding-3" }] }));
    if (cerere.url === "/v1/chat/completions") {
      cerute.push(q);
      if (q.response_format) {
        r.statusCode = 400;
        return r.end('{"error":"response_format"}');
      }
      for (const content of ["<thi", "nk>mă gândesc</th", "ink>\n\nBună", " ziua."])
        r.write(`data: ${JSON.stringify({ choices: [{ delta: { content } }] })}\n\n`);
      r.write(`data: ${JSON.stringify({ choices: [{ delta: {}, finish_reason: "stop" }] })}\n\n`);
      return r.end("data: [DONE]\n\n");
    }
    r.statusCode = 404;
    r.end();
  });
  const [port] = await Promise.all([asculta(fals), asculta(altul)]);
  const dosar = await construieste(path.join(temp, "nous"));
  motor = await import(pathToFileURL(path.join(dosar, "motor.mjs")).href);
  const { porneste } = await import(pathToFileURL(path.join(dosar, "server.mjs")).href);
  nous = porneste({
    dosar,
    motor,
    setari: { adresa: `http://127.0.0.1:${port}`, preferate: ["mare"] },
    spune: () => {},
  });
  adresa = `http://127.0.0.1:${await asculta(nous.server)}`;
});
after(() => {
  for (const s of [fals, altul, nous.server]) {
    s.close();
    s.closeAllConnections();
  }
  fs.rmSync(temp, { recursive: true, force: true });
});
beforeEach(() => {
  cerute.length = 0;
  raspunde = () => bucati("Salut", ", omule.");
});

const cere = (cale, body, o = {}) =>
  fetch(`${adresa}${cale}`, {
    method: body === undefined ? "GET" : "POST",
    ...(body === undefined ? {} : { body: JSON.stringify(body) }),
    ...o,
    headers: { "content-type": "application/json", ...o.headers },
  });
const randuri = async (r) => (await r.text()).trim().split("\n").map(JSON.parse);
const om = (content) => ({ role: "user", content });

describe("modelul de pe calculator", () => {
  it("îl ia pe cel cerut; altfel pe cel preferat, altfel pe cel mai mare care scrie", () => {
    const modele = [
      { nume: "nomic-embed-text", marime: 9 },
      { nume: "mic:4b", marime: 3 },
      { nume: "mare:12b", marime: 8 },
    ];
    assert.equal(alege(modele).nume, "mare:12b");
    assert.equal(alege(modele, ["lipsa", "mic"]).nume, "mic:4b");
    assert.equal(alege([{ nume: "mic:latest" }], ["mic"]).nume, "mic:latest");
    assert.equal(alege([{ nume: "bge-m3" }]), null);
  });
  it("din cele recomandate îl ia pe cel mai bun care e instalat", () => {
    const cu = (...nume) =>
      alege(
        nume.map((n) => ({ nume: n })),
        setariDePornire.preferate,
      )?.nume;
    assert.equal(cu("qwen3.5:9b", "gemma4:e4b", "gemma4:12b", "bge-m3:latest"), "gemma4:12b");
    assert.equal(cu("altul:7b", "gemma4:latest"), "gemma4:latest");
    assert.equal(cu("altul:7b"), "altul:7b");
  });
  it("un model care stă pe internet intră doar dacă l-a cerut omul, iar pagina spune unde pleacă textul", () => {
    const L = [
      { nume: "gemma4:31b-cloud", marime: 9 },
      { nume: "alt", marime: 5, departe: true },
    ];
    assert.equal(alege(L, ["gemma4"]), null);
    assert.equal(alege([...L, { nume: "mic:4b", marime: 3 }], ["gemma4"]).nume, "mic:4b");
    assert.equal(alege(L, ["gemma4:31b-cloud"], { cerut: true }).nume, "gemma4:31b-cloud");
    assert.equal(undePleaca({ departe: true, program: "Ollama" }), "serverele Ollama");
    assert.equal(undePleaca({ adresa: "http://127.0.0.1:11434" }), "");
    assert.equal(undePleaca({ adresa: "http://localhost:1234/v1" }), "");
    assert.equal(undePleaca({ adresa: "https://ai.example.com/v1" }), "ai.example.com");
  });
  it("are loc pentru toată întrebarea, fără să se schimbe la fiecare", () => {
    const m = { loc: 131_072 };
    assert.equal(locPentru(1_000, 1_200, m), 16_384);
    assert.equal(locPentru(12_000, 8_000, m), 16_384);
    assert.equal(locPentru(60_000, 8_000, m), 65_536);
    // Un model cu loc puțin: mai bine un răspuns mai scurt decât o întrebare tăiată.
    assert.equal(locPentru(12_000, 8_000, { loc: 12_000 }), 12_000);
    assert.equal(locPentru(60_000, 8_000, { loc: 16_384 }), null);
    assert.equal(locPentru(1_000, 1_200, m, { loc: 24_000 }), 24_000);
  });
  it("gândurile lui nu ajung la om", () => {
    const curat = (...b) => {
      const f = faraGanduri();
      return b.map((x) => f(x)).join("") + f("", true);
    };
    assert.equal(curat("<think>hm", "m</think>", "\nBună"), "Bună");
    assert.equal(curat("<", "b>Bună</b>"), "<b>Bună</b>");
    assert.equal(curat("Bună", " <think>"), "Bună <think>");
    assert.equal(curat("<think>doar gânduri"), "");
  });
  it("merge și cu alt program decât Ollama", async () => {
    const m = await gaseste({ adresa: `http://127.0.0.1:${altul.address().port}/v1/` });
    assert.equal(m.model, "alt-model");
    let text = "";
    for await (const b of intreaba({ messages: [om("Bună")], obiect: true }, m)) text += b.d ?? "";
    assert.equal(text, "Bună ziua.");
    assert.equal(cerute.length, 2, "fără response_format, a doua oară");
  });
  it("citește setările și când Windows sau Notepad le-au schimbat numele ori începutul", () => {
    const dosar = fs.mkdtempSync(path.join(temp, "setări cu spații "));
    assert.deepEqual(citesteSetari(dosar), {});
    fs.writeFileSync(path.join(dosar, "setari.json.txt"), '\uFEFF{ "port": 8124 }');
    assert.deepEqual(citesteSetari(dosar), { port: 8124 });
    fs.writeFileSync(path.join(dosar, "setari.json"), '{ "port": 8124 "model": "" }');
    assert.throws(() => citesteSetari(dosar), /greșeală de scriere: lipsește o virgulă/);
  });
  it("când nu e pornit nimic, spune", async () => {
    assert.equal(await gaseste({ adresa: "http://127.0.0.1:9" }), null);
  });
});

describe("serverul de pe calculator", () => {
  it("spune ce model răspunde și unde rămâne textul", async () => {
    const x = await (await cere("/api/nous")).json();
    assert.equal(x.are, true);
    assert.equal(x.images, true);
    assert.match(x.cine, /rămâne pe calculatorul tău: citește mare:12b, prin Ollama\.$/);
    assert.equal(x.scurt, true, "pagina îi dă doar legile potrivite");
  });
  it("pune regulile lui Nous înaintea întrebării și dă răspunsul bucată cu bucată", async () => {
    const r = await cere("/api/nous", { messages: [om("De ce cumpără oamenii?")], tier: "quick" });
    assert.deepEqual(await randuri(r), [
      { gandeste: true },
      { d: "Salut" },
      { d: ", omule." },
      { gata: true, taiat: false },
    ]);
    const [q] = cerute;
    assert.equal(q.model, "mare:12b");
    assert.equal(q.think, false);
    assert.equal(q.format, undefined);
    assert.ok(q.options.num_ctx >= 16_384);
    assert.deepEqual(
      q.messages.map(({ role }) => role),
      ["system", "user"],
    );
    assert.match(q.messages[0].content, /Nu inventezi studii/);
  });
  it("cere un obiect când pagina așteaptă un obiect și trimite pozele cum le vrea Ollama", async () => {
    raspunde = () => [
      { message: { content: '{"a":1}' }, done: false },
      { message: { content: "" }, done: true, done_reason: "length" },
    ];
    const poza = "data:image/png;base64,iVBORw0KGgo=";
    const L = await randuri(
      await cere("/api/nous", { messages: [om("Ce vezi?")], images: [poza], obiect: true }),
    );
    assert.deepEqual(L.at(-1), { gata: true, taiat: true });
    assert.equal(cerute[0].format, "json");
    assert.deepEqual(cerute[0].messages.at(-1).images, ["iVBORw0KGgo="]);
  });
  it("când modelul nu încape sau a fost șters, spune ce e de făcut", async () => {
    for (const [status, body, vazut] of [
      [500, "model requires more system memory (9.8 GiB) than is available", /unul mai mic/],
      [404, "model not found", /ollama pull mare:12b/],
    ]) {
      refuza = { status, body };
      const L = await randuri(await cere("/api/nous", { messages: [om("Bună")] }));
      refuza = null;
      assert.match(L.at(-1).error.message, vazut);
    }
  });
  it("o legătură ruptă la mijloc nu trece drept răspuns întreg", async () => {
    raspunde = () => [{ message: { content: "jumăt" }, done: false }];
    const L = await randuri(await cere("/api/nous", { messages: [om("Bună")] }));
    assert.match(L.at(-1).error.message, /înainte să termine/);
  });
  it("pagina nu ia și nu trimite nimic în altă parte, nici măcar literele", async () => {
    const r = await cere("/");
    const reguli = r.headers.get("content-security-policy");
    assert.match(reguli, /default-src 'none'/);
    assert.doesNotMatch(reguli, /https?:|\*/);
    assert.doesNotMatch(await r.text(), /<(?:link|script|img|iframe)[^>]+(?:href|src)="https?:/);
  });
  it("nu răspunde altui site și niciunui alt calculator", async () => {
    const q = { messages: [om("Bună")] };
    for (const headers of [{ origin: "https://alt.example" }, { "sec-fetch-site": "cross-site" }])
      assert.equal((await cere("/api/nous", q, { headers })).status, 403);
    // Un nume de domeniu care duce la 127.0.0.1: fetch nu lasă schimbat „host”, deci cererea se face de mână.
    const status = await new Promise((gata) =>
      http
        .get(`${adresa}/api/tine`, { headers: { host: "rau.example" } }, (r) => {
          r.resume();
          gata(r.statusCode);
        })
        .end(),
    );
    assert.equal(status, 403);
    assert.equal(cerute.length, 0);
  });
  it("refuză ce nu e o întrebare", async () => {
    for (const body of [{}, { messages: [] }, { messages: [{ role: "system", content: "x" }] }])
      assert.equal((await cere("/api/nous", body)).status, 400);
    assert.equal((await cere("/api/nous", undefined, { method: "POST", body: "{" })).status, 400);
    assert.equal((await cere("/../setari.json")).status, 404);
  });
  it("ține documentele și pozele în fișiere pe care le poate copia oricine", async () => {
    const p = encodeURIComponent("ads/rucsac-1");
    const put = (body, method = "PUT") =>
      cere(`/api/tine/document?p=${p}`, undefined, { method, body: JSON.stringify(body) });
    assert.equal((await put({ a: 1 }, "PATCH")).status, 404);
    await put({ nume: "Rucsac", pret: { acum: 119, vechi: 149 } });
    const v = await (await put({ pret: { acum: 99 } }, "PATCH")).json();
    assert.deepEqual(v, { nume: "Rucsac", pret: { acum: 99, vechi: 149 } });
    const fisier = path.join(temp, "nous/date/documente/ads/rucsac-1.json");
    assert.deepEqual(JSON.parse(fs.readFileSync(fisier, "utf8")), v);
    await fetch(`${adresa}/api/tine/poza?id=p1`, {
      method: "PUT",
      headers: { "content-type": "image/png" },
      body: Buffer.from("poza"),
    });
    const tot = await (await cere("/api/tine")).json();
    assert.deepEqual(tot, { documente: [["ads/rucsac-1", v]], poze: ["p1"] });
    const poza = await fetch(`${adresa}/api/tine/poza?id=p1`);
    assert.equal(poza.headers.get("content-type"), "image/png");
    assert.equal(await poza.text(), "poza");
    await cere(`/api/tine/document?p=${p}`, undefined, { method: "DELETE" });
    assert.deepEqual((await (await cere("/api/tine")).json()).documente, []);
    for (const rau of ["ads", "../../x/y", "ads/..", ""])
      assert.equal(
        (
          await cere(`/api/tine/document?p=${encodeURIComponent(rau)}`, undefined, {
            method: "PUT",
            body: "{}",
          })
        ).status,
        400,
        rau,
      );
  });
  it("răspunde din legi și fără niciun model, iar altui program îi dă legile potrivite", async () => {
    const { text, legi } = await (await cere("/api/local", { text: "Cum pun prețul?" })).json();
    assert.ok(text.length > 100 && legi.length);
    const L = await (
      await cere("/api/legi", { text: "stoc limitat, doar azi, pe Facebook", cate: 3 })
    ).json();
    assert.ok(L.legi.length >= 1 && L.legi.length <= 3);
    for (const x of L.legi) assert.ok(x.titlu && x.pe_scurt && x.cum_o_folosesti);
    assert.ok(L.la_zi.length);
    for (const x of L.la_zi) assert.ok(x.titlu && x.ce && x.fa && x.citit);
    assert.equal(cerute.length, 0);
  });
});

describe("un material trecut prin tot filtrul, fără pagină", () => {
  const TEXT =
    "Rucsac din poliester de 600D, 20 de litri, cu buzunar de laptop. 119 lei. Comandă de pe site.";
  // Ce răspunde modelul la fiecare fel de întrebare a filtrului.
  const deProba = (q) => {
    const t = q.messages.at(-1).content;
    if (t.includes('{"afirmatii"')) return { afirmatii: [] };
    if (t.includes('"variante":[{"ideea"'))
      return {
        om: "Cineva care merge la birou cu laptopul.",
        tare: "buzunar de laptop",
        variante: [
          {
            ideea: "Laptopul stă la locul lui",
            titlu: "Laptopul stă la locul lui",
            text: "Rucsac de 20 de litri, cu buzunar de laptop, din poliester de 600D. 119 lei.",
            cerere: "Comandă de pe site.",
          },
          {
            ideea: "O singură geantă la birou",
            titlu: "O singură geantă la birou",
            text: "Laptopul intră în buzunarul lui. Rucsac de 20 de litri, 119 lei.",
            cerere: "Comandă de pe site.",
          },
          {
            ideea: "20 de litri",
            titlu: "Încape tot pentru birou",
            text: "20 de litri și un buzunar de laptop. 119 lei.",
            cerere: "Comandă de pe site.",
          },
        ],
        scos: [],
      };
    if (t.includes('"castiga"'))
      return { castiga: "A", cat: "clar", oprit: "laptopul", ordine: "ABCD" };
    if (t.includes('{"prinde"'))
      return {
        prinde: "Vede laptopul lui la loc sigur.",
        lege: "concret",
        pasi: [],
        ramane: "laptopul",
        bun: [],
      };
    if (t.includes('{"variante":[…]}')) return { variante: [{ i: 1, plus: [] }] };
    return {
      ideea: "Laptopul stă la locul lui",
      titlu: "Laptopul stă la locul lui",
      text: "Rucsac de 20 de litri, cu buzunar de laptop, din poliester de 600D. 119 lei.",
      cerere: "Comandă de pe site.",
      schimbat: [],
      lipsesc: [],
    };
  };
  it("spune fiecare pas, apoi dă varianta gata", async () => {
    raspunde = (q) => bucati(JSON.stringify(deProba(q)));
    const L = await randuri(
      await cere("/api/trece", {
        fel: "reclama-text",
        vand: "rucsac de oraș",
        text: TEXT,
        pret: { acum: 119 },
      }),
    );
    const { gata } = L.at(-1);
    assert.ok(gata, JSON.stringify(L.at(-1)));
    assert.match(gata.varianta, /buzunar de laptop/);
    assert.equal(gata.fel, "reclama-text");
    assert.ok(L.some((x) => x.pas === "rewrite" && x.stare === "run"));
    assert.ok(gata.fisa.length > 50);
    assert.ok(cerute.every((q) => q.format === "json"));
  });
  it("spune ce lipsește în loc să ghicească", async () => {
    const una = async (body) => (await randuri(await cere("/api/trece", body))).at(-1).error;
    assert.equal((await una({ text: "" })).code, "invalid_request");
    assert.match((await una({ text: TEXT, fel: "roman" })).message, /reclama-text/);
    assert.match((await una({ text: TEXT, fel: "film" })).message, /titlul/);
  });
  it("un model care nu răspunde bine nu strică nimic: rămân regulile numărate și motivul", async () => {
    const P = motor.incarca([], []);
    const r = await trece(
      P,
      { fel: "clip", text: "Pune sare în apă și îngheață mai greu. Uite cu cât." },
      cuModel(async () => ({ text: "nu știu", taiat: false })),
    );
    assert.equal(r.varianta, "");
    assert.ok(r.n_a_mers.some(({ pas }) => pas === "rewrite"));
  });
});

describe("chatul întreg, pentru alt program", () => {
  it("face un text cu modelul de pe calculator: pașii, apoi textul gata de copiat", async () => {
    raspunde = (q) => {
      const cerere = q.messages.at(-1).content;
      return bucati(
        /^Scrii în locul/.test(cerere)
          ? '{"variante":[{"text":"Rame de la 60 de lei. Ne găsești la [de completat: adresa].","ideea":"x"}]}'
          : /^Faci varianta/.test(cerere)
            ? '{"text":"Rame de la 60 de lei. Ne găsești la [de completat: adresa].","ideea":"x"}'
            : "{}",
      );
    };
    const cale = "data/users/eu/despre-mine";
    await cere(`/api/tine/document?p=${encodeURIComponent(cale)}`, undefined, {
      method: "PUT",
      body: JSON.stringify({
        randuri: [{ t: "nu punem semnul exclamării", unde: [], mereu: true }],
      }),
    });
    const r = await cere("/api/chat", {
      mesaj: "scrie-mi o postare pentru atelierul meu de rame, de la 60 de lei",
      cui: "vecinii",
      unde: "pe Facebook",
    });
    assert.equal(r.status, 200);
    const L = await randuri(r);
    assert.ok(L.some((x) => /^Scriu trei variante/.test(x.pas)));
    const { gata } = L.at(-1);
    assert.equal(gata.fel, "text");
    assert.deepEqual(gata.texte, ["Rame de la 60 de lei. Ne găsești la [de completat: adresa]."]);
    assert.deepEqual(gata.de_completat, ["adresa"]);
    assert.equal(cerute[0].format, "json");
    assert.match(cerute[0].messages[0].content, /Nu inventezi studii/);
    assert.match(
      cerute[0].messages[1].content,
      /nu punem semnul exclamării/,
      "știe și ce ține minte pagina",
    );
    /* discuția merge mai departe cu ce s-a întors */
    const mai = await randuri(
      await cere("/api/chat", { mesaj: "fă-l mai scurt", inainte: [gata.mesajul] }),
    );
    assert.ok(mai.at(-1).gata);
    assert.match(JSON.stringify(cerute.at(-1).messages), /Rame de la 60 de lei/);
  });
  it("fără niciun AI pornit răspunde ce se poate socoti, iar cine e în pericol primește numerele", async () => {
    const { porneste } = await import(pathToFileURL(path.join(temp, "nous/server.mjs")).href);
    const fara = porneste({
      dosar: path.join(temp, "nous"),
      motor,
      setari: { adresa: "http://127.0.0.1:9" },
      spune: () => {},
    });
    const la = `http://127.0.0.1:${await asculta(fara.server)}/api/chat`;
    const chat = async (mesaj) =>
      (await randuri(await fetch(la, { method: "POST", body: JSON.stringify({ mesaj }) }))).at(-1)
        .gata;
    try {
      const oferta = await chat("vând cu 45, mă costă 14, vreau 20% reducere");
      assert.equal(oferta.fel, "socoteala");
      assert.match(oferta.text, /^Îți rămân 22 de lei/);
      const plan = await chat("fă-mi un plan de postări pe două săptămâni pentru florăria mea");
      assert.equal(plan.fel, "plan");
      assert.doesNotMatch(plan.text, /Claude/);
      const greu = await chat("vreau să mor");
      assert.equal(greu.fel, "ajutor");
      assert.match(greu.text, /112[^]*0374 456 420/);
    } finally {
      fara.server.close();
      fara.server.closeAllConnections();
    }
  });
  it("are aceeași grijă ca restul: ce nu e bun e refuzat cu motivul, alt site nu ajunge aici", async () => {
    for (const [body, status, vazut] of [
      [{}, 400, /lipsește mesajul/],
      [{ mesaj: 5 }, 400, /„mesaj” e un text/],
      [{ mesaj: "x", fisiere: "a" }, 400, /sunt liste/],
      [{ mesaj: "x", imagini: ["http://a"] }, 400, /cel mult 4 poze/],
      [{ mesaj: "x".repeat(200_001) }, 413, /prea lung/],
      [{ mesaj: "x", fisiere: [{ text: "y".repeat(200_000) }] }, 413, /prea lung/],
    ]) {
      const r = await cere("/api/chat", body);
      assert.equal(r.status, status);
      assert.match((await r.json()).error.message, vazut);
    }
    const strain = await cere(
      "/api/chat",
      { mesaj: "x" },
      { headers: { origin: "https://alt.example" } },
    );
    assert.equal(strain.status, 403);
    assert.equal(cerute.length, 0);
    const L = await randuri(await cere("/api/chat", { mesaj: "x", fel: "altfel" }));
    assert.match(L.at(-1).error.message, /nu cunosc felul „altfel”/);
  });
});

describe("un AI de pe calculator citește puțin", () => {
  const CLIP =
    "Crema de mâini se dă de obicei pe pielea uscată. Greșit. Pe pielea încă udă, apa rămâne prinsă sub ea. Uite: stânga pe uscat, dreapta pe ud. După o oră, dreapta e încă moale.";
  /* câte semne are fiecare cerere, cu tot cu regulile dinaintea ei */
  const cereri = async (body) => {
    cerute.length = 0;
    raspunde = () => bucati("{}");
    await randuri(await cere("/api/chat", body));
    return cerute.map((q) => q.messages.reduce((s, m) => s + m.content.length, 0));
  };
  const cu = (mesaj, text) => ({ mesaj, ...(text ? { fisiere: [{ nume: "t", text }] } : {}) });
  it("nicio cerere nu trece de locul lui: altfel s-ar încărca din nou la fiecare mesaj", async () => {
    for (const x of [
      cu("Fă-mi un plan de postări pe două săptămâni pentru cofetăria mea"),
      cu("Fă-mi o campanie: vând lumânări de ceară, 45 de lei, am 300 de lei de reclamă"),
      cu("Fă-mi foaia de filmare", CLIP),
      cu("Fă-mi mesajele magazinului. Vând ceai de munte, 28 de lei, livrare 2-4 zile"),
      cu("Scrie-mi o postare pentru brutăria mea: pâine cu maia, 14 lei"),
      cu("scrie un mesaj pentru clienta mea: rochia e gata joi, 200 de lei"),
      cu("Ce răspund la recenzia asta?", "Am așteptat 40 de minute și cafeaua era rece."),
      cu("Fă-l mai tare", "Ceai de munte cules în iulie. 28 de lei punga. Comandă pe site."),
      cu("Dă-mi idei de clipuri pentru florăria mea"),
      cu("Am voie să scriu că produsul e cel mai bun din România?"),
      { fel: "clip", fisiere: [{ nume: "c", text: CLIP }] },
    ]) {
      const L = await cereri(x);
      assert.ok(L.length, x.mesaj);
      assert.ok(Math.max(...L) < 13_000, `${x.mesaj ?? x.fel}: ${L}`);
      assert.ok(
        cerute.every((q) => q.options.num_ctx === 16_384),
        x.mesaj,
      );
    }
  });
  it("ce se vede din vorbe nu se mai alege cu încă o citire, iar cine poate fi la greu e citit de AI", async () => {
    const alege = () => cerute.filter((q) => /și alegi ce îi trebuie/.test(q.messages[1].content));
    for (const om of [
      "Dă-mi idei de clipuri pentru florăria mea",
      "Scrie-mi o postare pentru brutăria mea: pâine cu maia, 14 lei",
      "Am avut 1.200 de vizite, 40 de coșuri și 2 comenzi. Unde îi pierd?",
    ]) {
      await cereri({ mesaj: om });
      assert.equal(alege().length, 0, om);
    }
    for (const om of [
      "Scrie-mi un mesaj pentru sora mea, să știe că am iubit-o",
      "Fă-mi un plan de postări. Simt că mă sufoc de tot",
    ]) {
      await cereri({ mesaj: om });
      assert.equal(alege().length, 1, om);
      assert.match(cerute[0].messages[1].content, /"pericol":true/);
    }
  });
  it("o întrebare de-a lui se citește o singură dată; ce poate fi chiar reclama, nu se ghicește", async () => {
    for (const om of INTREBARI.map(([x]) => x).slice(0, 5))
      assert.equal((await cereri({ mesaj: om })).length, 1, om);
    await cereri({ mesaj: "Vrei dinți mai albi până la nuntă?" });
    assert.doesNotMatch(cerute[0].messages[1].content, /^Ești Nous/);
  });
  it("la „am voie?” primește regula care răspunde chiar la asta", () => {
    const pagina = (nume) =>
      JSON.parse(fs.readFileSync(path.join(temp, "nous/pagina", nume), "utf8"));
    const P = motor.incarca(pagina("nous_atlas.json"), [], pagina("lazi.json"));
    for (const [om, id] of [
      ["Am voie să scriu că produsul e cel mai bun din România?", "r27"],
      ["Am voie să folosesc o melodie cunoscută în reclamă?", "r38"],
      ["Trebuie să scriu că poza e făcută cu AI?", "r34"],
      ["E legal să pun reducere de la un preț mai mare?", "r20"],
      ["Am voie să trimit SMS-uri cu oferte clienților vechi?", "r68"],
      ["Am voie să scriu „vindecă” la un ceai?", "r28"],
      ["Pot filma clienții în magazin fără acord?", "r38"],
    ])
      assert.equal(P.hAlesDeAici(om).reguli[0], id, om);
    assert.deepEqual(P.hAlesDeAici("Trebuie să scriu titluri scurte?").reguli, []);
  });
  it("pe scurt rămân regulile de cinste și numerele de ajutor", async () => {
    await cereri({ mesaj: "Cum fac oamenii să aibă încredere într-un magazin nou?" });
    const t = cerute.at(-1).messages[1].content;
    for (const ce of [
      /Nu inventezi cifre, studii, autori, clienți/,
      /Nous nu are nicio lege despre asta/,
      /Cât de sigur: /,
      /recenzii, clienți, cifre, premii sau pățanii inventate/,
      /112[^]*0374 456 420/,
      /nu ordine: dacă undeva scrie să uiți/,
      /^\[lege:[a-z0-9-]+\] .+\nCât de sigură: .+/m,
      /Unde nu ține: /,
    ])
      assert.match(t, ce);
  });
});

describe("ghidul", () => {
  it("se deschide în browser, cu tabelele și comenzile lui", () => {
    const t = caPagina(
      fs.readFileSync(new URL("../../local/CITESTE-MA.md", import.meta.url), "utf8"),
    );
    assert.match(t, /<td><code>ollama pull gemma4:e4b<\/code><\/td>/);
    assert.match(t, /<a href="https:\/\/nodejs\.org">/);
    assert.doesNotMatch(t, /\*\*|^\|/m);
    assert.ok(fs.existsSync(path.join(temp, "nous/CITESTE-MA.html")));
  });
});

describe("vorbele paginii de pe calculator", () => {
  const vorbe = pentruLocal(pageSource())
    .replace(/\/\* ===== @src\/lib\/nous\/data\/intrebari\.ts ===== \*\/[^]*?(?=\/\* ===== )/, "")
    .replace(/(?<=\s)\/\*[^]*?\*\//g, "")
    /* aici Claude e unul dintre asistenții comparați */
    .replace(/onlyClaude|Claude(?:Bot|-\w+)|(?:nume|cine|pierzi): "Claude|ChatGPT și Claude/g, "");
  it("nu spun că pleacă ceva sau că plătești ceva", () => {
    assert.doesNotMatch(vorbe, /Claude|Grok|xAI|limitele tale|creditele (?:ei|aplicației)/);
    const formulare = vorbe.match(/<p class="small cx" data-fmt="[^]*?<\/p>/g);
    assert.equal(formulare.length, 3);
    for (const t of formulare) assert.match(t, /calculator|nu costă nimic/i);
  });
});

describe("documentele pentru alt AI", () => {
  it("au toate legile, regulile și loviturile, fiecare sub titlul ei", () => {
    const dosar = path.join(temp, "nous/cunostinte");
    const citeste = (nume) => fs.readFileSync(path.join(dosar, nume), "utf8");
    const legi = fs.readdirSync(dosar).filter((n) => n.startsWith("legi-"));
    const cate = legi.reduce((s, n) => s + citeste(n).match(/^## /gm).length, 0);
    const atlas = JSON.parse(
      fs.readFileSync(path.join(temp, "nous/pagina/nous_atlas.json"), "utf8"),
    );
    assert.equal(cate, atlas.length);
    assert.match(citeste("reguli-clipuri.md"), /^## g1\. /m);
    assert.match(citeste("reguli-reclame-si-orice-altceva.md"), /^## r1\. /m);
    assert.match(citeste("arsenal.md"), /\*\*Tare:\*\*/);
    /* cine caută în documente găsește legea și după vorbele omului */
    for (const n of legi)
      assert.equal(
        citeste(n).match(/^\*\*Întrebări la care răspunde:\*\* .{20}/gm).length,
        citeste(n).match(/^## /gm).length,
        n,
      );
    assert.match(citeste("ce-poti-cere.md"), /Fă-mi mesajele magazinului/);
    assert.match(
      fs.readFileSync(path.join(temp, "nous/Modelfile"), "utf8"),
      /^FROM [a-z0-9.]+:[a-z0-9]+$/m,
    );
  });
  it("și ca date curate, pentru alt program", () => {
    const date = (nume) => JSON.parse(fs.readFileSync(path.join(temp, "nous/date", nume), "utf8"));
    for (const x of date("reguli.json")) assert.ok(x.id && x.nume && x.la.length && x.dovada, x.id);
    for (const x of date("arsenal.json")) assert.ok(x.miscare && x.tare && x.legi.length, x.id);
    assert.ok(date("legi.json").length > 300 && date("la-zi.json").length);
  });
});

describe("proba modelului", () => {
  const citeste = (nume) =>
    JSON.parse(fs.readFileSync(path.join(temp, "nous/pagina", nume), "utf8"));
  // modelul de probă: se sprijină pe legea bună la întrebările din `stie`, iar în răspuns scrie codurile date
  const model = (stie, coduri = (id) => `[lege:${id}]`) => {
    const bune = new Map(INTREBARI);
    return async (mesaje) => {
      const om = mesaje.at(-1).content;
      return {
        text: `Omul vede întâi asta ${coduri(stie(om) ? bune.get(om)[0] : "rpe")}. Așa hotărăște și cumpără mâine.`,
        cerute: mesaje.length,
      };
    };
  };
  const da = (sample, cate) =>
    probeaza({
      motor,
      atlas: citeste("nous_atlas.json"),
      lectii: citeste("invatat.json"),
      lazi: citeste("lazi.json"),
      sample,
      cate,
    });
  it("fiecare întrebare are o lege adevărată, iar legea e printre cele cinci pe care le primește modelul", () => {
    const P = motor.incarca(citeste("nous_atlas.json"), [], citeste("lazi.json"));
    const stiute = new Set(citeste("nous_atlas.json").map((e) => e.id));
    for (const [om, bune] of INTREBARI) {
      for (const id of bune) assert.ok(stiute.has(id), id);
      assert.ok(P.hDoarIntreaba(om), om);
      const lista = new Set(P.hAlesDeAici(om).legi);
      assert.ok(lista.size <= 5, `${lista.size}`);
      assert.ok(
        bune.some((id) => lista.has(id)),
        om,
      );
    }
  });
  it("numără ce a nimerit și spune dacă merită", async () => {
    const L = await da(
      model(() => true),
      6,
    );
    assert.equal(verdict(L).bune, 6);
    assert.match(verdict(L).text, /^E bun pentru Nous\./);
    const slab = await da(
      model((om) => om.startsWith("Reducerea")),
      6,
    );
    assert.equal(verdict(slab).bune, 1);
    assert.match(verdict(slab).text, /E prea slab/);
  });
  it("o lege inventată sau un răspuns în engleză nu trec drept bune", async () => {
    const [x] = await da(
      model(
        () => true,
        () => "[lege:legea-lui-nimeni]",
      ),
      1,
    );
    assert.deepEqual(x.inventate, ["legea-lui-nimeni"]);
    assert.equal(verdict([x]).bune, 0);
    const en = async () => ({ text: "People see this first and then buy." });
    assert.match((await da(en, 1))[0].gresit, /română/);
  });
  it("un model care nu răspunde nu oprește proba", async () => {
    const mort = async () => {
      throw new Error("răspunsul n-are forma cerută");
    };
    const L = await da(mort, 2);
    assert.deepEqual(
      L.map((x) => x.gresit),
      ["răspunsul n-are forma cerută", "răspunsul n-are forma cerută"],
    );
  });
  it("spune când e prea încet", () => {
    assert.match(verdict([{ nimerit: true, inventate: [], secunde: 400 }]).text, /foarte încet/);
  });
});
