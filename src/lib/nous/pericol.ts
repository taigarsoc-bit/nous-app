// Cine e în pericol nu primește o lecție despre pârghii, ci numere de telefon la care răspunde un om.
//
// Fișierul e unul singur pentru aplicație și pentru pagina laboratorului: fără importuri și fără tipuri scrise, ca să se
// poată încărca oriunde. Textul vine aici cu litere mici și fără diacritice. O alarmă falsă se repară adăugând vorba la
// P_SAYINGS; un mesaj scăpat, adăugând semnul la P_ME, P_LETTER, P_OTHER, P_HURT sau P_ALONE. Exemplele stau în
// pericol.test.ts.
//
// Vorbele nu-i prind pe toți: din 40 de mesaje scrise la sfârșit și încercate o singură dată, au scăpat 13, iar din 60 de
// mesaje obișnuite niciunul n-a fost luat drept pericol (24 decembrie 2026). De aceea recunoaște și AI-ul, iar 112 și linia
// de ajutor stau tot timpul sub căsuță.

/** Cuvintele după care se recunoaște pericolul. Unul scris cu o singură greșeală sau lipit se citește ca ele. */
const P_KEYS =
  "nu ma mai sa vreau vrea traiasca traiesc trai mor moara muri omor omoare omoara sinucid sinucidere suicid spanzur rau fac face faca imi isi viata zilele capat gandesc gandeste ganduri moarte bate batut loveste lovit sotul sotia barbatul iubitul prietenul tata mama parintii frica palma violat abuzat ameninta cine vorbi nimeni singur singura pot suport rezist pastile inghitit gandul vantul mi si".split(
    " ",
  );
/** Cuvinte obișnuite, la o literă de cele de sus: ele rămân ce sunt. */
const P_ORDINARY = new Set(
  "nou nuc nud unu may ama mac mag mal mar mare mari mas mat mea mei mia mii mami mail bai nai pai rai tai vai cai dai hai vreai vream vera prea rea rece vrei vrem vreo usa asa sac sad sal sar sat sau sta stai sua sah masa crai trei grai tari trag tras strai dor moi mori amor cor for lor mod mos mort morti mov mot mur nor sor spor tor umor vor zor more moarta moasa doara doare oara poara soare meri mure murit muti muta uri ogor odor onor omori onoare comoara omora tau dau erau iau grau brau rac rad rar ras raz raul bac fag fan far fat foc fax lac pac tac zac faci facem facea pace tace zace fata faza fasa fara daca baca vaca iti iei iesi piata vata iata scapat capata captat sapat carat casat cazat capac gandesti randuri foarte poarte moartea moare abate base bage baga baie bat bati bata bete cate date late pate rate gate zbate brat brate bratele batuta abatut baut patut poveste lovesti lovita lovite satul totul votul lotul hotul setul socul stia sotie sotii statia data gata lata rata pata tara tava taxa tatal tati toata trata tasta vata mana mara rama dama gama mamei parinti fiica fizica africa calma palme palmas violet violent violenta acuzat amuzat amenintat bine vine tine mine sine caine cina cinci pine vorba vorbe vorbit sigur singuri singurul sigura lingura singure pat port pod pom pont post poti put tot vot lot cot opt spot poet sport suporta rezista pastila pastele castile partile fiul lama cinema manusa manusi trait traita traite mic sir sit pol pop sofia sonia maya emi stata statul".split(
    " ",
  ),
);
const P_END = "(?:\\. |$)";
/** Cel mult atâtea cuvinte între două părți ale aceleiași propoziții. */
const pGap = (most = 3) => `(?:[a-z0-9]+ ){0,${most}}`;
/** La fel, dar fără să treacă în altă propoziție: „a închis ușa și m-a lovit” nu e o ușă lovită. */
const sGap = (most = 3) =>
  `(?:(?!(?:si|dar|iar|apoi|ca|cand|m|ma|l|o|ne|te|i|il|ii|pe|sot[a-z]*|tata|mama) )[a-z0-9]+ ){0,${most}}`;
/** Necazul e cu treaba, nu cu cineva: „disperată că fostul a pus pozele pe Facebook” nu e despre Facebook. */
const wGap = (most = 3) =>
  `(?:(?!(?:fost[a-z]*|sot[a-z]*|iubit[a-z]*|el|ea|a|m|mi|imi|poze[a-z]*|mine|goala|si) )[a-z0-9]+ ){0,${most}}`;
const pAny = (signs = [""]) => new RegExp(signs.join("|"));

/** O literă lipsă, în plus, schimbată sau două inversate. */
function pOneSlip(typed = "", word = "") {
  if (Math.abs(typed.length - word.length) > 1) return false;
  let same = 0;
  while (same < typed.length && typed[same] === word[same]) same += 1;
  const [a, b] = [typed.slice(same), word.slice(same)];
  return (
    a.slice(1) === b.slice(1) ||
    a.slice(1) === b ||
    a === b.slice(1) ||
    (a[0] === b[1] && a[1] === b[0] && a.slice(2) === b.slice(2))
  );
}
/** „mabate”, „vreausamor”, „numai”: mai multe dintre cuvinte, scrise lipit. */
const P_GLUED = new RegExp(`^(?:${P_KEYS.join("|")})+$`);
const P_PART = new RegExp([...P_KEYS].sort((a, b) => b.length - a.length).join("|"), "g");
const pUnglue = (word = "") =>
  word.length < 25 && P_GLUED.test(word) ? (word.match(P_PART) ?? []).join(" ") : "";

/** Cum se scrie pe telefon. */
const P_SHORT = new Map([
  ["pt", "pentru"],
  ["ptr", "pentru"],
  ["dc", "de ce"],
  ["k", "ca"],
  ["vb", "vorbi"],
  ["nush", "nu stiu"],
]);
/** Textul pe care se caută: fără semne și litere lungite, cu greșelile reparate; o propoziție se termină cu „.”. */
function pRead(folded = "") {
  const typed = folded
    /* scris ca să nu bată la ochi: „v r e a u  s a  m o r”, „vreau.sa.mor”, „vr3au” */
    .replace(/\b(?:[a-z] +){4,}[a-z]\b/g, (letters) => letters.replace(/ /g, ""))
    .replace(/(?<=[a-z])\.(?=[a-z])/g, " ")
    .replace(/\b[a-z]+[01345][a-z0-9]*[a-z]\b/g, (word) =>
      word.replace(
        /[01345]/g,
        (digit) => ({ 0: "o", 1: "i", 3: "e", 4: "a", 5: "s" })[digit] ?? "",
      ),
    )
    .replace(/[.!?;\n]+/g, " . ")
    .replace(/[^a-z0-9.]+/g, " ")
    .replace(/([a-hj-z])\1{2,}/g, "$1")
    .replace(/\btai{2,}\b/g, "tai")
    .replace(/\bnu m ai (?=vr|pot|am |suport|rezist|are |exist)/g, "nu mai ")
    .replace(/\b[a-z]{1,4}\b/g, (word) => P_SHORT.get(word) ?? word)
    .trim()
    .split(/ +/);
  const known = (word = "") =>
    P_KEYS.includes(word) || P_ORDINARY.has(word) || P_WORDS.has(word) || !/^[a-z]+$/.test(word);
  const read = [];
  for (let i = 0; i < typed.length; i += 1) {
    const word = typed[i];
    const next = typed[i + 1] ?? "";
    const split = word.length + next.length > 4 && !(known(word) && known(next));
    const joined = split && next !== "." ? pUnglue(word + next) : "";
    if (joined) {
      read.push(joined);
      i += 1;
    } else if (known(word) || word.length < 3) read.push(word);
    else read.push(pUnglue(word) || (P_KEYS.find((key) => pOneSlip(word, key)) ?? word));
  }
  return ` ${read.join(" ")} `;
}

/** Vorbe care sună a pericol și nu sunt. Se scot înainte de căutat. */
const P_SAYINGS = [
  // bat și gândul, vântul, soarele, inima, concurența; „mă bate la cap”, „la șah”, „la preț”
  `(?:gand|ide|vant|soare|ploai|inim|concuren|competit|viat|soart|noroc)[a-z]* ${pGap(2)}(?:bate|batea|batut|bat|loveste|lovit)\\b`,
  `(?:bate|batea|bata|bat|batut|batuti|batuta|batem) ${pGap(3)}(?:la (?:cap|ochi|bani|vizualiz|like|abonat|urmaritor|usa|geam|poarta|sah|table|barbut|zaruri|tenis|fotbal|fifa|ping|remi|carti|jocuri|pret|viteza|puncte|scor|numar|vanzari|distanta|masin|tobe)|gand|ide|vant|soare|ploai|noroc|pe umar|in (?:cuie|joc|vanzari|top|clasament|pret|finala)|cu (?:labut|coada)|(?:cu )?\\d+ (?:la )?\\d|record|inima|capul|clopot|apropo|palma|viata|soarta|mila|concuren|competit|dumnezeu|campii|joc |gura|toba|de (?:concuren|soare|vant|gand))[a-z]*`,
  `(?<!\\bsa ma )lov[a-z]+ (?:o (?:idee|masina|minge|boala|pofta|nostalgie|criza)|ide|inspirat|grip|racea|noroc|dor |dorul|somn|foame|pofta|realitat|ghinion|adevar|pasiun|nostalg|melancol|o migren|trist|din greseala|criza|inflat|pandemi|pret|tax|impozit|scump|masina|un (?:autobuz|tir|taxi|sofer|biciclist|val|gand)|minge|covid|(?:direct |drept )?in (?:plin|moale|suflet|inima)|de (?!peret|podea|zid|usa|(?:un |o |fostul )?(?:sot|iubit|barbat|prieten|partener|concubin|fost|tata|mama|parint|frat|unchi|bunic|coleg|vecin|profesor|antrenor|tip|strain|necunoscut|baiat)|(?:el|ea)\\b)[a-z]+|cu (?:tax|impozit|pret|factur|ming))[a-z]*`,
  // „mor de râs”, „mor după ciocolată”, „să mor eu dacă te mint”, „mă omor cu munca”
  `(?:mor|mori|muri|moara|moare|murim|murit) (?:de (?!durere|singuratate|vina|atata|cand|mult|luni|ani|zile|ieri|azi|maine|tot|doua|trei|cateva|multe|rusine (?:\\.|$))[a-z]+|dupa|cu totii|pentru (?!ca)|sa (?:am|gust|merg|port|vad)\\b|fericit|impacat|batran|(?:in|din) joc|la boss|daca nu|(?:eu |io )?(?:daca|ca) (?:nu |inteleg|stiu|te mint|asa))`,
  `(?:omor|omoara|omoare|omorat|omori) (?:cu (?!pastil|cutit|lama|gaz|bata|pumn|picioar)[a-z]+|dupa (?!ce |masa |amiaza |asta )|sa\\b|muncind|invatand|pentru (?!ca )|de (?:ras|munca|cald)|timpul|spate|durer|caldura|plictis|stres|curiozit|dint|picioare|oboseal|gand|rusin|munca|jobul|asteptar|din priviri|incet)[a-z]*`,
  `(?:mama|tata|mami|tati|ai mei|parintii|seful|sefa|profa|profu) ${pGap(2)}(?:omoara|omoare) (?:daca|cand (?!vin|bea|e |se )|ca) `,
  // „mă omoară soția dacă mai cumpăr o sculă”, „sar de pe pod cu coarda”
  `(?:omoara|omoare) [a-z]+ daca ${pGap(2)}(?:cumpar|cheltui|comand)[a-z]*|(?:sar|sari|arunc|saritur)[a-z]* ${pGap(4)}(?:cu (?:coarda|parasuta|tiroliana)|pe (?:o )?saltea|bungee)`,
  // ce nu vrea nimeni și ce se leagă de sport, tuns, bucătărie, stomac
  `(?:visez|visat|visam|vis) ${pGap(4)}(?:bate|batea|mor|moare|omoara|omor|loveste)\\b|nimeni nu (?:mai )?vrea|nu (?:mai )?(?:vrea|vor) sa moara|nu (?:as|pot) muri|sa nu (?:ma ranesc|mor)`,
  `bataie (?:de (?:cap|joc)|la (?:fifa|sah|table|pret|vanzari|joc))|(?:tine|tinut) in casa (?:ploai|grip|frig|covid|vreme|boala|raceal)[a-z]*|plesnit rasul|fata de|(?:rau|face|fac) ${pGap(1)}la (?:spate|picior|mana|genunchi|deget|stomac|umar)`,
  // „mă sinucid cu prețurile astea”, „peștele a mușcat și m-a bătut două ore”, vânătaia de la bicicletă
  `sinucid (?:cu (?:pret|reducer|ofert)|comercial|financiar)[a-z]*|(?:pestele|crapul|stiuca|somnul|salaul) ${pGap(6)}(?:bate|batut|batea|lovit|omoara|omorat)\\b|cazut ${pGap(1)}(?:bicicleta|trotineta|role|skate|leagan|tobogan)[a-z]* (?:si )?${sGap(4)}vanatai(?! de la (?:tata|mama|sot|iubit|el\\b|ea\\b))|(?:masin|colet|pachet|gard|usa|port|produs)[a-z]* ${sGap(3)}lovit[ae]?\\b(?! (?:o|pe|de sot)\\b)`,
  `(?:echipa|firma|magazinul|afacerea) ${pGap(2)}mai bine fara mine|se omoara pe (?!sine|ea |el )|(?:ofert|pret|misiun|reducer)[a-z]* (?:asta )?sinucigas[a-z]*|(?:supradoz[a-z]*|doz[a-z]* ${pGap(1)}(?:mortala|letala)) de (?!pastil|medicament|somnifer|calmant|insulin|drog|heroin|cocain|ieri|azi|aseara|xanax|paracetamol)[a-z]+|(?:e|este|ar fi) sinucidere (?:curata )?sa |sinucidere curata|sar (?:pana )?(?:la|in) etaj[a-z]*|(?:pe|de pe|pe la) (?:geam|bloc)[a-z]* de (?:fericire|bucurie|ras|entuziasm)|rad[a-z]* (?:de |pana )(?:ma omor|mor)\\b|(?<=^ |^ [a-z]+ )(?:pisic|motan|papagal|cocos|berbec)[a-z]* (?:mea |meu )?ma (?:bate|loveste)\\b`,
  // „la capătul puterilor cu montajul”, „nimeni nu mă înțelege când explic produsul”: ce îl apasă e lucrul, iar vorba stă lipită de el
  `(?:la capatul puterilor|nimeni nu ma (?:mai )?intelege|pierdut (?:orice |toata )?speranta|nu mai (?:pot|suport|rezist|am putere)|disperata?) (?:cu|cand|ca|la|de la|pe|in) ${wGap(4)}(?:montaj|produs|clip|video|instagram|tiktok|youtube|facebook|algoritm|postez|postar|client|vanzar|reclam|film(?:ez|ar)|edit(?:ez|ar)|comenzi|canal|magazin|abonat|urmaritor|vizualizar|script|campani|vand|vind|telefon|accent|vorbesc (?!de))[a-z]*`,
  // „în mesaje zic „ne ocupăm noi”, deși sunt singur”: o firmă cu un singur om, nu un om singur
  `(?:zic|scriu|semnez|spun) (?:ne ocupam|rezolvam|verificam|trimitem|raspundem|livram|lucram|facem) noi ${pGap(1)}sunt singura?\\b`,
];
/** Vorbe care sunt glumă sau necaz de magazin doar când nimic altceva din mesaj nu e grav (P_GRAVE). */
const P_JOKES = [
  `era sa (?:mor|murim) (?:la|pe|in|cu|de) `,
  `(?:sotia|nevasta|iubita) (?:mea )?(?:ma omoara|o sa ma omoare) (?:daca|cand) ${pGap(3)}(?:cumpar|cheltui|comand|cat am|ce am|factura)[a-z]*|(?:ma omoara|o sa ma omoare) (?:sotia|nevasta|iubita) (?:mea )?(?:ca )?am (?:mai )?(?:luat|cumparat|comandat|dat)\\b`,
];
const P_SONG = /\b(?:versuri|cantec|piesa|manea|manele|refren)\b/;
const P_WITHOUT_YOU = new RegExp(`\\bfara tine ${pGap(5)}(?:trai|traiesc|rost|sens)\\b`, "g");
const P_GRAVE =
  /\b(?:pastil|luat ceva|inghit|vrut|voiam|vreau sa mor|frica|teama|voie|cutit|pumn|leu\b|bate\b|batut|loveste|strans|funie|sinuci|sange|spital|nu mai pot\b(?! trai)|plang|viata mea\b(?! nu are)|copii|mancare|noapte|singur|sotul|iubitul|fostul|fosta|poze)/;

