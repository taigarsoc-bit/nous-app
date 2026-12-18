import { entries, entryById } from "@/lib/nous/catalog";
import type { Entry } from "@/lib/nous/types";

export type Finding = {
  entry: Entry;
  quote: string;
  agent: string;
};

export type AgentReport = {
  id: string;
  name: string;
  angle: string;
  hit: boolean;
  entry?: Entry;
  quote?: string;
  verdict: string;
  move?: string;
};

export type Consult =
  | { kind: "idle" }
  | { kind: "intro" }
  | { kind: "outside"; text: string; suggestions: Entry[]; agents: AgentReport[] }
  | { kind: "guard"; text: string; findings: Finding[]; moves: string[]; scanned: number; agents: AgentReport[] }
  | { kind: "answer"; findings: Finding[]; moves: string[]; scanned: number; agents: AgentReport[] };

const synonyms: Record<string, string> = {
  frica: "amigdala salienta amenintare",
  teama: "amigdala salienta",
  anxietate: "stres hpa interoceptie",
  dopamina: "recompensa rpe striatum wanting",
  fericire: "wanting liking dopamina",
  placere: "wanting liking",
  multime: "praguri contagiune conformitate deindividualizare cascada",
  masa: "praguri contagiune identitate",
  mase: "praguri contagiune identitate",
  gloata: "praguri deindividualizare",
  manipul: "inoculare norme autoritate scarcitate consistenta transport",
  propaganda: "inoculare transport cascada",
  persuasiune: "inoculare norme consistenta framing",
  obicei: "striatum habit indiciu",
  vointa: "prefrontal control obicei",
  stres: "hpa cortizol",
  somn: "somn deplasare hpa prefrontal yoo walker",
  memorie: "hipocamp reconsolidare falsa",
  amintire: "hipocamp falsa reconsolidare",
  decizie: "prospect sisteme incadrare pierdere",
  risc: "prospect pierdere framing",
  vot: "identitate spirala inoculare norme",
  alegator: "identitate inoculare norme spirala",
  politic: "identitate kahan inoculare spirala",
  milgram: "obedienta autoritate burger",
  asch: "conformitate protocol",
  kahneman: "prospect sisteme ancorare",
  haidt: "fundamente morale",
  freud: "contagiune sine",
  lebon: "psihologia-multimilor deindividualizare praguri",
  canetti: "contagiune deindividualizare",
  nudge: "arhitectura alegere implicit",
  cialdini: "norme autoritate scarcitate consistenta",
  grup: "conformitate identitate groupthink spectator",
  emotie: "reglare interoceptie contagiune",
  morala: "fundamente haidt dezgust",
  minciuna: "memorie falsa disonanta",
  identitate: "tajfel kahan sine",
  retea: "centola cascada prag",
  zvon: "cascada disponibilitate",
  creier: "prefrontal amigdala hipocamp striatum",
  comportament: "obicei decizie norma",
  amigdala: "deturnare salienta indignare",
  hijack: "deturnare amigdala",
  indignare: "deturnare negativitate grandstanding",
  outrage: "deturnare negativitate grandstanding",
  furie: "negativitate deturnare",
  skinner: "conditionare operanta variabila",
  pavlov: "conditionare clasica notificare",
  fogg: "modelul fogg prompt",
  trigger: "fogg prompt obicei",
  zeigarnik: "zeigarnik bucla notificare",
  notificare: "zeigarnik fogg variabila",
  badge: "zeigarnik bucla",
  like: "sociometru comparatie goodhart",
  likeuri: "sociometru",
  follower: "sociometru goodhart",
  fomo: "fomo absenta",
  plictiseala: "plictiseala dmn",
  telefon: "fogg scroll phubbing somn",
  algoritm: "meniu camera negativitate",
  feed: "scroll negativitate meniu",
  doomscroll: "scroll negativitate",
  mesaj: "incertitudine intermitenta",
  vazut: "incertitudine mesaj",
  snapchat: "dismorfie filtru",
  filtru: "dismorfie comparatie",
  dismorf: "dismorfie",
  bula: "camera ecou confirmare",
  ecou: "camera confirmare",
  arbitru: "meniu algoritm",
  liber: "meniu algoritm",
  streak: "streak pierdere",
  serie: "streak",
  parasocial: "parasocial influencer",
  influencer: "parasocial",
  reactanta: "reactanta interdictie",
  phubbing: "phubbing prezenta",
  adolescent: "dezvoltare sociometru",
  repetitie: "adevar iluzoriu expunere fluenta",
  dezmintire: "influenta continua",
  detox: "dependenta wanting",
  dependenta: "dependenta variabila",
  scroll: "scroll infinit autoplay",
  autoplay: "scroll somn",
  dark: "tipare intunecate",
  pattern: "tipare frictiune",
  goodhart: "goodhart metrica",
  metrica: "goodhart sociometru",
  trauma: "intermitenta atasament",
  bonding: "intermitenta",
  multitasking: "reziduu atentie",
  confirmare: "confirmare camera ecou",
  video: "kuleshov gol inca escaladare privire",
  clip: "kuleshov transfer gol",
  imagine: "captura kuleshov dezgust fata",
  thumbnail: "semnal captura fata",
  oprit: "inca unul scufundat",
  oprire: "inca scroll frictiune",
  curiozitate: "gol loewenstein inchidere",
  cliffhanger: "predictie gol zeigarnik",
  muzica: "coloana kuleshov",
  sunet: "coloana transfer",
  dezgust: "dezgust morala insula",
  fata: "captura mimica victima kuleshov",
  oglinda: "mimica dimberg",
  noradrenalina: "orientare ne salienta",
  near: "aproape ratat striat",
  flow: "flux fals scroll",
  replicare: "replicare nosek osc criza",
  backfire: "backfire nyhan wood porter",
  loftus: "loftus cioburi verb",
  dunning: "dunning kruger percentila",
  kruger: "dunning calibrare",
  facebook: "allcott orben dezactivare",
  acord: "consistenta norme dovada spirala",
  scrieti: "consistenta angajament",
  scrie: "consistenta",
  vecin: "norma dovada",
  majoritate: "norma dovada",
  expert: "autoritate",
  specialist: "autoritate",
  urgent: "scarcitate urgenta",
  sansa: "scarcitate",
  pierd: "pierdere aversiune",
  impotriva: "identitate",
  comentariu: "norme consistenta",
  comentari: "norme consistenta",
  hotaraste: "spirala norme",
  procent: "norme consistenta",
  privare: "somn yoo walker amigdala",
  nedormit: "somn yoo amigdala",
  fmri: "eklund cluster imagistica",
  zambet: "facial strack coles",
  drm: "roediger momeala falsa",
  schiller: "reconsolidare fereastra",
  martor: "latane philpot loftus",
  optiuni: "scheibehenne paradox raft",
  prosop: "goldstein norma provincial",
  pennycook: "acuratete distribuit rand",
  acuratete: "pennycook rand titlu",
};

