/* ---------- o campanie mică, dintr-o singură ofertă ---------- */
/* Omul spune o dată ce vinde. Pagina socotește unde ajung banii, numără semnele și compară prețul; AI-ul scrie trei idei, un
   cumpărător închipuit alege orb, iar câștigătoarea se spune la fel peste tot: în reclamă, pe pagină, în postări, pe afiș. */
/* Pragurile platformelor stau într-un singur loc, la cifre (HC_PRAG); aici e doar ce ține de o campanie. „minim” și „doua” sunt
   sfatul nostru, nu o regulă, iar pagina o spune. Sumele sunt în lei; cele scrise în dolari sunt rotunjite. */
const cBANI = {
  citit: HC_PRAG.meta.citit,
  /* doar ca o sumă în euro să se poată compara cu pragurile */
  euro: 5,
  /* zile într-o lună, așa cum socotește Google */
  luna: HC_PRAG.google.zileLuna,
  /* sub atât pe zi, o reclamă plătită e văzută de prea puțini ca să afli ceva */
  minim: 20,
  /* de la atât pe zi merită două locuri deodată */
  doua: 100,
  meta: { saptamana: HC_PRAG.meta.saptamana, zile: 7 },
  google: { judeci: HC_PRAG.google.rezultate },
  /* Performance Max: judeci după două săptămâni; „zi” e tot sfatul nostru */
  pmax: { zile: 14, zi: 50 },
  demand: { ori: HC_PRAG.demand.ori },
  /* pe TikTok bugetul se crește cu cel mult 30% o dată */
  tiktok: {
    zi: HC_PRAG.tiktok.dolari * HC_DOLAR.lei,
    dolari: HC_PRAG.tiktok.dolari,
    zile: HC_PRAG.tiktok.zile,
    judeci: HC_PRAG.tiktok.rezultate,
    creste: 30,
  },
};
const H_CAMP_LOC = {
  meta: "Facebook și Instagram",
  google: "căutarea Google",
  pmax: "Google Performance Max",
  demand: "YouTube și Gmail, prin Google",
  tiktok: "TikTok",
};
/* cât încape: la Google e limită, la Facebook și TikTok e cât se vede sau cât recomandă platforma */
const H_CAMP_MAX = {
  meta: { text: 150, titlu: 27 },
  tiktok: { text: 100 },
  pmax: { scurt: 15, lung: 90 },
  demand: { titlu: 40 },
};
const hCampLei = (n) =>
  `${hnRo(n, n < 10 ? 2 : 0)} ${n === 1 ? "leu" : `${n < 10 && n % 1 ? "" : de(n)}lei`}`;

/* ---------- ce a cerut omul ---------- */
const H_CAMP_CERE =
  /^(?:(?:salut|buna|buna ziua|hei|nous|te rog|hai|si|ok|acum|deci) )*(?:(?:vreau|vr|vrem|as vrea|am vrea|as dori|am dori|doresc|dorim|am nevoie|avem nevoie|as avea nevoie|imi trebuie|ne trebuie|mi ar trebui|trebuie|ajuta ma)(?: (?:si|eu|noi|urgent|repede|cu|de|sa|imi|mi|ne|fac|facem|faci|faceti|pornesc|pornim|incep|incepem))*|(?:poti sa |ai putea sa )?(?:(?:i?mi|ne) )?(?:fa|fami|faci|faceti|scrie|scrii|pregateste|pregatesti|gandeste|construieste|creeaza|da|dai)(?: (?:mi|ne|si|te rog))*) (?:o )?(?:mini |mica )?(?:campanie|reclama intreaga)\b/;
/* campaniile care nu vând ceva și cele de mesaje: acolo se răspunde sau se scriu mesajele */
const H_CAMP_ALTA =
  /\bcampani[ei]\w* (?:(?:\w+ )?(?:electoral|politic|umanitar|caritabil|sociala\b)|impotriva|anti(?: |fumat|drog|violenta|bullying|coruptie)|de (?:vaccin|dona[tr]|str[ai]ng|strans|informare|constient)|(?:de|pe|prin) (?:e ?mail|mail|sms|whatsapp))/;
/* „vreau să fac o campanie, merită?” e o întrebare; ce vrea omul hotărăște atunci Claude */
const H_CAMP_INTREABA =
  /\b(?:cat (?:m ar |ma |m |ne |ar )?cost[ae]|merita|ce (?:zici|zi[cg]eti|parere|crezi)|e bine|de unde (?:sa )?incep|cum (?:sa )?(?:fac|procedez|incep)|ce buget|cati bani)\b[^.!\n]*\?/;
/* „fă-mi o campanie pentru…”, în orice propoziție; „idei de campanie” și „cum fac o campanie?” cer altceva */
const hCampLimpede = (text) =>
  words(String(text ?? "")).length <= 400 &&
  !H_CAMP_INTREABA.test(foldA(text)) &&
  !H_CAMP_ALTA.test(simplu(text)) &&
  String(text ?? "")
    /* „vând lumânări, 45 de lei, fă-mi o campanie”: cererea poate sta și după virgulă */
    .split(/(?<=[.!?…])\s+|\n+|,\s+/)
    .some((s) => {
      const f = simplu(s);
      return H_CAMP_CERE.test(f) && !/\bide(?:e|i|ea|ile)\b/.test(f);
    });
/* „antrenamentele sunt gratuite”: nu mai întreabă cât costă; „doar pe gratis” e despre reclamă */
const H_CAMP_GRATIS =
  /^(?:gratuit|gratis|moca)|(?<!\b(?:doar|numai|totul|pe|livrar\w*|transport\w*|parcar\w*|constatar\w*|diagnostic\w*|deplasar\w*|montaj\w*|estimar\w*|evaluar\w*|masurator\w*|retur\w*|ambalar\w*|degustar\w*|consult\w*) (?:e |este |sunt )?)\bgratuit/;
const H_CAMP_SUMA =
  /((?<![\d.,])[1-9]\d{0,2}(?: \d{3})+(?!\d)|\d[\d.,]*)\s*(?:de\s+)?(mii\s+(?:de\s+)?)?(lei|ron|euro|eur|€)(?![a-z])/g;
const H_CAMP_PE = { zi: "zi", zile: "zi", zilnic: "zi", sapt: "saptamana", lun: "luna" };
const hCampPe = (t) => {
  const m =
    /^\s*(?:(?:pe|\/|la|in fiecare|intr-o)\s*(zi|sapt|lun)|(zi)lnic|(lun)ar|(sapt)amanal)/.exec(t);
  return m ? H_CAMP_PE[m[1] || m[2] || m[3] || m[4]] : "";
};
/* Toate sumele din text, cu ce e lângă ele: banii de reclamă au „am”, „buget” sau „pentru reclame” lipit de ei, prețul nu. */
function hCampSume(text) {
  const f = foldA(text);
  return [...f.matchAll(H_CAMP_SUMA)]
    .map((m) => {
      /* „bugetul e 50-70 de lei pe zi”: cifra de dinainte ține de aceeași sumă */
      const before = f
          .slice(Math.max(0, m.index - 34), m.index)
          .replace(/\d[\d.,]*\s*(?:-|–|sau|pana la)\s*$/, ""),
        after = f.slice(m.index + m[0].length, m.index + m[0].length + 60),
        pe = hCampPe(after),
        own =
          /(?:\bbuget\w*|\bcheltui\w*|\bbag\b|\binvest\w*|\bdispun\w*|\bbani de reclam\w*)[^.;\n\d]{0,24}$/.test(
            before,
          ) ||
          /\b(?:am|avem|pun|punem|dau|dam|maxim|cel mult)\s+(?:(?:cam|vreo|doar|numai|un|vreun|maxim|cel mult|mai mult|si|de|pus|strans|economisit|deoparte)\s+)*$/.test(
            before,
          ) ||
          /^[^.;,\n]{0,24}\b(?:pentru|pt|ptr|de|in|pe)\s+(?:o\s+)?(?:reclam|promov|facebook|fb|google|insta|tiktok|campani|publicit)/.test(
            after,
          );
      return {
        n: (moneyNum(m[1]) || 0) * (m[2] ? 1000 : 1),
        euro: /^e|€/.test(m[3]),
        pe,
        /* „am un abonament de 150 de lei pe lună” e un preț; „am 600 de lei pe lună” sunt banii lui */
        al_lui: own,
        cost: /(?:comand|client|programar)\w*[^.;\n\d]{0,30}(?:cost|dau|plat|maxim|cel mult)[^.;\n\d]{0,16}$/.test(
          before,
        ),
        raman: /\b(?:raman|ramane|castig|profit|adaos)\w*[^.;\n\d]{0,30}$/.test(before),
        /* „mă costă 14 lei una” e ce dă el pe marfă; „livrarea mă costă 9 lei” nu e nici marfă, nici preț */
        da_el: /\b(?:ma|ne) (?:cost\w*|tin(?:e|ea)?\b)[^.;,\n\d]{0,24}$/.test(before),
        drum: /\b(?:livr|curier|transport|ambala|chiri|reclam)\w*[^.;,\n\d]{0,24}$/.test(before),
      };
    })
    .filter((x) => x.n > 0);
}
const H_CAMP_FARA =
  /\b(?:n am|nu am|nu avem|n avem|fara|zero|nu vreau sa (?:dau|platesc|bag)) (?:\w+ ){0,2}?(?:bani|buget|un ban|niciun ban|niciun leu|reclama platita)\b|\b0 (?:lei|ron)\b|\b(?:doar|numai|totul) (?:pe )?(?:gratis|gratuit|moca)\b/;
/* { n, euro, pe }: banii de reclamă, din vorbele omului; n = 0 când spune că n-are; null când nu spune nimic */
function hCampBani(text) {
  const x = hCampSume(text).find((s) => s.al_lui && !s.cost && !s.raman);
  if (x) return { n: x.n, euro: x.euro, pe: x.pe || "total" };
  return H_CAMP_FARA.test(simplu(text)) ? { n: 0, euro: false, pe: "total" } : null;
}
/* cu cine compară: cifrele care chiar sunt în ce a scris omul */
const hCampAre = (said, own) => {
  const have = new Set([...adDigits(own).map((x) => x.v), ...numVals(own)]),
    D = adDigits(said).map((x) => x.v);
  return D.length > 0 && D.every((x) => have.has(x));
};
/* „vreau o campanie pentru meniul de prânz, 35 de lei”: ce vinde, când nu e Claude să spună */
function hCampCe(text) {
  const t = String(text ?? "")
      .replace(/\s+/g, " ")
      .replace(/(?<!\p{L})(?:pt|ptr)\.?(?!\p{L})/giu, "pentru"),
    m =
      /\bcampanie\b[^.!?]{0,20}?\b(?:pentru|la|despre)\s+([^,.;:!?\d]{3,80})/iu.exec(t) ||
      /\b(?:v[âa]nd(?:em)?|ofer(?:im)?|fac(?:em)?|avem|am)\s+(?!pus\b|bani\b|buget|deoparte\b|str[âa]ns\b|nevoie\b)([^,.;:!?\d]{3,80})/iu.exec(
        t,
      );
  return m
    ? cut(
        m[1]
          .replace(/^(?:un|o) /iu, "")
          .replace(/\s+(?:la|de|cu|pe|[îi]n|din|cost[ăa]|pentru)\s*$/iu, ""),
        80,
      )
    : "";
}
const H_CAMP_STR = ["ce", "cui", "pret", "pana", "bani", "cost", "unde", "pagina"];
function hCampWant(v, text) {
  const x = isObj(v) ? v : {},
    str = (k, n = 160) => cut(txtOf(x[k]) || (typeof x[k] === "number" ? String(x[k]) : ""), n),
    clear = hCampLimpede(text);
  if (
    (!str("ce") && !clear) ||
    H_CAMP_ALTA.test(simplu(text)) ||
    H_CAMP_NICIUNA.test(simplu(`${str("ce")} ${hCampCe(text)}`))
  )
    return null;
  return {
    ...Object.fromEntries(H_CAMP_STR.map((k) => [k, str(k)])),
    ce: str("ce", 100) || hCampCe(text),
  };
}
/* „5 zile”, „o zi” și, în propoziție, „în 5 zile”, „într-o zi” */
const hCampZile = (n) => adN(n, "o zi", "zile");
const hCampIn = (n) => (n === 1 ? "într-o zi" : `în ${hCampZile(n)}`);
/* ziua până la care ține oferta sau în care e evenimentul: „până vineri”, „15 ianuarie”, „sfârșitul lunii” */
function hCampZi(said, la) {
  const f = simplu(said),
    now = new Date(la || Date.now()),
    day = (d) => new Date(now.getFullYear(), now.getMonth(), now.getDate() + d),
    out = (d) => {
      const zile = Math.round((d - day(0)) / 864e5);
      return zile >= 0 && zile <= 200
        ? { zi: `${d.getDate()} ${H_LUNA[d.getMonth()]}`, zile }
        : null;
    };
  if (!f) return null;
  const m = new RegExp(
      `\\b(\\d{1,2}) (${H_LUNA.map((x) => x.slice(0, 3)).join("|")}|noi)[a-z]*\\b`,
    ).exec(f),
    w = ["duminic", "luni", "marti", "miercuri", "joi", "vineri", "sambat"].findIndex((x) =>
      /* „3 luni” și „în martie” nu sunt zile */
      new RegExp(
        `(?<!\\b(?:\\d+|o|doua|trei|patru|cinci|sase|cateva|multe|de) )\\b${x}(?!e\\b| de zile\\b)`,
      ).test(f),
    ),
    /* „sâmbătă la 19.10” și „ora 18.05” spun ora, nu data */
    n = m || w >= 0 ? null : /(?<!\b(?:ora|orele)\s)\b(\d{1,2})[./](\d{1,2})\b/i.exec(said);
  if (m || n) {
    const month = m
        ? m[2] === "noi"
          ? 10
          : H_LUNA.findIndex((x) => x.startsWith(m[2]))
        : +n[2] - 1,
      date = +(m || n)[1];
    if (month < 0 || month > 11 || date < 1 || date > 31) return null;
    const d = new Date(now.getFullYear(), month, date);
    if (d < day(0)) d.setFullYear(d.getFullYear() + 1);
    /* 31 februarie nu e o zi: mai bine nespus decât „3 martie” */
    return d.getDate() === date ? out(d) : null;
  }
  if (/\b(?:azi|astazi)\b/.test(f)) return out(day(0));
  if (/\bmaine\b/.test(f)) return out(day(1));
  if (/\bsfarsitul lunii\b|\b(?:toata )?luna asta\b/.test(f))
    return out(new Date(now.getFullYear(), now.getMonth() + 1, 0));
  const want = w >= 0 ? w : /\bweekend/.test(f) ? 6 : /\bsaptamana asta\b/.test(f) ? 0 : -1;
  if (want < 0) return null;
  /* „în fiecare vineri” nu se termină */
  if (/\b(?:fiecare|de luni pana|luni vineri|program)\b/.test(f)) return null;
  /* „joi, vineri și sâmbătă, 8–14” e un program */
  if (new Set(f.match(/\b(?:duminic|luni|marti|miercuri|joi|vineri|sambat)/g)).size > 1)
    return null;
  return out(day((want - now.getDay() + 7) % 7 || 7));
}
/* „120 ron” și „120 lei” se scriu la fel peste tot: „120 de lei” */
const hCampCuLei = (t) =>
  t.replace(/(\d[\d.,]*)\s*(?:de\s+)?(?:lei|ron)(?!\p{L})/giu, (_, x) => {
    const n = moneyNum(x);
    return `${x} ${n % 1 ? "" : de(n)}lei`;
  });
