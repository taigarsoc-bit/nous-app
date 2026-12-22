/* ---------- discuția, pe ecran ---------- */
const hSay = (t) => {
  const e = $("#hSay");
  if (e) e.textContent = t || "";
};
const hTurnOf = (n) => H.talk?.mesaje.find((m) => m.n === +n) || null;
const hBtn = (attr, text, cls = "") =>
  `<button type="button"${cls ? ` class="${cls}"` : ""} ${attr}>${text}</button>`;

/* ce scrie Claude: întâi esc(), apoi doar semnele știute. Un cod devine numele legii sau al regulii numai dacă a fost dată
   la întrebarea asta; altfel dispare. */
const hInline = (text, ids) =>
  hGaps(text)
    .replace(/\*\*(.+?)\*\*/g, "<b>$1</b>")
    .replace(H_CODE, (_, id) => {
      const e = ids.includes(id) && atlasById.get(id),
        m = ids.includes(id) && !e && hRule(id);
      return e ? ` ${hLawLink(hLawRef(e))}` : m ? ` (regula „${esc(m.name)}”)` : "";
    });
/* o variantă scrisă în chat nu are voie să aducă pe ascuns fapte noi: calculatorul caută cifre, nume, clienți, promisiuni */
function hBrings(t, text) {
  const own = [
    ...(H.talk?.mesaje || []).filter((m) => m.n <= t.n).map((m) => m.om),
    t.despre ? hCardSource(t.despre)?.src : "",
  ].join("\n");
  return adBrought(newInAd({ text: own }, text));
}
function hAnswerHtml(t, text, ids, live) {
  const { parts, sure } = hParts(text, live);
  let k = -1;
  const body = parts
    .map((x) => {
      if (x.p) return `<p>${hInline(x.p, ids)}</p>`;
      if (x.ul) return `<ul>${x.ul.map((l) => `<li>${hInline(l, ids)}</li>`).join("")}</ul>`;
      k++;
      const more = live ? [] : hBrings(t, x.v);
      return `<div class="newtext">${hGaps(x.v)}</div>${more.length ? `<p class="warn">Verifică înainte s-o folosești: aduce ${esc(more.slice(0, 3).join("; "))}.</p>` : ""}${live ? "" : `<div class="row">${hBtn(`data-h-vcopy="${t.n}:${k}"`, "Copiază")}${hBtn(`data-h-vrun="${t.n}:${k}"`, "Trece-o prin filtre", "ghost")}<span class="small" data-copy-msg role="status"></span></div>`}`;
    })
    .join("");
  return `${body}${sure ? `<p class="sure"><b>Cât de sigur:</b> ${hInline(sure, ids)}</p>` : ""}`;
}
/* o regulă din filtre, cu pagina de unde vine */
const hRuleHtml = (m) =>
  `<details class="card"><summary><span style="flex:1">${esc(m.name)}</span><span class="tag${/^lege/.test(m.ev) ? " law" : ""}">${esc(hEvWord(m.ev))}</span></summary>${m.why ? `<p>${esc(m.why)}</p>` : ""}${m.fix ? `<p class="small"><b>Cum o respecți:</b> ${esc(m.fix)}</p>` : ""}<p class="small"><b>De unde:</b> ${/^https:\/\//.test(m.link || "") ? `<a href="${esc(m.link)}" target="_blank" rel="noopener noreferrer">${esc(m.src)}</a>` : esc(m.src)}</p></details>`;
const hLawList = (ids, title) => {
  const L = ids.map((id) => {
    const e = atlasById.get(id),
      m = !e && hRule(id);
    return e ? entryHtml(e, false) : m ? hRuleHtml(m) : "";
  });
  return L.some(Boolean)
    ? `<div class="laws"><p class="small">${title}</p>${L.join("")}</div>`
    : "";
};
/* fără Claude rămân legile care se potrivesc cu vorbele omului */
function hLocal(t, failed) {
  const ids = Array.isArray(t.legi) ? t.legi : [];
  if (!ATLAS.length) return "<p>Se încarcă legile…</p>";
  if (failed) return hLawList(ids, "Până atunci, legile care se potrivesc cu vorbele tale:");
  return `${ids.length ? "<p>Fără Claude nu pot să-ți răspund, dar legile astea vorbesc despre ce ai întrebat. Apasă pe una ca s-o citești.</p>" : "<p>N-am găsit nicio lege cu vorbele astea. Încearcă un cuvânt mai obișnuit: preț, poză, titlu, recenzii, grabă, emoție.</p>"}${hLawList(ids, "")}<p class="small">Răspunsul pe înțelesul tău, pozele și filtrele întregi merg pe claude.ai.</p>`;
}

