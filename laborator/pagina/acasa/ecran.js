/* ---------- discuția, pe ecran ---------- */
const hSay = (t) => {
  const e = $("#hSay");
  if (e) e.textContent = t || "";
};
const hTurnOf = (n) => hShown().find((m) => m.n === +n) || null;
const hBtn = (attr, text, cls = "") =>
  `<button type="button"${cls ? ` class="${cls}"` : ""} ${attr}>${text}</button>`;

/* Legea sau regula din spatele unei idei e un număr mic: al câtelea e în lista de sub răspuns, care se deschide când îl
   apeși. Titlurile legilor sunt propoziții întregi și, puse în text, l-ar face de necitit. */
function hRefHtml(t, id, k, live) {
  const e = atlasById.get(id),
    m = e ? null : hRule(id),
    name = esc(e ? `Legea „${e.title}”` : m?.zi ? `La zi: ${m.name}` : `Regula „${m?.name}”`),
    go = `class="ref" data-h-see="${t.n}:${esc(id)}" title="${name}" aria-label="${name}"`;
  if (live) return `<span class="ref">${k}</span>`;
  return e
    ? `<a href="#lege-${esc(id)}" ${go}>${k}</a>`
    : `<button type="button" ${go}>${k}</button>`;
}
const hHow = (id) => {
  const e = atlasById.get(id);
  return e ? hLawWord(e) : hRuleWord(hRule(id));
};
/* Cât de sigură e legea se scrie lângă număr o singură dată: nu și când propoziția tocmai a spus-o cu aceleași vorbe, nici
   după fiecare număr dintr-un șir la fel de sigur. */
function hSureAt(id, next, before) {
  const how = hHow(id),
    said = simplu(before.replace(/\uE000\d+\uE001/g, "").replace(/<[^>]*>/g, " ")).trim();
  return (next && how === hHow(next)) || ` ${said}`.endsWith(` ${simplu(how).trim()}`)
    ? ""
    : ` <span class="small">${esc(how)}</span>`;
}
/* ce scrie Claude: întâi esc(), apoi doar semnele știute; sure = lângă număr scrie și cât de sigură e legea */
/* Codurile devin întâi semne de un singur fel, ca două vecine să se vadă ca vecine oricum le-ar fi scris: în aceeași paranteză,
   în două paranteze lipite sau cu „,” ori „și” între ele. */
const hInline = (text, t, ids, live, sure = false) =>
  hCodes(hGaps(text).replace(/[\uE000\uE001]/g, ""), ids, (L) =>
    L.map((id) => `\uE000${ids.indexOf(id)}\uE001`).join(""),
  )
    /* același cod, spus de două ori la rând: al doilea pleacă, cu virgula sau „și” dinaintea lui */
    .replace(/(\uE000\d+\uE001)(?:(?:[\s,;]|și)*\1)+/g, "$1")
    .replace(/\uE000(\d+)\uE001(?=(?:(?:[\s,;]|și)*\uE000(\d+)\uE001)?)/g, (_, k, next, at, all) =>
      k === next
        ? ""
        : `\u00a0${hRefHtml(t, ids[k], +k + 1, live)}${sure ? hSureAt(ids[k], ids[next], all.slice(0, at)) : ""}`,
    )
    .replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
/* Numerele la care răspunde un om, scrise de pagină sau de Claude: pe telefon se apasă pe ele. */
const H_TEL = helpNow.match(/\b(?:112|0\d{3} \d{3} \d{3})\b/g);
/* și scrise de Claude cu puncte, cu liniuțe, lipite sau cu +40; 116 111 e Telefonul Copilului, 0800 801 200 linia antisuicid */
const H_TEL_ANY = `(?<![\\d+])(?:${[...H_TEL, "0800 801 200"]
  .map((nr) => nr.replace(/^0/, "(?:0|(?:\\+|00)40[ .\\-]?(?:\\(0\\))?)"))
  .concat("116 111(?! *(?:lei|ron|euro|de )\\b)")
  .join("|")
  .replace(/ (?=\d)/g, "[ .\\-]?")})(?!\\d)`;
const hCall = (html) =>
  html.replace(
    new RegExp(H_TEL_ANY, "g"),
    (nr) => `<a href="tel:${nr.replace("(0)", "").replace(/[^\d+]/g, "")}">${nr}</a>`,
  );
/* Vorbele din pericol.ts nu prind pe toată lumea, deci două numere stau sub căsuță tot timpul, înainte să trimită ceva. */
$("#om").innerHTML = hCall($("#om").innerHTML);
/* un răspuns care dă numerele astea e pentru cineva la greu; 112 singur poate fi orice */
const hHelps = (text) =>
  (String(text).match(new RegExp(H_TEL_ANY, "g")) || []).some((nr) => nr.length > 3);