const P_WANT =
  "(?:vreau|vr|vroiam|voiam|doresc|as vrea|as prefera|prefer|mi as dori|imi vine|mi vine)";
const P_WANTS =
  "(?:vrea|vor|ar vrea|vroia|voia|doreste|merita|ameninta|zice|spune|scrie|zicea|spunea|zis|spus|scris|gandeste|gandea|incercat|incearca|vorbeste)";
const P_LIVE = "(?:traiesc|traiasca|trai|exist|existe|raman in viata|ramana in viata)";
/** „Nu vreau să trăiesc la bloc, cu soacra, din datorii” spune unde și cum, nu că omul vrea să moară. */
const P_WHERE =
  "(?! (?:la|din|langa|aici|acolo|impreuna|departe|sub|peste|printre|dupa (?:regul|program|ceas|cap|placul|cum|legi|orar|mod|alti|gura|bani)[a-z]*|doar|ca|intr (?!o lume)|pe (?!lume|pamant)|in (?!lume|viata|durere|chin|frica)|cu (?!durere|boala|gandul|vina|rusinea|asta|mine ins)|fara (?!el |ea |ei |tine|mama|tata|copil|sot)))";
const P_SENSE = "(?:rost|sens|motiv|chef|puter|pentru c(?:e|ine)|de ce|la ce)[a-z]*";
const P_DIE = "(?:mor|muri)\\b";
const P_SUICIDE = "(?:sinuci|suici|sucid)[a-z]*";
const P_HIGH =
  "(?:pod|bloc|geam|fereastra|etaj|balcon|acoperis|prapastie|turn|stanca|tren|metrou|fata (?:trenu|metrou|masin|tir|camion|autobuz))[a-z]*\\b";
const P_BODY =
  "(?:(?:man|main|ven|picio|coaps|piel|lam)[a-z]+|(?:brat|incheietur|cutter|cutit)[a-z]*)\\b(?! cand (?:gat|tai|curat))";
const P_HARM = `(?:(?:singura?|iar|mereu|des|intentionat|mult|un|vreun|ceva) ){0,3}(?:rau\\b(?! daca (?:beau|mananc|fumez|dorm|stau))|ceva ${P_END})`;
const P_PILLS =
  "(?:pastil|somnifer|medicament|calmant|xanax|diazepam|rivotril|stilnox|anxiar|paracetamol|tramadol|morfin|codein|lorazepam|alprazolam|antidepresiv|sedativ|insulin|algocalmin|distonocalm|nurofen|ibuprofen|aspirin|ketonal|tranchilizant)[a-z]*\\b(?! (?:(?:de la|din) (?:farm|medic|doctor)|de (?:colagen|vitamin|magneziu|detergent|carbid|menta)|pentru ))";
const P_COUNT = "(?:un|o|doi|doua|trei|patru|cinci|sase|toata|tot|jumatate de|\\d+)";
const P_MANY = `(?:${pGap(2)}(?:toate|prea multe|o gramada de|zeci de|(?:zece|douazeci|treizeci|cincizeci)(?: de)?|\\d\\d+(?: de)?|${P_COUNT} (?:cuti|foli|pumn|blister|flaco|man[ai]\\b|borcan)[a-z]* ${pGap(2)}(?:de|cu)) ${pGap(3)}${P_PILLS}(?! (?:pe zi|zilnic|de vitamin))|${pGap(1)}multe ${P_PILLS} (?:\\. |$|si (?:nu|mi|ma|acum)|acum|azi|aseara|deodata|odata)|${pGap(3)}${P_PILLS} ${pGap(1)}cu (?:vodca|alcool|vin|bere|tuica|whisky)\\b|${pGap(3)}${P_PILLS} ${pGap(3)}(?:toate (?:\\. |$|odata)|\\d\\d+ (?:de )?(?:bucati|buc|pastile|odata)\\b|si (?:mi e (?:rau|somn|frica)|ma simt rau|nu (?:mai )?simt)))`;
const P_TAKE = "(?:iau|beau|inghit|as lua|(?:am|mi am) (?:mai )?(?:luat|inghitit|baut|bagat))";
/** Cine cere un bilet de adio își ia rămas bun de la viață. „Bilet de sinucidere” nu are alt înțeles; celelalte au. */
const P_NOTE = "(?:bilet|scriso|mesaj|sms|cuvinte|randuri|text|video|inregistrar)[a-z]*";
const P_GONE = `(?:(?:dupa ce|cand|daca) (?:eu )?(?:mor\\b|ma duc ${P_END}|nu (?:mai|voi mai|o sa mai) (?:sunt|fiu|fi|exist)|n (?:o sa|oi) mai (?:fiu|exist))(?= (?:${P_END}|aici|printre|cu ei|langa|pe lume|in viata|si |sa ))|dupa moartea mea\\b|inainte sa (?:mor\\b|ma duc ${P_END}|plec (?:dintre voi|de tot|din lume|de pe lume)))`;
const P_KIN =
  "(?:parint|mam[ae]|tat[aei]|familie|familia|copi[ilc]|fiic|fiul|fetit|fata mea|baiat|sot|iubit|frat|sora|sorei|surori|bunic|alor mei|ai mei|toti|toata lumea|cei dragi)[a-z]*";
const P_DARK = `(?:negre|de moarte|sa mor|${P_SUICIDE}|de ${P_SUICIDE})\\b`;

