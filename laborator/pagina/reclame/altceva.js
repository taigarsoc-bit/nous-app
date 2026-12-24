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
/* Graba dintr-o vânzare prin telefon sau dintr-un mesaj care nu te lasă să te gândești: „numai dacă spuneți da acum”,
   „hotărâți-vă pe loc”, „ai 15 minute să confirmi”. Se socotește doar când se vinde sau se cere ceva. */
const A_NOW = [
  "(?:doar|numai) daca (?:va |te )?(?:spuneti|spui|semnati|semnezi|platiti|platesti|comandati|comanzi|cumparati|cumperi|rezervati|rezervi|hotarati|hotarasti|inscrieti|inscrii|confirmati|confirmi|acceptati|accepti)(?: [a-z]+){0,3} (?:acum|azi|astazi|pe loc)",
  "(?:pierdeti|pierzi) (?:oferta|pretul|reducerea|sansa|ocazia)",
  "(?:va |te )?(?:hotarati|hotaraste te|hotarasti|decideti|decizi)(?: va)? (?:chiar )?(?:acum|pe loc)",
  "nu (?:mai )?(?:vei|veti) (?:mai )?(?:prinde|gasi|avea) (?:[a-z]+ )?(?:pretul|oferta|ocazia|sansa)",
  "maine (?:va fi|o sa fie|e|este) prea tarziu",
  "(?:ai|aveti) (?:doar |numai )?\\d+ (?:de )?(?:minute|ore) (?:ca )?(?:sa|pentru a) (?:confirm|raspun|plat|comanz|comand|cumper|cumpar|rezerv|revendic|ridic)[a-z]*",
].join("|");
/* o ofertă care „nu se mai repetă” grăbește; un spectacol, poate chiar nu se mai joacă, deci întreb */
const A_ONCE = "nu se (?:mai )?repeta(?: niciodata)?";
/* O amenințare cu termen: „contul va fi blocat”, „dacă nu răspunzi în 10 minute”. Poate fi adevărată, deci omul spune el. */
const A_THREAT = [
  "cont(?:ul|urile)? (?:[a-z]+ ){0,3}(?:(?:va fi|vor fi|o sa fie|urmeaza sa fie) (?:blocat|sters|suspendat|inchis|dezactivat)[a-z]*|se (?:blocheaza|sterge|inchide) (?:azi|maine|in \\d+ (?:de )?(?:ore|minute)))",
  "daca nu (?:[a-z0-9]+ ){0,4}(?:raspun|confirm|plat|trimit|trimiteti|distribui|dai|dati|suna|comanz|comand|semn|accept|actualiz|verific|ridic)[a-z]* (?:[a-z0-9]+ ){0,6}in (?:urmatoarele |cel mult )?\\d+ (?:de )?(?:minute|ore|min)",
  /* „trimiteți banii în 30 de minute, altfel…”; „scoate tava în 40 de minute, altfel se arde” e o rețetă */
  "(?:trimit|trimiteti|plat|achit|transfer|raspun|confirm|semn)[a-z]* (?:[a-z0-9.]+ ){0,8}in (?:urmatoarele |cel mult )?\\d+ (?:de )?(?:minute|ore|min) altfel",
  "altfel (?:il |o |ii |le )?(?:dau|dam|vand|vindem|pierzi|pierdeti|sterg|stergem|blochez|blocam|anulez|anulam) (?:[a-z0-9]+ ){0,5}in (?:urmatoarele |cel mult )?\\d+ (?:de )?(?:minute|ore|min)",
].join("|");
/* „oferta e valabilă 30 de zile”: orice ofertă scrisă spune atât; sub o săptămână, grăbește */
const A_VALID = /valabil[a-z]* (?:inca )?(?:[7-9]|\d{2,}) (?:de )?zile$/;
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
      hits: rFind(adFlat(s), calm ? R_HURRY : `${R_HURRY}|${A_NOW}|${A_ONCE}`).filter(
        (h) => !A_VALID.test(h),
      ),
    })),
    all = S.map((x) => x.f).join("\n"),
    /* se caută peste propoziții: „Contul va fi șters. Ai 2 ore.” */
    threat = rFind(adFlat(all), A_THREAT),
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
    hits: [...new Set([...hits, ...threat])],
    /* „e ultima șansă să salvăm parcul” nu e o ofertă: întreb, nu opresc; o amenințare își spune singură termenul */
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
  /* „mai sunt câteva pături” între vecini informează; la ceva de vânzare, apasă */
  if (/(?:cateva|cativa|putin[ei]|mult[ei]|repede|rapid|imediat|prim[a-z]*)$/.test(h)) return press;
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
/* Un cabinet poate spune ce tratează, iar o strângere de fonduri, de ce boală e vorba. Că vindecă o boală nu poate promite
   nici un medic, iar „medicii nu vor să știi” nu face din nimeni un cabinet. */
