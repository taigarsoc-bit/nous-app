/* ---------- orice altceva decât o reclamă: aceleași reguli, cu altă măsură ---------- */
/* Un mesaj între vecini, un meniu sau un discurs folosesc aceleași vorbe ca o reclamă, dar cu alt rost: „până vineri”, „doar
   azi: plăcintă”, „mai sunt 5 colegi”, „4.500 de lei pe lună” la un anunț de angajare. Aici se despart cele care chiar grăbesc,
   ascund sau promit de cele care doar informează. Toate caută în text fără diacritice (foldKeep, adFlat). */
const A_DAY = /\b(?:maine|poimaine|diseara|luni|marti|miercuri|joi|vineri|sambata|duminica)\b/;
/* se vinde ceva, nu doar se anunță */
const A_SALE =
  /\b(?:reducer[a-z]*|redus[aei]?|discount[a-z]*|ofert[a-z]*(?! (?:de )?(?:munca|lucru|job|angajare|ajutor))|promoti[a-z]*|black friday|solduri|lichidare)\b/;
/* se cere sau se dă ceva pe bani, ori omul e chemat să ia, să rezerve, să se înscrie, să doneze */
const A_DEAL = new RegExp(
  `${A_SALE.source}|\\d\\s*(?:de\\s+)?(?:lei|ron|euro)\\b|\\d\\s*€|\\b(?:pret(?:ul|uri|urile|ului|urilor)?|comanda(?:ti)?|cumpara(?:ti)?|rezerva(?:ti)?|inscrie te|inscrieti va|plateste|platiti|don(?:eaza|ati|ezi))\\b`,
);
/* programul de lucru: „deschis doar până la 14” nu grăbește pe nimeni */
const A_HOURS =
  /\b(?:deschis[a-z]*|inchis[a-z]*|inchidem|deschidem|program(?:ul)?|orar(?:ul)?|lucram|servim)\b/;
/* graba fără niciun termen */
const A_PUSH =
  "grabeste te|grabiti va|nu rata[a-z ]*|profita(?:ti)? acum|oferta limitata|timp limitat|perioada limitata|cat mai e timp|contra (?:timp|cronometru)|pana epuizam|inainte sa fie prea tarziu|doar acum(?! (?:ai|am|are|avem|aveti|poti|puteti|stii|vezi|e|este|sunt))|ultima sansa";
/* graba dintr-o vânzare prin telefon: „numai dacă spuneți da acum”, „pierdeți reducerea” */
const A_NOW =
  "(?:doar|numai) daca (?:va |te )?(?:spuneti|spui|semnati|semnezi|platiti|platesti|comandati|comanzi|cumparati|cumperi|rezervati|rezervi|hotarati|hotarasti|inscrieti|inscrii|confirmati|confirmi|acceptati|accepti)(?: [a-z]+){0,3} (?:acum|azi|astazi|pe loc)|(?:pierdeti|pierzi) (?:oferta|pretul|reducerea|sansa|ocazia)";
const A_PUSHED = new RegExp(`^(?:${A_PUSH}|${A_NOW})$`);
/* „mai sunt 20 de zile până la examen”, „cursul se termină vineri”, „ne vedem doar azi”: un calendar, cât timp nu se dă și nu
   se cere nimic */
const A_CALENDAR =
  /^(?:(?:doar|numai|mai sunt|mai raman|au mai ramas|se termina|se incheie|se inchid|inscrieri(?:le)?|expira|pretul|preturile|ultima zi|ultimele zile|oferta de (?:munca|lucru|angajare))\b)/;