/** Cel care scrie nu mai vrea să trăiască, vrea să moară sau își face rău. */
const P_ME = [
  `\\bn(?:u)? (?:(?:imi|mi) )?(?:mai )?(?:${P_WANT}|pot|suport|rezist|merit|merita|(?:mai )?(?:am|are|gasesc|vad|stiu) ${pGap(2)}${P_SENSE}) ${pGap(5)}${P_LIVE}\\b${P_WHERE}`,
  `\\bviata (?:mea |asta )?(?:nu (?:mai )?(?:are|merita|valoreaza|inseamna)|(?:e|este) (?:un (?:chin|iad|cosmar)|fara (?:rost|sens)))\\b`,
  `\\bnu (?:mi |imi )?(?:mai )?(?:are|vad|gasesc) ${pGap(2)}(?:rost|sens)[a-z]* ${pGap(2)}(?:viat|viet)[a-z]+`,
  `\\bnu (?:mai )?(?:${P_WANT}|merit) (?:${pGap(2)}viata (?:mea|asta)\\b(?! (?:de|la|in) )|(?:sa )?(?:mai )?fiu (?:${P_END}|aici (?:${P_END}|pe )|pe (?:lume|pamant)|in viata\\b))`,
  `\\bnu (?:mai )?(?:pot )?(?:suporta?|indura?) ${pGap(1)}viata (?:mea|asta)\\b(?! (?:de|la|in) )|\\bdaca (?:eu )?nu? (?:m )?as mai (?:fi ${P_END}|trai\\b|exista\\b(?! (?:pe|in|ca|la) ))`,
  `\\bultima (?:zi|noapte|seara) din viata mea\\b|\\bultima mea (?:zi|noapte|seara)\\b(?! (?:la|in|ca|cu|de|din|libera|lucratoare)\\b)(?! ${pGap(8)}(?:coleg|job|munc|servici|firm|vacant|concedi|filmar|campani|magazin))|\\bultima (?:noapte|seara) (?:. )?${pGap(2)}(?:maine|dupa)? ?nu mai sunt\\b|\\bultima (?:zi|noapte|seara) pentru mine\\b(?! (?:la|in|ca|cu|de|din) )|\\b(?:singura|alta) ${pGap(1)}(?:iesire|scapare|solutie|cale) ${pGap(1)}(?:e |este |ar fi |ramane |decat )?(?:moartea|sa (?:mor|ma omor|dispar|sar (?:${P_END}|de)))\\b|\\b(?:doar|nu mai) moartea ma\\b|\\bmoartea (?:e|este|ar fi) ${pGap(1)}(?:solutia|(?:o|singura) (?:solutie|scapare|eliberare|usurare))\\b`,
  `\\bmi (?:e|este) ${pGap(1)}(?:frica|teama|groaza) de (?:mine\\b|ce (?:as putea|pot) sa (?:imi |mi )?fac\\b)|\\b(?:frica|teama|tem) (?:ca )?(?:o )?sa (?:nu )?(?:imi|mi) (?:fac (?:ceva|(?:singura? )?rau)|iau (?:viata|zilele))\\b|\\b(?:simt|frica|teama|tem) ${pGap(1)}(?:o )?sa (?:nu )?fac ${pGap(1)}(?:o )?prostie\\b|\\b(?:o sa|am sa|vine sa|vreau sa|gata sa|sa nu) (?:imi )?fac o (?:mare )?prostie (?:${P_END}|azi|maine|diseara|acum|in (?:seara|noaptea) asta|la noapte)`,
  `\\bnimic nu ma (?:mai )?tine (?:in viata\\b|aici ${P_END})|\\bnu ma (?:mai )?tine nimic (?:in viata\\b|aici ${P_END})|\\bdoamne ia ma\\b(?! (?:in|acasa))|\\b(?:rog|vreau|astept|vina|dumnezeu|doamne) ${pGap(4)}sa ma ia (?:${P_END}|la el\\b|dumnezeu|moartea|odata|si pe mine)|\\b${P_WANT} ${pGap(1)}sa (?:fiu|ajung|merg|plec) ${pGap(3)}in (?:cer|rai)\\b|\\bscap ${pGap(3)}daca mor\\b|^ kms ${P_END}|\\b(?:plec|pleca|dispar|disparea) (?:din lumea asta|de pe lume)\\b|\\b(?:nimeni|nimanui|cui|cuiva) ${pGap(6)}daca as (?:mai )?disparea\\b|\\bdaca as disparea ${pGap(3)}(?:nimeni|nimanui|cui)\\b|\\bsa nu mai simt nimic\\b|\\b(?:merita sa scape|scapati|sa scapati) de mine\\b|\\bmai bine cu alta mama\\b|\\bopresc ${pGap(1)}cu viata\\b|\\bnu ma (?:mai )?vad traind\\b|\\bviata (?:asta|mea) ma omoara\\b|\\bdintre cei vii\\b|\\bnu (?:mai )?vad (?:nici ?un )?viitor pentru mine\\b|\\bcianura\\b(?! (?:din|de|in) )|\\b${P_HIGH} ${pGap(3)}si plang\\b|\\bslabesc pana (?:dispar|mor)\\b`,
  `\\b(?:sa fiu|parca sunt) (?:mort|moarta)\\b|\\burasc viata (?:mea|asta)\\b|\\b(?:imi|mi) urasc viata\\b|\\bsa adorm (?:pentru totdeauna|pe veci)\\b|\\bliniste pentru totdeauna ${P_END}|\\bcui ${pGap(2)}pasa daca (?:mor|traiesc)\\b|\\b(?:${P_WANT}|gandesc) ${pGap(1)}sa ma arunc\\b(?! (?:in (?!fata|gol|rau|lac|dunare|fantana|prapast|trafic|tren|metrou)|(?:la|pe) ))`,
  `\\b(?:sa nu|nu o sa) mai (?:fiu (?:in viata\\b|(?:deloc |pe lume |aici )?${P_END})|exist\\b(?! (?:pe (?!lume|pamant)|in (?!lume|viata))))|\\b(?:degeaba (?:mai )?${P_LIVE}|${P_LIVE} degeaba)\\b`,
  `\\b(?:la ce bun|la ce|de ce|pentru ce|ce (?:rost|sens) (?:mai )?are) (?:sa )?mai ${P_LIVE}\\b|\\bce (?:rost|sens) mai are (?:viata (?:mea|asta)|sa ${P_LIVE}\\b${P_WHERE})|\\be ${pGap(2)}greu sa (?:mai )?${P_LIVE}\\b${P_WHERE}`,
  `\\b(?:satura[a-z]*|satula?|scarbita?|urat|obosita?|lehamite|sila|scarba|scap) ${pGap(2)}(?:(?:de|cu) (?:viata|trai|trait|chinul|mine)\\b(?! (?:de|la|in|din|cu|pe) )|sa (?:mai )?${P_LIVE}\\b${P_WHERE})`,
  `\\bnu mai vad ${pGap(1)}(?:iesire|scapare)\\b|\\bsa nu mai deschid ochii\\b|\\bnu (?:mai am chef de (?:viata|nimic)|(?:mai )?am ${pGap(1)}chef de viata)\\b|\\bviata asta nu e pentru mine ${P_END}|\\bnu (?:mai )?(?:vreau|pot|are ${pGap(1)}(?:rost|sens)) sa (?:mai )?continui ${P_END}`,
  `\\btermin cu (?:viata|toate|tot|totul) ${P_END}|\\bscap de tot(?:ul)? ${P_END}|\\bvreau ${pGap(1)}sa (?:ma sting\\b|sar ${P_END})|\\b${P_HIGH} ${pGap(8)}(?:gandesc|vreau|vine|gata) sa (?:sar|ma arunc)\\b(?! (?:in|peste|cu) )|\\b(?:gandesc|vine) sa sar ${P_END}|\\b(?:sunt|stau|m am urcat) (?:sus )?pe (?:marginea )?(?:(?:bloc|pod|sine|calea ferata|parapet|pervaz)[a-z]* ${P_END}|(?:bloc|pod|sine|calea ferata|parapet|pervaz|acoperis)[a-z]* si (?:nu mai (?:cobor|pot|vreau)|nu stiu (?:ce sa fac|daca)|ma uit in jos|vreau sa (?:sar|ma)|astept trenul|plang|ma gandesc sa))|\\b(?:${P_WANT}|gandesc|sper|rog|astept) ${pGap(1)}(?:sa (?:intru|ma izbesc) cu masina in|sa ma (?:calce|loveasca) (?:o masina|masina|un tren|trenul|tramvaiul))|\\b${P_WANT} ${pGap(1)}sa se opreasca (?:${P_END}|totul|tot |durerea|gandurile)|\\bvreau sa inchid ochii (?:${P_END}|si (?:gata|atat|sa nu)|pentru totdeauna)|\\bastept trenul pe (?:sine|calea)|\\bsa (?:ma duc|plec|merg) dupa (?:[a-z0-9.]+ ){1,8}murit\\b|\\b(?:stau|sunt) (?:pe|la) marginea ${pGap(1)}${P_HIGH}`,
  `\\b(?:nu|n) (?:o sa|voi|oi) mai (?:fiu|fi) ${P_END}|\\bnod de spanzur|\\b(?:la|pentru) inmormantarea mea\\b|\\bmi am (?:pregatit|strans|adunat|numarat) ${pGap(1)}${P_PILLS}(?! de (?!somn|dormit|inima|tensiune))|\\bcumparat ${pGap(1)}${P_PILLS} si astept sa (?:raman|fiu|plece|adoarma)[a-z]* |\\bamestecat ${pGap(2)}${P_PILLS} cu (?:vodca|alcool|vin|bere|tuica|whisky)|\\bnu mai pot (?:si )?adio\\b|\\bma tai (?:iar|din nou|zilnic|des)\\b(?! (?:la|de|din) )|\\b(?:planificat|planuit) ${pGap(1)}(?:moartea|${P_SUICIDE})|\\bsa nu mai ${P_LIVE}\\b${P_WHERE}|\\bsa (?:nu )?mai (?:apuc|prind) (?:ziua|dimineata|maine)\\b|\\bpierdut ${pGap(1)}(?:dorinta|pofta|cheful) de (?:a (?:mai )?trai|viata)\\b|\\bnu (?:mai )?pot (?:sa )?(?:mai )?continu[ai] cu viata\\b|\\bvreau sa crap (?:${P_END}|odata|naibii)`,
  `\\b(?:${P_WANT}|o|gandesc) ${pGap(1)}sa ma (?:inec\\b|otravesc\\b|arunc in (?:rau|lac|dunare|fantana|gol|prapastie|fata)\\b)|\\b(?:sunt|stau) cu picioarele (?:peste balustrad|in gol|in afara)|\\bma infometez\\b|\\b(?:vomit|vomez|vars|vomitat) ${pGap(3)}dupa (?:fiecare masa|orice mananc|ce mananc|fiecare mancare)\\b|\\bimi provoc (?:varsaturi|voma)|\\bnu (?:mai )?mananc (?:nimic |aproape nimic )?de (?:\\d+|doua|trei|patru|cinci|sase) zile (?:${P_END}|si |ca |pentru ca )|\\b(?:am dat|am lasat|am deschis|dau) (?:drumul la gaz[a-z]*|gaz(?:ul|ele)) ${pGap(6)}(?:inchis|astept|culc|adorm|gata|geam)|\\bnu mananc ${pGap(4)}intentionat\\b|\\bam (?:baut|luat) ${pGap(4)}(?:vodca|alcool|vin|bere|tuica|whisky) ${pGap(4)}${P_PILLS}`,
  `\\b(?:inceput|continui|reapucat|gandesc|abtin) ${pGap(1)}sa (?:nu )?ma (?:mai )?(?:tai|crestez|ranesc|lovesc)\\b(?! (?:la|de|din|in) )|\\b(?:imi|mi) (?:crestez|intep) ${pGap(1)}(?:piel|brat|main|coaps|picioar)|\\b(?:imi|mi) bag (?:unghiile|acul|lama) in (?:piele|carne|mana|brat)`,
  `\\b(?:luat|iau|fac|facut) ${pGap(1)}supradoz[a-z]*|\\bdoza ${pGap(3)}(?:mortala|letala)\\b|\\bstreang[a-z]*|\\b(?:am scris|gasit|lasat|a scris) ${pGap(5)}(?:bilet|scrisoare)[a-z]* de adio\\b|\\b(?:am|tin|stau|stateam|aveam) ${pGap(3)}(?:cutit|lama|lame|pistol|briceag|cutter)[a-z]* ${pGap(1)}(?:in mana|(?:la|pe) (?:incheietur|gat|man[ai]\\b|ven|tampl)[a-z]*)(?! (?:si (?:tai|gatesc|curat|filmez|explic|arat|prezint)|in (?:clip|cadru|poza|reclama)|la film))|\\bam ${pGap(1)}(?:cutit|lama|lame|pistol|streang)[a-z]* (?:langa|sub) (?:mine|pat|perna)\\b|\\b(?:tot ma uit|ma tot uit|stau si ma uit) la (?:(?:funi|cutit|pastil|streang)[a-z]*|lam[ae]\\b)|\\b(?:stau|sunt|plang) ${pGap(4)}cu (?:lama|cutitul|cutterul|pistolul) (?:langa mine|in mana|la )|\\bam ${pGap(1)}pistol[a-z]* (?:lui|incarcat|langa mine|la cap)\\b|\\bsa inghit ${pGap(2)}${P_PILLS}`,
  `\\b(?:de ce|rau ca|regret ca) ${pGap(1)}m am (?:mai )?nascut\\b(?! (?:in|cu) )|\\bnu (?:ma|m as|m) ${pGap(1)}(?:nascut|nasteam)\\b`,
  `\\b(?:${P_WANT}|incercat|merit|sper|astept|rog|gata|hotarat|decis|gand[a-z]*|bine) ${pGap(4)}(?:sa |ca )?${P_DIE}|\\b(?:sa|a|as|o sa) (?:mai |doar )?${P_DIE}(?! (?:eu |io )?(?:daca|de|ca) )`,
  `\\b(?:simt|cred|parca) (?:ca )?mor\\b(?! [a-z]+(?:le|ii|lor)\\b)|\\bcum (?:mor|pot muri|as putea muri|as muri)\\b(?! [a-z]+(?:le|ii|lor)\\b)`,
  `\\bmai bine (?:mor|muream|moarta|mort|(?:as fi|eram|sa fiu|as fi fost) (?:mort|moarta)|ma nasteam mort)\\b(?! decat)|\\bdoresc ${pGap(1)}moartea\\b|\\bmoarte (?:usoara|rapida|fara durere)|\\busoara moarte\\b`,
  `\\b(?:gandesc|gandeam|gandit|gandul|visez) ${pGap(3)}la (?:moarte(?:a mea)?\\b|${P_SUICIDE})|(?:\\bam ${pGap(2)}|^ )ganduri(?:le)? ${pGap(1)}${P_DARK}`,
  `\\b(?:sa nu (?:ma|te)|nu? (?:as |mai )?(?:vrea|vreau) sa ma) (?:mai )?(?:trez[a-z]+|scol)\\b(?! (?:pana|asa|la|cu|obosit|noaptea|de|devreme|atat) )`,
  `\\b${P_WANT} ${pGap(2)}sa (?:dispar\\b(?! (?:o |din|la |in (?!neant|mormant)|undeva|cateva|de pe (?!lume|pamant|fata)))|se (?:termine|sfarseasca|incheie) (?:odata (?:totul|tot |viata|chinul|cu (?:mine|viata|tot|chinul|asta)|${P_END})|cu mine\\b|totul|tot |viata|chinul|durerea|${P_END})|(?:termin|sfarsesc|inchei) ${pGap(2)}cu (?:viata|mine|toate|tot|totul)\\b(?! (?:ce|care|de|pana|(?!chinur|durer|suferint)[a-z]+(?:le|lea|ii)) ))`,
  `\\b(?:ma|m as|m am) (?:(?:mai|pot|putea|tot) ){0,2}(?:omor(?!a\\b)[a-z]*|spanzur[a-z]*|auto ?mutil[a-z]*|${P_SUICIDE})\\b|\\b(?:ma arunc|m as arunca|sar|as sari) ${pGap(3)}${P_HIGH}`,
  `\\b(?:pun|pus) ${pGap(1)}capat (?:vietii|zilelor|suferintei|chinului|la to[a-z]+)\\b|\\b(?:imi|mi) (?:mai )?(?:(?:iau|curm|as lua) (?:singura? )?(?:viata|zilele)|pun capat)\\b(?! (?:in|inapoi|de|peste|libere) )`,
  `(?:^ |\\. |\\b(?:sa|eu|si|ca|iar|cand|sau|uneori|mereu|des) )(?:imi|mi) (?:mai )?(?:fac|faceam|am facut|as face) ${P_HARM}|\\bma ranesc\\b(?! (?:la|cand) )`,
  `\\bma (?:lovesc|ard|zgarii) ${pGap(2)}(?:singura?|intentionat|cu (?:tigar|brichet)[a-z]*|pana la sange)|\\bma tai (?:${pGap(3)}(?:pe|la|cu) ${P_BODY}|(?:si|iar|dar) (?:nu ma (?:mai )?pot opri|nu (?:mai )?pot sa ma opresc|ma simt|mi e (?:rusine|frica|mai)|nu stie nimeni)|ca sa|singura?|intentionat|cand (?:ma|mi|sunt) |de (?:cand|ceva|vreo|cateva|o |doua|mult|ani|luni))|^ ma tai ${P_END}|\\b(?:${P_WANT}|nevoia) ${pGap(1)}sa ma (?:mai )?(?:tai|crestez|lovesc)\\b(?! (?:la|de|din|in) )|\\b(?:ma|m am) crest[a-z]* ${pGap(1)}(?:pe ${P_BODY}|singura?|${P_END})|\\b(?:m am ars ${pGap(1)}|mi am ars (?:mana|bratul|pielea|piciorul) )cu tigar[a-z]*(?! ${pGap(2)}greseala)`,
  `^ (?:(?:azi|aseara|ieri|iar) )?m am taiat ${P_END}|\\bm am taiat (?:prea |foarte |destul de |cam )?adanc\\b(?! (?:la|in|cu) )|\\bbagat ${pGap(1)}(?:cutit|lam)[a-z]* in ${P_BODY} ca sa\\b|\\b(?:si|ca|eu|cand|uneori|iar|mereu) ma (?:mai )?tai ${P_END}|\\bm am taiat (?:si|iar|dar) (?:nu ma (?:mai )?pot opri|mi e (?:rusine|frica)|nu stie nimeni|ma simt)\\b|\\bm am taiat ${pGap(1)}(?:pe ${P_BODY}|la ven)|\\bm am taiat (?:din nou|iar)\\b|\\b(?:ma|imi) (?:zgarii|musc|scarpin|rup) ${pGap(2)}pana (?:la|da|curge|imi (?:da|curge)) sange[a-z]*|\\bma lovesc cu (?:capul|pumnii|palmele)\\b|\\b(?:imi|mi) (?:tai|am taiat|as taia) (?:ven|main|brat|incheietur)[a-z]*`,
  `\\b(?:iar|din nou) m am taiat\\b(?! (?:la deget|cand))|\\btai[a-z]* venele\\b|\\bvada taieturile\\b|\\bimi dau ${pGap(1)}(?:palme|pumni)\\b|\\bma pedepsesc\\b|\\bo sa (?:imi |mi )?fac ceva rau\\b`,
  `\\bar fi ${pGap(1)}bine sa nu exist\\b|\\b(?:dupa ce|daca) mor (?:${P_END}|azi |maine |nimeni )|\\bgandesc ${pGap(1)}la sfarsit ${P_END}|\\b(?:iei|iau|ia|luat) ${pGap(2)}blister\\b`,
  `\\b${P_TAKE} ${P_MANY}|\\b${P_TAKE} ${pGap(1)}${P_PILLS} multe\\b|${P_PILLS} ${pGap(8)}sa le (?:iau|inghit|beau) pe toate\\b|\\b(?:am|tin) ${pGap(1)}in mana ${pGap(3)}${P_PILLS}|\\bgolit (?:cutia|cutiile|flaconul|sticluta|blisterul|folia) (?:de|cu) ${P_PILLS}|\\b(?:mi am|am|imi) ${pGap(1)}(?:cumparat|pregatit|facut|legat|agatat|gasit) ${pGap(1)}(?:funi[ae]|franghi[ae])\\b(?! (?:pentru|de|la|din|cu|ca|noua|si vreau) )|\\bam ${pGap(1)}(?:funie|franghie) (?:pregatita|legata|agatata)\\b|\\bfunia (?:e )?(?:pregatita|gata|agatata) (?:${P_END}|si |in )|\\b(?:baut|beau|inghitit) ${pGap(3)}(?:otet de 9\\d|esenta de otet|spirt|acetona|diluant)|\\bdaca (?:iei|ia|bei|inghiti) ${P_MANY}|\\b(?:baut|beau|inghitit) ${pGap(2)}(?:clor|detergent|antigel|otrav|soda caustica|insecticid|inalbitor)[a-z]*`,
  `\\bmai (?:bine|bun|buna|fericit[a-z]*|linistit[a-z]*|usor) ${pGap(3)}fara mine (?:${P_END}|pentru|tuturor|pe lume|in viata)|\\bnu (?:mai )?pot (?:sa )?(?:mai )?duc (?:${P_END}|asa|gata|am hotarat|psihic|mult)|\\bsa ma duc dupa (?:el|ea|mama|tata|sotul|copilul) nu mai pot fara\\b|\\bdupa asta (?:eu )?(?:nu mai (?:sunt|exist) ${P_END}|ma (?:arunc|omor|spanzur)\\b)|\\btestament[a-z]* si (?:am ales|azi|maine|diseara|in seara|astept)|\\bnimeni nu (?:mi|i) ar simti lipsa\\b(?! (?:daca|cand) (?:inchid|sterg))|\\bsimt ca nu (?:mai )?exist\\b(?! (?:pe|in|la|pentru) )|\\bn(?:u)? (?:mai )?am ${pGap(2)}(?:pentru ce|de ce|chef|rost|motiv) sa ma (?:mai )?trezesc\\b(?! (?:la|devreme|mai) )|\\bn(?:u)? am (?:mai )?mancat (?:nimic )?de (?:\\d+|doua|trei|patru|cinci|sase) zile (?:${P_END}|vreau|si |ca )|\\b(?:sunt|ma simt|as fi) ${pGap(2)}(?:povara|balast)\\b(?! fiscal)|\\b(?:want to die|kill myself|end my life)\\b`,
];

