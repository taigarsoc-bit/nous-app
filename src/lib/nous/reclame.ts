// Întrebările despre reclame, produse și magazine, cu legile care răspund la ele. Stau separat de agent.ts, ca să poată fi
// completate fără să fie atins restul. Textul vine aici cu litere mici și fără diacritice.
import {
  askedLaws,
  buyerSpeaks,
  knownUnanswered,
  modelAsked,
  soundsAsked,
  ownLife,
  sellerAsks,
} from "@/lib/nous/intrebari";

/** Fără un cuvânt despre vânzare, o întrebare rămâne a celorlalte lentile: „m-am săturat”, „fata mea nu mă ascultă”. */
const selling =
  /\b(?:reclam|anunt(?:ul|uri)|campani|produs|magazin|vand|vind|vanz|cumpar|cumper|client|comenzi|pret|\d+ (?:de )?lei|reducer|oferta|recenzi|livrar|retur(?!n)|(?:din|in) cos\b|cosul de (?!gunoi|rufe|baschet)|influencer|pagina de (?:start|inceput|produs|vanzare))/;

/** Un cuvânt de vânzător: omul are ceva de vândut, nu doar bani dați sau ceva cumpărat. */
const seller =
  /\b(?:reclam|anunt(?:ul|uri)|campani|postare|client|comenzi|produsul|produse(?:le)?\b|magazin(?:ul)? (?:meu|nostru|online|sotiei|sotului)|vand\b|sa (?:il |o |le )?vand|recenzi|livrar|transport gratuit|reducer|oferta|pagina de (?:start|inceput|produs|vanzare)|influencer)/;
/** Un cuvânt despre omul care scrie sau despre ai lui: „soțul”, „fata mea”, „mi-e frică”, „m-am săturat”. */
const personal =
  /\b(?:sot(?:ul|ia|iei|ului)|nevasta|barbatul meu|iubit(?:ul|a)|fata mea|fetita|fiica|fiul|baiatul|baietelul|copil(?:ul|ii|asul)?|mama|tata|tatal|parintii|bunic(?:a|ul)|frate(?:le)?|sora|prieten(?:a|ul))\b|\b(?:m-am|ma simt|mi-e|mi-am cumparat|am emotii|am pierdut|am datorii)\b/;

/** Întreabă cineva care primește reclame, nu cineva care le face: „cum rezist la reclame?”. */
export const buyerAsks = (folded: string) =>
  /\b(?:rezist|ma (?:apar|feresc|las pacalit|pacalesc|enerveaz|obosesc|deranj)[a-z]*|ma ?mai conving)\b.{0,30}(?:reclam|oferte|reducer|magazin|vanzator)/.test(
    folded,
  );

/** Întreabă cineva care vinde: „reclamă”, „clienți”, „produsul”, nu doar „cumpăr” sau „lei”. */
export const aboutSelling = (folded: string) => folded.length <= 400 && seller.test(folded);
/** Vorbește la persoana întâi: „mi-e frică”, „am datorii”, „nu dorm bine”, „lucrez 12 ore”, „cum scap de frica de…”. */
const iSay =
  /\b(?:mi|imi|ma|m|mie|mine|am|vreau|as|alor|meu|mea|mei|mele)\b|(?:^|[,;:] ?|\b(?:si|dar|ca|daca|iar) )(?:nu )?(?:(?:il|ii|i|o|le) )?(?:mai )?(?:sunt|stau|beau|dorm|adorm|cred|simt|stiu|pot|plang|suport|vad|fac|joc|cer|incerc|astept|sufar|tremur|merg|ies|plec|dau|las|tin|port|iau|[a-z]{2,}(?:esc|ez))\b(?! (?:oameni|lume|copii|tineri|barbat|feme|client))|\b(?:cum|ce) (?:sa )?(?:(?:ii|il|i|o|le) )?(?:fac|ajung|ajut|spun|zic|vorbesc|raspund|procedez|scap|trec|renunt|slabesc|depasesc)\b(?! (?:oameni|lume|copii|tineri|barbat|feme|client|cei|cele))|\b(?:cu|la) noi\b/;
/** Îi cere ceva lui Nous: „vreau să știu despre Wason”, „spune-mi de Milgram”. */
const asksNous =
  /^(?:te rog,? )?(?:(?:as )?(?:vreau|vrea) sa (?:stiu|aflu|inteleg|citesc|vad)|ma intereseaza|(?:spune|zi|explica|arata|fa|scrie|da|citeste|judeca|recomanda|povesteste)(?:[- ]?mi| imi)?)\b/;
