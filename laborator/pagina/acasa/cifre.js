/* ---------- „Citește-mi cifrele” ---------- */
/* Omul pune cifrele cum le are și întreabă „e bine?”, „care a mers?”, „o las sau o opresc?”, „cât să pun?”. Pagina citește, pagina
   socotește și pagina hotărăște cât se poate spune. AI-ul e chemat doar când textul e încâlcit sau cifrele stau într-o poză, și
   atunci scrie numai numerele: nu judecă nimic. De aceea merge și fără AI.
   Ce se păstrează sunt numerele citite (d); răspunsul se face din ele de fiecare dată:
     postare  { acum, baza: [ce face de obicei], ales: true = cea mai bună dintr-o listă, zile, platit }
     doua     { grupe: [{ nume, v: [vizualizări] }] }
     din      { randuri: [{ nume, v: au văzut, c: clicuri, o: comenzi, r: reacții }] }
     curba    { curba: [[secunda, câți din 100]], lui: [la fel, la clipurile lui], durata, spus, vazut }
     reclame  { randuri: [{ nume, lei, o, c, v, zile }], tinta: cât poate costa o comandă }
     buget    { tinta, luna sau zi, clicuri: din câte iese o comandă }
   plus retea, unde (platforma de reclame), mon (lei, euro, dolari), ce (ce se numără), poza (cifre luate dintr-o poză). */

/* Ce scriu platformele și ce s-a măsurat. SINGURUL loc de schimbat când se schimbă la ele; id = rândul din lazi.json. */
const HC_PRAG = {
  meta: {
    id: "meta-faza-de-invatare",
    saptamana: 50,
    spune:
      "Meta: un set de reclame se așază după vreo 50 de rezultate într-o săptămână. Până atunci costul sare.",
    citit: "2026-12-25",
    url: "https://www.facebook.com/business/help/112167992830700",
  },
  metaTinta: {
    id: "meta-buget-la-pret-tinta",
    ori: 5,
    spune:
      "Meta: dacă îi ceri un cost anume pe rezultat, bugetul pe zi să fie de cel puțin 5 ori costul acela.",
    citit: "2026-12-25",
    url: "https://www.facebook.com/business/help/203183363050448",
  },
  tiktok: {
    id: "tiktok-buget-si-marire",
    rezultate: 25,
    zile: 7,
    dolari: 50,
    spune:
      "TikTok: peste 50 de dolari pe zi la o campanie; rezultatele se liniștesc după vreo 25 sau după 7 zile.",
    citit: "2026-12-25",
    url: "https://ads.tiktok.com/resources/help/article/budget?lang=en",
  },
  google: {
    id: "google-bugetul-zilnic-dublu",
    rezultate: 30,
    zileLuna: 30.4,
    spune:
      "La Google judecăm după cel puțin 30 de comenzi numărate; pragul e al nostru, sub el diferența poate fi noroc. Google scrie că într-o zi poate cheltui dublu, dar pe lună cel mult de 30,4 ori bugetul zilei.",
    citit: "2026-12-25",
    url: "https://support.google.com/google-ads/answer/2375423?hl=en",
  },
  demand: {
    id: "google-demand-gen",
    ori: 10,
    spune:
      "Demand Gen (YouTube, Discover, Gmail): Google recomandă pe zi de cel puțin 10 ori cât vrei să te coste o comandă.",
    citit: "2026-12-25",
    url: "https://support.google.com/google-ads/answer/16797388?hl=en",
  },
  metaClic: {
    id: "meta-din-clic-doar-pe-link",
    spune:
      "Dacă cifrele au sărit brusc de la o zi la alta, verifică întâi numărătoarea: din martie 2026, la Meta „din clic” înseamnă doar clic pe link.",
    citit: "2026-12-25",
    url: "https://www.facebook.com/business/news/click-attribution",
  },
  varsta: {
    id: "cand-citesti-cifrele-pe-retele",
    zile: { instagram: 2, facebook: 2, tiktok: 7, youtube: 7 },
    spune:
      "Când hotărăști: TikTok și YouTube la 7–10 zile (Metricool: pe TikTok, 96% din oameni ajung la postare în primele 10 zile); Instagram și Facebook la 2 zile, după un singur cont mic. Nu e o regulă a rețelelor.",
    citit: "2026-12-25",
    url: "https://metricool.com/press-release-tiktok-study-2026/",
  },
  scara: {
    id: "cat-inseamna-mult-pe-retele",
    jumatate: { tiktok: 866, instagram: 1513, youtube: 1016, facebook: 674 },
    spune:
      "3,3 milioane de clipuri: jumătate au sub 866 de vizualizări pe TikTok, 1.513 pe Instagram, 1.016 pe Shorts, 674 pe Facebook. Unul din 20 face de zece ori cât obișnuitul contului lui.",
    citit: "2026-12-25",
    url: "https://viral.app/blog/guides/how-many-views-is-viral",
  },
};
/* pragul TikTok e în dolari; socotit cu un dolar de 5 lei, rotunjit în sus, ca omul să nu rămână sub el */
const HC_DOLAR = { lei: 5, euro: 1, dolari: 1 };
const HC_RETEA = {
  tiktok: "TikTok",
  instagram: "Instagram",
  youtube: "YouTube",
  facebook: "Facebook",
};
const HC_UNDE = { meta: "Meta", tiktok: "TikTok", google: "Google" };
/* de la câte postări pe parte are rost un „pare” și un „merge mai bine”; cu 2 la 100, nu 5, fiindcă omul se uită de mai multe ori */
const HC_PARTE = { pare: 5, sigur: 10, pPare: 0.2, pSigur: 0.02 };

/* ---------- numere scrise oricum ---------- */
const HC_UNU = {
  un: 1,
  o: 1,
  unu: 1,
  una: 1,
  doi: 2,
  doua: 2,
  trei: 3,
  patru: 4,
  cinci: 5,
  sase: 6,
  sapte: 7,
  opt: 8,
  noua: 9,
  zece: 10,
  unsprezece: 11,
  doisprezece: 12,
  douasprezece: 12,
  treisprezece: 13,
  paisprezece: 14,
  cincisprezece: 15,
  saisprezece: 16,
  saptesprezece: 17,
  optsprezece: 18,
  nouasprezece: 19,
  douazeci: 20,
  treizeci: 30,
  patruzeci: 40,
  cincizeci: 50,
  saizeci: 60,
  saptezeci: 70,
  optzeci: 80,
  nouazeci: 90,
};
const HC_MARE = {
  suta: 100,
  sute: 100,
  mie: 1000,
  mii: 1000,
  milion: 1e6,
  milioane: 1e6,
};
/* același text, fără diacritice și cu litere mici, literă sub literă, ca pozițiile să se potrivească */
const hcFold = (t) => {
  const f = foldA(t);
  return f.length === t.length ? f : t.toLowerCase();
};
const HC_LUCRU =
  "comenzi|comanda|clicuri|clic|vanzari|vanzare|cumparaturi|clienti|client|cereri|cerere|mesaje|mesaj|programari|programare|rezervari|rezervare|inscrieri|inscriere|telefoane|telefon|apeluri|apel|raspunsuri|raspuns|rezultate|rezultat|zile|zi|saptamani|lei|secunde|ore|euro";
/* „o mie două sute” → 1200, „trei comenzi” → 3 comenzi, „nicio comandă” → 0 comenzi; „câteva sute” rămâne cum e */
function hcVorbe(text) {
  const W = Object.keys(HC_UNU).join("|"),
    M = Object.keys(HC_MARE).join("|"),
    t = String(text ?? "")
      .normalize("NFC")
      .replace(/[\u00a0\u202f\u2009]/g, " "),
    out = [];
  let at = 0;
  const re = new RegExp(
    `(?<![\\p{L}\\d-])(?:nici[ -]?(?:o|un)|zero)\\s+(?:de\\s+)?(?=(?:${HC_LUCRU})(?!\\p{L}))|(?<![\\p{L}\\d]|[\\p{L}\\d]-)(?:${W})(?:\\s+(?:si\\s+)?(?:de\\s+)?(?:${W}|${M}))*(?!\\p{L}|-\\p{L})`,
    "giu",
  );
  const f = hcFold(t);
  for (const m of f.matchAll(re)) {
    const w = m[0].split(/[\s-]+/).filter((x) => HC_UNU[x] || HC_MARE[x]),
      zero = /^(?:nici|zero)/.test(m[0]),
      big = w.some((x) => HC_MARE[x]) || w.some((x) => HC_UNU[x] > 10),
      thing = new RegExp(`^\\s+(?:de\\s+)?(?:${HC_LUCRU})(?!\\p{L})`, "u").test(
        f.slice(m.index + m[0].length),
      );
    /* „o comandă”, „un clic” și „două clipuri” nu sunt măsurători */
    if (!zero && !big && !(thing && HC_UNU[w[0]] > 1)) continue;
    let sum = 0,
      part = 0;
    for (const x of w) {
      if (HC_UNU[x]) part += HC_UNU[x];
      else if (HC_MARE[x] === 100) part = (part || 1) * 100;
      else {
        sum += (part || 1) * HC_MARE[x];
        part = 0;
      }
    }
    out.push(t.slice(at, m.index), zero ? "0 " : String(sum + part));
    at = m.index + m[0].length;
  }
  return out.join("") + t.slice(at);
}
/* ce arată a număr și nu se poate socoti: „câteva sute”, „două-trei mii” */
const hcNecitit = (t) =>
  /(?<!\p{L})(?:c[aâ]teva|vreo c[aâ]teva|multe|[a-zăâîșț]+-(?:doi|dou[aă]|trei|patru|cinci|[sș]ase|[sș]apte|opt)|aproape)\s+(?:zeci|sute|mii)(?!\p{L})(?:\s+de\s+\p{L}+)?/iu.exec(
    t,
  )?.[0] || "";

const HC_LUNA =
  "(?:ian(?:uarie)?|febr?(?:uarie)?|mar(?:tie)?|apr(?:ilie)?|mai(?!\\s+(?:bun|mult|putin|mar|mic|slab|tar|bine|prost|vazut|scump|ieftin))|iun(?:ie)?|iul(?:ie)?|aug(?:ust)?|sept?(?:embrie)?|oct(?:ombrie)?|noi(?:embrie)?|nov|dec(?:embrie)?)(?![a-z])";
/* date, ore, numere de ordine, câte clipuri, urmăritori: numere care nu se socotesc */
const HC_AFARA = [
  "(?<!\\d)\\d{1,2}[./-]\\d{1,2}[./-](?:20)?\\d{2}(?!\\d)",
  "(?<!\\d)20\\d{2}-\\d{2}-\\d{2}",
  `(?<![\\d.,])\\d{1,2}\\s*-?\\s*${HC_LUNA}(?:\\s+20\\d{2})?`,
  `${HC_LUNA}\\s+20\\d{2}(?!\\d)`,
  "(?<![\\d.,])(?:0?[1-9]|[12]\\d|3[01])[./](?:0[1-9]|1[0-2])(?![\\d.,]|\\s*(?:%|lei|ron|mii|k|mil|euro|sec))",
  "(?<=(?<!\\p{L})(?:in|prin|anul)\\s)(?:19[5-9]\\d|20[0-4]\\d)(?![\\d.,]|\\s*(?:de|mii|k|vizualiz|views|clicuri|comenzi)(?!\\p{L}))",
  "(?<!\\p{L})ora\\s+\\d{1,2}(?:[:.]\\d{2})?",
  "(?<!\\d)\\d{1,2}:\\d{2}(?::\\d{2})?(?!\\d)",
  "(?<![\\d+])(?:\\+?40|0)\\d{9}(?!\\d)",
  "(?<!\\p{L})(?:clip(?:ul)?|postarea|reel(?:ul)?|short(?:ul)?|video(?:ul)?|nr\\.?|numarul|episodul|ep\\.?|partea|ziua|varianta|setul|set|reclama|saptamana|mesaj(?:ul)?|mail(?:ul)?|anunt(?:ul)?|pagina|poza|titlu(?:l)?|text(?:ul)?)\\s*#?\\d{1,2}(?=\\s*[:)=,.–-]|\\s+(?:\\d|(?:a|are|au|avea|cu|de pe|din|e|merge|face|sta)(?!\\p{L})))(?![.,]\\d)",
  "#\\d{1,3}",
  "(?<!\\p{L})(?:de\\s+)?\\d{1,3}\\s+(?:de\\s+)?ori(?!\\p{L})",
  "(?<!\\p{L})a\\s+\\d+\\s*-\\s*a(?!\\p{L})",
  "(?<=(?<!\\p{L})(?:ultimele|precedentele|alte|celelalte|primele|cele)\\s)(?:[1-4]\\d|50|\\d)(?![\\d.,]|\\s*(?:,|;|/|\\n|si\\s+\\d|mii|k(?!\\p{L})))",
  "(?<![\\d.,])\\d{1,3}\\s+(?:de\\s+)?(?:clipuri|postari|reel\\w*|short\\w*|video\\w*|idei|poze|reclame|seturi|variante|persoane in echipa|ani)(?!\\p{L})",
  "\\d[\\d.,]*\\s*(?:k|mii|mil)?\\s*(?:de\\s+)?(?:noi\\s+)?(?:urmaritori|abonati|followers?|subscriber\\w*|fani)",
  "(?<!\\p{L})(?:urmaritori|abonati|followers?)\\s*[:=]\\s*\\d[\\d.,]*\\s*(?:k|mii|mil)?",
  "(?<!\\p{L})(?:9\\s*[:x]\\s*16|16\\s*[:x]\\s*9|1080p|720p|4k(?=\\s+(?:video|clip|filmat)))",
];
const HC_FEL_NR = [
  [
    "v",
    "afis[aă]ri|vizualizari|vizualizare|vizionari|vizionare|views?|impresii|vizite|vizitatori|oameni|persoane|useri|utilizatori|reach|trimise|livrate|deschideri|au vazut|vazut\\w*",
  ],
  ["c", "clicuri|click ?-?uri|clickuri|clicks?|clic(?:k)?|apasari|au (?:apasat|dat clic|intrat)"],
  [
    "o",
    "comenzi|comanda|clienti|cumparaturi|cumparatori|achizitii|vanzari|vanzare|conversii|rezultate|results?|purchases|lead\\w*|cereri|programari|inscrieri|rezervari|telefoane|apeluri|raspunsuri|mesaje|au (?:cumparat|comandat|raspuns|sunat|scris|rezervat)",
  ],
  [
    "r",
    "trimiteri|distribuiri|share\\w*|aprecieri|like\\w*|inimi|comentarii|comentariu|salvari|save\\w*",
  ],
];
const HC_CE = [
  [/comenz|comand|cumpar|achizit|purchas/, "comandă", "comenzi"],
  [/vanz/, "vânzare", "vânzări"],
  [/client|venit/, "client", "clienți"],
  [/cerer|lead/, "cerere", "cereri"],
  [/program/, "programare", "programări"],
  [/rezerv/, "rezervare", "rezervări"],
  [/inscri/, "înscriere", "înscrieri"],
  [/mesaj|scris/, "mesaj", "mesaje"],
  [/telef|apel|sunat/, "telefon", "telefoane"],
  [/raspun/, "răspuns", "răspunsuri"],
  [/trimit|distrib|share/, "trimitere", "trimiteri"],
  [/aprec|like|inim/, "apreciere", "aprecieri"],
  [/coment/, "comentariu", "comentarii"],
  [/salv|save/, "salvare", "salvări"],
  [/clic|apas|intrat/, "clic", "clicuri"],
];
const hcCe = (w) => {
  const x = HC_CE.find(([re]) => re.test(hcFold(String(w || ""))));
  return x ? [x[1], x[2]] : ["rezultat", "rezultate"];
};
/* „au venit 3 oameni” nu sunt comenzi: AI-ul numără bine, dar le spune pe toate la fel */
const hcCeSpus = (text, ce) => {
  const f = hcFold(String(text || "")),
    said = (x) => x && x[0].test(f);
  return !["comenzi", "rezultate"].includes(ce) || said(HC_CE.find((x) => x[2] === ce))
    ? ce
    : HC_CE.slice(0, 10).find(said)?.[2] || ce;
};
const HC_NR =
  "\\d{1,3}(?:\\.\\d{3})+(?:,\\d{1,2})?(?!\\d)|(?<!\\d )\\d{1,2}(?: \\d{3})+(?! ?\\d)|(?<!\\d )[1-9]\\d{2}(?: 0\\d{2}(?! ?\\d)| \\d{3}(?=\\s+(?:de\\s+)?(?:vizualiz|vizion|views|afisar|impresii)))|(?!0)\\d{1,3}(?:,\\d{3})+(?:\\.\\d{1,2})?(?!\\d)|\\d+(?:[.,]\\d{1,2})?(?!\\d)";
function hcVal(raw, scale = "") {
  let s = raw.replace(/ /g, "");
  /* 1.200,50 / 1,200.50 / 1.200 / 1,200 / 12,5 / 3.4 */
  if (/^\d{1,3}(?:\.\d{3})+(?:,\d+)?$/.test(s)) s = s.replace(/\./g, "").replace(",", ".");
  else if (/^\d{1,3}(?:,\d{3})+(?:\.\d+)?$/.test(s)) s = s.replace(/,/g, "");
  else s = s.replace(",", ".");
  const k = /^(?:mi[ie]|k)/.test(scale)
    ? 1000
    : /^sut/.test(scale)
      ? 100
      : /^m/.test(scale)
        ? 1e6
        : 1;
  return Math.round(Number(s) * k * 100) / 100;
}
/* Fiecare număr din mesaj, cu ce este: v au văzut, c clicuri, o comenzi, r reacții, lei, pct, sec, zile sau "" (nu scrie).
   T = textul cu numerele din vorbe trecute în cifre, F = la fel, fără diacritice și cu ce nu se socotește albit. */