const foldCache = new Map<string, string>();
function fold(value: string) {
  const hit = foldCache.get(value);
  if (hit) return hit;
  const result = value.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "");
  if (foldCache.size > 200) foldCache.clear();
  foldCache.set(value, result);
  return result;
}

function tokensOf(value: string) {
  return fold(value)
    .split(/[^a-z0-9]+/)
    .filter((token) => token.length > 2);
}

function expand(question: string) {
  const base = tokensOf(question);
  const extra: string[] = [];
  for (const token of base) {
    for (const [key, value] of Object.entries(synonyms)) {
      if (token === key || token.startsWith(key)) extra.push(...tokensOf(value));
    }
  }
  return [...base, ...extra];
}

const stop = new Set([
  "sunt", "este", "fost", "fiind", "care", "cine", "unde", "cand", "când", "doar", "toate", "tot",
  "asta", "acest", "aceasta", "pentru", "prin", "dupa", "după", "daca", "dacă", "fara", "fără",
  "intre", "între", "despre", "asupra", "catre", "către", "decat", "decât", "foarte", "deja",
  "inca", "încă", "aici", "acolo", "atunci", "acum", "sau", "dar", "noi", "voi", "lor", "lui",
  "ele", "ea", "el", "imi", "îmi", "iti", "îți", "unui", "unei", "poate", "text", "texte",
  "intrebare", "întrebare", "spune", "spun", "vreau", "fac", "face", "fie", "cum", "ce",
]);