/* o variantă scrisă în chat nu are voie să aducă pe ascuns fapte noi: calculatorul caută cifre, nume, clienți, promisiuni */
const hBrings = (t, text) => hBrought(hMine(t), text, t.la);
/* un text de copiat; k = al câtelea din răspuns, pentru butoanele lui */
function hCopyBox(t, text, k, { live = false, run = true, x = null, adus = null } = {}) {
  const more = live ? [] : adus || hBrings(t, text);
  return `<div class="newtext asa">${hGaps(text)}</div>${x ? golHtml(t, k, x) : ""}${more.length ? `<p class="warn">Verifică înainte s-o folosești: aduce ${esc(more.slice(0, 3).join("; "))}.</p>` : ""}${live ? "" : `<div class="row">${hBtn(`data-h-vcopy="${t.n}:${k}"`, "Copiază")}${run ? hBtn(`data-h-vrun="${t.n}:${k}"`, "Verifică-l", "ghost") : ""}<span class="small" data-copy-msg role="status"></span></div>`}`;
}
function hAnswerHtml(t, text, given, live) {
  const { parts, sure } = hParts(text),
    ids = hUsed(text, given),
    say = (x) => hInline(x, t, ids, live, t.cap);
  let k = -1;
  const body = parts
    .map((x) => {
      if (x.p) return `<p>${say(x.p)}</p>`;
      if (x.ul) return `<ul>${x.ul.map((l) => `<li>${say(l)}</li>`).join("")}</ul>`;
      return hCopyBox(t, x.v, ++k, { live });
    })
    .join("");
  const html = `${body}${sure ? `<p class="sure"><b>Cât de sigur:</b> ${say(sure)}</p>` : ""}`;
  return hHelps(text) ? hCall(html) : html;
}
/* Răspunsul motorului din aplicație vine pe rânduri: numele legii, ce spune, cum o folosești, ce nu faci, cât e de sigură.
   Rândurile rămân rânduri; lipite, ar fi un singur bloc de text. */
const hEngineHtml = (text) =>
  String(text)
    .split(/\n\s*\n/)
    .map((block) => {
      const L = block
        .split("\n")
        .map((l) => l.trim())
        .filter(Boolean);
      return L.map((l, i) =>
        !i && L.length > 1 && !/[.!?:;…”]$/.test(l)
          ? `<h4>${esc(l)}</h4>`
          : `<p>${esc(l).replace(/^\p{Lu}[^:.!?]{2,24}:(?=\s)/u, "<b>$&</b>")}</p>`,
      ).join("");
    })
    .join("");
/* un rând din „pe ce se sprijină”: numărul din răspuns, numele și cât de sigur e; se deschide pe loc */
const hSupport = (id, k, name, word, body) =>
  `<details class="card" data-ref="${esc(id)}"><summary>${k ? `<span class="ref">${k}</span>` : ""}<span class="nm2">${esc(name)}<span class="small">${esc(word)}</span></span></summary>${body}</details>`;
/* ce spune legea și studiul din care vine; cum se folosește, până unde ține și restul studiilor sunt pe pagina ei */
function hLawRow(e, k) {
  const L = Array.isArray(e.protocols) ? e.protocols : [],
    p = L.find((x) => !x.faraN) || L[0];
  return hSupport(
    e.id,
    k,
    e.title,
    hLawWord(e),
    `<p>${esc(e.summary)}</p>${p ? `<p class="small"><b>Dovada:</b> ${esc(p.cite)}; ${esc(p.n)}. ${esc(p.result)}</p>` : ""}<p><a href="#lege-${esc(e.id)}">Vezi toată legea: cum o folosești și până unde ține</a></p>`,
  );
}
/* o regulă din filtre, cu pagina de unde vine */
const hRuleRow = (id, m, k) =>
  hSupport(
    id,
    k,
    m.name,
    hRuleWord(m),
    `${m.why ? `<p>${esc(m.why)}</p>` : ""}${m.fix ? `<p><b>${m.zi ? "Ce faci" : "Cum o respecți"}:</b> ${esc(m.fix)}</p>` : ""}<p class="small"><b>De unde:</b> ${/^https:\/\//.test(m.link || "") ? `<a href="${esc(m.link)}" target="_blank" rel="noopener noreferrer">${esc(m.src)}</a>` : esc(m.src)}</p>`,
  );
function hLawList(ids, title, count = true) {
  const L = ids.map((id, i) => {
    const e = atlasById.get(id),
      m = !e && hRule(id),
      k = count ? i + 1 : 0;
    return e ? hLawRow(e, k) : m ? hRuleRow(id, m, k) : "";
  });
  return L.some(Boolean)
    ? `<div class="laws">${title ? `<p class="small">${title}</p>` : ""}${L.join("")}</div>`
    : "";
}
/* fără Claude rămân legile care se potrivesc cu vorbele omului */
function hLocal(t, failed) {
  const ids = Array.isArray(t.legi) ? t.legi : [];
  if (!ATLAS.length) return "<p>Se încarcă legile…</p>";
  if (failed) return hLawList(ids, "Până atunci, legile care se potrivesc cu vorbele tale:", false);
  return `${ids.length ? "<p>Fără Claude nu pot să-ți răspund, dar uite ce știu despre ce ai întrebat. Apasă pe un rând ca să-l citești.</p>" : "<p>N-am găsit nicio lege cu vorbele astea. Încearcă un cuvânt mai obișnuit: preț, poză, titlu, recenzii, grabă, emoție.</p>"}${hLawList(ids, "", false)}<p class="small">Răspunsul pe înțelesul tău, pozele și filtrele întregi le face Claude: merg pe claude.ai.</p>`;
}