/* ---------- un mesaj ---------- */
function hPicsHtml(t) {
  const mem = H.files.get(t.n),
    src = (mem?.imgs || []).map((x) => (x.url ||= URL.createObjectURL(x.blob))),
    L = src.length ? src : (t.poze || []).map(pozaLa);
  return L.length
    ? `<div class="mini">${L.map((u, i) => `<img src="${esc(u)}" alt="Poza ${i + 1} pusă de tine">`).join("")}</div>`
    : t.cate
      ? `<p class="small">${t.cate === 1 ? "Cu o poză, care nu s-a păstrat" : `Cu ${t.cate} poze, care nu s-au păstrat`}.</p>`
      : "";
}
/* pe telefon, un text mai lung al omului se strânge la două rânduri, ca răspunsul să înceapă pe primul ecran */
const hPhone = () => matchMedia("(max-width:600px)").matches;
/* ca cut(), dar taie la un cuvânt întreg */
const hCut = (t, n) => {
  const s = cut(t, n);
  return s.length < n ? s : s.replace(/\s\S*…$/, "…");
};
function hYou(t) {
  const [most, rows, part] = hPhone() ? [100, 2, 70] : [240, 4, 150],
    text = t.om
      ? t.om.length > most || t.om.split("\n").length > rows
        ? `<details class="said"><summary>${esc(hCut(t.om, part))}</summary><p>${esc(t.om)}</p>${t.scurtat ? '<p class="small">Restul textului e lângă analiză, la „Vezi tot”.</p>' : ""}</details>`
        : `<p>${esc(t.om)}</p>`
      : "";
  return `<div class="you"><span class="small">Tu${hWhen(t.la) ? `, ${esc(hWhen(t.la))}` : ""}</span>${text}${t.video ? `<p class="small">Videoul „${esc(t.video)}”</p>` : ""}${hPicsHtml(t)}</div>`;
}
const hKindChips = (t) =>
  `<div class="chips kinds" role="group" aria-label="Ce e, de fapt?">${hKinds()
    .filter((x) => x[0] !== t.fel)
    .map(([k, l]) => hBtn(`data-h-fel="${t.n}:${esc(k)}"`, esc(hUp(l))))
    .join("")}</div>`;