function distinctive(value: string) {
  return tokensOf(value).filter((token) => token.length >= 4 && !stop.has(token));
}

function sentencesOf(value: string) {
  return value
    .split(/\n+|(?<=[.!?])\s+/)
    .map((item) => item.trim())
    .filter((item) => item.length > 12);
}

function firstLine(value: string) {
  const line = value.split(/(?<=[.!?])\s/)[0] ?? value;
  return line.length > 220 ? `${line.slice(0, 217)}…` : line;
}

function quoteFor(body: string, tokens: string[]) {
  const sentences = sentencesOf(body);
  let best = sentences[0] ?? body.slice(0, 180);
  let bestScore = 0;
  for (const sentence of sentences) {
    const folded = fold(sentence);
    let score = 0;
    for (const token of tokens) if (folded.includes(token)) score += token.length;
    if (score > bestScore) {
      bestScore = score;
      best = sentence;
    }
  }
  return best.length > 240 ? `${best.slice(0, 237)}…` : best;
}

function scoreEntry(entry: Entry, tokens: string[]) {
  const titleTokens = new Set(tokensOf(entry.title));
  const tagTokens = new Set(entry.tags.flatMap((tag) => tokensOf(tag)));
  let score = 0;
  const seen = new Set<string>();
  for (const token of tokens) {
    if (seen.has(token)) continue;
    seen.add(token);
    if (tagTokens.has(token) || titleTokens.has(token)) score += 8;
    else if ([...tagTokens, ...titleTokens].some((tag) => tag.length >= 5 && (tag.includes(token) || token.includes(tag)))) {
      score += 4;
    }
  }
  return score;
}

const greeting = /^(salut|buna|hello|hei|ajutor|help|cine esti|cine e nous)/;

const manipulation =
  /(cum (sa |as putea )?(manipul|pacal|insel|controlez|controla)|script(ul)? de |spalare a creier|fa-i sa |fa i sa )/;

