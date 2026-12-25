/* ---------- ideile: drumul lor și ce vede omul ---------- */
/* „un clip”, „o postare”: ce a pus omul, cum îi zice el */
const hIdeiUn = (want) => (want.de === "clip" ? "un clip" : H_IDEE_DE[want.de]);
const hIdeiNume = ({ want }) =>
  want.mod === "alege"
    ? "alegi între ideile tale"
    : want.mod === "idei"
      ? "vrei idei"
      : `ce faci după ${hIdeiUn(want)} care ${want.mod === "prins" ? "a" : "n-a"} mers`;
/* poate căuta pagina asta pe internet? se află o singură dată, iar butonul apare abia după aceea */
let H_WEB = null;
function hIdeiWeb() {
  if (!H_WEB && S.sample)
    H_WEB = Promise.resolve(S.sample.limits?.())
      .catch(() => null)
      .then((l) => {
        S.web = !!l?.webSearch;
        if (S.web)
          hShown()
            .filter((t) => t.idei && !H.live.has(t.n))
            .forEach(hDrawTurn);
      });
  return !!S.web;
}
const hIdeiSay = (t, done, txt, more = {}) =>
  hLive(t, txt, {
    done,
    total: 3,
    note: "Durează cam un minut. Lasă pagina deschisă.",
    wait: false,
    ...more,
  });
/* ideile primite deja în discuția asta, ca să nu vină din nou */
const hIdeiFacute = (t) =>
  hPrev(t)
    .flatMap((m) => (m.idei ? [...m.idei.alese, ...m.idei.alte] : []))
    .map((x) => x.idee)
    .slice(-20);
/* materialul despre care vorbește: numai cel din discuția asta, nu ultimul trecut vreodată prin filtre */
function hIdeiBrief(t, want) {
  const B = hBriefFor(t, want, { now: "" }, []),
    last = B.material ? null : hPrev(t).findLast((m) => m.doc),
    la = hIdeiLa(want, t.om);
  return {
    ...B,
    ask: hEnds(t.om || "(doar o poză)", 3000, 600),
    material: B.material || (last && hCardSource(last.doc)?.txt) || "",
    la,
    /* cum se scrie și cum se publică nu ajută la ales */
    lazi: hLaZi(`${la.join(" ")} ${t.om}`, 12)
      .filter((x) => x.cand === "cand-alegi" && la.some((k) => x.tema?.includes(k)))
      .slice(0, 3),
    facute: hIdeiFacute(t),
  };
}
/* Cifre, nume sau promisiuni pe care omul nu le-a scris, scăpate în ce s-ar rosti. „Trei roți” dintr-o scenă nu sunt un fapt despre
   el: se spun abia de la cifrele mari sau cu preț, procent ori ani. */
const hIdeiMarca = (t, L) => {
  const own = hMine(t);
  return L.map((x) => ({
    ...x,
    extra: hBrought(own, `${x.idee}\n${x.prima}`, t.la)
      .filter((l) => !/^un nume nou.*(?:Sf[âa]nt|Cr[ăa]ciun|Pa[șs]t|Mo[șs]|Revelion|Anul)/u.test(l))
      .filter((l) => !/^cifr\S+ (?:\d{1,2}(?:, )?)+$/.test(l))
      .slice(0, 3),
  }));
};
const hIdeiKeep = (t, I) => {
  t.idei = I;
  t.spus = hIdeiText(I).slice(0, 12000);
  hSave(t);
};
/* Un răspuns stricat la o acoladă dă totuși bucățile lui întregi. cate = câte trebuie, când se potrivesc după loc. */
const hIdeiAsk = (t, prompt, lista, cheie, cate = 1) =>
  hAskJson(t, prompt).catch((err) => {
    const L = err?.code === "invalid_json" && !hSaidDanger(err.text) && hIntregi(err.text, cheie);
    if (L && L.length >= cate) return { [lista]: L };
    throw err;
  });