const HC_LUNG = 8000;
function hcNumere(text) {
  /* „700,650,800” sunt trei numere, „1,200,000” e unul */
  const said = hcVorbe(
      /* mai mult de atât nu scrie nimeni de mână, iar un șir de 14 cifre nu e o măsurătoare */
      String(text ?? "")
        .slice(0, HC_LUNG)
        .replace(/\d{14,}/g, " "),
    ),
    /* „0:03 62%”, din graficul de rămânere, e o secundă; altfel e o oră */
    curve =
      (said.match(/(?<!\d)\d:\d{2}(?!\d)/g) || []).length > 1 &&
      (said.match(/\d\s*%/g) || []).length > 1,
    T = (
      curve
        ? said.replace(/(?<![\d:])(\d):(\d{2})(?![\d:])/g, (_, m, z) => `${60 * m + +z} s`)
        : said
    ).replace(/(?<![\d.,])\d+(?:,\d+)+(?!\d|\.\d)/g, (m) => {
      const g = m.split(","),
        one =
          g.length === 2 && g[1].length < 3
            ? true
            : /^\d{1,3}(?:,\d{3})+$/.test(m) &&
              (g.length === 2 ? g[0].length < 3 && g[0] !== "0" : g.at(-1) === "000");
      return one ? m : g.join(", ");
    });
  let F = hcFold(T);
  const L = [],
    zile = [];
  /* „1. … 2. …” numerotează rândurile; „94. Acum am…” e un număr la capăt de propoziție */
  const lista = /^\s*1[.)]\s+\S[^\n]*\n+\s*2[.)]\s/m.test(F)
    ? ["^[^\\S\\n]*\\d{1,2}[.)](?=[^\\S\\n]+\\S)"]
    : [];
  for (const re of [...HC_AFARA, ...lista])
    F = F.replace(new RegExp(re, "gimu"), (m) => m.replace(/[^\n]/g, " "));
  const re = new RegExp(
    `(?<![\\p{L}\\d]|\\d[.,])(${HC_NR})(?:\\s*(mii|mie|sute|suta|milioane|milion|mil|k)(?![\\p{L}\\d])|(m)(?![\\p{L}\\d]))?`,
    "gu",
  );
  /* primul număr singur pe rândul lui are deasupra un nume? atunci așa sunt toate */
  const rows = F.split("\n").filter((x) => x.trim()),
    alone = rows.findIndex((x) => /^\s*\d[\d.,]*\s*(?:k|mii|mil)?\s*$/.test(x)),
    sus =
      alone > 0 &&
      new RegExp(`^\\s*(?:${HC_FEL_NR.map((x) => x[1]).join("|")})[^\\p{L}\\d]*$`, "u").test(
        rows[alone - 1],
      );
  let prev = 0;
  for (const m of F.matchAll(re)) {
    const end = m.index + m[0].length,
      post = F.slice(end, end + 60),
      pre = F.slice(Math.max(prev, m.index - 45), m.index),
      x = { n: hcVal(m[1], m[2] || m[3]), at: m.index, end, u: "", w: "" },
      row =
        F.slice(F.lastIndexOf("\n", m.index) + 1, m.index).trim() +
        F.slice(end).split("\n")[0].trim(),
      /* pe telefon, statisticile se copiază cu numărul pe un rând și numele lui pe altul: dedesubt sau, cu „sus”, deasupra */
      gap = row || sus ? "[^\\S\\n]*" : "\\s*",
      after = (p) => new RegExp(`^(?:${gap}(?:de\\s+)?)(?:${p})(?![\\p{L}])`, "u").exec(post),
      before = (p) =>
        new RegExp(
          `(?<!\\p{L})(${p})\\s*(?:unice|total\\w*|pe link|au fost|:|=|–|-|\\|)*\\s*$`,
          "u",
        ).exec(sus ? pre : pre.split("\n").at(-1));
    let hit = null;
    const put = (u, h, w = "") => {
      if (!hit && h) {
        hit = h;
        x.u = u;
        x.w = w || h[1] || h[0].trim().replace(/^de /, "");
      }
    };
    put("pct", /^\s*(?:%|la suta|procente|din 100(?!\d))/.exec(post));
    put("lei", after("lei|ron|leu|euro?|€|dolari|usd|\\$"));
    put("lei", /[€$]\s*$/.exec(pre));
    put("sec", after("secunde?|sec|s"));
    put("zile", after("zile|zi|days?|ore|ora|h|saptamani|saptamana|luni"));
    for (const [u, p] of HC_FEL_NR) put(u, after(p));
    if (!hit)
      for (const [u, p] of HC_FEL_NR) {
        const h = new RegExp(
          `^${gap}(?:de\\s+)?\\p{L}{3,}\\s+(?:de\\s+)?(${p})(?!\\p{L})`,
          "u",
        ).exec(post);
        /* „900 pe clipul cu 12 comenzi”: cuvântul din mijloc nu poate fi o legătură */
        if (h && !/^\s*(?:de\s+)?(?:din|pentru|cand|dupa|fata|sau|iar|dar)\b/.test(h[0])) put(u, h);
      }
    const right = hit && x.u !== "" && !/[€$]\s*$/.test(pre);
    put("sec", before("secunda|sec"));
    for (const [u, p] of HC_FEL_NR) put(u, before(p));
    /* „3s” și „40lei” sunt bune; „20l” sau „10x” nu sunt cifre de citit */
    if (!right && /^\p{L}/u.test(post)) continue;
    if (x.u === "pct" && /[-−]\s*$/.test(pre)) continue;
    if (x.u === "zile") {
      if (/ore|ora|^h/.test(x.w)) x.n = Math.round((x.n / 24) * 10) / 10;
      else if (/sapt/.test(x.w)) x.n *= 7;
      else if (/luni/.test(x.w)) x.n *= 30;
    }
    if (x.u === "lei")
      x.mon = /eur|€/.test(hit[0]) ? "euro" : /dol|usd|\$/.test(hit[0]) ? "dolari" : "lei";
    x.gata = right ? end + hit[0].length : end;
    x.pre = pre;
    x.post = F.slice(x.gata, x.gata + 50);
    x.k = m[2] || m[3] || "";
    /* „între 2 și 3 mii”, „2-3 mii”: miile sunt ale amândurora */
    const p = L.at(-1);
    if (
      x.k &&
      p &&
      !p.k &&
      !p.u &&
      p.n < 100 &&
      (/(?:^|\s)intre\s*(?:vreo |cam )?$/.test(p.pre)
        ? /^\s*(?:si|-|–)\s*$/
        : /^\s*(?:sau|-|–)\s*$/
      ).test(F.slice(p.end, x.at))
    )
      p.n = hcVal(String(p.n).replace(".", ","), x.k);
    prev = x.gata;
    /* „2 milioane 300.000”, „3 mii 500”: un singur număr, spus pe bucăți */
    if (
      p &&
      p.k &&
      !p.u &&
      /^\s+$/.test(F.slice(p.end, x.at)) &&
      !F.slice(p.end, x.at).includes("\n") &&
      x.n >= 100 &&
      x.n < (/^mil/.test(p.k) ? 1e6 : /^mi|k/.test(p.k) ? 1000 : 0)
    ) {
      L[L.length - 1] = { ...x, n: p.n + x.n, at: p.at, pre: p.pre };
      continue;
    }
    (x.u === "zile" ? zile : L).push(x);
  }
  return { T, F, L, zile };
}

/* ---------- ce situație e și ce numere are ---------- */
const HC_OBICEI =
  /(?<!\p{L})(?:de obicei|de regula|in general|in mod normal|normal|obisnuit\w*|in medie|media|mijlocul|ultimele|celelalte|restul|altele|alte (?:clipuri|postari)|alea vechi|cele vechi|inainte|pana acum|precedentele|anterioarele|fac(?:e|eam)?(?: cam| vreo| pe la| intre)?|aveam|scot|fata de)(?!\p{L})/gu;
const HC_ACUM =
  /(?<!\p{L})(?:asta|astea|acesta|aceasta|acum|azi|ieri|alaltaieri|ultimul|ultima|cel nou|cea noua|noul|noua|a (?:facut|avut|ajuns|strans|luat|scos|prins)|(?:am|au) (?:facut|avut|strans|scos)|clipul|postarea|reelul|short-?ul|videoul|are)(?!\p{L})/gu;
const HC_TEMA =
  /vizualiz|vizion|views|afisar|\bclip|postar|\breel|\bshort|tiktok|insta|youtube|facebook|reclam|campani|comenz|clicuri|\bads\b|secund|cifre|statistic|raport/;
const HC_INTREABA =
  /\?|\b(?:e|ii|este|sunt) (?:bine|ok|mult|putin|normal|slab|rau)|\bcum (?:a|au|imi|mi|merge|merg|sta|stau)\b|\bcare (?:e|a|au|merge|din|dintre)\b|\bmai (?:bun|bine)|\b(?:las|opresc|tin|continui|schimb) |\bcat (?:sa|as)\b|\bce (?:zici|spun|parere|inseamna|fac|zic)\b|\b(?:vezi|uite|citeste|uita te)\b|\bcifre/;
const hcRetea = (f) =>
  /tik ?tok/.test(f)
    ? "tiktok"
    : /insta|\big\b|\breel/.test(f)
      ? "instagram"
      : /you ?tube|\byt\b|\bshorts?\b/.test(f)
        ? "youtube"
        : /facebook|\bfb\b|feisbuc/.test(f)
          ? "facebook"
          : "";
const hcUnde = (f) =>
  /google|cautare|adwords/.test(f)
    ? "google"
    : /tik ?tok/.test(f)
      ? "tiktok"
      : /\bmeta\b|facebook|\bfb\b|insta|ads manager|adset|ad set/.test(f)
        ? "meta"
        : "";
/* „Suma cheltuită: 420 lei”: numele coloanei, nu al reclamei */
const HC_ETICHETA =
  /^[\s\d.,–-]*(?:(?:suma|total\w*|bani|buget\w*|numar(?:ul)?(?: de)?)\s+)?(?:suma|cheltui\w*|consum\w*|amount spent|spent|cost\w*|buget\w*|rezultate|results|comenzi|clicuri|afisari|impresii|vizualizari|reach|zile|lei|ron)[\s(]*(?:cheltuit\w*|zilnic|lei|ron|total\w*)?[\s)=]*$/;
/* cum îi spune omul: ultimele vorbe de dinaintea cifrelor, fără legături */
function hcNume(s) {
  const part =
    String(s || "")
      .split(/[.;:!?\n]|,\s*(?=\p{L})/u)
      .filter((x) => /\p{L}/u.test(x) && !HC_ETICHETA.test(hcFold(x)))
      .pop() || "";
  let t = part.replace(/^[\s,:)–\-|/]+|[\s:=,(–\-|]+$/g, "");
  /* „cu: …; fără: …” sunt chiar numele lor */
  if (/^(?:cu|fără|fara|da|nu)$/i.test(t)) return t;
  for (let i = 0; i < 4; i++)
    t = t
      .replace(
        /^(?:iar|dar|și|si|vs\.?|versus|sau|față de|fata de|uite|am|la|pentru|rezultate|vizualizări|vizualizari|oameni|clicuri|afișări|afisari|de)(?=\s|$)\s*/iu,
        "",
      )
      .replace(
        /\s*(?<!\p{L})(?:au fost|a fost|a avut|au avut|a făcut|a facut|au făcut|au facut|are|au|am|avem|cu|la|din|de|cam|vreo|vizualizări|vizualizari|afișări|afisari|clicuri|comenzi|cheltuit|băgat|bagat|dat|cost|spent)$/iu,
        "",
      )
      .replace(/^[\s,:)–\-|/]+|[\s:=,(–\-|/]+$/g, "");
  return /\p{L}/u.test(t) ? cut(t, 40) : "";
}
/* câți zile are postarea sau cât a rulat reclama; „pe zi” și „în ultimele 7 zile” la reclame sunt altceva */
function hcZile(N, reclama) {
  const x = N.zile.find((x) =>
    reclama
      ? !/(?:dupa|pana|timp de judec\w*)\s*$/.test(x.pre)
      : /(?:de|acum|dupa|are|in|la)\s*(?:vreo |cam )?$/.test(x.pre) ||
        /^\s*(?:vechime|de cand)/.test(x.post),
  );
  if (x) return x.n;
  /* „după o zi”, „într-o săptămână”, „clipul de ieri” */
  const o = /(?:dupa|acum|de|in|intr-)\s*o\s+(zi|saptamana|luna)(?!\p{L})/u.exec(N.F)?.[1],
    day =
      !reclama &&
      /(?:clipul|postarea|reelul|postat\w*|pus\w*)\s+(?:de |din |chiar )?(azi|ieri|alaltaieri|aseara)(?!\p{L})/u.exec(
        N.F,
      )?.[1];
  return o
    ? { zi: 1, saptamana: 7, luna: 30 }[o]
    : day
      ? { azi: 0.5, alaltaieri: 2 }[day] || 1
      : null;
}
const hcPlatit = (f) =>
  /\b(?:(?:nu|n) (?:l |o )?(?:am|a fost|e) (?:mai )?(?:platit|promovat|sponsorizat|dat bani|bagat bani)\w*|fara (?:bani|promovare|reclama)|neplatit\w*|organic\w*)\b/.test(
    f,
  )
    ? false
    : /\b(?:promovat\w*|sponsorizat\w*|boost\w*|am (?:platit|dat bani|bagat bani)|platit\w*)\b/.test(
          f,
        )
      ? true
      : null;

/* „20 din 500 pe pagina A, 38 din 510 pe pagina B”: numele vin după cifre. Se vede din coada ultimei; null când nu e așa.
   L = [unde se termină cifrele fiecăreia, unde încep la următoarea] */
function hcNumeDupa(T, L) {
  const names = L.map(([end, next]) =>
    hcNume(
      T.slice(end, next ?? T.length)
        .split(/[,.;:!?\n]/)[0]
        .replace(/^\s*(?:pe|la)\s+/iu, "")
        .replace(/\s+(?:și|si|iar|vs\.?)\s*$/iu, ""),
    ),
  );
  return L.length > 1 &&
    names.every(
      (x) => x && !/^(?:care|ce|cum|unde|cat|e|ii|este|cand|sa)(?!\p{L})/u.test(hcFold(x)),
    )
    ? names
    : null;
}
/* „40 din 900”, „40 de comenzi la 900 de clicuri”, „din 1.200 au cumpărat 36”, „3% din 1.200” */
function hcPerechi(N) {
  const { T, F, L } = N,
    out = [],
    used = new Set(),
    ends = [],
    /* „36/1200” e o pereche; „500 / 700 / 900” e un șir */
    slash = (i) => !!L[i] && !!L[i + 1] && /^\s*\/\s*$/.test(F.slice(L[i].gata, L[i + 1].at));
  let from = 0;
  for (let i = 0; i < L.length - 1; i++) {
    const [a, b] = [L[i], L[i + 1]],
      mid = F.slice(a.end, b.at);
    if (used.has(i) || a.u === "sec" || b.u === "sec" || a.u === "lei" || b.u === "lei") continue;
    const direct =
        /^[^.;\n\d]{0,45}?(?<!\p{L})din(?:tre|tr-)?\s*(?:cei|cele)?\s*$/u.test(mid) ||
        /* „2.300 / 2.600” sunt mai degrabă două postări decât „câți din câți” */
        (slash(i) &&
          a.n <= 0.3 * b.n &&
          !slash(i - 1) &&
          !slash(i + 1) &&
          hcRol(F, a.at, b.gata) !== "obicei") ||
        (/(?<!\p{L})la\s*$/u.test(mid) && ["o", "c", "r"].includes(a.u) && "vc".includes(b.u || 0)),
      back =
        !direct &&
        /(?<!\p{L})din(?:tre|tr-)?\s*(?:cei|cele)?\s*$/u.test(a.pre) &&
        ["o", "c", "r"].includes(b.u) &&
        b.n < a.n,
      [f, v] = back ? [b, a] : [a, b],
      did = f.u === "pct" ? Math.round((f.n * v.n) / 100) : f.n;
    /* „9 din 10 clienți” e o vorbă, nu o măsurătoare */
    if (!(direct || back) || v.n < 30 || did > v.n || !Number.isInteger(did) || v.u === "pct")
      continue;
    ends.push([b.gata, null]);
    if (ends.length > 1) ends.at(-2)[1] = a.at;
    out.push({
      nume: hcNume(T.slice(from, a.at)),
      [v.u === "c" ? "c" : "v"]: v.n,
      [f.u === "c" && v.u !== "c" ? "c" : f.u === "r" ? "r" : "o"]: did,
      w:
        f.w ||
        HC_FEL_NR.slice(2)
          .map(([, p]) => new RegExp(p).exec(`${mid} | ${F.slice(b.end, b.end + 30)}`)?.[0])
          .find(Boolean) ||
        "",
    });
    used.add(i);
    used.add(i + 1);
    from = b.gata;
    i++;
  }
  const dupa = out[0] && !out[0].nume && hcNumeDupa(T, ends);
  if (dupa) out.forEach((x, i) => (x.nume = dupa[i]));
  return { out, used };
}
/* rânduri cu mai multe feluri de numere: „A: 1.200 afișări, 36 clicuri; B: 1.180 afișări, 55 clicuri” sau un tabel cu cap */
const HC_COL = [
  ["zi", /buget|pe zi|budget/],
  ["cost", /cost\w* (?:pe|per|\/)|cost\/|cpa|cpc|cpm|pret pe|cost per/],
  ["lei", /cheltui|spent|suma|consum|lei|ron|cost|bani|€|\$/],
  ["pct", /%|ctr|rata|procent/],
  ["zile", /zile|days/],
  ...HC_FEL_NR.map(([u, p]) => [u, new RegExp(p)]),
];
function hcTabel(N) {
  const rows = N.T.split("\n"),
    f = N.F.split("\n"),
    cells = (s) =>
      s
        .split(/\t|\||;| {2,}/)
        .map((x) => x.trim())
        .filter(Boolean);
  for (let i = 0; i < rows.length - 1; i++) {
    if (/\d/.test(rows[i])) continue;
    const head = cells(f[i]).map((c) => HC_COL.find(([, re]) => re.test(c))?.[0] || ""),
      kinds = head.filter(Boolean);
    if (kinds.length < 2) continue;
    const out = [];
    for (let j = i + 1; j < rows.length; j++) {
      const c = cells(rows[j]),
        x = { w: "" };
      if (c.length !== head.length && c.length !== head.length - 1) break;
      const off = head.length - c.length;
      c.forEach((v, k) => {
        const u = head[k + off],
          m = new RegExp(`(${HC_NR})\\s*(mii|k|mil)?`, "u").exec(hcFold(v));
        if (u && m && x[u] == null) x[u] = hcVal(m[1], m[2] || "");
        else if (!u && !x.nume) x.nume = cut(v, 40);
      });
      out.push(x);
    }
    const w = cells(f[i])[head.indexOf("o")] || "";
    if (out.length)
      return out
        .map((x) => ({ ...x, w }))
        .filter((x) => !/^total/i.test(x.nume || "") || out.length === 1);
  }
  return [];
}
function hcRanduri(N) {
  const tab = hcTabel(N);
  if (tab.length) return tab;
  const out = [];
  let x = null,
    from = 0;
  for (const n of [...N.L, ...N.zile].sort((a, b) => a.at - b.at)) {
    let u = n.u === "lei" ? hcBan(n, N) : n.u;
    if (!u || u === "sec" || u === "pct") continue;
    const line = x && N.F.slice(x.end, n.at).includes("\n");
    if (!x || x[u] != null || (line && Object.keys(x).length > 5 && hcNume(N.T.slice(x.end, n.at))))
      out.push((x = { nume: hcNume(N.T.slice(from, n.at)), w: "", end: 0 }));
    x[u] = n.n;
    if (u === "o" || u === "r") x.w ||= n.w;
    x.end = from = n.gata;
    if (n.mon) x.mon = n.mon;
  }
  return out;
}
/* un preț în lei poate fi cât s-a cheltuit, cât poate costa o comandă, câți bani sunt pe zi sau pe lună, sau prețul mărfii */
function hcBan(n) {
  const [a, b] = [n.pre, n.post];
  if (
    /^\s*(?:pe|\/|la|per|in fiecare)\s*zi|^\s*zilnic/.test(b) ||
    /(?:pe zi|zilnic)\s*(?::|=)?\s*$/.test(a)
  )
    return "zi";
  if (
    /^\s*(?:buget\s*)?(?:(?:pe|\/|in fiecare|la)\s*lun|lunar)/.test(b) ||
    /(?:pe luna|lunar|luna asta)\s*(?:am|:|=)?\s*(?:vreo |cam )?$/.test(a)
  )
    return "luna";
  if (
    /(?:rama?n\w*|castig\w*|profit\w*|marja|adaos\w*|(?:imi|ne) (?:lasa|aduce|iese|ies|da))[^\d]{0,30}$/.test(
      a,
    ) ||
    /^[^\d,.;]{0,20}(?:profit|castig|imi raman|ramane)(?![^\d,.;]{0,12}\d)/.test(b)
  )
    return "tinta";
  if (
    /(?:comand\w*|client\w*|vanzar\w*|rezultat\w*|programar\w*)[^\d.;\n]{0,25}(?:poate|coste|cost\w*|maxim|cel mult|iese)[^\d.;\n]{0,25}$/.test(
      a,
    ) ||
    /(?:cel mult|maxim|pana la|accept|imi permit|pot plati|dispus\w*)[^\d.;\n]{0,25}$/.test(a) ||
    /(?<!\p{L})(?:comanda|clientul|programarea|cererea)\s*(?:e |este |la |:|=)?\s*$/u.test(a) ||
    (/^\s*(?:(?:pe|\/|de|pentru|la|o)\s*(?:o\s+|fiecare\s+)?(?:comand|client|vanzar|programar)|(?:comanda|clientul|vanzarea|programarea)(?!\p{L}))/u.test(
      b,
    ) &&
      !/cheltui|am dat|bagat/.test(a))
  )
    return "tinta";
  if (/(?:pret\w*|vand\w*|costa|valoare\w*|incasat\w*|incasari)[^\d.;\n]{0,20}$/.test(a))
    return "pret";
  return "lei";
}
/* „îmi permit 60”, „câștig 80 la bucată”: bani și fără „lei” */
const hcPermit = (x) =>
  !x.u &&
  /(?:permit|accept|pot plati|cel mult|castig\w*|raman\w*|ramane)[^\d.;\n]{0,15}$/.test(x.pre);
/* din câte clicuri iese o comandă: „o comandă din 50 de clicuri”, „40 de comenzi din 900 de clicuri”, „cumpără 2%” */
function hcDinClicuri(N) {
  const { F, L } = N,
    P = hcPerechi(N).out.find((x) => x.c && x.o);
  if (P) return Math.round((10 * P.c) / P.o) / 10;
  const c = L.find(
    (x) => x.u === "c" || /^\s*(?:de\s+)?(?:vizit|oameni|persoane)/.test(F.slice(x.end)),
  );
  if (c && /(?:\bo|1|\bun)\s+(?:comand|vanzar|client|programar|cerer)/.test(F.replace(/\s+/g, " ")))
    return c.n;
  const p = L.find((x) => x.u === "pct");
  return p && p.n > 0 && p.n <= 50 && /cumpar|comand|conver/.test(`${p.pre} ${p.post}`)
    ? Math.round(1000 / p.n) / 10
    : null;
}

