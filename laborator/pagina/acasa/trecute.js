/* ---------- ce a trecut prin Nous: tot, dintr-o privire ---------- */
/* Clipurile, filmele și reclamele analizate aici, plus ce a trecut prin filtre în alte sesiuni ale omului (`treceri`). */
S.passed = [];
const hWords = new WeakMap();
/* cuvântul unui document se socotește o singură dată; o bifă sau o analiză nouă aduc alt document */
function hWordOf(d) {
  if (!hWords.has(d)) hWords.set(d, hWord(d));
  return hWords.get(d);
}
/* rândurile, cele mai noi întâi; which = ce colecții intră */
function hRows(which) {
  /* și ce n-a ajuns în bază, cât e pagina deschisă */
  const loose = hLoose(),
    own = ["clips", "films", "ads"]
      .filter((c) => !which || which === c)
      .flatMap((c) =>
        hObjs(S[c])
          .filter((d) => !loose.some((x) => hCol(x) === c && x.slug === d.slug))
          .concat(loose.filter((d) => hCol(d) === c))
          .filter((d) => isObj(d.analysis))
          .map((d) => ({
            ref: `${c}/${d.slug}`,
            nume: d.title && c === "films" ? d.title : d.name || d.slug,
            felul: c === "ads" ? rKindLabel(d.kind) : c === "films" ? "film lung" : "clip",
            data: String(d.analysis.atISO || d.day || ""),
            d,
          })),
      ),
    others =
      !which || which === "treceri"
        ? S.passed
            .map(hPass)
            .filter(Boolean)
            .map((c) => ({ ...c, stare: c.stare }))
        : [];
  return own.concat(others).sort((a, b) => b.data.localeCompare(a.data));
}
function hRowHtml(r) {
  const k = r.stare || hWordOf(r.d),
    open = H.openPass.has(r.ref);
  return `<details class="pass" data-h-pass="${esc(r.ref)}"${open ? " open" : ""}><summary><span class="w ${k}">${H_WORD[k]}</span><span class="nm">${esc(cut(r.nume, 90))}</span><span class="small">${esc([r.felul, hWhen(r.data)].filter(Boolean).join(" · "))}</span></summary>${open ? hPassIn(r.ref) : ""}</details>`;
}
function hPassIn(ref) {
  const c = hCardOf(ref);
  return `<div class="in2">${c ? hCardHtml(c, { chips: !!S.sample }) : "<p>Fișa nu se poate citi.</p>"}</div>`;
}
/* Întrebările și textele cerute nu trec prin filtre, deci nu sunt în lista asta: pagina spune unde sunt. */
function hWhereTalks() {
  const old = H.talks.some((x) => x.id !== H.talk?.id);
  return `Răspunsurile și textele cerute rămân în discuție, acasă${old ? "; cele de dinainte sunt acolo, la „Discuții mai vechi”" : ""}.`;
}
H.openPass = new Set();
H.more = 20;
function hPassed() {
  const box = $("#hPassed");
  if (!box) return;
  const L = hRows(),
    html = L.length
      ? L.slice(0, 6).map(hRowHtml).join("")
      : `<p class="small">Încă nimic. Aici apar clipurile, filmele, reclamele și pozele trecute prin filtre, cu un cuvânt în față:</p><p class="words">${["bine", "repara", "confirma", "stop"].map((k) => `<span class="w ${k}">${H_WORD[k]}</span>`).join(" ")}</p><p class="small">${hWhereTalks()}</p>`;
  hPut(box, html);
  $("#hPassedAll").hidden = L.length <= 6;
  if (!$("#v-istoric").hidden) hHistory();
}
/* aceeași listă, întreagă, la „Ce a trecut” */
function hHistory() {
  const box = $("#histPassed"),
    f = $("#hFilter").value;
  if (!box) return;
  hPassOption();
  const L = hRows({ all: "", film: "films", ad: "ads", treceri: "treceri" }[f] ?? "clips"),
    show = L.slice(0, H.more);
  hPut(
    box,
    (show.length
      ? `<div class="card passlist">${show.map(hRowHtml).join("")}</div>${L.length > show.length ? hBtn("data-h-more", `Arată încă ${Math.min(20, L.length - show.length)}`, "ghost") : ""}`
      : f === "treceri"
        ? '<div class="empty">Nimic din alte sesiuni încă.</div>'
        : f === "all"
          ? '<div class="empty">Încă nimic trecut prin filtre.</div>'
          : "") +
      (f === "all" && S.db
        ? `<p class="small">${hWhereTalks()}</p>${hBtn("data-h-talks", "Mergi la discuții", "lnk")}`
        : ""),
  );
  /* mai jos stau aceleași materiale, cu analiza întreagă; fără titlul ăsta par puse de două ori */
  const own = { all: ["clips", "films", "ads"], film: ["films"], ad: ["ads"], treceri: [] };
  $("#histMore").hidden = !(own[f] || ["clips"]).some((c) => S[c]?.length);
}
/* alegerea „din alte sesiuni” apare abia când e ceva acolo */
function hPassOption() {
  const h = $("#hFilter"),
    had = h.querySelector("option[value=treceri]");
  if (S.passed.length && !had) {
    const o = document.createElement("option");
    o.value = "treceri";
    o.textContent = "din alte sesiuni";
    h.append(o);
  } else if (!S.passed.length && had) had.remove();
}
