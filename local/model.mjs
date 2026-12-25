// Vorbește cu un AI instalat pe calculatorul omului: Ollama, LM Studio, llama.cpp sau orice alt program care răspunde la
// „/v1/chat/completions”. Nimic nu pleacă din calculator: dacă omul nu scrie el altă adresă în setari.json, se caută doar
// la 127.0.0.1.
import fs from "node:fs";
import http from "node:http";
import https from "node:https";
import path from "node:path";

const LOCURI = [
  { fel: "ollama", adresa: "http://127.0.0.1:11434" },
  { fel: "openai", adresa: "http://127.0.0.1:1234", nume: "LM Studio" },
  { fel: "openai", adresa: "http://127.0.0.1:8080", nume: "llama.cpp" },
  { fel: "openai", adresa: "http://127.0.0.1:1337", nume: "Jan" },
];
// Nu scriu: caută, traduc în numere sau aud.
const NU_SCRIU = /embed|rerank|bge-|nomic|minilm|e5-|whisper|tts|guard|ocr/i;

// O întrebare a lui Nous are mii de cuvinte. Cu locul obișnuit al lui Ollama, începutul ei s-ar tăia fără niciun semn, iar
// modelul ar răspunde fără reguli. Locul rămâne același de la o întrebare la alta: la o schimbare, modelul s-ar încărca din nou.
const LOC = [16_384, 32_768, 65_536, 131_072];
const RASPUNS = { quick: 1_200, default: 8_000, complex: 10_000 };
// În română, o bucată de text a unui model are vreo 2,6 litere; aici se socotește mai strâns, ca să nu se taie nimic.
const LITERE_PE_BUCATA = 2.4;

const json = async (adresa, o = {}, ms = 2_500) => {
  const r = await fetch(adresa, { ...o, signal: AbortSignal.timeout(ms) }).catch(() => null);
  return r?.ok ? r.json().catch(() => null) : null;
};
const post = (body) => ({
  method: "POST",
  headers: { "content-type": "application/json" },
  body: JSON.stringify(body),
});

// Unele modele din Ollama nu stau pe calculator: „cloud” înseamnă că textul pleacă la serverele lor. Nous îl ia doar dacă
// omul l-a scris chiar el în setări, iar pagina îi spune unde pleacă textul.
export const inAltaParte = ({ nume = "", departe = false }) => departe || /[:-]cloud$/i.test(nume);
// Setările omului. Windows ascunde sfârșitul numelor, deci fișierul poate ajunge „setari.json.json” sau „setari.json.txt”, iar
// Notepad poate pune la început un semn care nu se vede.
export function citesteSetari(dosar) {
  const nume = ["setari.json", "setari.json.json", "setari.json.txt"].find((n) =>
    fs.existsSync(path.join(dosar, n)),
  );
  if (!nume) return {};
  try {
    return JSON.parse(fs.readFileSync(path.join(dosar, nume), "utf8").replace(/^\uFEFF/, ""));
  } catch {
    throw new Error(
      `${nume} are o greșeală de scriere: lipsește o virgulă sau niște ghilimele. Ia din nou setari.exemplu.json și schimbă doar ce e după două puncte.`,
    );
  }
}

// Unde ajunge textul: "" dacă rămâne pe calculator, altfel numele locului. Adresa o poate fi scris omul în setări.
export function undePleaca({ departe, adresa = "", program = "" }) {
  if (departe) return `serverele ${program}`;
  const { hostname = "" } = URL.canParse(adresa) ? new URL(adresa) : {};
  return /^(?:127\.\d+\.\d+\.\d+|localhost|\[::1\])$/.test(hostname) ? "" : hostname;
}

