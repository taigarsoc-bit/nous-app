import type { Entry, NodeId, Trail, Protocol } from "@/lib/nous/types";
import { part1 } from "@/lib/nous/data/part1";
import { part2 } from "@/lib/nous/data/part2";
import { part3 } from "@/lib/nous/data/part3";
import { part4 } from "@/lib/nous/data/part4";
import { part5 } from "@/lib/nous/data/part5";
import { part6 } from "@/lib/nous/data/part6";
import { part7 } from "@/lib/nous/data/part7";
import { part8 } from "@/lib/nous/data/part8";
import { part9 } from "@/lib/nous/data/part9";
import { part10 } from "@/lib/nous/data/part10";
import { part11 } from "@/lib/nous/data/part11";
import { part12 } from "@/lib/nous/data/part12";
import { part13 } from "@/lib/nous/data/part13";
import { part14 } from "@/lib/nous/data/part14";
import { part15 } from "@/lib/nous/data/part15";
import { batchMemory } from "@/lib/nous/data/batch-memory";
import { batchMind } from "@/lib/nous/data/batch-mind";
import { batchSocial } from "@/lib/nous/data/batch-social";
import { batchAdsSeen } from "@/lib/nous/data/batch-ads-seen";
import { batchAdsTrust } from "@/lib/nous/data/batch-ads-trust";
import { batchAdsMeasure } from "@/lib/nous/data/batch-ads-measure";
import { batchOffers } from "@/lib/nous/data/batch-offers";
import { batchSearch } from "@/lib/nous/data/batch-search";
import { batchMessages } from "@/lib/nous/data/batch-messages";
import { batchTalk } from "@/lib/nous/data/batch-talk";
import { batchLoyal } from "@/lib/nous/data/batch-loyal";
import { batchStory } from "@/lib/nous/data/batch-story";
import { batchSenses } from "@/lib/nous/data/batch-senses";
import { batchBuying } from "@/lib/nous/data/batch-buying";
import { batchWatching } from "@/lib/nous/data/batch-watching";
import { batchAi } from "@/lib/nous/data/batch-ai";
import { batchNames } from "@/lib/nous/data/batch-names";
import { batchStore } from "@/lib/nous/data/batch-store";
import { batchFilming } from "@/lib/nous/data/batch-filming";
import { batchPeople } from "@/lib/nous/data/batch-people";
import { deCeMic, lawStatusById } from "@/lib/nous/data/statut";
import { refaceri } from "@/lib/nous/data/refaceri";
import { researchById } from "@/lib/nous/research";

export const nodes: { id: NodeId; label: string; role: string; x: number; y: number }[] = [
  { id: "pfc", label: "Prefrontal", role: "Control", x: 50, y: 12 },
  { id: "acc", label: "Cingulat", role: "Conflict", x: 22, y: 30 },
  { id: "dmn", label: "DMN", role: "Sine", x: 78, y: 30 },
  { id: "ins", label: "Insulă", role: "Corp", x: 24, y: 52 },
  { id: "amy", label: "Amigdală", role: "Saliență", x: 76, y: 52 },
  { id: "hip", label: "Hipocamp", role: "Memorie", x: 32, y: 72 },
  { id: "str", label: "Striatum", role: "Recompensă", x: 68, y: 72 },
  { id: "hpa", label: "HPA", role: "Stres", x: 50, y: 86 },
];

export const domainLabel: Record<Entry["domain"], string> = {
  creier: "Creier",
  individ: "Individ",
  masa: "Mase",
  strategie: "Strategie",
  protocol: "Protocol",
};

function protocolKey(cite: string, n: string) {
  const tokens = cite
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .split(/[^a-z0-9]+/)
    .filter(Boolean);
  const year = tokens.find((token) => /^\d{4}$/.test(token)) ?? "";
  return `${tokens[0] ?? ""}|${year}|${n.toLowerCase()}`;
}

/* Întâi refacerea cea mai bună, din care se vede cât de sigură e legea; apoi studiul de la care a pornit; apoi restul. */
function attachResearch(list: Entry[]): Entry[] {
  return list.map((entry) => {
    const own = entry.protocols ?? [];
    const have = new Set(own.map((item) => protocolKey(item.cite, item.n)));
    const fresh = (items: Protocol[] = []) =>
      items.filter((item) => !have.has(protocolKey(item.cite, item.n)));
    const [best, ...others] = fresh(refaceri[entry.id]);
    const after = fresh(researchById[entry.id]);
    if (!best && !after.length) return entry;
    return { ...entry, protocols: [...(best ? [best] : []), ...own, ...after, ...others] };
  });
}

