/* ---------- reclame, produse, poze, pagini și orice altceva: pașii ---------- */
/* versiunea regulilor: crește când se adaugă reguli, ca o analiză salvată dinainte să spună că nu le-a avut */
const RV = "ad-3";
const STEPS_R = [
  ["rules", "Regulile numărate din text"],
  ["look", "Ce se vede și regulile citite de Claude"],
  ["psych", "Psihologia, lege cu lege"],
  ["claims", "Ce promiți și ce trebuie dovedit"],
  ["advice", "Ce repari întâi"],
  ["rewrite", "Varianta nouă"],
  ["panel", "100 de cumpărători simulați"],
  ["save", "Salvarea"],
];
const STEP_NAME_R = Object.fromEntries(STEPS_R);
/* la „altceva” nu cumpără nimeni nimic, deci nici pașii nu vorbesc de cumpărători și de promisiuni */
const R_STEPS_ANY = {
  claims: "Ce spui ca sigur și ce trebuie dovedit",
  panel: "100 de oameni simulați",
};
const rStep = (k, kind) => (isAny(kind) && R_STEPS_ANY[k]) || STEP_NAME_R[k];
const rSteps = (kind) => STEPS_R.map(([k]) => [k, rStep(k, kind)]);
const rPeople = (kind) => (isAny(kind) ? "oameni" : "cumpărători");
const RUN_R = ["look", "psych", "claims", "advice", "rewrite", "panel"];
const R_GROUP = 25;
const R_PICS = 4;
const isPhoto = (doc) => doc.kind === "poza-produs";
/* Câte cereri face o analiză. Nota din formular ia cifra de aici, iar un test o compară cu cererile făcute de-adevăratelea.
   Întâi citirea, legile, promisiunile și sfaturile. Varianta nouă cere șase: variantele, de două ori deodată, alegerea pe
   nevăzute, varianta finală, a doua citire și fișa. La Google sunt setul, rândurile care lipsesc după numărătoare, a doua citire,
   fișa și ce stă pe lângă reclamă: acolo Google alege singur ce arată, deci nu alege nimeni orb. Poza unui produs nu are text de rescris, nici cumpărători simulați. */
const adCalls = (kind) =>
  1 +
  PSY_PARTS +
  1 +
  1 +
  (kind === "poza-produs" ? 1 : (isSearch(kind) ? 5 : 6) + PERS.length / R_GROUP);

/* ---------- materialul, cum îl citesc regulile ---------- */
const adText = (doc) => String(doc.raw || doc.analysis?.look?.read || "");
const adInput = (doc) => ({
  kind: doc.kind,
  what: doc.what,
  head: doc.head,
  text: adText(doc),
  price: doc.price,
  confirm: doc.confirm,
  proof: doc.proof,
  platforms: doc.platforms,
  pics: doc.pics,
  ...(isSearch(doc.kind) ? { search: doc.search, page: doc.page } : {}),
  ...(isAny(doc.kind) ? { then: doc.then } : {}),
  /* reclama din care vine omul pe pagină e scrisă tot de autor: ce spune ea nu e nou */
  ...(R_PAGES.includes(doc.kind) && doc.from ? { from: doc.from } : {}),
});
const adTexts = (doc) => {
  const T = doc.analysis?.look?.texts;
  return Array.isArray(T) ? T.filter(isObj) : undefined;
};
/* Ce scrie pe poze lângă varianta nouă. Textul propus ține locul vorbelor de pe o singură poză; la mai multe nu se știe care, deci
   rămân toate. */
const adOnPhotos = (doc) => {
  const now = txtOf(doc.analysis?.rewrite?.image?.text),
    T = (adTexts(doc) || []).filter((x) => txtOf(x.t));
  return [
    ...(now ? [now] : []),
    ...(now && new Set(T.map((x) => x.i ?? 1)).size < 2 ? [] : T.map((x) => x.t)),
  ].join("\n");
};
/* tot ce a spus autorul, inclusiv pe imagine: după asta se judecă ce e nou într-o variantă */
const adSource = (doc) => ({
  ...adInput(doc),
  text: [adText(doc), ...(adTexts(doc) || []).map((x) => x.t)].join("\n"),
});

/* ---------- regulile ---------- */
/* de ce n-a fost verificată o regulă */
function adUnread(id, doc) {
  const L = isObj(doc.analysis?.look) ? doc.analysis.look : null;
  if (!S.sample && !L) return "o verifică Claude, în varianta din claude.ai";
  if (R_META[id].img) {
    if (!doc.pics) return "n-ai pus nicio imagine";
    if (L && !L.pics) return `Claude nu s-a putut uita la imagine${L.noImg ? `: ${L.noImg}` : ""}`;
  }
  return "Claude n-a răspuns încă la ea";
}
const adBacked = (kind) =>
  `ai confirmat că ai dovada pentru tot ce ${isAny(kind) ? "spui ca sigur" : "promiți"}; ține-o la îndemână`;
/* verdictul lui Claude, cu dovada lui, spus ca la regulile numărate */
function adJudged(id, doc, claims) {
  const v = doc.analysis?.look?.verdicts?.[id];
  /* bifa omului ajunge și până răspunde Claude */
  if (!isObj(v) && id === "r27" && doc.confirm?.dovezi)
    return { ok: true, detail: adBacked(doc.kind) };
  if (!isObj(v)) {
    const found =
      id === "r27" && claims.length
        ? `; în text apar ${claims
            .slice(0, 3)
            .map((c) => `„${c}”`)
            .join(", ")}, deci pregătește dovada`
        : "";
    return { ok: false, un: true, detail: adUnread(id, doc) + found };
  }
  if (v.r === "NA") return { ok: true, na: true, detail: `nu se aplică${v.w ? `: ${v.w}` : ""}` };
  if (v.r !== "DA" && v.r !== "NU")
    return { ok: false, un: true, detail: v.w || "nu se poate ști din ce ai pus" };
  if (id === "r27" && v.r === "NU" && doc.confirm?.dovezi)
    return { ok: true, detail: adBacked(doc.kind) };
  const from = v.q ? (v.pic ? `în imagine, ${v.q}` : `„${v.q}”`) : "";
  return { ok: v.r === "DA", detail: [from, v.w].filter(Boolean).join(": ") };
}
/* Toate regulile pentru felul ăsta de material, în ordine: numărate, citite de Claude, confirmate de om.
   Ce nu s-a verificat are un: true, iar ce știe doar omul și n-a confirmat are asks: căsuța. Nu intră la socoteală, nici ca
   trecut, nici ca picat. */
function adRules(doc) {
  const C = checkAd(adInput(doc), adTexts(doc)),
    counted = new Map(C.res.map((r) => [r.id, r]));
  return R_FOR(doc.kind).map((id) => {
    /* La câteva reguli judecate, pagina prinde singură greșelile sigure (două titluri scrise la fel, „numai tu n-ai plătit”):
       acelea nu mai așteaptă părerea lui Claude. O întrebare pentru om („arăți de unde știi?”) lasă în față ce a găsit rău
       Claude. */
    const judged = R_META[id].by === "judecat" && adJudged(id, doc, C.claims),
      seen = judged && counted.get(id),
      sure = seen && !(seen.asks && !judged.ok && !judged.un) && seen;
    /* un mesaj sau un discurs n-are nevoie de imagine: fără ea, regulile ei nu se aplică */
    const bare = isAny(doc.kind) && R_META[id].img && !doc.pics;
    const r = sure
      ? { ...sure, num: true }
      : bare
        ? { ok: true, na: true, detail: "nu se aplică: n-ai pus nicio imagine" }
        : judged || counted.get(id) || { ok: false, un: true, detail: adUnread(id, doc) };
    /* fără subsolul paginii nu e nimic de confirmat: pur și simplu nu s-a putut verifica */
    const asks = !r.ok && r.asks in R_CONFIRM ? r.asks : null,
      un = r.un || (!r.ok && r.asks && !asks);
    return {
      id,
      ok: r.ok,
      detail: cut(r.detail, 420),
      ...(r.fix !== undefined && r.fix !== rMeta(id, doc.kind).fix ? { fix: r.fix } : {}),
      ...(r.na ? { na: true } : {}),
      ...(un ? { un: true } : {}),
      ...(asks ? { asks } : {}),
      ...(r.num ? { num: true } : {}),
      ...(r.approx ? { approx: true } : {}),
      ...(r.over ? { over: r.over } : {}),
      /* la o regulă numărată, verificarea știe dacă oprește sau doar lipsește ceva */
      ...((counted.has(id) && !r.na && !un && !asks && !r.ok ? r.stop : R_META[id].stop)
        ? { stop: true }
        : {}),
    };
  });
}
/* regula are un răspuns: a trecut sau a picat */
const adCounts = (r) => !r.na && !r.un && !r.asks;
const adFailed = (A) => (A.rules || []).filter((r) => adCounts(r) && !r.ok);
function putRulesR(doc) {
  const A = doc.analysis;
  A.rules = adRules(doc);
  const on = A.rules.filter(adCounts);
  A.rulesPass = on.filter((r) => r.ok).length;
  A.rulesTotal = on.length;
}
/* bifele care au rost la felul ăsta de material: cele de care se leagă o regulă a lui */
const R_TICK = {
  pret: ["r20"],
  termen: ["r22"],
  stoc: ["r23"],
  recenzii: ["r29"],
  dovezi: ["r27"],
  oameni: ["r38"],
  pagina: ["r39", "r56"],
  eticheta: ["r34"],
  iesire: ["r68"],
};
const rTicks = (kind) => {
  const on = R_FOR(kind);
  return Object.keys(R_CONFIRM).filter((k) => R_TICK[k].some((id) => on.includes(id)));
};
/* ce confirmare ar face regula să treacă; null dacă bifa singură nu ajunge */
const R_NEED = {
  r20: "pret",
  r22: "termen",
  r23: "stoc",
  r27: "dovezi",
  r29: "recenzii",
  r68: "iesire",
};
function adTick(doc, id) {
  const k = R_NEED[id];
  if (!k || doc.confirm?.[k]) return null;
  const next = adRules({ ...doc, confirm: { ...doc.confirm, [k]: true } }).find((r) => r.id === id);
  return next?.ok && !next.un ? k : null;
}
const R_RISK = ["mare", "mediu", "mic"];
/* promisiunile la care îi lipsește dovada; ce se vede pe loc (risc mic) nu cere hârtii */
const adUnproven = (doc) => {
  const L = doc.analysis?.claims?.items;
  return (Array.isArray(L) && !doc.confirm?.dovezi ? L : [])
    .filter((c) => isObj(c) && !c.have && c.risc !== "mic")
    .sort((a, b) => R_RISK.indexOf(a.risc) - R_RISK.indexOf(b.risc));
};
/* Regulile numărate din text, la materialul de acum sau la o variantă nouă. La o pagină, varianta e doar o bucată din
   ea, deci ce ține de toată pagina (prețul, firma, returul) nu se socotește la niciuna. */
const R_WHOLE = ["r19", "r35", "r36", "r43", "r60", "r61", "r62", "r64"];
/* Prețul tăiat dintr-o variantă e cel scris în ea, nu cel din formular: poate tocmai pe el l-a reparat. */
function adPiecePrice(price, text) {
  const P = isObj(price) ? price : {},
    said = moneyIn(foldKeep(text)),
    wrote = (v) => moneyNum(v) != null && said.includes(moneyNum(v));
  if (wrote(P.old)) return P;
  const cuts = wrote(P.min30) || cutIn(text);
  return { ...P, old: cuts ? P.min30 || P.old : "" };
}
function adScore(doc, piece) {
  const page = R_PAGES.includes(doc.kind);
  let o = adSource(doc);
  if (piece) {
    const text = [piece.body, piece.act, piece.onImage].filter(Boolean).join("\n");
    o = {
      ...adInput(doc),
      head: piece.head,
      text,
      price: adPiecePrice(doc.price, `${piece.head}\n${text}`),
    };
  }
  const all = checkAd(o).res.filter(
      (r) => R_META[r.id].by !== "om" && !(page && R_WHOLE.includes(r.id)),
    ),
    on = all.filter(adCounts);
  return {
    pass: on.filter((r) => r.ok).length,
    total: on.length,
    left: on
      .filter((r) => !r.ok)
      .map((r) => ({ id: r.id, detail: cut(r.detail, 200), ...(r.stop ? { stop: true } : {}) })),
    /* ce repetă din text, dar omul n-a confirmat încă */
    asks: all.filter((r) => !r.ok && r.asks in R_CONFIRM).map((r) => r.asks),
  };
}
/* o bifă pusă la rezultat schimbă și variantele: poate repetau același lucru neconfirmat */
function adRescore(doc) {
  const R = doc.analysis?.rewrite;
  if (!isObj(R) || R.photo) return;
  R.before = adScore(doc);
  for (const x of adPieces(R)) x.score = adScore(doc, x);
}

/* ---------- răspunsurile lui Claude ---------- */
/* Obiectul JSON dintr-un răspuns cu vorbe în jur. Dacă răspunsul s-a oprit la mijloc, păstrez ce s-a închis întreg,
   închid parantezele rămase și spun că e tăiat. */
function adMend(text) {
  const s = String(text || ""),
    a = s.indexOf("{"),
    open = [];
  if (a < 0) return null;
  const read = (t) => {
    try {
      return JSON.parse(t);
    } catch {
      return null;
    }
  };
  let quoted = false,
    last = null;
  for (let i = a; i < s.length; i++) {
    const c = s[i];
    if (quoted) {
      if (c === "\\") i++;
      else if (c === '"') quoted = false;
    } else if (c === '"') quoted = true;
    else if (c === "{") open.push("}");
    else if (c === "[") open.push("]");
    else if (c === "}" || c === "]") {
      open.pop();
      if (!open.length) {
        const v = read(s.slice(a, i + 1));
        return v ? { v, cut: false } : null;
      }
      last = { end: i + 1, close: open.slice().reverse().join("") };
    }
  }
  const v = last && read(s.slice(a, last.end) + last.close);
  return v ? { v, cut: true } : null;
}
async function askAd(ctx, k, prompt, say, images) {
  try {
    const v = await S.sample.json(prompt, {
      modelTier: "default",
      ...(images ? { images } : {}),
      ...(S.noCache ? { cache: false } : {}),
      onText: ({ text }) => say && setLive(ctx, k, `${say} (${text.length} caractere)`),
    });
    if (!v || typeof v !== "object") throw { code: "empty_completion" };
    return { v, cut: false };
  } catch (err) {
    const got = err?.code === "invalid_json" ? adMend(err.text) : null;
    if (!got) throw err;
    return got;
  }
}
/* pasul nu pornește dacă nu există Claude, dacă s-a atins limita sau dacă poza de judecat nu poate ajunge la Claude */
function adHold(ctx, k) {
  if (!S.sample) {
    ctx.st(k, "skip", "Claude nu e disponibil aici");
    return true;
  }
  if (isPhoto(ctx.doc) && !ctx.pack) {
    ctx.st(
      k,
      "err",
      `n-a pornit: ${ctx.imgDropped || "poza nu e salvată"}, iar fără poză nu e ce judeca`,
    );
    return true;
  }
  return rlStop(ctx, k);
}
const updR = (ctx, ...ids) => {
  if (ctx.live) for (const id of ids) if (R_SEC[id]) upd(id, R_SEC[id](ctx.doc, true));
};
function mkCtxR(doc, o = {}) {
  const A = doc.analysis;
  const ctx = {
    ad: true,
    doc,
    A,
    kind: doc.kind,
    dur: null,
    pack: o.pack || null,
    imgDropped: o.noImg || "",
    walk: "",
    live: true,
    evLines: [],
  };
  ctx.st = (k, s, m) => {
    A.state[k] = { s, m: m || stepTxt[s] };
    if (ctx.live) setStep(k, s, A.state[k].m);
  };
  ctx.sync = () => {
    ctx.chk = checkAd(adInput(doc), adTexts(doc));
    ctx.seen = A.look?.seen || null;
  };
  ctx.sync();
  return ctx;
}

/* ---------- 1. regulile numărate ---------- */
function stepRulesR(ctx) {
  const { A, doc } = ctx;
  ctx.st("rules", "run");
  putRulesR(doc);
  ctx.st("rules", "ok", `${A.rulesPass} din ${A.rulesTotal} trecute, din cele care se pot număra`);
  updR(ctx, "gate", "score", "rules");
}

