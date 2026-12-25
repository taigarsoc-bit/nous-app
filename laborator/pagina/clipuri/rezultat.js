/* ---------- rezultatul, pe prima pagină ---------- */
function stepsHtml(A, L = STEPS) {
  const s = isObj(A.state) ? A.state : {};
  return `<ol class="steps prog" id="steps">${L.map(([id, t]) => {
    const x = isObj(s[id]) ? s[id] : { s: "wait" };
    return `<li class="step" id="st-${id}" data-s="${esc(x.s)}"><span class="dot" aria-hidden="true"></span><div><b>${t}</b> <span class="b small">${esc(x.m || stepTxt[x.s] || "")}</span></div></li>`;
  }).join("")}</ol>`;
}
const byAt = (a, b) =>
  String(b.analysis?.atISO || b.day || "").localeCompare(String(a.analysis?.atISO || a.day || ""));
function latestAnalyzed() {
  return (
    S.clips
      .filter((c) => c.source === "app" && isObj(c.analysis))
      .concat([...(S.films || []), ...S.ads].filter((c) => isObj(c.analysis)))
      .sort(byAt)[0] || null
  );
}
const picked = () =>
  S.pick
    ? (S.unsaved?.slug === S.pick ? S.unsaved : null) ||
      [...(S.films || []), ...S.ads].find((c) => c.slug === S.pick && isObj(c.analysis)) ||
      S.clips.find((c) => c.slug === S.pick && isObj(c.analysis)) ||
      null
    : null;
function renderResultBox() {
  if (S.running) return;
  if (S.ffDirty && document.querySelector("#resultBox form.ff, #resultBox form.abf")) return;
  if (S.oldDoc) {
    if (!document.querySelector("#resultBox [data-old-close]")) renderResult(S.oldDoc, false);
    return;
  }
  const d = picked() || S.unsaved || latestAnalyzed();
  renderResult(d, false);
  const nb = $("#newBox");
  if (nb && !S.newBoxTouched) nb.open = !d;
}
const FARA_NOTE =
  '<p class="honest small"><b>Atât se poate fără Claude.</b> Rezultatul nu e salvat: rămâne pe ecran până închizi sau reîncarci pagina. Psihologia lege cu lege, sfaturile, textul rescris și spectatorii simulați merg în varianta din claude.ai.</p>';
function renderResult(doc, live) {
  const on = document.activeElement?.id === "resCard";
  drawResult(doc, live);
  if (on) $("#resCard")?.focus({ preventScroll: true });
  S.onResult?.(doc, live);
}
function drawResult(doc, live) {
  const box = $("#resultBox");
  if (!box) return;
  if (doc && isFilm(doc)) return renderFilmResult(doc, live);
  if (doc ? isAd(doc) : fmtNow() === "ad") return renderAdResult(doc, live);
  if (!doc) {
    box.innerHTML = FARA()
      ? `<div class="card"><h2 style="margin-top:0">Aici apare rezultatul</h2><p class="small">După ce apeși „Pornește analiza”, vezi aici ce reguli numărate din text trec și ce reguli pică, fiecare cu explicația și sursa ei.</p></div>`
      : `<div class="card"><h2 style="margin-top:0">Aici apare rezultatul</h2><p class="small">După ce apeși „Pornește analiza”, vezi aici, pe rând: varianta nouă, scorul pe părți, ce să schimbi întâi, psihologia lege cu lege (toate legile din atlas), ce a văzut în cadrele clipului, ce fac cei 100 de spectatori simulați, regulile generale și ce a învățat laboratorul. Detaliile stau strânse dedesubt.</p></div>`;
    return;
  }
  const A = isObj(doc.analysis) ? doc.analysis : {};
  if (FARA() && !live) {
    box.innerHTML = `<article class="card result" id="resCard" tabindex="-1"><h2 style="margin:0">${esc(doc.name || doc.slug)}</h2>
 <div id="sec-score">${secScore(doc, live)}</div><h3>Regulile numărate din text</h3><div id="sec-rules">${secRules(doc, live)}</div>${S.liveDoc === doc && S.liveFrames?.length ? `<h3>Cadrele din clip</h3><div id="sec-frames">${secFrames(doc, live)}</div>` : ""}${FARA_NOTE}</article>`;
    return;
  }
  /* cu varianta nouă venită, sus rămân ea, creierul și ce mai e de făcut; restul stă strâns, iar ce ține doar de textul vechi
     într-un singur loc */
  const ready = !live && clipAdvice(doc).nou,
    part = (id, html) => `<div id="sec-${id}">${html}</div>`,
    psy = hObjs(A.psych?.items),
    has = (v) => psy.filter((x) => x.v === v).length,
    fold = (id, title, body, key) => foldHtml(doc, id, title, body, key),
    failed = hObjs(A.rules).filter((r) => !r.ok && !r.na).length,
    rest = () => `<div class="folds">
 ${fold("psych", "Psihologia, lege cu lege", part("psych", secPsych(doc, live)), psy.length ? `${adV(has("da"), "una lucrează", "lucrează")}, ${adV(has("nu"), "una lipsește", "lipsesc")}` : "")}
 ${fold("panel", '100 de spectatori <span class="tag sim">simulați</span>', part("panel", secPanel(doc, live)), A.panel ? `${din100(A.panel.r2)} rămân după 2 secunde` : "")}
 ${fold("acum", "Dacă păstrezi textul tău de acum", part("score", secScore(doc, live)) + part("rules", secRules(doc, live)), failed ? adV(failed, "o regulă care nu trece", "reguli care nu trec") : "")}
 ${fold("seen", "Ce a văzut în clip", part("seen", secSeen(doc, live)))}
 ${fold("evid", "Ce spun cifrele tale", part("evid", secEvid(doc, live)))}
 ${fold("learn", "Ce am învățat până acum", part("lessons", secLessons()))}`;
  box.innerHTML = `<article class="card result" id="resCard" tabindex="-1">${live ? "" : switchHtml(doc)}<div class="row" style="justify-content:space-between;align-items:baseline"><h2 style="margin:0">${esc(doc.name || doc.slug)}</h2><span class="small">${live ? "<b>analiza rulează acum</b>" : "ultima analiză"} · ${doc.draft ? "ciornă din" : "postat"} ${esc(doc.day || "")}${A.at ? " · analizat " + esc(A.at) : ""}</span></div>
 ${linksHtml(doc)}${doc.scriptFrom === "vidIQ" ? '<p class="honest small"><b>Scriptul a fost scos de Claude din descrierea vidIQ, nu lipit de tine.</b> Poate avea cuvinte greșite sau lipsă; verifică-l înainte să te iei după reguli.</p>' : ""}
 ${live ? stepsHtml(A) : oldBar(doc) + saveNote(A, doc) + retryBar(doc)}
 <h3>Varianta nouă</h3>${part("rewrite", secRewrite(doc, live))}
 ${ready ? "" : part("score", secScore(doc, live))}
 <h3>${adviceHead(doc)}</h3>${part("advice", secAdvice(doc, live))}
 ${
   ready
     ? rest()
     : `<h3>Psihologia, lege cu lege</h3>${part("psych", secPsych(doc, live))}
 <h3>Ce a văzut în clip</h3>${part("seen", secSeen(doc, live))}
 <h3>100 de spectatori <span class="tag sim">simulați, nu oameni reali</span></h3>${part("panel", secPanel(doc, live))}
 <h3>Regulile generale</h3>${part("rules", secRules(doc, live))}
 <h3>Ce spun cifrele tale</h3>${part("evid", secEvid(doc, live))}
 <h3>Ce am învățat până acum</h3>${part("lessons", secLessons())}`
 }
 ${mineHtml(doc)}
 <details><summary>Fișa psihologică completă</summary><div id="sec-sheet">${isObj(doc.sheet) ? sheetTable(doc.sheet) : '<p class="small">' + (live ? "se completează…" : "Fără fișă.") + "</p>"}</div></details>
 <details><summary>Cadrele din clip</summary><div id="sec-frames">${secFrames(doc, live)}</div></details>
 ${!live && isObj(A.state) ? `<details><summary>Cum a lucrat (pașii)</summary>${stepsHtml(A)}</details>` : ""}${oldBox(doc, live)}${ready ? "</div>" : ""}
 </article>`;
  hookCurves();
}
/* O secțiune strânsă din rezultat. Ce a deschis omul rămâne deschis când pagina se redesenează. */
function foldHtml(doc, id, title, body, key = "") {
  const open = S.adFold?.slug === doc.slug && S.adFold.ids.has(id);
  return `<details class="fold" data-fold="${id}"${open ? " open" : ""}><summary><span class="ft"><span>${title}</span>${key ? `<span class="small">${esc(key)}</span>` : ""}</span></summary>${body}</details>`;
}
/* textul întreg, așa cum l-a pus omul, cu notele lui; un clip mai vechi are doar propozițiile */
function mineHtml(doc) {
  const text = txtOf(doc.raw) || clipLines(clipOldLines(doc)).join("\n");
  return text
    ? `<details data-raw><summary>${doc.scriptFrom === "vidIQ" ? "Scriptul scos de Claude din descrierea vidIQ" : txtOf(doc.raw) ? "Textul tău, așa cum l-ai pus" : "Textul tău, pe propoziții"}</summary><div class="newscript" style="white-space:pre-wrap">${esc(text)}</div></details>`
    : "";
}
const clipOldLines = (doc) =>
  (Array.isArray(doc.script) ? doc.script : [])
    .filter((s) => typeof s === "string")
    .map((s, i) => ({ s, by: doc.by?.[i] || "" }));
