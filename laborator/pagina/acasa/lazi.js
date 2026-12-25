/* ---------- ecranul „La zi” ---------- */
/* pe telefon, eticheta lungă ar strânge titlul în trei cuvinte pe rând */
const LAZI_SCURT = {
  lege: "lege",
  regula: "regulă",
  masurat: "măsurat",
  semn: "semn",
  cazut: "nu mai e așa",
};
/* căutarea din listă e după cuvinte: aici omul vrea să vadă tot ce pomenește vorba lui */
const lzText = (x) => [
  `${x.titlu} ${x.intrebari.join(" ")}`,
  x.cuvinte.join(" "),
  x.ce,
  `${x.fa} ${x.tema.map((t) => LAZI_TEME[t]).join(" ")}`,
];
const lzHtml = (x) =>
  `<details class="card"><summary><span style="flex:1">${esc(x.titlu)}</span><span class="${{ lege: "tag ok", regula: "tag ok", cazut: "tag bad" }[x.sigur] || "tag semn"}">${esc(LAZI_SCURT[x.sigur] || "")}</span></summary>
<p>${esc(x.ce)}</p><p><b>Ce faci:</b> ${esc(x.fa)}</p><p class="small">${[
    x.tara && `Unde: ${esc(x.tara)}`,
    x.din && `Din ${esc(lzZi(x.din))}`,
    `Citit la ${esc(lzZi(x.citit))}${lzVechi(x) ? ", poate s-a schimbat între timp" : ""}`,
    /^https:\/\//.test(x.url || "")
      ? `<a href="${esc(x.url)}" target="_blank" rel="noopener noreferrer">${esc(x.sursa)}</a>`
      : esc(x.sursa),
  ]
    .filter(Boolean)
    .join(" · ")}</p></details>`;
function renderLaZi() {
  const out = $("#zOut"),
    pick = $("#zT");
  if (!out) return;
  if (!LAZI.length) {
    out.innerHTML = '<div class="empty">Lista nu s-a încărcat. Reîncarcă pagina.</div>';
    return;
  }
  if (pick.options.length < 2) {
    const have = new Set(LAZI.flatMap((x) => x.tema));
    for (const [id, nume] of Object.entries(LAZI_TEME))
      if (have.has(id)) pick.add(new Option(nume, id));
  }
  const q = $("#zQ").value.trim(),
    own = LAZI.filter((x) => !pick.value || x.tema.includes(pick.value)),
    L = q ? hMatch(q, own, lzText, own.length) : own;
  $("#zCount").textContent = `${L.length} din ${LAZI.length} ${de(LAZI.length)}lucruri`;
  out.innerHTML =
    L.slice(0, 60).map(lzHtml).join("") +
    (L.length > 60
      ? '<p class="small">Arăt primele 60. Caută mai precis sau alege o temă.</p>'
      : "") +
    (L.length ? "" : '<div class="empty">Nimic despre asta încă. Întreabă-mă acasă.</div>');
}
$("#zQ")?.addEventListener("input", renderLaZi);
$("#zT")?.addEventListener("change", renderLaZi);
