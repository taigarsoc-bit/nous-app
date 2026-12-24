// Documente cum le salvează pagina după o analiză (22 decembrie 2026), scurtate: din psihologie rămân câteva legi, iar
// spectatorii lipsesc. Magazinul, produsele și filmul sunt inventate. Fiecare apel dă un document nou, bun de schimbat.
const at = "2026-12-22T10:00:00.000Z";
const done = (...steps) => Object.fromEntries(steps.map((id) => [id, { s: "ok", m: "gata" }]));
const law = (id, v, cum, more = {}) => ({ id, v, p: 1, s: null, cum, ok: true, ...more });
const psych = (...items) => ({ total: 231, items, failed: [], images: 0, imagesNote: "", at });

export const adDoc = () => ({
  slug: "ad-rucsac-reclama-de-iarna-20261222",
  format: "ad",
  name: "Rucsac, reclama de iarnă",
  day: "2026-12-22",
  draft: true,
  kind: "reclama-text",
  what: "rucsac de oraș, pentru cine merge la birou cu laptopul",
  head: "",
  raw: "Rucsac premium de oraș, acum la −40%!\nDoar azi.\nȚine laptopul separat de haine.\nComandă de pe site.",
  price: { now: "119", old: "199", min30: "150", ship: "19", end: "" },
  confirm: {},
  proof: "",
  base: "",
  platforms: ["meta"],
  images: [],
  pics: 0,
  source: "app",
  tests: [],
  analysis: {
    at: "22.12.2026, 12:00:00",
    atISO: at,
    version: "ad-1",
    state: done("rules", "look", "psych", "claims", "advice", "rewrite", "panel", "save"),
    rules: [
      { id: "r1", ok: true, detail: "„Rucsac premium de oraș”: spune din prima ce vinzi" },
      { id: "r12", ok: false, detail: "„premium” nu spune nimic" },
      { id: "r13", ok: true, detail: "ceri un singur lucru: cumpără" },
      {
        id: "r20",
        ok: false,
        detail:
          "poți tăia cel mult 150 lei, nu 199 lei: atât a fost cel mai mic preț din ultimele 30 de zile",
        stop: true,
      },
      {
        id: "r22",
        ok: false,
        detail:
          "„Doar azi”: scrie ziua și ora la care se termină, dacă chiar se termină atunci. Altfel, scoate graba",
        stop: true,
      },
      { id: "r23", ok: true, detail: "nu se aplică: nu vorbești de stoc", na: true, stop: true },
      { id: "r11", ok: false, detail: "n-a putut arăta de unde știe", un: true },
      {
        id: "r34",
        ok: false,
        detail: "confirmă în formular eticheta de reclamă",
        asks: "eticheta",
      },
    ],
    rulesPass: 2,
    rulesTotal: 5,
    look: { pics: 0, seen: null, verdicts: {}, at },
    claims: {
      items: [
        {
          ce: "ține 10 ani",
          p: 1,
          fel: "rezultat",
          need: "un test de uzură",
          risc: "mare",
          have: null,
          say: null,
        },
      ],
      at,
    },
    psych: psych(
      law("frictiune", "da", "ceri un singur pas: comanda de pe site", { p: 4 }),
      law("cost-ascuns", "nu", "scrie livrarea de 19 lei lângă preț", { p: null }),
      law("pret-taiat", "da", "reducerea fără prețul de dinainte pare umflată", { ok: false }),
      law("sisteme-duale", "na", ""),
    ),
    advice: [
      {
        rank: 1,
        on: "r22",
        what: "Scoate graba",
        evidence: "lege",
        sentence: 2,
        second: null,
        original: "Doar azi.",
        rewrite: "Prețul ăsta ține până duminică, 28 decembrie.",
        why: "Omul care revine mâine și vede același preț nu te mai crede.",
      },
      {
        rank: 2,
        on: "r12",
        what: "Spune ce are rucsacul, nu că e premium",
        evidence: "practica",
        sentence: 1,
        second: null,
        original: "Rucsac premium de oraș",
        rewrite: "Rucsac de oraș, 20 de litri, cu loc separat pentru laptop",
        why: "O laudă fără fapt nu ajută pe nimeni să aleagă.",
      },
    ],
    rewrite: {
      main: {
        head: "Laptopul are locul lui",
        body: "Rucsac de oraș, cu buzunar separat pentru laptop.\n119 lei, livrarea 19 lei. Garanție: [de completat: câte luni].",
        act: "Comandă de pe site.",
        score: { pass: 5, total: 6, left: [] },
        plus: [{ t: "buzunar separat", w: "n-ai scris că e buzunar" }],
      },
      alts: [],
      gone: ["„Doar azi”: n-ai confirmat că oferta se termină"],
      before: { pass: 3, total: 6 },
      at,
    },
  },
});

