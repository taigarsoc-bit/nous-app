/* ---------- carnetul: ce am postat, ce mă așteptam, ce a ieșit ---------- */
/* Nicio lege nu desparte singură ce merge de ce nu merge; la un om anume se vede numai din postările lui. Aici fiecare postare
   are un rând: începutul textului, întrebarea din el, mișcările pe care se sprijină, rețeaua, ziua, pariul scris dinainte și
   cifra venită după. Totul se face fără AI: pagina citește, compară și numără.
   Stă în partea numai a omului (data/users/<el>/), câte un document pe lună: carnet-2026-12, apoi carnet-2026-12-2 când primul
   s-a umplut; „carnet” ține frazele pe care și le păstrează. Nu e „Ce a trecut” și nu sunt analizele clipurilor: când rândul
   vine de la un clip analizat, ține doar numele lui (ref), iar cifra scrisă deja acolo se citește de acolo.
   Un rând = { id, la: când a fost scris, zi: ziua postării, retea, nume, text, q: întrebarea, mut: [mișcări din arsenal],
     legi: [legi], at: de sub ce text a pornit, ref, u: cât făcea de obicei atunci, pariu: { a, b, la }, dev: { n, la } cifra
     dinainte de o săptămână, fin: { n, la } cifra de la o săptămână încolo, tac: true = nu mai întreba }. */
const CAR = {
  doc: 200000 /* octeți într-un document */,
  vine: 200 /* octeți lăsați liberi la fiecare rând: pariul și cifrele se scriu mai târziu, în același document */,
  randuri: 1000 /* câte intră în socoteală */,
  text: 600,
  zile: [2, 7] /* când întreabă cum a mers */,
  sapt: 6 /* din a câta zi cifra e cea de o săptămână */,
  stai: 15000 /* cât se așteaptă o scriere, în milisecunde */,
  uita: 45 /* după atâtea zile nu mai întreabă */,
  pariuri: 10,
  miscari: 30,
  cinci: 5 /* sub atâtea cu mișcarea sau fără ea nu se compară */,
  sir: 6 /* cuvinte la rând */,
};
S.car = { cale: "", L: [], semne: [], form: new Map(), cate: 20, v: 0 };
/* vine = s-a aflat dacă există un carnet; până atunci nu se spune că lipsește */
S.car.vine = new Promise((r) => (S.car.gata = () => r((S.car.stiut = true))));
const CAR_NU = "Aici nu am unde să țin carnetul, deci nu se păstrează nimic. Merge pe claude.ai.",
  CAR_TARZIU = "Carnetul nu răspunde acum, deci n-am scris nimic. Mai trimite-mi o dată mesajul.";

