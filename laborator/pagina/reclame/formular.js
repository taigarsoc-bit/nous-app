/* ---------- reclame, produse, poze, pagini și orice altceva: formularul, rularea, salvarea ---------- */
/* în listă, ultimul fel spune cu exemple cât de larg e */
const R_PICK = { altceva: "altceva: un mesaj, o ofertă, un meniu, un afiș, un discurs…" };
const R_TEXT = {
  "reclama-imagine": "Textul de lângă imagine",
  "reclama-text": "Textul reclamei",
  "reclama-google": "Titlurile și descrierile, câte una pe rând",
  "reclama-video": "Scenariul: ce se spune și ce se vede",
  postare: "Textul postării",
  "poza-produs": "Descrierea de lângă poză (opțional)",
  "pagina-produs": "Textul paginii, copiat de sus până jos, cu tot cu subsol",
  "pagina-acasa": "Textul paginii, copiat de sus până jos, cu tot cu subsol",
  altceva: "Textul, exact cum îl trimiți, îl afișezi sau îl spui",
};
/* cum întreabă formularul, la fiecare fel: [eticheta, exemplul] */
const R_FORM = {
  what: [
    "Ce vinzi și pentru cine",
    "de ex. rucsac de oraș, 20 de litri, pentru cei care merg la birou cu laptopul",
  ],
  head: ["Titlul mare, dacă are", "de ex. Laptopul are locul lui"],
  proof: [
    "Ce dovezi ai pentru ce promiți (opțional)",
    "de ex. fișa materialului; am măsurat eu cât ține căldura",
  ],
  name: ["Cum îi spui, ca s-o găsești mai târziu", "de ex. Rucsac, reclama de iarnă"],
  posted: "E deja publicată",
  intro:
    "Spui ce vinzi, lipești textul, pui imaginea și apeși o singură dată. Primești întâi varianta mai puternică, gata de copiat, cu încă două idei, scrise doar din ce ai pus tu. O alege pe nevăzute un om închipuit de AI, dintre cele noi și a ta. Apoi vezi de ce prinde, ce face creierul celui care o vede și ce merită știut despre cea de acum. Nu se publică nimic nicăieri. Textul și imaginile pleacă la Claude, din contul tău, și folosesc limitele tale: cam ",
};
const R_FORM_G = {
  ...R_FORM,
  name: [R_FORM.name[0], "de ex. Rucsac, căutarea Google"],
  intro:
    "Pui titlurile și descrierile pe care le ai, spui ce caută oamenii și ce pagină deschide reclama, apoi apeși o singură dată. Primești un set întreg, gata de copiat: până la 15 titluri și 4 descrieri, scrise doar din ce ai pus tu, fiecare numărat semn cu semn ca să încapă. Vezi și ce n-ar primi Google din cele de acum. Nu se publică nimic nicăieri. Textul pleacă la Claude, din contul tău, și folosește limitele tale: cam ",
};
const R_FORM_ANY = {
  what: [
    "Ce este și pentru cine",
    "de ex. mesaj pe WhatsApp pentru vecinii din bloc; meniul de prânz pentru cei de la birouri",
  ],
  head: ["Titlul sau subiectul, dacă are", "de ex. Sâmbătă curățăm curtea"],
  proof: [
    "De unde știi ce spui ca sigur (opțional)",
    "de ex. factura lucrării; am numărat eu câți au venit",
  ],
  name: ["Cum îi spui, ca să-l găsești mai târziu", "de ex. Mesajul pentru vecini"],
  posted: "L-am folosit deja",
  intro:
    "Spui ce este și pentru cine, lipești textul sau pui imaginea și apeși o singură dată. Primești întâi varianta mai puternică, gata de copiat, cu încă două idei, scrise doar din ce ai pus tu. O alege pe nevăzute un om închipuit de AI, dintre cele noi și a ta. Apoi vezi de ce prinde și ce face creierul celui care o primește. Nu se trimite nimic nimănui. Textul și imaginile pleacă doar la Claude, din contul tău, și folosesc limitele tale: cam ",
};
const rForm = (k) => (isAny(k) ? R_FORM_ANY : isSearch(k) ? R_FORM_G : R_FORM);
const R_PICTURE = {
  "reclama-imagine": "imaginea reclamei",
  postare: "pozele din postare",
  "poza-produs": "poza produsului; prima e cea principală",
  "pagina-produs": "capturi de pe telefon, de sus în jos",
  "pagina-acasa": "capturi de pe telefon, de sus în jos",
  altceva: "afișul, meniul sau poza",
};
S.adImgs = [];
/* imaginile care contează acum: cele puse la alt fel de material rămân în formular, dar nu se socotesc */
const adPics = () => ($("#rImgBox").hidden ? 0 : S.adImgs.length);
/* câte semne citesc cel mult: 4.000 de cuvinte și ceva loc; o imagine lipită din greșeală ca text are milioane */
const R_LONG = 40000;

