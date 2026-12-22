/* ---------- filmul lung: pașii cu Claude ---------- */
const FV = "film-1";
const STEPS_F = [
  ["frames", "Cadrele din film"],
  ["rules", "Regulile numărate din text"],
  ["map", "Harta filmului"],
  ["judge", "Regulile citite de Claude"],
  ["psych", "Psihologia, lege cu lege"],
  ["facts", "Faptele de verificat"],
  ["advice", "Sfaturile"],
  ["rewrite", "Textul îmbunătățit"],
  ["pack", "Titlul și coperta"],
  ["panel", "100 de spectatori simulați"],
  ["save", "Salvarea"],
];
const STEP_NAME_F = Object.fromEntries(STEPS_F);
const F_KINDS = [
  ["documentar", "documentar, istorie, investigație"],
  ["explicativ", "explicativ, educativ, cum se face"],
  ["poveste", "poveste adevărată, caz"],
  ["vlog", "vlog, călătorie, experiență proprie"],
  ["opinie", "părere, eseu, comentariu"],
  ["recenzie", "recenzie, comparație, top"],
  ["interviu", "interviu, podcast"],
  ["altul", "altul"],
];
const fKindLabel = (k) => (F_KINDS.find((x) => x[0] === k) || [null, "nespecificat"])[1];
const partOf = (F, p) => F.parts.findIndex((x) => p >= x.from && p <= x.to);
/* filmul citit din textul salvat; ținut minte cât timp nu se schimbă textul, titlul sau capitolele */
const FX = new WeakMap();
function fx(doc) {
  const M = isObj(doc.analysis) && isObj(doc.analysis.map) ? doc.analysis.map : null;
  const mp = M && Array.isArray(M.parts) ? M.parts.filter(isObj) : null;
  const key = [
    String(doc.raw || "").length,
    doc.title || "",
    doc.keyword || "",
    doc.dur || "",
    mp ? mp.map((p) => p.from).join(",") : "",
  ].join("|");
  const h = FX.get(doc);
  if (h && h.key === key) return h.F;
  const F = checkFilm(doc.raw || "", { title: doc.title, keyword: doc.keyword, dur: doc.dur });
  if (F.auto && mp && mp.length >= 2)
    F.parts = mp.map((p) => ({
      h: null,
      name: String(p.name || "Fără titlu"),
      from: p.from,
      to: p.to,
      words: F.wc.slice(p.from - 1, p.to).reduce((a, b) => a + b, 0),
    }));
  FX.set(doc, { key, F });
  return F;
}
const chName = (doc, i) => {
  const c = doc.analysis?.map?.ch?.[i];
  return isObj(c) && c.name ? c.name : fx(doc).parts[i]?.name || "Fără titlu";
};
const filmBlock = (F, a = 1, b = F.n) => {
  const C = F.clock,
    o = [];
  F.parts.forEach((p, i) => {
    if (p.to < a || p.from > b) return;
    o.push(`== Capitolul ${i + 1}: ${p.name} (${mmss(C.at(p.from))}–${mmss(C.end(p.to))}) ==`);
    for (let k = Math.max(a, p.from); k <= Math.min(b, p.to); k++)
      o.push(
        `${k}. ${F.who[k - 1] ? `[${F.who[k - 1]}] ` : ""}${F.sents[k - 1]}${F.pause[k - 1] ? " …" : ""}`,
      );
  });
  return o.join("\n");
};
const minuteBlock = (F) => {
  const o = [];
  let m = -1;
  for (let k = 1; k <= F.n; k++) {
    const q = Math.floor(F.clock.at(k) / 60);
    if (q !== m) {
      m = q;
      o.push(`[minutul ${q}]`);
    }
    o.push(`${k}. ${F.who[k - 1] ? `[${F.who[k - 1]}] ` : ""}${F.sents[k - 1]}`);
  }
  return o.join("\n");
};
const aziRo = () =>
  new Date().toLocaleDateString("ro-RO", { day: "numeric", month: "long", year: "numeric" });
const filmLine = (ctx) =>
  `„${ctx.doc.title}”; felul: ${fKindLabel(ctx.kind)}; cam ${Math.max(1, Math.round(ctx.F.clock.total / 60))} minute${ctx.F.clock.real ? "" : ` (socotit la ${FILM_WPM} de cuvinte pe minut)`}; ${ctx.F.n} propoziții; azi e ${aziRo()}`;
function mkCtxF(doc, o) {
  const A = doc.analysis;
  const F = fx(doc);
  const ctx = {
    film: true,
    doc,
    A,
    kind: doc.kind,
    F,
    chk: F,
    dur: F.clock.total,
    pack: o.pack || null,
    cover: o.cover || null,
    walk: "",
    seen: typeof doc.seen === "string" ? doc.seen : null,
    live: true,
    web: !!o.web,
    evLines: [],
  };
  ctx.st = (k, s, m) => {
    A.state[k] = { s, m: m || stepTxt[s] };
    if (ctx.live) setStep(k, s, A.state[k].m);
  };
  ctx.sync = () => {
    ctx.F = ctx.chk = fx(doc);
  };
  return ctx;
}
const yRule = (id, ok, detail, extra) => ({
  id,
  name: Y_META[id].name,
  ok: !!ok,
  detail: detail || "",
  ...(extra || {}),
});
function putRules(A, by, list) {
  A.rules = (Array.isArray(A.rules) ? A.rules : [])
    .filter((r) => isObj(r) && r.by !== by)
    .concat(list.map((r) => ({ ...r, by })));
  const o = Object.keys(Y_META);
  A.rules.sort((a, b) => o.indexOf(a.id) - o.indexOf(b.id));
  const on = A.rules.filter((r) => !r.na);
  A.rulesPass = on.filter((r) => r.ok).length;
  A.rulesTotal = on.length;
}
const updF = (ctx, ...ids) => {
  if (!ctx.live) return;
  for (const id of ids) {
    const f = F_SEC[id];
    if (f) upd(id, f(ctx.doc, true));
  }
};
/* Ce a lăsat un pas în analiză. La o reanaliză, rezultatele dinainte sunt copiate, ca un pas picat să nu lase loc gol; „gotF” spune dacă rezultatul e chiar din analiza asta. */
const leftF = (A, k) => {
  if (k === "judge")
    return (Array.isArray(A.rules) ? A.rules : []).some((r) => isObj(r) && r.by === "judge");
  if (k === "advice") return Array.isArray(A.advice) && A.advice.length > 0;
  if (k === "psych" || k === "facts") return isObj(A[k]) && !!A[k].items?.length;
  return isObj(A[k]);
};
const gotF = (A, k) => {
  if (!leftF(A, k)) return false;
  if (A.state?.[k]?.s === "ok") return true;
  if (k === "judge") return A.rules.some((r) => isObj(r) && r.by === "judge" && !r.was);
  const at = k === "advice" ? A.adviceAt : A[k].at;
  return at && A.atISO ? at >= A.atISO : !A.rerunOf;
};
const CUT_F = "răspunsul s-a oprit la mijloc",
  LIM_F = "ai atins limita de folosire a lui Claude";
function stepRulesF(ctx) {
  const { A, F } = ctx;
  ctx.st("rules", "run");
  putRules(
    A,
    "text",
    F.res.map(({ id, name, ok, detail, na, at }) => ({
      id,
      name,
      ok,
      detail,
      ...(na ? { na } : {}),
      ...(at && at.length ? { at } : {}),
    })),
  );
  const t = A.rules.filter((r) => r.by === "text" && !r.na);
  ctx.st("rules", "ok", `${t.filter((r) => r.ok).length} din ${t.length} trecute`);
  updF(ctx, "score", "rules");
}

/* harta */
function mapPromptF(ctx) {
  const F = ctx.F,
    auto = F.auto;
  return `Ești editor de filme lungi de YouTube (documentare, explicative, povești), pentru orice fel de conținut. Mai jos e scriptul unui film, cu propozițiile numerotate${auto ? "" : " și cu capitolele lui"}. Fă-i HARTA: ce îl ține pe om de la un capitol la altul. Scrii doar ce e în script${ctx.pack ? " și în imagini" : ""}; nu inventa nimic. Română simplă.
${ctx.pack ? ctx.pack.note : "Nu ai imagini din film."}
FILMUL: ${filmLine(ctx)}.
SCRIPTUL:
${auto ? minuteBlock(F) : filmBlock(F)}

CE CAUȚI:
- „intrebare” = întrebarea sau misterul care ține TOT filmul, nu doar un capitol; p = propoziția unde omul o simte prima dată; p null dacă filmul nu are una. Dacă filmul are două, alege-o pe cea din titlu, iar pe cealaltă pune-o la „fire”.
- „raspuns” = unde vine răspunsul ÎNTREG la ea, nu un indiciu; p null dacă nu vine.
- „miza” = prima propoziție din care omul care se uită înțelege ce-l privește pe el (banii lui, casa, familia, drepturile, amintirile lui); p null dacă lipsește.
- „capitole” = câte un obiect pentru FIECARE capitol, în ordine${auto ? ". Scriptul nu are titluri, deci îl împarți tu: între 3 și 16 capitole, fiecare cam de 1–3 minute, de la prima la ultima propoziție, fără goluri; „de_la” și „pana_la” sunt numere de propoziții" : ""}. „nume” = numele capitolului, scris normal, nu cu majuscule${auto ? "" : "; dacă nu are titlu, dă-i tu unul scurt"}. „despre” = ce aflăm, cel mult 12 cuvinte. „om” = omul anume din capitol sau null. „concret” = un obiect, un loc, o scenă sau un citat anume, sau null. „fel” = cum se termină capitolul: "intrebare" dacă lasă o întrebare, un mister sau o alegere; "urmare" dacă ultima propoziție schimbă situația sau împinge spre capitolul următor; "raspuns" dacă se termină chiar cu răspunsul pe care omul îl aștepta de mult (e bine așa); "nimic" dacă doar se închide ori are o punte goală („dar despre asta, mai târziu”). „ramane” = ce rămâne deschis sau ce se schimbă la capăt, cel mult 15 cuvinte; null la "nimic" și la "raspuns".
- „fire” = lucruri puse într-un loc ca să conteze mai târziu (nu întrebarea mare): o promisiune spusă („ține minte asta”, „o să vezi”), o întrebare lăsată deschisă, un obiect sau un detaliu la care filmul se întoarce. „platit” = propoziția unde se întoarce la el; null DOAR dacă omul așteaptă ceva ce nu mai vine. Un detaliu pomenit o dată, fără nicio promisiune, nu e fir: nu-l pune. Cel mult 12, întâi cele neplătite.
- „ghiceste” = locurile unde filmul îl pune pe om să ghicească sau să aleagă; „cinstit” false doar dacă dă variante și răspunsul adevărat nu e printre ele sau dacă întrebarea îl duce cu vorba; o întrebare fără variante e cinstită. [] dacă nu sunt.
- „taie” = cel mult 10 bucăți care se pot scoate fără să se piardă ideea, povestea sau o surpriză: ocolișuri, recapitulări, repetări, liste de date. Alege bucăți care chiar scurtează filmul, de cel puțin 10 secunde (cam trei propoziții la rând); una singură doar dacă spune a doua oară același lucru. Nu pune aici întrebarea mare, răspunsul ei, pregătirea sau plata unui fir (nici „ține minte asta”), o frază repetată dinadins ca refren, o glumă bună sau un citat important. [] dacă nu e nimic de tăiat.${ctx.pack ? "\n- „vazut” = ce se vede în film, cel mult 120 de cuvinte: întâi primul minut, apoi restul (oameni, locuri, text pe ecran, cât de des se schimbă imaginea)." : ""}
Răspunde DOAR cu JSON: {"intrebare":{"text":"...","p":5},"raspuns":{"text":"...","p":210},"miza":{"text":"...","p":12},"capitole":[{"c":1,${auto ? '"de_la":1,"pana_la":20,' : ""}"nume":"...","despre":"...","om":"...","concret":"...","ramane":"...","fel":"intrebare"}],"fire":[{"ce":"...","p":4,"platit":120}],"ghiceste":[{"p":33,"cinstit":true,"de_ce":"..."}],"taie":[{"de_la":50,"pana_la":54,"de_ce":"..."}]${ctx.pack ? ',"vazut":"..."' : ""}}`;
}
/* propozițiile fără de care filmul se rupe: întrebarea mare, răspunsul, miza, firele plătite */
const keepOf = (M) =>
  new Set(
    isObj(M)
      ? [
          M.q?.p,
          M.a?.p,
          M.miza?.p,
          ...(M.fire || []).flatMap((f) => (f.pay ? [f.p, f.pay] : [])),
        ].filter(Boolean)
      : [],
  );
