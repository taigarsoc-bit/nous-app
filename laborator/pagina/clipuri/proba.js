/* ---------- proba fișierului: cum se vede și se aude pe telefon ---------- */
/* Greșeli pe care omul nu le vede pe calculator și pe care nicio citire a textului nu le prinde: întuneric, clipiri, negru la
   început, liniște la capăt, sunet prea încet, lovituri care dispar în difuzorul mic. Totul se măsoară aici, în browser; nimic
   nu pleacă nicăieri. Scapă de greșeli; nu spune câți îl vor vedea: și clipuri uriașe pică la unele dintre ele. */
const PB = {
  intuneric: 22 /* lumina medie, din 255 */,
  negru: 8,
  salt: 26 /* o clipire: lumina sare cu o zecime și se întoarce */,
  clipiri: 3 /* cel mult atâtea pe secundă (W3C) */,
  mut: -50 /* dB: sub atât nu se aude nimic pe telefon */,
  incet: -27 /* dB: tăria vorbelor, socotită doar cât se aude ceva */,
  inceput: 0.6,
  capat: 0.8,
  gol: 1.5,
  lat: 720,
  lung: 330 /* peste atât nu mai e clip scurt */,
  mare: 260e6,
};
const pbSec = (t) => `${String(Math.round(t * 10) / 10).replace(".", ",")} s`;
const pbMijloc = (L) => (L.length ? [...L].sort((a, b) => a - b)[L.length >> 1] : 0);

/* lumina = [{ t, l }], de la 0 la 255, măcar 8 pe secundă ca să se vadă clipirile */
function pbLumina(L, dur) {
  if (L.length < 4) return [];
  const out = [],
    medie = L.reduce((s, x) => s + x.l, 0) / L.length,
    negre = [];
  for (const { t, l } of L) {
    const z = negre.at(-1);
    if (l >= PB.negru) {
      if (z) z.gata = true;
    } else if (z && !z.gata) z.b = t;
    else negre.push({ a: t, b: t });
  }
  const pas = (L.at(-1).t - L[0].t) / (L.length - 1);
  /* un clip negru de la un capăt la altul e un ecran cu text sau un fișier stricat: se spune o singură dată */
  if (medie < PB.negru)
    return [
      {
        fel: "negru",
        t: 0,
        ce: "Imaginea e neagră aproape tot clipul.",
        fa: "Verifică fișierul: poate s-a exportat doar sunetul.",
      },
    ];
  for (const { a, b } of negre) {
    const cat = b - a + pas;
    if (cat < 0.12) continue;
    if (a < 0.2)
      out.push({
        fel: "negru",
        t: 0,
        ce: `Clipul începe cu ${pbSec(cat)} de negru.`,
        fa: "Taie-le: primul cadru trebuie să arate deja ceva.",
      });
    else if (dur - b < 0.4)
      out.push({
        fel: "negru",
        t: a,
        ce: `Clipul se termină cu ${pbSec(cat)} de negru.`,
        fa: "Taie-le: acolo omul derulează, în loc să-l vadă încă o dată.",
      });
    else if (cat > 0.5)
      out.push({
        fel: "negru",
        t: a,
        ce: `Ecran negru la ${pbSec(a)}, cât ${pbSec(cat)}.`,
        fa: "Dacă nu e voit, lipește cele două cadre.",
      });
  }
  if (medie < PB.intuneric)
    out.push({
      fel: "intuneric",
      t: 0,
      ce: "E prea întunecat: pe telefon, ziua, nu se vede aproape nimic.",
      fa: "Ridică lumina la tot clipul, nu doar contrastul.",
    });
  /* clipiri: lumina urcă și coboară la loc, cu cel puțin o zecime din scară; se numără perechile dintr-o secundă */
  const salturi = [];
  let jos = L[0].l,
    sus = L[0].l,
    urca = 0;
  for (const { t, l } of L) {
    if (urca >= 0 && l > sus) sus = l;
    if (urca <= 0 && l < jos) jos = l;
    if (urca !== 1 && l - jos >= PB.salt) {
      salturi.push(t);
      urca = 1;
      sus = l;
    } else if (urca !== -1 && sus - l >= PB.salt) {
      salturi.push(t);
      urca = -1;
      jos = l;
    }
  }
  const dese = salturi.find(
    (t, i) =>
      salturi[i + 2 * PB.clipiri + 1] !== undefined && salturi[i + 2 * PB.clipiri + 1] - t <= 1,
  );
  if (dese !== undefined)
    out.push({
      fel: "clipiri",
      t: dese,
      ce: `La ${pbSec(dese)} ecranul clipește mai des de trei ori pe secundă.`,
      fa: "Rărește clipirile: obosesc ochii, iar unor oameni le pot face rău.",
    });
  return out;
}

