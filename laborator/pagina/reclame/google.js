/* ---------- reclama din căutarea Google: titlurile și descrierile, numărate semn cu semn ---------- */
/* cât încape pe un rând și câte rânduri primește Google (support.google.com/google-ads/answer/7684791) */
const G_MAX = { t: 30, d: 90 };
const G_FULL = { t: 15, d: 4 };
const G_FEW = { t: 3, d: 2 };
const G_GOOD = { t: 8, d: 3 };
const gMany = (k, n) =>
  k === "t"
    ? n
      ? adN(n, "un titlu", "titluri")
      : "niciun titlu"
    : n
      ? adN(n, "o descriere", "descrieri")
      : "nicio descriere";
const gSigns = (n) => adN(n, "un semn", "semne");
/* Cum numără Google: o literă cu diacritice e una, chiar dacă telefonul a scris-o din două bucăți; dintr-un cod de felul
   {KeyWord:rucsac} contează doar cuvântul din el; semnele chinezești, japoneze și coreene se socotesc duble. */
const gLen = (t) =>
  [
    ...String(t ?? "")
      .normalize("NFC")
      .replace(/\{\s*keyword\s*:([^{}]*)\}/gi, "$1"),
  ].reduce(
    (n, c) =>
      n +
      (/\p{Script=Han}|\p{Script=Hiragana}|\p{Script=Katakana}|\p{Script=Hangul}/u.test(c) ? 2 : 1),
    0,
  );

/* ---------- ce e titlu și ce e descriere ---------- */
/* „Titluri:”, „Titluri scurte (max. 30 de caractere):”, „Descriere 2: …”, „Headline 1: …”; un singur T sau D cere și
   numărul, ca „T-shirt” să rămână un cuvânt */
const G_LABEL =
  /^(titlu(?:l|ri|rile)?|headlines?|[ht](?=\s?\d)|descrier(?:e|ea|i|ile)|descriptions?|d(?=\s?\d))(?:\s+(?:scurt|lung|principal)\p{L}*)?\s*\d{0,2}\s*(?:\([^()]{0,40}\)\s*)?(?:[:.)–—-]\s*(.*))?$/iu;
/* „Titluri pentru campania de iarnă:” */
const G_HEADING =
  /^(titluri|titlurile|headlines|descrieri|descrierile|descriptions)\s[^:]{1,40}:$/i;
/* adresa paginii are locul ei în formular; aici nu e nici titlu, nici descriere */
const G_SKIP =
  /^(?:(?:url|link|cale|path|pagin|adres)[\p{L} ]{0,24}:|(?:https?:\/\/|www\.)\S+$|[\w-]+(?:\.[\w-]+)*\.(?:ro|com|eu|net|org|shop|store|md)(?:\/\S*)?$)/iu;
/* cât are un rând, numărat de altă unealtă: „27/30”, „14” într-o coloană din Excel, „max. 30 de caractere”, „Semne” */
const G_TALLY =
  /^(?:(?:max(?:im|\.)?\s*)?\d{1,3}(?:\s?\/\s?\d{2})?\s*(?:(?:de )?(?:semne|caractere|characters|chars?))?:?|(?:nr\.?|num[aă]r(?: de)?)?\s*(?:semne|caractere|characters|length|lungime))$/i;
/* același lucru, la capătul rândului: „(27/30)”, „(27 de caractere)”, „– 27 caractere” */
const G_TALLIED =
  /\s*(?:[([]\s*\d{1,2}\s?(?:\/\s?(?:30|90)|\s?(?:de )?(?:semne|caractere|characters|chars?))\s*[)\]]|[–—|-]\s*\d{1,2}\s*(?:de )?(?:semne|caractere|characters|chars?))\s*$/i;
/* Un rând fără etichetă, după lungime: titlul e scurt. Între 31 și 45 de semne e un titlu prea lung, dacă nu se termină ca o
   propoziție: așa omul vede cât are de tăiat. */