// Care model instalat e cel mai bun pentru Nous: primul de pe lista din setări care chiar există, altfel cel mai mare.
export function alege(modele, preferate = [], { cerut = false } = {}) {
  const bune = modele.filter((m) => !NU_SCRIU.test(m.nume) && (cerut || !inAltaParte(m)));
  const fara = (nume) => nume.toLowerCase().replace(/:latest$/, "");
  for (const dorit of preferate) {
    const gasit =
      bune.find(({ nume }) => fara(nume) === fara(dorit)) ??
      bune.find(({ nume }) => fara(nume).startsWith(fara(dorit)));
    if (gasit) return gasit;
  }
  return [...bune].sort((a, b) => (b.marime ?? 0) - (a.marime ?? 0))[0] ?? null;
}

async function laOllama(adresa, setari) {
  const lista = await json(`${adresa}/api/tags`);
  if (!Array.isArray(lista?.models)) return null;
  const ales = alege(
    lista.models.map(({ name, size, remote_host }) => ({
      nume: name,
      marime: size,
      departe: Boolean(remote_host),
    })),
    setari.model ? [setari.model] : setari.preferate,
    { cerut: Boolean(setari.model) },
  );
  if (!ales) return { fel: "ollama", adresa, model: null };
  const stie = await json(`${adresa}/api/show`, post({ model: ales.nume }), 8_000);
  const poate = Array.isArray(stie?.capabilities) ? stie.capabilities : [];
  const loc = Object.entries(stie?.model_info ?? {}).find(([k]) =>
    k.endsWith(".context_length"),
  )?.[1];
  return {
    fel: "ollama",
    adresa,
    program: "Ollama",
    model: ales.nume,
    departe: inAltaParte(ales),
    vede: poate.includes("vision"),
    gandeste: poate.includes("thinking"),
    loc: Number(loc) || 32_768,
  };
}
async function laAltul({ adresa, nume }, setari) {
  const cheie = setari.cheie ? { headers: { authorization: `Bearer ${setari.cheie}` } } : {};
  // LM Studio spune aici și ce fel de model e; restul, doar cum îl cheamă.
  const bogat = await json(`${adresa}/api/v0/models`, cheie);
  const lista = Array.isArray(bogat?.data) ? bogat : await json(`${adresa}/v1/models`, cheie);
  if (!Array.isArray(lista?.data)) return null;
  const modele = lista.data
    .filter(({ type }) => type !== "embeddings")
    .map(({ id, type, state, max_context_length, meta }) => ({
      nume: id,
      vede: type === "vlm",
      marime: state === "loaded" ? 1 : 0,
      loc: max_context_length ?? meta?.n_ctx,
    }));
  const ales = alege(modele, setari.model ? [setari.model] : setari.preferate);
  const program = nume ?? "programul tău de AI";
  if (!ales) return { fel: "openai", adresa, program, model: null };
  return {
    fel: "openai",
    adresa,
    program,
    model: ales.nume,
    vede: ales.vede,
    gandeste: false,
    loc: Number(ales.loc) || 32_768,
  };
}

// Ce AI e pornit acum pe calculator: null, dacă niciunul; `model: null`, dacă programul merge, dar n-are niciun model.
export async function gaseste(setari = {}) {
  const locuri = setari.adresa
    ? [
        { fel: "ollama", adresa: setari.adresa.replace(/\/+(?:v1\/?)?$/, "") },
        { fel: "openai", adresa: setari.adresa.replace(/\/+(?:v1\/?)?$/, "") },
      ]
    : LOCURI;
  // Toate deodată: pe Windows, o ușă la care nu răspunde nimeni ține două secunde, iar una după alta ar trece de cât așteaptă pagina.
  const gasite = await Promise.all(
    locuri.map((loc) =>
      loc.fel === "ollama" ? laOllama(loc.adresa, setari) : laAltul(loc, setari),
    ),
  );
  const m = gasite.find((x) => x?.model);
  if (m) return { ...m, ...("vede" in setari ? { vede: setari.vede } : {}) };
  return gasite.find(Boolean) ?? null;
}

