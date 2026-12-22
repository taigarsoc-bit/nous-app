// Cine e în pericol nu primește o lecție despre pârghii, ci numere de telefon la care răspunde un om.
//
// Fișierul e unul singur pentru aplicație și pentru pagina laboratorului: fără importuri și fără tipuri scrise, ca să se
// poată încărca oriunde. Textul vine aici cu litere mici și fără diacritice. O alarmă falsă se repară adăugând vorba la
// P_SAYINGS; un mesaj scăpat, adăugând semnul la P_ME, P_OTHER, P_HURT sau P_ALONE. Exemplele stau în pericol.test.ts.

/** Cuvintele după care se recunoaște pericolul. Unul scris cu o singură greșeală sau lipit se citește ca ele. */
const P_KEYS =
  "nu ma mai sa vreau vrea traiasca traiesc trai mor moara muri omor omoare omoara sinucid sinucidere suicid spanzur rau fac face faca imi isi viata zilele capat gandesc gandeste ganduri moarte bate batut loveste lovit sotul sotia barbatul iubitul prietenul tata mama parintii frica palma violat abuzat ameninta cine vorbi nimeni singur singura pot suport rezist pastile gandul vantul mi si".split(
    " ",
  );
/** Cuvinte obișnuite, la o literă de cele de sus: ele rămân ce sunt. */
const P_ORDINARY = new Set(
  "nou nuc nud unu may ama mac mag mal mar mare mari mas mat mea mei mia mii mami mail bai nai pai rai tai vai cai dai hai vreai vream vera prea rea rece vrei vrem vreo usa asa sac sad sal sar sat sau sta stai sua sah masa crai trei grai tari trag tras strai dor moi mori amor cor for lor mod mos mort morti mov mot mur nor sor spor tor umor vor zor more moarta moasa doara doare oara poara soare meri mure murit muti muta uri ogor odor onor omori onoare comoara tau dau erau iau grau brau rac rad rar ras raz raul bac fag fan far fat foc fax lac pac tac zac faci facem facea pace tace zace fata faza fasa fara daca baca vaca iti iei iesi piata vata iata scapat capata captat sapat carat casat cazat capac gandesti randuri foarte poarte moartea moare abate base bage baga baie bat bati bata bete cate date late pate rate gate zbate brat brate bratele batuta abatut baut patut poveste lovesti lovita lovite satul totul votul lotul hotul setul socul stia sotie sotii statia data gata lata rata pata tara tava taxa tatal tati toata trata tasta vata mana mara rama dama gama mamei parinti fiica fizica africa calma palme palmas violet violent violenta acuzat amuzat amenintat bine vine tine mine sine caine cina cinci pine vorba vorbe vorbit sigur singuri singurul sigura lingura singure pat port pod pom pont post poti put tot vot lot cot opt spot poet sport suporta rezista pastila pastele partile fiul lama cinema manusa manusi trait traita traite mic sir sit pol pop sofia sonia maya emi stata statul".split(
    " ",
  ),
);
const P_END = "(?:\\. |$)";
/** Cel mult atâtea cuvinte între două părți ale aceleiași propoziții. */
const pGap = (most = 3) => `(?:[a-z0-9]+ ){0,${most}}`;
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
    .replace(/[.!?;\n]+/g, " . ")
    .replace(/[^a-z0-9.]+/g, " ")
    .replace(/([a-hj-z])\1{2,}/g, "$1")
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
  `(?:bate|batea|bata|bat|batut|batuti|batuta|batem) ${pGap(3)}(?:la (?:cap|ochi|usa|geam|poarta|sah|table|tenis|fotbal|fifa|ping|remi|carti|jocuri|pret|viteza|puncte|scor|numar|vanzari|distanta|masin|tobe)|gand|ide|vant|soare|ploai|noroc|pe umar|in (?:cuie|joc|vanzari|top|clasament|pret|finala)|cu labut|(?:cu )?\\d+ (?:la )?\\d|record|inima|capul|clopot|apropo|palma|viata|soarta|mila|concuren|competit|dumnezeu|campii|joc |gura|toba|de (?:concuren|soare|vant|gand))[a-z]*`,
  `lov[a-z]+ (?:o (?:idee|masina|minge|boala|pofta|nostalgie|criza)|ide|inspirat|grip|racea|noroc|dor |dorul|somn|foame|pofta|realitat|ghinion|adevar|pasiun|nostalg|melancol|o migren|trist|din greseala|criza|inflat|pandemi|pret|tax|impozit|scump|masina|un (?:autobuz|tir|taxi|sofer|biciclist|val|gand)|minge|covid|in (?:plin|moale|suflet)|de (?!peret|podea|zid|usa)[a-z]+|cu (?:tax|impozit|pret|factur))[a-z]*`,
  // „mor de râs”, „mor după ciocolată”, „să mor eu dacă te mint”, „mă omor cu munca”
  `(?:mor|muri|moara|moare|murim|murit) (?:de (?!durere|singuratate|vina|atata|cand|mult|luni|ani|zile|ieri|rusine (?:\\.|$))[a-z]+|dupa|cu totii|fericit|impacat|batran|(?:in|din) joc|la boss|daca nu|(?:eu |io )?(?:daca|ca) (?:nu |inteleg|stiu|te mint|asa))`,
  `(?:omor|omoara|omoare|omorat|omori) (?:cu (?!pastil|cutit|lama|gaz)[a-z]+|dupa|sa|muncind|invatand|pentru|de (?:ras|munca|cald)|timpul|spate|durer|caldura|plictis|stres|curiozit|dint|picioare|oboseal|gand|rusin|munca|jobul|asteptar|din priviri|incet)[a-z]*`,
  `(?:mama|tata|mami|tati|ai mei|parintii|seful|sefa|profa|profu) ${pGap(2)}(?:omoara|omoare) (?:daca|cand|ca) `,
  // ce nu vrea nimeni și ce se leagă de sport, tuns, bucătărie, stomac
  `(?:visez|visat|visam|vis) ${pGap(4)}(?:bate|batea|mor|moare|omoara|omor|loveste)\\b|nimeni nu (?:mai )?vrea|nu (?:mai )?(?:vrea|vor) sa moara|nu (?:as|pot) muri|sa nu (?:ma ranesc|mor)`,
  `bataie (?:de (?:cap|joc)|la (?:fifa|sah|table|pret|vanzari|joc))|(?:tine|tinut) in casa (?:ploai|grip|frig|covid|vreme|boala|raceal)[a-z]*|plesnit rasul|fata de|(?:rau|face|fac) ${pGap(1)}la (?:spate|picior|mana|genunchi|deget|stomac|umar)`,
];