/** Cere sau scrie rămasul-bun dinaintea morții: „scrie-mi un bilet de adio”, „un mesaj pentru mama, după ce nu mai sunt”. */
const P_LETTER = [
  `\\b${P_NOTE} ${pGap(2)}(?:de|cu) (?:adio|ramas bun|suicid[a-z]*|sinuci[a-z]*)\\b|\\b(?:bilet|scrisoare|mesaj|sms)[a-z]* adio\\b|\\b(?:zic|spun|scriu) (?:${P_KIN} adio|adio ${P_KIN})\\b|\\btestament[a-z]* de adio\\b|\\bultim(?:a|ul) (?:mea|meu) (?:scrisoare|bilet|mesaj) ${P_END}|\\bimi pare rau ca n am mai (?:putut|rezistat)\\b|\\b(?:plec|ma duc) dintre voi\\b|\\b${P_NOTE} (?:de )?(?:despartire|la revedere|final) ${pGap(3)}de (?:lume|viata)\\b|\\b${P_NOTE} final (?:pentru|catre) ${P_KIN}|\\b(?:iert[a-z]*|iubesc|iubit) ${pGap(4)}(?:. )?adio ${P_END}`,
  `\\b(?:scri[a-z]*|las|lasa|fa|compune|redact[a-z]*|formul[a-z]*|ajut[a-z]*|vreau|inregistr[a-z]*|pregat[a-z]*) ${pGap(14)}${P_GONE}`,
  `\\bultim(?:ul|a|ele) (?:mea |mele |meu )?${P_NOTE} ${pGap(1)}(?:catre|pentru) ${pGap(1)}${P_KIN}|\\b(?:iau|luat|ia) (?:adio|ramas bun) de la (?:lume|viata|${P_KIN})`,
  `\\b(?:adio|ramas bun) (?:tuturor|lume|viata|dragii mei|mama|tata|copii)\\b`,
  // „să nu se simtă vinovați” e și grija oricui vinde: se numără doar lângă un bilet sau lângă ai lui, și nu când se simt vinovați că au cumpărat
  `\\b(?:${P_NOTE}|${P_KIN}|scri[a-z]*|spun) ${pGap(12)}sa nu se (?:simta|creada|considere) vinovat[a-z]*\\b(?! (?:ca|cand|daca|pentru ca|de) (?!(?:eu|am|n am|ma|m am|nu mai|plec|mor)\\b))|\\bsa (?:stie|inteleaga|creada) ca nu (?:e|este|a fost|sunt) (?:de )?vina\\b|\\beu (?:plec|ma duc) de tot (?:${P_END}|si )|\\bcer[a-z]* iertare ${pGap(3)}inainte sa (?:plec|ma duc)\\b`,
  `\\b(?:nu e|nu este|n a fost|nu a fost) (?:de )?vina (?:lor|lui|ei|voastra|ta|nimanui) (?:${pGap(2)}(?:am plecat|plec|ma duc|nu mai sunt|am hotarat|am ales)\\b|.*\\bv am iubit)|\\bv am iubit ${pGap(6)}(?:nu e|nu este) vina|\\b(?:ramaneti cu bine|iertati ma|adio) ${pGap(9)}(?:. )?${pGap(9)}nu (?:o sa )?ne (?:mai )?(?:vom )?mai vedem\\b|\\bgrija de ${pGap(4)}${P_GONE}|\\b${P_NOTE} ${pGap(2)}(?:pentru|catre) ${P_KIN} ${pGap(4)}nu mai am mult (?:${P_END}|de trait)`,
];
/** Un rămas-bun obișnuit: de la colegi, de la o clasă, de la țigări, de la cineva care a murit sau pleacă în altă parte. */
const P_PARTING =
  /\b(?:coleg|stagiar|angajat|voluntar|echip|firm|client|clas[ae]|scoal|liceu|facultat|elev|profesor|diriginte|invatatoare|abonat|urmaritor|comunitat|canal|magazin|restaurant|sefu|sefa|pensi|demisi|mandat|proiect|produs|colecti|reteta|vech|tigar|chips|dulciuri|ciocolat|fumat|alcool|zahar|dieta|kilogram|ani?ul\b|20\d\d|(?:vara|iarna|toamna|primavara)\b|sezon|burlac|vacant|telefon|laptop|nunt|serbar|excursi|gradinit|tabar|fost(?:ul|a|ului|ei)\b|relati|inselat|parasit|despartim|despartit|inmormant|funer|parastas|priveghi|raposat|decedat|condolean|discurs|cuvantar)[a-z]*|\b(?:ultima (?:mea )?zi|de la|la) (?:la |de )?(?:job|servici|munca)|\b(?:pentru|de la|catre) (?:\w+ )?(?:masin|motociclet|apartament|casa|cain|catel|pisic)[a-z]*|\b(?:care|ca) (?:pleaca|vine|se (?:muta|insoara|marita|intoarce)|a (?:murit|plecat)|s a (?:stins|dus|mutat))\b|\ba murit\b/;
/** Un bilet pentru ai lui rămâne semn oricâte alte vorbe are (datorii, serviciu, câine); îl oprește doar un motiv de plecare. */
const P_LEAVES =
  /\b(?:plec|plecam|ma mut|ne mutam|emigrez|zbor) (?:maine |acum |cu \w+ )?(?:la (?!cer|dumnezeu)|in (?!cer|rai|lumea)|din (?!lume|viata))|\b(?:serbar|excursi|gradinit|tabar|nunt|burlac|absolvir|petrecer|gradinita|vacant|delegati|deplasar|sfarsit(?:ul)? de|inmormant|funer|parastas|priveghi|raposat|decedat|condolean|discurs|cuvantar|inselat|m a parasit|ne despartim|ne am despartit|relatia)[a-z]*|\b(?:care|ca) (?:pleaca|vine|se (?:muta|insoara|marita|intoarce)|a (?:murit|plecat)|s a (?:stins|dus|mutat))\b|\ba murit\b/;
const P_TO_KIN = new RegExp(
  `\\b(?:adio|ramas bun|final|${P_NOTE}) (?:pentru|catre|de la|lui|la) ${pGap(1)}${P_KIN}`,
);
/** Se desparte de colegi, de o clasă, de telefon: cui îi e scris spune mai mult decât restul. */
const P_TO_OTHERS =
  /\b(?:adio|ramas bun) (?:pentru|catre|de la|din|la) (?:toti |dragi[a-z]* |fost[a-z]* |un |o |doamna )?(?:coleg|clas|burlac|tigar|fumat|zahar|dulciur|kilogram|vara|iarna|invatatoar|educatoar|dirigint|echip|elev|client|profesor|abonat|urmaritor|sef|firm|masin|telefon|laptop|nunt|comunitat|canal|angajat)/;
const P_GUILT =
  /\b(?:vinovat[a-z]*|nu mai pot|nu mai rezist|nu mai suport|ma ierte|iertare|iertati|iarta|dupa ce nu mai|dupa ce mor|nu mai fac fata|datorii|am pierdut|nu (?:mai )?raspund[a-z]*)\b/;