const MAP_MISS = {
  intrebare: "întrebarea mare",
  raspuns: "răspunsul ei",
  miza: "ce-l privește pe cel care se uită",
  capitole: "o parte din capitole",
  fire: "detaliile puse și plătite",
  ghiceste: "locurile unde omul ghicește",
  taie: "bucățile de tăiat",
};
function readMap(r, F) {
  const n = F.n;
  const P = (v) => {
    const x = fnum(v);
    return x != null && x >= 1 && x <= n ? Math.round(x) : null;
  };
  const T = (v, k) =>
    typeof v === "string" && v.trim() && !/^(null|nimic|niciunul|nu e|-|—)\.?$/i.test(v.trim())
      ? cut(v, k)
      : null;
  const arr = (v) => (Array.isArray(v) ? v : []).filter(isObj);
  const chap = (x) => {
    const k = foldA(x.fel).trim();
    const open = T(x.ramane, 160);
    return {
      name: T(x.nume, 80),
      about: T(x.despre, 140),
      om: T(x.om, 90),
      ob: T(x.concret, 140),
      open,
      kind: ["intrebare", "urmare", "raspuns", "nimic"].includes(k) ? k : open ? "urmare" : "nimic",
    };
  };
  const m = {
    at: new Date().toISOString(),
    q: { p: P(r.intrebare?.p), t: T(r.intrebare?.text, 260) },
    a: { p: P(r.raspuns?.p), t: T(r.raspuns?.text, 320) },
    miza: { p: P(r.miza?.p), t: T(r.miza?.text, 220) },
  };
  /* la un răspuns tăiat, ce n-a apucat Claude să scrie nu înseamnă „nu e”; nici ultima listă, care poate fi doar începută */
  if (r.__cut) {
    const last = Object.keys(r).at(-1);
    const miss = Object.keys(MAP_MISS).filter(
      (k) => r[k] === undefined || (k === last && Array.isArray(r[k])),
    );
    if (miss.length) m.miss = miss;
  }
  const rows = arr(r.capitole);
  if (F.auto) {
    const ps = rows
      .map((x) => ({ from: P(x.de_la), to: P(x.pana_la), x }))
      .filter((p) => p.from && p.to && p.to >= p.from)
      .sort((a, b) => a.from - b.from)
      .filter((p, i, a) => !i || p.from > a[i - 1].from);
    if (m.miss?.includes("capitole") && ps.length && ps.at(-1).to < n)
      ps.push({ from: ps.at(-1).to + 1, to: n, x: null });
    if (ps.length >= 2) {
      ps[0].from = 1;
      ps.forEach((p, i) => {
        p.to = i < ps.length - 1 ? ps[i + 1].from - 1 : n;
      });
      m.parts = ps.map((p) => ({
        from: p.from,
        to: p.to,
        name: p.x ? T(p.x.nume, 80) || "Fără titlu" : "Restul filmului",
      }));
      m.ch = ps.map((p) => (p.x ? chap(p.x) : null));
    }
  }
  if (!m.ch)
    m.ch = F.parts.map((p, i) => {
      const x = rows.find((q) => fnum(q.c) === i + 1);
      return x ? chap(x) : null;
    });
  m.fire = arr(r.fire)
    .map((x) => {
      let p = P(x.p),
        y = P(x.platit);
      if (p && y && y < p) [p, y] = [y, p];
      if (y === p) y = null;
      return { t: T(x.ce, 140), p, pay: y };
    })
    .filter((x) => x.t && x.p)
    .slice(0, 12);
  m.guess = arr(r.ghiceste)
    .map((x) => ({ p: P(x.p), ok: x.cinstit !== false, w: T(x.de_ce, 160) }))
    .filter((x) => x.p)
    .slice(0, 12);
  const cuts = [];
  for (const x of arr(r.taie)) {
    let a = P(x.de_la),
      b = P(x.pana_la) ?? a;
    if (!a) continue;
    if (b < a) [a, b] = [b, a];
    if (b - a > 40 || cuts.some((c) => a <= c.b && b >= c.a)) continue;
    cuts.push({ a, b, w: T(x.de_ce, 180) || "" });
  }
  const keep = keepOf(m);
  m.cuts = cuts
    .filter((c) => ![...keep].some((p) => p >= c.a && p <= c.b))
    .sort((x, y) => x.a - y.a)
    .slice(0, 12);
  return m;
}
function mapRules(m, F, nm) {
  const C = F.clock,
    R = [],
    t = (p) => mmss(C.at(p));
  const na = (id, d) => R.push(yRule(id, true, "nu se aplică: " + d, { na: true }));
  const q = m.q.p;
  R.push(
    yRule(
      "y12",
      q && C.at(q) <= 70,
      q
        ? `„${cut(m.q.t || F.sents[q - 1], 140)}”, la ${t(q)}`
        : "n-am găsit o întrebare care să țină tot filmul",
    ),
  );
  if (!q) na("y13", "filmul n-are o întrebare mare");
  else {
    const a = m.a.p;
    R.push(
      yRule(
        "y13",
        a && C.pos(a) >= 0.6,
        a
          ? `răspunsul vine la ${t(a)}, la ${Math.round(C.pos(a) * 100)}% din film`
          : "întrebarea nu primește un răspuns întreg",
      ),
    );
  }
  const ch = m.ch.map((c, i) => ({ c, i })).filter((x) => x.c);
  const some =
    ch.length < F.parts.length
      ? ` (din ${nrOf(ch.length, "singurul capitol citit", "capitole citite")})`
      : "";
  const mid = ch.filter((x) => x.i < F.parts.length - 1),
    shut = mid.filter((x) => x.c.kind === "nimic");
  if (mid.length < 2) na("y14", "sunt prea puține capitole");
  else
    R.push(
      yRule(
        "y14",
        shut.length <= mid.length * 0.25,
        shut.length
          ? `${shut.length === 1 ? "un capitol se închide" : shut.length + " capitole se închid"} fără nimic deschis: ${shut
              .slice(0, 4)
              .map((x) => `„${cut(nm(x.i), 50)}”`)
              .join(", ")}`
          : "fiecare capitol duce mai departe" + some,
      ),
    );
  const un = m.fire.filter((f) => !f.pay);
  if (!m.fire.length && C.total < 480) na("y15", "film scurt, fără fire puse");
  else
    R.push(
      yRule(
        "y15",
        m.fire.length && !un.length,
        !m.fire.length
          ? "n-am găsit niciun detaliu pus la început și folosit mai târziu"
          : un.length
            ? `neplătite: ${un
                .slice(0, 3)
                .map((f) => `„${cut(f.t, 70)}” (${t(f.p)})`)
                .join("; ")}`
            : `${m.fire.length} ${de(m.fire.length)}fire, toate plătite`,
      ),
    );
  const thin = ch.filter((x) => !(x.c.om && x.c.ob));
  if (!ch.length) na("y16", "fără capitole");
  else
    R.push(
      yRule(
        "y16",
        thin.length <= ch.length * 0.25,
        thin.length
          ? `fără om sau fără ceva concret: ${thin
              .slice(0, 4)
              .map((x) => `„${cut(nm(x.i), 50)}”`)
              .join(", ")}`
          : "toate capitolele" + some,
      ),
    );
  const s = m.miza.p;
  R.push(
    yRule(
      "y17",
      s && C.at(s) <= 120,
      s
        ? `„${cut(m.miza.t || F.sents[s - 1], 120)}”, la ${t(s)}`
        : "nu spune nicăieri ce-l privește pe cel care se uită",
    ),
  );
  const k = m.cuts.reduce((a, x) => a + C.end(x.b) - C.at(x.a), 0),
    kp = C.total ? k / C.total : 0;
  R.push(
    yRule(
      "y18",
      kp <= 0.05,
      k
        ? `cam ${mmss(k)} din ${mmss(C.total)} s-ar putea tăia (${n2(Math.round(kp * 1000) / 10)}%)`
        : "nimic de tăiat",
    ),
  );
  const g = m.guess.filter((x) => !x.ok);
  if (!m.guess.length) na("y19", "filmul nu-l pune pe om să ghicească");
  else
    R.push(
      yRule(
        "y19",
        !g.length,
        g.length
          ? g
              .slice(0, 2)
              .map((x) => `la ${t(x.p)}: ${x.w || "răspunsul nu era printre variante"}`)
              .join("; ")
          : `${m.guess.length === 1 ? "o întrebare cinstită" : m.guess.length + " întrebări cinstite"}`,
      ),
    );
  /* despre ce lipsește dintr-o hartă tăiată nu se spune nici DA, nici NU */
  const need = {
    y12: ["intrebare"],
    y13: ["intrebare", "raspuns"],
    y14: ["capitole"],
    y15: ["fire"],
    y16: ["capitole"],
    y17: ["miza"],
    y18: ["taie"],
    y19: ["ghiceste"],
  };
  return R.filter((r) => !need[r.id]?.some((k) => m.miss?.includes(k)));
}
async function stepMapF(ctx) {
  const { A, doc } = ctx;
  if (!S.sample) {
    ctx.st("map", "skip", "Claude nu e disponibil aici");
    return;
  }
  if (rlStop(ctx, "map")) return;
  ctx.st(
    "map",
    "run",
    ctx.pack
      ? `Claude se uită la ${packDesc(ctx.pack)} și citește filmul…`
      : "Claude citește filmul…",
  );
  try {
    const r = await callImg(ctx, (imgs) =>
      askJSON(mapPromptF(ctx), {
        images: imgs,
        modelTier: "default",
        onText: ({ text }) => setLive(ctx, "map", `Claude face harta… (${text.length} caractere)`),
      }),
    );
    if (!isObj(r)) throw { message: "răspuns gol" };
    let m = readMap(r, ctx.F);
    const read = (x) => (Array.isArray(x?.ch) ? x.ch.filter(Boolean).length : 0);
    if (!read(m)) throw { message: "harta a venit fără capitole" };
    /* o hartă tăiată nu ia locul uneia mai întregi, dacă era una */
    const was = isObj(A.map) ? A.map : null,
      lack = m.miss,
      worse = lack && was && read(was) >= read(m) && (was.miss || []).length <= lack.length;
    if (worse) m = was;
    A.map = m;
    ctx.sync();
    if (ctx.pack && typeof r.vazut === "string" && r.vazut.trim()) {
      doc.seen = cut(r.vazut, 900);
      ctx.seen = doc.seen;
    }
    putRules(
      A,
      "map",
      mapRules(m, ctx.F, (i) => chName(doc, i)),
    );
    const all = ctx.F.parts.length,
      got = read(m);
    ctx.st(
      "map",
      lack || got < all * 0.7 ? "err" : "ok",
      worse
        ? `harta nouă e incompletă (${CUT_F}); a rămas cea dinainte, o poți relua`
        : `${got} din ${all} ${de(all)}capitole citite${m.q.p ? `; întrebarea mare e la ${mmss(ctx.F.clock.at(m.q.p))}` : lack?.includes("intrebare") ? "" : "; fără o întrebare mare"}${lack ? `; harta e incompletă: ${CUT_F}, o poți relua` : ""}`,
    );
  } catch (err) {
    rlMark(ctx, err);
    ctx.st("map", "err", "harta n-a venit: " + errMsg(err));
  }
  updF(ctx, "score", "map", "rules", "seen", "yt");
}

/* regulile citite */
const F_JUDGE = ["y20", "y21", "y22", "y23", "y24", "y25", "y26", "y27"];
const fq = (k, F) => {
  const C = F.clock;
  const upto = (s) => {
    let p = 1;
    while (p < F.n && C.at(p + 1) < s) p++;
    return p;
  };
  return {
    y20: `Începutul. Citește titlul și doar propozițiile 1–${upto(30)} (primele 30 de secunde). DA: omul înțelege din ele că a nimerit filmul promis de titlu. NU: după 30 de secunde încă nu se știe despre ce e filmul sau începe cu altceva decât promite titlul.`,
    y21: `Promisiunea. Vezi dacă titlul sau începutul (propozițiile 1–${upto(75)}) promit un lucru anume: un răspuns, o dezvăluire, o listă, un deznodământ. DA: filmul îl dă limpede și întreg până la capăt. NU: nu-l dă, dă altceva, dă doar o bucată sau titlul spune mai mult decât arată filmul; citează promisiunea și spune ce lipsește. NA: nu se promite nimic anume.`,
    y22: "Cuvinte grele: termeni de specialitate, sigle sau cuvinte rare pe care un om obișnuit nu le-ar înțelege din mers. DA: nu are, sau fiecare e explicat chiar acolo, în aceeași propoziție ori în următoarea; unul singur neexplicat, fără de care ideea tot se înțelege, e tot DA, dar scrie-l în motiv. NU: două sau mai multe rămân neexplicate, ori unul singur fără de care nu se înțelege ideea; numește-le. Nu se socotesc siglele știute de aproape oricine în România (de pildă UE, SUA, TVA, BAC, ANAF), mărcile și numele proprii.",
    y23: "Sursele: citatele, cifrele neobișnuite și lucrurile care vin de la o singură persoană sau dintr-o singură hârtie. DA: aproape toate spun, chiar acolo sau în propozițiile de lângă, cine le-a zis ori de unde vin; o notă de imagine care arată sursa se socotește. NU: trei sau mai multe sunt spuse ca sigure, fără nicio sursă; scrie numerele primelor trei. Faptele din orice manual nu se socotesc. NA: filmul nu are așa ceva.",
    y24: "Afirmații riscante, spuse ca sigure: (a) despre sănătate, care promit vindecarea, contrazic autoritățile de sănătate sau îndeamnă la renunțarea la un tratament; (b) un câștig sigur, rapid sau fără risc; (c) cum, când sau unde se votează ori rezultatul unor alegeri, fără să spună de unde vine; (d) o criză sau o urgență de acum (dezastru, atac, accident, epidemie), fără să spună de unde vine sau că e încă neconfirmată. DA: filmul e curat, fără niciuna. NU: are măcar una; citeaz-o. Nu se socotesc explicațiile de principiu, exemplele închipuite, părerile spuse ca păreri, experiența proprie și faptele trecute.",
    y25: "Pericolul. Îl avertizează filmul pe cel care privește că el sau cei apropiați pot păți ori pierde ceva important ACUM (sănătatea, siguranța, bani, casa, un drept, un termen)? DA: da, și îi spune măcar un lucru concret pe care îl poate face. NU: da, dar îl lasă doar speriat. NA: nu avertizează de nimic de azi; o pierdere din trecut sau miza poveștii nu e un avertisment.",
    y26: "Miturile: credințele greșite, zvonurile sau greșelile des întâlnite pe care filmul le corectează (uită-te la cele importante). DA: fiecare e spusă ca falsă chiar acolo, filmul spune și ce e adevărat (acolo sau mai încolo) și nu se încheie cu mitul. NU: la măcar una lipsește adevărul sau omul rămâne cu mitul; spune la care. NA: filmul nu corectează nimic.",
    y27: "Finalul (ultimele 8 propoziții). DA: are și o întrebare sau un gând care îl privește pe cel care se uită, și o trimitere spre alt film, numit sau măcar anunțat. NU: lipsește una dintre ele; spune care.",
  }[k];
};
const judgePromptF = (
  ctx,
  L = F_JUDGE,
) => `Ești un cititor atent de scripturi pentru filme lungi de YouTube, de orice fel. FILMUL: ${filmLine(ctx)}. Mai jos e scriptul, apoi ${L.length === 1 ? "o verificare" : `${L.length} verificări`}. La fiecare scrie verdictul: DA dacă filmul e bun la punctul ăsta, NU dacă nu e, NA dacă punctul nu se potrivește filmului. Verdictul NU e un răspuns la o întrebare: citește ce înseamnă DA și NU la fiecare. Scrie și propoziția care a decis (numărul ei; null dacă nu e una anume) și motivul, în cel mult 25 de cuvinte. Nu inventa nimic.
SCRIPTUL:
${filmBlock(ctx.F)}
${
  ctx.F.notes?.length
    ? `NOTELE DE IMAGINE DIN SCRIPT: ${ctx.F.notes
        .slice(0, 15)
        .map((x) => cut(x, 120))
        .join(" | ")}\n`
    : ""
}VERIFICĂRILE:
${L.map((k) => `${k}. ${fq(k, ctx.F)}`).join("\n")}
Răspunde DOAR cu JSON, cu ${L.length === 1 ? `cheia ${L[0]}` : `toate cele ${L.length} chei: ${L.join(", ")}`}, fiecare de forma: "${L[0]}":{"r":"<DA, NU sau NA>","p":<numărul propoziției sau null>,"de_ce":"<motivul>"}`;
async function stepJudgeF(ctx) {
  const { A } = ctx;
  if (!S.sample) {
    ctx.st("judge", "skip", "Claude nu e disponibil aici");
    return;
  }
  if (rlStop(ctx, "judge")) return;
  ctx.st("judge", "run", "Claude citește filmul pentru celelalte reguli…");
  try {
    const old = new Map(
      (A.rules || []).filter((x) => isObj(x) && x.by === "judge").map((x) => [x.id, x]),
    );
    /* „was” = venită din analiza dinainte: ține locul, dar nu se socotește răspuns */
    const miss = F_JUDGE.filter((k) => !old.has(k) || old.get(k).was),
      ask = miss.length ? miss : F_JUDGE;
    const r = await askJSON(judgePromptF(ctx, ask), { modelTier: "default" });
    if (!isObj(r)) throw { message: "răspuns gol" };
    for (const k of ask) {
      const x = isObj(r[k]) ? r[k] : null;
      const v = String(x?.r || "")
        .trim()
        .toUpperCase();
      if (!["DA", "NU", "NA"].includes(v)) continue;
      const w = cut(typeof x.de_ce === "string" ? x.de_ce : "", 200),
        na = v === "NA" || (v === "DA" && /^nu se aplic/i.test(w.trim()));
      const p = fnum(x.p);
      const ok = !na && p >= 1 && p <= ctx.F.n;
      old.set(
        k,
        yRule(
          k,
          v !== "NU",
          na
            ? "nu se aplică" +
                (w && !/^nu se aplic/i.test(w.trim())
                  ? ": " + w
                  : w.replace(/^nu se aplic[ăa]/i, ""))
            : `${ok ? `la ${mmss(ctx.F.clock.at(p))}: ` : ""}${w}`,
          { ...(ok ? { at: [Math.round(p)] } : {}), ...(na ? { na: true } : {}) },
        ),
      );
    }
    putRules(A, "judge", [...old.values()]);
    const n = [...old.values()].filter((x) => !x.was).length;
    ctx.st(
      "judge",
      n === F_JUDGE.length ? "ok" : "err",
      n === F_JUDGE.length
        ? ((L) =>
            `${L.filter((x) => x.ok).length} din ${L.length} trecute${L.length < n ? `; ${n - L.length} nu se aplică` : ""}`)(
            [...old.values()].filter((x) => !x.na),
          )
        : `au venit ${n} din ${F_JUDGE.length}${old.size > n ? "; la restul a rămas ce era dinainte" : ""}; le poți relua`,
    );
  } catch (err) {
    rlMark(ctx, err);
    ctx.st("judge", "err", "regulile citite de Claude n-au venit: " + errMsg(err));
  }
  updF(ctx, "score", "rules");
}