/* fiecare cititor întoarce { fel, …, rest: câte numere nu și-au găsit locul } sau null */
function hcCitBuget(N) {
  const d = { fel: "buget", tinta: null, luna: null, zi: null, clicuri: hcDinClicuri(N) };
  let rest = 0;
  /* „am 3000 pe lună”: la o întrebare despre buget, sunt bani */
  for (const n of N.L.filter(
    (x) =>
      x.u === "lei" ||
      (!x.u && (/^\s*(?:pe|\/|in fiecare)\s*(?:zi|luna)/.test(x.post) || hcPermit(x))),
  )) {
    let k = hcBan(n);
    if (k === "lei")
      k = /buget|\bam\b|pun|bag|dau|\bda\b|investe/.test(n.pre.split(/[?.!\n]/).at(-1))
        ? "luna"
        : d.tinta == null
          ? ""
          : "luna";
    if (k === "pret") continue;
    if (k && d[k] == null) d[k] = n.n;
    else rest++;
    d.mon ||= n.mon;
  }
  if (d.zi != null) d.luna = null;
  /* pensiunea are rezervări, dentistul programări: le spun cum le spune el */
  d.ce =
    /(?<!\p{L})(?:comand|client|rezerv|programar|cerer|vanzar|inscri)\p{L}*/u.exec(N.F)?.[0] ||
    "comenzi";
  return { ...d, unde: hcUnde(N.F), rest, are: d.tinta != null || d.luna != null || d.zi != null };
}
function hcCitReclame(N) {
  const tab = hcTabel(N).length,
    R = hcRanduri(N).filter((x) => x.lei != null && (x.o != null || x.c != null || x.v != null)),
    all = hcRanduri(N),
    one = (k) => all.map((x) => x[k]).find((x) => x != null) ?? null,
    zile = hcZile(N, true);
  if (!R.length) return null;
  return {
    fel: "reclame",
    unde: hcUnde(N.F),
    mon: N.L.find((x) => x.mon)?.mon || "lei",
    /* „au sunat 4” și „11 programări” sunt lucruri diferite; la un loc sunt doar rezultate */
    ce: R.every((x) => x.o == null)
      ? "clicuri"
      : new Set(R.map((x) => x.w && hcCe(x.w)[1]).filter(Boolean)).size === 1
        ? R.map((x) => x.w).find(Boolean)
        : "",
    tinta:
      one("tinta") ??
      N.L.find((x) => (x.u === "lei" ? hcBan(x) === "tinta" : hcPermit(x)))?.n ??
      null,
    randuri: R.map((x) => ({ ...x, zile: x.zile ?? zile })),
    /* un rând fără comenzi scrise nu înseamnă zero comenzi */
    rest:
      R.length !== all.filter((x) => x.lei != null).length
        ? 1
        : tab
          ? 0
          : N.L.filter((x) => !x.u && !hcPermit(x)).length,
  };
}
function hcCitDin(N) {
  const P = hcPerechi(N);
  let R = P.out;
  if (!R.length)
    R = hcRanduri(N).filter((x) => [x.v, x.c, x.o, x.r].filter((v) => v != null).length > 1);
  R = R.filter((x) => (x.v ?? x.c) >= 30);
  if (!R.length) return null;
  /* „12 comenzi din 800 de clicuri, în martie 20 din 790”: și a doua e tot din clicuri */
  const clic = R.find((x) => x.c != null && x.o != null && x.v == null);
  if (P.out.length && clic)
    R = R.map((x) =>
      x.c == null && x.o != null && !x.w ? { nume: x.nume, c: x.v, o: x.o, w: "" } : x,
    );
  /* statistici copiate cu tot cu aprecieri: „e bine?” e despre vizualizări */
  if (!P.out.length && R.length === 1 && R[0].v != null && R[0].c == null && R[0].o == null) {
    if (N.L.some((x) => !x.u)) return null;
    return {
      fel: "postare",
      acum: R[0].v,
      baza: [],
      retea: hcRetea(N.F),
      zile: hcZile(N),
      platit: hcPlatit(N.F),
      rest: 0,
    };
  }
  return {
    fel: "din",
    randuri: R,
    ce: R.map((x) => x.w).find(Boolean) || "",
    retea: hcRetea(N.F),
    zile: hcZile(N),
    rest: N.L.filter(
      (x, i) =>
        !hcTabel(N).length &&
        !P.used.has(i) &&
        !["lei", "pct"].includes(x.u) &&
        (P.out.length || !x.u),
    ).length,
  };
}
/* „la 3 secunde 62%, la 10: 30%, la final 12%” */
function hcCitCurba(N) {
  if (!N.L.some((x) => x.u === "sec")) return null;
  const end = [...N.F.matchAll(/(?:final|sfarsit|capat)\w*/g)].map((m) => ({
      at: m.index,
      u: "sec",
      n: -1,
    })),
    text =
      /(?:^|\n)\s*(?:textul|text|scriptul|script|ce spun|ce se spune)[^:\n]{0,30}:\s*([^]{20,})$|[„"“]([^”"]{60,})[”"]/i.exec(
        N.T,
      ),
    till = text ? text.index : Infinity,
    pct = N.L.filter((x) => x.u === "pct" && x.at < till),
    dur = N.L.find(
      (x) =>
        x.u === "sec" &&
        /(?:clip\w*|video\w*|reel\w*|short\w*)\s+(?:e |are |de |a avut |tine )*(?:vreo |cam )?$|(?:dureaza|durata|lung\w*|lungime\w*)[^\d]{0,12}$/.test(
          x.pre,
        ),
    ),
    /* „la secunda 2: 80%, la 3: 62%”: secunda se spune o singură dată */
    bare = N.L.filter(
      (x, i) => !x.u && N.L[i + 1]?.u === "pct" && /(?:^|[,;\s])(?:la|dupa|in)?\s*$/.test(x.pre),
    ),
    sec = [...N.L.filter((x) => x.u === "sec" && x !== dur), ...bare, ...end]
      .filter((x) => x.at < till)
      .sort((a, b) => a.at - b.at);
  if (pct.length < 2 || sec.length !== pct.length) return null;
  const own =
      [...N.F.matchAll(HC_OBICEI)].find((m) => pct.some((p) => p.at < m.index))?.index ?? Infinity,
    P = sec.map((s, i) => [
      s.n < 0 ? dur?.n || -1 : s.n,
      pct[i].n,
      Math.min(s.at, pct[i].at) > own,
    ]),
    v = N.L.find((x) => x.u === "v");
  return {
    fel: "curba",
    curba: P.filter((x) => !x[2]).map(([s, r]) => [s, r]),
    lui: P.filter((x) => x[2]).map(([s, r]) => [s, r]),
    durata: dur?.n || null,
    vazut: v?.n ?? null,
    spus: text ? (text[1] || text[2]).trim() : "",
    retea: hcRetea(N.F),
    rest: 0,
  };
}
/* ultimul semn de dinaintea unui număr: cum face de obicei sau cum a făcut asta */
function hcRol(F, at, end) {
  const pre = F.slice(0, at),
    last = (re, s) => [...s.matchAll(re)].at(-1),
    [o, a] = [last(HC_OBICEI, pre), last(HC_ACUM, pre)],
    /* „fac” din „a fac(ut)” nu se confundă: ambele cer cuvinte întregi */
    pos = (m) => (m ? m.index + m[0].length : -1);
  if (o || a) return pos(o) >= pos(a) ? "obicei" : "acum";
  const next = F.slice(end, end + 40).split(/[\d\n]/)[0];
  return next.search(HC_OBICEI) >= 0 ? "obicei" : "";
}
function hcCitVazut(N) {
  const { T, F } = N,
    /* fără nicio vizualizare pomenită, aprecierile sau trimiterile se judecă la fel */
    say = !N.L.some((x) => x.u === "v") && N.L.find((x) => x.u === "r" || x.u === "o"),
    L = N.L.filter((x) => !x.u || x.u === (say ? say.u : "v")),
    /* „la 18 sau la 20?” și „de 15 sau de 30?” nu spun ce a făcut o postare; „a făcut 1.200” și „1.200 de vizualizări”, da */
    made =
      L.some((x) => x.u || x.n >= 1000) ||
      /vizualiz|vizion|views/.test(F) ||
      L.some((x) =>
        /(?<!\p{L})(?:facut|strans|avut|ajuns|luat|scos|prins|are|au|fac|scot)(?!\p{L})/u.test(
          x.pre,
        ),
      ),
    rest = N.L.filter((x) => ["c", "o", "sec"].includes(x.u) && !L.includes(x)).length,
    base = {
      retea: hcRetea(F),
      zile: hcZile(N),
      platit: hcPlatit(F),
      rest,
      ...(say ? { ce: say.w } : {}),
    };
  if (!L.length) return null;
  /* numere puse unul după altul fac un șir */
  const runs = [];
  L.forEach((x, i) => {
    const p = L[i - 1],
      mid =
        p &&
        F.slice(p.gata, x.at).replace(/(?<!\p{L})(?:si|apoi|de|vizualizari|views)(?!\p{L})/gu, " ");
    if (p && /^[\s,;/&+|–-]*$/.test(mid)) runs.at(-1).v.push(x);
    else runs.push({ v: [x], pre: T.slice(p ? p.gata : 0, x.at) });
  });
  for (const r of runs) {
    r.nume = hcNume(r.pre);
    r.rol = hcRol(F, r.v[0].at, r.v.at(-1).gata);
    r.n = r.v.map((x) => x.n);
  }
  const dupa =
    !runs[0].nume &&
    runs.every((r) => r.n.length > 1) &&
    hcNumeDupa(
      T,
      runs.map((r, i) => [r.v.at(-1).gata, runs[i + 1]?.v[0].at]),
    );
  if (dupa) runs.forEach((r, i) => (r.nume = dupa[i]));
  /* „între 500 și 900” e un obicei cu două capete */
  const list = runs.filter((r) => r.n.length > 1),
    ones = runs.filter((r) => r.n.length === 1);
  /* același nume pe mai multe rânduri: „cu muzică 1200 / fără 700 / cu muzică 900 / fără 650” */
  const by = new Map();
  for (const r of runs) {
    const k = simplu(r.nume);
    if (k) by.set(k, { nume: r.nume, v: [...(by.get(k)?.v || []), ...r.n] });
  }
  const same = [...by.values()].filter((g) => g.v.length > 1);
  if (same.length > 1 && same.reduce((s, g) => s + g.v.length, 0) === L.length)
    return { fel: "doua", grupe: same, ...base };
  if (list.length > 1 && !ones.length && list.every((r) => r.nume))
    return { fel: "doua", grupe: list.map((r) => ({ nume: r.nume, v: r.n })), ...base };
  if (!made && L.length < 6) base.rest++;
  if (list.length > 1 && !ones.length)
    return { fel: "doua", grupe: list.map((r) => ({ nume: r.nume, v: r.n })), ...base };
  if (list.length === 1 && ones.length === 1)
    return { fel: "postare", acum: ones[0].n[0], baza: list[0].n, ...base };
  if (list.length === 1 && !ones.length) {
    const n = list[0].n;
    /* „de obicei fac între 500 și 900” fără nimic de judecat */
    if (n.length < 3)
      return { fel: "doua", grupe: n.map((v) => ({ nume: "", v: [v] })), ...base, rest: 1 };
    /* „e bine ultimul?” întreabă de ultimul scris, nu de cel mai bun; „în ultima lună” e doar o perioadă */
    if (HC_ULTIMUL.test(F))
      return { fel: "postare", acum: n.at(-1), baza: n.slice(0, -1), ...base };
    return { ...hcCelBun(n.map((v) => [v, ""])), ...base };
  }
  if (!list.length && ones.length === 1)
    return { fel: "postare", acum: ones[0].n[0], baza: [], ...base };
  if (!list.length && ones.length === 2) {
    const [a, b] = ones,
      /* „800 de obicei, 12.000 la asta”: „de obicei” e al primului */
      lipit = F.slice(a.v[0].gata, b.v[0].at).split(/[,;.\n]/);
    if (a.rol === "obicei" && lipit.length > 1 && lipit.slice(1).join(" ").search(HC_OBICEI) < 0)
      b.rol = b.rol && lipit[0].search(HC_OBICEI) >= 0 ? "acum" : b.rol;
    if (a.rol === "obicei" && b.rol !== "obicei")
      return { fel: "postare", acum: b.n[0], baza: a.n, ...base };
    if (b.rol === "obicei") return { fel: "postare", acum: a.n[0], baza: b.n, ...base };
    return { fel: "doua", grupe: ones.map((r) => ({ nume: r.nume, v: r.n })), ...base };
  }
  if (!list.length && ones.length > 2 && ones.every((r) => r.nume))
    return { ...hcCelBun(ones.map((r) => [r.n[0], r.nume])), ...base };
  return { fel: "postare", acum: null, baza: [], ...base, rest: 9 };
}
/* „instagram 1200, tiktok 5400”: numele sunt rețele, deci nu se compară postările între ele */
const hcMaiMulteRetele = (names) =>
  new Set(names.map((x) => hcRetea(hcFold(x))).filter(Boolean)).size > 1;
const HC_ULTIMUL =
  /(?<!\p{L})ultim(?:ul|u|a)(?!\p{L})(?!\s+(?:saptaman|lun|zi|vreme|perioad|an(?!\p{L})|ora|parte))/u;
/* dintr-o listă fără nimic ales: cea mai bună, față de celelalte */
function hcCelBun(P) {
  const top = P.reduce((a, b) => (b[0] > a[0] ? b : a));
  return {
    fel: "postare",
    ales: true,
    ...(hcMaiMulteRetele(P.map((x) => x[1])) ? { retele: true } : {}),
    acum: top[0],
    nume: top[1],
    baza: P.filter((x) => x !== top).map((x) => x[0]),
  };
}
const HC_CERE_BUGET =
  /\bcat (?:sa |ar trebui sa |as )?(?:pun|bag|dau|investesc|aloc|cheltui|cheltuiesc)\b|\bce buget\b|\bcat buget\b|\bbuget(?:ul)?\b.{0,40}\?|\bcati bani (?:sa|imi|ar)\b/;
/* „m-a sunat unu”, „s-au vândut 3 bilete”: cine vine cântărește mai mult decât câți au văzut, deci nu e nici a doua postare, nici
   un număr de pierdut */
const HC_VENIT = (() => {
  const nr = `(\\d{1,4}(?![\\d.,]*\\d)|${Object.keys(HC_UNU).join("|")})(?!\\p{L})(?: singur\\p{L}*)?`,
    doar = "\\s+(?:(?:doar|numai|vreo|cam|deja)\\s+)*",
    verb = (v) => `(?:a|au)\\s+(?:mai\\s+)?(?:${v})`,
    re = (x) => new RegExp(`(?<!\\p{L})${x}`, "u");
  return [
    ["sunat", re(`m[- ]?${verb("sunat|cautat|contactat")}${doar}${nr}`)],
    ["sunat", re(`${nr}(?:\\s+\\p{L}+){0,2}\\s+m[- ]?${verb("sunat|cautat|contactat")}(?!\\p{L})`)],
    ["scris", re(`mi[- ]?${verb("scris")}${doar}${nr}`)],
    ["scris", re(`${nr}(?:\\s+\\p{L}+){0,2}\\s+mi[- ]?${verb("scris")}(?!\\p{L})`)],
    [
      "vandut",
      re(
        `(?:s[- ]?(?:a|au) vandut|am vandut|au cumparat|au comandat)${doar}${nr}(?:\\s+(?:de\\s+)?(?:bilet|bucat|produs)\\p{L}*)?`,
      ),
    ],
  ];
})();
function hcVenit(text) {
  const f = hcFold(String(text ?? ""));
  for (const [k, re] of HC_VENIT) {
    const m = re.exec(f),
      n = m && (HC_UNU[m[1]] ?? +m[1]);
    if (n > 0) return { k, n, at: m.index, end: m.index + m[0].length };
  }
  return null;
}
function hcVenitSpus(v) {
  if (!v) return "";
  const { k, n } = v,
    unu = n === 1;
  if (k === "vandut")
    return `Ai vândut deja ${unu ? "una" : hnRo(n)}, și asta cântărește mai mult decât câți au văzut. Întreabă ${unu ? "cumpărătorul ce l-a hotărât" : "cumpărătorii ce i-a hotărât"} și pornește de acolo postarea următoare.`;
  const cine = unu ? "un om" : `${hnRo(n)} ${de(n)}oameni`,
    fapt =
      k === "sunat" ? (unu ? "Te-a sunat" : "Te-au sunat") : unu ? "Ți-a scris" : "Ți-au scris";
  return `${fapt} ${cine}, și asta cântărește mai mult decât vizualizările. ${unu ? "Răspunde-i repede și întreabă-l ce l-a făcut" : "Răspunde-le repede și întreabă-i ce i-a făcut"} să te caute: de acolo pornești postarea următoare.`;
}
/* ce spun numerele din mesaj; sigur = toate și-au găsit locul, deci nu mai are ce citi un AI */
function hcCiteste(text, fel = "") {
  const got = hcCiteste1(text, fel),
    v = (!got.d || ["postare", "doua"].includes(got.d.fel)) && hcVenit(text);
  if (!v) return got;
  /* fără vorbele despre cei care au venit, rămâne o singură postare, cu vizualizările ei */
  const fara = hcCiteste1(`${text.slice(0, v.at)} ${text.slice(v.end)}`, fel);
  return fara.d?.fel === "postare" && fara.d.acum > v.n
    ? { ...fara, d: { ...fara.d, venit: { k: v.k, n: v.n } } }
    : got;
}
function hcCiteste1(text, fel = "") {
  const N = hcNumere(text),
    f = simplu(text),
    money = N.L.some((x) => x.u === "lei"),
    ads =
      /reclam|campani|\bads?\b|cheltui|\bspent\b|set(?:ul|uri)?\b|promov|sponsor|boost/.test(f) ||
      /\b(?:am |au |a )?(?:dat|bagat|bagati|pus|platit)\b[^.?!\n]{0,30}\b(?:pe|in|la) (?:facebook|fb|insta\w*|tik ?tok|google|meta)\b/.test(
        f,
      ),
    ask = HC_CERE_BUGET.test(f),
    T = {
      buget: () => (ask || fel === "buget") && hcCitBuget(N),
      reclame: () => money && (ads || fel === "reclame") && hcCitReclame(N),
      curba: () => hcCitCurba(N),
      /* „12.430 de vizualizări, 310 aprecieri, de obicei fac 3.000”: întrebarea e despre vizualizări */
      din: () =>
        !(
          !hcPerechi(N).out.length &&
          N.L.filter((x) => x.u === "v").length > 1 &&
          N.L.some((x) => x.u === "v" && hcRol(N.F, x.at, x.gata) === "obicei")
        ) && hcCitDin(N),
      vazut: () => !(money && ads) && hcCitVazut(N),
    },
    want = { postare: "vazut", doua: "vazut" }[fel] || fel,
    d = [want, ...Object.keys(T)].reduce((got, k) => got || (T[k] && T[k]()) || null, null);
  if (!d) return { d: null, sigur: false, tema: HC_TEMA.test(f) };
  const { rest, are, ...x } = d,
    good = hcDate({ ...x, unde: x.unde || (x.fel === "reclame" ? hcUnde(f) : "") });
  return {
    d: good,
    sigur:
      !!good &&
      !rest &&
      are !== false &&
      !hcNecitit(N.T) &&
      (x.fel !== "doua" || x.grupe.length === 2 || x.grupe.every((g) => g.v.length > 1)) &&
      (x.fel !== "reclame" || x.randuri.every((r) => r.o != null)),
    tema: HC_TEMA.test(f) || N.L.some((n) => n.u === "v"),
    are,
  };
}