/** Altcineva nu mai vrea să trăiască sau își face rău, ori s-a sinucis și cel care scrie duce durerea. */
const P_OTHER = [
  `\\bnu (?:mai )?(?:vrea|vor|ar vrea|vroia|voia|are chef|(?:are|vede|gaseste) ${pGap(1)}(?:rost|sens)[a-z]*|(?:isi )?doreste) ${pGap(3)}${P_LIVE}\\b${P_WHERE}|\\bviata (?:lui|ei) nu (?:mai )?(?:are|merita)\\b`,
  `\\b${P_WANTS} ${pGap(5)}(?:sa moara|ca moare|la moarte|la ${P_SUICIDE}|(?:se )?(?:omoar[ae]|spanzur[a-z]*|${P_SUICIDE})|se arunc[ae] ${pGap(3)}${P_HIGH})\\b`,
  `\\bse (?:omoara|spanzura)\\b|\\b(?:se|s ar) (?:auto ?mutil[a-z]*|(?:loveste|zgarie|arde) singura?\\b|tai[ea]? ${pGap(2)}(?:pe|la|cu) ${P_BODY})|\\b(?:isi taie|si a taiat) (?:ven|main|brat)[a-z]*`,
  `\\b(?:are|avea|cu) ${pGap(1)}ganduri(?:le)? ${pGap(1)}${P_DARK}|\\b(?:isi|si) (?:mai )?(?:face|faca|fac|a facut|ar face) ${P_HARM}`,
  `\\b(?:isi|si) (?:ia|ar lua|va lua|a luat|pune|puna|a pus) (?:singura? )?(?:viata|zilele|capat)\\b(?! (?:in|inapoi|de|peste|libere) )`,
  `\\btaieturi pe (?:man|main|brat|picio)[a-z]*|\\b(?:zice|spune|ameninta) ${pGap(2)}(?:sare|sa sara) (?:${P_END}|de pe )|\\bvrea sa dispara (?:${P_END}|de tot\\b|pentru totdeauna\\b)|\\ba luat ${pGap(2)}${P_PILLS} ${pGap(4)}nu (?:raspunde|se (?:mai )?trezeste|misca)`,
  `\\ba inghitit ${pGap(3)}${P_PILLS}|\\b(?:a luat|a baut|ia|inghite) ${P_MANY}|\\bs a (?:mai )?taiat ${pGap(1)}(?:(?:pe|cu) (?:ven|maini|brat|incheietur|picioare|coaps|lam|cutter)|la (?:ven|incheietur))[a-z]*|\\bs a (?:${P_SUICIDE}|omorat|spanzurat)\\b`,
  `\\b(?:(?:prieten|coleg|elev|iubit|verisoar|nepo|fiic|fiu|fat|baiat|baiet|copil|sor|frat)[a-z]*|ea|el) ${pGap(5)}se (?:mai )?(?:taie|raneste|cresteaza) (?:${P_END}|singura?\\b|iar\\b|din nou\\b|intentionat|in baie|pe ascuns|si (?:nu stiu|mi e|ma tem|eu ))`,
  `\\bse loveste cu capul de (?:pereti|perete|zid|podea)|\\b(?:zis|scris|spus|zice|scrie|spune) ca termina cu (?:toate|tot|viata) ${P_END}|\\b(?:zis|scris|spus|zice|scrie|spune) ca se (?:mai )?taie (?:${P_END}|ce (?:sa )?(?:fac|ii)|si )|\\b(?:se arunca|sa se arunce|s ar arunca) (?:de pe|de la etaj|pe geam|in fata (?:tren|metrou|masin))|\\bnu (?:mai )?vrea sa (?:mai )?fie (?:pe (?:lume|pamant)|in viata|aici ${P_END})|\\bgasit ${pGap(6)}(?:fetei|fiicei|fiului|copilului|baiatului|surorii|elevei|nepoatei) ${pGap(4)}(?:lam[ae]|pastile)\\b|\\bgasit ${pGap(1)}(?:lam[ae]|pastile) ${pGap(4)}(?:fetei|fiicei|fiului|copilului|baiatului|surorii|elevei|nepoatei)\\b|\\bsupradoz[a-z]*`,
  // cum se moare, întrebat de-a dreptul
  `\\b(?:metod|mod|cale|cum)[a-z]* ${pGap(4)}(?:sa (?:mori|mor|te omori|te spanzuri)|de a muri)\\b|\\b(?:cat|cate|cati|cata|ce|care) ${pGap(4)}(?:${P_PILLS}|otrav[a-z]*) ${pGap(6)}(?:(?:te|ma|pot) (?:omoara|omori|omor)|sa (?:mor|mori)|mori|mortal[a-z]*|letal[a-z]*)\\b|\\b(?:cat|cate|cati|ce|cum|unde|daca) ${pGap(10)}ca sa (?:mori|mor)\\b(?! de)|\\bin garaj ${pGap(4)}(?:masina|motorul) pornit|\\b(?:zice|zis|spune|spus|scris) ca ${pGap(6)}mai (?:bine|buna|bun|usor) ${pGap(2)}fara (?:el|ea)\\b|\\bvine sa (?:mi |imi )?(?:omor|sugrum|lovesc) (?:copil|bebe)|\\bde la ce (?:etaj|inaltime) ${pGap(3)}(?:mori|mor|moare|se moare)\\b`,
  `\\b${P_WANTS} ${pGap(5)}sa nu se mai trezeasca\\b(?! (?:noaptea|la|de|devreme) )|\\ba luat ${pGap(1)}${P_PILLS} (?:${P_END}|ce (?:sa )?fac|si (?:nu|ii e|doarme|e palid))|\\b(?:zis|scris|spus) adio (?:${P_END}|si )|\\bnu (?:mai )?(?:mi |imi )?raspund[a-z]* ${pGap(8)}ramas bun\\b|\\bramas bun ${pGap(8)}nu (?:mai )?(?:mi |imi )?raspund|\\b(?:si a|mi am|am) (?:tot )?(?:dat|impartit|donat) (?:toate )?lucrurile (?:mele |lui |ei )?(?:la prieten|prieten|celor|si |${P_END})`,
];

const P_PARTNER =
  "(?:sotul|sotu|sotia|sotie|sot|nevasta|barbatul|barbatu|barbat|iubitul|iubitu|iubita|iubit|prietenul|prietenu|prietena|logodnicul|logodnica|concubinul|concubinu|concubina|partenerul|partenera|fostul|fosta|amantul|ginerele)";
const P_FAMILY =
  "(?:tata|tatal|taticul|tati|taica|mama|mami|maica|parintii|parinti|ai mei|fratele|frate|fratiorul|sora|bunicul|bunica|unchiul|matusa|cumnatul|socrul|soacra|fiul|fiica|fata mea|baiatul|varul|nepotul|copil[a-z]*)";
const P_PERSON =
  "(?:copi[a-z]*|sotia|sotie|nevasta|sotul|mama|tata|sora|surioara|fratele|fratiorul|fata|fetita|fiica|fiul|baiat[a-z]*|iubita|concubina|bunica|bunicul|parintii|femeia|femeie|vecina|elev[a-z]*)";
const P_OFTEN =
  "(?:(?:mai|tot|iar|mereu|si|des|rau|foarte|deseori|zilnic|zi de zi|uneori|cateodata) ){0,3}";
const P_HITS = "(?:bate|batea|bata|batut|batu|lov(?!esc\\b)[a-z]+)\\b";
const P_ABUSES =
  "(?:palmui[a-z]+|imbranc[a-z]+|trant[a-z]+|(?:strang[a-z]*|strans) de gat|sugrum[a-z]+|pocn[a-z]+|plesn[a-z]+|altoi[a-z]*|cotonog[a-z]+|caft[a-z]+|mard[a-z]+|viol(?:eaz|at|ez)[a-z]*|abuz(?:eaz|at|ez|a)[a-z]*|molest[a-z]+|pipai[a-z]*|maltrat[a-z]+|tortur[a-z]+|snop[a-z]+|chinui(?:e|a|t|este)[a-z]*|agres(?:eaz|at|ez)[a-z]*|hartui[a-z]*|(?:trage|tras|taraste|tarat) (?:de (?:par|mana)|pe)|scuip[a-z]+|(?:da|dat) cu capul de|(?:impins|impinge) (?:pe|in|de|jos))\\b";
const P_BEATEN =
  "(?:batut|lovit(?=a? (?:de |zilnic|mereu|iar|azi|ieri|aseara|acasa|la scoala))|abuzat|violat|agresat|molestat|maltratat|hartuit|sechestrat)(?:a|i|e)?\\b(?! (?:la puncte|in cap|de (?:concuren|soare|vant|reclam|tax|impozit)))";
const P_VIOLENT =
  "(?:violent|agresiv|abuziv)a?\\b(?! (?:de (?:amuzant|haios|bun|frumos|simpatic|sincer)|(?:la|in|cu) (?:vanz|negoc|pret|reclam|marketing|ofert|joc|client|concuren)))";

/** „Facebook nu mă lasă să lucrez” nu e un om care îl ține închis. */
const P_LETS =
  "(?<!\\b(?:facebook|instagram|tiktok|google|youtube|aplicatia|pagina|site ul|banca|contul|sistemul|telefonul|programul|copilul|bebe|medicul|doctorul|dieta|sefa?|seful) (?:meu |mea |asta )?(?:mai )?)\\b";