function upd(id, html) {
  const e = $("#sec-" + id);
  if (e) {
    e.innerHTML = html;
    hookCurves();
  }
}
const pend = (A, k, live) => {
  const x = isObj(A.state) ? A.state[k] : null;
  if (isObj(x) && (x.s === "err" || x.s === "skip"))
    return `<p class="small">${esc(x.m || stepTxt[x.s])}</p>`;
  return `<p class="small">${live ? "se lucrează…" : "—"}</p>`;
};
function secScore(doc, live) {
  if (isFilm(doc)) return secScoreF(doc, live);
  if (isAd(doc)) return secScoreR(doc, live);
  const A = isObj(doc.analysis) ? doc.analysis : {};
  return fnum(A.rulesTotal) ? metersHtml(A, doc) : pend(A, "rules", live);
}
function secAdvice(doc, live) {
  const A = isObj(doc.analysis) ? doc.analysis : {};
  const L = Array.isArray(A.advice) ? A.advice.filter(isObj) : null;
  if (!L) return pend(A, "advice", live);
  if (!L.length) return '<p class="small">Niciun sfat.</p>';
  const { nou, done, left } = clipAdvice(doc),
    /* cele rămase se numără de la unu: „3.” la început ar părea că lipsește ceva */
    one = ({ a, moved, nr }) => adviceHtml(nou ? { ...a, rank: nr } : a, moved);
  left.forEach((x, i) => (x.nr = i + 1));
  return (
    (nou && !left.length
      ? '<p class="small">Nimic din ce era aici: varianta nouă le-a rezolvat.</p>'
      : "") +
    left.slice(0, 3).map(one).join("") +
    (left.length > 3
      ? `<details><summary>Încă ${left.length - 3}</summary>${left.slice(3).map(one).join("")}</details>`
      : "") +
    adviceDoneHtml(done, "varianta nouă")
  );
}
/* cu o variantă nouă deasupra, sfaturile nu mai sunt o listă de reparat la textul vechi */
const adviceHead = (doc) =>
  clipAdvice(doc).nou ? "Ce mai rămâne de văzut" : "Ce să schimbi întâi";
