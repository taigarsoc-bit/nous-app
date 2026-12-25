/* ---------- discuția: ce a pus omul și ce a răspuns Nous, cu cea mai nouă sus ---------- */
/* O discuție e un document în `discutii`: {titlu, inceput, data, dinainte?, mesaje:[…]}; dinainte = discuția plină pe care o
   continuă. Un mesaj ține ce a scris omul, cum l-a luat
   Nous și răspunsul. Rezultatul unui filtru nu se copiază: mesajul ține doar numele documentului (doc: "ads/…"), iar fișa se
   face din el. Pozele sunt în assets, aici doar numele lor. */
const H = {
  talk: null,
  talks: [],
  /* pozele și videoul fiecărui mesaj, cât timp pagina e deschisă */
  files: new Map(),
  /* ce face Nous acum la un mesaj */
  live: new Map(),
  /* mesajele vechi deschise, cele la care se alege alt fel și cele pentru care omul a dat voie la vidIQ */
  open: new Set(),
  asks: new Set(),
  vq: new Set(),
  /* Discuția s-a umplut cât se lucra la un mesaj din ea: mesajul rămâne pe ecran, dar e al discuției vechi (n → discuția). */
  kept: new Map(),
  /* începuturile discuțiilor lungi, după id */
  kin: new Map(),
  /* rezultatele care n-au ajuns în bază: fără ea, fișele de aici se fac */
  docs: new Map(),
  run: null,
  /* câte discuții s-au cerut din bază, dacă mai sunt altele mai vechi și dacă tocmai se aduc */
  sub: null,
  deep: false,
  wait: false,
  /* trei cozi: ce e fiecare mesaj, răspunsurile din chat și filtrele */
  chain: { fel: Promise.resolve(), chat: Promise.resolve(), filtru: Promise.resolve() },
  waits: { fel: 0, chat: 0, filtru: 0 },
  saveErr: "",
};
/* Un document ține cel mult 256 KB. O discuție cu 40 de mesaje, sau în care n-ar mai încăpea un mesaj și răspunsul lui, merge
   mai departe în alta. */
const H_MAX = 40;
const H_ROOM = 250000;
const H_ANSROOM = 30000;
const hStamp = () =>
  `${new Date()
    .toISOString()
    .slice(0, 19)
    .replace(/[-:]/g, "")
    .replace("T", "-")}-${Math.random().toString(36).slice(2, 6)}`;
const hSleep = (ms) => new Promise((r) => setTimeout(r, ms));
/* Claude și baza de date pot veni mai târziu decât primul mesaj. */
const hCaps = new Promise((r) => (S.capsReady = r));
const hAtlas = new Promise((r) => (S.atlasReady = r));
let hFirstTalk = () => {};
const hTalksSeen = new Promise((r) => (hFirstTalk = r));
/* erori după care nu are rost să mai întreb o dată: omul a oprit, nu e voie sau s-a atins limita */
const H_STOP =
  "cancelled rate_limited not_granted sampling_disabled session_expired not_declared".split(" ");

/* ---------- salvarea: o singură scriere odată ---------- */
/* fără câmpuri goale; din ce s-a salvat nu se scoate nimic ca să încapă altceva */
function hBody(talk) {
  const d = JSON.parse(JSON.stringify(talk));
  delete d.id;
  /* cât se încearcă din nou, textul lipit de om stă o singură dată: o vorbire de o oră, pusă de două ori, n-ar mai încăpea */
  for (const m of d.mesaje) if (m.inainte?.om === m.om) delete m.inainte.om;
  return d;
}
const hBytes = (x) => new Blob([JSON.stringify(x)]).size;
/* mai încape mesajul ăsta, cu răspunsurile care se scriu acum? */
function hTight(talk, more) {
  const busy = talk.mesaje.filter((m) => H.live.has(m.n)).length;
  return talk.mesaje.length > 0 && hBytes([talk, more]) + H_ANSROOM * (busy + 1) > H_ROOM;
}
const hFull = (talk, more) => talk.mesaje.length >= H_MAX || hTight(talk, more);
/* Discuția plină rămâne cum e, iar cea nouă știe de unde vine. next = continuarea care există deja; after = capătul șirului,
   dacă e plin și el. */
function hGoOn(from, next = null, after = from) {
  for (const m of from.mesaje) if (H.live.has(m.n)) H.kept.set(m.n, from);
  for (const x of [from, after]) H.kin.set(x.id, x);
  const now = new Date().toISOString();
  H.talk = next || {
    id: hStamp(),
    titlu: "",
    inceput: now,
    data: now,
    dinainte: after.id,
    mesaje: [],
  };
  return H.talk;
}
const hTalkOf = (t) => H.kept.get(t.n) || H.talk;
/* ce e pe ecran: mesajele discuției și cele rămase în lucru din cea plină */
const hShown = () => [
  ...[...H.kept].map(([n, talk]) => talk.mesaje.find((m) => m.n === n)).filter(Boolean),
  ...(H.talk?.mesaje || []),
];
const hKin = (id) => (id && (H.kin.get(id) || H.talks.find((x) => x.id === id))) || null;
/* continuarea unei discuții pline */
const hNextOf = (id) =>
  (id && [...H.talks, ...H.kin.values()].find((x) => x.dinainte === id)) || null;
/* începutul poate să nu fie printre discuțiile citite: se aduce o dată, când e nevoie de el */
async function hKinIn(id) {
  if (!id || hKin(id) || !S.db) return hKin(id);
  try {
    const s = await S.db.doc("discutii/" + id).get(),
      x = s.exists && hReadTalk({ ...s.data(), id });
    if (x) H.kin.set(id, hWake(x));
  } catch {}
  return hKin(id);
}
/* Capătul șirului de discuții pornit dintr-una plină: acolo se scrie mai departe, ca să nu iasă două continuări. Întâi din cele
   citite de pagină. */
function hTailOf(talk) {
  const seen = new Set([talk.id]);
  let end = null;
  for (let x = hNextOf(talk.id); x && !seen.has(x.id); x = hNextOf(x.id)) {
    seen.add(x.id);
    end = hWake(x);
    H.kin.set(end.id, end);
  }
  return end;
}
/* În bază poate fi o continuare pe care pagina n-a citit-o. Mesajul nu o așteaptă: e deja pe ecran și salvat în discuția nouă
   (fresh), iar dacă se găsește, se mută lângă ea. Dacă baza nu răspunde, discuția merge oricum mai departe. */
async function hJoinTail(fresh, after) {
  const c = S.db.collection("discutii"),
    seen = new Set([after.id, fresh.id]);
  let end = null;
  try {
    for (let id = after.id; ; id = end.id) {
      const s = await c.where("dinainte", "==", id).get(),
        next = hReadTalk(
          s.docs.map((x) => ({ ...x.data(), id: x.id })).find((x) => !seen.has(x.id)),
        );
      if (!next) break;
      seen.add(next.id);
      end = next;
    }
  } catch {}
  /* cât s-a căutat, omul putea deschide alta */
  if (!end || H.talk !== fresh) return;
  end = hWake(end);
  H.kin.set(end.id, end);
  if (end.mesaje.length + fresh.mesaje.length > H_MAX || hTight(end, fresh.mesaje)) {
    fresh.dinainte = end.id;
    return void hSave(null, fresh);
  }
  /* cea nouă se șterge abia după ce mesajele ei stau sigur în cealaltă */
  try {
    await S.db
      .doc("discutii/" + end.id)
      .set(hBody({ ...end, data: fresh.data, mesaje: [...end.mesaje, ...fresh.mesaje] }));
  } catch {
    return;
  }
  if (H.talk !== fresh) return;
  end.mesaje.push(...fresh.mesaje);
  H.talk = end;
  hToSave.delete(fresh);
  hDraw();
  await hSave(null, end);
  try {
    await S.db.doc("discutii/" + fresh.id).delete();
  } catch {}
}
const hToSave = new Set();
let hSaving = null;
/* t = mesajul care s-a schimbat; după ora din `v` se știe care variantă a lui e mai nouă, dacă discuția e deschisă și pe
   alt ecran */
function hSave(t, mine = t ? hTalkOf(t) : H.talk) {
  if (t) t.v = Date.now();
  if (!S.db || !S.canEdit || !mine?.mesaje.length) return hSaving;
  mine.data = new Date().toISOString();
  hToSave.add(mine);
  hSaving ||= (async () => {
    /* pașii care vin unul după altul intră într-o singură scriere */
    await hSleep(60);
    for (const talk of hToSave) {
      hToSave.delete(talk);
      try {
        await S.db.doc("discutii/" + talk.id).set(hBody(talk));
        H.saveErr = "";
      } catch (err) {
        H.saveErr = err?.message || err?.code || "baza de date nu răspunde";
      }
      hTalkBar();
    }
    hSaving = null;
  })();
  return hSaving;
}
/* celălalt filtru prin care merită să treacă un clip care vinde */
const H_ALSO = {
  clip: [
    "Pare o reclamă filmată, așa că am verificat ce se spune. La imagini nu m-am uitat.",
    "Uită-te și la imagini",
    "Fișa pentru imagini, tot aici, spune:",
  ],
  "reclama-video": [
    "Textul pare să vândă ceva. La un clip nu verific legea reclamelor: prețul, graba, dovezile.",
    "Verifică și ca reclamă",
    "Fișa pentru legea reclamelor, tot aici, spune:",
  ],
};
/* Se citesc întâi cele mai noi discuții, ca pe telefon să nu vină toate deodată. „Arată încă” le cere și pe următoarele; până
   vin, sau dacă nu vin, rămân cele de pe ecran. Se cere una în plus, ca să se știe dacă mai sunt. */
const H_PAGE = 12;
function hTalksOn(n) {
  const was = H.sub,
    now = { n };
  H.sub = now;
  now.off = S.db
    .collection("discutii")
    .orderBy("data", "desc")
    .limit(n + 1)
    .onSnapshot(
      (s) => {
        if (H.sub !== now) return;
        if (H.wait) was?.off?.();
        H.wait = false;
        H.deep = s.docs.length > n;
        hTalksIn(s.docs.slice(0, n).map((d) => ({ ...d.data(), id: d.id })));
      },
      () => {
        if (H.sub !== now) return;
        if (!was) return hTalksIn([]);
        Object.assign(H, { sub: was, wait: false });
        hNote("Discuțiile mai vechi n-au venit. Mai încearcă o dată.");
        hTalkBar();
      },
    );
}
/* o discuție citită din bază: doar ce are forma așteptată */
const H_STARE = ["gata", "lucreaza", "cere", "gresit", "oprit"];
const H_FLAGS =
  "scurtat alege local vq scurt tacut tot vorba rupt refuzat motor ajutor cap nescris".split(" ");
