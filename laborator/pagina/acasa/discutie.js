/* ---------- discuția: ce a pus omul și ce a răspuns Nous, cu cea mai nouă sus ---------- */
/* O discuție e un document în `discutii`: {titlu, inceput, data, mesaje:[…]}. Un mesaj ține ce a scris omul, cum l-a luat
   Nous și răspunsul. Rezultatul unui filtru nu se copiază: mesajul ține doar numele documentului (doc: "ads/…"), iar fișa se
   face din el. Pozele sunt în assets, aici doar numele lor. */
const H = {
  talk: null,
  talks: [],
  /* pozele și videoul fiecărui mesaj, cât timp pagina e deschisă */
  files: new Map(),
  /* ce face Nous acum la un mesaj */
  live: new Map(),
  /* documentele făcute de un mesaj, ca „Nu e asta” să le poată scoate */
  made: new Map(),
  /* mesajele vechi deschise, cele la care se alege alt fel și cele pentru care omul a dat voie la vidIQ */
  open: new Set(),
  asks: new Set(),
  vq: new Set(),
  run: null,
  chain: Promise.resolve(),
  saveErr: "",
};
const H_MAX = 40;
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
/* fără câmpuri goale și sub 240 KB: întâi pleacă cele mai vechi mesaje */
function hBody(talk) {
  const d = JSON.parse(JSON.stringify(talk));
  delete d.id;
  const size = () => new Blob([JSON.stringify(d)]).size;
  while (d.mesaje.length > 1 && (d.mesaje.length > H_MAX || size() > 240000)) d.mesaje.shift();
  return d;
}
const hToSave = new Set();
let hSaving = null;
/* t = mesajul care s-a schimbat; după ora din `v` se știe care variantă a lui e mai nouă, dacă discuția e deschisă și pe
   alt ecran */
function hSave(t) {
  if (t) t.v = Date.now();
  if (!S.db || !S.canEdit || !H.talk?.mesaje.length) return hSaving;
  H.talk.data = new Date().toISOString();
  hToSave.add(H.talk);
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
/* o discuție citită din bază: doar ce are forma așteptată */
const H_STARE = ["gata", "lucreaza", "cere", "gresit", "oprit"];
const H_FLAGS = ["scurtat", "alege", "local", "vq", "ajutor"];
function hReadTalk(d) {
  if (!isObj(d) || typeof d.id !== "string" || !Array.isArray(d.mesaje)) return null;
  const str = (v, n) => (typeof v === "string" ? v.slice(0, n) : ""),
    mesaje = hObjs(d.mesaje)
      .slice(-H_MAX)
      .map((m, i) => ({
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
        ...(typeof m.doc === "string" ? { doc: str(m.doc, 300) } : {}),
        ...(typeof m.despre === "string" ? { despre: str(m.despre, 300) } : {}),
        ...(typeof m.nota === "string" ? { nota: str(m.nota, 400) } : {}),
        ...(typeof m.ce === "string" ? { ce: str(m.ce, 200) } : {}),
        ...(typeof m.sub === "string" ? { sub: str(m.sub, 40) } : {}),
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
                hotarare: ["da", "nu"].includes(m.minte.hotarare) ? m.minte.hotarare : "",
              },
            }
          : {}),
      }));
  /* numărul e și numele mesajului pe ecran, deci nu se poate repeta */
  if (new Set(mesaje.map((m) => m.n)).size < mesaje.length) mesaje.forEach((m, i) => (m.n = i + 1));
  return mesaje.length
    ? {
        id: d.id,
        titlu: str(d.titlu, 90),
        inceput: str(d.inceput, 40),
        data: str(d.data, 40),
        mesaje,
      }
    : null;
}
function hTalksIn(list) {
  H.talks = list
    .map(hReadTalk)
    .filter(Boolean)
    .sort((a, b) => b.data.localeCompare(a.data));
  const now = H.talk && H.talks.find((x) => x.id === H.talk.id);
  if (!H.talk && !H.fresh && H.talks[0]) H.talk = hWake(H.talks[0]);
  else if (now) hMeet(hWake(now));
  hFirstTalk();
  hDraw();
}
/* Aceeași discuție poate fi deschisă pe telefon și pe calculator, iar fiecare scrie documentul întreg. Ca niciunul să nu
   șteargă ce a pus celălalt, de acolo se iau mesajele care lipsesc aici și variantele mai noi; la ce se lucrează aici nu se
   umblă. */
