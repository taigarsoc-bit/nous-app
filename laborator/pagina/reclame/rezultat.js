/* ---------- reclame, produse, poze, pagini și orice altceva: rezultatul, pe prima pagină ---------- */
const pendR = (doc, k, live) => pend(isObj(doc.analysis) ? doc.analysis : {}, k, live);
const upFirst = (t) => String(t ?? "").replace(/^\p{Ll}/u, (c) => c.toUpperCase());
/* unde e propoziția: titlul mare se numără separat de text, cum îl vede omul; la Google, titlul 3 sau descrierea 2 */
function adAt(doc, p) {
  if (isSearch(doc.kind)) {
    const x = gRead(adText(doc)).all[p - 1];
    return x ? gAt(x) : `rândul ${p}`;
  }
  const heads = adSents(doc.head).length;
  return p <= heads ? "titlul mare" : `propoziția ${p - heads}`;
}
/* cum se numește în rezultat: la „altceva”, cu vorbele omului */
const adWhat = (doc) =>
  isAny(doc.kind) && txtOf(doc.what) ? cut(doc.what, 90) : rKindLabel(doc.kind);
const adTag = (t) =>
  /^(lege|regulă)/.test(t)
    ? "law"
    : /^(promisiune|spus)/.test(t)
      ? "bad"
      : /efect mic|cercet|asemănător|practic|orientare/.test(t)
        ? "semn"
        : /^studiu|ține/.test(t)
          ? "ok"
          : "";
/* se poate schimba de aici: nu e o analiză veche, iar omul are voie să scrie în bază */
const adMine = (doc) => !doc.old && !(S.db && !S.canEdit);
const adRulesOf = (doc) =>
  (Array.isArray(doc.analysis?.rules) ? doc.analysis.rules : []).filter(
    (r) => isObj(r) && R_META[r.id],
  );

/* ---------- ce nu e voie sau poate costa ---------- */
const adStops = (doc) => adRulesOf(doc).filter((r) => r.stop && !r.ok && adCounts(r));
/* Sfatul care repară chiar lucrul ăsta se arată lângă regula lui, nu încă o dată mai jos. */
function adFixes(doc) {
  const L = Array.isArray(doc.analysis?.advice) ? doc.analysis.advice.filter(isObj) : [];
  return new Map(
    adStops(doc)
      .map((r) => [r.id, L.find((a) => a.on === r.id)])
      .filter(([, a]) => a),
  );
}
/* bifa uitată în formular se pune chiar aici, fără o analiză nouă */
function adTickHtml(doc, k, live) {
  if (live || !adMine(doc)) return "";
  return `<label class="tick"><input type="checkbox" data-ad-tick="${esc(k)}" data-slug="${esc(doc.slug)}"><span>${esc(rConfirm(k, doc.kind))}.</span></label>`;
}
/* reparația din tabel apare doar dacă nu există deja o propoziție gata scrisă */
function adStopItem(doc, r, { fix, mixed, live }) {
  const M = rMeta(r.id, doc.kind),
    judged = M.by === "judecat" && !r.num,
    more = adFix(r, doc.kind),
    k = live ? null : adTick(doc, r.id),
    ev = adLaw(r, doc.kind).ev;
  return `<li><b>${esc(M.bad)}</b>${mixed && ev !== "lege" ? ` <span class="tag">${esc(ev)}</span>` : ""}<div>${esc(upFirst(adDot(r.detail)))}${judged ? ' <span class="small">(citit de Claude)</span>' : ""}</div>${fix?.rewrite ? `<div><b>Mai bine:</b> ${esc(fix.rewrite)}</div>` : more ? `<div>${esc(more)}</div>` : ""}${k ? adTickHtml(doc, k, live) : ""}</li>`;
}
/* ce mai pică la varianta nouă așa cum ajunge la oameni: cu răspunsurile puse în ea și cu ce scrie pe poze */
function adLeft(doc) {
  const R = doc.analysis?.rewrite,
    x = adPieces(R)[0],
    onImage = adOnPhotos(doc);
  return x ? adScore(doc, { ...(x === R.main ? adFilled(doc) : x), onImage }).left : null;
}
/* Spus liniștit: ce e, cum se repară și dacă varianta nouă l-a rezolvat deja. */
function adStopBox(doc, live) {
  const bad = adStops(doc),
    n = bad.length,
    next = live ? null : adLeft(doc),
    /* se spune doar despre ce se poate număra din nou; ce judecă Claude nu s-a citit și în varianta nouă, iar ce ține de toată
       pagina (livrarea, returul, firma) nu se numără în bucata scrisă aici */
    done =
      !!next &&
      !next.some((r) => r.stop) &&
      bad.every((r) => adHere(doc, r.id) && (rMeta(r.id, doc.kind).by !== "judecat" || r.num)),
    law = bad.filter((r) => adLaw(r, doc.kind).ev === "lege").length,
    mixed = law > 0 && law < n,
    from = mixed ? "lege sau de regula platformei" : law ? "lege" : "regula platformei",
    fixes = adFixes(doc),
    why = isAny(doc.kind)
      ? `Dacă vinzi ceva, legea nu${n === 1 ? "-l" : " le"} lasă. Dacă nu vinzi nimic, tot îl ${n === 1 ? "poate" : "pot"} păcăli sau apăsa pe om.`
      : `${n === 1 ? "Ține" : "Țin"} de ${from}${law ? ", deci poți lua amendă" : ""}.`;
  return `<div class="gate ask"><h3>De schimbat în varianta ta: ${adN(n, "un lucru", "lucruri")}</h3><p class="small">${done ? `În varianta nouă ${n === 1 ? "e deja rezolvat" : "sunt deja rezolvate"}. ` : ""}${why} E o listă de verificat, nu sfat juridic.</p><ol>${bad.map((r) => adStopItem(doc, r, { fix: fixes.get(r.id), mixed, live })).join("")}</ol></div>`;
}
/* Ce știe doar omul. Nu e o greșeală cât timp n-a răspuns, dar fără răspuns nu se publică. */
function adToTick(doc) {
  /* aceeași bifă nu se cere de două ori: nici la ce e de schimbat și aici, nici la două reguli */
  const seen = new Set(
    adStops(doc)
      .map((r) => adTick(doc, r.id))
      .filter(Boolean),
  );
  return adRulesOf(doc).filter((r) => r.asks && !seen.has(r.asks) && !!seen.add(r.asks));
}
function secAsks(doc, live) {
  const L = live ? [] : adToTick(doc);
  if (!L.length) return "";
  const why = (r) =>
    r.asks === "oameni" && doc.analysis?.look?.people
      ? "Se vede un om în imagine. Un om făcut cu AI nu se dă drept client."
      : adQuoted(r.detail)
        ? `Ai scris ${adQuoted(r.detail)}.`
        : "";
  const row = (r) =>
    `${why(r) ? `<div class="small">${esc(why(r))}</div>` : ""}${adTickHtml(doc, r.asks, live) || `<div>${esc(rConfirm(r.asks, doc.kind))}.</div>`}`;
  return `<div class="gate ask"><b>${L.length === 1 ? "Un lucru îl știi" : `${L.length} ${de(L.length)}lucruri le știi`} doar tu. Bifează ce e adevărat:</b>${L.map(row).join("")}<div class="small">Ce nu e adevărat lași nebifat și scoți din text.</div></div>`;
}
function secGate(doc, live) {
  const law = adRulesOf(doc).filter((r) => r.stop && !r.na),
    open = law.filter((r) => r.un);
  if (adStops(doc).length) return adStopBox(doc, live);
  /* cât timp nu s-au citit toate, nu spun că e în regulă */
  if (live || !law.length) return "";
  if (open.length)
    return `<div class="gate ask"><b>Din ce s-a putut verifica, ${rTalk(doc.kind).free}.</b><div>N-au fost verificate: ${esc(open.map((r) => rMeta(r.id, doc.kind).name).join("; "))}.${FARA() ? ` Uită-te tu la ele ${rTalk(doc.kind).before}.` : ""}</div></div>`;
  if (adToTick(doc).length) return "";
  return `<div class="gate good"><b>${isAny(doc.kind) ? "N-am găsit nimic care să-l păcălească sau să-l apese pe om." : "Nu încalcă nicio regulă de lege sau de platformă dintre cele pe care le verificăm aici."}</b><div class="small">E o listă de verificat, nu sfat juridic.</div></div>`;
}
function secScoreR(doc, live) {
  const A = isObj(doc.analysis) ? doc.analysis : {};
  if (!Array.isArray(A.rules)) return pendR(doc, "rules", live);
  const R = adRulesOf(doc),
    na = R.filter((r) => r.na).length,
    un = R.filter((r) => r.un).length,
    asks = R.filter((r) => r.asks).length;
  if (!A.rulesTotal) return `<p class="small">Nicio regulă nu s-a putut verifica încă.</p>`;
  const more = [
    na ? adV(na, "una nu se potrivește aici", "nu se potrivesc aici") : "",
    un ? adV(un, "una n-a putut fi verificată", "n-au putut fi verificate") : "",
    asks ? adV(asks, "una așteaptă răspunsul tău", "așteaptă răspunsul tău") : "",
  ].filter(Boolean);
  return `<div class="meters"><div class="meter"><div class="lab">Reguli trecute</div><div class="big">${esc(A.rulesPass)} din ${esc(A.rulesTotal)}</div><div class="bar"><i style="width:${Math.round((A.rulesPass / A.rulesTotal) * 100)}%"></i></div><div class="small">${more.length ? `Nu intră la socoteală: ${more.join("; ")}. ` : ""}${rTalk(doc.kind).score}</div></div></div>`;
}