function hGot(t) {
  if (!hHas(t.fel) || t.alege) return "";
  return `<div class="got"><span>Am înțeles: <b>${esc(hLabel(t.fel))}</b>${t.nume && hFmt(t.fel) ? `, „${esc(t.nume)}”` : ""}</span>${hBlocked() && hFmt(t.fel) ? "" : hBtn(`data-h-not="${t.n}" aria-expanded="${H.asks.has(t.n)}"`, "Nu e asta", "lnk")}</div>${H.asks.has(t.n) ? hKindChips(t) : ""}`;
}
const hStopWord = (L) => (L.wait ? "Renunță" : "Oprește");
const hDonePct = (L) => (L.total ? Math.round((L.done / L.total) * 100) : 0);
function hProgressHtml(t) {
  const L = H.live.get(t.n),
    k = hDonePct(L);
  return `<div class="work"><span class="spin" aria-hidden="true"></span><span class="txt">${esc(L.txt)}</span>${L.stopped ? "" : hBtn(`data-h-stop="${t.n}"`, hStopWord(L), "lnk")}</div>${L.total ? `<div class="bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${k}" aria-label="Cât s-a făcut din filtre"><i style="width:${Math.max(3, k)}%"></i></div><p class="small">Durează câteva minute. Lasă pagina deschisă; între timp poți întreba orice.</p>` : ""}`;
}
/* o analiză neterminată se continuă cu butonul care există deja la „Pas cu pas” */
function hHalted(t, doc) {
  const saved = (Array.isArray(S[hCol(doc)]) ? S[hCol(doc)] : []).some((d) => d.slug === doc.slug);
  if (!saved || !S.sample || !S.db || !S.canEdit || S.unsaved === doc) return "";
  return `<div class="halt"><p><b>${hA(doc).partial ? "Analiza s-a oprit la jumătate." : "Analiza nu e întreagă."}</b> Ce e gata rămâne.</p>${hBtn(`data-rerun="failed" data-slug="${esc(doc.slug)}"${S.running ? " disabled" : ""}`, "Continuă analiza", "acc")}</div>`;
}
function hMaterial(t) {
  const c = hCardOf(t.doc),
    d = hDocOf(t.doc),
    col = t.doc.slice(0, t.doc.indexOf("/"));
  if (!c)
    return `<p>${S.loaded[col] ? "Rezultatul ăsta nu mai e în bază." : "Se încarcă fișa…"}</p>`;
  /* o întrebare pusă de om lângă material devine primul lucru de întrebat */
  const own =
    t.cerere && /\?\s*$/.test(t.cerere) && words(t.cerere).length > 2 ? cut(t.cerere, 90) : "";
  return `${c.half ? hHalted(t, d) : ""}${t.nota ? `<p class="warn">${esc(t.nota)}</p>` : ""}${hCardHtml(own ? { ...c, intrebari: [own, ...c.intrebari].slice(0, 3) } : c, { chips: !!S.sample })}`;
}
/* un mesaj oprit la mijloc are totuși ceva de arătat: un răspuns început sau o analiză salvată pe jumătate */
const hKeptWork = (t) => t.spus || (t.doc && (hDocOf(t.doc) || !S.loaded[t.doc.split("/")[0]]));
/* numerele la care răspunde un om; pe telefon se apasă pe ele */
function hHelpHtml(t) {
  const lines = helpNow
    .split("\n\n")
    .map(
      (p) =>
        `<p>${esc(p).replace(/\b(?:112|0\d{3} \d{3} \d{3})\b/g, (nr) => `<a href="tel:${nr.replace(/ /g, "")}">${nr}</a>`)}</p>`,
    )
    .join("");
  return `<div class="help">${lines}</div>${t.fel ? "" : `<p class="small">Era un text de verificat? ${hBtn(`data-h-not="${t.n}" aria-expanded="${H.asks.has(t.n)}"`, "Alege ce e", "lnk")}</p>${H.asks.has(t.n) ? hKindChips(t) : ""}`}`;
}
const hBody2 = (t) =>
  t.ajutor ? `${hHelpHtml(t)}${t.fel || H.live.has(t.n) ? hBody3(t) : ""}` : hBody3(t);