const withStatus = (list: Entry[]): Entry[] =>
  list.map((entry) => ({
    ...entry,
    ...(lawStatusById[entry.id] && { statut: lawStatusById[entry.id] }),
    ...(deCeMic[entry.id] && { cum: deCeMic[entry.id] }),
  }));

export const entries: Entry[] = withStatus(
  attachResearch([
    ...part1,
    ...part2,
    ...part3,
    ...part4,
    ...part5,
    ...part6,
    ...part7,
    ...part8,
    ...part9,
    ...part10,
    ...part11,
    ...part12,
    ...part13,
    ...part14,
    ...part15,
    ...batchSocial,
    ...batchMind,
    ...batchAdsSeen,
    ...batchAdsTrust,
    ...batchAdsMeasure,
    ...batchOffers,
    ...batchSearch,
    ...batchMessages,
    ...batchTalk,
    ...batchLoyal,
    ...batchStory,
    ...batchSenses,
    ...batchBuying,
    ...batchWatching,
    ...batchAi,
    ...batchNames,
    ...batchStore,
    ...batchFilming,
    ...batchPeople,
    ...batchMemory,
  ]),
);

export const entryById = new Map(entries.map((item) => [item.id, item]));

export const trails: Trail[] = [
  {
    id: "decizie",
    title: "Cum se ia o decizie",
    blurb: "Două sisteme, o ramă, același număr.",
    steps: [
      { kind: "entry", id: "sisteme-duale" },
      { kind: "entry", id: "prospect" },
      { kind: "lab", id: "incadrare" },
      { kind: "lab", id: "pierdere" },
    ],
  },
  {
    id: "dorinta",
    title: "Dorință, nu plăcere",
    blurb: "Dopamina nu este fericirea.",
    steps: [
      { kind: "entry", id: "rpe" },
      { kind: "entry", id: "wanting-liking" },
      { kind: "entry", id: "obicei" },
      { kind: "entry", id: "protocol-rpe" },
    ],
  },
  {
    id: "grup",
    title: "Grupul din craniu",
    blurb: "Linii clare, acorduri goale, tăceri.",
    steps: [
      { kind: "entry", id: "conformitate" },
      { kind: "entry", id: "ignoranta-pluralista" },
      { kind: "lab", id: "conformitate" },
      { kind: "lab", id: "ignoranta" },
    ],
  },
  {
    id: "multime",
    title: "Mulțimea nu are un suflet",
    blurb: "Praguri, cascade, un vaccin.",
    steps: [
      { kind: "entry", id: "praguri" },
      { kind: "entry", id: "cascada-informationala" },
      { kind: "lab", id: "cascada" },
      { kind: "entry", id: "inoculare" },
    ],
  },
  {
    id: "captura",
    title: "Auditul capturii",
    blurb: "De la saliență la meniu, cu ce nu rezistă din versiunea populară.",
    steps: [
      { kind: "entry", id: "deturnare-amigdala" },
      { kind: "entry", id: "recompensa-variabila" },
      { kind: "lab", id: "variabila" },
      { kind: "entry", id: "zeigarnik" },
      { kind: "lab", id: "indignare" },
      { kind: "entry", id: "aparare-feed" },
    ],
  },
  {
    id: "feed",
    title: "Feed-ul nu e o oglindă",
    blurb: "Negativitate, comparație, un raft deja ales.",
    steps: [
      { kind: "entry", id: "negativitate" },
      { kind: "lab", id: "negativitate" },
      { kind: "entry", id: "comparatie-sociala" },
      { kind: "lab", id: "comparatie" },
      { kind: "entry", id: "meniu-algoritmic" },
      { kind: "lab", id: "meniu" },
    ],
  },
  {
    id: "privire",
    title: "Cadrul nu te lasă să ieși",
    blurb: "Tăietura scrie emoția. Golul te ține. Încă unul nu a fost ales.",
    steps: [
      { kind: "entry", id: "kuleshov" },
      { kind: "lab", id: "kuleshov" },
      { kind: "entry", id: "gol-curiozitate" },
      { kind: "lab", id: "gol" },
      { kind: "entry", id: "inca-unul" },
      { kind: "lab", id: "inca-unul" },
    ],
  },
  {
    id: "complianta",
    title: "Patru cereri, cu N",
    blurb: "Da-ul mic, refuzul mare, frica cu interval, norma măsurată.",
    steps: [
      { kind: "entry", id: "usa-in-usa" },
      { kind: "entry", id: "usa-in-fata" },
      { kind: "entry", id: "apel-frica" },
      { kind: "entry", id: "norme-dovada" },
    ],
  },
  {
    id: "registre",
    title: "Protocoale, nu eseuri",
    blurb: "N-ul, intervalul, și ce a murit când a fost numărat din nou.",
    steps: [
      { kind: "entry", id: "protocol-replicare" },
      { kind: "entry", id: "protocol-backfire" },
      { kind: "entry", id: "protocol-latane" },
      { kind: "entry", id: "protocol-loftus" },
      { kind: "entry", id: "protocol-somn-amigdala" },
      { kind: "entry", id: "protocol-fmri" },
    ],
  },
];