/* oferta, cu fiecare cifră luată din ce a scris omul; la = când a scris */
/* text = ultimul mesaj, care le corectează pe cele dinainte; toate = tot ce a spus despre campania asta */
function hCampOferta(want, own, la, text = own, toate = text) {
  const S1 = [...hCampSume(text), ...hCampSume(toate)],
    said = (k) => (want[k] && hCampAre(want[k], own) ? want[k] : ""),
    bani =
      hCampBani(text) ||
      (said("bani") ? hCampBani(`am ${said("bani")} pentru reclame`) : null) ||
      hCampBani(toate),
    /* „40 de lei pe zi”, răspuns la „câți bani ai?”, nu e prețul */
    price = S1.find((x) => !x.al_lui && !x.cost && !x.raman && !x.da_el && x.n !== bani?.n),
    pret =
      hCampCuLei(said("pret")) ||
      (H_CAMP_GRATIS.test(simplu(`${want.pret} ${price ? "" : toate}`)) ? "gratuit" : "") ||
      (price ? `${hnRo(price.n, 2)} ${price.euro ? "euro" : `${de(price.n)}lei`}` : ""),
    one = hCampSume(pret)[0],
    nr = one || { n: adDigits(pret)[0]?.v || 0, euro: false },
    cost = moneyIn(said("cost"))[0] || S1.find((x) => x.cost)?.n || 0,
    curs = (x) => x.n * (x.euro ? cBANI.euro : 1),
    bani2 = (n) => Math.round(n * 100) / 100,
    pretLei = curs(nr),
    da = S1.find((x) => x.da_el && !x.drum),
    marfa = da && !/^gratuit/.test(pret) && curs(da) < pretLei ? bani2(curs(da)) : 0,
    /* cât îi rămâne la una: a spus-o el sau iese din preț și din cât îl costă */
    raman = S1.find((x) => x.raman)?.n || (marfa ? bani2(pretLei - marfa) : 0),
    f = simplu(toate),
    event =
      /\b(?:concert\w*|spectacol\w*|meci\w*|targ(?:ul|uri|urile)?|festival\w*|petrecere\w*|(?<!de )bal(?:ul)?|cros(?:ul)?|lansare\w*)\b/.test(
        f,
      ) && !/\btargu(?:l)? (?:mures|jiu|neamt|frumos|ocna|secuiesc|carbunesti|lapus)\b/.test(f),
    /* „duminica dimineața” e un program, nu un termen: o zi a săptămânii contează lângă „până”, „asta” sau un eveniment */
    fix =
      event ||
      /\d{1,2}[./]\d{1,2}/.test(want.pana) ||
      /\b(?:pana|asta|aceasta|viitoare|care vine|azi|maine|sfarsitul)\b|\d (?:ian|feb|mar|apr|mai|iun|iul|aug|sep|oct|noi|dec)/.test(
        simplu(want.pana),
      ),
    end =
      (fix && hCampZi(want.pana, la)) ||
      (event && hCampZi(toate, la)) ||
      hCampZi(
        /(?<!\p{L}(?:uni|ar[țt]i|iercuri|oi|ineri|[âa]mb[ăa]t[ăa]|uminic[ăa])\s)\bp[âa]n[ăa] (?!acum|la urm)(?:[^,.;\n]|(?<=\d)\.(?=\d)){3,30}/iu.exec(
          toate,
        )?.[0],
        la,
      );
  return {
    ce: want.ce,
    cui: want.cui,
    pret,
    pretNr: nr.n || 0,
    pretLei,
    marfa: S1.some((x) => x.raman) ? 0 : marfa,
    bani,
    cost,
    raman,
    pana: end ? want.pana || end.zi : "",
    ziua: end?.zi || "",
    zile: end?.zile ?? null,
    pagina: want.pagina,
    loc: want.unde,
    cum: "",
    unde: "",
  };
}

/* ---------- unde se duc banii: socoteala o face pagina ---------- */
/* Fără Claude, felul în care se cumpără se vede din vorbe; altfel îl spune prima cerere. */
const H_CAMP_CAUTA =
  /\b(?:dentist\w*|stomatolog\w*|implant\w*|vulcaniz\w*|anvelop\w*|cauciucur\w*|instalat\w*|electrician\w*|service\w*|repar\w*|avocat\w*|notar\w*|contabil\w*|cabinet\w*|clinic\w*|medic\w*|veterinar\w*|mutar\w*|transport\w*|desfund\w*|curat(?:at|enie)\w*|meditat\w*|zugrav\w*|acoperis\w*|centrala|termopan\w*|asigurar\w*|croitor\w*|tractar\w*|itp|chirie|inchiri\w*)\b/;
const H_CAMP_CURIER =
  /\b(?:livr\w*|curier\w*|colet\w*|oriunde|toata tara|online|magazin online|site)\b/;
const hCampCum = (text) => (H_CAMP_CAUTA.test(simplu(text)) ? "cauta" : "vede");
const hCampUnde = (text) =>
  H_CAMP_CURIER.test(simplu(text).replace(H_CAMP_FARA_SITE, " ")) ? "curier" : "aproape";
/* „am și pagina de Facebook” spune ce are, nu unde vrea reclama */
const H_CAMP_ARE =
  /\b(?:pagin\w*|cont\w*|grup\w*|urmaritori|postez|postat|profil\w*|recenzii\w*|stele|scri\w*|gasi\w*|gasesc\w*) (?:\w+ ){0,3}?(?:tik ?tok|youtube|google|facebook|fb|insta(?:gram)?)\b/g;
/* o reclamă pe Google deschide o pagină: fără site, banii merg unde omul poate scrie sau suna direct */
const H_CAMP_FARA_SITE =
  /\b(?:nu am|n am|nu avem|n avem|fara) (?:inca |nici |niciun |nicio |un |o )*(?:site|website|pagina (?:web|de internet)|magazin online)\b/;
const H_CAMP_NUMIT = [
  ["tiktok", /\btik ?tok\b/],
  ["demand", /\byoutube\b/],
  ["google", /\bgoogle\b/],
  ["meta", /\b(?:facebook|fb|insta|instagram)\b/],
];
/* La tutun și țigări electronice legea oprește orice promovare pe internet, și postările: nu se face o campanie, se răspunde. */
const H_CAMP_NICIUNA =
  /\b(?:tutun\w*|tigar\w*|tigari\w*|vape\w*|vaping|nicotin\w*|iqos|narghilea\w*|snus)\b/;
/* Produsele la care hotărăște întâi regula, nu bugetul. Un rând fiecare, cu ce se face în loc; primul true = fără reclamă
   plătită, al doilea = e o angajare, deci suma e un salariu, nu un preț. */
const H_CAMP_REGULI = [
  [
    /\b(?:pariuri\w*|cazino\w*|pacanele|jocuri de noroc|ruleta)\b/,
    true,
    "La jocuri de noroc, reclama cere licență și aprobarea platformei: întâi actele, apoi banii.",
  ],
  [
    /\b(?:alegeri\w*|candid(?:ez|eaza)|candidat(?:ul|a)? (?:la|independent)|partid(?:ul|ului|e politice)?|electoral\w*|votati?|votez)\b/,
    true,
    "Meta și Google nu mai primesc reclame politice în Uniunea Europeană. Postările neplătite rămân.",
  ],
  [
    /\b(?:tuica|palinca|vodca|whisky|rachiu|gin|lichior\w*|spirtoas\w*)\b/,
    true,
    "La băuturi tari nu porni reclame plătite pe internet. Pe pagina ta arată locul și omul care le face, pentru adulți, și întreabă un avocat ce ai voie.",
  ],
  [
    /\b(?:vinuri\w*|vinului?|vin (?:alb|rosu|roze|sec|demisec|dulce|spumant|fiert|de (?:casa|tara|masa))|(?:sticl\w*|pahar\w*|litr\w*|degustar\w*) (?:de )?vin|bere|berea|berar\w*|crama|cocktail\w*)\b/,
    false,
    "La vin și bere, arată reclama numai celor peste 18 ani și vorbește despre gust și loc.",
  ],
  [
    /\b(?:supliment\w*|vitamin\w*|slabit\w*|slabire\w*|detox\w*)\b/,
    false,
    "La suplimente și slăbit, arată reclama numai celor peste 18 ani și nu promite sănătate sau kilograme.",
  ],
  [
    /\b(?:angajez|angajam|angajeaza|angajar\w*|(?:caut|cautam|recrutez|recrutam) (?:un |o |doi |doua |trei )?(?:angajat|coleg|om de)\w*|job\w*|post(?:ul|uri)? (?:vacant|de (?:munca|sofer|vanzator|bucatar|ospatar))\w*|caut (?:un |o )?(?:ospatar|bucatar|vanzator|sofer|muncitor)\w*)\b/,
    false,
    "Anunțul de angajare se declară la Meta la „categorii speciale” și se scrie fără vârstă și fără „tânăr” sau „tânără”.",
    true,
  ],
  [
    /\b(?:(?<!card(?:ul)? de )credit(?:e|ul|ele)?|imprumut\w*|(?:vand|vindem|vanzare|inchiri\w*|cumpar) (?:\w+ ){0,3}?(?:garsonier|apartament|cas[ae]|teren|locuint)\w*|(?:garsonier|apartament|cas[ae]|teren|locuint)\w* (?:\w+ ){0,3}?(?:de vanzare|de inchiriat|de vandut)|chiria?e?)\b/,
    false,
    "Reclama pentru credite și locuințe se declară la Meta la „categorii speciale”: acolo nu mai alegi vârsta sau sexul.",
  ],
  [
    /\b(?:dentist\w*|stomatolog\w*|implant\w*|estetic\w*|botox|acid hialuronic|epilar\w*|cosmetic\w*|dermatolog\w*)\b/,
    false,
    "Lasă deoparte pozele „înainte și după”: TikTok și Google le resping. Arată cabinetul, omul care lucrează și cum decurge.",
  ],
];
/* pe WhatsApp Business nu se vând alcool, medicamente și animale vii: mesajul pleacă pe e-mail */
const H_CAMP_NU_WA =
  /\b(?:tuica|palinca|vodca|whisky|rachiu|gin|lichior\w*|spirtoas\w*|vinuri\w*|vinului?|bere|berea|medicament\w*|catelus\w*|catei|pisoi\w*|animale)\b/;
/* „vin cei de la birouri” nu e despre vin, dar „vin de casă”, în numele lucrului, da */
const hCampFaraWa = (out) =>
  H_CAMP_NU_WA.test(simplu(`${out.oferta.ce} ${out.zis}`)) || /\bvin\b/.test(simplu(out.oferta.ce));
const hCampReguli = (text) => {
  const f = simplu(text),
    [, stop, say, job = false] = H_CAMP_REGULI.find(([re]) => re.test(f)) || [];
  return say ? { stop, say, job } : null;
};
/* Unde merg banii și de ce, din oferta citită. Nu ghicește vânzări: spune cât ajunge pe zi, de câte vânzări ai nevoie ca să-i
   scoți și ce cere fiecare platformă. */
