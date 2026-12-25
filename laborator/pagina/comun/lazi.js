/* ---------- la zi: ce cer și ce fac acum legea, rețelele, reclamele, căutarea și uneltele ---------- */
/* Vin din src/lib/nous/data/lazi.json, cu ziua în care a fost citită pagina fiecăreia. Legile minții nu se schimbă de la o
   lună la alta; astea da, de aceea stau separat și își spun vârsta. */
let LAZI = [];
const laziById = new Map();
const LAZI_TEME = {
  tiktok: "TikTok",
  instagram: "Instagram",
  youtube: "YouTube",
  facebook: "Facebook",
  linkedin: "LinkedIn",
  threads: "Threads",
  x: "X",
  pinterest: "Pinterest",
  reddit: "Reddit",
  whatsapp: "WhatsApp",
  telegram: "Telegram",
  snapchat: "Snapchat",
  podcast: "Podcasturi",
  "google-firma": "Firma pe Google și pe hartă",
  "meta-ads": "Reclame pe Facebook și Instagram",
  "google-ads": "Reclame pe Google",
  "tiktok-ads": "Reclame pe TikTok",
  "youtube-ads": "Reclame pe YouTube",
  "chatgpt-ads": "Reclame în ChatGPT",
  "linkedin-ads": "Reclame pe LinkedIn",
  "pinterest-ads": "Reclame pe Pinterest",
  cautare: "Căutarea pe Google",
  "ai-raspunsuri": "Răspunsurile date de AI",
  magazin: "Magazinul online",
  "livrare-plata": "Livrare și plată",
  "e-mail": "E-mail",
  sms: "SMS",
  lege: "Legea",
  "productie-ai": "Unelte AI pentru clipuri, poze și voce",
  masurare: "Citirea cifrelor",
  general: "Orice",
};
/* cuvintele cu care omul numește o rețea sau un loc: „cum postez pe Pinterest?” nu primește sfaturi de TikTok */
const LAZI_NUME = [
  ["tiktok", /\btik ?tok/],
  ["instagram", /\b(?:insta|instagram|reels?|reeluri|ig)\b/],
  ["youtube", /\b(?:youtube|yt|shorts?)\b/],
  ["facebook", /\b(?:facebook|fb|feisbuc)\b/],
  ["linkedin", /\blinked ?in\b/],
  ["threads", /\bthreads\b/],
  ["x", /\b(?:twitter|pe x)\b/],
  ["pinterest", /\b(?:pinterest|pin|pinuri)\b/],
  ["reddit", /\breddit\b/],
  ["whatsapp", /\b(?:whats ?app|whatsup|wapp|vatsap)\b/],
  ["telegram", /\btelegram\b/],
  ["snapchat", /\bsnap(?:chat)?\b/],
  ["podcast", /\bpodcast/],
  [
    "google-firma",
    /\b(?:google (?:maps|business|harti)|pe harta|profilul (?:firmei|google)|recenzi\w* google)\b/,
  ],
  ["chatgpt-ads", /\breclam\w* (?:in|pe) chat ?gpt\b/],
  [
    "ai-raspunsuri",
    /\b(?:chat ?gpt|gemini|perplexity|claude|copilot|ai overview\w*|ai mode|raspunsuri\w* (?:de la |date de )?(?:ai|google))\b/,
  ],
  ["cautare", /\b(?:seo|cautar\w*|pe google|in google|din google|search console)\b/],
  ["e-mail", /\b(?:e ?mail\w*|mail\w*|newsletter\w*)\b/],
  ["sms", /\bsms\b/],
];
/* unde se plătește ca să apari: „reclamă pe TikTok” cere și regulile reclamelor de acolo */
const LAZI_PLATIT = /\b(?:reclam\w*|ads?|promov\w*|sponsoriz\w*|buget\w*|campani\w*|boost\w*)\b/;
const LAZI_CU_PLATA = {
  facebook: "meta-ads",
  instagram: "meta-ads",
  cautare: "google-ads",
  tiktok: "tiktok-ads",
  youtube: "youtube-ads",
  linkedin: "linkedin-ads",
  pinterest: "pinterest-ads",
  "ai-raspunsuri": "chatgpt-ads",
};
const LAZI_SIGUR = {
  lege: "e în lege",
  regula: "o scrie chiar platforma",
  masurat: "măsurat",
  semn: "un semn, nu o regulă",
  cazut: "se mai spune, dar nu e așa",
};
const lzTeme = (ask) => {
  const t = simplu(ask),
    paid = LAZI_PLATIT.test(t),
    named = LAZI_NUME.filter(([, re]) => re.test(t)).map(([tema]) => tema);
  return [
    ...new Set(named.flatMap((x) => (paid && LAZI_CU_PLATA[x] ? [LAZI_CU_PLATA[x], x] : [x]))),
  ];
};
/* Ce lucru răspunde la o întrebare se învață ca la legi (@src/lib/nous/intrebari.ts): din întrebările și din cuvintele scrise la
   fiecare. După cuvinte singure, aproape orice întrebare de psihologie primea și o regulă de rețele. Se învață o dată, la
   prima întrebare. */
