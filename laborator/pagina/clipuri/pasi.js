/* ---------- analysis run ---------- */
const stepTxt = { run: "lucrează…", ok: "gata", err: "n-a mers", skip: "sărit", wait: "așteaptă" };
/* pașii se văd la rezultat, iar pagina de acasă îi spune într-un singur rând (S.onStep) */
function setStep(id, st, txt) {
  S.onStep?.(id, st, txt);
  const li = $("#st-" + id);
  if (!li) return;
  li.dataset.s = st;
  if (txt != null) li.querySelector(".b").textContent = txt;
}
/* ---------- felul clipului (general, pentru orice creator) ---------- */
const KINDS = [
  ["poveste", "poveste (ce i s-a întâmplat cuiva)"],
  ["explicativ local", "explicativ despre un loc anume"],
  ["explicativ judet", "explicativ despre o zonă întreagă"],
  ["educativ", "educativ, sfaturi, cum se face"],
  ["umor", "umor, scenetă"],
  ["stire", "știre, actualitate"],
  ["opinie", "părere, comentariu, text vorbit"],
  ["altul", "altul"],
];
const kindLabel = (k) =>
  (KINDS.find((x) => x[0] === k) || [null, typeof k === "string" && k ? k : "nespecificat"])[1];
/* propozițiile, numerotate; by = cine o spune pe fiecare, dacă textul are mai mulți oameni */
const scriptBlock = (sents, by) =>
  sents.map((s, i) => `${i + 1}. ${by?.[i] ? `${by[i]}: ` : ""}${s}`).join("\n");
/* Notele autorului, puse lângă vorbe: fără ele, cine citește doar ce se aude crede că prețul sau adresa lipsesc din clip. */
const noteLine = (chk) =>
  Array.isArray(chk?.notes) && chk.notes.length
    ? `NOTELE AUTORULUI (ce se vede și ce scrie pe ecran; nu se rostesc): ${chk.notes
        .slice(0, 40)
        .map((x) => cut(x, 200))
        .join(" | ")}\n`
    : "";
/* Ce ține clipul din textul omului: propozițiile, cine le spune, notele lui și textul întreg, cum l-a pus. */
function clipPut(doc, chk, raw) {
  doc.script = chk.sents;
  doc.s1 = chk.sents[0] || "";
  doc.words = chk.total;
  doc.sentences = chk.n;
  for (const [k, v] of [
    ["by", chk.by],
    ["notes", chk.notes?.length ? chk.notes : null],
    ["raw", raw?.trim() ? raw : null],
  ])
    if (v) doc[k] = v;
    else delete doc[k];
}
/* Textul clipului, citit din nou din ce s-a salvat. Dacă textul întreg s-ar împărți azi altfel decât atunci, numerele propozițiilor
   din analiză ar arăta alte locuri: atunci se merge pe propozițiile salvate. fresh = analiza se face toată din nou. */
function clipReadAgain(doc, fresh) {
  const o = {
      keyword: doc.keyword || "",
      platforms: Array.isArray(doc.platforms) ? doc.platforms : null,
      dur: fnum(doc.dur),
      ecran: clipNotes(doc.notes).ecran,
    },
    said = (Array.isArray(doc.script) ? doc.script : []).filter((s) => typeof s === "string"),
    by = Array.isArray(doc.by) && doc.by.length === said.length ? doc.by : [],
    whole = txtOf(doc.raw) ? checkScript(doc.raw, o) : null;
  if (whole?.n && (fresh || whole.sents.join("\n") === said.join("\n"))) return whole;
  const chk = checkScript("", { ...o, rows: said.map((s, i) => ({ s, by: by[i] || "" })) });
  return Array.isArray(doc.notes) ? { ...chk, notes: doc.notes.filter(txtOf) } : chk;
}
const secTxt = (t) => (Math.round(t * 10) / 10).toLocaleString("ro-RO") + " s";
const errMsg = (e) =>
  ({
    rate_limited: "ai atins limita de folosire a lui Claude; reia mai târziu",
    invalid_json: "răspunsul n-a avut forma cerută",
    not_granted: "n-ai permis paginii să-l folosească pe Claude",
    sampling_disabled: "Claude nu e disponibil pentru contul tău acum",
    session_expired: "ai fost deconectat de la claude.ai; reîncarcă pagina",
    cancelled: "ai oprit-o tu",
    image_rejected: "Claude n-a primit imaginile",
    images_unavailable: "aici Claude nu poate primi imagini",
    prompt_too_large: "cererea a fost prea mare",
    upstream_error: "legătura cu Claude s-a întrerupt",
    refused: "Claude a refuzat cererea",
    empty_completion: "Claude n-a scris nimic",
  })[e?.code] ||
  e?.message ||
  e?.code ||
  "n-a mers";
/* Un răspuns întreg, chiar dacă are vorbe pe lângă el. Când vin două la rând, Claude s-a oprit prea devreme și a scris totul
   încă o dată: contează ultimul. */
function wholeJSON(t) {
  const s = String(t ?? "");
  let depth = 0,
    from = 0,
    quoted = false,
    out = null;
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (quoted) {
      if (c === "\\") i++;
      else if (c === '"') quoted = false;
    } else if (c === '"') quoted = depth > 0;
    else if (c === "{") {
      if (!depth++) from = i;
    } else if (c === "}" && depth && !--depth)
      try {
        out = JSON.parse(s.slice(from, i + 1));
      } catch {}
  }
  return out;
}
/* un răspuns care nu e JSON curat: iau obiectul din el; dacă e tăiat la mijloc, păstrez elementele întregi */
function salvageJSON(t) {
  if (typeof t !== "string") return null;
  const a = t.indexOf("{");
  if (a < 0) return null;
  const s = t.slice(a);
  const b = s.lastIndexOf("}");
  if (b > 0) {
    try {
      return JSON.parse(s.slice(0, b + 1));
    } catch {}
  }
  for (let k = s.lastIndexOf("},"), n = 0; k > 0 && n < 40; k = s.lastIndexOf("},", k - 1), n++) {
    try {
      return JSON.parse(s.slice(0, k + 1) + "]}");
    } catch {}
  }
  return null;
}
/* dacă aici Claude nu poate primi imagini, pasul merge o dată fără ele (altă cerere, nu o repetare) și nu mai trimite imagini */
async function callImg(ctx, make) {
  /* două cereri pot pleca deodată: și cea care pică a doua se reia fără imagini */
  const sent = ctx.pack?.blobs;
  try {
    const r = await make(sent);
    if (ctx.pack) ctx.A.imagesSent = Math.max(ctx.A.imagesSent || 0, ctx.pack.blobs.length);
    return r;
  } catch (err) {
    if (sent && (err?.code === "images_unavailable" || err?.code === "image_rejected")) {
      if (!ctx.pack) return await make(undefined);
      ctx.pack = null;
      ctx.imgDropped = errMsg(err);
      if (S.packs) delete S.packs[ctx.doc.slug];
      const f = ctx.A.state.frames;
      if (isObj(f) && f.s === "ok") {
        f.m =
          String(f.m || "").replace(/; (Claude (le )?primește|dar aici Claude n-a putut).*$/, "") +
          "; dar aici Claude n-a putut primi imaginile, deci judecă doar textul";
        if (ctx.live) setStep("frames", "ok", f.m);
      }
      return await make(undefined);
    }
    throw err;
  }
}
async function askJSON(prompt, opts) {
  const o = { ...opts, ...(S.noCache ? { cache: false } : {}) };
  try {
    return await S.sample.json(prompt, o);
  } catch (err) {
    if (err?.code === "invalid_json") {
      const whole = wholeJSON(err.text);
      if (whole) return whole;
      const v = salvageJSON(err.text);
      if (v != null) {
        if (typeof v === "object") Object.defineProperty(v, "__cut", { value: true });
        return v;
      }
    }
    throw err;
  }
}
/* o limită atinsă sau „Oprește” taie restul cererilor din această rulare; pașii rămași se pot relua mai târziu */
const rlStop = (ctx, k) => {
  if (!ctx.rl) return false;
  ctx.st(k, "err", `n-a pornit: ${errMsg({ code: ctx.rl })}`);
  return true;
};
const rlMark = (ctx, err) => {
  if (err?.code === "rate_limited" || err?.code === "cancelled") ctx.rl = err.code;
};

/* ---------- cadrele: multe, puse în grile, ca să încapă în limita de imagini a lui Claude ---------- */
function seekTo(v, t) {
  return new Promise((res, rej) => {
    let done = false;
    const onS = () => fin(true);
    const fin = (ok) => {
      if (done) return;
      done = true;
      clearTimeout(to);
      v.removeEventListener("seeked", onS);
      ok ? res() : rej(new Error("seek"));
    };
    const to = setTimeout(() => fin(false), 7000);
    v.addEventListener("seeked", onS);
    try {
      v.currentTime = t;
    } catch {
      fin(false);
    }
  });
}
const packNote = (p) =>
  p && p.part
    ? p.part === 1
      ? "prima imagine cu cadre salvată atunci"
      : `primele ${p.part} imagini cu cadre salvate atunci`
    : "grila de cadre salvată atunci";