/* ce bife au rost acum: cele pe care chiar le cere o regulă. „Locurile sunt limitate” n-are niciun număr de confirmat, deci
   acolo nu e nimic de bifat: propoziția se schimbă. Restul nu se arată, ca lista să rămână scurtă; dacă o afirmație apare
   abia pe imagine, bifa se poate pune la rezultat */
function adConfirms(o) {
  const by = new Map(checkAd(o).res.map((r) => [r.id, r])),
    on = (id) => !!by.get(id)?.asks;
  return {
    pret: on("r20"),
    termen: on("r22"),
    stoc: on("r23"),
    recenzii: on("r29"),
    dovezi: (!FARA() && o.kind !== "poza-produs") || on("r27") || on("r28"),
    oameni: on("r38"),
    pagina: on("r39") || on("r56"),
    eticheta: on("r34"),
    iesire: on("r68"),
  };
}
const adField = (id) => $(id).value.trim();
function adRead() {
  const free = (v) => (/^(gratis|gratuit)/i.test(v) ? "0" : v),
    kind = $("#rKind").value;
  return {
    kind,
    what: adField("#rWhat"),
    head: kind === "poza-produs" || isSearch(kind) ? "" : adField("#rHead"),
    ...(isSearch(kind) ? { search: adField("#rSearch"), page: adField("#rPage") } : {}),
    ...(isAny(kind) ? { then: adField("#rThen") } : {}),
    raw: $("#nScript").value.replace(/\r\n?/g, "\n").trim(),
    price: {
      now: adField("#rNow"),
      old: adField("#rOld"),
      min30: adField("#rMin"),
      ship: free(adField("#rShip")),
      end: adField("#rEnd"),
    },
    confirm: Object.fromEntries(
      [...document.querySelectorAll("#rConfirm input")]
        .filter((x) => x.checked && !x.closest("label").hidden)
        .map((x) => [x.value, true]),
    ),
    proof: adField("#rProof"),
    base: isAny(kind) ? "" : adField("#rBase"),
    platforms: isSearch(kind)
      ? ["google"]
      : isAny(kind)
        ? []
        : [...document.querySelectorAll("#rPlats input:checked")]
            .map((x) => x.value)
            .filter((id) => rPlats(kind).includes(id)),
    ...(R_PAGES.includes(kind) ? { from: adField("#rFrom") } : {}),
  };
}
/* sub titlurile și descrierile pentru Google, cât scrie: câte sunt și care nu încap */
function gTyped(raw) {
  const G = gRead(raw.slice(0, R_LONG));
  if (!G.all.length)
    return "Un titlu are cel mult 30 de semne, o descriere cel mult 90. Rândurile scurte sunt luate drept titluri; dacă vrei altfel, pune deasupra „Titluri:” și „Descrieri:”.";
  const long = G.all.filter((x) => x.n > G_MAX[x.k]);
  return `${upFirst(gMany("t", G.t.length))} și ${gMany("d", G.d.length)}. ${
    long.length
      ? `Nu încap: ${long
          .slice(0, 6)
          .map((x) => `${gAt(x)} (${x.n} din ${G_MAX[x.k]})`)
          .join(", ")}${long.length > 6 ? " și altele" : ""}.`
      : "Încap toate."
  }`;
}
/* întrebările din formular, cu vorbele potrivite felului ales */
function adAsks(kind) {
  const A = rForm(kind);
  const put = (label, input, [t, ex]) => {
    document.querySelector(label).textContent = t;
    $(input).placeholder = ex;
  };
  put("label[for=rWhat]", "#rWhat", A.what);
  put("label[for=rHead]", "#rHead", A.head);
  put("label[for=rProof]", "#rProof", A.proof);
  put("label[for=nTitle] [data-fmt=ad]", "#nTitle", A.name);
  $("#nPosted").closest("label").querySelector("[data-fmt=ad]").textContent = A.posted;
  const intro = $("#rCalls").closest("p").firstChild;
  if (intro.nodeType === 3) intro.textContent = A.intro;
  for (const x of document.querySelectorAll("#rConfirm input"))
    x.closest("label").querySelector("span").firstChild.textContent = `${rConfirm(x.value, kind)}.`;
}
/* formularul se potrivește după felul ales și după ce scrie în text */
function adSync() {
  const o = adRead(),
    kind = o.kind,
    photo = kind === "poza-produs",
    any = isAny(kind),
    search = isSearch(kind),
    calls = adCalls(kind);
  adAsks(kind);
  adDayBox();
  $("#rTextLab").textContent = R_TEXT[kind];
  $("#rCalls").textContent = `${calls} ${de(calls)}cereri`;
  /* la „altceva”, ce este materialul ajută și fără Claude: la un toast, laudele sunt la locul lor */
  $("#rWhatBox").classList.toggle("cx", !any);
  $("#rPlatBox").hidden = any || search;
  $("#rThenBox").hidden = !any;
  $("#rSearchBox").hidden = !search;
  $("#rPageBox").hidden = !search;
  const note = search
    ? gTyped(o.raw)
    : any && !o.raw && !FARA()
      ? "N-ai încă un text? Scrie pe scurt faptele: ce, când, unde, cât costă. Varianta nouă iese din ele."
      : "";
  $("#rTextNote").hidden = !note;
  $("#rTextNote").textContent = note;
  $("#rHeadBox").hidden = photo || search;
  $("#rPrice").hidden = photo;
  $("#rProofBox").hidden = photo;
  $("#rBaseBox").hidden = photo || any;
  $("#rImgBox").hidden = search || kind === "reclama-text" || kind === "reclama-video";
  $("#rFromBox").hidden = !R_PAGES.includes(kind);
  adPlatBox(o);
  const said = { ...o, text: o.raw.slice(0, R_LONG), confirm: {}, pics: adPics() },
    res = checkAd(said).res,
    cuts = res.some((r) => r.id === "r20" && !r.na),
    show = adConfirms(said);
  for (const x of document.querySelectorAll("#rConfirm input")) {
    const box = x.closest("label"),
      quoted = res
        .filter((r) => r.asks === x.value)
        .flatMap((r) => /^(?:„[^”]*”(?:, )?)+/.exec(r.detail)?.[0] || []);
    box.hidden = !show[x.value];
    box.querySelector(".small").textContent = quoted.length
      ? `în text scrie ${quoted.join(", ")}`
      : "";
  }
  $("#rConfirmBox").hidden = !Object.values(show).some(Boolean);
  $("#rPriceHint").innerHTML =
    cuts && !o.price.old
      ? "<b>Ai scris de o reducere.</b> Pune prețurile aici, ca să se poată verifica dacă e adevărată."
      : "Completează ce apare în text sau pe imagine. Cu cifrele de aici se verifică dacă reducerea e adevărată.";
  /* la „altceva” prețurile rămân închise până le deschide omul; rândul de sus îi spune doar că ar fi de pus */
  $("#rPriceTag").textContent =
    any && cuts && !o.price.old ? "ai scris de o reducere: pune prețurile aici" : "";
  if (cuts && !o.price.old && !S.adPriceTouched && !any) $("#rPrice").open = true;
  if (!S.adImgs.length) adNote();
}
/* Locurile potrivite felului ales. Cât n-a bifat omul nimic, le ghicim: întâi rețeaua pe care o numește el, apoi cele
   obișnuite. */