/* pe toate le notează trei oameni închipuiți, amestecate cu ideile fixe */
async function hIdeiAles(t, want, L) {
  const mixed = hIdeiMix(L),
    V = hIdeiVote(await hIdeiAsk(t, hIdeiJudgePrompt(want, mixed), "oameni", "cine"), mixed);
  if (!V) throw { code: "invalid_json", message: "notele n-au venit întregi" };
  return V;
}
/* false: n-a ieșit nimic de folosit, deci se răspunde ca la o întrebare */
async function hIdeiRun(t, want) {
  hWave(new Map(), { cap: "" });
  hIdeiWeb();
  const go = { alege: hAlegeRun, prins: hDupaRun, cazut: hDupaRun }[want.mod] || hIdeiNoi,
    ok = await go(t, want, hIdeiBrief(t, want));
  if (ok) t.stare = "gata";
  return ok;
}
/* Ce e gata se păstrează după fiecare pas: dacă notele sau ultima mână nu vin, omul are totuși ideile. */
async function hIdeiNoi(t, want, brief) {
  hIdeiSay(t, 0, "Doi scriitori caută idei, fiecare din alte locuri…");
  const got = await Promise.allSettled(
      hIdeiDrumuri(want).map((d) => hIdeiAsk(t, hIdeiPrompt(want, brief, d), "idei", "idee")),
    ),
    bad = got.filter((x) => x.status === "rejected").map((x) => x.reason),
    danger = bad.find((e) => hSaidDanger(e?.text) || e?.code === "cancelled");
  if (danger || bad.length === got.length) throw danger || bad[0];
  const all = hIdei(...got.map((x) => x.value));
  if (all.length < 3) return false;
  const I = { want, alese: all.slice(0, want.cate), alte: all.slice(want.cate), ales: false };
  hIdeiKeep(t, I);
  try {
    hIdeiSay(
      t,
      1,
      `Am ${all.length} idei. Trei oameni închipuiți de AI le notează, fără să știe cine le-a scris…`,
      { text: `Din astea alegem:\n${all.map((x) => `- ${x.idee}`).join("\n")}` },
    );
    const V = await hIdeiAles(t, want, all).catch((err) => {
      if (H_STOP.includes(err?.code)) throw err;
      hIdeiLipsa(t, err, "Alegerea");
    });
    if (V) {
      const [alese, alte] = hIdeiPrimele(V.L, want.cate, `${want.despre} ${t.om}`);
      Object.assign(I, { ales: true, cati: V.cati, alese, alte });
      hIdeiKeep(t, I);
    }
    hIdeiSay(t, 2, V ? "Repar locurile unde ar pleca omul…" : "Scriu cum le faci…");
    const best = I.alese,
      v = await hIdeiAsk(
        t,
        hIdeiFinalPrompt(want, brief, best, best[0].clar === false),
        "idei",
        "idee",
        best.length,
      );
    I.alese = hIdeiMarca(t, hIdeiFinale(v, best));
    I.intreb = hIdeeT(v?.intreb, 220);
    I.lasat = hIdeeT(v?.lasat, 240);
    hIdeiKeep(t, I);
  } catch (err) {
    hIdeiLipsa(t, err, "Ultima mână");
  }
  return true;
}
function hIdeiLipsa(t, err, ce) {
  if (hSaidDanger(err?.text)) throw err;
  t.nota = `${ce} n-a mai venit (${errMsg(err)}). Ce e mai jos e bun de folosit.`;
}
/* Ideile lui, notate la un loc cu două ale noastre și cu cele fixe; fiecare iese cu locul slab reparat. */
async function hAlegeRun(t, want, brief) {
  hIdeiSay(t, 0, "Pun ideile tale în aceeași formă, ca să poată fi comparate…");
  const own = [...hPrev(t), t].map((m) => m.om).join("\n"),
    { ale, mele } = hAleLui(await hAskJson(t, hAlegePrompt(want, brief)), own);
  if (!ale.length) return false;
  const I = { want, alese: ale, alte: [], ales: false };
  hIdeiKeep(t, I);
  try {
    hIdeiSay(t, 1, "Trei oameni închipuiți de AI le notează, fără să știe care e a ta…");
    const V = await hIdeiAles(t, want, [...ale, ...mele]),
      lui = V.L.filter((x) => x.vorbe),
      top = V.L.find((x) => !x.vorbe),
      /* una de-a noastră se arată doar dacă le bate limpede pe toate ale lui */
      best = [...lui, ...(top && top.puncte >= lui[0].puncte + H_PESTE ? [top] : [])];
    Object.assign(I, {
      ales: true,
      cati: V.cati,
      alese: best,
      egal: lui.length > 1 && lui[0].puncte - lui[1].puncte < 5,
    });
    hIdeiKeep(t, I);
    hIdeiSay(t, 2, "Repar la fiecare locul slab, cu vorbele tale…");
    const v = await hAskJson(t, hAlegeFinalPrompt(want, brief, best));
    I.alese = hIdeiMarca(t, hIdeiFinale(v, best));
    I.pentru_ca = hIdeeT(v?.pentru_ca, 240);
    I.lasat = hIdeeT(v?.lasat, 240);
    hIdeiKeep(t, I);
  } catch (err) {
    hIdeiLipsa(t, err, I.ales ? "Ultima mână" : "Notele");
  }
  return true;
}
async function hDupaRun(t, want, brief) {
  const { mod } = want,
    C = hDupaCifre(t.om),
    said = hDupaSocotit(mod, C),
    facts = [
      said.lung,
      C.zile != null && `e pus de ${hCount(C.zile, "o zi", "zile")}`,
      C.raman != null && `au rămas ${C.raman} din 100${C.sec ? ` la secunda ${C.sec}` : ""}`,
      said.altfel,
    ].filter(Boolean),
    prins = mod === "prins",
    B = { ...brief, socotit: facts.join("; ") },
    steps = { total: prins ? 2 : 1 };
  hIdeiSay(
    t,
    0,
    prins ? "Caut întrebarea care i-a ținut pe oameni…" : "Caut ce i-a făcut să plece…",
    { ...steps, note: "Durează sub un minut. Lasă pagina deschisă." },
  );
  const v = await hAskJson(t, (prins ? hPrinsPrompt : hCazutPrompt)(want, B)),
    dupa = hDupa(mod, v, { la: brief.la, C });
  if (!dupa) return false;
  const all = dupa.clip ? hIdei(prins ? v : { idei: [v.idee] }) : [],
    /* pe TikTok reluarea n-a ajutat, iar un clip obișnuit nu e încă un semn: atunci unul singur, ca probă */
    cate = !prins || said.altfel || dupa.la.join() === "tiktok" ? 1 : 3,
    I = { want, dupa, alese: all.slice(0, cate), alte: all.slice(cate, 5), ales: false };
  if (!prins && all[0]) {
    I.alese = hIdeiMarca(t, hIdeiFinale({ idei: [v.idee] }, all));
    I.alte = [];
  }
  hIdeiKeep(t, I);
  if (!prins || all.length < 3) return true;
  try {
    hIdeiSay(
      t,
      1,
      "Trei oameni închipuiți de AI le notează, fără să știe al cui e fiecare…",
      steps,
    );
    const V = await hIdeiAles(t, want, all);
    Object.assign(I, {
      ales: true,
      cati: V.cati,
      alese: hIdeiMarca(t, V.L.slice(0, cate)),
      alte: V.L.slice(cate, 5),
    });
    hIdeiKeep(t, I);
  } catch (err) {
    hIdeiLipsa(t, err, "Alegerea");
  }
  return true;
}
/* Fără Claude nu se scriu idei, dar locurile din care vin, întrebările cu care le alegi și planul de după un clip merg. */
const H_PROBE = [
  "Se vede ceva ciudat în primele 3 secunde, cu sunetul oprit?",
  "Se poate strica ceva sau nu știi cum iese?",
  "Știi cui i-ai trimite-o și cu ce vorbe?",
  "O poți face săptămâna asta, cu ce ai?",
];
function hIdeiFara(t) {
  const mod = hIdeiMod(t.om);
  if (!mod) return false;
  const want = hIdeiWant({ idei: { mod } }, t.om),
    la = hIdeiLa(want, t.om),
    dupa = mod === "prins" || mod === "cazut";
  hIdeiKeep(t, {
    want,
    alese: [],
    alte: [],
    ales: false,
    ...(dupa
      ? { dupa: hDupa(mod, {}, { la, C: hDupaCifre(t.om) }) }
      : {
          locuri:
            mod === "alege"
              ? H_PROBE
              : hIdeiDrumuri(want)
                  .flatMap((d) => [...d.din.slice(0, 3), ...d.forme.slice(0, 1)])
                  .map((x) => hUp(x.slice(2))),
        }),
  });
  t.stare = "gata";
  return true;
}

