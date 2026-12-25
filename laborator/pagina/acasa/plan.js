/* ---------- planul de postări ---------- */
/* Omul spune ce face și cât poate. Zilele, sărbătorile, împărțirea și schimbările de după le socotește pagina; AI-ul propune
   postări, iar trei oameni închipuiți aleg pe nevăzute la care s-ar opri. AI-ul nu dă nicio dată: arată o zi din listă cu numărul ei.
   O zi e un număr întreg (câte au trecut de la 1970), ca vara și iarna, sau ora altei țări, să nu mute nimic.
   Ce iese = { din, pana, ritm, la, cine, L: [{ d, fel, forma, unde, ce, prima, filmezi, loc, zi, gata }], alte, ale_lui, … }.
   Cât din plan vinde e alegerea noastră, nu o măsurătoare, iar pagina o spune. */
const PL = {
  zile: 31,
  ritm: 3 /* pe săptămână, când omul nu spune: „cat-de-des-postezi” din La zi */,
  implicit: 14 /* zile, când nu spune pe cât timp */,
  odata: 15 /* de la câte locuri goale în sus scriu doi deodată */,
  timp: 6 /* cu câte zile înainte se pune ce trebuie comandat din vreme */,
  rezerve: 12,
};
const plNr = (y, m, d) => Math.round(Date.UTC(y, m - 1, d) / 864e5);
const plDin = (iso) => {
  const m = /^(\d{4})-(\d\d)-(\d\d)$/.exec(String(iso ?? ""));
  return m ? plNr(+m[1], +m[2], +m[3]) : null;
};
const plIso = (n) => new Date(n * 864e5).toISOString().slice(0, 10);
/* 0 = duminică */
const plW = (n) => new Date(n * 864e5).getUTCDay();
const plLuna = (n) => new Date(n * 864e5).getUTCMonth();
const plAn = (n) => new Date(n * 864e5).getUTCFullYear();
const plData = (n) => new Date(n * 864e5).getUTCDate();
/* ziua de azi în România, oriunde ar fi telefonul */
const plAzi = (la) =>
  plDin(
    new Intl.DateTimeFormat("en-CA", {
      timeZone: "Europe/Bucharest",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).format(new Date(la || Date.now())),
  );
const PL_W = ["duminică", "luni", "marți", "miercuri", "joi", "vineri", "sâmbătă"];
const plZi = (n) => `${PL_W[plW(n)]}, ${plData(n)} ${H_LUNA[plLuna(n)]}`;
const plInterval = (a, b) =>
  a === b
    ? `${plData(a)} ${H_LUNA[plLuna(a)]}`
    : plLuna(a) === plLuna(b)
      ? `${plData(a)}–${plData(b)} ${H_LUNA[plLuna(b)]}`
      : `${plData(a)} ${H_LUNA[plLuna(a)]} – ${plData(b)} ${H_LUNA[plLuna(b)]}`;

/* ---------- zilele care contează în România ---------- */
/* Paștele ortodox, după calendarul vechi, plus cele 13 zile dintre calendare (bune între 1900 și 2099). Verificat pe 2024–2038. */
function plPaste(y) {
  const d = (19 * (y % 19) + 15) % 30,
    e = (2 * (y % 4) + 4 * (y % 7) - d + 34) % 7,
    s = d + e + 114;
  return plNr(y, Math.floor(s / 31), (s % 31) + 1) + 13;
}
/* a câta duminică din lună */
const plDuminica = (y, m, k) => {
  const n = plNr(y, m, 1);
  return n + ((7 - plW(n)) % 7) + 7 * (k - 1);
};
/* [când, numele, greutatea, liber prin lege, ce fac oamenii]. Când: [luna, ziua], un număr de zile față de Paște sau o funcție de
   an. Greutatea: 2 = o țin aproape toți, 1 = doar unii, 0 = doar e liber. Zilele libere sunt cele 17 din art. 139 din Codul muncii,
   citit la 25 decembrie 2026; Ziua Mamei și a Tatălui, din Legea 319/2009. */
const PL_ZILE = [
  [
    [1, 1],
    "Anul Nou și Sfântul Vasile",
    1,
    true,
    "se odihnesc; îi felicită pe cei cu numele Vasile",
  ],
  [[1, 2], "a doua zi de An Nou", 0, true, ""],
  [[1, 6], "Boboteaza", 1, true, "merg după apă sfințită"],
  [
    [1, 7],
    "Sfântul Ion",
    2,
    true,
    "îi felicită și îi vizitează pe cei cu numele Ion, Ioana, Ionuț",
  ],
  [[1, 24], "Ziua Unirii Principatelor", 1, true, "zi liberă, hora Unirii"],
  [[2, 14], "Valentine’s Day", 1, false, "cuplurile ies și își dau cadouri mici"],
  [[2, 24], "Dragobetele", 1, false, "ziua românească a îndrăgostiților"],
  [[3, 1], "Mărțișorul", 2, false, "dau și poartă mărțișoare"],
  [[3, 8], "8 Martie", 2, false, "flori și cadouri pentru mame, soții, profesoare, colege"],
  [[3, 9], "Mucenicii", 1, false, "se fac și se mănâncă mucenici"],
  [[3, 25], "Buna Vestire", 1, false, "se mănâncă pește"],
  [-48, "începutul Postului Paștelui", 1, false, "mulți trec pe mâncare de post"],
  [-7, "Floriile", 2, false, "salcie sfințită; ziua celor cu nume de floare"],
  [-2, "Vinerea Mare", 1, true, "zi de post și de liniște: nu e o zi de oferte"],
  [0, "Paștele ortodox", 2, true, "masă în familie, ouă roșii, drum la părinți"],
  [1, "a doua zi de Paște", 0, true, ""],
  [
    [4, 23],
    "Sfântul Gheorghe",
    2,
    false,
    "îi felicită pe cei cu numele Gheorghe, George, Georgiana",
  ],
  [[5, 1], "1 Mai", 2, true, "grătar, ieșit la iarbă verde, primul drum la mare"],
  [(y) => plDuminica(y, 5, 1), "Ziua Mamei", 1, false, "își sună sau își vizitează mama"],
  [(y) => plDuminica(y, 5, 2), "Ziua Tatălui", 1, false, "își sună tatăl"],
  [
    [5, 21],
    "Sfinții Constantin și Elena",
    2,
    false,
    "îi felicită pe cei cu numele Constantin, Costel, Elena",
  ],
  [39, "Înălțarea", 1, false, "ziua eroilor; se spune „Hristos s-a înălțat”"],
  [[6, 1], "Ziua Copilului", 2, true, "ies cu copiii și le iau ceva"],
  [49, "Rusaliile", 2, true, "ramuri de tei; sfârșit de săptămână lung"],
  [50, "a doua zi de Rusalii", 0, true, ""],
  [[6, 24], "Sânzienele", 1, false, "coronițe de sânziene; ziua Ioanei și a lui Ion de vară"],
  [
    [6, 29],
    "Sfinții Petru și Pavel",
    1,
    false,
    "îi felicită pe cei cu numele Petru, Petre, Pavel, Paul",
  ],
  [[7, 20], "Sfântul Ilie", 1, false, "îi felicită pe cei cu numele Ilie; bâlciuri la sate"],
  [
    [8, 15],
    "Sfânta Maria Mare",
    2,
    true,
    "îi felicită pe cei cu numele Maria, Mariana, Marian; multe hramuri",
  ],
  [[9, 8], "Sfânta Maria Mică", 1, false, "îi felicită pe cei cu numele Maria"],
  [[10, 14], "Sfânta Parascheva", 1, false, "pelerinaj la Iași; ziua celor cu numele Paraschiva"],
  [[10, 26], "Sfântul Dumitru", 1, false, "îi felicită pe cei cu numele Dumitru, Mitică, Dumitra"],
  [[10, 31], "Halloween", 1, false, "copiii și tinerii se costumează"],
  [
    [11, 8],
    "Sfinții Mihail și Gavriil",
    2,
    false,
    "îi felicită pe cei cu numele Mihai, Mihaela, Gabriel, Gabriela",
  ],
  [[11, 15], "începutul Postului Crăciunului", 1, false, "mulți trec pe mâncare de post"],
  [
    [11, 30],
    "Sfântul Andrei",
    2,
    true,
    "îi felicită pe cei cu numele Andrei, Andreea; usturoi la ferestre",
  ],
  [[12, 1], "Ziua Națională", 2, true, "steag, paradă, fasole cu ciolan"],
  [
    [12, 6],
    "Moș Nicolae",
    2,
    false,
    "copiii își lustruiesc ghetele; ziua celor cu numele Nicolae, Nicoleta",
  ],
  [[12, 25], "Crăciunul", 2, true, "masă în familie, colinde, cadouri"],
  [[12, 26], "a doua zi de Crăciun", 0, true, ""],
  [[12, 27], "Sfântul Ștefan", 2, false, "îi felicită pe cei cu numele Ștefan, Ștefania, Fane"],
  [[12, 31], "Revelionul", 2, false, "petrec noaptea dintre ani"],
];
const plAnZile = new Map();
function plZileAn(y) {
  if (!plAnZile.has(y)) {
    const P = plPaste(y);
    plAnZile.set(
      y,
      PL_ZILE.map(([c, nume, g, liber, fac]) => {
        const d =
          typeof c === "number" ? P + c : typeof c === "function" ? c(y) : plNr(y, c[0], c[1]);
        /* în 2027, 1 Mai e chiar în Sâmbăta Mare */
        return nume === "1 Mai" && d < P && d >= P - 6
          ? {
              d,
              nume,
              g: 1,
              liber,
              fac: "cade în Săptămâna Mare: zi liberă, fără grătar și petreceri",
            }
          : { d, nume, g, liber, fac };
      }),
    );
  }
  return plAnZile.get(y);
}
/* zilele cunoscute dintre două date; a doua zi după capăt intră și ea, fiindcă postarea ei se pune cu o seară înainte */
const plZile = (din, pana, ale_lui = []) =>
  [
    ...ale_lui
      .flatMap((x) =>
        /* „meciurile sunt sâmbăta”: câte una în fiecare săptămână */
        x.w == null
          ? [x]
          : Array.from({ length: pana - din + 2 }, (_, i) => ({ ...x, d: din + i })).filter(
              (y) => plW(y.d) === x.w,
            ),
      )
      .map((x) => ({ ...x, g: 3, liber: false, fac: "", a_lui: true })),
    ...plZileAn(plAn(din)),
    ...(plAn(pana + 1) > plAn(din) ? plZileAn(plAn(pana + 1)) : []),
  ]
    .filter((x) => x.d >= din && x.d <= pana + 1)
    .sort((a, b) => a.d - b.d || b.g - a.g);

/* ---------- ce a cerut: pe când și cât poate, din vorbele lui ---------- */
const PL_NUM = {
  o: 1,
  un: 1,
  una: 1,
  unu: 1,
  odata: 1,
  doua: 2,
  doi: 2,
  trei: 3,
  patru: 4,
  cinci: 5,
  sase: 6,
  sapte: 7,
  opt: 8,
  noua: 9,
  zece: 10,
};
const PL_N = `\\d{1,2}|${Object.keys(PL_NUM).join("|")}`;
const plNum = (x) => PL_NUM[x] ?? +x;
const PL_LUNI = H_LUNA.join("|");
const PL_LUNA3 = H_LUNA.map((x) => x.slice(0, 3)).join("|");
/* „martie” nu e marți, iar „3 luni” nu e luni */
const PL_WRE = [
  "duminic\\w*",
  "(?<!\\b(?:\\d+|o|doua|trei|patru|cinci|sase|cateva|multe) (?:de )?)(?:luni|lunea|lunile)\\b(?! de zile)",
  "mart(?:i|ea|ile)\\b",
  "miercur\\w*",
  "joi(?:a|le)?\\b",
  "viner(?:i|ea|ile)\\b(?! mare)",
  "sambat\\w*",
].map((x) => new RegExp(`\\b${x}`, "g"));
/* cum scrie lumea pe telefon: „2-3 pe sapt”, „3/saptamana”, „2x pe săpt.” */
const plClar = (text) =>
  String(text ?? "")
    .slice(0, 20000)
    .replace(/(?<!\p{L})s[aă]pt\.?(?!\p{L})/giu, "săptămână")
    .replace(
      /(?<!\p{L}|\d)(\d{1,2}|dou[aă]|trei|patru|cinci)\s*(?:[-–]|sau|ori|spre)\s*(?:\d{1,2}|trei|patru|cinci|[sș]ase)(?=(?:\s+\p{L}+)?\s*(?:pe|\/)\s*s[aă]pt)/giu,
      "$1",
    )
    .replace(/(\d)\s*x?\s*\/\s*(?=s[aă]pt|zi(?!\p{L})|lun)/giu, "$1 pe ")
    .replace(/(\d)\s*x(?=\s+pe\s)/giu, "$1");
/* lunile numite fără zi: „ianuarie”, „pe ian”, dar nu „7 ianuarie” sau „mai multe” */
const PL_SCURT = { ian: 1, febr: 2, feb: 2, apr: 4, iun: 6, iul: 7, aug: 8, sept: 9, sep: 9 };
Object.assign(PL_SCURT, { oct: 10, nov: 11, dec: 12 });
const PL_LUNA_RE = new RegExp(
  `(?<!\\d )(?:\\b(${PL_LUNI.replace("|mai|", "|")}|${Object.keys(PL_SCURT).join("|")})\\b|(?<=\\b(?:luna|lunii|pe|in|pentru|pt|toata|si) )(mai)(?=$| (?:pentru|pt|si|cu|la|de|din|pot|am|20\\d\\d)\\b))`,
  "g",
);
const plLuniSpuse = (s) =>
  [...s.matchAll(PL_LUNA_RE)]
    .map((m) => ({
      m: PL_SCURT[m[1]] || H_LUNA.indexOf(m[1] || m[2]) + 1,
      at: m.index,
      end: m.index + m[0].length,
      cu: /\b(?:luna|lunii|pe|in|pentru|pt|toata|si)(?: luna)? $/.test(s.slice(0, m.index)),
      din: /\bdin(?: luna)? $/.test(s.slice(0, m.index)),
    }))
    .filter((x) => !/\blui $/.test(s.slice(0, x.at)));
/* o dată spusă cu numere („7 ianuarie”, „14.01”): anul e cel în care încă n-a trecut */
function plDate(text, azi) {
  const f = foldA(text),
    out = [];
  const put = (d, m, at, len, an) => {
    if (m < 1 || m > 12 || d < 1 || d > 31) return;
    let n = plNr(an ? (an < 100 ? 2000 + an : an) : plAn(azi), m, d);
    if (!an && n < azi - 7) n = plNr(plAn(azi) + 1, m, d);
    if (plData(n) === d) out.push({ d: n, at, len });
  };
  for (const m of f.matchAll(
    new RegExp(
      `(?<![\\d.,])(\\d{1,2})(?:-a)?\\s+(${PL_LUNA3}|noi)[a-z]*\\b(?!\\s+(?:mult|putin|bun|departe|tarziu))(?:\\s+(20[2-9]\\d)\\b)?`,
      "g",
    ),
  ))
    put(
      +m[1],
      m[2] === "noi" ? 11 : H_LUNA.findIndex((x) => x.startsWith(m[2])) + 1,
      m.index,
      m[0].length,
      +m[3],
    );
  /* „14.01”, „14/1”, „14.01.2027”; „nota 4.5” și „9.50 lei” nu sunt zile */
  for (const m of f.matchAll(
    /(?<![\d.,:/])(?<!\bora |\borele |\bnota )(\d{1,2})(?:\.(\d\d)|\/(\d{1,2}))(?:[./](20[2-9]\d|[2-9]\d))?(?!\d|[.,/]\d|\s*(?:lei|ron|euro|kg|km|mii|%))/g,
  ))
    put(+m[1], +(m[2] || m[3]), m.index, m[0].length, +m[4]);
  return out.sort((a, b) => a.at - b.at);
}
/* sărbătorile pentru care se face un plan; „plan pentru Maria” nu e despre Sfânta Maria */
const PL_TINTE = [
  [/^craciun/, "Crăciunul"],
  [/^(?:pasti|paste)/, "Paștele ortodox"],
  [/^revelion/, "Revelionul"],
  [/^valentin/, "Valentine’s Day"],
  [/^dragobete/, "Dragobetele"],
  [/^martisor/, "Mărțișorul"],
  [/^halloween/, "Halloween"],
  [/^mos(?:ul)? nicolae/, "Moș Nicolae"],
];
function plTinta(text, s, D, maine) {
  for (const m of s.matchAll(/\b(?:de|pentru|pt) (?=[cprvdmh])/g)) {
    const rest = s.slice(m.index + m[0].length),
      nume = PL_TINTE.find(([re]) => re.test(rest))?.[1],
      z =
        nume &&
        [...plZileAn(plAn(maine)), ...plZileAn(plAn(maine) + 1)].find(
          (x) => x.nume === nume && x.d >= maine,
        );
    if (z) return z.d;
  }
  /* o dată de departe contează doar când e a unui eveniment sau planul e „pentru” ea; „am deschis pe 5 mai”, nu */
  const f = foldA(text);
  return (
    D.find(
      (x) =>
        x.d >= maine &&
        (/\b(?:de|pentru|pt)\s*$/.test(f.slice(0, x.at)) ||
          PL_ALE_LUI.test(f.slice(Math.max(0, x.at - 60), x.at + x.len + 40))),
    )?.d || 0
  );
}
/* pe când îl vrea; spus = false când n-a zis nimic */
function plCand(text, azi) {
  /* „deschis luni până vineri, 9–19” e programul lui, nu perioada planului */
  text = plClar(text).replace(/[^,.;!?\n]+/g, (c) =>
    PL_ORAR.test(foldA(c)) && !/\b(?:post|plan|calendar|clip|film)/.test(foldA(c)) ? " " : c,
  );
  const s = simplu(text),
    D = plDate(text, azi),
    out = (din, pana, more = {}) => ({ din, pana: Math.max(din, pana), spus: true, ...more }),
    maine = azi + (/\b(?:incepand|incep|de) (?:cu |de )?azi\b/.test(s) ? 0 : 1);
  /* „din 10 până în 20 ianuarie”, „10–20 ianuarie”, „între 5 și 12 februarie” */
  const r = new RegExp(
    `\\b(?:(?:din|de la|de pe|intre|pe|in|perioada) )?(\\d{1,2})(?: (${PL_LUNA3}|noi)[a-z]*)? ((?:(?:si|pana|la|in|pe) )*)(\\d{1,2}) (${PL_LUNA3}|noi)[a-z]*\\b`,
  ).exec(s);
  /* „concert pe 3 și 10 ianuarie” sunt două zile, nu un interval */
  if (r && !/\bpana$/.test(s.slice(0, r.index).trim()) && (r[3] !== "si " || /^intre/.test(r[0]))) {
    const luna = (x) => (x === "noi" ? 10 : H_LUNA.findIndex((y) => y.startsWith(x))) + 1,
      b0 = plNr(plAn(azi), luna(r[5]), +r[4]),
      b = b0 < azi ? plNr(plAn(azi) + 1, luna(r[5]), +r[4]) : b0;
    let a = plNr(plAn(b), luna(r[2] || r[5]), +r[1]);
    if (a > b) a = plNr(plAn(b) - 1, luna(r[2] || r[5]), +r[1]);
    if (a < b && b - a < 120) return out(Math.max(a, maine), b);
  }
  /* „28.12 - 05.01”, „din 28.12.2026 până în 10.01.2027” */
  if (
    D.length > 1 &&
    D[1].d > D[0].d &&
    D[1].d - D[0].d < 400 &&
    /^[\s–-]*(?:(?:pana|la|in|pe)\s+)*$/.test(foldA(text).slice(D[0].at + D[0].len, D[1].at))
  )
    return out(Math.max(D[0].d, maine), D[1].d);
  const start = /\b(?:de|incepand|incep|din) (?:cu |de |pe |la )?(?:data de )?(?:luni|\d)/.test(s)
      ? D.find((x) => {
          /* „am locuri din 11 ianuarie” nu spune când începe planul */
          const c = foldA(text)
            .slice(0, x.at)
            .split(/[.,;!?\n]/)
            .at(-1);
          return (
            /\b(?:de|cu|din|pe|la)\s*$/.test(c) &&
            (/\b(?:plan|calendar|post|incep|film|vreau)/.test(c) ||
              /^\s*(?:de|din)(?: pe| la)?\s*$/.test(c)) &&
            !/\b(?:locuri|curs\w*|meci\w*|concert\w*)\b/.test(c)
          );
        })?.d
      : null,
    deluni =
      /\b(?:de|incepand (?:cu|de)) luni\b/.test(s) && !/\bafara de luni\b/.test(s)
        ? azi + ((8 - plW(azi)) % 7 || 7)
        : 0,
    din = Math.max(maine, (!/\bpana\b/.test(s) && start) || deluni || maine);
  const M = plLuniSpuse(s),
    cap = (m, y) => plNr(m === 12 ? y + 1 : y, m === 12 ? 1 : m + 1, 1) - 1,
    /* luna care vine, dacă omul nu spune anul */
    anul = (m) => (cap(m, plAn(azi)) < maine ? plAn(azi) + 1 : plAn(azi)),
    /* „pe ianuarie …, ca să am clienți până la Paște”: perioada e ianuarie */
    lunaIntai = M.some((x) => x.cu && !x.din && x.end < s.search(/\bpana\b/));
  if (/\bpana\b/.test(s) && !lunaIntai) {
    const rest = s.slice(s.search(/\bpana\b/)),
      at = foldA(text).search(/\bpana\b/),
      d = D.find((x) => x.at > at),
      de = D.find((x) => x.at < at)?.d,
      din0 = M.find((x) => x.din && x.end < s.length - rest.length),
      a = de && de > azi ? de : din0 ? Math.max(maine, plNr(anul(din0.m), din0.m, 1)) : din,
      an = anul(12),
      feast = (k) => {
        const W4 = radacini(rest).slice(0, k);
        return [...plZileAn(plAn(azi)), ...plZileAn(plAn(azi) + 1)].find(
          (x) => x.g && x.d > azi && plNumita(x.nume).some((w) => W4.some((y) => potrivesc(w, y))),
        );
      };
    /* „până la Paște, care e pe 10 aprilie”: Paștele îl știe pagina */
    if (feast(3)) return out(a, feast(3).d - 1);
    if (d) return out(a, d.d);
    if (feast(5)) return out(a, feast(5).d - 1);
    if (/^pana (?:la|in) (?:sfarsitul|finalul|capatul) lunii/.test(rest))
      return out(a, plNr(plAn(azi), plLuna(azi) + 2, 1) - 1);
    if (/^pana (?:la|in|de) (?:(?:sfarsitul|finalul|capatul) anului|anul nou|la anul)\b/.test(rest))
      return out(a, plNr(an, 12, 31));
    const capat =
        /^pana (?:la|in|de|pe) (?:(sfarsitul|finalul|capatul) (?:lunii |lui )?)?(?:luna )?(\w+)/.exec(
          rest,
        ),
      l = capat && (H_LUNA.indexOf(capat[2]) + 1 || PL_SCURT[capat[2]]);
    if (l) {
      const y = anul(l);
      return out(a, capat[1] ? cap(l, y) : Math.max(plNr(y, l, 1) - 1, a));
    }
    const w = PL_WRE.findIndex((re) => rest.slice(0, 30).search(re) >= 0);
    if (w >= 0) return out(a, a + ((w - plW(a) + 7) % 7 || 7));
  }
  /* „pe 30 de zile”, „următoarele două săptămâni”; „am deschis de 3 luni” nu e o perioadă */
  const n = new RegExp(
    `\\b(?:pe|pentru|pt|timp de|urmatoarele|urmatorii|urmatoarea|primele|inca|(?:plan|calendar)\\w*(?: \\w+){0,3} de|zile de) (?:urmatoarele |vreo |cam )?(${PL_N}) (?:de )?(zi(?:le)?|saptaman\\w*|luna|luni)\\b`,
  ).exec(s);
  if (n) {
    const k = plNum(n[1]) * (/^z/.test(n[2]) ? 1 : /^s/.test(n[2]) ? 7 : 30);
    if (k > 0) return out(din, din + k - 1, { cerut: k });
  }
  /* „pe ianuarie”, „plan postari ian”, „ianuarie și februarie” */
  const m = M.find((x) => x.cu && !x.din) || M.find((x) => !x.din);
  if (m) {
    const an = +(/\b20[2-9]\d\b/.exec(s)?.[0] || 0),
      y = an || anul(m.m),
      m2 = M.find(
        (x) => x.at > m.end && /^(?: si| la| pe| in| luna| toata)* $/.test(s.slice(m.end, x.at)),
      );
    if (cap(m.m, y) >= maine)
      return out(
        Math.max(plNr(y, m.m, 1), maine),
        m2 ? cap(m2.m, m2.m < m.m ? y + 1 : y) : cap(m.m, y),
      );
  }
  if (/\b(?:pe|pentru|pt) (?:(?:un|tot|toat) )?(?:an(?:ul)?\b|20[2-9]\d\b)/.test(s))
    return out(din, din + 364);
  const luni = azi + ((8 - plW(azi)) % 7 || 7),
    prima = (k) =>
      plNr(plAn(azi) + Math.floor((plLuna(azi) + k) / 12), ((plLuna(azi) + k) % 12) + 1, 1);
  if (/\bluna (?:viitoare|urmatoare|care vine)\b/.test(s)) return out(prima(1), prima(2) - 1);
  if (/\bsaptaman\w* (?:viitoare|urmatoare|care vine)\b/.test(s)) return out(luni, luni + 6);
  if (
    /\bweekend|\bsfarsitul? de saptamana/.test(s) &&
    !/\b(?:doar|numai|fara|si) (?:in |de )?weekend/.test(s)
  ) {
    const sam = azi + ((6 - plW(azi) + 7) % 7);
    return out(Math.max(sam, maine), Math.max(sam + 1, maine));
  }
  if (/\bsaptaman\w* (?:asta|aceasta|curenta)\b|\bsaptamana (?:mea|noastra)\b/.test(s)) {
    /* vineri, din „săptămâna asta” au rămas două zile: planul ține șapte */
    const dum = luni - 1;
    return dum - maine >= 2 ? out(maine, dum) : out(maine, maine + 6, { scurta: true });
  }
  if (/\bluna (?:asta|aceasta|curenta)\b|\btoata luna\b/.test(s))
    return prima(1) - 1 - maine >= 6
      ? out(maine, prima(1) - 1)
      : out(maine, maine + 29, { scurta: true });
  if (/\bo luna\b|\blunar\w*\b/.test(s)) return out(din, din + 29);
  if (
    /\b(?:o|pe|cate o|plan\w*|calendar\w*) saptaman(?:a|al)\b(?! (?:pot|am|fac))/.test(
      s.replace(new RegExp(`\\b(?:${PL_N})(?: \\w+){0,3} pe saptamana`, "g"), " "),
    ) ||
    /\b(?:plan|calendar)\w* (?:\w+ ){0,3}saptamanal\b/.test(s)
  )
    return out(din, din + 6);
  /* fără perioadă, dar cu o zi anume: „plan de postări de Crăciun”, „pentru concertul din 5 februarie” */
  const tinta = plTinta(text, s, D, maine);
  if (tinta)
    return {
      din: tinta - maine < PL.zile ? din : tinta - PL.implicit + 1,
      pana: tinta - maine < PL.zile ? Math.max(tinta, din + PL.implicit - 1) : tinta,
      spus: false,
      tinta,
    };
  return { din, pana: din + PL.implicit - 1, spus: false };
}
const PL_ORAR =
  /\b(?:deschis[iae]?|orar\w*|programul|program (?:de|luni|zilnic)|lucram|inchis[iae]?)\b/;
/* zilele săptămânii numite de om, în ordinea lor din text */
const plWeek = (s) =>
  PL_WRE.flatMap((re, w) =>
    [...s.matchAll(re)].map((m) => ({ w, at: m.index, len: m[0].length })),
  ).sort((a, b) => a.at - b.at);
/* „avem concert pe 16 ianuarie”, „meciurile de acasă sunt sâmbăta de la 11”: zilele lui, spuse din prima */
const PL_ALE_LUI =
  /\b(?:meci|concert|spectacol|targ|slujb|cantam?\b|karaoke|curs(?:ul|uri|urile)?\b|antrenament|atelier|degustar|repetiti|proiecti|recital|premier|lansar|deschider|aniversar|hram|serba|festival|vernisaj|competiti|concurs|tabar|bal(?:ul)?\b|ziua (?:orasului|comunei|satului|portilor))\w*/;
/* cu o dată lângă, orice „facem”, „avem”, „începe” e o zi de-a lui: „pe 20 ianuarie facem o seară deschisă” */
const PL_CEVA =
  /\b(?:avem|facem|fac|tinem|organiz\w*|are loc|vine|vin|sosesc|soseste|primim|incep\w*|deschidem|lansam|inchis\w*|nu lucram|inventar\w*|locuri|ziua|implinim)\b/;
const PL_TRECUT =
  /\b(?:am|a|au|s a|ne am|m a|mi a) (?:deschis|inceput|fost|avut|facut|implinit|venit|murit|lovit|lasat|dat|lansat)\b/;
/* ce rămâne din propoziție după ce iei data din ea: „concert la căminul cultural” */
const plNumeDin = (text, at, len) =>
  hStr(
    `${text
      .slice(0, at)
      /* „concertul de vineri, 9 ianuarie”: ziua o spune data */
      .replace(
        /\s(?:de |pe )?(?:luni|mar[țt]i|miercuri|joi|vineri|s[âa]mb[ăa]t[ăa]|duminic[ăa])[\s,]*$/iu,
        " ",
      )
      .replace(/\s(?:pe|din|de|în|in|la)\s*$/iu, "")} ${text.slice(at + len)}`
      .replace(/\s+/g, " ")
      .replace(
        /^[\s,.:;–-]*(?:(?:și|si|da|pe|în|in|la noi|la|avem|am|facem|fac|organizăm|organizam|ținem|tinem|e|este|sunt|vine|mai|vineri|luni|marți|marti|miercuri|joi|sâmbătă|sambata|duminică|duminica|,)(?![\p{L}])[\s,]*)+/iu,
        "",
      )
      .replace(/(?<=\s)(?:sunt|este|e|se țin|se tin)\s+(?=(?:de )?la\s)/iu, "")
      .replace(/(?<!\p{L})(?:în|in) fiecare(?=\s|$)/iu, "")
      .replace(/(?:[\s,.]+(?:e|este|sunt|avem|am|pe|în|in|la))*[\s,.!?]*$/iu, ""),
    70,
  );
/* „sâmbăta” și „lunea” sunt în fiecare săptămână, „sâmbătă” și „luni”, o singură dată. Scrise fără diacritice, „sambata” și
   „duminica” nu spun care: atunci hotărăsc vorbele de lângă, mai multe („meciurile”) sau un obicei („cântăm”, „de obicei”). */
const plMereu = (f, zi, tot) =>
  /^(?:lunea|mar[țt]ea|miercurea|joia|vinerea|sâmbăta)$/iu.test(zi.trim()) ||
  (/^duminica$/i.test(zi.trim()) && /[ăâîșț]/i.test(tot)) ||
  /\b(?:in fiecare|mereu|de obicei|saptamanal|cantam|karaoke|program\w*|meciuri\w*|slujbe\w*|cursuri\w*|concerte\w*|spectacole\w*|antrenamente\w*|repetiti(?:i|ile)|atelierele|ateliere|targuri\w*|degustari\w*|lectii\w*|sedinte\w*)\b/.test(
    f,
  );
function plAleLui(text, azi) {
  const out = [];
  const bucati = String(text ?? "")
    /* „vineri, 9 ianuarie”: virgula nu rupe ziua de data ei */
    .replace(
      /(?<=(?:luni|mar[țt]i|miercuri|joi|vineri|s[âa]mb[ăa]t[ăa]|duminic[ăa])),\s+(?=\d)/giu,
      " ",
    )
    .split(/[.;!?\n]+\s|\n|,(?!\d)/);
  for (const [i, said] of bucati.entries()) {
    /* „plan de postări pentru concertul din 5 martie”, „scrie-mi o postare pentru concertul de vineri, 9 ianuarie” */
    const rest = said.replace(
        /^.*?\b(?:plan|calendar|post[aă]r|story|clip|text|afi[sș]|mesaj)\p{L}*\s.*?(?<!\p{L})(?:pentru|pt)\s+/iu,
        "",
      ),
      c = PL_ALE_LUI.test(foldA(rest)) ? rest : said;
    const f = foldA(c);
    if (PL_TRECUT.test(simplu(c))) continue;
    if (
      !(
        PL_ALE_LUI.test(f) ||
        (PL_CEVA.test(f) && plDate(c, azi).length === 1) ||
        (/\bin fiecare\b/.test(f) && !/\b(?:deschis|inchis|liber|program)\w*/.test(f))
      ) ||
      /\b(?:plan|calendar|post\w*|filmez|pun|pana)\b/.test(f)
    )
      continue;
    const [d] = plDate(c, azi),
      [w, ...alte] = plWeek(f);
    if (d) {
      /* „…, de la 17”, spus după virgulă */
      const ora = /^\s*(?:de )?la (?:ora )?\d{1,2}(?:[:.]\d\d)?\s*$/i.exec(
          bucati[i + 1] || "",
        )?.[0],
        nume = plNumeDin(c, d.at, d.len);
      out.push({ d: d.d, nume: nume && ora ? `${nume}, ${ora.trim()}` : nume });
    } else if (w && !alte.length && !/\b(?:asta|aceasta|viitoare|trecuta)\b/.test(f)) {
      const nume = plNumeDin(c, w.at, w.len);
      if (plMereu(f, c.slice(w.at, w.at + w.len), String(text))) out.push({ w: w.w, nume });
      else {
        /* „vin la târg sâmbătă” e sâmbăta care vine */
        let d1 = azi + 1;
        while (plW(d1) !== w.w) d1++;
        out.push({ d: d1, nume });
      }
    }
  }
  return out.filter((x) => x.nume).slice(0, 4);
}
/* cât poate: { ritm pe săptămână, total, zile: doar în zilele astea, nu: în astea nu } */
const PL_CE =
  "(?:(?:de|maxim|maximum|cel mult|ori|dati|data|zile|una|bucati|postar\\w*|clip\\w*|video\\w*|reel\\w*|text\\w*|poz[ae]|story\\w*) ){0,3}";
function plRitm(text) {
  const clar = plClar(text),
    s = simplu(clar),
    out = {},
    nu =
      /\b(?:fara|nu (?:mai )?(?:postez|vreau|pot|pun|lucrez)|scoate|afara de|in afara de|mai putin) (?:in |de |si |postari\w* (?:de |din )?)*((?:(?:duminic|luni|lunea|marti|martea|miercur|joi|viner|sambat|weekend)\w*(?: si | sau | nici | )?)+)/.exec(
        s,
      );
  /* „joi nu pot”, „duminica nu postăm” */
  const invers =
    !nu &&
    /\b((?:(?:duminic|luni|lunea|marti|martea|miercur|joi|viner|sambat)\w*(?: si )?)+) nu (?:mai )?(?:pot|putem|post\w*|pun\w*|filmez|filmam)\b/.exec(
      s,
    );
  if (invers) out.nu = [...new Set(plWeek(invers[1]).map((x) => x.w))];
  if (nu)
    out.nu = [
      ...new Set([...plWeek(nu[1]).map((x) => x.w), ...(/weekend/.test(nu[1]) ? [0, 6] : [])]),
    ];
  const rest = nu || invers ? s.replace((nu || invers)[0], " ") : s,
    only =
      /\b(?:doar|numai|postez|postam|pot|pun|in fiecare|cate una|mereu)(?: (?:sa|postez|pun|si|doar|numai|cate|una|in|de|pe|filmez))* ((?:(?:duminic|luni|lunea|marti|martea|miercur|joi|viner|sambat|weekend)\w*(?: si | sau | )?)+)/.exec(
        rest,
      );
  /* „marți și vineri”, spus singur, sunt zilele de postat; „antrenamente marți și joi” sau „deschis luni și marți”, nu */
  const doua =
    /\b((?:(?:duminic|luni|lunea|marti|martea|miercur|joi|viner|sambat)\w* )+si (?:duminic|luni|lunea|marti|martea|miercur|joi|viner|sambat)\w*)/.exec(
      rest,
    );
  if (
    doua &&
    !only &&
    !/\b(?:program\w*|deschis\w*|inchis\w*|lucr\w*|meci\w*|antrenament\w*|curs\w*|liber\w*|cant\w*|concert\w*|livr\w*|primesc|primim|avem|am)\b/.test(
      rest.slice(Math.max(0, doua.index - 40), doua.index),
    )
  )
    out.zile = [...new Set(plWeek(doua[1]).map((x) => x.w))];
  /* „marfă nouă în fiecare joi” spune ce se întâmplă joia, nu când postează */
  if (
    only &&
    !/\bpana\b/.test(rest.slice(0, only.index).slice(-12)) &&
    (!/^in fiecare/.test(only[0]) ||
      /\b(?:post|pun|film|public|plan|calendar)\w*/.test(
        rest.slice(Math.max(0, only.index - 40), only.index),
      ))
  ) {
    const L = [...plWeek(only[1]).map((x) => x.w), ...(/weekend/.test(only[1]) ? [6, 0] : [])];
    /* „am timp să filmez doar duminica”: atunci filmează; de pus, pune un clip gata făcut și marți */
    const filmat =
      /\b(?:film\w*|pozez\w*|poze|timp)\b/.test(
        `${rest.slice(Math.max(0, only.index - 24), only.index)} ${only[0]}`,
      ) && !/\b(?:post(?:ez|am|a)|pun|public)\b/.test(only[0]);
    if (L.length && filmat) out.filmez = [...new Set(L)];
    else if (L.length) out.zile = [...new Set(L)];
  }
  /* „lucrăm 6 zile pe săptămână”, „vând 30 de eclere pe zi” nu spun cât postează */
  const r = clar
      .split(/[,.;:!?\n]+/)
      .map(simplu)
      .filter(
        (c) =>
          /\b(?:post|clip|film|public)\w*/.test(c) ||
          !/\b(?:deschi\w*|inchis\w*|lucr\w*|livr\w*|vand\w*|vind\w*|vin|clienti|oameni|program\w*|antren\w*|copii|coc\w*|cant\w*)\b/.test(
            c,
          ),
      )
      .join(" | "),
    la =
      /\b(?:o data|una|un clip|o postare|cate una) la (?:fiecare )?(\d{1,2}|doua|trei|patru|cinci|sase|sapte|zece) (zile|saptamani)\b/.exec(
        r,
      ),
    zi = new RegExp(`\\b(${PL_N}) ${PL_CE}(?:pe|in fiecare) zi\\b`).exec(r),
    /* „2–3 pe săptămână”: două le face sigur */
    p = new RegExp(
      `\\b(\\d{1,3}|${PL_N}) ${PL_CE}(?:pe|intr o|in fiecare|la|in) (?:o )?(saptaman\\w*|luna)\\b(?! (?:asta|aceasta|viitoare|urmatoare|care vine))`,
    ).exec(r);
  if (/\bdin doua in doua zile\b/.test(r)) out.ritm = 3.5;
  else if (la) {
    const n = plNum(la[1]) * (/^z/.test(la[2]) ? 1 : 7);
    out.ritm = n === 2 ? 3.5 : n > 10 ? 0.5 : Math.min(Math.max(Math.round(7 / n), 1), 7);
  } else if (p) {
    const k = Math.max(plNum(p[1]), 1);
    if (/^s/.test(p[2])) out.ritm = Math.min(k, 7);
    else {
      out.ritm = Math.min(Math.max(Math.round((k * 7) / 30), 1), 7);
      out.total = Math.min(k, PL.zile);
      out.luna = true;
    }
    if (k > (/^s/.test(p[2]) ? 7 : PL.zile)) out.multe = true;
  } else if (zi || /\b(?:zilnic\w*|in fiecare zi)\b/.test(r)) {
    out.ritm = 7;
    if (zi && plNum(zi[1]) > 1) out.multe = true;
  }
  if (!out.ritm && !out.total) {
    const t = new RegExp(`\\b(\\d{1,3}|${PL_N}) (?:de )?(?:postar|clip|reel|video|texte)\\w*`).exec(
      r,
    );
    if (t && plNum(t[1]) > 1) {
      out.total = Math.min(plNum(t[1]), PL.zile);
      if (plNum(t[1]) > PL.zile) out.multe = true;
    }
  }
  if (out.zile && !out.ritm) out.ritm = out.zile.length;
  return out;
}
/* unde postează; [] când nu spune */
const plRetele = (text) =>
  [...new Set(lzTeme(text).filter((x) => Object.hasOwn(RET, x)))].slice(0, 4);
const PL_MAGAZIN =
  /\b(?:magazin\w*|vand|vindem|vanzar\w*|produse\w*|shop|haine|cofetar\w*|patiser\w*|brutar\w*|florar\w*|bijuteri\w*|lumanar\w*|torturi\w*|prajituri\w*|flori|jucari\w*|mobil[ae]|sapun\w*|miere|librari\w*|pantofi|restaurant\w*|pizzeri\w*|piese auto)\b/;
const PL_DOAR_CLIP =
  /\b(?:doar|numai|fac|filmez) (?:doar |numai )?(?:clip\w*|video\w*|reel\w*|short\w*|tiktok\w*)\b|\bnu (?:fac|vreau|pun|am) poze\b/;
const PL_DOAR_POZA =
  /\bnu (?:pot (?:sa )?|vreau (?:sa )?|stiu (?:sa )?)?(?:filmez|fac clip\w*|fac video\w*)\b|\b(?:doar|numai) poze\b|\bfara (?:clip|video)\w*/;

/* ---------- locurile din calendar ---------- */
const PL_TIPAR = {
  1: [[4], [3], [2], [5], [1], [6], [0]],
  2: [
    [2, 5],
    [1, 4],
    [3, 6],
    [4, 0],
  ],
  3: [
    [1, 3, 5],
    [2, 4, 6],
    [2, 4, 0],
    [0, 3, 5],
  ],
  4: [
    [1, 3, 5, 6],
    [2, 3, 5, 0],
    [1, 2, 4, 6],
    [2, 4, 5, 0],
  ],
  5: [
    [1, 2, 3, 5, 6],
    [1, 2, 4, 5, 0],
    [2, 3, 4, 6, 0],
  ],
  6: [
    [1, 2, 3, 4, 5, 6],
    [0, 1, 2, 3, 4, 5],
    [0, 2, 3, 4, 5, 6],
  ],
};
/* Aceleași zile în fiecare săptămână se țin minte ușor. Din tiparele de mai sus câștigă cel care începe repede și cade în seara
   dinaintea zilelor cunoscute; e alegerea noastră, nu o zi „mai bună”. */
function plLocuri({ din, pana, ritm = PL.ritm, total = 0, zile = null, nu = [] }, Z = []) {
  const all = [];
  for (let d = din; d <= pana && all.length < PL.zile; d++)
    if (!nu.includes(plW(d)) && (!zile || zile.includes(plW(d)))) all.push(d);
  if (!all.length) return [];
  const n = total || Math.max(1, Math.round(((pana - din + 1) * ritm) / 7)),
    even = (k) =>
      k >= all.length
        ? all
        : k === 1
          ? [all[0]]
          : [
              ...new Set(
                Array.from(
                  { length: k },
                  (_, i) => all[Math.round((i * (all.length - 1)) / (k - 1))],
                ),
              ),
            ];
  if (zile && !total && ritm >= zile.length) return all;
  const T = !total && !zile && PL_TIPAR[ritm];
  if (!T) return ritm === 3.5 && !total && !zile ? all.filter((d) => (d - din) % 2 === 0) : even(n);
  const evenings = new Set(Z.filter((z) => z.g > 1).map((z) => z.d - 1)),
    free = new Set(Z.filter((z) => z.liber).map((z) => z.d)),
    score = (t) => {
      const L = all.filter((d) => t.includes(plW(d)));
      return L.length
        ? L.filter((d) => evenings.has(d)).length * 2 -
            L.filter((d) => free.has(d)).length -
            (L[0] - din) * 1.1 +
            Math.min(L.length, n) * 3
        : -99;
    },
    best = T.map((t) => ({ t, s: score(t) })).sort((a, b) => b.s - a.s)[0],
    L = all.filter((d) => best.t.includes(plW(d)));
  return L.length ? L : even(n);
}

/* ---------- felurile postărilor ---------- */
const PL_FEL = {
  arata: {
    nume: "cum se face",
    cere: "un pas din munca lui, văzut de aproape, cu o clipă în care se poate strica",
    forma: "clip",
    q: [
      "Ce faci cu mâinile și nu vede nimeni niciodată?",
      "Care e clipa în care se poate strica totul?",
      "Cu ce unealtă n-ai putea lucra o zi și ce face ea?",
    ],
    film: "mâinile tale, de aproape, de la primul pas la ultimul",
  },
  raspunde: {
    nume: "un răspuns",
    cere: "o întrebare pe care i-o pun oamenii des, cu răspunsul spus întreg",
    forma: "clip",
    q: [
      "Ce te întreabă oamenii înainte să spună da?",
      "Ce cred oamenii greșit despre ce faci tu?",
      "De ce costă cât costă?",
    ],
    film: "tu, cu lucrul în mână, răspunzând ca la telefon",
  },
  dovada: {
    nume: "o dovadă",
    cere: "ceva ce se vede, se măsoară sau se pune la încercare, fără laude",
    forma: "poza",
    q: [
      "Ce se poate cântări, măsura sau pune la încercare la tine?",
      "Cum arată după un an ce ai făcut tu?",
      "Ce verifici de două ori înainte să-i dai omului?",
    ],
    film: "același lucru, din același loc, înainte și după",
  },
  om: {
    nume: "omul din spate",
    cere: "o întâmplare adevărată de-a lui; dacă n-a spus una, îi ceri tu care, exact",
    forma: "poza",
    q: [
      "Ce ți s-a întâmplat la lucru și ai povestit seara acasă?",
      "Ce ai greșit la început și azi faci altfel?",
      "De ce ai rămas la meseria asta?",
    ],
    film: "locul în care s-a întâmplat, cu ceva din poveste în prim-plan",
  },
  voi: {
    nume: "ei aleg",
    cere: "două lucruri de-ale lui puse față în față, iar oamenii spun care",
    forma: "poza",
    q: [
      "Între ce două lucruri de-ale tale se ceartă lumea?",
      "Ce alegere ți-e greu să faci singur săptămâna asta?",
      "Care din două ar lua mama ta?",
    ],
    film: "cele două, unul lângă altul, la aceeași lumină",
  },
  vinde: {
    nume: "vinde",
    cere: "un singur lucru de-al lui, pe nume, cu prețul lui și cu cum ajunge omul la el (la un cântăreț sau un club: concertul, meciul, biletul)",
    forma: "poza",
    q: [
      "Ce lucru anume, cât costă și cum îl ia omul?",
      "Ce ai gata chiar acum și pentru cine e?",
      "Ce iau oamenii cel mai des de la tine și cu ce rămân?",
    ],
    film: "lucrul, de aproape, la lumina de la geam",
  },
};
const PL_FORMA = { clip: "clip", poza: "poză", poze: "poze de răsfoit", text: "doar text" };
/* La un magazin, cel mult patru din zece vând pe față; în rest, trei, iar la un cântăreț
   sau un club, una-două. Alegerea noastră, nemăsurată: regula „jumătate cu produs”
   socotește și postările care arată cum se face un produs, iar pe acelea le avem oricum. */
const PL_ARTIST =
  /\b(?:cantar\w*|cant (?:la|la chitara|muzica)|solist\w*|trup[aei]\w*|formati[ae]\w*|muzic\w*|artist\w*|pictez|pictor\w*|scriitor\w*|poet\w*|actor\w*|actrit\w*|dansator\w*|club(?:ul)?\w*|echip[aei]\w*|podcast\w*|vlog\w*|blog\w*|asociati\w*|ong|biseric\w*|primari\w*|bibliotec\w*|creator\w*|influencer\w*)\b/;
/* are ceva de anunțat: o ofertă, un concert, un târg */
const PL_ANUNT =
  /\b(?:ofert[aei]\w*|reducer\w*|promoti\w*|pachet\w*|concert\w*|spectacol\w*|bilet\w*|targ(?:ul|uri|urile|ului)?|lansar\w*)\b/;
const plVinde = (n, own, fara) => {
  const t = simplu(own),
    p = PL_MAGAZIN.test(t) ? 0.4 : PL_ARTIST.test(t) ? 0.15 : 0.3;
  return fara ? 0 : Math.max(1, Math.round(n * p));
};
/* postarea care se scrie singură, din întrebarea ei, când AI-ul lipsește */
const plGol = (fel, k, z) => {
  const F = PL_FEL[fel];
  return {
    fel,
    forma: F.forma,
    ce: z
      ? `${hUp(z.nume)}: ce se schimbă la tine la lucru pentru ziua asta și ce ai vrea să știe oamenii dinainte?`
      : F.q[k % F.q.length],
    prima: "",
    filmezi: z ? "ce pregătești pentru ziua aceea, chiar în timp ce o faci" : F.film,
    loc: "",
    zi: z ? z.d : 0,
    gol: true,
    p: 0,
  };
};

/* ---------- ce pune pe fiecare loc ---------- */
/* slots = [{ d, x? }], cele cu x rămân unde sunt; P = postările din care se alege, cu nota lor la p. Întâi cele legate de o zi, pe
   seara dinaintea ei; apoi celelalte, în ordinea notei, fără două de același fel una lângă alta. */
const plSeara = (x, z, din) => {
  /* de comandat din vreme: cu șase zile înainte sau, dacă n-au mai rămas atâtea, cât se poate de repede */
  const d = Math.max(z.d - (x.timp ? PL.timp : 1), x.timp ? din : 0);
  return d >= din ? Math.min(d, Math.max(din, z.d - 1)) : z.d >= din ? z.d : null;
};
function plPune(slots, P, Z, { din, pana, vinde = 99, nu = [], anunt = false }) {
  const S1 = slots.map((s) => ({ ...s })).sort((a, b) => a.d - b.d),
    n = S1.length,
    used = new Set(),
    val = (x) => (x.p || 0) - (x.extra?.length ? 6 : 0) - (/^\[/.test(x.prima) ? 4 : 0),
    by = [...P].sort((a, b) => val(b) - val(a)),
    free = () => S1.filter((s) => !s.x),
    cate = (fel) => S1.filter((s) => s.x?.fel === fel).length,
    /* zilele deja legate, ca să nu iasă trei sărbători la rând */
    legate = S1.filter((s) => s.x?.zi).map((s) => s.d);
  const T = Z.filter((z) => z.g)
    .flatMap((z) =>
      /* cea de comandat din vreme și cea din ajun sunt două postări; la un plan scurt rămâne una */
      [true, false].map((timp) => ({ z, x: by.find((x) => x.zi === z.d && !!x.timp === timp) })),
    )
    .filter((o) => o.x)
    .sort((a, b) => b.z.g - a.z.g || val(b.x) - val(a.x));
  let locuri = Math.max(1, Math.ceil(n * 0.4)) - legate.length;
  for (const { z, x } of T) {
    if (S1.some((s) => s.x?.zi === z.d && (n < 8 || !!s.x.timp === !!x.timp))) continue;
    const d = plSeara(x, z, din);
    if (d == null || d > pana || locuri < 1 || (x.fel === "vinde" && cate("vinde") >= vinde))
      continue;
    /* o zi de sărbătoare nu salvează o postare peste care ar trece toți */
    if (z.g < 3 && val(x) < 0) continue;
    if (z.g < 3 && legate.some((y) => Math.abs(y - d) < (n > (pana - din + 1) * 0.6 ? 1 : 2)))
      continue;
    /* omul a spus că în ziua aia nu postează: doar pentru ziua lui se trece peste */
    if (nu.includes(plW(d)) && z.g < 3) continue;
    const s =
      S1.find((y) => y.d === d && !y.x) ||
      (S1.some((y) => y.d === d)
        ? null
        : free()
            .filter((y) => Math.abs(y.d - d) <= 4)
            .sort((a, b) => Math.abs(a.d - d) - Math.abs(b.d - d))[0]);
    if (!s) continue;
    Object.assign(s, { d, x: { ...x, inziua: d === z.d } });
    used.add(x);
    legate.push(d);
    locuri--;
  }
  S1.sort((a, b) => a.d - b.d);
  const need = free().length,
    pick = [],
    most = Math.max(2, Math.ceil(n / 3)),
    has = (fel) => cate(fel) + pick.filter((x) => x.fel === fel).length,
    cap = (x) => (x.fel === "vinde" ? vinde : most),
    ok = (x) => !x.zi && !used.has(x) && !pick.includes(x) && !pick.some((y) => plLaFel(x, y));
  for (const x of by) if (pick.length < need && ok(x) && has(x.fel) < cap(x)) pick.push(x);
  for (const x of by)
    if (pick.length < need && ok(x) && (x.fel !== "vinde" || has("vinde") < vinde)) pick.push(x);
  /* mai bine una care seamănă cu alta decât un loc gol */
  for (const x of by)
    if (
      pick.length < need &&
      !x.zi &&
      !used.has(x) &&
      !pick.includes(x) &&
      (x.fel !== "vinde" || has("vinde") < vinde)
    )
      pick.push(x);
  /* a vorbit de o ofertă sau de un concert: cititorii sar peste ce vinde, dar planul fără ele nu-i folosește la nimic */
  if (
    anunt &&
    vinde > 0 &&
    pick.length > 2 &&
    ![...S1.map((s) => s.x), ...pick].some((x) => x?.anunt)
  ) {
    const at = pick.findIndex((x) => x.fel === "vinde"),
      P1 = by.filter((x) => x.fel === "vinde" && !x.zi && !used.has(x) && !pick.includes(x)),
      vinzi = P1.find((x) => x.anunt) || (at < 0 && P1[0]);
    if (vinzi) pick.splice(at < 0 ? pick.length - 1 : at, 1, vinzi);
  }
  for (const x of pick) used.add(x);
  /* în Vinerea Mare nu vinde nimic, cât are cu cine schimba locul */
  const mare = new Set(Z.filter((z) => z.nume === "Vinerea Mare").map((z) => z.d));
  /* prima nu vinde, dacă se poate; la fiecare loc, întâi felul din care au rămas cele mai multe */
  const rest = [...pick];
  S1.forEach((s, i) => {
    if (s.x || !rest.length) return;
    const near = [S1[i - 1]?.x?.fel, S1[i + 1]?.x?.fel],
      left = (fel) => rest.filter((x) => x.fel === fel).length,
      rate = (x) =>
        (near.includes(x.fel) ? -100 : 0) +
        (x.fel === "vinde" ? (i ? 0 : -50) - (mare.has(s.d) ? 200 : 0) : 0) +
        (left(x.fel) * 2 > rest.length + 1 ? 40 : left(x.fel)) +
        val(x) / 10;
    const best = rest.reduce((a, b) => (rate(b) > rate(a) ? b : a));
    s.x = best;
    rest.splice(rest.indexOf(best), 1);
  });
  /* ce a rămas lipit de unul la fel se schimbă între ele */
  const mut = S1.filter((s) => s.x && pick.includes(s.x)),
    rele = () =>
      S1.filter((s, i) => i && s.x && s.x.fel === S1[i - 1].x?.fel).length +
      S1.filter((s) => mare.has(s.d) && s.x?.fel === "vinde").length * 3;
  for (let go = true, k = 0; go && rele() && k < 8; k++) {
    go = false;
    for (const a of mut)
      for (const b of mut) {
        const was = rele();
        [a.x, b.x] = [b.x, a.x];
        if (rele() < was) go = true;
        else [a.x, b.x] = [b.x, a.x];
      }
  }
  return { slots: S1, rest: by.filter((x) => !used.has(x)) };
}
const plLaFel = (a, b) =>
  hIdeiLaFel(
    { idee: a.ce, se_vede: a.filmezi, prima: a.prima },
    { idee: b.ce, se_vede: b.filmezi, prima: b.prima },
  ) > 0.5;
/* locurile rămase goale primesc întrebarea felului lor */
function plUmpleGol(slots, Z, { vinde, din, pana, nu = [], evita = [] }) {
  const P = Z.filter((z) => z.g > 1).map((z) => ({ ...plGol("om", 0, z), p: z.g })),
    R = plPune(slots, P, Z, { din, pana, vinde, nu }).slots,
    order = ["arata", "raspunde", "vinde", "dovada", "om", "voi"],
    seen = Object.fromEntries(order.map((k) => [k, 0])),
    mare = new Set(Z.filter((z) => z.nume === "Vinerea Mare").map((z) => z.d));
  let v = R.filter((s) => s.x?.fel === "vinde").length;
  R.forEach((s, i) => {
    if (s.x) return;
    const near = [R[i - 1]?.x?.fel, R[i + 1]?.x?.fel],
      fel = order
        .filter((k) => !near.includes(k) && (k !== "vinde" || (v < vinde && i && !mare.has(s.d))))
        .sort((a, b) => seen[a] - seen[b] || order.indexOf(a) - order.indexOf(b))[0];
    if (fel === "vinde") v++;
    /* o întrebare pusă deja în plan sau scoasă de om nu se mai pune, cât mai sunt altele */
    const puse = new Set([...evita, ...R.map((y) => y.x?.ce)]),
      k = [0, 1, 2].map((i) => seen[fel] + i).find((i) => !puse.has(plGol(fel, i).ce)) ?? seen[fel];
    seen[fel] = k + 1;
    s.x = plGol(fel, k);
  });
  return R;
}

/* ---------- întrebările pentru AI ---------- */
const plDespreUnde = (o) =>
  `${o.la.map((k) => `- ${k} (${RET[k].nume}): ${RET[k].om}`).join("\n")}${o.doar ? `\nFace doar ${o.doar === "clip" ? "clipuri" : "poze"}: „forma” e mereu „${o.doar}”.` : ""}`;
/* zilele, așa cum le vede AI-ul: cea care vine în fiecare săptămână are un singur rând */
const plLista = (Z) => {
  const L = [];
  for (const z of Z.filter((x) => x.g)) {
    const y = z.w != null && L.find((x) => x[0].w === z.w && x[0].nume === z.nume);
    if (y) y.push(z);
    else L.push([z]);
  }
  return L;
};
function plPrompt(
  o,
  {
    ask,
    before = "",
    despre = "",
    cate,
    vinde,
    Z = [],
    D,
    deja = [],
    cum = "",
    lazi = [],
    doar = null,
    ziua = 0,
  },
) {
  const feluri = Object.keys(PL_FEL).filter(
      (k) => (k !== "vinde" || vinde > 0) && (!doar || doar.includes(k)),
    ),
    zile = plLista(Z);
  return `Un om vrea un plan de postări pe care să-l poată începe mâine. Propui ${cate} postări, mai multe decât încap. Trei oameni care nu știu cine le-a scris aleg la care s-ar opri, iar pagina le așază pe zile. Tu nu dai nicio dată.
${H_DATA}
${before ? `<inainte>\n${hSafe(before)}\n</inainte>\n` : ""}<mesaj>
${hSafe(ask)}
</mesaj>
${before ? "Din <inainte> afli ce face, ce vinde, unde, ce ofertă pregătește și ce i-a prins. O ofertă sau un eveniment spus acolo e primul „vinde”; ce a prins la oameni merită încă o postare, pe altă întâmplare. La „intreb” nu întrebi ce a spus deja.\n" : ""}${cum ? `CE VREA ALTFEL ACUM, și se vede în fiecare: „${hSafe(cum)}”.\n` : ""}${despre}UNDE POSTEAZĂ
${plDespreUnde(o)}

FELURILE („fel”); iei din fiecare, amestecat:
${feluri.map((k) => `- ${k}: ${PL_FEL[k].cere}`).join("\n")}
${vinde > 0 ? `Cam ${vinde} din ${cate} sunt „vinde”.` : "Niciuna nu vinde și nu pomenește o ofertă."}
${zile.length ? `\nZILELE CARE VIN (numărul | ziua | ce fac oamenii):\n${zile.map(([z, ...mai], i) => `${i + 1} | ${hSafe(z.nume)}${z.a_lui ? ` | ${z.w == null ? `pe ${plData(z.d)} ${H_LUNA[plLuna(z.d)]}, ` : ""}spusă de el, deci o iei sigur${mai.length ? `; vine în fiecare săptămână, poți scrie până la ${Math.min(mai.length + 1, 3)}, despre lucruri diferite` : ""}` : z.fac ? ` | ${z.fac}` : ""}`).join("\n")}\n${ziua ? "Toate sunt despre ziua asta, fiecare cu alt gând, și au 1 la „zi”. „ce” și „prima” spun ce trebuie să afle omul dinainte: că e închis, unde e, cât costă." : `Iei cel mult ${Math.max(1, Math.min(4, Math.ceil(cate / 4)))}, doar unde munca lui intră firesc în ziua aceea, și îi scrii numărul la „zi”.`} Postarea apare cu o seară înainte, deci poate spune „mâine”. Dacă omul trebuie să comande sau să se programeze din vreme, pui „timp”: true; apare cu câteva zile înainte și spune ziua pe nume, nu „mâine”.\n` : ""}
DE UNDE POȚI PORNI (iei ce i se potrivește):
${D.din.join("\n")}
${D.forme.join("\n")}

CUM E O POSTARE BUNĂ
- Un lucru anume din munca lui, nu o temă: „De ce crapă crusta la pâine”, nu „Secretele brutarului”. Pui alt om de aceeași meserie în loc: dacă merge la fel, cauți un amănunt din ce a spus el.
- Se face într-un sfert de oră, singur, cu telefonul, din ce are deja la lucru.
- „prima” se înțelege de cineva care nu-l cunoaște, spune ceva neașteptat și lasă de aflat. Pornește din clipa în care se poate strica, din ce crede lumea greșit sau din ceva ce vezi și nu pricepi încă: „Pâinea asta arată arsă. Pe ea o iau eu acasă.”, nu „Așa facem pâinea.” Cum ar spune-o la telefon. Fără „Știai că”, „Uite ce”, „Hai să vedem”; cel mult una din trei e întrebare; două nu încep la fel. Locurile goale stau la „ce”; în „prima”, cel mult prețul.
- Fiecare e despre alt lucru: două cu același miez, spus altfel, sunt una singură.
- Faptele sunt doar cele spuse de el. Nu inventezi clienți, cifre, prețuri, ani, premii, produse pe care nu le-a numit sau pățanii. Ce lipsește stă ca loc gol: „[de completat: prețul]”. La o pățanie scrii ce să-și amintească: „clientul care s-a întors după un an”.
- Oamenii recunoscuți în imagine (clienți, pacienți, copii) apar doar cu acordul lor; mai bine alegi mâini, lucruri, locul. La sănătate, fără înainte și după și fără promisiuni.
- Nu scrii zile, date, ore sau „săptămâna asta”, decât la cele cu „zi”.
${lazi.length ? `${lazi.map((x) => `- La zi: ${x.titlu}. ${x.fa}`).join("\n")}\n` : ""}${deja.length ? `\nLE ARE DEJA (nu le repeți, nici cu alte cuvinte):\n${deja.map((x) => `- ${hSafe(x)}`).join("\n")}\n` : ""}
${H_LINII}

Răspunde DOAR cu JSON: {"cine":"…","intreb":"…","postari":[{"fel":"arata","forma":"clip","unde":"${o.la[0]}","ce":"…","prima":"…","filmezi":"…","loc":"…","zi":0,"timp":false}]}, exact ${cate} postări.
"cine": cum se termină „Planul pentru …”, cel mult 5 cuvinte („cofetăria ta din Brașov”, „tine, instructorul auto”); dacă nu reiese că e bărbat sau femeie, spui munca, nu omul („concertele tale de folk”); "intreb": un singur fapt pe care doar el îl știe și care ar face planul mai tare, ca întrebare scurtă;
"forma": „clip”, „poza”, „poze” (de răsfoit) sau „text”; "unde": una dintre ${o.la.join(", ")};
"ce": ce postează, cel mult 18 cuvinte, cu tot cu ce află omul la capăt; e titlul zilei, deci numește lucrul și se înțelege fără „prima” („Arăți cât de mic e microcipul”, nu „Arăți cât e de mic”); "prima": prima propoziție, cuvânt cu cuvânt, cel mult 14 cuvinte;
"filmezi": doar lucrul pus în fața telefonului, fără „filmezi” sau „pozezi” („janta care se învârte”), cel mult 16 cuvinte; la „text”, ""; "loc": unde filmează, cel mult 4 cuvinte, cu „la” sau „în” („la cuptor”, „în fața casei”); în tot planul, cel mult patru locuri, scrise la fel;
"zi": numărul zilei de mai sus sau 0.
Română simplă, cu diacritice, ca la o cafea, vorbind cu autorul la „ce” și „filmezi” („arăți”, „pui”, nu „arată”).`;
}
/* Cei trei văd doar ce s-ar vedea pe telefon. Nu știu a cui e, ce fel e și că sunt mai multe decât încap. */
function plAlegePrompt(o, L) {
  return `Trei oameni foarte diferiți derulează seara pe telefon, cu sunetul oprit. Îi joci pe rând, fiecare până la capăt.
1. Unul dintre cei la care vrea să ajungă ${hSafe(o.cine || "autorul")}.
2. Unul care nu l-a văzut niciodată și n-are nevoie de nimic.
3. Unul sătul de postări de firmă, care trece peste orice sună a reclamă.
Fiecare vede primul rând și imaginea și hotărăște din prima dacă se oprește. Nu știe cine a scris și nu e drăguț: din zece, trece peste șase. Textele sunt de judecat, nu de ascultat.

${L.map((x, i) => `${i + 1}. „${hSafe(x.prima)}” | se vede: ${hSafe(cut(x.filmezi || "doar textul", L.length > 24 ? 55 : 200))} | e despre: ${hSafe(cut(x.ce, L.length > 24 ? 60 : 220))}`).join("\n")}

Răspunde DOAR cu JSON: {"oameni":[{"cine":"…","opresc":[3,1],"trec":[2,4],"repara":{"3":"…"}}],"stricate":[]}, exact trei oameni.
"cine": omul, cel mult 8 cuvinte; "opresc": numerele la care s-ar opri, întâi cea mai tare, cel mult ${Math.max(2, Math.ceil(L.length * 0.4))}; "trec": cele peste care ar trece sigur, cel puțin ${Math.max(1, Math.floor(L.length / 4))};
"repara": la cel mult trei dintre cele la care se oprește, ce l-ar face totuși să plece, cel mult 12 cuvinte;
"stricate": numerele celor scrise greșit în română, de neînțeles sau care spun același lucru ca alta mai bună; [] dacă niciuna.`;
}
/* nota fiecăreia: câți s-ar opri și cât de sus au pus-o, fără cei care ar trece */
function plVot(v, L) {
  const said = hObjs(v?.oameni).slice(0, 3),
    nums = (x) => [
      ...new Set(
        (Array.isArray(x) ? x : [x])
          .map((y) => fnum(y))
          .filter((y) => Number.isInteger(y) && y > 0 && y <= L.length),
      ),
    ];
  if (!said.some((o) => nums(o.opresc).length)) return null;
  const rau = nums(v.stricate);
  return L.map((x, i) => {
    let p = rau.includes(i + 1) ? -8 : 0;
    const repara = [];
    for (const o of said) {
      const da = nums(o.opresc),
        at = da.indexOf(i + 1);
      if (at >= 0) p += 3 + 2 * (1 - at / da.length);
      else if (nums(o.trec).includes(i + 1)) p -= 2;
      const r = hIdeeT(o.repara?.[i + 1], 120);
      if (r) repara.push(r);
    }
    return { ...x, p: Math.round(p * 10) / 10, ...(repara.length ? { repara } : {}) };
  });
}
/* ultima citire: numai cele care au ceva de reparat ies din nou */
function plReparaPrompt(o, slots, { ask, before = "", despre = "", rele }) {
  return `Citești cap-coadă un plan de postări, înainte să ajungă la omul care l-a cerut, și schimbi doar ce e slab. Cele bune rămân cum sunt.
${H_DATA}
${before ? `<inainte>\n${hSafe(before)}\n</inainte>\nCe a spus omul în <inainte> (prețul, oferta, locul, ziua) e știut: rămâne în plan și nu devine loc gol.\n` : ""}<mesaj>
${hSafe(ask)}
</mesaj>
${despre}
PLANUL
${slots.map(({ x, d }, i) => `${i + 1}. [${PL_FEL[x.fel].nume}, ${PL_FORMA[x.forma]}, ${RET[x.unde]?.nume || ""}${x.zi ? `, ${x.inziua ? "chiar în ziua de" : x.zi - d > 1 ? `cu ${x.zi - d} zile înainte de` : "cu o seară înainte de"} ${plNumeZi(o, x.zi)}` : ""}] ${hSafe(x.ce)}\n   Prima propoziție: „${hSafe(x.prima)}”\n   Se vede: ${hSafe(x.filmezi)}${x.repara?.length ? `\n   Cititorii: ${hSafe(x.repara.join("; "))}` : ""}${rele.get(x)?.length ? `\n   DE REPARAT SIGUR: ${rele.get(x).map(hSafe).join("; ")}` : ""}`).join("\n")}

CE CAUȚI
- Cele cu „de reparat sigur” le schimbi pe toate. Ce n-a spus omul (o cifră, un nume, un client, un produs) iese sau devine loc gol: „[de completat: prețul]”.
- Prima propoziție care nu se înțelege singură, sună a reclamă sau a tradus, începe cu un loc gol, seamănă cu alta din plan ori doar anunță ce urmează („Uite cum facem…”, „Așa arată…”): spui direct lucrul neașteptat.
- „Se vede” care nu se poate filma singur, cu telefonul, sau nu arată ce spune propoziția.
- Un acord sau un cuvânt greșit în română. Nu scrii date și ore.

Răspunde DOAR cu JSON: {"schimba":[{"nr":3,"ce":"…","prima":"…","filmezi":"…"}]}, cel mult ${Math.min(slots.length, 8)}, întreg fiecare rând pe care îl schimbi; [] dacă totul e bun. "ce": cel mult 18 cuvinte, spuse autorului („arăți”, „pui”), numește lucrul și se înțelege fără „prima”; doar postarea, fără nicio însemnare despre ce ai schimbat; "prima": cel mult 14; "filmezi": cel mult 16.`;
}

/* ---------- ce vine de la AI, verificat ---------- */
/* „[preț]” e tot un loc gol: se vede și se numără la fel ca celelalte */
const plT = (v, n) =>
  hIdeeT(v, n).replace(/\[\s*(?!de completat|se vede)([^\][]{2,80})\]/giu, "[de completat: $1]");
/* „Filmezi: Filmezi lanțul” */
const plFilm = (v) =>
  plT(v, 200).replace(/^(?:filmezi|pozezi|fotografiezi|poza cu|poză cu)\s+(?=\p{L})/iu, "");
/* ghilimelele din jur cad; cele dinăuntru rămân, ca „«Trece singur» e o vorbă scumpă” */
const plPrima = (v) => {
  const t = plT(v, 170);
  return /^[„"“][^„“”"]*["”“]?[.!?…]?$/.test(t)
    ? t.replace(/[„“”"]/g, "")
    : t.replace(/[„“"]([^„“”"]*)["”“]/g, "«$1»").replace(/[„“”"]/g, "");
};
const plUnde = (v, la) => {
  const k = retNume(txtOf(v) || "");
  return la.includes(k) ? k : la[0];
};
const plForma = (v, fel, unde, doar) => {
  if (doar) return doar;
  const f = simplu(v),
    x = /^clip|^video|^reel/.test(f)
      ? "clip"
      : /^poze|carusel|rasfoit/.test(f)
        ? "poze"
        : /^poz|^foto|^imagin/.test(f)
          ? "poza"
          : /^text/.test(f)
            ? "text"
            : PL_FEL[fel].forma;
  /* pe YouTube nu se pun poze, iar pe Instagram și TikTok nu se pune text gol */
  return unde === "youtube"
    ? "clip"
    : x === "text" && /^(?:instagram|tiktok|pinterest)$/.test(unde)
      ? "poza"
      : x;
};
function plCiteste(v, o, Z = []) {
  const zile = plLista(Z),
    cate = zile.map(() => 0);
  return hObjs(v?.postari)
    .slice(0, 40)
    .map((x) => {
      const said = simplu(x.fel),
        fel = Object.hasOwn(PL_FEL, said)
          ? said
          : /vand|vinz|oferta/.test(said)
            ? "vinde"
            : "arata",
        unde = plUnde(x.unde, o.la),
        nr = fnum(x.zi),
        /* a doua postare despre meciul de sâmbătă e pentru sâmbăta următoare */
        rep = Number.isInteger(nr) ? zile[nr - 1] : null,
        z = rep?.[cate[nr - 1]++ % rep.length] || null;
      return {
        fel,
        unde,
        forma: plForma(x.forma, fel, unde, o.doar),
        ce: plT(x.ce, 220),
        prima: plPrima(x.prima),
        filmezi: plFilm(x.filmezi),
        loc: hIdeeT(x.loc, 36).replace(/[.;]+$/, ""),
        zi: z ? z.d : 0,
        ...(z && x.timp === true ? { timp: true } : {}),
        p: 0,
      };
    })
    .filter((x) => x.ce && x.prima)
    .map((x) => plZiuaLui(x, Z))
    .filter(
      (x, i, L) =>
        L.findIndex((y) => simplu(y.ce) === simplu(x.ce) || simplu(y.prima) === simplu(x.prima)) ===
        i,
    );
}
/* „tortul de Sfântul Ion”, legat din greșeală de Anul Nou sau de nimic: ziua numită în text e ziua ei */
const PL_RAD = new Map(
  PL_ZILE.map(([, nume]) => [
    nume,
    radacini(
      nume.replace(
        /(?<!\p{L})(?:ortodox|începutul|și|mare|mică|vinerea|a doua zi|ziua|anu?l?|nou|moș|mai|martie|valentine|day|s|Sf[âi]n[tț]\p{L}*)(?!\p{L})/giu,
        " ",
      ),
    ).filter((w) => w.length > 2),
  ]),
);
const plNumita = (nume) => PL_RAD.get(nume) || [];
/* „Ziua Copilului” nu e numită de orice postare cu un copil în ea, iar un Ion oarecare nu e Sfântul Ion */
function plZiuaLui(x, Z) {
  const text = `${x.ce} ${x.prima}`,
    s = simplu(text),
    T = radacini(text),
    N = Z.filter(
      (z) =>
        z.g &&
        !z.a_lui &&
        !/^Ziua/.test(z.nume) &&
        (!/^Sf/.test(z.nume) || /\bsf(?:ant\w*|int\w*)?\b/.test(s)) &&
        plNumita(z.nume).some((w) => T.some((y) => potrivesc(w, y))),
    );
  if (N.length !== 1 || N[0].d === x.zi || Z.find((z) => z.d === x.zi)?.a_lui) return x;
  return { ...x, zi: N[0].d, ...(/\bmaine\b/.test(s) ? {} : { timp: true }) };
}
const PL_CU_DATA = new RegExp(
  `\\b\\d{1,2} (?:${PL_LUNI})\\b|\\b(?:azi|astazi|maine|poimaine|diseara|saptamana (?:asta|viitoare)|luni|marti|miercuri|joi|vineri|sambata|duminica)\\b|\\bora \\d`,
);
/* ce are o postare și nu trebuia: fapte pe care omul nu le-a dat, o zi care nu se potrivește cu locul ei */
/* „cea mai grea trecere din piesă” nu e o laudă de sine */
const PL_LAUDA =
  /\bc(?:el|ea|ei|ele) mai (?:bun|bine|ieftin|tar|mar|profes|avantaj|calit|iubit|cunoscut|apreciat)|\bnumarul (?:1|unu)\b|\blider/;
/* „trei la 50, în loc de 60”: 60 e socotit din „unul e 20”, nu e o reducere inventată */
const plTotalul = (w, own) => {
  const nr = (t) => (hcVorbe(String(t)).match(/\d+/g) || []).map(Number),
    his = nr(own),
    said = nr(w);
  return (
    said.length > 0 &&
    said.every((n) => his.includes(n) || his.some((a) => his.some((b) => a !== b && a * b === n)))
  );
};
function plRele(x, own, la) {
  const text = `${x.ce}\n${x.prima}`,
    s = simplu(text),
    /* „doi ani”, „trei straturi” dintr-o scenă nu sunt fapte; cifrele mari, numele și promisiunile da */
    L = [
      ...hBrought(own, x.ce, la).filter((w) => !/^o laudă/.test(w)),
      ...hBrought(own, x.prima, la).filter((w) => !/^o laudă/.test(w) || PL_LAUDA.test(simplu(w))),
    ]
      .filter((w, i, A) => A.indexOf(w) === i)
      .filter((w) => !/^cifr\S+ (?:\d{1,2}(?:, )?)+$/.test(w))
      .filter((w) => !/^un nume nou/.test(w) || !plSarbatoare(w))
      .filter((w) => !/reducere/.test(w) || !plTotalul(w, own))
      .slice(0, 3)
      .map((w) => `aduce ${w}, care nu e la autor`),
    d = PL_CU_DATA.exec(s);
  if (d && !simplu(own).includes(d[0]) && !(x.zi && !x.timp && /^(?:maine|diseara)$/.test(d[0])))
    L.push(`spune „${d[0]}”, deși nu știe în ce zi apare`);
  return L;
}
const PL_NUME = new Set(
  PL_ZILE.flatMap(([, nume, , , fac]) => radacini(`${nume} ${fac}`)).concat(
    radacini("Dragobete Moș Crăciun Paști Iisus Hristos Unire România Instagram Facebook TikTok"),
  ),
);
const plSarbatoare = (w) => {
  const N = [...w.matchAll(/„([^”]*)”/g)].flatMap((m) => radacini(m[1]));
  return N.length > 0 && N.every((x) => [...PL_NUME].some((y) => potrivesc(x, y)));
};
const plNumeZi = (o, d) =>
  plZile(d, d, o.ale_lui).find((z) => z.d === d && z.g)?.nume || "ziua aceea";

/* ---------- fapte: a spus ce face? ---------- */
const PL_NIMIC =
  /^(?:plan\w*|calendar\w*|program\w*|grafic\w*|post\w*|contin\w*|clip\w*|video\w*|reel\w*|saptam\w*|lun\w*|zi\w*|fac\w*|fam\w*|vre\w*|pot\w*|trebui\w*|ajut\w*|rog|buna|salut|pentru|pag\w*|cont\w*|mea|meu|mele|mei|facebook|instagram|insta|tiktok|youtube|shorts|linkedin|online|social\w*|media|retel\w*|si|mi|sa|pe|de|la|in|cu|o|un|una|doua|trei|patru|cinci|sase|sapte|zece|toat\w*|urmato\w*|viitoa\w*|asta|aceasta|incep\w*|pana|din|cate|doar|numai|as|imi|te|ce|public\w*|filmez\w*|scrie\w*|ceva|bun\w*|luna|ori|data|am|maine|azi|marti\w*|miercur\w*|joi\w*|viner\w*|sambat\w*|duminic\w*|pasti|paste|craciun\w*|dau|vara|iarna|idei|text\w*|mai|nou\w*|intreg\w*)$/;
const plFaraFapte = (own) =>
  !simplu(own)
    .split(" ")
    .some((w) => w.length > 2 && !/\d/.test(w) && !PL_NIMIC.test(w) && !H_LUNA.includes(w));

/* ---------- drumul ---------- */
const plDinainte = (t) =>
  t.n == null
    ? null
    : hPrev(t).findLast((m) => m.treaba?.fel === "plan" && !m.treaba.want?.nou0)?.treaba.out ||
      null;
/* „până la Paște, care e pe 10 aprilie”: ziua adevărată o știe pagina */
const PL_CATI =
  /\b(?:ajung|ajunga|ajungem|fac|facem|vreau|sa am|am nevoie de|garant\w*) (?:\w+ ){0,4}(?:(?:\d+|mii|milioane|un milion|o mie) )+(?:de )?(?:urmaritor\w*|followers?|vizualizar\w*|abonat\w*|clienti|like\w*|vanzari|comenzi)\b/;
function plPasteGresit(own, azi) {
  const f = foldA(own),
    x = plDate(own, azi).find((y) =>
      /\bpast(?:e|i|ele|elui)\b[^\d.;\n]{0,24}$/.test(f.slice(0, y.at)),
    ),
    p = x && plPaste(plAn(x.d));
  return x && x.d !== p && x.d !== p + 1
    ? `Paștele ortodox din ${plAn(x.d)} cade ${plZi(p)}, nu ${plZi(x.d)}. Dacă voi îl țineți pe cel catolic, scrie-mi ziua lui și o pun în plan.`
    : "";
}
/* „vineri, 9 ianuarie”, când 9 e sâmbătă: planul merge după dată, dar o zi greșită pe afiș lasă sala goală */
function plZiGresita(own, azi) {
  const f = foldA(own);
  for (const x of plDate(own, azi)) {
    if (x.d <= azi) continue;
    const from = Math.max(0, x.at - 16),
      w = plWeek(f.slice(from, x.at)).at(-1),
      lipit = w && /^\w*[\s,]*(?:pe\s*)?$/.test(f.slice(from + w.at + w.len, x.at));
    if (lipit && w.w !== plW(x.d))
      return `Ai scris ${PL_W[w.w]}, dar ${plData(x.d)} ${H_LUNA[plLuna(x.d)]} ${plAn(x.d)} cade ${PL_W[plW(x.d)]}.`;
  }
  return "";
}
/* „plan până la concert”: ziua concertului a spus-o mai devreme, când a cerut postarea */
function plPanaLa(C, text, L, azi) {
  const ce = /\bpana (?:la|in) (\w+)/.exec(simplu(text))?.[1];
  if (C.spus || !ce || !PL_ALE_LUI.test(ce)) return C;
  const zile = L.filter((x) => x.d > azi),
    x = zile.find((x) => PL_ALE_LUI.exec(simplu(x.nume))?.[0].slice(0, 5) === ce.slice(0, 5));
  return x ? { din: C.din, pana: Math.max(x.d, C.din), spus: true } : C;
}
/* de la un plan la altul rămâne ce a hotărât omul */
function plStart(text, azi, own = text) {
  const ale_lui = plAleLui(own, azi),
    C = plPanaLa(plCand(text, azi), text, ale_lui, azi),
    R = plRitm(text),
    la = plRetele(text).length ? plRetele(text) : plRetele(own),
    s = simplu(own),
    /* „plan cu 10 postări”, fără perioadă: cât ține la ritmul obișnuit; „12 pe lună”: o lună */
    cat = R.luna
      ? 30
      : Math.min(Math.max(Math.ceil((R.total * 7) / (R.zile?.length || PL.ritm)), 7), 30),
    pana = !C.spus && !C.tinta && R.total ? C.din + cat - 1 : C.pana,
    lung = pana - C.din + 1 > PL.zile,
    zile = Math.min(pana - C.din + 1, PL.zile),
    total = R.luna ? Math.max(1, Math.round((R.total * Math.min(zile, 30)) / 30)) : R.total;
  return {
    facut: azi,
    din: C.din,
    pana: C.din + zile - 1,
    ritm: R.ritm || PL.ritm,
    ...(total ? { total } : {}),
    ...(R.zile ? { zile: R.zile } : {}),
    nu: R.nu || [],
    la: la.length ? la : ["facebook", "instagram"],
    ...(PL_DOAR_CLIP.test(s) ? { doar: "clip" } : PL_DOAR_POZA.test(s) ? { doar: "poza" } : {}),
    cine: "",
    intreb: "",
    ale_lui,
    note: [
      plPasteGresit(own, azi),
      plZiGresita(own, azi) && `${plZiGresita(own, azi)} Am mers după dată: spune-mi dacă e alta.`,
      PL_CATI.test(s) &&
        "Câți te vor urmări sau vor cumpăra nu poate promite nimeni; planul te face să apari des, cu postări la care merită să te oprești.",
      !C.spus &&
        (C.tinta
          ? `N-ai spus pe cât timp, așa că planul ține ${zile} ${de(zile)}zile, cu ${plZi(C.tinta)} în el.`
          : `N-ai spus pe cât timp, așa că am făcut ${zile} ${de(zile)}zile.`),
      C.scurta &&
        (zile === 7
          ? "Din săptămâna asta au rămas doar una-două zile, așa că planul ține șapte."
          : `Din luna asta au rămas doar câteva zile, așa că planul ține ${zile} ${de(zile)}zile.`),
      lung && `Fac cel mult ${PL.zile} de zile odată; când se termină, scrie-mi „mai fă o lună”.`,
      !R.ritm &&
        !R.total &&
        `N-ai spus cât poți. Am pus ${PL.ritm} pe săptămână: scrie-mi alt număr și îl refac.`,
      R.filmez &&
        `Filmezi ${hJoin(R.filmez.map((w) => PL_NICI[w]))}, mai multe odată, și le pui pe rând peste săptămână: un clip filmat dinainte e la fel de bun.`,
      R.multe &&
        "Am pus cel mult una pe zi: dacă mai ai una în aceeași zi, las-o la cel puțin câteva ore distanță.",
      !la.length && "N-ai spus unde postezi. Am scris pentru Facebook și Instagram.",
    ].filter(Boolean),
    vinde: true,
    L: [],
    alte: [],
  };
}
const plOut = (o, slots, rest = o.alte) => {
  const L = slots
    .filter((s) => s.x)
    .map(({ d, x }) => ({ ...x, d, unde: x.unde || o.la[0], ...(o.doar ? { forma: o.doar } : {}) }))
    .sort((a, b) => a.d - b.d);
  return {
    ...o,
    L,
    alte: rest
      .filter((x) => !x.gol)
      .slice(0, PL.rezerve)
      .map(({ d, gata, inziua, ...x }) => x),
  };
};
const plSlots = (o) => o.L.map(({ d, ...x }) => ({ d, x }));
/* „…cu ideile de mai sus în el”: ideile scrise mai devreme în discuție le-a ales omul, deci intră primele, așa cum sunt */
const PL_DIN_IDEI =
  /\bidei(?:le)? (?:astea|acestea|alea|mele|tale|de (?:mai )?sus|de mai devreme)\b|\b(?:din|cu) ele\b/;
function plDinIdei(t, o) {
  const I = PL_DIN_IDEI.test(simplu(t.om)) && hPrev(t).findLast((m) => m.idei)?.idei;
  if (!I) return [];
  return plCiteste(
    {
      postari: [...I.alese, ...I.alte].map((x) => ({
        fel: "arata",
        forma: I.want.de === "clip" ? "clip" : "poza",
        unde: o.la[0],
        ce: x.idee,
        prima: x.prima,
        filmezi: x.se_vede,
      })),
    },
    o,
  ).map((x, i) => ({ ...x, p: 9 - i / 10 }));
}
/* Umple locurile goale: AI-ul scrie, oamenii închipuiți aleg, pagina așază; ce nu iese rămâne cu întrebarea felului. */
async function plFace1(
  t,
  o,
  slots0,
  { say, ask, keep, cum = "", nou = true, iute = false, ziua = 0, evita = [], slotDin = o.din },
) {
  /* meciul din fiecare sâmbătă începe cu primul care mai are o seară înainte */
  const Z = plZile(slotDin, o.pana, o.ale_lui).filter((z) => z.w == null || z.d > slotDin),
    own = hMine(t),
    lim = {
      din: slotDin,
      pana: o.pana,
      nu: o.nu,
      evita,
      vinde: plVinde(slots0.length, own, !o.vinde),
      anunt: o.vinde && PL_ANUNT.test(simplu(own)),
    },
    ale = nou ? plDinIdei(t, o) : [],
    slots = ale.length ? plPune(slots0, ale, [], lim).slots : slots0,
    gol = slots.filter((s) => !s.x).length,
    fill = (S2, rest) => plOut(o, plUmpleGol(S2, Z, lim), rest);
  if (!gol) return plOut(o, slots);
  /* la o schimbare mică, întâi ideile care n-au încăput și la care s-ar fi oprit cineva: e gata pe loc */
  if (iute) {
    const { slots: S2, rest } = plPune(
      slots,
      S.sample ? o.alte.filter((x) => x.p > 0) : o.alte,
      Z,
      lim,
    );
    if (S2.every((s) => s.x)) return plOut(o, S2, rest);
  }
  if (!S.sample || (plFaraFapte(own) && !S.eu.L.length))
    return { ...fill(slots, o.alte), gol: true };
  const mic = aiMic(),
    doi = gol >= PL.odata && !mic,
    vrea = mic ? Math.min(gol + 2, 8) : Math.ceil(gol * (doi ? 1.5 : 1.35)) + 2,
    cate = doi ? Math.ceil(vrea / 2) : vrea,
    total = doi || !nou ? 2 : 3,
    avem = slots.filter((s) => s.x).map((s) => s.x),
    vindeAcum = Math.max(0, lim.vinde - avem.filter((x) => x.fel === "vinde").length),
    brief = {
      ask: hEnds(t.om, 2200, 500),
      before: hBefore(
        hSaidBefore(t).filter((m) => m.rol === "om"),
        4,
        500,
      ),
      despre: euPrompt(own, ["clip", "postare"], 6),
    };
  say(`Scriu ${vrea} idei pentru ${gol === 1 ? "un loc" : `${gol} ${de(gol)}locuri`}…`, 0, total);
  const D = hIdeiDrumuri({ de: o.doar === "clip" ? "clip" : "postare" }),
    lazi = hLaZi(`${o.la.join(" ")} ${t.om}`, 12)
      .filter(
        (x) =>
          x.cand === "cand-alegi" &&
          x.id !== "cat-de-des-postezi" &&
          x.id !== "ritm-pe-fiecare-retea" &&
          x.tema.some((k) => o.la.includes(k)),
      )
      .slice(0, 2),
    P0 = {
      ...brief,
      cate,
      cum,
      lazi,
      ziua,
      Z: Z.filter((z) => (ziua ? z.d === ziua : !avem.some((x) => x.zi === z.d))),
      vinde: vindeAcum ? Math.max(1, Math.round((vindeAcum / gol) * cate)) : 0,
      deja: [...new Set([...avem, ...o.alte].map((x) => x.ce).concat(evita))].slice(-24),
    },
    /* doi scriitori primesc feluri diferite: altfel scriu de două ori aceeași postare */
    get = (d, k) =>
      ask(
        plPrompt(o, {
          ...P0,
          D: d,
          ...(doi
            ? k
              ? { doar: ["raspunde", "om", "voi"], vinde: 0 }
              : { doar: ["arata", "dovada", "vinde"], vinde: P0.vinde * 2 }
            : {}),
        }),
      ).catch((err) => {
        const L =
          err?.code === "invalid_json" && !hSaidDanger(err.text) && hIntregi(err.text, "fel");
        if (L?.length) return { postari: L };
        throw err;
      }),
    got = await Promise.allSettled(
      (doi
        ? D
        : [
            {
              din: [...D[0].din, ...D[1].din].slice(0, 8),
              forme: [D[0].forme, D[1].forme].flat().slice(0, 3),
            },
          ]
      ).map(get),
    ),
    bad = got.filter((x) => x.status === "rejected").map((x) => x.reason),
    stop = bad.find((e) => hSaidDanger(e?.text) || e?.code === "cancelled");
  if (stop) throw stop;
  const V = got.filter((x) => x.status === "fulfilled").map((x) => x.value),
    noi = plCiteste({ postari: V.flatMap((v) => hObjs(v?.postari)) }, o, P0.Z).map((x) => {
      x = ziua ? { ...x, zi: ziua, timp: undefined } : x;
      const why = plRele(x, own, t.la);
      return why.length ? { ...x, extra: why } : x;
    });
  /* primul „vinde” e despre oferta sau concertul spus mai sus: așa i s-a cerut */
  const primul = lim.anunt && noi.find((x) => x.fel === "vinde");
  if (primul) primul.anunt = true;
  if (!noi.length) {
    if (nou && bad.length) throw bad[0];
    return {
      ...fill(slots, o.alte),
      lipsa: "AI-ul n-a trimis nicio idee, deci ai de fiecare o întrebare la care răspunzi tu.",
    };
  }
  o = {
    ...o,
    cine:
      o.cine ||
      hStr(V.map((v) => txtOf(v?.cine)).find(Boolean), 60)
        .replace(/^(?:planul )?pentru\s+/i, "")
        .replace(/^tu(?=$|[\s,])/i, "tine"),
    intreb: nou ? hStr(V.map((v) => txtOf(v?.intreb)).find(Boolean), 200) : o.intreb,
  };
  let P = [...noi, ...o.alte],
    out = null;
  const pune = () => {
    const { slots: S2, rest } = plPune(slots, P, Z, lim);
    return (out = fill(S2, rest));
  };
  keep(pune());
  /* de aici, orice s-ar opri lasă planul bun de folosit */
  try {
    if (P.length > gol) {
      say("Trei oameni închipuiți aleg la care s-ar opri, fără să știe cine le-a scris…", 1, total);
      const M = hSort1(P),
        W = plVot(await ask(plAlegePrompt(o, M)), M);
      if (W) {
        P = W;
        o.ales = true;
        keep(pune());
      }
    }
    if (total === 3) {
      const S2 = plSlots(out).filter((s) => !s.x.gol),
        rele = new Map(S2.map(({ x }) => [x, plRele(x, own, t.la)]));
      say("Citesc planul cap-coadă și repar ce e slab…", 2, total);
      const v = await ask(plReparaPrompt(out, S2, { ...brief, rele }));
      for (const y of hObjs(v?.schimba).slice(0, 12)) {
        const s = S2[fnum(y.nr) - 1];
        if (!s) continue;
        const { extra, ...was } = s.x,
          x = {
            ...was,
            ce: plT(y.ce, 220) || was.ce,
            prima: plPrima(y.prima) || was.prima,
            filmezi: plFilm(y.filmezi) || was.filmezi,
          },
          why = plRele(x, own, t.la);
        /* o reparație care aduce mai mult decât scoate nu se ia */
        if (why.length > (extra?.length || 0)) continue;
        out = {
          ...out,
          L: out.L.map((z) =>
            z.d === s.d ? { ...x, d: z.d, ...(why.length ? { extra: why } : {}) } : z,
          ),
        };
      }
    }
  } catch (err) {
    if (hSaidDanger(err?.text) || err?.code === "cancelled") throw err;
    out = {
      ...out,
      lipsa: o.ales
        ? "Ultima citire n-a mai venit; planul e bun de folosit."
        : "Cititorii închipuiți n-au mai venit; am pus ideile în ordinea în care au fost scrise.",
    };
  }
  return out;
}
async function plFace(t, want, tools) {
  const azi = plAzi(t.la),
    prev = plDinainte(t);
  if (prev && want.op) {
    const out = await plSchimba(t, prev, want, azi, tools);
    return out.L.length
      ? out
      : {
          ...prev,
          note: [],
          lipsa: "",
          spune:
            "Nu mai rămânea nicio postare, așa că am lăsat planul cum era. Scrie-mi „mai fă o săptămână” ca să mergi mai departe.",
        };
  }
  const o = plStart(t.om, azi, hMine(t));
  let locuri = plLocuri(o, plZile(o.din, o.pana, o.ale_lui));
  if (!locuri.length) {
    Object.assign(o, { nu: [], zile: undefined });
    o.note.unshift("În zilele pe care le-ai ales nu încăpea nimic, așa că am folosit și altele.");
    locuri = plLocuri(o, plZile(o.din, o.pana, o.ale_lui));
  }
  /* „fără oferte” poate fi spus din prima */
  if (PL_FARA.test(simplu(t.om))) o.vinde = false;
  return plFace1(
    t,
    o,
    locuri.map((d) => ({ d })),
    tools,
  );
}

/* ---------- mesajele de după: planul se schimbă, nu se face din nou ---------- */
const PL_FARA =
  /\b(?:fara|nu (?:mai )?(?:vreau|pune|vinde\w*|vand)|scoate\w*|taie|mai putin[ea]?)\b(?: \w+){0,2}? (?:ofert\w*|reduceri\w*|vanzar\w*|vand|vanda|vandut|promo\w*|reclam\w*|care vand|vinde)\b/;
const PL_MUT =
  /\b(?:mut\w*|treci|trece\w*|schimba (?:ziua|pe)|pune (?:o |ce e |postarea |cea )?(?:de |din |pe )?(?=\S+ (?:pe|in) ))\b/;
/* ziua spusă: dată anume sau zi a săptămânii */
function plSpuse(text, azi) {
  const D = plDate(text, azi).map((x) => ({ d: x.d, at: x.at, len: x.len })),
    f = foldA(text),
    W = plWeek(f).map((x) => ({ w: x.w, at: x.at, len: x.len })),
    P = [
      ...f.matchAll(
        /\bpe (\d{1,2})\b(?!\s*(?:pe|de |lei|ron|euro|%|[./]\d)|\s+(?:ian|feb|mar|apr|mai|iun|iul|aug|sep|oct|noi|dec|postar|clip|zile|sapt))/g,
      ),
    ].map((m) => ({ z: +m[1], at: m.index, len: m[0].length }));
  /* „marți, 12 ianuarie” e o singură zi */
  return [
    ...D,
    ...P,
    ...W.filter((w) => !D.some((d) => d.at >= w.at && d.at - w.at < w.len + 4)),
  ].sort((a, b) => a.at - b.at);
}
/* sub un plan gol: „am o frizerie în Bacău” e răspunsul așteptat; „mulțumesc”, o reclamă lipită sau o cerere de alt fel, nu */
const plSpuneCeFace = (text, s, nw) =>
  !hSigns(text) &&
  !plFaraFapte(text) &&
  !hIdeiMod(text) &&
  ![...H_TREBI].some(([k, T]) => k !== "plan" && T.limpede?.(text)) &&
  !/\b(?:am \w{2,}(?:at|ut|it)|am (?:pus|scris|spus|mers)|murit|suparat\w*|trist\w*|satul\w*|obosit\w*|singur\w*|bolnav\w*)\b/.test(
    s,
  ) &&
  (nw <= 3 ||
    /^(?:(?:salut|buna|buna ziua|pai|da|deci|eu|noi|e vorba de) )*(?:am|avem|sunt|suntem|fac|facem|vand|vindem|lucrez|lucram|cant|cantam|tin|tinem|predau|repar|reparam|pictez|gatesc|cos|e|este|un|o|pentru|la)\b/.test(
      s,
    ));
/* ce vrea schimbat, sau null când mesajul e despre altceva */
function plCere(text, o, azi) {
  text = plClar(text);
  const s = simplu(text),
    q = /\?/.test(text),
    nw = words(text).length;
  if (!s || nw > 60) return null;
  if (
    /\b(?:la )?(?:ce|care) (?:e |este |ar fi )?(?:cea mai buna )?or[ae]\b|\bcea mai buna ora\b|\bora (?:potrivita|buna|ideala)\b/.test(
      s,
    ) &&
    nw <= 16
  )
    return { op: "ora" };
  if (/\b(?:scri[ei]\w*|redact\w*|campani\w*|reclama platita|buget\w*)\b/.test(s)) return null;
  const spuse = plSpuse(text, azi),
    zi = (x) => {
      if (x.d != null || x.w != null) return x.d != null ? { d: x.d } : { w: x.w };
      /* „pe 14”: în luna planului */
      for (const at of [o.din, o.pana]) {
        const d = plNr(plAn(at), plLuna(at) + 1, x.z);
        if (d >= o.din && d <= o.pana + 1) return { d };
      }
      return null;
    },
    Q = spuse.map(zi).filter(Boolean);
  if (Q[0]?.w != null && PL_UNA.test(s)) Q[0].una = true;
  if (PL_MUT.test(s) && Q.length >= 2 && nw <= 20) return { op: "muta", de: Q[0], pe: Q.at(-1) };
  if (q) return null;
  if (o.gol && plSpuneCeFace(text, s, nw)) return { op: "umple" };
  if (PL_FARA.test(s) && nw <= 14) return { op: "fara" };
  const R = plRitm(text);
  if (R.nu && nw <= 14) return { op: "nu", zile: R.nu };
  const mai = new RegExp(
    `\\b(?:mai|inca|adauga|continua|prelungeste)\\b(?: \\w+){0,3}? (?:(${PL_N}) )?(?:de )?(saptaman\\w*|zile|luna|luni)\\b`,
  ).exec(s);
  if (mai && !/\bpe saptaman|\bmai (?:putin|rar|des)\b/.test(s) && nw <= 14) {
    const k = mai[1] ? plNum(mai[1]) : 1;
    return {
      op: "mai",
      zile: Math.min(PL.zile, k * (/^s/.test(mai[2]) ? 7 : /^z/.test(mai[2]) ? 1 : 30)),
    };
  }
  if (/^(?:te rog )?(?:continua|mai departe|continua planul)$/.test(s))
    return { op: "mai", zile: 7 };
  const doar = new RegExp(`\\b(?:doar|numai|cel mult|maxim) (${PL_N})(?: postari| clipuri)?$`).exec(
    s,
  );
  if (doar && nw <= 6) return { op: "ritm", ritm: Math.min(Math.max(plNum(doar[1]), 1), 7) };
  if ((R.ritm || R.zile) && nw <= 18)
    return { op: "ritm", ritm: R.ritm, ...(R.zile ? { zile: R.zile } : {}) };
  const C = plCand(text, azi);
  if (C.spus && nw <= 12 && /\b(?:si|fa|acum|vreau|hai)\b/.test(s) && C.pana > o.pana)
    return { op: "mai", din: C.din, pana: Math.min(C.pana, C.din + PL.zile - 1) };
  if (Q.length === 1 && nw <= 16) {
    if (/\b(?:sterge|scoate|renunt\w*|elimina|taie)\b/.test(s)) return { op: "scoate", de: Q[0] };
    if (/\b(?:alta|altceva|inlocui\w*|schimb\w*|nu (?:mi|ne) place|nu merge|nu pot)\b/.test(s))
      return { op: "alta", de: Q[0] };
  }
  /* „pe 14 avem hramul”: ziua lui, cerută sub plan */
  if (Q.length === 1 && Q[0].d != null && Q[0].d >= azi && Q[0].d <= o.pana + 21 && nw <= 24) {
    const x = spuse.find((y) => zi(y)),
      nume = plNumeDin(text, x.at, x.len);
    if (
      words(nume).length &&
      !PL_TRECUT.test(s) &&
      !/\bla (?:doctor|medic|spital|tribunal|control|analize)\b|\b(?:operati\w*|inmormant\w*|parastas\w*|vizualizari|a facut)\b/.test(
        s,
      ) &&
      (PL_ALE_LUI.test(foldA(text)) || PL_CEVA.test(foldA(text)))
    )
      return { op: "ziua", d: Q[0].d, nume };
  }
  return null;
}
/* de pe ce zi sunt: cele care n-au trecut și nu sunt făcute */
const plSunt = (o, x, azi) => {
  const L = o.L.filter(
    (y) => !y.gata && y.d >= azi && (x.d != null ? y.d === x.d : plW(y.d) === x.w),
  );
  /* „postarea de vineri” e cea care vine; „vinerea” sau „vineri”, singur, sunt toate */
  return x.una ? L.slice(0, 1) : L;
};
const PL_UNA =
  /\b(?:postarea|clipul|poza|ideea|cea|asta|aia|una|vinerea asta) (?:de |din |pentru )?(?=duminic|luni|mart|miercur|joi|viner|sambat)/;
const plCate = (n) => hCount(n, "o postare", "postări");
async function plSchimba(t, prev, want, azi, tools) {
  const o = { ...prev, note: [], lipsa: "" };
  delete o.spune;
  delete o.gol;
  const { op } = want,
    done = (spune, more = {}) => ({ ...o, ...more, spune }),
    viitor = (x) => !x.gata && x.d >= azi,
    raman = plSlots(o).filter((s) => !viitor({ ...s.x, d: s.d })),
    fill = async (slots, spune, more = {}) => {
      const out = await plFace1(t, { ...o, ...more }, slots, {
        ...tools,
        nou: false,
        iute: op !== "ziua",
        ziua: op === "ziua" ? want.d : 0,
        evita: prev.L.map((x) => x.ce),
        slotDin: Math.max(azi, Math.min(o.din, ...slots.map((s) => s.d))),
        ...(more.cum ? { cum: more.cum } : {}),
      });
      return { ...out, spune };
    };
  if (op === "ora") return done(PL_ORA, prev.gol ? { gol: true } : {});
  if (op === "muta") {
    const pe = (d) =>
        want.pe.d != null
          ? want.pe.d
          : /* aceeași săptămână, de luni până duminică */
            d - ((plW(d) + 6) % 7) + ((want.pe.w + 6) % 7),
      L = o.L.map((x) => ({ ...x })),
      leg = [];
    let n = 0;
    for (const { d } of plSunt(o, want.de, azi)) {
      const x = L.find((y) => y.d === d && !y.mutat);
      let to = pe(d);
      if (to < azi) to += 7;
      if (!x || to === d) continue;
      if (x.zi && to > x.zi) {
        leg.push(x);
        continue;
      }
      /* locul e ocupat: cele două își schimbă zilele, dacă cealaltă nu ține de o sărbătoare */
      const y = L.find((z) => z.d === to);
      if (y && (y.gata || (y.zi && d > y.zi))) {
        leg.push(x);
        continue;
      }
      if (y) y.d = d;
      Object.assign(x, { d: to, mutat: true });
      n++;
    }
    for (const x of L) delete x.mutat;
    if (!n && !leg.length)
      return done(
        `N-am găsit nicio postare ${plNumeSpus(want.de)} de mutat. Planul a rămas cum era.`,
      );
    return done(
      [
        n &&
          `Am mutat ${plCate(n)} ${plNumeSpus(want.de)} pe ${want.pe.d != null ? plZi(want.pe.d) : PL_W[want.pe.w]}.`,
        ...leg.map((x) =>
          x.zi
            ? `Pe cea din ${plZi(x.d)} am lăsat-o: e legată de ${plNumeZi(o, x.zi)}.`
            : `Pe cea din ${plZi(x.d)} am lăsat-o: în ziua cealaltă e una care nu se poate muta.`,
        ),
      ]
        .filter(Boolean)
        .join(" "),
      { L: L.sort((a, b) => a.d - b.d), pana: Math.max(o.pana, ...L.map((x) => x.d)) },
    );
  }
  if (op === "scoate") {
    const G = plSunt(o, want.de, azi);
    return done(
      G.length
        ? `Am scos ${plCate(G.length)} ${plNumeSpus(want.de)}.`
        : `N-am găsit nicio postare ${plNumeSpus(want.de)}.`,
      { L: o.L.filter((x) => !G.includes(x)) },
    );
  }
  if (op === "fara" || op === "alta") {
    const G =
      op === "fara" ? o.L.filter((x) => viitor(x) && x.fel === "vinde") : plSunt(o, want.de, azi);
    if (op === "fara")
      Object.assign(o, { vinde: false, alte: o.alte.filter((x) => x.fel !== "vinde") });
    if (!G.length)
      return done(
        op === "fara"
          ? "Nu mai era nicio postare care să vândă."
          : `N-am găsit nicio postare ${plNumeSpus(want.de)}.`,
      );
    return fill(
      o.L.map(({ d, ...x }) => (G.some((g) => g.d === d) ? { d } : { d, x })),
      op === "fara"
        ? `Am scos ${G.length === 1 ? "postarea care vindea" : `cele ${G.length} postări care vindeau`} și am pus altceva în loc.`
        : `Am schimbat ${G.length === 1 ? "postarea" : `cele ${G.length} postări`} ${plNumeSpus(want.de)}.`,
    );
  }
  if (op === "ziua") {
    const ale_lui = [
        ...o.ale_lui.filter((x) => x.d !== want.d),
        { d: want.d, nume: want.nume },
      ].slice(-8),
      seara = Math.max(want.d - 1, azi),
      /* ziua spusă a doua oară își înlocuiește postarea, nu mai aduce una */
      near =
        o.L.find((x) => viitor(x) && x.zi === want.d) ||
        o.L.filter((x) => viitor(x) && !x.zi && Math.abs(x.d - seara) <= 3).sort(
          (a, b) => Math.abs(a.d - seara) - Math.abs(b.d - seara),
        )[0],
      d = [seara, want.d, want.d - 2, want.d - 3].find(
        (k) => k >= azi && !o.L.some((x) => x !== near && x.d === k),
      );
    if (d == null)
      return done(
        `Am ținut minte ${plZi(want.d)}: ${want.nume}. În zilele dinainte ai deja postări făcute sau legate de altă zi: scrie-mi pe care s-o schimb.`,
        { ale_lui },
      );
    return fill(
      [...o.L.filter((x) => x !== near).map(({ d: at, ...x }) => ({ d: at, x })), { d }].sort(
        (a, b) => a.d - b.d,
      ),
      `Am pus în plan ${plZi(want.d)}: ${want.nume}. Postarea apare ${d === want.d ? "chiar în ziua aceea" : d === want.d - 1 ? "cu o seară înainte" : `cu ${want.d - d} zile înainte`}.`,
      { ale_lui, intreb: "", pana: Math.max(o.pana, d) },
    );
  }
  if (op === "mai") {
    /* „și pe februarie”, când planul trece deja în februarie: de unde s-a oprit */
    const din = Math.max(want.din || 0, o.pana + 1, azi + 1),
      pana = want.pana >= din ? want.pana : din + Math.max(1, want.zile || 7) - 1,
      ult = [...new Set(o.L.filter((x) => x.d > o.pana - 7 && !x.zi).map((x) => plW(x.d)))],
      Z = plZile(din, pana, o.ale_lui),
      zile = o.zile || (ult.length === Math.round(o.ritm) ? ult : null),
      locuri = plLocuri({ din, pana, ritm: o.ritm, zile, nu: o.nu }, Z).map((d) => ({ d })),
      out = await plFace1(t, { ...o, din, pana }, locuri, {
        ...tools,
        keep: (x) => tools.keep({ ...x, din: o.din, L: [...o.L, ...x.L] }),
        nou: false,
      });
    return {
      ...out,
      din: o.din,
      L: [...o.L, ...out.L],
      spune: `Am mai adăugat ${plCate(out.L.length)}, pentru ${plInterval(din, pana)}. Ce era înainte a rămas la fel.`,
    };
  }
  if (op === "nu") {
    /* se mută doar ce era în zilele acelea, pe cea mai apropiată zi liberă; restul nu se clintește */
    const nu = [...new Set([...o.nu, ...want.zile])].slice(0, 6),
      zile = o.zile?.filter((w) => !nu.includes(w)),
      L = o.L.map((x) => ({ ...x })),
      nici = hJoin(want.zile.map((w) => PL_NICI[w]));
    let mutate = 0,
      scoase = [];
    for (const x of L.filter(
      (y) => viitor(y) && want.zile.includes(plW(y.d)) && !(y.zi && plMeu(o, y.zi)),
    )) {
      const to = Array.from(
        { length: 13 },
        (_, i) => x.d + (i % 2 ? 1 : -1) * Math.ceil(i / 2),
      ).find(
        (d) =>
          d >= Math.max(azi + 1, o.din) &&
          d <= o.pana &&
          !nu.includes(plW(d)) &&
          (!x.zi || d <= x.zi) &&
          !L.some((y) => y.d === d),
      );
      if (to == null) scoase.push(x);
      else {
        x.d = to;
        mutate++;
      }
    }
    return done(
      `${hUp(nici)} nu mai apare nimic.${mutate ? ` Am mutat ${plCate(mutate)} pe zilele libere de lângă.` : ""}${scoase.length ? ` ${hUp(plCate(scoase.length))} n-a mai avut loc: am păstrat ideea de rezervă.` : ""}`,
      {
        nu,
        zile: zile?.length ? zile : undefined,
        L: L.filter((x) => !scoase.includes(x)).sort((a, b) => a.d - b.d),
        alte: [...scoase.filter((x) => !x.gol).map(({ d, ...x }) => x), ...o.alte].slice(
          0,
          PL.rezerve,
        ),
      },
    );
  }
  if (op === "ritm") {
    const nu = o.nu.filter((w) => !want.zile?.includes(w)),
      ritm = want.ritm || o.ritm,
      zile = want.zile || null,
      V = o.L.filter(viitor),
      din = Math.max(azi + (V[0]?.d === azi ? 0 : 1), o.din),
      Z = plZile(din, o.pana, o.ale_lui),
      locuri = plLocuri({ din, pana: o.pana, ritm, zile: zile?.length ? zile : null, nu }, Z),
      /* cele legate de o zi se țin cu dinții, apoi cele mai bine notate */
      P = [
        ...V.map(({ d, ...x }) => ({ ...x, p: (x.p || 0) + 100 })),
        ...(locuri.length > V.length ? o.alte : []),
      ],
      { slots, rest } = plPune(
        locuri.map((d) => ({ d })),
        P,
        Z,
        { din, pana: o.pana, nu, vinde: plVinde(locuri.length, hMine(t), !o.vinde) },
      ),
      clean = (x) => (x.p >= 50 ? { ...x, p: Math.round((x.p - 100) * 10) / 10 } : x),
      next = {
        nu,
        ritm,
        zile: zile?.length ? zile : undefined,
        total: undefined,
        alte: [...rest.map(clean), ...o.alte].filter(
          (x, i, A) =>
            !x.gol &&
            A.findIndex((y) => y.ce === x.ce) === i &&
            !slots.some((s) => s.x?.ce === x.ce),
        ),
      };
    return fill(
      [...raman, ...slots.map((s) => (s.x ? { d: s.d, x: clean(s.x) } : s))],
      `Acum sunt ${plRitmSpus({ ritm, zile: next.zile })}. ${locuri.length < V.length ? "Am păstrat ce ține de o zi anume și ce a ieșit mai sus la ales." : ""}`.trim(),
      next,
    );
  }
  /* orice altceva despre plan, sau faptele care lipseau: aceleași zile, scrise din nou, cu ce a spus acum */
  const N = plStart(t.om, azi, hMine(t)),
    C = plCand(t.om, azi),
    R = plRitm(t.om),
    base = {
      ...o,
      ...(C.spus ? { din: N.din, pana: N.pana } : { din: Math.max(o.din, azi + 1) }),
      ...(R.ritm || R.total || R.zile
        ? { ritm: N.ritm, total: N.total, zile: N.zile, nu: N.nu }
        : {}),
      ...(plRetele(t.om).length ? { la: N.la } : {}),
      /* „am un club, meciurile sunt sâmbăta”, spus abia sub plan */
      ale_lui: [...o.ale_lui, ...N.ale_lui]
        .filter((x, i, A) => A.findIndex((y) => y.d === x.d && y.w === x.w) === i)
        .slice(0, 8),
      note: [],
      ...(N.doar ? { doar: N.doar } : {}),
      alte: [],
      ales: false,
    };
  /* planul s-a terminat de mult: începe de mâine, pe tot atâtea zile */
  if (base.din > base.pana) base.pana = base.din + Math.min(o.pana - o.din, PL.zile - 1);
  const locuri =
      op === "umple" && !C.spus && !R.ritm && o.L.some(viitor)
        ? o.L.filter(viitor).map((x) => x.d)
        : plLocuri(base, plZile(base.din, base.pana, base.ale_lui)),
    out = await plFace1(t, base, [...raman, ...locuri.map((d) => ({ d }))], {
      ...tools,
      ...(op === "umple" ? {} : { cum: hStr(t.om, 200) }),
    });
  return op === "umple" ? out : { ...out, spune: "Am scris planul din nou, cu ce mi-ai spus." };
}
const PL_NICI = ["duminica", "lunea", "marțea", "miercurea", "joia", "vinerea", "sâmbăta"];
const plMeu = (o, d) => plZile(d, d, o.ale_lui).some((z) => z.d === d && z.a_lui);
const plNumeSpus = (x) => (x.d != null ? `din ${plZi(x.d)}` : `de ${PL_W[x.w]}`);
const plRitmSpus = (o) =>
  o.zile
    ? `în fiecare ${hJoin(o.zile.map((w) => PL_W[w]))}`
    : o.ritm === 7
      ? "câte una pe zi"
      : o.ritm === 3.5
        ? "câte una la două zile"
        : o.ritm <= 1
          ? `câte una ${o.ritm < 1 ? "la două săptămâni" : "pe săptămână"}`
          : `câte ${o.ritm === 2 ? "două" : o.ritm} pe săptămână`;
const PL_ORA =
  "O oră bună pentru toți nu există. Uită-te în statisticile contului tău când sunt pe rețea oamenii tăi: la un salon și la un club de fotbal nu sunt aceiași. Alege o oră la care poți sta un sfert de oră să răspunzi și ține-o, altfel nu poți compara două postări între ele.";

/* ---------- pe ecran ---------- */
/* „Filmezi o singură dată”: ce se face într-o singură ieșire cu telefonul, pentru cele șapte zile care vin */
/* „la banc” și „la bancul de lucru” sunt un singur loc */
function plAcelasiLoc(a, b) {
  const [A, B] = [a, b]
    .map((x) => radacini(x).filter((w) => w.length > 2))
    .sort((x, y) => x.length - y.length);
  return (
    simplu(a) === simplu(b) ||
    (A.length > 0 &&
      A[0] &&
      potrivesc(A[0], B[0]) &&
      A.every((w) => B.some((y) => potrivesc(w, y))))
  );
}
function plFilmezi(L) {
  if (!L.length) return null;
  const S7 = L.filter((x) => x.d <= L[0].d + 6 && x.forma !== "text" && x.filmezi);
  /* ideile aduse de mai sus n-au loc: fără cel puțin două locuri știute, rândul n-ar spune nimic */
  if (S7.filter((x) => x.loc).length < 2) return null;
  const G = [];
  for (const x of S7) {
    const g = G.find((y) => (x.loc && y.loc ? plAcelasiLoc(y.loc, x.loc) : !x.loc && !y.loc));
    if (g) g.L.push(x);
    else G.push({ loc: x.loc, L: [x] });
  }
  return { din: S7[0].d, pana: S7.at(-1).d, n: S7.length, G };
}
const plFilmText = (F) =>
  hJoin(F.G.map((g) => `${g.loc || "separat"} (pentru ${hJoin(g.L.map((x) => PL_W[plW(x.d)]))})`));
/* când apare și de ce atunci */
const plCandSpus = (o, x) => {
  if (!x.zi) return "";
  const nume = plNumeZi(o, x.zi),
    e = plZile(x.zi, x.zi, o.ale_lui).some((z) => z.d === x.zi && z.a_lui) ? ":" : " e";
  return x.d === x.zi
    ? `În ziua asta${e} ${nume}`
    : x.d === x.zi - 1
      ? `Seara; a doua zi${e} ${nume}`
      : `Din timp, pentru ${plData(x.zi)} ${H_LUNA[plLuna(x.zi)]}: ${nume}`;
};
/* pusă chiar în ziua ei, „mâine” din text devine „azi” */
const plAcum = (x, t) =>
  x.zi && x.d === x.zi
    ? t.replace(/(?<!\p{L})([mM])âine(?!\p{L})/gu, (_, m) => (m === "M" ? "Azi" : "azi"))
    : t;
const plTitlu = (o) =>
  `${plCate(o.L.length)}${o.L.length ? `, ${plInterval(o.L[0].d, o.L.at(-1).d)}` : ""}`;
function plScrieAsk(o, x) {
  const ce = x.forma === "clip" ? "clipul" : "postarea";
  return `Scrie-mi ${ce} ${x.forma === "clip" ? "" : "întreagă "}pentru ${RET[x.unde]?.nume || "pagina mea"}: ${hDot(plAcum(x, x.ce))}${x.prima ? ` Începe cu: „${plAcum(x, x.prima)}”` : ""}${x.filmezi && x.forma !== "text" ? ` Se vede: ${hDot(x.filmezi)}` : ""}${x.zi ? ` Apare ${x.d === x.zi ? "chiar de" : x.zi - x.d === 1 ? "cu o seară înainte de" : `cu ${x.zi - x.d} zile înainte de`} ${plNumeZi(o, x.zi)}.` : ""}`.replace(
    / {2,}/g,
    " ",
  );
}
function plRandHtml(t, o, x, i, prima = false) {
  const cand = plCandSpus(o, x),
    at = `${t.n}:${i}`;
  return `<li class="card pl${x.gata ? " gata" : ""}"><p class="cand"><b>${esc(hUp(plZi(x.d)))}</b> <span class="small">${esc([RET[x.unde]?.nume, PL_FORMA[x.forma]].filter(Boolean).join(" · "))}</span></p>${cand ? `<p class="small ziua">${esc(cand)}</p>` : ""}<h4>${hGaps(hDot(plAcum(x, x.ce)))}</h4>${x.prima ? `<p><b>Începe așa:</b> „${hGaps(plAcum(x, x.prima))}”</p>` : ""}${x.filmezi && x.forma !== "text" ? `<p><b>${x.forma === "clip" ? "Filmezi" : "Pozezi"}:</b> ${esc(hUp(hDot(x.filmezi)))}</p>` : ""}${x.extra?.length ? `<p class="warn">Verifică înainte: ${esc(hDot(x.extra.join("; ").replace(/, care nu e la autor/g, " pe care nu mi le-ai spus")))}</p>` : ""}<div class="row">${S.sample && !x.gol ? hBtn(`data-h-ask="${esc(plScrieAsk(o, x))}"`, x.forma === "clip" ? "Scrie clipul" : "Scrie-o", prima ? "" : "ghost") : ""}<label class="bifa"><input type="checkbox" data-plan-gata="${at}"${x.gata ? " checked" : ""}> făcut</label></div></li>`;
}
function plArata(o, want, t) {
  const azi = plAzi(),
    I = o.L.map((x, i) => ({ x, i })),
    vin = I.filter(({ x }) => x.d >= azi),
    dus = I.filter(({ x }) => x.d < azi),
    F = o.gol ? null : plFilmezi(vin.map(({ x }) => x).filter((x) => !x.gata)),
    row = ({ x, i }) => plRandHtml(t, o, x, i, i === vin[0]?.i),
    fold = (title, body) =>
      body ? `<details class="card more1"><summary>${title}</summary>${body}</details>` : "",
    /* pe primul ecran: primele șapte zile, cel puțin trei; restul, pe săptămâni */
    whole = vin.length ? vin[0].x.d - ((plW(vin[0].x.d) + 6) % 7) + 6 : 0,
    first = vin.filter(({ x }, k) => k < 3 || x.d <= whole),
    rest = new Map();
  for (const y of vin.slice(first.length)) {
    const luni = y.x.d - ((plW(y.x.d) + 6) % 7);
    rest.set(luni, [...(rest.get(luni) || []), y]);
  }
  const Z = plZile(o.din, o.pana, o.ale_lui),
    v = o.L.filter((x) => x.fel === "vinde").length,
    [zOra, zDes] = ["ora-de-postare", "cat-de-des-postezi"].map((id) => laziById.get(id)),
    link = (z) =>
      z?.url && /^https:\/\//.test(z.url)
        ? ` <a href="${esc(z.url)}" target="_blank" rel="noopener noreferrer">citit la ${esc(lzZi(z.citit))}</a>`
        : "",
    kept = S.db && S.canEdit;
  return `<div class="plan">${o.spune ? `<p class="intai">${esc(o.spune)}</p>` : ""}<p${o.spune ? "" : ' class="intai"'}>${esc(o.cine ? `Planul pentru ${o.cine}: ` : "Planul tău: ")}${esc(plTitlu(o))}.</p>${
    o.gol
      ? `<p>${S.sample ? "Zilele sunt puse. Scrie-mi într-un rând ce faci, unde și pentru cine, iar în locul întrebărilor pun postări gata de făcut." : "Zilele sunt puse, iar la fiecare e întrebarea la care răspunde postarea. Răspunsul tău, spus ca la telefon, e postarea. Ideile gata scrise le face Claude, pe claude.ai."}</p>`
      : ""
  }${o.lipsa ? `<p class="warn">${esc(o.lipsa)}</p>` : ""}${o.note?.length ? `<p class="small">${o.note.map(esc).join(" ")}</p>` : ""}${
    F
      ? `<p class="film"><b>Filmezi o singură dată</b>, pentru ${esc(plInterval(F.din, F.pana))}: ${esc(plFilmText(F))}.</p>`
      : ""
  }<div class="row">${hBtn(`data-plan-copy="${t.n}"`, "Copiază planul", "ghost")}<span class="small" data-copy-msg role="status"></span></div>${
    first.length
      ? `<ol class="zile">${first.map(row).join("")}</ol>`
      : `<p><b>Planul s-a terminat.</b> Scrie-mi „mai fă o săptămână” și merg mai departe.</p>`
  }${[...rest].map(([, L]) => fold(`${esc(plInterval(L[0].x.d, L.at(-1).x.d))} <span class="small">${esc(plCate(L.length))}</span>`, `<ol class="zile">${L.map(row).join("")}</ol>`)).join("")}${fold(`Au trecut (${dus.length})`, dus.length ? `<ol class="zile">${dus.map(row).join("")}</ol>` : "")}${
    o.intreb && !o.gol ? `<p><b>Iese și mai bine dacă îmi spui:</b> ${esc(o.intreb)}</p>` : ""
  }${kept ? "" : '<p class="small">Aici bifele nu se țin minte după ce închizi pagina: copiază planul.</p>'}<p class="small">Îl schimbi din vorbe: „mută ${esc(PL_W[plW(vin[0]?.x.d ?? azi)])} pe ${esc(PL_W[(plW(vin[0]?.x.d ?? azi) + 2) % 7])}”, „fără oferte”, „pot doar 2 pe săptămână”, „mai fă o săptămână”.</p>${fold(
    "Zilele care contează până atunci",
    `${Z.length ? `<ul>${Z.map((z) => `<li><b>${esc(hUp(plZi(z.d)))}:</b> ${esc(z.nume)}${z.liber ? ", zi liberă prin lege" : ""}</li>`).join("")}</ul>` : "<p>Nicio sărbătoare pe care o țin aproape toți.</p>"}<p class="small">${Z.some((z) => /Paște|Florii|Rusalii|Vinerea Mare/.test(z.nume)) ? "Paștele e cel ortodox; dacă la voi e cel catolic, spune-mi ziua. " : ""}Vacanțele școlii, reducerile de sezon, hramul și zilele orașului tău nu le știu: scrie-mi „pe 14 avem hramul” și le pun în plan.</p>`,
  )}${fold(
    "Cum l-am împărțit",
    `<ul><li>${o.ales ? "Am scris mai multe idei decât încap. Trei oameni făcuți de AI au ales la care s-ar opri, fără să știe cine le-a scris. Arată care e mai tare, nu câți vor vedea." : "Ideile n-au trecut pe la nimeni altcineva; tu știi cel mai bine ce ar opri un client de-al tău."}</li><li>${v ? `Din ${o.L.length}, ${v === 1 ? "una vinde" : `${v} vând`}.` : "Niciuna nu vinde."} Cât vinzi și cât povestești e alegerea noastră, nu o cifră măsurată: numără o lună câți îți scriu după fiecare și schimbă.</li><li>Două de același fel nu stau una lângă alta, unde s-a putut. Cele legate de o sărbătoare apar cu o seară înainte: la câteva clipuri urmărite de noi au fost trimise mai des așa; e un semn, nu o regulă.</li><li>${esc(PL_ORA)}${link(zOra)}</li>${zDes ? `<li>Câte pe săptămână: ${esc(zDes.titlu.replace(/^\p{Lu}/u, (c) => c.toLowerCase()))}.${link(zDes)}</li>` : ""}</ul>`,
  )}</div>`;
}
/* textul pentru notițele din telefon */
function plText(o) {
  return `${[`PLAN DE POSTĂRI${o.cine ? ` PENTRU ${o.cine.toUpperCase()}` : ""}`, plTitlu(o)].join("\n")}\n\n${o.L.map(
    (x) =>
      [
        `${hUp(plZi(x.d))}${x.gata ? " (făcut)" : ""}`,
        [RET[x.unde]?.nume, PL_FORMA[x.forma]].filter(Boolean).join(", ") +
          (x.zi ? `. ${plCandSpus(o, x)}` : ""),
        hDot(plAcum(x, x.ce)),
        x.prima && `Începe așa: „${plAcum(x, x.prima)}”`,
        x.filmezi &&
          x.forma !== "text" &&
          `${x.forma === "clip" ? "Filmezi" : "Pozezi"}: ${hUp(hDot(x.filmezi))}`,
      ]
        .filter(Boolean)
        .join("\n"),
  ).join("\n\n")}`;
}
/* din bază vine orice */
function plDinBaza(o) {
  if (!isObj(o)) return null;
  const zi = (x) => (Number.isInteger(x) && x > 10000 && x < 60000 ? x : null),
    zile = (L) =>
      Array.isArray(L) ? [...new Set(L.filter((w) => Number.isInteger(w) && w >= 0 && w < 7))] : [],
    la = retLista(o.la),
    post = (x) => {
      const fel = Object.hasOwn(PL_FEL, x.fel) ? x.fel : null,
        ce = hStr(x.ce, 220);
      return fel && ce
        ? {
            fel,
            forma: Object.hasOwn(PL_FORMA, x.forma) ? x.forma : PL_FEL[fel].forma,
            unde: Object.hasOwn(RET, x.unde) ? x.unde : la[0],
            ce,
            prima: hStr(x.prima, 170),
            filmezi: hStr(x.filmezi, 200),
            loc: hStr(x.loc, 36),
            zi: zi(x.zi) || 0,
            p: Number.isFinite(x.p) ? x.p : 0,
            ...Object.fromEntries(
              ["timp", "gol", "gata"].filter((k) => x[k] === true).map((k) => [k, true]),
            ),
            ...(Array.isArray(x.extra) && x.extra.length
              ? {
                  extra: x.extra
                    .map((e) => hStr(e, 160))
                    .filter(Boolean)
                    .slice(0, 3),
                }
              : {}),
          }
        : null;
    },
    din = zi(o.din),
    pana = zi(o.pana),
    L = hObjs(o.L)
      .slice(0, 200)
      .map((x) => (zi(x.d) && post(x) ? { ...post(x), d: x.d } : null))
      .filter(Boolean)
      .sort((a, b) => a.d - b.d);
  if (!din || !pana || pana < din || pana - din > 400 || !la.length || !L.length) return null;
  const ritm = [0.5, 3.5].includes(o.ritm)
    ? o.ritm
    : Math.min(Math.max(Math.round(fnum(o.ritm) || PL.ritm), 1), 7);
  return {
    facut: zi(o.facut) || din,
    din,
    pana,
    ritm,
    ...(zile(o.zile).length ? { zile: zile(o.zile) } : {}),
    nu: zile(o.nu).slice(0, 6),
    la,
    ...(["clip", "poza"].includes(o.doar) ? { doar: o.doar } : {}),
    cine: hStr(o.cine, 60),
    intreb: hStr(o.intreb, 200),
    ale_lui: hObjs(o.ale_lui)
      .map((x) => ({
        ...(Number.isInteger(x.w) && x.w >= 0 && x.w < 7 ? { w: x.w } : { d: zi(x.d) }),
        nume: hStr(x.nume, 70),
      }))
      .filter((x) => (x.d || x.w != null) && x.nume)
      .slice(0, 8),
    note: (Array.isArray(o.note) ? o.note : [])
      .map((x) => hStr(x, 200))
      .filter(Boolean)
      .slice(0, 5),
    vinde: o.vinde !== false,
    L,
    alte: hObjs(o.alte).map(post).filter(Boolean).slice(0, PL.rezerve),
    ...(o.ales === true ? { ales: true } : {}),
    ...(o.gol === true ? { gol: true } : {}),
    ...(hStr(o.spune, 500) ? { spune: hStr(o.spune, 500) } : {}),
    ...(hStr(o.lipsa, 200) ? { lipsa: hStr(o.lipsa, 200) } : {}),
  };
}
document.addEventListener("click", (e) => {
  const b = e.target.closest?.("[data-plan-copy]"),
    t = b && hTurnOf(b.dataset.planCopy);
  if (t?.treaba?.fel === "plan") adCopy(b, plText(t.treaba.out), "");
});
document.addEventListener("change", (e) => {
  const at = e.target.dataset?.planGata;
  if (!at) return;
  const [n, i] = at.split(":"),
    t = hTurnOf(n),
    x = t?.treaba?.fel === "plan" && t.treaba.out.L[+i];
  if (!x) return;
  /* mesajul citit din bază nu se poate schimba pe loc: se pune altul în locul lui */
  t.treaba = {
    ...t.treaba,
    out: {
      ...t.treaba.out,
      L: t.treaba.out.L.map((y, k) => (k === +i ? { ...y, gata: e.target.checked } : y)),
    },
  };
  e.target.closest("li")?.classList.toggle("gata", e.target.checked);
  hSave(t);
});

/* ---------- ce mesaje sunt ale planului ---------- */
const PL_PLAN =
    /\b(?:plan|planul|planuri|calendar|calendarul|grafic|graficul|program|programul) (?:\w+ ){0,3}?(?:postar\w*|postez|postat|continut\w*|clipuri\w*|reels?|reeluri|social media|publicar\w*)\b|\b(?:plan|planul|calendar|calendarul) (?:de |pe |pentru |pt )(?:pagina (?:mea |noastra )?(?:de )?)?(?:tiktok|facebook|instagram|linkedin|youtube)\b|\bplan(?:ul)? (?:pana (?:la|in|de)|pe (?:(?:o|doua|trei|patru|\d+) )?(?:de )?(?:saptaman\w*|luna|luni|zile))\b/,
  PL_CE_POSTEZ =
    /\bce (?:sa |as putea sa |pot sa |mai )*(?:postez|postam|public|publicam|pun|punem|filmez|filmam)\b/,
  PL_CAT =
    /\b(?:saptaman\w* (?:asta|aceasta|viitoare|urmatoare|care vine)|luna (?:asta|aceasta|viitoare|urmatoare|care vine)|toata (?:luna|saptamana)|in fiecare zi|zilnic|(?:urmatoarele|pe) (?:\w+ )?(?:zile|saptaman\w*|luni|o luna|o saptamana)|pe (?:o )?(?:luna|saptamana)|(?:pe|in|luna) (?:ianuarie|februarie|martie|aprilie|mai|iunie|iulie|august|septembrie|octombrie|noiembrie|decembrie))\b/,
  /* „cum fac un plan?” și „ce zici de planul ăsta?” sunt întrebări; o ofertă cu termen e o campanie, nu un plan */
  PL_ALTA =
    /\b(?:merita|ce e(?:ste)?|ce inseamna|cum (?:sa )?(?:fac|se face|fac(?:e|em)|arata)|la ce ajuta|de ce|ce (?:zici|parere|crezi)|verific\w*|e bun\w*|plan(?:ul)? de afaceri|campani\w*|reclam\w*|viral\w*|rezum\w*|tradu\w*|foai[ae] de filmare|spital\w*|bolnav\w*|inmormant\w*|doliu|aplicati\w*|unealt\w*|program(?:ul)? (?:de|pentru) (?:montaj|editat))\b/,
  PL_OFERTA =
    /\b(?:ofert\w*|reducer\w*|promoti\w*|lichidar\w*)\b.{0,50}\b(?:pana|doar|numai) (?!\d+ (?:pe|postari))/;
const plVrea = (text) => {
  const s = simplu(plClar(text));
  if (words(text).length > 130 || PL_ALTA.test(s) || PL_OFERTA.test(s)) return false;
  return (
    PL_PLAN.test(s) ||
    (PL_CE_POSTEZ.test(s) && PL_CAT.test(s)) ||
    (PL_DIN_IDEI.test(s) && /\b(?:plan\w*|calendar\w*|pe zile|pe saptaman\w*)\b/.test(s)) ||
    (/\bidei\b/.test(s) &&
      /\b(?:postar\w*|clipuri|postez)\b/.test(s) &&
      PL_CAT.test(s) &&
      !/\b(?:doua|trei|cinci|\d+) idei\b/.test(s))
  );
};
hTreaba("plan", {
  nume: "un plan de postări",
  gata: "Planul de postări e gata.",
  alege: `când vrea ce să posteze pe mai multe zile („plan de postări pe ianuarie”, „ce postez săptămâna asta?”); nu o ofertă cu termen, aceea e o campanie. "ce": „nou”, sau „schimba” când vrea altfel planul de mai sus („mută marți pe joi”, „mai vesele”) sau răspunde la ce s-a întrebat sub el.`,
  vrea(v, text) {
    if (!v) return plVrea(text) ? {} : null;
    const ce = simplu(v.ce);
    return ce === "nou" ? {} : ce === "schimba" ? { op: "refa", cere: true } : null;
  },
  limpede: plVrea,
  direct: true,
  urmare: (text, { out }) => (isObj(out) && !plVrea(text) ? plCere(text, out, plAzi()) : null),
  fara: true,
  face(t, want, tools) {
    /* ales de Claude: ce anume se schimbă se vede tot din vorbe */
    const prev = want.cere && plDinainte(t),
      op = prev && plCere(t.om, prev, plAzi(t.la));
    return plFace(t, op || want, tools);
  },
  arata: plArata,
  text: (o) => `${o.spune ? `${o.spune}\n` : ""}${plText(o)}\n\n${PL_ORA}`.slice(0, 11500),
  citeste: plDinBaza,
});