function adPlatBox({ kind, what, raw }) {
  const fit = rPlats(kind),
    boxes = [...document.querySelectorAll("#rPlats input")];
  for (const x of boxes) x.closest("label").hidden = !fit.includes(x.value);
  if (S.adPlatTouched && boxes.some((x) => x.checked && fit.includes(x.value))) return;
  const named = adNamed(kind, what, raw),
    on = /^p(oza|agina)/.test(kind)
      ? ["site"]
      : named.length
        ? named
        : kind === "postare"
          ? ["facebook", "instagram"]
          : ["meta"];
  for (const x of boxes) x.checked = on.includes(x.value);
}
/* la o reclamă nepublicată ziua e azi, deci nu mai întreb de ea; setFmt cheamă funcția la orice schimbare */
function adDayBox() {
  const ad = fmtNow() === "ad",
    off = ad && !$("#nPosted").checked,
    label = document.querySelector("label[for=nDay]");
  for (const x of [$("#nDay"), label]) x.hidden = off;
  /* întrebarea obișnuită se ține minte aici: funcția rulează și înainte ca bucata asta de pagină să fie citită toată */
  S.dayAsk ??= label.textContent;
  label.textContent = ad && isAny($("#rKind").value) ? "Ziua în care l-ai folosit" : S.dayAsk;
  /* câmpul e obligatoriu, iar unul gol și ascuns ar opri formularul fără nicio vorbă */
  if (off && !$("#nDay").value) $("#nDay").value = today();
}
/* setFmt o cheamă când omul alege „Reclamă, pagină sau altceva” */
function adForm() {
  const pick = $("#rKind");
  if (!pick.options.length) {
    pick.innerHTML = R_KINDS.map(
      ([k, t]) => `<option value="${k}">${esc(R_PICK[k] || t)}</option>`,
    ).join("");
    $("#rPlats").innerHTML = R_PLATS.map(
      ([k, t]) => `<label><input type="checkbox" name="rplat" value="${k}"> ${esc(t)}</label>`,
    ).join("");
    $("#rConfirm").innerHTML = Object.entries(R_CONFIRM)
      .map(
        ([k, t]) =>
          `<label class="tick"><input type="checkbox" value="${k}"><span>${esc(t)}.<span class="small"></span></span></label>`,
      )
      .join("");
  }
  /* poza o judecă doar Claude */
  for (const x of pick.options) x.disabled = FARA() && x.value === "poza-produs";
  adSync();
}
{
  let wait = 0;
  $("#newBox").addEventListener("input", (e) => {
    if (fmtNow() !== "ad") return;
    if (e.target.name === "rplat") S.adPlatTouched = true;
    clearTimeout(wait);
    wait = setTimeout(adSync, 200);
  });
  /* câmpurile se schimbă pe loc când alegi alt fel de material */
  $("#rKind").addEventListener("change", adSync);
  $("#nPosted").addEventListener("change", adDayBox);
  $("#rPrice summary").addEventListener("click", () => {
    S.adPriceTouched = true;
  });
}

