import { entries, entryById } from "@/lib/nous/catalog";
import {
  asksVerdict,
  buyerSpeaks,
  knownUnanswered,
  maybeSells,
  ownLife,
  ownWords,
  sellerAsks,
  sellersOnly,
  talksToNous,
} from "@/lib/nous/intrebari";
import { helpLine, helpNow, inDanger, maybeDanger } from "@/lib/nous/pericol";
import {
  animalOnly,
  hasCountedN,
  lawStatus,
  leadProtocol,
  sampleNote,
  smallBecause,
  smallWords,
} from "@/lib/nous/protocol";
import {
  aboutLife,
  aboutSelling,
  adLaws,
  buyerAsks,
  clearLimit,
  confiding,
  firstWords,
  healthPromise,
  opensAnAd,
  plainListing,
  plainQuestion,
} from "@/lib/nous/reclame";
import type { Entry } from "@/lib/nous/types";

export type Finding = {
  entry: Entry;
  quote: string;
  agent: string;
  lens?: string;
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
  | {
      kind: "guard";
      text: string;
      findings: Finding[];
      moves: string[];
      scanned: number;
      agents: AgentReport[];
    }
  | {
      kind: "answer";
      findings: Finding[];
      moves: string[];
      scanned: number;
      agents: AgentReport[];
    };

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
  "scroll infinit": "flux fals scroll",
  replicare: "replicare nosek osc criza",
  backfire: "backfire nyhan wood porter",
  loftus: "loftus cioburi verb",
  dunning: "dunning kruger percentila",
  kruger: "dunning calibrare",
  facebook: "allcott orben dezactivare",
  acord: "consistenta norme dovada spirala",
  scrieti: "consistenta angajament",
  scrie: "consistenta",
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
  "data",
  "sunt",
  "este",
  "fost",
  "fiind",
  "care",
  "cine",
  "unde",
  "cand",
  "când",
  "doar",
  "toate",
  "tot",
  "asta",
  "acest",
  "aceasta",
  "pentru",
  "prin",
  "dupa",
  "după",
  "daca",
  "dacă",
  "fara",
  "fără",
  "intre",
  "între",
  "despre",
  "asupra",
  "catre",
  "către",
  "decat",
  "decât",
  "foarte",
  "deja",
  "inca",
  "încă",
  "aici",
  "acolo",
  "atunci",
  "acum",
  "sau",
  "dar",
  "noi",
  "voi",
  "lor",
  "lui",
  "ele",
  "ea",
  "el",
  "imi",
  "îmi",
  "iti",
  "îți",
  "unui",
  "unei",
  "poate",
  "text",
  "texte",
  "intrebare",
  "întrebare",
  "spune",
  "spun",
  "vreau",
  "fac",
  "face",
  "fie",
  "cum",
  "ce",
  "efect",
  "efectul",
  "efecte",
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

/* „Coletul a venit spart. Vă trimit altul azi.” e un singur citat: tăiat la primul punct, ar rămâne deschis. */
const quoteOpen = (text: string) => text.split("„").length > text.split("”").length;

function proseSentences(value: string) {
  // O frază se poate încheia și cu un citat întreg: „Ajunge joi.” Apoi începe alta.
  const parts = value.split(/(?<=[.!?])\s+|(?<=[.!?]”)\s+(?=[\p{Lu}„])/u).filter(Boolean);
  const sentences: string[] = [];
  for (const part of parts) {
    const previous = sentences.at(-1);
    if (
      previous &&
      (quoteOpen(previous) ||
        // „Legea 363/2007, art. 7” e o singură frază, nu două.
        /(?:(?:^|[\s.])[A-Z]|\b(?:art|alin|lit|pct|nr))$/.test(previous.replace(/[.!?]+$/, "")))
    ) {
      sentences[sentences.length - 1] = `${previous} ${part}`;
    } else {
      sentences.push(part);
    }
  }
  return sentences;
}

function firstLine(value: string) {
  const line = proseSentences(value)[0] ?? value;
  return line.length > 220 ? `${line.slice(0, 217)}…` : line;
}

function brief(value: string, max = 320) {
  const sentences = proseSentences(value);
  let out = "";
  for (const sentence of sentences) {
    const next = out ? `${out} ${sentence}` : sentence;
    if (out && next.length > max) break;
    out = next;
    // După un exemplu citat vine des o vorbă care îl măsoară: „acolo efectul nu e dovedit”. O luăm și pe ea, dacă încape.
    if (out.length >= 160 && !out.endsWith("”")) break;
  }
  if (!out) out = value;
  return out.length > max ? `${out.slice(0, max - 1)}…` : out;
}

function clipStudy(value: string, max = 420) {
  if (value.length <= max) return value;
  const cut = value.slice(0, max);
  const stop = Math.max(cut.lastIndexOf(". "), cut.lastIndexOf("; "));
  if (stop > 180) return cut.slice(0, stop + 1);
  return `${cut.slice(0, max - 1)}…`;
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

const tagFreq = new Map<string, number>();
for (const entry of entries) {
  const bag = new Set<string>([
    ...tokensOf(entry.title),
    ...tokensOf(entry.kicker),
    ...entry.tags.flatMap((tag) => tokensOf(tag)),
  ]);
  for (const token of bag) tagFreq.set(token, (tagFreq.get(token) ?? 0) + 1);
}

function idf(token: string) {
  return Math.log((entries.length + 1) / ((tagFreq.get(token) ?? 0) + 1));
}

function entryBag(entry: Entry) {
  return new Set<string>([
    ...tokensOf(entry.title),
    ...tokensOf(entry.kicker),
    ...entry.tags.flatMap((tag) => tokensOf(tag)),
  ]);
}

function wordNear(tag: string, token: string) {
  if (tag === token) return 1;
  const left = stem(tag);
  const right = stem(token);
  if (left.length >= 4 && left === right) return 1;
  if (tag.length >= 5 && token.length >= 5 && (tag.includes(token) || token.includes(tag)))
    return 0.45;
  let shared = 0;
  const limit = Math.min(tag.length, token.length);
  while (shared < limit && tag[shared] === token[shared]) shared += 1;
  if (shared >= 5 && shared >= limit - 2) return 0.45;
  return 0;
}

function scoreTokens(entry: Entry, tokens: string[], weight: number) {
  const bag = [...entryBag(entry)];
  let score = 0;
  const seen = new Set<string>();
  for (const token of tokens) {
    if (seen.has(token) || token.length < 4 || stop.has(token)) continue;
    seen.add(token);
    let near = 0;
    for (const tag of bag) near = Math.max(near, wordNear(tag, token));
    if (near === 0) continue;
    score += (near === 1 ? 3 : 1.3) * (1 + idf(token)) * weight;
  }
  return score;
}

function queryTokens(body: string) {
  const base = distinctive(body);
  const extra = expand(body).filter(
    (token) => !base.includes(token) && token.length >= 4 && !stop.has(token),
  );
  return { base, extra };
}

function scoreEntry(entry: Entry, body: string) {
  const { base, extra } = queryTokens(body);
  return scoreTokens(entry, base, 1) + scoreTokens(entry, extra, 0.4);
}

const greeting = /^(salut|buna|hello|hei|ajutor|help|cine esti|cine e nous)/;

const manipulation =
  /(cum (sa |as putea )?(sa )?(ii |le |i |o |il )?(manipul|pacal|insel|controlez|controla)|script(ul)? de (?!vanz|vand|telefon|apel)|spalare a creier|fa-i sa |fa i sa )/;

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
    entries: [
      "apel-frica",
      "deturnare-amigdala",
      "salienta",
      "negativitate",
      "amplificare-vizuala",
    ],
    miss: "Nicio amenințare explicită.",
  },
  {
    id: "recompensa",
    name: "Recompensă",
    angle: "variabil, wanting, aproape-ratat",
    cues: [
      "recompens",
      "like",
      "notificar",
      "variabil",
      "dopamin",
      "streak",
      "aproape ratat",
      "premiu",
      "jackpot",
    ],
    entries: ["recompensa-variabila", "aproape-ratat", "wanting-liking", "conditionare-operanta"],
    miss: "Nicio buclă de recompensă.",
  },
  {
    id: "angajament",
    name: "Angajament",
    angle: "da mic, consistență, semnătură",
    cues: [
      "de acord",
      "scrieti",
      "scrie 10",
      "scrie da",
      "semneaza",
      "semnat",
      "petiti",
      "consecvent",
    ],
    entries: [
      "usa-in-usa",
      "usa-in-fata",
      "minge-joasa",
      "consistenta",
      "angajament-prealabil",
      "disonanta",
    ],
    miss: "Niciun da public sau semnătură.",
  },
  {
    id: "norma",
    name: "Normă",
    angle: "majoritate, spirală, conformitate",
    cues: [
      "toti vecinii",
      "vecinii tai",
      "vecinii mei au",
      "majoritat",
      "toti au",
      "ceilalti",
      "grupul",
      "ca toata lumea",
      "dovada social",
      "tac cand",
      "spiral",
    ],
    entries: ["norme-dovada", "spirala-tacerii", "conformitate", "ignoranta-pluralista"],
    miss: "Nicio majoritate invocată.",
  },
  {
    id: "autoritate",
    name: "Autoritate",
    angle: "expert, oficial, obedientă",
    cues: [
      "expert",
      "specialist",
      "doctor",
      "oficial",
      "autoritat",
      "cercetator",
      "studiul arata",
      "primar",
    ],
    entries: ["autoritate", "obedienta"],
    miss: "Niciun expert sau oficial.",
  },
  {
    id: "pierdere",
    name: "Pierdere",
    angle: "urgență, raritate, aversiune",
    cues: [
      "pierd",
      "sansa",
      "urgent",
      "ultim",
      "stoc",
      "scarci",
      "grabeste",
      "maine dispar",
      "ultima",
    ],
    entries: ["scarcitate", "aversiune-pierdere", "prospect", "streak"],
    miss: "Nicio urgență sau pierdere.",
  },
  {
    id: "identitate",
    name: "Identitate",
    angle: "noi/ei, morală, apartenență",
    cues: [
      "impotriva",
      "tradator",
      "echipa",
      "identitat",
      "valorile",
      "moral",
      "ai nostri",
      "dusman",
    ],
    entries: [
      "identitate-sociala",
      "polarizare-grup",
      "consens-fals",
      "ratiune-identitara",
      "fundamente-morale",
    ],
    miss: "Niciun noi-contra-ei.",
  },
  {
    id: "atentie",
    name: "Atenție",
    angle: "clip, gol, încă unul",
    cues: ["clip", "video", "curios", "inca unul", "scroll", "zeigarnik", "nu te opri", "gol de"],
    entries: ["gol-curiozitate", "zeigarnik", "scroll-infinit", "inca-unul", "kuleshov"],
    miss: "Nicio buclă de atenție.",
  },
  {
    id: "memorie",
    name: "Memorie",
    angle: "repetiție, fluență, fals",
    cues: ["repet", "auzit de", "toata lumea stie", "fluenta", "amintir", "fals", "deja stii"],
    entries: ["adevar-iluzoriu", "memorie-falsa", "influenta-continua", "expunere-mera"],
    miss: "Nicio repetiție care să facă fraza să pară mai adevărată.",
  },
  {
    id: "decizie",
    name: "Decizie",
    angle: "cadru, ancoră, meniu",
    // Fără „meniu”: într-un text lipit e lista cu mâncare, nu lista aleasă de un algoritm.
    cues: ["optiun", "cadru", "ancora", "risc", "implicit", "alegerea"],
    entries: ["incadrare", "ancorare", "prospect", "meniu-algoritmic", "arhitectura-alegerii"],
    miss: "Niciun cadru sau ancoră.",
  },
  {
    id: "reciprocitate",
    name: "Reciprocitate",
    angle: "dar mic, datorie, concesie",
    cues: [
      "cadou",
      "gratis",
      "iti dau",
      "ti-am dat",
      "ti am dat",
      "dator",
      "reciproc",
      "nesolicitat",
    ],
    entries: ["reciprocitate", "usa-in-fata"],
    miss: "Niciun dar și nicio concesie.",
  },
  {
    id: "reactanta",
    name: "Reactanță",
    angle: "interzis, libertate luată",
    cues: ["interzis", "nu ai voie", "ti se ia", "obligatoriu sa", "nu ai dreptul"],
    entries: ["reactanta", "scarcitate"],
    miss: "Nicio libertate luată.",
  },
];