/* ---------- ce repari întâi ---------- */
const adviceR = (doc) => (a, i) =>
  `<div class="adv"><div class="row"><b>${i + 1}. ${esc(a.what)}</b><span class="tag ${adTag(a.evidence)}">${esc(a.evidence)}</span></div>${a.original ? `<div class="small">Acum, ${esc(adAt(doc, a.sentence))}:</div><div class="o">${esc(a.original)}</div>` : ""}${a.rewrite ? `<div class="small">Mai bine:</div><div class="r">${esc(a.rewrite)}</div>` : ""}${a.why ? `<div class="small">${esc(a.why)}</div>` : ""}</div>`;
function secAdviceR(doc, live) {
  const all = Array.isArray(doc.analysis?.advice) ? doc.analysis.advice.filter(isObj) : null;
  if (!all) return pendR(doc, "advice", live);
  if (!all.length) return "<p>Claude n-a găsit nimic de reparat.</p>";
  /* fără ce e spus deja în „De schimbat în varianta ta” și fără regulile rezolvate între timp printr-o bifă */
  const said = new Set(adFixes(doc).values()),
    solved = new Set(
      adRulesOf(doc)
        .filter((r) => r.ok)
        .map((r) => r.id),
    ),
    L = all.filter((a) => !said.has(a) && !solved.has(a.on)).map(adviceR(doc));
  if (!L.length)
    return `<p>${said.size ? "Nimic în plus față de ce scrie mai sus." : "Ce era de reparat ai rezolvat."}</p>`;
  return (
    L.slice(0, 3).join("") +
    (L.length > 3
      ? `<details><summary>Încă ${L.length - 3}</summary>${L.slice(3).join("")}</details>`
      : "")
  );
}

