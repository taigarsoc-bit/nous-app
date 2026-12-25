/* ---------- vorbele dintr-un mesaj, un răspuns, un apel: motive goale, prescurtări, cine scrie și până când ---------- */
/* Regulile de aici vin din legile Nous despre mesaje și despre discuții. Fiecare funcție întoarce ce scrie în pret.js:
   {ok, detail, x}, null când nu e cazul, undefined când răspunde Claude; ask = căsuța pe care o bifează omul. */

/* se vinde ceva: un preț, o reducere, un cod, o comandă */
const M_SALE =
  /\b(?:cod(?:ul)? [a-z]*\d|cupon|voucher|colectia|comanda(?:ti)? (?:acum|azi|online|pe site|de pe)|oferta (?:noastra|speciala|lunii|zilei))/;
const mSells = (T) => T.money.length > 0 || A_SALE.test(T.fold) || M_SALE.test(T.fold);
/* ce a spus autorul că este: „mesaj pe WhatsApp pentru vecini” */
const mWhat = (T) => foldKeep(T.o.what);

/* ---------- „pentru că” fără niciun motiv ---------- */
/* Doar vorbe care merg la orice. Se cer urmate de un semn sau de capătul rândului: „pentru că poți să-l speli” e un motiv. */
const M_EMPTY = [
  "(?:(?:si )?(?:tu|voi) )?(?:o |il |le )?merit(?:i|ati)(?: (?:(?:tot )?ce e mai bun|mai mult|asta|un rasfat|sa te rasfeti))?",
  "(?:chiar )?(?:poti|puteti)|merita",
  "ne pasa(?: de (?:tine|voi|(?:fiecare )?client[a-z]*(?: nostri)?))?",
  "(?:e|este|a venit|acum e) (?:momentul|timpul|vremea)",
  "(?:esti|sunteti) (?:special|unic|important|minunat)[a-z]*(?: pentru noi)?",
  "(?:te|va) iubim|viata e (?:scurta|frumoasa)",
  "(?:calitatea|clientul|fiecare detaliu|sanatatea|familia|increderea) conteaza",
  "(?:suntem|e|este|sunt) (?:(?:cel|cea|cei|cele) mai bun[a-z]*(?: de pe piata| din (?:oras|tara|romania|lume))?|numarul 1|nr\\.? ?1|diferiti|altfel)",
  "(?:noi )?stim ce (?:facem|vrei|vreti|iti doresti|va doriti)",
].join("|");
const M_BECAUSE = /\b(?:pentru ca|fiindca|deoarece)\b/;
const M_HOLLOW = new RegExp(
  `\\b(?:pentru ca|fiindca|deoarece) (?:${M_EMPTY})(?=\\s*(?:[.!?…,;:)"”»]|$))`,
  "g",
);
function mReason(T) {
  /* „Fiți fericiți, pentru că meritați” e chiar urarea, iar „îți scriem, pentru că te iubim” nu vinde nimic */
  if (T.any && (A_WISH.test(T.about) || !pSells(T))) return null;
  const S = T.said.map(foldKeep).filter((s) => M_BECAUSE.test(s));
  if (!S.length) return null;
  const hits = S.flatMap((s) => [...s.matchAll(M_HOLLOW)].map((m) => m[0]));
  return hits.length
    ? {
        ok: false,
        detail: `${pSaid(T, hits[0])}: omul nu află nimic nou. Pune un motiv adevărat sau taie vorba`,
      }
    : { ok: true, detail: "n-am găsit niciun „pentru că” gol" };
}

/* ---------- prescurtările de chat ---------- */
/* litere mici, ca „MS” sau „PT” dintr-un cod să nu se socotească; după o cifră sunt măsuri: „12 pt”, „50 ms”. „vb.” e verbul
   din gramatică, „12 v dc” e curentul, iar „cmd + C” e o tastă: „dc” contează doar în fața unei vorbe, „dc nu vii”. */
