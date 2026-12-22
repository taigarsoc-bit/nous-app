// Scoate din pagina laboratorului funcțiile care citesc textul, ca să poată fi testate fără browser.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const page = fs.readFileSync(
  path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "laborator.html"),
  "utf8",
);
const lines = page.split("\n");
const lineWith = (start) => {
  const i = lines.findIndex((line) => line.startsWith(start));
  if (i < 0) throw new Error(`nu găsesc în laborator.html: ${start}`);
  return i;
};
const between = (start, end) => lines.slice(lineWith(start), lineWith(end));

const source = [
  lines[lineWith("const de=")],
  lines[lineWith("const cut=")],
  ...between("const n2=", "/* regulile pe care le citește Claude"),
  ...between("/* ---------- filmul lung de YouTube", "/* ---------- filmul lung: pașii cu Claude"),
  lines[lineWith("const foldA=")],
  lines[lineWith("const partOf=")],
  ...between("/* filmul citit din textul salvat", "const filmBlock="),
  lines[lineWith("const keepOf=")],
  lines[lineWith("const numIn=")],
  lines[lineWith("const parseLines=")],
  lines[lineWith("const txtOf=")],
  ...between("const stripTodo=", "async function stepRewriteF("),
  "return {checkScript,numbersIn,introFound,G_META,parseFilm,checkFilm,filmClock,parseDur,titleCheck,Y_META,numVals,vocabOf,editGuard,readEdits,spliceFilm,newFilmText,filmPlain};",
].join("\n");

export const {
  checkScript,
  numbersIn,
  introFound,
  G_META,
  parseFilm,
  checkFilm,
  filmClock,
  parseDur,
  titleCheck,
  Y_META,
  numVals,
  vocabOf,
  editGuard,
  readEdits,
  spliceFilm,
  newFilmText,
  filmPlain,
} = new Function(source)();

export const rules = (text, options = {}) =>
  Object.fromEntries(checkScript(text, options).res.map((rule) => [rule.id, rule]));
export const filmRules = (text, options = {}) =>
  Object.fromEntries(checkFilm(text, options).res.map((rule) => [rule.id, rule]));
