/* ---------- filmul lung: rezultatul, pe prima pagină ---------- */
const whenF = (doc, p) => (p ? `la ${mmss(fx(doc).clock.at(p))}, propoziția ${p}` : "");
const sentF = (doc, p, k = 170) => {
  const s = fx(doc).sents[p - 1];
  return s ? `„${esc(cut(s, k))}”` : "";
};
const pendF = (doc, k, live) => pend(isObj(doc.analysis) ? doc.analysis : {}, k, live);
const dot = (t) => {
  t = esc(String(t || "").trim());
  /* un citat încheiat cu punct nu mai cere unul după ghilimele */
  return !t || /[.!?…:](?:”|&quot;)?$/.test(t) ? t : t + ".";
};
const evCls = (t) =>
  /contrazis|nu se leag|mort|contestat/i.test(t)
    ? "bad"
    : /\bsemn\b|efect mic|cercet|asemănător|practic|orientativ|neverificat/i.test(t)
      ? "semn"
      : /platform|youtube|studiu|ține/i.test(t)
        ? "ok"
        : "";
const naOf = (A) => (Array.isArray(A.rules) ? A.rules : []).filter((r) => isObj(r) && r.na).length;
const naTxt = (n, w = "filmul") =>
  n
    ? `${n === 1 ? "O regulă nu se aplică" : `${n} ${de(n)}reguli nu se aplică`} la ${w} ăsta și nu intră la socoteală.`
    : "";
function secScoreF(doc, live) {
  const A = isObj(doc.analysis) ? doc.analysis : {};
  if (!fnum(A.rulesTotal)) return pendF(doc, "rules", live);
  const F = fx(doc),
    P = isObj(A.panel) ? A.panel : null,
    K = isObj(A.facts) && Array.isArray(A.facts.items) ? A.facts.items : null;
  const miss = [
    ["map", "harta"],
    ["judge", "regulile citite de Claude"],
  ]
    .filter(([k]) => A.state?.[k]?.s !== "ok")
    .map((x) => x[1]);
  const bad = K ? factBad(A).length : 0,
    seen = K ? K.filter((x) => isObj(x) && x.v).length : 0;
  const na = naOf(A);
  return `<div class="meters"><div class="meter"><div class="lab">Reguli pentru filme lungi</div><div class="big">${esc(A.rulesPass)} din ${esc(A.rulesTotal)}</div><div class="bar"><i style="width:${Math.round((A.rulesPass / A.rulesTotal) * 100)}%"></i></div><div class="small">Cele mai multe sunt practică, nu dovadă, și nu spun câte vizualizări iei. ${naTxt(na)}${!live && miss.length ? ` Scorul e parțial: lipsesc ${esc(miss.join(" și "))}.` : ""}</div></div>
 ${isObj(A.psych) && Array.isArray(A.psych.items) ? `<div class="meter"><div class="lab">Psihologie (atlasul Nous)</div><div class="big">${A.psych.items.filter((x) => isObj(x) && x.v === "da").length}</div><div class="small">legi lucrează; alte ${A.psych.items.filter((x) => isObj(x) && x.v === "nu").length} s-ar potrivi, dar lipsesc. Din ${esc(A.psych.items.length)} trecute prin film.</div></div>` : ""}
 ${K ? `<div class="meter"><div class="lab">Fapte de verificat</div><div class="big">${K.length}</div><div class="small">${factsCut(A) ? "<b>lista e incompletă</b>; " : ""}${bad ? `${bad === 1 ? "unul nu se potrivește" : `${bad} nu se potrivesc`} cu ce s-a găsit pe internet` : seen ? `${seen === 1 ? "unul a fost căutat" : `${seen} au fost căutate`} pe internet; ${K.some((x) => isObj(x) && urlKey(x.url)) ? "linkurile sunt mai jos" : "n-a venit niciun link sigur, deci le verifici tu"}` : "le verifici înainte să filmezi; lista e mai jos"}</div></div>` : ""}
 ${P ? `<div class="meter"><div class="lab">Spectatori simulați <span class="tag sim">nu sunt oameni reali</span></div><div class="big">${esc(P.click)} din ${esc(P.n)}</div><div class="small">ar apăsa pe film. ${P.click ? `Dintre ei, ${pct(fnum(P.r30))} mai sunt la 0:30 și ${pct(fnum(P.end))} ajung la capăt.` : ""} Pe filme lungi n-au fost încercați niciodată: nu te baza pe ei.</div></div>` : ""}</div>`;
}
/* ce n-a venit întreg se spune chiar unde se citește, nu doar la pași */
const halfNote = (doc, live, t) =>
  `<p class="honest small"><b>${t}</b>${!live && canRetry(doc) ? ` Se reia din butonul „${AGAIN(doc)}”, de sus.` : ""}</p>`;
/* schimbările din textul nou care ating propoziția p */
const editsAt = (doc, p) =>
  editsOf(doc).filter((e) => (e.op === "adauga" ? e.a === p : p >= e.a && p <= e.b));
/* sfatul e făcut în textul nou doar dacă se vede acolo; tăiat sau schimbat pentru altceva nu ajunge. all = tot textul nou */
function adviceDoneF(doc, a, all) {
  if (!a.sentence || !isObj(doc.analysis?.rewrite)) return "";
  /* o propoziție și ce s-a pus în locul ei; null dacă a rămas neatinsă */
  const at = (p) => {
      const E = editsAt(doc, p);
      return {
        t: fx(doc).sents[p - 1],
        near: checkScript(E.map((e) => e.t || "").join("\n")).sents,
        same: !E.length,
      };
    },
    x = at(a.sentence);
  return x.same ? "" : adviceDone(a, x.t, x.near, all, at);
}
/* propoziția din sfat nu mai e la fel în textul nou sau a rămas cum era */
const doneTag = (doc, a) => {
  if (!a.sentence || !isObj(doc.analysis?.rewrite)) return "";
  const p = a.sentence,
    here = (e) => (e.op === "adauga" ? e.a === p : p >= e.a && p <= e.b);
  if (editsAt(doc, p).length)
    return '<span class="tag">propoziția nu mai e la fel în textul nou, dar uită-te și la asta</span>';
  if (!a.rewrite) return "";
  /* o reparație care schimbă un fapt nu intră singură în text: hotărăște cel care știe faptul */
  const no = doc.analysis.rewrite.refused,
    fact = (Array.isArray(no) ? no : []).some(
      (e) => isObj(e) && e.a && here(e) && String(e.r).startsWith("schimba faptele"),
    );
  return `<span class="tag">nu e în textul nou${fact ? ": ar schimba un fapt, hotărăști tu" : ""}</span>`;
};
/* ce spune o sursă, cu linkul ei; fără link nu te poți lua după ea, iar „bare” spune ce e de făcut */
const srcHtml = (L, bare = "pune înapoi varianta ta sau caut-o tu") =>
  L.map((x) =>
    !x.ss && !x.src && !urlKey(x.url)
      ? `<b>Sursa nu mai e printre fapte: ${bare}.</b>`
      : `Sursa: ${x.ss ? `„${esc(x.ss)}” ` : ""}${urlKey(x.url) ? `<a href="${esc(x.url)}" target="_blank" rel="noopener">${esc(x.src || "deschide linkul")}</a>` : `<b>${esc(x.src || "fără nume")}, fără link sigur: ${bare}.</b>`}`,
  ).join(" ");
/* un sfat despre o propoziție la care o sursă spune altceva o arată chiar aici: și de aici se poate copia o cifră */
const adviceSrc = (doc, a) => {
  const L = factsOf(doc.analysis).filter(
    (x) => x.p === a.sentence && ["contrazis", "difera"].includes(x.v),
  );
  return L.length ? `<div class="small">${srcHtml(L, "nu te lua după ea")}</div>` : "";
};
const adviceF = (doc) => (a) =>
  `<div class="adv"><div class="row"><b>${esc(a.rank)}. ${esc(a.what)}</b><span class="tag ${evCls(a.evidence)}">${esc(a.evidence)}</span>${doneTag(doc, a)}</div>${a.sentence ? `<div class="small">${esc(whenF(doc, a.sentence))}, „${esc(cut(chName(doc, partOf(fx(doc), a.sentence)), 60))}”</div>` : ""}${a.original ? `<div class="o">${esc(a.original)}</div>` : ""}${a.rewrite ? `<div class="r">${esc(a.rewrite)}</div>` : ""}<div class="small">${esc(a.why)}</div>${adviceSrc(doc, a)}</div>`;
function secAdviceF(doc, live) {
  const A = doc.analysis,
    L = Array.isArray(A?.advice) ? A.advice.filter(isObj) : null;
  if (!L) return pendF(doc, "advice", live);
  const f = adviceF(doc),
    all = isObj(A.rewrite) ? checkScript(filmPlain(doc)).sents : [],
    rows = L.map((a) => ({
      a,
      was: fx(doc).sents[a.sentence - 1] || "",
      how: adviceDoneF(doc, a, all),
    })),
    left = rows
      .filter((x) => !x.how)
      .map((x, i, l) => (l.length < L.length ? { ...x.a, rank: i + 1 } : x.a));
  /* faptele venite după sfaturi nu sunt în ele, deși o greșeală de fapt trece înaintea tuturor */
  const late = A.adviceAt && A.facts?.at > A.adviceAt ? factBad(A) : [];
  return (
    (A.adviceCut ? halfNote(doc, live, `Lista e incompletă: ${CUT_F}.`) : "") +
    (late.length
      ? `<p class="honest small"><b>Întâi faptele:</b> sfaturile s-au făcut înainte ca lista de fapte să fie gata. O sursă spune altceva ${late.map((x) => `la ${mmss(fx(doc).clock.at(x.p))}`).join(", ")}; vezi „Faptele de verificat”.</p>`
      : "") +
    left.slice(0, 3).map(f).join("") +
    (left.length > 3
      ? `<details><summary>Încă ${left.length - 3}</summary>${left.slice(3).map(f).join("")}</details>`
      : "") +
    adviceDoneHtml(
      rows.filter((x) => x.how),
      "textul nou",
    )
  );
}
function secMapF(doc, live) {
  const M = isObj(doc.analysis?.map) ? doc.analysis.map : null;
  if (!M || !Array.isArray(M.ch)) return pendF(doc, "map", live);
  const F = fx(doc),
    C = F.clock;
  const ps = (p) => Math.round(C.pos(p) * 1000) / 10;
  const bads = new Map();
  const add = (p, t) => {
    const i = partOf(F, p);
    if (i >= 0) bads.set(i, (bads.get(i) || []).concat([t]));
  };
  for (const c of M.cuts || []) add(c.a, `de tăiat ${mmss(C.at(c.a))}–${mmss(C.end(c.b))}: ${c.w}`);
  for (const f of (M.fire || []).filter((f) => !f.pay)) add(f.p, `pus și uitat: ${f.t}`);
  for (const r of (doc.analysis.rules || []).filter((r) => !r.ok && r.id === "y4"))
    for (const p of (r.at || []).slice(0, 6)) add(p, `propoziție grea la ${mmss(C.at(p))}`);
  for (const x of factBad(doc.analysis)) add(x.p, `fapt de reparat la ${mmss(C.at(x.p))}`);
  const chap = (i) => {
    const p = F.parts[i],
      c = M.ch[i],
      b = bads.get(i) || [];
    return `<div class="adv"><div class="row"><b>${i + 1}. ${esc(chName(doc, i))}</b><span class="small">${mmss(C.at(p.from))}–${mmss(C.end(p.to))}</span>${c && c.kind === "nimic" && i < F.parts.length - 1 ? '<span class="tag semn">se închide</span>' : c && c.kind === "raspuns" ? '<span class="tag ok">dă răspunsul</span>' : ""}</div>${c ? `${c.about ? `<div>${esc(c.about)}</div>` : ""}<div class="small">${c.open ? `<b>Rămâne:</b> ${dot(c.open)} ` : ""}${c.om || c.ob ? `<b>Se ține minte:</b> ${dot([c.om, c.ob].filter(Boolean).join("; "))}` : "Fără un om sau un lucru anume."}</div>` : '<div class="small">Claude n-a spus nimic despre capitolul ăsta.</div>'}${b.map((t) => `<div class="small" style="color:var(--warn)">${esc(t)}</div>`).join("")}</div>`;
  };
  const mark = (p, l) =>
    p
      ? `<span style="left:${ps(p)}%;transform:translateX(-${ps(p)}%)">${l} ${mmss(C.at(p))}</span>`
      : "";
  const no = (k) => M.miss?.includes(k),
    tops = M.peaks || [],
    flat = flatOf(M, F);
  return `${M.miss?.length ? halfNote(doc, live, `Harta e incompletă: ${CUT_F}. Lipsesc sau nu sunt complete: ${M.miss.map((k) => MAP_MISS[k]).join(", ")}.`) : ""}<div class="tl" aria-hidden="true">${F.parts
    .map((p, i) => {
      const c = M.ch[i],
        k = i === F.parts.length - 1 ? "end" : !c ? "" : c.kind === "nimic" ? "shut" : "open";
      return `<i class="${k}" style="flex:${Math.max(1, Math.round(C.end(p.to) - C.at(p.from)))} 1 0">${i + 1}</i>`;
    })
    .join("")}</div>
 <div class="tlm">${mark(M.q?.p, "întrebarea")}</div><div class="tlm">${mark(M.a?.p, "răspunsul")}</div>${tops.length ? `<div class="tlm" aria-hidden="true">${tops.map((x) => `<span style="left:${ps(x.p)}%;transform:translateX(-${ps(x.p)}%)">▲</span>`).join("")}</div>` : ""}
 <p class="small">Fiecare bucată e un capitol, cât ține de lung. Portocaliu: se închide fără nimic deschis, deci e un loc bun de plecat.${tops.length ? " ▲ arată clipele foarte tari." : ""} Minutele sunt ${C.real ? "întinse pe durata adevărată a filmului" : `socotite la ${FILM_WPM} de cuvinte pe minut`}.</p>
 <p><b>Întrebarea care ține filmul:</b> ${M.q?.p ? `${esc(M.q.t || F.sents[M.q.p - 1])} <span class="small">(${esc(whenF(doc, M.q.p))})</span>` : no("intrebare") ? "n-a apucat să vină." : "nu are una. Un film lung fără o întrebare mare e o listă de capitole."}</p>
 ${M.q?.p ? `<p><b>Răspunsul întreg:</b> ${M.a?.p ? `${esc(M.a.t || F.sents[M.a.p - 1])} <span class="small">(${esc(whenF(doc, M.a.p))}, la ${Math.round(C.pos(M.a.p) * 100)}% din film)</span>` : no("raspuns") ? "n-a apucat să vină." : "nu vine."}</p>` : ""}
 ${M.miza?.p ? `<p><b>Ce-l privește pe cel care se uită:</b> ${esc(M.miza.t || "")} <span class="small">(${esc(whenF(doc, M.miza.p))})</span></p>` : ""}
 ${
   tops.length
     ? `<p><b>Clipele foarte tari:</b> ${tops.map((x) => `${esc(x.t)} <span class="small">(${mmss(C.at(x.p))})</span>`).join("; ")}.</p>`
     : Array.isArray(M.peaks)
       ? "<p><b>Clipele foarte tari:</b> n-am găsit niciuna. Caută în film o răsturnare, o descoperire sau o încercare care nu iese și las-o să se vadă.</p>"
       : ""
 }${flat ? `<p class="small">Cea mai lungă bucată fără una: ${mmss(flat.a)}–${mmss(flat.b)}.${flat.long ? " E mult: adu acolo o clipă tare care e deja în film, nu răspunsul, sau scurtează drumul până la ea. Un creator uriaș pune una pe la un sfert din film și alta înainte de jumătate; e practica lui, nu un studiu." : ""}</p>` : ""}
 ${(() => {
   const L = F.parts
     .map((p, i) => i)
     .filter((i) => bads.has(i) || (M.ch[i]?.kind === "nimic" && i < F.parts.length - 1));
   return L.length
     ? `<h4>De reparat în hartă (${L.length} ${L.length === 1 ? "capitol" : "capitole"})</h4>${L.slice(0, 4).map(chap).join("")}${L.length > 4 ? `<details><summary>Încă ${L.length - 4}</summary>${L.slice(4).map(chap).join("")}</details>` : ""}`
     : `<p>${M.miss?.length ? "Nimic de reparat în ce a venit din hartă." : "Niciun capitol cu ceva de reparat în hartă."}</p>`;
 })()}
 <details><summary>Toate capitolele, unul câte unul (${F.parts.length})</summary>${F.parts.map((p, i) => chap(i)).join("")}</details>
 ${(M.fire || []).length ? `<details><summary>Detalii puse și plătite (${M.fire.length})</summary>${M.fire.map((f) => `<div class="adv small"><b>${esc(f.t)}</b>: pus la ${mmss(C.at(f.p))}, ${f.pay ? `plătit la ${mmss(C.at(f.pay))}` : '<span class="tag semn">uitat</span>'}</div>`).join("")}</details>` : ""}`;
}
/* ---------- deschiderea și finalul alese ---------- */
/* legea din spatele unei lovituri, cu cât de sigură e */
const hitLawF = (hit) => {
  const e = hit && hitLaw(hit);
  return e
    ? ` <a href="#lege-${esc(e.id)}">${esc(e.title)}</a> <span class="small">(${esc(hLawWord(e))})</span>`
    : "";
};
/* textul unei bucăți alese: „0-main”, „1-main” sau, la celelalte variante, „0-1” */
const openPieceF = (doc, key) => {
  const [i, k] = String(key).split("-"),
    p = openPartsF(doc.analysis).find((x) => (x.a === 1) === (i === "0"));
  return (k === "main" ? p?.main : p?.alts?.[+k])?.t || "";
};
const openRowF = (doc, key, say = "") =>
  `<div class="row" style="margin:8px 0"><button class="ghost" data-copy-film="piece" data-piece="${key}" data-slug="${esc(doc.slug)}">Copiază</button>${say ? `<span class="small">${say}</span>` : ""}<span class="small" data-copy-msg></span></div>`;