const cadreN = (n) => (+n === 1 ? "un cadru" : `${n} ${de(n)}cadre`);
const packDesc = (p) => (!p ? "" : p.frames ? cadreN(p.frames) : packNote(p));
const painted = (v) =>
  new Promise((r) => {
    let d = false;
    const go = () => {
      if (!d) {
        d = true;
        r();
      }
    };
    try {
      v.requestVideoFrameCallback?.(go);
    } catch {}
    setTimeout(go, 250);
  });
const frameStep = (dur) => (dur <= 40 ? 2 : dur <= 100 ? 2.5 : Math.max(2.5, dur / 40));
function frameTimes(dur) {
  const t = [0.3];
  if (dur > 2) t.push(1.5);
  if (dur > 3.5) t.push(3);
  const st = frameStep(dur);
  for (let x = 5; x < dur - 0.3 && t.length < 44; x += st) t.push(Math.round(x * 10) / 10);
  return t;
}
function sentAt(chk, dur, t) {
  const tot = chk.total || 0;
  if (!tot || !dur) return null;
  let acc = 0;
  for (let i = 0; i < chk.n; i++) {
    acc += chk.wc[i];
    if ((acc / tot) * dur >= t) return i + 1;
  }
  return chk.n || null;
}
async function extractFrames(file, chk, onFrame, o = {}) {
  const url = URL.createObjectURL(file);
  const v = document.createElement("video");
  v.muted = true;
  v.playsInline = true;
  v.preload = "auto";
  try {
    await new Promise((res, rej) => {
      const to = setTimeout(() => rej(new Error("Clipul nu s-a deschis în 20 s.")), 20000);
      v.addEventListener(
        "loadeddata",
        () => {
          clearTimeout(to);
          res();
        },
        { once: true },
      );
      v.addEventListener(
        "error",
        () => {
          clearTimeout(to);
          rej(new Error("Clipul nu se poate citi în acest browser."));
        },
        { once: true },
      );
      v.src = url;
    });
    const dur = v.duration;
    if (!isFinite(dur) || dur <= 0) throw new Error("Clipul nu are o durată pe care s-o pot citi.");
    const times = (o.times || frameTimes)(dur);
    const W = o.w || 360;
    const cv = document.createElement("canvas");
    cv.width = W;
    cv.height = Math.round(((v.videoHeight || 640) * W) / (v.videoWidth || 360));
    const cx = cv.getContext("2d");
    const out = [];
    let failed = 0;
    let streak = 0;
    for (let i = 0; i < times.length; i++) {
      const t = times[i];
      let ok = false;
      for (let a = 0; a < 2 && !ok; a++) {
        try {
          await seekTo(v, a ? Math.max(0, t - 0.2) : t);
          await painted(v);
          ok = true;
        } catch {}
      }
      if (!ok) {
        failed++;
        streak++;
        onFrame(null, i, times.length);
        if (!out.length && streak >= 3)
          throw new Error(
            "browserul acesta nu sare la momentele din clip, deci nu pot scoate cadre; încearcă alt browser sau pune linkul și bifează vidIQ",
          );
        continue;
      }
      streak = 0;
      try {
        cx.drawImage(v, 0, 0, cv.width, cv.height);
        const blob = await new Promise((r) => cv.toBlob(r, "image/jpeg", 0.8));
        if (!blob) {
          failed++;
          continue;
        }
        const p = sentAt(chk, dur, t);
        out.push({
          t,
          blob,
          p,
          label: (o.lab || secTxt)(t) + (p ? ` · prop. ${p}` : ""),
          url: URL.createObjectURL(blob),
        });
        onFrame(out.at(-1), i, times.length);
      } catch {
        failed++;
      }
    }
    return { frames: out, dur, failed, planned: times.length, step: frameStep(dur) };
  } finally {
    URL.revokeObjectURL(url);
  }
}
/* imaginile pentru Claude: primul cadru întreg, apoi grile cu câte 4–16 cadre, fiecare cu secunda și propoziția scrise pe el */
async function frameGrids(fr, lim) {
  const frames = fr.frames;
  if (!frames.length || !lim?.images) return null;
  const maxN = Math.max(1, Math.floor(fnum(lim.images.maxCount) || 1));
  const maxB = fnum(lim.images.maxInputBytes) || 4e6;
  const enc = async (cv) => {
    for (const q of [0.82, 0.7, 0.55]) {
      const b = await new Promise((r) => cv.toBlob(r, "image/jpeg", q));
      if (b && b.size <= maxB) return b;
    }
    return null;
  };
  const sep = maxN >= 2;
  const first = frames[0];
  let rest = sep ? frames.slice(1) : frames.slice();
  const slots = sep ? maxN - 1 : 1;
  const cap = slots * 16;
  if (rest.length > cap) {
    const R = rest.length;
    rest = Array.from({ length: cap }, (_, i) => rest[Math.round((i * (R - 1)) / (cap - 1))]);
  }
  const per = Math.min(16, Math.max(4, Math.ceil(rest.length / slots)));
  const cols = per <= 4 ? 2 : per <= 9 ? 3 : 4;
  const tw = fr.film
    ? cols === 4
      ? 320
      : cols === 3
        ? 400
        : 480
    : cols === 4
      ? 200
      : cols === 3
        ? 240
        : 300;
  const sT = fr.lab || secTxt;
  const blobs = [],
    parts = [];
  let shown = 0;
  if (sep && first.blob.size <= maxB) {
    blobs.push(first.blob);
    shown++;
    parts.push(
      `Imaginea 1: primul cadru, la ${sT(first.t)}${first.p ? ` (se aude propoziția ${first.p})` : ""}.`,
    );
  }
  const bm = [];
  for (const f of rest) {
    try {
      bm.push(await createImageBitmap(f.blob));
    } catch {
      bm.push(null);
    }
  }
  const ok0 = bm.find(Boolean);
  const th = ok0 ? Math.round((ok0.height * tw) / ok0.width) : 0;
  for (let g = 0; g * per < rest.length && blobs.length < maxN && th; g++) {
    const fs = rest.slice(g * per, (g + 1) * per),
      im = bm.slice(g * per, (g + 1) * per);
    const rows = Math.ceil(fs.length / cols);
    const cv = document.createElement("canvas");
    cv.width = cols * tw;
    cv.height = rows * th;
    const cx = cv.getContext("2d");
    cx.fillStyle = "#000";
    cx.fillRect(0, 0, cv.width, cv.height);
    im.forEach((b, i) => {
      const x = (i % cols) * tw,
        y = Math.floor(i / cols) * th;
      if (b) cx.drawImage(b, x, y, tw, th);
      cx.fillStyle = "rgba(0,0,0,.75)";
      cx.fillRect(x, y, tw, 28);
      cx.fillStyle = "#fff";
      cx.font = "bold 17px system-ui,sans-serif";
      cx.fillText(fs[i].label, x + 6, y + 20);
    });
    const b = await enc(cv);
    if (!b) continue;
    blobs.push(b);
    shown += fs.length;
    parts.push(
      `Imaginea ${blobs.length}: o grilă cu ${fs.length} ${de(fs.length)}cadre, de la ${sT(fs[0].t)} la ${sT(fs.at(-1).t)}, de citit de la stânga la dreapta, rând cu rând.`,
    );
  }
  bm.forEach((b) => b?.close?.());
  if (!blobs.length) return null;
  return {
    blobs,
    frames: shown,
    note: `Ai ${blobs.length} ${blobs.length === 1 ? "imagine" : "imagini"} din ${fr.film ? "film" : "clip"}, cu ${shown} ${de(shown)}cadre în total (din ${frames.length} scoase, ${fr.how || `câte unul la ${secTxt(fr.step)}, mai des în primele 3 secunde`}). ${parts.join(" ")} Pe fiecare cadru din grile scrie secunda și propoziția din script care se aude atunci (estimată după numărul de cuvinte, deci aproximativ). Nu ai sunetul: vocea e scriptul de mai jos.`,
  };
}
async function packFromDoc(doc) {
  const mem = S.packs?.[doc.slug];
  if (mem) return mem;
  const V = isObj(doc.vision) ? doc.vision : null;
  const get = (id) =>
    fetch(pozaLa(id)).then((r) => {
      if (!r.ok) throw new Error("asset");
      return r.blob();
    });
  try {
    if (V && Array.isArray(V.ids) && V.ids.length) {
      const blobs = await Promise.all(V.ids.map(get));
      return { blobs, frames: fnum(V.frames) || 0, note: String(V.note || "") };
    }
    if (doc.contactSheet) {
      const b = await get(doc.contactSheet);
      return {
        blobs: [b],
        frames: 0,
        sheetOnly: true,
        note: "Ai o singură imagine din clip: o grilă cu cadrele scoase la analiza de atunci (fără secunde scrise pe ele). Nu ai sunetul: vocea e scriptul de mai jos.",
      };
    }
  } catch {}
  return null;
}