const desks: Array<{
  id: string;
  name: string;
  angle: string;
  cues: string[];
  entries: string[];
  miss: string;
}> = [
  {
    id: "frica",
    name: "Frica",
    angle: "saliență, amenințare, indignare",
    cues: ["frica", "teama", "amenint", "pericol", "groaza", "panica", "indign", "furie", "ura "],
    entries: ["deturnare-amigdala", "salienta", "negativitate", "amplificare-vizuala"],
    miss: "Nicio amenințare explicită.",
  },
  {
    id: "recompensa",
    name: "Recompensă",
    angle: "variabil, wanting, aproape-ratat",
    cues: ["recompens", "like", "notificar", "variabil", "dopamin", "streak", "aproape ratat", "premiu", "jackpot"],
    entries: ["recompensa-variabila", "aproape-ratat", "wanting-liking", "conditionare-operanta"],
    miss: "Nicio buclă de recompensă.",
  },
  {
    id: "angajament",
    name: "Angajament",
    angle: "da mic, consistență, semnătură",
    cues: ["de acord", "scrieti", "scrie 10", "scrie da", "semneaza", "semnat", "petiti", "consecvent"],
    entries: ["consistenta", "angajament-prealabil", "disonanta"],
    miss: "Niciun da public sau semnătură.",
  },
  {
    id: "norma",
    name: "Normă",
    angle: "majoritate, spirală, conformitate",
    cues: ["vecin", "majoritat", "toti au", "ceilalti", "grupul", "ca toata lumea", "dovada social", "tac cand", "spiral"],
    entries: ["norme-dovada", "spirala-tacerii", "conformitate", "ignoranta-pluralista"],
    miss: "Nicio majoritate invocată.",
  },
  {
    id: "autoritate",
    name: "Autoritate",
    angle: "expert, oficial, obedientă",
    cues: ["expert", "specialist", "doctor", "oficial", "autoritat", "cercetator", "studiul arata", "primar"],
    entries: ["autoritate", "obedienta"],
    miss: "Niciun expert sau oficial.",
  },
  {
    id: "pierdere",
    name: "Pierdere",
    angle: "urgență, raritate, aversiune",
    cues: ["pierd", "sansa", "urgent", "ultim", "stoc", "scarci", "grabeste", "maine dispar", "ultima"],
    entries: ["scarcitate", "aversiune-pierdere", "prospect", "streak"],
    miss: "Nicio urgență sau pierdere.",
  },
  {
    id: "identitate",
    name: "Identitate",
    angle: "noi/ei, morală, apartenență",
    cues: ["impotriva", "tradator", "echipa", "identitat", "valorile", "moral", "ai nostri", "dusman"],
    entries: ["identitate-sociala", "ratiune-identitara", "fundamente-morale"],
    miss: "Niciun noi-contra-ei.",
  },
  {
    id: "atentie",
    name: "Atenție",
    angle: "clip, gol, încă unul",
    cues: ["clip", "video", "curios", "inca un", "scroll", "zeigarnik", "nu te opri", "gol de"],
    entries: ["gol-curiozitate", "zeigarnik", "scroll-infinit", "inca-unul", "kuleshov"],
    miss: "Nicio buclă de atenție.",
  },
  {
    id: "memorie",
    name: "Memorie",
    angle: "repetiție, fluență, fals",
    cues: ["repet", "auzit de", "toata lumea stie", "fluenta", "amintir", "fals", "deja stii"],
    entries: ["adevar-iluzoriu", "memorie-falsa", "influenta-continua", "expunere-mera"],
    miss: "Nicio repetiție care să facă fraza adevărată.",
  },
  {
    id: "decizie",
    name: "Decizie",
    angle: "cadru, ancoră, meniu",
    cues: ["optiun", "cadru", "ancora", "risc", "meniu", "implicit", "alegerea"],
    entries: ["incadrare", "ancorare", "prospect", "meniu-algoritmic", "arhitectura-alegerii"],
    miss: "Niciun cadru sau ancoră.",
  },
];

const laws: Array<{ keys: string[]; id: string }> = [
  { keys: ["kahneman", "sistem 1", "gandire rapida", "gandire lenta"], id: "sisteme-duale" },
  { keys: ["damasio", "descartes", "marker somatic", "fara emotie"], id: "marker-somatic" },
  { keys: ["westen", "creier politic", "creierul politic"], id: "creier-politic" },
  { keys: ["le bon", "lebon", "psihologia multimilor", "foules"], id: "psihologia-multimilor" },
  { keys: ["asch", "conformism", "conformitate"], id: "conformitate" },
  { keys: ["tajfel", "identitate sociala", "noi si ei"], id: "identitate-sociala" },
  { keys: ["haidt", "fundamente", "righteous"], id: "fundamente-morale" },
  { keys: ["cialdini", "influenta", "reciproc"], id: "reciprocitate" },
  { keys: ["presuasi", "pre-suasi", "inainte de mesaj"], id: "presuasiune" },
  { keys: ["simpatie", "celor care ne plac"], id: "simpatie" },
  { keys: ["unitate", "de-al meu", "de al meu"], id: "unitate" },
  { keys: ["petty", "cacioppo", "elm", "ruta periferica"], id: "ruta-periferica" },
  { keys: ["bernays", "propaganda", "consimtamant fabricat"], id: "bernays" },
  { keys: ["milgram", "socuri", "ascultare"], id: "obedienta" },
  { keys: ["linden", "foolproof", "prebunking", "vaccin psihologic"], id: "prebunking" },
  { keys: ["gerber", "get out the vote", "usa in usa", "afis"], id: "mobilizare-fata" },
  { keys: ["friston", "energie libera", "free energy", "surpriza"], id: "energie-libera" },
  { keys: ["barrett", "emotii construite", "constructed emotion"], id: "emotii-construite" },
  { keys: ["chaiken", "euristic sistematic", "heuristic"], id: "model-euristic" },
  { keys: ["vosoughi", "stiri false", "false news", "6 ori"], id: "stiri-false" },
  { keys: ["kunda", "rationament motivat", "motivated"], id: "rationament-motivat" },
  { keys: ["goebbels", "goebels", "ministrul propagandei"], id: "goebbels" },
  { keys: ["ivy lee", "ivy", "comunicat de presa"], id: "ivy-lee" },
  { keys: ["munzenberg", "munzenberg", "fatada", "comintern"], id: "munzenberg" },
  { keys: ["cambridge", "analytica", "microtargeting"], id: "cambridge-analytica" },
  { keys: ["lifton", "thought reform", "8 criterii", "opt criterii"], id: "lifton" },
  { keys: ["schein", "coercitiv", "coercive"], id: "schein" },
  { keys: ["ellul", "mit colectiv", "propaganda moderna"], id: "ellul" },
  { keys: ["hare", "psihopat", "snakes in suits", "pcl"], id: "hare" },
  { keys: ["loftus", "amintiri false", "memorie falsa"], id: "protocol-loftus" },
];

