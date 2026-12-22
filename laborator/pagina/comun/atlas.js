/* ---------- atlasul Nous ---------- */
let ATLAS = [];
const atlasById = new Map();
/* statutul fiecărei legi (st) și studiile fără număr de oameni (faraN) le socotește construieste.mjs, cu regula din aplicație */
const ST_TAG = {
  ține: ["ține", "tag ok"],
  mic: ["efect mic", "tag semn"],
  contestat: ["contestat", "tag semn"],
  mort: ["mort la replicare", "tag bad"],
};
const stOf = (e) => (e.st ? ST_TAG[e.st] || [e.st, "tag"] : ["fără studiu numărat", "tag"]);
const stStudy = (p) => (p.faraN ? ["fără N", "tag"] : ST_TAG[p.status] || [p.status, "tag"]);
/* a doua adresă e pentru când pagina e deschisă ca /laborator, fără bară la sfârșit */
const atlasFrom = (u) =>
  fetch(u)
    .then((r) => {
      if (!r.ok) throw new Error(String(r.status));
      return r.json();
    })
    .then((a) => {
      if (!Array.isArray(a) || !a.length) throw new Error("gol");
      return a;
    });
atlasFrom("nous_atlas.json")
  .catch(() => atlasFrom("laborator/nous_atlas.json"))
  .then((a) => {
    ATLAS = a;
    ATLAS.forEach((e) => atlasById.set(e.id, e));
    renderHome();
    renderAtlas();
    renderLaw();
    if (!S.running) renderResultBox();
  })
  .catch(() => {
    $("#atlasOut").innerHTML =
      '<div class="empty">Legile nu s-au încărcat. Reîncarcă pagina.</div>';
  })
  .finally(() => S.atlasReady());
function atlasIndex() {
  return ATLAS.filter(
    (e) =>
      e.domain !== "protocol" ||
      /gol-curiozitate|kuleshov|o-singura-fata|protocol-generare|efect-adormit|inca-unul|protocol-fluenta|protocol-testare|amplificare-vizuala/.test(
        e.id,
      ),
  )
    .map((e) => `${e.id} | ${e.title} | ${e.kicker} | ${stOf(e)[0]}`)
    .join("\n");
}
const studiesHtml = (e) =>
  (e.protocols || []).length
    ? `<div class="scroll"><table class="stack"><thead><tr><th>Studiul</th><th>Câți</th><th>Ce a ieșit</th><th>Statut</th></tr></thead><tbody>${e.protocols.map((p) => `<tr><td>${esc(p.cite)}</td><td>${esc(p.n)}</td><td>${esc(p.result)}</td><td><span class="${stStudy(p)[1]}">${esc(stStudy(p)[0])}</span></td></tr>`).join("")}</tbody></table></div>`
    : "";
function entryHtml(e, open) {
  const [t, c] = stOf(e);
  return `<details class="card" ${open ? "open" : ""}><summary><span style="flex:1">${esc(e.title)} <span class="small">· ${esc(e.kicker)}</span></span><span class="${c}">${esc(t)}</span></summary>
<p>${esc(e.summary)}</p><p class="small"><b>Mecanismul:</b> ${esc(e.mechanism)}</p><p class="small"><b>Dovada:</b> ${esc(e.evidence)}</p>
<p class="small"><b>Cum o recunoști:</b> ${esc(e.recognize)}</p><p class="small"><b>Folosire cinstită:</b> ${esc(e.design)}</p><p class="small"><b>Ce refuzi:</b> ${esc(e.refuse)}</p><p class="small"><b>Limite:</b> ${esc(e.limits)}</p>
${studiesHtml(e)}</details>`;
}
function renderAtlas() {
  if (!ATLAS.length) return;
  const q = foldA($("#aQ").value.trim()),
    d = $("#aD").value;
  const L = ATLAS.filter(
    (e) =>
      (!d || e.domain === d) &&
      (!q || foldA([e.title, e.kicker, e.summary, (e.tags || []).join(" ")].join(" ")).includes(q)),
  );
  $("#aCount").textContent = `${L.length} din ${ATLAS.length} ${de(ATLAS.length)}legi`;
  $("#atlasOut").innerHTML =
    L.slice(0, 60)
      .map((e) => entryHtml(e, false))
      .join("") + (L.length > 60 ? '<p class="small">Arăt primele 60. Caută mai precis.</p>' : "");
}
/* O singură lege, deschisă dintr-un link din chat, din fișă sau din undă. Lista rămâne dedesubt, ascunsă. */
function renderLaw() {
  const one = $("#atlasOne"),
    e = S.law ? atlasById.get(S.law) : null,
    show = !!S.law && ATLAS.length > 0;
  for (const id of ["#atlasHead", "#atlasFind", "#aCount", "#atlasOut"]) $(id).hidden = show;
  one.innerHTML = show
    ? `<p class="back"><a href="#acasa">Înapoi acasă</a><a href="#atlas">Toate legile</a></p>${e ? lawPage(e) : '<div class="empty">Legea asta nu mai e în Nous.</div>'}`
    : "";
}
/* întâi ce spune și ce faci cu ea, apoi dovada, pentru cine vrea s-o verifice */
function lawPage(e) {
  const near = (Array.isArray(e.related) ? e.related : [])
      .map((id) => atlasById.get(id))
      .filter(Boolean)
      .slice(0, 6),
    part = (title, text) => (text ? `<h3>${title}</h3><p>${esc(text)}</p>` : "");
  return `<article class="card law1"><h2>${esc(e.title)}</h2><p class="small">${esc(e.kicker)}</p><p><span class="${stOf(e)[1]}">${esc(hStWord(e.st))}</span></p><p class="say">${esc(e.summary)}</p>
${part("Cum o folosești cinstit", e.design)}${part("Ce nu faci cu ea", e.refuse)}${part("Până unde ține", e.limits)}
<div class="row cx"><button type="button" class="acc" data-h-ask="${esc(`Cum folosesc legea „${e.title}” la ce fac eu?`)}">Întreabă-mă despre ea</button></div>
<details><summary>Dovada și studiile</summary><p>${esc(e.evidence)}</p>${studiesHtml(e)}</details>
<details><summary>De ce merge și cum o recunoști</summary><p>${esc(e.mechanism)}</p><p>${esc(e.recognize)}</p></details></article>
${near.length ? `<h3>Legi apropiate</h3><ul class="near">${near.map((x) => `<li><a href="#lege-${esc(x.id)}">${esc(x.title)}</a></li>`).join("")}</ul>` : ""}`;
}
$("#aQ").addEventListener("input", renderAtlas);
$("#aD").addEventListener("change", renderAtlas);
function lawsHtml(laws, sents) {
  if (!laws?.length) return '<p class="small">Nicio lege numită.</p>';
  return laws
    .map((l) => {
      const e = atlasById.get(l.id);
      const [t, c] = e ? stOf(e) : ["nu e în atlas", "tag bad"];
      return `<div class="adv"><div class="row"><span class="small">Propoziția ${esc(l.sentence)}</span><b>${esc(e?.title || l.id)}</b><span class="${c}">${esc(t)}</span>${l.honest === false ? '<span class="tag bad">folosire de evitat</span>' : ""}</div>${sents?.[l.sentence - 1] ? `<div class="small">„${esc(sents[l.sentence - 1])}”</div>` : ""}<div>${esc(l.how)}</div>${l.honest === false && e ? `<div class="small"><b>Ce refuzi (atlasul):</b> ${esc(e.refuse)}</div>` : ""}${e ? `<div class="small"><b>Limita:</b> ${esc(e.limits)}</div>` : ""}</div>`;
    })
    .join("");
}
