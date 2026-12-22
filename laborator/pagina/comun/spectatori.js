/* ---------- personas (inventate) ---------- */
const PERS_VERSION = "g1";
const PERS = (() => {
  const r = rng(2027);
  const pick = (arr, w) => {
    let x = r() * w.reduce((a, b) => a + b),
      i = 0;
    for (; i < arr.length - 1; i++) {
      x -= w[i];
      if (x < 0) break;
    }
    return arr[i];
  };
  const ages = ["14–17", "18–24", "25–34", "35–49", "50–64", "65+"],
    aw = [10, 20, 22, 24, 16, 8];
  const places = [
      "București",
      "un oraș mare (Cluj, Iași, Timișoara, Constanța, Brașov, Craiova)",
      "un oraș mic",
      "un sat",
      "Republica Moldova",
      "plecat în Italia sau Spania",
      "plecat în Germania, Anglia sau Franța",
    ],
    pw = [16, 20, 18, 22, 6, 10, 8];
  const styles = [
      "derulează foarte repede",
      "se uită obișnuit",
      "privește încet, de obicei până la capăt",
    ],
    sw = [32, 44, 24];
  const ints = [
      "povești cu oameni",
      "umor",
      "lucruri utile, sfaturi",
      "știri și actualitate",
      "istorie, locuri, curiozități",
      "sport",
      "muzică, vedete, divertisment",
      "nimic anume, din plictiseală",
    ],
    iw = [16, 16, 12, 10, 12, 8, 10, 16];
  return Array.from({ length: 100 }, (_, i) => ({
    id: "p" + String(i + 1).padStart(2, "0"),
    age: pick(ages, aw),
    place: pick(places, pw),
    style: pick(styles, sw),
    interest: pick(ints, iw),
  }));
})();
const persLine = (p) =>
  `${p.id}: ${p.age} ani, ${p.place}, ${p.style}, îl interesează: ${p.interest}`;
function clipCard(c) {
  const s = c.sheet || {};
  const y = (v) => {
    if (v == null || v === "") return "?";
    if (v === true) return "da";
    if (v === false) return "nu";
    const n = fnum(v);
    return n == null ? "?" : n > 0 ? "da" : "nu";
  };
  return [
    `Clip „${c.slug}”: ${c.title || c.name || ""}`,
    `Prima propoziție: ${c.s1 || "(nu se știe)"}`,
    `Durata: ${c.dur ? Math.round(c.dur) + " s" : "necunoscută"}; cuvinte: ${s.words || c.words || "?"}; felul: ${kindLabel(c.kind)}${
      s.seen
        ? `
Ce se vede în clip: ${s.seen}`
        : ""
    }`,
    `Fișa: față expresivă în cadrul 0: ${y(s.F1_face0)}; adresare directă: ${y(s.F2_addr_you)}; felul golului: ${s.F3_gap_s1 || "?"}; nume mare în propoziția 1: ${y(s.F3_bigname_s1)}; promisiune: ${y(s.F5_promise_s)}; întorsături: ${s.F7_twists ?? "?"}; descoperiri: ${s.F8_discoveries ?? "?"}; om cu nume înaintea cifrelor: ${y(s.F9_person_before_number)}; emoția: ${s.F11_emotion || "?"}; umor: ${s.F15_humor ?? "?"}; reacții ale prezentatorului: ${s.F19_reactions ?? "?"}; vârful la ${s.F16_peak_pos != null ? Math.round(s.F16_peak_pos * 100) + "%" : "?"} din clip; final cu întrebare despre om: ${y(s.F17_final_q_viewer)}`,
  ].join("\n");
}
function panelPrompt(clips, pers) {
  return `Ești un simulator de public. Joci ${pers.length} PERSONAJE INVENTATE (nu oameni reali), fiecare dând peste clipurile de mai jos în fluxul „Pentru tine” de pe TikTok, fără să-l urmărească pe autor. Clipurile sunt verticale, scurte, în limba română; felul fiecăruia e scris la el.
Pentru fiecare personaj și fiecare clip spune secunda la care ar derula mai departe (număr între 0 și durată) sau null dacă ar privi până la capăt, și de ce, în cel mult 12 cuvinte, în română. Fii realist pentru TikTok: mulți pleacă în primele secunde, puțini ajung la capăt. Judecă fiecare personaj după vârsta, locul, felul în care derulează și ce-l interesează.

PERSONAJE:
${pers.map(persLine).join("\n")}

CLIPURI:
${clips.map(clipCard).join("\n\n")}

Răspunde DOAR cu JSON: {"clips":[{"slug":"...","p":[{"id":"p01","leave":2.5,"why":"..."}]}]} cu toate personajele la fiecare clip.`;
}
function curveFrom(list, dur) {
  const D = Math.max(5, Math.round(dur || 100));
  const L = list
    .map((p) => (p.leave == null ? Infinity : Number(p.leave)))
    .filter((x) => !isNaN(x));
  const n = L.length || 1;
  const at = (t) => L.filter((x) => x > t).length / n;
  const pts = [];
  for (let t = 0; t <= D; t += Math.max(1, Math.round(D / 100))) pts.push([t, at(t)]);
  return { r2: at(2), r10: at(10), r30: at(30), curve: pts, n: L.length };
}
