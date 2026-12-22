/* ---------- prețul spus pe față: pe zi, pe bucăți, lăudat, cu un cod; și procentele fără oameni în spate ---------- */
/* Regulile de aici vin din legile Nous despre oferte și despre măsurat. Fiecare funcție primește T, materialul citit de
   checkAd (said: propozițiile; fold: tot textul cu litere mici, fără diacritice; about: textul, plus ce a spus autorul că este),
   și întoarce {ok, detail, x} sau null, când nu e cazul. La o regulă judecată, undefined lasă răspunsul pe seama lui Claude.
   Ce nu e sigur trece în tăcere: o alarmă falsă strică încrederea în toate celelalte. */

/* cuvintele autorului, cum le-a scris el, între ghilimele; un plus din față se pierde la căutare, deci se pune la loc */
const pSaid = (T, hit) =>
  `„${/^\s*\+/.test(hit) ? "+" : ""}${adSaid(T.full, hit.replace(/^\s*\+\s*/, ""))}”`;

/* ---------- vorbește cel care vinde sau doi oameni între ei? ---------- */
/* La „altceva” scriu și prieteni, colegi sau un client supărat, iar din căsuța de acasă materialul vine fără să spună ce e.
   „Îi dau 10 lei pe zi de buzunar” sau „plecați la 14, pentru că meritați” nu vând nimic, deci un preț singur nu ajunge:
   se cere o dovadă că vorbește vânzătorul. Întâi hotărăște ce a spus autorul că este, apoi vorbele din text. */
const P_BUYERS =
  /^\W*(?:(?:o|un) )?(?:ofert|deviz|estimar|newsletter|campani|catalog|pliant|flyer|fluturas|brosur|promo|reclam[ae]\b)|\b(?:client|cumparator|abonat|newsletter)|\b(?:de|pentru) vanz/;
/* apropiații: lor le scrii oricât de lung și din orice motiv */
const P_CLOSE =
  /\b(?:mam[aei]|mami|tat[aei]|tati|bunic[a-z]*|sor[aei]|surio[a-z]*|frat[a-z]*|sot(?:ul|ului|ia|iei)|iubit[a-z]*|logodni[a-z]*|fi(?:ica|icei|ul|ului)(?: mea| mele| meu)?|(?:parintii|copilul|copiii|baiatul|fata) (?:mei|meu|mea|nostru|nostri|noastra)|nepo[a-z]*|unchi[a-z]*|matus[a-z]*|veri?soa?r[a-z]*|cumna[a-z]*|soacr[a-z]*|socr[a-z]*|nas(?:ul|a|ii|ilor)|fin(?:ul|a|ii|ilor)|prieten[a-z]*|famili[a-z]*|cineva drag|impac[a-z]*|despart[a-z]*)\b/;
/* ceilalți cărora le scrii fără să le vinzi ceva: colegi, vecini, doctorul, firma de la care ai cumpărat tu */
const P_OTHERS =
  /\b(?:coleg|echip|sef(?:ul|a|ului|ei)?\b|angajat|vecin|parint|clas[aei]\b|elev|profesor|invatat|educato|antrenor|medic|doctor|proprietar|chirias|administrator|asociati|primari|banc(?:a|ii)\b|curier|furnizor|contabil|catre (?:un |o )?(?:magazin|firm))/;
/* cuvântările și poveștile spun ceva tuturor, dar nu vând */
const P_TOLD = /\b(?:discurs|cuvantar|toast|poveste|poezi|jurnal|slujb|predic|nunt|demisi)/;
/* așa vorbește cel care vinde */
const P_SELLER =
  / (?:comanda(?:ti)?|cumpara(?:ti)?|livram|livrarea?|vand|vindem|de vanzare|oferim|ofert[ae][a-z]*|reducer[a-z]*|promoti[a-z]*|discount|rezerva(?:ti)?|programeaza te|programati va|inscrie te|inscrieti va|aboneaza te|abonati va|profita(?:ti)?|client[a-z]*|produsele|serviciile|in stoc|(?:va|te) asteptam|(?:scrie|suna|scrieti|sunati) ne)(?= )/;
/* așa vorbesc apropiații și cel care a cumpărat: „te pup”, „mă costă”, „mi-au luat” */
const P_HOMELY =
  / (?:(?:te|va) (?:pup|iub[a-z]+)|mi e dor|iubi|dragul meu|draga mea|dragii mei|mam[ai]|tat[ai]|bunic[a-z]*|frate|sora mea|sotul|sotia|ne vedem|hai si tu|vii (?:si tu|cu mine)|crezi ca|ce zici|zi mi|(?:ma|ne|m a|ne a) costat?|mi (?:au|ati|ai|a)|ne (?:au|ati|a) (?:luat|cerut|facturat|taxat|incasat|retinut|trimis)|am (?:platit|luat|gasit|primit|cumparat)|(?:imi|iti) (?:dai|dau|iau)|imi iei|pasui[a-z]*|promit|ala|aia)(?= )/;
const pAt = (re, s) => (re.test(s) ? s.search(re) : Infinity);
/* Cui îi scrie, după ce a spus autorul. „Mesaj pentru colegi, despre un client” e pentru colegi: contează cine e numit
   întâi. „Le vând vecinilor panouri” spune singur că e o vânzare, oricui i-ar fi scris. */