export const photoDoc = () => ({
  ...adDoc(),
  slug: "ad-poza-rucsacului-20261222",
  name: "Poza rucsacului",
  kind: "poza-produs",
  raw: "",
  price: { now: "", old: "", min30: "", ship: "", end: "" },
  images: ["a0"],
  pics: 1,
  analysis: {
    at: "22.12.2026, 12:00:00",
    atISO: at,
    version: "ad-1",
    state: done("look", "psych", "advice", "rewrite", "save"),
    rules: [{ id: "r2", ok: false, detail: "produsul ocupă doar un sfert din poză" }],
    rulesPass: 0,
    rulesTotal: 1,
    look: { pics: 1, seen: "Un rucsac gri pe un birou.", verdicts: {}, at },
    psych: psych(law("salienta", "nu", "apropie-te: rucsacul se pierde pe birou")),
    advice: [],
    rewrite: {
      photo: true,
      image: { keep: ["Fundalul simplu."], change: ["Pune rucsacul mai aproape."] },
      at,
    },
  },
});

export const clipDoc = () => ({
  slug: "frunza-toamna-20261222",
  name: "Frunza toamna",
  day: "2026-12-22",
  kind: "educativ",
  source: "app",
  real: { note: "Ciornă: nu e postată, deci nu are cifre." },
  links: [],
  draft: true,
  platforms: ["tiktok", "instagram"],
  script: [
    "Salut, azi vă arăt de ce cade frunza toamna.",
    "Pomul se pregătește de iarnă.",
    "Taie legătura cu frunza, ca să-și păstreze apa.",
  ],
  s1: "Salut, azi vă arăt de ce cade frunza toamna.",
  words: 22,
  sentences: 3,
  sheet: { F2_addr_you: 1, F3_gap_s1: "mister", seen: null, why: {} },
  analysis: {
    at: "22.12.2026, 12:00:00",
    atISO: at,
    version: "general-1",
    state: done("rules", "sheet", "judge", "psych", "advice", "rewrite", "panel", "save"),
    rules: [
      {
        id: "g1",
        name: "Începe direct, cu o propoziție scurtă",
        ok: false,
        detail: "începe cu o formulă de introducere („salut”)",
        ev: "regulă de platformă",
        src: "TikTok Creator Academy",
        why: "În primele secunde omul hotărăște dacă rămâne.",
      },
      { id: "g3", name: "Cuvântul căutat", ok: true, detail: "nu se aplică", na: true },
      {
        id: "g10",
        name: "Fără momeală de reacții",
        ok: true,
        detail: "",
        ev: "regulă de platformă",
      },
      { id: "g11", name: "Afirmațiile riscante au temei", ok: true, detail: "propoziția 2" },
    ],
    rulesPass: 2,
    rulesTotal: 3,
    psych: psych(
      law("gol-curiozitate", "da", "frunza tăiată de pom cere o explicație", { p: 3 }),
      law("frictiune", "nu", "spune ce poate face omul în toamna asta", { p: null }),
    ),
    evid: { hit: 0, of: 0, n: 0 },
    advice: [
      {
        rank: 1,
        what: "Începe cu întrebarea",
        evidence: "regulă de platformă (TikTok)",
        sentence: 1,
        second: null,
        original: "Salut, azi vă arăt de ce cade frunza toamna.",
        rewrite: "Știi de ce cade frunza?",
        why: "Un salut irosește primele secunde.",
      },
    ],
    rewrite: {
      items: [
        { s: "Știi de ce cade frunza?", din: [1], schimbat: true, de_ce: "fără salut" },
        { s: "Pomul se pregătește de iarnă.", din: [2], schimbat: false, de_ce: "" },
        { s: "Taie legătura cu ea, ca să-și păstreze apa.", din: [3], schimbat: true, de_ce: "" },
      ],
      changes: ["Am scos salutul."],
      words: 17,
      wordsBefore: 22,
      at,
    },
  },
});

