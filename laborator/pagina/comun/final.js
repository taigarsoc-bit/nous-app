/* acasă întâi: un document stricat, care ar opri istoricul sau rezultatul vechi, nu are voie să oprească și căsuța */
function renderAll() {
  renderHome();
  drawTimeline();
  renderHist();
  renderLoop();
  renderAuto();
  renderResultBox();
  hookCurves();
}
renderHome();
boot();
/* ce e la zi; fără fișier, pagina merge la fel, doar că nu știe de el */
fetch("lazi.json")
  .then((r) => (r.ok ? r.json() : []))
  .then((a) => {
    laziPune(a);
    renderLaZi();
    /* o discuție deschisă înaintea listei își primește acum sursele de sub răspuns */
    renderHome();
    hDinTimp();
    /* un film deschis deja arată și ce cere YouTube acum */
    if (LAZI.length && !S.running) renderResultBox();
  })
  .catch(() => {});
/* învățăturile din repo; fără ele pagina merge la fel, doar că nu știe de ele */
fetch("invatat.json")
  .then((r) => (r.ok ? r.json() : []))
  .then((a) => {
    INVATAT = Array.isArray(a) ? a.filter((x) => isObj(x) && typeof x.titlu === "string") : [];
    if (INVATAT.length && !S.running) renderResultBox();
    renderLearned();
  })
  .catch(() => {});
