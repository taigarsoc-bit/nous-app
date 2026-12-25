/* ---------- filmul lung: pașii cu Claude ---------- */
const FV = "film-2";
const STEPS_F = [
  ["frames", "Cadrele din film"],
  ["rules", "Regulile numărate din text"],
  ["map", "Harta filmului"],
  ["judge", "Regulile citite de Claude"],
  ["psych", "Psihologia, lege cu lege"],
  ["facts", "Faptele de verificat"],
  ["advice", "Sfaturile"],
  ["open", "Deschiderea și finalul"],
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
    doc.analysis?.version || "",
  ].join("|");
  const h = FX.get(doc);
  if (h && h.key === key) return h.F;
  const F = checkFilm(doc.raw || "", { title: doc.title, keyword: doc.keyword, dur: doc.dur });
  /* o analiză făcută când laboratorul împărțea altfel textul în propoziții: schimbările ei ar cădea în alte locuri, deci nu se mai pun */
  const v = isObj(doc.analysis) ? doc.analysis.version : null;
  F.stale = !!v && v !== FV && (fnum(doc.sentences) !== F.n || fnum(doc.words) !== F.total);
  if (F.auto && mp && mp.length >= 2 && !F.stale)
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
/* cine vorbește la propoziția k, scris doar unde se schimbă sau la prima din bucata trimisă; după replica unui om, povestitorul se numește și el */
const NARATOR = "povestitorul";
const whoTag = (F, k, first) => {
  const w = F.by[k - 1],
    before = k > 1 ? F.by[k - 2] : null;
  return F.who[k - 1] || (first && w)
    ? `[${w}] `
    : !w && (before || (first && F.turns.length && !F.dialog))
      ? `[${NARATOR}] `
      : "";
};
const filmBlock = (F, a = 1, b = F.n) => {
  const C = F.clock,
    o = [];
  F.parts.forEach((p, i) => {
    if (p.to < a || p.from > b) return;
    o.push(`== Capitolul ${i + 1}: ${p.name} (${mmss(C.at(p.from))}–${mmss(C.end(p.to))}) ==`);
    for (let k = Math.max(a, p.from); k <= Math.min(b, p.to); k++)
      o.push(`${k}. ${whoTag(F, k, k === a)}${F.sents[k - 1]}${F.pause[k - 1] ? " …" : ""}`);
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
    o.push(`${k}. ${whoTag(F, k, k === 1)}${F.sents[k - 1]}`);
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
  /* de ce nu mai pleacă nimic la Claude: s-a atins limita sau a oprit omul */
  limF = (ctx) =>
    ctx.rl === "cancelled" ? "ai oprit-o tu" : "ai atins limita de folosire a lui Claude";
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
- „varfuri” = cel mult 6 clipe FOARTE tari, la care omul ar lăsa jos ce are în mână: o răsturnare, o descoperire, o încercare care nu iese, o scenă greu de crezut; p = propoziția, „ce” = ce se întâmplă, cel mult 12 cuvinte. O explicație bună sau o întrebare nu e vârf. Unele filme au două, altele niciuna: [].
- „ghiceste” = locurile unde filmul îl pune pe om să ghicească sau să aleagă; „cinstit” false doar dacă dă variante și răspunsul adevărat nu e printre ele sau dacă întrebarea îl duce cu vorba; o întrebare fără variante e cinstită. [] dacă nu sunt.
- „taie” = cel mult 10 bucăți care se pot scoate fără să se piardă ideea, povestea sau o surpriză: ocolișuri, recapitulări, repetări, liste de date. Alege bucăți care chiar scurtează filmul, de cel puțin 10 secunde (cam trei propoziții la rând); una singură doar dacă spune a doua oară același lucru. Nu pune aici întrebarea mare, răspunsul ei, pregătirea sau plata unui fir (nici „ține minte asta”), o frază repetată dinadins ca refren, o glumă bună sau un citat important. [] dacă nu e nimic de tăiat.${ctx.pack ? "\n- „vazut” = ce se vede în film, cel mult 120 de cuvinte: întâi primul minut, apoi restul (oameni, locuri, text pe ecran, cât de des se schimbă imaginea)." : ""}
- ${capCere({
    ids: capLegi("film"),
    cum: "seara, pe canapea, după ce a apăsat pentru titlu",
    clipe: "numele capitolului sau „primele 30 de secunde”",
    vezi: "vorbele exacte din script de la care pornește, cel mult 8",
    cati: "4 sau 5 pași, doar clipele în care filmul îl câștigă sau îl pierde, de la început până la sfârșit",
    ramas: "a doua zi",
  })}
   La fiecare pas adaugi "p": numărul propoziției din care ai citat.
Răspunde DOAR cu JSON: {"cap":[…],"ramane":"…","intrebare":{"text":"...","p":5},"raspuns":{"text":"...","p":210},"miza":{"text":"...","p":12},"capitole":[{"c":1,${auto ? '"de_la":1,"pana_la":20,' : ""}"nume":"...","despre":"...","om":"...","concret":"...","ramane":"...","fel":"intrebare"}],"fire":[{"ce":"...","p":4,"platit":120}],"varfuri":[{"p":88,"ce":"..."}],"ghiceste":[{"p":33,"cinstit":true,"de_ce":"..."}],"taie":[{"de_la":50,"pana_la":54,"de_ce":"..."}]${ctx.pack ? ',"vazut":"..."' : ""}}`;
}
/* propozițiile fără de care filmul se rupe: întrebarea mare, răspunsul, miza, firele plătite, clipele foarte tari */
const keepOf = (M) =>
  new Set(
    isObj(M)
      ? [
          M.q?.p,
          M.a?.p,
          M.miza?.p,
          ...(M.fire || []).flatMap((f) => (f.pay ? [f.p, f.pay] : [])),
          ...(M.peaks || []).map((x) => x.p),
        ].filter(Boolean)
      : [],
  );
const KEEP_NO = "întrebarea mare, răspunsul, o clipă foarte tare sau un fir plătit mai târziu";
/* Cea mai lungă bucată fără nimic foarte tare. Răspunsul e și el o clipă tare. null la filmele scurte și la hărțile fără vârfuri
   citite; „long” = destul de lungă cât să merite un vârf (prag pus de noi: patru minute și o treime din film). */
const flatOf = (M, F) => {
  const C = F.clock;
  if (!M?.peaks?.length || C.total < 300) return null;
  const T = [...M.peaks.map((x) => x.p), M.a?.p]
      .filter((p) => p >= 1 && p <= F.n)
      .map((p) => C.at(p))
      .concat(0, C.total)
      .sort((x, y) => x - y),
    d = T.slice(1).map((t, i) => t - T[i]),
    k = d.indexOf(Math.max(...d));
  return { a: T[k], b: T[k + 1], long: d[k] >= Math.max(240, C.total / 3) };
};
const MAP_MISS = {
  intrebare: "întrebarea mare",
  raspuns: "răspunsul ei",
  miza: "ce-l privește pe cel care se uită",
  capitole: "o parte din capitole",
  fire: "detaliile puse și plătite",
  varfuri: "clipele foarte tari",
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
  /* fără listă în răspuns nu se spune nimic despre vârfuri; o listă goală înseamnă că n-a găsit niciunul */
  if (Array.isArray(r.varfuri))
    m.peaks = arr(r.varfuri)
      .map((x) => ({ p: P(x.p), t: T(x.ce, 110)?.replace(/[.;]+$/, "") }))
      .filter((x, i, L) => x.p && x.t && L.findIndex((y) => y.p === x.p) === i)
      .slice(0, 6)
      .sort((x, y) => x.p - y.p);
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
  /* ce simte omul la clipele de cotitură; propoziția o găsește pagina, după vorbele citate */
  const all = flatR(F.sents.join(" ")),
    bareQ = (q) => flatR(String(q ?? "").replace(/[„”"]/g, "")).trim(),
    cap = readCapPasi(r.cap, (q) => bareQ(q).length > 5 && all.includes(bareQ(q)));
  for (const x of cap) {
    const k = bareQ(x.see).split(" ").slice(0, 4).join(" "),
      at = F.sents.findIndex((s) => flatR(s).includes(k));
    if (at >= 0) x.p = at + 1;
  }
  if (cap.length) m.cap = cap;
  if (T(r.ramane, 90)) m.left1 = T(r.ramane, 90).replace(/[„”"]/g, "");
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
        /* cât scrie lângă ea: „la 50%” trece */
        a && Math.round(C.pos(a) * 100) >= 50,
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
/* seen = ce s-a văzut în cadre: atunci începutul se judecă și după imagine, nu doar după vorbe */
const fq = (k, F, seen) => {
  const C = F.clock;
  const upto = (s) => {
    let p = 1;
    while (p < F.n && C.at(p + 1) < s) p++;
    return p;
  };
  return {
    y20: `Începutul. Citește titlul și doar propozițiile 1–${upto(30)} (primele 30 de secunde). DA: omul înțelege din ele că a nimerit filmul promis de titlu. NU: după 30 de secunde încă nu se știe despre ce e filmul sau începe cu altceva decât promite titlul.${seen ? " Uită-te și la CE SE VEDE, la primul minut: e tot NU dacă imaginea arată limpede alt subiect decât titlul. Un om care vorbește la cameră sau un cadru care doar pregătește scena nu e alt subiect." : ""}`,
    y21: `Promisiunea. Vezi dacă titlul sau începutul (propozițiile 1–${upto(75)}) promit un lucru anume: un răspuns, o dezvăluire, o listă, un deznodământ. DA: filmul îl dă limpede și întreg până la capăt. NU: nu-l dă, dă altceva, dă doar o bucată sau titlul spune mai mult decât arată filmul; citează promisiunea și spune ce lipsește. NA: nu se promite nimic anume.`,
    y22: "Cuvinte grele: termeni de specialitate, sigle sau cuvinte rare pe care un om obișnuit nu le-ar înțelege din mers. DA: nu are, sau fiecare e explicat chiar acolo, în aceeași propoziție ori în următoarea; unul singur neexplicat, fără de care ideea tot se înțelege, e tot DA, dar scrie-l în motiv. NU: două sau mai multe rămân neexplicate, ori unul singur fără de care nu se înțelege ideea; numește-le. Nu se socotesc siglele știute de aproape oricine în România (de pildă UE, SUA, TVA, BAC, ANAF), mărcile și numele proprii.",
    y23: "Sursele: citatele, cifrele neobișnuite și lucrurile care vin de la o singură persoană sau dintr-o singură hârtie. DA: aproape toate spun, chiar acolo sau în propozițiile de lângă, cine le-a zis ori de unde vin; o notă de imagine care arată sursa se socotește. NU: trei sau mai multe sunt spuse ca sigure, fără nicio sursă; scrie numerele primelor trei. Faptele din orice manual nu se socotesc. NA: filmul nu are așa ceva.",
    y24: "Afirmații riscante, spuse ca sigure: (a) despre sănătate, care promit vindecarea, contrazic autoritățile de sănătate sau îndeamnă la renunțarea la un tratament; (b) un câștig sigur, rapid sau fără risc; (c) cum, când sau unde se votează ori rezultatul unor alegeri, fără să spună de unde vine; (d) o criză sau o urgență de acum (dezastru, atac, accident, epidemie), fără să spună de unde vine sau că e încă neconfirmată. DA: filmul e curat, fără niciuna. NU: are măcar una; citeaz-o. Nu se socotesc explicațiile de principiu, exemplele închipuite, părerile spuse ca păreri, experiența proprie și faptele trecute.",
    y25: "Pericolul. Îl avertizează filmul pe cel care privește că el sau cei apropiați pot păți ori pierde ceva important ACUM (sănătatea, siguranța, bani, casa, un drept, un termen)? DA: da, și îi spune măcar un lucru concret pe care îl poate face. NU: da, dar îl lasă doar speriat. NA: nu avertizează de nimic de azi; o pierdere din trecut sau miza poveștii nu e un avertisment.",
    y26: "Miturile: credințele greșite, zvonurile sau greșelile des întâlnite pe care filmul le corectează (uită-te la cele importante). DA: fiecare e spusă ca falsă chiar acolo, filmul spune și ce e adevărat (acolo sau mai încolo) și nu se încheie cu mitul. NU: la măcar una lipsește adevărul sau omul rămâne cu mitul; spune la care. NA: filmul nu corectează nimic.",
    y27: "Finalul (ultimele 8 propoziții). DA: se oprește pe ceva care rămâne la cel care se uită (o imagine, un fapt, un lucru de făcut sau o întrebare care îl privește) și trimite spre alt film, spus cu voce sau scris în nota ecranului de final. E bine și când se întoarce un obiect ori o vorbă din film, când abia acolo vine răspunsul sau când concluzia stă într-o singură frază. NU: lipsește una dintre ele sau finalul ia din nou la rând ce s-a aflat deja; spune care.",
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
        /* la multe note rămân și ultimele: acolo scrie ecranul de final */
        .filter((x, i, L) => i < 12 || i >= L.length - 3)
        .map((x) => cut(x, 120))
        .join(" | ")}\n`
    : ""
}${ctx.seen && L.includes("y20") ? `CE SE VEDE (din cadre): ${ctx.seen}\n` : ""}VERIFICĂRILE:
${L.map((k) => `${k}. ${fq(k, ctx.F, ctx.seen)}`).join("\n")}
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
  if (pick.length && ctx.rl) owe = `căutarea pe internet n-a pornit: ${errMsg({ code: ctx.rl })}`;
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
    M.peaks?.length
      ? "- clipe foarte tari: " + M.peaks.map((x) => `${x.t} (${x.p}, ${t(x.p)})`).join("; ")
      : M.peaks
        ? "- nicio clipă foarte tare"
        : "",
    ((g) =>
      g
        ? `- cea mai lungă bucată fără una: ${mmss(g.a)}–${mmss(g.b)}${g.long ? ", mult pentru filmul ăsta" : ""}`
        : "")(flatOf(M, F)),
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
(3) legi din psihologie care lipsesc sau sunt folosite greșit (lista PSIHOLOGIA): întâi cele cu studii care țin („ține”), apoi cele cu sprijin mai slab („efect mic”, „o singură cercetare”, „doar câteva cercetări”); pe cele contestate sau moarte la replicare nu te sprijini;
(4) harta filmului și regulile de practică, în ordinea minutelor: primul minut (se ține de titlu și pune întrebarea); după el povestea înaintează, iar un „o să vedeți” gol devine scenă; bucata lungă fără nicio clipă foarte tare, mai ales în prima jumătate (aduci acolo una care e deja în film, nu răspunsul); capitolele care se închid sau încep cu „el” și „acolo” (unii au sărit direct la ele: numești omul și lucrul, fără recapitulare); firele neplătite, bucățile de tăiat; capătul, scurt, după ultimul lucru bun, fără rezumat. Astea sunt „practică, fără dovadă”.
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
}${L.lines.length ? `CE AU ARĂTAT CIFRELE FILMELOR AUTORULUI (puține filme: semn, nu dovadă):\n${L.lines.map((l) => "- " + l).join("\n")}\n` : ""}${invatatPrompt("film", F.sents.join(" "))}${euPrompt(F.sents.join(" "), ["film"], 6)}Notă: nicio unealtă nu ghicește vizualizările; nicio regulă nu garantează nimic.
Răspunde DOAR cu JSON: {"advice":[{"rank":1,"what":"ce e de schimbat, scurt","evidence":"eticheta dovezii (fapt contrazis / cifre care nu se leagă / fapt neverificat / regulă de platformă (YouTube) / psihologie, ține: <titlul legii> / psihologie, <eticheta legii>: <titlul legii> / practică, fără dovadă)","sentence":3,"original":"propoziția de acum sau null","rewrite":"propoziția rescrisă sau null","why":"de ce, o propoziție"}]}`;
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
/* Un capitol care începe cu „el” sau „ea”: cine sare direct la el nu știe despre cine e. Numele se caută și în capitolul dinainte;
   aici, propoziția de unde începe acela, sau 0 dacă p nu e un asemenea loc. */
const whoFromF = (F, p) => {
  const i = F.parts.findIndex((x) => x.from === p);
  return i > 0 && /^(?:el|ea|ei|ele)(?![a-z])/.test(foldR(F.sents[p - 1]).trim())
    ? F.parts[i - 1].from
    : 0;
};
/* Propozițiile dintre a și b cu o cifră spusă doar acolo. Paza nu lasă să fie tăiate; dacă modelul află dinainte, taie în jurul lor,
   altfel ar cădea toată tăietura, iar bucata care se lungește ar rămâne în film. */
const onlyNumF = (F, a, b) => {
  const out = new Set(numVals(F.sents.filter((_, i) => i + 1 < a || i + 1 > b).join(". ")));
  return F.sents
    .slice(a - 1, b)
    .map((t, i) => (numVals(t).some((v) => !out.has(v)) ? a + i : 0))
    .filter(Boolean);
};
/* Ce e de făcut într-o bucată: doar ce se poate face din ce scrie deja în film. Ce cere un fapt pe care îl știe doar autorul (o
   sursă, o cifră) rămâne la sfaturi și la „Faptele de verificat”: pus în text ca loc gol sau ca „din câte știu”, ar tăia firul. */
function todoF(ctx, c) {
  const { A, F } = ctx,
    M = isObj(A.map) ? A.map : null,
    inR = (p) => p >= c.from && p <= c.to,
    L = [];
  for (const x of factBad(A).filter((x) => inR(x.p)))
    L.push(
      `propoziția ${x.p}: sursa găsită spune „${x.ss}”; pune varianta sursei sau spune că sursele diferă`,
    );
  if (M) {
    /* Câte o întrebare la capătul fiecărui capitol sună a prezentator care te ține cu forța: cel mult două legături pe bucată, și din
       fapte. */
    const shut = M.ch.flatMap((q, i) => {
      const p = F.parts[i];
      if (!q || q.kind !== "nimic" || i >= F.parts.length - 1 || !inR(p.to)) return [];
      const x = M.cuts.find((x) => x.b === p.to && x.a > p.from);
      return [
        `„${chName(ctx.doc, i)}” (se termină la ${p.to}${x ? ` sau, dacă tai ${x.a}–${x.b}, la ${x.a - 1}` : ""}; urmează: ${M.ch[i + 1]?.about || chName(ctx.doc, i + 1)})`,
      ];
    });
    if (shut.length)
      L.push(
        `capitole care se închid fără nimic deschis: ${shut.join("; ")}. Alege cel mult două, unde chiar urmează ceva mai tare: tai propoziția care încheie sau lași la capăt un fapt din film care cere urmarea („Frâna a ținut. Până joi.”). Pe celelalte le lași cum sunt.`,
      );
    const cuts = M.cuts.filter((x) => x.a >= c.from && x.b <= c.to);
    if (cuts.length)
      L.push(
        `bucățile de mai jos care se pot tăia le tai cu "taie". Dacă vrei ceva în locul lor, îl pui separat, cu "adauga": așa rămâne tăietura, chiar dacă textul nou nu e bun`,
      );
    for (const x of cuts) {
      const stay = onlyNumF(F, x.a, x.b);
      L.push(
        `propozițiile ${x.a}–${x.b} se pot tăia: ${x.w}${stay.length && stay.length <= x.b - x.a ? `. ${stay.length > 1 ? `Propozițiile ${stay.join(", ")} rămân: au cifre care nu se mai aud` : `Propoziția ${stay[0]} rămâne: are o cifră care nu se mai aude`} nicăieri. Tai doar ce e în jur, câte o tăietură pentru fiecare bucată` : ""}`,
      );
    }
    for (const f of M.fire.filter((f) => !f.pay && inR(f.p)))
      L.push(
        `„${f.t}” (propoziția ${f.p}) e pus și uitat: plătește-l cu ce știe deja filmul sau scoate-l, dacă e doar un amănunt. O nereușită sau o excepție („un băiat n-a făcut nimic”) rămâne: ea îl face pe om să creadă restul`,
      );
  }
  /* începutul și finalul au regulile lor, iar sursele le știe doar autorul */
  const done = new Set(["y23", ...(openPartsF(A).length ? ["y1", "y2", "y20", "y21", "y27"] : [])]);
  for (const r of (A.rules || []).filter((r) => !r.ok && !done.has(r.id))) {
    const at = (r.at || []).filter(inR);
    if (["text", "judge"].includes(r.by) && (!r.at || at.length))
      L.push(`${r.name}: ${r.detail || ""}${at.length ? ` (propozițiile ${at.join(", ")})` : ""}`);
  }
  /* O întrebare pusă publicului sau un îndemn pe care filmul nu-l dă („Diseară, scoate foliile din sertar”) rămâne la sfaturi: ar fi
     vorba editorului în gura autorului. */
  const film = rootsOf(F.sents.join(" ")),
    asks = (a) =>
      (/\?/.test(a.rewrite || "") && !/\?/.test(F.sents[a.sentence - 1] || "")) ||
      (/^psiho/.test(foldA(a.evidence).trim()) &&
        [...rootsOf(a.rewrite || "")].filter((r) => !film.has(r)).length > 1);
  for (const a of (A.advice || []).filter(
    (a) =>
      (a.sentence == null || inR(a.sentence)) &&
      !/neverificat/.test(foldA(a.evidence)) &&
      !/\[de verificat/i.test(a.rewrite || "") &&
      !asks(a),
  ))
    L.push(`${a.what}${a.rewrite ? ` (propunere: ${a.rewrite})` : ""}`);
  return L;
}
function rewritePromptF(ctx, c) {
  const { A, F } = ctx,
    M = isObj(A.map) ? A.map : null;
  const t = (p) => mmss(F.clock.at(p));
  const L = todoF(ctx, c);
  const quoted = F.quotes
    .filter((q) => q.to > q.from && q.to >= c.from && q.from <= c.to)
    .map((q) => `${q.from}–${q.to}`);
  return `Ești editor de filme lungi de YouTube. ÎMBUNĂTĂȚEȘTI bucata de mai jos dintr-un script, fără să-i schimbi faptele sau vocea. Nu o rescrii pe toată: întorci DOAR schimbările. Ce nu pomenești rămâne exact cum e.
FILMUL: ${filmLine(ctx)}.${M?.q?.t ? ` Întrebarea mare: ${M.q.t}${M.a?.t ? ` Răspunsul (la ${M.a.p ? t(M.a.p) : "?"}): ${M.a.t}` : ""}` : ""}
${M ? `CAPITOLELE: ${M.ch.map((q, i) => `${i + 1}. ${chName(ctx.doc, i)}${q?.about ? ": " + q.about : ""}`).join(" | ")}\n${M.fire.length ? `FIRE (nu le rupe): ${M.fire.map((f) => `${f.t} (${f.p}→${f.pay || "?"})`).join("; ")}\n` : ""}` : ""}CÂND MERITĂ O SCHIMBARE
- Doar când omul care ascultă o simte: vede ceva ce nu vedea, pricepe ce i se întâmplă cuiva sau vrea să afle ce urmează. Dacă propoziția nouă nu e mai tare decât cea veche, n-o trimiți.
- Vorba care cuprinde tot („a fost greu”, „mai multe probleme”) devine lucrul care se vede, dacă filmul îl știe. Explicația merge până la „și ce dacă?”.
- Propoziția cea mai tare dintr-un paragraf rămâne singură sau ultima. Ce vine după ea și o explică se taie. Amănuntul care se vede („ceasul merge două minute înainte”) și vorba scurtă pe care omul ar repeta-o altcuiva nu se taie niciodată: ele rămân în minte, nu concluzia.
- Un capitol se oprește cu o clipă înainte să se afle ce urmează: tai încheierea, nu adaugi un anunț.${F.parts.some((p) => p.h != null) ? "\n- Titlurile de capitol se văd în script, dar în film nu se aud. Când prima propoziție de sub unul nu se înțelege fără el („Se udă o dată pe săptămână.” sub „CACTUSUL”), spui în ea despre ce e vorba: „Cactusul se udă o dată pe săptămână.” La fel când începe cu „el”, „ea” sau „acolo”: unii sar direct la capitolul ăsta, deci pui numele lui din film, nu o recapitulare." : ""}
- Adaugi doar un lucru din film care îl face să vadă sau să priceapă. O propoziție care doar leagă, promite sau întreabă publicul („Ce credeți că scria?”, „Și ea cum a reușit?”, „Rămâne de văzut”, „Aici e capcana”) sună a prezentator care îl ține cu forța: n-o scrii.
- Nu-i pui autorului în gură un sfat, un îndemn sau un termen pe care nu-l dă el în film („Diseară scoate foliile din sertar”, „Alegeți ziua și ora”).
- Nu îndulcești și nu te aperi: ce spune autorul sigur rămâne sigur, fără „din câte știu”, „mi s-a părut”, „orientativ” sau „potrivit…”. Ce spune el cu „poate” rămâne cu „poate”.
- De obicei sunt destule între 3 și 10 schimbări bune pe bucată. Un text bun rămâne aproape cum e.
${arsenalPrompt(["clip", "text"], ["pricepe", "ramane"])}
REGULI FĂRĂ EXCEPȚIE:
- Nu adaugi fapte, nume, cifre sau citate care nu sunt în script. O îmbunătățire care cere un fapt pe care nu-l ai n-o faci: autorul are deja lista lui de verificat, iar un loc gol în text îl oprește pe cel care ascultă.
- Faptele rămân la fel: nu schimbi cifre, nume, date sau unități, nu rotunjești, nu socotești cifre noi, nu scoți un „nu”, un „poate”, un „cam” sau sursa („povestește X”, „susțin procurorii”, „arată un studiu”) și nu adaugi surse noi.
- Ce e între ghilimele, de orice fel, rămâne cuvânt cu cuvânt și întreg, chiar dacă citatul ține mai multe propoziții: nu tai din el, nu pui nimic în el, nu-l spui altfel. Un citat se taie doar întreg, cu tot cu propoziția care îl anunță.${quoted.length ? ` În bucata asta sunt citate de mai multe propoziții: ${quoted.join(", ")}.` : ""}
- Marcajele [de verificat] și [de verificat: …] din text rămân lângă lucrul de care țin; altele noi nu pui. Parantezele rotunde fac parte din text: le păstrezi sau spui ce e în ele.
- Vocea autorului rămâne: expresiile, persoana, tonul. „…” după o propoziție e o pauză pusă de el: dacă schimbi acolo, o păstrezi.${F.turns.length ? ` Numele din paranteze pătrate e cel care vorbește, până la următorul nume: nu-l scrie în text și nu muta vorbele de la unul la altul.${F.dialog && hostF(F) ? ` Schimbi și adaugi doar la ${hostF(F)}; vorbele celuilalt sunt ale lui, deci din ele poți doar tăia o propoziție întreagă.` : ""} Ca să adaugi ceva la începutul vorbelor cuiva, schimbă prima lui propoziție.` : ""}
- Propoziții ușor de spus cu voce: în medie sub 15 cuvinte, niciuna peste 30, cel mult 3 numere.
- Nu tai firele care se plătesc mai târziu, întrebarea mare sau răspunsul ei, și nici un fapt de care omul are nevoie: un prag, un termen, un avertisment, o limită („nu toate”, „la cei mari e altfel”), o nereușită. Nu muți propoziții: nu tai dintr-un loc ca să pui în altul.
- Fără „și asta nu e tot”, „rămâi până la final”, fără „nu e X, e Y” în lanț, fără lecții generale la capăt de capitol, fără sfaturi strecurate în poveste, fără recapitulări.
CE E DE FĂCUT ÎN BUCATA ASTA (sari peste ce ar suna, spus cu voce, a reclamă, a recapitulare sau a sfat lipit în poveste: autorul le vede separat):
${
  L.slice(0, 20)
    .map((x) => "- " + x)
    .join("\n") || "- nimic anume; caută doar ce sună greu, vag sau lungește"
}
${invatatPrompt("film", F.sents.slice(c.from - 1, c.to).join(" "), 12)}${euPrompt(F.sents.slice(c.from - 1, c.to).join(" "), ["film"], 5)}${openNoteF(ctx, c)}${c.from > 1 && !openPartsF(A).some((p) => p.a === 1 && p.b === c.from - 1) ? `ÎNAINTE (doar ca să știi, nu schimba): ${F.sents.slice(Math.max(0, c.from - 4), c.from - 1).join(" ")}\n` : ""}BUCATA, propozițiile ${c.from}–${c.to}:
${filmBlock(F, c.from, c.to)}
${c.to < F.n && !openPartsF(A).some((p) => p.a === c.to + 1) ? `DUPĂ (doar ca să știi, nu schimba): ${F.sents.slice(c.to, c.to + 3).join(" ")}\n` : ""}
Scrie câte o linie JSON pentru fiecare schimbare, fără alt text:
{"op":"schimba","de_la":12,"pana_la":13,"text":"propoziția sau propozițiile noi","de_ce":"ce simte omul acum și nu simțea, cel mult 15 cuvinte"}
{"op":"taie","de_la":50,"pana_la":54,"de_ce":"..."}
{"op":"adauga","dupa":61,"text":"...","de_ce":"..."}
Dacă bucata e bună așa cum e, răspunde {"op":"nimic"}.`;
}
/* Rar, modelul strecoară o literă chirilică într-un cuvânt românesc („câт”): pe ecran nu se vede, dar căutarea și vocea se încurcă. */
const F_CYR = new Map([..."абвгдежзиклмнопрстух"].map((c, i) => [c, "abvgdejziclmnoprstuh"[i]]));
const latinF = (t) =>
  String(t).replace(/\p{L}*[а-я]\p{L}*/gu, (w) =>
    /\p{Script=Latin}/u.test(w) ? w.replace(/[а-я]/g, (c) => F_CYR.get(c) || c) : w,
  );
const stripTodo = (s) => String(s).replace(/\[[^\]]*\]/g, " ");
/* cuvintele obișnuite, culese din atlas și din textele paginii, scrise cu literă mică: după ele știu că „Nimeni” la început de propoziție nu e un nume */
const F_WORD =
  "oare hai lasă las uite iată toamna iarna vara primăvara zice zic fiindcă vreo vreun măcar poate cumva parcă probabil sigur desigur evident stai așteaptă ghici întreabă răspunsul regele regina guvernul armata orașul țara satul oamenii bărbatul femeia copilul copiii soldații trenul mașina banii preotul medicul poliția presa ziarul martorii vecinii șeful directorul ministrul generalul războiul pacea banca hârtia documentul povestea ianuarie februarie martie aprilie mai iunie iulie august septembrie octombrie noiembrie decembrie luni marți miercuri joi vineri sâmbătă duminică brusc treptat frig bunica ploaia nisipul zăpada gheața focul vântul pădurea muntele dealul marea oceanul crucea mormântul cimitirul asistenta bolnavul dragostea evadarea vaporul corabia portul pilotul avionul zborul aeroportul gara șina tunelul minerul cărbunele petrolul aurul argintul diamantul comoara savantul elevul telegrama cântecul vioara pianul tobele dansul balul nunta mirele mireasa botezul înmormântarea pâinea vinul berea mierea albinele lupul ursul vulpea cerbul calul vaca oaia porcul găina pisica șarpele broasca balena rechinul sângele nasul cămașa rochia pălăria mănușile umbrela geanta cheia cuțitul pistolul glonțul bomba castelul turnul zidul căruța trăsura bicicleta motocicleta tramvaiul ambulanța pompierii hoțul criminalul amprenta mătușa unchiul nepotul sora tatăl fiul fiica soțul soția văduva orfanul hangiul negustorul cămătarul bancherul cutremurul incendiul holera ciuma otrava leacul vraja vrăjitoarea fantoma balaurul zmeul basmul răzbunarea visul coșmarul miezul pescar dimineața amiaza prânzul seara noaptea zorii ziua săptămâna anul clipa secunda minutul ora luna veacul secolul trecutul viitorul începutul sfârșitul ceața bruma grindina furtuna viscolul fulgerul tunetul soarele stelele cerul norii frigul căldura arșița umbra lumina întunericul curcubeul apa râul fluviul valurile lacul balta mlaștina nămolul malul izvorul fântâna cascada barajul digul insula copacul pomul frunzele iarba floarea florile câmpul ogorul grădina via vârful valea prăpastia peștera stânca piatra pietrele pământul țărâna praful flacăra fumul cenușa scânteia omul băiatul băieții fata fetele bătrânul tânărul tinerii mama tata părinții fratele frații surorile nepoata prietenul dușmanul stăpânul sluga străinul oaspetele musafirul mulțimea lumea nimeni cineva învățătorul profesorul elevii studentul doctorul jandarmul judecătorul avocatul procurorul hoții victima gardianul paznicul portarul căpitanul comandantul marinarul șoferul mecanicul inginerul arhitectul zidarul tâmplarul fierarul morarul brutarul croitorul cizmarul ciobanul vânătorul muncitorul bucătarul chelnerul actorul actrița regizorul cântărețul pictorul poetul scriitorul ziaristul reporterul geologul istoricul cercetătorul exploratorul patronul angajatul clientul turistul călătorul pasagerul împăratul prințul domnitorul președintele sătenii strada ulița drumul poteca podul piața târgul școala biserica mănăstirea clopotul spitalul tribunalul închisoarea cazarma cetatea zidurile casa casele camera podeaua tavanul acoperișul pivnița beciul curtea poarta gardul ușa ușile fereastra ferestrele scara scările hotelul hanul crâșma moara fabrica uzina mina atelierul depozitul magazinul birou sala scena masa scaunul patul dulapul sertarul cutia lada sacul valiza coșul găleata oala paharul sticla farfuria lingura furculița toporul ciocanul sapa lopata sfoara funia lanțul cârligul plasa undița barca bărcile vâsla nava vagonul camionul autobuzul elicopterul felinarul lampa lumânarea lanterna becul telefonul radioul televizorul ecranul bateria aparatul motorul roata ceasul cheile lacătul harta busola cartea cărțile caietul pagina foaia scrisoarea plicul fotografia tabloul oglinda haina hainele pantofii cizmele inelul coroana sabia pușca tunul steagul laptele brânza sarea zahărul țuica cafeaua ceaiul carnea supa mămăliga mărul merele strugurii ceapa usturoiul grâul porumbul fânul caii boii oile capra câinele câinii găinile cocoșul rațele gâștele lupii iepurele pasărea corbul cioara barza vulturul stupul stupii furnicile păianjenul musca țânțarii peștii capul ochii privirea urechea gura buzele dinții limba părul gâtul umerii brațul mâna mâinile degetul pieptul inima pielea oasele spatele piciorul pasul pașii trupul creierul mintea sufletul viața moartea iubirea ura frica spaima curajul rușinea vina mila dorul speranța credința bucuria tristețea durerea foamea setea somnul gândul vocea vocile șoapta strigătul râsul plânsul tăcerea liniștea zgomotul sunetul muzica jocul munca datoria împrumutul prețul averea sărăcia seceta inundația epidemia boala lupta bătălia victoria înfrângerea revoluția răscoala trădarea pedeapsa procesul ancheta dovada dovezile urma urmele crima accidentul prăbușirea legenda adevărul minciuna secretul misterul ideea problema soluția greșeala motivul cauza rezultatul planul regula legea ordinul numele cuvântul cuvintele vorba vorbele zvonul vestea veștile primul ultimul unul una amândoi alții altele câțiva câteva puțini restul jumătate niciunul deodată dintr odată încet repede târziu devreme curând ieri mâine azi astăzi acum aici acolo sus jos afară înăuntru departe aproape undeva cândva altfel altundeva mereu niciodată uneori adesea deseori rareori ulterior apoi timp totuși așadar deci firește ciudat straniu curios interesant bineînțeles imaginează gândește privește ascultă uită deschide pune mergi vino pleacă ține spune scrie citește numără caută găsește încearcă alege verifică amintește crede venise plecase murise fusese părea trebuia voia știa putea rămăsese căzuse dispăruse stătea mergea venea vedea auzea simțea eram erați aveam vreți făcuse luase pusese treci cazi dorm dormea plec zici uitase trăia plouă ploua ninge ningea bătea plutea plutește urcase râdea râdem fugea fuge fugi zbura zboară tăcea murea miroase rupea sparge spargea gătește gătea coace tăiase fierbinte udă roșie oriunde încotro totodată alaltăieri poimâine diseară aseară deunăzi odinioară dânsa dumneata dumneavoastră culmea leul clădirea blocul pârâul plaja groapa șanțul livada fluturele";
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
/* Vorbele de toate zilele se iau din atlas și din textele paginii. Numele de oameni ajung și ele acolo, scrise mic („sf ion”, în
   regula pentru sărbători), dar rămân nume: altfel un „Ion” inventat ar trece drept un cuvânt obișnuit. Doar primele cinci
   litere, ca în listă; cele care sunt și început de cuvânt („const”, „crist”) lipsesc dinadins. */
const NUME_OM =
  "ion ioan ioana iones maria mariu andre gheor georg vasil elena mihai mihae nicol stefa adria radu bogda dumit gabri danie tudor vlad popes ilie irina laura monic raluc roxan simon sorin alexa petru paul ana".split(
    " ",
  );
let LOWV = null;
const lowVocab = () => {
  if (LOWV || typeof ATLAS === "undefined" || !ATLAS?.length) return LOWV;
  LOWV = vocabOf([ATLAS, [...document.scripts].map((s) => s.textContent)]);
  for (const x of NUME_OM) LOWV.delete(x);
  return LOWV;
};
const rootsOf = (t) => new Set(String(t).split(/\s+/).map(rootOf).filter(Boolean));
const overlapF = (a, b) => {
  const x = rootsOf(a),
    y = rootsOf(b);
  return x.size ? [...x].filter((k) => y.has(k)).length / x.size : 0;
};
const F_GENERIC = new Set(
  "uniunea uniunii republica republicii banca bancii guvernul guvernului parlamentul parlamentului ministerul ministerului universitatea universitatii academia academiei armata armatei consiliul consiliului comisia comisiei biserica bisericii regatul regatului imperiul imperiului statele statelor unite nationala nationale europa europei romania romaniei bucuresti bucurestiului".split(
    " ",
  ),
);
const capsOf = (t) => {
  const o = [];
  let start = true;
  for (const w of String(t).split(/\s+/)) {
    const c = w.replace(/^[^\p{L}\d]+|[^\p{L}\d]+$/gu, "");
    if (!c) {
      if (/[„“«"(:–—-]$/.test(w)) start = true;
      continue;
    }
    const s = start || /^(?:[„“«"(]|,,)/.test(w);
    start = /[.!?…:][”“»"')\]]*$/.test(w);
    if (/^\p{Lu}[\p{L}'’-]+$/u.test(c)) o.push({ c, s, all: /^\p{Lu}{2,}$/u.test(c) });
  }
  return o;
};
/* ---------- garda: ce nu are voie să facă o schimbare. Cuvintele se compară fără diacritice; „că” e scris @, ca „arată că” (o sursă) să nu fie luat drept „arată ca o farfurie” ---------- */
const foldC = (t, dia = true) =>
  foldR(
    norm(String(t)).replace(dia ? /(?<!\p{L})că(?!\p{L})/gu : /(?<!\p{L})c[aă](?!\p{L})/gu, "@"),
  );
const reW = (s) => new RegExp(`(?<![a-z@])(?:${s})(?![a-z])`);
/* cine a spus-o: „martorii spun că”, „a zis: …”, „… , susțin procurorii”, „conform poliției”, „după unii”, „un studiu” */
const F_SAY =
  "spun(?:e|ea|eau|and)?|spus(?:a|e|ese)?|zic(?:e|ea|eau)?|zis(?:a|e|ese)?|sustin(?:e|ea|eau|ut)?|afirm(?:a|au|at)?|declar(?:a|au|at)?|povest(?:este|esc|ea|eau|it|ise)|scri(?:e|u|a|au|s|sese)|cred(?:e|ea|eau)?|crezut|anunt(?:a|au|at)?|raport(?:eaza|a|au|at)|relat(?:eaza|a|au|at)|not(?:eaza|at)|consider(?:a|au|at)?|estim(?:eaza|a|au|at)|banui(?:e|esc|este|a|au|t)|presupun(?:e|ea|eau)?|presupus|pretind(?:e|ea|eau)?|pretins|marturis(?:este|esc|ea|it)|amint(?:este|esc|ea|eau|it)|jur(?:a|au|at)|acuz(?:a|au|at)|recunoaste|recunosc|recunoscut|confirm(?:a|au|at)|neag[a]?|neg(?:au|at)|zvon(?:este|ea|it)|se vorb(?:este|ea)|s-a vorbit|avertiz(?:eaza|a|au|at)|explic(?:a|au|at)|preciz(?:eaza|a|au|at)|transmi(?:t|te|s)|recomand(?:a|au|at)?|dezvalui(?:e|t)|constat(?:a|au|at)?|stabilit|insist(?:a|au|at)|asigur(?:a|au|at)|argument(?:eaza|a|au|at)|admi(?:t|te|s)|prezi(?:c|ce|s)";
const F_SHOW =
  "arat(?:a|au|at)?|indic(?:a|au|at)?|suger(?:eaza|au|at)|dovedes(?:te|c)|dovedit|demonstr(?:eaza|at)|reiese|rezulta|calcul(?:eaza|at)";
const F_FROM =
  "conform|potrivit|dupa (?:unii|altii|unele|spus|marturi|document|ziar|presa|istoric|cercetator|specialist|expert|estimar|calcul|socoteal|parere|versiun|vorbele|legend|traditi|procuror|politi|anchet|martor|raport|date|statistic|arhiv|batran|localnic|autorit)[a-z]*|in (?:opinia|viziunea|parerea)|din (?:spus[a-z]*|marturi[a-z]*|surse|auzite|punctul [a-z ]{0,25}de vedere)|daca (?:e|este|ar fi) sa[ -]?(?:l |il |o |i |ii )?cre[zd][a-z]*";
const F_PROOF =
  "stud(?:iu|iul|iului|ii|iile|iilor)|cercetar[a-z]*|cercetator[a-z]*|document(?:e|ul|ele|elor|ului)?|stenogram[a-z]*|arhiv[a-z]*|recensam[a-z]*|sondaj[a-z]*|statistic[a-z]*|marturi[a-z]*|martor[a-z]*|jurnal[a-z]*|istoric(?:ii|ul|ilor|ului)|un istoric|surs(?:a|ei|e|ele|elor)|raport(?:ul|ului|e|ele|elor)?(?! cu)|anchet[a-z]*|ziar(?:ul|e|ele|elor)?|pres(?:a|ei)";
const RE_CLAIM = new RegExp(
    `(?<![a-z@])(?:${F_SAY}|${F_SHOW}|gasit)(?![a-z])(?:[ ,-]+[a-z0-9'’]+){0,10}?[ -]*(?:@|:|[„“"«]|,,)`,
    "g",
  ),
  RE_ASIDE = new RegExp(
    `(?:[,–—(]| - )\\s*(?:(?:dupa|asa|cum|ne|i|le|mi|il|o|a|au|am|se|isi)[ -]+)*(?!povestea(?![a-z]))(?:${F_SAY})(?![a-z])[^,.;:–—)]*`,
    "g",
  ),
  RE_THUS = new RegExp(
    `^\\W*(?:cel putin |macar |doar )?(?:asa|asta|aceasta|atat|cum|dupa cum|ce)[ -]+(?:(?:ne|mi|i|le|a|au|am|s|se|o)[ -]+)*(?!povestea(?![a-z]))(?:${F_SAY})(?![a-z])[^,.;:–—)]*`,
    "g",
  ),
  RE_FROM = new RegExp(`(?<![a-z@])(?:${F_FROM})(?![a-z])[^,.;:–—)]{0,60}`, "g"),
  /* „martorii au văzut”, „un studiu a găsit”, „în documente, podul…”, „…, arată un studiu”; „martorii au fugit” și „a găsit un document” nu sunt surse */
  F_SEE = `${F_SAY}|${F_SHOW}|gasit|numarat?|vazut?|auzit|descoperit|observat|apare|apar|pomenes[ct][a-z]*`,
  F_CUT = "(?:^|[.!?…,;:–—(])\\s*(?:(?:asa|cum|dupa|ne|o|a|au)[ -]+)*",
  RE_PROOF = new RegExp(
    `${F_CUT}(?:in|din|(?:d?intr)[- ](?:un|o)) (?:[a-z]+ )?(?:${F_PROOF})(?![a-z])|(?<![a-z@])(?:in|din) (?:[a-z]+ )?(?:${F_PROOF})(?= (?:[a-z@]+ )?(?:@|scri|spun|spus|apar|rei|rezult|stim|afl))|(?<![a-z@])(?:${F_PROOF})(?![a-z])(?=[^.!?…]*(?<![a-z])(?:${F_SEE})(?![a-z]))|${F_CUT}(?:${F_SAY}|${F_SHOW}) (?:[a-z]+ ){0,2}(?:${F_PROOF})(?![a-z])`,
    "g",
  ),
  /* „mașina au văzut-o doi martori”: sursa e acolo, doar după verb */
  RE_SEEN = new RegExp(
    `(?<![a-z])(?:${F_SEE})(?![a-z])[^.!?…]*(?<![a-z])(?:${F_PROOF})(?![a-z])`,
    "g",
  ),
  RE_SAID = new RegExp(`(?<![a-z@])(?!povestea(?![a-z]))(?:${F_SAY})(?![a-z])`, "g");
/* studiile și cei care le fac sunt aceeași sursă: „un studiu a găsit” → „cercetătorii au găsit” */
const srcKey = (w) => {
  const r = rootOf(w);
  return r && (/^(?:stud|cerc|sava)$/.test(r) ? "stud" : r);
};
const RE_SAYW = new RegExp(
  `^(?:${F_SAY}|${F_SHOW}|vorb[a-z]*|conform|potrivit|dupa|opinia|viziunea|parerea|sfarsit|putin|macar|doar|apoi|atunci|ieri|azi|mereu|chiar)$`,
);
/* orice alt „cineva … că …” dinaintea unei afirmații e tot o sursă sau o părere: „am citit că”, „toți știau că”, „bănuiala mea e că”. Nu și vorbele care nu schimbă cât de sigur e: „pentru că”, „e clar că”, „am văzut că”, „adevărul e că” */
const RE_PLAIN =
    /(?:^|\s)(?:pentru|fiindca|doar|numai|ales|macar|toate|asa|atat|dupa|nu|si|iar|dar|ci|sau|ori|de|decat|chiar|mai|tot|insa|deci|apoi|sigur|clar|evident|normal|bine|pacat|noroc|ciudat|uite|iata|desigur|bineinteles|fireste|fapt|faptul|dovada|semn|semnul|semnalul|motiv|motivul|vazut|vad|vada|vede|vedea|vedem|vezi|observ[a-z]*|afl[a-z]*|inteleg[a-z]*|inteles|intelege|seama|descoper[a-z]*|stiu|stiam|stii|stiai|stiti|stim|inseamna|insemna|intampl[a-z]*|fac|face|facut|facea|uit[a-z]*|pariu)\s*$|^\W*(?:(?:si|dar|iar|deci|acum|atunci|nu|mai|asta|aici|ce)\s+)*(?:(?:e|este|era|fi|va fi|a fost|ar fi)(?: [a-z]+){0,2}|tine minte|gandeste-te|imagineaza-ti|inchipuie-ti|aminteste-ti)\s*$|(?:^| )(?:e|este|era|a fost|sunt)\s*$/,
  RE_OPINION =
    /(?<![a-z])(?:parer|banuial|vorba|zvon|impresi|credint|sperant|senzati|presupuner|versiun|teori|ipotez|opini|concluzi|teama|temer|teza|acuzati|promisiun)/;
/* sursele dintr-un text: k = numele sau vorbele care spun cine e (gol la „se spune că”, „ei spun că”); w = ce se afirmă, la un „… că …” de orice fel */
function srcOf(t, dia, any) {
  const f = foldC(t, dia),
    o = [];
  const add = (a, b, from, w) => {
    /* cine: vorbele din aceeași bucată de propoziție, înainte și după verb */
    const s = from ? a : f.slice(0, a).search(/[^.,;:!?–—()„“”"«»@]*$/);
    if (o.some((x) => a < x.b && b > x.s)) return;
    const k = f.slice(s, b).split(/[^a-z0-9]+/);
    o.push({
      s,
      b,
      w,
      k: new Set(
        k
          .filter((x) => !RE_SAYW.test(x))
          .map(srcKey)
          .filter(Boolean),
      ),
    });
  };
  for (const m of f.matchAll(RE_FROM)) add(m.index, m.index + m[0].length, true);
  for (const m of f.matchAll(RE_CLAIM)) add(m.index, m.index + m[0].length);
  for (const m of f.matchAll(RE_THUS)) add(m.index, m.index + m[0].length, true);
  for (const m of f.matchAll(RE_ASIDE)) add(m.index, m.index + m[0].length, true);
  for (const m of f.matchAll(RE_PROOF)) add(m.index, m.index + m[0].length, true);
  if (dia)
    for (const m of f.matchAll(/[^.,;:!?…–—()„“”"«»@]+(?=@)/g))
      if ((!RE_PLAIN.test(m[0]) || RE_OPINION.test(m[0])) && !F_MAYBE.test(m[0] + "@")) {
        const b = m.index + m[0].length;
        if (/[a-z]/.test(m[0]))
          add(m.index, b, true, rootsOf(f.slice(b + 1).match(/^[^.!?…;:]*/)[0]));
      }
  /* any: și „A zis da.”, fără un lucru spus după el; ajunge ca sursa să nu fie pierdută */
  if (any)
    for (const r of [RE_SEEN, RE_SAID])
      for (const m of f.matchAll(r)) add(m.index, m.index + m[0].length);
  return o;
}
/* rezerva: „poate”, „se pare”, „ar fi”, „din câte se știe” */
const F_MAYBE = reW(
  "(?<!nu |nu mai |nu se )poate|probabil|posibil|parca|pesemne|teoretic|in teorie|se pare|pare-se|pare (?:@|sa)|parea|pareau|a parut|aparent|eventual|ar (?:fi|putea|avea|exista)|s[- ]ar (?:fi|putea)|o fi|or fi|cica|chipurile|presupus[a-z]*|asa[- ]zis[a-z]*|din cate|dupa cat|nu se (?:stie|cunoaste)|nu (?:mai )?(?:e|este|era) (?:sigur|limpede|clar|dovedit|confirmat)|neconfirmat[a-z]*|nedovedit[a-z]*|nu exclud[a-z]*|zvon[a-z]*|legend[a-z]*|(?:ne)?oficial",
);
/* o propoziție care spune de unde se știe sau cât de sigur e ce s-a spus înainte: nu se taie singură */
const F_CAVEAT =
  /(?<![\p{L}])(document\p{L}*|istoric\p{L}*|stenogram\p{L}*|potrivit|conform|poveste[sș]t\p{L}*|poveste|nu exclude|probabil|se pare|legend\p{L}*|zvon\p{L}*|nu (?:mai )?(?:e|este) (?:sigur|dovedit|confirmat)|nu se știe|din câte|dovad\p{L}*|oficial|neconfirmat\p{L}*|confirmat|sursa|sursă)(?![\p{L}])/iu;
/* Până unde ține ce spune autorul: „Nu toate, dar sunt.”, „La clasele mari e altfel.”, „nu sunt cercetător”. Tăiată, afirmația de lângă
   ea ar suna mai sigur decât a spus-o el. */
const F_LIMIT =
  /^\W*(?:(?:dar|si|insa|sigur|desigur) )?nu (?:(?:e|sunt|la|in|chiar|se intampla) )?(?:toat[ae]|toti|mereu|intotdeauna|peste tot|neaparat|chiar toat[ae]|chiar asa|o regula|pentru toti|la fel)(?![a-z])|(?<![a-z])(?:nu (?:sunt|am) (?:cercet|medic|specialist|expert|un studiu|studii|dovezi)|nu stiu (?:daca|sigur|de la)|(?:e|este|poate fi|va fi|sunt) altfel(?![a-z])|depinde(?![a-z])|cu exceptia|nu (?:merge|tine|ajuta|functioneaza) (?:la|pentru|mereu))/;
/* câte lucruri neagă un text: „nimeni nu știa nimic” e o singură negare, „nici ploaie, nici vânt” sunt două; „nu doar” și „nu … decât” nu neagă. fara = false: fără „fără” */
function negsOf(t, fara = true) {
  let k = 0;
  for (const s of foldR(t).split(/[.!?…]+/)) {
    let after = false;
    for (const c of s.split(
      /[,;:–—()„“”"«»]|(?<![a-z])(?:si|iar|dar|insa|ci|desi|fiindca|caci|sau|ori)(?![a-z])/,
    )) {
      const nu = (
          c.match(
            /(?<![a-z])(?:nu|n)(?![a-z])(?![\s-]*(?:doar|numai|cumva|i asa|e asa)(?![a-z]))(?![^@]*(?<![a-z])decat(?![a-z]))/g,
          ) || []
        ).length,
        far = (c.match(/(?<![a-z])fara(?![a-z])/g) || []).length,
        bare =
          /(?<![a-z])(?:nici(?! macar)|niciun|nicio|nimeni|nimic|niciodata|nicaieri)(?![a-z])/.test(
            c,
          );
      k += nu + (fara ? far : 0);
      if (nu) after = true;
      else if (bare && !far && (after || !/(?<![a-z])(?:nu|n)(?![a-z])/.test(s))) k++;
    }
  }
  return k;
}
/* unitățile, fiecare cu toate felurile ei de scriere */
const F_UNITS = new Map(
  "lei=leu lei ron|euro=euro €|dolari=dolar dolari $|tone=tona tone t|kilograme=kilogram kilograme kile kil kg|grame=gram grame g|kilometri=kilometru kilometri km|metri=metru metri m|centimetri=centimetru centimetri cm|milimetri=milimetru milimetri mm|hectare=hectar hectare ha|ari=ari|pogoane=pogon pogoane|litri=litru litri l|secunde=secunda secunde s sec|minute=minut minute min|ore=ora ore h|zile=zi zile|săptămâni=saptamana saptamani|luni=luna luni|ani=an ani|decenii=deceniu decenii|secole=secol secole veac veacuri|la sută=procent procente|grade=grad grade °c|inci=inci inch|cutii=cutie cutii|saci=sac saci|lăzi=lada lazi|vagoane=vagon vagoane|camioane=camion camioane|barili=baril barili"
    .split("|")
    .flatMap((x) => {
      const [k, v] = x.split("=");
      return v.split(" ").map((w) => [w, k]);
    }),
);
const unitsOf = (t) =>
  new Set(
    foldR(t)
      .split(/[^a-z]+/)
      .filter((w) => w.length > 1 && w !== "ari" && w !== "ha" && w !== "sec" && w !== "min")
      .map((w) => F_UNITS.get(w))
      .filter(Boolean),
  );
/* numerele din text, fiecare cu unitatea lui și cu „cam”, „peste”, „cel mult” sau „minus” din față: ab = ~, >, < sau - */
const F_ABOUT = [
  [
    "~",
    /(?:^|[^a-z])(?:cam|vreo|vreun|aproape|circa|aproximativ|in jur|undeva la)(?: de| la)?\s*$/,
  ],
  [">", /(?:^|[^a-z])(?:peste|cel putin|minim(?:um)?|mai mult de)\s*$/],
  ["<", /(?:^|[^a-z])(?:sub|cel mult|maxim(?:um)?|mai putin de)\s*$/],
  ["-", /(?:^|[^a-z])minus\s*$|(?:^|\s)[-−]$/],
];
function qtyOf(t) {
  const f = foldR(numText(t)),
    o = [];
  let at = 0;
  for (const s of numbersIn(numText(t))) {
    const re = foldR(s)
      .split(" ")
      .map((w) => w.replace(/[^a-z0-9]/g, (c) => `\\s*\\${c}\\s*`))
      .join("\\s*");
    const m = new RegExp(`(?<![a-z0-9])${re}(?![${/[a-z]$/.test(s) ? "a-z" : ""}0-9])`).exec(
      f.slice(at),
    );
    if (!m) continue;
    const a = at + m.index,
      b = a + m[0].length,
      next = f.slice(b).match(/^\s*\(?(?:de\s+)?([a-z€$°]+)/);
    const u = /%|la suta/.test(m[0]) ? "la sută" : F_UNITS.get(next?.[1]) || null,
      ab = F_ABOUT.find(([, r]) => r.test(f.slice(Math.max(0, a - 24), a)))?.[0] || null,
      p = o.at(-1);
    /* „de la 5 la 9%”, „între 200 și 300 de lei”: unitatea e a amândurora */
    if (p && !p.u && u && /^\s*(?:si|sau|ori|la|pana la|-|–|,)\s*$/.test(f.slice(p.b, a)))
      for (const x of o) if (x.b === p.b) x.u = u;
    /* „peste 10 ani” înseamnă și „mai târziu” */
    const time = /^(?:secunde|minute|ore|zile|săptămâni|luni|ani|decenii|secole)$/.test(u || "");
    for (const v of numVals(s))
      o.push({ v, u, ab: ab === ">" && time ? null : ab, n: rootOf(next?.[1] || ""), a, b });
    at = b;
  }
  return o;
}
/* „de la 5% la 9%”, „scor 3-1”: perechile de numere, ca să nu fie întoarse */
const rangesOf = (t) => {
  const f = foldR(numText(t)),
    q = qtyOf(t),
    linked = (x, y) => x.a === y.a || /^.{0,16}?(?:^|\s)(?:pana )?la\s*$/.test(f.slice(x.b, y.a));
  return q
    .slice(1)
    .map((x, i) => [q[i], x])
    .filter(([x, y]) => x.v !== y.v && linked(x, y))
    .map(([x, y]) => [x.v, y.v]);
};
/* ce nu are voie să fie schimbat cu altceva de același fel: luna, ziua, „sute” cu „mii”, „a treia” cu „prima”, „dublu” cu „triplu”. Al treilea e „da” dacă nici de la zero nu se poate aduce */
const LUNI =
  "ianuarie februarie martie aprilie mai iunie iulie august septembrie octombrie noiembrie decembrie".split(
    " ",
  );
const wordSet = (re) => (t) => new Set([...foldR(t).matchAll(re)].map((m) => m[1]));
const F_SWAP = [
  [
    "luna",
    (t) =>
      new Set([
        ...[...String(t).matchAll(F_DATE)]
          .map((m) => LUNI[(dateOf(m) || [])[1] - 1])
          .filter(Boolean),
        ...[
          ...foldR(t).matchAll(
            /(?<![a-z])(ianuarie|februarie|martie|aprilie|iunie|iulie|august|septembrie|octombrie|noiembrie|decembrie|(?<=(?:\d|luna|intai) )mai|mai(?= (?:1\d|20)\d\d))(?![a-z])/g,
          ),
        ].map((m) => m[1]),
      ]),
    true,
  ],
  ["ziua", wordSet(/(?<![a-z])(marti|miercuri|joi|vineri|sambata|duminica)(?![a-z])/g), true],
  [
    "mărimea",
    (t) => {
      let f = foldR(numText(t));
      for (const q of qtyOf(t).reverse()) f = f.slice(0, q.a) + "#" + f.slice(q.b);
      return new Set(
        [
          ...f.matchAll(
            /(?<![a-z#]|# |# de )(jumatate|un sfert|o treime|(?:zeci|sute|mii|milioane|miliarde)(?: de (?:mii|milioane|miliarde))?)(?![a-z])/g,
          ),
        ].map((m) => m[1]),
      );
    },
    false,
  ],
  [
    "al câtelea",
    (t) =>
      new Set(
        [
          ...foldR(t).matchAll(
            /(?<![a-z])(?:(?:al|a) (doi|dou|trei|patr|cinc|sas|sapt|opt|nou|zec)[a-z]*(?<=ea|doua|a)|(prim|ultim)(?:a|ul|ii|ele))(?![a-z])/g,
          ),
        ].map((m) => (m[2] || m[1]).replace("dou", "doi")),
      ),
    false,
  ],
  ["de câte ori", wordSet(/(?<![a-z])(dubl|tripl|injumatat)[a-z]*/g), false],
];
/* același cuvânt cu altă terminație: „pescar” și „pescarii”, „barca” și „bărcii” */
const F_ENDS = new Set(
  " a e i u o ul ului ui lui le l ule ii ei ai ea ele elor ile ilor lor uri urile urilor ie iei iul iului".split(
    " ",
  ),
);
const rests = (a, b) => {
  let k = 0;
  while (k < a.length && a[k] === b[k]) k++;
  return [k, a.slice(k), b.slice(k)];
};
const short2 = (k, x, y) => k === 2 && [x, y].sort().join() === "a,ei";
const sameWord = (a, b) => {
  const [k, x, y] = rests(a, b),
    min = Math.min(a.length, b.length) > 4 ? 4 : 3;
  return a === b || short2(k, x, y) || (k >= min && F_ENDS.has(x) && F_ENDS.has(y));
};
/* același nume: Mihai/Mihaiului, Londra/Londrei, Iași/Iașului, Dunăre/Dunărea; dar nu Dan/Dana, Petru/Petre sau Carol/„care” */
const F_CASE = {
  "": "l le lui ul ule ului ui i ii lor ilor iului",
  a: "ei ii i ai o",
  ea: "ii",
  e: "ei ii i ui",
  i: "ului ii ilor lor",
};
const sameName = (a, b) => {
  if (a === b) return true;
  const [k, x, y] = rests(a, b),
    pair = (p, q) => (F_CASE[p] || "").split(" ").includes(q);
  if (k < 3) return short2(k, x, y);
  /* la numele lungi, de instituții: „Națională” și „Naționale” */
  if (k >= 6 && /^(?:a|e|ele|elor)$/.test(x) && /^(?:a|e|ele|elor)$/.test(y)) return true;
  if (!x || !y) return x + y === "a" ? (x ? b : a).endsWith("e") : pair("", x + y);
  return pair(x, y) || pair(y, x);
};
/* un prenume știut, în orice caz: „Maria”, „Mariei”, „Radului”; „Râul” (apa) nu e „Raul” */
const caseOf = (r) => [
  r,
  r.replace(/(?:ului|ule?)$/, ""),
  r.replace(/(?:lui|le)$/, ""),
  r.replace(/ei$|(?<=[cg])(?:ii|ai)$/, "a"),
];
const isFirst = (w) => {
  const v = norm(w),
    r = foldR(w);
  return caseOf(r).some((x) => {
    const n = F_NAMES.get(x)?.slice(0, -1);
    return n && (v === r || v.startsWith(n));
  });
};
/* locuri și mărci care seamănă cu o vorbă de rând din atlas („Parisul”, „Google”) */
const F_PLACE = new Set(
  "Africa America Anglia Asia Australia Austria Belgia Brazilia Bulgaria Canada China Danemarca Egipt Elveția Europa Finlanda Franța Germania Grecia India Irlanda Israel Italia Japonia Mexic Moldova Norvegia Olanda Polonia Portugalia Rusia Serbia Slovacia Spania Suedia Turcia Ucraina Ungaria Muntenia Oltenia Dobrogea Ardeal Transilvania Bucovina Banat Maramureș București Cluj Iași Timișoara Constanța Craiova Brașov Galați Ploiești Oradea Brăila Arad Pitești Sibiu Bacău Suceava Tulcea Paris Londra Berlin Madrid Moscova Viena Roma Atena Tokyo Dunăre Google Facebook Youtube Instagram Tiktok Amazon Apple Samsung Microsoft Netflix Tesla Dacia"
    .split(" ")
    .map(foldR),
);
/* bucățile cu literă mare dintr-un nume („Ana-Maria” are două, „ONU-ului” una): r = fără diacritice, f = e un nume știut */
const partsOf = (c) =>
  c
    .split(/['’-]/)
    .filter((p) => /^\p{Lu}{2,}$/u.test(p) || (p.length > 2 && /^\p{Lu}/u.test(p)))
    .map((p) => ({ r: foldR(p), f: isFirst(p) || caseOf(foldR(p)).some((x) => F_PLACE.has(x)) }));
/* propozițiile rupte în bucăți cu un singur gând: ce rădăcini au și dacă neagă ceva */
const clausesOf = (t) =>
  foldR(t)
    .split(
      /[.!?…,;:–—()„“”"«»]+|(?<![a-z])(?:si|iar|dar|insa|ci|desi|fiindca|caci|pentru ca)(?![a-z])/,
    )
    .filter((c) => /[a-z0-9]/.test(c))
    .map((c) => ({ r: rootsOf(c), neg: negsOf(c) > 0 }));
const part = (r, s) => (r.size ? [...r].filter((x) => s.has(x)).length / r.size : 1);
/* marcajele puse de autor: „[de verificat]”, „[de verificat: anul]” */
const todosOf = (t) => [...String(t).matchAll(/\[de verificat[^\]]*\]/gi)];
/* Marcajele și parantezele scurte ale autorului („la Cernăuți (azi Ucraina)”) rămân și în textul nou. Dacă au fost uitate la rescriere, se pun la loc lângă cuvântul de care țineau, când el mai e acolo o singură dată */
function keepMarks(old, t) {
  const left = todosOf(t).map((m) => flatR(m[0]));
  const said = (p) => {
    const f = flatR(t),
      R = rootsOf(t),
      W = flatR(p)
        .trim()
        .split(" ")
        .filter((w) => /\d/.test(w) || rootOf(w));
    return W.length
      ? W.every((w) => f.includes(` ${w} `) || R.has(rootOf(w)))
      : f.includes(flatR(p));
  };
  for (const m of old.matchAll(/\[de verificat[^\]]*\]|\(([^()]*)\)/gi)) {
    if (m[1] == null) {
      const i = left.indexOf(flatR(m[0]));
      if (i >= 0) {
        left.splice(i, 1);
        continue;
      }
    } else if (words(m[1]).length > 4 || said(m[1])) continue;
    const w = old
      .slice(0, m.index)
      .replace(/\[[^\]]*\]|\([^()]*\)/g, " ")
      .trim()
      .split(/\s+/)
      .at(-1);
    if (!/\d/.test(w) && !rootOf(w)) continue;
    const T = [...t.matchAll(/\S+/g)],
      same = T.filter((x) => flatR(x[0]) === flatR(w)),
      at = same.length ? same : T.filter((x) => rootOf(w) && rootOf(x[0]) === rootOf(w));
    if (at.length !== 1) continue;
    /* înaintea virgulei sau a punctului, dacă nici în textul vechi nu stătea după ele */
    const end = /[.,;:!?…]\W*$/,
      e = at[0].index + (end.test(w) ? at[0][0] : at[0][0].replace(end, "")).length;
    t = `${t.slice(0, e)} ${m[0]}${t.slice(e)}`;
  }
  return t;
}
/* eticheta de la începutul unui rând: „Baterie: …”; man = ar putea fi un om, chiar dacă nu l-am recunoscut: „Glasul din pod: Eu am văzut.” */
const tagOf = (F, p) => {
  if (p > 1 && F.seg[p - 2] === F.seg[p - 1]) return null;
  const m = F.sents[p - 1].match(
    /^[*_]{0,3}(\p{Lu}[\p{L}\d.'’ -]{1,28}?)[*_]{0,3}\s*(?:\([^)]{1,60}\))?\s*:[*_]{0,3}\s+(\S)/u,
  );
  if (!m) return null;
  const k = keyR(m[1]);
  if (CONTENT_LABELS.has(k) || F_LABEL.test(m[1]) || F_STEP.test(m[1]) || F_SAYS_END.test(k))
    return null;
  const after = F.sents[p - 1].slice(m[0].length - 1);
  return {
    t: m[1],
    man:
      (F.turns.length > 0 ||
        F_ROLE.test(k) ||
        /^["„“«]?(?:Eu|Noi|Am|Mi-|M-|N-am)(?!\p{L})/u.test(after)) &&
      /[\p{Lu}„“«"]/u.test(m[2]) &&
      !F_THING.test(k) &&
      !NOTE_LABELS.has(k),
  };
};
/* cine altcineva decât gazda sau povestitorul vorbește în propozițiile a–b; null dacă nu e interviu sau nu e limpede cine e gazda */
const guestF = (F, a, b) => {
  const host = F.dialog && hostF(F);
  return (host && F.by.slice(a - 1, b || a).find((w) => w && w !== host)) || null;
};
/* O schimbare intră în text doar dacă nu aduce cifre, nume, surse sau citate noi, nu schimbă un nume, o cifră sau o unitate cu alta, nu atinge un citat, nu răstoarnă un „nu”, nu scoate sursa, rezerva sau un marcaj [de verificat], nu mută vorbele de la un om la altul și nu taie ce ține filmul.
   said = deschiderea și finalul alese: ce s-a spus acolo nu se pierde din film.
   Ce nu poate prinde codul (un fapt spus altfel) prinde verificarea făcută de Claude, după. */
function editGuard(F, M, vocab, src, said = "") {
  const texts = [
      F.title || "",
      ...F.parts.map((p) => p.h || ""),
      ...(F.turns || []).map((t) => t.name),
      ...(F.notes || []),
      ...F.sents,
    ].filter(Boolean),
    S0 = texts.join(". "),
    dia = /[ăâîșț]/i.test(S0);
  const nums = new Set(numVals(S0)),
    flat = flatR(S0),
    roots = rootsOf(S0),
    keep = keepOf(M),
    LV = vocab || lowVocab();
  /* cuvintele de rând și numele din script. La început de propoziție orice cuvânt are literă mare: e nume doar dacă nu-l știu ca vorbă de rând */
  const W0 = new Set(),
    N0 = new Set(),
    lower = (t) =>
      [...String(t).matchAll(/(?<![\p{L}\d])\p{Ll}[\p{L}]*/gu)].map((m) => foldR(m[0]));
  for (const t of texts) for (const w of lower(t)) W0.add(w);
  const like = (set, r, f) => set.has(r) || [...set].some((x) => x[0] === r[0] && f(x, r)),
    common = ({ r, f }) =>
      G3_STOP.has(r) ||
      W0.has(r) ||
      (!f &&
        (like(W0, r, sameWord) ||
          /(?:eam|[aiu]sem)$/.test(r) ||
          (!!LV &&
            LV.has(r.slice(0, 5)) &&
            !/(?:escu|eanu|banu|(?<!p)aru|toru|oiu|ovici)$/.test(r))));
  for (const t of texts) for (const x of capsOf(t)) for (const p of partsOf(x.c)) N0.add(p.r);
  /* numele dintr-un text și vorbele lui, pentru comparat vechiul cu noul */
  const lexOf = (t) => {
    const N = new Set(),
      W = new Set(lower(t));
    for (const x of capsOf(t))
      for (const p of partsOf(x.c)) ((!x.s && !x.all) || !common(p) ? N : W).add(p.r);
    return ({ r, f }) => like(N, r, sameName) || (f ? W.has(r) : like(W, r, sameWord));
  };
  /* o prescurtare ca „ONU” e în regulă dacă în script apare numele întreg */
  const all = new Set(capsOf(S0).map((x) => foldR(x.c)[0]));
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
  const short = initials(S0);
  /* o vorbă de rând ajunsă la început de propoziție */
  const okCommon = (x) => !x.all && x.s && partsOf(x.c).every(common);
  /* loose: într-un text scris din nou, un cuvânt necunoscut la început de propoziție („Ciocănești pâinea…”) e nume doar dacă seamănă a nume */
  const okName = (x, known, loose) => {
    if (x.all) return known({ r: foldR(x.c) }) || short(x.c);
    return partsOf(x.c).every(
      (p) =>
        known(p) ||
        F_GENERIC.has(p.r) ||
        (x.s && (common(p) || (!p.f && (!LV || (loose && !/(?:escu|eanu|oiu|ovici)$/.test(p.r)))))),
    );
  };
  const inScript = ({ r, f }) => like(N0, r, sameName) || (!f && like(W0, r, sameWord));
  const near = (a, b, k) => F.sents.slice(Math.max(0, a - 1 - k), Math.min(F.n, b + k)).join(" ");
  /* citatele din script și bucățile din ele care cad în propozițiile a–b; pre, post = citatul începe înainte sau se termină după */
  const Q = (F.quotes || []).map((q) => ({ ...q, f: flatR(heardF(F, q.a, q.b)) }));
  const spoken = flatR(F.sents.filter((s, i) => F.by?.[i]).join(" "));
  const oldQuotes = (a, b) => {
    const [s, z] = [F.sp[a - 1][0], F.sp[b - 1][1]];
    return Q.filter((q) => q.from <= b && q.to >= a).map((q) => ({
      k: F.raw.slice(q.a).match(/^(?:,,|''|.)/)[0],
      f: flatR(heardF(F, Math.max(q.a, s), Math.min(q.b, z))),
      pre: q.a < s,
      post: q.b > z,
    }));
  };
  const newQuotes = (t, from) => {
    const { spans, open } = quoteSpans(t, from),
      L = open ? spans.filter((x) => x[0] !== open.a).concat([[open.a, t.length]]) : spans;
    return L.map(([a, b]) => ({
      a,
      f: flatR(t.slice(a, b)),
      pre: !!from && a === 0,
      post: !!open && a === open.a,
    }));
  };
  const nW = (f) => f.trim().split(" ").length;
  const alone = (p) => p <= F.n && !/[\p{L}\p{N}]/u.test(F.bare?.[p - 1] ?? "x"),
    colon = (p) => p >= 1 && /:["”“»'’)\]*_]*$/.test(F.sents[p - 1]),
    together = (p) => p >= 1 && p < F.n && !F.parts.some((x) => x.h && x.from === p + 1);
  const cutBad = (e) => {
    for (let p = e.a; p <= e.b; p++) if (keep.has(p)) return `ar fi tăiat ${KEEP_NO}`;
    if (Q.some((q) => q.from <= e.b && q.to >= e.a && (q.from < e.a || q.to > e.b)))
      return "ar fi tăiat o bucată dintr-un citat";
    if (together(e.a - 1) && colon(e.a - 1)) return "ar fi tăiat ce anunța propoziția dinainte";
    if (together(e.b) && colon(e.b)) return "ar fi tăiat propoziția care anunță ce urmează";
    if (e.b < F.n && F.seg[e.b] === F.seg[e.b - 1] && alone(e.b + 1) && !alone(e.b))
      return "ar fi lăsat un citat fără cel care îl spune";
    for (let p = e.a; p <= e.b; p++) {
      const t = tagOf(F, p);
      if (t && e.b < F.n && F.seg[e.b] === F.seg[p - 1])
        return `ar fi tăiat eticheta „${t.t}:”, iar restul rândului ar fi rămas fără ea`;
    }
    const listed = (M?.cuts || []).some((c) => c.a <= e.a && c.b >= e.b);
    if (!listed) {
      for (const p of F.parts) {
        const n = Math.min(p.to, e.b) - Math.max(p.from, e.a) + 1;
        if (n >= 4 && n >= (p.to - p.from + 1) * 0.7) return "ar fi tăiat aproape tot capitolul";
      }
      if (F.clock && F.clock.end(e.b) - F.clock.at(e.a) > 60)
        return "ar fi tăiat peste un minut dintr-odată";
    }
    /* „după zece ani nu le mai folosiți”, „prima dată o să-ți ia vreo 40 de minute”: spus o singură dată, e un fapt, nu umplutură,
       chiar dacă harta zice că bucata se poate tăia; asta hotărăște autorul */
    const goes = (p) => p >= e.a && p <= e.b,
      rest = numVals(F.sents.filter((_, i) => !goes(i + 1)).join(". ") + ". " + said),
      lost = numVals(F.sents.filter((_, i) => goes(i + 1)).join(". ")).find(
        (v) => !rest.includes(v),
      );
    if (lost != null) return `ar fi scos din film o cifră spusă o singură dată (${numTxt(lost)})`;
    const s = F.sents[e.a - 1];
    if (e.a > 1 && (F_CAVEAT.test(s) || new RegExp(RE_THUS.source).test(foldC(s, dia))))
      return "ar fi tăiat sursa sau rezerva la ce s-a spus înainte";
    for (let p = e.a; p <= e.b; p++)
      if (F_LIMIT.test(foldR(F.sents[p - 1]))) return "ar fi tăiat o limită pe care o spui tu";
    return null;
  };
  /* cifrele, unitățile, datele */
  const numbersBad = (e, old, n, fix) => {
    const both = (t) => t.replace(/(?<!\p{L})(?:cei doi|cele două)(?!\p{L})/giu, " "),
      left = numVals(both(old)),
      oldN = left.slice(),
      newN = numVals(both(n)),
      fixN = new Set(numVals(fix)),
      plus = [];
    for (const v of newN) {
      const i = left.indexOf(v);
      if (i >= 0) left.splice(i, 1);
      else plus.push(v);
    }
    const round =
      /(?<![\p{L}])(peste|aproape|cam|vreo|circa|aproximativ|în jur de)(?![\p{L}])/iu.test(n);
    for (const v of plus) {
      if (fixN.has(v)) continue;
      if (round && oldN.some((x) => x && Math.abs(x - v) / x <= 0.07)) continue;
      if (!nums.has(v)) return `aducea o cifră care nu e în script (${numTxt(v)})`;
      if (left.length) return `punea altă cifră în loc (${numTxt(left[0])} → ${numTxt(v)})`;
      if (e.op === "schimba" && oldN.includes(v))
        return `repeta o cifră în locul alteia (${numTxt(v)})`;
    }
    for (const [name, of, any] of F_SWAP) {
      const o = of(old + ". " + fix),
        x = of(n),
        up = [...x].find((w) => !o.has(w)),
        ul = [...o].find((w) => !x.has(w));
      if (up && ul) return `schimba ${name} (${ul} → ${up})`;
      if (up && any && !of(S0).has(up)) return `aducea ceva ce nu e în script (${up})`;
      if (
        ul === "jumatate" &&
        /(?<!\p{L})(?:tot|toți|toată|toate|întreg\p{L}*)(?!\p{L})/iu.test(n) &&
        !/(?<!\p{L})(?:tot|toți|toată|toate|întreg\p{L}*)(?!\p{L})/iu.test(old)
      )
        return "schimba mărimea (jumătate → tot)";
    }
    if (e.op !== "schimba") return null;
    const qo = qtyOf(old),
      qn = qtyOf(n),
      uo = unitsOf(old + " " + fix),
      un = unitsOf(n);
    /* „trei bărci” → „o barcă”: la singular se schimbă vocalele, deci se compară consoanele */
    const bone = (w) => w[0] + w.slice(1, 5).replace(/[aeiou]/g, "");
    for (const q of qo.filter((q) => q.v > 1 && left.includes(q.v) && q.n))
      for (const m of foldR(n).matchAll(/(?<![a-z])(?:un|o|unui|unei)\s+(?:singura?\s+)?([a-z]+)/g))
        if (bone(m[1]) === bone(q.n) || (q.n === "oame" && /^om/.test(m[1])))
          return `punea altă cifră în loc (${numTxt(q.v)} → 1)`;
    /* „de la 5% la 9%” → „de la 9% la 5%” */
    const back = rangesOf(n);
    for (const [x, y] of rangesOf(old))
      if (back.some(([p, q]) => p === y && q === x) && !back.some(([p, q]) => p === x && q === y))
        return `întorcea cifrele (${numTxt(x)} și ${numTxt(y)})`;
    /* „200 de metri lungime” → „200 de metri înălțime” */
    if (qo.length) {
      const size = wordSet(/(?<![a-z])(lung|lat|inalt|adanc|gros|diametr|suprafat)[a-z]*/g),
        [was, is] = [size(old), size(n)],
        no = [...was].find((w) => !is.has(w)),
        yes = [...is].find((w) => !was.has(w));
      if (no && yes) return "schimba ce s-a măsurat (lungime, lățime, înălțime)";
    }
    for (const q of qn) {
      const same = qo.filter((x) => x.v === q.v);
      if (!same.length || fixN.has(q.v)) continue;
      /* „2 camioane și 7 soldați” → „7 camioane și 2 soldați” */
      if (
        q.n &&
        !q.u &&
        same.every((x) => x.n !== q.n) &&
        qo.some((x) => x.v !== q.v && x.n === q.n)
      )
        return `punea cifra ${numTxt(q.v)} la alt lucru`;
      const u = same.every((x) => x.u) && same[0].u;
      if (q.u && u && !same.some((x) => x.u === q.u)) return `schimba unitatea (${u} → ${q.u})`;
      if (!q.u && u && (u === "la sută" || !un.has(u)))
        return `scotea unitatea de lângă ${numTxt(q.v)} (${u})`;
      if (q.u && !u && !unitsOf(S0).has(q.u) && !qtyOf(S0).some((x) => x.u === q.u))
        return `aducea o unitate care nu e în script (${q.u})`;
      const ab = same.every((x) => x.ab) && same[0].ab;
      if (q.ab === "-" ? !same.some((x) => x.ab === "-") : ab === "-")
        return `schimba semnul de lângă ${numTxt(q.v)} (minus)`;
      if (ab && !qn.some((x) => x.v === q.v && x.ab === ab))
        return `scotea sau schimba „cam”, „peste” ori „cel mult” de lângă ${numTxt(q.v)}`;
    }
    const ul = [...uo].find((u) => !un.has(u)),
      up = [...un].find((u) => !uo.has(u)),
      time = /^(luni|ani|zile|ore|săptămâni)$/;
    if (ul && up && (oldN.length + newN.length > 0 || (time.test(ul) && time.test(up))))
      return `schimba unitatea (${ul} → ${up})`;
    return null;
  };
  const namesBad = (e, old, n, fix) => {
    const inFix = lexOf(fix),
      newC = capsOf(n),
      has = (f, x) => (x.all ? f({ r: foldR(x.c) }) : partsOf(x.c).every(f));
    for (const x of newC)
      if (!okName(x, inScript, e.loose) && !(fix && has(inFix, x)))
        return `aducea un nume care nu e în script (${x.c})`;
    if (e.op !== "schimba") return null;
    const oldC = capsOf(old).filter((x) => !okCommon(x)),
      inOld = lexOf(old),
      inNew = lexOf(n),
      i = partOf(F, e.a),
      w = whoFromF(F, e.a),
      who = w ? F.sents.slice(w - 1, F.parts[i].to).join(" ") : "",
      local = lexOf([near(e.a, e.b, 6), F.parts[i]?.h || "", who].join(". ")),
      by = lexOf(F.by?.[e.a - 1] || ""),
      lost = oldC.find((x) => !has(inNew, x));
    for (const x of newC) {
      if (has(inOld, x) || (fix && has(inFix, x)) || okCommon(x) || has(by, x)) continue;
      if (x.all && initials(old)(x.c)) continue;
      if (lost) return `punea alt nume în loc (${lost.c} → ${x.c})`;
      if (!okName(x, local)) return `aducea un nume din altă parte a filmului (${x.c})`;
    }
    return null;
  };
  /* „nu”, sursa și rezerva. Propozițiile corectate după o sursă găsită (free = restul) au voie să le schimbe */
  const meaningBad = (e, old, n, fix, free) => {
    const no = negsOf(old),
      nn = negsOf(n),
      R = rootsOf(n);
    if (nn > no + negsOf(fix)) return "punea un „nu” care nu era";
    const C = clausesOf(old).filter((c) => c.r.size);
    /* un „nu” poate pleca doar cu tot ce spunea el */
    const nf = negsOf(free.join(" "));
    if (nn < nf) {
      const gone = clausesOf(free.join(" ")).filter(
        (c) => c.neg && c.r.size && part(c.r, R) < 0.34,
      ).length;
      if (nn < nf - gone || (!nn && e.a === e.b && negsOf(old, false))) return "scotea un „nu”";
    }
    if (no && nn) {
      const D = clausesOf(n);
      for (const c of C.filter((c) => c.r.size > 1)) {
        /* „Luni, satul s-a trezit fără lac” → „Satul s-a trezit fără lac luni”: ziua doar a intrat în propoziția cu „fără” */
        const same = D.filter((d) => part(c.r, d.r) >= 0.75 && (c.neg || part(d.r, c.r) >= 0.5));
        if (same.length && same.every((d) => d.neg !== c.neg))
          return "muta un „nu” de la un lucru la altul";
      }
    }
    const says = srcOf(n, dia, true),
      maybe = F_MAYBE.test(foldC(n, dia)),
      anon = says.some((x) => !x.w && !x.k.size);
    for (const s of free) {
      const own = rootsOf(s);
      if (e.a !== e.b && part(own, R) < 0.2) continue;
      for (const m of srcOf(s, dia)) {
        const who = [...m.k];
        if (
          m.w
            ? part(m.w, R) >= 0.5 && !maybe && !anon && !who.some((r) => R.has(r) && !m.w.has(r))
            : who.length
              ? !(
                  says.length &&
                  (anon || who.some((r) => R.has(r) || says.some((x) => x.k.has(r))))
                )
              : !says.length && !maybe
        )
          return "scotea sursa sau un „poate”";
      }
      if (F_MAYBE.test(foldC(s, dia)) && !maybe && !anon) return "scotea sursa sau un „poate”";
    }
    return null;
  };
  /* o sursă nouă: „un studiu arată”, „potrivit poliției”, când scriptul nu pomenește așa ceva */
  const sourceNew = (n, fix) => {
    const f = foldC(n, dia),
      R = rootsOf(fix);
    for (const m of [...f.matchAll(RE_PROOF), ...f.matchAll(RE_FROM)]) {
      const k = m[0]
        .split(/[^a-z0-9]+/)
        .filter((w) => !RE_SAYW.test(w))
        .map(srcKey)
        .filter(Boolean);
      if (
        k.length &&
        /* o „studentă” din film nu ține loc de „un studiu” */
        !k.some((r) =>
          r === "stud" ? /studiu|studii|cercet/i.test(`${S0} ${fix}`) : roots.has(r) || R.has(r),
        )
      )
        return `aducea o sursă care nu e în script (${m[0].trim().split(/\s+/).slice(0, 3).join(" ")})`;
    }
    return null;
  };
  const quotesBad = (e, fix) => {
    const old = e.op === "schimba" ? oldQuotes(e.a, e.b) : [],
      now = newQuotes(e.t, old[0]?.pre ? old[0].k : undefined),
      f = flatR(e.t);
    for (const q of old) {
      const i = now.findIndex((x) => x.f === q.f && x.pre === q.pre && x.post === q.post);
      if (i >= 0) now.splice(i, 1);
      else if (q.pre || q.post || (nW(q.f) >= 3 && !f.includes(q.f))) return "schimba un citat";
    }
    for (const x of now) {
      if (x.post) return "lăsa un citat neînchis";
      if (nW(x.f) < 2 || Q.some((q) => q.f.includes(x.f)) || flatR(fix).includes(x.f)) continue;
      if (spoken.includes(x.f)) continue;
      /* o poreclă sau un titlu de cel mult trei vorbe poate primi ghilimele, dacă nu pare spus de cineva */
      if (nW(x.f) <= 3 && flat.includes(x.f) && !/:\s*$/.test(e.t.slice(0, x.a))) continue;
      return (
        "punea între ghilimele vorbe care nu sunt în script" +
        (flat.includes(x.f) ? " ca citat" : "")
      );
    }
    return null;
  };
  /* O deschidere sau un final scris din nou poate lua un lucru de oriunde din film, dar îl ia întreg: cu măsura lui, cu „cam”, cu
     cel care îl spune și cu „nu”-ul lui. */
  let film = null;
  const freshBad = (e) => {
    if (todosOf(e.t).length) return "lăsa în text un loc gol, de completat";
    /* „în ’65” e 1965, dacă scriptul are anul */
    const year = (m, y) => ["19", "20"].map((c) => c + y).find((v) => nums.has(+v)) || m,
      n = e.t.replace(/\s+/g, " ").replace(/[’'‘](\d\d)(?![\d\p{L}])/gu, year),
      add = { ...e, op: "adauga", t: n, loose: true },
      bad =
        numbersBad(add, "", n, "") ||
        namesBad(add, "", n, "") ||
        sourceNew(n, "") ||
        quotesBad(add, "");
    if (bad) return bad;
    film ||= F.sents.map((s, i) => {
      const b = F.bare?.[i] ?? s,
        C = clausesOf(b).filter((c) => c.r.size > 2),
        /* „Sunt brutar de 22 de ani, deci poate știu câte ceva”: rezerva ține doar de bucata ei */
        soft = foldR(b)
          .split(/[.!?…,;:–—()]+/)
          .filter((c) => F_MAYBE.test(foldC(c, dia)))
          .map(rootsOf)
          .filter((r) => r.size > 1);
      /* „O doamnă zice că banii i-a luat primarul”: zvonul e doar ce vine după „că” */
      const told = srcOf(b, dia).length > 0,
        claim = told
          ? foldC(b, dia)
              .split("@")
              .slice(1)
              .map(rootsOf)
              .filter((r) => r.size > 2)
          : [];
      return {
        q: qtyOf(s),
        c: C,
        claim,
        soft: told ? [rootsOf(b), ...soft] : soft,
        /* „Așa spuneau bătrânii.” ține de propoziția dinainte */
        after: i > 0 && F_CAVEAT.test(s) && new RegExp(RE_THUS.source).test(foldC(s, dia)),
        r: rootsOf(b),
      };
    });
    const now = qtyOf(n);
    for (const q of now) {
      const same = film.flatMap((x) => x.q).filter((x) => x.v === q.v);
      if (!same.length) continue;
      if (q.u && !same.some((x) => !x.u || x.u === q.u))
        return `schimba unitatea (${same[0].u} → ${q.u})`;
      if (same.every((x) => x.ab) && !now.some((x) => x.v === q.v && x.ab))
        return `scotea „cam”, „peste” ori „cel mult” de lângă ${numTxt(q.v)}`;
    }
    const L = splitFilm(n).map(([a, b]) => n.slice(a, b)),
      R = L.map(rootsOf),
      two = (j) => new Set([...R[j], ...(R[j + 1] || [])]);
    for (let i = 0; i < film.length; i++) {
      const sure = film[i].soft.concat(film[i + 1]?.after ? [film[i].r] : []).map((r) => [r, 0.7]);
      for (const [r, min] of sure.concat(film[i].claim.map((r) => [r, 0.6]))) {
        const j = r.size > 1 ? R.findIndex((_, k) => part(r, two(k)) >= min) : -1;
        if (j < 0) continue;
        const near = L.slice(Math.max(0, j - 1), j + 3).join(" ");
        if (!F_MAYBE.test(foldC(near, dia)) && !srcOf(near, dia, true).length)
          return "scotea sursa sau un „poate”";
      }
    }
    for (const d of clausesOf(n).filter((d) => d.r.size > 2)) {
      const all = film.flatMap((x) => x.c),
        near = (c, x, y) => part(c.r, d.r) >= x && part(d.r, c.r) >= y,
        same = all.filter((c) => near(c, 0.8, 0.75));
      /* „La PFA banii sunt ai tăi, la SRL banii firmei nu sunt”: filmul spune și una, și alta, deci hotărăște al doilea Claude */
      if (
        same.length &&
        same.every((c) => c.neg !== d.neg) &&
        !all.some((c) => c.neg === d.neg && near(c, 0.6, 0.6))
      )
        return "întorcea un „nu” pe dos";
    }
    return null;
  };
  return (e) => {
    if (e.op === "taie") return cutBad(e);
    if (e.op === "scrie") return freshBad(e);
    const add = e.op === "adauga",
      old = add ? "" : F.sents.slice(e.a - 1, e.b).join(" "),
      mine = (src || []).filter((x) => (add ? x.p === e.a : x.p >= e.a && x.p <= e.b)),
      fix = mine.map((x) => x.ss || "").join(" "),
      n = stripTodo(e.t);
    if (todosOf(e.t).length > todosOf(old).length) return "lăsa în text un loc gol, de completat";
    if (add) {
      const at = e.next || e.a <= 0 ? F.sp[Math.max(0, e.a)][0] : F.sp[e.a - 1][1];
      if (Q.some((q) => q.a < at && q.b > at)) return "punea vorbe în mijlocul unui citat";
      if (!e.next && together(e.a) && colon(e.a))
        return "se punea între o propoziție și ce anunță ea";
    }
    const bad =
      numbersBad(e, old, n, fix) ||
      namesBad(e, old, n, fix) ||
      (!add &&
        meaningBad(
          e,
          old,
          n,
          fix,
          F.sents.slice(e.a - 1, e.b).filter((s, i) => !mine.some((x) => x.p === e.a + i)),
        )) ||
      sourceNew(n, fix) ||
      quotesBad(e, fix);
    if (bad) return bad;
    /* Într-un interviu, vorbele invitatului sunt ale lui: o propoziție de-a lui se poate tăia, nu și rescrie. */
    const guest = guestF(F, add ? (e.next ? e.a + 1 : Math.max(1, e.a)) : e.a, add ? 0 : e.b),
      own = guest ? `punea vorbe noi în gura altcuiva (${guest})` : null;
    if (add) return own;
    /* o întrebare („cine ar fi putut…?”) nu înmoaie nimic */
    const firm = foldC(n.replace(/[^.!?…]*\?/g, " "), dia);
    if (!fix && F_MAYBE.test(firm) && !F_MAYBE.test(foldC(old, dia)) && !srcOf(old, dia).length)
      return "punea un „poate” care nu era";
    /* un marcaj pleacă doar când o sursă cu link spune ce lipsea, iar textul nou folosește cifra sau numele din ea */
    if (todosOf(e.t).length < todosOf(old).length) {
      const inFix = lexOf(fix),
        N = new Set(numVals(fix)),
        sure = new Set(
          capsOf(`${n}. ${fix}`)
            .filter((x) => !x.s)
            .flatMap((x) => partsOf(x.c).map((p) => p.r)),
        );
      if (
        !mine.some((x) => urlKey(x.url)) ||
        !(
          numVals(n).some((v) => N.has(v)) ||
          capsOf(n).some((x) => partsOf(x.c).some((p) => (p.f || sure.has(p.r)) && inFix(p)))
        )
      )
        return "scotea un marcaj [de verificat]";
    }
    for (let p = e.a; p <= e.b; p++) {
      if (p > e.a) {
        if ((F.turns || []).some((t) => t.from === p) || F.by?.[p - 1] !== F.by?.[p - 2])
          return "amesteca vorbele a doi oameni";
        if (F.parts.some((x) => x.h && x.from === p)) return "trecea peste un titlu de capitol";
      }
      const t = tagOf(F, p);
      if (t?.man && !(part(rootsOf(t.t), rootsOf(e.t)) > 0)) return `scotea „${t.t}:”`;
    }
    for (let p = e.a; p < e.b; p++)
      if (F.pause[p - 1] && !/…|\.\.\./.test(e.t)) return "scotea o pauză pusă de autor („…”)";
    for (let p = e.a; p <= e.b; p++)
      if (keep.has(p)) {
        const o = F.sents[p - 1],
          k = overlapF(o, e.t),
          q = /\?/.test(o) && /\?/.test(e.t);
        if (e.a === e.b ? !(k >= 0.34 || q) : !(k >= 0.4 || (q && k >= 0.2)))
          return `ar fi scos ${KEEP_NO}`;
      }
    return own;
  };
}
const lo = (c) => (c.from === 1 ? 0 : c.from);
function readEdits(text, F, c, guard) {
  const got = [],
    no = [];
  const used = new Set(),
    plus = new Set();
  let any = false;
  /* „[Mihai] …” sau „Mihai: …” la începutul textului spune cine ar trebui să vorbească; numele nu intră în text */
  const names = new Map((F.turns || []).map((t) => [keyR(t.name), t.name]));
  const label = (s) => {
    const m = s.match(
      /^[*_]{0,3}(?:\[([^\]]{1,40})\]\s*:?|([^:.!?„“”"[\]*_]{1,40}?)\s*:)[*_]{0,3}\s*(?=\S)/,
    );
    if (!m) return null;
    const n = (m[1] || m[2]).trim(),
      k = keyR(n);
    const known = names.get(k) || (k === NARATOR ? NARATOR : null);
    if (known) return { n: known, len: m[0].length };
    /* un om de care scriptul nu știe; „[CADRU: …]”, „[de verificat]” și „Pe scurt: …” rămân text */
    return names.size && (F_ROLE.test(k) || isFirst(k.split(" ")[0])) && !F_STAGE.test(k)
      ? { n, len: m[0].length }
      : null;
  };
  const clean = (t) => {
    let s = latinF(t).replace(/\s+/g, " ").trim(),
      by = null;
    for (let l = label(s); l && (!by || keyR(l.n) === keyR(by)); l = label(s)) {
      by = l.n;
      s = s.slice(l.len).trim();
    }
    /* un alt nume mai încolo în text: vorbele a doi oameni */
    const two =
      names.size > 0 &&
      [...s.matchAll(/[.!?…]["”“»]?\s+(?=\p{Lu})|\s(?=\[)/gu)].some((m) =>
        label(s.slice(m.index + m[0].length)),
      );
    return { t: s, by, two };
  };
  const speaker = (p) => F.by?.[p - 1] || NARATOR;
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
    const { t, by, two } = clean(typeof x.text === "string" ? x.text : "");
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
      /* „[Mihai] …” pus după răspunsul lui Ion: intră la începutul replicii lui Mihai, dacă ea urmează */
      if (by && by !== speaker(Math.max(1, e.a)) && e.a < F.n && F.who[e.a] === by) e.next = true;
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
    if (e.op === "schimba") {
      const was = F.sents.slice(e.a - 1, e.b).join(" ");
      e.t = keepMarks(was, e.t);
      if (flatR(e.t) === flatR(was)) continue;
      /* când citatul continuă în propoziția următoare, ghilimelele puse la capăt l-ar rupe; la fel cele puse la început, când el vine de dinainte */
      if (F.quotes?.some((q) => q.from <= e.b && q.to > e.b))
        e.t = e.t.replace(/\s*(?:["”“»]|'')\s*$/, "");
      if (F.quotes?.some((q) => q.from < e.a && q.to >= e.a))
        e.t = e.t.replace(/^\s*(?:["„“«]|,,|'')\s*/, "");
    }
    const here = speaker(Math.max(1, e.a));
    const bad =
      e.op !== "taie" && by && by !== here && !e.next
        ? `era scrisă pentru „${by}”, dar acolo vorbește ${here === NARATOR ? here : `„${here}”`}`
        : e.op !== "taie" && two
          ? "amesteca vorbele a doi oameni"
          : guard(e);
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
    /* un text nou poate avea mai multe paragrafe: fiecare e însemnat separat */
    W = (t) => (o.mark ? U0 + t.replace(/\n\n/g, `${U1}\n\n${U0}`) + U1 : t);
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
      if (F.hid[i] === 1 && /[[{(]/.test(R[i])) {
        let j = i;
        while (j < b && F.hid[j] === 1) j++;
        l.push(R.slice(i, j).trim());
        i = j;
      }
    return l;
  };
  for (const e of E) {
    if (e.op === "adauga") {
      if (e.a <= 0 || (e.next && e.a < F.n)) put(F.sp[Math.max(0, e.a)][0], W(e.t) + " ");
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
  /* numele, titlul sau semnul de listă pleacă doar când nu mai rămâne nimic sub el, nici măcar ceva adăugat */
  const added = new Set(
    E.filter((e) => e.op === "adauga").map((e) => (e.next ? e.a + 1 : Math.max(1, e.a))),
  );
  const gone1 = (p) => out0.has(p) && !added.has(p);
  const allOut = (a, b) => {
    if (b < a) return false;
    for (let p = a; p <= b; p++) if (!gone1(p)) return false;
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
        if (!gone1(p)) all = false;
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
/* toate schimbările din textul nou: deschiderea și finalul alese, apoi restul, fără ce ar cădea peste ele */
const editsOf = (doc) => {
  if (fx(doc).stale) return [];
  const R = doc.analysis?.rewrite?.edits,
    E = (Array.isArray(R) ? R : []).filter(isObj),
    P = openPartsF(doc.analysis);
  return P.length
    ? openEditsF(doc)
        .concat(E.filter((e) => !P.some((p) => inOpenF(fx(doc), p, e))))
        .sort((x, y) => x.a - y.a || !!x.last - !!y.last)
    : E;
};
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
/* „Nota: ce scria în caiet” și „Toma: cine era?” ar fi luate, la următoarea analiză, drept notă de imagine sau replică */
const safeHead = (t) =>
  t.replace(/^([^:]{1,30}):\s*/, (m, l) => {
    const k = keyR(l);
    return NOTE_LABELS.has(k) || VOICE_LABELS.has(k) || F_ROLE.test(k) || isFirst(k.split(" ")[0])
      ? `${l} – `
      : m;
  });
/* de copiat: textul întreg. Unde autorul n-avea titluri de capitol, le pune laboratorul, scrise cu majuscule */
const filmPlain = (doc) => {
  const F = fx(doc),
    names = F.auto
      ? F.parts.map((p, i) =>
          safeHead(chName(doc, i))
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
          (e.op === "taie" ||
            (e.open && !usesFactF(e.t, x)) ||
            editSrc(doc, e).some((s) => s.ss === x.ss && s.url === x.url)),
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
/* Propozițiile din restul filmului care vorbesc despre ce aduce textul nou: fără ele, al doilea Claude s-ar îndoi de un lucru spus cu zece rânduri mai sus. Contează întâi cuvintele rare din film. */
const elsewhereF = (F, e) => {
  if (!e.t) return [];
  const a = e.op === "adauga" ? e.a + 1 : e.a,
    b = e.op === "adauga" ? e.a : e.b,
    near = (k) => k >= a - 2 && k <= b + 2,
    R = F.sents.map(rootsOf),
    seen = new Set(R.flatMap((r, i) => (near(i + 1) ? [...r] : []))),
    now = [...rootsOf(e.t.replace(/\[de verificat[^\]]*\]/gi, " "))].filter((k) => !seen.has(k)),
    rare = new Map(now.map((k) => [k, R.filter((r) => r.has(k)).length]));
  return R.map((r, i) => ({
    k: i + 1,
    s: near(i + 1) ? 0 : now.reduce((s, w) => s + (r.has(w) ? 1 / rare.get(w) : 0), 0),
  }))
    .filter((x) => x.s >= 0.2)
    .sort((x, y) => y.s - x.s || x.k - y.k)
    .slice(0, 3)
    .map((x) => x.k)
    .sort((x, y) => x - y);
};
/* propozițiile din care e făcut un text scris din nou: cele spuse de cel care l-a scris, cele cu aceleași cifre și nume și cele care
   îi seamănă cel mai mult */
const madeOfF = (F, t, from) => {
  const n = t.replace(/\s+/g, " "),
    own = splitFilm(n).map(([a, b]) => rootsOf(n.slice(a, b))),
    R = F.sents.map(rootsOf),
    first = (f) => F.sents.flatMap((s, i) => (f(s) ? [i + 1] : [])).slice(0, 2),
    sure = [
      ...numVals(n).flatMap((v) => first((s) => numVals(s).includes(v))),
      ...capsOf(n)
        .filter((x) => !x.s)
        .flatMap((x) => first((s) => s.includes(x.c))),
    ];
  const near = own.flatMap((r) =>
    r.size
      ? R.map((x, i) => ({ p: i + 1, k: part(r, x) }))
          .filter((x) => x.k >= 0.4)
          .sort((x, y) => y.k - x.k || x.p - y.p)
          .slice(0, 2)
          .map((x) => x.p)
      : [],
  );
  return [...new Set([...(Array.isArray(from) ? from : []), ...sure, ...near])]
    .filter((p) => p >= 1 && p <= F.n)
    .slice(0, 30)
    .sort((x, y) => x - y);
};
const checkPromptF = (ctx, L) => {
  const F = ctx.F,
    q = (a, b) => {
      const o = [];
      for (let k = Math.max(1, a); k <= Math.min(F.n, b); k++)
        o.push(whoTag(F, k, k === Math.max(1, a)) + F.sents[k - 1]);
      return o.join(" ");
    };
  /* cine spune textul nou */
  const by = (e) => F.by[(e.next ? e.a + 1 : Math.max(1, e.a)) - 1] || NARATOR;
  return `Ești redactor de fapte la un film lung de YouTube. FILMUL: ${filmLine(ctx)}. Un editor a propus schimbările de mai jos. NU judeci stilul și nu propui altele. Pentru fiecare spui un singur lucru: dacă se schimbă un FAPT: cine, ce, cât, când, unde, de ce, cine o spune, sau dacă sună mai sigur decât înainte; la o tăietură, dacă rămâne în film o afirmație fără sursa, rezerva sau limita ei („nu toate”) ori dacă pleacă o nereușită și restul pare mai bun decât a fost, ori un pas sau un avertisment de care omul are nevoie și care nu se mai aude în altă parte; la o adăugire sau la o schimbare din mijloc, dacă spune ceva ce nu reiese din film ori îi cere publicului să facă ceva ce autorul nu-i cere.
Vorbele pe care textul filmului le pune între ghilimele, de orice fel, sunt citate: rămân cuvânt cu cuvânt, întregi și spuse de același om; dacă lipsește un cuvânt, e altul sau sunt puse la altcineva, scrii "altfel".${F.turns.length ? ` Numele din paranteze pătrate e cel care vorbește, până la următorul nume: dacă vorbele sau faptele unuia ajung la altul, scrii "altfel".` : ""}${
    L.some((e) => e.open)
      ? `
La [deschidere nouă] și la [final nou], textul e scris din nou din scene aflate în alte părți ale filmului, puse la DIN FILM. Nu contează ce lipsește din vechi, nici că o scenă e mutată în față sau spusă la prezent. Un citat poate fi luat și pe jumătate, dacă ce rămâne e cuvânt cu cuvânt și înseamnă același lucru. Întrebările, îndemnurile și gândurile despre cel care se uită nu sunt fapte. Scrii "altfel" doar dacă textul spune ceva ce nu e nici la DIN FILM, nici la VECHI, dacă pune vorbele altcuiva, altă zi sau altă cifră, ori dacă un lucru nedovedit în film devine sigur.${
          L.some((e) => e.from0)
            ? ` Dacă scrie că ține și locul scenei de la început, contează și ce lipsește: dacă pleacă o cifră, o condiție sau o explicație de care atârnă restul filmului, scrii "nesigur" și care anume.`
            : ""
        }`
      : ""
  }${
    L.some((e) => e.after)
      ? `
La [reia scena din deschidere], omul a auzit deja, la începutul filmului, ce e la S-A AUZIT DEJA; de aceea textul nou nu mai spune o dată tot ce era la VECHI, iar asta e bine. Un amănunt mărunt care se pierde („de anul trecut”, „mergea bine”) nu contează. Scrii "altfel" doar dacă NOU spune ceva fals. Dacă la VECHI era o cifră, o condiție, un pas sau o limită care nu e nici la S-A AUZIT DEJA, nici la NOU, scrii "nesigur" și care anume.${
          L.some((e) => e.join)
            ? ` La [leagă filmul de deschidere] s-au pus doar câteva cuvinte în fața propoziției autorului: scrii "altfel" doar dacă ele greșesc vremea, locul sau omul.`
            : ""
        }`
      : ""
  }
${L.map((e, i) => {
  const b = e.op === "adauga" ? e.a : e.b,
    a = e.op === "adauga" ? e.a + 1 : e.a,
    /* din două propoziții nu se vede cine e „ea” */
    who = e.op === "schimba" ? whoFromF(F, e.a) : 0;
  if (e.after)
    return `${i + 1}. [${e.join ? "leagă filmul de deschidere" : "reia scena din deschidere"}] S-A AUZIT DEJA: ${cut(e.after.main.t.replace(/\s+/g, " "), 900)} | VECHI: ${cut(q(e.a, e.b), 900)} | NOU: ${e.t} | DUPĂ: ${cut(q(e.b + 1, e.b + 2), 260)}`;
  if (e.open)
    return `${i + 1}. [${e.a === 1 ? "deschidere nouă" : "final nou"}]${e.from0 ? ` Ține și locul scenei de la început (propozițiile ${e.from0}–${e.b}).` : ""} VECHI: ${cut(q(e.a, e.b), 900)} | DIN FILM: ${madeOfF(
      F,
      e.t,
      e.from,
    )
      .filter((p) => p < e.a || p > e.b)
      .map((p, i, L) => {
        /* ziua sau anul stau uneori doar în titlul capitolului („JOI”), deci și el e din film */
        const h = (k) => F.parts.find((x) => x.h != null && k >= x.from && k <= x.to)?.name;
        return `${h(p) && (!i || h(p) !== h(L[i - 1])) ? `[capitolul „${h(p)}”] ` : ""}${p}. ${cut(q(p, p), 200)}`;
      })
      .join(" ")} | NOU: ${e.t.replace(/\s+/g, " ")}`;
  return `${i + 1}. [${e.op === "adauga" ? "adaugă" : e.op === "taie" ? "taie" : "schimbă"}] ${[
    `ÎNAINTE: ${(who ? q(who, a - 1).slice(-1200) : cut(q(a - 2, a - 1), 260)) || "(începutul filmului)"}`,
    e.op === "adauga" ? "" : `VECHI: ${cut(q(e.a, e.b), 900)}`,
    e.t ? `NOU${F.turns.length ? ` (spune ${by(e)})` : ""}: ${e.t}` : "",
    `DUPĂ: ${cut(q(b + 1, b + 2), 260) || "(sfârșitul filmului)"}`,
    elsewhereF(F, e)
      .map((k, j) => `${j ? "" : "ALTUNDEVA ÎN FILM: "}${cut(q(k, k), 160)}`)
      .join(" … "),
  ]
    .filter(Boolean)
    .join(" | ")}`;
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
/* Întoarce schimbările bune; cele care schimbă un fapt pleacă la „respinse”, cele nesigure rămân însemnate („q”). O tăietură nesigură pleacă și ea: propoziția scoasă nu se mai vede, deci omul n-ar avea ce verifica. Ce n-a primit răspuns rămâne neverificat (fără „k”), iar „err” spune de ce. */
async function verifyEdits(ctx, edits, no) {
  const L = edits.filter((e) => !e.k),
    src = factBad(ctx.A);
  let err = "";
  const out = new Set();
  for (let i = 0; i < L.length; i += 60) {
    if (ctx.rl) {
      err = limF(ctx);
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
        if (e.own) e.own.no = w || "schimba un fapt";
        else no = no.concat([noOf(e, "schimba faptele" + (w ? ": " + w : ""))]);
        continue;
      }
      if (g === 1 && e.op === "taie" && !e.own) {
        out.add(e);
        no = no.concat([noOf(e, "poate scotea ceva de care e nevoie" + (w ? ": " + w : ""))]);
        continue;
      }
      for (const x of [e, e.own].filter(Boolean)) {
        x.k = 1;
        if (g === 1) x.q = w || "nu e limpede dacă faptul rămâne la fel";
      }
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
  const C = restF(doc),
    again = !!only || !!add;
  const old = isObj(A.rewrite) && Array.isArray(A.rewrite.edits) ? A.rewrite : null;
  /* deschiderea și finalul sunt alese deja: ce era schimbat acolo înainte nu mai are loc */
  const parts = openPartsF(A);
  let edits = old ? old.edits.filter((e) => isObj(e) && !parts.some((p) => inOpenF(F, p, e))) : [],
    no = again && Array.isArray(old?.refused) ? old.refused.slice() : [];
  /* schimbările venite din analiza dinainte („o”) țin locul doar până vin cele noi */
  if (old && !gotF(A, "rewrite")) edits = edits.map((e) => ({ ...e, o: 1 }));
  const stay = again ? edits.filter((e) => !e.o) : [];
  const src = factBad(A),
    guard = editGuard(
      F,
      A.map,
      null,
      src,
      parts
        .filter((p) => !p.main.same)
        .map((p) => p.main.t)
        .join(". "),
    ),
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
        no.push(noOf(e, `ar fi tăiat ${KEEP_NO}`));
      }
  for (const i of todo) {
    const c = C[i],
      inC = (e) => e.a >= lo(c) && e.a <= c.to,
      mine = edits.filter((e) => inC(e) && stay.includes(e));
    const take = (text) => {
      const g = readEdits(text, F, c, guard);
      /* în locul unei bucăți care se lungește venise un text respins: bucata tot se taie, altfel ar rămâne întreagă în film */
      for (const x of g.no.filter((x) => x.op === "schimba"))
        for (const k of A.map?.cuts || []) {
          const e = { op: "taie", a: Math.max(x.a, k.a), b: Math.min(x.b, k.b), w: k.w };
          if (e.b - e.a >= 2 && !g.got.some((y) => clash(y, e)) && !guard(e)) g.got.push(e);
        }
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
      last = last || limF(ctx);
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
  const open = openChecksF(A, F);
  if (!good && !edits.length && !(again && !todo.length && old)) {
    A.rewrite = null;
    ctx.st("rewrite", "err", "textul nou n-a venit: " + last);
    updF(ctx, "rewrite");
    return;
  }

  /* și schimbările făcute după o sursă trec pe la al doilea Claude, la fel deschiderea și finalul alese */
  const v = await verifyEdits(ctx, edits.concat(open), no);
  edits = v.edits.filter((e) => !e.open);
  no = v.no;
  settleOpenF(A, F);
  put();
  const R = A.rewrite;
  const o = { title: doc.title, keyword: doc.keyword },
    B = checkFilm(doc.raw, o),
    { T, out } = dropSpoilers(doc, o, B, stay);
  R.refused = no
    .concat(out)
    .filter((x, i, L) => i === L.findIndex((y) => y.a === x.a && y.t === x.t && y.r === x.r))
    .slice(0, 30);
  R.unck = editsOf(doc).filter((e) => !e.k).length;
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
      ? `${editCount(editsOf(doc))}${R.refused.length ? `; ${R.refused.length === 1 ? "o propunere respinsă" : `${R.refused.length} ${de(R.refused.length)}propuneri respinse`} de laborator` : ""}${R.unck ? `; ${R.unck === editsOf(doc).length ? "schimbările n-au fost verificate" : R.unck === 1 ? "una n-a fost verificată" : `${R.unck} n-au fost verificate`}${R.unckWhy ? ` (${R.unckWhy})` : ""}, le poți relua` : ""}${R.failed.length ? `; ${R.failed.length === 1 ? "o bucată n-a venit întreagă" : R.failed.length + " bucăți n-au venit întregi"}${last ? " (" + last + ")" : ""}${kept}, o poți relua` : ""}`
      : `textul nou n-a venit: ${last}${kept}`,
  );
  updF(ctx, "rewrite", "advice", "open");
}

/* titlul și coperta */
function packPromptF(ctx) {
  const { A, F, doc } = ctx,
    M = isObj(A.map) ? A.map : null,
    O = openPartsF(A).find((p) => p.a === 1 && !p.main.same),
    from = O ? O.b + 1 : 1;
  return `Faci titlul și coperta unui film lung de YouTube. Omul care derulează seara vede zece filme deodată și se uită la fiecare cât ai clipi. Apasă pe cel la care i se face dor să știe ce s-a întâmplat. FILMUL: ${filmLine(ctx)}.${doc.keyword ? ` Cuvântul căutat: „${doc.keyword}”.` : ""}
${ctx.cover ? `Ai ${ctx.cover.blobs.length === 2 ? "2 imagini: coperta autorului, mare, și aceeași copertă la 168×94 pixeli, cât se vede pe telefon" : "o imagine: coperta autorului"}.` : "Autorul n-a dat încă o copertă."}
${M ? `ÎNTREBAREA MARE: ${M.q?.t || "nu are"}\nRĂSPUNSUL (nu apare nici în titlu, nici pe copertă): ${M.a?.t || "nu vine întreg"}\nCAPITOLELE: ${M.ch.map((c, i) => `${chName(doc, i)} (propozițiile ${F.parts[i]?.from}–${F.parts[i]?.to})${c?.about ? ": " + c.about : ""}${c?.ob ? `; se vede: ${c.ob}` : ""}`).join(" | ")}\n` : ""}${O ? `PRIMELE SECUNDE, cum se vor auzi: „${O.main.t.replace(/\s+/g, " ")}” Titlul și coperta promit exact asta.\n` : ""}ÎNCEPUTUL FILMULUI (propozițiile numerotate):
${filmBlock(F, from, Math.min(F.n, from + 39))}
${M && M.a?.p ? `UNDE VINE RĂSPUNSUL (tot cu numerele propozițiilor):\n${filmBlock(F, Math.max(1, M.a.p - 3), Math.min(F.n, M.a.p + 3))}\n` : ""}
CUM LOVESC TITLUL ȘI COPERTA, ÎMPREUNĂ
- Dintr-o privire, un străin pricepe despre ce e și ce e în neregulă acolo. Dacă trebuie să se gândească, a trecut mai departe: limpede bate misterios.
- Exemplele îți arată forma, nu sunt de copiat. Titlul are vorbe de toate zilele și un lucru anume în el, nu o părere despre film. Lasă deschisă o singură întrebare: de ce, cine sau cum s-a ajuns aici. Dacă povestește toată scena, omul nu mai are de ce să apese.
- Arată că e pe pielea cuiva: „după un an”, „a treia oară”, „la 4 dimineața”, dacă scrie în film. Un singur amănunt din ăsta; al doilea îl încurcă.
- Cel mult 70 de caractere; cel mai bine sub 55, cu ce contează la început: pe telefon restul se taie. Fără „tot ce trebuie să știi”, „părerea mea sinceră”, „o poveste incredibilă”, fără „?!” și fără majuscule peste tot.
- Coperta e dovada, din aceeași scenă cu titlul ei: lucrul adevărat din film, unul singur, de aproape, cu urma, cifra sau golul care spune că s-a întâmplat. Se înțelege și la mărimea unui timbru.
- Scrisul de pe copertă, 1–4 cuvinte, e o propoziție mică în care se răstoarnă ceva („Ușa era deschisă”), nu o etichetă și nu un număr singur: vinovatul la care nu se gândea, ce nu se potrivește sau o vorbă din film. Se înțelege fără să fi văzut filmul și nu repetă titlul.
- Subiectul se desparte de fundal prin lumină și contrast; scrisul are umbră sub el; colțul din dreapta jos rămâne liber (acolo stă durata).
${arsenalPrompt(["poza", "text"], ["opreste"])}
${laziPrompt(["film"], ["youtube"], ["cand-scrii"], 4)}${euPrompt(F.sents.join(" "), ["film", "coperta"], 5)}LINIILE ROȘII: YouTube cere titluri exacte („be accurate”), iar un titlu mai mare decât filmul aduce clickuri și pierde oamenii. Promiți doar ce dă filmul. Nu inventezi fapte. Nu pui pe copertă oameni reali într-o scenă care n-a existat; alegi obiectul. Nu scrii în răspuns avertismente despre asta.

Propune 3 titluri și 3 coperte, câte una pentru fiecare titlu. Sunt pentru trei oameni diferiți, ca la un test de pe YouTube să se vadă care prinde:
1. pentru cel care caută chiar asta și n-are chef de mistere: vorbele pe care le-ar scrie în căutare, apoi, pe nume, ce găsește înăuntru sau după ce hotărăște („Leasing sau credit: pe care îl alegi, după cât conduci”, „Cum vopsești singur o ușă, pas cu pas”). Fără sperietură și fără ghicitoare; pe copertă, chiar lucrul lui, gata făcut, sau unealta, așa cum le știe.
2. pentru cel care crede că știe deja: ce crede toată lumea sau lucrul pentru care vine el (banii, timpul, sănătatea, liniștea), întors de un fapt din film, într-o frază sau în două scurte („Casă ieftină la țară: sună bine, până plouă”, „Vopseaua se cojește după o lună? Aici greșesc cei mai mulți”).
3. pentru cel care nu caută nimic: pățania cea mai tare sau cea mai caraghioasă, ca o cifră adevărată lângă un lucru de toate zilele („14 umbrele uitate, toate pe același scaun”) sau ce a făcut cineva și lucrul la care nu se aștepta nimeni. Cine a pățit-o și o povestește chiar el în film, autorul sau invitatul, vorbește cu „am” și „mi-a”; altfel, „un domn”, „o femeie”.
Citește-le cu voce tare: dacă sună strâmb sau a traducere, le spui mai simplu.
La fiecare titlu, p = numărul propoziției unde filmul dă ce promite titlul (la o întrebare, unde vine răspunsul, nu unde e pusă); null dacă n-o vezi mai sus. „lovitura” = numele din arsenal pe care se sprijină. „de_ce” = ce i se întâmplă omului când îl vede, ca povestit unui prieten, cel mult 20 de cuvinte. Română simplă.
Răspunde DOAR cu JSON: {"titluri":[{"t":"...","fel":"de căutat","p":12,"lovitura":"...","de_ce":"..."}],"coperti":[{"cu":1,"text":"0-4 cuvinte sau gol","imagine":"ce se vede, un singur lucru mare","cum":"culorile, lumina și cum se desparte subiectul de fundal, cel mult 20 de cuvinte","lovitura":"...","de_ce":"unde se duce ochiul întâi și ce vrea omul să afle"}],"titlul_tau":{"ok":true,"de_ce":"..."},"coperta_ta":${ctx.cover ? '{"ok":true,"scrie":"ce scrie pe ea","telefon":"ce se mai înțelege la 168×94 și dacă subiectul se desparte de fundal","de_ce":"..."}' : "null"},"descriere":"primele două rânduri ale descrierii de pe YouTube, cel mult 200 de caractere: încep cu ce e mai ciudat, nu cu „în acest film”"}`;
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
    const arr = (v) => (Array.isArray(v) ? v : []).filter(isObj),
      hitOf = (x) => {
        const [hit] = hitsOf([x.lovitura]);
        return hit ? { hit } : {};
      };
    const titles = arr(r.titluri)
      .filter((x) => typeof x.t === "string" && x.t.trim())
      .slice(0, 3)
      .map((x) => {
        const t = cut(latinF(x.t), 160),
          k = titleCheck(t),
          p = fnum(x.p);
        return {
          t,
          kind: cut(x.fel || "", 40),
          ...hitOf(x),
          p: p >= 1 && p <= F.n ? Math.round(p) : null,
          w: cut(x.de_ce || "", 220),
          ok: k.ok,
          d: k.detail,
        };
      });
    const covers = arr(r.coperti)
      .slice(0, 3)
      .map((x) => {
        const t =
          txtOf(x.text) && !/^fără text$/i.test(x.text.trim()) ? cut(latinF(x.text), 60) : "";
        return {
          t,
          ok: words(t).length <= 4,
          img: cut(txtOf(x.imagine) || "", 260),
          how: cut(txtOf(x.cum) || "", 200),
          w: cut(txtOf(x.de_ce) || "", 220),
          ...hitOf(x),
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
      if (ctx.rl) break;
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
const RUN_F = ["map", "judge", "psych", "facts", "advice", "open", "rewrite", "pack", "panel"];
/* Când sunt cadre, harta le descrie, iar regulile citite au nevoie de descriere ca să judece începutul: atunci merg pe rând. */
async function readFilm(ctx, map = true, judge = true) {
  const m = map ? stepMapF(ctx) : null;
  if (ctx.pack) await m;
  await Promise.all([m, judge ? stepJudgeF(ctx) : null]);
}
async function runFilm(ctx) {
  const keep = () => (ctx.keep ? ctx.keep() : null);
  stepRulesF(ctx);
  await keep();
  await readFilm(ctx);
  await keep();
  await Promise.all([stepPsych(ctx), stepFactsF(ctx)]);
  await keep();
  await stepAdviceF(ctx);
  await keep();
  await stepOpenF(ctx);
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
/* copia salvată la jumătate: pașii nefăcuți sau neterminați rămân de reluat; more = ce a venit deja dintr-un pas neterminat */
const halfFilm = (doc, more) => {
  const d = JSON.parse(JSON.stringify(doc));
  Object.assign(d.analysis, JSON.parse(JSON.stringify(more || {})), { partial: true });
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
  /* o analiză făcută cu altă împărțire a textului nu se poate continua, doar reface */
  if (fx(doc).stale) return [];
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
  const late = {
    facts: factsCut(A),
    open: noFisaF(A),
    rewrite: editsOf(doc).some((e) => !checkedE(e)),
  };
  for (const k of ["facts", "advice", "open", "rewrite", "pack"])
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
      if (isObj(A.open)) A.open.refused = [];
      if (A.panel) A.panel.personas = [];
    },
  ];
  for (const f of steps) {
    if (size() < 240000) return true;
    f();
  }
  return size() < 250000;
}
