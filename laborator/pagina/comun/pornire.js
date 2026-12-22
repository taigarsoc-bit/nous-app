/* ---------- capabilities ---------- */
/* claude.ai pune pagina într-un document fără limbă, iar cititoarele de ecran trebuie s-o știe */
document.documentElement.lang = "ro";
/* „Oprește” taie și cererea deja plecată la Claude: filtrul în lucru primește semnalul lui S.halt la fiecare întrebare. */
S.halt = null;
function withHalt(sample) {
  if (!sample) return null;
  const add = (o) => (S.halt && !o?.signal ? { ...o, signal: S.halt.signal } : o);
  return Object.assign((input, o) => sample(input, add(o)), {
    json: (input, o) => sample.json(input, add(o)),
    limits: () => sample.limits(),
  });
}
async function boot() {
  renderPersonas();
  route();
  renderResult(null, false);
  const tm = setTimeout(() => {
    if (!S.db) {
      showDb(
        "Baza de date nu răspunde încă. Dacă pagina nu e deschisă în claude.ai sau nu ești conectat, istoricul nu se poate încărca; analiza regulilor merge oricum.",
      );
    }
  }, 10000);
  const [db, sample, assets, user] = await Promise.all(
    ["db", "sample", "assets", "user"].map(
      (n) => window.claude?.use?.(n).catch(() => null) ?? Promise.resolve(null),
    ),
  );
  Object.assign(S, { db, sample: withHalt(sample), assets, user });
  if (sample)
    sample
      .limits()
      .then((l) => {
        S.imgLim = l;
        webRow();
      })
      .catch(() => {});
  window.claude
    ?.use?.("mcp")
    .then((m) => {
      S.mcp = m;
      if (m && S.canEdit && fmtNow() === "clip") {
        $("#vqRow").hidden = false;
        $("#vqNote").hidden = false;
      }
    })
    .catch(() => {});
  S.canEdit = user ? ((await user.canEdit().catch(() => null)) ?? true) : !!db;
  if (!db && !sample) {
    setFara();
    renderResultBox();
  }
  hStart();
  if (!db) {
    clearTimeout(tm);
    showDb(
      window.claude
        ? "Baza de date nu e disponibilă în această vizualizare: istoricul, bucla și salvarea nu merg. Regulile din script merg oricum."
        : "Aici, în afara claude.ai, merg regulile numărate din text și atlasul. Claude, cei 100 de spectatori, istoricul și salvarea merg doar în varianta din claude.ai.",
    );
    $("#hist").innerHTML = '<div class="empty">Fără baza de date nu se vede istoricul.</div>';
    return;
  }
  if (!sample) {
    $("#goNote").textContent =
      "Claude nu e disponibil aici: merg doar cadrele, regulile și dovezile din date.";
    $("#bCal").disabled = true;
    $("#calNote").textContent = "Calibrarea are nevoie de Claude.";
  }
  if (!S.canEdit) {
    $("#bGo").disabled = true;
    $("#goNote").textContent = "Poți doar să vezi: n-ai drept de scriere.";
  }
  const sub = (col, key, cb) =>
    db.collection(col).onSnapshot(
      (s) => {
        clearTimeout(tm);
        $("#dbState").hidden = true;
        S[key] = s.docs.map((d) => ({ id: d.id, ...d.data() }));
        S.loaded[key] = true;
        cb && cb();
      },
      (e) => showDb("Eroare la citirea bazei: " + (e?.message || "")),
    );
  sub("clips", "clips", () => {
    statCache = null;
    renderAll();
  });
  sub("films", "films", () => {
    renderFilms();
    renderResultBox();
    renderHome();
  });
  /* o bază mai veche poate să nu aibă încă locul pentru reclame: atunci spun asta doar la ele, nu peste tot */
  db.collection("ads").onSnapshot(
    (s) => {
      S.ads = s.docs.map((d) => ({ id: d.id, ...d.data() }));
      S.adsErr = null;
      S.loaded.ads = true;
      renderAds();
      renderResultBox();
      renderHome();
    },
    (e) => {
      S.adsErr = e?.message || e?.code || "baza nu răspunde";
      renderAds();
    },
  );
  sub("loop", "loop", renderLoop);
  sub("tests", "tests", renderLoop);
  sub("changelog", "changelog", renderAuto);
  sub("calibration", "calib", () => {
    renderCal();
    renderAuto();
    renderResultBox();
  });
  sub("reviews", "reviews", () => {
    renderAuto();
    patchRevs();
  });
  sub("proposals", "props", renderAuto);
  sub("selfchecks", "selfchecks", renderAuto);
  db.collection("weights").onSnapshot((s) => {
    S.weights = {};
    s.docs.forEach((d) => (S.weights[d.id] = { id: d.id, ...d.data() }));
    S.loaded.weights = true;
    S.wFresh = !(s.metadata && s.metadata.fromCache);
    renderAll();
    bootIfEmpty();
  });
  db.doc("meta/current").onSnapshot((s) => {
    const was = JSON.stringify(labCfg());
    S.meta = s.exists ? s.data() : {};
    if (JSON.stringify(labCfg()) !== was) renderHist();
    S.metaSnap = { exists: !!s.exists, fresh: !(s.metadata && s.metadata.fromCache) };
    bootIfEmpty();
    renderAuto();
    if (!S.running) {
      upd("lessons", secLessons());
      const sc = $("#sec-score");
      const d = shownFilm() || picked() || S.unsaved || latestAnalyzed();
      if (sc && d) sc.innerHTML = secScore(d, false);
    }
  });
}
function showDb(t) {
  const e = $("#dbState");
  e.textContent = t;
  e.hidden = false;
}
/* un laborator pornit de la zero: ponderile de început, ca autoîmbunătățirea să aibă de unde porni */
async function bootIfEmpty() {
  if (
    S.booting ||
    !S.canEdit ||
    !S.db ||
    !S.loaded.weights ||
    !S.wFresh ||
    !S.metaSnap ||
    !S.metaSnap.fresh ||
    Object.keys(S.weights).length
  )
    return;
  if (S.metaSnap.exists && S.meta.weights) return;
  S.booting = true;
  try {
    const today = new Date().toLocaleDateString("sv-SE");
    const items = Object.fromEntries(
      Object.entries(FILT).map(([k, v]) => [
        k,
        {
          active: false,
          dir: 0,
          label: v.label,
          status: "nicio dovadă încă",
          note: "Încă nu sunt destule clipuri cu cifre.",
        },
      ]),
    );
    await S.db.doc("weights/w1").set({
      title: "Ponderile de început",
      label: "Ponderile de început",
      date: today,
      basedOn: "laborator pornit fără date",
      panelTrusted: false,
      panelNote: "Panelul nu e calibrat încă.",
      items,
    });
    if (S.metaSnap.exists) await S.db.doc("meta/current").update({ weights: "w1" });
    else await S.db.doc("meta/current").set({ weights: "w1", autoApply: false });
    await S.db.doc("changelog/c" + today.replace(/-/g, "") + "-w1").set({
      at: today,
      by: "pornire",
      label: "W1",
      evidence: "nicio dată încă",
      what: "Ponderile de pornire, create de laborator: niciun filtru nu intră în scor până nu au dovadă din clipurile cu cifre.",
    });
  } catch (err) {
    S.booting = false;
  }
}
const curW = () => S.weights[S.meta.weights || "w1"] || null;