function hBody3(t) {
  const L = H.live.get(t.n);
  if (L)
    return `<div class="ans" aria-busy="true">${L.text ? hAnswerHtml(t, L.text, L.ids || [], true) : ""}</div>${hProgressHtml(t)}`;
  if (t.stare === "cere")
    return `<p>${esc(t.spus)}</p>${t.alege ? hKindChips(t) : ""}${t.vq ? `<div class="row">${hBtn(`data-h-vq="${t.n}"`, "Citește clipul cu vidIQ (10 credite)")}</div><p class="small">Creditele sunt din contul tău vidIQ. Se uită la clip și scrie ce se spune.</p>` : ""}`;
  if (t.stare === "gresit" || (t.stare === "oprit" && !hKeptWork(t)))
    return `<p class="warn">${esc(t.nota || "Nu s-a terminat: pagina s-a închis între timp sau lucrează încă pe alt ecran.")}</p><div class="row">${hBtn(`data-h-again="${t.n}"`, "Încearcă din nou")}</div>${t.local ? hLocal(t, true) : ""}`;
  if (t.minte) return `${hKeepHtml(t)}${t.nota ? `<p class="warn">${esc(t.nota)}</p>` : ""}`;
  if (t.doc) return hMaterial(t);
  if (t.local) return hLocal(t, false);
  const ids = Array.isArray(t.legi) ? t.legi : [],
    note = t.nota
      ? `<p class="warn">${esc(t.nota)}</p>${S.sample ? `<div class="row" style="margin-bottom:12px">${hBtn(`data-h-again="${t.n}"`, "Încearcă din nou")}</div>` : ""}`
      : "",
    /* un răspuns dat doar din legi o spune înainte: pe telefon, sfârșitul lui e câteva ecrane mai jos */
    first = /doar din legi/.test(t.nota || ""),
    /* motorul n-a găsit un răspuns, iar legile sunt alese de pagină după cuvinte: nu pe ele se sprijină ce scrie sus */
    title = /^La asta nu am/.test(t.spus || "")
      ? "Legile care se potrivesc cu vorbele tale:"
      : "Pe ce se sprijină; apasă ca să vezi dovada:";
  return `${first ? note : ""}<div class="ans">${hAnswerHtml(t, t.spus, ids, false)}</div>${first ? "" : note}${ids.length ? hLawList(ids, title) : '<p class="small">Nicio lege din Nous nu stă în spatele răspunsului ăsta. Ia-l ca pe o părere.</p>'}`;
}
/* un mesaj vechi, pe un singur rând, cu ce a ieșit din el */
function hShort(t) {
  const d = t.doc && hDocOf(t.doc),
    c = d && hCardOf(t.doc),
    w = c ? `<span class="w ${c.stare}">${H_WORD[c.stare]}</span>` : "";
  return `${w}<span class="nm">${esc(cut(t.nume && t.doc ? t.nume : t.om || t.video || "O poză", 90))}</span>`;
}
/* ---------- desenarea ---------- */
/* Scrie într-un loc doar dacă s-a schimbat ceva acolo: ce a deschis sau a însemnat omul în el rămâne, iar un buton de sub
   deget nu e înlocuit cu altul la fel. */