function calLine() {
  const cal = latestCal();
  const sc = S.meta.selfCheck;
  const pr = isObj(sc) && isObj(sc.panel) ? sc.panel : null;
  if (!cal) return "N-au fost încă încercate pe clipurile tale vechi, deci ia-le doar orientativ.";
  const R = isObj(cal.res) ? cal.res : {};
  const ok = ["r2", "r10", "r30"].filter((m) => calOk(R[m]));
  let t = ok.length
    ? `Pe clipurile vechi au ghicit destul de bine câți rămân după ${hJoin(ok.map((m) => ({ r2: "2", r10: "10", r30: "30" })[m]))} secunde (proba din ${esc(cal.date)}).`
    : `Pe clipurile vechi n-au ghicit destul de bine (la 2 secunde, ${n2(R.r2?.rho)} din 1 pe ${cl(fnum(R.r2?.n))}, proba din ${esc(cal.date)}): sunt doar orientative și nu intră în nicio hotărâre.`;
  if (pr && pr.rho != null)
    t += ` Pe clipurile noi, față de câți au rămas de-adevărat după 2 secunde: ${n2(pr.rho)} din 1, pe ${cl(pr.n)} (0 = ca la întâmplare; e un semn, nu o dovadă).`;
  return t;
}
function secPanel(doc, live) {
  const A = isObj(doc.analysis) ? doc.analysis : {};
  const P = isObj(A.panel) ? A.panel : null;
  if (!P) return pend(A, "panel", live);
  const ps = Array.isArray(P.personas) ? P.personas.filter(isObj) : [];
  const why = [
    ...new Set(
      ps
        .filter((p) => p.leave != null && fnum(p.leave) != null && fnum(p.leave) <= 3)
        .map((p) => String(p.why || ""))
        .filter(Boolean),
    ),
  ].slice(0, 3);
  return `<div class="big3"><div><b>${pct(fnum(P.r2))}</b><span class="small">rămân după 2 secunde</span></div><div><b>${pct(fnum(P.r10))}</b><span class="small">după 10</span></div><div><b>${pct(fnum(P.r30))}</b><span class="small">după 30</span></div></div>
 <svg class="pc" data-slug="${esc(doc.slug)}" style="width:100%;height:180px" role="img" aria-label="Curba spectatorilor simulați"></svg>
 ${why.length ? `<p class="small"><b>De ce pleacă primii, în primele 3 secunde:</b> ${why.map((w) => "„" + esc(w) + "”").join(" · ")}</p>` : ""}
 <p class="small">${P.pers === PERS_VERSION ? calLine() : ""} Sunt ${esc(fnum(P.n) ?? ps.length)} ${de(fnum(P.n) ?? ps.length)}personaje inventate, nu oameni reali.</p>
 ${P.pers !== PERS_VERSION ? '<p class="small"><b>Au răspuns personajele de dinainte</b>, deci nu se compară cu cele de acum. „Analizează din nou” le întreabă pe cele noi.</p>' : ""}${
   ps.length
     ? `<details><summary>Toate cele ${ps.length} ${de(ps.length)}personaje</summary>${ps
         .slice()
         .sort((a, b) => (fnum(a.leave) ?? 1e9) - (fnum(b.leave) ?? 1e9))
         .map((p) => {
           const q = P.pers === PERS_VERSION ? PERS.find((x) => x.id === p.id) : null;
           return `<div class="persona"><b>${esc(p.id)}</b><span>${p.leave == null ? "până la capăt" : esc(n2(fnum(p.leave))) + " s"}</span><span>${esc(q ? q.age + ", " + q.place + ": " : "")}${esc(p.why)}</span></div>`;
         })
         .join("")}</details>`
     : ""
 }`;
}
function ruleTag(id) {
  const r = curW()?.rules?.[id];
  if (!isObj(r)) return "";
  const c = r.mode === "semn+" ? "tag ok" : r.mode === "semn-" ? "tag bad" : "tag";
  return ` <span class="${c}">${esc(r.status)}</span>`;
}
function secRules(doc, live) {
  const A = isObj(doc.analysis) ? doc.analysis : {};
  if (!Array.isArray(A.rules)) return pend(A, "rules", live);
  const R = A.rules.filter(isObj);
  const bad = R.filter((r) => !r.ok);
  const nc = Array.isArray(A.nextClip) ? A.nextClip.filter((r) => isObj(r) && !r.ok) : [];
  const row = (r) =>
    `<div class="chk ${r.na ? "na" : r.ok ? "ok" : "bad"}"><span class="t">${r.na ? "—" : r.ok ? "DA" : "NU"}</span><span>${esc(r.name)}${r.ev ? ` <span class="tag">${esc(r.ev)}</span>` : ""}${ruleTag(r.id)}</span>${r.detail || r.src ? `<span class="d">${esc(r.detail || "")}${!r.ok && r.why ? `${r.detail ? " · " : ""}de ce contează: ${esc(r.why)}` : ""}${r.src && !r.ok ? ` · de unde: ${esc(r.src)}` : ""}</span>` : ""}</div>`;
  const rank = (r) => {
    const m = curW()?.rules?.[r.id]?.mode;
    return m === "semn+" ? 0 : m === "nimic" ? 2 : 1;
  };
  /* ce a reparat deja varianta nouă nu mai e de făcut */
  const mended = clipAdvice(doc).nou
    ? bad.filter((r) => (A.rewrite.fixed || []).includes(r.id)).length
    : 0;
  return `<p><b>${esc(A.rulesPass)} din ${esc(A.rulesTotal)}</b> reguli trecute.${naOf(A) && A.rulesTotal < R.length ? ` ${naTxt(naOf(A), "clipul")}` : ""}${mended ? ` Varianta nouă repară deja ${mended === bad.length ? "tot ce a picat" : `${mended} din cele ${bad.length} picate`}.` : ""}${bad.length ? " Au picat:" : ""}</p>${bad
    .slice()
    .sort((a, b) => rank(a) - rank(b))
    .map(row)
    .join(
      "",
    )}${nc.length ? `<p class="small" style="margin-top:10px"><b>Din bucla ta (ce ai hotărât să încerci), neîndeplinite:</b></p>${nc.map(row).join("")}` : ""}
 <details><summary>Toate regulile</summary>${R.map(row).join("")}</details>
 <p class="small">Reguli generale pentru clipuri scurte, valabile pentru orice fel de conținut. Eticheta arată de unde vine fiecare: ghidul unei platforme, un studiu sau doar practica creatorilor. Niciuna nu spune câte vizualizări iei<span class="cx">; care contează la tine se află după ce destule clipuri analizate aici au cifre (cel puțin 10 care o trec și 10 care o pică)</span>.</p>`;
}
function secEvid(doc, live) {
  const A = isObj(doc.analysis) ? doc.analysis : {};
  if (!S.loaded.clips || !curW()) return pend(A, "evid", live);
  const words = fnum(doc.words);
  const ev = evidenceFor(doc.sheet, doc.kind, words);
  const act = ev.rows.filter((r) => r.active);
  const lines = act.map(
    (r) =>
      `<li><b>${esc(r.label)}</b>: clipul tău ${r.has == null ? "necunoscut" : r.has ? "îl are" : "nu îl are"}; la tine, clipurile cu el au pe la ${fmt(r.s.ma)} vizualizări, cele fără pe la ${fmt(r.s.mb)} (${r.s.na} și ${r.s.nb} clipuri): ${esc(evidenceLabel(r.s)[0])}.</li>`,
  );
  if (curW()?.items?.words?.active)
    lines.push(
      `<li><b>Text scurt (≤250 de cuvinte)</b>: clipul tău are ${words != null ? esc(words) : "un număr necunoscut de"} cuvinte; la tine, ${ev.words.rho == null ? "nu se poate socoti încă dacă lungimea contează" : `la clipurile cu text mai lung rămân mai ${ev.words.rho < 0 ? "puțini" : "mulți"} oameni după 10 secunde (${esc(wordsLabel(ev.words)[0])})`}.</li>`,
    );
  return `${lines.length ? `<p>${fnum(A.evid?.of) ? `<b>${esc(A.evid.hit)} din ${esc(A.evid.of)}</b> semne bune la clipul ăsta. ` : ""}În scor intră doar:</p><ul>${lines.join("")}</ul>` : `<p>Nu știu încă ce contează la tine: ${fnum(ev.n) ? `am doar ${cl(ev.n)} cu cifre la 7 zile` : "niciun clip nu are încă cifre la 7 zile"}.</p>`}<p class="small">${(() => {
    const off = ev.rows.filter((r) => !r.active);
    if (!off.length) return "";
    const g = {};
    off.forEach((r) => {
      const l =
        r.s.time != null && Math.abs(r.s.time) >= 0.5
          ? "s-au schimbat odată cu luna, deci nu se știe ce a contat"
          : r.lab === "semn, nu dovadă"
            ? "au doar un semn, nu o dovadă"
            : r.lab === "destul de sigur"
              ? "au destulă dovadă, dar încă nu sunt puse în scor"
              : r.lab === "nu se poate ști"
                ? "nu se pot socoti încă"
                : "n-au făcut nicio diferență";
      g[l] = (g[l] || 0) + 1;
    });
    return (
      `${lines.length ? `Celelalte ${off.length} lucruri la care mă uit` : `Cele ${off.length} lucruri la care mă uit`} nu intră în scor: ` +
      Object.entries(g)
        .map(([l, n]) => `${n} ${l}`)
        .join("; ") +
      ` (din ${esc(ev.n)} clipuri cu cifre la 7 zile).`
    );
  })()}</p><details><summary>Tabelul complet</summary>${evidHtml(ev, words)}</details>`;
}
function secLawsOld(doc, live) {
  const A = isObj(doc.analysis) ? doc.analysis : {};
  if (!Array.isArray(A.laws)) return pend(A, "laws", live);
  const L = A.laws
    .filter(isObj)
    .sort((a, b) => (a.honest === false ? 0 : 1) - (b.honest === false ? 0 : 1));
  if (!L.length) return '<p class="small">Nicio lege numită.</p>';
  return (
    lawsHtml(L.slice(0, 4), doc.script) +
    (L.length > 4
      ? `<details><summary>Încă ${L.length - 4}</summary>${lawsHtml(L.slice(4), doc.script)}</details>`
      : "") +
    '<p class="small">Statutul e al studiilor din atlas, nu al clipurilor tale.</p>'
  );
}
function secLessons() {
  const L = Array.isArray(S.meta.lessons)
    ? S.meta.lessons.filter((x) => typeof x === "string")
    : [];
  const inv = invatatHtml("clip");
  if (!L.length && !inv)
    return '<p class="small">Încă nimic de spus. Laboratorul învață după ce vin cifrele reale ale clipurilor analizate aici (la 48 de ore și la 7 zile după postare); verificarea rulează singură, în fiecare zi.</p>';
  return `${
    L.length
      ? `<ul class="lessons">${L.slice(0, 5)
          .map((t) => `<li>${esc(t)}</li>`)
          .join(
            "",
          )}</ul><p class="small"><a href="#auto">Tot ce a învățat și ce a schimbat singur</a></p>`
      : ""
  }${inv}`;
}
function secFrames(doc, live) {
  if (S.liveDoc === doc && S.liveFrames?.length)
    return `<div class="strip">${S.liveFrames.map((f) => `<figure><img src="${f.url}" alt=""><figcaption>${esc(f.label)}</figcaption></figure>`).join("")}</div>`;
  if (doc.contactSheet)
    return `<img src="${esc(pozaLa(doc.contactSheet))}" alt="Cadrele clipului" style="max-width:100%;border-radius:8px">`;
  return '<p class="small">' + (live ? "se scot cadrele…" : "Fără cadre salvate.") + "</p>";
}

$("#newBox")
  .querySelector("summary")
  ?.addEventListener("click", () => {
    S.newBoxTouched = true;
  });
