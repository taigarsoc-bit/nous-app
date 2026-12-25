/* ---------- „Îmi rămâne ceva din oferta asta?” ---------- */
/* Nous judecă în altă parte cum sună o ofertă; aici se vede dacă îi lasă omului ceva. Două părți:
     oferta   din vorbele lui („vând cu 45, mă costă 14, vreau 20% reducere”) se citesc numerele, iar pagina socotește ce rămâne
              înainte și după, câte vânzări trebuie ca să strângă aceiași bani, de unde pierde, ce lasă rambursul, reclama și o mie
              de mesaje. AI-ul nu socotește nimic: e chemat doar când mesajul e încâlcit, și atunci scrie numai unde e fiecare
              număr. De aceea merge și fără AI.
     omul     „Lasă-l să socotească el”: două întrebări prin care clientul își află singur paguba, pusă apoi lângă preț. Vorbele le
              scrie AI-ul, dintr-o singură cerere; numerele le pune omul.
   Se păstrează numerele citite (d); tot ce se vede se face din ele de fiecare dată, și la fiecare cifră schimbată în căsuțe. */

/* Cifrele care vin din afară. SINGURUL loc de schimbat; id = rândul din lazi.json, când e și acolo. */
const SOC_ZI = {
  refuz: {
    id: "cate-colete-ramburs-se-intorc",
    x: 15,
    spune:
      "15 colete refuzate din 100: o firmă care oferă plata la livrare în 19 țări spune că în România se plătesc 85%. E cifra ei, neverificată din afară, mai ales la suplimente, cosmetice și produse de casă.",
    citit: "2026-12-25",
    url: "https://www.forbes.ro/de-ce-romania-devine-un-centru-de-fulfillment-pentru-europa-de-sud-est-518750",
  },
  retur: {
    id: "cate-comenzi-se-returneaza",
    x: 8,
    haine: 15,
    spune:
      "Între 8 și 15 comenzi online din 100 se întorc, cele mai multe la haine și încălțăminte, după o firmă de curierat. Am pornit de la 8, iar la haine de la 15. O parte pot fi aceleași colete refuzate.",
    citit: "2026-12-25",
    url: "https://startupcafe.ro/magazinele-online-din-romania-se-pregatesc-pentru-un-nou-val-de-retururi-pana-la-15-dintre-comenzi-se-pot-intoarce-inapoi-in-2026-102437",
  },
  curier: {
    x: 15,
    spune:
      "Am pornit de la 15 lei: atât i-a adus curierului, în medie, un colet în 2025. La cele din țară, media e de 12,70 lei, cu tot cu firmele mari. Pune prețul din contractul tău.",
    citit: "2026-12-25",
    url: "https://www.bugetul.ro/ei-sunt-regii-coletelor-din-romania-companiile-care-livreaza-cel-mai-mult-cine-incaseaza-cel-mai-bine/",
  },
  wa: {
    id: "cat-costa-o-oferta-pe-whatsapp",
    x: 0.0712,
    spune:
      "Un mesaj cu ofertă trimis prin WhatsApp Business Platform către un număr din România: 0,0712 euro, plus programul. Mesajele scrise de mână din aplicație nu se plătesc.",
    citit: "2026-12-25",
    url: "https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing",
  },
  sms: {
    x: 0.049,
    spune:
      "Un SMS la un furnizor românesc, SMSLink: 0,049 euro fără TVA, când cumperi cel mult 1.000. Un SMS cu diacritice sau lung se numără ca două ori mai multe.",
    citit: "2026-12-25",
    url: "https://www.smslink.ro/sms-marketing-tarife-de-utilizare.html",
  },
  tva: {
    cote: [21, 11],
    plafon: 395000,
    spune:
      "TVA: 21% la cele mai multe, 11% la alimente, restaurant, cazare, cărți și medicamente. Alcoolul, sucurile, dulciurile cu mult zahăr și suplimentele au 21%.",
    citit: "2026-12-25",
    url: "https://static.anaf.ro/static/10/Anaf/legislatie/L_141_2025.pdf",
  },
  scutire: {
    spune: "Sub 395.000 de lei încasați pe an, o firmă mică poate rămâne fără TVA.",
    citit: "2026-12-25",
    url: "https://static.anaf.ro/static/10/Anaf/legislatie/OG_22_2025.pdf",
  },
};
const SOC_LUNG = 1500;