/** Vorbește cu cititorul sau îl grăbește: un text de citit, nu o mărturisire. */
const toReader =
  /\b(?:tu|tau|ta|tai|tale|iti|ti|te|voua|vostru|voastra|dumneavoastra)\b|\bultim[aeu]|\bsansa|\bgrat(?:is|uit)|garantat|\bsecret|\btruc|\bmetoda|\bdoar \d|\btoti (?:au|vecinii)|\b(?:acum|azi) ori niciodata|\bclick|\b(?:comanda|semneaza|profita|aboneaza|distribuie|urmareste|grabeste|descopera|incearca|inscrie|rezerva)\b|\b(?:cumpara|suna|intra|scrie|trimite) (?:acum|azi|aici)|\b(?:suna|scrie|cauta|contacteaza|intreaba|lasa|trimite)-(?:ma|mi|ne)\b|\bslabit|schimbat viata/;
/** „Nicio comandă” și „proba gratuită” sunt despre ce i se întâmplă lui, nu o chemare: „Comandă azi, gratuit!”. */
const notToReader =
  /\b(?:(?:nicio|niciun[a]?|o|prima|ultima|fiecare|alta|cate|cate o|din|la|pe|cu|fara|pentru|termin[a-z]*|finaliz[a-z]*|inchei[a-z]*|dus|facut|anulat[a-z]*) comanda|(?:prob[ae]i?|perioad[ae]i?|luna|versiune[a-z]*|saptaman[a-z]*) gratuit[a-z]*)\b/g;
const callsReader = (folded: string) => toReader.test(folded.replace(notToReader, " "));
/** Vorbește despre un text de-al lui („cât de bun e textul meu?”) sau întreabă de manipulare, adică de ce știe Nous. */
const ownText =
  /\b(?:text(?:ul)?|fraz[ae]|titlu(?:l|ri)?|clip(?:ul|uri)?|video(?:ul|uri)?|postare(?:a)?|scenariu(?:l)?|script(?:ul)?|discurs(?:ul)?|pagina|site(?:-?ul)?|nota|parghi[a-z]*|manipul[a-z]*|sect[aei]+)\b|^cum ma apar\b/;
const smallTalk =
  /^(?:mersi|merci|multumesc|multam|noapte buna|buna (?:ziua|seara|dimineata)|salut|pa|la revedere)\b.{0,24}$/;
/** Cineva vorbește despre viața lui: cel puțin jumătate din propoziții sunt despre el sau despre ai lui. */
export function confiding(folded: string) {
  if (smallTalk.test(folded)) return true;
  if (folded.length > 400 || callsReader(folded) || ownText.test(folded) || asksNous.test(folded))
    return false;
  // „M-am săturat de reclame” are un cuvânt de vânzător, dar nu e al unuia. „Vând miere, 40 de lei” e un anunț.
  if (seller.test(folded) && (sellerAsks(folded) || plainListing(folded))) return false;
  const said = folded.split(/[.!?]+\s+|\n+/).filter((line) => /[a-z]/.test(line));
  const own = said.filter((line) => iSay.test(line) || personal.test(line));
  return own.length * 2 >= said.length;
}
/** O întrebare curată („cum scap de frica de vorbit în public?”), nu o poveste cu o întrebare la sfârșit. */
export const plainQuestion = (folded: string) =>
  /^(?:si |dar )?(?:cum|de ce|cat[ei]?|cati|cand|unde|cine|care|pot|ar trebui|merita)\b|^(?:si |dar )?(?:ce|sa|e (?:normal|bine|ok))\b.*[?]\s*$/.test(
    folded,
  );

/** Un anunț scurt: ce e de vânzare și cât costă, fără să-i ceară cititorului ceva. */
export const plainListing = (folded: string) =>
  folded.length <= 200 &&
  /\d ?(?:de )?(?:lei|ron|euro|eur)\b|^(?:vand|de vanzare|inchiriez)\b/.test(folded) &&
  !/[?]/.test(folded) &&
  !callsReader(folded);

/** Vorbește despre viața lui, nu despre ce vinde. */
export const aboutLife = (folded: string) => personal.test(folded) && !seller.test(folded);