function namedFindings(body: string): Finding[] {
  const folded = fold(body);
  const hits: Finding[] = [];
  for (const law of laws) {
    if (!law.keys.some((key) => folded.includes(key))) continue;
    const entry = entryById.get(law.id);
    if (!entry) continue;
    hits.push({ entry, quote: quoteFor(body, law.keys), agent: entry.title });
  }
  return hits;
}

function byId(id: string) {
  return entryById.get(id);
}

function cueHits(folded: string, cue: string) {
  if (cue.includes(" ")) return folded.includes(cue);
  return folded.split(/[^a-z0-9]+/).some((word) => {
    if (word === cue) return true;
    if (!word.startsWith(cue) || word.length > cue.length + 3) return false;
    return !word.endsWith("ia") && !word.endsWith("ie");
  });
}

function runDesk(desk: (typeof desks)[number], folded: string, body: string): AgentReport {
  const cue = desk.cues.find((item) => cueHits(folded, item));
  if (!cue) {
    return { id: desk.id, name: desk.name, angle: desk.angle, hit: false, verdict: desk.miss };
  }
  const entry = desk.entries.map(byId).find((item): item is Entry => Boolean(item));
  const quote = quoteFor(body, [cue]);
  if (!entry) {
    return { id: desk.id, name: desk.name, angle: desk.angle, hit: false, verdict: desk.miss };
  }
  const short = quote.length > 90 ? `${quote.slice(0, 87)}…` : quote;
  const move = `Scoate „${short}”. ${plainTalk(desk.name)}`;
  return {
    id: desk.id,
    name: desk.name,
    angle: desk.angle,
    hit: true,
    entry,
    quote,
    verdict: plainTalk(desk.name),
    move,
  };
}

const said: Record<string, string> = {
  Frica: "Te sperie. Când îți e frică, judeci mai prost.",
  Recompensă: "Îți dă un premiu din când în când, ca să mai stai.",
  Angajament: "Te pune să zici un da mic în public. După aia e greu să zici nu.",
  Normă: "Zice că toți au făcut-o. Pare normal, chiar dacă nu e.",
  Autoritate: "Un expert a zis. Asculți eticheta, nu dovada.",
  Pierdere: "Ultima șansă. Te grăbește ca să nu te mai gândești.",
  Identitate: "Noi contra ei. Dacă nu ești cu noi, ești împotriva noastră.",
  Atenție: "Te ține în clip. Încă unul, că nu s-a închis.",
  Memorie: "O repetă până pare adevărată.",
  Decizie: "Îți aranjează alegerile. Ce vezi primul pare că l-ai ales tu.",
  Goebbels: "Repetă și dă un dușman. Emoția vine înaintea dovezii. Asta e avertisment, nu model.",
  "Ivy Lee": "Primul mesaj după scandal controlează ce se spune. Comunicatul nu e adevărul. E versiunea.",
  Münzenberg: "Mai multe organizații, același mesaj. Pare consens. E coordonare.",
  "Cambridge Analytica": "Același subiect, mesaje diferite. Știe ce te mișcă din ce ai dat click.",
  Lifton: "Grupul controlează ce auzi și ce poți spune. Dacă nu poți pleca, e tiparul.",
  Schein: "Presiune de la cei din jur, apoi ușurare când cedezi. Nu e magie. E cost.",
  Ellul: "Nu îți spune ce să crezi. Îți dă o poveste în care ce crezi deja are sens.",
  Hare: "Charm la început. Apoi folosire. Apoi nicio remușcare. Uită-te la timp, nu la prima impresie.",
  Bernays: "Nu vinzi produsul. Vinzi dorința. Omul crede că a ales.",
  Milgram: "Cineva cu halat a zis. Oameni obișnuiți au continuat. Autoritatea mută responsabilitatea.",
  Cialdini: "Șapte pârghii. Reciprocitate, angajament, dovadă socială, simpatie, autoritate, raritate, unitate.",
  Loftus: "Îți poți aminti ceva ce nu s-a întâmplat. Întrebarea schimbă amintirea.",
  Kahneman: "Sistemul rapid decide. Cel lent justifică. Ancora, cadrul, disponibilitatea.",
};

