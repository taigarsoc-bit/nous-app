/* ---------- unda: toate legile din Nous, câte o bară ---------- */
/* Bara înaltă are dovadă bună, cea scurtă e slabă sau a căzut. Se aprind cele la care se sprijină ultimul răspuns, deci se
   vede dintr-o privire din cât știe Nous și cât s-a folosit. */
const H_TALL = { ține: 1, mic: 0.6, contestat: 0.34, mort: 0.14 };
const hWaveNow = { marks: new Map(), upTo: 0, cap: "" };
function hWaveDraw() {
  const box = $("#hWave");
  if (!box || !ATLAS.length) return;
  const n = ATLAS.length;
  if (+box.dataset.n !== n) {
    box.dataset.n = n;
    box.querySelector("svg").setAttribute("viewBox", `0 0 ${n * 10} 100`);
    box.querySelector("svg").innerHTML = ATLAS.map((e, i) => {
      const h = Math.round((H_TALL[e.st] ?? 0.14) * 100);
      return `<rect x="${i * 10 + 1.5}" y="${(100 - h) / 2}" width="7" height="${h}" rx="3" style="--i:${i}" data-law="${esc(e.id)}"><title>${esc(e.title)}: ${esc(hStWord(e.st))}</title></rect>`;
    }).join("");
  }
  const { marks, upTo, cap } = hWaveNow;
  box.querySelectorAll("rect").forEach((r, i) => {
    r.setAttribute("class", marks.get(r.dataset.law) || (i < upTo ? "past" : ""));
  });
  const say =
    cap ||
    `${n} ${de(n)}legi din psihologie, câte o bară. Cu cât e mai înaltă, cu atât dovada e mai bună.`;
  $("#hWaveCap").textContent = say;
  /* pe telefon, după primul mesaj, ce înseamnă barele nu mai are de ce să împingă răspunsul în jos */
  box.classList.toggle("plain", !cap);
  box.querySelector("svg").setAttribute("aria-label", say);
}
function hWave(marks = new Map(), { cap = "", upTo = 0 } = {}) {
  Object.assign(hWaveNow, { marks, cap, upTo });
  hWaveDraw();
}
/* ce se aprinde după un răspuns din chat și după un material trecut prin filtre */
const hWaveLaws = (ids, cap) => hWave(new Map(ids.map((id) => [id, "on"])), { cap });
function hWaveDoc(doc) {
  const L = hObjs(hA(doc).psych?.items).filter((x) => atlasById.has(x.id)),
    kind = (x) => (x.v === "da" ? (x.ok === false ? "bad" : "yes") : x.v === "nu" ? "on" : ""),
    say = (v, one, many) => {
      const n = L.filter((x) => kind(x) === v).length;
      return n ? [n === 1 ? `una ${one}` : `${n} ${many}`] : [];
    };
  if (!L.length) return hWave();
  const parts = [
    ...say("yes", "lucrează aici (verde)", "lucrează aici (verde)"),
    ...say("on", "lipsește (portocaliu)", "lipsesc (portocaliu)"),
    ...say("bad", "e folosită greșit (roșu)", "sunt folosite greșit (roșu)"),
  ];
  hWave(new Map(L.map((x) => [x.id, kind(x)])), {
    cap: `Din ${L.length} ${de(L.length)}legi: ${parts.join(", ") || "niciuna nu se potrivește aici"}.`,
  });
}