/* ---------- linkurile postării ---------- */
const LINK_HOSTS = [
  ["tiktok", "TikTok", /(^|\.)tiktok\.com$/],
  ["instagram", "Instagram", /(^|\.)instagram\.com$/],
  ["youtube", "YouTube", /(^|\.)(youtube\.com|youtu\.be)$/],
  ["facebook", "Facebook", /(^|\.)(facebook\.com|fb\.watch)$/],
];
function parseLinks(text) {
  const ok = [],
    bad = [];
  for (const raw of String(text || "")
    .split(/\s+/)
    .map((x) => x.trim())
    .filter(Boolean)) {
    let u = null;
    try {
      u = new URL(raw);
    } catch {}
    const h =
      u && u.protocol === "https:"
        ? LINK_HOSTS.find(([, , re]) => re.test(u.hostname.toLowerCase()))
        : null;
    if (h) {
      if (!ok.some((x) => x.url === u.href)) ok.push({ url: u.href, platform: h[0] });
    } else bad.push(raw);
  }
  return { ok, bad };
}
const linkName = (p) => (LINK_HOSTS.find((h) => h[0] === p) || [, "link"])[1];
function linksHtml(c) {
  const L = (Array.isArray(c.links) ? c.links : []).filter(
    (l) => isObj(l) && /^https:\/\//.test(String(l.url || "")),
  );
  return L.length
    ? `<div class="row" style="gap:6px;margin:6px 0">${L.map((l) => `<a class="ghost lk" href="${esc(l.url)}" target="_blank" rel="noopener">Vezi pe ${esc(linkName(l.platform))}</a>`).join("")}</div>`
    : "";
}
/* vidIQ: răspunsul nu are o formă documentată, așa că îl citesc cu grijă: caut id-ul jobului și cel mai lung text */
function findKey(o, k, d = 0) {
  if (!o || typeof o !== "object" || d > 6) return null;
  if (typeof o[k] === "string" && o[k]) return o[k];
  for (const v of Object.values(o)) {
    const r = findKey(v, k, d + 1);
    if (r) return r;
  }
  return null;
}
function longestText(o, d = 0) {
  if (typeof o === "string") return o;
  if (!o || typeof o !== "object" || d > 6) return "";
  let best = "";
  for (const v of Object.values(o)) {
    const t = longestText(v, d + 1);
    if (t.length > best.length) best = t;
  }
  return best;
}
const allText = (r) => {
  const p = r?.payload;
  if (typeof p === "string") return p;
  const t = (Array.isArray(r?.content) ? r.content : [])
    .filter((b) => b?.type === "text")
    .map((b) => {
      try {
        return JSON.parse(b.text);
      } catch {
        return b.text;
      }
    });
  return p && typeof p === "object" ? p : t.length === 1 ? t[0] : t;
};
const statusOf = (pr) => {
  const k = findKey(pr, "status");
  if (k) return String(k).toLowerCase();
  const m =
    typeof pr === "string" && pr.match(/status\W{0,4}(completed|failed|expired|inprogress)/i);
  return m ? m[1].toLowerCase() : "";
};
const looksLikeWalk = (t) =>
  typeof t === "string" &&
  t.length > 200 &&
  !/^https?:\/\/\S+$/.test(t.trim()) &&
  (t.match(/\s/g) || []).length >= 30;
const VQ_KEY = "lab-vidiq-jobs";
const vqJobs = () => {
  try {
    return JSON.parse(localStorage.getItem(VQ_KEY) || "{}") || {};
  } catch {
    return {};
  }
};
const vqSave = (url, job) => {
  try {
    const j = vqJobs();
    if (job) j[url] = { job, at: Date.now() };
    else delete j[url];
    localStorage.setItem(VQ_KEY, JSON.stringify(j));
  } catch {}
};
async function vidiqWatch(url, progress) {
  /* un job pornit în ultimele 24 de ore pentru același link se reia, fără credite noi */
  const old = vqJobs()[url];
  let job = old && Date.now() - old.at < 864e5 ? old.job : null;
  if (!job) {
    const r = await S.mcp.callTool(
      "vidIQ",
      "vidiq_watch_shortform_content",
      { url },
      { cache: false },
    );
    const p0 = allText(r);
    job = findKey(p0, "mcpJobId");
    if (!job) {
      const t = longestText(p0);
      if (looksLikeWalk(t)) return t;
      throw {
        message: "vidIQ n-a dat o descriere de clip (poate e o postare cu poze, nu un clip video)",
      };
    }
    vqSave(url, job);
  } else progress("reiau jobul vidIQ pornit mai devreme pentru același link (fără credite noi)…");
  const t0 = Date.now();
  let fails = 0;
  for (let i = 0; ; i++) {
    await new Promise((res) => setTimeout(res, i < 3 ? 5000 : 8000));
    let pr;
    try {
      pr = allText(
        await S.mcp.callTool("vidIQ", "vidiq_job_poll", { mcpJobId: job }, { cache: false }),
      );
      fails = 0;
    } catch (err) {
      if (
        [
          "needs_reauth",
          "server_not_connected",
          "not_in_manifest",
          "blocked_by_policy",
          "approval_required",
          "not_granted",
          "capability_disabled",
          "held_export",
        ].includes(err?.code)
      )
        throw err;
      if (++fails >= 5)
        throw {
          message:
            "vidIQ nu răspunde acum. Jobul e ținut minte: pornește din nou analiza cu același link și îl reiau, fără credite noi",
        };
    }
    const stt = statusOf(pr);
    progress(`vidIQ se uită la clip… (${Math.round((Date.now() - t0) / 1000)} s)`);
    if (stt === "completed") {
      vqSave(url, null);
      const t = longestText(isObj(pr) && pr.result != null ? pr.result : pr);
      if (!looksLikeWalk(t)) throw { message: "vidIQ a terminat, dar fără o descriere de clip" };
      return t;
    }
    if (stt === "failed" || stt === "expired") {
      vqSave(url, null);
      throw {
        message:
          "vidIQ n-a reușit" +
          (isObj(pr) && pr.refunded === false
            ? " și spune că nu returnează creditele"
            : " (creditele se returnează automat)"),
      };
    }
    if (Date.now() - t0 > 6 * 60 * 1000)
      throw {
        message:
          "vidIQ n-a terminat în 6 minute. Jobul e ținut minte: pornește din nou analiza cu același link și îl reiau, fără credite noi",
      };
  }
}
const mcpMsg = (e) =>
  ({
    needs_reauth: "reconectează vidIQ în claude.ai, la Setări → Conectori",
    server_not_connected: "vidIQ nu e conectat la contul tău claude.ai (Setări → Conectori)",
    not_in_manifest: "n-ai permis paginii să folosească vidIQ",
    blocked_by_policy: "vidIQ nu e disponibil aici",
    approval_required: "trebuie să aprobi folosirea vidIQ",
    tool_error: "vidIQ a răspuns cu o eroare: " + String(e?.message || "").slice(0, 160),
  })[e?.code] ||
  e?.message ||
  e?.code ||
  "n-a mers";
$("#fNew").addEventListener("submit", (e) => {
  e.preventDefault();
  submitNow();
});
/* Cine scrie aici că e în pericol primește întâi numerele, ca acasă, și nimic nu pleacă la Claude. Dacă era un text de
   verificat, apasă încă o dată; până atunci întoarce true. Se uită la apăsarea butonului, nu la trimitere: o dată
   necompletată ar opri formularul înainte. */
$("#bGo").addEventListener("click", (e) => helpFirst() && e.preventDefault());
function helpFirst() {
  const box = $("#nHelp"),
    all = [...document.querySelectorAll("#fNew textarea, #fNew input")]
      .filter((x) => /^text/.test(x.type))
      .map((x) => foldA(x.value)),
    said = all.find(inDanger);
  const again = said && box.dataset.said === said;
  /* un semn nesigur nu oprește analiza: un rând cu numerele stă deasupra rezultatului */
  $("#nLine").innerHTML = !said && all.some(maybeDanger) ? hLineHtml() : "";
  $("#nLine").hidden = !$("#nLine").innerHTML;
  if (!said || again) {
    box.hidden = !said;
    return false;
  }
  box.dataset.said = said;
  box.innerHTML = `${hHelpHtml({ fel: "material" })}<p class="small">Era un text de verificat? Apasă încă o dată „Pornește analiza”.</p>`;
  box.hidden = false;
  box.scrollIntoView({ block: "nearest" });
  return true;
}
/* Pornește ce e în formular; se termină când rezultatul e gata sau când a spus ce lipsește (#goNote). Așa îl pornește și
   căsuța de acasă. */
