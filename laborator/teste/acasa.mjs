// Bucățile din acasa/ care nu au nevoie de ecran, încărcate fără browser, cu legile adevărate. Butoanele și conversația se
// probează în browser (pagina-acasa.mjs).
import fs from "node:fs";
import { atlasFromApp } from "../construieste.mjs";

const read = (name) =>
  name.startsWith("@")
    ? fs
        .readFileSync(new URL(`../../${name.slice(1)}`, import.meta.url), "utf8")
        .replace(/^(?:export |import .*;\n)/gm, "")
    : fs.readFileSync(new URL(`../pagina/${name}`, import.meta.url), "utf8");
const pieces = [
  "comun/baza.js",
  "@unelte/cifre.mjs",
  "@unelte/simplu.mjs",
  "@unelte/cuvinte.mjs",
  "clipuri/text.js",
  "clipuri/rescriere.js",
  "comun/invatat.js",
  "comun/spectatori.js",
  "clipuri/pasi.js",
  "filme/text.js",
  "filme/pasi.js",
  "reclame/text.js",
  "reclame/cifre.js",
  "reclame/intrebari.js",
  "reclame/pasi.js",
  "reclame/rezultat.js",
  "acasa/text.js",
  "acasa/card.js",
];
const names = [
  "S",
  "R_KINDS",
  "R_META",
  "G_META",
  "Y_META",
  "hAnswerPrompt",
  "hCard",
  "hCardHtml",
  "hCardText",
  "hFmt",
  "hFree",
  "hGuess",
  "hKept",
  "hKinds",
  "hLabel",
  "hLaws",
  "hLessons",
  "hLinks",
  "hLower",
  "hParts",
  "hPass",
  "hPicked",
  "hPickPrompt",
  "hReal",
  "hRules",
  "hSigns",
  "hSorted",
  "hSortPrompt",
  "hSource",
  "hStrip",
  "hStWord",
  "hUsed",
  "hWhen",
  "hWord",
];
export const atlas = await atlasFromApp();
export const home = new Function(
  "ATLAS",
  `const document = { scripts: [], querySelector: () => null, addEventListener: () => {} };
  const atlasById = new Map(ATLAS.map((law) => [law.id, law]));
  const ST_TAG = { ține: ["ține"], mic: ["efect mic"], contestat: ["contestat"], mort: ["mort la replicare"] };
  const stOf = (law) => ST_TAG[law.st] || ["fără studiu numărat"];
  ${pieces.map(read).join("\n")}
  return { ${names.join(", ")} };`,
)(atlas);