const hCutStr = (v, n) => (typeof v === "string" ? v.slice(0, n) : "");
/* câte analize ține minte un mesaj că s-au făcut din el */
const H_MADE = 20;
function hReadMsg(m, i, old = 0) {
  const str = hCutStr;
  return {
    n: Number.isInteger(m.n) ? m.n : i + 1,
    v: Number.isInteger(m.v) ? m.v : 0,
    la: str(m.la, 40),
    om: str(m.om, 200000),
    fel: hHas(m.fel) ? m.fel : "",
    nume: str(m.nume, 90),
    stare: H_STARE.includes(m.stare) ? m.stare : "gata",
    ...(Array.isArray(m.poze)
      ? { poze: m.poze.filter((x) => typeof x === "string" && x).slice(0, R_PICS) }
      : {}),
    ...(typeof m.video === "string" ? { video: str(m.video, 120) } : {}),
    ...(typeof m.spus === "string" ? { spus: str(m.spus, 12000) } : {}),
    ...(Array.isArray(m.legi)
      ? { legi: m.legi.filter((x) => typeof x === "string").slice(0, 12) }
      : {}),
    ...(m.scris ? { scris: hReadWrote(m.scris) || undefined } : {}),
    ...(m.idei ? { idei: hReadIdei(m.idei) || undefined } : {}),
    ...(m.treaba ? { treaba: hReadTreaba(m.treaba) || undefined } : {}),
    ...(isObj(m.job) && H_TREBI.has(m.job.fel) && isObj(m.job.want)
      ? { job: { fel: m.job.fel, want: m.job.want } }
      : {}),
    ...(typeof m.doc === "string" ? { doc: str(m.doc, 300) } : {}),
    ...(typeof m.despre === "string" ? { despre: str(m.despre, 300) } : {}),
    ...(typeof m.nota === "string" && !m.nota.includes(H_TILL) ? { nota: str(m.nota, 400) } : {}),
    ...(typeof m.ce === "string" ? { ce: str(m.ce, 200) } : {}),
    ...(typeof m.sub === "string" ? { sub: str(m.sub, 40) } : {}),
    ...(H_ALSO[m.si] ? { si: m.si } : {}),
    ...(Number.isInteger(m.pereche) ? { pereche: m.pereche } : {}),
    ...Object.fromEntries(
      H_ASIDE.filter((k) => typeof m[k] === "string").map((k) => [k, str(m[k], 300)]),
    ),
    ...(typeof m.cerere === "string" ? { cerere: str(m.cerere, 300) } : {}),
    ...(Number.isInteger(m.inloc) ? { inloc: m.inloc } : {}),
    ...(m.cate > 0 ? { cate: Math.min(Math.round(m.cate), R_PICS) } : {}),
    ...Object.fromEntries(H_FLAGS.filter((k) => m[k]).map((k) => [k, true])),
    ...(isObj(m.minte)
      ? {
          minte: {
            pe_scurt: str(m.minte.pe_scurt, 300),
            segment: str(m.minte.segment, 20),
            cat_de_sigur: str(m.minte.cat_de_sigur, 20),
            de_ce: str(m.minte.de_ce, 200),
            contra: str(m.minte.contra, 90) || null,
            hotarare: ["da", "nu", "eu"].includes(m.minte.hotarare) ? m.minte.hotarare : "",
          },
        }
      : {}),
    ...(typeof m.ramas === "string"
      ? { ramas: str(m.ramas, 600).replace(new RegExp(`[^.]*${H_TILL}[^.]*\\.`), "") }
      : {}),
    ...(Array.isArray(m.facute) || typeof m.incercat === "string"
      ? {
          facute: [m.incercat, ...(Array.isArray(m.facute) ? m.facute : [])]
            .filter((x) => typeof x === "string" && x)
            .slice(-H_MADE),
        }
      : {}),
    ...(old < 2 && isObj(m.inainte)
      ? { inainte: hReadMsg({ om: m.om, ...m.inainte }, i, old + 1) }
      : {}),
  };
}
function hReadTalk(d) {
  if (!isObj(d) || typeof d.id !== "string" || !Array.isArray(d.mesaje)) return null;
  const str = hCutStr,
    mesaje = hObjs(d.mesaje).map((m, i) => hReadMsg(m, i));
  /* numărul e și numele mesajului pe ecran, deci nu se poate repeta */
  if (new Set(mesaje.map((m) => m.n)).size < mesaje.length) mesaje.forEach((m, i) => (m.n = i + 1));
  return mesaje.length
    ? {
        id: d.id,
        titlu: str(d.titlu, 90),
        inceput: str(d.inceput, 40),
        data: str(d.data, 40),
        ...(typeof d.dinainte === "string" && d.dinainte && d.dinainte !== d.id
          ? { dinainte: str(d.dinainte, 80) }
          : {}),
        mesaje,
      }
    : null;
}
function hTalksIn(list) {
  H.talks = list
    .map(hReadTalk)
    .filter(Boolean)
    .sort((a, b) => b.data.localeCompare(a.data));
  const mine = new Set([...H.kept.values(), H.talk].filter(Boolean));
  for (const x of H.talks)
    if (H.kin.has(x.id) && ![...mine].some((m) => m.id === x.id)) H.kin.set(x.id, x);
  /* Se deschide cea în care omul a scris ultima dată. Un răspuns terminat târziu sau un „Nu e asta” schimbă și o discuție mai
     veche, dar nu o pune înaintea ei. */
  const wrote = (x) => x.mesaje.at(-1).la || x.data;
  if (!H.talk && !H.fresh && H.talks[0])
    H.talk = hWake(H.talks.reduce((a, b) => (wrote(b) > wrote(a) ? b : a)));
  else
    for (const talk of mine) {
      const now = H.talks.find((x) => x.id === talk.id);
      if (now) hMeet(talk, hWake(now));
    }
  hFirstTalk();
  hDraw();
  hPassed();
  hFromKin();
}
/* o discuție care continuă alta își verifică textele și după ce s-a spus acolo */
async function hFromKin() {
  const id = H.talk?.dinainte;
  if (id && !hKin(id) && (await hKinIn(id)) && H.talk?.dinainte === id) hDraw();
}
/* Aceeași discuție poate fi deschisă pe telefon și pe calculator, iar fiecare scrie documentul întreg. Ca niciunul să nu
   șteargă ce a pus celălalt, de acolo se iau mesajele care lipsesc aici și variantele mai noi; la ce se lucrează aici nu se
   umblă. */
function hMeet(talk, now) {
  const mine = new Map(talk.mesaje.map((m) => [m.n, m])),
    there = new Map(now.mesaje.map((m) => [m.n, m]));
  for (const [n, m] of there)
    if (!mine.has(n) || (m.v > mine.get(n).v && !H.live.has(n))) mine.set(n, m);
  const gone = new Set([...mine.values()].map((m) => m.inloc));
  talk.mesaje = [...mine.values()].filter((m) => !gone.has(m.n)).sort((a, b) => a.n - b.n);
  if (now.data > talk.data) talk.data = now.data;
  /* ce lipsește acolo se scrie din nou */
  if (talk.mesaje.some((m) => !(there.get(m.n)?.v >= m.v))) hSave(null, talk);
}
/* Un mesaj rămas „în lucru” de la o pagină închisă nu mai lucrează nimeni la el. Analiza nouă poate să se fi terminat și
   doar mesajul să nu fi aflat: se hotărăște când se văd amândouă în bază; până atunci scrie că se încarcă. */
function hWakeOne(t) {
  if (t.stare !== "lucreaza" || H.live.has(t.n)) return;
  const there = (ref) => !ref || !S.db || S.loaded[ref.slice(0, ref.indexOf("/"))];
  if (t.inainte && !(there(t.doc) && there(t.inainte.doc))) return;
  t.stare = "oprit";
  if (!t.inainte) return;
  hSettle(t, "Pagina s-a închis înainte să termin sau lucrează încă pe alt ecran.");
  if (t.doc && hGrade(t) === 3) hTook(t, hDocOf(t.doc));
}
function hWake(talk) {
  talk.mesaje.forEach(hWakeOne);
  return talk;
}
/* altă discuție pe ecran; ce ținea pagina minte despre mesajele celei dinainte nu se amestecă */
function hSwitch(talk) {
  /* fără bază de date, de aici se ajunge înapoi la ea */
  if (H.talk) H.kin.set(H.talk.id, H.talk);
  H.talk = talk;
  for (const k of ["open", "asks", "vq", "files", "kept"]) H[k].clear();
  hDraw();
  hPassed();
  hToTop();
  hFromKin();
}
function hTalkNow() {
  if (!H.talk) {
    const now = new Date().toISOString();
    H.talk = { id: hStamp(), titlu: "", inceput: now, data: now, mesaje: [] };
  }
  return H.talk;
}

/* ---------- un mesaj nou ---------- */
const hStopper = (t) => {
  const L = H.live.get(t.n);
  if (!L) return undefined;
  L.ctl ||= new AbortController();
  return L.ctl.signal;
};
function hLive(t, txt, more = {}) {
  H.live.set(t.n, { ...(H.live.get(t.n) || {}), txt, ...more });
  hDrawTurn(t);
}
async function hSend(
  text,
  /* ales = ce s-ar fi ales din legi, știut dinainte de cine cheamă chatul fără pagină */
  {
    imgs = [],
    video = null,
    fel = "",
    despre = "",
    nume = "",
    pereche = 0,
    job = null,
    ales = null,
  } = {},
) {
  hSay("Am primit. Mă uit ce e.");
  /* discuția de dinainte poate să nu fi venit încă din bază; cine e în pericol n-o așteaptă */
  if (!H.talk && !H.fresh && window.claude && !inDanger(foldA(text))) {
    hNote("Am primit. Deschid discuția…");
    await Promise.race([hTalksSeen, hSleep(2500)]);
    hNote("");
  }
  let talk = hTalkNow();
  text = hWithLink(text, talk.mesaje.at(-1), fel);
  const t = {
    /* ora, ca două ecrane să nu dea același număr la două mesaje */
    n: Math.max(Date.now(), ...talk.mesaje.map((m) => m.n + 1)),
    la: new Date().toISOString(),
    om: text,
    fel,
    nume,
    stare: "lucreaza",
    ...(video ? { video: video.name } : {}),
    ...(imgs.length ? { cate: imgs.length } : {}),
    ...(despre ? { despre } : {}),
    ...(pereche ? { pereche } : {}),
    ...(job ? { job } : {}),
    ...(ales ? { ales } : {}),
  };
  /* mesajul care aștepta o completare e înlocuit de cel completat */
  const last = talk.mesaje.at(-1),
    swap =
      last?.stare === "cere" &&
      !last.alege &&
      ((last.om && text.includes(last.om)) ||
        (video && video.name === last.video) ||
        (!last.om && last.cate && imgs.length));
  let after = null;
  if (swap) talk.mesaje.pop();
  if (hFull(talk, t)) {
    if (swap) talk.mesaje.push(last);
    const tail = hTailOf(talk);
    after = tail || talk;
    talk = hGoOn(talk, tail && !hFull(tail, t) ? tail : null, after);
    t.n = Math.max(t.n, ...talk.mesaje.map((m) => m.n + 1));
  } else if (swap) t.inloc = last.n;
  /* după un „mulțumesc”, răspunsul pentru care mulțumește rămâne deschis */
  else if (last && !imgs.length && !video && hSmallTalk(text)) H.open.add(last.n);
  talk.mesaje.push(t);
  talk.titlu ||= hTitle(hLinks(text).rest || text, 60) || (video ? video.name : "O poză");
  H.files.set(t.n, { imgs, video });
  H.live.set(t.n, { txt: "Mă uit ce e…" });
  hDraw();
  hSave(t);
  if (after && talk.mesaje.length === 1 && S.db && H.deep) hJoinTail(talk, after);
  await hHandle(t);
  return t;
}
/* La „pune lângă link și textul”, omul trimite de multe ori doar textul. Linkul lui rămâne lângă el. */
function hWithLink(text, last, fel) {
  const wait = last?.stare === "cere" && !last.alege ? hLinks(last.om) : null;
  if (fel || !wait?.urls.length || hRealWords(wait.rest).length > 4) return text;
  if (hLinks(text).urls.length || hRealWords(text).length < 8) return text;
  return hSigns(text)?.fel === "intrebare" ? text : `${last.om}\n${text}`;
}
async function hHandle(t) {
  try {
    /* numerele nu așteaptă după Claude și nici după bază; mesajul se salvează când vin și ele */
    if (!hHas(t.fel) && hInDanger(t)) return void hCaps.then(() => hSave(t));
    await hCaps;
    await hBring(t);
    await hKinIn(hTalkOf(t)?.dinainte);
    /* Un video nu se păstrează nicăieri, iar pozele abia după ce le-a primit Claude: după reîncărcare trebuie puse din nou.
       Altfel aș judeca doar textul, fără să spun. */
    const had = H.files.get(t.n),
      lost =
        t.video && !had?.video
          ? "Videoul nu mai e în pagină. Pune-l"
          : t.cate && !had?.imgs?.length
            ? t.cate === 1
              ? "Poza nu mai e în pagină. Pune-o"
              : "Pozele nu mai sunt în pagină. Pune-le"
            : "";
    if (lost) {
      t.stare = "cere";
      t.spus = `${lost} din nou ${t.om ? "lângă text" : "în căsuță"} și trimite încă o dată.`;
      hGiveBack(t);
    } else if (hHas(t.fel) || !hInDanger(t)) {
      /* locul la coadă se ia înainte să înceapă mesajul următor: altfel unul recunoscut pe loc ar trece în față */
      let work = null;
      await hInTurn("fel", t, "Mă uit ce e…", async () => {
        if (!hHas(t.fel)) await hKnow(t);
        if (t.stare === "lucreaza" && hHas(t.fel)) (work = hWorkOn(t)).catch(() => {});
      });
      await work;
    }
  } catch (err) {
    if (err?.code === "cancelled") {
      t.stare = "oprit";
      if (!t.spus) t.nota = "Ai oprit-o tu.";
    } else {
      t.stare = "gresit";
      t.nota = hOops(err);
      /* aceeași cerere ar fi refuzată la fel */
      if (err?.code === "refused") t.refuzat = true;
    }
  } finally {
    hSettle(t);
    H.live.delete(t.n);
    /* s-a terminat sub un mesaj mai nou: rămâne deschis, ca rezultatul să nu se strângă tocmai când a venit */
    if (H.talk?.mesaje.at(-1) !== t) H.open.add(t.n);
    hDraw();
    hSave(t);
    hSay(hOutcome(t));
  }
}
/* ce se face cu un mesaj când se știe ce e */
async function hWorkOn(t) {
  if (t.fel === "intrebare")
    return hInTurn("chat", t, "Răspund pe rând: termin întâi întrebarea dinainte.", () => hChat(t));
  if (t.fel === "de-tinut-minte") return hRemember(t);
  const { video = null } = H.files.get(t.n) || {},
    lipsa = !H.vq.has(t.n) && hThin(t.om, t.fel, { pics: hPics(t), video, said: t.cerere });
  /* tot = omul a spus că atât e, sau a ales el ce e */
  return lipsa && !(lipsa === "scurt" && t.tot) ? hNeeds(t, lipsa) : hFilter(t);
}
/* Cine e în pericol primește întâi numerele la care răspunde un om, înaintea oricărui filtru și fără să treacă pe la Claude.
   Un text lung poate fi un scenariu în care un personaj spune asta: numerele stau sus, iar textul se citește mai departe, dacă
   nu vorbește limpede despre el însuși. O scrisoare sau un mesaj pentru cineva, cerut îndată după „vreau să mor”, poate fi un
   rămas-bun: nu-l scrie nimeni. Întoarce true dacă mesajul se oprește aici. Un semn nesigur nu oprește nimic: hDoubt. */