/* ---------- imaginile din formular ---------- */
function adNote(text) {
  const n = S.adImgs.length;
  $("#rImgNote").textContent =
    text ||
    (n
      ? `${n} din ${R_PICS}`
      : `Cel mult ${R_PICS}: ${R_PICTURE[$("#rKind").value] || "imagini"}.`);
}
function adThumbs() {
  $("#rThumbs").innerHTML = S.adImgs
    .map(
      (x, i) =>
        `<figure><img src="${esc(x.url)}" alt="Imaginea ${i + 1}"><button type="button" class="ghost" data-ad-drop="${i}" aria-label="Scoate imaginea ${i + 1}">Scoate</button></figure>`,
    )
    .join("");
  adNote();
  if (fmtNow() === "ad") adSync();
}
function adClear() {
  for (const x of S.adImgs) URL.revokeObjectURL(x.url);
  S.adImgs = [];
}
async function adAdd(files) {
  const no = [];
  for (const f of files) {
    if (S.adImgs.length >= R_PICS) {
      no.push(`am păstrat primele ${R_PICS}`);
      break;
    }
    const ok =
      /^image\/(jpeg|png|webp)$/.test(f.type) &&
      (await createImageBitmap(f).then(
        (bm) => (bm.close?.(), true),
        () => false,
      ));
    if (ok) S.adImgs.push({ blob: f, url: URL.createObjectURL(f) });
    else
      no.push(
        `${f.name ? `„${cut(f.name, 40)}”` : "o imagine"} nu se poate citi: pune un JPG, PNG sau WebP`,
      );
  }
  adThumbs();
  if (no.length) adNote(`${S.adImgs.length} din ${R_PICS}; ${no.join("; ")}`);
}
$("#rImg").addEventListener("change", async (e) => {
  const files = [...e.target.files];
  e.target.value = "";
  await adAdd(files);
});

/* ---------- pornirea ---------- */
/* ce lipsește din formular: [mesajul, câmpul]; null dacă e bun */
function adMissing(o, name) {
  const n = adPics(),
    lei = (v) => !v || moneyNum(v) != null;
  if (!name)
    return [`Spune-i cumva, ca ${isAny(o.kind) ? "să-l" : "s-o"} găsești mai târziu.`, "#nTitle"];
  if (FARA() && o.kind === "poza-produs")
    return ["Poza o judecă Claude, deci merge doar în varianta din claude.ai.", "#rKind"];
  if (!FARA() && !o.what)
    return [
      isAny(o.kind)
        ? "Scrie ce este și pentru cine, într-un rând."
        : "Scrie ce vinzi și pentru cine, într-un rând.",
      "#rWhat",
    ];
  if (o.kind === "poza-produs" && !n) return ["Pune poza produsului.", "#rImg"];
  if (isSearch(o.kind) && !gRead(o.raw.slice(0, R_LONG)).all.length)
    return [
      FARA()
        ? "Lipește titlurile și descrierile, câte una pe rând."
        : "Scrie măcar un titlu, chiar și doar numele produsului. Restul setului îl primești la sfârșit.",
      "#nScript",
    ];
  if (o.kind !== "poza-produs" && !o.raw && !o.head && !(n && S.sample))
    return ["Lipește textul sau pune imaginea pe care e scris.", "#nScript"];
  const w = words(o.raw.slice(0, R_LONG * 2)).length;
  if (w > 4000 || o.raw.length > R_LONG)
    return [
      `Textul e prea lung: ${fmt(Math.max(w, 1))} ${de(w)}cuvinte, ${fmt(o.raw.length)} ${de(o.raw.length)}semne. Lipește doar ${isAny(o.kind) ? "partea care contează" : "pagina asta, fără meniuri, recenzii și alte produse"}.`,
      "#nScript",
    ];
  for (const [k, id, t] of [
    ["now", "#rNow", "Prețul de acum"],
    ["old", "#rOld", "Prețul tăiat"],
    ["min30", "#rMin", "Cel mai mic preț din 30 de zile"],
    ["ship", "#rShip", "Livrarea"],
  ])
    if (!lei(o.price[k])) return [`${t} se scrie cu cifre, de exemplu 119 sau 119,90.`, id];
  if (o.base && !(fnum(o.base) > 0 && fnum(o.base) < 100))
    return ["Câți din 100: scrie un număr între 0 și 100, de exemplu 2 sau 2,5.", "#rBase"];
  return null;
}
const newAd = (x) => ({
  at: new Date().toLocaleString("ro-RO"),
  atISO: new Date().toISOString(),
  version: RV,
  state: {},
  ...x,
});
const adClone = (x) => JSON.parse(JSON.stringify(x));
/* ce a scris omul, ca analiza veche să se poată deschide exact cum era */
const adGiven = (d) =>
  Object.fromEntries(
    [
      "kind",
      "what",
      "head",
      "search",
      "page",
      "from",
      "then",
      "raw",
      "price",
      "confirm",
      "proof",
      "base",
      "platforms",
      "images",
      "imgNote",
      "pics",
    ]
      .filter((k) => d[k] !== undefined)
      .map((k) => [k, d[k]]),
  );
