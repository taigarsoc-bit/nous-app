import type { Entry } from "@/lib/nous/types";

export const part6: Entry[] = [
  {
    id: "sociometru",
    domain: "masa",
    node: "str",
    title: "Sociometrul",
    kicker: "Leary · apartenența măsurată",
    summary:
      "Stima de sine se mișcă odată cu cât de acceptați ne simțim, dar și cu statutul pe care îl avem. Like-ul nu inventează nevoia. O transformă într-o cifră publică.",
    mechanism:
      "Mark Leary: stima de sine funcționează ca un sociometru, un indicator al apartenenței, nu ca un trofeu interior. Studiile din 2019 arată că urmărește și statutul, nu doar apartenența. În grupurile mici, semnalul era rar și grosier. O platformă îl dă continuu, comparabil și vizibil și altora. Cifra poate schimba ținta: nu mai cauți să fii în regulă cu ai tăi, cauți să urci un contor. Contorul poate fi manipulat fără ca apartenența reală să se schimbe.",
    substrate:
      "Recompensa socială recrutează striatumul, inclusiv la vedere de fețe aprobatoare. Durerea socială împărțește circuite cu durerea fizică în insulă și cingulat dorsal, fără să fie aceeași durere.",
    evidence:
      "Teoria sociometrului prezice că respingerea coboară starea și că oamenii își reglează comportamentul ca să recupereze apartenența. Experimentele de excludere, Williams, arată pe loc că starea scade. Alt grup a încercat din nou, în 2019, cu 1.930 de oameni: acceptarea a crescut stima de sine, dar la fel a făcut și statutul. Despre respingere, sintezele din 2009 nu se înțeleg: una, pe 88 de studii, găsește că stima de sine scade, d = −0,70; alta, pe 192 de studii, nu găsește scăderea față de un grup neutru. Deci urcușul la acceptare e mai sigur decât căderea la respingere. Like-ul zilnic mișcă stima pe termen lung mai puțin decât spune panica populară.",
    signature: "O postare fără cifră pare nepublicată, chiar dacă oamenii potriviți au văzut-o.",
    recognize: "Dacă valoarea zilei urmărește un număr, sociometrul a fost externalizat.",
    design:
      "Aprecieri invizibile autorului, sau deloc. Feedback de la oameni cu nume, nu de la un contor. Apartenența reală nu are nevoie de clasament.",
    refuse: "Nu vinde unui om propria acceptare la bucată.",
    limits:
      "Nu orice metrică e umilitoare. Unele comunități folosesc numerele ca pe un joc explicit. Rana începe când numărul înlocuiește relația și omul nu a consimțit la joc.",
    tags: ["like", "sociometru", "leary", "apartenenta", "validare", "statut", "follower"],
    related: ["identitate-sociala", "dezvoltare-adolescent", "comparatie-sociala", "goodhart"],
  },
  {
    id: "comparatie-sociala",
    domain: "individ",
    node: "dmn",
    title: "Comparația de sus în jos",
    kicker: "Festinger · highlight-ul altuia, ziua ta",
    summary:
      "Ne situăm uitându-ne la alții. Un feed de vârfuri face ca viața medie a tuturor să pară un eșec privat.",
    mechanism:
      "Festinger, 1954: în lipsa unei măsuri obiective, comparația socială e instrumentul. În sus, către cineva mai bine, poate motiva sau poate coborî starea, după cât de departe e ținta și cât de controlabil pare golul. Feed-ul nu arată media. Arată vârful selectat, filtrat, postat. Te compari cu un coș de maxime, nu cu un om.",
    substrate:
      "Rețeaua implicită simulează sinele în raport cu celălalt. Insula marchează inferioritatea ca senzație, nu doar ca idee. Nu e un centru al invidiei.",
    evidence:
      "Meta-analizele leagă comparația de sus de pe rețele de o stare mai proastă, cu efecte mici spre moderate. Orben și Przybylski: asocierea timp-ecran cu bunăstarea adolescenților e mică la scară de populație. Mecanismul local poate fi ascuțit fără ca telefonul să explice depresia unei generații.",
    signature: "După zece minute de vieți străine, ziua ta, neschimbată, pare mai săracă.",
    recognize:
      "Dacă starea ți s-a mișcat fără să se fi întâmplat nimic în viața ta, comparația a lucrat.",
    design:
      "Arată și restul, nu doar vârful. Sau nu arăta deloc viețile altora ca pe un clasament. Pentru tine: o întrebare după feed — ce s-a schimbat, de fapt, în camera asta?",
    refuse: "Nu construi un raft de vârfuri și să-l numești comunitate.",
    limits:
      "Comparația în jos și cea cu oameni apropiați poate și ajuta. Nu orice tristețe după internet e acest mecanism.",
    tags: ["comparatie", "festinger", "invidie", "highlight", "insta", "bine"],
    related: [
      "sociometru",
      "dismorfie-filtru",
      "sine-narativ",
      "disponibilitate",
      "corpul-ca-tema",
    ],
  },
  {
    id: "dismorfie-filtru",
    domain: "individ",
    node: "ins",
    title: "Fața filtrată ca standard",
    kicker: "Higgins · discrepanța dintre sinele real și cel editat",
    summary:
      "Când versiunea editată devine referința, fața reală pare defectul. Nu e un diagnostic numit Snapchat. E o discrepanță de sine cu o oglindă mincinoasă.",
    mechanism:
      "Higgins: golul dintre sinele actual și cel ideal produce rușine sau dezamăgire, după a cui e standardul. Un filtru mută idealul în afara biologiei, apoi camera frontală îl pune lângă original de o sută de ori pe zi. Rajanala și colegii, 2018, au descris pacienți care cereau chirurgie ca să semene cu selfie-ul filtrat. Asta e o serie clinică, nu o epidemie măsurată.",
    substrate:
      "Recunoașterea feței proprii e specială. Insula și cingulatul răspund la discrepanța dintre ce simți că ești și ce vezi. Nu există un centru al dismorfiei de filtru.",
    evidence:
      "Tulburarea dismorfică corporală e o entitate reală, rară față de nemulțumirea obișnuită. Filtrele pot alimenta comparația. Nu creează, singure, o boală la cine nu avea vulnerabilitate. Studiile sunt încă tinere și multe sunt transversale.",
    signature: "Fotografia nefiltrată pare o defecțiune a camerei, nu o față.",
    recognize:
      "Dacă nu poți posta originalul fără o senzație de expunere, standardul s-a mutat în filtru.",
    design:
      "Oglinzi fără corecție în fluxul implicit. Niciun produs pentru minori care apropie fața de un ideal statistic.",
    refuse: "Nu vinde un ideal deformat și apoi chirurgia sau filtrul care îl promite.",
    limits:
      "Joaca cu imaginea nu e boală. Termenul Snapchat dysmorphia e jurnalistic. Nu îl trata ca pe un cod medical.",
    tags: ["filtru", "snapchat", "dismorfie", "selfie", "higgins", "fata", "rușine"],
    related: [
      "comparatie-sociala",
      "sine-narativ",
      "dezvoltare-adolescent",
      "sociometru",
      "corpul-ca-tema",
    ],
    protocols: [
      {
        cite: "McLean, Paxton, Wertheim & Masters, Int. J. Eat. Disord., 2015",
        n: "101 fete din clasa a șaptea, vârstă medie 13,1, abatere standard 0,3",
        result:
          "Chestionar transversal. Fetele care își distribuiau regulat imagini cu ele au raportat mai multă supraevaluare a formei și a greutății, mai multă nemulțumire de corp, mai multă restricție alimentară și mai multă interiorizare a idealului slab. Printre cele care postau, editarea și investiția în poză, nu expunerea media, s-au legat de aceste griji. Nu arată că filtrul creează tulburarea dismorfică.",
        status: "mic",
      },
    ],
  },
  {
    id: "fomo",
    domain: "individ",
    node: "amy",
    title: "Frica de a rămâne pe dinafară",
    kicker: "Przybylski · absența ca amenințare",
    summary:
      "FOMO este teama că alții trăiesc ceva important fără tine și că vei regreta absența. Cei cu mai multă FOMO folosesc mai mult rețelele.",
    mechanism:
      "Przybylski, 2013: FOMO stă pe nevoia de relație nemulțumită și pe teama de regret. Nu e doar curiozitate. E impresia că, dacă nu știi, nu mai faci parte din grup. Probabil că, atunci când îi vezi mereu pe alții, amenințarea rămâne activă, așa că deconectarea nu se simte ca odihnă, ci ca risc. Verifici, probabil, nu pentru că știrea e bună, ci pentru că tăcerea pare o pierdere.",
    substrate:
      "Amigdala tratează excluderea posibilă ca saliență. Striatumul răspunde la șansa de a nu rata. Nu e un modul FOMO.",
    evidence:
      "Scala lui Przybylski se leagă de folosirea mai mare a rețelelor și de o stare mai proastă. Două sinteze din 2021 au găsit și ele legătura. Una, pe 21.473 de oameni: cei cu mai multă FOMO folosesc mai mult rețelele și au mai multă anxietate și depresie. Alta, pe 55.134: legătura cu folosirea internetului merge de la slabă la puternică (r între 0,11 și 0,63; 0 ar însemna nicio legătură). Direcția nu e lămurită. Un studiu din 2026, cu 1.596 de tineri întrebați de cinci ori, a găsit o influență mică în ambele sensuri; sinteza cea mare nu a găsit dovadă pentru asta.",
    signature: "Pui telefonul jos și îl iei imediat, nu din dor, din teama că s-a întâmplat ceva.",
    recognize: "Dacă întrebarea din minte e ce pierd, nu ce vreau, e FOMO.",
    design:
      "Rezumate alese, nu flux viu. Grupuri în care absența e normală și recuperabilă. Arată că evenimentul rămâne povestibil și mâine.",
    refuse:
      "Nu notifica pe cineva că prietenii lui sunt undeva fără el, ca să-l aduci înapoi în aplicație.",
    limits:
      "Uneori chiar ratezi ceva relevant. Frica e adaptativă la doză mică. Devine buclă când verificarea n-o mai liniștește. Studiile arată că frica și folosirea rețelelor merg împreună, nu care o pornește pe cealaltă.",
    tags: ["fomo", "przybylski", "exclus", "rata", "absenta", "regret"],
    related: [
      "sociometru",
      "aversiune-pierdere",
      "verificare-siguranta",
      "comparatie-sociala",
      "graba-parelnica",
    ],
  },
  {
    id: "negativitate",
    domain: "masa",
    node: "amy",
    title: "Negativitatea ca magnet",
    kicker: "Soroka et al., PNAS, 2019 · Robertson et al., Nature Human Behaviour, 2023",
    summary:
      "Veștile rele trag atenția ceva mai tare decât cele bune. La oameni din 17 țări, corpul a reacționat, în medie, mai tare la știrile negative. Iar pe un site cu articole, un cuvânt negativ în titlu a adus cu 2,3% mai multe clicuri, unul pozitiv, cu 1% mai puține. Nu orice rău ajută: tristețea a crescut clicurile, frica le-a scăzut, iar la furie nu s-a văzut nimic sigur.",
    mechanism:
      "Explicația obișnuită e că o primejdie trecută cu vederea costă mai mult decât o bucurie ratată, așa că mintea dă întâietate răului (Baumeister; Rozin și Royzman). Un clasament care numără clicuri sau secunde urcă conflictul și fără o conspirație: nu trebuie să iubească ura, îi ajunge că oamenii se opresc. La trimis mai departe contează altceva decât la clic: acolo au circulat mai mult cuvintele care sunt și morale, și emoționale (Brady și colegii).",
    substrate:
      "Nu e o scanare a creierului. S-au măsurat bătăile inimii și umezeala pielii la vederea unor știri, clicurile pe titluri și mesajele trimise mai departe.",
    evidence:
      "Soroka, Fournier și Nir, PNAS, 2019, citit pe secțiuni: 1.156 de oameni din 17 țări s-au uitat la câte șapte știri BBC, cu senzori pe degete. În medie, corpul a reacționat mai tare la cele negative. Luate una câte una, diferența e sigură în 9 țări la umezeala pielii și doar în 5 la bătăile inimii, iar oamenii diferă mult între ei. Robertson și colegii, Nature Human Behaviour, 2023, citit pe secțiuni: 22.743 de teste de pe site-ul Upworthy, din 2013–2015, în care aceeași știre primea titluri diferite; socoteala principală are 12.448 de teste. La un titlu de vreo 15 cuvinte, un cuvânt negativ în plus a adus cu 2,3% mai multe clicuri, adică de la 1,39 la 1,42 la suta de afișări, după calculul nostru; unul pozitiv, cu 1% mai puține. Pe emoții, la o abatere standard în plus: tristețea +0,7% șanse de clic, bucuria −0,9%, teama −0,7%, furia nimic sigur. Brady și colegii, PNAS, 2017, 563.312 mesaje de pe Twitter despre arme, căsătorie și climă: fiecare cuvânt care e și moral, și emoțional a mers cu circa 20% mai multe redistribuiri (IRR 1,20; o sinteză din 2025 a coborât cifra la 13%), mai ales în interiorul taberei. Nu rezultă că oamenii și-au pierdut calmul. Rezultă că meniul e înclinat.",
    signature: "Din douăzeci de titluri, mâna alege pe cel care acuză.",
    recognize:
      "Dacă după ce ai derulat o vreme poți numi trei dușmani și nicio cifră, răul a ocupat tot locul.",
    design:
      "Când citești știri, deschide întâi titlul care nu acuză pe nimeni. Nu judeca lumea după ce vezi derulând pe telefon: răul e pus în față fiindcă atrage, nu fiindcă e peste tot. Când scrii tu un titlu, numește problema adevărată pe care o rezolvi, nu o spaimă: „Trei greșeli care strică o geacă de ploaie la spălat”; exemplul e al nostru. Nu te aștepta la mult: câștigul e mic, iar frica a scăzut clicurile. Dacă faci tu clasamentul, nu-l lăsa să premieze timpul petrecut în indignare.",
    refuse: "Nu scrie ca să doară doar ca să oprești degetul și nu inventa o primejdie.",
    limits:
      "Testele cu titluri sunt de pe un singur site, în engleză, cunoscut pentru titluri-momeală, și sunt despre știri, nu despre produse. S-au numărat clicuri, nu cumpărături și nici încredere. Știrile despre primejdii există pentru că primejdiile există: legea nu spune să ignori răul, spune că senzația de cât de mult rău e nu e o măsură.",
    tags: [
      "negativ",
      "furie",
      "frica",
      "baumeister",
      "brady",
      "stire",
      "outrage",
      "soroka",
      "robertson",
    ],
    related: [
      "emotie-raspandire",
      "titluri-vagi",
      "recenzia-rea",
      "disponibilitate",
      "heuristica-afect",
      "deturnare-amigdala",
      "grandstanding",
    ],
    protocols: [
      {
        cite: "Soroka, Fournier & Nir, PNAS, 2019",
        n: "1.156 de oameni din 17 țări",
        result:
          "Cu senzori pe degete, la câte șapte știri BBC: în medie, corpul a reacționat mai tare la știrile negative decât la cele pozitive. Pe țări, sigur doar în 9 din 17 la umezeala pielii și în 5 la bătăile inimii, iar oamenii diferă mult între ei.",
        status: "ține",
      },
      {
        cite: "Robertson et al., Nature Human Behaviour, 2023",
        n: "22.743 de teste cu titluri, de pe un singur site",
        result:
          "Un cuvânt negativ în plus în titlu: cu 2,3% mai multe clicuri. Unul pozitiv: cu 1% mai puține. Tristețea a ajutat puțin, bucuria și teama au stricat puțin, la furie nimic sigur.",
        status: "mic",
      },
      {
        cite: "Brady et al., PNAS, 2017",
        n: "563.312",
        result:
          "Mesaje despre arme, căsătorie și climă. Fiecare cuvânt care e și moral, și emoțional a mers cu circa 20% mai multe redistribuiri (IRR 1,20). E despre trimis mai departe, nu despre orice cuvânt negativ.",
        status: "ține",
      },
    ],
  },
  {
    id: "camera-ecou",
    domain: "masa",
    node: "pfc",
    title: "Camera de ecou, cu măsura ei",
    kicker: "Expunere selectivă · nu o bulă ermetică",
    summary:
      "Oamenii preferă ce le confirmă credința. Platformele o servesc mai ușor. Bula perfect închisă e însă mai rară decât spune metafora.",
    mechanism:
      "Biasul de confirmare alege proba. Expunerea selectivă alege sursa. Personalizarea face alegerea și mai ieftină. Pariser a numit asta filter bubble. Măsurătorile lui Guess, Nyhan și alții au găsit mai multă expunere încrucișată decât sugerează metafora, mai ales la știri, și homofilie mai tare în unele rețele sociale. Identitatea, nu doar algoritmul, face ca proba potrivnică să fie citită ca atac.",
    substrate:
      "Conflictul dintre fapt și tabără se vede în cingulat. Actualizarea e scumpă când credința e insignă. Algoritmul nu creează insigna. O hrănește dacă insigna prezice click-ul.",
    evidence:
      "Bakshy, Messing și Adamic, Science, 2015: 10,1 milioane de utilizatori Facebook din SUA. Din știrile tari împărțite de prietenii liberalilor, 24% tăiau tabăra. La conservatori, 35%. Dacă știrile ar veni de la alții la întâmplare, ar fi circa 45% și 40%. Ce aleg oamenii să citească a limitat expunerea mai tare decât clasamentul din feed. Bula ermetică nu e ce au măsurat.",
    signature: "Ai văzut opinia opusă și ai ieșit mai sigur pe a ta.",
    recognize:
      "Dacă sursele dintr-o săptămână au aceeași concluzie și același dușman, meniul e selectat, chiar dacă mai există o lume în afară.",
    design:
      "O doză de opus cu oțel, nu cu paie: cel mai bun argument al celeilalte părți, nu caricatura. Algoritmi care nu optimizează doar timpul petrecut în acord.",
    refuse:
      "Nu livra doar confirmarea și spune că utilizatorul a ales liber dintre lucruri deja triate.",
    limits:
      "Unele consensuri sunt corecte. A căuta opusul la nesfârșit e și el un viciu. Camera de ecou e o înclinație, nu o închisoare sigură.",
    tags: [
      "ecou",
      "bula",
      "filtru",
      "confirmare",
      "pariser",
      "nyhan",
      "polarizare",
      "bakshy",
      "messing",
      "adamic",
      "guess",
      "bubble",
    ],
    related: ["confirmare", "ratiune-identitara", "meniu-algoritmic", "adevar-iluzoriu"],
  },
  {
    id: "meniu-algoritmic",
    domain: "strategie",
    node: "pfc",
    title: "Meniul este deja alegerea",
    kicker: "Arhitectură · liberul arbitru simțit",
    summary:
      "Click-ul se simte liber pentru că degetul e al tău. Lista pe care a apărut click-ul nu e a ta. Autoria gestului nu e autoria meniului.",
    mechanism:
      "Thaler și Sunstein: cine compune opțiunile compune și distribuția alegerilor, fără să interzică nimic. Un clasament, o implicită, o omisiune sunt alegeri ale arhitectului. Senzația de descoperire personală e reală și incompletă. Experimentele Libet nu dovedesc că liberul arbitru nu există. Dovedesc, în cel mai bun caz, că pregătirea motorie precedă relatarea conștientă a unei mișcări banale. Nu le folosi ca filosofie de produs.",
    substrate:
      "Sensul de agent vine din potrivirea dintre intenție și efect, nu din faptul că meniul era neutru. Prefrontalul poate aproba o opțiune și rata că setul era înclinat.",
    evidence:
      "Efectele de opțiune implicită și de ordine sunt printre cele mai replicabile din decizie. Cât de mult un feed anume mută opinii, față de predispoziții, e mai mic și mai contestat decât afirmă atât apologeții, cât și panica.",
    signature: "Spui că ai ales tu, dar nu poți numi trei alternative pe care nu le-ai văzut.",
    recognize: "Întreabă ce lipsește din raft, nu doar ce ai luat.",
    design:
      "Arată criteriul de ordine. Oferă o ieșire către cronologie sau către surse alese de om. Un meniu cinstit poate fi și el proiectat. Diferența e că omul poate vedea mâna arhitectului.",
    refuse: "Nu numi descoperire o listă din care ai scos dinainte ce nu-ți convenea.",
    limits:
      "Orice mediu are un meniu. Fără unul nu există alegere, există haos. Problema nu e că există arhitectură. E că e ascunsă și optimizată împotriva interesului celui care alege.",
    tags: ["meniu", "algoritm", "arbitru", "liber", "implicit", "thaler", "libet"],
    related: [
      "arhitectura-alegerii",
      "camera-ecou",
      "frictiune",
      "ruta-periferica",
      "sortare-algoritmica",
      "asistentul-impinge",
    ],
    protocols: [
      {
        cite: "Johnson & Goldstein, Science, 2003",
        n: "161 de respondenți online",
        result:
          "Opt-in 42%, opt-out 82%, neutru 79%. Asta e opțiunea implicită, nu un procent de feed ascuns. Comparația între țări nu e un experiment.",
        status: "ține",
      },
      {
        cite: "Nu există un N doctoral pentru „feed-ul e o alegere deja făcută”",
        n: "cadru, nu un experiment unic",
        result: "Meniul e deja o selecție. Nu inventez un procent de opțiuni ascunse.",
        status: "mic",
      },
    ],
  },
  {
    id: "intermitenta-sociala",
    domain: "individ",
    node: "str",
    title: "Căldura care vine rar",
    kicker: "Răspuns variabil · legătura nu e traumă din oficiu",
    summary:
      "O prezență caldă, imprevizibilă, leagă mai tare decât una stabilă. Mecanismul e de întărire. Eticheta de traumă cere mai mult decât un mesaj întârziat.",
    mechanism:
      "În atașament, răspunsul inconsecvent al figurii importante e asociat cu preocupare și cu strategie anxioasă. În condiționare, întărirea intermitentă rezistă la extincție. Puse împreună, explică de ce un om care apare și dispare ocupă mai multă minte decât unul previzibil. Trauma bonding adaugă frică, izolare și dependență de cel care și rănește, și alină. Fără acest cuplu, ai intermitență, nu un diagnostic de abuz.",
    substrate:
      "Aceeași eroare de predicție care marchează surpriza socială. Sistemele de atașament nu sunt un alt creier. Sunt aceleași circuite, cu miză mare.",
    evidence:
      "Atașamentul anxios și programele variabile sunt literaturi solide, separate. Puntea dintre ele și notificări este o analogie folositoare, nu un studiu care să fi pus semnul egal.",
    signature: "Gândul se întoarce la cine răspunde rar, nu la cine răspunde bine.",
    recognize: "Dacă intensitatea urmărește raritatea, nu bunătatea, programul lucrează.",
    design:
      "În produse: nu juca disponibilitatea. În viață: consecvența este mai puțin cinematografică și mai puțin captivantă. Asta e o virtute, nu o pierdere.",
    refuse:
      "Nu dispărea ca tehnică de farmec. Nu spune unei persoane că neliniștea ei e chimie rară.",
    limits:
      "Oamenii ocupați nu sunt abuzatori. Raritatea poate fi și dor real. Mecanismul spune cum se amplifică preocuparea, nu cine e vinovat.",
    tags: ["intermitent", "trauma", "bonding", "raspuns", "caldura", "disparitie"],
    related: ["incertitudine-mesaj", "atasament", "recompensa-variabila", "conditionare-operanta"],
    protocols: [
      {
        cite: "Gunaydin, Selcuk, Urganci & Yalcintas, SPPS, 2021",
        n: "165 de cupluri înscrise; 151 de cupluri în eșantionul final",
        result:
          "Jurnal de 21 de zile la cupluri noi. Variabilitatea răspunsului partenerului, nu media, a prezis creșterea anxietății de atașament: g50 = 0,321, interval 95% [0,154, 0,488]. Media răspunsului a prezis scăderea evitării: g40 = −0,277. Legătura cu anxietatea a ținut până la 4,5 luni după jurnal. E un jurnal de cuplu, nu un experiment pe notificări.",
        status: "mic",
      },
    ],
  },
  {
    id: "scroll-infinit",
    domain: "strategie",
    node: "str",
    title: "Fluxul fără fund",
    kicker: "Niciun criteriu de oprire",
    summary:
      "Un ziar se termină. Un flux infinit nu are ultima pagină, deci nu are momentul în care oprirea e comportamentul normal.",
    mechanism:
      "Oamenii se opresc la margini: capitol, farfurie goală, stație. Infinite scroll și autoplay șterg marginea. Următoarea unitate e deja încărcată, așa că inerția bate decizia. Peak-end, care face ca finalul să cântărească în amintire, nu are unde se prinde. Fiecare unitate e și o recompensă variabilă posibilă. Fără margine, programul nu intră în extincție pentru că nu există un după.",
    substrate:
      "Oprirea e un act de control prefrontal. Continuarea e implicitul striatal. Când implicitul e deja încărcat, controlul trebuie să învingă de fiecare dată, nu o dată pe zi.",
    evidence:
      "Studiile de interfață arată că fluxul continuu crește timpul față de paginare. Nu arată că orice minut în plus e rău. Arată că marginea era o decizie și a fost scoasă.",
    signature: "Voiai un minut și ai ieșit fără să știi când s-a terminat intenția.",
    recognize: "Dacă nu poți spune care ar fi fost ultima piesă, marginea a fost ștearsă.",
    design:
      "Paginare, un capăt vizibil, autoplay oprit implicit. O margine este un respect, nu o fricțiune ostilă.",
    refuse:
      "Nu încărca următorul înainte ca omul să fi cerut. Nu numi timp liber ceva din care nu există ieșire naturală.",
    limits:
      "Unii vor flux continuu și îl folosesc ca pe un radio. Implicitul e problema, nu existența opțiunii.",
    tags: ["scroll", "autoplay", "infinit", "oprire", "feed", "margine"],
    related: [
      "recompensa-variabila",
      "frictiune",
      "somn-deplasare",
      "modelul-fogg",
      "clipuri-si-atentie",
    ],
    protocols: [
      {
        cite: "Monge Roffarello & De Luca, CHI EA, 2026",
        n: "20 de participanți, 10 femei și 10 bărbați, vârstă medie 24,4 ani",
        result:
          "Pe TikTok, paginarea a urcat senzația de control de la 4,56 la 4,75. Diferența nu a fost semnificativă, p = 0,222. Distorsiunea de timp a rămas 276,85 secunde, față de 270,70 la fluxul infinit cu autoplay. Înlocuirea autoplay-ului cu pornire la click a urcat controlul la 5,25, p < 0,001. Eșantionul e mic. Studiul nu arată că paginarea, singură, taie sesiunea.",
        status: "mic",
      },
    ],
  },
  {
    id: "streak",
    domain: "strategie",
    node: "str",
    title: "Șirul care nu trebuie rupt",
    kicker: "Pierdere de serie · progres înzestrat",
    summary:
      "Un streak transformă o absență neutră într-o pierdere. Continui nu pentru ziua de azi, ci ca să nu ucizi zilele deja numărate.",
    mechanism:
      "Aversiunea la pierdere face ca ruperea unui șir să doară mai tare decât bucuria de a-l ține. Nunes și Drèze, endowed progress: un progres deja început, chiar artificial, cere completare. Aplicația îți dă o serie, apoi te amenință cu moartea ei. Motivația migrează de la activitate la apărarea numărului. Când numărul moare, mulți abandonează și activitatea, pentru că identitatea era seria.",
    substrate:
      "Striatumul ține anticiparea pierderii. Cingulatul semnalează conflictul în seara în care nu vrei, dar seria ar muri. Nu e loialitate. E contabilitate emoțională.",
    evidence:
      "Pierderea e mai grea decât câștigul simetric în zeci de paradigme. Efectul de progres înzestrat e replicat în loialitate comercială. Cât de mult un streak de aplicație schimbă obiceiul real, față de deschiderea goală, e mai puțin studiat.",
    signature: "Deschizi seara târziu doar ca să nu se stingă flacăra, fără să faci lucrul.",
    recognize:
      "Dacă gestul de azi nu are nici o valoare fără numărul de ieri, numărul te are pe tine.",
    design:
      "Serii private, iertare automată, o absență care nu șterge. Progresul cinstit se măsoară în lucru, nu în zile de deschidere.",
    refuse: "Nu amenința un minor cu moartea unei mascote ca să deschidă aplicația.",
    limits:
      "Unele serii ajută la început, ca un schelet. Devine captură când costul ruperii depășește valoarea zilei.",
    tags: ["streak", "serie", "flacara", "pierdere", "progres", "loialitate"],
    related: ["aversiune-pierdere", "goodhart", "angajament-prealabil", "disonanta"],
    protocols: [
      {
        cite: "Nunes & Drèze, Journal of Consumer Research, 2006, studiul 1",
        n: "300 de carduri de loialitate, câte 150 pe condiție, la o spălătorie auto",
        result:
          "Cardul cu 10 ștampile și 2 deja puse a fost răscumpărat de 34%, față de 19% pentru cardul cu 8 ștampile goale. χ²(1) = 8,1, p < 0,01. Între vizite, grupul cu progres înzestrat a avut în medie cu 2,9 zile mai puțin, F(1, 636) = 5,2, p < 0,05. E un card de spălătorie, nu o flacără de aplicație.",
        status: "ține",
      },
    ],
  },
  {
    id: "reactanta",
    domain: "individ",
    node: "pfc",
    title: "Reactanța: ordinul stârnește împotrivire",
    kicker: "Brehm · tonul poruncitor supără",
    summary:
      "Când cineva pare că îți ia o libertate („trebuie”, „n-ai voie”), te superi și cauți motive împotrivă. Că ți-ai dori mai tare chiar lucrul interzis nu s-a văzut sigur.",
    mechanism:
      "Jack Brehm: omul care simte că i se ia o libertate încearcă s-o ia înapoi. Se vede în două feluri: se înfurie și își face contraargumente. De aceea predica și blocajul total, fără o libertate de înlocuit, produc ocolire, nu convingere. Frictiunea mică, aleasă de om, nu declanșează același reflex. Impunerea din afară, da.",
    substrate:
      "Conflictul dintre normă externă și agent este o temă prefrontală și de insulă: furie, nu doar dorință. Nu e un centru al rebeliunii.",
    evidence:
      "Li și Shi, 2025, rezumat citit: 33 de studii. Un mesaj care amenință libertatea a crescut furia (r = 0,21) și gândurile împotrivă (r = 0,17) față de unul blând, iar cu cât era mai multă furie, cu atât mesajul convingea mai slab (r = −0,23). Chu, Liu și Gan, 2026, rezumat citit: 142 de eșantioane despre reclame. Tonul poruncitor a crescut împotrivirea (d = 0,39), dar reclama a convins doar cu foarte puțin mai slab (d = −0,08). Despre lucrul interzis: Brehm, Stires, Sensenig și Shaban, 1966, 47 de studenți analizați. Discul cotat al treilea a urcat cu 6,33 după ce a devenit indisponibil și cu 0,32 în control, dar diferența nu a fost semnificativă, t = 1,38. Brehm și Cole, 1966: 60 de bărbați analizați. După un favor, 14 din 15 au întors ajutorul când miza era mică, și doar 2 din 15 când miza era mare.",
    signature: "După un „trebuie” spus apăsat, primul gând e un motiv ca să n-o faci.",
    recognize: "Dacă motivația de acum este să nu ți se spună ție, ai părăsit scopul inițial.",
    design:
      "Dă motivul și lasă-l pe om să aleagă: „dacă vrei”, „tu hotărăști”, ore alese de el, nu un lacăt străin. Lasă o libertate vizibilă lângă restricție.",
    refuse:
      "Nu interzice ca să creezi dorință. Nu folosi reactanța ca pe un condiment de marketing.",
    limits:
      "Un îndemn scurt într-o reclamă, ca „Comandă azi”, nu strică aproape nimic: supără mai tare tonul poruncitor la o cauză decât la ceva de vânzare. Sintezele sunt mai ales despre mesaje de sănătate și reclame, nu despre copii. Copiii și unele dependențe au nevoie de limite care nu sunt negociate în clipa impulsului.",
    tags: [
      "reactanta",
      "brehm",
      "cole",
      "interdictie",
      "libertate",
      "rebeliune",
      "blocare",
      "1966",
    ],
    related: ["frictiune", "aparare-feed", "disonanta", "control-executiv", "libertate-rostita"],
  },
  {
    id: "dezinhibitie",
    domain: "masa",
    node: "pfc",
    title: "Dezinhibiția online",
    kicker: "Suler · ecranul slăbește frâna socială",
    summary:
      "Oamenii spun și fac online ce n-ar spune în cameră. Nu pentru că au devenit alții. Pentru că indiciile care țin frâna sunt scoase.",
    mechanism:
      "John Suler a descris șase contribuții: anonimatul, invizibilitatea, asincronia, solipsismul de a-l vedea pe celălalt ca pe un text, disocierea actului de viața reală și minimizarea autorității. Fără față, fără pauză, fără consecință imediată, norma socială nu are de ce să se agațe. Efectul benign există: oameni timizi se destăinuie. Efectul toxic e același mecanism cu altă sarcină.",
    substrate:
      "Inhibiția socială e un control prefrontal hrănit de semnale de față și de rang. Fără ele, răspunsul dominant — furie, glumă crudă, confesiune — trece mai ușor.",
    evidence:
      "Cadrul lui Suler e descriptiv, nu un experiment unic. Studiile de anonimat și de deindividualizare îl susțin parțial. Nu orice comentariu dur e dezinhibiție. Uneori e chiar părerea omului, spusă și în stradă.",
    signature: "Tonul din comentariu nu încape în vocea lui de la masă.",
    recognize:
      "Dacă n-ai spune propoziția cu numele tău, în față, ecranul îți ține loc de curaj fals.",
    design:
      "Nume reale acolo unde consecința contează. Pauză înainte de trimitere. Fețe, nu doar mânere, în conflicte.",
    refuse: "Nu construi anonimatul ca armă și apoi te mira de cruzime.",
    limits:
      "Anonimatul protejează și pe cei vulnerabili. Scoaterea lui nu e mereu etică. Mecanismul cere context, nu o regulă unică.",
    tags: ["suler", "anonim", "comentariu", "cruzime", "ecran", "inhib"],
    related: [
      "deindividualizare",
      "grandstanding",
      "norme-dovada",
      "control-executiv",
      "gluma-fara-voce",
    ],
  },
  {
    id: "parasocial",
    domain: "masa",
    node: "dmn",
    title: "Relația parasocială: ții la cineva care nu te știe",
    kicker: "Horton & Wohl · apropiere într-un singur sens",
    summary:
      "Poți ști vocea, fața și ziua cuiva care nu te cunoaște și să te simți apropiat de el. Legătura e adevărată pentru tine, dar merge într-un singur sens.",
    mechanism:
      "Horton și Wohl au descris, în 1956, iluzia unei discuții față în față. Repetarea, privirea în cameră și amănuntele personale fac omul de pe ecran cunoscut, iar ce e cunoscut pare, probabil, apropiat. Un răspuns primit din când în când întărește, probabil, iluzia.",
    substrate:
      "Nu e o scanare a creierului. Cele mai multe studii sunt chestionare: cât de apropiat te simți și cât te convinge omul. Unul a urmărit unde se uită ochii pe bannere.",
    evidence:
      "Tukachinsky, Walter și Saucier, Journal of Communication, 2020, 120 de studii din patru decenii (am citit rezumatul): cine se simte apropiat de un om de pe ecran e mai prins de poveste și mai ușor de convins. Legătura cu lipsa de prieteni nu a ieșit sigură. Nici la 329 de spectatori de știri singurătatea nu s-a legat de ea (Rubin, Perse și Powell, 1985). În bannere, pe 72 de studenți, o față cu ochii în cameră a ținut privirea pe ea, iar una care se uita spre reclamă a dus-o pe text (Sajjacholapunt și Ball, Frontiers in Psychology, 2014).",
    signature: "Doliu sau gelozie pentru cineva care nu te-ar recunoaște pe stradă.",
    recognize:
      "Gândește-te la oamenii care îți umplu ziua. Câți dintre ei ar veni la tine la nevoie?",
    design:
      "Dacă răspunde un robot sau o echipă în numele tău, spune. Dacă ești plătit pentru o recomandare, scrie vizibil că e publicitate.",
    refuse:
      "Nu te preface prieten ca să vinzi, mai ales unui copil. Un influencer făcut cu AI, care pare om și testează un produs, trebuie anunțat vizibil ca făcut cu AI (Regulamentul 2024/1689, articolul 50).",
    limits:
      "Sunt legături, nu cauze: poate că te apropii tocmai de cine te convinge deja. Într-o reclamă, ochii în cameră pot apropia omul, dar țin privirea pe față, nu pe text. Admirația pentru un autor e veche și poate fi sănătoasă. Devine o problemă când ține locul oamenilor care te cunosc.",
    tags: ["parasocial", "influencer", "intimitate", "horton", "fan", "creator"],
    related: [
      "comparatie-sociala",
      "intermitenta-sociala",
      "sine-narativ",
      "transport-narativ",
      "faima-singura",
      "personaj-virtual",
    ],
    protocols: [
      {
        cite: "Rubin, Perse & Powell, Human Communication Research, 1985",
        n: "329 de spectatori de știri locale",
        result:
          "Chestionarele au măsurat interacțiunea parasocială cu prezentatorul preferat. Singurătatea și această interacțiune nu s-au corelat. Singurătatea s-a legat de mai puțină comunicare interpersonală și, împreună cu interacțiunea parasocială, de mai multă sprijinire pe televizor. E un chestionar pe știri locale, nu o măsură de influencer. Ipoteza că singurătatea produce relația parasocială nu a ținut în acest eșantion.",
        status: "mort",
      },
    ],
  },
  {
    id: "grandstanding",
    domain: "masa",
    node: "str",
    title: "Morala spusă ca să fii văzut bine",
    kicker: "Tosi & Warmke · indignarea ca statut",
    summary:
      "Unii oameni recunosc că vorbesc despre morală și ca să fie văzuți bine. Iar aprecierile publicului cresc puțin indignarea care urmează.",
    mechanism:
      "Ideea lui Tosi și Warmke: unii folosesc vorbirea morală ca să urce în ochii unui public. Dacă fiecare vrea să fie văzut, poziția lui trebuie să fie mai tare decât a precedentului, iar asta ar împinge discuția spre extreme și ar pedepsi nuanța. Întrecerea asta nu a fost măsurată în studiile citite aici.",
    substrate:
      "Statutul social e recompensă striatală. Amenințarea morală e saliență de amigdală. Împreună: furie care se simte ca virtute și se întărește ca aprobare.",
    evidence:
      "Echipa care a făcut chestionarul a găsit, în 2019, în șase studii, că oamenii care spun că vorbesc despre morală ca să fie admirați sau ca să domine raportează și mai multe conflicte. E ce spun oamenii despre ei, iar legătura cu certurile nu am găsit-o testată de altă echipă. Pe Twitter, la 7.331 de oameni, când aprecierile și distribuirile pentru indignare se dublau, indignarea de a doua zi creștea cu 2–3%. În 2026, 8.420 de oameni din patru țări au fost întrebați despre aceleași motive (am citit rezumatul): bărbații între 18 și 35 de ani au recunoscut cel mai des că vor să domine. Nimic de aici nu spune că orice protest e vanitate.",
    signature: "Poziția se înăsprește exact când e publică, nu când e doar adevărată.",
    recognize:
      "Dacă ai pierde interesul pentru temă în clipa în care nimeni nu te vede susținând-o, poate că miza era și cum ești văzut.",
    design:
      "Deliberare fără contor de aplauze. Laudă acțiunea făcută în privat, nu formularea cea mai tare.",
    refuse:
      "Nu urca oamenii pe o scară de puritate ca să țină o audiență. Nu rușina ca să vinzi bilete la rușine.",
    limits:
      "Studiile arată că publicul întărește puțin indignarea, nu că ea e falsă. Mânia morală poate fi justă și necesară. Testul nu e intensitatea. E dacă ar rămâne în picioare fără spectatori.",
    tags: ["grandstanding", "indignare", "statut", "puritate", "tosi", "moral"],
    related: ["deturnare-amigdala", "negativitate", "fundamente-morale", "sociometru"],
  },
  {
    id: "contagiune-experiment",
    domain: "masa",
    node: "ins",
    title: "Contagiunea emoțională din feed",
    kicker: "Kramer 2014 · efect mic, problemă mare de consimțământ",
    summary:
      "Emoția din flux se ia, puțin. Experimentul Facebook a arătat un efect mic și a arătat, mai ales, că un feed poate fi înclinat fără ca oamenii să știe.",
    mechanism:
      "Contagiunea emoțională înseamnă că expresia afectivă a altora îți schimbă starea, fără o conversație. Kramer, Guillory și Hancock au filtrat, pentru sute de mii de oameni, postările pozitive sau negative. Cei cu mai puțin pozitiv au postat puțin mai negativ, și invers. Efectul pe persoană a fost mic. Faptul că meniul emoțional e un buton, nu.",
    substrate:
      "Imitația afectivă și insula. Nu e hipnoză. E aliniere mică, repetată, a tonului propriu la tonul mediului.",
    evidence:
      "Kramer, Guillory și Hancock, PNAS, 2014, N = 689.003. d până la 0,001. Când pozitivul a fost tăiat, cuvintele pozitive au scăzut cu circa o zecime de punct. Direcția există. Mărimea, pe persoană, nu se simte. Consimțământul a lipsit.",
    signature: "Ieși dintr-un flux furios furios, fără să ți se fi întâmplat nimic.",
    recognize: "Dacă starea ta urmărește tonul, nu faptele zilei, ai importat afect.",
    design:
      "Nu optimiza pentru o emoție. Dacă un experiment schimbă ce văd oamenii, spune-le înainte, nu în termeni de serviciu.",
    refuse: "Nu coborî sau urca starea unei mulțimi ca să măsori, sau ca să vinzi.",
    limits:
      "Efectul individual a fost mic. Oamenii nu sunt bureți. Lecția etică e mai tare decât lecția de mărime.",
    tags: ["kramer", "facebook", "contagiune", "experiment", "ton", "consimtamant"],
    related: ["contagiune", "negativitate", "meniu-algoritmic", "heuristica-afect"],
  },
  {
    id: "phubbing",
    domain: "individ",
    node: "ins",
    title: "Telefonul între doi oameni",
    kicker: "Telefonul la masă · prezența tăiată",
    summary:
      "Când telefonul intră într-o conversație, celălalt simte o mică excludere. Nu e sensibilitate. Este un semnal vechi: nu ești prioritar.",
    mechanism:
      "McDaniel a numit technoference întreruperea relației de către tehnologie. Phubbing, phone plus snubbing, este cazul în care privirea pleacă la ecran. Partenerul îl citește ca pe o scădere a apartenenței, exact pe sociometru. În 2013, un telefon pe masă a coborât calitatea conversației. Replicarea din 2021, pe 356 de oameni, nu a găsit efectul simplei prezențe. Conflictul nu vine din gelozie pe aparat. Vine din semnalul de rang: ce e pe ecran a câștigat în fața omului din cameră.",
    substrate:
      "Excluderea socială aprinde cingulatul dorsal și insula. Nu e nevoie de o ceartă. Ajunge secunda în care privirea nu se întoarce.",
    evidence:
      "Przybylski și Weinstein, 2013, au găsit conversații mai slabe când un telefon era pe masă. Replicarea din 2021, pe 356 de oameni, nu a găsit efectul. Efectele din cupluri rămân corelaționale și în ambele sensuri.",
    signature: "Vorbești și vezi că răspunsul lui așteaptă un ecran, nu sfârșitul frazei tale.",
    recognize:
      "Dacă nu poți lăsa aparatul într-o altă cameră pe durata unei cine, prezența e deja împărțită implicit.",
    design:
      "Un loc la masă fără telefoane, ca regulă a camerei, nu ca reproș de moment. Reproșul de moment declanșează reactanță.",
    refuse: "Nu proiecta notificări care să câștige în fața unei fețe prezente.",
    limits:
      "Unele mesaje sunt o grijă reală. Mecanismul nu cere izolare. Cere ca implicitul să fie omul din cameră, nu fluxul.",
    tags: ["phubbing", "technoference", "mcdaniel", "cuplu", "prezenta", "masa"],
    related: ["sociometru", "reziduu-atentie", "fomo", "reactanta"],
  },
  {
    id: "tipare-intunecate",
    domain: "strategie",
    node: "pfc",
    title: "Tipare care se văd doar la ieșire",
    kicker: "Brignull · acordul luat prin desen",
    summary:
      "Un tipar întunecat (în engleză, dark pattern) face drumul cinstit mai lung decât cel care folosește firmei. Nu convinge pe nimeni, dar poate aduce bani. Multe sunt interzise pentru că înșală, nu pentru că n-ar merge.",
    mechanism:
      "Harry Brignull le-a dat nume. Butonul care te face de rușine dacă refuzi. Intrarea ușoară și ieșirea grea. Căsuța bifată dinainte. Graba falsă. Cele mai multe pun efort sau rușine doar pe refuz, iar omul obosit ia, probabil, drumul scurt.",
    substrate:
      "Nu e o scanare a creierului. În teste cu tragere la sorți s-au numărat acceptări, cumpărături și bani cheltuiți. În controale s-au numărat tipare găsite pe site-uri.",
    evidence:
      "Un control al autorităților europene, publicat în 2023, a găsit măcar unul din trei tipare la 148 din 399 de magazine online. Blake și colegii, Marketing Science, 2021, câteva milioane de vizitatori ai unui site de bilete: cine a văzut taxele abia la final a cheltuit cu aproape 21% mai mult. Luguri și Strahilevitz, Journal of Legal Analysis, 2021, 1.963 de oameni, 1.762 în calcul: un serviciu îndoielnic a fost acceptat de 11,3% la o întrebare simplă, de 25,8% cu tipare blânde și de 41,9% cu tipare agresive. Dacă îi socotești la refuz și pe cei care au plecat pe drum, rămân 25% și 37%. O măsurătoare mare din Europa: Bogliacino și colegii, Journal of Economic Behavior and Organization, 2026 (citit pe secțiuni), 7.430 de oameni din Spania, Italia, Germania, Polonia, Bulgaria și Suedia. Tiparele i-au făcut să aleagă împotriva a ce voiau cu 6–12 puncte mai des. Într-un experiment separat, cu 409 oameni, informația ascunsă a adăugat 42 de puncte, iar butonul și cuvintele care împing, 18. O întrebare „confirmi?” pusă la final n-a schimbat sigur nimic. Aceleași mijloace, întoarse spre alegerea bună, au tăiat 15 puncte.",
    signature: "Ieșirea cere cinci ecrane. Intrarea cere unul. Ți se spune că ești liber.",
    recognize:
      "Numără pașii până la „nu”. Dacă sunt mai mulți decât până la „da”, cineva a desenat drumul așa.",
    design:
      "Fă refuzul la fel de scurt și de vizibil ca acceptarea, fără rușine în textul butonului. Arată de la început prețul întreg și orice altă informație care ar schimba hotărârea omului: ascunderea ei înșală cel mai tare. Un „confirmi?” la final nu repară un buton înșelător. La bani și la date, lasă căsuța goală.",
    refuse:
      "Nu ascunde ieșirea și nici costul. Nu scrie pe butonul de refuz ceva ca „nu, vreau să rămân ignorant”. Căsuța bifată dinainte nu ține loc de acord, nici la o plată în plus (OUG 34/2014, articolul 22), nici la cookie-uri (Legea 506/2004, articolul 4).",
    limits:
      "Cifrele despre bani vin din SUA, de la bilete și de la un serviciu inventat pentru test; cele din Europa sunt despre date personale și cumpărături de probă. Tiparele agresive i-au și supărat pe oameni. Nu orice pas în plus e un tipar întunecat: unul care îl apără pe om și e explicat e protecție.",
    tags: ["dark", "brignull", "confirmshaming", "roach", "preselectie", "iesire", "pattern"],
    related: [
      "frictiune",
      "arhitectura-alegerii",
      "meniu-algoritmic",
      "reactanta",
      "cost-ascuns",
      "lei-pe-zi",
    ],
  },
  {
    id: "dependenta-dezbatere",
    domain: "individ",
    node: "str",
    title: "Dependență, sau doar un obicei puternic",
    kicker: "Nu orice poftă e o boală",
    summary:
      "Folosirea intensă nu este automat dependență. Cadrul clinic cere pierdere de control, continuare în ciuda vătămării și o viață care se îngustează. Detoxifierea de dopamină nu e un tratament.",
    mechanism:
      "Dependențele de un comportament, acolo unde sunt recunoscute, seamănă cu cele de substanțe: crește pofta și slăbește controlul, nu crește plăcerea. OMS a introdus tulburarea de joc video cu praguri stricte și cu controversă. Rețelele sociale nu au, acum, același statut. Kardefelt-Winther: o parte din folosire e compensare pentru o viață săracă în altă parte. Dacă tratezi compensația ca pe o boală de ecran, ratezi cauza.",
    substrate:
      "Sensibilizarea striatală de wanting, nu epuizarea unei rezerve de dopamină. Nu există o rezervă pe care scroll-ul o golește și abstinența o reumple ca pe un rezervor. Metafora detox este falsă.",
    evidence:
      "Billieux și Panova au criticat inflația diagnostică. Studiile de abstinență scurtă arată efecte mici și amestecate asupra stării. Unele persoane se simt mai rău, pentru că au pierdut și legătura, nu doar capcana.",
    signature:
      "Vrei să te oprești, nu te oprești, și restul vieții se subțiază. Asta e mai aproape de pragul clinic decât numărul de ore.",
    recognize:
      "Întreabă ce se strică și ce încerci să repari cu ecranul. Ora singură nu pune diagnosticul.",
    design:
      "Ajută controlul: margini, loturi, scoaterea variabilității. În paralel, repară lipsa pe care ecranul o compensa: somn, oameni, o sarcină cu sfârșit.",
    refuse:
      "Nu numi o generație dependentă ca să vinzi panica, și nu numi captarea un stil de viață ca să vinzi produsul.",
    limits:
      "Unele cazuri sunt severe și merită ajutor clinic. Prudența față de cuvânt nu e o negare a suferinței.",
    tags: ["dependenta", "detox", "dopamina", "joc", "compensare", "billieux", "ore"],
    related: ["wanting-liking", "recompensa-variabila", "obicei", "verificare-siguranta"],
    protocols: [
      {
        cite: "Allcott, Braghieri, Eichmeyer & Gentzkow, American Economic Review, 2020",
        n: "2.743 au primit o ofertă de preț; 1.661 în eșantionul de impact; 1.637 în eșantionul de impact la final",
        result:
          "Dezactivarea Facebook pentru patru săptămâni a eliberat circa 60 de minute pe zi. Cunoașterea știrilor a scăzut cu 0,19 abateri standard. Polarizarea a scăzut cu 0,16. Bunăstarea subiectivă a urcat cu 0,09. Efectul pe stare e mic. Nu e un diagnostic de dependență și nu închide dezbaterea.",
        status: "mic",
      },
    ],
  },
  {
    id: "goodhart",
    domain: "strategie",
    node: "str",
    title: "Cifra care mănâncă scopul",
    kicker: "Goodhart · metrica devine ținta",
    summary:
      "Când o măsură devine țintă, încetează să mai fie o măsură bună. Like-ul începe ca semnal de valoare și ajunge să fie valoarea.",
    mechanism:
      "Goodhart, apoi Strathern: o metrică folosită pentru control își pierde relația cu lucrul pe care îl măsura. Oamenii optimizează numărul: ora de postare, indignarea, momeala, nu lucrul pentru care numărul era un proxy. Publicul învață și el să citească numărul drept calitate. Se naște un echilibru în care toți urmăresc umbra, și lucrul poate să scadă în timp ce umbra crește.",
    substrate:
      "Nu e un circuit Goodhart. Este un striat care învață proxy-ul, pentru că proxy-ul e cel întărit. Scopul inițial, prefrontal, rămâne declarat și neîntărit.",
    evidence:
      "Legea e un principiu de sisteme, observat în educație, spitale și platforme. Nu are un singur experiment. Are prea multe cazuri ca să fie o glumă de economist.",
    signature: "Faci lucrul care ia cifră și simți că ai făcut lucrul care conta.",
    recognize:
      "Dacă ai putea urca metrica în timp ce scopul real cade, și tot ești mulțumit, metrica a mâncat scopul.",
    design:
      "Mai multe măsuri, unele private, unele de rezultat întârziat. Niciodată un singur contor public ca definiție a valorii unui om.",
    refuse: "Nu plăti, nu clasa și nu umili pe o singură cifră care poate fi jucată.",
    limits:
      "Fără măsură, te minți în cealaltă direcție. Goodhart nu spune să nu măsori. Spune să nu te închini măsurii.",
    tags: ["goodhart", "metrica", "like", "kpi", "proxy", "cifra", "follower"],
    related: ["sociometru", "streak", "consistenta", "arhitectura-alegerii", "clicuri-amagitoare"],
    protocols: [
      {
        cite: "Reynaert & Sallee, working paper, 12 august 2019",
        n: "panel de peste 250.000 de șoferi, pe doisprezece ani, în Țările de Jos",
        result:
          "După politica din 2007, mașinile din anul de model 2014 au avut un gol de performanță de peste 50% în medie între testul de laborator și consumul pe drum. Circa 65% din câștigul de economie măsurat în laborator, de la introducerea politicii, e fals. Autorii citesc creșterea golului ca pe legea lui Goodhart. E ratingul de emisii, nu like-ul.",
        status: "ține",
      },
    ],
  },
  {
    id: "expunere-mera",
    domain: "individ",
    node: "hip",
    title: "Ce vezi des îți place mai mult, până la un punct",
    kicker: "Zajonc · simpla expunere",
    summary:
      "Un lucru văzut de mai multe ori poate ajunge să-ți placă fără niciun argument. Dacă se repetă prea mult, plăcerea scade.",
    mechanism:
      "Probabil ce recunoști ușor pare mai sigur și mai plăcut. Nu ai aflat nimic nou despre el, doar l-ai mai văzut. Când repetarea începe să te sâcâie, plăcerea scade.",
    substrate:
      "Nu e o scanare a creierului. Oamenii au dat note: ce înseamnă un cuvânt, bun sau rău, și cât le place o față sau o reclamă.",
    evidence:
      "Zajonc, 1968, experimentul I, 72 de oameni: cuvintele fără sens văzute mai des au fost socotite mai bune, F = 5,64. Pe fețe, doar 9 din 12 au urmat tiparul. Montoya și colegii, Psychological Bulletin, 2017, 268 de curbe din 81 de articole (am citit rezumatul): plăcerea urcă, apoi coboară, la lucruri văzute, nu și la sunete. La reclame, în experimente, părerea bună a avut vârful pe la zece vederi (Schmidt și Eisend, Journal of Advertising, 2015), iar reclama unei mărci necunoscute s-a tocit mai repede (Campbell și Keller, Journal of Consumer Research, 2003); la amândouă am citit rezumatul.",
    signature: "Îl recunoști și, fără să știi de ce, îl bănuiești mai puțin.",
    recognize: "Dacă îți place mai mult, dar nu ai aflat nimic nou, l-ai văzut des, atât.",
    design:
      "Dacă repeți, repetă ceva adevărat și folositor. La o marcă nouă, schimbă reclama mai devreme. Ca să te aperi, observă când ceva ți-e drag doar pentru că e mereu acolo.",
    refuse: "Nu urmări omul peste tot cu aceeași reclamă doar ca să-i devină cunoscută.",
    limits:
      "Plăcerea are un vârf: după un număr de vederi coboară, la reclamele mărcilor necunoscute mai repede. Cele zece vederi vin din experimente, nu din campanii adevărate. Cunoscut nu înseamnă bun: e un semn, nu o dovadă.",
    tags: ["expunere", "zajonc", "familiar", "logo", "repetitie", "preferinta", "exposure"],
    related: [
      "adevar-iluzoriu",
      "disponibilitate",
      "parasocial",
      "conditionare-clasica",
      "saturatia-reclamei",
    ],
  },
  {
    id: "aparare-feed",
    domain: "strategie",
    node: "pfc",
    title: "Apărarea fluxului",
    kicker: "Loturi, margini, prebunking",
    summary:
      "Nu câștigi cu voința împotriva unui program variabil. Câștigi scoțând semnalul, punând o margine și știind mecanismul înainte să te lovească.",
    mechanism:
      "Trei pârghii, toate din fișele deja ținute. Fogg: scoți promptul sau urci abilitatea necesară, și comportamentul cade chiar dacă motivația rămâne. Frictiunea pe drumul automat și ușurința pe drumul ales. Prebunking, van der Linden în descendența inoculării: spui mecanismul înainte — variabil, negativ, meniu, buclă deschisă — și captura pierde din fluență. Loturile închid și Zeigarnik, și reziduul, pentru că restanța are o oră, nu o viață.",
    substrate:
      "Nu e o pastilă. Este prefrontalul pus în mediu, nu în fiecare secundă. O regulă scrisă o dată bate o rezistență de o mie de ori.",
    evidence:
      "Fitz și colegii, 2019: 237 de oameni în India. Lotul de trei ori pe zi a coborât neatenția de la 2,52 la 2,08 și a urcat controlul asupra telefonului de la 3,79 la 4,65. Oprirea totală a urcat anxietatea de la 3,95 la 4,57. Frictiunea adăugată de utilizator, nu de predică, are aderență mai bună decât abstinența totală, care cade în reactanță. Prebunking-ul are efecte mici, reale, pe recunoașterea manipulării.",
    signature: "Telefonul nu mai sună pentru orice, și nu simți că ai pierdut lumea.",
    recognize:
      "Dacă apărarea ta e o promisiune de dimineață, nu un mediu schimbat, programul va câștiga până seara.",
    design:
      "Notificări doar de la oameni, în trei ferestre. Autoplay oprit. Un ecran de sfârșit. O frază de prebunking salvată: asta e un program variabil, nu o urgență.",
    refuse:
      "Nu vinde detox-ul ca pe o identitate. Nu cere unui om epuizat să fie eroul propriei atenții în timp ce produsul trage cu ambele mâini.",
    limits:
      "Mediul unui loc de muncă sau al unei familii poate reumple prompturile. Apărarea individuală nu înlocuiește designul cinstit. Este ce poți face luni, nu toată politica.",
    tags: ["aparare", "batch", "lot", "prebunking", "margine", "detox", "gri"],
    related: ["modelul-fogg", "inoculare", "frictiune", "reactanta", "scroll-infinit"],
  },
];