export const filmDoc = () => ({
  slug: "film-lacul-care-a-plecat-20261222",
  format: "film",
  name: "Lacul care a plecat",
  title: "Lacul care a plecat",
  day: "2026-12-22",
  kind: "documentar",
  source: "app",
  raw: "Un sat întreg s-a trezit fără lac. Bărcile stăteau pe nămol. Oamenii au căutat răspunsul 40 de ani.",
  words: 18,
  sentences: 3,
  links: [],
  real: {},
  draft: true,
  web: true,
  analysis: {
    at: "22.12.2026, 12:00:00",
    atISO: at,
    version: "film-2",
    state: done("rules", "map", "judge", "psych", "facts", "advice", "rewrite", "pack", "panel"),
    rules: [
      { id: "y1", name: "Începe direct, cu subiectul", ok: true, detail: "", by: "text" },
      {
        id: "y15",
        name: "Ce pui la început e plătit mai târziu",
        ok: false,
        detail: "neplătite: „felinarul” (1:33)",
        by: "map",
      },
      { id: "y24", name: "Afirmațiile riscante au temei", ok: true, detail: "", by: "judge" },
    ],
    rulesPass: 2,
    rulesTotal: 3,
    facts: {
      items: [
        {
          p: 3,
          ce: "Oamenii au căutat răspunsul 40 de ani",
          fel: "cifră",
          spus: "sigur",
          risc: "mare",
          cum: "Oamenii au căutat răspunsul 14 ani.",
          v: "difera",
          ss: "arhiva scrie 14 ani",
          src: "Arhiva județului",
          url: "https://arhiva.example/lac",
        },
      ],
      at,
      web: { n: 1, sources: [{ url: "https://arhiva.example/lac", title: "Lacul" }] },
    },
    psych: psych(law("gol-curiozitate", "da", "lacul dispărut cere o explicație")),
    advice: [
      {
        rank: 1,
        what: "Adu felinarul înapoi",
        evidence: "practică, fără dovadă",
        sentence: 2,
        original: null,
        rewrite: null,
        why: "Cine l-a văzut la început îl așteaptă.",
      },
    ],
    adviceAt: at,
    rewrite: {
      edits: [{ op: "schimba", a: 2, b: 2, t: "Bărcile zăceau pe nămol.", w: "mai viu", k: 1 }],
      refused: [],
      failed: [],
      gaps: [],
      chunks: 1,
      on: ["map", "judge", "psych", "advice"],
      at,
      unck: 0,
    },
  },
});

// ce a trecut prin filtre în altă sesiune a omului
export const passDoc = () => ({
  id: "t1",
  data: "2026-12-21T09:00:00Z",
  fel: "pagina-produs",
  nume: "Pagina rucsacului",
  de_unde: "sesiunea de luni",
  opreste: [],
  nu: [
    {
      ce: "Livrarea apare abia la coș",
      de_ce: "omul se simte păcălit",
      lege: "cost-ascuns",
      cum: "Scrie livrarea lângă preț",
    },
  ],
  merge: [{ ce: "Pozele arată mărimea", lege: "Fricțiunea", cum: "Păstrează poza cu omul" }],
  varianta: "119 lei, livrarea 19 lei.\nAjunge în două zile.",
  sigur: "Vine dintr-un studiu mare; la tine nu s-a măsurat.",
});