function hCampPlan(o, text = "") {
  const C = cBANI,
    f = simplu(text).replace(H_CAMP_ARE, " "),
    noSite = !o.pagina && H_CAMP_FARA_SITE.test(f),
    R = hCampReguli(`${o.ce} ${text}`),
    named = H_CAMP_NUMIT.filter(([, re]) => re.test(f)).map(([k]) => k),
    P = {
      reguli: R?.say || "",
      job: !!R?.job,
      faraSite: false,
      locuri: [],
      total: 0,
      zi: 0,
      zile: 0,
      de: [],
      strans: false,
    },
    B = o.bani;
  if (R?.stop) return { ...P, fel: "oprit" };
  if (!B) P.fel = "necunoscut";
  else if (!B.n) return { ...P, fel: "gratis" };
  const lei = B ? B.n * (B.euro ? C.euro : 1) : 0,
    /* o sumă dată o singură dată ajunge până la capătul ofertei, și când e peste o lună */
    limit = o.zile != null && (o.zile < 31 || B?.pe === "total") ? Math.max(o.zile, 1) : 0;
  P.total =
    B?.pe === "zi"
      ? lei * (limit || C.luna)
      : B?.pe === "saptamana"
        ? (lei * (limit || C.luna)) / 7
        : lei;
  if (B?.pe === "zi") P.zi = lei;
  else if (B) P.zi = P.total / (limit || C.luna);
  P.zile = limit || Math.round(C.luna);
  if (B && Math.round(P.zi) < C.minim) {
    const days = Math.floor(P.total / C.minim);
    if (days < 3) return { ...P, fel: "putini" };
    Object.assign(P, { zile: days, zi: P.total / days, strans: true });
  }
  const first =
      named.includes("tiktok") && named.length === 1 && P.zi >= C.tiktok.zi
        ? "tiktok"
        : named.length === 1 && ["google", "meta"].includes(named[0])
          ? named[0]
          : o.cum === "cauta" && !noSite
            ? "google"
            : "meta",
    cost = o.cost || o.pretLei,
    /* în mai puțin de o săptămână nu apuci să înveți nimic din două locuri */
    two = !!B && P.zile >= 7 && P.zi >= (first === "tiktok" ? C.tiktok.zi * 1.5 : C.doua),
    /* Demand Gen cere pe zi de zece ori cât dai pe o comandă; Performance Max are rost când vinzi pe site, cu curier */
    second = !two
      ? ""
      : first !== "tiktok" && named.includes("tiktok") && P.zi / 3 >= C.tiktok.zi
        ? "tiktok"
        : cost && o.unde === "curier" && named.includes("demand") && P.zi / 3 >= C.demand.ori * cost
          ? "demand"
          : first === "meta"
            ? o.unde !== "curier"
              ? noSite
                ? ""
                : "google"
              : P.zi / 3 >= C.pmax.zi
                ? "pmax"
                : ""
            : "meta";
  P.fel = P.fel || (second ? "doua" : "unul");
  P.locuri = second
    ? [
        { k: first, zi: (P.zi * 2) / 3 },
        { k: second, zi: P.zi / 3 },
      ]
    : [{ k: first, zi: P.zi }];
  P.faraSite = noSite && o.cum === "cauta" && first === "meta";
  /* a cerut TikTok, dar banii nu ajung la cât cere platforma */
  if (named.includes("tiktok") && !P.locuri.some((x) => x.k === "tiktok")) P.tiktok = true;
  return P;
}
/* mai puțin de o săptămână: nu e timp de învățat din cifre și nici de pus postările la două zile */
const hCampScurt = (o) => o.zile != null && o.zile < 7;
const hCampAreLoc = (P, k) => P.locuri.some((x) => x.k === k);
const hCampPlatit = (P) => P.locuri.length > 0;
const H_CAMP_PEW = { zi: " pe zi", saptamana: " pe săptămână", luna: " pe lună", total: "" };
/* suma, cum a spus-o omul: „600 de lei pe lună” */
const hCampSuma = (o) =>
  o.bani
    ? `${o.bani.euro ? `${hnRo(o.bani.n)} ${de(o.bani.n)}euro` : hCampLei(o.bani.n)}${H_CAMP_PEW[o.bani.pe] || ""}`
    : "";
/* răspunsul la „unde pun banii?”, într-un rând, și motivul lui */
function hCampUndeBani(o, P) {
  const nume = (x) => H_CAMP_LOC[x.k],
    why = {
      google:
        "Cine are nevoie de așa ceva scrie pe Google chiar atunci, deci acolo îl prinzi hotărât.",
      meta: "Omul nu caută așa ceva: îl vede și i se face poftă. De aceea apari unde derulează.",
      fara: "Reclama de pe Google trebuie să deschidă o pagină, iar tu spui că n-ai site. Aici omul apasă și îți scrie sau te sună direct.",
      tiktok: "Acolo ai cerut și banii ajung la cât cere platforma.",
    }[P.faraSite ? "fara" : P.locuri[0]?.k],
    /* a cerut TikTok: de ce nu merg banii acolo se spune din prima, nu în socoteală */
    tik = P.tiktok
      ? ` Pe TikTok pui clipul gratuit: o campanie plătită cere acolo peste vreo ${hCampLei(cBANI.tiktok.zi)} pe zi.`
      : "";
  switch (P.fel) {
    case "oprit":
      return { ce: "Niciun leu pe reclame plătite.", de: P.reguli };
    case "gratis":
      return {
        ce: `Merge și fără bani: postări${o.unde === "aproape" ? ", un afiș" : ""} și un mesaj, toate cu aceeași idee.`,
        de: "Ajung la cei care te știu deja sau trec pe lângă tine. O reclamă plătită are rost abia după ce vezi care postare aduce întrebări.",
      };
    case "putini":
      return {
        ce: `${hCampSuma(o)} sunt prea puțini pentru o reclamă plătită: ${o.unde === "aproape" ? "pune-i pe afișe, tipărite și lipite unde trec oamenii tăi" : "ține-i și începe cu ce e gratuit"}.`,
        de: `Sub ${hCampLei(cBANI.minim)} pe zi, măcar trei zile, o reclamă o văd prea puțini ca să afli ceva (sfatul nostru, nu o regulă).`,
      };
    case "necunoscut":
      return {
        ce: `Pui banii într-un singur loc: ${nume(P.locuri[0])}.`,
        de: `${why} Spune-mi câți bani ai și îți socotesc cât vine pe zi și dacă ajung.`,
      };
    case "doua":
      return {
        ce: `${hUp(hCampSuma(o))}: cam ${hCampLei(Math.round(P.locuri[0].zi))} pe zi pe ${nume(P.locuri[0])} și cam ${hCampLei(Math.round(P.locuri[1].zi))} pe ${nume(P.locuri[1])}.`,
        de: `${why}${tik}`,
      };
    default:
      return {
        ce: `${hUp(hCampSuma(o))}, toți într-un singur loc: ${nume(P.locuri[0])}.${o.bani.pe === "zi" && !P.strans ? "" : P.zile === 1 ? ` Îi dai pe toți până pe ${o.ziua}: sunt puține zile.` : ` Vin cam ${hCampLei(Math.round(P.zi))} pe zi${P.strans ? `, timp de ${hCampZile(P.zile)}` : o.zile != null && P.zile < 30 ? `, până pe ${o.ziua}` : ""}.`}`,
        de: `${why}${tik}`,
      };
  }
}
/* rândurile de sub „de ce”: fiecare cifră e a omului, o socoteală din ea sau un prag citit la data din cBANI */
function hCampSocoteala(o, P) {
  const C = cBANI,
    L = [],
    zi = Math.round(P.zi),
    /* la o angajare suma e salariul, nu ce încasezi */
    base = P.job ? 0 : o.raman || o.pretLei;
  if (P.total && base > 0) {
    const n = Math.ceil(P.total / base);
    L.push(
      `${o.bani.pe === "total" || o.bani.pe === "luna" ? `Ca să scoți cei ${hCampLei(Math.round(P.total))}` : `${hUp(hCampSuma(o))} fac cam ${hCampLei(Math.round(P.total))} ${hCampIn(P.zile)}. Ca să-i scoți`}, îți ${n === 1 ? "trebuie o vânzare" : `trebuie ${n} ${de(n)}vânzări`} în plus${o.bani.pe !== "total" && o.bani.pe !== "luna" ? "" : P.zile > 25 && P.zile < 32 ? " într-o lună" : ` ${hCampIn(P.zile)}`}. ${o.marfa ? `E socotit din cât îți rămâne la una: ${hCampLei(o.pretLei)} fără ${hCampLei(o.marfa)}, adică ${hCampLei(o.raman)}. Ce mai plătești tu (curier, ambalaj) adaugă vânzări.` : o.raman ? "E socotit din ce spui că îți rămâne la una." : "E socotit din preț; ce te costă pe tine lucrul mai adaugă vânzări."} Câte vor fi nu poate spune nimeni dinainte.`,
    );
  }
  if (P.fel === "unul" && zi < C.doua)
    L.push(
      `Sub ${hCampLei(C.doua)} pe zi, banii împărțiți în două locuri nu spun nimic în niciunul (sfatul nostru).`,
    );
  if (P.fel === "unul" && zi >= C.doua && P.zile > 14)
    L.push(
      "Al doilea loc îl deschizi după ce primul îți aduce vânzări; până atunci, banii strânși spun mai repede dacă ideea ține (sfatul nostru).",
    );
  if (P.strans)
    L.push(
      `I-am strâns ${hCampIn(P.zile)}: întinși pe toată perioada, ar fi venit sub ${hCampLei(C.minim)} pe zi.`,
    );
  if (hCampAreLoc(P, "meta") && P.zi && hCampScurt(o))
    L.push(
      `Meta spune că o reclamă se așază abia după vreo ${C.meta.saptamana} de rezultate într-o săptămână. Aici nu e timp, deci alegi doar zona de unde poate veni omul și ceri mesaje sau vizite.`,
    );
  else if (hCampAreLoc(P, "meta") && P.zi) {
    const x = P.locuri.find((y) => y.k === "meta").zi,
      one = (x * C.meta.zile) / C.meta.saptamana;
    L.push(
      `Meta spune că o reclamă se așază după vreo ${C.meta.saptamana} de rezultate pe săptămână. La ${hCampLei(Math.round(x))} pe zi, asta iese doar dacă un rezultat te costă cel mult ${hCampLei(Math.round(one * 10) / 10)}. ${
        o.pretLei && one >= o.pretLei
          ? "La prețul tău se poate și cu vânzări."
          : o.unde === "curier"
            ? "Dacă o comandă te costă mai mult, durează doar mai mult până se așază, deci nu judeci primele zile. Poți cere și „adăugare în coș”, dar atunci Meta caută oameni care adaugă, nu neapărat care cumpără."
            : "De aceea îi ceri mesaje sau apeluri, care vin mai des decât vânzările."
      }`,
    );
  }
  if (hCampAreLoc(P, "google") && P.zi)
    L.push(
      `Google nu cere un minim. Într-o zi poate cheltui dublul sumei puse${P.zile < 25 ? ", deci uită-te zilnic cât s-a dus" : `, dar într-o lună nu trece de ${C.luna.toLocaleString("ro-RO")} ori suma pe o zi, adică vreo ${hCampLei(Math.round(P.locuri.find((x) => x.k === "google").zi * C.luna))}`}.`,
    );
  if (L.length && (o.bani?.euro || /euro/.test(o.pret)))
    L.push(`Un euro e socotit aici la ${C.euro} lei.`);
  if (P.tiktok)
    L.push(
      `TikTok scrie că cere peste ${C.tiktok.dolari} de dolari pe zi la o campanie, adică vreo ${hCampLei(C.tiktok.zi)}. Dacă un clip gratuit aduce singur comenzi, pe acela merită să strângi bani.`,
    );
  if (!hCampPlatit(P) && !L.length) return [];
  return L;
}
/* ce se scrie: reclama plătită sau, fără bani, anunțul gratuit; restul vin la toată lumea */
const hCampPiese = (o, P) => [
  ...(hCampPlatit(P) ? P.locuri.map((x) => x.k) : ["anunt"]),
  ...(P.tiktok ? ["tiktok"] : []),
];

/* ---------- întrebările pentru Claude ---------- */
/* Trei locuri din cap, ca la reclame (R_LOCURI), plus îndoiala: fiecare idee pleacă din altul și se sprijină pe altă lovitură din
   arsenal. Din lovitură vine și legea arătată sub idee. */
const H_CAMP_DE = {
  pofta: [
    "ce simte cu lucrul în mână sau acolo: gust, căldură, liniște, mândrie, un gest mic făcut și de el",
    "cuvinte-care-se-simt",
  ],
  necaz: [
    "ce pățește azi fără el: o clipă mică, enervantă sau caraghioasă, pe care o recunoaște din prima",
    "necazul-in-acelasi-cadru",
  ],
  indoiala: [
    "de ce n-ar crede sau ar amâna: întrebarea pe care n-o spune cu voce tare și faptul care îi răspunde, arătat, nu lăudat",
    "proba-povestita",
  ],
};
const hCampDe = (k) => {
  const [ce, id] = H_CAMP_DE[k],
    a = arsById.get(id);
  return `„${k}”: ${ce}.${a ? ` ${a.miscare}` : ""}`;
};
const hCampAsk = (ask, before) =>
  `${before ? `<inainte>\n${hSafe(before)}\n</inainte>\n` : ""}<mesaj>\n${hSafe(ask)}\n</mesaj>`;
const hCampFapte = (o) =>
  [
    `Ce vinde: ${o.ce}`,
    o.cui && `Cui: ${o.cui}`,
    o.pret && `Prețul: ${o.pret}`,
    o.ziua &&
      `Ziua: ${o.pana && simplu(o.pana) !== simplu(o.ziua) ? `${o.pana}, adică ` : ""}${o.ziua}`,
    o.loc && `Locul: ${o.loc}`,
    o.pagina && `Pagina care se deschide: ${o.pagina}`,
  ]
    .filter(Boolean)
    .map(hSafe)
    .join("\n");