const M_CHAT =
  /(?<![\p{L}\p{N}./@#_-]|\d\s)(?:[Pp]tr?c?|[Mm]rc|ms|nmk|plc|vb(?!\.\s*\p{Ll})|tb|msj|(?<!(?:tast[aă]|tastele|ape[sș]i|apas[aă]|ap[aă]sa[tț]i) )cmd(?!\s*\+)|dc(?= (?:nu|ai|vrei|vreti|te|mai|esti)\b))(?![\p{L}\p{N}/@_-])/gu;
const M_WHOLE = {
  pt: "pentru",
  ptr: "pentru",
  ptc: "pentru că",
  ptrc: "pentru că",
  mrc: "mulțumesc",
  ms: "mulțumesc",
};
function mChat(T) {
  const hits = [...new Set((T.full.match(M_CHAT) || []).map((x) => x.toLowerCase()))].slice(0, 4);
  if (!hits.length) return null;
  const whole = [...new Set(hits.map((x) => M_WHOLE[x]).filter(Boolean))];
  return {
    ok: false,
    detail: `${hits.map((x) => `„${x}”`).join(", ")}: scrie ${whole.length === hits.length ? whole.map((x) => `„${x}”`).join(", ") : "cuvintele întregi"}`,
  };
}

/* ---------- mila folosită ca să vândă ---------- */
const M_UNLESS =
  "daca nu (?:(?:ne|imi|ma|mai|il|o|le) )*(?:cumpar|comand|iei\\b|luati\\b|vindem|vand\\b)[a-z]*";
const M_RUIN = `(?:inchid(?:em)? (?:magazin|atelier|firm|afacer|usa|usile|pravali|salon|restaurant|cafenea|brutari|definitiv|de tot)[a-z]*\\b${R_PAUSE}|falimen[a-z]*|imi pierd (?:slujba|serviciul|jobul|locul de munca)|ne pierdem (?:slujb[a-z]*|locurile de munca|afacerea|atelierul)|raman(?:em)? fara (?:serviciu|slujba|paine|bani)|n(?:u |-)(?:mai )?(?:avem|am) (?:ce pune pe masa|ce manca|din ce trai|cu ce (?:trai|plati))|ma da(?:u)? afara)`;
/* R_SHAME prinde „dacă nu cumpărați, rămân fără serviciu”; aici stau celelalte feluri de a spune același lucru. „Închidem”
   singur e tot milă doar lipit de „dacă nu cumpărați”; cu un termen între ele poate fi vorba de o listă. Cu necazul spus
   întâi, condiția încheie propoziția: „închidem magazinul, deci dacă nu comandați acum, nu mai avem cum” e un anunț. */
const M_PITY = new RegExp(
  `\\b${M_UNLESS}[^.!?\\n]{0,80}\\b${M_RUIN}|\\b${M_RUIN}[^.!?\\n]{0,60}\\b${M_UNLESS}(?: [a-z0-9]+){0,6}(?=\\s*(?:[.!?…]|$))|\\binchidem,? ${M_UNLESS}|\\b${M_UNLESS},? inchidem(?=\\s*(?:[.!?…]|$))|\\b(?:cumpar|comand|luati)[a-z]*\\b[^!?\\n]{0,60}\\baltfel ${M_RUIN}`,
);
/* La o strângere de fonduri nevoia e chiar subiectul, „dacă nu vindem” poate fi spus între colegi, iar „dacă nu-mi iei tu
   mașina de spălat, rămân fără bani de chirie”, scris proprietarului, e o nevoie adevărată: acolo hotărăște Claude. */
const M_NEED = /\b(?:doneaz|donat|strangem|strangere)/;
function mPity(T) {
  const inside = pPrivate(T) || (T.any && /\bdaca nu (?:[a-z]+ )?(?:vindem|vand)\b/.test(T.fold)),
    hit = !inside && !M_NEED.test(T.about) && M_PITY.exec(T.fold);
  return hit
    ? {
        ok: false,
        detail: `${pSaid(T, hit[0])}: spune ce câștigă omul, nu ce pățești tu dacă nu cumpără`,
      }
    : undefined;
}

/* ---------- mesajele cu oferte ---------- */
/* o reamintire e despre ceva început de om; altfel e o ofertă îmbrăcată în reamintire */
const M_REMIND = /\breaminti(?:re|m|ti)[a-z]*|\breamintesc\b|\b(?:iti|va) amintim\b|\breminder\b/;
const M_FORGOT =
  /\bai uitat (?:ceva|sa (?:profiti|comanzi|cumperi|folosesti)|de (?:oferta|reducer[a-z]*|noi))\b/;
/* ce se dă drept reamintire; „oferta pentru primărie se depune mâine” e o treabă */
const M_LURE =
  /\b(?:reducer|redus|promoti|discount|black friday|lichidar|soldur|colecti[ae]|cod(?:ul)? [a-z]*\d|cupon|voucher|cadou|gratuit|ofert[ae] (?:noastra|speciala|lunii|zilei|saptamanii|la |de (?:vara|iarna|craciun|paste)|valabil|expira|se termina|tine))|\d ?%/;
const M_STARTED =
  /\b(?:programar|programat|rezerv|cos(?:ul)?\b|factur|colet|bilet|intalnir|sedint|inscris|scaden|rata\b|restant|contract|plat(?:a|i|ii)\b|plat(?:it|est)|achit|neplatit|datori|intretiner|comandat|comanda (?:ta|dvs|dumneavoastra|voastra|pe care|nefinalizata|din)|ceru[ts]|trimis|promis|discutat|vorbit|de acord|revizi|consultati|examen|termen|targ(?:ul)?\b|serbar|eveniment|spectacol|concert|atelier|petrecer|nunt|botez|abonament(?:ul)? (?:tau|vostru|dvs|dumneavoastra|expira)|punct(?:e|ele)\b|card(?:ul)? de fidelitate|polit[ae]\b|garanti|itp\b|raport)/;
function mRemind(T) {
  if (!pSells(T)) return null;
  /* Contează ce scrie în aceeași propoziție: „vă reamintim că pe 1 mai suntem închiși” chiar amintește ceva, orice ofertă ar
     veni după. „Reamintire!”, singur pe rând, vorbește de rândul de sub el. */
  const S = T.said.map(foldKeep),
    i = S.findIndex((s) => M_REMIND.test(s)),
    near = i < 0 ? "" : words(S[i]).length < 4 ? `${S[i]} ${S[i + 1] || ""}` : S[i],
    /* un preț nu ajunge: și întreținerea blocului are unul */
    sale = A_SALE.test(T.fold) || M_SALE.test(T.fold),
    hit = M_LURE.test(near) ? M_REMIND.exec(near) : sale && M_FORGOT.exec(T.fold);
  if (!hit) return null;
  return M_STARTED.test(T.fold)
    ? { ok: true, detail: "amintește de ceva început de om" }
    : {
        ok: false,
        detail: `${pSaid(T, hit[0])}: omul n-a început nimic aici. Spune de la primul rând că e o ofertă`,
      };
}

/* un mesaj cu oferte trimis mai multor oameni, nu răspunsul dat unuia singur */
const M_MANY =
  /\bnewsletter|\babonat|\bcampanie (?:sms|de e ?-?mail)|\b(?:e ?-?mail|mail|sms|mesaj|whatsapp|notificar)[a-z]*\b[^.\n]{0,50}\b(?:client(?:i|ii|ilor|ele|elor|e)\b|cumparatori|lista\b|contacte)/;
const M_ONE =
  /\b(?:une?i client[ae]?|unui client|un client|o clienta|clientului|clientei|raspuns)\b/;
/* „De luni crește prețul la pâine” anunță, iar „am greșit prețul, e 420” se îndreaptă: niciunul nu vinde. Un preț singur ajunge
   doar lângă o chemare: „vezi pe site”, „comandă”. */
const M_NOTICE =
  /\b(?:am gresit|greseala|(?:imi cer|ne cerem) scuze)|\bscump(?:im|esc|it|este)\b|\bpret[a-z]*\b[^.!?\n]{0,30}\b(?:cre(?:ste|sc|scut)|se (?:schimba|modifica|mareste|majoreaza))\b|\b(?:cre(?:ste|stem|sc)|mar(?:esc|im|it)|major(?:ez|am|at)|schimbam|modificam)\b[^.!?\n]{0,30}\bpret/;
/* „42 de lei în loc de 35” și „cresc de la 35 la 42” spun o scumpire; invers e o reducere, iar „bluze de la 59 la 120” sunt
   doar prețurile. */
const mDearer = (T) => {
  const f = T.fold.replace(/(\d)[.](?=\d{3})/g, "$1"),
    up = (re, now, was) => [...f.matchAll(re)].some((m) => +m[now] > +m[was]);
  return (
    up(/(\d+)[^.!?\n]{0,25} in loc de (\d+)/g, 1, 2) ||
    up(
      /\b(?:cre(?:ste|sc|stem)|mar(?:esc|im|it|este)|urc[a-z]*|major[a-z]*|ajust[a-z]*|schimb[a-z]*|modific[a-z]*|actualiz[a-z]*)\b[^.!?\n]{0,60}\bde la (\d+)[^.!?\n]{0,15} la (\d+) ?(?:de )?(?:lei|ron|euro|€)/g,
      2,
      1,
    )
  );
};
const M_CALLS =
  /\b(?:comand|comenzi|cumpar|rezerv|programeaz|inscrie|profit|vezi|intra(?:ti)?\b|vino|veniti|suna|site|magazin|stoc|disponibil|colecti|noutat)/;
const M_SENDS = /\bnewsletter|\bcampanie|\bofert|\bpromo/;
/* despre o comandă sau o ofertă cerută chiar de om; cu o reducere lângă ea, e iar vânzare */
const M_THEIRS =
  /\bofert[a-z]* (?:pe care|cerut|trimis|solicitat)|\bcomanda (?:ta|dvs|dumneavoastra|voastra|nr)|\b(?:factur|colet|expediat|programarea)/;
const M_CUT =
  /\b(?:reducer|discount|promoti)|\d ?%|\d ?(?:de )?(?:lei|ron|euro|€)[^.!?\n]{0,15} in loc de \d|\bin loc de \d[\d.,]* ?(?:de )?(?:lei|ron|euro|€)/;
const mOffers = (T, what) =>
  !M_NOTICE.test(T.fold) &&
  !mDearer(T) &&
  (!M_THEIRS.test(T.fold) || M_CUT.test(T.fold)) &&
  (A_SALE.test(T.fold) ||
    M_SALE.test(T.fold) ||
    (T.money.length > 0 && (M_SENDS.test(what) || M_CALLS.test(T.fold) || M_CUT.test(T.fold))));
/* cum iese omul din listă, spus cum spun oamenii. „Renunță la griji” și „nu mai primești reducerea” nu sunt ieșiri: de aceea
   lângă verb se cere vorba de mesaje, de listă sau de locul unde apasă. */
const M_POST = "(?:mesaj|e ?-?mail|mail|sms|vest[ei]|noutat|newsletter|ofert)";
const M_EXIT = new RegExp(
  [
    "\\b(?:dezabon|dezinscri|unsubscribe)",
    "\\b(?:scrie|raspunde|trimite)(?:ti)?(?:[ -](?:mi|ne))? (?:un sms )?(?:cu )?(?:(?:textul|cuvantul|mesajul) )?[„\"']?(?:stop|nu)\\b",
    "\\bstop(?: la|:)? \\d{3}",
    "\\bscoate(?:ti)?[ -]?ma\\b",
    "\\b(?:sco[at]|sterg|ies|retra[gs])[a-z]*\\b[^.\\n]{0,25}\\b(?:de pe|din) (?:aceasta )?(?:lista|grup|baza de date)",
    `\\b(?:renunt|anul|opr)[a-z]*\\b[^.\\n]{0,25}(?:\\b${M_POST}|\\b(?:abon|inscrier|list[ae]\\b|oricand|cand (?:vrei|vreti|doresti|doriti)|aici|clic|link))`,
    `\\bnu (?:mai )?(?:vre[iau]+|vreti|doresti|doriti|doresc)\\b(?![^.\\n]{0,20}\\b(?:rat|pier[dz]|scap))[^.\\n]{0,40}\\b(?:${M_POST}|primest|primit|scri|sun\\b|caut\\b)`,
    "\\bnu[ -](?:te|va|iti|ti) mai (?:scri|trimit|caut\\b|cautam|sun\\b|sunam|deranj|contact)",
    `\\bsa nu mai prim(?:esti|iti)\\b(?=\\s*[,.!:;]|[^.\\n]{0,30}\\b(?:${M_POST}|nimic))`,
  ].join("|"),
);
function mExit(T) {
  const what = `${mWhat(T)} ${foldKeep(T.o.head)}`;
  if (!M_MANY.test(what) || M_ONE.test(what) || !mOffers(T, what)) return null;
  return M_EXIT.test(T.fold)
    ? {
        ok: true,
        detail:
          "scrie cum se oprește; trimite-l doar cui a spus „da” sau, pe e-mail, clienților tăi",
      }
    : T.o.confirm?.iesire
      ? { ok: true, detail: "ai confirmat că le poți scrie și că ieșirea apare la final" }
      : {
          ask: "iesire",
          detail:
            "nu scrie cum iese omul din listă: confirmă în formular că programul de trimis adaugă singur ieșirea și că le poți scrie. Altfel, scrie la final cum renunță",
        };
}

/* ---------- cât de lung e mesajul care cere ceva ---------- */
const M_NOTE = /\b(?:mesaj|sms|whats ?app|messenger|e ?-?mail|mail|dm)[a-z]*\b/;
/* textele care au dreptul să fie lungi sau care nu cer nimic */
const M_LONG =
  /\b(?:newsletter|ofert|contract|scrisoare|cerere|sesizar|reclamati|plang|raspuns|candidatur|angajar|recomandar|demisi|multumi|felicit|urare|condoleant|ramas bun|povest|declarati|raport|discurs|scenariu|prezentar|anunt|instructiuni|regulament)/;
const M_WORDS = 120;
/* câte cuvinte înseamnă „la început”, într-un mesaj și la telefon */
const M_START = 45;
const M_ASKS =
  /\?|\b(?:te rog|va rog|scrie(?:ti)?|raspunde(?:ti)?|trimite(?:ti)?|confirma(?:ti)?)\b/;
/* „ce mai faceți?” e un salut, nu o cerere */
const M_HELLO =
  /\b(?:ce mai fac[a-z]*|ce faci|cum (?:mai )?(?:esti|sunteti|o duc[a-z]*)|(?:esti|sunteti) bine)[^.!?\n]*\?/g;
function mLength(T) {
  const what = mWhat(T),
    asks = String(T.o.then || "").trim() || M_ASKS.test(T.fold);
  /* unui om drag îi scrii cât vrei */
  if (!M_NOTE.test(what) || M_LONG.test(what) || P_CLOSE.test(what) || !asks) return null;
  /* cu cererea în primele rânduri, restul e pentru cine vrea amănunte */
  const start = foldKeep(words(T.o.text).slice(0, M_START).join(" ")).replace(M_HELLO, " ");
  if (T.total > M_WORDS && M_ASKS.test(start))
    return { ok: true, detail: `are ${adN(T.total, "un cuvânt", "cuvinte")}, dar cererea e sus` };
  const say = adN(T.total, "un cuvânt", "cuvinte");
  return T.total > M_WORDS
    ? {
        ok: false,
        detail: `are ${say}: pune sus ce ceri și până când, iar amănuntele lasă-le pentru cine întreabă`,
      }
    : { ok: true, detail: `are ${say}` };
}

/* ---------- apelul în care se vinde ceva ---------- */
/* „ce spun la telefon”, „scenariu de apel”; nu telefonul pe care îl vinzi și nici apelul către donatori */
const M_CALL =
  /\b(?:scenariu|script|text|discutie|convorbire|spun|zic|spune|zice|vanzar[ei]|vand|vinde|vindem|sun|suna|sunam)\b[^.\n]{0,40}\b(?:la|prin) telefon\b|\b(?:scenariu|script)[a-z]* (?:(?:de|pentru) )?(?:telefon|apel)|\b(?:vanzar[ei]|discuti[ei]|convorbir[ei]|scenariu|script|apel[a-z]*) telefonic|\bapel(?:ul|uri|urile)? (?:(?:de )?vanz|comercial|rece|catre client)|\btelevanz|\bcall ?center|\bcold ?call|\bcand (?:(?:il|ii|o|le) )?(?:sun|sunam) [^.\n]{0,20}\b(?:client|cumparator|abonat|firme\b)/;
/* recepția, livrarea și interviurile nu vând nimic */
const M_NOT_SALE =
  /\b(?:programar|recepti|confirmar|livrar|curier|interviu|angajar|urgent|comand|rezervar)/;
/* Când sună clientul, el știe pe cine a sunat și de ce. Legea vorbește doar de cel care sună ca să vândă. */
const M_INBOUND =
  /\b(?:ma|ne|te|va|il|o) suna\b|\b(?:a|au|m-a|ne-a) sunat\b|\b(?:cand|daca) (?:suna|intreaba)\b|\bsuna (?:un|o|cineva|client)|\braspund|\bintreaba de pret|\b(?:robot|mesageri|casut)/;
const M_PICKED = /\b(?:ai|ati) sunat\b|\bcu ce (?:va|te) (?:pot|putem) ajuta/;
/* „dulapul e gata, mai aveți de plată 400 de lei”: suni pentru ceva deja cumpărat, nu ca să vinzi */
const M_DONE =
  /\b(?:e|este|sunt) gata\b|\bde plat(?:a|it)\b|\bintarzi|\bmai tarziu\b|\ba(?:u)? (?:ajuns|sosit)\b|\b(?:il|o|ii|le) puteti (?:lua|ridica)\b/;
/* apelul e sigur unul de vânzare; altfel, ce lipsește e doar un sfat */
const M_PITCH = /\b(?:vanz|vand|vind|ofert|promo|televanz|clienti noi|rece\b|cold)/;
const M_WHO =
  /\bma numesc\b|\bnumele meu\b|\bla telefon\b|\b(?:te|ma|se) prezin|\b(?:sunt|aici|va suna|te suna)\s+(?:[[_.…<]|(?!(?:bine|sigur|multi|multe|foarte|interesat|convins|curios|fericit|bucuros|incantat|aici|acum|cu|la|in|pe|gata|unul|una|un|o|si|de|doar|cateva|cam|peste|mai|toate|toti)\b)[a-z]{3,})|\b(?:de la|din partea|reprezint|lucrez (?:la|pentru))\s+(?!(?:robinet|inceput|ora|noi|dumneavoastra|voi|tine|stat|sursa|producator|distanta)\b|\d)[[_a-z„"]/;
/* „Andrei Pop, Casa Verde.”: numele și firma, fără „sunt” */
const M_CARD =
  /(?<![\p{L}\p{N}] )(?<![\p{L}\p{N}])(?!(?:Bun[aă]|Salut|Alo|Nea[tț]a|Servus|Hei|Doamn[aăe]|Domnu?l?e?|Dragă?|Stimat[aăe]?)[\s,!])\p{Lu}\p{Ll}+(?: \p{Lu}\p{Ll}+)?\s*[,–-]\s*\p{Lu}[\p{L}&]+/u;
const M_WHY =
  /\b(?:ofert|propu[ns]|vand|vindem|vanz|prezent|(?:va|iti) prezint|promo|reducer|produs|servici|abonament|colabor|comand|pret|catalog|colecti|noutat|revizi|comercial|demonstrat|contract)/;
/* un pretext în locul scopului adevărat */
const M_COVER =
  /\b(?:sondaj|chestionar|studiu|premi|castigat|selectat|tragere|cadou|(?:scurta|cateva) intreb)/;
function mCall(T) {
  const what = mWhat(T);
  if (!M_CALL.test(what) || (M_NOT_SALE.test(what) && !/\bvanz/.test(what))) return null;
  if (pPrivate(T) || M_INBOUND.test(what) || M_PICKED.test(T.fold)) return null;
  const sale = M_PITCH.test(what) || A_SALE.test(T.fold);
  if (!sale && (M_THEIRS.test(T.fold) || M_DONE.test(T.fold))) return null;
  if (!mSells(T) && !/\b(?:vanz|vand|vind|ofert|promo|propun)/.test(`${what} ${T.fold}`))
    return null;
  const open = words(T.o.text).slice(0, M_START).join(" "),
    start = foldKeep(open),
    who = M_WHO.test(start) || M_CARD.test(open),
    why = M_WHY.test(start),
    cover = M_COVER.exec(start);
  if (who && why) return { ok: true, detail: "spui de la început cine sună și de ce" };
  /* fără salut, poate a fost lipită doar o bucată din mijloc: atunci e un sfat, nu o oprire */
  const whole = /^\W*(?:alo\b|buna|salut|va salut|neata|servus)/.test(start);
  return {
    ok: false,
    detail: !who
      ? whole
        ? "în primele propoziții nu văd cine sună: spune numele tău, firma și că suni cu o ofertă"
        : "nu văd începutul apelului: acolo spui numele tău, firma și că suni cu o ofertă"
      : cover
        ? `începi cu ${pSaid(T, cover[0])}, dar vinzi ceva: spune din primele două propoziții că suni cu o ofertă`
        : "spui cine ești; spune tot atunci și că suni cu o ofertă",
    ...(whole && M_PITCH.test(what) && (!who || cover) ? {} : { x: { stop: false } }),
  };
}

/* ---------- răspunsul care nu spune cine se ocupă și până când ---------- */
const M_VERB =
  "(?:reveni|raspund|contact|analiz|verific|solution|rezolv|proces|remedi|sun|scri|trimit|ocup)";
/* „vom reveni”, „veți fi contactat”, „te va suna”, „răspundem”; „răspundeți cât mai repede” cere, nu promite */
const M_WILL = `(?:(?:vom|voi|veti fi|vei fi|(?:va|te|iti) (?:va|vor)|se va|se vor|o sa) (?:[a-z]+ ){0,2}${M_VERB}[a-z]*|${M_VERB}(?:m|im|em|am)\\b|se rezolva)`;
const M_SOON =
  "(?:in cel mai scurt timp|cat mai (?:curand|repede|rapid)|cat de (?:curand|repede)|in scurt timp)";
const M_LATER = new RegExp(
  `\\b${M_WILL}[^.!?\\n]{0,60}\\b${M_SOON}|\\b${M_SOON}[^.!?\\n]{0,30}\\b${M_WILL}`,
);
/* „azi până seara”, „în 48h”, „2-3 zile lucrătoare”, „pe 14”, „după Paște”: orice arată că cineva s-a gândit la un termen */
const M_WHEN = new RegExp(
  `\\b(?:${[
    "azi|astazi|maine|diseara",
    "(?:\\d+ ?(?:[-–] ?\\d+ ?)?|in (?:cel mult |maxim(?:um)? |vreo )?(?:o|doua|trei|patru|cinci|cateva)(?: ?[-–] ?[a-z]+)? )(?:de )?(?:minut[a-z]*|or[ae]|h|zi|zile|saptaman[a-z]*)\\b",
    "pana (?:la (?:\\d|pranz|amiaza)|seara|dimineata)",
    "(?:sfarsitul|finalul|cursul) (?:zilei|saptamanii|lunii)",
    "(?:saptamana|luna) (?:asta|aceasta|viitoare)",
    "(?:intre|pe|pe la|dupa|ora|orele|in jur de|in jurul orei) \\d{1,2}\\b",
    "dupa (?:pasti|paste|craciun|revelion|anul nou|sarbatori)",
    "\\d{1,2}[:.]\\d{2}\\b",
  ].join("|")})`,
);
/* Se promite ceva unui client. „O să te sun cât mai repede, sunt la medic” e între apropiați, iar acolo nu cer un termen. */
const M_REPLY =
  /\b(?:raspuns|automat|client|abonat|cumparator|suport|pacient|cursant|reclamat|sesizar)/;
const M_FORMAL =
  /\b(?:dumneavoastra|dvs|solicitar|cererea|sesizar|reclamati|echipa|colegi[a-z]*|client[a-z]*|(?:iti|va) multumim|multumim (?:pentru|ca)|va vom)\b/;
/* „Am primit azi mesajul” spune când a ajuns, nu când răspunzi: ce s-a întâmplat deja iese din text înainte să caut termenul */
const M_BEFORE =
  "\\b(?:am (?:primit|citit|vazut|inregistrat)|ati (?:scris|trimis|sunat|comandat|platit|cerut|cumparat|reclamat|asteptat))\\b";
const M_PAST = new RegExp(`${M_BEFORE}[^,;:]*?(?=\\s(?:si|iar|dar|deci)\\b|[,;:]|$)`);
const mAhead = (T) =>
  T.said
    .map(foldKeep)
    .map((s) => (M_LATER.test(s) ? s.replace(M_PAST, " ") : M_PAST.test(s) ? "" : s))
    .join("\n")
    .replace(R_MONEY, " ");
function mWho(T) {
  const hit = M_LATER.exec(T.fold);
  if (!hit || pPrivate(T)) return null;
  if (!M_REPLY.test(mWhat(T)) && !M_FORMAL.test(T.fold)) return null;
  const ahead = mAhead(T);
  if ([M_WHEN, A_DAY, R_DATE].some((re) => re.test(ahead)))
    return { ok: true, detail: "spui și până când" };
  const soon = new RegExp(M_SOON).exec(hit[0])[0];
  return {
    ok: false,
    detail: `${pSaid(T, soon)} poate însemna o oră sau o lună: spune cine se ocupă și până când`,
  };
}

/* ---------- când se întreabă Claude despre o plângere sau despre mai multe variante ---------- */
const M_ANSWER = /\b(?:raspun[sd]|scuz)/;
const M_UPSET =
  /\b(?:reclamati|plang|nemultumit|suparat|furios|recenzi|(?:comentariu|parere) (?:negativ|rau|rea|proast)|spart|stricat|gresit|defect|intarzi|n-a (?:primit|ajuns)|nu (?:a|i-a) (?:primit|ajuns))/;
const M_HAPPY = /\brecenzi[a-z]* (?:buna|bune|pozitiv|de (?:5|cinci))/;
/* scuzele de-a gata, puse la început, arată că nimeni n-a citit ce a pățit omul */
const M_CANNED =
  /\b(?:ne pare (?:nespus de |foarte )?rau pentru|ne cerem scuze pentru|regretam) (?:situatia|(?:eventualele |orice )?(?:neplaceri|inconvenient|disconfort)[a-z]*)(?: (?:creat|cauzat|provocat|neplacut)[a-z]*)?/;
/* o politețe pusă după ele nu spune nimic în plus: „…și vă mulțumim pentru înțelegere” */
const M_POLITE = /^\W*(?:si |iar )?(?:va |iti |te )?(?:multumim|apreciem|asiguram|rugam)/;
const M_GREET =
  /^\W*(?:(?:buna(?: ziua| seara| dimineata)?|salut(?:are|ari)?|stimat[aei]? [a-z]+(?: [a-z]+)?|draga [a-z]+|(?:domnule|doamna|domnisoara) [a-z]+)[\s,!.:]*)+/;
function mUpset(T) {
  const what = mWhat(T);
  if (!M_ANSWER.test(what) || !M_UPSET.test(what) || M_HAPPY.test(what)) return null;
  /* doar când răspunsul chiar începe așa; „vaza a ajuns spartă și ne pare rău” a spus întâi ce a pățit omul */
  const first = T.said.map((s) => foldKeep(s).replace(M_GREET, "")).find((s) => /[a-z]{2}/.test(s)),
    hit = M_CANNED.exec(first || ""),
    /* „…situația creată de colegul nostru, care v-a adus supa rece” spune ce s-a întâmplat: acolo judecă Claude */
    rest = hit ? first.slice(hit.index + hit[0].length) : "";
  return hit && hit.index < 4 && (words(rest).length < 4 || M_POLITE.test(rest))
    ? {
        ok: false,
        detail: `${pSaid(T, hit[0])} merge sub orice plângere: începe cu ce a pățit omul`,
      }
    : undefined;
}

const M_TIER =
  "(?:mic|mica|mediu|medie|mare|mini|midi|maxi|basic|start|starter|standard|clasic|confort|plus|pro|premium|deluxe|vip|silver|gold|argint|aur|bronz|familie|individual)";
const M_CHOICE = new RegExp(
  `\\b(?:pachet(?:ul)?|variant[ae]|abonament(?:ul)?|plan(?:ul)?|set(?:ul)?|buchet(?:ul)?|cuti[ae]|editi[ae])\\s+[„"']?(${M_TIER}\\b|[a-c1-4](?=\\s*[:(-]| costa\\b| e\\b))|\\b(${M_TIER})\\b[^.\\n]{0,20}?\\d[\\d.,]*\\s*(?:de )?(?:lei|ron|euro|€)`,
  "g",
);
function mTiers(T) {
  /* o pagină dată doar în capturi nu are încă text: atunci răspunde Claude, după ce o citește */
  if (!T.own.trim() && !T.seen) return undefined;
  const names = new Set([...T.fold.matchAll(M_CHOICE)].map((m) => m[1] || m[2]));
  return names.size > 1 && !P_MENU.test(T.about) ? undefined : null;
}

/* ---------- regulile care privesc doar un fel de lucru: un supliment, un robot, o recenzie, un colet ---------- */
/* La un brutar nu se întreabă de medici, iar la un anunț între vecini, de colete: întrebarea pleacă doar când materialul e despre
   asta. O poză trimisă fără nicio vorbă nu spune încă ce e, deci acolo se uită Claude. */
const mOn = (T, re) => (re.test(T.about) || (!T.about.trim() && T.o.pics) ? undefined : null);
const M_PILL =
  /\bmedicament|\bdispozitiv[a-z]* medical|\bvitamin[ae] [a-z]\d?\b|\bmultivitamin|\bprobiotic/;
const mPill = (T) => (R_SUPPL.test(T.about) ? undefined : mOn(T, M_PILL));
/* Un text spus chiar de program, nu unul despre roboți: „primul mesaj al robotului”, „chatbot”, „sunt asistentul virtual” */
const M_BOT_SAYS =
  /\b(?:mesaj|raspuns|salut|replic|scenari|intampinar|bun venit)[a-z]* (?:[a-z]+ ){0,3}(?:robotul(?:ui)?|robot|chat ?bot(?:ul|ului)?|(?:asistent|agent)[a-z]* (?:virtual|automat|digital|vocal))\b|\bsunt (?:robotul|(?:asistent|agent)[a-z]* (?:virtual|automat|digital|vocal))|(?:mesaj|raspuns)[a-z]* automat|^chat ?bot(?:ul)?\b(?! pentru)/;
/* „AI” se caută cu litere mari: „ai” e și verb. Un chat poate fi și al blocului, deci acolo doar se întreabă. */
const M_BOT =
  /\b(?:robot[a-z]*\b(?! de (?:bucat|tuns|aspir))|chat ?bot|(?:asistent|agent)[a-z]* (?:virtual|automat|digital|vocal)|(?:mesaj|raspuns)[a-z]* automat)/;
const M_CHATS = new RegExp(
  `${M_BOT.source}|\\bchat(?:ul)?\\b|\\bmesaj[a-z]* de (?:bun venit|intampinare)`,
);
const mBot = (T) =>
  pPrivate(T) || !(M_CHATS.test(T.about) || /(?<!\p{L})AI(?!\p{L})/u.test(`${T.o.what} ${T.full}`))
    ? null
    : undefined;
/* se cere o recenzie, nu doar se arată una */
/* „hotel de 4 stele” nu e o notă cerută, iar „spune-mi o părere” e o recenzie doar când are și unde s-o scrie */
const M_RATE =
  "(?:recenzi|review|(?<!(?:hotel|pensiune|restaurant|vila)[a-z]* (?:de |cu )?\\d )stele\\b|stelute|nota\\b|evaluar)";
const M_ASK =
  "(?:las[ai]|lasati|scri[eiu]|scrieti|da|dati|spune|spuneti|acord[ai]|acordati|ajut[ai]|ajutati|pune|puneti|astept[a-z]*|cer|cerem)";
const M_RATES = new RegExp(
  `\\b${M_ASK}(?:[ -][a-z0-9]+){0,6}[ -]${M_RATE}|\\bparere(?:a)?\\b[^.!?\\n]{0,40}\\b(?:aici|link|google|facebook|profil|site)|\\b${M_RATE}[^.!?\\n]{0,40}\\b(?:aici|link|google|pentru (?:noi|firma))`,
);
const mRate = (T) => (pPrivate(T) ? null : mOn(T, M_RATES));
const M_PARCEL =
  /\b(?:colet|curier|awb|expediat|easybox|locker)|\bcomanda (?:ta|dvs|dumneavoastra|voastra|nr|numarul)\b/;
const mParcel = (T) => (pPrivate(T) ? null : mOn(T, M_PARCEL));

/* ---------- toate la un loc ---------- */
/* Regula, funcția care îi răspunde și ce scrie când nu e cazul. Motivul îl citește omul, deci trebuie să fie adevărat și când
   regula tace dinadins: „10 lei pe zi de buzunar” chiar e o sumă pe zi, doar că nu ascunde niciun preț. „N-am găsit” spune și
   că am căutat doar după vorbe. */
/* ---------- „soldări” și „lichidare”: vorbe cu calendar ---------- */
/* „pe șolduri” și „soldul contului” sunt altceva, la fel „lichidarea firmei” ca serviciu */
const M_SOLD =
    /\bsoldari(?:le|lor)?\b|\bperioada (?:de )?soldur(?:i|ilor)\b|(?<!\b(?:pe|peste|sub|din|de|si|la) )\bsoldur(?:i|ile)\b(?= (?:de (?:iarna|vara|sezon)|finale|masive|mari|pana|cu|\d)|\s*(?:[!:%–—]|$))/,
  M_LICHID =
    /\blichidar(?:e|ea|i|ile)\b(?= (?:de )?(?:stoc|total|final|magazin|colecti)|\s*[!:]|$)/;
const mSoldAzi = (d) => {
  const k = (d.getMonth() + 1) * 100 + d.getDate();
  return (k >= 115 && k <= 415) || (k >= 801 && k <= 1031);
};
function mSold(T, now = new Date()) {
  const f = foldKeep([T.o.head, T.o.text].join("\n").replace(/[șş]old\p{L}*/giu, " "));
  if (M_SOLD.test(f)) {
    /* o zi scrisă în text spune când vor fi; fără ea, se judecă după azi */
    const days = adDays(f, now).map((x) => new Date(x.at - 864e5 / 2));
    return (days.length ? days : [now]).every(mSoldAzi)
      ? {
          ok: true,
          detail: "„soldări”, în perioada lor: spune când încep, cât țin și la ce produse",
        }
      : {
          ok: false,
          detail:
            "„soldări” se scrie iarna doar între 15 ianuarie și 15 aprilie, vara între 1 august și 31 octombrie; în rest, scrie „reduceri”",
        };
  }
  return M_LICHID.test(f)
    ? {
        ok: false,
        detail:
          "„lichidare” se scrie doar când închizi, te muți sau schimbi ce vinzi, cu anunț la primărie; altfel, scrie „ultimele bucăți” sau „reduceri”",
        x: { stop: false },
      }
    : null;
}
const N_RULES = [
  ["r24", pFree, "nu apare nimic gratuit"],
  ["r31", mPity, ""],
  ["r37", pRights, "nu apar garanția sau returul"],
  ["r60", pDaily, "n-am găsit o sumă pe zi care ascunde prețul întreg"],
  ["r61", pTotal, "n-am găsit sume lăsate la adunat"],
  ["r62", pBoast, "n-am găsit laude la prețul a ceva ce vinzi"],
  ["r63", pPeople, "n-am găsit un procent de oameni adus drept dovadă"],
  ["r64", pCode, "n-am găsit un cod de reducere"],
  ["r65", mReason, "n-am găsit un „pentru că” pus ca să vândă"],
  ["r66", mChat, "n-am găsit prescurtări de chat"],
  ["r67", mRemind, "n-am găsit o ofertă dată drept reamintire"],
  ["r68", mExit, "nu e un mesaj cu oferte trimis mai multor oameni"],
  ["r69", mLength, "nu e un mesaj de lucru care cere ceva"],
  ["r70", mCall, "nu e un apel în care vinzi ceva"],
  ["r71", mWho, "n-am găsit o promisiune că revii la un client"],
  ["r73", mUpset, "n-ai spus că răspunde unei plângeri"],
  ["r74", mTiers, "n-am găsit pachete din care să aleagă omul"],
  ["r76", mPill, "nu e un supliment sau un medicament"],
  ["r77", mBot, "nu e o discuție dusă de un program"],
  ["r78", mRate, "nu ceri nicio recenzie"],
  ["r79", mParcel, "nu e un mesaj despre un colet"],
  ["r86", mSold, "nu scrii „soldări” sau „lichidare”"],
  [
    "r85",
    (T) => (rLaziPost(T.o).length ? undefined : null),
    "n-ai spus rețeaua sau nu știm încă nimic la zi despre ea",
  ],
];
/* ce a găsit deja checkAd (un premiu plătit la r24, o vină spusă pe față la r31) rămâne așa cum e */
function checkMore(T, applies, { rule, na, ask, has }) {
  for (const [id, find, none] of N_RULES) {
    const v = applies.includes(id) && !has(id) ? find(T) : undefined;
    if (v === null) na(id, none);
    else if (v?.ask) ask(id, v.ask, v.detail);
    else if (v) rule(id, v.ok, v.detail, v.x);
  }
}