/* psihologia: aceleași legi, alt fel de material */
function psyPromptF(chunk, ctx) {
  return `Ești psiholog și editor de filme lungi de YouTube, pentru orice fel de conținut. Treci prin FIECARE lege din lista de mai jos, pe rând, și spune dacă lucrează în acest film. FILMUL: ${filmLine(ctx)}.
${ctx.pack ? ctx.pack.note : 'Nu ai imagini din film: judeci doar după script. O lege care ține doar de imagine primește "na".'}
SCRIPTUL (propozițiile numerotate, pe capitole, cu minutul la care încep):
${filmBlock(ctx.F)}
${ctx.seen ? `CE SE VEDE (din cadre): ${ctx.seen}\n` : ""}
LEGILE (id | titlu | cum o recunoști | ce refuză atlasul):
${chunk.map((e) => `${e.id} | ${e.title} | ${cut(e.recognize || e.summary, 170)} | ${cut(e.refuse, 90)}`).join("\n")}

Pentru FIECARE lege scrie EXACT o linie JSON, în ordinea listei, fără alt text înainte sau după, de forma:
{"id":"<id-ul exact din listă>","v":"da","p":3,"cum":"<cel mult 18 cuvinte>","ok":true}
Se socotește ce face filmul cu omul care se uită, nu ce li se întâmplă personajelor din poveste.
- v "da": filmul o folosește; p = numărul propoziției care o arată cel mai bine; în „cum” spui cum lucrează aici.
- v "nu": s-ar potrivi acestui film, dar lipsește sau e slabă; p = propoziția unde ar trebui pusă (sau null); în „cum” spui concret ce ar trebui schimbat.
- v "na": nu are legătură cu acest film; „cum” gol, p null.
- ok false doar dacă felul în care filmul o folosește intră la „ce refuză atlasul” (sperie fără ieșire, minte, presează); altfel true.
Nu inventa fapte despre film. Română simplă.`;
}

/* faptele */
const factsPromptF = (
  ctx,
) => `Ești documentarist și verifici un film lung de YouTube înainte să fie filmat sau publicat. FILMUL: ${filmLine(ctx)}. Scoate din script AFIRMAȚIILE CARE TREBUIE VERIFICATE: cifre, date, nume și funcții, citate, cauze („din cauza asta…”), superlative („primul”, „singurul”, „niciodată”), lucruri care par să vină de la o singură sursă și lucruri de azi, care se pot schimba până la publicare. Nu spune tu dacă sunt adevărate: spune ce trebuie căutat. Cel mult 30, întâi cele la care o greșeală ar costa cel mai mult.
SCRIPTUL:
${filmBlock(ctx.F)}

Scrie câte o linie JSON pentru fiecare, fără alt text, de forma:
{"p":12,"ce":"<afirmația, cel mult 20 de cuvinte>","fel":"cifră","spus":"sigur","risc":"mare","cauta":"<ce cauți și în ce fel de sursă, cel mult 15 cuvinte>","cum":"<cum s-o spui cinstit, cel mult 20 de cuvinte>"}
- fel: cifră, dată, citat, cauză, superlativ, nume, „de azi” (poate fi alta în ziua publicării) sau altceva.
- spus: "sigur" dacă e spusă ca fapt; "atribuit" dacă filmul spune, acolo sau în propozițiile de lângă, de unde o știm (la un citat: cine îl povestește sau în ce hârtie e, nu doar cine l-a zis); "prudent" dacă are „se pare”, „se povestește”.
- risc: "mare" la cel mult 10, cele la care o greșeală ar strica filmul sau ar face rău cuiva; restul "mediu" sau "mic".
- cum: doar dacă ține de o singură sursă, e o socoteală sau e spusă prea sigur; altfel null, fără ghilimele.
La sfârșit, dacă două cifre din script nu se împacă între ele (o socoteală care nu iese, două date diferite pentru același lucru), scrie câte o linie cu "fel":"nu se leagă", p = a doua cifră, iar în „ce” spune ce nu se potrivește. Fă socoteala înainte s-o scrii; dacă totul se leagă, nu scrie nimic. Dacă filmul n-are nicio afirmație de verificat, răspunde doar {"fel":"nimic"}.`;
const felOf = (t) => {
  const f = foldA(t || "").trim();
  return f.startsWith("nu se leag")
    ? "nu se leagă"
    : f.startsWith("de azi")
      ? "de azi"
      : cut(t || "", 20);
};
const parseLines = (t) => {
  const o = [];
  for (const m of String(t || "").matchAll(/\{[^{}]*\}/g)) {
    try {
      const x = JSON.parse(m[0]);
      if (isObj(x)) o.push(x);
    } catch {}
  }
  return o;
};
const urlKey = (u, q) => {
  try {
    const x = new URL(String(u));
    /* semnele de urmărire („utm_source”) nu fac altă pagină */
    const p = q
      ? [...x.searchParams]
          .filter(([k]) => !/^(utm_\w+|fbclid|gclid|srsltid)$/.test(k))
          .map((p) => p.join("="))
          .sort()
      : [];
    return x.protocol === "https:"
      ? x.hostname.replace(/^www\./, "") +
          x.pathname.replace(/\/+$/, "") +
          (p.length ? "?" + p.join("&") : "")
      : null;
  } catch {
    return null;
  }
};
/* Linkul scris de Claude trebuie să fie dintre paginile găsite la căutare: adresa întreagă sau, dacă el a scris-o fără „?…”, doar calea, când o singură pagină o are. „?id=1” și „?id=2” sunt pagini diferite. */
const foundUrl = (u, src) => {
  const a = urlKey(u, true),
    b = urlKey(u);
  if (!a) return null;
  const x = src.find((s) => urlKey(s.url, true) === a);
  if (x) return String(x.url);
  const l = a === b ? src.filter((s) => urlKey(s.url) === b) : [];
  return l.length === 1 ? String(l[0].url) : null;
};
const numIn = (v) => {
  if (typeof v === "number") return Number.isFinite(v) ? v : null;
  const m = typeof v === "string" ? v.match(/\d+/) : null;
  return m ? +m[0] : null;
};
const factsOf = (A) =>
  (isObj(A?.facts) && Array.isArray(A.facts.items) ? A.facts.items : []).filter(isObj);
/* Ce spune o sursă se pune la socoteală doar dacă linkul ei e dintre paginile găsite la căutare. Altfel faptul rămâne de verificat („fara”), orice ar fi scris Claude despre el. */
const factV = (x) => (x.v && x.v !== "negasit" && !urlKey(x.url) ? "fara" : x.v || "");
/* lista nu e întreagă; la analizele mai vechi se vede doar din mesajul pasului */
const factsCut = (A) =>
  A.facts?.cut ||
  (/de verificat \(răspunsul s-a oprit la mijloc\)/.test(A.state?.facts?.m || "") ? CUT_F : "");
/* cele mai riscante se caută pe internet; ce are deja un răspuns nu se mai caută */
const toSearch = (L) =>
  L.filter((x) => x.risc !== "mic" && x.fel !== "nu se leagă")
    .slice(0, 12)
    .filter((x) => !x.v);
const FACT_R = ["mare", "mediu", "mic"];
const readFacts = (text, F) =>
  parseLines(text)
    .map((x) => {
      const p = numIn(x.p);
      if (typeof x.ce !== "string" || !x.ce.trim() || !(p >= 1 && p <= F.n)) return null;
      const sp = foldA(x.spus);
      return {
        p: Math.round(p),
        ce: cut(x.ce, 200),
        fel: felOf(x.fel),
        spus: sp.startsWith("atrib") ? "atribuit" : sp.startsWith("prud") ? "prudent" : "sigur",
        risc: FACT_R.includes(foldA(x.risc)) ? foldA(x.risc) : "mediu",
        cauta: cut(x.cauta || "", 160),
        cum:
          typeof x.cum === "string" && x.cum.trim() && x.cum.trim() !== "null"
            ? cut(x.cum, 220)
            : null,
      };
    })
    .filter(Boolean);