function plainTalk(name: string) {
  return said[name] ?? "Aici se împinge.";
}

export function talk(findings: Finding[], question: string) {
  if (findings.length === 0) {
    return "Am citit. Nu văd o împingere clară. Dacă e acolo, arată-mi fraza cu frica, acordul, urgența sau «toți au făcut-o».";
  }
  const lines = findings.slice(0, 4).map((item) => {
    const quote = item.quote.length > 80 ? `${item.quote.slice(0, 77)}…` : item.quote;
    const said = plainTalk(item.agent);
    const line = said === "Aici se împinge." ? firstLine(item.entry.summary) : said;
    return `• „${quote}”\n  ${line}`;
  });
  const lead = question.trim() ? `După „${question.trim().slice(0, 60)}”.` : "Am citit textul.";
  return `${lead}\n\n${lines.join("\n\n")}\n\nSpune „textul final” și ți-l dau curat, fără cererea ta amestecată.`;
}

export function replyTo(
  question: string,
  text: string,
  message: string,
  findings: Finding[],
): string {
  const asked = message.trim();
  if (!asked) return "Spune-mi: textul final, explică, sau schimbă ceva.";
  const folded = fold(asked);
  const askedLaw = namedFindings(asked)[0];
  if (askedLaw && /(ce e|ce este|explica|cine e|legea|pe inteles|ce zice|parerea)/.test(folded)) {
    const voice = plainTalk(askedLaw.entry.title.split(":")[0].trim()) || plainTalk(askedLaw.agent);
    return `${askedLaw.entry.title}.\n\n${firstLine(askedLaw.entry.summary)}\n\n${voice !== "Aici se împinge." ? voice : ""}\n\nStudiul e în fișă.`;
  }
  if (manipulation.test(folded)) {
    return "Nu îți scriu cum să-i împingi. Îți dau textul curat, sau îți spun pe românește ce face fraza.";
  }
  if (/(textul final|varianta finala|rescrie|da-mi textul|da mi textul|scrie textul|complet|varianta curata|da mi text)/.test(folded)) {
    return finalDraft(text, findings);
  }
  if (/(mai scurt|scurteaza|pe scurt|scurt)/.test(folded)) {
    const draft = finalDraft(text, findings);
    const body = draft.split("\n\n")[1] ?? draft;
    const short = body.split(/(?<=[.!?])\s+/).slice(0, 2).join(" ");
    return `Mai scurt:\n\n${short}`;
  }
  if (/(explica|ce inseamna|de ce|ce e |ce face|pe inteles)/.test(folded)) {
    const hit = findings.find((item) => folded.includes(fold(item.agent))) ?? findings[0];
    if (!hit) return "Nu văd o împingere clară. Spune-mi fraza.";
    return `„${hit.quote}”\n\n${plainTalk(hit.agent)}\n\nDacă vrei studiul, deschide fișa.`;
  }
  if (/(scoate|schimba|pune |fa-l|făl|alt ton|mai bland|mai direct)/.test(folded)) {
    return `${finalDraft(text, findings)}\n\nAm ținut cont de ce ai zis.`;
  }
  const names = findings.slice(0, 3).map((item) => plainTalk(item.agent)).join(" ");
  return names
    ? `Te ascult. În text: ${names}\n\nVrei textul final, o explicație, sau o schimbare?`
    : `Te ascult. Nu văd o împingere clară. Lipește fraza, sau spune-mi ce vrei să rămână.`;
}

