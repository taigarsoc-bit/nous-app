/* ---------- fișa: același răspuns pentru orice a trecut prin Nous ---------- */
/* Întâi varianta mai puternică, gata de copiat, apoi de ce prinde, ce trebuie știut, o singură întrebare și ce face creierul.
   Se face din documentul salvat de fiecare filtru sau dintr-unul scris de altă sesiune a omului (treceri). Tot ce e în ea e
   text; HTML devine abia la capăt, trecut prin esc(). */
const hSlug = (doc) => doc.slug || doc.id || "";
const hCol = (doc) => (isAd(doc) ? "ads" : isFilm(doc) ? "films" : "clips");
const hObjs = (v) => (Array.isArray(v) ? v : []).filter(isObj);
const hA = (doc) => (isObj(doc?.analysis) ? doc.analysis : {});
/* Forma în care scriu filtrele: "t" e text, "n" e număr, [x] e o listă de x. Un document vechi sau stricat e adus la ea:
   ce nu se potrivește cade, deci mai jos nu mai trebuie întrebat la fiecare pas ce e fiecare lucru. */
const H_PIECE = {
  head: "t",
  body: "t",
  act: "t",
  score: { pass: "n", total: "n", left: [{ id: "t" }] },
  plus: [{ t: "t" }],
};
/* un pas din „ce face creierul”, cum îl scriu cele trei priviri; pasii din fișă pot avea și locuri goale (null) */
const H_STEP = {
  at: "t",
  m: "t",
  see: "t",
  what: "t",
  why: "t",
  law: "t",
  do: "t",
  x: "n",
  y: "n",
  i: "n",
  p: "n",
};
const H_FISA = {
  prinde: "t",
  lege: "t",
  ramane: "t",
  bun: ["t"],
  proba: "t",
  intreb: { q: "t", rand: "t", dupa: "t" },
  taie: { de_la: "n", pana_la: "n", de_ce: "t" },
};
const H_SHAPE = {
  ...Object.fromEntries(
    "slug id format name title kind day what head raw proof base s1"
      .split(" ")
      .map((k) => [k, "t"]),
  ),
  price: { now: "t", old: "t", min30: "t", ship: "t", end: "t" },
  confirm: {},
  script: ["t"],
  sheet: { cap: [H_STEP], left1: "t" },
  analysis: {
    atISO: "t",
    state: {},
    rules: [{ id: "t", name: "t", detail: "t", ev: "t", why: "t" }],
    advice: [{ on: "t", what: "t", why: "t", evidence: "t", original: "t", rewrite: "t" }],
    laws: [{ id: "t", how: "t" }],
    psych: { items: [{ id: "t", cum: "t" }] },
    claims: { items: [{ ce: "t", risc: "t" }] },
    facts: { items: [{ ce: "t", cum: "t", ss: "t", src: "t", url: "t", v: "t" }] },
    look: { cap: [H_STEP], left1: "t", texts: [{ t: "t" }] },
    map: { cap: [H_STEP], left1: "t" },
    open: {
      main: { t: "t", plus: [{ t: "t" }] },
      a: "n",
      b: "n",
      end: { main: { t: "t" }, a: "n", b: "n" },
      alts: [{ t: "t" }],
      fisa: H_FISA,
    },
    rewrite: {
      fisa: H_FISA,
      put: [{ k: "t", v: "t", rand: "t", dupa: "t" }],
      skip: ["t"],
      zis: [{ t: "t", q: "t" }],
      poza: "t",
      cutie: ["n"],
      shots: [{ what: "t", how: "t" }],
      strong: "t",
      main: { ...H_PIECE, set: { t: [{ t: "t" }], d: [{ t: "t" }] } },
      alts: [H_PIECE],
      gone: ["t"],
      before: { pass: "n", total: "n" },
      image: { change: ["t"], text: "t" },
      items: [{ s: "t" }],
      vazut: [{ la: "t", ce: "t" }],
      plus: [{ t: "t" }],
      changes: ["t"],
      edits: [{ op: "t", a: "n", b: "n", t: "t", w: "t" }],
    },
  },
};
function hTidy(v, shape = H_SHAPE) {
  if (shape === "t")
    return typeof v === "number" ? String(v) : typeof v === "string" ? v : undefined;
  if (shape === "n") return Number.isFinite(v) ? v : undefined;
  if (Array.isArray(shape))
    return Array.isArray(v)
      ? v.map((x) => hTidy(x, shape[0])).filter((x) => x !== undefined)
      : undefined;
  if (!isObj(v)) return undefined;
  const out = { ...v };
  for (const k of Object.keys(shape)) {
    const x = hTidy(v[k], shape[k]);
    if (x === undefined) delete out[k];
    else out[k] = x;
  }
  return out;
}
/* „Contează fiindcă omul se simte păcălit.” Numele de aplicații își păstrează litera mare. */
const H_BIG =
  /^(?:Facebook|Instagram|TikTok|YouTube|Google|Meta|Claude|Nous|WhatsApp|România|ANPC|„|\p{Lu}{2})/u;
const lowFirst = (t) =>
  H_BIG.test(t) ? String(t) : String(t).replace(/^\p{Lu}/u, (c) => c.toLowerCase());
/* de unde vine: o lege din atlas (are id) sau o regulă din filtre; f = felul dovezii, pentru „Cât de sigur e” */
const H_FEL = { ține: "studii", mic: "slab", contestat: "slab", mort: "slab" };
const hLawRef = (e) => ({ id: e.id, t: e.title, w: hLawWord(e), f: H_FEL[e.st] || "slab" });
const hCount = (n, one, many) => (n === 1 ? one : `${n} ${de(n)}${many}`);
const hJoin = (L) => (L.length < 2 ? L.join("") : `${L.slice(0, -1).join(", ")} și ${L.at(-1)}`);
/* mai e ceva de făcut la analiza asta? */
const hHalf = (doc) =>
  !!hA(doc).partial ||
  !Array.isArray(hA(doc).rules) ||
  (isAd(doc) ? failedR(doc) : isFilm(doc) ? failedF(doc) : failedParts(doc)).some(
    (k) => k !== "calib",
  );
