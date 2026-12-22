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
/* „Titluri:”, „Descriere 2: …”, „Headline 1: …”; un singur T sau D cere și numărul, ca „T-shirt” să rămână un cuvânt */
const G_LABEL =
  /^(titlu(?:l|ri|rile)?|headlines?|[ht](?=\s?\d)|descrier(?:e|ea|i|ile)|descriptions?|d(?=\s?\d))\s*\d{0,2}\s*(?:\(\s*\d{1,2}(?:\s*(?:\/|din)\s*\d{1,2})?\s*\)\s*)?(?:[:.)–—-]\s*(.*))?$/i;
/* adresa paginii are locul ei în formular; aici nu e nici titlu, nici descriere */
const G_SKIP =
  /^(?:(?:url|link|cale|path|pagin|adres)[\p{L} ]{0,24}:|(?:https?:\/\/|www\.)\S+$|[\w-]+(?:\.[\w-]+)*\.(?:ro|com|eu|net|org|shop|store|md)(?:\/\S*)?$)/iu;
/* Un rând fără etichetă, după lungime: titlul e scurt. Între 31 și 45 de semne e un titlu prea lung, dacă nu se termină ca o
   propoziție: așa omul vede cât are de tăiat. */
const gGuess = (t) => {
  const n = gLen(t);
  return n > 45 || (n > G_MAX.t && /[.!?…]["”»]?$/.test(t)) ? "d" : "t";
};
const gClean = (t) =>
  t
    .replace(/^\s*(?:[•▪●·]\s*|[-–—*]\s+|\d{1,2}[.)]\s+)/, "")
    /* numărul de semne pus de alte unelte: un rând „27/30” sau, la capăt, „(27/30)”, „(27 de caractere)” */
    .replace(/^\s*\d{1,2}\s?\/\s?(?:30|90)\s*$|\s*[([]\d{1,2}\s?\/\s?(?:30|90)[)\]]\s*$/, "")
    .replace(/\s*\(\d{1,2} (?:de )?(?:semne|caractere)\)\s*$/, "")
    .replace(/^\s*[„"«“]([^„"«“”»]*)["”»“]\s*$/, "$1")
    .replace(/\s+/g, " ")
    .trim();
/* Textul lipit, câte unul pe rând (merg și despărțite cu „ | ”, cum le arată Google). Întoarce titlurile și descrierile, în
   ordine: {k: "t" sau "d", t: textul, n: câte semne, i: al câtelea din felul lui}. */
function gRead(text) {
  const rows = String(text ?? "")
      .split(/\r\n?|\n|\t+| \| /)
      .slice(0, 300)
      .map((x) => gClean(x.slice(0, 1000)))
      .filter(Boolean),
    kindOf = (m) => (/^[th]/i.test(m[1]) ? "t" : "d"),
    labels = rows.map((x) => G_LABEL.exec(x)),
    /* „Descrieri:” e scris undeva; altfel, un rând lung de sub „Titluri:” e tot o descriere */
    split = labels.some((m) => m && kindOf(m) === "d"),
    out = { t: [], d: [] };
  let mode = null;
  rows.forEach((row, i) => {
    const m = labels[i];
    if (m && !m[2]) return void (mode = kindOf(m));
    if (!m && G_SKIP.test(row)) return;
    const t = m ? gClean(m[2]) : row;
    if (!/[\p{L}\p{N}]/u.test(t)) return;
    const k = m ? kindOf(m) : mode && (split || gGuess(t) === mode) ? mode : gGuess(t);
    out[k].push({ k, t, n: gLen(t), i: out[k].length + 1 });
  });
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
      .replace(/(\d) ?(?:de )?([a-z]+)(?= |$)/g, (all, n, u) => (G_UNIT[u] ? n + G_UNIT[u] : all))
      .split(" ")
      .filter((w) => w && !G_STOP.has(w))
      .map((w) => w.slice(0, 5)),
  );
/* „Transport gratis” și „Livrare gratuită” sunt o singură idee; la fel „cumpără” și „comandă” */
const gIdea = (t) =>
  gRoots(
    flatR(t)
      .replace(/\btransport(?:ul)?\b/g, "livrare")
      .replace(/\bgratis\b/g, "gratuit")
      .replace(/\bcumpara\b/g, "comanda"),
  );
/* aproape aceleași cuvinte sau unul singur în plus; înțelesul îl judecă Claude */
function gSame(a, b) {
  const x = gIdea(a),
    y = gIdea(b),
    both = [...x].filter((w) => y.has(w)).length;
  if (!both) return flatR(a) === flatR(b);
  return (
    both / (x.size + y.size - both) >= 0.75 ||
    (both > 1 && both === Math.min(x.size, y.size) && Math.abs(x.size - y.size) < 2)
  );
}
const gTwins = (list) =>
  list.flatMap((a, i) =>
    list
      .slice(i + 1)
      .filter((b) => gSame(a.t, b.t))
      .map((b) => [a, b]),
  );
/* un cuvânt pus de două ori în același titlu, de obicei ca să prindă mai multe căutări */
const gTwice = (t) => {
  const W = flatR(t)
    .trim()
    .split(" ")
    .filter((w) => /^[a-z]{4,}$/.test(w) && !G_STOP.has(w));
  return W.find((w, i) => W.some((v, j) => j > i && v.slice(0, 5) === w.slice(0, 5))) || "";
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
const gHas = (line, phrase) => {
  const have = gRoots(line);
  return [...gRoots(phrase)].every((w) => have.has(w));
};

/* ---------- ce nu primește Google într-un rând ---------- */
const G_SIGNS =
  /[\u00b7\u2022\u2190-\u21ff\u25a0-\u27bf\u2b00-\u2bff]|(?![©®™])\p{Extended_Pictographic}/gu;
/* un „40” fără plus e telefon doar lipit de celelalte cifre; „mărimi 40 38 36 34” nu e */
const G_PHONE =
  /(?<![\d.,])(?:\+\s?40|0040|0|40(?=[2378]\d{8}(?!\d)))[\s.-]?[2378]\d{1,2}(?:[\s.-]?\d{2,3}){2,3}(?!\d)/;
const G_CLICK =
  /\b(?:clic|click|apasa(?:ti)?) (?:aici|pe (?:reclama|anunt|link))[a-z]*|\bclick here\b/;
const G_BAIT =
  /\b(?:nu|n)[ -]o sa (?:i?ti )?(?:vina sa )?crezi\b|\bsecretul (?:pe care|ascuns|nespus)\b|\bafla secretul\b|\bce nu (?:i?ti spun[a-z]*|vor sa (?:stii|afli))\b|\bsocant[a-z]*|\bscandal[a-z]*/;
/* se termină înainte de capăt: „…”, o virgulă, „și”, „pentru” */
const G_CUT =
  /(?:…|\.\.\.|[,;:&-]|(?<!\d)\+)$| (?:si|sau|iar|dar|cu|de|la|pe|in|din|pentru|fara|prin|spre|catre|ca|sa|un|al|ale|despre|dupa|peste)$/;
/* începe ca o continuare a altui rând */
const G_TAIL =
  /^(?:si|iar|dar|insa|sau|plus|deci|de aceea|asa ca|pentru ca|fiindca|acesta|aceasta|acestea|acestia)\b/;
/* hard: Google respinge rândul; soft: mai bine altfel. known: numele scrise dinadins cu majuscule. */
function gOdd(t, k, known = new Set()) {
  const f = foldKeep(t),
    q = (list) =>
      [...new Set(list)]
        .slice(0, 4)
        .map((x) => `„${x}”`)
        .join(", "),
    { caps, marks, odd } = rShout(t, known),
    signs = t.match(G_SIGNS) || [],
    phone = G_PHONE.exec(t),
    hard = [],
    soft = [];
  if (marks.length) hard.push(`semne repetate: ${q(marks)}`);
  if (odd.length || /(?:^|\s)(?:\p{L} ){3,}\p{L}(?=\s|$)|\p{Ll}\p{Lu}\p{Ll}\p{Lu}/u.test(t))
    hard.push(`litere stricate: ${q(odd.length ? odd : [cut(t, 40)])}`);
  if (signs.length) hard.push(`emoji sau simboluri: ${q(signs)}`);
  if (phone) hard.push(`telefon în text: ${q([phone[0].trim()])}`);
  const click = G_CLICK.exec(f),
    bait = G_BAIT.exec(f);
  if (click)
    hard.push(`${q([adSaid(t, click[0])])} se potrivește la orice reclamă; spune ce găsește omul`);
  if (bait) hard.push(`${q([adSaid(t, bait[0])])} e o momeală; spune direct despre ce e vorba`);
  if (G_CUT.test(f)) hard.push(`text tăiat: ${q([cut(t, 60)])}`);
  if (caps.length > 1) hard.push(`cuvinte cu majuscule: ${q(caps)}`);
  else if (caps.length)
    soft.push(`${q(caps)} e cu majuscule: dacă nu e o marcă sau o prescurtare, scrie-l normal`);
  if (k === "t" && /(?<!!)!(?!!)/.test(t))
    soft.push(
      `„!” în titlu: ${q([cut(t, 40)])}; la rândurile scurte, Google îl dă ca exemplu de semn pus doar ca să atragă atenția. Scoate-l`,
    );
  if (/\p{L},\p{L}/u.test(t)) soft.push(`lipsește spațiul după virgulă: ${q([cut(t, 40)])}`);
  return { hard, soft };
}
/* mărcile și prescurtările pe care autorul le scrie el însuși cu majuscule, în afara titlurilor */
const gKnown = (o) =>
  new Set(
    (`${o.what || ""} ${o.page || ""} ${o.search || ""}`.match(/\p{Lu}{4,}/gu) || []).map(foldKeep),
  );

/* pasul următor, spus într-un titlu */
const G_DO =
  /\b(?:comanda(?:ti)?|cumpara(?:ti)?|vezi|vedeti|alege(?:ti)?|cere(?:ti)?|suna(?:ti)?|scrie(?:ti)?|rezerva(?:ti)?|programeaza(?:ti)?|inscrie(?:ti)?|descarca(?:ti)?|calculeaza(?:ti)?|compara(?:ti)?|probeaza(?:ti)?|testeaza(?:ti)?|incearca(?:ti)?|afla(?:ti)?|intra(?:ti)?|vino|veniti|gaseste|gasiti|solicita(?:ti)?|cauta(?:ti)?|trimite(?:ti)?|completeaza(?:ti)?|descopera|adauga|verifica|configureaza|planifica|aplica|doneaza|inchiriaza|ia)\b/;
/* un fapt pe care omul îl poate verifica: o cifră cu măsura ei sau un program */
const G_FACT =
  /\d\s*(?:de\s+)?(?:mm|cm|m|km|mp|kg|g|grame|ml|l|litri|w|v|kw|mah|gb|tb|inch|ore|zile|ani|luni|minute|lectii|sedinte|persoane|oameni|locuri|camere|culori|marimi|porturi|buzunare|bucati|recenzii)\b|\b(?:program|deschis)[a-z ]*:? *(?:pana la )?\d|\b\d{1,2} ?[–-] ?\d{1,2}\b/;
/* „cere o ofertă” întreabă de preț, nu îl spune */
const G_OFFER =
  /\b(?:gratuit[aei]?|gratis|reducer[a-z]*|redus[aei]?|promoti[a-z]*|discount|inclus[aei]?|(?<!\b(?:cere|cereti|solicita|solicitati|primesti) (?:o )?)ofert[aei])\b/;

/* Titluri care merg la orice reclamă. Un îndemn și atât: „Comandă acum”, „Vezi oferta”; unul e bun, mai multe ocupă locul. */
const G_PUSH =
  /^(?:comanda|comandati|cumpara|cumparati|vezi|vedeti|profita|profitati|intra|intrati|alege|incearca|afla|rezerva|suna|scrie|contacteaza|descopera|viziteaza|programeaza)(?: (?:o|l|le|ne|te|va))?(?: (?:acum|azi|astazi|aici|online|rapid|usor|simplu|pe|site|site ul|nostru|oferta|ofertele|noastre|noastra|produsele|colectia|gama|mai|mult|multe|detalii|detaliile|si|tu|chiar|de))*$/;
/* o vorbă mare, fără nimic despre ce se vinde: „Descoperă diferența”, „Calitate și pasiune” */
const G_HOLLOW =
  /^(?:(?:descopera|simte|vezi|gusta|traieste) (?:diferenta|experienta|magia|calitatea)|calitate (?:si|cu) (?:pasiune|incredere|traditie|profesionalism|seriozitate)|calitate (?:superioara|garantata|premium)|(?:alegerea|solutia) (?:ta|potrivita|perfecta|ideala|inteligenta|corecta)|alege inteligent|totul pentru tine|pentru tine si familia ta|asteptarea a luat sfarsit|(?:servicii|produse) de (?:calitate|top)|profesionalism si [a-z]+|increderea ta conteaza)$/;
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

/* prețurile a ce se vinde, fără cât costă livrarea: aceea poate fi la fel și când prețul s-a schimbat */
const G_SHIP =
  /(?:livrare[a-z]*|transport[a-z]*|curier[a-z]*)[a-z :]{0,20}\d[\d.,]*\s*(?:de\s+)?(?:lei|ron)|\d[\d.,]*\s*(?:de\s+)?(?:lei|ron)\s*(?:pentru\s+)?(?:livrare|transport|curier)[a-z]*/g;
const gPrices = (fold) => [...new Set(moneyIn(fold.replace(G_SHIP, " ")))];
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
  const twins = [...gTwins(G.t), ...gTwins(G.d)],
    twice = heads.filter((x) => gTwice(x.t));
  if (twins.length || twice.length)
    rule(
      "r49",
      false,
      [
        ...twins.slice(0, 3).map(([a, b]) => `${gAt(a)} și ${gAt(b)}: „${a.t}”, „${b.t}”`),
        ...twice.slice(0, 2).map((x) => `„${x.t}” are de două ori „${adSaid(x.t, gTwice(x.t))}”`),
      ].join("; "),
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
  const say = [...new Set([...hard, ...soft])];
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
  if (ours.length && theirs.length && !ours.some((v) => theirs.includes(v)))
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
/* Un rând prea lung se scurtează doar la un capăt de idee: o descriere fără ultima propoziție, un titlu fără ce vine după
   ultima virgulă. Tăiat la mijloc, Google l-ar respinge ca text neterminat. null: nu se poate scurta. */
function gFit(text, k) {
  const max = G_MAX[k],
    whole = gClean(String(text ?? "").replace(/\\n|\n/g, " ")),
    t = k === "t" ? whole.replace(/\.+$/, "") : whole;
  if (gLen(t) <= max) return { t };
  const parts = k === "d" ? splitLine(t) : t.split(/, /),
    glue = k === "d" ? " " : ", ";
  while (parts.length > 1) {
    parts.pop();
    const s = parts.join(glue);
    if (gLen(s) <= max) return words(s).length > 1 ? { t: s, cut: true } : null;
  }
  return null;
}
/* un rând al autorului care se poate folosi așa cum e, ca să completeze setul */
const gOwn = (x, known) => {
  const flat = adFlat(x.t);
  return (
    x.n <= G_MAX[x.k] &&
    !gOdd(x.t, x.k, known).hard.length &&
    !G_TAIL.test(foldKeep(x.t)) &&
    adBare(x.t).trim() === x.t &&
    ![R_PROOF, R_PRAISE, R_HURRY, R_STOCK, R_CROWD, R_HEALTH, R_ECO].some(
      (list) => rFind(flat, list).length,
    )
  );
};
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
        ...gOdd(t, k, known).hard,
        ...(twin ? [`spune același lucru ca „${twin.t}”`] : []),
      ];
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
    if (set[x.k].length < G_FULL[x.k] && gOwn(x, known) && !set[x.k].some((y) => gSame(y.t, x.t)))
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
      ...(T ? { test: { what: cut(T.ce, 220), why: cut(txtOf(T.de_ce) || "", 220) } } : {}),
    };
  main.score = adScore(doc, main);
  return {
    set: true,
    main,
    alts: [],
    refused: refused.slice(0, 24),
    gone: adList(v.scos, 5),
    lacks: adList(v.lipsesc, 5, 120),
    before: adScore(doc),
    at: new Date().toISOString(),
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
