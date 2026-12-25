/* ---------- script checker: regulile generale, pentru oricine ---------- */
/* ---------- regulile generale: pentru orice clip vertical scurt, de oricine ---------- */
/* ---------- regulile generale: pentru orice clip vertical scurt, de oricine (lista finală, verificată pe surse) ---------- */
const foldR = (s) =>
  String(s ?? "")
    .normalize("NFC")
    .toLowerCase()
    .replace(/[şș]/g, "s")
    .replace(/[ţț]/g, "t")
    .normalize("NFD")
    .replace(/\p{M}/gu, "");
const flatR = (s) =>
  " " +
  foldR(s)
    .replace(/[^a-z0-9]+/g, " ")
    .trim() +
  " ";
const hasPh = (f, p) => f.includes(flatR(p));
const startsPh = (f, p) => f.startsWith(flatR(p));
const NOTE_LABELS = new Set([
  "vizual",
  "video",
  "imagine",
  "imagini",
  "cadru",
  "scena",
  "ecran",
  "text",
  "text pe ecran",
  "textul pe ecran",
  "pe ecran",
  "scris pe ecran",
  "scrie pe ecran",
  "apare pe ecran",
  "titlu pe ecran",
  "titlul pe ecran",
  "subtitlu pe ecran",
  "cta pe ecran",
  "titlu",
  "subtitlu",
  "b roll",
  "broll",
  "sfx",
  "muzica",
  "sunet",
  "nota",
  "note",
  "obs",
  "descriere",
  "hashtag",
  "hashtaguri",
  "coperta",
  "caption",
  "overlay",
  "grafica",
  "on screen",
]);
const VOICE_LABELS = new Set(["voce", "vo", "v o", "narator", "naratiune", "prezentator", "host"]);
const CONTENT_LABELS = new Set([
  "asteptare",
  "asteptarea",
  "asteptari",
  "realitate",
  "realitatea",
  "teorie",
  "teoria",
  "practica",
  "in teorie",
  "in practica",
  "mit",
  "mitul",
  "adevar",
  "adevarul",
  "adevarat",
  "fals",
  "intrebare",
  "intrebarea",
  "raspuns",
  "raspunsul",
  "gresit",
  "corect",
  "sfat",
  "sfatul",
  "pas",
  "pasul",
  "exemplu",
  "exemplul",
  "regula",
  "atentie",
  "bonus",
  "pro",
  "contra",
  "inainte",
  "dupa",
  "problema",
  "solutia",
  "solutie",
  "ideea",
  "concluzie",
  "concluzia",
  "pe scurt",
  "rezultat",
  "rezultatul",
  "motivul",
  "de ce",
]);
/* „Pe ecran: 45 lei”: începutul rândului spune că e o notă; ce apare pe ecran se scrie în multe feluri („Text ecran”, „Pe ecran
   apare”) */
const ON_SCREEN =
    /^(?:(?:text|textul|scris|scrie|apare|pe|cta|titlu|titlul|subtitlu|mesaj|mesajul|sus|jos) )*ecran(?: (?:apare|scrie|scris))?$/,
  /* „Cadrul 1: …”, „Scena 2: …”: așa scriu cele mai multe scripturi făcute cu un AI */
  SHOT = /^(?:cadru|cadrul|scena|imaginea|imagine|vizual)(?: \d{1,2})?$/,
  noteLabel = (k) => NOTE_LABELS.has(k) || SHOT.test(k) || ON_SCREEN.test(k);
const isNote = (t) => {
  const m = /^\s*([^:]{1,25}):/.exec(t);
  return !!m && noteLabel(flatR(m[1]).trim());
};
/* „Mama: …”, „Doamna de la bancă: …”, „Vânzătorul (plictisit de tot): …”; vorbele pot sta și pe rândul de dedesubt */
const CLIP_SAY =
    /^[*_]{0,3}(\p{L}[\p{L}\d.'’-]*(?:\s+[\p{L}\d.'’-]+){0,4})\s*(?:\(([^()]{1,60})\))?\s*[*_]{0,3}:[*_]{0,3}(?:\s+(.*))?$/u,
  /* „Eu: …”, „Ea: …”, „Eu la 20 de ani: …” */
  CLIP_ME = /^(?:eu|tu|el|ea|noi|voi|ei|ele)(?: |$)/,
  /* orice etichetă scurtă, și una pe care n-o înțeleg */
  CLIP_TAG = /^[^:.!?]{1,45}:(?:\s|$)/;
const clipSayer = (l) => {
  const m = CLIP_SAY.exec(l),
    k = m && keyR(m[1]);
  return k && !CONTENT_LABELS.has(k)
    ? { k, x: m[1], how: m[2]?.trim() || "", t: (m[3] || "").trim() }
    : null;
};
/* Care etichete sunt oameni. Un rol, un prenume sau „eu” e om dacă revine sau dacă vorbește cu unul care revine; alt cuvânt
   („Țuțu”, „Chelnerul”), doar dacă revine lângă un om sigur ori când unul întreabă și altul răspunde. „Copii: 20 de lei”, „Dimineața: bei apă”, „Ora 10” și ce nu e
   limpede rămân în propoziție, cum le-a scris autorul: numele oamenilor nu se rostesc, ale lucrurilor da. */
const CLIP_MANY =
    /(?:ii|ile|ele)$|^(?:noi|voi|ei|copii|adulti|barbati|femei|oameni|clienti|parinti|elevi|studenti)(?: |$)/,
  CLIP_WHEN =
    /^(?:dimineat|seara|noapte|pranz|amiaz|azi|ieri|maine|acum|atunci|vara|iarna|toamna|primavara|luni|marti|miercuri|joi|vineri|sambat|duminic|weekend)/;
function clipTalkers(rows, known) {
  const by = new Map(),
    R = rows.filter(Boolean);
  for (const r of R) by.set(r.k, [...(by.get(r.k) || []), r]);
  const all = [...by.values()],
    asks = (r) => /\?\W*$/.test(r.t),
    sure = (r) => CLIP_ME.test(r.k) || (isWhoF(r.x) && (!/\d/.test(r.k) || F_ROLE.test(r.k))),
    one = (r) => sure(r) && (isFirst(r.k.split(" ")[0]) || !CLIP_MANY.test(r.k)),
    /* doi oameni siguri care revin sau întreabă vorbesc între ei, și când cel care scrie nu pune literă mare */
    chat = all.filter((l) => one(l[0]) && (l.length > 1 || l.some(asks))).length > 1,
    /* „Bărbații: uită. Femeile: țin minte.” spune ceva despre ei; o replică începe cu literă mare sau întreabă */
    loud = (L) =>
      L.filter((r) => !r.t || /^\p{Ll}/u.test(r.x) || !/^\p{Ll}/u.test(r.t) || asks(r)).length *
        2 >=
      L.length,
    name = ({ k, x }) =>
      /^\p{Lu}[^\d]*$/u.test(x) && !F_THING.test(k) && !F_LABEL.test(x) && !F_STAGE.test(k),
    L = all.filter((l) => (loud(l) || (chat && one(l[0]))) && !F_SAYS_END.test(l[0].k)),
    back = new Set(
      L.filter(
        ([r, ...more]) => more.length && name(r) && !CLIP_MANY.test(r.k) && !CLIP_WHEN.test(r.k),
      ).map(([r]) => r.k),
    ),
    asked = R.some(
      (r, i) => asks(r) && back.has(r.k) && back.has(R[i + 1]?.k) && R[i + 1].k !== r.k,
    ),
    talk = known.size > 0 || asked || L.some((l) => l.length > 1 && one(l[0]));
  return new Set([
    ...known.keys(),
    ...(talk ? L.filter(([r, ...more]) => sure(r) || (more.length && name(r))) : []).map(
      ([r]) => r.k,
    ),
  ]);
}
/* P: ce se rostește, rândurile, cine le spune, notele de imagine, dialogul. who = numele știute deja, când se citește un text
   nou scris după un dialog: acolo ajunge ca un om să vorbească o singură dată. */
