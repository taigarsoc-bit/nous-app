/* ---------- reclame, produse, poze și pagini: rezultatul, pe prima pagină ---------- */
const pendR = (doc, k, live) => pend(isObj(doc.analysis) ? doc.analysis : {}, k, live);
const upFirst = (t) => String(t ?? "").replace(/^\p{Ll}/u, (c) => c.toUpperCase());
/* „20 de lucruri”, dar „20 lipsesc”: „de” se pune doar înaintea unui nume */
const adN = (n, one, many) => (n === 1 ? one : `${n} ${de(n)}${many}`);
const adV = (n, one, many) => (n === 1 ? one : `${n} ${many}`);
/* unde e propoziția: titlul mare se numără separat de text, cum îl vede omul */
function adAt(doc, p) {
  const heads = adSents(doc.head).length;
  return p <= heads ? "titlul mare" : `propoziția ${p - heads}`;
}
const adTag = (t) =>
  /^(lege|regulă)/.test(t)
    ? "law"
    : /^promisiune/.test(t)
      ? "bad"
      : /efect mic|practic|orientare/.test(t)
        ? "semn"
        : /^studiu|ține/.test(t)
          ? "ok"
          : "";
/* se poate schimba de aici: nu e o analiză veche, iar omul are voie să scrie în bază */
const adMine = (doc) => !doc.old && !(S.db && !S.canEdit);
const adRulesOf = (doc) =>
  (Array.isArray(doc.analysis?.rules) ? doc.analysis.rules : []).filter(
    (r) => isObj(r) && R_META[r.id],
  );

/* ---------- se poate publica? ---------- */
const adStops = (doc) => adRulesOf(doc).filter((r) => r.stop && !r.ok && adCounts(r));
/* Sfatul care repară chiar ce oprește publicarea se arată lângă regula lui, nu încă o dată mai jos. */
function adFixes(doc) {
  const L = Array.isArray(doc.analysis?.advice) ? doc.analysis.advice.filter(isObj) : [];
  return new Map(
    adStops(doc)
      .map((r) => [r.id, L.find((a) => a.on === r.id)])
      .filter(([, a]) => a),
  );
}
/* bifa uitată în formular se pune chiar aici, fără o analiză nouă */
function adTickHtml(doc, k, live) {
  if (live || !adMine(doc)) return "";
  return `<label class="tick"><input type="checkbox" data-ad-tick="${k}" data-slug="${esc(doc.slug)}"><span>${esc(R_CONFIRM[k])}.</span></label>`;
}
/* reparația din tabel apare doar dacă nu există deja o propoziție gata scrisă */
function adStopItem(doc, r, { fix, mixed, live }) {
  const M = R_META[r.id],
    judged = M.by === "judecat",
    more = adFix(r),
    k = live ? null : adTick(doc, r.id),
    ev = adLaw(r).ev;
  return `<li><b>${esc(M.bad)}</b>${mixed && ev !== "lege" ? ` <span class="tag">${esc(ev)}</span>` : ""}<div>${esc(upFirst(adDot(r.detail)))}${judged ? ' <span class="small">(citit de Claude)</span>' : ""}</div>${fix?.rewrite ? `<div><b>Mai bine:</b> ${esc(fix.rewrite)}</div>` : more ? `<div>${esc(more)}</div>` : ""}${k ? adTickHtml(doc, k, live) : ""}</li>`;
}
function adStopBox(doc, live) {
  const bad = adStops(doc),
    law = bad.filter((r) => adLaw(r).ev === "lege").length,
    mixed = law > 0 && law < bad.length,
    from = mixed ? "lege sau de regula platformei" : law ? "lege" : "regula platformei",
    fixes = adFixes(doc);
  return `<div class="gate bad"><h3>Nu o publica așa: ${adN(bad.length, "un lucru", "lucruri")} de reparat întâi</h3><p class="small">${bad.length === 1 ? "Ține" : "Țin"} de ${from}. E o listă de verificat, nu sfat juridic.</p><ol>${bad.map((r) => adStopItem(doc, r, { fix: fixes.get(r.id), mixed, live })).join("")}</ol></div>`;
}
/* Ce știe doar omul. Nu e o greșeală cât timp n-a răspuns, dar fără răspuns nu se publică. */
function secAsks(doc, live) {
  const L = live ? [] : adRulesOf(doc).filter((r) => r.asks);
  if (!L.length) return "";
  const why = (r) =>
    r.asks === "oameni" && doc.analysis?.look?.people
      ? "Se vede un om în imagine. Un om făcut cu AI nu se dă drept client."
      : r.detail.startsWith("„")
        ? `Ai scris ${r.detail.split(":")[0]}.`
        : "";
  const row = (r) =>
    `${why(r) ? `<div class="small">${esc(why(r))}</div>` : ""}${adTickHtml(doc, r.asks, live) || `<div>${esc(R_CONFIRM[r.asks])}.</div>`}`;
  return `<div class="gate ask"><b>${L.length === 1 ? "Un lucru îl știi" : `${L.length} ${de(L.length)}lucruri le știi`} doar tu. Bifează ce e adevărat:</b>${L.map(row).join("")}<div class="small">Ce nu e adevărat repari sau scoți înainte să publici.</div></div>`;
}
function secGate(doc, live) {
  const law = adRulesOf(doc).filter((r) => r.stop && !r.na),
    open = law.filter((r) => r.un);
  const asks = secAsks(doc, live);
  if (adStops(doc).length) return adStopBox(doc, live) + asks;
  /* cât timp nu s-au citit toate, nu spun că e în regulă */
  if (live || !law.length) return asks;
  if (open.length)
    return `<div class="gate ask"><b>Din ce s-a putut verifica, nimic nu o oprește.</b><div>N-au fost verificate: ${esc(open.map((r) => R_META[r.id].name).join("; "))}.${FARA() ? " Uită-te tu la ele înainte să publici." : ""}</div></div>${asks}`;
  if (asks) return asks;
  return `<div class="gate good"><b>Nu încalcă nicio regulă de lege sau de platformă dintre cele pe care le verificăm aici.</b><div class="small">E o listă de verificat, nu sfat juridic.</div></div>`;
}
function secScoreR(doc, live) {
  const A = isObj(doc.analysis) ? doc.analysis : {};
  if (!Array.isArray(A.rules)) return pendR(doc, "rules", live);
  const R = adRulesOf(doc),
    na = R.filter((r) => r.na).length,
    un = R.filter((r) => r.un).length,
    asks = R.filter((r) => r.asks).length;
  if (!A.rulesTotal) return `<p class="small">Nicio regulă nu s-a putut verifica încă.</p>`;
  const more = [
    na ? adV(na, "una nu se potrivește aici", "nu se potrivesc aici") : "",
    un ? adV(un, "una n-a putut fi verificată", "n-au putut fi verificate") : "",
    asks ? adV(asks, "una așteaptă răspunsul tău", "așteaptă răspunsul tău") : "",
  ].filter(Boolean);
  return `<div class="meters"><div class="meter"><div class="lab">Reguli trecute</div><div class="big">${esc(A.rulesPass)} din ${esc(A.rulesTotal)}</div><div class="bar"><i style="width:${Math.round((A.rulesPass / A.rulesTotal) * 100)}%"></i></div><div class="small">${more.length ? `Nu intră la socoteală: ${more.join("; ")}. ` : ""}Scorul nu spune cât vinzi.</div></div></div>`;
}

