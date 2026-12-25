/* ---------- ține minte: ce îi spune omul lui Nous și ce s-a învățat până acum ---------- */
/* Pagina nu scrie direct în creierul comun. Pune în baza omului, la `sesiuni`, iar actualizarea zilnică le ia de acolo,
   le verifică și le duce în invatat/. */
S.kept = [];
const H_KEEP_NOTE =
  "Ajunge în creierul comun la următoarea actualizare zilnică, după ce e verificat. Acolo îl poate citi oricine: nu pune nume de clienți sau cifre pe care nu vrei să le vadă lumea.";
/* un document din sesiuni, scris de pagină sau de altă sesiune: fiecare câmp e verificat */
function hKeptDoc(d) {
  if (!isObj(d) || typeof d.id !== "string") return null;
  const pe_scurt = hStr(d.pe_scurt, 300) || hStr(d.text, 300);
  if (!pe_scurt) return null;
  const said = simplu(d.hotarare);
  return {
    id: d.id,
    pe_scurt,
    segment: H_SEG[simplu(d.segment)] ? simplu(d.segment) : "general",
    sure: H_SURE[simplu(d.cat_de_sigur)] || hStr(d.cat_de_sigur, 80) || H_SURE.ipoteza,
    say: said === "da" ? "da" : said === "nu" ? "nu" : "",
    data: typeof d.data === "string" && !isNaN(Date.parse(d.data)) ? d.data.slice(0, 30) : "",
    de_unde: hStr(d.de_unde, 80),
    /* pus de actualizarea zilnică, după ce a ajuns în invatat/ */
    gata: !!d.preluat,
  };
}
async function hRemember(t) {
  const near = hLaws(t.om, ATLAS, 6);
  let v = null;
  if (S.sample)
    try {
      hLive(t, "Scriu pe scurt ce țin minte…");
      v = await S.sample.json(hKeepPrompt(t.om, near), {
        modelTier: "quick",
        signal: hStopper(t),
      });
    } catch (err) {
      if (err?.code === "cancelled") throw err;
    }
  const k = hKept(v, t.om, near);
  t.minte = { ...k, hotarare: "" };
  t.stare = "gata";
}
function hKeepHtml(t) {
  const m = t.minte,
    e = m.contra ? atlasById.get(m.contra) : null,
    sure = H_SURE[m.cat_de_sigur] || H_SURE.ipoteza;
  if (m.hotarare === "nu") return "<p>Bine, n-am notat nimic.</p>";
  if (m.hotarare === "eu")
    return `<p><b>Am notat, doar pentru tine.</b></p>${m.pe_scurt ? `<p class="keep">„${esc(m.pe_scurt)}”</p>` : ""}<p class="small">Țin cont de asta când îți răspund și când scriu pentru tine. ${m.pe_scurt ? "O" : "Aici nu mai scrie ce e. O"} vezi și o scoți la <a href="#invatat">Ce a învățat</a>.</p>`;
  const what = `<p class="keep">„${esc(m.pe_scurt)}”</p><p class="small">Pentru ${esc(H_SEG[m.segment] || H_SEG.general)}. Cât de sigur: ${esc(sure)}${m.de_ce ? `, fiindcă ${esc(lowFirst(m.de_ce).replace(/[.\s]+$/, ""))}` : ""}.</p>`;
  if (m.hotarare === "da")
    return `<p><b>Am notat.</b></p>${what}<p class="small">${H_KEEP_NOTE} Până atunci o vezi la <a href="#invatat">Ce a învățat</a>.</p>`;
  return `<p>Țin minte așa?</p>${what}${e ? `<p class="warn">Atenție: Nous știe altceva. Vezi legea ${hLawLink(hLawRef(e))}, ${esc(hLawWord(e))}.</p>` : ""}${
    S.db && S.canEdit
      ? `<div class="row"><button type="button" class="acc" data-h-keep="${t.n}">Da, ține minte</button>${S.eu.cale ? `<button type="button" class="ghost" data-h-mine="${t.n}">Doar pentru mine</button>` : ""}<button type="button" class="ghost" data-h-drop="${t.n}">Nu</button></div>`
      : '<p class="warn">Aici nu pot salva: fără bază de date, ce ții minte se pierde. Merge pe claude.ai.</p>'
  }<p class="small">${H_KEEP_NOTE}</p>`;
}
/* Ce e numai al lui a ajuns în partea lui din bază; discuția o poate deschide și altcineva, deci din ea se șterge. */
function hDoarLaEl(t) {
  const talk = hTalkOf(t),
    was = hTitle(hLinks(t.om).rest || t.om, 60);
  t.om = "Ține minte ceva, doar pentru mine";
  Object.assign(t.minte, { pe_scurt: "", de_ce: "" });
  if (talk?.titlu === was) talk.titlu = "Ceva de ținut minte";
}
/* mine = doar pentru el: rămâne în partea lui din bază și nu ajunge în creierul comun */
async function hKeepIt(t, yes, mine = false) {
  const m = t.minte;
  if (!m || m.hotarare) return;
  if (mine)
    try {
      await euAdauga(m.pe_scurt, { unde: [] });
    } catch (err) {
      t.nota = `Nu s-a salvat (${err?.message || err?.code || "baza nu răspunde"}). Mai apasă o dată.`;
      hDrawTurn(t);
      return;
    }
  else if (yes) {
    const id = `p-${hStamp()}`;
    try {
      await S.db.doc("sesiuni/" + id).set({
        pe_scurt: m.pe_scurt,
        text: t.om.slice(0, 6000),
        segment: m.segment,
        cat_de_sigur: m.cat_de_sigur,
        hotarare: "da",
        data: new Date().toISOString(),
        de_unde: "pagina",
      });
    } catch (err) {
      t.nota = `Nu s-a salvat (${err?.message || err?.code || "baza nu răspunde"}). Mai apasă o dată.`;
      hDrawTurn(t);
      return;
    }
  }
  delete t.nota;
  m.hotarare = mine ? "eu" : yes ? "da" : "nu";
  if (mine) hDoarLaEl(t);
  hDrawTurn(t);
  hSave(t);
}