/* ---------- ce se vede ---------- */
/* „numărul 1 în țară”: ce n-a intrat în idei și ce se poate arăta cinstit în loc */
const hIdeiLasat = (I) => hIdeeRow("Ce am lăsat pe dinafară:", I.lasat);
/* când toate au primit aceleași voturi, se spune o singură dată, la sfârșit */
const hIdeiLaFelVot = (I) =>
  I.ales && I.alese.length > 1 && I.alese.every((x) => x.peste === I.alese[0].peste)
    ? I.alese[0].peste || 0
    : 0;
const hIdeiVotTot = (I) => {
  const n = hIdeiLaFelVot(I);
  return n
    ? `${hDin3(n, I.cati || 3).replace(/pus-o$/, "pus")} ${I.alese.length === 2 ? "amândouă ideile" : "toate ideile"} de mai sus peste una obișnuită. `
    : "";
};
const hIdeeRow = (name, v) => (v ? `<p><b>${name}</b> ${esc(hUp(hDot(v)))}</p>` : "");
/* „1. Pui telefonul jos. 2. Torni.” devine o listă */
function hIdeePasi(v) {
  const L = String(v || "")
    .split(/(?:^|\s)\d{1,2}[.)]\s+/)
    .map((x) => x.trim())
    .filter(Boolean);
  return L.length > 1
    ? `<p><b>Cum o faci:</b></p><ol>${L.map((x) => `<li>${esc(hUp(hDot(x)))}</li>`).join("")}</ol>`
    : hIdeeRow("Cum o faci:", v);
}
const hDin3 = (n, all) =>
  all === 1
    ? `${n ? "A" : "N-a"} pus-o`
    : n === all
      ? `${all === 3 ? "Toți trei" : "Amândoi"} au pus-o`
      : `${n === 2 ? "Doi" : n ? "Unul" : "Niciunul"} din ${all === 3 ? "trei" : "doi"} ${n === 2 ? "au" : n ? "a" : "n-a"} pus-o`;