/* ---------- ce repari întâi ---------- */
const adviceR = (doc) => (a, i) =>
  `<div class="adv"><div class="row"><b>${i + 1}. ${esc(a.what)}</b><span class="tag ${adTag(a.evidence)}">${esc(a.evidence)}</span></div>${a.original ? `<div class="small">Acum, ${esc(adAt(doc, a.sentence))}:</div><div class="o">${esc(a.original)}</div>` : ""}${a.rewrite ? `<div class="small">Mai bine:</div><div class="r">${esc(a.rewrite)}</div>` : ""}${a.why ? `<div class="small">${esc(a.why)}</div>` : ""}</div>`;
function secAdviceR(doc, live) {
  const all = Array.isArray(doc.analysis?.advice) ? doc.analysis.advice.filter(isObj) : null;
  if (!all) return pendR(doc, "advice", live);
  if (!all.length) return "<p>Claude n-a găsit nimic de reparat.</p>";
  /* fără ce e spus deja în „Nu o publica așa” și fără regulile rezolvate între timp printr-o bifă */
  const said = new Set(adFixes(doc).values()),
    solved = new Set(
      adRulesOf(doc)
        .filter((r) => r.ok)
        .map((r) => r.id),
    ),
    L = all.filter((a) => !said.has(a) && !solved.has(a.on)).map(adviceR(doc));
  if (!L.length)
    return `<p>${said.size ? "Nimic în plus față de ce scrie mai sus." : "Ce era de reparat ai rezolvat."}</p>`;
  return (
    L.slice(0, 3).join("") +
    (L.length > 3
      ? `<details><summary>Încă ${L.length - 3}</summary>${L.slice(3).join("")}</details>`
      : "")
  );
}