/* ---------- „Ce a învățat” ---------- */
const H_DOV = {
  "test-propriu": "testul nostru, cu două variante",
  masuratori: "o comparație, nu un test",
  studiu: "un studiu",
  lege: "legea",
  platforma: "regula platformei",
  carte: "o carte",
  practica: "practică",
};
const H_WHO = {
  clipuri: "de la clipuri",
  filme: "de la filme",
  reclame: "de la reclame",
  general: "pentru toți",
};
function renderLearned() {
  const box = $("#lnOut");
  if (!box) return;
  const mine = S.kept.map(hKeptDoc).filter((k) => k && k.say !== "nu" && !k.gata),
    ask = mine.filter((k) => !k.say),
    wait = mine.filter((k) => k.say),
    can = S.db && S.canEdit;
  const kept = (k) =>
    `<li class="ln"><div><b>${esc(k.pe_scurt)}</b></div><p class="small">${esc([H_WHO[k.segment], hWhen(k.data), k.de_unde && k.de_unde !== "pagina" ? k.de_unde : ""].filter(Boolean).join(" · "))}</p><p class="small">Cât de sigur: ${esc(k.sure)}.</p>${can ? `<div class="row">${k.say ? "" : `<button type="button" data-ln="da" data-id="${esc(k.id)}">Da, ține minte</button>`}<button type="button" class="ghost" data-ln="nu" data-id="${esc(k.id)}">${k.say ? "Renunță" : "Nu"}</button></div>` : ""}</li>`;
  const known = (x) =>
    `<li class="ln"><div><b>${esc(x.titlu)}</b></div><p class="small">${esc([`${INV_SENS[x.sens] || ""} ${INV_LA[x.la] ? "la " + INV_LA[x.la] : ""}`.trim(), x.cand ? `doar când: ${x.cand}` : "", H_WHO[x.segment] || "", hWhen(x.data)].filter(Boolean).join(" · "))}</p><p class="small">Cât de sigur: ${x.stare === "regula" ? H_SURE.regula : H_SURE.semn}. De unde: ${esc(H_DOV[x.dovada] || "practică")}.</p></li>`;
  const list = (title, note, L, row) =>
    L.length
      ? `<section class="lnbox"><h3>${title} <span class="small">(${L.length})</span></h3>${note ? `<p class="small">${note}</p>` : ""}<ul>${L.map(row).join("")}</ul></section>`
      : "";
  const rule = INVATAT.filter((x) => x.stare === "regula"),
    sign = INVATAT.filter((x) => x.stare !== "regula");
  hPut(
    box,
    euHtml() +
      list(
        "Așteaptă răspunsul tău",
        "Le-a găsit altă sesiune a ta. Spune tu dacă le ține minte.",
        ask,
        kept,
      ) +
      list("Așteaptă actualizarea zilnică", H_KEEP_NOTE, wait, kept) +
      list("Învățat, cu dovadă", "Se respectă la fiecare filtru.", rule, known) +
      list("Semne", "Nu sunt dovezi. Se încearcă, nu se cred.", sign, known) ||
      `<div class="empty"><p><b>Încă nimic aici.</b></p><p>Scrie-i lui Nous, acasă, ce ai aflat: „Ține minte: la noi, pozele cu produsul în mână aduc mai multe întrebări”. Sau spune-i un rezultat, cu cifre.</p><p><a href="#acasa">Mergi acasă</a></p></div>`,
  );
}
async function hDecide(id, say) {
  const m = $("#lnMsg");
  try {
    await S.db.doc("sesiuni/" + id).update({ hotarare: say });
    m.textContent = say === "da" ? "Am notat." : "Am scos-o de aici.";
  } catch (err) {
    m.textContent = `Nu s-a salvat: ${err?.message || err?.code || "baza nu răspunde"}.`;
  }
}