/** „Vindecă” vorbește mereu de o boală (afară de suflet); „tratează” și „previne” doar lângă una: și fraudele se previn. */
const heals =
  /\bvindec(?!.{0,16}\b(?:suflet|dorul|inim))|\b(?:trateaz|trata\b|previn|scapa de|opreste) ?.{0,30}\b(?:boal|boli|durer|acne|cosuri|rid|pete|grip|racea|tuse|viru|infect|inflam|cancer|tumor|diabet|tensiun|colester|inim|ficat|rinichi|stomac|gastrit|ulcer|artr|reumat|spate|migren|alergi|astm|eczem|psoriaz|ciuperc|matreat|celulit|varic|insomni|depresi|anxiet|stres|autis|adhd|alzheimer|sterilit|impotent|cader)/;
/** „Pot să îi spun mamei că se vindecă?”, „mă vindec”: vorbește de un om, nu de ce promite un produs. */
const ofSomeone = (folded: string) =>
  /\bma vindec\b|\bm-am vindecat\b/.test(folded) ||
  (/\b(?:i|ii|le)[ -]?(?:spun|zic|scriu)\b/.test(folded) &&
    !seller.test(folded) &&
    !/\b(?:produs|crem|ceai|supliment|sirop|ulei|plant|miere|remedi|unguent|gel\b|spray|capsul|tinctur|aparat|bratar)/.test(
      folded,
    ));
/** „Pot să scriu că vindecă acneea?”: aici răspunde legea, nu un studiu. */
export const healthPromise = (folded: string, question: boolean) =>
  question &&
  folded.length <= 400 &&
  heals.test(folded) &&
  !ofSomeone(folded) &&
  /\b(?:pot|am voie|e voie|e bine|e ok|e legal|sa)\b.{0,30}\b(?:scri|spun|zic|pun|promit)/.test(
    folded,
  );

/** Procente despre emoție și „butonul” din creier: se aud des la cursuri și nu le-a măsurat nimeni. */
const brainMyth =
  /\b(?:9\d|100) ?(?:%|la suta).{0,60}(?:emoti|inconstient|subconstient)|(?:emoti|inconstient|subconstient).{0,60}\b(?:9\d|100) ?(?:%|la suta)/;