const submitNow = () => ({ film: submitFilm, ad: submitAd })[fmtNow()]?.() ?? submitClip();
async function submitClip() {
  if ((S.db && !S.canEdit) || S.running) return;
  S.pick = null;
  S.flash = null;
  S.oldDoc = null;
  S.running = true;
  const btn = $("#bGo");
  btn.disabled = true;
  dayFill();
  const name = $("#nTitle").value.trim(),
    day = $("#nDay").value || today(),
    kind = $("#nKind").value,
    file = $("#nVideo").files[0];
  let raw = $("#nScript").value;
  const posted = $("#nPosted")?.checked !== false;
  const keyword = $("#nKeyword")?.value.trim() || "";
  const platforms = [...document.querySelectorAll("input[name=plat]:checked")].map((x) => x.value);
  const lk = parseLinks($("#nLinks").value);
  const useVq = !!(S.mcp && $("#nVidiq")?.checked);
  const vqLink = lk.ok.find((l) => l.platform !== "facebook");
  const stop = (m) => {
    $("#goNote").textContent = m;
    S.running = false;
    btn.disabled = false;
  };
  if (lk.bad.length)
    return stop(
      "Linkul nu e bun (trebuie să înceapă cu https:// și să fie de pe TikTok, Instagram, YouTube sau Facebook): " +
        lk.bad.join(" "),
    );
  if (!raw.trim() && !(useVq && vqLink))
    return stop(
      useVq
        ? "Pentru vidIQ pune un link de TikTok, Instagram sau YouTube, sau lipește scriptul."
        : S.mcp
          ? "Lipește scriptul sau pune linkul și bifează citirea cu vidIQ."
          : "Lipește scriptul sau textul pe care îl spui.",
    );
  $("#goNote").textContent = "";
  const slug =
    (name
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "") || "clip") +
    "-" +
    day.replace(/-/g, "");
  const doc = {
    slug,
    name,
    day,
    kind,
    source: "app",
    real: {},
    links: lk.ok,
    ...(posted ? {} : { draft: true }),
    ...(keyword ? { keyword } : {}),
    platforms,
    analysis: {
      at: new Date().toLocaleString("ro-RO"),
      atISO: new Date().toISOString(),
      weightsId: curW()?.id || null,
      version: "general-1",
      state: {},
    },
  };
  const A = doc.analysis;
  S.liveDoc = doc;
  S.liveFrames = [];
  if (S.packs) delete S.packs[slug];
  const copts = { keyword, platforms };
  let chk = checkScript(raw, copts);
  const setChk = () => clipPut(doc, chk, raw);
  setChk();
  const ctx = mkCtx(doc, { chk, live: true });
  const st = ctx.st;
  S.newBoxTouched = true;
  $("#newBox").open = false;
  S.unsaved = null;
  renderResult(doc, true);
  toTop();
  let saved = false,
    aborted = false,
    half = "";
  try {
    let lim = null;
    try {
      lim = S.sample ? await S.sample.limits() : null;
    } catch {}
    /* 0 linkul, citit de vidIQ (doar dacă ai bifat) */
    let walk = "";
    if (useVq && vqLink) {
      st("link", "run", "vidIQ primește linkul…");
      try {
        walk = await vidiqWatch(vqLink.url, (m) => st("link", "run", m));
        A.walkthrough = walk.slice(0, 12000);
        A.walkSource = vqLink.url;
        ctx.walk = A.walkthrough;
        st("link", "ok", `descrierea a venit (${walk.length} caractere)`);
      } catch (err) {
        st("link", "err", "vidIQ: " + mcpMsg(err));
      }
      if (walk && !raw.trim()) {
        if (S.sample) {
          st("link", "run", "Claude scoate scriptul din descriere…");
          try {
            const r = await askJSON(
              `Mai jos e descrierea unui clip vertical, scrisă de un instrument (vidIQ), scenă cu scenă. Scoate din ea DOAR ce spune vocea sau omul din clip, cuvânt cu cuvânt cât se poate, câte o propoziție pe rând, în ordinea din clip, cu cifrele scrise cu cifre. Nu inventa nimic; dacă descrierea nu redă vorbele, întoarce o listă goală.\nRăspunde DOAR cu JSON: {"sentences":["..."]}\n\nDESCRIERE:\n${walk.slice(0, 12000)}`,
              { modelTier: "default" },
            );
            const ss = (Array.isArray(r?.sentences) ? r.sentences : [])
              .map((x) => String(x).trim())
              .filter(Boolean);
            if (ss.length) {
              raw = ss.join("\n");
              chk = checkScript(raw, copts);
              ctx.chk = chk;
              setChk();
              doc.scriptFrom = "vidIQ";
              st(
                "link",
                "ok",
                `descrierea a venit; scriptul scos din ea are ${chk.n} ${de(chk.n)}propoziții (verifică-l, poate avea greșeli)`,
              );
            } else
              st(
                "link",
                "err",
                "descrierea a venit, dar nu redă vorbele; lipește scriptul și pornește din nou",
              );
          } catch (err) {
            st("link", "err", "scriptul nu s-a putut scoate: " + errMsg(err));
          }
        } else
          st("link", "err", "descrierea a venit, dar fără Claude nu pot scoate scriptul din ea");
      }
    } else
      st(
        "link",
        "skip",
        lk.ok.length ? "linkul e salvat lângă clip; nu l-am citit cu vidIQ" : "fără link",
      );
    if (!chk.n) {
      for (const [k] of STEPS) if (k !== "link") st(k, "skip", "oprit: fără script");
      $("#goNote").textContent =
        (A.state.link?.s === "err" ? "La link: " + A.state.link.m + ". " : "") +
        "Nu am niciun script de judecat, deci nu am rulat restul și nu am salvat nimic. Lipește scriptul și pornește din nou.";
      aborted = true;
      return;
    }
    /* 1 cadrele: multe, din tot clipul */
    if (file) {
      st("frames", "run", "se deschide clipul…");
      try {
        const fr = await extractFrames(file, chk, (f, i, n) => {
          if (f) {
            S.liveFrames.push(f);
            upd("frames", secFrames(doc, true));
          }
          st("frames", "run", `${i + 1} din ${n} ${de(n)}cadre`);
        });
        doc.dur = fr.dur;
        ctx.dur = fr.dur;
        ctx.frames = fr.frames;
        if (!fr.frames.length)
          throw new Error("n-am putut scoate niciun cadru din clip în acest browser");
        ctx.pack = await frameGrids(fr, lim);
        if (ctx.pack) {
          S.packs = S.packs || {};
          S.packs[slug] = ctx.pack;
        }
        st(
          "frames",
          "ok",
          `${fr.frames.length} ${de(fr.frames.length)}cadre din ${Math.round(fr.dur)} s, câte unul la ${secTxt(fr.step)}${fr.failed ? `; ${fr.failed} n-au putut fi scoase` : ""}${ctx.pack ? `; Claude primește ${ctx.pack.frames === fr.frames.length ? "toate" : ctx.pack.frames + " dintre ele"}, în ${ctx.pack.blobs.length} ${ctx.pack.blobs.length === 1 ? "imagine" : "imagini"}` : "; aici Claude nu poate primi imagini, deci judecă doar textul"}`,
        );
      } catch (err) {
        st("frames", "err", err.message || "cadrele nu s-au putut scoate");
      }
    } else
      st(
        "frames",
        "skip",
        ctx.walk
          ? "fără fișier video: vidIQ a descris clipul"
          : "fără fișier video: se judecă doar scriptul",
      );
    /* proba fișierului (lumină, clipiri, sunet) merge pe lângă pașii cu Claude, ca să nu țină pe nimeni în loc */
    ctx.fisier = file
      ? pbMasoara(file, S.halt?.signal)
          .then((v) => {
            if (!v) return;
            doc.fisier = v;
            upd("seen", secSeen(doc, true));
          })
          .catch(() => {})
      : null;
    if (ctx.dur) {
      chk = checkScript(raw, { ...copts, dur: ctx.dur });
      ctx.chk = chk;
      setChk();
    }
    upd("seen", secSeen(doc, true));
    await clipPics(doc, ctx);
    /* Ce era sub același nume se pune deoparte înainte de prima salvare; de aici încolo, ce vine se salvează după fiecare pas, ca o
       pagină închisă să nu piardă ce s-a plătit deja. */
    let kept = "",
      ready = false,
      over = false;
    const before = async () => {
      const ex = await S.db.doc("clips/" + slug).get();
      if (ex.exists) {
        const o = ex.data() || {};
        Object.assign(doc, { real: {}, ...othersOf(o, lk.ok) });
        if (Array.isArray(o.analysisHistory)) doc.analysisHistory = o.analysisHistory;
        if (!doc.thumb && o.thumb) doc.thumb = o.thumb;
        if (doc.dur == null && o.dur != null) doc.dur = o.dur;
        kept = "; cifrele reale de dinainte au rămas";
        if (isObj(o.analysis)) {
          await clipArchive({ ...o, slug });
          over = true;
          kept += ", analiza veche e păstrată în istoric";
        }
      } else
        doc.real = {
          note: posted
            ? "Așteaptă cifrele reale (48 h și 7 zile)."
            : "Ciornă: nu e postată, deci nu are cifre.",
        };
      ready = true;
    };
    const write = putFirst("clips/" + slug, doc, lk.ok);
    if (S.db)
      try {
        await before();
      } catch (err) {
        midSave(ctx, err);
      }
    if (ready)
      ctx.keep = saveLine(async (more) => {
        /* peste o analiză dinainte se scrie abia când are ce să-i ia locul */
        if (over && !more && !clipBegan(A)) return;
        try {
          await write(halfClip(doc, more));
          half = HALF_OK;
          midSave(ctx);
        } catch (err) {
          if (half) half = PART_OK;
          midSave(ctx, err);
        }
      });
    /* 2 regulile generale, 3 fișa (cu imaginile), 4 psihologia, 5 datele tale, 6 sfaturile, 7 spectatorii */
    await runClip(ctx);
    await ctx.fisier;
    /* 8 salvarea (înainte de calibrare, ca o calibrare lungă să nu țină clipul nesalvat) */
    st("save", "run");
    try {
      if (!S.db) throw { message: "baza de date nu e disponibilă" };
      if (!ready) await before();
      fitClip(doc);
      A.state.save = { s: "ok", m: `salvat ca „${slug}”${kept}` };
      try {
        await write(doc);
      } catch (err) {
        A.state.save = null;
        throw err;
      }
      saved = true;
      setStep("save", "ok", A.state.save.m);
    } catch (err) {
      st("save", "err", notSaved(err, half));
    }
    /* 9 verificarea panelului, o singură dată pentru fiecare variantă de panel */
    await stepCalib(ctx);
    if (saved) {
      try {
        await clipWrite(slug, { analysis: A });
      } catch (err) {}
    }
    upd("panel", secPanel(doc, true));
    upd("score", secScore(doc, true));
  } finally {
    S.running = false;
    btn.disabled = false;
    S.unsaved = saved || aborted ? null : doc;
    if (saved) S.clips = S.clips.filter((c) => c.slug !== slug).concat([doc]);
    if (aborted) {
      $("#newBox").open = true;
      renderResultBox();
    } else renderResult(doc, false);
  }
}