const P_I_SELL = /\b(?:vand|vindem)\b/;
function pTo(T) {
  const what = foldKeep(T.o.what);
  if (P_I_SELL.test(what)) return "buyers";
  const buyers = pAt(P_BUYERS, what),
    people = Math.min(pAt(P_CLOSE, what), pAt(P_OTHERS, what));
  return buyers < people ? "buyers" : people < Infinity ? "people" : "";
}
/* scris între oameni care nu-și vând nimic */
function pPrivate(T) {
  if (!T.any) return false;
  const to = pTo(T);
  return to === "people" || (!to && P_HOMELY.test(adFlat(T.full)));
}
function pSells(T) {
  if (!T.any || pTo(T) === "buyers") return true;
  return !pPrivate(T) && !P_TOLD.test(foldKeep(T.o.what)) && P_SELLER.test(adFlat(T.full));
}

/* un articol, o poveste sau un toast povestesc despre bani; nu cer nimănui bani */
const P_TALE =
  /\b(?:articol|blog|ghid|stire\b|stiri\b|povest|basm|eseu|referat|lecti[ei]\b|manual|scenet|toast|roman(?:ul)?\b|capitol|interviu)/;
const pTale = (T) => T.any && P_TALE.test(foldKeep([T.o.what, T.o.head].join(" ")));

/* Livrarea are regula ei. „Gratuită pentru comenzile de peste 200 de lei” e un prag, iar avansul e o parte din preț: sumele
   astea nu intră la socoteală. */
const P_SHIP =
  /(?:livr|transport|curier|easybox|locker)[^.!?\n\d]{0,30}\d[\d.,]*\s*(?:de\s+)?(?:lei|ron|euro|€)|\d[\d.,]*\s*(?:de\s+)?(?:lei|ron|euro|€)\s*(?:pentru |la |cu )?(?:livr|transport|curier)[a-z]*/g;
const P_FRONT =
  /\bavans[a-z]*\b[^.!?\n\d]{0,30}\d[\d.,]*\s*(?:de\s+)?(?:lei|ron|euro|€)|\d[\d.,]*\s*(?:de\s+)?(?:lei|ron|euro|€)[^.!?\n\d]{0,12}\bavans[a-z]*/g;
const pBare = (s) => [P_SHIP, G_ASIDE, P_FRONT].reduce((t, re) => t.replace(re, " "), s);
const pSums = (s) => moneyIn(pBare(s));
/* scrie o zi sau o oră? „39.90 lei” și „7.900 de lei” sunt bani, nu date */
const pDated = (T) => R_DATE.test(T.fold.replace(R_MONEY, " "));

/* ---------- prețul pe zi ---------- */
/* „3 lei pe zi”, „1,9 lei/zi”, „un leu pe zi”, „99 de bani pe zi” */
const P_DAY =
  /(?<![\d.,a-z])(\d[\d.,]*|un|doi|trei|patru|cinci|zece)\s*(?:de\s+)?(lei|leu|ron|bani|euro|eur|€)\s*(?:\/|pe|in fiecare|la)\s*zi\b/g;
const P_COUNTS = { un: 1, doi: 2, trei: 3, patru: 4, cinci: 5, zece: 10 };
/* Un preț ascuns după alt preț: „cât o cafea”, „atât dai pe un covrig”. Contează doar lângă o vorbă despre bani, altfel e o
   mărime sau un gust. */
const P_COFFEE =
  /\b(?:(?:cat|decat|ca|pretul) (?:o|un|unei|unui)|(?:atat|cat) (?:dai|dati|platesti|platiti) pe (?:o|un)) (?:cafea|cafele|cafeluta|covrig|gogoas[ae]|gogosi|placint[ae]|merdene[a-z]*|croissant|inghetat[ae]|sandvi[sc]i?|ceai|paine|paini|suc|bere|sticla de apa|bilet de (?:autobuz|metrou|tramvai))\b/;
const P_COSTS =
  /\b(?:costa|pret(?:ul)?|platesti|platiti|dai|dati|ieftin[aei]?|pe zi|pe luna)\b|\/ ?zi\b/;
/* vorba care o face să pară mică: fără ea, „15 lei/zi” poate fi un tarif cinstit, pentru ceva ce se plătește cu ziua */
const P_TINY =
  /\b(?:doar|numai|abia|nici (?:macar|(?=\d|un\b|doi\b|trei\b|patru\b|cinci\b))|sub|mai putin (?:de|decat)|mai ieftin decat|echivalentul)\b/;
/* se plătește luni la rând, deci suma pe zi ascunde sigur totalul */
const P_LASTS =
  /\b(?:abonament|aboneaz|aplicati[aei]\b|platforma\b(?! auto)|program(?:ul)? de (?!lucru|vizit|functionar|masa)|software|cont(?:ul)? (?:premium|pro)\b|acces(?:ul)? (?:gratuit )?(?:\d+ (?:de )?zile )?(?:gratuit )?(?:nelimitat|la (?:toate|platforma|curs|lecti|continut|filme|carti))|sala\b|curs(?:ul|uri|urile)?\b|gazduire|hosting|leasing|televiziun|(?<!\bcu )internet|telefonie|asigurar)/;
