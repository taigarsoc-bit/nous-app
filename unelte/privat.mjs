// Repo-ul poate fi văzut de oricine. Aici se caută ce nu are voie să ajungă în el: date de contact, conturi, chei, linkuri
// private, căi de pe calculatorul cuiva și numele din lista ta (invatat/.privat), un fișier care rămâne doar la tine.
import fs from "node:fs";
import path from "node:path";
import { git } from "./git.mjs";
import { root } from "./invatat.mjs";
import { simplu } from "./simplu.mjs";

const cifre = (text) => text.replace(/\D/g, "");
// Suma de control a unui CNP și a unui card: fără ea, orice număr lung ar părea al cuiva.
function eCnp(text) {
  const n = [...cifre(text)].map(Number);
  const rest = [2, 7, 9, 1, 4, 6, 3, 5, 8, 2, 7, 9].reduce((sum, w, i) => sum + w * n[i], 0) % 11;
  return n.length === 13 && (rest === 10 ? 1 : rest) === n[12];
}
function eCard(text) {
  const n = [...cifre(text)].reverse().map(Number);
  const suma = n.reduce((sum, d, i) => sum + (i % 2 ? (d * 2 > 9 ? d * 2 - 9 : d * 2) : d), 0);
  return n.length === 16 && suma % 10 === 0 && new Set(n).size > 2;
}

const CHEI = [
  "sk-[\\w-]{16,}",
  "(?:sk|rk|pk)_(?:live|test)_\\w{10,}",
  "gh[pousr]_\\w{20,}|github_pat_\\w{20,}|glpat-[\\w-]{12,}|npm_\\w{30,}|hf_\\w{20,}",
  "xai-\\w{20,}",
  "(?:AKIA|ASIA)[A-Z0-9]{12,}",
  "AIza[\\w-]{30,}|GOCSPX-[\\w-]{10,}|ya29\\.[\\w-]{10,}",
  "xox[abps]-[\\w-]{10,}",
  "shp(?:at|ca|pa|ss)_\\w{20,}",
  "EAA[A-Za-z0-9]{25,}",
  "whsec_\\w{10,}",
  "eyJ[\\w-]{10,}\\.eyJ[\\w-]{10,}\\.[\\w-]{5,}",
].join("|");