const H_PUT = new WeakMap();
function hPut(e, html) {
  if (H_PUT.get(e) === html) return;
  H_PUT.set(e, html);
  hKeepFocus(() => (e.innerHTML = html));
}
/* cine merge cu tastatura rămâne pe butonul lui și după ce acesta e desenat din nou */
function hKeepFocus(draw) {
  const a = document.activeElement,
    key =
      a?.closest?.("#hTalk") &&
      [...a.attributes].find((x) => /^data-(?:h-|open|rerun)/.test(x.name));
  draw();
  if (key && !a.isConnected)
    document
      .querySelector(`#hTalk [${key.name}="${CSS.escape(key.value)}"]`)
      ?.focus({ preventScroll: true });
}
const H_PARTS = '<div class="head"></div><div class="body"></div>';
/* Un mesaj: cel mai nou și cele la care se lucrează stau întregi; restul, pe un rând care se deschide. */
function hDrawTurn(t) {
  if (!H.talk?.mesaje.includes(t)) return null;
  const full = H.talk.mesaje.at(-1) === t || H.live.has(t.n),
    had = $("#hT" + t.n);
  let e = had;
  if (!e || (e.localName === "article") !== full) {
    e = document.createElement(full ? "article" : "details");
    e.id = "hT" + t.n;
    e.className = full ? "card turn" : "card turn old";
    e.innerHTML = full ? H_PARTS : "<summary></summary>";
    /* de aici încolo îl deschide și îl închide doar omul */
    if (!full) Object.assign(e, { open: H.open.has(t.n) }).dataset.hOld = t.n;
    if (had) hKeepFocus(() => had.replaceWith(e));
  }
  if (!full) {
    hPut(e.firstElementChild, `${hShort(t)}<span class="small">${esc(hWhen(t.la))}</span>`);
    if (!e.open) {
      e.querySelector(".in2")?.remove();
      return e;
    }
    if (!e.querySelector(".in2"))
      e.insertAdjacentHTML("beforeend", `<div class="in2">${H_PARTS}</div>`);
  }
  hPut(e.querySelector(".head"), hYou(t) + hGot(t));
  const body = e.querySelector(".body");
  if (H.live.has(t.n)) hWork(t, body);
  else hPut(body, hBody2(t));
  return e;
}
/* cât se lucrează se schimbă doar scrisul: butonul de oprit rămâne același */
function hWork(t, body) {
  const L = H.live.get(t.n),
    work = body.querySelector(".work"),
    bar = body.querySelector(".bar"),
    stop = work?.querySelector("button");
  if (
    !work ||
    !bar !== !L.total ||
    !stop !== !!L.stopped ||
    (stop && stop.textContent !== hStopWord(L)) ||
    (t.ajutor && !body.querySelector(".help"))
  )
    return hPut(body, hBody2(t));
  H_PUT.delete(body);
  body.querySelector(".ans").innerHTML = L.text ? hAnswerHtml(t, L.text, L.ids || [], true) : "";
  work.querySelector(".txt").textContent = L.txt;
  if (bar) {
    bar.setAttribute("aria-valuenow", hDonePct(L));
    bar.firstElementChild.style.width = `${Math.max(3, hDonePct(L))}%`;
  }
}
function hDraw() {
  const box = $("#hTalk"),
    L = (H.talk?.mesaje || []).slice().reverse(),
    ids = new Set(L.map((t) => "hT" + t.n));
  document.documentElement.classList.toggle("has-talk", L.length > 0);
  $("#hStart").hidden = L.length > 0;
  $("#hText").placeholder = hHint();
  hFit();
  for (const e of [...box.children]) if (!ids.has(e.id)) e.remove();
  L.forEach((t, i) => {
    const e = hDrawTurn(t);
    if (box.children[i] !== e) box.insertBefore(e, box.children[i] || null);
  });
  hTalkBar();
  if (L[0] && !H.live.has(L[0].n)) hWaveTurn(L[0]);
  else if (!L.length) hWave();
}
/* răspunsul care tocmai se scrie; cel mult de câteva ori pe secundă */
function hStream(t, text, ids) {
  const L = H.live.get(t.n);
  if (!L) return;
  Object.assign(L, { text, ids, txt: "Scriu…" });
  L.soon ||= setTimeout(() => {
    L.soon = 0;
    hDrawTurn(t);
  }, 90);
}
function hWaveTurn(t) {
  const d = t.doc && !t.doc.startsWith("treceri/") ? hDocOf(t.doc) : null,
    n = ATLAS.length;
  if (d) return hWaveDoc(d);
  const ids = t.fel === "intrebare" && Array.isArray(t.legi) ? t.legi : [],
    laws = ids.filter((id) => atlasById.has(id)).length;
  hWaveLaws(
    ids,
    laws
      ? t.local
        ? `${hUp(hCount(laws, "o lege se potrivește", "legi se potrivesc"))}, din ${n}.`
        : `Răspunsul se sprijină pe ${hCount(laws, "o lege", "legi")} din ${n}.`
      : "",
  );
}
/* de unde pleacă o discuție nouă și unde sunt cele vechi */
function hTalkBar() {
  const box = $("#hBar");
  if (!box) return;
  const old = H.talks.filter((x) => x.id !== H.talk?.id).slice(0, 10),
    busy = H.live.size ? " disabled" : "",
    /* lista deschisă de om nu se strânge când se schimbă ceva prin pagină */
    open = box.querySelector(".talks")?.open ? " open" : "";
  box.innerHTML = `${H.saveErr ? `<p class="warn">Discuția nu se salvează acum: ${esc(H.saveErr)}. Rămâne doar pe ecran.</p>` : ""}${H.talk?.mesaje.length ? `<div class="row">${hBtn(`data-h-new${busy}`, "Începe o discuție nouă", "lnk")}${busy ? '<span class="small">După ce termin ce e în lucru.</span>' : ""}</div>` : ""}${old.length ? `<details class="talks"${open}><summary>Discuții mai vechi (${old.length})</summary>${old.map((x) => hBtn(`data-h-talk="${esc(x.id)}"${busy}`, `<span class="nm">${esc(x.titlu || "Fără titlu")}</span><span class="small">${esc(hWhen(x.data))}</span>`, "pick1")).join("")}</details>` : ""}`;
}