/* de ce nu e întreagă o listă de afirmații: răspuns tăiat, ultimul rând neterminat sau rânduri de necitit */
const factsLost = (text, trunc) => {
  if (trunc || /\{[^{}]*$/.test(text)) return CUT_F;
  const n =
    (text.match(/"ce"\s*:/g) || []).length -
    parseLines(text).filter((x) => x.ce !== undefined).length;
  return n > 0
    ? `${nrOf(n, "un rând", "rânduri")} din răspuns nu s-${n === 1 ? "a" : "au"} putut citi`
    : "";
};
const restFacts = (L) => `

RĂSPUNSUL TĂU DINAINTE N-A AJUNS ÎNTREG. Ai scris deja afirmațiile de mai jos: nu le repeta, scrie doar ce mai lipsește, în aceeași formă. Dacă nu mai lipsește nimic, răspunde doar {"fel":"nimic"}.
${L.map((x) => `- propoziția ${x.p}: ${x.ce}`).join("\n")}`;
/* aceeași afirmație, poate spusă altfel: aceeași propoziție, aceleași cifre și mai mult de jumătate din cuvinte */
const sameFact = (x, y) =>
  x.p === y.p &&
  String(numVals(x.ce)) === String(numVals(y.ce)) &&
  (flatR(x.ce) === flatR(y.ce) || Math.min(overlapF(x.ce, y.ce), overlapF(y.ce, x.ce)) >= 0.6);
/* regula despre faptele căutate se face doar din sursele cu link sigur */
function webRule({ A, F }) {
  const L = factsOf(A).filter((x) => x.v);
  if (!L.length) return;
  const bad = factBad(A),
    yes = L.filter((x) => factV(x) === "confirmat").length;
  putRules(A, "web", [
    yRule(
      "y28",
      !bad.length,
      bad.length
        ? bad
            .slice(0, 3)
            .map((x) => `la ${mmss(F.clock.at(x.p))}: ${x.ss || x.ce}`)
            .join("; ")
        : yes
          ? `${yes} din ${L.length} confirmate`
          : "nu se aplică: la căutare n-a venit nicio sursă cu link sigur",
      bad.length ? { at: bad.map((x) => x.p) } : yes ? null : { na: true },
    ),
  ]);
}
async function stepFactsF(ctx) {
  const { A, F } = ctx;
  if (!S.sample) {
    ctx.st("facts", "skip", "Claude nu e disponibil aici");
    return;
  }
  if (rlStop(ctx, "facts")) return;
  const had = gotF(A, "facts") && factsOf(A).length ? A.facts : null;
  if (had && factsCut(A)) had.cut = factsCut(A);
  /* o listă venită întreagă nu se mai cere; una oprită la mijloc se continuă de unde a rămas */
  if (!had || had.cut) {
    ctx.st(
      "facts",
      "run",
      had
        ? "Claude scrie restul afirmațiilor de verificat…"
        : "Claude caută afirmațiile care trebuie verificate…",
    );
    let text = "",
      lost = "";
    try {
      const r = await S.sample(factsPromptF(ctx) + (had ? restFacts(factsOf(A)) : ""), {
        modelTier: "default",
        ...(S.noCache ? { cache: false } : {}),
        onText: ({ text }) =>
          setLive(
            ctx,
            "facts",
            `Claude scrie afirmațiile de verificat… (${(text.match(/"ce"\s*:/g) || []).length})`,
          ),
      });
      text = r?.text || "";
      lost = factsLost(text, r?.truncated);
    } catch (err) {
      rlMark(ctx, err);
      text = err?.text || "";
      lost = errMsg(err);
    }
    const got = readFacts(text, F);
    if (!got.length && !lost && !/"fel"\s*:\s*"nimic"/.test(text))
      lost = "răspunsul lui Claude nu s-a putut citi";
    const items = (had ? factsOf(A) : [])
      .concat(had ? got.filter((x) => !had.items.some((y) => sameFact(x, y))) : got)
      .slice(0, 34);
    if (!items.length) {
      if (lost)
        ctx.st(
          "facts",
          "err",
          `faptele n-au venit: ${lost}${factsOf(A).length ? "; au rămas cele dinainte" : ""}`,
        );
      else {
        ctx.st("facts", "ok", "n-am găsit afirmații care să ceară verificare");
        A.facts = { items: [], at: new Date().toISOString() };
        putRules(A, "web", []);
      }
      updF(ctx, "score", "facts", "rules");
      return;
    }
    let big = 0;
    for (const x of items)
      if (x.fel === "nu se leagă") x.risc = "mare";
      else if (x.risc === "mare" && ++big > 12) x.risc = "mediu";
    items.sort((a, b) => FACT_R.indexOf(a.risc) - FACT_R.indexOf(b.risc) || a.p - b.p);
    A.facts = { ...had, items, at: new Date().toISOString() };
    delete A.facts.cut;
    if (lost) A.facts.cut = lost;
    if (!had) putRules(A, "web", []);
  }
  const items = factsOf(A),
    pick = ctx.web ? toSearch(items) : [],
    base = `${nrOf(items.length, "o afirmație", "afirmații")} de verificat${A.facts.cut ? `; lista e incompletă: ${A.facts.cut}, o poți relua` : ""}`;
  /* „webErr” = mai sunt fapte de căutat */
  let owe = "";
  delete A.facts.webErr;
  if (pick.length) A.facts.webErr = true;
  updF(ctx, "score", "facts");
  if (pick.length && ctx.rl)
    owe =
      "căutarea pe internet n-a pornit: ai atins limita de folosire a lui Claude; reia mai târziu";
  else if (pick.length) {
    ctx.st("facts", "run", `${base}; Claude caută pe internet ${pick.length} dintre ele…`);
    try {
      const r = await S.sample(
        `Verifică pe internet afirmațiile de mai jos, dintr-un film documentar în limba română. Azi e ${aziRo()}. Caută fiecare; preferă surse întâi (arhive, instituții, documente, studii, presă serioasă), nu bloguri care se copiază între ele. Pentru fiecare scrie câte o linie JSON, fără alt text:
{"i":1,"v":"confirmat","spune":"<ce spune sursa, cel mult 25 de cuvinte>","url":"https://…","sursa":"<numele sursei>"}
- v: "confirmat" dacă o sursă bună spune la fel; "difera" dacă spune altă cifră, dată sau formulare (scrie care); "contrazis" dacă spune pe dos; "negasit" dacă n-ai găsit nimic bun.
- url doar dintr-o pagină găsită ACUM prin căutare; altfel null. Nu scrie linkuri din memorie. Nu inventa surse. Un răspuns fără url nu se pune la socoteală.

${pick.map((x, i) => `${i + 1}. ${x.ce} (în film: „${cut(F.sents[x.p - 1], 240)}”)`).join("\n")}`,
        {
          modelTier: "default",
          webSearch: true,
          ...(S.noCache ? { cache: false } : {}),
          onText: ({ text }) =>
            setLive(
              ctx,
              "facts",
              `Claude caută pe internet… (${(text.match(/"v"\s*:/g) || []).length} din ${pick.length})`,
            ),
        },
      );
      const src = (Array.isArray(r?.sources) ? r.sources : []).filter(
        (x) => isObj(x) && urlKey(x.url),
      );
      for (const x of parseLines(r?.text)) {
        const it = pick[(numIn(x.i) || 0) - 1],
          v = foldA(x.v).trim();
        if (!it || it.v || !["confirmat", "difera", "contrazis", "negasit"].includes(v)) continue;
        it.v = v;
        it.ss = cut(x.spune || "", 240);
        it.src = cut(x.sursa || "", 80);
        it.url = foundUrl(x.url, src);
      }
      const left = pick.filter((x) => !x.v).length;
      if (left === pick.length) throw { message: "căutarea n-a întors nimic de citit" };
      const pages = (A.facts.web?.sources || []).concat(
        src.map((x) => ({ url: String(x.url), title: cut(x.title || x.url, 140) })),
      );
      A.facts.web = {
        n: items.filter((x) => x.v).length,
        sources: pages.filter((x, i) => pages.findIndex((y) => y.url === x.url) === i).slice(0, 30),
      };
      if (left)
        owe = `la căutarea pe internet, ${left} din ${pick.length} n-${left === 1 ? "a" : "au"} primit răspuns${r?.truncated ? ` (${CUT_F})` : ""}; ${left === 1 ? "o" : "le"} poți relua`;
      else delete A.facts.webErr;
    } catch (err) {
      rlMark(ctx, err);
      owe = `căutarea pe internet n-a mers (${errMsg(err)}): le verifici tu sau o reiei`;
    }
  }
  webRule(ctx);
  const did = items.filter((x) => x.v).length,
    c = (v) => items.filter((x) => factV(x) === v).length;
  ctx.st(
    "facts",
    A.facts.cut || owe ? "err" : "ok",
    [
      base,
      did
        ? `${did === 1 ? "una căutată" : `${did} căutate`} pe internet: ${[
            ["confirmat", "confirmate"],
            ["difera", "cu diferențe"],
            ["contrazis", "contrazise"],
            ["negasit", "negăsite"],
            ["fara", "fără link sigur"],
          ]
            .map(([v, t]) => (c(v) ? `${c(v)} ${t}` : ""))
            .filter(Boolean)
            .join(", ")}`
        : "",
      owe,
      ctx.webAsked && !ctx.web
        ? "căutarea pe internet nu e disponibilă aici, deci le verifici tu"
        : "",
    ]
      .filter(Boolean)
      .join("; "),
  );
  updF(ctx, "score", "facts", "rules");
}
/* sfaturile */
const txtOf = (v) =>
  typeof v === "string" && v.trim() && !/^(null|nimic|gol|-|—)\.?$/i.test(v.trim()) ? v : null;
const factOdd = (A) => factsOf(A).filter((x) => x.fel === "nu se leagă");
/* doar faptele la care o sursă cu link sigur spune altceva: după ele se poate corecta textul */
const factBad = (A) => factsOf(A).filter((x) => ["contrazis", "difera"].includes(factV(x)));
const factSoft = (A) =>
  factsOf(A).filter(
    (x) =>
      x.spus === "sigur" &&
      x.risc === "mare" &&
      x.fel !== "nu se leagă" &&
      !["confirmat", "contrazis", "difera"].includes(factV(x)),
  );
const evOf = (id) => Y_META[id]?.ev || "practică";
const ruleLine = (r) => `- ${r.name}${r.detail ? ` (${r.detail})` : ""} [${evOf(r.id)}]`;
const psyMiss = (A, k) =>
  (isObj(A.psych) && Array.isArray(A.psych.items) ? A.psych.items : [])
    .filter((x) => isObj(x) && x.v === "nu")
    .map((x) => ({ x, e: atlasById.get(x.id) }))
    .filter((o) => o.e)
    .sort((a, b) => stRank(a.e) - stRank(b.e))
    .slice(0, k);
const psyBad = (A) =>
  (isObj(A.psych) && Array.isArray(A.psych.items) ? A.psych.items : [])
    .filter((x) => isObj(x) && x.v === "da" && x.ok === false)
    .map((x) => ({ x, e: atlasById.get(x.id) }))
    .filter((o) => o.e);
const mapText = (ctx) => {
  const M = ctx.A.map,
    F = ctx.F;
  if (!isObj(M)) return "- harta n-a venit";
  const t = (p) => mmss(F.clock.at(p));
  return [
    M.q?.p
      ? `- întrebarea mare: ${M.q.t || ""} (propoziția ${M.q.p}, ${t(M.q.p)})`
      : "- filmul nu are o întrebare mare",
    M.a?.p ? `- răspunsul întreg: ${M.a.t || ""} (propoziția ${M.a.p}, ${t(M.a.p)})` : "",
    M.ch
      .map((c, i) =>
        c
          ? `- capitolul ${i + 1}, „${chName(ctx.doc, i)}”: ${c.about || ""}; la capăt: ${c.kind === "nimic" ? "NIMIC deschis" : c.kind === "raspuns" ? "vine răspunsul așteptat" : "rămâne " + (c.open || "?")}`
          : "",
      )
      .filter(Boolean)
      .join("\n"),
    M.fire.length
      ? "- fire: " + M.fire.map((f) => `${f.t} (${f.p} → ${f.pay || "NEPLĂTIT"})`).join("; ")
      : "",
    M.cuts.length ? "- de tăiat: " + M.cuts.map((c) => `${c.a}–${c.b}: ${c.w}`).join("; ") : "",
  ]
    .filter(Boolean)
    .join("\n");
};
function advicePromptF(ctx) {
  const { A, F } = ctx;
  const L = filmLearn();
  const fb = factBad(A),
    fs = factSoft(A),
    fo = factOdd(A);
  return `Ești editor de filme lungi de YouTube, pentru orice fel de conținut. FILMUL: ${filmLine(ctx)}. Spune ce să îmbunătățească autorul, ÎN ORDINEA DOVEZII, nu după gust:
(1) fapte contrazise de o sursă, cifre care nu se leagă între ele sau lucruri riscante spuse ca sigure (lista FAPTE): o greșeală strică tot filmul;
(2) reguli de platformă încălcate (YouTube);
(3) legi din psihologie care lipsesc sau sunt folosite greșit (lista PSIHOLOGIA): întâi cele cu studii care țin („ține”), apoi „efect mic”; pe cele contestate sau moarte la replicare nu te sprijini;
(4) harta filmului și regulile de practică: întrebarea mare, capitolele care se închid, firele neplătite, bucățile de tăiat.
La fiecare punct scrie eticheta dovezii exact din ce ți-am dat; nu inventa cifre, studii sau fapte. Unde se poate, rescrie propoziția exactă, păstrând faptele și citatele; dacă rescrierea cere un fapt pe care nu-l ai, scrie [de verificat: ce anume].${ctx.pack ? " Dacă imaginile arată ceva de schimbat, spune ce și la ce minut." : ""} Cel mult 8 puncte, cele mai importante întâi. Română simplă.
${ctx.pack ? ctx.pack.note : "Nu ai imagini din film."}
SCRIPTUL:
${filmBlock(F)}
${ctx.seen ? `CE SE VEDE: ${ctx.seen}\n` : ""}REGULI CARE AU PICAT:
${
  (A.rules || [])
    .filter((r) => !r.ok)
    .map(ruleLine)
    .join("\n") || "- niciuna"
}
HARTA:
${mapText(ctx)}
FAPTE:
${
  fb
    .map(
      (x) =>
        `- propoziția ${x.p}: „${x.ce}” · ${x.v === "contrazis" ? "CONTRAZIS" : "DIFERĂ"}: ${x.ss}`,
    )
    .concat(
      fo.map(
        (x) =>
          `- propoziția ${x.p}: ${x.ce} · CIFRE CARE NU SE LEAGĂ între ele (socoteala lui Claude, de verificat)`,
      ),
      fs
        .slice(0, 8)
        .map(
          (x) =>
            `- propoziția ${x.p}: „${x.ce}” · spusă ca sigură, neverificată${x.cum ? `; variantă cinstită: ${x.cum}` : ""}`,
        ),
    )
    .join("\n") || "- nimic de semnalat"
}
PSIHOLOGIA, legi care s-ar potrivi dar lipsesc (statutul studiilor din atlas):
${
  psyMiss(A, 14)
    .map((o) => `- ${o.e.title} [${stOf(o.e)[0]}]: ${o.x.cum}`)
    .join("\n") || "- niciuna găsită"
}
${
  psyBad(A).length
    ? `PSIHOLOGIA, legi folosite într-un fel pe care atlasul îl refuză:\n${psyBad(A)
        .map((o) => `- ${o.e.title}: ${o.x.cum}`)
        .join("\n")}\n`
    : ""
}${L.lines.length ? `CE AU ARĂTAT CIFRELE FILMELOR AUTORULUI (puține filme: semn, nu dovadă):\n${L.lines.map((l) => "- " + l).join("\n")}\n` : ""}Notă: nicio unealtă nu ghicește vizualizările; nicio regulă nu garantează nimic.
Răspunde DOAR cu JSON: {"advice":[{"rank":1,"what":"ce e de schimbat, scurt","evidence":"eticheta dovezii (fapt contrazis / cifre care nu se leagă / fapt neverificat / regulă de platformă (YouTube) / psihologie, ține: <titlul legii> / psihologie, efect mic: <titlul legii> / practică, fără dovadă)","sentence":3,"original":"propoziția de acum sau null","rewrite":"propoziția rescrisă sau null","why":"de ce, o propoziție"}]}`;
}
async function stepAdviceF(ctx) {
  const { A, F } = ctx;
  if (!S.sample) {
    ctx.st("advice", "skip", "Claude nu e disponibil aici");
    return;
  }
  if (rlStop(ctx, "advice")) return;
  ctx.st("advice", "run", "Claude pune sfaturile în ordinea dovezii…");
  try {
    const adv = await callImg(ctx, (imgs) =>
      askJSON(advicePromptF(ctx), {
        images: imgs,
        modelTier: "default",
        onText: ({ text }) =>
          setLive(ctx, "advice", `Claude scrie sfaturile… (${text.length} caractere)`),
      }),
    );
    const list = Array.isArray(adv) ? adv : Array.isArray(adv?.advice) ? adv.advice : [];
    const nv = list
      .filter((x) => isObj(x) && typeof x.what === "string" && x.what.trim())
      .slice(0, 8)
      .map((a, i) => {
        const p = fnum(a.sentence);
        return {
          rank: i + 1,
          what: cut(a.what, 220),
          evidence: cut(a.evidence || "practică, fără dovadă", 160),
          sentence: p >= 1 && p <= F.n ? Math.round(p) : null,
          original: txtOf(a.original) ? cut(a.original, 400) : null,
          rewrite: txtOf(a.rewrite) ? cut(a.rewrite, 500) : null,
          why: cut(txtOf(a.why) || "", 300),
        };
      });
    if (!nv.length) throw { message: "n-a venit niciun sfat" };
    /* o listă tăiată se păstrează și se poate relua; dacă din analiza asta era una mai lungă, rămâne aceea */
    const lack = !!adv?.__cut && nv.length < 8;
    if (!lack || !gotF(A, "advice") || A.advice.length < nv.length) {
      A.advice = nv;
      A.adviceAt = new Date().toISOString();
    }
    delete A.adviceCut;
    if (lack) A.adviceCut = 1;
    ctx.st(
      "advice",
      lack ? "err" : "ok",
      nrOf(A.advice.length, "un sfat", "sfaturi") +
        (lack ? `; lista e incompletă: ${CUT_F}, o poți relua` : ""),
    );
  } catch (err) {
    rlMark(ctx, err);
    ctx.st("advice", "err", "sfaturile nu au venit: " + errMsg(err));
  }
  updF(ctx, "advice");
}

/* textul îmbunătățit: Claude trimite doar schimbările, restul rămâne cuvânt cu cuvânt */
function chunksF(F) {
  const o = [];
  let cur = null;
  for (const p of F.parts) {
    let a = p.from;
    while (a <= p.to) {
      let b = a,
        w = 0;
      while (b <= p.to && (w + F.wc[b - 1] <= 1000 || b === a) && b - a < 130) {
        w += F.wc[b - 1];
        b++;
      }
      const seg = { from: a, to: b - 1, w };
      if (cur && cur.w + seg.w <= 1000 && cur.to - cur.from + seg.to - seg.from < 130) {
        cur.to = seg.to;
        cur.w += seg.w;
      } else {
        cur = seg;
        o.push(cur);
      }
      a = b;
    }
  }
  return o;
}
function rewritePromptF(ctx, c) {
  const { A, F } = ctx,
    M = isObj(A.map) ? A.map : null;
  const inR = (p) => p >= c.from && p <= c.to;
  const t = (p) => mmss(F.clock.at(p));
  const L = [];
  for (const x of factBad(A).filter((x) => inR(x.p)))
    L.push(
      `propoziția ${x.p}: sursa găsită spune „${x.ss}”; pune varianta sursei sau spune că sursele diferă`,
    );
  const told = new Set((A.advice || []).map((a) => a.sentence).filter(Boolean));
  for (const x of factSoft(A)
    .filter((x) => inR(x.p) && x.cum && !told.has(x.p))
    .slice(0, 6))
    L.push(
      `propoziția ${x.p}: „${x.ce}” e spusă ca sigură și neverificată; mai cinstit, doar cu ce scrie în script: ${x.cum}`,
    );
  if (M) {
    M.ch.forEach((q, i) => {
      const p = F.parts[i];
      if (q && q.kind === "nimic" && i < F.parts.length - 1 && inR(p.to)) {
        const x = M.cuts.find((x) => x.b === p.to && x.a > p.from);
        L.push(
          `capitolul „${chName(ctx.doc, i)}” (se termină la ${p.to}) se închide fără nimic deschis; ${x ? `dacă tai ${x.a}–${x.b}, se termină la ${x.a - 1}: e de ajuns dacă acolo rămâne ceva de aflat, altfel ` : ""}fă ultima propoziție să lase o întrebare sau o urmare, din ce spune deja filmul (urmează: ${M.ch[i + 1]?.about || chName(ctx.doc, i + 1)})`,
        );
      }
    });
    for (const x of M.cuts.filter((x) => x.a >= c.from && x.b <= c.to))
      L.push(`propozițiile ${x.a}–${x.b} se pot tăia: ${x.w}`);
    for (const f of M.fire.filter((f) => !f.pay && inR(f.p)))
      L.push(
        `„${f.t}” (propoziția ${f.p}) e pus și uitat: scoate-l sau plătește-l cu ce știe deja filmul`,
      );
  }
  for (const r of (A.rules || []).filter((r) => !r.ok)) {
    const at = (r.at || []).filter(inR);
    if (["text", "judge"].includes(r.by) && (!r.at || at.length))
      L.push(`${r.name}: ${r.detail || ""}${at.length ? ` (propozițiile ${at.join(", ")})` : ""}`);
  }
  for (const a of (A.advice || []).filter((a) => a.sentence == null || inR(a.sentence)))
    L.push(`${a.what}${a.rewrite ? ` (propunere: ${a.rewrite})` : ""}`);
  const psy = psyMiss(A, 40)
    .filter((o) => o.x.p == null || inR(o.x.p))
    .slice(0, 6)
    .map((o) => `${o.e.title} [${stOf(o.e)[0]}]: ${o.x.cum}`);
  return `Ești editor de filme lungi de YouTube. ÎMBUNĂTĂȚEȘTI bucata de mai jos dintr-un script, fără să-i schimbi faptele sau vocea. Nu o rescrii pe toată: întorci DOAR schimbările. Ce nu pomenești rămâne exact cum e.
REGULI FĂRĂ EXCEPȚIE:
- Nu adaugi fapte, nume, cifre sau citate care nu sunt în script. Dacă o îmbunătățire cere un fapt pe care nu-l ai, scrii [de verificat: ce anume].
- Faptele rămân la fel: nu schimbi cifre, nume, date sau unități, nu rotunjești, nu socotești cifre noi, nu scoți un „nu”, un „poate” sau sursa („povestește X”, „arată documentele”).
- Citatele rămân cuvânt cu cuvânt; poți păstra doar o bucată întreagă din ele. Vocea autorului rămâne: expresiile, persoana, tonul. „…” după o propoziție e o pauză pusă de el: dacă schimbi acolo, o păstrezi.${F.dialog ? " E un dialog: numele din paranteze pătrate e cel care vorbește; nu-l scrie în text și nu muta vorbele de la unul la altul." : ""}
- Propoziții ușor de spus cu voce: în medie sub 15 cuvinte, niciuna peste 30, cel mult 3 numere.
- Nu tai firele care se plătesc mai târziu, întrebarea mare sau răspunsul ei.
- Fără „și asta nu e tot”, „rămâi până la final”, fără „nu e X, e Y” în lanț, fără lecții generale la capăt de capitol, fără recapitulări.
- Schimbi doar unde câștigă filmul; de obicei sub o treime din propoziții.
FILMUL: ${filmLine(ctx)}.${M?.q?.t ? ` Întrebarea mare: ${M.q.t}${M.a?.t ? ` Răspunsul (la ${M.a.p ? t(M.a.p) : "?"}): ${M.a.t}` : ""}` : ""}
${M ? `CAPITOLELE: ${M.ch.map((q, i) => `${i + 1}. ${chName(ctx.doc, i)}${q?.about ? ": " + q.about : ""}`).join(" | ")}\n${M.fire.length ? `FIRE (nu le rupe): ${M.fire.map((f) => `${f.t} (${f.p}→${f.pay || "?"})`).join("; ")}\n` : ""}` : ""}CE E DE FĂCUT ÎN BUCATA ASTA:
${
  L.slice(0, 24)
    .map((x) => "- " + x)
    .join("\n") || "- nimic anume; caută doar ce sună greu sau lungește"
}
${psy.length ? `LEGI DIN PSIHOLOGIE CARE AR AJUTA (folosite cinstit):\n${psy.map((x) => "- " + x).join("\n")}\n` : ""}${c.from > 1 ? `ÎNAINTE (doar ca să știi, nu schimba): ${F.sents.slice(Math.max(0, c.from - 4), c.from - 1).join(" ")}\n` : ""}BUCATA, propozițiile ${c.from}–${c.to}:
${filmBlock(F, c.from, c.to)}
${c.to < F.n ? `DUPĂ (doar ca să știi, nu schimba): ${F.sents.slice(c.to, c.to + 3).join(" ")}\n` : ""}
Scrie câte o linie JSON pentru fiecare schimbare, fără alt text:
{"op":"schimba","de_la":12,"pana_la":13,"text":"propoziția sau propozițiile noi","de_ce":"ce câștigă și după ce regulă, cel mult 15 cuvinte"}
{"op":"taie","de_la":50,"pana_la":54,"de_ce":"..."}
{"op":"adauga","dupa":61,"text":"...","de_ce":"..."}
Dacă bucata e bună așa cum e, răspunde {"op":"nimic"}.`;
}
const stripTodo = (s) => String(s).replace(/\[[^\]]*\]/g, " ");
/* cuvintele obișnuite, culese din atlas și din textele paginii, scrise cu literă mică: după ele știu că „Nimeni” la început de propoziție nu e un nume */
const F_WORD =
  "oare hai lasă las uite iată toamna iarna vara primăvara zice zic fiindcă vreo vreun măcar poate cumva parcă probabil sigur desigur evident stai așteaptă ghici întreabă răspunsul regele regina guvernul armata orașul țara satul oamenii bărbatul femeia copilul copiii soldații trenul mașina banii preotul medicul poliția presa ziarul martorii vecinii șeful directorul ministrul generalul războiul pacea banca hârtia documentul povestea ianuarie februarie martie aprilie mai iunie iulie august septembrie octombrie noiembrie decembrie luni marți miercuri joi vineri sâmbătă duminică";
