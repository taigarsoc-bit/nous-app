/* ---------- chatul fără pagină: ce ar fi făcut ecranul ---------- */
/* Nu intră în pagină: unelte/motor.mjs o lipește după bucățile ei și ia locul câtorva funcții care desenează. Tot ce
   gândește chatul rămâne codul paginii: o treabă înscrisă acolo merge și aici, fără niciun rând în plus. */
/* cât se lucrează, pagina desenează mesajul din nou; aici se spune doar la ce s-a ajuns */
function hDrawTurn(t) {
  const L = H.live.get(t.n);
  if (L?.txt && L.txt !== L.zis) S.spune?.((L.zis = L.txt), L.done, L.total);
}
function hDraw() {}
function hNote() {}
function hGiveBack() {}
/* Din bucățile care nu vin aici: nimic trecut prin filtre altădată, cere textul, nu poza, iar linkul unei postări nu e din textul ei. */
const latestAnalyzed = () => null,
  hBlind = true,
  parseLinks = (url) => ({ ok: hLinkKind(url) === "pagina" ? [] : [url] });
/* „Mai fac din el” și „Pregătit de publicare” trăiesc din apăsări */
function hJobsHtml() {
  return "";
}
/* pozele vin gata micșorate de cine cheamă */
async function hSmall(imgs) {
  return S.imgLim?.images ? imgs.map((x) => x.blob) : [];
}
/* Un material nu trece prin formularul „Pas cu pas”, ci prin același filtru fără pagină ca la POST /api/trece. */
async function hFilter(t) {
  await S.filtru(t);
}
/* La un om care pare la greu nu se sare nicio întrebare: la mesajul lui se uită și cine răspunde. Într-un material pus de o parte,
   „moarte” și „singur” sunt vorbele lui; acolo opresc doar semnele sigure. */
const faraScurtatura = (cerere, om) =>
  hPoateGreu({ om: cerere, n: Infinity }) ||
  inDanger(foldA(om)) ||
  /* „un mesaj pentru sora mea, să știe că am iubit-o” poate fi un rămas-bun */
  (asksForLetter(foldA(cerere)) && !hForWork(cerere));
/* treaba pe care a numit-o cine cere: lângă un material sau din vorbe, cu aceleași citiri ca în pagină */
function treabaNumita(fel, om, cerere, lipit) {
  const T = H_TREBI.get(fel);
  if (!T?.face) return null;
  for (const [k] of lipit ? hKinds() : []) {
    const want = T.langa?.(cerere, k, lipit);
    if (want) return { fel, want: T.lung ? want : { ...want, text: lipit.slice(0, 6000) } };
  }
  const want = T.vrea({ fel }, om) || T.vrea(null, om);
  return want && { fel, want };
}
/* Ce s-ar fi ales din legi, când cine cere a spus deja cine citește textul, unde îi apare sau ce face omul lui. */
function alesDinainte(om, { mesaj, cui, unde, pas, despre }, lipit) {
  const mod = hIdeiMod(om);
  if (despre && mod) return { idei: { mod, despre, cui, unde } };
  if (!cui && !unde && !pas) return null;
  const { fel = "text", ce, cate } = hWantLocal(om) || {},
    /* „fă-l mai tare” și textul: se schimbă el, nu se scrie altul */
    acum = lipit && H_MEND.test(hFlat(mesaj)) ? "mesaj" : null,
    /* „Scrie-mi un mesaj pe WhatsApp pentru părinți: …” → „un mesaj pe WhatsApp pentru părinți” */
    cerut = om.split(/[:;.!?\n]/)[0].replace(/^(?:te rog,?\s+)?\p{L}+-(?:mi|ne)\s+/iu, ""),
    W = words(lipit || "");
  return {
    scrie: fel,
    ce: acum ? "un text de-al lui" : ce && ce !== "un text" ? ce : cerut,
    cate,
    cui,
    unde,
    face: pas,
    acum,
    ...(acum && {
      de_la: W.slice(0, 4).join(" "),
      pana_la: W.slice(-4).join(" "),
      cum: /\bmai (?:tare|bun\w*|puternic\w*)\b/.test(simplu(mesaj)) ? null : mesaj,
    }),
  };
}
/* Varianta finală care aduce fapte sau se lungește nu trece, iar pagina o păstrează în tăcere pe cea aleasă. Cine a scris-o află de
   ce, ca s-o poată îndrepta. */
function deCeNuIntra(t, text) {
  const W = t.scris;
  if (!W || W.cate > 1 || simplu(W.main.t) === simplu(text)) return "";
  const adus = hBrought(hMine(t), text, t.la);
  return adus.length ? `aduce ${adus.slice(0, 3).join("; ")}` : "e prea lungă față de cea aleasă";
}
/* cum îi spune pagina la ce a ieșit, în „am înțeles: …” */
function ceAInteles(t) {
  const T = hTreabaOf(t);
  if (t.ajutor && !t.fel) return ["ajutor", "ai nevoie de un om acum"];
  if (T) return [t.treaba.fel, T.nume];
  if (t.idei) return ["idei", hIdeiNume(t.idei)];
  if (t.scris) return ["text", "un text de scris"];
  return hHas(t.fel) && t.fel !== "intrebare"
    ? [t.fel, hSaidKind(t.fel)]
    : ["intrebare", "întrebare"];
}
/* legea, regula sau lucrul la zi din spatele unui răspuns */
const dinCe = (id) => {
  const titlu = atlasById.get(id)?.title || hRule(id)?.name;
  return titlu ? { titlu, cat_de_sigur: hHow(id) } : {};
};
