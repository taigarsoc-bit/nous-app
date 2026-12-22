// Bucățile din acasa/ care nu au nevoie de ecran, încărcate fără browser, cu legile adevărate. Butoanele și conversația se
// probează în browser (pagina-acasa.mjs).
import { atlasFromApp, piece, pieces } from "../construieste.mjs";

// Bucățile care pornesc ecranul nu se pot încărca aici; restul intră în ordinea din pagină, deci una nouă vine singură.
const screen =
  /^(?:comun\/(?:atlas|pornire|final)|clipuri\/(?:istoric|rezultat|invatare)|filme\/rezultat|reclame\/formular|acasa\/(?!text|card))/;
const quiet = pieces().filter((name) => !screen.test(name));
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
  "hNameFrom",
  "hReal",
  "hRules",
  "hSigns",
  "hSmallTalk",
  "hSorted",
  "hSortPrompt",
  "hSource",
  "hStrip",
  "hStWord",
  "hThin",
  "hUsed",
  "hWhen",
  "hWord",
  "sellersOnly",
];
export const atlas = await atlasFromApp();
export const home = new Function(
  "ATLAS",
  `const document = { scripts: [], querySelector: () => null, addEventListener: () => {} };
  const atlasById = new Map(ATLAS.map((law) => [law.id, law]));
  const ST_TAG = { ține: ["ține"], mic: ["efect mic"], contestat: ["contestat"], mort: ["mort la replicare"] };
  const stOf = (law) => ST_TAG[law.st] || ["fără studiu numărat"];
  ${quiet.map(piece).join("\n")}
  return { ${names.join(", ")} };`,
)(atlas);