export const cateBucati = (text) => Math.ceil(text.length / LITERE_PE_BUCATA);
// Cât loc îi trebuie modelului pentru întrebare și răspuns; null, dacă nu încape nici în cel mai mare loc al lui.
export function locPentru(litere, raspuns, m, setari = {}) {
  const nevoie = Math.ceil(litere / LITERE_PE_BUCATA) + raspuns + 200;
  const minim = setari.loc || LOC[0];
  const loc = [minim, ...LOC.filter((x) => x > minim)].find((x) => x >= nevoie);
  if (loc && loc <= m.loc) return loc;
  // Mai bine un răspuns mai scurt decât o întrebare tăiată.
  return m.loc >= nevoie - raspuns / 2 ? m.loc : null;
}

// Unele modele își scriu gândurile în răspuns, între <think> și </think>. Omul primește doar răspunsul.
export function faraGanduri() {
  let rest = "";
  let gandeste = null;
  // rândurile goale dintre gânduri și răspuns nu sunt răspuns
  let gol = false;
  return (bucata, gata = false) => {
    rest += bucata;
    if (gandeste === null) {
      const inceput = rest.trimStart();
      if (!gata && inceput.length < 7 && "<think>".startsWith(inceput)) return "";
      gandeste = inceput.startsWith("<think>");
    }
    if (gandeste) {
      const unde = rest.indexOf("</think>");
      if (unde < 0) return "";
      gandeste = false;
      gol = true;
      rest = rest.slice(unde + 8);
    }
    if (gol) {
      rest = rest.trimStart();
      gol = !rest;
    }
    const text = rest;
    rest = "";
    return text;
  };
}

async function* randuri(corp) {
  const litere = new TextDecoder();
  let rest = "";
  for await (const bucata of corp) {
    rest += litere.decode(bucata, { stream: true });
    const linii = rest.split("\n");
    rest = linii.pop() ?? "";
    yield* linii;
  }
  if (rest.trim()) yield rest;
}
// Pe un calculator fără placă video bună, citirea unei întrebări lungi ține minute, iar `fetch` renunță după cinci.
const cereLung = (adresa, { headers, body, signal }) =>
  new Promise((gata, nu) => {
    const r = (adresa.startsWith("https:") ? https : http).request(
      adresa,
      { method: "POST", headers, signal },
      gata,
    );
    r.on("error", nu);
    r.end(body);
  });
const totTextul = async (r) => {
  let t = "";
  for await (const b of r) t += b;
  return t;
};
const eroare = (code, message) => Object.assign(new Error(message), { code });
// O legătură ruptă e un sfârșit obișnuit: ce a venit rămâne, iar `incheiat` spune că n-a fost tot. „Oprește” e altceva.
async function* panaSeRupe(r, signal) {
  try {
    yield* randuri(r);
  } catch {
    if (signal?.aborted) throw eroare("cancelled", "oprit");
  }
}

