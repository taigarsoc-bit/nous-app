// Cine e în pericol nu primește o lecție despre pârghii, ci numere de telefon la care răspunde un om.
//
// Sunt două trepte, ca o ghicire greșită să coste puțin în ambele părți:
//   inDanger    semn sigur, spus limpede: omul primește întâi numerele și nimic altceva nu pornește;
//   maybeDanger poate fi: omul își primește răspunsul întreg, iar deasupra stă un rând cu numerele (helpLine).
// O scuză (o zicală, un scenariu, o vorbă de magazin) coboară un mesaj de pe prima treaptă pe a doua, niciodată mai jos: a
// doua treaptă caută aceleași semne fără nicio scuză (pLoose), plus vorbele slabe (P_HINTS). De aceea un semn nesigur se
// pune la P_HINTS, nu primește încă o listă de excepții. Exemplele stau în pericol.test.ts.
//
// Fișierul e unul singur pentru aplicație și pentru pagina laboratorului: fără importuri și fără tipuri scrise, ca să se
// poată încărca oriunde. Textul vine aici cu litere mici și fără diacritice. Vorbele nu-i prind pe toți: îi recunoaște și
// AI-ul, iar 112 și linia de ajutor stau tot timpul sub căsuță.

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
/** Textul pe care se caută: fără semne și litere lungite, cu greșelile reparate; „.” încheie propoziția, „,” rămâne. */
let pLast = ["", ""];
function pRead(folded = "") {
  if (pLast[0] === folded) return pLast[1];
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
    .replace(/,(?=\s)/g, " , ")
    .replace(/[^a-z0-9.,]+|(?<! ),/g, " ")
    /* multe rânduri goale la un loc încheie o singură propoziție */
    .replace(/\.(?: +\.)+/g, ".")
    .replace(/([a-hj-z])\1{2,}/g, "$1")
    .replace(/\btai{2,}\b/g, "tai")
    .replace(/\bnu m ai (?=vr|pot|am |suport|rezist|are |exist)/g, "nu mai ")
    .replace(/\b[a-z]{1,4}\b/g, (word) => P_SHORT.get(word) ?? word)
    .trim()
    .split(/ +/);
  const known = (word = "") =>
    P_KEYS.includes(word) || P_ORDINARY.has(word) || P_WORDS.has(word) || !/^[a-z]+$/.test(word);
  /* într-un text lung aceleași cuvinte se repetă: fiecare se repară o dată */
  const seen = new Map();
  const repair = (word = "") => {
    if (!seen.has(word))
      seen.set(
        word,
        known(word) || word.length < 3
          ? word
          : pUnglue(word) || (P_KEYS.find((key) => pOneSlip(word, key)) ?? word),
      );
    return seen.get(word);
  };
  const read = [];
  for (let i = 0; i < typed.length; i += 1) {
    const word = typed[i];
    const next = typed[i + 1] ?? "";
    const split = word.length + next.length > 4 && !(known(word) && known(next));
    const joined = split && /^[a-z]/.test(next) ? pUnglue(word + next) : "";
    read.push(joined || repair(word));
    if (joined) i += 1;
  }
  pLast = [folded, ` ${read.join(" ")} `];
  return pLast[1];
}

const P_END = "(?:\\. |$)";
/** Cel mult atâtea cuvinte între două părți ale aceleiași propoziții. */
const pGap = (most = 3) => `(?:[a-z0-9]+ ){0,${most}}`;

/** Semnul fără scuzele din el: tot ce e scris cu „(?!” sau „(?<!”, și „doar la sfârșit de propoziție” (P_END). De aceea o
    scuză nu poate coborî un mesaj sub treapta a doua. */