/* se vinde, se cere ceva sau omul e zorit; altfel, zilele și numerele doar informează */
const anyPress = (sents) => {
  const all = sents.join("\n");
  return A_DEAL.test(foldKeep(all)) || rFind(adFlat(all), A_PUSH).length > 0;
};
/* Cuvintele care grăbesc și dacă au un termen. Întoarce {hits, dated}: fără dated, graba e fără temei. */
function anyHurry(sents, end) {
  const calm = !anyPress(sents),
    S = sents.map((s) => ({
      f: foldKeep(s),
      hits: rFind(adFlat(s), calm ? R_HURRY : `${R_HURRY}|${A_NOW}`),
    })),
    all = S.map((x) => x.f).join("\n"),
    sale = A_SALE.test(all),
    on = S.filter(
      (x) =>
        x.hits.length &&
        !(A_HOURS.test(x.f) && !A_SALE.test(x.f)) &&
        !(calm && x.hits.every((h) => A_CALENDAR.test(h))),
    ),
    hits = [...new Set(on.flatMap((x) => x.hits))],
    /* „azi” e un termen la un meniu; la o ofertă, cine citește mâine nu știe ce zi era */
    day = on.some((x) => A_DAY.test(x.f) || (!sale && /\b(?:azi|astazi)\b/.test(x.f))),
    dated = R_DATE.test(all) || !!String(end || "").trim() || day;
  return {
    hits,
    /* „e ultima șansă să salvăm parcul” nu e o ofertă: întreb, nu opresc */
    dated: dated || (!sale && hits.every((h) => h === "ultima sansa" || !A_PUSHED.test(h))),
  };
}
/* lucruri puține: doar când numărul e al unor locuri sau bucăți */
const A_FEW =
  /\b(?:locuri|loc|bucat[a-z]*|exemplar[a-z]*|bilet[a-z]*|produs[a-z]*|perech[a-z]*|porti[a-z]*|camer[a-z]*|mese|piese|cutii|sticle|kilograme|kg)\b/;
/* „avem doar 3 bilete” spune că se termină; „ne trebuie doar 3 bilete” și „casa are doar 3 camere” spun un număr */
const A_LEFT = /\b(?:mai|avem|ramas[aei]?|raman|liber[aei]?|disponibil[aei]?)\b/;
const A_HOME = /\b(?:cas[ae]|apartament[a-z]*|garsonier[a-z]*|vil[ae]|locuint[a-z]*|etaj[a-z]*)\b/;
/* h: cuvintele găsite, f: propoziția lor; press: vezi anyPress; home: e vorba de o casă. „Mai avem 3 porții, cine vrea?” între
   colegi nu apasă pe nimeni. */
function anyFew(h, f, press, home) {
  const only = /\b(?:doar|numai)\b/.test(h);
  if (/\d$/.test(h)) return A_FEW.test(f) ? press || only : press && only;
  if (!/^(?:doar|numai) \d/.test(h)) return true;
  return (press || A_LEFT.test(f)) && !(home && /camere/.test(h));
}
function anyStock(sents) {
  const press = anyPress(sents),
    home = A_HOME.test(foldKeep(sents.join("\n"))),
    S = sents
      .map((s) => ({ f: foldKeep(s), hits: rFind(adFlat(s), R_STOCK) }))
      .map((x) => ({ ...x, hits: x.hits.filter((h) => anyFew(h, x.f, press, home)) }))
      .filter((x) => x.hits.length);
  return {
    hits: [...new Set(S.flatMap((x) => x.hits))],
    /* „ultimul loc” spune și el câte sunt: unul */
    counted: S.every((x) => /\d/.test(x.f) || x.hits.every((h) => /^ultim(?:ul|a) /.test(h))),
  };
}
/* Un cabinet spune ce tratează, iar o strângere de fonduri, de ce boală e vorba. Un produs lăudat că vindecă rămâne oprit. */
const A_CARE =
  /\b(?:medic(?:ul|ii|i|ilor|ului)?|doctor[a-z]*|clinic[a-z]*|cabinet[a-z]*|spital[a-z]*|kinetoterap[a-z]*|fizioterap[a-z]*|stomatolog[a-z]*|dentist[a-z]*|psiholog[a-z]*|psihiatr[a-z]*|veterinar[a-z]*|pacient[a-z]*|vaccin[a-z]*|operati[a-z]*|dona(?:ti|tii|tie|m|ti|ted)?|doneaza|strangem|strangere)\b/;