const openTextF = (t) =>
  `<div class="newscript">${String(t)
    .split(/\n\s*\n/)
    .map((x) => `<p style="max-width:none">${esc(x).replace(/\n/g, "<br>")}</p>`)
    .join("")}</div>`;
const OPEN_HOW = {
  clar: "clar",
  puțin: "la mică diferență",
  egal: "deși i s-au părut la fel de bune",
};
/* cine a câștigat, într-un rând; e = finalul. Cine e cel care alege se spune o singură dată, la prima bucată (first) */
function openPickF(p, e, first) {
  const o = isObj(p.omul) ? p.omul : null,
    mine = e ? "finalul tău" : "deschiderea ta",
    from = `${first ? `Un om închipuit de AI, care nu știa care e ${e ? "al tău" : "a ta"}, a ales din` : "Din"} ${esc(o?.n)} ${e ? "finaluri" : "deschideri"}${first ? ". " : ", "}`,
    pick = (t) => from + (first ? hUp(t) : t),
    that = p.back === "castig" ? "Dusă până la capăt," : e ? "Acela" : "Aceea",
    fell = p.fell
      ? ` ${o?.win === "autor" ? (e ? "Cel reparat" : "Cea reparată") : that} schimba un fapt (${esc(String(p.fell).replace(/[.\s]+$/, ""))}), deci ${{ castig: "ai aici textul de dinainte de ultima mână", alta: "ai aici altă variantă, cu faptele la locul lor" }[p.back] || `a rămas ${mine}`}.`
      : "";
  if (!o)
    return p.fell
      ? `Alegerea n-a venit, iar prima variantă schimba un fapt (${esc(p.fell)}): ${p.main.same ? `a rămas ${mine}` : "ai aici următoarea"}.`
      : "Ai aici prima variantă curată: alegerea n-a venit.";
  const how = OPEN_HOW[o.how] || "la mică diferență",
    /* la un film, „l-a oprit” s-ar citi „l-a făcut să plece” */
    stop = o.stop ? ` L-a prins: ${dot(o.stop)}` : "";
  if (o.win === "nou" && (p.main.same || p.back === "alta"))
    return pick(`${e ? "a luat altul" : "a luat alta"}, ${how}.${fell}`);
  if (o.win === "nou")
    return pick(`${e ? "l-a luat pe ăsta" : "a luat-o pe asta"}, ${how}.${stop}${fell}`);
  return pick(
    `a câștigat ${e ? "al tău" : "a ta"}, ${how}. ${e ? "L-am păstrat" : "Am păstrat-o"}${p.main.same ? " cum era" : " și am reparat doar ce l-a pierdut"}.${stop}${fell}`,
  );
}
/* ce se întâmplă în jurul textului nou: ce rămâne din vorbele lui, cum merge scena mai departe, ce nu mai e nicăieri în film */
function openAroundF(doc, p) {
  const F = fx(doc),
    first = p.a === 1,
    link = linkF(F, p),
    said = (L) => L.map((k) => `„${esc(link?.p === k ? link.t : F.sents[k - 1])}”`).join(" "),
    { near, late, at } = sideF(F, p),
    lost = lostF(F, p),
    echo = echoF(F, p),
    twice = againF(F, p),
    [from, to] = [F.sp[p.a - 1][0], F.sp[p.b - 1][1]],
    shots = F.hid.slice(from, to).includes(1);
  return [
    near.length
      ? `<b>${first ? "Imediat după ea" : "Chiar înaintea lui"} ${near.length === 1 ? "rămâne propoziția ta" : "rămân propozițiile tale"}:</b> ${said(near)}`
      : link
        ? `<b>Prima propoziție de după ea devine:</b> ${said([link.p])} Așa știe omul unde a ajuns.`
        : "",
    late.length
      ? `<b>Precizarea ta se aude la ${mmss(F.clock.end(at))}</b>, ca să nu taie scena: ${said(late)}`
      : "",
    echo
      ? `<b>Scena asta revine la ${mmss(F.clock.at(echo.a))}.</b> Ca să nu se audă de două ori, acolo merge mai departe așa: „${esc(echo.t)}”${echo.q ? ` <b>De verificat:</b> ${dot(echo.q)}` : ""}`
      : "",
    twice.length
      ? `<b>Ce se aude aici se mai spune o dată la ${mmss(F.clock.at(twice[0]))}.</b> Acolo scurtează tu, altfel pare că s-a stricat filmul.`
      : "",
    lost.length
      ? `<b>Nu mai spui nicăieri în film:</b> ${said(lost)} Dacă îți trebuie, ${lost.length === 1 ? "pune-o" : "pune-le"} la locul ${lost.length === 1 ? "ei" : "lor"}.`
      : "",
    shots
      ? "Notele tale de imagine de aici au rămas în text. Potrivește-le cu vorbele noi înainte să filmezi."
      : "",
  ]
    .filter(Boolean)
    .map((t) => `<p class="small">${t}</p>`)
    .join("");
}
function openPartHtml(doc, p, live, first) {
  const e = p.a !== 1,
    F = fx(doc),
    C = F.clock,
    m = p.main,
    ch = (Array.isArray(p.changed) ? p.changed : []).filter(Boolean),
    n = p.b - p.a + 1;
  return `<h4>${e ? "Finalul" : "Deschiderea"}</h4>${openTextF(m.t)}${m.idea ? `<p><b>Ideea:</b> ${dot(m.idea)}</p>` : ""}<p>${openPickF(p, e, first)}</p>${
    m.same
      ? ""
      : `${ch.length ? `<p class="small"><b>Față de ${e ? "al tău" : "a ta"}:</b> ${ch.map(dot).join(" ")}</p>` : ""}${m.q ? `<p class="small"><b>De verificat:</b> ${dot(m.q)}</p>` : m.k || live ? "" : '<p class="small"><b>Nu l-a citit încă al doilea Claude, cel care caută fapte schimbate:</b> citește-l tu cu atenție.</p>'}${openRowF(doc, `${e ? 1 : 0}-main`, m.cut ? `În textul îmbunătățit ${n === 1 ? "prima propoziție a ieșit" : `primele ${n} ${de(n)}propoziții au ieșit`} (${mmss(C.at(p.a))}–${mmss(C.end(p.b))}), iar filmul începe de aici.` : `E deja în textul îmbunătățit, în locul ${e ? "ultimelor" : "primelor"} ${n === 1 ? "propoziții" : `${n} ${de(n)}propoziții`} (${mmss(C.at(p.a))}–${mmss(C.end(p.b))}).`)}${openAroundF(doc, p)}`
  }`;
}
/* ce se întâmplă în capul omului: momentul, acum, cu cea nouă și legea, o singură dată fiecare */
const F_MOM = { ...ARS_MOM, opreste: "ÎL PRINDE" };
const capF = (L) =>
  hObjs(L)
    .filter((c) => F_MOM[c.m] && c.now)
    .map((c) => ({ ...c, law: hitLaw(c.hit)?.id }))
    .map(
      (c, i, all) =>
        `<div class="adv"><b>${esc(hUp(F_MOM[c.m].toLowerCase()))}</b>${/\p{L}/u.test(c.old || "") ? `<div class="small">Acum: ${dot(c.old)}</div>` : ""}<div>${dot(c.now)}</div>${c.law && all.findIndex((x) => x.law === c.law) === i ? `<div class="small">Legea:${hitLawF(c.hit)}</div>` : ""}</div>`,
    )
    .join("");