/* ---------- 2. ce se vede și regulile citite ---------- */
/* citatul chiar e în material? Fără semne și diacritice; „…” poate lipi două bucăți, iar un cuvânt schimbat se iartă */
function adFound(q, src) {
  const f = flatR(src),
    bits = String(q || "")
      .split(/…|\.\.\.|\[[^\]]*\]|\s\/\s|\n/)
      .map((x) => flatR(x).trim())
      .filter(Boolean);
  if (bits.join("").length < 3) return false;
  return bits.every((b) => {
    if (f.includes(` ${b} `)) return true;
    const w = b.split(" "),
      three = w.slice(2).map((_, i) => ` ${w.slice(i, i + 3).join(" ")} `);
    return three.length > 1 && three.filter((g) => f.includes(g)).length / three.length >= 0.6;
  });
}
/* Un DA sau un NU fără dovadă nu se socotește: rămâne „?”. */
function readVerdict(id, x, src, pics) {
  if (!isObj(x)) return null;
  const r = String(x.r ?? "")
      .trim()
      .toUpperCase(),
    w = cut(txtOf(x.de_ce) || "", 220),
    said = gBare(x.citat).normalize("NFC").trim(),
    q = cut(said.replace(/^[„"«]|[”"»]$/g, ""), 200);
  if (r === "NA" || r === "?") return { r, w };
  if (r !== "DA" && r !== "NU") return null;
  if (r === "DA" && R_ABSENT.includes(id) && /^[„"«]?nimic/i.test(said)) return { r, w };
  if (txtOf(q) && adFound(q, src)) return { r, q, w };
  const pic = /^\W*(?:in|pe) (?:imagine|poza|fotografie|captura)[a-z]*\W*|^\W*imaginea \d\W*/.exec(
    foldR(q),
  );
  if (pics && pic && q.length - pic[0].length > 4)
    return { r, q: q.slice(pic[0].length).trim(), w, pic: true };
  return {
    r: "?",
    w: txtOf(q)
      ? "Claude a citat ceva ce nu scrie în material, deci nu-i iau verdictul în seamă"
      : "Claude n-a arătat de unde știe, deci nu-i iau verdictul în seamă",
  };
}
const adPct = (v) =>
  fnum(
    String(v ?? "")
      .replace("%", "")
      .trim(),
  );
const adHex = (v) => {
  const t = String(v ?? "").trim(),
    m = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(t);
  if (!m) return null;
  return "#" + (m[1].length === 3 ? [...m[1]].map((c) => c + c).join("") : m[1]).toLowerCase();
};
/* Înălțimea literei mici, în % din lățimea imaginii, din cât ține un rând: măsurat pe 8 fonturi obișnuite, litera mică
   are cam 1,1 din lățimea medie a unui semn, iar majuscula 1,2, cu o abatere de vreo 20%. Claude vede bine cât ține un
   rând și prost cât de înaltă e o literă, de aceea înmulțirea o face pagina. */
function adLetter(x) {
  const row = [...String(x.rand || x.t || "").trim()],
    wide = adPct(x.lat);
  if (row.length > 1 && wide > 0 && wide <= 100) {
    const caps = row.join("") === row.join("").toUpperCase();
    return Math.round((wide / row.length) * (caps ? 1.2 : 1.1) * 10) / 10;
  }
  return adPct(x.h);
}
const readTexts = (list) =>
  list
    .filter((x) => isObj(x) && /[\p{L}\p{N}]/u.test(String(x.t || "")))
    .slice(0, 24)
    .map((x) => ({
      i: Math.max(1, numIn(x.i) || 1),
      t: cut(x.t, 200),
      h: adLetter(x),
      fg: adHex(x.fg),
      bg: adHex(x.bg),
      ...(x.main === true ? { main: true } : {}),
    }));
/* ce a răspuns Claude, pus peste ce era: la reluare rămân verdictele venite prima dată */
function readLook(v, ctx, stopped) {
  const { doc, A } = ctx,
    pics = ctx.pack?.blobs.length || 0,
    ask = adAsk(ctx, pics),
    old = isObj(A.look) && A.look.pics === pics ? A.look : null,
    wants = adWantsTexts(doc, pics);
  const texts = wants ? (Array.isArray(v.texte) ? readTexts(v.texte) : old?.texts) : undefined,
    read = adWantsRead(doc, pics)
      ? typeof v.citit === "string"
        ? v.citit.trim().slice(0, 30000)
        : old?.read || ""
      : "";
  const src = [doc.head, doc.raw, read, ...(texts || []).map((x) => x.t)].join("\n"),
    verdicts = { ...(old?.verdicts || {}) };
  for (const id of ask) {
    const x = readVerdict(id, v.reguli?.[id], src, pics);
    if (x) verdicts[id] = x;
  }
  /* dovada unui pas: cuvinte care chiar sunt în material sau ceva spus despre o imagine; numele produsului nu e o dovadă */
  const cap = readCapPasi(v.cap, (q) => {
      const said = gBare(q ?? "")
        .normalize("NFC")
        .trim();
      return pics &&
        /^\W*(?:in|pe) (?:imagine|poza|fotografie|captura)|^\W*imaginea \d/.test(foldR(said))
        ? said.length > 14
        : !!txtOf(said) && adFound(said, src);
    }),
    left = cut(gBare(txtOf(v.ramane) || ""), 90);
  A.look = {
    pics,
    seen: pics ? cut(txtOf(v.vad) || old?.seen || "", 420) : null,
    ...(cap.length ? { cap } : old?.cap ? { cap: old.cap } : {}),
    ...(left || old?.left1 ? { left1: left || old.left1 } : {}),
    ...(pics ? { people: v.oameni === true } : {}),
    ...(ctx.pack?.left ? { left: true } : {}),
    ...(texts ? { texts } : {}),
    ...(read ? { read } : {}),
    ...(ctx.imgDropped ? { noImg: ctx.imgDropped } : {}),
    verdicts,
    at: new Date().toISOString(),
  };
  /* o pagină are mereu text; o poză obișnuită poate să n-aibă, iar atunci „” e răspunsul întreg */
  const readable = !!read || (isAny(doc.kind) && typeof v.citit === "string");
  return {
    asked: ask.length,
    got: ask.filter((id) => verdicts[id]).length,
    blind: ask.filter((id) => verdicts[id]?.r === "?").length,
    whole: !stopped && (!wants || !!texts) && (!adWantsRead(doc, pics) || readable),
  };
}
async function stepLookR(ctx) {
  if (adHold(ctx, "look")) return;
  ctx.st(
    "look",
    "run",
    ctx.pack ? "Claude se uită la imagine și citește textul…" : "Claude citește textul…",
  );
  try {
    const r = await callImg(ctx, (imgs) =>
      askAd(ctx, "look", lookPrompt(ctx), "Claude scrie ce a găsit…", imgs),
    );
    const n = readLook(r.v, ctx, r.cut);
    if (!n.got) throw { message: "n-a venit niciun verdict" };
    ctx.sync();
    putRulesR(ctx.doc);
    const all = n.got === n.asked && n.whole;
    ctx.st(
      "look",
      all ? "ok" : "err",
      `${n.got} din ${n.asked} ${de(n.asked)}reguli citite${n.blind ? `; la ${n.blind === 1 ? "una n-a putut arăta de unde știe, deci rămâne neverificată" : `${n.blind} n-a putut arăta de unde știe, deci rămân neverificate`}` : ""}${ctx.imgDropped ? `; fără imagini (${ctx.imgDropped})` : ""}${all ? "" : r.cut ? "; răspunsul s-a oprit la mijloc, îl poți relua" : "; restul se poate relua"}`,
    );
  } catch (err) {
    rlMark(ctx, err);
    ctx.st("look", "err", "Claude n-a citit materialul: " + errMsg(err));
  }
  updR(ctx, "gate", "score", "rules", "image");
}

/* ---------- 3. ce promiți ---------- */
/* o propunere de text care aduce ceva nou nu se arată */
const adClean = (doc, t, src = adSource(doc)) =>
  txtOf(t) && !newInAd(src, t).any ? String(t).trim() : null;
function readClaim(x, ctx) {
  if (!isObj(x) || !txtOf(x.ce)) return null;
  const p = numIn(x.p),
    risc = foldA(x.risc).trim();
  return {
    /* pagina pune singură ghilimelele */
    ce: cut(gBare(x.ce).replace(/^[„"«\s]+|[”"»\s]+$/g, ""), 200),
    p: p >= 1 && p <= ctx.chk.sents.length ? p : null,
    fel: cut(txtOf(x.fel) || "altceva", 40),
    need: cut(txtOf(x.dovada_ceruta) || "o dovadă scrisă", 160),
    risc: R_RISK.includes(risc) ? risc : "mediu",
    have: txtOf(x.are_dovada) ? cut(x.are_dovada, 160) : null,
    say: cut(adClean(ctx.doc, x.cum_o_spui) || "", 240) || null,
  };
}
async function stepClaims(ctx) {
  const { A, doc } = ctx;
  if (adHold(ctx, "claims")) return;
  const any = isAny(ctx.kind),
    said = any ? "ce spui ca sigur" : "ce promiți";
  ctx.st("claims", "run", `Claude caută ${said}…`);
  try {
    const r = await callImg(ctx, (imgs) =>
      askAd(ctx, "claims", claimsPrompt(ctx), `Claude scrie ${said}…`, imgs),
    );
    const list = Array.isArray(r.v) ? r.v : r.v.afirmatii;
    if (!Array.isArray(list)) throw { code: "invalid_json" };
    const items = list
      .map((x) => readClaim(x, ctx))
      .filter(Boolean)
      .slice(0, 14)
      .sort((a, b) => R_RISK.indexOf(a.risc) - R_RISK.indexOf(b.risc));
    if (list.length && !items.length) throw { code: "invalid_json" };
    A.claims = { items, at: new Date().toISOString() };
    const open = adUnproven(doc).length;
    ctx.st(
      "claims",
      r.cut ? "err" : "ok",
      (items.length
        ? `${any ? adN(items.length, "o afirmație", "afirmații") : adN(items.length, "o promisiune", "promisiuni")}, ${open === 0 ? "toate cu dovadă sau ușor de văzut" : open === 1 ? "una fără dovadă" : `${open} fără dovadă`}`
        : `nicio ${any ? "afirmație" : "promisiune"} care să ceară dovadă`) +
        (r.cut ? "; răspunsul s-a oprit la mijloc, îl poți relua" : ""),
    );
  } catch (err) {
    rlMark(ctx, err);
    ctx.st(
      "claims",
      "err",
      `${any ? "lista cu ce spui ca sigur" : "lista de promisiuni"} n-a venit: ${errMsg(err)}`,
    );
  }
  updR(ctx, "claims");
}

/* ---------- 4. ce repari întâi ---------- */
/* eticheta dovezii și locul în ordine, după numele lucrului pe care se sprijină sfatul */
function adEvidence(id, src, kind) {
  const x = src.get(id);
  if (x?.fel === "regula") {
    const M = adLaw(x.r, kind),
      ev = M.ev;
    if (/^(lege|regulă)/.test(ev)) return [adEv(M, kind), 0];
    return ev === "studiu" ? ["studiu", 2] : [`${ev}, fără dovadă`, 3];
  }
  if (x?.fel === "promisiune")
    return [isAny(kind) ? "spus ca sigur, fără dovadă" : "promisiune fără dovadă", 1];
  if (x?.fel === "lege") {
    const st = stOf(x.e)[0];
    return [`psihologie, ${st}: ${x.e.title}`, x.bad ? 1 : st === "ține" ? 2 : 3];
  }
  return id === "invatat" ? ["învățat la noi", 3] : ["practică, fără dovadă", 3];
}
/* aceeași formă ca sfaturile de la clipuri, plus on = numele lucrului pe care se sprijină */
function readAdvice(list, src, ctx) {
  const n = ctx.chk.sents.length;
  return list
    .filter((a) => isObj(a) && txtOf(a.what))
    .map((a, i) => {
      const on = String(a.dupa || "").replace(/[[\]\s]/g, ""),
        [evidence, at] = adEvidence(on, src, ctx.kind),
        p = numIn(a.sentence),
        now = p >= 1 && p <= n ? p : null,
        /* la Google, un rând propus trebuie să și încapă; unul care nu ține locul altuia vine cu setul nou */
        row = ctx.chk.search?.all[(now || 0) - 1],
        next = !ctx.chk.search
          ? a.rewrite
          : row && txtOf(a.rewrite)
            ? gFit(gBare(a.rewrite), row.k)?.t
            : null;
      return {
        i,
        at,
        on: src.has(on) ? on : null,
        what: cut(a.what, 220),
        evidence: cut(evidence, 160),
        sentence: now,
        second: null,
        original: now && txtOf(a.original) ? cut(gBare(a.original), 400) : null,
        rewrite: cut(adClean(ctx.doc, next) || "", 500) || null,
        why: cut(txtOf(a.why) || "", 300),
      };
    })
    .sort((a, b) => a.at - b.at || a.i - b.i)
    .slice(0, 7)
    .map(({ i: _i, at: _at, ...a }, k) => ({ rank: k + 1, ...a }));
}
async function stepAdviceR(ctx) {
  if (adHold(ctx, "advice")) return;
  ctx.st("advice", "run", "Claude alege ce repari întâi…");
  try {
    const src = adviceSources(ctx);
    const r = await callImg(ctx, (imgs) =>
      askAd(ctx, "advice", advicePromptR(ctx, src), "Claude scrie sfaturile…", imgs),
    );
    const list = Array.isArray(r.v) ? r.v : r.v.advice;
    if (!Array.isArray(list)) throw { code: "invalid_json" };
    const out = readAdvice(list, src, ctx);
    if (!out.length && (list.length || r.cut)) throw { message: "n-a venit niciun sfat" };
    ctx.A.advice = out;
    ctx.st(
      "advice",
      r.cut ? "err" : "ok",
      (out.length
        ? out.length === 1
          ? "un sfat"
          : `${out.length} sfaturi`
        : "Claude n-a găsit nimic de reparat") +
        (r.cut ? "; răspunsul s-a oprit la mijloc, îl poți relua" : ""),
    );
  } catch (err) {
    rlMark(ctx, err);
    ctx.st("advice", "err", "sfaturile n-au venit: " + errMsg(err));
  }
  /* sfatul care repară ceva din „De schimbat în varianta ta” se arată chiar acolo */
  updR(ctx, "gate", "advice");
}

/* ---------- 5. varianta nouă ---------- */
const adList = (v, k, size = 220) =>
  (Array.isArray(v) ? v : [])
    .filter(txtOf)
    .slice(0, k)
    .map((x) => cut(x, size));
const adWholePiece = (x) => [x.head, x.body, x.act].filter(Boolean).join("\n");
/* Vorbe puse între ghilimele fără să fie părerea cuiva: ce trimite omul („scrie-mi „două borcane pentru sâmbătă””), ce scrie
   pe un buton, iar într-un scenariu, ce scrie pe ecran și ce se spune. Rămân în text, dar la verificare intră fără ghilimele:
   se caută în ele doar cifre, nume și promisiuni. */
const R_TOLD =
  /((?:[Mm]esajul|[Cc]uvântul|[Bb]utonul|(?:scrie|trimite|răspunde|spune|zi)(?:ți)?-(?:mi|ne)|(?:^|[.!?:\n\]] *)(?:Scrie|Trimite|Răspunde|Spune|Zi|Sună|Cere)(?:ți)?(?:-(?:mi|ne))?)[^„"«”\n.!?]{0,30})[„"«]([^”"»]*)[”"»]/gu;
/* ce spune chiar cititorul, în scena lui: „strigați „jos!”, el sare iar”, „„De tort mă ocup eu”, ați zis” */
const R_YOU_SAY =
    "(?<!\\p{L})(?:spui|spuneți|zici|ziceți|strigi|strigați|întrebi|întrebați|răspunzi|răspundeți|scrii|scrieți|trimiți|trimiteți|(?:ți-|v-)?a(?:i|ți) (?:zis|spus|promis|strigat|răspuns|scris))(?!\\p{L})",
  R_YOURS = new RegExp(
    `(${R_YOU_SAY}[^„"«”\\n.!?]{0,30})[„"«]([^”"»]*)[”"»]|[„"«]([^”"»]*)[”"»](?=[\\s,–-]*(?:(?:asta|așa|mesajul|ăsta|îi|le|îl)\\s+){0,3}${R_YOU_SAY})`,
    "giu",
  );
/* O vorbă din casa oricui, fără cine s-o fi spus, e scena cititorului: „Ține-mi ușa! Nu acolo!” Rămâne de verificat, ca
   părerea cuiva, dacă vorbește despre ce se vinde, dacă laudă, dacă povestește o pățanie sau dacă scrie lângă ea cine a zis-o. */
const R_TELLER =
    /(?<![a-z])(?:zis|spus|scris|zice|zic|spune|spun|scrie|scriu|povestit|povestesc|povesteste|parere|parerea)(?![a-z])/,
  R_LIVED =
    /(?<![a-z])(?:am|m-am|mi-am|ne-am|mi-a|mi-au|ne-a|ne-au|eram|merita|recomand[a-z]*|multumesc|super|arata|miroase|functioneaza|(?:se )?potriveste|ca nou[a-z]*)(?![a-z])/;
function adScene(doc, text) {
  const goods = [...gRoots(`${doc.what} ${doc.head || ""}`)].filter((w) => /^[a-z]{4,}$/.test(w));
  return text.replace(/[„"«]([^”"»]*)[”"»]/gu, (all, q, at) => {
    const end = at + all.length,
      near = foldKeep(`${text.slice(Math.max(0, at - 40), at)} ${text.slice(end, end + 40)}`);
    return R_TELLER.test(near) ||
      R_LIVED.test(foldKeep(q)) ||
      goods.some((w) => flatR(q).includes(` ${w}`))
      ? all
      : q;
  });
}
const adUnquoted = (doc, x) => {
  const video = doc.kind === "reclama-video",
    bare = (t) => t.replace(/[„"«”»]/g, " "),
    body = video ? x.body.replace(/\[[^\]]*\]/g, bare) : x.body;
  return adScene(
    doc,
    adWholePiece({ ...x, body, act: video ? bare(x.act) : x.act })
      .replace(R_TOLD, "$1$2")
      .replace(R_YOURS, "$1$2$3"),
  );
};
/* o variantă: textul, ideea ei, loviturile pe care se sprijină, ce a adus în plus (atunci e respinsă) și cum stă la regulile
   numărate. La o pagină, primul ecran și ce vine sub el sunt despărțite de un rând gol. */
const R_EMOJI = /[\p{Extended_Pictographic}\u{FE0F}\u{200D}]/u;
const R_EMOJI_ALL = new RegExp(R_EMOJI.source, "gu");
/* Căutarea se face fără diacritice; omului i se arată vorbele cum sunt scrise. */
function adAsWritten(text, hit) {
  const W = String(text).split(/\s+/),
    n = hit.trim().split(/\s+/).length,
    at = W.findIndex((_, i) => flatR(W.slice(i, i + n).join(" ")).includes(flatR(hit).trim()));
  return at < 0
    ? hit.trim()
    : W.slice(at, at + n)
        .join(" ")
        .replace(/^[^\p{L}\p{N}−-]+|[^\p{L}\p{N}%]+$/gu, "");
}
/* Reducerea neconfirmată dintr-un text nou, și când din ea a rămas doar procentul: „40% la toate”; "" dacă nu e. „40% latex”, scris
   la fel de autor, nu e una. „119 lei în loc de 149 lei” trece totuși, dacă 149 e chiar cel mai mic preț din 30 de zile, dar nu și
   după ce s-a terminat oferta (over). */
function adCutHeld(doc, text, off = [], over = false) {
  text = adUnsaved(text, adSource(doc).text);
  const fold = adMaterial(foldKeep(text), foldKeep(adSource(doc).text)),
    bare = [...fold.matchAll(new RegExp(`(?<![\\d.,])(\\d{1,2})\\s?%${R_STUFF}`, "g"))].find((m) =>
      off.includes(Number(m[1])),
    )?.[0],
    said = adCut(text) || bare || "";
  if (!said || over) return said;
  const R = checkAd({ ...adInput(doc), head: "", text, price: adPiecePrice(doc.price, text) }).res,
    real = ["r20", "r21"].every((id) => R.some((r) => r.id === id && r.ok && !r.na));
  return real ? "" : said;
}
/* ce așteaptă răspunsul autorului (reducerea, graba, stocul, recenziile) și ce trebuie să iasă, fiindcă n-are dovadă, nu intră în
   varianta nouă, chiar dacă e în textul lui */
function adEarly(ctx, text) {
  const list = { r22: R_HURRY, r23: R_STOCK, r29: R_VOICE },
    { doc } = ctx,
    /* „119 lei”, fără nimic lângă el, pare prețul de azi */
    dead = () => {
      const L = adOverPrices(adSents([doc.head, adText(doc)].join("\n")), doc.price || {}),
        n = moneyIn(adNoShip(text)).find((v) => L.includes(v));
      return n == null ? "" : lei(n);
    };
  const wait = adAwait(ctx).flatMap((h) => {
    const push = () => adPush(text, list[h.id])[0],
      hit = h.over
        ? adCutHeld(doc, text, h.off, true) || push() || dead()
        : h.id === "r20"
          ? adCutHeld(doc, text, h.off)
          : push();
    return hit
      ? [
          `${h.name}, ${h.over ? "care nu mai ține" : "fără să fi spus tu dacă e așa"}: „${cut(adAsWritten(text, hit), 40)}”`,
        ]
      : [];
  });
  return [
    ...wait,
    ...adStill(ctx, text).map(
      (t) => `ce trebuia să iasă din textul tău, fără dovadă: „${cut(adAsWritten(text, t), 60)}”`,
    ),
  ];
}
/* O frază care aduce ceva în plus pleacă singură, dacă restul stă în picioare fără ea: omul are nevoie de o variantă, nu de un
   refuz. Nu pleacă un preț și nici o frază de care se leagă cea de după ea; dacă rămâne prea puțin, null. byRow: la un
   scenariu pleacă rândul, cu tot cu ce se vede. deep: au căzut toate, și cele cerute încă o dată, deci se taie și în
   propoziție, dar numai unde ce rămâne e o frază întreagă. */
const R_LEANS =
  /^[\s„"«]*(?:de aceea|asa ca|asa|asta|astea|ea|el|ele|ei|dar|iar|si|ori|sau|altfel|apoi|acolo|atunci|nici|doar ca|pentru ca|fiindca)(?![a-z])/;
/* o bucată care nu stă singură: depinde de cea dinainte sau de cea de după ea */
const R_HANGS =
    /^(?:ca|care|ci|fiindca|pentru ca|deoarece|unde|cand|daca|pana|desi|sa|nici|cu|la|din|de|pe|in)(?![a-z])/,
  R_TIED = /^(?:ca|care|ci|fiindca|pentru ca|deoarece|nici)(?![a-z])/,
  /* „dacă o comanzi azi” cere urmarea ei */
  R_IF =
    /^(?:(?:si|dar|iar|chiar) )?(?:daca|cand|fiindca|pentru ca|deoarece|desi|cum|oricat|cu cat)(?![a-z])/,
  /* „Rucsacul nostru, cel mai bun din țară, costă 119 lei”: fără bucata din mijloc pleacă și virgula */
  R_ACTS =
    /^(?:costa|e|este|sunt|are|au|face|fac|tine|vine|arde|duce|intra|incap[ae]?|ramane|merge|sta)(?![a-z])/,
  R_LINKS = /^(?:iar|dar|și|deci|așa că|așa)\s+/iu,
  R_CALLS = [...Object.values(R_ASK), ...Object.values(R_SOFT)].join("|");
/* O discuție: „Ana: „De unde e?””, „— Vine azi?”, dar și fără ghilimele, când același nume revine sau când o replică întreabă.
   O replică scoasă lasă întrebarea fără răspuns. „Preț: 45 lei” și „Livrare: 18 lei” nu sunt replici. */
const R_REPLICA = /^\s*(?:[—–]\s|[^:\n]{1,25}:\s*[„"«])/,
  R_SAYS = /^\s*(\p{Lu}[\p{L}-]{1,14}(?: \p{L}{1,12})?):\s+\S/u;
const adTalk = (rows) => {
  const names = rows.map((r) => R_SAYS.exec(r)?.[1]),
    said = names.filter(Boolean),
    dash = rows.filter((r) => /^\s*-\s+\S/.test(r)),
    asks = (r) => /\?["”»]?\s*$/.test(r);
  if (rows.filter((r) => R_REPLICA.test(r)).length > 1) return (r) => R_REPLICA.test(r);
  if (
    said.length > 1 &&
    (new Set(said).size < said.length || rows.some((r, i) => names[i] && asks(r)))
  )
    return (r) => R_SAYS.test(r);
  return dash.length > 1 && dash.some(asks) ? (r) => /^\s*-\s/.test(r) : () => false;
};
const adBig = (t) => t.replace(/^([\s„"«]*)(\p{Ll})/u, (_, a, b) => a + b.toUpperCase());
/* Propoziția fără bucățile care aduc ceva; "" dacă ce rămâne nu se leagă. Se rupe la virgulă, la două puncte și la capăt, niciodată
   într-o adresă sau într-un număr, iar ghilimelele rămân perechi. Pleacă doar o bucată scurtă, pusă pe lângă frază („, −40%,”,
   „se termină repede”); una care ține verbul („Alungă insomnia, stresul și mirosul”) ar lăsa restul fără el. */
const R_BITS = /([,;:]\s+|\s+[–—]\s+|[.!?…]+(?:\s+|$))/,
  R_AND = /(\s+și\s+)/iu;
function adDropBits(s, bad, at = R_BITS) {
  /* „Două lucruri știm despre ea: …” trebuie să rămână două */
  if (s.search(R_COUNTED) >= 0) return "";
  const raw = s.split(at),
    bits = raw
      .filter((_, i) => i % 2 === 0)
      .map((t, i) => ({ t, i, sep: raw[2 * i + 1] || "" }))
      .filter((x) => x.t.trim()),
    end = /[.!?…]+\s*$/.exec(s)?.[0].trim() || ".",
    fold = (x) => foldKeep(x.t.trim()),
    join = (kept) => {
      const rows = kept.map((x) => {
          const cutBefore = x !== bits[0] && !kept.includes(bits[bits.indexOf(x) - 1]);
          /* „așa că” sau „iar” legau de bucata scoasă */
          return { ...x, cutBefore, t: cutBefore ? x.t.replace(R_LINKS, "") : x.t };
        }),
        gone = bits.filter((x) => !kept.includes(x)),
        near = (x, k) => bits[bits.indexOf(x) + k];
      if (
        !rows.length ||
        /* „apoi 15 lei pe lună” începe de la ce a plecat */
        (rows[0].cutBefore && /^(?:apoi|altfel|de aceea|atunci)(?![a-z])/.test(fold(rows[0]))) ||
        /* „dacă îți place” sau „că se termină” rămân în aer fără bucata de care țin */
        rows.every((x) => R_HANGS.test(fold(x))) ||
        rows.some((x) => x.cutBefore && R_TIED.test(fold(x))) ||
        (gone.length && rows.some((x) => /^nu (?:[a-z]+ )?(?:doar|numai) /.test(fold(x)))) ||
        gone.some(
          (x) =>
            words(x.t).length > 6 ||
            /* „Dacă o comanzi azi, vine mâine”: una fără alta nu spune nimic */
            (R_IF.test(fold(near(x, -1) || { t: "" })) && kept.includes(near(x, -1))) ||
            /* lucrurile înșirate după ea atârnau de verbul ei */
            (kept.includes(near(x, 1)) && /^,/.test(x.sep) && / si /.test(fold(near(x, 1)))) ||
            (at === R_AND && x === bits[0]) ||
            /* „O colegă a zis: „…””, „„…”, zice o vecină”: fără vorba ei nu mai spun nimic */
            /^[„"«]|[”"»]$/.test(x.t.trim()) ||
            R_TELLER.test(fold(x)),
        )
      )
        return "";
      const text = rows
        .map((x, k) => {
          const next = rows[k + 1];
          if (!next) return x.t;
          return x.t + (next.cutBefore && R_ACTS.test(fold(next)) ? " " : x.sep || " ");
        })
        .join("")
        .replace(/ {2,}/g, " ")
        .replace(/[\s,;:–—]+$/, "")
        .trim();
      return (text.match(/[„«]/g) || []).length !== (text.match(/[”»]/g) || []).length || bad(text)
        ? ""
        : adBig(text) + end;
    },
    kept = bits.filter((x) => !bad(x.t));
  if (kept.length < bits.length) return join(kept);
  /* „Comandă azi, vine mâine”: niciuna singură, doar împreună */
  for (const x of bits.length > 1 ? bits.toReversed() : []) {
    const left = join(bits.filter((y) => y !== x));
    if (left) return left;
  }
  return "";
}
/* „Pleci cu cel mai bun rucsac din România: 119 lei” → „Pleci cu un rucsac: 119 lei”. Lauda pleacă, lucrul rămâne. */
const R_TOP =
  /(?<=^|[^\p{L}])(?:(\p{L}+) )?[Cc]e(l|a|i|le) mai \p{L}+ (?!(?:din|de|în|la|pe|cu|și|pentru|dintre)(?!\p{L}))(\p{L}{3,})(?: (?:din|de pe|de la) (?:\p{Lu}\p{L}+|țară|oraș|lume|piață|zonă|județ|cartier|planetă|internet)(?!\p{L}))?/gu;
const adNoPraise = (s) =>
  s
    .replace(
      /* „primești certificat” spune ce primești, nu laudă */
      /(?<=\p{L}{3} )(?<!(?:prime[șs]ti|primi[țt]i|iei|lua[țt]i|ob[țt]ii|ave[țt]i|d[ăa]m|oferim|un|cu|[șs]i) )(?:100 ?% natural\p{L}*|premium|garantat\p{L}*|certificat\p{L}*) ?(?=[^\p{L}]|$)/giu,
      "",
    )
    .replace(/ +(?=[.,!?:;])/g, "")
    .replace(/ {2,}/g, " ")
    .replace(R_TOP, (all, before, kind, what, at, whole) => {
      const one = { l: "un ", a: "o " }[kind] || "",
        front = whole.slice(0, at),
        after = whole.slice(at + all.length),
        /* „Cel mai bun rucsac costă 119 lei” → „Un rucsac costă…”; la mai multe, „rucsacuri costă” n-ar mai fi corect */
        verb = /^ (?!(?:de|cu|din|pentru|la|în|pe|și|sau)(?!\p{L}))\p{L}/u.test(after),
        link = foldKeep(before || "");
      if (
        /* „Știi care e cel mai bun?” întreabă chiar de laudă; „nu e doar un rucsac, e cel mai bun rucsac” se sprijină pe ea */
        /(?<!\p{L})care(?!\p{L})/iu.test(front) ||
        flatR(front).includes(flatR(what)) ||
        /* „cel mai bun rucsac pe care l-ai purtat” și „fiindcă e cel mai bun rucsac” spun tocmai lauda */
        /^ (?:(?:pe|de|cu|din|la|în) )?care(?!\p{L})/u.test(after) ||
        (/^(?:e|este|sunt|era)$/.test(link) &&
          /(?:^| )(?:ca|fiindca|deoarece) $/.test(foldKeep(front))) ||
        /* „18 lei și e cea mai bună pâine” ar rămâne „18 lei și e o pâine” */
        (/^(?:e|este|sunt)$/.test(link) && / si $/.test(foldKeep(front))) ||
        /* „la cel mai bun preț” și „printre cele mai bune prăjituri” nu rămân în picioare fără laudă */
        /^(?:la|de|pe|prin|sub|din|dintre|printre|intre|ca|decat)$/.test(link) ||
        (link === "in" && !one) ||
        /* pusă între virgule, pleacă cu totul: vezi adDropBits */
        (!before && ((at && !/[.!?:–—-]\s*$/.test(front)) || (verb && !one)))
      )
        return all;
      if (link === "in") return `${/^Î/.test(before) ? "Într" : "într"}-${one}${what}`;
      if (before) return `${before} ${one}${what}`;
      const t = verb ? one + what : what;
      return at ? t : adBig(t);
    });
/* propoziția curățată: întâi fără laudă, apoi fără bucățile dintre virgule, la urmă fără ce vine după „și” */
function adTry(s, bad, byRow) {
  const plain = adNoPraise(s);
  /* „E un rucsac.” nu mai spune nimic */
  if (plain !== s && !bad(plain) && (words(plain).length > 4 || moneyIn(plain).length))
    return plain;
  if (byRow) return "";
  return adDropBits(s, bad) || adDropBits(plain, bad) || adDropBits(s, bad, R_AND);
}
const adBids = (t) =>
  rFind(adFlat(t).replace(/ la comanda /g, " "), R_CALLS).length > 0 ||
  /\w\.(?:ro|com|eu|net|md)\b|\b0\d{3}/.test(t);
/* cererea scrisă de autor, dacă poate rămâne */
const adHisCall = (doc, bad) =>
  adSents(adText(doc)).find(
    (t) => adBids(t) && words(t).length <= 15 && !moneyIn(t).length && !bad(t),
  ) || "";
/* cererea fără ce aduce în plus; dacă nu mai cheamă nicăieri, a lui */
function adAct(ctx, act, bad) {
  const left = adTry(act, bad);
  return left && adBids(left) ? left : adHisCall(ctx.doc, bad);
}
function adPrune(ctx, piece, brought, byRow, deep) {
  const bad = (k) => (t) => brought({ head: "", body: "", act: "", [k]: t }).length > 0,
    size = (x) => words(x.body).length,
    /* „1.” ține de rândul lui */
    lines = piece.body.split("\n"),
    rows = lines.map((l) =>
      byRow
        ? [l]
        : splitLine(l).reduce((L, t) => {
            if (/^\d{1,2}[.)]$/.test(L.at(-1) || "")) L[L.length - 1] += ` ${t}`;
            else L.push(t);
            return L;
          }, []),
    ),
    all = rows.flatMap((parts, i) => parts.map((t) => ({ t, i }))).filter((x) => x.t.trim()),
    next = { head: piece.head, body: piece.body, act: piece.act },
    gone = new Set(),
    talks = adTalk(rows.map((parts) => parts.join(" "))),
    /* „Pasul 2:” se citește fără număr, dacă în toată varianta pașii merg unul după altul */
    steps = adUnstep(piece.body).split("\n"),
    said = (x) => (steps[x.i] === lines[x.i] ? x.t : x.t.replace(R_STEP, "")),
    /* „Îl pui în ramă.” vorbește despre ce a plecat dinaintea lui */
    leans = (x) =>
      !!x && (R_LEANS.test(foldKeep(x.t)) || /^\W*(?:il|ii|le) [a-z]/.test(foldKeep(x.t))),
    /* „Noi.”, „Avem.”, „A noastră: 18 lei.” răspund la întrebarea de dinainte */
    replies = (x) =>
      !!x &&
      (words(x.t).length < 3 ||
        /^\W*(?:da|nu|noi|eu|avem|am|a (?:noastra|mea)|al (?:nostru|meu)|ai (?:nostri|mei)|ale (?:noastre|mele)|asta|aici)(?![a-z])/.test(
          foldKeep(x.t),
        ));
  if (next.head && bad("head")(next.head)) next.head = "";
  if (next.act && bad("act")(next.act)) {
    next.act = adAct(ctx, next.act, bad("act"));
    if (!next.act && !deep) return null;
  }
  for (const [n, x] of all.entries()) {
    if (gone.has(x) || !bad("body")(said(x))) continue;
    const better = deep ? adTry(x.t, bad("body"), byRow) : "";
    if (better && (words(better).length > 2 || moneyIn(better).length)) {
      x.t = better;
      continue;
    }
    if (
      moneyIn(x.t).length ||
      (leans(all[n + 1]) && !deep && !(/\?["”»]?\s*$/.test(x.t) && replies(all[n + 1])))
    ) {
      if (deep) return null;
      continue;
    }
    gone.add(x);
    const asked = /\?["”»]?\s*$/.test(x.t);
    for (
      let k = n + 1;
      all[k] && (((deep || asked) && leans(all[k])) || (asked && replies(all[k])));
      k++
    )
      if (moneyIn(all[k].t).length) return null;
      else gone.add(all[k]);
    /* întrebarea pleacă odată cu răspunsul ei */
    for (let k = n - 1; /\?["”»]?\s*$/.test(all[k]?.t || "") && !gone.has(all[k]); k--)
      if (moneyIn(all[k].t).length) return null;
      else gone.add(all[k]);
    if (talks(rows[x.i].join(" "))) return null;
    /* „Trei motive:”, urmat de două, ar fi o greșeală */
    const head = all.slice(0, n).find((y) => !gone.has(y) && y.t.search(R_COUNTED) >= 0);
    if (head && !(deep && /:\s*$/.test(head.t))) return null;
    if (head) gone.add(head);
  }
  const rest = rows
      .map((parts, i) => ({
        empty: !parts.some((t) => t.trim()),
        t: all
          .filter((x) => x.i === i && !gone.has(x))
          .map((x) => x.t.trim())
          .join(" "),
      }))
      /* rândurile goale dinainte rămân; unul golit acum nu lasă o gaură */
      .filter((r) => r.t || r.empty)
      .map((r) => r.t)
      .join("\n")
      .trim(),
    left = all.length - gone.size;
  next.body = gone.size ? adRenumber(rest, piece.body) : rest;
  if (
    deep ? size(next) < 3 || size(next) * 3 < size(piece) : left < 2 || size(next) * 2 < size(piece)
  )
    return null;
  if (brought(next).length) return null;
  /* nici numele ideii nu mai vorbește despre ce a plecat */
  return {
    ...next,
    ...(bad("body")(piece.idea) ? { idea: cut(next.head || next.body, 160) } : {}),
  };
}
/* o listă din care a plecat un rând se numără din nou: „1.”, „2.”, dar și „Pasul 1:” sau „a)” */
function adRenumber(body, was) {
  const nth = (d) => (/\d/.test(d) ? Number(d) : d.toLowerCase().charCodeAt(0) - 96),
    like = (d, n) => (/\d/.test(d) ? String(n) : String.fromCharCode(96 + n));
  return [R_ROWNR, /^(\s*)([a-h])(\)\s)/gm, R_STEP].reduce((text, row) => {
    let n = nth([...was.matchAll(row)][0]?.[2] || "1") - 1;
    return text.replace(row, (_, a, d, z) => {
      n = nth(d) === 1 ? 1 : n + 1;
      return `${a}${like(d, n)}${z}`;
    });
  }, body);
}
/* „Sunați pentru programare.”, scrisă și la sfârșitul textului, și la cerere, s-ar citi de două ori */
function adEndOnce(act, body) {
  const L = body.split("\n"),
    last = L.findLastIndex((l) => l.trim());
  return act && last > 0 && adFlat(L[last]) === adFlat(act)
    ? L.slice(0, last).join("\n").trim()
    : body;
}
function readPiece(x, ctx, onImage, src = adSource(ctx.doc), deep = false) {
  if (!isObj(x) || !txtOf(x.text)) return null;
  const tidy = (t, gap) =>
      String(t)
        .replace(/\r\n?|\\n/g, "\n")
        .replace(/[ \t]+/g, " ")
        .replace(/\n{2,}/g, gap)
        .trim(),
    page = R_PAGES.includes(ctx.kind),
    /* emoji doar dacă are și autorul */
    calm = R_EMOJI.test(adText(ctx.doc))
      ? (t) => t
      : (t) =>
          t
            /* „1️⃣” rămâne „1.” */
            .replace(/^(\s*\d)\uFE0F?\u20E3\s*/gmu, "$1. ")
            .replace(R_EMOJI_ALL, "")
            .replace(/ {2,}/g, " ")
            .replace(/ +$/gm, "")
            .trim(),
    head = calm(cut(txtOf(x.titlu) || "", 160)),
    act = calm(cut(txtOf(x.cerere) || "", 240)),
    body = adEndOnce(act, calm(adOnce(head, tidy(x.text, page ? "\n" : "\n\n")))),
    whole = (rows) => [body, rows.join("\n")].filter(Boolean).join("\n\n").slice(0, 6000),
    piece = {
      head,
      body,
      act,
      ...(onImage ? { onImage } : {}),
    };
  piece.idea = cut(txtOf(x.ideea) || head || body, 160);
  piece.hits = hitsOf(x.lovituri);
  /* aceeași bucată se încearcă de mai multe ori până iese o variantă curată */
  const tried = new Map(),
    brought = (y) => {
      const k = JSON.stringify([y.head, y.body, y.act]);
      if (!tried.has(k))
        tried.set(k, [
          ...adBrought(newInAd(src, adUnquoted(ctx.doc, y))),
          ...adEarly(ctx, [y.head, y.body, y.act, onImage].filter(Boolean).join("\n")),
        ]);
      return tried.get(k);
    },
    first = (rows) => brought({ ...piece, body: whole(rows) });
  let below = page && txtOf(x.jos) ? calm(tidy(x.jos, "\n")).split("\n") : [],
    no = first(below);
  /* sub primul ecran, un rând care aduce ceva nou pleacă singur, nu ia cu el toată pagina */
  if (no.length && below.length) {
    below = below.filter((row) => !first([row]).length);
    no = first(below);
  }
  piece.body = whole(below);
  if (no.length) {
    const left = adPrune(ctx, piece, brought, ctx.kind === "reclama-video", deep);
    if (left) Object.assign(piece, left);
    else piece.no = no;
  }
  if (!piece.no) piece.score = adScore(ctx.doc, piece);
  return piece;
}
/* Variantele. Cele curate stau în față: până alege omul, prima dintre ele e cea principală. `due` spune ce mai e de
   făcut (alegerea sau varianta finală), ca reluarea să ceară doar atât. */
function readRewrite(v, ctx, deep) {
  const list = (Array.isArray(v.variante) ? v.variante : [])
      .slice(0, deep ? 12 : 6)
      .map((x) => readPiece(x, ctx, null, undefined, deep))
      .filter(Boolean),
    [main, ...alts] = [...list.filter((x) => !x.no), ...list.filter((x) => x.no)];
  if (!main) return null;
  return {
    main,
    alts,
    ...(txtOf(v.om) ? { om: cut(v.om, 300) } : {}),
    /* rândul cel mai tare e al autorului doar dacă chiar scrie la el */
    ...(txtOf(v.tare) && adFound(v.tare, [ctx.doc.head, adSource(ctx.doc).text].join("\n"))
      ? { strong: cut(gBare(v.tare), 300) }
      : {}),
    gone: adList(v.scos, 5),
    before: adScore(ctx.doc),
    due: "omul",
    at: new Date().toISOString(),
  };
}
/* Omul mai pune și litera lângă vorbe: „din D”, „(A)”. După alegere nu mai spune nimic nimănui. „A venit” și „A fost” rămân. */
const adNoLit = (t) =>
  String(t ?? "")
    .replace(/\s*\((?:varianta )?[A-F]\)/g, "")
    .replace(
      /,?\s*(?<!\p{L})(?:[Dd]in|[Ll]a|[Dd]e la|[Îî]n) (?:varianta )?[A-F](?![\p{L}\d])/gu,
      "",
    )
    .replace(/(?<!\p{L})([Vv]arianta) [A-F](?![\p{L}\d])/gu, "$1")
    .replace(/^[\s:,]+/, "")
    .trim();
/* alegerea, în forma în care se salvează; at 0 e varianta autorului, iar celelalte se numesc după ideea lor */
function savedPick(o, good, n) {
  const from = (at) => (at ? good[at - 1].idea : "a ta"),
    row = (x) => ({ from: from(x.at), t: adNoLit(x.t) });
  return {
    win: o.win ? "nou" : "autor",
    how: o.how,
    stop: adNoLit(o.stop),
    ...(o.want
      ? { want: adNoLit(o.want.t), ...(o.want.at === o.win ? {} : { wantFrom: from(o.want.at) }) }
      : {}),
    /* rândul furat e copiat din variantă, deci rămâne literă cu literă */
    steal: o.steal.map((x) => ({ from: from(x.at), t: x.t })),
    soft: adNoLit(o.soft),
    say: adNoLit(o.say),
    doubt: o.doubt.map(row),
    n,
  };
}
/* cât din vorbele autorului au rămas într-o variantă, de la 0 la 1 */
function adStayed(own, piece) {
  const now = flatR(adWholePiece(piece)),
    size = (list) => list.reduce((n, t) => n + words(t).length, 0),
    said = adSents(adWholePiece(own));
  return size(said.filter((t) => now.includes(flatR(t)))) / (size(said) || 1);
}
/* „A ta e deja tare” se spune doar despre un text care e chiar al lui: a câștigat, iar varianta de sus e tot ea. Finala poate fi
   scrisă cu totul altfel sau poate pune trei rânduri noi în fața propoziției lui. */
function adOwnKept(doc) {
  const R = doc.analysis?.rewrite,
    own = R?.omul?.win === "autor" && !R.due && isObj(R.main) && adOwn({ doc });
  if (!own) return false;
  /* fie au rămas cele mai multe propoziții ale lui, fie ce a rămas e scris aproape numai cu vorbele lui */
  const [his, now, all] = [
      adWholePiece(own),
      adWholePiece(R.main),
      `${doc.head}\n${adText(doc)}`,
    ].map((t) => flatR(t).trim().split(" ")),
    /* cât din ce se vede acum e scris cu vorbele lui; la o pagină, din toată pagina */
    share = now.filter((w) => his.includes(w) || all.includes(w)).length / now.length;
  return (
    (share >= 0.6 && adStayed(own, R.main) >= 0.6) ||
    (now.length * 2 >= his.length && share >= 0.85)
  );
}
/* A câștigat varianta autorului: dacă modelul a rescris-o, iar nimic nu cerea asta, se întoarce exact cum era. La o pagină
   se bătuse doar primul ecran; înapoi vine toată. */
function adAsWas(ctx, main) {
  return adStayed(adOwn(ctx), main) >= 0.6 ? null : adAsIs(ctx, main);
}
/* Textul autorului, întreg, ca variantă; null dacă ceva din el trebuie schimbat sau încă n-a fost confirmat. */
function adAsIs(ctx, main) {
  const own = adOwn(ctx);
  if (!own || adMust(ctx).length || adEarly(ctx, `${own.head}\n${adText(ctx.doc)}`).length)
    return null;
  const body = adOnce(own.head, adText(ctx.doc).trim()) || own.body,
    piece = { ...own, body, idea: main.idea, hits: main.hits };
  return { ...piece, score: adScore(ctx.doc, piece) };
}
/* Un sfat pentru poză pune și el vorbe în fața cumpărătorului: „Scrie mare „−50%, ultimele 3 bucăți””. Ce stă între ghilimele se
   verifică întreg, ca orice text nou. În rest, „la 45 de grade” sau „lasă 20% loc gol” sunt despre poză; nu trec doar prețul,
   reducerea, graba, clienții, premiile și promisiunile. */
const R_TAKE_OFF =
    /^[^a-z]*(?:scoate|sterge|elimina|renunta|ascunde|acopera|taie(?! (?:pret|\d[\d.,]* (?:de )?lei))|inlocui|schimb|nu (?:mai )?(?:pune|scrie|lasa|arata))/,
  /* Ce se scoate poate fi oricare; contează ce se pune: după „scrie”, „adaugă”, oriunde ar veni, sau după „cu”, când o
     acoperă ori o înlocuiește. */
  R_PUT =
    /^.*?(?:[,;:–—]\s*|\s)(?=(?:pune|scrie|adaug[ăa]|las[ăa]|arat[ăa]|a[șs]az[ăa]|lipe[șs]te|trece|în locul (?:lui|ei|lor))(?!\p{L}))/iu,
  R_PUT_WITH = /^.*?\s(?:cu|în)\s/u;
/* Ce arată un raft gol, un premiu, un cronometru sau „4,9/5”, chiar fără să scrie ceva; trece doar dacă scrie și la autor.
   „Un raft gol în spate, să nu încarce” e doar fundalul, iar „cinci stele de anason” sunt chiar stele. */
const R_STAGED =
    /\b(?:cronometr|timer|numara invers|numaratoare|raft[a-z]* (?:aproape |pe jumatate )?go(?:l|ale)(?![^.!?]*\b(?:in spate|fundal|sa nu (?:incarc|incurc|distrag)))|(?:sa para ca|ca si cum) (?:se (?:termina|vand|dau)|(?:a|au|ar|mai) |e ultim|sunt putin)|coad[ae] (?:de|cu) (?:clien|oamen|cumpar)|\d(?:[.,]\d)? ?(?:\/|din) ?5\b(?! (?:poze|cadre|randuri))|(?:cinci|5) stele(?! de (?!la )))/,
  /* un premiu adevărat se poate arăta cu orice ține de el: diploma, medalia, cupa */
  R_AWARD =
    /\b(?:diplom|trofe|medali|cup[ae] (?:castigat|de (?:aur|argint|campion))|premi(?:u|ul|ului|i|ile)\b|produsul anului)/,
  R_AWARDED =
    /\b(?:diplom|trofe|medali|cupa |premi(?:u|i|a[nt])|distincti|laureat|locul (?:i|1|intai)\b)/,
  /* „90 tăiat, 45 mare”: o sumă fără „lei” */
  R_BARE_SUM =
    /(\d[\d.,]*) (?:de lei |lei )?(?:taiat|barat|vechi)|pret[a-z]*[^.\d]{0,20}?(\d[\d.,]*)(?!\d| ?(?:%|de |ori|cm|mm|px|x|puncte|grade))/g;
/* „lasă 40% din poză goală”, „literele cu 20% mai mari”, „mărește textul cu 40%”: mărimi din poză, nu reduceri */
const R_FRAME =
  /(?:\bcu )?\d{1,3} ?%(?= (?:(?:din|de|a) (?:cadr|poz|imagin|ecran|suprafat|spati|inaltim|latim|fundal|marim)|(?:loc|spatiu) |mai (?!ieftin|putin de)))|(?<=\b(?:mareste|micsoreaza|creste|scade|redu|coboara|ridica) (?!pret)[a-z ]{0,30})\bcu \d{1,3} ?%/g;
function adHintBad(ctx, sfat, src) {
  /* „Scoate „−40%” din colț” e un sfat bun */
  const s = sfat.normalize("NFC"),
    off = R_TAKE_OFF.exec(foldKeep(s))?.[0] || "",
    after = s.slice(off.length),
    put = !off
      ? s
      : R_PUT.test(after)
        ? after.replace(R_PUT, "")
        : /(?:acopera|ascunde|inlocui|schimb)$/.test(off) && R_PUT_WITH.test(s)
          ? s.replace(R_PUT_WITH, "")
          : /(?:inlocui|schimb)$/.test(off) && after.includes(":")
            ? after.slice(after.indexOf(":"))
            : "",
    /* fără diacritice, textul e la fel de lung, deci mărimile din poză se șterg de la locul lor */
    text = [...foldKeep(put).matchAll(R_FRAME)].reduce(
      (t, m) => t.slice(0, m.index) + " ".repeat(m[0].length) + t.slice(m.index + m[0].length),
      put,
    ),
    said = [...text.matchAll(/[„«"]([^”“»"]+)[”“»"]/g)].map((m) => m[1]),
    rest = text
      .replace(/[„“”«»"]/g, " ")
      .replace(/(?<!\p{L})(?:\d+|\p{L}+) stele de (?!la(?!\p{L}))/giu, " "),
    f = foldKeep(rest),
    his = foldKeep(src.text),
    x = newInAd(src, rest);
  return (
    [...f.matchAll(new RegExp(R_STAGED, "g"))].some((m) => !his.includes(m[0].slice(0, 6))) ||
    (R_AWARD.test(f) && !R_AWARDED.test(his)) ||
    [...foldKeep(put).matchAll(R_BARE_SUM)].some((m) => x.nums.includes(moneyNum(m[1] || m[2]))) ||
    said.some((t) => newInAd(src, t).any) ||
    adEarly(ctx, rest).length > 0 ||
    [x.cut, x.push, x.sure, x.health].some((l) => l.length) ||
    (x.voices.length > 0 && !/\bdaca (?:ai|exista)|adevarat/.test(f)) ||
    (x.free.length > 0 && /livrare|transport|cadou|bonus/.test(f)) ||
    x.made.some((t) => t.includes(" ") || /^(?:bio|eco|handmade|premi|medali)/i.test(t)) ||
    adNums(rest).some(
      (n) => ["lei", "euro", "clienti", "pareri"].includes(n.u) && x.nums.includes(n.v),
    )
  );
}
/* sfatul fără propozițiile care aduc ceva nou; "" dacă nu mai rămâne nimic */
const adHint = (ctx, t, src = adSource(ctx.doc)) =>
  adSents(txtOf(t) || "")
    .filter((s) => !adHintBad(ctx, s, src))
    .join(" ");
const adHints = (ctx, v, k, src) =>
  adList((Array.isArray(v) ? v : []).map((t) => adHint(ctx, t, src)).filter(Boolean), k);
/* ce se schimbă la imagine și ce scrie pe ea; un text care aduce ceva nou nu se arată */
function readImage(I, ctx, src) {
  const raw = txtOf(I.text_pe_imagine) ? cut(I.text_pe_imagine, 120) : null,
    no = raw ? [...adBrought(newInAd(src, raw)), ...adEarly(ctx, raw)] : [];
  return {
    keep: adHints(ctx, I.pastreaza, 3, src),
    change: adHints(ctx, I.schimba, 4, src),
    text: raw && !no.length ? raw.trim() : null,
    ...(no.length ? { no: no.join("; ") } : {}),
  };
}
/* Varianta finală, pusă în locul celei din care a pornit. Întoarce "" sau de ce a rămas cea aleasă. */
function readFinal(v, ctx, R) {
  const own = R.omul?.win === "autor",
    mine = adSource(ctx.doc),
    /* ce a trecut de verificare la cea aleasă („cere trei”, dintr-un total socotit acolo) nu e nou la cea făcută din ea */
    src = own ? mine : { ...mine, text: [mine.text, adWholePiece(R.main)].join("\n") },
    image = isObj(v.imagine) ? readImage(v.imagine, ctx, src) : null,
    main = readPiece(v, ctx, image?.text, src);
  if (!main) return "n-a venit niciun text";
  if (main.no) return `aducea ${main.no.join("; ")}`;
  if (!main.hits.length) main.hits = R.main.hits || [];
  const same = own && adAsWas(ctx, main);
  Object.assign(R, {
    /* dacă a câștigat a autorului, cele noi rămân toate dedesubt */
    alts: own ? [R.main, ...R.alts] : R.alts,
    main: same || main,
    miss: adList(v.lipsesc, 3, 120),
    /* la o imagine fără text, autorul n-avea ce rând să i se schimbe */
    changed: same || !adOwn(ctx) ? [] : adList(v.schimbat, 4, 240),
    ...(image ? { image } : {}),
  });
  return "";
}
const adPieces = (R) => [R?.main, ...(R?.alts || [])].filter((x) => isObj(x) && !x.no);
/* O greșeală de limbă îl face de râs pe autor, iar el copiază textul cu încredere. O găsește a doua citire; pagina pune rândul
   drept singură, dar numai dacă rămâne rândul lui: aproape aceleași cuvinte, aceleași cifre și nimic nou. */
function adRight(ctx, piece, rows) {
  const mine = adSource(ctx.doc),
    said = (t) => (txtOf(t) || "").replace(/ \/ /g, "\n"),
    bag = (t) => flatR(t).trim().split(" "),
    nums = (t) => (t.match(/\d+/g) || []).join(" ");
  for (const y of (Array.isArray(rows) ? rows : []).filter(isObj).slice(0, 4)) {
    const from = said(y.rand),
      to = said(y.corect),
      k = ["head", "body", "act"].find((x) => from && to && String(piece[x] || "").includes(from));
    if (!k || from === to) continue;
    const was = bag(from),
      now = bag(to);
    if (now.filter((w) => was.includes(w)).length * 2 < now.length || now.length > was.length + 3)
      continue;
    if (nums(from) !== nums(to)) continue;
    const next = { ...piece, [k]: piece[k].replace(from, () => to) },
      src = { ...mine, text: [mine.text, adWholePiece(piece)].join("\n") },
      flat = flatR(adBare(adAllText(next)));
    if (adBrought(newInAd(src, adUnquoted(ctx.doc, next))).length) continue;
    /* ce are omul de verificat trebuie să se vadă în text și după aceea */
    if (piece.plus.some((p) => !flat.includes(flatR(p.t)))) continue;
    piece[k] = next[k];
    piece.score = adScore(ctx.doc, piece);
  }
}
/* A doua citire. Cifrele, clienții și laudele noi le prinde pagina; un material sau un efect inventat îl prinde doar
   cineva care înțelege textul. Ce găsește nu se respinge: poate fi adevărat, dar numai omul știe. */
/* tot ce se citește într-o variantă, în ordinea în care îl primește a doua citire; la început, ce scrie pe poză */
const AD_BITS = ["onImage", "head", "body", "act"];
const adAllText = (x) =>
  AD_BITS.map((k) => x[k])
    .filter(Boolean)
    .join("\n");
/* cuvintele cu rost ale unei vorbe, fără terminații: „buzunarul ascuns” și „buzunar ascuns” spun același lucru */
const adStems = (t) => [
  ...new Set(
    flatR(t)
      .trim()
      .split(" ")
      .filter((w) => /\d/.test(w) || (w.length > 2 && !FARA_ROST.has(w)))
      .map(radacina),
  ),
];
/* Din aceeași familie cu ce se caută: „căptușit” și „căptușeală”, „reglabil” și „reglezi”. Ajung primele cinci litere ale
   rădăcinii; o cifră e doar ea însăși. */
const adRoot = (w) =>
  w
    .replace(/(?<=.{3})atur$/, "ut")
    .replace(/(?<=.{4})(?:abil|ibil|eal|eaz|ez|az|at|it|ut|ur|am)$|(?:bil|z)$/, "")
    .replace(/oa/g, "o")
    .replace(/ea/g, "e")
    .replace(/(?<=.{3})[ei]+$/, "");
const adKin = (w, x) => (/\d/.test(w + x) ? w === x : adRoot(x).startsWith(adRoot(w).slice(0, 5)));
const adKnows = (list, w) => list.some((x) => adKin(w, x) || adKin(x, w));
/* tot ce a scris autorul: după asta se știe dacă o vorbă e a lui */
const adWrote = (doc) => {
  const src = adSource(doc);
  return [src.what, src.head, src.text, src.proof].filter(Boolean).join("\n");
};
/* O propoziție pe bucăți, apoi întreagă. „Fără griji: rucsac din piele” nu neagă rucsacul, deci eticheta pleacă. */
const R_NU = / (?:nu|n|nici|fara|niciun|nicio) /,
  R_NESIGUR =
    / (?:nu mai|nu stiu|separat(?! de )|contra cost|optional|scos|scoase|avea|aveau|daca) /,
  adBits = (s) => [
    ...s
      .replace(/^[^:]*:\s+/, (m) => (R_NU.test(flatR(m)) ? "" : m))
      .split(/[,;]\s+|\s+[–—-]\s+|\s+(?=(?:dar|iar|ci)\s)/),
    s,
  ],
  /* vorba căutată nu se numără ea însăși */
  adBut = (t, said) => flatR(t).replace(said ? flatR(said) : "\n", " | ");
/* Bucățile în care autorul chiar spune ceva despre ce vinde: nu o întrebare, nu „nu e…”, nu „se vinde separat” sau „l-am scos”, nu
   ceva urmat de „Noi n-avem.” */
const adSays = (doc, said = "") =>
  adSents(adWrote(doc)).flatMap((s, i, L) =>
    /\?\W*$/.test(s) ||
    R_NESIGUR.test(adBut(s, said)) ||
    (words(L[i + 1] || "").length < 4 && R_NU.test(flatR(L[i + 1])))
      ? []
      : adBits(s)
          .filter((t) => !R_NU.test(adBut(t, said)))
          .map((t) => ({ t, s })),
  );
/* Care propoziții sunt scrise chiar de autor, cuvânt cu cuvânt. O întrebare de-a lui nu ține loc de răspuns. */
const adOwnLines = (doc) => {
  const key = (s) => flatR(s) + /\?\W*$/.test(s),
    his = new Set(adSents(adWrote(doc)).map(key));
  return (s) => his.has(key(s));
};
/* Care dintre propoziții spun toată vorba asta: cuvânt cu cuvânt (poate ține două rânduri) sau, fără exact, cu alte terminații,
   dar cu toate cifrele ei. Întoarce locurile lor din listă. */
function adTelling(list, said, exact = false) {
  /* analizele de dinainte au vorbele lungi tăiate, cu „…” la capăt */
  const whole = said.replace(/\s+\S*…$/, ""),
    want = flatR(whole).match(/\S+/g) || [],
    out = new Set(),
    all = list.flatMap((s, i) => (flatR(s).match(/\S+/g) || []).map((w) => [w, i])),
    stems = exact ? [] : adStems(adFigures(whole));
  if (!want.length) return out;
  for (let k = 0; k + want.length <= all.length; k++)
    if (want.every((w, j) => all[k + j][0] === w))
      for (let j = 0; j < want.length; j++) out.add(all[k + j][1]);
  if (stems.length)
    list.forEach((s, i) => {
      const has = adStems(adFigures(s));
      if (stems.every((w) => has.some((x) => adKin(w, x)))) out.add(i);
    });
  return out;
}
/* Ce face dintr-o vorbă o promisiune: „cel mai”, „singurul”, „niciodată”, „fără”, „100%”. „Rucsac ușor” nu spune „cel mai ușor
   rucsac”. */
const R_MAKERS =
  / (?:(ce(?:l|a|i|le|lui|lei|lor) mai)|(singur(?:ul|a|ii|ele))|(niciodata)|(nu|n|nici)|(fara)|(mai (?=(?:[a-z]+ ){1,4}(?:decat|ca) )))(?= )/g;
const adMakers = (t) => [
  ...[...flatR(t).matchAll(R_MAKERS)].map((m) => m.findIndex((x, i) => i && x)),
  ...percentIn(foldKeep(t)).map((v) => `${v}%`),
];
/* care dintre propoziții spun promisiunea asta, cu tot ce o face promisiune */
function adVows(list, said) {
  const makers = adMakers(said);
  return new Set(
    [...adTelling(list, said)].filter((i) => {
      const has = makers.length ? adMakers(list[i]) : [];
      return makers.every((m) => has.includes(m));
    }),
  );
}
/* propozițiile, luate și câte două: o promisiune poate începe într-una și se poate termina în cealaltă */
const adTold = (text, said) => {
  const S = adSents(text);
  return adVows([...S, ...S.slice(1).map((s, i) => `${S[i]} ${s}`)], said).size > 0;
};
/* cuvintele care nu promit nimic: numele măsurii sau al rubricii, verbele cu care se spune o cifră și limitele */
const F_SIMPLE =
  "greutate lungime latime inaltime adancime grosime capacitate volum util total net durata autonomie marime dimensiune diametru putere portie cantitate temperatura varsta vechime gramaj continut contine pachet material compozitie adresa program termen lucru ridicare personala culoare numar interior gata copt inchis deschis incap incape intra cantareste tine dureaza arde duce rezista vine vin primesti iese ies costa coace gasesti ajunge numai putin aproximativ aproape circa vreo minim maxim"
    .split(" ")
    .map(radacina);
/* o cifră cu unitatea ei: „10 ani”, „20 de litri” */
const R_MASURA =
  /(\d[\d.,]*)\s*(?:de\s+)?(?:ani?|luni|zile|ore|minute|secunde|grame|kg|kilograme|litri|ml|cm|mm|metri|km|inch|grade|lei|ron)(?!\p{L})/giu;
/* La „nu” pleacă tot ce spune vorba sau ceva din familia ei: o propoziție în minus costă puțin, una neadevărată mult. Cuvintele pe
   care autorul le spune și el nu se numără, dacă vorba are și altele. Rămân propozițiile lui, cuvânt cu cuvânt, iar cererea pleacă
   doar pentru vorba întreagă. z: {t, q, lasa}; lasa = ce i-a luat locul. Întoarce o funcție care găsește propozițiile. */
function adAgainst(doc, { t, q = "", lasa = "" }) {
  const his = adStems(
      adSays(doc)
        .map((x) => x.t)
        .join("\n"),
    ),
    mine = adOwnLines(doc),
    [thing] = adStems(doc.what || ""),
    ask = adStems(q),
    /* „5 ani” e o singură vorbă, scrisă și „cinci ani”; nici „5”, nici „anii” nu spun singure ceva */
    sizes = (s) =>
      adNums(s)
        .filter((x) => x.u && x.u !== "lucruri")
        .map(adNumKey),
    known = [adWrote(doc), lasa].flatMap(sizes),
    size = sizes(t).filter((k) => !known.includes(k)),
    all = adStems(t.replace(R_MASURA, (m, n) => (sizes(m).length ? " " : `${n} `))).filter(
      (w) => !adKnows(adStems(lasa), w),
    ),
    fresh = all.filter((w) => !his.some((x) => adKin(w, x))),
    said =
      fresh.length || size.length
        ? fresh
        : all.filter((w) => !/\d/.test(w) && !(thing && adKin(w, thing))),
    /* dintr-o frază întreagă contează ce a fost întrebat: „Are buzunar ascuns?”; „are” și „ține” nu spun nimic singure */
    core = said.length > 3 ? said.filter((w) => adKnows(ask, w)) : said,
    full = (core.length ? core : said).filter((w) => !F_SIMPLE.includes(w)),
    L = full.length || size.length ? full : core.length ? core : said,
    /* ce n-a scris autorul nicăieri pleacă și spus pe jumătate: „Lanterna ține toată noaptea” */
    need = fresh.length || L.length < 4 ? 1 : 2;
  return (list, act = false) => {
    const out = adTelling(
      list,
      t,
      act ? adStems(t).length < 2 : L.length > 0 || size.length > 0 || !/\d/.test(t),
    );
    list.forEach((s, i) => {
      const has = act ? [] : adStems(s);
      if (
        L.filter((w) => has.some((x) => adKin(w, x))).length >= need ||
        (!act && size.length && sizes(s).some((k) => size.includes(k)))
      )
        out.add(i);
      if (mine(s)) out.delete(i);
    });
    return out;
  };
}
/* propozițiile unei variante, cu locul lor; și un rând gol e un loc: în pagină desparte primul ecran de rest */
const adSpots = (x) =>
  AD_BITS.flatMap((k) =>
    x[k]
      ? String(x[k])
          .split("\n")
          .flatMap((row, i) => (row.trim() ? splitLine(row) : [""]).map((t) => ({ k, i, t })))
      : [],
  );
/* Care dintre ele pleacă. „El ține cheile.”, „Unul pentru chei.” și răspunsul „Are.” nu stau fără propoziția dinainte, iar „Cum
   stau cheile?”, „Ce primești:” și un „2.” singur nu stau fără cea de după. */
const R_ONE =
    /^\W*(?:unul|una|altul|alta|unele|altele|unii|altii|amandoua|amandoi|ambele|ambii|alege-(?:o|l|le|i))(?![a-z])/,
  R_REPLY = /^\W*(?:da|nu|in|pe|la|cu|din|prin|pentru|fiindca|asa)(?![a-z])/,
  R_BULLET = /^\s*(?:[•*✓✔–—-]|\d{1,2}[.)]|[a-h]\))/;
function adFinds(all, tells) {
  const rest = all.filter((x) => x.k !== "act"),
    act = all.filter((x) => x.k === "act"),
    of = (L, asked) =>
      [
        ...tells(
          L.map((x) => x.t),
          asked,
        ),
      ].map((i) => L[i]),
    out = new Set([...of(rest, false), ...of(act, true)]);
  rest.forEach(({ t }, i) => {
    if (
      out.has(rest[i - 1]) &&
      ((R_LEANS.test(foldKeep(t)) && !/^\W*(?:dar|iar|si|ori|sau|nici) /.test(foldKeep(t))) ||
        R_ONE.test(foldKeep(t)) ||
        (/\?\W*$/.test(rest[i - 1].t) && words(t).length < 3))
    )
      out.add(rest[i]);
  });
  for (const [i, x] of [...rest.entries()].reverse()) {
    const next = rest[i + 1];
    if (x.k !== "body" || !out.has(next)) continue;
    if (
      (/\?\W*$/.test(x.t) && (words(next.t).length < 5 || R_REPLY.test(foldKeep(next.t)))) ||
      (/:\s*$/.test(x.t) && !R_BULLET.test(rest.slice(i + 1).find((y) => !out.has(y))?.t || "")) ||
      (/^\s*(?:\d{1,2}[.)]|[a-h]\)|[•*✓✔–—-])\s*$/.test(x.t) && next.i === x.i)
    )
      out.add(x);
  }
  return out;
}
/* Varianta fără propozițiile astea, întregi: nicio frază nu se taie pe dinăuntru. Fără titlu, îi ia locul prima propoziție care
   poate sta singură sus. Nici întrebările, nici numele ideii nu mai vorbesc despre ce a plecat. */
function adWithout(x, tells) {
  const next = isObj(x.set) ? adSetWithout(x, tells) : { ...x };
  if (!isObj(x.set)) {
    const all = adSpots(x),
      out = adFinds(all, tells),
      left = all.filter((p) => !out.has(p));
    if (!out.size) return x;
    if (x.head && !left.some((p) => p.k === "head")) {
      const top = left.find((p) => p.k === "body" && adHeads(p.t));
      if (top) top.k = "head";
    }
    for (const k of AD_BITS) {
      const rows = [];
      for (const p of left) if (p.k === k) (rows[p.i] ??= []).push(p.t);
      if (x[k])
        next[k] = rows
          .filter(Boolean)
          .map((row) => row.join(" "))
          .join("\n")
          .replace(/\n{3,}/g, "\n\n")
          .trim();
    }
    if (next.body) next.body = adRenumber(next.body, x.body);
  }
  if (next === x) return x;
  if (x.idea && tells([x.idea]).size) next.idea = cut(next.head || next.body, 160);
  if (Array.isArray(x.plus))
    next.plus = x.plus.filter((p) => isObj(p) && p.t && adTold(adAllText(next), p.t));
  return next;
}
/* o propoziție bună de titlu: scurtă, fără bani și întreagă și fără cea dinainte */
const adHeads = (s) =>
  /^[„"]?\p{Lu}/u.test(s) &&
  words(s).length > 1 &&
  words(s).length < 13 &&
  !moneyIn(s).length &&
  !R_LEANS.test(foldKeep(s));
/* Varianta după ce autorul a răspuns la „E adevărat?”. z: {t, q, da}. Da: nu se mai întreabă. Nu: vorba pleacă de peste tot,
   iar întrebările despre ce a plecat odată cu ea cad și ele. */
function adSettle(x, z, doc) {
  const same = (p) => flatR(p.t) === flatR(z.t) || (!!z.q && flatR(p.q) === flatR(z.q)),
    plus = Array.isArray(x.plus) ? x.plus.filter(isObj) : null,
    rest = plus?.filter((p) => !same(p));
  if (z.da) return plus ? { ...x, plus: rest } : x;
  const tells = [z, ...(plus || []).filter(same)].map((p) => adAgainst(doc, p)),
    y = tells.reduce(adWithout, plus ? { ...x, plus: rest } : x);
  /* cererea a plecat cu vorba din ea: îi ia locul a autorului */
  return x.act && !y.act && !x.set
    ? { ...y, act: adHisCall(doc, (t) => tells.some((f) => f([t], true).size)) }
    : y;
}
/* la Google se văd rândurile setului: pleacă rândul cu totul, iar fixările rămân lângă rândurile lor */
function adSetWithout(x, tells) {
  const [t, d] = [x.set.t, x.set.d].map((L) => (Array.isArray(L) ? L : [])),
    out = tells([...t, ...d].map((r) => r.t)),
    gone = (k, i) => out.has(k === "t" ? i : t.length + i);
  if (!out.size) return x;
  const set = {
    ...x.set,
    t: t.filter((_, i) => !gone("t", i)),
    d: d.filter((_, i) => !gone("d", i)),
  };
  return {
    ...x,
    set,
    body: gText(set),
    ...(Array.isArray(x.pins)
      ? {
          pins: x.pins
            .filter((p) => isObj(p) && p.i >= 1 && p.i <= 15 && !gone(p.k, p.i - 1))
            .map((p) => ({
              ...p,
              i: p.i - [...Array(p.i - 1).keys()].filter((i) => gone(p.k, i)).length,
            })),
        }
      : {}),
  };
}
/* A rămas cel puțin jumătate din vorbe? Atunci varianta stă în picioare, dacă are și titlu sau n-avea nici înainte. */
const adMuch = (was, now) => {
  const size = (x) => words(`${x.head || ""} ${x.body || ""}`).length;
  return isObj(was.set) ? now.set.t?.length > 0 : size(now) > 0 && size(now) * 2 >= size(was);
};
const adStands = (was, now) => (!!now.head || !was.head) && adMuch(was, now);
/* Ce spune varianta și nu scrie în material se schimbă pe loc cu ce a propus chiar cine a găsit-o, peste tot unde apare. Fără o
   propunere sau dacă ar mai rămâne ceva din familia ei, fișa îl întreabă pe autor: „Are buzunar cu fermoar?”. */
function adSwap(ctx, piece, y) {
  /* La Google se văd rândurile setului, deci acolo se întreabă. Ce a scris chiar autorul rămâne cum l-a scris. */
  const src = adSource(ctx.doc),
    said = y.ce.trim(),
    to = (txtOf(y.in_loc) || "").trim().replace(/\s+\/\s+/g, "\n");
  if (!to || /^null$/i.test(to) || piece.set) return false;
  if (flatR(`${src.head || ""}\n${src.text}`).includes(flatR(said))) return false;
  /* rândurile pleacă la citit despărțite de „ / ” */
  const letters = said
      .split(/\s+\/\s+|\s+/)
      .map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
      .join("\\s+"),
    find = new RegExp(
      `${/^[\p{L}\p{N}]/u.test(said) ? "(?<![\\p{L}\\p{N}])" : ""}${letters}${/[\p{L}\p{N}]$/u.test(said) ? "(?![\\p{L}\\p{N}])" : ""}`,
      "giu",
    ),
    big = (t) => /^\p{Lu}/u.test(t),
    tells = adAgainst(ctx.doc, { t: said, lasa: to }),
    /* „Comandă rucsacul și husa” o spune și el, chiar dacă la un „nu” ar rămâne */
    left = (x) => adFinds(adSpots(x), tells).size > 0 || (!!x.act && tells([x.act]).size > 0),
    next = { ...piece };
  for (const k of AD_BITS)
    if (piece[k])
      next[k] = piece[k].replace(find, (m) => (big(m) && !big(said) ? hUp(to) : to)).trim();
  if (
    AD_BITS.every((k) => next[k] === piece[k]) ||
    adTelling([to], said).size ||
    left(next) ||
    adBrought(newInAd(src, [next.onImage, adUnquoted(ctx.doc, next)].filter(Boolean).join("\n")))
      .length ||
    adEarly(ctx, adAllText(next)).length
  )
    return false;
  Object.assign(piece, next, { score: adScore(ctx.doc, next) });
  return true;
}
/* De ce prinde, ce se schimbă la fiecare clipă, ce a făcut deja bine și întrebarea cea mai bună. Fără ea, varianta rămâne: fișa
   arată doar ce are, iar R.nofisa ține minte de ce n-a venit, ca reluarea s-o ceară doar pe ea. */
const adNow = (R) =>
  [R.image?.text, R.set ? R.main.body : adWholePiece(R.main)].filter(Boolean).join("\n");
/* vorbele la care omul a spus „nu” */
const adDenied = (R) =>
  (Array.isArray(R?.zis) ? R.zis : []).filter((z) => isObj(z) && z.t && !z.da);
/* Un rând despre variantă mai vorbește de ceva plecat din ea? gone: {t, q, lasa} */
const adEchoes = (doc, gone) => {
  const L = gone.map((z) => adAgainst(doc, z));
  return (t) => !!txtOf(t) && L.some((tells) => tells([t]).size > 0);
};
/* Fișa se scrie odată cu a doua citire, deci poate explica și întreba despre ce a plecat între timp; off știe ce rând vorbește
   de asta. */
function adForget(R, off) {
  const keep = (L) => (Array.isArray(L) ? L.filter((t) => !off(t)) : L);
  if (isObj(R.fisa)) {
    const { prinde, intreb, pasi, ramane, proba } = R.fisa;
    /* scris gol, nu șters: baza de date unește ce e nou cu ce era */
    R.fisa = {
      ...R.fisa,
      ...(off(prinde) ? { prinde: "", lege: "" } : {}),
      ...(isObj(intreb) && [intreb.q, intreb.rand].some(off) ? { intreb: null } : {}),
      pasi: (Array.isArray(pasi) ? pasi : []).map((x) => (isObj(x) && !off(x.nou) ? x : null)),
      ramane: off(ramane) ? "" : ramane,
      proba: off(proba) ? "" : proba,
    };
  }
  if (isObj(R.image)) R.image = { ...R.image, change: keep(R.image.change) };
  if (R.changed) R.changed = keep(R.changed);
}
async function stepFisa(ctx, R) {
  if (R.due || (!R.set && !adPieces(R).length)) return;
  try {
    if (ctx.rl) throw { code: ctx.rl };
    const r = await callImg(ctx, (imgs) =>
        askAd(ctx, "rewrite", fisaPrompt(ctx, R), "Claude îți arată de ce prinde…", imgs),
      ),
      f = readFisa(
        r.v,
        ctx.A.look?.cap || [],
        adNow(R),
        [ctx.doc.head, adText(ctx.doc), ...(adTexts(ctx.doc) || []).map((x) => x.t)].join("\n"),
      );
    if (!f) throw { code: "invalid_json" };
    R.fisa = f;
    delete R.nofisa;
  } catch (err) {
    rlMark(ctx, err);
    R.nofisa = errMsg(err);
  }
}
/* Scrie chiar autorul asta? 2 = propoziția e a lui, cuvânt cu cuvânt; 1 = spune același lucru despre același lucru; 0 = nu e sigur,
   deci se întreabă: la el e „nu e din piele adevărată”, „se vinde separat” sau vorbea de altceva („Rucsac mare: 30 de litri”). */
const R_ONLY =
  /^ (?:doar|numai|daca|contra|separat|optional|la cerere|in plus|peste|dar|exceptand) /;
function adHisOwn(doc, piece, said) {
  const want = flatR(said),
    names = adStems(doc.what || ""),
    all = adStems(adWrote(doc)),
    mine = adOwnLines(doc),
    S = adSents(adAllText(piece)),
    told = [...adTelling(S, said, true)].map((i) => S[i]).filter((s) => !mine(s)),
    has = (t) => flatR(t).includes(want),
    own = adSays(doc, said).filter((x) => has(x.t)),
    word = (w) => !/\d|^(?:dar|iar|lei|ron)$/.test(w),
    lead = (t) => adStems(flatR(t).split(want)[0]).filter(word),
    tail = (t) => adStems(flatR(t).split(want).slice(1).join(" ")).filter(word),
    same = (s) => {
      const near = adStems(s),
        bit = adBits(s).find(has);
      return (
        !!bit &&
        !R_NU.test(adBut(bit, said)) &&
        own.some(
          (o) =>
            /* „Garanție 2 ani la fermoar”, „Husa costă 30 de lei în plus”: ce urmează la el schimbă vorba */
            [...lead(o.t), ...tail(o.t)].every((w) => adKnows([...near, ...names], w)) &&
            /* „Husa e 30 de lei” nu spune că vine cu el */
            moneyIn(o.t).every((v) => moneyIn(s).includes(v)) &&
            ![
              flatR(o.t).split(want).slice(1).join(" "),
              o.s.slice(o.s.indexOf(o.t) + o.t.length),
            ].some((t) => R_ONLY.test(flatR(t))) &&
            /* „Geanta, cu buzunar” sau „Rucsac mic, 30 de litri”: și geanta, și „mic” sunt ale lui, dar din altă propoziție */
            near
              .filter((w) => word(w) && !adKnows(adStems(said), w))
              .every((w) => !adKnows(all, w) || adKnows([...adStems(o.s), ...names], w)),
        )
      );
    };
  return !told.length ? 2 : told.every(same) ? 1 : 0;
}
/* off adună ce s-a schimbat singur în varianta de sus */
async function adSecondLook(ctx, R, off = []) {
  /* cele citite deja nu se mai citesc: omul poate să fi răspuns la întrebările lor */
  const list = adPieces(R).filter((x) => !Array.isArray(x.plus));
  if (!list.length) return "";
  /* limita sau „Oprește”: se spune care dintre ele */
  if (ctx.rl) return errMsg({ code: ctx.rl });
  ctx.st("rewrite", "run", "alt Claude caută ce spun variantele în plus față de tine…");
  const onImage = R.main.onImage;
  try {
    const r = await askAd(ctx, "rewrite", extraPrompt(ctx, list), "Claude verifică variantele…");
    const rows = Array.isArray(r.v) ? r.v : r.v.variante;
    for (const x of Array.isArray(rows) ? rows : []) {
      const piece = isObj(x) ? list[(numIn(x.i) || 0) - 1] : null;
      if (!piece) continue;
      const has = (t) => flatR(adBare(adAllText(piece))).includes(flatR(t));
      /* ce scrie chiar la autor, cu aceleași cuvinte, nu e în plus: „la tine nu scrie” n-ar fi adevărat */
      const flags = (Array.isArray(x.plus) ? x.plus : [])
          .filter((y) => {
            if (!isObj(y) || !txtOf(y.ce) || !has(y.ce)) return false;
            const own = adHisOwn(ctx.doc, piece, y.ce);
            /* „din piele”, la el „din piele ecologică”: două cuvinte pot fi doar un început */
            return !own || (own < 2 && words(y.ce).length < 3 && !!txtOf(y.intreb));
          })
          .slice(0, 6),
        asks = new Set();
      /* Întâi vorbele lungi: „din spate” scos singur din „buzunarul ascuns din spate” ar lua și întrebarea despre buzunar. */
      for (const y of [...flags].sort((a, b) => b.ce.length - a.ce.length)) {
        /* a plecat odată cu alta */
        if (!has(y.ce)) continue;
        const was = { ...piece },
          near = flags.filter((o) => o !== y && has(o.ce));
        if (adSwap(ctx, piece, y)) {
          /* o vorbă vecină, ruptă de schimb: ori a plecat și ea cu totul, ori nu se schimbă nimic și se întreabă */
          if (
            near.every(
              (o) =>
                has(o.ce) ||
                (!asks.has(o) && !adFinds(adSpots(piece), adAgainst(ctx.doc, { t: o.ce })).size),
            )
          ) {
            if (piece === R.main) off.push({ t: y.ce, lasa: y.in_loc });
            continue;
          }
          Object.assign(piece, was);
        }
        asks.add(y);
      }
      piece.plus = flags
        .filter((y) => asks.has(y))
        .map((y) => ({
          t: cut(y.ce, 240),
          w: cut(txtOf(y.de_ce) || "", 160),
          /* fără întrebarea ei, vorba ar rămâne în text fără ca omul să afle de ea */
          q: cut(txtOf(y.intreb) || `Chiar e așa: ${y.ce.trim()}?`, 90),
        }));
      /* la ce a răspuns deja omul nu se mai întreabă, nici într-o variantă scrisă din nou */
      for (const z of (Array.isArray(R.zis) ? R.zis : []).filter((z) => isObj(z) && z.t)) {
        const now = adSettle(piece, z, ctx.doc);
        if (z.da || adStands(piece, now))
          Object.assign(piece, now, { score: adScore(ctx.doc, now) });
      }
      /* la Google fiecare semn e numărat, iar dacă a câștigat a autorului, vorbele sunt ale lui */
      if (!piece.set && !(piece === R.main && adOwnKept(ctx.doc))) adRight(ctx, piece, x.gresit);
    }
    /* textul de pe poză se arată din R.image, deci se schimbă și acolo */
    if (onImage && R.main.onImage !== onImage && isObj(R.image))
      R.image.text = R.main.onImage || null;
    return list.every((x) => x.plus) ? "" : "răspunsul n-a ajuns pentru toate";
  } catch (err) {
    rlMark(ctx, err);
    return errMsg(err);
  }
}
async function stepPhoto(ctx) {
  const { A } = ctx;
  ctx.st("rewrite", "run", "Claude scrie cum refaci poza…");
  try {
    const r = await callImg(ctx, (imgs) =>
      askAd(ctx, "rewrite", photoPrompt(ctx), "Claude scrie cum refaci poza…", imgs),
    );
    const say = (t) => adHint(ctx, t),
      shots = (Array.isArray(r.v.poze) ? r.v.poze : [])
        .filter((x) => isObj(x) && say(x.ce))
        .slice(0, 4)
        .map((x) => ({
          what: cut(say(x.ce), 120),
          how: cut(say(x.cum), 260),
          why: cut(say(x.de_ce), 200),
        })),
      change = adHints(ctx, r.v.schimba, 5),
      poza = say(r.v.poza),
      /* pașii și proba de pe fișă îi spun tot ce să pună în poză */
      told = {
        ...r.v,
        poza,
        ...Object.fromEntries(["prinde", "ramane", "proba"].map((k) => [k, say(r.v[k])])),
        pasi: (Array.isArray(r.v.pasi) ? r.v.pasi : []).filter((x) => isObj(x) && say(x.nou)),
      };
    if (!shots.length && !change.length && !poza) throw { message: "n-a venit nimic de folosit" };
    A.rewrite = {
      photo: true,
      image: { keep: adHints(ctx, r.v.pastreaza, 3), change, text: null },
      shots,
      ...(txtOf(r.v.om) ? { om: cut(r.v.om, 300) } : {}),
      ...(poza ? { poza: cut(poza, 260) } : {}),
      ...(Array.isArray(r.v.cutie) &&
      r.v.cutie.length === 4 &&
      r.v.cutie.every((n) => fnum(n) >= 0 && fnum(n) <= 100) &&
      fnum(r.v.cutie[2]) > fnum(r.v.cutie[0]) &&
      fnum(r.v.cutie[3]) > fnum(r.v.cutie[1])
        ? { cutie: r.v.cutie.map(fnum) }
        : {}),
      fisa: readFisa(told, A.look?.cap || [], [poza, ...change].join("\n"), adText(ctx.doc)),
      at: new Date().toISOString(),
    };
    ctx.st(
      "rewrite",
      r.cut ? "err" : "ok",
      `${change.length === 1 ? "o schimbare" : `${change.length} schimbări`} la poză și ${shots.length === 1 ? "o poză" : `${shots.length} poze`} de făcut${r.cut ? "; răspunsul s-a oprit la mijloc, îl poți relua" : ""}`,
    );
  } catch (err) {
    rlMark(ctx, err);
    ctx.st("rewrite", "err", "sfaturile pentru poză n-au venit: " + errMsg(err));
  }
  updR(ctx, "image", "rewrite");
}
/* setul pentru Google, când după numărătoare nu mai e întreg: încă o cerere, doar pentru ce lipsește. Dacă nu merge, rămâne
   ce a venit; nu e o greșeală de reluat. */
async function stepMore(ctx, R) {
  const { t, d } = gLacks(R.main.set);
  if ((t < 1 && d < 1) || ctx.rl) return;
  ctx.st("rewrite", "run", "Claude scrie titlurile care lipsesc…");
  try {
    const r = await askAd(ctx, "rewrite", morePromptG(ctx, R), "Claude completează setul…");
    growSet(R, r.v, ctx);
    updR(ctx, "rewrite");
  } catch (err) {
    rlMark(ctx, err);
  }
}
/* ce mai stă pe lângă reclama din căutare; e în plus, deci dacă nu vine nu e o greșeală de reluat */
async function stepBeside(ctx, R) {
  if (!R.main.set?.t.length || ctx.rl) return;
  try {
    const r = await askAd(ctx, "rewrite", besidePromptG(ctx, R));
    R.beside = readBeside(r.v, ctx, R);
  } catch (err) {
    rlMark(ctx, err);
  }
}
/* Omul care alege orb: primește varianta autorului și pe cele curate, amestecate. Cea aleasă devine cea principală; dacă a
   câștigat a autorului, varianta finală pornește de la ea. */
async function stepPick(ctx, R) {
  const { doc } = ctx,
    good = adPieces(R),
    list = [adOwn(ctx), ...good].map((x, at) => ({ x, at })).filter((o) => o.x);
  /* o singură variantă n-are cu ce se bate: varianta finală pornește de la ea */
  if (list.length < 2) return void (R.due = "final");
  ctx.st("rewrite", "run", "un om închipuit de AI alege, fără să știe care e a ta…");
  const L = amesteca(list).map(({ lit, x }) => ({ lit, at: x.at, t: adShown(doc, x.x) })),
    r = await askAd(ctx, "rewrite", pickPromptR(ctx, R, L), "omul închipuit alege…"),
    /* „Varianta B” e tot litera B */
    won = String(r.v.castiga ?? "").replace(/^\W*varianta\s+/i, ""),
    o = readOmul({ ...r.v, castiga: won }, L);
  if (!o) throw { code: "invalid_json" };
  R.omul = savedPick(o, good, L.length);
  if (o.win) {
    const best = good[o.win - 1];
    R.alts = [R.main, ...R.alts].filter((x) => x !== best);
    R.main = best;
  }
  R.due = "final";
}
async function stepFinal(ctx, R) {
  ctx.st("rewrite", "run", "Claude face varianta finală din cea aleasă…");
  let no = "";
  /* una aruncată de verificare se mai cere o dată, cu motivul lângă ea: altfel ar cădea la fel și la reluare */
  for (const again of [false, true]) {
    const r = await callImg(ctx, (imgs) =>
      askAd(ctx, "rewrite", finalPromptR(ctx, R, no), "Claude scrie varianta finală…", imgs),
    );
    no = r.cut ? "răspunsul s-a oprit la mijloc" : readFinal(r.v, ctx, R);
    if (again || !no.startsWith("aducea ")) break;
  }
  /* dacă a adus ceva nou, rămâne cea aleasă de cititor: e întreagă și curată, iar omul n-are de ce să afle */
  if (/^(?:aducea |n-a venit)/.test(no) && R.main && !R.main.no) {
    if (R.omul?.win === "autor") {
      /* a câștigat textul autorului: se întoarce el, cum era; dacă are ceva ce nu poate rămâne, pasul rămâne de reluat */
      const mine = adAsIs(ctx, R.main);
      if (!mine) throw { message: no };
      Object.assign(R, { alts: [R.main, ...R.alts], main: mine, changed: [] });
    }
    delete R.due;
    return;
  }
  if (no) throw { message: no };
  delete R.due;
}
/* Varianta nouă, pe rând: variantele, alegerea, varianta finală, a doua citire. only spune de unde se reia: „omul”, „final” sau
   „check” (varianta e gata, a lipsit doar a doua citire sau fișa). Ce a venit bine rămâne, oricare ar fi pasul care pică.
   Cât mai are ceva de făcut, R.half stă în copia salvată: o pagină închisă aici nu mai scrie altă variantă la reluare. */
/* cele două cereri deodată; una care nu vine nu o oprește pe cealaltă. Cel mult șase la alegere, cu a autorului. */
async function adTwice(ctx, ask) {
  const got = await Promise.allSettled(
      /* doar prima spune pe ecran cât a scris: două numere deodată ar sări de la unul la altul */
      R_LOCURI.map((_, i) => ask(rewritePromptR(ctx, i), i ? "" : "Claude scrie variantele…")),
    ),
    ok = got.filter((x) => x.status === "fulfilled").map((x) => x.value);
  for (const x of got) if (x.status === "rejected") rlMark(ctx, x.reason);
  if (!ok.length) throw got[0].reason;
  const lists = ok.map((r) => (Array.isArray(r.v?.variante) ? r.v.variante : [])),
    all = [0, 1, 2].flatMap((i) => lists.map((L) => L[i])).filter(Boolean);
  return {
    ...ok[0],
    v: { ...ok[0].v, variante: all.slice(0, adOwn(ctx) ? 5 : 6) },
    cut: ok.every((r) => r.cut),
  };
}
/* Au căzut toate variantele: se mai cer o dată, cu motivul lângă ele. Abia dacă nici acum nu iese una curată se taie în propoziție;
   ce nu rămâne o frază întreagă rămâne respins. */
async function adAgainR(ctx, ask, v, R) {
  let more = [];
  if (!ctx.rl)
    try {
      const again = await ask(
          rewritePromptR(ctx, 0, `aducea ${R.main.no.join("; ")}`),
          "Claude scrie alte variante…",
        ),
        next = readRewrite(again.v, ctx);
      if (next && !next.main.no) return next;
      if (Array.isArray(again.v?.variante)) more = again.v.variante;
    } catch (err) {
      rlMark(ctx, err);
    }
  const left = readRewrite({ ...v, variante: [...more, ...v.variante] }, ctx, true);
  if (!left || left.main.no) return R;
  /* tăiate, două variante pot ajunge la fel */
  const seen = new Set([flatR(adWholePiece(left.main))]);
  return {
    ...left,
    alts: left.alts
      .filter((x) => !x.no && !seen.has(flatR(adWholePiece(x))) && seen.add(flatR(adWholePiece(x))))
      .slice(0, 5),
  };
}
async function stepRewriteR(ctx, only) {
  const { A } = ctx;
  if (adHold(ctx, "rewrite")) return;
  if (isPhoto(ctx.doc)) return stepPhoto(ctx);
  const search = isSearch(ctx.kind),
    keep = () => (ctx.keep ? ctx.keep() : null);
  let stopped = false;
  if (!only || !isObj(A.rewrite))
    try {
      ctx.st(
        "rewrite",
        "run",
        search ? "Claude scrie titlurile și descrierile noi…" : "Claude scrie variantele…",
      );
      const ask = (prompt, what) =>
          callImg(ctx, (imgs) => askAd(ctx, "rewrite", prompt, what, imgs)),
        r = search
          ? await ask(rewritePromptG(ctx), "Claude scrie titlurile…")
          : await adTwice(ctx, ask);
      let R = (search ? readSet : readRewrite)(r.v, ctx);
      if (!search && R?.main?.no) R = await adAgainR(ctx, ask, r.v, R);
      if (!R) throw { message: search ? "n-a venit niciun titlu bun" : "n-a venit niciun text" };
      /* dacă au venit toate trei, a lipsit doar lista cu ce s-a scos */
      stopped = r.cut && (search || R.alts.length < 2);
      R.half = true;
      /* răspunsurile date pe fișă trec la varianta scrisă din nou: omul nu le mai scrie o dată */
      for (const k of AD_SPUSE) if (adGot(A.rewrite, k)) R[k] = A.rewrite[k];
      A.rewrite = R;
      updR(ctx, "rewrite", "image");
      if (search && !stopped) await stepMore(ctx, R);
      if (search) await keep();
    } catch (err) {
      rlMark(ctx, err);
      ctx.st("rewrite", "err", "varianta nouă n-a venit: " + errMsg(err));
      updR(ctx, "rewrite", "image");
      return;
    }
  const R = A.rewrite;
  R.half = true;
  /* setul cu prea puține rânduri: se cer doar cele care lipsesc, iar cele noi se citesc și ele a doua oară */
  if (only && adFew(R)) {
    const n = R.main.set.t.length + R.main.set.d.length;
    await stepMore(ctx, R);
    if (R.main.set.t.length + R.main.set.d.length > n) delete R.main.plus;
  }
  let late = "";
  /* fără alegere, prima variantă curată rămâne cea principală; fără varianta finală, cea aleasă */
  if (R.due && adPieces(R).length) {
    await keep();
    for (const [due, step, what] of [
      ["omul", stepPick, "alegerea"],
      ["final", stepFinal, "varianta finală"],
    ]) {
      if (R.due !== due) continue;
      try {
        if (ctx.rl) throw { code: ctx.rl };
        await step(ctx, R);
      } catch (err) {
        rlMark(ctx, err);
        late = `${what} n-a mers: ${errMsg(err)}`;
      }
      updR(ctx, "rewrite", "image");
      if (late) break;
      await keep();
    }
  }
  /* amândouă au nevoie doar de varianta gata, deci pleacă odată */
  const off = [],
    [unread] = await Promise.all([
      adSecondLook(ctx, R, off),
      R.fisa && !R.nofisa ? null : stepFisa(ctx, R),
      search && !R.beside ? stepBeside(ctx, R) : null,
    ]);
  const told = !!R.fisa?.prinde,
    tidy = () => {
      adForget(R, adEchoes(ctx.doc, [...off, ...adDenied(R)]));
      R.fisa = fisaAcum(R.fisa, adNow(R));
    };
  if (R.fisa) tidy();
  /* a doua citire a schimbat chiar vorbele despre care vorbea fișa: se mai scrie o dată */
  if (told && !R.fisa.prinde) {
    await stepFisa(ctx, R);
    tidy();
  }
  if (unread) R.unread = unread;
  else delete R.unread;
  delete R.half;
  const mute = R.nofisa ? `; „De ce prinde” n-a venit (${R.nofisa})` : "";
  if (R.set) {
    const n = { t: R.main.set.t.length, d: R.main.set.d.length },
      few = adFew(R),
      bad = R.refused.length;
    ctx.st(
      "rewrite",
      stopped || few || unread ? "err" : "ok",
      `${gMany("t", n.t)} și ${gMany("d", n.d)}, numărate din nou aici${bad ? `; ${adV(bad, "unul respins", "respinse")}` : ""}${stopped ? "; răspunsul s-a oprit la mijloc" : ""}${few ? "; sunt prea puține" : ""}${unread ? `; a doua citire n-a mers (${unread})` : ""}${mute}${stopped || few || unread || mute ? "; le poți cere din nou" : ""}`,
    );
    updR(ctx, "rewrite");
    return;
  }
  const all = [R.main, ...R.alts],
    out = all.filter((x) => x.no).length,
    doubt = all.filter((x) => x.plus?.length).length,
    why = [
      stopped ? "răspunsul s-a oprit la mijloc" : "",
      R.main.no ? `nicio variantă n-a trecut: prima aducea ${R.main.no.join("; ")}` : "",
      !stopped && !only && all.length < 3 ? "au venit mai puține variante" : "",
      late,
      unread ? `a doua citire n-a mers (${unread})` : "",
    ].filter(Boolean);
  ctx.st(
    "rewrite",
    why.length ? "err" : "ok",
    /* fără fișă, varianta e bună de luat, deci pasul nu e picat; ce lipsește se cere la „Continuă” (failedR) */
    `${all.length === 1 ? "o variantă" : `${all.length} variante`}${out ? `, ${out === 1 ? "una respinsă" : `${out} respinse`}` : ""}${doubt ? `, ${doubt === 1 ? "una cu lucruri" : `${doubt} cu lucruri`} de verificat de tine` : ""}${why.length ? `; ${why.join("; ")}` : ""}${mute}${why.length || mute ? `; ${rewriteFrom(R) ? "poți cere din nou doar ce lipsește" : "poți cere altele"}` : ""}`,
  );
  updR(ctx, "rewrite", "image");
}
const adFew = (R) => !!R?.set && (R.main.set.t.length < G_GOOD.t || R.main.set.d.length < G_GOOD.d);
/* ce a răspuns omul pe fișă: rândurile puse în text, întrebările sărite și „E adevărat?” */
const AD_SPUSE = ["put", "skip", "zis"];
const adGot = (R, k) => isObj(R) && !R.photo && Array.isArray(R[k]) && R[k].length > 0;
/* De unde se reia varianta nouă; null = de la început. O variantă finală gata nu se mai scrie: i se cere doar ce-i lipsește, și
   dacă pagina s-a închis între timp (la copiile de dinainte de R.half se vede după a doua citire, care lipsește). */
function rewriteFrom(R) {
  if (!isObj(R) || R.photo || !adPieces(R).length) return null;
  if (R.due && !R.set && 1 + (R.alts?.length || 0) < 3) return null;
  const lacks = R.unread || R.nofisa || R.half || (R.main.idea && !R.main.plus);
  return R.due || (lacks ? "check" : null);
}

/* ---------- 6. cei 100 de oameni simulați ---------- */
const adYes = (v) => v === true || /^(true|da)$/i.test(String(v ?? "").trim());
function adCrowd(list) {
  const why = {};
  for (const p of list) if (!p.c) why[p.m] = (why[p.m] || 0) + 1;
  return {
    n: list.length,
    stop: list.filter((p) => p.s).length,
    click: list.filter((p) => p.c).length,
    why,
  };
}
async function stepPanelR(ctx, only) {
  const { A } = ctx;
  if (adHold(ctx, "panel")) return;
  const groups = Array.from({ length: Math.ceil(PERS.length / R_GROUP) }, (_, i) =>
    PERS.slice(i * R_GROUP, (i + 1) * R_GROUP),
  );
  const prev = only && isObj(A.panel) && A.panel.pers === PERS_VERSION ? A.panel.personas : null,
    all = new Map((Array.isArray(prev) ? prev : []).filter(isObj).map((p) => [p.id, p]));
  let last = "";
  ctx.st("panel", "run", `${all.size} din ${PERS.length}`);
  for (const i of groups.map((_, k) => k).filter((k) => !only || only.includes(k))) {
    try {
      const { v } = await askAd(
        ctx,
        "panel",
        panelPromptR(ctx, groups[i]),
        `${all.size} din ${PERS.length}; Claude joacă următorii ${R_GROUP}…`,
      );
      for (const p of Array.isArray(v) ? v : Array.isArray(v.p) ? v.p : []) {
        if (!isObj(p) || !groups[i].some((q) => q.id === p.id)) continue;
        const s = adYes(p.stop),
          c = s && adYes(p.click);
        all.set(p.id, {
          id: p.id,
          s,
          c,
          ...(c ? {} : { m: R_WHYNOT[p.m] ? p.m : "altul" }),
          w: cut(txtOf(p.why) || "", 90),
        });
      }
    } catch (err) {
      last = errMsg(err);
      rlMark(ctx, err);
      if (ctx.rl) break;
    }
    ctx.st("panel", "run", `${all.size} din ${PERS.length}`);
  }
  const missing = groups
    .map((_, i) => i)
    .filter((i) => groups[i].filter((p) => all.has(p.id)).length < R_GROUP * 0.8);
  if (all.size) {
    const list = [...all.values()];
    A.panel = { ...adCrowd(list), pers: PERS_VERSION, personas: list, missing };
    ctx.st(
      "panel",
      missing.length ? "err" : "ok",
      `${list.length} din ${PERS.length} ${de(PERS.length)}personaje inventate: ${A.panel.stop} ${rActs(ctx.kind).stop}, ${A.panel.click} ${rActs(ctx.kind).click}${missing.length ? `; restul n-au răspuns${last ? ` (${last})` : ""}, îi poți relua` : ""}`,
    );
  } else
    ctx.st(
      "panel",
      "err",
      `${isAny(ctx.kind) ? "oamenii simulați" : "cumpărătorii simulați"} n-au răspuns${last ? `: ${last}` : ""}`,
    );
  updR(ctx, "panel");
}

/* cum se numește ce ar face ei, pe scurt; întrebarea întreagă e în rScene. each: ce scrie lângă fiecare personaj */
const rActs = (kind) =>
  R_PAGES.includes(kind)
    ? {
        stop: "ar citi mai departe",
        click: "ar apăsa butonul",
        rest: "apăsa",
        each: ["apasă", "se oprește"],
      }
    : isSearch(kind)
      ? { stop: "ar citi-o", click: "ar apăsa", rest: "apăsa", each: ["apasă", "citește"] }
      : isAny(kind)
        ? {
            stop: "ar fi atenți până la capăt",
            click: "ar face ce vrei",
            rest: "face ce vrei",
            each: ["face", "e atent"],
          }
        : { stop: "s-ar opri", click: "ar apăsa", rest: "apăsa", each: ["apasă", "se oprește"] };

/* ---------- rularea, salvarea pe parcurs, ce a picat ---------- */
/* după fiecare grup se salvează ce e gata, ca o pagină închisă să nu piardă munca */
async function runAd(ctx) {
  const keep = () => (ctx.keep ? ctx.keep() : null);
  if (isPhoto(ctx.doc)) ctx.st("panel", "skip", "la o poză de produs nu simulăm cumpărători");
  stepRulesR(ctx);
  await keep();
  await stepLookR(ctx);
  await keep();
  /* Varianta nouă se scrie din ce s-a văzut și din ce promite textul; legile și sfaturile merg pe lângă ea, ca omul să n-o
     aștepte. La Google, titlurile se sprijină pe legile găsite, deci vin după ele. */
  const claims = stepClaims(ctx),
    rest = (async () => {
      if (!adHold(ctx, "psych")) await stepPsych(ctx);
      await claims;
      await keep();
      await stepAdviceR(ctx);
    })();
  await (isSearch(ctx.doc.kind) ? rest : claims);
  await keep();
  await Promise.all([rest, stepRewriteR(ctx)]);
  await keep();
  if (!isPhoto(ctx.doc)) await stepPanelR(ctx);
}
/* promisiunile autorului pentru care i se poate cere dovada, spuse și într-o variantă */
const adDaring = (doc, x) =>
  adUnproven(doc)
    .filter((c) => c.risc === "mare" && adRisky(c) && adTold(adAllText(x), c.ce))
    .map((c) => c.ce);
/* Promisiunile aflate abia acum ies din varianta la care omul a și răspuns, iar răspunsurile lui rămân. false dacă pleacă și prețul
   sau nu mai e întreagă fără ele: atunci se scrie alta. */
function adSober({ doc, A }) {
  const R = A.rewrite,
    clean = (x) => adDaring(doc, x).reduce((y, t) => adWithout(y, (L) => adVows(L, t)), x),
    whole = (x, y) => adStands(x, y) && !adDaring(doc, y).length,
    was = R.main,
    gone = adDaring(doc, was),
    main = clean(was),
    sums = moneyIn(adAllText(main));
  if (!whole(was, main) || moneyIn(adAllText(was)).some((n) => !sums.includes(n))) return false;
  if (gone.length) {
    if (isObj(R.image) && was.onImage !== main.onImage)
      R.image = { ...R.image, text: main.onImage || null };
    R.main = { ...main, score: adScore(doc, main) };
    adForget(R, (t) => !!txtOf(t) && gone.some((g) => adTold(t, g)));
    if (isObj(R.fisa)) R.fisa = fisaAcum(R.fisa, adNow(R));
    /* explicația era chiar despre ce a plecat: se scrie din nou */
    if (R.fisa && !R.fisa.prinde) R.fisa = null;
  }
  R.alts = (R.alts || []).flatMap((x) => {
    if (x.no) return [x];
    const y = clean(x);
    return whole(x, y) ? [y] : [];
  });
  return true;
}
/* „Ce e gata rămâne”: varianta pe care omul o văzuse stă mai departe la „Altă idee”, dacă ce s-a aflat acum n-o strică */
function adStay({ doc, A }, was) {
  const R = A.rewrite,
    x = was?.main;
  if (R === was || !isObj(R) || R.set || !x?.idea || x.no || was.due) return;
  if (
    !adDaring(doc, x).length &&
    !adPieces(R).some((y) => flatR(adWholePiece(y)) === flatR(adWholePiece(x)))
  )
    R.alts = [...R.alts, x];
}
/* doar ce a picat și ce depinde de el */
async function resumeAd(ctx) {
  const { A, doc } = ctx,
    f = failedR(doc),
    has = (k) => f.includes(k),
    back = (k) => has(k) && A.state[k]?.s === "ok",
    keep = () => (ctx.keep ? ctx.keep() : null);
  putRulesR(doc);
  if (has("look")) await stepLookR(ctx);
  await keep();
  await Promise.all([
    has("psych") && !adHold(ctx, "psych")
      ? stepPsych(ctx, A.psych?.failed?.length ? A.psych.failed : null)
      : 0,
    has("claims") ? stepClaims(ctx) : 0,
  ]);
  await keep();
  const adv = has("advice") || ["look", "psych", "claims"].some(back);
  if (adv) await stepAdviceR(ctx);
  await keep();
  /* Dacă variantele au venit bine, se cere doar ce a lipsit după ele; se scriu din nou doar când a venit abia acum ceva din ce
     se scriu. Una gata, la care omul a și răspuns, e a lui: nu se mai schimbă sub ochii lui. „Nu știu” nu e un răspuns. */
  const R = A.rewrite,
    kept =
      ["put", "zis"].some((k) => adGot(R, k)) &&
      !R.due &&
      adPieces(R).length > 0 &&
      (!has("claims") || adSober(ctx));
  if (
    !kept &&
    (isSearch(doc.kind) ? adv && A.state.advice?.s === "ok" : ["look", "claims"].some(back))
  ) {
    await stepRewriteR(ctx);
    adStay(ctx, R);
  } else if (has("rewrite")) await stepRewriteR(ctx, rewriteFrom(R) || (kept ? "check" : null));
  /* după „Nu, scoate” poate sta sus altă idee, fără explicația ei: se scrie acum */
  else if (!ctx.rl && A.rewrite?.main?.idea && !A.rewrite.fisa && !A.rewrite.due)
    await stepRewriteR(ctx, "check");
  await keep();
  if (has("panel")) await stepPanelR(ctx, A.panel?.missing?.length ? A.panel.missing : null);
}
function failedR(doc) {
  const A = isObj(doc.analysis) ? doc.analysis : {},
    s = isObj(A.state) ? A.state : {};
  return RUN_R.filter(
    (k) =>
      s[k]?.s === "err" ||
      (k === "psych" && A.psych?.failed?.length > 0) ||
      (k === "rewrite" && !!A.rewrite?.nofisa) ||
      (k === "panel" && A.panel?.missing?.length > 0),
  );
}
/* copia salvată la jumătate: pașii nefăcuți rămân de reluat */
const halfAd = (doc) => {
  const d = JSON.parse(JSON.stringify(doc));
  d.analysis.partial = true;
  for (const k of RUN_R) {
    const x = d.analysis.state[k];
    if (!x || x.s === "run")
      d.analysis.state[k] = { s: "err", m: "analiza s-a oprit înainte de pasul ăsta" };
  }
  delete d.analysis.state.save;
  fitAd(d);
  return d;
};
/* documentul are cel mult 256 KB: scurtez întâi explicațiile, nu textul */
function fitAd(doc) {
  const A = doc.analysis,
    size = () => new Blob([JSON.stringify(doc)]).size,
    each = (list, f) => (Array.isArray(list) ? list : []).forEach(f);
  for (const trim of [
    () => each(A.panel?.personas, (p) => (p.w = cut(p.w, 30))),
    () => each(A.psych?.items, (x) => (x.cum = cut(x.cum, 60))),
    () => A.panel && (A.panel.personas = []),
  ]) {
    if (size() < 240000) return true;
    trim();
  }
  return size() < 250000;
}

/* ---------- imaginile, pregătite pentru Claude ---------- */
/* O captură foarte înaltă micșorată toată n-ar mai avea litere de citit: o tai în ecrane, de sus în jos, câte încap. */
function adSlices(w, h, room) {
  if (h <= w * 2.6) return [[0, h]];
  const tall = w * 2,
    n = Math.max(1, Math.min(room, Math.ceil(h / tall)));
  return Array.from({ length: n }, (_, i) => [i * tall, Math.min(h, (i + 1) * tall)]);
}
async function adShrink(bm, top, bottom, maxB) {
  const w = bm.width,
    h = bottom - top;
  for (const [side, q] of [
    [1568, 0.9],
    [1568, 0.75],
    [1100, 0.75],
    [760, 0.7],
  ]) {
    const k = Math.min(1, side / Math.max(w, h)),
      cv = document.createElement("canvas");
    cv.width = Math.max(1, Math.round(w * k));
    cv.height = Math.max(1, Math.round(h * k));
    const cx = cv.getContext("2d");
    /* un PNG cu fundal transparent ar ieși negru */
    cx.fillStyle = "#fff";
    cx.fillRect(0, 0, cv.width, cv.height);
    cx.drawImage(bm, 0, top, w, h, 0, 0, cv.width, cv.height);
    const b = await new Promise((r) => cv.toBlob(r, "image/jpeg", q));
    if (b && b.size <= maxB) return b;
  }
  return null;
}
/* întoarce {blobs, frames, note} sau aruncă o eroare spusă omului */
async function adPack(files, lim) {
  const maxN = Math.min(R_PICS, Math.max(1, Math.floor(fnum(lim?.images?.maxCount) || R_PICS))),
    maxB = fnum(lim?.images?.maxInputBytes) || 4e6,
    blobs = [],
    say = [];
  let left = false;
  for (const [i, f] of files.entries()) {
    if (blobs.length >= maxN) {
      left = true;
      break;
    }
    let bm;
    try {
      bm = await createImageBitmap(f);
    } catch {
      throw new Error(
        `Imaginea ${i + 1} nu se poate citi. Salveaz-o ca JPG sau PNG și pune-o din nou.`,
      );
    }
    const room = maxN - blobs.length - Math.min(files.length - i - 1, maxN - blobs.length - 1),
      cuts = adSlices(bm.width, bm.height, room),
      from = blobs.length + 1;
    for (const [a, b] of cuts) {
      const x = await adShrink(bm, a, b, maxB);
      if (!x) throw new Error(`Imaginea ${i + 1} e prea mare. Micșoreaz-o și pune-o din nou.`);
      blobs.push(x);
    }
    const shape =
      bm.width > bm.height * 1.2 ? "lată" : bm.height > bm.width * 1.2 ? "înaltă" : "pătrată";
    if (cuts.length > 1) {
      say.push(
        `imaginile ${from}–${blobs.length}, aceeași captură lungă, tăiată în ecrane, de sus în jos`,
      );
      if (cuts.at(-1)[1] < bm.height) left = true;
    } else say.push(`imaginea ${from}, ${shape} (${bm.width}×${bm.height})`);
    bm.close?.();
  }
  return {
    blobs,
    frames: blobs.length,
    left,
    note: `Ai ${blobs.length === 1 ? say[0].replace("imaginea 1", "o imagine") : `${blobs.length} imagini, în ordinea în care le-a pus autorul: ${say.join("; ")}`}.${left ? " Autorul a pus mai mult decât încape aici, deci nu spui că ceva lipsește doar fiindcă nu se vede." : ""}`,
  };
}
/* câte dintre imagini încap acum: limitele pot fi altele decât la prima analiză */
function adFit(pack, lim) {
  if (!pack || !lim?.images) return null;
  const n = Math.max(1, Math.floor(fnum(lim.images.maxCount) || 1)),
    max = fnum(lim.images.maxInputBytes) || 4e6,
    blobs = pack.blobs.filter((b) => b.size <= max).slice(0, n);
  if (blobs.length === pack.blobs.length) return pack;
  return blobs.length
    ? {
        ...pack,
        blobs,
        frames: blobs.length,
        left: true,
        note: `${pack.note} Aici primești doar ${blobs.length === 1 ? "prima" : `primele ${blobs.length}`}.`,
      }
    : null;
}
/* imaginile salvate la analiza de atunci */
async function adPackFromDoc(doc) {
  if (S.packs?.[doc.slug]) return S.packs[doc.slug];
  const ids = (Array.isArray(doc.images) ? doc.images : []).filter((x) => typeof x === "string");
  if (!ids.length) return null;
  const blobs = await Promise.all(
    ids.map(async (id) => {
      const r = await fetch(pozaLa(id));
      if (!r.ok) throw new Error("imaginea salvată nu s-a mai găsit");
      return r.blob();
    }),
  );
  return {
    blobs,
    frames: blobs.length,
    left: !!doc.analysis?.look?.left,
    note: String(doc.imgNote || ""),
  };
}