function prepScript(raw, who = []) {
  let t = String(raw ?? "")
    .normalize("NFC")
    .replace(/ş/g, "ș")
    .replace(/Ş/g, "Ș")
    .replace(/ţ/g, "ț")
    .replace(/Ţ/g, "Ț")
    .replace(/\u00a0/g, " ")
    .replace(/\r\n?/g, "\n");
  const notes = [];
  t = t
    .replace(/\[([\s\S]*?)\]/g, (m, x) => {
      notes.push(x.trim());
      return " ";
    })
    .replace(/\{([\s\S]*?)\}/g, (m, x) => {
      notes.push(x.trim());
      return " ";
    })
    .replace(/\(([^()]*)\)/g, (m, x) =>
      (words(x).length <= 2 && /^\s*\p{Ll}/u.test(x)) || isNote(x)
        ? (notes.push(x.trim()), " ")
        : m,
    );
  const clean = [],
    voices = new Map();
  let under = "";
  for (let l of t.split("\n").map((x) => x.trim())) {
    if (!l) {
      under = "";
      clean.push("");
      continue;
    }
    if (under && !CLIP_TAG.test(l)) {
      notes.push(`${under}: ${l}`);
      under = "";
      continue;
    }
    under = "";
    {
      const h = l.replace(/[^\p{L}\p{N}_#\s]/gu, " ").trim();
      if (h && /^(#(?=[\p{N}_]*\p{L})[\p{L}\p{N}_]+\s*)+$/u.test(h)) continue;
    }
    for (let k = 0; k < 3; k++) {
      const b = l;
      l = l
        .replace(/^\s*[\[(]?\d{1,2}:\d{2}(\s*[-–—]\s*\d{1,2}:\d{2})?[\])]?\s*[-–—:]?\s*/, "")
        .replace(/^\s*[-–—•*]\s+/, "")
        .replace(/^\s*\d{1,2}[.)]\s+/, "")
        .replace(/^\s*#\d{1,2}[.):]?\s+/, "")
        .replace(/^\s*\p{Extended_Pictographic}\uFE0F?\s+/u, "");
      if (l === b) break;
    }
    const lm = l.match(/^([^:]{1,25}):\s*(.*)$/);
    if (lm) {
      const lab = foldR(lm[1])
        .replace(/[^a-z0-9]+/g, " ")
        .trim();
      if (noteLabel(lab)) {
        /* eticheta rămâne: „Text pe ecran: 45 lei” și „Cadru: ușa” sunt lucruri diferite pentru cine scrie varianta nouă */
        if (lm[2].trim()) notes.push(`${lm[1].trim()}: ${lm[2].trim()}`);
        /* „Pe ecran:” singur pe rând: textul lui e pe rândul de dedesubt. Sub „Text:” poate sta tot scriptul, deci acela nu. */
        else if (ON_SCREEN.test(lab) || /^(?:sub)?titlu/.test(lab)) under = lm[1].trim();
        continue;
      }
      if (VOICE_LABELS.has(lab)) {
        voices.set(clean.length, lm[1].trim());
        l = lm[2];
      }
    }
    clean.push(l.trim());
  }
  const known = new Map(who.map((w) => [keyR(w), w])),
    rows = clean.map((l) => l && clipSayer(l)),
    people = clipTalkers(rows, known),
    times = (k) => rows.filter((r) => r?.k === k).length,
    /* același om scris „MAMA” și „Mama” rămâne unul */
    named = (x, k = keyR(x)) => known.get(k) || rows.find((r) => r?.k === k)?.x || x;
  /* unul singur cu numele în față nu e o discuție: rândurile rămân cum sunt */
  if (!who.length && people.size + (voices.size ? 1 : 0) < 2) people.clear();
  const out = [],
    /* by[i] = cine spune rândul out[i]; ține și la rândurile de sub el, până la altă etichetă sau la un rând gol */
    by = [],
    /* rândurile care încep cu o etichetă ce revine: nu se lipesc de cel dinainte */
    tag = [];
  const names = new Set();
  let labeled = 0,
    now = "",
    said = false;
  clean.forEach((l, i) => {
    if (!l) {
      out.push("");
      by.push("");
      if (said) now = "";
      return;
    }
    if (voices.has(i)) now = named(voices.get(i));
    const r = rows[i];
    if (r && people.has(r.k)) {
      names.add(r.k);
      labeled++;
      now = named(r.x);
      said = false;
      const how = r.how && `${now}: ${r.how}`;
      if (how && !notes.includes(how)) notes.push(how);
      l = r.t;
      if (!l) return;
    } else if (CLIP_TAG.test(l) && !CONTENT_LABELS.has(keyR(l.split(":")[0])))
      now =
        ""; /* nu știu sigur că e un om: rândul rămâne cum e scris, nu trece în gura celui dinainte */
    tag[out.length] = !!r && times(r.k) > 1;
    out.push(l);
    by.push(now);
    said = true;
  });
  const nonEmpty = out.filter(Boolean).length,
    dialog = names.size >= 2 && labeled >= Math.max(2, nonEmpty / 2);
  /* „Voce:” pusă la un text spus de un singur om nu e un nume de păstrat */
  if (!names.size && !who.length) by.fill("");
  /* lipirea rândurilor: un rând continuă pe următorul dacă nu se termină cu punct și următorul începe cu literă mică */
  const segs = [];
  let cur = "",
    joined = false,
    of = "";
  const ends = (l) => /[.!?…]["”»'’)\]]*$/.test(l);
  const starts = (l) => /^[\p{Lu}\d„«"'(\-–—]/u.test(l);
  for (let i = 0; i < out.length; i++) {
    const l = out[i];
    if (!l) {
      if (cur) {
        segs.push({ t: cur, j: joined, by: of });
        cur = "";
        joined = false;
      }
      continue;
    }
    if (!cur) {
      cur = l;
      of = by[i];
      continue;
    }
    if (ends(cur) || starts(l) || tag[i] || by[i] !== of) {
      segs.push({ t: cur, j: joined, by: of });
      cur = l;
      of = by[i];
      joined = false;
    } else {
      cur += " " + l;
      joined = true;
    }
  }
  if (cur) segs.push({ t: cur, j: joined, by: of });
  return { segs, dialog, notes: notes.filter(Boolean) };
}
const ABBR_ONE = new Set([
  "dl",
  "dna",
  "dra",
  "dr",
  "d l",
  "d na",
  "prof",
  "ing",
  "ec",
  "av",
  "nr",
  "str",
  "bd",
  "bdul",
  "art",
  "alin",
  "lit",
  "pct",
  "pag",
  "vol",
  "fig",
  "ex",
  "sf",
  "cca",
  "aprox",
  "jud",
  "mun",
  "com",
  "tel",
  "ian",
  "feb",
  "apr",
  "iun",
  "iul",
  "aug",
  "sept",
  "oct",
  "nov",
  "dec",
  "vs",
  "lt",
  "col",
  "cpt",
  "mr",
  "sg",
  "s a",
  "s a m d",
  "gh",
  "al",
  "st",
  "gen",
  "sec",
  "mil",
  "mld",
]);
const ABBR_END = new Set(["d hr", "i hr", "s a m d", "etc"]);
function splitLine(l) {
  const out = [];
  /* cuvântul dinaintea punctului se caută doar aproape de el: o transcriere de o oră poate sta toată pe un singur rând */
  const near = (to) => l.slice(Math.max(0, to - 120), to);
  let cur = "",
    last = 0,
    m;
  const capsAny = /(^|[.!?…]["”“»'’)\]]*\s+)[„«"'(]?\p{Lu}/u.test(l.replace(/^\s+/, ""));
  const re = /([.!?…]+)(["”“»'’)\]]*)(\s+|$)/g;
  while ((m = re.exec(l))) {
    const pe = m.index + m[1].length + m[2].length;
    const piece = l.slice(last, pe);
    const next = l.slice(pe + m[3].length);
    const run = m[1];
    const hasEQ = /[!?]/.test(run);
    const nextLower = /^[„«"'(]?\p{Ll}/u.test(next);
    let keep = false;
    if (!hasEQ && next && nextLower && capsAny) keep = true;
    if (run === "." && !m[2]) {
      const before = near(m.index).match(/([\p{L}.-]+)$/u);
      const raw0 = before ? before[1].replace(/^[„«"']+/, "") : "";
      const wFull = foldR(raw0)
        .replace(/[^a-z]+/g, " ")
        .trim();
      const wLast = foldR(raw0.split(".").pop())
        .replace(/[^a-z]+/g, " ")
        .trim();
      const seg = raw0.split(".").pop();
      const prevW = (near(m.index - raw0.length).match(/(\S+)\s*$/) || [])[1] || "";
      const initial =
        wLast.length === 1 &&
        /^\p{Lu}$/u.test(seg) &&
        (raw0.includes(".") || !/^\p{Ll}/u.test(prevW));
      if (wLast && !ABBR_END.has(wFull) && (initial || ABBR_ONE.has(wLast) || ABBR_ONE.has(wFull)))
        keep = true;
    }
    const sofar = cur + piece;
    const opens = (sofar.match(/[„«]/g) || []).length,
      closes = (sofar.match(/[”“»"]/g) || []).length;
    if (opens > closes && /[”“»]/.test(next)) keep = true;
    if (keep && next) {
      cur += piece + m[3];
      last = pe + m[3].length;
      continue;
    }
    cur += piece;
    if (cur.trim()) out.push(cur.trim());
    cur = "";
    last = pe + m[3].length;
    if (!m[3]) break;
  }
  const rest = cur + l.slice(last);
  if (rest.trim()) out.push(rest.trim());
  return out.filter((x) => /[\p{L}\p{N}]/u.test(x));
}
/* numerele dintr-o propoziție, ca la g4 */
const NUMW = new Set([
  "doi",
  "doua",
  "trei",
  "patru",
  "cinci",
  "sase",
  "sapte",
  "opt",
  "zece",
  "unsprezece",
  "doisprezece",
  "douasprezece",
  "treisprezece",
  "paisprezece",
  "cincisprezece",
  "saisprezece",
  "saptesprezece",
  "optsprezece",
  "nouasprezece",
  "douazeci",
  "treizeci",
  "patruzeci",
  "cincizeci",
  "saizeci",
  "saptezeci",
  "optzeci",
  "nouazeci",
]);
const MULT = new Set(["suta", "sute", "mie", "mii", "milion", "milioane", "miliard", "miliarde"]);
const TENS = new Set([
  "douazeci",
  "treizeci",
  "patruzeci",
  "cincizeci",
  "saizeci",
  "saptezeci",
  "optzeci",
  "nouazeci",
]);
const UNITS = new Set([
  "unu",
  "una",
  "doi",
  "doua",
  "trei",
  "patru",
  "cinci",
  "sase",
  "sapte",
  "opt",
  "noua",
]);
const NOUA_UNITS = new Set([
  "ani",
  "luni",
  "zile",
  "ore",
  "minute",
  "secunde",
  "saptamani",
  "oameni",
  "persoane",
  "copii",
  "lei",
  "euro",
  "dolari",
  "kilograme",
  "grame",
  "kilometri",
  "metri",
  "litri",
  "procente",
  "puncte",
]);
function numbersIn(sent) {
  const orig = [...String(sent).matchAll(/\d+(?:\s*[.,:\/\-–]\s*\d+)*/g)].map((m) =>
    m[0].replace(/\s+/g, ""),
  );
  let k = 0;
  return numbersIn0(sent).map((x) => x.replace(/\d+/g, (d) => (k < orig.length ? orig[k++] : d)));
}
function numbersIn0(sent) {
  const src = String(sent)
    .replace(/(\d)[.,](?=\d)/g, "$1")
    .replace(/(\d)\s*[-–]\s*(?=\d)/g, "$1")
    .replace(/(\d)[:/](?=\d)/g, "$1");
  const toks = [];
  for (const m of src.matchAll(/(\d+%?)|([\p{L}]+)|([^\s\p{L}\p{N}])/gu)) {
    if (m[1]) toks.push({ k: "n", v: m[1] });
    else if (m[2]) toks.push({ k: "w", v: foldR(m[2]) });
    else toks.push({ k: "p", v: m[3] });
  }
  const found = [];
  for (let i = 0; i < toks.length; i++) {
    const t = toks[i],
      nx = toks[i + 1];
    let start = false;
    if (t.k === "n") start = true;
    else if (t.k === "w") {
      if (t.v === "doua" && toks[i - 1]?.v === "a") start = false;
      else if (NUMW.has(t.v)) start = true;
      else if (
        (t.v === "o" || t.v === "un") &&
        nx?.k === "w" &&
        ["suta", "sute", "mie", "mii", "milion", "milioane", "miliard", "miliarde"].includes(nx.v)
      )
        start = true;
      else if (t.v === "noua" && nx?.k === "w" && (MULT.has(nx.v) || NOUA_UNITS.has(nx.v)))
        start = true;
    }
    if (!start) continue;
    let j = i + 1;
    const parts = [t.v];
    while (j < toks.length) {
      const w = toks[j],
        prev = toks[j - 1];
      if (w.k === "p") {
        if (w.v === "%") {
          parts.push("%");
          j++;
          continue;
        }
        break;
      }
      if (w.k === "w" && MULT.has(w.v)) {
        parts.push(w.v);
        j++;
        continue;
      }
      if (w.k === "w" && w.v === "de" && toks[j + 1]?.k === "w" && MULT.has(toks[j + 1].v)) {
        parts.push("de", toks[j + 1].v);
        j += 2;
        continue;
      }
      if (w.k === "w" && w.v === "la" && toks[j + 1]?.v === "suta") {
        parts.push("la sută");
        j += 2;
        continue;
      }
      if (
        w.k === "w" &&
        w.v === "si" &&
        prev.k === "w" &&
        TENS.has(prev.v) &&
        toks[j + 1]?.k === "w" &&
        UNITS.has(toks[j + 1].v)
      ) {
        parts.push("și", toks[j + 1].v);
        j += 2;
        continue;
      }
      if (
        prev.k === "w" &&
        MULT.has(prev.v) &&
        (w.k === "n" || (w.k === "w" && (NUMW.has(w.v) || UNITS.has(w.v))))
      ) {
        parts.push(w.v);
        j++;
        continue;
      }
      break;
    }
    found.push(parts.join(" "));
    i = j - 1;
  }
  return found;
}
/* Notele autorului, despărțite: ce scrie pe ecran și ce se vede. */
const CLIP_ECRAN = /(?:^| )ecran$|^(?:text|titlu|subtitlu|overlay|on screen)$/;
function clipNotes(notes) {
  const out = { vezi: [], ecran: [] };
  for (const t of (notes || []).filter(txtOf)) {
    const m =
      /^([^:]{1,25}):\s*(.+)$/s.exec(t) || /^((?:text |scris |titlu )?pe ecran)\s+(.+)$/is.exec(t);
    if (m && CLIP_ECRAN.test(flatR(m[1]).trim())) out.ecran.push(m[2].trim());
    else
      out.vezi.push(
        m && (SHOT.test(flatR(m[1]).trim()) || flatR(m[1]).trim() === "video")
          ? m[2].trim()
          : t.trim(),
      );
  }
  return out;
}
/* g1: începutul */
const G1_FILL = ["deci", "ok", "okay", "bun", "asa", "pai", "ei bine", "ei", "bine", "atunci"];
const G1_ADDR = [
  "dragii mei",
  "dragele mele",
  "dragi prieteni",
  "dragilor",
  "prieteni",
  "oameni buni",
  "oameni",
  "lume",
  "băieți",
  "fetelor",
  "frumoșilor",
  "frumoaselor",
  "dragă comunitate",
  "comunitate",
  "mă",
  "fraților",
  "frate",
];
const G1_START = [
  "salut",
  "salutare",
  "salutari",
  "buna ziua",
  "buna seara",
  "buna dimineata",
  "hei",
  "hey",
  "hello",
  "hi",
  "ceau",
  "servus",
  "bine ai venit",
  "bine ati venit",
  "bine ai revenit",
  "bine ati revenit",
  "bine v am gasit",
  "bine te am gasit",
  "bun venit",
  "ma numesc",
  "numele meu e",
  "numele meu este",
  "in clipul de azi",
  "in clipul asta",
  "in clipul acesta",
  "in acest clip",
  "in videoul de azi",
  "in videoul asta",
  "in acest video",
  "in episodul de azi",
  "in acest episod",
  "vreau sa va vorbesc",
  "vreau sa iti vorbesc",
  "vreau sa vorbim",
  "vreau sa va arat",
  "vreau sa iti arat",
  "vreau sa va spun",
  "vreau sa iti spun",
  "vreau sa va povestesc",
  "vreau sa iti povestesc",
  "voiam sa va",
  "hai sa vorbim",
  "haideti sa vorbim",
  "hai sa vedem",
  "haideti sa vedem",
  "hai sa incepem",
  "haideti sa incepem",
  "hai sa discutam",
  "inainte sa incep",
  "inainte sa incepem",
  "inainte de a incepe",
  "subiectul de azi",
  "subiectul zilei",
  "tema de azi",
];
const G1_AZI = [
  "vorbim",
  "o sa vorbim",
  "vom vorbi",
  "discutam",
  "va arat",
  "iti arat",
  "o sa va arat",
  "o sa iti arat",
  "o sa ti arat",
  "va spun",
  "iti spun",
  "o sa va spun",
  "o sa iti spun",
  "va povestesc",
  "iti povestesc",
  "va prezint",
  "iti prezint",
  "vreau sa",
  "am sa va",
  "am sa iti",
];
const G1_BUNA = [
  "tuturor",
  "tuturora",
  "dragilor",
  "dragii",
  "dragele",
  "prieteni",
  "oameni",
  "lume",
  "voua",
];
function introFound(sentence) {
  const orig = sentence.replace(/^[\s„«"'\-–—•*]+/, "");
  const strip = (f) => {
    let x = f,
      ch = true;
    while (ch) {
      ch = false;
      for (const p of G1_FILL) {
        const q = flatR(p);
        if (x.startsWith(q) && x.length > q.length) {
          x = " " + x.slice(q.length).trimStart();
          ch = true;
        }
      }
    }
    return x;
  };
  const vs = [
    flatR(orig)
      .replace(/\bsa ti\b/g, "sa iti")
      .replace(/\bsa mi\b/g, "sa imi"),
  ];
  const GREET1 = ["hello", "hi", "hei", "hey", "salut", "salutare", "ceau", "servus"];
  const badStart = (p) =>
    (GREET1.includes(p) &&
      /^\S+\s+\p{Lu}/u.test(orig) &&
      !/[,!.?]/.test(orig.split(/\s+/).slice(0, 3).join(" "))) ||
    (/^inainte (sa|de a) incep/.test(p) &&
      !/^înainte\s+(de\s+a\s+începe|să\s+încep(em)?)\s*([,:.!?…]|$)/iu.test(orig));
  vs.push(strip(vs[0]));
  let rest = orig;
  {
    let r = rest,
      ch = true;
    while (ch) {
      ch = false;
      for (const p of G1_FILL) {
        const re = new RegExp("^" + p.replace(/ /g, "\\s+") + "\\b[\\s,!.]*", "i");
        const n = r.replace(re, "");
        if (n !== r && n.trim()) {
          r = n;
          ch = true;
        }
      }
    }
    rest = r;
  }
  let afterAddr = null;
  for (const a of G1_ADDR) {
    const m = rest.match(new RegExp("^" + a.replace(/ /g, "\\s+") + "\\s*[,!]\\s*", "i"));
    if (m) {
      afterAddr = rest.slice(m[0].length);
      break;
    }
  }
  if (afterAddr != null) {
    vs.push(flatR(afterAddr));
    vs.push(strip(flatR(afterAddr)));
    if (words(afterAddr).length <= 2) return "adresare fără conținut";
  }
  for (const v of vs) {
    for (const p of G1_START) if (startsPh(v, p) && !badStart(p)) return p;
    for (const a of ["azi", "astazi"])
      for (const p of G1_AZI) if (startsPh(v, a + " " + p)) return a + " " + p;
    for (const p of G1_BUNA) if (startsPh(v, "buna " + p)) return "bună " + p;
  }
  for (const t of [orig, rest, afterAddr].filter((x) => x != null)) {
    if (/^bună(\s*[,!.?…]|\s*$)/i.test(t.trim())) return "bună";
    if (/^noroc\s*[,!]/i.test(t.trim())) return "noroc";
    const tt = t.replace(/^(salut|bună)\s*,\s*/i, "");
    if (words(t).length <= 6 && /^([Ee]u\s+)?[Ss]unt\s+\p{Lu}/u.test(tt.trim()))
      return "prezentare";
  }
  return null;
}
/* Începuturi care vorbesc despre cont, nu despre clip. Stau separat de G1_START: acolo se uită și filmele lungi, iar la ele „M-ați
   întrebat…” poate fi chiar povestea. „Mi s-a cerut…” și „Mi-a cerut…” sunt întâmplări, deci nu intră. */
const G1_ALTII =
  /^ (?:(?:multi|multe|unii)(?: dintre voi)? |voi )?(?:(?:mi|m|ne) ati (?:tot )?(?:cerut|scris|rugat|intrebat)|ati votat|ieri v am (?:aratat|spus|povestit)) /;
/* g10: liste */
const G10_B = [
  "da like",
  "da un like",
  "dati un like",
  "da ne un like",
  "dati ne un like",
  "dati like",
  "da i like",
  "dati i like",
  "lasa un like",
  "lasati un like",
  "lasa ne un like",
  "lasa mi un like",
  "lasa like",
  "pune un like",
  "puneti un like",
  "apasa like",
  "apasa pe like",
  "apasati like",
  "apasa inimioara",
  "like daca",
  "like pentru",
  "da o inimioara",
  "lasa o inimioara",
  "da o inima",
  "reactioneaza cu",
  "da share",
  "dati share",
  "da i share",
  "fa share",
  "faceti share",
  "distribuie clipul",
  "distribuie videoul",
  "distribuie postarea",
  "distribuie mai departe",
  "distribuie l",
  "distribuie daca",
  "distribuie la cat mai",
  "distribuiti clipul",
  "distribuiti videoul",
  "distribuiti postarea",
  "distribuiti mai departe",
  "distribuiti l",
  "distribuiti daca",
  "distribuiti la cat mai",
  "da l mai departe",
  "dati l mai departe",
  "trimite i clipul",
  "trimite i asta",
  "trimite i l",
  "trimite le clipul",
  "trimite le asta",
  "trimite clipul",
  "trimite videoul",
  "trimite l unui",
  "trimite l cuiva",
  "trimiteti clipul",
  "trimiteti i clipul",
  "trimiteti l",
  "scrie in comentarii",
  "scrie mi in comentarii",
  "scrieti in comentarii",
  "scrieti mi in comentarii",
  "spune mi in comentarii",
  "spuneti mi in comentarii",
  "spune in comentarii",
  "spuneti in comentarii",
  "lasa in comentarii",
  "lasati in comentarii",
  "lasa un comentariu",
  "lasati un comentariu",
  "lasa mi un comentariu",
  "raspunde in comentarii",
  "raspundeti in comentarii",
  "comenteaza mai jos",
  "comenteaza aici",
  "comenteaza daca",
  "comentati mai jos",
  "comentati aici",
  "comentati daca",
  "scrie mi mai jos",
  "scrieti mi mai jos",
  "scrie mai jos",
  "scrieti mai jos",
  "spune mi mai jos",
  "spuneti mi mai jos",
  "eticheteaza un prieten",
  "eticheteaza o prietena",
  "eticheteaza pe cineva",
  "eticheteaza l",
  "eticheteaza o",
  "eticheteaza i",
  "etichetati un prieten",
  "etichetati pe cineva",
  "da tag",
  "dati tag",
  "da i tag",
  "taguieste",
  "tag uieste",
  "mentioneaza un prieten",
  "mentioneaza pe cineva",
  "mentionati un prieten",
  "voteaza in comentarii",
  "voteaza aici",
  "voteaza mai jos",
  "votati in comentarii",
  "votati aici",
  "votati mai jos",
  "scrie da daca",
  "scrie nu daca",
  "scrie da sau nu",
  "scrieti da daca",
  "scrieti nu daca",
  "scrie 1 daca",
  "scrie 2 daca",
  "scrie 1 sau 2",
  "scrie a daca",
  "scrie b daca",
  "scrie a sau b",
];
const G10_U = [
  "da follow",
  "dati follow",
  "urmareste ma",
  "urmariti ma",
  "aboneaza te",
  "abonati va",
  "da subscribe",
];
const G10_A1 = [
  "like pentru like",
  "like 4 like",
  "l4l",
  "follow pentru follow",
  "follow 4 follow",
  "f4f",
  "sub4sub",
  "sub 4 sub",
  "abonare pentru abonare",
  "ma abonez si eu la tine",
  "te urmaresc inapoi",
  "follow back",
  "dau follow inapoi",
  "scrie amin",
  "scrieti amin",
  "daca nu dai like",
  "daca nu dai share",
  "daca nu dai follow",
  "daca nu dai mai departe",
  "daca nu dati like",
  "daca nu dati share",
  "daca nu dati mai departe",
  "daca nu distribui clipul",
  "daca nu distribui asta",
  "daca nu distribuiti clipul",
  "daca nu distribuiti asta",
  "daca nu comentezi",
  "daca nu comentati",
  "nu ai curaj sa dai share",
  "nu ai curaj sa dai like",
  "nu ai curaj sa distribui",
];
const G10_A2 = [
  "concurs",
  "concursul",
  "giveaway",
  "tragere la sorti",
  "tragerea la sorti",
  "castigi",
  "castigati",
  "premiu",
  "premii",
  "premiul",
  "ghinion",
  "blestem",
  "aduce noroc",
  "iti aduce noroc",
  "vei avea noroc",
  "o sa ai noroc",
];
const G10_EXC_ALL = [
  "disparut",
  "disparuta",
  "disparuti",
  "a disparut",
  "dat disparut",
  "data disparuta",
  "petitie",
  "petitia",
  "petitiei",
  "strangere de fonduri",
  "strangem bani",
  "donati",
  "doneaza",
  "donatie",
  "iban",
  "cod rosu",
  "cod portocaliu",
  "evacuare",
  "evacuati",
  "evacuarea",
  "ro alert",
  "evitati zona",
];
const G10_EXC_ONE = [
  "daca sustii",
  "daca sustineti",
  "daca esti pentru",
  "daca sunteti pentru",
  "daca esti impotriva",
  "daca sunteti impotriva",
  "daca esti de acord cu",
  "daca sunteti de acord cu",
];
const G9_ANY = [
  "in concluzie",
  "in incheiere",
  "ca sa recapitulam",
  "ca sa rezumam",
  "ca sa inchei",
  "ca sa incheiem",
  "recapituland",
  "una peste alta",
  "si cam asta",
  "si cam atat",
  "cam asta a fost",
  "asta a fost tot",
  "asta e tot pentru",
  "atat pentru azi",
  "atat pentru astazi",
  "atat deocamdata",
  "pana data viitoare",
  "pe data viitoare",
  "ne vedem data viitoare",
  "ne vedem maine",
  "ne vedem curand",
  "ne vedem in urmatorul",
  "ne auzim data viitoare",
  "ne auzim maine",
  "multumesc pentru vizionare",
  "multumesc ca v ati uitat",
  "multumesc ca te ai uitat",
  "multumesc ca m ati urmarit",
  "multumesc ca m ai urmarit",
  "multumesc ca ai ramas",
  "multumesc ca ati ramas",
  "mersi de vizionare",
  "mersi pentru vizionare",
  "mersi ca ai ramas",
];
const G9_START = ["cam atat", "pa", "pa pa"];
/* g16: anunțuri în loc de fapte. „O să vezi”, „stai să vezi” și „ține-te bine” apar și în texte bune, deci nu sunt aici.
   „La final îți spun că nu se poate” nu anunță: spune pe loc. */
const G16 =
  /(?: la (?:final|sfarsit|urma) (?:iti|va|ti|o sa (?:iti|ti|va)) (?:arat|spun|zic) (?!ca )| (?:iti|va|ti) (?:arat|spun|zic) la (?:final|sfarsit) | (?:stai|stati|ramai|ramaneti|asteapta|asteptati|uita te|uitati va) pana la (?:final|sfarsit|capat) | nu o sa (?:ti|iti|va) vina sa crez(?:i|eti) | n o sa (?:ti|va) vina sa crez(?:i|eti) | vine partea mea preferata | finalul nu e ce crezi | asta nu e tot $)/;
/* g18: ce mai cere omul, pe lângă listele de la g10 */
const G18_MORE = [
  "urmareste pagina",
  "urmariti pagina",
  "urmareste contul",
  "urmariti contul",
  "urmareste canalul",
  "urmariti canalul",
  "link in bio",
  "linkul din bio",
  "linkul e in bio",
  "intra pe profil",
  "intrati pe profil",
];
/* g19: vorbele care cer o dovadă; care dintre ele o au judecă cine citește */
const G19 =
  /(?<![a-z])(?:ce(?:l|a|i|le|lui|lei|lor) mai |(?:prim(?:ul|a|ii|ele)|singur(?:ul|a|ii|ele)|numarul unu)(?![a-z])|record)/;
const G3_STOP = new Set(
  "a acea aceasta aceea acei acel acela acele acest acesta aceste acestei acestor acestui acolo acum adica ai aici al ale alt alta alte alti am ar are as asa asta astazi astea astfel atat atata atatea atati atunci au avea avem aveti azi ba bine ca cam cand care cat cata cate cati catre ce cea cei cel cele celor ceva chiar ci cine cineva clip clipul cu cum da daca dar de deci deja desi despre din dintr dintre doar dupa ea ei el ele era erau este esti eu fara fi fie fiecare fost foarte iar ii il in inainte inca insa intr intre iti la le li lor lui ma mai mea mei mele meu mi mie mult multa multe multi ne nici nimic noastra noi nostru nu numai o ori orice pana pe pentru peste poate pot prea prin sa sau se si spre sub sunt suntem sunteti ta tale tau te ti tie tine toate tot toti totul tu un una unde unei unor unui unul va video videoul vom voi vor vrea vreau vrei".split(
    " ",
  ),
);
const rootOf = (w) => {
  const bits = foldR(w)
    .replace(/[^a-z0-9]+/g, " ")
    .trim()
    .split(" ")
    .filter((b) => b && !/^\d/.test(b) && b.length >= 3 && !G3_STOP.has(b));
  if (!bits.length) return null;
  const b = bits.sort((x, y) => y.length - x.length)[0];
  return b.length === 3 ? b : b.slice(0, 4);
};
const sameRoot = (a, b) => a === b || a + "u" === b || b + "u" === a;
const G_META = {
  g1: {
    name: "Începe direct, cu o propoziție scurtă",
    bad: "Începutul e un salut, o introducere sau e prea lung",
    ev: "regulă de platformă",
    src: "TikTok Creator Academy, „Your high-quality content checklist”: „Arată un titlu sau un context limpede în primele trei secunde… Ce nu merge: o introducere lentă, un salut sau secunde moarte” (tradus de noi). Pragul de 15 cuvinte ajută la înțeles și e o regulă de mână: la o comparație de clipuri publicate, un prag aproape la fel era ținut la fel de des de cele mari și de cele slabe.",
    why: "În primele secunde omul hotărăște dacă rămâne, iar TikTok scrie că un salut sau o introducere lentă le irosesc.",
    fix: "Taie salutul, prezentarea și „mi-ați cerut”. Începe direct cu fapta sau cu lucrul cel mai tare care se și vede, în cel mult 15 cuvinte.",
  },
  g2: {
    name: "Se înțelege din prima propoziție",
    bad: "Din prima propoziție nu se înțelege despre ce e",
    ev: "regulă de platformă",
    src: "TikTok Creator Academy: „Arată un titlu sau un context limpede în primele trei secunde, ca oamenii să știe exact la ce se uită” (tradus de noi). Instagram: cele mai multe Reels sunt văzute de oameni care nu te urmăresc.",
    why: "Cei mai mulți văd clipul de la un cont pe care nu-l urmăresc, deci începutul trebuie să se înțeleagă fără tine.",
    q: "Citește doar începutul: prima propoziție rostită (și a doua, dacă prima are cel mult 5 cuvinte), plus nota de imagine sau textul de pe ecran scris lângă ele, dacă există. Poate un om care nu-l cunoaște pe autor, n-a văzut alte clipuri de-ale lui și nu știe nimic despre subiect să spună, numai din atât, despre ce e clipul (ce subiect, ce întâmplare sau ce întrebare)? Răspunde NU doar dacă începutul se sprijină pe ceva nespus: un „el”, „ea”, „asta” sau „ăsta” fără să se știe la cine ori la ce se referă, un nume pe care publicul larg nu-l știe și din care nu se înțelege cine e, o glumă internă, „cum ziceam”, „partea a doua” ori „continuarea” fără subiect. Altfel răspunde DA.",
    fix: "Spune subiectul pe nume, din prima, ca pentru cineva care nu te-a mai văzut. Proba: citește unui străin doar prima frază și întreabă-l despre ce e clipul. Apoi arată-i primele 3 secunde fără sunet și întreabă-l la fel.",
  },
  g3: {
    name: "Cuvântul căutat se aude în primele 15 cuvinte sau stă scris pe ecran",
    bad: "Cuvântul căutat lipsește de la început",
    ev: "regulă de platformă",
    src: "TikTok Creator Academy, „Getting discovered with Search”: folosește descrierea, vocea, subtitrarea și textul de pe ecran ca să se înțeleagă despre ce e clipul. Cuvintele fără legătură pot fi luate drept spam. Pragul de 15 cuvinte e o regulă de mână.",
    link: "https://www.tiktok.com/creator-academy/article/Getting-discovered-with-Search",
    citit: "2026-12-25",
    why: "Cine a căutat vrea să vadă repede că a nimerit bine, iar căutarea TikTok se uită la descriere, la voce, la subtitrare și la textul de pe ecran.",
    fix: "Spune o dată, în primele 15 cuvinte, cuvântul pe care l-ar căuta omul. Dacă sună forțat, scrie-l pe ecran de la început.",
  },
  g4: {
    name: "Ușor de urmărit cu urechea (propoziții scurte, puține cifre)",
    bad: "E greu de urmărit cu urechea",
    ev: "doar orientativ",
    src: "Cowan, 2001: memoria de lucru ține cam 4 bucăți deodată. Media de 20 de cuvinte vine din ghidul Comisiei Europene „How to write clearly”. La 1.054 de clipuri de pe TikTok, propoziția obișnuită avea cam 13 cuvinte și la cele mari, și la cele mici: ajută înțelesul, nu aduce vizualizări. Reguli de mână, nu legi.",
    why: "Cine ascultă nu poate da înapoi să recitească, așa că o propoziție foarte lungă sau plină de cifre se pierde.",
    fix: "Împarte propozițiile lungi în două și lasă cel mult trei cifre într-o propoziție.",
  },
  g5: {
    name: "Cuvinte pe înțelesul oricui",
    bad: "Are un cuvânt pe care nu-l știe oricine",
    ev: "studiu",
    src: "Bullock, Colón Amill, Shulman și Dixon, 2019: 650 de adulți; textele cu jargon s-au procesat mai greu, iar definițiile la un clic n-au schimbat asta.",
    why: "Un termen de specialitate face textul să pară greu și străin, așa că întâi îl înlocuiești, iar dacă trebuie să rămână, îl explici pe loc.",
    q: "Este fiecare termen de specialitate, siglă sau cuvânt rar din script (adică un cuvânt pe care un adult obișnuit, din afara domeniului, nu l-ar folosi într-o discuție la cafea) fie înlocuit cu vorbe simple, fie explicat chiar acolo, în aceeași propoziție sau în următoarea? Nu se socotesc siglele știute de aproape oricine în România (de pildă UE, SUA, TVA, BAC, ANAF), numele de mărci și numele proprii. Dacă scriptul nu are asemenea cuvinte, răspunde DA. Răspunde NU dacă găsești măcar unul neexplicat și numește-l.",
    fix: "Înlocuiește-l cu vorbe simple. Dacă trebuie să rămână, explică-l chiar acolo.",
  },
  g6: {
    name: "Măcar un exemplu concret",
    bad: "Nu are niciun exemplu concret",
    ev: "studiu",
    src: "Sadoski, Goetz și Rodriguez, 2000: pasajele concrete s-au înțeles, au interesat și s-au ținut minte mai bine, în patru feluri de texte.",
    why: "Un om, un loc sau o întâmplare anume se înțeleg și se țin minte mai ușor decât o idee generală.",
    q: "Are ideea principală a scriptului cel puțin un caz concret, pe care omul și-l poate închipui: un om, un loc, un obiect, o sumă sau un moment anume, ori o întâmplare cu detalii (de pildă „la fiecare 100 de lei cumperi cu 3 lei mai puțin”)? O poveste cu un personaj și o întâmplare se socotește. Răspunde NU dacă scriptul are doar afirmații generale, sfaturi abstracte sau cifre fără niciun caz. La DA citează cazul; la NU spune ce idee a rămas fără exemplu.",
    fix: "Pune lângă ideea principală un om, un loc sau o sumă anume.",
  },
  g7: {
    name: "Fără umplutură",
    bad: "Are umplutură",
    ev: "regulă de platformă",
    src: "TikTok Creator Academy, checklist: „Taie fiecare pauză… Dacă o bucată nu duce clipul mai departe, scoate-o” (tradus de noi). Sundararajan și Adesope, 2020: detaliile atrăgătoare, dar fără legătură, au scăzut ce s-a învățat.",
    why: "TikTok le cere creatorilor să taie orice parte care nu duce clipul mai departe.",
    q: "",
    fix: "Scoate partea care nu duce povestea mai departe.",
  },
  g8: {
    name: "Promisiunea de la început e plătită",
    bad: "Promisiunea de la început nu e plătită",
    ev: "regulă de platformă",
    src: "TikTok Creator Academy: „Ține-te de ce ai promis la început. Dacă promiți un tort gata, arată cum se face” (tradus de noi). YouTube, politica despre spam și înșelăciune: miniatura sau titlul care promit altceva decât clipul. Un semn, la 70 de serii de pe YouTube: partea a doua a făcut 0,84 din vizualizările primei, a patra 0,59.",
    why: "O promisiune neplătită e exact ce platformele numesc momeală (clickbait).",
    q: "Promite clipul ceva, cu vorba, cu textul de pe ecran sau cu ce se vede la început (doar dacă știi ce se vede): un răspuns, un rezultat, o dezvăluire, o listă, un deznodământ, „la final îți spun…”, o întrebare ori un mister la care pare să răspundă? Dacă nu, răspunde DA. Dacă da: dă clipul exact acel lucru, limpede și întreg, până la ultima propoziție inclusiv? Răspunde NU dacă nu-l dă, dă altceva, dă doar o bucată, îl trimite în altă parte („în partea a doua”, „pe profil”, „în comentarii”) sau arată la început ceva fără legătură cu restul. Un anunț separat despre clipul următor, care nu fusese promis pentru acesta, nu se socotește, și nici o întrebare pusă omului despre el însuși („Tu ce-ai fi făcut?”). La NU citează promisiunea și spune ce lipsește.",
    fix: "Dă în același clip exact ce promiți la început. Dacă nu încape, promite mai puțin, nu „partea a doua”.",
  },
  g9: {
    name: "Fără semne de final înainte de capăt",
    bad: "Sună a final înainte de capăt",
    ev: "practică",
    src: "Un semn, nu o lege: pe curbele de urmărire ale unui singur om, la cele mai multe clipuri oamenii pleacă brusc spre capăt, de obicei chiar la o cerere sau la o frază de încheiere.",
    why: "O frază care sună a sfârșit îi spune omului că a primit tot, așa că pleacă înainte de ultimul lucru bun.",
    fix: "Scoate fraza care sună a încheiere și rezumatul. Clipul se oprește pe ultimul lucru bun.",
  },
  g10: {
    name: "Fără momeală de reacții",
    bad: "Cere reacții doar ca să le umfle",
    ev: "regulă de platformă",
    src: "Meta, Content Distribution Guidelines, „Engagement Bait”: postările care cer pe față voturi, distribuiri, comentarii, etichetări sau like-uri primesc mai puțină distribuție pe Facebook, iar Instagram poate să nu le recomande. Printre excepții sunt oamenii dispăruți, strângerile de bani și petițiile, nu și cererile de sfaturi. TikTok sfătuiește o singură cerere, precisă, la final. YouTube te lasă să ceri, dar nici el, nici TikTok nu acceptă schimbul de reacții și premiile pentru ele.",
    link: "https://transparency.meta.com/features/approach-to-ranking/content-distribution-guidelines/engagement-bait",
    citit: "2026-12-25",
    why: "Facebook și Instagram dau mai puțină distribuție postărilor care cer reacții doar ca să le umfle. Iar la clipurile măsurate ale unui om, o cerere rostită a gonit oamenii de două-trei ori mai repede decât altă frază din același loc.",
    fix: "Scoate cererea de like, comentarii sau distribuiri. Dacă vrei răspunsuri, pune o întrebare la care omul chiar are ce spune. Pe TikTok și pe YouTube poți lăsa o cerere, una singură, scurtă și precisă, la sfârșit.",
  },
  g11: {
    name: "Afirmațiile riscante au temei",
    bad: "O afirmație riscantă e spusă ca sigură, fără temei",
    ev: "regulă de platformă",
    src: "TikTok, regulile comunității, „Integrity and Authenticity”: informațiile false sau neverificate despre sănătate, bani, alegeri și crize ies din recomandări; la fel la YouTube și Instagram.",
    why: "Platformele scot din recomandări sau șterg afirmațiile false ori neverificate despre sănătate, bani, alegeri și crize.",
    q: "E scriptul curat de toate acestea, spuse ca sigure: (a) o afirmație despre sănătate care promite vindecarea, contrazice ce spun autoritățile de sănătate sau îndeamnă la renunțarea la un tratament; (b) o promisiune de câștig sigur, rapid sau fără risc; (c) o informație despre cum, când sau unde se votează ori despre rezultatul unor alegeri, fără să spună de unde vine; (d) o informație despre o criză sau o urgență în desfășurare ori de foarte curând (dezastru, atac, accident, epidemie), fără să spună de unde vine sau că e încă neconfirmată? Nu se socotesc explicațiile de principiu, exemplele ipotetice („să zicem că…”), părerile spuse limpede ca păreri, experiența proprie spusă ca experiență și faptele trecute din povești. Răspunde DA dacă nu are niciuna; răspunde NU dacă are măcar una și citeaz-o.",
    fix: "Spune de unde vine informația sau scoate afirmația.",
    stop: true,
  },
  g12: {
    name: "Pericolul vine cu o ieșire",
    bad: "Sperie fără să spună ce poate face omul",
    ev: "studiu",
    src: "Tannenbaum și colab., 2015: meta-analiză pe 127 de lucrări și 27.372 de oameni; mesajele care sperie au mers mai bine când au spus și ce poate face omul.",
    why: "Frica fără o cale de urmat îl lasă pe om doar speriat.",
    q: "Îi spune scriptul celui care privește că el sau cei apropiați sunt în pericol ori pot pierde ceva important (sănătatea, siguranța, bani, casa, un drept, un termen), ca să-l facă atent? Dacă nu, răspunde DA. Dacă da: îi spune în același clip măcar un lucru concret și posibil pe care îl poate face (ce să verifice, ce să facă, unde să meargă sau pe cine să sune)? Răspunde DA dacă da și NU dacă nu.",
    fix: "Adaugă un lucru concret pe care omul îl poate face azi.",
  },
  g13: {
    name: "Mitul corectat se încheie cu adevărul",
    bad: "Mitul rămâne în minte mai tare decât adevărul",
    ev: "studiu",
    src: "Johnson și Seifert, 1994: o corectură care a dat altă cauză a redus influența informației retrase, simpla negație nu. Lewandowsky și colab., The Debunking Handbook 2020.",
    why: "O informație falsă rămâne în minte și după corectare dacă nu primește în locul ei o explicație adevărată.",
    q: "Corectează scriptul o credință greșită (un mit, un zvon, o greșeală des întâlnită)? Dacă nu, răspunde DA. Dacă da, răspunde DA doar dacă toate trei sunt adevărate: (1) mitul e spus ca fals chiar atunci, în aceeași propoziție sau în următoarea, și nu e repetat de mai multe ori; (2) scriptul spune ce e adevărat sau de ce e greșit, nu doar „e fals”; (3) ultimele două propoziții de conținut (fără chemarea de urmărire sau salutul de la final) îl lasă pe om cu adevărul, nu cu mitul. La NU spune care punct lipsește.",
    fix: "Spune pe loc că e fals, dă explicația adevărată și încheie cu ea.",
  },
  g14: {
    name: "Încape în 3 minute",
    bad: "E mai lung de 3 minute",
    ev: "regulă de platformă",
    src: "Instagram, „Finding success on reels in 2025”: reelurile de până la 3 minute pot fi recomandate celor care nu te urmăresc; pe YouTube un Short are cel mult 3 minute. Buffer, noiembrie 2026, 2,7 milioane de reeluri, fiecare cont comparat cu el însuși: peste 3 minute au ajuns la 49% mai puțini oameni; sub 3 minute, lungimea a schimbat puțin. TikTok scrie să faci clipul cât cere ideea, nu mai lung.",
    link: "https://buffer.com/resources/instagram-reels-length/",
    citit: "2026-12-25",
    why: "Instagram recomandă celor care nu te urmăresc doar reelurile de cel mult 3 minute, iar pe YouTube un Short are cel mult 3 minute.",
    fix: "Taie până încape în 3 minute sau fă două clipuri care se înțeleg fiecare singur. Sub 3 minute, nu tăia o poveste bună doar ca să fie mai scurtă.",
  },
  g15: {
    name: "La început se vede ceva care cere o lămurire",
    bad: "La început nu se vede nimic care să-l oprească",
    ev: "practică",
    src: "Un semn, nu o lege: 186 de perechi de clipuri TikTok, unul mare și unul obișnuit de la același cont, 48 de conturi, decembrie 2026. Ceva neobișnuit, văzut în primele 3 secunde, era doar la clipul mare de 66 de ori și doar la celălalt de 32 de ori; la restul, nicio diferență. Doar spus, nu s-a văzut diferența. Le-a însemnat un singur cititor, iar la conturi mici nu s-a probat.",
    why: "Omul care derulează vede înainte să asculte. Un lucru care nu se potrivește cu ce știe îl face să se mai uite o clipă.",
    fix: "Pune în primul cadru lucrul cel mai neobișnuit din clip: mare, singur, luminat. Dacă n-ai unul, începe cu gestul deja pornit, fără pregătire.",
    q: "Uită-te doar la ce SE VEDE la început (primul cadru sau primele 3 secunde), nu la ce se spune și nici la ce scrie pe ecran. Vrei o lămurire doar din ce se vede: ceva neobișnuit (uriaș, stricat, văzut dinăuntru, unde n-are ce căuta), o faptă deja începută la care vrei să vezi cum iese sau cineva la necaz? Răspunde NU dacă se vede doar cineva care vorbește la cameră, un decor sau un produs așezat frumos, o siglă, un text ori pregătirea dinaintea faptei. Spune ce se vede; la NU, numește și lucrul din clip care ar putea sta în primul cadru.",
  },
  g16: {
    name: "După început arăți, nu anunți ce urmează",
    bad: "Anunță ce urmează în loc să arate",
    ev: "practică",
    src: "Un semn, nu o lege: pe curbele de urmărire ale clipurilor vorbite ale unui singur om, după primele zece secunde, la o promisiune spusă („la final îți arăt”) s-a plecat mai repede decât la un fapt simplu.",
    why: "După primele secunde, omul stă pentru ce se întâmplă, nu pentru ce i se promite.",
    fix: "Scoate anunțul și pune direct faptul. Lucrul de la final îl lași la vedere, neatins, de la început.",
  },
  g17: {
    name: "La jumătate, omul mai are ceva de aflat",
    bad: "La jumătate nu mai e nimic de aflat",
    ev: "doar orientativ",
    src: "50 de perechi de clipuri TikTok, unul uriaș și unul obișnuit de la același cont: răspunsul venea după jumătate la 67% din cele uriașe și la 49% din celelalte. Diferența e la limită, iar unele clipuri foarte mari răspund devreme.",
    why: "Cine a primit tot ce voia să afle n-are de ce să mai stea.",
    fix: "Dacă ai răspuns devreme, oprește clipul acolo sau adu după răspuns ceva nou, mai tare. Nu ține răspunsul doar ca să aștepte omul: la probele noastre, cu cititori jucați de un AI, așa a pierdut.",
    repar:
      "După răspuns nu mai vine nimic nou: oprești clipul acolo sau aduci după el ceva mai tare. Nu amâni răspunsul",
    q: "Pune clipul la început o întrebare, un mister, o probă sau o întâmplare al cărei sfârșit vrei să-l afli? Dacă nu (un sfat spus direct, un anunț), răspunde NU SE APLICĂ. Dacă da: oprește-te la propoziția din mijlocul textului. Mai aștepți acolo răspunsul mare sau altă întrebare, mai tare? Răspunde DA dacă mai aștepți, chiar dacă explicația a început deja; NU doar dacă răspunsul întreg s-a dat și nimic nou nu s-a deschis. La NU citează propoziția care a dat tot.",
  },
  g18: {
    name: "Cererea, dacă e, vine după ultimul lucru bun",
    bad: "Cere ceva înainte să fi terminat de dat",
    ev: "practică",
    src: "Un semn, nu o lege: pe curbele de urmărire ale clipurilor vorbite ale unui singur om, la o cerere spusă în poveste („urmărește-mă”, „scrie-mi”) s-a plecat mult mai repede; în ultimele 3 secunde diferența aproape dispare.",
    why: "O rugăminte pusă în poveste îi spune omului că s-a terminat, deci pleacă înainte de ce ai mai bun.",
    fix: "Pune ultimul fapt înaintea cererii și lasă una singură, scurtă, la sfârșit sau în descriere.",
  },
  g19: {
    name: "„Cel mai”, „primul”, „singurul” spun de unde vin",
    bad: "Un „cel mai”, „primul” sau „singurul” nu spune de unde vine",
    ev: "practică",
    src: "Practica celor care fac clipuri cu explicații: sub un superlativ greșit, comentariile sunt corecturi. La reclame, dovada o cere legea.",
    why: "Sub un superlativ greșit, primul comentariu e o corectură, iar restul clipului nu mai e crezut.",
    fix: "Spune de unde știi. Dacă nu scrie nicăieri, spune „printre cele mai” sau „aproape toate”: ține la fel de bine și nu cade.",
    q: "Are temei fiecare „cel mai…”, „primul”, „singurul” sau „numărul unu” spus ca fapt despre lume: se spune sau se vede de unde se știe? Nu socoti părerile, glumele, exagerările evidente, legendele spuse ca legende, ce știe autorul din casa sau din munca lui și ce alege dintre lucrurile din clip („camera cea mai caldă”). Răspunde DA dacă toate au temei sau dacă n-a mai rămas niciunul; NU dacă măcar unul n-are, și citează-l.",
  },
  g20: {
    name: "Are cui să fie trimis",
    bad: "Nu se vede cui i l-ar trimite cineva",
    ev: "doar orientativ",
    src: "Cosme și colab., PNAS Nexus, 2025, la articole de știri: oamenii dau mai departe ce îi privește pe ei sau pe cei pe care îi știu. La clipuri publicate, cele care aveau un destinatar limpede s-au trimis mai des pe TikTok, nu și pe Instagram: un semn, nu o lege.",
    link: "https://doi.org/10.1093/pnasnexus/pgaf019",
    citit: "2026-12-25",
    why: "Un clip pleacă mai departe când omul se gândește la cineva anume. „E drăguț” nu ajunge.",
    fix: "Completează „i-l trimit lui ___, cu vorbele ___”. Pune apoi în clip fraza în care omul acela se recunoaște. Nu cere tu trimiterea.",
    q: "Îți vine în minte un om anume căruia cineva i-ar trimite clipul, și vorba cu care i l-ar trimite („ăsta ești tu”, „uite satul nostru”)? Dacă da, răspunde DA și scrie „celui care…”. Dacă ai putea spune doar „oricui” sau „e drăguț”, răspunde NU. La o informație de folos sau la niște pași, făcuți ca să fie salvați, răspunde NU SE APLICĂ.",
  },
};
/* Cum i se spune celui care scrie ce e de reparat. La g17, numele singur l-ar face să țină răspunsul, iar așa a pierdut alegerea. */
const ruleFix = (r) => G_META[r.id]?.repar || r.name;
/* „Nu se aplică” nu e nici trecut, nici picat, deci nu intră la socoteală, la fel ca la filme și la reclame. */
function clipScore(A) {
  const on = A.rules.filter((r) => !r.na);
  A.rulesPass = on.filter((r) => r.ok).length;
  A.rulesTotal = on.length;
}
const G_JUDGE = ["g2", "g5", "g6", "g7", "g8", "g11", "g12", "g13", "g15", "g17", "g19", "g20"];
/* începe textul cu o notă de imagine („[Cadru: o pâine tăiată]”, „Vizual: …”)? O notă pusă mai încolo nu spune ce se vede întâi */
function clipOpens(raw) {
  const first =
      String(raw ?? "")
        .split("\n")
        .find((l) => l.trim()) || "",
    l = first.replace(/^[\s*•–—-]*(?:\[?\d{1,2}:\d{2}[\]\s:–—-]*)*/, ""),
    note = /^[[({]\s*([^\])}]+)/.exec(l)?.[1] || (isNote(l) ? l : "");
  return !/^(?:sfx|muzica|sunet|nota|note|obs|descriere|hashtag\w*|caption|coperta) /.test(
    flatR(note).trim() + " ",
  ) &&
    words(note).length > 2 &&
    clipNotes([note]).vezi.length
    ? note
    : "";
}
/* Care reguli citite se întreabă despre textul ăsta. Ce nu se potrivește se știe dinainte și nu mai încarcă întrebarea:
   ask = lista lor, na = de ce nu se aplică celelalte. Ce se vede la început nu se judecă dacă nu știm ce se vede: nici trecut,
   nici picat. */
function clipAsks({ chk, kind, seen, raw }) {
  const na = {},
    notes = (chk.notes || []).filter(txtOf),
    /* Ce se spune și ce scrie pe ecran; „primul cadru” dintr-o notă de filmare nu e o laudă, nici „o singură cizmă”. */
    f = foldR(
      [
        ...chk.sents,
        ...clipNotes(notes).ecran,
        ...notes.map((x) => x.split(/pe ecran: /i)[1] || ""),
      ]
        .join(" \n ")
        .replace(/singură(?!\p{L})/giu, " "),
    );
  if (chk.total < 80 || chk.dialog || ["stire", "umor"].includes(kind))
    na.g17 = "nu se aplică: la un text scurt, la o știre sau la o glumă nu se amână nimic";
  if (!G19.test(f)) na.g19 = "nu se aplică: nu spui niciun „cel mai”, „primul” sau „singurul”";
  return {
    ask: G_JUDGE.filter((k) => !na[k] && (k !== "g15" || seen || clipOpens(raw))),
    na,
  };
}
/* răspunsul la o regulă citită: DA, NU sau „nu se aplică”, oricum ar fi scris; null dacă nu e niciunul */
function clipSaidOf(x) {
  const v = flatR(x?.r).trim();
  if (/^(?:nu se aplica|na|n a)$/.test(v) || (v === "da" && / nu se aplica /.test(flatR(x?.de_ce))))
    return "NA";
  return v === "da" ? "DA" : v === "nu" ? "NU" : null;
}
const PLATFORMS = [
  ["tiktok", "TikTok"],
  ["instagram", "Instagram"],
  ["facebook", "Facebook"],
  ["youtube", "YouTube"],
];
/* opts: {keyword, platforms:[...], dur} */
function checkScript(raw, opts = {}) {
  /* rows = propozițiile unei analize salvate, cu omul fiecăreia: rămân exact cele numerotate atunci */
  const P = opts.rows
      ? { notes: [], dialog: new Set(opts.rows.map((x) => x.by).filter(Boolean)).size > 1 }
      : prepScript(raw, opts.who),
    segs =
      opts.rows ||
      P.segs.flatMap((sg) =>
        splitLine(sg.t).map((s, i, a) => ({ s, j: sg.j && a.length === 1, by: sg.by })),
      );
  const sents = segs.map((x) => x.s),
    /* cine spune fiecare propoziție; lipsește când textul n-are nume în față */
    by = segs.some((x) => x.by) ? { by: segs.map((x) => x.by) } : {};
  const n = sents.length;
  const wc = sents.map((s) => words(s).length);
  const total = wc.reduce((a, b) => a + b, 0);
  const res = [];
  const plats =
    Array.isArray(opts.platforms) && opts.platforms.length
      ? opts.platforms
      : PLATFORMS.map((p) => p[0]);
  const rule = (id, ok, detail, extra) =>
    res.push({
      id,
      name: G_META[id].name,
      ok: !!ok,
      detail: detail || "",
      ev: G_META[id].ev,
      src: G_META[id].src,
      why: G_META[id].why,
      ...(extra || {}),
    });
  if (!n) return { res, sents, wc, total, n, dialog: P.dialog, notes: P.notes, ...by };
  /* g1 */
  let intro = null;
  if (!P.dialog) {
    intro = introFound(sents[0]);
    if (!intro && wc[0] <= 3 && sents[1]) intro = introFound(sents[1]);
  }
  const long1 = wc[0] > 15,
    others = !intro && !P.dialog && G1_ALTII.exec(flatR(sents[0]))?.[0].trim();
  rule(
    "g1",
    !intro && !others && !long1,
    intro || others
      ? `începe cu o formulă de introducere („${intro || cut(sents[0], 40)}”)`
      : long1
        ? `prima propoziție are ${wc[0]} cuvinte${segs[0].j ? "; dacă rândurile sunt bătăi separate, pune punct la capătul lor" : ""}`
        : `prima propoziție are ${wc[0]} ${de(wc[0])}cuvinte${P.dialog ? "; dialog: formulele nu se verifică" : ""}`,
  );
  /* g3 */
  const kw = String(opts.keyword || "").trim();
  const targets = [...new Set(words(kw).map(rootOf).filter(Boolean))];
  if (!kw || !targets.length)
    rule("g3", true, "nu se aplică: n-ai scris cuvântul pe care l-ar căuta cineva", { na: true });
  else {
    const all = sents.join(" ");
    const ws = words(all);
    let at = -1;
    for (let i = 0; i < ws.length; i++) {
      const r = rootOf(ws[i]);
      if (r && targets.some((t) => sameRoot(r, t))) {
        at = i + 1;
        break;
      }
    }
    /* scris pe ecran e la fel de bun: acolo îl trimite chiar cererea de scris, când rostit sună forțat */
    const seen =
      !(at >= 1 && at <= 15) &&
      words([...clipNotes(P.notes).ecran, ...(opts.ecran || [])].join(" ")).some((w) => {
        const r = rootOf(w);
        return r && targets.some((t) => sameRoot(r, t));
      });
    rule(
      "g3",
      (at >= 1 && at <= 15) || seen,
      seen
        ? `„${kw}” stă scris pe ecran`
        : at < 0
          ? `„${kw}” nu apare deloc, nici spus, nici scris pe ecran`
          : `se aude abia la cuvântul ${at}`,
    );
  }
  /* g4 */
  const mean = total / n;
  const li = wc.indexOf(Math.max(...wc));
  const nums = sents.map((s, i) => [i + 1, numbersIn(s)]).filter((x) => x[1].length > 3);
  const okMean = mean <= 20,
    okLong = wc[li] <= 30,
    okNum = !nums.length;
  rule(
    "g4",
    okMean && okLong && okNum,
    [
      !okMean ? `media e ${n2(mean)} cuvinte pe propoziție` : "",
      !okLong
        ? `propoziția ${li + 1} are ${wc[li]} ${de(wc[li])}cuvinte${wc[li] > 45 ? " (probabil lipsesc punctele)" : ""}`
        : "",
      nums.length
        ? `propoziția ${nums[0][0]} are ${nums[0][1].length} numere (${nums[0][1].slice(0, 5).join(", ")})`
        : "",
    ]
      .filter(Boolean)
      .join("; ") || `media ${n2(mean)} cuvinte pe propoziție; cea mai lungă are ${wc[li]}`,
  );
  /* g9 */
  if (n < 5 || P.dialog)
    rule("g9", true, P.dialog ? "dialog: nu se aplică" : "sub 5 propoziții: nu se aplică", {
      na: true,
    });
  else {
    let hit = null;
    for (let i = 2; i <= n - 3 && !hit; i++) {
      const f = flatR(sents[i].replace(/[„«"][^”“»"]*[”“»"]/g, " "));
      const a = G9_ANY.find((p) =>
        /^si cam (atat|asta)$/.test(p) ? f.endsWith(flatR(p)) : hasPh(f, p),
      );
      const b = G9_START.find((p) => startsPh(f, p));
      if (a || b) hit = [i + 1, a || b];
    }
    rule("g9", !hit, hit ? `propoziția ${hit[0]}: „${hit[1]}”` : "");
  }
  /* g10 */
  const fAll = flatR(sents.join(" "));
  const excAll = G10_EXC_ALL.some((p) => hasPh(fAll, p));
  let A = null,
    B = null;
  for (const s of sents) {
    const f = flatR(s);
    const a1 = G10_A1.find((p) => hasPh(f, p));
    const bu = G10_B.find((p) => hasPh(f, p)) || G10_U.find((p) => hasPh(f, p));
    const a2 = bu && G10_A2.find((p) => hasPh(f, p));
    if (a1 || a2) {
      A = A || a1 || `${bu} + ${a2}`;
      continue;
    }
    const b = G10_B.find((p) => hasPh(f, p));
    if (b && !excAll && !G10_EXC_ONE.some((p) => hasPh(f, p))) B = B || b;
  }
  const fbig = plats.includes("facebook") || plats.includes("instagram");
  rule(
    "g10",
    !A && !(B && fbig),
    A
      ? `„${A}” (momeală pe orice platformă)`
      : B
        ? fbig
          ? `„${B}”: pe Facebook și Instagram cererea de reacții scade distribuția`
          : `„${B}”: cerere permisă pe TikTok și YouTube`
        : "",
  );
  /* g16 și g18: în afara ghilimelelor; într-un dialog sau într-un text de câteva propoziții nu se aplică */
  const few = P.dialog ? "dialog: nu se aplică" : n < 5 ? "sub 5 propoziții: nu se aplică" : "",
    bare = sents.map((s) => flatR(s.replace(/[„«"][^”“»"]*[”“»"]/g, " ")));
  if (few) rule("g16", true, few, { na: true });
  else {
    const i = bare.findIndex((f, k) => k >= 3 && G16.test(f));
    rule("g16", i < 0, i < 0 ? "" : `propoziția ${i + 1}: „${cut(sents[i], 80)}”`);
  }
  /* aceeași cerere nu se spune de două ori: dacă o prinde g10, g18 tace */
  const told = !res.find((r) => r.id === "g10").ok;
  if (few || excAll || told)
    rule("g18", true, few || (told ? "vezi „Fără momeală de reacții”" : "nu se aplică"), {
      na: true,
    });
  else {
    const i = bare.findIndex(
      (f, k) => k < n - 2 && [...G10_B, ...G10_U, ...G18_MORE].some((p) => hasPh(f, p)),
    );
    rule("g18", i < 0, i < 0 ? "" : `propoziția ${i + 1}: „${cut(sents[i], 80)}”`);
  }
  /* g14 */
  if (!plats.includes("instagram") && !plats.includes("youtube"))
    rule("g14", true, "nu se aplică: clipul nu merge pe Instagram sau YouTube", { na: true });
  else {
    let spoken = 0;
    for (const w of words(sents.join(" "))) {
      spoken += /^[^\p{L}]*\d/u.test(w) ? 2 : 1;
      if (w.includes("%")) spoken += 2;
    }
    const est = spoken / 2.5,
      est3 = spoken / 3;
    const real = fnum(opts.dur);
    rule(
      "g14",
      real ? real <= 180 : est <= 180,
      real
        ? `clipul are ${Math.round(real)} s`
        : `cam ${Math.round(est)} s la 2,5 cuvinte pe secundă (${Math.round(est3)} s la 3)`,
    );
  }
  return { res, sents, wc, total, n, dialog: P.dialog, notes: P.notes, ...by };
}

/* regulile pe care le citește Claude (nu se pot număra) */
const judgeQ = (k, n) => {
  if (k !== "g7") return G_META[k].q;
  const N = Math.max(1, Math.floor(n / 10));
  return `Pot fi scoase din script cel mult ${N} ${N === 1 ? "propoziție" : "propoziții"} fără ca omul să piardă ceva din idee, din poveste, din miză sau din poantă? Socotește de prisos umplutura, repetarea fără rost, ocolișul, autopromovarea la mijloc, „cum ziceam” și detaliul interesant, dar fără legătură cu subiectul; nu socoti de prisos pregătirea unei poante sau a unei întorsături, o glumă legată de subiect și o singură repetare voită a ideii principale. Scrie în „de_ce” numerele propozițiilor de prisos, apoi răspunde DA dacă sunt cel mult ${N} și NU dacă sunt mai multe.`;
};
/* was = propozițiile autorului, când se judecă un text rescris: atunci se caută și ce spune în plus față de ele */
const judgePrompt = (
  ctx,
  was,
  ask = clipAsks({ ...ctx, raw: ctx.doc?.raw }).ask,
) => `Ești un cititor atent de scripturi pentru clipuri verticale scurte (TikTok, Reels, Shorts), de orice fel. Clipul e „${kindLabel(ctx.kind)}”. Răspunde la fiecare întrebare cu DA, NU sau NU SE APLICĂ, despre scriptul de mai jos, și spune propoziția care a decis (numărul ei) și, în cel mult 20 de cuvinte, de ce. Dacă o întrebare nu se potrivește deloc acestui fel de clip (de exemplu o glumă de o replică, o scenetă, un clip de atmosferă), răspunde NU SE APLICĂ. Nu inventa nimic despre clip.
SCRIPTUL (propozițiile rostite, numerotate):
${scriptBlock(ctx.chk.sents, ctx.chk.by)}
${
  Array.isArray(ctx.chk.notes) && ctx.chk.notes.length
    ? `NOTELE DE IMAGINE ȘI TEXTUL DE PE ECRAN, DIN SCRIPT: ${ctx.chk.notes
        .slice(0, 12)
        .map((x) => cut(x, 160))
        .join(" | ")}\n`
    : ""
}${ctx.seen ? `CE SE VEDE ÎN CLIP (din cadre): ${ctx.seen}\n` : ""}ÎNTREBĂRI:
${ask.map((k) => `${k}: ${judgeQ(k, ctx.chk.n)}`).join("\n")}
${
  was
    ? `plus: Scriptul e rescris după textul autorului, de mai jos. Ce spune ca fapt și nu reiese din textul lui: un efect, o cauză, un material, o promisiune, un pas de făcut, o cifră pusă pe alt lucru? Nu socoti alt fel de a spune același lucru, ce face, simte sau gândește cel care privește, întrebările și ce doar se arată la cameră. Pentru fiecare, copiază cuvintele exacte din script, cel mult 12, și spune în cel mult 12 cuvinte ce nu scrie la autor. Cel mult cinci; [] dacă nu e nimic.
TEXTUL AUTORULUI:
${was.map((s) => `- ${s}`).join("\n")}
`
    : ""
}Răspunde DOAR cu JSON: {${ask.map((k) => `"${k}":{"r":"<DA, NU sau NU SE APLICĂ>","p":<numărul propoziției sau null>,"de_ce":"..."}`).join(",")}${was ? ',"plus":[{"ce":"...","de_ce":"..."}]' : ""}}`;
async function stepJudge(ctx) {
  const A = ctx.A;
  if (!S.sample) {
    ctx.st("judge", "skip", "Claude nu e disponibil aici");
    return;
  }
  if (rlStop(ctx, "judge")) return;
  ctx.st("judge", "run", "Claude citește scriptul pentru celelalte reguli…");
  try {
    const { ask, na } = clipAsks({ ...ctx, raw: ctx.doc.raw }),
      r = await askJSON(judgePrompt(ctx, null, ask), { modelTier: "default" });
    if (!isObj(r)) throw { message: "răspuns gol" };
    const got = [];
    for (const k of G_JUDGE) {
      const x = isObj(r[k]) ? r[k] : null,
        v = na[k] ? "NA" : ask.includes(k) ? clipSaidOf(x) : null;
      if (!v) continue;
      const p = fnum(x?.p);
      got.push({
        id: k,
        name: G_META[k].name,
        ok: v !== "NU",
        ...(v === "NA" ? { na: true } : {}),
        detail: na[k] || `${p ? `propoziția ${p}: ` : ""}${cut(x.de_ce || "", 160)}`,
        ev: G_META[k].ev,
        src: G_META[k].src,
        why: G_META[k].why,
        judge: true,
      });
    }
    A.rules = (A.rules || [])
      .filter((x) => !x.judge || !got.some((g) => g.id === x.id))
      .concat(got);
    clipScore(A);
    const have = A.rules.filter((x) => x.judge),
      on = have.filter((x) => !x.na);
    /* câte trebuiau să vină: se ține minte, fiindcă lista de reguli se mai lungește */
    const due = [...ask, ...Object.keys(na)],
      all = due.every((k) => have.some((x) => x.id === k));
    A.asked = due.length;
    ctx.st(
      "judge",
      all ? "ok" : "err",
      all
        ? `${on.filter((x) => x.ok).length} din ${on.length} trecute`
        : `au venit ${have.length} din ${due.length}; le poți relua`,
    );
  } catch (err) {
    rlMark(ctx, err);
    ctx.st("judge", "err", "regulile citite de Claude n-au venit: " + errMsg(err));
  }
  if (ctx.live) {
    upd("rules", secRules(ctx.doc, true));
    upd("score", secScore(ctx.doc, true));
  }
}