function secOpenF(doc, live) {
  const O = isObj(doc.analysis?.open) ? doc.analysis.open : null,
    P = openPartsF(doc.analysis);
  if (!O || !P.length) return pendF(doc, "open", live);
  if (fx(doc).stale) return staleNote;
  const V = P.filter((p) => isObj(p.omul)),
    alts = P.flatMap((p) => hObjs(p.alts).map((v, k) => ({ p, v, k }))).filter((x) => x.v.t),
    miss = (Array.isArray(O.miss) ? O.miss : []).filter(Boolean),
    cap = capF(O.cap) || fBrainIn(doc),
    no = hObjs(O.refused),
    tab = (p) => (p.a === 1 ? "Deschiderea" : "Finalul"),
    said = (p) =>
      [
        p.omul.want ? `<li>L-a făcut să vrea mai departe: ${dot(p.omul.want)}</li>` : "",
        p.omul.soft
          ? `<li>Unde îl pierdea: ${dot(p.omul.soft)}${p.omul.say ? ` El ar fi zis: „${esc(p.omul.say)}”` : ""}</li>`
          : "",
        ...hObjs(p.omul.doubt).map(
          (x) =>
            `<li>N-a crezut, la ${x.from === "a ta" ? "a ta" : `„${esc(x.from)}”`}: ${dot(x.t)}</li>`,
        ),
      ].join("");
  return `${Array.isArray(O.lack) && O.lack.length && !live ? halfNote(doc, live, `Nu e totul gata: lipsește ${esc(O.lack.join(", "))}.`) : ""}${P.map((p) => openPartHtml(doc, p, live, p === V[0])).join("")}
 ${cap ? `${/^<section/.test(cap) ? "" : "<h4>Ce se întâmplă în capul lui</h4>"}${cap}` : ""}
 ${miss.length ? `<h4>Și mai tare, dacă e adevărat</h4><ul class="lessons">${miss.map((x) => `<li>${esc(x)}</li>`).join("")}</ul><p class="small">Le știi doar tu. Dacă ai una, pune-o în text și analizează din nou.</p>` : ""}
 ${alts.length ? `<details><summary>Celelalte variante (${alts.length})</summary>${alts.map(({ p, v, k }) => `<div class="adv"><b>${tab(p)}: ${dot(v.idea || "fără nume")}</b>${openTextF(v.t)}${v.q ? `<p class="small"><b>De verificat:</b> ${dot(v.q)}</p>` : ""}${openRowF(doc, `${p.a === 1 ? 0 : 1}-${k}`)}</div>`).join("")}</details>` : ""}
 <details><summary>${P.length > 1 ? "Deschiderea și finalul tău, așa cum erau" : `${tab(P[0])} de dinainte`}</summary>${P.map((p) => `<div class="adv"><b>${tab(p)}</b><p>${esc(p.old || "")}</p>${p.strong ? `<div class="small"><b>Rândul tău cel mai tare:</b> „${esc(p.strong)}”</div>` : ""}</div>`).join("")}</details>
 ${V.some((p) => said(p)) ? `<details><summary>Ce a mai zis cel care a ales</summary>${V.map((p) => (said(p) ? `<p class="small"><b>${tab(p)}</b></p><ul class="lessons">${said(p)}</ul>` : "")).join("")}</details>` : ""}
 ${no.length ? `<details><summary>Variante aruncate înainte de alegere (${no.length})</summary>${no.map((x) => `<div class="adv"><div class="small"><b>${x.i ? "Finalul" : "Deschiderea"} ${esc(x.r)}</b></div><div>${esc(x.t)}</div></div>`).join("")}</details>` : ""}`;
}
/* deasupra textului nou, fără nimic de deschis: ce e pus după o sursă și ce a rămas altfel decât spune o sursă */
function srcBox(doc) {
  const F = fx(doc),
    E = editsOf(doc).filter((e) => editSrc(doc, e).length),
    link = E.every((e) => editSrc(doc, e).every((x) => urlKey(x.url))),
    L = srcLeft(doc),
    at = (p) => `la ${mmss(F.clock.at(Math.max(1, p)))}`;
  return `${
    E.length
      ? `<div class="honest small"><b>${E.length === 1 ? "Un loc din textul nou e schimbat" : `${E.length} ${de(E.length)}locuri din textul nou sunt schimbate`} după o sursă de pe internet. ${link ? `Deschide ${E.length === 1 ? "linkul" : "fiecare link"}` : `Verifică-${E.length === 1 ? "l" : "le"}`} înainte să înregistrezi.</b><ul class="lessons">${E.map((e) => `<li>${at(e.a)}: „${esc(cut(e.t, 220))}” ${srcHtml(editSrc(doc, e))}</li>`).join("")}</ul></div>`
      : ""
  }${
    L.length
      ? `<div class="honest small"><b>${L.length === 1 ? "La un loc" : `La ${L.length} ${de(L.length)}locuri`} o sursă de pe internet spune altceva decât filmul, iar textul nou nu e corectat după ea.</b> Deschide linkul și hotărăște tu.<ul class="lessons">${L.map((x) => `<li>${at(x.p)}: ${sentF(doc, x.p, 160)} ${srcHtml([x])}</li>`).join("")}</ul></div>`
      : ""
  }`;
}
function secRewriteF(doc, live) {
  const A = isObj(doc.analysis) ? doc.analysis : {},
    R = isObj(A.rewrite) ? A.rewrite : null;
  if (!R || !Array.isArray(R.edits)) return pendF(doc, "rewrite", live);
  if (fx(doc).stale) return staleNote;
  const T = newFilmText(doc),
    F = fx(doc);
  const E = editsOf(doc),
    un = E.filter((e) => !checkedE(e)).length,
    doubt = E.filter((e) => checkedE(e) && e.q).length;
  const lab = { schimba: "schimbat", taie: "tăiat", adauga: "adăugat" };
  return `<p class="small">Claude a trimis doar schimbările; tot ce n-a atins e textul tău, literă cu literă. Laboratorul respinge ce aduce cifre, nume sau citate noi, dacă nu vin dintr-o sursă cu link, iar un al doilea Claude caută schimbări de fapte. Pot scăpa, deci citește ce e însemnat înainte să înregistrezi. Nu e un „10 din 10” garantat: nicio unealtă nu ghicește vizualizările.</p>
 <p><b>${esc(editCount(E).replace(/^./, (c) => c.toUpperCase()))}.</b>${R.after ? ` ${esc(fmt(R.wordsBefore))} → ${esc(fmt(R.words))} de cuvinte, cam ${mmss(R.secsBefore)} → ${mmss(R.secs)}. Regulile numărate din text: ${esc(R.before.pass)} din ${esc(R.before.total)} înainte, ${esc(R.after.pass)} din ${esc(R.after.total)} acum${Array.isArray(R.left) && R.left.length ? ` (pică: ${esc(R.left.map((id, i) => (Y_META[id]?.name || id) + (R.leftD?.[i] ? `: ${R.leftD[i]}` : "")).join("; "))})` : ""}.` : ""}${doubt ? ` <b>La ${doubt === 1 ? "o schimbare" : `${doubt} ${de(doubt)}schimbări`}, al doilea Claude nu e sigur că faptul rămâne la fel:</b> caută „De verificat” în lista „Toate schimbările”.` : ""}</p>
 ${un && !live ? halfNote(doc, live, `${un === E.length ? (un === 1 ? "Schimbarea n-a fost verificată" : "Schimbările n-au fost verificate") : un === 1 ? "O schimbare n-a fost verificată" : `${un} ${de(un)}schimbări n-au fost verificate`} de al doilea Claude${R.unckWhy ? ` (${esc(R.unckWhy)})` : ""}: citește-${un === 1 ? "o" : "le"} cu atenție. ${un === E.length ? "" : `În lista „Toate schimbările” ${un === 1 ? "e însemnată" : "sunt însemnate"} „neverificată”.`}`) : ""}${Array.isArray(R.failed) && R.failed.length ? halfNote(doc, live, "O parte din film n-a primit răspuns întreg: acolo textul a rămas cum era sau îi lipsesc schimbări.") : ""}${srcBox(doc)}
 <div class="row" style="margin:8px 0"><button class="ghost" data-copy-film="text" data-slug="${esc(doc.slug)}">Copiază tot textul nou</button>${S.canEdit || !S.db ? `<button class="ghost" data-use-film="${esc(doc.slug)}">Analizează textul nou</button>` : ""}<span class="small" data-copy-msg></span></div>
 ${T.map((p, i) => `<details${i === 0 ? " open" : ""}><summary><span style="flex:1">${i + 1}. ${esc(chName(doc, i))}</span>${p.n ? `<span class="tag semn">${p.n === 1 ? "o schimbare" : p.n + " schimbări"}</span>` : ""}</summary><div class="newscript">${p.paras.map((x) => `<p style="max-width:none">${x}</p>`).join("") || '<p class="small">Capitolul a fost tăiat cu totul.</p>'}</div></details>`).join("")}
 ${E.length ? `<details><summary>Toate schimbările, cu motivul (${E.length}${un && !live ? `; ${un} ${un === 1 ? "neverificată" : "neverificate"}` : ""})</summary>${E.map((e) => `<div class="adv"><div class="small">${esc(lab[e.op] || e.op)} · ${esc(whenF(doc, Math.max(1, e.a)))}${checkedE(e) || live ? "" : ' <span class="tag semn">neverificată</span> al doilea Claude n-a apucat să vadă dacă faptele rămân la fel'}</div>${e.op !== "adauga" ? `<div class="o">${esc(cut(F.sents.slice(e.a - 1, e.b).join(" "), 600))}</div>` : ""}${e.t ? `<div class="r">${esc(e.t)}</div>` : ""}${e.w ? `<div class="small">${esc(e.w)}</div>` : ""}${editSrc(doc, e).length ? `<div class="small"><b>Pusă după o sursă${editSrc(doc, e).every((x) => urlKey(x.url)) ? "; deschide linkul înainte să înregistrezi" : ""}.</b> ${srcHtml(editSrc(doc, e))}</div>` : ""}${e.q && !oldSrc(e) ? `<div class="small"><b>De verificat:</b> ${esc(e.q)}</div>` : ""}</div>`).join("")}</details>` : ""}${refusedBox(doc, R)}`;
}
const refusedBox = (doc, R) => {
  const L = (Array.isArray(R.refused) ? R.refused : []).filter(isObj),
    F = fx(doc);
  return L.length
    ? `<details><summary>Propuneri respinse de laborator (${L.length})</summary><p class="small">Nu sunt în textul nou. Dacă știi că una e corectă, o pui tu.</p>${L.map((e) => `<div class="adv"><div class="small">${e.a ? esc(whenF(doc, Math.max(1, e.a))) + " · " : ""}<b>${esc(e.r)}</b></div>${e.op !== "adauga" && e.a ? `<div class="o">${esc(cut(F.sents.slice(e.a - 1, e.b).join(" "), 400))}</div>` : ""}${e.t ? `<div>${esc(e.t)}</div>` : ""}</div>`).join("")}</details>`
    : "";
};
const coverSize = (doc) => {
  const z = Array.isArray(doc.coverSize) ? doc.coverSize.map(fnum) : null;
  if (!z || !z[0] || !z[1]) return "";
  const w = [];
  if (z[0] < 1280 || z[1] < 720)
    w.push(`are ${z[0]}×${z[1]}: sub 1280×720 YouTube micșorează toate copertele din test`);
  if (Math.abs(z[0] / z[1] - 16 / 9) > 0.04)
    w.push("nu e 16:9, deci va fi tăiată sau va avea dungi");
  return w.length ? `<p class="small"><b>Mărimea:</b> ${w.join("; ")}.</p>` : "";
};
function secPackF(doc, live) {
  const P = isObj(doc.analysis?.pack) ? doc.analysis.pack : null;
  const T = titleCheck(doc.title);
  const src = S.coverUrl && S.liveDoc === doc ? S.coverUrl : doc.cover ? pozaLa(doc.cover) : null;
  const mine = `<p><b>Titlul tău:</b> ${esc(doc.title)} <span class="small">(${esc(T.detail)})</span>${P?.mine ? `<br><span class="small">${P.mine.ok ? "E bun" : "De schimbat"}: ${dot(P.mine.w)}</span>` : ""}</p>${src ? `<div class="row" style="align-items:flex-end;gap:16px"><figure class="cov"><img src="${esc(src)}" alt="Coperta ta" style="width:min(320px,100%)"><figcaption class="small">coperta ta</figcaption></figure><figure class="cov"><img src="${esc(src)}" alt="Coperta ta, cât se vede pe telefon" style="width:168px;height:94px;object-fit:cover"><figcaption class="small">cât se vede pe telefon</figcaption></figure><figure class="cov"><img src="${esc(src)}" alt="Coperta ta, fără culori" style="width:168px;height:94px;object-fit:cover;filter:grayscale(1)"><figcaption class="small">fără culori: se mai desparte de fundal?</figcaption></figure></div>${coverSize(doc)}${P?.cover ? `<p class="small"><b>${P.cover.ok ? "E bună" : "De schimbat"}:</b> ${dot(P.cover.w)}${P.cover.phone ? ` Pe telefon: ${dot(P.cover.phone)}` : ""}</p>` : ""}` : ""}`;
  if (!P) return mine + pendF(doc, "pack", live);
  return `${mine}<h4>${P.titles.length > 2 ? "Trei variante" : P.titles.length === 2 ? "Două variante" : "O variantă"}, titlu și copertă împreună</h4>${P.cut ? halfNote(doc, live, `Lipsește o parte: ${CUT_F}.`) : ""}${P.titles
    .map((t, i) => {
      const c = P.covers.find((x) => x.cu === i + 1) || P.covers[i];
      return `<div class="adv"><b>${esc(t.t)}</b> ${t.kind ? `<span class="tag">${esc(t.kind)}</span>` : ""}${t.ok ? "" : `<span class="tag bad">${esc(t.d)}</span>`}<div class="small">${dot(t.w)}${hitLaw(t.hit) ? ` Legea:${hitLawF(t.hit)}.` : ""}${t.p ? ` Promisiunea e plătită ${esc(whenF(doc, t.p))}.` : " <b>Nu spune unde e plătită promisiunea: verifică.</b>"}</div>${c ? `<div><b>Coperta:</b> ${dot(c.img)}${c.t ? ` Pe ea scrie <b>„${esc(c.t)}”</b>.` : " Fără text."}${c.ok ? "" : ' <span class="tag semn">peste 4 cuvinte</span>'}</div>${c.how ? `<div class="small"><b>Cum:</b> ${dot(c.how)}</div>` : ""}${c.w ? `<div class="small">${dot(c.w)}${hitLaw(c.hit) ? ` Legea:${hitLawF(c.hit)}.` : ""}</div>` : ""}` : ""}</div>`;
    })
    .join("")}
 <p class="small">La YouTube poți testa până la 3 titluri și coperte pe același film, de pe calculator; câștigă varianta cu cel mai mult timp privit, iar variantele prea asemănătoare lungesc testul. Sunt idei de la Claude, nu preziceri. (${esc(YT)}, „A/B test titles & thumbnails”) La coperte ține cont și de un exemplu public în care cineva arată cum a lucrat una; e un singur exemplu, deci practică.</p>`;
}
const FACT_TAG = {
  confirmat: ["confirmat", "tag ok"],
  difera: ["diferă", "tag bad"],
  contrazis: ["contrazis", "tag bad"],
  negasit: ["negăsit", "tag semn"],
  fara: ["de verificat", "tag semn"],
};
function secFactsF(doc, live) {
  const K = isObj(doc.analysis?.facts) ? doc.analysis.facts : null;
  if (!K || !Array.isArray(K.items)) return pendF(doc, "facts", live);
  if (!K.items.length)
    return '<p class="small">Claude n-a găsit afirmații care să ceară verificare.</p>';
  const ord = { contrazis: 0, difera: 1, negasit: 2, fara: 2 };
  const rk = (x) => (x.fel === "nu se leagă" ? 1 : (ord[factV(x)] ?? (x.v ? 4 : 3)));
  const owe = K.webErr ? toSearch(factsOf(doc.analysis)).length : 0,
    bare = factsOf(doc.analysis).filter((x) => factV(x) === "fara").length;
  const L = K.items
    .filter(isObj)
    .slice()
    .sort((a, b) => rk(a) - rk(b));
  const row = (x) =>
    `<div class="adv"><div class="row"><b>${esc(x.ce)}</b>${x.v ? `<span class="${FACT_TAG[factV(x)][1]}">${FACT_TAG[factV(x)][0]}</span>` : ""}${x.fel === "nu se leagă" ? '<span class="tag bad">cifrele nu se leagă</span>' : x.risc === "mare" ? '<span class="tag semn">contează mult</span>' : ""}</div><div class="small">${x.fel && x.fel !== "nu se leagă" && x.fel !== "de azi" ? esc(x.fel) + ", " : ""}${esc(whenF(doc, x.p))}: ${sentF(doc, x.p)}</div>${x.fel === "nu se leagă" ? '<div class="small">E socoteala lui Claude, din cifrele tale: refă-o cu mâna ta înainte să schimbi ceva.</div>' : x.fel === "de azi" ? '<div class="small"><b>Se poate schimba:</b> mai verifică o dată în ziua publicării.</div>' : ""}${x.ss ? (factV(x) === "fara" ? `<div class="small"><b>Nesigur:</b> Claude a scris „${esc(x.ss)}”${x.src ? ` (${esc(x.src)})` : ""}, dar fără un link dintre paginile găsite la căutare. Nu te lua după asta.</div>` : `<div>${dot(x.ss)}${urlKey(x.url) ? ` <a href="${esc(x.url)}" target="_blank" rel="noopener">${esc(x.src || "sursa")}</a>` : ""}</div>`) : ""}${factV(x) !== "confirmat" ? `<div class="small">${x.cauta ? `<b>Caută:</b> ${dot(x.cauta)} ` : ""}${x.cum ? `<b>Mai cinstit:</b> ${esc(x.cum)}` : ""}</div>` : ""}</div>`;
  const todo = fx(doc).todo;
  return `${factsCut(doc.analysis) ? halfNote(doc, live, `Lista e incompletă: ${esc(factsCut(doc.analysis))}, deci pot lipsi fapte importante.`) : ""}${owe && !live ? halfNote(doc, live, `Căutarea pe internet nu s-a terminat: ${owe === 1 ? "un fapt dintre cele mai riscante n-a primit" : `${owe} dintre faptele cele mai riscante n-au primit`} răspuns.`) : ""}${todo ? `<p class="small"><b>${todo === 1 ? "Un loc din textul tău e marcat" : `${todo} ${de(todo)}locuri din textul tău sunt marcate`} [de verificat].</b> Completează-${todo === 1 ? "l" : "le"} înainte să filmezi.</p>` : ""}<p class="small">${isObj(K.web) ? `Claude a căutat pe internet ${esc(K.web.n)} dintre ele. „Confirmat” înseamnă că a găsit o sursă care spune la fel, nu că e sigur: deschide linkul.${bare ? ` La ${bare === 1 ? "unul" : bare} n-a dat un link dintre paginile găsite, deci ${bare === 1 ? "rămâne" : "rămân"} de verificat de tine.` : ""}` : "Claude spune ce trebuie verificat, nu dacă e adevărat."} O greșeală într-un film lung o găsește mereu cineva din comentarii.${K.items.length >= 30 ? " Sunt doar cele mai importante; filmul poate avea și altele." : ""}</p>${L.slice(0, 6).map(row).join("")}${L.length > 6 ? `<details><summary>Încă ${L.length - 6}</summary>${L.slice(6).map(row).join("")}</details>` : ""}${
    isObj(K.web) && Array.isArray(K.web.sources) && K.web.sources.length
      ? `<details><summary>Paginile găsite la căutare (${K.web.sources.length})</summary><ul>${K.web.sources
          .filter((s) => urlKey(s.url))
          .map(
            (s) =>
              `<li class="small"><a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.title)}</a></li>`,
          )
          .join("")}</ul></details>`
      : ""
  }`;
}
function secPanelF(doc, live) {
  const P = isObj(doc.analysis?.panel) ? doc.analysis.panel : null;
  if (!P) return pendF(doc, "panel", live);
  const F = fx(doc),
    C = F.clock,
    ps = Array.isArray(P.personas) ? P.personas.filter(isObj) : [];
  const uniq = (l, k) =>
    [...new Set(l.map((p) => String(p.w || "")).filter(Boolean))]
      .slice(0, k)
      .map((w) => "„" + esc(w) + "”")
      .join(" · ");
  const by = new Map();
  for (const p of ps.filter((p) => p.c && p.l != null)) {
    let q = 1;
    while (q < F.n && C.at(q + 1) <= p.l * 60) q++;
    const i = partOf(F, q);
    by.set(i, (by.get(i) || []).concat([p]));
  }
  const top = [...by.entries()].sort((a, b) => b[1].length - a[1].length).slice(0, 3);
  return `<div class="big3"><div><b>${esc(P.click)} din ${esc(P.n)}</b><span class="small">ar apăsa</span></div><div><b>${pct(fnum(P.r30))}</b><span class="small">dintre ei mai sunt la 0:30</span></div><div><b>${pct(fnum(P.half))}</b><span class="small">la jumătate</span></div><div><b>${pct(fnum(P.end))}</b><span class="small">la capăt</span></div></div>
 ${P.click ? `<svg class="pf" data-slug="${esc(doc.slug)}" style="width:100%;height:170px;display:block" role="img" aria-label="Câți dintre spectatorii simulați care au apăsat mai sunt, minut cu minut"></svg>` : ""}
 ${
   ps.some((p) => !p.c)
     ? `<p class="small"><b>De ce n-ar apăsa:</b> ${uniq(
         ps.filter((p) => !p.c),
         4,
       )}</p>`
     : ""
 }${top.length ? `<p class="small"><b>Unde ar închide cei mai mulți:</b></p><ul class="lessons">${top.map(([i, l]) => `<li>${esc(chName(doc, i))} (${l.length}): ${uniq(l, 2)}</li>`).join("")}</ul>` : ""}
 <p class="small">Sunt personaje inventate, nu oameni reali, iar pe filme lungi panelul n-a fost comparat niciodată cu cifre adevărate. Ia de aici motivele, nu procentele.</p>
 ${
   ps.length
     ? `<details><summary>Toate cele ${ps.length} ${de(ps.length)}personaje</summary>${ps
         .slice()
         .sort((a, b) => (a.c ? 1 : 0) - (b.c ? 1 : 0) || (a.l ?? 1e9) - (b.l ?? 1e9))
         .map((p) => {
           const q = PERS.find((x) => x.id === p.id);
           return `<div class="persona"><b>${esc(p.id)}</b><span>${!p.c ? "nu apasă" : p.l == null ? "până la capăt" : mmss(p.l * 60)}</span><span>${esc(q && P.pers === PERS_VERSION ? q.age + ", " + q.place + ": " : "")}${esc(p.w)}</span></div>`;
         })
         .join("")}</details>`
     : ""
 }`;
}
function secRulesF(doc, live) {
  const A = isObj(doc.analysis) ? doc.analysis : {};
  if (!Array.isArray(A.rules)) return pendF(doc, "rules", live);
  const R = A.rules.filter((r) => isObj(r) && Y_META[r.id]);
  const bad = R.filter((r) => !r.ok);
  const row = (r) => {
    const M = Y_META[r.id];
    return `<div class="chk ${r.na ? "na" : r.ok ? "ok" : "bad"}"><span class="t">${r.na ? "—" : r.ok ? "DA" : "NU"}</span><span>${esc(r.name)} <span class="tag">${esc(M.ev)}</span></span>${r.detail || !r.ok ? `<span class="d">${esc(r.detail || "")}${!r.ok ? `${r.detail ? " · " : ""}de ce contează: ${esc(M.why)} · de unde: ${esc(M.src)}` : ""}</span>` : ""}</div>`;
  };
  return `<p><b>${esc(A.rulesPass)} din ${esc(A.rulesTotal)}</b> reguli trecute. ${naTxt(naOf(A))}${bad.length ? " Au picat:" : ""}</p>${bad.map(row).join("")}<details><summary>Toate regulile</summary>${R.map(row).join("")}</details><p class="small">Regulile vin din ghidul YouTube, din câteva studii și, cele mai multe, din practica celor care fac filme lungi. „Practică” înseamnă că nimeni n-a măsurat cât contează. Care contează la tine se vede doar din cifrele filmelor tale.</p>`;
}
function chaptersText(doc) {
  const F = fx(doc),
    C = F.clock;
  const o = [];
  F.parts.forEach((p, i) => {
    const t = Math.floor(C.at(p.from));
    if (i && t - o.at(-1).t < 10) return;
    o.push({ t: i ? t : 0, n: chName(doc, i) });
  });
  while (o.length > 1 && C.total - o.at(-1).t < 10) o.pop();
  const long = C.total >= 3600;
  const f = (t) => {
    const h = Math.floor(t / 3600),
      m = Math.floor((t % 3600) / 60),
      s = t % 60;
    return (
      (long ? h + ":" : "") +
      String(m + (long ? 0 : h * 60)).padStart(2, "0") +
      ":" +
      String(s).padStart(2, "0")
    );
  };
  return o.map((x) => `${f(x.t)} ${x.n}`);
}
/* Ce s-a schimbat de curând la YouTube și contează abia la publicare. Regulile despre Shorts nu sunt pentru un film lung. */
const laZiYt = () => {
  const L = laziFor(["film"], ["youtube"], ["la-publicare"], 40)
    .filter((x) => x.tema.includes("youtube") && !/shorts/i.test(x.titlu))
    .slice(0, 6);
  return L.length
    ? `<details><summary>La zi, înainte să publici (${L.length})</summary><ul class="lessons">${L.map(
        (x) =>
          `<li><b>${esc(x.titlu)}.</b> ${esc(x.fa)} <span class="small">(${esc(LAZI_SIGUR[x.sigur])}, citit la ${esc(lzZi(x.citit))}${lzVechi(x) ? "; poate s-a schimbat" : ""})</span></li>`,
      ).join("")}</ul></details>`
    : "";
};
function secYt(doc, live) {
  const L = chaptersText(doc),
    P = doc.analysis?.pack;
  const F = fx(doc);
  const txt = (P?.desc ? P.desc + "\n\n" : "") + (L.length >= 3 ? L.join("\n") : "");
  return `${L.length >= 3 ? `<p class="small">Capitolele merg în descriere exact așa: primul la 00:00, cel puțin trei, fiecare de cel puțin 10 secunde.${F.clock.real ? " Minutele sunt întinse pe durata filmului, deci verifică-le după montaj." : ` <b>Minutele sunt socotite din textul tău de acum.</b>${((d) => (Math.abs(d) >= 5 ? ` Cu textul nou, spre final vin cu cam ${mmss(Math.abs(d))} mai ${d > 0 ? "devreme" : "târziu"}.` : ""))((fnum(doc.analysis?.rewrite?.secsBefore) || 0) - (fnum(doc.analysis?.rewrite?.secs) || 0))} După montaj, scrie durata adevărată în formular sau pune-le de mână.`}</p>` : '<p class="small">Pentru capitole în descriere îți trebuie cel puțin trei titluri de capitol.</p>'}
 ${txt ? `<pre class="yt" id="ytText">${esc(txt)}</pre><div class="row"><button class="ghost" data-copy-film="yt" data-slug="${esc(doc.slug)}">Copiază descrierea și capitolele</button><span class="small" data-copy-msg></span></div>` : ""}
 <ul class="lessons"><li>Dacă filmul are scene realiste făcute cu AI (oameni sau locuri adevărate, întâmplări care n-au fost filmate), la încărcare bifezi „AI use”. YouTube cere asta și scrie că eticheta singură nu-ți micșorează publicul. Legea europeană cere să afle și cel care se uită. La un documentar sau la alt film care informează, scrii pe imagine, chiar la scena aceea; la unul vădit artistic ajunge s-o spui în descriere și în genericul de început.</li><li>YouTube oprește canalele care scot pe bandă filme aproape la fel, cu aceeași muzică, imagini repetate făcute cu AI și un text citit peste ele. Fiecare film trebuie să aducă ceva nou și ceva al tău.</li><li>Pune ecranul de final pe ultimele 5–20 de secunde, cu filmul următor. În script lasă-le libere.</li><li>Rata de clic se compară cu filmele tale, după ce s-au strâns destule afișări. La jumătate dintre canale și filme e între 2% și 10%.</li></ul><p class="small">Din ${esc(YT)}: „Video Chapters”, „Disclosing use of GenAI content”, „Spam Policy”, „Add end screens to videos”, „Impressions & click-through-rate FAQs”. Mențiunea pe film: Comisia Europeană, Orientări privind art. 50 din Regulamentul IA, C/2026/6005, și Codul de bune practici, Angajamentul 3.</p>${laZiYt()}`;
}