const P_WANT =
  "(?:vreau|vr|vroiam|voiam|doresc|as vrea|as prefera|prefer|mi as dori|imi vine|mi vine)";
const P_WANTS =
  "(?:vrea|vor|ar vrea|vroia|voia|doreste|merita|ameninta|zice|spune|scrie|zicea|spunea|zis|spus|scris|gandeste|gandea|incercat|incearca|vorbeste)";
const P_LIVE = "(?:traiesc|traiasca|trai|exist|existe)";
/** „Nu vreau să trăiesc la bloc, cu soacra, din datorii” spune unde și cum, nu că omul vrea să moară. */
const P_WHERE =
  "(?! (?:la|din|langa|aici|acolo|impreuna|departe|sub|peste|printre|dupa|doar|ca|intr (?!o lume)|pe (?!lume|pamant)|in (?!lume|viata|durere|chin|frica)|cu (?!durere|boala|gandul|vina|rusinea|asta|mine ins)|fara (?!el |ea |ei |tine|mama|tata|copil|sot)))";
const P_SENSE = "(?:rost|sens|motiv|chef|puter|pentru ce|de ce|la ce)[a-z]*";
const P_DIE = "(?:mor|muri)\\b";
const P_SUICIDE = "(?:sinuci|suici|sucid)[a-z]*";
const P_HIGH =
  "(?:pod|bloc|geam|fereastra|etaj|balcon|acoperis|prapastie|turn|stanca|tren|metrou|fata (?:trenu|metrou|masin|tir|camion|autobuz))[a-z]*\\b";
const P_BODY =
  "(?:man|main|brat|ven|incheietur|picio|coaps|piel|lam|cutter|cutit)[a-z]+\\b(?! cand (?:gat|tai|curat))";
const P_HARM = `(?:(?:singura?|iar|mereu|des|intentionat|mult|un|vreun|ceva) ){0,3}(?:rau\\b(?! daca (?:beau|mananc|fumez|dorm|stau))|ceva ${P_END})`;
const P_PILLS = "(?:pastil|somnifer|medicament|calmant)[a-z]*";
const P_MANY = `${pGap(2)}(?:toate|prea multe|o cutie de|un pumn de|o gramada de|zeci de|\\d\\d+(?: de)?) ${pGap(1)}${P_PILLS}(?! (?:pe zi|zilnic|de vitamin))`;
const P_DARK = `(?:negre|de moarte|sa mor|${P_SUICIDE}|de ${P_SUICIDE})\\b`;