/* se vinde sau se plătește chiar cu ziua, deci suma pe zi e prețul întreg */
const P_BY_DAY =
  /\b(?:inchiri|chiri[ea]|folosinta|cazar|camping|camer[ae]\b|hotel|pensiun|noapte|nopti|parc(?:ar|hez|heaz)|garaj|depozit|bagaj|rent a car|remorc|trotinet|biciclet|barc[ai]\b|caiac|rulot|cort(?:ul|uri)?\b|schel[ae]|scule|sezlong|umbrel|schi\b|skipass|partie|intrar|bilet|joaca|piscin|strand|muzeu|cowork|birou in|tabar|gradinit|cresa|after ?school|meniu|pranz|cantin|gatit|mancare|masa calda|catering|bon[ae]\b|babysitter|ingrijitor|ingrijire (?:batran|copi|bunic|la domiciliu)|(?:cat|cand) (?:esti|sunteti) (?:plecat|in |la )|cand pleci|plimb|salari|castig[a-z]* (?:intre |pana la |de )?\d|diurn|angaj|zilier|muncitor|loc de munca|(?:plata|se plateste) (?:la|pe|cu) zi|cu ziua|platim|masa de lucru|platesti (?:doar )?(?:cand vii|zilele)|asigurar[a-z]* (?:medicala )?(?:de|pentru) (?:calator|vacant|strainat|concedi))/;
/* bani puși deoparte, donați, cheltuiți pe altceva sau ceruți ca penalizare, nu prețul a ce se vinde: „cafeaua de la colț te
   costă 8 lei pe zi” vorbește de cafea, nu de espressor */
const P_SAVED =
  /\b(?:economis|economie|(?:pun|pune|puneti|pui|punem) deoparte|strang|doneaz|donati|consum|curent|energie|incalz|benzin|motorin|combustibil|navet|hran|cheltui|penaliz|penalit|intarzi|amend|tigar|fumat|buzunar|platesc|(?:ma|ne|m-a|ne-a) costa|(?:cafea|cafeaua|cafelele|cafeluta|covrigul) [^.!?\n]{0,30}\bcosta)/;
/* în lei, cât să se compare între ele */
const pDayLei = ([, n, unit]) =>
  (P_COUNTS[n] ?? moneyNum(n) ?? 0) *
  (unit === "bani" ? 0.01 : /^(?:euro|eur|€)$/.test(unit) ? 5 : 1);

/* Sumele pe zi care pot ascunde prețul. Un abonament îl ascunde oricum; la restul trebuie vorba care micșorează suma și o sumă
   mică: „doar 15 lei pe zi” e de obicei chiar tariful. */
function pDays(S, sure) {
  const counts = (m, s) =>
    sure ? pDayLei(m) <= 60 : pDayLei(m) <= 10 && (P_TINY.test(s) || !/\d/.test(m[1]));
  return S.flatMap((s) => [...s.matchAll(P_DAY)].filter((m) => counts(m, s)));
}
/* Ce ține locul prețului întreg: suma pe zi sau „cât o cafea”. sure: se știe că nu se plătește cu ziua. */
function pHidden(T) {
  if (!pSells(T) || pTale(T) || A_FUND.test(T.about)) return null;
  /* la o parcare, „8 lei pe zi, cât o cafea” e chiar prețul; un bilet care „costă cât o cafea”, fără nicio sumă, îl ascunde */
  if (P_BY_DAY.test(T.about) && T.fold.search(P_DAY) >= 0) return null;
  const S = T.said.map(foldKeep).filter((s) => !P_SAVED.test(s)),
    cup = S.map((s) => P_COSTS.test(s) && P_COFFEE.exec(s)).find(Boolean),
    sure = !!cup || P_LASTS.test(T.about),
    days = pDays(S, sure);
  if (!days.length && !cup) return null;
  const most = Math.max(0, ...days.map(pDayLei)),
    rest = pSums(S.join("\n").replace(P_DAY, " "));
  return { daily: days.length > 0, most, sure, rest, said: pSaid(T, (days[0] || cup)[0]) };
}
function pDaily(T) {
  const H = pHidden(T);
  if (!H) return null;
  const whole = (list) => list.some((v) => v > H.most * 3),
    page = whole(moneyIn(foldKeep(T.o.page)));
  if (whole(H.rest) || /\d\s*(?:\/|pe) ?(?:luna|an)\b/.test(T.fold))
    return { ok: true, detail: "lângă suma pe zi scrie și prețul întreg" };
  /* un bilet „cât o cafea” se plătește o dată */
  const often = H.daily || P_LASTS.test(T.about) || /\bpe (?:zi|luna)\b/.test(T.fold),
    full = often ? "cât plătește omul cu totul, pe lună sau pe an" : "prețul întreg, în lei",
    note = page && T.G ? "; titlul poate apărea fără restul" : "",
    doubt = H.sure ? "" : ". Dacă se plătește chiar cu ziua, spune asta",
    /* Oprește doar unde se știe că nu se plătește cu ziua. E un sfat când pagina la care duce spune prețul întreg, la „cât o
       cafea”, unde nu e nicio cifră, și la o sumă mare, care poate fi chiar prețul unei zile. */
    stops = H.sure && H.daily && H.most <= 20 && !page;
  return {
    ok: false,
    detail: `${H.said}: scrie lângă el ${full}${note || doubt}`,
    ...(stops ? {} : { x: { stop: false, doubt: !H.sure } }),
  };
}

