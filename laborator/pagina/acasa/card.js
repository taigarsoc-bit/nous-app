/* ---------- fișa: același răspuns scurt pentru orice a trecut prin filtre ---------- */
/* O fișă are mereu aceleași părți: ce oprește publicarea, ce nu e bine, ce merge, varianta nouă, cât de sigur e și ce mai
   poți întreba. Se face din documentul salvat de fiecare filtru sau dintr-unul scris de altă sesiune a omului (treceri).
   Tot ce e în ea e text; HTML devine abia la capăt, trecut prin esc(). */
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
const H_SHAPE = {
  ...Object.fromEntries(
    "slug id format name title kind day what head raw proof base s1"
      .split(" ")
      .map((k) => [k, "t"]),
  ),
  price: { now: "t", old: "t", min30: "t", ship: "t", end: "t" },
  confirm: {},
  script: ["t"],
  analysis: {
    atISO: "t",
    state: {},
    rules: [{ id: "t", name: "t", detail: "t", ev: "t", why: "t" }],
    advice: [{ on: "t", what: "t", why: "t", evidence: "t", original: "t", rewrite: "t" }],
    laws: [{ id: "t", how: "t" }],
    psych: { items: [{ id: "t", cum: "t" }] },
    claims: { items: [{ ce: "t", risc: "t" }] },
    facts: { items: [{ ce: "t", cum: "t", ss: "t", src: "t", url: "t", v: "t" }] },
    rewrite: {
      main: H_PIECE,
      alts: [H_PIECE],
      gone: ["t"],
      before: { pass: "n", total: "n" },
      image: { change: ["t"] },
      items: [{ s: "t" }],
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
const hWhy = (t) => {
  t = String(t ?? "").trim();
  return t ? `Contează fiindcă ${lowFirst(t)}` : "";
};
/* de unde vine: o lege din atlas (are id) sau o regulă din filtre; f = felul dovezii, pentru „Cât de sigur e” */
const H_FEL = { ține: "studii", mic: "slab", contestat: "slab", mort: "slab" };
const hLawRef = (e) => ({ id: e.id, t: e.title, w: hStWord(e.st), f: H_FEL[e.st] || "slab" });
const hEvRef = (ev, name = "") => {
  const w = hEvWord(ev);
  return {
    t: name,
    w,
    f: /lege|platforma/.test(w) ? "lege" : /studii/.test(w) ? "studii" : "practica",
  };
};
const hRuleRef = (m, ev) => hEvRef(ev || m.ev, m.name);
/* Regula din tabel, spusă cum se potrivește felului de material: unele au alt nume și altă reparație la un mesaj decât la o
   reclamă. Legea consumatorului lucrează doar când se vinde ceva. */
const hAdMeta = (id, kind) => {
  const m = hOwn(R_META, id);
  return m && { ...m, ...(m.fel?.[kind] || {}) };
};
const hAdRef = (doc, r) => {
  const ev = adLaw(r, doc.kind).ev;
  return hRuleRef(
    hAdMeta(r.id, doc.kind),
    doc.kind === "altceva" && ev === "lege" ? "lege, dacă vinzi ceva" : ev,
  );
};
/* Eticheta scrisă de Claude la clipuri și filme numește legea cu vorbe. O cred doar dacă legea există: statutul vine din
   atlas, nu din răspunsul lui. */
let H_TITLES = null;
function hLawIn(text) {
  const t = ` ${simplu(text)} `;
  if (!H_TITLES || H_TITLES.n !== ATLAS.length)
    H_TITLES = {
      n: ATLAS.length,
      L: ATLAS.map((e) => ({ e, t: ` ${simplu(e.title)} ` })).sort(
        (a, b) => b.t.length - a.t.length,
      ),
    };
  return H_TITLES.L.find((x) => x.t.length > 6 && t.includes(x.t))?.e || null;
}
function hSaidRef(evidence) {
  const e = /studiu|psiholog|lege/.test(foldA(evidence)) ? hLawIn(evidence) : null,
    t = foldA(evidence);
  if (e) return hLawRef(e);
  if (/contrazis|surs/.test(t))
    return { t: "", w: "o sursă de pe internet spune altceva", f: "studii" };
  if (/nu se leaga/.test(t)) return { t: "", w: "socoteala din cifrele tale", f: "studii" };
  if (/platform|youtube|tiktok|instagram|facebook/.test(t))
    return { t: "", w: "o cere platforma", f: "lege" };
  if (/\bsemn\b/.test(t)) return { t: "", w: "un semn din cifrele tale, nu o dovadă", f: "slab" };
  if (/studiu|psiholog/.test(t))
    return { t: "", w: "din psihologie, după Claude; legea nu e în Nous", f: "practica" };
  return hEvRef("practică");
}
/* un rând din „Aici nu e bine”: ce, de ce, după ce lege, cum e acum și cum o faci; p = propoziția despre care e vorba */
const hLine = (t, n) => cut(String(t ?? "").replace(/[.\s]+$/, ""), n);
const hItem = (x) => ({
  p: fnum(x.p),
  ce: hLine(x.ce, 150),
  de_ce: cut(x.de_ce, 240),
  lege: x.lege || null,
  acum: cut(x.acum, 170),
  cum: x.cum && simplu(x.cum) !== simplu(x.ce) ? cut(x.cum, 340) : "",
});

/* ---------- reclame, produse, poze, pagini ---------- */
/* ce spune regula numărată din text; de pe fișă, la formular se ajunge prin „Vezi tot” */
const hAdSays = (r) =>
  hUp(adDot(r.detail))
    .replace("în formular", "la „Vezi tot”")
    .replace(/”: (\p{Lu}.*)$/su, (_, t) => `”: ${lowFirst(t)}`);
const hAdStops = (doc) => adStops(doc).filter((r) => hOwn(R_META, r.id));
function hStopsAd(doc) {
  const fixes = adFixes(doc);
  return hAdStops(doc).map((r) => {
    const fix = fixes.get(r.id);
    return hItem({
      ce: hAdMeta(r.id, doc.kind).bad,
      de_ce: hAdSays(r),
      lege: hAdRef(doc, r),
      cum: fix?.rewrite || adFix(r, doc.kind) || fix?.what,
      p: fix?.sentence,
    });
  });
}
/* Ce ar opri publicarea dacă nu e adevărat, iar asta o știe doar omul: prețul tăiat, termenul, stocul, recenziile. Un număr
   pus la capăt („6 lucruri le știi doar tu”) ar ascunde tocmai ce aduce amenzi. */
function hAsksAd(doc) {
  const seen = new Set();
  return adRulesOf(doc)
    .filter(
      (r) => r.stop && !r.ok && hOwn(R_CONFIRM, r.asks) && !seen.has(r.asks) && seen.add(r.asks),
    )
    .map((r) => ({
      k: r.asks,
      /* „Oferta ține până duminică”: confirmă în formular că… */
      scris: /:\s*confirmă/.test(r.detail || "") ? hUp(r.detail.split(/:\s*confirmă/)[0]) : "",
    }));
}
/* ce a confirmat deja rămâne scris, cu bifa pusă: o apăsare greșită se poate lua înapoi, iar verdictul se vede pe ce stă */
const hSworn = (doc) =>
  adRulesOf(doc)
    .filter((r) => r.ok && !r.na && doc.confirm?.[hOwn(R_NEED, r.id)] === true)
    .map((r) => ({ k: R_NEED[r.id], da: true, scris: "" }));
function hBadAd(doc) {
  const A = hA(doc),
    rules = adRulesOf(doc),
    stops = hAdStops(doc).map((r) => r.id),
    ok = new Set(rules.filter((r) => r.ok).map((r) => r.id)),
    said = new Set(adFixes(doc).values()),
    owed = adUnproven(doc).slice(0, 8),
    done = new Set(stops),
    out = [];
  for (const a of hObjs(A.advice)) {
    const on = String(a.on || ""),
      m = hAdMeta(on, doc.kind);
    if (said.has(a) || ok.has(on) || done.has(on)) continue;
    let from = hEvRef(a.evidence),
      ce = a.what;
    if (m) {
      ce = m.bad;
      from = hAdRef(doc, rules.find((r) => r.id === on) || { id: on });
    } else if (/^p\d+$/.test(on)) {
      /* promisiunile sunt numerotate cum erau la analiză; dacă omul a bifat că are dovada, nu mai e nimic de reparat */
      const c = owed[+on.slice(1) - 1];
      if (!c) continue;
      ce = `${hAdMeta("r27", doc.kind).bad}: „${cut(c.ce, 90)}”`;
      from = hAdRef(doc, { id: "r27" });
    } else if (on.startsWith("lege:") && atlasById.has(on.slice(5)))
      from = hLawRef(atlasById.get(on.slice(5)));
    if (on) done.add(on);
    out.push(
      hItem({
        ce,
        de_ce: hWhy(a.why || m?.why),
        lege: from,
        acum: a.original,
        cum: a.rewrite || a.what,
        p: a.sentence,
      }),
    );
  }
  const heavy = (r) => ["lege", "studii", "practica"].indexOf(hAdRef(doc, r).f);
  for (const r of adFailed(A)
    .filter((r) => hOwn(R_META, r.id) && !done.has(r.id))
    .sort((a, b) => heavy(a) - heavy(b)))
    out.push(
      hItem({
        ce: hAdMeta(r.id, doc.kind).bad,
        de_ce: hAdSays(r),
        lege: hAdRef(doc, r),
        cum: hAdMeta(r.id, doc.kind).fix,
      }),
    );
  return out;
}
function hNewAd(doc) {
  const R = hA(doc).rewrite;
  if (!isObj(R)) return null;
  if (R.photo) {
    const pasi = (R.image?.change || []).map((x) => cut(x, 220)).slice(0, 5);
    return pasi.length ? { pasi, t: "", schimbat: [], atentie: [] } : null;
  }
  const x = [R.main, ...hObjs(R.alts)].find((p) => isObj(p) && !p.no);
  if (!x) return null;
  const t = [x.head, x.body, x.act].filter(Boolean).join("\n\n"),
    todo = adOpen(x),
    plus = hObjs(x.plus)
      .map((y) => y.t)
      .filter(Boolean)
      .slice(0, 3),
    left = hObjs(x.score?.left)
      .filter((r) => r.stop)
      .map((r) => hAdMeta(r.id, doc.kind)?.bad.toLowerCase())
      .filter(Boolean);
  return {
    t,
    copie: t,
    schimbat: (Array.isArray(R.gone) ? R.gone : [])
      .filter((g) => typeof g === "string")
      .slice(0, 3)
      .map((g) => `Am scos ${cut(g, 160)}`)
      .concat(
        x.score?.total && x.score.pass != null && R.before?.total && R.before.pass != null
          ? [
              `Trece ${x.score.pass} din ${x.score.total} reguli care se pot număra; textul tău, ${R.before.pass} din ${R.before.total}`,
            ]
          : [],
      ),
    atentie: [
      left.length ? `Nici pe asta n-o folosi încă: ${left.join("; ")}.` : "",
      todo ? `Are ${todo} înainte s-o folosești.` : "",
      plus.length
        ? `N-ai scris nicăieri: ${plus.map((t) => `„${t}”`).join(", ")}. Dacă nu e adevărat, scoate.`
        : "",
      R_PAGES.includes(doc.kind) ? "E doar o bucată din pagină; restul rămâne cum era." : "",
    ].filter(Boolean),
  };
}

/* ---------- clipuri și filme ---------- */
const hMeta = (doc, r) => hOwn(isFilm(doc) ? Y_META : G_META, r.id);
const hFailed = (doc) => hObjs(hA(doc).rules).filter((r) => !r.ok && !r.na);
/* o analiză mai veche poate avea reguli care nu mai sunt în tabel: atunci vorbește documentul */
const hRuleItem = (doc, r) => {
  const m = hMeta(doc, r) || { name: r.name || "o regulă", ev: r.ev || "practică", why: r.why };
  return hItem({
    ce: m.bad || `Nu trece regula „${cut(m.name, 110)}”`,
    de_ce: [hUp(adDot(r.detail)), hWhy(m.why)].find(Boolean),
    lege: hRuleRef(m),
    cum: m.fix,
  });
};
const hStopsTalk = (doc) =>
  hFailed(doc)
    .filter((r) => hMeta(doc, r)?.stop)
    .map((r) => hRuleItem(doc, r));
function hBadTalk(doc) {
  const A = hA(doc),
    /* o greșeală de fapt trece înaintea oricărui sfat */
    facts = isFilm(doc)
      ? factBad(A).map((x) =>
          hItem({
            ce: "Un fapt pare greșit",
            de_ce: `Sursa găsită spune: ${adDot(x.ss)}`,
            lege: {
              t: x.src || "",
              w: "o sursă de pe internet spune altceva",
              f: "studii",
              url: x.url,
            },
            acum: x.ce,
            cum: x.cum || "Deschide linkul și hotărăște tu.",
            p: x.p,
          }),
        )
      : [],
    tips = hObjs(A.advice)
      .filter((a) => typeof a.what === "string" && a.what.trim())
      .filter((a) => !facts.length || !/contrazis/.test(foldA(a.evidence)))
      .map((a) =>
        hItem({
          ce: a.what,
          de_ce: hWhy(a.why),
          lege: hSaidRef(a.evidence),
          acum: a.original,
          cum: a.rewrite,
          p: a.sentence,
        }),
      ),
    wrong = Array.isArray(A.advice)
      ? []
      : psyBad(A).map((o) =>
          hItem({
            ce: "O lege folosită într-un fel de evitat",
            de_ce: hUp(o.x.cum),
            lege: hLawRef(o.e),
            cum: o.e.refuse,
            p: o.x.p,
          }),
        ),
    heavy = (r) => ["lege", "studii", "practica"].indexOf(hRuleRef(hMeta(doc, r) || r).f),
    /* o regulă picată din cauza unor vorbe de care se ocupă deja un sfat („salut”) nu se mai spune o dată */
    said = tips.map((x) => radacini([x.ce, x.de_ce, x.acum].join(" "))),
    again = (x) =>
      [...x.de_ce.matchAll(/„([^”]+)”/g)]
        .map((m) => radacini(m[1]))
        .some((q) => q.length && said.some((s) => q.every((w) => s.some((y) => potrivesc(w, y))))),
    rest = hFailed(doc)
      .filter((r) => !hMeta(doc, r)?.stop)
      .sort((a, b) => heavy(a) - heavy(b))
      .map((r) => hRuleItem(doc, r))
      .filter((x) => !again(x));
  return [...facts, ...tips, ...wrong, ...rest];
}
function hNewClip(doc) {
  const R = hA(doc).rewrite,
    L = hObjs(R?.items).filter((x) => typeof x.s === "string");
  if (!L.length) return null;
  const more = L.filter((x) => x.schimbat).flatMap((x) => clipBrought(doc, x.s));
  return {
    t: L.map((x) => x.s).join(" "),
    copie: L.map((x) => x.s).join("\n"),
    schimbat: (Array.isArray(R.changes) ? R.changes : [])
      .filter((x) => typeof x === "string")
      .slice(0, 3),
    atentie: more.length ? [`Verifică: aduce ${[...new Set(more)].slice(0, 3).join("; ")}.`] : [],
  };
}
function hNewFilm(doc) {
  /* o schimbare fără locul ei nu se poate pune în text */
  const E = editsOf(doc);
  if (!E.length || E.some((e) => e.a == null)) return null;
  const t = filmPlain(doc),
    start = /^(?:\S+\s+){0,79}\S+/.exec(t)?.[0] || "",
    long = t.length > start.length + 60,
    warn = copyWarn(doc, t);
  return {
    /* un film întreg nu încape într-o fișă: aici doar începutul, iar butonul copiază tot */
    t: long ? `${start} …` : t,
    copie: t,
    tot: long,
    schimbat: [
      hUp(editCount(E)),
      ...E.filter((e) => e.w)
        .slice(0, 2)
        .map((e) => hUp(e.w)),
    ],
    atentie: warn ? [warn] : [],
  };
}

/* ---------- ce merge ---------- */
const H_DOM = ["strategie", "individ", "masa", "creier", "protocol"];
/* prima frază din „cum se folosește cinstit”; la un clip sau un film, prima care nu vorbește despre magazine */
const H_SELL = /\b(?:reclam|vinz|vand|vanz|magazin|produs|pret|cumpar|comand|cos)/;
const hFirst = (t, talk) => {
  const s = String(t || "")
    .split(/(?<=[.!?])\s+/)
    .filter((x) => !talk || !H_SELL.test(simplu(x)));
  return s[0] && s[0].length < 40 && s[1] ? `${s[0]} ${s[1]}` : s[0] || "";
};
/* vorbe prea obișnuite ca să arate că două texte sunt despre același lucru */
const H_PLAIN =
  "om omul oamen lum spun pun arat dat fac scri fel lucru deja asta aici unul singur text"
    .split(" ")
    .map(radacina);
const hStems = (t) => radacini(t).filter((w) => !H_PLAIN.includes(w));
/* Una care lucrează deja, ca s-o păstreze, și una care ar mai merge, cu felul în care se face. Doar legi cu dovadă.
   shown = ce spune fișa că e de reparat: o propoziție care trebuie schimbată nu se laudă, iar un lucru spus nu se repetă. */
function hGood(doc, shown) {
  const A = hA(doc),
    talk = !isAd(doc),
    used = new Set(shown.map((x) => x.lege?.id).filter(Boolean)),
    /* promisiunile fără dovadă stau și ele sub semnul întrebării */
    risky = isAd(doc) ? adUnproven(doc).filter((c) => c.risc === "mare") : [],
    bad = new Set([...shown, ...risky].map((x) => fnum(x.p)).filter((p) => p != null)),
    /* cifrele și vorbele încă neconfirmate: „199 lei” */
    open = isAd(doc)
      ? hAsksAd(doc).flatMap((x) => x.scris.match(/„[^”]+”|\d[\d.,]*\d/g) || [])
      : [],
    said = shown.map((x) => hStems([x.ce, x.cum, x.acum, x.lege?.t].join(" "))),
    praised = (o) =>
      !bad.has(fnum(o.x.p)) && !open.some((w) => o.x.cum.includes(w.replace(/[„”]/g, ""))),
    fresh = (o) => {
      const w = hStems(o.x.cum);
      return !said.some((s) => comune(w, s).length >= Math.min(2, w.length || 1));
    },
    order = (o) => stRank(o.e) * 10 + H_DOM.indexOf(o.e.domain) + (o.x.p ? 0 : 0.5),
    L = hObjs(A.psych?.items)
      .map((x) => ({ x, e: atlasById.get(x.id) }))
      .filter((o) => o.e && o.x.ok !== false && stRank(o.e) <= 1 && !used.has(o.e.id) && o.x.cum)
      .sort((a, b) => order(a) - order(b)),
    /* „Cum se folosește cinstit” e scris pentru orice: îl spun doar dacă vorbește despre același lucru */
    tip = (e, cum) => {
      const t = hFirst(e.design, talk);
      return comune(hStems(t), hStems(cum)).length ? ` ${t}` : "";
    },
    row = (e, text, more) => {
      const [one, ...rest] = hUp(text).split(/(?<=[.!?])\s+/);
      return {
        ce: cut(one, 200),
        lege: hLawRef(e),
        cum: cut([...rest, more].join(" "), 280),
      };
    },
    da = L.filter((o) => o.x.v === "da" && praised(o)).map((o) =>
      row(o.e, o.x.cum, `Păstrează partea asta.${tip(o.e, o.x.cum)}`),
    ),
    nu = L.filter((o) => o.x.v === "nu" && fresh(o)).map((o) => ({
      ...row(o.e, o.x.cum, "Acum lipsește."),
      lipsa: true,
    }));
  /* analizele de dinainte de atlasul întreg aveau doar câteva legi, numite pe propoziții */
  if (!L.length)
    for (const x of hObjs(A.laws)) {
      const e = atlasById.get(x.id);
      if (e && x.honest !== false && stRank(e) <= 1 && !used.has(e.id) && x.how)
        da.push(row(e, x.how, `Păstrează partea asta.${tip(e, x.how)}`));
    }
  const two = [...da.slice(0, 1), ...nu.slice(0, 1), ...da.slice(1), ...nu.slice(1)].slice(0, 2);
  if (two.length) return two;
  /* fără psihologie, măcar regulile trecute care au un studiu sau o platformă în spate */
  return hObjs(A.rules)
    .filter((r) => r.ok && !r.na && !r.un)
    .map((r) => (isAd(doc) ? hAdMeta(r.id, doc.kind) : hMeta(doc, r)))
    .filter((m) => m && /^studiu|platform/.test(foldA(m.ev)))
    .slice(0, 2)
    .map((m) => ({ ce: m.name, lege: hEvRef(m.ev), cum: "Păstrează așa." }));
}

/* ---------- cât de sigur e și ce mai poți întreba ---------- */
const H_ASKED = {
  pret: "prețul tăiat",
  termen: "termenul ofertei",
  stoc: "stocul",
  recenzii: "recenziile",
  dovezi: "dovezile",
  oameni: "acordul pentru oameni, muzică și poze",
  pagina: "pagina la care duce",
  eticheta: "eticheta de reclamă",
};
const hCount = (n, one, many) => (n === 1 ? one : `${n} ${de(n)}${many}`);
const hJoin = (L) => (L.length < 2 ? L.join("") : `${L.slice(0, -1).join(", ")} și ${L.at(-1)}`);
function hSureLine(doc, c, half) {
  const f = (k) => [...c.opreste, ...c.nu].filter((x) => x.lege?.f === k).length,
    from = [
      [f("lege"), "din lege sau de la platforme"],
      [f("studii"), "din studii"],
      [f("slab"), "din legi cu efect mic sau contestate"],
      [f("practica"), "din practică, nemăsurată de nimeni"],
    ].filter((x) => x[0]),
    say = from.length
      ? `Ce e de reparat vine ${from.length === 1 ? from[0][1] : hJoin(from.map(([n, t]) => `${t} (${n})`))}.`
      : half
        ? ""
        : "N-am găsit nimic de reparat în ce s-a putut verifica.",
    rules = isAd(doc) ? adRulesOf(doc) : [],
    un = rules.filter((r) => r.un).length,
    /* ce mai e de bifat, în afară de ce scrie deja la „Confirmă întâi” */
    asks = [
      ...new Set(
        rules
          .filter((r) => !r.ok && !(c.confirma || []).some((x) => x.k === r.asks))
          .map((r) => hOwn(H_ASKED, r.asks))
          .filter(Boolean),
      ),
    ];
  return [
    say,
    half ? "Analiza nu e întreagă, deci pot lipsi lucruri." : "",
    un
      ? `${hUp(hCount(un, "o regulă n-a", "reguli n-au"))} putut fi ${un === 1 ? "verificată" : "verificate"}.`
      : "",
    asks.length ? `Mai ai de bifat, la „Vezi tot”: ${hJoin(asks)}.` : "",
    doc.kind === "altceva" && isAd(doc)
      ? "Ce vor face oamenii nu poate spune nimeni."
      : isAd(doc)
        ? "Cât vinzi nu poate spune nimeni."
        : "Câte vizualizări iei nu poate spune nimeni.",
  ]
    .filter(Boolean)
    .join(" ");
}
function hChips(c, fel) {
  const law = [...c.nu, ...c.merge].map((x) => x.lege).find((l) => l?.id),
    video = ["clip", "film", "reclama-video"].includes(fel),
    page = /^pagina/.test(fel);
  return [
    c.opreste.length
      ? `Cum scriu altfel ce mă oprește s${fel === "altceva" ? "ă-l folosesc" : "-o public"}?`
      : c.nu.length
        ? "De ce contează primul lucru de reparat?"
        : "Ce aș mai putea încerca?",
    fel === "poza-produs"
      ? "Cum fac poza cu telefonul?"
      : fel === "film"
        ? "Ce tai întâi, ca să fie mai scurt?"
        : c.varianta?.t
          ? "Fă varianta mai scurtă"
          : "Scrie-mi tu o variantă",
    law
      ? `Cât de sigură e legea „${law.t}”?`
      : video
        ? "Dă-mi încă trei începuturi"
        : page
          ? "Ce pun pe primul ecran?"
          : fel === "altceva"
            ? "Cum o scriu pentru cineva grăbit?"
            : "Dă-mi încă trei titluri",
  ];
}

/* ---------- fișa ---------- */
/* mai e ceva de făcut la analiza asta? */
const hHalf = (doc) =>
  !!hA(doc).partial ||
  !Array.isArray(hA(doc).rules) ||
  (isAd(doc) ? failedR(doc) : isFilm(doc) ? failedF(doc) : failedParts(doc)).some(
    (k) => k !== "calib",
  );
const H_WORD = {
  stop: "nu o publica așa",
  repara: "de reparat",
  confirma: "de confirmat",
  bine: "bine",
  jumatate: "neterminat",
};
/* Cuvântul din listă, fără restul fișei. La un film, întrebarea întreagă împarte din nou tot textul, prea mult pentru fiecare
   rând din listă; un pas picat se vede și din starea lui. */
function hWord(raw) {
  const doc = hTidy(raw),
    A = hA(doc);
  if ((isAd(doc) ? hAdStops(doc) : hStopsTalk(doc)).length) return "stop";
  if ((isAd(doc) ? hBadAd(doc) : hBadTalk(doc)).length) return "repara";
  if (isAd(doc) && hAsksAd(doc).length) return "confirma";
  const half =
    isFilm(doc) && Array.isArray(A.rules) && !A.partial
      ? Object.values(A.state || {}).some((x) => x?.s === "err")
      : hHalf(doc);
  return half ? "jumatate" : "bine";
}
function hCard(raw) {
  const doc = hTidy(raw),
    ad = isAd(doc),
    fel = ad ? doc.kind : isFilm(doc) ? "film" : "clip",
    half = hHalf(doc),
    c = {
      ref: `${hCol(doc)}/${hSlug(doc)}`,
      nume: String(doc.title || doc.name || hSlug(doc) || "Fără nume"),
      fel,
      felul: hLabel(fel),
      data: String(hA(doc).atISO || doc.day || ""),
      opreste: ad ? hStopsAd(doc) : hStopsTalk(doc),
      confirma: ad ? hAsksAd(doc).concat(hSworn(doc)) : [],
      nu: (ad ? hBadAd(doc) : hBadTalk(doc)).slice(0, 3),
      half,
      tot: true,
    };
  c.merge = hGood(doc, [...c.opreste, ...c.nu]);
  c.varianta = ad ? hNewAd(doc) : isFilm(doc) ? hNewFilm(doc) : hNewClip(doc);
  c.sigur = hSureLine(doc, c, half);
  c.intrebari = hChips(c, fel);
  c.stare = c.opreste.length
    ? "stop"
    : c.nu.length
      ? "repara"
      : c.confirma.some((x) => !x.da)
        ? "confirma"
        : half
          ? "jumatate"
          : "bine";
  return c;
}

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
/* un document scris de altcineva: fiecare câmp e verificat și scurtat; null dacă nu se poate citi */
function hPass(d) {
  if (!isObj(d) || typeof d.id !== "string") return null;
  const list = (v, n) =>
      hObjs(v)
        .slice(0, n)
        .map((x) => ({
          ce: hStr(x.ce, 160),
          de_ce: hStr(x.de_ce, 260),
          lege: hAnyLaw(x.lege),
          acum: hStr(x.acum, 170),
          cum: hStr(x.cum, 400),
        }))
        .filter((x) => x.ce || x.cum),
    fel = hStr(d.fel, 40),
    nume = hStr(d.nume, 90),
    when = typeof d.data === "string" && !isNaN(Date.parse(d.data)) ? d.data.slice(0, 30) : "",
    said = isObj(d.varianta) ? d.varianta.text : d.varianta,
    v = typeof said === "string" ? said.replace(/\r\n?/g, "\n").trim().slice(0, 4000) : "";
  const c = {
    ref: `treceri/${d.id}`,
    nume: nume || (hHas(fel) ? hUp(hLabel(fel)) : fel) || "Fără nume",
    fel: hHas(fel) ? fel : "",
    felul: hHas(fel) ? hLabel(fel) : fel,
    data: when,
    de_unde: hStr(d.de_unde, 80),
    opreste: list(d.opreste, 5),
    nu: list(d.nu, 3),
    merge: list(d.merge, 2),
    varianta: v ? { t: v, copie: v, schimbat: [], atentie: [] } : null,
    sigur: hStr(d.sigur, 400),
    half: false,
    tot: false,
  };
  if (!nume && !c.opreste.length && !c.nu.length && !c.merge.length && !v) return null;
  c.stare = c.opreste.length ? "stop" : c.nu.length ? "repara" : "bine";
  c.intrebari = hChips(c, c.fel);
  return c;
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
/* pe buton, un titlu lung de lege se taie la un cuvânt întreg; întrebarea pleacă întreagă */
const hBrief = (q) =>
  q.replace(/(„[^”]{0,34}[^”\s,.])[\s,.][^”]*”/, (t, a) => (t.length > 44 ? `${a}…”` : t));
/* punctul de la capăt, dacă nu e deja unul acolo */
const hDot = (t) => (/[.!?…:][”"]?$/.test(t) ? t : `${t}.`);
const hHead = (t) => `<b>${esc(hDot(t))}</b>`;
const hRow = (x) =>
  `<li>${hHead(x.ce || "De schimbat")}${x.de_ce ? ` ${esc(hDot(x.de_ce))}` : ""}${hFrom(x.lege)}${x.acum ? `<p class="now">Acum: „${esc(x.acum.replace(/^[„"]|[”"]$/g, ""))}”</p>` : ""}${x.cum ? `<p class="fix"><b>Fă așa:</b> ${hGaps(hDot(x.cum))}</p>` : ""}</li>`;
const hGoodRow = (x) =>
  `<li>${hHead(x.ce || "Merge")}${hFrom(x.lege)}${x.cum ? `<p class="fix">${esc(hDot(x.cum))}</p>` : ""}</li>`;
function hNewHtml(v, ref) {
  if (!v) return "";
  if (v.pasi)
    return `<section><h3 class="k new">Cum refaci poza</h3><ol>${v.pasi.map((x) => `<li>${esc(x)}</li>`).join("")}</ol></section>`;
  return `<section><h3 class="k new">Varianta îmbunătățită</h3><div class="newtext">${hGaps(v.t)}</div>${v.atentie.map((x) => `<p class="warn">${esc(x)}</p>`).join("")}<div class="row"><button type="button" data-h-copy="${esc(ref)}">${v.tot ? "Copiază tot textul" : "Copiază"}</button><span class="small" data-copy-msg role="status"></span></div>${v.schimbat.length ? `<p class="small">Ce s-a schimbat: ${esc(v.schimbat.map(hDot).join(" "))}</p>` : ""}</section>`;
}
/* bifa e cea de la „Vezi tot”; cine doar se uită vede întrebarea */
function hConfirmHtml(c, slug) {
  if (!c.confirma?.length) return "";
  const row = (x) => {
    const tick = adTickHtml({ slug, kind: c.fel }, x.k, false);
    return `${x.scris ? `<p class="small">${/^„/.test(x.scris) ? "Ai scris " : ""}${esc(x.scris)}.</p>` : ""}${
      tick
        ? x.da
          ? tick.replace("<input ", "<input checked ")
          : tick
        : `<p>${esc(rConfirm(x.k, c.fel))}${x.da ? "." : "?"}</p>`
    }`;
  };
  return c.confirma.some((x) => !x.da)
    ? `<section class="asks"><h3 class="k ask">Confirmă întâi</h3><p>Doar tu știi dacă e adevărat. Bifează ce e; ce nu e, scoate din text.</p>${c.confirma.map(row).join("")}</section>`
    : `<section class="asks sworn"><h3 class="k">Ai confirmat tu</h3>${c.confirma.map(row).join("")}</section>`;
}
function hCardHtml(c, { chips = true } = {}) {
  const more = c.opreste.length - 4,
    ref = esc(c.ref),
    slug = c.ref.split("/")[1];
  return `<div class="fisa" data-stare="${esc(c.stare)}">
${c.opreste.length ? `<section class="stopbox"><h3 class="k stop">${c.fel === "altceva" ? "Nu-l folosi așa" : "Nu o publica așa"}</h3><ul>${c.opreste.slice(0, 4).map(hRow).join("")}</ul>${more > 0 ? `<p class="small">Încă ${more} la „Vezi tot”.</p>` : ""}</section>` : ""}
${hConfirmHtml(c, slug)}
${c.nu.length ? `<section><h3 class="k bad">Aici nu e bine</h3><ol>${c.nu.map(hRow).join("")}</ol></section>` : ""}
${!c.opreste.length && !c.nu.length && !(c.confirma || []).some((x) => !x.da) ? `<section><h3 class="k good">${c.half ? "Nimic de reparat până aici" : "Nimic de reparat"}</h3></section>` : ""}
${c.merge.length ? `<section><h3 class="k good">${c.merge.every((x) => x.lipsa) ? "Ar mai merge" : "Asta merge"}</h3><ul>${c.merge.map(hGoodRow).join("")}</ul></section>` : ""}
${hNewHtml(c.varianta, c.ref)}
${c.sigur ? `<p class="sure"><b>Cât de sigur e:</b> ${esc(c.sigur)}</p>` : ""}
${chips ? `<div class="chips" role="group" aria-label="Întreabă-mă"><span class="small">Întreabă-mă:</span>${c.intrebari.map((q) => `<button type="button" data-h-ask="${esc(q)}" data-h-ref="${ref}">${esc(hBrief(q))}</button>`).join("")}</div>` : ""}
${c.tot ? `<div class="row"><button type="button" class="ghost" data-open="${esc(slug)}">Vezi tot</button></div>` : c.de_unde ? `<p class="small">A trecut prin filtre în altă parte: ${esc(c.de_unde)}.</p>` : ""}
</div>`;
}
/* fișa, ca text: pentru întrebările de după și pentru cine alege legile */
function hCardText(c) {
  const from = (l) => (l?.t || l?.w ? ` (${[l.t, l.w].filter(Boolean).join(": ")})` : ""),
    row = (x) =>
      `- ${x.ce}. ${x.de_ce || ""}${from(x.lege)}${x.acum ? ` Acum: „${x.acum}”.` : ""}${x.cum ? ` Fă așa: ${x.cum}` : ""}`;
  return [
    `„${c.nume}”, ${c.felul || "material"}.`,
    c.opreste.length ? `NU O PUBLICA AȘA:\n${c.opreste.map(row).join("\n")}` : "",
    ...[
      ["DE CONFIRMAT DE OM, ÎNCĂ NU SE ȘTIE", false, "?"],
      ["A CONFIRMAT OMUL", true, "."],
    ].map(([title, da, end]) => {
      const L = (c.confirma || []).filter((x) => !!x.da === da);
      return L.length
        ? `${title}:\n${L.map((x) => `- ${x.scris ? `${x.scris}. ` : ""}${rConfirm(x.k, c.fel)}${end}`).join("\n")}`
        : "";
    }),
    c.nu.length ? `NU E BINE:\n${c.nu.map(row).join("\n")}` : "",
    c.merge.length ? `MERGE SAU AR MAI MERGE:\n${c.merge.map(row).join("\n")}` : "",
    c.varianta?.t ? `VARIANTA ÎMBUNĂTĂȚITĂ:\n${c.varianta.t}` : "",
    c.varianta?.pasi ? `CUM REFACI POZA:\n${c.varianta.pasi.map((x) => `- ${x}`).join("\n")}` : "",
    c.sigur ? `CÂT DE SIGUR: ${c.sigur}` : "",
  ]
    .filter(Boolean)
    .join("\n");
}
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
    : isFilm(doc)
      ? String(doc.raw || "")
      : (Array.isArray(doc.script) ? doc.script : []).join("\n");