function hMeet(now) {
  const mine = new Map(H.talk.mesaje.map((m) => [m.n, m])),
    there = new Map(now.mesaje.map((m) => [m.n, m]));
  for (const [n, m] of there)
    if (!mine.has(n) || (m.v > mine.get(n).v && !H.live.has(n))) mine.set(n, m);
  const gone = new Set([...mine.values()].map((m) => m.inloc));
  H.talk.mesaje = [...mine.values()]
    .filter((m) => !gone.has(m.n))
    .sort((a, b) => a.n - b.n)
    .slice(-H_MAX);
  if (now.data > H.talk.data) H.talk.data = now.data;
  /* ce lipsește acolo se scrie din nou; mesajele mai vechi decât primul de acolo au fost scoase ca să încapă */
  if (H.talk.mesaje.some((m) => m.n > now.mesaje[0].n && !(there.get(m.n)?.v >= m.v))) hSave();
}
/* un mesaj rămas „în lucru” de la o pagină închisă nu mai lucrează nimeni la el */
function hWake(talk) {
  for (const t of talk.mesaje) if (t.stare === "lucreaza") t.stare = "oprit";
  return talk;
}
/* altă discuție pe ecran; ce ținea pagina minte despre mesajele celei dinainte nu se amestecă */
function hSwitch(talk) {
  H.talk = talk;
  for (const k of ["open", "asks", "vq", "files", "made"]) H[k].clear();
  hDraw();
  hToTop();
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
async function hSend(text, { imgs = [], video = null, fel = "", despre = "", nume = "" } = {}) {
  hSay("Am primit. Mă uit ce e.");
  /* discuția de dinainte poate să nu fi venit încă din bază */
  if (!H.talk && !H.fresh && window.claude) {
    hNote("Am primit. Deschid discuția…");
    await Promise.race([hTalksSeen, hSleep(2500)]);
    hNote("");
  }
  const talk = hTalkNow(),
    t = {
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
    };
  /* mesajul care aștepta o completare e înlocuit de cel completat */
  const last = talk.mesaje.at(-1);
  if (
    last?.stare === "cere" &&
    !last.alege &&
    ((last.om && text.includes(last.om)) ||
      (video && video.name === last.video) ||
      (!last.om && last.cate && imgs.length))
  )
    t.inloc = talk.mesaje.pop().n;
  talk.mesaje.push(t);
  if (talk.mesaje.length > H_MAX) talk.mesaje.shift();
  talk.titlu ||= hTitle(text, 60) || (video ? video.name : "O poză");
  H.files.set(t.n, { imgs, video });
  H.live.set(t.n, { txt: "Mă uit ce e…" });
  hDraw();
  hSave(t);
  await hHandle(t);
  return t;
}
async function hHandle(t) {
  try {
    await hCaps;
    await hBring(t);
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
    } else if (!hHas(t.fel)) {
      if (hInDanger(t)) return;
      await hKnow(t);
    }
    if (t.stare === "lucreaza" && hHas(t.fel)) {
      if (t.fel === "intrebare") await hChat(t);
      else if (t.fel === "de-tinut-minte") await hRemember(t);
      else await hFilter(t);
    }
  } catch (err) {
    if (err?.code === "cancelled") {
      t.stare = "oprit";
      if (!t.spus) t.nota = "Ai oprit-o tu.";
    } else {
      t.stare = "gresit";
      t.nota = hOops(err);
    }
  } finally {
    H.live.delete(t.n);
    /* s-a terminat sub un mesaj mai nou: rămâne deschis, ca rezultatul să nu se strângă tocmai când a venit */
    if (H.talk?.mesaje.at(-1) !== t) H.open.add(t.n);
    hDraw();
    hSave(t);
    hSay(hOutcome(t));
  }
}
/* Cine e în pericol primește întâi numerele la care răspunde un om, înaintea oricărui filtru și fără să treacă pe la Claude.
   Un text lung poate fi un scenariu în care un personaj spune asta: numerele stau sus, iar textul se citește mai departe.
   Întoarce true dacă mesajul se oprește aici. */