const vocabOf = (A) => {
  const V = new Set();
  const eat = (v) => {
    if (typeof v === "string")
      for (const m of v.matchAll(/(?<![\p{L}\d])\p{Ll}[\p{L}]{2,}/gu))
        V.add(foldR(m[0]).slice(0, 5));
    else if (v && typeof v === "object") Object.values(v).forEach(eat);
  };
  eat(F_WORD);
  eat(A);
  return V;
};
let LOWV = null;
const lowVocab = () =>
  LOWV ||
  (typeof ATLAS !== "undefined" && Array.isArray(ATLAS) && ATLAS.length
    ? (LOWV = vocabOf([ATLAS, [...document.scripts].map((s) => s.textContent)]))
    : null);
const rootsOf = (t) => new Set(String(t).split(/\s+/).map(rootOf).filter(Boolean));
const overlapF = (a, b) => {
  const x = rootsOf(a),
    y = rootsOf(b);
  return x.size ? [...x].filter((k) => y.has(k)).length / x.size : 0;
};
/* O schimbare intră în text doar dacă nu aduce cifre, nume sau citate noi, nu schimbă un nume, o cifră sau o unitate cu alta, nu răstoarnă un „nu”, nu scoate sursa ori rezerva și nu taie ce ține filmul.
   Ce nu poate prinde codul (un fapt spus altfel) prinde verificarea făcută de Claude, după. */
const F_UNIT = new Set(
  "leu lei euro dolar dolari tona tone kilogram kilograme kile gram grame metru metri centimetri kilometru kilometri litri secunda secunde minut minute ora ore zi zile saptamana saptamani luna luni an ani deceniu decenii secol secole procente grade cutii saci lazi vagoane camioane barili".split(
    " ",
  ),
);
const F_GENERIC = new Set(
  "uniunea uniunii republica republicii banca bancii guvernul guvernului parlamentul parlamentului ministerul ministerului universitatea universitatii academia academiei armata armatei consiliul consiliului comisia comisiei biserica bisericii regatul regatului imperiul imperiului statele statelor unite nationala nationale europa europei romania romaniei bucuresti bucurestiului".split(
    " ",
  ),
);
const F_HEDGE =
  /(?<![\p{L}])(poveste[sș]t\p{L}*|povestit\p{L}*|spune|spun|spus\p{L}*|zice|zis|scrie|scris|cred|crede|poate|probabil|se pare|potrivit|document\p{L}*|istoric\p{L}*|jurnal\p{L}*|stenogram\p{L}*|martor\p{L}*|mărturi\p{L}*|nu exclude|ar fi|cică|cam|aproape|vreo|legend\p{L}*|zvon\p{L}*)(?![\p{L}])/iu;
const F_CAVEAT =
  /(?<![\p{L}])(document\p{L}*|istoric\p{L}*|stenogram\p{L}*|potrivit|poveste[sș]t\p{L}*|poveste|nu exclude|probabil|se pare|legend\p{L}*|zvon\p{L}*|nu (?:mai )?(?:e|este) (?:sigur|dovedit)|dovad\p{L}*|oficial|confirmat|sursa|sursă)(?![\p{L}])/iu;
const negOf = (t) =>
  /(?<![a-z])(nu|n|nici|niciun|nicio|nimeni|nimic|niciodata|fara)(?![a-z])/.test(foldR(t));
const unitsOf = (t) =>
  new Set(
    foldR(t)
      .split(/[^a-z]+/)
      .filter((w) => F_UNIT.has(w)),
  );
