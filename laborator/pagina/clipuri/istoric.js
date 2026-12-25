/* ---------- timeline ---------- */
function drawTimeline() {
  const svg = $("#timeline");
  const W = svg.clientWidth || 600,
    H = svg.clientHeight || 260;
  const cs = getComputedStyle(svg);
  const list = S.clips
    .filter(
      (c) => c.day && c.kind !== "promo" && !(c.kind === "stire" && c.source !== "app") && !c.draft,
    )
    .sort((a, b) => (a.day || "").localeCompare(b.day || ""));
  $("#graph").hidden = !list.length;
  if (!list.length) return;
  const L = (c) => c.real?.d7 || c.real?.latest || c.real?.h48;
  const pl = 48,
    pr = 10,
    pt = 14,
    pb = 26;
  const x = (i) => pl + (W - pl - pr) * (list.length < 2 ? 0.5 : i / (list.length - 1));
  const vals = list.map((c) => fnum(L(c)?.fy)).filter((v) => v > 0);
  const lo = Math.floor(Math.log10(Math.min(...vals, 1000))),
    hi = Math.max(lo + 1, Math.ceil(Math.log10(Math.max(...vals, 10000))));
  const y = (v) => {
    const a = lo,
      b = hi;
    return (
      pt +
      (H - pt - pb) * (1 - (Math.log10(Math.max(10 ** lo, Math.min(10 ** hi, v))) - a) / (b - a))
    );
  };
  const tick = (e) => {
    const v = 10 ** e;
    return v >= 1e6
      ? `${v / 1e6} ${v / 1e6 === 1 ? "milion" : "milioane"}`
      : v >= 1000
        ? `${v / 1000} ${v / 1000 === 1 ? "mie" : "mii"}`
        : String(v);
  };
  let g = "";
  for (const [v, t] of Array.from({ length: hi - lo + 1 }, (_, k) => [
    10 ** (lo + k),
    tick(lo + k),
  ]))
    g += `<line x1="${pl}" x2="${W - pr}" y1="${y(v)}" y2="${y(v)}" stroke="var(--line)"/><text x="${pl - 4}" y="${y(v) + 4}" text-anchor="end" font-size="11" fill="var(--ink3)">${t}</text>`;
  const pts = list.map((c, i) => ({ c, i, v: L(c)?.fy }));
  const known = pts.filter((p) => p.v);
  g += `<polyline fill="none" stroke="var(--ink2)" stroke-width="1.5" points="${known.map((p) => x(p.i) + "," + y(p.v)).join(" ")}"/>`;
  for (const p of pts) {
    const t = esc(
      `${p.c.day} · ${p.c.slug}: ${p.v ? fmt(p.v) + " din „Pentru tine”" : "așteaptă cifre"}`,
    );
    g += p.v
      ? `<circle cx="${x(p.i)}" cy="${y(p.v)}" r="4.5" fill="var(--acc)"><title>${t}</title></circle>`
      : `<circle cx="${x(p.i)}" cy="${H - pb - 6}" r="4.5" fill="none" stroke="var(--acc)" stroke-width="2"><title>${t}</title></circle>`;
  }
  const lab = [0, Math.floor(list.length / 2), list.length - 1];
  for (const i of [...new Set(lab)])
    g += `<text x="${x(i)}" y="${H - 6}" text-anchor="${i === 0 ? "start" : i === list.length - 1 ? "end" : "middle"}" font-size="11" fill="var(--ink3)">${esc((list[i].day || "").slice(5).split("-").reverse().join("."))}</text>`;
  svg.innerHTML = g;
}
const roT = new ResizeObserver(() => drawTimeline());
roT.observe($("#timeline"));

