// Filtrul din pagină, fără pagină: aceleași bucăți, lipite într-un modul obișnuit. Îl folosesc testele, varianta de pe
// calculatorul omului (local/) și orice program care vrea să treacă singur un text prin Nous.
import { piece, pieces } from "../laborator/construieste.mjs";

// Bucățile care pornesc ecranul nu se pot încărca aici; restul intră în ordinea din pagină, deci una nouă vine singură.
const ECRAN =
  /^(?:comun\/(?:atlas|pornire|final)|clipuri\/(?:istoric|rezultat|invatare)|filme\/rezultat|reclame\/formular|acasa\/(?:unda|minte|discutie|ecran|trecute|lazi|pagina))/;
export const faraEcran = () => pieces().filter((nume) => !ECRAN.test(nume));
// Pentru chat mai trebuie și discuția; ce desenează ea e înlocuit în fara-ecran.mjs.
const DISCUTIA = /^acasa\/(?:unda|minte|discutie|ecran|trecute|lazi)/;
const chat = () => [...pieces().filter((nume) => DISCUTIA.test(nume)), "@unelte/fara-ecran.mjs"];

const NUME =
  "ATLAS H H_TREBI alesDinainte ceAInteles deCeNuIntra dinCe euPune faraScurtatura foldA goluri hBody2 hFmt helpNow hIdeiMod hKeepDoc hNameFrom hReadTalk hSend hSigns hStrip hTook hTreabaCeruta hTreabaLanga hUnlink maybeDanger stieAcum treabaNumita S PERS R_KINDS R_CONFIRM checkScript clipPut filmSlug fx hAlesDeAici hAnswerPrompt hCard hCardText hDoarIntreaba hGuess hHalf hLaws hLaZi hPeScurt hPicked hPickPrompt hRules hUsed lzRank adSlug isFilm mkCtx mkCtxF mkCtxR parseFilm runAd runFilm stepAdvice stepClaims stepJudge stepJudgeF stepLookR stepMapF stepOpenF stepPackF stepPanel stepPsych stepRewrite stepRewriteR stepRules stepRulesF stepRulesR stepSheet stepFactsF applyLoop askJSON errMsg helpLine";

// Codul modulului: `incarca(legile, învățăturile, ce e la zi)` dă un filtru nou, cu starea lui, deci două treceri nu se încurcă.
// Cine are nevoie de același drum de două ori (treaba.mjs) dă și ceasul, și zarurile: `{ Date, Math }`.
export const codulMotorului = () => `
export function incarca(ATLAS, lectii = [], lazi = [], { Date = globalThis.Date, Math = globalThis.Math } = {}) {
  const rand = { innerHTML: "" };
  const document = { scripts: [], querySelector: (s) => (s === "#om" ? rand : null), addEventListener: () => {}, documentElement: { dataset: {} } };
  const window = {};
  const atlasById = new Map(ATLAS.map((law) => [law.id, law]));
  const ST_TAG = { ține: ["ține"], mic: ["efect mic"], contestat: ["contestat"], mort: ["n-a ținut la refacere"] };
  const stOf = (law) => ST_TAG[law.st] || ["fără studiu numărat"];
${[...faraEcran(), ...chat()].map((nume) => `/* ===== ${nume} ===== */\n${piece(nume)}`).join("\n")}
  INVATAT = lectii;
  laziPune(lazi);
  return { ${NUME.split(" ").join(", ")} };
}
`;