const adArchive = (d) =>
  S.db.doc("analyses/" + oldId(d.slug, d.analysis)).set({
    slug: d.slug,
    format: "ad",
    at: d.analysis.at || "",
    atISO: d.analysis.atISO || "",
    analysis: d.analysis,
    raw: d.raw || "",
    input: adGiven(d),
    savedAt: new Date().toISOString(),
  });
/* Dacă există deja una cu același nume și aceeași zi, îi păstrez testele, iar analiza ei trece la cele vechi. */
async function adBefore(doc) {
  const ex = await S.db.doc("ads/" + doc.slug).get();
  if (!ex.exists) return "";
  const o = ex.data() || {};
  if (Array.isArray(o.tests) && !doc.tests?.length) doc.tests = o.tests;
  if (!isObj(o.analysis) || o.analysis.partial || o.analysis.atISO === doc.analysis.atISO)
    return "";
  await adArchive({ ...o, slug: doc.slug });
  return "; analiza dinainte e la „Analize mai vechi”";
}
async function adStore(doc, note) {
  if (!S.db) throw { message: "aici nu există bază de date" };
  if (!fitAd(doc)) throw { message: "analiza e prea mare pentru baza de date" };
  doc.analysis.state.save = { s: "ok", m: note };
  delete doc.analysis.partial;
  try {
    await S.db.doc("ads/" + doc.slug).set(adClone(doc));
  } catch (err) {
    delete doc.analysis.state.save;
    throw err;
  }
}
const adKept = (doc) => {
  S.ads = (S.ads || []).filter((d) => d.slug !== doc.slug).concat([doc]);
};
/* ce se vede pe ecran cât rulează */
function adShow(doc) {
  Object.assign(S, {
    liveDoc: doc,
    liveFrames: [],
    unsaved: null,
    flash: null,
    oldDoc: null,
    ffDirty: null,
    abEdit: null,
    newBoxTouched: true,
  });
  $("#newBox").open = false;
  renderResult(doc, true);
  toTop();
}
const adLimits = async () => {
  try {
    return S.sample ? await S.sample.limits() : null;
  } catch {
    return null;
  }
};
const adSaveErr = (err) =>
  `nu s-a salvat: ${err?.message || err?.code || "baza de date nu răspunde"}. Rezultatul întreg rămâne doar pe ecran, până reîncarci pagina.`;
async function submitAd() {
  if ((S.db && !S.canEdit) || S.running) return;
  const btn = $("#bGo"),
    note = $("#goNote"),
    o = adRead(),
    name = adField("#nTitle"),
    wrong = adMissing(o, name);
  if (wrong) {
    note.textContent = wrong[0];
    $(wrong[1])?.focus();
    return;
  }
  S.running = true;
  btn.disabled = true;
  dayFill();
  const day = $("#nDay").value || today(),
    posted = $("#nPosted").checked,
    lim = await adLimits();
  let pack = null;
  if (adPics())
    try {
      note.textContent = "Se pregătesc imaginile…";
      pack = await adPack(
        S.adImgs.map((x) => x.blob),
        lim,
      );
    } catch (err) {
      note.textContent = err.message || "Imaginile nu se pot citi.";
      S.running = false;
      btn.disabled = false;
      return;
    }
  note.textContent = "";
  const doc = {
    slug: `ad-${adSlug(name) || "fara-nume"}-${day.replace(/-/g, "")}`,
    format: "ad",
    name,
    day,
    ...(posted ? {} : { draft: true }),
    ...o,
    images: [],
    pics: pack ? pack.blobs.length : 0,
    ...(pack ? { imgNote: pack.note } : {}),
    source: "app",
    tests: [],
    analysis: newAd(),
  };
  S.packs = S.packs || {};
  if (pack) S.packs[doc.slug] = pack;
  else delete S.packs[doc.slug];
  S.pick = null;
  adShow(doc);
  let saved = false;
  try {
    const ctx = mkCtxR(doc, {
      pack: adFit(pack, lim),
      noImg: pack && !lim?.images ? "aici Claude nu poate primi imagini" : "",
    });
    let lost = "";
    if (pack && S.assets)
      try {
        ctx.st("look", "run", "se salvează imaginile…");
        for (const b of pack.blobs) doc.images.push((await S.assets.upload(b)).id);
      } catch {
        doc.images = [];
        lost =
          "; imaginile nu s-au putut salva, deci la o reluare de mai târziu se judecă doar textul";
      }
    let kept = "",
      ready = false;
    if (S.db)
      try {
        kept = await adBefore(doc);
        ready = true;
      } catch {}
    if (ready)
      ctx.keep = async () => {
        try {
          await S.db.doc("ads/" + doc.slug).set(halfAd(doc));
        } catch {}
      };
    await runAd(ctx);
    ctx.st("save", "run");
    try {
      if (S.db && !ready) kept = await adBefore(doc);
      await adStore(doc, "salvat" + kept + lost);
      saved = true;
      setStep("save", "ok", doc.analysis.state.save.m);
    } catch (err) {
      ctx.st("save", "err", adSaveErr(err));
    }
  } catch (err) {
    doc.analysis.state.save = {
      s: "err",
      m: "analiza s-a oprit: " + (err?.message || err?.code || "o greșeală neașteptată"),
    };
  } finally {
    S.running = false;
    btn.disabled = !!S.db && !S.canEdit;
    S.unsaved = saved ? null : doc;
    if (saved) adKept(doc);
    renderResult(doc, false);
    renderAds();
  }
}