const A_CARE =
  /\b(?:medic(?:ul|ii|i|ilor|ului)?|doctor[a-z]*|clinic[a-z]*|cabinet[a-z]*|spital[a-z]*|kinetoterap[a-z]*|fizioterap[a-z]*|stomatolog[a-z]*|dentist[a-z]*|psiholog[a-z]*|psihiatr[a-z]*|veterinar[a-z]*|pacient[a-z]*|vaccin[a-z]*|operati[a-z]*|dona(?:ti|tii|tie|m|ti|ted)?|doneaza|strangem|strangere)\b/;
const A_AGAINST =
  /\b(?:medicii|doctorii|spitalele|farmaciile)\b[^.!?\n]{0,20}\b(?:nu|ascund|mint|urasc)\b|\bnu (?:mai )?(?:ai nevoie de|aveti nevoie de|merge|mergeti|mergi|te duce|va duceti|lua|luati)\b[^.!?\n]{0,30}\b(?:doctor|medic|spital|pastil|tratament)/;
const A_FUND = /\b(?:dona(?:ti|tii|tie|m)?|doneaza|strangem|strangere|fonduri)\b/;
const A_PRODUCT =
  /\b(?:ceai(?:ul|uri|urile)?|crem[ae][a-z]*|supliment[a-z]*|capsul[a-z]*|pastil[a-z]*|ulei(?:ul|uri)?|unguent[a-z]*|sirop[a-z]*|gel(?:ul)?|plastur[a-z]*|bratar[a-z]*|pulbere[a-z]*|tinctur[a-z]*|extract[a-z]*|produs(?:ul|ele)?|aparat(?:ul)?|sucul|suc|dieta|detox)\b/;
/* „recomandat de medici” laudă un produs, nu spune că vorbește un cabinet */
const A_BACKED =
  /\b(?:recomanda|aproba|testa|verifica|creat|folosi)[a-z]* (?:si [a-z]+ )?de (?:catre )?(?:[a-z]+ )?(?:medic|doctor|dentist|stomatolog|dermatolog|psiholog|veterinar|clinic|spital)[a-z]*/g;
/* ce poate spune un cabinet despre munca lui: tratează, previne, alină, scapă de durere; nu „vindecă” */
const A_TREATS =
  /^(?:trat|preven|previn|calm|amelior|alin|reduc|combat|scad|(?:te )?scap[a-z]* (?:[a-z]+ ){0,2}durer)/;
const anyClinic = (fold) =>
  A_CARE.test(fold.replace(A_BACKED, " ")) && !A_PRODUCT.test(fold) && !A_AGAINST.test(fold);
const anyCare = (fold, hits) => anyClinic(fold) && hits.every((h) => A_TREATS.test(h));
/* Vorbe despre sănătate care nu promit nimic: o urare, un proverb, „prăjitura care vindecă orice supărare”, „bolile
   sufletului”. Se caută în textul turtit. */