/* ---------- după publicare: cifrele de la YouTube și unde cade linia ---------- */
function parseCurveF(t) {
  const o = [];
  for (const m of String(t || "").matchAll(
    /(\d{1,2}(?::\d{2}){1,2})[\s:;,=–-]+(\d{1,3}(?:[.,]\d{1,2}(?![\d:]))?)(?![\d:])\s*%?/g,
  )) {
    const s = parseDur(m[1]),
      v = fnum(m[2]);
    if (s != null && !isNaN(s) && v != null && v <= 300) o.push([s, v]);
  }
  return o.sort((a, b) => a[0] - b[0]).filter((x, i, a) => !i || x[0] !== a[i - 1][0]);
}
/* regulile picate, spuse pe nume */
const Y_NEG = {
  y1: "o introducere în loc de subiect",
  y4: "propoziții greu de urmărit cu urechea",
  y5: "aceeași legătură spusă de prea multe ori",
  y6: "suspans gol sau „nu e X, e Y” în lanț",
  y7: "propoziții toate la fel",
  y8: "o frază care sună a sfârșit",
  y9: "o cerere de abonare",
};
const realF = (d) => (isObj(d.real) ? d.real : {});
function dropsF(doc) {
  const P = parseCurveF(realF(doc).curve);
  if (P.length < 3) return [];
  const F = fx(doc),
    C = F.clock;
  const seg = [];
  for (let i = 1; i < P.length; i++) {
    const [a, va] = P[i - 1],
      [b, vb] = P[i];
    if (b <= 45 || (a < 45 && b > 75)) continue;
    const lost = va - vb;
    const from = (() => {
        let p = 1;
        while (p < F.n && C.end(p) <= a) p++;
        return p;
      })(),
      to = (() => {
        let p = from;
        while (p < F.n && C.at(p + 1) < b) p++;
        return p;
      })();
    seg.push({ a, b, lost, rate: lost / ((b - a) / 60), from, to });
  }
  const M = isObj(doc.analysis?.map) ? doc.analysis.map : null,
    A = doc.analysis || {};
  for (const s of seg) {
    const w = [];
    if (M) {
      for (const c of M.cuts || []) if (c.a <= s.to && c.b >= s.from) w.push("o bucată de tăiat");
      M.ch.forEach((c, i) => {
        const p = F.parts[i];
        if (
          c &&
          c.kind === "nimic" &&
          p &&
          i < F.parts.length - 1 &&
          p.to >= s.from &&
          p.to <= s.to
        )
          w.push(`capitolul „${cut(chName(doc, i), 40)}” se închide fără nimic deschis`);
      });
      if (M.a?.p >= s.from && M.a?.p <= s.to)
        s.note = "Aici vine răspunsul întreg, deci e firesc ca unii să plece.";
    }
    for (const r of (A.rules || []).filter((r) => !r.ok && r.by === "text"))
      if ((r.at || []).some((p) => p >= s.from && p <= s.to))
        w.push(Y_NEG[r.id] || "o regulă picată: " + r.name.toLowerCase());
    s.said = [...new Set(w)];
  }
  const L = P.filter((p) => p[0] > 45),
    a = L[0],
    z = L.at(-1),
    avg = L.length > 1 && z[0] > a[0] ? (a[1] - z[1]) / ((z[0] - a[0]) / 60) : 0;
  return seg
    .filter((s) => s.lost >= 3 && s.rate >= Math.max(0, avg) * 1.5)
    .sort((x, y) => y.rate - x.rate)
    .slice(0, 3);
}
const filmsWith = (f) => (S.films || []).filter((d) => isObj(d.analysis) && f(realF(d)) != null);
const curveRead = (doc) => {
  const P = parseCurveF(realF(doc).curve);
  return P.length
    ? `Am citit ${P.length} ${de(P.length)}puncte: ${P.slice(0, 12)
        .map((p) => `${mmss(p[0])} ${n2(p[1])}%`)
        .join(", ")}${P.length > 12 ? "…" : ""}. `
    : "";
};
function readF(doc) {
  const R = realF(doc),
    o = [];
  const cmp = (k, f, l, u) => {
    const v = fnum(R[k]);
    if (v == null) return;
    const oth = filmsWith((r) => fnum(r[k]))
      .filter((d) => d.slug !== doc.slug)
      .map((d) => fnum(realF(d)[k]));
    o.push(
      `<b>${l}: ${n2(v)}${u}.</b> ${oth.length === 1 ? `La celălalt film al tău e ${n2(oth[0])}${u}.` : oth.length ? `La celelalte ${oth.length} filme ale tale, mediana e ${n2(median(oth))}${u}.` : "N-ai alt film cu cifra asta, deci încă nu are cu ce se compara."}${f || ""}`,
    );
  };
  cmp(
    "ctr",
    " YouTube scrie că la jumătate dintre canale și filme e între 2% și 10%.",
    "Rata de clic",
    "%",
  );
  cmp("r30", "", "Mai sunt la 0:30", "%");
  cmp("pct", "", "Procentul mediu vizionat", "%");
  const D = dropsF(doc);
  return `${o.length ? `<ul class="lessons">${o.map((x) => `<li>${x}</li>`).join("")}</ul>` : ""}${D.length ? `<p><b>Unde cade linia cel mai repede</b> (fără început, unde cade la toată lumea):</p>${D.map((s) => `<div class="adv"><b>${mmss(s.a)}–${mmss(s.b)}: pierzi ${n2(s.lost)} puncte</b> <span class="small">în „${esc(cut(chName(doc, partOf(fx(doc), s.from)), 60))}”</span><div class="small">Acolo se aude: ${sentF(doc, s.from, 140)}${s.to > s.from ? " … " + sentF(doc, s.to, 140) : ""}</div><div class="small">${s.said.length ? `<b>Laboratorul semnalase aici:</b> ${esc(s.said.join("; "))}.` : "Laboratorul nu semnalase nimic aici, deci regulile lui n-au văzut căderea asta."}${s.note ? " " + esc(s.note) : ""}</div></div>`).join("")}<p class="small">${curveRead(doc)}După YouTube, o linie plată înseamnă că oamenii se uită, iar o cădere că pleacă sau sar peste. Locurile sunt aproximative${fx(doc).clock.real ? "" : ", fiindcă durata adevărată nu e scrisă"}.</p>` : realF(doc).curve ? (parseCurveF(realF(doc).curve).length < 3 ? '<p class="small">Pentru „unde cade linia” trebuie cel puțin trei puncte din curbă, scrise minut:secundă și procent.</p>' : '<p class="small">Linia coboară lin: nu e niciun loc unde să cadă mult mai repede decât în restul filmului. ' + curveRead(doc) + "</p>") : ""}`;
}
/* ce arată cifrele filmelor lui, socotit pe loc; sub 6 filme doar numără */
function filmLearn() {
  const L = (S.films || []).filter(
    (d) =>
      isObj(d.analysis) &&
      fnum(d.analysis.rulesTotal) &&
      Object.keys(realF(d)).some(
        (k) => ["ctr", "r30", "pct"].includes(k) && fnum(realF(d)[k]) != null,
      ),
  );
  const lines = [];
  let hits = 0,
    all = 0;
  for (const d of S.films || []) {
    const D = isObj(d.analysis) ? dropsF(d) : [];
    all += D.length;
    hits += D.filter((s) => s.said.length).length;
  }
  if (all >= 3)
    lines.push(
      `din ${all} ${de(all)}căderi mari ale liniei, ${hits === 0 ? "niciuna nu era într-o bucată semnalată" : hits === 1 ? "una era într-o bucată semnalată" : hits + " erau în bucăți semnalate"} de laborator`,
    );
  if (L.length >= 6)
    for (const [k, l] of [
      ["r30", "câți mai sunt la 0:30"],
      ["pct", "procentul mediu vizionat"],
      ["ctr", "rata de clic"],
    ]) {
      const s = spear(
        L.map((d) => d.analysis.rulesPass / d.analysis.rulesTotal),
        L.map((d) => fnum(realF(d)[k])),
      );
      if (s.rho != null)
        lines.push(
          `regulile trecute față de ${l}: ${n2(s.rho)} din 1, pe ${s.n} filme (0 = ca la întâmplare)`,
        );
    }
  if (L.length >= 6)
    for (const id of Object.keys(Y_META)) {
      const g = (v) =>
        L.filter((d) => {
          const r = (d.analysis.rules || []).find((x) => x.id === id);
          return r && !r.na && r.ok === v;
        })
          .map((d) => fnum(realF(d).r30))
          .filter((x) => x != null);
      const a = g(true),
        b = g(false);
      if (a.length >= 3 && b.length >= 3)
        lines.push(
          `„${Y_META[id].name}”: la 0:30 mai sunt ${n2(median(a))}% la filmele care o trec (${a.length}) și ${n2(median(b))}% la celelalte (${b.length})`,
        );
    }
  return { lines, n: L.length };
}
function secLearnF() {
  const L = filmLearn();
  return `${invatatHtml("film")}${
    L.lines.length
      ? `<ul class="lessons">${L.lines
          .slice(0, 8)
          .map((x) => `<li>${esc(x)}</li>`)
          .join("")}</ul>`
      : ""
  }<p class="small">${L.n < 6 ? `${L.n === 0 ? "Încă niciun film analizat aici n-are cifre" : L.n === 1 ? "Un singur film analizat aici are cifre" : `${L.n} filme analizate aici au cifre`}. De la 6 în sus laboratorul arată ce reguli merg împreună cu cifrele tale; până atunci regulile rămân doar practică.` : "Puține filme și multe reguli: ce iese aici e un semn, nu o dovadă."}</p>`;
}
/* cifrele scrise și încă nesalvate se țin minte: altă analiză deschisă sau o reluare nu le pierde */
const typedF = (doc) => S.ffTyped?.[doc.slug] || null;
function realFormF(doc) {
  const R = realF(doc),
    T = typedF(doc);
  const f = (k, l, v, h) =>
    `<div><label for="${k}-${esc(doc.slug)}">${l}</label><input id="${k}-${esc(doc.slug)}" name="${k}" inputmode="decimal" value="${esc((T ? T[k] : v) ?? "")}">${h ? `<span class="small">${h}</span>` : ""}</div>`;
  return `<form class="ff" data-slug="${esc(doc.slug)}"><p class="small">Le găsești în YouTube Studio, la Analytics. Ce nu știi lași gol; cifrele se pot schimba oricând.</p><div class="f2">${f("views", "Vizualizări", R.views)}${f("ctr", "Rata de clic (%)", R.ctr, "din 100 care au văzut coperta, câți au apăsat")}${f("r30", "Câți mai sunt la 0:30 (%)", R.r30, "la „Intro”, în curba de retenție")}${f("avg", "Durata medie privită (minute:secunde)", R.avg != null ? mmss(R.avg) : "")}${f("pct", "Procentul mediu vizionat (%)", R.pct)}${f("dur", "Durata adevărată a filmului (minute:secunde)", doc.durSrc && doc.dur ? mmss(doc.dur) : "")}<div><label for="link-${esc(doc.slug)}">Linkul filmului</label><input id="link-${esc(doc.slug)}" name="link" inputmode="url" placeholder="https://…" value="${esc(T?.link ?? "")}"></div></div><label for="curve-${esc(doc.slug)}">Puncte din curba de retenție (opțional, dar cel mai folositor)</label><textarea id="curve-${esc(doc.slug)}" name="curve" rows="2" style="min-height:0" placeholder="0:30 68, 2:00 55, 6:40 41, 12:00 33">${esc((T ? T.curve : R.curve) || "")}</textarea><span class="small">Pune cursorul pe curbă și scrie minutul și procentul, mai ales înainte și după locurile unde cade.</span><div class="row" style="margin-top:10px"><button type="submit">Salvează cifrele</button><span class="small" data-msg>${T ? "Cifrele scrise aici nu sunt salvate încă." : ""}</span></div></form>`;
}
function secRealF(doc, live) {
  if (doc.old) return readF(doc);
  if (live)
    return '<p class="small">După publicare, aici pui cifrele de la YouTube și vezi unde cade linia.</p>';
  const saved = (S.films || []).some((f) => f.slug === doc.slug);
  return `${readF(doc)}${saved && S.canEdit ? `${doc.draft ? '<p class="small">E încă ciornă. După ce îl publici, pune aici cifrele, iar laboratorul îți arată unde cade linia și ce se aude acolo.</p>' : ""}<details${!typedF(doc) && (doc.draft || Object.keys(realF(doc)).some((k) => fnum(realF(doc)[k]) != null)) ? "" : " open"}><summary>Cifrele de la YouTube</summary>${realFormF(doc)}</details>` : '<p class="small">Cifrele se pot adăuga după ce filmul e salvat.</p>'}`;
}
const F_SEC = {
  score: secScoreF,
  open: secOpenF,
  advice: secAdviceF,
  map: secMapF,
  rewrite: secRewriteF,
  pack: secPackF,
  facts: secFactsF,
  psych: (d, l) => secPsych(d, l),
  panel: secPanelF,
  rules: secRulesF,
  yt: secYt,
  real: secRealF,
  learn: () => secLearnF(),
  seen: (d, l) => secSeenF(d, l),
};
function secSeenF(doc, live) {
  const f = doc.analysis?.state?.frames;
  return `${isObj(f) ? `<p class="small">${esc(f.m || "")}</p>` : ""}${doc.seen ? `<p>${esc(doc.seen)}</p><p class="small">Claude vede cadre, nu filmul: fără sunet și fără mișcare între ele.</p>` : ""}`;
}
const canRetry = (doc) =>
  !doc.old &&
  !!S.canEdit &&
  !!S.sample &&
  !!S.db &&
  !S.running &&
  S.unsaved !== doc &&
  (S.films || []).some((c) => c.slug === doc.slug);