async function contactSheet(frames) {
  if (!frames.length) return null;
  const cols = 4,
    w = 180;
  const imgs = await Promise.all(frames.map((f) => createImageBitmap(f.blob)));
  const h = Math.round((imgs[0].height * w) / imgs[0].width);
  const rows = Math.ceil(imgs.length / cols);
  const cv = document.createElement("canvas");
  cv.width = cols * w;
  cv.height = rows * h;
  const cx = cv.getContext("2d");
  cx.fillStyle = "#000";
  cx.fillRect(0, 0, cv.width, cv.height);
  imgs.forEach((im, i) => cx.drawImage(im, (i % cols) * w, Math.floor(i / cols) * h, w, h));
  return new Promise((r) => cv.toBlob(r, "image/jpeg", 0.7));
}
/* ---------- fișa psihologică, pentru orice fel de clip ---------- */
const SHEET_PROMPT = (
  ctx,
) => `Completezi fișa psihologică a unui clip vertical scurt (TikTok, Reels, Shorts), din scriptul de mai jos${ctx.pack ? " și din imaginile din clip" : ""}. Felul clipului: ${kindLabel(ctx.kind)}. Durata: ${ctx.dur ? Math.round(ctx.dur) + " s" : "necunoscută"}.
${ctx.pack ? ctx.pack.note : "Nu ai imagini din clip: tot ce ține de imagine (F1_face0, V1_ciudat, progress_bar, text_over_face, seen) pune null."}
Convenții: F1 = în primul cadru (0,3 s) se vede o față expresivă (uimire, emoție puternică) a cuiva din clip; zâmbet obișnuit, poză neutră sau fără față = 0. F9 = un om CU NUME apare înaintea primului număr sau an. F17 strict: doar dacă ultima propoziție e o întrebare deschisă către cel care privește, despre el. F16_peak_pos = propoziția vârfului / numărul de propoziții. F12: 0 nimic, 1 ceva pierdere, 2 pierderea e centrală. F13 = „noi” care leagă privitorul de un grup. F14: 1 sursă pomenită, 2 document arătat ca dovadă. Pozițiile = numărul propoziției (de la 1); 0 dacă lucrul lipsește din clip. Pune null doar dacă nu se poate spune deloc; nu ghici.
De pe imagini: progress_bar = 1 dacă se vede o bară de progres sau orice indicator de timp, altfel 0; text_over_face = 1 dacă ceva acoperă fața; V1_ciudat = 1 dacă în primele 3 secunde se vede, fără să citești nimic, ceva la care un om obișnuit nu se așteaptă (uriaș, stricat, văzut dinăuntru, unde n-are ce căuta, cineva la necaz), altfel 0; seen = ce se vede, în cel mult 80 de cuvinte, în română. Începe cu „Primele 3 secunde:” și spune ce lucru, ce om și ce gest se văd, ce e neobișnuit și ce scrie pe ecran; apoi ce se schimbă pe parcurs (oameni, locuri, text pe ecran).
SCRIPT:
${scriptBlock(ctx.chk.sents, ctx.chk.by)}
${noteLine(ctx.chk)}${capCere({
  ids: capLegi("clip"),
  cum: "pe telefon, seara, când derulează",
  clipe: "„secunda 1”, „secunda 4”, „pe la jumătate”, „la sfârșit”",
  vezi: ctx.pack
    ? "vorbele exacte din script, cel mult 8, sau „În imagine:” și ce se vede"
    : "vorbele exacte din script, cel mult 8",
  cati: "3 pași, cel mult 4",
  ramas: "după ce a trecut mai departe",
})}
Răspunde DOAR cu JSON cu cheile: cap, ramane, F1_face0, F2_relev_s1 (loc/zona/tu/om/altceva), F2_addr_you, F3_gap_s1 (mister/paradox/legenda/ghicitoare/legatura cu nume mare/destinul unui om/altceva), F3_bigname_s1, F4_socialproof_s, F5_promise_s, F5_paid_s, F6_fast_answer (ca "s5 -> q s8"), F7_twists, F7_twist_s (listă), F8_discoveries, F9_person_before_number, F10_guess, F11_emotion, F12_loss_frame, F13_we, F14_document, F15_humor, F16_peak_pos, F17_final_q_viewer, F18_next_concrete, F19_reactions, F20_fear_start, F20_requests, F21_follow_ask, F22_honest_no, V1_ciudat, progress_bar, text_over_face, seen, why (obiect cu aceleași chei F… și o explicație de cel mult 15 cuvinte, în română, pentru fiecare).`;

/* ---------- psihologia: trece prin FIECARE lege din atlasul Nous ---------- */
const PSY_PARTS = 3;
const stRank = (e) => ({ ține: 0, mic: 1, contestat: 2, mort: 3 })[e?.st] ?? 4;
function psyChunks() {
  const L = ATLAS.filter((e) => e && e.id);
  const n = Math.ceil(L.length / PSY_PARTS) || 1;
  return Array.from({ length: PSY_PARTS }, (_, i) => L.slice(i * n, (i + 1) * n)).filter(
    (x) => x.length,
  );
}
function psyPrompt(chunk, ctx) {
  return `Ești psiholog și editor de clipuri verticale scurte (TikTok, Reels, Shorts), pentru orice fel de conținut. Treci prin FIECARE lege din lista de mai jos, pe rând, și spune dacă lucrează în acest clip. Clipul e „${kindLabel(ctx.kind)}”${ctx.dur ? `, ${Math.round(ctx.dur)} s` : ""}.
${ctx.pack ? ctx.pack.note : "Nu ai imagini din clip: judeci doar după script; unde contează imaginea, spune că nu se vede."}
SCRIPTUL (propozițiile numerotate, așa cum se aud):
${scriptBlock(ctx.chk.sents, ctx.chk.by)}
${noteLine(ctx.chk)}${ctx.seen ? `CE SE VEDE (din fișă): ${ctx.seen}\n` : ""}${ctx.walk ? `DESCRIEREA vidIQ (scrisă de un instrument, cadru cu cadru; folosește-o cu prudență):\n${cut(ctx.walk, 4000)}\n` : ""}
LEGILE (id | titlu | cum o recunoști | ce refuză atlasul):
${chunk.map((e) => `${e.id} | ${e.title} | ${cut(e.recognize || e.summary, 170)} | ${cut(e.refuse, 90)}`).join("\n")}

Pentru FIECARE lege scrie EXACT o linie JSON, în ordinea listei, fără alt text înainte sau după, de forma:
{"id":"<id-ul exact din listă>","v":"da","p":3,"s":12,"cum":"<cel mult 18 cuvinte>","ok":true}
- v "da": clipul o folosește; p = numărul propoziției, s = secunda din imagini (sau null); în „cum” spui cum lucrează aici.
- v "nu": s-ar potrivi acestui clip, dar lipsește sau e slabă; în „cum” spui concret ce ar trebui schimbat.
- v "na": nu are legătură cu acest clip; „cum” gol, p și s null.
- ok false doar dacă felul în care clipul o folosește intră la „ce refuză atlasul” (sperie fără ieșire, minte, presează); altfel true.
Nu inventa fapte despre clip și nu scrie că o lege aduce vizualizări: spui ce clipă repară. Română simplă.`;
}
function parsePsy(text, chunk) {
  const ids = new Set(chunk.map((e) => e.id));
  const out = new Map();
  for (const m of String(text || "").matchAll(/\{[^{}]*\}/g)) {
    let o;
    try {
      o = JSON.parse(m[0]);
    } catch {
      continue;
    }
    if (!isObj(o) || !ids.has(o.id) || !["da", "nu", "na"].includes(o.v)) continue;
    out.set(o.id, {
      id: o.id,
      v: o.v,
      p: fnum(o.p),
      s: fnum(o.s),
      cum: o.v === "na" ? "" : cut(o.cum, 200),
      ok: o.ok !== false,
    });
  }
  return out;
}