/* ---------- totalul, lăsat pe seama omului ---------- */
/* „+60 de lei”, „cu 60 de lei în plus”; „ne-ați facturat 60 de lei în plus” se plânge, nu vinde */
const P_MORE =
  /(?<![\d.,])\+\s?(\d[\d.,]*)\s*(?:de\s+)?(?:lei|ron|euro|eur|€)|\b(?:pentru|cu|la|doar|numai) (?:doar |numai |inca )?(\d[\d.,]*)\s*(?:de\s+)?(?:lei|ron|euro|eur|€)\s+in plus\b/;
/* Un sos sau un ambalaj în plus nu e o variantă mai mare: suma mică se vede întreagă. Nici banii câștigați nu sunt un preț. */
const P_SIDE =
  /\b(?:livr|transport|curier|easybox|locker|ramburs|sos|topping|extra|garnitur|parmezan|smantan|ambalaj|tva|procesar|montaj|personaliz|grav|decor|castig|economis|salari|venit|incas|profit|bonus|factur)/;
/* Se spune doar diferența ca să pară mică varianta mai scumpă: „cu doar 30 de lei în plus”, „setul mare: +75 lei”. Un adaos
   mic, spus simplu („cu farfurioară: +12 lei”), nu ascunde nimic. */
const P_UP =
  /\b(?:doar|numai|variant[ae]|set(?:ul|uri)?\b|pachet|model|versiun|editi|premium|mai mare|(?:cel|cea) mare)/;
const P_MENU = /\b(?:meniu|restaurant|pizz|burger|cofetar|bistro|cafenea|terasa)/;
/* „mi-ați luat cu 50 de lei în plus”, „am plătit cu 30 în plus”: așa se plânge cel care a cumpărat */
const P_PAID =
  /\b(?:mi|ne|v|i|le)-?(?:au|ati|a)\b[^.!?\n]{0,20}\b(?:luat|cerut|facturat|taxat|incasat)|\b(?:am|ai) (?:platit|dat)\b/;

function pMore(T) {
  if (P_MENU.test(T.about) || !pSells(T)) return null;
  const S = T.said.map((s) => pBare(foldKeep(s))),
    at = S.findIndex((s) => P_MORE.test(s) && P_UP.test(s) && !P_SIDE.test(s) && !P_PAID.test(s));
  if (at < 0) return null;
  const m = P_MORE.exec(S[at]),
    more = moneyNum(m[1] || m[2]),
    /* o sumă din aceeași propoziție e chiar totalul: „cu 60 de lei în plus iei setul mare, 209 lei” */
    near = moneyIn(S[at].replace(m[0], " ")),
    sums = [...new Set(S.flatMap((s) => moneyIn(s.replace(P_MORE, " "))))];
  if (near.length || sums.some((a) => sums.some((b) => Math.abs(b - a - more) < 1)))
    return { ok: true, detail: "la varianta mai scumpă scrie și cât costă cu totul" };
  /* cu mai multe prețuri în text nu știu de la care pornește diferența */
  if (sums.length > 1) return null;
  return {
    ok: false,
    detail: `${pSaid(T, m[0])}: scrie și cât costă cu totul${sums.length ? `, adică ${lei(sums[0] + more)}` : ""}`,
  };
}

/* costurile unei singure lucrări; o listă de tarife are alt rost, iar acolo nu e niciun total */
const P_SUM = "\\d[\\d.,]*\\s*(?:de\\s+)?(?:lei|ron|euro|€)";
/* O bucată are suma ei: „manopera e 900 de lei”, „1.500 de lei pentru transport”. „2.500 de lei, cu montaj” e un preț întreg,
   deci „cu” o scoate. */
const P_PARTS = [
  "manoper",
  "material",
  "(?:transport|livrar|curier|deplasar)",
  "(?:montaj|montar|instalar)",
  "(?:demolar|demontar|dezafect|moloz)",
  "procesar",
  "(?:ambalar|impachetar)",
  "(?:pies[ae]\\b|piesele|kit)",
  "tax[ae]\\b",
  "proiect",
].map(
  (x) =>
    new RegExp(
      `(?<!\\b(?:cu|fara|inclus|inclusiv|include) )\\b${x}[a-z]*\\b[^.;!?\\n\\d]{0,40}?${P_SUM}|${P_SUM}\\s*(?:pentru |la )?${x}`,
    ),
);
const P_OFFER = /\b(?:ofert[aei]|deviz|estimar)/;
/* „oferta noastră de servicii”, „lista de prețuri”: omul alege din ea, deci n-are ce total să vadă */
const P_LIST = /\b(?:servicii|serviciile|tarif|list[aei]\b|preturi|preturile|catalog)/;
const P_TOTAL =
  /\b(?:total|cu totul|in tot\b|suma (?:intreaga|finala)|pret(?:ul)? (?:intreg|final)|tot(?:ul)? impreuna|impreuna (?:fac|costa)|adunate)/;
const P_RATE = /(?:\/|\bpe) ?(?:mp|m2|ml|metru|ora|bucata|buc|zi|kg|persoana)\b|\bde la \d|\btarif/;
/* sumele astea se aleg, nu se adună: „varianta 1: 5.000, varianta 2: 3.000” */
const P_EITHER =
  /\b(?:variant|optiun|optional|alternativ|la alegere|fie\b|daca (?:vreti|vrei|doriti|doresti)|se poate si)/;