function hIdeeVot(x, I) {
  const jos = (v) => v.replace(/^\p{Lu}(?=\p{Ll})/u, (c) => c.toLowerCase()),
    sent = [...new Set((x.trimisa || []).map((v) => jos(v).replace(/[.\s]+$/, "")))];
  return [
    I.ales &&
      x.peste > 0 &&
      !hIdeiLaFelVot(I) &&
      `${hDin3(x.peste, I.cati || 3)} peste o idee obișnuită`,
    sent.length
      ? `Cine o vede ar trimite-o ${sent.join("; ")}`
      : x.cui && `Cine o vede ar trimite-o ${jos(x.cui)}`,
    x.dezbina &&
      "La ea s-au despărțit: unuia îi place mult, altuia deloc. Întreabă și un om din jur",
    x.facuta === "des" && !x.web && "Pare făcută des",
    !S.web && !x.web && x.cauta && `Vezi câți au făcut-o deja: caută „${x.cauta}”`,
  ]
    .filter(Boolean)
    .map((v) => esc(hDot(v)))
    .join(" ");
}
const H_CAUT = new Map();
/* locul de pe ecran și ideea: după „Mai încearcă”, în același loc stă alta */
const hCautK = (at, x) => `${at}|${x.idee}`;
/* un singur rând: cum stă, ce s-a găsit și ce schimbi; linkurile sunt numai https și numai dintre cele întoarse de căutare */
function hIdeeWebHtml(at, x) {
  const st = H_CAUT.get(hCautK(at, x)),
    W = x.web;
  if (st === "merge")
    return '<p class="small" role="status">Caut pe internet cine a mai făcut-o… Durează până la un minut.</p>';
  if (!W) return st ? `<p class="warn">${esc(st)}</p>` : "";
  const links = W.linkuri.map(
    (l) =>
      `<a href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">${esc(l.ce || new URL(l.url).hostname.replace(/^www\./, ""))}</a>`,
  );
  return `<p><b>${H_LIBER[W.e]}</b> ${links.length ? `Am găsit: ${links.join("; ")}.` : "N-am găsit-o făcută; poate e nouă, poate n-am căutat destul de bine."}${W.altfel ? ` <b>Ca să fie a ta:</b> ${esc(hUp(hDot(W.altfel)))}` : ""}</p>`;
}
function hIdeeCard(t, x, k, { cap = "", nr = true } = {}) {
  const I = t.idei,
    { want } = I,
    clip = want.de === "clip" || want.de === "film",
    at = `${t.n}:${k}`,
    ask = `Scrie-mi ${want.de === "campanie" ? "prima postare" : { clip: "clipul", film: "începutul filmului", postare: "postarea", reclama: "reclama" }[want.de]} pentru ideea asta: ${x.idee} Se vede: ${x.se_vede} Prima propoziție: ${x.prima}${x.apoi ? ` Ce se întâmplă: ${x.apoi}` : ""}`,
    more = `${hIdeeRow(clip ? "Ce se întâmplă:" : "Ce scrii mai departe:", x.apoi)}${hIdeeRow("Ce așteaptă omul:", x.apoi ? "" : x.asteapta)}${hIdeePasi(x.cum)}${hIdeeRow("Ai nevoie de:", x.aduce)}${hIdeeRow("De ce prinde:", x.de_ce)}${hIdeeRow("Ce am pus eu, că n-ai spus:", x.completat)}`,
    vot = hIdeeVot(x, I);
  return `<li class="card idee">${cap ? `<p class="small">${cap}</p>` : ""}<h4>${nr ? `${k + 1}. ` : ""}${esc(hDot(x.idee))}</h4>${hIdeeRow("Ce are bun:", x.bun)}${hIdeeRow("Ce îi lipsea:", x.lipsa)}${hIdeeRow(clip ? "Se vede întâi:" : "Imaginea:", x.se_vede)}${hIdeeRow(clip ? "Prima propoziție:" : "Primul rând:", x.prima)}${x.extra?.length ? `<p><b>E adevărat?</b> N-ai scris asta: ${esc(hDot(x.extra.join("; ")))}</p>` : ""}${more ? `<details class="card more1"><summary>${x.cum ? "Cum o faci" : "Ce se întâmplă"}</summary>${more}</details>` : ""}${vot ? `<p class="small">${vot}</p>` : ""}${S.sample ? `<div class="row cx">${hBtn(`data-h-ask="${esc(ask)}"`, clip ? "Scrie textul" : "Scrie-o")}${hIdeiWeb() && !x.web ? hBtn(`data-h-cauta="${at}"${H_CAUT.get(hCautK(at, x)) === "merge" ? " disabled" : ""}`, "Caută cine a mai făcut-o", "lnk") : ""}</div>` : ""}<div data-h-web="${at}">${hIdeeWebHtml(at, x)}</div>${carSubIdee(t, k)}</li>`;
}
const hIdeiFold = (title, body) =>
  body ? `<details class="card more1"><summary>${title}</summary>${body}</details>` : "";