/** „E bună reclama asta?”, cu reclama lipită după: cuvintele din ea nu sunt întrebarea. */
const judgeMine =
  /\b(?:e|este|cum e|cum ti se pare|ce zici de|ce parere ai (?:de|despre)) (?:[a-z]+ ){0,2}(?:reclama|anuntul|postarea|poza produsului|pagina)\b.{0,20}[:„"\n]/;

/** `oriunde`: întrebarea e destul de clară și fără un cuvânt despre vânzare. */
const byWords: Array<{ when: RegExp; laws: string[]; oriunde?: true }> = [
  {
    when: /amigdal|buton.{0,20}creier|creier.{0,30}cump|cump.{0,30}(?:instant|pe loc|fara sa (?:se )?gand)/,
    laws: ["fara-buton-de-cumparare", "emotie-din-produs"],
  },
  {
    when: /\bmarime.{0,30}\b(?:text|scris|litere)|\b(?:text|scris|litere)[a-z]*.{0,30}\bmarime|cat de (?:mare|mic)[a-z]*.{0,20}\b(?:text|scris|litere)|ce font/,
    laws: ["text-mediu", "marime-si-centru"],
    oriunde: true,
  },
  {
    when: /(?:vizualiz|aprecier|like|distribui|urmaritor).{0,60}(?:vand|vind|vanz|cump|comenz)|(?:vand|vind|vanz|comenz).{0,60}(?:vizualiz|aprecier|like|distribui|urmaritor)/,
    laws: ["vizualizari-nu-vanzari", "cere-pasul"],
  },
  {
    when: /(?:pun|arat|apar|poz|reclam).{0,30}\bfata\b|\bfata\b.{0,30}(?:pe|in) (?:poz|imagin|reclam|clip)|chipul|selfie/,
    laws: ["produs-in-mana"],
  },
  {
    when: /\bpoz(?:a|e|ei|ele)\b.{0,40}(?:cu|fara) (?:un )?(?:om|oameni|persoan|model)\b/,
    laws: ["produs-in-mana", "marime-si-centru", "o-privire"],
    oriunde: true,
  },
  {
    when: /cat(?:e)? (?:de mult )?(?:text|cuvinte)|(?:mult|putin) text|text.{0,20}\b(?:pe|in) (?:poz|imagin)/,
    laws: ["text-mediu", "marime-si-centru"],
    oriunde: true,
  },
  { when: /descrier/, laws: ["concret", "mai-multe-dovezi", "minus-recunoscut"] },
  {
    when: /\bpoz(?:a|e|ei|ele)\b|imagin|fotografi/,
    laws: ["produs-in-mana", "marime-si-centru", "o-privire"],
  },
  { when: /de cate ori|aceeasi reclama|repet|satur|obos/, laws: ["saturatia-reclamei"] },
  {
    when: /pret.{0,30}(?:taiat|vechi|barat|cresc|marit|urcat|umflat|ridicat)|(?:taiat|barat|cresc|marit|urcat|umflat|ridicat).{0,20}pret/,
    laws: ["pret-taiat"],
  },
  {
    when: /[-–−] ?\d{1,2} ?%|\d{1,2} ?% (?:reducere|din pret|mai ieftin)/,
    laws: ["pret-taiat"],
    oriunde: true,
  },
  {
    when: /cat sa (?:coste|cer).{0,12}(?:livrar|transport)|cost.{0,12}(?:livrar|transport)/,
    laws: ["cost-ascuns"],
  },
  {
    when: /ce pret (?:sa )?(?:ii |le )?(?:pun|cer|fac)\b|cat sa (?:cer|coste)\b(?!.{0,12}(?:livrar|transport))/,
    laws: ["cifra-din-stanga", "ancorare", "cost-ascuns"],
  },
  {
    when: /(?:arat|pun|scriu|spun).{0,12}pret(?:ul)?.{0,20}(?:in|pe) (?:reclam|poz|postare|anunt)|pret(?:ul)? la vedere/,
    laws: ["cost-ascuns", "cifra-din-stanga"],
  },
  {
    when: /\b\d*9(?:[.,]99?)? (?:de )?lei|pret.{0,40}(?:rotund|mai mic|terminat|cu 9)/,
    laws: ["cifra-din-stanga", "ancorare"],
  },
  {
    when: /(?:tax|cost|livrar|transport).{0,40}(?:la final|la sfarsit|ascun)|ascun.{0,40}(?:tax|cost|livrar|transport)/,
    laws: ["cost-ascuns"],
  },
  {
    when: /(?:abandon|\blas)[a-z]* .{0,24}\bcos(?:ul|uri|urile)?\b(?! de )|\bcos(?:ul|uri|urile)?\b.{0,16}abandon/,
    laws: ["cost-ascuns", "frictiune"],
    oriunde: true,
  },
  {
    when: /\bcos(?:ul)?\b|abandon|nu (?:finalizeaz|termin)/,
    laws: ["cost-ascuns", "frictiune"],
  },
  { when: /retur(?!n)|banii inapoi/, laws: ["retur-usor"] },
  {
    when: /(?:transport|livrare)[a-z]* gratuit/,
    laws: ["zero-lei", "cost-ascuns"],
    oriunde: true,
  },
  { when: /gratis|gratuit|zero lei|\b0 lei/, laws: ["zero-lei"] },
  { when: /reducer|discount|promoti/, laws: ["pret-taiat", "cel-mult-cateva-reduceri"] },
  {
    when: /cronometr|numaratoare invers|\bceas\b.{0,30}(?:pagin|ofert|site)|(?:oferta|reducere).{0,30}expir|timp limitat/,
    laws: ["termen-limita", "scarcitate"],
    oriunde: true,
  },
  {
    when: /\b(?:scriu|scris|pun|pus|zic|anunt)\b.{0,6}\b(?:doar|numai) azi|\b(?:doar|numai) azi.{0,60}(?:toata (?:luna|saptamana)|o tin|prelung)/,
    laws: ["termen-limita", "scarcitate"],
    oriunde: true,
  },
  {
    when: /(?:doar|numai) azi|ultima zi|oferta.{0,40}(?:o tin|prelung)/,
    laws: ["termen-limita", "scarcitate"],
  },
  {
    when: /\bstoc(?:ul)?\b|\b(?:doar|ultimele) (?:\d+ )?(?:de )?bucati/,
    laws: ["scarcitate", "termen-limita"],
    oriunde: true,
  },
  {
    when: /(?:recenzi|parer|review).{0,60}(?:proast|\brea\b|rele|negativ|slab|sterg|ascun)|(?:proast|\brea\b|rele|negativ|sterg|ascun).{0,60}(?:recenzi|parer|review)/,
    laws: ["recenzia-rea", "nota-si-numarul"],
  },
  {
    when: /\b(?:o|1|una|doua|2) st(?:ea|ele)\b|nota mica/,
    laws: ["recenzia-rea", "nota-si-numarul"],
  },
  { when: /client[a-z]* (?:nervos|nemultumit|suparat)/, laws: ["concret"] },
  { when: /recenzi|review|testimonial/, laws: ["primele-recenzii", "nota-si-numarul"] },
  {
    when: /(?:intra|vin|vizit|click|clic|se uita).{0,30}\b(?:site|pagin|link|profil).{0,40}(?:nu|fara|nimeni).{0,20}(?:cump|comand)/,
    laws: ["cost-ascuns", "frictiune", "o-privire"],
    oriunde: true,
  },
  {
    when: /(?:intra|vin|vizit|click|clic|se uita).{0,50}(?:nu|fara|nimeni).{0,20}(?:cump|comand)/,
    laws: ["cost-ascuns", "frictiune", "o-privire"],
  },
  { when: /cele mai (?:cerut|vandut|cumparat|popular)|best ?seller/, laws: ["cele-mai-cerute"] },
  { when: /influencer|vedet|celebr|ambasador/, laws: ["faima-singura", "parasocial"] },
  { when: /glum|umor|amuzant|haios/, laws: ["gluma-si-produsul"] },
  { when: /sexi|sexy|sexual|dezbracat|decolte/, laws: ["momeala-sexuala"] },
  { when: /culoare|culori|contrast/, laws: ["marime-si-centru"] },
  {
    when: /\b(?:zic|spun|scriu|pun|cer)\b.{0,20}la final|indemn|call to action|\bcta\b|buton|ce (?:le |sa le )?cer\b/,
    laws: ["cere-pasul"],
  },
  {
    when: /conving|dovad|argument|incredere|sa (?:ma|ne) creada/,
    laws: ["mai-multe-dovezi", "minus-recunoscut"],
  },
  { when: /emoti|sentiment/, laws: ["emotie-din-produs", "fara-buton-de-cumparare"] },
  { when: /(?:cate|prea multe) (?:produse|variante|optiuni)/, laws: ["protocol-optiuni"] },
  {
    when: /pagina de (?:start|inceput|produs|vanzare)|pagina.{0,20}magazin/,
    laws: ["o-privire", "incarcare-cognitiva", "frictiune"],
  },
  {
    when: /de ce (?:nu )?(?:vinde|vand|se vinde|cumpara|merge)|cum (?:fac|sa fac|vand|sa vand)|ce (?:face|fac).{0,40}(?:vand|cump)|e buna reclama/,
    laws: ["o-privire", "emotie-din-produs", "mai-multe-dovezi"],
  },
];

/** Când legea răspunde cu da sau nu, răspunsul stă în prima propoziție; ce scrie aici e luat din legile de sub el. */
const plainAnswers: Array<{ when: RegExp; says: string }> = [
  {
    when: /(?:doar|numai) azi.{0,60}(?:toata (?:luna|saptamana)|o tin|prelung|si maine|in fiecare zi)/,
    says: "Nu. „Doar azi” la o ofertă care ține și mâine e un termen fals, iar legea îl interzice.",
  },
  {
    when: /(?:%|reducer).{0,60}(?:cresc|marit|urcat|umflat|ridicat)|(?:cresc|marit|urcat|umflat|ridicat).{0,60}(?:%|reducer)/,
    says: "Nu. Reducerea se socotește de la cel mai mic preț al tău din ultimele 30 de zile dinaintea ei, nu de la prețul urcat de curând.",
  },
  {
    when: /(?:scriu|pun|fac|inventez) .{0,12}(?:singura?|eu|false).{0,24}recenzi|inventez .{0,12}recenzi/,
    says: "Nu. O recenzie pe care ți-o scrii tu e o recenzie falsă, iar legea o interzice.",
  },
  {
    when: /^(?!.*(?:negoci|tocm|contraofert|olx|mana a doua|second|folosit|vech)).*ce pret (?:sa )?(?:ii |le )?(?:pun|cer|fac)\b/,
    says: "Cât să ceri nu spune nicio lege. Cele de mai jos spun doar cum scrii prețul.",
  },
  {
    when: /^(?!.*(?:multum|mersi)).*(?:\b(?:am voie|e voie|e legal|pot)\b.{0,16}\bsun\b.{0,40}(?:client|ofert|oameni|lume)|\bsun\b.{0,40}(?:cu ofert|la rece))/,
    says: "Numai pe cine ți-a dat dinainte acordul: așa cere Legea 506/2004, articolul 12.",
  },
  {
    when: /(?:clasament|\btop\b|lista|\bloc\b).{0,60}(?:fara sa (?:scri|spun|zic|se vad)|nu (?:scri|spun|zic)).{0,40}(?:platit|reclama)|ascund.{0,24}(?:reclama|platit|sponsoriz)/,
    says: "Nu. Ce e plătit trebuie să spună că e plătit: așa cere Legea 363/2007, anexa 1.",
  },
  {
    when: /trebuie.{0,20}(?:scri|spun|zic).{0,30}(?:platit|reclama|publicitate|sponsoriz)/,
    says: "Da. Ce e plătit trebuie să spună că e plătit: așa cere Legea 363/2007, anexa 1.",
  },
  {
    when: /(?:ultimele|stoc(?:ul)? limitat|doar \d+ bucati).{0,40}(?:(?:dar|daca|desi) (?:mai )?am|am (?:multe|destule|plin))/,
    says: "Nu. „Ultimele bucăți” se scrie doar când chiar sunt ultimele.",
  },
];
export const firstWords = (folded: string) =>
  plainAnswers.find(({ when }) => when.test(folded))?.says ?? "";

/**
 * Începutul limitei care se înțelege singură. Se pune doar la legile unde prima vorbește de ceva ce răspunsul nu
 * pomenește: „Zece e o medie din experimente…”, „Cifra mare vine de la…”.
 */
export const clearLimit: Record<string, string> = {
  ancorare: "La bani, efectul",
  "cel-mult-cateva-reduceri": "Nu am găsit testul",
  "cele-mai-cerute": "Lista a mutat comenzile",
  "cifra-din-stanga": "Niciun test citit",
  concret: "Studiul cu clienți",
  "cost-ascuns": "Ce pierde firma",
  "fara-buton-de-cumparare": "Legea nu spune",
  "momeala-pe-raft": "În testele cu trageri la sorți",
  "o-privire": "S-a măsurat cât place",
  "ora-trimiterii": "O ofertă primită acasă",
  "protocol-optiuni": "Strică mai des",
  "recenzia-rea": "La lucruri cumpărate",
  "saturatia-reclamei": "Niciunul dintre studiile",
};

const forJudging = ["o-privire", "mai-multe-dovezi", "cere-pasul"];
const forMyth = ["fara-buton-de-cumparare", "emotie-din-produs"];

/** Toate legile la care se poate ajunge de aici. */
export const adLawIds = [
  ...new Set([...forJudging, ...forMyth, ...byWords.flatMap((ask) => ask.laws)]),
];

/** Porunci despre textul de dinainte: „scoate pârghiile din reclamă”, „mai scurt, reclama e prea lungă”. Nu cer o lege. */
const aboutTheText =
  /^(?:te rog,? )?(?:scoate|taie|scurteaza|rescrie|noteaza|pe scurt|textul final|varianta finala|limita|studiul|protocolul|de la 1|nota (?:de|textul|reclama|asta)|mai (?:scurt|lung|simplu|clar)(?!.*\b(?:sau|ori)\b))\b/;
/** Întrebarea din coada unei reclame lipite îi e pusă cititorului: „Vrei și tu?”, „Te-ai săturat de praf?”. */
const asksReader =
  /(?:^|[.!?]\s+)(?:si )?(?:vrei|iti (?:doresti|place|trebuie)|te-ai|ti-ai|stiai|esti|cauti|ce mai astepti|n-ai|ai (?:incercat|obosit))\b[^.!?]*[?]/;
/** „Ce e scarcitatea?” cere legea pe nume, nu un sfat. „Ce e mai bine, 99 sau 100?” cere un sfat. */
const defines =
  /^(?:ce (?:e|este|inseamna)|cine (?:e|este)|explica(?:[- ]?mi)?|defineste)\b(?! (?:mai |bine|rau|ok\b|de facut|in regula|daca|ca |cand|cum|de ce))(?:\s+\S+){1,4}$/;
const opener =
  "(?:cum|de (?:ce|cate|unde|cand)|din cate|cu (?:cat|ce|cine)|cat[aei]?|cati|cand|unde|ce|care|cui|cine|(?:la|in|dupa|pe) (?:ce|cat[aei]?|cati|care)|pot|am voie|e (?:voie|bine|ok|rau|normal|mai bun|mai bine|adevarata?|posibil|de vina|in regula|gresit|o problema|ciudat|bun|sigur|pe bune)|merita|merge (?:sa|un|o|daca|titlul|trucul)|are rost|trebuie|ajuta (?:daca|sa|la)|ajunge (?:sa|daca)|conteaza|functioneaza|inseamna|chiar|daca (?:pun|scriu|zic|spun|dau|fac|impart|tin|ii|le|il|se|imi)|mai (?:pot|merge|conteaza|dau|fac|apasa)|sa (?:pun|scriu|fac|dau|las|trimit|raspund|ofer|platesc|folosesc|cer|adaug|arat|spun|zic|sun|iau|ii|le|il|o|mi|imi|ridic|bag))";
/** Pe telefon se uită semnul întrebării: „merită să plătesc un influencer”, „site-ul se încarcă greu. cât pierd din asta”. */
const asksWithoutSign = new RegExp(
  `(?:^|[.!?;:] +|\\n)(?:(?:si|dar|deci|ok|salut|buna|oare) )*${opener}\\b|, (?:si |dar )?${opener}\\b[^,.!]{0,50}$`,
);
/** Vorbește el, despre el: „pun insigne lângă butonul de plată”. O reclamă rar spune „eu”. În „clienții plătesc”, verbul e al
    lor, nu al lui. */
const saysI =
  /(?:^|[ ,.;:„"(])(?:eu|mi|mi-[a-z]+|imi|ma|(?:n|i|l|le|v|m|mi)-am|am|meu|mea|mei|mele|vreau|pun|scriu|dau|trimit|fac|vand|cer|las|spun|zic|raspund|arat|apar|trec|tac|sun|bag|iau|inchei|inchid|incep|sting|compar|propun|merg|ascult|intreb|rad|stau|schimb|cred|stiu|aleg|adaug|ofer|verific|modific|par|(?<![a-z]{3,}(?:ii|le) )[a-z]{3,}(?:esc|ez))(?=$|[ ,.;:”"!)])/;