function hCampIdeiPrompt(o, { ask, before = "", azi = "", eu = "" }) {
  return `Un om vinde un singur lucru și vrea o campanie mică. Citești ce a scris, scoți oferta și scrii trei idei cu adevărat diferite. Un cumpărător le va vedea amestecate, fără explicații, și va alege.
${H_DATA}
${azi ? `Azi e ${azi}.\n` : ""}${hCampAsk(ask, before)}${eu ? `\n${eu}` : ""}
${o.ce ? `Pe scurt:\n${hCampFapte(o)}\n` : ""}
OFERTA, doar din ce a scris el:
- "ce": lucrul, pe nume, cu vorbele lui, cel mult 10 cuvinte, fără preț.
- "cui": cine hotărăște și plătește (la un copil, părintele) și în ce clipă din ziua lui îl prinzi, cel mult 15 cuvinte.
- "cum": „cauta”, dacă omul care are nevoie îl caută singur, atunci (un dentist, o vulcanizare, o piesă anume); „vede”, dacă îi vine pofta când îl vede (mâncare, haine, un concert, un cadou).
- "unde": „aproape”, dacă omul vine la el sau el merge la om; „curier”, dacă trimite oriunde.
- "cauta": 6–8 căutări pe care le-ar scrie în Google un om gata să cumpere, cu vorbele lui de telefon; "nu_cauta": 4–6 cuvinte care arată că vrea altceva („gratis”, „angajare”, „rețetă”).
- "lipsesc": cel mult 2 întrebări scurte, cel mult 9 cuvinte fiecare, despre fapte pe care le știe doar el și care ar face campania mai tare. Nu despre preț, bani, dată, adresă sau link.
- "nu_scriu": dacă a cerut să scrii ceva neadevărat sau fără dovadă („suntem numărul 1”, „garantat”, o reducere care nu există), i-o spui lui, cald, cel mult 25 de cuvinte: ce ai lăsat deoparte și ce fapt de-al lui pui în loc. Altfel "".

CELE TREI IDEI, fiecare din alt loc al minții:
1. ${hCampDe("pofta")}
2. ${hCampDe("necaz")}
3. ${hCampDe("indoiala")}
- Fiecare are alt om, altă scenă și altă întrebare în cap. Proba: dacă poza uneia merge și la cealaltă, sunt aceeași idee, iar una o scrii din nou.
- Imaginea arată un singur lucru, pe care vânzătorul îl poate face mâine cu telefonul, la el. Fără oameni celebri și fără clienți inventați.
- Din imagine și din primul rând se pricepe ce se vinde. Fără ghicitori și fără glume care cer explicații.
- Nu pui fapte, cifre, garanții sau însușiri pe care el nu le-a scris.

${H_LINII}
Dacă lucrul ar păcăli oamenii sau s-ar da drept trimis de altcineva, răspunzi {"idei":[]}.

Răspunde DOAR cu JSON: {"ce":"…","cui":"…","cum":"vede","unde":"aproape","cauta":["…"],"nu_cauta":["…"],"lipsesc":["…"],"nu_scriu":"","idei":[{"loc":"pofta","om":"…","intrebare":"…","se_vede":"…","rand":"…","promisiune":"…"}]}, exact trei idei.
"om": cine e și ce face chiar atunci, cel mult 12 cuvinte; "intrebare": ce își zice în gând, cel mult 10 cuvinte; "se_vede": poza sau primul cadru, cel mult 25 de cuvinte; "rand": primul rând pe care îl citește, cel mult 10 cuvinte, cum ar vorbi vânzătorul; "promisiune": ce primește omul, spus întreg și simplu, cu numele lucrului, cel mult 12 cuvinte.`;
}
/* Cine alege vede doar poza și primul rând, amestecate: nu știe din ce loc vine fiecare și nici ce crede cel care le-a scris. */
const hCampAlegePrompt = (o, L) =>
  `${omulPrompt({
    cine: `Cine ești: ${adDot(hSafe(o.cui || "cineva care ar putea cumpăra asta"))}`,
    scena:
      o.cum === "cauta"
        ? "Ai nevoie de asta și te uiți pe telefon la mai mulți care o fac. De la fiecare vezi poza și primul rând."
        : "Derulezi pe telefon, fără să cauți ceva. De la fiecare vezi întâi poza, apoi primul rând.",
    vrea: "vrei",
    ce: `o reclamă pentru ${hSafe(o.ce)}${o.pret ? `, ${hSafe(o.pret)}` : ""}`,
    variante: L.map((x) => ({ lit: x.lit, t: hSafe(x.t) })),
  })}
- În același JSON mai pui "ordinea": toate literele, de la cea care te-a oprit cel mai tare la cea mai slabă.`;
const hCampIdeeText = (x) => `Se vede: ${x.se_vede}\nScrie: ${x.rand}`;
/* forma fiecărei bucăți; limitele sunt cele numărate de pagină */
const H_CAMP_FORMA = {
  meta: `"meta":{"text":"…","titlu":"…"} — reclama de pe Facebook și Instagram. "text": deasupra pozei, cel mult ${H_CAMP_MAX.meta.text} de semne cu tot cu spații, țintești 105–140; primele 40 de semne sunt lovitura, la mijloc ce e, cât costă și, dacă a scris-o, unde, iar ultima propoziție e pasul („Vino azi”, „Scrie-ne”). "titlu": sub poză, cel mult ${H_CAMP_MAX.meta.titlu} de semne, țintești 14–23: lucrul și prețul.`,
  google: `"google":{"titluri":["…"],"descrieri":["…"]} — anunțul din căutarea Google. 12 titluri de cel mult ${G_MAX.t} de semne cu tot cu spații, țintești 16–26; fiecare se înțelege singur, în orice ordine („Pe al doilea îl înveți joi” nu spune nimic singur): trei spun ce e, cu vorbele căutate, două prețul, unul locul, restul câte un motiv adevărat, fiecare altul. 4 descrieri de cel mult ${G_MAX.d}, țintești 55–80, propoziții întregi. Fără semnul exclamării.`,
  pmax: `"google":{"titluri":["…"],"descrieri":["…"]} — textele pentru Google Performance Max: 12 titluri de cel mult ${G_MAX.t} de semne, țintești 16–26, fiecare se citește singur; 4 descrieri de cel mult ${G_MAX.d}, țintești 55–80. "pmax":{"scurt":"…","lungi":["…"]}: un titlu de cel mult ${H_CAMP_MAX.pmax.scurt} semne și două lungi, de cel mult ${H_CAMP_MAX.pmax.lung}.`,
  demand: `"demand":{"titluri":["…"],"descrieri":["…"]} — reclama de pe YouTube și Gmail: 5 titluri de cel mult ${H_CAMP_MAX.demand.titlu} de semne, unul de cel mult 30; 4 descrieri de cel mult ${G_MAX.d}.`,
  tiktok: `"tiktok":{"text":"…","clip":[{"vezi":"…","spune":"…"}]} — clipul de TikTok. "text": cel mult ${H_CAMP_MAX.tiktok.text} de semne, fără linkuri, fără @ și fără #. "clip": 4–6 rânduri, cel mult 20 de secunde cu totul; lucrul se vede din primul cadru, iar "spune" e o propoziție scurtă sau "".`,
  anunt: `"anunt":"…" — postarea principală, gratuită, pentru pagina lui și pentru grupurile din zonă: cel mult 70 de cuvinte. Primul rând e lovitura, al doilea spune ce e și cât costă, ultimul cum ajunge omul la el.`,
};
const hCampForme = (o, P) => {
  const K = hCampPiese(o, P);
  return K.filter((k) => !(k === "google" && K.includes("pmax"))).map(
    (k) => `- ${H_CAMP_FORMA[k]}`,
  );
};
const H_CAMP_CUM = `CUM SCRII
- Același lucru peste tot: aceeași promisiune, același nume, același preț, scris la fel, întreg („120 de lei”, „60 de lei kilogramul”; fără „de” doar unde nu încape). Omul care trece de la reclamă la pagină își zice „da, asta e”.
- Vorbești ca vânzătorul la telefon: propoziții scurte și întregi, cuvinte de toată ziua. Fără laude („deosebit”, „de calitate”, „perfect”), fără „descoperă”, „nu rata”, „savurează”, fără „nu X, ci Y”, fără emoji și fără întrebări la care răspunzi tot tu.
- Fapte doar din ce a scris vânzătorul. Nicio cifră, oră, zi, adresă, garanție, însușire sau părere de client în plus: pagina le caută și arată omului ce e în plus.

${H_SUNA}`;
function hCampTextePrompt(o, P, I, { ask, before = "", azi = "", omul = null, eu = "" }) {
  const paid = hCampPlatit(P),
    [win, res] = I,
    google = paid && P.locuri[0].k === "google";
  return `Scrii textele unei campanii mici, în locul unui vânzător. Un cumpărător închipuit a văzut trei idei amestecate și a ales una. Pe ea o tai pentru fiecare loc.
${H_DATA}
${azi ? `Azi e ${azi}.\n` : ""}${hCampAsk(ask, before)}${eu ? `\n${eu}` : ""}

OFERTA:
${hCampFapte(o)}

IDEEA CARE A CÂȘTIGAT:
Omul: ${hSafe(win.om)}. Își zice: „${hSafe(win.intrebare)}”
${hSafe(hCampIdeeText(win))}
Promisiunea: ${hSafe(win.promisiune)}
${omul?.stop ? `L-a oprit: ${hSafe(omul.stop)}\n` : ""}${omul?.soft ? `Unde l-a pierdut: ${adDot(hSafe(omul.soft))} Repari chiar locul ăsta, cu un fapt al vânzătorului.\n` : ""}${
    res
      ? `
IDEEA DE REZERVĂ:
${hSafe(hCampIdeeText(res))}
Promisiunea: ${hSafe(res.promisiune)}
`
      : ""
  }
${H_CAMP_CUM}
- Reclama, titlul paginii și o descriere încep cu rândul care a câștigat, cu vorbele lui, și când e o întrebare: rândul de după îi răspunde cu faptul. Îl scurtezi, nu îl înlocuiești cu altul mai cuminte.
- Dacă îți lipsește un fapt, scrii textul ca să meargă fără el. Locuri goale, „[de completat: …]”, sunt voie doar pe pagină și în postare, cel mult două.

CE SCRII
- "fraza": promisiunea campaniei, cel mult 12 cuvinte, cu numele lucrului.
${hCampForme(o, P).join("\n")}
- "imagine":{"pasi":["…"],"scrie":"…"} — poza ideii câștigătoare. "pasi": 3–5 pași de cel mult 18 cuvinte, pentru cineva care n-a făcut niciodată poze de reclamă: ce pune în cadru, de unde ține telefonul, din ce parte vine lumina, ce lasă nearanjat ca să pară adevărat. Fără fața, actele sau datele unui client. "scrie": vorbele de pe poză, cel mult 6 cuvinte, sau "".
- "pagina":{"titlu":"…","sub":"…","puncte":["…"],"pret":"…","buton":"…"} — ce vede omul după ce apasă. Titlul continuă primul rând din reclamă, cu aceleași cuvinte și cu numele lucrului, cel mult 10 cuvinte; "sub": o propoziție; "puncte": 3 fapte scurte ale vânzătorului; "pret": prețul, cu ce intră în el; "buton": 2–4 cuvinte.
${res && paid ? `- "rezerva":{"text":"…","titlu":"…"} — reclama din ideea de rezervă, ${google ? `cu "titlu" de cel mult ${G_MAX.t} de semne și "text" de cel mult ${G_MAX.d}` : `cu aceleași limite ca "meta": ${H_CAMP_MAX.meta.text} și ${H_CAMP_MAX.meta.titlu}`}. Altă poză, altă lovitură, aceeași ofertă.\n` : ""}
${H_LINII}

Răspunde DOAR cu JSON: {"fraza":"…",…,"imagine":{…},"pagina":{…}${res && paid ? ',"rezerva":{…}' : ""}}`;
}
/* Patru postări legate, afișul, mesajul și, în aceeași cerere, doar rândurile care n-au încăput. */
function hCampPostariPrompt(o, P, out, { ask, before = "", azi = "", lungi = [], eu = "" }) {
  const end = !!o.ziua,
    near = o.unde === "aproape",
    ad = out.texte.meta?.text || out.texte.anunt || out.texte.google?.descrieri[0] || "";
  return `Duci mai departe o campanie mică: reclama e scrisă, acum scrii ce e gratuit. Totul spune același lucru ca reclama.
${H_DATA}
${azi ? `Azi e ${azi}.\n` : ""}${hCampAsk(ask, before)}${eu ? `\n${eu}` : ""}

OFERTA:
${hCampFapte(o)}

CE E DEJA SCRIS:
Promisiunea: ${hSafe(out.fraza)}
Scena: ${hSafe(out.idei[0].se_vede)}
Reclama: ${hSafe(ad)}
Titlul paginii: ${hSafe(out.pagina?.titlu || "")}

${H_CAMP_CUM}
- Un fapt care lipsește și fără de care omul nu poate face pasul rămâne loc gol: „[de completat: adresa]”. Cel mult două într-un text.

CE SCRII
- "poveste": postarea întâi, 50–90 de cuvinte. Scena de sus, povestită de vânzător la persoana întâi, din faptele lui. Îl pune pe cititor acolo, lângă lucru. Nu inventezi o întâmplare și nu povestești cum ai făcut poza: dacă n-a scris una, spui cum decurge, pas cu pas, când vine cineva. La sfârșit, într-o propoziție firească, spui ce arăți data viitoare: ce zice cineva care l-a luat deja.
- "dovada": postarea a doua, 30–60 de cuvinte, în jurul unui loc gol scris exact așa, singur pe un rând: „[de completat: ce a spus un client adevărat, cu acordul lui]”. Tu scrii ce e înainte (cine e omul, ca loc gol, și ce luase) și după (faptul pe care se sprijină vorbele lui). Nu scrii tu părerea. La sfârșit îi rogi pe cititori să întrebe ce vor să știe.
- "intrebari": postarea a treia: 3 întrebări pe care le pune un cumpărător înainte să dea banii, întâi cea de care se teme, fiecare cu răspunsul ei scurt, din faptele vânzătorului. Nu întrebări la care a răspuns deja prețul sau numele lucrului. Unde el n-a spus, răspunsul e un loc gol.
${end ? `- "ultima": postarea a patra, pusă ${o.zile < 1 ? "chiar azi" : `cu o zi înainte de ${hSafe(o.ziua)}`}, 25–50 de cuvinte. Spune ziua și ce primește omul, fără să-l sperie.\n` : ""}${near ? `- "afis": pentru vitrină, ușă, avizier sau pliant: 4–7 rânduri, despărțite cu \\n, cel mult 40 de cuvinte. Primele trei se citesc de la trei pași: ce e, cât costă, unde sau când.\n` : ""}- "mesaj": pentru clienții care au spus că vor vești, pe ${near ? "WhatsApp sau e-mail" : "e-mail sau WhatsApp"}: 25–50 de cuvinte. Începe cu salutul și cu cine scrie, spune ce, cât și când, cere un singur lucru, cel pe care l-ar face oricum (să vină, să comande, să rezerve). Se termină cu „${H_CAMP_STOP}”, spus cu „tu” sau cu „dumneavoastră”, ca restul.
- Rândurile le desparți cu \\n. Fără hashtaguri. Un pas pe text, la sfârșit, cel mai ușor pentru om.
${
  lungi.length
    ? `- "scurtate": rândurile de mai jos nu încap. Le spui mai scurt, cu același fapt, numărând semnele cu tot cu spații:\n${lungi.map((x) => `  ${x.id} (${x.n} de semne, încap ${x.max}): ${hSafe(x.t)}`).join("\n")}\n`
    : ""
}
${H_LINII}

Răspunde DOAR cu JSON: {"poveste":"…","dovada":"…","intrebari":[{"q":"…","r":"…"}]${end ? ',"ultima":"…"' : ""}${near ? ',"afis":"…"' : ""},"mesaj":"…"${lungi.length ? `,"scurtate":[{"id":"${lungi[0].id}","text":"…"}]` : ""}}`;
}

