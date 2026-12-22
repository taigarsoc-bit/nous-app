/* ---------- prețul spus pe față: pe zi, pe bucăți, lăudat, cu un cod; și procentele fără oameni în spate ---------- */
/* Regulile de aici vin din legile Nous despre oferte și despre măsurat. Fiecare funcție primește T, materialul citit de
   checkAd (said: propozițiile; fold: tot textul cu litere mici, fără diacritice; about: textul, plus ce a spus autorul că este),
   și întoarce {ok, detail, x} sau null, când nu e cazul. La o regulă judecată, undefined lasă răspunsul pe seama lui Claude.
   Ce nu e sigur trece în tăcere: o alarmă falsă strică încrederea în toate celelalte. */

/* cuvintele autorului, cum le-a scris el, între ghilimele; un plus din față se pierde la căutare, deci se pune la loc */
const pSaid = (T, hit) =>
  `„${/^\s*\+/.test(hit) ? "+" : ""}${adSaid(T.full, hit.replace(/^\s*\+\s*/, ""))}”`;

/* un articol, o poveste sau un toast povestesc despre bani; nu cer nimănui bani */
const P_TALE =
  /\b(?:articol|blog|ghid|stire\b|stiri\b|povest|basm|eseu|referat|lecti[ei]\b|manual|scenet|toast|roman(?:ul)?\b|capitol|interviu)/;
const pTale = (T) => T.any && P_TALE.test(foldKeep([T.o.what, T.o.head].join(" ")));

/* Livrarea are regula ei, iar „peste 150 de lei” e un prag, nu un preț: sumele astea nu intră la socoteală. */
const P_SHIP =
  /(?:livr|transport|curier|easybox|locker)[^.!?\n\d]{0,30}\d[\d.,]*\s*(?:de\s+)?(?:lei|ron|euro|€)|\d[\d.,]*\s*(?:de\s+)?(?:lei|ron|euro|€)\s*(?:pentru |la |cu )?(?:livr|transport|curier)[a-z]*/g;

/* ---------- prețul pe zi ---------- */
/* „3 lei pe zi”, „1,9 lei/zi”, „un leu pe zi”, „99 de bani pe zi” */
const P_DAY =
  /(?<![\d.,a-z])(\d[\d.,]*|un|doi|trei|patru|cinci|zece)\s*(?:de\s+)?(lei|leu|ron|bani|euro|eur|€)\s*(?:\/|pe|in fiecare|la)\s*zi\b/g;
const P_COUNTS = { un: 1, doi: 2, trei: 3, patru: 4, cinci: 5, zece: 10 };
/* un preț ascuns după alt preț: „cât o cafea”; contează doar lângă o vorbă despre bani, altfel e o mărime sau un gust */
const P_COFFEE =
  /\b(?:cat|decat|ca|pretul) (?:o|un|unei|unui) (?:cafea|cafele|cafeluta|covrig|ceai|paine|paini|suc|bilet de autobuz)\b/;
const P_COSTS =
  /\b(?:costa|pret(?:ul)?|platesti|platiti|dai|dati|ieftin[aei]?|pe zi|pe luna)\b|\/ ?zi\b/;
/* vorba care o face să pară mică: fără ea, „15 lei/zi” poate fi un tarif cinstit, pentru ceva ce se plătește cu ziua */
const P_TINY =
  /\b(?:doar|numai|abia|nici macar|sub|mai putin (?:de|decat)|mai ieftin decat|cat (?:o|un|pretul)|echivalentul|(?:te|va) costa)\b/;
/* se vinde sau se plătește chiar cu ziua, deci suma pe zi e prețul întreg */
const P_BY_DAY =
  /\b(?:inchiri|chiri[ea]|cazar|hotel|pensiun|noapte|nopti|parcar|garaj|rent a car|trotinet|biciclet|barc[ai]\b|caiac|rulot|cort(?:ul|uri)?\b|schel[ae]|scule|sezlong|umbrel|schi\b|skipass|partie|intrar|bilet|joaca|piscin|strand|muzeu|tabar|gradinit|cresa|after ?school|meniu|pranz|cantin|gatit|mancare|catering|bon[ae]\b|babysitter|ingrijitor|ingrijire (?:batran|copi|bunic|la domiciliu)|salari|castig[a-z]* (?:intre |pana la |de )?\d|diurn|angaj|zilier|muncitor|loc de munca|plata (?:la|pe) zi|platim)/;