/* lucruri care strică adunarea: o parte plătită înainte, o reducere */
const P_ODD = /\b(?:avans|rat[ae]\b|reducer|discount|garantie)/;

/* câte sume au bucata lor; „manoperă și materiale: 3.200 de lei” e o singură sumă */
const pPriced = (S) =>
  new Set(
    S.flatMap((s, i) =>
      P_PARTS.map((re) => re.exec(s))
        .filter(Boolean)
        .map((m) => `${i}:${m.index + m[0].search(/\d/)}`),
    ),
  ).size;
/* „montaj centrală 450, montaj aer condiționat 500” sunt două lucrări din care se alege, nu bucățile uneia */
const pKinds = (S) => P_PARTS.filter((re) => S.some((s) => re.test(s))).length;
/* „300 de lei, plus transport 40 de lei, plus decor 60 de lei”: aici autorul însuși adună */
const P_PLUS = new RegExp(`${P_SUM}(?:\\s*,?\\s*(?:plus\\b|\\+)[^.!?\\n\\d]{0,30}${P_SUM})+`);
function pParts(T) {
  /* doar o ofertă scrisă cuiva are un total; într-un anunț, sumele pot fi la alegere */
  const what = foldKeep([T.o.what, T.o.head].join(" "));
  if (!T.any || !P_OFFER.test(what) || P_LIST.test(what)) return null;
  const S = T.said.map((s) => foldKeep(s).replace(P_FRONT, " ")).filter((s) => moneyIn(s).length),
    sums = S.flatMap(moneyIn),
    parts = pPriced(S),
    added = Math.max(0, ...S.map((s) => moneyIn(P_PLUS.exec(s)?.[0] || "").length));
  if ((parts < 2 || pKinds(S) < 2) && !added) return null;
  if (P_EITHER.test(T.fold) || S.some((s) => P_RATE.test(s))) return null;
  const all = sums.reduce((a, b) => a + b, 0);
  /* „1.050 de lei: masa 900, montajul 150”: cea mai mare e chiar suma celorlalte */
  if (P_TOTAL.test(T.fold) || Math.abs(all - 2 * Math.max(...sums)) < 1)
    return { ok: true, detail: "totalul e scris lângă bucăți" };
  /* socotesc eu doar când fiecare sumă e o bucată din lucrare */
  const plain = (sums.length === parts || sums.length === added) && !P_ODD.test(T.fold);
  return {
    ok: false,
    detail: `sunt ${sums.length} sume de adunat: scrie întâi totalul${plain ? `. La un loc fac ${lei(Math.round(all * 100) / 100)}` : ""}`,
  };
}
/* o singură regulă pentru amândouă: omul nu trebuie să adune */
const pTotal = (T) => {
  const found = [pMore(T), pParts(T)].filter(Boolean);
  return found.find((v) => !v.ok) || found[0] || null;
};

/* ---------- prețul lăudat ---------- */
/* Laude care nu spun nimic nici când suma e lângă ele. „Cel mai mic preț practicat în ultimele 30 de zile” îl cere chiar
   legea, iar „prețul corect: 120 de lei” îndreaptă o greșeală: nu laudă nimic. */
const P_BOAST = [
  "(?:cel mai (?:bun|mic|avantajos)|cele mai (?:bune|mici|avantajoase)) pret(?:uri|urile|ul)?(?! (?:[a-z0-9]+ ){0,4}(?:ultim|30 (?:de )?zile|anterior|precedent))",
  "(?:pret|preturi|preturile) (?:(?:absolut|foarte) )*corecte?",
  "pret(?:ul|urile) (?:e|este|sunt) (?:(?:absolut|foarte) )*corecte?",
  "pret(?:ul|uri|urile)? (?:(?:e|este|sunt|absolut|foarte) )*(?:imbatabile?|fara concurenta|de nerefuzat|incredibile?|senzationale?)",
].join("|");
const P_FIXED = /\b(?:am gresit|greseala|eroare|rectific|corectez|corectam|din greseala)/;
/* la fel, dar așa scriu și clienții în recenzii: pe o pagină cu păreri nu știu cine a spus-o */
const P_RATIO =
  "(?:(?:cel mai bun|excelent|foarte bun|bun) )?raport(?:ul)? (?:(?:excelent|imbatabil|foarte bun|bun) )?calitate pret(?: (?:excelent|imbatabil|foarte bun|bun))?|merita (?:toti |fiecare )?(?:banii|leu|ban)";
const P_OPINIONS =
  /\brecenzi|\bpareri|★|\bstele\b|\b(?:il|o|le|va) recomand\b|\brecomand (?:cu|din|produs|magazin|tuturor)/;
