import type { Entry } from "@/lib/nous/types";

export const part10: Entry[] = [
  {
    id: "marker-somatic",
    domain: "creier",
    node: "pfc",
    title: "Semnalul din corp care ar înclina alegerea",
    kicker: "Damasio · markerul somatic",
    summary:
      "Oamenii cu o anumită zonă din fața creierului lovită au inteligența neatinsă, dar într-un joc cu cărți aleg mai des pachetele care pierd pe termen lung. Hotărăsc, doar că prost. Damasio crede că le lipsește un semnal din corp care marchează o variantă ca bună sau rea. Explicația asta e contestată.",
    mechanism:
      "În ipoteza lui Damasio, un marker somatic e o senzație învățată, legată de un rezultat viitor: corpul înclină balanța înainte să calculezi. Poate fi și invers: întâi afli ce e bun, apoi reacționează corpul. Altă explicație e că pacienților le e greu să-și schimbe alegerea când jocul se întoarce.",
    substrate:
      "Prefrontal ventromedial, amigdală, semnale viscerale. În proba de la Iowa, pielea celor sănătoși reacționează înainte de cărțile proaste. La pacienți, reacția anticipată lipsește.",
    evidence:
      "Bechara, Damasio, Damasio și Anderson, Cognition, 1994. Pacienții cu leziune ventromedială continuă pachetele care dau câștig mare și pierdere și mai mare. Oamenii sănătoși trec pe pachetele sigure. Ce înseamnă asta e în discuție. Maia și McClelland, PNAS, 2004, câte 20 de studenți pe condiție: cine alege bine poate spune, aproape mereu, ce pachete sunt bune. Fellows și Farah, Cerebral Cortex, 2005 (am citit rezumatul): greșeala pacienților pare să vină mai ales din greutatea de a-și schimba alegerea, iar în același joc au ales prost și pacienți cu altă zonă din față lovită. Dunn, Dalgleish și Lawrence, 2006: ipoteza are nevoie de dovezi noi ca să rămână în picioare. Simonovic și colegii, 2019, 20 de studii, 1.364 de oameni sănătoși: reacția pielii s-a legat slab de alegeri mai bune, r = 0,22. Între pachetele bune și cele proaste, reacția s-a deosebit abia cu r = 0,10, iar acolo par să lipsească studii nepublicate.",
    signature: "Știe argumentele și tot alege varianta care arată bine acum și doare mai târziu.",
    recognize:
      "Dacă omul poate recita pro și contra și tot ia câștigul de acum, poate nu-i lipsește logica, ci o miză simțită.",
    design:
      "Fă costul viitor simțit acum: o sumă, un om, o urmare concretă. Nu un tabel. Studiile de aici nu au testat sfatul.",
    refuse:
      "Nu fabrica o emoție ca să înlocuiești o alegere. Un semnal mincinos e o capcană, nu un ajutor.",
    limits:
      "Sunt șase pacienți și un joc cu cărți, nu viața. Semnalul din corp e o ipoteză contestată: oamenii sănătoși știau și conștient ce pachete sunt bune. Legea nu spune că fără emoție nu poți hotărî și nu dă niciun procent de «decizii emoționale». În joc au greșit și pacienți cu alte leziuni în față, iar o îndoială obișnuită nu e o boală a creierului.",
    tags: ["damasio", "somatic", "emotie", "decizie", "ventromedial", "iowa"],
    related: ["sisteme-duale", "heuristica-afect", "prospect"],
  },
  {
    id: "creier-politic",
    domain: "masa",
    node: "acc",
    title: "Candidatul tău nu se judecă la rece",
    kicker: "Westen · creierul politic",
    summary:
      "Când un partizan aude ceva rău despre omul lui, zona rațiunii reci aproape nu se aprinde. Se aprind conflictul și emoția. Concluzia e deja de partea echipei.",
    mechanism:
      "Raționamentul motivat: creierul caută ieșirea care păstrează identitatea și stinge disconfortul. Cifrele despre celălalt intră. Cifrele despre al tău sunt renegociate până dorul dispare.",
    substrate:
      "Westen și colegii, 2006: la 30 de partizani, amenințarea la propriul candidat a activat prefrontalul ventromedial, cingulatul, insula și orbitalul. Dorsolateralul, asociat cu raționamentul rece, nu a crescut.",
    evidence:
      "Journal of Cognitive Neuroscience, 2006, 18:1947–1958. n = 30, alegerile din 2004, SUA. E un studiu de imagistică, nu un recensământ. Spune unde se aprinde rețeaua, nu că «oamenii nu gândesc». Imagistica de grup din acei ani are și probleme de prag, vezi auditul fMRI.",
    signature:
      "Aceeași faptă, două verdicte, după tricou. După justificare, o ușurare, ca și cum s-a închis un cont.",
    recognize:
      "Dacă argumentul tău e respins doar când lovește echipa, nu ai o problemă de cifre. Ai o problemă de identitate.",
    design:
      "Începe din valoarea lui, nu din atacul la omul lui. O poveste în care el rămâne cine crede că este trece mai departe decât un tabel.",
    refuse:
      "Nu folosi loialitatea ca să ascunzi o faptă. Apărarea identității nu face fapta adevărată.",
    limits:
      "30 de oameni într-un scaner nu sunt un electorat. Nu există un «comutator al rațiunii» stins. Efectul e despre miză personală, nu despre prostie.",
    tags: ["westen", "partizan", "motivat", "fmri", "candidat", "identitate"],
    related: ["ratiune-identitara", "identitate-sociala", "confirmare"],
  },
  {
    id: "reciprocitate",
    domain: "strategie",
    node: "str",
    title: "Datoria unui dar mic",
    kicker: "Cialdini · reciprocitate",
    summary:
      "Un dar nesolicitat creează o datorie. Omul vrea să o închidă, chiar dacă darul nu l-a cerut și chiar dacă întoarcerea e mai scumpă.",
    mechanism:
      "Norma de schimb e veche: cine primește și nu dă înapoi rămâne dator. Darul mută cadrul din «vreau eu asta?» în «cum închid contul?».",
    substrate:
      "Nu e un circuit unic. E o normă socială cu o alarmă de statut: datoria neplătită se simte ca o restanță.",
    evidence:
      "Regan, 1971: 81 de bărbați recrutați, 77 analizați. După o cola nesolicitată, media a fost 1,73 bilete, față de 1,08 când cola o dăduse experimentatorul și 0,92 fără cadou. Efectul a ținut și când oamenii nu-l plăceau pe vânzător. Cialdini a făcut din asta primul principiu. Mărimea variază. Un cadou vizibil ca truc slăbește efectul.",
    signature: "Primești ceva mic, apoi vine cererea. Refuzul se simte urât, nu calculat.",
    recognize:
      "Dacă darul a venit înaintea cererii și nu l-ai cerut, e reciprocitate, nu generozitate.",
    design:
      "Dă ceva care e chiar folositor și spune că nu obligă. O favoare cu nota de plată ascunsă nu e un dar.",
    refuse: "Nu trimite cadouri ca să cumperi un da. Datoria fabricată nu e consimțământ.",
    limits:
      "Nu orice cafea cumpără un vot și nu orice gest se întoarce: un telefon de mulțumire dat donatorilor n-a adus donații în plus (vezi „Telefonul de mulțumire n-a adus donații în plus”). Oamenii care văd tehnica o resping. În unele culturi refuzul unui dar e politicos.",
    tags: ["reciprocitate", "cialdini", "dar", "datorie", "regan"],
    related: ["norme-dovada", "consistenta", "autoritate", "apel-de-multumire"],
  },
  {
    id: "simpatie",
    domain: "strategie",
    node: "str",
    title: "Spunem da celor care ne plac",
    kicker: "Cialdini · simpatia",
    summary:
      "Cererea trece mai ușor când vine de la cineva cu care am stat puțin de vorbă, care seamănă cu noi sau ne face un compliment.",
    mechanism:
      "Probabil simpatia e o scurtătură: dacă îmi place omul, presupun că și cererea e în regulă. La complimente s-a văzut altceva: ele au mers, dar nu pentru că omul devenise mai plăcut.",
    substrate:
      "S-a numărat cine a acceptat o cerere, iar în studiile despre vânzare, aprecieri, comentarii, clicuri și cumpărări. Nu e o scanare a creierului.",
    evidence:
      "După câteva minute de vorbă, oamenii au acceptat mai des un favor (Burger și colegii, Personality and Social Psychology Bulletin, 2001). Altă echipă a văzut, în mai multe studii de teren, că o cerere trece mai ușor după o discuție decât după ce vorbește doar unul (Doliński și colegii, aceeași revistă, 2001). Oamenii au acceptat mai des și când credeau că au aceeași zi de naștere sau același prenume cu cel care cere (Burger și colegii, aceeași revistă, 2004); ceva asemănător au găsit și Martin și Guéguen (Social Behavior and Personality, 2013). Complimentele au crescut și ele acordul, dar nu prin simpatie (Grant, Fabrigar și Lim, Basic and Applied Social Psychology, 2010). La ultimele patru am citit rezumatul. La vânzarea pe ecran, două studii arată altceva. Hartmann și colegii, Journal of Marketing Research, 2021, peste 250.000 de postări: pozele cu fața omului lângă produs au strâns mai multe aprecieri, cele cu produsul ținut în mână, mai multe comentarii de cumpărare. Pe 622 de reclame la electronice mici, poza cu mâna a mers cu circa 13% mai multe clicuri decât cea cu fața. Într-un experiment cu 750 de oameni și un burger, dorința de cumpărare a fost 4,81 din 7 la poza cu fața, 5,21 la poza cu mâna și 4,65 la produsul singur. Bharadwaj și colegii, Journal of Marketing, 2022 (am citit rezumatul), 99.451 de prezentări în direct: orice emoție arătată de vânzător, și bucuria, s-a legat de vânzări mai mici.",
    signature: "Da-ul vine înaintea argumentului, și vine cu un zâmbet.",
    recognize: "Dacă ți-a plăcut omul și abia apoi ai auzit cererea, ai luat-o pe ruta simpatiei.",
    design:
      "Fii clar și respectuos. Nu cumpăra plăcerea: o cerere cinstită nu are nevoie de un compliment ca să treacă. La o poză de vânzare, încearcă produsul ținut în mână, nu doar fața omului lângă el.",
    refuse: "Nu fabrica asemănare și nu flata ca să deschizi o ușă. Simpatia mimată e o mască.",
    limits:
      "Studiile sunt pe favoruri mici, nu pe păreri: oamenii ascultați cu răbdare l-au plăcut mai mult pe cel din fața lor, dar nu s-au lăsat convinși mai ușor (vezi „Dacă îl asculți, omul te place mai mult, dar nu pare să se lase convins mai ușor”). La o decizie cu miză mare, gândită pe îndelete, plăcerea contează probabil mai puțin. Nu muta legea la poze și clipuri de vânzare: acolo fața omului a strâns aprecieri, iar produsul ținut în mână a adus mai multă dorință de cumpărare.",
    tags: ["simpatie", "cialdini", "placere", "asemanare", "compliment", "liking"],
    related: [
      "identitate-sociala",
      "autoritate",
      "ruta-periferica",
      "produs-in-mana",
      "urechea-si-argumentul",
      "capete-calde",
    ],
    protocols: [
      {
        cite: "Burger, Soroka, Gonzago, Murphy & Somervell, PSPB, 2001, studiul 1",
        n: "114 studente; 39 în interacțiune, 37 în expunere, 38 în control",
        result:
          "După circa două minute de vorbă, 19 din 39 au acceptat să citească un eseu de opt pagini, față de 10 din 38 fără contact. Simpla ședere în aceeași cameră: 18 din 37. χ²(1, N = 77) = 4,11, p < 0,05. E un favor de laborator, numai femei, nu o decizie cu miză mare.",
        status: "ține",
      },
    ],
  },
  {
    id: "unitate",
    domain: "strategie",
    node: "dmn",
    title: "Unitatea: nu «ca mine», ci «de-al meu»",
    kicker: "Cialdini · al șaptelea principiu",
    summary:
      "Dincolo de simpatie este unitatea: aceeași familie, același loc, aceeași credință. Cererea nu mai e de la un străin plăcut. E din interiorul nostru.",
    mechanism:
      "«Noi» schimbă standardul. Ce face unul de-ai noștri e aproape ce aș face eu. Refuzul se simte ca o trădare, nu ca o alegere.",
    substrate:
      "Identitate socială, Tajfel, plus loialitatea din fundamentele lui Haidt. Nu e un circuit nou. E apartenența pusă la lucru.",
    evidence:
      "Cialdini a adăugat unitatea după cele șase principii clasice, în Pre-Suasion, 2016. Dovezile sunt mai subțiri decât la reciprocitate sau la dovada socială. Efectul se sprijină pe identitate, care e solidă, nu pe o cifră unică.",
    signature: "«Noi, ai locului» înainte de orice cerere. Ieșirea pare că te scoate din neam.",
    recognize: "Dacă mesajul te primește în familie înainte să-ți spună ce vrea, e unitate.",
    design: "Apartenența reală se spune o dată, cinstit. Nu o închiria ca să vinzi.",
    refuse:
      "Nu inventa o familie ca să închizi refuzul. «Ești de-al nostru sau ești trădător» nu e unitate. E o capcană.",
    limits:
      "Unitatea nu mișcă pe cineva a cărui identitate e construită împotriva grupului pe care i-l oferi.",
    tags: ["unitate", "cialdini", "noi", "familie", "loialitate"],
    related: ["identitate-sociala", "fundamente-morale", "simpatie"],
    protocols: [
      {
        cite: "Levine, Prosser, Evans & Reicher, PSPB, 2005, studiul 1",
        n: "45 de fani Manchester United; 10 excluși pentru că nu au observat accidentul; 35 analizați",
        result:
          "Când victima purta tricoul Manchester United, 12 din 13 au ajutat. Cu tricou simplu, 4 din 12. Cu tricou Liverpool, 3 din 10. Tricoul simplu și cel Liverpool nu s-au deosebit. χ²(2, N = 35) = 12,07, p = 0,0024. Celulele sunt mici. În studiul 2, cu identitatea de fan de fotbal salientă, tricoul Liverpool a primit ajutor de la 7 din 10.",
        status: "mic",
      },
    ],
  },
  {
    id: "presuasiune",
    domain: "strategie",
    node: "pfc",
    title: "Un cuvânt strecurat în treacăt n-a mai avut efect la alți cercetători",
    kicker: "Cialdini · pre-suasiune",
    summary:
      "Se spune că omul poate fi pregătit pe nesimțite: un cuvânt, o imagine sau o întrebare strecurată chiar înaintea rugăminții i-ar schimba răspunsul. Studiile se bat cap în cap. Adunate, arată un efect, dar când alte echipe le-au refăcut, fără autorii lor, în medie n-a ieșit nimic. Nu te baza pe pregătiri ascunse. Mai bine pune un mesaj clar, pe față, chiar lângă gestul pe care îl aștepți; într-un spital, asta a mers.",
    mechanism:
      "Ideea e că ce ai în minte în clipa aceea devine criteriul după care judeci ce urmează. Cercetătorii îi spun amorsare (în engleză, priming). E explicația unui efect care, la refacere, de cele mai multe ori n-a mai apărut.",
    substrate:
      "Nu e o scanare a creierului. După un cuvânt sau o imagine văzută în treacăt s-a numărat un gest mărunt ori câte răspunsuri bune dă omul la întrebări de cultură generală.",
    evidence:
      "Dai și colegii, Psychological Bulletin, 2023 (am citit rezumatul): 351 de studii în care oamenii vedeau în treacăt un cuvânt sau o imagine și apoi făceau ceva. Efectul mediu e d = 0,37 și rămâne și după corecturile pentru studii nepublicate. Mac Giolla și colegii, Meta-Psychology, 2024 (am citit rezumatul): 70 de refaceri apropiate ale unor astfel de studii. Doar 17% au ieșit. Când în echipă era și un autor al studiului vechi, efectul era d = 0,40; la cele 52 făcute de alții, d = 0,002, cu interval de la −0,03 la 0,03. Un studiu celebru, cu profesori și huligani, refăcut în 23 de laboratoare, a dat și el aproape zero: vezi „Bătrânii care nu au încetinit mersul”. Daniel Kahneman, care dăduse ideii un capitol în cartea lui, a scris în 2017 că s-a încrezut prea mult în studii cu prea puțini oameni; crede încă în efect, dar nu atât de mare și de sigur. Cialdini, Pre-Suasion, 2016, e o carte care adună studii de felul ăsta. Un mesaj spus pe față e altceva: într-un spital, afișul de lângă dozator care amintea de pacienți a urcat folosirea săpunului și a gelului de la 37,25% la 54,18%, iar cel despre propria sănătate n-a schimbat nimic (Grant și Hofmann, Psychological Science, 2011).",
    signature: "„M-a întrebat dacă sunt un om generos. Abia apoi mi-a cerut donația.”",
    recognize:
      "O întrebare sau o imagine care pare fără legătură, pusă chiar înaintea cererii: „Vă considerați un om curajos?”. Întreabă-te la ce te pregătește.",
    design:
      "Spune contextul pe față, nu-l strecura înainte. O întrebare cinstită înaintea unei cereri cinstite e în regulă, dacă îl ajută pe om să aleagă: „Pentru ce drumuri îl vreți?”. Pe o pagină de vânzare, pune ce contează acolo unde se face gestul: cât costă livrarea și cum e returul, chiar lângă butonul de comandă. Partea cu butonul e prelungirea noastră; testul a fost cu un afiș lângă un dozator.",
    refuse:
      "Nu planta un cadru ca omul să creadă că a ales singur. Pregătirea ascunsă e manipulare, chiar dacă fraza finală e adevărată.",
    limits:
      "E contestat: sinteza găsește un efect, refacerile făcute de alții, nu. Tragerea spre un număr văzut înainte e altceva și s-a repetat: vezi „Ancorarea”. Testul cu afișele e unul singur, într-un singur spital, și nu e despre cumpărături.",
    tags: ["presuasiune", "cialdini", "inainte", "priming", "amorsare", "cadru"],
    related: ["ancorare", "ruta-periferica", "inoculare", "protocol-priming", "modelul-fogg"],
    protocols: [
      {
        cite: "Mac Giolla, Karlsson, Neequaye & Bergquist, Meta-Psychology, 2024",
        n: "70 de refaceri ale 49 de rezultate vechi",
        result:
          "Doar 17% au ieșit. Cu un autor vechi în echipă, d = 0,40. La cele 52 făcute de alte echipe, d = 0,002, interval de la −0,03 la 0,03, adică nimic.",
        status: "contestat",
      },
      {
        cite: "Dai et al., Psychological Bulletin, 2023",
        n: "351 de studii, 862 de rezultate",
        result:
          "Un cuvânt sau o imagine văzută în treacăt schimbă, în medie, ce face omul apoi: d = 0,37, și după corecturile pentru studii nepublicate.",
        status: "contestat",
      },
    ],
  },
  {
    id: "bernays",
    domain: "masa",
    node: "dmn",
    title: "Consimțământul fabricat",
    kicker: "Bernays · relații publice, 1928",
    summary:
      "Bernays a descris meseria de a face o mulțime să își dorească ce i s-a pregătit, fără să vadă mâna. Nu e o lege a creierului. E o meserie. Merită cunoscută ca să o vezi.",
    mechanism:
      "Leagă o cerere de o dorință deja existentă: statut, frică, apartenență, expert. Nu argumentează cererea. O pune în haina unei nevoi vechi. Grupuri de fațadă și «știri» plantate fac cererea să pară că vine din altă parte.",
    substrate:
      "Nu are un circuit. Folosește dovada socială, autoritatea și identitatea. Creierul e același. Regia e nouă.",
    evidence:
      "Propaganda, 1928. Bernays a lucrat pentru industrie și pentru stat. Cartea e un manual de meserie, nu un experiment. Ce descrie se sprijină pe mecanisme care au fost măsurate mai târziu: norme, autoritate, transport narativ. Nu cita cartea ca dovadă că tehnica merge. Citeaz-o ca origine a meseriei.",
    signature:
      "O dorință aparent spontană, cu aceiași oameni în spate și cu aceeași frază în guri diferite.",
    recognize:
      "Dacă trei «voci independente» spun aceeași propoziție în aceeași săptămână, caută mâna.",
    design:
      "Spune cine plătește și ce vrea. O campanie care moare dacă își spune numele era o fabrică de consimțământ.",
    refuse:
      "Nu planta grupuri, nu pune știri, nu lega o marfă de o frică. A ști tehnica e ca să o refuzi, nu ca să o conduci.",
    limits:
      "Nu orice mesaj coordonat e Bernays. Uneori oamenii chiar vor același lucru. Nu diagnostica o conspirație dintr-o frază repetată.",
    tags: ["bernays", "propaganda", "consimtamant", "relatii", "fatada"],
    related: ["inoculare", "transport-narativ", "norme-dovada"],
  },
  {
    id: "prebunking",
    domain: "masa",
    node: "pfc",
    title: "Vaccinul: vezi tehnica înainte",
    kicker: "van der Linden · Foolproof",
    summary:
      "Dacă îți arăt tehnica înainte, pe un exemplu slab, s-ar putea s-o recunoști mai ușor când ești întrebat, deși studiile nu se înțeleg nici aici. Când dai din deget prin postări, efectul poate să dispară. Nu te fac imun. Îți arăt la ce să fii atent.",
    mechanism:
      "Inocularea lui McGuire, mutată pe dezinformare: un avertisment, o doză mică din tehnică, apoi răspunsul la ea. Ideea e să recunoști scheletul data viitoare, nu doar exemplul.",
    substrate:
      "Nu e un vaccin biologic. E o schemă învățată: «asta e o tehnică, nu un fapt». Prefrontalul are un criteriu gata când vine atacul.",
    evidence:
      "Roozenbeek și van der Linden, 2019, jocul Bad News: 14.266 de perechi de răspunsuri, dinainte și de după joc. Încrederea în știrile false a coborât de la 2,61 la 2,06. Știrile reale aproape nu s-au mișcat. Nu a existat un grup de comparație tras la sorți, iar jucătorii s-au oferit singuri. Apoi rezultatele s-au despărțit. O sinteză din 2026, pe 37.025 de oameni, spune că oamenii deosebesc mai bine știrile bune de cele îndoielnice; unul dintre autori a lucrat și la studiul din 2019. Alt grup a refăcut, în 2023, calculele din cinci studii: jucătorii spuneau mai des „fals” la toate știrile, și la cele adevărate. În 2025, pe 3.832 de oameni, într-un flux ca pe o rețea socială, clipul nu a schimbat reacția la postările reale.",
    signature: "După un exemplu, omul spune «asta e tehnica» înainte să spună «asta e adevărat».",
    recognize:
      "Dacă poți numi tehnica dintr-o frază nouă și nu strigi „fals” la o știre adevărată, ai învățat tiparul. Dacă doar repeți exemplul, nu.",
    design:
      "Arată tehnica pe un caz neutru și pune lângă el un exemplu adevărat, ca omul să învețe să deosebească, nu să se îndoiască de tot. Apoi taci. Omul face legătura.",
    refuse:
      "Nu numi «vaccin» o contra-poveste care e tot o manipulare. Prebunking-ul arată mecanismul. Nu îl înlocuiește cu altul.",
    limits:
      "Ce recunoști la un test nu e același lucru cu ce faci printre postări: acolo efectul a fost mic și a apărut doar când fluxul avea numai exemple făcute de cercetători. Efectul e pe recunoaștere, nu pe vot. Lucrarea din 2019 nu măsoară săptămânile de după. Nu bate o identitate amenințată.",
    tags: ["linden", "foolproof", "prebunking", "inoculare", "vaccin", "tehnica", "roozenbeek"],
    related: ["inoculare", "bernays", "ruta-periferica"],
  },
  {
    id: "mobilizare-fata",
    domain: "strategie",
    node: "str",
    title: "Votul îl aduce ușa, nu afișul",
    kicker: "Gerber și Green · Get Out the Vote",
    summary:
      "Peste o sută de experimente pe teren: vizita față în față aduce voturi. Afișele, apelurile automate și mesajele în masă aduc aproape nimic.",
    mechanism:
      "Prezența unui om la ușă e o normă vie și o datorie mică. O hârtie nu e. Creierul răspunde la o persoană care a venit, nu la un slogan care a trecut.",
    substrate:
      "Nu e un circuit de campanie. E reciprocitate plus normă, în persoană. Distanța omoară ambele.",
    evidence:
      "Gerber și Green, American Political Science Review, 2000: 29.380 de alegători în New Haven, 1998. Printre cei contactați la ușă, prezența a urcat cu 8,7 puncte, eroare standard 2,6. Între cei repartizați la vizită și control, diferența brută a fost 2,43 puncte, pentru că doar 27,9% au fost găsiți acasă. Poșta: 0,6 puncte pe plic. Telefonul: niciun efect.",
    signature:
      "Mulți bani pe afișe, puțină mișcare la urnă. O după-amiază pe străzi mută mai mult.",
    recognize:
      "Dacă planul e doar mesaj și nu e nimeni la ușă, planul pariază pe ce studiile nu găsesc.",
    design:
      "Pune oamenii la ușă, cu o cerere simplă și o dată. Spune cine ești. Nu trimite un robot să pară un vecin.",
    refuse:
      "Nu minți la ușă și nu nota vulnerabilitățile ca să revii cu o poveste. Prezența nu e o licență.",
    limits:
      "8,7 puncte e efectul la cei găsiți acasă, într-un oraș, un an, un mesaj nepartizan. Pe toți cei vizați, urcarea a fost 2,43 puncte. Nu e o lege de 8,7%.",
    tags: ["gerber", "green", "vot", "votul", "usa", "canvassing", "afis"],
    related: ["norme-dovada", "reciprocitate", "frictiune", "cerere-de-aproape", "canvass-adanc"],
  },
  {
    id: "canvass-adanc",
    domain: "strategie",
    node: "dmn",
    title: "Zece minute și o poveste adevărată pot mișca puțin o convingere",
    kicker: "Broockman & Kalla, Science, 2016 · Santoro et al., PNAS, 2025",
    summary:
      "O discuție de vreo zece minute, în care oamenii își spun întâmplări adevărate, a schimbat puțin ce credeau despre un grup, iar schimbarea s-a văzut și după trei-patru luni. Multă vreme s-a crezut că meritul e al ascultatului. În 2025, aceiași cercetători, cu doi colegi, au despărțit cele două: povestea a schimbat ce credeau, ascultatul n-a adăugat nimic sigur. Nici argumentele singure n-au ajutat.",
    mechanism:
      "Probabil povestea unui om anume le spune oamenilor ceva concret, ce nu știau. Simpatia nu pare cheia: în experimentul din 2025, ei și-au schimbat părerea și după cineva care nu-i asculta și pe care îl plăceau mai puțin.",
    substrate:
      "Nu e o scanare a creierului. Oamenii au răspuns la întrebări despre un grup și despre o măsură politică, imediat după discuție și peste câteva săptămâni sau luni.",
    evidence:
      "Broockman și Kalla, Science, 2016, 352:220–224, citit: 56 de oameni la ușă, 501 alegători din sudul Floridei, discuții de circa 10 minute despre persoanele trans. Sentimentul față de ele a urcat cu circa 10 puncte pe un termometru de sentiment, iar efectul s-a văzut și după 3 luni. N-a contat dacă omul de la ușă era sau nu din grup. Povestea și ascultatul veneau împreună. Kalla și Broockman, American Political Science Review, 2020, citit pe secțiuni în varianta autorilor: trei experimente cu 6.869 de alegători. Discuțiile în care oamenii își spuneau și întâmplări au schimbat puțin părerile, d = 0,08, 0,08 și 0,04. În primul, schimbarea s-a văzut și după patru luni, iar discuțiile doar cu argumente n-au schimbat nimic; în celelalte două, oamenii au fost întrebați doar timp de o lună. Santoro, Broockman, Kalla și Porat, PNAS, 2025, citit: 1.485 de americani care îi vedeau rău pe imigranții fără acte, tot vreo 10 minute, pe video. Susțineau măsura discutată 33,6% după o discuție despre altceva, 34,5% după ce fuseseră doar ascultați, 45,9% după poveste și 48,8% după poveste și ascultat. Ultimele două nu diferă sigur, iar după cinci săptămâni diferența era zero. Schimbarea adusă de poveste se vedea și atunci, puțin mai mică. Un studiu mai vechi pe aceeași temă, LaCour și Green, 2014, a fost retras și nu se folosește.",
    signature: "„Mi-a povestit ce a pățit fratele lui. De atunci mă gândesc altfel.”",
    recognize:
      "Cineva îți spune o întâmplare cu un om anume înaintea oricărui argument. Dacă te-a mișcat, întreabă-te ce fapt ai aflat din ea.",
    design:
      "Când vrei să schimbi o părere, spune o întâmplare adevărată, scurtă, despre un om anume, cu acordul lui. Ascultă și tu: afli ce îl încurcă pe celălalt, iar discuția rămâne plăcută. Dar nu te aștepta ca ascultatul singur să convingă. La vânzări n-am găsit un test; ce știm e în legea „Dacă îl asculți, omul te place mai mult, dar nu pare să se lase convins mai ușor”.",
    refuse:
      "Nu inventa povestea și n-o spune pe a altuia fără voia lui. Nu mima ascultatul: o ureche falsă e tot un discurs, mai urât.",
    limits:
      "Efectul e mic și s-a măsurat pe teme politice, în SUA, de echipe cu autori comuni. Nu mută orice părere și nu ține loc de fapte. Discuțiile din 2025 au fost pe video, cu oameni care voiseră să vorbească cu un necunoscut; față în față, ascultatul poate conta altfel.",
    tags: [
      "kalla",
      "broockman",
      "canvass",
      "asculta",
      "perspectiva",
      "science",
      "votul",
      "santoro",
    ],
    related: [
      "urechea-si-argumentul",
      "transport-narativ",
      "mobilizare-fata",
      "identitate-sociala",
      "consistenta",
    ],
    protocols: [
      {
        cite: "Broockman & Kalla, Science, 2016",
        n: "56 de oameni la ușă, 501 alegători, Florida de Sud",
        result:
          "O discuție de circa 10 minute a urcat sentimentul față de persoanele trans cu circa 10 puncte, iar efectul s-a văzut și după 3 luni. Nu a contat dacă omul de la ușă era sau nu din grup. Povestea și ascultatul veneau împreună.",
        status: "ține",
      },
      {
        cite: "Kalla & Broockman, APSR, 2020",
        n: "6.869 de alegători și 230 de oameni la ușă, trei experimente",
        result:
          "Argumentele singure n-au schimbat nimic. Cu întâmplări spuse de ambele părți, părerile s-au schimbat puțin (d = 0,08, 0,08 și 0,04), iar în primul experiment măcar patru luni.",
        status: "mic",
      },
      {
        cite: "Santoro, Broockman, Kalla & Porat, PNAS, 2025",
        n: "1.485 de oameni din SUA, discuții video de circa 10 minute",
        result:
          "Doar ascultați: 34,5% susțineau măsura, față de 33,6% după o discuție despre altceva. După poveste: 45,9%, iar schimbarea se vedea și după cinci săptămâni. Cu ascultat pe deasupra: 48,8%, diferență nesigură, care a dispărut.",
        status: "ține",
      },
    ],
  },
];