/* sunet = { pas, tot, sus, taiat }: tăria în dB pe bucăți de câte `pas` secunde, întreagă și fără sunetele groase, pe care
   difuzorul telefonului nu le poate da; `taiat` = ce parte din sunet e lipită de limită */
function pbSunet(s, dur) {
  if (!s) return [];
  const { pas, tot, sus } = s,
    out = [],
    seAude = tot.map((x) => x > PB.mut);
  const prima = seAude.indexOf(true),
    ultima = seAude.lastIndexOf(true);
  if (prima < 0)
    return [
      {
        fel: "mut",
        t: 0,
        ce: "Clipul nu are sunet.",
        fa: "Dacă nu e voit, pune măcar vocea sau zgomotul locului.",
      },
    ];
  const tare = tot.filter((x) => x > PB.mut),
    varf = [...tare].sort((a, b) => a - b)[Math.floor(tare.length * 0.95)],
    /* tăria se socotește doar pe bucățile în care chiar se vorbește: pauzele n-au de ce s-o scadă */
    pline = tare.filter((x) => x > varf - 20),
    tarie = 10 * Math.log10(pline.reduce((a, x) => a + 10 ** (x / 10), 0) / pline.length);
  const start = prima * pas,
    stop = (ultima + 1) * pas,
    lung = Math.max(dur || 0, tot.length * pas);
  if (start > PB.inceput)
    out.push({
      fel: "tarziu",
      t: 0,
      ce: `Nu se aude nimic până la ${pbSec(start)}.`,
      fa: "Pornește sunetul odată cu primul cadru; liniștea de la început pare o greșeală.",
    });
  if (lung - stop > PB.capat)
    out.push({
      fel: "capat",
      t: stop,
      ce: `Ultimele ${pbSec(lung - stop)} sunt mute.`,
      fa: "Taie după ultima vorbă sau lasă zgomotul scenei până la capăt.",
    });
  else {
    /* se stinge încet: ultima secundă și jumătate coboară mereu, cu cel puțin 15 dB */
    const coada = tot.slice(Math.max(0, tot.length - Math.round(1.5 / pas))),
      trei = [0, 1, 2].map((i) =>
        pbMijloc(coada.slice((i * coada.length) / 3, ((i + 1) * coada.length) / 3)),
      );
    if (lung > 6 && trei[0] - trei[1] > 5 && trei[1] - trei[2] > 5 && trei[0] - trei[2] > 15)
      out.push({
        fel: "stins",
        t: lung - 1.5,
        ce: "Sunetul se stinge încet la sfârșit.",
        fa: "Taie-l dintr-odată: stingerea îi spune omului că s-a terminat și derulează.",
      });
  }
  let gol = null;
  for (let i = prima; i <= ultima; i++) {
    if (seAude[i]) gol = null;
    else if (((gol ??= { a: i }), (i - gol.a + 1) * pas >= PB.gol && !gol.spus)) {
      gol.spus = true;
      let j = i;
      while (!seAude[j]) j++;
      out.push({
        fel: "gol",
        t: gol.a * pas,
        ce: `La ${pbSec(gol.a * pas)} e liniște deplină, cât ${pbSec((j - gol.a) * pas)}.`,
        fa: "Lasă dedesubt zgomotul locului; altfel pare că s-a stricat sunetul.",
      });
    }
  }
  if (tarie < PB.incet)
    out.push({
      fel: "incet",
      t: 0,
      ce: "Se aude încet: lângă alte clipuri, omul va crede că nu are sunet.",
      fa: `Ridică volumul cu vreo ${Math.min(20, Math.round(-16 - tarie))} dB, fără să se strice.`,
    });
  if (s.taiat > 0.002)
    out.push({
      fel: "taiat",
      t: 0,
      ce: "Sunetul e prea tare și se strică pe alocuri.",
      fa: "Coboară volumul cu 2–3 dB înainte de export.",
    });
  /* lovituri care se simt doar în căști: tăria sare față de vecini, dar în difuzorul telefonului nu se schimbă nimic; multe la
     rând sunt ritmul muzicii, nu un efect pus anume */
  const mijloc = pbMijloc(tare),
    jur = (L, i) => {
      const de = Math.max(0, i - Math.round(1 / pas)),
        aproape = Math.round(0.25 / pas);
      return pbMijloc(
        L.slice(de, i + Math.round(1 / pas)).filter((_, k) => Math.abs(de + k - i) > aproape),
      );
    },
    pierdute = [];
  tot.forEach((x, i) => {
    if (x < mijloc + 6 || x < varf - 8 || x - jur(tot, i) < 6 || sus[i] - jur(sus, i) > 2) return;
    const t = i * pas;
    if (!pierdute.length || t - pierdute.at(-1) > 0.5) pierdute.push(t);
  });
  if (pierdute.length > 6) pierdute.length = 0;
  if (pierdute.length)
    out.push({
      fel: "telefon",
      t: pierdute[0],
      ce: `${pierdute.length === 1 ? "Lovitura" : "Loviturile"} de la ${pierdute.slice(0, 3).map(pbSec).join(", ")} nu se ${pierdute.length === 1 ? "aude" : "aud"} pe telefon: ${pierdute.length === 1 ? "e" : "sunt"} doar din sunete groase.`,
      fa: "Pune peste ele un sunet mai ascuțit: un pocnet, un clic, un foșnet.",
    });
  return out;
}