/* ce se cere din nou, pe nume: la un pas venit pe jumătate, doar restul lui */
const againWhat = (doc) => {
  const A = doc.analysis || {};
  return failedF(doc)
    .map((k) =>
      k === "facts" && gotF(A, k)
        ? factsCut(A)
          ? "restul faptelor de verificat"
          : "căutarea faptelor pe internet"
        : k === "rewrite" && !A.rewrite?.failed?.length && editsOf(doc).some((e) => !checkedE(e))
          ? "verificarea schimbărilor"
          : k === "open" && gotF(A, k) && (A.open.lack?.length || noFisaF(A))
            ? (A.open.lack?.length ? A.open.lack : [FISA_F]).join(", ")
            : STEP_NAME_F[k],
    )
    .join(", ");
};
function retryBarF(doc) {
  if (!canRetry(doc)) return "";
  const f = failedF(doc);
  return `<div class="row" style="margin:8px 0">${f.length ? `<button class="acc" data-rerun="failed" data-slug="${esc(doc.slug)}">${AGAIN(doc)}: ${esc(againWhat(doc))}</button>` : ""}<button class="ghost" data-rerun="all" data-slug="${esc(doc.slug)}">Analizează din nou tot filmul</button></div>`;
}
function switchHtml(doc) {
  if (doc.old) return "";
  const u = S.unsaved && isObj(S.unsaved.analysis) ? S.unsaved : null;
  const app = S.clips.filter((c) => c.source === "app"),
    last = (L, mine) => (u && mine(u) ? u : L.filter((c) => isObj(c.analysis)).sort(byAt)[0]);
  const ad = last(S.ads, isAd);
  const L = [
    [last(app, (d) => !isFilm(d) && !isAd(d)), "ultimul clip"],
    [last(S.films || [], isFilm), "ultimul film"],
    [ad, ad && isAny(ad.kind) ? "ultimul material" : "ultima reclamă"],
  ].filter((x) => x[0]);
  if (L.length < 2) return "";
  const b = (d, l) =>
    d.slug === doc.slug
      ? `<b>${l}</b>`
      : `<button class="ghost" data-open="${esc(d.slug)}">${l}</button>`;
  return `<div class="row small" style="margin-bottom:8px">Arată: ${L.map((x) => b(...x)).join(" ")}</div>`;
}
/* o salvare picată se spune sus, nu doar în lista de pași */
const saveNote = (A, doc) => {
  const m =
    S.flash && S.flash.slug === doc.slug && !doc.old
      ? S.flash.m
      : A.state?.save?.s === "err"
        ? A.state.save.m || "nu s-a salvat"
        : "";
  return m
    ? `<p class="honest small" role="alert"><b>${esc(String(m).replace(/^./, (c) => c.toUpperCase()))}</b></p>`
    : "";
};
/* analizele mai vechi ale aceluiași film sau clip: se citesc doar când omul le cere */
const oldBar = (doc) =>
  doc.old
    ? `<div class="honest small"><b>Asta e o analiză mai veche${doc.analysis?.at ? ", din " + esc(doc.analysis.at) : ""}.</b> ${
        doc.analysis?.partial && !isAd(doc)
          ? `S-a oprit la jumătate; n-a apucat: ${esc(
              isFilm(doc)
                ? againWhat(doc)
                : failedParts(doc)
                    .map((k) => clipStep(doc, k))
                    .join(", "),
            )}. `
          : ""
      }${isFilm(doc) && typedF(doc) ? "Cifrele de la YouTube scrise și nesalvate te așteaptă la cea nouă. " : ""}<button class="ghost" data-old-close>Înapoi la cea nouă</button></div>`
    : "";
const oldBox = (doc, live) =>
  live || doc.old || !S.db
    ? ""
    : `<details data-old="${esc(doc.slug)}"><summary>Analize mai vechi</summary><div data-old-list class="small">Se caută…</div></details>`;
/* cum a citit laboratorul textul: ce n-a socotit rostit, o paranteză pătrată uitată deschisă, o analiză făcută cu o citire mai veche */
const staleNote = `<p class="honest small"><b>Analiza asta e făcută cu o variantă mai veche a laboratorului, care împărțea altfel textul în propoziții.</b> Ca să nu ajungă în locuri greșite, schimbările din ea nu mai sunt puse în text, iar minutele de la hartă, sfaturi și fapte pot fi decalate. Analizează din nou filmul ca să ai textul îmbunătățit la zi.</p>`;
const skipNote = (F) => {
  const n = F.skip?.length || 0,
    k = F.loud?.length || 0,
    ul = (l) =>
      `<ul class="lessons">${l
        .slice(0, 80)
        .map((t) => `<li>${esc(cut(t, 200))}</li>`)
        .join("")}</ul>`;
  return (
    (n
      ? `<details class="small" data-skip><summary>${n === 1 ? "Un rând sau o paranteză e luată drept notă de imagine sau de scenă și nu se socotește rostită" : `${n} ${de(n)}rânduri sau paranteze sunt luate drept note de imagine sau de scenă și nu se socotesc rostite`}</summary>${ul(F.skip)}<p>Rămân în text, dar nu intră la minute, la reguli și la ce citește Claude ca vorbă. Dacă ceva de aici se spune cu voce, scoate-i parantezele sau eticheta din față („Ecran:”, „Video:”) și analizează din nou.</p></details>`
      : "") +
    (k
      ? `<details class="small" data-loud><summary>${k === 1 ? "Un rând începe ca o notă de imagine, dar se socotește rostit" : `${k} ${de(k)}rânduri încep ca o notă de imagine, dar se socotesc rostite`}</summary>${ul(F.loud)}<p>Au propoziții de spus, deci intră la minute și la reguli. Dacă ceva de aici e doar pentru imagine, pune-l între paranteze pătrate și analizează din nou.</p></details>`
      : "")
  );
};
const openNote = (F) =>
  (F.stale ? staleNote : "") +
  (F.open?.length
    ? `<p class="honest small"><b>${F.open.length === 1 ? "O paranteză pătrată nu e închisă" : F.open.length + " paranteze pătrate nu sunt închise"}:</b> „${esc(F.open[0])}”. Am luat ca notă de imagine doar rândul acela, deci ce urmează se socotește rostit. Dacă nota ține mai mult, pune „]” la capătul ei.</p>`
    : "") +
  skipNote(F);
function renderFilmResult(doc, live) {
  drawFilmResult(doc, live);
  S.shown = { doc, el: $("#resCard") };
  filmCurves();
}
/* Filmul de pe ecran. Butoanele lucrează cu el, nu cu altă analiză a aceluiași film; dacă pe ecran e un clip, e null. */
const shownFilm = (slug) =>
  S.shown?.el?.isConnected && (!slug || S.shown.doc.slug === slug) ? S.shown.doc : null;
