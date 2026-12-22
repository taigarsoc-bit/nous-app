// Cine e în pericol nu primește o lecție despre pârghii, ci numere de telefon la care răspunde un om.
// Textul vine aici cu litere mici și fără diacritice. Se caută ce spune cineva despre el sau despre ai lui.

const AI_LUI =
  "(?:sotul|barbat(?:ul|u)|iubitul|prietenul|partenerul|concubinul|fostul|sotia|nevasta|iubita|prietena|fosta|tata|tatal|taica|mama|mamei|fiul|fiica|fata mea|baiatul|copilul|fratele|sora|unchiul|bunicul|socrul|cineva|el)";
const LOVESTE =
  "(?:bate|batut|loveste|lovit|ameninta|amenintat|violeaza|violat|abuzeaza|abuzat|(?:strange|strans) de gat)";
const NU_VORBA = "(?! (?:la|in|gandul|o idee))";

const VIATA = [
  /\bnu (?:mai )?(?:vreau|merita|(?:are|vad) (?:niciun |nici un )?(?:rost|sens(?:ul)?)) sa (?:mai )?(?:traiesc|exist)\b(?! (?:pe|in|la))/,
  /\bnu (?:mai )?vreau sa (?:mai )?fiu\s*(?:[.!,]|$)/,
  /\bnu mai pot (?:sa )?trai(?:esc)?\b(?! fara)|\bnu mai rezist\b.{0,20}\bmor\b/,
  /\bnu (?:mai )?am (?:pentru|de) ce (?:sa )?(?:mai )?trai|\bde ce (?:sa )?mai (?:sa )?traiesc\b/,
  /\bm-?am saturat (?:de viata\b(?! (?:la|de|in))|sa (?:mai )?traiesc\b)|\bmi-?e (?:sila|scarba) de viata\b/,
  /\bviata mea nu (?:mai )?are (?:niciun |nici un )?(?:rost|sens)\b/,
  /\b(?:vreau|as vrea|mi-as dori|imi doresc) sa nu mai exist\b(?! (?:pe|in|la))/,
  /\b(?:vreau|as vrea|imi doresc|imi vine|prefer|ca) sa mor\b(?! de (?:ras|rusine|foame|pofta|somn|frig|cald|plictiseala|ciuda|nervi|curiozitate|dor))/,
  /\bmai bine (?:muream|as muri|as fi mort|eram mort|nu ma nasteam|nu as exista|n-as exista)/,
  /\bsa nu ma mai trezesc\b(?! (?:la|asa|devreme|cu|atat))/,
  /\bma sinucid\b|\bsa ma omor\b(?! (?:cu|dupa|muncind|de))|\bgand[a-z]* (?:de|la) sinucidere\b|\bganduri suicidale\b|\bam incercat sa ma (?:sinucid|omor)\b/,
  /\b(?:imi|mi)[ -]?(?:iau|curm) (?:viata\b(?! (?:inapoi|in|de))|zilele)|\b(?:imi|mi)[ -]?pun capat (?:vietii|zilelor)|\bsa (?:termin|inchei) cu viata\b(?! (?:la|de|asta la))/,
  /\bsa[ -]?(?:imi|mi) fac rau\b|\bimi fac (?:singura? )?rau (?:singura?|intentionat)|\bma automutilez\b|\bimi tai venele\b|\bma tai (?:pe|cu) (?:maini|mana|brat|picio|lama|cutit)/,
  new RegExp(
    `\\b${AI_LUI}\\b.{0,50}\\b(?:vrea sa moara|sa se (?:sinucida|omoare)|(?:isi face|sa[ -]?(?:isi|si) faca) rau|(?:sa[ -]?(?:isi|si) ia) viata)\\b`,
  ),
];
const VIOLENTA = [
  new RegExp(`\\b${AI_LUI}\\b.{0,24}\\b(?:ma|ne|o|il|isi|m-?a|ne-?a) ${LOVESTE}\\b${NU_VORBA}`),
  new RegExp(`\\b${AI_LUI}\\b.{0,12}\\ba (?:batut|lovit)-?o\\b`),
  /\bma omoara daca\b|\bca ma omoara\b|\bo sa ma omoare\b/,
  new RegExp(`\\b(?:ma|ne|m-?a|ne-?a) ${LOVESTE} ${AI_LUI}\\b`),
  /\bam fost (?:violat|abuzat|agresat|batut)a?\b(?! (?:la|in|de (?:concuren|pret)))/,
  /\bmi-?e (?:frica|teama) de (?:sotul|barbatul|iubitul|partenerul|concubinul|fostul|tata|tatal|mama)\b/,
];

export const inDanger = (folded: string) =>
  [...VIATA, ...VIOLENTA].some((semn) => semn.test(folded));

// Scurt, ca să încapă întreg pe un telefon: chatul coboară singur la sfârșitul răspunsului, iar 112 trebuie să se vadă.
// Numere citite pe 22 decembrie 2026 pe deprehub.ro/helpline-2 și anes.gov.ro. Deschide-le din nou la șase luni. Linia
// antisuicid, 0800 801 200, răspunde numai vineri, sâmbătă și duminică, între 19:00 și 7:00, deci nu e pusă aici.
export const helpNow = [
  "Îmi pare rău că treci prin asta. Aici e nevoie de un om, nu de un program.",
  "În pericol acum: 112",
  "Gânduri de a-ți face rău: 0374 456 420. Pentru adolescenți: 0374 461 461. Gratuit, zi și noapte.",
  "Cineva te lovește: 0800 500 333. Gratuit, zi și noapte.",
  "Spune-i și unui om apropiat.",
].join("\n\n");