function hInDanger(t) {
  if (!inDanger(foldA(t.om))) return false;
  t.ajutor = true;
  /* numerele sunt pe ecran înainte să plece ceva la Claude */
  hDrawTurn(t);
  if (t.om.length > 600) return false;
  t.stare = "gata";
  return true;
}
/* Vorbele știute nu prind toți oamenii în pericol. Îi mai recunoaște Claude, când se uită ce e mesajul: scrie „pericol” sau
   dă chiar el numerele, în loc de ce i s-a cerut. */
const hHelpIn = (text) => /0374 ?456 ?420|0800 ?500 ?333/.test(String(text || ""));
function hHelp(t) {
  t.ajutor = true;
  t.stare = "gata";
}
const hOops = (err) =>
  err?.code === "refused"
    ? "Claude n-a vrut să răspundă la asta. Întreabă altfel."
    : `${hUp(errMsg(err))}.`;
/* ce se aude la un cititor de ecran când s-a terminat */
function hOutcome(t) {
  if (t.stare === "gresit" || t.stare === "oprit") return t.nota || "Nu s-a terminat.";
  if (t.stare === "cere") return t.spus || "";
  if (t.ajutor && !t.fel) return "Ai mai jos numere de telefon la care răspunde un om chiar acum.";
  const d = t.doc && hDocOf(t.doc);
  return d ? `Gata: ${H_WORD[hWord(d)]}.` : "Răspunsul e gata.";
}