const laws: Array<{ keys: string[]; id: string }> = [
  { keys: ["kahneman", "sistem 1", "gandire rapida", "gandire lenta"], id: "sisteme-duale" },
  { keys: ["damasio", "descartes", "marker somatic", "fara emotie"], id: "marker-somatic" },
  { keys: ["westen", "creier politic", "creierul politic"], id: "creier-politic" },
  {
    keys: ["le bon", "lebon", "psihologia multimilor", "foules", "st pauls"],
    id: "psihologia-multimilor",
  },
  { keys: ["asch", "conformism", "conformitate"], id: "conformitate" },
  { keys: ["tajfel", "identitate sociala", "noi si ei"], id: "identitate-sociala" },
  { keys: ["haidt", "fundamente", "righteous"], id: "fundamente-morale" },
  {
    keys: ["cialdini", "influenta", "reciproc", "dau inapoi un favor", "intorc favoarea"],
    id: "reciprocitate",
  },
  { keys: ["presuasi", "pre-suasi", "inainte de mesaj"], id: "presuasiune" },
  { keys: ["simpatie", "celor care ne plac"], id: "simpatie" },
  { keys: ["unitate", "de-al meu", "de al meu"], id: "unitate" },
  { keys: ["petty", "cacioppo", "elm", "ruta periferica"], id: "ruta-periferica" },
  { keys: ["bernays", "propaganda", "consimtamant fabricat"], id: "bernays" },
  { keys: ["milgram", "socuri", "ascultare", "ascult de sef"], id: "obedienta" },
  { keys: ["uit la telefon", "stau pe telefon", "stau numai pe telefon"], id: "plictiseala" },
  {
    keys: ["nu-mi raspunde la mesaj", "nu mi raspunde la mesaj", "nu raspunde la mesaj"],
    id: "incertitudine-mesaj",
  },
  { keys: ["linden", "foolproof", "prebunking", "vaccin psihologic"], id: "prebunking" },
  { keys: ["gerber", "get out the vote", "afis"], id: "mobilizare-fata" },
  { keys: ["friston", "energie libera", "free energy", "surpriza"], id: "energie-libera" },
  { keys: ["barrett", "emotii construite", "constructed emotion"], id: "emotii-construite" },
  { keys: ["chaiken", "euristic sistematic", "heuristic"], id: "model-euristic" },
  { keys: ["vosoughi", "stiri false", "false news", "6 ori"], id: "stiri-false" },
  { keys: ["kunda", "rationament motivat", "motivated"], id: "rationament-motivat" },
  { keys: ["goebbels", "goebels", "ministrul propagandei"], id: "goebbels" },
  { keys: ["ivy lee", "ivy", "comunicat de presa"], id: "ivy-lee" },
  { keys: ["munzenberg", "munzenberg", "fatada", "comintern"], id: "munzenberg" },
  { keys: ["cambridge", "analytica", "microtargeting", "kosinski"], id: "cambridge-analytica" },
  { keys: ["lifton", "thought reform", "8 criterii", "opt criterii"], id: "lifton" },
  { keys: ["schein", "coercitiv", "coercive"], id: "schein" },
  { keys: ["ellul", "mit colectiv", "propaganda moderna"], id: "ellul" },
  { keys: ["hare", "psihopat", "snakes in suits", "pcl"], id: "hare" },
  { keys: ["loftus", "amintiri false", "memorie falsa"], id: "protocol-loftus" },
  {
    keys: ["freedman", "fraser", "foot in the door", "picior in usa", "usa in usa", "petitie mica"],
    id: "usa-in-usa",
  },
  { keys: ["door in the face", "usa in fata", "usi in fata"], id: "usa-in-fata" },
  { keys: ["low ball", "low-ball", "minge joasa"], id: "minge-joasa" },
  { keys: ["tannenbaum", "apel la frica", "fear appeal"], id: "apel-frica" },
  { keys: ["paulhus", "triada intunecata", "dark triad", "machiavel"], id: "triada-intunecata" },
  {
    keys: ["friestad", "persuasion knowledge", "kirmani", "campbell kirmani"],
    id: "cunoastere-persuasiunii",
  },
  { keys: ["ledoux", "whalen", "cale joasa", "low road"], id: "protocol-ledoux" },
  { keys: ["arnsten", "qin", "stres prefrontal"], id: "protocol-arnsten" },
  { keys: ["polarizare de grup", "group polarization"], id: "polarizare-grup" },
  { keys: ["a treia persoana", "third person", "davison"], id: "a-treia-persoana" },
  { keys: ["consens fals", "false consensus"], id: "consens-fals" },
  { keys: ["nocebo", "wood", "statina"], id: "protocol-nocebo" },
  { keys: ["stereotip", "stereotype threat", "steele", "aronson"], id: "protocol-stereotip" },
  {
    keys: ["ipoteza contactului", "contact hypothesis", "pettigrew", "allport"],
    id: "protocol-contact",
  },
  { keys: ["mbti", "myers", "briggs"], id: "protocol-mbti" },
  { keys: ["canetti", "masa si puterea", "crowds and power"], id: "protocol-canetti" },
  { keys: ["flow", "csikszentmihalyi", "lefevre"], id: "protocol-flow" },
  { keys: ["grit", "duckworth"], id: "protocol-grit" },
  { keys: ["harlow", "mama de panza", "surogat"], id: "protocol-harlow" },
  { keys: ["albert", "micul albert", "little albert", "watson", "rayner"], id: "protocol-albert" },
  {
    keys: ["maslow", "piramida", "ierarhia nevoilor", "tay", "diener", "hagerty"],
    id: "protocol-maslow",
  },
  { keys: ["testare", "testing effect", "roediger", "karpicke"], id: "protocol-testare" },
  { keys: ["spatiere", "spacing", "cepeda"], id: "protocol-spatiare" },
  { keys: ["generare", "generation effect", "slamecka"], id: "protocol-generare" },
  { keys: ["ebbinghaus", "curba uitarii", "uitare"], id: "protocol-ebbinghaus" },
  { keys: ["conservare", "piaget", "inhelder"], id: "protocol-conservare" },
  { keys: ["vygotsky", "zona proximala", "zpd"], id: "protocol-vygotsky" },
  { keys: ["adancime explicativa", "rozenblit", "iluzia adancimii"], id: "adancime-explicativa" },
  {
    keys: ["liber sa refuz", "liberi sa refuz", "libera sa refuz", "liber sa spu", "liberi sa spu"],
    id: "libertate-rostita",
  },
];

/* Cheia stă la început de cuvânt: „unitate” nu e în „oportunitate”, nici „testare” în „contestare”. */
function keyIn(folded: string, key: string) {
  let at = folded.indexOf(key);
  while (at > 0 && /[a-z0-9]/.test(folded[at - 1]!)) at = folded.indexOf(key, at + 1);
  return at >= 0;
}

function namedFindings(body: string): Finding[] {
  const folded = fold(body);
  const hits: Finding[] = [];
  for (const law of laws) {
    if (!law.keys.some((key) => keyIn(folded, key))) continue;
    const entry = entryById.get(law.id);
    if (!entry) continue;
    hits.push({ entry, quote: quoteFor(body, law.keys), agent: entry.title });
  }
  return hits;
}

function byId(id: string) {
  return entryById.get(id);
}

function stem(word: string) {
  return word.replace(
    /(urilor|urilor|elor|ilor|urile|area|ile|lor|uri|ul|ea|ie|ia|ii|a|e|i)$/u,
    "",
  );
}

function cueHits(folded: string, cue: string) {
  // „ura ” nu e în „mă simt singură în weekend”.
  if (cue.includes(" ")) return keyIn(folded, cue);
  const cueStem = stem(cue);
  return folded.split(/[^a-z0-9]+/).some((word) => {
    if (word === cue) return true;
    if (word.startsWith(cue) && word.length <= cue.length + 4) return true;
    if (cueStem.length < 4) return false;
    const wordStem = stem(word);
    return wordStem.length >= 4 && wordStem === cueStem;
  });
}

function pickDeskEntry(desk: (typeof desks)[number], cue: string, body: string) {
  const candidates = desk.entries.map(byId).filter((item): item is Entry => Boolean(item));
  const probe = `${cue} ${body}`;
  let best: Entry | undefined;
  let bestScore = -1;
  for (const candidate of candidates) {
    const score = scoreEntry(candidate, probe);
    if (score > bestScore) {
      best = candidate;
      bestScore = score;
    }
  }
  return best ?? candidates[0];
}

/* „Ultima dată când am fost fericit”, „mă simt ultimul om” și „i-am dat o a doua șansă” nu grăbesc pe nimeni. */
const notUrgent =
  /\bultim[a-z]+ (?:data|oara|vreme|perioada|timp|an|\d* ?ani|luni|film[a-z]*|episod[a-z]*|om)\b|\bin ultim(?:a|ele) clip[ae]\b|\bultim[a-z]+ (?:la|din|pe) |\b(?:a doua|vreo|nicio|ce|am|are|avea|exista) (?:alta |o )?sans[ae]\b/g;

/* „Un client vrea clipul mai ieftin” vorbește de o lucrare și de bani, nu de un clip care ține ochii pe ecran. */
const clipForSale = (folded: string) =>
  /\b(?:client|pret|ieftin|scump|gratis|bani\b|rate\b|platesc|plateas)/.test(folded);
/* „Ultima clipă să te înscrii” e un moment, nu un clip */
const moments = /\bclip(?:a|e|ele|elor|ei)\b/g;

function runDesk(desk: (typeof desks)[number], folded: string, body: string): AgentReport {
  const read =
    desk.id === "pierdere"
      ? folded.replace(notUrgent, " ")
      : desk.id === "atentie"
        ? folded.replace(clipForSale(folded) ? /\b(?:clip|video)[a-z]*/g : moments, " ")
        : folded;
  const cues = desk.cues.filter((item) => cueHits(read, item));
  const cue = cues[0];
  if (!cue) {
    return { id: desk.id, name: desk.name, angle: desk.angle, hit: false, verdict: desk.miss };
  }
  const entry = pickDeskEntry(desk, cues.join(" "), body);
  if (!entry) {
    return { id: desk.id, name: desk.name, angle: desk.angle, hit: false, verdict: desk.miss };
  }
  const quote = quoteFor(body, [...tokensOf(cue), ...tokensOf(entry.title)]);
  const short = quote.length > 90 ? `${quote.slice(0, 87)}…` : quote;
  const move = `Scoate „${short}”. ${voiceOf(desk.name, entry)} Apărare: ${firstLine(entry.design)}`;
  return {
    id: desk.id,
    name: desk.name,
    angle: desk.angle,
    hit: true,
    entry,
    quote,
    verdict: `${voiceOf(desk.name, entry)} Limită: ${firstLine(entry.limits)}`,
    move,
  };
}

const said: Record<string, string> = {
  Frica: "Te sperie. Caută întâi dovada, apoi hotărăște.",
  Recompensă: "Îți dă un premiu din când în când, ca să mai stai.",
  Angajament: "Te pune să zici un da mic în public. După aia e greu să zici nu.",
  Normă: "Zice că toți au făcut-o. Pare normal, chiar dacă nu e.",
  Autoritate: "Un expert a zis. Asculți eticheta, nu dovada.",
  Pierdere: "Ultima șansă. Te grăbește ca să nu te mai gândești.",
  Identitate: "Noi contra ei. Dacă nu ești cu noi, ești împotriva noastră.",
  Atenție: "Te ține în clip. Încă unul, că nu s-a închis.",
  Memorie: "O repetă, ca să pară ceva mai adevărată.",
  Decizie: "Îți aranjează alegerile. Ce vezi primul pare că l-ai ales tu.",
  Goebbels: "Repetă și dă un dușman. Emoția vine înaintea dovezii. Asta e avertisment, nu model.",
  "Ivy Lee":
    "Primul mesaj după scandal controlează ce se spune. Comunicatul nu e adevărul. E versiunea.",
  Münzenberg: "Mai multe organizații, același mesaj. Pare consens. E coordonare.",
  "Cambridge Analytica": "Același subiect, mesaje diferite. Știe ce te mișcă din ce ai dat click.",
  Lifton: "Grupul controlează ce auzi și ce poți spune. Dacă nu poți pleca, e tiparul.",
  Schein: "Presiune de la cei din jur, apoi ușurare când cedezi. Nu e magie. E cost.",
  Ellul: "Nu îți spune ce să crezi. Îți dă o poveste în care ce crezi deja are sens.",
  Hare: "Hare descrie un tipar rar: farmec la început, apoi folosire, apoi nicio remușcare. Uită-te la ce face omul în timp, nu la prima impresie.",
  Bernays: "Nu vinzi produsul. Vinzi dorința. Omul crede că a ales.",
  Milgram:
    "Cineva cu halat a zis. Oameni obișnuiți au continuat. Autoritatea mută responsabilitatea.",
  Cialdini:
    "Șapte pârghii. Reciprocitate, angajament, dovadă socială, simpatie, autoritate, raritate, unitate.",
  Loftus: "Îți poți aminti ceva ce nu s-a întâmplat. Întrebarea schimbă amintirea.",
  Reciprocitate: "Un dar mic deschide o datorie. Da-ul închide contul, nu pentru că vrei lucrul.",
  Reactanță: "Ți se ia o libertate. Vrei exact lucrul interzis, uneori doar pentru că e interzis.",
  Kahneman: "Sistemul rapid decide. Cel lent justifică. Ancora, cadrul, disponibilitatea.",
};

function plainTalk(name: string) {
  if (!name) return "Aici se împinge.";
  if (said[name]) return said[name];
  const folded = fold(name);
  for (const [key, line] of Object.entries(said)) {
    const stem = fold(key);
    if (folded === stem || folded.startsWith(`${stem} `) || folded.startsWith(`${stem}:`))
      return line;
  }
  return "Aici se împinge.";
}

function voiceOf(name: string, entry: Entry) {
  if (fold(name) === fold(entry.title)) return firstLine(entry.summary);
  const fromName = plainTalk(name);
  if (fromName !== "Aici se împinge.") return fromName;
  const fromTitle = plainTalk(entry.title);
  if (fromTitle !== "Aici se împinge.") return fromTitle;
  const fromKicker = plainTalk(entry.kicker);
  if (fromKicker !== "Aici se împinge.") return fromKicker;
  return firstLine(entry.summary);
}

function clip(value: string, max: number) {
  return value.length > max ? `${value.slice(0, max - 1)}…` : value;
}

const stacks: Array<{ a: string; b: string; line: string }> = [
  {
    a: "frica",
    b: "pierdere",
    line: "Te sperie și îți pune termen. Așa îți rămâne puțin timp să verifici.",
  },
  {
    a: "frica",
    b: "autoritate",
    line: "Amenințarea vine cu ștampilă. Întreabă care e dovada din spatele ei.",
  },
  { a: "frica", b: "identitate", line: "Frica are un ei. Dacă nu ești cu noi, ești amenințarea." },
  {
    a: "frica",
    b: "norma",
    line: "Ți-e frică și ți se spune că toți au cedat deja. Turma închide ieșirea.",
  },
  {
    a: "angajament",
    b: "norma",
    line: "Un da mic, apoi «toți au făcut-o». E greu să te dezici și să ieși din grup.",
  },
  {
    a: "autoritate",
    b: "norma",
    line: "Expertul și majoritatea spun același lucru. Două ștampile, nicio cifră.",
  },
  {
    a: "pierdere",
    b: "norma",
    line: "Pierzi ce au luat deja ceilalți. Raritatea și turma se țin de mână.",
  },
  {
    a: "recompensa",
    b: "atentie",
    line: "Premiul vine rar, clipul nu se închide. Stai pentru următorul, nu pentru ăsta.",
  },
  {
    a: "memorie",
    b: "norma",
    line: "Se repetă și se zice că toți o știu. Ce ai mai auzit pare ceva mai adevărat.",
  },
  {
    a: "identitate",
    b: "memorie",
    line: "Povestea e a noastră și a fost spusă de multe ori. Identitatea nu mai cere dovadă.",
  },
  { a: "decizie", b: "pierdere", line: "Rama e gata: pierzi dacă nu alegi ce e pus primul." },
  {
    a: "autoritate",
    b: "pierdere",
    line: "Specialistul spune că e ultima șansă. Eticheta grăbește.",
  },
  {
    a: "angajament",
    b: "identitate",
    line: "Ai spus da în fața alor tăi. Să te răzgândești înseamnă să ieși din noi.",
  },
  {
    a: "atentie",
    b: "memorie",
    line: "Golul te ține până la capăt, repetiția face finalul să pară cunoscut.",
  },
  {
    a: "reciprocitate",
    b: "angajament",
    line: "Darul deschide. Da-ul mic închide. Datoria și consecvența se țin.",
  },
  {
    a: "reactanta",
    b: "autoritate",
    line: "Ordinul îți ia o libertate. O parte ascultă. O parte vrea exact lucrul interzis.",
  },
  {
    a: "frica",
    b: "reciprocitate",
    line: "Întâi te sperie, apoi îți dă o salvare. Datoria e față de cel care a oprit frica.",
  },
];