/* ---------- forma de acum: privirea clipă cu clipă și fișa scrisă lângă variantă ---------- */
const seen = (at, see, what, why, law, todo, more = {}) => ({
  at,
  m: "opreste",
  see,
  what,
  why,
  law,
  do: todo,
  ...more,
});

export const adNew = () => {
  const doc = adDoc();
  doc.analysis.look = {
    pics: 0,
    left1: "un rucsac redus cu 40%",
    cap: [
      seen(
        "primul rând",
        "Rucsac premium de oraș",
        "încearcă să-l vadă și nu vede nimic anume",
        "„premium” nu spune din ce e",
        "concret",
        "spune ce încape în el",
      ),
      seen(
        "la mijloc",
        "Ține laptopul separat",
        "înțelege la ce îi folosește",
        "e un lucru pe care îl poate vedea",
        "concret",
        "păstrează rândul",
        { ok: true },
      ),
      seen(
        "la sfârșit",
        "Comandă de pe site",
        "știe ce are de făcut",
        "e un singur pas",
        "cere-pasul",
        "păstrează îndemnul",
        { ok: true },
      ),
    ],
  };
  doc.analysis.rewrite.fisa = {
    prinde: "La „Laptopul are locul lui” îl vede stând separat, în rucsacul de pe spate.",
    lege: "concret",
    pasi: [{ nou: "vede laptopul în locul lui" }, null, null],
    ramane: "laptopul stă separat",
    bun: ["„Comandă de pe site” îi arată unde să meargă"],
    intreb: {
      q: "Câți litri are?",
      rand: "Încap ___ litri.",
      dupa: "Laptopul are locul lui",
    },
    proba: "Umple-l cu sticle de un litru și numără-le.",
  };
  return doc;
};

export const photoNew = () => {
  const doc = photoDoc();
  doc.analysis.look.left1 = "un birou cu lucruri";
  doc.analysis.look.cap = [
    seen(
      "prima clipă",
      "În imagine: biroul",
      "ochiul cade pe birou",
      "rucsacul e mic",
      "marime-si-centru",
      "apropie-te",
      { x: 40, y: 60, i: 1 },
    ),
    seen(
      "apoi",
      "În imagine: rucsacul",
      "îl recunoaște târziu",
      "stă în colț",
      "o-privire",
      "pune-l în mijloc",
      { x: 80, y: 30, i: 1 },
    ),
  ];
  Object.assign(doc.analysis.rewrite, {
    poza: "Cineva iese pe ușă cu rucsacul pe umăr.",
    cutie: [20, 25, 80, 90],
    shots: [{ what: "Rucsacul deschis", how: "Pune lângă el laptopul." }],
    fisa: {
      prinde: "Ochiul cade direct pe rucsac.",
      lege: "marime-si-centru",
      pasi: [{ nou: "Apropie telefonul până umple jumătate de poză", mana: true }, null],
      ramane: "rucsacul gata de plecare",
      bun: [],
    },
  });
  return doc;
};

export const googleDoc = () => {
  const doc = adDoc(),
    A = doc.analysis;
  Object.assign(doc, {
    slug: "ad-rucsac-google-20261222",
    name: "Rucsac, Google",
    kind: "reclama-google",
    search: "rucsac laptop",
    price: { now: "119", ship: "19" },
  });
  A.look = { pics: 0, left1: "", cap: [] };
  delete A.claims;
  A.rules = [];
  const row = (t) => ({ t });
  A.rewrite = {
    set: true,
    main: {
      head: "",
      body: "Rucsac laptop, 20 de litri",
      act: "",
      set: {
        t: ["Rucsac laptop, 20 de litri", "Livrare 19 lei", "Loc separat de haine"].map(row),
        d: ["Rucsac de oraș cu loc separat pentru laptop. 119 lei.", "Comandă de pe site."].map(
          row,
        ),
      },
    },
    alts: [],
    at: A.atISO,
  };
  return doc;
};