/* ---------- zile și numere ---------- */
const carZiua = (z) => {
  const [y, m, d] = z.split("-").map(Number);
  return new Date(y, m - 1, d);
};
const carIso = (d) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const carPlus = (z, n) => {
  const d = carZiua(z);
  d.setDate(d.getDate() + n);
  return carIso(d);
};
const carIntre = (a, b) => Math.round((carZiua(b) - carZiua(a)) / 864e5);
const carOra = (la) => {
  const d = new Date(la);
  return isNaN(d)
    ? ""
    : `${hWhen(carIso(d))}, ${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
};
const carNumeRetea = (k) => PUB_RETELE.find((x) => x[0] === k)?.[1] || "";
const carRetea = (text) => {
  const f = foldA(text);
  return /linkedin/.test(f)
    ? "linkedin"
    : /pinterest/.test(f)
      ? "pinterest"
      : /\btt\b/.test(f)
        ? "tiktok"
        : hcRetea(f);
};
const carPe = (k) => (carNumeRetea(k) ? ` pe ${carNumeRetea(k)}` : "");
/* „2.000–5.000”, „peste 10.000”, „sub 500” */
const carPariu = ({ a, b }) =>
  b == null ? `peste ${hnRo(a)}` : a ? `${hnRo(a)}–${hnRo(b)}` : `sub ${hnRo(b)}`;

/* ---------- un rând, citit din bază: doar ce are forma așteptată ---------- */
function carRow(x) {
  if (!isObj(x)) return null;
  const nr = (n) => (Number.isFinite(n) && n >= 0 && n <= 1e10 ? Math.round(n) : null),
    id = /^[\w-]{4,40}$/.test(x.id || "") ? x.id : "",
    zi = /^\d{4}-\d\d-\d\d$/.test(x.zi || "") && carIso(carZiua(x.zi)) === x.zi ? x.zi : "",
    nume = hStr(x.nume, 80).trim(),
    la = (v) => (typeof v === "string" && !isNaN(Date.parse(v)) ? v.slice(0, 30) : ""),
    cifra = (v) => (isObj(v) && nr(v.n) != null ? { n: nr(v.n), la: la(v.la) } : null),
    ids = (L, ok) => [...new Set(Array.isArray(L) ? L : [])].filter(ok).slice(0, 6);
  if (!id || !zi || !nume) return null;
  const P = isObj(x.pariu) ? x.pariu : null,
    [a, b] = [nr(P?.a), nr(P?.b)],
    full = {
      retea: carNumeRetea(x.retea) ? x.retea : "",
      text: hStr(x.text, CAR.text),
      q: hStr(x.q, 160).trim(),
      mut: ids(x.mut, (k) => arsById.has(k)),
      legi: ids(x.legi, (k) => typeof k === "string" && /^[a-z0-9-]{2,90}$/.test(k)),
      at: hStr(x.at, 300),
      ref: /^(?:clips|films|ads)\/\S+$/.test(x.ref || "") ? x.ref.slice(0, 300) : "",
      u: nr(x.u) || null,
      pariu: a != null && (b == null || b >= a) && la(P.la) ? { a, b, la: la(P.la) } : null,
      dev: cifra(x.dev),
      fin: cifra(x.fin),
      tac: x.tac === true,
    };
  return {
    id,
    la: la(x.la),
    zi,
    nume,
    ...Object.fromEntries(
      Object.entries(full).filter(([, v]) => (Array.isArray(v) ? v.length : v)),
    ),
  };
}
const carOrdine = (L) =>
  L.sort((x, y) => y.zi.localeCompare(x.zi) || String(y.la).localeCompare(String(x.la)));
const CAR_DOC = /^carnet-\d{4}-\d\d(?:-\d+)?$/;
/* docs = [numele documentului, ce e în el] */
function carIa(docs) {
  const all = new Map();
  let semne = [];
  for (const [doc, d] of docs)
    if (doc === "carnet")
      semne = (Array.isArray(d?.semne) ? d.semne : []).filter((x) => typeof x === "string");
    else if (CAR_DOC.test(doc))
      for (const r of hObjs(d?.randuri).map(carRow).filter(Boolean)) all.set(r.id, { ...r, doc });
  Object.assign(S.car, { L: carOrdine([...all.values()]), semne, v: S.car.v + 1 });
}
const carOf = (id) => S.car.L.find((r) => r.id === id) || null;

/* ---------- păstrarea ---------- */
async function carStart() {
  const id = S.db && (await S.user?.id?.().catch(() => ""));
  if (!id) {
    S.car.gata();
    return carDesen();
  }
  S.car.cale = `data/users/${id}`;
  S.db.collection(S.car.cale).onSnapshot(
    (s) => {
      carIa(s.docs.map((d) => [d.id, d.data()]));
      S.car.gata();
      carDesen();
    },
    () => {
      /* o bază mai veche nu are partea asta: pagina merge la fel, fără carnet */
      S.car.cale = "";
      S.car.gata();
      carDesen();
    },
  );
}
/* Scrierile merg una după alta, iar documentul se citește din nou înainte: ce s-a pus de pe alt ecran nu se pierde. */
let carCoada = Promise.resolve();
/* O bază care tace nu ține pagina în loc și nici scrierile de după; ce ajunge totuși mai târziu se vede din ce trimite ea. */
const carPeRand = (run) => {
  const now = carCoada.then(() => {
    let ceas;
    const stop = new Promise(
      (_, no) => (ceas = setTimeout(() => no({ message: "baza nu răspunde" }), CAR.stai)),
    );
    return Promise.race([run(), stop]).finally(() => clearTimeout(ceas));
  });
  carCoada = now.catch(() => {});
  return now;
};
const carSchimba = (doc, change) =>
  carPeRand(async () => {
    if (!S.car.cale) throw { message: CAR_NU };
    const ref = S.db.doc(`${S.car.cale}/${doc}`),
      s = await ref.get(),
      had = hObjs(s.exists ? s.data().randuri : [])
        .map(carRow)
        .filter(Boolean),
      /* citit din memoria aparatului, documentul poate fi mai vechi decât ce e deja pe ecran */
      seen = s.metadata?.fromCache
        ? S.car.L.filter((r) => r.doc === doc && !had.some((x) => x.id === r.id)).map(carRow)
        : [],
      randuri = change([...had, ...seen])
        .map(carRow)
        .filter(Boolean);
    if (randuri.length) await ref.set({ randuri, data: new Date().toISOString() });
    else await ref.delete();
    S.car.L = carOrdine([
      ...S.car.L.filter((r) => r.doc !== doc),
      ...randuri.map((r) => ({ ...r, doc })),
    ]);
    S.car.v++;
    carDesen();
  });
/* documentul lunii în care se scrie; unul plin rămâne cum e, iar scrisul trece în următorul */
function carDocPentru(row) {
  const luna = `carnet-${row.la.slice(0, 7)}`,
    size = (x) => new Blob([JSON.stringify(x)]).size;
  for (let k = 1; ; k++) {
    const doc = k > 1 ? `${luna}-${k}` : luna;
    const had = S.car.L.filter((r) => r.doc === doc);
    if (size(had) + size(row) + (had.length + 1) * CAR.vine < CAR.doc) return doc;
  }
}
async function carAdauga(x) {
  const now = new Date().toISOString(),
    G = carGrup(x.retea).filter((r) => r.zi <= x.zi),
    row = carRow({
      ...x,
      id: `r${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`,
      la: now,
      /* cât făcea de obicei în ziua aceea; ce spune chiar el are întâietate */
      u: x.u || (G.length > 2 ? median(G.slice(0, 10).map(carN)) : null),
      ...(x.pariu ? { pariu: { ...x.pariu, la: now } } : {}),
    });
  await carSchimba(carDocPentru(row), (L) => [...L, row]);
  return row;
}
const carAltfel = (r, more) =>
  carSchimba(r.doc, (L) => L.map((x) => (x.id === r.id ? { ...x, ...more(x) } : x)));
const carCand = (r, now = today()) => (carIntre(r.zi, now) >= CAR.sapt ? "fin" : "dev");
const carPuneCifra = (r, n) =>
  carAltfel(r, () => ({ [carCand(r)]: { n, la: new Date().toISOString() } }));
/* pariul se scrie o singură dată, cel târziu a doua zi după postare și cât nu se știe nicio cifră */
const carSePoatePariu = (r) =>
  !r.pariu && !carCifre(r).dev && !carCifre(r).fin && carIntre(r.zi, today()) <= 1;
const carPunePariu = (r, p) =>
  carAltfel(r, (x) => (x.pariu ? {} : { pariu: { ...p, la: new Date().toISOString() } }));
const carSterge = (r) => carSchimba(r.doc, (L) => L.filter((x) => x.id !== r.id));
const carSemn = (fraza) =>
  carPeRand(async () => {
    if (!S.car.cale) throw { message: CAR_NU };
    const ref = S.db.doc(`${S.car.cale}/carnet`),
      s = await ref.get(),
      had = s.exists && Array.isArray(s.data().semne) ? s.data().semne : [];
    S.car.semne = [...new Set([...had, ...S.car.semne, simplu(fraza).slice(0, 300)])].slice(-100);
    await ref.set({ semne: S.car.semne });
    S.car.v++;
    carDesen();
  });

/* ---------- socoteala ---------- */
/* Cifra unui clip analizat aici, venită deja la analiza lui, nu se scrie a doua oară: se ia de acolo. E numai „Pentru tine”, pe
   TikTok, deci nu se pune la un loc cu vizualizările toate, scrise de om. */
function carCifre(r) {
  const c =
      r.retea === "tiktok" && r.ref?.startsWith("clips/")
        ? hObjs(S.clips).find((x) => `clips/${x.slug}` === r.ref)
        : null,
    of = (x) => (x ? { n: Math.round(fnum(x.fy)), clip: true } : null);
  return { dev: r.dev || of(c && h48(c)), fin: r.fin || of(c && d7(c)) };
}
const carN = (r) => carCifre(r).fin.n;
/* postările cu cifra de o săptămână, dintr-o singură rețea și numărate la fel, cele mai noi întâi */
const carGrup = (retea, clip = false) =>
  retea
    ? S.car.L.slice(0, CAR.randuri).filter((r) => {
        const f = r.retea === retea && carCifre(r).fin;
        return f && !!f.clip === clip;
      })
    : [];
/* cât făcea omul de obicei în jurul zilei aceleia: mijlocul celor mai apropiate zece, fără ea */
function carObisnuit(r, G = carGrup(r.retea, !!carCifre(r).fin?.clip)) {
  const at = G.indexOf(r),
    from = at < 0 ? G.filter((x) => x.zi > r.zi).length : at,
    near = G.map((x, i) => [x, Math.abs(i - from)])
      .filter(([x]) => x.id !== r.id)
      .sort((x, y) => x[1] - y[1])
      .slice(0, 10);
  return near.length > 2 ? median(near.map(([x]) => carN(x))) : r.u || null;
}
const carLa = (n, { a, b }) => (n < a ? "sub" : b != null && n > b ? "peste" : "in");
/* un pariu scris la mai mult de o zi după postare a putut vedea deja cifrele */
const carPariuBun = (r) =>
  !!r.pariu && carIntre(r.zi, carIso(new Date(r.pariu.la))) <= 1 && !!carCifre(r).fin;
function carPariuri(L = S.car.L.slice(0, CAR.randuri)) {
  const all = L.filter(carPariuBun).map((r) => carLa(carN(r), r.pariu)),
    of = (k) => all.filter((x) => x === k).length;
  return { n: all.length, da: of("in"), sub: of("sub"), peste: of("peste") };
}
/* Ce mișcări au postările care au ieșit peste obișnuitul lor. Se compară pe locuri, nu pe vizualizări, ca una uriașă să nu
   hotărască singură. Se caută printre multe mișcări deodată, iar una din ele iese mereu în față și din noroc: de aceea se
   amestecă rezultatele de mii de ori și se numără cât de des cea mai bună dintre TOATE arată la fel de departe. */
function carMiscari(G, grupe = 1) {
  /* un rând fără mișcări scrise nu înseamnă o postare fără ele, deci nu intră */
  const L = G.filter((r) => r.mut?.length).map((r) => [
      r,
      Math.log10(Math.max(carN(r), 1) / Math.max(carObisnuit(r, G) || 1, 1)),
    ]),
    n = L.length,
    ids = [...new Set(L.flatMap(([r]) => r.mut))]
      .map((id) => ({ id, cu: L.flatMap(([r], i) => (r.mut.includes(id) ? [i] : [])) }))
      .filter((m) => m.cu.length >= CAR.cinci && n - m.cu.length >= CAR.cinci);
  if (n < CAR.miscari || !ids.length) return { n, M: [], cate: ids.length };
  const y = L.map((x) => x[1]),
    r = rng(7),
    ori = n > 300 ? 1000 : 4000,
    M = [];
  /* Mișcările vin des împreună: una fără niciun rost ar părea bună numai fiindcă stă lângă cea bună. După ce iese una, efectul ei
     se scade din toate, iar restul se judecă din nou, cu ce a rămas. */
  while (M.length < 3) {
    const loc = rank(y),
      z = ({ cu }, R) => {
        let s = 0;
        for (const i of cu) s += R[i];
        return (
          (s - (cu.length * (n + 1)) / 2) / Math.sqrt((cu.length * (n - cu.length) * (n + 1)) / 12)
        );
      },
      top = ids
        .filter((m) => !M.some((x) => x.id === m.id))
        .map((m) => ({ ...m, z: z(m, loc) }))
        .sort((a, b) => Math.abs(b.z) - Math.abs(a.z))[0];
    if (!top) break;
    const R = loc.slice(),
      far = Math.abs(top.z) - 1e-9;
    let hit = 0;
    for (let k = 0; k < ori; k++) {
      for (let i = n - 1; i > 0; i--) {
        const j = Math.floor(r() * (i + 1));
        [R[i], R[j]] = [R[j], R[i]];
      }
      hit += ids.some((m) => Math.abs(z(m, R)) >= far);
    }
    const cu = new Set(top.cu),
      med = (yes) => median(y.filter((_, j) => cu.has(j) === yes)),
      dif = med(true) - med(false),
      few = Math.min(cu.size, n - cu.size),
      p = Math.min(1, (grupe * (hit + 1)) / (ori + 1)),
      fel =
        few >= HC_PARTE.sigur && p <= HC_PARTE.pSigur ? "sigur" : p <= HC_PARTE.pPare ? "pare" : "";
    if (!fel) break;
    M.push({
      id: top.id,
      cu: cu.size,
      fara: n - cu.size,
      p,
      fel,
      bine: top.z > 0,
      ori: 10 ** Math.abs(dif),
    });
    for (const i of cu) y[i] -= dif;
  }
  return { n, cate: ids.length, s: hcSar([L.map(([x]) => carN(x))]), M };
}
/* „Începe în mijlocul încurcăturii, la prezent”; una lungă se oprește la o virgulă */
const carMiscare = (id) => {
  const v = (arsById.get(id)?.miscare || "").split(/[.:;](?=\s|$)/)[0].replace(/[„”]/g, ""),
    at = v.length > 85 ? v.slice(0, 85).lastIndexOf(",") : -1;
  return at > 35 ? v.slice(0, at) : v;
};

/* ---------- ce a mai pus: aceeași idee, aceleași vorbe ---------- */
const CAR_SACI = new WeakMap();
const carSac = (r) => {
  if (!CAR_SACI.has(r))
    CAR_SACI.set(
      r,
      radacini(`${r.nume} ${r.q || ""} ${r.text || ""}`).filter((w) => w.length > 2),
    );
  return CAR_SACI.get(r);
};
/* rândurile pornite din discuția de pe ecran sunt chiar textul ăsta sau o variantă a lui */
const carAici = (r, at) => {
  const n = String(r.at || "").split(":")[0];
  return (
    r.at === at ||
    (typeof H !== "undefined" && !!n && H.talk?.mesaje.some((m) => String(m.n) === n))
  );
};
/* Seamănă cu una dintre ultimele două sute? Vorbele care apar la o treime din postările lui („pâine”, la un brutar) nu spun
   nimic despre care e care. */
function carSeamana(x) {
  const L = S.car.L.slice(0, 200).filter((r) => !carAici(r, x.at)),
    all = S.car.L.slice(0, 200),
    des = new Map();
  for (const r of all) for (const w of carSac(r)) des.set(w, (des.get(w) || 0) + 1);
  const rar = (w) => all.length < 6 || des.get(w) <= all.length / 3,
    A = radacini(`${x.nume || ""} ${x.q || ""} ${x.text || ""}`).filter((w) => w.length > 2);
  let best = null;
  for (const r of L) {
    const B = carSac(r),
      both = comune(A, B).filter((w) => !des.has(w) || rar(w)),
      size = Math.min(A.length, B.length),
      s = size > 4 && both.length > 3 ? both.length / size : 0,
      [qa, qb] = [x.q, r.q].map((q) => radacini(q || "").filter((w) => w.length > 2)),
      sq = comune(qa, qb).filter((w) => !des.has(w) || rar(w)).length,
      q = sq > 1 ? sq / Math.max(qa.length, qb.length) : 0,
      fit = Math.max(s / 0.28, q / 0.6);
    if (fit >= 1 && !(best?.fit >= fit)) best = { r, fit };
  }
  return best?.r || null;
}
const carVorbe = (text) =>
  [...String(text).matchAll(/[\p{L}\p{N}]+/gu)].map((m) => ({
    w: simplu(m[0]),
    a: m.index,
    b: m.index + m[0].length,
  }));
/* toate șirurile de câte șase cuvinte: la un text lung se caută numai de unde începe unul comun */
const carSase = (W) => {
  const out = [];
  for (let i = 0; i + CAR.sir <= W.length; i++) out.push(W.slice(i, i + CAR.sir).join(" "));
  return out;
};
const CAR_CUVINTE = new WeakMap();
const carCuvinte = (r) => {
  /* carnetul ține doar începutul: ultimul cuvânt poate fi tăiat la mijloc */
  if (!CAR_CUVINTE.has(r))
    CAR_CUVINTE.set(
      r,
      carVorbe(r.text.replace(/\S*…$/, "")).map((x) => x.w),
    );
  return CAR_CUVINTE.get(r);
};
/* șirurile de șase cuvinte sau mai multe care au mai fost într-un text din carnet */
function carFraze(text, at = "") {
  const T = carVorbe(text),
    W = T.map((x) => x.w),
    unde = new Map(),
    sig = [
      ...S.car.semne,
      ...(Array.isArray(labCfg().signature) ? labCfg().signature : []).map(simplu),
    ].filter(Boolean),
    out = [];
  carSase(W).forEach((g, i) => (unde.has(g) ? unde.get(g).push(i) : unde.set(g, [i])));
  for (const r of S.car.L.slice(0, CAR.randuri)) {
    if (!r.text || carAici(r, at)) continue;
    const R = carCuvinte(r),
      from = [...new Set(carSase(R))].flatMap((g) => unde.get(g) || []).sort((a, b) => a - b),
      L = [];
    if (!from.length) continue;
    const old = ` ${R.join(" ")} `;
    let done = 0;
    for (const i of from) {
      if (i < done) continue;
      let j = i + CAR.sir;
      while (j < W.length && old.includes(` ${W.slice(i, j + 1).join(" ")} `)) j++;
      const said = W.slice(i, j).join(" ");
      if (!sig.some((s) => s.includes(said) || said.includes(s)))
        L.push({ fraza: text.slice(T[i].a, T[j - 1].b).replace(/\s+/g, " "), n: j - i, r });
      done = j;
    }
    /* același text, pus din nou: nu e o frază repetată */
    if (L.reduce((s, x) => s + x.n, 0) > 0.6 * T.length) return [];
    out.push(...L);
  }
  const seen = new Set();
  return out
    .sort((x, y) => y.n - x.n)
    .filter((x) => !seen.has(simplu(x.fraza)) && seen.add(simplu(x.fraza)))
    .slice(0, 2);
}

/* ---------- de unde pornește un rând: un text scris aici, o idee, o fișă, o tăietură ---------- */
/* „[se vede: o oglindă]” e pentru cine filmează, nu face parte din vorbe */
const carSpusele = (text) =>
  String(text || "")
    .replace(/\[[^\]]*\]/g, "\n")
    .trim();
const carQ = (text) =>
  carSpusele(text)
    .split(/(?<=[.!?…])\s+|\n+/)
    .map((s) => s.trim())
    .find((s) => /\?["”]?$/.test(s) && words(s).length > 2 && s.length <= 160) || "";
/* primele vorbe ale textului: după ele își recunoaște omul postarea */
const carTitlu = (text) => {
  const s = hTitle(
    (carSpusele(text) || String(text || "")).split(/(?<=[.!?…])\s+|\n+/)[0] || "",
    200,
  );
  return s.length <= 60 ? s : `${s.slice(0, 58).replace(/\s+\S*$/, "")}…`;
};
function carDinFisa(ref) {
  const c = hCardOf(ref),
    d = c && hDocOf(ref),
    src = c && hSrcCard(c);
  if (!c) return null;
  const A = hA(d),
    hits = A.rewrite?.main?.hits || A.rewrite?.hits || A.open?.main?.hits || [];
  return {
    at: `fisa:${ref}`,
    ref,
    fel: src?.fel || c.fel,
    nume: c.nume,
    text: src?.text || hSource(d) || "",
    mut: c.noua?.own ? [] : hits,
    legi: [c.prinde?.lege?.id, ...(c.creier?.pasi || []).map((p) => p.lege?.id)].filter(Boolean),
  };
}
function carDinMesaj(m, k = "0") {
  if (/^i\d+$/.test(k)) {
    const x = m?.idei?.alese[+k.slice(1)];
    return (
      x && {
        at: `${m.n}:${k}`,
        fel: m.idei.want.de,
        nume: carTitlu(x.idee),
        q: x.asteapta,
        text: [x.idee, x.prima, x.apoi].filter(Boolean).join("\n"),
      }
    );
  }
  const W = m?.scris && hWroteAll(m.scris)[+k],
    x = W ? { ...hSrcWrote(m, +k), nume: "" } : hSrcOut(m, +k);
  return x?.text
    ? { ...x, fel: x.fel, mut: W ? W.hits : x.mut, nume: x.nume || carTitlu(x.text) }
    : null;
}
/* locurile goale le-a umplut omul înainte să posteze; ce a pus în ele nu se știe */
const carCurat = (x) => {
  const text = x.text.replace(/\[\s*de (?:completat|verificat)[^\]]*\]/gi, "…");
  return { ...x, text, q: x.q || carQ(text) };
};
/* totul la un loc, cum intră în rând */
function carDin(at) {
  const x = at.startsWith("fisa:")
    ? carDinFisa(at.slice(5))
    : carDinMesaj(hTurnOf(at.split(":")[0]), at.split(":")[1]);
  if (!x) return null;
  return carCurat(x);
}
/* „clipul cu ușa” poate fi scris aici acum o clipă, alaltăieri sau analizat luna trecută */
function carSursa(t, nume) {
  if (typeof H === "undefined") return null;
  const Q = carCheie(nume),
    here = hPrev(t),
    old = Q.length ? H.talks.filter((x) => x.id !== H.talk?.id).flatMap((x) => x.mesaje) : [];
  for (const m of [...here].sort((a, b) => b.n - a.n).concat(old.sort((a, b) => b.n - a.n))) {
    const L = m.scris
        ? hWroteAll(m.scris).map((_, k) => carDinMesaj(m, String(k)))
        : m.idei
          ? m.idei.alese.map((_, k) => carDinMesaj(m, `i${k}`))
          : m.doc
            ? [carDinFisa(m.doc)]
            : m.treaba && m.treaba.fel !== "carnet"
              ? [0, 1, 2, 3, 4].map((k) => carDinMesaj(m, String(k)))
              : [],
      x = L.find((y) => y?.text && (!Q.length || carAre(Q, `${y.nume} ${y.text}`)));
    if (x) return carCurat(x);
  }
  if (!Q.length) return null;
  const d = [...hObjs(S.clips), ...hObjs(S.films), ...hObjs(S.ads)]
    .filter((x) => isObj(x.analysis) && carAre(Q, `${x.title || ""} ${x.name || ""}`))
    .sort((a, b) => String(b.day || "").localeCompare(String(a.day || "")))[0];
  return d ? carDin(`fisa:${hCol(d)}/${d.slug}`) : null;
}

/* ---------- vorbele omului ---------- */
const CAR_LUCRU =
  "clipul?|reel(?:ul)?|short(?:ul)?|postarea?|video(?:ul)?|filmul|filmulet(?:ul)?|poza|pozele|carusel(?:ul)?|episodul|story(?:-?ul)?";
const CAR_COMUN = new Set(
  radacini(
    "clip clipul reel reelul short shortul postare postarea video videoul film filmulet poza pozele carusel caruselul episodul story text textul varianta asta aceasta nou noul noua ultimul ultima cel cea prima primul mea meu despre alaltaieri ieri",
  ),
);
const carCheie = (nume) => radacini(nume || "").filter((w) => !CAR_COMUN.has(w));
const carAre = (Q, text) => {
  const B = radacini(text);
  return Q.every((w) => B.some((x) => potrivesc(w, x)));
};
const CAR_AM =
  /(?<!\p{L})(?:(?:l-?\s?|o |le-?\s?)?am(?: si| deja| tocmai)? (postat|publicat|urcat|incarcat|bagat|pus)(?:\s?-\s?(o|l|le)(?!\p{L}))?|(?:o |il |le )?(postez|public|urc|pun)(?:\s?-\s?(o|l|le)(?!\p{L}))?)(?!\p{L})/u;
const CAR_TRECE =
  /(?<!\p{L})(?:trece|treci|noteaza|pune|adauga|scrie)(?:\s?-\s?(?:o|l|le|mi))?(?: si)? in carnet(?!\p{L})\s*:?/u;
const CAR_ASTEPT =
  /(?<!\p{L})(?:ma astept(?: (?:la|sa (?:faca|aiba|iasa|prinda|ajunga la)))?|sper (?:la|sa (?:faca|aiba|prinda|ajunga la))|cred ca (?:o sa |va )?(?:faca|face|ajunga|ajunge|aiba|are|iasa|iese|prinda|prinde)|(?:pun |fac )?pari(?:ez|ul|u)(?: (?:pe|e))?|zic (?:ca )?(?:face|o sa faca|vreo|cam)|estimez|as zice)(?!\p{L})/u;
/* vrea altceva: un sfat, un text, bani de reclamă, povestește cine l-a sunat, sau pe cine a pierdut */
const CAR_ALTCEVA =
  /\?|\b(?:murit|moare|mort|moart[ea]|inmormant\w*|deces\w*|doliu|adio|testament\w*)\b|\b(?:in|pe) (?:drive|cloud|stick|calculator|laptop)\b|\bde ce\b|\bcum (?:fac|sa|as|il|o)\b|\bce (?:fac|sa|as|schimb|parere|zici|scriu|pun)\b|\bn-?\s?a[um]?\b|\bnu\b(?! ma astept)|\bnimeni\b|\b(?:scrie|fa|da|zi|spune|ajuta)[ -]m[ia]\b|\b(?:vreau|as vrea)\b|\b(?:lei|ron|euro|buget\w*)\b|\b(?:sunat|comandat|cumparat|vandut|venit|rezervat)\b|\b(?:de obicei|zilnic|in fiecare|ori pe)\b/;
const CAR_ZILE = [
  [/(?<!\p{L})alaltaieri(?: seara| dimineata)?(?!\p{L})/u, () => -2],
  [/(?<!\p{L})(?:ieri(?: seara| dimineata| noapte)?|aseara)(?!\p{L})/u, () => -1],
  [/(?<!\p{L})poimaine(?!\p{L})/u, () => 2],
  [/(?<!\p{L})maine(?: seara| dimineata)?(?!\p{L})/u, () => 1],
  [
    /(?<!\p{L})acum (\d{1,3}|o|doua|trei|patru|cinci|sase) (?:de )?(zi|zile|sapt\p{L}*|lun\p{L}*)(?!\p{L})/u,
    ([, n, k]) =>
      -({ o: 1, doua: 2, trei: 3, patru: 4, cinci: 5, sase: 6 }[n] || +n) *
      (/^s/.test(k) ? 7 : /^l/.test(k) ? 30 : 1),
  ],
  [/(?<!\p{L})saptamana trecuta(?!\p{L})/u, () => -7],
  [/(?<!\p{L})luna trecuta(?!\p{L})/u, () => -30],
  [/(?<!\p{L})(?:azi(?: dimineata)?|astazi|diseara|chiar acum|tocmai|acum)(?!\p{L})/u, () => 0],
];
const CAR_SAPT = "duminica luni marti miercuri joi vineri sambata".split(" ");
/* ziua spusă în text și unde stă ea; f = textul fără diacritice */
function carZi(f, now = today(), viitor = false) {
  for (const [re, days] of CAR_ZILE) {
    const m = re.exec(f);
    if (m) return { zi: carPlus(now, days(m)), a: m.index, b: m.index + m[0].length };
  }
  const at = (m, zi) => ({ zi, a: m.index, b: m.index + m[0].length }),
    d =
      /(?<!\p{L})(?:pe |din |in )?(\d{1,2})(?:[./](\d{1,2})(?:[./](\d{4}))?|\s+(ian|feb|mar|apr|mai|iun|iul|aug|sep|oct|noi|dec)\p{L}*(?:\s+(\d{4}))?)(?![\p{L}\d.,])/u.exec(
        f,
      );
  if (d) {
    const y = +(d[3] || d[5] || now.slice(0, 4)),
      m = d[2]
        ? +d[2]
        : "ian feb mar apr mai iun iul aug sep oct noi dec".split(" ").indexOf(d[4]) + 1,
      on = (an) => carIso(new Date(an, m - 1, +d[1])),
      good = m > 0 && m < 13 && +d[1] > 0 && carZiua(on(y)).getDate() === +d[1];
    /* „pe 28 decembrie”, spus în ianuarie, e anul trecut */
    if (good) return at(d, !d[3] && !d[5] && !viitor && on(y) > now ? on(y - 1) : on(y));
  }
  const s =
    /(?<!\p{L})(?:de |din )?(duminica|luni|marti|miercuri|joi|vineri|sambata)(?: trecuta?)?(?: dimineata| seara)?(?!\p{L})/u.exec(
      f,
    );
  if (s) {
    const far = (carZiua(now).getDay() - CAR_SAPT.indexOf(s[1]) + 7) % 7;
    return at(s, carPlus(now, viitor ? (7 - far) % 7 : -far));
  }
  return null;
}
/* „între 2.000 și 5.000” → [2000, 5000]; „5.000” → jumătate până la dublu; „peste 10.000”, „sub 500”; alt = numără altceva */
function carInterval(text, inainte = "") {
  const N = hcNumere(text),
    L = N.L.filter((x) => !x.u || x.u === "v").map((x) => x.n);
  if (!L.length) return N.L.length ? { alt: true } : null;
  if (L.length > 1) return { a: Math.min(L[0], L[1]), b: Math.max(L[0], L[1]) };
  const peste = /\b(?:peste|mai mult de|cel putin|minim\w*|macar)\b/.test(N.F),
    jos = /\b(?:sub|cel mult|maxim\w*|pana (?:in|la))\b/.test(N.F);
  if (peste && /\bnu\s*$/.test(inainte)) return { a: 0, b: L[0] };
  return peste
    ? { a: L[0], b: null }
    : jos
      ? { a: 0, b: L[0] }
      : { a: Math.round(L[0] / 2), b: L[0] * 2, cam: L[0] };
}
/* ce a rămas din propoziție după ce s-au scos ziua, rețeaua, pariul și verbul: numele postării. Verbul și pariul despart bucăți;
   ziua și rețeaua (lin) stau și în mijlocul numelui: „un clip pe TikTok cu baba” */
function carNume(text, spans) {
  let s = [...text];
  for (const x of spans)
    if (x) for (let i = x.a; i < x.b; i++) s[i] = i === x.a && !x.lin ? "," : " ";
  return (
    s
      .join("")
      .split(/[,;.!?\n]|\s[-–]\s/)
      .map((p) => {
        let q = p.replace(/\s+/g, " ").trim();
        for (let i = 0; i < 4; i++)
          q = q
            .replace(/^(?:și|si|că|ca|iar|pe|la|de|în|in|un|o|:|-)(?=\s|$)\s*/iu, "")
            .replace(/\s*(?<!\p{L})(?:și|si|că|ca|iar|pe|la|de|în|in|cu|azi|:|-)$/iu, "");
        return q;
      })
      .find((p) => /\p{L}{2}/u.test(p)) || ""
  );
}
const carSpan = (m) => m && { a: m.index, b: m.index + m[0].length };
const CAR_RETEA_VORBE =
  /(?<!\p{L})(?:(?:si )?(?:pe |la ))?(?:tik ?tok|insta(?:gram)?|ig|facebook|fb|feisbuc|you ?tube|yt|linkedin|pinterest)(?:-?ul)?(?: reels?| shorts?)?(?!\p{L})|(?<!\p{L})pe (?:reels?|shorts?|tt)(?!\p{L})/u;
/* „3 semne că ai bruxism” e numele clipului: în el nu se caută nici ziua, nici cifra, nici rețeaua */
const CAR_CITAT = /[„“"]([^„“”"\n]{3,90})[”“"]/u;
const carAscunde = (T) => T.replace(CAR_CITAT, (m) => m.replace(/[\p{L}\d?.!]/gu, "_"));
const CAR_AL_CATELEA = /(?<!\p{L})(episodul|partea|numarul|nr\.?|ziua) \d{1,3}(?![.,]?\d)/gu;
/* „am postat clipul cu ușa ieri, mă aștept la 5.000” → { nume, zi, retea, pariu, n }; null când e vorba de altceva */
function carScrieCit(text, now = today()) {
  const all = String(text || "").trim(),
    /* „am postat asta pe TikTok: …textul…” */
    cu = /^([^:\n]{8,160}):\s*(\S[^]{40,})$/.exec(all),
    asta =
      cu &&
      (/\basta\b|ma astept/.test(hcFold(cu[1])) ||
        (/\bcarnet\b/.test(hcFold(cu[1])) && words(cu[2]).length > 25)),
    head = asta ? cu[1] : all;
  if (/\n/.test(head) || words(head).length > 32) return null;
  const T = head.normalize("NFC"),
    citat = CAR_CITAT.exec(T)?.[1].trim(),
    mut = carAscunde(T),
    f = hcFold(mut).replace(CAR_AL_CATELEA, (m) => m.replace(/\d/g, "_"));
  if (f.length !== T.length) return null;
  const trece = CAR_TRECE.exec(f),
    am = CAR_AM.exec(trece ? f.replace(trece[0], " ".repeat(trece[0].length)) : f),
    viitor = !!am?.[3];
  if (!am && !trece) return null;
  const p = CAR_ASTEPT.exec(f),
    pAt = p && p.index - (/(?<!\p{L})nu\s+$/u.exec(f.slice(0, p.index))?.[0].length || 0),
    /* pariul ține până la capătul propoziției lui */
    pEnd =
      p &&
      p.index +
        p[0].length +
        /;|\.(?!\d)|,(?= *(?:l-|o |le-)?am )|$/.exec(f.slice(p.index + p[0].length)).index,
    pariu = p && carInterval(mut.slice(p.index + p[0].length, pEnd), f.slice(0, p.index)),
    rest = p ? f.slice(0, pAt) + " ".repeat(pEnd - pAt) + f.slice(pEnd) : f;
  if (CAR_ALTCEVA.test(rest) || /(?<!\p{L})(?:pe |le )?(?:toate|amandoua)\s*[.!]?\s*$/u.test(rest))
    return null;
  /* „Am postat clipul nou! Intră pe pagină să-l vezi.” le vorbește altora: e o postare, nu un rând de carnet */
  if (
    rest
      .split(/[.!]+\s+/)
      .some(
        (x) =>
          words(x).length > 2 &&
          !CAR_AM.test(x) &&
          !CAR_TRECE.test(x) &&
          !/(?<!\p{L})a (?:facut|ajuns|strans|avut|adunat|prins)(?!\p{L})/u.test(x) &&
          !new RegExp(`^\\s*(?:${CAR_LUCRU})(?!\\p{L})`, "u").test(x),
      )
  )
    return null;
  const pron = !!(am?.[2] || am?.[4]) || /^(?:l|o|il|le)\b/.test(am?.[0].trim() || ""),
    lucru = new RegExp(`(?<!\\p{L})(?:${CAR_LUCRU})(?!\\p{L})`, "u").exec(rest),
    hotarat =
      pron ||
      asta ||
      /(?:ul|ea|ele)$/.test(lucru?.[0] || "") ||
      (lucru?.[0] === "poza" && !/\bo\s+$/.test(rest.slice(0, lucru.index))),
    net = CAR_RETEA_VORBE.exec(rest),
    /* „pe facebook și instagram”: cifrele se țin pe fiecare rețea, deci un rând ține una, iar cealaltă se spune */
    net2 =
      net &&
      CAR_RETEA_VORBE.exec(
        rest.slice(0, net.index) +
          " ".repeat(net[0].length) +
          rest.slice(net.index + net[0].length),
      ),
    /* „am pus copilul la somn”, „am urcat pe munte”: verbele astea spun de o postare doar cu ea lângă ele */
    departe =
      /^(?:pus|pun|urc|urcat|incarcat|bagat)$/.test(am?.[1] || am?.[3] || "") &&
      !net &&
      !pron &&
      (/^poz/.test(lucru?.[0] || "") ? !pariu : true) &&
      !(!/^poz/.test(lucru?.[0] || "") && lucru && lucru.index - am.index - am[0].length < 12),
    zi = carZi(rest, now, viitor);
  if (!trece && departe) return null;
  /* „am postat ceva ieri”: atât, fără să spună ce */
  const taie = (x, m) => (m ? x.slice(0, m.index) + " " + x.slice(m.index + m[0].length) : x),
    ceva =
      /^(?:postat|publicat|bagat)$/.test(am?.[1] || "") &&
      !/[a-z]/.test(
        taie(rest, am)
          .replace(net?.[0] || " ", " ")
          .replace(zi ? rest.slice(zi.a, zi.b) : " ", " ")
          .replace(/(?<!\p{L})(?:ceva|si eu|nou|o chestie)(?!\p{L})/gu, " "),
      );
  if (!trece && !ceva && !(pariu ? lucru || pron || net || asta : hotarat && !viitor)) return null;
  const made =
      /(?<!\p{L})(?:si )?a (?:facut|ajuns la|strans|avut|adunat|prins|luat)(?!\p{L})([^;]*)$/u.exec(
        rest,
      ),
    got = made && hcNumere(mut.slice(made.index, made.index + made[0].length)).L,
    n = got?.length === 1 && (!got[0].u || got[0].u === "v") ? got[0].n : null;
  /* numere care nu și-au găsit locul: „am postat 5 clipuri: 1200, 800…” se judecă la cifre */
  if (hcNumere(rest).L.filter((x) => x.u !== "sec").length > (n == null ? 0 : 1)) return null;
  const when = zi?.zi || now,
    lin = (m) => m && { ...(m.zi ? m : carSpan(m)), lin: true };
  if (carIntre(now, when) > 30 || carIntre(when, now) > 730) return null;
  return {
    nume: cut(
      citat && !(p && T.indexOf(citat) > pAt && T.indexOf(citat) < pEnd)
        ? citat
        : carNume(T, [
            carSpan(trece),
            carSpan(am),
            p && { a: pAt, b: pEnd },
            lin(net),
            lin(net2),
            carSpan(made),
            lin(zi),
            lin(/(?<!\p{L})(?:pe )?la (?:ora )?\d{1,2}(?::\d\d)?(?!\p{L}|\d|[.,]\d)/u.exec(rest)),
          ]),
      60,
    ),
    zi: when,
    retea: carRetea(net?.[0] || (lucru && /reel|short/.test(lucru[0]) ? lucru[0] : "")),
    ...(net2 && carRetea(net2[0]) !== carRetea(net[0]) ? { si: carRetea(net2[0]) } : {}),
    ...(asta ? { text: cu[2].trim() } : {}),
    ...(pariu && !pariu.alt ? { pariu } : {}),
    ...(pariu?.alt ? { alt: true } : {}),
    ...(ceva && /(?<!\p{L})(?:ceva|o chestie)(?!\p{L})/u.test(rest) ? { ceva: true } : {}),
    ...(n == null ? {} : { n: Math.round(n) }),
  };
}
const CAR_A_FACUT =
  /(?<!\p{L})(?:a (?:facut|ajuns (?:la|pe la)|strans|avut|adunat|luat|prins|scos|iesit)|are|e la|s-?\s?a dus la)(?!\p{L})/u;
/* între „a făcut” și cifră, apoi după ea, stau doar vremea, rețeaua și „cam” */
const CAR_LEGA = `(?:cam|vreo|aproape|deja|doar|abia|numai|peste|pana(?: acum| azi)?|pe la|la|in|pe|dupa|de|si|total|acum|azi|ieri|aseara|tiktok|tik tok|tt|insta(?:gram)?|facebook|fb|youtube|yt|linkedin|pinterest|reels?|shorts?|\\d+|zi|zile|zilele|ore|o|saptaman\\w*|luna|luni|prima|primele|doua|trei)`,
  CAR_PANA_LA = new RegExp(`^(?:[\\s,]|${CAR_LEGA}(?!\\p{L}))*$`, "u"),
  CAR_DUPA = new RegExp(
    `^\\s*(?:$|[,.;!]|(?!de(?!\\p{L}))(?:${CAR_LEGA}|${CAR_LUCRU})(?!\\p{L}))`,
    "u",
  );
const CAR_E_BINE =
  /[,;.]?\s*(?:e (?:bine|mult|putin|ok|normal|slab)|cum (?:e|ti se pare)|ce zici)?\s*\?\s*$/u;
/* „clipul cu ușa a făcut 12.000” → { nume, n, retea, zi }; ce are și „de obicei fac 800” e treaba cifrelor */
function carCifraCit(text, now = today()) {
  const T = String(text || "")
    .trim()
    .normalize("NFC");
  if (/\n/.test(T) || words(T).length > 22) return null;
  const f = hcFold(T);
  if (f.length !== T.length || CAR_ASTEPT.test(f) || f.search(HC_OBICEI) >= 0) return null;
  const ask = CAR_E_BINE.exec(f),
    mut = carAscunde(T),
    body = hcFold(ask ? mut.slice(0, ask.index) : mut),
    verb = CAR_A_FACUT.exec(body);
  if (!verb || CAR_ALTCEVA.test(body)) return null;
  const N = hcNumere(mut.slice(0, body.length)),
    v = N.L.filter((x) => x.u === "v"),
    L = v.length ? v : N.L.filter((x) => !x.u);
  /* textul cu numerele din vorbe trecute în cifre are alte locuri, deci numele se caută în el */
  if (L.length !== 1 || N.L.some((x) => ["lei", "o", "c", "pct"].includes(x.u))) return null;
  const F = hcFold(N.T),
    x = L[0],
    zi = carZi(F, now),
    v2 = CAR_A_FACUT.exec(F),
    gata = Math.max(x.gata, x.end);
  /* „are 850 de caractere”, „a luat premiul 1”, „are 3 greșeli”: cifra e a altui lucru, nu câți au văzut */
  if (
    !v2 ||
    x.at < v2.index ||
    !CAR_PANA_LA.test(F.slice(v2.index + v2[0].length, x.at)) ||
    (x.u !== "v" && !CAR_DUPA.test(F.slice(gata)))
  )
    return null;
  const citat = CAR_CITAT.exec(T)?.[1].trim();
  return {
    nume: cut(
      citat ||
        carNume(N.T, [
          carSpan(v2),
          { a: x.at, b: gata },
          carSpan(CAR_RETEA_VORBE.exec(F)),
          /* la 2 zile, în 3 zile: de când e, nu cum îi zice */
          ...N.zile.map((y) => ({ a: y.at, b: Math.max(y.gata, y.end) })),
          zi,
          carSpan(
            /(?<!\p{L})(?:cam|vreo|aproape|deja|pana acum|abia|doar|dupa|in)(?!\p{L})/u.exec(F),
          ),
        ]),
      60,
    ),
    n: Math.round(x.n),
    retea: carRetea(CAR_RETEA_VORBE.exec(F)?.[0] || ""),
    ...(zi && !N.zile.length ? { zi: zi.zi } : {}),
    ult: /(?<!\p{L})ultim(?:ul|a)(?!\p{L})/u.test(F),
    ce: new RegExp(`(?<!\\p{L})(?:${CAR_LUCRU})(?!\\p{L})`, "u").test(F),
    ...(ask ? { intreaba: true } : {}),
  };
}
/* rândurile de care vorbește: după vorbele din nume, după zi sau ultimul pus */
function carGaseste({ nume, retea, zi, ult }) {
  const Q = carCheie(nume),
    L = S.car.L.filter((r) => (!retea || !r.retea || r.retea === retea) && r.zi <= today()),
    gol = (X) => {
      const free = X.filter((r) => !carCifre(r).fin);
      return free.length === 1 ? free : X;
    };
  if (Q.length) {
    const by = (of) => L.filter((r) => carAre(Q, of(r))),
      near = by((r) => r.nume);
    return gol(near.length ? near : by((r) => `${r.nume} ${r.q || ""} ${r.text || ""}`)).slice(
      0,
      5,
    );
  }
  if (zi) return gol(L.filter((r) => r.zi === zi)).slice(0, 5);
  return ult && L.length ? [L[0]] : [];
}
const CAR_VEZI =
    /^(?:(?:hei|nous|te rog|vreau|arata|deschide|vezi|da|copiaza|scoate|unde e|sa vad)(?: mi)? )*(?:carnet|carnetul)(?: (?:meu|de pariuri|de postari|cu postari|te rog))*$/,
  CAR_MERGE =
    /^(?:(?:hei|nous|deci|si|spune mi|zi mi) )*(?:ce|ce fel de (?:postari|clipuri|texte)) (?:imi |mi )?(?:merge|merg|a mers|au mers|prinde|prind|a prins)(?: cel mai bine| de fapt| mai bine)? la (?:mine|noi|publicul meu)(?: (?:cel mai bine|de fapt|acum|pana acum|pe (?:tiktok|tik tok|instagram|insta|facebook|fb|youtube|linkedin|pinterest)))*$|^(?:cat de bine|cum) (?:ghicesc|imi ies pariurile|mi au iesit pariurile)$/;
/* numai o cifră, scrisă după rândul de acasă care a întrebat; în mijlocul altei discuții, „120” poate fi prețul */
function carDoarCifra(text) {
  const r = carOf(S.car.intreb);
  if (!r || S.car.tacut || S.car.spus || words(text).length > 5) return null;
  const f = hcFold(text.trim());
  if (
    !/^(?:a facut |are |cam |vreo |aproape )*[\d][\d.,\s]*(?:mii|k|mil\p{L}*)?(?: de)?(?: vizualizari| views| vizionari)?[.!]?$/u.test(
      f,
    )
  )
    return null;
  const said = typeof H === "undefined" ? null : hShown().at(-1),
    prev = said?.stare === "lucreaza" ? hShown().at(-2) : said;
  if (prev && prev.treaba?.fel !== "carnet") return null;
  const n = hcNumere(text).L[0]?.n;
  return n == null ? null : { r, n: Math.round(n) };
}
/* ce vrea omul de la carnet; se uită și ce e în el, fiindcă „clipul cu ușa a făcut 12.000” e al lui numai dacă rândul există */
function carVrea(text) {
  const s = simplu(text);
  if (CAR_VEZI.test(s) || CAR_MERGE.test(s))
    return { ce: "vezi", ...(carRetea(text) ? { retea: carRetea(text) } : {}) };
  if (carScrieCit(text)) return { ce: "scrie" };
  if (!S.car.L.length) return null;
  const one = carDoarCifra(text);
  if (one) return { ce: "cifra", id: one.r.id, n: one.n };
  const c = carCifraCit(text);
  if (!c || ["prins", "cazut"].includes(hIdeiMod(text))) return null;
  const L = carGaseste(c);
  if (L.length === 1) return { ce: "cifra", id: L[0].id, n: c.n };
  return L.length || (c.ce && !c.intreaba && carCheie(c.nume).length)
    ? { ce: "care", ids: L.map((r) => r.id), n: c.n }
    : null;
}
async function carFace(t, want) {
  await Promise.race([S.car.vine, new Promise((r) => setTimeout(r, 6000))]);
  if (!S.car.stiut) return { ce: "tarziu" };
  if (!S.car.cale) return { ce: "fara" };
  if (want.ce === "vezi") return { ce: "vezi", retea: want.retea || "" };
  if (want.ce === "care") return { ce: "care", ids: want.ids, n: want.n };
  if (want.ce === "pariu") {
    const r = carOf(want.id);
    if (r) await carPunePariu(r, want.pariu);
    return r ? { ce: "scrie", id: r.id } : { ce: "vezi", retea: "" };
  }
  if (want.ce === "cifra") {
    const r = carOf(want.id);
    if (r) await carPuneCifra(r, want.n);
    return r ? { ce: "cifra", id: r.id } : { ce: "vezi", retea: "" };
  }
  let x = carScrieCit(want.om || t.om);
  if (!x) return null;
  /* „clipul cu ușa”, după „ce ai postat?”: ziua, rețeaua și pariul spuse înainte rămân */
  if (want.om) {
    const y = carScrieCit(`am postat ${t.om}`) || { nume: cut(t.om.trim(), 60) },
      zi = carZi(hcFold(t.om))?.zi;
    x = {
      ...x,
      ...(y.pariu ? { pariu: y.pariu } : {}),
      nume: y.nume,
      retea: y.retea || x.retea,
      zi: zi || x.zi,
      ceva: false,
    };
  }
  if (x.ceva) return { ce: "ce", om: cut(t.om, 200) };
  const Q = carCheie(x.nume),
    src = x.text ? { text: x.text, q: carQ(x.text) } : carSursa(t, x.nume),
    /* „am postat-o”, fără nimic mai sus: un rând fără nume nu s-ar mai găsi niciodată */
    nume = Q.length ? x.nume : src?.nume || (src?.text && carTitlu(src.text)) || x.nume;
  if (!Q.length && !src) return { ce: "ce", om: cut(t.om, 200) };
  const { fel, unde, despre, cadre, ...from } = src || {},
    retea = x.retea || carRetea(unde || "") || carObisnuita(),
    /* spusă de două ori, sau trecută deja cu butonul: rămâne un singur rând */
    had = S.car.L.find(
      (r) =>
        r.retea === retea &&
        ((from.at && r.at === from.at) || (r.zi === x.zi && simplu(r.nume) === simplu(nume))),
    ),
    out = {
      ...(x.pariu?.cam ? { cam: x.pariu.cam } : {}),
      ...(x.alt ? { alt: true } : {}),
      ...(x.si ? { si: x.si } : {}),
      ...(x.retea || carRetea(unde || "") ? {} : { ghicit: true }),
    };
  if (had) {
    const poate = x.pariu && carSePoatePariu(had);
    if (poate) await carPunePariu(had, x.pariu);
    if (x.n != null) await carPuneCifra(had, x.n);
    return { ce: x.n != null ? "cifra" : "scrie", id: had.id, ...(poate ? out : { era: true }) };
  }
  const row = await carAdauga({
    ...from,
    nume: hUp(nume).slice(0, 80),
    zi: x.zi,
    retea,
    ...(x.pariu ? { pariu: x.pariu } : {}),
  });
  if (x.n != null) await carPuneCifra(carOf(row.id), x.n);
  return {
    ce: x.n != null ? "cifra" : "scrie",
    id: row.id,
    ...out,
  };
}
/* rețeaua pe care postează de obicei: ultima din carnet */
const carObisnuita = () => S.car.L.find((r) => r.retea)?.retea || "";

/* ---------- ce se vede ---------- */
const carMsg = '<p class="small" data-car-msg role="status"></p>';
const carNumele = (r) => `„${r.nume.replace(/[„”"]/g, "")}”`;
/* banda: între cât se aștepta; punctul: cât a ieșit. Numerele stau scrise sub ea; fără pariu n-are cu ce se compara. */
function carBara(p, n) {
  if (!p) return "";
  const max = Math.max(p.b ?? p.a * 2, n || 0, 1) * 1.04,
    at = (v) => `${Math.min(100, (100 * v) / max).toFixed(1)}%`;
  return `<div class="carb" aria-hidden="true"><i style="left:${at(p.a)};right:${p.b == null ? 0 : `calc(100% - ${at(p.b)})`}"></i>${n != null ? `<b style="left:${at(n)}"></b>` : ""}</div>`;
}
const carFata = (n, ob) => {
  const r = Math.max(n, 1) / Math.max(ob, 1);
  return r >= 2 || r <= 0.5
    ? `${hcOri(r >= 2 ? r : 1 / r)} mai ${r >= 2 ? "mult" : "puțin"} decât de obicei`
    : "cam ca de obicei";
};
/* „Te așteptai la 2.000–5.000. A făcut 12.000, de 5 ori mai mult decât de obicei.” */
function carSpus(r) {
  const c = carCifre(r),
    x = c.fin || c.dev,
    ob = c.fin && carObisnuit(r),
    azi = carIntre(r.zi, today());
  return [
    r.pariu && `Te ${x || azi >= CAR.zile[0] ? "așteptai" : "aștepți"} la ${carPariu(r.pariu)}.`,
    x
      ? `A făcut <b>${hnRo(x.n)}</b>${x.clip ? ", din analiza clipului, doar „Pentru tine”" : ""}${c.fin ? "" : ", în primele zile"}${ob ? `, ${carFata(x.n, ob)}` : ""}.`
      : azi < 0
        ? "Încă n-ai postat-o."
        : azi < CAR.zile[0]
          ? "Cifra vine peste câteva zile."
          : "Cifra lipsește.",
  ]
    .filter(Boolean)
    .join(" ");
}
const carCand1 = (r) =>
  [carNumeRetea(r.retea), hWhen(r.zi), r.pariu && `pariul e scris ${carOra(r.pariu.la)}`]
    .filter(Boolean)
    .join(" · ");
const carFormCifra = (r, unde, say = "Notează") =>
  `<form class="carf" data-car-f="cifra|${esc(r.id)}|${unde}"><input name="n" type="text" inputmode="numeric" autocomplete="off" placeholder="12.000" aria-label="Câte vizualizări are ${esc(carNumele(r))}"><button type="submit">${say}</button>${unde === "acasa" ? hBtn(`data-car="tac|${esc(r.id)}"`, "Nu mai întreba", "lnk") : ""}</form>`;
/* analiza întreagă rămâne unde era; de aici se deschide */
const carAnaliza = (r) => {
  const [col, slug] = (r.ref || "").split("/");
  return slug && hObjs(S[col]).some((d) => d.slug === slug)
    ? `<button type="button" class="lnk" data-open="${esc(slug)}">Vezi analiza</button>`
    : "";
};
function carRandHtml(r, bare = false) {
  const id = esc(r.id),
    c = carCifre(r),
    sure = S.car.sigur === r.id,
    more = [
      r.q && `<p><b>Întrebarea din ea:</b> ${esc(r.q)}</p>`,
      r.text && `<p>${esc(r.text)}</p>`,
      r.mut?.length &&
        `<p class="small"><b>Pe ce se sprijină:</b> ${esc(hDot(r.mut.map(carMiscare).map(lowFirst).join("; ")))}</p>`,
      !r.mut?.length &&
        r.legi?.length &&
        `<p class="small"><b>Pe ce se sprijină:</b> ${r.legi
          .map((x) => atlasById.get(x))
          .filter(Boolean)
          .map((e) => hLawLink(hLawRef(e)))
          .join(", ")}</p>`,
    ]
      .filter(Boolean)
      .join("");
  return `<li class="card carr"><h4>${esc(carNumele(r))}</h4><p class="small">${esc(carCand1(r))}</p>${carBara(r.pariu, (c.fin || c.dev)?.n)}<p>${carSpus(r)}</p>${r.pariu && !carPariuBun(r) && c.fin ? '<p class="small">Pariul e scris prea târziu după postare, deci nu-l pun la socoteală.</p>' : ""}${more && !bare ? `<details><summary>Ce scria</summary>${more}</details>` : ""}${
    S.car.pune === r.id
      ? carFormCifra(r, "lista")
      : sure
        ? `<div class="row"><span>Ștergi rândul ăsta?</span>${hBtn(`data-car="dasterge|${id}"`, "Da, șterge")}${hBtn('data-car="nusterge"', "Nu", "ghost")}</div>`
        : `<div class="row">${c.fin?.clip || carIntre(r.zi, today()) < 0 ? "" : hBtn(`data-car="pune|${id}"`, c.fin || c.dev ? "Schimbă cifra" : "Scrie cifra", "ghost")}${carAnaliza(r)}${hBtn(`data-car="sterge|${id}"`, "Șterge", "lnk")}</div>`
  }</li>`;
}
/* cât de bine ghicește */
function carPariuriHtml() {
  const { n, da, sub, peste } = carPariuri(),
    all = S.car.L.filter((r) => r.pariu).length;
  if (!n && !all) return "";
  if (n < CAR.pariuri)
    return `<p><b>Pariurile:</b> ${n ? `${da} din ${n} au nimerit. ` : ""}Mai lipsesc ${CAR.pariuri - n} cu cifra de o săptămână, ca să-ți spun cât de bine ghicești.</p>`;
  const [lo, hi] = hcWilson(da, n),
    miss = sub + peste,
    way =
      miss > 3 && Math.max(sub, peste) >= 0.75 * miss
        ? ` Când greșești, iese aproape mereu mai ${sub > peste ? "puțin" : "mult"} decât crezi: de ${Math.max(sub, peste)} ori din ${miss}.`
        : "",
    fel =
      hi < 0.5
        ? ` Pune-l mai larg: postările sar mai mult decât pare. ${carIndiciu(
            [...new Set(S.car.L.map((r) => r.retea))].sort(
              (x, y) => carGrup(y).length - carGrup(x).length,
            )[0],
          )}`
        : lo > 0.8
          ? " Le pui atât de largi, că nu mai afli nimic din ele. Strânge-le."
          : "";
  return `<p><b>Pariurile:</b> ai nimerit ${da} din ${n}.${way}${fel} <span class="small">Cine își cunoaște bine contul nimerește cam 6–8 din 10.</span></p>`;
}
/* Răspunsul la „ce merge la mine?”: o mișcare dovedită, una care pare, sau cât mai lipsește, socotit */
function carMerge(retea = "") {
  const key = `${S.car.v}|${retea}|${hObjs(S.clips).length}`;
  if (S.car.merge?.key !== key) S.car.merge = { key, J: carMergeIn(retea) };
  return S.car.merge.J;
}
function carMergeIn(retea) {
  const nets = [...new Set(S.car.L.map((r) => r.retea).filter(Boolean))].filter(
      (k) => !retea || k === retea,
    ),
    all = nets
      .flatMap((k) => [
        { k, G: carGrup(k) },
        { k, G: carGrup(k, true), clip: true },
      ])
      .filter((x) => x.G.length)
      .map((x) => ({ ...x, bun: x.G.filter((r) => r.mut?.length).length }))
      .sort((x, y) => y.bun - x.bun || y.G.length - x.G.length),
    top = all[0],
    pe = carPe(top?.k || retea || nets[0]),
    lipsa = CAR.miscari - (top?.bun || 0);
  if (lipsa > 0) {
    const out = {
        h: "Încă nu știm ce merge la tine.",
        p: `Mai lipsesc ${lipsa} ${de(lipsa)}postări${pe} cu textul scris sau trecut pe aici și cu cifra de o săptămână. Cu mai puține, orice ar ieși în față poate fi noroc.`,
      },
      G = top?.G || [],
      fara = G.length - (top?.bun || 0),
      best = G.length > 2 && G.reduce((a, b) => (carN(b) > carN(a) ? b : a)),
      ob = best && carObisnuit(best, G);
    /* scrisă doar cu numele, o postare n-are text de citit: altfel omul ar aduna treizeci degeaba */
    if (fara)
      out.p += ` ${fara === 1 ? "Una e trecută" : `${fara} ${de(fara)}sunt trecute`} fără textul lucrat aici, deci nu știu ce mișcare ${fara === 1 ? "are" : "au"} și nu ${fara === 1 ? "o" : "le"} pot număra.`;
    if (best)
      out.p += ` Până acum, cea mai sus a ajuns ${carNumele(best)}: ${hnRo(carN(best))}${ob ? `, ${carFata(carN(best), ob)}` : ""}.`;
    return out;
  }
  /* cine se uită pe patru rețele are de patru ori mai multe șanse să vadă un noroc: se plătește și asta */
  const gata = all.filter((x) => x.bun >= CAR.miscari),
    R = gata
      .map((x) => ({ ...x, ...carMiscari(x.G, gata.length) }))
      .sort((x, y) => (x.M[0]?.p ?? 1) - (y.M[0]?.p ?? 1))[0],
    good = R.M,
    cat = (m) =>
      `au strâns ${m.ori >= 1.1 ? hcOri(m.ori) : "puțin"} mai ${m.bine ? "mult" : "puțin"} decât celelalte (${m.cu} așa, ${m.fara} altfel).`,
    where = carPe(R.k);
  if (!good.length) {
    const need = hcCate(R.s, 2);
    return {
      h: `Din ${R.n} ${de(R.n)}postări${where}, nu se vede încă ce le desparte pe cele bune.`,
      p: R.cate
        ? `Am căutat printre ${R.cate} ${de(R.cate)}feluri de a prinde omul. La cât sar postările tale, ca să vezi o diferență de două ori trebuie cam ${need} făcute într-un fel și ${need} altfel.`
        : "Prinzi omul mereu la fel sau de fiecare dată altfel. Ca să se poată compara, același fel de început trebuie să fie în cel puțin 5 postări și să lipsească din alte 5.",
    };
  }
  const [m] = good,
    A = carMiscare(m.id);
  return {
    h: `${hUp(`${where} ${m.fel === "sigur" ? "îți merge" : "pare să-ți meargă"} ${m.bine ? "asta" : "mai slab"}`.trim())}: „${lowFirst(A)}”.`,
    L: good
      .slice(1)
      .map(
        (x) =>
          `„${carMiscare(x.id)}”: ${cat(x)}${x.fel === "sigur" ? "" : " Pare, nu e încă sigur."}`,
      ),
    p: `Postările făcute așa ${cat(m)} Din noroc iese așa ${hcNoroc(m.p)}, și am ținut cont că am căutat printre ${R.cate} feluri deodată. Nu le-ai tras la sorți, deci poate fi și subiectul: ${m.bine ? "fă următoarele cinci așa și alte cinci altfel" : "fă următoarele cinci altfel"}.`,
    /* ce scrie Nous mai departe se schimbă numai după ceva destul de sigur, și numai dacă vrea omul */
    ...(m.fel === "sigur"
      ? {
          tine: `${hUp(where.trim() || "la mine")}, postările făcute așa au strâns mai ${m.bine ? "mult" : "puțin"} decât celelalte: „${lowFirst(A)}”.`,
        }
      : {}),
  };
}
function carListaHtml(retea = "") {
  if (!S.car.cale) return `<p>${CAR_NU}</p>`;
  const L = S.car.L.filter((r) => !retea || r.retea === retea),
    show = L.slice(0, S.car.cate);
  if (!L.length)
    return `<p><b>${S.car.L.length ? `Pe ${carNumeRetea(retea)} n-ai încă nimic în carnet.` : "Carnetul e gol, deci încă nu știu ce merge la tine."}</b></p><p>Când pui ceva, scrie-mi: „am postat clipul cu ușa ieri, mă aștept la 5.000”. Sau apasă „O postez” sub un text de aici. Te întreb eu cum a mers, la 2 zile și la o săptămână.</p>`;
  const J = carMerge(retea),
    lab = statRows().length;
  return `<p class="cif-h">${esc(J.h)}</p><p>${esc(J.p)}</p>${J.L?.length ? `<ul>${J.L.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}${J.tine && S.eu.cale ? (S.eu.L.some((x) => x.t === J.tine) ? '<p class="small" role="status">Țin cont de asta când scriu pentru tine. O scoți la <a href="#invatat">Ce a învățat</a>.</p>' : `<div class="row">${hBtn(`data-car="tine|${esc(J.tine)}"`, "Ține cont când scrii")}</div>`) : ""}${carPariuriHtml()}${lab >= MIN_ROWS ? `<p class="small">Ce se vede din cele ${lab} clipuri analizate cu cifre e la <a href="#auto">Auto-îmbunătățire</a>.</p>` : ""}<h3 class="k">Postările${retea ? carPe(retea) : ""} (${L.length})</h3><p class="small carl" aria-hidden="true"><i></i>cât te așteptai <b></b>cât a făcut</p><ol class="cx">${show.map((r) => carRandHtml(r)).join("")}</ol><div class="row">${L.length > show.length ? hBtn('data-car="mai"', `Arată încă ${Math.min(20, L.length - show.length)}`, "ghost") : ""}${hBtn('data-car="copiaza"', "Copiază carnetul", "ghost")}<span class="small" data-copy-msg role="status"></span></div>${carMsg}<p class="small">Îl vezi numai tu.</p>`;
}
/* după o cifră: pariul, apoi ce spune ea lângă ce face de obicei, cu aceleași praguri ca la „Citește-mi cifrele” */
function carDupa(r) {
  const c = carCifre(r),
    x = c.fin || c.dev,
    clip = !!x?.clip,
    G = carGrup(r.retea, clip).filter((y) => y.id !== r.id && y.zi <= r.zi);
  if (!x) return { h: "", p: "" };
  const P = r.pariu && carLa(x.n, r.pariu),
    J =
      G.length > 2 &&
      hcJudeca(
        hcDate({
          fel: "postare",
          acum: x.n,
          baza: G.slice(0, 10).map(carN),
          retea: r.retea,
          zile: carIntre(r.zi, today()),
        }),
      ),
    lipsa = 3 - G.length;
  return {
    h: P
      ? P === "in"
        ? "Ai nimerit: a ieșit cât te așteptai."
        : c.fin || P === "peste"
          ? `A ieșit mai ${P === "peste" ? "mult" : "puțin"} decât te așteptai.`
          : "E încă sub cât te așteptai, dar mai are timp."
      : J
        ? J.h
        : "Am notat cifra.",
    p: [
      P && J && J.h,
      J && c.fin && J.maine,
      !J &&
        `După încă ${adN(lipsa, "o postare", "postări")} cu cifra de o săptămână${carPe(r.retea)} îți spun și dacă e mult sau puțin pentru tine.`,
      !c.fin && "Te mai întreb o dată la o săptămână: cifra aceea intră la socoteală.",
    ]
      .filter(Boolean)
      .join(" "),
  };
}
function carArata(o, want, t) {
  if (o.ce === "fara") return `<p>${CAR_NU}</p>`;
  if (o.ce === "tarziu") return `<p>${CAR_TARZIU}</p>`;
  if (o.ce === "ce")
    return "<p><b>Ce ai postat?</b> Spune-mi în două vorbe, ca s-o recunoști: „am postat clipul cu ușa, mă aștept la 5.000”.</p>";
  return `<div class="carnet" data-car-vede="${t.n}">${carVede(o, t)}</div>`;
}
function carVede(o, t) {
  if (!S.car.stiut) return "<p>Se deschide carnetul…</p>";
  if (o.ce === "vezi") return carListaHtml(o.retea);
  if (!S.car.cale) return `<p>${CAR_NU}</p>`;
  if (o.ce === "care") {
    const L = o.ids.map(carOf).filter(Boolean),
      near = L.length ? L : S.car.L.filter((r) => !carCifre(r).fin && r.zi <= today()).slice(0, 3);
    return `<p><b>${L.length ? `La care pun ${hnRo(o.n)}?` : `N-o găsesc în carnet. Unde pun ${hnRo(o.n)}?`}</b></p><div class="chips" role="group" aria-label="Care postare">${near.map((r) => hBtn(`data-car="care|${t.n}|${esc(r.id)}"`, esc(`${carNumele(r)}, ${[carNumeRetea(r.retea), hWhen(r.zi)].filter(Boolean).join(", ")}`))).join("")}${L.length ? "" : hBtn(`data-car="nou|${t.n}"`, "Alta, trece-o acum")}</div>${carMsg}`;
  }
  const r = carOf(o.id);
  if (!r) return "<p>Rândul ăsta nu mai e în carnet.</p>";
  const row = `<ol class="cx">${carRandHtml(r, true)}</ol>`,
    end = `<div class="row">${hBtn('data-car="vezi"', "Vezi carnetul", "lnk")}</div>${carMsg}`;
  if (o.ce === "cifra") {
    const D = carDupa(r);
    return `<p class="cif-h">${esc(D.h)}</p><p>${esc(D.p)}</p>${row}${end}`;
  }
  const azi = carIntre(r.zi, today());
  return `<p class="cif-h">${o.era ? "Era deja în carnet." : "E în carnet."}</p>${o.cam ? `<p>Am luat ${hnRo(o.cam)} ca „între ${hnRo(r.pariu?.a ?? 0)} și ${hnRo(r.pariu?.b ?? 0)}”: un număr singur nu se nimerește niciodată exact. Data viitoare spune tu de la cât până la cât.</p>` : ""}${o.alt ? "<p>Carnetul ține vizualizări, deci pariul pe altceva nu l-am trecut.</p>" : ""}${r.pariu ? "" : carSePoatePariu(r) ? "<p><b>La cât te aștepți?</b> Scrie-mi de la cât până la cât, până nu vezi cifrele. Poți sări peste.</p>" : ""}${o.si && r.retea ? `<p>Am trecut-o doar pe ${esc(carNumeRetea(r.retea))}. Cifrele se țin separat pe fiecare rețea: ca s-o am și pe ${esc(carNumeRetea(o.si))}, mai spune-mi o dată, cu rețeaua ei.</p>` : ""}${o.ghicit && r.retea ? `<p class="small">Am pus ${esc(carNumeRetea(r.retea))}, ca data trecută. Dacă e altă rețea, șterge rândul și spune-mi care.</p>` : ""}${row}<p class="small">${azi >= CAR.zile[1] ? "Scrie-mi cifra când o ai." : "Te întreb eu cum a mers, la 2 zile și la o săptămână."}${r.pariu ? " Pariul nu se mai schimbă." : ""}</p>${end}`;
}
/* sub un text, o idee sau o fișă */
const carMergeSub = (src) =>
  !!S.car.cale && !!src?.text && !/^(?:campanie)$/.test(src.fel || "") && pubMerge(src);
/* „Seamănă cu ce ai pus pe 3 dec.” și frazele spuse de două ori; se socotesc o dată pentru fiecare text și carnet */
const CAR_VECHI = new Map();
function carVechiHtml(x) {
  if (!S.car.L.length) return "";
  const key = `${S.car.v}|${typeof H === "undefined" ? "" : H.talk?.id}|${x.at}|${x.text}`;
  if (!CAR_VECHI.has(key)) {
    if (CAR_VECHI.size > 200) CAR_VECHI.clear();
    const r = carSeamana(x),
      F = x.idee ? [] : carFraze(x.text, x.at),
      n = r && (carCifre(r).fin || carCifre(r).dev)?.n;
    CAR_VECHI.set(
      key,
      `${
        r
          ? `<p class="small"><b>Seamănă cu ce ai pus ${r.zi > today() ? "pentru" : "pe"} ${esc(
              hWhen(r.zi)
                .replace(/^azi$/, "ziua de azi")
                .replace(/^ieri$/, "ziua de ieri"),
            )}:</b> ${esc(r.q ? `„${r.q}”` : carNumele(r))}${n != null ? `, care a făcut ${hnRo(n)}` : ""}. Ce e nou acum?</p>`
          : ""
      }${F.map((f) => `<p class="small"><b>Ai mai spus-o pe ${esc(hWhen(f.r.zi))}:</b> „${esc(f.fraza)}”. ${hBtn(`data-car="semn|${esc(f.fraza)}"`, "E semnul meu, păstreaz-o", "lnk")}</p>`).join("")}`,
    );
  }
  return CAR_VECHI.get(key);
}
function carStare(src) {
  if (!S.car.form.has(src.at))
    S.car.form.set(src.at, {
      retea: carRetea(`${src.unde || ""} ${src.nume || ""}`) || carObisnuita(),
      zi: "",
      a: "",
      b: "",
    });
  return S.car.form.get(src.at);
}
/* ce făcea până acum pe rețeaua aia, ca pariul să pornească de undeva; nu e o promisiune */
function carIndiciu(retea) {
  const V = carGrup(retea)
    .slice(0, 30)
    .map(carN)
    .sort((x, y) => x - y);
  if (V.length < 3) return "";
  const cut1 = Math.floor(V.length / 10);
  return V.length >= CAR.pariuri
    ? `Din ultimele ${V.length}${carPe(retea)}, ${V.length - 2 * cut1} au stat între ${hnRo(V[cut1])} și ${hnRo(V.at(-1 - cut1))}.`
    : `De obicei faci vreo ${hnRo(median(V))}${carPe(retea)}.`;
}
function carFormHtml(at) {
  const F = S.car.form.get(at),
    chip = (what, k, label, on) =>
      `<button type="button" aria-pressed="${on}" data-car="${esc(`${what}|${k}|${at}`)}">${esc(label)}</button>`,
    near = carIndiciu(F.retea),
    alta = F.zi && ![today(), carPlus(today(), -1)].includes(F.zi);
  return `<form data-car-f="${esc(`salveaza|${at}`)}"><p class="k">La cât te aștepți?</p><div class="carf"><input name="a" type="text" inputmode="numeric" autocomplete="off" placeholder="de la" aria-label="De la câte vizualizări" value="${esc(F.a)}"><span>–</span><input name="b" type="text" inputmode="numeric" autocomplete="off" placeholder="până la" aria-label="Până la câte vizualizări" value="${esc(F.b)}"></div><p class="small">${near} Poți sări peste. După ce salvezi, nu se mai schimbă.</p>
<p class="k">Unde și când?</p><div class="chips">${PUB_RETELE.map(([k, n]) => chip("retea", k, n, F.retea === k)).join("")}</div><div class="chips">${chip("zi", "0", "Azi", !F.zi || F.zi === today())}${chip("zi", "-1", "Ieri", F.zi === carPlus(today(), -1))}${chip("zi", "alta", "Altă zi", !!(alta || F.alta))}</div>${alta || F.alta ? `<input name="zi" type="date" aria-label="Ziua postării" value="${esc(F.zi || today())}">` : ""}<div class="row"><button type="submit">Trece în carnet</button></div>${carMsg}</form>`;
}
function carBoxHtml(src) {
  const had = S.car.L.filter((r) => r.at === src.at),
    F = carStare(src),
    vechi = carVechiHtml(src);
  return `${vechi}<details class="card more1"${F.open ? " open" : ""}><summary>${had.length ? `E în carnet${esc(had[0].retea ? `: ${hJoin([...new Set(had.map((r) => carNumeRetea(r.retea)).filter(Boolean))])}` : "")}` : "O postez"}</summary><div class="pubin">${had.map((r) => `<p>${esc(carCand1(r))}</p><p>${carSpus(r)}</p>`).join("")}${had.length && !F.iar ? `<div class="row">${hBtn(`data-car="${esc(`iar|${src.at}`)}"`, "O postez și în altă parte", "ghost")}${hBtn('data-car="vezi"', "Vezi carnetul", "lnk")}</div>` : carFormHtml(src.at)}</div></details>`;
}
/* ce stă sub text; se desenează din nou când vine carnetul din bază */
const CAR_SUB = new Map();
function carSub(src) {
  if (!src?.text) return "";
  const sub = { ...src, q: src.q || carQ(src.text) };
  CAR_SUB.set(src.at, sub);
  return `<div class="carnet" data-car-sub="${esc(src.at)}">${carMergeSub(sub) ? carBoxHtml(sub) : ""}</div>`;
}
/* o idee aleasă se poate filma direct, fără text scris */
const carSubIdee = (t, k) => {
  const x = carDinMesaj(t, `i${k}`);
  return x ? carSub({ ...x, idee: true }) : "";
};
/* un singur rând calm, acasă: o postare o dată, iar după răspuns nu vine alta până la următoarea deschidere */
function carScadent(r, now = today()) {
  const z = carIntre(r.zi, now),
    c = carCifre(r);
  return !r.tac && !c.fin && z <= CAR.uita && (z >= CAR.zile[1] || (z >= CAR.zile[0] && !c.dev));
}
function carDeIntrebat(now = today()) {
  const due = S.car.L.filter((r) => carScadent(r, now));
  return due.find((r) => carIntre(r.zi, now) >= CAR.zile[1]) || due[0] || null;
}
function carLinie() {
  if (!S.car.cale || (S.car.tacut && !S.car.spus)) return "";
  /* cine tocmai a primit numerele de ajutor nu e întrebat de vizualizări */
  if (
    typeof H !== "undefined" &&
    hShown()
      .slice(-3)
      .some((m) => m.ajutor)
  )
    return "";
  if (S.car.spus)
    return `<p role="status">${esc(S.car.spus)} ${hBtn('data-car="vezi"', "Vezi carnetul", "lnk")}</p>`;
  const was = carOf(S.car.intreb),
    r = was || carDeIntrebat();
  /* cifra a venit altfel, scrisă în căsuță: rândul și-a făcut treaba */
  if (was && !carScadent(was)) {
    S.car.tacut = true;
    return "";
  }
  S.car.intreb = r?.id || "";
  return r
    ? `<p>Cum a mers <b>${esc(carNumele(r))}</b>${r.retea ? `, pus ${esc(`pe ${carNumeRetea(r.retea)}`)} ${esc(hWhen(r.zi))}` : ""}? Scrie-mi cifra.</p>${carFormCifra(r, "acasa")}${carMsg}`
    : "";
}
function carAcasa() {
  const e = $("#hCar");
  if (e) hPut(e, carLinie());
}
/* tot ce arată carnetul pe ecran, făcut din nou pe loc; restul mesajului rămâne cum l-a lăsat omul */
function carDesen() {
  if (typeof document.querySelectorAll !== "function") return;
  carAcasa();
  hKeepFocus(() => {
    for (const e of document.querySelectorAll("[data-car-vede]")) {
      const t = hTurnOf(e.dataset.carVede);
      if (t?.treaba?.fel === "carnet") e.innerHTML = carVede(t.treaba.out, t);
    }
    for (const e of document.querySelectorAll("[data-car-sub]")) {
      const at = e.dataset.carSub,
        src = CAR_SUB.get(at),
        F = carTine(at, e.firstElementChild || e),
        box = e.querySelector("details");
      /* ce a deschis și ce a scris omul rămâne */
      if (F && box) F.open = box.open || F.open;
      if (src) e.innerHTML = carMergeSub(src) ? carBoxHtml(src) : "";
    }
  });
}

/* ---------- ce se apasă ---------- */
/* carnetul ca text simplu, de păstrat unde vrea omul */
function carText(L = S.car.L) {
  const nl = (r) => {
    const c = carCifre(r);
    return [
      [lzZi(r.zi), carNumeRetea(r.retea), r.nume].filter(Boolean).join(" · "),
      r.pariu && `Mă așteptam la ${carPariu(r.pariu)} (scris ${carOra(r.pariu.la)})`,
      c.dev && `În primele zile: ${hnRo(c.dev.n)}`,
      c.fin && `După o săptămână: ${hnRo(c.fin.n)}${c.fin.clip ? " („Pentru tine”)" : ""}`,
      r.q && `Întrebarea: ${r.q}`,
      r.mut && `Pe ce se sprijină: ${r.mut.map(carMiscare).join("; ")}`,
      r.text && `Text: ${r.text}`,
    ]
      .filter(Boolean)
      .join("\n");
  };
  return `CARNETUL MEU, ${lzZi(today())}: ${adN(L.length, "o postare", "postări")}\n\n${L.map(nl).join("\n\n")}`;
}
/* „12.000”, „12k”, „vreo 12 mii” */
const carNrDin = (v) => {
  const L = hcNumere(String(v || "").trim()).L.filter((x) => !x.u || x.u === "v");
  return L.length === 1 && L[0].n <= 1e10 ? Math.round(L[0].n) : null;
};
const carGresit = (b, text) => {
  const e = (b.closest(".carnet, #hCar") || document).querySelector("[data-car-msg]");
  if (e) e.textContent = text;
};
const carNuSalvat = (err) =>
  `Nu s-a salvat: ${err?.message || err?.code || "baza nu răspunde"}. Mai apasă o dată.`;
/* ce a scris omul în căsuțe nu se pierde când se schimbă un buton de lângă ele */
function carTine(at, b) {
  const F = S.car.form.get(at),
    f = b.closest(".carnet")?.querySelector("form");
  if (F && f) for (const k of ["a", "b", "zi"]) if (f.elements[k]) F[k] = f.elements[k].value;
  return F;
}
const CAR_FA = {
  retea([k, ...at], b) {
    const F = carTine(at.join("|"), b);
    if (F) Object.assign(F, { retea: k, open: true });
    carDesen();
  },
  zi([k, ...at], b) {
    const F = carTine(at.join("|"), b);
    if (F)
      Object.assign(F, {
        zi: k === "alta" ? F.zi : carPlus(today(), +k),
        alta: k === "alta",
        open: true,
      });
    carDesen();
  },
  iar([...at]) {
    const F = S.car.form.get(at.join("|"));
    if (F)
      Object.assign(F, { iar: true, open: true, a: "", b: "", retea: "", zi: "", alta: false });
    carDesen();
  },
  semn: ([...f]) => carSemn(f.join("|")),
  pune([id]) {
    S.car.pune = id;
    S.car.sigur = "";
    carDesen();
    document.querySelector('[data-car-f$="|lista"] input')?.focus();
  },
  async tac([id]) {
    S.car.tacut = true;
    const r = carOf(id);
    if (r) await carAltfel(r, () => ({ tac: true }));
    carAcasa();
  },
  sterge([id]) {
    S.car.sigur = id;
    S.car.pune = "";
    carDesen();
    document.querySelector('[data-car^="dasterge"]')?.focus();
  },
  nusterge() {
    S.car.sigur = "";
    carDesen();
  },
  async dasterge([id]) {
    const r = carOf(id);
    S.car.sigur = "";
    if (r) await carSterge(r);
    hSay("Am șters rândul.");
  },
  mai() {
    S.car.cate += 20;
    carDesen();
  },
  copiaza: (_, b) => adCopy(b, carText()),
  vezi() {
    hToTop();
    hSend("Carnetul meu", {
      fel: "intrebare",
      job: { fel: "carnet", want: { ce: "vezi" } },
    });
  },
  async care([n, id]) {
    const t = hTurnOf(n),
      r = carOf(id);
    if (!r || t?.treaba?.out.ce !== "care") return;
    await carPuneCifra(r, t.treaba.out.n);
    carGata1(t, r.id);
  },
  /* n-a fost în carnet: intră acum, cu cifra, fără pariu */
  async nou([n]) {
    const t = hTurnOf(n),
      c = t?.treaba?.out.ce === "care" && carCifraCit(t.om);
    if (!c) return;
    const row = await carAdauga({
      nume: hUp(c.nume),
      zi: c.zi || carPlus(today(), -CAR.sapt - 1),
      retea: c.retea || carObisnuita(),
    });
    await carPuneCifra(carOf(row.id), c.n);
    carGata1(t, row.id);
  },
  async tine([...x]) {
    await euAdauga(x.join("|"), { unde: [] });
    carDesen();
  },
};
/* mesajul care întreba „la care?” arată de acum ce a ieșit */
function carGata1(t, id) {
  t.treaba = { ...t.treaba, out: { ce: "cifra", id } };
  carDesen();
  hSave(t);
}
const CAR_MERG = new Set();
async function carFa(what, b) {
  const [k, ...x] = String(what).split("|");
  /* butonul se desenează din nou cât timp se scrie în bază: ce s-a apăsat deja se ține minte aici, nu pe el */
  if (!Object.hasOwn(CAR_FA, k) || CAR_MERG.has(what)) return;
  CAR_MERG.add(what);
  try {
    await CAR_FA[k](x, b);
  } catch (err) {
    carGresit(b, carNuSalvat(err));
  } finally {
    CAR_MERG.delete(what);
  }
}
async function carTrimite(f) {
  const [k, ...x] = f.dataset.carF.split("|"),
    b = f.querySelector("[type=submit]"),
    key = f.dataset.carF;
  if (b.disabled || CAR_MERG.has(key)) return;
  if (k === "cifra") {
    const [id, unde] = x,
      r = carOf(id),
      n = carNrDin(f.elements.n.value);
    if (!r) return;
    if (n == null) return carGresit(f, "Scrie doar cifra, de pildă 12.000.");
    b.disabled = true;
    CAR_MERG.add(key);
    try {
      await carPuneCifra(r, n);
      S.car.pune = "";
      const D = carDupa(carOf(id));
      if (unde === "acasa")
        S.car.spus = `Am notat ${hnRo(n)}. ${D.h === "Am notat cifra." ? D.p : D.h}`;
      carDesen();
      hSay(D.h);
    } catch (err) {
      b.disabled = false;
      carGresit(f, carNuSalvat(err));
    } finally {
      CAR_MERG.delete(key);
    }
    return;
  }
  const at = x.join("|"),
    F = carTine(at, f),
    src = carDin(at),
    [a, z] = [F.a, F.b].map((v) => (v.trim() ? carNrDin(v) : null));
  if ((F.a.trim() && a == null) || (F.b.trim() && z == null))
    return carGresit(f, "Scrie numere, de pildă 2.000 și 5.000.");
  if (!src) return carGresit(f, "Textul ăsta nu mai e pe ecran.");
  b.disabled = true;
  CAR_MERG.add(key);
  const pariu =
    a == null && z == null
      ? null
      : a != null && z != null
        ? { a: Math.min(a, z), b: Math.max(a, z) }
        : { a: a ?? 0, b: z };
  try {
    const { fel, unde, despre, cadre, ...from } = src;
    await carAdauga({
      ...from,
      zi: F.zi || today(),
      retea: F.retea,
      ...(pariu ? { pariu } : {}),
    });
    S.car.form.delete(at);
    carStare(src).open = true;
    carDesen();
    hSay("E în carnet.");
  } catch (err) {
    b.disabled = false;
    carGresit(f, carNuSalvat(err));
  } finally {
    CAR_MERG.delete(key);
  }
}
document.addEventListener("submit", (e) => {
  const f = e.target.closest?.("form[data-car-f]");
  if (!f) return;
  e.preventDefault();
  carTrimite(f);
});

hTreaba("carnet", {
  nume: "carnetul tău",
  gata: "Carnetul e gata.",
  alege:
    "vrea să vadă carnetul postărilor lui sau întreabă ce a mers LA EL, din postările trecute acolo; „ce”: „vezi”. Nu când cere un sfat despre ce merge în general.",
  vrea: (v, text) => (v ? (simplu(v.ce) === "vezi" ? { ce: "vezi" } : null) : carVrea(text)),
  limpede: (text) => !!carVrea(text),
  direct: true,
  tine: true,
  fara: true,
  /* „al doilea”, după „la care?”; „între 2.000 și 5.000”, după „la cât te aștepți?” */
  urmare(text, { out }) {
    if (words(text).length > 12 || CAR_ALTCEVA.test(hcFold(text))) return null;
    if (out.ce === "ce")
      return out.om &&
        carCheie(text).length &&
        !carVrea(text) &&
        !hIdeiMod(text) &&
        !/^(?:salut|buna|hei|ok|bine|mersi|multumesc|nimic|gata|lasa)\b/.test(simplu(text))
        ? { ce: "scrie", om: out.om }
        : null;
    if (out.ce === "care") {
      const L = out.ids.map(carOf).filter(Boolean),
        k = hAlCate(text),
        said = L.filter(
          (r) =>
            (carRetea(text) && r.retea === carRetea(text)) ||
            (carCheie(text).length && carAre(carCheie(text), r.nume)),
        ),
        r =
          said.length === 1
            ? said[0]
            : k || /\bprim(?:a|ul)\b|^1$/.test(simplu(text))
              ? L[k]
              : null;
      return r ? { ce: "cifra", id: r.id, n: out.n } : null;
    }
    const r = out.ce === "scrie" && carOf(out.id),
      pariu = r && carSePoatePariu(r) && !carScrieCit(text) && carInterval(text);
    return pariu && !pariu.alt ? { ce: "pariu", id: r.id, pariu } : null;
  },
  face: carFace,
  arata: carArata,
  /* în discuție rămâne doar ce s-a făcut; cifrele stau numai în partea lui din bază */
  text: (o) =>
    ({
      vezi: "Ți-am arătat carnetul.",
      fara: CAR_NU,
      tarziu: CAR_TARZIU,
      ce: "Am întrebat: ce ai postat?",
      care: "Am întrebat: la care postare pun cifra?",
      cifra: "Am trecut cifra în carnet.",
      scrie: "Am trecut postarea în carnet.",
    })[o.ce],
  /* ce știe Claude la întrebarea de după, citit din nou din carnet */
  acum(o) {
    if (!S.car.cale || !["vezi", "cifra", "scrie"].includes(o.ce)) return "";
    const J = carMerge(o.retea);
    return `Carnetul lui (numerele sunt numai pentru el, nu le pui într-un text pentru alții). ${J.h} ${J.p} ${(J.L || []).join(" ")}\n${S.car.L.filter(
      (r) => !o.retea || r.retea === o.retea,
    )
      .slice(0, 14)
      .map(
        (r) =>
          `- ${hWhen(r.zi)}, ${carNumeRetea(r.retea) || "rețea nespusă"}, ${hSafe(carNumele(r))}: ${carSpus(r).replace(/<[^>]*>/g, "")}`,
      )
      .join("\n")}`;
  },
  citeste(o) {
    const id = /^[\w-]{4,40}$/.test(o?.id || "") ? o.id : "",
      n = Number.isFinite(o?.n) && o.n >= 0 ? Math.round(o.n) : null;
    if (["vezi", "fara", "tarziu", "ce"].includes(o?.ce))
      return {
        ce: o.ce,
        ...(o.ce === "vezi" ? { retea: carNumeRetea(o.retea) ? o.retea : "" } : {}),
        ...(o.ce === "ce" && typeof o.om === "string" ? { om: o.om.slice(0, 200) } : {}),
      };
    if (o?.ce === "care" && n != null)
      return {
        ce: "care",
        n,
        ids: (Array.isArray(o.ids) ? o.ids : [])
          .filter((x) => typeof x === "string" && /^[\w-]{4,40}$/.test(x))
          .slice(0, 5),
      };
    return ["cifra", "scrie"].includes(o?.ce) && id
      ? {
          ce: o.ce,
          id,
          ...(Number.isFinite(o.cam) ? { cam: Math.round(o.cam) } : {}),
          ...(o.alt === true ? { alt: true } : {}),
          ...(carNumeRetea(o.si) ? { si: o.si } : {}),
          ...(o.ghicit === true ? { ghicit: true } : {}),
          ...(o.era === true ? { era: true } : {}),
        }
      : null;
  },
  peLoc: (src) => (src.treaba ? "" : carSub(src)),
});