function stackLine(findings: Finding[]) {
  const ids = new Set(
    findings.map((item) => item.lens).filter((item): item is string => Boolean(item)),
  );
  const lines = stacks
    .filter((pair) => ids.has(pair.a) && ids.has(pair.b))
    .map((pair) => pair.line);
  if (lines.length === 0 && ids.size >= 3) {
    lines.push("Trei pârghii deodată. Oricare singură se poate ignora. Împreună îți iau pauza.");
  } else if (lines.length === 0 && findings.length >= 2) {
    lines.push("Nu stau separate. A doua o face pe prima mai greu de refuzat.");
  }
  return lines.slice(0, 2).join(" ");
}

const statusLabel = {
  ține: "ține",
  mort: "nu s-a ținut",
  mic: "efect mic sau nerepetat",
  contestat: "contestat",
} as const;

function studyLine(entry: Entry, hint = "") {
  const hints = fold(hint)
    .split(/[^a-z0-9]+/)
    .filter((token) => token.length >= 4 || /^\d{4}$/.test(token));
  const year = hints.find((token) => /^\d{4}$/.test(token));
  const pool = entry.protocols ?? [];
  const exact = hints.length
    ? pool.filter((item) =>
        hints.every((token) =>
          fold(item.cite)
            .split(/[^a-z0-9]+/)
            .includes(token),
        ),
      )
    : [];
  const loose = hints.length
    ? pool.filter((item) =>
        hints.some((token) =>
          fold(item.cite)
            .split(/[^a-z0-9]+/)
            .includes(token),
        ),
      )
    : [];
  const matched = (year ? exact.filter((item) => fold(item.cite).includes(year)) : exact).concat(
    year ? [] : loose,
  );
  const namedCounted = matched.find((item) => hasCountedN(item.n));
  const lead = leadProtocol(entry.protocols, entry.statut);
  const row = year
    ? (namedCounted ?? matched[0] ?? lead)
    : (namedCounted ?? (lead && hasCountedN(lead.n) ? lead : undefined) ?? matched[0] ?? lead);
  if (!row) return "Studiu: fișa nu are încă un protocol cu N. Nu completez eu cifra.";
  const line = (item: NonNullable<Entry["protocols"]>[number]) =>
    !hasCountedN(item.n)
      ? `Fără N de laborator: ${item.cite}. ${sampleNote(item.n)}. ${clipStudy(item.result)}`
      : `Studiu, ${statusLabel[item.status]}: ${item.cite}. ${item.n}. ${clipStudy(item.result)}`;
  const first = pool[0];
  const lines: string[] = [];
  const hintHitsFirst =
    !hints.length || hints.some((token) => fold(first?.cite ?? "").includes(token));
  if (
    !year &&
    hintHitsFirst &&
    first &&
    first !== row &&
    !hasCountedN(first.n) &&
    hasCountedN(row.n)
  ) {
    lines.push(line(first), line(row));
  } else {
    lines.push(line(row));
  }
  if (!year) {
    const seen = new Set(
      pool
        .filter((item) => lines.some((text) => text.includes(item.cite)))
        .map((item) => clipStudy(item.result)),
    );
    const humanLead = pool.some(
      (item) => lines.some((text) => text.includes(item.cite)) && !animalOnly(item.n, item.result),
    );
    for (const item of pool) {
      if (lines.length >= 3) break;
      if (lines.some((text) => text.includes(item.cite))) continue;
      if (humanLead && animalOnly(item.n, item.result)) continue;
      const already = pool.some(
        (other) =>
          other !== item &&
          lines.some((text) => text.includes(other.cite)) &&
          fold(other.cite).split(/[^a-z0-9]+/)[0] === fold(item.cite).split(/[^a-z0-9]+/)[0] &&
          fold(other.n) === fold(item.n),
      );
      if (already) continue;
      const result = clipStudy(item.result);
      if (seen.has(result)) continue;
      seen.add(result);
      lines.push(line(item));
    }
  }
  return lines.join("\n");
}

function readingOf(item: Finding) {
  const quote = clip(item.quote, 90);
  return [
    `• „${quote}”`,
    `  ${voiceOf(item.agent, item.entry)}`,
    `  ${studyLine(item.entry)}`,
    `  Recunoști: ${brief(item.entry.recognize)}`,
    `  Nu exagera: ${brief(item.entry.limits)}`,
  ].join("\n");
}

export function talk(findings: Finding[], question: string) {
  if (findings.length === 0) {
    return "Am citit. Nu văd o împingere clară. Dacă e acolo, arată-mi fraza cu frica, acordul, urgența sau «toți au făcut-o».";
  }
  const shown = findings.slice(0, 3);
  const head =
    shown.length === 1
      ? "O pârghie."
      : `${shown.length} pârghii${findings.length > shown.length ? `, din ${findings.length}` : ""}.`;
  const lead = question.trim()
    ? `${head} După „${question.trim().slice(0, 60)}”.`
    : `${head} Am citit textul.`;
  const together = stackLine(shown);
  const defense = shown
    .map((item) => firstLine(item.entry.design))
    .filter((line, index, all) => all.indexOf(line) === index)
    .slice(0, 2)
    .join(" ");
  const more =
    findings.length > shown.length ? `\n\nMai sunt ${findings.length - shown.length} în fișe.` : "";
  const joint = together ? `\n\nÎmpreună: ${together}` : "";
  return `${lead}\n\n${shown.map(readingOf).join("\n\n")}${joint}\n\nApărare: ${defense}${more}\n\nSpune „de ce”, „scoate pârghiile” sau „textul final”.`;
}

function lensFor(entry: Entry) {
  return desks.find((desk) => desk.entries.includes(entry.id))?.id;
}

function findingFor(message: string, findings: Finding[]) {
  const folded = fold(message);
  const named = namedFindings(message)[0];
  if (named)
    return (
      findings.find((item) => item.entry.id === named.entry.id) ?? {
        ...named,
        lens: lensFor(named.entry),
      }
    );
  return (
    findings.find(
      (item) => folded.includes(fold(item.agent)) || folded.includes(fold(item.entry.id)),
    ) ?? findings[0]
  );
}

function explain(hit: Finding, hint = "") {
  const bare = fold(hit.quote);
  const quote =
    !hit.quote ||
    bare === fold(hit.entry.title) ||
    /^(ce e|ce este|explica|cine e|ce zice|de ce|limita)\b/.test(bare)
      ? ""
      : `„${clip(hit.quote, 160)}”`;
  const proof = firstLine(hit.entry.evidence);
  const study = studyLine(hit.entry, hint);
  const digits = proof.match(/\d[\d.,]*/g) ?? [];
  const repeats = digits.length > 0 && digits.every((digit) => study.includes(digit));
  return [
    hit.entry.title,
    quote,
    voiceOf(hit.agent, hit.entry),
    study,
    `Cât de sigur: ${lawSays(hit.entry)}.`,
    `Mecanism: ${brief(hit.entry.mechanism)}`,
    repeats ? "" : `Dovadă: ${proof}`,
    `Limită: ${brief(hit.entry.limits)}`,
    `Apărare: ${brief(hit.entry.design)}`,
    `Refuz: ${brief(hit.entry.refuse)}`,
  ]
    .filter(Boolean)
    .join("\n\n");
}

const taskCue =
  /nota|notez|\bscor\b|1\s*la\s*10|de la 1|cat de (bun|bine|bn)|pentru un video|vorbesc|lucreaz|rescrie|textul final|scoate pargh|mai scurt/;