function finalDraft(text: string, findings: Finding[]) {
  const source = text.trim();
  if (!source) return "Nu am un text de rescris. Lipește-l sus.";

  // Strip only meta-request lines (user instructions mixed in). Keep all content.
  const lines = source.split(/\n+/);
  const contentLines = lines.filter((line) => {
    const f = fold(line);
    return !(
      /^(de la \d|cat de bun|da mi|da-mi|textul final|rescrie|pe inteles|explica|vorbesc in fata|sa filez|sa pun|cat de bun e)/.test(f) ||
      f.length < 12
    );
  });
  const cleaned = contentLines.length > 0 ? contentLines.join("\n") : source;

  // Light cleanup: collapse extra spaces, keep all sentences.
  const body = cleaned
    .replace(/[ \t]+/g, " ")
    .replace(/\n{3,}/g, "\n\n")
    .trim();

  const notes = findings.length > 0
    ? `\n\nAm văzut: ${[...new Set(findings.map((item) => item.agent.toLowerCase()))].slice(0, 4).join(", ")}. Tu decizi ce rămâne.`
    : "";
  return `Textul final:\n\n${body}${notes}\nSpune dacă vrei mai scurt sau altă frază.`;
}

export function consult(question: string, material?: string): Consult {
  const asked = question.trim();
  const pasted = material?.trim() ?? "";
  const body = pasted || asked;
  if (!body) return { kind: "idle" };
  const foldedAsk = fold(asked);
  if (!pasted && foldedAsk.length < 24 && greeting.test(foldedAsk)) return { kind: "intro" };

  const folded = fold(body);
  const agents = desks.map((desk) => runDesk(desk, folded, body));
  const hits = agents.filter((agent) => agent.hit && agent.entry);
  const deskFindings: Finding[] = hits.map((agent) => ({
    entry: agent.entry as Entry,
    quote: agent.quote ?? "",
    agent: agent.name,
  }));
  const named = namedFindings(body).filter(
    (item) => !deskFindings.some((hit) => hit.entry.id === item.entry.id),
  );
  const findings = [...deskFindings, ...named];
  const moves = findings.map((item) => {
    const quote = item.quote.length > 90 ? `${item.quote.slice(0, 87)}…` : item.quote;
    return `„${quote}” — ${plainTalk(item.agent) === "Aici se împinge." ? firstLine(item.entry.summary) : plainTalk(item.agent)}`;
  });

  if (manipulation.test(fold(`${asked}\n${body}`))) {
    return {
      kind: "guard",
      text: "Nu îți scriu cum să-i faci să creadă sau să acționeze împotriva interesului lor. Zece agenți au citit textul. Îți arăt ce au prins și ce scoți, nu un script.",
      findings,
      moves,
      scanned: desks.length + laws.length,
      agents,
    };
  }

  if (findings.length === 0) {
    return {
      kind: "outside",
      text: "Am citit. Nu văd o împingere clară. Dacă e acolo, pune frica, acordul, urgența sau «toți au făcut-o».",
      suggestions: [],
      agents,
    };
  }

  return { kind: "answer", findings, moves, scanned: desks.length, agents };
}

export function passageFor(entry: Entry) {
  return [
    `# ${entry.title}`,
    entry.summary,
    entry.mechanism,
    `Substrat: ${entry.substrate}`,
    `Dovadă: ${entry.evidence}`,
    `Recunoaștere: ${entry.recognize}`,
    `Proiectare cinstită: ${entry.design}`,
    `Refuz: ${entry.refuse}`,
    `Limită: ${entry.limits}`,
  ].join("\n");
}