/* ---------- ce a trecut prin altă sesiune a omului: {data, fel, nume, de_unde, opreste, nu, merge, varianta, sigur} ---------- */
const hStr = (v, n) => (typeof v === "string" || typeof v === "number" ? cut(String(v), n) : "");
/* o lege se recunoaște după id sau după titlu; altfel rămâne ce a scris sesiunea */
function hAnyLaw(v) {
  const t = hStr(v, 140);
  if (!t) return null;
  const id = t
      .replace(/^\[?lege:\s*/i, "")
      .replace(/\]$/, "")
      .trim(),
    e = atlasById.get(id) || ATLAS.find((x) => simplu(x.title) === simplu(id));
  return e ? hLawRef(e) : { t, w: "", f: "" };
}
/* ---------- pe ecran ---------- */
const hLawLink = (l) => `<a class="law" href="#lege-${esc(l.id)}">${esc(l.t)}</a>`;
function hFrom(l) {
  if (!l || (!l.t && !l.w)) return "";
  const w = l.w ? esc(l.w) : "",
    url = /^https:\/\//.test(l.url || "") ? l.url : "",
    t = l.id
      ? `Legea „${hLawLink(l)}”`
      : url
        ? `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(l.t || "Sursa")}</a>`
        : l.t
          ? l.w
            ? `Regula „${esc(l.t)}”`
            : esc(l.t)
          : "";
  return `<p class="from">${t ? `${t}${w ? `: ${w}` : ""}` : hUp(w)}.</p>`;
}
/* textul de copiat, cu locurile de completat la vedere */
const hGaps = (t) => esc(t).replace(/\[\s*de (?:completat|verificat)[^\]]*\]/gi, "<mark>$&</mark>");
/* punctul de la capăt, dacă nu e deja unul acolo */
const hDot = (t) => (/[.!?…:][”"]?$/.test(t) ? t : `${t}.`);
/* textul omului, cel analizat: din el se scrie o variantă nouă, iar cifrele care nu sunt în el sunt inventate */
const hSource = (raw) => hSaid(hTidy(raw));
const hSaid = (doc) =>
  isAd(doc)
    ? [
        doc.what,
        doc.head,
        adSource(doc).text,
        doc.proof,
        ...Object.values(isObj(doc.price) ? doc.price : {}),
      ]
        .filter(Boolean)
        .join("\n")
    : /* la un clip, prețul sau adresa pot sta doar în notele lui, care nu se rostesc */
      String(doc.raw || "") ||
      (isFilm(doc) ? "" : (Array.isArray(doc.script) ? doc.script : []).join("\n"));

/* ---------- fișa: întâi varianta mai puternică, apoi ce face creierul ---------- */
/* Ordinea e a celui care citește: ce copiază, de ce prinde, ce trebuie să știe, o singură întrebare, ce face creierul, ce a făcut
   deja bine. Ce nu are ce spune nu se arată. Fiecare parte se face din ce a salvat analiza; nimic nu se cere din nou modelului.
   Cele trei locuri în care stau clipele: la reclame A.look.cap, la clipuri doc.sheet.cap, la filme A.map.cap. */
const fCapOf = (doc) =>
  isFilm(doc)
    ? { L: hObjs(hA(doc).map?.cap), left: hA(doc).map?.left1 || "" }
    : isAd(doc)
      ? { L: hObjs(hA(doc).look?.cap), left: hA(doc).look?.left1 || "" }
      : { L: hObjs(doc.sheet?.cap), left: doc.sheet?.left1 || "" };
const fFisaOf = (doc) => (isFilm(doc) ? hA(doc).open?.fisa : hA(doc).rewrite?.fisa) || {};

/* ---------- cum se cheamă ---------- */
const F_NAME = {
  postare: "Postarea ta",
  "pagina-produs": "Pagina ta",
  "pagina-acasa": "Pagina ta",
  "poza-produs": "Poza ta",
  clip: "Clipul tău",
  film: "Filmul tău",
};
/* la „altceva” îl numește omul: „afiș cu meniul zilei” e un afiș, nu un meniu */
const F_WHAT = [
  ["afis poster", "Afișul tău"],
  ["mesaj whatsapp sms", "Mesajul tău"],
  ["mail email", "E-mailul tău"],
  ["meniu", "Meniul tău"],
  ["oferta", "Oferta ta"],
  ["invitatie", "Invitația ta"],
  ["anunt", "Anunțul tău"],
  ["discurs cuvant", "Cuvântarea ta"],
  ["pliant", "Pliantul tău"],
];
function fName(doc) {
  const fel = isAd(doc) ? doc.kind : isFilm(doc) ? "film" : "clip";
  if (F_NAME[fel]) return F_NAME[fel];
  if (/^reclama/.test(fel)) return "Reclama ta";
  const said = foldKeep(doc.what),
    hit = F_WHAT.map(([k, n]) => [
      Math.min(...k.split(" ").map((w) => (said.search(w) + 1 || 1e9) - 1)),
      n,
    ]).sort((a, b) => a[0] - b[0])[0];
  return hit[0] < 1e8 ? hit[1] : "Textul tău";
}
const fStrong = (name) => `${name}, mai puternic${/ ta$/.test(name) ? "ă" : ""}`;

/* ---------- varianta nouă, pe rânduri ---------- */
/* piesa aleasă; fără una curată, nu se arată nimic nou */
const fPieces = (doc) => {
  const R = hA(doc).rewrite;
  return isObj(R) && !R.photo ? [R.main, ...hObjs(R.alts)].filter((x) => isObj(x) && !x.no) : [];
};
/* „Altă idee” se copiază fără nicio întrebare, deci intră fără ce a găsit a doua citire în plus; null dacă nu mai rămâne întreagă */
function fClean(x, doc) {
  const now = hObjs(x.plus).reduce((y, p) => (p.t ? adWithout(y, adAgainst(doc, p)) : y), x);
  return adStands(x, now) ? now : null;
}
function fRows(doc, x, image) {
  const page = R_PAGES.includes(doc.kind);
  return [
    image && { t: image, poza: true },
    x.head && { t: x.head, big: true },
    ...String(x.body || "")
      .split(/\n+/)
      .filter((t) => t.trim())
      .map((t, i) => ({ t: t.trim(), ...(i || x.head ? {} : { big: true }) })),
    x.act && { t: x.act, pas: true, ...(page ? { buton: true } : {}) },
  ].filter(Boolean);
}
/* Livrarea, cu suma ei: „livrarea 19 lei”, „19 lei livrarea”. „Cana e 19 lei, o livrăm oriunde” nu spune cât costă livrarea. */
const fLivrare = (gap) =>
    new RegExp(
      `\\b(?:livrar|transport|curier|livram (?:cu|la|pentru) )${gap}(\\d[\\d.,]*) ?(?:de )?(?:lei|leu|ron|euro?|€)(?![a-z])|(\\d[\\d.,]*) ?(?:de )?(?:lei|leu|ron|euro?|€) (?:e |costa |pentru )?(?:livrar|transport|curier)[a-z]*\\b(?! (?:e |este |costa )?(?:gratu|inclus|\\d))`,
      "g",
    ),
  F_LIVRARE = fLivrare("[^.!?;,\\n\\d]{0,25}"),
  /* „Livrarea prin curier, în toată țara, 19 lei”: când se caută chiar suma ei, poate sta și după virgule */
  F_LIVRARE_LARG = fLivrare(
    "(?:[^.!?;,\\n\\d]{0,25}|[^.!?;\\n\\d]{0,60}, ?(?:(?:doar|costa|e|la|cu|inca|plus|de la|pana la) )?)",
  ),
  F_LIVRARE_ZERO =
    /\b(?:(?:livrar|transport|curier)[^.!?;,\n\d]{0,20}\b(?:gratu|gratis|inclus)|gratuit[a-z]* (?:livrar|transport|curier))[a-z]*(?![^.!?\n]{0,25}\b(?:peste|de la|minim|daca|pentru comenz))/;
/* sumele dintr-un rând, fără cea a livrării */
const fSums = (t) => moneyIn(foldKeep(t).replace(F_LIVRARE, " "));
/* O variantă scrisă din nou știe deja prețul, livrarea și termenul date de om: ce spune ea nu se mai pune o dată. */
function fHas(rows, p) {
  const L = rows.filter((r) => !r.poza).flatMap((r) => adSents(r.t)),
    sums = moneyIn(p.rand);
  if (p.k === "ship")
    return L.some((t) =>
      sums.length
        ? [...foldKeep(t).matchAll(F_LIVRARE_LARG)].some((m) => moneyNum(m[1] || m[2]) === sums[0])
        : F_LIVRARE_ZERO.test(foldKeep(t)),
    );
  /* „119 lei. Husa costă 199 lei.” nu spune că prețul era 199 */
  if (["now", "old"].includes(p.k))
    return sums.length > 0 && L.some((t) => sums.every((v) => fSums(t).includes(v)));
  if (p.k === "nume") return adKnows(adStems(L.join("\n")), adStems(p.rand)[0] || "");
  return p.k === "end" && !!p.v && flatR(L.join("\n")).includes(flatR(p.v));
}
/* cum se cheamă ce vinde, dacă încape într-un rând și e scris și de el: „rucsac de oraș, pentru birou” → „Rucsac de oraș” */
function fItemName(doc) {
  const t = String(doc.what || "")
      .split(/[,;:(]|\s(?:cu|pentru|la)\s/)[0]
      .trim(),
    his = adStems([doc.head, adSource(doc).text].join("\n")),
    L = adStems(t);
  return L.length && words(t).length < 5 && !fMany(doc) && L.every((w) => adKnows(his, w))
    ? hUp(t)
    : "";
}
/* „De la 80 lei”, „300 euro pe lună”, „3 la 50 lei”, „Avans 500 lei”, „Livrare gratuită la două bucăți” spun altceva decât suma
   singură: atunci se întoarce chiar vorba lui. "" = la el e doar suma; null = e prea lungă ca să stea pe un rând. ship: livrarea
   se ia până la capătul propoziției, cu tot cu condiția ei. */
const F_LIMITA =
  /\b(?:de la|pana (?:la|in)|peste|sub|minim|maxim|incepand|pentru|daca|doar|numai|(?:la|in|din) [a-z]+|pe [a-z]+)\b|\/ ?[a-z]|\d|\+/;
function fHisRow(doc, v, ship) {
  const own = adSents([doc.head, adSource(doc).text].join("\n")),
    names = [
      ...adStems(doc.what || ""),
      ...["preț", "costă", "acum", "doar", "numai"].map(radacina),
    ],
    parts = own.flatMap((s) => {
      const at = [
          0,
          ...[...s.matchAll(/[,;]\s+|\s[–—-]\s|:\s+/g)].map((m) => m.index + m[0].length),
        ],
        bits = at.map((from, i) => s.slice(from, ship ? undefined : at[i + 1]));
      return bits.filter((t, i) =>
        ship
          ? /\b(?:livr|transport|curier)/.test(foldKeep(s.slice(at[i], at[i + 1])))
          : moneyIn(t).includes(v),
      );
    }),
    /* fără sumă și fără numele a ceea ce vinde, nu mai rămâne nimic? */
    bare = (t) => {
      const f = foldKeep(t)
        .replace(ship ? /\b(?:livr|transport|curier|gratu|inclus|costa)[a-z]*/g : "", " ")
        .replace(/\d[\d.,]*\s*(?:de )?(?:lei|leu|ron|euro?|€)(?![a-z])/, " # ");
      return !F_LIMITA.test(f) && adStems(f).every((w) => adKnows(names, w));
    };
  if (!parts.length || parts.some(bare)) return "";
  const t = parts[0].replace(/[\s.!,;–—-]+$/, "");
  return words(t).length > (ship ? 16 : 10) ? null : `${hUp(t)}.`;
}
/* telefoanele, linkurile și adresele dintr-un text */
const fReach = (t) =>
  new Set(
    [
      ...foldKeep(t).matchAll(
        /(?<!\d)0\d{2,3}[ .-]?\d{3}[ .-]?\d{3}(?!\d)|[a-z0-9-]+\.(?:ro|com|eu|net|md)\b|[\w.+-]+@[\w-]+|\b(?:strada|str\.|bulevardul|bd\.|aleea|piata) [a-z .]+\d+/g,
      ),
    ].map((m) => m[0].replace(/[ .-](?=\d)/g, "")),
  );
/* Ce știe documentul și a plecat odată cu o propoziție scoasă se pune la loc, pe rândul lui: numele, prețul, cel dinainte,
   livrarea, termenul și cum te găsește. no: vorba la care a spus „nu”; aceea nu se întoarce. */
function fLost(doc, was, now, no = null) {
  if (was === now) return [];
  const P = isObj(doc.price) ? doc.price : {},
    own = foldKeep([doc.head, adSource(doc).text].join("\n")),
    sums = [...new Set(fSums(own))],
    [ship] = [...own.matchAll(F_LIVRARE)].map((m) => m[1] || m[2]),
    price = P.now || (sums.length === 1 ? sums[0] : ""),
    name = fItemName(doc),
    euro = !/\b(?:lei|leu|ron)\b/.test(own) && /€|\beuro?\b/.test(own),
    put = hObjs(hA(doc).rewrite?.put).map((p) => p.k),
    rows = (x) => [{ t: [x.head, x.body, x.act].filter(Boolean).join("\n") }],
    lost = Object.entries({
      old: moneyNum(P.old) > (moneyNum(price) ?? Infinity) ? P.old : "",
      now: price,
      ship: P.ship || ship || (F_LIVRARE_ZERO.test(own) ? "0" : ""),
      end: P.end,
      nume: name,
    })
      .filter(([k, v]) => txtOf(String(v ?? "")) && !put.includes(k))
      .map(([k, v]) => {
        const his = k === "now" || k === "ship" ? fHisRow(doc, moneyNum(v), k === "ship") : "",
          rand = k === "nume" ? `${name}.` : fAnswer(doc, k, v).rand;
        return {
          k,
          v: String(v),
          rand: his || (his === null ? "" : euro ? rand?.replace(/(?:de )?lei/g, "euro") : rand),
        };
      })
      .filter(
        (p) =>
          p.rand &&
          fHas(rows(was), p) &&
          !fHas(rows(now), p) &&
          !(no && adTelling([p.rand], no.t).size),
      );
  /* propoziția lui cu telefonul, adresa sau linkul, dacă a plecat singurul loc unde scria */
  const reach = (x) => fReach([x.head, x.body, x.act].filter(Boolean).join("\n")),
    gone = [...reach(was)].filter((t) => !reach(now).has(t)),
    call = gone.length && adSents(adText(doc)).find((s) => gone.some((t) => fReach(s).has(t)));
  if (call && words(call).length < 17 && !(no && adVows([call], no.t).size))
    lost.push({ k: "loc", v: gone[0], rand: call });
  /* rândul cu prețul dinainte îl spune și pe cel de acum */
  return lost.filter((p) => p.k !== "now" || !lost.some((x) => x.k === "old"));
}
/* Ce a răspuns omul intră singur în text: prețul în locul celui vechi sau înaintea pasului, faptul măsurat după rândul lui.
   Niciodată înaintea primului rând sau după cerere. */
function fPut(rows, puts) {
  const L = [...rows],
    at = (t) => L.findIndex((r) => flatR(r.t).trim() === flatR(t).trim());
  for (const p of hObjs(puts).filter((x) => x.rand && !fHas(rows, x))) {
    const row = { t: p.rand, nou: true },
      priced = (r) => !r.poza && fSums(r.t).length > 0,
      lei = L.findIndex(priced),
      step = L.findIndex((r) => r.pas),
      end = step < 0 ? L.length : step,
      after = p.dupa ? at(p.dupa) : -1,
      add = (i) => L.splice(Math.min(Math.max(i, L.findIndex((r) => r.big) + 1), end), 0, row);
    if (p.k === "nume") add(0);
    else if (["now", "old"].includes(p.k) && lei >= 0 && L[lei].nou) L[lei] = row;
    else if (["now", "old"].includes(p.k) && lei >= 0) add(lei);
    else if (["now", "old"].includes(p.k)) {
      /* „119 lei.” chiar sub „Facem și livrare.” s-ar citi ca prețul livrării */
      const liv = L.findIndex((r) => !r.poza && /livr|transport|curier/.test(foldKeep(r.t)));
      add(liv < 0 ? end : liv);
    } else if (["ship", "zile"].includes(p.k) && lei >= 0) add(L.findLastIndex(priced) + 1);
    else add(after >= 0 ? after + 1 : p.k === "fapt" && lei >= 0 ? lei : end);
  }
  return L;
}
/* La un produs vândut pe internet, cele 14 zile sunt în lege, deci rândul e adevărat și fără să-l scrie omul. Nu la ce se strică,
   la ce se face pe comandă și la ce se poartă pe piele: acolo legea are excepții. */
const F_FARA_RETUR =
  /\b(?:personaliz|la comanda|aliment|mancar|bautur|cosmetic|parfum|lenjerie|bilet|cadou digital)/;
function fBack(doc, rows) {
  const owed =
    doc.kind === "pagina-produs" &&
    adFailed(hA(doc)).some((r) => r.id === "r36" && /retur/.test(foldKeep(r.detail))) &&
    /\bcos\b/.test(foldKeep(adText(doc))) &&
    !F_FARA_RETUR.test(foldKeep(`${doc.what} ${doc.head || adSents(adText(doc))[0] || ""}`));
  if (!owed) return rows;
  const i = rows.findIndex((r) => r.buton),
    row = { t: "Retur în 14 zile de la primire, dacă te răzgândești.", nou: true };
  return i < 0 ? [...rows, row] : [...rows.slice(0, i), row, ...rows.slice(i)];
}
/* Varianta de sus, cu tot ce a răspuns omul în ea, ca bucată întreagă: la „Vezi tot” se vede, se numără și se copiază la fel ca
   pe fișă. Celelalte idei rămân cum sunt. */
function adFilled(raw) {
  const doc = hTidy(raw),
    R = hA(doc).rewrite,
    x = isObj(R) && isObj(R.main) && !R.main.no ? R.main : null;
  if (!x) return raw.analysis?.rewrite?.main;
  if (x.set) {
    const set = fSet(R),
      full = { ...x, set, body: gText(set) };
    return hObjs(R.put).length ? { ...full, score: adScore(doc, full) } : x;
  }
  const own = fRows(doc, x),
    rows = fPut(fBack(doc, own), R.put);
  if (!rows.some((r) => r.nou)) return x;
  /* rândul gol dintre primul ecran al unei pagini și rest rămâne la locul lui */
  const gaps = new Set(
      String(x.body || "")
        .split(/\n\s*\n/)
        .slice(1)
        .map((t) => t.trim().split("\n")[0].trim()),
    ),
    body = rows
      .filter((r) => !r.pas && !(x.head && r === own[0]))
      .map((r) => `${!r.nou && gaps.has(r.t) ? "\n\n" : "\n"}${r.t}`)
      .join("")
      .trim(),
    full = { ...x, body };
  return { ...full, score: adScore(doc, full) };
}
/* faptul spus de om intră și el în setul de la Google: scurt, ca titlu; lung, ca descriere. La urmă, ca rândurile fixate să
   rămână la numărul lor. */
function fSet(R) {
  const more = hObjs(R.put)
      .filter((p) => p.rand)
      .map((p) => p.rand.replace(/[.]$/, "")),
    { t = [], d = [] } = R.main.set,
    rows = (L, has) =>
      L.filter((x) => !has.some((y) => y.t === x)).map((x) => ({ t: x, n: gLen(x), pus: true }));
  return {
    ...R.main.set,
    t: [
      ...t,
      ...rows(
        more.filter((x) => gLen(x) <= G_MAX.t),
        t,
      ),
    ],
    d: [
      ...d,
      ...rows(
        more.filter((x) => gLen(x) > G_MAX.t && gLen(x) < G_MAX.d).map((x) => `${x}.`),
        d,
      ),
    ],
  };
}
const fText = (rows) =>
  rows
    .filter((r) => !r.poza)
    .map((r) => r.t)
    .join("\n");
/* Trei titluri care se văd bine împreună: unul cu vorbele căutate, apoi altele, fără aceeași cifră spusă de două ori. */
function fTop(T, asked) {
  const w = asked.map((t) => flatR(t).trim()).filter(Boolean),
    nums = (t) => t.match(/\d[\d.,]*/g) || [],
    out = [];
  const near =
    T.find((t) => w.some((q) => q.split(" ").every((x) => flatR(t).includes(x)))) || T[0];
  for (const t of [near, ...T])
    if (
      t &&
      !out.includes(t) &&
      !out.some(
        (o) =>
          nums(o).some((n) => nums(t).includes(n)) || comune(radacini(o), radacini(t)).length > 1,
      )
    )
      out.push(t);
  return [...out, ...T.filter((t) => !out.includes(t))];
}
/* două descrieri care se văd bine una după alta: a doua repetă cel mai puțin din prima și aduce cele mai multe cifre noi */
function fTwo(D, n = 0) {
  const nums = (t) => t.match(/\d[\d.,]*/g) || [],
    a = D[n % D.length],
    cost = (x) =>
      comune(radacini(a), radacini(x)).length - nums(x).filter((v) => !nums(a).includes(v)).length;
  return [a, D.filter((x) => x !== a).sort((x, y) => cost(x) - cost(y))[0]].filter(Boolean);
}
function fNew(doc) {
  const A = hA(doc),
    R = A.rewrite,
    name = fName(doc);
  if (isFilm(doc)) {
    /* deschiderea și finalul; ce rămâne lângă ele din vorbele autorului se copiază odată cu ele */
    const [O, E] = [A.open, A.open?.end].map((p) => (p?.main?.t && p.a >= 1 ? p : null));
    if (!O && !E) {
      /* fără un început nou rămân schimbările din text: filmul întreg se poate copia și așa */
      const n = editsOf(doc).length;
      return n
        ? {
            titlu: "Filmul tău, îmbunătățit",
            own: false,
            film: { incep: "", dupa: "", final: "", inainte: "", revine: null, locuri: n },
            copie: "",
            tot: filmPlain(doc),
          }
        : null;
    }
    const F = fx(doc),
      fresh = (p) => !!p && !p.main.same,
      own = !fresh(O) && !fresh(E),
      near = (p) =>
        fresh(p)
          ? keepF(F, p)
              .map((k) => F.sents[k - 1])
              .join(" ")
          : "",
      echo = fresh(O) ? echoF(F, O) : null,
      incep = own ? (O || E).main.t : fresh(O) ? O.main.t : "",
      final = !own && fresh(E) ? E.main.t : "";
    return {
      titlu: own
        ? `${O ? "Începutul" : "Finalul"} tău e deja tare`
        : incep
          ? "Primele 30 de secunde, mai puternice"
          : "Ultimele cuvinte, mai puternice",
      own,
      film: {
        incep,
        dupa: incep ? near(O) : "",
        final,
        inainte: final ? near(E) : "",
        revine: echo ? { la: mmss(F.clock.at(echo.a)), t: echo.t } : null,
      },
      copie: incep
        ? [incep, near(O)].filter(Boolean).join(" ")
        : [near(E), final].filter(Boolean).join(" "),
      tot: filmPlain(doc),
    };
  }
  if (!isObj(R)) return null;
  if (R.photo)
    return {
      titlu: fStrong(name),
      poza: {
        cum: R.poza || "",
        schimba: (R.image?.change || []).slice(0, 3),
        stau: hObjs(R.shots)
          .filter((x) => x.what)
          .slice(0, 2),
        cutie: R.cutie?.length === 4 ? R.cutie : null,
      },
      copie: [R.poza, ...(R.image?.change || [])].filter(Boolean).join("\n"),
    };
  if (!isAd(doc)) {
    const L = clipCadre(R);
    return L.length
      ? {
          titlu: R.omul?.win === "autor" ? "Al tău e deja tare" : fStrong(name),
          own: R.omul?.win === "autor",
          /* ultimul pas poate să nu fi venit: atunci textul lui a rămas cum era */
          umblat:
            !R.due &&
            (hObjs(R.items).some((x) => x.schimbat) ||
              (doc.script || []).some(
                (_, i) =>
                  !hObjs(R.items).some((x) => Array.isArray(x.din) && x.din.includes(i + 1)),
              )),
          cadre: L,
          /* cine vorbește, într-un dialog */
          by: [
            ...new Set(
              hObjs(R.items)
                .map((x) => txtOf(x.by))
                .filter(Boolean),
            ),
          ],
          copie: L.map((x) =>
            [x.vezi && `[${x.vezi}${x.ecran ? `; pe ecran: ${x.ecran}` : ""}]`, x.s]
              .filter(Boolean)
              .join("\n"),
          ).join("\n\n"),
        }
      : null;
  }
  if (R.set) {
    /* ce a spus omul se vede primul */
    const set = R.main?.set ? fSet(R) : {},
      [T, D] = [set.t, set.d].map((L) =>
        [...hObjs(L).filter((x) => x.pus), ...hObjs(L).filter((x) => !x.pus)]
          .map((x) => x.t)
          .filter(Boolean),
      );
    return T.length
      ? {
          titlu: `${name}, cum o vede cine caută`,
          necitit: !!R.unread,
          google: { t: T, d: D, sus: fTop(T, gSearch(doc.search)) },
          copie: `Titluri:\n${T.join("\n")}\n\nDescrieri:\n${D.join("\n")}`,
        }
      : null;
  }
  const P = fPieces(doc);
  if (!P.length) return null;
  /* cât varianta finală n-a venit sau dacă a ieșit alt text, cea de sus nu e a lui, deci nu se spune că e */
  const own = adOwnKept(doc),
    image = (R_IMG.includes(doc.kind) || doc.pics) && R.image?.text,
    /* ce a răspuns omul intră în fiecare idee: el citește și copiază ce are pe ecran */
    all = P.map((was, i) => {
      const x = i ? fClean(was, doc) : was;
      if (!x) return null;
      const rows = fPut(fBack(doc, fRows(doc, x, i ? null : image)), [
        ...hObjs(R.put),
        ...fLost(doc, was, x),
      ]);
      return { rows, copie: fText(rows) };
    }).filter(Boolean);
  return {
    titlu: own ? "A ta e deja tare" : fStrong(name),
    own,
    umblat: Array.isArray(R.changed) && R.changed.length > 0,
    necitit: !!R.unread,
    ...all[0],
    alte: all.slice(1),
  };
}

/* ---------- de știut: ce poate aduce o amendă, cu vorbele lui, într-un rând ---------- */
/* Doar reguli picate și promisiuni citite de analiză; nimic nu se scrie din cap. Sănătatea stă singură, prima. */
/* La „altceva”, legea reclamelor îl privește doar pe cine vinde din meserie: nu un vecin, nu un anunț pentru mașina lui, nu un
   toast. */
const F_NEGOT =
  /\b(?:client[a-z]*|magazin[a-z]*|firm[ae][a-z]*|ofert[a-z]*|produs[a-z]*|servici[a-z]*|cumparator[a-z]*|meniu[a-z]*|bistro[a-z]*|restaurant[a-z]*|salon[a-z]*|cabinet[a-z]*)\b/;
const fTrade = (doc) =>
  !isAny(doc.kind) ||
  (!isSale(doc) && (F_NEGOT.test(foldKeep(doc.what)) || A_SALE.test(foldKeep(adText(doc)))));
/* fără ghilimele și fără punct la capăt: le pune fraza în care intră */
const fBare = (t) => String(t || "").replace(/^[„"«\s]+|[.”"»\s]+$/g, "");
/* O analiză făcută cât oferta mai ținea, deschisă după: varianta nouă o spune încă. Ziua în care s-a terminat sau "". */
const fLate = (doc) => {
  const x = hA(doc).rewrite?.main;
  return isObj(x) && !x.set && !isAny(doc.kind)
    ? adOver(adWholePiece(x).split("\n"), "", true)
    : "";
};
const F_LEGAL = { r20: 1, r21: 1, r22: 1, r23: 1, r27: 1, r29: 1 };
function fKnow(doc) {
  const A = hA(doc);
  if (!isAd(doc)) {
    const film = isFilm(doc),
      like = !film && hObjs(A.rules).find((r) => r.id === "g10" && !r.ok),
      now = flatR(
        film
          ? A.open?.main?.t
          : hObjs(A.rewrite?.items)
              .map((x) => x.s)
              .join(" "),
      ),
      plus = hObjs(film ? A.open?.main?.plus : A.rewrite?.plus).filter(
        (x) => x.t && now.includes(flatR(x.t).trim()),
      ),
      many = plus.length > 1,
      added = hJoin(plus.map((x) => `„${x.t.replace(/[.\s]+$/, "")}”`)),
      /* ce i s-a părut nelămurit celui de-al doilea cititor, în bucata care se copiază */
      doubt = (main, where) =>
        main?.t && !main.same && typeof main.q === "string" && main.q.trim()
          ? [`De verificat în ${where}: ${hDot(lowFirst(main.q.trim()))}`]
          : [];
    return [
      ...(plus.length
        ? [
            `${added}: ${many ? "astea nu le-ai spus" : "asta n-ai spus-o"} tu. ${film ? `Dacă nu e așa, ${many ? "scoate-le" : "scoate-o"}.` : `Fă să fie așa la filmare sau scoate ${many ? "vorbele" : "vorba"}.`}`,
          ]
        : []),
      ...(film
        ? [...doubt(A.open?.main, "începutul nou"), ...doubt(A.open?.end?.main, "ultimele cuvinte")]
        : []),
      ...(!film && clipOwed(A.rewrite).includes("citire")
        ? ["N-am apucat să caut ce am pus în plus față de tine. Citește-l tu întâi."]
        : []),
      ...(!film && doc.scriptFrom === "vidIQ"
        ? [
            "Vorbele le-am scos din descrierea clipului, deci poate lipsește sau e greșit vreunul. Uită-te dacă sunt ale tale.",
          ]
        : []),
      /* un film rămâne ani de zile; aici intră doar ce contrazice o sursă cu link, iar linkul e la „Vezi tot” */
      ...(film ? factBad(A) : [])
        .slice(0, 2)
        .map(
          (x) =>
            `„${fBare(x.ce)}”: ${fBare(x.src) || "o sursă de pe internet"} spune altfel${x.ss ? `: ${fBare(x.ss)}` : ""}. Uită-te înainte să filmezi; linkul e la „Vezi tot”.`,
        ),
      ...(like && clipMeta(doc)
        ? [
            "Dacă îl pui pe Facebook sau Instagram: clipurile care cer like sau comentariu sunt arătate mai rar.",
          ]
        : []),
    ];
  }
  const late = fLate(doc);
  const failed = adFailed(A).filter((r) => adHere(doc, r.id)),
    quotes = (t) => [...String(t).matchAll(/„([^„”]+)”/g)].map((m) => m[1].replace(/[.!\s]+$/, "")),
    wait = new Map(adAwait({ doc, chk: { res: adRules(doc) } }).map((h) => [h.id, h.t])),
    health = failed.filter((r) => r.id === "r28").flatMap((r) => quotes(r.detail)),
    risky = adUnproven(doc)
      .filter((c) => c.risc === "mare" && adRisky(c))
      .map((c) => adDot(c.ce).replace(/[.!\s]+$/, "")),
    ill = (t) => rFind(adFlat(t), R_HEALTH).length > 0,
    trade = fTrade(doc),
    /* o laudă rămasă în varianta nouă se spune cu atât mai mult: pe aceea o copiază */
    noua = fNew(doc),
    now = noua?.copie || "",
    /* „−40%” nu e în „arde 40 de ore”; ce așteaptă răspunsul lui n-a intrat oricum */
    held = new Set(wait.values()),
    /* o promisiune e în varianta nouă doar dacă e toată, cu cifrele ei */
    kept = (t) => !held.has(t) && adTold(now, t),
    pics = adOnPhotos(doc),
    said = [];
  for (const t of [
    ...failed
      .filter((r) => F_LEGAL[r.id])
      .flatMap((r) => (wait.get(r.id) ? [wait.get(r.id)] : r.id === "r27" ? quotes(r.detail) : [])),
    ...risky,
  ].map((x) => cut(x.replace(/[.!\s]+$/, ""), 60)))
    if (
      trade &&
      !ill(t) &&
      /* o frază fără nicio laudă, rămasă în varianta nouă, e un fapt al lui, citat greșit de cine a judecat */
      (!kept(t) || adLoud(t) || risky.some((r) => r.startsWith(t.replace(/…$/, "")))) &&
      ![...said, ...health].some((x) => flatR(x).includes(flatR(t)) || flatR(t).includes(flatR(x)))
    )
      said.push(t);
  const q = (L) => hJoin(L.map((t) => `„${t}”`)),
    out = late
      ? [
          `Oferta din text s-a terminat pe ${late}. Nu o mai pune așa: trimite-mi textul din nou, cu prețul de acum.`,
        ]
      : [];
  if (health.length)
    out.push(
      `${q(health.slice(0, 2))}: ${trade ? "legea nu te lasă să scrii asta despre ce vinzi. Poți lua amendă, iar un om bolnav ar putea amâna medicul." : "un om bolnav ar putea să creadă și să amâne medicul."}`,
    );
  /* ce a rămas pe dinafară se spune ca scos; ce a scăpat și în varianta nouă, ca de scos */
  const top = said.slice(0, 4),
    still = noua ? top.filter(kept) : [],
    seen = noua ? top.filter((t) => !still.includes(t) && adTold(pics, t)) : [],
    gone = top.filter((t) => ![...still, ...seen].includes(t));
  if (gone.length)
    out.push(
      noua
        ? `Am lăsat pe dinafară ${q(gone)}, fiindcă ți se poate cere dovada și poți lua amendă.${doc.kind === "altceva" || R_PAGES.includes(doc.kind) ? "" : " Dacă varianta veche e deja pusă, schimb-o și acolo."}`
        : `${q(gone)}: ți se poate cere dovada și poți lua amendă.`,
    );
  if (still.length)
    out.push(
      `${q(still)} ${still.length === 1 ? "e" : "sunt"} și în varianta nouă: ți se poate cere dovada și poți lua amendă. Fără dovadă, scoate ${still.length === 1 ? "propoziția" : "propozițiile"}.`,
    );
  if (seen.length)
    out.push(
      `${q(seen)} ${seen.length === 1 ? "a rămas" : "au rămas"} pe poză: ți se poate cere dovada și poți lua amendă. Fără dovadă, schimbă și poza.`,
    );
  const owes = (w) =>
    R_PAGES.includes(doc.kind) &&
    adFailed(A).some((r) => ["r19", "r36"].includes(r.id) && foldKeep(r.detail).includes(w));
  if (owes("livrar") && !String(doc.price?.ship ?? "").trim())
    out.push(
      `Lângă preț, legea cere și cât costă livrarea, și că omul are 14 zile să se răzgândească. ${owes("retur") ? "Zilele le-am pus eu; livrarea o știi doar tu." : "Livrarea o știi doar tu."}`,
    );
  return out;
}

/* Cât nu e nicio variantă nouă (fără Claude, sau analiza s-a oprit înainte de ea), omul primește ce se poate număra: ce schimbă
   și de ce. Amenda e spusă deja la „De știut”, deci la regulile de lege rămâne doar ce are de făcut; sănătatea stă toată acolo. */
function fCount(doc) {
  const A = hA(doc),
    bad = isAd(doc)
      ? adFailed(A).filter((r) => r.id !== "r28" && adHere(doc, r.id))
      : hObjs(A.rules).filter((r) => !r.ok && !r.na);
  return bad
    .map((r) => [
      isAd(doc) ? rMeta(r.id, doc.kind) : (isFilm(doc) ? Y_META : G_META)[r.id],
      isAd(doc) && F_LEGAL[r.id] && fTrade(doc),
    ])
    .filter(([m]) => m?.fix && m.why)
    .slice(0, 4)
    .map(([m, law]) => (law ? m.fix : `${m.fix} ${m.why}`));
}

/* ---------- o singură întrebare odată ---------- */
/* Întâi ce schimbă banii și încrederea, apoi faptul cerut de cine a explicat varianta. „Nu știu” trece la următoarea. */
const F_INTREB = {
  now: { q: "Cât costă acum?", u: "lei" },
  old: { q: "Cât costa înainte? Pune cel mai mic preț din ultimele 30 de zile.", u: "lei" },
  end: { q: "Până când ține? Ziua și ora.", ex: "marți, ora 20" },
  ship: { q: "Cât costă livrarea?", u: "lei", spun: "Scrie 0, dacă e gratuită." },
  zile: { q: "În câte zile ajunge?", u: "zile", ex: "2–3" },
  stoc: { q: "Câte bucăți mai ai azi?", u: "bucăți" },
};
/* Rândul în care intră răspunsul e scris de model. Omul confirmă doar ce îl întreabă: „Garanție ___ luni” merge la „Câte luni
   garanție dai?”, dar o laudă („cea mai bună, testată în laborator: ___ grame”) nu intră în text odată cu cifra lui. */
const F_LAUDA =
  /\b(?:cel(?:e|or)?|cea|cei) mai (?!mic|mar[ei]|scurt|lung|us(?:or|oar)|gre[ual]|inalt|scund|gros|groas|subtir|lat|ingust|adanc|vech|no[uia]|tanar|tiner|batran|cald|rece|departat|apropiat)/;
/* Rândul, dacă tot ce spune el pe lângă răspuns e în întrebare, la autor sau în variantă ori nu promite nimic; altfel "", iar
   întrebarea nu se mai pune. Nu se taie: „Verificată de medici: ___ grame” n-are ce căuta în text, dar nici „: ___ grame”. */
function fRand(doc, f) {
  /* „dacă schimbi apa” e o limită, nu o promisiune; „dacă nu, banii înapoi”, da */
  const row = f.rand.replace(/___\s*(?:de\s+)?(?:\p{L}+)?|,?\s*dacă\s(?!nu\b)[^.!?,]*/giu, " "),
    said = adStems([f.q, adAllText(hA(doc).rewrite?.main || {})].join("\n")),
    /* „mâner din piele” nu face și buzunarele din piele: vorba lui se ia doar lângă lucrul din rând */
    things = adStems(f.rand).filter((w) => !F_SIMPLE.includes(w)),
    his = adSays(doc)
      .map((x) => adStems(x.t))
      .filter((L) => things.length < 2 || things.filter((w) => adKnows(L, w)).length > 1),
    known = [...said, ...his.flat()];
  return f.rand.split("___").length === 2 &&
    !/\d/.test(f.rand) &&
    !F_LAUDA.test(foldKeep(row)) &&
    (!R_NU.test(flatR(row)) || R_NU.test(flatR(f.q))) &&
    adStems(row).every((w) => F_SIMPLE.includes(w) || adKnows(known, w))
    ? f.rand
    : "";
}
/* Lucrul la care e prețul: „−20% la ecler” → „ecler”. Se ia doar un cuvânt care e și în ce vinde omul: „−10% la casă” nu e. */
const F_LA =
  /(?:\d ?%|\breducer[ei][a-z]*|\bofert[ae][a-z]*|\bpromoti[ea][a-z]*)(?: (?:reducere|discount))? la ([a-z][a-z-]*)/g;
function fItem(doc) {
  const own = [doc.head, adText(doc)].join("\n"),
    sold = radacini([doc.what, doc.name].join(" "));
  for (const m of foldKeep(own).matchAll(F_LA)) {
    const at = m.index + m[0].length - m[1].length,
      t = own.slice(at, at + m[1].length);
    if (m[1].length > 2 && radacini(t).some((x) => sold.some((y) => potrivesc(x, y)))) return t;
  }
  return "";
}
/* „prăjituri, torturi și eclere”: un preț singur n-ar spune al cui e; „rucsac cu husă și buzunar” e un singur lucru */
function fMany(doc) {
  const what = ` ${foldKeep(doc.what).replace(/\s*,?\s*\bpentru\b.*$/, "")}`,
    and = what.search(/ si (?!(?:cu|de|din|la|in|pe|fara)\b)/),
    has = what.indexOf(" cu ");
  return (
    (and > 0 && (has < 0 || and < has)) || /\b(?:multe alte|diverse|tot felul|sortiment)/.test(what)
  );
}
function fAsk(doc) {
  const R = hA(doc).rewrite;
  if (!isAd(doc) || !isObj(R) || R.photo || (!fPieces(doc).length && !R.set)) return null;
  const P = isObj(doc.price) ? doc.price : {},
    done = new Set([...(R.skip || []), ...hObjs(R.put).map((p) => p.k)]),
    wait = adAwait({ doc, chk: { res: adRules(doc) } }),
    held = new Set(wait.map((h) => h.id)),
    /* oferta s-a terminat, deci prețul din text nu mai e cel de acum */
    over = wait.some((h) => h.over),
    own = [doc.head, adText(doc)].join("\n"),
    lei = String(P.now ?? "").trim() || moneyIn(own).length > 0,
    sells = !isAny(doc.kind) && !isSearch(doc.kind),
    owes = adFailed(hA(doc)).some(
      (r) => ["r19", "r36"].includes(r.id) && /livrar/.test(foldKeep(r.detail)),
    ),
    ship = String(P.ship ?? "").trim(),
    L = [
      sells && (over ? !fLate(doc) : !lei) && (!fMany(doc) || fItem(doc)) && "now",
      held.has("r20") && lei && !isSearch(doc.kind) && "old",
      held.has("r22") && !over && "end",
      sells && owes && !ship && "ship",
      R_PAGES.includes(doc.kind) &&
        adFailed(hA(doc)).some(
          (r) => r.id === "r36" && /cate zile|livrar/.test(foldKeep(r.detail)),
        ) &&
        "zile",
      held.has("r23") && "stoc",
    ].filter((k) => k && !done.has(k));
  if (L.length) {
    const k = L[0],
      item = ["now", "old"].includes(k) ? fItem(doc) : "";
    return { k, ...F_INTREB[k], ...(item && { q: F_INTREB[k].q.replace("?", ` (${item})?`) }) };
  }
  /* ce spune varianta și n-a scris nicăieri: „da” o lasă, „nu” o scoate */
  const p = hObjs(R.main?.plus).find((x) => x.q);
  if (p) return { k: "plus", q: p.q, t: String(p.t).replace(/\s+\/\s+/g, " "), da: true };
  const f = fFisaOf(doc).intreb,
    no = adDenied(R),
    rand = f?.q && f.rand && !done.has("fapt") ? fRand(doc, f) : "";
  return rand &&
    /* omul a spus că așa ceva nu are: nu se mai întreabă câte încap în el */
    !(no.length && [f.q, rand].some(adEchoes(doc, no)))
    ? { k: "fapt", q: f.q, rand, dupa: f.dupa, cum: fFisaOf(doc).proba || "" }
    : null;
}
/* unitățile, pe feluri: „20 kg” ia locul gramelor, dar nu pe al centimetrilor. Întâi cum se spune la una, apoi la mai multe. */
const F_UNITATI = [
  "gram grame g gr|kilogram kilograme kg kile kil|tonă tone t",
  "mililitru mililitri ml|litru litri l",
  "milimetru milimetri mm|centimetru centimetri cm|metru metri m|kilometru kilometri km|inch inch inci țoli",
  "secundă secunde s sec|minut minute min|oră ore h|zi zile|săptămână săptămâni|lună luni|an ani",
  "metru~pătrat metri~pătrați mp m² m2",
  "watt wați w",
  "grad grade °c ° ºc",
  "% % procente la~sută",
].map((g) => g.split("|").map((u) => u.split(" ").map((w) => w.replace("~", " "))));
const fUnitate = (t) => {
  const has = (u) => u.some((w) => foldKeep(w) === foldKeep(t)),
    kind = F_UNITATI.find((g) => g.some(has));
  return kind && { kind, u: kind.find(has) };
};
/* locul răspunsului în rând, cu unitatea scrisă după el */
const F_LOC = /___(?:\s*(?:de\s+)?(?:la sută|metri pătrați|%|°\s?C|\p{L}+))?/u;
const F_NUMAR = "Aici merge doar un număr.",
  F_CAT = "Scrie și măsura: „250 g”, „2 litri”, „3 zile”.",
  F_DOAR = "Scrie doar răspunsul: un număr sau un cuvânt.";
/* ce poate sta pe lângă un număr fără să spună altceva; prescurtările se scriu fără „de” */
const F_CAM =
    /^(?:cam|circa|vreo|aprox|aproximativ|aproape|peste|sub|spre|minim|maxim|minimum|maximum|cel|putin|mult|mai|intre|pana|la|numai|doar|exact|fix|si|sau|de|x|[~±+-])$/,
  F_SCURT = /^(?:g|gr|kg|kil|t|ml|l|mm|cm|m|km|s|sec|min|h|mp|w)$|[^\p{L} ]/iu;
/* „o oră”, „un an”, „una”: unu, scris în litere */
const fUnu = (t) =>
  t.replace(/^(?:o|una|un|unu)(?=$| )/i, (w) => {
    const next = t.slice(w.length).trim().split(" ")[0];
    return !next || fUnitate(next) ? "1" : w;
  });
/* Răspunsul, cu tot cu unitatea din rând. La „Câte grame?”, în „___ grame” merge doar un număr: „20”, „20 g” și „20 de grame” dau
   „20 de grame”; „2 kg” rămâne „2 kg”; orice altceva întoarce "". La „Câtă cafea?”, în „___ de cafea” merge și „250 g”, iar un număr
   gol întoarce null: nu se știe 250 de ce. */
function fCuUnitate(f, v) {
  /* la „Husa e din ___.”, „din piele” și „e din piele” nu mai pun o dată vorbele dinainte */
  const front = flatR(f.rand.split("___")[0]).trim().split(" "),
    twice = [3, 2, 1].find(
      (k) => front.length >= k && front[0] && flatR(v).startsWith(` ${front.slice(-k).join(" ")} `),
    ),
    said = twice ? v.split(" ").slice(twice).join(" ") : v,
    [spot] = F_LOC.exec(f.rand),
    unit = spot.replace(/^___\s*(?:de\s+(?=.))?/, ""),
    U = unit && fUnitate(unit),
    q = foldKeep(f.q);
  if (!U && !(adStems(unit).length && /\bcat(?:i|e)\b/.test(q)))
    return adStems(unit).length &&
      /\bcata?\b/.test(q) &&
      !/^(?:lei|leu|ron|euro?)$/.test(foldKeep(unit)) &&
      numVals(said).length > 0 &&
      !said.split(" ").some((w) => fUnitate(w.replace(/^[\d.,]+/, "")))
      ? null
      : spot.replace("___", () => said);
  /* „o oră și jumătate” rămâne cum a spus-o */
  const half = / și jum[ăa]tate$/i.exec(said)?.[0] || "",
    L = fUnu(said.slice(0, said.length - half.length))
      .replace(/\s+la sut[ăa]$/i, "%")
      .replace(/(\d)(?=[\p{L}°%])/gu, "$1 ")
      .replace(/ x(?=\d)/g, " x ")
      .split(" "),
    fold = L.map((w) => foldKeep(w).replace(/[.,]+$/, "")),
    number = (w) =>
      /^\d[\d.,]*(?:[-–/]\d[\d.,]*)*$/.test(w) || Object.hasOwn(NUMV, w) || Object.hasOwn(NUMM, w),
    end = fold.findLastIndex(number) + 1,
    n = L.slice(0, end).join(" ").replace(/,$/, ""),
    sum = numVals(n).at(-1),
    own = L.slice(end)
      .join(" ")
      .replace(/^de (?=.)/i, ""),
    V = own && fUnitate(own),
    same = !own || (V ? V.u === U?.u : adStems(own).every((w) => adKnows(adStems(unit), w)));
  if (sum == null || !fold.slice(0, end).every((w) => number(w) || F_CAM.test(w))) return "";
  if (!same && !(U && V && U.kind === V.kind)) return "";
  const word = !same ? own : sum === 1 && U && !F_SCURT.test(unit) ? U.u[0] : unit,
    one =
      n === "1" && /^\D/.test(said) && U
        ? /^(?:oră|zi|săptămână|lună|tonă|secundă)$/.test(word)
          ? "o"
          : "un"
        : n;
  return `${one}${word === "%" ? "" : " "}${sum % 1 || F_SCURT.test(word) ? "" : de(sum)}${word}${half}`;
}
/* Răspunsul, verificat: rândul gata de pus sau de ce nu merge. bucati = numărul scris; cu mai mult de o sută, graba nu se crede. */
function fAnswer(doc, k, said) {
  const v = String(said ?? "")
      .trim()
      .replace(/\s+/g, " "),
    n = moneyNum(v),
    P = isObj(doc.price) ? doc.price : {},
    bani = lei,
    item = ["now", "old"].includes(k) ? hUp(fItem(doc)) : "";
  if (!v) return { no: "Scrie răspunsul sau apasă „Nu știu”." };
  if (["now", "old", "ship", "stoc"].includes(k) && !(n != null && n >= 0)) return { no: F_NUMAR };
  if (k === "now")
    return n > 0
      ? {
          price: {
            now: String(n),
            ...(adOver([doc.head, adText(doc)].join("\n").split("\n"), P.end, true) && {
              old: "",
              min30: "",
              end: "",
            }),
          },
          rand: `${item ? `${item}: ` : ""}${bani(n)}.`,
        }
      : { no: "Prețul nu poate fi zero." };
  if (k === "old") {
    const now = moneyNum(P.now) ?? moneyIn([doc.head, adText(doc)].join("\n"))[0];
    if (!(n > now)) return { no: `Trebuie să fie mai mare decât prețul de acum, ${bani(now)}.` };
    const pct = Math.round(((n - now) / n) * 100),
      had = Number(
        (adAwait({ doc, chk: { res: adRules(doc) } }).find((h) => h.id === "r20")?.t || "").match(
          /(\d+) ?%/,
        )?.[1],
      );
    return {
      price: { now: String(now), old: String(n), min30: String(n) },
      confirm: { pret: true },
      rand: item
        ? `${item}: acum ${bani(now)}, înainte ${bani(n)}, −${pct}%.`
        : `Acum ${bani(now)}, înainte ${bani(n)}: −${pct}%.`,
      ...(had && Math.abs(had - pct) > 1
        ? { spune: `Iese −${pct}%, nu −${had}%. Am scris cât iese.` }
        : {}),
    };
  }
  if (k === "end")
    return /\d/.test(v)
      ? {
          price: { end: v },
          confirm: { termen: true },
          rand: `Prețul ăsta ține până ${/^(?:la|pe|în)\s/i.test(v) ? v : lowFirst(v)}.`,
        }
      : { no: "Pune și ziua, și ora: „marți, ora 20”." };
  if (k === "zile")
    return /^\d{1,2}(?:\s?[-–]\s?\d{1,2})?$/.test(v)
      ? {
          rand: `Ajunge în ${v.replace(/\s?-\s?/, "–")} ${de(moneyNum(v.split(/[-–]/).at(-1)))}${v === "1" ? "zi" : "zile"}.`,
        }
      : { no: "Pune un număr: „2” sau „2–3”." };
  if (k === "ship")
    return {
      price: { ship: String(n) },
      rand: n ? `Livrarea costă ${bani(n)}.` : "Livrarea e gratuită.",
    };
  if (k === "stoc")
    return n > 100
      ? { skip: true, spune: "La atâtea bucăți, graba nu se mai crede. O las deoparte." }
      : n >= 1
        ? {
            confirm: { stoc: true },
            rand: n === 1 ? "Mai e o singură bucată." : `Mai sunt ${n} ${de(n)}bucăți.`,
          }
        : { no: "Dacă nu mai ai niciuna, nu o pune încă." };
  if (/^(?:nu(?![a-z])|n-|(?:da|ok)\W*$)/.test(foldKeep(v))) return { no: F_DOAR };
  const f = fFisaOf(doc).intreb,
    t = fCuUnitate(f, v.replace(/[.!?\s]+$/, ""));
  return t
    ? { rand: hUp(f.rand.replace(F_LOC, () => t)), dupa: f.dupa }
    : { no: t === null ? F_CAT : F_NUMAR };
}
/* „Are buzunar cu fermoar?” Da: rămâne. Nu: pleacă propozițiile care o spun, din toate ideile; dacă era primul rând, îi ia locul
   altă idee. „Am scos-o” se spune doar după ce chiar nu mai e. */
function fPlus(doc, yes) {
  const R = doc.analysis.rewrite,
    x = R.main,
    p = hObjs(x.plus).find((y) => y.q);
  if (!p) return { ok: true, spune: "" };
  const z = { t: p.t, q: p.q, da: yes },
    alts = hObjs(R.alts),
    zis = [...hObjs(R.zis), z];
  if (yes) {
    R.zis = zis;
    Object.assign(x, adSettle(x, z, doc));
    R.alts = alts.map((y) => (y.no ? y : adSettle(y, z, doc)));
    return { ok: true, spune: "" };
  }
  const was = { ...x },
    next = adSettle(x, z, doc),
    /* o idee care nu mai stă în picioare fără ce a plecat nu mai e de folosit */
    settled = alts.map((y) => {
      if (y.no) return y;
      const now = adSettle(y, z, doc);
      return adStands(y, now) ? now : { ...y, no: [`„${p.t}”, iar tu ai spus că nu e așa`] };
    }),
    /* ideile care nu spuneau deloc asta; întâi cele fără alte întrebări */
    clean = settled
      .filter((y, i) => !y.no && adAllText(y) === adAllText(alts[i]))
      .sort((a, b) => !!hObjs(a.plus).length - !!hObjs(b.plus).length),
    [alt] = clean;
  if (adAllText(next) === adAllText(x)) {
    Object.assign(x, next);
    Object.assign(R, { zis, alts: settled });
    /* n-a plecat nimic: ori vorba nu mai era, ori e propoziția lui, cuvânt cu cuvânt */
    return {
      ok: true,
      spune: adTold(adAllText(x), p.t) ? "E chiar propoziția ta, așa că am lăsat-o." : "",
    };
  }
  if (adMuch(x, next) || (!alt && !x.set && (next.head || next.body))) {
    if (!x.set && x.head && !next.head) {
      next.head = alt?.head || fItemName(doc);
      /* cu titlul altei idei, nu mai e varianta care a câștigat */
      if (alt) Object.assign(R, { omul: null, changed: null });
    }
    Object.assign(x, next);
    R.alts = settled;
  } else if (alt) {
    /* baza de date unește ce e nou cu ce era, deci ce nu mai e se scrie gol, nu se șterge */
    R.main = { ...Object.fromEntries(Object.keys(x).map((k) => [k, null])), ...alt };
    R.alts = [
      ...settled.filter((y) => y !== alt),
      { ...x, no: [`„${p.t}”, iar tu ai spus că nu e așa`] },
    ];
    /* alegerea și schimbările erau despre varianta plecată */
    Object.assign(R, { fisa: null, omul: null, changed: null });
  } else
    return {
      no: "Fără asta nu mai rămâne nimic din variantă. Scrie-mi cum e de fapt și o schimb.",
    };
  if (isObj(R.image) && adEchoes(doc, [z])(R.image.text)) R.image = { ...R.image, text: null };
  R.zis = zis;
  if (!x.set) R.put = [...hObjs(R.put), ...fLost(doc, was, R.main, z)];
  adForget(R, adEchoes(doc, adDenied(R)));
  /* fișa cita poate chiar vorbele plecate */
  if (isObj(R.fisa))
    R.fisa = {
      prinde: "",
      lege: "",
      ...fisaAcum({ ...R.fisa, pasi: Array.isArray(R.fisa.pasi) ? R.fisa.pasi : [] }, adNow(R)),
    };
  return { ok: true, spune: "Am scos-o." };
}
/* „Nu știu”, scris în căsuță, e același lucru cu butonul de lângă ea, oriunde ar sta în răspuns: „păi nu știu”, „nustiu”. */
const F_NUSTIU = new RegExp(
    [
      "\\bnu? ?(?:(?:mai|prea|chiar|inca|exact) )?st(?:iu|im)\\b|\\bnu se stie\\b|\\b(?:cine|nu) stie(?: nimeni)?\\b|\\bde unde sa stiu\\b",
      "\\b(?:nush|nuj|idk)\\b|\\b(?:nu|n)?[ -]?(?:am )?(?:nicio |nici o )?habar\\b(?:[ -]*(?:nu|n)[ -]am)?|\\b(?:nu|n)[ -]?(?:am )(?:nicio |nici o )?idee\\b|\\bnici ?o idee\\b|^idee$|\\bam uitat\\b|\\bmai tarziu\\b|\\bdepinde\\b",
      "\\bnu (?:mai )?tin(?:em)? minte\\b|\\bnu[ -](?:imi|mi|ne)[ -](?:mai )?(?:amint|aduc)[a-z]*(?: aminte)?|\\bnu(?: sunt| e|-s) sigur[a]?\\b",
      "\\b(?:(?:o |trebuie )?sa (?:ma uit|vad|verific|masor|intreb|cantaresc)|trebuie (?:intreb|verific|masur|cantar)[a-z]*|intreb)\\b.*",
      "^\\W*(?:(?:pai|eu|inca|hmm?|sincer)\\W+)*(?:nu (?:mai )?(?:am|avem|are|conteaza|e cazul)|n[- ]?(?:am|avem|are)|nici eu)\\b.*",
      "^(?:nu|ns|pas|skip|nimic|(?:sar|sari|treci) peste.*|alta intrebare|necunoscut|nespecificat|las-o asa|n ?[./]? ?a|[-–—−?.…\\s]+)[.!…]*$",
    ].join("|"),
    "g",
  ),
  F_UMPLE = "pai eu inca hmm sincer sigur exact momentan acum nici deloc nimic scuze asta"
    .split(" ")
    .map(radacina);
/* 0 = e un răspuns; 1 = nu știe; 2 = nu știe, dar a scris și altceva lângă („nu știu sigur, piele”): nu se ghicește ce a vrut */
function fNuStie(said, q) {
  const f = foldKeep(said).replace(/\s+/g, " ").trim(),
    rest = f.replace(F_NUSTIU, " ");
  if (rest === f) return 0;
  return adStems(rest).some((w) => !F_UMPLE.includes(w) && !adKnows(adStems(q), w)) ? 2 : 1;
}
/* Pune răspunsul în document. Regulile se numără din nou: un răspuns care ar opri publicarea nu intră. */
function fApply(doc, k, said) {
  const R = doc.analysis.rewrite;
  if (k === "plus") return fPlus(doc, said === "da");
  const lost = fNuStie(said, F_INTREB[k]?.q || fFisaOf(doc).intreb?.q || "");
  if (lost > 1) return { no: F_DOAR };
  if (lost) {
    R.skip = [...(R.skip || []), k];
    return { ok: true, spune: "" };
  }
  const x = fAnswer(doc, k, said);
  if (x.no) return x;
  const was = structuredClone({ price: doc.price, confirm: doc.confirm, put: R.put, skip: R.skip });
  if (x.price) doc.price = { ...doc.price, ...x.price };
  if (x.confirm) doc.confirm = { ...doc.confirm, ...x.confirm };
  if (x.rand)
    R.put = [
      ...hObjs(R.put).filter((p) => p.k !== k && !(k === "old" && p.k === "now")),
      { k, v: String(said).trim(), rand: x.rand, ...(x.dupa ? { dupa: x.dupa } : {}) },
    ];
  else R.skip = [...(R.skip || []), k];
  /* la căutare, un rând se numără singur, cu semnele lui; restul setului a trecut deja */
  if (isSearch(doc.kind))
    return gLen(x.rand || "") < G_MAX.d
      ? { ok: true, spune: x.spune || "" }
      : { no: "E prea lung pentru Google. Scrie-l mai scurt." };
  const now = fNew(doc),
    stop = adScore(doc, {
      head: "",
      body: now?.rows ? fText(now.rows) : x.rand || "",
      act: "",
    }).left.find((r) => r.stop && !["r19", "r36", "r43"].includes(r.id));
  if (stop) {
    Object.assign(doc, { price: was.price, confirm: was.confirm });
    Object.assign(R, { put: was.put, skip: was.skip });
    return { no: hUp(adDot(stop.detail)) };
  }
  return { ok: true, spune: x.spune || "" };
}

/* ---------- ce face creierul ---------- */
const F_HEAD = {
  poza: "Ce face creierul când vede poza asta",
  text: "Ce face creierul când citește asta",
  perete: "Ce face creierul când trece pe lângă el",
  google: "Ce face creierul celui care caută",
  clip: "Ce face creierul, secundă cu secundă",
  film: "Ce face creierul, capitol cu capitol",
};
/* cât de departe e propoziția în clip sau în film */
function fWhen(doc, x) {
  if (isFilm(doc)) {
    const F = fx(doc);
    return x.p ? `la ${mmss(F.clock.at(x.p))}` : "";
  }
  if (isAd(doc)) return "";
  const S = (doc.script || []).map(String),
    all = S.reduce((n, s) => n + words(s).length, 0),
    q = flatR(x.see).trim().split(" ").slice(0, 3).join(" "),
    text = flatR(S.join(" ")),
    i = q ? text.indexOf(q) : -1;
  if (i < 0 || !all) return "";
  const before = text.slice(0, i).split(" ").filter(Boolean).length;
  return `secunda ${Math.max(1, Math.round((before / all) * (fnum(doc.dur) || all / 2.5)))}`;
}
/* de unde se știu pașii; fără nicio lege în spate sunt doar o părere, și asta se spune */
const fDin = (laws, what) =>
  laws.length
    ? `Știut din studii cu ${capDin(laws) || "oameni"}. ${what} n-a măsurat nimeni.`
    : "Pașii ăștia sunt o părere, nu vin dintr-un studiu.";
const fSame = (a, b) => flatR(String(a || "")).trim() === flatR(String(b || "")).trim();
function fBrain(doc) {
  const { L: all, left } = fCapOf(doc),
    F = fFisaOf(doc),
    /* un pas fără „ce face” nu e un pas; ce spune fișa despre el pleacă odată cu el */
    good = all.map((_, i) => i).filter((i) => all[i].what),
    L = good.map((i) => all[i]),
    now = good.map((i) => {
      const x = Array.isArray(F.pasi) ? F.pasi[i] : null;
      return isObj(x) && typeof x.nou === "string" ? x : null;
    });
  if (L.length < 2) return null;
  const film = isFilm(doc),
    pic = L.some((x) => x.x != null),
    /* a câștigat textul lui: nu există „varianta nouă”, deci rămâne doar ce are de făcut */
    own = !!fNew(doc)?.own,
    kind = film
      ? "film"
      : !isAd(doc)
        ? "clip"
        : isSearch(doc.kind)
          ? "google"
          : pic || isPhoto(doc)
            ? "poza"
            : isWall(doc)
              ? "perete"
              : "text",
    { sus, rest } = capAlese(L, film ? 5 : pic || kind === "clip" ? 4 : 3),
    step = (i, k) => {
      const x = L[i],
        n = now[i];
      return {
        nr: pic ? i + 1 : k + 1,
        unde: [
          x.see && !/^În imagine/i.test(x.see)
            ? `„${x.see.replace(/[„”"]/g, "").replace(/[.\s]+$/, "")}”`
            : x.at,
          fWhen(doc, x),
        ]
          .filter(Boolean)
          .join(", "),
        ce: x.what,
        fiindca: x.why,
        lege: x.law ? capLege(x.law) : null,
        ok: !!x.ok,
        ...(n?.nou && !(own && !n.mana)
          ? { nou: n.nou, mana: !!n.mana }
          : x.do
            ? {
                nou: x.do.replace(/^păstrează\s+/i, ""),
                ...(x.ok
                  ? { tine: /^păstrează\s/i.test(x.do) ? "Merge deja. Păstrează" : "Merge deja" }
                  : { mana: true }),
              }
            : {}),
        ...(x.x != null ? { x: x.x, y: x.y, i: x.i } : {}),
      };
    };
  return {
    titlu: F_HEAD[kind],
    din: fDin(
      L.map((x) => x.law).filter(Boolean),
      `Pe ${film ? "filmul tău" : kind === "clip" ? "clipul tău" : lowFirst(fName(doc))}`,
    ),
    cand: film ? "A doua zi" : kind === "clip" ? "După ce trece mai departe" : "După o secundă",
    /* când rămâne același lucru, nu se spune de două ori */
    ramane: { acum: left, nou: own || fSame(F.ramane, left) ? "" : F.ramane || "" },
    pasi: sus.map(step),
    rest: rest.map((i) => ({ ...step(i, 0), ...(pic ? {} : { nr: 0 }) })),
    poza: pic,
  };
}

/* ---------- ce mai e pe fișă ---------- */
/* Ce era în textul lui și nu mai e în cel nou, ca să nu dispară nimic pe tăcute. Ce scrie deja la „De știut” nu se repetă. */
const F_CERE = /^(?:comanda|cumpara|vezi|intra|suna|scrie|apasa|afla|profita)\b/;
function fGone(doc, now, know) {
  if (!isAd(doc) || isSearch(doc.kind) || isPhoto(doc)) return [];
  const have = radacini(now),
    said = know.flatMap((t) => [...t.matchAll(/„([^„”]+)”/g)].map((m) => flatR(m[1]).trim())),
    told = (t) => said.some((q) => q && (flatR(t).includes(q) || q.includes(flatR(t).trim())));
  return [doc.head, adText(doc)]
    .join("\n")
    .split(/[.!?;,:\n]+(?!\d)/)
    .map((t) => t.trim())
    .filter((t) => {
      const w = radacini(t).filter((x) => x.length > 2);
      return (
        w.length &&
        !told(t) &&
        !F_CERE.test(foldKeep(t)) &&
        !w.some((x) => have.some((y) => potrivesc(x, y)))
      );
    })
    .slice(0, 3);
}
/* Proba de acasă stă lângă întrebarea la care răspunde; aici rămâne doar dacă nu e nicio întrebare de pus. */
function fHand(doc, ask) {
  const R = hA(doc).rewrite || {},
    F = fFisaOf(doc);
  return [
    ...(R.photo ? [] : isAd(doc) && !isAny(doc.kind) ? (R.image?.change || []).slice(0, 1) : []),
    ...(!isAd(doc) && F.intreb?.q
      ? [
          `${F.intreb.q} Spune-o ${F.intreb.dupa ? `după „${F.intreb.dupa.replace(/[„”"]/g, "").replace(/[.]$/, "")}”` : "și în clip."}`,
        ]
      : []),
    ...(F.proba && ask?.k !== "fapt" && !(R.skip || []).includes("fapt") ? [F.proba] : []),
  ].slice(0, 2);
}
const F_CHIPS = {
  text: ["Fă-o mai scurtă", "Dă-mi încă trei începuturi", "Ce poză pun lângă ea?"],
  poza: ["Cum fac poza cu telefonul?", "Ce scriu mare pe poză?", "Ce poză pun a doua?"],
  google: [
    "Dă-mi încă cinci titluri",
    "Care titlu merită pus mereu primul?",
    "Ce scriu pe pagina care se deschide?",
  ],
  altceva: ["Fă-l mai scurt", "Dă-mi încă trei începuturi", "Cum îl scriu mai cald?"],
  clip: ["Dă-mi încă trei începuturi", "Ce scriu pe ecran?", "Ce scriu la descriere?"],
  film: ["Ce tai întâi?", "Dă-mi încă trei titluri", "Ce arăt în primele 30 de secunde?"],
};
const fChips = (doc) =>
  F_CHIPS[
    isFilm(doc)
      ? "film"
      : !isAd(doc)
        ? "clip"
        : isPhoto(doc)
          ? "poza"
          : isSearch(doc.kind)
            ? "google"
            : isAny(doc.kind)
              ? "altceva"
              : "text"
  ];

/* ---------- cuvântul din listă ---------- */
/* Niciunul nu ceartă: spune ce are omul de luat de aici. */
const H_WORD = {
  stop: "pune varianta nouă",
  repara: "ai una mai tare",
  confirma: "o întrebare",
  bine: "bună de pus",
  jumatate: "de continuat",
};
function fState(doc, half) {
  const R = isFilm(doc) ? fNew(doc) : hA(doc).rewrite,
    has = isFilm(doc) ? !!R : R?.photo || R?.set || R?.items?.length || fPieces(doc).length;
  /* fără variantă, ce are o problemă nu trece drept „bună de pus” */
  if (!has)
    return half || (isAd(doc) && fKnow(doc).length) || adFailed(hA(doc)).length
      ? "jumatate"
      : "bine";
  if (isAd(doc) && fKnow(doc).length) return "stop";
  /* o întrebare despre bani, termen sau stoc; faptul care ar face-o și mai tare nu ține nimic pe loc */
  if (!["fapt", undefined].includes(fAsk(doc)?.k)) return "confirma";
  return (isFilm(doc) ? R.own : isAd(doc) ? adOwnKept(doc) : R.omul?.win === "autor")
    ? "bine"
    : "repara";
}
/* Cuvântul din listă, fără restul fișei. La un film, întrebarea întreagă împarte din nou tot textul, prea mult pentru fiecare
   rând din listă; un pas picat se vede și din starea lui. */
const hWord = (raw) => {
  const doc = hTidy(raw),
    A = hA(doc);
  return fState(
    doc,
    isFilm(doc) && Array.isArray(A.rules) && !A.partial
      ? Object.values(A.state || {}).some((x) => x?.s === "err")
      : hHalf(doc),
  );
};

/* ---------- fișa întreagă ---------- */
/* De ce lipsește varianta nouă, când nu mai e nimic de așteptat: altfel omul apasă „Continuă” și nu vine nimic. */
/* variantele au venit, dar toate au fost respinse: altceva decât „n-a apucat să vină” */
function fNone(doc) {
  const R = hA(doc).rewrite;
  if (isFilm(doc) || !isObj(R) || R.photo) return false;
  return isAd(doc)
    ? !R.set && [R.main, ...hObjs(R.alts)].some((x) => isObj(x) && x.no)
    : Array.isArray(R.items) && !R.items.length;
}
function fWhy(doc, noua, half, numar) {
  const O = isFilm(doc) ? hA(doc).state?.open : null,
    why = O?.s === "skip" && typeof O.m === "string" ? O.m : "";
  if (why && !/Claude nu e disponibil/.test(why) && !noua?.film?.incep && !noua?.film?.final)
    return `Începutul nu l-am rescris: ${lowFirst(hDot(why))}`;
  return !noua && !half && !S.sample
    ? `Aici n-am AI, deci varianta nouă n-o pot scrie. ${numar.length ? "Îți spun mai jos ce schimbi tu." : "Din ce se poate număra, nu e nimic de schimbat."}`
    : "";
}
function hCard(raw) {
  const doc = hTidy(raw),
    fel = isAd(doc) ? doc.kind : isFilm(doc) ? "film" : "clip",
    F = fFisaOf(doc),
    half = hHalf(doc),
    noua = fNew(doc),
    stiut = fKnow(doc),
    /* un film cu textul îmbunătățit, dar fără început nou, mai are de lucru la el */
    numar = noua && !(noua.film && !noua.film.incep && !noua.film.final) ? [] : fCount(doc),
    ask = fAsk(doc),
    now = noua ? [noua.copie, noua.tot].join("\n") : "",
    strong = hA(doc).rewrite?.strong,
    law =
      F.lege && CAP_LEGI[F.lege] && /opreste|pricepe|vrea/.test(CAP_LEGI[F.lege][2])
        ? capLege(F.lege)
        : null;
  return {
    ref: `${hCol(doc)}/${hSlug(doc)}`,
    nume: String(doc.title || doc.name || hSlug(doc) || "Fără nume"),
    fel,
    felul: hLabel(fel),
    data: String(hA(doc).atISO || doc.day || ""),
    noua,
    fara: fWhy(doc, noua, half, numar),
    picate: !noua && fNone(doc),
    prinde: F.prinde ? { t: F.prinde, lege: law } : null,
    stiut,
    numar,
    intreb: ask,
    creier: fBrain(doc),
    mana: fHand(doc, ask),
    fisier: pbCitit(raw.fisier)?.repara.map((x) => `${x.ce} ${x.fa}`) || [],
    bun: [
      ...(F.bun?.length
        ? F.bun
        : strong && flatR(now).includes(flatR(strong).trim())
          ? [`„${strong.replace(/[.\s]+$/, "")}” a rămas: e rândul tău cel mai tare.`]
          : []),
      ...(pbCurat(raw.fisier) ? ["Fișierul e curat: lumina și sunetul merg pe telefon."] : []),
    ],
    /* fără variantă nouă n-a ieșit nimic din textul lui */
    scos: !noua || noua.own ? [] : fGone(doc, now, stiut),
    taie: isFilm(doc) ? F.taie || null : null,
    intrebari: fChips(doc),
    half,
    tot: true,
    stare: fState(doc, half),
    /* cine cere „varianta” din afară (copiere, chat) o găsește unde era */
    varianta: noua ? { t: noua.copie, copie: noua.copie, schimbat: [], atentie: [] } : null,
  };
}

/* ---------- ce a trecut prin altă sesiune a omului ---------- */
/* Forma din skill, partea „Lasă urmă”. Cele scrise înainte de fișa asta au „opreste”, „nu” și „merge”: riscul trece la „De
   știut”, celelalte la pași. Fiecare câmp e verificat și scurtat; null dacă nu se poate citi nimic. */
function hPass(d) {
  if (!isObj(d) || typeof d.id !== "string") return null;
  const fel = hStr(d.fel, 40),
    nume = hStr(d.nume, 90),
    text = isObj(d.varianta) ? d.varianta.text : d.varianta,
    v = typeof text === "string" ? text.replace(/\r\n?/g, "\n").trim().slice(0, 4000) : "",
    bare = (t, n) => hStr(t, n).replace(/[.\s]+$/, ""),
    law = (x) => {
      const l = hAnyLaw(x);
      return l?.id ? capLege(l.id) : null;
    },
    list = (L, n) =>
      (Array.isArray(L) ? L : [])
        .map((t) => hStr(t, 260))
        .filter(Boolean)
        .slice(0, n),
    pasi = [
      ...hObjs(d.cap),
      ...hObjs(d.nu).map((x) => ({ ...x, fiindca: x.de_ce, mana: true })),
      ...hObjs(d.merge).map((x) => ({ ...x, bine: true })),
    ]
      .slice(0, 5)
      .map((x, i) => {
        /* „Merge deja. Păstrează:” o spune pagina, deci nu mai stă și în rând */
        const todo = bare(x.nou ?? x.cum, 220),
          nou = x.bine === true ? todo.replace(/^păstrează\s+/i, "") : todo;
        return {
          nr: i + 1,
          unde: bare(x.la, 90) || bare(x.clipa, 60),
          ce: bare(x.ce, 220),
          fiindca: bare(x.fiindca, 200),
          lege: law(x.lege),
          ok: x.bine === true,
          ...(nou
            ? {
                nou,
                mana: x.mana === true,
                ...(x.bine === true ? { tine: "Merge deja. Păstrează" } : {}),
              }
            : {}),
        };
      })
      .filter((x) => x.ce),
    prinde = isObj(d.prinde) ? d.prinde : { t: d.prinde },
    left = isObj(d.ramane) ? d.ramane : {},
    stiut = [
      ...list(d.stiut, 3),
      ...hObjs(d.opreste).map((x) =>
        [hDot(bare(x.ce, 160)), hUp(hStr(x.de_ce, 260))].filter(Boolean).join(" "),
      ),
    ].slice(0, 3),
    rows = v
      .split(/\n+/)
      .filter((t) => t.trim())
      .map((t, i) => ({ t: t.trim(), ...(i ? {} : { big: true }) })),
    name =
      F_NAME[fel] ||
      (/^reclama/.test(fel) ? "Reclama ta" : fName({ format: "ad", kind: "altceva", what: nume }));
  if (!nume && !v && !pasi.length) return null;
  return {
    ref: `treceri/${d.id}`,
    nume: nume || (hHas(fel) ? hUp(hLabel(fel)) : fel) || "Fără nume",
    fel: hHas(fel) ? fel : "",
    felul: hHas(fel) ? hLabel(fel) : fel,
    data: typeof d.data === "string" && !isNaN(Date.parse(d.data)) ? d.data.slice(0, 30) : "",
    de_unde: hStr(d.de_unde, 80),
    noua: v ? { titlu: fStrong(name), rows, copie: v, alte: [] } : null,
    varianta: v ? { t: v, copie: v, schimbat: [], atentie: [] } : null,
    prinde: hStr(prinde.t, 240) ? { t: hStr(prinde.t, 240), lege: law(prinde.lege) } : null,
    stiut,
    intreb: null,
    creier: pasi.length
      ? {
          titlu: /^poza|imagine/.test(fel)
            ? F_HEAD.poza
            : fel === "clip"
              ? F_HEAD.clip
              : fel === "film"
                ? F_HEAD.film
                : F_HEAD.text,
          din: fDin(pasi.map((x) => x.lege?.id).filter(Boolean), "Pe ce ai făcut tu"),
          cand:
            fel === "film"
              ? "A doua zi"
              : fel === "clip"
                ? "După ce trece mai departe"
                : "După o secundă",
          ramane: { acum: bare(left.acum, 90), nou: bare(left.nou, 90) },
          pasi: pasi.slice(0, 4),
          rest: pasi.slice(4).map((x) => ({ ...x, nr: 0 })),
          poza: false,
        }
      : null,
    mana: list(d.mai_tare, 2),
    bun: list(d.bun, 2),
    scos: [],
    taie: null,
    intrebari:
      F_CHIPS[
        /^poza/.test(fel)
          ? "poza"
          : fel === "reclama-google"
            ? "google"
            : F_CHIPS[fel]
              ? fel
              : fel === "altceva"
                ? "altceva"
                : "text"
      ],
    half: false,
    tot: false,
    stare: stiut.length ? "stop" : v ? "repara" : "bine",
  };
}

/* ---------- pe ecran ---------- */
/* a câta idee se vede la fiecare fișă; se ține doar cât e pagina deschisă */
const fAles = new Map();
/* ce i se spune omului sub întrebare, după un răspuns */
const fSpus = new Map();
/* de ce n-a ajuns ultimul răspuns în bază; întrebarea poate să fi plecat, deci stă separat de ea */
const fNesalvat = new Map();
const fShown = (c) => {
  const L = [c.noua, ...(c.noua.alte || [])];
  return L[(fAles.get(c.ref) || 0) % L.length];
};
/* „…”.” se scrie „…””. */
const fEnd = (t) => hDot(String(t).replace(/[.]”$/, "”"));
const fLege = (l) =>
  l
    ? `<p class="lege">Legea: ${l.zi ? `${esc(l.zi)} (${hLawLink(l)}, ${esc(l.w)})` : `${hLawLink(l)}, ${esc(l.w)}`}</p>`
    : "";
const fRow = (r) =>
  `<p class="${[r.big && "big", r.nou && "pus", r.pas && !r.buton && "pas"].filter(Boolean).join(" ")}">${r.poza ? '<span class="pe">pe poză</span> ' : ""}${r.buton ? `<span class="buton">${esc(r.t)}</span>` : hGaps(r.t)}</p>`;
/* Când a ieșit varianta lui: cine a ales era închipuit de AI, iar asta se spune chiar aici. */
const fOwnNote = (v) =>
  `<p class="small">${v.cadre ? "Câțiva oameni închipuiți de AI au citit variantele fără să știe care e a ta; la ei a ieșit prima a ta." : "Un om închipuit de AI a citit variantele fără să știe care e a ta și a ales-o pe a ta."}${v.umblat ? " Am umblat doar unde se putea strânge." : ""}</p>`;
/* Cine nu poate termina analiza (doar se uită sau n-are AI) nu e trimis la un buton care nu există. Butonul „Continuă” stă doar
   în discuție; din listă se ajunge la reluare prin „Vezi tot”. */
const fRest = (continua, picate) =>
  S.db && !S.canEdit
    ? `${picate ? "Altele le poate cere" : "O poate termina"} doar cine a făcut analiza.`
    : !S.sample
      ? `Aici n-am AI cu care ${picate ? "să scriu altele" : "s-o termin"}.`
      : continua
        ? `Apasă „Continuă” și ${picate ? "scriu altele" : "o termin"}.`
        : `Apasă „Vezi tot”, iar de acolo ${picate ? "poți cere altele" : "o termin"} cu o apăsare.`;
/* o vorbă din clip; într-un dialog, fiecare replică stă pe rândul ei, cu numele în față */
function fSpune(s, by = []) {
  const quote = (t) => (CLIP_DASH.test(t) ? t : `„${t.replace(/^„([^„”]*)”$/, "$1")}”`),
    rows = String(s).split("\n"),
    who = (row) => by.find((n) => row.startsWith(`${n}: `));
  return rows.some(who)
    ? rows
        .map((row) => {
          const n = who(row);
          return n ? `<b>${esc(n)}:</b> ${esc(quote(row.slice(n.length + 2)))}` : esc(quote(row));
        })
        .join("<br>")
    : esc(quote(String(s))).replace(/\n/g, "<br>");
}
function fNewHtml(c, poze, continua = false) {
  const v = c.noua,
    fara = c.fara ? `<p class="small">${esc(c.fara)}</p>` : "";
  if (!v)
    return c.fara
      ? `<section class="noua">${fara}</section>`
      : c.half
        ? `<section class="noua"><h3 class="k new">Mai am puțin</h3><p>${c.picate ? "Nicio variantă n-a trecut de verificare: toate spuneau ceva ce n-ai scris tu" : "Varianta nouă n-a apucat să vină"}. ${fRest(continua, c.picate)}</p></section>`
        : "";
  const ref = esc(c.ref),
    copy = (what, label = "Copiază", ghost) =>
      `<button type="button" class="${ghost ? "ghost" : "acc"}" data-h-copy="${ref}"${what ? ` data-ce="${what}"` : ""}>${label}</button>`,
    /* a doua citire caută ce spune varianta în plus față de el; fără ea, omul se uită singur */
    note = `${v.own ? fOwnNote(v) : ""}${v.necitit ? '<p class="small">A doua citire n-a mers, deci uită-te tu dacă n-am pus ceva ce n-ai spus.</p>' : ""}`;
  let body = "",
    acts = copy();
  if (v.google) {
    const { t, d, sus } = v.google,
      n = fAles.get(c.ref) || 0,
      three = [0, 1, 2].map((k) => sus[(n * 3 + k) % sus.length]);
    body = `<div class="gad"><p class="gt">${[...new Set(three)].map(esc).join(" · ")}</p><p class="gd">${(d.length ? fTwo(d, n) : []).map(esc).join(" ")}</p></div><p class="small">${gMany("t", t.length)} și ${gMany("d", d.length)}. Google alege singur ce arată, deci fiecare merge și singur.</p>`;
    acts = `${copy("", "Copiază tot setul")}<button type="button" class="ghost" data-f-alta="${ref}">Altă îmbinare</button>`;
  } else if (v.cadre)
    body = `<ol class="cadre">${v.cadre.map((x) => `<li>${x.vezi ? `<p class="vezi">${esc(x.vezi)}</p>` : ""}<p class="spune">${fSpune(x.s, v.by)}</p>${x.ecran ? `<p class="ecran">pe ecran: ${esc(x.ecran)}</p>` : ""}</li>`).join("")}</ol>`;
  else if (v.film) {
    const X = v.film,
      S1 = X.incep.split(/(?<=[.!?…”])\s+(?=[\p{Lu}„])/u),
      own = (t, at) => (t ? `<p class="small">${at} rămân vorbele tale: „${esc(t)}”</p>` : "");
    body = `${X.incep ? `<div class="newtext"><p class="big">${esc(S1.slice(0, 2).join(" "))}</p>${S1.length > 2 ? `<p>${esc(S1.slice(2).join(" "))}</p>` : ""}</div>${own(X.dupa, "Imediat după")}${X.revine ? `<p class="small">Scena asta revine la ${esc(X.revine.la)}. Ca să nu se audă de două ori, acolo merge mai departe așa: „${esc(X.revine.t)}”</p>` : ""}` : ""}${X.final ? `${X.incep ? "<h4>Și ultimele cuvinte</h4>" : ""}<div class="newtext"><p>${esc(X.final).replace(/\n+/g, "<br>")}</p></div>${own(X.inainte, "Chiar înainte")}` : ""}`;
    const whole = !X.incep && !X.final;
    if (whole)
      body = `<p>Am schimbat ${hCount(X.locuri, "un loc", "locuri")} din text. Îl iei întreg de aici, iar ce s-a schimbat vezi la „Vezi tot”.</p>${fara}`;
    acts = `${X.incep ? copy("", v.own ? "Copiază" : "Copiază începutul") : ""}${X.final ? copy("final", "Copiază sfârșitul", !!X.incep) : ""}${v.tot ? copy("tot", "Copiază tot filmul", !whole) : ""}`;
  } else if (v.poza) {
    const p = v.poza,
      src = poze?.[0],
      b = p.cutie;
    body = `${src && b ? `<figure class="decupat"><img src="${esc(src)}" alt="Poza ta, mai de aproape" data-f-cutie="${b.join(",")}"><figcaption class="small">Poza ta, adusă mai aproape, până o faci pe cea nouă.</figcaption></figure>` : ""}${p.cum ? `<div class="newtext"><p class="big">${esc(p.cum)}</p></div>` : ""}<ol>${p.schimba.map((x) => `<li>${esc(x)}</li>`).join("")}</ol>${p.stau.length ? `<h4>Lângă ea mai stau</h4><ul>${p.stau.map((x) => `<li><b>${esc(hDot(x.what))}</b> ${esc(x.how)}</li>`).join("")}</ul>` : ""}`;
    acts = `${src && b ? `<button type="button" class="acc" data-f-poza="${ref}">Salvează poza</button>` : ""}${copy("", "Copiază lista", !!(src && b))}`;
  } else {
    const n = (v.alte?.length || 0) + 1,
      at = (fAles.get(c.ref) || 0) % n;
    body = `<div class="newtext">${fShown(c).rows.map(fRow).join("")}</div>`;
    if (n > 1)
      acts += `<button type="button" class="ghost" data-f-alta="${ref}">${at ? `Altă idee (${at + 1} din ${n})` : "Altă idee"}</button>`;
  }
  return `<section class="noua"><h3 class="k new">${esc(v.titlu)}</h3>${note}${body}<div class="row">${acts}<span class="small" data-copy-msg role="status"></span></div></section>`;
}
function fAskHtml(c) {
  const a = c.intreb;
  if (!a) return "";
  const ref = esc(c.ref);
  if (a.da)
    return `<section class="intreb"><h3 class="k ask">E adevărat?</h3><p class="cer">${esc(a.q)}</p><p class="small">Am scris „${esc(a.t)}”, iar la tine nu scrie.</p><div class="row"><button type="button" data-f-da="${ref}">Da, așa e</button><button type="button" class="ghost" data-f-nu="${ref}">Nu, scoate</button></div>${fSpus.get(c.ref) ? `<p class="small" role="status">${esc(fSpus.get(c.ref))}</p>` : ""}</section>`;
  return `<section class="intreb"><h3 class="k ask">Îmi mai spui un lucru?</h3><form data-f-pune="${ref}" data-k="${a.k}"><label><span>${esc(a.q)}</span><input name="v" type="text" autocomplete="off" ${a.u ? 'inputmode="decimal" class="scurt"' : ""}${a.ex ? ` placeholder="${esc(a.ex)}"` : ""}>${a.u ? ` ${a.u}` : ""}</label><button type="submit">Pune în text</button><button type="button" class="ghost" data-f-nustiu="${ref}" data-k="${a.k}">Nu știu</button><p class="small" role="status">${fSpus.get(c.ref) ? esc(fSpus.get(c.ref)) : a.cum ? `Nu știi? ${esc(hDot(a.cum))} Varianta merge și fără.` : a.spun ? `${a.spun} Varianta merge și fără răspuns.` : "Varianta merge și fără. Cu răspunsul, prinde și mai tare."}</p></form></section>`;
}
const fStep = (x) =>
  `<li${x.ok ? ' class="ok"' : ""}${x.nr ? ` value="${x.nr}"` : ""}>${x.unde ? `<b>${esc(x.unde)}</b>` : ""}<p>${esc(hUp(x.ce))}${x.fiindca ? `${/[?!]$/.test(x.ce) ? " Asta" : ","} fiindcă ${esc(lowFirst(x.fiindca))}` : ""}.</p>${fLege(x.lege)}${x.nou ? `<p class="fix"><b>${x.tine || (x.mana ? "Ca să ajungă la el" : "În varianta nouă")}:</b> ${esc(fEnd(lowFirst(x.nou)))}</p>` : ""}</li>`;
/* locurile de pe prima poză */
const fSpots = (L) => L.filter((x) => x.x != null && x.y != null && (x.i || 1) === 1);
/* Cifrele de pe poză: niciuna peste marginea ei și niciuna peste alta, oricât de mică e poza pe ecran.
   Fiecare stă la locul ei sau, dacă acolo e deja alta, cât mai aproape de el. */
const F_NR = 34;
function fApart(box) {
  const W = box.clientWidth,
    H = box.clientHeight,
    put = [];
  if (!W || !H) return;
  const keep = (v, all) => Math.min(Math.max(v, F_NR / 2), all - F_NR / 2);
  for (const e of box.querySelectorAll(".nr")) {
    const at = (r, k) => ({
      x: keep((e.dataset.x / 100) * W + r * Math.cos((k * Math.PI) / 12), W),
      y: keep((e.dataset.y / 100) * H + r * Math.sin((k * Math.PI) / 12), H),
    });
    let to = null;
    for (let r = 0; !to && r < W + H; r += 4)
      for (let k = 0; !to && k < (r ? 24 : 1); k++) {
        const p = at(r, k);
        if (put.every((o) => Math.hypot(o.x - p.x, o.y - p.y) >= F_NR)) to = p;
      }
    put.push((to ||= at(0, 0)));
    e.style.left = `${(to.x / W) * 100}%`;
    e.style.top = `${(to.y / H) * 100}%`;
  }
}
function fBrainHtml(c, poze) {
  const B = c.creier;
  if (!B) return "";
  const src = B.poza ? poze?.[0] : null,
    all = [...B.pasi, ...B.rest],
    figs = src
      ? `<figure><div class="ochi"><img src="${esc(src)}" alt="Poza ta, cu locurile la care se uită">${fSpots(
          all,
        )
          .map(
            (x) =>
              `<span class="nr${x.ok ? " ok" : ""}" data-x="${x.x}" data-y="${x.y}" style="left:${x.x}%;top:${x.y}%">${x.nr}</span>`,
          )
          .join(
            "",
          )}</div><figcaption class="small">Locurile le-am citit eu de pe poză; nu le-a măsurat niciun aparat.</figcaption></figure>`
      : "",
    left = B.ramane;
  return `<section class="creier"><h3 class="k head">${B.titlu}</h3><p class="small">${esc(B.din)}</p>${figs}${left.acum ? `<p class="ramane">${B.cand} îi rămâne: <b>„${esc(left.acum)}”</b>.${left.nou ? ` Cu varianta nouă: <b>„${esc(left.nou)}”</b>.` : ""}</p>` : ""}<ol>${B.pasi.map(fStep).join("")}</ol>${B.rest.length ? `<details><summary>${B.rest.length === 1 ? "Încă un pas" : `Încă ${B.rest.length} pași`}</summary><ol>${B.rest.map(fStep).join("")}</ol></details>` : ""}</section>`;
}
/* aceiași pași, la „Vezi tot”: toți la vedere, numărați la rând; la o poză, cifra e a locului de pe ea */
function fBrainIn(doc, poze) {
  const B = fBrain(hTidy(doc));
  if (!B) return "";
  const rest = B.rest.map((x, i) => (x.nr ? x : { ...x, nr: B.pasi.length + i + 1 }));
  return fBrainHtml({ creier: { ...B, pasi: [...B.pasi, ...rest], rest: [] } }, poze);
}
const fList = (title, cls, L) =>
  L.length
    ? `<section class="${cls}"><h3 class="k">${title}</h3><ul>${L.map((t) => `<li>${esc(fEnd(t))}</li>`).join("")}</ul></section>`
    : "";
/* Fișa vorbește despre varianta dintâi. Cât se vede altă idee, rămân doar pașii despre ce are omul acum și ce face el cu mâna. */
function fOther(c) {
  const n = (c.noua?.alte?.length || 0) + 1;
  if (!((fAles.get(c.ref) || 0) % n) || !c.noua?.rows) return c;
  const bare = (L) => L.map((x) => (x.mana || x.tine ? x : { ...x, nou: "" }));
  return {
    ...c,
    prinde: null,
    creier: c.creier && {
      ...c.creier,
      ramane: { ...c.creier.ramane, nou: "" },
      pasi: bare(c.creier.pasi),
      rest: bare(c.creier.rest),
    },
  };
}
function hCardHtml(card, { chips = true, poze = null, continua = false } = {}) {
  const c = fOther(card),
    slug = c.ref.split("/")[1];
  return `<div class="fisa" data-stare="${esc(c.stare)}">
${fNewHtml(c, poze, continua)}
${c.prinde ? `<section class="prinde"><h3 class="k">De ce prinde</h3><p>${esc(fEnd(c.prinde.t))}</p>${fLege(c.prinde.lege)}</section>` : ""}
${c.stiut.length ? `<section class="stiut"><h3 class="k">De știut</h3>${c.stiut.map((t) => `<p>${esc(t)}</p>`).join("")}</section>` : ""}
${fList("Ce schimbi acum", "mana", c.numar || [])}
${fList("Ce repari la fișierul video", "mana", c.fisier || [])}
${fNesalvat.get(c.ref) ? `<p class="warn" role="status">${esc(hUp(hDot(fNesalvat.get(c.ref))))}</p>` : ""}
${fAskHtml(c)}
${fBrainHtml(c, poze)}
${fList("Și mai tare, cu mâna ta", "mana", c.mana)}
${fList("Asta ai făcut bine", "bine", c.bun)}
${c.scos.length ? `<p class="small scos">N-au mai intrat: ${esc(c.scos.map((t) => `„${t}”`).join(", "))}. Vrei vreuna înapoi? Scrie-mi.</p>` : ""}
${c.taie?.de_la && c.taie.pana_la ? `<p class="small scos">Poți tăia fără să pierzi nimic: propozițiile ${esc(c.taie.de_la)}–${esc(c.taie.pana_la)}.${c.taie.de_ce ? ` ${esc(hUp(hDot(c.taie.de_ce)))}` : ""}</p>` : ""}
${chips && !c.half ? hJobsHtml(hSrcCard(c)) : ""}
${chips && c.intrebari.length ? `<div class="chips" role="group" aria-label="Întreabă-mă"><span class="small">Întreabă-mă:</span>${c.intrebari.map((q) => `<button type="button" data-h-ask="${esc(q)}" data-h-ref="${esc(c.ref)}">${esc(q)}</button>`).join("")}</div>` : ""}
${c.tot ? `<div class="row"><button type="button" class="ghost" data-open="${esc(slug)}">Vezi tot</button></div>` : c.de_unde ? `<p class="small">A trecut prin Nous în altă parte: ${esc(c.de_unde)}.</p>` : ""}
</div>`;
}
/* ---------- ce se apasă ---------- */
/* Un răspuns de pe fișă intră în text, regulile se numără din nou, iar documentul se salvează ca la o bifă. */
async function fSend(ref, k, said, skip = false) {
  const doc = hDocOf(ref);
  if (!doc) return;
  let x = { spune: "" };
  /* ca fișa: din ce e stricat în document nu se socotește nimic */
  const next = hTidy(adClone(doc));
  if (S.running) x = { no: "După ce termin ce e în lucru." };
  else if (skip) next.analysis.rewrite.skip = [...(next.analysis.rewrite.skip || []), k];
  else x = fApply(next, k, said);
  fSpus.set(ref, x.no || x.spune || "");
  if (!x.no) {
    putRulesR(next);
    adRescore(next);
    await adChange(doc, { price: next.price, confirm: next.confirm, analysis: next.analysis });
    if (S.flash?.slug === doc.slug) fNesalvat.set(ref, S.flash.m);
    else fNesalvat.delete(ref);
  }
  renderHome();
}
/* Poza adusă mai aproape: produsul cam cât jumătate din cadru. Nu se schimbă nimic în ea, doar ce e în jur iese. */
async function fCrop(src, box, side = 1080) {
  const img = await createImageBitmap(await (await fetch(src)).blob()),
    [l, t, r, b] = box.map((v) => Math.min(100, Math.max(0, v)) / 100),
    s = Math.min(Math.max((r - l) * img.width, (b - t) * img.height) * 1.7, img.width, img.height),
    keep = (at, all) => Math.min(Math.max(at - s / 2, 0), all - s),
    c = Object.assign(document.createElement("canvas"), { width: side, height: side });
  c.getContext("2d").drawImage(
    img,
    keep(((l + r) / 2) * img.width, img.width),
    keep(((t + b) / 2) * img.height, img.height),
    s,
    s,
    0,
    0,
    side,
    side,
  );
  return new Promise((ok) => c.toBlob(ok, "image/jpeg", 0.92));
}
/* se cheamă după fiecare desenare a fișei */
function fCrops(root = document) {
  /* înălțimea pozei se știe abia după ce s-a încărcat, iar lățimea se schimbă când se întoarce telefonul */
  for (const box of root.querySelectorAll(".ochi:not([data-gata])")) {
    box.dataset.gata = "";
    new ResizeObserver(() => fApart(box)).observe(box);
  }
  for (const img of root.querySelectorAll("img[data-f-cutie]")) {
    const box = img.dataset.fCutie.split(",").map(Number);
    delete img.dataset.fCutie;
    fCrop(img.src, box)
      .then((b) => (img.src = URL.createObjectURL(b)))
      .catch(() => {
        /* fără poză tăiată nu e nimic de salvat */
        img.closest(".noua")?.querySelector("[data-f-poza]")?.remove();
        img.closest("figure").remove();
      });
  }
}

/* fișa, ca text: din ea răspunde chatul la „de ce ai scos −40%?” */
function hCardText(c) {
  const v = c.noua,
    B = c.creier,
    law = (l) => (l ? ` (legea „${l.t}”, ${l.w}) [lege:${l.id}]` : ""),
    list = (title, L) => (L?.length ? `${title}:\n${L.map((t) => `- ${t}`).join("\n")}` : "");
  return [
    `„${c.nume}”, ${c.felul || "material"}.`,
    v
      ? `${v.titlu.toUpperCase()}:\n${(v.rows || [])
          .filter((r) => r.poza)
          .map((r) => `[scris pe poză] ${r.t}\n`)
          .join(
            "",
          )}${v.copie}${v.film?.final ? `\n\nULTIMELE CUVINTE:\n${v.film.final}` : ""}${v.own ? "\n(a câștigat textul omului)" : ""}`
      : "",
    list(
      "ALTE VARIANTE",
      (v?.alte || []).map((x) => x.copie.replace(/\n/g, " / ")),
    ),
    c.prinde ? `DE CE PRINDE: ${c.prinde.t}${law(c.prinde.lege)}` : "",
    list("DE ȘTIUT (risc de lege)", c.stiut),
    c.intreb ? `ÎNCĂ NEAFLAT DE LA OM: ${c.intreb.q}` : "",
    B
      ? `CE FACE CREIERUL ACUM, cu textul lui:\n${[...B.pasi, ...B.rest].map((x) => `${x.nr ? `${x.nr}.` : "-"} ${x.unde ? `${x.unde}: ` : ""}${x.ce}${x.fiindca ? `, fiindcă ${x.fiindca}` : ""}${law(x.lege)}.${x.nou ? ` ${x.tine || (x.mana ? "Ca să ajungă la el" : "În varianta nouă")}: ${lowFirst(x.nou)}.` : ""}`).join("\n")}${B.ramane.acum ? `\n${B.cand} îi rămâne: „${B.ramane.acum}”${B.ramane.nou ? `; cu varianta nouă: „${B.ramane.nou}”` : ""}.` : ""}`
      : "",
    list("DE FĂCUT DE MÂNA LUI", c.mana),
    list("DE REPARAT LA FIȘIERUL VIDEO (măsurat de pagină)", c.fisier),
    list("A FĂCUT DEJA BINE", c.bun),
    list("N-AU MAI INTRAT ÎN VARIANTA NOUĂ", c.scos),
  ]
    .filter(Boolean)
    .join("\n\n");
}