/* ce e între ghilimele a spus altcineva */
const pQuoted = (T) => adFlat((T.full.match(/[„“"«][^„“”"«»]{3,400}[”“"»]/g) || []).join(" . "));
/* laude care țin locul unei sume lipsă; „prețuri speciale pentru firme” spune cui i se dau, deci nu e o laudă */
const P_VAGUE =
  "super pret(?:ul|uri|urile)?|pret(?:ul|uri|urile)? (?:foarte )?speciale?(?! (?:pentru|la) (?:firm|compan|cantit|comenzi|grup|membr|abonat|pension|stude|elev|copii|profesor|revanz))|pret(?:ul|uri|urile)? (?:(?:e|este|sunt|foarte|extrem de|super) )*(?:bun|bune|mic|mici|accesibile?|avantajos|avantajoase|atractive?|competitive?|rezonabile?|excelente?|pentru (?:orice|toate) buzunar[a-z]*)(?! de la \\d)";
/* „am luat casa la un preț bun” e o poveste: la „altceva”, contează doar când chiar se vinde */
const P_SELLING =
  /\b(?:ofert[aei]|vand|vindem|de vanzare|vanzar[a-z]*|comanda(?:ti)?|cumpara(?:ti)?|rezerva(?:ti)?|inscrie|produsele|serviciile|clienti[a-z]*|cliente[a-z]*)\b/;

function pBoast(T) {
  if (T.any && (pTale(T) || !pSells(T) || !P_SELLING.test(T.about))) return null;
  const S = T.said.filter((s) => !/\?\s*$/.test(s)).map(foldKeep),
    /* „cu 30 de lei în plus” și livrarea nu spun cât costă lucrul lăudat */
    priced = S.some((s) => pSums(s.replace(P_MORE, " ")).length),
    list = [P_BOAST, priced ? "" : P_VAGUE, P_OPINIONS.test(T.fold) ? "" : P_RATIO],
    theirs = pQuoted(T),
    fixed = P_FIXED.test(T.fold),
    hits = [...new Set(S.flatMap((s) => rFind(adFlat(s), list.filter(Boolean).join("|"))))]
      .filter((h) => !theirs.includes(` ${h} `) && !(fixed && / corecte?$/.test(h)))
      .slice(0, 3);
  if (!hits.length) return null;
  return {
    ok: false,
    detail: `${hits.map((h) => pSaid(T, h)).join(", ")}: ${priced ? "scoate lauda, lasă suma și spune ce intră în ea" : "scrie suma în locul laudei"}`,
  };
}

/* ---------- procentul fără oamenii lui ---------- */
const P_FOLK =
  "(?:clienti|cliente|cumparator|cumparatoare|femei|barbati|oameni|romani|mame|mamici|parinti|copii|elevi|studenti|cursanti|absolventi|utilizator|cititor|abonati|pacienti|medici|dentisti|stomatologi|dermatologi|specialisti|experti|persoane|participanti|respondenti|voluntar|angajati|posesori|proprietari|soferi)[a-z]*";
const P_GAIN =
  "(?:clicuri|vanzari|comenzi|clienti|vizite|vizitatori|cereri|programari|vizualizari|abonati|rezervari|inscrieri|incasari)[a-z]*";
/* „92% dintre cliente”, „9 din 10 mame”, „trei din patru părinți”, „+40% vânzări”, „vânzările au crescut cu 40%” */
const P_SHARE = new RegExp(
  [
    `\\d{1,3}(?:[.,]\\d+)?\\s?(?:%|la suta) din(?:tre)? (?:(?:cei|cele) (?:care\\b|intrebat[ie]\\b)|${P_FOLK})`,
    `\\b(?:\\d|10|99) din (?:3|4|5|10|100) (?:de )?${P_FOLK}`,
    `\\b(?:unul|una|doi|doua|trei|patru|cinci|sase|sapte|opt|noua) din (?:trei|patru|cinci|zece) ${P_FOLK}`,
    `(?:\\+ ?|\\bcu )\\d{1,3}\\s?% (?:mai mult[ei]? )?${P_GAIN}`,
    `\\b${P_GAIN}(?: [a-z]+){0,2} (?:au crescut|a crescut|cresc|s au dublat)(?: [a-z]+){0,2} cu \\d{1,3}\\s?%`,
    `\\b(?:creste|crestem|am crescut|a crescut|au crescut)(?: [a-z]+){0,2} ${P_GAIN}(?: [a-z]+){0,3} cu \\d{1,3}\\s?%`,
  ].join("|"),
  "g",
);
/* Câți au fost: „212 cliente”, „din 1.200 de comenzi”, „de la 40 la 56”; sau cine a numărat: „un sondaj INS din 2025”, nu
   „studiile arată”. Un 5, un 10 sau un 100 e de obicei cel din „9 din 10”, deci nu spune câți au fost. */
const P_COUNTED = new RegExp(
  `(?<![\\d.,%])(?!(?:[345]|10|100)\\b)\\d[\\d.]*\\+? (?:de )?(?:${P_FOLK}|${P_GAIN}|recenzii|pareri|raspunsuri|afisari|teste|cazuri)\\b|\\bde la \\d[\\d.]* la \\d|\\bn ?= ?\\d|\\b(?:insp?|insse|eurostat|oms|unicef|anpc)\\b|\\bdin (?:grupa|clasa|seria|echipa) (?:mea|noastra|de)\\b|\\b(?:sondaj|barometr|recensamant|cercetar|studiu|raport(?! calitate))[a-z]*[^.!?\\n]{0,60}\\b(?:19|20)\\d\\d\\b`,
);

/* „au venit 9 din 10 părinți” numără chiar oamenii aceia, nu laudă nimic */
const P_CAME =
  /\b(?:au|am) (?:mai |deja )?(?:venit|intrebat|cerut|votat|raspuns|platit|semnat|confirmat|trimis|adus|lipsit|participat|fost prezent)/;
/* La fel „3 din 5 proprietari sunt de acord”, într-un mesaj către administrator: la „altceva”, numărătoarea scurtă contează
   doar când se vinde ceva sau când laudă: „recomandată de 9 din 10 dentiști”. Un procent se cere explicat și într-o
   prezentare, nu și între colegi. */
const P_SHORT_COUNT = /^(?:\d+|[a-z]+) din (?:\d+|trei|patru|cinci|zece) /;
const P_PRAISE = /\b(?:recomand|prefer[ai]?\b|multumit)/;
function pPeople(T) {
  if (pPrivate(T)) return null;
  const sells = pSells(T),
    hits = [
      ...new Set(
        T.said
          .map(foldKeep)
          .filter((s) => !T.any || !P_CAME.test(s))
          .flatMap((s) =>
            [...s.matchAll(P_SHARE)]
              .map((m) => m[0])
              .filter((h) => sells || P_PRAISE.test(s) || !P_SHORT_COUNT.test(h)),
          ),
      ),
    ];
  if (!hits.length) return null;
  if (P_COUNTED.test(T.fold))
    return { ok: true, detail: "lângă procent se vede din câți oameni sau de unde vine" };
  const which = hits
    .slice(0, 2)
    .map((h) => pSaid(T, h))
    .join(", ");
  return {
    ok: false,
    detail: `${which}: scrie din câți oameni a ieșit sau cine i-a numărat. Dacă nu știi, scoate cifra`,
  };
}

/* ---------- codul de reducere ---------- */
/* „codul VARA20”, „voucher de 50 de lei”; nu codul poștal, codul QR, codul firmei sau căsuța „ai un cod?” de pe o pagină */
const P_CODE =
  /\b(?:[Cc]od|COD)(?:ul|UL)?(?:\s+(?:(?:de\s+)?(?:reducere|discount|voucher|cupon)|promo[a-zț]*|(?:DE\s+)?(?:REDUCERE|DISCOUNT)|PROMO[A-ZȚ]*))?\s*:?\s*[„"'“]?(?!(?:QR|CUI|CIF|IBAN|CAEN|EAN|PIN|PUK|OTP|SMS|AWB|RAL|SWIFT|BIC|CNP|CVV|CVC|ISBN|SKU|HEX)\b|RO\d)(?=[A-Z\d-]*[A-Z])[A-Z\d][A-Z\d-]{2,}|\b(?:[Cc]upon|[Vv]oucher)(?:ul|ului)? de (?:reducere|\d+ ?(?:%|de lei|lei))/;
/* „Scaun de birou, cod SC204, redus cu 20%”: fără „codul”, „promo” sau un cuvânt întreg în el, ca VARA20, e codul produsului */
const P_PROMO = /codul|promo|reducere|cupon|voucher|[„"'“]|\b[A-Z]{3,}\d{0,2}$/i;
/* „Folosește codul A52B la ușă”: deschide o poartă, nu o ofertă */
const P_DOOR =
  /\b(?:la|pentru|de la|pe) (?:usa|poarta|intrare|interfon|bariera|seif|lacat|alarma|wi-?fi|garaj|lift|yala)\b/;
/* până când sau la ce merge: una dintre ele arată că autorul s-a gândit la condiții */
const P_TERMS =
  /\b(?:pana|valabil|expira|oricand|fara termen|(?:doar|numai) (?:azi|astazi|maine|in|la|pentru)|(?:prima|orice|urmatoarea|a doua) (?:comanda|cumparatura|vizita|programare|sedere)|peste \d[\d.]*|la fiecare|o singura data|minim|nu se cumuleaza|exclus|in afara de|(?:la|pentru) (?:toat[ea]|orice|tot|intreaga|intregul|produsele))\b/;

/* Un cod poate fi și al internetului din casă. E de reducere când scrie lângă el ce scade; un „folosește codul” ajunge doar
   dacă textul vorbește undeva de o reducere. */
const P_CUTS =
  /\d ?%|\b(?:reduc|discount|promo|economis|mai ieftin|scapi de|gratuit|gratis|cadou|voucher|cupon)/;
const P_USES = /\b(?:folos|introdu|aplic|pune|scrie)/;
/* „Cod: MAMA15.”, singur în propoziția lui, are reducerea în cea de alături; „Cod: SC204.” e tot al produsului */
const P_CODE_ALONE =
  /^\W*(?:cod|COD)(?:ul|UL)?\s*:?\s*[„"'“]?(?=[A-Z]*[AEIOU])[A-Z]{4,}\d{0,2}[”"'“]?\W*$/i;
function pCode(T) {
  const sale = P_CUTS.test(T.fold),
    near = (f) => (P_CUTS.test(f) || (sale && P_USES.test(f))) && !P_DOOR.test(f),
    beside = (i) =>
      P_CODE_ALONE.test(T.said[i]) &&
      [i - 1, i + 1].some((j) => P_CUTS.test(foldKeep(T.said[j] || ""))),
    code = T.said
      .map((s, i) => (near(foldKeep(s)) || beside(i)) && P_CODE.exec(s))
      .find((m) => m && P_PROMO.test(m[0]));
  if (!code) return null;
  return P_TERMS.test(T.fold) || pDated(T) || String(T.o.price?.end || "").trim()
    ? { ok: true, detail: "scrie până când sau la ce merge codul" }
    : {
        ok: false,
        detail: `„${code[0].replace(/[„"'“]/g, "").replace(/\s+/g, " ")}”: scrie până când merge, la ce și de la ce sumă`,
      };
}

/* ---------- „gratuit” și drepturile din lege: când nu apar, Claude nici nu mai e întrebat ---------- */
const P_FREE =
  /\b(?:gratuit[a-z]*|gratis|cadou[a-z]*|bonus[a-z]*|(?:0|zero) lei|fara (?:niciun )?cost(?:uri)?|din partea casei|moca)\b/;
/* O probă care devine abonament: „14 zile gratuit”. „Testare gratuită a vederii” se face o dată și atât, iar „retur gratuit
   30 de zile” sau „service gratuit 24 de luni” sunt promisiuni întregi, nu probe. */
const P_TRIAL =
  /(?<!\b(?:retur|returul|returnare|garanti[ea]|service|servisare|schimb|schimbul|depozitare|depozitam|parcare|livrare|transport|asistenta|consultanta|suport|intretinere)(?: (?:e|este|si))? )\bgratuit[a-z]* (?:timp de |pentru |primele )?\d+ (?:de )?(?:zile|luni|saptamani)|\b\d+ (?:de )?(?:zile|luni|saptamani) (?:de )?(?:proba )?(?:gratuit|gratis)[a-z]*|\bprima luna (?:e |este )?(?:gratuit|gratis)[a-z]*/;
const P_AFTER =
  /\b(?:apoi|dupa (?:aceea|care|proba|cele|primele)|fara (?:card|abonament|contract|plata|(?:nicio |nici o |alte )?obligati)|nu (?:platesti|platiti|te costa|va costa|trebuie sa platesti)|se opreste singur|nu se prelungeste|ramane gratuit)/;
/* omul lasă cardul sau intră într-un abonament; „plata cu cardul” e doar un fel de a plăti */
const P_PAYS = /\babonament|\b(?:introdu|adaug|cere|lasi|lasati|datele)[a-z]* (?:[a-z]+ ){0,2}card/;
/* „transport gratuit peste 150 de lei”: pragul de la care nu se mai plătește livrarea. Între cele două stau doar vorbe de
   legătură: „redusă de la 1.099 lei, livrare gratuită” e un preț tăiat, nu un prag. */
const P_OVER =
  /\b(?:gratuit|gratis)[a-z]*[\s,:(–-]+(?:(?:la|pentru|doar|numai|in|tara|orice|toate|comanda|comenzi|comenzile|cumparaturi|cumparaturile|care|mai|de|o|suma|valoarea) ){0,6}?(?:peste|de la|minim(?:um)?|cel putin|mari de|trec de) (\d[\d.,]*)|\b(?:peste|minim(?:um)?|cel putin|(?:comenzi|comenzile|comanda|cumparaturi|cumparaturile) (?:mai mari )?de(?: la)?) (\d[\d.,]*) (?:de )?(?:lei|ron)[^.!?\n]{0,30}\b(?:gratuit|gratis)/;
const P_FREE_SHIP =
  /\b(?:livrare|livram|transport)[a-z ]{0,14}(?:gratuit|gratis)|\b(?:gratuit|gratis)[a-z ]{0,10}(?:livrare|transport)/;

/* Google poate arăta „Livrare gratuită” singur, fără titlul care spune „peste 150 de lei” */
function pFreeShip({ G, o, price, fold }) {
  const over = P_OVER.exec(`${fold}\n${foldKeep(o.page)}`),
    limit = over && moneyNum(over[1] || over[2]),
    bare = G.all.find((x) => {
      const f = foldKeep(x.t);
      return P_FREE_SHIP.test(f) && !P_OVER.test(f);
    }),
    /* la un produs mai scump decât pragul, livrarea chiar e gratuită; fără preț, nu știu. Avansul și economia nu sunt prețuri. */
    known = [price.now, ...gPrices(`${fold}\n${foldKeep(o.page)}`)].filter(
      (v) => v != null && v !== limit,
    );
  return bare && limit && known.length && Math.min(...known) < limit
    ? `${gAt(bare)}, „${bare.t}”, tace despre „peste ${lei(limit)}”, iar Google îl poate arăta singur: scrie condiția în același rând`
    : "";
}
function pFree(T) {
  if (!P_FREE.test(T.fold)) return T.seen ? null : undefined;
  const ship = T.G ? pFreeShip(T) : "";
  if (ship) return { ok: false, detail: ship };
  const trial = !pPrivate(T) && P_TRIAL.exec(T.fold);
  const lasts = P_LASTS.test(T.about) || P_PAYS.test(T.fold);
  if (trial && lasts && !T.money.length && !P_AFTER.test(T.fold))
    return {
      ok: false,
      detail: `${pSaid(T, trial[0])}: scrie când se termină, cât costă apoi și cum se oprește`,
      /* la un abonament, ce se plătește după probă e chiar prețul; la un curs, e doar o lipsă */
      ...(P_PAYS.test(T.fold) ? {} : { x: { stop: false } }),
    };
  return undefined;
}
/* garanția și returul sunt drepturi din lege; dacă nu se vorbește de ele, nu pot fi date drept cadou */
const P_RIGHTS = /\b(?:garanti|retur|14 zile|24 de luni|2 ani|doi ani|banii inapoi)/;
const pRights = (T) => (T.seen && !P_RIGHTS.test(T.fold) ? null : undefined);