/* ---------- ce e ---------- */
const hPics = (t) => H.files.get(t.n)?.imgs.length || t.poze?.length || 0;
const hPrev = (t) => (H.talk?.mesaje || []).filter((m) => m.n < t.n);
/* ultimele mesaje, pe scurt, cu cine a vorbit */
function hSaidBefore(t, k = 3) {
  return hPrev(t)
    .slice(-k)
    .flatMap((m) => {
      const c = m.doc && hCardOf(m.doc);
      return [
        { rol: "om", t: m.om || `(o poză${m.nume ? `: ${m.nume}` : ""})` },
        {
          rol: "nous",
          t: [m.ajutor ? helpNow : "", m.spus || (c ? hCardText(c) : m.minte ? "am notat" : "")]
            .filter(Boolean)
            .join("\n\n"),
        },
      ].filter((x) => x.t);
    });
}
async function hKnow(t) {
  const { video, imgs = [] } = H.files.get(t.n) || {},
    pics = hPics(t),
    sign = hSigns(t.om, { video, pics, card: hPrev(t).some((m) => m.doc) });
  if (sign) {
    t.fel = hReal(sign.fel, pics);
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
  let v = null,
    why = "";
  try {
    const send = await hSmall(imgs.slice(0, 1)),
      said = await S.sample.json(
        hSortPrompt(t.om, { pics, seen: send.length, before: hBefore(hSaidBefore(t)) }),
        { modelTier: "quick", signal: hStopper(t), ...(send.length ? { images: send } : {}) },
      );
    if (simplu(said?.fel) === "pericol") return hHelp(t);
    v = hSorted(said, t.om, pics);
  } catch (err) {
    if (H_STOP.includes(err?.code)) throw err;
    if (hHelpIn(err?.text)) return hHelp(t);
    why = errMsg(err);
  }
  if (!v) return hWhich(t, `N-am reușit să-mi dau seama ce e${why ? ` (${why})` : ""}.`);
  Object.assign(t, { fel: v.fel, nume: t.nume || v.nume, ce: v.ce, sub: v.sub });
  for (const k of H_ASIDE) if (v[k]) t[k] = v[k];
  if (v.cerere) t.cerere = v.cerere;
}
function hWhich(t, why) {
  t.stare = "cere";
  t.alege = true;
  t.spus = `${why} Alege tu și merg mai departe.`;
}
/* Lipsește exact lucrul de judecat. Ce a pus omul se întoarce în căsuță, ca să nu-l caute încă o dată. */
function hNeeds(t, what) {
  const seen = what === "vorbe",
    vq = seen && S.mcp && t.fel === "clip" && hLinks(t.om).kind === "clip";
  t.stare = "cere";
  t.spus = seen
    ? H.files.get(t.n)?.video
      ? "Văd imaginile, dar nu pot auzi clipul. Scrie în căsuță, lângă el, și ce se spune, apoi trimite din nou."
      : "Nu pot deschide linkul, deci nu știu ce se spune acolo. Pune în căsuță, lângă link, și textul, apoi trimite din nou."
    : "Nu pot deschide linkuri. Copiază aici textul paginii, de sus până jos, sau pune capturi de pe telefon.";
  if (vq) t.vq = true;
  hGiveBack(t);
}

/* ---------- chatul ---------- */
/* materialul despre care vorbește omul: cel de pe cip, altfel ultimul din discuție, altfel ultimul trecut prin filtre */
function hAbout(t, asked) {
  if (t.despre) return hCardSource(t.despre);
  if (!asked) return null;
  const last = hPrev(t).findLast((m) => m.doc);
  if (last) return hCardSource(last.doc);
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
async function hEngine(t, near, why) {
  const r = await Promise.resolve(window.claude?.local?.(t.om)).catch(() => null);
  if (typeof r?.text !== "string" || !r.text.trim()) return false;
  t.spus = r.text.slice(0, 12000);
  t.legi = [...new Set([...(Array.isArray(r.legi) ? r.legi : []), ...near])]
    .filter((id) => atlasById.has(id))
    .slice(0, 8);
  t.nota = why;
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
  const near = () => hPicked({ legi: hLaws(t.om, ATLAS, 6).map((e) => e.id) }, ATLAS, t.om).legi;
  if (!S.sample) {
    if (await hEngine(t, near(), "Acum răspund doar din legi, fără Claude.")) return;
    t.legi = near();
    t.stare = "gata";
    t.local = true;
    return;
  }
  const { imgs = [] } = H.files.get(t.n) || {},
    card = hPrev(t).some((m) => m.doc);
  let pick = null,
    pics = [];
  hLive(t, `Caut în ${ATLAS.length} ${de(ATLAS.length)}legi…`);
  hWave(new Map(), { cap: `Caut în ${ATLAS.length} ${de(ATLAS.length)}legi…`, upTo: ATLAS.length });
  if (imgs.length) {
    pics = await hSmall(imgs);
    if (pics.length) await hKeepPics(t, pics);
    else t.nota = "Aici Claude n-a putut primi poza: răspunsul e doar după text.";
  }
  try {
    pick = hPicked(
      await S.sample.json(hPickPrompt(t.om || "(doar o poză)", ATLAS, hBefore(hSaidBefore(t))), {
        modelTier: "quick",
        cache: false,
        signal: hStopper(t),
      }),
      ATLAS,
      t.om,
    );
  } catch (err) {
    if (H_STOP.includes(err?.code)) {
      const own = near();
      if (
        err.code !== "cancelled" &&
        (await hEngine(t, own, `${hOops(err)} Am răspuns doar din legi.`))
      )
        return;
      t.legi = own;
      t.local = own.length > 0;
      throw err;
    }
    pick = hPicked({ legi: near(), reguli: hRules(t.om) }, ATLAS, t.om);
  }
  const laws = pick.legi.map((id) => atlasById.get(id)).filter(Boolean),
    given = [...pick.legi, ...pick.reguli],
    back = card && H_BACK.test(simplu(t.om)),
    about = hAbout(t, pick.material || back);
  hWaveLaws(pick.legi, laws.length ? `Citesc: ${hTop(laws)}${laws.length > 3 ? "…" : ""}` : "");
  hLive(
    t,
    laws.length
      ? `Citesc ${hCount(laws.length, "o lege", "legi")}: ${hTop(laws)}${laws.length > 3 ? "…" : ""}`
      : "Nicio lege nu se potrivește; văd ce pot spune cinstit…",
  );
  if (about) t.despre = about.ref;
  const turns = [
    {
      role: "user",
      content: hAnswerPrompt({
        laws,
        total: ATLAS.length,
        lessons: hLessons(t.om, INVATAT, 6),
        rules: pick.reguli,
        material: about?.txt || "",
        pics: pics.length,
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
    if (r?.truncated) t.nota = "Răspunsul s-a oprit la mijloc. Cere mai puțin deodată.";
  } catch (err) {
    /* ce a apucat să scrie rămâne, însemnat ca neterminat */
    const got = err?.code === "refused" ? "" : err?.text || H.live.get(t.n)?.text || "";
    if (!got.trim()) {
      const own = err?.code === "cancelled" ? null : `${hOops(err)} Am răspuns doar din legi.`;
      if (own && (await hEngine(t, given, own))) return;
      throw err;
    }
    t.spus = got.slice(0, 12000);
    t.nota =
      err?.code === "cancelled"
        ? "Ai oprit răspunsul aici."
        : `Răspunsul s-a întrerupt: ${errMsg(err)}.`;
  }
  t.legi = hUsed(t.spus, given);
  if (hHelpIn(t.spus)) t.ajutor = true;
  t.stare = "gata";
  if (H.talk?.mesaje.at(-1) === t) hWaveTurn(t);
}
/* ca cut(), dar rândurile rămân rânduri */
const cut2 = (t, n) => (String(t).length > n ? `${String(t).slice(0, n)}…` : String(t));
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
  /* materialele trec unul câte unul, în ordinea în care au venit; cine renunță nu mai așteaptă */
  const off = hStopper(t);
  if (S.running || H.run)
    hLive(t, "Își așteaptă rândul: termin întâi ce e în lucru.", { wait: true });
  const turn = H.chain.then(async () => {
    while (S.running && !off.aborted) await hSleep(300);
    if (off.aborted) throw { code: "cancelled" };
    await hRun(t);
  });
  H.chain = turn.catch(() => {});
  await Promise.race([
    turn,
    new Promise((_, no) =>
      off.addEventListener("abort", () => H.run !== t && no({ code: "cancelled" })),
    ),
  ]);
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
    await adRefill(
      {
        name: t.nume,
        kind: t.fel,
        what: t.ce || t.nume,
        search: t.cauta,
        page: t.pagina,
        then: t.pas,
        raw: text,
        price: {},
        confirm: {},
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
    for (const x of document.querySelectorAll("input[name=plat]")) x.checked = true;
    $("#nVidiq").checked = H.vq.has(t.n);
  } else {
    put("#nFKind", F_KINDS.some((k) => k[0] === t.sub) ? t.sub : "altul");
    put("#nDur", "");
    hFileIn("#nCover", imgs[0]?.blob instanceof File ? imgs[0].blob : null);
  }
}
const hListOf = (fmt) => ({ ad: S.ads, film: S.films, clip: S.clips })[fmt] || [];
async function hRun(t) {
  const fmt = hFmt(t.fel),
    { imgs = [], video = null } = H.files.get(t.n) || {},
    whole = hStrip(t.om, t.cerere),
    /* linkul postării merge la câmpul lui; textul e doar ce se spune */
    links = fmt === "ad" ? [] : hLinks(whole).urls.filter((u) => parseLinks(u).ok.length),
    text = links.reduce((s, u) => s.replace(u, " "), whole).trim(),
    same = (d) => simplu(hSource0(d)) === simplu(text),
    day = today();
  t.nume ||= hNameFrom(text, t.fel);
  /* titlul unui film e scris de obicei chiar în script, cu majuscule */
  if (fmt === "film") t.nume = hLower(hTitle(parseFilm(text).title, 90) || t.nume, text);
  t.nume = hFree(
    t.nume,
    hListOf(fmt)
      .filter((d) => d.day === day && !same(d))
      .map((d) => d.title || d.name),
  );
  const had = new Set(hListOf(fmt).map((d) => d.slug)),
    was = S.liveDoc,
    note = $("#goNote").textContent,
    giveBack = hLend();
  H.run = t;
  S.halt = new AbortController();
  H.live.get(t.n).ctl = S.halt;
  hLive(t, "Pornesc filtrele…", { wait: false, steps: {}, fmt });
  let said = "";
  try {
    await hFill(t, text, { imgs, video, links });
    $("#goNote").textContent = "";
    H.lent = giveBack;
    await submitNow();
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
  t.doc = `${hCol(doc)}/${doc.slug}`;
  if (!had.has(doc.slug)) H.made.set(t.n, t.doc);
  if (Array.isArray(doc.images) && doc.images.length) t.poze = doc.images.slice(0, R_PICS);
  t.stare = "gata";
  if (S.unsaved === doc && S.db)
    t.nota =
      "Rezultatul nu s-a salvat: rămâne pe ecran până reîncarci pagina. La „Vezi tot” poți încerca din nou.";
  else if (S.db) {
    /* textul întreg stă de acum lângă analiză; aici ajunge începutul */
    if (t.om.length > 1200) {
      H.files.set(t.n, { imgs, video, text: t.om });
      t.om = `${t.om.slice(0, 1100).trimEnd()}…`;
      t.scurtat = true;
    }
  }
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
  const ref = `${hCol(doc)}/${doc.slug}`;
  /* de la primul pas se știe unde se salvează: dacă pagina se închide acum, mesajul își găsește analiza și o continuă */
  if (live && H.run && H.run.doc !== ref && S.db) {
    H.run.doc = ref;
    hSave(H.run);
  }
  const t = (H.talk?.mesaje || []).findLast((m) => m.doc === ref);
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
/* „Nu e asta”: ce s-a pornit greșit se oprește și se scoate, apoi mesajul merge la filtrul ales de om */
async function hRekind(t, fel) {
  if (H.live.has(t.n)) {
    hStop(t);
    while (H.live.has(t.n)) await hSleep(100);
  }
  H.live.set(t.n, { txt: "O iau de la capăt…" });
  hDraw();
  const d = t.doc && hDocOf(t.doc),
    full = H.files.get(t.n)?.text || (t.scurtat && d && hSource0(d)),
    wrong = H.made.get(t.n);
  if (wrong && t.doc === wrong) {
    H.made.delete(t.n);
    const [col, slug] = [wrong.slice(0, wrong.indexOf("/")), wrong.slice(wrong.indexOf("/") + 1)];
    if (S.unsaved?.slug === slug) S.unsaved = null;
    if (S.pick === slug) S.pick = null;
    S[col] = S[col].filter((d) => d.slug !== slug);
    try {
      await S.db?.doc(wrong).delete();
    } catch {}
    if (!S.running) renderResultBox();
  }
  if (full) t.om = full;
  /* omul a spus că e un text de verificat, nu ceva ce trăiește */
  if (hFmt(fel)) delete t.ajutor;
  for (const k of [
    "spus",
    "legi",
    "doc",
    "minte",
    "nota",
    "alege",
    "local",
    "despre",
    "scurtat",
    "vq",
    "cerere",
  ])
    delete t[k];
  Object.assign(t, { fel, stare: "lucreaza" });
  t.nume ||= hFmt(fel) ? hNameFrom(t.om, fel) : "";
  hDraw();
  await hHandle(t);
}
async function hAgain(t) {
  if (H.live.has(t.n)) return;
  for (const k of ["spus", "legi", "nota", "alege", "local"]) delete t[k];
  t.stare = "lucreaza";
  H.live.set(t.n, { txt: "Mai încerc o dată…" });
  hDraw();
  await hHandle(t);
}
/* pozele trimise înainte de reîncărcare se iau înapoi din assets */
async function hBring(t) {
  if (H.files.has(t.n) || !t.poze?.length) return;
  try {
    const imgs = await Promise.all(
      t.poze.map(async (id) => {
        const r = await fetch(pozaLa(id));
        if (!r.ok) throw new Error("poza");
        return { blob: await r.blob() };
      }),
    );
    H.files.set(t.n, { imgs, video: null });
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
    (Array.isArray(S[col]) ? S[col] : []).find((d) => d.slug === id) ||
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