function pbForma({ w, h, dur, margini = 0 }) {
  const out = [];
  if (!w || !h) return out;
  if (h > w && w < PB.lat)
    out.push({
      fel: "mic",
      t: 0,
      ce: `Imaginea e mică: ${w} × ${h}.`,
      fa: "Exportă la 1080 × 1920; altfel rețeaua o mai strică o dată.",
    });
  if (w >= h && dur <= PB.lung)
    out.push({
      fel: "culcat",
      t: 0,
      ce: `Clipul e ${w === h ? "pătrat" : "culcat"}: ${w} × ${h}.`,
      fa: "Pe TikTok, Reels și Shorts ocupă o fâșie; reîncadrează-l în picioare, pe cine vorbește.",
    });
  else if (margini > 0.12)
    out.push({
      fel: "margini",
      t: 0,
      ce: `Benzile negre ocupă ${Math.round(margini * 100)}% din ecran.`,
      fa: "Mărește imaginea până umple ecranul sau pune ceva folositor în locul lor.",
    });
  return out;
}
/* ce e de reparat, în ordinea în care se vede */
const pbGaseste = (m) =>
  [...pbForma(m), ...pbLumina(m.lumina || [], m.dur), ...pbSunet(m.sunet, m.dur)].sort(
    (a, b) => a.t - b.t,
  );

/* ----- măsurarea, în browser ----- */
/* Clipul rulează mut, de patru ori mai repede: cadrele vin destul de des ca să se vadă clipirile, iar un minut trece în
   cincisprezece secunde. Unde browserul nu spune când se schimbă cadrul, rămâne doar sunetul. */