/* Un film care nu s-a salvat nu e în listă. Când rândul „Arată:” nu duce la el, drumul înapoi e ăsta: altfel, odată deschis alt film, n-ar mai fi de găsit. */
const lostBar = (doc) => {
  const u = S.unsaved;
  return u && isFilm(u) && u !== doc && !doc.old && !switchHtml(doc)
    ? `<div class="row small" style="margin-bottom:8px"><button class="ghost" data-open="${esc(u.slug)}">Înapoi la filmul nesalvat</button></div>`
    : "";
};
/* La o reanaliză oprită pe drum, ce era dinainte ține locul la ce n-a venit. Se spune la fiecare, ca să nu treacă drept rezultat nou. */
function wasNote(doc, id) {
  const A = doc.analysis || {},
    E = id === "rewrite" ? editsOf(doc) : [],
    o = E.filter((e) => e.o).length;
  const what =
    id === "rules" && hObjs(A.rules).some((r) => r.was)
      ? "O parte din reguli au răspunsul din analiza dinainte"
      : o && o < E.length
        ? "O parte din schimbări sunt din analiza dinainte"
        : o || (RUN_F.includes(id) && leftF(A, id) && !gotF(A, id))
          ? "Ce vezi aici e din analiza dinainte"
          : "";
  return what ? halfNote(doc, false, `${what}: la cea nouă, pasul n-a mers până la capăt.`) : "";
}
function drawFilmResult(doc, live) {
  const box = $("#resultBox");
  const A = isObj(doc.analysis) ? doc.analysis : {},
    F = fx(doc);
  const h = (t, id) =>
      `<h3>${t}</h3>${live ? "" : wasNote(doc, id)}<div id="sec-${id}">${F_SEC[id](doc, live)}</div>`,
    /* cu un text nou venit, sus rămân el și ce mai e de făcut înainte de filmare; restul stă strâns, fiecare cu cifra lui */
    ready = !live && (!!A.open?.main || editsOf(doc).length > 0),
    part = (id) => `${wasNote(doc, id)}<div id="sec-${id}">${F_SEC[id](doc, live)}</div>`,
    fold = (id, title, key, body = part(id)) => foldHtml(doc, id, title, body, key),
    psy = hObjs(A.psych?.items),
    has = (v) => psy.filter((x) => x.v === v).length,
    failed = hObjs(A.rules).filter((r) => !r.ok && !r.na).length,
    crowd = '100 de spectatori <span class="tag sim">simulați</span>';
  if (FARA() && !live) {
    box.innerHTML = `<article class="card result" id="resCard" tabindex="-1"><h2 style="margin:0">${esc(doc.title || doc.name)}</h2><p class="small">${F.clock.real ? "" : "cam "}${mmss(F.clock.total)} · ${fmt(F.total)} ${de(F.total)}cuvinte · ${F.parts.length === 1 ? "fără capitole" : `${F.parts.length} ${de(F.parts.length)}${F.auto ? "părți, împărțite de laborator" : "capitole"}`}</p>${openNote(F)}
 <div id="sec-score">${secScoreF(doc, live)}</div>${h("Regulile numărate din text", "rules")}${h("De pus pe YouTube", "yt")}${S.coverUrl ? h("Coperta", "pack") : ""}${S.liveDoc === doc && S.liveFrames?.length ? `<h3>Cadrele din film</h3><div id="sec-frames">${secFrames(doc, live)}</div>` : ""}${FARA_NOTE}</article>`;
    return;
  }
  box.innerHTML = `<article class="card result" id="resCard" tabindex="-1">${live ? "" : switchHtml(doc) + lostBar(doc)}<div class="row" style="justify-content:space-between;align-items:baseline"><h2 style="margin:0">${esc(doc.title || doc.name)}</h2><span class="small">${live ? "<b>analiza rulează acum</b>" : "film lung"} · ${doc.draft ? (String(doc.day || "") > today() ? "ciornă, pentru" : "ciornă din") : "publicat"} ${esc(doc.day || "")}${A.at ? " · analizat " + esc(A.at) : ""}</span></div>
 <p class="small">${esc(fKindLabel(doc.kind))} · ${F.clock.real ? "" : "cam "}${mmss(F.clock.total)} · ${fmt(F.total)} ${de(F.total)}cuvinte · ${F.parts.length === 1 ? "fără capitole" : `${F.parts.length} ${de(F.parts.length)}${F.auto ? "părți, împărțite de laborator" : "capitole"}`}</p>${linksHtml(doc)}
 ${live ? stepsHtml(A, STEPS_F) : oldBar(doc) + saveNote(A, doc) + openNote(F) + retryBarF(doc)}
 ${live || isObj(A.open) || isObj(A.state?.open) ? h("Deschiderea și finalul", "open") : ""}
 ${
   ready
     ? `${h("Textul îmbunătățit", "rewrite")}${h("Ce mai rămâne de văzut", "advice")}${h("Faptele de verificat", "facts")}${h("Titlul și coperta", "pack")}
 <div class="folds">${fold("psych", "Psihologia, lege cu lege", psy.length ? `${adV(has("da"), "una lucrează", "lucrează")}, ${adV(has("nu"), "una lipsește", "lipsesc")}` : "")}${fold("map", "Harta filmului", "")}${fold("panel", crowd, isObj(A.panel) ? `${A.panel.click} din ${A.panel.n} ar apăsa pe el` : "")}${fold("acum", "Dacă păstrezi filmul cum e", failed ? adV(failed, "o regulă care nu trece", "reguli care nu trec") : "", `<div id="sec-score">${secScoreF(doc, live)}</div>${part("rules")}`)}${fold("yt", "De pus pe YouTube", "")}${fold("real", "După ce îl publici: cifrele", "")}${fold("learn", "Ce am învățat din filmele tale", "")}`
     : `<div id="sec-score">${secScoreF(doc, live)}</div>
 ${h("Ce să schimbi întâi", "advice")}${h("Harta filmului", "map")}${h("Textul îmbunătățit", "rewrite")}${h("Titlul și coperta", "pack")}${h("Faptele de verificat", "facts")}${h("Psihologia, lege cu lege", "psych")}${h('100 de spectatori <span class="tag sim">simulați, nu oameni reali</span>', "panel")}${h("Regulile pentru filme lungi", "rules")}${h("De pus pe YouTube", "yt")}${h("După ce îl publici", "real")}${h("Ce am învățat din filmele tale", "learn")}`
 }
 ${doc.contactSheet || doc.seen || (live && S.liveFrames?.length) ? `<details><summary>Ce a văzut în film</summary><div id="sec-seen">${secSeenF(doc, live)}</div><div id="sec-frames">${secFrames(doc, live)}</div></details>` : ""}
 ${!live && isObj(A.state) ? `<details><summary>Cum a lucrat (pașii)</summary>${stepsHtml(A, STEPS_F)}</details>` : ""}${oldBox(doc, live)}${ready ? "</div>" : ""}</article>`;
}
/* curba spectatorilor simulați și, dacă există, cea adevărată */
function drawFilm(svg, doc) {
  const P = doc.analysis?.panel;
  if (!isObj(P) || !Array.isArray(P.curve) || !P.curve.length) return;
  const W = svg.clientWidth || 500,
    H = svg.clientHeight || 170,
    D = fnum(P.min) || P.curve.at(-1)[0] || 1;
  const pl = 34,
    pr = 8,
    pt = 10,
    pb = 24;
  const x = (t) => pl + (W - pl - pr) * Math.min(1, t / D),
    y = (v) => pt + (H - pt - pb) * (1 - Math.min(1, v));
  let g = "";
  for (const v of [0, 0.5, 1])
    g += `<line x1="${pl}" x2="${W - pr}" y1="${y(v)}" y2="${y(v)}" stroke="var(--line)"/><text x="${pl - 4}" y="${y(v) + 4}" text-anchor="end" font-size="11" fill="var(--ink3)">${v * 100}</text>`;
  g += `<polyline fill="none" stroke="var(--acc)" stroke-width="2.5" points="${P.curve
    .filter((p) => fnum(p?.[1]) != null)
    .map(([t, v]) => x(t) + "," + y(v))
    .join(
      " ",
    )}"/><text x="${W - pr}" y="${pt + 12}" text-anchor="end" font-size="12" fill="var(--accink)">spectatori simulați</text>`;
  const R = parseCurveF(realF(doc).curve);
  if (R.length > 1) {
    const k = (D * 60) / (fx(doc).clock.total || D * 60);
    g += `<polyline fill="none" stroke="var(--ink)" stroke-width="2" points="${R.map(([t, v]) => x((t * k) / 60) + "," + y(v / 100)).join(" ")}"/><text x="${W - pr}" y="${pt + 28}" text-anchor="end" font-size="12" fill="var(--ink)">YouTube, real</text>`;
  }
  g += `<text x="${pl}" y="${H - 6}" font-size="11" fill="var(--ink3)">0:00</text><text x="${W - pr}" y="${H - 6}" text-anchor="end" font-size="11" fill="var(--ink3)">${mmss(D * 60)}</text>`;
  svg.innerHTML = g;
}
const roF = new ResizeObserver((es) => {
  for (const e of es) {
    const d = shownFilm(e.target.dataset.slug);
    if (d) drawFilm(e.target, d);
  }
});
function filmCurves() {
  document.querySelectorAll("svg.pf").forEach((s) => {
    if (!s.dataset.ro) {
      s.dataset.ro = 1;
      roF.observe(s);
    }
  });
}
/* ---------- filmul lung: formularul, rularea, salvarea, istoricul ---------- */
const FMTS = ["clip", "film", "ad"];
const fmtNow = () => {
  const v = document.querySelector("input[name=fmt]:checked")?.value;
  return FMTS.includes(v) ? v : "clip";
};
const webRow = () => {
  const r = $("#webRow");
  if (r) r.hidden = !(fmtNow() === "film" && S.imgLim?.webSearch);
};
/* la o ciornă data e azi; la ceva deja postat o scrie omul, ca să nu intre în istoric cu o zi greșită */
function dayFill() {
  if (!S.dayTouched) $("#nDay").value = $("#nPosted").checked ? "" : today();
}
function setFmt(v, keep) {
  const r = document.querySelector(`input[name=fmt][value=${FMTS.includes(v) ? v : "clip"}]`);
  if (r && !r.checked) r.checked = true;
  document.querySelectorAll("#newBox [data-fmt]").forEach((e) => {
    e.hidden = !e.dataset.fmt.split(" ").includes(v);
  });
  const vq = v === "clip" && !!(S.mcp && S.canEdit);
  $("#vqRow").hidden = !vq;
  $("#vqNote").hidden = !vq;
  if (!S.postedTouched) $("#nPosted").checked = v === "clip";
  dayFill();
  adDayBox();
  $("#nTitle").placeholder =
    { film: "de ex. De ce a dispărut lacul", ad: "de ex. Rucsac, reclama de iarnă" }[v] ||
    "de ex. Frunza";
  $("#nLinks").placeholder =
    v === "film" ? "https://www.youtube.com/watch?v=…" : "https://www.tiktok.com/@…/video/…";
  webRow();
  if (v === "ad") adForm();
  if (keep)
    try {
      localStorage.setItem("lab-fmt", v);
    } catch {}
}
document
  .querySelectorAll("input[name=fmt]")
  .forEach((r) => r.addEventListener("change", () => setFmt(fmtNow(), true)));
$("#nPosted").addEventListener("change", () => {
  S.postedTouched = true;
  dayFill();
});
$("#nDay").addEventListener("input", () => {
  S.dayTouched = !!$("#nDay").value;
});
{
  let f = "clip";
  try {
    f = localStorage.getItem("lab-fmt") === "film" ? "film" : "clip";
  } catch {}
  setFmt(f);
}
/* cadrele unui film: des în primul minut, apoi rar, până la capăt */
function filmFrameTimes(dur) {
  const t = [0.3, 1.5, 3];
  for (let x = 5; x < 30 && x < dur - 0.3; x += 2.5) t.push(x);
  for (let x = 30; x < 60 && x < dur - 0.3; x += 5) t.push(x);
  const left = 44 - t.length;
  if (dur > 70)
    for (let i = 0; i < left; i++)
      t.push(Math.round((60 + ((dur - 62) * (i + 0.5)) / left) * 10) / 10);
  return t.filter((x) => x < dur - 0.2);
}
async function coverPack(file) {
  const bm = await createImageBitmap(file);
  const w0 = bm.width,
    h0 = bm.height;
  const mk = (w, h, q) => {
    const cv = document.createElement("canvas");
    cv.width = w;
    cv.height = h;
    const k = Math.max(w / w0, h / h0);
    cv.getContext("2d").drawImage(bm, (w - w0 * k) / 2, (h - h0 * k) / 2, w0 * k, h0 * k);
    return new Promise((r) => cv.toBlob(r, "image/jpeg", q));
  };
  const k = Math.min(1, 1280 / w0, 1280 / h0);
  const big = await mk(Math.max(1, Math.round(w0 * k)), Math.max(1, Math.round(h0 * k)), 0.88),
    small = await mk(168, 94, 0.9);
  bm.close?.();
  if (!big || !small) throw new Error("imaginea nu se poate citi");
  return { big, small, size: [w0, h0] };
}
const coverFor = (c, lim) => {
  if (!c || !lim?.images) return null;
  const n = Math.max(1, Math.floor(fnum(lim.images.maxCount) || 1)),
    b = fnum(lim.images.maxInputBytes) || 4e6;
  const L = [c.big, c.small].filter((x) => x && x.size <= b).slice(0, n);
  return L.length ? { blobs: L } : null;
};
const trimPack = (pack, lim) => {
  if (!pack || !lim?.images) return null;
  const n = Math.max(1, Math.floor(fnum(lim.images.maxCount) || 1)),
    b = fnum(lim.images.maxInputBytes) || 4e6;
  const keep = pack.blobs.filter((x) => x.size <= b).slice(0, n);
  if (!keep.length) return null;
  return keep.length < pack.blobs.length
    ? {
        ...pack,
        blobs: keep,
        frames: 0,
        part: keep.length,
        note:
          pack.note +
          ` Aici primești doar ${keep.length === 1 ? "prima" : "primele " + keep.length} dintre aceste imagini (atât încap acum).`,
      }
    : pack;
};
const toTop = () => {
  $("#resCard")?.focus({ preventScroll: true });
  $("#resultBox").scrollIntoView({
    behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth",
    block: "start",
  });
};
const oldId = (slug, A) =>
  slug +
  "-" +
  String(A.atISO || Date.now())
    .replace(/[^0-9]/g, "")
    .slice(0, 14);
/* Înainte ca un film să fie scris peste, ce avea se pune la „Analize mai vechi”: analiza, chiar oprită la jumătate, cu scriptul și datele ei. Întoarce false dacă n-avea niciun rezultat de păstrat. */
const KEEP_F = [
  "title",
  "kind",
  "keyword",
  "dur",
  "durSrc",
  "seen",
  "cover",
  "coverSize",
  "contactSheet",
  "sentences",
  "words",
];
async function keepOld(slug, o) {
  const A = o.analysis;
  if (!isObj(A) || !RUN_F.some((k) => leftF(A, k))) return false;
  /* o reanaliză oprită din start are doar copii ale celei dinainte: dacă aceea e deja păstrată, e de ajuns */
  if (A.rerunOf && !RUN_F.some((k) => gotF(A, k))) {
    const was = await S.db.doc("analyses/" + oldId(slug, { atISO: A.rerunOf })).get();
    if (was.exists) return true;
  }
  await S.db.doc("analyses/" + oldId(slug, A)).set({
    slug,
    format: "film",
    at: A.at || "",
    atISO: A.atISO || "",
    analysis: A,
    raw: o.raw || "",
    input: Object.fromEntries(KEEP_F.map((k) => [k, o[k] ?? null])),
    savedAt: new Date().toISOString(),
  });
  return true;
}
const whyF = (err) => err?.message || err?.code || "n-a mers";
/* salvarea pe parcurs se vede la pași: dacă pică, omul nu închide pagina crezând că e în siguranță */
const midSave = (ctx, err) =>
  ctx.st(
    "save",
    "wait",
    err
      ? `nu pot salva pe parcurs (${whyF(err)}); încerc din nou la sfârșit, deci nu închide pagina`
      : "salvat până aici",
  );