/* ---------- history ---------- */
const DIFF = [
  ["kind", "felul"],
  ["F1_face0", "față în cadrul 0"],
  ["V1_ciudat", "ceva neobișnuit la vedere"],
  ["F2_addr_you", "adresare directă"],
  ["F3_gap_s1", "felul golului"],
  ["F3_bigname_s1", "nume mare în propoziția 1"],
  ["F7_twists", "întorsături"],
  ["F9_person_before_number", "om înaintea cifrelor"],
  ["F10_guess", "„ghicește”"],
  ["F12_loss_frame", "miza"],
  ["F13_we", "„noi” (grup)"],
  ["F15_humor", "umor"],
  ["F17_final_q_viewer", "final cu întrebare"],
  ["F18_next_concrete", "continuare concretă"],
  ["F19_reactions", "reacții"],
  ["F21_follow_ask", "cere urmărire"],
  ["F22_honest_no", "răspuns cinstit „nu”"],
];
function changes(c, p) {
  if (!p) return [];
  const o = [];
  const a = c.sheet || {},
    b = p.sheet || {};
  const wa = a.words ?? c.words,
    wb = b.words ?? p.words;
  if (wa != null && wb != null && Math.abs(wa - wb) >= 30) o.push(`cuvinte ${wb} → ${wa}`);
  if (c.dur && p.dur && Math.abs(c.dur - p.dur) >= 10)
    o.push(`durata ${Math.round(p.dur)} → ${Math.round(c.dur)} s`);
  for (const [k, l] of DIFF) {
    const va = k === "kind" ? c.kind : a[k],
      vb = k === "kind" ? p.kind : b[k];
    if (va != null && vb != null && String(va) !== String(vb)) o.push(`${l}: ${vb} → ${va}`);
  }
  return o;
}
function helped(c, p, prev) {
  const A = h48(c),
    B = p ? h48(p) : null;
  if (!A) return "Așteaptă cifrele de la 48 h.";
  const parts = [];
  const ag = (L) => {
    const a = fnum(L.age_h);
    return a == null ? "" : ` (citit la ${fmt(a)} h)`;
  };
  if (B)
    parts.push(
      `„Pentru tine” la 48 h: ${fmt(fnum(B.fy))}${ag(B)} → ${fmt(fnum(A.fy))}${ag(A)} (${fnum(A.fy) >= fnum(B.fy) ? "mai mult" : "mai puțin"})`,
    );
  if (B && fnum(A.r2) != null && fnum(B.r2) != null)
    parts.push(`rămași la 2 s: ${pct(fnum(B.r2))} → ${pct(fnum(A.r2))}`);
  const pool = prev
    .map(h48)
    .filter((L) => L && (fnum(L.age_h) ?? 48) >= 30 && (fnum(L.age_h) ?? 48) <= 72)
    .slice(-10)
    .map((L) => fnum(L.fy));
  const m = pool.length >= 3 ? median(pool) : null;
  if (m != null)
    parts.push(
      `față de mediana a ${pool.length} clipuri de același fel citite la 30–72 h: ${fnum(A.fy) >= m ? "peste" : "sub"} (${fmt(m)})`,
    );
  else parts.push("prea puține clipuri vechi citite în jur de 48 h ca să compar cu o mediană");
  return (
    parts.join(" · ") +
    ". Un singur clip: semn, nu dovadă; subiectul ales poate cântări mai mult decât orice schimbare din text."
  );
}
function latestReviews(slug) {
  const by = {};
  for (const r of S.reviews) {
    if (r.slug !== slug) continue;
    const v = fnum(r.version) || 1;
    if (!by[r.stage] || v > (fnum(by[r.stage].version) || 1)) by[r.stage] = r;
  }
  return ["h48", "d7"].map((k) => by[k]).filter(Boolean);
}
function revHtml(slug) {
  return latestReviews(slug)
    .map(
      (r) =>
        `<div class="honest small"><b>Verificarea automată, ${r.stage === "h48" ? "48 h" : "7 zile"} (${esc(r.at)}${(fnum(r.version) || 1) > 1 ? ", cifre corectate" : ""}):</b> ${esc((Array.isArray(r.lines) ? r.lines : []).join(" "))}</div>`,
    )
    .join("");
}
function patchRevs() {
  document.querySelectorAll("[data-rev]").forEach((d) => {
    d.innerHTML = revHtml(d.dataset.rev);
  });
}
function numsHtml(L, lab) {
  if (!L) return "";
  const r2 = L.r2 != null ? pct(L.r2) : L.r3 != null ? pct(L.r3) + " (la 3 s)" : "—";
  return `<div class="nums"><span class="small">${esc(lab)}${L.age_h ? " · " + Math.round(L.age_h) + " h" : ""}</span><span>„Pentru tine” <b>${fmt(L.fy)}</b></span><span>2 s <b>${esc(r2)}</b></span><span>10 s <b>${pct(L.r10)}</b></span><span>30 s <b>${pct(L.r30)}</b></span><span>trimiteri/1.000 <b>${L.sh_k != null ? n2(L.sh_k) : "—"}</b></span></div>`;
}
/* câte o alegere pentru fiecare serie de clipuri aduse din afară */
function histOptions() {
  const h = $("#hFilter");
  const src = [
    ...new Set(
      S.clips.map((c) => c.source).filter((x) => typeof x === "string" && x && x !== "app"),
    ),
  ].sort();
  const key = src.map((x) => x + "=" + (seriesOf(x)?.name || x)).join("|");
  if (h.dataset.key === key) return;
  h.dataset.key = key;
  const v = h.value;
  h.querySelectorAll("[data-serie]").forEach((o) => o.remove());
  const film = h.querySelector("option[value=film]");
  for (const x of src) {
    const o = document.createElement("option");
    o.value = x;
    o.dataset.serie = "1";
    o.textContent = seriesOf(x)?.name || "aduse din afară: " + x;
    h.insertBefore(o, film);
  }
  h.value = [...h.options].some((o) => o.value === v) ? v : "all";
}
function renderHist() {
  if (!S.loaded.clips) return;
  const ae = document.activeElement;
  if (ae && ae.closest && ae.closest("#hist form")) {
    S.histPending = true;
    return;
  }
  S.histPending = false;
  histOptions();
  const f = $("#hFilter").value;
  renderFilms();
  renderAds();
  if (f === "film" || f === "ad") {
    $("#hist").innerHTML = "";
    return;
  }
  const all = S.clips.slice().sort((a, b) => (a.day || "0").localeCompare(b.day || "0"));
  const list = all.filter((c) => f === "all" || c.source === f).reverse();
  if (!list.length) {
    $("#hist").innerHTML =
      '<div class="empty">Niciun clip aici încă. Primul clip analizat apare automat.</div>';
    return;
  }
  $("#hist").innerHTML = list
    .map((c) => {
      const i = all.indexOf(c);
      const p =
        all
          .slice(0, i)
          .reverse()
          .find((x) => x.kind === c.kind && x.day) || null;
      const prevSame = all.slice(0, i).filter((x) => x.kind === c.kind && x.day);
      const ch = changes(c, p);
      const src =
        c.source === "app"
          ? "analizat în laborator"
          : seriesOf(c.source)?.note || seriesOf(c.source)?.name || c.source || "";
      const A = isObj(c.analysis) ? c.analysis : null;
      const sc = A
        ? `<div class="nums"><span>reguli <b>${esc(A.rulesPass)}/${esc(A.rulesTotal)}</b>${A.version === "general-1" && A.state?.judge?.s !== "ok" ? " (parțial)" : ""}</span>${fnum(A.evid?.of) > 0 ? `<span>semne din cifrele tale <b>${esc(A.evid.hit)}/${esc(A.evid.of)}</b></span>` : ""}${A.panel ? `<span>din 100 de spectatori simulați rămân <b>${din100(A.panel.r2)}</b> după 2 secunde, <b>${din100(A.panel.r10)}</b> după 10, <b>${din100(A.panel.r30)}</b> după 30</span>` : ""}</div>`
        : "";
      return `<article class="card clip"><div><div class="d">${esc(c.day || "zi necunoscută")}</div>${c.thumb ? `<img src="${esc(pozaLa(c.thumb))}" alt="" style="width:96px;border-radius:6px;margin-top:6px">` : ""}<div class="small">${esc(src)}</div></div><div>
  <h3 style="margin-top:0">${esc(c.name || c.slug)}${c.draft ? ' <span class="tag">ciornă</span>' : ""}</h3><p class="small">${esc(c.title || c.s1 || "")}</p>${linksHtml(c)}
  ${numsHtml(c.real?.h48, "48 h")}${numsHtml(d7(c), "7 zile+")}${!c.real?.h48 && !d7(c) && c.real?.latest ? numsHtml(c.real.latest, "ultima citire") : ""}${c.real?.note ? `<p class="small">${esc(c.real.note)}</p>` : ""}${sc}
  <p class="small"><b>Ce s-a schimbat față de clipul dinainte${p ? " (" + esc(p.slug) + ")" : ""}:</b> ${ch.length ? esc(ch.join("; ")) : p ? "nimic din ce notează fișa" : "e primul de felul lui"}</p>
  ${p ? `<p class="small"><b>A ajutat?</b> ${esc(helped(c, p, prevSame))}</p>` : ""}
  <div data-rev="${esc(c.slug)}">${revHtml(c.slug)}</div>${lessonsHtml(c)}
  <details><summary>Fișa psihologică</summary>${sheetTable(c.sheet)}</details>
  ${A ? `<details><summary>Analiza din laborator (${esc(A.at || "")})</summary>${analysisSummary(c)}</details>` : ""}
  ${S.canEdit ? `<details><summary>Adaugă cifrele reale</summary>${realForm(c)}</details><details><summary>Adaugă linkul postării</summary><form class="lf" data-slug="${esc(c.slug)}"><label for="lk-${esc(c.slug)}">Linkul (TikTok, Instagram, YouTube, Facebook)</label><input id="lk-${esc(c.slug)}" name="link" inputmode="url" placeholder="https://…"><div class="row" style="margin-top:8px"><button class="ghost" type="submit">Salvează linkul</button><span class="small" data-lmsg></span></div></form></details>` : ""}
  </div></article>`;
    })
    .join("");
  hookCurves();
}
function lessonsHtml(c) {
  const L = isObj(c.lessons) ? c.lessons : null;
  if (!L) return "";
  return [
    ["h48", "48 h"],
    ["d7", "7 zile"],
  ]
    .map(([k, l]) => {
      const a = (Array.isArray(L[k]) ? L[k] : []).filter((x) => typeof x === "string" && x.trim());
      return a.length
        ? `<div class="honest small"><b>Ce a tras sesiunea de clipuri din citirea la ${l}</b> (un singur clip: semn, nu dovadă): ${esc(a.join(" "))}</div>`
        : "";
    })
    .join("");
}
$("#hFilter").addEventListener("change", renderHist);
$("#hist").addEventListener("submit", async (e) => {
  const f = e.target.closest("form.lf");
  if (!f) return;
  e.preventDefault();
  const msg = f.querySelector("[data-lmsg]");
  const c = S.clips.find((x) => x.slug === f.dataset.slug);
  if (!c || !S.db) return;
  const lk = parseLinks(f.link.value);
  if (lk.bad.length || !lk.ok.length) {
    msg.textContent =
      "Linkul trebuie să înceapă cu https:// și să fie de pe TikTok, Instagram, YouTube sau Facebook.";
    return;
  }
  const cur = (Array.isArray(c.links) ? c.links : []).filter(isObj);
  const add = lk.ok.filter((l) => !cur.some((x) => x.url === l.url));
  if (!add.length) {
    msg.textContent = "Linkul e deja salvat.";
    return;
  }
  msg.textContent = "Se salvează…";
  try {
    await S.db.doc("clips/" + c.slug).update({ links: cur.concat(add) });
    f.link.value = "";
    msg.textContent = "Salvat.";
    document.activeElement?.blur?.();
    if (S.histPending) renderHist();
  } catch (err) {
    msg.textContent = "Nu s-a salvat: " + (err?.message || err?.code || "");
  }
});
$("#hist").addEventListener("focusout", () =>
  setTimeout(() => {
    if (
      S.histPending &&
      !(
        document.activeElement &&
        document.activeElement.closest &&
        document.activeElement.closest("#hist form")
      )
    )
      renderHist();
  }, 0),
);
const SHEET_LAB = {
  F1_face0: "F1 față expresivă în cadrul 0",
  F2_relev_s1: "F2 relevanța în propoziția 1",
  F2_addr_you: "F2 adresare directă",
  F3_gap_s1: "F3 felul golului",
  F3_bigname_s1: "F3 nume mare",
  F4_socialproof_s: "F4 dovada socială (propoziția)",
  F5_promise_s: "F5 promisiunea (propoziția)",
  F5_paid_s: "F5 plătită la",
  F6_fast_answer: "F6 răspuns rapid → întrebare",
  F7_twists: "F7 întorsături",
  F7_twist_s: "F7 la propozițiile",
  F8_discoveries: "F8 descoperiri",
  F9_person_before_number: "F9 om înaintea cifrelor",
  F10_guess: "F10 „ghicește”",
  F11_emotion: "F11 emoția",
  F12_loss_frame: "F12 miza ca pierdere",
  F13_we: "F13 „noi”",
  F14_document: "F14 documentul",
  F15_humor: "F15 umor",
  F16_peak_pos: "F16 locul vârfului",
  F17_final_q_viewer: "F17 final cu întrebare",
  F18_next_concrete: "F18 continuare concretă",
  F19_reactions: "F19 reacții",
  F20_fear_start: "F20 frică la început",
  F20_requests: "F20 cereri",
  F21_follow_ask: "F21 cere urmărire",
  F22_honest_no: "F22 răspuns cinstit „nu”",
  V1_ciudat: "V1 ceva neobișnuit la vedere, în primele 3 secunde",
};
function sheetTable(s) {
  if (!s) return '<p class="small">Fără fișă.</p>';
  const why = s.why || {};
  return `<div class="scroll"><table class="stack"><thead><tr><th>Filtrul</th><th>Valoarea</th><th>De ce</th></tr></thead><tbody>${Object.entries(
    SHEET_LAB,
  )
    .filter(([k]) => s[k] !== undefined)
    .map(
      ([k, l]) =>
        `<tr><td>${esc(l)}</td><td class="n">${esc(Array.isArray(s[k]) ? s[k].join(", ") : s[k])}</td><td>${esc(why[k] || "")}</td></tr>`,
    )
    .join("")}</tbody></table></div>${s.notes ? `<p class="small">${esc(s.notes)}</p>` : ""}`;
}
function analysisSummary(c) {
  /* un document vechi sau stricat nu are voie să oprească toată lista */
  const A = c.analysis;
  return `<h4>Reguli care au picat</h4>${
    hObjs(A.rules)
      .filter((r) => !r.ok)
      .map(
        (r) =>
          `<div class="chk bad"><span class="t">NU</span><span>${esc(r.id)}. ${esc(r.name)}</span><span class="d">${esc(r.detail)}</span></div>`,
      )
      .join("") || '<p class="small">Niciuna.</p>'
  }
 <h4>Sfaturi</h4>${
   hObjs(A.advice)
     .map((a) => adviceHtml(a))
     .join("") || '<p class="small">Fără sfaturi salvate.</p>'
 }
 ${hObjs(A.laws).length ? `<h4>Legile din atlasul Nous</h4>${lawsHtml(hObjs(A.laws), c.script)}` : ""}
 ${A.panel ? `<h4>Panelul simulat (nu oameni reali)</h4><svg class="pc" data-slug="${esc(c.slug)}" style="width:100%;height:200px"></svg>` : ""}`;
}
function realForm(c) {
  const f = (k, l, v) =>
    `<div><label for="${k}-${esc(c.slug)}">${l}</label><input id="${k}-${esc(c.slug)}" name="${k}" inputmode="decimal" value="${esc(v ?? "")}"></div>`;
  const H = c.real?.h48 || {},
    D = c.real?.d7 || {},
    T = c.real?.trial || {};
  return `<form class="rf" data-slug="${esc(c.slug)}"><p class="small">Rămașii se scriu în procente (62 = 62 din 100). Ce nu știi lași gol.</p><h4>La 48 h (TikTok)</h4><div class="f2">${f("h_fy", "„Pentru tine”", H.fy)}${f("h_r2", "rămași la 2 s (%)", H.r2 != null ? Math.round(H.r2 * 100) : "")}${f("h_r10", "la 10 s (%)", H.r10 != null ? Math.round(H.r10 * 100) : "")}${f("h_r30", "la 30 s (%)", H.r30 != null ? Math.round(H.r30 * 100) : "")}${f("h_sh", "trimiteri la 1.000", H.sh_k)}</div>
 <h4>La 7 zile (TikTok)</h4><div class="f2">${f("d_fy", "„Pentru tine”", D.fy)}${f("d_r2", "rămași la 2 s (%)", D.r2 != null ? Math.round(D.r2 * 100) : "")}${f("d_r10", "la 10 s (%)", D.r10 != null ? Math.round(D.r10 * 100) : "")}${f("d_r30", "la 30 s (%)", D.r30 != null ? Math.round(D.r30 * 100) : "")}${f("d_sh", "trimiteri la 1.000", D.sh_k)}</div>
 <h4>Curba TikTok (opțional)</h4><label for="cv-${esc(c.slug)}">Puncte „secunda:rămași”, de ex. 0:100, 2:62, 10:38, 30:22</label><input id="cv-${esc(c.slug)}" name="curve" value="${esc(c.real?.curve || "")}">
 <h4>Instagram Trial Reels (doar oameni care nu te urmăresc)</h4><div class="f2">${f("t_views", "vizualizări", T.views)}${f("t_r3", "rămași la 3 s (%)", T.r3 != null ? Math.round(T.r3 * 100) : "")}${f("t_avg", "secunde privite în medie", T.avg)}</div>
 <div class="row" style="margin-top:10px"><button type="submit">Salvează cifrele</button><span class="small" data-msg></span></div></form>`;
}
document.addEventListener("submit", async (e) => {
  const f = e.target.closest("form.rf");
  if (!f) return;
  e.preventDefault();
  const c = S.clips.find((x) => x.slug === f.dataset.slug);
  if (!c || !S.db) return;
  const v = (n) => {
    const x = f.elements[n]?.value.trim().replace(/\./g, "").replace(",", ".");
    return x === "" || x == null ? null : Number(x);
  };
  const pr = (n) => {
    const x = v(n);
    return x == null ? null : x / 100;
  };
  const real = { ...(c.real || {}) };
  const at = today();
  const H = { fy: v("h_fy"), r2: pr("h_r2"), r10: pr("h_r10"), r30: pr("h_r30"), sh_k: v("h_sh") };
  if (Object.values(H).some((x) => x != null))
    real.h48 = { ...(real.h48 || {}), ...H, age_h: 48, entered: at };
  const D = { fy: v("d_fy"), r2: pr("d_r2"), r10: pr("d_r10"), r30: pr("d_r30"), sh_k: v("d_sh") };
  if (Object.values(D).some((x) => x != null))
    real.d7 = { ...(real.d7 || {}), ...D, age_h: 168, entered: at };
  const T = { views: v("t_views"), r3: pr("t_r3"), avg: v("t_avg") };
  if (Object.values(T).some((x) => x != null)) real.trial = { ...T, entered: at };
  const cv = f.elements.curve.value.trim();
  if (cv) real.curve = cv;
  const m = f.querySelector("[data-msg]");
  m.textContent = "Se salvează…";
  try {
    await S.db.doc("clips/" + c.slug).update({ real });
    m.textContent = "Salvat.";
  } catch (err) {
    m.textContent = "Nu s-a salvat: " + (err?.message || err?.code || "");
  }
});

