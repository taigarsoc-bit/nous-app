// Funcțiile paginii care citesc textul, încărcate fără browser, ca să poată fi testate.
import { fromPage } from "../construieste.mjs";

export const {
  checkScript,
  numbersIn,
  introFound,
  clipAsks,
  clipSaidOf,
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
} = fromPage([
  "checkScript",
  "numbersIn",
  "introFound",
  "clipAsks",
  "clipSaidOf",
  "G_META",
  "parseFilm",
  "checkFilm",
  "filmClock",
  "parseDur",
  "titleCheck",
  "Y_META",
  "numVals",
  "vocabOf",
  "editGuard",
  "readEdits",
  "spliceFilm",
  "newFilmText",
  "filmPlain",
]);

export const rules = (text, options = {}) =>
  Object.fromEntries(checkScript(text, options).res.map((rule) => [rule.id, rule]));
export const filmRules = (text, options = {}) =>
  Object.fromEntries(checkFilm(text, options).res.map((rule) => [rule.id, rule]));