/* ---------- routing ---------- */
/* fără Claude și fără bază: rămân doar părțile care merg singure */
const FARA = () => document.documentElement.dataset.fara != null;
function setFara() {
  document.documentElement.dataset.fara = "1";
  $("#nDay").required = false;
  if (fmtNow() === "ad") adForm();
  route();
}
if (!window.claude) setTimeout(setFara, 0);
const VIEWS = "acasa analiza istoric spectatori bucla atlas auto invatat mai-multe".split(" ");
const VIEWS_FARA = ["acasa", "analiza", "atlas", "invatat"];
/* părțile de la „Mai multe”: când ești în una, butonul ei e cel aprins */
const VIEWS_MORE = ["analiza", "spectatori", "bucla", "auto"];
const scrolled = {};
let viewNow = "";
/* #lege-… deschide o singură lege, la „Ce știe” */
function route() {
  const h = location.hash.slice(1),
    law = /^lege-([a-z0-9-]+)$/.exec(h)?.[1] || "",
    want = law ? "atlas" : h,
    v = (FARA() ? VIEWS_FARA : VIEWS).includes(want) ? want : "acasa",
    key = law ? h : v;
  if (key !== viewNow) scrolled[viewNow] = scrollY;
  S.law = law;
  document.querySelectorAll("[data-view]").forEach((s) => (s.hidden = s.id !== "v-" + v));
  const tab = VIEWS_MORE.includes(v) && !FARA() ? "mai-multe" : v;
  document.querySelectorAll("#tabs a").forEach((a) => {
    a.removeAttribute("aria-current");
    if (a.getAttribute("href") === "#" + tab) a.setAttribute("aria-current", "page");
  });
  renderLaw();
  if (v === "istoric") hHistory();
  if (key === viewNow) return;
  /* înapoi acasă sau la o listă, ajungi unde rămăseseși; în rest, sus */
  const back = ["acasa", "istoric", "atlas"].includes(key) ? scrolled[key] || 0 : 0;
  if (viewNow) scrollTo({ top: back, behavior: "instant" });
  viewNow = key;
}
addEventListener("hashchange", route);