async function pbImagini(file, signal) {
  const url = URL.createObjectURL(file),
    v = document.createElement("video");
  Object.assign(v, { muted: true, playsInline: true, preload: "auto" });
  try {
    await new Promise((gata, nu) => {
      const to = setTimeout(() => nu(new Error("clipul nu s-a deschis")), 20000);
      v.onloadeddata = () => (clearTimeout(to), gata());
      v.onerror = () => (clearTimeout(to), nu(new Error("clipul nu se poate citi")));
      v.src = url;
    });
    const { videoWidth: w, videoHeight: h, duration: dur } = v;
    if (!v.requestVideoFrameCallback || !Number.isFinite(dur) || dur > PB.lung)
      return { w, h, dur };
    const cv = document.createElement("canvas"),
      W = (cv.width = 32),
      R = (cv.height = Math.max(8, Math.round((32 * h) / w))),
      cx = cv.getContext("2d", { willReadFrequently: true }),
      lumina = [],
      /* cât de luminos a fost fiecare rând măcar o dată: benzile rămân negre tot clipul */
      randuri = new Float32Array(R);
    const citeste = () => {
      cx.drawImage(v, 0, 0, W, R);
      const { data } = cx.getImageData(0, 0, W, R);
      let suma = 0;
      for (let y = 0; y < R; y++) {
        let rand = 0;
        for (let i = y * W * 4, z = i + W * 4; i < z; i += 4)
          rand += 0.2126 * data[i] + 0.7152 * data[i + 1] + 0.0722 * data[i + 2];
        suma += rand;
        randuri[y] = Math.max(randuri[y], rand / W);
      }
      return suma / (W * R);
    };
    await new Promise((gata) => {
      const to = setTimeout(gata, (dur * 1000) / 2 + 8000),
        capat = () => (clearTimeout(to), gata());
      const cadru = (_, { mediaTime }) => {
        lumina.push({ t: mediaTime, l: citeste() });
        if (signal?.aborted || v.ended) return capat();
        v.requestVideoFrameCallback(cadru);
      };
      v.requestVideoFrameCallback(cadru);
      v.onended = capat;
      v.playbackRate = 4;
      v.play().catch(capat);
    });
    v.pause();
    /* un cadru poate veni de două ori */
    const L = lumina.filter((x, i) => !i || x.t > lumina[i - 1].t);
    let sus = 0,
      jos = 0;
    while (sus < R && randuri[sus] < 12) sus++;
    while (jos < R - sus && randuri[R - 1 - jos] < 12) jos++;
    return { w, h, dur, lumina: L, margini: sus < R ? (sus + jos) / R : 0 };
  } finally {
    v.removeAttribute("src");
    URL.revokeObjectURL(url);
  }
}
async function pbAude(file) {
  const Fara = window.OfflineAudioContext || window.webkitOfflineAudioContext;
  if (!Fara || file.size > PB.mare) return null;
  const HZ = 22050,
    au = await new Fara(1, 1, HZ).decodeAudioData(await file.arrayBuffer()).catch(() => null);
  /* un fișier fără pistă de sunet nu se poate decoda; asta nu înseamnă că e mut, deci nu se spune nimic */
  if (!au?.length || au.duration > PB.lung) return null;
  const reda = async (taie) => {
    const c = new Fara(1, au.length, HZ),
      s = c.createBufferSource();
    s.buffer = au;
    let din = s;
    /* difuzorul unui telefon nu dă aproape nimic sub 500 Hz: două filtre la rând, ca panta lui */
    for (let i = 0; i < (taie ? 2 : 0); i++) {
      const f = c.createBiquadFilter();
      f.type = "highpass";
      f.frequency.value = 500;
      din.connect(f);
      din = f;
    }
    din.connect(c.destination);
    s.start();
    return (await c.startRendering()).getChannelData(0);
  };
  const pas = 0.05,
    N = Math.round(HZ * pas),
    tarii = (x) => {
      const out = [];
      for (let i = 0; i + N <= x.length; i += N) {
        let s = 0;
        for (let j = i; j < i + N; j++) s += x[j] * x[j];
        out.push(10 * Math.log10(s / N + 1e-12));
      }
      return out;
    },
    [intreg, telefon] = await Promise.all([reda(false), reda(true)]);
  let lipite = 0;
  for (const x of intreg) if (Math.abs(x) >= 0.995) lipite++;
  return { pas, tot: tarii(intreg), sus: tarii(telefon), taiat: lipite / intreg.length };
}
/* null dacă fișierul nu se poate măsura; altfel ce e de reparat și cât s-a putut verifica */
async function pbMasoara(file, signal) {
  const [im, sunet] = await Promise.all([
    pbImagini(file, signal).catch(() => null),
    pbAude(file).catch(() => null),
  ]);
  if (signal?.aborted || (!im && !sunet)) return null;
  const m = { ...im, sunet };
  return {
    repara: pbGaseste(m).slice(0, 8),
    vazut: Boolean(im?.lumina?.length),
    auzit: Boolean(sunet),
  };
}

/* ce se păstrează pe fișă și ce se citește de pe ea */
function pbCitit(v) {
  if (!v || typeof v !== "object" || !Array.isArray(v.repara)) return null;
  const repara = v.repara
    .filter((x) => x && typeof x.ce === "string" && typeof x.fa === "string")
    .slice(0, 8)
    .map(({ ce, fa, t }) => ({ ce: ce.slice(0, 200), fa: fa.slice(0, 200), t: Number(t) || 0 }));
  return { repara, vazut: v.vazut === true, auzit: v.auzit === true };
}
/* s-a putut măsura și nu e nimic de reparat */
const pbCurat = (v) => {
  const p = pbCitit(v);
  return Boolean(p?.vazut && p.auzit && !p.repara.length);
};
function pbHtml(v) {
  const p = pbCitit(v);
  if (!p || (!p.vazut && !p.auzit && !p.repara.length)) return "";
  const ce = [p.vazut && "imaginea", p.auzit && "sunetul"].filter(Boolean).join(" și ");
  return `<div class="pb"><p class="small">Am măsurat ${ce || "forma"} din fișierul tău, aici, în browser. Asta scapă de greșeli; nu spune câți îl vor vedea.</p>${
    p.repara.length
      ? `<ul class="cx">${p.repara.map((x) => `<li><b>${esc(x.ce)}</b> ${esc(x.fa)}</li>`).join("")}</ul>`
      : "<p>Fișierul e curat: nimic de reparat la lumină, la negru, la clipiri sau la sunet.</p>"
  }</div>`;
}