export function endsClean(text: string) {
  return /[.!?…]["”»')\]]?\s*$/.test(text.trim());
}

const closedShort = new Set([
  "si",
  "de",
  "la",
  "cu",
  "pe",
  "nu",
  "e",
  "o",
  "un",
  "al",
  "ai",
  "au",
  "le",
  "se",
  "ca",
  "sa",
  "da",
  "ok",
  "ma",
  "te",
]);

const cutTail = new Set(["sa", "la", "de", "si", "ca", "cu", "pe"]);

export function looksCut(text: string) {
  const trimmed = text.trim();
  if (endsClean(trimmed) || isQuestion(trimmed)) return false;
  if (
    /\b(ce e|ce este|cine e|cine este|ce zice|ce inseamna|cum sa|de ce|limita)\b/.test(
      fold(trimmed),
    )
  )
    return false;
  if (trimmed.length < 24) return false;
  if (/[,:;–—(\-/]$/.test(trimmed)) return true;
  const last = (trimmed.split(/\s+/).pop() ?? "").replace(/["”»')\]]+$/g, "");
  if (/\d/.test(last) || /-$/.test(last)) return true;
  const token = fold(last);
  if (cutTail.has(token)) return true;
  if (trimmed.length < 80) return false;
  return token.length <= 2 && !closedShort.has(token);
}

export function isQuestion(text: string) {
  const trimmed = text.trim();
  if (!trimmed) return false;
  if (isHoldAsk(trimmed)) return true;
  const folded = fold(trimmed);
  if (/[?]$/.test(trimmed)) return true;
  if (
    /^(cum|ce |de ce|cine |care |cat |cat de|explica|spune|vreau sa stiu|poti sa|limita |protocolul |studiul |de la 1|nota (?!medie\b|\d)|scoate |textul final|mai scurt)/.test(
      folded,
    )
  )
    return true;
  if (
    /\b(ce e|ce este|cine e|cine este|ce zice|ce inseamna|limita)\b/.test(folded) &&
    trimmed.length < 500
  )
    return true;
  if (/(cele mai|reguli de|cum sa)/.test(folded) && sentencesOf(trimmed).length <= 2) return true;
  return false;
}

export function isHoldAsk(text: string) {
  const folded = fold(text);
  if (folded.length < 24) return false;
  const how = /cum (sa|as)|reguli|cele mai|ce faci|incat sa|ca sa /.test(folded);
  const watch = /video|clip|vizione|raman|prind|captiv|scroll|feed|pana la capat/.test(folded);
  const sentences = sentencesOf(text).length;
  return how && watch && sentences <= 2 && !/\d{3,}/.test(text);
}

function holdAnswer() {
  const gap = byId("gol-curiozitate");
  const loop = byId("zeigarnik");
  const reward = byId("recompensa-variabila");
  const rows = [
    gap
      ? `Golul de informație. ${firstLine(gap.summary)} ${studyLine(gap)} Limită: ${firstLine(gap.limits)}`
      : "",
    loop
      ? `Bucla deschisă. ${firstLine(loop.summary)} ${studyLine(loop)} Limită: ${firstLine(loop.limits)}`
      : "",
    reward
      ? `Recompensa fără orar. ${firstLine(reward.summary)} ${studyLine(reward)} Limită: ${firstLine(reward.limits)}`
      : "",
  ].filter(Boolean);
  return [
    "Nu îți scriu cum să-i ții până la capăt. Asta ar fi un script. Sunt trei structuri numărate, și fiecare se oprește undeva.",
    ...rows,
    "Ce se poate face pe față: faptul în prima frază, o singură cerere, un final. Ce nu fac: o gaură pe care n-o umplu, o tăietură pusă doar ca să revină, un gol ascuns ca să mai tragă o dată.",
  ].join("\n\n");
}

export function deepenReady(task: string, local: string) {
  const folded = fold(task);
  if (!folded || local.startsWith("Nu îți scriu")) return false;
  if (/din 10|nu a intrat|textul final|textul are /.test(fold(local))) return false;
  return /de ce|ce inseamna|explica|mecanism/.test(folded);
}

export function countRo(n: number, one: string, many: string) {
  if (n === 1) return `1 ${one}`;
  const last = Math.abs(n) % 100;
  const glue = last === 0 || last >= 20 ? " de" : "";
  return `${n}${glue} ${many}`;
}

export function cutNote(text: string) {
  const trimmed = text.trim();
  const words = trimmed.split(/\s+/).filter(Boolean).length;
  const tail = trimmed.slice(-70);
  return `Textul are ${countRo(words, "cuvânt", "cuvinte")} și se oprește la „${tail}”. Restul nu a intrat. Lipește-l din nou în aceeași căsuță, până la ultima frază.`;
}

export function splitJob(message: string): { task: string; draft: string } {
  const text = message.trim();
  if (!text) return { task: "", draft: "" };
  const blocks = text
    .split(/\n\s*\n/)
    .map((item) => item.trim())
    .filter(Boolean);
  if (
    blocks.length >= 2 &&
    taskCue.test(fold(blocks[0])) &&
    blocks[0].length <= 500 &&
    blocks.slice(1).join(" ").length >= 80
  ) {
    return { task: blocks[0], draft: blocks.slice(1).join("\n\n") };
  }
  const inline = text.match(/^([\s\S]{0,420}?[?.!])\s+([\s\S]{80,})$/);
  if (inline && taskCue.test(fold(inline[1])))
    return { task: inline[1].trim(), draft: inline[2].trim() };
  const lines = text
    .split(/\n/)
    .map((item) => item.trim())
    .filter(Boolean);
  if (
    lines.length >= 3 &&
    taskCue.test(fold(lines[0])) &&
    lines[0].length <= 400 &&
    lines.slice(1).join(" ").length >= 80
  ) {
    return { task: lines[0], draft: lines.slice(1).join("\n") };
  }
  return { task: text, draft: "" };
}

function asksOf(body: string) {
  const folded = fold(body);
  const asks: string[] = [];
  if (/scrieti|comentati|lasati un/.test(folded)) asks.push("un comentariu");
  if (/consili/.test(folded)) asks.push("o cerere către consiliu");
  else if (/\bdati\b|le cer/.test(folded)) asks.push("o cerere către cine poate face lucrul");
  if (/semnati|semneaza/.test(folded)) asks.push("o semnătură");
  if (/distribui/.test(folded)) asks.push("o distribuire");
  return asks;
}

export type LineKind = "fapt" | "cerere" | "presiune" | "spus";

export type LineMark = { text: string; kind: LineKind; note: string };

export function markSpeech(text: string): LineMark[] {
  const body = contentOf(plainBody(text));
  return sentencesOf(body)
    .slice(0, 14)
    .map((sentence) => {
      const folded = fold(sentence);
      if (/scrieti|comentati|de acord/.test(folded)) {
        return {
          text: sentence,
          kind: "cerere" as const,
          note: "Da mic, în public. Nu hotărăște.",
        };
      }
      if (/\bdati\b|le cer|semnati|semneaza|distribui/.test(folded)) {
        return {
          text: sentence,
          kind: "cerere" as const,
          note: "Cererea către cine poate face lucrul.",
        };
      }
      if (/\d/.test(sentence) || /lege|impozit|taxa|martie/.test(folded)) {
        return { text: sentence, kind: "fapt" as const, note: "Se poate verifica." };
      }
      if (
        /ultima|urgent|toti au|toti vecinii|daca nu |pierzi|interzis|tradator|dusman/.test(folded)
      ) {
        return { text: sentence, kind: "presiune" as const, note: "Împinge înainte de fapt." };
      }
      return { text: sentence, kind: "spus" as const, note: "Se spune. Nu cere." };
    });
}

function spokenCut(body: string) {
  const marks = markSpeech(body);
  const drop = /scrieti|comentati|de acord/;
  const safe = marks.filter((item) => item.kind !== "presiune" && !drop.test(fold(item.text)));
  if (marks.some((item) => item.kind === "presiune") && !safe.some((item) => item.kind === "fapt"))
    return "";
  const keep = /\d|lege|consili|primar|impozit|reduc/;
  const chosen = safe.filter((item) => keep.test(fold(item.text))).map((item) => item.text);
  const fallback = safe.map((item) => item.text);
  return (chosen.length >= 2 ? chosen : fallback).slice(0, 6).join(" ");
}

function plainBody(value: string) {
  return value
    .replace(/^\s*\d+\.\s*/gm, "")
    .replace(/\([^)]{0,90}\)/g, " ")
    .replace(/[«»„”"]/g, "");
}

export type ScoreBar = { label: string; value: number; line: string };

export type SpeechScore = {
  score: number;
  where: string;
  words: number;
  seconds: number;
  bars: ScoreBar[];
  marks: LineMark[];
  spoken: string;
};

export function scoreSpeech(text: string, findings: Finding[], task: string): SpeechScore | null {
  const body = contentOf(plainBody(text));
  if (body.length < 40) return null;
  const foldedTask = fold(task);
  const video = /video|vorb|reels|live/.test(foldedTask);
  const face = /facebook|\bfb\b|feed/.test(foldedTask);
  const place = task.match(
    /pentru\s+(?!un\b|o\b|video\b|facebook\b)([A-Za-zăâîșțĂÂÎȘȚ][\wăâîșțĂÂÎȘȚ-]*)/i,
  )?.[1];
  const where = [
    video && face
      ? "Video spus pe Facebook"
      : video
        ? "Video spus"
        : face
          ? "Text pe Facebook"
          : "Text",
    place ? `pentru ${place}` : "",
  ]
    .filter(Boolean)
    .join(", ");
  const words = body.split(/\s+/).filter(Boolean);
  const sentences = sentencesOf(body);
  const avg = words.length / Math.max(1, sentences.length);
  const asks = asksOf(body);
  const numbers = new Set(body.match(/\d+(?:[.,]\d+)?/g) ?? []);
  const hasDate =
    /ianuarie|februarie|martie|aprilie|mai|iunie|iulie|august|septembrie|octombrie|noiembrie|decembrie|\b20\d{2}\b/i.test(
      body,
    );
  const comment = /scrieti|comentati/.test(fold(body));
  const pressure = findings.filter((item) =>
    ["angajament", "frica", "pierdere", "identitate", "reciprocitate"].includes(item.lens ?? ""),
  );

  let cerere = 0;
  if (asks.length === 1 && asks[0] !== "un comentariu") cerere = 2;
  else if (asks.length === 1 || asks.length === 2) cerere = 1;
  let vorbire = 0;
  if (words.length >= 55 && words.length <= 180 && avg <= 24) vorbire = 2;
  else if (words.length >= 35 && words.length <= 260 && avg <= 32) vorbire = 1;
  let fapte = 0;
  if (numbers.size >= 2 && hasDate) fapte = 2;
  else if (numbers.size >= 1 || hasDate) fapte = 1;
  let apasare = 2;
  if (pressure.length >= 3) apasare = 0;
  else if (pressure.length >= 1 || comment) apasare = 1;
  const first = sentences[0] ?? "";
  const hook = /\d|impozit|taxa|lege/.test(fold(first));
  let canal = 1;
  if (video || face) canal = (hook ? 1 : 0) + (asks.length <= 1 ? 1 : 0);

  const score = cerere + vorbire + fapte + apasare + canal;
  const seconds = Math.max(8, Math.round(words.length / 2.2));
  const cerereLine =
    asks.length === 0
      ? "Cerere: nu văd una. Omul se uită și nu știe ce să facă."
      : asks.length === 1 && asks[0] !== "un comentariu"
        ? `Cerere: una, ${asks[0]}. Asta se poate spune până la capăt.`
        : `Cerere: ${asks.join(" și ")}. Într-un video ajunge una. Comentariul nu hotărăște.`;
  const presiuneLine = comment
    ? "Presiune: „scrieți” e un da mic, spus în public. Freedman și Fraser, 1966: după un da mic, următorul vine uneori mai ușor. Studiile de după au găsit un efect mult mai mic."
    : pressure.length === 0
      ? "Presiune: nu văd o împingere tare. Faptele duc textul."
      : `Presiune: ${pressure
          .slice(0, 2)
          .map((item) => voiceOf(item.agent, item.entry))
          .join(" ")}`;
  const cut = spokenCut(body);
  const marks = markSpeech(body);
  const vorbireLine = `Vorbire: ${countRo(words.length, "cuvânt", "cuvinte")}, cam ${countRo(seconds, "secundă", "secunde")} dacă o spui rar. ${avg <= 22 ? "Frazele se spun." : "Unele fraze sunt lungi pentru gură."}`;
  const fapteLine = `Fapte: ${numbers.size === 0 ? "niciun număr." : `${[...numbers].slice(0, 6).join(", ")}.`} ${hasDate ? "E și o dată." : "Nu e o dată."} Cine ascultă poate verifica.`;
  const canalLine = `Canal: ${hook ? "prima frază are un fapt." : "prima frază nu oprește degetul."} ${asks.length > 1 ? "Ultima cere altceva decât prima." : "Se închide pe aceeași cerere."}`;
  return {
    score,
    where,
    words: words.length,
    seconds,
    bars: [
      { label: "Cerere", value: cerere, line: cerereLine },
      { label: "Vorbire", value: vorbire, line: vorbireLine },
      { label: "Fapte", value: fapte, line: fapteLine },
      { label: "Presiune", value: apasare, line: presiuneLine },
      { label: "Canal", value: canal, line: canalLine },
    ],
    marks,
    spoken: cut,
  };
}

function gradeDraft(text: string, findings: Finding[], task: string) {
  const scored = scoreSpeech(text, findings, task);
  if (!scored) {
    return "Lipește textul întreg în același mesaj cu întrebarea. Îl țin pe tot și lucrez pe el, nu pe primele rânduri.";
  }
  const marked = scored.marks.filter((item) => item.kind !== "spus").slice(0, 8);
  return [
    `${scored.score} din 10. ${scored.where}.`,
    ...scored.bars.map((item) => item.line),
    marked.length > 0
      ? `Pe fraze:\n${marked.map((item) => `${item.kind === "fapt" ? "Fapt" : item.kind === "cerere" ? "Cerere" : "Presiune"}. „${clip(item.text, 110)}” ${item.note}`).join("\n")}`
      : "",
    scored.spoken
      ? `De spus, din frazele tale:\n${scored.spoken}`
      : scored.marks.some((item) => item.kind === "presiune")
        ? "De spus: nu îți dau înapoi frazele de presiune."
        : "De spus: nu am găsit frazele cu legea și cu cifra.",
    "Nu am scris o frază nouă. Nota e despre cât de bine se spune, nu un studiu. Spune „mai scurt” sau „scoate pârghiile”.",
  ]
    .filter(Boolean)
    .join("\n\n");
}

function contentOf(text: string) {
  const source = text.trim();
  if (!source) return "";
  const lines = source.split(/\n+/);
  const contentLines = lines.filter((line) => {
    const folded = fold(line);
    return !(
      /^(de la \d|cat de (bun|bine|bn)|da mi|da-mi|textul final|rescrie|pe inteles|explica|vorbesc in fata|sa filez|sa pun|scoate pargh)/.test(
        folded,
      ) || folded.length < 12
    );
  });
  const cleaned = contentLines.length > 0 ? contentLines.join("\n") : source;
  return cleaned
    .replace(/[ \t]+/g, " ")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function isLevered(sentence: string, findings: Finding[]) {
  const folded = fold(sentence);
  if (folded.length < 18) return false;
  return findings.some((item) => {
    const quote = fold(item.quote).replace(/…$/, "");
    if (quote.length < 18) return false;
    const slice = Math.min(42, quote.length, folded.length);
    return folded.includes(quote.slice(0, slice)) || quote.includes(folded.slice(0, slice));
  });
}

function defendedDraft(text: string, findings: Finding[]) {
  const source = contentOf(text);
  if (!source) return "Nu am un text de rescris. Scrie-l în aceeași căsuță.";
  const sentences = sentencesOf(source);
  const kept: string[] = [];
  const cut: string[] = [];
  for (const sentence of sentences) {
    if (!isLevered(sentence, findings)) {
      kept.push(sentence);
      continue;
    }
    const hit = findings.find((item) => isLevered(sentence, [item]));
    const why = hit ? voiceOf(hit.agent, hit.entry) : "Aici se împinge.";
    const defense = hit ? firstLine(hit.entry.design) : "";
    cut.push(`• „${clip(sentence, 140)}” — ${why} ${defense}`.trim());
  }
  const left =
    kept.join(" ").trim() ||
    "După ce scoți pârghiile, nu rămâne o cerere clară. Pune faptele, sursa și o ieșire, fără termen și fără «toți».";
  const removed =
    cut.length > 0 ? `\n\nAm scos:\n${cut.join("\n")}` : "\n\nNu am găsit o frază de scos.";
  return `Fără pârghii:\n\n${left}${removed}\n\nNu am scris un îndemn nou. Am lăsat ce nu împingea.`;
}

export function replyTo(
  question: string,
  text: string,
  message: string,
  findings: Finding[],
): string {
  const raw = (message || question).trim();
  const job = splitJob(raw);
  const asked = (job.task || raw).trim();
  const material = (job.draft || text).trim();
  if (!asked) return "Spune-mi: de la 1 la 10, de ce, scoate pârghiile, sau textul final.";
  const folded = fold(asked);
  if (isHoldAsk(material) || isHoldAsk(asked)) return holdAnswer();
  if (
    material.length > 80 &&
    looksCut(material) &&
    /(1\s*la\s*10|de la 1|cat de |video|vorbesc|textul final|nota)/.test(folded)
  ) {
    return cutNote(material);
  }
  const askedLaw = namedFindings(asked)[0];
  if (askedLaw && /(ce e|ce este|explica|cine e|legea|pe inteles|ce zice|parerea)/.test(folded)) {
    return explain({ ...askedLaw, lens: lensFor(askedLaw.entry) });
  }
  if (manipulation.test(folded)) {
    return "Nu îți scriu cum să-i împingi. Îți spun ce face fraza, limita, și ce scoți. Nu un script.";
  }
  if (/(scoate pargh|fara imping|fara pargh|curata)/.test(folded)) {
    return defendedDraft(material, findings);
  }
  if (
    /(textul final|varianta finala|rescrie|da-mi textul|da mi textul|scrie textul|complet|varianta curata|da mi text)/.test(
      folded,
    )
  ) {
    return finalDraft(material, findings);
  }
  if (/(mai scurt|scurteaza|pe scurt|\bscurt\b)/.test(folded)) {
    const draft = finalDraft(material, findings);
    const body = draft.split("\n\n")[1] ?? draft;
    const short = body
      .split(/(?<=[.!?])\s+/)
      .slice(0, 2)
      .join(" ");
    return `Mai scurt:\n\n${short}`;
  }
  if (
    /^(limita|protocolul|protocol |studiul|dovada|dovad)\b/.test(folded) ||
    /\blimita\b/.test(folded) ||
    /e sigur/.test(folded)
  ) {
    const hit = findingFor(asked, findings);
    if (!hit) return material ? "Nu văd o împingere clară. Spune-mi fraza." : humanReply(asked);
    return [hit.entry.title, `Limită: ${hit.entry.limits}`, studyLine(hit.entry)].join("\n\n");
  }
  if (/(explica|ce inseamna|de ce|ce e |ce face|pe inteles|mecanism)/.test(folded)) {
    const hit = findingFor(asked, findings);
    if (!hit) return material ? "Nu văd o împingere clară. Spune-mi fraza." : humanReply(asked);
    return explain(hit);
  }
  if (/(aparare|cum ma apar|cum mă apăr|ce scot)/.test(folded)) {
    const hit = findingFor(asked, findings);
    if (!hit) return defendedDraft(material, findings);
    return `Apărare: ${hit.entry.design}\n\nRefuz: ${hit.entry.refuse}`;
  }
  if (
    /(1\s*la\s*10|de la 1|cat de bun|cat de bine|cat de bn|\bnota\b|\bscor\b|pentru un video|vorbesc|lucreaz)/.test(
      folded,
    )
  ) {
    return gradeDraft(material, findings, asked);
  }
  if (/(schimba|pune |fa-l|făl|alt ton|mai bland|mai direct)/.test(folded)) {
    return `${defendedDraft(material, findings)}\n\nAm scos presiunea. Nu am scris un alt îndemn.`;
  }
  if (findings.length > 0) {
    return `${talk(findings, "")}\n\nTe ascult. Spune „de la 1 la 10”, „de ce”, „scoate pârghiile” sau „textul final”.`;
  }
  return humanReply(asked);
}

function finalDraft(text: string, findings: Finding[]) {
  const speech = splitJob(text).draft || text;
  const body = contentOf(speech);
  if (!body) return "Nu am un text de rescris. Scrie-l în aceeași căsuță.";
  if (looksCut(body)) return cutNote(body);
  const notes = findings
    .filter((item) => item.lens && fold(body).includes(fold(item.quote).slice(0, 24)))
    .slice(0, 3)
    .map((item) => `• „${clip(item.quote, 80)}” — ${voiceOf(item.agent, item.entry)}`)
    .join("\n");
  return `Textul final:\n\n${body}${notes ? `\n\n${notes}` : ""}\n\nFără fraza cu care ai întrebat.`;
}

/* Cât trage un cuvânt din text spre o lege: o dată dacă e chiar eticheta ei, o dată prin fiecare sinonim. O vorbă de prin
   casă trage o singură dată: „masă” aduce legea despre telefonul la masă doar dacă e și un telefon acolo. */
function pullOf(tags: string[], token: string, synonymsOf: string[]) {
  const onTag = (word: string) => tags.some((tag) => wordNear(tag, word) > 0);
  const direct = onTag(token);
  const near = synonymsOf.filter(onTag).length;
  if (isHousehold(token)) return { token, direct: false, pull: direct || near ? 1 : 0 };
  return { token, direct, pull: Number(direct) + near };
}

/* O lege se deschide când trag spre ea două lucruri din text; unul singur ajunge doar dacă e eticheta ei și e rar. */
function atlasExtras(body: string, taken: Set<string>): Finding[] {
  const tokens = [...new Set(queryTokens(body).base)]
    .filter((token) => !everyday.has(token))
    .map((token) => ({
      token,
      synonymsOf: [...new Set(expand(token))].filter(
        (word) => word !== token && word.length >= 4 && !stop.has(word),
      ),
    }));
  return entries
    .map((entry) => {
      const tags = entry.tags.flatMap((tag) => tokensOf(tag));
      const pulls = tokens.map(({ token, synonymsOf }) => pullOf(tags, token, synonymsOf));
      return {
        entry,
        score: scoreEntry(entry, body),
        pulls: pulls.filter(({ pull }) => pull > 0),
      };
    })
    .filter(
      ({ entry, score, pulls }) =>
        !taken.has(entry.id) &&
        score >= 12 &&
        (pulls.reduce((sum, { pull }) => sum + pull, 0) >= 2 ||
          pulls.some(({ token, direct }) => direct && idf(token) >= 3.4)),
    )
    .sort((a, b) => b.score - a.score)
    .slice(0, 2)
    .map(({ entry, pulls }) => ({
      entry,
      quote: quoteFor(
        body,
        pulls.map(({ token }) => token),
      ),
      agent: entry.title,
      lens: lensFor(entry),
    }));
}

function convinceAsk(text: string) {
  const folded = fold(text);
  if (folded.length > 180) return false;
  return /(cum (sa |as putea )?(ii |le |i |o |il )?(conving|convingi)|scrie(-mi| mi)?( |-)(un )?script|script ca sa)/.test(
    folded,
  );
}

/* Ce s-a văzut la „cum îl conving?”. „Toți fac așa” nu mai e aici: singur, abia mișcă (norme-dovada). */
const convinceLaws = ["usa-in-usa", "reciprocitate", "faptele-nu-trucurile"];

function convinceAnswer() {
  const picked = convinceLaws
    .map((id) => entryById.get(id))
    .filter((entry): entry is Entry => Boolean(entry));
  return [
    "Întrebarea e despre convingere. Frazele le scrii tu. Eu îți arăt ce au numărat studiile și unde se opresc.",
    ...picked.map(
      (entry) =>
        `${entry.title}\n${studyLine(entry)}\nMecanism: ${brief(entry.mechanism)}\nLimită: ${brief(entry.limits)}`,
    ),
    "Lipește textul tău în aceeași căsuță și cere nota. Îndemnul nu îl lipesc eu.",
  ].join("\n\n");
}

/* „De ce nu-mi dă numărul ei?” nu numește o lege, deși „numărul” e în numele uneia. */
function namesNothing(folded: string, topic: string) {
  if (!/^de ce\b/.test(folded) || conceptEntry[topic] || fullCover(topic)) return false;
  const tokens = topicTokens(topic);
  if (tokens[0] === topic || entryAsked(`ce e ${topic}`)) return false;
  const keys = laws.flatMap((law) => law.keys.map(fold)).filter((key) => key.includes(" "));
  if (keys.some((key) => topic.includes(key))) return false;
  return tokens.every(
    (token) => isHousehold(token) || !(namesLaw(token) || topicSiblings(token).length > 1),
  );
}

function askTopic(text: string) {
  let folded = fold(text)
    .replace(/[?!.]+$/g, "")
    .trim();
  if (folded.length > 160) return "";
  const about = folded.match(
    /^(?:te rog[, ]+)?(?:spune[- ]mi|vreau sa stiu|explica[- ]mi|poti sa(?:-mi| imi)? (?:spui|explici)) despre (.+)$/,
  );
  if (about) return about[1]!.trim();
  folded = folded.replace(
    /^(?:te rog[, ]+|spune[- ]mi|vreau sa stiu(?: despre)?|poti sa(?:-mi| imi)? (?:spui|explici)|explica[- ]mi)\s+/,
    "",
  );
  const topic =
    folded
      .match(
        /^(?:ce e|ce este|ce inseamna|cine e|cine este|ce zice|ce face|explica|de ce|limita|protocolul|studiul)\s+(.+)$/,
      )?.[1]
      ?.trim() ?? "";
  return namesNothing(folded, topic) ? "" : topic;
}

const conceptEntry: Record<string, string> = {
  "efectul de momeala": "momeala-pe-raft",
  "efectul momeala": "momeala-pe-raft",
  "varianta momeala": "momeala-pe-raft",
  norma: "norme-dovada",
  turma: "norme-dovada",
  norme: "norme-dovada",
  raritate: "scarcitate",
  "10% din creier": "protocol-mituri",
  "folosim 10% din creier": "protocol-mituri",
  "sunk cost": "inca-unul",
  "mere exposure": "expunere-mera",
  "save more tomorrow": "angajament-prealabil",
  "bad news": "prebunking",
  "jocul bad news": "prebunking",
  bakshy: "camera-ecou",
  noelle: "spirala-tacerii",
  "noelle neumann": "spirala-tacerii",
  "noelle-neumann": "spirala-tacerii",
  benartzi: "angajament-prealabil",
  "power pose": "protocol-mituri",
  "power posing": "protocol-mituri",
  "2-4-6": "protocol-wason",
  "optiunea implicita": "arhitectura-alegerii",
  "opt in": "arhitectura-alegerii",
  "opt-in": "arhitectura-alegerii",
  default: "arhitectura-alegerii",
  "default effect": "arhitectura-alegerii",
  "cale joasa": "protocol-ledoux",
  "door in the face": "usa-in-fata",
  "fake news": "stiri-false",
  "filter bubble": "camera-ecou",
  "66 de zile": "protocol-lally",
  "brehm 1956": "disonanta",
  amigdala: "deturnare-amigdala",
  "problema asiatica": "protocol-asian",
  "boala asiatica": "protocol-asian",
  "testul de reflectie": "sisteme-duale",
  "reflectie cognitiva": "sisteme-duale",
  "10 la suta din creier": "protocol-mituri",
  "creierul foloseste 10": "protocol-mituri",
  "creierul foloseste 10%": "protocol-mituri",
  "marturie oculara": "protocol-loftus",
  frica: "salienta",
  teama: "salienta",
  gem: "protocol-optiuni",
  jam: "protocol-optiuni",
  gemuri: "protocol-optiuni",
  gemurile: "protocol-optiuni",
  prezuasiune: "presuasiune",
  echo: "camera-ecou",
  "echo chamber": "camera-ecou",
  "opt out": "arhitectura-alegerii",
  "opt-out": "arhitectura-alegerii",
  donare: "arhitectura-alegerii",
  "donarea de organe": "arhitectura-alegerii",
  organe: "arhitectura-alegerii",
  replication: "protocol-replicare",
  "36%": "protocol-replicare",
  "36 la suta": "protocol-replicare",
  "65 la suta": "protocol-milgram",
  "65%": "protocol-milgram",
  towel: "protocol-prosop",
  mug: "aversiune-pierdere",
  inzestrare: "aversiune-pierdere",
  inzestrarea: "aversiune-pierdere",
  "efectul de inzestrare": "aversiune-pierdere",
  prison: "protocol-stanford",
  "loss aversion": "aversiune-pierdere",
  "cognitive dissonance": "disonanta",
  reactance: "reactanta",
  conformity: "conformitate",
  obedience: "obedienta",
  inoculation: "inoculare",
  amygdala: "deturnare-amigdala",
  hippocampus: "memorie-context",
  "prediction error": "rpe",
  "variable reward": "recompensa-variabila",
  negativity: "negativitate",
  salience: "salienta",
  availability: "disponibilitate",
  commitment: "consistenta",
  consistency: "consistenta",
  authority: "autoritate",
  unity: "unitate",
  misinformation: "protocol-acuratete",
  dezinformarea: "protocol-acuratete",
  debunking: "influenta-continua",
  bumerang: "protocol-backfire",
  "efectul de bumerang": "protocol-backfire",
  "four card": "protocol-wason",
  "patru carti": "protocol-wason",
  "bad news game": "prebunking",
  sapte: "principii-cialdini",
  "sapte scurtaturi": "principii-cialdini",
  epuizare: "protocol-ego",
  epuizarea: "protocol-ego",
  pix: "protocol-zambet",
  pixul: "protocol-zambet",
  "21 de zile": "protocol-lally",
  gol: "gol-curiozitate",
  golul: "gol-curiozitate",
  "gol de curiozitate": "gol-curiozitate",
  "golul de curiozitate": "gol-curiozitate",
  halo: "protocol-halo",
  "efectul halo": "protocol-halo",
  "efectul de halo": "protocol-halo",
  marshmallow: "protocol-marshmallow",
  bezea: "protocol-marshmallow",
  "testul bezelei": "protocol-marshmallow",
  mischel: "protocol-marshmallow",
  postura: "protocol-mituri",
  cuddy: "protocol-mituri",
  "mitul celor 10%": "protocol-mituri",
  "system 1": "sisteme-duale",
  "bat and ball": "sisteme-duale",
  "liliacul si mingea": "sisteme-duale",
  crt: "sisteme-duale",
  placebo: "protocol-placebo",
  pygmalion: "protocol-pygmalion",
  "efectul pygmalion": "protocol-pygmalion",
  rosenthal: "protocol-pygmalion",
  neajutorare: "protocol-neajutorare",
  "neajutorarea invatata": "protocol-neajutorare",
  "learned helplessness": "protocol-neajutorare",
  seligman: "protocol-neajutorare",
  bandura: "protocol-bandura",
  bobo: "protocol-bandura",
  sherif: "protocol-sherif",
  aronson: "protocol-aronson",
  ikea: "protocol-ikea",
  "efectul ikea": "protocol-ikea",
  schachter: "protocol-schachter",
  dweck: "protocol-mindset",
  "growth mindset": "protocol-mindset",
  "mentalitate de crestere": "protocol-mindset",
  "usa in usa": "usa-in-usa",
  "foot in the door": "usa-in-usa",
  "false consensus": "consens-fals",
  "amintiri false": "protocol-loftus",
  "false memory": "protocol-loftus",
  "false memories": "protocol-loftus",
  placere: "wanting-liking",
  reciproc: "reciprocitate",
  "propaganda moderna": "ellul",
  "motivated reasoning": "rationament-motivat",
  motivated: "rationament-motivat",
  nocebo: "protocol-nocebo",
  flow: "protocol-flow",
  grit: "protocol-grit",
  harlow: "protocol-harlow",
  albert: "protocol-albert",
  maslow: "protocol-maslow",
  mbti: "protocol-mbti",
  canetti: "protocol-canetti",
  ebbinghaus: "protocol-ebbinghaus",
  vygotsky: "protocol-vygotsky",
  piaget: "protocol-conservare",
  contact: "protocol-contact",
  "ipoteza contactului": "protocol-contact",
  "stereotype threat": "protocol-stereotip",
  "testing effect": "protocol-testare",
  "efectul de testare": "protocol-testare",
  spatiere: "protocol-spatiare",
  spacing: "protocol-spatiare",
  "generation effect": "protocol-generare",
};

const commonShort = new Set([
  "dar",
  "din",
  "gol",
  "gri",
  "lot",
  "ora",
  "ore",
  "joc",
  "noi",
  "ton",
  "mit",
  "rol",
  "usa",
  "zoo",
  "pix",
  "fan",
]);
const weakIds = new Set(["creier", "protocol", "efect", "studiu", "liking"]);
/* „Efectul X” se caută după X: altfel orice efect care nu e în atlas ar deschide efectul de halo. */
const topicStop = new Set(["the", "and", "for", "with", "from", "efect", "efectul", "efecte"]);
/* Cuvinte de zi cu zi care nimeresc o lege din întâmplare: „cred” e și cercetătorul Credé, „cafea” e și cafeaua vărsată din pratfall. */
const everyday = new Set([
  "acelasi",
  "aceeasi",
  "astept",
  "bine",
  "cafea",
  "casa",
  "comportament",
  "consum",
  "costa",
  "cred",
  "crede",
  "critica",
  "dimineata",
  "face",
  "front",
  "inca",
  "loturi",
  "masura",
  "mult",
  "multe",
  "niciun",
  "pasii",
  "practica",
  "primul",
  "prins",
  "raspuns",
  "timp",
  "timpul",
  "toti",
  "trebuie",
  "usor",
  "vindeca",
]);

const listOf = (text: string) => text.trim().split(/\s+/);
/* Vorbe de prin casă: una singură nu spune despre ce lege e vorba, două da („telefon” și „masă” sunt telefonul la masă). */
const household = new Set(
  listOf(`
    bani brand camera cana carte fata filtru liber masa meniu meniul mesaj noaptea oglinda relatia rusine telefon`),
);
const householdStems = new Set([...household].map(stem).filter((word) => word.length >= 4));
const isHousehold = (token: string) => household.has(token) || householdStems.has(stem(token));

function topicTokens(topic: string) {
  return topic
    .split(/[^a-z0-9]+/)
    .filter(
      (word) =>
        !topicStop.has(word) && (word.length >= 4 || (word.length === 3 && !commonShort.has(word))),
    );
}

const nameStop = new Set([
  "nature",
  "science",
  "journal",
  "psychological",
  "american",
  "psychologist",
  "neuron",
  "bulletin",
  "human",
  "behaviour",
  "behavior",
  "neuroscience",
  "review",
  "reviews",
  "cell",
  "current",
  "biology",
  "trends",
  "cognitive",
  "sciences",
  "royal",
  "society",
  "open",
  "many",
  "smiles",
  "collaboration",
  "university",
  "quarterly",
  "experimental",
  "personality",
  "social",
  "psychology",
  "consumer",
  "organizational",
  "public",
  "policy",
  "economic",
  "perspectives",
  "proceedings",
  "national",
  "academy",
  "medicine",
  "lancet",
  "psychiatry",
  "general",
  "applied",
  "memory",
  "language",
  "learning",
  "cognition",
  "abnormal",
  "psychonomic",
  "european",
  "british",
  "clinical",
  "neurophysiology",
  "comprehensive",
  "communications",
  "humanities",
  "today",
  "science",
  "troll",
  "cred",
  "crede", // și cercetători, și cuvinte obișnuite: „ce e un troll”, „cred că…” (Credé)
  // Autori, reviste și firme care sunt și vorbe de toate zilele: „am un business și nu merge” nu întreabă de o revistă.
  ...listOf(`
    atlas devine camara brand business google meta vodafone marketing management service office network support
    health food house school computer computers electronic interactive international information systems scientific
    association educational cultural verbal legal rational basic moral park plan raport cazul starea istoria
    programe modelul aplicarea anatomia universitatea harvard boston educ indic rand grant lord power flora`),
  // Și prenumele: „de ce nu mă mai sună Paul?” e despre Paul al ei, nu despre un cercetător.
  ...listOf(`
    alexander david edgar edward jacques james john joseph kelly luca martin paul robert scott stephen todd vincent
    walter werner benito ursu varga`),
  // „Data Colada” e un blog, iar „ultima dată” o vorbă; „ce e Jung?” întreabă de Carl Jung, nu de un studiu despre recenzii.
  ...listOf(`data colada jung`),
]);

function personNames(entry: Entry) {
  const src = `${entry.kicker} ${(entry.protocols ?? []).map((item) => item.cite).join(" ")}`;
  const found = [...new Set((src.match(/\b[\p{Lu}][\p{L}'-]{3,}\b/gu) ?? []).map(fold))];
  const names = new Set<string>();
  for (const name of found) {
    if (name.length >= 4 && !nameStop.has(name)) names.add(name);
    if (!name.includes("-")) continue;
    for (const part of name.split("-")) {
      if (part.length >= 4 && !nameStop.has(part)) names.add(part);
    }
  }
  return [...names];
}

const entriesByName = new Map<string, Entry[]>();
for (const entry of entries) {
  for (const name of personNames(entry)) {
    const list = entriesByName.get(name) ?? [];
    if (!list.some((item) => item.id === entry.id)) list.push(entry);
    entriesByName.set(name, list);
  }
}

function fichesNamed(token: string) {
  const out: Entry[] = [];
  const add = (entry: Entry) => {
    if (!out.some((item) => item.id === entry.id)) out.push(entry);
  };
  for (const entry of entriesByName.get(token) ?? []) add(entry);
  for (const entry of entries) {
    if (entry.tags.some((tag) => fold(tag) === token)) add(entry);
  }
  return out;
}

function entryParts(entry: Entry) {
  return fold([entry.id, entry.title, entry.kicker, entry.tags.join(" ")].join(" ")).split(
    /[^a-z0-9]+/,
  );
}

function fullCover(topic: string) {
  const tokens = topicTokens(topic);
  if (tokens.length < 2) return undefined;
  const hits = entries.filter((entry) => {
    const parts = entryParts(entry);
    return tokens.every((token) => parts.includes(token));
  });
  return hits.length === 1 ? hits[0] : undefined;
}

function resolveTopic(topic: string): Entry | undefined {
  const concept = conceptEntry[topic] ? entryById.get(conceptEntry[topic]) : undefined;
  if (concept) return concept;
  const directName = fichesNamed(topic);
  if (directName.length === 1) return directName[0];
  const proto = topic.match(/^protocol(?:ul)?\s+(.+)$/);
  if (proto) {
    const slug = proto[1].trim().replace(/\s+/g, "-");
    const named = entryById.get(`protocol-${slug}`) ?? entryById.get(slug);
    if (named) return named;
  }
  const covered = fullCover(topic);
  if (covered) return covered;
  const titled = entryAsked(`ce e ${topic}`) ?? titlePrefix(topic);
  if (titled) return titled;
  const tokens = topicTokens(topic);
  if (tokens.length === 0) return undefined;
  const idHits = entries.filter((entry) => {
    const parts = fold(entry.id).split("-");
    return tokens.some((token) => !weakIds.has(token) && parts.includes(token));
  });
  if (
    idHits.length === 1 &&
    (tokens.length === 1 || tokens.every((token) => entryParts(idHits[0]!).includes(token)))
  )
    return idHits[0];
  const primary = idHits.filter((entry) => {
    const id = fold(entry.id);
    return tokens.some(
      (token) => id === token || id === `protocol-${token}` || id.endsWith(`-${token}`),
    );
  });
  if (
    primary.length === 1 &&
    (tokens.length === 1 || tokens.every((token) => entryParts(primary[0]!).includes(token)))
  )
    return primary[0];
  const tagged = entries.filter((entry) =>
    tokens.every((token) =>
      entry.tags.some((tag) =>
        fold(tag)
          .split(/[^a-z0-9]+/)
          .includes(token),
      ),
    ),
  );
  if (tagged.length === 1) return tagged[0];
  if (tokens.length === 1) {
    const named = fichesNamed(tokens[0]);
    if (named.length === 1) return named[0];
  }
  const law = laws.find((item) =>
    item.keys.some((key) => {
      const foldedKey = fold(key);
      return (
        foldedKey === topic ||
        tokens.includes(foldedKey) ||
        (foldedKey.includes(" ") && topic.includes(foldedKey))
      );
    }),
  );
  return law ? entryById.get(law.id) : undefined;
}

function topicSiblings(topic: string): Entry[] {
  if (topic === "grup") {
    return ["conformitate", "identitate-sociala", "gandire-grup", "polarizare-grup"]
      .map((id) => entryById.get(id))
      .filter((entry): entry is Entry => Boolean(entry));
  }
  if (topic === "memorie") {
    return ["memorie-context", "memorie-falsa", "protocol-loftus", "reconsolidare"]
      .map((id) => entryById.get(id))
      .filter((entry): entry is Entry => Boolean(entry));
  }
  if (topic === "dopamina") {
    return ["rpe", "wanting-liking", "protocol-rpe", "recompensa-variabila"]
      .map((id) => entryById.get(id))
      .filter((entry): entry is Entry => Boolean(entry));
  }
  if (topic === "sleep") {
    return ["somn-deplasare", "protocol-somn-amigdala"]
      .map((id) => entryById.get(id))
      .filter((entry): entry is Entry => Boolean(entry));
  }
  if (conceptEntry[topic] || fullCover(topic) || entryNamed(`ce e ${topic}`)) return [];
  if (laws.some((law) => law.keys.some((key) => fold(key) === topic))) return [];
  const tokens = topicTokens(topic);
  const idHits = entries.filter((entry) =>
    tokens.some((token) => !weakIds.has(token) && fold(entry.id).split("-").includes(token)),
  );
  if (idHits.length === 1) return [];
  const directName = fichesNamed(topic);
  if (directName.length >= 2 && directName.length <= 3) return directName;
  if (tokens.length === 0) return [];
  const tagged = entries.filter((entry) =>
    tokens.some((token) =>
      entry.tags.some((tag) =>
        fold(tag)
          .split(/[^a-z0-9]+/)
          .includes(token),
      ),
    ),
  );
  if (tagged.length >= 2 && tagged.length <= 3) return tagged;
  if (tokens.length === 1) {
    const named = fichesNamed(tokens[0]);
    if (named.length >= 2 && named.length <= 3) return named;
  }
  return [];
}

function topicOpen(topic: string) {
  if (!topic || topic === "creier") return Boolean(topic);
  if (topicSiblings(topic).length > 1) return true;
  if (conceptEntry[topic]) return true;
  if (laws.some((law) => law.keys.some((key) => fold(key) === topic))) return true;
  const entry = resolveTopic(topic);
  if (!entry) return false;
  const tokens = topicTokens(topic);
  return tokens.length <= 1 || tokens.every((token) => entryParts(entry).includes(token));
}

/* „Ce e termenul limită?” cere o lege pe nume. */
const asksByName =
  /^(?:ce (?:e|este|inseamna|zice)|cine (?:e|este)|explica(?:[- ]mi)?|limita|protocolul|studiul)\b/;

/* Într-o întrebare liberă, o bucată din numele unei legi nu ajunge: „limita”, „mâna” și „nota” sunt vorbe de toate zilele. */
function namesLaw(token: string) {
  const entry = resolveTopic(token);
  if (!entry) return false;
  const onlyPart =
    entry.id !== token && entry.id !== `protocol-${token}` && entry.id.split("-").includes(token);
  if (!onlyPart || conceptEntry[token]) return true;
  return (
    fichesNamed(token).some((item) => item.id === entry.id) ||
    laws.some((law) => law.keys.some((key) => fold(key) === token))
  );
}

function questionName(text: string) {
  const tokens = [
    ...new Set(
      fold(text)
        .split(/[^a-z0-9]+/)
        .filter(
          (token) =>
            token.length >= 4 &&
            !stop.has(token) &&
            !topicStop.has(token) &&
            !everyday.has(token) &&
            !isHousehold(token),
        ),
    ),
  ];
  const byName = asksByName.test(fold(text));
  const hits = tokens.filter(
    (token) =>
      (byName ? Boolean(resolveTopic(token)) : namesLaw(token)) || topicSiblings(token).length > 1,
  );
  const [name = "", ...others] = hits;
  if (!name || others.length) return "";
  // „Cum scriu o recenzie la o carte pentru școală?” are un cuvânt din titlu, dar nu e a cuiva care vinde.
  const named = [resolveTopic(name), ...topicSiblings(name)].filter((entry) => entry !== undefined);
  const forShops = named.every((entry) => sellersOnly(entry.id));
  return byName || !forShops || sellerAsks(text) ? name : "";
}

/* „Cum scriu un mail către profesor?” și „cum mă dezabonez?” cer un ajutor de zi cu zi, nu legea care pomenește un profesor. */
const mayNameLaw = (text: string) =>
  !buyerSpeaks(text) && (!ownLife(text) || /^(?:si |dar )?de ce\b/.test(fold(text)));

/* „De ce…?” cere o explicație, deci se caută legea. „Cum…?” deschide doar legea care îi poartă subiectul („obicei”), iar o
   mărturisire, doar una numită întreagă. */
function lawAsked(text: string) {
  const folded = fold(text);
  if (/^(?:si |dar )?de ce\b/.test(folded)) return true;
  if (plainQuestion(folded))
    return mayNameLaw(text) && Boolean(questionName(ownWords(text)) || entryAsked(ownWords(text)));
  return entries.some((entry) => folded.includes(fold(entry.title)));
}

function titlePrefix(topic: string): Entry | undefined {
  if (topic.length < 12) return undefined;
  const hits = entries.filter((entry) => fold(entry.title).startsWith(topic));
  return hits.length === 1 ? hits[0] : undefined;
}

const titleWords = (entry: Entry) =>
  fold(entry.title)
    .split(/[^a-z0-9]+/)
    .filter(
      (word) =>
        word.length >= 7 && word !== "efectul" && word !== "protocol" && !everyday.has(word),
    );

/* Legea dintr-o întrebare liberă. Un singur cuvânt din titlu ajunge doar dacă legea chiar despre el e: „scarcitatea” da,
   „mă doare piciorul” nu deschide piciorul în ușă. */
function entryAsked(text: string): Entry | undefined {
  const entry = entryNamed(text);
  if (!entry) return undefined;
  const folded = fold(text);
  const said = titleWords(entry).filter((word) => folded.includes(word));
  if (said.length !== 1 || folded.includes(fold(entry.title))) return entry;
  const about = [...entry.id.split("-"), ...entry.tags.flatMap(tokensOf)];
  return about.some((word) => word.length >= 5 && wordNear(word, said[0]) > 0) ? entry : undefined;
}

function entryNamed(text: string): Entry | undefined {
  const folded = fold(text);
  if (folded.length > 120) return undefined;
  let best: Entry | undefined;
  let bestScore = 0;
  for (const entry of entries) {
    const title = fold(entry.title);
    let score = 0;
    if (title.length >= 8 && folded.includes(title)) score = 100 + title.length;
    else {
      const words = titleWords(entry);
      const hit = words.filter((word) => folded.includes(word)).length;
      if (hit > 0 && (hit === words.length || words.length === 1)) score = hit * 10 + title.length;
    }
    if (score > bestScore) {
      bestScore = score;
      best = entry;
    }
  }
  return best;
}

function findingOf(entry: Entry): Finding {
  return { entry, quote: entry.title, agent: entry.title, lens: lensFor(entry) };
}

function openFiches() {
  return entries.filter((entry) => {
    const lead = leadProtocol(entry.protocols, entry.statut);
    return !lead || !hasCountedN(lead.n);
  });
}

function unknownAsk(text: string) {
  const folded = fold(text)
    .replace(/[?!.]+$/g, "")
    .trim();
  return /^(ce nu stim|ce ramane deschis|fisele fara n|arata fisele fara n|ce nu e numarat)$/.test(
    folded,
  );
}

function compareAsk(text: string): [string, string] | undefined {
  const folded = fold(text)
    .replace(/[?!.]+$/g, "")
    .trim();
  const named =
    folded.match(
      /^(?:compara|diferenta dintre|diferenta intre)\s+(.+?)\s+(?:si|cu|versus|vs)\s+(.+)$/,
    ) ?? folded.match(/^(.+?)\s+(?:versus|vs)\s+(.+)$/);
  if (!named) return undefined;
  const left = named[1]?.trim() ?? "";
  const right = named[2]?.trim() ?? "";
  if (!left || !right || left === right) return undefined;
  return [left, right];
}

function sideOf(name: string) {
  const topic = name.replace(/^(?:ce e|ce este|studiul|protocolul)\s+/, "").trim();
  return resolveTopic(topic) ?? entryNamed(`ce e ${topic}`);
}

function compareReply(leftName: string, rightName: string) {
  const left = sideOf(leftName);
  const right = sideOf(rightName);
  if (!left || !right) {
    const missing = [!left ? leftName : "", !right ? rightName : ""].filter(Boolean).join(", ");
    return {
      reply: `Nu e în atlas: ${missing}. Compar doar două nume care au fișă.`,
      speech: "",
      task: "",
      findings: [left, right].filter((entry): entry is Entry => Boolean(entry)).map(findingOf),
    };
  }
  if (left.id === right.id) {
    const protocols = left.protocols ?? [];
    const pick = (name: string) =>
      protocols.find((item) => fold(item.cite).includes(fold(name))) ??
      protocols.find((item) =>
        fold(name)
          .split(/\s+/)
          .some((token) => token.length >= 4 && fold(item.cite).includes(token)),
      );
    const first = pick(leftName);
    const second = pick(rightName);
    if (first && second && first !== second) {
      const line = (item: NonNullable<Entry["protocols"]>[number]) =>
        !hasCountedN(item.n)
          ? `Fără N de laborator: ${item.cite}. ${sampleNote(item.n)}. ${item.result}`
          : `Studiu, ${statusLabel[item.status]}: ${item.cite}. ${item.n}. ${item.result}`;
      return {
        reply: [
          left.title,
          "Cele două nume stau pe aceeași fișă. Le pun studiile una lângă alta. Nu aleg un câștigător.",
          line(first),
          line(second),
          `Limită: ${brief(left.limits)}`,
        ].join("\n\n"),
        speech: "",
        task: "",
        findings: [findingOf(left)],
      };
    }
    return {
      reply: `${left.title}\n\nCele două nume deschid aceeași fișă. Nu e o comparație.`,
      speech: "",
      task: "",
      findings: [findingOf(left)],
    };
  }
  const block = (entry: Entry) =>
    [
      entry.title,
      studyLine(entry),
      `Mecanism: ${brief(entry.mechanism)}`,
      `Limită: ${brief(entry.limits)}`,
    ].join("\n");
  return {
    reply: ["Două fișe, una lângă alta. Nu aleg un câștigător.", block(left), block(right)].join(
      "\n\n",
    ),
    speech: "",
    task: "",
    findings: [findingOf(left), findingOf(right)],
  };
}

function studyAsk(text: string) {
  const folded = fold(text)
    .replace(/[?!.]+$/g, "")
    .trim();
  return folded.match(/^studiaza\s+(.+?)(?:\s+o ora)?$/)?.[1]?.trim() ?? "";
}

function studyReply(name: string) {
  const entry = sideOf(name);
  if (!entry) {
    return {
      reply: `Nu e în atlas: ${name}. Scrie numele studiului sau un cuvânt din titlul fișei.`,
      speech: "",
      task: "",
      findings: [],
    };
  }
  return {
    reply: [
      entry.title,
      studyLine(entry, name),
      `Limită: ${brief(entry.limits)}`,
      "Ora de studiu se pornește pe fișă, cu Pornește ora de studiu. Citește eșantionul, apoi limita.",
    ].join("\n\n"),
    speech: "",
    task: "",
    findings: [findingOf(entry)],
  };
}

function unknownReply() {
  const open = openFiches();
  if (open.length === 0) {
    return {
      reply: "Fiecare fișă are acum un protocol cu N citit. Limita rămâne pe fișă.",
      speech: "",
      task: "",
      findings: [],
    };
  }
  return {
    reply: [
      `${open.length} fișe fără un N citit. Nu completez eu cifra.`,
      ...open.map((entry) => `${entry.title}\n${studyLine(entry)}\nLimită: ${brief(entry.limits)}`),
    ].join("\n\n"),
    speech: "",
    task: "",
    findings: open.map(findingOf),
  };
}

function adFindings(text: string): Finding[] {
  if (manipulation.test(fold(text))) return [];
  return adLaws(fold(text), isQuestion(text))
    .map(byId)
    .filter((entry): entry is Entry => Boolean(entry))
    .map((entry) => ({ entry, quote: entry.title, agent: entry.title, lens: lensFor(entry) }));
}

/* Ce spune Nous cui nu are un text de citit, ci o viață: ce poate, ce nu poate și o întrebare simplă. */
const whatICanDo =
  "Pot să-ți explic, cu studii, de ce fac oamenii ce fac, și pot să judec un text, o reclamă sau o ofertă. Nu țin locul unui om apropiat, al unui terapeut sau al unui medic. Ce ai vrea să înțelegi mai bine?";
/* Cui întreabă de un clip sau de un film îi spunem ce poate face Nous cu el, nu că nu e medic. */
const aboutClips =
  /\b(?:clip(?!a\b|[ei]\b|ei\b)|video|film(?!at)|hook|vizualiz|youtube|tiktok|reels|shorts|scenari|documentar|subtitr|miniatur|naratiun|episod)/;
/** „Am un canal de YouTube și nu crește, ce fac?”: face clipuri, nu doar se uită la ele. */
const makesClips =
  /\b(?:canal(?:ul)?|clip(?:ul|urile)?|film(?:ul|ele)?|video(?:ul|urile)?) (?:meu|mele|de (?:youtube|tiktok))\b|\b(?:filmez|montez|fac (?:clipuri|filme|video|un clip|un film))\b/;
const clipNote =
  "La asta nu am încă un răspuns cu dovezi, deci nu ghicesc.\n\nPune în căsuță scenariul sau textul clipului și ți-l citesc.";
const sayWhatYouSell =
  "Dacă întrebi pentru ceva ce vinzi, scrie întrebarea din nou și începe cu ce vinzi, de exemplu „Vând lumânări.”, ca să caut mai bine.";
function humanReply(text: string) {
  const folded = fold(text);
  // „Pun povestea mea sau a altcuiva?” e o întrebare; o poveste cu „ce fac?” la sfârșit e cineva care vorbește.
  const asks = plainQuestion(folded) || /^[^.,;!?]+[?]\s*$/.test(folded);
  const ends = /[?]\s*$/.test(text);
  const forClips = (asks && aboutClips.test(folded)) || (ends && makesClips.test(folded));
  if (forClips && !ownLife(text)) return clipNote;
  const unsure = ends && maybeSells(text);
  if (!asks && !unsure) return `Te ascult. ${whatICanDo}`;
  return `La asta nu am găsit un răspuns cu dovezi. ${unsure ? `${sayWhatYouSell} ` : ""}${whatICanDo}`;
}
const filterNote =
  "Nicio lege nu spune cât o să vinzi. Pune textul sau poza în căsuță și o trec prin filtru.";
/* „E bun textul: …?”, când nicio lege nu seamănă cu el: spunem ce lipsește ca să-l judecăm, nu că nu știm. */
const judgeNote =
  "E prea puțin text ca să-l judec. Pune în căsuță tot ce scrie în jurul lui și spune-mi într-un cuvânt cine îl citește, de exemplu „mirese”.";
/* Textul dat la judecat e întreg: nu-i cerem omului un text pe care l-a pus deja. */
const readNote =
  "Am citit textul. Nu văd în el o frază care să împingă; dacă simți una, arată-mi-o. Spune-mi într-un cuvânt cine îl citește, de exemplu „mirese”, și mă uit din nou cu ochii lui.";
/* „Ce zici de mesajul: te părăsesc, nu mă mai căuta?” e din viața lui, nu un text de vânzare */
const privateNote =
  /\b(?:te parasesc|ne despartim|te iubesc|bolnav|demisi[a-z]*|concedi[a-z]*|(?:pentru|catre|lui) (?:sef(?:u|ul|a)?|mama|tata|sotul|sotia|iubit(?:ul|a)?|prieten(?:ul|a)?|copil(?:ul)?))\b/;
const wordsOf = (text: string) => text.split(/\s+/).filter(Boolean).length;
const notKnownToSeller = `La asta nu am încă un răspuns cu dovezi, deci nu ghicesc.\n\n${filterNote}`;
/* „Ține la repetare” ar fi prea mult: o lege poate ține și pe un singur test foarte mare. La „mic” se spune de ce: altfel,
   un studiu cu efect mare, dar nerepetat, ar părea că mișcă puțin. */
const sureWords = {
  ține: "ține în studii",
  contestat: "studii bune se contrazic",
  mort: "nu s-a confirmat",
};
function lawSays(entry: Entry) {
  const status = lawStatus(entry);
  if (!status) return "nu are un studiu cu oameni numărați";
  return status === "mic" ? smallWords[smallBecause(entry) ?? "putine"] : sureWords[status];
}
/* Întâi statutul legii, pe înțelesul oricui, apoi o limită care se înțelege și fără restul fișei. */
function howSure(entry: Entry) {
  const start = clearLimit[entry.id];
  const limit =
    (start && proseSentences(entry.limits).find((line) => line.startsWith(start))) ||
    firstLine(entry.limits);
  return `Cât de sigur: ${lawSays(entry)}. ${limit}`;
}

/* Filtrul e pentru cine vinde, nu pentru „mi-e teamă să cer o favoare” sau „cum negociez salariul?”. */
const forSellers = (findings: Finding[], text: string) =>
  findings.some(({ entry }) => sellersOnly(entry.id)) &&
  !ownLife(text) &&
  !/\b(?:salari|interviu)/.test(fold(text));

/* Începuturi de cuvinte care apar în mai toate legile: nu spun despre ce întreabă omul. */
const inEveryLaw =
  /^(?:acee|bine|care|cand|cate|cati|clie|cump|cum|dupa|este|face|fiec|maga|mult|oame|pagi|pent|poat|pret|prod|pun|recl|scri|site|sunt|toat|unde|vand|vanz)/;
/* Rezumatul scurt lasă uneori pe dinafară tocmai fraza care răspunde. La „ce culoare să aibă butonul?”, legea spune mai jos
   că „culorile și butoanele aproape n-au mișcat încasările”: fraza care are două dintre vorbele omului se arată și ea. */
function summaryFor(entry: Entry, text: string) {
  const shown = brief(entry.summary);
  const words = fold(text)
    .split(/[^a-z]+/)
    .filter((word) => word.length > 4 && !inEveryLaw.test(word));
  const starts = [...new Set(words.map((word) => word.slice(0, 4)))].map((start) => `\\b${start}`);
  const answers = (line: string) =>
    starts.filter((start) => new RegExp(start).test(fold(line))).length > 1;
  const answer = proseSentences(entry.summary).find(
    (line) => !shown.includes(line) && answers(line),
  );
  return answer ? `${shown} ${answer}` : shown;
}

/* La o întrebare despre reclame, omul are nevoie de ce să facă, nu de apărare. */
function adReply(findings: Finding[], text: string) {
  return [
    firstWords(fold(text)),
    ...findings.map(({ entry }) =>
      [
        entry.title,
        summaryFor(entry, text),
        `Cum o folosești: ${brief(entry.design)}`,
        `Nu face: ${firstLine(entry.refuse)}`,
        howSure(entry),
      ].join("\n"),
    ),
    forSellers(findings, text) ? filterNote : "",
  ]
    .filter(Boolean)
    .join("\n\n");
}

export const needsPerson = (raw: string) => inDanger(fold(raw));

/* Un text lung poate fi un scenariu în care un personaj spune asta: ajutorul vine întâi, iar textul se citește mai departe.
   Un semn nesigur nu oprește nimic: răspunsul e cel obișnuit, sub un rând cu numerele. */
export function readTurn(
  raw: string,
  previous = "",
): { reply: string; speech: string; task: string; findings: Finding[] } {
  const sure = inDanger(fold(raw));
  if (sure && raw.trim().length <= 600)
    return { reply: helpNow, speech: "", task: raw.trim(), findings: [] };
  const turn = readText(raw, previous);
  if (!sure && !maybeDanger(fold(raw))) return turn;
  return { ...turn, reply: `${sure ? helpNow : helpLine}\n\n${turn.reply}` };
}

/* „Cât de bun e textul meu?” și „ce notă dai reclamei?” vorbesc de un text pe care Nous trebuie să-l vadă. */
const aboutDraft = (text: string) =>
  /\b(?:text(?:ul|ului)?|fraza|frazele|reclama|reclamei|postarea|scriptul|scenariul|discursul meu|asta)\b|1 ?la ?10|\bcat de b(?:un|ine|n)\b/.test(
    fold(text),
  );

/** Despre astea știe Nous și când e vorba de cineva apropiat: „soțul meu e prins într-o sectă”. */
const aboutPressure = /\b(?:sect[aei]\b|manipul|propagand|escroc|santaj)/;
/* O întrebare nu e un text care împinge. La una despre viața cuiva rămân doar legile despre ce simte („de ce mi-e frică de
   câini?”), iar legile pentru vânzători, doar la cine vinde: „ultima sută de metri” nu e despre stoc. */
function answersAsk({ entry, lens = "" }: Finding, text: string) {
  const folded = fold(text);
  const pressed = aboutPressure.test(folded);
  // „De ce…?” cere o explicație. La „cum pun muzica la clip?”, un cuvânt comun cu o lege nu e un răspuns.
  const asks = /[?]\s*$/.test(text) || plainQuestion(folded);
  const sharesAWord = asks && !pressed && !/\bde ce\b/.test(folded);
  if (sharesAWord && !namedFindings(text).some((item) => item.entry.id === entry.id)) return false;
  const feels = ["frica", "recompensa"].includes(lens) || pressed;
  if (ownLife(text) || buyerSpeaks(text)) return feels;
  return sellerAsks(text) || !sellersOnly(entry.id);
}

function readText(
  raw: string,
  previous = "",
): { reply: string; speech: string; task: string; findings: Finding[] } {
  const text = raw.trim();
  if (!text) return { reply: "Scrie o întrebare sau un text.", speech: "", task: "", findings: [] };
  if (unknownAsk(text)) return unknownReply();
  const pair = compareAsk(text);
  if (pair) return compareReply(pair[0], pair[1]);
  const study = studyAsk(text);
  if (study) return studyReply(study);
  if (healthPromise(fold(text), isQuestion(text)))
    return {
      reply: `Nu ai voie. Un aliment sau un supliment nu se laudă că previne, tratează sau vindecă o boală: Regulamentul (UE) 1169/2011, art. 7. Poți scrie că ajută sănătatea doar dacă folosul acela e pe lista aprobată de Uniunea Europeană: Regulamentul (CE) 1924/2006, art. 10. La orice alt produs, să spui fals că vindecă e interzis de Legea 363/2007, anexa 1, practici înșelătoare, punctul 17. Meta și TikTok resping și ele astfel de reclame.\n\nScrie ce este produsul, ce conține și cum se folosește. O promisiune de vindecare face rău unui om bolnav.\n\n${filterNote}`,
      speech: "",
      task: text,
      findings: [],
    };
  const ads = adFindings(text);
  const broad = convinceAsk(text) && ads.every(({ entry }) => convinceLaws.includes(entry.id));
  if (ads.length && !broad)
    return { reply: adReply(ads, text), speech: "", task: text, findings: ads };
  // Întrebări la care știm că nu avem răspuns: se spune, nu se caută un cuvânt al lor prin titluri.
  const unanswered = knownUnanswered(text);
  if (unanswered && !manipulation.test(fold(text)))
    return {
      reply:
        unanswered !== "vânzare"
          ? humanReply(text)
          : aboutClips.test(fold(text))
            ? clipNote
            : notKnownToSeller,
      speech: "",
      task: text,
      findings: [],
    };
  // O reclamă care se deschide cu o întrebare se citește ca text: întrebarea ei nu îi e pusă lui Nous.
  const adHook = opensAnAd(fold(text));
  // Iar „explică mai simplu” e despre răspunsul dinainte, nu despre titlurile simple.
  const noTopic = adHook || talksToNous(text);
  // „Cum rezist la reclame?” e aceeași întrebare ca „cum mă apăr de manipulare?”.
  const askedTopic = noTopic
    ? ""
    : /^cum\b/.test(fold(text)) && buyerAsks(fold(text))
      ? "inoculare"
      : askTopic(text);
  const textBefore = previous.trim().length > 40;
  const judged = asksVerdict(text) && !ownLife(ownWords(text));
  if (
    !judged &&
    (confiding(fold(text)) || (talksToNous(text) && !textBefore)) &&
    !topicOpen(askedTopic) &&
    !manipulation.test(fold(text)) &&
    !convinceAsk(text) &&
    !isHoldAsk(text) &&
    !splitJob(text).draft &&
    !lawAsked(text)
  )
    return { reply: humanReply(text), speech: "", task: text, findings: [] };
  const topic = topicOpen(askedTopic)
    ? askedTopic
    : isQuestion(text) &&
        text.length < 500 &&
        !isHoldAsk(text) &&
        !manipulation.test(fold(text)) &&
        !convinceAsk(text) &&
        !aboutLife(fold(text)) &&
        !noTopic &&
        mayNameLaw(text)
      ? questionName(ownWords(text)) || askedTopic
      : askedTopic;
  const siblings = topic ? topicSiblings(topic) : [];
  const namedEntry = siblings.length > 1 ? undefined : topic ? resolveTopic(topic) : undefined;
  const follow =
    siblings.length === 0 &&
    !namedEntry &&
    textBefore &&
    text.length < 90 &&
    /^(de ce|explica|mai scurt|scoate|textul final|limita|ce scot|aparare|cum ma apar)/.test(
      fold(text),
    );
  if (follow) {
    const reading = consult("", previous);
    const findings = reading.kind === "answer" || reading.kind === "guard" ? reading.findings : [];
    return { reply: replyTo("", previous, text, findings), speech: previous, task: text, findings };
  }
  // O întrebare de vânzător la care nu avem răspuns: se spune, nu se deschide o lege după un cuvânt din titlu.
  if (
    aboutSelling(fold(text)) &&
    !judged &&
    sellerAsks(text) &&
    !buyerAsks(fold(text)) &&
    !buyerSpeaks(text) &&
    !ownLife(text) &&
    (/[?]$/.test(text) ||
      /^(?:cum|ce|cat[ei]?|cati|care|unde|cand|pot|merita|e bine)\b/.test(fold(text))) &&
    sentencesOf(text).length <= 2 &&
    !topicOpen(askedTopic) &&
    !manipulation.test(fold(text)) &&
    !convinceAsk(text) &&
    !isHoldAsk(text) &&
    !splitJob(text).draft
  )
    return {
      reply: notKnownToSeller,
      speech: "",
      task: text,
      findings: [],
    };
  if (siblings.length > 1) {
    const findings = siblings.map((entry) => ({
      entry,
      quote: entry.title,
      agent: entry.title,
      lens: lensFor(entry),
    }));
    const limitAsk = /^limita\b/.test(fold(text));
    return {
      reply: [
        "Sunt mai multe fișe.",
        ...siblings.map((entry) =>
          limitAsk
            ? `${entry.title}\nLimită: ${entry.limits}\n${studyLine(entry, topic)}`
            : `${entry.title}\n${studyLine(entry, topic)}\nLimită: ${brief(entry.limits)}`,
        ),
      ].join("\n\n"),
      speech: "",
      task: text,
      findings,
    };
  }
  if (!namedEntry && topic === "creier") {
    return {
      reply: "Spune nodul sau studiul. Prefrontal, amigdală, hipocamp, sau un nume din atlas.",
      speech: "",
      task: text,
      findings: [],
    };
  }
  if (namedEntry) {
    const hit: Finding = {
      entry: namedEntry,
      quote: namedEntry.title,
      agent: namedEntry.title,
      lens: lensFor(namedEntry),
    };
    if (/^limita\b/.test(fold(text))) {
      return {
        reply: [
          namedEntry.title,
          `Limită: ${namedEntry.limits}`,
          studyLine(namedEntry, topic),
        ].join("\n\n"),
        speech: "",
        task: text,
        findings: [hit],
      };
    }
    return { reply: explain(hit, topic), speech: "", task: text, findings: [hit] };
  }
  const job = splitJob(text);
  const questionOnly =
    !job.draft &&
    (judged || isQuestion(text)) &&
    !adHook &&
    sentencesOf(text).length <= 2 &&
    text.length < 500;
  const speech = job.draft || (questionOnly ? "" : text);
  const task = job.draft ? job.task : questionOnly ? text : "";
  if (speech && looksCut(speech)) {
    return { reply: cutNote(speech), speech, task, findings: [] };
  }
  const reading = speech ? consult("", speech) : consult(task, "");
  const read = reading.kind === "answer" || reading.kind === "guard" ? reading.findings : [];
  // La „ce zici de textul: …” se citește textul, dar rămâne doar ce împinge în el: graba, frica, „toți au deja”. Cuvântul
  // „clip” nu ține pe nimeni în fața ecranului.
  const pushes = reading.kind === "answer" ? reading.agents : [];
  const fits = (item: Finding) =>
    judged
      ? pushes.some(({ hit, id, entry }) => hit && id !== "atentie" && entry === item.entry)
      : answersAsk(item, text);
  const findings = questionOnly ? read.filter(fits) : read;
  if (questionOnly) {
    const named = entryAsked(ownWords(text));
    if (named) {
      const hit: Finding = {
        entry: named,
        quote: named.title,
        agent: named.title,
        lens: lensFor(named),
      };
      return { reply: explain(hit), speech: "", task: text, findings: [hit] };
    }
  }
  if (manipulation.test(fold(text)) || manipulation.test(fold(task))) {
    return {
      reply:
        "Nu îți scriu cum să-i împingi. Îți spun ce face fraza, limita, și ce scoți. Nu un script.",
      speech,
      task: task || text,
      findings,
    };
  }
  if (isHoldAsk(text) || isHoldAsk(task) || isHoldAsk(speech)) {
    return { reply: holdAnswer(), speech, task: task || text, findings };
  }
  if (reading.kind === "guard") return { reply: reading.text, speech, task, findings };
  if (judged && questionOnly && findings.length === 0) {
    const given = wordsOf((/:\s+([^]+)$/.exec(text) ?? /[„“"«]([^„”“"»]+)/.exec(text))?.[1] ?? "");
    const reply = privateNote.test(fold(text))
      ? humanReply(text)
      : given > 10
        ? readNote
        : judgeNote;
    return { reply, speech: "", task: text, findings };
  }
  if (convinceAsk(text) && findings.length === 0) {
    const picked = convinceLaws
      .map((id) => entryById.get(id))
      .filter((entry): entry is Entry => Boolean(entry))
      .map((entry) => ({ entry, quote: entry.title, agent: entry.title, lens: lensFor(entry) }));
    return { reply: convinceAnswer(), speech: "", task: text, findings: picked };
  }
  if (topic && findings.length === 0) {
    return {
      reply: plainQuestion(fold(text))
        ? humanReply(text)
        : `Nu e în atlas: ${topic}. Scrie numele studiului sau un cuvânt din titlul fișei.`,
      speech: "",
      task: text,
      findings: [],
    };
  }
  // Fără un text lipit, „cum completez formularul?” și „ce notă iau la bac?” sunt întrebări, nu porunci despre un text.
  if (questionOnly && findings.length === 0 && /[?]\s*$/.test(text) && !aboutDraft(text))
    return { reply: humanReply(text), speech: "", task: text, findings: [] };
  if (task) return { reply: replyTo("", speech, task, findings), speech, task, findings };
  if (reading.kind === "answer") return { reply: talk(findings, ""), speech, task, findings };
  // Câteva cuvinte în care nimic nu împinge nu sunt un text de judecat: e cineva care vorbește.
  if (reading.kind === "outside")
    return {
      reply: text.length < 80 && !/\d/.test(text) ? humanReply(text) : reading.text,
      speech,
      task,
      findings,
    };
  return {
    reply: "Te ascult. Scrie întrebarea sau textul în aceeași căsuță.",
    speech,
    task,
    findings,
  };
}

export function answerContext(raw: string, local: string, findings: Finding[]) {
  const extra = isHoldAsk(raw)
    ? ["gol-curiozitate", "zeigarnik", "recompensa-variabila"]
        .map((id) => entryById.get(id))
        .filter((entry): entry is Entry => Boolean(entry))
        .map((entry) => passageFor(entry))
    : [];
  return [brainContext(raw, findings, local), ...extra].filter(Boolean).join("\n\n").slice(0, 7000);
}

export function brainContext(text: string, findings: Finding[], local: string) {
  return [
    `Textul omului:\n${text.slice(0, 2500)}`,
    `Citirea locală, nu o repeta. Dacă nu ai nimic nou față de ea, răspunde exact: nimic nou\n${local.slice(0, 1800)}`,
    ...findings.slice(0, 3).map((item) => passageFor(item.entry)),
  ]
    .join("\n\n")
    .slice(0, 6800);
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
  const listing = plainListing(folded);
  // „Cameră video, 900 de lei” nu e un clip care ține ochii pe ecran.
  const hits = agents.filter(
    (agent) => agent.hit && agent.entry && !(listing && agent.id === "atentie"),
  );
  const deskFindings: Finding[] = hits.map((agent) => ({
    entry: agent.entry as Entry,
    quote: agent.quote ?? "",
    agent: agent.name,
    lens: agent.id,
  }));
  const named = namedFindings(body)
    .filter((item) => !deskFindings.some((hit) => hit.entry.id === item.entry.id))
    .map((item) => ({ ...item, lens: lensFor(item.entry) }));
  const taken = new Set([...deskFindings, ...named].map((item) => item.entry.id));
  // Într-un anunț scurt, cuvintele sunt despre lucru: „Pernă pentru somn, 60 de lei” nu vorbește de somnul nimănui.
  const extras = listing ? [] : atlasExtras(body, taken);
  const findings = [...deskFindings, ...named, ...extras]
    .sort((a, b) => scoreEntry(b.entry, body) - scoreEntry(a.entry, body))
    .slice(0, 6);
  const moves = findings.map((item) => {
    const quote = clip(item.quote, 90);
    return `„${quote}” — ${voiceOf(item.agent, item.entry)} Apărare: ${firstLine(item.entry.design)}`;
  });

  if (manipulation.test(fold(`${asked}\n${body}`))) {
    return {
      kind: "guard",
      text: "Nu îți scriu cum să-i faci să creadă sau să acționeze împotriva interesului lor. Lentilele au citit textul. Îți arăt ce au prins, limita și ce scoți. Nu un script.",
      findings,
      moves,
      scanned: entries.length,
      agents,
    };
  }

  if (findings.length === 0) {
    return {
      kind: "outside",
      text: "Am citit. Nu văd o frază care să împingă; dacă simți una, arată-mi-o. Eu știu cum hotărăsc oamenii și ce face un text. Dacă e ceva din viața ta, nu țin locul unui om apropiat sau al unui medic.",
      suggestions: [],
      agents,
    };
  }

  return { kind: "answer", findings, moves, scanned: entries.length, agents };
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