/* ---------- varianta nouă ---------- */
/* locurile de completat și cele de verificat se văd în text */
function adMarked(text, plus) {
  const find = (plus || [])
    .map((x) => x.t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
    .concat("\\[\\s*de (?:completat|verificat)[^\\]]*\\]");
  let out = "",
    at = 0;
  for (const m of String(text).matchAll(new RegExp(find.join("|"), "gi"))) {
    out += `${esc(text.slice(at, m.index))}<mark>${esc(m[0])}</mark>`;
    at = m.index + m[0].length;
  }
  return (out + esc(String(text).slice(at))).replace(/\n/g, "<br>");
}
const adGaps = (x) => (adWholePiece(x).match(R_GAP) || []).length;
/* ce mai are omul de făcut la o variantă înainte s-o publice */
const adOpen = (x) => {
  const gaps = adGaps(x),
    plus = x.plus?.length || 0;
  return [
    gaps ? adN(gaps, "un loc de completat", "locuri de completat") : "",
    plus ? adN(plus, "un lucru de verificat", "lucruri de verificat") : "",
  ]
    .filter(Boolean)
    .join(" și ");
};
function adPieceText(doc, x) {
  const page = R_PAGES.includes(doc.kind),
    say = (t) => adMarked(t, x.plus),
    /* analizele de dinainte aveau butonul la capătul descrierii */
    [top, below] = page && x.idea ? x.body.split(/\n\n([^]*)/) : [x.body],
    act = !x.act
      ? ""
      : page
        ? `<p><span class="pbtn">${say(x.act)}</span></p>`
        : `<p><b>${say(x.act)}</b></p>`;
  return `<div class="newscript ad">${x.head ? `<p class="ph">${say(x.head)}</p>` : ""}<p>${say(top)}</p>${act}${below ? `<p class="small">Mai jos pe pagină:</p><p>${say(below)}</p>` : ""}</div>`;
}
/* legea din spatele unei variante: cea a primei lovituri; la analizele de dinainte, cea numită de Claude */
const adPieceLaw = (x) => (x.hits || []).map(hitLaw).find(Boolean) || atlasById.get(x.law) || null;
function adPiece(doc, own, i) {
  const R = doc.analysis.rewrite,
    x = own === R.main ? adFilled(doc) : own,
    law = R.cap?.length && !i ? null : adPieceLaw(x),
    plus = x.plus || [],
    todo = adOpen(x),
    slug = `data-slug="${esc(doc.slug)}"`;
  const left = (x.score?.left || []).filter((r) => R_META[r.id]),
    stops = left.filter((r) => r.stop),
    asks = (x.score?.asks || []).filter((k) => R_CONFIRM[k]),
    said = (list) => esc(list.map((r) => rMeta(r.id, doc.kind).bad).join("; "));
  const notes = [
    x.score && R.before
      ? `Din regulile numărate din text, trece ${esc(x.score.pass)} din ${esc(x.score.total)}; textul tău, ${esc(R.before.pass)} din ${esc(R.before.total)}.${left.length > stops.length ? ` Mai e de reparat: ${said(left.filter((r) => !r.stop)).toLowerCase()}.` : ""}`
      : "",
    law
      ? `Se sprijină pe o lege din atlas: <a href="#lege-${esc(law.id)}">${esc(law.title)}</a> <span class="${stOf(law)[1]}">${esc(stOf(law)[0])}</span>`
      : "",
  ].filter(Boolean);
  const title = x.set
    ? `${upFirst(gMany("t", x.set.t.length))} și ${gMany("d", x.set.d.length)}`
    : x.idea
      ? `Ideea: ${x.idea}`
      : i
        ? upFirst(x.angle || "Altă variantă")
        : "Varianta îmbunătățită";
  return `<div class="piece"><div class="row"><b>${esc(title)}</b>${todo ? `<span class="tag semn">${esc(todo)}</span>` : ""}</div>${x.why ? `<p class="small">${esc(x.why)}</p>` : ""}${x.set ? gSetHtml(x) : adPieceText(doc, x)}
 ${plus.length ? `<div class="gate ask"><b>N-ai scris nicăieri asta. E adevărat?</b><ul>${plus.map((y) => `<li>„${esc(y.t)}”${y.w ? `: ${esc(y.w)}` : ""}</li>`).join("")}</ul><div class="small">Dacă nu e, șterge ${x.set ? "rândul" : "propoziția din text"}.</div></div>` : ""}
 ${stops.length ? `<div class="gate ask"><b>${rTalk(doc.kind).nor}</b><ul>${stops.map((r) => `<li>${said([r])}: ${esc(adDot(r.detail))}</li>`).join("")}</ul></div>` : ""}
 ${asks.length ? `<div class="gate ask"><b>Repetă ceva ce n-ai confirmat încă.</b><ul>${asks.map((k) => `<li>${esc(rConfirm(k, doc.kind))}?</li>`).join("")}</ul><div class="small">Dacă e adevărat, bifează ${R.due || x.idea || x.set ? "mai jos" : "mai sus"}. Altfel, scoate din text.</div></div>` : ""}
 <div class="row"><button class="ghost" data-ad-copy="${i}" ${slug}>Copiază</button>${adMine(doc) ? `<button class="ghost" data-ad-use="${i}" ${slug}>Verifică varianta</button>` : ""}<span class="small" data-copy-msg role="status"></span></div>
 ${notes.map((t) => `<p class="small">${t}</p>`).join("")}</div>`;
}
/* ---------- cum s-a ales și ce se întâmplă în capul omului ---------- */
const adQuote = (t) => (/[„”"]/.test(t) ? t : `„${String(t).replace(/[.\s]+$/, "")}”`);
const adUl = (list) => `<ul class="lessons">${list.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>`;
/* Omul care alege e jucat de un AI; pagina o spune o singură dată, scurt, și nu-l dă drept om adevărat. */
function adChoice(doc, R, live) {
  const O = isObj(R.omul) ? R.omul : null,
    more = live ? "" : " Cu „Reia ce a picat”, de sus, se cere doar ce lipsește.";
  if (!O)
    return R.due === "omul"
      ? `<p>${live ? "Acum un om închipuit de AI alege între ele și a ta, fără să știe care e a cui." : `E prima dintre ele: încă n-a ales nimeni între ele și a ta.${more}`}</p>`
      : "";
  const how =
      { clar: " clar", puțin: " la mică diferență", egal: " aproape la egalitate" }[O.how] || "",
    n = { 2: "două", 3: "trei", 4: "patru" }[O.n] || `${O.n}`,
    blind = `A citit ${n}, fără să știe ${adOwn({ doc }) ? "care e a ta" : "cine le-a scris"}.`,
    /* vorbele lui sunt la persoana întâi: „m-am văzut la ușă” */
    stop = O.stop ? ` L-a oprit, cu vorbele lui: ${esc(adDot(adQuote(O.stop)))}` : "",
    /* alegerea lui nu e o cifră de vânzări */
    only = ` Alegerea arată care e mai tare, nu ${isAny(doc.kind) ? "ce vor face oamenii" : "câți ar cumpăra"}.`;
  /* textul lui, întreg; la o pagină se poate să fi rămas doar primul ecran */
  const mine = [[doc.head, adText(doc)].join("\n"), adWholePiece(adOwn({ doc }) || {})].map(flatR);
  if (O.win === "autor")
    return `<p><b>A câștigat varianta ta.</b> A ales-o${how} un om închipuit de AI. ${blind} ${
      R.due
        ? `Ce am fi ascuțit la ea n-a venit încă, deci mai sus e prima dintre cele noi.${more}`
        : !adOwnKept(doc)
          ? "Avea însă ceva care nu poate rămâne, deci cea de mai sus e scrisă din nou."
          : R.changed?.length
            ? "Am păstrat-o și am schimbat doar ce scrie mai jos."
            : mine.includes(flatR(adWholePiece(R.main)))
              ? "Am păstrat-o exact cum era."
              : "Am păstrat-o și am umblat doar unde se putea strânge."
    }${stop}${only}</p>`;
  return `<p>${
    R.due
      ? `Pe asta a ales-o${how} un om închipuit de AI. ${blind}${stop} Varianta finală, făcută după ce a zis el, n-a venit încă.${more}`
      : `Am făcut-o din varianta pe care a ales-o${how} un om închipuit de AI. ${blind}${stop}${only}`
  }</p>`;
}
/* Legea se arată doar dacă lovitura numită lucrează chiar în clipa aceea: altfel, sub „vede că prețul a stat pe loc” ar sta
   una despre lucrul făcut de mână, iar omul n-ar pricepe ce caută acolo. */
const adMomLaw = (x) => (arsById.get(x.hit)?.moment === x.m ? hitLaw(x.hit) : null);
/* cine e omul, apoi moment cu moment: ce pățește cu varianta de acum, ce pățește cu cea nouă și legea din spate, cu cât de
   sigură e */
function adCapHtml(R, title, now = "Acum") {
  const rows = (Array.isArray(R.cap) ? R.cap : []).filter((x) => isObj(x) && ARS_MOM[x.m] && x.now);
  if (!rows.length) return "";
  return `<h4>${title}</h4>${txtOf(R.om) ? `<p class="small">${esc(adDot(R.om))}</p>` : ""}${rows
    .map((x, i) => {
      const e = adMomLaw(x),
        /* două schimbări în aceeași clipă stau sub același nume */
        same = rows[i - 1]?.m === x.m;
      return `<div class="adv">${same ? "" : `<b>${esc(upFirst(ARS_MOM[x.m].toLowerCase()))}</b>`}${x.old ? `<div class="small">${now}: ${esc(x.old)}</div>` : ""}<div>${x.old ? "Cu cea nouă: " : ""}${esc(x.now)}</div>${e ? `<div class="small">Legea: <a href="#lege-${esc(e.id)}">${esc(e.title)}</a> <span class="${stOf(e)[1]}">${esc(stOf(e)[0])}</span></div>` : ""}</div>`;
    })
    .join("")}`;
}
/* Ce oprea varianta autorului și nu mai e în cea nouă. Se spune doar ce se poate vedea: o regulă numărată care acum trece sau,
   la una citită de Claude, cuvintele citate care au dispărut. */
function adMended(doc, R) {
  const now = flatR([adWholePiece(adFilled(doc)), adOnPhotos(doc)].join("\n")),
    left = new Set((adLeft(doc) || []).map((r) => r.id)),
    gone = (r) => {
      const q = [...adQuoted(r.detail).matchAll(/„([^”]*)”/g)].map((m) => flatR(m[1]));
      return q.length > 0 && q.every((t) => !now.includes(t));
    },
    counted = (r) => r.num || R_META[r.id].by === "numarat",
    done = adStops(doc).filter(
      (r) => adHere(doc, r.id) && !left.has(r.id) && (counted(r) || gone(r)),
    );
  return done.length
    ? `<p class="small">Ce era de reparat neapărat la a ta nu mai e aici: ${esc(done.map((r) => rMeta(r.id, doc.kind).bad.toLowerCase()).join("; "))}.</p>`
    : "";
}
/* ---------- setul pentru Google ---------- */
/* un rând cu semnele lui numărate; ce trece de limită se vede și fără culoare */
const gRow = (x, k, plus, note) => {
  const over = x.n - G_MAX[k];
  return `<li${over > 0 ? ' class="over"' : ""}><div class="gr"><span>${adMarked(x.t, plus)}</span><span class="gn">${x.n}/${G_MAX[k]}</span>${over > 0 ? `<span class="gx">Scoate ${gSigns(over)}.</span>` : ""}${note || ""}</div></li>`;
};
const gList = (list, k, plus, note) =>
  list.length
    ? `<h4>${k === "t" ? "Titluri" : "Descrieri"} (${list.length})</h4><ol class="glist">${list.map((x, i) => gRow(x, k, plus, note?.(x, i))).join("")}</ol>`
    : "";
/* de ce e bun rândul: ideea lui și legea pe care se sprijină */
const gNote = (x) => {
  const law = x.law ? atlasById.get(x.law) : null,
    bits = [
      x.own ? "al tău, rămas cum era" : x.idea ? esc(x.idea) : "",
      law ? `${esc(law.title)} <span class="${stOf(law)[1]}">${esc(stOf(law)[0])}</span>` : "",
      x.cut ? "scurtat de pagină, ca să încapă" : "",
    ].filter(Boolean);
  return bits.length ? `<span class="gi small">${bits.join(" · ")}</span>` : "";
};
function gSetHtml(x) {
  const plus = x.plus || [],
    of = (p) => (p.k === "t" ? x.set.t : x.set.d)[p.i - 1],
    pins = (x.pins || []).filter((p) => of(p));
  return `${gList(x.set.t, "t", plus, gNote)}${gList(x.set.d, "d", plus, gNote)}
 <h4>Ce fixezi în Google</h4>${pins.length ? `<ul class="lessons">${pins.map((p) => `<li>„${esc(of(p).t)}”, în „Poziția ${p.k === "t" ? "titlului" : "descrierii"} ${p.at}”${p.why ? `: ${esc(p.why)}` : ""}</li>`).join("")}</ul><p class="small">Un rând fixat apare doar acolo. Fixează cât mai puține: Google spune că la cei mai mulți nu ajută, fiindcă are mai puțin din ce alege.</p>` : '<p class="small">Nimic. Google spune că la cei mai mulți merge mai bine fără rânduri fixate.</p>'}
 ${x.test ? `<h4>Ce testezi întâi</h4><p>${esc(x.test.what)}</p>${x.test.why ? `<p class="small">${esc(x.test.why)}</p>` : ""}` : ""}`;
}
const gLong = (G) => G.all.filter((x) => x.n > G_MAX[x.k]).length;
/* titlurile și descrierile de acum, numărate; se vede și cum le-a împărțit pagina */
function secCount(doc) {
  const G = gRead(adText(doc));
  if (!G.all.length)
    return '<p class="small">N-am găsit niciun titlu. Scrie-le câte unul pe rând.</p>';
  const long = gLong(G);
  return `<p>${long ? `<b>${upFirst(adV(long, "unul nu încape", "nu încap"))}.</b> ` : "Încap toate. "}<span class="small">Un semn e o literă, o cifră, un spațiu sau un punct. Dacă un titlu a ajuns la descrieri, pune deasupra lor „Titluri:” și „Descrieri:”.</span></p>${gList(G.t, "t")}${gList(G.d, "d")}`;
}
/* ce a scos pagina din setul scris de Claude */
const gRefused = (R) =>
  R.refused?.length
    ? `<details><summary>Respinse de pagină (${R.refused.length})</summary><p class="small">Nu le folosi: nu încap, spun lucruri pe care nu le-ai scris sau repetă alt rând.</p>${R.refused.map((x) => `<div class="adv"><div class="small">${esc(x.t)}</div><div class="small"><b>${esc(upFirst(adDot(x.no.join("; "))))}</b></div></div>`).join("")}</details>`
    : "";
/* de ce nu e setul întreg și ce fapte l-ar completa */
function gMissing(R) {
  const { t, d } = gLacks(R.main.set),
    whole = t < 1 && d < 1,
    more = R.lacks?.length ? esc(R.lacks.join("; ")) : "";
  if (whole)
    return more ? `<p class="small"><b>Ies titluri și mai bune dacă adaugi:</b> ${more}.</p>` : "";
  return `<p class="small"><b>Google primește până la 15 titluri și 4 descrieri.</b> ${more ? `Mai ies câteva dacă adaugi: ${more}.` : "Din ce ai scris n-au ieșit mai multe fără să inventăm ceva."}</p>`;
}
/* textele scurte și linkurile de lângă reclamă */
function gBeside(R) {
  const { short = [], links = [] } = isObj(R.beside) ? R.beside : {},
    n = (t, max) => ` <span class="gn">${gLen(t)}/${max}</span>`;
  if (!short.length && !links.length) return "";
  return `<details><summary>Ce mai pui lângă reclamă (${short.length + links.length})</summary><p class="small">În contul Google le pui la „Assets”. Reclama ocupă mai mult loc pe ecran și spune fapte care n-au încăput în titluri.</p>${
    short.length
      ? `<h4>Texte scurte („callout”)</h4><ul class="lessons">${short.map((t) => `<li>${esc(t)}${n(t, G_BESIDE.s)}</li>`).join("")}</ul>`
      : ""
  }${
    links.length
      ? `<h4>Linkuri spre alte pagini („sitelink”)</h4><ul class="lessons">${links.map((x) => `<li><b>${esc(x.t)}</b>${n(x.t, G_BESIDE.t)}${x.d?.length ? `<br>${x.d.map((t) => esc(t) + n(t, G_BESIDE.d)).join("<br>")}` : ""}${x.page ? `<br><span class="small">Îți trebuie pagina: ${esc(x.page)}</span>` : ""}</li>`).join("")}</ul>`
      : ""
  }</details>`;
}
function secRewriteG(doc, R) {
  return `<p class="small">Scrise de Claude, doar din ce ai pus tu, și numărate din nou de pagină. Citește-le pe toate ${rTalk(doc.kind).before}: tu știi ce e adevărat.${R.cap ? " Google alege singur pe care le arată, deci fiecare trebuie să prindă și fără celelalte." : ""}</p>${R.unread ? `<p class="honest small"><b>A doua citire n-a mers (${esc(R.unread)}).</b> Nimeni n-a căutat dacă rândurile spun ceva în plus față de tine, deci citește-le cu atenție.</p>` : ""}
 ${adPiece(doc, R.main, 0)}
 ${gMissing(R)}
 ${gBeside(R)}
 ${adCapHtml(R, "Ce se întâmplă în capul lui") || fBrainIn(doc)}
 ${R.gone?.length ? `<details><summary>Ce am scos din materialul tău (${R.gone.length})</summary><ul class="lessons">${R.gone.map((t) => `<li>${esc(t)}</li>`).join("")}</ul></details>` : ""}${gRefused(R)}`;
}

/* ce s-a scos din materialul autorului și variantele respinse, strânse: nu sunt de folosit */
const adGone = (R) =>
  R.gone?.length
    ? `<details><summary>Ce am scos din materialul tău (${R.gone.length})</summary>${adUl(R.gone)}</details>`
    : "";
const adThrown = (list) =>
  list.length
    ? `<details><summary>Respinse de pagină (${list.length})</summary><p class="small">Nu le folosi: spun lucruri pe care nu le-ai scris tu.</p>${list.map((x) => `<div class="adv"><div class="small"><b>Respinsă: aducea ${esc(x.no.join("; "))}.</b></div><div class="small">${esc(cut(adWholePiece(x), 600))}</div></div>`).join("")}</details>`
    : "";
function secRewriteR(doc, live) {
  const R = isObj(doc.analysis?.rewrite) ? doc.analysis.rewrite : null;
  if (!R) return pendR(doc, "rewrite", live);
  if (R.photo) return adShots(R);
  if (R.set) return secRewriteG(doc, R);
  const all = [R.main, ...(R.alts || [])],
    good = all.map((x, i) => [x, i]).filter(([x]) => isObj(x) && !x.no),
    out = all.filter((x) => isObj(x) && x.no),
    unread = R.unread
      ? `<p class="honest small"><b>A doua citire n-a mers (${esc(R.unread)}).</b> Nimeni n-a căutat dacă variantele spun ceva în plus față de tine, deci citește-le cu atenție.</p>`
      : "",
    before = rTalk(doc.kind).before;
  /* analizele de dinainte de alegerea oarbă se arată cum erau */
  if (!R.main?.idea)
    return `<p class="small">Scrisă de Claude, doar din ce ai pus tu. Unde lipsește un fapt scrie [de completat: …]. Citește tot ${before}: tu știi ce e adevărat.</p>${
      R.main?.no
        ? `<p class="honest small"><b>Varianta principală a fost respinsă: aducea ${esc(R.main.no.join("; "))}.</b> N-ai scris asta nicăieri, deci n-o dau ca bună.</p>`
        : ""
    }${unread}
 ${good.map(([x, i]) => adPiece(doc, x, i)).join("") || "<p>Nicio variantă n-a trecut de verificare.</p>"}
 ${adGone(R)}${adThrown(out)}`;
  if (!good.length)
    return `<p class="honest small"><b>Nicio variantă n-a trecut de verificare.</b> Toate spuneau lucruri pe care nu le-ai scris, deci nu ți le dau ca bune. Poți cere altele, sus, cu „Reia ce a picat”.</p>${adThrown(out)}`;
  const [first, ...others] = good.map(([x, i]) => adPiece(doc, x, i)),
    own = adOwnKept(doc),
    miss = (R.miss || []).filter(txtOf);
  return `${first}
 ${adChoice(doc, R, live)}
 ${adCapHtml(R, "Ce se întâmplă în capul lui", adOwn({ doc }) ? "Cu a ta" : "Cu poza de acum") || fBrainIn(doc)}
 ${miss.length ? `<h4>Și mai tare, dacă e adevărat</h4>${adUl(miss)}<p class="small">Astea le știi doar tu. Pune-le în text, apoi verifică-l din nou.</p>` : ""}
 ${R.changed?.length ? `<h4>${own ? "Ce am schimbat la a ta" : "Ce are altfel decât a ta"}</h4>${adUl(R.changed)}` : ""}
 ${adMended(doc, R)}${unread}<p class="small">Scrisă de Claude, doar din ce ai pus tu. Citește-o ${before}: tu știi ce e adevărat.</p>
 ${others.length ? `<details><summary>${others.length === 1 ? "Încă o variantă" : `Celelalte variante (${others.length})`}</summary>${others.join("")}</details>` : ""}${adGone(R)}${adThrown(out)}`;
}
const adShots = (R) =>
  R.shots.length
    ? `<ol class="shots">${R.shots.map((x) => `<li><b>${esc(upFirst(x.what))}</b>${x.how ? `<div>${esc(x.how)}</div>` : ""}${x.why ? `<div class="small">${esc(x.why)}</div>` : ""}</li>`).join("")}</ol>`
    : '<p class="small">Nicio poză în plus de făcut.</p>';

/* ---------- imaginea ---------- */
const adImgs = (doc) => {
  const mem = doc.old ? null : S.packs?.[doc.slug];
  if (mem?.blobs) {
    mem.urls = mem.urls || mem.blobs.map((b) => URL.createObjectURL(b));
    return mem.urls;
  }
  return (Array.isArray(doc.images) ? doc.images : [])
    .filter((x) => typeof x === "string")
    .map(pozaLa);
};
/* ce a măsurat Claude pe imagine, spus cu pragurile din reguli */
function adMeasures(doc) {
  const T = adTexts(doc) || [];
  if (!T.length) return "";
  const pics = new Set(T.map((x) => x.i)).size > 1;
  const row = (x) => {
    const need = fnum(x.h) >= 6 ? 3 : 4.5,
      c = contrastOf(x.fg, x.bg),
      min = x.main ? 3.5 : 2.2;
    return `<tr><td>${pics ? `imaginea ${esc(x.i)}: ` : ""}„${esc(cut(x.t, 80))}”${x.main ? " (mesajul principal)" : ""}</td><td>${x.h == null ? "nu s-a putut măsura" : `${n2(x.h)}% din lățime, ${x.h >= min ? "bine" : `prea mic (cel puțin ${n2(min)}%)`}`}</td><td>${c == null ? "nu s-a putut citi" : `${n2(c)} la 1, ${c >= need ? "bine" : `prea slab (cel puțin ${n2(need)})`}`}</td></tr>`;
  };
  return `<details><summary>Cât de mare și de clar e textul</summary><p class="small">Măsuri estimate de Claude din imagine, nu măsurate cu rigla: dacă sunt aproape de prag, uită-te pe un telefon.</p><div class="scroll"><table class="stack"><thead><tr><th>Textul</th><th>Mărimea literei</th><th>Cât iese din fundal</th></tr></thead><tbody>${T.map(row).join("")}</tbody></table></div></details>`;
}
/* la o poză de produs, varianta nouă e scena de făcut și poza ta adusă mai aproape: aceeași ca pe fișă */
function adBetter(doc, live) {
  const c = !live && isPhoto(doc) && doc.analysis?.rewrite?.photo ? hCard(hTidy(doc)) : null,
    P = c?.noua?.poza;
  return P && (P.cum || P.cutie || P.schimba.length)
    ? { ...c, noua: { ...c.noua, poza: { ...P, stau: [] } } }
    : null;
}
function secImageR(doc, live) {
  const A = isObj(doc.analysis) ? doc.analysis : {},
    I = isObj(A.rewrite?.image) ? A.rewrite.image : null,
    L = isObj(A.look) ? A.look : null,
    src = adImgs(doc);
  const ul = (t, list) =>
    list?.length
      ? `<p><b>${t}</b></p><ul class="lessons">${list.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>`
      : "";
  const best = adBetter(doc, live),
    brain = A.rewrite?.photo
      ? adCapHtml(A.rewrite, "Ce face ochiul lui", "La poza de acum") ||
        fBrainIn(doc, live ? null : src)
      : "",
    /* ce schimbi e deja în varianta nouă, iar poza cu cifre ține loc de cea mică */
    tips = I ? (best ? "" : ul("Schimbă:", I.change)) + ul("Păstrează:", I.keep) : "",
    small = brain.includes('class="ochi"') ? src.slice(1) : src,
    none =
      !live && isObj(A.rewrite)
        ? `<p class="small">${A.rewrite.due ? "Ce schimbi la imagine vine odată cu varianta finală." : "Claude n-a propus nicio schimbare la imagine."}</p>`
        : pendR(doc, "rewrite", live);
  return `${best ? fNewHtml(best, src) + brain : ""}${small.length ? `<div class="thumbs">${small.map((u) => `<img src="${esc(u)}" alt="Imaginea ${src.indexOf(u) + 1}">`).join("")}</div>` : ""}
 ${L?.noImg ? `<p class="honest small"><b>Claude nu s-a putut uita la imagine:</b> ${esc(L.noImg)}. Regulile despre imagine rămân neverificate.</p>` : ""}
 ${L?.left ? `<p class="honest small"><b>Nu a încăput tot ce ai pus.</b> Claude s-a uitat doar la ${L.pics === 1 ? "prima imagine" : `primele ${esc(L.pics)} imagini`}${R_PAGES.includes(doc.kind) ? ", de sus în jos" : ""}. Restul nu l-a văzut nimeni.</p>` : ""}
 ${L?.seen ? `<p class="small"><b>Ce a văzut Claude:</b> ${esc(L.seen)}</p>` : ""}
 ${tips || (best ? "" : none)}
 ${best ? "" : brain}
 ${I?.text ? `<p><b>Pe imagine scrie:</b> „${esc(I.text)}”</p>` : ""}${I?.no ? `<p class="small">Textul propus pentru imagine a fost respins: aducea ${esc(I.no)}.</p>` : ""}
 ${adMeasures(doc)}`;
}

/* ---------- ce promiți ---------- */
function secClaimsR(doc, live) {
  const L = Array.isArray(doc.analysis?.claims?.items)
    ? doc.analysis.claims.items.filter(isObj)
    : null;
  if (!L) return pendR(doc, "claims", live);
  if (!L.length) return `<p class="small">${rTalk(doc.kind).noclaim}</p>`;
  const all = !!doc.confirm?.dovezi,
    need = adUnproven(doc),
    rest = L.filter((c) => !need.includes(c));
  const row = (c) =>
    `<div class="adv"><div class="row"><b>„${esc(c.ce)}”</b>${need.includes(c) ? `<span class="tag ${c.risc === "mare" ? "bad" : "semn"}">${c.risc === "mare" ? "fără dovadă, risc mare" : "fără dovadă"}</span>` : c.have || all ? '<span class="tag ok">ai dovada</span>' : '<span class="tag">se vede pe loc</span>'}</div>${need.includes(c) ? `<div><b>Îți trebuie:</b> ${esc(c.need)}</div>` : c.have ? `<div class="small">${esc(upFirst(c.have))}</div>` : all ? `<div class="small">Ai bifat că ai dovada. Ține la îndemână: ${esc(c.need)}.</div>` : ""}${need.includes(c) ? (c.say ? `<div><b>Sau spune așa:</b> <span class="r">${esc(c.say)}</span></div>` : "<div><b>Sau</b> scoate-o până ai dovada.</div>") : ""}</div>`;
  return `<p class="small">${rTalk(doc.kind).prove} Lista e făcută de Claude: e de verificat, nu sfat juridic.</p>
 ${need.length ? need.map(row).join("") : `<p>${rTalk(doc.kind).proven}</p>`}
 ${rest.length ? `<details><summary>Celelalte (${rest.length})</summary>${rest.map(row).join("")}</details>` : ""}`;
}

/* ---------- psihologia ---------- */
function secPsychR(doc, live) {
  const P = isObj(doc.analysis?.psych) ? doc.analysis.psych : null;
  if (!P) return pendR(doc, "psych", live);
  if (!ATLAS.length) return '<p class="small">Se încarcă atlasul de legi…</p>';
  const all = (Array.isArray(P.items) ? P.items : [])
    .filter(isObj)
    .map((x) => ({ x, e: atlasById.get(x.id) }))
    .filter((o) => o.e)
    .sort((a, b) => stRank(a.e) - stRank(b.e) || (a.x.p ?? 99) - (b.x.p ?? 99));
  const bad = all.filter((o) => o.x.v === "da" && o.x.ok === false),
    nu = all.filter((o) => o.x.v === "nu"),
    da = all.filter((o) => o.x.v === "da" && o.x.ok !== false),
    na = all.filter((o) => o.x.v === "na"),
    sents = checkAd(adInput(doc)).sents,
    name = rThe(doc.kind);
  const card = (o) => {
    const [t, c] = stOf(o.e),
      r = stRank(o.e),
      s = o.x.p && sents[o.x.p - 1];
    return `<div class="adv"><div class="row"><b>${esc(o.e.title)}</b><span class="${c}">${esc(t)}</span></div>${s ? `<div class="small">${esc(upFirst(adAt(doc, o.x.p)))}: „${esc(cut(s, 160))}”</div>` : ""}<div>${esc(o.x.cum)}</div>${o.x.ok === false ? `<div class="small"><b>Ce nu se face cu legea asta:</b> ${esc(o.e.refuse)}</div>` : ""}${r === 2 || r === 3 ? `<div class="small"><b>Atenție:</b> studiile pentru legea asta ${r === 3 ? "n-au trecut când au fost refăcute" : "sunt contestate"}; nu te baza pe ea.</div>` : ""}</div>`;
  };
  const list = (L, k) =>
    L.slice(0, k).map(card).join("") +
    (L.length > k
      ? `<details><summary>Încă ${L.length - k}</summary>${L.slice(k).map(card).join("")}</details>`
      : "");
  const total = fnum(P.total) || ATLAS.length;
  return `<p class="small">Claude a trecut prin ${esc(all.length)} din ${esc(total)} ${de(total)}legi din atlasul Nous${P.images ? " și s-a uitat și la imagine" : ", fără imagine"}. ${rTalk(doc.kind).law}</p>
 <h4>${isAny(doc.kind) ? "Ce l-ar putea face mai puternic" : "Ce ar putea s-o facă mai puternică"} (${nu.length})</h4>${nu.length ? list(nu, 4) : '<p class="small">Nimic.</p>'}
 <h4>Ce lucrează deja (${da.length})</h4>${da.length ? list(da, 3) : '<p class="small">Nimic găsit.</p>'}
 ${bad.length ? `<h4>De folosit altfel (${bad.length})</h4>${list(bad, 4)}` : ""}
 ${na.length ? `<details><summary>Nu au legătură cu ${name} (${na.length})</summary><p class="small">${na.map((o) => esc(o.e.title)).join(" · ")}</p></details>` : ""}
 ${P.failed?.length ? `<p class="small"><b>O parte din legi n-a primit răspuns.</b> O poți relua, sus, cu „Reia ce a picat”.</p>` : ""}`;
}

/* ---------- cei 100 de oameni simulați ---------- */
function secPanelR(doc, live) {
  const P = isObj(doc.analysis?.panel) ? doc.analysis.panel : null;
  if (!P) return pendR(doc, "panel", live);
  const act = rActs(doc.kind),
    whyNot = rWhyNot(doc.kind),
    ps = (Array.isArray(P.personas) ? P.personas : []).filter(isObj);
  const why = Object.entries(isObj(P.why) ? P.why : {})
    .sort((a, b) => b[1] - a[1])
    .slice(0, 4);
  const said = (m) =>
    [...new Set(ps.filter((p) => !p.c && p.m === m && p.w).map((p) => p.w))]
      .slice(0, 2)
      .map((w) => `„${esc(w)}”`)
      .join(", ");
  return `<p class="honest small"><b>Nu sunt oameni reali.</b> Sunt ${esc(P.n)} ${de(P.n)}personaje inventate, jucate de Claude. Nu i-am comparat niciodată cu ${rPeople(doc.kind)} adevărați, deci nu intră în nicio hotărâre. Ia de aici motivele, nu numerele.</p>
 <div class="big3"><div><b>${esc(P.stop)} din ${esc(P.n)}</b><span class="small">${act.stop}</span></div><div><b>${esc(P.click)} din ${esc(P.n)}</b><span class="small">${act.click}</span></div></div>
 ${why.length ? `<p><b>De ce n-ar ${act.rest} ceilalți:</b></p><ul class="lessons">${why.map(([m, n]) => `<li>${esc(whyNot[m] || "alt motiv")}: ${esc(n)}${said(m) ? ` <span class="small">(${said(m)})</span>` : ""}</li>`).join("")}</ul>` : ""}
 ${
   ps.length
     ? `<details><summary>Toate cele ${ps.length} ${de(ps.length)}personaje</summary>${ps
         .slice()
         .sort((a, b) => (b.c ? 2 : b.s ? 1 : 0) - (a.c ? 2 : a.s ? 1 : 0))
         .map((p) => {
           const q = P.pers === PERS_VERSION ? PERS.find((x) => x.id === p.id) : null;
           return `<div class="persona"><b>${esc(p.id)}</b><span>${p.c ? act.each[0] : p.s ? act.each[1] : "trece"}</span><span>${esc(q ? `${q.age}, ${q.place}: ` : "")}${esc(p.w)}</span></div>`;
         })
         .join("")}</details>`
     : ""
 }`;
}

/* ---------- toate regulile ---------- */
/* La o regulă picată: ce e greșit și ce faci. Motivul și sursa stau strânse, ca lista să se poată parcurge pe telefon.
   full: rândul din lista întreagă, cu tot cu motiv și sursă, la vedere. */
function adRow(r, kind, full) {
  const M = rMeta(r.id, kind),
    L = adLaw(r, kind),
    ev = adEv(L, kind),
    bad = !r.ok && adCounts(r),
    fix = bad && adFix(r, kind) ? `<br><b>Ce faci:</b> ${esc(adFix(r, kind))}` : "",
    why = bad ? `<b>De ce contează:</b> ${esc(M.why)}` : "",
    page = /^https:\/\//.test(L.link || "")
      ? ` <a href="${esc(L.link)}" target="_blank" rel="noopener noreferrer">Pagina citită pe ${esc(adDay(L.citit))}</a>`
      : "",
    laws = (L.legi || []).map((id) => atlasById.get(id)).filter(Boolean),
    src = `<b>De unde știm:</b> ${esc(L.src)}${page}${
      laws.length
        ? ` <b>În atlas:</b> ${laws.map((e) => `„${esc(e.title)}” (${esc(stOf(e)[0])})`).join("; ")}.`
        : ""
    }`;
  const more = full
    ? `${why ? `<br>${why}` : ""}<br>${src}`
    : bad
      ? `<details><summary>De ce contează și de unde știm</summary><p>${why}</p><p>${src}</p></details>`
      : "";
  return `<div class="chk ${bad ? "bad" : r.ok && !r.na ? "ok" : "na"}"><span class="t">${r.un || r.asks ? "?" : r.na ? "—" : r.ok ? "DA" : "NU"}</span><span>${esc(M.name)} <span class="tag ${adTag(ev)}">${esc(ev)}</span></span><span class="d">${esc(upFirst(adDot(r.detail)))}${r.approx ? " (estimat de Claude)" : ""}${fix}${more}</span></div>`;
}
function secRulesR(doc, live) {
  const A = isObj(doc.analysis) ? doc.analysis : {};
  if (!Array.isArray(A.rules)) return pendR(doc, "rules", live);
  const R = adRulesOf(doc),
    stops = adStops(doc),
    bad = adFailed({ rules: R }).filter((r) => !stops.includes(r)),
    un = R.filter((r) => r.un || r.asks);
  /* ce nu e voie sau poate costa e deja sus, în lista lui */
  const above = stops.length
    ? ` ${upFirst(adV(stops.length, "una picată e", "picate sunt"))} sus, la „${adReady(doc, live) ? adKeep(doc) : "De schimbat în varianta ta"}”.`
    : "";
  return `<p><b>${esc(A.rulesPass)} din ${esc(A.rulesTotal)}</b> reguli trecute.${above}${bad.length ? (stops.length ? " Au mai picat:" : " Au picat:") : ""}</p>${bad.map((r) => adRow(r, doc.kind)).join("")}
 ${un.length ? `<details><summary>Fără răspuns încă (${un.length})</summary>${un.map((r) => adRow(r, doc.kind)).join("")}</details>` : ""}
 <details><summary>Toate cele ${R.length} ${de(R.length)}reguli, cu dovada lor</summary>${R.map((r) => adRow(r, doc.kind, true)).join("")}</details>
 <p class="small">${rTalk(doc.kind).labels} Legile românești au fost citite în copii neoficiale la zi; la o îndoială, întreabă un jurist.</p>`;
}

/* ---------- cum o testezi: doar socoteală ---------- */
/* ce faci ca testul să fie cinstit și ce faci când ai prea puțini oameni, la fiecare fel de material */
const R_HOW = [
  "<b>Schimbă un singur lucru</b> între cele două variante: doar titlul sau doar poza. Altfel nu știi ce a făcut diferența.",
  "<b>Arată-le în aceleași zile</b>, la oameni împărțiți la întâmplare. Facebook și TikTok au în contul de reclame o unealtă de test cu două variante.",
  "<b>Hotărăște dinainte</b> ce numeri (comenzi, clicuri) și când te oprești. Nu opri testul în ziua în care arată bine.",
];
const R_FEW =
  "<b>Un magazin mic nu ajunge des la cifrele astea.</b> Atunci repară întâi ce e greșit sigur: legea, prețul, textul care nu se citește. Apoi fă teste mici, cu schimbări mari, și repetă-le: două teste mici cu același rezultat spun mai mult decât unul.";
const rHow = (kind) =>
  isAny(kind)
    ? [
        "<b>Schimbă un singur lucru</b> între cele două variante: doar titlul sau doar prima propoziție. Altfel nu știi ce a făcut diferența.",
        "<b>Trimite-le în aceeași zi</b>, fiecare la jumătate din oameni, împărțiți la întâmplare. Dacă o trimiți pe una azi și pe cealaltă luna viitoare, diferența poate veni din altceva.",
        "<b>Hotărăște dinainte</b> ce numeri (răspunsuri, înscrieri) și când te oprești.",
      ]
    : isSearch(kind)
      ? [
          "<b>Schimbă un singur lucru</b>: un titlu sau o descriere. Altfel nu știi ce a făcut diferența.",
          "<b>Nu compara titlurile între ele după cifrele din cont:</b> Google le arată pe unele mai des și la alte căutări. În cont există „Variante ale anunțurilor”: o parte din căutări văd reclama veche, cealaltă parte pe cea nouă, în aceleași zile.",
          R_HOW[2],
        ]
      : R_HOW;
/* câți din 100 fac, de obicei, ce li se cere: la un mesaj între cunoscuți mult mai mulți decât la o reclamă */
const rBases = (kind) => (isAny(kind) ? [5, 10, 25] : [1, 2, 5]);
const rFew = (kind) =>
  isAny(kind)
    ? "<b>Dacă n-ai atâția oameni</b>, arată-l la trei-cinci oameni ca aceia pentru care e făcut și întreabă-i: despre ce e vorba? Ce ai de făcut? Ce n-ai înțeles? Nu spune care variantă merge mai bine, dar arată repede ce nu e limpede. E practică, nu o măsurătoare."
    : R_FEW;
function secTestR(doc) {
  const base = fnum(doc.base),
    has = base > 0 && base < 100;
  const people = (n) =>
    n == null ? "nu se poate: ar trece de 100 din 100" : `${fmt(n)} ${de(n)}oameni`;
  const table = has
    ? `<ul class="lessons">${R_GROW.map((g) => `<li>ca să prinzi ${g === 1 ? "o dublare" : `o creștere cu ${g * 100}%`} (de la ${n2(base)} la ${n2(base * (1 + g))} din 100): <b>${people(adNeed(base / 100, g))}</b></li>`).join("")}</ul>`
    : `<div class="scroll"><table><thead><tr><th>Acum fac ce vrei</th>${R_GROW.map((g) => `<th>${g === 1 ? "dublu" : `cu ${g * 100}%`}</th>`).join("")}</tr></thead><tbody>${rBases(
        doc.kind,
      )
        .map(
          (b) =>
            `<tr><td><b>${b} din 100</b></td>${R_GROW.map((g) => `<td class="n">${fmt(adNeed(b / 100, g))}</td>`).join("")}</tr>`,
        )
        .join("")}</tbody></table></div>`;
  return `<ol class="lessons">${rHow(doc.kind)
    .map((x) => `<li>${x}</li>`)
    .join("")}</ol>
 <p><b>Câți oameni trebuie să vadă fiecare variantă</b>${has ? "" : ", după câți fac acum ce vrei tu și după creșterea pe care vrei s-o prinzi"}:</p>${table}
 <p class="small">Cu atâția oameni, prinzi diferența de 8 ori din 10. E doar socoteală, făcută de pagină.</p>
 <p>${rFew(doc.kind)}</p>`;
}

/* ---------- după ce rulează: cifrele și învățătura ---------- */
const adTests = (doc) =>
  Array.isArray(doc.tests) ? doc.tests.filter((t) => isObj(t) && isObj(t.a) && isObj(t.b)) : [];
function abCard(doc, t, i) {
  const say = abSay(t),
    v = abVerdict(t);
  const cls = { regula: "good", semn: "ask", nimic: "", "nu-conteaza": "" }[v.fel];
  const range = abRange(v),
    days = [...new Set([adDay(t.from), adDay(t.to)].filter(Boolean))].join(" – ");
  return `<div class="gate ${cls}"><b>${esc(say.cap)}</b><div>${esc(say.line)}</div><div>${esc(say.more)}</div>${range ? `<div class="small">${esc(range)}</div>` : ""}<div class="small">${esc(t.ce)}: A = ${esc(t.a.n)}; B = ${esc(t.b.n)}.${days ? ` ${esc(days)}.` : ""}</div>${adMine(doc) ? `<div class="row" style="margin-top:8px"><button class="ghost" data-ab-edit="${i}" data-slug="${esc(doc.slug)}">Corectează cifrele</button></div>` : ""}</div>
 <details class="lesson"><summary>Învățătura, pentru Nous</summary><p class="small">Dă-i-o agentului tău: „pune asta în Nous”. O găsește și celălalt, iar filtrul ține cont de ea. Ce ajunge în Nous poate fi citit de oricine: nu scrie numele firmei sau al clienților.</p><label class="tick"><input type="checkbox" data-ab-show="${i}" data-slug="${esc(doc.slug)}"><span>Pune și cifrele. Le poate citi oricine. Fără ele rămâne cel mult un semn, nu o regulă, fiindcă nimeni n-o poate verifica.</span></label><pre class="yt" data-ab-text>${esc(abLesson(t, doc.kind))}</pre><div class="row"><button class="ghost" data-ab-copy>Copiază învățătura</button><span class="small" data-copy-msg role="status"></span></div></details>`;
}
/* de ex.: ce s-a schimbat, cum era varianta nouă și cum era cea veche */
const rTried = (kind) =>
  isAny(kind)
    ? ["prima propoziție", "începe cu ziua și locul", "începe cu salutul"]
    : isSearch(kind)
      ? ["primul titlu", "titlul cu prețul", "titlul cu livrarea"]
      : ["poza produsului", "rucsacul ținut în mână", "rucsacul pe fundal alb"];
function abForm(doc, t, i) {
  const [what, isA, isB] = rTried(doc.kind),
    s = esc(doc.slug),
    x = t || {},
    f = (k, l, v, more = "") =>
      `<div><label for="ab-${k}-${s}">${l}</label><input id="ab-${k}-${s}" name="${k}" value="${esc(v ?? "")}" ${more}></div>`,
    num = 'inputmode="numeric" autocomplete="off"';
  return `<form class="abf" data-slug="${s}"${t ? ` data-at="${i}"` : ""} novalidate>
 ${f("ce", "Ce ai schimbat între ele? (un singur lucru)", x.ce, `placeholder="de ex. ${what}"`)}
 <div class="f2 ab"><fieldset><legend>Varianta A, cea nouă</legend>${f("an", "Ce era", x.a?.n, `placeholder="de ex. ${isA}"`)}${f("av", "Câți au văzut-o", x.a?.v, num)}${f("af", "Câți au făcut lucrul numărat", x.a?.f, num)}</fieldset>
 <fieldset><legend>Varianta B, cea veche</legend>${f("bn", "Ce era", x.b?.n, `placeholder="de ex. ${isB}"`)}${f("bv", "Câți au văzut-o", x.b?.v, num)}${f("bf", "Câți au făcut lucrul numărat", x.b?.f, num)}</fieldset></div>
 <div class="f2"><div><label for="ab-la-${s}">Ce ai numărat</label><select id="ab-la-${s}" name="la">${Object.keys(
   R_DID,
 )
   .map(
     (k) =>
       `<option value="${k}"${k === (x.la || rCount(doc.kind)) ? " selected" : ""}>${esc(INV_LA[k])}</option>`,
   )
   .join(
     "",
   )}</select></div>${f("from", "Din ziua", x.from, 'type="date"')}${f("to", "Până în ziua", x.to, 'type="date"')}</div>
 <label class="tick"><input type="checkbox" name="same"${x.same ? " checked" : ""}><span>Le-am arătat în aceleași zile, la oameni împărțiți la întâmplare.</span></label>
 <div class="row" style="margin-top:10px"><button type="submit">Vezi ce spun cifrele</button><span class="small" data-msg role="alert"></span></div></form>`;
}
function secNumsR(doc) {
  const L = adTests(doc),
    at = S.abEdit?.slug === doc.slug ? S.abEdit.i : null;
  const form =
    at != null && L[at]
      ? `<h4>Corectează cifrele</h4>${abForm(doc, L[at], at)}`
      : L.length
        ? `<details><summary>Adaugă alt test</summary>${abForm(doc)}</details>`
        : abForm(doc);
  return `<p class="small">Ai arătat două variante? Scrie câți le-au văzut și câți au făcut lucrul numărat. Pagina face socoteala${S.db ? " și o păstrează lângă analiză" : "; aici nu se salvează nimic"}.</p>${L.map((t, i) => abCard(doc, t, i)).join("")}${adMine(doc) ? form : L.length ? "" : '<p class="small">Încă nu s-a pus niciun test.</p>'}`;
}

/* ---------- pagina rezultatului ---------- */
const secLearnR = (doc) =>
  invatatHtml(...rPlaces(doc)) ||
  '<p class="small">Încă nimic pentru felul ăsta de material. Când pui cifrele unui test, ce iese ajunge aici, pentru amândoi.</p>';
/* ce s-a schimbat de curând acolo unde îl pune, cu ziua în care am citit */
const secZi = (doc) =>
  `<p class="small">Se schimbă des, de aceea scrie la fiecare când am citit pagina lui. Restul e la „La zi”.</p>${rLaziOm(doc).map(lzHtml).join("")}`;
const R_SEC = {
  gate: secGate,
  asks: secAsks,
  score: secScoreR,
  count: secCount,
  advice: secAdviceR,
  rewrite: secRewriteR,
  image: secImageR,
  claims: secClaimsR,
  psych: secPsychR,
  panel: secPanelR,
  rules: secRulesR,
  learn: secLearnR,
  test: secTestR,
  nums: secNumsR,
  zi: secZi,
};
/* cifra care se vede fără să deschizi secțiunea */
function adKey(doc, id) {
  const A = isObj(doc.analysis) ? doc.analysis : {};
  if (id === "asks") return adV(adToTick(doc).length, "un lucru de bifat", "lucruri de bifat");
  if (id === "acum") {
    const n = adStops(doc).length;
    return n ? adV(n, ...rTalk(doc.kind).stop) : "";
  }
  if (id === "claims" && Array.isArray(A.claims?.items)) {
    const n = adUnproven(doc).length;
    return n ? adV(n, "una fără dovadă", "fără dovadă") : "nimic de dovedit în plus";
  }
  if (id === "psych" && Array.isArray(A.psych?.items)) {
    const k = (v) => A.psych.items.filter((x) => isObj(x) && x.v === v).length;
    return `${adV(k("da"), "una lucrează", "lucrează")}, ${adV(k("nu"), "una lipsește", "lipsesc")}`;
  }
  if (id === "panel" && isObj(A.panel))
    return `${A.panel.stop} din ${A.panel.n} ${rActs(doc.kind).stop}`;
  if (id === "count") {
    const long = gLong(gRead(adText(doc)));
    return long ? adV(long, "unul nu încape", "nu încap") : "încap toate";
  }
  if (id === "zi") return adN(rLaziOm(doc).length, "un lucru", "lucruri");
  if (id === "rules" && A.rulesTotal) return `${A.rulesPass} din ${A.rulesTotal}`;
  if (id === "nums" && adTests(doc).length) return adN(adTests(doc).length, "un test", "teste");
  return "";
}
/* Sus stau doar butoanele fără de care rezultatul nu e întreg: reluarea și salvarea. Restul vin după verdict. */
const adSaved = (doc) => S.unsaved !== doc && (S.ads || []).some((d) => d.slug === doc.slug);
const adBar = (buttons) =>
  buttons.some(Boolean)
    ? `<div class="row" style="margin:12px 0">${buttons.filter(Boolean).join("")}</div>`
    : "";
/* ce n-a mers, de ce și cum continui; textul lung nu încape pe un buton de telefon */
function adHalted(doc, steps) {
  const A = doc.analysis,
    limit = steps.some((k) => /limita de folosire/.test(A.state?.[k]?.m || "")),
    names = steps
      .map((k) =>
        /* varianta e gata, a lipsit doar explicația ei */
        k === "rewrite" && A.state?.rewrite?.s === "ok"
          ? "de ce prinde varianta nouă"
          : rStep(k, doc.kind).toLowerCase(),
      )
      .join("; ");
  return `<div class="gate ask"><b>${A.partial ? "Analiza s-a oprit la jumătate." : "Analiza nu e întreagă."}</b><div>${steps.length === 1 ? "N-a mers" : "N-au mers"} până la capăt: ${esc(names)}.${limit ? " Ai atins limita de folosire a lui Claude, deci continuă mai târziu." : ""} Ce e gata rămâne.</div>${adBar([`<button class="acc" data-rerun="failed" data-slug="${esc(doc.slug)}">${A.partial ? "Continuă analiza" : "Reia ce a picat"}</button>`])}</div>`;
}
function resumeBarR(doc) {
  if (!adMine(doc) || S.running) return "";
  const f = adSaved(doc) && S.sample ? failedR(doc) : [];
  return (
    (f.length ? adHalted(doc, f) : "") +
    (S.unsaved === doc && S.db
      ? adBar([
          `<button class="acc" data-ad-save data-slug="${esc(doc.slug)}">Încearcă din nou să salvezi</button>`,
        ])
      : "") +
    (doc.analysis?.version !== RV && adSaved(doc)
      ? '<p class="small">Analiza asta e făcută cu o versiune mai veche a regulilor.</p>'
      : "")
  );
}
function actBarR(doc) {
  if (!adMine(doc) || S.running) return "";
  const slug = `data-slug="${esc(doc.slug)}"`;
  return adBar([
    `<button class="${adStops(doc).length && !adReady(doc) ? "" : "ghost"}" data-ad-edit ${slug}>${isPhoto(doc) ? "Schimbă poza" : "Schimbă textul"} și verifică din nou</button>`,
    adSaved(doc) && S.sample
      ? `<button class="ghost" data-rerun="all" ${slug}>Analizează din nou tot</button>`
      : "",
  ]);
}
/* secțiunile lungi stau strânse, cu cifra lor la vedere */
const adFold = (doc, title, id, body) =>
  foldHtml(
    doc,
    id,
    title,
    body ?? `<div id="sec-${id}">${R_SEC[id](doc, false)}</div>`,
    adKey(doc, id),
  );
/* are varianta nouă: atunci ea stă sus, iar ce ține doar de cea veche se strânge într-un singur loc */
const adReady = (doc, live) =>
  !live &&
  isObj(doc.analysis?.rewrite) &&
  (isPhoto(doc) || adPieces(doc.analysis.rewrite).length > 0);
const adKeep = (doc) => `Dacă păstrezi ${isPhoto(doc) ? "poza" : "varianta ta"} de acum`;
const COUNT = "Titlurile și descrierile tale, numărate";
const NUMS = (kind) => (isAny(kind) ? "După ce l-ai folosit: cifrele" : "După ce rulează: cifrele");
function renderAdResult(doc, live) {
  if (!doc) {
    $("#resultBox").innerHTML =
      `<div class="card"><h2 style="margin-top:0">Aici apare rezultatul</h2><p class="small">${FARA() ? "După ce apeși „Pornește analiza”, vezi aici ce merită schimbat, numărat din text: după lege, după regulile platformelor și după cum se citește." : "După ce apeși „Pornește analiza”, vezi aici, pe rând: varianta nouă de copiat, ce face creierul celui care o vede, ce schimbi la imagine, ce merită schimbat în cea de acum și ce trebuie să poți dovedi. Detaliile stau strânse dedesubt."}</p></div>`;
    return;
  }
  const A = isObj(doc.analysis) ? doc.analysis : {},
    photo = isPhoto(doc),
    h = (title, id) => `<h3>${title}</h3><div id="sec-${id}">${R_SEC[id](doc, live)}</div>`,
    fold = (title, id, body) => adFold(doc, title, id, body),
    part = (id) => `<div id="sec-${id}">${R_SEC[id](doc, live)}</div>`,
    T = rTalk(doc.kind),
    /* la Google și la „altceva” locul e spus deja de felul materialului */
    where = isSearch(doc.kind) || isAny(doc.kind) ? [] : rWhere(doc);
  const head = `<div class="row" style="justify-content:space-between;align-items:baseline"><h2 style="margin:0">${esc(doc.name || doc.slug)}</h2>${live ? '<span class="small"><b>analiza rulează acum</b></span>' : ""}</div>`;
  if (FARA() && !live) {
    $("#resultBox").innerHTML =
      `<article class="card result" id="resCard" tabindex="-1">${head}<p class="small">${esc(upFirst(adWhat(doc)))}</p>${part("gate")}${part("asks")}${part("score")}${actBarR(doc)}${isSearch(doc.kind) ? h(COUNT, "count") : ""}${h("Regulile numărate din text", "rules")}<div class="folds">${fold(isAny(doc.kind) ? "Cum îl testezi" : "Cum o testezi", "test")}${fold(NUMS(doc.kind), "nums")}</div>${FARA_NOTE}</article>`;
    return;
  }
  const image = doc.pics || A.rewrite?.image,
    when = String(A.at || "").replace(/(\d:\d\d):\d\d$/, "$1"),
    /* cât rulează, părțile vin în ordinea pașilor; la sfârșit, întâi ce poate folosi: varianta nouă și ce face creierul */
    ready = adReady(doc, live),
    next = photo
      ? (adBetter(doc, live) ? part("image") : h("Ce schimbi la poză", "image")) +
        h("Ce poze să ai lângă produs", "rewrite")
      : h(isSearch(doc.kind) ? "Titlurile și descrierile noi" : "Varianta nouă", "rewrite") +
        (image ? h("Ce schimbi la imagine", "image") : ""),
    fix = h(`Ce repari ${!live && adStops(doc).length ? "după aceea" : "întâi"}`, "advice"),
    now = `${part("gate")}${part("asks")}${part("score")}${live ? "" : actBarR(doc)}${fix}`,
    count = isSearch(doc.kind),
    zi =
      !live && rLaziOm(doc).length
        ? fold(
            `La zi despre ${where.length ? where.join(", ") : isSearch(doc.kind) ? "Google" : "magazine"}`,
            "zi",
          )
        : "",
    laws = "Psihologia, lege cu lege",
    crowd = (tag) => `100 de ${rPeople(doc.kind)} <span class="tag sim">${tag}</span>`,
    /* ce e de citit despre varianta veche: cine o ia pe cea nouă nu mai are ce repara acolo */
    keep = ready
      ? fold(
          adKeep(doc),
          "acum",
          `${part("gate")}${part("score")}${fix}${count ? h(COUNT, "count") : ""}${h(T.claims, "claims")}`,
        )
      : "";
  $("#resultBox").innerHTML =
    `<article class="card result" id="resCard" tabindex="-1">${live ? "" : switchHtml(doc)}${head}
 <p class="small">${esc([upFirst(adWhat(doc)), where.join(", "), doc.draft ? "ciornă" : `${T.used} pe ${adDay(doc.day)}`, when ? `${T.read} pe ${when}` : ""].filter(Boolean).join(" · "))}</p>
 ${live ? stepsHtml(A, rSteps(doc.kind)) : oldBar(doc) + saveNote(A, doc) + resumeBarR(doc)}
 ${A.look?.read && !doc.raw ? `<p class="honest small"><b>${R_PAGES.includes(doc.kind) ? "Textul paginii a fost citit de Claude din capturi" : "Textul a fost citit de Claude din imagine"}.</b> Poate avea cuvinte greșite sau lipsă; pentru un verdict sigur, lipește textul.</p>` : ""}
 ${ready ? next + actBarR(doc) : now + next}
 <div${live ? "" : ' class="folds"'}>${live ? `${count ? h(COUNT, "count") : ""}${h(T.claims, "claims")}` : ready ? "" : `${count ? fold(COUNT, "count") : ""}${fold(T.claims, "claims")}`}
 ${live ? h(laws, "psych") : fold(laws, "psych")}
 ${photo ? "" : live ? h(crowd(isAny(doc.kind) ? "simulați, nu adevărați" : "simulați, nu oameni reali"), "panel") : fold(crowd("simulați"), "panel")}
 ${ready && adToTick(doc).length ? fold(upFirst(T.before), "asks") : ""}${zi}${keep}
 ${live ? h("Toate regulile", "rules") : fold("Toate regulile", "rules") + fold("Ce am învățat până acum", "learn") + fold(isAny(doc.kind) ? "Cum îl testezi" : "Cum o testezi", "test") + fold(NUMS(doc.kind), "nums")}
 ${!live && isObj(A.state) ? `<details><summary>Cum a lucrat (pașii)</summary>${stepsHtml(A, rSteps(doc.kind))}</details>` : ""}${oldBox(doc, live)}</div></article>`;
  fCrops($("#resultBox"));
}

/* ---------- istoricul ---------- */
function renderAds() {
  const box = $("#histAds");
  if (!box) return;
  const f = $("#hFilter").value,
    L = (S.ads || [])
      .filter(isObj)
      .slice()
      .sort((a, b) => String(b.day || "").localeCompare(String(a.day || "")) || byAt(a, b));
  if (S.adsErr && (f === "ad" || f === "all")) {
    box.innerHTML =
      f === "ad"
        ? `<div class="empty">Reclamele nu s-au putut citi din bază: ${esc(S.adsErr)}</div>`
        : "";
    return;
  }
  if (!["all", "ad"].includes(f) || !L.length) {
    box.innerHTML =
      f === "ad"
        ? '<div class="empty">Nicio reclamă, niciun produs și niciun alt material analizat încă.</div>'
        : "";
    return;
  }
  box.innerHTML =
    (f === "all" ? "<h3>Reclame, produse și altele</h3>" : "") +
    L.map((d) => {
      const A = isObj(d.analysis) ? d.analysis : {},
        img = (Array.isArray(d.images) ? d.images : []).find((x) => typeof x === "string"),
        stop = adStops(d).length,
        last = adTests(d).at(-1);
      return `<article class="card clip"><div><div class="d">${esc(adDay(d.day) || "zi necunoscută")}</div>${img ? `<img src="${esc(pozaLa(img))}" alt="" style="width:96px;border-radius:6px;margin-top:6px">` : ""}</div><div><h3 style="margin-top:0">${esc(d.name || d.slug)}${d.draft ? ' <span class="tag">ciornă</span>' : ""}</h3><p class="small">${esc(upFirst(adWhat(d)))}</p>${fnum(A.rulesTotal) ? `<div class="nums"><span>reguli <b>${esc(A.rulesPass)}/${esc(A.rulesTotal)}</b></span>${stop ? `<span class="tag semn">${adN(stop, ...rTalk(d.kind).stop)}</span>` : ""}</div>` : ""}${last ? `<p class="small"><b>Ultimul test:</b> ${esc(abSay(last).cap)}.</p>` : ""}<div class="row" style="margin-top:8px"><button class="ghost" data-open="${esc(d.slug)}">Deschide analiza</button></div></div></article>`;
    }).join("");
}