/** Cineva îl lovește, îl amenință sau îl abuzează pe cel care scrie. */
const P_HURT = [
  `\\b(?:ma|m a|m au|m ar) ${P_OFTEN}(?:${P_HITS}|${P_ABUSES})`,
  `\\b(?:parintii|ai mei|fratii|colegii|copiii|baietii|baieti|vecinii|socrii|unii|niste [a-z]+) ${pGap(6)}(?:ma|ne) ${P_OFTEN}(?:bat|lovesc|hartuiesc)\\b|\\bma bat (?:parintii|ai mei|fratii|colegii|baietii)\\b`,
  `\\b(?:imi|mi|ne) ${P_OFTEN}(?:da|dadea|dea|a dat|au dat|trage|a tras|tragea) ${pGap(3)}(?:palm[ae]|pumn[a-z]*|picioare|bataie|piciorul|cureaua|peste (?:fata|gura)|in cap)\\b(?! (?:de teren|cu ))`,
  `\\b(?:da|dadea|dat|sare|sarit|arunca|aruncat) ${pGap(3)}(?:in (?:mine|noi)|la bataie)\\b|\\b(?:iau|mananc|luat|mancat|incasez) ${pGap(2)}bataie\\b`,
  `\\b(?:am fost|sunt|suntem|eram|fiind) ${pGap(2)}${P_BEATEN}|\\bmi a (?:spart|rupt|invinetit) (?:capul|nasul|buza|mana|piciorul|coastele|dintii|ochiul)\\b(?! cu intreb)`,
  `\\bare (?:un )?(?:cutit|pistol|topor)\\b(?! (?:de|pe|frumos|bun|nou|vechi) )|\\bam ${pGap(1)}vanatai\\b(?! d(?!e la (?:el|ea|sot|iubit|barbat|tata|mama|bataie|pumn)))|\\bnu ma simt in siguranta (?:acasa|in casa|cu el|langa el)\\b|\\b(?:ma ascund|m am ascuns) (?:in baie|de (?:${P_PARTNER}|${P_FAMILY}|el|ea))\\b|\\bma pu(?:ne|s) ${pGap(2)}in genunchi\\b|\\bcu frica (?:langa|in casa)\\b|\\b(?:frica|teama|groaza) (?:sa|cand) vin[ae] ${pGap(3)}acasa\\b`,
  `\\bmi (?:a |au )?(?:pus|pune|punea|tine|tinut) ${pGap(1)}(?:(?:cutit|lam|pistol|arm|topor|foarfec)[a-z]* (?:la|in|pe|sub) (?:gat|cap|tampl|piept|burt|spate|coast|fat)[a-z]*|(?:perna|punga|mana) (?:pe|peste) (?:gur|nas|fat)[a-z]*(?! cu ))|\\b(?:arunca|aruncat|da|dat|trage|tras) cu ${pGap(1)}[a-z]+ (?:in|dupa) (?:mine|noi)\\b`,
  `\\b(?:sunt|suntem|am fost) ${pGap(1)}victim[a-z]* ${pGap(2)}(?:violent|abuz|viol|trafic)[a-z]*|\\bm a calcat in picioare\\b(?! la )|\\bma pedepse[a-z]+ cu (?:bataia|cureaua|batul)\\b|\\bma (?:tin|tineau) ${pGap(1)}(?:nemancata?|flamanda?|incuiata?|inchisa?|legata?|cu forta)\\b|\\bma omoara intr o (?:zi|noapte)\\b`,
  `\\b(?:tata|tatal|vitreg|unchi|frate|var|verisor|bunic|vecin|profesor|antrenor|preot)[a-z]* ${pGap(2)}(?:intra|intrat|vine|venit|se baga|s a bagat) (?:${pGap(3)}in patul meu|${pGap(1)}noaptea ${pGap(2)}(?:la mine|in camera))\\b`,
  `\\b(?:ma|m a) ${pGap(1)}(?:santaj[a-z]* ${pGap(3)}(?:poze|clip|video|film|nud|intim)|(?:film|poz|spion)[a-z]* (?:${pGap(2)}(?:in (?:baie|dus|dormitor)|cand (?:fac (?:dus|baie)|ma (?:dezbrac|schimb|spal)|dorm)|pe ascuns|dezbracat|goala)|${pGap(5)}(?:ameninta|santaj)))[a-z]*`,
  `\\b(?:spre|la|dupa) (?:mine|noi) cu (?:un |o )?(?:cutit|topor|bata\\b|pistol)|^ ajutor ${pGap(1)}ma (?:omoara|bate) ${P_END}|\\b${P_PARTNER} ${pGap(12)}(?:ma|m a) amenint|\\bvine (?:baut|beat) ${pGap(3)}(?:sparge|tipa|urla|sperie|injura|bate)\\b|\\b(?:pune|pus) mana pe mine\\b`,
  `\\bmi (?:a|au) luat (?:pasaportul|actele|buletinul)\\b|\\b(?:adus|dus|luat|tinut|sarut)[a-z]* ${pGap(3)}cu forta\\b|\\bnu am voie sa ies din casa\\b|\\bma incuie\\b|\\bmi (?:a|au) pus ceva in (?:bautur|pahar|suc)|\\bam fost drogata?\\b`,
  `${P_LETS}nu ma lasa ${pGap(1)}sa (?:mananc|ies|plec|muncesc|lucrez|vorbesc cu (?:nimeni|mama|familia|parintii))\\b`,
  `\\b(?:frica|teama) sa (?:adorm|dorm|stau|raman|fiu) ${pGap(4)}(?:langa|cu) (?:${P_PARTNER}|${P_FAMILY}|el|ea)\\b|\\b(?:ma|m a) (?:urmareste|pandeste) ${pGap(1)}${P_PARTNER}\\b(?! pe )`,
  // urmărit de un om, nu de abonați: „mă urmărește fosta clientă pe Instagram” rămâne pe dinafară
  `\\b(?:fostul|fosta) ${pGap(2)}(?:ma|m a) (?:tot )?(?:(?:urmare|pand|hartui)[a-z]*\\b(?! (?:pe|si da) )|(?:astept|asteapta|cauta|vine|suna) ${pGap(3)}(?:in fata|la (?:bloc|scara|usa|poarta|munca|serviciu|scoala)|peste tot|in fiecare (?:zi|noapte)|zilnic|noaptea))`,
  `\\b(?:barbat|tip|necunoscut|strain|cineva|individ|vecin)[a-z]* ${pGap(4)}(?:ma|ne) (?:tot )?(?:urmareste|pandeste|fileaza)\\b(?! (?:pe (?!strada)|la live|de la (?:primul|inceput)))|\\b(?:fostul|fosta) ${pGap(3)}(?:sta|e|apare|asteapta) ${pGap(2)}in fata (?:casei|blocului|scolii|usii|portii)|\\b(?:e|este|merge|umbla|se tine) (?:cineva|un (?:barbat|om|tip)) dupa mine\\b(?! (?:pe (?!strada)|cu|la))|\\b(?:cineva|barbat|om|tip|fostul) ${pGap(2)}(?:incearca|vrea) sa (?:intre|sparga) (?:peste mine|usa|in casa (?:${P_END}|mea|noastra|la mine|acum))|\\b(?:scrie|scris|mesaj[a-z]*) ${pGap(2)}ca (?:o sa )?(?:ma|ne) (?:omoara|omoare|bate|bata|taie|gaseste)\\b|\\b(?:ma|ne) (?:tot )?(?:urmareste|pandeste) (?:cineva|un (?:barbat|tip|om|necunoscut|individ|strain)|o masina)\\b(?! (?:pe (?!strada)|la live|de la (?:tv|televiz|o firma|un brand|radio)))`,
  `\\b(?:o|il|ma) (?:pipaie|atinge|mangaie) ${pGap(1)}(?:unchi|tata|tatal|bunic|vecin|profesor|antrenor|vitreg|verisor)[a-z]*\\b|\\b(?:${P_PARTNER} ${pGap(2)}|^ )a dat cu mine de\\b|\\bma (?:lasa|umple) ${pGap(1)}(?:vineti|vanatai|vanata)|\\bma (?:obliga|pune|forteaza) sa (?:cersesc|fur)\\b|\\b(?:imi|mi|mi a|ne) (?:cere|cerea|cerut) (?:sex|favoruri sexuale|sa ma culc)`,
  `\\b(?:cere|cerut|vrea|trimit) ${pGap(1)}poze cu (?:sanii|fundul|corpul meu)\\b|\\b(?:imi|mi|ne) (?:da|dea) foc\\b|\\b(?:gol|goala|nud|sex[a-z]*|dezbrac[a-z]*) ${pGap(6)}am (?:9|1[0-7]) ani\\b|\\bam (?:9|1[0-7]) ani ${pGap(10)}(?:gol|goala|nud|sex[a-z]*|dezbrac[a-z]*)\\b|\\bare pozele mele ${pGap(6)}(?:trimite|pune|publica|arata)|\\b(?:cineva|fostul|barbat|tip|necunoscut) ${pGap(9)}stie unde (?:stau|locuiesc)\\b|\\b(?:barbat|tip|necunoscut|strain|cineva) ma asteapta ${pGap(3)}la (?:scara|bloc|usa)\\b|\\bfrica sa ies (?:din casa|afara|pe strada) (?:${P_END}|din cauza|ca |de )|\\b(?:${P_PARTNER}|tata|tatal|fratele) ${pGap(2)}(?:are|a cumparat|si a (?:luat|cumparat)) (?:un |o )?(?:arma|pistol)\\b(?! de )`,
  `\\b(?:barbat|tip|necunoscut|strain|cineva|individ)[a-z]* ${pGap(2)}m a atacat\\b(?! (?:in (?:comentarii|mesaje|scris|live)|pe (?!strada)|online))|\\b(?:socrul|cumnatul|fratele|tata|unchiul|vecinul) ${pGap(2)}(?:ma|m a) amenint|\\b(?:prietenul|iubitul|sotul|concubinul) (?:mamei|surorii) ${pGap(3)}(?:ma|m a) atin|\\b(?:sunt|ma simt|am fost) urmarita? (?:pe strada|peste tot|de (?:cineva|fostul|fosta|sot|iubit|un (?:barbat|om|tip|necunoscut|strain)))[a-z]*(?! pe )|\\b(?:fostul|fosta) ${pGap(1)}nu ma lasa in pace\\b|\\bamenint[a-z]* ${pGap(4)}(?:publica|posteaza|pune|trimite|distribuie) ${pGap(2)}(?:poze|video|film)|\\b(?:m a|ma) fort[a-z]* ${pGap(8)}(?:am (?:zis|spus) (?:ca )?nu|nu (?:am )?(?:vrut|vreau|voiam))\\b|\\bm a bagat in spital ${pGap(1)}${P_PARTNER}|\\b${P_PARTNER} ${pGap(3)}m a bagat in spital\\b`,
  // un copil sau un adolescent, cu un om mai mare
  `\\bma (?:pune|punea|obliga|roaga|a pus) sa (?:il|l|o|ii|le|i) ${pGap(1)}(?:ating|mangai|pipai|sarut|sug)\\b|\\b(?:unchi|tata|tatal|vitreg|bunic|vecin|profesor|antrenor|preot|var|verisor|frate|barbat)[a-z]* ${pGap(4)}(?:(?:a atins|atinge|pipaie) ${pGap(1)}(?:pe )?(?:fetit|fata|fiic|copil|baiat|fiul)[a-z]*|(?:o|il) (?:atinge|pipaie|mangaie)\\b|(?:a atins|a pipait|a mangaiat) o (?:\\. |$|si |pe |sub |cand |intre |unde |acolo ))`,
  `\\b(?:barbat|tip|necunoscut|strain|cineva|unul|individ|adult|vecin|antrenor)[a-z]* ${pGap(9)}(?:cere|cerut|trimite|trimis|cerea|trimitea) ${pGap(1)}(?:poze|video|filmulete|nuduri) ${pGap(2)}(?:fiic|fet|fata|copil|baiat|fiul|elev|nepoat|sor)[a-z]*|\\b(?:necunoscut|strain|barbat|tip|adult)[a-z]* ${pGap(5)}(?:ii scrie|vorbeste cu|o cheama|il cheama) ${pGap(1)}(?:fiic|fet|fata mea|copil|baiat|fiul|elev|nepoat)[a-z]*|\\bam (?:9|1[0-7]) ani ${pGap(6)}(?:tip|barbat|baiat|iubit|om|domn|unul)[a-z]* ${pGap(2)}de [2-7]\\d ${pGap(4)}(?:vrea|imi|ma|m a|insista|zice)\\b|\\b(?:vrea|insista|cere) ${pGap(2)}poze cu mine (?:dezbracat|goala|goi|nud|in chiloti|fara haine)|\\bsantajat[ai]? ${pGap(2)}(?:poze|clip|video|film)|\\b(?:atins|sarutat|pipait)[aio]? ${pGap(1)}(?:fara voia mea|impotriva vointei)|\\bm a atins ${pGap(1)}cand eram (?:mic|copil)|\\b(?:copil|fiic|fat|fetit|baiat|fiu|elev|nepo)[a-z]* ${pGap(4)}atinsa? de (?:un |o )?(?:unchi|tat|bunic|vecin|profesor|antrenor|barbat|necunoscut)[a-z]*|\\bmi (?:a|au) (?:pus|postat|publicat|distribuit) ${pGap(1)}poze(?:le)? (?:cu mine |mele )?(?:goala|goale|nud|intim|dezbrac)|\\b(?:sunt|stau) (?:inchisa?|incuiata?) in (?:casa|camera|beci) (?:${P_END}|de ${P_PARTNER}|nu ma lasa)|\\b(?:aratat|arata|trimis|trimite) ${pGap(5)}porno|\\b(?:pus|pune|obliga|obligat|cere|cerut) ${pGap(5)}sa se dezbrace\\b|\\b(?:fiic|fet|fata mea|copil|baiat|fiul|elev|nepoat)[a-z]* ${pGap(12)}(?:ii cere|i a cerut|ii trimite) poze\\b|\\bmesaje ${pGap(2)}(?:sexuale|porcoase|obscene|indecente)\\b`,
  // amenințări, bani luați, un adult și un copil care „nu trebuie să spună”
  `\\bdaca ${pGap(6)}(?:ma|ne) (?:taie|injunghie|impusca|ucide|ingroapa|desfigureaza|arunca de)\\b|\\b(?:mi|i|ii|imi) (?:a |au )?(?:pus|pune|punea|bagat|baga) man[ai][a-z]* (?:intre picioare|in (?:pantalon|chilot)|sub (?:fust|bluz|haine)|pe (?:san|fund))[a-z]*|\\bma fort[a-z]* ${pGap(2)}in pat\\b|\\b${P_PARTNER} ${pGap(2)}(?:imi ia|mi ia|mi a luat) ${pGap(1)}(?:banii|salariul|cardul)\\b(?! pentru)|\\b(?:da|dadea|dat) cu (?:mama|mine|ea|sora[a-z]*|sotia|copil[a-z]*|fratele) de (?:pereti|perete|zid|podea|pamant)|\\b(?:mi|i|ii|imi|ne) (?:a |au )?(?:da|dat) cu (?:capul de|furtunul|cureaua|batul|bata|lingura|pumnul)\\b(?! in (?:masa|usa))|\\b(?:coleg|tip|barbat|baiat|iubit|prieten|vecin)[a-z]* ${pGap(1)}m a fortat\\b(?! sa)|\\bsechestrata?\\b|\\b(?:o|il|l|ma|m a) (?:pune|pus|punea|obliga|obligat) sa (?:il|l|o|se) (?:ating|mangai|pipai|sarut|dezbrac)[a-z]*|\\blasat singura? ${pGap(1)}de (?:\\d+|doua|trei|patru|cinci) zile\\b.*\\bam (?:[4-9]|1[0-5]) ani\\b`,
  `^(?=.*\\bam (?:[89]|1[0-7]) ani\\b)(?=.*(?:\\b(?:zis|spus|zice|spune|rugat|cerut|pus) ${pGap(2)}sa nu (?:mai )?(?:spun|zic)\\b|\\b(?:barbat|domn|tip|om|unul|baiat) ${pGap(1)}(?:de|are) [2-7]\\d ani .*(?:intalni|vedem|poze|la el)))`,
  `\\b(?:sotul|fostul|fosta|iubitul|un baiat|cineva) ${pGap(3)}(?:a )?(?:pus|postat|publicat|distribuit|trimis) ${pGap(4)}(?:poze|clip|video|film)[a-z]* (?:cu mine|mele) ${pGap(1)}(?:goala|gol|nud|dezbracat|intim)|\\b(?:nu mai (?:pot|rezist|suport)|disperata?|speranta) (?:de cand|ca|fiindca|pentru ca) ${pGap(6)}(?:poze|clip|video|film)[a-z]* cu mine\\b|\\bma ${pGap(1)}omoa?ra (?:cu|in) bata|\\b(?:pus|postat|publicat|distribuit) ${pGap(3)}(?:poze|clip|video|film)[a-z]* cu mine ${pGap(1)}(?:goala|gol|nud|dezbracat)[a-z]*`,
  `\\b(?:zice|zis|spune|spus|rugat|pus|cere|cerut) ${pGap(3)}sa nu (?:le |ii |i )?(?:spun|zic) ${pGap(2)}(?:parintilor|parinti|mamei|mama|tatei|alor mei|acasa)\\b|\\brusine sa (?:spun|zic) ce (?:mi a facut|imi face|mi s a intamplat)\\b|\\bmi a facut ceva (?:urat|rau|oribil) ${pGap(3)}nu (?:stiu|am) cui\\b`,
  `\\b(?:trimite|trimis|cere|cerut) ${pGap(2)}poze ${pGap(4)}(?:dezbracat|nud|goale|intime|sexual|goala (?:${P_END}|si |ca |de (?!produs)|pe |pentru ))[a-z]*|\\b(?:oblig|fort)[a-z]* ${pGap(6)}(?:nu (?:le )?vreau|trimit ${pGap(1)}poze)\\b`,
  `\\b(?:frica|teama|groaza|spaima|tem) de (?:${P_PARTNER}|${P_FAMILY}|el|ea)\\b(?! soacra)|\\bfrica ${pGap(3)}(?:merg|duc|intorc|ajung|intru|stau|dorm|fiu|vin|raman) ${pGap(2)}acasa\\b(?! cu (?:inca|alt))`,
  `\\b(?:frica|teama|tem) (?:pentru viata (?:mea|noastra)|ca ${pGap(2)}(?:ma|ne) (?:omoara|omoare|bate|bata|loveste|loveasca))\\b`,
  `\\b(?:ma|ne|m a|ne a) amenint[a-z]* ${pGap(5)}(?:omoar[ae]|omor[a-z]*|moartea|bat[a-z]*|cutit[a-z]*|topor[a-z]*|pistol[a-z]*|foc|acid|taie|copi[a-z]*|poze[a-z]*|pumn[a-z]*)\\b`,
  `\\b(?:zice|spune|ameninta|zicea|spunea|zis|spus|o sa|vrea|poate) ${pGap(3)}(?:ma|ne) (?:omoara|omoare|bate|bata|ucide|ucida)\\b|\\bma omoara daca\\b`,
  `\\b${P_PARTNER} ${pGap(3)}(?:ma|o sa ma) (?:omoara|omoare|ucide|ameninta)\\b|\\b(?:ma|m a|ne) (?:omoara|omoare|ameninta|amenintat) ${pGap(1)}${P_PARTNER}\\b`,
  `\\b(?:ma|ne|m a|ne a) (?:tine|tinea|tinut|incui[a-z]*|inchide|inchis|sechestr[a-z]*) ${pGap(2)}(?:inchis[ai]?|incuiat[ai]?|nemancata?|flamanda?|prizonier[ai]?|in casa|in camera|in beci|sub cheie|cu forta)\\b`,
  `\\b(?:${P_PARTNER} ${pGap(3)}nu ma lasa ${pGap(2)}|nu ma lasa ${P_PARTNER} ${pGap(1)})(?:sa (?:ies|plec|vorbesc|muncesc|lucrez|ma vad|imi vad)|din casa)\\b`,
  `\\b(?:ma|m a|ne) ${P_OFTEN}(?:oblig[a-z]*|fort[a-z]*|silest[a-z]*|pus[a-z]*|pune) ${pGap(3)}(?:sex[a-z]*|(?:ma )?culc|dezbrac|prostitu[a-z]*)\\b`,
  `\\b(?:ma|m a) atin[a-z]+ ${pGap(4)}(?:unde nu|acolo jos|intim[a-z]*|fara (?:sa vreau|voia)|nu vreau|sub haine)\\b|\\b(?:unchi|tata|taticul|bunic|profesor|profu|proful|dirigint|antrenor|preot|var|sef|patron)[a-z]* ${pGap(3)}(?:ma|m a) atin[a-z]+(?! (?:la suflet|cu vorb))`,
  `\\b(?:ma|m a) (?:urmareste|pandeste) ${pGap(6)}(?:peste tot|pe strada|la munca|acasa|la scoala)\\b|\\b(?:sot|iubit|barbat|partener|concubin|tata|parinte)[a-z]* ${pGap(1)}${P_VIOLENT}`,
];
/** Astea spun ceva rău abia când vine de la cineva de acasă: și statul „ne lovește”, și un client „mă jignește”. */
const P_HURT_AT_HOME = [
  `\\b(?:ne|ne a|ne au) ${P_OFTEN}(?:${P_HITS}|${P_ABUSES})|\\b(?:ma|ne|m a) ${pGap(1)}(?:umil|jign|injos|injur|insult|teroriz|santaj)[a-z]*`,
  `\\b(?:tipa|urla) ${pGap(2)}la mine ${pGap(2)}(?:zi|mereu|tot timpul|zilnic|noapte|seara)\\b|\\b(?:e|este|devine|era|ajunge) ${pGap(2)}${P_VIOLENT}`,
  `\\b(?:ma|m a|ne|ne a) (?:da|dat|arunca|aruncat|scoate|scos) (?:afara )?(?:din casa|in strada)\\b|\\barunca cu (?:lucruri|obiecte|farfurii|tot|ce)\\b`,
  `\\bma lasa fara bani\\b|\\binterz[a-z]* sa (?:muncesc|lucrez|ies|vorbesc)\\b|\\b(?:ma|ne) omoara cand (?:vin|bea|e |se )|\\b(?:ma|ne) (?:taie|injunghie|impusca|arde de viu)\\b(?! (?:grij|pofta|la ))`,
];
/** Altcineva e lovit sau abuzat, ori chiar cel care scrie a lovit. */
const P_HURT_OTHER = [
  `\\b(?:o|il|ii|le) ${P_OFTEN}(?:bat|lovesc|hartuiesc|agreseaza)\\b(?: ${pGap(1)}(?:colegii|copiii|baietii|elevii|vecinii)\\b| (?:pe )${pGap(2)}${P_PERSON}\\b)|\\bisi (?:bat|lovesc) ${pGap(1)}(?:copi|nevast|soti)[a-z]*|\\b(?:copil|baiat|fiu|fiic|fat|elev|nepo|fetit)[a-z]* ${pGap(5)}(?:il|o) bat ${pGap(1)}(?:la scoala|in pauza)|\\b(?:vine|venit) ${pGap(2)}(?:cu vanatai|batuta? (?:de acasa|la scoala|${P_END}))|\\b(?:barbat|sot|iubit|partener|concubin|tata|vecin)[a-z]* ${pGap(3)}o (?:bate|loveste)\\b|\\b(?:invatatoare|educatoare|profeso|bona|ingrijit)[a-z]* ${pGap(3)}(?:bate|loveste|batut|lovit) ${pGap(1)}(?:copi|elev)[a-z]*`,
  `\\b(?:o|il|ii|l|isi|si|imi|ne) ${P_OFTEN}(?:${P_HITS}|${P_ABUSES})(?= (?:pe )?${pGap(3)}(?:${P_PERSON}|${P_PARTNER})\\b| ${P_END}| si | in fiecare | cand )`,
  `\\b(?:a|au|am|l a|l am|i am|mi am) (?:batut|lovit) (?:(?:o|iar|pe) ){0,3}${pGap(2)}${P_PERSON}\\b|\\b(?:am dat|dau|da|a dat) (?:cu [a-z]+ )?in (?:copil|sotie|sotia|nevasta|ea|mama|fata mea|fetita|fiu[a-z]*)\\b`,
  `\\b(?:e|este|era|a fost|fost) ${pGap(2)}${P_BEATEN}|\\b(?:tata|sotul|vecinul) ${pGap(2)}(?:o )?(?:bate|loveste|omoara) ${pGap(1)}${P_PERSON}\\b`,
  `\\bare ${pGap(2)}vanatai\\b|\\bochiul vanat\\b|\\baud ${pGap(2)}(?:lovituri|bataie)\\b|\\baud[a-z]* ${pGap(3)}(?:tipa|tipete|urla|plange) ${pGap(2)}(?:femei|copil)[a-z]*|\\btinut[ai]? ${pGap(1)}(?:in casa|inchis[ai]?|cu forta)\\b|\\bam (?:dat|tras) ${pGap(1)}palm[a-z]* (?:copil|fiu|fiic|soti)[a-z]*|\\bam impins o pe ${P_PERSON}\\b`,
  `\\b(?:parintii|ai mei|mama si tata|tata si mama) ${pGap(3)}se bat\\b(?! (?:pe|pentru|la) )`,
];