let LZ_STIE = null;
function lzElev(list = LAZI) {
  if (LZ_STIE?.list !== list)
    LZ_STIE = {
      list,
      by: new Map(list.map((x) => [x.id, x])),
      elev: qPupil(
        Object.fromEntries(
          list.map((x) => [x.id, [...x.intrebari, x.titlu, x.cuvinte.join(" ")].join("\n")]),
        ),
        askedInLife,
      ),
    };
  return LZ_STIE;
}
const lzFit = (x) => x.close + 0.8 * x.nearest();
/* cele mai apropiate, cu cât se potrivesc; când omul numește o rețea, ale ei trec în față */
function lzRank(ask, k = 14, list = LAZI) {
  if (!list.length) return [];
  const teme = lzTeme(ask),
    { by, elev } = lzElev(list);
  return elev
    .of()(qFixed(qRead(ask)))
    .filter(({ law }) => by.has(law))
    .slice(0, 60)
    .map((m) => {
      const x = by.get(m.law),
        own = x.tema.some((t) => teme.includes(t));
      return { x, own, fit: lzFit(m) * (teme.length ? (own ? 1.5 : 0.6) : 1) };
    })
    .sort((a, b) => b.fit - a.fit)
    .slice(0, k);
}
/* Cele care răspund sigur la o întrebare. O întrebare de psihologie seamănă mai mult cu legea ei decât cu vreun lucru la zi,
   deci nu primește reguli de rețele. La fel cine povestește de acasă: „ce gătesc azi?” nu cere bugetul zilnic de la Google.
   Când omul numește o rețea, vin și lucrurile ei cele mai importante (în fișier stau primele), chiar dacă n-a folosit
   cuvintele lor. */
function hLaZi(ask, k = 6, list = LAZI) {
  const teme = lzTeme(ask),
    said = qFixed(qRead(ask)),
    law = teme.length ? null : qRank(said).find((x) => x.law && x.law !== Q_HOME),
    /* pragurile vin din întrebările lucrurilor la zi, lăsate pe rând deoparte, și din mesaje de zi cu zi nemaiauzite */
    need = teme.length ? 0.25 : Math.max(0.35, law ? 0.9 * lzFit(law) : 0),
    ranked = lzRank(ask, k, list),
    seen = teme.length || !ranked.length ? [] : lzElev(list).elev.of()(said),
    acasa =
      seen.find((x) => x.law && x.law !== Q_HOME)?.close <=
      seen.find((x) => x.law === Q_HOME)?.close,
    near = (acasa ? [] : ranked).filter((o) => o.fit >= need).map((o) => o.x),
    own = teme.length ? list.filter((x) => x.tema.some((t) => teme.includes(t))) : [];
  return [...new Set([...near, ...own.slice(0, near.length > 2 ? 0 : 4)])].slice(0, k);
}
const lzZi = (iso) => {
  const [y, m, d] = String(iso || "")
    .split("-")
    .map(Number);
  return y && m && d ? `${d} ${LAZI_LUNI[m - 1]} ${y}` : "";
};
const LAZI_LUNI =
  "ianuarie februarie martie aprilie mai iunie iulie august septembrie octombrie noiembrie decembrie".split(
    " ",
  );
/* după trei luni, o pagină de reguli se poate să se fi schimbat */
const lzVechi = (x, now = new Date()) => (now - new Date(`${x.citit}T12:00:00`)) / 864e5 > 92;
/* un rând pentru cine scrie: ce e adevărat, ce faci, cât de sigur e și de când */
const lzLine = (x) =>
  `- [zi:${x.id}] ${x.titlu}. ${x.ce} Ce faci: ${x.fa} (${[LAZI_SIGUR[x.sigur], x.tara, x.din && `din ${lzZi(x.din)}`, `citit la ${lzZi(x.citit)}`].filter(Boolean).join("; ")}${lzVechi(x) ? "; e citit de mult, poate s-a schimbat" : ""})`;
/* în locurile care știu să arate o regulă din filtre, un lucru la zi arată la fel: ce, ce faci, de unde */
function lzRule(id) {
  const x = laziById.get(id);
  return x
    ? {
        zi: true,
        name: x.titlu,
        why: x.ce,
        fix: x.fa,
        ev: x.sigur,
        spune: `${LAZI_SIGUR[x.sigur]}, citit la ${lzZi(x.citit)}`,
        src: `${x.sursa}${x.din ? `, valabil din ${lzZi(x.din)}` : ""}; citit la ${lzZi(x.citit)}`,
        link: x.url || "",
      }
    : null;
}
/* ce e bine să știe cine scrie un fel de material pentru o rețea; scurt, doar cele care schimbă textul */
const laziFor = (unde, teme, cand, k = 8) =>
  LAZI.filter(
    (x) =>
      x.sigur !== "semn" &&
      x.unde.some((u) => unde.includes(u)) &&
      cand.includes(x.cand) &&
      x.tema.some((t) => t === "general" || teme.includes(t)),
  ).slice(0, k);
function laziPrompt(unde, teme, cand = ["cand-alegi", "cand-scrii"], k = 8) {
  const L = laziFor(unde, teme, cand, k);
  return L.length
    ? `LA ZI (ce cer acum legea și locul unde apare; ții cont de ele în tăcere, fără să le scrii în text):\n${L.map((x) => `- ${x.titlu}. ${x.fa}`).join("\n")}\n`
    : "";
}
function laziPune(a) {
  LAZI = (Array.isArray(a) ? a : []).filter(
    (x) =>
      isObj(x) && typeof x.id === "string" && Array.isArray(x.tema) && typeof x.titlu === "string",
  );
  laziById.clear();
  for (const x of LAZI) laziById.set(x.id, x);
}