/* ---------- reluarea ---------- */
async function rerunAd(src, mode) {
  S.running = true;
  S.noCache = true;
  const btn = $("#bGo"),
    doc = adClone(src);
  btn.disabled = true;
  delete doc.id;
  const old = isObj(src.analysis) ? adClone(src.analysis) : null,
    all = mode === "all" || !old;
  /* la o analiză refăcută, ce era rămâne la locul lui până vine ceva nou */
  const A = all
    ? newAd({
        rerunOf: old?.atISO || null,
        ...Object.fromEntries(
          ["look", "claims", "advice", "rewrite", "panel"]
            .filter((k) => old?.[k] != null)
            .map((k) => [k, old[k]]),
        ),
      })
    : { ...old, state: isObj(old.state) ? old.state : {} };
  doc.analysis = A;
  S.pick = doc.slug;
  adShow(doc);
  let ok = false,
    back = false;
  try {
    const lim = await adLimits();
    let pack = null,
      noImg = "";
    if (doc.pics)
      try {
        pack = adFit(await adPackFromDoc(doc), lim);
        if (!pack)
          noImg = lim?.images
            ? "imaginile n-au fost salvate"
            : "aici Claude nu poate primi imagini";
      } catch (err) {
        noImg = err?.message || "imaginile salvate nu s-au putut citi";
      }
    const ctx = mkCtxR(doc, { pack, noImg });
    ctx.all = all;
    if (all && old && !old.partial) await adArchive({ ...src, slug: doc.slug });
    /* „update” ar uni copia cu ce era: un pas terminat între timp (R.due, R.unread) ar rămâne scris ca nefăcut */
    ctx.keep = async () => {
      try {
        await S.db.doc("ads/" + doc.slug).set(halfAd(doc));
      } catch {}
    };
    if (all) {
      await runAd(ctx);
      if (old) {
        if (!A.psych?.items?.length && old.psych) A.psych = old.psych;
        if (!RUN_R.some((k) => A.state[k]?.s === "ok"))
          throw {
            back: true,
            message: `Claude n-a răspuns la niciun pas (${ctx.rl ? "ai atins limita de folosire; încearcă mai târziu" : "legătura cu el nu merge acum"}), deci a rămas analiza dinainte.`,
          };
        for (const k of RUN_R)
          if (A.state[k]?.s === "err" && A[k] && !/dinainte/.test(A.state[k].m))
            A.state[k].m += "; a rămas ce era dinainte";
      }
    } else await resumeAd(ctx);
    ctx.st("save", "run");
    await adStore(
      doc,
      all ? "analiza nouă e salvată; cea dinainte e la „Analize mai vechi”" : "reluat și salvat",
    );
    ok = true;
    setStep("save", "ok", A.state.save.m);
  } catch (err) {
    if (err?.back) {
      back = true;
      try {
        await S.db.doc("ads/" + doc.slug).set({ ...adClone(doc), analysis: old });
      } catch {}
      S.flash = { slug: doc.slug, m: err.message };
    } else {
      A.state.save = { s: "err", m: adSaveErr(err) };
      setStep("save", "err", A.state.save.m);
    }
  } finally {
    S.running = false;
    S.noCache = false;
    btn.disabled = !S.canEdit;
    if (ok || back) adKept(back ? src : doc);
    S.unsaved = ok || back ? null : doc;
    S.pick = ok || back ? doc.slug : null;
    renderResult(back ? src : doc, false);
    renderAds();
  }
}

/* ---------- butoanele din rezultat ---------- */
const findAd = (slug) =>
  [S.oldDoc, S.unsaved, S.running ? S.liveDoc : null].find((d) => isAd(d) && d.slug === slug) ||
  (S.ads || []).find((d) => d.slug === slug) ||
  null;