/* ---------- sfaturile, separate de psihologie ---------- */
function advicePrompt(ctx) {
  const A = ctx.A;
  const P = isObj(A.psych) && Array.isArray(A.psych.items) ? A.psych.items.filter(isObj) : [];
  const stT = (e) => stOf(e)[0];
  const miss = P.filter((x) => x.v === "nu")
    .map((x) => ({ x, e: atlasById.get(x.id) }))
    .filter((o) => o.e)
    .sort((a, b) => stRank(a.e) - stRank(b.e))
    .slice(0, 14);
  const bad = P.filter((x) => x.v === "da" && x.ok === false)
    .map((x) => ({ x, e: atlasById.get(x.id) }))
    .filter((o) => o.e);
  const same = sameKindRows(ctx.kind) >= 5;
  const loop = String(ctx.kind || "").startsWith("explicativ")
    ? (S.loop || []).filter((l) => String(l.status).startsWith("de aplicat")).map((l) => l.text)
    : [];
  const where = PLATFORMS.filter(([id]) => (ctx.doc.platforms || []).includes(id)).map((x) => x[1]);
  return `Ești editor de scripturi pentru clipuri verticale scurte (TikTok, Reels, Shorts), pentru orice fel de conținut. Clipul e „${kindLabel(ctx.kind)}”${ctx.dur ? `, ${Math.round(ctx.dur)} s` : ""}${where.length ? `; merge pe ${where.join(", ")}` : ""}. Spune ce să îmbunătățească autorul, ÎN ORDINEA DOVEZII, nu după gust:
(1) reguli ale platformelor încălcate (de exemplu cereri de like, comentarii sau distribuiri: Facebook și Instagram le coboară; pe TikTok și pe YouTube merge una singură, precisă, la final);
(2) legi din psihologie cu studii care țin („ține”) care lipsesc sau sunt folosite greșit (lista PSIHOLOGIA);
(3) semne din clipurile autorului de până acum${same ? "" : " (puține sau niciunul de același fel cu acesta, deci sunt doar orientative)"};
(4) reguli generale care au picat (practică, nu dovadă).
La dovezi egale, întâi ce se vede în primele 3 secunde, apoi primele două propoziții, apoi locul în care se dă răspunsul și fraza care sună a sfârșit.
Doar dacă un clip care explică sau povestește n-are nicio întâmplare și niciun om sau lucru cu care să ții, primul sfat e ideea: același subiect, spus ca întâmplare („ce pățești tu când faci X”, în loc de „cum funcționează X”), cu dovada „semn din comparații de clipuri”.
La fiecare punct scrie eticheta dovezii exact din ce ți-am dat; nu inventa cifre, studii sau fapte. Rescrie propoziția exactă, păstrând faptele adevărate; dacă rescrierea cere un fapt pe care nu-l ai, scrie [de verificat]. Dacă imaginile arată ceva de schimbat (întâi primul cadru: se vede, fără text, ceva neobișnuit? apoi textul de pe ecran, un cadru prea întunecat, propoziția la care nu se vede nimic), spune ce și la ce secundă. Cel mult 6 puncte. Română simplă.
${ctx.pack ? ctx.pack.note : "Nu ai imagini din clip."}
SCRIPTUL:
${scriptBlock(ctx.chk.sents, ctx.chk.by)}
${noteLine(ctx.chk)}${ctx.seen ? `CE SE VEDE: ${ctx.seen}\n` : ""}REGULI GENERALE CARE AU PICAT:
${
  (A.rules || [])
    .filter((r) => !r.ok)
    .map((r) => `- ${ruleFix(r)}${r.detail ? ` (${r.detail})` : ""}${r.ev ? ` [${r.ev}]` : ""}`)
    .join("\n") || "- niciuna"
}
PSIHOLOGIA, legi care s-ar potrivi dar lipsesc (statutul studiilor din atlas):
${miss.map((o) => `- ${o.e.title} [${stT(o.e)}]: ${o.x.cum}`).join("\n") || "- niciuna găsită"}
${bad.length ? `PSIHOLOGIA, legi folosite într-un fel pe care atlasul îl refuză:\n${bad.map((o) => `- ${o.e.title}: ${o.x.cum}`).join("\n")}\n` : ""}SEMNE DIN CLIPURILE AUTORULUI (${A.evid?.n || 0} clipuri cu cifre la 7 zile, din care ${sameKindRows(ctx.kind)} de același fel cu acesta):
${(ctx.evLines || []).join("\n") || "- niciunul"}
${Array.isArray(S.meta.lessons) && S.meta.lessons.length ? `CE A ÎNVĂȚAT LABORATORUL DIN CIFRELE AUTORULUI:\n${S.meta.lessons.map((l) => "- " + l).join("\n")}\n` : ""}${loop.length ? `CE A HOTĂRÂT AUTORUL SĂ ÎNCERCE LA ACEST FEL DE CLIP: ${loop.join(" | ")}\n` : ""}${invatatPrompt("clip", ctx.doc.raw || "")}NU LE DA CA MOTIV DE VIZUALIZĂRI; la comparații n-au deosebit clipul mare de cel obișnuit: mai multe tăieturi, „ceva nou la două secunde”, pauza sau lovitura de sunet dinaintea răspunsului, muzica la modă, bucla, un anumit număr de secunde sau de cuvinte, viteza vocii, fața mirată, întrebarea sau cifra din prima frază, forma titlului. Le propui doar dacă ajută la înțeles și spui asta.
${euPrompt(ctx.doc.raw || "", ["clip"], 6)}Notă: nicio unealtă nu ghicește bine vizualizările; nicio lege luată singură nu garantează nimic.
Răspunde DOAR cu JSON: {"advice":[{"rank":1,"what":"ce e de schimbat, scurt","evidence":"eticheta dovezii (regulă de platformă / studiu care ține: <titlul legii> / semn din clipurile tale, n clipuri / semn din comparații de clipuri / practică, fără dovadă)","sentence":3,"second":null,"original":"propoziția de acum sau null","rewrite":"propoziția rescrisă sau null","why":"de ce, o propoziție"}]}`;
}

/* ---------- pașii analizei (aceiași la prima rulare și la reluare) ---------- */
const STEPS = [
  ["link", "Linkul (vidIQ)"],
  ["frames", "Cadrele din video"],
  ["rules", "Regulile generale"],
  ["sheet", "Fișa psihologică"],
  ["judge", "Regulile citite de Claude"],
  ["psych", "Psihologia, lege cu lege"],
  ["evid", "Filtrele din datele tale"],
  ["advice", "Sfaturile"],
  ["rewrite", "Varianta nouă"],
  ["panel", "100 de spectatori simulați"],
  ["save", "Salvarea"],
  ["calib", "Verificarea panelului"],
];
const STEP_NAME = Object.fromEntries(STEPS);
/* ce se cere din nou, spus pe nume: la varianta nouă poate lipsi doar o parte */
const clipStep = (doc, k) =>
  (k === "rewrite" &&
    clipOwed(doc.analysis?.rewrite)
      .map((x) => CLIP_DUE[x] || CLIP_LACK[x])
      .join(", ")) ||
  STEP_NAME[k];
/* numele butonului de reluare, același la clipuri și la filme */
const AGAIN = (doc) => (doc.analysis?.partial ? "Continuă analiza" : "Reia ce a picat");
/* Salvările din mers, una după alta: două cereri care vin deodată nu pot scrie una peste alta. */
const saveLine = (save) => {
  let last = Promise.resolve();
  return (more) => (last = last.then(() => save(more)));
};
/* copia salvată la jumătate: pașii nefăcuți rămân de reluat; more = ce a venit deja dintr-un pas neterminat */
const RUN_C = ["sheet", "judge", "psych", "advice", "rewrite", "panel"];
function halfClip(doc, more) {
  const d = JSON.parse(JSON.stringify(doc));
  Object.assign(d.analysis, JSON.parse(JSON.stringify(more || {})), { partial: true });
  for (const k of RUN_C) {
    const x = d.analysis.state[k];
    if (!x || x.s === "run")
      d.analysis.state[k] = { s: "err", m: "analiza s-a oprit înainte de pasul ăsta" };
  }
  delete d.analysis.state.save;
  fitClip(d);
  return d;
}
/* documentul are cel mult 256 KB: se scurtează întâi explicațiile, niciodată textul omului */
function fitClip(doc) {
  const A = doc.analysis,
    size = () => new Blob([JSON.stringify(doc)]).size,
    each = (list, f) => (Array.isArray(list) ? list : []).filter(isObj).forEach(f);
  for (const trim of [
    () => each(A.panel?.personas, (p) => (p.why = cut(p.why, 30))),
    () => each(A.psych?.items, (x) => (x.cum = cut(x.cum, 60))),
    () => A.panel && (A.panel.personas = []),
  ]) {
    if (size() < 240000) return;
    trim();
  }
}
/* Câte cereri face o analiză; un test o compară cu cele făcute de-adevăratelea. Fișa și regulile citite, legile, sfaturile,
   apoi la varianta nouă variantele, de două ori deodată, alegerea, varianta de filmat, a doua citire și fișa, iar la urmă
   spectatorii. */