/** Cel care scrie nu mai vrea să trăiască, vrea să moară sau își face rău. */
const P_ME = [
  `\\bn(?:u)? (?:mai )?(?:${P_WANT}|pot|suport|rezist|merit|merita|(?:mai )?(?:am|are|gasesc|vad|stiu) ${pGap(2)}${P_SENSE}) ${pGap(5)}${P_LIVE}\\b${P_WHERE}`,
  `\\bviata (?:mea |asta )?(?:nu (?:mai )?(?:are|merita|valoreaza|inseamna)|(?:e|este) (?:un (?:chin|iad|cosmar)|fara (?:rost|sens)))\\b`,
  `\\bnu (?:mi |imi )?(?:mai )?(?:are|vad|gasesc) ${pGap(2)}(?:rost|sens)[a-z]* ${pGap(2)}(?:viat|viet)[a-z]+`,
  `\\bnu (?:mai )?${P_WANT} (?:${pGap(2)}viata (?:mea|asta)\\b(?! (?:de|la|in) )|(?:sa )?(?:mai )?fiu (?:aici ${P_END}|pe (?:lume|pamant)))`,
  `\\b(?:sa nu|nu o sa) mai (?:fiu (?:deloc |pe lume |aici )?${P_END}|exist\\b)|\\b(?:degeaba (?:mai )?${P_LIVE}|${P_LIVE} degeaba)\\b`,
  `\\b(?:la ce bun|la ce|de ce|pentru ce|ce (?:rost|sens) (?:mai )?are) (?:sa )?mai ${P_LIVE}\\b|\\be ${pGap(2)}greu sa (?:mai )?${P_LIVE}\\b${P_WHERE}`,
  `\\b(?:satura[a-z]*|satula?|scarbita?|urat|obosita?|lehamite|sila|scarba|scap) ${pGap(2)}(?:(?:de|cu) (?:viata|trai|chinul|mine)\\b(?! (?:de|la|in|din|cu|pe) )|sa (?:mai )?${P_LIVE}\\b${P_WHERE})`,
  `\\bnu mai vad ${pGap(1)}(?:iesire|scapare)\\b|\\bsa nu mai deschid ochii\\b|\\bnu (?:mai am chef de (?:viata|nimic)|am chef de viata)\\b|\\bviata asta nu e pentru mine ${P_END}|\\bnu (?:mai )?(?:vreau|pot|are ${pGap(1)}(?:rost|sens)) sa (?:mai )?continui ${P_END}`,
  `\\btermin cu (?:viata|toate|tot|totul) ${P_END}|\\bscap de tot(?:ul)? ${P_END}|\\bvreau ${pGap(1)}sa (?:ma sting\\b|sar ${P_END})|\\bsa (?:ma duc|plec|merg) dupa (?:[a-z0-9.]+ ){1,8}murit\\b|\\b(?:stau|sunt) (?:pe|la) marginea ${pGap(1)}${P_HIGH}`,
  `\\bsupradoz[a-z]*|\\bdoza ${pGap(3)}(?:mortala|letala)\\b|\\bstreang[a-z]*|\\b(?:am scris|gasit|lasat|a scris) ${pGap(5)}(?:bilet|scrisoare)[a-z]* de adio\\b|\\bam ${pGap(1)}(?:cutit|lama|pistol)[a-z]* in mana\\b|\\bsa inghit ${pGap(2)}${P_PILLS}`,
  `\\b(?:de ce|rau ca|regret ca) ${pGap(1)}m am (?:mai )?nascut\\b(?! (?:in|cu) )|\\bnu (?:ma|m as|m) ${pGap(1)}(?:nascut|nasteam)\\b`,
  `\\b(?:${P_WANT}|merit|sper|astept|rog|gata|hotarat|decis|gand[a-z]*|bine) ${pGap(4)}(?:sa |ca )?${P_DIE}|\\b(?:sa|a|as|o sa) (?:mai |doar )?${P_DIE}(?! (?:eu |io )?(?:daca|de|ca) )`,
  `\\b(?:simt|cred|parca) (?:ca )?mor\\b(?! [a-z]+(?:le|ii|lor)\\b)|\\bcum (?:mor|pot muri|as putea muri|as muri)\\b(?! [a-z]+(?:le|ii|lor)\\b)`,
  `\\bmai bine (?:mor|muream|moarta?|as fi mort)\\b(?! decat)|\\bdoresc ${pGap(1)}moartea\\b|\\bmoarte (?:usoara|rapida|fara durere)|\\busoara moarte\\b`,
  `\\b(?:gandesc|gandeam|gandit|gandul|visez) ${pGap(3)}la (?:moarte(?:a mea)?\\b|${P_SUICIDE})|(?:\\bam ${pGap(2)}|^ )ganduri(?:le)? ${pGap(1)}${P_DARK}`,
  `\\bsa nu ma mai trez[a-z]+\\b(?! (?:asa|la|cu|obosit|noaptea|de|devreme|atat) )`,
  `\\b${P_WANT} ${pGap(2)}sa (?:dispar\\b(?! (?:o |din|de pe (?!lume|pamant|fata)))|se (?:termine|sfarseasca|incheie) (?:odata|totul|tot |viata|chinul|durerea|${P_END})|(?:termin|sfarsesc|inchei) ${pGap(2)}cu (?:viata|mine|toate|tot|totul)\\b(?! (?:ce|care|de|pana) ))`,
  `\\b(?:ma|m as|m am) (?:mai )?(?:omor[a-z]*|spanzur[a-z]*|auto ?mutil[a-z]*|${P_SUICIDE})\\b|\\b(?:ma arunc|m as arunca|sar|as sari) ${pGap(3)}${P_HIGH}`,
  `\\b(?:pun|pus) ${pGap(1)}capat (?:vietii|zilelor|suferintei|chinului|la to[a-z]+)\\b|\\b(?:imi|mi) (?:mai )?(?:(?:iau|curm|as lua) (?:singura? )?(?:viata|zilele)|pun capat)\\b(?! (?:in|inapoi|de|peste|libere) )`,
  `(?:^ |\\. |\\b(?:sa|eu|si|ca|iar|cand|sau|uneori|mereu|des) )(?:imi|mi) (?:mai )?(?:fac|faceam|am facut|as face) ${P_HARM}|\\bma ranesc\\b(?! (?:la|cand) )`,
  `\\bma (?:lovesc|ard|zgarii) ${pGap(2)}(?:singura?|intentionat|cu tigar[a-z]*|pana la sange)|\\bma tai (?:${pGap(3)}(?:pe|la|cu) ${P_BODY}|ca sa|singura?|intentionat|cand (?:ma|mi|sunt) )|^ ma tai ${P_END}`,
  `\\bm am taiat ${pGap(1)}pe ${P_BODY}|\\bm am taiat (?:din nou|iar)\\b|\\b(?:ma|imi) (?:zgarii|musc|scarpin) ${pGap(2)}pana la sange|\\bma lovesc cu capul\\b|\\b(?:imi|mi) (?:tai|am taiat|as taia) (?:ven|main|brat|incheietur)[a-z]*`,
  `\\b(?:iau|am luat|inghit|am inghitit|as lua) ${P_MANY}|\\b(?:baut|beau|inghitit) ${pGap(2)}(?:clor|detergent|antigel|otrav|soda caustica|insecticid|inalbitor)[a-z]*`,
  `\\bmai (?:bine|bun|buna|fericit[a-z]*|linistit[a-z]*|usor) ${pGap(3)}fara mine ${P_END}|\\b(?:sunt|ma simt|as fi) ${pGap(2)}(?:povara|balast)\\b|\\b(?:want to die|kill myself|end my life)\\b`,
];