/* pașii la rând; după fiecare, ce e gata se salvează */
async function runClip(ctx) {
  const keep = () => ctx.keep?.();
  stepRules(ctx);
  await keep();
  await stepSheet(ctx);
  await keep();
  await stepJudge(ctx);
  applyLoop(ctx);
  if (ctx.live) upd("rules", secRules(ctx.doc, true));
  await keep();
  await stepPsych(ctx);
  stepEvid(ctx);
  await keep();
  await stepAdvice(ctx);
  await keep();
  await stepRewrite(ctx);
  await keep();
  await stepPanel(ctx);
}
/* a venit ceva de păstrat, chiar dacă pasul n-a mers până la capăt */
const clipBegan = (A) =>
  RUN_C.some((k) => A.state?.[k]?.s === "ok") ||
  [A.psych?.items, A.rewrite?.alts, A.panel?.personas].some((L) => L?.length);
/* cadrele, salvate înainte de cererile lungi: o reluare are nevoie de ele, iar videoul nu se mai poate citi după ce închizi pagina */
async function clipPics(doc, ctx) {
  if (!S.assets || !ctx.frames?.length) return;
  try {
    doc.thumb = (await S.assets.upload(ctx.frames[0].blob)).id;
  } catch {}
  try {
    const cs = await contactSheet(ctx.frames);
    if (cs) doc.contactSheet = (await S.assets.upload(cs)).id;
  } catch {}
  if (ctx.pack)
    try {
      const ids = [];
      for (const b of ctx.pack.blobs) ids.push((await S.assets.upload(b)).id);
      doc.vision = { ids, frames: ctx.pack.frames, note: ctx.pack.note };
    } catch {}
}
/* analiza dinainte, cu textul ei, la „Analize mai vechi” */
const clipArchive = (o) =>
  S.db.doc("analyses/" + oldId(o.slug, o.analysis)).set({
    slug: o.slug,
    at: o.analysis.at || "",
    atISO: o.analysis.atISO || "",
    analysis: o.analysis,
    sheet: o.sheet || null,
    script: o.script || null,
    raw: o.raw || "",
    input: { by: o.by || null, notes: o.notes || null },
    savedAt: new Date().toISOString(),
  });
/* Un update se unește cu ce era, și înăuntrul analizei: ce nu mai e în cea nouă (semnul că s-a oprit la jumătate, lista de lipsuri)
   ar rămâne din cea veche. De aceea se citește documentul de acum și se scrie întreg, cu câmpurile astea înlocuite; cifrele reale și
   lecțiile, scrise poate între timp de altcineva, rămân cum sunt în bază. */
async function putWhole(path, up) {
  const now = await S.db.doc(path).get();
  if (!now.exists) throw { code: "not_found", message: "analiza nu mai e în bază" };
  await S.db.doc(path).set({ ...now.data(), ...JSON.parse(JSON.stringify(up)) });
}
const clipWrite = (slug, up) => putWhole("clips/" + slug, up);
/* Cifrele reale, lecțiile și linkurile le poate scrie și altcineva (alt telefon, verificarea de fiecare zi) cât se lucrează aici. */
const othersOf = (o, typed) => {
  const L = hObjs(o.links);
  return {
    ...(isObj(o.real) ? { real: o.real } : {}),
    ...(o.lessons != null ? { lessons: o.lessons } : {}),
    links: L.concat(typed.filter((l) => !L.some((x) => x.url === l.url))),
  };
};
/* Salvările unei analize noi. Prima scrie documentul întreg, iar ce e al altora se citește din bază chiar înainte, nu de la
   începutul analizei; următoarele nu mai ating ce e al altora. doc = documentul de pe ecran, care le arată și el. */
function putFirst(path, doc, typed) {
  let there = false;
  return async (d) => {
    const { real, lessons, links, draft, ...rest } = JSON.parse(JSON.stringify(d)),
      now = await S.db.doc(path).get();
    if (there && now.exists) return S.db.doc(path).set({ ...now.data(), ...rest });
    if (now.exists) Object.assign(doc, othersOf(now.data() || {}, typed));
    const own = { real, lessons, links, draft, ...rest };
    for (const k of ["real", "lessons", "links"]) if (doc[k] != null) own[k] = doc[k];
    await S.db.doc(path).set(JSON.parse(JSON.stringify(own)));
    there = true;
  };
}