/* ---------- cum se scriu și cum se citesc numerele ---------- */
/* „1.800”, „1 800”, „12,5”, „12.5”, „1.234,50”, „0,049”; null când nu e un număr */
function socNr(v) {
  if (typeof v === "number") return Number.isFinite(v) && v >= 0 ? v : null;
  const s = String(v ?? "")
    .replace(/(?:de\s+)?(?:lei|ron|euro|eur|€|%)\s*$/i, "")
    .replace(/[\s\u00a0\u202f]+/g, "");
  if (!/^\d[\d.,]*$/.test(s) || /[.,]$/.test(s)) return null;
  let t = s;
  if (/^[1-9]\d{0,2}(?:\.\d{3})+(?:,\d{1,4})?$/.test(s)) t = s.replace(/\./g, "").replace(",", ".");
  else if (/^[1-9]\d{0,2}(?:,\d{3})+(?:\.\d{1,4})?$/.test(s)) t = s.replace(/,/g, "");
  else t = s.replace(",", ".");
  return /^\d+(?:\.\d+)?$/.test(t) ? Number(t) : null;
}
const socRo = (x, z = 2) => hnRo(Math.round(x * 10 ** z) / 10 ** z, z);
/* banii: întregi sau cu doi bani la coadă („26,50”); de la o mie în sus, fără bani mărunți */
function socBani(x, mon = "lei") {
  const a = Math.abs(x),
    n = a >= 1000 ? Math.round(a) : Math.round(a * 100) / 100,
    whole = n % 1 === 0,
    s = whole
      ? hnRo(n)
      : n.toLocaleString("ro-RO", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  if (mon === "euro") return `${s} ${whole ? de(n) : ""}euro`;
  return n === 1 ? "1 leu" : `${s} ${whole ? de(n) : ""}lei`;
}
/* ce numără omul: „clienți”, „comenzi”, altfel „vânzări” */
const SOC_NUM = {
  vanzare: ["o vânzare", "vânzare", "vânzări"],
  client: ["un client", "client", "clienți"],
  om: ["un om", "om", "oameni"],
  comanda: ["o comandă", "comandă", "comenzi"],
  programare: ["o programare", "programare", "programări"],
  noapte: ["o noapte", "noapte", "nopți"],
};
const socNum = (d) => SOC_NUM[d.num] || SOC_NUM.vanzare;
const socCate = (n, d) => (n === 1 ? socNum(d)[0] : `${hnRo(n)} ${de(n)}${socNum(d)[2]}`);
const SOC_PE = { luna: "pe lună", saptamana: "pe săptămână", zi: "pe zi" };
/* chiria vine în fiecare lună, sala unui concert doar în seara lui */
const socFixPe = (d) => (d.fixCe === "Sala" ? "într-o seară" : SOC_PE.luna);
/* pe cât timp, numai dacă a spus: „vin 120 de oameni” nu înseamnă pe lună */
const socPe = (d) => (SOC_PE[d.pe] ? ` ${SOC_PE[d.pe]}` : "");

/* ---------- forma numerelor ---------- */
/* oferta: ce înseamnă x și n la fiecare fel */
const SOC_OF = {
  fara: "Fără ofertă, prețul întreg",
  procent: "Reducere în procente",
  lei: "Reducere în lei",
  pret: "Alt preț",
  plus: "Cumperi mai multe, primești una",
  set: "Mai multe la un preț",
  adoua: "A doua bucată redusă",
  livrare: "Livrare gratuită",
  prag: "Livrare gratuită peste o sumă",
  cadou: "Cadou",
  proba: "O probă mai ieftină",
};
const SOC_CERE = ["oferta", "ramburs", "reclama", "mesaje"];
/* un câmp, cel mult cât poate fi adevărat */
const SOC_CAMP = {
  pret: 1e7,
  cost: 1e7,
  livr: 1e5,
  com: 90,
  fix: 1e8,
  tinta: 1e8,
  acum: 1e7,
  refuz: 100,
  retur: 100,
  inapoi: 1e5,
  clic: 1e4,
  cate: 1e7,
  wa: 10,
  sms: 10,
  curs: 100,
  cos: 1e7,
  probaCost: 1e7,
};
function socDate(v) {
  if (!isObj(v)) return null;
  const nr = (x, max) => {
      const n = typeof x === "number" ? socNr(x) : null;
      return n != null && n <= max ? n : null;
    },
    d = {};
  for (const [k, max] of Object.entries(SOC_CAMP)) {
    const n = nr(v[k], max);
    if (n != null) d[k] = n;
  }
  for (const k of ["pret", "curs"]) if (!d[k]) delete d[k];
  const o = isObj(v.of) ? v.of : {},
    fel = Object.hasOwn(SOC_OF, o.fel || "") ? o.fel : "fara",
    proc = fel === "procent" || fel === "adoua",
    x = nr(o.x, proc ? 100 : 1e7),
    of = { fel };
  if (x != null) of.x = x;
  if (["lei", "plus", "set"].includes(fel)) {
    of.n = Math.max(fel === "set" ? 2 : 1, Math.min(50, Math.round(nr(o.n, 50) ?? 1)));
    if (fel === "plus") of.x = Math.max(1, Math.min(50, Math.round(x ?? 1)));
  }
  if (fel === "livrare" && nr(o.dela, 20) >= 2) of.dela = Math.round(nr(o.dela, 20));
  /* „30% reducere și livrare gratuită”: până acum curierul îl plătea clientul */
  if (o.grat === true && !["fara", "livrare", "prag"].includes(fel)) of.grat = true;
  if (o.direct === true && fel !== "fara") of.direct = true;
  d.of = of;
  d.tva = [0, ...SOC_ZI.tva.cote].includes(v.tva) ? v.tva : null;
  if ([5, 9, 19].includes(v.tvaVechi)) d.tvaVechi = v.tvaVechi;
  if (v.costTva === true) d.costTva = true;
  if (typeof v.client === "boolean") d.client = v.client;
  if (v.suta === true) d.suta = true;
  if (v.haine === true) d.haine = true;
  if (v.serv === true) d.serv = true;
  if (v.colet === true || d.livr != null) d.colet = true;
  d.mon = v.mon === "euro" ? "euro" : "lei";
  d.num = Object.hasOwn(SOC_NUM, v.num || "") ? v.num : "vanzare";
  d.pe = Object.hasOwn(SOC_PE, v.pe || "") ? v.pe : d.fix != null ? "luna" : "";
  d.cere = SOC_CERE.includes(v.cere) ? v.cere : "oferta";
  d.ce = hStr(v.ce, 60).trim();
  if (["Chiria", "Salariile", "Sala"].includes(v.fixCe)) d.fixCe = v.fixCe;
  if (v.schimbat === true) d.schimbat = true;
  return d;
}
/* ce lipsește ca oferta să se poată socoti; „fara” e mereu întreagă */
const socPlin = ({ fel, x }) =>
  fel === "fara" ||
  fel === "livrare" ||
  fel === "plus" ||
  (x != null && (x > 0 || fel === "pret" || fel === "proba"));

/* ---------- socoteala ---------- */
const socK = (d) => 1 + (d.tva || 0) / 100;
const socCost = (d) => (d.cost ?? 0) / (d.costTva ? socK(d) : 1);
/* plătește omul curierul? când nu spune, livrarea pusă printre cheltuieli e a lui */
const socCurier = (d) => (d.client === true ? 0 : (d.livr ?? (d.of?.grat ? SOC_ZI.curier.x : 0)));
/* Ce rămâne din banii luați pe `buc` bucăți, date o dată: fără TVA, fără marfă, fără comision, fără curier */
const socRam = (d, bani, buc = 1, { livr = socCurier(d), extra = 0, cost = socCost(d) } = {}) =>
  bani / socK(d) - buc * cost - (bani * (d.com || 0)) / 100 - livr - extra;
/* prețul la care nu mai rămâne nimic */
function socZero(d, more = 0) {
  const from1 = 1 / socK(d) - (d.com || 0) / 100;
  return from1 > 0 ? (socCost(d) + socCurier(d) + more) / from1 : Infinity;
}
/* câte trebuie după, ca să strângă cât înainte; 1e-9 = 100 × 60 : 45 nu devine 134 din rotunjire */
const socTrebuie = (base, m0, m1) => (m1 > 0 ? Math.ceil(((base * m0) / m1) * (1 - 1e-10)) : null);
/* Se știe destul? Chiria fără cheltuieli la bucată e de-ajuns: un frizer n-are ce pune la cost. */
const socStie = (d) => d.pret != null && (d.cost != null || d.fix != null);
/* oferta ca o singură vânzare: banii luați, bucățile date, ce mai plătește omul pe lângă */
function socDupa(d) {
  const p = d.pret,
    { fel, x = 0, n = 1 } = d.of,
    one = { bani: p, buc: 1 };
  return {
    fara: () => one,
    procent: () => ({ bani: p * (1 - x / 100), buc: 1 }),
    lei: () => ({ bani: n * p - x, buc: n }),
    pret: () => ({ bani: x, buc: 1 }),
    plus: () => ({ bani: n * p, buc: n + x }),
    set: () => ({ bani: x, buc: n }),
    adoua: () => ({ bani: p + p * (1 - x / 100), buc: 2 }),
    livrare: () => ({ ...one, livr: d.livr ?? SOC_ZI.curier.x }),
    prag: () => one,
    cadou: () => ({ ...one, extra: x }),
    proba: () => one,
  }[fel]();
}
const socM = (d, o) =>
  socRam(d, o.bani, o.buc, {
    ...(o.livr != null ? { livr: o.livr } : {}),
    ...(o.extra ? { extra: o.extra } : {}),
  });
/* cu oferta: curierul trece la om, iar vândut direct nu mai ia platforma comision */
const socCu = (d) => ({
  ...d,
  ...(d.of.grat ? { client: false } : {}),
  ...(d.of.direct ? { com: 0 } : {}),
});
/* la livrarea gratuită, până acum o plătea clientul */
const socInainte = (d) =>
  d.of.grat || ["livrare", "prag"].includes(d.of.fel) ? { ...d, client: true } : d;
/* Tot ce se poate socoti, într-un singur loc. m0 = ce rămâne la preț întreg, m1 = cu oferta. */
function socCalc(d) {
  if (!socStie(d) || !socPlin(d.of)) return null;
  const a = socInainte(d),
    o = socDupa(d),
    m0 = socRam(a, d.pret, 1),
    m1 = socM(socCu(d), o),
    zero = socZero(d.of.grat || d.of.direct ? socCu(d) : a);
  const base = d.acum || (d.fix && m0 > 0 ? Math.ceil(d.fix / m0 - 1e-9) : 100);
  /* banii de strâns: cât strânge acum sau, când știm doar chiria, chiria însăși (nu 19 clienți rotunjiți în sus) */
  const tot = d.acum || !d.fix || m0 <= 0 ? base * m0 : d.fix;
  return { m0, m1, o, a, zero, base, tot, need: socTrebuie(tot, 1, m1), pachet: o.buc > 1 };
}
/* „la fiecare 3 de acum, 4”: cel mai mic șir de până la zece care iese fără rest */
function socRaport(m0, m1) {
  for (let b = 1; b <= 10; b++) {
    const y = (b * m0) / m1;
    if (Math.abs(y - Math.round(y)) < 1e-9) return [b, Math.round(y)];
  }
  return null;
}
/* „mi se întorc 20%” le cuprinde pe toate: peste numărul lui nu se mai adaugă nimic de la noi */
const socRetur = (d) => (d.refuz != null ? 0 : SOC_ZI.retur[d.haine ? "haine" : "x"]);
function socRamburs(d, m) {
  const refuz = d.refuz ?? SOC_ZI.refuz.x,
    retur = Math.min(d.retur ?? socRetur(d), 100 - refuz),
    tur = d.livr ?? SOC_ZI.curier.x,
    inapoi = d.inapoi ?? tur,
    ok = 100 - refuz - retur,
    sum = ok * m - refuz * (tur + inapoi) - retur * tur,
    /* câte refuzate din 100 aduc totul la zero */
    max = m > 0 ? ((100 - retur) * m - retur * tur) / (m + tur + inapoi) : 0;
  return { refuz, retur, tur, inapoi, ok, sum, per: sum / 100, max };
}
/* un euro e socotit ca la campanie, rotunjit; omul îl poate schimba */
function socMesaje(d, m) {
  const cate = d.cate || 1000,
    curs = d.mon === "euro" ? 1 : d.curs || cBANI.euro;
  return ["wa", "sms"].map((k) => {
    const lei = cate * (d[k] ?? SOC_ZI[k].x) * curs;
    return { k, lei, need: m > 0 ? Math.ceil(lei / m - 1e-9) : null };
  });
}

/* ---------- numerele din vorbele omului ---------- */
const SOC_MIC = "(?:\\d{1,2}|un|o|unul|una|doua|doi|trei|patru|cinci|sase|zece)";
const socMic = (w) => (/^\d/.test(w) ? +w : { ...HC_UNU, unul: 1 }[w] || 1);
/* Ce e un număr se vede din vorbele de lângă el. Ordinea contează: „livrarea mă costă 9” e livrare, nu marfă. */
const SOC_ROL = [
  ["clic", /\bclic\w*|\bclick\w*|\bcpc\b/],
  ["mesaj", /\bsms\w*|\bwhats ?app\w*|\bmesaj\w*/],
  [
    "fix",
    /\bchiri\w*|\bsalari\w*|\bcheltuieli(?:le)? (?:fixe|lunare)|\butilitat\w*|\bcontabil(?:ul|a|ei)\b|(?<!\babonament(?:ul|e|ele)? (?:la )?)\bsala\b|\bspatiul\b|\binchiri\w*/,
  ],
  [
    "cos",
    /\b(?:cos(?:ul)?|comanda|comenzile|bon(?:ul)?) (?:mediu|medie|obisnuit\w*)\b|\b(?:de obicei|in medie)\b/,
  ],
  [
    "probaCost",
    /\b(?:prob[ae]|sedint[ae] de prob[ae]|prima sedinta|mostr\w*|test\w*)\b.*\b(?:ma|ne) cost/,
  ],
  [
    "proba",
    /\bprob[ae]\b|\bprima data\b|\bclient(?:i|e|ii|ele|ele le)? noi\b|\bcui vine prima\b|\bprima (?:sedinta|lectie|ora|luna|vizita|programare)\b|\bmostr\w*/,
  ],
  ["cadou", /\bcadou\w*|\bbonus\w*/],
  ["livr", /\blivr\w*|\btransport\w*|\bcurier\w*|\bcolet\w*|\bexpedi\w*|\blocker\w*|\beasybox\b/],
  ["reclama", /\breclam\w*|\bbuget\w*|\bads\b/],
  ["raman", /\b(?:imi|ne) raman(?:e)?\b|\bcastig\w*|\bprofit\w*/],
  [
    "nou",
    /\b(?:daca|as|sa) (?:(?:il|o|le|l|i|ii|imi) )?(?:pun|pune|punem|fac|face|facem|cer|cere|cerem|las|lasa|lasam|dau|da|dam|vand|vinde|vindem|scad|scadem|cobor|coboram|iau|luam|lua|incasez)\b|\b(?:redus\w*|reduc\w*|reducere|scad\w*|scump\w*|cobor\w*|oferta|promoti\w*|acum) (?:la|cu)\b|\bscumpesc\b/,
  ],
  [
    "cost",
    /\b(?:ma|ne) (?:cost\w*|tin\w*|duce)\b|\b(?:ma|imi|ne) (?:vine|vin|iese|ies)\b|\bcost(?:ul|uri|urile)?\b|\bingredient\w*|\bmaterial\w*|\bmateri[ae]\w*|\bmarfa\b|\bmanoper\w*|\bambala\w*|\bcumpar\w*|\b(?:o|il|ii|le|l am|le am|am) (?:iau|luat)\b|\bproduc\w*|\bfurnizor\w*|\bachizit\w*|\bconsumabil\w*|\bfuraj\w*|\bbenzin\w*|\bmotorin\w*|\bcombustibil\w*|\b(?:mie|noua) (?:ma|imi|ne)\b/,
  ],
  [
    "pret",
    /\bvand\w*|\bpret\w*|\bcosta\b|\bcer\b|\bcerem\b|\bincasez\b|\btund\b|\bfac(?:em)? cu\b|\bplatest\w*|\bplates(?:c|te)\b/,
  ],
];
const socRol = (s) => SOC_ROL.find(([, re]) => re.test(s))?.[0] || "";
const SOC_NR = new RegExp(
  "(?<![\\p{L}\\d]|\\d[.,])(\\d{1,3}(?:[. ]\\d{3})+(?:,\\d{1,2})?(?![\\d])|\\d+(?:[.,]\\d{1,4})?)(\\s*(?:mii|mie|k)(?!\\p{L}))?\\s*(?:de\\s+)?(%|la suta|(?:lei|ron|euro|eur)(?!\\p{L})|€)?",
  "gu",
);
const SOC_LUCRU = [
  ["client", /^clienti?\b|^tunsori\b/],
  ["om", /^persoane\b|^oameni\b/],
  ["comanda", /^comenzi\b|^colete\b/],
  ["noapte", /^nopti\b/],
  ["programare", /^programari\b|^sedinte\b|^consultatii\b/],
  ["vanzare", /^vanzari\b|^bucati\b|^buc\b|^produse\b|^portii\b|^meniuri\b/],
];
const SOC_VAND = /(?<!\p{L})(?:v[âa]nd|vindem) ([\p{L}][\p{L} -]{2,40}?) (?:cu|la|de) (?=\d)/iu;
/* Mesajul omului → numerele lui, cu ce e fiecare. sigur = toate și-au găsit locul din vorbe, nu din ghicit. */
function socCiteste(text) {
  const T = hcVorbe(String(text ?? "").slice(0, SOC_LUNG)).replace(/\d{12,}/g, " ");
  let F = hcFold(T)
    .replace(/[„”"«»()]/g, " ")
    .replace(/\bd(?:a)?c\b/g, "daca");
  const d = {},
    of = { fel: "fara" },
    gone = [],
    sters = (m) => m.replace(/[^\n]/g, " ");
  for (const re of HC_AFARA.slice(0, 9)) F = F.replace(new RegExp(re, "gimu"), sters);
  /* „preț: 45 lei cost: 14 lei” se citește ca fără două puncte */
  F = F.replace(/:/g, " ")
    /* „…livrarea vand cu 45”: de la „vând” începe altă socoteală, și fără virgulă */
    .replace(/ (?=(?:(?:o|il|le|eu) )?(?:vand|vindem) (?:[a-z]+ ){0,3}(?:cu|la|de) \d)/g, ",");
  let k = 0,
    ghicit = 0;
  const S0 = F,
    ia = (re, go) => {
      F = F.replace(re, (...m) => {
        if (go(m) === false) return m[0];
        k++;
        /* o virgulă în loc, ca vorbele dinainte să nu treacă la numărul de după */
        return sters(m[0]).replace(/ $/, ",");
      });
    };
  /* ofertele cu bucăți: „cumperi 2, primești 1”, „2+1”, „3 la preț de 2”, „a doua la jumătate” */
  const plus = (n, x) =>
    n >= 1 && x >= 1 && n <= 50 && x <= 50 && Object.assign(of, { fel: "plus", n, x });
  ia(
    new RegExp(
      `\\b(?:cumper\\w*|iei|ia|iau|luat[ai]|plates\\w*|la)\\s+(${SOC_MIC})(?:\\s+(?:de\\s+)?(?!la\\b)[a-z]+)?\\s*,?\\s*(?:si\\s+)?(plates\\w*|primes\\w*|iei|ai|dau|il ai|o ai)\\s+(?:pe\\s+)?(?:inca\\s+)?(?:a\\s+)?(${SOC_MIC})\\b(?:\\s+(?:gratuit|gratis|cadou))?`,
    ),
    (m) => {
      const [a, b] = [socMic(m[1]), socMic(m[3])];
      return /^plates/.test(m[2]) ? a > b && !!plus(b, a - b) : !!plus(a, b);
    },
  );
  ia(
    /(?<![\d.,])1\s*\+\s*1\s+(?:la|cu)\s+(?:jumatate(?:\s+(?:de\s+)?pret)?|(\d{1,2})\s*%)/,
    (m) => void Object.assign(of, { fel: "adoua", x: +(m[1] || 50) }),
  );
  ia(
    /(?<![\d.,])(\d{1,2})\s*\+\s*(\d{1,2})(?![\d.,]*\s*(?:lei|ron|%|euro))(?:\s*(?:gratis|gratuit|cadou))?/,
    (m) => !!plus(+m[1], +m[2]),
  );
  ia(
    new RegExp(
      `\\b(${SOC_MIC})\\s+(?:[a-z]+\\s+)?la pret(?:ul)? (?:de|a) (${SOC_MIC})\\b(?!\\s*(?:lei|ron|euro))`,
    ),
    (m) => {
      const [a, b] = [socMic(m[1]), socMic(m[2])];
      return a > b && !!plus(b, a - b);
    },
  );
  ia(
    /\b(?:a doua|al doilea|a treia|al treilea|a patra|al patrulea)(?:\s+[a-z]+)?\s+(?:e(?:ste)?\s+)?(?:gratis|gratuit\w*|cadou|din partea casei)\b/,
    (m) => !!plus({ d: 1, t: 2, p: 3 }[/\b(?:a|al) ([dtp])/.exec(m[0])[1]], 1),
  );
  ia(
    /\b(?:a doua|al doilea)(?:\s+[a-z]+)?\s+(?:e(?:ste)?\s+)?(?:la|cu|redusa?(?: cu)?|minus|-)?\s*(jumatate(?:\s+(?:de\s+)?pret(?:ul)?)?|-?\s*\d{1,2}\s*(?:%|la suta)(?:\s+(?:reducere|mai ieftin\w*))?)/,
    (m) => void Object.assign(of, { fel: "adoua", x: /^j/.test(m[1]) ? 50 : +/\d+/.exec(m[1])[0] }),
  );
  ia(
    /(?<!\d)(\d{1,2})\s*(?:%|la suta)\s+(?:reducere\s+)?la\s+(?:a doua|al doilea)\b/,
    (m) => void Object.assign(of, { fel: "adoua", x: +m[1] }),
  );
  /* „3 la 60”, „două la 80 de lei”, „10 ședințe la 900” */
  if (of.fel === "fara")
    ia(
      new RegExp(
        `(^|[,;:.?!\\n]|\\b(?:daca|dau|dam|fac|facem|pun|punem|las|vand|vindem|si|sau|cu|pachet|set|oferta))(\\s*)(${SOC_MIC})(?:\\s+(?:de\\s+)?(?!clienti|comenzi|persoane|oameni|ore|zile|luni|lei|ron|euro)[a-z]{3,})?\\s+la\\s+(?:pretul de\\s+)?(\\d[\\d.,]*\\d|\\d)(?![\\d%]|\\s*(?:%|la suta|bucat|buc\\b|produse|comenzi|clienti|pe (?:zi|lun|sapt)))`,
      ),
      (m) => {
        const [n, x] = [socMic(m[3]), socNr(m[4])];
        return n >= 2 && n <= 50 && x > n && !!Object.assign(of, { fel: "set", n, x });
      },
    );
  if (of.fel === "fara")
    ia(
      /\b(?:la|cu)?\s*jumatate (?:de |din )?pret(?:ul)?\b/,
      () => void Object.assign(of, { fel: "procent", x: 50 }),
    );
  /* „de la 30 la 36” */
  ia(
    /\bde la (\d[\d.,]*)(?:\s*(?:de\s+)?(?:lei|ron))?\s+la\s+(\d[\d.,]*\d|\d)(\s*(?:de\s+)?(?:lei|ron|euro|eur|€))?(?![\d%])/,
    (m) => {
      const [a, b] = [socNr(m[1]), socNr(m[2])];
      if (!a || !b || a === b || of.fel !== "fara") return false;
      Object.assign(d, { pret: a, pretU: /^\s*(?:de\s+)?e|€/.test(m[3] || "") ? "euro" : "" });
      Object.assign(of, { fel: "pret", x: b, u: d.pretU });
    },
  );
  const flat = simplu(S0),
    gratis =
      /\b(?:livr|transport|curier|expedi)\w*(?: (?:e |costa )?\d+(?: \d+)? (?:de )?lei)?(?: \w+){0,2} (?:gratis|gratuit\w*|moca|inclus\w*)\b|\bgratuit\w* (?:la )?(?:livr|transport)/.test(
        flat,
      ) ||
      /* „livrarea e 18 lei. Dacă o dau gratis de la 3 bucăți?”: „o” e livrarea de dinainte, nu marfa */
      /\b(?:livr|transport|curier|expedi).*\b(?:o|il) (?:dau|ofer|fac|pun|las|trimit) (?:eu )?(?:pe )?(?:gratis|gratuit\w*|moca)\b/.test(
        flat,
      );
  /* câți refuză din câți: „12 din 100 nu ridică” */
  ia(
    /(?<![\d.,])(\d{1,3})\s+(?:de\s+)?(?:colete\s+|comenzi\s+)?din\s+(\d{2,5})\b(?=([^.;\n]{0,50}))/,
    (m) => {
      const near = `${F.slice(Math.max(0, m.at(-2) - 40), m.at(-2))} ${m[3]}`,
        x = (100 * +m[1]) / +m[2];
      if (x > 100 || !/refuz|ridic|intorc|intoars|retur|inapoi/.test(near)) return false;
      d[/retur/.test(near) ? "retur" : "refuz"] = Math.round(x * 10) / 10;
      d.colet = true;
    },
  );
  const M = [...F.matchAll(SOC_NR)],
    lung = (i) => F.slice(M[i].index + M[i][0].length, M[i + 1]?.index ?? F.length),
    /* scris fără virgule: „vand cu 45 ma costa 14” */
    curge = (i) => i + 1 < M.length && !/[,.;:!?\n]|\b(?:si|iar|dar|daca)\b/.test(lung(i)),
    lipit = (post) =>
      /^(?:lei\s+|ron\s+)?(?:(?:e|este|sunt|pe|la|pentru|pt|reprezinta|ma cost\w*|mi)\s+)?([a-z]+(?: [a-z]+)?)/.exec(
        post,
      )?.[1] || "",
    areNume = (w) => !["", "pret", "raman", "nou"].includes(socRol(w)),
    /* Într-un șir fără virgule, vorba de după număr ține de cel care urmează, afară de cazul în care și ultimul număr își are
       numele după el: „14 lei ingredientele 9 lei livrarea”. */
    dupa = (i) => {
      let j = i;
      while (curge(j)) j++;
      return areNume(
        lipit(
          lung(j)
            .split(/[,.;:!?\n]|\b(?:si|iar|dar|daca)\b/)[0]
            .trim(),
        ),
      );
    };
  let from = 0,
    dinainte = "",
    vinde = false;
  for (const [i, m] of M.entries()) {
    const at = m.index,
      end = at + m[0].length,
      next = M[i + 1]?.index ?? F.length,
      n0 = hcVal(m[1].replace(/ /g, ".")),
      /* „0,049” are trei zecimale, nu mii */
      n = /^0[.,]\d+$/.test(m[1]) ? Number(m[1].replace(",", ".")) : m[2] ? hcVal(m[1], "mii") : n0,
      u = !m[3] ? "" : /%|suta/.test(m[3]) ? "%" : /^e|€/.test(m[3]) ? "euro" : "lei",
      back = F.slice(from, at)
        .split(/[.;!?\n]/)
        .at(-1)
        .replace(/[^a-z\s,]/g, " "),
      rest = F.slice(end, next).split(/[.;!?\n]/)[0],
      /* ce urmează lipit de număr, până la virgulă */
      post = rest.split(/,|\b(?:si|iar|dar|daca)\b/)[0].trim(),
      /* „1.000 de SMS-uri dacă vând cu 80”: „dacă” începe altă socoteală */
      parts = back.split(/,|(?=\b(?:daca|iar|dar)\b)/),
      last = parts.at(-1).trim(),
      near = [...parts].reverse().map((x) => x.trim()),
      done = (x = 0) => {
        from = end + x;
      },
      word = SOC_LUCRU.find(([, re]) => re.test(post.replace(/^de\s+/, "")));
    from = Math.max(from, end);
    /* procentele */
    if (u === "%") {
      const s = `${last} | ${post}`,
        /* „reducerea de 90% să-mi aducă profit” nu vorbește de marjă */
        scade =
          /\breduc\w*|\bdiscount\b/.test(last) ||
          /* „marja 35% reducere 20%”: a doua reducere e a numărului care urmează */
          (/^(?:de )?(?:reducere|discount|jos\b|mai (?:ieftin|putin))/.test(post) &&
            !(curge(i) && /^(?:reducere|discount)(?: de)?$/.test(post)));
      if (!scade && /\btva\b/.test(s)) SOC_ZI.tva.cote.includes(n) && (d.tva = n);
      else if (
        /\bcomision\w*|\bglovo\b|\bbolt\b|\bwolt\b|\bemag\b|\btazz\b|\bbooking\b|\bairbnb\b|\btrendyol\b|\bplatforma\b|\b(?:opreste|opresc|retine|retin)\b/.test(
          s,
        ) &&
        !scade
      )
        d.com = n;
      else if (!scade && /\badaos\w*/.test(s)) d.adaos = n;
      else if (!scade && /\bmarj\w*|\braman\w*|\bcastig\w*|\bprofit\w*/.test(s)) d.marja = n;
      else if (/\bretur\w*/.test(s)) [d.retur, d.colet] = [n, true];
      else if (/\brefuz\w*|\bridic\w*|\bintorc\w*|\bintoars\w*|\binapoi/.test(s))
        [d.refuz, d.colet] = [n, true];
      else if (of.fel === "fara" && n <= 100) {
        Object.assign(of, { fel: "procent", x: n });
        if (/\bscump\w*|\bcresc\b|\bmai mult\b/.test(s)) of.sus = true;
      } else {
        gone.push(m[0].trim());
        continue;
      }
      k++;
      done();
      continue;
    }
    /* „la 3 bucăți”, „dacă iau 3”, „la fiecare 2 produse”: de la câte bucăți e oferta */
    if (
      !u &&
      n >= 2 &&
      n <= 50 &&
      (word ? word[0] === "vanzare" : ["lei", "procent"].includes(of.fel) && n <= 20) &&
      /\b(?:la|de la|fiecare|minim\w*|peste|putin|iau|ia|iei|cumpar\w*|comand\w*)$/.test(last) &&
      !/\b(?:pe|la|in fiecare)\s+(?:zi|sapt|lun)/.test(rest)
    ) {
      d.laBuc = n;
      k++;
      done();
      continue;
    }
    /* câte bucăți, câți clienți, câte mesaje */
    if (!u && word) {
      if (/\bdin$/.test(last)) {
        /* „din 100 de colete” doar numește întregul */
      } else {
        d.acum = n;
        d.num = word[0];
        const pe = /\b(?:pe|la|in fiecare)\s+(zi|sapt|lun)/.exec(rest);
        if (pe) d.pe = { zi: "zi", sapt: "saptamana", lun: "luna" }[pe[1]];
      }
      k++;
      /* „100 de colete ramburs vând cu 120”: colete e deja numărat */
      done(rest.indexOf(post) + /^(?:de\s+)?[a-z]+/.exec(post)[0].length);
      continue;
    }
    if (!u && /^(?:de\s+)?(?:sms\w*|mesaj\w*|whats ?app\w*)/.test(post)) {
      d.cate = n;
      k++;
      done();
      continue;
    }
    if (
      !u &&
      /^(?:de\s+)?(?:lumani|zile|zi\b|ore\b|ora\b|minute|luni\b|saptaman|ani\b|an\b|grame|g\b|kg\b|ml\b|litri|km\b|metri|m2|cm\b)/.test(
        post,
      )
    )
      continue;
    /* „am vândut 300 de borcane”: ce e numărat cu „de” nu e un preț */
    if (!u && /\bde\s*$/.test(m[0]) && /^[a-z]{3}/.test(post)) {
      if (d.acum == null) {
        d.acum = n;
        d.num = "vanzare";
        if (/\b(?:pe luna|luna trecuta|lunar)\b/.test(rest)) d.pe = "luna";
      }
      k++;
      done();
      continue;
    }
    /* banii */
    const direct = lipit(post),
      rolul = socRol(last),
      /* „ma costa 14 reducere 20%”: reducerea e a numărului care urmează */
      alUrm = curge(i) && rolul && rolul !== "nou",
      off =
        (/^(?:de\s+)?(?:reducere|discount|mai (?:putin|ieftin\w*)|voucher)\b/.test(post) &&
          !(alUrm && /^(?:reducere|discount|voucher)(?: de| cu)?$/.test(post))) ||
        /\b(?:reducere(?:a)?|discount|voucher\w*|cupon\w*)(?: de)?$|\b(?:scad|reduc|ieftinesc|las) (?:(?:pretul|mai jos) )?cu$|\bmai ieftin\w* cu$|\bminus$/.test(
          last,
        ),
      prag =
        gratis &&
        /\b(?:peste|de la|minim\w*|mai mari? de|depas\w*|prag\w*(?: (?:de|la))?)$/.test(last);
    let rol = "";
    if (off) rol = "off";
    else if (prag) rol = "prag";
    else if (/\bin loc de$/.test(last)) rol = "pret";
    else if (/^in loc de/.test(post)) rol = "nou";
    else {
      const p = socRol(direct);
      /* „9 lei livrarea”, „14 lei ingredientele”; „45 vând” nu spune nimic nou */
      if (
        areNume(direct) &&
        !/^(?:cu|si|dar)\b/.test(direct) &&
        /* „ma costa 14 livrarea o platesc eu” */
        !(curge(i) ? rolul || !dupa(i) : rolul && /\b(?:o|il|le) /.test(`${post} `))
      ) {
        rol = p;
        done(rest.indexOf(direct) + direct.length);
      } else rol = near.map(socRol).find(Boolean) || "";
    }
    /* „mă costă 20 detergentul și 15 drumul” */
    if (
      (!rol || rol === "pret") &&
      dinainte === "cost" &&
      /^\s*(?:(?:[a-z]+\s+){0,2}(?:si|plus)\s*)?$/.test(back)
    )
      rol = "cost";
    dinainte = rol;
    /* „vând telefoane cu 1.500, costa 1.350”: după prețul lui, ce costă e pentru el */
    if (
      rol === "pret" &&
      d.pret != null &&
      (/\bma cost/.test(back) || (vinde && !d.costuri && /\bcosta\b/.test(last)))
    )
      rol = "cost";
    if (rol === "pret" && d.pret != null) rol = of.fel === "fara" ? "nou" : "";
    if (!rol && d.pret == null) {
      rol = "pret";
      ghicit++;
    }
    /* „4 roți 200 de lei”: un număr fără lei, lipit de un lucru, numără lucrul */
    if (
      !u &&
      !d.pretU &&
      ghicit &&
      rol === "pret" &&
      /^(?!de\b)[a-z]{3}/.test(post) &&
      /^(?:lei|ron|euro|eur|€)/.test(M[i + 1]?.[3] || "") &&
      !near.some(socRol)
    ) {
      ghicit--;
      continue;
    }
    if (
      !u &&
      (!rol || (rol === "pret" && !/\b(?:cu|la|de)$/.test(last))) &&
      /^(?:pe|la|in fiecare)\s+(?:zi|sapt|lun)/.test(post)
    ) {
      d.acum = n;
      d.pe = { zi: "zi", sa: "saptamana", lu: "luna" }[/(zi|sa|lu)/.exec(post)[1]];
      k++;
      continue;
    }
    if (!rol && /^(?:pe luna|lunar)\b/.test(post)) rol = "fix";
    /* „15 lei reducere la 2”: după o ofertă, un număr fără lei spune la câte bucăți, nu un preț nou */
    if (!u && of.fel !== "fara" && ["nou", ""].includes(rol)) {
      if (of.fel === "lei" && n >= 2 && n <= 20 && /\b(?:la|de la)$/.test(last)) {
        of.n = n;
        k++;
      } else gone.push(m[0].trim());
      continue;
    }
    const bani = { v: n, u };
    if (rol === "off") Object.assign(of, { fel: "lei", x: n, n: d.laBuc || of.n || 1 });
    else if (rol === "prag") Object.assign(of, { fel: "prag", x: n });
    else if (rol === "nou") Object.assign(of, { fel: "pret", x: n, u });
    else if (rol === "cadou") Object.assign(of, { fel: "cadou", x: n });
    else if (rol === "proba") Object.assign(of, { fel: "proba", x: n });
    else if (rol === "cost") (d.costuri ||= []).push(bani);
    else if (rol === "livr") Object.assign(d, { livr: n, livrU: u, colet: true });
    else if (rol === "mesaj" && n < 5) d.sms = n;
    else if (rol === "fix") {
      d.fix = (d.fix || 0) + n;
      const w = near.join(" ") + (curge(i) ? "" : ` ${direct}`);
      d.fixCe =
        d.fixCe || /\bsalari/.test(w)
          ? /\bchiri/.test(w) || d.fixCe
            ? ""
            : "Salariile"
          : /\bchiri/.test(w)
            ? "Chiria"
            : /\bsala\b/.test(w) && /\bbilet|\bconcert|\bspectacol/.test(simplu(text))
              ? "Sala"
              : "";
    } else if (rol === "raman") {
      /* „vreau să câștig 5.000 pe lună” e o țintă, nu ce rămâne dintr-o vânzare */
      if (/^(?:net )?(?:pe luna|lunar|in fiecare luna)\b/.test(post)) d.tinta = n;
      else d.raman = n;
    } else if (["pret", "clic", "cos", "probaCost"].includes(rol)) {
      d[rol] = n;
      if (rol === "pret") {
        d.pretU = u;
        vinde = near.some((x) => /\b(?:vand|vindem)\b/.test(x));
      }
    } else {
      gone.push(m[0].trim());
      continue;
    }
    k++;
  }
  d.ce = SOC_VAND.exec(T)?.[1].trim() || "";
  return socAseaza(d, of, { flat, gratis, gone, ghicit, k });
}
const SOC_SERV =
  /\bbilet\w*|\btun[ds]\w*|\bfrizer\w*|\bsalon\w*|\bcoaf\w*|\bmanichiur\w*|\bmasaj\w*|\bsedint\w*|\bconsultati\w*|\bcabinet\w*|\bdetartraj\w*|\bcurateni\w*|\bmenaj\w*|\blecti\w*|\bcurs(?:ul|uri|urile)?\b|\bmontaj\w*|\bmontam\b|\brepar\w*|\brevizi\w*|\bvulcaniz\w*|\bspalator\w*|\babonament\w*|\bcontabil\w*/;
/* ce numără omul, după meserie */
const socNumDin = (flat) =>
  /\bnopti\b|\bpensiune|\bcazare|\bpe noapte\b/.test(flat)
    ? "noapte"
    : /\btund\b|\btuns|\bmanichiur|\bfrizer|\bcoafor|\bcoafez|\bvopsit|\bclienti?\b/.test(flat)
      ? "client"
      : /\bcomand|\bcomenzi\b|\bmeniu/.test(flat)
        ? "comanda"
        : /\bsedint|\bconsultati|\bprogramar/.test(flat)
          ? "programare"
          : "vanzare";
/* „TVA e 19”: cota veche se spune pe față, altfel omul socotește cu ea mai departe */
const socTvaVechi = (flat) => {
  const m = /\btva(?: [a-z]+){0,4} (19|9|5)\b|\b(19|9|5) (?:la suta )?(?:de )?tva\b/.exec(flat);
  return m ? +(m[1] || m[2]) : null;
};
/* ce s-a citit bucată cu bucată devine o singură socoteală */
/* „gratis de la 3 bucăți” și „de la trei produse, livrarea e gratis”; „de la 150 de lei” e un prag în bani, nu aici */
const SOC_DELA = { doua: 2, trei: 3, patru: 4, cinci: 5, sase: 6, zece: 10 };
function socDeLa(flat) {
  const nr = `(\\d{1,2}|${Object.keys(SOC_DELA).join("|")})`,
    ce = "(?:de )?(?!lei\\b|ron\\b|euro\\b|km\\b|zile\\b|ore\\b|ani\\b)[a-z]{3,}",
    m =
      new RegExp(
        `\\b(?:gratis|gratuit\\w*|moca|inclus\\w*)(?: \\w+){0,2} (?:de la|incepand cu) ${nr} ${ce}`,
      ).exec(flat) ||
      new RegExp(
        `\\b(?:de la|incepand cu) ${nr} ${ce}(?: \\w+){0,5} (?:gratis|gratuit\\w*|moca)\\b`,
      ).exec(flat),
    n = m && (SOC_DELA[m[1]] ?? +m[1]);
  return n >= 2 && n <= 20 ? n : 0;
}
function socAseaza(d, of, { flat, gratis, gone, ghicit, k }) {
  const euro = d.pretU === "euro" && !["lei"].includes(of.u),
    /* „marfa costă 3 euro, vând cu 45 de lei”: euro trece în lei, socotit rotunjit */
    lei = (v, u) => (!euro && u === "euro" ? v * cBANI.euro : v);
  if (!d.costuri && /\bnu (?:ma|ne) costa (?:nimic|niciun leu)\b/.test(flat)) d.cost = 0;
  if (of.fel === "lei" && d.laBuc) of.n = d.laBuc;
  /* „vreau să vând cu 45, mă costă 14”: singurul preț spus e chiar prețul */
  if (d.pret == null && of.fel === "pret") {
    d.pret = lei(of.x, of.u);
    Object.assign(of, { fel: "fara" });
    delete of.x;
  }
  if (of.sus) {
    if (d.pret != null) Object.assign(of, { fel: "pret", x: d.pret * (1 + of.x / 100) });
    else Object.assign(of, { fel: "fara" });
  }
  if (d.costuri) d.cost = d.costuri.reduce((a, x) => a + lei(x.v, x.u), 0);
  if (d.livr != null) d.livr = lei(d.livr, d.livrU);
  /* „mă costă 14, adaos 100%”: prețul iese din cost */
  if (d.pret == null && d.cost > 0 && (d.adaos > 0 || (d.marja > 0 && d.marja < 100)))
    d.pret =
      Math.round(
        (d.adaos > 0 ? d.cost * (1 + d.adaos / 100) : d.cost / (1 - d.marja / 100)) * 100,
      ) / 100;
  if (
    d.cost == null &&
    (d.marja != null || d.adaos != null || (d.raman != null && d.pret != null))
  ) {
    if (d.pret == null) Object.assign(d, { pret: 100, suta: true });
    d.cost =
      d.marja != null
        ? d.pret * (1 - d.marja / 100)
        : d.adaos != null
          ? d.pret / (1 + d.adaos / 100)
          : Math.max(0, d.pret - d.raman);
    /* nerotunjit: la un adaos de 40%, doi bani în minus schimbă câte vânzări trebuie */
  }
  if (of.fel === "fara" && gratis) {
    of.fel = "livrare";
    const dela = socDeLa(flat);
    if (dela) of.dela = dela;
  }
  /* „10% la 3 bucăți” e o reducere în lei la trei bucăți */
  if (of.fel === "procent" && d.laBuc && d.pret != null)
    Object.assign(of, { fel: "lei", n: d.laBuc, x: Math.round(d.laBuc * d.pret * of.x) / 100 });
  /* un set mai scump decât bucățile luate una câte una nu e o ofertă */
  if (of.fel === "set" && d.pret != null && of.x >= of.n * d.pret) {
    gone.push(`${of.n} la ${of.x}`);
    Object.assign(of, { fel: "fara" });
    delete of.x;
  }
  if (
    gratis &&
    !["fara", "livrare", "prag"].includes(of.fel) &&
    (d.livr == null ||
      /\b(?:si|plus) (?:\w+ ){0,2}(?:livr|transport|curier)\w* (?:gratis|gratuit\w*)/.test(flat))
  )
    of.grat = true;
  if (
    d.com &&
    of.fel === "pret" &&
    /\bdirect\b|\bfara (?:booking|airbnb|glovo|platforma|comision)\b/.test(flat)
  )
    of.direct = true;
  /* cine plătește curierul */
  if (
    /\b(?:plateste|platesc|plata|suporta) (?:clientul|clientii|cumparatorul)\b|\bplatit\w* de (?:client|cumparator)\w*|\bclient\w* (?:plates\w*|suporta) (?:livr|transport|curier)/.test(
      flat,
    )
  )
    d.client = true;
  else if (
    d.livr != null &&
    /\b(?:o|il|le)? ?platesc eu\b|\bplatit[ae]? de mine\b|\beu platesc\b/.test(flat)
  )
    d.client = false;
  /* „preț cu TVA, cost fără TVA” vorbește de un plătitor */
  if (/\bnu(?: \w+){0,3} (?:platitor\w*|platesc) (?:de )?tva\b|\bneplatitor/.test(flat)) d.tva = 0;
  else if (
    d.tva == null &&
    /\bplatitor\w* (?:de )?tva\b|\b(?:cu|plus) tva\b|\btva(?: ul)? inclus/.test(flat)
  )
    d.tva = SOC_ZI.tva.cote[0];
  else if (d.tva == null && /\b(?:nu|n|fara)(?: \w+){0,2} tva\b/.test(flat)) d.tva = 0;
  if (
    /\bhain\w*|\brochi\w*|\bpantof\w*|\bincaltamint\w*|\btricou\w*|\bblug\w*|\bgeac\w*/.test(flat)
  )
    d.haine = true;
  if (SOC_SERV.test(flat)) d.serv = true;
  if (/\bramburs\w*|\bcolet\w*|\bcurier\w*|\bmagazin\w* online\b/.test(flat)) d.colet = true;
  d.tvaVechi = socTvaVechi(flat);
  d.num ||= socNumDin(flat);
  d.cere =
    /\bramburs\w*|\brefuz\w*|\bcolete\b/.test(flat) && (d.refuz != null || of.fel === "fara")
      ? "ramburs"
      : d.cate != null || (/\b(?:sms\w*|whats ?app\w*)\b/.test(flat) && of.fel === "fara")
        ? "mesaje"
        : (d.clic != null ||
              /\bcat (?:pot|sa) (?:dau|platesc|pun)\b.*\breclam|\breclam\w*.*\bcat (?:pot|sa)\b/.test(
                flat,
              )) &&
            of.fel === "fara"
          ? "reclama"
          : "oferta";
  d.mon = euro ? "euro" : "lei";
  return {
    d: k ? socDate({ ...d, of }) : null,
    /* un preț bănuit, sub cost, e de obicei un număr pus greșit */
    sigur: !gone.length && ghicit < 2 && !(ghicit && d.cost > d.pret),
    gone,
    ghicit,
    k,
  };
}

/* ---------- ce i se spune omului ---------- */
const socPct = (x) => `${socRo(x, 1)}%`;
const socRamane = (x, mon) =>
  Math.abs(x) < 0.005
    ? "Nu-ți rămâne nimic"
    : `Îți ${socBani(x, mon) === "1 leu" ? "rămâne" : "rămân"} ${socBani(x, mon)}`;
/* oferta, spusă scurt, cu alt x dacă vrem una mai mică */
function socNume(d, { fel, x, n, grat, direct } = d.of) {
  const L = (v) => socBani(v, d.mon);
  return `${{
    fara: () => "Prețul întreg",
    procent: () => `Reducere ${socPct(x)}`,
    lei: () => (n > 1 ? `${L(x)} reducere la ${n}` : `Reducere ${L(x)}`),
    pret: () => `Prețul de ${L(x)}`,
    plus: () => `Plătești ${n}, iei ${n + x}`,
    set: () => `${hnRo(n)} la ${L(x)}`,
    adoua: () => `A doua cu −${socPct(x)}`,
    livrare: () => `Livrare gratuită${d.of.dela ? ` de la ${d.of.dela} bucăți` : ""}`,
    prag: () => `Livrare gratuită peste ${L(x)}`,
    cadou: () => `Cadou de ${L(x)}`,
    proba: () => `Probă la ${L(x)}`,
  }[fel]()}${direct ? ", direct" : ""}${grat ? " și livrare gratuită" : ""}`;
}
/* „41 de vânzări în loc de 30” și socoteala, într-un rând */
function socNevoie(d, C) {
  const { base, m0, m1, need } = C,
    raw = (base * m0) / m1,
    /* „= 141, deci 142” ar părea o greșeală: se arată cât trebuie din zecimale (141,03) */
    z = [1, 2, 3].find((k) => Math.ceil(Math.round(raw * 10 ** k) / 10 ** k - 1e-9) === need) || 4,
    sum = `${hnRo(base)} × ${socRo(m0)} : ${socRo(m1)} = ${socRo(raw, z)}${Math.abs(raw - need) > 1e-6 ? `, deci ${hnRo(need)}` : ""}`;
  return { sum, plus: need - base };
}
/* Trei oferte una lângă alta. Nicio cifră nouă: jumătate din reducerea lui și aceeași reducere, dar numai la a doua bucată. */
function socTrei(d, C) {
  const p = d.pret,
    { fel, x, grat, direct } = d.of,
    { m0, a, tot } = C,
    cu = socCu(d),
    row = (nume, ram, ce = "") => ({
      nume,
      ram,
      need: socTrebuie(tot, 1, ram),
      ce,
    });
  if (m0 <= 0) return [];
  const cut = p - C.o.bani;
  if (["procent", "lei", "pret"].includes(fel) && !C.pachet && cut > 0) {
    const half =
      fel === "procent"
        ? { fel, x: x / 2 }
        : fel === "lei"
          ? { fel, x: x / 2, n: 1 }
          : { fel, x: p - cut / 2 };
    Object.assign(half, grat && { grat }, direct && { direct });
    return [
      row(socNume(d), C.m1),
      row(socNume(d, half), socRam(cu, p - cut / 2)),
      /* o tunsoare sau un detartraj nu se iau câte două; acolo se pune ceva în plus, la preț întreg */
      d.serv
        ? row(
            `Preț întreg, plus ceva care te costă ${socBani(Math.max(1, Math.round(cut / 3)), d.mon)}`,
            m0 - Math.max(1, Math.round(cut / 3)),
          )
        : row(
            `Două odată, doar a doua cu ${fel === "procent" ? `−${socPct(x)}` : `${socBani(cut, d.mon)} mai puțin`}`,
            socRam(cu, 2 * p - cut, 2),
            "pachete",
          ),
    ];
  }
  if (fel === "livrare")
    return [
      row("Livrare gratuită la orice comandă", C.m1),
      row("Jumătate de livrare o dă clientul", m0 - C.o.livr / 2),
      row("Gratuită doar de la 2 bucăți", socRam(a, 2 * p, 2) - C.o.livr, "pachete"),
      row("Gratuită doar de la 3 bucăți", socRam(a, 3 * p, 3) - C.o.livr, "pachete"),
      ...(d.of.dela > 3
        ? [
            row(
              `Gratuită doar de la ${d.of.dela} bucăți`,
              socRam(a, d.of.dela * p, d.of.dela) - C.o.livr,
              "pachete",
            ),
          ]
        : []),
    ];
  if (fel === "cadou")
    return [
      row(socNume(d), C.m1),
      row("Același cadou, doar la 2 bucăți", socRam(d, 2 * p, 2, { extra: x }), "pachete"),
    ];
  if (fel === "fara")
    return [10, 20, 30].map((r) => row(`Cu o reducere de ${r}%`, socRam(d, p * (1 - r / 100))));
  return [];
}
/* La un pachet contează cine îl ia: cel care lua oricum toate bucățile sau cel care ar fi luat una. */
function socCine(d, C) {
  const { buc } = C.o,
    sizes = [...new Set([1, d.of.fel === "plus" ? d.of.n : 1, buc])];
  return sizes.map((k) => {
    const ar = socRam(C.a, k * d.pret, k);
    return { k, ar, dif: C.m1 - ar };
  });
}
const socBucati = (k) => ["", "una", "două", "trei", "patru", "cinci", "șase"][k] || hnRo(k);
/* Răspunsul: h = primul rând, de = socoteala, alte = ce mai e de știut, trei și cine = tabelele, cere = ce lipsește */
function socJudeca(d) {
  const L = (v) => socBani(v, d.mon),
    C = socCalc(d),
    { fel, x, n } = d.of,
    R = { h: "", de: "", alte: [], trei: [], cine: [], C, praguri: [] },
    [one, , many] = socNum(d),
    cat = d.suta ? "din 100 de lei încasați" : `la ${one}`;
  if (!C) return { ...R, ...socFaraCost(d) };
  const { m0, m1, zero, base, need, pachet } = C,
    fara = fel === "fara",
    ram = fara ? m0 : m1;
  R.m = ram;
  /* cifra noastră de curier intră în primul rând: i se vede sursa */
  R.curier = d.livr == null && (d.of.grat || ["livrare", "prag"].includes(fel));
  /* ce a întrebat el, când nu e despre reducere */
  const alt = d.cere !== "oferta" && socAltceva(d, ram);
  if (m0 <= 0) {
    R.h =
      Math.abs(m0) < 0.005
        ? "La prețul de acum nu-ți rămâne nimic, nici fără reducere."
        : `La prețul de acum pierzi ${L(-m0)} ${cat}, și fără reducere.`;
    R.de =
      zero < Infinity
        ? `Prețul la care ieși pe zero e ${L(zero)}. Întâi îl urci pe el sau scazi costul.`
        : "";
    return { ...R, rau: true };
  }
  if (fel === "prag") Object.assign(R, socPrag(d, C));
  else if (fel === "proba") {
    const cost = d.probaCost ?? socCost(d),
      lasa = socRam(d, x, 1, { cost }),
      din = lasa < 0 ? Math.floor(m0 / -lasa + 1e-9) : 0;
    R.h =
      lasa >= 0
        ? `Prețul de probă nu te costă: îți rămân ${L(lasa)} din el.`
        : din < 1
          ? "La proba asta pierzi chiar dacă fiecare om care vine cumpără apoi."
          : `Proba se plătește dacă măcar ${din === 1 ? "fiecare om cumpără" : `unul din ${hnRo(din)} cumpără`} apoi.`;
    R.de =
      lasa >= 0
        ? `Cine cumpără apoi îți mai lasă ${L(m0)}.`
        : `Fiecare probă te costă ${L(-lasa)}, iar o vânzare întreagă îți lasă ${L(m0)}. ${L(m0)} : ${L(-lasa)} = ${socRo(m0 / -lasa)}.`;
    if (x < d.pret)
      R.alte.push(
        `Cine ar fi venit oricum la prețul întreg îți lasă cu ${L(m0 - lasa)} mai puțin. Dă-l doar celor noi.`,
      );
    if (d.probaCost == null && d.cost != null)
      R.alte.push(
        "Am socotit că proba te costă cât o bucată întreagă. Dacă te costă altfel, schimbă mai jos.",
      );
  } else if (pachet) {
    const cine = socCine(d, C),
      una = cine[0],
      tot = cine.at(-1);
    R.cine = cine;
    R.h =
      m1 <= 0
        ? `La fiecare pachet pierzi ${L(-m1)}.`
        : una.dif <= 0
          ? `Pachetul îți lasă ${L(m1)}, mai puțin decât o singură bucată la preț întreg (${L(una.ar)}).`
          : tot.dif < 0
            ? `Dintr-un pachet îți rămân ${L(m1)}. Merită dacă îl ia mai ales cine lua una.`
            : `Dintr-un pachet îți rămân ${L(m1)}, cu ${L(una.dif)} mai mult decât dintr-o bucată.`;
    if (m1 > 0 && una.dif > 0 && tot.dif < 0) {
      const need1 = Math.ceil(-tot.dif / una.dif - 1e-9);
      R.de = `De la cine lua una îți rămân cu ${L(una.dif)} mai mult. De la cine lua oricum ${socBucati(tot.k)}, cu ${L(-tot.dif)} mai puțin. Ca să nu pierzi, la fiecare om care lua oricum ${socBucati(tot.k)} îți ${need1 === 1 ? "trebuie unul" : `trebuie ${need1} ${de(need1)}oameni`} care ${need1 === 1 ? "lua" : "luau"} una și acum ia${need1 === 1 ? "" : "u"} pachetul.`;
    }
    if (C.o.bani < C.o.buc * d.pret)
      R.alte.push(
        `La bucată iese ca o reducere de ${socPct(100 * (1 - C.o.bani / (C.o.buc * d.pret)))}: ${L(C.o.bani / C.o.buc)} în loc de ${L(d.pret)}.`,
      );
  } else if (fara) {
    R.h = `${socRamane(m0, d.mon)} ${cat}.`;
    const eu = 100 * (m0 / d.pret);
    if (!d.suta) R.de = `Adică ${socRo(eu, eu < 10 ? 1 : 0)} din fiecare 100 de lei încasați.`;
    if (d.tinta) {
      const all = d.tinta + (d.fix || 0);
      R.alte.unshift(...(R.de ? [R.de] : []));
      R.alte.unshift(`${R.h}`);
      R.h = `Ca să-ți rămână ${L(d.tinta)} pe lună, îți trebuie ${socCate(Math.ceil((all / m0) * (1 - 1e-10)), d)} pe lună.`;
      R.de = `${d.fix ? `(${L(d.tinta)} + ${L(d.fix)}, cheltuieli)` : L(d.tinta)} : ${L(m0)} = ${socRo(all / m0)}.`;
    }
    if (d.fix)
      R.alte.push(
        `${d.fixCe || "Cheltuielile fixe"}, ${L(d.fix)} ${socFixPe(d)}, ${["Chiria", "Sala"].includes(d.fixCe) ? "o" : "le"} scoți din ${socCate(Math.ceil(d.fix / m0 - 1e-9), d)}.`,
      );
    R.trei = socTrei(d, C);
  } else if (m1 <= 0) {
    R.h =
      Math.abs(m1) < 0.005
        ? `Cu oferta asta nu-ți rămâne nimic ${cat}.`
        : `Cu oferta asta pierzi ${L(-m1)} ${cat}.`;
    R.de = `Fără ea îți rămân ${L(m0)}. Cu cât vinzi mai mult așa, cu atât pierzi mai mult.`;
    R.rau = true;
    R.trei = socTrei(d, C);
  } else if (m1 >= m0) {
    /* scumpire: câte vânzări își permite să piardă */
    const lose = Math.max(0, Math.floor(base - (base * m0) / m1 + 1e-9));
    R.h = `${socRamane(m1, d.mon)} ${cat}, nu ${L(m0)}. Rămâi cu aceiași bani și dacă pierzi ${lose} din ${hnRo(base)} ${de(base)}${many}.`;
    R.de = `${hnRo(base)} × ${L(m0)} : ${L(m1)} = ${socRo((base * m0) / m1)}.`;
  } else {
    const { sum, plus } = socNevoie(d, C),
      rap = socRaport(m0, m1);
    if (d.fix && !d.acum) {
      R.h = `Ca să scoți ${d.fixCe === "Chiria" ? "chiria" : d.fixCe === "Salariile" ? "salariile" : d.fixCe === "Sala" ? "sala" : "cheltuielile fixe"}, îți trebuie ${socCate(need, d)} ${socFixPe(d)} în loc de ${hnRo(base)}: încă ${hnRo(plus)}.`;
      R.de = `${L(d.fix)} : ${L(m0)} = ${socRo(d.fix / m0)}, iar ${L(d.fix)} : ${L(m1)} = ${socRo(d.fix / m1)}.`;
    } else {
      R.h = `${socRamane(m1, d.mon)} ${cat}, nu ${L(m0)}. Ca să strângi aceiași bani, îți trebuie ${socCate(need, d)}${d.acum ? socPe(d) : ""} în loc de ${hnRo(base)}.`;
      R.de = `${sum}. Adică încă ${hnRo(plus)}${d.acum ? "" : " la fiecare 100"}.`;
    }
    if (rap && rap[0] < base)
      R.alte.push(
        `Oricâți ai avea acum: la fiecare ${rap[0] === 1 ? "unul" : rap[0]} îți trebuie ${rap[1]}.`,
      );
    R.trei = socTrei(d, C);
    if (["procent", "lei", "pret"].includes(fel))
      R.alte.push(`Un cadou care te costă sub ${L(m0 - m1)} îți lasă mai mult decât reducerea.`);
  }
  if (["procent", "lei", "pret", "fara"].includes(fel) && !pachet && zero > 0 && zero < d.pret) {
    const off = 100 * (1 - zero / d.pret),
      from1 = Math.floor(off + 1e-9) + 1;
    R.alte.unshift(
      from1 > 100
        ? `Pierzi la fiecare vânzare când prețul scade sub ${L(zero)}.`
        : `Sub ${L(zero)} pierzi la fiecare vânzare, adică de la o reducere de ${from1}%.`,
    );
  }
  /* cât se strânge pe lună, la câte vinde acum */
  if (d.acum && !pachet && m1 > 0 && !["prag", "proba"].includes(fel)) {
    const fix = d.fix && d.pe === "luna" ? d.fix : 0,
      T = (m) => L(d.acum * m - fix),
      after = fix
        ? `, după ${{ Chiria: "chirie", Salariile: "salarii", Sala: "sală" }[d.fixCe] || "cheltuielile fixe"}`
        : "";
    R.alte.unshift(
      fara
        ? `La ${socCate(d.acum, d)} strângi ${T(m0)}${socPe(d)}${after}.`
        : `Dacă rămâi la ${socCate(d.acum, d)}, strângi ${T(m1)}${socPe(d)}${after}, nu ${T(m0)}.`,
    );
  }
  /* „gratis de la 3 bucăți”: răspunsul e despre comanda de trei, nu despre una singură trimisă gratis */
  if (fel === "livrare" && d.of.dela && m0 > 0) {
    const k = d.of.dela,
      la = (q) => socRam(C.a, q * d.pret, q) - C.o.livr,
      X = la(k),
      bun = Array.from({ length: 19 }, (_, i) => i + 2).find((q) => la(q) > m0),
      una = `La una singură, cu livrarea plătită de client, îți rămân ${L(m0)}.`;
    R.h = `La ${k} bucăți, cu livrarea pe tine, ${X > 0 ? `îți rămân ${X > m0 ? "" : "doar "}${L(X)} dintr-o comandă` : `pierzi ${L(-X)} la o comandă`}. ${una}${X <= m0 && bun ? ` Abia de la ${bun} bucăți îți rămâne mai mult.` : ""}`;
    R.de = `${k} × ${L(m0)} fac ${L(k * m0)}, iar livrarea te costă ${L(C.o.livr)}.`;
    R.alte = X > 0 ? [`Adică ${L(X / k)} de bucată, nu ${L(m0)}.`] : [];
    R.rau = X <= 0;
  }
  if (d.fix && d.cost == null)
    R.alte.push(
      `N-am pus nicio cheltuială la fiecare ${socNum(d)[1]} (materiale, consumabile). Dacă ai, scrie-o mai jos.`,
    );
  if (d.tvaVechi)
    R.alte.push(
      `Cota de TVA de ${d.tvaVechi}% nu mai e: acum sunt ${SOC_ZI.tva.cote.join("% și ")}%.`,
    );
  if (alt?.h) {
    /* răspunsul la ce a întrebat stă primul; ce rămâne dintr-o vânzare, imediat sub el */
    R.alte.unshift(...(R.de ? [R.de] : []));
    R.alte.unshift(R.h);
    Object.assign(R, alt);
    R.trei = fara ? [] : R.trei;
  }
  return R;
}
/* livrare gratuită de la o sumă: curierul se scoate din câștigul comenzii, nu din încasări */
function socPrag(d, C) {
  const L = (v) => socBani(v, d.mon),
    r = C.m0 / d.pret,
    k = d.livr ?? SOC_ZI.curier.x,
    prag = d.of.x,
    la = prag * r - k,
    egal = prag - k / r,
    zero = k / r,
    out = { alte: [], m: C.m0 };
  if (la <= 0) {
    out.h = `La o comandă de ${L(prag)} nu acoperi curierul: ${la > -0.005 ? "nu-ți rămâne nimic" : `pierzi ${L(-la)}`}.`;
    out.de = `Din ${L(prag)} îți rămân ${L(prag * r)}, iar curierul ia ${L(k)}. Abia de la ${L(zero)} iese pe zero.`;
    out.rau = true;
  } else if (d.cos && d.cos < prag) {
    const was = d.cos * r,
      min = d.cos + k / r;
    out.h =
      la > was
        ? `Pragul de ${L(prag)} e bun: cine urcă de la ${L(d.cos)} îți lasă ${L(la)}, nu ${L(was)}.`
        : `Pragul de ${L(prag)} e prea jos: cine urcă de la ${L(d.cos)} îți lasă ${L(la)}, nu ${L(was)}.`;
    out.de = `De la ${L(min)} în sus nu mai pierzi: ${L(d.cos)} + ${L(k)} : ${socRo(r, 2)}, cât îți rămâne dintr-un leu.`;
  } else {
    out.h = `Pragul de ${L(prag)} îți aduce bani în plus doar de la cine ar fi comandat sub ${L(egal)}.`;
    out.de = `Din ${L(prag)} îți rămân ${L(prag * r)}, curierul ia ${L(k)}, deci ${L(la)}. Atât îți lăsa și o comandă de ${L(egal)} cu livrarea plătită de client.`;
  }
  out.alte.push(`Cine comanda oricum peste ${L(prag)} îți lasă acum cu ${L(k)} mai puțin.`);
  return out;
}
/* Fără cost sau fără preț se spune cât se poate: ce dă din buzunar și cum ar ieși la trei feluri de câștig. */
const SOC_CASTIG = [30, 50, 70];
function socFaraCost(d) {
  const L = (v) => socBani(v, d.mon),
    { fel, x, n } = d.of,
    p = d.pret,
    out = { h: "", de: "", alte: [], sute: [] },
    /* partea din preț pe care o dă, la o bucată */
    cut =
      fel === "procent"
        ? x / 100
        : p && fel === "lei" && n === 1
          ? x / p
          : p && fel === "pret"
            ? 1 - x / p
            : p && fel === "cadou"
              ? x / p
              : null;
  if (!socPlin(d.of)) {
    out.h = "Scrie-mi oferta, ca să am ce socoti.";
    return out;
  }
  if (cut != null && cut > 0) {
    out.h = p
      ? `Dai ${L(p * cut)} din fiecare vânzare, iar banii ies din câștigul tău, nu din cost.`
      : `Dai ${socPct(cut * 100)} din preț, iar banii ies din câștigul tău, nu din cost.`;
    const base = d.acum || 100;
    out.sute = [...SOC_CASTIG, 100].map((m) => {
      const need = socTrebuie(base, m, m - 100 * cut);
      return [
        m === 100 ? "Dacă nu te costă nimic în plus" : `Dacă îți rămân ${m} din 100 de lei`,
        need ? socCate(need, d) : m === 100 * cut ? "nu mai rămâne nimic" : "pierzi la fiecare",
      ];
    });
    out.cap = `Ca să strângi cât din ${socCate(base, d)} fără ofertă, îți trebuie:`;
    /* o tunsoare sau un bilet de obicei nu costă nimic în plus: răspunsul stă în primul rând */
    const free = socTrebuie(base, 100, 100 - 100 * cut);
    if (d.serv && p && free) {
      out.de = `Dai ${L(p * cut)} din fiecare. Dacă ai și cheltuieli la ${socNum(d)[0]}, îți trebuie mai multe:`;
      out.h = `Dacă nu te costă nimic în plus, îți trebuie ${socCate(free, d)}${d.acum ? socPe(d) : ""} în loc de ${hnRo(base)}.`;
      out.sute.pop();
    }
  } else if ((fel === "lei" && n > 1) || (fel === "set" && p && n * p > x)) {
    const k = n - 1,
      scad = fel === "set" ? n * p - x : x;
    out.h = `Ieși pe plus doar dacă ${k === 1 ? "bucata în plus îți lasă" : `cele ${k} ${de(k)}bucăți în plus îți lasă`} mai mult de ${L(scad)}.`;
    out.de = `Cine lua oricum ${socBucati(n)} îți lasă cu ${L(scad)} mai puțin. La bucată, reducerea e de ${L(scad / n)}.`;
  } else if (fel === "set") {
    out.h = `La ${socNume(d)}, o bucată iese ${L(x / n)}.`;
  } else if (fel === "plus") {
    out.h = `E o reducere de ${socPct((100 * x) / (n + x))} la fiecare bucată, pentru cine lua oricum ${socBucati(n + x)}.`;
    out.de = `Cine voia ${socBucati(n)} te costă doar ${x === 1 ? "bucata" : `cele ${x} bucăți`} în plus, la prețul la care ${x === 1 ? "o" : "le"} iei tu.`;
  } else if (fel === "adoua") {
    out.h = `E o reducere de ${socPct(x / 2)} la fiecare bucată, pentru cine lua oricum două.`;
    out.de = "La cine lua una, a doua îți lasă ce rămâne din prețul ei redus după cost.";
  } else if (fel === "prag" || fel === "livrare") {
    const k = d.livr ?? SOC_ZI.curier.x;
    out.h =
      fel === "prag"
        ? `Depinde cât îți rămâne dintr-o vânzare: cei ${d.livr == null ? "vreo " : ""}${L(k)} ai curierului îi scoți din câștig, nu din încasări.`
        : `La fiecare comandă scoți din câștig ${d.livr == null ? "cam " : ""}${L(k)} pentru curier.`;
    out.curier = d.livr == null;
    out.sute = SOC_CASTIG.map((m) => {
      const r = m / 100,
        left = x * r - k;
      return [
        `Dacă îți rămân ${m} din 100 de lei`,
        ...(fel === "prag"
          ? left > 0
            ? [L(left), L(x - k / r)]
            : ["pierzi", "deloc"]
          : [L(k / r)]),
      ];
    });
    if (fel === "prag") {
      out.cap = `La o comandă de ${L(x)}, după curier. Pragul merită doar pentru cine ar fi comandat altfel sub suma din dreapta:`;
      out.cap2 = ["", "Rămâne", "Merită sub"];
    } else out.cap = "Comanda la care curierul îți ia tot câștigul:";
  } else if (fel === "cadou") out.h = `Cadoul scade cu ${L(x)} ce-ți rămâne la fiecare vânzare.`;
  else if (fel === "proba") {
    out.h = "Proba se plătește din vânzările care vin după ea.";
    out.de = p
      ? "Îmi trebuie și cât te costă, ca să văd din câți oameni trebuie să cumpere unul."
      : "";
  } else {
    out.h = p
      ? `Dintr-o vânzare de ${L(p)} trebuie scos întâi ce te costă pe tine.`
      : "Îmi trebuie prețul și costul.";
    if (p) {
      out.cap = "Ce ți-ar rămâne:";
      out.sute = SOC_CASTIG.map((m) => [`Dacă îți rămân ${m} din 100 de lei`, L((p * m) / 100)]);
    }
  }
  return out;
}
/* rambursul, reclama și mesajele, când chiar despre ele a întrebat; m = ce rămâne la o vânzare, cu oferta cu tot */
function socAltceva(d, m) {
  const L = (v) => socBani(v, d.mon);
  if (m <= 0) return null;
  if (d.cere === "ramburs") {
    const X = socRamburs(d, m);
    return {
      h:
        X.sum > 0
          ? `Din 100 de colete trimise îți rămân ${L(X.sum)}, nu ${L(100 * m)}.`
          : `La 100 de colete trimise pierzi ${L(-X.sum)}.`,
      de: `Adică ${L(X.per)} la un colet trimis, după ${socRo(X.refuz, 1)} refuzate și ${socRo(X.retur, 1)} întoarse${d.livr == null ? `, cu un curier socotit la ${L(X.tur)}` : ""}.`,
      rau: X.sum <= 0,
    };
  }
  if (d.cere === "reclama") {
    const k = d.clic ? Math.floor(m / d.clic + 1e-9) : 0;
    return {
      h: `O vânzare adusă de reclamă poate costa cel mult ${L(m)}. Atunci nu-ți mai rămâne nimic din ea.`,
      de: k
        ? `La ${L(d.clic)} clicul, asta înseamnă ${k} ${de(k)}clicuri: dacă din ${k} nu cumpără unul, pierzi.`
        : d.clic
          ? `La ${L(d.clic)} clicul, nici primul clic nu încape în ea.`
          : "",
    };
  }
  const M = socMesaje(d, m),
    c = d.cate || 1000,
    say = { wa: "WhatsApp", sms: "SMS" };
  return {
    h: `Ca să se plătească singure, ${hnRo(c)} ${de(c)}mesaje trebuie să aducă ${M.map((x) => `${socCate(x.need, d)} pe ${say[x.k]}`).join(" sau ")}.`,
    de: M.map((x) => `${say[x.k]}: ${L(x.lei)} : ${L(m)} = ${socRo(x.lei / m)}`).join(". ") + ".",
  };
}
/* ce lipsește: o singură întrebare, cea care schimbă cel mai mult răspunsul */
function socIntreaba(d) {
  const { fel } = d.of,
    pe = socNum(d)[0];
  if (!socPlin(d.of)) return null;
  if (d.pret == null && d.cost == null)
    return { k: "pretcost", q: "Cu cât vinzi o bucată și cât te costă pe tine?" };
  if (d.pret == null) return { k: "pret", q: "Cu cât vinzi o bucată?" };
  if (!socStie(d))
    return {
      k: "cost",
      q:
        d.num === "vanzare"
          ? "Cât te costă pe tine o bucată?"
          : `Cât cheltuiești la ${pe}: marfă, materiale?`,
    };
  if (d.livr == null && (d.of.grat || ["livrare", "prag"].includes(fel) || d.cere === "ramburs"))
    return { k: "livr", q: "Cât plătești la curier pentru un colet?" };
  if (fel === "prag" && d.cos == null)
    return { k: "cos", q: "Cât e, de obicei, o comandă la tine?" };
  if (d.cere === "reclama" && d.clic == null) return { k: "clic", q: "Cât plătești pe un clic?" };
  if (d.tva == null)
    return {
      k: "tva",
      q: "Ești plătitor de TVA?",
      opt: [
        ["0", "Nu"],
        ["21", "Da, 21%"],
        ["11", "Da, 11%"],
      ],
    };
  return null;
}
/* ce s-a înțeles, ca omul să vadă dintr-o privire dacă un număr e pus greșit */
function socCitit(d) {
  const L = (v) => socBani(v, d.mon),
    { fel } = d.of;
  return [
    d.suta
      ? `îți rămân ${L(d.pret - (d.cost ?? 0))} din 100 de lei`
      : d.pret != null && `vinzi cu ${L(d.pret)}`,
    d.cost != null && !d.suta && `te costă ${L(d.cost)}`,
    d.livr != null &&
      `${L(d.livr)} livrarea${d.client === true || d.of.grat || ["livrare", "prag"].includes(fel) ? "" : ", plătită de tine"}`,
    d.com && `comision ${socPct(d.com)}`,
    d.fix && `${L(d.fix)} ${socFixPe(d)} ${(d.fixCe || "cheltuieli fixe").toLowerCase()}`,
    d.tinta && `vrei să-ți rămână ${L(d.tinta)} pe lună`,
    d.acum && `${hnRo(d.acum)} ${de(d.acum)}${socNum(d)[2]}${socPe(d)}`,
    fel !== "fara" && socPlin(d.of) && socNume(d).replace(/^\p{Lu}/u, (c) => c.toLowerCase()),
    d.refuz != null && `${socRo(d.refuz, 1)} refuzate din 100`,
    d.clic && `${L(d.clic)} un clic`,
    d.cate && `${hnRo(d.cate)} ${de(d.cate)}mesaje`,
    d.tva != null && (d.tva ? `TVA ${d.tva}% în preț` : "fără TVA"),
  ]
    .filter(Boolean)
    .join("; ");
}

/* ---------- pe ecran ---------- */
/* Căsuțele: ce număr stă în fiecare și cum îi spune omul. */
const SOC_CASUTE = {
  pret: (d) => (d.suta ? "Din" : "Preț"),
  cost: () => "Te costă",
  x: (d) =>
    ({
      procent: "Reducere, %",
      lei: "Reducere, lei",
      pret: "Prețul nou",
      plus: "Primește gratis",
      set: "Prețul pentru toate",
      adoua: "A doua, reducere %",
      prag: "Gratuită peste",
      cadou: "Cât te costă cadoul",
      proba: "Prețul probei",
    })[d.of.fel],
  n: (d) => ({ plus: "Plătește, bucăți", set: "Câte bucăți" })[d.of.fel] || "La câte bucăți",
  probaCost: () => "Cât te costă proba",
  livr: () => "Curierul, un colet",
  cos: () => "O comandă obișnuită",
  com: () => "Comision, %",
  fix: (d) => `${d.fixCe || "Cheltuieli fixe"}, ${socFixPe(d)}`,
  tinta: () => "Vrei să-ți rămână, pe lună",
  acum: (d) => `${hUp(socNum(d)[2])} acum${socPe(d) && ","}${socPe(d)}`,
  refuz: () => "Refuzate din 100",
  retur: () => "Întoarse din 100",
  inapoi: () => "Drumul înapoi",
  clic: () => "Un clic",
  cate: () => "Câte mesaje",
  wa: () => "Un WhatsApp, euro",
  sms: () => "Un SMS, euro",
  curs: () => "Un euro, lei",
};
/* ce scrie în căsuță: numărul omului sau cel de pornire, care se vede că e al nostru */
function socVal(d, k) {
  if (k === "x" || k === "n") return d.of[k] ?? null;
  return d[k] ?? null;
}
const socDeLaNoi = (d, k) =>
  ({
    refuz: SOC_ZI.refuz.x,
    retur: socRetur(d),
    livr: SOC_ZI.curier.x,
    inapoi: d.livr ?? SOC_ZI.curier.x,
    cate: 1000,
    wa: SOC_ZI.wa.x,
    sms: SOC_ZI.sms.x,
    curs: cBANI.euro,
  })[k] ?? null;
const socScris = (n) => (n == null ? "" : socRo(n, n < 1 ? 4 : 2));
function socPrincipale(d) {
  const { fel } = d.of;
  return [
    "pret",
    "cost",
    ...(["lei", "plus", "set"].includes(fel) ? ["n"] : []),
    ...(["fara", "livrare"].includes(fel) ? [] : ["x"]),
    ...(fel === "proba" ? ["probaCost"] : []),
    ...(d.livr != null || d.of.grat || ["livrare", "prag"].includes(fel) ? ["livr"] : []),
    ...(fel === "prag" ? ["cos"] : []),
    ...(d.com != null ? ["com"] : []),
    ...(d.fix != null ? ["fix"] : []),
    ...(d.tinta != null && fel === "fara" ? ["tinta"] : []),
    ...(["prag", "proba", "plus", "adoua"].includes(fel) || d.of.n > 1 ? [] : ["acum"]),
  ];
}
const socCasuta = (d, k) => {
  const own = socVal(d, k),
    ours = own == null ? socDeLaNoi(d, k) : null;
  return `<label><span>${esc(SOC_CASUTE[k](d))}</span><input type="text" inputmode="decimal" autocomplete="off" data-soc-k="${k}" value="${esc(socScris(own))}"${ours == null ? "" : ` placeholder="${esc(socScris(ours))}"`}></label>`;
};
const socCasute = (d, L) => `<div class="soc-in">${L.map((k) => socCasuta(d, k)).join("")}</div>`;
const socAlege = (k, label, opt, now) =>
  `<label class="lat"><span>${label}</span><select data-soc-k="${k}">${opt.map(([v, say]) => `<option value="${esc(v)}"${String(now) === String(v) ? " selected" : ""}>${esc(say)}</option>`).join("")}</select></label>`;
function socFormular(d) {
  const cere = socIntreaba(d)?.k === "tva";
  return `${socCasute(d, socPrincipale(d))}<div class="soc-in">${socAlege("fel", "Oferta", Object.entries(SOC_OF), d.of.fel)}${
    cere
      ? ""
      : socAlege(
          "tva",
          "TVA",
          [
            ["", "Nesocotit"],
            ["0", "Nu sunt plătitor"],
            ...SOC_ZI.tva.cote.map((x) => [x, `Prețul are TVA ${x}% în el`]),
          ],
          d.tva ?? "",
        )
  }${
    d.tva
      ? socAlege(
          "costTva",
          "Costul meu",
          [
            ["", "e fără TVA"],
            ["1", "are și el TVA în el"],
          ],
          d.costTva ? "1" : "",
        )
      : ""
  }</div>`;
}
const socSursa = (k) =>
  `${esc(SOC_ZI[k].spune)} <a href="${esc(SOC_ZI[k].url)}" target="_blank" rel="noopener noreferrer">Citit la ${esc(lzZi(SOC_ZI[k].citit))}</a>.`;
/* tabelele: pe telefon, trei coloane înguste */
const socTabel = (cap, rows) =>
  `<table class="soc-t"><thead><tr>${cap.map((x) => `<th scope="col">${esc(x)}</th>`).join("")}</tr></thead><tbody>${rows.map(([a, ...r]) => `<tr><th scope="row">${esc(a)}</th>${r.map((x) => `<td>${esc(x)}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
const socSemn = (x, mon) =>
  Math.abs(x) < 0.005 ? "la fel" : `${x > 0 ? "+" : "−"}${socBani(x, mon)}`;
/* partea de sus, desenată din nou la fiecare cifră schimbată */
function socSus(d, J = socJudeca(d)) {
  const ask = socIntreaba(d),
    /* la cazare, cota e cea mică */
    cota = SOC_ZI.tva.cote[d.num === "noapte" ? 1 : 0];
  return `<p class="cif-h">${esc(J.h)}</p>${J.de ? `<p>${esc(J.de)}</p>` : ""}${
    J.trei.length
      ? socTabel(
          ["", "Rămâne", "Îți trebuie"],
          J.trei.map((x) => [
            x.nume,
            x.ram > 0
              ? socBani(x.ram, d.mon)
              : x.ram > -0.005
                ? "nimic"
                : `−${socBani(x.ram, d.mon)}`,
            x.need ? `${hnRo(x.need)}${x.ce ? ` ${de(x.need)}${x.ce}` : ""}` : "pierzi",
          ]),
        )
      : ""
  }${
    J.cine.length
      ? socTabel(
          ["Cine lua oricum", "Îți lăsa", "Cu pachetul"],
          J.cine.map((x) => [socBucati(x.k), socBani(x.ar, d.mon), socSemn(x.dif, d.mon)]),
        )
      : ""
  }${J.sute?.length ? `<p>${esc(J.cap)}</p>${socTabel(J.cap2 || ["", ""], J.sute)}` : ""}${
    J.curier ? `<p class="small">${socSursa("curier")}</p>` : ""
  }${J.alte.length ? `<ul>${J.alte.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}${
    ask
      ? `<div class="also"><p>${esc(ask.q)}</p>${
          ask.opt
            ? `<div class="chips" role="group" aria-label="${esc(ask.q)}">${ask.opt.map(([v, say]) => hBtn(`data-soc-tva="${v}"`, esc(say))).join("")}</div><p class="small">Dacă ești, din ${socBani(d.pret, d.mon)} cu TVA ${cota}% îți intră ${socBani(d.pret / (1 + cota / 100), d.mon)}. ${socSursa("scutire")}</p>`
            : `<p class="small">${ask.k === "pretcost" ? "Scrie-le mai jos, în căsuțe." : ask.k === "cost" ? "Scrie numărul mai jos, în căsuță. Dacă nu te costă nimic în plus, pune 0." : "Scrie numărul mai jos, în căsuță."}</p>`
        }</div>`
      : ""
  }`;
}
const socFaraNumar = "<p>Scrie sus prețul și costul, apoi se socotește singur.</p>";
/* ce se vede în fiecare parte strânsă; m = ce rămâne la o vânzare */
const SOC_PARTI = {
  ramburs: {
    nume: "La ramburs, din 100 de colete",
    da: (d) => d.colet || d.cere === "ramburs",
    casute: (d) => [
      ...(d.livr == null && !socPrincipale(d).includes("livr") ? ["livr"] : []),
      "refuz",
      "retur",
      "inapoi",
    ],
    out(d, m) {
      const L = (v) => socBani(v, d.mon),
        X = socRamburs(d, m);
      return `<p><b>${X.sum > 0 ? `Îți rămân ${L(X.sum)}` : `Pierzi ${L(-X.sum)}`}</b>, adică ${X.sum > 0 ? "" : "−"}${L(X.per)} la un colet trimis, față de ${L(m)} la unul plătit.</p><ul><li>${socRo(X.ok, 1)} plătite și păstrate × ${L(m)} = ${L(X.ok * m)}</li><li>${socRo(X.refuz, 1)} refuzate × (${L(X.tur)} + ${L(X.inapoi)}) = −${L(X.refuz * (X.tur + X.inapoi))}</li><li>${socRo(X.retur, 1)} întoarse × ${L(X.tur)} = −${L(X.retur * X.tur)}</li></ul>${
        X.max > 0 && X.max < 100
          ? `<p>Rămâi cu zero când se refuză ${socRo(X.max, 1)} din 100.</p>`
          : ""
      }<p class="small">Marfa întoarsă e socotită bună de vândut din nou. La retur dai înapoi și livrarea obișnuită; drumul înapoi îl plătește clientul, dacă i-ai spus dinainte.</p><p class="small">${d.refuz == null ? socSursa("refuz") : ""} ${d.retur == null && d.refuz == null ? socSursa("retur") : ""} ${d.livr == null ? socSursa("curier") : ""}</p>`;
    },
  },
  reclama: {
    nume: "Cât poate costa reclama",
    da: () => true,
    casute: () => ["clic"],
    out(d, m) {
      const J = socAltceva({ ...d, cere: "reclama" }, m),
        ask = `Cât să pun pe zi în reclame pe Facebook, dacă o comandă poate costa cel mult ${socBani(m, d.mon)}?`;
      return `<p><b>${esc(J.h)}</b></p>${J.de ? `<p>${esc(J.de)}</p>` : "<p>Scrie cât plătești pe un clic și vezi din câți oameni trebuie să cumpere unul.</p>"}<p class="small">E socotită doar prima vânzare. Dacă omul revine, îți lasă mai mult.</p>${d.mon === "lei" ? `<div class="row">${hBtn(`data-h-ask="${esc(ask)}"`, "Ce buget pun?", "ghost")}</div>` : ""}`;
    },
  },
  mesaje: {
    nume: "Se plătesc ofertele pe WhatsApp sau SMS?",
    da: () => true,
    casute: () => ["cate", "wa", "sms", "curs"],
    out(d, m) {
      const J = socAltceva({ ...d, cere: "mesaje" }, m);
      return `<p><b>${esc(J.h)}</b></p><p>${esc(J.de)}</p><p class="small">Le trimiți doar celor care au spus „da” la oferte. ${socSursa("wa")} ${socSursa("sms")}</p>`;
    },
  },
};
const socParteOut = (d, k, J = socJudeca(d)) =>
  J.C && J.m > 0
    ? SOC_PARTI[k].out(d, J.m)
    : J.C
      ? "<p>Acum nu-ți rămâne nimic dintr-o vânzare, deci orice cheltuială în plus o plătești din buzunar.</p>"
      : socFaraNumar;
/* ce era deschis rămâne deschis când mesajul se desenează din nou */
S.soc = new Map();
function socArataOferta(d, t) {
  const J = socJudeca(d),
    read = socCitit(d),
    open = S.soc.get(t.n) || (d.cere === "oferta" ? [] : [d.cere]);
  return `<div class="soc" data-soc="${t.n}"><div data-soc-out="sus" aria-live="polite">${socSus(d, J)}</div><div data-soc-form>${socFormular(d)}</div><p class="warn" data-soc-err hidden>Nu citesc numărul ăsta. Scrie-l așa: 1.800 sau 12,50.</p><p class="small">Schimbă orice număr și se socotește din nou. Câți vor cumpăra nu știe nimeni: aici vezi câți îți trebuie, iar tu judeci dacă se poate.</p>${Object.entries(
    SOC_PARTI,
  )
    .filter(([, P]) => P.da(d))
    .map(
      ([k, P]) =>
        `<details class="card more1" data-soc-p="${k}"${open.includes(k) ? " open" : ""}><summary>${P.nume}</summary>${socCasute(d, P.casute(d))}<div data-soc-out="${k}">${socParteOut(d, k, J)}</div></details>`,
    )
    .join(
      "",
    )}<details class="card more1" data-soc-p="cum"${open.includes("cum") ? " open" : ""}><summary>Cum am socotit</summary><div data-soc-out="cum">${socCum(d, read)}</div></details><div data-soc-out="jos">${socJos(d, J, t)}</div></div>`;
}
const socCum = (d, read = socCitit(d)) =>
  `${read ? `<p>${d.schimbat ? "Numerele de acum" : "Am citit"}: ${esc(read)}.</p>` : ""}<ul><li>Rămâne = prețul${d.tva ? " fără TVA" : ""} − costul${d.com ? " − comisionul" : ""}${socCurier(d) ? " − curierul" : ""}. Chiria, salariile și impozitul pe câștig nu sunt scăzute din fiecare vânzare.</li><li>Câte îți trebuie = câte vinzi acum × cât rămâne acum : cât rămâne cu oferta, rotunjit în sus.</li>${d.mon === "lei" ? `<li>Un euro e socotit la ${socRo(d.curs || cBANI.euro, 2)} lei.</li>` : ""}</ul><p class="small">${socSursa("tva")}</p>`;
/* ce poate face mai departe */
function socJos(d, J, t) {
  const B = [];
  if (S.sample && d.ce && J.C && !J.rau && !["fara", "prag"].includes(d.of.fel))
    B.push(
      hBtn(
        `data-h-ask="${esc(`Scrie-mi un anunț scurt pentru ${d.ce}, ${socBani(d.pret, d.mon)}. Oferta: ${socNume(d).replace(/^\p{Lu}/u, (c) => c.toLowerCase())}.`)}"`,
        "Scrie-mi oferta",
        "ghost",
      ),
    );
  if (S.sample && d.ce)
    B.push(
      hBtn(`data-h-job="socoteala:${t.n}:0" data-v="omul"`, "Lasă-l să socotească el", "ghost"),
    );
  return B.length ? `<div class="row">${B.join("")}</div>` : "";
}
function socTextOferta(d) {
  const J = socJudeca(d);
  return [
    J.h,
    J.de,
    socCitit(d) && `Numerele: ${socCitit(d)}.`,
    ...J.trei.map((x) =>
      Math.abs(x.ram) < 0.005
        ? `- ${x.nume}: nu rămâne nimic`
        : `- ${x.nume}: ${x.ram > 0 ? "rămân" : "pierzi"} ${socBani(x.ram, d.mon)}${x.need ? `, îți trebuie ${hnRo(x.need)} în loc de ${hnRo(J.C.base)}` : ""}`,
    ),
    ...J.cine.map(
      (x) => `- cine lua oricum ${socBucati(x.k)}: ${socSemn(x.dif, d.mon)} cu pachetul`,
    ),
    ...(J.sute || []).map((x) => `- ${x.join(": ")}`),
    ...J.alte.map((x) => `- ${x}`),
    socIntreaba(d)?.q,
  ]
    .filter(Boolean)
    .join("\n");
}

/* ---------- căsuțele: orice număr schimbat socotește din nou, pe loc ---------- */
function socPune(d, k, raw) {
  const v = structuredClone(d);
  v.schimbat = true;
  if (k === "fel") {
    /* 20% nu poate deveni „20 de bucăți gratis”: la altă ofertă se pornește de la capăt */
    const same = { fel: raw };
    if (raw === "plus") Object.assign(same, { n: 1, x: 1 });
    if (raw === "set") same.n = 2;
    v.of = same;
  } else if (k === "tva") v.tva = raw === "" ? null : +raw;
  else if (k === "costTva") v.costTva = raw === "1";
  else {
    const n = String(raw).trim() === "" ? null : socNr(raw);
    if (n == null && String(raw).trim()) return null;
    if (k === "x" || k === "n") n == null ? delete v.of[k] : (v.of[k] = n);
    else if (n == null) delete v[k];
    else v[k] = n;
    const ok = socDate(v);
    /* „150%” la reducere nu trece pe tăcute */
    if (n != null && socVal(ok, k) !== n && k !== "n") return null;
    return ok;
  }
  return socDate(v);
}
let socCeas = 0;
function socSchimba(box, k, raw) {
  const t = hTurnOf(box.dataset.soc),
    out = t?.treaba?.fel === "socoteala" ? t.treaba.out : null,
    d = out?.parte === "oferta" ? socPune(out.d, k, raw) : null,
    err = box.querySelector("[data-soc-err]");
  if (!out) return null;
  err.hidden = !!d;
  if (!d) return null;
  out.d = d;
  t.spus = socTextOferta(d);
  const J = socJudeca(d);
  for (const e of box.querySelectorAll("[data-soc-out]")) {
    const w = e.dataset.socOut;
    e.innerHTML =
      w === "sus"
        ? socSus(d, J)
        : w === "cum"
          ? socCum(d)
          : w === "jos"
            ? socJos(d, J, t)
            : socParteOut(d, w, J);
  }
  if (["fel", "tva", "costTva"].includes(k))
    box.querySelector("[data-soc-form]").innerHTML = socFormular(d);
  clearTimeout(socCeas);
  socCeas = setTimeout(() => {
    /* pagina știe că ce e pe ecran e deja mesajul de acum, deci nu-l mai desenează sub degetele omului */
    const body = box.closest(".body");
    if (body) H_PUT.set(body, hBody2(t));
    hSave(t);
  }, 700);
  return d;
}
document.addEventListener("input", (e) => {
  const i = e.target.closest?.("input[data-soc-k]"),
    box = i?.closest("[data-soc]");
  if (!box) return;
  const d = socSchimba(box, i.dataset.socK, i.value);
  i.setAttribute("aria-invalid", String(!d));
});
document.addEventListener("change", (e) => {
  const s = e.target.closest?.("select[data-soc-k]"),
    box = s?.closest("[data-soc]");
  if (!box) return;
  const k = s.dataset.socK;
  socSchimba(box, k, s.value);
  box.querySelector(`select[data-soc-k="${k}"]`)?.focus();
});
document.addEventListener("click", (e) => {
  const b = e.target.closest?.("[data-soc-tva]"),
    box = b?.closest("[data-soc]");
  if (box) {
    socSchimba(box, "tva", b.dataset.socTva);
    box.querySelector('select[data-soc-k="tva"]')?.focus({ preventScroll: true });
  }
});
document.addEventListener(
  "toggle",
  (e) => {
    const p = e.target.closest?.("[data-soc-p]"),
      n = +p?.closest("[data-soc]")?.dataset.soc;
    if (!n) return;
    const L = new Set(S.soc.get(n) || []);
    L[p.open ? "add" : "delete"](p.dataset.socP);
    S.soc.set(n, [...L]);
  },
  true,
);

/* ---------- când mesajul e încâlcit: AI-ul spune doar ce e fiecare număr ---------- */
const socCitPrompt = (
  text,
  before = "",
) => `Un om întreabă dacă o ofertă îi lasă ceva. Tu doar copiezi numerele lui în forma de mai jos. Nu socotești, nu judeci, nu dai sfaturi: socoteala o face calculatorul.
${H_DATA}
${before ? `<inainte>\n${hSafe(before)}\n</inainte>\n` : ""}<mesaj>
${hSafe(hEnds(text, 3000, 600))}
</mesaj>

Răspunzi DOAR cu JSON: {"pret":45,"cost":14,"livrare":null,"livrare_client":false,"comision":null,"chirie":null,"acum":null,"pe":"luna","oferta":{"fel":"procent","x":20,"n":1,"cu_livrare":false,"direct":false},"refuzate":null,"retur":null,"clic":null,"mesaje":null,"moneda":"lei","tva":null,"serviciu":false,"ce":"lumânări","intreaba":"oferta"}
- "pret": cu cât vinde acum o bucată sau un serviciu, înainte de ofertă. "cost": cât îl costă pe el bucata aceea; dacă dă mai multe cheltuieli pentru o bucată, le scrii într-o listă: [11,2].
- "livrare": cât costă curierul; "livrare_client": true dacă o plătește clientul. "comision": procentul luat de platformă. "chirie": cheltuieli pe lună, plătite oricum, tot listă dacă sunt mai multe. "acum": câte vinde sau câți clienți are, iar "pe": „luna”, „saptamana” sau „zi”.
- "oferta"."fel": „procent” (x = câte procente scade), „lei” (x = câți lei scade, n = la câte bucăți), „pret” (x = prețul nou), „plus” (n = câte plătește, x = câte primește gratis), „set” (n = câte bucăți, x = prețul pentru toate la un loc: „3 la 60”), „adoua” (x = procentul scăzut la a doua), „livrare” (livrare gratuită), „prag” (livrare gratuită peste x lei), „cadou” (x = cât îl costă cadoul), „proba” (x = prețul mai mic cerut doar prima dată sau doar clienților noi) sau „fara”. "cu_livrare": true când, pe lângă reducere, de acum dă și livrarea gratuită; "direct": true când prețul nou e pentru cine cumpără direct, fără platforma care ia comision.
- "refuzate", "retur": câte colete din 100. "clic": cât plătește pe un clic. "mesaje": câte mesaje trimite.
- "serviciu": true când vinde o muncă pentru un om (tuns, consultație, curățenie, curs), nu un obiect sau o mâncare.
- "tva": 21 sau 11 dacă spune că prețul are TVA, 0 dacă spune că nu e plătitor, altfel null.
- "intreaba": „ramburs”, „reclama” sau „mesaje”, dacă despre asta întreabă; altfel „oferta”.
- Copiezi numai numere care sunt în mesaj. Ce nu scrie rămâne null; lipsa nu e niciodată 0. Dacă mesajul nu are niciun preț și nicio ofertă: {"pret":null,"oferta":null}.`;
/* rămân doar numerele care chiar sunt în mesaj */
function socDinAI(v, text) {
  if (!isObj(v)) return null;
  const have = new Set();
  for (const m of hcVorbe(text).matchAll(/\d+(?:[.,]\d+)*/g)) {
    const n = socNr(m[0].replace(/[.,]$/, ""));
    if (n != null) have.add(n).add(n * 1000);
  }
  const flat = simplu(text),
    small = /\b(?:o|un|una|doua|doi|trei|patru|prima|treia|jumatate)\b/.test(flat),
    ok = (x) => {
      const n = typeof x === "number" ? x : null;
      return n != null && (have.has(n) || (small && (n <= 4 || n === 50))) ? n : null;
    },
    sum = (x) => {
      const L = (Array.isArray(x) ? x : [x]).map(ok);
      return L.length && L.every((n) => n != null) ? L.reduce((a, b) => a + b, 0) : null;
    },
    o = isObj(v.oferta) ? v.oferta : {},
    cere = simplu(v.intreaba),
    d = socDate({
      pret: ok(v.pret),
      cost: sum(v.cost),
      livr: ok(v.livrare),
      ...(v.livrare_client === true ? { client: true } : {}),
      com: ok(v.comision),
      fix: sum(v.chirie),
      ...(/\bchiri/.test(flat) && !Array.isArray(v.chirie) ? { fixCe: "Chiria" } : {}),
      tvaVechi: socTvaVechi(flat),
      acum: ok(v.acum),
      num: socNumDin(flat),
      /* „pe lună” din pilda noastră nu trece drept vorba lui */
      pe:
        ok(v.acum) != null && /\b(?:zi|zile|zilnic|sapt\w*|lun\w*)\b/.test(flat)
          ? simplu(v.pe)
          : "",
      of: {
        fel: simplu(o.fel),
        x: ok(o.x),
        n: ok(o.n) ?? 1,
        grat: o.cu_livrare === true,
        direct: o.direct === true,
      },
      refuz: ok(v.refuzate),
      retur: ok(v.retur),
      clic: ok(v.clic),
      cate: ok(v.mesaje),
      mon: simplu(v.moneda),
      tva: v.tva,
      serv: v.serviciu === true,
      ce: hStr(v.ce, 60),
      cere,
    });
  if (!d || (d.pret == null && d.cost == null && d.of.fel === "fara")) return null;
  return socPlin(d.of) ? d : { ...d, of: { fel: "fara" } };
}

/* ---------- „Lasă-l să socotească el” ---------- */
/* Două întrebări la care clientul știe răspunsul, o înmulțire și propoziția care pune prețul lângă ce i-a ieșit. AI-ul scrie
   vorbele și lasă locurile goale; nicio cifră nu vine de la el, iar pagina verifică. */
const SOC_ORI = { 12: "12 luni", 52: "52 de săptămâni" };
const SOC_IESE = { luna: "pe lună", an: "pe an", data: "o dată" };
/* cum se plătește prețul; „fiecare” = la fiecare dată numărată de prima întrebare, deci se înmulțește și el */
const SOC_PLATA = { ...SOC_IESE, fiecare: "de fiecare dată" };
const socOmPrompt = (
  text,
  { before = "", despre = "" } = {},
) => `Un om vinde ceva. Înainte să-și spună prețul, vrea ca clientul lui să-și socotească singur cât îl costă azi necazul. Scrii două întrebări, înmulțirea și propoziția care pune prețul lângă ce i-a ieșit.
${H_DATA}
${before ? `<inainte>\n${hSafe(before)}\n</inainte>\n` : ""}<mesaj>
${hSafe(hEnds(text, 3000, 600))}
</mesaj>
${despre ? `${despre}\n` : ""}
CUM ALEGI
- Clientul e cel care plătește, nu cel care vinde. Cauți ce plătește azi ÎN LOCUL a ce vinde autorul, ca suma să aibă rost lângă preț: o factură pe care ar scădea-o, ceva cumpărat iar și iar, ce dă pe o soluție de moment („radiatorul electric”), ce dă altcuiva pentru același lucru, ore plătite unui angajat.
- Timpul îl faci lei doar la cine lucrează pe cont propriu sau plătește oameni: ora aceea chiar ar aduce bani. Omului obișnuit nu-i pui preț pe serile lui.
- Dacă un client obișnuit nu dă azi niciun leu din cauza asta (cântă, vrea să arate bine, dăruiește), alegi ce cheltuie deja pentru aceeași dorință și spui la "slab" că socoteala e slabă aici. Nu inventezi o pagubă.
- Prima întrebare: de câte ori sau cât timp, într-o săptămână, într-o lună sau, la ce se întâmplă rar, în ultimul an. A doua: câți lei de fiecare dată sau pe oră. Când necazul e chiar o factură, prima e factura pe lună, iar a doua câți ani mai socotește.
- Răspunsul la amândouă îl știe din cap sau îl vede într-o clipă în telefon, pe o factură. Nu întrebi ce ar trebui măsurat, nu întrebi despre viitor și nu ceri păreri. Nu pui în întrebare un răspuns („de zece ori?”).
- Cele două, înmulțite, dau LEI. Dacă prima e pe lună și vrei suma pe an, "ori" e 12; pe săptămână, "ori" e 52; dacă prima e deja pe an, 0.
- Suma e doar ce plătește el azi. Nu spui că scapă de toată, nu promiți economii și nu spui în cât timp își scoate banii.

CUM SCRII
- Ca un om care vorbește cu clientul lui, cu „tu” sau „dumneavoastră”, după cum vorbește autorul. Propoziții scurte, fără cuvinte de reclamă, fără jargon, fără linii de pauză.
- Nu scrii NICIO cifră și niciun preț care nu e în <mesaj>. Unde vine suma lui scrii {suma}, unde vine prețul scrii {pret}. Amândouă se înlocuiesc apoi cu „1.200 de lei”, deci propoziția trebuie să se lege.
- Nu inventezi garanții, termene, clienți sau rezultate.

Răspunde DOAR cu JSON: {"necaz":"…","a":{"intreb":"…","scurt":"…"},"b":{"intreb":"…","scurt":"…"},"ori":12,"iese":"an","pret":"data","langa":"…","ieftin":"…","ramane":"…","slab":"","ce":"…"}
- "necaz": ce plătește azi clientul fără el, cel mult 10 cuvinte.
- "a", "b": "intreb" e întrebarea, cel mult 18 cuvinte, fiecare cu un singur lucru întrebat; "scurt" e numele numărului, cel mult 4 cuvinte, cu tot cu perioadă: „ore pe lună”, „lei pe oră”, „ani”.
- "iese": „an”, „luna” sau „data”: pe cât timp e suma, după înmulțire; „data” când ai înmulțit și cu un număr de ani.
- "pret": cum se plătește prețul autorului: „data” (o singură dată și gata), „luna”, „an” sau „fiecare”, când clientul ar plăti prețul de atâtea ori câte numără prima întrebare (vopsitul, ședința, spălatul). Un an de cheltuieli nu se pune niciodată lângă prețul unei singure dăți.
- "langa": ce îi spui după ce ți-a zis suma, când ea e mai mare: întâi ce plătește azi, cu {suma}, apoi prețul, cu {pret}. Două propoziții simple, cel mult 25 de cuvinte, în ordinea în care vorbește un om: „Dai {suma} pe an pe …. La mine costă {pret}, o singură dată.” La „fiecare”, {pret} e totalul pentru tot atâtea dăți, deci spui „la mine, de tot atâtea ori, ar costa {pret}”. El trage concluzia, nu tu.
- "ieftin": ce îi scrii cinstit când {suma} e mai mică decât {pret}: că numai din banii ăștia nu merită acum, ce poate face singur, fără bani, și la ce semn ar avea rost să te caute. Cel mult 40 de cuvinte, fără să-l împingi și fără vorbele „sincer” și „gratis”.
- "ramane": ce nu intră în socoteală și omul ar trebui să știe, cel mult 20 de cuvinte; "" dacă nu e nimic.
- "slab": pentru autor, nu pentru client: "" când clientul chiar plătește azi din cauza asta; altfel, cel mult 30 de cuvinte: de ce socoteala nu-l ajută aici și ce să pună în locul ei lângă preț (ce primește omul la o ședință, cât ține, ce rămâne după).
- "ce": ce vinde autorul, cel mult 5 cuvinte.`;
/* un număr pe care omul nu l-a dat devine loc gol */
const socGol = (s, own) => {
  const have = new Set(adDigits(own).map((x) => x.v));
  return s.replace(/(?<![\p{L}\d])\d[\d.,]*(?:\s*%)?/gu, (m) => {
    const n = adDigits(m)[0]?.v;
    return have.has(n) || n === 12 || n === 52
      ? m
      : /[.,]$/.test(m)
        ? `[de completat]${m.at(-1)}`
        : "[de completat]";
  });
};
const SOC_OM_GENERAL = {
  general: true,
  necaz: "",
  a: { intreb: "De câte ori ți s-a întâmplat luna trecută?", scurt: "ori pe lună" },
  b: { intreb: "Câți lei te-a costat de fiecare dată?", scurt: "lei de fiecare dată" },
  ori: 12,
  iese: "an",
  pret: "data",
  langa: "Atât plătești acum: {suma} pe an. La mine costă {pret}, o singură dată.",
  ieftin:
    "La {suma} pe an, numai din banii ăștia nu merită acum să plătești {pret}. Mai așteaptă și caută-mă dacă începe să se întâmple mai des.",
  ramane: "",
  slab: "",
  ce: "",
  adus: [],
};
function socOmCiteste(v, own) {
  if (!isObj(v)) return null;
  const s = (x, n) => socGol(hStr(x, n).trim(), own),
    q = (x) => ({ intreb: s(x?.intreb, 220), scurt: s(x?.scurt, 60) }),
    a = q(v.a),
    b = q(v.b),
    langa = s(v.langa, 400),
    ieftin = s(v.ieftin, 500),
    ori = [12, 52].includes(hrtNr(v.ori)) ? hrtNr(v.ori) : 0,
    per = (x, or, set = SOC_IESE) => (Object.hasOwn(set, simplu(x)) ? simplu(x) : or);
  if (!a.intreb || !b.intreb || !a.scurt || !b.scurt) return null;
  /* fără amândouă locurile, propoziția nu mai pune nimic lângă nimic */
  const ok = /\{suma\}/.test(langa) && /\{pret\}/.test(langa);
  const o = {
    necaz: s(v.necaz, 120),
    a,
    b,
    ori,
    /* înmulțită cu 12 luni sau 52 de săptămâni, suma e pe an; „o dată” rămâne când a înmulțit și cu anii */
    iese: ori && simplu(v.iese) !== "data" ? "an" : per(v.iese, "luna"),
    pret: per(v.pret, "data", SOC_PLATA),
    langa: ok
      ? langa
      : `Atât plătești acum: {suma} ${ori ? "pe an" : ""}. La mine costă {pret}.`.replace(
          " .",
          ".",
        ),
    ieftin: ieftin || SOC_OM_GENERAL.ieftin.replace(" pe an", ""),
    ramane: s(v.ramane, 260),
    slab: s(v.slab, 300),
    ce: s(v.ce, 60),
    adus: [],
  };
  const bare = [a.intreb, b.intreb, o.langa, o.ieftin, o.ramane]
    .join("\n")
    .replace(/\{(?:suma|pret)\}|\[de completat\]/g, "asta");
  o.adus = hBrought(own, bare)
    .slice(0, 3)
    .map((x) => hStr(x, 160));
  return o;
}
/* „12 lei metrul pătrat” nu e ce plătește clientul: îi trebuie prețul întreg, pentru cât are el */
const SOC_UNIT = [
  ["metru", /metr\p{L}*|m2|m²|mp|ml/u],
  ["kilogram", /kg|kil\p{L}*/u],
  ["oră", /or[aăe]/],
  ["kilometru", /km/],
  ["pagină", /pagin\p{L}*/u],
  ["cuvânt", /cuv[aâ]nt\p{L}*/u],
];
const socUnit = (text) => {
  const w = /(?:lei|ron|euro|€)\s*(?:\/\s*|pe\s+)?([\p{L}²\d]+)/giu;
  for (const m of String(text ?? "").matchAll(w)) {
    const u = SOC_UNIT.find(([, re]) => new RegExp(`^(?:${re.source})$`, "iu").test(m[1]));
    if (u) return u[0];
  }
  return "";
};
/* cu numerele lui sau cu locurile goale */
const socPuneIn = (s, suma, pret) =>
  s
    .replace(/\{suma\}/g, () => suma || "[de completat: suma lui]")
    .replace(/\{pret\}/g, () => pret || "[de completat: prețul tău]");
const socFormula = (o) => `${o.a.scurt} × ${o.ori ? `${SOC_ORI[o.ori]} × ` : ""}${o.b.scurt}`;
/* cele trei bucăți de copiat: ce îl întrebi, ce îi spui după ce ți-a zis suma și ce îi scrii când îi iese mai ieftin fără tine */
const socOmTexte = (o) => {
  const unu = o.lei ? socBani(o.lei, o.mon) : "",
    pret = o.unit
      ? `[de completat: prețul întreg, nu pe ${o.unit}${o.pret === "fiecare" ? ", × de câte ori" : ""}]`
      : o.pret === "fiecare"
        ? `[de completat: ${unu || "prețul tău"} × de câte ori]`
        : unu;
  return [
    `${o.a.intreb}\n${o.b.intreb}\nSocoteala: ${socFormula(o)}.`,
    socPuneIn(o.langa, "", pret),
    socPuneIn(o.ieftin, "", pret),
  ];
};
function socOmSuma(o, a, b) {
  return a == null || b == null ? null : a * b * (o.ori || 1);
}
/* ce i-ar ieși unui client, cu numere puse chiar acum de om; nu se păstrează */
function socOmProba(o, a, b, pret) {
  const sum = socOmSuma(o, a, b),
    L = (v) => socBani(v, o.mon);
  if (sum == null) return "<p>Pune numerele unui client și vezi ce îi iese.</p>";
  const head = `<p><b>Îi iese ${esc(L(sum))} ${o.iese === "data" ? "" : SOC_IESE[o.iese]}</b>: ${socRo(a)} × ${socRo(b)}${o.ori ? ` × ${o.ori}` : ""}.</p>`;
  if (!pret) return `${head}<p>Pune și prețul tău, ca să vezi ce îi spui.</p>`;
  if (o.iese === "data" && ["luna", "an"].includes(o.pret))
    return `${head}<p>Suma lui e pe toată perioada, iar prețul tău e ${SOC_IESE[o.pret]}. Ca să le compari, înmulțește prețul cu tot atâtea ${o.pret === "an" ? "ani" : "luni"}.</p>`;
  /* aceeași perioadă la amândouă, altfel nu se compară */
  const year = { luna: 12, an: 1, data: 1 },
    ori = o.pret === "fiecare" ? a * (o.ori || 1) : 1,
    s1 = o.iese === "data" || ["data", "fiecare"].includes(o.pret) ? sum : sum * year[o.iese],
    p1 =
      o.iese === "data" || ["data", "fiecare"].includes(o.pret) ? pret * ori : pret * year[o.pret],
    more = s1 > p1,
    /* prețul se dă o dată, suma lui se tot adună: în cât timp ajunge la el */
    timp =
      o.pret === "data" && o.iese !== "data" && s1 > 0 && !more ? Math.ceil(p1 / s1 - 1e-9) : 0,
    ce = o.iese === "luna" ? "luni" : "ani";
  return `${head}<p>${more ? "Suma lui e mai mare decât prețul. Îi spui:" : timp ? `Suma lui ajunge la prețul tău abia în ${hnRo(timp)} ${de(timp)}${ce}. Dacă ce primește nu ține atât, îi iese mai ieftin fără tine și i-o spui:` : "Îi iese mai ieftin fără tine. Îi scrii cinstit:"}</p><div class="newtext asa">${hGaps(socPuneIn(more ? o.langa : o.ieftin, L(sum), L(pret * ori)))}</div>${
    ori > 1
      ? `<p class="small">Prețul tău, de ${socRo(ori, 0)} ${de(ori)}ori: ${esc(L(pret * ori))}. Așa stau amândouă pe aceeași perioadă.</p>`
      : o.pret === "data" && o.iese !== "data" && more
        ? `<p class="small">Prețul se plătește o dată, iar suma lui e ${SOC_IESE[o.iese]}. Spune-i-o așa, ca să compare drept.</p>`
        : ""
  }`;
}
function socArataOm(o, t) {
  const box = (k, label, v = "") =>
      `<label><span>${esc(hUp(label))}</span><input type="text" inputmode="decimal" autocomplete="off" data-soc-om="${k}" value="${esc(v)}"></label>`,
    law = atlasById.get("ancorare"),
    T = socOmTexte(o),
    copy = (s, i) =>
      `<div class="newtext asa">${hGaps(s)}</div><div class="row">${hBtn(`data-h-vcopy="${t.n}:${i}"`, "Copiază")}<span class="small" data-copy-msg role="status"></span></div>`;
  return `<div class="soc" data-soc="${t.n}">${o.general ? '<p class="warn">Fără Claude am doar întrebările care merg oriunde. Schimbă-le cu vorbele meseriei tale.</p>' : ""}${o.slab ? `<p class="warn"><b>Aici socoteala e slabă.</b> ${esc(hDot(o.slab))}</p>` : ""}<h3 class="k">Îl întrebi</h3>${copy(T[0], 0)}<h3 class="k">După ce îți spune suma</h3>${copy(T[1], 1)}${
    o.adus.length
      ? `<p class="warn">Verifică înainte s-o folosești: aduce ${esc(o.adus.join("; "))}.</p>`
      : ""
  }<h3 class="k">Încearc-o cu numerele unui client</h3><div class="soc-in">${box("a", o.a.scurt)}${box("b", o.b.scurt)}${box("pret", `Prețul tău${o.pret === "data" ? "" : `, ${SOC_PLATA[o.pret]}`}`, o.lei ? socScris(o.lei) : "")}</div><p class="warn" data-soc-err hidden>Nu citesc numărul ăsta. Scrie-l așa: 1.800 sau 12,50.</p>${o.unit ? `<p class="small">Prețul tău e pe ${esc(o.unit)}. Pune aici cât ar plăti clientul cu totul, altfel compari lucruri diferite.</p>` : ""}<div data-soc-omout aria-live="polite">${socOmProba(o, null, null, o.lei)}</div><h3 class="k">Când îi iese mai ieftin fără tine</h3>${copy(T[2], 2)}${
    o.ramane ? `<p><b>Ce nu intră în socoteală:</b> ${esc(hDot(o.ramane))}</p>` : ""
  }<details class="card more1"><summary>De ce să socotească el</summary><p>Prima cifră pe care o vede trage după ea ce i se pare mult sau puțin, când e din aceeași măsură cu prețul.${law ? ` E <a href="#lege-ancorare">legea „${esc(law.title)}”</a>: ${esc(hLawWord(law))}, iar la bani efectul e mai mic.` : ""}</p><p>Că o cifră pusă chiar de el convinge mai bine decât una pusă de tine e o idee din practică. N-am găsit un studiu pe vânzări care s-o măsoare.</p></details></div>`;
}
document.addEventListener("input", (e) => {
  const i = e.target.closest?.("input[data-soc-om]"),
    box = i?.closest("[data-soc]"),
    t = box && hTurnOf(box.dataset.soc),
    o = t?.treaba?.out?.om;
  if (!o) return;
  const V = Object.fromEntries(
      [...box.querySelectorAll("[data-soc-om]")].map((x) => [x.dataset.socOm, x.value.trim()]),
    ),
    bad = Object.values(V).some((x) => x && socNr(x) == null);
  i.setAttribute("aria-invalid", String(!!i.value.trim() && socNr(i.value) == null));
  box.querySelector("[data-soc-err]").hidden = !bad;
  if (!bad)
    box.querySelector("[data-soc-omout]").innerHTML = socOmProba(
      o,
      socNr(V.a),
      socNr(V.b),
      socNr(V.pret),
    );
});

/* ---------- ce e pentru treaba asta și ce nu ---------- */
/* „lasă-l să socotească el”, „cum îl fac să vadă cât pierde” */
const SOC_VREA_OM =
  /\b(?:sa|lasa l sa|lasa i sa) (?:isi |si )?socotea\w* (?:el|ea|ei|singur\w*|clientul|omul)\b|\b(?:el|clientul|omul|clientii) sa (?:isi |si )?socotea\w*\b|\bsocoteala (?:clientului|omului)\b|\b(?:clientul|omul) (?:sa )?(?:vada|afle|inteleaga) (?:singur )?cat (?:il |ii )?(?:costa|pierde|plateste)\b/;
/* întreabă de bani, nu de vorbe */
const SOC_INTREABA =
  /\bcastig(?:am)? ceva\b|\biese\b|\b(?:imi|ne|mi|mai|iti) (?:mai )?raman(?:e)?\b|\braman(?:e)? (?:ceva|la mine)\b|\bies (?:pe|in) (?:plus|minus|zero|profit|pierdere|castig)\b|\bpierd\b|\bmerita\b|\b(?:imi|ne|mi) (?:mai )?(?:convine|iese)\b|\bcat[ie]? (?:\w+ ){0,5}(?:in plus|imi trebuie|trebuie)\b|\bcat (?:imi|castig|pierd|pot|scot|mai)\b|\brentab\w*|\bse (?:plates\w*|scot|scoate|amortiz\w*)\b|\bsocote\w*|\bcalcul\w*|\bprofit\w*|\bmarj\w*/;
/* „ce ofertă să fac la bilete?”: vrea să aleagă cineva cu el; tabelul singur nu i-ar răspunde */
const SOC_CARE =
  /\bce (?:fel de )?(?:oferta|oferte|reducer\w*|promotie|promotii|pachet\w*) (?:sa|as|pot|imi|mi|ar|merge|dau|fac)\b/;
const socPentruSfat = (text) => {
  const d = SOC_CARE.test(simplu(text)) && socCiteste(text).d;
  /* a întrebat ce ofertă să facă; de TVA nu-l întreabă nimeni acum */
  return d && d.pret != null ? socTextOferta(d).replace(/\n[^\n]*\?$/, "") : "";
};
const SOC_PARERE =
  /\b(?:ce (?:zici|parere|crezi)|(?:e|ar fi) (?:o idee|bine|ok)|are rost|cum ti se pare|ma sfatui\w*)\b/;
/* un material de verificat, un text cerut sau un raport de reclame merg la treburile lor */
const SOC_NU =
  /\b(?:scrie|scrieti|scriu|fa mi|fami|genereaza|gandeste|idei|ideea|campanie|campanii|postare|postez|titlu\w*|anunt\w*|text\w*|clip\w*|slogan\w*|descriere\w*|mail\w*|verifica|analizeaza)\b/;
const SOC_VORBE =
  /^(?:\d+|lei|ron|euro|la|de|cu|pe|o|un|una|si|sau|sa|a|al|ai|as|in|din|mai|e|este|ok|bine|bun|bucati|bucata|produse|comenzi|comanda|peste|minim|reducere|reducerea|discount|transport\w*|livrar\w*|gratuit\w*|gratis|cumperi|cumpara|iei|platesti|primesti|doua|doi|trei|doilea|treia|jumatate|pret\w*|ofert\w*|dau|dam|dai|pun|fac|vreau|merita|suta|cadou|daca|mie|imi|convine|iese|castig|raman|ramane|ceva)$/;
function socCerut(text) {
  const t = String(text ?? ""),
    s = simplu(t);
  if (!t.trim() || t.length > SOC_LUNG || words(t).length > 90) return null;
  if (SOC_VREA_OM.test(s)) return { parte: "omul" };
  if (S.sample && SOC_CARE.test(s)) return null;
  if (!/\d|\bjumatate\b|\bgrati|\bgratuit/.test(simplu(hcVorbe(t))) || SOC_NU.test(s) || hAskNew(t))
    return null;
  const { d } = socCiteste(t);
  /* „cât pun pe reclamă, dacă îmi rămân 150 la o comandă?” e treaba celui care citește cifrele */
  if (!d || (hcLimpede(t) && !/\b(?:ma|ne) cost|\bingredient|\bmarfa\b|\bchiri/.test(s)))
    return null;
  const of = d.of.fel !== "fara",
    asks = SOC_INTREABA.test(s) || /\?\s*$/.test(t),
    /* „mă costă”, „ingredientele”, chiria: așa vorbește cel care vinde, nu reclama lui */
    his =
      d.cost != null || d.fix != null || d.com != null || (of && d.acum != null && d.serv === true);
  if (d.pret != null && his && (of || asks || words(t).length <= 30)) return { parte: "oferta" };
  if (d.pret != null && of && SOC_INTREABA.test(s)) return { parte: "oferta" };
  /* „10 lei reducere la 2 bucăți”, „transport gratuit peste 150?”: doar oferta, fără nume de marfă */
  if (of && words(t).length <= 12 && s.split(" ").every((w) => SOC_VORBE.test(w)))
    return { parte: "oferta" };
  return null;
}
/* „ce înseamnă 141?”, „200 de lei e mult?”, „am dat 200 pe reclamă” sunt întrebări sau povești, nu numere noi */
const SOC_ALTA =
  /\b(?:ce (?:inseamna|e|este|sunt|fac)|de unde|de ce|cum|cine|unde|cand|explica\w*|adica|e mult|e putin|e bine|e ok|stoc\w*|am (?:avut|facut|dat|primit|vandut)|(?:mai )?vand (?:si|mai)|mai vand)\b/;
/* un număr spus după întrebarea lui Nous sau „și dacă pun 10%?” schimbă doar ce spune */
function socUrmare(text, prev) {
  const s = simplu(text),
    out = prev.out;
  if (
    out?.parte !== "oferta" ||
    words(text).length > 25 ||
    SOC_NU.test(s) ||
    SOC_ALTA.test(s) ||
    hAskNew(text)
  )
    return null;
  const d = out.d,
    ask = socIntreaba(d),
    put = (x) => ({ parte: "oferta", d: socDate({ ...d, ...x, schimbat: true }) });
  if (ask?.k === "tva" || /\btva\b/.test(s)) {
    const c = SOC_ZI.tva.cote.find((x) => new RegExp(`\\b${x}\\b`).test(s));
    /* numai un „nu” sau un „da” întreg: „nu sunt bine” nu vorbește despre TVA */
    const zis = s
      .replace(/\b(?:platitor\w*|platesc|de tva|tva|la suta|\d+)\b/g, " ")
      .trim()
      .replace(/\s+/g, " ");
    if (
      /^(?:nu|nu sunt|n am|nu inca|inca nu|nu momentan|nu suntem|nu platim)$/.test(zis) &&
      !/\d/.test(s)
    )
      return put({ tva: 0 });
    if (/^(?:da|sunt|da sunt|suntem|da suntem|da cu)$/.test(zis))
      return put({ tva: c ?? SOC_ZI.tva.cote[0] });
    if (/\btva\b/.test(s) && c) return put({ tva: c });
  }
  /* „și la ramburs?”, „și pe WhatsApp?” */
  const alt = [
    ["ramburs", /\bramburs/],
    ["mesaje", /\bsms|\bwhats ?app/],
    ["reclama", /\breclam/],
  ].find(([, re]) => re.test(s))?.[0];
  if (alt && !/\d/.test(s) && words(text).length <= 5) return put({ cere: alt });
  const nums = [...hcVorbe(text).matchAll(/\d[\d.,]*/g)].map((m) =>
    socNr(m[0].replace(/[.,]$/, "")),
  );
  if (!nums.length && !/\bjumatate\b|\bgratis\b|\bgratuit/.test(s)) return null;
  /* doar numărul, eventual cu „vreo” și „lei” */
  const bare =
    /^(?:(?:cam|vreo|pe la|aproximativ|cu|la|e|este|pun|dau|ma|imi|costa|vine|platesc|bucata|o|una|si|de|lei|ron|euro|bani|\d+) ?)+$/.test(
      s,
    );
  if (bare && ask && nums.length === 1 && ask.k in SOC_CAMP) return put({ [ask.k]: nums[0] });
  if (bare && ask?.k === "pretcost" && nums.length === 2)
    return put({ pret: nums[0], cost: nums[1] });
  /* un număr gol, când n-am întrebat de niciun număr, nu se ghicește */
  if (/^[\d ]+(?:lei|ron)?$/.test(s)) return null;
  /* altfel, ce se recunoaște din vorbe intră peste ce era; un preț singur, lângă altul știut, e prețul nou */
  const { d: N, ghicit } = socCiteste(text);
  if (!N) {
    /* „și cu livrare gratuită?” se pune peste oferta de acum */
    if (!/\b(?:livr|transport)\w* gratuit|\bgratuit\w* (?:la )?(?:livr|transport)/.test(s))
      return null;
    return put({ of: d.of.fel === "fara" ? { fel: "livrare" } : { ...d.of, grat: true } });
  }
  /* un preț doar bănuit, fără nicio vorbă care să-l arate, nu schimbă socoteala */
  if (ghicit) delete N.pret;
  const x = {};
  for (const k of [...Object.keys(SOC_CAMP), "client", "costTva", "colet", "haine", "serv"])
    if (N[k] != null) x[k] = N[k];
  if (N.acum != null) Object.assign(x, { num: N.num, pe: N.pe });
  if (N.tva != null) x.tva = N.tva;
  if (N.of.fel !== "fara" && socPlin(N.of)) x.of = N.of;
  else if (x.pret != null && d.pret != null && x.cost == null) {
    x.of = { fel: "pret", x: x.pret };
    delete x.pret;
  }
  if (N.cere !== "oferta") x.cere = N.cere;
  return Object.keys(x).some((k) => !["colet", "haine", "serv"].includes(k)) ? put(x) : null;
}
/* textul despre afacere, fără cererea pentru Nous */
const socAfacere = (text) =>
  String(text ?? "")
    .replace(/^[^:\n]{0,70}\bsocoteasc[ăa][^:\n]{0,30}:\s*/iu, "")
    .trim();
async function socFace(t, want, { say, ask }) {
  if (want.parte === "omul") {
    const text = want.text || socAfacere(t.om),
      before = want.text ? "" : hBefore(hSaidBefore(t, 2), 4, 900),
      own = [
        t.om,
        text,
        ...hPrev(t)
          .slice(-3)
          .map((m) => m.om || ""),
      ].join("\n"),
      sums = hCampSume(text).filter((x) => !x.cost),
      unit = socUnit(text),
      price = {
        lei: sums.length === 1 && !unit ? sums[0].n : null,
        mon: sums[0]?.euro ? "euro" : "lei",
        ...(unit ? { unit } : {}),
      };
    if (!S.sample) return { parte: "omul", om: { ...SOC_OM_GENERAL, ...price } };
    say("Caut două întrebări la care clientul tău știe răspunsul…");
    const o = socOmCiteste(
      await ask(
        socOmPrompt(text, { before, despre: euPrompt(text, ["pret-oferta", "pagina-acasa"], 4) }),
      ),
      own,
    );
    return o ? { parte: "omul", om: { ...o, ...price } } : null;
  }
  if (want.d) return { parte: "oferta", d: socDate(want.d) };
  const own = socCiteste(t.om);
  let d = own.sigur ? own.d : null;
  if (!d && S.sample) {
    say("Citesc numerele…");
    try {
      d = socDinAI(
        await ask(socCitPrompt(t.om, hBefore(hSaidBefore(t, 2), 4, 600))),
        `${t.om}\n${hPrev(t)
          .slice(-2)
          .map((m) => m.om || "")
          .join("\n")}`,
      );
    } catch (err) {
      if (err?.code === "cancelled" || hSaidDanger(err?.text) || !own.d) throw err;
      t.nota = `AI-ul n-a putut citi mesajul (${errMsg(err)}). Am citit numerele singur: verifică-le mai jos.`;
    }
  }
  if (!d && own.gone.length)
    t.nota = `N-am știut ce e cu ${own.gone.slice(0, 3).join(", ")}. Verifică numerele din căsuțe.`;
  d ||= own.d;
  return d ? { parte: "oferta", d } : null;
}
hTreaba("socoteala", {
  nume: "o socoteală",
  gata: "Socoteala e gata.",
  alege: `când întreabă dacă o ofertă, o reducere, livrarea gratuită, rambursul sau un preț îi lasă bani ori câte vânzări în plus îi trebuie („mă costă 14, vând cu 45, pun 20%?”): "ce": „oferta”; când vrea ca clientul să-și socotească singur cât îl costă necazul, lângă preț: "ce": „omul”.`,
  vrea(v, text) {
    if (!v) return socCerut(text);
    const ce = simplu(v.ce);
    if (ce === "omul") return { parte: "omul" };
    const { d } = (ce === "oferta" && socCiteste(text)) || {};
    /* „vreau să dau 10% la cine sună, ce zici?”, fără niciun preț: vrea o părere, nu un tabel gol */
    return d &&
      !SOC_CARE.test(simplu(text)) &&
      !(d.pret == null && d.cost == null && SOC_PARERE.test(simplu(text)))
      ? { parte: "oferta" }
      : null;
  },
  limpede: (text) => !!socCerut(text),
  direct: true,
  fara: true,
  urmare: socUrmare,
  face: socFace,
  arata: (o, want, t) => (o.parte === "omul" ? socArataOm(o.om, t) : socArataOferta(o.d, t)),
  text: (o) =>
    o.parte === "omul"
      ? ["Întrebările pentru client:", "După ce spune suma:", "Când îi iese mai ieftin fără el:"]
          .map((x, i) => `${x}\n[[[${socOmTexte(o.om)[i]}\n]]]`)
          .join("\n")
      : socTextOferta(o.d),
  citeste(o) {
    if (o?.parte === "oferta") {
      const d = isObj(o.d) && socDate(o.d);
      return d && (d.pret != null || d.cost != null || d.of.fel !== "fara")
        ? { parte: "oferta", d }
        : null;
    }
    if (o?.parte !== "omul" || !isObj(o.om)) return null;
    /* numerele din text au fost verificate când s-a scris; aici rămân cum sunt */
    const text = JSON.stringify(o.om),
      om = socOmCiteste(o.om, text);
    return (
      om && {
        parte: "omul",
        om: {
          ...om,
          adus: (Array.isArray(o.om.adus) ? o.om.adus : [])
            .map((x) => hStr(x, 160))
            .filter(Boolean)
            .slice(0, 3),
          lei: typeof o.om.lei === "number" && o.om.lei > 0 && o.om.lei < 1e8 ? o.om.lei : null,
          mon: o.om.mon === "euro" ? "euro" : "lei",
          ...(SOC_UNIT.some(([u]) => u === o.om.unit) ? { unit: o.om.unit } : {}),
          ...(o.om.general === true ? { general: true } : {}),
        },
      }
    );
  },
  din(src, b) {
    const d = src.treaba?.fel === "socoteala" ? src.treaba.out.d : null;
    if (b?.dataset?.v !== "omul" || !d?.ce) return null;
    const text = `Vând ${d.ce}${d.pret ? ` cu ${socBani(d.pret, d.mon)}` : ""}.`;
    return { om: `Lasă-l să socotească el: ${text}`, want: { parte: "omul", text } };
  },
});