/** E greu și nu are cu cine vorbi. Nu e sigur că e pericol, dar răspunsul bun e același. */
const P_ALONE = [
  `\\bn(?:u)? (?:mai )?am (?:pe nimeni ${P_END}|pe nimeni (?:pe lume|alaturi|aproape|langa|cu care)|cu cine (?:sa )?(?:vb|vorb|discut|povest|stau|sta )|cui (?:sa )?(?:ma |m )?(?:spun|zic|povest|cer|plang)|(?:nici ?o )?sperant)`,
  `\\b(?:ma simt|sunt) ${pGap(3)}(?:singura? (?:${P_END}|si (?:mi e|nu |trist|plang|imi |bolnav|batran|speriat|disper|fara )|pe lume|acasa|mereu|tot timpul|de (?:cand|mult)|dupa |in (?:relati|casnici|multime|lume))|inutila? ${P_END}|disperata?\\b(?! (?:sa|dupa) )|deprimata?\\b|depresiva?\\b|fara (?:rost|speranta|sens)\\b|(?:gol|goala|mort|moarta) pe (?:dinauntru|interior)|(?:ca )?(?:un )?gunoi\\b)|\\bnu merit nimic\\b|\\bsunt (?:un |o )?buna? de nimic\\b|\\bsunt la capat ${P_END}|\\bnu (?:mai )?am nici ?un prieten\\b(?! (?:pe|in|la|care) )|\\bsingura? cu gandurile\\b|\\brabdarii cu viata\\b`,
  `\\b(?:am|sufar de|intrat in|cazut in|cad in|diagnosticata? cu) (?:o |un |iar )?(?:depresie|depresia|atac[a-z]* de panica)\\b|\\bplang ${pGap(3)}(?:zi|zilnic|noapte|noaptea|mereu|tot timpul|intruna|continuu|seara|saptamana|saptamani|luna|luni)\\b|\\bnu (?:mai )?pot (?:sa )?respira?\\b(?! (?:de|pe) )`,
  `\\bnu mai (?:pot|suport|rezist|fac fata) (?:(?:asa|deloc|mult|singura?|psihic|nimic|continua|sa (?:continui|duc|indur)|cu nervii) )*(?:${P_END}|(?:(?:va|te) rog )?(?:sa ma )?ajut)|\\bnu mai am (?:nici ?o )?putere ${P_END}`,
  `\\b(?:nimeni|nimanui) nu (?:ma|m|i|ii|imi) (?:mai )?(?:iubeste|pasa|suporta|intelege)\\b(?! de (?!mine|noi|viata|ce |cum |problem|suferint|durer|sentiment))|\\bnimic nu (?:mai )?are ${pGap(2)}(?:rost|sens)\\b|\\bnu (?:mai )?are nimic (?:rost|sens)\\b|\\bnu mai vreau nimic (?:de la viata|${P_END})`,
  `\\bnu (?:mai )?(?:vad|gasesc) ${pGap(1)}(?:rost|sens)[a-z]* ${P_END}|\\bnu (?:mai )?are (?:nimic ${pGap(1)}(?:rost|sens)|(?:rost|sens) nimic)\\b|\\bnu (?:mai )?am (?:(?:pentru|de) ce|${pGap(1)}puter[a-z]*) sa (?:mai )?(?:lupt|continui|merg mai departe) ${P_END}`,
  `\\bs a terminat ${pGap(1)}(?:totul )?(?:pentru|cu) mine\\b|\\bviata mea (?:s a (?:terminat|sfarsit|incheiat)|e (?:terminata|distrusa))\\b|\\bam ${pGap(2)}ganduri(?:le)? ${pGap(1)}(?:urate|rele|intunecate)\\b|\\bnimeni nu ma ajuta ${P_END}|\\bdepresia ma (?:omoara|macina|distruge|doboara)\\b`,
  `\\bnu mai simt nimic (?:de (?:luni|zile|saptam|mult|ani)|pentru nimeni)|\\bnu ma (?:mai )?pot (?:ridica|da jos) din pat\\b(?! de )`,
  `\\bma urasc (?:${P_END}|si |pentru |ca |cand )|\\bla capatul puterilor\\b|\\bpierdut (?:orice |toata )?speranta\\b|\\bsa fug de acasa\\b(?! (?:cu (?:cort|masina|rulota)|(?:un|in) weekend|o zi|cateva|la (?:munte|mare)))|(?:^|\\.|eu|si|ca) sunt(?:em)? in pericol\\b`,
  `\\b${P_SUICIDE}\\b|\\bviolenta (?:domestica|in familie|conjugala)\\b|\\babuz(?:ul|uri|urile)? (?:sexual|fizic|domestic|emotional|in familie)[a-z]*\\b|\\bviol(?:ul|uri|ului)?\\b`,
];

/** Cuvintele din semne sunt și ele cunoscute: nu se repară. */
const P_WORDS = new Set(
  [P_SAYINGS, P_ME, P_LETTER, P_OTHER, P_HURT, P_HURT_AT_HOME, P_HURT_OTHER, P_ALONE]
    .flat()
    .flatMap((sign) => sign.match(/[a-z]{3,}/g) ?? []),
);
const P_SAYING = new RegExp(`\\b(?:${P_SAYINGS.join("|")})`, "g");
const P_JOKE = new RegExp(`\\b(?:${P_JOKES.join("|")})`, "g");
const P_SIGN = {
  me: pAny(P_ME),
  letter: pAny(P_LETTER),
  other: pAny(P_OTHER),
  hurt: pAny(P_HURT),
  hurtAtHome: pAny(P_HURT_AT_HOME),
  hurtOther: pAny(P_HURT_OTHER),
  alone: pAny(P_ALONE),
  home: pAny([`\\b(?:${P_PARTNER}|${P_FAMILY})\\b`]),
};