export const clipNew = () => {
  const doc = clipDoc();
  doc.sheet.left1 = "cineva vorbește despre toamnă";
  doc.sheet.cap = [
    seen(
      "prima secundă",
      "Salut, azi vă arăt",
      "aude un salut și degetul vrea mai departe",
      "nu află nimic",
      "viteza-bucuriei",
      "începe cu frunza",
    ),
    seen(
      "apoi",
      "Pomul se pregătește",
      "își închipuie pomul",
      "e un lucru care se vede",
      "concret",
      "păstrează pomul",
      { ok: true },
    ),
  ];
  Object.assign(doc.analysis.rewrite, {
    vazut: [
      { la: "început", ce: "O frunză cade în palmă. Pe ecran: De ce cade?" },
      { la: "mijloc", ce: "Pomul întreg" },
    ],
    fisa: {
      prinde: "La „Știi de ce cade frunza?” vrea să afle.",
      lege: "gol-curiozitate",
      pasi: [{ nou: "rămâne să afle de ce" }, null],
      ramane: "pomul își taie frunza",
      bun: [],
      intreb: { q: "De câți ani urmărești pomul?", rand: "Îl văd de ___ ani.", dupa: "" },
    },
  });
  return doc;
};

export const filmNew = () => {
  const doc = filmDoc(),
    A = doc.analysis;
  A.map = {
    left1: "un lac care a dispărut",
    cap: [
      seen(
        "primele secunde",
        "Un sat întreg",
        "vede satul și se întreabă ce s-a întâmplat",
        "lacul lipsește",
        "gol-curiozitate",
        "păstrează începutul",
        { ok: true, p: 1 },
      ),
      seen(
        "mai târziu",
        "Oamenii au căutat",
        "aude o cifră și nu o simte",
        "anii nu se văd",
        "concret",
        "spune ce au găsit",
        { p: 3 },
      ),
    ],
  };
  A.open = {
    a: 1,
    b: 1,
    main: { t: "Într-o dimineață, lacul nu mai era. Bărcile stăteau pe nămol.", plus: [] },
    end: { a: 3, b: 3, main: { t: "De atunci, satul se uită în fiecare zi la fundul lacului." } },
    alts: [],
    fisa: {
      prinde: "La „lacul nu mai era” vrea să știe unde a plecat.",
      lege: "gol-curiozitate",
      pasi: [{ nou: "vede locul gol" }, null],
      ramane: "un lac care a plecat",
      bun: [],
    },
  };
  return doc;
};

// aceeași trecere, în forma pe care o scrie acum skill-ul
export const passNew = () => ({
  id: "t2",
  data: "2026-12-22T14:30:00Z",
  fel: "postare",
  nume: "Postarea cu rucsacul",
  de_unde: "sesiunea de reclame",
  inainte: "Rucsac premium de oraș",
  varianta: "Urci scările cu brațele libere.\nRucsac de oraș, 119 lei.",
  prinde: { t: "La „brațele libere” se vede pe el", lege: "concret" },
  stiut: ["„Cel mai bun de pe piață”: ți se poate cere dovada și poți lua amendă."],
  ramane: { acum: "un rucsac redus", nou: "brațele libere" },
  cap: [
    {
      la: "„Rucsac premium de oraș”",
      ce: "încearcă să și-l închipuie și nu vede nimic",
      fiindca: "„premium” nu spune din ce e",
      lege: "concret",
      nou: "vede pâinea și laptele venind în spate",
    },
    {
      la: "poza",
      ce: "vede rucsacul singur",
      fiindca: "nu e nimeni lângă el",
      lege: "produs-in-mana",
      nou: "fotografiază-l pe umărul tău",
      mana: true,
    },
    {
      la: "„de pe site”",
      ce: "știe unde să meargă",
      fiindca: "e un singur loc",
      lege: "cere-pasul",
      nou: "Păstrează îndemnul",
      bine: true,
    },
  ],
  bun: ["„de pe site” îi arată unde să meargă"],
  mai_tare: ["Câți litri are?"],
});
