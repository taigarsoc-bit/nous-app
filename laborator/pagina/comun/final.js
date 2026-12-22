function renderAll() {
  drawTimeline();
  renderHist();
  renderLoop();
  renderAuto();
  renderResultBox();
  hookCurves();
  renderHome();
}
renderHome();
boot();
/* învățăturile din repo; fără ele pagina merge la fel, doar că nu știe de ele */
fetch("invatat.json")
  .then((r) => (r.ok ? r.json() : []))
  .then((a) => {
    INVATAT = Array.isArray(a) ? a.filter((x) => isObj(x) && typeof x.titlu === "string") : [];
    if (INVATAT.length && !S.running) renderResultBox();
    renderLearned();
  })
  .catch(() => {});
