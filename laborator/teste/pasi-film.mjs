// Pașii cu Claude ai unui film, încărcați fără browser. Răspunsurile le dă testul, iar ce a cerut pagina rămâne în `asked`.
import { piece } from "../construieste.mjs";

const names = [
  "S",
  "mkCtxF",
  "stepMapF",
  "stepJudgeF",
  "stepFactsF",
  "stepAdviceF",
  "stepOpenF",
  "latinF",
  "stepRewriteF",
  "stepPackF",
  "stepPanelF",
  "failedF",
  "gotF",
  "halfFilm",
  "filmSlug",
  "factBad",
  "factV",
  "foundUrl",
  "editSrc",
  "srcLeft",
  "takeSrc",
  "copyWarn",
  "newFilmText",
  "filmPlain",
  "fx",
  "openSpanF",
  "endSpanF",
  "openChecksF",
  "lostF",
  "againF",
  "recapF",
  "toldF",
  "tillF",
  "bareOpenF",
  "editsOf",
  "restF",
  "arsenalPrompt",
  "ARSENAL",
  "readFilm",
  "flatOf",
  "laziPune",
];
// Atlasul și ecranul nu sunt aici: pașii merg și fără ele.
export const page = new Function(`
  const document = { scripts: [], querySelector: () => null };
  const ATLAS = [], atlasById = new Map(), stOf = () => ["ține"], F_SEC = {}, filmLearn = () => ({ lines: [] });
  ${[
    "comun/baza.js",
    "@unelte/simplu.mjs",
    "@unelte/cuvinte.mjs",
    "@src/lib/nous/data/arsenal.json",
    "comun/arsenal.js",
    "comun/cap.js",
    "comun/invatat.js",
    "comun/lazi.js",
    "clipuri/text.js",
    "comun/spectatori.js",
    "clipuri/pasi.js",
    "filme/text.js",
    "filme/pasi.js",
    "filme/deschidere.js",
    "@src/lib/nous/pericol.ts",
    "acasa/numere.js",
    "acasa/text.js",
    "acasa/eu.js",
  ]
    .map(piece)
    .join("\n")}
  return { ${names.join(", ")} };`)();

// Ce pas cere un text trimis lui Claude.
const STEPS = [
  ["harta", "Fă-i HARTA"],
  ["regulile", "Ești un cititor atent de scripturi pentru filme"],
  ["faptele", "Ești documentarist"],
  ["căutarea", "Verifică pe internet"],
  ["sfaturile", "Spune ce să îmbunătățească autorul"],
  ["variantele", "unui film lung de YouTube. Un om care tocmai a apăsat"],
  ["variantele", "unui film lung de YouTube. Un om care a ajuns la capăt"],
  ["omul", "Ești omul de mai jos"],
  ["finala", "Duci la capăt"],
  ["legătura", "a primit o deschidere nouă"],
  ["fișa", "Stai lângă cineva care a făcut filmul"],
  ["textul", "ÎMBUNĂTĂȚEȘTI bucata"],
  ["verificarea", "Ești redactor de fapte"],
  ["titlurile", "Faci titlul și coperta"],
  ["spectatorii", "simulator de public"],
];
export const lines = (...list) => list.map((x) => JSON.stringify(x)).join("\n");
// Cum arată un răspuns oprit la mijloc, după felul cererii: text simplu sau JSON.
export const cutText = (text) => ({ text, truncated: true });
export const cutJson = (text) => {
  throw { code: "invalid_json", message: "tăiat", text };
};
export const broken = (text) => {
  throw { code: "upstream_error", message: "x", text };
};

/** Un film pe care se pot rula pașii; `answers` = { pas: răspuns sau funcție(cerere) }; `pack` = cadrele trimise, dacă sunt. */
export function film(raw, { pack = null, ...extra } = {}) {
  const asked = [];
  let answers = {};
  const reply = (prompt) => {
    const step = STEPS.find(([, mark]) => prompt.includes(mark))?.[0] ?? "altceva";
    asked.push({ step, prompt });
    const a = answers[step];
    if (a === undefined) throw { code: "upstream_error", message: `fără răspuns la ${step}` };
    return typeof a === "function" ? a(prompt) : a;
  };
  page.S.sample = async (prompt) => {
    const r = reply(prompt);
    return typeof r === "string" ? { text: r, truncated: false } : r;
  };
  page.S.sample.json = async (prompt) => reply(prompt);
  const doc = {
    title: "Satul de munte",
    kind: "documentar",
    raw,
    analysis: { atISO: new Date(Date.now() - 1000).toISOString(), state: {} },
    ...extra,
  };
  const run = async (step, given, ...args) => {
    answers = given;
    asked.length = 0;
    const ctx = page.mkCtxF(doc, { web: true, pack });
    ctx.keep = one.keep;
    await page[step](ctx, ...args);
    return asked.map((x) => x.step);
  };
  /* keep = ce face pagina la fiecare salvare din mers */
  const one = { doc, asked, run, A: doc.analysis, state: (k) => doc.analysis.state[k] };
  return one;
}
