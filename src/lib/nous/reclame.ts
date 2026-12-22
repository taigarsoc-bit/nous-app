// Întrebările despre reclame, produse și magazine, cu legile care răspund la ele. Stau separat de agent.ts, ca să poată fi
// completate fără să fie atins restul. Textul vine aici cu litere mici și fără diacritice.

/** Fără un cuvânt despre vânzare, o întrebare rămâne a celorlalte lentile: „m-am săturat”, „fata mea nu mă ascultă”. */
const selling =
  /\b(?:reclam|anunt(?:ul|uri)|campani|produs|magazin|vand|vind|vanz|cumpar|cumper|clienti|comenzi|pret|\d+ (?:de )?lei|reducer|oferta|recenzi|livrar|retur(?!n)|(?:din|in) cos\b|cosul de|influencer|pagina de (?:start|inceput|produs|vanzare))/;

/** Procente despre emoție și „butonul” din creier: se aud des la cursuri și nu le-a măsurat nimeni. */
const brainMyth =
  /\b(?:9\d|100) ?(?:%|la suta).{0,60}(?:emoti|inconstient|subconstient)|(?:emoti|inconstient|subconstient).{0,60}\b(?:9\d|100) ?(?:%|la suta)/;

/** „E bună reclama asta?”, cu reclama lipită după: cuvintele din ea nu sunt întrebarea. */
const judgeMine =
  /\b(?:e|este|cum e|cum ti se pare|ce zici de|ce parere ai (?:de|despre)) (?:[a-z]+ ){0,2}(?:reclama|anuntul|postarea|poza produsului|pagina)\b.{0,20}[:„"\n]/;

/** `oriunde`: întrebarea e destul de clară și fără un cuvânt despre vânzare. */
const asks: Array<{ when: RegExp; laws: string[]; oriunde?: true }> = [
  {
    when: /amigdal|buton.{0,20}creier|creier.{0,30}cump|cump.{0,30}(?:instant|pe loc|fara sa (?:se )?gand)/,
    laws: ["fara-buton-de-cumparare", "emotie-din-produs"],
  },
  {
    when: /\bmarime.{0,30}\b(?:text|scris|litere)|\b(?:text|scris|litere)[a-z]*.{0,30}\bmarime|cat de (?:mare|mic)[a-z]*.{0,20}\b(?:text|scris|litere)|ce font/,
    laws: ["text-mediu", "marime-si-centru"],
    oriunde: true,
  },
  {
    when: /(?:vizualiz|aprecier|like|distribui|urmaritor).{0,60}(?:vand|vind|vanz|cump|comenz)|(?:vand|vind|vanz|comenz).{0,60}(?:vizualiz|aprecier|like|distribui|urmaritor)/,
    laws: ["vizualizari-nu-vanzari", "cere-pasul"],
  },
  { when: /\bfata\b|chipul|selfie/, laws: ["produs-in-mana"] },
  {
    when: /\bpoz(?:a|e|ei|ele)\b|imagin|fotografi/,
    laws: ["produs-in-mana", "marime-si-centru", "o-privire"],
  },
  { when: /de cate ori|aceeasi reclama|repet|satur|obos/, laws: ["saturatia-reclamei"] },
  { when: /pret.{0,30}(?:taiat|vechi|barat)|(?:taiat|barat).{0,20}pret/, laws: ["pret-taiat"] },
  {
    when: /\b\d*9(?:[.,]99?)? (?:de )?lei|pret.{0,40}(?:rotund|mai mic|terminat|cu 9)/,
    laws: ["cifra-din-stanga", "ancorare"],
  },
  {
    when: /(?:tax|cost|livrar|transport).{0,40}(?:la final|la sfarsit|ascun)|ascun.{0,40}(?:tax|cost|livrar|transport)/,
    laws: ["cost-ascuns"],
  },
  {
    when: /\bcos(?:ul)?\b|abandon|nu (?:finalizeaz|termin)/,
    laws: ["cost-ascuns", "frictiune"],
  },
  { when: /retur(?!n)|banii inapoi/, laws: ["retur-usor"] },
  { when: /gratis|gratuit|zero lei|\b0 lei/, laws: ["zero-lei"] },
  { when: /reducer|discount|promoti/, laws: ["pret-taiat", "cel-mult-cateva-reduceri"] },
  {
    when: /cronometr|numaratoare invers|\bceas\b.{0,30}(?:pagin|ofert|site)|(?:oferta|reducere).{0,30}expir|timp limitat/,
    laws: ["termen-limita", "scarcitate"],
    oriunde: true,
  },
  {
    when: /\bstoc(?:ul)?\b|\b(?:doar|ultimele) (?:\d+ )?(?:de )?bucati/,
    laws: ["scarcitate", "termen-limita"],
    oriunde: true,
  },
  {
    when: /(?:recenzi|parer|review).{0,60}(?:proast|\brea\b|rele|negativ|slab|sterg|ascun)|(?:proast|\brea\b|rele|negativ|sterg|ascun).{0,60}(?:recenzi|parer|review)/,
    laws: ["recenzia-rea", "nota-si-numarul"],
  },
  { when: /recenzi|review|testimonial/, laws: ["primele-recenzii", "nota-si-numarul"] },
  { when: /cele mai (?:cerut|vandut|cumparat|popular)|best ?seller/, laws: ["cele-mai-cerute"] },
  { when: /influencer|vedet|celebr|ambasador/, laws: ["faima-singura", "parasocial"] },
  { when: /glum|umor|amuzant|haios/, laws: ["gluma-si-produsul"] },
  { when: /sexi|sexy|sexual|dezbracat|decolte/, laws: ["momeala-sexuala"] },
  { when: /culoare|culori|contrast/, laws: ["marime-si-centru"] },
  {
    when: /\b(?:zic|spun|scriu|pun|cer)\b.{0,20}la final|indemn|call to action|\bcta\b|buton|ce (?:le |sa le )?cer\b/,
    laws: ["cere-pasul"],
  },
  {
    when: /conving|dovad|argument|incredere|sa (?:ma|ne) creada/,
    laws: ["mai-multe-dovezi", "minus-recunoscut"],
  },
  { when: /emoti|sentiment/, laws: ["emotie-din-produs", "fara-buton-de-cumparare"] },
  { when: /(?:cate|prea multe) (?:produse|variante|optiuni)/, laws: ["protocol-optiuni"] },
  {
    when: /pagina de (?:start|inceput|produs|vanzare)|pagina.{0,20}magazin/,
    laws: ["o-privire", "incarcare-cognitiva", "frictiune"],
  },
  {
    when: /de ce (?:nu )?(?:vinde|vand|se vinde|cumpara|merge)|cum (?:fac|sa fac|vand|sa vand)|ce (?:face|fac).{0,40}(?:vand|cump)|e buna reclama/,
    laws: ["o-privire", "emotie-din-produs", "mai-multe-dovezi"],
  },
];

const forJudging = ["o-privire", "mai-multe-dovezi", "cere-pasul"];
const forMyth = ["fara-buton-de-cumparare", "emotie-din-produs"];

/** Toate legile la care se poate ajunge de aici. */
export const adLawIds = [
  ...new Set([...forJudging, ...forMyth, ...asks.flatMap((ask) => ask.laws)]),
];

/** Legile care răspund, cele mai potrivite întâi; niciuna, dacă omul nu întreabă despre vânzare. */
export function adLaws(folded: string, question: boolean): string[] {
  if (judgeMine.test(folded)) return forJudging;
  if (folded.length > 400) return [];
  const first = brainMyth.test(folded) ? forMyth : [];
  const sells = selling.test(folded);
  const rest = question
    ? asks
        .filter((ask) => (sells || ask.oriunde) && ask.when.test(folded))
        .flatMap((ask) => ask.laws)
    : [];
  return [...new Set([...first, ...rest])].slice(0, 3);
}
