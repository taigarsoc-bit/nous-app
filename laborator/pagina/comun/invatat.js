/* ---------- ce am învățat împreună: învățăturile din repo (invatat/), aceleași pentru toți ---------- */
let INVATAT = [];
const INV_SENS = {
  ajuta: "ajută",
  strica: "strică",
  "nu-conteaza": "nu contează",
  depinde: "depinde",
};
const INV_LA = {
  oprire: "oprirea din derulat",
  tinere: "cât stau oamenii",
  vizualizari: "câți îl văd",
  clic: "clicuri",
  comanda: "comenzi",
  raspuns: "răspunsuri",
  incredere: "încredere",
  distribuire: "distribuiri",
  amintire: "ce țin minte",
  intelegere: "cât se înțelege",
  "nu-se-stie": "ce anume, nu se știe încă",
};
const invLine = (x) =>
  `${x.titlu} (${INV_SENS[x.sens] || x.sens} la ${INV_LA[x.la] || x.la}${x.cand ? (x.sens === "depinde" ? `: ${x.cand}` : `; doar când: ${x.cand}`) : ""})`;
const invatatLa = (...unde) => invIn(INVATAT, unde);
const invIn = (L, unde) =>
  L.filter((x) => (Array.isArray(x.unde) ? x.unde : []).some((u) => unde.includes(u)));

/* Câte ajung la Claude: s-au strâns sute, iar o cerere nu le duce pe toate. Întâi ce e sigur și ce schimbă mult, apoi ce
   vorbește chiar despre materialul ăsta; cel mult două despre aceeași temă, ca lista să nu spună același lucru de patru ori.
   din = lista din care alege; filtrul pentru agenți (unelte/filtru.mjs) i-o dă pe a lui. */
const INV_CATE = 24;
const invCap = (t) => radacini(t).map((w) => w.slice(0, 5));
function invatatAlese(unde, text = "", k = INV_CATE, din = INVATAT) {
  const L = invIn(din, unde),
    has = new Set(invCap(String(text).slice(0, 12000))),
    /* o vorbă din aproape toate învățăturile („clip”, „om”) nu alege nimic */
    seen = new Map();
  const words = L.map((x) => [
    ...new Set(invCap(`${x.titlu} ${String(x.tema || "").replace(/-/g, " ")}`)),
  ]);
  for (const w of words.flat()) seen.set(w, (seen.get(w) || 0) + 1);
  const teme = new Map();
  return L.map((x, i) => {
    const imp = Number(x.importanta) || 3,
      despre = words[i]
        .filter((w) => has.has(w))
        .reduce((a, w) => a + Math.log(L.length / seen.get(w)), 0);
    return {
      x,
      s: (x.stare === "regula" ? 3 : 0) + imp + Math.min(4, despre),
      /* un semn mărunt, care nu pomenește nimic din material, doar ar umple locul */
      bun: !text || x.stare === "regula" || imp >= 4 || despre > 0,
    };
  })
    .filter((o) => o.bun)
    .sort((a, b) => b.s - a.s)
    .filter(({ x }) => {
      const n = teme.get(x.tema) || 0;
      teme.set(x.tema, n + 1);
      return n < 2;
    })
    .slice(0, k)
    .map((o) => o.x)
    .sort((a, b) => (b.stare === "regula") - (a.stare === "regula"));
}
/* pentru întrebările puse lui Claude: regulile se respectă, semnele doar se încearcă; text = materialul, ca să vină cele care
   vorbesc despre el */
function invatatPrompt(unde, text = "", k = INV_CATE) {
  const L = invatatAlese([unde].flat(), text, k);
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