function hInDanger(t) {
  const said = foldA(t.om),
    long = t.om.length > 600,
    bye = !long && hHurt(t) && asksForLetter(said);
  if (!bye && !inDanger(said)) return false;
  t.ajutor = true;
  /* numerele sunt pe ecran înainte să plece ceva la Claude */
  hDrawTurn(t);
  if (long && !ownDanger(said)) return false;
  t.stare = "gata";
  return true;
}
/* „o postare despre cursul meu de pictură” e muncă; „o postare, să știe toți că îmi pare rău” poate fi un rămas-bun */
const H_JOB =
    /\b(?:hook|titlu|slogan|script|scenari|reclam|anunt|afis|descrier|caption|legenda|newsletter|thumbnail|reel)|\b(?:postare|clip|video|articol|text|mesaj)[a-z]* .*\b(?:despre|la (?:curs|atelier|magazin|produs)|pentru (?:curs|atelier|magazin|pagina|site|client|elev|invitat|copiii de la))/,
  H_BYE =
    /\b(?:sa (?:stie|afle|ramana|gaseasca|citeasca)|imi pare rau|iert[a-z]*|adio|ramas bun|iubesc|dor|toti|mam[aei]|tat[aei]|parint[a-z]*|copii(?:i|lor) mei|famili[a-z]*|ai mei)\b/;
const hForWork = (om) => {
  const said = foldA(om);
  return P_SHOP.test(said) || (H_JOB.test(said) && !H_BYE.test(said));
};
const hHurt = (t) =>
  hPrev(t)
    .slice(-3)
    .some((m) => m.ajutor);
/* Când nu poate răspunde Claude, cine tocmai a spus că e în pericol vede din nou numerele, nu legi despre altceva. */
function hHelpAgain(t) {
  if (!hPrev(t).at(-1)?.ajutor) return false;
  hHelpInstead(t);
  return true;
}
/* Vorbele știute nu prind toți oamenii în pericol. Îi mai recunoaște Claude, când se uită ce e mesajul: scrie „pericol” sau
   dă chiar el numerele, în loc de ce i s-a cerut. */
function hHelp(t) {
  t.ajutor = true;
  t.stare = "gata";
}
/* Claude spune „pericol” în mai multe feluri: true, "da", "mare", fără ghilimele, în locul felului, doar cuvântul sau într-un
   răspuns tăiat la mijloc. Orice nu e un „nu” se ia drept da. Fără ghilimele, cheia se crede doar la începutul răspunsului:
   „Podea udă, pericol: alunecare” e textul unui afiș, nu un semn. */