/* ---------- panel curve drawing ---------- */
function parseCurve(s) {
  return String(s || "")
    .split(/[,;\s]+/)
    .map((p) => p.split(":").map(Number))
    .filter((p) => p.length === 2 && !isNaN(p[0]) && !isNaN(p[1]))
    .map(([t, v]) => [t, v > 1 ? v / 100 : v]);
}
function drawCurve(svg, c) {
  const W = svg.clientWidth || 500,
    H = svg.clientHeight || 200;
  const P = c.analysis?.panel;
  if (!P) return;
  const dur = c.dur || P.curve.at(-1)?.[0] || 100;
  const pl = 34,
    pr = 8,
    pt = 10,
    pb = 24;
  const x = (t) => pl + (W - pl - pr) * Math.min(1, t / dur),
    y = (v) => pt + (H - pt - pb) * (1 - v);
  let g = "";
  for (const v of [0, 0.5, 1])
    g += `<line x1="${pl}" x2="${W - pr}" y1="${y(v)}" y2="${y(v)}" stroke="var(--line)"/><text x="${pl - 4}" y="${y(v) + 4}" text-anchor="end" font-size="11" fill="var(--ink3)">${v * 100}</text>`;
  g += `<polyline fill="none" stroke="var(--acc)" stroke-width="2.5" points="${P.curve.map(([t, v]) => x(t) + "," + y(v)).join(" ")}"/><text x="${W - pr}" y="${pt + 12}" text-anchor="end" font-size="12" fill="var(--accink)">spectatori simulați</text>`;
  const R = parseCurve(c.real?.curve);
  const h = c.real?.h48;
  const rp = R.length
    ? R
    : h
      ? [
          [0, 1],
          fnum(h.r2) != null ? [2, fnum(h.r2)] : [3, fnum(h.r3)],
          [10, fnum(h.r10)],
          [30, fnum(h.r30)],
        ].filter((p) => p[1] != null)
      : [];
  if (rp.length > 1)
    g += `<polyline fill="none" stroke="var(--ink)" stroke-width="2" points="${rp.map(([t, v]) => x(t) + "," + y(v)).join(" ")}"/><text x="${W - pr}" y="${pt + 28}" text-anchor="end" font-size="12" fill="var(--ink)">TikTok real</text>`;
  const T = c.real?.trial;
  if (T?.r3 != null)
    g += `<circle cx="${x(3)}" cy="${y(T.r3)}" r="5" fill="var(--blue)"/><text x="${x(3) + 8}" y="${y(T.r3) + 4}" font-size="12" fill="var(--blue)">Trial Reels</text>`;
  g += `<text x="${pl}" y="${H - 6}" font-size="11" fill="var(--ink3)">0 s</text><text x="${W - pr}" y="${H - 6}" text-anchor="end" font-size="11" fill="var(--ink3)">${Math.round(dur)} s</text>`;
  svg.innerHTML = g;
}
const roC = new ResizeObserver((es) => {
  for (const e of es) {
    const sl = e.target.dataset.slug;
    const c =
      (S.oldDoc?.slug === sl ? S.oldDoc : null) ||
      (S.liveDoc && S.liveDoc.slug === sl && S.running ? S.liveDoc : null) ||
      S.clips.find((x) => x.slug === sl) ||
      (S.liveDoc && S.liveDoc.slug === sl ? S.liveDoc : null);
    if (c) drawCurve(e.target, c);
  }
});
function hookCurves() {
  document.querySelectorAll("svg.pc").forEach((s) => {
    if (!s.dataset.ro) {
      s.dataset.ro = 1;
      roC.observe(s);
    }
  });
}