// Numerele la care răspunde un om când cineva e în pericol: Nous le arată, deci au voie să fie scrise.
const DE_AJUTOR = new Set(["0374456420", "0374461461", "0800500333", "0800801200"]);
const LINK_DOCUMENT = "un link către un document al cuiva";
// Fiecare: ce e, cum se recunoaște și, uneori, când pare dar nu e.
const INTERZISE = [
  {
    // example.com e adresa rezervată pentru exemple, iar cele de mai jos sunt ale uneltelor, nu ale cuiva.
    ce: "o adresă de email",
    cum: /(?<![\w.+-])(?!(?:noreply|no-reply)@(?:anthropic|github|x)\.com\b|cursoragent@cursor\.com\b|git@)[\w.+-]+@(?!\d+x\.|example\.(?:com|org|net)\b|users\.noreply\.github\.com\b|[\w.-]+\.invalid\b)[\w-]+(?:\.[\w-]+)*\.[a-z]{2,}/gi,
  },
  {
    ce: "o adresă de email",
    cum: /[\w.+-]{2,}\s?(?:[([]\s?(?:at|arond)\s?[)\]]\s?[\w-]+|\s(?:at|arond)\s(?:gmail|yahoo|outlook|hotmail|icloud|proton|protonmail|live|ymail))\s?(?:\.|[([]\s?(?:dot|punct)\s?[)\]]|\s(?:dot|punct)\s)\s?[a-z]{2,}/gi,
  },
  {
    // Linkul de sesiune pe care Claude Code îl pune în mesajele de commit îl deschide doar stăpânul contului.
    ce: "un link privat din claude.ai",
    cum: /claude\.ai\/(?!code\/session_|(?:settings|customize|download|docs|pricing|legal)\b)[a-z]+\/[\w-]{8,}/gi,
  },
  {
    ce: LINK_DOCUMENT,
    cum: /(?:docs|drive|sheets|slides|forms)\.google\.com\/[^\s)"'<>]*[\w-]{20,}|canva\.com\/design\/[\w-]{8,}|hooks\.slack\.com\/services\/\S+|discord(?:app)?\.com\/api\/webhooks\/\S+/gi,
  },
  {
    // În adresa unui document public un id lung e normal; în rest duce la contul sau la sesiunea cuiva.
    ce: "un id lung",
    cum: /(?<!https?:\/\/[^\s)"'<>]*)\b[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\b/gi,
  },
  { ce: "o cheie", cum: new RegExp(`\\b(?:${CHEI})|-----BEGIN [A-Z ]*PRIVATE KEY`, "g") },
  {
    // „parola: vezi în cont” e o vorbă; o parolă are o cifră sau un semn în ea, ori e ultimul cuvânt.
    ce: "o parolă",
    cum: /\bparol[aă]\s?(?:e|este)?\s?[:=]\s?(?!["'`[<{(]|de completat)(?:(?=\S*[\d!@#$%^&*])\S{4,}|\p{L}{4,}(?=[.,;]?\s*$))|\bparol[aă]\b[^.:\n]{0,40}\s(?:e|este)\s+(?=\S*\d)(?=\S*\p{L})\S{6,}/gimu,
  },
  {
    // „/home/deco/” poate fi pagina unui site; pe un calculator, după numele omului mai urmează ceva.
    ce: "o cale de pe calculatorul cuiva",
    cum: /(?:^|[\s`(]|(?<!href=)["'])\/(?:home\/[\w.-]+\/[\w.-]|(?:Users|root)\/[\w.-])[\w./-]*|\b[A-Z]:\\Users\\[^\\\s]+/gm,
  },
  {
    // Fix sau mobil, cu puncte, linii, spații sau paranteze. Un număr care se termină în 000 000 e un exemplu.
    ce: "un număr de telefon",
    cum: /(?<!\d|\d[.,])(?:(?:\+|\b00)\s?40[\s.\-–/]{0,2}(?:\(0\)|\(?0?)\s?[237]\d|\(?0[237]\d)(?:[\s.\-–/()]{0,2}\d){7}(?!\d|[.,]\d)/g,
    nu: (gasit, inainte) =>
      /000000$/.test(cifre(gasit)) ||
      DE_AJUTOR.has(cifre(gasit)) ||
      /(?:isbn(?:-1[03])?|awb|97[89])[\s:.-]*$/i.test(inainte) ||
      // o revistă, după numărul ei: 0278-7393.25
      /^\d{4}-\d{4}[.(]/.test(gasit),
  },
  { ce: "un număr de telefon", cum: /\b(?:wa\.me\/|tel:)\+?\d{9,15}\b/gi },
  {
    // „+100.000.000 de oameni” e un număr obișnuit.
    ce: "un număr de telefon",
    cum: /(?<![\d\w])\+(?!40|\d{1,3}(?:\.\d{3})+(?![\d.]))[1-9]\d{0,2}[\s.\-–]?\(?\d{2,4}\)?(?:[\s.\-–]?\d{2,4}){2,3}(?!\d|[.,]\d)/g,
  },
  { ce: "un cont bancar", cum: /\bRO\d{2}\s?[A-Z]{4}(?:\s?[A-Z0-9]{4}){4}\b/g },
  {
    // Numerele lungi din adresa unui studiu nu sunt un card.
    ce: "un card",
    cum: /(?<!https?:\/\/[^\s)"'<>]*)(?<![\d./])\d{4}(?:[ -]?\d{4}){3}(?![\d./])/g,
    nu: (gasit) => !eCard(gasit),
  },
  {
    ce: "un CNP",
    cum: /(?<![\d.])[1-9]\d{12}(?!\d|\.\d)/g,
    nu: (gasit, inainte) => !eCnp(gasit) && !/\bcnp\b/i.test(inainte),
  },
];

// ---------- lista ta de nume ----------
// Un fișier scris pe Windows poate fi în UTF-16; citit ca text obișnuit ar părea gol. Întoarce null dacă nu e text.
export function inText(bytes) {
  const [a, b] = bytes;
  if (a === 0xff && b === 0xfe) return bytes.subarray(2).toString("utf16le");
  if (a === 0xfe && b === 0xff)
    return Buffer.from(bytes.subarray(2, bytes.length - (bytes.length % 2)))
      .swap16()
      .toString("utf16le");
  const text = bytes.toString("utf8").replace(/^\uFEFF/, "");
  return text.includes("\0") ? null : text;
}

// Un prenume singur se potrivește cu jumătate din autorii de cărți; de aceea se cere numele întreg.
const PRENUME = new Set(
  "adrian alex alexandra alexandru alina ana andreea andrei anca bogdan camelia catalin ciprian claudia claudiu constantin corina cosmin cristi cristian cristina dan daniel daniela david denisa diana doina dragos elena emil florentina florin gabriel gabriela george georgiana gheorghe horia ilie ioan ioana ion ionut irina iulia laura liviu loredana lucian luminita madalina maria marian mariana marin marius mihaela mihai mircea monica nicoleta nicu octavian oana ovidiu paul petru radu raluca razvan robert roxana sebastian silviu simona sorin stefan stefania teodora tudor valentin vasile victor vlad".split(
    " ",
  ),
);

// O copie deschisă cu „git worktree” nu are fișierele nepuse în Git; lista e în dosarul din care a fost făcută.
const dosarulPrincipal = (base) =>
  /^worktree (.+)$/m.exec(
    git(base, ["worktree", "list", "--porcelain"], { poatePica: true }).out,
  )?.[1] ?? base;

// Lista stă în invatat/.privat. Un nume apropiat (.privat.txt, cum îl salvează Windows) e citit la fel. Într-o sesiune din
// cloud, unde fiecare copie e nouă, poate veni din variabila NOUS_PRIVAT a mediului, cu numele despărțite prin punct și
// virgulă. `are` = omul a răspuns la întrebare, chiar dacă răspunsul e „niciun nume” (un rând cu #).
export function listaPrivata(base = root) {
  const texte = [...new Set([base, dosarulPrincipal(base)])].flatMap((dosar) => {
    const dir = path.join(dosar, "invatat");
    return (fs.existsSync(dir) ? fs.readdirSync(dir) : [])
      .filter((name) => /^\.?privat(?!.*\.m?js$)/i.test(name))
      .map((name) => inText(fs.readFileSync(path.join(dir, name))) ?? "");
  });
  if (process.env.NOUS_PRIVAT) texte.push(process.env.NOUS_PRIVAT);
  const toate = texte
    .flatMap((text) => text.split(/[\r\n]+/))
    .filter((line) => !line.trim().startsWith("#"))
    .flatMap((line) => line.split(/[;,]/))
    .map((line) => line.trim())
    .filter(Boolean)
    // „client: Nume Prenume” se citește fără etichetă.
    .map((line) => line.replace(/^[\p{L} ]{2,24}:\s+/u, ""));
  return {
    are: texte.length > 0,
    cuvinte: toate.filter((nume) => simplu(nume) && !PRENUME.has(simplu(nume))),
    preaScurte: toate.filter((nume) => PRENUME.has(simplu(nume))),
    necitite: toate.filter((nume) => !simplu(nume)),
  };
}
// null = nimeni n-a spus încă ce nume nu au voie în repo.
export function cuvintePrivate(base = root) {
  const { are, cuvinte } = listaPrivata(base);
  return are ? cuvinte : null;
}

// Numele, cum se scrie el când vorbești despre cineva: Maria, Mariei; Casa, Casei; Ionuț, Ionuțului.
const forme = (parte) =>
  parte.length < 3
    ? [parte]
    : parte.endsWith("a")
      ? [parte, `${parte.slice(0, -1)}ei`]
      : [parte, `${parte}ul`, `${parte}ului`];

// Numele întreg, în orice ordine și la orice caz; lipit, ca într-un site sau într-un cont (@casaverde); iar un nume de
// familie care nu poate fi altceva (…escu, …eanu, …oiu), și singur.
function apare(cuvinte, nume) {
  const parti = simplu(nume).split(" ").filter(Boolean);
  const lipit = parti.join("");
  const singur =
    parti.length > 1 ? parti.filter((p) => p.length > 5 && /(?:escu|eanu|oiu)$/.test(p)) : [];
  return cuvinte.some((cuvant, i) => {
    if (singur.includes(cuvant)) return true;
    if (parti.length > 1 && lipit.length > 5 && cuvant.includes(lipit)) return true;
    const ramase = [...parti];
    return (
      i + parti.length <= cuvinte.length &&
      cuvinte.slice(i, i + parti.length).every((acum) => {
        const loc = ramase.findIndex((parte) => forme(parte).includes(acum));
        return loc >= 0 && ramase.splice(loc, 1).length > 0;
      })
    );
  });
}

export function cautaPrivat(text, private_ = []) {
  const found = [];
  for (const { ce, cum, nu } of INTERZISE) {
    const hit = [...text.matchAll(cum)].find(
      (item) => !nu?.(item[0], text.slice(Math.max(0, item.index - 16), item.index)),
    );
    if (hit) found.push(`${ce}: ${hit[0].trim()}`);
  }
  if (private_?.length) {
    const cuvinte = simplu(text).split(" ");
    for (const nume of private_)
      if (apare(cuvinte, nume)) found.push(`un nume din lista ta privată: ${nume}`);
  }
  return [...new Set(found)];
}

// Aici sunt exemple de chei și căi, ca să le poată căuta; numele din lista ta se caută și în ele.
const CU_EXEMPLE = /^unelte\/(privat\.mjs|teste\/)|^\.grok\/|^AGENTS\.md$/;
// Ce e ascuns într-un text dintr-un fișier. Notele de cercetare pot trimite la documentul public al unui studiu.
export const ascunsIn = (fisier, text, private_) =>
  cautaPrivat(text, private_).filter((ce) =>
    CU_EXEMPLE.test(fisier)
      ? ce.startsWith("un nume din lista ta")
      : !(ce.startsWith(LINK_DOCUMENT) && fisier.startsWith("reclame/cercetare/")),
  );

export const CUM_LISTA =
  "scrie în invatat/.privat, câte unul pe rând, numele omului tău, al firmei și al clienților de care ați vorbit; dacă nu știi niciunul, întreabă-l. Dacă nu vrea să pună niciunul, scrie doar un rând cu #";
export const FARA_LISTA = `nu știu ce nume nu au voie în repo; ${CUM_LISTA}`;