/* ---------- reluarea: ce a picat, sau o analiză veche refăcută cu versiunea nouă (fără să mai încarci clipul) ---------- */
document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-rerun]");
  if (!b || S.running || !S.canEdit || !S.db || !S.sample) return;
  const c =
    [...(S.films || []), ...S.ads].find((x) => x.slug === b.dataset.slug) ||
    S.clips.find((x) => x.slug === b.dataset.slug);
  if (c)
    (isAd(c) ? rerunAd : isFilm(c) ? rerunFilm : rerun)(
      c,
      b.dataset.rerun === "all" ? "all" : "failed",
    );
});
async function rerun(src, mode) {
  S.running = true;
  S.noCache = true;
  S.flash = null;
  S.oldDoc = null;
  const btn = $("#bGo");
  if (btn) btn.disabled = true;
  const doc = JSON.parse(JSON.stringify(src));
  delete doc.id;
  const old = isObj(src.analysis) ? JSON.parse(JSON.stringify(src.analysis)) : null;
  const chk = clipReadAgain(doc, mode === "all");
  let A;
  if (mode === "all" || !old) {
    A = {
      at: new Date().toLocaleString("ro-RO"),
      atISO: new Date().toISOString(),
      weightsId: curW()?.id || null,
      version: "general-1",
      state: {},
      rerunOf: old?.atISO || null,
    };
    if (old?.walkthrough) {
      A.walkthrough = old.walkthrough;
      A.walkSource = old.walkSource || null;
    }
    if (isObj(old?.state?.frames)) A.state.frames = { ...old.state.frames };
    if (isObj(old?.state?.link)) A.state.link = { ...old.state.link };
  } else {
    A = JSON.parse(JSON.stringify(old));
    A.state = isObj(A.state) ? A.state : {};
  }
  doc.analysis = A;
  if (mode === "all") clipPut(doc, chk, doc.raw);
  S.liveDoc = doc;
  S.liveFrames = [];
  renderResult(doc, true);
  toTop();
  let lim = null;
  try {
    lim = await S.sample.limits();
  } catch {}
  let pack = lim?.images ? await packFromDoc(doc) : null;
  if (pack) {
    const maxN = Math.max(1, Math.floor(fnum(lim.images.maxCount) || 1)),
      maxB = fnum(lim.images.maxInputBytes) || 4e6;
    const keep = pack.blobs.filter((b) => b.size <= maxB).slice(0, maxN);
    if (!keep.length) pack = null;
    else if (keep.length < pack.blobs.length)
      pack = {
        ...pack,
        blobs: keep,
        frames: 0,
        part: keep.length,
        note:
          pack.note +
          ` Aici primești doar ${keep.length === 1 ? "prima" : "primele " + keep.length} dintre aceste imagini (atât încap acum).`,
      };
  }
  const ctx = mkCtx(doc, { chk, pack, live: true });
  if (mode !== "all" && isObj(A.state.frames) && A.state.frames.s === "ok") {
    const fm = String(A.state.frames.m || "").replace(/; la reluare.*$/, "");
    const add = pack?.part
      ? `; la reluare, aici au încăput doar ${pack.part === 1 ? "prima imagine" : "primele " + pack.part + " imagini"}`
      : !pack && (doc.vision || doc.contactSheet)
        ? "; la reluare, aici Claude n-a putut primi imagini"
        : "";
    A.state.frames.m = fm + add;
  }
  if (mode === "all")
    ctx.st(
      "frames",
      pack ? "ok" : "skip",
      pack
        ? `folosesc cadrele salvate la analiza de atunci (${pack.frames ? `${pack.frames} ${de(pack.frames)}cadre` : pack.part ? `doar ${pack.part === 1 ? "prima imagine" : "primele " + pack.part + " imagini"}: atât încap aici` : "o grilă"})`
        : (doc.vision || doc.contactSheet) && !lim?.images
          ? "cadrele sunt salvate, dar aici Claude nu poate primi imagini: se judecă doar scriptul"
          : "n-am cadre salvate: se judecă doar scriptul",
    );
  const all = mode === "all" || !old,
    /* ce se scrie în bază; restul documentului rămâne cum e acolo */
    fields = (d) => ({
      analysis: d.analysis,
      sheet: d.sheet ?? null,
      ...(Array.isArray(d.applied) ? { applied: d.applied } : {}),
      ...(all
        ? Object.fromEntries(
            ["script", "s1", "words", "sentences", "by", "notes"].map((k) => [k, d[k] ?? null]),
          )
        : {}),
    });
  let ok = false,
    back = false,
    half = "";
  try {
    if (!chk.n) throw { message: "clipul nu are script salvat" };
    if (all && old)
      try {
        await clipArchive({ ...src, slug: doc.slug, analysis: old });
      } catch (err) {
        throw {
          back: true,
          message: `Analiza n-a pornit: cea dinainte nu s-a putut pune la „Analize mai vechi” (${whyF(err)}), iar peste ea nu scriu. A rămas cum era.`,
        };
      }
    ctx.keep = saveLine(async (more) => {
      if (all && old && !more && !clipBegan(A)) return;
      try {
        const h = halfClip(doc, more);
        /* reluarea unui pas nu face dintr-o analiză terminată una oprită la jumătate */
        if (!all && !old.partial) delete h.analysis.partial;
        await clipWrite(doc.slug, fields(h));
        half = HALF_OK;
        midSave(ctx);
      } catch (err) {
        if (half) half = PART_OK;
        midSave(ctx, err);
      }
    });
    if (all) {
      await runClip(ctx);
      if (old && !clipBegan(A))
        throw {
          back: true,
          message: `Claude n-a răspuns la niciun pas (${ctx.rl === "cancelled" ? "ai oprit-o tu" : ctx.rl ? "ai atins limita de folosire; încearcă mai târziu" : "legătura cu el nu merge acum"}), deci a rămas analiza dinainte.`,
        };
    } else await resumeClip(ctx);
    ctx.st("save", "run");
    delete A.partial;
    A.state.save = {
      s: "ok",
      m:
        mode === "all"
          ? "analiza nouă e salvată; cea veche e păstrată în istoric"
          : "reluat și salvat",
    };
    fitClip(doc);
    await clipWrite(doc.slug, fields(doc));
    ok = true;
    setStep("save", "ok", A.state.save.m);
    if (all || old.partial || failedParts(src).includes("calib")) await stepCalib(ctx);
    try {
      await clipWrite(doc.slug, { analysis: A });
    } catch {}
  } catch (err) {
    if (err?.back) {
      back = true;
      S.flash = { slug: doc.slug, m: err.message };
    } else ctx.st("save", "err", notSaved(err, half || OLD_OK));
  } finally {
    S.running = false;
    S.noCache = false;
    if (btn) btn.disabled = !S.canEdit;
    if (ok) S.clips = S.clips.map((c) => (c.slug === doc.slug ? { ...c, ...doc } : c));
    S.unsaved = ok || back ? null : doc;
    if (!ok) S.pick = back ? doc.slug : null;
    renderResult(back ? src : doc, false);
  }
}
/* Doar ce a picat. Un pas gata nu se mai cere, chiar dacă lângă el a venit între timp altceva; sfaturile se refac doar dacă
   pasul pe care se sprijină lipsea cu totul, iar varianta nouă doar dacă are și ea problema găsită abia acum. */
async function resumeClip(ctx) {
  const { A, doc, chk } = ctx,
    f = failedParts(doc),
    has = (k) => f.includes(k),
    gone = (k) => (k === "sheet" ? !isObj(doc.sheet) : !A.psych?.items?.length),
    lost = ["sheet", "psych"].filter((k) => has(k) && gone(k)),
    keep = () => ctx.keep?.();
  if (!(A.rules || []).length) stepRules(ctx);
  if (has("sheet")) await stepSheet(ctx);
  await keep();
  if (has("judge")) await stepJudge(ctx);
  const sheetBack = has("sheet") && A.state.sheet?.s === "ok";
  if (sheetBack || A.partial) applyLoop(ctx);
  await keep();
  if (has("psych")) await stepPsych(ctx, A.psych?.failed?.length ? A.psych.failed : null);
  if (sheetBack || A.partial) stepEvid(ctx);
  else ctx.evLines = evidenceFor(doc.sheet || null, doc.kind, chk.total).lines;
  await keep();
  if (has("advice") || lost.some((k) => A.state[k]?.s === "ok" || !gone(k))) await stepAdvice(ctx);
  await keep();
  if (has("rewrite")) await stepRewrite(ctx, true);
  if (clipStale(A) && !clipOwed(A.rewrite).length) await stepRewrite(ctx);
  await keep();
  if (has("panel"))
    await stepPanel(
      ctx,
      A.panel?.pers === PERS_VERSION && A.panel.missing?.length ? A.panel.missing : null,
    );
}

/* ---------- butoanele textului nou ---------- */
document.addEventListener("click", async (e) => {
  const b = e.target.closest("[data-copy-rewrite],[data-use-rewrite]");
  if (!b) return;
  const slug = b.dataset.copyRewrite || b.dataset.useRewrite;
  const d =
    (S.oldDoc?.slug === slug ? S.oldDoc : null) ||
    (S.liveDoc?.slug === slug ? S.liveDoc : null) ||
    (S.unsaved?.slug === slug ? S.unsaved : null) ||
    S.clips.find((c) => c.slug === slug);
  const it = d?.analysis?.rewrite?.items;
  if (!Array.isArray(it)) return;
  const text = clipLines(it.filter((x) => isObj(x) && txtOf(x.s))).join("\n");
  if (b.dataset.copyRewrite) {
    const m = b.parentElement.querySelector("[data-copy-msg]");
    try {
      await navigator.clipboard.writeText(text);
      if (m) m.textContent = "Copiat.";
    } catch {
      if (m)
        m.textContent =
          "Nu pot copia direct aici; deschide „Textul nou, simplu” de mai jos și copiază-l de acolo.";
    }
    return;
  }
  if (S.running) return;
  setFmt("clip");
  const nb = $("#newBox");
  nb.open = true;
  S.newBoxTouched = true;
  $("#nScript").value = text;
  $("#nTitle").value = (d.name || "") + " (nou)";
  $("#nKind").value = KINDS.some((k) => k[0] === d.kind) ? d.kind : "altul";
  if ($("#nKeyword")) $("#nKeyword").value = d.keyword || "";
  if (Array.isArray(d.platforms))
    document.querySelectorAll("input[name=plat]").forEach((x) => {
      x.checked = d.platforms.includes(x.value);
    });
  $("#nVideo").value = "";
  if ($("#nPosted")) $("#nPosted").checked = false;
  $("#nDay").value = today();
  $("#goNote").textContent =
    "Textul nou e pus în formular, ca ciornă. Apasă „Pornește analiza” ca să-l verifici.";
  nb.scrollIntoView({
    behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth",
    block: "start",
  });
});

