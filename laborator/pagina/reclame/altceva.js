/* ---------- orice altceva decât o reclamă: aceleași reguli, cu altă măsură ---------- */
/* Un mesaj între vecini, un meniu sau un discurs folosesc aceleași vorbe ca o reclamă, dar cu alt rost: „până vineri”, „doar
   azi: plăcintă”, „mai sunt 5 colegi”, „4.500 de lei pe lună” la un anunț de angajare. Aici se despart cele care chiar grăbesc,
   ascund sau promit de cele care doar informează. Toate caută în text fără diacritice (foldKeep, adFlat). */
const A_DAY = /\b(?:maine|poimaine|diseara|luni|marti|miercuri|joi|vineri|sambata|duminica)\b/;
/* se vinde ceva, nu doar se anunță */
const A_SALE =
  /\b(?:reducer[a-z]*|redus[aei]?|discount[a-z]*|ofert[a-z]*|promoti[a-z]*|black friday|solduri|lichidare)\b/;
/* programul de lucru: „deschis doar până la 14” nu grăbește pe nimeni */
const A_HOURS =
  /\b(?:deschis[a-z]*|inchis[a-z]*|inchidem|deschidem|program(?:ul)?|orar(?:ul)?|lucram|servim)\b/;
/* graba fără niciun termen */
const A_PUSH =
  "grabeste te|grabiti va|nu rata[a-z ]*|profita(?:ti)? acum|oferta limitata|timp limitat|perioada limitata|cat mai e timp|contra (?:timp|cronometru)|pana epuizam|inainte sa fie prea tarziu|doar acum|ultima sansa";
/* Cuvintele care grăbesc și dacă au un termen. Întoarce {hits, dated}: fără dated, graba e fără temei. */
function anyHurry(sents, end) {
  const S = sents.map((s) => ({ f: foldKeep(s), hits: rFind(adFlat(s), R_HURRY) })),
    on = S.filter((x) => x.hits.length && !(A_HOURS.test(x.f) && !A_SALE.test(x.f))),
    hits = [...new Set(on.flatMap((x) => x.hits))],
    all = S.map((x) => x.f).join("\n"),
    sale = A_SALE.test(all),
    /* „azi” e un termen la un meniu; la o ofertă, cine citește mâine nu știe ce zi era */
    day = on.some((x) => A_DAY.test(x.f) || (!sale && /\b(?:azi|astazi)\b/.test(x.f))),
    dated = R_DATE.test(all) || !!String(end || "").trim() || day;
  return {
    hits,
    /* „e ultima șansă să salvăm parcul” nu e o ofertă: întreb, nu opresc */
    dated:
      dated ||
      (!sale && hits.every((h) => h === "ultima sansa" || !new RegExp(`^(?:${A_PUSH})$`).test(h))),
  };
}
/* lucruri puține: doar când numărul e al unor locuri sau bucăți */
const A_FEW =
  /\b(?:locuri|loc|bucat[a-z]*|exemplar[a-z]*|bilet[a-z]*|produs[a-z]*|perech[a-z]*|porti[a-z]*|camer[a-z]*|mese|piese|cutii|sticle|kilograme|kg)\b/;
function anyStock(sents) {
  const S = sents
    .map((s) => ({ f: foldKeep(s), hits: rFind(adFlat(s), R_STOCK) }))
    .filter((x) => x.hits.length && (x.hits.some((h) => !/\d$/.test(h)) || A_FEW.test(x.f)));
  return {
    hits: [...new Set(S.flatMap((x) => x.hits))],
    counted: S.every((x) => /\d/.test(x.f)),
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
      R_CUT.test(f) &&
      /\d\s?%|\d\s*(?:lei|ron|euro|€)|\bpret|\bprodus|\bmagazin|\bcomenzi?\b/.test(f)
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