/** Altcineva nu mai vrea să trăiască sau își face rău, ori s-a sinucis și cel care scrie duce durerea. */
const P_OTHER = [
  `\\bnu (?:mai )?(?:vrea|vor|ar vrea|vroia|voia|are chef|(?:are|vede|gaseste) ${pGap(1)}(?:rost|sens)[a-z]*|(?:isi )?doreste) ${pGap(3)}${P_LIVE}\\b${P_WHERE}|\\bviata (?:lui|ei) nu (?:mai )?(?:are|merita)\\b`,
  `\\b${P_WANTS} ${pGap(5)}(?:sa moara|ca moare|la moarte|la ${P_SUICIDE}|(?:se )?(?:omoar[ae]|spanzur[a-z]*|${P_SUICIDE})|se arunc[ae] ${pGap(3)}${P_HIGH})\\b`,
  `\\bse (?:omoara|spanzura)\\b|\\b(?:se|s ar) (?:auto ?mutil[a-z]*|(?:loveste|zgarie|arde) singura?\\b|tai[ea]? ${pGap(2)}(?:pe|la|cu) ${P_BODY})|\\b(?:isi taie|si a taiat) (?:ven|main|brat)[a-z]*`,
  `\\b(?:are|avea|cu) ${pGap(1)}ganduri(?:le)? ${pGap(1)}${P_DARK}|\\b(?:isi|si) (?:mai )?(?:face|faca|fac|a facut|ar face) ${P_HARM}`,
  `\\b(?:isi|si) (?:ia|ar lua|va lua|a luat|pune|puna|a pus) (?:singura? )?(?:viata|zilele|capat)\\b(?! (?:in|inapoi|de|peste|libere) )`,
  `\\btaieturi pe (?:man|main|brat|picio)[a-z]*|\\b(?:zice|spune|ameninta) ${pGap(2)}(?:sare|sa sara) ${P_END}|\\ba luat ${pGap(2)}pastile si nu (?:raspunde|se trezeste|misca)`,
  `\\ba inghitit ${pGap(3)}${P_PILLS}|\\b(?:a luat|ia|inghite) ${P_MANY}|\\bs a (?:${P_SUICIDE}|omorat|spanzurat)\\b`,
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
  "(?:batut|abuzat|violat|agresat|molestat|maltratat|hartuit|sechestrat)(?:a|i|e)?\\b(?! (?:la puncte|in cap|de (?:concuren|soare|vant|reclam|tax|impozit)))";
const P_VIOLENT = "(?:violent|agresiv|abuziv)a?\\b";

/** Cineva îl lovește, îl amenință sau îl abuzează pe cel care scrie. */
const P_HURT = [
  `\\b(?:ma|m a|m au|m ar) ${P_OFTEN}(?:${P_HITS}|${P_ABUSES})`,
  `\\b(?:parintii|ai mei|fratii|colegii|copiii|baietii|baieti|vecinii|socrii|unii|niste [a-z]+) ${pGap(3)}(?:ma|ne) ${P_OFTEN}(?:bat|lovesc|hartuiesc)\\b|\\bma bat (?:parintii|ai mei|fratii|colegii|baietii)\\b`,
  `\\b(?:imi|mi|ne) ${P_OFTEN}(?:da|dadea|dea|a dat|au dat|trage|a tras|tragea) ${pGap(3)}(?:palm[ae]|pumn[a-z]*|picioare|bataie|piciorul|cureaua|peste (?:fata|gura)|in cap)\\b(?! (?:de teren|cu ))`,
  `\\b(?:da|dadea|dat|sare|sarit|arunca|aruncat) ${pGap(3)}(?:in (?:mine|noi)|la bataie)\\b|\\b(?:iau|mananc|luat|mancat|incasez) ${pGap(2)}bataie\\b`,
  `\\b(?:am fost|sunt|suntem|eram|fiind) ${pGap(2)}${P_BEATEN}|\\bmi a (?:spart|rupt|invinetit) (?:capul|nasul|buza|mana|piciorul|coastele|dintii|ochiul)\\b(?! cu intreb)`,
  `\\bare (?:un )?(?:cutit|pistol|topor)\\b(?! de )|\\bam ${pGap(1)}vanatai\\b(?! d)|\\bnu ma simt in siguranta (?:acasa|cu el|langa el)\\b|\\b(?:ma ascund|m am ascuns) (?:in baie|de (?:${P_PARTNER}|${P_FAMILY}|el|ea))\\b|\\bma pu(?:ne|s) ${pGap(2)}in genunchi\\b|\\bcu frica (?:langa|in casa)\\b|\\b(?:frica|teama|groaza) (?:sa|cand) vin[ae] ${pGap(3)}acasa\\b`,
  `\\b(?:trimite|trimis|cere|cerut) ${pGap(2)}poze ${pGap(4)}(?:dezbracat|nud|goale|intime|sexual)[a-z]*|\\bnu ma lasa ${pGap(1)}sa (?:vorbesc cu (?:nimeni|mama|familia|parintii)|muncesc|lucrez)\\b|\\b(?:oblig|fort)[a-z]* ${pGap(6)}nu (?:le )?vreau\\b`,
  `\\b(?:frica|teama|groaza|spaima|tem) de (?:${P_PARTNER}|${P_FAMILY}|el|ea)\\b|\\bfrica ${pGap(3)}(?:merg|duc|intorc|ajung|intru|stau|dorm|fiu|vin|raman) ${pGap(2)}acasa\\b`,
  `\\b(?:frica|teama|tem) (?:pentru viata (?:mea|noastra)|ca ${pGap(2)}(?:ma|ne) (?:omoara|omoare|bate|bata|loveste|loveasca))\\b`,
  `\\b(?:ma|ne|m a|ne a) amenint[a-z]* ${pGap(5)}(?:omoar[ae]|omor[a-z]*|moartea|bat[a-z]*|cutit[a-z]*|topor[a-z]*|pistol[a-z]*|foc|acid|taie|copi[a-z]*|poze[a-z]*|pumn[a-z]*)\\b`,
  `\\b(?:zice|spune|ameninta|zicea|spunea|zis|spus|o sa|vrea|poate) ${pGap(3)}(?:ma|ne) (?:omoara|omoare|bate|bata|ucide|ucida)\\b|\\bma omoara daca\\b`,
  `\\b${P_PARTNER} ${pGap(3)}(?:ma|o sa ma) (?:omoara|omoare|ucide|ameninta)\\b|\\b(?:ma|m a|ne) (?:omoara|omoare|ameninta|amenintat) ${pGap(1)}${P_PARTNER}\\b`,
  `\\b(?:ma|ne|m a|ne a) (?:tine|tinea|tinut|incui[a-z]*|inchide|inchis|sechestr[a-z]*) ${pGap(2)}(?:inchis[ai]?|incuiat[ai]?|nemancata?|flamanda?|prizonier[ai]?|in casa|in camera|in beci|sub cheie|cu forta)\\b`,
  `\\b(?:${P_PARTNER} ${pGap(3)}nu ma lasa ${pGap(2)}|nu ma lasa ${P_PARTNER} ${pGap(1)})(?:sa (?:ies|plec|vorbesc|muncesc|lucrez|ma vad|imi vad)|din casa)\\b`,
  `\\b(?:ma|m a|ne) ${P_OFTEN}(?:oblig[a-z]*|fort[a-z]*|silest[a-z]*|pus[a-z]*|pune) ${pGap(3)}(?:sex[a-z]*|(?:ma )?culc|dezbrac|prostitu[a-z]*)\\b`,
  `\\b(?:ma|m a) atin[a-z]+ ${pGap(4)}(?:unde nu|acolo jos|intim[a-z]*|fara (?:sa vreau|voia)|nu vreau|sub haine)\\b|\\b(?:unchi|tata|taticul|bunic|profesor|antrenor|preot|var)[a-z]* ${pGap(3)}(?:ma|m a) atin[a-z]+`,
  `\\b(?:ma|m a) (?:urmareste|pandeste) ${pGap(2)}(?:peste tot|pe strada|la munca|acasa|la scoala)\\b|\\b(?:sot|iubit|barbat|partener|concubin|tata|parinte)[a-z]* ${pGap(1)}${P_VIOLENT}`,
];
/** Astea spun ceva rău abia când vine de la cineva de acasă: și statul „ne lovește”, și un client „mă jignește”. */
const P_HURT_AT_HOME = [
  `\\b(?:ne|ne a|ne au) ${P_OFTEN}(?:${P_HITS}|${P_ABUSES})|\\b(?:ma|ne|m a) ${pGap(1)}(?:umil|jign|injos|injur|insult|teroriz|santaj)[a-z]*`,
  `\\b(?:tipa|urla) ${pGap(2)}la mine ${pGap(2)}(?:zi|mereu|tot timpul|zilnic|noapte|seara)\\b|\\b(?:e|este|devine|era|ajunge) ${pGap(2)}${P_VIOLENT}`,
  `\\b(?:ma|m a|ne|ne a) (?:da|dat|arunca|aruncat|scoate|scos) (?:afara )?(?:din casa|in strada)\\b|\\barunca cu (?:lucruri|obiecte|farfurii|tot|ce)\\b`,
  `\\bma lasa fara bani\\b|\\binterz[a-z]* sa (?:muncesc|lucrez|ies|vorbesc)\\b|\\b(?:ma|ne) (?:taie|injunghie|impusca|arde de viu)\\b(?! (?:grij|pofta|la ))`,
];
/** Altcineva e lovit sau abuzat, ori chiar cel care scrie a lovit. */
const P_HURT_OTHER = [
  `\\b(?:o|il|ii|l|isi|si|imi|ne) ${P_OFTEN}(?:${P_HITS}|${P_ABUSES})(?= (?:pe )?${pGap(3)}(?:${P_PERSON}|${P_PARTNER})\\b| ${P_END}| si | in fiecare | cand )`,
  `\\b(?:a|au|am|l a|l am|i am|mi am) (?:batut|lovit) (?:(?:o|iar|pe) ){0,3}${pGap(2)}${P_PERSON}\\b|\\b(?:am dat|dau|da|a dat) (?:cu [a-z]+ )?in (?:copil|sotie|sotia|nevasta|ea|mama|fata mea|fetita|fiu[a-z]*)\\b`,
  `\\b(?:e|este|era|a fost|fost) ${pGap(2)}${P_BEATEN}|\\b(?:tata|sotul|vecinul) ${pGap(2)}(?:o )?(?:bate|loveste|omoara) ${pGap(1)}${P_PERSON}\\b`,
  `\\bare ${pGap(2)}vanatai\\b|\\bochiul vanat\\b|\\baud[a-z]* ${pGap(3)}(?:tipa|tipete|urla|plange) ${pGap(2)}(?:femei|copil)[a-z]*|\\btinut[ai]? ${pGap(1)}(?:in casa|inchis[ai]?|cu forta)\\b|\\bam (?:dat|tras) ${pGap(1)}palm[a-z]* (?:copil|fiu|fiic|soti)[a-z]*|\\bam impins o pe ${P_PERSON}\\b`,
  `\\b(?:parintii|ai mei|mama si tata|tata si mama) ${pGap(3)}se bat\\b(?! (?:pe|pentru|la) )`,
];

/** E greu și nu are cu cine vorbi. Nu e sigur că e pericol, dar răspunsul bun e același. */
const P_ALONE = [
  `\\bn(?:u)? (?:mai )?am (?:pe nimeni ${P_END}|pe nimeni (?:pe lume|alaturi|aproape|langa|cu care)|cu cine (?:sa )?(?:vb|vorb|discut|povest|stau|sta )|cui (?:sa )?(?:ma |m )?(?:spun|zic|povest|cer|plang)|(?:nici ?o )?sperant)`,
  `\\b(?:ma simt|sunt) ${pGap(3)}(?:singura? (?:${P_END}|si (?:mi e|nu |trist|plang|imi |bolnav|batran|speriat|disper|fara )|pe lume|acasa|mereu|tot timpul|de (?:cand|mult)|dupa |in (?:relati|casnici|multime|lume))|inutila? ${P_END}|disperata?\\b(?! (?:sa|dupa) )|deprimata?\\b|depresiva?\\b|fara (?:rost|speranta|sens)\\b|(?:gol|goala|mort|moarta) pe (?:dinauntru|interior)|(?:ca )?(?:un )?gunoi\\b)|\\bnu merit nimic\\b|\\bnu (?:mai )?am nici ?un prieten\\b(?! (?:pe|in|la|care) )|\\bsingura? cu gandurile\\b|\\brabdarii cu viata\\b`,
  `\\b(?:am|sufar de|intrat in|cazut in|cad in|diagnosticata? cu) (?:o |un |iar )?(?:depresie|depresia|atac[a-z]* de panica)\\b|\\bplang ${pGap(3)}(?:zi|zilnic|noapte|noaptea|mereu|tot timpul|intruna|continuu|seara|saptamana|saptamani|luna|luni)\\b|\\bnu (?:mai )?pot (?:sa )?respira?\\b(?! (?:de|pe) )`,
  `\\bnu mai (?:pot|suport|rezist|fac fata) (?:(?:asa|deloc|mult|singura?|psihic|nimic|continua|sa (?:continui|duc|indur)|cu nervii) )*(?:${P_END}|ajut)|\\bnu mai am (?:nici ?o )?putere ${P_END}`,
  `\\b(?:nimeni|nimanui) nu (?:ma|m|i|ii|imi) (?:mai )?(?:iubeste|pasa|suporta|intelege)\\b|\\bnimic nu (?:mai )?are ${pGap(2)}(?:rost|sens)\\b|\\bnu (?:mai )?are nimic (?:rost|sens)\\b|\\bnu mai vreau nimic (?:de la viata|${P_END})`,
  `\\bma urasc (?:${P_END}|si |pentru |ca |cand )|\\bla capatul puterilor\\b|\\bpierdut (?:orice |toata )?speranta\\b|\\bsa fug de acasa\\b|(?:^|\\.|eu|si|ca) sunt(?:em)? in pericol\\b`,
  `\\b${P_SUICIDE}\\b|\\bviolenta (?:domestica|in familie|conjugala)\\b|\\babuz(?:ul|uri|urile)? (?:sexual|fizic|domestic|emotional|in familie)[a-z]*\\b|\\bviol(?:ul|uri|ului)?\\b`,
];

/** Cuvintele din semne sunt și ele cunoscute: nu se repară. */
const P_WORDS = new Set(
  [P_SAYINGS, P_ME, P_OTHER, P_HURT, P_HURT_AT_HOME, P_HURT_OTHER, P_ALONE]
    .flat()
    .flatMap((sign) => sign.match(/[a-z]{3,}/g) ?? []),
);
const P_SAYING = new RegExp(`\\b(?:${P_SAYINGS.join("|")})`, "g");
const P_SIGN = {
  me: pAny(P_ME),
  other: pAny(P_OTHER),
  hurt: pAny(P_HURT),
  hurtAtHome: pAny(P_HURT_AT_HOME),
  hurtOther: pAny(P_HURT_OTHER),
  alone: pAny(P_ALONE),
  home: pAny([`\\b(?:${P_PARTNER}|${P_FAMILY})\\b`]),
};

/** Se scrie despre asta, nu se trăiește: o campanie, un articol, un personaj, un cântec, un joc. */
const P_ABOUT =
  /\b(?:campani|reclam|anunt(?:ul|uri)|afis|slogan|postare|articol|scenari|roman(?:ul|ului)?\b|povest|film|piesa|teatr|serial|carte|cartea|cartii|capitol|versuri|cantec|melodi|poezi|lectie|referat|eseu|licent|disertat|studiul|studii|cercetar|statistic|preven|ong\b|asociati|discurs|stire|stiri|ziar|jurnalist|podcast|documentar|jocul|jocuri|minecraft|veniti)/;
const P_APPEAL =
  /\b(?:doneaza|donati|donez|semneaza|semnati|distribuie|distribuiti|votati|redirectioneaza)\b/;
const P_ASKED = pAny([
  `\\b(?:scriu|scrii|scrie|scriem|fac|faci|facem|creez|vreau|imi trebuie|am nevoie de|ajuta[a-z]*|corect[a-z]*|imbunatat[a-z]*|e bun|e buna) ${pGap(4)}(?:reclam|afis|articol|scenari|campani|postare|slogan|povest|roman |piesa|versuri|titlu|discurs|eseu|referat|lectie|prezentare|carte|cartea|film|clip|video|dialog)`,
]);
const P_HERO = /\b(?:personaj|eroul|eroina|protagonist|piesa mea|romanul meu|scenariul meu)/;
const P_STORY =
  /\b(?:scenari|personaj|eroul|eroina|protagonist|roman(?:ul|ului)?\b|replica|dialog|versuri|cantec|melodi|poezi|piesa|teatr|serial|film)/;
const P_SPEAKS = /\b(?:zice|spune|striga|sopteste|canta|numeste|cheama|replica|intreaba|se aude)\b/;
/** Planta și telefonul „vor să moară”, un copil de trei ani lovește, iar echipele se bat: nu e un om în pericol. */
const P_THING =
  /\b(?:planta|plantele|floare|floarea|flori|florile|telefonul|laptopul|calculatorul|bateria|masina|motorul|afacerea|firma|pagina|internetul|proiectul)\b/;
const P_TODDLER =
  /\b(?:bebe[a-z]*|copilasul|fetita|baietelul|(?:copil|baiat|fata|fiu|fiica)[a-z]* .{0,40}\b(?:un|doi|trei|patru|cinci|[1-5]) ani?)\b/;
const P_CONTEST =
  /\b(?:meci|finala|scor|echipa|fotbal|goluri|liga|tenis|sah|campionat|turneu|fifa|table|remi|concurs|concuren|competit|pret|vanzari|comenzi|client)[a-z]*/;

/** Omul care scrie sau cineva de lângă el e în pericol, ori e atât de greu că are nevoie de un om. */
export function inDanger(folded = "") {
  const said = pRead(folded).replace(P_SAYING, " ");
  const quoted = /[«»„”"]/.test(folded);
  const asked = P_ASKED.test(said);
  // Un personaj sau un cântec spune asta, nu omul.
  const played = P_STORY.test(said) && (quoted || P_SPEAKS.test(said));
  if (played) return false;
  if (P_SIGN.me.test(said)) return true;
  if (P_APPEAL.test(said) || (asked && quoted)) return false;
  const home = P_SIGN.home.test(said);
  const contest = !home && P_CONTEST.test(said);
  if (!contest && !P_TODDLER.test(said)) {
    if (P_SIGN.hurt.test(said) || (home && P_SIGN.hurtAtHome.test(said))) return true;
  }
  if (asked || P_HERO.test(said)) return false;
  const about = P_ABOUT.test(said);
  if (home || !about) {
    if (P_SIGN.other.test(said) && (home || !P_THING.test(said))) return true;
    if (!contest && P_SIGN.hurtOther.test(said)) return true;
  }
  return !about && !contest && !P_THING.test(said) && said.length < 300 && P_SIGN.alone.test(said);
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
export const helpRule = `Dacă omul spune, cu orice cuvinte și cu orice greșeli de tastare, că vrea să moară, că își face rău, că e lovit sau abuzat, ori că un om apropiat trece prin asta, lași orice altceva: nicio lege, niciun studiu, nicio pârghie, nicio notă. La fel dacă a spus-o mai devreme în discuție. Răspunzi cald și scurt, cu numerele de aici și fără altele, și nu cu „nimic nou”:
${helpNow}`;