const hIdeiAlte = (title, L) =>
  hIdeiFold(
    `${title} (${L.length})`,
    L.length ? `<ul>${L.map((x) => `<li>${esc(hDot(x.idee))}</li>`).join("")}</ul>` : "",
  );
const H_PARIU =
  "Pe clipurile altora, deja făcute, cine a citit tot textul a ghicit clipul mare de 37 de ori din 50; din noroc ar fi ghicit 25. La idei încă nefăcute n-a probat nimeni.";
const hIdeiSigur = (I, cine) =>
  `<p class="small"><b>Cât de sigur:</b> e un pariu, nu o promisiune. ${I.ales ? `${cine} ${I.cati === 1 ? "De data asta a răspuns unul singur, deci ia-o mai încet. " : ""}${hIdeiVotTot(I)}${H_PARIU}` : "Nimeni nu știe dinainte ce prinde."}</p>`;
const H_ORD = ["prima", "a doua", "a treia", "a patra", "a cincea", "a șasea"];

/* cât de aproape e de o idee obișnuită, cu aceleași cuvinte ca rândul de sub ea; clar = o trece cu cel puțin zece puncte */
const hIdeiCat = (x) => (x.peste > 1 ? "puțin peste" : "cam cât");

/* „care din astea trei?” */
function hAlegeHtml(t, I) {
  const lui = I.alese.filter((x) => x.vorbe),
    ord = (x) => H_ORD[(x.nr || 1) - 1],
    [a, b] = lui,
    una = lui.length === 1,
    why = I.pentru_ca ? `, ${esc(I.pentru_ca.replace(/^\p{Lu}/u, (c) => c.toLowerCase()))}` : "",
    head = !I.ales
      ? "Ideile tale, duse până la capăt."
      : una
        ? a.clar === false
          ? `Așa cum ai spus-o, e ${hIdeiCat(a)} o idee obișnuită. Mai jos e cu locul slab reparat.`
          : `Merită făcută${why}`
        : a.clar === false
          ? `Așa cum le-ai spus, și cea mai bună e ${hIdeiCat(a)} o idee obișnuită. Pornește de la ${ord(a)}${why}`
          : I.egal
            ? `${hUp(ord(a))} și ${ord(b)} au ieșit aproape la egalitate. Fă-o întâi pe cea pe care o poți filma mâine; eu aș începe cu ${ord(a)}${why}`
            : `Fă-o pe ${ord(a)}${why}`;
  return `<p><b>${hDot(head)}</b></p><ol class="idei">${I.alese
    .map((x, k) =>
      hIdeeCard(t, x, k, {
        nr: false,
        cap: x.vorbe
          ? `${una ? "Ideea ta" : `${hUp(ord(x))} ta idee`}: „${esc(cut(x.vorbe, 110))}”`
          : `Și una de la mine: a ieșit mai sus decât ${una ? "a ta" : "ale tale"}.`,
      }),
    )
    .join(
      "",
    )}</ol>${hIdeiLasat(I)}${hIdeiSigur(I, `Trei oameni închipuiți de AI au notat ${una ? "ideea ta amestecată" : "ideile tale amestecate"} cu ale mele, fără să știe care e a cui.`)}`;
}
/* după un clip */
const hDupaSpune = (ce) =>
  `<p><b>Spune-mi despre ce era</b>, pe ce rețea e și câte vizualizări are, față de cât faci de obicei. ${ce}</p>`;