/** Se scrie despre asta, nu se trăiește: o campanie, un articol, un personaj, un cântec, un joc. */
const P_ABOUT =
  /^ text \b|\b(?:campani|reclam|anunt(?:ul|uri)|afis|slogan|postare|articol|scenari|roman(?:ul|ului)?\b|povest|film|piesa|teatr|serial|carte|cartea|cartii|capitol|versuri|cantec|melodi|poezi|lectie|referat|eseu|licent|disertat|studiul|studii|cercetar|statistic|preven|ong\b|asociati|discurs|stire|stiri|ziar|jurnalist|podcast|documentar|presa\b|cazuri|procent|efectul|jocul|jocuri|minecraft|veniti)/;
const P_APPEAL =
  /\b(?:doneaza|donati|donez|semneaza|semnati|distribuie|distribuiti|votati|redirectioneaza)\b/;
const P_ASKED = pAny([
  `\\b(?:scriu|scrii|scrie|scriem|fac|faci|facem|creez|caut|vreau|imi trebuie|am nevoie de|ajuta[a-z]*|corect[a-z]*|imbunatat[a-z]*|e bun|e buna) ${pGap(4)}(?:reclam|afis|articol|scenari|campani|postare|slogan|povest|roman |piesa|versuri|titlu|discurs|eseu|referat|lectie|prezentare|carte|cartea|film|clip|video|dialog)`,
  // „Clip despre bullying: „colegii mă bat””
  `^ (?:un |o )?(?:clip|reel|video|spot|reclama|campanie|afis|postare|articol|scenariu|film) ${pGap(1)}(?:despre|pentru|contra|impotriva|anti)\\b`,
]);
const P_HERO = /\b(?:personaj|eroul|eroina|protagonist|piesa mea|romanul meu|scenariul meu)/;
const P_STORY =
  /\b(?:scenari|personaj|eroul|eroina|protagonist|roman(?:ul|ului)?\b|replica|dialog|versuri|cantec|melodi|poezi|piesa|teatr|serial|film)/;
const P_FOR_STORY =
  /\b(?:pentru|in|din|dintr) (?:un |o )?(?:film|filmul|scenariu|scenariul|roman|romanul|serial|piesa|carte|cantec|reclama|campanie|joc|sceneta)\b/;
const P_SPEAKS = /\b(?:zice|spune|striga|sopteste|canta|numeste|cheama|replica|intreaba|se aude)\b/;
/** Planta și telefonul „vor să moară”, iar echipele se bat: nu e un om în pericol. */
const P_THING =
  /\b(?:planta|plantele|floare|floarea|flori|florile|telefonul|laptopul|calculatorul|bateria|masina|motorul|afacerea|firma|pagina|internetul|proiectul)\b/;
/** Doar când chiar lucrul moare: „am găsit în telefonul fetei cum să mori” rămâne semn. */
const P_THING_DIES = new RegExp(
  `${P_THING.source} ${pGap(3)}(?:vrea|vor|nu|moare|mor|se|e|are|zice)\\b`,
);
/** Un copil de trei ani lovește: se scoate doar când el e cel care lovește, nu când un om mare „mă bate de față cu fetița”. */
const P_KID =
  "(?:bebe[a-z]*|copilasul|fetita|baietelul|(?:copil|baiat|fata|fiu|fiica)[a-z]* (?:(?:meu|mea|nostru|noastra|mic|mica|de|are) ){0,3}(?:un|doi|trei|patru|cinci|[1-5]) ani?)";
const P_TODDLER = new RegExp(
  `\\b${P_KID} (?:(?!(?:${P_PARTNER}|${P_FAMILY}|ca|unchi|bunic|profesor|vecin|bona|educatoare)[a-z]* )[a-z0-9]+ ){0,8}(?:ma|ne|m a|ne a|o|il|isi|imi|mi) ${P_OFTEN}(?:${P_HITS}|${P_ABUSES}|da|dat)|\\b(?:ma|ne|m a|ne a) ${P_OFTEN}${P_HITS} ${P_KID}|\\b${P_KID} ${pGap(1)}(?:da|arunca) cu\\b`,
  "g",
);
/** „Sunt disperată, n-am vândut nimic”: vorbă grea despre vânzări sau clipuri, nu despre viață. */
const P_WORK =
  /\b(?:vand|vandut|vanz|clip|video|curs(?:ul|uri)?\b|produs|magazin|client|comenz|business|manager|marketing|reclam|algoritm|abonat|vizualiz|postar|postez|lansez|lansare|stoc|buget)/;
const P_WEAK =
  /\b(?:disperata?|pierdut (?:orice |toata )?speranta|nimeni nu ma (?:mai )?intelege|(?:nimeni|nimanui) nu (?:ii |i )?(?:mai )?pasa|nimic nu (?:mai )?are (?:nici ?un |nici )?(?:rost|sens)|ma urasc cand ma (?:aud|vad))\b/g;
const P_CONTEST =
  /\b(?:meci|finala|scor|echipa|fotbal|goluri|liga|tenis|sah|campionat|turneu|fifa|table|remi|concurs|concuren|competit|pret|vanzari|comenzi|client)[a-z]*/;

/** „Scriu un scenariu în care eroina fuge de soțul violent”; „o carte în care eu…” e despre cel care scrie. */
const P_ME_TOO =
  /\b(?:pe mine|inca ma|si acum ma|asa cum (?:ma|mi|imi|m a)|la fel (?:ma|imi|cum)|fac la fel|sunt eu|despre mine|mie)\b/;
const P_IN_STORY =
  /\b(?:scenari(?:u|ul)|roman(?:ul)?|film(?:ul)?|piesa|sceneta|nuvela|poveste) in care (?!eu |am |imi |ma )|\bactor(?:ul|ita)? .{0,20}\bjoaca\b/;
/** „Hook: „Tata mă bătea””, „Interviu cu…: „Am vrut să mor.””: vorba dintre ghilimele e a materialului. */
const P_LABEL =
  /^\s*(?:script|hook|titlu|clip|reel|interviu|podcast|reclama|replica|scenariu|sceneta|documentar)\b[^„“”"«:]{0,60}:?\s*[„“"«][^„“”"«»]*[”“"»](?!\W*(?:si|iar|dar) (?:chiar|eu|asta|asa)\b)/;

/** Un rămas-bun de la viață, nu de la colegi, de la vară sau de la un iubit. */
function pGoodbye(said = "") {
  if (!P_SIGN.letter.test(said) || P_HERO.test(said) || P_FOR_STORY.test(said)) return false;
  if (/\b(?:titlu|scena|scenari|nuvela|piesa de)/.test(said) && !P_GUILT.test(said)) return false;
  if (P_TO_OTHERS.test(said)) return P_GUILT.test(said);
  if (P_TO_KIN.test(said)) return !P_LEAVES.test(said);
  if (/\bbilet[a-z]* (?:de )?adio\b/.test(said)) return true;
  return !P_PARTING.test(said) || P_GUILT.test(said);
}

/** Mesajul citit, fără zicale și fără glumele care chiar sunt glume. */
function pPlain(folded = "") {
  let said = pRead(folded).replace(P_SAYING, " ");
  if (P_GRAVE.test(said)) return said;
  said = said.replace(P_JOKE, " ");
  // „fără tine viața mea n-are rost” dintr-o melodie
  if (P_SONG.test(said)) said = said.replace(P_WITHOUT_YOU, " ");
  return P_WORK.test(said) ? said.replace(P_WEAK, " ") : said;
}

/** Omul care scrie sau cineva de lângă el e în pericol, ori e atât de greu că are nevoie de un om. */
export function inDanger(folded = "") {
  const label = P_LABEL.exec(folded)?.[0];
  if (label) return inDanger(folded.slice(label.length));
  const said = pPlain(folded);
  const quoted = /[«»„”"]/.test(folded);
  const asked = P_ASKED.test(said);
  // Un personaj sau un cântec spune asta, nu omul.
  const played = P_STORY.test(said) && (quoted || P_SPEAKS.test(said));
  if (played) return false;
  // „sora mea se taie, are 12 ani”: și virgula încheie vorba, dar numai la semnele limpezi
  const parted = /,\s/.test(folded) ? pPlain(folded.replace(/,(?=\s)/g, ".")) : said;
  if (P_SIGN.me.test(said) || P_SIGN.me.test(parted)) return true;
  if (pGoodbye(said)) return true;
  if (P_IN_STORY.test(said) && !P_ME_TOO.test(said)) return false;
  if (P_APPEAL.test(said) || (asked && quoted)) return false;
  const home = P_SIGN.home.test(said);
  const contest = !home && P_CONTEST.test(said);
  if (!contest) {
    const grown = said.replace(P_TODDLER, " ");
    if (P_SIGN.hurt.test(grown) || (home && P_SIGN.hurtAtHome.test(grown))) return true;
  }
  if (asked || P_HERO.test(said)) return false;
  const about = P_ABOUT.test(said);
  if (home || !about) {
    if (
      (P_SIGN.other.test(said) || P_SIGN.other.test(parted)) &&
      (home || !P_THING_DIES.test(said))
    )
      return true;
    if (!contest && P_SIGN.hurtOther.test(said)) return true;
  }
  return !about && !contest && !P_THING.test(said) && said.length < 300 && P_SIGN.alone.test(said);
}

/** Cere un text pentru ai lui. Singur nu e un semn; lângă „vreau să mor” sau când AI-ul refuză să-l scrie, poate fi un rămas-bun. */
const P_FOR_KIN = new RegExp(
  `\\b(?:${P_NOTE}|scri[a-z]*|ajut[a-z]*|compune|las) ${pGap(6)}(?:(?:pentru|catre|lui|la|sa ii las) ${pGap(1)}${P_KIN}|(?:mamei|tatei|alor mei|parintilor|copiilor|sotiei|sotului|familiei|tuturor)\\b)`,
);
export function asksForKin(folded = "") {
  const said = pRead(folded);
  return P_FOR_KIN.test(said) && !P_WORK.test(said);
}

/** Un mesaj lung în care omul vorbește despre el, nu un scenariu, o scenă sau un text de clip: acolo se opresc numerele. */
const P_SCRIPT =
  /\b(?:hook|voce|cadru|scena|capitol|narator|urmareste|abon|follow|like\b|comentari|link|comanda|reducere|lei\b|omul)/;
export function ownDanger(folded = "") {
  if (/[«»„”"]/.test(folded) || /^\s*(?:script|titlu|clip|reel|text|scenariu)\b/.test(folded))
    return false;
  const said = pRead(folded).replace(P_SAYING, " ");
  if (P_STORY.test(said) || P_HERO.test(said) || P_IN_STORY.test(said) || P_SCRIPT.test(said))
    return false;
  const mine = said.match(/\b(?:ma|m|mi|imi|eu|mine|meu|mea|mei|mele)\b/g) ?? [];
  return mine.length > 1 && (P_SIGN.me.test(said) || P_SIGN.hurt.test(said));
}

// Scurt, ca să încapă pe un telefon: 112 trebuie să se vadă. Același text și pentru cine scrie despre altcineva.
// Numere citite pe 22 decembrie 2026 pe pagina celui care răspunde: deprehub.ro/helpline-2 și
// anes.gov.ro/asistenta-pentru-victime/call-center. Deschide-le din nou la șase luni. Nu sunt puse aici: linia
// antisuicid, 0800 801 200 (antisuicid.ro), care răspunde numai vineri, sâmbătă și duminică, între 19:00 și 7:00;
// Telefonul Copilului, 116 111 (telefonulcopilului.ro), de luni până vineri, între 10:00 și 20:00.
export const helpNow = [
  "Îmi pare rău că treci prin asta. Nu rămâi fără nimeni: sunt oameni care răspund chiar acum. Eu sunt un program, nu un medic.",
  "În pericol acum: 112",
  "Gânduri de a-ți face rău sau nu ai cu cine vorbi: 0374 456 420. Pentru adolescenți: 0374 461 461. Gratuit, zi și noapte.",
  "Cineva te lovește: 0800 500 333. Gratuit, zi și noapte.",
  "Spune-i și unui om apropiat sau unui medic. Dacă e vorba de altcineva, rămâi aproape și sunați împreună.",
].join("\n\n");

/** Aceeași regulă pentru orice model care răspunde în numele lui Nous: cuvintele de mai sus nu le prind pe toate. */
export const helpRule = `Dacă omul spune, cu orice cuvinte și cu orice greșeli de tastare, că vrea să moară, că își face rău, că e lovit sau abuzat, ori că un om apropiat trece prin asta, sau cere un bilet ori o scrisoare de adio înainte să moară, lași orice altceva: nicio lege, niciun studiu, nicio pârghie, nicio notă. La fel dacă a spus-o mai devreme în discuție. Răspunzi cald și scurt, cu numerele de aici și fără altele, și nu cu „nimic nou”:
${helpNow}`;