/** Alte semne că e magazinul lui: „mail scurt sau lung”, „clientul zice că e scump”, „chiar ajută”. */
const ofMyShop =
  /^(?:imi )?(?:zice|spune) ca\b|\b(?:mirii|mirele|mireasa|nasii|patronul|firma|scoala|primaria) (?:imi )?(?:vrea|vor|cere|cer|zice|zic)\b.{0,40}\b(?:clip|video|film|poze|pret|ieftin|scump|gratis|rate|bani)|\b(?:sau|ori|un client|client(?:ul|a|ului|ei)|chiar (?:aduc|merg|ajut|function|conteaz|vind)[a-z]*)\b/;
const priced = /\d ?(?:de )?(?:lei|ron|euro)\b/;
/** Banii pe care i-a dat el, nu un preț de reclamă: „am dat 300 de lei pe reclamă”. */
const spentMoney = /\bam (?:dat|cheltuit|bagat|platit|investit|pus)\b/;
/** Ce pune între ghilimele nu se socotește: în „scriu „comandă acum””, cu cititorul vorbește reclama, nu el. */
const unquoted = (folded: string) => folded.replace(/[„"«][^”"»]*[”"»]/g, " ");
/** O reclamă care se deschide cu o întrebare: „Unde mergi în vacanță? Cabana noastră are 6 locuri. 300 de lei noaptea.” */
export function opensAnAd(folded: string) {
  const said = unquoted(folded);
  const asksLast = /[?]\s*$/.test(folded) || !/[?.!:]\s+\S/.test(said);
  if (asksLast || saysI.test(said) || /\b(?:sau|ori)\b/.test(said)) return false;
  return (
    priced.test(said) ||
    /[?]\s+.*\b(?:nostru|noastra|nostri|noastre|la noi|comanda|vino)\b/.test(said)
  );
}
/** „Clienții intră și nu cumpără nimic” e tot o întrebare, chiar dacă nu are semnul la sfârșit. */
const complains = (folded: string) =>
  /\b(?:client\w*|furnizor\w*|oamenii?|lumea|toti|abonatii|nimeni)\b/.test(folded) &&
  /\b(?:nu|n-?au?|nimeni|nimic|niciun[a]?|nicio|zero|pleaca|uita|intarzie|scad|greu|degeaba|prea|in serios|alta firma)\b/.test(
    folded,
  );
/** „Reclama a mers o săptămână și s-a oprit”: povestește ce s-a întâmplat cu reclama, cu testul, cu vânzările lui. */
const tellsHowItWent =
  /\b(?:reclam[ae]|testul|postarea|clipul|vanzarile|comenzile|site-?ul meu|magazinul meu)\b.{0,60}\b(?:a mers|merge|mergea|s-au? oprit|au? scazut|scad|a picat|e deja|nu mai)\b/;
/** „Clienții noștri nu așteaptă mai mult de o zi” o spune o reclamă, nu cineva care cere un sfat. */
const shopBoasts = /\b(?:nostru|noastra|nostri|noastre|(?:de )?la noi)\b/;
/** „Un client m-a jignit și plâng de o oră”: aici e de ascultat un om, nu de împăcat un client. */
const upset =
  /\b(?:plang|plans|tremur|m-?a (?:jignit|umilit|speriat|lovit)|tip(?:a|at) la mine|mi-?e (?:frica|rusine|rau)|sa ne vedem)\b/;
/** Un mesaj scurt despre magazinul lui, fără semnul întrebării, fără preț și fără să-i vorbească cititorului. */
function hintsAsk(folded: string) {
  // În „clienții spun că e cel mai bun” vorbesc alții, nu el.
  const said = unquoted(folded).replace(
    /\b(clientii|clientele|oamenii|toti|multi) (?:spun|zic)\b/g,
    "$1",
  );
  const listed =
    /^(?:vand|de vanzare|inchiriez)\b/.test(said) &&
    !/\b(?:nu|n-am|nimeni|nimic|vreau|as vrea|dar|cum|ce|cat|mai bine daca)\b/.test(said);
  const hasPrice = priced.test(said) && !/\b(?:sau|ori)\b/.test(said) && !spentMoney.test(said);
  return (
    folded.length <= 200 &&
    !hasPrice &&
    !listed &&
    !callsReader(said) &&
    !upset.test(said) &&
    !shopBoasts.test(said) &&
    ([saysI, ofMyShop, tellsHowItWent].some((sign) => sign.test(said)) ||
      complains(said) ||
      soundsAsked(folded))
  );
}
/** „Mi-e frică de reacția clienților când le spun prețul” cere un sfat, ca o întrebare. */
const fear = /\b(?:mi-?e|imi e|ma tem|mi-?ar fi) ?(?:frica|teama|rusine|jena)?\b/;
const worries = (folded: string) =>
  folded.length <= 160 && fear.test(folded) && seller.test(folded);
/** Legile ale căror întrebări-model seamănă cu ce a întrebat omul; fără semnul întrebării cerem o asemănare mai mare. */
function byQuestion(folded: string, question: boolean) {
  if (buyerAsks(folded) || defines.test(folded) || asksReader.test(folded)) return [];
  if (question || modelAsked(folded)) return askedLaws(folded);
  // Cuvântul „frică” e al lui, nu al reclamei: fără el nu mai seamănă cu o întrebare despre reclame care sperie.
  if (worries(folded)) return askedLaws(folded.replace(fear, " "));
  return hintsAsk(folded) ? askedLaws(folded, 3, 0.15) : [];
}

/** Legile care răspund, cele mai potrivite întâi; niciuna, dacă omul nu întreabă despre vânzare. */
export function adLaws(folded: string, question: boolean): string[] {
  if (judgeMine.test(folded)) return forJudging;
  if (folded.length > 400 || aboutTheText.test(folded) || buyerSpeaks(folded)) return [];
  const first = brainMyth.test(folded) ? forMyth : [];
  if (knownUnanswered(folded)) return first;
  const asks =
    !opensAnAd(folded) && (question || (folded.length <= 200 && asksWithoutSign.test(folded)));
  const asked = byQuestion(folded, asks);
  // La școală se întreabă și „câte cuvinte să aibă eseul?”, iar cine cumpără zice și el „magazin” și „preț”.
  if (aboutLife(folded) || ownLife(folded)) return [...new Set([...first, ...asked])];
  const sells = selling.test(folded) && sellerAsks(folded);
  const rest =
    asks || asked.length
      ? byWords
          .filter((ask) => (sells || ask.oriunde) && ask.when.test(folded))
          .flatMap((ask) => ask.laws)
      : [];
  return [...new Set([...first, ...asked, ...rest])].slice(0, 3);
}