export const audit: { claim: string; id: string; verdict: string }[] = [
  {
    claim: "95% din decizii sunt emoționale",
    id: "sisteme-duale",
    verdict: "Nu e din Kahneman. Nu e măsurat. Sistemul rapid propune. Nu există procentul ăsta.",
  },
  {
    claim: "Westen: rațiunea nu se activează",
    id: "creier-politic",
    verdict:
      "Parțial. La 30 de partizani, dorsolateralul nu a crescut la amenințarea propriului candidat. Nu e un electorat.",
  },
  {
    claim: "Deturnarea amigdalei",
    id: "deturnare-amigdala",
    verdict:
      "Parțial. Saliența și stresul îngustează prefrontalul. Nu există un comutator care stinge gândirea.",
  },
  {
    claim: "Skinner, recompensa imprevizibilă",
    id: "conditionare-operanta",
    verdict:
      "Ține, în laborator: ce e recompensat doar uneori se stinge mai greu. Pe teren, avantajul nu s-a confirmat. Omul nu e porumbelul: mai există și informație, nu doar peleți.",
  },
  {
    claim: "Pavlov pe relații și pe ton",
    id: "conditionare-clasica",
    verdict:
      "Parțial. Sunetul telefonului distrage, uneori foarte puțin. Că te învață să aștepți vestea e o explicație probabilă, nu ceva măsurat.",
  },
  {
    claim: "Fogg, trigger intern și extern",
    id: "modelul-fogg",
    verdict:
      "Cadru de design, nu lege neurală. Prompt plus ușurință explică reflexul mai bine decât voința slabă.",
  },
  {
    claim: "Zeigarnik, notificarea necitită",
    id: "zeigarnik",
    verdict:
      "Memoria pentru neterminat nu s-a ținut la meta-analiză. Reluarea sarcinii, da. Badge-ul e o buclă, nu o lege.",
  },
  {
    claim: "Trauma bonding cu telefonul",
    id: "intermitenta-sociala",
    verdict:
      "Nu. Intermitența explică preocuparea. Trauma bonding cere abuz, frică și alinare de la același om.",
  },
  {
    claim: "Plictiseala atrofiată",
    id: "plictiseala",
    verdict: "Toleranța la gol se subțiază. Creația garantată prin plictiseală e supra-vândută.",
  },
  {
    claim: "Liberul arbitru e o iluzie a meniului",
    id: "meniu-algoritmic",
    verdict:
      "Meniul e deja o alegere. Libet nu dovedește că agentul nu există. Nu confunda degetul cu raftul.",
  },
  {
    claim: "Validarea tribală, like-ul",
    id: "sociometru",
    verdict:
      "Ține în parte. Stima de sine urcă atunci când ne simțim acceptați, dar și când avem statut. Like-ul face din asta o cifră publică. Nu orice like rănește pe termen lung.",
  },
  {
    claim: "Comparație și dismorfie de filtru",
    id: "dismorfie-filtru",
    verdict:
      "Discrepanța de sine e reală. Snapchat dysmorphia nu e diagnostic. Seria clinică nu e o epidemie.",
  },
  {
    claim: "FOMO",
    id: "fomo",
    verdict:
      "Ține ca legătură: cei cu mai multă frică de a rămâne pe dinafară folosesc mai mult rețelele. Care o pornește pe cealaltă nu e lămurit.",
  },
  {
    claim: "Bias de negativitate în algoritm",
    id: "negativitate",
    verdict:
      "Alarma captează, dar puțin: un cuvânt negativ a adus cu 2,3% mai multe clicuri. Algoritmul nu trebuie să iubească ura, doar să măsoare oprirea degetului.",
  },
  {
    claim: "Bias de confirmare, toată lumea gândește la fel",
    id: "camera-ecou",
    verdict:
      "Confirmarea e reală. Bula ermetică e exagerată. Oamenii văd și opusul, apoi îl resping mai tare.",
  },
  {
    claim: "Dopamina de dependență și detox-ul",
    id: "dependenta-dezbatere",
    verdict:
      "Pofta poate crește cu timpul. Nu există un rezervor de dopamină pe care scroll-ul îl golește.",
  },
  {
    claim: "Streak, serie, flacără",
    id: "streak",
    verdict:
      "Pierderea seriei doare mai tare decât ziua. Numărul poate înlocui obiceiul pe care îl măsura.",
  },
  {
    claim: "Dark patterns",
    id: "tipare-intunecate",
    verdict:
      "Nu e persuasiune. Este fricțiune pusă doar pe refuz, ca să se poată spune că ai ales.",
  },
  {
    claim: "Imaginea te lovește înaintea gândului",
    id: "kuleshov",
    verdict:
      "Frica mută judecata unei fețe neutre. Bucuria, în Calbi 2017, nu se deosebește de neutru (p = 0,17). Eye-tracking-ul lui Barratt nu a confirmat mitul.",
  },
  {
    claim: "Neuronii oglindă te fac să simți clipul",
    id: "mimica-faciala",
    verdict:
      "Imitația feței, în milisecunde, e reală și mică. Povestea tare cu neuronii oglindă, la om, e supra-vândută.",
  },
  {
    claim: "Nu mă pot opri din încă unul",
    id: "inca-unul",
    verdict:
      "Modelul de cost scufundat ține. Procentul pe o sesiune de video nu e în dosar, ca să nu fie inventat.",
  },
  {
    claim: "Titlul cu gaură mă ține până la capăt",
    id: "gol-curiozitate",
    verdict:
      "Kang 2009: oamenii plătesc timp sau jetoane, caudatul anticipează. „Doare” nu a fost măsurat.",
  },
  {
    claim: "Dopamina din cadru mă ține lipit",
    id: "orientare-ne",
    verdict:
      "Prima smulgere e noradrenalină, un reset de atenție. Dopamina e pofta de după, nu plăcerea din pixeli.",
  },
  {
    claim: "Următorul video trebuie să fie mai tare",
    id: "escaladare",
    verdict:
      "După un vârf, același cadru nu mai ajunge. Fluxul care premiază contrastul alunecă spre extrem.",
  },
  {
    claim: "Corecția îi face pe oameni mai greșiți",
    id: "protocol-backfire",
    verdict:
      "Nu ca regulă. Nyhan, 2010: 130, apoi 197. În 2005, pe armele din Irak, unii conservatori au devenit mai siguri de greșeală. În 2006, pe aceeași temă, nu. Wood și Porter: 10.257 de oameni, 52 de teme, niciun backfire. Pe întrebarea lungă despre Irak, corecția a fost ignorată.",
  },
  {
    claim: "Când sunt mulți, nimeni nu ajută",
    id: "protocol-latane",
    verdict:
      "Probabilitatea ta scade: 85% singur, 31% dacă mai crezi că sunt patru. În 219 conflicte filmate, cineva a intervenit în 90,9%.",
  },
  {
    claim: "Memoria e înregistrarea",
    id: "protocol-loftus",
    verdict:
      "Șapte filme. Smashed 40,8 mph, contacted 31,8. În al doilea experiment, un film: o săptămână mai târziu, 16 din 50 au văzut cioburi care nu existau.",
  },
  {
    claim: "Paradoxul alegerii",
    id: "protocol-optiuni",
    verdict: "Pe 5.036 de oameni, d = 0,02. Intervalul trece prin zero. Raftul lung nu e o lege.",
  },
  {
    claim: "Dunning-Kruger, proștii se cred genii",
    id: "protocol-dunning",
    verdict:
      "Contestat. Cei mai slabi erau pe la percentila 12 și s-au estimat pe la 62, dar o parte din grafic, poate cea mai mare, vine din felul în care e calculat. Studiile bune nu sunt de acord cât rămâne.",
  },
  {
    claim: "70% din studiile de creier sunt false",
    id: "protocol-fmri",
    verdict:
      "Până la 70% fals-pozitive pe cluster, sub ipoteza nulă, nu 70% din lucrări. Corecția a scos cifra de 40.000. Nichols a estimat apoi circa 3.500 de lucrări cu pragul de cluster p = 0,01.",
  },
  {
    claim: "O lună fără Facebook îți repară mintea",
    id: "protocol-facebook",
    verdict:
      "Bunăstarea a urcat cu 0,09 abateri. Ai pierdut și știri. Nu e un rezervor de dopamină golit.",
  },
  {
    claim: "Pixul din dinți te face fericit",
    id: "protocol-zambet",
    verdict:
      "Metoda a murit: 0,04 puncte, interval prin zero, 3.878 de oameni. O față făcută voit dă un plus mic, 0,40–0,49.",
  },
];

export function getEntry(id: string | undefined) {
  if (!id) return undefined;
  return entries.find((entry) => entry.id === id);
}

export function entriesByNode(node: NodeId) {
  return entries.filter((entry) => entry.node === node);
}