const clipCalls = () => 2 + PSY_PARTS + 1 + 6 + PERS.length / 20;
const setLive = (ctx, k, m) => {
  if (ctx.live) setStep(k, "run", m);
};
function mkCtx(doc, o) {
  const A = doc.analysis;
  const ctx = {
    doc,
    A,
    kind: doc.kind,
    dur: fnum(doc.dur),
    chk: o.chk,
    pack: o.pack || null,
    walk: o.walk || (typeof A.walkthrough === "string" ? A.walkthrough : ""),
    seen: isObj(doc.sheet) && typeof doc.sheet.seen === "string" ? doc.sheet.seen : null,
    live: o.live !== false,
    evLines: [],
  };
  ctx.st = (k, s, m) => {
    A.state[k] = { s, m: m || stepTxt[s] };
    if (ctx.live) setStep(k, s, A.state[k].m);
  };
  return ctx;
}
function stepRules(ctx) {
  const { A, chk, doc } = ctx;
  ctx.st("rules", "run");
  let rep = null;
  const olds = S.clips.filter((c) => Array.isArray(c.script) && c.slug !== doc.slug);
  const mine = [...ngrams(chk.sents)],
    seen = new Map(),
    of = olds.map((o) => {
      const g = ngrams(o.script);
      const com = mine.filter((x) => g.has(x));
      com.forEach((x) => seen.set(x, (seen.get(x) || 0) + 1));
      return { o, com };
    });
  const sign = [...seen.values()].some((n) => n >= 3);
  for (const { o, com } of of) {
    const c = com.filter((x) => seen.get(x) < 3);
    if (c.length) {
      rep = { slug: o.name || o.slug, ex: c.slice(0, 2) };
      break;
    }
  }
  A.rules = chk.res.concat([
    {
      id: "R",
      name: "Nicio frază repetată dintr-un script de dinainte (6 cuvinte la rând)",
      ok: !rep,
      detail: rep
        ? `la fel ca în ${rep.slug}: ${rep.ex.join(" | ")}`
        : `comparat cu ${olds.length} scripturi din laborator${sign ? "; o frază care apare în cel puțin 3 dintre ele e socotită semnătura ta, nu copiere" : ""}`,
      ev: "practică",
    },
  ]);
  clipScore(A);
  A.nextClip = loopChecks(chk, ctx.dur, doc.sheet || null, ctx.kind).filter((x) => !x.quiet);
  ctx.st("rules", "ok", `${A.rulesPass} din ${A.rulesTotal} trecute`);
  if (ctx.live) {
    upd("rules", secRules(doc, true));
    upd("score", secScore(doc, true));
  }
}
async function stepSheet(ctx) {
  const doc = ctx.doc;
  if (!S.sample) {
    ctx.st("sheet", "skip", "Claude nu e disponibil aici");
    return;
  }
  if (rlStop(ctx, "sheet")) return;
  ctx.st(
    "sheet",
    "run",
    ctx.pack
      ? `Claude se uită la ${packDesc(ctx.pack)} și citește scriptul…`
      : "Claude citește scriptul…",
  );
  try {
    const sh = await callImg(ctx, (imgs) =>
      askJSON(
        SHEET_PROMPT(ctx) +
          (ctx.walk
            ? `\n\nDESCRIEREA CLIPULUI DE LA vidIQ (scrisă de un instrument, cadru cu cadru; folosește-o cu prudență):\n${cut(ctx.walk, 8000)}`
            : ""),
        {
          images: imgs,
          modelTier: "default",
          onText: ({ text }) =>
            setLive(ctx, "sheet", `Claude scrie fișa… (${text.length} caractere)`),
        },
      ),
    );
    if (!isObj(sh)) throw { message: "răspuns gol" };
    const TXT = ["F2_relev_s1", "F3_gap_s1", "F6_fast_answer", "F11_emotion"];
    for (const k of Object.keys(sh)) {
      if (/^[FV]\d/.test(k) && !TXT.includes(k) && k !== "F7_twist_s") sh[k] = fnum(sh[k]);
      if (k === "F7_twist_s" && !Array.isArray(sh[k])) sh[k] = [];
    }
    if (!isObj(sh.why)) sh.why = {};
    if (!ctx.pack) {
      for (const k of ["F1_face0", "V1_ciudat", "progress_bar", "text_over_face"]) sh[k] = null;
      sh.seen = null;
    } else sh.seen = typeof sh.seen === "string" && sh.seen.trim() ? cut(sh.seen, 700) : null;
    /* numele din fața replicii nu se aude: fără el, vorba copiată de Claude se găsește în text */
    for (const x of Array.isArray(sh.cap) ? sh.cap.filter(isObj) : [])
      if (typeof x.vezi === "string") x.vezi = clipBare(x.vezi, clipWho(ctx.chk));
    const own = flatR(ctx.chk.sents.join(" ")),
      cap = readCapPasi(sh.cap, (q) => {
        const said = String(q ?? "")
          .replace(/[„”"]/g, "")
          .trim();
        return ctx.pack && /^\W*(?:in|pe) (?:imagine|cadru|ecran)/.test(foldKeep(said))
          ? said.length > 14
          : !!said && own.includes(flatR(said));
      }),
      left = cut(txtOf(sh.ramane) || "", 90).replace(/[„”"]/g, "");
    delete sh.ramane;
    if (cap.length) sh.cap = cap;
    else delete sh.cap;
    if (left) sh.left1 = left;
    sh.words = ctx.chk.total;
    sh.sentences = ctx.chk.n;
    doc.sheet = sh;
    ctx.seen = sh.seen;
    ctx.st(
      "sheet",
      "ok",
      ctx.pack
        ? `gata; s-a uitat la ${packDesc(ctx.pack)}`
        : `gata, fără imagini${ctx.imgDropped ? " (" + ctx.imgDropped + ")" : ""} (ce ține de imagine rămâne necunoscut)`,
    );
  } catch (err) {
    rlMark(ctx, err);
    ctx.st("sheet", "err", "fișa nu s-a completat: " + errMsg(err));
  }
  if (ctx.live) {
    const e2 = $("#sec-sheet");
    if (e2) e2.innerHTML = sheetTable(doc.sheet);
    upd("seen", secSeen(doc, true));
  }
}
async function stepPsych(ctx, only) {
  const A = ctx.A;
  if (!S.sample) {
    ctx.st("psych", "skip", "Claude nu e disponibil aici");
    return;
  }
  if (!ATLAS.length) {
    ctx.st("psych", "err", "atlasul nu s-a încărcat; reîncarcă pagina");
    return;
  }
  if (rlStop(ctx, "psych")) return;
  const parts = psyChunks();
  const prev = isObj(A.psych) ? A.psych : null;
  const items = new Map(
    (Array.isArray(prev?.items) ? prev.items : [])
      .filter((x) => isObj(x) && x.id)
      .map((x) => [x.id, x]),
  );
  const keepPrev = !!only && prev && (!ctx.pack || prev.images || prev.imagesNote),
    /* cum stă lista acum; failed = părțile care încă lipsesc */
    soFar = () => ({
      total: ATLAS.length,
      items: [...items.values()],
      failed: parts
        .map((c, i) => i)
        .filter((i) => parts[i].filter((e) => items.has(e.id)).length < parts[i].length * 0.9),
      images: keepPrev ? prev.images || 0 : ctx.pack?.frames || 0,
      imagesNote: keepPrev
        ? prev.imagesNote || ""
        : ctx.pack && !ctx.pack.frames
          ? packNote(ctx.pack)
          : "",
      at: new Date().toISOString(),
    });
  let lastErr = "";
  const todo = parts.map((c, i) => i).filter((i) => !only || only.includes(i)),
    queue = [...todo],
    all = todo.reduce((n, i) => n + parts[i].length, 0),
    /* câte legi are fiecare parte până acum: omul vede un singur număr, oricâte părți vin deodată */
    come = new Map();
  ctx.st("psych", "run", `Claude trece prin ${all} ${de(all)}legi…`);
  const part = async (i) => {
    const chunk = parts[i];
    try {
      const r = await callImg(ctx, (imgs) =>
        S.sample((ctx.ad ? psyPromptR : ctx.film ? psyPromptF : psyPrompt)(chunk, ctx), {
          images: imgs,
          modelTier: "default",
          ...(S.noCache ? { cache: false } : {}),
          onText: ({ text }) => {
            come.set(i, Math.min((String(text).match(/"id"\s*:/g) || []).length, chunk.length));
            const k = [...come.values()].reduce((n, x) => n + x, 0);
            setLive(ctx, "psych", `a trecut prin ${k} din ${all} ${de(all)}legi`);
          },
        }),
      );
      parsePsy(r?.text, chunk).forEach((v, k) => items.set(k, v));
    } catch (err) {
      parsePsy(err?.text, chunk).forEach((v, k) => items.set(k, v));
      lastErr = errMsg(err);
      rlMark(ctx, err);
      if (ctx.rl) return;
    }
    const now = soFar();
    if (ctx.live)
      upd(
        "psych",
        secPsych({ ...ctx.doc, analysis: { ...A, psych: { ...now, failed: [] } } }, true),
      );
    /* fiecare parte plătită se salvează cum vine; ultima, odată cu pasul */
    if (!ctx.ad && now.items.length && now.failed.length) await ctx.keep?.({ psych: now });
  };
  /* Câte două părți deodată: cu una, omul așteaptă degeaba; cu toate, s-ar atinge mai repede limita. La o reclamă, varianta nouă
     se scrie în același timp, deci legile merg câte una. */
  const line = async () => {
    while (queue.length && !ctx.rl) await part(queue.shift());
  };
  await Promise.all(ctx.ad ? [line()] : [line(), line()]);
  A.psych = soFar();
  const { failed } = A.psych;
  const cnt = (v) => A.psych.items.filter((x) => x.v === v).length;
  const n = A.psych.items.length;
  if (!n) ctx.st("psych", "err", "psihologia n-a venit" + (lastErr ? ": " + lastErr : ""));
  else
    ctx.st(
      "psych",
      failed.length ? "err" : "ok",
      `a trecut prin ${n} din ${ATLAS.length} ${de(ATLAS.length)}legi: ${cnt("da")} lucrează, ${cnt("nu")} lipsesc, ${cnt("na")} nu se aplică${failed.length ? `; ${failed.length === 1 ? "o parte n-a venit" : failed.length + " părți n-au venit"}${lastErr ? " (" + lastErr + ")" : ""}, o poți relua` : ""}`,
    );
  if (ctx.live) {
    upd("psych", secPsych(ctx.doc, true));
    upd("score", secScore(ctx.doc, true));
  }
}
function stepEvid(ctx) {
  const { A, doc } = ctx;
  ctx.st("evid", "run");
  if (S.loaded.clips && curW()) {
    const ev = evidenceFor(doc.sheet || null, ctx.kind, ctx.chk.total);
    A.evid = { hit: ev.hit, of: ev.of, n: ev.n };
    ctx.evLines = ev.lines;
    ctx.st(
      "evid",
      "ok",
      `${ev.hit} din ${ev.of} semne favorabile${sameKindRows(ctx.kind) >= 5 ? "" : " (puține clipuri de același fel: doar orientativ)"}`,
    );
  } else ctx.st("evid", "skip", "istoricul nu s-a încărcat, deci n-am cu ce compara");
  if (ctx.live) {
    upd("evid", secEvid(doc, true));
    upd("score", secScore(doc, true));
  }
}
async function stepAdvice(ctx) {
  const A = ctx.A;
  if (!S.sample) {
    ctx.st("advice", "skip", "Claude nu e disponibil aici");
    return;
  }
  if (rlStop(ctx, "advice")) return;
  ctx.st("advice", "run", "Claude pune sfaturile în ordinea dovezii…");
  try {
    const adv = await callImg(ctx, (imgs) =>
      askJSON(advicePrompt(ctx), {
        images: imgs,
        modelTier: "default",
        onText: ({ text }) =>
          setLive(ctx, "advice", `Claude scrie sfaturile… (${text.length} caractere)`),
      }),
    );
    const list = Array.isArray(adv) ? adv : Array.isArray(adv?.advice) ? adv.advice : [];
    const nv = list
      .filter((x) => isObj(x) && typeof x.what === "string" && x.what.trim())
      .slice(0, 6)
      .map((a) => ({
        rank: fnum(a.rank),
        what: cut(a.what, 200),
        evidence: cut(a.evidence, 160),
        sentence: fnum(a.sentence),
        second: fnum(a.second),
        original: a.original ? cut(a.original, 400) : null,
        rewrite: a.rewrite ? cut(a.rewrite, 400) : null,
        why: cut(a.why, 300),
      }));
    if (!nv.length) throw { message: "n-a venit niciun sfat" };
    A.advice = nv;
    ctx.st(
      "advice",
      "ok",
      (nv.length === 1 ? "un sfat" : `${nv.length} ${de(nv.length)}sfaturi`) +
        (adv?.__cut ? " (răspunsul a venit tăiat; au rămas doar acestea)" : ""),
    );
  } catch (err) {
    rlMark(ctx, err);
    ctx.st("advice", "err", "sfaturile nu au venit: " + errMsg(err));
  }
  if (ctx.live) upd("advice", secAdvice(ctx.doc, true));
}
async function stepPanel(ctx, only) {
  const A = ctx.A,
    d = ctx.doc;
  if (!S.sample) {
    ctx.st("panel", "skip", "Claude nu e disponibil aici");
    return;
  }
  if (rlStop(ctx, "panel")) return;
  const card = {
    slug: d.slug,
    name: d.name,
    title: d.name,
    s1: d.s1,
    dur: ctx.dur,
    kind: ctx.kind,
    words: ctx.chk.total,
    sheet: { ...(isObj(d.sheet) ? d.sheet : {}), words: ctx.chk.total },
  };
  const prev = isObj(A.panel) && A.panel.pers === PERS_VERSION ? A.panel : null;
  const all = new Map(
    (Array.isArray(prev?.personas) ? prev.personas : [])
      .filter((p) => isObj(p) && p.id)
      .map((p) => [p.id, p]),
  );
  let lastErr = "";
  const B = [0, 1, 2, 3, 4],
    soFar = () => ({
      ...curveFrom([...all.values()], ctx.dur),
      pers: PERS_VERSION,
      personas: [...all.values()],
      missing: B.filter(
        (b) => PERS.slice(b * 20, b * 20 + 20).filter((p) => all.has(p.id)).length < 15,
      ),
    });
  const todo = B.filter((b) => !only || only.includes(b));
  ctx.st("panel", "run", `${all.size} din 100`);
  for (const b of todo) {
    const pers = PERS.slice(b * 20, b * 20 + 20);
    try {
      const r = await askJSON(panelPrompt([card], pers), { modelTier: "default" });
      for (const p of Array.isArray(r?.clips?.[0]?.p) ? r.clips[0].p : [])
        if (isObj(p) && pers.some((q) => q.id === p.id))
          all.set(p.id, { id: p.id, leave: fnum(p.leave), why: cut(p.why, 90) });
    } catch (err) {
      lastErr = errMsg(err);
      rlMark(ctx, err);
      if (ctx.rl) break;
    }
    ctx.st("panel", "run", `${all.size} din 100`);
    if (all.size && b !== todo.at(-1)) await ctx.keep?.({ panel: soFar() });
  }
  if (all.size) {
    A.panel = soFar();
    const { missing, n } = A.panel;
    ctx.st(
      "panel",
      missing.length ? "err" : "ok",
      `${n} din 100 de personaje${missing.length ? `; ${100 - n} n-au răspuns${lastErr ? " (" + lastErr + ")" : ""}, îi poți relua` : ""}`,
    );
  } else ctx.st("panel", "err", "panelul n-a răspuns" + (lastErr ? ": " + lastErr : ""));
  if (ctx.live) {
    upd("panel", secPanel(d, true));
    upd("score", secScore(d, true));
  }
}
async function stepCalib(ctx) {
  if (!latestCal() && statRows().filter((c) => isObj(c.sheet) && c.s1).length < 6) {
    ctx.st(
      "calib",
      "skip",
      "încă prea puține clipuri cu cifre ca să verific panelul (trebuie cel puțin 6)",
    );
    return;
  }
  if (!latestCal() && S.sample && S.db && ctx.rl) {
    rlStop(ctx, "calib");
    return;
  }
  if (!latestCal() && S.sample && S.db) {
    ctx.st("calib", "run", "prima dată cu panelul nou: îl verific pe clipurile tale vechi…");
    try {
      const c = await runCalibration((m) => ctx.st("calib", "run", m));
      ctx.st("calib", c ? "ok" : "err", c ? "gata, salvată" : "prea puține răspunsuri");
    } catch (err) {
      ctx.st("calib", "err", err.message || "n-a mers");
    }
  } else
    ctx.st(
      "calib",
      "skip",
      latestCal() ? `făcută deja (${latestCal().date})` : "Claude nu e disponibil aici",
    );
}
/* ce a picat și se poate relua fără clipul video */
function failedParts(doc) {
  const A = isObj(doc.analysis) ? doc.analysis : {};
  const s = isObj(A.state) ? A.state : {};
  const o = [];
  if (s.sheet?.s === "err") o.push("sheet");
  if (s.judge?.s === "err") o.push("judge");
  if (isObj(A.psych) && Array.isArray(A.psych.failed) && A.psych.failed.length) o.push("psych");
  else if (s.psych?.s === "err" || (!isObj(A.psych) && s.psych?.s !== "skip")) o.push("psych");
  if (s.advice?.s === "err") o.push("advice");
  if (s.rewrite?.s === "err" || clipOwed(A.rewrite).length) o.push("rewrite");
  if (isObj(A.panel) && Array.isArray(A.panel.missing) && A.panel.missing.length) o.push("panel");
  else if (s.panel?.s === "err") o.push("panel");
  if (s.calib?.s === "err" && !latestCal()) o.push("calib");
  return o;
}
const isOldAnalysis = (doc) => {
  const A = isObj(doc.analysis) ? doc.analysis : {};
  return A.version !== "general-1";
};

/* Sfatul e deja făcut în varianta nouă? Se spune doar ce se vede din text: ori scrie acolo chiar cum cerea sfatul, ori ce
   trebuia scos se poate recunoaște (un salut, o cerere de reacții, o cifră, chiar propoziția) și nu mai e nicăieri. O promisiune
   sau o idee spusă altfel, o pauză, muzica sau durata nu se văd din vorbe, deci rămân de văzut. */
const ADV_OUT = /^(?:scoate|taie|elimina|sterge|renunta)(?![a-z])/,
  ADV_ALSO = /(?<![a-z])(?:adauga|pune|spune|scrie|inlocui[a-z]*|arata|muta)(?![a-z])/,
  /* ce ține de imagine, de sunet sau de ritm, nu de vorbe */
  ADV_SEEN =
    /(?<![a-z])(?:ecran|cadr|imagin|poza|fata(?![a-z])|fetei|muzic|sunet|zgomot|voce|vocii|pauz|taietur|tranziti|montaj|ritm|secund|minut|durat|lungim|lumin|fundal|zoom|filtr|efect)/,
  ADV_HELLO = /(?<![a-z])(?:salut|introducer|prezentarea|formula de (?:salut|inceput|deschidere))/,
  ADV_LIKE =
    /(?<![a-z])(?:like|inim|comentari|distribu|share|reacti|etichet|vot|abon|follow|urmari)/,
  ADV_NUM = /(?<![a-z])(?:cifr|numar|procent|statistic)|%/,
  /* cererea, spusă altfel: „un like mă ajută”, „lasă-mi un DA mai jos”, „urmărește pagina” */
  ADV_ASKS =
    /(?<![a-z])(?:like|inimioar|deget|abon|comentar|distribui|share|mai jos|pagina(?![a-z])|canalul|lasa mi|lasati mi)/,
  /* chiar propoziția; o bucată mai lungă, doar când sfatul îi scrie numerele. O promisiune („propoziția despre garanție”) poate
     fi spusă altfel, deci rămâne de văzut. */
  ADV_LINE =
    /^[a-z]+ (?:tot |toata |complet |si )?(?:propozitia|randul|fraza|replica)(?![a-z])(?!.*(?:garant|promi|asigur))/,
  ADV_PART =
    /^[a-z]+ (?:tot |toate |toata |complet |si )?(?:propoziti|randuri|fraze|replici|mijloc|pasaj|bucat|scen|part|fragment|sectiun|paragraf|inceput|final|sfarsit)/;
/* „propozițiile 12, 53 și 54”, „propozițiile 28–34”, „propoziția 1 și propoziția 3”: toate, pe număr */
const advNamed = (what) =>
  [
    ...foldR(what).matchAll(
      /(?:propozitii(?:le|lor)?|propozitia|randul) (\d+(?:(?: ?[,–—-] ?| si | si la | la )\d+)*)/g,
    ),
  ].flatMap(([, t]) =>
    [...t.matchAll(/(\d+)(?: ?[–—-] ?(\d+)| la (\d+))?/g)].flatMap(([, a, b, c]) =>
      Array.from({ length: Math.min(80, Math.max(1, (b || c || a) - a + 1)) }, (_, i) => +a + i),
    ),
  );
/* aceeași cifră spusă altfel: „90%”, „nouă din zece”, „jumătate” */
const ADV_SHARE =
  / (?:din (?:doi|doua|trei|patru|cinci|zece|\d+)|la suta|jumatate|sfert|treime) |%/;
const advWords = (t) => flatR(t).trim().split(" ").filter(Boolean);
/* was = propoziția autorului, near = ce s-a pus în locul ei, all = tot textul nou; amândouă, propoziție cu propoziție. at(p) = la
   fel, pentru altă propoziție numită în sfat */
function adviceDone(a, was, near, all = near, at = () => null) {
  const old = txtOf(a.original) || txtOf(was) || "",
    want = txtOf(a.rewrite) || "",
    whole = flatR(all.join(" ")),
    has = (t) => whole.includes(flatR(t)),
    O = advWords(old),
    W = advWords(want),
    more = advNamed(a.what)
      .filter((p) => p !== a.sentence)
      .map(at)
      .filter((x) => x && txtOf(x.t));
  /* un sfat care așteaptă un fapt de la autor nu poate fi făcut fără el; unul despre mai multe propoziții, cât una e neatinsă */
  if (!old || [old, ...more.map((x) => x.t)].some(has)) return "";
  if (/\[\s*de (?:verificat|completat)/i.test(want)) return "";
  if (W.length > 2) {
    const add = W.filter((w) => !O.includes(w)),
      out = O.filter((w) => !W.includes(w)),
      here = near.some((_, i) => {
        const N = advWords(near.slice(i, i + 2).join(" "));
        return W.every((w) => N.includes(w)) && !out.some((w) => N.includes(w));
      });
    if ((add.length || out.length) && here) return "scrie";
  }
  const what = foldR(a.what);
  if (!ADV_OUT.test(what) || ADV_ALSO.test(what) || ADV_SEEN.test(what)) return "";
  const hello = ADV_HELLO.test(what),
    like = ADV_LIKE.test(what),
    num = ADV_NUM.test(what),
    asks = (L) => all.some((t) => L.some((p) => hasPh(flatR(t), p)));
  if (
    !hello &&
    !like &&
    !num &&
    !ADV_LINE.test(what) &&
    /* într-un film se vede și tăietura: propoziția a ieșit și nu s-a pus nimic în loc */
    !(ADV_PART.test(what) ? more.length : !near.length)
  )
    return "";
  if (hello && all.slice(0, 3).some((t) => introFound(t))) return "";
  if (
    like &&
    (asks([...G10_A1, ...G10_B]) ||
      (/abon|follow/.test(what) && asks(G10_U)) ||
      all.some((t) => ADV_ASKS.test(flatR(t))))
  )
    return "";
  if (num) {
    const now = numVals(all.join(" "));
    if (
      numVals(old).some((v) => now.includes(v)) ||
      all.some((t) => ADV_SHARE.test(` ${foldR(t)} `))
    )
      return "";
  }
  /* nici propoziția, nici ceva care îi seamănă */
  const gone = ({ t, near }) => {
    const roots = radacini(t),
      parts = checkScript(t).sents;
    return (
      parts.length > 0 &&
      !parts.some(has) &&
      !near.some((x) => comune(roots, radacini(x)).length >= Math.max(2, roots.length / 3))
    );
  };
  return [{ t: old, near }, ...more].every(gone) ? "scos" : "";
}
/* sfaturile, despărțite: ce e deja făcut în varianta nouă și ce a rămas cu adevărat de văzut */
function clipAdvice(doc) {
  const R = doc.analysis?.rewrite,
    L = (Array.isArray(doc.analysis?.advice) ? doc.analysis.advice : []).filter(isObj),
    items = (Array.isArray(R?.items) ? R.items : []).filter((x) => isObj(x) && txtOf(x.s));
  if (!items.length) return { nou: false, done: [], left: L.map((a) => ({ a })) };
  const all = [
      ...items.map((x) => x.s),
      ...(Array.isArray(R.vazut) ? R.vazut : []).map((x) => txtOf(x?.ce) || "").filter(Boolean),
    ],
    text = flatR(items.map((x) => x.s).join(" ")),
    rows = L.map((a) => {
      const was = txtOf(a.original) || (a.sentence && doc.script?.[a.sentence - 1]) || "";
      return {
        a,
        was,
        how: adviceDone(a, was, all, all, (p) => ({ t: doc.script?.[p - 1], near: all })),
        moved: !!txtOf(a.original) && !text.includes(flatR(was)),
      };
    });
  return { nou: true, done: rows.filter((x) => x.how), left: rows.filter((x) => !x.how) };
}
const adviceDoneHtml = (rows, where) =>
  rows.length
    ? `<details><summary>Rezolvat deja în ${where} (${rows.length})</summary><ul>${rows
        .map(
          ({ a, was, how }) =>
            `<li>${esc(a.what)} <span class="small">${how === "scos" ? `„${esc(cut(txtOf(a.original) || was, 120))}” nu mai e în text.` : `Acum scrie: „${esc(cut(a.rewrite, 160))}”`}</span></li>`,
        )
        .join("")}</ul></details>`
    : "";

/* moved = la varianta nouă propoziția nu mai e la fel: cea veche, tăiată cu roșu, ar părea încă de reparat */
const adviceHtml = (a, moved) =>
  `<div class="adv"><div class="row"><b>${esc(a.rank)}. ${esc(a.what)}</b><span class="tag ${/mort|contestat|nu ține/i.test(a.evidence) ? "bad" : /\bsemn\b|efect mic|cercet|asemănător|practic/i.test(a.evidence) ? "semn" : /platform|studiu care ține|decizi|hotăr/i.test(a.evidence) ? "ok" : ""}">${esc(a.evidence)}</span></div>${a.second != null ? `<div class="small">La ${esc(secTxt(fnum(a.second) || 0))}</div>` : ""}${moved === true ? `<div class="small">${a.original ? `La tine era: „${esc(a.original)}” ` : ""}În varianta nouă nu mai e la fel, dar uită-te și la asta.</div>` : a.original ? `<div class="small">Propoziția ${esc(a.sentence)}:</div><div class="o">${esc(a.original)}</div>` : ""}${a.rewrite ? `<div class="r">${esc(a.rewrite)}</div>` : ""}<div class="small">${esc(a.why)}</div></div>`;
function evidenceFor(sheet, kind, total) {
  const st = filterStats(),
    w = isObj(curW()?.items) ? curW().items : {};
  const lines = [],
    rows = [];
  let hit = 0,
    of = 0;
  const val = {};
  for (const [k, F] of Object.entries(FILT)) val[k] = F.f({ kind, sheet: sheet || {} });
  for (const [k, s] of Object.entries(st)) {
    if (k === "_n" || k === "_m" || k === "words") continue;
    const [lab] = evidenceLabel(s);
    const wi = w[k];
    lines.push(
      `- ${s.label}: cu ${s.na} clipuri mediana ${fmt(s.ma)}, fără ${s.nb} clipuri ${fmt(s.mb)}${s.unk ? `, ${s.unk} necunoscute` : ""}, p ${pfmt(s.p)}, corectat pentru ${st._m} comparații ${pfmt(s.q)}, ${timeText(s.time)} → ${lab}${wi?.active ? " (în scor: " + wi.status + ")" : ""}`,
    );
    rows.push({ k, label: s.label, has: val[k], s, lab, active: !!wi?.active, status: wi?.status });
    if (wi?.active && val[k] != null) {
      of++;
      if (val[k] === wi.dir > 0) hit++;
    }
  }
  const ws = st.words;
  lines.push(
    `- Cuvinte față de ținerea la 10 s: rho ${n2(ws.rho)} (${ws.n} clipuri) → ${wordsLabel(ws)[0]}`,
  );
  const wv = fnum(sheet?.words) ?? fnum(total);
  if (w.words?.active && wv != null) {
    of++;
    if (wv <= 250) hit++;
  }
  return { lines, rows, hit, of, n: st._n, m: st._m, words: ws };
}
function evidHtml(ev, total) {
  return `<p class="small">${esc(ev.n)} ${de(ev.n)}clipuri ale tale cu cifre la cel puțin 7 zile. Sunt ${esc(ev.m)} comparații. Când compari atâtea lucruri deodată, unul poate părea important doar din întâmplare, așa că în paranteză e cifra care ține cont de asta; doar ea poate pune ceva nou în scor. În numărătoare intră doar ce e marcat „în scor”.</p><div class="scroll"><table class="stack"><thead><tr><th>La ce se uită</th><th>Clipul tău</th><th>Vizualizări la mijloc, cu / fără</th><th>Clipuri cu / fără</th><th>Cât de des ar ieși din întâmplare</th><th>Dovada</th></tr></thead><tbody>${ev.rows
    .map((r) => {
      const [l, c] = evidenceLabel(r.s);
      return `<tr><td>${esc(r.label)}${r.active ? ` <span class="tag ok">în scor</span>` : ""}</td><td>${r.has == null ? "necunoscut" : r.has ? "da" : "nu"}</td><td class="n">${fmt(r.s.ma)} / ${fmt(r.s.mb)}</td><td class="n">${r.s.na} / ${r.s.nb}${r.s.unk ? ` (${r.s.unk} necunoscute)` : ""}</td><td class="n">${r.s.p == null ? "—" : pfmt(r.s.p) + " (" + pfmt(r.s.q) + ")"}</td><td><span class="${c}">${esc(l)}</span></td></tr>`;
    })
    .join("")}
 <tr><td>Text scurt (≤250 de cuvinte)${curW()?.items?.words?.active ? ' <span class="tag ok">în scor</span>' : ""}</td><td>${esc(total)} cuvinte</td><td colspan="2">cât se leagă de câți rămân la 10 secunde: ${n2(ev.words.rho)} din 1 (${esc(ev.words.n)} clipuri)</td><td></td><td><span class="${wordsLabel(ev.words)[1]}">${esc(wordsLabel(ev.words)[0])}</span></td></tr></tbody></table></div>`;
}
const scLine = (k) => {
  const sc = S.meta.selfCheck;
  const r = isObj(sc) && isObj(sc[k]) ? sc[k] : null;
  return r && r.rho != null
    ? `<div class="small"><b>Până acum, pe clipurile noi:</b> a ghicit ${n2(r.rho)} din 1, pe ${cl(r.n)}, față de ${k === "panel" ? "câți au rămas de-adevărat la 2 secunde" : "vizualizările adevărate"} (0 = ca la întâmplare; e un semn, nu o dovadă).</div>`
    : `<div class="small cx">Cât de bine ghicește nu se știe încă: trebuie cel puțin 6 clipuri analizate aici, cu cifrele lor.</div>`;
};
function metersHtml(A, doc) {
  const r = A.rulesPass / A.rulesTotal;
  const cal = latestCal();
  const trusted = curW()?.panelTrusted;
  return `<div class="meters"><div class="meter"><div class="lab">Reguli trecute de textul tău</div><div class="big">${esc(A.rulesPass)} din ${esc(A.rulesTotal)}</div><div class="bar"><i style="width:${Math.round(r * 100)}%"></i></div><div class="small">Reguli pentru orice clip scurt. Nu spun câte vizualizări iei.${
    A.version === "general-1" && A.state?.judge?.s !== "ok"
      ? (() => {
          const jg = (Array.isArray(A.rules) ? A.rules : []).filter(
            (x) => isObj(x) && x.judge,
          ).length;
          return jg
            ? ` Atenție: au venit doar ${jg} din ${fnum(A.asked) || 8} reguli citite de Claude; scorul e parțial.`
            : " Atenție: regulile citite de Claude n-au venit, deci aici sunt doar cele numărate din text.";
        })()
      : ""
  }</div>${scLine("rules")}</div>
 ${isObj(A.psych) && Array.isArray(A.psych.items) ? `<div class="meter"><div class="lab">Psihologie (atlasul Nous)</div><div class="big">${A.psych.items.filter((x) => isObj(x) && x.v === "da").length}</div><div class="small">legi lucrează; alte ${A.psych.items.filter((x) => isObj(x) && x.v === "nu").length} s-ar potrivi, dar lipsesc. Din ${esc(A.psych.items.length)} trecute prin clip.</div></div>` : ""}
 <div class="meter cx"><div class="lab">Semne din cifrele tale</div>${
   fnum(A.evid?.n)
     ? `<div class="big">${esc(A.evid.hit)} din ${esc(A.evid.of)}</div><div class="bar"><i style="width:${A.evid.of ? Math.round((A.evid.hit / A.evid.of) * 100) : 0}%"></i></div><div class="small">Lucruri care par să conteze în ${esc(A.evid.n)} ${de(A.evid.n)}clipuri ale tale cu cifre. Sunt semne, niciunul nu e dovedit.${doc && sameKindRows(doc.kind) < 5 ? " Puține clipuri cu cifre de același fel cu acesta, deci aici sunt doar orientative." : ""}</div>${scLine("evid")}`
     : `<div class="big">—</div><div class="small">Nu ai încă aici clipuri cu cifre la cel puțin 7 zile. După ce le adaugi, pagina compară ce au în comun cele care au mers.</div>`
 }</div>
 <div class="meter cx"><div class="lab">Spectatori simulați <span class="tag sim">nu sunt oameni reali</span></div><div class="big">${A.panel ? pct(A.panel.r2) + " · " + pct(A.panel.r10) + " · " + pct(A.panel.r30) : "—"}</div><div class="small">Câți mai rămân după 2, 10 și 30 de secunde, din ${esc(A.panel?.n || 0)} ${de(fnum(A.panel?.n) || 0)}personaje inventate. ${A.panel && A.panel.pers !== PERS_VERSION ? "Au răspuns personajele de dinainte, deci nu te baza pe ele." : cal ? `La proba pe ${esc(cal.res?.r2?.n || 0)} clipuri vechi au ghicit ${n2(cal.res?.r2?.rho)} din 1. ${trusted ? "" : "Nu te baza pe ele: nu intră în nicio hotărâre."}` : "N-au fost încă încercate pe clipurile tale: nu te baza pe ele."}</div>${scLine("panel")}</div></div>`;
}