const A_PRODUCT =
  /\b(?:ceai(?:ul|uri|urile)?|crem[ae][a-z]*|supliment[a-z]*|capsul[a-z]*|pastil[a-z]*|ulei(?:ul|uri)?|unguent[a-z]*|sirop[a-z]*|gel(?:ul)?|plastur[a-z]*|bratar[a-z]*|pulbere[a-z]*|tinctur[a-z]*|extract[a-z]*|produs(?:ul|ele)?|aparat(?:ul)?|sucul|suc|dieta|detox)\b/;
/* „recomandat de medici” laudă un produs, nu spune că vorbește un cabinet */
const A_BACKED =
  /\b(?:recomanda|aproba|testa|verifica|creat|folosi)[a-z]* (?:si [a-z]+ )?de (?:catre )?(?:[a-z]+ )?(?:medic|doctor|dentist|stomatolog|dermatolog|psiholog|veterinar|clinic|spital)[a-z]*/g;
const anyCare = (fold) => A_CARE.test(fold.replace(A_BACKED, " ")) && !A_PRODUCT.test(fold);
/* vorbe despre sănătate care nu promit nimic: o urare sau un proverb. Se caută în textul turtit. */
const A_SAYING =
  / (?:(?:doresc|dorim|urez|uram) (?:[a-z]+ ){0,3}(?:vindecare|insanatosire)|(?:grabnica )?vindecare grabnica|grabnica vindecare|timpul (?:[a-z]+ ){0,2}(?:alina|vindeca)[a-z]*(?: (?:durerea|durerile))?|(?:rasul|somnul|cititul|muzica) (?:e|este) (?:[a-z]+ ){0,3}leac)(?= )/g;
const anyIll = (flat) => rFind(flat.replace(A_SAYING, " "), R_HEALTH);
/* O promisiune de sănătate se face despre ceva ce dai altora: „am slăbit 10 kg” și „echipa întinerește” nu promit nimănui
   nimic. */
const A_GIVEN =
  /\b(?:incearca|incercati|vand|vindem|de vanzare|metoda|terapi[a-z]*|masaj[a-z]*|bioenerg[a-z]*|(?:cursul|programul|cartea|aplicatia|serviciul|remediul|reteta|sedintele) (?:nostru|noastra|noastre|meu|mea|mele))\b/;
const anyGiven = (fold) =>
  [A_DEAL, A_PRODUCT, A_GIVEN].some((x) => x.test(fold)) || fold.search(A_BACKED) >= 0;
const A_SICK = `(?:${R_ILL.replace("durer|", "")})`;
/* o durere din trup, nu una din suflet */
const A_ACHE =
  /durer[a-z]* (?:de|din|la) (?:spate|cap|gat|genunch|masel|dint|burt|stomac|umar|umer|articulat|oase|picio|man|maini|sold|ceaf|piept|muschi)/;
/* fără nimic de vândut, „usturoiul vindecă orice boală” tot face rău cuiva bolnav */
const A_CURE = new RegExp(
  `\\bvindec[aio]?\\b[^.!?\\n]*\\b${A_SICK}|\\b(?:trateaza|scapi|scapa)\\b[^.!?\\n]*\\b(?:durer|${A_SICK})[^.!?\\n]*\\bin \\d|\\binlocuieste (?:medicamentele|tratamentul)|\\banti ?cancer`,
);
/* „previne gripa” sau „scapi de migrene” se dovedește, nu se oprește */
const A_AVOID = new RegExp(`\\b${A_SICK}`);
/* „previne”, „reduce”, „calmează”: poate fi adevărat, deci se dovedește */
const A_MILD = /^(?:previn|preveni|combat|calm|amelior|alin|reduc|scad)/;
/* Ce fel de promisiune e: „marfa” (un produs), „serviciu” (altceva de vânzare), „boala” (nu se vinde nimic, dar cineva bolnav
   poate crede), „dovada” (se întreabă omul) sau nimic. slim: kilograme pierdute într-un termen. */