const gGuess = (t) => {
  const n = gLen(t);
  return n > 45 || (n > G_MAX.t && /[.!?…]["”»]?$/.test(t)) ? "d" : "t";
};
function gClean(t) {
  const s = t
    /* semne care nu se văd, dar s-ar număra; aldinele și titlurile din răspunsul unui chat: „**Titluri:**”, „### Titluri” */
    .replace(/[\u00ad\u200b-\u200d\u2060\ufeff]/g, "")
    .replace(/\*\*|__|`/g, "")
    .replace(/^\s*(?:#{1,6}\s+|\|\s*)|\s*\|\s*$/g, "")
    .replace(/^\s*(?:[•▪●·]\s*|[-–—*]\s+|\d{1,2}[.)]\s+)/, "")
    .replace(G_TALLIED, "")
    .replace(/^\s*[„"«“]([^„"«“”»]*)["”»“][,;]?\s*$/, "$1")
    .replace(/\s+/g, " ")
    .trim();
  /* „Rucsac de oraș (14)”: cifra din paranteză e numărul de semne doar dacă iese la socoteală */
  const m = /^(.+\S)\s*[([](\d{1,2})[)\]]$/.exec(s);
  return m && Math.abs(gLen(m[1]) - m[2]) < 3 ? m[1] : s;
}
/* Textul lipit, câte unul pe rând (merg și despărțite cu „ | ”, cum le arată Google). Întoarce titlurile și descrierile, în
   ordine: {k: "t" sau "d", t: textul, n: câte semne, i: al câtelea din felul lui}. */
function gRead(text) {
  const kindOf = (m) => (/^[th]/i.test(m[1]) ? "t" : "d"),
    rows = String(text ?? "")
      .split(/\r\n?|\n/)
      .slice(0, 300)
      .flatMap((line, i) =>
        line.split(/\t| \| /).map((x, col) => {
          const t = gClean(x.slice(0, 1000));
          return { i, col, t, m: G_LABEL.exec(t) || G_HEADING.exec(t) };
        }),
      )
      .filter((x) => x.t)
      .slice(0, 300),
    bare = (m) => !!m && (!m[2] || G_TALLY.test(m[2]));
  /* un tabel cu „Titlu 1 | Titlu 2 | Descriere 1” sus: fiecare coloană are felul ei */
  const top = rows.filter((x) => x.i === rows[0].i),
    cols = top.length > 1 && top.every((x) => bare(x.m)) && new Map(top.map((x) => [x.col, x.m]));
  /* „Descrieri:” e scris undeva; altfel, un rând lung de sub „Titluri:” e tot o descriere */
  const split = rows.some((x) => x.m && kindOf(x.m) === "d"),
    out = { t: [], d: [] };
  let mode = null;
  for (const { t: row, m, col } of rows) {
    if (bare(m)) {
      if (!cols) mode = kindOf(m);
      continue;
    }
    if (!m && (G_SKIP.test(row) || G_TALLY.test(row))) continue;
    const t = m ? gClean(m[2]) : row;
    if (!/[\p{L}\p{N}]/u.test(t)) continue;
    const at = cols && cols.get(col) ? kindOf(cols.get(col)) : mode,
      k = m ? kindOf(m) : at && (split || gGuess(t) === at) ? at : gGuess(t);
    out[k].push({ k, t, n: gLen(t), i: out[k].length + 1 });
  }
  return { ...out, all: [...out.t, ...out.d] };
}
const gText = (set) =>
  `Titluri:\n${set.t.map((x) => x.t).join("\n")}\n\nDescrieri:\n${set.d.map((x) => x.t).join("\n")}`;
const gAt = (x) => (x.k === "t" ? `titlul ${x.i}` : `descrierea ${x.i}`);
/* în întrebări, fiecare rând are în față „[titlul 3, 26 din 30 de semne]”; dintr-un citat se scoate */
const gBare = (t) =>
  String(t ?? "").replace(/^\s*[„"«]?\s*\[(?:titlul|descrierea) \d+[^\]]*\]\s*/i, "");

/* ---------- același lucru spus de două ori ---------- */
const G_STOP = new Set(
  "de la pe cu din in si un o al a ai ale pentru prin spre sau ca sa se te ti iti tau ta tai tale tu noi doar mai acum azi chiar tot toate orice este e sunt direct foarte".split(
    " ",
  ),
);
/* „20 L”, „20l” și „20 de litri” sunt un singur lucru */
const G_UNIT = {
  ...Object.fromEntries(
    "l ml g kg cm mm m w v gb tb lei ani luni zile ore".split(" ").map((u) => [u, u]),
  ),
  litru: "l",
  litri: "l",
  grame: "g",
  kilograme: "kg",
  centimetri: "cm",
  metri: "m",
  ron: "lei",
};
const gRoots = (t) =>
  new Set(
    flatR(t)
      .trim()
      .replace(/(\d) ?x ?(?=\d)/g, "$1x")
      .replace(/(\d) ?(?:de )?([a-z]+)(?= |$)/g, (all, n, u) => (G_UNIT[u] ? n + G_UNIT[u] : all))
      .split(" ")
      .filter((w) => w && !G_STOP.has(w))
      /* „160x200” și „160x210” sunt două mărimi, deci cifrele rămân întregi */
      .map((w) => (/\d/.test(w) ? w : w.slice(0, 5))),
  );
/* „Transport gratis” și „Livrare gratuită” sunt o singură idee; la fel „cumpără” și „comandă” */
const gIdea = (t) =>
  gRoots(
    flatR(t)
      .replace(/\btransport(?:ul)?\b/g, "livrare")
      .replace(/\bgratis\b/g, "gratuit")
      .replace(/\bcumpara\b/g, "comanda"),
  );
/* Aproape aceleași cuvinte sau unul singur în plus; înțelesul îl judecă Claude. O cifră în plus (prețul, mărimea) e o idee
   nouă: „Consultație oftalmolog” și „Consultație oftalmolog, 150 lei”. */
function gSame(a, b) {
  const x = gIdea(a),
    y = gIdea(b),
    both = [...x].filter((w) => y.has(w)).length,
    more = [...x, ...y].filter((w) => !x.has(w) || !y.has(w));
  if (!both) return flatR(a) === flatR(b);
  return (
    both / (both + more.length) >= 0.75 ||
    (both > 1 && more.length < 2 && !more.some((w) => /\d/.test(w)))
  );
}
const gTwins = (list) =>
  list.flatMap((a, i) =>
    list
      .slice(i + 1)
      .filter((b) => gSame(a.t, b.t))
      .map((b) => [a, b]),
  );
/* cuvinte de legătură: „fără acte, fără girant” nu prinde nicio căutare în plus */
const G_LINK = new Set(
  "fara fiecare orice toti cand unde cum care cine cate cati cata intre peste dupa inainte langa despre pana nici avem".split(
    " ",
  ),
);
/* un cuvânt pus de două ori în același titlu, de obicei ca să prindă mai multe căutări; „din casă în casă” e o vorbă */
const gTwice = (t) => {
  const W = flatR(t).trim().split(" ");
  return (
    W.find(
      (w, i) =>
        /^[a-z]{4,}$/.test(w) &&
        !G_STOP.has(w) &&
        !G_LINK.has(w) &&
        W.some(
          (v, j) =>
            j > i && v.slice(0, 5) === w.slice(0, 5) && !(j === i + 2 && G_STOP.has(W[i + 1])),
        ),
    ) || ""
  );
};

/* ---------- cuvintele căutate ---------- */
/* câte unul pe rând sau cu virgulă; semnele din contul Google ([rucsac], „rucsac”, +rucsac) nu contează */
const gSearch = (t) =>
  [
    ...new Set(
      String(t ?? "")
        .slice(0, 4000)
        .split(/[\n,;]+/)
        .map((x) =>
          x
            .replace(/["„”“«»'+[\]]/g, " ")
            .replace(/\s+/g, " ")
            .trim(),
        )
        .filter((x) => gRoots(x).size),
    ),
  ].slice(0, 40);
/* „lângă mine”, „preț” sau „cel mai bun” spun ce vrea omul, nu ce scrii tu: într-un titlu ar suna ciudat sau ar lăuda fără
   dovadă, deci nu le cer */
const G_WISH =
  /(?<![a-z])(?:langa mine|aproape de mine|in apropiere|in zona mea|cel mai bun[a-z]*|cea mai buna|cele mai bune|cei mai buni|ieftin[ae]?|pret(?:ul|uri)?|cost(?:uri)?|cat costa|pareri|recenzii|forum|olx|emag)(?![a-z])/g;
/* „nuntă” și „nunți”, „curs” și „cursuri”: același cuvânt, altă formă */
const gKin = (a, b) =>
  a === b ||
  (Math.min(a.length, b.length) > 3 &&
    !/\d/.test(a + b) &&
    (a.startsWith(b) || b.startsWith(a) || a.slice(0, 4) === b.slice(0, 4)));
const gHas = (line, phrase) => {
  const have = [...gRoots(line)],
    core = [...gRoots(foldKeep(phrase).replace(G_WISH, " "))];
  return (core.length ? core : [...gRoots(phrase)]).every((w) => have.some((v) => gKin(v, w)));
};

/* ---------- ce nu primește Google într-un rând ---------- */
/* emoji și simboluri; apoi „->”, „>>” și „*flori*”. „Hotel de 5*” și o steluță la capăt, pentru condiții, au voie. */
const G_SIGNS =
  /[\u00b7\u2022\u2190-\u21ff\u25a0-\u27bf\u2b00-\u2bff]|(?![©®™])\p{Extended_Pictographic}|[-=]+>|<[-=]+|>{2,}|<{2,}|~{2,}|\*\p{L}[^*]*\*/gu;
/* un telefon, oricum ar fi despărțit: cu puncte, cu bară, câte două cifre, cu prefixul în paranteză; sau unul scurt, cu steluță.
   Un „40” fără plus e telefon doar lipit de celelalte cifre: „mărimi 40 38 36 34” nu e. */
const G_PHONE =
  /(?<![\d.,])\(?(?:(?:\+|00)[\s.-]?40|0|40(?=[2378]\d{8}(?!\d)))[\s./()-]{0,2}[2378](?:[\s./()-]{0,2}\d){8,9}(?!\d)|(?<!\d)0[237]\d{2}\s?[/|–-]\s?\d{3}\s?[/|–-]\s?\d{3}(?!\d)|(?<![\p{L}\d])\*\d{4}(?!\d)/u;
const G_SPAN = /^\d{2}\.\d{2}\s?[-–]\s?\d{2}\.\d{2}/;
/* „Sale,buy flowers” e exemplul lui Google de spațiu lipsă; adresele de site n-au spații, iar „S,M,L” e o listă */
const G_TIGHT =
  /\p{L}{2,}[,;:!?](?:\p{L}{2,}|\d)|[.!?],\p{L}|\p{Ll}{2,}\.\p{Lu}\p{Ll}|\p{L} [,;:!?]|\p{L} \.(?=\s|$)/u;
const G_SITE =
  /(?:https?:\/\/|www\.)\S+|[\w-]+\.(?:ro|com|eu|net|org|shop|store|md)(?![\p{L}\d])/giu;
/* în textul turtit; „parchet cu click” nu cheamă pe nimeni să apese */
const G_CLICK =
  / (?:(?:da(?:ti)?|dai) (?:un )?(?:clic|click)|(?:clic|click) (?:aici|acum|here)|apasa(?:ti)? (?:aici|pe (?:reclama|anunt|link|buton)[a-z]*))(?= )|^ (?:clic|click) (?:pentru|pe|si|ca)(?= )/;
const G_BAIT =
  / (?:(?:nu|n) (?:o sa |vei |veti )(?:(?:iti|ti|va) (?:vina|vine) sa )?(?:crezi|crede|credeti)|nu (?:iti|ti|va) vine sa (?:crezi|credeti)|(?:afla|descopera|dezvaluim) secret[a-z]*|secretul (?:pe care|ascuns|nespus)|ce nu (?:(?:iti|ti|va) spun[a-z]*|vor sa (?:stii|afli))|vezi ce s a intamplat|(?:medicii|doctorii) (?:il|o|le) urasc|socant[a-z]*|scandal[a-z]*)(?= )/;
/* se termină înainte de capăt: „…”, o virgulă, „și”, „pentru”; „C++”, „18+” și „Poze înainte și după” sunt întregi */
const G_CUT =
  /(?:…|\.\.\.|[,;:&-]|\s\+)$| (?:si|sau|iar|dar|cu|de|la|pe|in|din|pentru|fara|prin|spre|catre|ca|sa|un|al|ale|despre|(?<!\binainte si )dupa|peste)$/;
/* începe ca o continuare a altui rând */
const G_TAIL =
  /^(?:si|iar|dar|insa|sau|plus|deci|de aceea|asa ca|pentru ca|fiindca|acesta|aceasta|acestea|acestia)\b/;
/* Google dă „FLOWERS” ca exemplu nepermis: ajunge un singur cuvânt obișnuit cu majuscule. Aici stau cele pe care le strigă de
   obicei o reclamă; la altele pagina întreabă, fiindcă pot fi mărci. */
const G_LOUD =
  /^(?:acum|azi|astazi|maine|doar|numai|nou|noua|noi|super|mega|top|bun|buna|bune|buni|tare|mare|mari|mic|mici|gratis|sale|sold|solduri|stoc|suna|sunati|vino|veniti|alege|vezi|unic|firma|firme|fara|pentru|toate|orice|rate|bani|credit|credite|curs|cursuri|casa|case|haine|flori|usi|vin|vinuri|bere|miere|cafea|ceai|tort|torturi|taxi|copii|bilete|piese|pantofi|rochii|geci|mobila|saltea|saltele|covoare|perdele|rucsac|rucsacuri|telefoane|laptopuri|masini|anvelope|camere|cazare|terenuri|garsoniera|lectii|tabara|excursii|vacanta|salon|coafor|frizerie|masaj|pizza|nunta|nunti|botez|clinica|cabinet|medic|dentist|avocat|avocati|notar|contabil|electrician|caini|pisici|parfumuri|bijuterii|transport|non ?stop|(?:ieftin|gratuit|ofert|reducer|promoti|discount|lichidar|limitat|ultimel|cumpar|comand|rezerv|programeaz|grabeste|grabiti|profit|castig|livrar|livram|rapid|urgent|garant|calitat|profesion|premium|preturi|servici|magazin|online|original|exclusiv|special|bonus|cadou|atenti|important|deschis|inchir|vanzar|vindem|repar|montaj|montam|instala|curatenie|spalat|mutari|meditati|restaurant|catering|apartament|acoperis|fotograf|veterinar|stomatolog)[a-z]*|pret|pretul|inclus|inclusa)$/;
const G_CAPS = /(?<![\p{L}\p{N}])\p{Lu}{2,}(?:[\s-]+\p{Lu}{2,})*(?![\p{L}\p{N}])/gu;
/* felul greșelii și cum se spune; q: cuvintele găsite, many: sunt mai multe */
const G_WRONG = {
  caps: (q) => `cuvinte cu majuscule: ${q}`,
  marks: (q) => `semne repetate: ${q}`,
  odd: (q) => `litere stricate: ${q}`,
  signs: (q) => `emoji sau simboluri: ${q}`,
  space: (q) => `spațiu lipsă sau în plus: ${q}`,
  phone: (q) => `telefon în text: ${q}, iar locul lui în Google e la „elemente de apel”`,
  click: (q, many) =>
    `${q} se ${many ? "potrivesc" : "potrivește"} la orice reclamă; spune ce găsește omul`,
  bait: (q, many) => `${q} ${many ? "sunt momeli" : "e o momeală"}; spune direct despre ce e vorba`,
  cut: (q) => `text tăiat: ${q}`,
  name: (q, many) =>
    many
      ? `${q} sunt cu majuscule: dacă nu sunt mărci sau prescurtări, scrie-le normal`
      : `${q} e cu majuscule: dacă nu e o marcă sau o prescurtare, scrie-l normal`,
  bang: (q) =>
    `„!” în titlu: ${q}; la textele scurte de sub reclamă, Google îl dă ca exemplu de semn pus doar ca să atragă atenția. Scoate-l`,
  twice: (q, many) =>
    `${q} ${many ? "au un cuvânt" : "are același cuvânt"} de două ori; Google nu primește repetări fără rost`,
};
/* aceeași greșeală din mai multe rânduri se spune o singură dată, cu toate cuvintele ei */
const gSay = (list) =>
  Object.keys(G_WRONG).flatMap((k) => {
    /* același telefon, scris o dată cu spații și o dată fără, e un singur telefon */
    const bare = (hit) => (k === "phone" ? hit.replace(/[^\d*]/g, "") : hit),
      all = list.filter((x) => x[0] === k).map((x) => x[1]),
      hits = all.filter((hit, i) => all.findIndex((y) => bare(y) === bare(hit)) === i);
    return hits.length
      ? [
          G_WRONG[k](
            hits
              .slice(0, 4)
              .map((x) => `„${x}”`)
              .join(", "),
            hits.length > 1,
          ),
        ]
      : [];
  });
/* hard: Google respinge rândul; soft: mai bine altfel. Fiecare e [felul greșelii, cuvintele]. known: ce scrie autorul cu
   majuscule și în afara titlurilor, deci dinadins. */
function gOdd(t, k, known = new Set()) {
  const f = foldKeep(t),
    flat = adFlat(t),
    { marks, odd } = rShout(t, known),
    line = cut(t, 60),
    hard = [],
    soft = [];
  for (const run of t.match(G_CAPS) || []) {
    const left = run.split(/[\s-]+/).filter((w) => !known.has(foldKeep(w))),
      /* „CNPP” n-are nicio vocală, deci e sigur o prescurtare */
      plain = left.filter((w) => w.length > 3 && /[aeiou]/.test(foldKeep(w)));
    if (left.some((w) => G_LOUD.test(foldKeep(w))) || plain.length > 2) hard.push(["caps", run]);
    else for (const w of plain) soft.push(["name", w]);
  }
  for (const x of marks) hard.push(["marks", x]);
  for (const x of odd) hard.push(["odd", x]);
  if (!odd.length && /(?:^|\s)(?:\p{L} ){3,}\p{L}(?=\s|$)|\p{Ll}\p{Lu}\p{Ll}\p{Lu}/u.test(t))
    hard.push(["odd", line]);
  for (const x of t.match(G_SIGNS) || []) hard.push(["signs", x]);
  if (G_TIGHT.test(t.replace(G_SITE, " "))) hard.push(["space", line]);
  const phone = G_PHONE.exec(t);
  if (phone && !G_SPAN.test(phone[0])) hard.push(["phone", phone[0].trim()]);
  for (const [what, list] of [
    ["click", G_CLICK],
    ["bait", G_BAIT],
  ]) {
    const m = list.exec(flat);
    if (m) hard.push([what, adSaid(t, m[0].trim())]);
  }
  if (G_CUT.test(f)) hard.push(["cut", line]);
  if (k === "t" && !marks.length && t.includes("!")) soft.push(["bang", line]);
  if (k === "t" && gTwice(t)) soft.push(["twice", line]);
  return { hard, soft };
}
/* Mărcile și prescurtările pe care autorul le scrie el însuși cu majuscule, în afara titlurilor. Cine scrie tot rândul cu
   majuscule nu alege nimic dinadins. */
const gKnown = (o) =>
  new Set(
    [o.what, o.page, o.search]
      .map((x) => String(x || ""))
      .filter((x) => /\p{Ll}{3}/u.test(x))
      .flatMap((x) => x.match(/\p{Lu}{2,}/gu) || [])
      .map(foldKeep),
  );

/* Pasul următor, spus într-un titlu. Cele din al doilea rând pot fi și o descriere („copilul învață”, „cursul începe luni”),
   deci se cer la începutul titlului. */
const G_DO =
  /\b(?:comanda(?:ti)?|cumpara(?:ti)?|vezi|vedeti|alege(?:ti)?|cere(?:ti)?|suna(?:ti)?|scrie(?:ti)?|rezerva(?:ti)?|programeaza|programati|inscrie(?:ti)?|descarca(?:ti)?|calculeaza|calculati|compara(?:ti)?|probeaza|probati|testeaza|testati|incearca|incercati|afla(?:ti)?|intra(?:ti)?|vino|veniti|gaseste|gasiti|solicita(?:ti)?|cauta(?:ti)?|trimite(?:ti)?|completeaza|completati|descopera|adauga|verifica|configureaza|planifica|aplica|doneaza|inchiriaza|contacteaza|contactati|intreaba|intrebati|discuta|vorbeste|viziteaza|vizitati|evalueaza|obtine(?:ti)?|plaseaza|stabileste|personalizeaza|proiecteaza|rasfoieste|aboneaza|apeleaza|masoara|hai|haideti)\b|^(?:ia|fa|faceti|invata|primeste|primiti|vinde|treci|treceti|incepe(?! (?:luni|marti|miercuri|joi|vineri|sambata|duminica|pe|la|in|din)\b))\b/;
/* un fapt pe care omul îl poate verifica: o cifră cu măsura ei sau un program */
const G_FACT =
  /\d\s*(?:de\s+)?(?:mm|cm|m|km|mp|kg|g|grame|ml|l|litri|w|v|kw|mah|gb|tb|inch|h|ore|min|zile|ani|luni|minute|lectii|sedinte|persoane|oameni|locuri|camere|culori|marimi|modele|porturi|buzunare|bucati|recenzii)\b|\b(?:program|deschis)[a-z ]*:? *(?:pana la )?\d|\b\d{1,2} ?[–-] ?\d{1,2}\b/;
/* „cere o ofertă”, „sună pentru ofertă” și „ofertă personalizată” întreabă de preț, nu îl spun; „ofertă la saltele” e una */
const G_OFFER =
  /\b(?:gratuit[aei]?|gratis|reducer[a-z]*|redus[aei]?|promoti[a-z]*|discount|inclus[aei]?|ofert[ae] (?:la|zilei|saptamanii|lunii|anului|special[ae]|limitata|valabila|pana|de (?:iarna|vara|primavara|toamna|sezon|craciun|paste|lansare|black friday)|\d)|(?:la|super) oferta)\b|^oferte\b/;

/* Titluri care merg la orice reclamă. Un îndemn și atât: „Comandă acum”, „Vezi oferta”; unul e bun, mai multe ocupă locul. */
const G_PUSH =
  /^(?:comanda|comandati|cumpara|cumparati|vezi|vedeti|profita|profitati|intra|intrati|alege|incearca|afla|rezerva|suna|scrie|contacteaza|descopera|viziteaza|programeaza)(?: (?:o|l|le|ne|te|va))?(?: (?:acum|azi|astazi|aici|online|rapid|usor|simplu|pe|site|site ul|nostru|oferta|ofertele|noastre|noastra|produsele|colectia|gama|mai|mult|multe|detalii|detaliile|si|tu|chiar|de))*$/;
/* o vorbă mare, fără nimic despre ce se vinde: „Descoperă diferența”, „Calitate și pasiune” */
const G_HOLLOW =
  /^(?:(?:descopera|simte|vezi|gusta|traieste) (?:diferenta|experienta|magia|calitatea)|calitate (?:si|cu) (?:pasiune|incredere|traditie|profesionalism|seriozitate)|calitate (?:superioara|garantata|premium)|(?:alegerea|solutia) (?:ta|potrivita|perfecta|ideala|inteligenta|corecta)|alege inteligent|totul pentru tine|pentru tine si familia ta|asteptarea a luat sfarsit|bun venit(?: (?:la noi|pe site))?|bine (?:ai|ati) venit(?: (?:la noi|pe site))?|(?:te|va) asteptam(?: cu drag)?|doar la noi|suntem aici pentru (?:tine|voi)|mereu alaturi de (?:tine|voi)|(?:servicii|produse) de (?:calitate|top)|profesionalism si [a-z]+|increderea ta conteaza)$/;
function gEmpty(heads) {
  const has = (re) => heads.filter((x) => re.test(flatR(x.t).trim())),
    say = (list) => list.map((x) => `„${x.t}”`).join(", "),
    hollow = has(G_HOLLOW),
    push = has(G_PUSH).filter((x) => !hollow.includes(x));
  return [
    hollow.length
      ? `${say(hollow)} ${hollow.length === 1 ? "se potrivește" : "se potrivesc"} la orice: spune ce vinzi sau un fapt`
      : "",
    push.length > 2 ? `${say(push)} sunt doar îndemnuri: păstrează unul` : "",
  ]
    .filter(Boolean)
    .join("; ");
}

/* Prețurile a ce se vinde. Pe lângă ele mai sunt sume: cât costă livrarea, de la cât e gratuită, cât economisești, avansul.
   Acelea pot fi la fel și când prețul s-a schimbat sau pot lipsi de pe pagină. */
const G_ASIDE =
  /(?:livrare[a-z]*|transport[a-z]*|curier[a-z]*)[a-z :]{0,40}\d[\d.,]*\s*(?:de\s+)?(?:lei|ron)|\d[\d.,]*\s*(?:de\s+)?(?:lei|ron)\s*(?:pentru\s+)?(?:livrare|transport|curier|reducere|economie|avans|bonus)[a-z]*|\b(?:peste|minim(?:um)?|cel putin|economisesti|economie|reducere[a]?|mai ieftin cu|avans(?:ul)?|voucher(?:ul)?|card cadou|cupon(?:ul)?)\s+(?:e\s+)?(?:de\s+)?\d[\d.,]*\s*(?:de\s+)?(?:lei|ron)/g;
/* rând cu rând: „4.500 de lei” și, dedesubt, „Avans de 500 de lei” sunt două titluri */
const gPrices = (fold) => [
  ...new Set(fold.split("\n").flatMap((row) => moneyIn(row.replace(G_ASIDE, " ")))),
];
/* „150 de lei pe lună” și „1.800 de lei pe an” e același preț */
const gPaid = (a, b) => a === b || a * 12 === b || b * 12 === a;
/* un produs care se trimite, nu un serviciu: atunci se cere și cât costă livrarea */
const G_GOODS =
  /\b(?:in stoc|stoc(?:ul)?|comand[a-z]* online|magazin(?:ul)? online|in cos|retur[a-z]*|colet[a-z]*|bucat(?:a|i|ile)|marim[a-z]*|culor[a-z]*|culoarea|produs[a-z]*|livr[a-z]*)\b/;
/* Regulile numărate ale unei reclame Google. G: ce a întors gRead; tools: felul în care checkAd scrie un verdict. */
function gCheck(G, o, { rule, na, ask, unread, money, fold, price, C }) {
  const heads = G.t,
    H = heads.map((x) => foldKeep(x.t)),
    known = gKnown(o),
    long = G.all.filter((x) => x.n > G_MAX[x.k]),
    top = (k) => G[k].slice().sort((a, b) => b.n - a.n)[0];
  /* cât încape */
  if (!G.all.length) rule("r47", false, "nu găsesc niciun titlu: scrie-le câte unul pe rând");
  else
    rule(
      "r47",
      !long.length,
      long.length > 3
        ? `${long.length} rânduri nu încap: ${long.map((x) => `${gAt(x)} (${x.n} din ${G_MAX[x.k]})`).join(", ")}. Scoate din fiecare cât e peste`
        : long.length
          ? long
              .map(
                (x) =>
                  `${gAt(x)} are ${gSigns(x.n)}, încap ${G_MAX[x.k]}, deci scoate ${x.n - G_MAX[x.k]}: „${cut(x.t, 100)}”`,
              )
              .join("; ")
          : ["t", "d"]
              .filter((k) => G[k].length)
              .map(
                (k) =>
                  `${k === "t" ? "cel mai lung titlu" : "cea mai lungă descriere"} are ${top(k).n} din ${G_MAX[k]}`,
              )
              .join(", ") + " de semne",
    );
  /* câte sunt, fără cele scrise la fel */
  const n = { t: 0, d: 0 };
  for (const k of ["t", "d"]) n[k] = new Set(G[k].map((x) => flatR(x.t))).size;
  const have = `${gMany("t", n.t)} și ${gMany("d", n.d)}`,
    lacks = (min) =>
      ["t", "d"]
        .filter((k) => n[k] < min[k])
        .map((k) => gMany(k, min[k] - n[k]))
        .join(" și "),
    under = (min) => n.t < min.t || n.d < min.d;
  if (under(G_FEW))
    rule(
      "r48",
      false,
      `ai ${have}; Google cere cel puțin 3 titluri și 2 descrieri. Mai scrie ${lacks(G_FEW)}`,
    );
  else if (under(G_GOOD))
    rule(
      "r48",
      false,
      `ai ${have}; Google primește până la 15 și 4. Mai scrie măcar ${lacks(G_GOOD)}`,
      { stop: false },
    );
  else
    rule(
      "r48",
      true,
      n.t > G_FULL.t || n.d > G_FULL.d
        ? `ai ${have}; Google primește cel mult 15 și 4, deci alege-le pe cele mai bune`
        : have,
    );
  /* același lucru cu aproape aceleași cuvinte; restul îl judecă Claude, deci aici spun doar ce e sigur */
  const twins = [...gTwins(G.t), ...gTwins(G.d)];
  if (twins.length)
    rule(
      "r49",
      false,
      twins
        .slice(0, 3)
        .map(([a, b]) => `${gAt(a)} și ${gAt(b)}: „${a.t}”, „${b.t}”`)
        .join("; "),
    );
  /* cuvintele căutate */
  const W = gSearch(o.search),
    hit = (list) => list.filter((x) => W.some((w) => gHas(x.t, w))),
    inT = hit(heads).length;
  if (!W.length) unread("r50", "scrie în formular ce cuvinte caută oamenii");
  else if (!heads.length) unread("r50", "n-ai niciun titlu în care să le caut");
  else if (inT)
    rule(
      "r50",
      inT <= Math.max(2, (heads.length * 2) / 3),
      inT <= Math.max(2, (heads.length * 2) / 3)
        ? `apar în ${inT} din ${gMany("t", heads.length)}`
        : `apar în ${inT} din ${gMany("t", heads.length)}: lasă-le în cel mult jumătate, iar restul să spună altceva`,
    );
  else if (W.every((w) => gLen(w) > G_MAX.t) && hit(G.d).length)
    rule("r50", true, "sunt prea lungi pentru un titlu, dar apar într-o descriere");
  else
    rule(
      "r50",
      false,
      `niciun titlu nu are întreg ${W.slice(0, 2)
        .map((w) => `„${w}”`)
        .join(" sau ")}: pune-l, spus firesc, în 2–4 titluri`,
    );
  /* prețul sau oferta */
  const offer = heads.find(
      (_, i) => moneyIn(H[i]).length || percentIn(H[i]).length || G_OFFER.test(H[i]),
    ),
    given =
      price.now != null ||
      price.old != null ||
      price.ship === 0 ||
      money.length ||
      G_OFFER.test(fold);
  if (!given) na("r52", "n-ai dat niciun preț și nicio ofertă");
  else
    rule(
      "r52",
      !!offer,
      offer
        ? `îl spune ${gAt(offer)}: „${offer.t}”`
        : price.now != null
          ? `prețul, ${lei(price.now)}, nu apare în niciun titlu`
          : "ai scris un preț sau o ofertă, dar nu într-un titlu",
    );
  const doing = heads.find((_, i) => G_DO.test(H[i]));
  rule(
    "r53",
    !!doing,
    doing
      ? `o face ${gAt(doing)}: „${doing.t}”`
      : "niciun titlu nu are un îndemn: comandă, vezi, alege, cere, programează-te",
  );
  /* un fapt cu cifră se vede și fără Claude; dacă nu e niciunul, îl caută el printre cele fără cifră */
  const fact = heads.find((_, i) => G_FACT.test(H[i]));
  if (fact) rule("r51", true, `îl spune ${gAt(fact)}: „${fact.t}”`);
  const empty = gEmpty(heads);
  rule("r75", !empty, empty || "niciun titlu nu merge la orice reclamă");
  /* începe ca o continuare: „și livrare gratuită” */
  const tail = G.all.filter((x) => G_TAIL.test(foldKeep(x.t)));
  if (tail.length)
    rule(
      "r54",
      false,
      `${tail
        .slice(0, 3)
        .map((x) => `${gAt(x)}, „${cut(x.t, 60)}”,`)
        .join(" ")} începe ca o continuare a altui rând`,
    );
  /* cum e scris */
  const hard = [],
    soft = [];
  for (const x of G.all) {
    const y = gOdd(x.t, x.k, known);
    hard.push(...y.hard);
    soft.push(...y.soft);
  }
  const say = [...gSay(hard), ...gSay(soft)];
  rule(
    "r55",
    !say.length,
    say.length
      ? say.slice(0, 6).join("; ")
      : "fără majuscule, emoji, telefon sau semne puse ca să strige",
    say.length && !hard.length ? { stop: false } : {},
  );
  /* pagina pe care o deschide, cum a descris-o autorul */
  const there = foldKeep(o.page),
    ours = gPrices(fold),
    theirs = gPrices(there),
    cuts = [fold, there].map((x) => Math.max(0, ...cutPercents(x))),
    sums = (list) => list.slice(0, 4).map(lei).join(", ");
  if (ours.length && theirs.length && !ours.some((v) => theirs.some((w) => gPaid(v, w))))
    rule(
      "r56",
      false,
      `în reclamă scrii ${sums(ours)}, iar pagina, cum ai descris-o, are ${sums(theirs)}: pune același preț`,
      { stop: true },
    );
  else if (cuts[0] && cuts[1] && cuts[0] > cuts[1] + 0.5)
    rule(
      "r56",
      false,
      `reclama spune −${n2(cuts[0])}%, iar pagina, cum ai descris-o, −${n2(cuts[1])}%: scrie reducerea de pe pagină`,
      { stop: true },
    );
  else if (C.pagina) rule("r56", true, "ai confirmat că pagina arată același lucru");
  else
    ask(
      "r56",
      "pagina",
      "confirmă în formular că pagina pe care o deschide arată același lucru, cu același preț și aceeași reducere",
    );
}

/* ---------- setul nou: 15 titluri și 4 descrieri, numărate din nou aici ---------- */
/* o condiție sau un cost: fără ele, „Livrare gratuită, la comenzi peste 200 de lei” ar promite livrare gratuită oricui */
const G_CONDITION =
  /\b(?:peste|minim(?:um)?|doar|numai|la comenzi|la comanda|pana|daca|cu conditia|in limita|cel putin|cel mult|fara|exceptie|exclus|livr[a-z]*|transport[a-z]*|tax[ae]|rate|dobanda|pe luna|abonament[a-z]*|cu cardul|cu cod(?:ul)?)\b|\d\s*(?:%|(?:de )?(?:lei|ron|euro))/;
/* Un rând prea lung se scurtează doar la un capăt de idee: o descriere fără ultima propoziție, un titlu fără ce vine după
   ultima virgulă. Tăiat la mijloc, Google l-ar respinge ca text neterminat; fără condiția lui, ar minți. null: nu se poate
   scurta. */
function gFit(text, k) {
  const max = G_MAX[k],
    whole = gClean(String(text ?? "").replace(/\\n|\n/g, " ")),
    t = k === "t" ? whole.replace(/\.+$/, "") : whole;
  if (gLen(t) <= max) return { t };
  const parts = k === "d" ? splitLine(t) : t.split(/, /),
    glue = k === "d" ? " " : ", ";
  while (parts.length > 1) {
    if (G_CONDITION.test(foldKeep(parts.pop()))) return null;
    const s = parts.join(glue);
    if (gLen(s) <= max) return words(s).length > 1 ? { t: s, cut: true } : null;
  }
  return null;
}
/* Regulile de cinste pe care le poate călca și un singur rând: reducerea, graba, stocul, rata, sănătatea, recenziile, vina,
   mediul, prețul spus doar pe zi. Întoarce ce nu e în regulă la el, chiar dacă rândul a fost scris de autor. O reducere fără
   prețul de dinainte sau „doar 3 lei pe zi” la ceva care poate nu se plătește cu ziua nu se pot verifica, deci nu intră în
   setul nou. */
const G_FAIR = ["r20", "r21", "r22", "r23", "r24", "r25", "r27", "r28", "r29", "r31", "r40", "r60"];
const gUnfair = (doc, t, k) =>
  checkAd({
    ...adInput(doc),
    text: `${k === "t" ? "Titluri" : "Descrieri"}:\n${t}`,
    price: adPiecePrice(doc.price, t),
  }).res.filter(
    (r) => G_FAIR.includes(r.id) && !r.ok && (r.stop || r.asks || r.doubt || r.id === "r20"),
  );
/* un rând al autorului care se poate folosi așa cum e, ca să completeze setul */
const gOwn = (x, doc, known) =>
  x.n <= G_MAX[x.k] &&
  !gOdd(x.t, x.k, known).hard.length &&
  !G_TAIL.test(foldKeep(x.t)) &&
  adBare(x.t).trim() === x.t &&
  ![R_PROOF, R_PRAISE].some((list) => rFind(adFlat(x.t), list).length) &&
  !adStill({ doc, A: doc.analysis || {} }, x.t).length &&
  !gUnfair(doc, x.t, x.k).length;
/* Pune în set rândurile bune din ce a scris Claude. Ce e prea lung, inventat, repetat sau scris cum nu primește Google cade
   la refused, cu motivul lui. Întoarce unde a ajuns fiecare rând: „t3” → ["t", 2]. */
function gAdd(set, refused, v, ctx) {
  const { doc } = ctx,
    src = adSource(doc),
    known = gKnown(doc),
    laws = new Set(adLaws(ctx.A).map((x) => x.e.id)),
    place = new Map();
  const take = (k, x, i) => {
    const raw = txtOf(isObj(x) ? x.t : x);
    if (!raw || set[k].length >= G_FULL[k]) return;
    const fit = gFit(raw, k),
      t = fit ? fit.t : gClean(raw),
      twin = set[k].find((y) => gSame(y.t, t)),
      no = [
        ...(fit ? [] : [`are ${gSigns(gLen(t))}, iar la Google încap ${G_MAX[k]}`]),
        ...adBrought(newInAd(src, t)).map((y) => `aduce ${y}`),
        ...gSay(gOdd(t, k, known).hard),
        ...(twin ? [`spune același lucru ca „${twin.t}”`] : []),
      ];
    /* ce repetă din textul autorului, dar nu e cinstit sau n-a fost confirmat */
    if (!no.length)
      no.push(
        ...adStill(ctx, t).map((x) => `păstrează „${cut(x, 60)}”, fără dovadă`),
        ...gUnfair(doc, t, k).map((r) => rMeta(r.id, doc.kind).bad.toLowerCase()),
      );
    if (no.length) return void refused.push({ k, t: cut(t, 200), no });
    const law = String((isObj(x) && x.lege) || "")
      .replace(/^\[?lege:|\]$/g, "")
      .trim();
    set[k].push({
      t,
      n: gLen(t),
      ...(isObj(x) && txtOf(x.ideea) ? { idea: cut(x.ideea, 80) } : {}),
      ...(laws.has(law) ? { law } : {}),
      ...(fit.cut ? { cut: true } : {}),
    });
    place.set(k + (i + 1), [k, set[k].length]);
  };
  for (const [k, list] of [
    ["t", v.titluri],
    ["d", v.descrieri],
  ])
    (Array.isArray(list) ? list : []).slice(0, 30).forEach((x, i) => take(k, x, i));
  return place;
}
/* locurile rămase goale se umplu cu rândurile autorului care sunt bune așa cum sunt */
function gFill(set, doc) {
  const known = gKnown(doc);
  for (const x of gRead(adText(doc)).all)
    if (
      set[x.k].length < G_FULL[x.k] &&
      gOwn(x, doc, known) &&
      !set[x.k].some((y) => gSame(y.t, x.t))
    )
      set[x.k].push({ t: x.t, n: x.n, own: true });
}
/* câte mai lipsesc până la setul întreg */
const gLacks = (set) => ({ t: G_FULL.t - set.t.length, d: G_FULL.d - set.d.length });
/* v: {titluri: [{t, ideea, lege}], descrieri: […], fixeaza: [{rand: "t3", loc: "titlul 1", de_ce}], testeaza: {ce, de_ce},
   lipsesc: […], scos: […]} */
function readSet(v, ctx) {
  const { doc } = ctx,
    set = { t: [], d: [] },
    refused = [],
    place = gAdd(set, refused, v, ctx);
  if (!set.t.length && !set.d.length) return null;
  gFill(set, doc);
  /* „t3”, „Titlul 1”, „descrierea 2”: felul și numărul */
  const spot = (x) => /^(t|d)[a-z]*\s*(\d+)/.exec(foldA(x).trim())?.slice(1) || [];
  const pins = (Array.isArray(v.fixeaza) ? v.fixeaza : [])
    .filter(isObj)
    .map((x) => {
      const at = place.get(spot(x.rand).join("")),
        [k, i] = spot(x.loc);
      return at && at[0] === k && +i >= 1 && +i <= (k === "t" ? 3 : 2)
        ? { k, i: at[1], at: +i, why: cut(txtOf(x.de_ce) || "", 200) }
        : null;
    })
    .filter(Boolean)
    .slice(0, 3);
  const T = isObj(v.testeaza) && txtOf(v.testeaza.ce) ? v.testeaza : null,
    main = {
      head: "",
      body: gText(set),
      act: "",
      set,
      pins,
      hits: hitsOf(v.lovituri),
      ...(T ? { test: { what: cut(T.ce, 220), why: cut(txtOf(T.de_ce) || "", 220) } } : {}),
    };
  main.score = adScore(doc, main);
  return {
    set: true,
    main,
    alts: [],
    ...(txtOf(v.om) ? { om: cut(v.om, 300) } : {}),
    cap: readCap(v.cap),
    refused: refused.slice(0, 24),
    gone: adList(v.scos, 5),
    lacks: adList(v.lipsesc, 5, 120),
    before: adScore(doc),
    at: new Date().toISOString(),
  };
}
/* ce stă pe lângă reclamă: texte scurte (s) și linkuri, cu nume (t) și două rânduri (d) */
const G_BESIDE = { s: 25, t: 25, d: 35 };
/* Ce nu încape, ce repetă un titlu sau ce spune ceva nescris de autor cade fără nicio vorbă: sunt în plus, nu lipsesc nimănui. */
function readBeside(v, ctx, R) {
  const { doc } = ctx,
    src = adSource(doc),
    known = gKnown(doc),
    /* faptul poate fi și într-un titlu, că se văd doar trei; rândul copiat, nu */
    set = [...R.main.set.t, ...R.main.set.d].map((x) => flatR(x.t)),
    seen = [],
    good = (raw, max) => {
      const t = gClean(txtOf(raw) || "").replace(/[.\s]+$/, "");
      return t &&
        gLen(t) <= max &&
        !gOdd(t, "t", known).hard.length &&
        !newInAd(src, t).any &&
        !adEarly(ctx, t).length &&
        !gUnfair(doc, t, "t").length
        ? t
        : "";
    },
    fresh = (t) => t && !set.includes(flatR(t)) && !seen.some((y) => gSame(y, t)) && seen.push(t),
    short = (Array.isArray(v?.scurte) ? v.scurte : [])
      .slice(0, 12)
      .map((x) => good(x, G_BESIDE.s))
      .filter(fresh)
      .slice(0, 6),
    links = (Array.isArray(v?.linkuri) ? v.linkuri : [])
      .slice(0, 10)
      .filter(isObj)
      .map((x) => {
        const d = (Array.isArray(x.d) ? x.d : []).slice(0, 2).map((t) => good(t, G_BESIDE.d));
        return {
          t: good(x.t, G_BESIDE.t),
          /* Google cere amândouă rândurile sau niciunul */
          d: d.length === 2 && d.every(Boolean) ? d : [],
          page: cut(txtOf(x.pagina) || "", 90),
        };
      })
      .filter((x) => fresh(x.t))
      .slice(0, 6);
  /* de la două în sus: unul singur nu apare */
  return {
    short: short.length > 1 ? short : [],
    links: links.length > 1 ? links : [],
  };
}
/* rândurile venite la a doua cerere intră după cele dintâi, deci fixările rămân la locul lor; ale autorului, la urmă */
function growSet(R, v, ctx) {
  const { set } = R.main;
  for (const k of ["t", "d"]) set[k] = set[k].filter((x) => !x.own);
  gAdd(set, R.refused, v, ctx);
  gFill(set, ctx.doc);
  R.refused = R.refused.slice(0, 24);
  R.main.body = gText(set);
  R.main.score = adScore(ctx.doc, R.main);
}