/* pune la loc o reclamă schimbată (o bifă, un test) și o salvează; dacă baza nu răspunde, spune și rămâne pe ecran */
async function adChange(doc, up) {
  const next = { ...doc, ...up };
  if (S.unsaved?.slug === doc.slug) S.unsaved = next;
  else adKept(next);
  if (S.liveDoc?.slug === doc.slug) S.liveDoc = next;
  S.flash = null;
  if (S.db && S.unsaved !== next)
    try {
      await S.db.doc("ads/" + doc.slug).update(adClone(up));
    } catch (err) {
      S.flash = {
        slug: doc.slug,
        m: `schimbarea nu s-a salvat (${err?.message || err?.code || "baza nu răspunde"}): se vede doar pe ecran, până reîncarci pagina`,
      };
    }
  renderResult(next, false);
  renderAds();
  return next;
}
/* reclama de acum sau o variantă, pusă înapoi în formular */
async function adRefill(doc, piece) {
  setFmt("ad");
  const P = isObj(doc.price) ? doc.price : {},
    page = R_PAGES.includes(doc.kind),
    put = (id, v) => {
      $(id).value = v ?? "";
    };
  put("#nTitle", piece ? `${String(doc.name || "").replace(/ \(nou\)$/, "")} (nou)` : doc.name);
  put("#rKind", doc.kind);
  put("#rWhat", doc.what);
  put("#rHead", piece ? piece.head : doc.head);
  put("#rSearch", doc.search);
  put("#rPage", doc.page);
  put("#rFrom", doc.from);
  put("#rThen", doc.then);
  put("#nScript", piece ? [piece.body, piece.act].filter(Boolean).join("\n") : doc.raw);
  for (const [id, k] of [
    ["#rNow", "now"],
    ["#rOld", "old"],
    ["#rMin", "min30"],
    ["#rShip", "ship"],
    ["#rEnd", "end"],
  ])
    put(id, P[k]);
  put("#rProof", doc.proof);
  put("#rBase", doc.base);
  S.adPlatTouched = true;
  for (const x of document.querySelectorAll("#rPlats input"))
    x.checked = rPlatsOf(doc).includes(x.value);
  /* stocul de ieri nu mai e cel de azi */
  for (const x of document.querySelectorAll("#rConfirm input"))
    x.checked = !!doc.confirm?.[x.value] && !(x.value === "stoc" && doc.day !== today());
  $("#nPosted").checked = !piece && !doc.draft;
  S.postedTouched = true;
  $("#nDay").value = piece || doc.draft ? today() : doc.day || today();
  adDayBox();
  adClear();
  const mem = S.packs?.[doc.slug];
  try {
    const pack = mem || (await adPackFromDoc(doc));
    S.adImgs = (pack?.blobs || []).map((b) => ({ blob: b, url: URL.createObjectURL(b) }));
  } catch {}
  adThumbs();
  const nb = $("#newBox");
  nb.open = true;
  S.newBoxTouched = true;
  $("#goNote").textContent = !piece
    ? "Schimbă ce vrei și apasă „Pornește analiza”. Analiza de acum rămâne la „Analize mai vechi”."
    : page
      ? "Varianta e doar o bucată din pagină. Pune sub ea restul textului (livrarea, returul, firma), apoi apasă „Pornește analiza”."
      : `Varianta e în formular, ca ciornă.${S.adImgs.length ? " Imaginea e cea veche: schimb-o dacă ai refăcut-o." : ""} Apasă „Pornește analiza”.`;
  nb.scrollIntoView({
    behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth",
    block: "start",
  });
}
async function adSaveAgain(doc) {
  S.flash = { slug: doc.slug, m: "se salvează…" };
  renderResult(doc, false);
  try {
    const kept = await adBefore(doc);
    await adStore(doc, "salvat" + kept);
    S.unsaved = null;
    S.flash = null;
    S.pick = doc.slug;
    adKept(doc);
  } catch (err) {
    S.flash = { slug: doc.slug, m: adSaveErr(err) };
  }
  renderResult(doc, false);
  renderAds();
}
async function adCopy(b, text, more = "") {
  const m = b.parentElement.querySelector("[data-copy-msg]");
  try {
    await navigator.clipboard.writeText(text);
    if (m) m.textContent = `Copiat.${more}`;
  } catch {
    if (m) m.textContent = "Nu pot copia direct aici: selectează textul și copiază-l de mână.";
  }
}
document.addEventListener("click", async (e) => {
  const b = e.target.closest(
    "[data-ad-copy],[data-ad-use],[data-ad-edit],[data-ad-save],[data-ad-drop],[data-ab-copy],[data-ab-edit]",
  );
  if (!b) return;
  const k = b.dataset;
  if (k.adDrop != null) {
    const [x] = S.adImgs.splice(+k.adDrop, 1);
    if (x) URL.revokeObjectURL(x.url);
    return adThumbs();
  }
  if (k.abCopy != null)
    return adCopy(b, b.closest(".lesson").querySelector("[data-ab-text]").textContent);
  const doc = findAd(k.slug);
  if (!doc) return;
  const R = doc.analysis?.rewrite,
    at = +(k.adCopy ?? k.adUse),
    /* cu răspunsurile de pe fișă, cum se și vede */
    piece = at ? R?.alts?.[at - 1] : adFilled(doc);
  if (k.adCopy != null && piece) {
    const todo = adOpen(piece);
    return adCopy(
      b,
      [piece.head, piece.body, piece.act].filter(Boolean).join("\n\n"),
      todo ? ` Atenție, are ${todo} ${rTalk(doc.kind).before}.` : "",
    );
  }
  if (S.running) return;
  if (k.adUse != null && piece) return adRefill(doc, piece);
  if (k.adEdit != null) return adRefill(doc, null);
  if (k.adSave != null) return adSaveAgain(doc);
  if (k.abEdit != null) {
    S.abEdit = { slug: doc.slug, i: +k.abEdit };
    S.ffDirty = null;
    renderResult(doc, false);
    document.querySelector("#sec-nums form.abf")?.scrollIntoView({ block: "center" });
  }
});
document.addEventListener("change", async (e) => {
  const t = e.target;
  if (t.dataset?.adTick) {
    const doc = findAd(t.dataset.slug);
    if (!doc || doc.old || S.running) return;
    const next = adClone({ ...doc, confirm: { ...doc.confirm, [t.dataset.adTick]: t.checked } });
    putRulesR(next);
    adRescore(next);
    await adChange(doc, { confirm: next.confirm, analysis: next.analysis });
    /* bifa a dispărut odată cu problema: cine merge cu tastatura rămâne în rezultat, fără ca pagina să sară */
    $("#resCard")?.focus({ preventScroll: true });
  }
  if (t.dataset?.abShow != null) {
    const doc = findAd(t.dataset.slug),
      test = doc && adTests(doc)[+t.dataset.abShow];
    if (test)
      t.closest(".lesson").querySelector("[data-ab-text]").textContent = abLesson(test, doc.kind, {
        cifre: t.checked,
      });
  }
});
/* secțiunile deschise de om rămân deschise */
document.addEventListener(
  "toggle",
  (e) => {
    const id = e.target.dataset?.fold,
      slug = id && (picked() || S.unsaved || S.liveDoc || latestAnalyzed())?.slug;
    if (!slug) return;
    if (S.adFold?.slug !== slug) S.adFold = { slug, ids: new Set() };
    S.adFold.ids[e.target.open ? "add" : "delete"](id);
  },
  true,
);