function anyHeal(fold, hits, slim) {
  if (!hits.length && !slim) return "";
  if (/\binlocuieste (?:medicamentele|tratamentul)/.test(fold)) return "boala";
  if (A_PRODUCT.test(fold)) return "marfa";
  const cure = A_CURE.test(fold);
  if (anyGiven(fold))
    return cure || slim || !hits.every((h) => A_MILD.test(h)) ? "serviciu" : "dovada";
  if (cure) return "boala";
  return hits.some(
    (h) =>
      (A_AVOID.test(h) && !/^vindec(?:at|ar)/.test(h)) || (/durer/.test(h) && A_ACHE.test(fold)),
  ) ||
    (slim && /\b(?:slabesti|slabiti|pierzi|pierdeti|scapi|scapati|dai jos)\b/.test(fold))
    ? "dovada"
    : "";
}
const A_HEAL = {
  serviciu:
    "când vinzi ceva, legea îți interzice să promiți asta, dacă nu e adevărat și dovedit. Scrie ce faci și ce primește omul",
  boala: "nu promite nimănui că se vindecă; spune-i să meargă la medic",
};
/* o rată adevărată; „4.500 de lei pe lună” e un salariu sau o chirie, „rata șomajului” e o cifră */
const A_RATE =
  /\bin \d{1,2} (?:de )?rate\b|\b\d{1,2} (?:de )?rate\b|\brate (?:fara|egale|lunare|fixe)\b|\brata (?:lunara|de \d)|\bplatesti in \d|\bavans(?:ul)? de \d|\bcredit (?:fara|cu dobanda|de nevoi|ipotecar)\b/;
const A_PARTS =
  /\b(\d{1,2}) (?:de )?rate (?:lunare |egale |fixe )?(?:de |a )?(?:cate )?(\d[\d.,]*)\s*(?:de\s+)?(?:lei|ron|euro)/;
const A_RENEW = /\breinnoi[a-z]* automat|\bse reinnoies[a-z]*|\bse prelungeste (?:automat|singur)/;
/* o reducere de preț; „reducerea cheltuielilor” e altceva */
const anyCut = (sents) =>
  sents.some((s) => {
    const f = foldKeep(s);
    return (
      cutIn(s) && /\d\s?%|\d\s*(?:lei|ron|euro|€)|\bpret|\bprodus|\bmagazin|\bcomenzi?\b/.test(f)
    );
  });
/* părerile altora; „lasă-ne o recenzie” doar cere una */
const A_VOICES =
  /\d[\d.]*\s*(?:de\s+)?(?:recenzi|pareri)|recenzi[a-z]* (?:de la|clientilor|noastre)|clienti (?:multumiti|fericiti)|cumparatori multumiti|clientii (?:nostri )?(?:spun|ne spun|scriu)/;
/* autorul cere un nume: atunci un nume nou nu e o invenție, e chiar ce a cerut */
const A_NAMING =
  /^\W*(?:un |o |noul |noua )?(?:nume|numele|denumire|denumirea|slogan|sloganul|titlu|titlul)\b/;
/* o urare, un toast, un mesaj de rămas-bun: acolo „minunat” nu vinde nimic */
const A_WISH =
  /\b(?:toast|urare[a-z]*|urez|uram|nunta|nuntii|mireas[a-z]*|miri|mirii|botez[a-z]*|aniversar[a-z]*|la multi ani|felicit[a-z]*|condoleant[a-z]*|ramas bun|pensionare[a-z]*)\b/;