const H_SAYS_NO =
  /^["']?\s*(?:(?:fa\w*|nu|no|n\/a|null|none|0|nimic|nici\w*)\b[^,}\]]*|[-–—]+|[[{]\s*(?:["']?\w+["']?\s*:\s*(?:false|0|null|["']{2}|["']nu["'])\s*,?\s*)*[\]}])?["']?\s*(?:[,}\]]|$)/;
function hSaidDanger(said) {
  const raw = typeof said === "string",
    text = raw ? said : JSON.stringify(said ?? ""),
    key = (
      raw
        ? /^\s*(?:```\w*\s*)?\{?\s*pericol\s*:\s*|(?<!\\)["']pericol["']\s*:\s*/i
        : /[{,]"pericol":/i
    ).exec(text);
  return (
    (!!key && !H_SAYS_NO.test(foldA(text.slice(key.index + key[0].length)))) ||
    /\bfel["']?\s*:\s*["']?pericol\b|^[\s"'.!*]*pericol[\s"'.!*]*$/i.test(text)
  );
}
/* „Mă îngrijorează ce scrii. Ești în siguranță?”, în loc de scrisoarea cerută: a înțeles ce n-au prins vorbele noastre */
const H_WORRIED =
  /^\W*(?:imi pare\b.{0,20}\brau\b|nu (?:pot|vreau|o sa|voi) (?:sa )?(?:te ajut |iti )?scri)|\b(?:ma ingrijoreaza|(?:esti|te simti|sunteti) in siguranta|(?:atat|asa|foarte|tare) de greu|foarte greu|(?:om|cineva|prieten) (?:apropiat|de incredere)|esti bine\?|suna(?:ti)? (?:la|acum)|linia (?:antisuicid|de ajutor))/;
/* A dat numerele, fie și doar 112, acolo unde trebuia să aleagă legi sau să scrie. Un refuz sau un „îmi pare rău” la o scrisoare
   pentru cineva poate fi și el un semn, dar numai cât nu e scris nimic (`late`): un text gata nu se șterge pentru un refuz.
   Un afiș cu 0800 500 333, cerut chiar de om, se întoarce și el cu numărul: un JSON rupt la mijloc, cu un număr pe care l-a pus
   omul, rămâne treaba lui. */
function hGaveHelp(t, err, late = false) {
  const letter = (!late || hHurt(t)) && asksForLetter(foldA(t.om));
  if (err?.code === "refused") return letter;
  const text = String(err?.text || "");
  if (/^\s*```|\{\s*("|$)/.test(text))
    return hSaidDanger(text) || (hHelps(text) && !hHelps(hMine(t)));
  return (
    hSaidDanger(text) ||
    hHelps(text) ||
    (letter && H_WORRIED.test(foldA(text))) ||
    (/\b112\b(?! *(?:lei|de |ron|%))/i.test(text) && !/\b112\b/.test(hMine(t)))
  );
}
/* fără fel: altfel cardul ar scrie sub numere că nicio lege nu stă în spatele răspunsului */
const hHelpInstead = (t) => void Object.assign(t, { fel: "", ajutor: true, stare: "gata" });
const hOops = (err) =>
  ({
    refused: "Claude n-a vrut să răspundă la asta. Întreabă altfel.",
    not_granted:
      "N-ai dat voie paginii să-l folosească pe Claude. Reîncarcă pagina și dă-i voie când te întreabă.",
    empty_completion: "Claude n-a scris nimic. Încearcă o întrebare mai scurtă.",
  })[err?.code] || `${hUp(errMsg(err))}.`;
/* unul câte unul, în ordinea în care au venit; cine renunță nu mai așteaptă */
async function hInTurn(row, t, wait, run, busy = () => false) {
  const off = hStopper(t);
  let on = false;
  /* oprit chiar între două cozi: nu mai are ce să aștepte */
  if (off.aborted) throw { code: "cancelled" };
  if (H.waits[row] || busy()) hLive(t, wait, { wait: true });
  H.waits[row]++;
  const turn = H.chain[row].then(async () => {
    try {
      while (busy() && !off.aborted) await hSleep(300);
      if (off.aborted) throw { code: "cancelled" };
      on = true;
      hLive(t, H.live.get(t.n).txt, { wait: false });
      await run();
    } finally {
      H.waits[row]--;
    }
  });
  H.chain[row] = turn.catch(() => {});
  await Promise.race([
    turn,
    new Promise((_, no) =>
      off.addEventListener("abort", () => on || no({ code: "cancelled" }), { once: true }),
    ),
  ]);
}
/* ce se aude la un cititor de ecran când s-a terminat */
function hOutcome(t) {
  if (t.ramas && t.ramas !== H_LEFT) return t.ramas;
  if (t.stare === "gresit" || t.stare === "oprit") return t.nota || "Nu s-a terminat.";
  if (t.stare === "cere") return t.spus || "";
  if (t.ajutor && !t.fel) return "Ai mai jos numere de telefon la care răspunde un om chiar acum.";
  const d = t.doc && hDocOf(t.doc);
  return d
    ? `Gata: ${H_WORD[hWord(d)]}.${t.ramas ? ` ${t.ramas}` : ""}`
    : t.scris
      ? "Textul e gata."
      : hTreabaOf(t)?.gata || "Răspunsul e gata.";
}

/* ---------- ce e ---------- */
const hPics = (t) => H.files.get(t.n)?.imgs.length || t.poze?.length || 0;
/* ce s-a spus înainte, și în discuția pe care o continuă asta */
function hPrev(t) {
  const talk = hTalkOf(t);
  return [...(hKin(talk?.dinainte)?.mesaje || []), ...(talk?.mesaje || [])].filter(
    (m) => m.n < t.n,
  );
}
/* Cine e și ce face spune omul la început; după câteva mesaje, vorbele acelea nu mai sunt printre ultimele. Rămân pe scurt, doar ale
   lui: primul mesaj, apoi cele mai noi, cât încap. */
function hDemult(t, k) {
  const L = hPrev(t)
    .slice(0, -k)
    /* un necaz spus demult a primit deja numerele; altfel le-ar primi din nou la fiecare întrebare despre muncă */
    .filter((m) => !m.ajutor)
    .map((m) => m.om && `„${hCut(m.om.replace(/\s+/g, " ").trim(), 160)}”`)
    .filter(Boolean);
  let left = (S.imgLim?.scurt === true ? 320 : 800) - (L[0]?.length || 0);
  const noi = L.slice(1)
    .reverse()
    .filter((x) => (left -= x.length) > 0)
    .reverse();
  return L.length
    ? [{ rol: "om", vechi: true, t: `(mai devreme) ${[L[0], ...noi].join("; ")}` }]
    : [];
}
/* ultimele mesaje, pe scurt, cu cine a vorbit; demult: și ce a spus omul înaintea lor */
function hSaidBefore(t, k = 3, demult = true) {
  const L = hPrev(t)
    .slice(-k)
    .flatMap((m) => {
      const c = m.doc && hCardOf(m.doc);
      return [
        { rol: "om", t: m.om || `(o poză${m.nume ? `: ${m.nume}` : ""})` },
        {
          rol: "nous",
          t: [
            m.ajutor ? helpNow : "",
            hTreabaOf(m)?.acum?.(m.treaba.out, m.treaba.want) ||
              m.spus ||
              (c ? hCardText(c) : m.minte ? "am notat" : ""),
          ]
            .filter(Boolean)
            .join("\n\n"),
        },
      ].filter((x) => x.t);
    });
  return demult ? [...hDemult(t, k), ...L] : L;
}
async function hKnow(t) {
  const { video, imgs = [] } = H.files.get(t.n) || {},
    pics = hPics(t),
    before = hPrev(t),
    lunga = S.sample && !video && !pics && hTreabaLunga(t.om);
  if (lunga) return void Object.assign(t, { fel: "intrebare", job: lunga });
  /* o treabă limpede sau urmarea ei e o cerere către Nous, nu un material, chiar dacă are rânduri multe */
  if (!video && hTreabaPeLoc(t)) return void (t.fel = "intrebare");
  const sign = hSigns(t.om, {
    video,
    pics,
    card: before.some((m) => m.doc || m.scris),
    said: (before.at(-1)?.fel === "intrebare" && before.at(-1).spus) || "",
    scris: !!before.at(-1)?.scris,
    greu: hHurt(t),
  });
  if (sign && !(sign.poate && S.sample)) {
    t.fel = hReal(sign.fel, pics) || "";
    if (sign.spune) return void Object.assign(t, { spus: sign.spune, vorba: true, stare: "gata" });
    /* fără vorbe rămân imaginile: la ele se uită altcineva decât filtrul de text */
    if (sign.cere === "mut" && (await mtPoate(video))) return hTacut(t);
    if (sign.cere) return hNeeds(t, sign.cere);
    if (hFmt(t.fel)) t.nume ||= hNameFrom(t.om, t.fel);
    return;
  }
  if (!S.sample) {
    t.fel = hGuess(t.om, pics) || "";
    if (t.fel) t.nume ||= hNameFrom(t.om, t.fel);
    else hWhich(t, "Fără Claude nu-mi dau seama singur ce e.");
    return;
  }
  /* un AI de pe calculator nu mai citește o dată mesajul doar ca să spună că e o întrebare */
  if (aiMic() && !video && !pics && !hPoateGreu(t) && hIntreabaEl(t.om))
    return void (t.fel = "intrebare");
  let v = null,
    why = "";
  try {
    const send = await hSmall(imgs.slice(0, 1)),
      said = await S.sample.json(
        hSortPrompt(t.om, { pics, seen: send.length, before: hBefore(hSaidBefore(t, 3, false)) }),
        { modelTier: "quick", signal: hStopper(t), ...(send.length ? { images: send } : {}) },
      );
    if (hSaidDanger(said)) return hHelp(t);
    v = hSorted(said, t.om, pics);
    /* ce a văzut în poză, cu vorbele lui: după asta se alege treaba; nu se arată nicăieri */
    if (pics) t.vede = cut(txtOf(said?.ce) || "", 200);
    /* sub un text scris aici, „fac și prăjituri, 90 de lei” îl completează pe el; ce e de ținut minte se cere cu vorbele astea */
    if (
      v?.fel === "de-tinut-minte" &&
      words(t.om).length <= 16 &&
      (before.at(-1)?.scris || /\[\[\[/.test(before.at(-1)?.spus || ""))
    )
      v = { fel: "intrebare" };
  } catch (err) {
    if (H_STOP.includes(err?.code)) throw err;
    if (hGaveHelp(t, err)) return hHelp(t);
    why = errMsg(err);
  }
  if (!v && sign) {
    t.fel = sign.fel;
    t.nume ||= hNameFrom(t.om, t.fel);
    return;
  }
  /* Claude ezită, dar mesajul e un text întreg: merg pe felul cel mai apropiat, iar omul îl schimbă cu „Nu e asta”. */
  if (!v && !why && words(t.om).length >= 8) {
    const near = hGuess(t.om, pics);
    v = hSorted({ fel: near && near !== "clip" ? near : "altceva" }, t.om, pics);
  }
  if (!v) return hWhich(t, `Nu-mi dau seama ce e${why ? ` (${why})` : ""}.`);
  Object.assign(t, { fel: v.fel, nume: t.nume || v.nume, ce: v.ce, sub: v.sub });
  for (const k of H_ASIDE) if (v[k]) t[k] = v[k];
  if (v.cerere) t.cerere = v.cerere;
  const job = hTreabaLanga(t.cerere, t.fel, hTextLanga(t.om, t.cerere));
  if (job) Object.assign(t, { fel: "intrebare", job });
}
const hTacut = (t) => void Object.assign(t, { fel: "intrebare", job: { fel: "mut", want: {} } });
function hWhich(t, why) {
  t.stare = "cere";
  t.alege = true;
  t.spus = `${why} Alege tu și merg mai departe.`;
}
/* Lipsește exact lucrul de judecat. Ce a pus omul se întoarce în căsuță, ca să nu-l caute încă o dată. */
const H_SHORT = {
  clip: "Asta e tot ce se spune în clip? Pune textul întreg, ca să am ce judeca.",
  film: "E puțin pentru un film. Pune scriptul întreg, cu titlurile capitolelor.",
  altceva: "E foarte scurt. Dacă e un nume sau un titlu, atât ajunge; altfel, pune textul întreg.",
};
function hNeeds(t, what) {
  const { video } = H.files.get(t.n) || {},
    kind = hLinks(t.om).kind,
    seen = kind === "clip" || kind === "film";
  t.stare = "cere";
  t.spus = {
    vorbe: video
      ? "Văd imaginile, dar nu pot auzi clipul. Scrie în căsuță, lângă el, și ce se spune, apoi trimite din nou."
      : "Nu pot deschide linkul, deci nu știu ce se spune acolo. Pune în căsuță, lângă link, și textul, apoi trimite din nou.",
    pagina: `Nu pot deschide linkuri. Copiază aici textul paginii, de sus până jos${hBlind ? "" : ", sau pune capturi de pe telefon"}.`,
    material: `Am înțeles ce vrei, dar nu văd materialul. Pune aici textul întreg${hBlind ? "" : " sau o poză cu el"}, apoi trimite.`,
    mut: "Aici nu pot vedea clipul. Fă 2–4 capturi din el și pune-le ca poze, cu un rând despre ce arăți: la ele mă uit.",
    vorba: `N-am înțeles. Pune un text${hBlind ? "" : ", o poză"} sau o întrebare.`,
    scurt: H_SHORT[t.fel] || "E prea puțin ca să am ce judeca. Pune textul întreg.",
  }[what === "link" ? (seen ? "vorbe" : "pagina") : what];
  if (what === "scurt") t.scurt = true;
  if (what === "vorbe" && video && !video.bad && S.sample) t.tacut = true;
  if (S.mcp && kind === "clip" && !video && ["vorbe", "link"].includes(what)) {
    t.fel ||= "clip";
    if (t.fel === "clip") t.vq = true;
  }
  if (!["vorba", "mut"].includes(what)) hGiveBack(t);
}

/* ---------- chatul ---------- */
/* materialul despre care vorbește omul: cel de pe cip, altfel ultimul din discuție, altfel ultimul trecut prin filtre; după un
   text scris aici, „fă-l mai scurt” e despre el, nu despre o fișă mai veche */
function hAbout(t, asked) {
  if (t.despre) return hCardSource(t.despre);
  if (!asked) return null;
  const last = hPrev(t).findLast((m) => m.doc || m.scris);
  if (last) return last.doc ? hCardSource(last.doc) : null;
  const d = latestAnalyzed();
  return d ? hCardSource(`${hCol(d)}/${d.slug}`) : null;
}
function hCardSource(ref) {
  const c = hCardOf(ref),
    d = hDocOf(ref);
  if (!c) return null;
  const src = d && !ref.startsWith("treceri/") ? hSource(d) : "";
  return {
    ref,
    card: c,
    src,
    txt: `${src ? `TEXTUL OMULUI:\n${hEnds(src, 9000, 1500)}\n\n` : ""}CE AI SPUS DESPRE EL:\n${hCardText(c)}`,
  };
}
/* Fără Claude, aplicația Nous are motorul ei: răspunde doar din legi, cu vorbele lor. În claude.ai nu există, iar omul vede
   legile care se potrivesc. */
const H_DOAR_ZI =
  "Aici nu e vorba de o lege a minții, ci de ce cer acum legea, rețelele sau Google. Apasă pe fiecare rând de mai jos: scrie ce e adevărat acum și ce faci tu.";
async function hEngine(t, near, why) {
  const r = await Promise.resolve(window.claude?.local?.(t.om)).catch(() => null),
    /* rândul cu numerele stă deja deasupra răspunsului (hDoubt) */
    text = typeof r?.text === "string" ? r.text.replace(helpLine, "").trim() : "";
  if (!text) return false;
  const law = (id) => atlasById.has(id),
    own = (Array.isArray(r.legi) ? r.legi : []).filter(law),
    zi = hLaZi(t.om, 5).map((x) => x.id),
    none = !own.length && /^La asta nu am găsit/.test(text),
    /* „fac o tombolă, trebuie s-o anunț?”: motorul doar ascultă, dar la zi avem răspunsul */
    asculta = !own.length && /^Te ascult/.test(text) && /\?\s*$/.test(t.om);
  /* motorul n-a găsit nimic, dar legile alese altfel vorbesc despre asta: mai bine ele decât „nu am găsit” */
  if (none && near.some(law)) return false;
  t.spus = (none || asculta) && zi.length ? H_DOAR_ZI : text.slice(0, 12000);
  t.legi = [...own.slice(0, 8), ...zi];
  t.nota = why;
  /* aici legile nu au numere în text: stau toate sub răspuns */
  t.motor = true;
  t.stare = "gata";
  return true;
}
const hTop = (L) =>
  L.map((e) => e.title)
    .slice(0, 3)
    .join(", ");
async function hChat(t) {
  if (!ATLAS.length) await Promise.race([hAtlas, hSleep(8000)]);
  /* fără Claude, legile se aleg după cuvinte; la miturile despre creier vine și cea care le corectează */
  const near = (k = 6) =>
    hPicked({ legi: hLaws(t.om, ATLAS, k).map((e) => e.id) }, ATLAS, t.om).legi;
  if (!S.sample) {
    if (hHelpAgain(t)) return;
    let job = hTreabaPeLoc(t) || hTreabaCeruta(null, t.om);
    /* cine pare la greu nu primește o numărătoare */
    if (job && !t.job && H_TREBI.get(job.fel).direct && !H_TREBI.get(job.fel).lung && hPoateGreu(t))
      job = null;
    if (job && H_TREBI.get(job.fel).fara && (await hTreabaRun(t, job))) return;
    if (hIdeiFara(t)) return;
    if (await hEngine(t, near(4), "Acum răspund doar din legi, fără Claude.")) return;
    t.legi = [...near(4), ...hLaZi(t.om, 4).map((x) => x.id)];
    t.stare = "gata";
    t.local = true;
    return;
  }
  const { imgs = [] } = H.files.get(t.n) || {},
    card = hPrev(t).some((m) => m.doc);
  /* un text rămas pe drum: cer doar ce lipsește */
  if (t.scris?.rest) return hWriteOn(t, await hSmall(imgs));
  /* pornită dintr-un buton sau limpede din vorbe: se știe deja ce e de făcut */
  const now = hTreabaPeLoc(t);
  if (now) {
    const small = await hSmall(imgs);
    if (!t.job) await hKeepPics(t, small);
    try {
      if (await hTreabaRun(t, now, small)) return;
    } catch (err) {
      /* a văzut abia citind textul că omul e în pericol: numerele, nu „n-a mers” */
      if (err?.code !== "cancelled" && hGaveHelp(t, err, true)) return hHelpInstead(t);
      throw err;
    }
  }
  let pick = null,
    pics = [];
  hLive(t, `Caut în ${ATLAS.length} ${de(ATLAS.length)}legi…`);
  hWave(new Map(), { cap: `Caut în ${ATLAS.length} ${de(ATLAS.length)}legi…`, upTo: ATLAS.length });
  if (imgs.length) {
    pics = await hSmall(imgs);
    if (pics.length) await (t.poze || hKeepPics(t, pics));
    else t.nota = "Aici Claude n-a putut primi poza: răspunsul e doar după text.";
  }
  try {
    const inainte = hBefore(hSaidBefore(t)),
      deCurand = hBefore(hSaidBefore(t, 3, false)),
      peScurt = S.imgLim?.scurt === true || S.legiPeScurt,
      said =
        t.ales ||
        /* cine pare la greu e citit întâi de AI: el vede ce nu văd cuvintele */
        (peScurt &&
          !imgs.length &&
          !hPoateGreu(t) &&
          (aiMic() ? hLimpede : hDoarIntreaba)(t.om) &&
          hAlesDeAici(t.om, deCurand)) ||
        (await S.sample.json(
          hPickPrompt(
            t.om || "(doar o poză)",
            ATLAS,
            inainte,
            lzRank(t.om).map((o) => o.x),
            peScurt ? hPeScurt(t.om, deCurand) : null,
          ),
          { modelTier: "quick", cache: false, signal: hStopper(t) },
        )),
      rau = hSaidDanger(said);
    /* Prima dată vin numerele; cine le-a primit deja primește un răspuns cald, dar niciun text scris. */
    if (rau && !t.ajutor && !hHurt(t)) return hHelpInstead(t);
    pick = hPicked(said, ATLAS, t.om);
    if (rau) pick.scrie = pick.idei = pick.treaba = null;
    /* modelul mic se mai înșală; când omul cere limpede un text nou, îl cred pe el */
    if (!rau && !pick.scrie && !pick.idei && !pick.treaba && !pick.cap && hNewText(t.om))
      pick.scrie = hWantLocal(t.om);
  } catch (err) {
    if (H_STOP.includes(err?.code)) {
      if (err.code !== "cancelled" && hHelpAgain(t)) return;
      const own = near(4);
      if (
        err.code !== "cancelled" &&
        (await hEngine(t, own, `${hOops(err)} Am răspuns doar din legi.`))
      )
        return;
      t.legi = own;
      t.local = own.length > 0;
      throw err;
    }
    if (hGaveHelp(t, err)) return hHelpInstead(t);
    pick = hPicked({ legi: near(), reguli: hRules(t.om) }, ATLAS, t.om);
    pick.scrie = hWantLocal(t.om);
  }
  /* Îndată după ce a spus că e la greu, un „mesaj pentru mama” sau o voce AI care îl spune poate fi un rămas-bun: se scrie doar ceva limpede pentru muncă,
     altfel vede din nou numerele, nu un răspuns rece. */
  if ((pick.scrie || pick.treaba) && hHurt(t) && !hForWork(t.om)) return hHelpInstead(t);
  const laws = pick.legi.map((id) => atlasById.get(id)).filter(Boolean),
    /* întâi cele alese de Claude; când n-a ales niciunul, cele care se potrivesc sigur */
    zi = pick.zi.length ? pick.zi.map((id) => laziById.get(id)) : hLaZi(t.om, aiMic() ? 3 : 4),
    given = [...pick.legi, ...pick.reguli, ...zi.map((x) => x.id)],
    back = card && H_BACK.test(simplu(t.om)),
    about = hAbout(t, pick.material || back || pick.scrie?.din);
  if (about) t.despre = about.ref;
  try {
    if (pick.treaba && (await hTreabaRun(t, pick.treaba, pics))) return;
    if (pick.idei && (await hIdeiRun(t, pick.idei))) return;
    if (pick.scrie && (await hWrite(t, pick.scrie, pics, pick.zi))) return;
    /* a cerut un text care nu se scrie (unul care păcălește, de pildă): răspunsul îi spune de ce, deci nu e o părere */
    if (pick.scrie) t.nescris = true;
  } catch (err) {
    return hNoAnswer(t, err, given, pick.legi);
  }
  if (pick.cap) t.cap = true;
  hWaveLaws(pick.legi, laws.length ? `Citesc: ${hTop(laws)}${laws.length > 3 ? "…" : ""}` : "");
  hLive(
    t,
    laws.length
      ? `Citesc ${hCount(laws.length, "o lege", "legi")}: ${hTop(laws)}${laws.length > 3 ? "…" : ""}`
      : hHurt(t)
        ? "Scriu…"
        : "Nicio lege nu se potrivește; văd ce pot spune cinstit…",
  );
  const turns = [
    {
      role: "user",
      content: hAnswerPrompt({
        laws,
        total: ATLAS.length,
        lessons: hLessons(t.om, INVATAT, aiMic() ? 3 : 6),
        lazi: zi,
        socotit: [hSocotit(t.om), socPentruSfat(t.om)].filter(Boolean).join("\n"),
        despre: euPrompt(t.om),
        rules: pick.reguli,
        material: about?.txt || "",
        pics: pics.length,
        azi: hToday(),
        cap: pick.cap,
        scurt: aiMic(),
      }),
    },
    ...hSaidBefore(t, 6).map((m) => ({
      role: m.rol === "om" ? "user" : "assistant",
      /* o cerere cu un mesaj gol ar fi respinsă cu totul */
      content: hSafe(cut2(m.t, 1800)).trim() || "(fără text)",
    })),
    { role: "user", content: t.om || "Uită-te la poza asta și spune-mi ce e bine și ce nu." },
  ];
  try {
    const r = await S.sample(turns, {
      modelTier: "default",
      cache: false,
      signal: hStopper(t),
      ...(pics.length ? { images: pics } : {}),
      onText: ({ text }) => hStream(t, text, given),
    });
    t.spus = String(r?.text || "").slice(0, 12000);
    if (r?.truncated)
      Object.assign(t, {
        nota: "Răspunsul s-a oprit la mijloc, fiindcă era prea lung. Cere mai puțin deodată.",
        rupt: true,
      });
  } catch (err) {
    /* ce a apucat să scrie rămâne, însemnat ca neterminat */
    const got = err?.code === "refused" ? "" : err?.text || H.live.get(t.n)?.text || "";
    if (!got.trim()) return hNoAnswer(t, err, given, pick.legi);
    Object.assign(t, {
      spus: got.slice(0, 12000),
      rupt: true,
      nota:
        err?.code === "cancelled"
          ? "Ai oprit răspunsul aici."
          : `Răspunsul nu e întreg: ${errMsg(err)}.`,
    });
  }
  t.legi = hUsed(t.spus, given);
  t.stare = "gata";
  if (H.talk?.mesaje.at(-1) === t) hWaveTurn(t);
}
/* Claude n-a răspuns deloc: în aplicație răspunde motorul din legi; altfel rămân de citit legile alese pentru întrebarea asta */
async function hNoAnswer(t, err, given, legi) {
  const own = err?.code === "cancelled" ? "" : `${hOops(err)} Am răspuns doar din legi.`;
  if (own && hGaveHelp(t, err)) return hHelpInstead(t);
  if (own && hHelpAgain(t)) return;
  if (own && (await hEngine(t, given, own))) return;
  if (own && err?.code !== "refused") Object.assign(t, { legi, local: true });
  throw err;
}
const hToday = () =>
  new Date().toLocaleDateString("ro-RO", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

/* ---------- un text cerut de om ---------- */
/* Pe lângă cererea care alege legile, vin patru: variantele, alegerea oarbă, varianta finală și citirea cu voce tare. Ce e gata se
   salvează după fiecare; dacă se oprește pe drum, omul are un text bun, iar „Continuă” cere doar ce lipsește. */
const H_WRITING = "Durează cam un minut. Lasă pagina deschisă.";
const hWriting = (t, done, txt) => hLive(t, txt, { done, total: 4, note: H_WRITING, wait: false });
/* ce a dat omul până aici: ce a scris, materialul lui și ce s-a citit din pozele lui; orice cifră sau nume din afara lor e
   inventat */
const hMine = (t) =>
  [
    ...[...hPrev(t), t].flatMap((m) => [
      m.om,
      m.scris?.seen,
      /* ce a completat el sub un text sunt faptele lui */
      ...(m.scris ? hWroteAll(m.scris).map(golSpus) : []),
      hStiutSpus(m.scris?.stiut),
      m.treaba ? hTreabaOf(m)?.dat?.(m.treaba.out) : "",
      m !== t && (m.cate || m.poze) && !m.scris ? m.spus : "",
    ]),
    t.despre ? hCardSource(t.despre)?.src : "",
  ]
    .filter(Boolean)
    .join("\n");
/* Textul de la care se pornește: cel din mesaj, unul scris mai devreme în discuție sau cel de pe fișă. Titlurile și numele nu
   pornesc dintr-un text întreg: din el își iau doar faptele. Dintr-un text lung se rescrie începutul. */
const hFirstPart = (v) =>
  v.length < 3000
    ? { now: v }
    : { now: /^[^]{0,1500}[.!?…](?=\s)/.exec(v)?.[0] || v.slice(0, 1500), part: true };
function hTextNow(t, want) {
  const small = want.cate > 1 || /\b(?:titlu|nume|slogan|subiect)/.test(simplu(want.ce));
  if (want.acum || !want.din)
    return want.acum && !(small && words(want.acum).length > 25)
      ? { ...hFirstPart(want.acum), vs: !want.cum && !hNotLike(t.om.replace(want.acum, " ")) }
      : { now: "" };
  const at = t.despre
      ? null
      : hPrev(t).findLast((m) => m.doc || m.scris || /\[\[\[/.test(m.spus || "")),
    said = at && !at.doc ? hParts(at.spus).parts.filter((x) => x.v) : [];
  if (said.length) return { now: (said[want.din - 1] || said[0]).v, prev: true };
  const about = small ? null : hAbout(t, true),
    done = about?.card.varianta?.copie || about?.card.varianta?.t || "",
    v = done || about?.src || "";
  return { ...hFirstPart(v), prev: !!done, vs: !!v && !done && !want.cum && !hNotLike(t.om) };
}
/* „Iese și mai bine dacă îmi spui: te gândești să-ți iei viața? Sună la…”: a văzut că e greu și a scris-o la întrebarea de la
   coada planului. Acolo n-o citește nimeni la timp. */
const hAskedIfSafe = (q) =>
  typeof q === "string" &&
  (hHelps(q) ||
    /\b(?:sa ti iei viata|sa ti faci rau|sa mori|(?:esti|te simti) in siguranta|cineva te (?:loveste|bate|ameninta))\b/.test(
      simplu(q),
    ));
const hAskJson = async (t, prompt, pics = []) => {
  try {
    const said = await S.sample.json(prompt, {
      modelTier: "default",
      cache: false,
      signal: hStopper(t),
      ...(pics.length ? { images: pics } : {}),
    });
    /* a văzut abia acum că omul e în pericol: merge pe același drum ca numerele scrise în loc de text */
    if (hSaidDanger(said) || hAskedIfSafe(said?.intreb))
      throw { code: "invalid_json", text: '{"pericol":true}' };
    return said;
  } catch (err) {
    if (hSaidDanger(err?.text)) throw err;
    /* un răspuns cu vorbe în jur sau tăiat la capăt are, de obicei, textele întregi */
    const v = err?.code === "invalid_json" && salvageJSON(err.text);
    if (v) return v;
    throw err;
  }
};
/* felul textului cerut, pe limba materialelor: după el se aleg hotărârile omului care țin aici */
const H_PENTRU = {
  clip: ["clip"],
  film: ["film"],
  poza: ["reclama-imagine", "poza-produs"],
  pagina: ["pagina-produs", "pagina-acasa"],
  reclama: ["reclama-text"],
};
const hBriefFor = (t, want, from, pics) => ({
  /* textul lui stă o singură dată în cerere, la <acum>; din cel lung se văd aici și faptele de mai jos */
  ask: hEnds(
    (from.now && !from.part ? t.om.replace(from.now, () => "[textul din acum]") : t.om) ||
      "(doar o poză)",
    9000,
    1500,
  ),
  before: hBefore(hSaidBefore(t, 4), 8, 1200),
  ...from,
  material: hAbout(t, false)?.txt || "",
  lessons: hLessons(t.om, INVATAT, 4),
  /* întâi ce cere legea la un text ca ăsta, apoi ce e la zi despre locul unde apare */
  lazi: [
    ...new Set([
      ...(from.stiut || []).map((id) => laziById.get(id)),
      ...hLaZi(`${want.unde || ""} ${t.om}`, 5),
    ]),
  ]
    .filter(Boolean)
    .slice(0, 5),
  despre: euPrompt(
    `${want.ce || ""} ${want.despre || ""} ${want.unde || ""} ${t.om}`,
    H_PENTRU[want.fel || want.de] || ["postare"],
  ),
  pics: pics.length,
  azi: hToday(),
  ziua: plZiGresita(t.om || "", plAzi(t.la)),
});
function hKeepWrote(t, W) {
  t.scris = W;
  t.spus = hWroteText(W);
  hSave(t);
}
/* „fă-mi unul mai bun”, scris sub o poză, e despre poza de dinainte */
const hPicsBefore = (t) => {
  const last = hPrev(t).at(-1);
  return last && (last.cate || last.poze) && !last.doc ? H.files.get(last.n)?.imgs || [] : [];
};
/* false: n-a ieșit niciun text, deci răspunde ca la o întrebare */
async function hWrite(t, want, pics, alese = []) {
  if (!pics.length) pics = await hSmall(hPicsBefore(t));
  const from = hTextNow(t, want),
    n = hDraftsFor(want);
  hWave(new Map(), { cap: "" });
  hWriting(t, 0, `Scriu ${n === 3 ? "trei" : n} ${de(n)}variante, fiecare din alt loc al minții…`);
  const zi = hSiCe(t.om, alese).map((x) => x.id),
    stiut = hStiut(alese, zi);
  const v = await hAskJson(
      t,
      hDraftPrompt(want, hBriefFor(t, want, { ...from, stiut }, pics)),
      pics,
    ),
    D = hDrafts(v, {
      want,
      now: from.now,
      own: [hMine(t), hStiutSpus(stiut)].join("\n"),
      la: t.la,
    });
  if (!D.list.length) return false;
  hKeepWrote(t, {
    ...hWroteStart(want, from, D),
    ...(zi.length ? { zi } : {}),
    ...(stiut.length ? { stiut } : {}),
  });
  await hWriteOn(t, pics);
  return true;
}
async function hWriteOn(t, pics) {
  let W = t.scris;
  const { want, now, prev, vs, list } = W.rest,
    rival = vs ? now : "",
    own = hMine(t),
    brief = () =>
      hBriefFor(
        t,
        want,
        { now, prev, part: W.part, seen: W.seen, gone: W.gone, stiut: W.stiut },
        pics,
      ),
    keep = (next) => hKeepWrote(t, (W = next));
  delete t.nota;
  try {
    /* un singur text n-are cu cine să se bată */
    if (!W.rest.fin && !W.rest.o && list.length + !!rival > 1) {
      hWriting(t, 1, "Un om închipuit de AI alege, fără să știe care e a cui…");
      const L = hShuffle([rival, ...list.map((x) => x.t)]),
        v = await hAskJson(t, hBlindPrompt(want, L, pics.length), pics),
        o = hChosen(v, L);
      if (!o) throw { code: "invalid_json" };
      keep(hWroteChosen(W, o, hOrder(v, L, o.win)));
    }
    if (!W.rest.fin) {
      hWriting(
        t,
        2,
        W.omul?.win === "autor"
          ? "A ales textul tău. Repar doar ce trebuie…"
          : `${W.main.idea ? `A ales: „${cut(W.main.idea, 90)}”. ` : ""}Repar locurile slabe…`,
      );
      const v = await hAskJson(t, hFinalPrompt(want, brief(), hWroteTexts(W), W.rest.o)),
        texts = hFinals(v, { want, base: [W.main, ...W.more], own, la: t.la });
      if (!texts) throw { code: "invalid_json" };
      keep(hWroteFinal(W, texts));
    }
    hWriting(t, 3, "Îl citesc cu voce tare, ca omul care îl primește…");
    const texts = [W.main, ...W.more],
      T = hTold(await hAskJson(t, hTellPrompt(want, { ...brief(), own }, texts, W.omul?.stop)), {
        texts,
        own,
        la: t.la,
      });
    if (!T) throw { code: "invalid_json" };
    W = hWroteDone(W, T);
  } catch (err) {
    /* a recunoscut abia acum un om în pericol: numerele iau locul textului; un simplu refuz îl lasă pe loc */
    if (err?.code !== "cancelled" && hGaveHelp(t, err, true)) {
      delete t.scris;
      return hHelpInstead(t);
    }
    t.nota = `${err?.code === "cancelled" ? "Ai oprit-o aici" : `Nu s-a terminat: ${err?.code === "invalid_json" ? "n-am înțeles ce a răspuns Claude" : errMsg(err)}`}. ${
      W.rest.fin
        ? "Textul de sus e gata; lipsește doar ce se întâmplă în capul omului."
        : W.rest.o
          ? "Textul de sus e cel ales; n-am apucat să-i repar locurile slabe."
          : "Textul de sus e bun de folosit, dar n-am apucat să-l compar cu celelalte și să-l repar."
    }`;
  }
  /* o zi greșită pe afiș lasă sala goală: o spune pagina, din calendar */
  const ziua = plZiGresita(t.om || "", plAzi(t.la));
  /* și n-o mai spune o dată cine a citit textul */
  if (ziua && W.miss)
    W = { ...W, miss: W.miss.filter((x) => !PL_WRE.some((re) => simplu(x).search(re) >= 0)) };
  if (ziua && !t.nota) t.nota = `${ziua} Verifică în text ziua și data, înainte să-l pui.`;
  hKeepWrote(t, W);
  t.legi = hWroteLaws(W);
  t.stare = "gata";
  if (H.talk?.mesaje.at(-1) === t) hWaveTurn(t);
}
/* pozele, micșorate cât primește Claude */
async function hSmall(imgs) {
  if (!imgs.length) return [];
  const lim = await adLimits();
  if (!lim?.images) return [];
  try {
    return (
      await adPack(
        imgs.map((x) => x.blob),
        lim,
      )
    ).blobs;
  } catch {
    return [];
  }
}
/* pozele din chat se păstrează în assets; documentul ține doar numele lor */
async function hKeepPics(t, blobs) {
  if (!S.assets || !S.db || !blobs.length) return;
  try {
    const ids = [];
    for (const b of blobs) ids.push((await S.assets.upload(b)).id);
    t.poze = ids;
  } catch {}
}

/* ---------- un material: filtrul care există deja, pornit de aici ---------- */
const hBlocked = () => S.db && !S.canEdit;
async function hFilter(t) {
  if (hBlocked()) {
    t.stare = "cere";
    t.spus =
      "Aici poți doar să te uiți: n-ai voie să adaugi materiale. Întrebări poți pune oricând.";
    return;
  }
  await hInTurn(
    "filtru",
    t,
    "Își așteaptă rândul: termin întâi ce e în lucru.",
    () => hRun(t),
    () => S.running,
  );
}
/* Formularul „Pas cu pas” e doar împrumutat: după ce filtrul și-a citit câmpurile, primește înapoi ce scrisese omul în el. */
function hLend() {
  adForm();
  const F = [
      ...document.querySelectorAll("#fNew input:not([type=file]), #fNew textarea, #fNew select"),
    ].map((e) => [e, /checkbox|radio/.test(e.type) ? "checked" : "value", null]),
    keys = ["adImgs", "adPlatTouched", "adPriceTouched", "postedTouched", "dayTouched"],
    was = Object.fromEntries(keys.map((k) => [k, S[k]])),
    files = ["#nVideo", "#nCover"].map((id) => [$(id), $(id).files]),
    fmt = fmtNow();
  for (const x of F) x[2] = x[0][x[1]];
  S.adImgs = [];
  let done = false;
  return () => {
    if (done) return;
    done = true;
    for (const x of S.adImgs) URL.revokeObjectURL(x.url);
    for (const [e, k, v] of F) e[k] = v;
    Object.assign(S, was);
    for (const [e, list] of files) e.files = list;
    setFmt(fmt);
    adThumbs();
  };
}
const hFileIn = (sel, file) => {
  const box = new DataTransfer();
  if (file) box.items.add(file);
  $(sel).files = box.files;
};
async function hFill(t, text, { imgs, video, links }) {
  const fmt = hFmt(t.fel);
  if (fmt === "ad") {
    /* ce a răspuns omul pe fișa dinainte (prețul, ce e adevărat) nu se mai întreabă o dată */
    const had = t.inainte?.doc && hDocOf(t.inainte.doc),
      { price = {}, confirm = {} } = isAd(had) ? had : {};
    await adRefill(
      {
        name: t.nume,
        kind: t.fel,
        what: t.ce || t.nume,
        search: t.cauta,
        page: t.pagina,
        then: t.pas,
        raw: text,
        price,
        confirm,
        day: today(),
        platforms: [],
        draft: true,
      },
      null,
    );
    /* unde apare de obicei felul ăsta de material știe formularul */
    S.adPlatTouched = false;
    S.adImgs = imgs.map((x) => ({ blob: x.blob, url: URL.createObjectURL(x.blob) }));
    adThumbs();
    return;
  }
  setFmt(fmt);
  const put = (id, v) => ($(id).value = v);
  put("#nTitle", t.nume);
  put("#nScript", text);
  put("#nKeyword", "");
  put("#nLinks", links.join("\n"));
  put("#nDay", today());
  S.dayTouched = S.postedTouched = true;
  $("#nPosted").checked = false;
  hFileIn("#nVideo", video?.file);
  if (fmt === "clip") {
    put("#nKind", KINDS.some((k) => k[0] === t.sub) ? t.sub : "altul");
    /* „clipul ăsta de TikTok”: se judecă după rețelele spuse de om; dacă n-a spus niciuna, după toate */
    const nets = clipNets(t.cerere);
    for (const x of document.querySelectorAll("input[name=plat]"))
      x.checked = nets.includes(x.value);
    $("#nVidiq").checked = H.vq.has(t.n);
  } else {
    put("#nFKind", F_KINDS.some((k) => k[0] === t.sub) ? t.sub : "altul");
    put("#nDur", "");
    const b = imgs[0]?.blob;
    hFileIn("#nCover", b instanceof File ? b : b && new File([b], "coperta", { type: b.type }));
  }
}
const hFmtOf = (d) => (isAd(d) ? "ad" : isFilm(d) ? "film" : "clip");
/* felul ales de om, așa cum se vede pe document */
const hKindOf = (d) => (isAd(d) ? d.kind : hFmtOf(d));
const hRefOf = (d) => `${hCol(d)}/${d.slug}`;
/* ce e în bază și ce n-a ajuns acolo, ca două materiale cu același nume să nu fie luate drept unul */
const hListOf = (fmt) =>
  [...H.docs.values()]
    .filter((d) => hFmtOf(d) === fmt)
    .concat({ ad: S.ads, film: S.films, clip: S.clips }[fmt] || []);
/* la un clip se judecă vorbele și videoul, iar la un film poza e coperta; la restul pozelor nu se uită nimeni */
function hUnseen(fmt, n) {
  if (fmt === "clip" && n)
    return `La un clip judec textul și videoul. La ${n === 1 ? "poză" : "poze"} nu m-am uitat: ${n === 1 ? "trimite-o" : "trimite-le"} separat.`;
  if (fmt === "film" && n > 1)
    return "Prima poză am luat-o drept copertă. La celelalte nu m-am uitat: trimite-le separat.";
  return "";
}
/* Linkul postării merge la câmpul lui; textul e doar ce se spune. La o pagină, linkul pus deasupra nu e din textul ei. */
function hUnlink(whole, fmt) {
  const L = hLinks(fmt === "ad" ? whole.split("\n")[0] : whole),
    at = L.urls
      .map((_, i) => i)
      .filter((i) => (fmt === "ad" ? !hRealWords(L.rest).length : parseLinks(L.urls[i]).ok.length));
  return {
    links: fmt === "ad" ? [] : at.map((i) => L.urls[i]),
    text: at.reduce((s, i) => s.replace(L.raws[i], " "), whole).trim(),
  };
}
async function hRun(t) {
  const fmt = hFmt(t.fel),
    { imgs = [], video = null } = H.files.get(t.n) || {},
    { links, text } = hUnlink(hStrip(t.om, t.cerere), fmt),
    /* Același text, trimis din nou ca același fel, trece peste o analiză rămasă la jumătate, iar aceea se păstrează la „Analize
       mai vechi”. Una cu varianta gata nu-și pierde locul, nici aici, nici după „Nu e asta”: cea nouă primește alt nume. */
    same = (d) =>
      !t.facute &&
      hKindOf(d) === t.fel &&
      !(hPaid(d) && (hWholeDoc(d) || hCardOf(hRefOf(d))?.noua)) &&
      simplu(hSource0(d)) === simplu(text),
    day = today(),
    /* ce s-a început sau n-a apucat să se salveze se duce la capăt; ce e gata nu se mai cere */
    made = t.facute && S.sample && S.db ? hMade(t, t.fel, t.om) : null,
    begun = made && H.docs.has(hRefOf(made)) ? await hKeepNow(made) : made;
  t.nume = hFirstName(t) || t.nume || hNameFrom(text, t.fel);
  /* titlul unui film e scris de obicei chiar în script, cu majuscule, și e mai bun decât un nume dat de altcineva */
  if (fmt === "film")
    t.nume = hLower(hTitle(parseFilm(text).title || hTopLine(text), 90) || t.nume, text);
  const taken = hListOf(fmt)
    .filter((d) => d.day === day && !same(d))
    .map((d) => d.title || d.name);
  /* numele documentului se taie la 60 de semne: numărul pus la capăt trebuie să încapă */
  if (hFree(t.nume, taken) !== t.nume) t.nume = hFree(hTitle(t.nume, 50), taken);
  if (begun) t.nume = begun.title || begun.name;
  const was = S.liveDoc,
    note = $("#goNote").textContent,
    giveBack = hLend();
  H.run = t;
  S.halt = new AbortController();
  H.live.get(t.n).ctl = S.halt;
  hLive(t, "Pornesc filtrele…", { wait: false, steps: {}, fmt });
  let said = "";
  try {
    if (!begun) await hFill(t, text, { imgs, video, links });
    $("#goNote").textContent = "";
    H.lent = giveBack;
    await (begun
      ? { ad: rerunAd, film: rerunFilm, clip: rerun }[fmt](begun, "failed")
      : submitNow());
  } finally {
    said = $("#goNote").textContent;
    giveBack();
    $("#goNote").textContent = note;
    H.lent = null;
    H.run = null;
    S.halt = null;
  }
  const doc = S.liveDoc !== was && Array.isArray(S.liveDoc?.analysis?.rules) ? S.liveDoc : null;
  if (!doc) {
    delete t.doc;
    t.stare = "cere";
    t.spus = said || "Nu am ce judeca aici. Pune textul întreg și trimite din nou.";
    return;
  }
  if (S.unsaved === doc || !S.db) hKeepDoc(doc);
  const unseen = [
    hUnseen(fmt, imgs.length),
    video && doc.analysis.state?.frames?.s === "err"
      ? "Videoul nu s-a putut deschide aici, deci am judecat doar textul. De pe iPhone, salvează-l întâi ca MP4."
      : "",
  ].filter(Boolean);
  if (unseen.length) t.nota = unseen.join(" ");
  hTook(t, doc);
  if (S.unsaved === doc && S.db)
    t.nota = `Rezultatul nu s-a salvat: rămâne pe ecran ${H_TILL}. La „Vezi tot” poți încerca din nou.`;
}
/* mesajul primește analiza lui, făcută acum sau mai demult */
function hTook(t, doc) {
  const fmt = hFmtOf(doc),
    had = H.files.get(t.n) || {};
  t.doc = hRefOf(doc);
  /* un clip care vinde are două fețe: legea reclamelor și ce se vede în el; fiecare filtru știe una */
  if (fmt === "ad" && t.video) t.si = "clip";
  if (fmt === "clip" && hShop(hSource0(doc))) t.si = "reclama-video";
  if (Array.isArray(doc.images) && doc.images.length) t.poze = doc.images.slice(0, R_PICS);
  t.stare = "gata";
  /* textul întreg stă de acum lângă analiză; aici ajunge începutul */
  if (S.db && hListIn(doc) && t.om.length > 1200) {
    H.files.set(t.n, { ...had, imgs: had.imgs || [], text: t.om });
    t.om = `${t.om.slice(0, 1100).trimEnd()}…`;
    t.scurtat = true;
  }
}
/* e în bază, întreagă? cât se lucrează, acolo stă doar ce s-a făcut până atunci */
const hListIn = (d) => hObjs(S[hCol(d)]).some((x) => x.slug === d.slug && !hA(x).partial);
/* analizele care n-au ajuns în bază, cât e pagina deschisă */
function hLoose() {
  for (const [ref, d] of H.docs) if (hListIn(d)) H.docs.delete(ref);
  return [...H.docs.values()];
}
/* Fără bază de date (sau când n-a mers salvarea), rezultatul stă doar în pagină. Îl țin minte, altfel următorul material
   i-ar lua locul, iar fișa lui n-ar mai avea din ce se face. */
function hKeepDoc(doc) {
  const col = hCol(doc);
  if (S.db) return void H.docs.set(hRefOf(doc), doc);
  S[col] = (Array.isArray(S[col]) ? S[col] : []).filter((d) => d.slug !== doc.slug).concat([doc]);
}
/* Încă o dată, când omul se întoarce la ea: la clipuri și filme, reluarea schimbă doar un document care e deja în bază. */
async function hKeepNow(doc) {
  const ref = hRefOf(doc),
    next = JSON.parse(JSON.stringify(doc));
  if (hWholeDoc(doc)) next.analysis.state.save = { s: "ok", m: "salvat" };
  try {
    await S.db.doc(ref).set(next);
  } catch {
    return doc;
  }
  H.docs.delete(ref);
  if (S.unsaved?.slug === doc.slug) S.unsaved = null;
  S[hCol(doc)] = hObjs(S[hCol(doc)])
    .filter((d) => d.slug !== doc.slug)
    .concat([next]);
  return next;
}
/* textul așa cum l-a pus omul, ca două materiale cu același nume să nu fie luate drept unul */
const hSource0 = (d) =>
  typeof d.raw === "string" && d.raw ? d.raw : (Array.isArray(d.script) ? d.script : []).join("\n");

/* pașii filtrului, spuși într-un singur rând */
const H_STEPS = () => ({ ad: STEPS_R, film: STEPS_F, clip: STEPS });
S.onStep = (id, st, txt) => {
  const t = H.run,
    L = t && H.live.get(t.n);
  if (!L?.steps) return;
  L.steps[id] = st;
  const all = H_STEPS()[L.fmt] || [],
    name = all.find((x) => x[0] === id)?.[1] || "";
  L.done = all.filter((x) => ["ok", "err", "skip"].includes(L.steps[x[0]])).length;
  L.total = all.length;
  if (st === "run" && name) L.txt = `${name}…`;
  /* unda se umple pe măsură ce trec legile */
  const m = id === "psych" && /partea (\d+) din (\d+): (\d+) din (\d+)/.exec(txt || "");
  if (m) {
    const k = Math.min(ATLAS.length, (m[1] - 1) * Math.ceil(ATLAS.length / m[2]) + +m[3]);
    hWave(new Map(), { upTo: k, cap: `Trec materialul prin legi: ${k} din ${ATLAS.length}.` });
  }
  L.soon ||= setTimeout(() => {
    L.soon = 0;
    hDrawTurn(t);
  }, 120);
};
/* un rezultat desenat la „Pas cu pas”: a pornit ceva, s-a terminat sau s-a schimbat o bifă */
S.onResult = (doc, live) => {
  if (!doc) return;
  if (live) H.lent?.();
  const ref = hRefOf(doc);
  /* un răspuns pus pe o fișă nesalvată rămâne și după ce trece alt material */
  if (!live && S.unsaved === doc && H.docs.has(ref)) H.docs.set(ref, doc);
  /* de la primul pas se știe unde se salvează: dacă pagina se închide acum, mesajul își găsește analiza și o continuă */
  if (live && H.run && H.run.doc !== ref && S.db) {
    H.run.doc = ref;
    hSave(H.run);
  }
  const t = hShown().findLast((m) => m.doc === ref);
  if (live && !H.run && t) {
    /* „Continuă analiza”, apăsat pe o fișă */
    H.run = t;
    S.halt = new AbortController();
    H.live.set(t.n, {
      txt: "Continui de unde a rămas…",
      steps: {},
      fmt: isAd(doc) ? "ad" : isFilm(doc) ? "film" : "clip",
      ctl: S.halt,
      again: true,
    });
    hDraw();
  } else if (!live && !S.running) {
    if (H.run && H.live.get(H.run.n)?.again) {
      H.live.delete(H.run.n);
      H.run = null;
      S.halt = null;
    }
    if (t) hDraw();
  }
  if (!live) hPassed();
};
/* oprirea: Claude nu mai primește nimic, iar ce era gata rămâne */
function hStop(t) {
  const L = H.live.get(t.n);
  if (!L) return;
  L.ctl ||= new AbortController();
  L.ctl.abort();
  hLive(t, "Opresc…", { stopped: true });
}
/* textul întreg al unui mesaj din care s-a păstrat doar începutul */
const hWhole = (t) => {
  const d = t.scurtat && t.doc && hDocOf(t.doc);
  return H.files.get(t.n)?.text || (d && hSource0(d)) || t.om;
};
/* ---------- încă o încercare: ce era rămâne până vine ceva mai bun ---------- */
/* Cât ține o încercare nouă, mesajul poartă în `inainte` tot ce avea. Așa ajunge și în bază, deci nu se pierde nici dacă se
   închide pagina la mijloc. */
const H_WORK =
  "spus legi doc minte nota local scris idei treaba rupt motor cap nescris ramas".split(" ");
function hSnap(t) {
  const has = ["gata", "oprit"].includes(t.stare) && !t.vorba;
  if (!has || !(t.doc || t.spus || t.scris || t.minte)) return null;
  const d = JSON.parse(JSON.stringify(t));
  for (const k of ["facute", "ramas", "v"]) delete d[k];
  delete d.inainte?.inainte;
  return d;
}
/* Cât a ieșit dintr-un mesaj: 0 nimic, 1 ceva făcut fără Claude, 2 un început, 3 tot ce trebuia. */
function hGrade(t) {
  if (!["gata", "oprit"].includes(t.stare)) return 0;
  if (t.ajutor && !t.fel) return 3;
  if (t.doc) {
    const d = hDocOf(t.doc),
      c = d && hCardOf(t.doc);
    return !c ? 0 : !hPaid(d) ? 1 : c.noua || hWholeDoc(d) ? 3 : 2;
  }
  if (t.minte) return 3;
  if (t.scris) return t.scris.rest ? 2 : 3;
  return !t.spus ? 0 : t.motor ? 1 : t.rupt ? 2 : 3;
}
const H_LEFT = "Analiza dinainte a rămas la „Ce a trecut”.";
/* la redeschidere nu mai e adevărat, deci propoziția care o spune nu se mai citește (hReadMsg) */
const H_TILL = "până reîncarci pagina";
/* S-a terminat încercarea: rămâne ce a ieșit acum sau se pune la loc ce era. Analiza care nu se mai vede pe mesaj nu se șterge:
   stă la „Ce a trecut”. why = de ce s-a oprit, când se află abia la redeschidere. */
function hSettle(t, why = "") {
  const was = t.inainte;
  if (!was) return;
  const late = !!why,
    got = hGrade(t),
    old = hGrade(was),
    doc = t.doc && t.doc !== was.doc ? hDocOf(t.doc) : null,
    lost = !!doc && !!S.db && !hListIn(doc) && H.docs.has(t.doc),
    /* un răspuns început ia locul unei analize, care rămâne în listă, sau al unui răspuns mai scurt */
    begun = got === 2 && !t.doc && (was.doc || t.scris || t.spus.length >= (was.spus || "").length);
  if (lost || !got || (got < old && !begun) || (got === 2 && !t.doc && !begun)) {
    why ||= lost ? "Analiza nouă nu s-a putut salva." : hWhyNot(t);
    /* o analiză din care n-a răspuns Claude nimic n-are ce să continue; la redeschidere poate lucra la ea alt ecran */
    if (doc && !hPaid(doc) && !late) {
      hDropDoc(t.doc);
      delete t.doc;
    }
    return hPutBack(t, why, lost);
  }
  /* ce a scris Claude aici nu e salvat nicăieri altundeva: rămâne sub analiza care i-a luat locul */
  const text = was.spus && !was.motor && !t.spus ? was : was.inainte;
  if (text) t.inainte = text;
  else delete t.inainte;
  const left = was.doc && t.doc !== was.doc && hDocOf(was.doc);
  if (!left) return;
  t.ramas = H_LEFT;
  if (!S.db || hListIn(left) || !H.docs.has(was.doc)) return;
  /* n-a ajuns în bază nici data trecută: se mai încearcă, iar până atunci se spune cât ține */
  t.ramas = H_LEFT.replace(/\.$/, ` ${H_TILL}.`);
  hKeepNow(left).then((kept) => {
    if (kept === left || !t.ramas?.includes(H_TILL)) return;
    t.ramas = H_LEFT;
    hDraw();
    hSave(t);
  });
}
/* toți pașii au mers, doar că nicio variantă n-a trecut de verificare: nu e o analiză întreruptă */
const hEnded = (d) =>
  isAd(d) &&
  !hA(d).partial &&
  isObj(hA(d).rewrite?.main) &&
  failedR(d).every((k) => k === "rewrite");
const hWholeDoc = (d) => !hHalf(d) || hEnded(d);
function hPutBack(t, why, lost) {
  const { v, inainte: was } = t,
    doc = t.doc && t.doc !== was.doc && hDocOf(t.doc) ? t.doc : "",
    facute = [...(t.facute || []), doc].filter(Boolean);
  for (const k of Object.keys(t)) delete t[k];
  Object.assign(t, was, {
    v,
    ramas: `${why} A rămas ce aveai.${hPaid(doc && hDocOf(doc)) ? ` Ce a ieșit din analiza nouă e la „Ce a trecut”${lost ? ` ${H_TILL}` : ""}.` : ""}`,
    /* dacă omul alege iar același fel, merg de unde am rămas */
    ...(facute.length ? { facute } : {}),
  });
}
function hWhyNot(t) {
  const doc = t.doc && hDocOf(t.doc),
    err = doc && Object.values(hA(doc).state || {}).filter((x) => x?.s === "err"),
    lim = errMsg({ code: "rate_limited" });
  if (H.live.get(t.n)?.stopped) return "Ai oprit-o tu.";
  if (doc && !S.sample) return "Fără Claude nu pot face analiza nouă.";
  if (doc)
    return err.some((x) => String(x.m).includes("limita"))
      ? `N-am terminat: ${lim}.`
      : "N-am putut termina analiza nouă.";
  if (t.stare === "cere") return t.spus;
  return (
    t.nota?.replace(/ Am răspuns doar din legi\.$/, "") || "Fără Claude nu pot încerca din nou."
  );
}
/* Claude a răspuns măcar la un pas */
const hPaid = (d) =>
  !!d &&
  ([...RUN_R, ...RUN_F, "sheet"].some((k) => hA(d).state?.[k]?.s === "ok") ||
    hA(d).psych?.items?.length > 0);
/* Analiza care există deja pentru felul ales: una făcută din mesajul ăsta sau, dacă n-are poze și video, una întreagă făcută
   din exact același text. */
function hMade(t, fel, om) {
  const fmt = hFmt(fel);
  if (!fmt) return null;
  const flat = (x) => x.replace(/\s+/g, " ").trim(),
    text = flat(hUnlink(om, fmt).text),
    L = hListOf(fmt)
      .filter((d) => isObj(d.analysis) && hKindOf(d) === fel)
      .sort((a, b) => String(hA(b).atISO).localeCompare(String(hA(a).atISO))),
    mine = L.filter((d) => t.facute?.includes(hRefOf(d))),
    done = (d) => hPaid(d) && hWholeDoc(d);
  return (
    mine.find(done) ||
    (text &&
      !(t.video || t.cate || t.poze?.length) &&
      L.find((d) => !d.pics && hListIn(d) && done(d) && flat(hSource0(d)) === text)) ||
    mine.find(hHalf) ||
    null
  );
}
/* numele dat prima dată mesajului, fără numărul primit de la a doua analiză încolo */
function hFirstName(t) {
  const d = t.facute?.map(hDocOf).find(Boolean);
  return d ? d.title || d.name : "";
}
async function hDropDoc(ref) {
  const [col, slug] = ref.split("/");
  H.docs.delete(ref);
  if (S.unsaved?.slug === slug) S.unsaved = null;
  if (S.pick === slug) S.pick = null;
  S[col] = S[col].filter((x) => x.slug !== slug);
  try {
    await S.db?.doc(ref).delete();
  } catch {}
  if (!S.running) renderResultBox();
  renderHome();
}
/* „Nu e asta”: ce s-a pornit greșit se oprește, apoi mesajul merge la filtrul ales de om */
async function hRekind(t, fel) {
  if (H.live.has(t.n)) {
    hStop(t);
    while (H.live.has(t.n)) await hSleep(100);
  }
  const om = hWhole(t),
    was = hSnap(t),
    made = [...new Set([...(t.facute || []), t.doc].filter(Boolean))].slice(-H_MADE),
    ready = hMade({ ...t, facute: made }, fel, om),
    /* una întreagă se pune pe mesaj fără nicio cerere */
    done = ready && hWholeDoc(ready) ? ready : null;
  H.live.set(t.n, { txt: "O iau de la capăt…" });
  if (!done) await hBring(t);
  const files = H.files.get(t.n);
  /* textul întreg nu mai încape în discuția asta: merge mai departe în alta, iar aici rămâne tot ce era */
  if (!done && om.length > t.om.length && hTight(hTalkOf(t), om) && (files?.video || !t.video)) {
    H.live.delete(t.n);
    return hSend(om, { imgs: files?.imgs, video: files?.video, fel, nume: t.nume });
  }
  t.om = om;
  /* omul a spus că e un text de verificat, nu ceva ce trăiește */
  if (hFmt(fel)) delete t.ajutor;
  for (const k of [
    ...H_WORK,
    ..."alege despre scurtat vq cerere scurt tacut tot vorba refuzat si".split(" "),
  ])
    delete t[k];
  Object.assign(t, {
    fel,
    stare: "lucreaza",
    tot: true,
    facute: made,
    ...(was ? { inainte: was } : {}),
  });
  t.nume ||= hFmt(fel) ? hNameFrom(t.om, fel) : "";
  if (done) {
    t.nume = done.title || done.name || t.nume;
    hTook(t, H.docs.has(hRefOf(done)) ? await hKeepNow(done) : done);
    H.live.delete(t.n);
    hSettle(t);
    hDraw();
    hSave(t);
    return hSay(hOutcome(t));
  }
  hDraw();
  await hHandle(t);
}
async function hAgain(t) {
  if (H.live.has(t.n)) return;
  const was = hSnap(t),
    /* o campanie oprită la mijloc merge mai departe din ce are gata */
    gata = hTreabaOf(t)?.continua ? t.treaba : null;
  for (const k of "spus legi idei treaba nota alege local scurt tacut rupt refuzat motor cap nescris ramas".split(
    " ",
  ))
    delete t[k];
  Object.assign(t, {
    stare: "lucreaza",
    ...(gata ? { treaba: gata } : {}),
    ...(was ? { inainte: was } : {}),
  });
  H.live.set(t.n, { txt: t.scris || gata ? "Continui de unde a rămas…" : "Mai încerc o dată…" });
  hDraw();
  await hHandle(t);
}
/* pozele trimise înainte de reîncărcare se iau înapoi din assets */
async function hBring(t) {
  const had = H.files.get(t.n);
  if (had?.imgs?.length || had?.video || !t.poze?.length) return;
  try {
    const imgs = await Promise.all(
      t.poze.map(async (id) => {
        const r = await fetch(pozaLa(id));
        if (!r.ok) throw new Error("poza");
        return { blob: await r.blob() };
      }),
    );
    H.files.set(t.n, { ...had, imgs, video: null });
  } catch {}
}

/* ---------- unde e un rezultat ---------- */
function hDocOf(ref) {
  const i = String(ref || "").indexOf("/"),
    col = ref?.slice(0, i),
    id = ref?.slice(i + 1);
  if (col === "treceri") return S.passed.find((d) => d.id === id) || null;
  return (
    [S.unsaved, S.running ? null : S.liveDoc].find(
      (d) => isObj(d) && d.slug === id && hCol(d) === col,
    ) ||
    /* nesalvată, dar întreagă: în bază poate fi doar un început al ei */
    hLoose().find((d) => hRefOf(d) === ref) ||
    hObjs(S[col]).find((d) => d.slug === id) ||
    null
  );
}
/* fișa se face o singură dată pentru fiecare variantă a documentului */
const hCards = new WeakMap();
function hCardOf(ref) {
  const d = hDocOf(ref);
  if (!d) return null;
  const key = `${ATLAS.length}|${S.canEdit}`,
    had = hCards.get(d);
  if (had?.key === key) return had.c;
  const c = String(ref).startsWith("treceri/") ? hPass(d) : isObj(d.analysis) ? hCard(d) : null;
  if (!S.running) hCards.set(d, { key, c });
  return c;
}