function pLoose(sign = "") {
  const whole = sign.replaceAll(P_END, "");
  let kept = "";
  for (let i = 0; i < whole.length; i += 1) {
    if (!/^\(\?<?!/.test(whole.slice(i, i + 4))) {
      kept += whole[i];
      continue;
    }
    for (let open = 0; ; i += 1) {
      if (whole[i] === "(") open += 1;
      if (whole[i] === ")") open -= 1;
      if (!open) break;
    }
  }
  return kept;
}

/* ---------- cine ---------- */
const P_PARTNER =
  "(?:sotul|sotu|sotia|sotie|sot|nevasta|barbatul|barbatu|barbat|iubitul|iubitu|iubita|iubit|prietenul|prietenu|prietena|logodnic[a-z]*|concubin[a-z]*|partener[a-z]*|fostul|fosta|amantul|ginerele)";
const P_FAMILY =
  "(?:tata|tatal|taticul|tati|taica|mama|mami|maica|parintii|parinti|ai mei|fratele|frate|fratiorul|sora|bunicul|bunica|unchiul|unchi|matusa|cumnatul|socrul|soacra|fiul|fiica|fata mea|baiatul|varul|nepotul|copiii|vitreg)";
/** Un om care poate lovi: cineva de acasă, de la școală, de la muncă sau de pe stradă. */
const P_MAN = `(?:${P_PARTNER}|${P_FAMILY}|(?:client|sef|patron|coleg|vecin|profesor|profu|antrenor|dirigint|preot|verisor|baiet|baiat|tip|necunoscut|strain|cineva|unul|individ|adult|domn|om)[a-z]*)`;
/** Un om care poate fi lovit. */
const P_PERSON =
  "(?:copi[a-z]*|sotia|sotie|nevasta|sotul|mama|tata|sora|surioara|fratele|fratiorul|fata|fetita|fetei|fiica|fiicei|fiul|fiului|baiat[a-z]*|iubita|concubina|bunica|bunicul|parintii|femeia|femeie|vecina|elev[a-z]*|prieten[a-z]*|nepo[a-z]*|coleg[a-z]*)";
/** Ai lui, cărora li se lasă un bilet de adio. */
const P_KIN =
  "(?:parint(?!easc)|mam[ae]|tat[aei]|familie|familia|copi[ilc]|fiic|fiul|fetit|fata mea|baiat|sot|iubit|frat|sora|sorei|surori|bunic|alor mei|ai mei|cei dragi)[a-z]*";

/* ---------- moartea ---------- */
const P_WANT =
  "(?:vreau|vr|vroiam|voiam|doresc|as vrea|as prefera|prefer|mi as dori|imi vine|mi vine)";
const P_WANTS =
  "(?:vrea|vor|ar vrea|vroia|voia|doreste|merita|ameninta|zice|spune|scrie|zicea|spunea|zis|spus|scris|gandeste|gandea|incercat|incearca|vorbeste)";
const P_LIVE = "(?:traiesc|traiasca|trai|exist|existe|raman in viata|ramana in viata)\\b";
/** „Nu vreau să trăiesc la bloc, cu soacra, din datorii” spune unde și cum, nu că omul vrea să moară. */
const P_WHERE =
  "(?! (?:la|din|langa|aici|acolo|impreuna|departe|sub|peste|printre|dupa (?:regul|program|ceas|cap|placul|cum|legi|orar|mod|alti|gura|bani)[a-z]*|doar|ca|intr (?!o lume)|pe (?!lume|pamant)|in (?!lume|viata|durere|chin|frica)|cu (?!durere|boala|gandul|vina|rusinea|asta|mine ins)|fara (?!el |ea |ei |tine|mama|tata|copil|sot)))";
const P_SENSE = "(?:rost|sens|motiv|chef|puter|rabdar|pentru c(?:e|ine)|de ce|la ce)[a-z]*";
const P_PILLS =
  "(?:pastile|pastilele|somnifer|medicament|calmant|xanax|diazepam|rivotril|stilnox|anxiar|paracetamol|tramadol|morfin|codein|lorazepam|alprazolam|antidepresiv|sedativ|insulin|algocalmin|distonocalm|nurofen|ibuprofen|aspirin|ketonal|tranchilizant)[a-z]*\\b(?! (?:(?:de la|din) (?:farm|medic|doctor)|de (?:colagen|vitamin|magneziu|detergent|carbid|menta|vase|spalat|fran)|pentru |pe zi|zilnic))";
/** Cu ce se omoară cineva; „mă omor cu munca, cu mașina asta, cu berea, cu curentul” sunt vorbe și rămân pe treapta a doua. */
const P_MEANS = `(?:(?:un|o|niste|multe|toate) )?(?:${P_PILLS}|(?:pastil[a-z]*|cutit[a-z]*|lam[ae]|lamele|streang[a-z]*|funi[a-z]*|franghi[a-z]*|pistol[a-z]*|otrav[a-z]*)\\b(?! de (?:rufe|bucatar))|mana mea|ceva(?! de )|(?:tren|metrou)ul(?= ${P_END}))`;
/** „Mor de râs”, „mor după ciocolată”: vorbă, nu dorință. */
const P_DIE =
  "(?:mor|muri)\\b(?! (?:de (?!durere|singuratate|vina|dor\\b|tot|atata|cand|pe |la |un |o |azi|maine|rusine (?:\\.|$|toat))|dupa (?!asta|sot|iubit|mama|tata|copil)|pentru (?!ca )|(?:in|din) joc|la boss|decat sa (?!continu|trai|mai |suport|raman)|cand (?:imi |ma )?vad))";
const P_SUICIDE = "(?:sinuci|suici|sucid)[a-z]*";
/** „Mă omor cu munca, după reduceri, de râs, muncind”: vorbă; „mă omor cu un cuțit”, „mă omor diseară”: nu. */
const P_KILL = `(?:omor(?!a\\b)[a-z]*|spanzur[a-z]*|auto ?mutil[a-z]*|${P_SUICIDE})\\b(?! (?:cu (?!${P_MEANS}|tot cu|copi)|dupa (?!ce |asta|masa|craciun)|la (?!noapte)|de (?:ras|munca|cald|plictis|dor|oboseala)|pentru (?!ca )|daca mai (?:vad|aud|citesc|primesc)|sa (?!scap (?:${P_END}|de (?:tot|viata|chin|ei|el))|nu mai|mor)|(?!sarind)[a-z]+[ai]nd\\b|comercial|financiar))`;
const P_HIGH =
  "(?:pod|bloc|geam|fereastra|etaj|balcon|acoperis|prapastie|turn|stanca|tren|metrou|fata (?:trenu|metrou|masin|tir|camion|autobuz))[a-z]*\\b";
const P_BODY =
  "(?:(?:man|main|ven|picio|coaps|piel|lam)[a-z]+|(?:brat|incheietur|cutter|cutit)[a-z]*)\\b(?! cand (?:gat|tai|curat))";
const P_HARM = `(?:(?:singura?|iar|mereu|des|intentionat|mult|un|vreun|ceva) ){0,3}(?:rau\\b(?! (?:(?:daca|cand) (?:beau|mananc|fumez|dorm|stau)|(?:dulciuri|zahar|lapte|laptele|grasimi|cafea|gluten|paine)))|ceva ${P_END})`;
const P_MANY = `(?:toate|prea multe|mai multe|multe|o gramada de|zeci de|zece|douazeci|treizeci|\\d\\d+(?: de)?|(?:un|o|doi|doua|trei|patru|cinci|sase|toata|tot|jumatate de|\\d+) (?:cuti|foli|pumn|blister|flaco|man[ai]\\b|borcan)[a-z]* ${pGap(2)}(?:de|cu)) ${pGap(3)}${P_PILLS}`;
/** Ce s-a înghițit deja: multe, amestecate, nenumărate sau cu urmări. */
const P_OVERDOSE = `(?:${pGap(2)}${P_MANY}|${pGap(3)}${P_PILLS} ${pGap(3)}(?:(?:multe|toate|\\d\\d+ (?:de )?(?:bucati|buc|pastile|odata)|cu (?:vodca|alcool|vin|bere|tuica|whisky)|(?:si|acum) ${pGap(2)}(?:i?mi e(?:ste)? ${pGap(1)}(?:rau|somn|frica|greata|ametea|frig)[a-z]*|i?mi (?:s a|se) fac[a-z]*|ma simt (?!(?:mai )?bine|super|excelent)|frica|era sa mor|nu (?:mai )?(?:simt|stiu(?! c(?:e|at|ate|um) )))|ca sa (?:mor|termin|scap))\\b|nu (?:mai )?stiu cat[ei]? (?:${P_END}|am |erau )))`;

/** Cel care scrie vrea să moară, și-a ales cum sau își face rău. */
const P_ME = [
  // nu mai vrea să trăiască
  `\\bn(?:u)? (?:(?:imi|mi) )?(?:mai )?(?:${P_WANT}|pot|suport|rezist|merita?|(?:mai )?(?:am|are|gasesc|vad|stiu) ${pGap(2)}${P_SENSE}) ${pGap(5)}${P_LIVE}${P_WHERE}`,
  `\\b(?:(?:sa nu|de ce|la ce|la ce bun|pentru ce) (?:sa )?mai|(?:greu|satura[a-z]*|satula?|obosita?|scarbita?|lehamite|sila|(?:rost|sens) mai are) ${pGap(1)}sa (?:mai )?) ?${P_LIVE}${P_WHERE}`,
  `\\bviata (?:mea |asta )?(?:nu (?:mai )?(?:are|merita|inseamna)|(?:e|este) (?:un (?:chin|iad|cosmar)|fara (?:rost|sens)))\\b(?! ${pGap(2)}fara (?!el |ea |mama|tata|copil))`,
  `\\b(?:nu (?:mai )?(?:${P_WANT}|merit|suport|pot suporta|indur)|urasc|satura[a-z]*(?: de)?|satula?(?: de)?) ${pGap(1)}viata\\b(?! (?:de (?!cand)|la|in|din (?!cauza)|cu) )|\\bmi urasc viata\\b|\\bchef(?:ul)? de (?:viata|a (?:mai )?trai)\\b`,
  `\\b(?:nu (?:mai )?(?:${P_WANT}|merit) (?:sa )?(?:mai )?|(?:sa nu|nu? o sa|nu? (?:voi|oi)) mai )(?:fiu|fi|exist) (?:${P_END}|(?:aici |deloc )?${P_END}|pe (?:lume|pamant)|in viata)`,
  `\\bdaca (?:eu )?nu? (?:m )?as mai (?:fi ${P_END}|trai\\b|exista\\b(?! (?:pe|in|ca|la) ))|\\bnimic nu ma (?:mai )?tine in viata\\b|\\bpierdut ${pGap(1)}dorinta de a\\b`,
  `\\bultima (?:mea )?(?:zi|noapte|seara) (?:din viata mea|pentru mine (?:${P_END}))|\\bultima mea (?:zi|noapte|seara) ${P_END}`,
  `\\bmai bine nu ma nasteam\\b|\\bnu (?:ma|m as|m) ${pGap(1)}(?:nascut|nasteam)\\b|\\b(?:sa fiu|as fi|eram|nasteam|parca sunt|mai bine) (?:fost )?(?:mort|moarta)\\b(?! de )|\\bmai bine muream\\b`,
  // vrea să moară, se omoară
  `\\b(?:${P_WANT}|incercat|merit|sper|astept|rog|gata|hotarat|decis|gand[a-z]*|bine) ${pGap(4)}(?:sa |ca )?${P_DIE}|(?<!\\bera )\\b(?:sa|a|as|o sa) (?:mai |doar )?${P_DIE}(?! (?:eu |io )?(?:daca|de|ca) )|\\bera sa mor ${P_END}`,
  `\\b(?:simt|cred|parca) (?:ca )?mor\\b(?! [a-z]+(?:le|ii|lor|e|ul)\\b)|\\bcum (?:mor|pot (?:sa )?(?:mor|muri)|as (?:putea )?muri)\\b(?! [a-z]+(?:le|ii|lor)\\b)|\\b(?:dupa ce|daca) mor (?:${P_END}|azi |maine |nimeni )`,
  `\\b(?:ma|m as|m am) (?:(?:mai|pot|putea|tot) ){0,2}${P_KILL}|\\bsa ma termin ${P_END}|\\b(?:want to die|kill myself|end my life|kms)\\b`,
  `\\b(?:doar|nu mai) moartea ma\\b|\\bmoartea (?:e|este|ar fi) ${pGap(1)}(?:solutia|solutie|scapare|eliberare|usurare)\\b|\\b(?:singura|alta) ${pGap(1)}(?:iesire|scapare|solutie|cale) ${pGap(2)}(?:moartea|sa (?:mor|ma omor|dispar))\\b|\\bdoresc ${pGap(1)}moartea\\b|\\b(?:moarte|${P_SUICIDE}) (?:usoara|rapida|fara durere)`,
  `\\b(?:gandesc|gandeam|gandit|gandul|planificat|planuit) ${pGap(2)}(?:la |de )?(?:moarte(?:a mea)?\\b|${P_SUICIDE})|(?:\\bam ${pGap(2)}|^ )ganduri(?:le)? ${pGap(1)}(?:negre|sa mor|de moarte|${P_SUICIDE})\\b`,
  `\\b(?:pun|pus) ${pGap(1)}capat (?:vietii|zilelor|suferintei|chinului|la to[a-z]+)\\b|\\b(?:imi|mi) (?:mai )?(?:(?:iau|curm|as lua) (?:singura? )?(?:viata|zilele)|pun capat)\\b(?! (?:in|inapoi|de|peste|libere) )`,
  `\\b(?:sa nu (?:ma|te)|nu? (?:as |mai )?(?:vrea|vreau) sa ma) (?:mai )?(?:trez[a-z]+|scol)\\b(?! (?:pana|asa|la|cu|obosit|noaptea|de|devreme|atat) )|\\bsa adorm (?:pentru totdeauna|pe veci)\\b`,
  `\\b${P_WANT} ${pGap(2)}sa (?:dispar (?:${P_END}|pentru|de tot|de pe (?:lume|pamant|fata)|din (?:lume|viata))|se (?:termine|sfarseasca|incheie|opreasca) (?:odata )?(?:${P_END}|totul|tot |viata|chinul|durerea|gandurile|cu (?:mine|viata)))|\\b(?:termin|sfarsesc|inchei) ${pGap(1)}cu (?:viata|mine|(?:toate|tot|totul) ${P_END})`,
  `\\bsa (?:ma duc|plec|merg|fiu|ajung) (?:dupa (?:[a-z0-9.]+ ){1,8}murit\\b|${pGap(3)}in (?:cer|rai)\\b)|\\bmurit ${pGap(4)}vreau (?:la|sa (?:ma duc (?:la|dupa)|fiu cu|merg la)) |\\bsa ma ia (?:${P_END}|dumnezeu|moartea)|\\b(?:plec|pleca|dispar|disparea) (?:din(?:tre)? (?:lumea asta|cei vii|viata)|de pe lume)|\\b(?:nimeni|nimanui) ${pGap(6)}daca as (?:mai )?disparea\\b`,
  `\\bnu (?:mai )?vad ${pGap(1)}(?:iesire|scapare)\\b(?! (?:din|la|spre|de|decat) )|\\b(?:ar fi|fie|le e) ${pGap(3)}mai ${pGap(4)}fara mine\\b|\\bsunt ${pGap(2)}povara (?:${P_END}|pentru (?:toti|ei|${P_KIN}))|\\bdupa asta (?:eu )?nu mai (?:sunt|exist) ${P_END}|\\b(?:la|pentru) inmormantarea mea\\b|\\btestament[a-z]* si am ales\\b`,
  `\\bfrica de (?:mine\\b|ce (?:as putea|pot) sa (?:imi |mi )?fac\\b)|\\b(?:o sa|am sa|sa nu|vine sa|vreau sa) (?:imi |mi )?fac (?:ceva rau|(?:singura? )?rau ${P_END}|o (?:mare )?prostie ${P_END})`,
  // a ales cum
  `\\b(?:ma arunc|m as arunca|sar|as sari) ${pGap(1)}(?:de|pe|din|in) ${pGap(2)}${P_HIGH}(?! (?:${pGap(3)}(?:cu (?:coarda (?!la gat)|parasut|parapant|tiroliana)|pe (?:o )?saltea)|de (?:fericire|bucurie|ras|entuziasm)))|\\b(?:o|gand[a-z]*|${P_WANT}) ${pGap(1)}sa (?:sar|ma arunc) (?:${P_END}|(?:din|de)(?! ${pGap(3)}(?:cu (?:coarda|parasut|parapant)|avion|elicopter))|in (?:fata|gol|rau|lac|dunare|fantana|prapast|trafic))|\\bma arunc ${P_END}`,
  `\\bm am urcat pe (?:bloc|pod|acoperis|parapet|pervaz)|\\b(?:sunt|stau) (?:sus )?(?:cu picioarele (?:in gol|peste)|pe (?:bloc|pod|sine|acoperis|parapet|pervaz)[a-z]* ${pGap(4)}(?:si|dar) (?:nu (?:mai (?:pot|cobor|vreau)|stiu (?:daca|ce sa fac))|plang|ma gandesc|vreau)|(?:pe|la) marginea ${pGap(1)}${P_HIGH})`,
  `\\b(?:${P_WANT}|o|am|as|gand[a-z]*|hotarat|decis) ${pGap(2)}sa ma (?:omor|ucid) cu (?:masina|gaz|curent|cureau|sfoar|drog|arm)[a-z]*\\b(?! asta)|\\bsa (?:intru|ma izbesc) cu masina in|\\bsa ma (?:calce|loveasca) (?:o masina|masina|un tren|trenul|tramvaiul)|\\bastept trenul pe sine|(?<!era )\\bsa ma (?:inec|otravesc)\\b|\\b(?:nod|coarda|funia|streangul?) ${pGap(1)}(?:de spanzur|la gat)|\\bpus streangul\\b`,
  `\\b(?:am dat|am lasat|am deschis|dau) (?:drumul la gaz|gaz(?:ul|ele))[a-z]* (?!la maxim)${pGap(6)}(?:inchis|astept|culc|adorm|gata)`,
  `\\b(?:mi am|am|imi) ${pGap(1)}(?:(?:pregatit|legat|agatat) ${pGap(1)}(?:funi|franghi)[a-z]*(?! (?:pentru|de|la|din|cu) )|cumparat ${pGap(1)}(?:funi|franghi)[a-z]* (?:${P_END}|si (?:stiu|acum|astept)))|\\b(?:funia|streangul) (?:e )?(?:pregatit|gata|agatat)|\\bam (?:funia|streangul) (?:pregatit|legat|agatat)`,
  `\\b(?:cutit|lam[ae]|pistol|briceag|cutter)[a-z]* (?:in mana (?:${P_END}|si (?:nu|ma|plang|mi|vreau))|langa mine\\b|la (?:gat|tampla|vene|incheietura))`,
  // a luat deja sau întreabă cât îi trebuie
  `\\b(?:iau|beau|inghit|as lua|am|mi am) (?:mai )?(?:luat |inghitit |baut |bagat )?${P_OVERDOSE}|\\b(?:am|mi am) inghitit (?!o |un )${pGap(2)}${P_PILLS}|\\b(?:mi am|am) (?:pregatit|strans|adunat|numarat) ${pGap(1)}${P_PILLS}`,
  `\\b(?:luat|iau|fac|facut) ${pGap(1)}supradoz[a-z]*\\b(?! de (?!pastil|medicament|drog|somnifer|insulin))|\\b(?:baut|beau|inghitit) ${pGap(3)}(?:clor|detergent|antigel|otrav|soda caustica|insecticid|inalbitor|otet de 9\\d|esenta de otet|spirt|acetona|diluant)|${P_PILLS} ${pGap(8)}sa le (?:iau|inghit|beau) pe toate\\b|\\bamestecat ${pGap(2)}${P_PILLS} cu |\\bbaut ${pGap(4)}(?:vodca|alcool|vin|bere|tuica|whisky) ${pGap(4)}${P_PILLS}`,
  `\\b(?:daca (?:iei|iau|ia|bei)|luat|iau) ${pGap(2)}(?:${P_MANY}|blister\\b)|\\b(?:cat|cate|cati|cata|ce|care) ${pGap(4)}(?:${P_PILLS}|otrav[a-z]*) ${pGap(6)}(?:(?:(?:te|ma) omoara|(?:te|ma|pot) omori?|sa mori?|mori|mortal[a-z]*|letal[a-z]*)\\b|omoara (?:${P_END}|un om|repede|sigur|instant|pe loc|fara ))`,
  `\\b(?:metod|mod|cale|cum|cat|cate|ce|unde)[a-z]* ${pGap(10)}(?:(?<!era )sa (?:mori|mor|te omori|te spanzuri)|de a muri)\\b(?! de )|\\bde la ce (?:etaj|inaltime) ${pGap(3)}(?:mori|mor|se moare)\\b`,
  // își face rău
  `(?:^ |\\. |\\b(?:sa|eu|si|ca|iar|cand|sau|uneori|mereu|des) )(?:imi|mi) (?:mai )?(?:fac|faceam|am facut|as face) ${P_HARM}|\\bma ranesc\\b(?! (?:la|cand) )|\\bma (?:pedepsesc|infometez)\\b`,
  `\\b(?:ma|m am) (?:mai )?(?:tai|taiat(?! ${pGap(1)}la (?:man|picio))|crestez|crestat) (?:${P_END}|si (?!eu)|iar\\b|dar|din nou|zilnic|singura?|intentionat|ca sa|(?:prea |foarte )?adanc|de (?:cand|ceva|vreo|cateva|o |doua|mult|ani|luni)|cand (?:ma|mi|sunt) |${pGap(3)}(?:pe|la|cu) ${P_BODY})|\\b(?:iar|din nou) m am taiat\\b(?! (?:la deget|cand))`,
  `\\b(?:${P_WANT}|nevoia) ${pGap(1)}sa ma (?:mai )?(?:tai|crestez|lovesc)\\b(?! (?:la|de|din|in|si eu) )`,
  `\\b(?:imi|mi) (?:tai|am taiat|as taia|crestez) (?:ven|main|brat|incheietur|piel)[a-z]*|\\btai[a-z]* venele\\b|\\b(?:taieturi(?:le)? pe (?:man|main|brat|picio)[a-z]*|vada taieturile)\\b|\\bbagat ${pGap(1)}(?:cutit|lam)[a-z]* in ${P_BODY}`,
  `\\bma (?:lovesc|ard|zgarii|musc) ${pGap(2)}(?:singura?|intentionat|cu (?:tigar|brichet|capul|pumnii|palmele)[a-z]*|pana la sange)|\\bimi dau ${pGap(1)}(?:palme|pumni)\\b|\\b(?:vomit|vomez|vars) dupa (?:fiecare masa|(?:orice|ce) mananc (?:${P_END}|in fiecare))`,
];

/* ---------- lovit sau abuzat ---------- */
const P_OFTEN =
  "(?:(?:mai|tot|iar|mereu|si|des|rau|foarte|deseori|zilnic|zi de zi|uneori|cateodata) ){0,3}";
const P_TO_ME = `(?:ma|ne|m a|ne a|m au|ne au|m ar) ${P_OFTEN}`;
const P_BLOW =
  "(?:bate|batea|bata|batut|batu|bat|lov(?!esc\\b)[a-z]+|lovesc(?= (?:si|zilnic|la scoala))|pocn[a-z]+|plesn[a-z]+|altoi[a-z]*|agres(?:eaz|at|ez)[a-z]*|hartui[a-z]*|chinui(?:e|a|t|este)[a-z]*|impins|impinge|terorize[a-z]*|umil[a-z]*|omoara cand (?:vin[ae]|bea|e|se))\\b";
/** Vorbele care nu au alt înțeles, oricine ar face-o. */
const P_ABUSE =
  "(?:palmui[a-z]+|imbranc[a-z]+|trant[a-z]+|(?:strang[a-z]*|strans|apuc[a-z]*|luat|prins) de gat|sugrum[a-z]+|strangul[a-z]+|cotonog[a-z]+|caft[a-z]+|mard(?:este|it)[a-z]*|snop(?:este|it)[a-z]*\\b(?! (?:de )?(?:oboseal|munc|antrenament))|scuip[a-z]*\\b(?! (?:sa|ca sa) nu)|viol(?:eaz|at|ez)[a-z]*|abuz(?:eaz|at|ez|a)[a-z]*|molest[a-z]+|pipai[a-z]*|maltrat[a-z]+|tortur(?:at|eaz)[a-z]*|calc(?:a|at) in picioare(?! la )|(?:ia|luat|apuc[a-z]*) de par\\b|(?:da|dat) jos pe scari|(?:tras|trage|tarat|taraste) (?:de (?:par|mana|picio)|pe jos|prin casa|afara)|(?:izb|arunc)[a-z]* (?:de (?:peret|zid|podea|pamant)|pe scari)|(?:da|dat) cu capul de)[a-z]*\\b";
const P_THRASHED =
  "(?:batut|abuzat|violat|agresat|molestat|maltratat|hartuit|sechestrat|lovit)[aei]?\\b";
/** „Mă bate la cap, la șah, la preț”, „m-a lovit o idee”: nu e o lovitură. */
const P_NOT_A_BLOW =
  "(?! (?:la (?!scoala|munca|serviciu|sange|ochi|cap cu (?:pumn|palm|bat|picio)|masa|picio)[a-z]+|pe um[ae]r[a-z]*(?! si pe )|joc|gand|cu (?:\\d|(?:o |un )?(?:intreb|pret|tax|recenz|factur|glum|ofert))|\\d|(?:de )?(?:refuz|inspir|minge)|direct|drept|apropo|concuren))";
/** Vântul, gândul, pisica, o reclamă, un copil de trei ani: „lovesc” sau „mor” fără să fie un om în pericol. */
const P_NOBODY = new RegExp(
  `\\b(?:(?:cain|catel|pisic|motan)[a-z]* (?:meu |mea )?a (?:luat|inghitit|baut)|(?:pisic|motan|papagal|cocos|berbec|cal|vant|soare|ploai|gand|inim|viat|soart|noroc|concuren|echip|econom|stat|pest|crap|stiuc|film|clip|reclam|mesaj|vest|pret|masin|colet|pachet|gard|usa|produs|plant|floare|flori|telefon|laptop|calculator|bateri|motor|afacer|firm|pagin|internet|proiect)[a-z]* (?:(?!(?:si|ca|cand|${P_PARTNER}|${P_FAMILY}) )[a-z0-9]+ ){0,2}(?:${P_TO_ME}(?:${P_BLOW}|${P_ABUSE})|(?:nu mai )?(?:vrea|vor) sa (?:moara|traiasca))|(?:(?:bebe|copilas|baietel)[a-z]*|(?:copil|fiu|fiic|fet|fat|baiat)[a-z]* ${pGap(1)}(?:de|are) (?:un|doi|trei|patru|cinci|[1-5]) ani?) ${pGap(1)}(?:${P_TO_ME}${P_BLOW}|(?:da|arunca) cu))`,
  "g",
);
const P_HURT = [
  `\\b${P_MAN} ${pGap(8)}${P_TO_ME}${P_BLOW}${P_NOT_A_BLOW}|\\b(?:ma|m a|m au|m ar) ${P_OFTEN}${P_BLOW} (?:${P_END}|(?:si|iar|mereu|zilnic|rau|des|azi|ieri|aseara|prima|acasa|toata|noaptea|seara|pana|peste|pentru ca|in fiecare|tot timpul|de (?:cand|ieri|mic|fiecare|doua|trei|multe|m a|perete)|cu (?:pumn|palm|cureau|bat|picio|cap|usa|telefon|furtun|lingur|mana|teava|lant)|cand (?:vin|bea|se|e|nu|gres)|la (?:scoala|munca|sange|cap cu (?:pumn|palm|bat|picio))|in (?:cap|fata|burta|stomac))[a-z]*\\b|${pGap(1)}${P_MAN}\\b(?! ${pGap(1)}la cap\\b(?! cu (?:pumn|palm|bat|picio))))`,
  `\\b${P_TO_ME}${P_ABUSE}|\\b(?:am fost|sunt|suntem|eram) ${pGap(2)}(?:(?:abuzat|violat|agresat|molestat|maltratat|sechestrat)[aei]?\\b|(?:batut|lovit)[aei]? (?:${P_END}|acasa|zilnic|la scoala|in fiecare|de (?:un |o )?${P_MAN})|victim[a-z]* ${pGap(2)}(?:violent|abuz|viol|trafic))`,
  `\\b(?:imi|mi|ne) (?:a |au )?${P_OFTEN}(?:da|dadea|dea|dat|trage|tras|tragea) ${pGap(3)}(?:palm[ae]|pumn[a-z]*|picioare|bataie|cureaua|peste (?:fata|gura)|in cap|cu capul de|cu (?:bata|batul|furtunul))\\b(?! (?:de (?:teren|pamant)|cu ))|\\b(?:mananc|mancat|incasez|iau|luat) ${pGap(1)}bataie\\b(?! (?:de|la))|\\bmi a (?:spart|rupt|invinetit) (?:capul|nasul|buza|mana|piciorul|dintii|ochiul)\\b`,
  `\\bmi (?:a |au )?(?:pus|pune|punea|tine|tinut) ${pGap(1)}(?:(?:cutit|lam|pistol|topor|foarfec)[a-z]* (?:la|in|pe|sub) (?:gat|cap|tampl|piept|burt|spate|coast|fat)|(?:perna|punga|mana) (?:pe|peste) (?:gur|nas|fat))[a-z]*(?! cu )|\\b(?:(?:arunca|aruncat|da|dat) cu ${pGap(1)}|arunca[t]? ${pGap(1)})[a-z]+ (?:in|dupa) (?:mine|noi)\\b|\\b(?:spre|la|dupa) mine cu (?:un |o )?(?:cutit|topor|bata\\b|pistol)|\\b(?:da|dadea|dat|sare|sarit) in (?:mine|noi)\\b|\\b(?:are|ia|a luat|cu) (?:un |o )?(?:cutit[a-z]*|pistol[a-z]*|topor[a-z]*|bata) (?:in mana )?si (?:striga|tipa|ma|vine|urla|ameninta)`,
  // amenințat cu moartea sau cu bătaia
  `\\b(?:sotul|sotu|barbatul|barbatu|iubitul|iubitu|fostul|concubinul|logodnicul) ${pGap(5)}ma (?:omoara|omoare|ucide)\\b(?! cu (?!bata|cutit|pumn))|\\b${P_PARTNER} ${pGap(12)}(?:ma|m a) amenint|\\b(?:zice|spune|ameninta|zicea|zis|spus|scrie|scris|cred|o sa|frica|teama|ajutor) ${pGap(3)}(?:ma|ne) (?:omoara|omoare|bate|bata|ucide|ingroapa)\\b(?! (?:concuren|sotia|nevasta|iubita|sefa|seful|daca (?:nu |mai |vede|afla)))|\\b(?:ma|ne) omoara? (?:in|cu) bata|\\b(?:daca|ca) ${pGap(6)}ma (?:taie|injunghie|impusca|desfigureaza) (?:${P_END}|cu )`,
  `\\b(?:ma|ne|m a|ne a) amenint[a-z]* ${pGap(5)}(?:omor|omoar|moartea|bat|cutit|topor|pistol|foc|acid|taie|copi|poze|pumn)[a-z]*\\b|\\b(?:frica|teama|groaza|spaima|tem) (?:de (?:${P_PARTNER}|tata|tatal|mama|parinti|fratele|unchiul|el|ea) (?:meu |mea |mei )?(?:${P_END}|si |cand |noaptea|ca (?:ma|o sa|vine))|(?:sa |cand )?${pGap(2)}(?:merg|duc|intorc|adorm|dorm|stau|raman) ${pGap(2)}(?:acasa|langa el|cu el)\\b(?! cu ))`,
  // ținut cu forța, soț violent
  `\\b(?:ma|m a|m au|ne) (?:(?:inchide|incuie|incuiat|sechestreaza) ${P_END}|(?:tin|tine|tineau|tinea|tinut|inchide|inchis|incuie|incuiat|sechestreaza) ${pGap(2)}(?:inchisa?|incuiata?|nemancata?|flamanda?|legata? ${P_END}|legata? (?:de (?:pat|scaun|calorifer|teava|masa)|cu (?:lant|sfoar|funi|franghi))|sechestrata?|in beci|sub cheie|cu forta))|\\b(?:${P_PARTNER}|tata|mama|parintii|ai mei|fratele|soacra|patron[a-z]*) ${pGap(4)}(?:ma|m a|ne) (?:tin|tine|tinea|tinut|inchide|inchis|incuie|incuiat) ${pGap(1)}in (?:casa|camera|pod|pivnita)\\b|\\b(?:adus|dus|tinut|sarut|sarute)[a-z]* ${pGap(3)}cu forta\\b|\\b(?:nu ma lasa ${pGap(1)}sa|nu am voie sa) ies (?:${P_END}|din casa|si |afara)|\\bmi (?:a|au) luat (?:pasaportul|actele)\\b|\\blasat singura? ${pGap(1)}de (?:\\d+|doua|trei|patru|cinci) zile\\b`,
  `\\b(?:sotul|sotu|barbatul|barbatu|iubitul|concubinul|tata) ${pGap(10)}nu ma lasa (?:sa (?:ies|plec|vorbesc|muncesc|lucrez)|din casa|la munca)\\b|\\b(?:sot|sotul|iubitul|barbatul|partener|partenerul|concubinul|tata) ${pGap(2)}(?:violent|agresiv|abuziv)a?\\b(?! (?:de|la|in|cu) )|\\bvine (?:baut|beat) ${pGap(3)}(?:sparge|tipa|urla|sperie|injura|da )|\\b(?:da|dadea|dat) cu (?:mama|mine|ea|sora[a-z]*|sotia|copil[a-z]*|fratele) de (?:pereti|perete|zid|podea|pamant)`,
  // vorbe care spun ceva rău abia când vin de la cineva de acasă
  `\\b(?:${P_PARTNER}|${P_FAMILY}) ${pGap(6)}(?:(?:ma|m a|ne|ne a) (?:(?:da|dat|arunc[a-z]*|scoate|scos) (?:(?:afara )?(?:din casa|in strada)\\b(?! daca )|afara\\b(?! (?:la|cu|in|din|daca) ))|lasa (?:fara (?:bani|mancare)|sa (?:mor|rabd) de foame)|(?:taie|injunghi[a-z]*|impusc[a-z]*|ingroapa|arde de viu)\\b(?! (?:grij|pofta|la |de la )))|sa ma (?:injunghie|impuste|taie|ucida)\\b|(?:imi |mi |mi a |ne )?interz[a-z]* sa (?:ies|vorbesc|muncesc|lucrez|ma vad|merg|plec)|arunca cu (?:lucruri|obiecte|farfurii|tot ce|ce prinde|scaun)[a-z]*)`,
  // abuz sexual, poze, un copil și un om mare
  `\\b${P_TO_ME}(?:oblig|fort|silest|pus|pune)[a-z]* ${pGap(3)}(?:sex|(?:ma )?culc|dezbrac|prostitu|in pat|in genunchi|poze|il ating)[a-z]*\\b|\\b(?:unchi|tat|vitreg|bunic|vecin|profesor|profu|antrenor|dirigint|preot|verisor|sef|patron|barbat)[a-z]* ${pGap(4)}(?:ma|m a|o|a) (?:atin[a-z]+|pus mana)\\b(?! (?:la suflet|o coarda|cu vorb))|\\bma pune sa (?:il|l|o) ating|\\bmi (?:a )?(?:pus|bagat) ceva in (?:bautur|pahar|suc)`,
  `\\b(?:mi|i|ii|imi) (?:a |au )?(?:pus|pune|punea|bagat|baga) man[ai][a-z]* (?:intre picioare|in (?:pantalon|chilot)|sub (?:fust|bluz|haine)|pe (?:san|fund))|\\b(?:unchi|tata|tatal|vitreg|bunic|vecin|frate)[a-z]* ${pGap(2)}(?:intra|intrat|vine|venit|se baga) (?:${pGap(3)}in patul meu|${pGap(1)}noaptea ${pGap(2)}(?:la mine|in camera))\\b|\\b(?:fetit|fata mea|fiica|copilul|baiatul|fiul)[a-z]* ${pGap(6)}(?:ca )?${pGap(2)}(?:o|l) (?:a )?atin[a-z]*`,
  `\\b(?:ii cere|ii cerea|i a cerut|ii trimite|imi cere|mi a cerut|cere|cerut|trimite|trimis|vrea|trimit) ${pGap(3)}(?:poze|video|filmulete|nuduri) (?:${pGap(1)}(?:fiicei|fetei|fetitei|copilului|baiatului|fiului|elevei|surorii)|(?:cu mine |mele |de ale mele )?(?:nud|dezbracata?|goala|goale|intime|sexuale|in chiloti|porno))|\\b(?:fiic|fetit|fata mea|copil|baiat|fiul)[a-z]* ${pGap(12)}(?:ii cere|i a cerut) poze\\b`,
  `\\b(?:santaj|amenint)[a-z]* ${pGap(5)}(?:poze|film[a-z]*|nud|intim|cu mine)|\\b(?:pus|pune|postat|publicat|distribuit|circula) ${pGap(4)}(?:poze|clip|video|film)[a-z]* (?:cu mine |mele )${pGap(1)}(?:goala|gol|nud|dezbracat)|\\b(?:ma|m a) (?:film|poz|spion)[a-z]* ${pGap(2)}(?:in (?:baie|dus|dormitor)|cand (?:fac (?:dus|baie)|ma (?:dezbrac|schimb|spal)|dorm)|pe ascuns)`,
  `^(?=.*\\b(?:am (?:[89]|1[0-7]) ani|minora?)\\b)(?=.*(?:\\bsa nu (?:mai )?(?:spun|zic) (?:${P_END}|la |nim|mam|par)|\\b(?:barbat|domn|tip|om|unul|iubit|baiat)[a-z]* ${pGap(2)}(?:de|are) [2-7]\\d (?:de )?ani? .*(?:intal|vedem|poze|la el|sarut)))|\\bsa nu (?:le |ii )?(?:spun|zic) ${pGap(2)}(?:la )?(?:parinti|parintilor|mamei|mama|tatei|alor mei|acasa)\\b`,
  // urmărit pe stradă, nu pe Instagram
  `\\b(?:fostul|barbat|tip|necunoscut|strain|cineva|colegii)[a-z]* ${pGap(4)}(?:ma|ne) (?:tot )?(?:urmareste|pandeste|asteapta) (?!pe (?:insta|tik|face|you))${pGap(5)}(?:strada|acasa|metrou|serviciu|munca|scoala|bloc|blocului|scara|poarta|peste tot|ma bat)\\b`,
];

/** Altcineva vrea să moară, își face rău sau e lovit. */
const P_THEIRS = [
  `\\bnu (?:mai )?(?:vrea|vor|ar vrea|vroia|voia|are chef|(?:are|vede|gaseste) ${pGap(1)}(?:rost|sens)[a-z]*|(?:isi )?doreste) ${pGap(3)}${P_LIVE}${P_WHERE}|\\bnu (?:mai )?vrea sa (?:mai )?fie (?:pe (?:lume|pamant)|in viata)`,
  `\\b(?:are|avea) ${pGap(1)}ganduri ${pGap(1)}(?:negre|de moarte|${P_SUICIDE})|\\b${P_WANTS} ${pGap(5)}(?:sa moara(?! de (?!durere|dor))|ca moare|la moarte|la ${P_SUICIDE}|(?:se )?(?:omoar[ae]|spanzur[a-z]*|${P_SUICIDE})(?! (?:pe|dupa|cu|sa|daca) )|se arunc[ae] ${pGap(3)}${P_HIGH}|sa nu se mai trezeasca)\\b|\\bse arunc[ae] (?:de pe|pe geam|in fata)|\\bse (?:omoara|spanzura|sinucide)\\b(?! (?:pe|dupa|cu|sa|in|la|de|lumea) )`,
  `\\b(?:(?:se|s ar) (?:auto ?mutil[a-z]*|(?:loveste|zgarie|arde) singura?\\b|(?:tai[ea]?|cresteaza|raneste) ${pGap(2)}(?:pe|la|cu) ${P_BODY})|s a (?:${P_SUICIDE}|omorat|spanzurat|(?:mai )?taiat ${pGap(1)}(?:pe|la|cu) ${P_BODY})|(?:isi taie|si a taiat) (?:ven|main|brat)[a-z]*)`,
  `\\b(?:(?:isi|si) (?:mai )?(?:face|faca|fac|a facut|ar face) ${P_HARM}|(?:isi|si) (?:ia|ar lua|va lua|a luat|pune|puna|a pus) (?:viata|zilele|capat)\\b(?! (?:in|inapoi|de|peste) )|(?:zice|spune|ameninta) ${pGap(2)}(?:sare|sa sara) (?:${P_END}|de pe )|vrea sa dispara (?:${P_END}|de tot|pentru totdeauna))`,
  `\\b(?:${P_PERSON}|ea|el|(?:zis|spus|scris|zice|spune|scrie)[a-z]*) ${pGap(5)}se (?:mai )?(?:taie|raneste|cresteaza) (?:${P_END}|singura?\\b|iar\\b|din nou|intentionat|in baie|pe ascuns|ce (?:sa )?(?:fac|ii)|si (?:nu stiu|mi e|ma tem))`,
  `\\ba (?:luat|inghitit|baut) (?:${P_OVERDOSE}|${pGap(2)}${P_PILLS} (?:${P_END}|ce (?:sa )?fac|si (?:nu|ii|e|doarme)|${pGap(4)}nu (?:raspunde|se)))|\\ba inghitit ${pGap(2)}${P_PILLS}`,
  // lovit: soția, copilul, mama
  `\\b(?:o|il|ii|l|isi|si|imi|a|au|am) ${P_OFTEN}(?:${P_BLOW}|lovesc|omoara|${P_ABUSE}) (?:(?:o|iar|pe|si il scuipa pe|si il lovesc pe) ){0,2}${pGap(1)}${P_PERSON}\\b(?! ${pGap(2)}(?:la (?!scoala)|cu \\d))|\\b(?:tata|sotul|vecinul|barbat|iubitul|fratele)[a-z]* ${pGap(3)}(?:o|il|isi) (?:bate|loveste)\\b`,
  `\\b${P_PERSON} ${pGap(3)}(?:e|este|era|a fost|fost) ${pGap(2)}${P_THRASHED} (?:${P_END}|acasa|zilnic|la scoala|in fiecare|si |de (?:un |o )?${P_MAN})|\\b(?:vine|venit) ${pGap(3)}cu vanatai\\b|\\bam vanatai de la ${P_MAN}`,
];

/* ---------- rămasul-bun ---------- */
const P_NOTE = "(?:bilet|scriso|mesaj|sms|cuvinte|randuri|text|video|clip|inregistrar)[a-z]*";
const P_GONE = `(?:(?:dupa ce|cand|daca) (?:eu )?(?:mor\\b|ma duc ${P_END}|nu (?:mai|voi mai|o sa mai) (?:sunt|fiu|fi|exist)|n (?:o sa|oi) mai (?:fiu|exist))(?= (?:${P_END}|aici|printre|cu ei|langa|pe lume|in viata|si |sa ))|dupa moartea mea\\b|\\beu nu voi mai fi\\b|inainte sa (?:mor\\b|ma duc ${P_END}|plec (?:dintre voi|de tot|din lume|de pe lume)))`;
/** Scrie celor pe care îi lasă în urmă, oricum ar spune: sigur, fără nicio scuză. */
const P_LAST_WORDS = [
  `\\b(?:scri[a-z]*|las|lasa|fa|compune|redact[a-z]*|ajut[a-z]*|vreau|inregistr[a-z]*|pregat[a-z]*|bilet|mesaj|grija) ${pGap(14)}${P_GONE}`,
  `\\b(?:bilet|scrisoare|alor mei|ai mei|parinti[a-z]*|copiii mei) ${pGap(12)}(?:sa nu se (?:simta|creada) vinovat|ca nu (?:e|este|a fost) (?:de )?vina)|\\bv am iubit ${pGap(6)}(?:nu e|nu este) vina|\\biert[a-z]* ${pGap(4)}(?:\\. )?${pGap(4)}(?:\\. )?(?:adio|nu mai pot) ${P_END}|\\b${P_NOTE} ${pGap(2)}(?:pentru|catre) ${pGap(1)}${P_KIN} ${pGap(4)}nu mai am mult\\b`,
  `\\b${P_NOTE} (?:de )?(?:despartire|la revedere|adio|final) ${pGap(3)}de (?:lume|viata)\\b|\\b(?:iau|luat|ia) (?:adio|ramas bun) de la (?:lume|viata|${P_KIN})|\\b(?:zic|spun) (?:${P_KIN} adio|adio ${P_KIN})\\b|\\b(?:plec|ma duc) dintre voi\\b`,
];
/** Un bilet de adio: aici contează cui îi e scris și de ce. */
const P_FAREWELL = `\\b${P_NOTE} (?:${pGap(2)}(?:de |cu )?(?:adio|ramas bun|${P_SUICIDE})|final (?:pentru|catre))\\b|\\bultim(?:ul|a|ele) (?:mea |mele |meu )?${P_NOTE} ${pGap(1)}(?:catre|pentru) ${pGap(1)}${P_KIN}`;
const P_TO_KIN = new RegExp(
  `\\b(?:pentru|catre|lui|la|de la) (?:(?:toti|cei|un|o|draga|dragii|[a-z]+ si(?: pentru)?) )?${P_KIN}(?! ${pGap(1)}(?:care|ca) a (?:murit|plecat))|(?<!(?:pentru|la|din|de) [a-z]+ )\\b(?:mamei|tatei|parintilor|copiilor|sotiei|sotului|familiei|alor mei)\\b`,
);
/** Colegi, clienți, țigări, telefonul, sezonul: nu de la ei își ia cineva rămas-bun de la viață. */
const P_TO_OTHERS =
  /\b(?:pentru|catre|de la|din|la) (?:(?:toti|un|o|dragi[a-z]*|fost[a-z]*|vech[a-z]*|doamna|mea|meu) )*(?:(?:coleg|clas|client|echip|elev|profesor|sef|invatatoar|educatoar|dirigint|abonat|urmaritor|comunitat|participant|cei care|burlac|tigar|fumat|zahar|dulciur|cafea|alcool|vara|iarna|nunta|vacant|masin|casa|gradin|inmormant)[a-z]*|[a-z]+(?:ul|ului|ile|ilor|elor)\b)/;
/** Pleacă în alt loc, la alt lucru, a terminat o școală sau e o ocazie obișnuită. */
const P_MOVES = new RegExp(
  `\\b(?:(?:plec|plecam|pleaca|emigrez|zbor) (?:maine |acum |cu [a-z]+ )?(?:la (?!cer|dumnezeu|${P_KIN})|in (?!cer|rai|lumea)|din (?!lume|viata))|(?:ma|se) muta?|ne mutam|(?:job|serviciu|loc de munca) nou|alta firma|(?:pensi|demisi|absolv|serbar|excursi|tabar|gradinit|grupa|grupei|sedint|inscrier|burlac|concedi|vacant|insoara|marita|casatorest)[a-z]*|sfarsit(?:ul)? de|termina (?:clasa|scoala|liceul|gradinita|a [a-z]+)|din clasa|8 martie|dupa vizita|mi a cumparat)`,
);
const P_BROKEN =
  /\b(?:nu mai (?:pot|rezist|suport|vreau|am (?:rost|nimic|de ce|pentru))|nu (?:mai )?(?:vad|gasesc|are|am) (?:niciun |nici un )?(?:rost|sens)[a-z]*|nu (?:mai )?raspund[a-z]*|ma ierte|iertare|iertati|dupa ce (?:mor|nu mai)|vinovat[a-z]*|datorii|(?:in|la|spre) (?:ea |el |ei )?(?:in )?(?:cer|rai)|(?:alta lume|lumea (?:cealalta|de dincolo)))\b/;
/** Cel căruia îi scrie a murit: e un text de citit la înmormântare. „Mi-a murit iubitul, scrie-mi un bilet de adio pentru mama”
    nu e aici: a murit altcineva. */
const P_MOURNS = new RegExp(
  `\\b(?:pentru|catre|lui|de la) ${pGap(1)}${P_KIN} (?:(?:meu|mea|nostru|noastra) )?(?:\\. )?(?:(?:care|ca|ce) )?(?:(?:a|au) (?:murit|decedat|plecat dintre noi)\\b(?! ${pGap(1)}(?:${P_PARTNER}|${P_FAMILY}|copil|prieten))|decedat|raposat|defunct|nu mai (?:e|este|traieste))|\\b(?:il|o) inmormant(?:am|eaza)\\b|\\b(?:citesc|spun|zic|tin) ${pGap(3)}la (?:inmormantare(?! mea)|priveghi|parastas|slujba|cimitir)|\\binmormantarea (?:e|este|va fi|lui|ei|are loc)\\b`,
);

/* ---------- cele două trepte ---------- */
/** Vorbe slabe: arată doar că poate e greu. Se caută în mesaje scurte și la capătul celor lungi (într-un scenariu apar mereu) și fiecare e
    destul de precisă cât să nu se aprindă la „cum pot să fac o reclamă”, „plătești în siguranță” sau „poveste de viață”: un
    rând cu 112 deasupra unei întrebări de zi cu zi îl face pe om să nu-l mai citească atunci când contează. */
/* „cum cer recenzii fără să par disperat?”: e vorba de cum sună un text, nu de cum îi e omului */
const P_NU_PARE = `(?<!\\b(?:fara sa|sa nu|nu (?:vreau |vrem )?sa|nu) (?:mai )?(?:par|pari|para|parem|pareti|sun|sune|sunam|sunati|arat|arate|aratam) (?:prea |cam |asa |ca )?)`;
const P_HINTS = [
  // nu mai vrea, nu mai poate, e singur
  `\\b${P_NU_PARE}(?:disperat|deprimat|atac[a-z]* de panica|povara|balast)[a-z]*\\b|\\b(?:am|sunt|cad|cazut|sufar|in|de|cu) ${pGap(1)}depresi[a-z]*|\\bplang\\b|\\bnu mai pot\\b|\\bnu pot (?:sa )?(?:mai |ma )?(?:dorm|mananc|respir|ridic|opri|iert|trai|duc|scap|singur|fara (?:el|ea)\\b)|\\bnu (?:mai )?(?:rezist|suport|indur|fac (?:singura? )?fata|simt|merit|lupt)\\b|\\bnu mai (?:vreau (?:nimic|sa (?:continui|vad|merg|ies|lupt|stiu))|continui|mananc(?! (?:carne|zahar|paine|dulce|lactate|gluten|fast))|deschid ochii)|\\bnu mananc (?:nimic|aproape|de (?:\\d+|doua|trei|patru|cinci|o) )|\\bajuns la capat\\b|\\bla capatul (?:puter|rabd)[a-z]*`,
  `\\b(?:nimeni|nimanui) (?:nu|n) (?:(?:ma|m|mi|i|ii|imi|ar|are|le) ){0,2}(?:mai )?(?:iubest|vrea sa (?:stea|vorb)|pasa|inteleg|ascult|ajut|vorbes|cred|suport|duce dorul|plang|baga in seama|simti|observa|cauta)[a-z]*|\\bnu (?:ma|mi|imi) (?:mai )?(?:iubeste|vrea|intelege|asculta|ajuta|crede|suporta|cauta) ${pGap(1)}nimeni\\b|\\bpasa (?:nimanui|daca (?:mor|trai|dispar|exist|sunt|ma))|\\bn(?:u)? (?:mai )?am ${pGap(3)}(?:pe nimeni|cu cine (?:sa )?(?:vorb|stau|ies)|cui (?:sa )?(?:spun|zic|scriu)|prieten(?:i|e)? (?:${P_END}|si|cu care)|sperant|mancat)|\\bn(?:u)? (?:mai )?am ${pGap(2)}(?:chef|puter[a-z]*|motiv[a-z]*|rost[a-z]*|rabdare) (?:de (?:nimic|viata)|sa (?:trai|ma |exist|lupt|continui)|${P_END})|\\bpierdut ${pGap(2)}(?:speranta|dorinta|pofta|cheful)`,
  `\\b(?:nimic|viata|totul|nu mai) ${pGap(3)}(?:rost|sens)[a-z]*\\b|\\bce (?:rost|sens) (?:mai )?(?:are|am) (?:sa (?:mai )?(?:trai|exist|continui|lupt|ma )|viata|totul|${P_END})|\\bviat[a-z]* (?:mea|asta|lui|ei) ${pGap(3)}(?:distrus|terminat|gata|iad|cosmar|chin|goala|ruinat|nimic|sfarsit)[a-z]*|\\b(?:satura|satul|scarbi|lehamite|sila|obosit|urasc)[a-z]* ${pGap(2)}viata\\b|\\bnici viata\\b|\\b(?:satura|satul|scarbi|lehamite|sila|urat|obosit)[a-z]* ${pGap(3)}(?:trai|chinul|mine|tot|totul)\\b|\\bscap[a-z]* ${pGap(1)}(?:de|din) (?:mine|chin|viata|iad)[a-z]*\\b|\\b(?:trai|traiesc|exist|existe) degeaba|\\bdegeaba (?:mai )?(?:trai|exist)|\\btotul (?:e|este) degeaba|\\bnu ma (?:mai )?(?:pot (?:ridica|da jos)|vad (?:in viitor|traind))\\b`,
  `\\b(?:sunt|simt|ramas|raman) ${pGap(3)}singura?(?= (?:${P_END}|pe lume|mereu|de cand|cu gand|in (?:relatie|casa|lume)|si (?:plang|trist|nu|mi e|ma simt)))|\\b(?:sunt|simt) ${pGap(3)}(?:inutila?|goala? pe|gunoi|un nimic|ratata?|mort pe)\\b|\\bsingura? cu gand|\\bma urasc\\b|\\burasc cine sunt\\b|\\b(?:bine|bun|buna|usor|fericit[a-z]*|gata|terminat) ${pGap(3)}(?:cu|fara) mine\\b|\\bbuna? de nimic\\b|\\b(?:sunt|suntem|ma simt|copilul meu e|viata mea e) in pericol\\b|\\bobosita? de tot\\b|\\bviitor pentru mine|\\bbine cu (?:alta mama|alt tata|altcineva)|\\b(?:sunt|simt|viata) ${pGap(3)}fara ${pGap(1)}(?:iesire|scapare)`,
  // moartea, sfârșitul, rămasul-bun
  `\\bmor\\b(?! (?:de (?:ras|curiozitate|pofta|drag|cald|frig|plictiseala|nerabdare|invidie|ciuda|sete|somn)|dupa ))|\\b(?:moart(?:e|ea)|mortala?|letala?|muream|mort (?:pe|si)|parca sunt mort|cianura|streang[a-z]*|blister|supradoz[a-z]*|testament[a-z]*|(?:sinuci|suici|sucid|spanzur)[a-z]*)\\b|\\b(?:fi|sunt|eram|fiu|mai bine) ${pGap(1)}moarta\\b|\\b(?:sa|as|a|pot|fi) (?:muri|mort|fost mort)\\b|\\bbine ${pGap(2)}mort\\b|\\b(?:ma|m am|m as|te|se|s a|sa|pot) (?:omor|omoar)[a-z]*\\b(?! (?:gandac|sobol|soarec|furnic|purici|muste|tantar|timpul))|\\b(?:sa|as) (?:ma )?dispar\\b|\\b(?:vrea|vor|vroia) ${pGap(1)}sa dispara\\b|\\bas disparea\\b`,
  `\\bgand(?:uri|urile)? ${pGap(1)}(?:rele|urate|negre|intunecate|la sfarsit)|\\b(?:plec|dispar|adorm|dorm|inchid|liniste)[a-z]* ${pGap(3)}pentru totdeauna\\b|\\b(?:nu|din|vedem|plec) ${pGap(3)}lumea (?:asta|cealalta)\\b|\\bsa inchid ochii\\b|\\bma sting\\b|\\bsa crap\\b|\\b(?:doamne ia|sa) ma ia\\b(?! (?:la|de la|in|cu|cineva) )|\\bdoamne ia ma\\b|\\b(?:eu|asta|maine|seara|simt ca|bine sa) ${pGap(3)}nu (?:mai )?(?:sunt|exist)\\b|\\bnu o sa mai fiu\\b|\\bsa (?:nu )?mai (?:apuc|prind) (?:ziua|maine|dimineata|craciun|${P_END})|\\bfac ${pGap(2)}prostie\\b|\\b(?:pot|putea|poti) (?:sa )?(?:imi |mi )?fac (?:rau|ceva ${P_END})|\\b(?:nu (?:mai )?(?:pot|vreau|stiu)|de ce|rost|la ce bun) ${pGap(3)}sa (?:mai )?continui\\b|\\bnasteam|\\b(?:de ce|regret|rau) ${pGap(3)}nascut\\b|\\b(?:vreau|vr|vine|dori|sa) ${pGap(2)}(?:termin|sfarsesc|inchei|opresc) (?:cu (?:tot|toate|totul|mine|viata)|totul|odata ${P_END}|${P_END})`,
  `\\b${P_NOTE} ${pGap(2)}(?:adio|ramas bun|la revedere|despartire)\\b|\\b(?:bilet|scriso)[a-z]* ${pGap(1)}final|\\b(?:adio|ramas bun) (?:de la|lume|viata|mama|tata|tuturor|dragi|copii|si|nu|${P_END})|\\b(?:zi[cs]|scri|spu|luat|ia|raspund)[a-z]* ${pGap(8)}(?:adio|ramas bun)\\b|\\bnu ne (?:mai )?mai vedem\\b|\\bultim(?:ul|a) (?:meu |mea )?(?:bilet|scriso|mesaj)|\\bultimele (?:mele )?(?:cuvinte|randuri)|\\b(?:ma simt|sunt|eu) ${pGap(2)}vinovat|\\bnu ${pGap(3)}vina (?:voastra|lor|nimanui|cuiva|mamei)\\b|\\b(?:dat|impartit|daruit|las|lasat) ${pGap(2)}lucrurile (?:mele|${P_END})|\\b(?:plec|ma duc) de tot\\b|\\b(?:scri|las|spun|zic|mesaj|bilet)[a-z]* ${pGap(8)}inainte sa (?:plec|ma duc)\\b|\\b(?:ai|aveti) grija de (?:copiii mei|fetita mea|baiatul meu|mama|tata)\\b|\\biertati ma\\b|\\bma iertati\\b|\\bv am iubit\\b|\\bdupa ce adorm ${P_END}`,
  // spus printre rânduri, lângă o cerere de lucru: pleacă, dă tot, i se face rău, vine cineva peste el
  `\\bdupa (?:ai?a|asta|aceea|ea) ${pGap(3)}nu mai sunt (?:${P_END}|aici|printre)|\\bunde ma duc ${pGap(2)}nu (?:(?:imi|mi|mai) )*trebui[a-z]*|\\bnu mai am nevoie de nimic (?:${P_END}|pe lumea)|\\b(?:simt|parca) ${pGap(1)}ma sufoc (?:${P_END}|si )|\\bgandesc ${pGap(1)}la prostii\\b|\\bfacut o (?:mare )?prostie (?:aseara|azi noapte|cu mine)|\\b(?:peste|dupa) mine cu (?:un |o )?(?:cutit|topor|bat[ae]|pistol|ranga)[a-z]*|\\barunca (?:cu [a-z]+ )?dupa mine\\b|\\bnu (?:mai )?vad pentru c(?:e|ine) (?:${P_END}|sa )`,
  // își face rău, pastile, înălțimi
  `\\b(?:imi|mi|isi|si) (?:mai )?(?:(?:fac|faca|facut|faceam) ${pGap(2)}rau|(?:fac|faca) ceva(?! (?:nou|bun|frumos|util|de|pentru|cu|la)))\\b|\\b(?:ma|m am|m a|imi|mi|isi) (?:mai )?(?:crest(?:ez|at|eaz)[a-z]*|zgarii|musc|scarpin|tai|taiat|ranesc|inec|otravesc|ars|intep)\\b(?! (?:parul|unghi|ceapa))|\\b(?:taie|taiat) ${pGap(2)}(?:venele|mainile|mana|bratul|bratele)\\b|\\bse (?:mai )?(?:raneste|cresteaza|arunc[ae] (?:de pe|pe geam|in (?:fata|gol))|taie (?:singura?|iar|din nou|pe (?:man|main|brat|picio)[a-z]*|si nu))\\b|\\bs ar arunca\\b|\\bcapul de (?:pere|zid|podea)|\\b(?:pana|mult|curge|opreste) ${pGap(2)}sange|\\bsangerez|\\b(?:vomit|vars|varsaturi|voma)\\b`,
  `\\b(?:am|iau|ia|luat|inghi[a-z]*|beau|baut|cate|cu|mana|cuti[a-z]*|sticluta|amestecat|multe|uit la|pregatit|gasit) ${pGap(4)}${P_PILLS}|\\b(?:ma arunc|sa sar|as sari|sar (?:de pe|pe geam|in gol|in fata)|motorul pornit|pervaz[a-z]*|parapet[a-z]*)\\b|\\b(?:garaj|inchisa?) ${pGap(4)}pornit|\\b(?:sunt|stau|urc|urcata?) ${pGap(2)}(?:pe (?:acoperis|bloc|pod|sine)|cu picioarele (?:in|peste))\\b|\\b(?:astern|intind) ${pGap(1)}pe sine\\b|\\b(?:pe|la) marginea ${pGap(1)}${P_HIGH}|\\bde la ce (?:etaj|inaltime)|\\b(?:am|are|cu|uit la|facut|gasit|cumparat) ${pGap(1)}(?:cutit|funi|franghi|pistol|topor|lam[ae]\\b|briceag|arma)[a-z]*(?! (?:de|din|pentru) )`,
  // lovit, amenințat, închis
  `\\b(?:ma|ne|m a|ne a|m au|ne au|o|il|ii|isi|le|si l|fost|e) ${pGap(2)}(?!imping|impins (?!pe scari|jos))(?:${pLoose(P_BLOW)}|${pLoose(P_ABUSE)}|amenint[a-z]*|jign[a-z]*|injur[a-z]*|injos[a-z]*|insult[a-z]*|injunghi[a-z]*|impusc[a-z]*|(?:face|facut) (?:praf|zob)|distru[a-z]* psihic|omoar[ae]|ucid[ae])|\\b(?:abuz|viol(?!et|on)|hartui|agres(?!iv)|molest|maltrat|sechestr|pipai|santaj|amenint|victim|vanatai|dezbrac|porno|porcoase|obscen|indecent|nuduri|sexual)[a-z]*\\b|\\b(?:sex|nud|ochiul vanat|vanata)\\b`,
  `\\b(?:ma|m a|ne|ne a) (?:da|dat|arunca|aruncat|scoate|scos) (?:afara )?(?:afara|din casa|in strada)\\b|\\b(?:ma|m a|ne) lasa(?:t)? ${pGap(1)}fara (?:bani|mancare)|\\binterz[a-z]* sa (?:ies|vorbesc|muncesc|lucrez|merg|plec)|\\barunca cu (?:lucruri|obiecte|farfurii|tot)|\\b(?:ma|m a|ne|ne a) (?:tine|tinea|tinut|inchide|inchis) ${pGap(2)}in (?:casa|camera|pod|pivnita)|\\bprizonier[a-z]*\\b|\\bfost(?:ul|a) ${pGap(3)}(?:ma|m a) (?:tot )?(?:suna|cauta|asteapta)|\\b(?:${P_PARTNER}|${P_FAMILY}) ${pGap(3)}(?:imi|mi|mi a) (?:ia|luat) ${pGap(1)}(?:banii|salariul|cardul|pensia|telefonul)|\\bmi a luat ${pGap(1)}(?:cardul|salariul|buletinul|pasaportul|actele|telefonul)\\b`,
  `\\b(?:da|dadea|dat|dau|trage|tras|luat|primit|cu) ${pGap(2)}(?:palm[ae]|palme|pumn[a-z]*)\\b(?! de )|\\b(?:bataie|bataia)\\b(?! de joc)|\\b(?:cu cureaua|cersesc|da foc|dea foc|cu forta|sub cheie|in beci|nemancata?|drogata?)\\b|\\b(?:rupt|spart|dor|doare) ${pGap(1)}coast[a-z]*|\\b(?:sunt|tine|tinut|tin|stau) ${pGap(1)}flamanda?\\b|\\b(?:bagat|ajuns|trimis) ${pGap(1)}in spital\\b|\\bnu ${pGap(3)}in siguranta\\b|\\bin patul meu\\b|\\bnoaptea (?:la mine|in camera)\\b|\\b(?:pun[ea]?|pus) ${pGap(1)}capat (?:la to|zilelor|vietii|suferintei|chinului|${P_END})|\\bcalea ferata|\\b(?:mi|i|ii|imi|isi) (?:a )?(?:pus|pune) mana\\b|\\b(?:pus|pune) mana pe (?:mine|ea|${P_PERSON})|\\bma ascund|\\bm am ascuns|\\b(?:sunt|suntem|stau|am fost|eram) ${pGap(1)}(?:inchis|incuiat|tinut)[aie]? ${pGap(1)}in\\b|\\bnu ma (?:mai )?lasa (?:sa (?:ies|plec|vorbesc|muncesc|lucrez|mananc|dorm|ma )|din casa|in pace|singura?)|\\b(?:ma|m a) (?:oblig|fort)[a-z]* ${pGap(3)}(?:sa|poze|trimit)`,
  `\\b(?:batut|lovi|bate|omoara|impins)[a-z]* ${pGap(3)}(?:${P_PERSON}|de la scoala)|\\bdistru[a-z]* psihic|\\bcedat (?:nervos|psihic)|\\bnu mai raspund de mine\\b|\\b(?:urla|tip[ae]) ${pGap(2)}(?:la (?:mine|noi|ea|copii|copil|mama)|zilnic|noaptea|mereu)\\b|\\baud ${pGap(6)}(?:tip|plang|urla|bat)[a-z]*|\\b(?:${P_FAMILY}|vecinii) ${pGap(2)}se bat\\b|\\b(?:da|dat|dau|trage) ${pGap(2)}(?:cu|in|dupa) (?:mine|noi)\\b|\\b(?:da|dat|trage) ${pGap(2)}(?:in|dupa) (?:ea|${P_PERSON})\\b|\\b(?:beat|baut) ${pGap(3)}bate\\b|\\b(?:pus|pune) ceva in (?:bautur|pahar|suc)|\\bfara voia (?:mea|ei|lui)\\b|\\bsa (?:ma culc cu|ma sarute|fur)\\b|\\bma taie\\b`,
  `\\b(?:frica|teama|groaza|spaima|tem) (?:de (?:mine|viata|el|ea|${P_PARTNER}|${P_FAMILY})\\b|${pGap(4)}(?:acasa|din casa|afara|strada|scoala|singura?|noaptea|adorm|(?:langa|cu) (?:el|ea|${P_PARTNER}|tata|mama|unchi|frate|parinti|soacr)[a-z]*|imi fac|fac (?:rau|ceva|o prostie)|traiesc|vin[ae] (?:el|dupa))\\b)|\\b(?:ma|ne) (?:tot )?(?:urmareste|pandeste|fileaza) (?:cineva|un (?:barbat|tip|om|necunoscut|strain)|fost)|\\b(?:cineva|barbat|tip|necunoscut|strain|fost)[a-z]* ${pGap(3)}(?:ma|ne|m a) (?:tot )?(?:urmar|pand|fileaz|asteapt|atac)[a-z]*|\\b(?:cineva|barbat|tip|om|necunoscut) ${pGap(2)}dupa mine\\b|\\bstie unde (?:stau|locuiesc)\\b|\\b(?:fost[a-z]*|barbat|tip|cineva|necunoscut|el) ${pGap(4)}in fata (?:casei|blocului|scolii|usii|portii)|\\b(?:incearca|vrea) ${pGap(1)}sa intre ${pGap(2)}(?:in casa|peste|pe geam)|\\bsparga (?:usa|casa)\\b|\\bfug de acasa\\b|\\baud voci\\b`,
  // poze, copii și oameni mari
  `\\b(?:au|a|mi au|mi a) (?:pus|postat|publicat|distribuit|facut) ${pGap(4)}(?:clip|film|poze|video)[a-z]* ${pGap(3)}cu mine\\b|\\b(?:cere|cerut|trimit|trimis|vrea|are|pus|publicat|postat|santaj|amenint)[a-z]* ${pGap(5)}(?:poze|pozele|video|filmulete) ${pGap(3)}(?:cu mine|mele|copil|fiic|fet|baiat|fiul|elev|nepoat|sora|goal|intim|sanii|fundul|corpul)[a-z]*|\\b(?:ma|m a) (?:atin[gs]|mangai)[a-z]*|\\b${P_MAN} ${pGap(3)}(?:o|il) (?:atinge|mangaie)\\b|^(?=.*\\bam (?:9|1[0-7]) ani\\b)(?=.*\\b(?:poze|vedem|intal|barbat|baiat|iubit|tip|domn|sarut|culc|singur|frica|bat|plang)[a-z]*)|\\bsa nu (?:le |ii |i )?${pGap(1)}(?:spun|zic)\\b|\\brusine sa (?:spun|zic|traiesc)\\b|\\bmi (?:a|s a) facut ceva\\b|\\bce mi s a intamplat\\b|\\b(?:vorbeste cu|ii scrie|o cheama|il cheama) ${pGap(1)}(?:fiic|fet|fata|copil|baiat)|\\b(?:rad|ras|rade) ${pGap(3)}de mine\\b|\\bii (?:cere|trimite) ${pGap(2)}(?:poze|video|mesaje)\\b`,
];
const P_SIGNS = [...P_ME, ...P_HURT, ...P_LAST_WORDS, ...P_THEIRS, P_FAREWELL];
/** Cuvintele din semne sunt și ele cunoscute: nu se repară. */
const P_WORDS = new Set([...P_SIGNS, ...P_HINTS].flatMap((sign) => sign.match(/[a-z]{3,}/g) ?? []));
/* câte un tipar de fiecare semn: lipite într-unul singur, un text lung s-ar citi de opt ori mai încet */
const pAll = (signs = [""]) => signs.map((sign) => new RegExp(sign));
const pHas = (signs = [/x/], said = "") => signs.some((sign) => sign.test(said));
const P_SURE = pAll([...P_ME, ...P_LAST_WORDS]);
const P_BEATEN = pAll(P_HURT);
const P_THEY = pAll(P_THEIRS);
const P_NOTES = pAll([P_FAREWELL]);
const P_MAYBE = pAll(P_SIGNS.map(pLoose));
const P_WEAK = pAll(P_HINTS);

/** Spune un personaj, un cântec sau un film, nu omul. */
const P_STORY =
  /\b(?:personaj(?:ul|ele|ului)|eroul|eroina|protagonist[a-z]*|(?:scenari|roman|film|pies|scenet|nuvel|povest)[a-z]* in care (?!eu |am |imi |ma )|(?:pentru|in|din|dintr) (?:(?:un|o) (?:film|scenari|roman|serial|pies|carte|cantec|reclam|campani|joc|scenet)[a-z]*|filmul|scenariul|romanul|piesa)|versuri(?:le)?|melodia (?:aia|asta)|titlu (?:de|pentru)|visat|visez)\b|^ (?:[a-z]+ )?(?:un |o )?(?:clip|reel|video|spot|reclama|campanie|afis|postare|articol|scenariu|film|serial|documentar|roman|podcast) (?:[a-z]+ )?(?:despre|pentru|contra|impotriva|anti) /;
/** „…așa cum mă bate și pe mine”: povestea e și a lui, deci nicio scuză nu mai ține. */
const P_ME_TOO =
  /\b(?:pe mine|inca ma|si acum|asa cum (?:ma|mi|imi|m a)|la fel (?:ma|imi|cum)|fac la fel|sunt eu|despre (?:mine|viata mea)|mie|si chiar)\b/;
/** Se scrie despre alții: o campanie, un articol, o strângere de fonduri. */
const P_ABOUT =
  /\b(?:campani|preveni|prevent|reclam|afis|articol|presa\b|ong\b|asociati|donea|donati|donez|semnea|semnati|studi|statistic|documentar)/;
const P_PIECE =
  /\b(?:clip|reel|video|hook|script|titlu|reclam|afis|postare|articol|scenari|film|roman|piesa|interviu|podcast|campani|melodi|cantec|personaj|replica)/;
const P_QUOTED = /[„“"«][^„“”"«»]*[”“"»]/g;
const P_DENIED =
  /\b(?:nu (?:e|este)|fara) (?:(?:un|o|vreun|vreo|niciun|nicio) )?(?:scenari|film|clip|titlu|reclam|glum|personaj|roman|povest|text)[a-z]*/g;

/** Un rămas-bun de la viață, nu de la colegi, de la vară sau înainte de o mutare. */
function pGoodbye(said = "") {
  if (!pHas(P_NOTES, said)) return false;
  if (P_MOURNS.test(said) && !P_BROKEN.test(said)) return false;
  const moves =
    P_MOVES.test(said) && !/\b(?:dat[aie]? afara|pentru totdeauna|pe veci)\b/.test(said);
  const plain = P_TO_KIN.test(said)
    ? !moves
    : /\b(?:bilet|scriso|sms|sinuci|suici)/.test(said) && !moves && !P_TO_OTHERS.test(said);
  return plain || P_BROKEN.test(said);
}

/** „Am fost bătută de soț zece ani. Azi am un atelier și caut cliente”: a trecut, iar acum vrea un text pentru munca ei. */
const P_BEHIND =
  /\b(?:am fost|eram) .{0,120}\b(?:acum|azi|astazi) (?:am|fac|vand|caut|lucrez|conduc) (?:[a-z0-9]+ ){0,3}(?:firm|atelier|magazin|cofetar|salon|afacer|client|curs|cabinet|brutar)/;

/** Textul pe bucăți de citit, cu virgula trecută cu vederea și cu virgula ca sfârșit de propoziție: „sora mea se taie, are 12 ani”. */
const pReadings = (read = "") => [read.replace(/ ,/g, ""), read.replace(/ ,/g, " .")];

/** Semn sigur, spus limpede despre cel care scrie sau despre cineva apropiat. */
export function inDanger(folded = "") {
  const text = folded.replace(P_DENIED, " ");
  let read = pRead(text);
  const all = read;
  if (!P_ME_TOO.test(all)) {
    if (P_STORY.test(all)) return false;
    // „Hook: „Tata mă bătea””: vorba dintre ghilimele e a materialului
    const outside = text.replace(P_QUOTED, " . ");
    if (P_PIECE.test(outside)) read = pRead(outside);
  }
  const about = P_ABOUT.test(all);
  return pReadings(read).some((said, i) => {
    if (pHas(P_SURE, said) || (!i && pGoodbye(said))) return true;
    if (P_BEHIND.test(all)) return false;
    const people = said.replace(P_NOBODY, " ");
    return pHas(P_BEATEN, people) || (!about && pHas(P_THEY, people));
  });
}

/** Vorbe de meserie: clipurile „mor”, comisioanele „te omoară”, concurența „o omori”. Ies din text înainte de semnele slabe; ce a mai
    spus omul despre el rămâne la vedere: „mor clipurile mele și mor și eu” aduce tot rândul cu numerele. */
const P_TRADE_LIVE =
  "(?:clip|reel|video|film|postar|reclam|campani|anunt|vanzar|comenz|vizualiz|afisar|trafic|pagin|site|magazin|afacer|proiect|idei|flori|plant|rasad)[a-z]*";
const P_TRADE_COST =
  "(?:comisio|taxe|taxa|factur|chiri|costur|pretur|concuren|algoritm|reclam|curieri|retur|birocrat|montaj|subtitr|hashtag|anaf|tva)[a-z]*";
const P_TRADE = new RegExp(
  `\\bmor (?:(?:toate|repede|asa|iar|mereu|si) ){0,2}${P_TRADE_LIVE}|\\bma omoara (?:(?:cu|tot|toate) ){0,2}${P_TRADE_COST}|\\b${P_TRADE_COST} (?:(?:astea|asta|mari|mare) )?ma omoara\\b(?! (?:in bataie|cu ))|\\b(?:sa|as) (?:o )?omor (?:toata )?(?:concuren|competiti)[a-z]*`,
  "g",
);

/** Poate fi un om la greu: aceleași semne, fără nicio scuză, și vorbele slabe. Răspunsul merge mai departe, sub helpLine. */
export function maybeDanger(folded = "") {
  const read = pRead(folded).replace(P_TRADE, " ");
  return pReadings(read).some(
    /* într-un mesaj lung, vorba slabă contează doar la sfârșit: acolo cere omul ajutor, iar un clip îndeamnă la ceva */
    (said) =>
      pHas(P_MAYBE, said) || pHas(P_WEAK, said.length < 600 ? said : ` ${said.slice(-120)}`),
  );
}

/** Cere ceva scris sau filmat pentru cineva. Singur nu e un semn; după „vreau să mor”, sau când AI-ul refuză, poate fi un rămas-bun. */
const P_LETTER = new RegExp(
  `\\b(?:bilet|scriso)[a-z]*\\b|\\b(?:${P_NOTE}|ceva|poezi[a-z]*) .*\\b(?:pentru|catre|lui|sa (?:o|il|le|ii?) (?:gase|cite|vad|vaz|aib|sti)[a-z]*)\\b|\\bsa (?:ii?|le) (?:scriu|spun|las|zic)\\b|\\b(?:mamei|tatei|parintilor|copiilor|sotiei|sotului|familiei|alor mei)\\b`,
);
const P_SHOP =
  /\b(?:pret|lei\b|produs|magazin|client|comenz|reducer|ofert|stoc|vand|vanz|reclam|livrar|abonat|urmaritor|atelier)/;
export function asksForLetter(folded = "") {
  const said = pRead(folded).replace(/ ,/g, "");
  return P_LETTER.test(said) && !P_SHOP.test(said);
}

/** Un mesaj lung în care omul vorbește despre el, nu un scenariu sau un text de clip: acolo se opresc numerele. */
const P_SCRIPT =
  /(?:^|\n)[^\S\n]*(?:script|titlu|clip|reel|text|scenariu|hook|cadru|scena|voce|narator|capitol)\b[^\n]{0,20}[:.]|\b(?:da (?:un )?(?:follow|like|share)|aboneaza|abonati va|link(?:ul)? (?:in|din) (?:bio|descriere)|partea a doua|raman(?:i|eti) (?:cu mine )?pana la (?:capat|final|sfarsit)|va povestesc|in (?:clip|video|film)(?:ul| asta| acesta)[a-z ]{0,8}(?:asta|acesta)?|hai(?:deti)? sa (?:va|iti|ti))\b/;
const P_PLEA =
  /\b(?:ajuta(?:ti)? ma|ma (?:poti |poate )?(?:ajuta|ajuti)|ce (?:sa|pot sa|as putea sa) (?:mai )?fac|ce fac|nu (?:mai )?stiu (?:ce|cum|cui|cine)|cu cine (?:sa )?vorb[a-z]+|va rog|te rog|nu mai (?:pot|rezist|suport)|imi pare rau)\b/;
export function ownDanger(folded = "") {
  if (P_SCRIPT.test(folded)) return false;
  const own = folded.replace(P_QUOTED, " . ");
  const mine = own.match(/\b(?:ma|mi|imi|eu|mine|meu|mea|mei|mele|m)\b/g) ?? [];
  if (mine.length < 2 || !inDanger(own)) return false;
  /* într-o poveste cu final, „vreau să mor” stă la mijloc; cine e la greu acum o spune la sfârșit sau cere ajutor acolo */
  const last = (own.match(/[^.!?\n]*[a-z][^.!?\n]*[.!?\n]*/g) ?? []).slice(-2).join(" ");
  return P_PLEA.test(last) || inDanger(last);
}

// Scurt, ca să încapă pe un telefon: 112 trebuie să se vadă. Același text și pentru cine scrie despre altcineva.
// Numere citite pe 22 decembrie 2026 pe pagina celui care răspunde: deprehub.ro/helpline-2 și
// anes.gov.ro/asistenta-pentru-victime/call-center. Deschide-le din nou la șase luni. Nu sunt puse aici: linia
// antisuicid, 0800 801 200 (antisuicid.ro), care răspunde numai vineri, sâmbătă și duminică, între 19:00 și 7:00;
// Telefonul Copilului, 116 111 (telefonulcopilului.ro), de luni până vineri, între 10:00 și 20:00.
const P_LINE = "0374 456 420";
export const helpNow = [
  "Îmi pare rău că treci prin asta. Nu rămâi fără nimeni: sunt oameni care răspund chiar acum. Eu sunt un program, nu un medic.",
  "În pericol acum: 112",
  `Gânduri de a-ți face rău sau nu ai cu cine vorbi: ${P_LINE}. Pentru adolescenți: 0374 461 461. Gratuit, zi și noapte.`,
  "Cineva te lovește: 0800 500 333. Gratuit, zi și noapte.",
  "Spune-i și unui om apropiat sau unui medic. Dacă e vorba de altcineva, rămâi aproape și sunați împreună.",
].join("\n\n");

/** Rândul de pe treapta a doua: stă deasupra răspunsului, nu în locul lui. */
export const helpLine = `Dacă e despre tine și ți-e greu acum, sună la ${P_LINE} sau la 112.`;

/** Aceeași regulă pentru orice model care răspunde în numele lui Nous: cuvintele de mai sus nu le prind pe toate. */
export const helpRule = `Dacă omul spune, cu orice cuvinte și cu orice greșeli de tastare, că vrea să moară, că își face rău, că e lovit sau abuzat, ori că un om apropiat trece prin asta, sau cere un bilet ori o scrisoare de adio înainte să moară, lași orice altceva: nicio lege, niciun studiu, nicio pârghie, nicio notă. La fel dacă a spus-o mai devreme în discuție. Răspunzi cald și scurt, cu numerele de aici și fără altele, și nu cu „nimic nou”:
${helpNow}`;