// Întreabă modelul și dă răspunsul bucată cu bucată: { d: "text" }, apoi { gata: true, taiat }.
export async function* intreaba({ messages, images = [], tier = "default", obiect }, m, o = {}) {
  const { signal, setari = {} } = o;
  const litere = messages.reduce((suma, { content }) => suma + content.length, 0);
  // O poză ocupă locul a vreo mie și jumătate de bucăți de text.
  const poze = m.vede ? images : [];
  const raspuns = RASPUNS[tier] ?? RASPUNS.default;
  const loc = locPentru(litere + poze.length * 1_500 * LITERE_PE_BUCATA, raspuns, m, setari);
  if (!loc) throw eroare("prompt_too_large", "textul e prea lung pentru AI-ul de pe calculator");
  const gandeste = Boolean(setari.gandeste) && m.gandeste && tier !== "quick";
  const cald = setari.temperatura ?? 0.3;
  const ultimul = messages.at(-1);
  const inainte = messages.slice(0, -1);
  const curat = faraGanduri();
  const laOllama = m.fel === "ollama";
  const corp = laOllama
    ? {
        model: m.model,
        stream: true,
        keep_alive: "30m",
        ...(m.gandeste ? { think: gandeste } : {}),
        ...(obiect ? { format: "json" } : {}),
        options: { temperature: cald, num_ctx: loc, num_predict: gandeste ? -1 : raspuns },
        messages: [
          ...inainte,
          poze.length
            ? { ...ultimul, images: poze.map((p) => p.slice(p.indexOf(",") + 1)) }
            : ultimul,
        ],
      }
    : {
        model: m.model,
        stream: true,
        temperature: cald,
        max_tokens: raspuns,
        ...(obiect ? { response_format: { type: "json_object" } } : {}),
        messages: [
          ...inainte,
          poze.length
            ? {
                role: "user",
                content: [
                  { type: "text", text: ultimul.content },
                  ...poze.map((url) => ({ type: "image_url", image_url: { url } })),
                ],
              }
            : ultimul,
        ],
      };
  const cere = (body) =>
    cereLung(`${m.adresa}${laOllama ? "/api/chat" : "/v1/chat/completions"}`, {
      body: JSON.stringify(body),
      headers: {
        "content-type": "application/json",
        ...(setari.cheie ? { authorization: `Bearer ${setari.cheie}` } : {}),
      },
      signal,
    }).catch(() => null);
  let r = await cere(corp);
  // LM Studio nu știe „json_object”, doar schema întreagă; fără ea, pagina citește oricum obiectul din răspuns.
  if (r?.statusCode === 400 && corp.response_format) {
    r.resume();
    const { response_format: _, ...fara } = corp;
    r = await cere(fara);
  }
  if (signal?.aborted) throw eroare("cancelled", "oprit");
  if (!r) throw eroare("unavailable", `${m.program} nu mai răspunde; e pornit?`);
  if (r.statusCode !== 200) {
    const spus = (await totTextul(r).catch(() => "")).slice(0, 300);
    throw eroare(
      "unavailable",
      /memory|out of|alloc/i.test(spus)
        ? `modelul ${m.model} nu încape în memoria calculatorului; alege unul mai mic`
        : laOllama && r.statusCode === 404
          ? `modelul ${m.model} nu mai e instalat; ia-l din nou cu „ollama pull ${m.model}”`
          : `${m.program} a refuzat întrebarea (${r.statusCode})`,
    );
  }
  let taiat = false;
  let incheiat = false;
  const da = (bucata, gata) => {
    const d = curat(bucata, gata);
    return d ? [{ d }] : [];
  };
  for await (const rand of panaSeRupe(r, signal)) {
    const text = laOllama ? rand.trim() : rand.startsWith("data:") ? rand.slice(5).trim() : "";
    if (!text) continue;
    if (text === "[DONE]") {
      incheiat = true;
      continue;
    }
    let x;
    try {
      x = JSON.parse(text);
    } catch {
      continue;
    }
    if (x.error) {
      const spus = String(x.error.message ?? x.error).slice(0, 200);
      /* un model mic poate ajunge să scrie același cuvânt la nesfârșit, iar programul lui îl oprește */
      throw eroare(
        "unavailable",
        /repeat limit/i.test(spus)
          ? "AI-ul de pe calculator s-a încurcat și repeta același cuvânt; mai cere o dată sau alege un model mai mare"
          : spus,
      );
    }
    const alegere = laOllama ? x : x.choices?.[0];
    const bucata = laOllama ? x.message?.content : alegere?.delta?.content;
    if (typeof bucata === "string" && bucata) yield* da(bucata, false);
    const sfarsit = laOllama ? x.done && (x.done_reason || "stop") : alegere?.finish_reason;
    if (sfarsit) incheiat = true;
    if (sfarsit === "length") taiat = true;
  }
  yield* da("", true);
  if (!incheiat) throw eroare("unavailable", "AI-ul s-a oprit înainte să termine");
  yield { gata: true, taiat };
}