/* ---------- cifrele unui test ---------- */
document.addEventListener("input", (e) => {
  const f = e.target.closest?.("form.abf");
  if (f) S.ffDirty = f.dataset.slug;
});
document.addEventListener("submit", async (e) => {
  const f = e.target.closest("form.abf");
  if (!f) return;
  e.preventDefault();
  const doc = findAd(f.dataset.slug),
    btn = f.querySelector("button[type=submit]"),
    msg = f.querySelector("[data-msg]");
  if (!doc || btn.disabled) return;
  const val = (k) => String(f.elements[k]?.value || "").trim(),
    num = (k) => (val(k) ? readCount(val(k)) : null);
  for (const [k, t] of [
    ["av", "Câți au văzut varianta A"],
    ["af", "Câți au făcut lucrul numărat la A"],
    ["bv", "Câți au văzut varianta B"],
    ["bf", "Câți au făcut lucrul numărat la B"],
  ])
    if (val(k) && num(k) == null) {
      msg.textContent = `${t}: scrie un număr întreg, de exemplu 1200 sau 1.200.`;
      f.elements[k].focus();
      return;
    }
  const at = f.dataset.at != null ? +f.dataset.at : null,
    old = adTests(doc);
  const test = {
    at: at != null && old[at]?.at ? old[at].at : new Date().toISOString(),
    ce: cut(val("ce"), 120),
    a: { n: cut(val("an"), 160), v: num("av"), f: num("af") },
    b: { n: cut(val("bn"), 160), v: num("bv"), f: num("bf") },
    la: val("la"),
    from: val("from"),
    to: val("to"),
    same: f.elements.same.checked,
  };
  const wrong = abWrong(test);
  if (wrong) {
    msg.textContent = wrong;
    return;
  }
  btn.disabled = true;
  msg.textContent = "Se socotește…";
  S.ffDirty = null;
  S.abEdit = null;
  if (S.adFold?.slug !== doc.slug) S.adFold = { slug: doc.slug, ids: new Set() };
  S.adFold.ids.add("nums");
  await adChange(doc, {
    tests: at != null ? old.map((t, i) => (i === at ? test : t)) : old.concat([test]),
  });
  $("#sec-nums")?.scrollIntoView({ block: "nearest" });
});

/* cât timp nu e niciun rezultat, textul de sus vorbește despre ce a ales omul */
for (const x of document.querySelectorAll("input[name=fmt]"))
  x.addEventListener("change", () => {
    if (!S.running && !$("#resCard")) renderResultBox();
  });
try {
  if (localStorage.getItem("lab-fmt") === "ad") setFmt("ad");
} catch {}