/* ---------- numerele, verificate ---------- */
/* Din AI, din bază sau din text vine orice; de aici ies doar numere în limitele lor și nume scurte. null = nu e nimic de judecat. */
function hcDate(x) {
  if (!isObj(x)) return null;
  const nr = (v, a = 0, b = 1e10) => {
      const n = typeof v === "string" ? fnum(v.replace(/(\d)\.(?=\d{3}\b)/g, "$1")) : fnum(v);
      return n != null && n >= a && n <= b ? n : null;
    },
    int = (v, a, b) => {
      const n = nr(v, a, b);
      return n == null ? null : Math.round(n);
    },
    name = (v) =>
      cut(txtOf(typeof v === "number" ? String(v) : v) || "", 40).replace(/[„”"<>]/g, ""),
    list = (L, n = 40) =>
      (Array.isArray(L) ? L : [])
        .map((v) => int(v))
        .filter((v) => v != null)
        .slice(0, n),
    curve = (L) => {
      const seen = new Map();
      for (const p of Array.isArray(L) ? L : []) {
        const [s, r] = Array.isArray(p) ? p : isObj(p) ? [p.s, p.r] : [],
          a = nr(s, -1, 7200),
          b = nr(r, 0, 100);
        if (a != null && b != null) seen.set(a, b);
      }
      return [...seen].sort((a, b) => a[0] - b[0]).slice(0, 240);
    },
    fel = String(x.fel || ""),
    out = cut(txtOf(x.afara) || "", 90),
    d = {
      ...(out ? { afara: out } : {}),
      fel,
      retea: Object.hasOwn(HC_RETEA, x.retea || "") ? x.retea : "",
      zile: nr(x.zile, 0, 3650),
      platit: typeof x.platit === "boolean" ? x.platit : null,
      ...(x.poza ? { poza: true } : {}),
      ...(txtOf(x.lipsa) ? { lipsa: cut(x.lipsa, 60) } : {}),
    };
  if (x.gol && Object.hasOwn(HC_FELURI, fel)) return { ...d, gol: true };
  /* la postări se numără vizualizări, dacă nu scrie aprecieri, trimiteri sau chiar comenzi */
  if (["postare", "doua"].includes(fel)) {
    const ce = hcFold(String(x.ce || ""));
    if (ce && !/vizual|vizion|view|afis/.test(ce) && HC_CE.some(([re]) => re.test(ce)))
      d.ce = hcCe(ce)[1];
  }
  if (fel === "postare") {
    const acum = int(x.acum);
    return acum == null
      ? null
      : {
          ...d,
          acum,
          baza: list(x.baza),
          ...(x.ales ? { ales: true } : {}),
          ...(["sunat", "scris", "vandut"].includes(x.venit?.k) && int(x.venit.n, 1, 9999)
            ? { venit: { k: x.venit.k, n: int(x.venit.n, 1, 9999) } }
            : {}),
          ...(x.ales && x.retele ? { retele: true } : {}),
          nume: name(x.nume),
        };
  }
  if (fel === "doua") {
    const grupe = hObjs(x.grupe)
      .map((g) => ({ nume: name(g.nume), v: list(g.v) }))
      .filter((g) => g.v.length)
      .slice(0, 6);
    return grupe.length > 1 ? { ...d, grupe } : null;
  }
  if (fel === "din") {
    const randuri = hObjs(x.randuri)
      .map((r) => ({
        nume: name(r.nume),
        ...Object.fromEntries(["v", "c", "o", "r"].map((k) => [k, int(r[k])])),
      }))
      .filter((r) => hcPas(r).some(([f, v]) => f != null && v > 0 && f <= v))
      .slice(0, 8);
    /* la un singur rând, numele nu deosebește nimic */
    if (randuri.length === 1) randuri[0].nume = "";
    return randuri.length ? { ...d, randuri, ce: hcCe(x.ce)[1] } : null;
  }
  if (fel === "curba") {
    const durata = nr(x.durata, 1, 7200),
      [now, own] = [curve(x.curba), curve(x.lui)],
      /* „la final”, fără să știm cât ține clipul: -1 sau un 0 la care sunt cei mai puțini; îl punem după ultima secundă știută.
         Un 0 cu 97 din 100, dintr-un grafic, e începutul și cade. */
      low = Math.min(...now.filter(([t]) => t > 0).map((p) => p[1]), 100),
      last = ([t, r]) => t < 0 || (t === 0 && r < 100 && r <= low),
      capat =
        nr(x.capat, 1, 14400) ??
        ([...now, ...own].some(last) && !durata
          ? 2 * Math.max(15, ...[...now, ...own].map((p) => p[0]))
          : null),
      fix = (L) =>
        [...new Map(L.map((p) => (last(p) ? [durata || capat, p[1]] : p)))]
          .filter(([t]) => t > 0)
          .sort((p, q) => p[0] - q[0]),
      curba = fix(now);
    return curba.length > 1
      ? {
          ...d,
          curba,
          lui: fix(own),
          durata,
          ...(capat ? { capat } : {}),
          vazut: int(x.vazut),
          spus: cut2(String(x.spus ?? ""), 2500),
        }
      : null;
  }
  const mon = Object.hasOwn(HC_DOLAR, x.mon || "") ? x.mon : "lei",
    unde = Object.hasOwn(HC_UNDE, x.unde || "") ? x.unde : "",
    tinta = nr(x.tinta, 0.01, 1e6);
  if (fel === "reclame") {
    const randuri = hObjs(x.randuri)
      .map((r) => ({
        nume: name(r.nume),
        lei: nr(r.lei, 0.01),
        zile: nr(r.zile, 0, 3650),
        ...Object.fromEntries(["o", "c", "v"].map((k) => [k, int(r[k])])),
      }))
      .filter((r) => r.lei != null && (r.o != null || r.c != null))
      .slice(0, 12);
    if (randuri.length === 1) randuri[0].nume = "";
    /* prețul spus mai devreme în discuție, la campania asta: arată cât din el ia reclama */
    const pret = nr(x.pret, 1, 1e7);
    return randuri.length
      ? {
          ...d,
          randuri,
          tinta,
          mon,
          unde,
          ce: hcCe(x.ce)[1],
          ...(pret ? { pret } : {}),
          ...(x.numarat === true ? { numarat: true } : {}),
        }
      : null;
  }
  if (fel === "buget")
    return {
      ...d,
      tinta,
      luna: nr(x.luna, 1, 1e8),
      zi: nr(x.zi, 0.5, 1e7),
      clicuri: nr(x.clicuri, 1, 1e5),
      mon,
      ce: /rezultat/.test(hcCe(x.ce)[1]) ? "comenzi" : hcCe(x.ce)[1],
      unde,
    };
  return null;
}
/* pe care pas se judecă: comenzi din clicuri, comenzi din câți au văzut, clicuri sau reacții din câți au văzut */
const hcPas = (r) => [
  [r.o, r.c, "clicuri"],
  [r.o, r.v, "oameni"],
  [r.c, r.v, "oameni"],
  [r.r, r.v, "oameni"],
];

/* ---------- socoteala ---------- */
/* Mann–Whitney exact, în ambele părți, și când sunt numere egale: din toate felurile în care s-ar fi putut împărți aceleași
   postări în două grămezi, câte arată o diferență măcar la fel de mare. */
function hcMW(A, B) {
  const all = [...A.map((v) => [v, 1]), ...B.map((v) => [v, 0])].sort((x, y) => x[0] - y[0]),
    N = all.length,
    m = A.length,
    rank = [];
  for (let i = 0; i < N;) {
    let j = i;
    while (j < N && all[j][0] === all[i][0]) j++;
    /* locul dublat, ca egalele să aibă număr întreg */
    for (let k = i; k < j; k++) rank[k] = i + 1 + j;
    i = j;
  }
  const obs = rank.reduce((s, r, i) => s + (all[i][1] ? r : 0), 0),
    mid = m * (N + 1),
    far = Math.abs(obs - mid),
    top = rank.reduce((a, b) => a + b, 0),
    ways = Array.from({ length: m + 1 }, () => new Float64Array(top + 1));
  ways[0][0] = 1;
  for (const r of rank)
    for (let k = m; k > 0; k--) for (let s = top; s >= r; s--) ways[k][s] += ways[k - 1][s - r];
  let hit = 0,
    sum = 0;
  ways[m].forEach((w, s) => {
    sum += w;
    if (Math.abs(s - mid) >= far - 1e-9) hit += w;
  });
  return { castiga: obs / 2 - (m * (m + 1)) / 2, perechi: m * B.length, p: hit / sum };
}
/* cu atâtea și atâtea postări, cât de rar poate ieși din noroc cel mai bun rezultat cu putință */
const hcMinim = (a, b) => {
  let c = 1;
  for (let i = 1; i <= Math.min(a, b); i++) c = (c * (a + b - i + 1)) / i;
  return Math.min(1, 2 / c);
};
/* cât sar postările, pe scara „de câte ori”; sub vreo 8 numere nu știm bine, deci nu-l credem prea liniștit */
function hcSar(groups) {
  const off = groups.flatMap((L) => {
    const g = L.map((v) => Math.log10(Math.max(v, 1))),
      m = median(g);
    return L.length > 1 ? g.map((v) => Math.abs(v - m)) : [];
  });
  return Math.max(off.length < 8 ? 0.3 : 0.15, 1.4826 * (median(off) || 0));
}
/* câte postări de fiecare fel ca să vezi, de vreo 3 ori din 4, o diferență de „ori” */
const hcCate = (s, ori) =>
  Math.max(HC_PARTE.sigur, Math.ceil(2 * ((3.2 * s) / Math.log10(ori)) ** 2));
/* între câte comenzi putea ieși, la fel de bine, din noroc (Poisson, 95 din 100) */
function hcPoisson(k) {
  const cdf = (l, n) => {
      let t = Math.exp(-l),
        s = t;
      for (let i = 1; i <= n; i++) s += t *= l / i;
      return n < 0 ? 0 : s;
    },
    find = (ok) => {
      let [a, b] = [0, k + 20 + 6 * Math.sqrt(k)];
      for (let i = 0; i < 60; i++) {
        const m = (a + b) / 2;
        if (ok(m)) a = m;
        else b = m;
      }
      return a;
    };
  if (k > 500) return [k - 1.96 * Math.sqrt(k), k + 1.96 * Math.sqrt(k)];
  return [k ? find((l) => 1 - cdf(l, k - 1) < 0.025) : 0, find((l) => cdf(l, k) > 0.025)];
}
/* când ai de obicei „m”, câte pot veni într-o zi din pură întâmplare: marginile dincolo de care ajungi de 2–3 ori din 100 */
function hcObisnuit(m) {
  if (m > 500) return [Math.floor(m - 1.96 * Math.sqrt(m)), Math.ceil(m + 1.96 * Math.sqrt(m))];
  let t = Math.exp(-m),
    sum = t,
    k = 0,
    lo = null;
  for (;;) {
    if (lo == null && sum > 0.025) lo = k;
    if (sum >= 0.975) return [lo, k];
    k++;
    sum += t *= m / k;
  }
}
/* două seturi de reclame: comenzile se împart cum s-au împărțit banii? Binomial exact, în ambele părți */
function hcBanii(a, b) {
  const n = a.o + b.o,
    q = a.lei / (a.lei + b.lei);
  if (!n || !(q > 0 && q < 1)) return 1;
  /* la numere uriașe împărțim totul la fel; răspunsul rămâne de partea prudentă */
  if (n > 2e5)
    return hcBanii(
      { ...a, o: Math.round((a.o * 2e5) / n) },
      { ...b, o: Math.floor((b.o * 2e5) / n) },
    );
  const lg = [0];
  for (let i = 1; i <= n; i++) lg[i] = lg[i - 1] + Math.log(i);
  const p = (k) =>
      Math.exp(lg[n] - lg[k] - lg[n - k] + k * Math.log(q) + (n - k) * Math.log(1 - q)),
    at = p(a.o) * (1 + 1e-9);
  let s = 0;
  for (let k = 0; k <= n; k++) if (p(k) <= at) s += p(k);
  return Math.min(1, s);
}

/* ---------- ce se poate spune, ce nu, ce faci mâine ---------- */
const hcCat = (n, [one, many]) =>
  n === 1
    ? `${/^(?:clic|client|telefon|răspuns|mesaj|comentariu|rezultat)$/.test(one) ? "un" : "o"} ${one}`
    : `${hnRo(n)} ${de(n)}${many}`;
const hcLei = (d, x) =>
  `${x < 10 && x % 1 ? x.toFixed(2).replace(".", ",") : hnRo(x)} ${x >= 10 ? de(Math.round(x)) : ""}${Math.round(x * 100) === 100 ? { lei: "leu", dolari: "dolar" }[d.mon] || d.mon : d.mon}`;
const hcOri = (r) => `de ${hnRo(r, r < 10 ? 1 : 0)} ${de(r)}ori`;
const hcZi = (n) => (n <= 1 ? "o zi" : `${hnRo(n)} ${de(n)}zile`);
/* „din noroc iese așa de 9 ori din 100” */
const hcNoroc = (p) => {
  const n = Math.max(1, Math.round(100 * p));
  return p < 0.005
    ? "mai rar de o dată din 100"
    : n === 1
      ? "cam o dată din 100"
      : `cam de ${n} ${de(n)}ori din 100`;
};
const hcQ = (s) => `„${s}”`;
const HC_ORD = [
  "prima",
  "a doua",
  "a treia",
  "a patra",
  "a cincea",
  "a șasea",
  "a șaptea",
  "a opta",
  "a noua",
  "a zecea",
  "a unsprezecea",
  "a douăsprezecea",
];
/* „prima” și „al treilea” nu sunt nume, deci nu stau între ghilimele */
const hcCine = (x, i) =>
  !x.nume
    ? HC_ORD[i] || `nr. ${i + 1}`
    : /^(?:prim(?:a|ul)|al? \p{L}+(?:a|lea)|unul|una|cealaltă|celălalt|ultim(?:a|ul))$/iu.test(
          x.nume,
        )
      ? x.nume.toLowerCase()
      : hcQ(x.nume);

/* comenzi, cereri sau mesaje, lângă câte vin de obicei: numere mici, care sar singure cu câteva în sus și în jos */
const HC_RARE = [
  "comenzi",
  "vânzări",
  "clienți",
  "cereri",
  "programări",
  "rezervări",
  "înscrieri",
  "mesaje",
  "telefoane",
  "răspunsuri",
];
function hcJCate(d) {
  const { acum, baza, ce } = d,
    m = median(baza),
    [lo, hi] = hcObisnuit(m),
    up = acum > m,
    /* de câte ori din 100 ar ieși din noroc, dacă obiceiul lui e chiar cât spune */
    out = acum > hi || acum < lo,
    maybe = !out && Math.abs(acum - m) >= 1.3 * Math.sqrt(Math.max(m, 1));
  return {
    h: out
      ? `${up ? "E mai mult" : "E mai puțin"} decât de obicei: ${hnRo(acum)} față de ${hnRo(m)}.`
      : maybe
        ? `Pare ${up ? "mai mult" : "mai puțin"} decât de obicei, dar poate fi și noroc.`
        : "E ca de obicei.",
    pot: [
      `Când ai de obicei ${hnRo(m)} ${de(m)}${ce}, din întâmplare pot veni oricâte între ${hnRo(lo)} și ${hnRo(hi)}.`,
    ],
    nu: ["De unde vin: că s-au potrivit în timp cu o postare nu înseamnă că au venit de la ea."],
    maine:
      "Întreabă pe fiecare de unde a aflat de tine și notează. Într-o săptămână știi mai mult decât din orice statistică.",
    cum: [`Numerele mici sar singure: la ${hnRo(m)}, câteva în plus sau în minus sunt obișnuite.`],
  };
}
function hcJPostare(d) {
  if (HC_RARE.includes(d.ce) && d.baza.length) return hcJCate(d);
  if (d.retele) {
    const J = HC_PRAG.scara.jumatate;
    return {
      h: `Cele mai multe sunt pe ${hcCine(d, 0)}, dar asta nu spune unde merită să postezi.`,
      pot: [
        `Un clip obișnuit face oricum altceva pe fiecare rețea: jumătate au sub ${hnRo(J.tiktok)} pe TikTok, ${hnRo(J.instagram)} pe Instagram, ${hnRo(J.youtube)} pe Shorts și ${hnRo(J.facebook)} pe Facebook.`,
      ],
      nu: ["De pe care rețea îți vin clienții: vizualizările nu o arată."],
      maine:
        "Întreabă fiecare client nou unde te-a văzut și notează. În două săptămâni ai răspunsul.",
      cum: ["Compar numai postări de pe aceeași rețea."],
      prag: ["scara"],
    };
  }
  const { acum, baza, ales } = d,
    n = baza.length,
    m = median(baza),
    net = HC_RETEA[d.retea],
    until = HC_PRAG.varsta.zile[d.retea] ?? 7,
    early = d.zile != null && d.zile < until,
    ten = `Scrie-mi ${d.ce ? `câte ${d.ce}` : "câte vizualizări"} au ultimele tale zece postări de același fel. Le găsești în statistici în două minute.`,
    prag = [];
  if (d.platit && !ales)
    return {
      h: "Vizualizările plătite nu se compară cu cele obișnuite.",
      pot: [`Are ${hnRo(acum)}, dar o parte au venit din bani, nu din cât a prins.`],
      nu: ["Dacă a plăcut: asta se vede doar la oamenii la care a ajuns fără bani."],
      maine:
        "Caută în statistici câte vizualizări sunt neplătite și trimite-mi numărul acela, lângă ultimele tale zece.",
    };
  if (!acum)
    return {
      h: "Zero înseamnă, de obicei, că nu s-a citit bine sau că n-a fost arătată.",
      pot: ["Din zero nu se poate judeca nici textul, nici clipul."],
      nu: ["Dacă e doar o întârziere: statisticile pot veni și după o zi."],
      maine:
        "Deschide postarea de pe telefonul altcuiva și vezi dacă apare. Dacă tot e zero după două zile, uită-te la starea contului.",
    };
  /* aprecierile și trimiterile sunt mereu mai puține decât vizualizările, deci pragul lor e mai jos */
  const small = d.ce ? 10 : 50;
  if (!n && !d.ce && acum < small)
    return {
      h: "A văzut-o prea puțină lume ca s-o poți judeca.",
      pot: [
        `Are ${hnRo(acum)}. Din atât nu se vede nici dacă ideea e slabă, nici dacă ești blocat.`,
      ],
      nu: [
        "De ce n-a fost arătată: poate e nouă, poate e contul, poate textul. Numărul singur nu spune.",
      ],
      maine:
        "Uită-te în aplicație la starea contului. Dacă nu scrie nimic acolo, pune următoarea postare și compară-le.",
      cere: d.zile == null ? "zile" : "",
    };
  if (!n) {
    const half = !d.ce && HC_PRAG.scara.jumatate[d.retea];
    if (half) prag.push("scara");
    return {
      h: half
        ? acum < half
          ? `${hnRo(acum)} pe ${net} nu e ieșit din comun. Dacă e bine pentru tine, nu se știe încă.`
          : `${hnRo(acum)} pe ${net} e peste jumătate din clipuri. Dacă e mult pentru tine, nu se știe încă.`
        : d.venit
          ? "Dacă au văzut-o mulți sau puțini, nu se știe încă: îmi lipsește cu ce s-o compar."
          : "Nu se știe încă: lipsește cu ce s-o compar.",
      pot: half
        ? [
            `Pe ${net}, clipul din mijloc are vreo ${hnRo(half)}. ${acum < half ? "Un număr ca al tău nu e un semn că ești blocat." : "Acolo sunt însă și conturi mult mai mari sau mai mici decât al tău."}`,
          ]
        : [`Are ${hnRo(acum)}. La un cont mic poate fi mult, la unul mare puțin.`],
      nu: ["Dacă e peste sau sub ce faci tu de obicei."],
      maine: ten,
      cere: "baza",
      tac: true,
      prag,
    };
  }
  if (acum <= 10 ? m < small || !d.ce : m < small && acum < 3 * small)
    return {
      h: d.ce
        ? "Sunt prea puține ca să se poată judeca."
        : "Au văzut-o prea puțini oameni ca să se poată judeca.",
      pot: [
        `Are ${hnRo(acum)}, iar de obicei faci ${hnRo(m)}. La numere așa de mici, câțiva prieteni schimbă totul.`,
      ],
      nu: [
        d.ce
          ? "Dacă a plăcut mai mult sau mai puțin: diferența e de câțiva oameni."
          : "Dacă textul sau clipul e slab: aproape nimeni nu l-a văzut.",
      ],
      maine:
        "Uită-te la starea contului, apoi pune următoarea postare. Judecăm când ai câteva trecute de 50.",
    };
  const r = acum / Math.max(m, 1),
    s = hcSar([baza]),
    lim = (ales ? 3.6 : 1.6) * s * Math.sqrt(1 + 1.57 / n),
    far = n >= 5 && Math.abs(Math.log10(r)) > lim,
    usual =
      n === 1
        ? `De obicei faci ${hnRo(m)}, acum ai ${hnRo(acum)}`
        : n === 2 && !ales
          ? `De obicei faci între ${hnRo(Math.min(...baza))} și ${hnRo(Math.max(...baza))}, acum ai ${hnRo(acum)}`
          : `Mijlocul celorlalte ${n} e ${hnRo(m)}, iar ${ales ? "cea mai bună" : "asta"} are ${hnRo(acum)}`,
    cum = [
      n > 1 &&
        `Celelalte, puse în ordine: ${[...baza]
          .sort((a, b) => a - b)
          .map((x) => hnRo(x))
          .join(
            ", ",
          )}. Mijlocul e ${hnRo(m)}. Media ar minți: o singură postare mare o trage în sus.`,
      m > 0 && `${hnRo(acum)} împărțit la ${hnRo(m)} dă ${hnRo(r, 2)}.`,
      n >= 5 &&
        `${n < 8 ? "La un cont obișnuit" : "După cât sar postările tale"}, abia peste ${hnRo(m * 10 ** lim)}${ales ? "" : ` sau sub ${hnRo(m / 10 ** lim)}`} începe să fie mai mult decât săritura obișnuită.`,
      "Între jumătate și dublul mijlocului e obișnuit; de la dublu e peste; de la 5 ori a prins; de 10 ori face doar vreo una din 20.",
    ],
    why = "De ce: dintr-o singură postare nu se știe dacă a fost ideea, începutul sau ziua.";
  prag.push("scara");
  if (ales) {
    const top = r >= 3 && (far || n < 5),
      /* e sus, dar nu e singura: „diferențe de sub două ori” ar fi o minciună */
      sus = !top && r >= 3,
      alta = Math.max(...baza),
      sare = sus && alta >= 2.5 * m,
      yt = d.retea === "youtube" && n >= 4,
      who = d.nume ? hcCine(d, 0) : `cea cu ${hnRo(acum)}`;
    return {
      h: top
        ? `Una iese în față: ${who}, ${hcOri(r)} peste mijloc.`
        : sare
          ? `Cea mai bună e ${who}, dar postările tale sar mult.`
          : sus
            ? `Pare să iasă în față ${who}, ${hcOri(r)} peste mijloc.`
            : "Niciuna nu iese limpede în față.",
      pot: [
        `${usual}.`,
        sare && `Mai ai însă una cu ${hnRo(alta)}, deci poate fi și noroc.`,
        sus && !sare && "Dintr-o listă, una tot iese prima: e un semn, nu o dovadă.",
        yt &&
          acum < 3000 &&
          "Pe YouTube, când cea mai bună din primele cinci e sub 3.000, aproape niciun canal n-a mai urcat cu același fel de clip (0 din 33 și 6 din 135, în două loturi).",
        yt &&
          acum > 10000 &&
          "Pe YouTube, când una din primele cinci trece de 10.000, merită să continui: 20 din 28 de canale au ajuns și mai sus.",
      ],
      nu: [
        n < 4
          ? "Dacă e felul ei sau norocul: sunt prea puține. De la vreo cinci la fel se vede ceva."
          : top
            ? why
            : sus && !sare
              ? why
              : sare
                ? "Ce au în comun cele de sus: uită-te la ele una lângă alta și scrie-mi ce fel sunt."
                : "Care fel e mai bun: diferențele de sub două-trei ori apar și din noroc, la același fel de clip.",
      ],
      maine: top
        ? "Fă încă una ca ea: aceeași idee, cu alt lucru în mijloc."
        : yt && acum < 3000
          ? "Schimbă felul de clip, nu titlul sau ora."
          : sus
            ? "Mai fă una ca ea, cu alt lucru în mijloc, și vezi dacă iese iar sus."
            : "Încearcă o idee mult diferită, nu o reparație mică la cele de acum.",
      cum,
      prag,
    };
  }
  const near = n >= 5 && !far && (r >= 2 || r < 0.5);
  if (early && r < 2)
    return {
      h: "E prea devreme ca s-o judeci.",
      pot: [`${usual}, după ${hcZi(d.zile)}.`],
      nu: [
        `Unde ajunge: ${net ? `pe ${net} ` : ""}hotărăști la ${hcZi(until)}, și compari cu altele la aceeași vârstă.`,
      ],
      maine: `Nu o șterge și nu o schimba. Uită-te din nou când are ${hcZi(until)}.`,
      cum,
      prag: ["varsta"],
    };
  return {
    h:
      r >= 10
        ? `E un clip mare pentru tine: ${hcOri(r)} peste ce faci de obicei.`
        : r >= 5
          ? `A prins: ${hcOri(r)} peste ce faci de obicei.`
          : r >= 2
            ? `E peste ce faci de obicei: ${hcOri(r)}.`
            : r >= 0.5
              ? "E ca de obicei: nici slab, nici prins."
              : `E sub ce faci de obicei: ${hnRo(acum)} față de vreo ${hnRo(m)}.`,
    pot: [
      `${usual}.`,
      far && r > 1 && "E mai sus decât sar de obicei postările tale.",
      far && r < 1 && "E mai jos decât coboară de obicei postările tale.",
      near &&
        (n < 8
          ? `Din ${n} postări nu se vede însă bine cât sar ele de obicei, deci poate fi și noroc.`
          : "La cât sar însă postările tale, poate fi și noroc."),
      early && "E încă proaspătă, deci poate urca.",
    ],
    nu: [
      r >= 0.5 && r < 2
        ? "Dacă ideea e bună: o postare obișnuită nu spune nici da, nici nu."
        : r < 0.5
          ? "Dacă ideea e slabă: una singură sub obicei nu înseamnă nimic."
          : why,
      n < 5 &&
        r >= 2 &&
        "Nici cât sar de obicei postările tale: pentru asta îmi trebuie ultimele zece, una câte una.",
    ],
    maine:
      r >= 5
        ? "Fă încă una pe aceeași idee, cu alt lucru în mijloc, în cel mult două săptămâni."
        : r >= 2
          ? "Mai fă una pe aceeași idee și vezi dacă iese la fel."
          : r >= 0.5
            ? "Pune următoarea postare cu o idee mai îndrăzneață. Pe asta n-are rost s-o repari."
            : "Las-o acolo și pune următoarea. Schimbi felul abia dacă patru la rând ies sub mijloc.",
    /* ce ar putea schimba răspunsul: la una mare, banii; la una mică, vârsta */
    cere: r >= 2 ? (d.platit == null ? "platit" : "") : d.zile == null ? "zile" : "",
    cum,
    prag: r < 2 ? [...prag, "varsta"] : prag,
  };
}

/* „12 comenzi luna asta, 20 luna trecută”: două numere mici, nu două feluri de postări */
function hcJDouaCate(d) {
  const [x, y] = d.grupe.map((g, i) => ({ cine: hcCine(g, i), o: g.v[0], lei: 1 })),
    [a, b] = x.o >= y.o ? [x, y] : [y, x],
    p = hcBanii(a, b);
  return {
    h:
      a.o === b.o
        ? "Sunt la fel."
        : p <= HC_PARTE.pSigur
          ? `E o diferență adevărată: ${hnRo(a.o)} față de ${hnRo(b.o)}.`
          : p <= HC_PARTE.pPare
            ? `Pare o diferență, dar poate fi și noroc: ${hnRo(a.o)} față de ${hnRo(b.o)}.`
            : `Diferența dintre ${hnRo(a.o)} și ${hnRo(b.o)} poate fi doar noroc.`,
    pot: [
      a.o !== b.o &&
        `Dacă nu s-ar fi schimbat nimic, o diferență măcar cât asta ar ieși din întâmplare ${hcNoroc(p)}.`,
    ],
    nu: ["De ce: pot fi la mijloc sezonul, prețul sau vremea, nu doar ce ai postat."],
    maine: `Notează câte ${d.ce} vin în fiecare săptămână și de unde te știu oamenii. După patru săptămâni se vede drumul.`,
    cum: ["Merge doar dacă perioadele sunt la fel de lungi și le-ai numărat la fel."],
  };
}
function hcJDoua(d) {
  if (HC_RARE.includes(d.ce) && d.grupe.length === 2 && d.grupe.every((g) => g.v.length === 1))
    return hcJDouaCate(d);
  const rare = HC_RARE.includes(d.ce),
    all = d.grupe
      .map((g, i) => ({ ...g, cine: hcCine(g, i), m: median(g.v) }))
      .sort((x, y) => y.m - x.m),
    pairs = (all.length * (all.length - 1)) / 2;
  let [a, b] = all,
    M = hcMW(a.v, b.v);
  /* mijlocul și perechile pot arăta în părți diferite; hotărăsc perechile */
  if (M.castiga < M.perechi / 2) {
    [a, b] = [b, a];
    M = hcMW(a.v, b.v);
  }
  const few = Math.min(a.v.length, b.v.length),
    p = Math.min(1, M.p * pairs),
    s = hcSar([a.v, b.v]),
    sure = few >= HC_PARTE.sigur && p <= HC_PARTE.pSigur,
    looks = !sure && few >= HC_PARTE.pare && p <= HC_PARTE.pPare,
    r = a.m / Math.max(b.m, 1),
    even = M.castiga === M.perechi / 2,
    more = hcCate(s, 2),
    count = `${hnRo(M.castiga, 1)} din ${hnRo(M.perechi)} ${de(M.perechi)}perechi`,
    A = hUp(a.cine),
    next = (n) =>
      `Mai ${rare ? "strânge" : "pune"} câte ${["", "una", "două", "trei", "patru", "cinci"][n] || hnRo(n)} de fiecare fel, pe rând, nu întâi toate de un fel. Apoi trimite-mi-le pe toate.`,
    luck = hcMinim(a.v.length, b.v.length);
  return {
    h: sure
      ? `Merge mai bine: ${a.cine}.`
      : looks
        ? `Pare mai bun: ${a.cine}. Nu e încă sigur.`
        : few < HC_PARTE.pare
          ? "Încă nu se poate spune care merge mai bine."
          : "Nu se vede încă nicio diferență de care să te ții.",
    pot: [
      few === 1 && a.v.length === 1
        ? `${A} are ${hnRo(a.m)}, iar ${b.cine} ${hnRo(b.m)}.`
        : `${rare ? "Mijlocul e" : "Postarea din mijloc are"} ${hnRo(a.m)} la ${a.cine} și ${hnRo(b.m)} la ${b.cine}${r >= 1.1 ? `, adică ${hcOri(r)} mai mult` : ""}.`,
      sure && `Din noroc, o diferență ca asta iese ${hcNoroc(p)}.`,
      looks && `Din noroc iese așa ${hcNoroc(p)}: e un semn, nu o dovadă.`,
      all.length > 2 && `Am comparat primele două din ${all.length}, cele cu mijlocul mai mare.`,
    ],
    nu: [
      hcMaiMulteRetele(d.grupe.map((g) => g.nume)) &&
        "Dacă e meritul rețelei: un clip obișnuit face oricum altceva pe fiecare.",
      sure
        ? "De ce: a putut fi și ziua, și subiectul. Se vede la următoarele, făcute dinadins în felul ăsta."
        : few < HC_PARTE.pare
          ? `${few === 1 ? (a.v.length === 1 ? "Cu câte una" : "Cu una singură de un fel") : `Cu ${hnRo(a.v.length)} și ${hnRo(b.v.length)}`}, ${luck > 0.5 ? "orice ar ieși poate fi noroc" : `și dacă un fel le-ar bate pe toate, din noroc tot iese așa ${hcNoroc(luck)}`}.`
          : looks
            ? "Dacă rămâne așa: mai sunt puține."
            : `Dacă sunt la fel de bune: „nu se vede” nu înseamnă „e totuna”. La cât sar ${rare ? "numerele" : "postările"} tale, ca să prinzi o diferență de două ori trebuie cam ${hnRo(more)} de fiecare fel.`,
    ],
    maine: sure
      ? `Fă următoarele cinci ca ${a.cine}, pe subiecte diferite, și una ca ${b.cine}, ca să ai cu ce compara.`
      : few < HC_PARTE.pare
        ? next(HC_PARTE.pare - few)
        : looks
          ? next(Math.max(2, HC_PARTE.sigur - few))
          : more > 40
            ? "Nu mai număra felurile astea două. Încearcă ceva mult mai diferit: o diferență mare se vede din puține postări."
            : next(Math.max(2, more - few)),
    cum: [
      ...all.map((g) => `${hUp(g.cine)}: ${g.v.map((x) => hnRo(x)).join(", ")}.`),
      `Am pus fiecare număr de la ${a.cine} lângă fiecare de la ${b.cine}: ${a.cine} câștigă în ${count.replace("1 din 1 perechi", "singura pereche")}${even ? ", adică la egalitate" : ""}.`,
      `Din toate felurile în care se puteau împărți aceleași ${a.v.length + b.v.length} ${de(a.v.length + b.v.length)}numere, atât de departe sau mai departe ajung ${hnRo(100 * M.p, 1)} din 100${pairs > 1 ? `; înmulțit cu ${pairs}, fiindcă am ales din mai multe feluri` : ""}.`,
      `„Merge mai bine” spun de la ${HC_PARTE.sigur} de fiecare fel și cel mult 2 din 100 din noroc; „pare”, de la ${HC_PARTE.pare} și cel mult 20 din 100. Așa, dacă te uiți de mai multe ori pe parcurs, tot nu te păcălești des.`,
      rare
        ? "Compară doar zile obișnuite: o sărbătoare sau o ofertă strică socoteala."
        : "Compară doar postări de pe aceeași rețea, de aceeași vârstă și neplătite.",
    ],
  };
}

/* numele întreg e o perioadă: „în martie”, „luna trecută”, „acum”; o campanie numită „Vara” nu e */
const HC_TIMP =
  /^[„"]?(?:(?:in|din|de|pe)\s+)?(?:(?:luna\s+)?(?:ianuarie|februarie|martie|aprilie|mai|iunie|iulie|august|septembrie|octombrie|noiembrie|decembrie)(?:\s+(?:20\d\d|trecut|asta))?|(?:luna|saptamana|anul?)\s+(?:asta|acesta|aceasta|trecut\p{L}*|viito\p{L}*)|ieri|azi|inainte|acum)[”"]?$/u;
const hcSuta = (x) => hnRo(100 * x, x < 0.1 ? 1 : 0);
function hcWilson(f, v) {
  const z = 1.96,
    q = f / v,
    k = 1 + (z * z) / v,
    mid = (q + (z * z) / (2 * v)) / k,
    w = (z * Math.sqrt((q * (1 - q)) / v + (z * z) / (4 * v * v))) / k;
  return [Math.max(0, mid - w), Math.min(1, mid + w)];
}
function hcJDin(d) {
  const R = d.randuri,
    sum = (k) => R.reduce((s, r) => s + (hcPas(r)[k][0] || 0), 0),
    ok = [0, 1, 2, 3].filter((k) =>
      R.every(
        (r) => hcPas(r)[k][0] != null && hcPas(r)[k][1] > 0 && hcPas(r)[k][0] <= hcPas(r)[k][1],
      ),
    );
  if (!ok.length) return null;
  const k = ok.find((k) => sum(k) >= 20) ?? ok.reduce((a, b) => (sum(b) > sum(a) ? b : a)),
    what =
      k === 2 ? ["clic", "clicuri"] : hcCe(k === 3 && d.ce === "rezultate" ? "trimiteri" : d.ce),
    of = k === 0 ? "clicuri" : "oameni",
    X = R.map((r, i) => ({ i, cine: hcCine(r, i), f: hcPas(r)[k][0], v: hcPas(r)[k][1] })).sort(
      (a, b) => b.f / b.v - a.f / a.v || b.v - a.v,
    ),
    say = (x) => `${hnRo(x.f)} din ${hnRo(x.v)}, adică ${hcSuta(x.f / x.v)} la sută`,
    skip =
      k !== ok[0] &&
      `Am judecat după ${what[1]}: numărul de ${hcCe(d.ce)[1]} e prea mic ca să spună ceva.`;
  if (X.length === 1) {
    const [x] = X,
      [lo, hi] = hcWilson(x.f, x.v),
      one = x.f ? x.v / x.f : 0;
    return {
      h: x.f ? `${hUp(say(x))}.` : `Niciun rezultat din ${hnRo(x.v)} ${de(x.v)}${of}.`,
      pot: [
        x.f > 0 && `Iese ${hcCat(1, what)} din vreo ${hnRo(one)} ${de(Math.round(one))}${of}.`,
        x.f
          ? `Dacă s-ar repeta, ar putea ieși oriunde între ${hcSuta(lo)} și ${hcSuta(hi)} la sută.`
          : `Și dacă, de fapt, face pasul unul din ${hnRo(x.v / 3)}, tot poate ieși zero din noroc.`,
      ],
      nu: [
        "Dacă e bine sau rău: un procent singur n-are cu ce se compara, iar mediile de pe internet sunt de la alte magazine.",
      ],
      maine: "Caută aceeași cifră din luna trecută sau de la o altă variantă și pune-o lângă asta.",
      cere: "altul",
      tac: true,
      cum: [
        `Marginile sunt cele între care se află adevărul de 95 de ori din 100, la ${hnRo(x.v)} ${de(x.v)}${of}.`,
      ],
    };
  }
  const [a, b] = X,
    V = abVerdict({ a, b }),
    p = Math.min(1, (V.p * (X.length * (X.length - 1))) / 2),
    fel = X.length > 2 && V.fel === "regula" && p > R_PRAG.regula ? "semn" : V.fel,
    grow = b.f ? V.relativ : null,
    need = grow > 0.02 ? adNeed(b.f / b.v, grow) : null,
    half = adNeed((a.f + b.f) / (a.v + b.v) || 0, 0.5),
    up = (x) => {
      const n = x >= 1000 ? Math.ceil(x / 100) * 100 : Math.ceil(x / 10) * 10;
      return `${hnRo(n)} ${de(n)}`;
    },
    A = hUp(a.cine),
    /* „în februarie” și „în martie” nu se pot lăsa să meargă în aceleași zile */
    timp = X.every((x) => HC_TIMP.test(hcFold(x.cine)));
  return {
    h: {
      regula: timp ? `A mers mai bine: ${a.cine}.` : `${A} e mai bună.`,
      semn: timp
        ? `Pare că a mers mai bine: ${a.cine}. Poate fi însă și noroc.`
        : `Pare mai bună ${a.cine}, dar poate fi și noroc.`,
      "nu-conteaza": "Au mers practic la fel.",
      nimic: "Din cifrele astea nu se poate spune care e mai bună.",
    }[fel],
    pot: [
      `${[a, b]
        .sort((x, y) => x.i - y.i)
        .map((x) => `${hUp(x.cine)}: ${say(x)}.`)
        .join(" ")}`,
      fel === "regula" && `Din noroc, o diferență ca asta iese ${hcNoroc(p)}.`,
      fel === "semn" && `Din noroc iese așa ${hcNoroc(p)}.`,
      fel === "nu-conteaza" &&
        "S-au uitat destui oameni ca să se știe: diferența e sub 15%, în orice parte ar fi.",
      X.length > 2 && `Am comparat primele două din ${X.length}.`,
      skip,
    ],
    nu: [
      fel === "nimic" &&
        (a.f + b.f < R_PRAG.putine
          ? `Care e mai bună: cu totul sunt doar ${hcCat(a.f + b.f, what)}. Sub ${R_PRAG.putine} orice diferență poate fi noroc.`
          : `Care e mai bună: ca să prinzi o diferență de jumătate în plus, fiecare trebuie văzută de vreo ${up(half || 1000)}${of}.`),
      fel !== "nimic" &&
        !timp &&
        "Dacă a fost chiar schimbarea ta: doar dacă au rulat în aceleași zile, la oameni împărțiți la întâmplare. Altfel putea fi și ziua.",
      timp &&
        "De ce: între timp s-au putut schimba și prețul, și sezonul, și oamenii care au intrat.",
    ],
    maine: timp
      ? "Numără la fel încă o perioadă, fără să schimbi nimic altceva, și trimite-mi și cifra aceea."
      : fel === "regula"
        ? `Rămâi cu ${a.cine} și încearcă pe ea altă schimbare.`
        : fel === "nu-conteaza"
          ? "Păstreaz-o pe cea mai ușor de făcut și încearcă o schimbare mult mai mare."
          : fel === "semn" && need > Math.max(a.v, b.v)
            ? `Lasă-le pe amândouă în aceleași zile până are fiecare cam ${up(need)}${of}, apoi trimite-mi cifrele.`
            : fel === "semn"
              ? `Mai lasă-le pe amândouă până strânge fiecare măcar ${R_PRAG.minim} ${de(R_PRAG.minim)}${what[1]}.`
              : `Lasă-le pe amândouă până are fiecare vreo ${up(Math.max(half || 0, 2 * Math.max(a.v, b.v)))}${of}${half > 2e4 ? " sau numără un pas care se întâmplă mai des, cum sunt clicurile" : ""}.`,
    cum: [
      V.interval &&
        `Diferența adevărată poate fi oriunde între ${hnRo(100 * V.interval[0])}% și ${hnRo(100 * V.interval[1])}%.`,
      `Întâmplarea singură face o diferență măcar cât asta ${hcNoroc(V.p)}.`,
      `„E mai bună” spun doar când din noroc iese cel mult o dată din 100 și fiecare are măcar ${R_PRAG.minim}; „pare”, la cel mult 20 din 100.`,
    ],
  };
}

/* ---------- curba: unde pleacă oamenii ---------- */
/* câți mai sunt la o secundă, între două puncte citite; pe scara pe care „pleacă la fel de repede” e o linie dreaptă */
function hcLa(C, s) {
  if (s > C.at(-1)[0] + 1e-9) return null;
  let i = C.findIndex((p) => p[0] >= s);
  if (i < 1) i = 1;
  const [[a, x], [b, y]] = [C[i - 1], C[i]].map(([t, r]) => [t, Math.log(Math.max(r, 0.5))]);
  return Math.exp(x + ((y - x) * (s - a)) / (b - a));
}
const HC_FRAZA = [
  [
    /\b(?:urmares\w*|urmariti (?:ma|ne)|abonea\w*|abonati va|like|link\w*|comanda\w*|scrie(?:ti)? mi|comentari\w*|distribui\w*|intra pe)\b/,
    "cere ceva",
  ],
  [
    /\b(?:asadar|in concluzie|pe scurt|asta e tot|deci|multumesc|pe data viitoare|in final)\b/,
    "sună a sfârșit",
  ],
  [/\b(?:adica|pentru ca|deoarece|inseamna|se numeste|practic|din cauza)\b/, "explică"],
];
const hcFelFraza = (s) =>
  (s.match(/\d+/g) || []).length > 1
    ? "are mai multe cifre la rând"
    : HC_FRAZA.find(([re]) => re.test(simplu(s)))?.[1] || "";
/* Fraza care se aude cu o secundă înainte de cădere, numărată în cuvinte: ritmul lui sau, dacă în clip se și tace ori se cântă,
   vreo 2,5 pe secundă. Locul e aproximativ, deci dintre vecine o aleg pe cea care cere ceva sau sună a sfârșit. */
function hcFrazaLa(text, s, durata) {
  const L =
      String(text || "")
        .match(/[^.!?…\n]+[.!?…]*/g)
        ?.map((x) => x.trim())
        .filter((x) => words(x).length) || [],
    all = L.reduce((n, x) => n + words(x).length, 0);
  if (L.length < 3 || !durata) return "";
  let at = 0;
  const want = Math.max(0, s - 1) * Math.max(all / durata, 2.5),
    i = L.findIndex((x) => (at += words(x).length) >= want),
    k = i < 0 ? L.length - 1 : i;
  return [L[k], L[k + 1], L[k - 1]].find((x) => x && /^(?:cere|sună)/.test(hcFelFraza(x))) || L[k];
}
const hcMic = (t) => t.replace(/^\p{Lu}/u, (c) => c.toLowerCase());
function hcJCurba(d) {
  const C = [[0, 100], ...d.curba.filter(([s]) => s > 0)],
    U = d.lui.length > 1 ? [[0, 100], ...d.lui] : null,
    end = C.at(-1)[0],
    dur = Math.max(d.durata || 0, end),
    dense = C.length >= 9 && end / C.length <= 3,
    keep = (L, a, b) => hcLa(L, b) / hcLa(L, a),
    /* cel mai puțin care nu e doar rotunjire sau noroc */
    least = (a, b) => {
      const n = d.vazut ? (d.vazut * hcLa(C, a)) / 100 : 0,
        q = keep(C, a, b);
      return Math.max(3, n ? 196 * Math.sqrt((q * (1 - q)) / n) : 0);
    },
    parts = dense
      ? C.slice(0, -1).flatMap(([a]) => {
          const b = C.find(([s]) => s >= a + 2)?.[0];
          return b ? [[a, b]] : [];
        })
      : C.slice(1).map(([b], i) => [C[i][0], b]),
    pace = (L, a, b) => (b > a ? -Math.log(keep(L, a, b)) : 0),
    look = parts.flatMap(([a, b]) => {
      let plus;
      if (U) {
        if (b > U.at(-1)[0]) return [];
        plus = 100 * (keep(U, a, b) - keep(C, a, b));
      } else {
        /* fără clipurile lui: cât s-ar pierde în ritmul celor 10 secunde dinainte și de după */
        const x = Math.max(0, a - 10),
          /* la început se pleacă din ce în ce mai rar la orice clip, deci acolo se compară doar cu secundele dinainte */
          y = a < 10 ? b : Math.min(end, b + 10),
          long = a - x + (y - b);
        if (a === 0 || !long) return [];
        plus =
          100 * (Math.exp((-(pace(C, x, a) + pace(C, b, y)) / long) * (b - a)) - keep(C, a, b));
      }
      return plus >= least(a, b) ? [{ a, b, plus }] : [];
    }),
    bad = look.sort((x, y) => y.plus - x.plus)[0],
    most = parts
      .map(([a, b]) => ({ a, b, gone: hcLa(C, a) - hcLa(C, b) }))
      .sort((x, y) => y.gone - x.gone)[0],
    at = bad || most,
    last = dur > 12 && at.a >= 0.8 * dur && at.a > 0,
    /* „la final”, când nu știm cât ține clipul */
    sec = (x) => (x === d.capat ? "final" : hnRo(x, 1)),
    span = `Între secunda ${sec(at.a)} și ${at.b === d.capat ? "final" : `secunda ${sec(at.b)}`}`,
    fraza = at.a > 0 ? hcFrazaLa(d.spus, at.a, dur) : "",
    kind = hcFelFraza(fraza),
    where =
      at.b <= 3.01
        ? "primele secunde"
        : last || at.b === d.capat
          ? "finalul"
          : `secundele ${sec(at.a)}–${sec(at.b)}`,
    fix =
      at.b <= 3.01
        ? "Schimbă primul cadru: începe direct cu lucrul ciudat sau neterminat, fără salut, siglă sau pregătire."
        : last || at.b === d.capat
          ? "Scurtează finalul: oprește clipul imediat după ce ai dat răspunsul."
          : fraza
            ? `${/^sună/.test(kind) ? "Scoate fraza aceea: după ea omul crede că s-a terminat." : /^cere/.test(kind) ? "Mută cererea la capăt, după ce ai dat tot ce ai promis." : `Taie sau rescrie fraza de la secunda ${sec(at.a)}. Pune acolo ceva care se întâmplă, nu ceva care se explică.`}`
            : at.a < 10
              ? "Rescrie a doua propoziție: să aducă un motiv de stat până la capăt, nu să repete începutul."
              : at.a < 20
                ? "Scurtează începutul explicației: arată ceva sau adu un necaz înainte să explici."
                : "Taie fraza de acolo sau pune înaintea ei un necaz nou.",
    read = d.curba.map(
      ([x, r]) => `la ${x === d.capat ? "final" : `secunda ${sec(x)}`}: ${hnRo(r)}`,
    );
  return {
    h: bad
      ? `Repară întâi ${where}: acolo pleacă mai mulți decât ${U ? "la clipurile tale obișnuite" : "ar arăta secundele din jur"}.`
      : U
        ? "Nu pierde nicăieri mai mult decât clipurile tale obișnuite."
        : "Nu se vede nicio cădere ieșită din comun.",
    pot: [
      bad
        ? `${span} pleacă ${hnRo(100 * (1 - keep(C, at.a, at.b)))} din 100 de oameni care mai erau, cu ${hnRo(bad.plus)} mai mulți decât te-ai aștepta.`
        : `Cei mai mulți pleacă ${hcMic(span)}: ${hnRo(at.gone)} din 100. ${at.a === 0 ? "La început se pleacă la orice clip." : ""}`,
      fraza &&
        bad &&
        `Pe acolo se aude ${hcQ(cut(fraza.replace(/["„”]/g, ""), 110))}${kind ? ` Fraza ${kind}, poate de aceea.` : ""}`,
    ],
    nu: [
      !U &&
        "Dacă așa pierzi de obicei: se vede doar lângă un clip obișnuit de-al tău, la fel de lung. Nicio rețea nu dă un prag.",
      d.vazut != null &&
        d.vazut < 1000 &&
        `La ${hnRo(d.vazut)} ${de(d.vazut)}vizualizări, curba e doar un semn; de la 1.000 te poți baza pe ea.`,
      U && "De ce au plecat: curba arată locul, nu motivul. Un singur clip e un semn.",
    ],
    maine:
      bad || !U
        ? fix
        : "Lasă montajul în pace și lucrează la idee: clipul ține oamenii ca de obicei.",
    cere: U ? (d.vazut == null ? "vazut" : "") : "lui",
    ...(fraza && bad
      ? { scrie: `Scrie-mi altfel fraza asta din clip, ca omul să rămână: ${fraza}` }
      : {}),
    cum: [
      `Mai sunt, din 100 de oameni: ${read.join(", ")}.`,
      U &&
        `La clipurile tale: ${d.lui.map(([x, r]) => `la ${x === d.capat ? "final" : `secunda ${sec(x)}`}, ${hnRo(r)}`).join("; ")}.`,
      "Număr câți pleacă din cei care mai erau, nu din toți, altfel începutul ar părea mereu cel mai rău.",
      `O cădere se ia în seamă de la 3 oameni din 100 peste ${U ? "ce pierzi tu de obicei în același loc" : "ritmul celor 10 secunde dinainte și de după"}.`,
      fraza &&
        "Locul frazei e socotit din câte cuvinte s-au spus până acolo, deci poate fi cu o frază mai devreme sau mai târziu. Ascultă clipul la secunda aceea.",
    ],
  };
}

/* ---------- reclame ---------- */
const hcNevoie = (unde) =>
  unde === "meta"
    ? HC_PRAG.meta.saptamana
    : unde === "tiktok"
      ? HC_PRAG.tiktok.rezultate
      : HC_PRAG.google.rezultate;
/* un set: ce arată banii față de cât poate costa o comandă */
function hcSet(x, d) {
  const t = d.tinta,
    k = x.o,
    [lo, hi] = hcPoisson(k),
    cost = k ? x.lei / k : null,
    min = x.lei / hi,
    max = lo ? x.lei / lo : Infinity,
    week = x.zile ? (k / x.zile) * 7 : k,
    settled = d.unde === "meta" ? week >= HC_PRAG.meta.saptamana : k >= hcNevoie(d.unde),
    zi = x.zile ? x.lei / x.zile : 0;
  let v = "asteapta",
    until = null;
  if (t) {
    if (k ? min > t : x.lei >= 3 * t) v = "opreste";
    else if (max < t || (settled && cost <= t)) v = "las";
    else if (!k) until = { lei: 3 * t - x.lei };
    else {
      /* dacă ar costa la fel și mai departe, de la câte comenzi s-ar vedea */
      let K = k + 1;
      const r = cost / t;
      while (K < 200) {
        const [a, b] = hcPoisson(K);
        if ((r * K) / b > 1 || (r * K) / a < 1) break;
        K++;
      }
      K = Math.min(K, Math.max(hcNevoie(d.unde), k + 1));
      until = { o: K, lei: (K - k) * cost };
    }
    if (until) until.zile = zi ? Math.ceil(until.lei / zi) : null;
  }
  return { ...x, cost, min, max, week, settled, v, until };
}
function hcJReclame(d) {
  const what = hcCe(d.ce),
    t = d.tinta,
    R = d.randuri.map((x, i) => ({ ...x, cine: hcCine(x, i) })),
    /* „acum” și „anul trecut” nu sunt două reclame: bani se pun doar pe cea de acum */
    timp = R.length > 1 && R.every((x) => HC_TIMP.test(hcFold(x.cine))),
    noOrders = R.every((x) => x.o == null),
    said = d.unde ? HC_UNDE[d.unde] : "platforma";
  if (noOrders) {
    const lei = R.reduce((s, x) => s + x.lei, 0),
      c = R.reduce((s, x) => s + x.c, 0);
    return {
      h: "Din clicuri nu se vede dacă reclama merge.",
      pot: [
        `${hcCat(c, ["clic", "clicuri"])} cu ${hcLei(d, lei)}${c ? `, adică ${hcLei(d, lei / c)} clicul` : ""}.`,
      ],
      nu: ["Dacă aduce ceva: un clic ieftin poate fi al cuiva care n-are de gând să cumpere."],
      maine:
        "Numără câte comenzi au venit în aceleași zile și scrie-mi numărul, chiar dacă e zero.",
      cere: "comenzi",
      tac: true,
    };
  }
  if (timp) {
    const now =
        R.find((x) => /(?<!\p{L})(?:acum|asta|azi|curent\p{L}*)(?!\p{L})/u.test(hcFold(x.cine))) ||
        R.at(-1),
      old = R.filter((x) => x !== now && x.o > 0 && x.lei > 0)[0],
      J = hcJReclame({ ...d, randuri: [now] });
    if (!old || now.o == null) return J;
    const p = now.lei > 0 ? hcBanii(now, old) : 1,
      cost = (x) =>
        x.o ? `${hcLei(d, x.lei / x.o)} pe ${what[0]}` : `nimic, la ${hcLei(d, x.lei)}`;
    return {
      ...J,
      pot: [
        ...J.pot,
        `${hUp(old.cine)}: ${cost(old)}; ${now.cine}: ${cost(now)}. ${p <= HC_PARTE.pSigur ? "Diferența e prea mare ca să fie noroc." : `Din noroc, o diferență ca asta iese ${hcNoroc(p)}.`}`,
      ],
    };
  }
  const L = R.filter((x) => x.o != null).map((x) => hcSet(x, d)),
    tot = L.reduce((s, x) => s + x.o, 0),
    lei = L.reduce((s, x) => s + x.lei, 0),
    need = hcNevoie(d.unde),
    prag =
      d.unde === "meta"
        ? ["meta", "metaClic"]
        : d.unde === "tiktok"
          ? ["tiktok"]
          : d.unde === "google"
            ? ["google"]
            : ["meta", "tiktok", "google"],
    sayCost = (x) =>
      x.o
        ? `${hcCat(x.o, what)} cu ${hcLei(d, x.lei)}, adică ${hcLei(d, x.cost)} ${x.o === 1 ? "una" : "fiecare"}`
        : `nimic, la ${hcLei(d, x.lei)} cheltuiți`,
    range = (x) =>
      `Din noroc, același fel de reclamă putea ieși oriunde între ${hcLei(d, x.min)} și ${x.max === Infinity ? "oricât de mult" : hcLei(d, x.max)} pe ${what[0]}.`,
    wait = (x) =>
      x.until?.o
        ? `până la vreo ${hcCat(x.until.o, what)}${x.until.zile ? `, cam încă ${hcZi(x.until.zile)} în ritmul ăsta` : ""}`
        : x.until
          ? `până cheltuie încă ${hcLei(d, x.until.lei)}${x.until.zile ? `, cam ${hcZi(x.until.zile)}` : ""}`
          : `până la vreo ${need} ${de(need)}${what[1]}${d.unde === "meta" ? " pe săptămână" : ""}`,
    venit = (x) =>
      `${x.o === 1 ? "a" : "au"} venit ${hcCat(x.o, what)} la ${hcLei(d, x.lei)} cheltuiți${x.o === 1 ? "" : `, adică ${hcLei(d, x.cost)} fiecare`}`,
    cate = what[1] === "clienți" ? "Câți" : "Câte",
    given = d.numarat
      ? `${cate} ${what[1]} vin chiar din cauza reclamei. Întreabă-i pe următorii „de unde ne știți?” și notează răspunsul.`
      : `${cate} ${what[1]} vin chiar din cauza reclamei: ${said} doar și le atribuie. Compară cu ${what[1] === "clienți" ? "câți" : "câte"} ai avut cu totul în aceleași zile.`,
    best = Math.max(...L.map((x) => x.week)),
    learn = {
      meta: `Meta cere ${HC_PRAG.meta.saptamana} de rezultate pe săptămână într-un set; ${best < 1 ? "aici nu sunt încă" : `${L.length > 1 ? "aici cel mai bun set are" : "aici sunt"} cam ${hnRo(best)}`}. Până atunci costul sare.`,
      tiktok: `TikTok se liniștește după vreo ${HC_PRAG.tiktok.rezultate} de rezultate sau ${HC_PRAG.tiktok.zile} zile.`,
      google: `Google spune să judeci după cel puțin ${HC_PRAG.google.rezultate} de comenzi numărate; aici sunt ${hnRo(tot)}.`,
    }[d.unde],
    settled = L.some((x) => x.settled),
    cum = [
      t && `${hUp(hcCat(1, what))} poate costa cel mult ${hcLei(d, t)}, cum ai spus.`,
      ...L.map((x) => `${L.length > 1 ? `${hUp(x.cine)}: ` : ""}${range(x)}`),
      t &&
        `La zero ${what[1]}, opresc după de trei ori costul pe care ți-l permiți: dacă reclama ar fi mers cum trebuie, zero ar ieși din noroc doar de 5 ori din 100.`,
    ];
  if (L.length === 1) {
    const [x] = L;
    return {
      h: !t
        ? x.o
          ? `Las-o doar dacă îți permiți ${hcLei(d, x.cost)} pe ${what[0]}.`
          : `Oprește-o dacă îți permiți cel mult ${hcLei(d, x.lei / 3)} pe ${what[0]}. Dacă îți permiți mai mult, mai las-o.`
        : {
            opreste: "Oprește-o sau schimb-o: a cheltuit destul ca să se vadă.",
            las: "Las-o să meargă: costul încape în cât îți permiți.",
            asteapta:
              x.o && x.cost <= t
                ? "Mai las-o: arată bine, dar e prea devreme ca s-o crezi."
                : x.o
                  ? "Mai las-o puțin: e scumpă până acum, dar sunt prea puține ca să fie sigur."
                  : "Mai las-o: a cheltuit prea puțin ca zero să însemne ceva.",
          }[x.v],
      pot: [
        x.o
          ? `${d.numarat ? hUp(venit(x)) : `${hUp(said)} îi atribuie ${sayCost(x)}`}${x.zile ? `, în ${hcZi(x.zile)}` : ""}.`
          : `La ${hcLei(d, x.lei)} cheltuiți${x.zile ? ` în ${hcZi(x.zile)}` : ""}, ${said} nu îi atribuie ${/^(?:clic|client|telefon|răspuns|mesaj|rezultat)$/.test(what[0]) ? "niciun" : "nicio"} ${what[0]}.`,
        t &&
          x.o > 0 &&
          `Îți permiți ${hcLei(d, t)}. ${x.v === "opreste" ? `Nici cu noroc nu cobora sub ${hcLei(d, x.min)}.` : x.v === "las" ? "" : range(x)}`,
        t &&
          !x.o &&
          `La ${hcLei(d, t)} pe ${what[0]}, trebuiau să vină vreo ${hnRo(x.lei / t, 1)}.`,
        !t &&
          (x.o
            ? `Dacă îți permiți sub ${hcLei(d, x.min)}, oprește-o: nici cu noroc nu ajunge acolo.`
            : `A cheltuit de trei ori ${hcLei(d, x.lei / 3)}: la o reclamă bună, zero ar ieși din noroc doar de 5 ori din 100.`),
      ],
      nu: [
        !t &&
          x.o > 0 &&
          `Cât costă ${hcCat(1, what)} cu adevărat: sunt ${x.o < 30 ? "puține, deci" : "destule, dar"} poate fi oriunde între ${hcLei(d, x.min)} și ${hcLei(d, x.max)}.`,
        t && x.v === "asteapta" && !settled && learn,
        given,
      ],
      maine: !t
        ? `${d.pret && x.o ? `La un preț de ${hcLei(d, d.pret)}, reclama ia acum ${hcLei(d, x.lei / x.o)} din fiecare ${what[0]}. ` : ""}Socotește cât îți rămâne dintr-${hcCat(1, what)} după ${what[0] === "comandă" ? "marfă, livrare și retururi" : "toate cheltuielile"}. Atât poate costa cel mult reclama.`
        : x.v === "opreste"
          ? d.unde === "google"
            ? "Oprește-o și uită-te ce vorbe au căutat cei care au apăsat. Pornește alta doar pe vorbele celor gata să cumpere."
            : "Oprește-o și pornește una cu altă imagine și altă idee, nu cu alt titlu pe aceeași poză."
          : x.v === "las"
            ? "Nu umbla la ea. Dacă vrei să crești, mărește bugetul puțin câte puțin, nu dintr-odată."
            : `Nu schimba nimic ${wait(x)}.${d.unde === "meta" ? " Dacă schimbi poza, textul sau publicul, o ia de la capăt cu învățatul." : ""}`,
      cere: !t ? "tinta" : d.unde ? "" : "unde",
      cum,
      prag,
    };
  }
  /* perechea cea mai limpede dintre seturi, cu norocul înmulțit cu câte perechi am încercat */
  const pairs = L.flatMap((x, i) => L.slice(i + 1).map((y) => [x, y])).filter(
      ([x, y]) => x.lei > 0 && y.lei > 0,
    ),
    [a, b, p] = pairs
      .filter(([x, y]) => x.o + y.o >= 10)
      .map(([x, y]) => {
        const luck = Math.min(1, hcBanii(x, y) * pairs.length);
        return x.o / x.lei >= y.o / y.lei ? [x, y, luck] : [y, x, luck];
      })
      .sort((x, y) => x[2] - y[2])[0] || [L[0], L[1], 1],
    sure = p <= HC_PARTE.pSigur && a.o + b.o >= 20,
    looks = !sure && p <= HC_PARTE.pPare,
    /* sub cât își permite, dar cu prea puține rezultate ca să fie sigur: tot o lasă */
    good = (x) => x.v === "las" || (x.v === "asteapta" && x.o > 0 && x.cost <= t),
    tag = (x) =>
      x.v === "opreste"
        ? "oprește-o"
        : x.v === "las"
          ? "las-o"
          : good(x)
            ? "bine până acum"
            : "mai așteaptă",
    names = (ok) => {
      const N = L.filter(ok).map((x) => x.cine);
      return N.length > 1 ? `${N.slice(0, -1).join(", ")} și ${N.at(-1)}` : N[0] || "";
    },
    /* cel scump, bătut limpede de unul în care merită puși banii */
    move = !!t && (sure || looks) && good(a) && b.v === "asteapta" && !good(b),
    [stop, keep, hold] = t
      ? [
          (x) => x.v === "opreste",
          good,
          (x) => x.v === "asteapta" && !good(x) && !(move && x === b),
        ].map(names)
      : ["", "", ""];
  return {
    h:
      stop || (keep && (hold || move))
        ? `${[
            stop && `oprește ${stop}`,
            keep && `lasă ${keep}`,
            hold && `la ${hold} mai așteaptă`,
            move && !stop && `mută banii de la ${b.cine} la ${a.cine}`,
          ]
            .filter(Boolean)
            .join("; ")}.`.replace(/^\p{Ll}/u, (c) => c.toUpperCase())
        : keep
          ? `Lasă-le pe ${L.length === 2 ? "amândouă" : "toate"}: ${L.every((x) => x.v === "las") ? "costul încape în cât îți permiți" : "până acum costă sub cât îți permiți"}.`
          : sure
            ? `${hUp(a.cine)} iese mai ieftin decât ${b.cine}.`
            : looks
              ? `Pare mai ieftin ${a.cine} decât ${b.cine}, dar poate fi și noroc.`
              : "Încă nu se poate spune care merge mai bine.",
    lista: L.map((x) => [
      x.cine,
      sayCost(x),
      t ? (move && !stop && x === b ? "mută banii" : tag(x)) : "",
    ]),
    pot: [
      `${hUp(said)} le atribuie, cu totul, ${sayCost({ o: tot, lei, cost: lei / tot })}.`,
      (sure || looks) &&
        `Între ${a.cine} și ${b.cine}, o diferență ca asta iese din noroc ${hcNoroc(p)}${looks ? ": e un semn, nu o dovadă" : ""}.`,
    ],
    nu: [
      !sure &&
        !looks &&
        `Care e mai bun: cu ${hcCat(tot, what)} cu totul, diferențele dintre ele pot fi noroc.`,
      !settled && learn,
      given,
    ],
    maine: stop
      ? `Oprește ${stop} și dă banii de acolo la ${(L.find(good) || L.find((x) => x.v !== "opreste") || { cine: "postări obișnuite" }).cine}.`
      : sure || move
        ? `Mută banii de la ${b.cine} la ${a.cine}, fără să umbli la poză și text.`
        : looks
          ? `Mută jumătate din banii de la ${b.cine} la ${a.cine}, nu tot, și lasă pozele și textele cum sunt. După încă zece ${what[1]} vezi dacă ține.`
          : settled || keep
            ? "Lasă-le încă o săptămână fără nicio schimbare."
            : `Strânge banii într-un singur set. Împărțiți la ${L.length}, niciunul nu ajunge la destule ${what[1]}.`,
    cere: t ? (d.unde ? "" : "unde") : "tinta",
    cum: [
      ...cum,
      "Dintre două seturi, mă uit dacă rezultatele s-au împărțit altfel decât banii. Compar doar perechi cu cel puțin 10 rezultate.",
    ],
    prag,
  };
}

/* ---------- cât să pun ---------- */
function hcJBuget(d) {
  const t = d.tinta,
    what = hcCe(d.ce),
    una = hcCat(1, what),
    zi = d.zi ?? (d.luna ? d.luna / HC_PRAG.google.zileLuna : null),
    luna = d.luna ?? (d.zi ? d.zi * HC_PRAG.google.zileLuna : null),
    usd = HC_PRAG.tiktok.dolari * HC_DOLAR[d.mon],
    meta = t && (HC_PRAG.meta.saptamana * t) / 7,
    left = `Socotește cât îți rămâne dintr-${una} după ${what[0] === "comandă" ? "marfă, livrare și retururi" : "toate cheltuielile"}. Atât poate costa cel mult reclama.`,
    prag = ["meta", "metaTinta", "tiktok", "google", "demand"];
  if (!t)
    return {
      h: zi
        ? `${hUp(hcLei(d, luna))} pe lună înseamnă ${hcLei(d, zi)} pe zi. Dacă ajung, depinde de cât poate costa ${una}.`
        : `Depinde de un singur lucru: cât îți rămâne dintr-${una}.`,
      pot: [
        zi
          ? d.unde === "google"
            ? "Căutarea Google n-are un minim, deci poți porni cu orice sumă."
            : d.unde === "tiktok"
              ? `Pentru TikTok ${zi >= usd ? "ajung" : "nu ajung"}: cere vreo ${hcLei(d, usd)} pe zi.`
              : `Ca să se așeze pe Meta din banii ăștia, ${una} ar trebui să coste cel mult ${hcLei(d, (7 * zi) / HC_PRAG.meta.saptamana)}.`
          : `Nu există o sumă bună pentru toți. Se pornește de la cât poate să te coste ${una} și se înmulțește cu câte îi trebuie platformei ca să învețe.`,
      ],
      nu: [`Câte ${what[1]} vin: asta se vede doar după ce pornește.`],
      maine: left,
      cere: "tinta",
      prag,
    };
  if (!zi)
    return {
      h: `Ca să afli dacă merge, îți trebuie vreo ${hcLei(d, 3 * t)} cu totul: pune ${hcLei(d, Math.ceil((3 * t) / 10))} pe zi, zece zile.`,
      pot: [
        `E de trei ori cât poate costa ${una}. Dacă în atâția bani nu vine nimic, oprești.`,
        d.unde === "google"
          ? "Căutarea Google n-are un minim, deci suma asta ajunge de pornire."
          : d.unde === "tiktok"
            ? `TikTok cere însă vreo ${hcLei(d, usd)} pe zi la o campanie.`
            : `Ca să se așeze costul, Meta vrea vreo ${HC_PRAG.meta.saptamana} de ${what[1]} pe săptămână, adică vreo ${hcLei(d, meta)} pe zi. Cu mai puțin merge, dar costul sare. Căutarea Google n-are un minim.`,
        d.clicuri &&
          `Dacă iese ${una} din ${hnRo(d.clicuri)} de clicuri, un clic poate costa cel mult ${hcLei(d, t / d.clicuri)}.`,
      ],
      nu: [`Câte ${what[1]} vin cu adevărat: asta se vede doar după ce pornește.`],
      maine: `Pune deoparte ${hcLei(d, 3 * t)} și pornește o singură campanie. Nu împărți banii în mai multe locuri.`,
      cere: "luna",
      prag,
    };
  const days = Math.ceil((3 * t) / zi),
    thin = days > 14,
    poor = luna < 3 * t,
    ok = zi >= meta,
    per = d.clicuri ? t / d.clicuri : 0,
    burst = Math.ceil((3 * t) / 10),
    far = Math.ceil((HC_PRAG.google.rezultate * t) / zi),
    /* unde ajung banii și unde nu, cu locul numit de el în față */
    need = [
      ["meta", "Facebook și Instagram", meta],
      ["tiktok", "TikTok", usd],
      ["demand", "YouTube prin Demand Gen", HC_PRAG.demand.ori * t],
    ].sort((a, b) => (b[0] === d.unde) - (a[0] === d.unde)),
    where = (yes) => {
      const W = need
        .filter((x) => zi >= x[2] === yes)
        .map((x) => `${x[1]} (vreo ${hcLei(d, x[2])} pe zi)`);
      return W.length > 1 ? `${W.slice(0, -1).join(", ")} și ${W.at(-1)}` : W[0] || "";
    };
  return {
    h: poor
      ? `${hUp(hcLei(d, luna))} nu ajung nici ca să afli dacă merge.`
      : thin
        ? `Nu-i întinde pe toată luna: pune ${hcLei(d, burst)} pe zi, zece zile la rând.`
        : `Pune ${hcLei(d, zi)} pe zi, toți într-un singur loc.`,
    pot: [
      /* când banii nu ajung nici de probă, lista cu ce cere fiecare platformă nu mai ajută la nimic */
      poor &&
        (luna < t
          ? `E mai puțin decât poate costa ${una} singură: ${hcLei(d, t)}.`
          : `Ajung pentru cel mult ${hcCat(Math.floor(luna / t), what)}, prea puțin ca să știi dacă merge sau a fost noroc.`),
      !poor && d.unde === "google" && "Căutarea Google merge cu orice sumă.",
      !poor && d.unde !== "google" && where(true) && `Suma ajunge la cât cer ${where(true)}.`,
      !poor &&
        d.unde !== "google" &&
        where(false) &&
        `${where(true) ? "E sub cât cer" : "Suma e sub cât cer"} ${where(false)}. Căutarea Google merge cu orice sumă.`,
      !poor &&
        `Din ${hcLei(d, luna)} pe lună ies cel mult ${hcCat(Math.floor(luna / t), what)}, dacă fiecare costă chiar ${hcLei(d, t)}.`,
      per &&
        `Un clic poate costa cel mult ${hcLei(d, per)}. Mai scump, nu mai încapi în ${hcLei(d, t)}.`,
    ],
    nu: [
      `Câte ${what[1]} vin cu adevărat. Prima judecată o poți face după ${hcLei(d, 3 * t)}${poor ? "" : thin || days >= 3 ? `, adică după ${hcZi(thin ? 10 : days)}` : ", dar nu mai devreme de 3 zile"}: dacă nu vine nimic, oprești.`,
    ],
    maine: poor
      ? `Pune postări obișnuite, fără bani, și ține suma până strângi ${hcLei(d, 3 * t)}, de trei ori cât poate costa ${una}.`
      : ok && d.unde !== "google"
        ? "Pornește un singur set pe Meta, cu 3–5 reclame foarte diferite, și nu umbla la el o săptămână."
        : d.unde === "meta"
          ? `Pornește un singur set, cu 2–3 reclame foarte diferite, și nu umbla la el până cheltuie ${hcLei(d, 3 * t)}. Fiind sub cât cere Meta, costul o să sară de la o zi la alta.`
          : d.unde === "tiktok" && zi < usd
            ? "Nu porni încă o campanie pe TikTok: pune clipuri obișnuite și dă banii celui care îți aduce deja oameni."
            : "Pornește o singură campanie în căutarea Google, pe vorbele cu care te caută clienții. Dacă ce vinzi nu caută nimeni pe nume, pune toți banii într-un singur set pe Meta.",
    cere: d.clicuri || poor ? "" : "clicuri",
    cum: [
      `În căutarea Google judeci după ${HC_PRAG.google.rezultate} de ${what[1]}: în cel puțin ${hcZi(far)}.`,
      d.zi == null &&
        `${hcLei(d, luna)} împărțit la ${hnRo(HC_PRAG.google.zileLuna, 1)} zile dă ${hcLei(d, zi)} pe zi.`,
      `Meta: ${HC_PRAG.meta.saptamana} de ${what[1]} pe săptămână × ${hcLei(d, t)}, împărțit la 7 zile, dă ${hcLei(d, meta)} pe zi. Dacă îi ceri un cost fix pe ${what[0]}, minimul e ${hcLei(d, HC_PRAG.metaTinta.ori * t)} pe zi.`,
      `TikTok cere ${HC_PRAG.tiktok.dolari} de dolari pe zi${d.mon === "lei" ? `; am socotit dolarul la ${HC_DOLAR.lei} lei, rotunjit în sus` : ""}.`,
      `De trei ori cât poate costa ${una}: dacă reclama ar merge cum trebuie, zero ${what[1]} din atâția bani ar ieși din noroc doar de 5 ori din 100.`,
      "Pragurile spun de când poți judeca, nu cât vei vinde.",
    ],
    prag,
  };
}
const HC_FELURI = {
  postare: hcJPostare,
  doua: hcJDoua,
  din: hcJDin,
  curba: hcJCurba,
  reclame: hcJReclame,
  buget: hcJBuget,
};
const HC_ASA = {
  postare: "clipul a făcut 1.100, de obicei fac 520, 610, 450, 700, 480",
  doua: "cu întrebare: 1200, 900, 3400; fără: 700, 650, 800",
  din: "prima: 36 de comenzi din 1.200 de oameni; a doua: 55 din 1.180",
  curba: "la secunda 2: 80%, la 3: 62%, la 10: 30%, la final 12%",
  reclame: "am cheltuit 300 de lei în 5 zile și am 4 comenzi",
  buget:
    "o comandă poate costa 40 de lei, am 1.500 de lei pe lună, din 50 de clicuri iese o comandă",
};
/* { h: răspunsul, lista, pot, nu, maine, cere: ce lipsește, scrie, cum, prag }, din numerele citite */
function hcJudeca(d) {
  if (d.gol)
    return {
      h: d.lipsa ? `Pe ${hcQ(d.lipsa)} nu-l pot socoti.` : "N-am găsit destule numere de socotit.",
      pot: [`Scrie-le ca în statistici, cu cifre. De pildă: ${hcQ(HC_ASA[d.fel])}.`],
      nu: [],
      maine: "",
      cum: [],
      prag: [],
    };
  const J = HC_FELURI[d.fel](d);
  if (!J) return null;
  const clean = (L) => (L || []).filter(Boolean).map((x) => x.replace(/ +/g, " ").trim());
  return {
    ...J,
    pot: clean(J.pot),
    nu: clean(J.nu),
    cum: clean(J.cum),
    prag: J.prag || [],
    cere: J.cere || "",
  };
}
/* singurul lucru întrebat; opt = răspunsuri gata de apăsat */
const HC_INTREB = {
  zile: [
    "De câte zile e postată?",
    [
      ["1", "De o zi"],
      ["4", "De 4 zile"],
      ["8", "De peste o săptămână"],
    ],
  ],
  platit: [
    "Ai dat bani ca să fie văzută?",
    [
      ["0", "Nu"],
      ["1", "Da"],
    ],
  ],
  baza: ["Cât au ultimele tale zece, de același fel?"],
  altul: ["Cât a fost data trecută sau la cealaltă variantă? Scrie la fel: câți din câți."],
  lui: ["Cât rămân la un clip obișnuit de-al tău, la aceleași secunde?"],
  vazut: ["Câte vizualizări are clipul?"],
  tinta: ["Cât poate să te coste cel mult o comandă, ca să-ți mai rămână ceva?"],
  luna: ["Câți bani poți pune pe lună?"],
  clicuri: ["Știi din câte clicuri îți iese o comandă?"],
  comenzi: ["Câte comenzi au venit în zilele astea?"],
  unde: [
    "Unde rulează?",
    [
      ["meta", "Facebook sau Instagram"],
      ["tiktok", "TikTok"],
      ["google", "Google"],
    ],
  ],
};
/* „cât poate să te coste cel mult o programare?”, la cine nu vinde comenzi */
function hcIntreb(d, J) {
  if (!J.cere || J.tac) return [];
  const [ask, opt] = HC_INTREB[J.cere];
  return [
    d.ce && ["reclame", "buget"].includes(d.fel)
      ? ask.replace("o comandă", hcCat(1, hcCe(d.ce)))
      : ask,
    opt,
  ];
}
/* răspunsul la întrebarea de mai sus, pus peste numerele care erau deja */
function hcPune(d, k, v) {
  if (k === "platit") return { ...d, platit: v === "1" };
  if (k === "unde") return { ...d, unde: v };
  if (["zile", "tinta", "clicuri", "vazut"].includes(k)) return { ...d, [k]: v };
  if (k === "luna") return { ...d, luna: v, zi: null };
  if (k === "baza") return { ...d, baza: v };
  if (k === "lui") return { ...d, lui: v };
  if (k === "altul") {
    /* „25 din 1.100”, după „40 de comenzi din 900 de clicuri”: tot comenzi din clicuri */
    const [o, r] = [d.randuri[0], v[0]],
      from = r.v ?? r.c,
      did = r.o ?? r.r ?? (r.v != null ? r.c : null);
    const like =
      o.v == null
        ? { c: from, o: did }
        : { v: from, [o.o != null ? "o" : o.c != null ? "c" : "r"]: did };
    return { ...d, randuri: [...d.randuri, { nume: r.nume, ...like }] };
  }
  if (k === "comenzi")
    return { ...d, ce: "comenzi", randuri: d.randuri.map((r, i) => ({ ...r, o: i ? null : v })) };
  return null;
}
/* „de 3 zile”, „nu”, „vreo 40 de lei”, „300, 450, 280” după întrebarea lui Nous; null când vorbește despre altceva */
function hcRaspuns(text, d) {
  const J = hcJudeca(d),
    k = J?.cere,
    f = simplu(text),
    n = words(text).filter((w) => /\p{L}/u.test(w)).length;
  if (n > 25 || hAskNew(text)) return null;
  const N = hcNumere(text),
    L = N.L,
    one = L.length === 1 && n <= 12 ? L[0].n : null,
    money = L.filter((x) => x.u === "lei"),
    put = (v) => {
      const x = hcDate(hcPune(d, k, v));
      return x && hcJudeca(x) ? x : null;
    };
  if (k === "platit" && n <= 12) {
    const paid =
      hcPlatit(f) ??
      (/^(?:da|sigur|exact)(?: (?:am|l am|cam|vreo|putin|\d).*)?$/.test(f)
        ? true
        : /^nu(?: (?:am|l am|o|a|inca|deloc|niciun|nimic|fara)\b.*)?$/.test(f)
          ? false
          : null);
    if (paid != null) return put(paid ? "1" : "0");
  }
  if (k === "zile" && n <= 10) {
    const v = N.zile[0]?.n ?? (/\bazi\b/.test(f) ? 0.5 : /\bieri\b/.test(f) ? 1 : one);
    if (v != null) return put(v);
  }
  if (k === "unde" && n <= 8 && hcUnde(f)) return put(hcUnde(f));
  if (k === "baza" && L.length && L.every((x) => !x.u || x.u === "v"))
    return put(L.map((x) => x.n));
  if (k === "lui") {
    const c = hcCitCurba(N);
    if (c) return put(c.curba.length > 1 ? c.curba : c.lui);
  }
  if (k === "altul") {
    const c = hcCitDin(N);
    if (c?.randuri.length === 1) return put(c.randuri);
  }
  if (k === "comenzi" && (one != null || /\b(?:niciuna|nicio|zero|nimic)\b/.test(f)))
    return put(one ?? 0);
  if (k === "vazut" && one != null) return put(one);
  if (["buget", "reclame"].includes(d.fel) && L.length) {
    const c = hcCitBuget(N),
      got = Object.fromEntries(
        ["tinta", "luna", "zi", "clicuri"].filter((x) => c[x] != null).map((x) => [x, c[x]]),
      );
    if (
      k === "clicuri" &&
      got.clicuri == null &&
      one != null &&
      !money.length &&
      got.luna == null &&
      got.zi == null
    )
      got.clicuri = one;
    /* o sumă fără nimic lângă ea răspunde la ce tocmai am întrebat */
    if (["tinta", "luna"].includes(k) && one != null && hcBan(L[0]) === "lei") {
      delete got.luna;
      got[k] = one;
    }
    if (got.zi != null) got.luna = null;
    else if (got.luna != null) got.zi = null;
    const use = d.fel === "reclame" ? { tinta: got.tinta } : got;
    if (Object.values(use).some((x) => x != null)) return hcDate({ ...d, ...use });
  }
  return null;
}

/* ---------- când cifrele stau într-o poză sau într-un text încâlcit ---------- */
function hcCitPrompt({ ask, before = "", pics = 0, fel = "" }) {
  return `Un om a pus niște cifre ${pics ? "într-o poză" : "într-un mesaj"}. Tu doar le copiezi în forma de mai jos. Nu socotești, nu judeci, nu dai sfaturi: socoteala o face calculatorul.
${H_DATA}
${before ? `<inainte>\n${hSafe(before)}\n</inainte>\n` : ""}<mesaj>
${hSafe(ask) || "(doar o poză)"}
</mesaj>

Alegi UN fel${fel ? ` (pare „${fel}”)` : ""} și răspunzi DOAR cu JSON, cu câmpurile lui:
- o postare lângă ce face omul de obicei: {"fel":"postare","acum":12000,"baza":[800,950],"ce":"vizualizări"}. "baza" = vizualizările celorlalte postări ale lui sau cât face de obicei.
- două sau mai multe feluri de postări, fiecare cu vizualizările ei: {"fel":"doua","grupe":[{"nume":"cu întrebare","v":[1200,900]},{"nume":"fără","v":[700,650]}]}
- câți au făcut ceva din câți au văzut: {"fel":"din","ce":"comenzi","randuri":[{"nume":"A","v":1200,"c":36,"o":2,"r":null}]}. v = au văzut, c = clicuri, o = comenzi, cereri sau mesaje, r = trimiteri, aprecieri, salvări.
- câți au rămas la fiecare secundă: {"fel":"curba","curba":[[2,80],[3,62],[10,30]],"lui":[],"durata":34,"vazut":5200,"spus":""}. Fiecare pereche e [secunda, câți din 100 mai sunt]. "lui" = aceleași cifre la clipurile lui obișnuite. "spus" = textul spus în clip, dacă e dat. Dintr-un grafic citești 8–15 puncte, după linii și axe, și pui și orice secundă unde linia cade brusc.
- un raport de reclame: {"fel":"reclame","unde":"meta","mon":"lei","ce":"comenzi","tinta":null,"randuri":[{"nume":"Set 1","lei":300,"o":4,"c":210,"v":9000,"zile":5}]}. lei = cât s-a cheltuit, o = rezultate, tinta = cât spune omul că poate costa o comandă. Rândul de total îl lași afară când sunt mai multe rânduri. "zile" = câte zile cuprinde raportul: „10–16 dec” înseamnă 7.
- cât să pună pe reclamă: {"fel":"buget","tinta":40,"luna":1500,"zi":null,"clicuri":50,"mon":"lei","unde":""}. tinta = cât poate costa sau cât îi rămâne dintr-o comandă, clicuri = din câte clicuri iese o comandă.
La oricare mai pui, dacă scrie: "retea" („tiktok”, „instagram”, „youtube”, „facebook”), "zile" (de câte zile e postată), "platit" (true sau false).

- Copiezi numerele exact: „12k” e 12000, „1,2 mii” e 1200, „o mie două sute” e 1200, 1.200 din statistici e 1200.
- Ce nu scrie rămâne null. Lipsa nu e niciodată 0. Zero pui doar unde scrie zero sau „niciuna”.
- Nu pui date, ore, prețuri de produs, urmăritori sau numărul clipului printre rezultate.
- "nume" e cel dat de om, cel mult 5 cuvinte.
- O postare plătită sau promovată nu o pui lângă cele neplătite. Ce ai lăsat afară scrii la "afara", cu motivul, cel mult 12 cuvinte: „filmulețul cu 9.000, fiindcă a fost promovat”.
- Un număr pe care nu-l poți citi sigur îl lași null și îl scrii la "lipsa", cu vorbele din mesaj. Dacă nu e niciun număr de felul ăsta: {"fel":null}.`;
}
/* Ce a citit AI-ul. Dintr-un mesaj rămân doar numerele care chiar sunt acolo; la o poză nu se poate verifica, deci omul le vede. */
function hcDinAI(v, text, pics = 0) {
  if (!isObj(v) || !Object.hasOwn(HC_FELURI, v.fel || "")) return null;
  if (pics) return hcDate({ ...v, poza: true });
  const N = hcNumere(text),
    have = new Set([...N.L, ...N.zile].map((x) => x.n));
  for (const m of hcVorbe(text).matchAll(/\d+(?:[.,]\d+)*/g)) {
    have.add(hcVal(m[0]));
    have.add(Number(m[0].replace(/\D/g, "")));
  }
  const keep = (x, k = "") =>
    typeof x === "number"
      ? have.has(x)
        ? x
        : null
      : Array.isArray(x)
        ? /* o pereche fără una dintre ele nu spune nimic */
          (k === "curba" || k === "lui") && x.length === 2 && !Array.isArray(x[0])
          ? x.every((n) => have.has(n))
            ? x
            : null
          : x.map((y) => keep(y, k)).filter((y) => y != null)
        : isObj(x)
          ? Object.fromEntries(Object.entries(x).map(([a, y]) => [a, keep(y, a)]))
          : x;
  /* ce a lăsat afară se spune numai cu numere din mesaj */
  const odd = (String(v.afara || "").match(/\d+(?:[.,]\d+)*/g) || []).some(
    (n) => !have.has(hcVal(n)) && !have.has(Number(n.replace(/\D/g, ""))),
  );
  return hcDate({
    ...keep(v),
    ...(typeof v.ce === "string" ? { ce: hcCeSpus(text, v.ce) } : {}),
    ...(odd ? { afara: "" } : {}),
  });
}

/* ---------- treaba din chat ---------- */
const HC_NUMARAT =
  /\b(?:au|a|mi au|mi a|ne au|m au|m a) (?:venit|sunat|scris|comandat|cumparat|rezervat|intrat|intrebat)\b|\bam (?:avut|primit|vandut)\b/;
const HC_OAMENI = new RegExp(
  `${HC_TEMA.source}|pagin|mesaj|mail|ofert|client|magazin|vizit|persoan|(?<!\\p{L})oameni|${HC_FEL_NR.map((x) => x[1]).join("|")}`,
  "u",
);
const HC_ALTCEVA =
  /\bde ce\b|\bcum (?:(?:il|o|le|imi|as|ma|sa|pot|putea) )*(?:fac|faci|fac|cresc|ajung|schimb|repar|scriu|iau|vand|urc)\b|\b(?:as )?vreau (?:sa|mai|\d)|\b(?:as )?vrea sa\b|\bsa ajung\b|\b(?:scrie|fa|da|zi|spune|genereaza|gaseste) mi (?:un|o|unul|una|doua|trei|cateva|altul|alta|ceva)\b/;
/* cere el să-i fie citite cifrele? doar când toate numerele și-au găsit locul și mesajul nu e un material sau o altă cerere */
function hcLimpede(text) {
  const t = String(text ?? "");
  if (words(t).filter((w) => /\p{L}/u.test(w)).length > 70 || hAskNew(t) || H_KEEP.test(foldA(t)))
    return false;
  if (t.length > HC_LUNG) return false;
  const f = foldA(t),
    s = simplu(t);
  if (
    HC_CERE_BUGET.test(s) &&
    !/\bce buget\w* (?:de \w+ )?(?:are|au|avea|aveau)\b/.test(s) &&
    (/reclam|\bads\b|campani|promov/.test(f) ||
      (/\b(?:meta|google|tiktok|tik tok|facebook|fb|insta\w*)\b/.test(s) &&
        !/\b(?:clip|clipuri|postare|postari|poze|poza|povesti|story|stories|hashtag\w*)\b/.test(s)))
  )
    return true;
  /* vrea un text, un sfat sau o explicație, nu o socoteală: alege Claude */
  if (HC_ALTCEVA.test(s)) return false;
  const { d, sigur, tema } = hcCiteste(t);
  /* „am făcut câteva sute de vizualizări, e bine?”: nu se poate socoti, și o spune */
  if (!d && tema && HC_INTREABA.test(f) && hcNecitit(hcVorbe(t)) && words(t).length < 25)
    return true;
  if (!d || !sigur) return false;
  if (d.fel === "reclame" || d.fel === "curba") return true;
  /* „am slăbit 5 kg din 90” are formă de socoteală, dar nu e despre oameni care au văzut sau au făcut ceva */
  if (d.fel === "din")
    return (
      (HC_INTREABA.test(f) || d.randuri.length > 1) &&
      (HC_OAMENI.test(f) || /^(?:cat|ce) /.test(s) || d.randuri.length > 1)
    );
  if (d.fel === "buget") return true;
  /* „clipul a făcut 40.000, de obicei fac 800. ce fac acum?” cere un plan: îl fac ideile, cu aceleași cifre */
  if (d.fel === "postare" && ["prins", "cazut"].includes(hIdeiMod(t))) return false;
  /* un număr singur e de judecat doar când chiar asta întreabă; „de ce nu aduc comenzi cele 12.000?” vrea o explicație */
  if (d.fel === "postare" && !d.baza.length)
    return (
      !/\bde ce\b|\bcum (?:fac|sa|pot|cresc)\b/.test(simplu(t)) &&
      /\b(?:e|ii|este|sunt|i) (?:bine|bun|ok|mult|putin|normal|slab|rau|blocat|limitat)|\bcum (?:a|au) mers\b|\bblocat|\bce zici\b/.test(
        simplu(t),
      )
    );
  /* două șiruri, fiecare cu numele lui, nu pot fi altceva */
  if (d.fel === "doua" && d.grupe.every((g) => g.nume && g.v.length > 1)) return true;
  /* fără nicio întrebare, trebuie să se vadă că e vorba de postări: „3-2, au venit 340 de oameni” e o veste */
  return (
    tema &&
    (HC_INTREABA.test(f) ||
      (HC_TEMA.test(f) &&
        ((d.fel === "postare" && d.baza.length > 0 && !d.ales) || d.fel === "doua")))
  );
}
function hcText(d) {
  const J = hcJudeca(d);
  return J
    ? [
        hcVenitSpus(d.venit),
        J.h,
        hcCitit(d) && `Am citit: ${hcCitit(d)}.`,
        ...(J.lista || []).map((x) => `- ${x.filter(Boolean).join(": ")}`),
        J.pot.length && `Ce se poate spune: ${J.pot.join(" ")}`,
        J.nu.length && `Ce nu se știe încă: ${J.nu.join(" ")}`,
        J.maine && `Ce faci mâine: ${J.maine}`,
        J.cum.length && `Cum am socotit: ${J.cum.join(" ")}`,
        hcIntreb(d, J)[0],
      ]
        .filter(Boolean)
        .join("\n")
    : "";
}
/* ce am citit, pe scurt, ca omul să vadă dintr-o privire dacă am înțeles greșit un număr */
function hcCitit(d) {
  const row = (r) =>
    [
      r.nume && hcQ(r.nume),
      [
        r.lei != null && hcLei(d, r.lei),
        r.v != null && `${hnRo(r.v)} au văzut`,
        r.c != null && hcCat(r.c, ["clic", "clicuri"]),
        r.o != null && hcCat(r.o, hcCe(d.ce)),
        r.r != null && hcCat(r.r, d.ce ? hcCe(d.ce) : ["reacție", "reacții"]),
        r.zile && hcZi(r.zile),
      ]
        .filter(Boolean)
        .join(", "),
    ]
      .filter(Boolean)
      .join(": ");
  return d.gol
    ? ""
    : {
        postare: () =>
          d.ales
            ? `cea mai bună${d.nume ? ` e ${hcCine(d, 0)}, cu` : ""} ${hnRo(d.acum)}; celelalte: ${d.baza.map((x) => hnRo(x)).join(", ")}`
            : `acum ${hnRo(d.acum)}${d.baza.length ? `, de obicei ${d.baza.map((x) => hnRo(x)).join(", ")}` : ""}`,
        doua: () =>
          d.grupe
            .map((g, i) => `${hcCine(g, i)}: ${g.v.map((x) => hnRo(x)).join(", ")}`)
            .join("; "),
        din: () => d.randuri.map(row).join("; "),
        reclame: () =>
          `${d.randuri.map(row).join("; ")}${d.tinta ? `; ${hcCat(1, hcCe(d.ce))} poate costa ${hcLei(d, d.tinta)}` : ""}`,
        curba: () =>
          d.curba.length > 7
            ? `${d.curba.length} puncte din curbă, până la ${d.curba.at(-1)[0] === d.capat ? "final" : `secunda ${hnRo(d.curba.at(-1)[0])}`}`
            : d.curba
                .map(([s, r]) => `${s === d.capat ? "final" : `secunda ${hnRo(s, 1)}`}: ${hnRo(r)}`)
                .join(", "),
        buget: () =>
          [
            d.tinta && `${hcCat(1, hcCe(d.ce))} poate costa ${hcLei(d, d.tinta)}`,
            d.luna && `${hcLei(d, d.luna)} pe lună`,
            d.zi && `${hcLei(d, d.zi)} pe zi`,
            d.clicuri &&
              `iese ${hcCat(1, hcCe(d.ce))} din ${hnRo(d.clicuri, 1)} ${de(d.clicuri)}clicuri`,
          ]
            .filter(Boolean)
            .join(", "),
      }[d.fel]();
}
function hcHtml(d, t) {
  const J = hcJudeca(d),
    part = (name, L) => (L.length ? `<h4>${name}</h4><p>${L.map(esc).join(" ")}</p>` : ""),
    [ask, opt] = hcIntreb(d, J),
    read = hcCitit(d),
    old = J.prag.some((k) => lzVechi(HC_PRAG[k]));
  /* la seturi, numerele stau oricum mai jos, câte unul pe rând */
  const seen = J.lista && d.fel === "reclame",
    said = [
      read &&
        (seen
          ? d.poza && "Numerele de mai jos sunt citite din poză."
          : `Am citit${d.poza ? " din poză" : ""}: ${read}.`),
      d.poza && read && "Dacă unul e greșit, scrie-mi cum e corect.",
      d.afara && `Am lăsat afară: ${d.afara.replace(/\.$/, "")}.`,
      d.lipsa && !d.gol && `Pe ${hcQ(d.lipsa)} nu l-am putut citi.`,
    ]
      .filter(Boolean)
      .join(" ");
  return `${d.venit ? `<p class="cif-h">${esc(hcVenitSpus(d.venit))}</p><p>${esc(J.h)}</p>` : `<p class="cif-h">${esc(J.h)}</p>`}${said ? `<p class="${d.poza ? "warn" : "small"}">${esc(said)}</p>` : ""}${
    J.lista
      ? `<ul class="cif-l">${J.lista.map(([a, b, c]) => `<li><b>${esc(hUp(a))}</b>${c ? ` <span class="cif-v">${esc(c)}</span>` : ""}<br>${esc(b)}</li>`).join("")}</ul>`
      : ""
  }${d.gol ? `<p>${J.pot.map(esc).join(" ")}</p>` : part("Ce se poate spune", J.pot)}${part("Ce nu se știe încă", J.nu)}${J.maine ? part("Ce faci mâine", [J.maine]) : ""}${
    J.scrie && S.sample
      ? `<div class="row">${hBtn(`data-h-ask="${esc(J.scrie)}"`, "Scrie-o altfel")}</div>`
      : ""
  }${
    ask
      ? `<div class="also"><p>${esc(ask)}</p>${opt ? `<div class="chips" role="group" aria-label="${esc(ask)}">${opt.map(([v, say]) => hBtn(`data-h-job="cifre:${t.n}:0" data-v="${esc(`${J.cere}:${v}`)}"`, esc(say))).join("")}</div>` : '<p class="small">Scrie-mi în căsuță; restul cifrelor le am.</p>'}</div>`
      : ""
  }${
    J.cum.length || J.prag.length
      ? `<details class="card more1"><summary>Cum am socotit</summary>${J.cum.length ? `<ul>${J.cum.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}${J.prag.length ? `<h4>De unde sunt pragurile</h4><ul>${J.prag.map((k) => `<li>${esc(HC_PRAG[k].spune)} <a href="${esc(HC_PRAG[k].url)}" target="_blank" rel="noopener">citit la ${esc(lzZi(HC_PRAG[k].citit))}</a></li>`).join("")}</ul>${old ? '<p class="small">Au trecut peste trei luni: poate s-au schimbat. Deschide pagina înainte să te bazezi pe ele.</p>' : ""}` : ""}</details>`
      : ""
  }`;
}
hTreaba("cifre", {
  nume: "cifre de citit",
  gata: "Cifrele sunt citite.",
  alege:
    "pune cifrele lui și întreabă dacă e bine, care a mers, ce oprește sau cât să pună pe reclamă, pune o captură cu statistici sau corectează un număr citit; „ce”: „postare” (una, lângă ce face de obicei), „doua” (două feluri), „din” (câți din câți), „curba” (câți rămân pe secunde), „reclame” (raport) sau „buget”.",
  vrea(v, text) {
    if (v) {
      const fel = simplu(v.ce);
      return Object.hasOwn(HC_FELURI, fel)
        ? { fel }
        : v.fel === "cifre" && hcCiteste(text).d
          ? { fel: hcCiteste(text).d.fel }
          : null;
    }
    const { d } = hcCiteste(text);
    return d ? { fel: d.fel } : hcLimpede(text) ? { fel: "postare" } : null;
  },
  limpede: hcLimpede,
  /* tot ce a pus omul e deja numărat aici: nu mai e nimic de întrebat */
  direct: true,
  /* o captură cu o întrebare pe care o pune doar cine se uită la statistici; dacă AI-ul nu vede cifre în ea, se răspunde obișnuit */
  poza(text, ce) {
    const f = simplu(text),
      /* ce a văzut în poză cel care a sortat mesajul: „statistici la un reel” */
      seen = simplu(ce || "");
    return hAskNew(text)
      ? null
      : /\bunde (?:pleaca|fug|ies|pierd|se opresc)\b|\b(?:retenti|curba|rameneri|ramanere)/.test(f)
        ? { fel: "curba" }
        : /\b(?:las|tin|continui) sau (?:o |il |le |sa (?:o |il |le )?)?(?:opresc|tai|schimb)|\b(?:ce|pe care|care) (?:(?:o|il|le|set|reclama) )*(?:opresc|tai|las)\b|\braport\w* (?:de )?reclam|\bads manager\b/.test(
              f,
            )
          ? { fel: "reclame" }
          : /\b(?:statistic\w*|cifre\w*|raport\w*|insights|vizualizari\w*|retenti\w*|rezultate\w*)\b/.test(
                seen,
              ) &&
              HC_INTREABA.test(foldA(text)) &&
              !HC_ALTCEVA.test(f)
            ? { fel: /\breclam|\bcampani|\bads\b/.test(seen) ? "reclame" : "postare" }
            : null;
  },
  /* „de 3 zile”, după „de câte zile e postată?” */
  urmare(text, prev) {
    const d = hcRaspuns(text, prev.out.d);
    return d && { fel: d.fel, d };
  },
  fara: true,
  async face(t, want, { pics, say, ask }) {
    const given = want.d && hcDate(want.d);
    if (given && !pics.length) return { d: given };
    const own = hcCiteste(t.om, want.fel);
    let d = own.sigur && !pics.length ? own.d : null;
    /* „la al doilea sunt 4, nu 2”: numerele de mai sus rămân bune */
    const prev = hPrev(t).at(-1),
      known = prev?.treaba?.fel === "cifre" ? hcCitit(prev.treaba.out.d) : "",
      lost = hcNecitit(hcVorbe(t.om));
    if (!d && S.sample) {
      say(pics.length ? "Citesc numerele din poză…" : "Citesc numerele…");
      try {
        const v = await ask(
          hcCitPrompt({
            ask: hEnds(t.om, 5000, 1000),
            before: known ? `Am citit: ${known}.` : hBefore(hSaidBefore(t, 2), 4, 600),
            pics: pics.length,
            fel: want.fel,
          }),
          pics,
        );
        d = hcDinAI(v, `${t.om}\n${known}`, pics.length);
        /* la o corectură, ce a mai spus înainte rămâne: unde rulează, cât își permite, de când e */
        if (d && known && d.fel === prev.treaba.out.d.fel)
          for (const k of ["unde", "tinta", "luna", "zi", "clicuri", "retea", "zile", "platit"])
            /* „1.500 pe lună” ia locul lui „50 pe zi”, nu stă lângă el */
            if ((d[k] == null || d[k] === "") && !(k === "luna" && d.zi) && !(k === "zi" && d.luna))
              d = { ...d, [k]: prev.treaba.out.d[k] };
        /* AI-ul n-a văzut nicio cifră de citit: mesajul e o întrebare și primește un răspuns */
        if (!d && !lost && (!own.d || (isObj(v) && v.fel === null))) return null;
        if (!d && own.d) throw { code: "invalid_json" };
      } catch (err) {
        /* oprit de om sau om în pericol: nu e treaba noastră să mergem mai departe */
        if (err?.code === "cancelled" || hSaidDanger(err?.text)) throw err;
        if (!own.d) throw err;
        t.nota = `AI-ul n-a putut citi mesajul (${errMsg(err)}). Am citit numerele singur: verifică-le mai jos.`;
      }
    }
    d ||= own.d;
    if (d?.fel === "postare" && own.d?.venit) d = { ...d, venit: own.d.venit };
    if (d?.fel === "reclame" && d.mon === "lei" && !d.pret) {
      const camp = hPrev(t).findLast((m) => m.treaba?.fel === "campanie");
      if (camp) d = { ...d, pret: camp.treaba.out?.oferta?.pretLei };
    }
    /* „au venit 3 oameni”: i-a numărat el, nu platforma */
    if (d?.fel === "reclame" && !pics.length && HC_NUMARAT.test(simplu(t.om)))
      d = { ...d, numarat: true };
    if (!d || !hcJudeca(d)) {
      const blind = !S.sample && hPics(t);
      if (blind) t.nota = "Fără Claude nu pot citi numere dintr-o poză.";
      d = {
        fel: Object.hasOwn(HC_FELURI, want.fel) ? want.fel : "postare",
        gol: true,
        lipsa: blind ? "" : lost,
      };
    }
    /* a cerut în același mesaj și un text: nu-l scriu pe ascuns, dar nici nu tac */
    if (hAskNew(t.om) || /\bscrie(?:ti)? (?:mi |ne )?(?:ca|un|o)\b/.test(simplu(t.om)))
      t.nota ||= "Aici am citit doar cifrele. Pentru text, scrie-mi separat ce vrei să iasă.";
    return { d: hcDate(d) };
  },
  arata: (out, want, t) => hcHtml(out.d, t),
  text: (out) => hcText(out.d),
  citeste(out) {
    const d = hcDate(out?.d);
    return d && hcJudeca(d) ? { d } : null;
  },
  /* un răspuns apăsat sub întrebarea lui Nous */
  din(src, b) {
    const [k, v] = String(b?.dataset?.v || "").split(":"),
      [ask, opt] = Object.hasOwn(HC_INTREB, k) ? HC_INTREB[k] : [],
      said = opt?.find((x) => x[0] === v)?.[1],
      d =
        said &&
        src.treaba?.fel === "cifre" &&
        hcDate(hcPune(src.treaba.out.d, k, k === "zile" ? +v : v));
    return d ? { om: `${ask} ${said}.`, want: { fel: d.fel, d } } : null;
  },
});