/* bani puși deoparte, donați, cheltuiți pe altceva sau ceruți ca penalizare, nu prețul a ce se vinde */
const P_SAVED =
  /\b(?:economis|economie|(?:pun|pune|puneti|pui|punem) deoparte|strang|doneaz|donati|consum|curent|energie|incalz|benzin|motorin|cheltui|penaliz|penalit|intarzi|amend)/;
/* în lei, cât să se compare între ele */
const pDayLei = ([, n, unit]) =>
  (P_COUNTS[n] ?? moneyNum(n) ?? 0) *
  (unit === "bani" ? 0.01 : /^(?:euro|eur|€)$/.test(unit) ? 5 : 1);

function pDaily(T) {
  const S = T.said.map(foldKeep).filter((s) => !P_SAVED.test(s)),
    renews = P_RENEWS.test(T.fold) || /\bleasing/.test(T.fold),
    /* Un abonament spus doar pe zi ascunde oricum suma; la altceva trebuie vorba care o micșorează. Peste 60 de lei pe zi se
       plătește de obicei o zi de lucru sau de închiriere. */
    days = S.flatMap((s) =>
      [...s.matchAll(P_DAY)].filter(
        (m) => pDayLei(m) <= 60 && (renews || P_TINY.test(s) || !/\d/.test(m[1])),
      ),
    ),
    cup = S.map((s) => P_COSTS.test(s) && P_COFFEE.exec(s)).find(Boolean);
  if ((!days.length && !cup) || P_BY_DAY.test(T.about) || pTale(T)) return null;
  const most = Math.max(0, ...days.map(pDayLei)),
    rest = moneyIn(S.join("\n").replace(P_DAY, " ").replace(P_SHIP, " "));
  if (rest.some((v) => v > most * 3) || /\d\s*(?:\/|pe) ?(?:luna|an)\b/.test(T.fold))
    return { ok: true, detail: "lângă suma pe zi scrie și prețul întreg" };
  /* Dacă pagina la care duce spune prețul întreg, e un sfat. La fel la „cât o cafea”, unde nu e nicio cifră, și la o sumă
     mare, care poate fi chiar prețul unei zile. */
  const page = moneyIn(foldKeep(T.o.page)).some((v) => v > most * 3);
  return {
    ok: false,
    detail: `${pSaid(T, (days[0] || cup)[0])}: scrie lângă el cât plătește omul cu totul, pe lună sau pe an${page && T.G ? "; titlul poate apărea fără restul" : ""}`,
    ...(!days.length || most > 20 || page ? { x: { stop: false } } : {}),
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

function pMore(T) {
  if (P_MENU.test(T.about)) return null;
  const S = T.said.map((s) => foldKeep(s).replace(P_SHIP, " ")),
    at = S.findIndex((s) => P_MORE.test(s) && P_UP.test(s) && !P_SIDE.test(s));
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
const P_PARTS = [
  "manoper",
  "material",
  "(?:transport|livrar|curier|deplasar)",
  "(?:montaj|montar|instalar)",
  "(?:demolar|demontar|dezafect|moloz)",
  "procesar",
  "(?:ambalar|impachetar)",
  "tax[ae]\\b",
  "proiect",
].map((x) => new RegExp(`\\b${x}`));
const P_OFFER = /\b(?:ofert[aei]|deviz|estimar)/;
const P_TOTAL =
  /\b(?:total|cu totul|in tot\b|suma (?:intreaga|finala)|pret(?:ul)? (?:intreg|final)|tot(?:ul)? impreuna|impreuna (?:fac|costa)|adunate)/;
const P_RATE = /(?:\/|\bpe) ?(?:mp|m2|ml|metru|ora|bucata|buc|zi|kg|persoana)\b|\bde la \d|\btarif/;
/* lucruri care strică adunarea: o parte plătită înainte, ceva la alegere */
const P_ODD = /\b(?:avans|rat[ae]\b|reducer|discount|optional|la alegere|garantie)/;

function pParts(T) {
  /* doar o ofertă scrisă cuiva are un total; într-un anunț, sumele pot fi la alegere */
  if (!T.any || !P_OFFER.test(foldKeep([T.o.what, T.o.head].join(" ")))) return null;
  const S = T.said.map(foldKeep).filter((s) => moneyIn(s).length),
    sums = S.flatMap(moneyIn),
    parts = P_PARTS.filter((re) => S.some((s) => re.test(s)));
  if (parts.length < 2 || sums.length < 2 || S.some((s) => P_RATE.test(s))) return null;
  const all = sums.reduce((a, b) => a + b, 0);
  /* „1.050 de lei: masa 900, montajul 150”: cea mai mare e chiar suma celorlalte */
  if (P_TOTAL.test(T.fold) || Math.abs(all - 2 * Math.max(...sums)) < 1)
    return { ok: true, detail: "totalul e scris lângă bucăți" };
  return {
    ok: false,
    detail: `sunt ${sums.length} sume de adunat: scrie întâi totalul${P_ODD.test(T.fold) ? "" : `. La un loc fac ${lei(Math.round(all * 100) / 100)}`}`,
  };
}
/* o singură regulă pentru amândouă: omul nu trebuie să adune */
const pTotal = (T) => {
  const found = [pMore(T), pParts(T)].filter(Boolean);
  return found.find((v) => !v.ok) || found[0] || null;
};

/* ---------- prețul lăudat ---------- */
/* laude care nu spun nimic nici când suma e lângă ele */
const P_BOAST =
  "(?:cel mai (?:bun|mic|avantajos)|cele mai (?:bune|mici|avantajoase)) pret(?:uri|urile|ul)?(?! (?:din|in|al) ultimele)|pret(?:ul|uri|urile)? (?:(?:e|este|sunt|absolut|foarte) )*(?:imbatabile?|corecte?(?! (?:e|este|era) )|fara concurenta|de nerefuzat|incredibile?|senzationale?)";
/* la fel, dar așa scriu și clienții în recenzii: pe o pagină cu păreri nu știu cine a spus-o */
const P_RATIO =
  "(?:(?:cel mai bun|excelent|foarte bun|bun) )?raport(?:ul)? (?:(?:excelent|imbatabil|foarte bun|bun) )?calitate pret(?: (?:excelent|imbatabil|foarte bun|bun))?|merita (?:toti |fiecare )?(?:banii|leu|ban)";
const P_OPINIONS =
  /\brecenzi|\bpareri|★|\bstele\b|\b(?:il|o|le|va) recomand\b|\brecomand (?:cu|din|produs|magazin|tuturor)/;
/* ce e între ghilimele a spus altcineva */
const pQuoted = (T) => adFlat((T.full.match(/[„“"«][^„“”"«»]{3,400}[”“"»]/g) || []).join(" . "));
/* laude care țin locul unei sume lipsă */
const P_VAGUE =
  "pret(?:ul|uri|urile)? (?:(?:e|este|sunt|foarte|extrem de|super) )*(?:bun|bune|mic|mici|accesibile?|avantajos|avantajoase|atractive?|competitive?|rezonabile?|excelente?|pentru (?:orice|toate) buzunar[a-z]*)(?! de la \\d)";
/* „am luat casa la un preț bun” e o poveste: la „altceva”, contează doar când chiar se vinde */
const P_SELLING =
  /\b(?:ofert[aei]|vand|vindem|de vanzare|vanzar[a-z]*|comanda(?:ti)?|cumpara(?:ti)?|rezerva(?:ti)?|inscrie|produsele|serviciile|clienti[a-z]*|cliente[a-z]*)\b/;

function pBoast(T) {
  if (T.any && (pTale(T) || !P_SELLING.test(T.about))) return null;
  const S = T.said.filter((s) => !/\?\s*$/.test(s)).map(foldKeep),
    /* „cu 30 de lei în plus” și livrarea nu spun cât costă lucrul lăudat */
    priced = S.some((s) => moneyIn(s.replace(P_SHIP, " ").replace(P_MORE, " ")).length),
    list = [P_BOAST, priced ? "" : P_VAGUE, P_OPINIONS.test(T.fold) ? "" : P_RATIO],
    theirs = pQuoted(T),
    hits = [...new Set(S.flatMap((s) => rFind(adFlat(s), list.filter(Boolean).join("|"))))]
      .filter((h) => !theirs.includes(` ${h} `))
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
/* „92% dintre cliente”, „9 din 10 mame”, „+40% vânzări”, „vânzările au crescut cu 40%” */
const P_SHARE = new RegExp(
  [
    `\\d{1,3}(?:[.,]\\d+)?\\s?(?:%|la suta) din(?:tre)? (?:(?:cei|cele) (?:care\\b|intrebat[ie]\\b)|${P_FOLK})`,
    `\\b(?:\\d|10|99) din (?:3|4|5|10|100) (?:de )?${P_FOLK}`,
    `(?:\\+ ?|\\bcu )\\d{1,3}\\s?% (?:mai mult[ei]? )?${P_GAIN}`,
    `\\b${P_GAIN}(?: [a-z]+){0,2} (?:au crescut|a crescut|cresc|s au dublat) cu \\d{1,3}\\s?%`,
    `\\b(?:creste|crestem|am crescut|a crescut|au crescut)(?: [a-z]+){0,2} ${P_GAIN}(?: [a-z]+){0,3} cu \\d{1,3}\\s?%`,
  ].join("|"),
  "g",
);
/* Câți au fost: „212 cliente”, „din 1.200 de comenzi”, „de la 40 la 56”; sau cine a numărat: „un sondaj INS din 2025”, nu
   „studiile arată”. Un 5, un 10 sau un 100 e de obicei cel din „9 din 10”, deci nu spune câți au fost. */
const P_COUNTED = new RegExp(
  `(?<![\\d.,%])(?!(?:[345]|10|100)\\b)\\d[\\d.]*\\+? (?:de )?(?:${P_FOLK}|${P_GAIN}|recenzii|pareri|raspunsuri|afisari|teste|cazuri)\\b|\\bde la \\d[\\d.]* la \\d|\\bn ?= ?\\d|\\b(?:ins|eurostat|oms|unicef|anpc)\\b|\\b(?:sondaj|barometr|recensamant|cercetar|studiu)[a-z]*[^.!?\\n]{0,60}\\b(?:19|20)\\d\\d\\b`,
);

/* „au venit 9 din 10 părinți” numără chiar oamenii aceia, nu laudă nimic */
const P_CAME =
  /\b(?:au|am) (?:mai |deja )?(?:venit|votat|raspuns|platit|semnat|confirmat|trimis|adus|lipsit|participat|fost prezent)/;
function pPeople(T) {
  const hits = [
    ...new Set(
      T.said
        .map(foldKeep)
        .filter((s) => !T.any || !P_CAME.test(s))
        .flatMap((s) => [...s.matchAll(P_SHARE)].map((m) => m[0])),
    ),
  ];
  if (!hits.length) return null;
  return P_COUNTED.test(T.fold)
    ? { ok: true, detail: "lângă procent se vede din câți oameni sau de unde vine" }
    : {
        ok: false,
        detail: `${hits
          .slice(0, 2)
          .map((h) => pSaid(T, h))
          .join(
            ", ",
          )}: scrie din câți oameni a ieșit sau cine i-a numărat. Dacă nu știi, scoate cifra`,
      };
}

/* ---------- codul de reducere ---------- */
/* „codul VARA20”, „voucher de 50 de lei”; nu codul poștal, codul QR, codul firmei sau căsuța „ai un cod?” de pe o pagină */
const P_CODE =
  /\b(?:[Cc]od|COD)(?:ul|UL)?(?:\s+(?:de reducere|promo[a-zț]*))?\s*:?\s*[„"'“]?(?!(?:QR|CUI|CIF|IBAN|CAEN|EAN|PIN|PUK|OTP|SMS|AWB|RAL|SWIFT|BIC|CNP|CVV|CVC|ISBN|SKU|HEX)\b|RO\d)(?=[A-Z\d-]*[A-Z])[A-Z\d][A-Z\d-]{2,}|\b(?:[Cc]upon|[Vv]oucher)(?:ul|ului)? de (?:reducere|\d+ ?(?:%|de lei|lei))/;
/* până când sau la ce merge: una dintre ele arată că autorul s-a gândit la condiții */
const P_TERMS =
  /\b(?:pana|valabil|expira|oricand|fara termen|(?:doar|numai) (?:azi|astazi|maine|in|la|pentru)|(?:prima|orice) comanda|peste \d[\d.]*|la fiecare|minim|nu se cumuleaza|exclus|in afara de|(?:la|pentru) (?:toat[ea]|orice|tot|intreaga|intregul|produsele))\b/;

/* Un cod poate fi al produsului („Cod: RZ-200”) sau al internetului din casă. E de reducere când scrie lângă el ce scade; un
   „folosește codul” ajunge doar dacă textul vorbește undeva de o reducere. */
const P_CUTS =
  /\d ?%|\b(?:reduc|discount|promo|economis|mai ieftin|scapi de|gratuit|gratis|voucher|cupon)/;
const P_USES = /\b(?:folos|introdu|aplic|pune|scrie)/;
function pCode(T) {
  const sale = P_CUTS.test(T.fold),
    near = (s) => P_CUTS.test(s) || (sale && P_USES.test(s)),
    code = T.said.map((s) => near(foldKeep(s)) && P_CODE.exec(s)).find(Boolean);
  if (!code) return null;
  return P_TERMS.test(T.fold) || R_DATE.test(T.fold) || String(T.o.price?.end || "").trim()
    ? { ok: true, detail: "scrie până când sau la ce merge codul" }
    : {
        ok: false,
        detail: `„${code[0].replace(/[„"'“]/g, "").replace(/\s+/g, " ")}”: scrie până când merge, la ce și de la ce sumă`,
      };
}

/* ---------- „gratuit” și drepturile din lege: când nu apar, Claude nici nu mai e întrebat ---------- */
const P_FREE =
  /\b(?:gratuit[a-z]*|gratis|cadou[a-z]*|bonus[a-z]*|(?:0|zero) lei|fara (?:niciun )?cost(?:uri)?|din partea casei|moca)\b/;
/* o probă care devine abonament: „14 zile gratuit”; „testare gratuită a vederii” se face o dată și atât */
const P_TRIAL =
  /\bgratuit[a-z]* (?:timp de |pentru |primele )?\d+ (?:de )?(?:zile|luni|saptamani)|\b\d+ (?:de )?(?:zile|luni|saptamani) (?:de )?(?:proba )?(?:gratuit|gratis)[a-z]*|\bprima luna (?:e |este )?(?:gratuit|gratis)[a-z]*/;
const P_RENEWS =
  /\b(?:abonament|aplicati[aei]|platforma|program(?:ul)? de|software|cont(?:ul)?\b|acces(?:ul)?\b|sala\b|curs(?:ul|uri)?\b|gazduire|hosting)/;
const P_AFTER =
  /\b(?:apoi|dupa (?:aceea|care|proba|cele|primele)|fara (?:card|abonament|contract|plata|(?:nicio |nici o |alte )?obligati)|nu (?:platesti|platiti|te costa|va costa|trebuie sa platesti)|se opreste singur|nu se prelungeste|ramane gratuit)/;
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
  const trial = P_TRIAL.exec(T.fold);
  if (trial && P_RENEWS.test(T.about) && !T.money.length && !P_AFTER.test(T.fold))
    return {
      ok: false,
      detail: `${pSaid(T, trial[0])}: scrie când se termină, cât costă apoi și cum se oprește`,
      /* la un abonament, ce se plătește după probă e chiar prețul; la un curs, e doar o lipsă */
      ...(/\b(?:abonament|card)/.test(T.fold) ? {} : { x: { stop: false } }),
    };
  return undefined;
}
/* garanția și returul sunt drepturi din lege; dacă nu se vorbește de ele, nu pot fi date drept cadou */
const P_RIGHTS = /\b(?:garanti|retur|14 zile|24 de luni|2 ani|doi ani|banii inapoi)/;
const pRights = (T) => (T.seen && !P_RIGHTS.test(T.fold) ? null : undefined);
