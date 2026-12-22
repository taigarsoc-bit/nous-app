/* ---------- ce am învățat împreună: învățăturile din repo (invatat/), aceleași pentru toți ---------- */
let INVATAT = [];
const INV_SENS = { ajuta: "ajută", strica: "strică", "nu-conteaza": "nu contează" };
const INV_LA = {
  oprire: "oprirea din derulat",
  tinere: "cât stau oamenii",
  clic: "clicuri",
  comanda: "comenzi",
  incredere: "încredere",
  distribuire: "distribuiri",
  amintire: "ce țin minte",
  intelegere: "cât se înțelege",
};
const invLine = (x) =>
  `${x.titlu} (${INV_SENS[x.sens] || x.sens} la ${INV_LA[x.la] || x.la}${x.cand ? `; doar când: ${x.cand}` : ""})`;
const invatatLa = (...unde) =>
  INVATAT.filter((x) => (Array.isArray(x.unde) ? x.unde : []).some((u) => unde.includes(u)));

/* pentru întrebările puse lui Claude: regulile se respectă, semnele doar se încearcă */
function invatatPrompt(...unde) {
  const L = invatatLa(...unde).slice(0, 40);
  if (!L.length) return "";
  return `CE AM ÎNVĂȚAT PÂNĂ ACUM („regulă” are dovadă și se respectă; „semn” e doar de încercat, spune asta dacă îl folosești):
${L.map((x) => `- [${x.stare === "regula" ? "regulă" : "semn"}] ${invLine(x)}`).join("\n")}
`;
}
/* pentru ecran */
function invatatHtml(...unde) {
  const L = invatatLa(...unde);
  if (!L.length) return "";
  const list = (stare, titlu) => {
    const M = L.filter((x) => x.stare === stare);
    return M.length
      ? `<p class="small"><b>${titlu}</b></p><ul class="lessons">${M.slice(0, 12)
          .map((x) => `<li>${esc(invLine(x))}</li>`)
          .join("")}</ul>`
      : "";
  };
  return `${list("regula", "Învățat, cu dovadă:")}${list("semn", "Semne, de încercat:")}`;
}
fetch("invatat.json")
  .then((r) => (r.ok ? r.json() : []))
  .then((a) => {
    INVATAT = Array.isArray(a) ? a.filter((x) => isObj(x) && typeof x.titlu === "string") : [];
    if (INVATAT.length && !S.running) renderResultBox();
  })
  .catch(() => {});