/* ---------- ce se citește din răspunsuri ---------- */
/* un text pe rânduri: fără semnele de aranjat, tăiat la o lungime care nu strică pagina */
const hCampT = (v, n = 1200) =>
  cut2(
    (txtOf(v) || "")
      .replace(/\r\n?/g, "\n")
      .replace(/\\n/g, "\n")
      .replace(/\[\[\[|\]\]\]|\*\*/g, "")
      .replace(/[^\S\n]+/g, " ")
      .replace(/ ?\n ?/g, "\n")
      .replace(/\n{3,}/g, "\n\n")
      .trim(),
    n,
  );
const hCampL = (v, k, n = 200) =>
  (Array.isArray(v) ? v : [])
    .map((x) => cut(txtOf(x) || "", n))
    .filter(Boolean)
    .slice(0, k);
/* ghilimelele din jurul întregului rând pleacă; „Hello! My name is…”, citat la sfârșit, rămâne întreg */
const hCampRand = (x, n = 300) =>
  cut((txtOf(x) || "").replace(/^[„"“]([^„"“”]*)[”"“]$/, "$1").replace(/\*\*/g, ""), n);
const hCampIdei = (v) =>
  hObjs(v)
    .map((x) => ({
      loc: Object.hasOwn(H_CAMP_DE, simplu(x.loc)) ? simplu(x.loc) : "",
      ...Object.fromEntries(
        ["om", "intrebare", "se_vede", "rand", "promisiune"].map((k) => [
          k,
          hCampRand(x[k], k === "se_vede" ? 260 : 160),
        ]),
      ),
    }))
    .filter((x) => x.se_vede && x.rand)
    .slice(0, 3);
/* trei sferturi din poză la fel: e aceeași idee, spusă altfel */
const hCampAltele = (L) =>
  L.filter(
    (x, i) =>
      !L.slice(0, i).some((y) => hKeeps(x.se_vede, y.se_vede) && hKeeps(y.se_vede, x.se_vede)),
  );
const hCampUnic = (L) => {
  const had = new Set();
  return L.filter((x) => simplu(x) && !had.has(simplu(x)) && had.add(simplu(x)));
};
/* reclamele, pe locuri; ce lipsește nu apare */
function hCampTexte(v) {
  const x = isObj(v) ? v : {},
    G = (g, t, d) => {
      const T = hCampUnic(hCampL(g?.titluri, 15, 120)),
        D = hCampUnic(hCampL(g?.descrieri, 5, 240));
      return T.length + D.length ? { titluri: T.slice(0, t), descrieri: D.slice(0, d) } : null;
    },
    two = (o) =>
      isObj(o) && txtOf(o.text)
        ? { text: hCampRand(o.text, 600), titlu: hCampRand(o.titlu, 120) }
        : null,
    clip = hObjs(x.tiktok?.clip)
      .map((c) => ({ vezi: cut(txtOf(c.vezi) || "", 200), spune: cut(txtOf(c.spune) || "", 200) }))
      .filter((c) => c.vezi || c.spune)
      .slice(0, 6),
    out = {
      meta: two(x.meta),
      google: G(x.google, 15, 4),
      pmax:
        isObj(x.pmax) && (txtOf(x.pmax.scurt) || hCampL(x.pmax.lungi, 1).length)
          ? { scurt: hCampRand(x.pmax.scurt, 60), lungi: hCampL(x.pmax.lungi, 3, 200) }
          : null,
      demand: G(x.demand, 5, 5),
      tiktok:
        isObj(x.tiktok) && (txtOf(x.tiktok.text) || clip.length)
          ? {
              /* TikTok nu primește în textul reclamei linkuri, @ sau # */
              text: hCampRand(x.tiktok.text, 300)
                .replace(/(?:https?:\/\/|www\.)\S+|[@#][\p{L}\p{N}_.]+/gu, "")
                .replace(/\s+/g, " ")
                .trim(),
              clip,
            }
          : null,
      anunt: hCampT(x.anunt, 1000) || null,
    };
  return Object.fromEntries(Object.entries(out).filter(([, y]) => y));
}
const hCampImagine = (v) =>
  isObj(v) && hCampL(v.pasi, 1).length
    ? { pasi: hCampL(v.pasi, 5, 220), scrie: hCampRand(v.scrie, 80) }
    : null;
const hCampPagina = (v) =>
  isObj(v) && txtOf(v.titlu)
    ? {
        titlu: hCampRand(v.titlu, 160),
        sub: hCampRand(v.sub, 260),
        puncte: hCampL(v.puncte, 4, 160),
        pret: hCampRand(v.pret, 160),
        buton: hCampRand(v.buton, 50),
      }
    : null;
const hCampRezerva = (v) =>
  isObj(v) && txtOf(v.text)
    ? { text: hCampRand(v.text, 600), titlu: hCampRand(v.titlu, 120) }
    : null;
const H_CAMP_CLIENT = "[de completat: ce a spus un client adevărat, cu acordul lui]";
const H_CAMP_STOP = "Nu mai vrei mesaje? Scrie STOP.";
/* Postările, în ordinea în care se pun. O „dovadă” fără locul gol ar fi o părere inventată: atunci rămâne doar locul gol. */
function hCampPostari(v, end) {
  const x = isObj(v) ? v : {},
    said = hCampT(x.dovada),
    Q = hObjs(x.intrebari)
      .map((q) => ({ q: cut(txtOf(q.q) || "", 160), r: cut(txtOf(q.r) || "", 260) }))
      .filter((q) => q.q && q.r)
      .slice(0, 5);
  return [
    { fel: "poveste", t: hCampT(x.poveste) },
    {
      fel: "dovada",
      t: !said
        ? ""
        : /\[\s*de completat/i.test(said)
          ? said
          : `Ce spune cineva care a cumpărat deja:\n${H_CAMP_CLIENT}`,
    },
    {
      fel: "intrebari",
      t: Q.length ? Q.map((q) => `${q.q}\n${q.r}`).join("\n\n") : hCampT(x.intrebari),
    },
    ...(end ? [{ fel: "ultima", t: hCampT(x.ultima) }] : []),
  ].filter((p) => p.t);
}
const hCampMesaj = (v) => {
  const t = hCampT(v, 900);
  return t && !/\bstop\b/i.test(t) ? `${t}\n${H_CAMP_STOP}` : t;
};
/* ---------- numărătoarea ---------- */
/* toate rândurile cu limită: { id, t, max }; „rezerva” are limitele locului ei */
function hCampRanduri(out) {
  const { texte: T, rezerva: R } = out,
    rez = T.meta ? H_CAMP_MAX.meta : { text: G_MAX.d, titlu: G_MAX.t },
    many = (k, set, t, d) => [
      ...(set?.titluri || []).map((x, i) => ({ id: `${k}.titluri.${i}`, t: x, max: t })),
      ...(set?.descrieri || []).map((x, i) => ({ id: `${k}.descrieri.${i}`, t: x, max: d })),
    ];
  return [
    ...(T.meta
      ? [
          { id: "meta.text", t: T.meta.text, max: H_CAMP_MAX.meta.text },
          { id: "meta.titlu", t: T.meta.titlu, max: H_CAMP_MAX.meta.titlu },
        ]
      : []),
    ...many("google", T.google, G_MAX.t, G_MAX.d),
    ...many("demand", T.demand, H_CAMP_MAX.demand.titlu, G_MAX.d),
    ...(T.pmax
      ? [
          { id: "pmax.scurt", t: T.pmax.scurt, max: H_CAMP_MAX.pmax.scurt },
          ...T.pmax.lungi.map((x, i) => ({
            id: `pmax.lungi.${i}`,
            t: x,
            max: H_CAMP_MAX.pmax.lung,
          })),
        ]
      : []),
    ...(T.tiktok ? [{ id: "tiktok.text", t: T.tiktok.text, max: H_CAMP_MAX.tiktok.text }] : []),
    ...(R
      ? [
          { id: "rezerva.text", t: R.text, max: rez.text },
          { id: "rezerva.titlu", t: R.titlu, max: rez.titlu },
        ]
      : []),
  ]
    .filter((x) => x.t)
    .map((x) => ({ ...x, n: gLen(x.t) }));
}
/* cele peste limită; la Google se mai cer doar câte trebuie ca setul să fie bun, restul pleacă */
function hCampLungi(out) {
  const L = hCampRanduri(out).filter((x) => x.n > x.max),
    fit = (k, n, max) =>
      (out.texte[k.split(".")[0]]?.[k.split(".")[1]] || []).filter((t) => gLen(t) <= max).length >=
      n;
  return L.filter(
    (x) =>
      !(x.id.startsWith("google.titluri") && fit("google.titluri", G_GOOD.t, G_MAX.t)) &&
      !(x.id.startsWith("google.descrieri") && fit("google.descrieri", G_GOOD.d, G_MAX.d)) &&
      !(x.id.startsWith("demand.titluri") && fit("demand.titluri", 3, H_CAMP_MAX.demand.titlu)) &&
      !(x.id.startsWith("demand.descrieri") && fit("demand.descrieri", 3, G_MAX.d)),
  ).slice(0, 8);
}
const hCampSet = (out, id, t) => {
  const [a, b, i] = id.split("."),
    root = a === "rezerva" ? out.rezerva : out.texte[a];
  if (!root) return;
  if (i === undefined) root[b] = t;
  else root[b][+i] = t;
};
/* un rând prea lung din propoziții întregi: rămân cele care încap, dacă spun destul */
function hCampPropozitii(t, max) {
  let out = "";
  for (const s of String(t).split(/(?<=[.!?…])\s+/)) {
    const next = out ? `${out} ${s}` : s;
    if (gLen(next) > max) break;
    out = next;
  }
  return gLen(out) >= max * 0.45 ? out : "";
}
/* Pune la loc rândurile scurtate de Claude, dacă încap și nu aduc fapte noi; ce tot nu încape la Google și nu e de nevoie pleacă. */
function hCampPotriveste(out, list, own, la) {
  const O = JSON.parse(JSON.stringify(out)),
    before = hCampRanduri(O);
  for (const x of hObjs(list)) {
    const was = before.find((y) => y.id === String(x.id ?? "").trim()),
      t = hCampRand(x.text, 300);
    if (was && was.n > was.max && t && gLen(t) <= was.max && !hBrought(own, t, la).length)
      hCampSet(O, was.id, t);
  }
  for (const x of hCampRanduri(O))
    if (x.n > x.max && /\.text$/.test(x.id)) {
      const t = hCampPropozitii(x.t, x.max);
      if (t) hCampSet(O, x.id, t);
    }
  return O;
}
/* La Google nu se pot verifica unul câte unul: titlul care nu încape sau aduce ceva nescris de om pleacă din set. */
function hCampCurat(out, own, la, last = false) {
  const O = JSON.parse(JSON.stringify(out));
  for (const [k, t, d] of [
    ["google", G_MAX.t, G_MAX.d],
    ["demand", H_CAMP_MAX.demand.titlu, G_MAX.d],
  ]) {
    const set = O.texte[k];
    if (!set) continue;
    const ok = (max) => (x) => !hBrought(own, x, la).length && (!last || gLen(x) <= max);
    set.titluri = hCampUnic(set.titluri.filter(ok(t)));
    set.descrieri = hCampUnic(set.descrieri.filter(ok(d)));
    if (!set.titluri.length && !set.descrieri.length) delete O.texte[k];
  }
  if (last && O.texte.pmax) {
    if (gLen(O.texte.pmax.scurt) > H_CAMP_MAX.pmax.scurt) O.texte.pmax.scurt = "";
    O.texte.pmax.lungi = O.texte.pmax.lungi.filter((x) => gLen(x) <= H_CAMP_MAX.pmax.lung);
  }
  return O;
}
/* Prețul, căutat de pagină în fiecare bucată: unde e, unde lipsește. Alt preț decât al omului îl prinde hBrought. */
function hCampLaFel(out) {
  const { oferta: o, texte: T, pagina: G } = out;
  if (!o.pretNr) return null;
  const has = (t) => adDigits(t).some((x) => x.v === o.pretNr),
    all = [
      [
        T.meta || T.google || T.anunt ? "reclamă" : "",
        T.meta
          ? `${T.meta.text} ${T.meta.titlu}`
          : T.google
            ? [...T.google.titluri, ...T.google.descrieri].join(" ")
            : T.anunt,
      ],
      [G ? "pagină" : "", G ? `${G.titlu} ${G.sub} ${G.pret} ${G.puncte.join(" ")}` : ""],
      [out.afis ? "afiș" : "", out.afis],
      [out.mesaj ? "mesaj" : "", out.mesaj],
    ].filter(([k]) => k);
  return {
    da: all.filter(([, t]) => has(t)).map(([k]) => k),
    nu: all.filter(([, t]) => !has(t)).map(([k]) => k),
  };
}

/* ---------- înainte de pornire și după ---------- */
/* Rândurile de bifat, pe locuri, fiecare cu lucrul la zi din care vine (lazi.json); când acela e în pagină, îi arată data. */
const H_CAMP_BIFE = {
  meta: [
    [
      "Fă o singură campanie, cu un singur set. Când pornești reclama de rezervă, o pui tot acolo, cu poza ei.",
      "meta-putine-reclame-diferite",
    ],
    [
      "La „Advantage+ creative”, oprește ce îți schimbă textul, poza sau prețul și rezumatul scris de AI.",
      "meta-schimba-singur-reclama",
    ],
    [
      "Dacă ai coduri vechi pe site, șterge-le: Meta le poate pune singură peste reclamă.",
      "meta-pune-singura-reducerile",
      "curier",
    ],
    [
      "Fă verificarea identității înainte, nu în ziua ofertei: răspunsul poate dura câteva zile.",
      "verificarea-firmei-la-reclame",
    ],
  ],
  google: [
    [
      "La campania nouă, intră la „AI Max” și oprește-l pentru început: altfel Google scrie și texte proprii.",
      "google-ai-max-pornit",
    ],
    [
      "Adaugă numărul de telefon și 2–6 linkuri lângă reclamă; fiecare are cel mult 25 de semne.",
      "google-linkuri-si-texte-scurte",
    ],
    ["Pune căutările de la care nu vrei oameni la „cuvinte cheie negative”.", ""],
    [
      "Fă verificarea identității la început: contul neterminat e pus pe pauză.",
      "verificarea-firmei-la-reclame",
    ],
  ],
  pmax: [
    [
      "Scoate de pe pagină pozele străine și bannerele expirate: Google le ia singur în reclamă.",
      "google-ia-poze-de-pe-pagina",
    ],
    [
      "Pune cel puțin 4 poze late și 4 pătrate; fără clip, Google poate face singur unul.",
      "google-performance-max-limite",
    ],
  ],
  demand: [
    [
      "Pune clipul în trei forme, cu lucrul la vedere în primele 5 secunde: înalt și pătrat, de 15–20 de secunde, și lat, de 15–30.",
      "youtube-reclama-trei-forme-de-clip",
    ],
  ],
  tiktok: [
    [
      "Fă întâi contul firmei pe TikTok, cu câteva clipuri: campania nouă se leagă, de obicei, de un cont adevărat.",
      "tiktok-reclama-cere-cont-real",
    ],
    [
      "Dacă ai ceva făcut cu AI în clip, pornește eticheta AI. Fără linkuri și # în text.",
      "tiktok-ai-nedeclarat",
    ],
  ],
  gratis: [
    [
      "În grupuri, citește întâi regula lor despre vânzări sau întreabă administratorul.",
      "facebook-grupuri",
    ],
    [
      "Pune postarea întâi pe pagina ta și fixeaz-o sus, ca s-o găsească și cine vine mai târziu.",
      "",
    ],
  ],
};
/* cea mai veche zi în care a fost citită o pagină din listă */
const hCampCitit = (L) =>
  L.filter((x) => x.id)
    .map((x) => laziById.get(x.id)?.citit || cBANI.citit)
    .sort()[0] || cBANI.citit;
function hCampBife(out, P) {
  const o = out.oferta,
    L = P.locuri.flatMap((x) => H_CAMP_BIFE[x.k] || []),
    F = hCampLaFel(out),
    rows = [
      ...(L.length ? L : H_CAMP_BIFE.gratis).filter(([, , where]) => !where || where === o.unde),
      ...(P.tiktok || out.texte.tiktok ? H_CAMP_BIFE.tiktok : []),
    ]
      .filter(([t], i, A) => A.findIndex((x) => x[1] && x[1] === A[i][1]) === i || !A[i][1])
      .slice(0, 5)
      .map(([t, id]) => ({ t, id }));
  return [
    ...(P.reguli && P.fel !== "oprit" ? [{ t: P.reguli, id: "" }] : []),
    ...(F?.nu.length
      ? [{ t: `Prețul lipsește din ${F.nu.join(" și din ")}. Pune-l înainte să pornești.`, id: "" }]
      : []),
    {
      t: "Citește textele o dată cu ochii tăi: ce spun despre lucru și nu e chiar așa, scoți. Pagina prinde cifrele și numele în plus, nu și orice vorbă.",
      id: "",
    },
    {
      t: `Deschide de pe telefon locul unde ajunge omul și citește-l lângă reclamă: același lucru${o.pret ? `, ${o.pret}` : ""}, aceleași vorbe.`,
      id: "",
    },
    ...(L.length
      ? [
          {
            t: "Nu ești plătitor de TVA? Întreabă contabilul de codul special pentru reclame, înainte de prima factură. La bani adaugă TVA de 21%.",
            id: "reclama-platita-cod-special-tva",
          },
        ]
      : []),
    ...(hCampAreLoc(P, "google") && !o.pagina
      ? [
          {
            t: "Reclama de pe Google trebuie să deschidă o pagină. N-ai niciuna? Fă întâi una simplă, cu textele de mai sus.",
            id: "",
          },
        ]
      : []),
    ...(/\breduc|\b(?:oferta|promoti)/.test(simplu(`${o.ce} ${o.pret}`))
      ? [
          {
            t: "Dacă tai un preț, pornești de la cel mai mic preț al tău din ultimele 30 de zile: și cel vechi, și procentul.",
            id: "reducerea-de-la-cel-mai-mic-pret",
          },
        ]
      : []),
    ...rows,
    { t: "Dacă poza sau vocea par adevărate, dar sunt făcute cu AI, scrie asta pe ele.", id: "" },
    ...(out.mesaj
      ? [
          {
            t: hCampFaraWa(out)
              ? "Mesajul îl trimiți pe e-mail: pe WhatsApp Business nu ai voie să vinzi alcool, medicamente sau animale. Cine scrie STOP iese în aceeași zi."
              : "Mesajul pe WhatsApp îl trimiți doar cui a spus că vrea oferte, chiar dacă e client vechi. Când scrie STOP, îl scoți în aceeași zi.",
            id: "whatsapp-si-sms-doar-cu-da",
          },
        ]
      : []),
  ];
}
/* când se uită și ce hotărăște; sumele vin din planul lui */
function hCampCand(out, P) {
  const C = cBANI,
    o = out.oferta,
    first = P.locuri[0]?.k,
    zile = Math.min(
      first === "google" || first === "pmax" ? C.pmax.zile : C.meta.zile,
      /* oferta se termină curând: te uiți pe la jumătate, cât mai ai bani și zile de schimbat ceva */
      o.zile == null ? P.zile || 99 : Math.max(3, Math.floor(P.zile / 2)),
    ),
    dat = P.locuri[0] && P.zi ? P.locuri[0].zi * zile : 0,
    most = o.raman || 0;
  if (!first)
    return [
      "După o săptămână, numără un singur lucru: câți ți-au scris, au sunat sau au venit de la fiecare postare.",
      "Pe cea cu cele mai multe întrebări o refaci cu altă poză, aceeași ofertă. Dacă niciuna n-a adus nimic, schimbi scena cu ideea de rezervă.",
      "Când o postare aduce singură clienți, abia pe aceea merită să pui bani.",
    ];
  if (P.job)
    return [
      `Nu umbla la ea ${zile === 1 ? "o zi" : hCampZile(zile)}. Apoi numără câți te-au sunat pentru post, nu câți au apăsat, și întreabă-i unde au văzut anunțul.`,
      `Dacă n-a sunat nimeni, pornești ${out.rezerva ? "reclama de rezervă, cu poza ei" : "altă poză"}. Se văd din prima salariul, locul și programul?`,
      "Când ai găsit omul, oprești reclama în aceeași zi.",
    ];
  if (hCampScurt(o))
    return [
      `Ai ${hCampZile(Math.max(o.zile, 1))}, deci nu apuci să înveți din cifre. Te uiți seara câți ți-au scris, au sunat sau au cumpărat, nu câți au apăsat.`,
      `Dacă după prima zi nu ți-a scris nimeni, ${out.rezerva ? "pornești lângă ea reclama de rezervă, cu poza ei" : "schimbi poza, nu doar titlul"}. Adresa și ora se văd din prima?`,
      "După ce trece, împarte banii la câți au cumpărat: atât te-a costat un om. Notează-ți cifra pentru data viitoare.",
    ];
  return [
    `Nu umbla la ea ${zile === 1 ? "o zi" : `${zile} ${de(zile)}zile`}${first === "meta" ? ": la Meta, o schimbare la poză, text sau public o ia de la capăt" : ""}.`,
    `Atunci${dat ? `, după vreo ${hCampLei(dat < 100 ? Math.round(dat) : Math.round(dat / 10) * 10)} cheltuiți` : ""}, numără câți au cumpărat sau au sunat, nu câți au apăsat. Întreabă-i de unde te știu.`,
    `Împarte banii la câți au cumpărat: atât te-a costat un client. ${most ? `Dacă e sub ${hCampLei(most)}, cât îți rămâne la o vânzare, o lași să meargă.` : "Dacă e mai puțin decât îți rămâne la o vânzare, o lași să meargă."}`,
    `Dacă n-a cumpărat nimeni, pornești ${out.rezerva ? "reclama de rezervă, cu poza ei" : "altă poză"}, nu un titlu nou pe aceeași poză. ${first === "google" ? "Uită-te și ce au căutat oamenii și scoate căutările care n-au legătură." : "Uită-te și dacă pagina spune același lucru."}`,
    first === "google"
      ? `O hotărâre mare (mai mulți bani, altă ofertă) o iei după vreo ${C.google.judeci} de comenzi sau o lună.`
      : first === "tiktok"
        ? `Dacă merge, crești bugetul cu cel mult ${C.tiktok.creste}% o dată, nu mai des de două zile.`
        : "Dacă merge, crești banii treptat și lași câteva zile înainte să judeci din nou.",
  ];
}
/* Cel mult două întrebări: întâi ce schimbă socoteala și pasul omului, apoi ce a cerut Claude. */
function hCampIntrebari(o, more = []) {
  /* „într-o ceainărie” nu duce pe nimeni nicăieri; un nume de loc, un număr sau un link, da */
  const f = o.pagina || /\p{Lu}\p{L}{2,}|\d/u.test(o.loc);
  return [
    ...(o.pret ? [] : [hCampReguli(o.ce)?.job ? "Ce salariu oferi?" : "Cât costă?"]),
    ...(o.bani ? [] : ["Câți bani ai de reclamă, pe zi sau pe lună?"]),
    ...(f
      ? []
      : [
          o.unde === "curier"
            ? "Pe ce pagină comandă omul?"
            : "Unde te găsește omul: adresa sau numărul?",
        ]),
    ...more,
  ].slice(0, 2);
}

/* ---------- treaba ---------- */
const hCampNou = (oferta) => ({
  pas: 0,
  oferta,
  cauta: [],
  nu_cauta: [],
  lipsesc: [],
  nu_scriu: "",
  idei: [],
  ales: false,
  omul: null,
  fraza: "",
  texte: {},
  imagine: null,
  pagina: null,
  rezerva: null,
  postari: [],
  afis: "",
  mesaj: "",
});
/* Mesajele de dinainte despre aceeași campanie. Când cere una pentru alt lucru, se pornește de la capăt: altfel lumânările ar lua
   prețul și banii cursului. want.nou ține minte unde a început, și după reîncărcare. */
function hCampAlte(t, want) {
  const L = hPrev(t).filter((m) => m.treaba?.fel === "campanie"),
    now = L.slice(
      Math.max(
        0,
        L.findLastIndex((m) => m.treaba.want?.nou === true),
      ),
    ),
    was = now.at(-1)?.treaba.out.oferta.ce;
  if (!was || !want.ce || want.nou) return want.nou ? [] : now;
  const one = (a, b) => radacini(a).some((x) => radacini(b).some((y) => potrivesc(x, y)));
  want.nou = hCampLimpede(t.om)
    ? !hKeeps(want.ce, was) && !hKeeps(was, want.ce)
    : !one(want.ce, was) && one(want.ce, t.om);
  return want.nou ? [] : now;
}
const hCampPlanDe = (out) => hCampPlan(out.oferta, out.zis);
async function hCampFace(t, want, { keep, say, ask }) {
  const own = hMine(t),
    was = t.treaba?.fel === "campanie" ? hCampCiteste(t.treaba.out) : null,
    /* „ține până vineri”, spus după o campanie, e despre ea: mesajele merg împreună, ca o singură cerere */
    alte = hCampAlte(t, want),
    vorbe = [...alte.map((m) => m.om), t.om].join("\n"),
    data = {
      ask: hEnds(vorbe, 3000, 500),
      before: alte.length ? "" : hBefore(hSaidBefore(t, 3), 6, 500),
      azi: hToday(),
      eu: euPrompt(vorbe, ["reclama-text", "pret-oferta", "pagina-produs", "postare"], 4),
    };
  let out = was || {
    ...hCampNou(hCampOferta(want, own, t.la, t.om, vorbe)),
    zis: cut(simplu(vorbe), 1500),
  };
  if (!was) {
    out.oferta.cum = hCampCum(`${want.ce} ${vorbe}`);
    out.oferta.unde = hCampUnde(vorbe);
  }
  const save = (more) => keep((out = { ...out, ...more }));
  /* „Încearcă din nou” și „Continuă” pornesc de aici, nu de la alegerea a ce e de făcut */
  t.job = { fel: "campanie", want };
  if (!S.sample) return out;
  save({});
  const said = () => hCampUndeBani(out.oferta, hCampPlanDe(out)).ce;
  try {
    if (out.pas < 1) {
      say(`${out.oferta.bani ? `${said()} ` : ""}Caut trei idei diferite…`, 0, 4);
      const v = await ask(hCampIdeiPrompt(out.oferta, data)),
        idei = hCampAltele(hCampIdei(v?.idei));
      if (!idei.length) {
        /* nu e de făcut o campanie din asta: răspunde ca la o întrebare */
        delete t.treaba;
        delete t.job;
        return null;
      }
      const o = out.oferta,
        str = (k, n) => cut(txtOf(v[k]) || "", n),
        clean = (x) => (x && !hBrought(own, x, t.la).length ? x : "");
      save({
        pas: 1,
        oferta: {
          ...o,
          ce: clean(str("ce", 100)) || o.ce || "oferta ta",
          /* cel din prima cerere e cine hotărăște, într-o clipă anume: părintele, nu copilul */
          cui: str("cui", 160) || o.cui,
          cum: ["cauta", "vede"].includes(simplu(v.cum)) ? simplu(v.cum) : o.cum,
          unde: ["aproape", "curier"].includes(simplu(v.unde)) ? simplu(v.unde) : o.unde,
        },
        cauta: hCampUnic(hCampL(v.cauta, 8, 60)),
        nu_cauta: hCampUnic(hCampL(v.nu_cauta, 6, 40)),
        lipsesc: hCampL(v.lipsesc, 2, 90),
        nu_scriu: hCampRand(v.nu_scriu, 220),
        idei,
      });
    }
    if (out.pas < 2 && out.idei.length > 1) {
      say(`${said()} Un cumpărător închipuit de AI alege ideea, fără să știe de unde vine…`, 1, 4);
      const L = hShuffle(out.idei.map(hCampIdeeText)),
        v = await ask(hCampAlegePrompt(out.oferta, L)).catch((err) => {
          /* un răspuns care nu se citește nu oprește campania: rămâne ordinea în care au fost scrise */
          if (err?.code === "invalid_json" && !hSaidDanger(err.text)) return null;
          throw err;
        }),
        o = v && readOmul(v, L),
        idea = (at) => out.idei[at]?.rand;
      save(
        o
          ? {
              pas: 2,
              ales: true,
              idei: hOrder(v, L, o.win).map((at) => out.idei[at]),
              omul: {
                stop: hStopOf(hNoLit(o.stop), hCampIdeeText(out.idei[o.win])),
                soft: hNoLit(o.soft),
                rand: idea(o.win),
              },
            }
          : { pas: 2 },
      );
    }
    if (out.pas < 3) {
      const P = hCampPlanDe(out);
      say(`Ideea: „${cut(out.idei[0].rand, 80)}”. O tai pe măsura fiecărui loc…`, 2, 4);
      const v = await ask(hCampTextePrompt(out.oferta, P, out.idei, { ...data, omul: out.omul })),
        next = hCampCurat(
          {
            ...out,
            pas: 3,
            fraza: hCampRand(v.fraza, 160) || out.idei[0].promisiune || out.idei[0].rand,
            texte: hCampTexte(v),
            imagine: hCampImagine(v.imagine),
            pagina: hCampPagina(v.pagina),
            rezerva: hCampRezerva(v.rezerva),
          },
          own,
          t.la,
        );
      if (!Object.keys(next.texte).length) throw { code: "invalid_json" };
      save(next);
    }
    const lungi = hCampLungi(out);
    say(
      `Reclama e gata. Scriu postările${out.oferta.unde === "aproape" ? ", afișul" : ""} și mesajul${lungi.length ? " și scurtez ce nu încape" : ""}…`,
      3,
      4,
    );
    const v = await ask(hCampPostariPrompt(out.oferta, hCampPlanDe(out), out, { ...data, lungi })),
      postari = hCampPostari(v, !!out.oferta.ziua);
    out = hCampPotriveste(out, v?.scurtate, own, t.la);
    out = hCampCurat(out, own, t.la, true);
    if (!postari.length) throw { code: "invalid_json" };
    save({
      pas: 4,
      postari,
      afis: out.oferta.unde === "aproape" ? hCampT(v.afis, 600) : "",
      mesaj: hCampMesaj(v.mesaj),
    });
  } catch (err) {
    if (hSaidDanger(err?.text)) throw err;
    t.nota =
      `${["Banii sunt socotiți, dar ideile", "Ideile sunt mai jos, dar alegerea", "Ideea e aleasă, dar textele", "Reclama și pagina sunt gata, dar postările"][out.pas]} n-au mai venit (${errMsg(err)}).`.replace(
        "alegerea n-au",
        "alegerea n-a",
      );
    t.rupt = true;
  }
  return out;
}

/* ---------- pe ecran și în text ---------- */
const H_CAMP_POST = {
  poveste: ["1. Povestea, în prima zi", "1. Povestea, azi"],
  dovada: ["2. Dovada, după două zile", "2. Dovada, când ai una adevărată"],
  intrebari: ["3. Întrebările, după încă două zile", "3. Întrebările, după primele mesaje"],
  ultima: ["4. Ultima zi, cu o zi înainte", "4. Ultima zi"],
};
const hCampPostNume = (out, fel) => H_CAMP_POST[fel][hCampScurt(out.oferta) ? 1 : 0];
const hCampPaginaText = (G) =>
  [
    G.titlu,
    G.sub,
    G.puncte.map((x) => `• ${x}`).join("\n"),
    G.pret,
    G.buton && `[Buton: ${G.buton}]`,
  ]
    .filter(Boolean)
    .join("\n");
/* fiecare bucată de copiat: { nume, t }, în ordinea de pe ecran */
function hCampBucati(out) {
  const T = out.texte,
    set = (k) =>
      T[k] && gText({ t: T[k].titluri.map((t) => ({ t })), d: T[k].descrieri.map((t) => ({ t })) });
  return Object.fromEntries(
    [
      [
        "meta",
        "Facebook și Instagram",
        T.meta && `${T.meta.text}${T.meta.titlu ? `\n\nTitlu: ${T.meta.titlu}` : ""}`,
      ],
      [
        "google",
        "Google",
        set("google") &&
          `${set("google")}${T.pmax ? `\n\nTitlu scurt:\n${T.pmax.scurt}\n\nTitluri lungi:\n${T.pmax.lungi.join("\n")}` : ""}`,
      ],
      ["demand", "YouTube și Gmail", set("demand")],
      [
        "tiktok",
        "TikTok",
        T.tiktok &&
          [
            T.tiktok.text,
            T.tiktok.clip
              .map((c, i) => `${i + 1}. Se vede: ${c.vezi}${c.spune ? `\nSpui: ${c.spune}` : ""}`)
              .join("\n"),
          ]
            .filter(Boolean)
            .join("\n\n"),
      ],
      ["anunt", "Postarea principală", T.anunt],
      [
        "cauta",
        "Căutări pe Google",
        out.cauta.length &&
          (T.google
            ? `${out.cauta.join("\n")}${out.nu_cauta.length ? `\n\nLa astea nu vrei să apari (cuvinte negative):\n${out.nu_cauta.join("\n")}` : ""}`
            : ""),
      ],
      [
        "poza",
        "Poza de făcut",
        out.imagine &&
          `${out.imagine.pasi.map((x, i) => `${i + 1}. ${x}`).join("\n")}${out.imagine.scrie ? `\nPe poză scrie: ${out.imagine.scrie}` : ""}`,
      ],
      ["pagina", "Primul ecran al paginii", out.pagina && hCampPaginaText(out.pagina)],
      [
        "rezerva",
        "Reclama de rezervă",
        out.rezerva &&
          `${out.rezerva.text}${out.rezerva.titlu ? `\n\nTitlu: ${out.rezerva.titlu}` : ""}${out.idei[1] ? `\n\nPoza: ${out.idei[1].se_vede}` : ""}`,
      ],
      ...out.postari.map((p) => [p.fel, `Postarea ${hCampPostNume(out, p.fel)}`, p.t]),
      ["afis", "Afișul", out.afis],
      ["mesaj", "Mesajul", out.mesaj],
    ]
      .filter(([, , t]) => t)
      .map(([k, nume, t]) => [k, { nume, t }]),
  );
}
/* toată campania, ca text; cu bani și cu lista de bifat */
function hCampTot(out) {
  const P = hCampPlanDe(out),
    o = out.oferta,
    B = hCampUndeBani(o, P);
  return [
    `CAMPANIE: ${o.ce}${o.pret ? `, ${o.pret}` : ""}${o.ziua ? `, până pe ${o.ziua}` : ""}`,
    `Ideea: ${out.fraza}`,
    `BANII\n${B.ce} ${B.de}`,
    ...Object.values(hCampBucati(out)).map((x) => `${x.nume.toUpperCase()}\n${x.t}`),
    `ÎNAINTE SĂ PORNEȘTI\n${hCampBife(out, P)
      .map((x) => `- ${x.t}`)
      .join("\n")}`,
    `CÂND TE UIȚI LA CIFRE\n${hCampCand(out, P)
      .map((x) => `- ${x}`)
      .join("\n")}`,
  ].join("\n\n");
}
/* Ce rămâne în discuție. Începe cu oferta, ca „ține până vineri” de mai târziu să știe despre ce e vorba. */
function hCampText(out) {
  const o = out.oferta,
    B = hCampUndeBani(o, hCampPlanDe(out)),
    Q = hCampIntrebari(o, out.lipsesc),
    L = hCampBucati(out);
  return [
    `Campanie pentru ${o.ce}${o.pret ? `, ${o.pret}` : ""}${o.bani ? `, ${o.bani.n ? hCampSuma(o) : "fără bani de reclamă"}` : ""}${o.ziua ? `, până pe ${o.ziua}` : ""}.${Q.length ? ` Am întrebat: ${Q.join(" ")}` : ""}`,
    out.fraza || out.idei[0]?.rand ? `Ideea: ${out.fraza || out.idei[0].rand}` : "",
    `${B.ce} ${B.de}`,
    out.nu_scriu ? `N-am scris tot ce ai cerut: ${out.nu_scriu}` : "",
    ...Object.entries(L)
      .filter(([k]) => k !== "cauta")
      .map(([, x]) => `${x.nume}:\n[[[${x.t}\n]]]`),
  ]
    .filter(Boolean)
    .join("\n\n");
}
/* din bază: fiecare câmp trece prin același cititor ca răspunsul lui Claude */
function hCampCiteste(x) {
  const o = isObj(x) && isObj(x.oferta) ? x.oferta : null;
  if (!o || typeof o.ce !== "string" || !Number.isInteger(x.pas)) return null;
  const num = (v) => Math.max(0, fnum(v) || 0),
    str = (v, n = 160) => cut(typeof v === "string" ? v : "", n),
    B = isObj(o.bani) && fnum(o.bani.n) != null && Object.hasOwn(H_CAMP_PEW, o.bani.pe),
    idei = hCampIdei(x.idei),
    out = {
      ...hCampNou({
        ce: str(o.ce, 100),
        ...Object.fromEntries(
          ["cui", "pret", "pana", "ziua", "pagina", "loc"].map((k) => [k, str(o[k])]),
        ),
        ...Object.fromEntries(
          ["pretNr", "pretLei", "cost", "raman", "marfa"].map((k) => [k, num(o[k])]),
        ),
        bani: B ? { n: num(o.bani.n), euro: o.bani.euro === true, pe: o.bani.pe } : null,
        zile: Number.isInteger(o.zile) && o.zile >= 0 ? o.zile : null,
        cum: o.cum === "cauta" ? "cauta" : "vede",
        unde: o.unde === "curier" ? "curier" : "aproape",
      }),
      zis: str(x.zis, 1500),
      cauta: hCampL(x.cauta, 8, 60),
      nu_cauta: hCampL(x.nu_cauta, 6, 40),
      lipsesc: hCampL(x.lipsesc, 2, 90),
      nu_scriu: str(x.nu_scriu, 220),
      idei,
      ales: x.ales === true,
      omul: isObj(x.omul)
        ? { stop: str(x.omul.stop, 260), soft: str(x.omul.soft, 260), rand: str(x.omul.rand) }
        : null,
      fraza: str(x.fraza),
      texte: hCampTexte(x.texte),
      imagine: hCampImagine(x.imagine),
      pagina: hCampPagina(x.pagina),
      rezerva: hCampRezerva(x.rezerva),
      postari: hObjs(x.postari)
        .filter((p) => Object.hasOwn(H_CAMP_POST, p.fel) && txtOf(p.t))
        .slice(0, 4)
        .map((p) => ({ fel: p.fel, t: hCampT(p.t) })),
      afis: hCampT(x.afis, 600),
      mesaj: hCampT(x.mesaj, 1000),
    };
  /* pașii făcuți se văd din ce e în document, nu din număr */
  const did = !idei.length
    ? 0
    : !Object.keys(out.texte).length
      ? x.pas > 1
        ? 2
        : 1
      : out.postari.length
        ? 4
        : 3;
  return { ...out, pas: Math.min(did, Math.max(0, x.pas)) };
}
/* un text de copiat, cu butonul lui; more = ce se știe numărat despre el */
function hCampCutie(t, key, x, more = "") {
  /* căutările sunt vorbele cumpărătorilor, nu fapte despre ofertă */
  const plus = key === "cauta" ? [] : hBrings(t, x.t.replace(/\bSTOP\b/g, "stop"));
  return `<div class="newtext">${hGaps(x.t).replace(/\n/g, "<br>")}</div>${plus.length ? `<p class="warn">Verifică înainte: aduce ${esc(plus.slice(0, 3).join("; "))}.</p>` : ""}<div class="row">${hBtn(`data-camp-copy="${t.n}:${key}"`, "Copiază")}${more ? `<span class="small">${more}</span>` : ""}<span class="small" data-copy-msg role="status"></span></div>`;
}
/* „132 din 150 de semne”; peste limită, câte sunt de scos */
const hCampSemne = (L) =>
  L.map((x) =>
    x.n > x.max
      ? `<b>${esc(x.nume)}: ${x.n} din ${x.max}, scoate ${x.n - x.max}</b>`
      : `${esc(x.nume)}: ${x.n} din ${x.max}`,
  ).join(", ");
function hCampReclama(t, out, k, B) {
  const T = out.texte;
  if (k === "google" || k === "pmax") {
    if (!T.google) return "";
    const many = `${gMany("t", T.google.titluri.length)} și ${gMany("d", T.google.descrieri.length)}, toate numărate: încap`;
    /* pe primul ecran: ce e, cât costă și rândul ideii, nu primele trei titluri, care spun același lucru */
    const S3 = T.google.titluri,
      price = S3.find(
        (x) => out.oferta.pretNr && adDigits(x).some((y) => y.v === out.oferta.pretNr),
      ),
      idea = S3.find((x) => hKeeps(x, out.idei[0]?.rand || x)),
      top = [...new Set([S3[0], price, idea, ...S3].filter(Boolean))].slice(0, 3);
    const few = T.google.titluri.length < 3 || T.google.descrieri.length < 2;
    return `<div class="gad"><p class="gt">${esc(top.join(" · "))}</p><p class="gd">${esc(T.google.descrieri[0] || "")}</p></div><p class="small">Cam așa o vede omul. Google amestecă singur rândurile din set${k === "pmax" ? " și alege unde apar: în căutare, pe YouTube, în Gmail sau pe hartă" : ""}.</p>${few ? '<p class="warn">Google cere cel puțin 3 titluri și 2 descrieri: mai scrie câteva înainte să pornești.</p>' : ""}<div class="row">${hBtn(`data-camp-copy="${t.n}:google"`, "Copiază setul")}<span class="small" data-copy-msg role="status"></span></div><details class="card more1"><summary>Tot setul: ${many}</summary>${hCampCutie(t, "google", B.google)}</details>${B.cauta ? `<details class="card more1"><summary>La ce căutări apari</summary>${hCampCutie(t, "cauta", B.cauta)}</details>` : ""}`;
  }
  return B[k] ? hCampCutie(t, k, B[k], hCampSemne(hCampNumite(out, k))) : "";
}
function hCampArata(out, want, t) {
  const o = out.oferta,
    P = hCampPlanDe(out),
    M = hCampUndeBani(o, P),
    B = hCampBucati(out),
    ads = hCampPiese(o, P).filter((k) => B[k === "pmax" ? "google" : k]),
    Q = hCampIntrebari(o, out.lipsesc),
    name = (k) =>
      k === "tiktok" && P.tiktok
        ? "Clipul de TikTok, gratuit"
        : k === "anunt"
          ? "Postarea principală"
          : `Reclama pentru ${H_CAMP_LOC[k]}`,
    list = (L) => `<ul>${L.map((x) => `<li>${x}</li>`).join("")}</ul>`,
    fold = (title, body) =>
      body ? `<details class="card more1"><summary>${title}</summary>${body}</details>` : "",
    fraza = out.fraza || out.idei[0]?.promisiune || "",
    soc = hCampSocoteala(o, P),
    go = out.pas < 4 && S.sample;
  return `${fraza ? `<p class="small">Spui peste tot același lucru:</p><p class="keep">${esc(hDot(fraza))}</p>` : ""}<p><b>Banii:</b> ${esc(M.ce)} ${esc(M.de)}</p>${
    go
      ? `<div class="halt"><span>Ce vezi e bun de folosit. Continui de unde a rămas.</span>${hBtn(`data-h-again="${t.n}"`, "Continuă", "acc")}</div>`
      : !S.sample && out.pas < 4
        ? '<p class="small">Fără Claude pot socoti banii și îți pot da lista de mai jos; textele le scrie Claude, pe claude.ai.</p>'
        : ""
  }${out.nu_scriu ? `<p><b>N-am scris tot ce ai cerut:</b> ${esc(hDot(out.nu_scriu))}</p>` : ""}${!out.pas || out.pas > 2 ? "" : `<h4>Ideile</h4>${list(out.idei.map((x) => `<b>${esc(hDot(x.rand))}</b> Se vede: ${esc(hDot(x.se_vede))}`))}`}${
    ads.length ? `<h4>${name(ads[0])}</h4>${hCampReclama(t, out, ads[0], B)}` : ""
  }${out.idei[0] && out.pas > 2 ? `<p><b>${P.locuri[0]?.k === "google" ? "Poza de pe pagină" : "Poza"}:</b> ${esc(hDot(out.idei[0].se_vede))}</p>` : ""}${
    Q.length ? `<p><b>Iese și mai tare dacă îmi spui:</b> ${esc(Q.join(" "))}</p>` : ""
  }${out.pas > 2 ? `<div class="row">${hBtn(`data-camp-copy="${t.n}:tot"`, "Copiază toată campania", "ghost")}<span class="small" data-copy-msg role="status"></span></div>` : ""}${fold(
    "De ce acolo: socoteala",
    soc.length
      ? `${list(soc.map(esc))}<p class="small">Pragurile platformelor sunt citite la ${lzZi(cBANI.citit)}.</p>`
      : "",
  )}${ads
    .slice(1)
    .map((k) => fold(name(k), hCampReclama(t, out, k, B)))
    .join("")}${fold(
    "Cum faci poza",
    out.imagine
      ? `<ol>${out.imagine.pasi.map((x) => `<li>${esc(x)}</li>`).join("")}</ol>${out.imagine.scrie ? `<p><b>Pe poză scrie:</b> ${esc(out.imagine.scrie)}</p>` : ""}<p class="small">Culori ca în realitate, lumină caldă, fără filtre: o poză prea lucioasă pare făcută cu AI, chiar când e adevărată.</p>`
      : "",
  )}${fold(
    o.pagina ? "Ce vede omul după ce apasă" : "Ce vede omul când ajunge la tine",
    B.pagina
      ? `<p class="small">Continuă reclama: aceleași vorbe, același preț.${o.pagina ? "" : " N-ai o pagină? Pune-l ca postare fixată sus sau ca primul răspuns la mesaje."}</p>${hCampCutie(t, "pagina", B.pagina)}`
      : "",
  )}${fold(
    out.postari.length
      ? `${hUp(["", "o postare gratuită", "două postări gratuite", "trei postări gratuite", "patru postări gratuite"][out.postari.length])}`
      : "",
    out.postari.length
      ? `${out.postari.map((p) => `<h4>${hCampPostNume(out, p.fel)}</h4>${hCampCutie(t, p.fel, B[p.fel])}`).join("")}${hCampScurt(o) ? '<p class="small">Sunt puține zile: dacă pui doar două, pune povestea și ultima zi.</p>' : o.ziua ? "" : '<p class="small">O postare cu „ultima zi” are rost doar când oferta chiar se termină. Dacă are un capăt, spune-mi ziua și o scriu.</p>'}`
      : "",
  )}${fold("Afișul sau pliantul", B.afis ? hCampCutie(t, "afis", B.afis) : "")}${fold(
    "Mesajul pentru clienții tăi",
    B.mesaj
      ? `<p class="small">${hCampFaraWa(out) ? "Pe e-mail, nu pe WhatsApp: acolo nu ai voie să vinzi așa ceva." : "Pe WhatsApp, doar celor care au spus că vor oferte."}</p>${hCampCutie(t, "mesaj", B.mesaj)}`
      : "",
  )}${fold(
    "Înainte să pornești",
    out.pas > 2 || !S.sample
      ? `${list(
          hCampBife(out, P).map((x) => esc(x.t)),
        )}<p class="small">Ce ține de platforme și de lege vine din paginile lor, citite la ${lzZi(hCampCitit(hCampBife(out, P)))}.</p>${hCampLaFelHtml(out)}`
      : "",
  )}${fold("Când te uiți la cifre", out.pas > 2 || !S.sample ? list(hCampCand(out, P).map(esc)) : "")}${fold("Reclama de rezervă", B.rezerva && out.idei[1] ? hCampRezervaHtml(t, out, B) : "")}${fold(
    "De ce ideea asta",
    out.pas > 2 && out.idei[0] ? hCampDeCe(out) : "",
  )}`;
}
const hCampNumite = (out, from) =>
  hCampRanduri(out)
    .filter((x) => x.id.startsWith(`${from}.`))
    .map((x) => ({ ...x, nume: x.id.endsWith("titlu") ? "titlul" : "textul" }));
const hCampRezervaHtml = (t, out, B) =>
  `<p class="small">O pornești dacă prima nu aduce pe nimeni. Are altă poză, nu doar alt text.</p>${hCampCutie(t, "rezerva", B.rezerva, hCampSemne(hCampNumite(out, "rezerva")))}`;
/* cine a ales și pe ce se sprijină ideea: legea vine din lovitura locului ei, nu din ce spune Claude */
function hCampDeCe(out) {
  const [win, ...alte] = out.idei,
    law = win.loc && hitLaw(H_CAMP_DE[win.loc][1]);
  return `${
    out.ales
      ? `<p>Un cumpărător închipuit de AI a văzut ${alte.length > 1 ? "trei idei" : "două idei"} amestecate, fără să știe de unde vine fiecare, și a ales-o pe asta.${out.omul?.stop ? ` L-a oprit: ${esc(hDot(hQuoted(out.omul.stop)))}` : ""} Nimeni nu știe dinainte ce prinde.</p>`
      : ""
  }${
    alte.length
      ? `<p><b>A trecut peste:</b></p><ul>${alte.map((x) => `<li>„${esc(x.rand)}” Se vede: ${esc(hDot(x.se_vede))}</li>`).join("")}</ul>`
      : ""
  }${law ? hLawList([law.id], "Legea pe care se sprijină; apasă ca să vezi dovada:", false) : ""}`;
}
function hCampLaFelHtml(out) {
  const F = hCampLaFel(out);
  return F && F.da.length > 1 && !F.nu.length
    ? `<p class="small">Am căutat prețul: e același în ${esc(F.da.slice(0, -1).join(", "))} și ${esc(F.da.at(-1))}.</p>`
    : "";
}
document.addEventListener("click", (e) => {
  const b = e.target.closest?.("[data-camp-copy]");
  if (!b) return;
  const [n, k] = b.dataset.campCopy.split(":"),
    t = hTurnOf(n),
    out = t?.treaba?.fel === "campanie" ? t.treaba.out : null,
    text = out && (k === "tot" ? hCampTot(out) : hCampBucati(out)[k]?.t),
    gaps = text?.match(/\[de completat[^\]]*\]/g)?.length;
  if (text)
    adCopy(
      b,
      text,
      gaps ? ` Mai ai ${adN(gaps, "un loc de completat", "locuri de completat")}.` : "",
    );
});
hTreaba("campanie", {
  nume: "o campanie întreagă",
  gata: "Campania e gata: unde pui banii, reclama, pagina și postările.",
  alege: `când cere o campanie întreagă (nu idei, un singur text, e-mailuri, ceva electoral sau umanitar) sau adaugă ceva la cea de mai sus. Câmpuri, din vorbele lui, și de dinainte: "ce" vinde, "cui", "pret", "pana" (ziua în care se termină, nu programul), "bani" (câți are de reclamă: „600 de lei pe lună”), "unde" (localitate, adresă), "pagina" (link).`,
  vrea: hCampWant,
  limpede: hCampLimpede,
  fara: true,
  continua: true,
  face: hCampFace,
  arata: hCampArata,
  text: hCampText,
  citeste: hCampCiteste,
  buton: (src) =>
    /^(?:reclama|postare|pagina-produs|poza-produs)/.test(src.fel) || moneyIn(src.text).length
      ? "O campanie"
      : "",
  din: (src) => {
    const own = cut2(String(src.al_lui || src.text).trim(), 1500),
      /* „o postare pentru un rucsac de oraș” vinde rucsacul */
      nume = cut(String(src.nume || "").replace(/^(?:un|o) [\p{L}-]+ (?:pentru|despre) /u, ""), 80);
    return {
      om: `Fă-mi o campanie pentru ${nume || "asta"}:\n${own}`,
      want: hCampWant({ ce: nume || hCampCe(own) || "oferta din text" }, own),
    };
  },
});