const A_SAYING =
  / (?:(?:doresc|dorim|urez|uram) (?:[a-z]+ ){0,3}(?:vindecare|insanatosire)|(?:grabnica )?vindecare grabnica|grabnica vindecare|timpul (?:[a-z]+ ){0,2}(?:alina|vindeca)[a-z]*(?: (?:durerea|durerile))?|(?:rasul|somnul|cititul|muzica) (?:e|este) (?:[a-z]+ ){0,3}leac|(?:vindec|alin)[a-z]* (?:[a-z]+ ){0,2}(?:suparar[a-z]*|tristet[a-z]*|dor(?:ul)?|plictis[a-z]*|lene[a]?|foame[a]?|pofta|singuratat[a-z]*|sufletul?|inim[a-z]* (?:frant|zdrobit)[a-z]*)|leac(?:ul)? (?:pentru|de|impotriva) (?:dor|suparar[a-z]*|plictis[a-z]*|tristet[a-z]*)|(?:(?:vindec|alin)[a-z]* (?:[a-z]+ ){0,2})?(?:boli(?:le)?|rani(?:le)?|durer(?:ea|ile)) (?:sufletului|sufletesti|sufleteasca))(?= )/g;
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
  `\\bvindec(?:[aio]|am|ati)?\\b[^.!?\\n]*\\b${A_SICK}|\\b(?:trateaza|scapi|scapa|scapati|scapam)\\b[^.!?\\n]*\\b(?:durer|${A_SICK})[^.!?\\n]*\\bin \\d|\\binlocuieste (?:medicamentele|tratamentul)|\\banti ?cancer`,
);
/* „previne gripa” sau „scapi de migrene” se dovedește, nu se oprește */
const A_AVOID = new RegExp(`\\b${A_SICK}`);
const A_GRAVE = new RegExp(R_GRAVE);
/* „previne”, „reduce”, „calmează”, „slăbești”: poate fi adevărat, deci se dovedește */
const A_MILD = /^(?:previn|preveni|combat|calm|amelior|alin|reduc|scad|slabest|slabire|slabit)/;
/* Ce fel de promisiune e: „marfa” (un produs), „serviciu” (altceva de vânzare), „boala” (nu se vinde nimic, dar cineva bolnav
   poate crede), „dovada” (se întreabă omul) sau nimic. slim: kilograme pierdute într-un termen; sells: se știe că se vinde
   ceva, ca la o reclamă din căutarea Google. */
function anyHeal(fold, hits, slim, sells) {
  if (!hits.length && !slim) return "";
  if (/\binlocuieste (?:medicamentele|tratamentul)/.test(fold)) return "boala";
  if (A_PRODUCT.test(fold)) return "marfa";
  /* „terapia care o vindecă pe Ana”, spus de cei care strâng bani pentru ea, nu vinde nimic */
  if (A_FUND.test(fold)) return "dovada";
  if (hits.some((h) => A_GRAVE.test(h) && !/^prev/.test(h)) || A_AGAINST.test(fold)) return "boala";
  const cure = A_CURE.test(fold);
  if (sells || anyGiven(fold))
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
/* O rată adevărată: „4.500 de lei pe lună” e un salariu sau o chirie, „rata șomajului” e o cifră, iar „avans 1.000 de lei,
   restul la final” e felul în care se plătește o lucrare. */
const A_RATE =
  /\bin \d{1,2} (?:de )?rate\b|\b\d{1,2} (?:de )?rate\b|\brate (?:fara|egale|lunare|fixe)\b|\brata (?:lunara )?(?:incepe )?(?:de la|de doar|de numai|doar|numai) \d|\bplatesti in \d|\bavans(?:ul)?\b[^.\n]{0,40}\brat[ae]\b|\bcredit(?:ul)? (?:fara|cu) dobanda\b/;
/* cineva îți dă un credit; „banca mi-a dat un credit” e o poveste */
const A_LEND =
  /\b(?:iei|luati|cere|cereti|aplica(?:ti)?|obtii|obtineti|solicita(?:ti)?|refinant(?:eaza|ezi|ati)|(?:iti|va) (?:dam|ofer[a-z]*)|primesti|primiti)\b/;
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
/* se citește de departe, în câteva cuvinte */
const A_SIGN =
  /\b(?:afis|poster|banner|pancart|panou|indicator|etichet|sticker|autocolant|meniu|tricou|sigla|logo|titlu|copert)/;
/* o urare, un toast, un mesaj de rămas-bun: acolo „minunat” nu vinde nimic */
const A_WISH =
  /\b(?:toast|urare[a-z]*|urez|uram|nunta|nuntii|mireas[a-z]*|miri|mirii|botez[a-z]*|aniversar[a-z]*|la multi ani|felicit[a-z]*|condoleant[a-z]*|ramas bun|pensionare[a-z]*)\b/;