/* ---------- un text scris la cerere ---------- */
/* Ce se întâmplă în capul omului, clipă cu clipă: cum era și cum e, cu legea din spate și cât e de sigură. */
const hMomHtml = (x, i, all) => {
  const e = hCapLaw(x);
  /* două rânduri despre aceeași clipă stau sub un singur nume */
  return `<li>${all[i - 1]?.m === x.m ? "" : `<b>${esc(hUp(ARS_MOM[x.m].toLowerCase()))}</b>`}${x.old ? `<p class="now">Până acum: ${esc(x.old)}</p>` : ""}<p>${esc(x.now)}</p>${e ? hFrom(hLawRef(e)) : ""}</li>`;
};
function hChoiceHtml(W) {
  const o = W.omul;
  if (!o) return "";
  const own = o.win === "autor",
    how = { clar: ", clar", egal: ", dar la egalitate" }[o.how] || ", cu puțin";
  return `<p class="small">Un om închipuit de AI le-a citit amestecate, fără să știe care e a cui. ${own ? `Al tău a ieșit primul${how}` : `${W.cate > 1 ? "Le-a pus în ordinea asta" : `L-a ales pe cel de sus${how}`}`}.${o.stop ? ` L-a oprit: ${esc(hDot(hQuoted(o.stop)))}` : ""} Arată care e mai tare, nu câți ar cumpăra.</p>`;
}
/* „vorba care l-a oprit” vine uneori deja între ghilimele */
const hQuoted = (t) => (/[„"«]/.test(t) ? t : `„${t}”`);
/* ce a mai întrebat pe lângă text („ce etichetă pun?”): răspunsul întâi, cu pagina de unde vine */
const hZiDin = (x) =>
  `<span class="small">(${esc(LAZI_SIGUR[x.sigur])}, citit la ${esc(lzZi(x.citit))}${/^https:\/\//.test(x.url || "") ? `; <a href="${esc(x.url)}" target="_blank" rel="noopener noreferrer">${esc(x.sursa)}</a>` : ""})</span>`;
const hSiCeHtml = (ids) =>
  (ids || [])
    .map((id) => laziById.get(id))
    .filter(Boolean)
    .map(
      (x, i) =>
        `<p>${i ? "" : "<b>Și la ce ai mai întrebat:</b> "}${esc(hDot(x.titlu))} ${esc(x.fa)} ${hZiDin(x)}</p>`,
    )
    .join("");
/* ce cere legea la un text ca ăsta, când omul n-a întrebat: pe scurt, iar ce are de făcut, la o apăsare */
const hStiutHtml = (ids, om = "") =>
  (ids || [])
    .map((id) => laziById.get(id))
    .filter(Boolean)
    .map(
      (x, i) =>
        `<p>${i ? "" : "<b>De știut înainte:</b> "}${esc(hDot(x.titlu))} ${esc(hStiutRand(x, om))}</p><details class="small"><summary>Pe larg și ce faci tu</summary><p>${esc(x.ce)}</p><p>${esc(x.fa)}</p><p>${hZiDin(x)}</p></details>`,
    )
    .join("");
/* go = se mai poate continua de aici */
function hWroteHtml(t, go = true) {
  const W = t.scris,
    many = W.cate > 1,
    run = W.fel !== "poza" && !many,
    first = [W.main, ...W.more],
    boxes = first.map((x, k) => hCopyBox(t, x.t, k, { run, x: go && !W.rest ? x : null })),
    fold = (title, body, open = false) =>
      body
        ? `<details class="card more1"${open ? " open" : ""}><summary>${title}</summary>${body}</details>`
        : "";
  return `${W.omul?.win === "autor" ? `<p><b>${many ? "Al tău a ieșit primul. Astea vin după el." : "A câștigat textul tău. L-am păstrat și am reparat doar ce trebuia."}</b></p>` : ""}${many ? `<ol class="wrote">${boxes.map((b) => `<li>${b}</li>`).join("")}</ol>` : boxes[0]}${W.rest ? `<div class="halt"><span>${esc(t.nota || "Pagina s-a închis înainte să termin. Textul de sus e bun de folosit.")}</span>${go && S.sample ? hBtn(`data-h-again="${t.n}"`, "Continuă", "acc") : ""}</div>` : t.nota ? `<p class="warn">${esc(t.nota)}</p>` : ""}${W.does ? `<p><b>Ce face cu omul:</b> ${esc(hDot(W.does))}</p>` : ""}${hSiCeHtml(W.zi)}${hStiutHtml(W.stiut, t.om)}${W.gone ? `<p>${esc(hDot(W.gone))}</p>` : ""}${W.extra?.length ? `<p><b>E adevărat?</b> N-ai scris asta: ${esc(hDot(W.extra.map((x) => `„${x.replace(/[.\s]+$/, "")}”`).join("; ")))}</p>` : ""}${W.part ? '<p class="small">Textul e lung, așa că am rescris doar începutul: de el depinde dacă e citit restul.</p>' : ""}${
    W.miss?.length
      ? `<p class="small"><b>Și mai tare, dacă e adevărat:</b> ${esc(
          hDot(
            W.miss
              .map((x) => x.replace(/[.;]$/, ""))
              .join("; ")
              .replace(/\?;/g, "?"),
          ),
        )}</p>`
      : ""
  }${go && !W.rest ? hJobsHtml(hSrcWrote(t)) : ""}${fold(
    "Ce se întâmplă în capul lui",
    W.cap?.length || W.changed?.length
      ? `${W.cap?.length ? `<ol class="mom">${W.cap.map(hMomHtml).join("")}</ol>` : ""}${W.changed?.length ? `<p class="small"><b>Ce s-a schimbat față de textul ${W.prev ? "de dinainte" : "tău"}:</b> ${esc(W.changed.map(hDot).join(" "))}</p>` : ""}`
      : "",
  )}${fold(
    many ? "Cum au fost alese" : W.alts.length === 1 ? "Cealaltă idee" : "Celelalte două idei",
    many
      ? hChoiceHtml(W)
      : W.alts.length
        ? `${hChoiceHtml(W)}${W.alts.map((x, i) => `${x.idea ? `<h4>${esc(hDot(x.idea))}</h4>` : ""}${hCopyBox(t, x.t, first.length + i, { run, x: go ? x : null })}`).join("")}`
        : "",
    /* a câștigat textul lui: ce e nou sunt ideile astea */
    W.omul?.win === "autor",
  )}`;
}

/* ---------- un mesaj ---------- */
/* pozele mesajului: cele din pagină sau, după reîncărcare, cele păstrate */
function hPicsOf(t) {
  const src = (H.files.get(t.n)?.imgs || []).map((x) => (x.url ||= URL.createObjectURL(x.blob)));
  return src.length ? src : (t.poze || []).map(pozaLa);
}
function hPicsHtml(t) {
  const L = hPicsOf(t);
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
  const [most, rows, part] = hPhone() ? [100, 2, 56] : [240, 4, 150],
    text = t.om
      ? t.om.length > most || t.om.split("\n").length > rows
        ? `<details class="said"><summary>${esc(hCut(t.om, part))}</summary><p>${esc(t.om)}</p>${t.scurtat ? '<p class="small">Restul textului e lângă analiză, la „Vezi tot”.</p>' : ""}</details>`
        : `<p>${esc(t.om)}</p>`
      : "";
  const who = `Tu${hWhen(t.la) ? `, ${esc(hWhen(t.la))}` : ""}`,
    /* la o întrebare, ce am înțeles încape pe rândul cu ora: răspunsul începe mai sus */
    head = hAsk1(t)
      ? `<div class="got">${`<span>${who} · am înțeles: <b>${hTreabaOf(t)?.nume || (t.idei ? hIdeiNume(t.idei) : t.scris ? "un text de scris" : "întrebare")}</b></span>`}${hNotBtn(t)}</div>`
      : `<span class="small">${who}</span>`;
  return `<div class="you">${head}${text}${t.video ? `<p class="small">Videoul „${esc(t.video)}”</p>` : ""}${hPicsHtml(t)}</div>`;
}
const hKindChips = (t) =>
  `<div class="chips kinds" role="group" aria-label="Ce e, de fapt?">${hKinds()
    .filter((x) => x[0] !== t.fel)
    .map(([k, l]) => hBtn(`data-h-fel="${t.n}:${esc(k)}"`, esc(hUp(l))))
    .join("")}</div>`;
const hAsk1 = (t) => t.fel === "intrebare" && !t.alege && !t.vorba;
const hNotBtn = (t) =>
  hBtn(`data-h-not="${t.n}" aria-expanded="${H.asks.has(t.n)}"`, "Nu e asta", "lnk");
function hGot(t) {
  if (!hHas(t.fel) || t.alege || t.vorba) return "";
  const said = hAsk1(t)
    ? ""
    : `<div class="got"><span>Am înțeles: <b>${esc(hSaidKind(t.fel))}</b>${t.nume && hFmt(t.fel) ? `, „${esc(t.nume)}”` : ""}</span>${hBlocked() && hFmt(t.fel) ? "" : hNotBtn(t)}</div>`;
  return `${said}${H.asks.has(t.n) ? hKindChips(t) : ""}`;
}
/* un AI de pe calculator citește minute întregi înainte de primul cuvânt; fără rândul ăsta, pagina pare blocată */
const H_INCET =
  "AI-ul de pe calculator întâi citește, apoi scrie. Fără o placă video bună, primul cuvânt vine abia după câteva minute. Lasă pagina deschisă.";
const hStopWord = (L) => (L.wait ? "Renunță" : "Oprește");
const hDonePct = (L) => (L.total ? Math.round((L.done / L.total) * 100) : 0);
function hProgressHtml(t) {
  const L = H.live.get(t.n),
    k = hDonePct(L);
  return `<div class="work"><span class="spin" aria-hidden="true"></span><span class="txt">${esc(L.txt)}</span>${L.stopped ? "" : hBtn(`data-h-stop="${t.n}"`, hStopWord(L), "lnk")}</div>${L.total ? `<div class="bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${k}" aria-label="Cât s-a făcut"><i style="width:${Math.max(3, k)}%"></i></div><p class="small">${L.note || "Durează câteva minute. Lasă pagina deschisă; între timp poți întreba orice."}</p>` : aiMic() && !L.stopped ? `<p class="small">${H_INCET}</p>` : ""}`;
}
/* o analiză neterminată se continuă cu butonul care există deja la „Pas cu pas” */
function hHalted(t, doc) {
  const saved = (Array.isArray(S[hCol(doc)]) ? S[hCol(doc)] : []).some((d) => d.slug === doc.slug);
  if (!saved || !S.sample || !S.db || !S.canEdit || S.unsaved === doc) return "";
  return `<div class="halt"><b>${hA(doc).partial ? "Analiza s-a oprit la jumătate." : "Analiza nu e întreagă."}</b>${hA(doc).partial && !S.running ? '<span class="small">Dacă lucrează încă pe alt ecran, așteaptă să termine acolo.</span>' : ""}${hBtn(`data-rerun="failed" data-slug="${esc(doc.slug)}" aria-label="Continuă analiza"${S.running ? " disabled" : ""}`, "Continuă", "acc")}</div>`;
}
/* Al doilea filtru pornește doar la o apăsare, iar rezultatul lui vine ca mesaj nou: niciunul nu se pierde. */
function hAlsoHtml(t) {
  const say = H_ALSO[t.si];
  if (!say) return "";
  /* perechea poate fi și în discuția care o continuă pe asta */
  const other = [...hPrev(t), ...hShown(), ...(hNextOf(hTalkOf(t).id)?.mesaje || [])].findLast(
    (m) =>
      m !== t &&
      m.fel === t.si &&
      (m.pereche === t.n || t.pereche === m.n || m.om.slice(0, 120) === t.om.slice(0, 120)),
  );
  if (other) {
    /* cine vede doar fișa asta află și ce spune cealaltă */
    const c = other.doc && hCardOf(other.doc);
    return c
      ? `<p class="small">${say[2]} <span class="w ${c.stare}">${H_WORD[c.stare]}</span></p>`
      : "";
  }
  /* videoul stă doar în pagină: după reîncărcare nu mai e la ce să mă uit */
  const can = t.si !== "clip" || H.files.get(t.n)?.video;
  return `<div class="also"><p>${say[0]}</p>${can && S.sample && !hBlocked() ? hBtn(`data-h-also="${t.n}"`, say[1]) : ""}</div>`;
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
  /* verdictul vine primul; doar legea reclamelor neverificată stă înaintea lui, ca „nimic de reparat” să nu păcălească */
  const also = hAlsoHtml(t),
    first = t.si === "reclama-video",
    more = c.half ? hHalted(t, d) : "";
  return `${more}${t.nota ? `<p class="warn">${esc(t.nota)}</p>` : ""}${first ? also : ""}${hCardHtml(own ? { ...c, intrebari: [own, ...c.intrebari].slice(0, 3) } : c, { chips: !!S.sample, poze: hPicsOf(t), continua: !!more })}${first ? "" : also}`;
}
/* un mesaj oprit la mijloc are totuși ceva de arătat: un răspuns început sau o analiză salvată pe jumătate */
const hKeptWork = (t) =>
  t.spus || t.scris || (t.doc && (hDocOf(t.doc) || !S.loaded[t.doc.split("/")[0]]));
/* numerele la care răspunde un om; pe telefon se apasă pe ele */
function hHelpHtml(t) {
  const lines = helpNow
    .split("\n\n")
    .map((p) => `<p>${hCall(esc(p))}</p>`)
    .join("");
  return `<div class="help">${lines}</div>${t.fel ? "" : `<p class="small">Era un text de verificat? ${hBtn(`data-h-not="${t.n}" aria-expanded="${H.asks.has(t.n)}"`, "Alege ce e", "lnk")}</p>${H.asks.has(t.n) ? hKindChips(t) : ""}`}`;
}
/* Ce era înainte rămâne la vedere. Cât merge o încercare nouă, fără butoanele care ar porni altceva; după aceea, un text sau un
   răspuns care nu mai e nicăieri altundeva se vede întreg și se poate copia. */
function hWasHtml(t, live = true) {
  const w = t.inainte,
    c = w?.doc && hCardOf(w.doc);
  if (!live && w?.scris) return `<div class="ans">${hWroteHtml(w, false)}</div>`;
  if (!live && w?.spus && !w.motor) return hSpusHtml(w);
  return c
    ? hCardHtml({ ...c, intreb: null }, { chips: false, poze: hPicsOf(t) })
    : w?.scris
      ? [w.scris.main, ...w.scris.more].map((x, k) => hCopyBox(w, x.t, k, { live: true })).join("")
      : w?.motor
        ? hEngineHtml(w.spus)
        : w?.spus
          ? hAnswerHtml(w, w.spus, hUsed(w.spus, w.legi || []), true)
          : "";
}
/* ce se vede cât se lucrează: ce se scrie acum, varianta nouă de îndată ce e gata, altfel ce era */
const hNowHtml = (t, L) =>
  L.text
    ? hAnswerHtml(t, L.text, L.ids || [], true)
    : (H.run === t && (!t.inainte || fEarly()) && fWait(t)) ||
      hWasHtml(t).replace(/^(?=.)/s, '<p class="small">Până termin, ai aici ce era.</p>');
/* un text cerut de două ori și lăsat de două ori: cel mai vechi stă în cutia celui de după el */
const hWasBox = (t) =>
  t?.inainte
    ? `<details class="card more1" data-h-was${t.doc && hCardOf(t.doc)?.noua ? "" : " open"}><summary>Ce aveai înainte</summary>${hWasHtml(t, false)}${hWasBox(t.inainte)}</details>`
    : "";
const hBody2 = (t) =>
  (t.ramas && !H.live.has(t.n)
    ? `<p${t.ramas === H_LEFT ? ' class="small"' : ""}>${esc(t.ramas)}</p>`
    : "") +
  hBodyIn(t) +
  (H.live.has(t.n) ? "" : hWasBox(t));
/* Semne care pot fi și o vorbă de magazin: nu opresc nimic, dar deasupra răspunsului întreg stă un rând cu numerele. Nu intră în
   text, în fișă sau în ce se copiază. Dacă răspunsul le are deja, nu se mai spun o dată. */
const H_DOUBTS = new WeakMap();
function hDoubt(t) {
  if (H_DOUBTS.get(t)?.om !== t.om)
    H_DOUBTS.set(t, { om: t.om, yes: maybeDanger(foldA(t.om || "")) });
  return H_DOUBTS.get(t).yes && !hHelps(t.spus || "") ? hLineHtml() : "";
}
const hLineHtml = () => `<p class="small help1">${hCall(esc(helpLine))}</p>`;
const hBodyIn = (t) =>
  t.ajutor
    ? `${hHelpHtml(t)}${t.fel || H.live.has(t.n) ? hBody3(t) : ""}`
    : `${hDoubt(t)}${hBody3(t)}`;
function hBody3(t) {
  const L = H.live.get(t.n);
  if (L) {
    const now = `<div class="ans" aria-busy="true">${hNowHtml(t, L)}</div>`,
      work = hProgressHtml(t);
    /* ce era poate fi lung: cât s-a făcut stă deasupra lui */
    return t.inainte ? work + now : now + work;
  }
  if (t.vorba) return `<p>${esc(t.spus)}</p>`;
  if (t.stare === "cere")
    return `<p>${esc(t.spus)}</p>${t.alege ? hKindChips(t) : ""}${t.scurt ? `<div class="row">${hBtn(`data-h-tot="${t.n}"`, "E tot, lucrează cu atât", "ghost")}</div>` : ""}${t.tacut ? `<div class="row">${hBtn(`data-h-tacut="${t.n}"`, "Nu se vorbește în el", "ghost")}</div>` : ""}${t.vq ? `<div class="row">${hBtn(`data-h-vq="${t.n}"`, "Citește clipul cu vidIQ (10 credite)")}</div><p class="small">Creditele sunt din contul tău vidIQ. Se uită la clip și scrie ce se spune.</p>` : ""}`;
  if (t.stare === "gresit" || (t.stare === "oprit" && !hKeptWork(t)))
    return `<p class="warn">${esc(t.nota || "Nu s-a terminat: pagina s-a închis între timp sau lucrează încă pe alt ecran.")}</p>${t.refuzat ? "" : `<div class="row">${hBtn(`data-h-again="${t.n}"`, "Încearcă din nou")}</div>`}${t.local ? hLocal(t, true) : ""}`;
  if (t.minte) return `${hKeepHtml(t)}${t.nota ? `<p class="warn">${esc(t.nota)}</p>` : ""}`;
  if (t.doc) return hMaterial(t);
  if (t.treaba)
    return `${t.nota ? `<p class="warn">${esc(t.nota)}</p>` : ""}<div class="ans">${hTreabaOf(t).arata(t.treaba.out, t.treaba.want, t)}</div>`;
  if (t.idei) return `<div class="ans">${hIdeiHtml(t)}</div>`;
  if (t.scris) return `<div class="ans">${hWroteHtml(t)}</div>`;
  if (t.local) return hLocal(t, false);
  if (t.motor)
    return `<p class="warn">${esc(t.nota)}</p>${S.sample ? `<div class="row">${hBtn(`data-h-again="${t.n}"`, "Încearcă din nou", "ghost")}</div>` : ""}<div class="ans">${hEngineHtml(t.spus)}</div>${hLawList(Array.isArray(t.legi) ? t.legi : [], "Legile din răspuns; apasă ca să vezi dovada:", false)}`;
  return hSpusHtml(
    t,
    t.rupt
      ? `<div class="row">${hBtn(`data-h-again="${t.n}"`, "Încearcă din nou", "ghost")}</div>`
      : "",
  );
}
/* răspunsul din chat, cu legile pe care se sprijină; more = ce mai stă sub el */
function hSpusHtml(t, more = "") {
  const legi = Array.isArray(t.legi) ? t.legi : [],
    ids = hUsed(t.spus, legi),
    /* un răspuns oprit la jumătate, un text cerut de om sau un ajutor dat cuiva la greu nu sunt păreri de crezut sau nu */
    bare =
      !ids.length &&
      !(t.rupt || t.nescris || t.despre || /\[\[\[/.test(t.spus) || hHelps(t.spus) || hHurt(t));
  return `<div class="ans">${hAnswerHtml(t, t.spus, ids, false)}</div>${t.nota ? `<p class="warn">${esc(t.nota)}</p>` : ""}${more}${ids.length ? hLawList(ids, "Pe ce se sprijină; apasă ca să vezi dovada:") : bare ? '<p class="small">Nicio lege din Nous nu stă în spatele răspunsului ăsta. Ia-l ca pe o părere.</p>' : ""}`;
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
  hKeepFocus(() => hInner(e, html));
}
/* Ce a deschis omul rămâne deschis și când s-a schimbat ceva în jur: o bifă pusă la săptămâna a doua nu i-o închide sub deget.
   Un rând se recunoaște după titlul lui, fără cifre: „Au trecut (3)” devine „Au trecut (4)”. */
const hFolds = (e) => {
  const seen = new Map();
  return [...e.querySelectorAll("details")].map((d) => {
    const name = (d.querySelector("summary")?.textContent || "").replace(/\d+/g, ""),
      k = seen.get(name) || 0;
    seen.set(name, k + 1);
    return [`${name}|${k}`, d];
  });
};
function hInner(e, html) {
  const open = new Set(hFolds(e).flatMap(([k, d]) => (d.open ? [k] : [])));
  e.innerHTML = html;
  if (open.size) for (const [k, d] of hFolds(e)) if (open.has(k)) d.open = true;
}
/* Cine merge cu tastatura rămâne pe butonul lui și după ce acesta e desenat din nou: același buton, în același mesaj sau pe
   același rând din listă. Dacă nu mai e, focusul trece la ce i-a luat locul: fișa, mesajul sau lista, nu la capul paginii. */
const H_BOXES = "#hTalk > [id], #hBar, #hPassed, #histPassed, #lnOut";
function hKeepFocus(draw) {
  const a = document.activeElement,
    id = a?.closest?.(H_BOXES)?.id,
    row = a?.closest?.("[data-h-pass]")?.dataset.hPass,
    /* câmpul și butonul „Pune în text” n-au nume: le știe întrebarea lor */
    form = a?.closest?.("form[data-f-pune]"),
    names = id ? [...a.attributes].filter((x) => x.name.startsWith("data-")) : [],
    /* cine tocmai scrie într-o căsuță își păstrează vorbele și locul: altfel litera următoare ar cădea la început */
    scris = id && a.matches("input, textarea") && !/^(?:checkbox|radio|file|button)$/.test(a.type),
    carnet = scris && a.name && a.closest("form[data-car-f]")?.dataset.carF,
    [v, de, la] = scris ? [a.value, a.selectionStart, a.selectionEnd] : [],
    pick = (x) => `[${x.name}="${CSS.escape(x.value)}"]`,
    /* ce a scris omul la o întrebare și încă n-a intrat în text */
    typed = [...document.querySelectorAll("form[data-f-pune]")].filter((f) => f.elements.v.value);
  draw();
  for (const f of typed) {
    const { fPune, k } = f.dataset;
    if (!f.isConnected)
      for (const x of document.querySelectorAll(
        `form[data-f-pune="${CSS.escape(fPune)}"][data-k="${CSS.escape(k)}"]`,
      ))
        x.elements.v.value ||= f.elements.v.value;
  }
  if (!id || a.isConnected) return;
  const box = document.getElementById(id),
    at = (row && box?.querySelector(`[data-h-pass="${CSS.escape(row)}"]`)) || box;
  if (!at) return;
  const same =
      (names.length && at.querySelector(names.map(pick).join(""))) ||
      (names.length && at.querySelector(pick(names[0]))) ||
      (form && at.querySelector("form[data-f-pune] input")) ||
      (carnet &&
        at.querySelector(
          `form[data-car-f="${CSS.escape(carnet)}"] [name="${CSS.escape(a.name)}"]`,
        )),
    list = !row && !at.matches("#hTalk > *"),
    to =
      same ||
      (list && [...at.querySelectorAll("button, summary")].at(-1)) ||
      at.querySelector(".fisa") ||
      at;
  if (!to.matches("a, button, input, textarea, select, summary")) to.tabIndex = -1;
  to.focus({ preventScroll: true });
  if (!scris || to !== same || to.type !== a.type) return;
  /* celelalte căsuțe își țin singure minte vorbele; una golită dinadins rămâne goală */
  if (a.dataset.hGol != null || (carnet && !to.value)) to.value = v;
  if (de != null && to.value === v) to.setSelectionRange(de, la);
}
const H_PARTS = '<div class="head"></div><div class="body"></div>';
/* Un mesaj: cel mai nou și cele la care se lucrează stau întregi; restul, pe un rând care se deschide. */
function hDrawTurn(t) {
  if (!hShown().includes(t)) return null;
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
  fCrops(e);
  return e;
}
/* cât se lucrează se schimbă doar scrisul: butonul de oprit rămâne același */
/* textul nou e gata, iar restul mai merge: omul îl poate lua de acum */
function fEarly(ref = "") {
  const doc = S.running && isObj(S.liveDoc) ? hTidy(S.liveDoc) : null;
  if (!doc || (ref && `${hCol(doc)}/${doc.slug}` !== ref)) return null;
  const A = hA(doc),
    film = isFilm(doc),
    /* textul e gata și când i-a mai lipsit doar explicația sau a doua citire */
    ready = film
      ? A.state?.open?.s === "ok" || (!!A.open?.main && !A.open.todo)
      : isAd(doc)
        ? /^(?:ok|err)$/.test(A.state?.rewrite?.s) && !!A.rewrite && !A.rewrite.due
        : hObjs(A.rewrite?.items).length > 0 && !A.rewrite.due && !A.rewrite.next,
    c = ready ? hCard(doc) : null;
  if (!c?.noua) return null;
  /* la film, mijlocul se mai îmbunătățește: filmul întreg se copiază abia la sfârșit */
  return film ? { ...c, noua: { ...c.noua, tot: "" } } : c;
}
/* cât se scrie varianta nouă, omul vede deja ce face creierul cu cea de acum; întrebarea și „Vezi tot” vin la urmă */
function fWait(t) {
  const c = fEarly(),
    doc = S.running && S.liveDoc ? hTidy(S.liveDoc) : null,
    B = doc && fBrain(doc);
  if (c)
    return `<p class="small">${c.noua.film ? "Începutul și sfârșitul sunt gata, le poți lua de acum." : "Varianta nouă e gata, o poți lua de acum."} Mai verific restul.</p>${hCardHtml({ ...c, intreb: null, tot: null }, { chips: false, poze: hPicsOf(t) })}`;
  return B
    ? `<p class="small">Scriu varianta nouă. Până atunci, uite ce face creierul cu cea de acum.</p>${fBrainHtml({ creier: B }, hPicsOf(t))}`
    : "";
}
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
  const ans = body.querySelector(".ans"),
    now = hNowHtml(t, L);
  if (L.text || ans.fNow !== now) hKeepFocus(() => hInner(ans, now));
  ans.fNow = now;
  work.querySelector(".txt").textContent = L.txt;
  if (bar) {
    bar.setAttribute("aria-valuenow", hDonePct(L));
    bar.firstElementChild.style.width = `${Math.max(3, hDonePct(L))}%`;
  }
}
function hDraw() {
  hShown().forEach(hWakeOne);
  const box = $("#hTalk"),
    L = hShown().reverse(),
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
  carAcasa();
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
      ? t.local || t.motor
        ? `${hUp(hCount(laws, "o lege se potrivește", "legi se potrivesc"))}, din ${n}.`
        : `Răspunsul se sprijină pe ${hCount(laws, "o lege", "legi")} din ${n}.`
      : "",
  );
}
/* de unde pleacă o discuție nouă și unde sunt cele vechi */
function hTalkBar() {
  const box = $("#hBar");
  if (!box) return;
  const old = H.talks.filter((x) => x.id !== H.talk?.id),
    busy = H.live.size ? " disabled" : "",
    go = (say, id, label) =>
      id
        ? `<p class="small">${say}</p>${hBtn(`data-h-talk="${esc(id)}"${busy}`, label, "lnk")}`
        : "",
    /* lista deschisă de om nu se strânge când se schimbă ceva prin pagină */
    open = box.querySelector(".talks")?.open ? " open" : "";
  hPut(
    box,
    `${H.saveErr ? `<p class="warn">Discuția nu se salvează acum: ${esc(H.saveErr)}. Rămâne doar pe ecran.</p>` : ""}${H.talk?.mesaje.length ? `<div class="row">${hBtn(`data-h-new${busy}`, "Începe o discuție nouă", "lnk")}${busy ? '<span class="small">După ce termin ce e în lucru.</span>' : ""}</div>` : ""}${go("Discuția s-a lungit, așa că merge mai departe aici. Ce era înainte e păstrat.", H.talk?.dinainte, "Vezi începutul")}${go("Discuția asta s-a umplut și merge mai departe în alta.", hNextOf(H.talk?.id)?.id, "Vezi continuarea")}${old.length ? `<details class="talks"${open}><summary>Discuții mai vechi (${H.deep ? "peste " : ""}${old.length})</summary>${old.map((x) => hBtn(`data-h-talk="${esc(x.id)}"${busy}`, `<span class="nm">${esc(x.titlu || "Fără titlu")}</span><span class="small">${esc(hWhen(x.data))}</span>`, "pick1")).join("")}${H.deep ? hBtn("data-h-older", H.wait ? "Se încarcă…" : "Arată încă…", "ghost") : ""}</details>` : ""}`,
  );
}