/* ---------- varianta nouă ---------- */
/* locurile de completat și cele de verificat se văd în text */
function adMarked(text, plus) {
  const find = (plus || [])
    .map((x) => x.t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
    .concat("\\[\\s*de (?:completat|verificat)[^\\]]*\\]");
  let out = "",
    at = 0;
  for (const m of String(text).matchAll(new RegExp(find.join("|"), "gi"))) {
    out += `${esc(text.slice(at, m.index))}<mark>${esc(m[0])}</mark>`;
    at = m.index + m[0].length;
  }
  return (out + esc(String(text).slice(at))).replace(/\n/g, "<br>");
}
const adGaps = (x) => (adWholePiece(x).match(R_GAP) || []).length;
/* ce mai are omul de făcut la o variantă înainte s-o publice */
const adOpen = (x) => {
  const gaps = adGaps(x),
    plus = x.plus?.length || 0;
  return [
    gaps ? adN(gaps, "un loc de completat", "locuri de completat") : "",
    plus ? adN(plus, "un lucru de verificat", "lucruri de verificat") : "",
  ]
    .filter(Boolean)
    .join(" și ");
};
const adPieceText = (doc, x) =>
  `<div class="newscript ad">${x.head ? `<p class="ph">${adMarked(x.head, x.plus)}</p>` : ""}<p>${adMarked(x.body, x.plus)}</p>${x.act ? (R_PAGES.includes(doc.kind) ? `<p><span class="pbtn">${adMarked(x.act, x.plus)}</span></p>` : `<p><b>${adMarked(x.act, x.plus)}</b></p>`) : ""}</div>`;
function adPiece(doc, x, i) {
  const before = doc.analysis.rewrite.before,
    law = x.law ? atlasById.get(x.law) : null,
    plus = x.plus || [],
    todo = adOpen(x),
    slug = `data-slug="${esc(doc.slug)}"`;
  const left = (x.score?.left || []).filter((r) => R_META[r.id]),
    stops = left.filter((r) => r.stop),
    asks = (x.score?.asks || []).filter((k) => R_CONFIRM[k]),
    said = (list) => esc(list.map((r) => R_META[r.id].bad).join("; "));
  const notes = [
    x.score && before
      ? `Din regulile numărate din text, trece ${esc(x.score.pass)} din ${esc(x.score.total)}; textul tău, ${esc(before.pass)} din ${esc(before.total)}.${left.length > stops.length ? ` Mai e de reparat: ${said(left.filter((r) => !r.stop)).toLowerCase()}.` : ""}`
      : "",
    law
      ? `Se sprijină pe o lege din atlas: ${esc(law.title)} <span class="${stOf(law)[1]}">${esc(stOf(law)[0])}</span>`
      : "",
  ].filter(Boolean);
  return `<div class="piece"><div class="row"><b>${esc(i ? upFirst(x.angle || "Altă variantă") : "Varianta îmbunătățită")}</b>${todo ? `<span class="tag semn">${esc(todo)}</span>` : ""}</div>${x.why ? `<p class="small">${esc(x.why)}</p>` : ""}${adPieceText(doc, x)}
 ${plus.length ? `<div class="gate ask"><b>N-ai scris nicăieri asta. E adevărat?</b><ul>${plus.map((y) => `<li>„${esc(y.t)}”${y.w ? `: ${esc(y.w)}` : ""}</li>`).join("")}</ul><div class="small">Dacă nu e, șterge propoziția din text.</div></div>` : ""}
 ${stops.length ? `<div class="gate bad"><b>Nici pe asta n-o publica așa.</b><ul>${stops.map((r) => `<li>${said([r])}: ${esc(adDot(r.detail))}</li>`).join("")}</ul></div>` : ""}
 ${asks.length ? `<div class="gate ask"><b>Repetă ceva ce n-ai confirmat încă.</b><ul>${asks.map((k) => `<li>${esc(R_CONFIRM[k])}?</li>`).join("")}</ul><div class="small">Dacă e adevărat, bifează mai sus. Altfel, scoate din text.</div></div>` : ""}
 <div class="row"><button class="ghost" data-ad-copy="${i}" ${slug}>Copiază</button>${adMine(doc) ? `<button class="ghost" data-ad-use="${i}" ${slug}>Verifică varianta</button>` : ""}<span class="small" data-copy-msg role="status"></span></div>
 ${notes.map((t) => `<p class="small">${t}</p>`).join("")}</div>`;
}
function secRewriteR(doc, live) {
  const R = isObj(doc.analysis?.rewrite) ? doc.analysis.rewrite : null;
  if (!R) return pendR(doc, "rewrite", live);
  if (R.photo) return adShots(R);
  const all = [R.main, ...(R.alts || [])],
    good = all.map((x, i) => [x, i]).filter(([x]) => isObj(x) && !x.no),
    out = all.filter((x) => isObj(x) && x.no);
  const refused = R.main?.no
    ? `<p class="honest small"><b>Varianta principală a fost respinsă: aducea ${esc(R.main.no.join("; "))}.</b> N-ai scris asta nicăieri, deci n-o dau ca bună. O poți cere din nou, sus, cu „Reia ce a picat”.</p>`
    : "";
  return `<p class="small">Scrisă de Claude, doar din ce ai pus tu. Unde lipsește un fapt scrie [de completat: …]. Citește tot înainte să publici: tu știi ce e adevărat.</p>${refused}${R.unread ? `<p class="honest small"><b>A doua citire n-a mers (${esc(R.unread)}).</b> Nimeni n-a căutat dacă variantele spun ceva în plus față de tine, deci citește-le cu atenție.</p>` : ""}
 ${good.map(([x, i]) => adPiece(doc, x, i)).join("") || "<p>Nicio variantă n-a trecut de verificare.</p>"}
 ${R.gone?.length ? `<details><summary>Ce am scos din materialul tău (${R.gone.length})</summary><ul class="lessons">${R.gone.map((t) => `<li>${esc(t)}</li>`).join("")}</ul></details>` : ""}
 ${out.length ? `<details><summary>Respinse de pagină (${out.length})</summary><p class="small">Nu le folosi: spun lucruri pe care nu le-ai scris tu.</p>${out.map((x) => `<div class="adv"><div class="small"><b>Respinsă: aducea ${esc(x.no.join("; "))}.</b></div><div class="small">${esc(cut(adWholePiece(x), 600))}</div></div>`).join("")}</details>` : ""}`;
}
const adShots = (R) =>
  R.shots.length
    ? `<ol class="shots">${R.shots.map((x) => `<li><b>${esc(upFirst(x.what))}</b>${x.how ? `<div>${esc(x.how)}</div>` : ""}${x.why ? `<div class="small">${esc(x.why)}</div>` : ""}</li>`).join("")}</ol>`
    : '<p class="small">Nicio poză în plus de făcut.</p>';

/* ---------- imaginea ---------- */
const adImgs = (doc) => {
  const mem = doc.old ? null : S.packs?.[doc.slug];
  if (mem?.blobs) {
    mem.urls = mem.urls || mem.blobs.map((b) => URL.createObjectURL(b));
    return mem.urls;
  }
  return (Array.isArray(doc.images) ? doc.images : [])
    .filter((x) => typeof x === "string")
    .map((id) => "/_blob/" + encodeURIComponent(id));
};
/* ce a măsurat Claude pe imagine, spus cu pragurile din reguli */
function adMeasures(doc) {
  const T = adTexts(doc) || [];
  if (!T.length) return "";
  const pics = new Set(T.map((x) => x.i)).size > 1;
  const row = (x) => {
    const need = fnum(x.h) >= 6 ? 3 : 4.5,
      c = contrastOf(x.fg, x.bg),
      min = x.main ? 3.5 : 2.2;
    return `<tr><td>${pics ? `imaginea ${esc(x.i)}: ` : ""}„${esc(cut(x.t, 80))}”${x.main ? " (mesajul principal)" : ""}</td><td>${x.h == null ? "nu s-a putut măsura" : `${n2(x.h)}% din lățime, ${x.h >= min ? "bine" : `prea mic (cel puțin ${n2(min)}%)`}`}</td><td>${c == null ? "nu s-a putut citi" : `${n2(c)} la 1, ${c >= need ? "bine" : `prea slab (cel puțin ${n2(need)})`}`}</td></tr>`;
  };
  return `<details><summary>Cât de mare și de clar e textul</summary><p class="small">Măsuri estimate de Claude din imagine, nu măsurate cu rigla: dacă sunt aproape de prag, uită-te pe un telefon.</p><div class="scroll"><table class="stack"><thead><tr><th>Textul</th><th>Mărimea literei</th><th>Cât iese din fundal</th></tr></thead><tbody>${T.map(row).join("")}</tbody></table></div></details>`;
}
function secImageR(doc, live) {
  const A = isObj(doc.analysis) ? doc.analysis : {},
    I = isObj(A.rewrite?.image) ? A.rewrite.image : null,
    L = isObj(A.look) ? A.look : null,
    src = adImgs(doc);
  const ul = (t, list) =>
    list?.length
      ? `<p><b>${t}</b></p><ul class="lessons">${list.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>`
      : "";
  return `${src.length ? `<div class="thumbs">${src.map((u, i) => `<img src="${esc(u)}" alt="Imaginea ${i + 1}">`).join("")}</div>` : ""}
 ${L?.noImg ? `<p class="honest small"><b>Claude nu s-a putut uita la imagine:</b> ${esc(L.noImg)}. Regulile despre imagine rămân neverificate.</p>` : ""}
 ${L?.left ? `<p class="honest small"><b>Nu a încăput tot ce ai pus.</b> Claude s-a uitat doar la ${L.pics === 1 ? "prima imagine" : `primele ${esc(L.pics)} imagini`}${R_PAGES.includes(doc.kind) ? ", de sus în jos" : ""}. Restul nu l-a văzut nimeni.</p>` : ""}
 ${L?.seen ? `<p class="small"><b>Ce a văzut Claude:</b> ${esc(L.seen)}</p>` : ""}
 ${I ? ul("Schimbă:", I.change) + ul("Păstrează:", I.keep) : pendR(doc, "rewrite", live)}
 ${I?.text ? `<p><b>Pe imagine scrie:</b> „${esc(I.text)}”</p>` : ""}${I?.no ? `<p class="small">Textul propus pentru imagine a fost respins: aducea ${esc(I.no)}.</p>` : ""}
 ${adMeasures(doc)}`;
}

/* ---------- ce promiți ---------- */
function secClaimsR(doc, live) {
  const L = Array.isArray(doc.analysis?.claims?.items)
    ? doc.analysis.claims.items.filter(isObj)
    : null;
  if (!L) return pendR(doc, "claims", live);
  if (!L.length)
    return '<p class="small">Claude n-a găsit nicio promisiune care să ceară dovadă.</p>';
  const all = !!doc.confirm?.dovezi,
    need = adUnproven(doc),
    rest = L.filter((c) => !need.includes(c));
  const row = (c) =>
    `<div class="adv"><div class="row"><b>„${esc(c.ce)}”</b>${need.includes(c) ? `<span class="tag ${c.risc === "mare" ? "bad" : "semn"}">${c.risc === "mare" ? "fără dovadă, risc mare" : "fără dovadă"}</span>` : c.have || all ? '<span class="tag ok">ai dovada</span>' : '<span class="tag">se vede pe loc</span>'}</div>${need.includes(c) ? `<div><b>Îți trebuie:</b> ${esc(c.need)}</div>` : c.have ? `<div class="small">${esc(upFirst(c.have))}</div>` : all ? `<div class="small">Ai bifat că ai dovada. Ține la îndemână: ${esc(c.need)}.</div>` : ""}${need.includes(c) ? (c.say ? `<div><b>Sau spune așa:</b> <span class="r">${esc(c.say)}</span></div>` : "<div><b>Sau</b> scoate-o până ai dovada.</div>") : ""}</div>`;
  return `<p class="small">Cine promite ceva într-o reclamă trebuie să poată dovedi. Lista e făcută de Claude: e de verificat, nu sfat juridic.</p>
 ${need.length ? need.map(row).join("") : "<p>Toate promisiunile au dovadă sau se văd pe loc.</p>"}
 ${rest.length ? `<details><summary>Celelalte (${rest.length})</summary>${rest.map(row).join("")}</details>` : ""}`;
}

/* ---------- psihologia ---------- */
function secPsychR(doc, live) {
  const P = isObj(doc.analysis?.psych) ? doc.analysis.psych : null;
  if (!P) return pendR(doc, "psych", live);
  if (!ATLAS.length) return '<p class="small">Se încarcă atlasul de legi…</p>';
  const all = (Array.isArray(P.items) ? P.items : [])
    .filter(isObj)
    .map((x) => ({ x, e: atlasById.get(x.id) }))
    .filter((o) => o.e)
    .sort((a, b) => stRank(a.e) - stRank(b.e) || (a.x.p ?? 99) - (b.x.p ?? 99));
  const bad = all.filter((o) => o.x.v === "da" && o.x.ok === false),
    nu = all.filter((o) => o.x.v === "nu"),
    da = all.filter((o) => o.x.v === "da" && o.x.ok !== false),
    na = all.filter((o) => o.x.v === "na"),
    sents = checkAd(adInput(doc)).sents,
    name = rThe(doc.kind);
  const card = (o) => {
    const [t, c] = stOf(o.e),
      r = stRank(o.e),
      s = o.x.p && sents[o.x.p - 1];
    return `<div class="adv"><div class="row"><b>${esc(o.e.title)}</b><span class="${c}">${esc(t)}</span></div>${s ? `<div class="small">${esc(upFirst(adAt(doc, o.x.p)))}: „${esc(cut(s, 160))}”</div>` : ""}<div>${esc(o.x.cum)}</div>${o.x.ok === false ? `<div class="small"><b>Ce nu se face cu legea asta:</b> ${esc(o.e.refuse)}</div>` : ""}${r === 2 || r === 3 ? `<div class="small"><b>Atenție:</b> studiile pentru legea asta ${r === 3 ? "n-au trecut când au fost refăcute" : "sunt contestate"}; nu te baza pe ea.</div>` : ""}</div>`;
  };
  const list = (L, k) =>
    L.slice(0, k).map(card).join("") +
    (L.length > k
      ? `<details><summary>Încă ${L.length - k}</summary>${L.slice(k).map(card).join("")}</details>`
      : "");
  const total = fnum(P.total) || ATLAS.length;
  return `<p class="small">Claude a trecut prin ${esc(all.length)} din ${esc(total)} ${de(total)}legi din atlasul Nous${P.images ? " și s-a uitat și la imagine" : ", fără imagine"}. O lege care ține în studii nu garantează vânzări.</p>
 ${bad.length ? `<h4>Folosite într-un fel de evitat (${bad.length})</h4>${list(bad, 5)}` : ""}
 <h4>Ce lipsește și s-ar potrivi (${nu.length})</h4>${nu.length ? list(nu, 4) : '<p class="small">Nimic.</p>'}
 <h4>Ce lucrează deja (${da.length})</h4>${da.length ? list(da, 3) : '<p class="small">Nimic găsit.</p>'}
 ${na.length ? `<details><summary>Nu au legătură cu ${name} (${na.length})</summary><p class="small">${na.map((o) => esc(o.e.title)).join(" · ")}</p></details>` : ""}
 ${P.failed?.length ? `<p class="small"><b>O parte din legi n-a primit răspuns.</b> O poți relua, sus, cu „Reia ce a picat”.</p>` : ""}`;
}

/* ---------- cei 100 de cumpărători simulați ---------- */
function secPanelR(doc, live) {
  const P = isObj(doc.analysis?.panel) ? doc.analysis.panel : null;
  if (!P) return pendR(doc, "panel", live);
  const page = R_PAGES.includes(doc.kind),
    ps = (Array.isArray(P.personas) ? P.personas : []).filter(isObj);
  const why = Object.entries(isObj(P.why) ? P.why : {})
    .sort((a, b) => b[1] - a[1])
    .slice(0, 4);
  const said = (m) =>
    [...new Set(ps.filter((p) => !p.c && p.m === m && p.w).map((p) => p.w))]
      .slice(0, 2)
      .map((w) => `„${esc(w)}”`)
      .join(", ");
  return `<p class="honest small"><b>Nu sunt oameni reali.</b> Sunt ${esc(P.n)} ${de(P.n)}personaje inventate, jucate de Claude. Nu i-am comparat niciodată cu cumpărători adevărați, deci nu intră în nicio hotărâre. Ia de aici motivele, nu numerele.</p>
 <div class="big3"><div><b>${esc(P.stop)} din ${esc(P.n)}</b><span class="small">${page ? "ar citi mai departe" : "s-ar opri"}</span></div><div><b>${esc(P.click)} din ${esc(P.n)}</b><span class="small">${page ? "ar apăsa butonul" : "ar apăsa"}</span></div></div>
 ${why.length ? `<p><b>De ce n-ar apăsa ceilalți:</b></p><ul class="lessons">${why.map(([m, n]) => `<li>${esc(R_WHYNOT[m] || "alt motiv")}: ${esc(n)}${said(m) ? ` <span class="small">(${said(m)})</span>` : ""}</li>`).join("")}</ul>` : ""}
 ${
   ps.length
     ? `<details><summary>Toate cele ${ps.length} ${de(ps.length)}personaje</summary>${ps
         .slice()
         .sort((a, b) => (b.c ? 2 : b.s ? 1 : 0) - (a.c ? 2 : a.s ? 1 : 0))
         .map((p) => {
           const q = P.pers === PERS_VERSION ? PERS.find((x) => x.id === p.id) : null;
           return `<div class="persona"><b>${esc(p.id)}</b><span>${p.c ? "apasă" : p.s ? "se oprește" : "trece"}</span><span>${esc(q ? `${q.age}, ${q.place}: ` : "")}${esc(p.w)}</span></div>`;
         })
         .join("")}</details>`
     : ""
 }`;
}

/* ---------- toate regulile ---------- */
/* La o regulă picată: ce e greșit și ce faci. Motivul și sursa stau strânse, ca lista să se poată parcurge pe telefon.
   full: rândul din lista întreagă, cu tot cu motiv și sursă, la vedere. */
function adRow(r, full) {
  const M = R_META[r.id],
    L = adLaw(r),
    bad = !r.ok && adCounts(r),
    fix = bad && adFix(r) ? `<br><b>Ce faci:</b> ${esc(adFix(r))}` : "",
    why = bad ? `<b>De ce contează:</b> ${esc(M.why)}` : "",
    page = /^https:\/\//.test(L.link || "")
      ? ` <a href="${esc(L.link)}" target="_blank" rel="noopener noreferrer">Pagina citită pe ${esc(adDay(L.citit))}</a>`
      : "",
    src = `<b>De unde știm:</b> ${esc(L.src)}${page}`;
  const more = full
    ? `${why ? `<br>${why}` : ""}<br>${src}`
    : bad
      ? `<details><summary>De ce contează și de unde știm</summary><p>${why}</p><p>${src}</p></details>`
      : "";
  return `<div class="chk ${bad ? "bad" : r.ok && !r.na ? "ok" : "na"}"><span class="t">${r.un || r.asks ? "?" : r.na ? "—" : r.ok ? "DA" : "NU"}</span><span>${esc(M.name)} <span class="tag ${adTag(L.ev)}">${esc(L.ev)}</span></span><span class="d">${esc(upFirst(adDot(r.detail)))}${r.approx ? " (estimat de Claude)" : ""}${fix}${more}</span></div>`;
}
function secRulesR(doc, live) {
  const A = isObj(doc.analysis) ? doc.analysis : {};
  if (!Array.isArray(A.rules)) return pendR(doc, "rules", live);
  const R = adRulesOf(doc),
    stops = adStops(doc),
    bad = adFailed({ rules: R }).filter((r) => !stops.includes(r)),
    un = R.filter((r) => r.un || r.asks);
  /* ce oprește publicarea e deja sus, în caseta roșie */
  const above = stops.length
    ? ` ${upFirst(adV(stops.length, "una picată e", "picate sunt"))} sus, la „Nu o publica așa”.`
    : "";
  return `<p><b>${esc(A.rulesPass)} din ${esc(A.rulesTotal)}</b> reguli trecute.${above}${bad.length ? (stops.length ? " Au mai picat:" : " Au picat:") : ""}</p>${bad.map((r) => adRow(r)).join("")}
 ${un.length ? `<details><summary>Fără răspuns încă (${un.length})</summary>${un.map((r) => adRow(r)).join("")}</details>` : ""}
 <details><summary>Toate cele ${R.length} ${de(R.length)}reguli, cu dovada lor</summary>${R.map((r) => adRow(r, true)).join("")}</details>
 <p class="small">Eticheta spune de unde vine regula: legea, platforma, un studiu, practica sau doar o orientare. Niciuna nu spune cât vinzi. Legile românești au fost citite în copii neoficiale la zi; la o îndoială, întreabă un jurist.</p>`;
}

/* ---------- cum o testezi: doar socoteală ---------- */
function secTestR(doc) {
  const base = fnum(doc.base),
    has = base > 0 && base < 100;
  const people = (n) =>
    n == null ? "nu se poate: ar trece de 100 din 100" : `${fmt(n)} ${de(n)}oameni`;
  const table = has
    ? `<ul class="lessons">${R_GROW.map((g) => `<li>ca să prinzi ${g === 1 ? "o dublare" : `o creștere cu ${g * 100}%`} (de la ${n2(base)} la ${n2(base * (1 + g))} din 100): <b>${people(adNeed(base / 100, g))}</b></li>`).join("")}</ul>`
    : `<div class="scroll"><table><thead><tr><th>Acum fac ce vrei</th>${R_GROW.map((g) => `<th>${g === 1 ? "dublu" : `cu ${g * 100}%`}</th>`).join("")}</tr></thead><tbody>${[1, 2, 5].map((b) => `<tr><td><b>${b} din 100</b></td>${R_GROW.map((g) => `<td class="n">${fmt(adNeed(b / 100, g))}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
  return `<ol class="lessons"><li><b>Schimbă un singur lucru</b> între cele două variante: doar titlul sau doar poza. Altfel nu știi ce a făcut diferența.</li><li><b>Arată-le în aceleași zile</b>, la oameni împărțiți la întâmplare. Facebook și TikTok au în contul de reclame o unealtă de test cu două variante.</li><li><b>Hotărăște dinainte</b> ce numeri (comenzi, clicuri) și când te oprești. Nu opri testul în ziua în care arată bine.</li></ol>
 <p><b>Câți oameni trebuie să vadă fiecare variantă</b>${has ? "" : ", după câți fac acum ce vrei tu și după creșterea pe care vrei s-o prinzi"}:</p>${table}
 <p class="small">Cu atâția oameni, prinzi diferența de 8 ori din 10. E doar socoteală, făcută de pagină.</p>
 <p><b>Un magazin mic nu ajunge des la cifrele astea.</b> Atunci repară întâi ce e greșit sigur: legea, prețul, textul care nu se citește. Apoi fă teste mici, cu schimbări mari, și repetă-le: două teste mici cu același rezultat spun mai mult decât unul.</p>`;
}

/* ---------- după ce rulează: cifrele și învățătura ---------- */
const adTests = (doc) =>
  Array.isArray(doc.tests) ? doc.tests.filter((t) => isObj(t) && isObj(t.a) && isObj(t.b)) : [];
function abCard(doc, t, i) {
  const say = abSay(t),
    v = abVerdict(t);
  const cls = { regula: "good", semn: "ask", nimic: "", "nu-conteaza": "" }[v.fel];
  const range = abRange(v),
    days = [...new Set([adDay(t.from), adDay(t.to)].filter(Boolean))].join(" – ");
  return `<div class="gate ${cls}"><b>${esc(say.cap)}</b><div>${esc(say.line)}</div><div>${esc(say.more)}</div>${range ? `<div class="small">${esc(range)}</div>` : ""}<div class="small">${esc(t.ce)}: A = ${esc(t.a.n)}; B = ${esc(t.b.n)}.${days ? ` ${esc(days)}.` : ""}</div>${adMine(doc) ? `<div class="row" style="margin-top:8px"><button class="ghost" data-ab-edit="${i}" data-slug="${esc(doc.slug)}">Corectează cifrele</button></div>` : ""}</div>
 <details class="lesson"><summary>Învățătura, pentru Nous</summary><p class="small">Dă-i-o agentului tău: „pune asta în Nous”. O găsește și celălalt, iar filtrul ține cont de ea. Ce ajunge în Nous poate fi citit de oricine: nu scrie numele firmei sau al clienților.</p><label class="tick"><input type="checkbox" data-ab-show="${i}" data-slug="${esc(doc.slug)}"><span>Pune și cifrele. Le poate citi oricine. Fără ele rămâne cel mult un semn, nu o regulă, fiindcă nimeni n-o poate verifica.</span></label><pre class="yt" data-ab-text>${esc(abLesson(t, doc.kind))}</pre><div class="row"><button class="ghost" data-ab-copy>Copiază învățătura</button><span class="small" data-copy-msg role="status"></span></div></details>`;
}
function abForm(doc, t, i) {
  const s = esc(doc.slug),
    x = t || {},
    f = (k, l, v, more = "") =>
      `<div><label for="ab-${k}-${s}">${l}</label><input id="ab-${k}-${s}" name="${k}" value="${esc(v ?? "")}" ${more}></div>`,
    num = 'inputmode="numeric" autocomplete="off"';
  return `<form class="abf" data-slug="${s}"${t ? ` data-at="${i}"` : ""} novalidate>
 ${f("ce", "Ce ai schimbat între ele? (un singur lucru)", x.ce, 'placeholder="de ex. poza produsului"')}
 <div class="f2 ab"><fieldset><legend>Varianta A, cea nouă</legend>${f("an", "Ce era", x.a?.n, 'placeholder="de ex. rucsacul ținut în mână"')}${f("av", "Câți au văzut-o", x.a?.v, num)}${f("af", "Câți au făcut lucrul numărat", x.a?.f, num)}</fieldset>
 <fieldset><legend>Varianta B, cea veche</legend>${f("bn", "Ce era", x.b?.n, 'placeholder="de ex. rucsacul pe fundal alb"')}${f("bv", "Câți au văzut-o", x.b?.v, num)}${f("bf", "Câți au făcut lucrul numărat", x.b?.f, num)}</fieldset></div>
 <div class="f2"><div><label for="ab-la-${s}">Ce ai numărat</label><select id="ab-la-${s}" name="la">${Object.keys(
   R_DID,
 )
   .map(
     (k) =>
       `<option value="${k}"${k === (x.la || "comanda") ? " selected" : ""}>${esc(INV_LA[k])}</option>`,
   )
   .join(
     "",
   )}</select></div>${f("from", "Din ziua", x.from, 'type="date"')}${f("to", "Până în ziua", x.to, 'type="date"')}</div>
 <label class="tick"><input type="checkbox" name="same"${x.same ? " checked" : ""}><span>Le-am arătat în aceleași zile, la oameni împărțiți la întâmplare.</span></label>
 <div class="row" style="margin-top:10px"><button type="submit">Vezi ce spun cifrele</button><span class="small" data-msg role="alert"></span></div></form>`;
}
function secNumsR(doc) {
  const L = adTests(doc),
    at = S.abEdit?.slug === doc.slug ? S.abEdit.i : null;
  const form =
    at != null && L[at]
      ? `<h4>Corectează cifrele</h4>${abForm(doc, L[at], at)}`
      : L.length
        ? `<details><summary>Adaugă alt test</summary>${abForm(doc)}</details>`
        : abForm(doc);
  return `<p class="small">Ai arătat două variante? Scrie câți le-au văzut și câți au făcut lucrul numărat. Pagina face socoteala${S.db ? " și o păstrează lângă analiză" : "; aici nu se salvează nimic"}.</p>${L.map((t, i) => abCard(doc, t, i)).join("")}${adMine(doc) ? form : L.length ? "" : '<p class="small">Încă nu s-a pus niciun test.</p>'}`;
}

/* ---------- pagina rezultatului ---------- */
const secLearnR = (doc) =>
  invatatHtml(doc.kind, "pret-oferta") ||
  '<p class="small">Încă nimic pentru felul ăsta de material. Când pui cifrele unui test, ce iese ajunge aici, pentru amândoi.</p>';
const R_SEC = {
  gate: secGate,
  score: secScoreR,
  advice: secAdviceR,
  rewrite: secRewriteR,
  image: secImageR,
  claims: secClaimsR,
  psych: secPsychR,
  panel: secPanelR,
  rules: secRulesR,
  learn: secLearnR,
  test: secTestR,
  nums: secNumsR,
};
/* cifra care se vede fără să deschizi secțiunea */
function adKey(doc, id) {
  const A = isObj(doc.analysis) ? doc.analysis : {};
  if (id === "claims" && Array.isArray(A.claims?.items)) {
    const n = adUnproven(doc).length;
    return n ? adV(n, "una fără dovadă", "fără dovadă") : "nimic de dovedit în plus";
  }
  if (id === "psych" && Array.isArray(A.psych?.items)) {
    const k = (v) => A.psych.items.filter((x) => isObj(x) && x.v === v).length;
    return `${adV(k("da"), "una lucrează", "lucrează")}, ${adV(k("nu"), "una lipsește", "lipsesc")}`;
  }
  if (id === "panel" && isObj(A.panel))
    return `${A.panel.stop} din ${A.panel.n} ${R_PAGES.includes(doc.kind) ? "ar citi mai departe" : "s-ar opri"}`;
  if (id === "rules" && A.rulesTotal) return `${A.rulesPass} din ${A.rulesTotal}`;
  if (id === "nums" && adTests(doc).length) return adN(adTests(doc).length, "un test", "teste");
  return "";
}
/* Sus stau doar butoanele fără de care rezultatul nu e întreg: reluarea și salvarea. Restul vin după verdict. */
const adSaved = (doc) => S.unsaved !== doc && (S.ads || []).some((d) => d.slug === doc.slug);
const adBar = (buttons) =>
  buttons.some(Boolean)
    ? `<div class="row" style="margin:12px 0">${buttons.filter(Boolean).join("")}</div>`
    : "";
/* ce n-a mers, de ce și cum continui; textul lung nu încape pe un buton de telefon */
function adHalted(doc, steps) {
  const A = doc.analysis,
    limit = steps.some((k) => /limita de folosire/.test(A.state?.[k]?.m || "")),
    names = steps.map((k) => STEP_NAME_R[k].toLowerCase()).join("; ");
  return `<div class="gate ask"><b>${A.partial ? "Analiza s-a oprit la jumătate." : "Analiza nu e întreagă."}</b><div>${steps.length === 1 ? "N-a mers" : "N-au mers"} până la capăt: ${esc(names)}.${limit ? " Ai atins limita de folosire a lui Claude, deci continuă mai târziu." : ""} Ce e gata rămâne.</div>${adBar([`<button class="acc" data-rerun="failed" data-slug="${esc(doc.slug)}">${A.partial ? "Continuă analiza" : "Reia ce a picat"}</button>`])}</div>`;
}
function resumeBarR(doc) {
  if (!adMine(doc) || S.running) return "";
  const f = adSaved(doc) && S.sample ? failedR(doc) : [];
  return (
    (f.length ? adHalted(doc, f) : "") +
    (S.unsaved === doc && S.db
      ? adBar([
          `<button class="acc" data-ad-save data-slug="${esc(doc.slug)}">Încearcă din nou să salvezi</button>`,
        ])
      : "") +
    (doc.analysis?.version !== RV && adSaved(doc)
      ? '<p class="small">Analiza asta e făcută cu o versiune mai veche a regulilor.</p>'
      : "")
  );
}
function actBarR(doc) {
  if (!adMine(doc) || S.running) return "";
  const slug = `data-slug="${esc(doc.slug)}"`;
  return adBar([
    `<button class="${adStops(doc).length ? "" : "ghost"}" data-ad-edit ${slug}>${isPhoto(doc) ? "Schimbă poza" : "Schimbă textul"} și verifică din nou</button>`,
    adSaved(doc) && S.sample
      ? `<button class="ghost" data-rerun="all" ${slug}>Analizează din nou tot</button>`
      : "",
  ]);
}
/* secțiunile lungi stau strânse; cele deschise de om rămân deschise când pagina se redesenează */
function adFold(doc, title, id) {
  const open = S.adFold?.slug === doc.slug && S.adFold.ids.has(id),
    key = adKey(doc, id);
  return `<details class="fold" data-fold="${id}"${open ? " open" : ""}><summary><span class="ft"><span>${title}</span>${key ? `<span class="small">${esc(key)}</span>` : ""}</span></summary><div id="sec-${id}">${R_SEC[id](doc, false)}</div></details>`;
}
function renderAdResult(doc, live) {
  if (!doc) {
    $("#resultBox").innerHTML =
      `<div class="card"><h2 style="margin-top:0">Aici apare rezultatul</h2><p class="small">${FARA() ? "După ce apeși „Pornește analiza”, vezi aici ce te oprește să publici, după lege și după regulile platformelor, și ce repari întâi." : "După ce apeși „Pornește analiza”, vezi aici, pe rând: dacă ceva te oprește să publici, ce repari întâi, varianta nouă de copiat, ce schimbi la imagine și ce trebuie să poți dovedi. Detaliile stau strânse dedesubt."}</p></div>`;
    return;
  }
  const A = isObj(doc.analysis) ? doc.analysis : {},
    photo = isPhoto(doc),
    h = (title, id) => `<h3>${title}</h3><div id="sec-${id}">${R_SEC[id](doc, live)}</div>`,
    fold = (title, id) => adFold(doc, title, id),
    where = R_PLATS.filter(([id]) => (doc.platforms || []).includes(id)).map((x) => x[1]);
  const head = `<div class="row" style="justify-content:space-between;align-items:baseline"><h2 style="margin:0">${esc(doc.name || doc.slug)}</h2>${live ? '<span class="small"><b>analiza rulează acum</b></span>' : ""}</div>`;
  if (FARA() && !live) {
    $("#resultBox").innerHTML =
      `<article class="card result" id="resCard" tabindex="-1">${head}<p class="small">${esc(upFirst(rKindLabel(doc.kind)))}</p><div id="sec-gate">${secGate(doc, live)}</div><div id="sec-score">${secScoreR(doc, live)}</div>${actBarR(doc)}${h("Regulile numărate din text", "rules")}<div class="folds">${fold("Cum o testezi", "test")}${fold("După ce rulează: cifrele", "nums")}</div>${FARA_NOTE}</article>`;
    return;
  }
  const image = doc.pics || A.rewrite?.image,
    when = String(A.at || "").replace(/(\d:\d\d):\d\d$/, "$1");
  $("#resultBox").innerHTML =
    `<article class="card result" id="resCard" tabindex="-1">${live ? "" : switchHtml(doc)}${head}
 <p class="small">${esc([upFirst(rKindLabel(doc.kind)), where.join(", "), doc.draft ? "ciornă" : `publicată pe ${adDay(doc.day)}`, when ? `analizată pe ${when}` : ""].filter(Boolean).join(" · "))}</p>
 ${live ? stepsHtml(A, STEPS_R) : oldBar(doc) + saveNote(A, doc) + resumeBarR(doc)}
 ${A.look?.read && !doc.raw ? '<p class="honest small"><b>Textul paginii a fost citit de Claude din capturi.</b> Poate avea cuvinte greșite sau lipsă; pentru un verdict sigur, lipește textul.</p>' : ""}
 <div id="sec-gate">${secGate(doc, live)}</div><div id="sec-score">${secScoreR(doc, live)}</div>${live ? "" : actBarR(doc)}
 ${h(!live && adStops(doc).length ? "Ce repari după aceea" : "Ce repari întâi", "advice")}
 ${photo ? h("Ce schimbi la poză", "image") + h("Ce poze să ai lângă produs", "rewrite") : h("Varianta nouă", "rewrite") + (image ? h("Ce schimbi la imagine", "image") : "")}
 <div${live ? "" : ' class="folds"'}>${live ? h("Ce promiți și ce trebuie să poți dovedi", "claims") : fold("Ce promiți și ce trebuie să poți dovedi", "claims")}
 ${live ? h("Psihologia, lege cu lege", "psych") : fold("Psihologia, lege cu lege", "psych")}
 ${photo ? "" : live ? h('100 de cumpărători <span class="tag sim">simulați, nu oameni reali</span>', "panel") : fold('100 de cumpărători <span class="tag sim">simulați</span>', "panel")}
 ${live ? h("Toate regulile", "rules") : fold("Toate regulile", "rules") + fold("Ce am învățat până acum", "learn") + fold("Cum o testezi", "test") + fold("După ce rulează: cifrele", "nums")}
 ${!live && isObj(A.state) ? `<details><summary>Cum a lucrat (pașii)</summary>${stepsHtml(A, STEPS_R)}</details>` : ""}${oldBox(doc, live)}</div></article>`;
}

/* ---------- istoricul ---------- */
function renderAds() {
  const box = $("#histAds");
  if (!box) return;
  const f = $("#hFilter").value,
    L = (S.ads || [])
      .filter(isObj)
      .slice()
      .sort((a, b) => String(b.day || "").localeCompare(String(a.day || "")) || byAt(a, b));
  if (S.adsErr && (f === "ad" || f === "all")) {
    box.innerHTML =
      f === "ad"
        ? `<div class="empty">Reclamele nu s-au putut citi din bază: ${esc(S.adsErr)}</div>`
        : "";
    return;
  }
  if (!["all", "ad"].includes(f) || !L.length) {
    box.innerHTML =
      f === "ad" ? '<div class="empty">Nicio reclamă și niciun produs analizat încă.</div>' : "";
    return;
  }
  box.innerHTML =
    (f === "all" ? "<h3>Reclame și produse</h3>" : "") +
    L.map((d) => {
      const A = isObj(d.analysis) ? d.analysis : {},
        img = (Array.isArray(d.images) ? d.images : []).find((x) => typeof x === "string"),
        stop = adStops(d).length,
        last = adTests(d).at(-1);
      return `<article class="card clip"><div><div class="d">${esc(adDay(d.day) || "zi necunoscută")}</div>${img ? `<img src="/_blob/${encodeURIComponent(img)}" alt="" style="width:96px;border-radius:6px;margin-top:6px">` : ""}</div><div><h3 style="margin-top:0">${esc(d.name || d.slug)}${d.draft ? ' <span class="tag">ciornă</span>' : ""}</h3><p class="small">${esc(upFirst(rKindLabel(d.kind)))}</p>${fnum(A.rulesTotal) ? `<div class="nums"><span>reguli <b>${esc(A.rulesPass)}/${esc(A.rulesTotal)}</b></span>${stop ? `<span class="tag bad">${adN(stop, "un lucru o oprește", "lucruri o opresc")}</span>` : ""}</div>` : ""}${last ? `<p class="small"><b>Ultimul test:</b> ${esc(abSay(last).cap)}.</p>` : ""}<div class="row" style="margin-top:8px"><button class="ghost" data-open="${esc(d.slug)}">Deschide analiza</button></div></div></article>`;
    }).join("");
}