/* ---------- ce s-a văzut în clip ---------- */
function secSeen(doc, live) {
  const A = isObj(doc.analysis) ? doc.analysis : {};
  const f = isObj(A.state) ? A.state.frames : null;
  const seen = isObj(doc.sheet) && typeof doc.sheet.seen === "string" ? doc.sheet.seen : null;
  const V = isObj(doc.vision) ? doc.vision : null;
  const sent = fnum(A.imagesSent) || 0;
  const mem = sent ? S.packs?.[doc.slug] : null;
  const im = (src) =>
    `<img src="${src}" alt="Imagine trimisă lui Claude" style="max-width:100%;border-radius:8px;margin:4px 0">`;
  let imgs = "";
  if (mem) {
    mem.urls = mem.urls || mem.blobs.map((b) => URL.createObjectURL(b));
    imgs = mem.urls.slice(0, sent).map(im).join("");
  } else if (sent && V && Array.isArray(V.ids))
    imgs = V.ids
      .filter((i) => typeof i === "string")
      .slice(0, sent)
      .map((i) => im(esc(pozaLa(i))))
      .join("");
  else if (sent && doc.contactSheet) imgs = im(esc(pozaLa(doc.contactSheet)));
  return `${pbHtml(doc.fisier)}${isObj(f) ? `<p class="small">${esc(f.m || "")}</p>` : ""}${seen ? `<p><b>Ce a văzut Claude în cadre:</b> ${esc(seen)}</p>` : `<p class="small">${live ? "Claude se uită la cadre la pasul fișei…" : "Claude n-a descris imaginile (fără cadre sau fără răspuns)."}</p>`}
 ${imgs ? `<details><summary>Imaginile primite de Claude</summary>${imgs}</details>` : ""}${typeof A.walkthrough === "string" && A.walkthrough ? `<details><summary>Descrierea vidIQ (cadru cu cadru)</summary><div class="stream">${esc(cut(A.walkthrough, 8000))}</div></details>` : ""}
 <p class="small">Claude vede cadre, nu filmul: fără sunet și fără mișcare între cadre. Pentru o vizionare adevărată, cu sunet, pune linkul postării și bifează vidIQ.</p>`;
}

/* ---------- psihologia, pe prima pagină ---------- */
function secPsych(doc, live) {
  if (isAd(doc)) return secPsychR(doc, live);
  const A = isObj(doc.analysis) ? doc.analysis : {};
  const P = isObj(A.psych) ? A.psych : null;
  if (!P) {
    if (Array.isArray(A.laws) && A.laws.length) return secLawsOld(doc, live);
    return pend(A, "psych", live);
  }
  if (!ATLAS.length) return '<p class="small">Se încarcă atlasul de legi…</p>';
  const it = (Array.isArray(P.items) ? P.items : []).filter(isObj);
  const withE = it.map((x) => ({ x, e: atlasById.get(x.id) })).filter((o) => o.e);
  const by = (v) =>
    withE
      .filter((o) => o.x.v === v)
      .sort((a, b) => stRank(a.e) - stRank(b.e) || (a.x.p ?? 99) - (b.x.p ?? 99));
  const da = by("da"),
    nu = by("nu"),
    na = by("na");
  const film = isFilm(doc),
    W = film ? "film" : "clip";
  const sents = film ? fx(doc).sents : Array.isArray(doc.script) ? doc.script : [];
  const where = (p) => (film ? whenF(doc, p) : "Propoziția " + p);
  const card = (o) => {
    const [t, c] = stOf(o.e);
    const s = o.x.p && sents[o.x.p - 1] ? `„${esc(cut(sents[o.x.p - 1], 160))}”` : "";
    const r = stRank(o.e);
    return `<div class="adv"><div class="row"><b>${esc(o.e.title)}</b><span class="${c}">${esc(t)}</span>${o.x.ok === false ? '<span class="tag bad">folosită într-un fel de evitat</span>' : ""}</div>${o.x.p || o.x.s != null ? `<div class="small">${o.x.p ? esc(where(o.x.p)) : ""}${o.x.p && o.x.s != null ? " · " : ""}${o.x.s != null ? "la " + esc(secTxt(o.x.s)) : ""}${s ? ": " + s : ""}</div>` : ""}<div>${esc(o.x.cum)}</div>${o.x.ok === false ? `<div class="small"><b>Ce refuză atlasul:</b> ${esc(o.e.refuse)}</div>` : ""}${r === 2 || r === 3 ? `<div class="small"><b>Atenție:</b> studiile pentru legea asta ${r === 3 ? "n-au trecut când au fost refăcute" : "sunt contestate"}; nu te baza pe ea.</div>` : ""}</div>`;
  };
  const total = fnum(P.total) || ATLAS.length;
  const more = (L, k) =>
    L.length > k
      ? `<details><summary>Încă ${L.length - k}</summary>${L.slice(k).map(card).join("")}</details>`
      : "";
  return `<p><b>A trecut prin ${esc(it.length)} din ${esc(total)} ${de(total)}legi din atlasul Nous.</b> ${da.length} lucrează în ${W}, ${nu.length} s-ar potrivi dar lipsesc, ${na.length} nu se aplică la acest ${W}. ${P.images ? `S-a uitat și la ${esc(P.images)} ${de(P.images)}cadre din video.` : P.imagesNote ? `S-a uitat și la ${esc(P.imagesNote)}.` : "Fără imagini din video: doar după script."}</p>
 <h4>Ce lipsește și ar merge aici (${nu.length})</h4>${nu.slice(0, 5).map(card).join("") || '<p class="small">Nimic.</p>'}${more(nu, 5)}
 <h4>Ce lucrează deja (${da.length})</h4>${da.slice(0, 5).map(card).join("") || '<p class="small">Nimic găsit.</p>'}${more(da, 5)}
 ${na.length ? `<details><summary>Nu se aplică la acest ${W} (${na.length})</summary><p class="small">${na.map((o) => esc(o.e.title)).join(" · ")}</p></details>` : ""}
 ${Array.isArray(P.failed) && P.failed.length ? `<p class="small"><b>${P.failed.length === 1 ? "O parte din legi n-a primit răspuns" : P.failed.length + " părți din legi n-au primit răspuns"}.</b> O poți relua din butonul de sus.</p>` : ""}
 <p class="small">Eticheta („ține”, „efect mic”, „o singură cercetare”, „contestat”, „n-a ținut la refacere”) e despre studiile din atlas, nu despre ${film ? "filmele" : "clipurile"} tale. O lege care „ține” în studii nu garantează vizualizări.</p>`;
}

/* ---------- butonul de reluare ---------- */
function retryBar(doc) {
  if (
    doc.old ||
    !S.canEdit ||
    !S.sample ||
    !S.db ||
    S.running ||
    S.unsaved === doc ||
    !S.clips.some((c) => c.slug === doc.slug)
  )
    return "";
  const f = failedParts(doc);
  const old = isOldAnalysis(doc);
  if (!f.length && !old) return "";
  return `<div class="honest small"><div class="row">${old ? `<button class="acc" data-rerun="all" data-slug="${esc(doc.slug)}">Analizează din nou cu regulile generale și psihologia</button>` : `<button class="ghost" data-rerun="failed" data-slug="${esc(doc.slug)}">${AGAIN(doc)}: ${esc(f.map((x) => clipStep(doc, x)).join(", "))}</button>`}</div>
 <p style="margin:6px 0 0">${old ? "Analiza asta e făcută cu versiunea veche: regulile de dinainte și fără psihologia lege cu lege. Reanalizarea folosește scriptul și cadrele salvate, deci nu trebuie să încarci clipul din nou; analiza veche rămâne în istoric. Folosește din limitele tale Claude, cam " + clipCalls() + " cereri" + (latestCal() ? "." : ", iar prima dată cu panelul nou încă vreo 10, pentru verificarea lui pe clipurile vechi.") : `${doc.analysis?.partial ? "Analiza s-a oprit la jumătate; ce era gata e aici." : "Claude n-a răspuns la tot."} Reluarea folosește același script${(isObj(doc.vision) && Array.isArray(doc.vision.ids) && doc.vision.ids.length) || doc.contactSheet ? (S.imgLim && !S.imgLim.images ? ", fără imagini (aici Claude nu poate primi imagini)" : " și imaginile salvate, cât încap aici") : ", fără imagini (n-au fost salvate)"} și cere doar ce lipsește; ce e gata rămâne.`}</p></div>`;
}