/* o salvare picată: ce rămâne doar pe ecran și ce e totuși salvat */
const notSaved = (err, rest) =>
  `nu s-a salvat: ${whyF(err)}. Rezultatul întreg rămâne doar pe ecran, până reîncarci pagina sau pornești altă analiză.${rest ? " " + rest : ""}`;
const HALF_OK =
    "Ce era gata înainte de ultimul pas e salvat: după reîncărcare îl găsești aici și poți continua.",
  PART_OK =
    "E salvată doar partea de la început: după reîncărcare o găsești aici și poți continua de acolo.",
  OLD_OK = "În laborator a rămas analiza dinainte.";
const newA = (x) => ({
  at: new Date().toLocaleString("ro-RO"),
  atISO: new Date().toISOString(),
  version: FV,
  state: {},
  ...x,
});
async function submitFilm() {
  if ((S.db && !S.canEdit) || S.running) return;
  S.running = true;
  const btn = $("#bGo"),
    note = $("#goNote");
  btn.disabled = true;
  const stop = (m) => {
    note.textContent = m;
    S.running = false;
    btn.disabled = false;
  };
  dayFill();
  const title = $("#nTitle").value.trim(),
    day = $("#nDay").value || today(),
    kind = $("#nFKind").value,
    raw = normText($("#nScript").value).trim(),
    posted = $("#nPosted").checked,
    keyword = $("#nKeyword").value.trim(),
    file = $("#nVideo").files[0],
    cov = $("#nCover").files[0],
    typed = parseDur($("#nDur").value),
    lk = parseLinks($("#nLinks").value);
  if (Number.isNaN(typed)) return stop("Durata se scrie minute:secunde, de exemplu 22:30.");
  if (lk.bad.length)
    return stop(
      "Linkul nu e bun (trebuie să înceapă cu https:// și să fie de pe YouTube sau altă rețea): " +
        lk.bad.join(" "),
    );
  if (cov && !/^image\/(jpeg|png|webp|heic|heif|avif)$/.test(cov.type))
    return stop("Coperta trebuie să fie o poză JPG, PNG sau WebP.");
  if (!raw) return stop("Lipește scriptul filmului.");
  const F0 = parseFilm(raw);
  if (!F0.n) return stop("N-am găsit nicio propoziție în text.");
  const est = filmClock(F0).est;
  if (F0.total > 12000)
    return stop(
      `Scriptul are ${fmt(F0.total)} de cuvinte, adică peste 80 de minute. Împarte-l în două și analizează-le pe rând.`,
    );
  if (typed && (typed < est * 0.4 || typed > est * 3))
    return stop(
      `Scriptul are cam ${mmss(est)} de vorbit, iar durata scrisă e ${mmss(typed)}. Verifică durata (minute:secunde) sau las-o goală.`,
    );
  note.textContent = "";
  const slug = filmSlug(title, day);
  const doc = {
    slug,
    format: "film",
    name: title,
    title,
    day,
    kind,
    source: "app",
    raw,
    words: F0.total,
    sentences: F0.n,
    links: lk.ok,
    real: {},
    ...(posted ? {} : { draft: true }),
    ...(keyword ? { keyword } : {}),
    ...(typed ? { dur: typed, durSrc: "scrisă" } : {}),
    web: !!$("#nWeb").checked,
    analysis: newA(),
  };
  const A = doc.analysis;
  S.liveDoc = doc;
  S.liveFrames = [];
  S.pick = null;
  S.ffDirty = null;
  S.unsaved = null;
  S.flash = null;
  S.oldDoc = null;
  S.coverUrl = cov ? URL.createObjectURL(cov) : null;
  if (S.packs) delete S.packs[slug];
  S.newBoxTouched = true;
  $("#newBox").open = false;
  let saved = false,
    cp = null,
    ctx = mkCtxF(doc, {});
  renderResult(doc, true);
  toTop();
  try {
    let lim = null;
    try {
      lim = S.sample ? await S.sample.limits() : null;
    } catch {}
    if (cov)
      try {
        cp = await coverPack(cov);
        doc.coverSize = cp.size;
      } catch (err) {
        cp = null;
        if (S.coverUrl) URL.revokeObjectURL(S.coverUrl);
        S.coverUrl = null;
        note.textContent = "Coperta nu s-a putut citi, deci merg fără ea.";
      }
    let fr = null,
      pack = null;
    if (file) {
      ctx.st("frames", "run", "se deschide filmul…");
      try {
        fr = await extractFrames(
          file,
          ctx.F,
          (f, i, n) => {
            if (f) S.liveFrames.push(f);
            ctx.st("frames", "run", `${i + 1} din ${n} de cadre`);
          },
          { times: filmFrameTimes, w: 480, lab: mmss },
        );
        const fits = fr.dur >= est * 0.4 && fr.dur <= est * 3;
        if (fits) {
          doc.dur = fr.dur;
          doc.durSrc = "video";
          ctx.sync();
        }
        if (!fr.frames.length)
          throw new Error("n-am putut scoate niciun cadru din film în acest browser");
        pack = await frameGrids(
          {
            ...fr,
            film: true,
            lab: mmss,
            how:
              "des în primul minut, apoi câte unul la " +
              Math.round((fr.dur - 62) / 24) +
              " de secunde, până la capăt",
          },
          lim,
        );
        if (pack) {
          S.packs = S.packs || {};
          S.packs[slug] = pack;
        }
        ctx.st(
          "frames",
          "ok",
          `${cadreN(fr.frames.length)} din ${mmss(fr.dur)}, mai dese în primul minut${pack ? `; Claude primește ${pack.frames === fr.frames.length ? "toate" : pack.frames + " dintre ele"}, în ${pack.blobs.length === 1 ? "o imagine" : pack.blobs.length + " imagini"}` : "; aici Claude nu poate primi imagini, deci judecă doar textul"}${fits ? "" : `. Atenție: videoul ține ${mmss(fr.dur)}, iar scriptul cam ${mmss(est)}; minutele le socotesc din script. Verifică dacă e filmul potrivit`}`,
        );
      } catch (err) {
        fr = null;
        ctx.st("frames", "err", err.message || "cadrele nu s-au putut scoate");
      }
    } else ctx.st("frames", "skip", "fără fișier video: se judecă scriptul");
    if (S.assets && (cp || fr)) {
      const m = A.state.frames?.m;
      if (fr) ctx.st("frames", "run", "se salvează cadrele…");
      if (cp)
        try {
          doc.cover = (await S.assets.upload(cp.big)).id;
        } catch {}
      if (fr) {
        try {
          const cs = await contactSheet(fr.frames);
          if (cs) doc.contactSheet = (await S.assets.upload(cs)).id;
        } catch {}
        if (pack)
          try {
            const ids = [];
            for (const b of pack.blobs) ids.push((await S.assets.upload(b)).id);
            doc.vision = { ids, frames: pack.frames, note: pack.note };
          } catch {}
        ctx.st("frames", "ok", m);
      }
    }
    let kept = "",
      ready = false,
      half = "";
    const old = async () => {
      const ex = await S.db.doc("films/" + slug).get();
      if (ex.exists) {
        const o = ex.data() || {};
        if (!o.draft) delete doc.draft;
        Object.assign(doc, { real: {}, ...othersOf(o, lk.ok) });
        if (!doc.cover && o.cover) {
          doc.cover = o.cover;
          if (o.coverSize) doc.coverSize = o.coverSize;
        }
        if (doc.dur == null && o.dur != null) {
          doc.dur = o.dur;
          doc.durSrc = o.durSrc || "scrisă";
        }
        if (await keepOld(slug, o)) kept = "; analiza dinainte e la „Analize mai vechi”";
      }
      ready = true;
    };
    let noOld = null;
    if (S.db)
      try {
        await old();
      } catch (err) {
        noOld = err;
      }
    ctx = mkCtxF(doc, { pack, cover: coverFor(cp, lim), web: !!(lim?.webSearch && doc.web) });
    ctx.webAsked = doc.web;
    if (noOld) midSave(ctx, noOld);
    const write = putFirst("films/" + slug, doc, lk.ok);
    if (ready)
      ctx.keep = saveLine(async (more) => {
        try {
          await write(halfFilm(doc, more));
          half = HALF_OK;
          midSave(ctx);
        } catch (err) {
          if (half) half = PART_OK;
          midSave(ctx, err);
        }
      });
    if (fr) renderResult(doc, true);
    await runFilm(ctx);
    ctx.st("save", "run");
    try {
      if (!S.db) throw { message: "baza de date nu e disponibilă" };
      if (!ready) await old();
      A.state.save = { s: "ok", m: "salvat" + kept };
      if (!fitFilm(doc)) {
        A.state.save = null;
        throw { message: "analiza e prea mare pentru baza de date" };
      }
      try {
        await write(doc);
      } catch (err) {
        A.state.save = null;
        throw err;
      }
      saved = true;
      setStep("save", "ok", A.state.save.m);
    } catch (err) {
      const was = (S.films || []).some((c) => c.slug === slug);
      ctx.st("save", "err", notSaved(err, half || (was ? OLD_OK : "")));
    }
  } catch (err) {
    ctx.st("save", "err", "analiza s-a oprit: " + (err?.message || err?.code || ""));
  } finally {
    S.running = false;
    btn.disabled = !!S.db && !S.canEdit;
    S.unsaved = saved ? null : doc;
    if (saved) S.films = (S.films || []).filter((c) => c.slug !== slug).concat([doc]);
    renderResult(doc, false);
    renderFilms();
  }
}
/* La o reanaliză, rezultatele dinainte țin locul până vin cele noi. Doar dacă laboratorul împarte textul în propoziții la fel ca atunci: altfel numerele lor ar arăta alte locuri, iar schimbările ar cădea peste ce n-au vrut să atingă. */
const sameSplit = (doc) => {
  const F = fx(doc),
    is = (was, now) => was == null || was === now;
  return is(doc.sentences, F.n) && is(doc.words, F.total);
};
const carryF = (A) => {
  const o = {};
  for (const k of [
    "rules",
    "map",
    "facts",
    "advice",
    "adviceAt",
    "adviceCut",
    "open",
    "rewrite",
    "pack",
    "panel",
  ])
    if (A[k] != null) o[k] = JSON.parse(JSON.stringify(A[k]));
  if (Array.isArray(o.rules))
    o.rules = o.rules.map((r) => (isObj(r) && r.by === "judge" ? { ...r, was: 1 } : r));
  return o;
};
/* reluarea: doar ce a picat, plus sfaturile și textul care se făcuseră fără un pas venit abia acum; sau tot filmul */
async function rerunFilm(src, mode) {
  S.running = true;
  S.noCache = true;
  S.flash = null;
  S.oldDoc = null;
  const btn = $("#bGo");
  if (btn) btn.disabled = true;
  const doc = JSON.parse(JSON.stringify(src));
  delete doc.id;
  const old = isObj(src.analysis) ? JSON.parse(JSON.stringify(src.analysis)) : null;
  const all = mode === "all" || !old || fx(src).stale;
  const A = all
    ? newA(old ? { rerunOf: old.atISO || "?", ...(sameSplit(src) ? carryF(old) : {}) } : {})
    : { ...old, state: isObj(old.state) ? old.state : {} };
  if (all && isObj(old?.state?.frames)) A.state.frames = old.state.frames;
  takeSrc(A);
  doc.analysis = A;
  S.liveDoc = doc;
  S.liveFrames = [];
  S.coverUrl = null;
  S.ffDirty = null;
  S.pick = doc.slug;
  renderResult(doc, true);
  toTop();
  let ok = false,
    back = false,
    half = "",
    kept = false,
    ctx = mkCtxF(doc, {});
  try {
    let lim = null;
    try {
      lim = await S.sample.limits();
    } catch {}
    const pack = lim?.images ? trimPack(await packFromDoc(doc), lim) : null;
    let cover = null;
    if (doc.cover && lim?.images)
      try {
        const r = await fetch(pozaLa(doc.cover));
        if (r.ok) cover = coverFor(await coverPack(await r.blob()), lim);
      } catch {}
    const want = doc.web !== false;
    ctx = mkCtxF(doc, { pack, cover, web: !!(lim?.webSearch && want) });
    ctx.webAsked = want;
    if (!ctx.F.n)
      throw { back: true, message: "Filmul nu are un script salvat, deci n-am ce analiza." };
    doc.sentences = ctx.F.n;
    doc.words = ctx.F.total;
    if (all && old)
      try {
        kept = await keepOld(doc.slug, { ...src, analysis: old });
      } catch (err) {
        throw {
          back: true,
          message: `Analiza n-a pornit: cea dinainte nu s-a putut pune la „Analize mai vechi” (${whyF(err)}), iar peste ea nu scriu. A rămas cum era.`,
        };
      }
    /* o reanaliză scrie peste cea dinainte abia când are un pas reușit */
    const began = () => RUN_F.some((k) => A.state[k]?.s === "ok");
    ctx.keep = saveLine(async (more) => {
      if (all && old && !began()) return;
      try {
        const h = halfFilm(doc, more);
        /* reluarea unui pas nu face dintr-o analiză terminată una oprită la jumătate */
        if (!all && !old.partial) delete h.analysis.partial;
        await putWhole("films/" + doc.slug, {
          analysis: h.analysis,
          sentences: h.sentences,
          words: h.words,
          ...(h.seen ? { seen: h.seen } : {}),
        });
        half = HALF_OK;
        midSave(ctx);
      } catch (err) {
        if (half) half = PART_OK;
        midSave(ctx, err);
      }
    });
    if (all) {
      if (!A.state.frames) ctx.st("frames", "skip", "fără cadre salvate: se judecă scriptul");
      await runFilm(ctx);
      if (old) {
        if (!leftF(A, "psych") && old.psych && sameSplit(src)) A.psych = old.psych;
        if (!began())
          throw {
            back: true,
            message: `Claude n-a răspuns la niciun pas (${ctx.rl === "cancelled" ? "ai oprit-o tu" : ctx.rl ? "ai atins limita de folosire; încearcă mai târziu" : "legătura cu el nu merge acum"}), deci a rămas analiza dinainte.`,
          };
        for (const k of RUN_F) {
          const x = A.state[k];
          if (x?.s === "err" && leftF(A, k) && !gotF(A, k) && !/dinainte/.test(x.m))
            x.m += "; a rămas ce era dinainte";
        }
      }
    } else {
      const f = failedF(doc),
        has = (k) => f.includes(k);
      /* Ce s-a făcut fără un pas picat de tot se completează după ce vine pasul. Unul venit pe jumătate se termină singur, iar ce era gata rămâne cum e. */
      const gap = BASE_F.filter((k) => !gotF(A, k)),
        R = gotF(A, "rewrite") ? A.rewrite : null;
      if (R && !R.on) R.on = BASE_F.filter((k) => !gap.includes(k));
      if (!(A.rules || []).some((r) => r.by === "text")) stepRulesF(ctx);
      /* analizele mai vechi puneau aici și surse fără link, iar de aici ajungeau la sfaturi */
      webRule(ctx);
      await readFilm(ctx, has("map"), has("judge"));
      await ctx.keep();
      await Promise.all([
        has("psych")
          ? stepPsych(
              ctx,
              isObj(A.psych) && Array.isArray(A.psych.failed) && A.psych.failed.length
                ? A.psych.failed
                : null,
            )
          : 0,
        has("facts") ? stepFactsF(ctx) : 0,
      ]);
      await ctx.keep();
      if (has("advice") || gap.some((k) => k !== "advice" && gotF(A, k))) {
        await stepAdviceF(ctx);
        await ctx.keep();
      }
      /* deschiderea și finalul venite acum trec și ele pe la al doilea Claude, fără să se ceară din nou bucățile bune */
      if (has("open")) {
        await stepOpenF(ctx);
        await ctx.keep();
      }
      const late = R && BASE_F.some((k) => !R.on.includes(k) && gotF(A, k));
      /* bucățile rămase se caută după propoziții: o hartă venită acum le poate fi mutat */
      const left = R?.gaps
        ? restF(doc).flatMap((c, i) =>
            R.gaps.some(([a, b]) => c.from <= b && c.to >= a) ? [i] : [],
          )
        : R?.failed || [];
      await Promise.all([
        late
          ? stepRewriteF(ctx, null, true)
          : has("rewrite") || (R && openChecksF(A, ctx.F).length)
            ? stepRewriteF(ctx, R ? left : null)
            : 0,
        has("pack") ? stepPackF(ctx) : 0,
      ]);
      await ctx.keep();
      if (has("panel"))
        await stepPanelF(
          ctx,
          gotF(A, "panel") && A.panel.pers === PERS_VERSION && A.panel.missing?.length
            ? A.panel.missing
            : null,
        );
    }
    ctx.st("save", "run");
    delete A.partial;
    A.state.save = {
      s: "ok",
      m: !all
        ? "reluat și salvat"
        : `analiza nouă e salvată${kept ? "; cea dinainte e la „Analize mai vechi”" : ""}`,
    };
    if (!fitFilm(doc)) throw { message: "analiza e prea mare pentru baza de date" };
    const { sentences, words, seen } = doc;
    await putWhole("films/" + doc.slug, {
      analysis: A,
      sentences,
      words,
      ...(seen ? { seen } : {}),
    });
    ok = true;
    setStep("save", "ok", A.state.save.m);
  } catch (err) {
    if (err?.back) {
      back = true;
      S.flash = { slug: doc.slug, m: err.message };
    } else ctx.st("save", "err", notSaved(err, half || OLD_OK));
  } finally {
    S.running = false;
    S.noCache = false;
    if (btn) btn.disabled = !S.canEdit;
    if (ok || back)
      S.films = (S.films || []).map((c) =>
        c.slug === doc.slug ? (back ? src : { ...c, ...doc }) : c,
      );
    S.unsaved = ok || back ? null : doc;
    S.pick = ok || back ? doc.slug : null;
    renderResult(back ? src : doc, false);
    renderFilms();
  }
}
document.addEventListener("click", async (e) => {
  const b = e.target.closest("[data-copy-film],[data-use-film],[data-open]");
  if (!b) return;
  const busy = "Analiza rulează acum; încearcă după ce se termină.";
  if (b.dataset.open) {
    b.parentElement.querySelector("[data-wait]")?.remove();
    if (S.running) {
      b.insertAdjacentHTML("afterend", `<span class="small" data-wait>${busy}</span>`);
      return;
    }
    S.pick = b.dataset.open;
    S.ffDirty = null;
    S.flash = null;
    S.oldDoc = null;
    if (location.hash !== "#analiza") location.hash = "#analiza";
    route();
    renderResultBox();
    toTop();
    return;
  }
  const d = shownFilm(b.dataset.slug || b.dataset.useFilm);
  if (!d) return;
  const m = b.parentElement.querySelector("[data-copy-msg]");
  if (b.dataset.copyFilm) {
    const what = b.dataset.copyFilm,
      t =
        what === "yt"
          ? $("#ytText")?.textContent || ""
          : what === "piece"
            ? openPieceF(d, b.dataset.piece)
            : filmPlain(d),
      w = what === "text" ? copyWarn(d, t) : "";
    let say = "Copiat.";
    try {
      await navigator.clipboard.writeText(t);
    } catch {
      say = "Nu pot copia direct aici; selectează textul și copiază-l de mână.";
    }
    if (m) m.textContent = `${say} ${w}`.trim();
    return;
  }
  if (S.running) {
    if (m) m.textContent = busy;
    return;
  }
  setFmt("film");
  const nb = $("#newBox");
  nb.open = true;
  S.newBoxTouched = true;
  const text = filmPlain(d);
  $("#nScript").value = text;
  $("#nTitle").value = d.title || "";
  $("#nFKind").value = F_KINDS.some((k) => k[0] === d.kind) ? d.kind : "altul";
  $("#nKeyword").value = d.keyword || "";
  $("#nVideo").value = "";
  $("#nCover").value = "";
  $("#nDur").value = "";
  $("#nPosted").checked = false;
  S.postedTouched = true;
  $("#nDay").value = today();
  $("#goNote").textContent =
    `Textul nou e pus în formular, ca ciornă. Apasă „Pornește analiza” ca să-l verifici. ${copyWarn(d, text)}`.trim();
  nb.scrollIntoView({
    behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth",
    block: "start",
  });
});
/* vizualizările: „12.400”, „12,400”, „12 400”, „12,4 mii”, „1,2 mil” */
function readCount(t) {
  const m = String(t)
    .trim()
    .toLowerCase()
    .match(/^(\d[\d.,\s]*?)\s*(k|mii|mie|m|mil|milioane|milion)?\.?$/);
  if (!m) return null;
  let d = m[1].trim();
  const u = m[2];
  if (/^\d{1,3}([.,\s]\d{3})+$/.test(d)) d = d.replace(/[.,\s]/g, "");
  else if (!/^\d+$/.test(d)) {
    if (!u || !/^\d+[.,]\d+$/.test(d)) return null;
    d = d.replace(",", ".");
  }
  return Math.round(+d * (!u ? 1 : /^(k|mi)/.test(u) && !/^mil/.test(u) ? 1e3 : 1e6));
}
document.addEventListener("input", (e) => {
  const f = e.target.closest && e.target.closest("form.ff");
  if (!f) return;
  S.ffDirty = f.dataset.slug;
  S.ffTyped = { ...S.ffTyped, [f.dataset.slug]: Object.fromEntries(new FormData(f)) };
});
document.addEventListener("submit", async (e) => {
  const f = e.target.closest("form.ff");
  if (!f) return;
  e.preventDefault();
  const d = (S.films || []).find((x) => x.slug === f.dataset.slug);
  if (!d || !S.db) return;
  const m = f.querySelector("[data-msg]");
  const val = (n) => String(f.elements[n]?.value || "").trim();
  const R = {};
  for (const [n, l] of [
    ["views", "Vizualizări"],
    ["ctr", "Rata de clic"],
    ["r30", "La 0:30"],
    ["pct", "Procentul mediu"],
  ]) {
    const t = val(n);
    if (!t) continue;
    const x = n === "views" ? readCount(t) : fnum(t.replace("%", "").trim());
    if (x == null || x < 0 || (n === "ctr" && x > 100) || (n !== "views" && x > 300)) {
      m.textContent =
        n === "views"
          ? "Vizualizări: scrie numărul întreg, de exemplu 12.400 sau 12,4 mii."
          : `${l}: scrie un număr în procente.`;
      return;
    }
    R[n] = x;
  }
  const avg = parseDur(val("avg")),
    dur = parseDur(val("dur"));
  if (Number.isNaN(avg) || Number.isNaN(dur)) {
    m.textContent = "Duratele se scriu minute:secunde, de exemplu 9:40.";
    return;
  }
  if (avg != null) R.avg = avg;
  const cv = val("curve");
  if (cv) {
    const got = parseCurveF(cv).length,
      want = new Set(cv.match(/\d{1,2}(?::\d{2}){1,2}/g) || []).size;
    if (!got || got < want) {
      m.textContent =
        (got ? `Am înțeles doar ${got} din ${want} ${de(want)}puncte din curbă. ` : "") +
        "Curba se scrie minut:secundă și procent, de exemplu 0:30 68, 2:00 55.";
      return;
    }
    R.curve = cv;
  }
  const lk = parseLinks(val("link"));
  if (lk.bad.length) {
    m.textContent = "Linkul trebuie să înceapă cu https:// și să fie de pe YouTube.";
    return;
  }
  const up = {
    real: { ...(isObj(d.real) && d.real.note ? { note: d.real.note } : {}), ...R, at: today() },
  };
  if (dur) {
    up.dur = dur;
    up.durSrc = "scrisă";
  }
  if (lk.ok.length) {
    const cur = (Array.isArray(d.links) ? d.links : []).filter(isObj);
    up.links = cur.concat(lk.ok.filter((l) => !cur.some((x) => x.url === l.url)));
  }
  if (Object.keys(R).length || lk.ok.length) up.draft = false;
  m.textContent = "Se salvează…";
  try {
    await S.db.doc("films/" + d.slug).update(up);
    S.films = S.films.map((x) => (x.slug === d.slug ? { ...x, ...up } : x));
    if (S.unsaved?.slug === d.slug) Object.assign(S.unsaved, up);
    S.ffDirty = null;
    if (S.ffTyped) delete S.ffTyped[d.slug];
    S.pick = d.slug;
    renderResultBox();
    renderFilms();
    $("#sec-real")?.scrollIntoView({ block: "nearest" });
  } catch (err) {
    m.textContent = "Nu s-a salvat: " + (err?.message || err?.code || "");
  }
});
function renderFilms() {
  const box = $("#histFilms");
  if (!box) return;
  const f = $("#hFilter").value;
  const show = f === "all" || f === "film";
  const L = (S.films || [])
    .filter(isObj)
    .slice()
    .sort((a, b) => String(b.day || "").localeCompare(String(a.day || "")) || byAt(a, b));
  if (!show || !L.length) {
    box.innerHTML = f === "film" ? '<div class="empty">Niciun film lung analizat încă.</div>' : "";
    return;
  }
  box.innerHTML =
    (f === "all" ? "<h3>Filme lungi</h3>" : "") +
    L.map((d) => {
      const A = isObj(d.analysis) ? d.analysis : {},
        R = realF(d);
      const nums = [
        ["vizualizări", R.views, ""],
        ["rata de clic", R.ctr, "%"],
        ["la 0:30", R.r30, "%"],
        ["privit în medie", R.pct, "%"],
      ].filter((x) => fnum(x[1]) != null);
      return `<article class="card clip"><div><div class="d">${esc(d.day || "zi necunoscută")}</div>${d.cover || d.contactSheet ? `<img src="${esc(pozaLa(d.cover || d.contactSheet))}" alt="" style="width:96px;border-radius:6px;margin-top:6px">` : ""}<div class="small">film lung</div></div><div><h3 style="margin-top:0">${esc(d.title || d.name || d.slug)}${d.draft ? ' <span class="tag">ciornă</span>' : ""}</h3><p class="small">${esc(fKindLabel(d.kind))} · ${esc(fmt(fnum(d.words)))} de cuvinte</p>${linksHtml(d)}${nums.length ? `<div class="nums">${nums.map(([l, v, u]) => `<span>${l} <b>${u ? n2(fnum(v)) : fmt(fnum(v))}${u}</b></span>`).join("")}</div>` : '<p class="small">Fără cifre de la YouTube încă.</p>'}${fnum(A.rulesTotal) ? `<div class="nums"><span>reguli <b>${esc(A.rulesPass)}/${esc(A.rulesTotal)}</b></span></div>` : ""}<div class="row" style="margin-top:8px"><button class="ghost" data-open="${esc(d.slug)}">Deschide analiza</button></div></div></article>`;
    }).join("");
}
/* analizele mai vechi ale aceluiași film sau clip: se citesc la cerere și se văd pe prima pagină, fără să se schimbe nimic */
document.addEventListener(
  "toggle",
  async (e) => {
    const d = e.target;
    if (!d.matches?.("details[data-old]") || !d.open || d.dataset.ready) return;
    d.dataset.ready = "1";
    const box = d.querySelector("[data-old-list]"),
      slug = d.dataset.old;
    const now = [...(S.films || []), ...S.ads, ...S.clips].find((c) => c.slug === slug)?.analysis
      ?.atISO;
    try {
      const c = S.db.collection("analyses");
      const s = await (c.where ? c.where("slug", "==", slug) : c).get();
      /* între timp poate s-a deschis altceva: lista venită târziu nu ia locul celei de acum */
      if (!d.isConnected) return;
      /* cea de pe ecran nu se arată și aici */
      const on = shownFilm(slug)?.analysis?.atISO || now;
      const L = s.docs
        .map((x) => ({ id: x.id, ...x.data() }))
        .filter((x) => x.slug === slug && isObj(x.analysis) && (!on || x.analysis.atISO !== on))
        .sort((a, b) =>
          String(b.atISO || b.savedAt || "").localeCompare(String(a.atISO || a.savedAt || "")),
        );
      S.oldList = { slug, L };
      box.innerHTML = L.length
        ? L.map(
            (x, i) =>
              `<div class="adv"><div class="row" style="justify-content:space-between"><span><b>${esc(x.at || String(x.savedAt || "").slice(0, 10) || "fără dată")}</b>${fnum(x.analysis.rulesTotal) ? ` · reguli ${esc(x.analysis.rulesPass)}/${esc(x.analysis.rulesTotal)}` : ""}${x.analysis.partial ? " · oprită la jumătate" : ""}</span><button class="ghost" data-old-open="${i}">Deschide</button></div></div>`,
          ).join("")
        : "Nu există o analiză mai veche.";
    } catch (err) {
      delete d.dataset.ready;
      box.textContent = "Nu s-au putut citi: " + (err?.message || err?.code || "");
    }
  },
  true,
);
document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-old-open],[data-old-close]");
  if (!b || S.running) return;
  if (b.dataset.oldOpen != null) {
    const x = S.oldList?.L?.[+b.dataset.oldOpen],
      slug = S.oldList?.slug,
      c = [...(S.films || []), ...S.ads, ...S.clips].find((c) => c.slug === slug);
    if (!x || !c) return;
    S.oldDoc = {
      ...c,
      ...(isObj(x.input) ? x.input : {}),
      ...(x.raw ? { raw: x.raw } : {}),
      ...(x.sheet !== undefined ? { sheet: x.sheet } : {}),
      ...(x.script ? { script: x.script } : {}),
      analysis: x.analysis,
      old: true,
      /* arhivele de până acum nu spun câte propoziții avea textul: nu se poate ști dacă numerele din ele mai sunt bune */
      ...(isFilm(c) && !isObj(x.input) ? { sentences: null, words: null } : {}),
    };
    S.pick = slug;
  } else S.oldDoc = null;
  /* cifrele scrise și nesalvate sunt ținute minte, deci nu mai țin pagina pe loc */
  S.ffDirty = null;
  renderResultBox();
  toTop();
});