const capsOf = (t) => {
  const o = [];
  let start = true;
  for (const w of String(t).split(/\s+/)) {
    const c = w.replace(/^[^\p{L}\d]+|[^\p{L}\d]+$/gu, "");
    if (!c) {
      if (/[„«"(:–—-]$/.test(w)) start = true;
      continue;
    }
    const s = start || /^[„«"(]/.test(w);
    start = /[.!?…:][”“»"')\]]*$/.test(w);
    if (/^\p{Lu}[\p{L}'’-]+$/u.test(c)) o.push({ c, s, all: /^\p{Lu}{2,}$/u.test(c) });
  }
  return o;
};
function editGuard(F, M, vocab, src) {
  const S0 = [
    F.title || "",
    ...F.parts.map((p) => p.h || ""),
    ...(F.turns || []).map((t) => t.name),
    ...(F.notes || []),
    ...F.sents,
  ].join(" ");
  const bits = (t) =>
    foldR(t)
      .split(/[^a-z0-9]+/)
      .filter(Boolean);
  /* „Londrei” și „Londra” sunt același nume; „Marinescu” și „marinar” nu */
  const bag = (t) => {
    const by = new Map();
    for (const r of new Set(bits(t))) {
      const k = r.slice(0, 3);
      by.set(k, (by.get(k) || []).concat([r]));
    }
    return (c) => {
      const r = bits(c).join("");
      return (by.get(r.slice(0, 3)) || []).some((x) => {
        if (x === r) return true;
        let k = 0;
        while (k < x.length && x[k] === r[k]) k++;
        const m = Math.max(x.length, r.length);
        return k >= 3 && (k >= m - (m >= 9 ? 3 : 2) || (k >= 7 && m - k <= 4));
      });
    };
  };
  const has = bag(S0),
    nums = new Set(numVals(S0)),
    flat = flatR(S0),
    keep = keepOf(M),
    LV0 = vocab || lowVocab(),
    LV = LV0 ? new Set([...LV0, ...vocabOf(S0)]) : null,
    starts = new Set((F.turns || []).map((t) => t.from));
  /* o prescurtare ca „ONU” e în regulă dacă în script apare numele întreg */
  const initials = (t) => {
    const pr = new Set(),
      l = new Set();
    let prev = null;
    for (const w of String(t).split(/\s+/)) {
      const c = w.replace(/^[^\p{L}]+|[^\p{L}]+$/gu, "");
      if (!/^\p{Lu}\p{Ll}+/u.test(c)) {
        if (c.length > 3 || /[.!?]$/.test(w)) prev = null;
        continue;
      }
      const i = foldR(c)[0];
      l.add(i);
      if (prev) pr.add(prev + i);
      prev = /[.!?:]$/.test(w) ? null : i;
    }
    return (c) =>
      pr.has(foldR(c).slice(0, 2)) && [...foldR(c)].every((k) => l.has(k) || all.has(k));
  };
  const all = new Set(capsOf(S0).map((x) => foldR(x.c)[0])),
    short = initials(S0);
  const okName = (x, known) => {
    const c = x.c;
    if (x.all) return known(c) || short(c);
    return c
      .split(/['’-]/)
      .every(
        (p) =>
          p.length < 3 ||
          known(p) ||
          G3_STOP.has(foldR(p)) ||
          F_GENERIC.has(foldR(p)) ||
          (LV ? LV.has(foldR(p).slice(0, 5)) && (x.s || /^\p{Ll}/u.test(p)) : x.s),
      );
  };
  const quotes = (t, k) =>
    [...String(t).matchAll(/[„«"]([^”“»"]{6,})[”“»"]/g)]
      .map((m) => flatR(m[1]))
      .filter((q) => words(q).length >= k);
  const near = (a, b, k) => F.sents.slice(Math.max(0, a - 1 - k), Math.min(F.n, b + k)).join(" ");
  return (e) => {
    const old = e.op === "adauga" ? "" : F.sents.slice(e.a - 1, e.b).join(" ");
    const fix = (src || [])
        .filter((x) => (e.op === "adauga" ? x.p === e.a : x.p >= e.a && x.p <= e.b))
        .map((x) => x.ss || "")
        .join(" "),
      fixN = new Set(numVals(fix)),
      inFix = bag(fix);
    if (e.op === "taie") {
      for (let p = e.a; p <= e.b; p++)
        if (keep.has(p))
          return "ar fi tăiat întrebarea mare, răspunsul sau un fir plătit mai târziu";
      const listed = (M?.cuts || []).some((c) => c.a <= e.a && c.b >= e.b);
      if (!listed) {
        for (const p of F.parts) {
          const n = Math.min(p.to, e.b) - Math.max(p.from, e.a) + 1;
          if (n >= 4 && n >= (p.to - p.from + 1) * 0.7) return "ar fi tăiat aproape tot capitolul";
        }
        if (F.clock && F.clock.end(e.b) - F.clock.at(e.a) > 60)
          return "ar fi tăiat peste un minut dintr-odată";
      }
      if (e.a > 1 && F_CAVEAT.test(F.sents[e.a - 1]))
        return "ar fi tăiat sursa sau rezerva la ce s-a spus înainte";
      return null;
    }
    const n = stripTodo(e.t),
      oldN = numVals(old),
      newN = numVals(n);
    {
      const left = oldN.slice(),
        plus = [];
      for (const v of newN) {
        const i = left.indexOf(v);
        if (i >= 0) left.splice(i, 1);
        else plus.push(v);
      }
      const round = /(?<![\p{L}])(peste|aproape|cam|vreo|circa|în jur de)(?![\p{L}])/iu.test(n);
      for (const v of plus.filter((v) => v > 2)) {
        if (fixN.has(v)) continue;
        if (round && oldN.some((x) => x && Math.abs(x - v) / x <= 0.07)) continue;
        if (!nums.has(v)) return `aducea o cifră care nu e în script (${numTxt(v)})`;
        if (left.length) return `punea altă cifră în loc (${numTxt(left[0])} → ${numTxt(v)})`;
        if (e.op === "schimba" && oldN.includes(v))
          return `repeta o cifră în locul alteia (${numTxt(v)})`;
      }
    }
    const oldC = e.op === "schimba" ? capsOf(old).filter((x) => !okCommon(x)) : [],
      newC = capsOf(n),
      inOld = bag(old),
      inNew = bag(n),
      local = bag(
        e.op === "schimba" ? near(e.a, e.b, 6) + " " + (F.parts[partOf(F, e.a)]?.h || "") : S0,
      );
    for (const x of newC)
      if (!okName(x, has) && !inFix(x.c)) return `aducea un nume care nu e în script (${x.c})`;
    if (e.op === "schimba") {
      const lost = oldC.find((x) => !inNew(x.c));
      for (const x of newC) {
        if (inOld(x.c) || inFix(x.c) || okCommon(x) || (x.all && initials(old)(x.c))) continue;
        if (lost) return `punea alt nume în loc (${lost.c} → ${x.c})`;
        if (!okName(x, local)) return `aducea un nume din altă parte a filmului (${x.c})`;
      }
      const uo = unitsOf(old + " " + fix),
        un = unitsOf(n);
      const ul = [...uo].find((u) => !un.has(u)),
        up = [...un].find((u) => !uo.has(u));
      if (ul && up && oldN.length + newN.length > 0 && ul.slice(0, 3) !== up.slice(0, 3))
        return `schimba unitatea (${ul} → ${up})`;
      if (
        ul &&
        up &&
        /^(luni|ani|zile|ore|saptamani)$/.test(ul) &&
        /^(luni|ani|zile|ore|saptamani)$/.test(up)
      )
        return `schimba unitatea (${ul} → ${up})`;
      if (e.a === e.b && !fix && negOf(old) !== negOf(n))
        return negOf(old) ? "scotea un „nu”" : "punea un „nu” care nu era";
      if (!fix && F_HEDGE.test(old) && !F_HEDGE.test(n)) return "scotea sursa sau un „poate”";
    }
    for (const q of quotes(e.t, 2))
      if (!flat.includes(q.trim()) && !flatR(fix).includes(q.trim()))
        return "punea între ghilimele vorbe care nu sunt în script";
    if (e.op === "schimba") {
      const f = flatR(e.t),
        nq = quotes(e.t, 2);
      for (const q of quotes(old, 3)) {
        if (f.includes(q.trim())) continue;
        const part = nq.filter((x) => q.includes(x.trim()));
        if (!part.length || part.reduce((a, x) => a + words(x).length, 0) < words(q).length * 0.4)
          return "schimba un citat";
      }
      for (let p = e.a + 1; p <= e.b; p++) {
        if (starts.has(p)) return "amesteca vorbele a doi oameni";
        if (F.parts.some((x) => x.h && x.from === p)) return "trecea peste un titlu de capitol";
      }
      for (let p = e.a; p < e.b; p++)
        if (F.pause[p - 1] && !/…|\.\.\./.test(e.t)) return "scotea o pauză pusă de autor („…”)";
      for (let p = e.a; p <= e.b; p++)
        if (keep.has(p)) {
          const o = F.sents[p - 1],
            k = overlapF(o, e.t),
            q = /\?/.test(o) && /\?/.test(e.t);
          if (e.a === e.b ? !(k >= 0.34 || q) : !(k >= 0.4 || (q && k >= 0.2)))
            return "ar fi scos întrebarea mare, răspunsul sau un fir plătit mai târziu";
        }
    }
    return null;
    function okCommon(x) {
      return (
        !x.all &&
        x.s &&
        !!LV &&
        x.c
          .split(/['’-]/)
          .every((p) => p.length < 3 || G3_STOP.has(foldR(p)) || LV.has(foldR(p).slice(0, 5)))
      );
    }
  };
}
const lo = (c) => (c.from === 1 ? 0 : c.from);
function readEdits(text, F, c, guard) {
  const got = [],
    no = [];
  const used = new Set(),
    plus = new Set();
  let any = false;
  const who = [...new Set((F.turns || []).map((t) => t.name))];
  const clean = (t) => {
    let s = String(t).replace(/\s+/g, " ").trim();
    for (const w of who)
      for (const b of [`[${w}]`, `${w}:`]) if (s.startsWith(b)) s = s.slice(b.length).trim();
    return s;
  };
  for (const x of parseLines(text)) {
    const op = foldA(x.op).trim();
    if (op === "nimic") {
      any = true;
      continue;
    }
    if (!["schimba", "taie", "adauga"].includes(op)) continue;
    any = true;
    const why = cut(txtOf(x.de_ce) || "", 160);
    let e = null;
    const t = typeof x.text === "string" ? clean(x.text) : "";
    if (op !== "taie") {
      if (!t) continue;
      if (t.length > 2000) {
        no.push({ op, t: cut(t, 200), r: "era prea lungă" });
        continue;
      }
    }
    if (op === "adauga") {
      const a = numIn(x.dupa);
      if (a == null || a < lo(c) || a > c.to) {
        no.push({ op, t: cut(t, 300), r: "nu spunea unde se pune" });
        continue;
      }
      if (plus.has(a + "|" + flatR(t))) continue;
      plus.add(a + "|" + flatR(t));
      e = { op, a: Math.round(a), t, w: why };
    } else {
      let a = numIn(x.de_la),
        b = numIn(x.pana_la) ?? a;
      if (a == null) {
        no.push({ op, t: cut(t, 300), r: "nu spunea unde se pune" });
        continue;
      }
      if (b < a) [a, b] = [b, a];
      if (a < c.from || b > c.to || b - a >= 40) continue;
      a = Math.round(a);
      b = Math.round(b);
      let hit = false;
      for (let p = a; p <= b; p++) if (used.has(p)) hit = true;
      if (hit) continue;
      if (op === "taie") e = { op, a, b, w: why };
      else if (flatR(t) !== flatR(F.sents.slice(a - 1, b).join(" "))) e = { op, a, b, t, w: why };
    }
    if (!e) continue;
    if (e.op === "schimba" && F.pause[e.b - 1]) e.t = e.t.replace(/\s*(…|\.\.\.)\s*$/, "") || e.t;
    const bad = guard(e);
    if (bad) {
      no.push({
        op: e.op,
        a: e.a,
        ...(e.b ? { b: e.b } : {}),
        ...(e.t ? { t: cut(e.t, 400) } : {}),
        r: bad,
      });
      continue;
    }
    if (e.op !== "adauga") for (let p = e.a; p <= e.b; p++) used.add(p);
    got.push(e);
  }
  return { got, no, any };
}
/* textul nou: textul autorului, cu schimbările puse la locul lor. Notele de imagine, parantezele, numele celor care vorbesc și titlurile rămân literă cu literă */
const U0 = "\u0002",
  U1 = "\u0003",
  U2 = "\u0004",
  U5 = "\u0005",
  U6 = "\u0006";
function spliceFilm(F, edits, o = {}) {
  const R = F.raw,
    N = R.length,
    gone = new Uint8Array(N),
    ins = new Map(),
    sep = new Map(),
    put = (i, t) => ins.set(i, (ins.get(i) || "") + t),
    kill = (a, b) => gone.fill(1, a, b),
    W = (t) => (o.mark ? U0 + t + U1 : t);
  if (!F.n) return R.trim();
  const E = (Array.isArray(edits) ? edits : []).filter(
    (e) =>
      isObj(e) &&
      fnum(e.a) != null &&
      e.a <= F.n &&
      (e.op === "adauga" || (e.a >= 1 && e.b <= F.n)),
  );
  const out0 = new Set();
  const notesIn = (a, b) => {
    const l = [];
    for (let i = a; i < b; i++)
      if (F.hid[i] === 1 && (R[i] === "[" || R[i] === "{")) {
        let j = i;
        while (j < b && F.hid[j] === 1) j++;
        l.push(R.slice(i, j).trim());
        i = j;
      }
    return l;
  };
  for (const e of E) {
    if (e.op === "adauga") {
      if (e.a <= 0) put(F.sp[0][0], W(e.t) + " ");
      else put(F.sp[e.a - 1][1], " " + W(e.t));
      continue;
    }
    const k = [];
    for (let p = e.a; p <= e.b; p++) {
      const [s, z] = F.sp[p - 1];
      k.push(...notesIn(s, z));
      kill(s, z);
      if (e.op === "taie" || p > e.a) out0.add(p);
      if (e.op === "schimba" && p < e.b)
        for (let i = z; i < F.sp[p][0]; i++)
          if (
            !F.hid[i] &&
            (R[i] === "…" || (R[i] === "." && (R[i + 1] === "." || R[i - 1] === ".")))
          )
            gone[i] = 1;
    }
    const t = [
      e.op === "schimba"
        ? W(e.t)
        : o.mark
          ? U5 + R.slice(F.sp[e.a - 1][0], F.sp[e.b - 1][1]).replace(/\s+/g, " ") + U6
          : "",
      ...k,
    ]
      .filter(Boolean)
      .join(" ");
    if (t) put(F.sp[e.a - 1][0], t);
  }
  const allOut = (a, b) => {
    if (b < a) return false;
    for (let p = a; p <= b; p++) if (!out0.has(p)) return false;
    return true;
  };
  for (const t of F.turns) if (allOut(t.from, t.to)) kill(t.a, t.b);
  for (const m of F.marks) {
    const r = F.rows[m.row];
    let any = false,
      all = true;
    for (let p = 1; p <= F.n; p++) {
      const [s, z] = F.sp[p - 1];
      if (z > r.a && s < r.b) {
        any = true;
        if (!out0.has(p)) all = false;
      }
    }
    if (any && all) kill(m.a, m.b);
  }
  F.parts.forEach((p, i) => {
    let at = p.h != null ? p.at : i === 0 && !F.auto ? 0 : null;
    if (at == null) {
      const s = F.sp[p.from - 1][0];
      let a = R.lastIndexOf("\n", s - 1) + 1;
      for (let k = a; k < s; k++)
        if (!F.hid[k] && /\S/.test(R[k])) {
          a = s;
          break;
        }
      at = a;
    }
    if (p.h != null && (o.parts || allOut(p.from, p.to))) kill(p.at, p.he);
    if (o.parts) sep.set(at, U2);
    else if (o.names) sep.set(at, `\n\n${o.names[i]}\n\n`);
  });
  let t = "";
  for (let i = 0; i <= N; i++) {
    if (sep.has(i)) t += sep.get(i);
    if (ins.has(i)) t += ins.get(i);
    if (i < N && !gone[i]) t += R[i];
  }
  if (E.length || o.names || o.parts)
    t = t
      .replace(/[ \t]+(?=\n|$)/g, "")
      .replace(/\n[ \t]+/g, "\n")
      .replace(/[ \t]{2,}/g, " ")
      .replace(/\n{3,}/g, "\n\n");
  return t.trim();
}
/* „o schimbare, 2 tăieturi și 20 de adăugiri” */
const nrOf = (n, one, many) => (n === 1 ? one : `${n} ${de(n)}${many}`);
const editCount = (E) => {
  const k = (op) => E.filter((e) => e.op === op).length;
  return (
    [
      [k("schimba"), "o schimbare", "schimbări"],
      [k("taie"), "o tăietură", "tăieturi"],
      [k("adauga"), "o adăugire", "adăugiri"],
    ]
      .filter((x) => x[0])
      .map((x) => nrOf(...x))
      .join(", ") || "nicio schimbare"
  );
};
const editsOf = (doc) =>
  Array.isArray(doc.analysis?.rewrite?.edits) ? doc.analysis.rewrite.edits.filter(isObj) : [];
/* pentru ecran: pe capitole, cu schimbările însemnate */
function newFilmText(doc) {
  const F = fx(doc),
    E = editsOf(doc);
  const L = E.map((e) => (e.t && editSrc(doc, e).length ? { ...e, t: e.t + U7 } : e));
  const T = spliceFilm(F, L, { mark: true, parts: true }).split(U2).slice(1);
  return F.parts.map((p, i) => {
    const t = (T[i] || "").trim();
    return {
      n: E.filter((e) => partOf(F, Math.max(1, e.a)) === i).length,
      paras: t
        ? t.split(/\n\s*\n/).map((x) =>
            esc(x)
              .replace(/\u0002/g, "<mark>")
              .replace(/\u0003/g, "</mark>")
              .replace(/\u0005/g, "<del>")
              .replace(/\u0006/g, "</del>")
              .replace(
                /\u0007/g,
                ' <span class="tag semn" style="user-select:none">după o sursă</span>',
              )
              .replace(/\[de verificat[^\]]*\]/gi, "<b>$&</b>")
              .replace(/\n/g, "<br>"),
          )
        : [],
    };
  });
}
/* de copiat: textul întreg. Unde autorul n-avea titluri de capitol, le pune laboratorul, scrise cu majuscule */
const filmPlain = (doc) => {
  const F = fx(doc),
    names = F.auto
      ? F.parts.map((p, i) =>
          chName(doc, i)
            .toUpperCase()
            .replace(/[.!…,;:]+$/, ""),
        )
      : null;
  const t = spliceFilm(F, editsOf(doc), { names });
  const h =
    names && F.title == null
      ? String(doc.title || "")
          .toUpperCase()
          .trim()
      : "";
  return h ? h + "\n\n" + t : t;
};
/* semnul după care ecranul pune eticheta „după o sursă”; eticheta nu se copiază odată cu textul */
const U7 = "\u0007";
/* schimbarea atinge propoziția p */
const touches = (e, p) => (e.op === "adauga" ? p === e.a : p >= e.a && p <= e.b);
/* La fiecare schimbare făcută după o sursă, ce spune sursa și linkul ei („s”). În analizele salvate de versiunea dinainte scrie doar „pusă după sursa…”: sursa se caută la fapte și poate să n-aibă link, iar al doilea Claude n-a văzut schimbarea, deși e trecută drept verificată. */
const oldSrc = (e) => !Array.isArray(e.s) && /^pusă după sursa găsită pe internet/.test(e.q || "");
const checkedE = (e) => !!e.k && !oldSrc(e);
const srcKeep = (L) => L.map(({ p, ss, src, url }) => ({ p, ss, src, url }));
const editSrc = (doc, e) => {
  if (!oldSrc(e)) return Array.isArray(e.s) ? e.s : [];
  const L = factsOf(doc.analysis).filter(
    (x) => ["contrazis", "difera"].includes(x.v) && touches(e, x.p),
  );
  return L.length ? L : [{ p: e.a, ss: "", src: "", url: null }];
};
/* la o reluare, schimbările acelea își iau sursa cu ele înainte ca faptele să fie înlocuite și trec și ele pe la al doilea Claude */
function takeSrc(A) {
  for (const e of Array.isArray(A.rewrite?.edits) ? A.rewrite.edits : []) {
    if (!isObj(e) || !oldSrc(e)) continue;
    e.s = srcKeep(editSrc({ analysis: A }, e));
    delete e.q;
    delete e.k;
  }
}
/* locurile unde o sursă cu link spune altceva, iar textul nou nu e corectat după ea */
const srcLeft = (doc) => {
  const E = editsOf(doc);
  return factBad(doc.analysis || {}).filter(
    (x) =>
      !E.some(
        (e) =>
          touches(e, x.p) &&
          (e.op === "taie" || editSrc(doc, e).some((s) => s.ss === x.ss && s.url === x.url)),
      ),
  );
};
/* ce trebuie știut când textul nou pleacă din pagină, la copiere sau spre formular */
function copyWarn(doc, text) {
  const E = editsOf(doc),
    k = (text.match(/\[de verificat/gi) || []).length,
    src = E.map((e) => editSrc(doc, e)).filter((L) => L.length),
    s = src.length,
    u = E.filter((e) => !checkedE(e)).length;
  const w = [
    k
      ? `${k === 1 ? "un loc e marcat" : `${k} ${de(k)}locuri sunt marcate`} [de verificat]; completează-${k === 1 ? "l" : "le"} înainte să înregistrezi`
      : "",
    s
      ? `${s === 1 ? "un loc e schimbat" : `${s} ${de(s)}locuri sunt schimbate`} după o sursă de pe internet; ${src.flat().every((x) => urlKey(x.url)) ? `deschide ${s === 1 ? "linkul ei" : "linkurile"}` : `verifică-${s === 1 ? "l" : "le"}`} înainte să înregistrezi`
      : "",
    u
      ? `${u === 1 ? "o schimbare n-a fost verificată" : `${u} ${de(u)}schimbări n-au fost verificate`} de al doilea Claude`
      : "",
  ].filter(Boolean);
  return w.length ? `Atenție: ${w.join(". În plus, ")}.` : "";
}
/* ce a venit nou ia locul celor vechi din aceeași bucată; restul rămâne */
const mergeEdits = (old, got, c) =>
  old
    .filter(
      (e) =>
        !(e.a >= lo(c) && e.a <= c.to) &&
        !got.some((n) => n.op !== "adauga" && e.op !== "adauga" && n.a <= e.b && n.b >= e.a),
    )
    .concat(got);
const checkPromptF = (ctx, L) => {
  const F = ctx.F,
    q = (a, b) => F.sents.slice(Math.max(0, a - 1), Math.max(0, b)).join(" ");
  return `Ești redactor de fapte la un film lung de YouTube. FILMUL: ${filmLine(ctx)}. Un editor a propus schimbările de mai jos. NU judeci stilul și nu propui altele. Pentru fiecare spui un singur lucru: dacă se schimbă un FAPT: cine, ce, cât, când, unde, de ce, cine o spune, sau dacă sună mai sigur decât înainte; la o tăietură, dacă rămâne în film o afirmație fără sursa sau rezerva ei; la o adăugire, dacă spune ceva ce nu reiese din film.
${L.map((e, i) => {
  const b = e.op === "adauga" ? e.a : e.b,
    a = e.op === "adauga" ? e.a + 1 : e.a;
  return `${i + 1}. [${e.op === "adauga" ? "adaugă" : e.op === "taie" ? "taie" : "schimbă"}] ÎNAINTE: „${cut(q(a - 2, a - 1), 260)}”${e.op === "adauga" ? "" : ` VECHI: „${cut(q(e.a, e.b), 900)}”`}${e.t ? ` NOU: „${e.t}”` : ""} DUPĂ: „${cut(q(b + 1, b + 2), 260)}”`;
}).join("\n")}

Scrie câte o linie JSON pentru FIECARE, în ordine, fără alt text: {"i":1,"v":"la fel","de_ce":null}
- v: "la fel" dacă faptele rămân, chiar dacă sunt spuse mai scurt, mai simplu sau mai prudent; "altfel" dacă textul nou spune alt fapt ori lasă o afirmație fără sursa sau rezerva ei; "nesigur" dacă nu poți hotărî din ce vezi. [de verificat: …] nu e un fapt nou.
- de_ce: doar la "altfel" și "nesigur", ce anume s-a schimbat, cel mult 12 cuvinte.`;
};
const noOf = (e, r) => ({
  op: e.op,
  a: e.a,
  ...(e.b ? { b: e.b } : {}),
  ...(e.t ? { t: cut(e.t, 400) } : {}),
  r,
});
/* Sursele după care s-a făcut o schimbare: textul nou ia de acolo un cuvânt ori o cifră care nu erau la locul acela, sau fără ele ar fi fost respinsă. „bare” = paza fără surse. */
const srcFor = (F, e, src, bare) => {
  const L = e.op === "taie" ? [] : src.filter((x) => touches(e, x.p));
  if (!L.length) return [];
  const bits = (t) => [...rootsOf(t), ...numVals(t).map(String)],
    old = new Set(bits(F.sents.slice(e.a - 1, e.op === "adauga" ? e.a : e.b).join(" "))),
    now = bits(e.t).filter((k) => !old.has(k)),
    from = L.filter((x) => bits(x.ss).some((k) => now.includes(k)));
  return from.length ? from : now.includes("surs") || bare(e) ? L : [];
};
/* al doilea Claude trebuie să știe unde editorul avea voie să corecteze după o sursă; altfel ar respinge orice corectură sau n-ar vedea ce s-a mai schimbat pe lângă ea */
const srcNote = (part, src) => {
  const L = part
    .map((e, i) => {
      const s = (e.s || src.filter((x) => e.op !== "taie" && touches(e, x.p))).filter((x) =>
        urlKey(x.url),
      );
      return s.length ? `${i + 1}. sursa spune: ${s.map((x) => `„${x.ss}”`).join("; ")}` : "";
    })
    .filter(Boolean);
  return L.length
    ? `

EXCEPȚIE: la schimbările de mai jos s-a găsit pe internet o sursă, iar editorul avea voie să pună ce spune ea sau să scrie că sursele diferă. Acolo v e "la fel" dacă faptele rămân ca în textul vechi ori devin exact ce spune sursa; v e "altfel" dacă se mai schimbă și altceva sau dacă textul nou spune mai mult decât sursa.
${L.join("\n")}`
    : "";
};
/* Întoarce schimbările bune; cele care schimbă un fapt pleacă la „respinse”, cele nesigure rămân însemnate („q”). Ce n-a primit răspuns rămâne neverificat (fără „k”), iar „err” spune de ce. */
async function verifyEdits(ctx, edits, no) {
  const L = edits.filter((e) => !e.k),
    src = factBad(ctx.A);
  let err = "";
  const out = new Set();
  for (let i = 0; i < L.length; i += 60) {
    if (ctx.rl) {
      err = LIM_F;
      break;
    }
    const part = L.slice(i, i + 60);
    ctx.st(
      "rewrite",
      "run",
      `Claude verifică dacă schimbările păstrează faptele (${Math.min(i + 60, L.length)} din ${L.length})…`,
    );
    let text = "",
      why = "";
    try {
      const r = await S.sample(checkPromptF(ctx, part) + srcNote(part, src), {
        modelTier: "default",
        ...(S.noCache ? { cache: false } : {}),
      });
      text = r?.text || "";
      if (r?.truncated) why = CUT_F;
    } catch (x) {
      text = x?.text || "";
      why = errMsg(x);
      rlMark(ctx, x);
    }
    /* dacă la aceeași schimbare vin două răspunsuri, contează cel mai aspru */
    const V = new Map();
    for (const x of parseLines(text)) {
      const e = part[(numIn(x.i) || 0) - 1],
        v = foldA(x.v).trim(),
        g = ["la fel", "nesigur", "altfel"].findIndex((k) => v.startsWith(k));
      if (e && g >= 0 && !(V.get(e)?.g >= g)) V.set(e, { g, w: cut(txtOf(x.de_ce) || "", 140) });
    }
    for (const [e, { g, w }] of V) {
      if (g === 2) {
        out.add(e);
        no = no.concat([noOf(e, "schimba faptele" + (w ? ": " + w : ""))]);
        continue;
      }
      e.k = 1;
      if (g === 1) e.q = w || "nu e limpede dacă faptul rămâne la fel";
    }
    if (V.size < part.length)
      err =
        why ||
        (V.size
          ? `a răspuns doar la ${V.size} din ${part.length}`
          : "răspunsul lui nu s-a putut citi");
  }
  return { edits: edits.filter((e) => !out.has(e)), no, err };
}
/* o schimbare care strică o regulă numărată din text, care înainte trecea, nu rămâne */
function dropSpoilers(doc, o, B, stay = []) {
  const R = doc.analysis.rewrite,
    was = new Set(B.res.filter((r) => r.ok).map((r) => r.id)),
    out = [];
  const badOf = (T) => T.res.filter((r) => !r.ok && was.has(r.id)).map((r) => r.id);
  let T = checkFilm(filmPlain(doc), o),
    bad = badOf(T),
    n = 0;
  const rank = { adauga: 0, schimba: 1, taie: 2 };
  while (bad.length && n < 24) {
    let hit = false;
    /* ce era acceptat de dinainte pleacă ultimul */
    const pos = (e) => rank[e.op] + (stay.includes(e) ? 3 : 0);
    for (const e of R.edits.slice().sort((a, b) => pos(a) - pos(b))) {
      if (++n > 24) break;
      const all = R.edits;
      R.edits = all.filter((x) => x !== e);
      const T2 = checkFilm(filmPlain(doc), o),
        b2 = badOf(T2);
      if (b2.length < bad.length) {
        out.push(
          noOf(
            e,
            `strica o regulă care trecea („${Y_META[bad.find((x) => !b2.includes(x))].name}”)`,
          ),
        );
        T = T2;
        bad = b2;
        hit = true;
        break;
      }
      R.edits = all;
    }
    if (!hit) break;
  }
  return { T, out };
}
/* Pașii pe care se sprijină textul nou. Faptele nu sunt aici: ce găsesc ele mai târziu nu reface textul, ci se arată lângă el, cu linkul de deschis. */
const BASE_F = ["map", "judge", "psych", "advice"];
const clash = (x, y) =>
  x.op === "adauga" || y.op === "adauga" ? x.op === y.op && x.a === y.a : x.a <= y.b && y.a <= x.b;
/* la reluarea unei bucăți, ce e deja acceptat rămâne, iar Claude află de el, ca să nu-l scrie a doua oară */
const doneNote = (L) =>
  L.length
    ? `

SCHIMBĂRI DEJA ACCEPTATE ÎN BUCATA ASTA. Rămân așa: nu le atinge și nu spune același lucru a doua oară. Scrie doar ce mai lipsește; dacă nu mai lipsește nimic, răspunde {"op":"nimic"}.
${L.map((e) => `- ${e.op === "adauga" ? `după ${e.a}, adăugat` : `${e.a}${e.b > e.a ? "–" + e.b : ""}, ${e.op === "taie" ? "tăiat" : "schimbat"}`}${e.t ? `: „${e.t}”` : ""}`).join("\n")}`
    : "";
/* „only” = doar bucățile astea ([] = doar a doua verificare); „add” = toate bucățile, dar numai cu ce mai lipsește. În amândouă, ce era acceptat în analiza asta rămâne. */
async function stepRewriteF(ctx, only, add) {
  const { A, F, doc } = ctx;
  if (!S.sample) {
    ctx.st("rewrite", "skip", "Claude nu e disponibil aici");
    return;
  }
  if (rlStop(ctx, "rewrite")) return;
  const C = chunksF(F),
    again = !!only || !!add;
  const old = isObj(A.rewrite) && Array.isArray(A.rewrite.edits) ? A.rewrite : null;
  let edits = old ? old.edits.filter(isObj) : [],
    no = again && Array.isArray(old?.refused) ? old.refused.slice() : [];
  /* schimbările venite din analiza dinainte („o”) țin locul doar până vin cele noi */
  if (old && !gotF(A, "rewrite")) edits = edits.map((e) => ({ ...e, o: 1 }));
  const stay = again ? edits.filter((e) => !e.o) : [];
  const src = factBad(A),
    guard = editGuard(F, A.map, null, src),
    bare = src.length ? editGuard(F, A.map) : null;
  const on = only && !add ? old?.on : BASE_F.filter((k) => gotF(A, k));
  const failed = [];
  let last = "",
    good = 0;
  const todo = C.map((c, i) => i).filter((i) => !only || only.includes(i));
  const put = () => {
    A.rewrite = {
      edits: edits.slice().sort((x, y) => x.a - y.a),
      refused: no.slice(0, 30),
      failed,
      gaps: failed.map((i) => [C[i].from, C[i].to]),
      chunks: C.length,
      ...(on ? { on } : {}),
      at: new Date().toISOString(),
    };
  };
  /* harta venită între timp poate arăta că o tăietură scotea întrebarea mare sau răspunsul: aceea nu rămâne */
  if (add)
    for (const p of keepOf(A.map))
      for (const e of edits.filter((e) => e.op === "taie" && touches(e, p))) {
        edits = edits.filter((x) => x !== e);
        no.push(noOf(e, "ar fi tăiat întrebarea mare, răspunsul sau un fir plătit mai târziu"));
      }
  for (const i of todo) {
    const c = C[i],
      inC = (e) => e.a >= lo(c) && e.a <= c.to,
      mine = edits.filter((e) => inC(e) && stay.includes(e));
    const take = (text) => {
      const g = readEdits(text, F, c, guard);
      for (const e of g.got) {
        const s = srcFor(F, e, src, bare);
        if (s.length) e.s = srcKeep(s);
      }
      return { ...g, got: mine.concat(g.got.filter((e) => !mine.some((x) => clash(x, e)))) };
    };
    ctx.st(
      "rewrite",
      "run",
      `Claude îmbunătățește bucata ${i + 1} din ${C.length} (de la ${mmss(F.clock.at(c.from))})…`,
    );
    if (ctx.rl) {
      failed.push(i);
      last = last || LIM_F;
      continue;
    }
    try {
      const r = await S.sample(rewritePromptF(ctx, c) + doneNote(mine), {
        modelTier: "default",
        ...(S.noCache ? { cache: false } : {}),
        onText: ({ text }) =>
          setLive(
            ctx,
            "rewrite",
            `bucata ${i + 1} din ${C.length}: ${(text.match(/"op"\s*:/g) || []).length} schimbări`,
          ),
      });
      if (r?.truncated) throw { message: CUT_F, text: r.text };
      const g = take(r?.text);
      if (!g.any) throw { message: "n-a venit nicio schimbare citibilă" };
      edits = mergeEdits(edits, g.got, c);
      no = no.concat(g.no);
      good++;
    } catch (err) {
      /* ce a apucat să vină se păstrează, dar nu ia locul textului din analiza dinainte */
      const g = take(err?.text);
      if (g.got.length && !edits.some((e) => inC(e) && !mine.includes(e)))
        edits = mergeEdits(edits, g.got, c);
      failed.push(i);
      last = errMsg(err);
      rlMark(ctx, err);
    }
    if (good || edits.length) put();
    updF(ctx, "rewrite");
  }
  if (!good && !edits.length) {
    A.rewrite = null;
    ctx.st("rewrite", "err", "textul nou n-a venit: " + last);
    updF(ctx, "rewrite");
    return;
  }

  /* și schimbările făcute după o sursă trec pe la al doilea Claude */
  const v = await verifyEdits(ctx, edits, no);
  edits = v.edits;
  no = v.no;
  put();
  const R = A.rewrite;
  const o = { title: doc.title, keyword: doc.keyword },
    B = checkFilm(doc.raw, o),
    { T, out } = dropSpoilers(doc, o, B, stay);
  R.refused = no
    .concat(out)
    .filter((x, i, L) => i === L.findIndex((y) => y.a === x.a && y.t === x.t && y.r === x.r))
    .slice(0, 30);
  R.unck = R.edits.filter((e) => !e.k).length;
  if (R.unck) R.unckWhy = v.err || "";
  const cnt = (L) => {
    const on = L.filter((r) => !r.na);
    return { pass: on.filter((r) => r.ok).length, total: on.length };
  };
  R.before = cnt(B.res);
  R.after = cnt(T.res);
  R.left = T.res.filter((r) => !r.ok).map((r) => r.id);
  R.leftD = T.res.filter((r) => !r.ok).map((r) => cut(r.detail, 140));
  R.words = T.total;
  R.wordsBefore = F.total;
  R.secs = Math.round(T.clock.est);
  R.secsBefore = Math.round(F.clock.est);
  const kept = old && old.edits.length ? "; acolo a rămas textul dinainte" : "";
  ctx.st(
    "rewrite",
    R.failed.length || R.unck ? "err" : "ok",
    good || again || R.edits.some((e) => !e.o)
      ? `${editCount(R.edits)}${R.refused.length ? `; ${R.refused.length === 1 ? "o propunere respinsă" : `${R.refused.length} ${de(R.refused.length)}propuneri respinse`} de laborator` : ""}${R.unck ? `; ${R.unck === R.edits.length ? "schimbările n-au fost verificate" : R.unck === 1 ? "una n-a fost verificată" : `${R.unck} n-au fost verificate`}${R.unckWhy ? ` (${R.unckWhy})` : ""}, le poți relua` : ""}${R.failed.length ? `; ${R.failed.length === 1 ? "o bucată n-a venit întreagă" : R.failed.length + " bucăți n-au venit întregi"}${last ? " (" + last + ")" : ""}${kept}, o poți relua` : ""}`
      : `textul nou n-a venit: ${last}${kept}`,
  );
  updF(ctx, "rewrite", "advice");
}

/* titlul și coperta */
function packPromptF(ctx) {
  const { A, F, doc } = ctx,
    M = isObj(A.map) ? A.map : null;
  return `Ești editor de titluri și coperte pentru filme lungi de YouTube, pentru orice fel de conținut. FILMUL: ${filmLine(ctx)}.${doc.keyword ? ` Cuvântul căutat: „${doc.keyword}”.` : ""}
${ctx.cover ? `Ai ${ctx.cover.blobs.length === 2 ? "2 imagini: coperta autorului, mare, și aceeași copertă la 168×94 pixeli, cât se vede pe telefon" : "o imagine: coperta autorului"}.` : "Autorul n-a dat încă o copertă."}
Titlul și coperta se fac împreună: titlul SPUNE, coperta ARATĂ; nu repetă același lucru. Ce scrie YouTube în ghidul lui: titlul să fie exact („be accurate”), scurt, cu vorbele importante la început, fără majuscule peste tot; coperta să nu fie prea complicată, iar scrisul de pe ea ușor de citit; titlul și coperta înșelătoare aduc clickuri și pierd oamenii. Practica: 0–4 cuvinte pe copertă, un singur lucru care sare în ochi, colțul din dreapta jos liber (acolo stă durata). Un exemplu public, al unui om care face coperte (un singur exemplu, deci tot practică): a plecat de la ideea de afiș de film; când fundalul avea aceeași culoare cu fețele, le-a despărțit prin lumină, contrast și fum, fără să încarce; a adus toate fețele la aceeași lumină; a pus umbră sub scris, ca să nu se amestece cu oamenii. Ideea laboratorului, de judecat la fiecare film: un obiect care spune povestea dintr-o privire. Dacă le testezi la YouTube, variantele trebuie să fie diferite de-adevăratelea.
${M ? `ÎNTREBAREA MARE: ${M.q?.t || "nu are"}\nRĂSPUNSUL: ${M.a?.t || "nu vine întreg"}\nCAPITOLELE: ${M.ch.map((c, i) => `${chName(doc, i)} (propozițiile ${F.parts[i]?.from}–${F.parts[i]?.to})${c?.about ? ": " + c.about : ""}`).join(" | ")}\n` : ""}ÎNCEPUTUL FILMULUI (propozițiile numerotate):
${filmBlock(F, 1, Math.min(F.n, 40))}
${M && M.a?.p ? `UNDE VINE RĂSPUNSUL (tot cu numerele propozițiilor):\n${filmBlock(F, Math.max(1, M.a.p - 3), Math.min(F.n, M.a.p + 3))}\n` : ""}
Propune 3 titluri (cel mult 70 de caractere; măcar unul de căutat, limpede, și măcar unul care stârnește curiozitatea) și 3 coperte, câte una pentru fiecare titlu. Promite doar ce dă filmul: la fiecare titlu, p = numărul propoziției unde filmul dă ce promite titlul (la o întrebare, unde vine răspunsul, nu unde e pusă); null dacă n-o vezi mai sus. Nu inventa fapte. Nu pune pe copertă oameni reali într-o scenă care n-a existat. Română simplă.
Răspunde DOAR cu JSON: {"titluri":[{"t":"...","fel":"de căutat","p":12,"de_ce":"..."}],"coperti":[{"cu":1,"text":"0-4 cuvinte sau gol","imagine":"ce se vede, un singur lucru mare","cum":"culorile, lumina și cum se desparte subiectul de fundal, cel mult 20 de cuvinte","de_ce":"..."}],"titlul_tau":{"ok":true,"de_ce":"..."},"coperta_ta":${ctx.cover ? '{"ok":true,"scrie":"ce scrie pe ea","telefon":"ce se mai înțelege la 168×94 și dacă subiectul se desparte de fundal","de_ce":"..."}' : "null"},"descriere":"primele două rânduri ale descrierii de pe YouTube, cel mult 200 de caractere"}`;
}
async function stepPackF(ctx) {
  const { A, F, doc } = ctx;
  if (!S.sample) {
    ctx.st("pack", "skip", "Claude nu e disponibil aici");
    return;
  }
  if (rlStop(ctx, "pack")) return;
  ctx.st(
    "pack",
    "run",
    ctx.cover ? "Claude se uită la copertă și caută titluri…" : "Claude caută titluri și coperte…",
  );
  try {
    let noImg = "";
    const ask = (imgs) =>
      askJSON(packPromptF(ctx), {
        ...(imgs ? { images: imgs } : {}),
        modelTier: "default",
        onText: ({ text }) =>
          setLive(ctx, "pack", `Claude scrie titlurile… (${text.length} caractere)`),
      });
    let r;
    try {
      r = await ask(ctx.cover?.blobs);
    } catch (err) {
      if (ctx.cover && (err?.code === "images_unavailable" || err?.code === "image_rejected")) {
        noImg = errMsg(err);
        ctx.cover = null;
        r = await ask(null);
      } else throw err;
    }
    if (!isObj(r)) throw { message: "răspuns gol" };
    const arr = (v) => (Array.isArray(v) ? v : []).filter(isObj);
    const titles = arr(r.titluri)
      .filter((x) => typeof x.t === "string" && x.t.trim())
      .slice(0, 3)
      .map((x) => {
        const t = cut(x.t, 160),
          k = titleCheck(t),
          p = fnum(x.p);
        return {
          t,
          kind: cut(x.fel || "", 40),
          p: p >= 1 && p <= F.n ? Math.round(p) : null,
          w: cut(x.de_ce || "", 220),
          ok: k.ok,
          d: k.detail,
        };
      });
    const covers = arr(r.coperti)
      .slice(0, 3)
      .map((x) => {
        const t = txtOf(x.text) && !/^fără text$/i.test(x.text.trim()) ? cut(x.text, 60) : "";
        return {
          t,
          ok: words(t).length <= 4,
          img: cut(txtOf(x.imagine) || "", 260),
          how: cut(txtOf(x.cum) || "", 200),
          w: cut(txtOf(x.de_ce) || "", 220),
          cu: fnum(x.cu),
        };
      })
      .filter((x) => x.img || x.t);
    if (!titles.length && !covers.length) throw { message: "n-a venit niciun titlu" };
    /* un răspuns tăiat se păstrează și se poate relua, dar nu ia locul unuia mai întreg */
    const lack = !!r.__cut,
      was = isObj(A.pack) ? A.pack : null;
    if (lack && was && was.titles.length + was.covers.length >= titles.length + covers.length)
      throw { message: `${CUT_F}; au rămas cele dinainte` };
    const ct =
      isObj(r.coperta_ta) && ctx.cover
        ? {
            ok: r.coperta_ta.ok !== false,
            t: cut(r.coperta_ta.scrie || "", 80),
            phone: cut(r.coperta_ta.telefon || "", 220),
            w: cut(r.coperta_ta.de_ce || "", 260),
          }
        : null;
    A.pack = {
      titles,
      covers,
      mine: isObj(r.titlul_tau)
        ? { ok: r.titlul_tau.ok !== false, w: cut(r.titlul_tau.de_ce || "", 260) }
        : null,
      cover: ct,
      desc: typeof r.descriere === "string" ? cut(r.descriere, 400) : "",
      ...(lack ? { cut: 1 } : {}),
      at: new Date().toISOString(),
    };
    ctx.st(
      "pack",
      lack ? "err" : "ok",
      `${nrOf(titles.length, "un titlu", "titluri")} și ${nrOf(covers.length, "o copertă", "coperte")}${ct ? "; s-a uitat și la coperta ta" : noImg ? `; coperta ta n-a putut fi trimisă (${noImg})` : ""}${lack ? `; lipsește restul: ${CUT_F}, îl poți relua` : ""}`,
    );
  } catch (err) {
    rlMark(ctx, err);
    ctx.st("pack", "err", "titlurile n-au venit: " + errMsg(err));
  }
  updF(ctx, "pack");
}

/* cei 100 de spectatori, la un film */
function panelPromptF(ctx, pers) {
  const { F, A, doc } = ctx,
    C = F.clock,
    D = C.total / 60;
  const P = isObj(A.pack) ? A.pack : null;
  const cov = P?.cover
    ? `${P.cover.t ? `scrie „${P.cover.t}”; ` : ""}${P.cover.phone || ""}`
    : "încă nu există; judecă după titlu";
  let k = 1;
  while (k < F.n && C.at(k + 1) < 70) k++;
  const brief = F.parts
    .map((p, i) => {
      if (p.to <= k) return "";
      const a = Math.max(p.from, k + 1);
      const S1 = [],
        S2 = [];
      let w = 0;
      for (let q = a; q <= p.to && w < 45; q++) {
        S1.push(F.sents[q - 1]);
        w += F.wc[q - 1];
      }
      w = 0;
      for (let q = p.to; q > a + S1.length - 1 && w < 30; q--) {
        S2.unshift(F.sents[q - 1]);
        w += F.wc[q - 1];
      }
      return `[${mmss(C.at(a))}–${mmss(C.end(p.to))}] ${chName(doc, i)}: ${S1.join(" ")}${S2.length ? " (…) " + S2.join(" ") : ""}`;
    })
    .filter(Boolean)
    .join("\n");
  return `Ești un simulator de public. Joci ${pers.length} PERSONAJE INVENTATE (nu oameni reali). Fiecăruia îi apare pe YouTube, pe pagina de start, un film lung în limba română, de pe un canal pe care nu-l urmărește. Pentru fiecare spune: dacă apasă pe el (click true sau false); dacă apasă, la ce minut închide (număr între 0 și ${n2(D).replace(",", ".")}, cu zecimale) sau null dacă ajunge la capăt; de ce, în cel mult 12 cuvinte (de ce n-a apăsat sau de ce a închis). Fii realist: cei mai mulți trec peste filmul unui canal necunoscut, mulți dintre cei care apasă pleacă în primul minut, puțini ajung la capăt. Judecă fiecare personaj după vârsta, locul, felul în care se uită și ce-l interesează.

PERSONAJE:
${pers.map(persLine).join("\n")}

FILMUL: ${filmLine(ctx)}.
COPERTA: ${cov}
CE SE AUDE ÎN PRIMUL MINUT: ${F.sents.slice(0, k).join(" ")}
RESTUL, PE CAPITOLE (începutul și sfârșitul fiecăruia):
${brief}

Răspunde DOAR cu JSON: {"p":[{"id":"p01","click":true,"leave":3.5,"why":"..."}]} cu toate personajele.`;
}
/* minutul la care închide: 3.5, „3:30”, „2 min”, „40 de secunde”; null = până la capăt; undefined = n-am înțeles */
function leaveMin(v) {
  if (v == null) return null;
  if (typeof v === "number") return Number.isFinite(v) ? v : null;
  const t = foldA(v).trim();
  if (!t || /^(null|nu|niciodat|capat|pana la cap|la cap|final|-|—)/.test(t)) return null;
  let m = t.match(/^(\d+):(\d{2})/);
  if (m) return +m[1] + +m[2] / 60;
  m = t.match(/(\d+(?:[.,]\d+)?)\s*(?:de\s+)?(s|sec|secunde|secunda)\b/);
  if (m) return +m[1].replace(",", ".") / 60;
  m = t.match(/\d+(?:[.,]\d+)?/);
  return m ? +m[0].replace(",", ".") : undefined;
}
function panelFilm(list, D) {
  const L = list.filter((p) => p.c);
  const n = L.length;
  const at = (t) => (n ? L.filter((p) => p.l == null || p.l > t).length / n : null);
  const pts = [];
  const st = Math.max(0.25, D / 60);
  for (let t = 0; t <= D + 1e-9; t += st) pts.push([Math.round(t * 100) / 100, at(t)]);
  return {
    n: list.length,
    click: n,
    r30: at(0.5),
    half: at(D / 2),
    end: n ? L.filter((p) => p.l == null || p.l >= D * 0.97).length / n : null,
    curve: pts,
    min: Math.round(D * 100) / 100,
  };
}
async function stepPanelF(ctx, only) {
  const { A, F } = ctx;
  if (!S.sample) {
    ctx.st("panel", "skip", "Claude nu e disponibil aici");
    return;
  }
  if (rlStop(ctx, "panel")) return;
  const D = F.clock.total / 60;
  const prev = isObj(A.panel) && A.panel.pers === PERS_VERSION && only ? A.panel : null;
  const all = new Map(
    (Array.isArray(prev?.personas) ? prev.personas : [])
      .filter((p) => isObj(p) && p.id)
      .map((p) => [p.id, p]),
  );
  let last = "";
  const B = [0, 1, 2, 3, 4],
    todo = B.filter((b) => !only || only.includes(b)),
    lack = new Set();
  ctx.st("panel", "run", `${all.size} din 100`);
  for (const b of todo) {
    /* cine a răspuns deja nu mai e întrebat */
    const pers = PERS.slice(b * 20, b * 20 + 20).filter((p) => !all.has(p.id));
    try {
      const r = await askJSON(panelPromptF(ctx, pers), { modelTier: "default" });
      if (r?.__cut) {
        lack.add(b);
        last = CUT_F;
      }
      for (const p of Array.isArray(r) ? r : Array.isArray(r?.p) ? r.p : [])
        if (isObj(p) && pers.some((q) => q.id === p.id)) {
          const c = p.click === true || p.click === "true" || p.click === "da";
          let l = leaveMin(p.leave);
          if (c && l === undefined) continue;
          if (l != null) l = Math.max(0, l) >= D ? null : Math.max(0, l);
          all.set(p.id, { id: p.id, c, l: c ? l : null, w: cut(p.why, 90) });
        }
    } catch (err) {
      last = errMsg(err);
      rlMark(ctx, err);
      if (err?.code === "rate_limited") break;
    }
    ctx.st("panel", "run", `${all.size} din 100`);
  }
  const missing = B.filter(
    (b) =>
      PERS.slice(b * 20, b * 20 + 20).filter((p) => all.has(p.id)).length < (lack.has(b) ? 20 : 15),
  );
  if (all.size) {
    const list = [...all.values()];
    A.panel = {
      ...panelFilm(list, D),
      pers: PERS_VERSION,
      personas: list,
      missing,
      at: new Date().toISOString(),
    };
    ctx.st(
      "panel",
      missing.length ? "err" : "ok",
      `${list.length} din 100 de personaje; ${A.panel.click} ar apăsa${missing.length ? `; ${100 - list.length} n-au răspuns${last ? " (" + last + ")" : ""}, îi poți relua` : ""}`,
    );
  } else ctx.st("panel", "err", "panelul n-a răspuns" + (last ? ": " + last : ""));
  updF(ctx, "panel", "score");
}

/* rularea întreagă, câte două cereri deodată unde nu depind una de alta; după fiecare grup salvează ce are, ca un telefon închis să nu piardă munca */
const RUN_F = ["map", "judge", "psych", "facts", "advice", "rewrite", "pack", "panel"];
async function runFilm(ctx) {
  const keep = () => (ctx.keep ? ctx.keep() : null);
  stepRulesF(ctx);
  await keep();
  await Promise.all([stepMapF(ctx), stepJudgeF(ctx)]);
  await keep();
  await Promise.all([stepPsych(ctx), stepFactsF(ctx)]);
  await keep();
  await stepAdviceF(ctx);
  await keep();
  await Promise.all([stepRewriteF(ctx), stepPackF(ctx)]);
  await keep();
  await stepPanelF(ctx);
}
/* Numele sub care se salvează un film. La un titlu foarte lung, capătul tăiat rămâne ca un număr scurt: altfel „…, partea 1” și „…, partea 2” din aceeași zi s-ar scrie unul peste altul. */
function filmSlug(title, day) {
  const t = String(title)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  let k = 0;
  for (const c of t) k = (k * 31 + c.charCodeAt(0)) >>> 0;
  const name = t.length > 80 ? `${t.slice(0, 72)}-${k.toString(36)}` : t || "fara-titlu";
  return `film-${name}-${day.replace(/-/g, "")}`;
}
/* copia salvată la jumătate: pașii nefăcuți sau neterminați rămân de reluat */
const halfFilm = (doc) => {
  const d = JSON.parse(JSON.stringify(doc));
  d.analysis.partial = true;
  for (const k of RUN_F) {
    const x = d.analysis.state[k];
    if (!x || x.s === "run")
      d.analysis.state[k] = { s: "err", m: "analiza s-a oprit înainte de pasul ăsta" };
  }
  delete d.analysis.state.save;
  fitFilm(d);
  return d;
};
function failedF(doc) {
  const A = isObj(doc.analysis) ? doc.analysis : {},
    s = isObj(A.state) ? A.state : {},
    o = [];
  for (const k of ["map", "judge"]) if (s[k]?.s === "err") o.push(k);
  if (
    (isObj(A.psych) && Array.isArray(A.psych.failed) && A.psych.failed.length) ||
    s.psych?.s === "err"
  )
    o.push("psych");
  /* la analizele mai vechi, o listă de fapte tăiată sau o verificare neterminată apar ca pași reușiți */
  const late = { facts: factsCut(A), rewrite: editsOf(doc).some((e) => !checkedE(e)) };
  for (const k of ["facts", "advice", "rewrite", "pack"])
    if (s[k]?.s === "err" || late[k]) o.push(k);
  if (
    (isObj(A.panel) && Array.isArray(A.panel.missing) && A.panel.missing.length) ||
    s.panel?.s === "err"
  )
    o.push("panel");
  return o;
}
/* documentul are cel mult 256 KB: dacă filmul e foarte lung, scurtez întâi explicațiile, nu textul */
function fitFilm(doc) {
  const size = () => new Blob([JSON.stringify(doc)]).size;
  const A = doc.analysis;
  const steps = [
    () =>
      (A.rewrite?.edits || []).forEach((e) => {
        e.w = cut(e.w, 50);
      }),
    () =>
      (A.panel?.personas || []).forEach((p) => {
        p.w = cut(p.w, 30);
      }),
    () =>
      (A.psych?.items || []).forEach((x) => {
        x.cum = cut(x.cum, 60);
      }),
    () => {
      (A.facts?.items || []).forEach((x) => {
        x.cauta = cut(x.cauta, 50);
        x.cum = x.cum ? cut(x.cum, 60) : null;
      });
    },
    () => {
      if (A.panel) A.panel.personas = [];
    },
  ];
  for (const f of steps) {
    if (size() < 240000) return true;
    f();
  }
  return size() < 250000;
}