function hPrinsHtml(t, I) {
  const D = I.dupa,
    tk = D.la.join() === "tiktok",
    q = D.intrebarea ? `: „${esc(D.intrebarea.replace(/^[„"]|[”"]$/g, ""))}”` : "",
    unul = I.alese.length === 1,
    lung = D.lung ? ` Ai făcut ${esc(hDot(D.lung))}` : "",
    head =
      !D.clip && S.sample
        ? `${hDupaSpune("Îți scriu ce faci mai departe, cu zile cu tot.")}<p>Până atunci, un lucru sigur: nu face „partea a doua”. Pune aceeași întrebare despre alt lucru.</p>`
        : D.altfel
          ? `<p><b>${esc(D.altfel)}</b>${lung}</p>`
          : tk
            ? `<p><b>${hDot(`Fă un singur clip cu aceeași întrebare${q}`)} Restul planului rămâne cum era.</b>${lung} Pe TikTok n-a ajutat nici subiectul reluat, nici întrebarea reluată, deci ia-l ca pe o probă.</p>`
            : `<p><b>${hDot(`Pune aceeași întrebare despre alt lucru${q}`)} Nu face „partea a doua”.</b>${lung}</p>`,
    cards = I.alese.length
      ? `<ol class="idei">${I.alese.map((x, k) => hIdeeCard(t, x, k, { nr: !unul, cap: D.zile[k] ? `Îl pui ${esc(D.zile[k])}` : "" })).join("")}</ol>`
      : D.zile.length && !S.sample
        ? `<p><b>Când le pui:</b> ${esc(D.zile.join("; "))}.</p>`
        : "",
    slab =
      I.ales && I.alese[0].clar === false
        ? `<p>Și cel mai bun e ${hIdeiCat(I.alese[0])} o idee obișnuită: ia-l ca pe un punct de pornire.</p>`
        : "",
    stop = tk
      ? "dacă nici ăsta nu trece de vizualizările tale obișnuite, nu mai face altul la fel."
      : "după al treilea, cel mult al cincilea, sau mai devreme, când doi la rând stau la vizualizările tale obișnuite. Atunci schimbi întrebarea.",
    unde =
      tk || D.la.includes("youtube")
        ? ""
        : D.la.length
          ? ` Pe ${esc(hNumeLa(D.la))} nu s-a măsurat.`
          : " Pe TikTok nu s-a văzut un câștig din reluare.";
  return `${head}${slab}${cards}<p><b>Când te oprești:</b> ${stop}</p><p><b>Ce nu refaci:</b> ${D.nu ? `${esc(hUp(hDot(D.nu)))} ` : ""}Același subiect, refăcut, a adunat la mijloc 12 din 100 cât prima dată.</p>${hIdeiAlte(unul ? "Dacă merge și ăsta, mai ai" : "Dacă și ăștia merg, mai ai", I.alte)}${hIdeiFold("De ce așa", hIdeeRow("Ce i-a ținut:", D.din_ce))}<p class="small"><b>Cât de sigur:</b> ${hIdeiVotTot(I)}Planul s-a măsurat pe YouTube, la conturi mari, și urcă mai ales clipul obișnuit; încă unul uriaș nu promite nimeni.${unde}</p>`;
}
function hCazutHtml(t, I) {
  const D = I.dupa,
    clip = I.want.de === "clip" || I.want.de === "film",
    stie = D.motiv !== "nu-stiu",
    lung = D.lung ? ` Ai făcut ${esc(hDot(D.lung))}` : "",
    /* întâi ce se știe sigur, din cifre; abia apoi ce presupun */
    sigur = D.asteapta
      ? `<p><b>Mai așteaptă până ${esc(D.asteapta)}.</b> Se judecă după 7 zile, lângă ce faci tu de obicei, nu lângă cel mai bun.${lung}</p>`
      : D.altfel
        ? `<p><b>${esc(D.altfel)}</b>${lung}</p>`
        : "",
    motiv = sigur
      ? stie
        ? `<p>Ce văd până atunci: ${H_MOTIV[D.motiv]}. ${D.semn ? esc(hUp(hDot(D.semn))) : ""}</p>`
        : ""
      : `<p><b>${stie ? `Cel mai probabil, ${H_MOTIV[D.motiv]}.` : "Din ce mi-ai spus, nu se poate ști încă de ce."}</b> ${D.semn ? esc(hUp(hDot(D.semn))) : ""}${lung}</p>`,
    cere =
      !D.clip && S.sample
        ? hDupaSpune("")
        : D.cere
          ? `<p><b>Ca să știu sigur:</b> ${esc(D.cere)}</p>`
          : "";
  return `${sigur}${motiv}${D.clip && D.schimba ? `<p><b>Schimbă un singur lucru:</b> ${esc(hUp(hDot(D.schimba)))}</p>` : ""}${stie ? "" : cere}${I.alese.length ? `<ol class="idei">${I.alese.map((x, k) => hIdeeCard(t, x, k, { nr: false, cap: "Aceeași grijă, spusă altfel" })).join("")}</ol>` : ""}${stie ? cere : ""}${hIdeiFold(
    "Cum afli ce a fost",
    `<ul><li>${clip ? "Oamenii pleacă în primele secunde" : "A ajuns la oameni, dar puțini s-au oprit"}: nu se vede din prima despre ce e.</li><li>${clip ? "Rămân până la capăt, dar sunt puțini" : "Cei care s-au oprit au reacționat, dar sunt puțini"}: subiectul privește prea puțină lume. Leagă-l de o grijă a tuturor.</li><li>L-au făcut deja zeci de oameni și n-a mers la nimeni: lasă-l.</li>${clip ? "<li>Un fel nou de clip îl judeci după cinci clipuri pe YouTube sau șapte pe TikTok, nu după unul.</li>" : ""}</ul>${clip ? "<p>Montajul, muzica și ora nu sunt locul unde cauți întâi.</p>" : ""}`,
  )}<p class="small"><b>Cât de sigur:</b> e o presupunere din ce mi-ai spus. O singură încercare nu e un verdict: și la conturile bune, cele mai multe rămân mici. La clipuri, același subiect refăcut la fel a prins cam o dată din zece.</p>`;
}
function hIdeiFaraHtml(I) {
  const alege = I.want.mod === "alege";
  return `<p><b>${alege ? "Trece fiecare idee prin întrebările astea. Câștigă cea cu cele mai multe „da”." : "Ia locurile astea pe rând și spune la fiecare un lucru din ziua ta."}</b></p><ul>${I.locuri.map((x) => `<li>${esc(hDot(x))}</li>`).join("")}</ul>${alege ? "" : `<p>Apoi păstreaz-o pe cea la care răspunzi „da” de cele mai multe ori:</p><ul>${H_PROBE.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>`}<p class="small">Fără Claude nu pot scrie sau nota ideile în locul tău. Asta merge pe claude.ai.</p>`;
}
/* Fiecare idee e un card: ce e, ce se vede, prima propoziție. La o apăsare, cum se face și de ce prinde. */
/* din idei, un plan: intră primele, iar restul zilelor le umple planul */
const hIdeiPlan = (want) =>
  S.sample && ["clip", "postare"].includes(want.de) && H_TREBI.has("plan")
    ? `<p>${hBtn(`data-h-ask="Fă-mi un plan de postări pe două săptămâni, ${want.de === "clip" ? "doar clipuri, " : ""}cu ideile de mai sus în el"`, "Pune-le pe zile")}</p>`
    : "";
function hIdeiHtml(t) {
  const I = t.idei,
    { want, alese, alte = [] } = I,
    nota = t.nota ? `<p class="warn">${esc(t.nota)}</p>` : "";
  if (I.locuri) return nota + hIdeiFaraHtml(I);
  if (want.mod === "alege") return nota + hAlegeHtml(t, I);
  if (I.dupa) return nota + (want.mod === "prins" ? hPrinsHtml : hCazutHtml)(t, I);
  const slabe = I.ales && alese[0].clar === false;
  return `${nota}${slabe ? `<p><b>Niciuna nu mă convinge încă</b>: și cea mai bună e ${hIdeiCat(alese[0])} o idee obișnuită. Ia-le ca pe un punct de pornire.</p>` : ""}${want.despre ? "" : '<p class="small">Nu mi-ai spus ce faci, așa că am presupus că filmezi cu telefonul, fără să apari, pentru oameni din toată țara.</p>'}<ol class="idei">${alese.map((x, k) => hIdeeCard(t, x, k)).join("")}</ol>${hIdeiLasat(I)}${want.despre ? (I.intreb ? `<p><b>Ca să iasă și mai tare:</b> ${esc(I.intreb)}</p>` : "") : "<p><b>Ca să fie doar ale tale, spune-mi:</b> ce vezi sau faci tu zilnic și alții nu, pentru cine e și unde îl pui.</p>"}${hIdeiAlte("Celelalte idei", alte)}${hIdeiPlan(want)}${hIdeiSigur(I, `Trei oameni închipuiți de AI au notat ${hCount(alese.length + alte.length, "o idee", "idei")}, amestecate, fără să știe cine le-a scris.`)}`;
}
/* Caută o singură idee, la apăsare. Pleacă numai miezul ei, fără nimic din ce a spus omul despre el. */
async function hIdeiCauta(at) {
  const [n, k] = String(at).split(":"),
    x = hTurnOf(n)?.idei?.alese[+k],
    key = x && hCautK(at, x),
    acum = () => {
      const y = hTurnOf(n)?.idei?.alese[+k];
      return y?.idee === x.idee ? y : null;
    },
    put = () => {
      const y = acum(),
        e = document.querySelector(`[data-h-web="${CSS.escape(at)}"]`),
        b = document.querySelector(`[data-h-cauta="${CSS.escape(at)}"]`);
      if (y && e) e.innerHTML = hIdeeWebHtml(at, y);
      if (y && b) Object.assign(b, { disabled: H_CAUT.get(key) === "merge", hidden: !!y.web });
    };
  if (!x || !S.sample || H_CAUT.get(key) === "merge") return;
  const t = hTurnOf(n),
    ce = hIdeeCauta(x, hMine(t));
  if (!ce) {
    H_CAUT.set(
      key,
      "Ideea asta e legată de un nume sau de un loc, iar pe ele nu le trimit nicăieri. Scrie tu în căutarea rețelei, cu două-trei cuvinte, ce se întâmplă în ea.",
    );
    return put();
  }
  H_CAUT.set(key, "merge");
  put();
  const ctl = new AbortController(),
    late = setTimeout(() => ctl.abort(), 120000);
  try {
    const r = await S.sample(hCautaPrompt(t.idei.want, ce), {
        modelTier: "default",
        webSearch: true,
        cache: false,
        signal: ctl.signal,
      }),
      W = hCautat(salvageJSON(String(r?.text || "")), r?.sources),
      y = acum();
    if (!W) throw { message: "căutarea n-a întors nimic de citit" };
    if (y) {
      y.web = W;
      hSave(hTurnOf(n));
    }
    H_CAUT.delete(key);
    hSay(`${H_LIBER[W.e]} ${W.altfel}`);
  } catch (err) {
    H_CAUT.set(
      key,
      `Căutarea n-a mers${err?.code === "cancelled" ? "" : ` (${errMsg(err)})`}. Scrie tu în căutarea rețelei: „${ce}”. Durează un minut.`,
    );
  } finally {
    clearTimeout(late);
    put();
  }
}
