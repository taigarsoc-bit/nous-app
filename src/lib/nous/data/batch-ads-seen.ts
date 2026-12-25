import type { Entry } from "@/lib/nous/types";

// Ce se vede, ce se simte și ce se vinde într-o reclamă.
export const batchAdsSeen: Entry[] = [
  {
    id: "o-privire",
    domain: "strategie",
    node: "amy",
    title: "Reclama clară place dintr-o privire, ghicitoarea nu",
    kicker: "Elsen, Pieters & Wedel, Journal of Marketing Research, 2016",
    summary:
      "Reclamele care arată imediat ce vând plac și dintr-o privire, și după o jumătate de minut. Ghicitorile, care te lasă să te întrebi ce se vinde, plac doar când ai timp de ele. Iar cele care par altceva plac la început și displac după ce te-ai prins. Cele mai multe reclame primesc o singură privire, spun cercetătorii, deci pentru ea le faci.",
    mechanism:
      "Contează cât de repede simte omul că a înțeles ce i se vinde. Dacă înțelege pe loc, rămâne cu o părere bună. Dacă nu înțelege și trece mai departe, rămâne doar cu nedumerirea. Când are timp, dezlegarea ghicitorii poate fi chiar partea plăcută. Așa explică autorii diferența, iar datele lor se potrivesc cu explicația.",
    substrate:
      "Nu e un scaner. Oamenii au văzut fiecare reclamă un timp măsurat și au spus cât le place. Nu s-au numărat clicuri și nici cumpărături.",
    evidence:
      "Journal of Marketing Research, 2016, 53:563–579 (am citit rezumatul și comunicatul de presă). Trei experimente, două în laborator și unul în afara lui, cu 1.360 de oameni și 50 de reclame, arătate între o zecime de secundă și 30 de secunde. Reclamele limpezi au ieșit bine la orice durată. Ghicitorile au ieșit prost la o privire scurtă și bine la una lungă, când ajung cam la fel de plăcute ca cele limpezi. Cele care par altceva, invers. Autorii s-au uitat și la 150 de reclame premiate: 75% erau ghicitori și doar 15% arătau imediat ce vând. Pieters și Wedel, Marketing Science, 2012, 31:59–73 (am citit rezumatul), pornesc de la faptul că cele mai multe reclame primesc o singură oprire a ochiului și arată că o zecime de secundă ajunge ca să vezi că e o reclamă și, dacă arată ca de obicei, ce produs e. La cine stă mai mult, ghicitoarea poate chiar câștiga: Simola, Kuisma și Kaakinen, Journal of Business Research, 2020, 111:249–261 (am citit rezumatul). Cu cinci secunde sau cu timp cât vrei, reclamele care se lasă ghicite au făcut marca mai plăcută.",
    signature: "„Frumoasă poză. Dar ce vindeau?”",
    recognize:
      "Uită-te o secundă și întoarce capul. Nu poți spune ce se vinde: e o ghicitoare. Ai fi jurat că e o știre sau poza unui prieten: e o reclamă care se dă drept altceva.",
    design:
      "Arată produsul mare sau scrie ce este, în două-trei cuvinte. Proba: arată reclama o secundă cuiva care nu știe marca și întreabă „Ce se vinde aici?”. Dacă ezită, mai ai de lucru. Ghicitoarea las-o pentru locurile unde omul stă, cum e un clip ales de el, și dezleag-o până la sfârșit. Proba cu secunda e a noastră, nu din studiu.",
    refuse:
      "Nu te da drept altceva ca să oprești degetul. Legea 363/2007 cere să se vadă că e reclamă (art. 7), iar prezentarea care păcălește e înșelătoare chiar dacă fiecare cuvânt e adevărat (art. 6). Un articol plătit trebuie să spună că e reclamă: anexa 1, practici înșelătoare, punctul 11.",
    limits:
      "E o singură echipă. N-am găsit pe altcineva care să fi repetat partea cu privirea scurtă. S-a măsurat cât place reclama, nu cât vinde. Din câte arată comunicatul, au fost imagini, nu clipuri; nu scrie din ce țări. Pentru cine stă pe reclamă, ghicitoarea poate chiar ajuta, deci legea e despre privirea scurtă.",
    tags: ["reclama", "ghicitoare", "elsen", "pieters", "wedel", "simola"],
    related: [
      "marime-si-centru",
      "text-mediu",
      "gol-curiozitate",
      "fluenta-adevar",
      "cincizeci-de-milisecunde",
      "titluri-vagi",
    ],
    protocols: [
      {
        cite: "Elsen, Pieters & Wedel, JMR, 2016",
        n: "1.360 de oameni, 50 de reclame, trei experimente",
        result:
          "Reclama limpede place și după o zecime de secundă, și după 30 de secunde. Ghicitoarea displace la o privire scurtă și place la una lungă. Cea care pare altceva, invers.",
        status: "mic",
      },
      {
        cite: "Pieters & Wedel, Marketing Science, 2012",
        n: "nu e un experiment cu N citit aici. Rezumatul nu spune câți oameni",
        result:
          "La o singură oprire a ochiului, cam o zecime de secundă, se vede că e o reclamă, iar produsul se recunoaște dacă reclama arată ca de obicei.",
        status: "mic",
      },
      {
        cite: "Simola, Kuisma & Kaakinen, J. Business Research, 2020",
        n: "nu e un experiment cu N citit aici. Rezumatul nu spune câți oameni",
        result:
          "Cu cinci secunde sau cu timp cât vrei, marca din reclama-ghicitoare a plăcut mai mult. Reclama a fost și mai greu de înțeles.",
        status: "mic",
      },
    ],
  },
  {
    id: "marime-si-centru",
    domain: "strategie",
    node: "amy",
    title: "Ochiul merge la ce e mare și la mijloc",
    kicker: "Orquin, Lahm & Stojić, Psychological Bulletin, 2021",
    summary:
      "Când au ceva de ales, oamenii se uită mai ales la ce stă spre mijloc și la ce ocupă mult loc. Ajută și când sunt puține lucruri în jur. Culoarea tare și contrastul au contat mai puțin decât mărimea și locul.",
    mechanism:
      "Cercetătorii cred că fiecare lucru din imagine trimite ochiului un semnal. Semnalul crește cu mărimea și scade cu depărtarea de mijloc și cu numărul de vecini. Ochiul merge mai des unde semnalul e mai tare. Explicația se potrivește cu datele, dar nu e dovedită pas cu pas.",
    substrate:
      "Nu e un scaner. S-a măsurat unde se opresc ochii, cu un aparat care urmărește privirea.",
    evidence:
      "Psychological Bulletin, 2021, 147:597–617 (am citit rezumatul și datele publice ale autorilor). 122 de rezultate adunate. Legătura cu privirea, unde 0 e nimic și 1 e totul: locul din mijloc ρ = 0,43, mărimea ρ = 0,35, puține lucruri în jur ρ = 0,24, culoarea și contrastul ρ = 0,13. Doar pe rezultatele cele mai precise: 0,67, 0,43, 0,24 și 0,24. Rezumatul nu dă intervalele. În datele publice sunt 87 de studii: la mijloc 11 studii cu 1.134 de oameni, la mărime 9 cu 1.425, la contrast 12 cu 1.251. Peschel și Orquin, Frontiers in Psychology, 2013, 4:902, citit: 19 studii mai vechi, mai ales pe reclame tipărite. Ce e mai mare e văzut mai des și mai repede, iar câștigul e cel mai mare când mărești ceva mic. Pieters și Wedel, Journal of Marketing, 2004, 68:36–50 (am citit rezumatul): 1.363 de reclame tipărite, peste 3.600 de oameni. Poza a atras privirea oricât de mare era, iar textul cu atât mai mult cu cât era mai mare.",
    signature: "„Nici n-am văzut că scria prețul acolo, jos.”",
    recognize:
      "Închide ochii pe jumătate și uită-te la imagine. Ce rămâne mare și spre mijloc se vede întâi. Dacă acolo e un decor, decorul ia privirea.",
    design:
      "Alege un singur lucru important și fă-l cel mai mare, spre mijloc. De obicei e produsul, iar textul stă lângă el, nu peste el. Apoi scoate din jur ce nu ajută. Câștigi cel mai mult când mărești ceva care era mic. Nu te baza pe o culoare tare: ajută mai puțin decât mărimea și locul.",
    refuse:
      "Nu scrie uriaș „−50%” și mărunt condiția. O informație importantă ascunsă sau scrisă neclar e omisiune înșelătoare: Legea 363/2007, art. 7.",
    limits:
      "Arată unde se uită omul, nu ce cumpără. Cele mai multe rezultate vin din alegeri de produse; nu știm câte sunt cu reclame pe telefon. Ce îi place deja omului îi trage privirea cam la fel de tare. Peschel și Orquin amintesc două studii de mai târziu, pe reclame, care n-au mai găsit că textul mai mare e privit mai mult. Într-o listă citită pe rând, mijlocul se ține minte cel mai greu; acolo lucrează poziția serială.",
    tags: ["eye-tracking", "orquin", "stojic", "peschel", "pieters"],
    related: [
      "o-privire",
      "text-mediu",
      "restorff",
      "pozitie-seriala",
      "fata-pe-langa",
      "un-singur-gest",
    ],
    protocols: [
      {
        cite: "Orquin, Lahm & Stojić, Psychological Bulletin, 2021",
        n: "122 de rezultate; 87 de studii în datele publice ale autorilor",
        result:
          "Legătura cu privirea: locul din mijloc 0,43, mărimea 0,35, puține lucruri în jur 0,24, culoarea și contrastul 0,13.",
        status: "ține",
      },
      {
        cite: "Pieters & Wedel, J. Marketing, 2004",
        n: "1.363 de reclame tipărite, peste 3.600 de oameni",
        result:
          "Poza atrage privirea oricât de mare e. Textul o atrage pe măsura mărimii lui. Două studii de după n-au mai găsit partea despre text.",
        status: "contestat",
      },
    ],
  },
  {
    id: "text-mediu",
    domain: "strategie",
    node: "acc",
    title: "Pe o poză cu acțiune, textul mediu a adus cele mai multe clicuri",
    kicker: "Farace et al., Journal of Marketing, 2026 · Legge & Bigelow, 2011",
    summary:
      "Aceeași reclamă, cu un schior în plină coborâre, a rulat pe Facebook cu text mic, mediu și mare. Cu text mediu a adus de peste două ori mai multe clicuri decât cu text mic și cu ceva mai multe decât cu text mare. Textul prea mic nu se citește în fugă, iar cel prea mare ia locul pozei. La pozele liniștite, cum e un produs pe masă, n-a ieșit un câștigător clar; acolo ajunge să se citească ușor.",
    mechanism:
      "Textul și poza se bat pe aceeași privire. Sub o anumită mărime, citim mult mai încet, iar textul se pierde. Peste o anumită mărime, literele acoperă ce se întâmplă în poză și totul pare înghesuit. Imaginile cu text mediu au părut mai frumoase și mai bine făcute, iar asta a explicat cel mai bine de ce au plăcut. E o explicație probabilă.",
    substrate:
      "Nu e un scaner. S-au numărat clicuri la o reclamă pusă de cercetători pe Facebook, reacții la postări, note date de oameni și viteza la citit. Nu s-au numărat vânzări.",
    evidence:
      "Journal of Marketing, 2026, 90(1):132–151, citit în varianta autorilor. Studiul 3a: o reclamă cu o poză de schi, pentru o firmă inventată, cu mesajul „Câștigă o vacanță la zăpadă!”, pe Facebook, pe calculator, în SUA, o săptămână, 165.617 afișări. Text mic: 81 de clicuri din 54.964 de afișări (0,15%). Mediu: 187 din 55.842 (0,33%). Mare: 145 din 54.811 (0,26%). Mediu față de mic, p < 0,001; față de mare, p = 0,03. Dacă numeri toate reacțiile, nu doar clicurile, diferența față de mare nu mai e sigură (p = 0,13). Am măsurat noi imaginile din anexă: litera mică (x, a, o) are cam 2%, 4,5% și 6,5% din lățimea pozei, iar textul întreg ocupă cam 5%, 15% și o treime din ea. Studiul 3b, o poză de surf, 93.301 afișări: același text la margine 0,74% clicuri, mai spre mijloc 0,60% (p = 0,03), la mijloc 0,62% (p = 0,06). Pe Twitter (5.589 de postări, dintre care 615 cu un text pus pe poză), la pozele cu acțiune a mers cel mai bine textul pe 24% din imagine; pe Instagram (8.467 de postări), pe 11%. La pozele liniștite, mărimea n-a contat pe Twitter și nici într-un experiment cu 315 oameni, iar pe Instagram legătura a ieșit amestecată; autorii scriu că n-au dovezi constante. Într-un test cu 153 de studenți, textul mic a plăcut mai puțin decât cel mediu și la pozele liniștite. Legge și Bigelow, Journal of Vision, 2011, 11(5):8, citit: citim repede cât timp litera mică are cel puțin 1,4 mm, la 40 cm de ochi. Boccardo și colab., PLOS ONE, 2023, e0282947, citit: 217 oameni din Italia țineau telefonul la 33–40 cm; cei care vedeau greu de aproape aveau litere de 2,01 mm.",
    signature: "„Am citit din prima și am văzut și poza.”",
    recognize:
      "Uită-te o secundă la imagine, pe telefon, apoi întoarce capul. N-ai apucat să citești: textul e prea mic. Ai citit, dar nu știi ce era în poză: e prea mare.",
    design:
      "Pe o imagine lată de 1080 de pixeli, mesajul principal să aibă litera mică (x, a, o) înaltă de 45–50 de pixeli, adică un font de vreo 90 de pixeli. Nimic important sub 24, adică un font de vreo 46. La altă lățime, socotește 4,5% și 2,2% din ea. Dacă în poză se întâmplă ceva, tot textul la un loc să ia între o zecime și un sfert din imagine, pe margine, nu peste om sau produs. La o poză liniștită ai mai multă libertate: textul la mijloc n-a stricat, doar să nu fie mic. Dacă nu încape, taie cuvinte, nu micșora literele.",
    refuse:
      "Nu scrie mărunt tocmai ce strică oferta: condiția, taxa, termenul. O informație importantă scrisă neclar e omisiune înșelătoare: Legea 363/2007, art. 7.",
    limits:
      "La clicuri s-a testat o singură reclamă, cu o poză de schi, pe calculator, în SUA, de o singură echipă. S-au încercat poze, nu clipuri. Reclama anunța un concurs, nu vindea un produs, iar clicurile nu sunt vânzări. Facebook alege singur cui arată fiecare variantă. În varianta mare, literele intrau peste schior, iar în cea mică galbenul se vedea slab pe zăpadă, deci nu știm cât face mărimea și cât restul. Pixelii sunt socoteala noastră: 1,4 mm pe un ecran lat de 60–70 mm. Cine vede greu de aproape are nevoie de cam 3% din lățime chiar și la textul mărunt.",
    tags: ["litere", "font", "lizibil", "imagine", "farace", "legge", "bigelow", "boccardo"],
    related: [
      "marime-si-centru",
      "o-privire",
      "fluenta-adevar",
      "incarcare-cognitiva",
      "sortare-algoritmica",
    ],
    protocols: [
      {
        cite: "Farace et al., J. Marketing, 2026, studiul 3a",
        n: "165.617 afișări ale aceleiași reclame, 413 clicuri",
        result:
          "Text mic 0,15% clicuri, mediu 0,33%, mare 0,26%. Mediu față de mic, p < 0,001; față de mare, p = 0,03. O poză cu acțiune, pe calculator, în SUA.",
        status: "mic",
      },
      {
        cite: "Farace et al., J. Marketing, 2026, studiul 2a",
        n: "315 oameni, câte 10 postări fiecare",
        result:
          "La pozele cu acțiune, oamenii ar fi apreciat sau distribuit mai degrabă postarea cu text mediu, la limită (p = 0,05). La pozele liniștite, mărimea n-a contat.",
        status: "mic",
      },
      {
        cite: "Legge & Bigelow, Journal of Vision, 2011",
        n: "nu un singur experiment: trecere în revistă a studiilor despre citit",
        result:
          "Citirea merge repede cât timp litera mică are între 0,2 și 2 grade, adică de la 1,4 mm în sus la 40 cm. Sub atât, scade brusc.",
        status: "ține",
      },
    ],
  },
  {
    id: "produs-in-mana",
    domain: "strategie",
    node: "dmn",
    title: "Fața strânge aprecieri, produsul în mână aduce dorință",
    kicker: "Hartmann et al., Journal of Marketing Research, 2021",
    summary:
      "Fața cuiva lângă produs strânge aprecieri, iar mâna care ține produsul strânge comentarii de felul „vreau și eu”. Așa a ieșit la foarte multe postări ale unor oameni obișnuiți, nu ale firmelor. Și în teste, oamenii au spus că ar cumpăra mai degrabă produsul văzut în mână. Aprecierea pare să meargă la om, iar dorința la produs.",
    mechanism:
      "Mâna fără față lasă un loc liber. Privitorul se vede mai ușor pe el folosind produsul. O față îi mută gândul la omul din poză. În teste, cei care s-au gândit mai mult la ei înșiși au vrut mai mult produsul, așa că explicația e probabilă. Altă echipă a găsit că nu ajunge să arăți o mână: ea trebuie să atingă produsul.",
    substrate:
      "Nu e un scaner. S-au numărat aprecieri, comentarii și clicuri, iar în teste oamenii au spus cât ar vrea să cumpere. La comparația dintre față și mână nu s-au numărat cumpărături.",
    evidence:
      "Journal of Marketing Research, 2021, 58:1159–1177, citit pe secțiuni. Peste 258.000 de postări de pe Twitter și Instagram, ale unor oameni obișnuiți, nu ale firmelor, cu 185 de mărci de mâncare și băutură. Fața a strâns mai multe aprecieri decât produsul în mână: cu 49% pe Twitter și cu 28% pe Instagram. Produsul în mână a strâns mai multe comentarii de cumpărare decât fața: cu 78% și cu 70%. Ele sunt însă rare: în medie 0,02 la o postare pe Twitter și 0,51 pe Instagram. 622 de reclame la electronice care se țin în mână, din 58 de țări: produsul în mână a adus cu circa 13% mai multe clicuri decât fața; față de produsul singur, diferența nu e sigură. Experiment cu 750 de oameni și un burger, dorința de cumpărare de la 1 la 7: 5,21 în mână, 4,81 cu față, 4,65 produsul singur; dorința de a aprecia poza n-a diferit (p = 0,16). Al doilea, cu 450 de oameni și o băutură: 3,99 în mână, 3,47 cu față. Luangrath, Peck, Hedgcock și Xu, Journal of Marketing Research, 2022, 59:306–326 (am citit rezumatul și articolul autorilor): opt studii. Într-unul cu 144 de studenți, în realitate virtuală, cei care își vedeau mâna atingând un tricou ar fi plătit în medie cu 33% mai mult decât ceilalți. Pe 4.535 de postări de pe Instagram, ale patru firme, atingerea a mers împreună cu 65% mai multe aprecieri. Bharadwaj și colab., Journal of Marketing, 2022, 86:27–47 (am citit rezumatul): 99.451 de prezentări de vânzare în direct; orice emoție pe fața vânzătorului, chiar și bucuria, a mers împreună cu vânzări mai mici.",
    signature: "„Ce bine stă în mână. Cât costă?”",
    recognize:
      "Citește comentariile. Dacă vorbesc despre om, fața a luat privirea. Dacă întreabă cât costă și de unde se ia, a luat-o produsul.",
    design:
      "Fă o poză ca din ochii celui care folosește produsul: se vede mâna, iar mâna îl atinge. Păstrează fața când produsul stă chiar pe ea, ca ochelarii sau cremele, ori când vrei aprecieri, știind că ele nu sunt vânzări. Ca să știi cum e la tine, pune ambele poze în aceleași zile și numără întrebările de preț și comenzile, nu aprecierile.",
    refuse:
      "Nu da un actor, un angajat sau un om făcut cu AI drept client. Firma n-are voie să se dea drept client (punctul 22) și nici să pună ori să comande recomandări false, ca venite de la clienți (punctul 27): Legea 363/2007, anexa 1, practici înșelătoare.",
    limits:
      "Comparația cu fața vine de la o singură echipă și de pe poze, nu de pe clipuri. Postările erau ale unor oameni obișnuiți, nu ale magazinelor, și n-au fost trase la sorți, deci acolo e o legătură, nu o cauză. În test, fața n-a crescut dorința de a aprecia poza, iar câștigul mâinii e de vreo jumătate de punct din șapte. S-au încercat mâncarea, băutura și electronicele; la frumusețe, spun autorii, fața poate fi necesară ca să se vadă folosul. O idee vecină, că ajută și produsul întors spre mâna cu care îl iei, n-a mai ieșit la 823 de oameni din Japonia (Motoki și Iseki, 2022).",
    tags: ["selfie", "hartmann", "luangrath", "bharadwaj"],
    related: [
      "auto-referinta",
      "simpatie",
      "emotie-din-produs",
      "vizualizari-nu-vanzari",
      "ai-pe-nevazute",
      "maini-care-arata",
    ],
    protocols: [
      {
        cite: "Hartmann, Heitmann, Schamp & Netzer, JMR, 2021",
        n: "peste 258.000 de postări, 622 de reclame și două experimente, cu 750 și 450 de oameni",
        result:
          "Dorința de cumpărare, de la 1 la 7: 5,21 cu produsul în mână, 4,81 cu față, 4,65 produsul singur. La clicuri, cu circa 13% peste față; față de produsul singur, nesigur.",
        status: "mic",
      },
      {
        cite: "Luangrath, Peck, Hedgcock & Xu, JMR, 2022",
        n: "opt studii; în cel cu realitate virtuală, 144 de studenți",
        result:
          "Mâna care atinge produsul îl face să pară mai al tău. În realitate virtuală, oamenii ar fi plătit în medie cu 33% mai mult. O mână care nu îl atinge nu ajunge.",
        status: "mic",
      },
      {
        cite: "Bharadwaj et al., J. Marketing, 2022",
        n: "99.451 de prezentări de vânzare în direct, la un singur magazin de pe internet",
        result:
          "Orice emoție pe fața vânzătorului, chiar și bucuria, a mers împreună cu vânzări mai mici, mai ales la mijlocul prezentării. E o legătură, nu o cauză.",
        status: "mic",
      },
      {
        cite: "Klostermann, Meißner, Musalem & Decker, J. Academy of Marketing Science, 2026",
        n: "nu e un experiment cu N citit aici. Postări de pe Instagram despre ceasuri și pantofi; rezumatul nu spune câte",
        result:
          "Când influencerul abia arată produsul, postarea lui strânge mai multe aprecieri și comentarii. Când produsul se vede bine, oamenii reacționează apoi mai mult la postările mărcii. O legătură. Am citit rezumatul.",
        status: "mic",
      },
    ],
  },
  {
    id: "emotie-din-produs",
    domain: "strategie",
    node: "ins",
    title: "Emoția te ajută când vine din produs",
    kicker: "Akpinar & Berger, Journal of Marketing Research, 2017",
    summary:
      "Când emoția vine din ce face produsul, oamenii dau reclama mai departe și ar și cumpăra mai degrabă. Când povestea n-are legătură cu produsul, o dau mai departe la fel de mult, dar părerea despre marcă nu se mișcă. Reclamele care doar informează ajută marca, dar se dau mai departe mai rar.",
    mechanism:
      "Când produsul face emoția, omul leagă bucuria de el și află ceva despre el. Când o face o poveste care ar merge la orice, bucuria rămâne la poveste, iar omul simte mai ușor că e împins să cumpere. Autorii au găsit semne pentru amândouă, dar slabe, deci explicația e doar probabilă.",
    substrate:
      "Nu e un scaner. S-au numărat distribuiri la reclame adevărate, iar în teste oamenii au spus cât le place marca și cât ar vrea s-o cumpere.",
    evidence:
      "Journal of Marketing Research, 2017, 54:318–330, citit întreg. 240 de reclame video adevărate: cele emoționante s-au dat mai departe mai mult, dar doar cam o cincime aveau marca bine legată de poveste. Trei experimente pe studenți, cu note de la 1 la 7. Dorința de cumpărare, în primul (131 de oameni, un săpun): 2,53 când emoția n-avea legătură cu produsul, 3,53 când venea din el, 3,37 la reclama care doar informa. În al treilea (149 de oameni): 3,58, 4,42 și 4,29. În al doilea (140 de oameni), reclama putea fi trimisă cuiva. Au trimis-o 68% când emoția n-avea legătură, 70% când venea din produs și 48% la cea care informa. Părerea despre marcă a rămas pe loc la prima (3,63 și 3,62) și a crescut la celelalte (de la 3,85 la 4,81 și de la 3,68 la 4,34). Yang, Zhang și Zhang, Marketing Science, 2025, 44:247–267 (am citit rezumatul și o variantă de lucru din 2022): circa 20.000 de reclame video cu influenceri, de pe TikTok-ul din China; când produsul apărea chiar în partea cea mai atrăgătoare a clipului, vânzările creșteau mai mult. Teixeira, Picard și el Kaliouby, Marketing Science, 2014, citit pe secțiuni: 82 de reclame, 178 de oameni; zâmbetele venite după ce apare marca au mers cu mai multă dorință de cumpărare, cele dinainte nu.",
    signature: "„Am plâns la reclama aia. Nu mai știu a cui era.”",
    recognize:
      "Acoperă produsul și numele cu palma. Dacă reclama te mișcă la fel, emoția e a poveștii, nu a produsului.",
    design:
      "Pune emoția în clipa în care produsul schimbă ceva: o ușurare, o mirare, o grijă care trece. Atunci produsul să fie în cadru. În studiu, filmul cu străzi pline de spumă a mers pentru un săpun. Filmul cu oameni aruncați de un tobogan uriaș într-un lac n-a mers pentru săpun, dar a mers pentru costume de baie. Arată produsul înainte de clipa frumoasă, nu doar la final.",
    refuse:
      "Nu umfla un pericol ca să miști omul. Legea 363/2007 interzice să spui neadevăruri despre pericolul pentru siguranța lui sau a familiei lui dacă nu cumpără: anexa 1, practici înșelătoare, punctul 12. Legea 148/2000, art. 6, interzice reclama care exploatează frica (am citit o copie neoficială, din 2008).",
    limits:
      "E o singură echipă, cu studenți din SUA, Turcia și Olanda, mărci inventate și intenții, nu cumpărături. O echipă din Belgia (Geuens și colab., 2010, vreo 390 de oameni) a găsit ceva mai blând: la produse luate fără multă gândire a ajutat și o emoție fără legătură, la cele alese cu grijă aproape deloc, și n-a stricat nicăieri. Vânzările de pe TikTok sunt din China și au crescut mai ales la produse ieftine, luate din impuls. N-am găsit un test făcut de un magazin mic.",
    tags: ["emotie", "akpinar", "berger", "teixeira"],
    related: [
      "produs-in-mana",
      "emotie-raspandire",
      "heuristica-afect",
      "vizualizari-nu-vanzari",
      "tonul-schimbat-live",
      "povestea-continua",
    ],
    protocols: [
      {
        cite: "Akpinar & Berger, JMR, 2017",
        n: "240 de reclame adevărate și trei experimente, cu 131, 140 și 149 de studenți",
        result:
          "Dorința de cumpărare, de la 1 la 7: 2,53 când emoția n-are legătură cu produsul, 3,53 când vine din el. Au dat reclama mai departe 68% și 70%.",
        status: "mic",
      },
      {
        cite: "Yang, Zhang & Zhang, Marketing Science, 2025",
        n: "circa 20.000 de reclame video cu influenceri, în varianta din 2022; vânzări la 2.685 dintre ele",
        result:
          "Când produsul apare în partea cea mai atrăgătoare a clipului, vânzările cresc mai mult. Aprecierile, comentariile și distribuirile n-au avut nicio legătură cu vânzările.",
        status: "mic",
      },
      {
        cite: "Teixeira, Picard & el Kaliouby, Marketing Science, 2014",
        n: "178 de oameni, 82 de reclame",
        result:
          "Zâmbetele venite după ce apare marca merg cu mai multă dorință de cumpărare. Cele dinainte, nu. Prea multă distracție o scade.",
        status: "mic",
      },
    ],
  },
  {
    id: "vizualizari-nu-vanzari",
    domain: "strategie",
    node: "str",
    title: "Vizualizările și aprecierile nu sunt vânzări",
    kicker: "John et al., Journal of Marketing Research, 2017 · Tucker, 2015",
    summary:
      "O cifră mare arată că ai fost văzut, nu că ai vândut. Reclamele video cu mai multe vizualizări au convins, în medie, mai puțin pe fiecare om care le vedea. Iar oamenii puși să apese „îmi place” pe pagina unei mărci n-au ajuns s-o placă sau s-o cumpere mai mult. De obicei apasă cine o plăcea deja.",
    mechanism:
      "Ce te face să dai un clip mai departe e adesea altceva decât ce te face să cumperi. Au convins mai puțin, se pare, clipurile care șocau; cele amuzante și-au păstrat puterea. Iar „îmi place” apasă mai ales cine ține deja la marcă, așa că numărul arată o simpatie veche, nu una făcută atunci. Partea asta a fost testată direct; prima e doar probabilă.",
    substrate:
      "Nu e un scaner. Sunt sondaje după reclamă, butoane apăsate, vânzări numărate la reclame de pe TikTok și un balsam de buze pe care oamenii îl puteau lua în locul unui bonus de 20 de cenți.",
    evidence:
      "Tucker, Marketing Science, 2015, 34:281–296 (am citit rezumatul și o variantă de lucru din 2011). 400 de reclame video din 2010, circa 24.000 de răspunsuri; jumătate dintre oameni vedeau reclama, jumătate alta, ca martor. La fiecare milion de vizualizări în plus, reclama convingea cu vreo 10% mai puțin. Nu și când clipul strângea multe comentarii sau când lumea pomenea produsul pe nume. După o socoteală aproximativă a autoarei, numărul total de oameni convinși mai creștea până pe la 3–4 milioane de vizualizări, unde ajunseseră doar 6% dintre reclame. John și colab., Journal of Marketing Research, 2017, 54:144–155, citit întreg: peste 14.000 de oameni în total. În 16 experimente adunate, apăsarea pe „îmi place” n-a îmbunătățit părerea despre marcă (d = −0,051, p = 0,06). Balsamul de buze l-au luat 36,1% dintre cei lăsați să apese, 38,3% dintre cei care voiau, dar au primit butonul abia la sfârșit, și 31,4% dintre cei care apăsaseră mai demult; diferențele pot fi întâmplare (p = 0,25). Dintre cei care n-au vrut să apese, 16,4%. Yang, Zhang și Zhang, Marketing Science, 2025, 44:247–267 (varianta de lucru din 2022): la 2.685 de clipuri de reclamă de pe TikTok, din China, vânzările n-au avut nicio legătură cu aprecierile, comentariile sau distribuirile (ρ între 0,0009 și 0,0024).",
    signature: "„A explodat clipul. Comenzile, nu.”",
    recognize:
      "Cineva spune „a făcut un milion de vizualizări” și se oprește acolo. Întreabă câte comenzi, câte cereri de preț, câte mesaje.",
    design:
      "Scrie înainte de publicare ce numeri: comenzi, cereri de preț, mesaje. Pune pe fiecare clip linkul sau codul lui, ca să știi de unde a venit omul. Compară câte comenzi vin la o mie de vizualizări. Nu trage concluzia până n-ai cel puțin 30 de comenzi la fiecare variantă; asta e regula casei. Vizualizările citește-le ca pe o ușă deschisă: atâția oameni au avut ocazia să afle de tine.",
    refuse:
      "Nu cumpăra vizualizări, aprecieri sau urmăritori. Aprecierile false sunt socotite recomandări false: Legea 363/2007, anexa 1, practici înșelătoare, punctul 27, și Directiva (UE) 2019/2161.",
    limits:
      "Cine nu te-a văzut nu poate cumpăra, deci vizualizările contează ca ocazie. Partea despre ele stă pe un singur studiu, cu reclame din 2010; vizualizările n-au fost trase la sorți, iar convingerea e o intenție spusă într-un sondaj. Postările proprii ale mărcilor merg, în medie, împreună cu vânzări mai mari, și mai ales la mărcile cu puțini urmăritori (Liadeli și colab., 2023, rezumat). Un test pe teren (Mochon și colab., 2017, rezumat) a găsit totuși un folos al urmăritorilor, dar numai când firma a plătit ca postările să ajungă la ei.",
    tags: ["vizualizari", "aprecieri", "viral", "tucker", "mochon"],
    related: [
      "goodhart",
      "emotie-raspandire",
      "valoare-impartire",
      "cere-pasul",
      "clicuri-amagitoare",
      "cod-nefolosit",
    ],
    protocols: [
      {
        cite: "John, Emrich, Gupta & Norton, JMR, 2017",
        n: "peste 14.000 de oameni, în peste 20 de experimente",
        result:
          "Apăsarea pe „îmi place” n-a îmbunătățit părerea despre marcă (d = −0,051, p = 0,06). Au luat produsul 36,1% dintre cei lăsați să apese și 38,3% dintre cei care voiau, dar au primit butonul abia la sfârșit.",
        status: "ține",
      },
      {
        cite: "Tucker, Marketing Science, 2015",
        n: "400 de reclame video, circa 24.000 de răspunsuri",
        result:
          "La fiecare milion de vizualizări în plus, reclama convinge cu vreo 10% mai puțin pe fiecare om. Excepție: clipurile cu multe comentarii sau cu produsul pomenit pe nume.",
        status: "mic",
      },
      {
        cite: "Yang, Zhang & Zhang, Marketing Science, 2025",
        n: "2.685 de clipuri de reclamă cu vânzări cunoscute, în varianta din 2022",
        result:
          "Vânzările n-au avut nicio legătură cu aprecierile, comentariile sau distribuirile: ρ între 0,0009 și 0,0024.",
        status: "mic",
      },
    ],
  },
  {
    id: "fara-buton-de-cumparare",
    domain: "strategie",
    node: "amy",
    title: "Nu s-a găsit un buton care te face să cumperi",
    kicker: "Knutson et al., 2007 · Venkatraman et al., JMR, 2015",
    summary:
      "Ce simte omul contează, dar nu printr-un singur loc din creier pe care să-l apeși. Se spune des că 90 sau 95% din cumpărare e emoție, și e ușor de crezut, fiindcă o parte e adevărată. Pentru cifră însă n-am găsit nicio măsurătoare. Când oamenii au făcut cumpărături în scaner, amigdala n-a arătat ce vor lua. Când au fost întrebați simplu cât le place și cât ar da, răspunsul lor a arătat mult mai bine.",
    mechanism:
      "Cea mai veche urmă a cifrei pe care am găsit-o e o carte din 1999: ca regulă aproximativă, 95% din gândire se face fără să ne dăm seama. Gândire, nu emoție. În 2003, o carte de marketing a spus același lucru despre cumpărături, iar o recenzie se plânge că nu arată de unde vine numărul. Ce s-a văzut cu adevărat: înainte de cumpărare, în creier se vede și cât îi place omului produsul, și cât îl supără prețul. Lucrează mai multe locuri deodată, nu unul singur.",
    substrate:
      "Aici chiar e un scaner: 26 de oameni la studiul cu produse, 29 la cel cu reclame TV. Scanerul arată unde se schimbă curgerea sângelui în creier. Nu citește gânduri și nu spune ce simte omul.",
    evidence:
      "Neuron, 2007, 53:147–156, citit întreg. 40 de oameni scanați, 26 păstrați, între 18 și 26 de ani. Au văzut 80 de produse cu preț și puteau cumpăra cu bani primiți de la cercetători. Răspunsurile lor au explicat alegerea mult mai bine decât semnalul din creier: 0,528 față de 0,105, iar împreună 0,533 (pseudo-R²). Doar din creier, alegerea se ghicea în 60% din cazuri, față de 50% la noroc. Amigdala n-a prezis cumpărarea. Venkatraman și colab., Journal of Marketing Research, 2015, 52:436–452, citit pe secțiuni: 277 de oameni și 37 de reclame TV, dintre care 26 comparate cu vânzările. Întrebările obișnuite au fost, scriu autorii, de departe cele mai bune. Peste ele, doar scanerul a mai îmbunătățit sigur socoteala, iar dintre zonele din creier doar striatul ventral, legat de răsplată (0,869, eroare 0,239); amigdala nu (−0,164, eroare 0,253). Scholz și colab., PNAS Nexus, 2025, citit pe secțiuni: 16 seturi de date, 572 de oameni, 739 de mesaje; creierul explică, în medie, 1,17% din cât de bine merge un mesaj la lumea largă; zonele legate de emoție au avut și ele o legătură. Despre 95%: Lakoff și Johnson, Philosophy in the Flesh, 1999, și Zaltman, How Customers Think, 2003, citite prin extrase, un interviu și o recenzie. Pentru 90% n-am găsit nicio sursă.",
    signature: "„Dacă apăs butonul potrivit, cumpără pe loc.”",
    recognize:
      "O cifră rotundă, fără studiu lângă ea: „95% din decizii sunt emoție”. Sau cuvinte despre creier puse lângă un produs: „activează amigdala”, „declanșează dopamina”.",
    design:
      "Leagă emoția de ce face produsul: acolo lucrează legea „Emoția te ajută când vine din produs”. Fă prețul ușor de înțeles, fiindcă și el se simte. Apoi întreabă câțiva oameni cât le place și cât ar da. Costă mai puțin decât un scaner și, în studiile astea, a ghicit mai bine.",
    refuse:
      "Nu promite că o reclamă „activează” ceva în creier și nu pune cuvinte despre creier lângă produs ca să pară dovedit. Nu ascunde mesaje pe care omul să nu le observe: reclama subliminală e interzisă de Legea 148/2000, art. 6 (am citit o copie neoficială, din 2008).",
    limits:
      "Sunt puțini oameni, din SUA, iar la studiul cu produse foarte tineri. Că amigdala n-a arătat nimic la 26 de oameni nu înseamnă că nu contează deloc: la reclamele TV a răspuns la cele care plăceau, doar că n-a arătat nimic sigur despre vânzări. Părerile au fost cerute după ce oamenii aleseseră deja, ceea ce le dă un avantaj. La reclamele TV, scanerul a îmbunătățit mult socoteala peste întrebări, spun autorii, dar pe numai 26 de reclame. Legea nu spune că oamenii cumpără la rece.",
    tags: [
      "neuromarketing",
      "emotie",
      "amigdala",
      "subconstient",
      "knutson",
      "venkatraman",
      "zaltman",
    ],
    related: [
      "emotie-din-produs",
      "deturnare-amigdala",
      "heuristica-afect",
      "marker-somatic",
      "protocol-mituri",
      "sisteme-duale",
    ],
    protocols: [
      {
        cite: "Knutson et al., Neuron, 2007",
        n: "26 de oameni analizați din 40, 80 de produse",
        result:
          "Cât le place și cât ar da explică alegerea mult mai bine decât creierul: 0,528 față de 0,105. Amigdala n-a prezis cumpărarea.",
        status: "mic",
      },
      {
        cite: "Venkatraman et al., JMR, 2015",
        n: "277 de oameni, 37 de reclame TV; 29 de oameni la scaner",
        result:
          "Întrebările obișnuite au prezis cel mai bine cât vinde reclama. Din creier a mai adăugat ceva sigur doar striatul ventral, nu amigdala.",
        status: "mic",
      },
      {
        cite: "Lakoff & Johnson, 1999 · Zaltman, 2003",
        n: "nu e un experiment cu N citit aici. Două cărți, fără un studiu arătat în spatele cifrei",
        result:
          "Cifra de 95% e o regulă aproximativă despre gândirea inconștientă, dusă apoi la cumpărături. N-am găsit pe nimeni care s-o fi măsurat.",
        status: "contestat",
      },
    ],
  },
  {
    id: "saturatia-reclamei",
    domain: "strategie",
    node: "hip",
    title: "Reclama repetată place până la un punct",
    kicker: "Schmidt & Eisend, Journal of Advertising, 2015 · Montoya et al., 2017",
    summary:
      "Aceeași reclamă place, în medie, tot mai mult la primele vederi, apoi vine un vârf și începe să sature. La o marcă necunoscută, săturarea vine mai repede. În schimb, reclama se ține minte mai bine cu fiecare vedere, cel puțin la început.",
    mechanism:
      "Primele vederi fac lucrul cunoscut, iar ce e cunoscut place mai ușor. După un timp nu mai afli nimic nou. La o marcă necunoscută, oamenii au început mai repede să se gândească la trucul din spatele reclamei. Ultima parte s-a văzut în experimente; restul e explicația probabilă.",
    substrate:
      "Nu e un scaner. Oamenii au văzut lucrul de un număr de ori și au spus cât le place și ce țin minte. Cele mai multe cifre vin din experimente, nu din campanii adevărate.",
    evidence:
      "Schmidt și Eisend, Journal of Advertising, 2015, 44:415–428 (am citit rezumatul; el nu spune câte studii a adunat). În experimente, părerea ajunge la vârf pe la a zecea vedere, iar ținerea de minte crește cu fiecare vedere cel puțin până la a opta. Pauzele dintre vederi ajută părerea, vederile dese ajută ținerea de minte, iar amândouă scad cu timpul. Montoya și colab., Psychological Bulletin, 2017, 143:459–498 (am citit rezumatul): 268 de curbe din 81 de articole, nu doar despre reclame. La lucrurile văzute, plăcerea urcă și apoi coboară; la cele auzite, nu. Campbell și Keller, Journal of Consumer Research, 2003, 30:292–304 (am citit rezumatul): două experimente, la televizor și pe internet; aceeași reclamă s-a tocit mai repede când era a unei mărci necunoscute. Kronrod și Huber, International Journal of Research in Marketing, 2019, 36:306–324, citit pe secțiuni: cele mai multe studii care găsesc un vârf îl găsesc pe la trei vederi, iar 13 articole din 22 găsesc că, pe termen scurt, repetarea strică părerea. În două cămine, reclama văzută mai des i-a enervat pe mai mulți (227 din 400), dar după șase săptămâni 194 din 331 au luat cadoul mărcii ei, nu pe celălalt; într-unul dintre cămine alegerile s-au împărțit aproape egal. Sahni, Quantitative Marketing and Economics, 2015, 13:203–247 (am citit rezumatul): la reclame adevărate pe internet, împărțite la întâmplare, oamenii au cumpărat mai des când ele veneau răsfirat decât când veneau grămadă. Braun și Moe, Marketing Science, 2013 (am citit rezumatul): într-o simulare, schimbarea reclamei după ce văzuse deja omul aducea cu 12,7% mai multe vizite.",
    signature: "„Iar reclama asta? Am înțeles.”",
    recognize:
      "Aceeași reclamă vine iar și iar în aceeași seară. Sub ea, comentariile nu mai sunt despre produs, ci despre cât de des apare.",
    design:
      "Dacă marca ta nu e cunoscută, pregătește două-trei reclame cu adevărat diferite, nu aceeași cu altă culoare. Lasă pauze între afișări: așa place mai mult și, într-un test pe internet, s-a și cumpărat mai mult. Vederile dese ajută doar ținerea de minte. Schimbă reclama când vezi că urcă costul pe comandă, nu când te-ai săturat tu de ea. Un număr bun pentru toți nu există; două-trei e numărul nostru de lucru.",
    refuse:
      "Nu alerga omul cu aceeași reclamă până cedează și nu repeta o afirmație nedovedită ca să pară adevărată. Mesajele insistente pe care nu le vrea, la telefon sau pe e-mail, sunt practică agresivă: Legea 363/2007, anexa 1, practici agresive, punctul 3.",
    limits:
      "Zece e o medie din experimente, nu o țintă; multe studii separate găsesc vârful mult mai devreme sau nu văd deloc urcușul. Că marca necunoscută satură mai repede stă pe două experimente. Enervarea poate să treacă, dar numai dacă omul are nevoie de produs atunci când alege. La sinteze am citit rezumatele, nu articolele întregi. Niciunul dintre studiile citite de noi nu măsoară câte vederi suportă un om pe telefon.",
    tags: ["reclama", "repetitie", "schmidt", "eisend", "montoya", "campbell", "kronrod"],
    related: [
      "expunere-mera",
      "adevar-iluzoriu",
      "cunoastere-persuasiunii",
      "newsletter-rar",
      "retargeting-dinamic",
    ],
    protocols: [
      {
        cite: "Montoya, Horton, Vevea, Citkowicz & Lauber, Psychological Bulletin, 2017",
        n: "268 de curbe din 81 de articole",
        result:
          "La lucrurile văzute de mai multe ori, plăcerea urcă și apoi coboară. La cele auzite, nu. Nu sunt doar reclame.",
        status: "ține",
      },
      {
        cite: "Schmidt & Eisend, Journal of Advertising, 2015",
        n: "nu e un experiment cu N citit aici. Sinteză; rezumatul nu spune câte studii a adunat",
        result:
          "În experimente, părerea ajunge la vârf pe la a zecea vedere. Ținerea de minte crește cel puțin până la a opta.",
        status: "ține",
      },
      {
        cite: "Campbell & Keller, JCR, 2003",
        n: "nu e un experiment cu N citit aici. Două experimente; rezumatul nu spune câți oameni",
        result:
          "Aceeași reclamă se tocește mai repede la o marcă necunoscută, iar oamenii se gândesc mai des că e un truc nepotrivit.",
        status: "mic",
      },
    ],
  },
  {
    id: "cere-pasul",
    domain: "strategie",
    node: "str",
    title: "Când ceri un pas clar, unii îl fac pe loc",
    kicker: "Liaukonyte, Teixeira & Wilbur, Marketing Science, 2015",
    summary:
      "Reclamele TV care spuneau limpede ce să faci au adus mai mulți oameni pe site în minutele de după și mai multe vânzări. Cele care explicau sau emoționau au adus mai puține vizite, dar mai multe cumpărături. Vizitele și vânzările nu cresc mereu împreună.",
    mechanism:
      "Omul interesat are nevoie de un singur lucru: ce fac acum. Când pasul e spus, îl poate face cât mai ține minte reclama. Când nu e spus, amână și uită. E o explicație probabilă; studiul a măsurat ce au făcut oamenii, nu ce au gândit.",
    substrate:
      "Nu e un scaner. Sunt vizite și cumpărături pe site-uri, numărate chiar înainte și chiar după ce a trecut reclama la televizor.",
    evidence:
      "Marketing Science, 2015, 34:311–330 (am citit rezumatul și comunicatele universităților). 1.224 de reclame TV ale 20 de mărci, pe care s-au cheltuit 3,4 miliarde de dolari, și ce au făcut pe internet 100.000 de gospodării din SUA. S-au comparat cele două minute de dinainte cu cele două de după, apoi două ore, față de mărci care nu aveau reclamă atunci. Reclamele care cereau o acțiune au crescut vizitele directe și vânzările. Au vândut mai mult fiindcă au venit mai mulți, nu fiindcă fiecare cumpăra mai des. Cele cu informație sau emoție au scăzut vizitele și au crescut cumpărăturile, iar la cele mai multe mărci rezultatul final a fost bun. Rezumatul nu dă mărimea efectului. Fossen și Schweidel, Marketing Science, 2019, 38:274–295, citit pe secțiuni: 1.685 de difuzări, cinci magazine. Adresa de site pusă în reclamă n-a adus sigur mai mult: 0,05 la vizite, eroare 0,06, și 0,02 la cumpărături, eroare 0,03.",
    signature: "„Și acum ce fac? Unde intru?”",
    recognize:
      "Te uiți la reclamă până la capăt și nu știi ce vrea de la tine. Sau vrea cinci lucruri deodată: urmărește, distribuie, scrie, intră, cumpără.",
    design:
      "Cere un singur pas, cel mai aproape de cumpărare, și spune unde: „Alege mărimea pe site”. Spune-l ca pe o îndrumare, nu ca pe un ordin, și arată înainte de ce merită. Nu te baza doar pe adresa site-ului pusă pe ecran: un studiu spune că aduce vizite, altul n-a văzut sigur nimic. Numără și vizitele, și comenzile, fiindcă pot merge în direcții diferite. „Un singur pas” e practica noastră, nu rezultatul studiului.",
    refuse:
      "Nu striga „doar azi” dacă mâine e la fel: Legea 363/2007, anexa 1, practici înșelătoare, punctul 7. Nu îndemna direct copiii să cumpere: practici agresive, punctul 5. Nu cere aprecieri și distribuiri ca să umfli cifra: Meta le numește momeală și arată postarea mai puțin.",
    limits:
      "E televiziune, în SUA, cu mărci mari, și mai ales minutele de după reclamă. Reclamele n-au fost trase la sorți. Testul altei echipe, pe adresa de site, n-a dat un răspuns sigur. La tonul de comandă, rezultatele se împart: adesea supără, la plăceri merge mai bine (Kronrod și colab., 2012), iar pe clienții fideli îi supără mai tare (Zemack-Rugar și colab., 2017). N-am găsit un test la fel de mare pe clipuri de telefon. La reclamele din căutări, îndemnul n-a ajutat mereu: vezi „Vorbele care aduc clicuri nu aduc mereu și comenzi”.",
    tags: ["call-to-action", "liaukonyte", "teixeira", "wilbur", "fossen"],
    related: [
      "modelul-fogg",
      "frictiune",
      "reactanta",
      "vizualizari-nu-vanzari",
      "cernerea-clicurilor",
      "taie-randuri",
    ],
    protocols: [
      {
        cite: "Liaukonyte, Teixeira & Wilbur, Marketing Science, 2015",
        n: "1.224 de reclame TV, 20 de mărci, 100.000 de gospodării",
        result:
          "Reclamele care cer o acțiune cresc vizitele directe și vânzările. Cele cu informație sau emoție scad vizitele și cresc cumpărăturile. Rezumatul nu dă mărimea.",
        status: "mic",
      },
      {
        cite: "Fossen & Schweidel, Marketing Science, 2019",
        n: "1.685 de difuzări, cinci magazine, 100.000 de oameni urmăriți pe internet",
        result:
          "Adresa de site pusă în reclamă n-a adus sigur mai multe vizite (0,05, eroare 0,06) sau cumpărături (0,02, eroare 0,03).",
        status: "mic",
      },
    ],
  },
  {
    id: "momeala-sexuala",
    domain: "strategie",
    node: "hip",
    title: "Momeala sexuală se ține minte, marca nu",
    kicker: "Wirtz et al., Int. J. of Advertising, 2018 · Lull & Bushman, 2015",
    summary:
      "Reclama cu femei sau bărbați dezbrăcați, ori cu aluzii sexuale, se ține minte mai bine, dar marca din ea nu. Părerea despre marcă iese chiar puțin mai proastă, iar dorința de cumpărare nu se schimbă.",
    mechanism:
      "Trupul ia privirea și lasă puțin loc pentru restul. Omul ține minte ce l-a oprit, nu cine a plătit reclama. Așa cred cercetătorii; sintezele adună rezultate, nu gânduri, deci explicația e doar probabilă.",
    substrate:
      "Nu e un scaner. Sunt experimente adunate la un loc, în care oamenii au spus ce țin minte, ce le place și ce ar cumpăra.",
    evidence:
      "International Journal of Advertising, 2018, 37:168–198 (am citit rezumatul și articolul universității). 78 de studii, în unele calcule cu peste 5.000 de oameni. Ținerea de minte a reclamei: d = 0,38, p < 0,001. A mărcii: 0,09, p = 0,30. Părerea despre marcă: −0,22, p < 0,05. Dorința de cumpărare: 0,01, p = 0,94. Reclama în sine le-a plăcut ceva mai mult bărbaților (0,27) și le-a displăcut femeilor (−0,38). Lull și Bushman, Psychological Bulletin, 2015, 141:1022–1048 (am citit rezumatul): 53 de experimente, 8.489 de oameni, despre sex și violență la un loc, în reclame și în programe. Mărcile din reclamele sexuale au fost judecate mai rău, fără câștig la memorie sau la dorința de cumpărare. Cu cât reclama era mai îndrăzneață, cu atât scădeau toate trei.",
    signature: "„Țin minte poza. A cui era reclama, nu.”",
    recognize:
      "Scoate trupul sau aluzia din reclamă. Dacă despre produs se înțelege la fel, era momeală.",
    design:
      "Arată corpul doar când produsul se poartă sau se pune pe el, și atunci ca să se vadă produsul. Altfel, dă locul acela produsului. Dacă nu ești sigur, arată reclama câtorva oameni și întreabă-i a doua zi a cui era. Proba e a noastră, nu din studii.",
    refuse:
      "Nu folosi omul ca decor. Legea 148/2000, art. 6, interzice reclama care atinge demnitatea omului și pe cea care discriminează după sex (am citit o copie neoficială, din 2008).",
    limits:
      "S-au măsurat păreri după reclamă, nu cumpărături. Din rezumate nu reiese cum e la produsele legate de corp, ca parfumul sau lenjeria. O altă sinteză (Hornik și colab., 2017) pune reclamele sexuale și cele amuzante în fruntea celor convingătoare; i-am citit doar rezumatul, care nu spune nimic despre ținerea de minte a mărcii.",
    tags: ["momeala", "nuditate", "sexy", "erotic", "wirtz", "lull", "bushman"],
    related: ["salienta", "restorff", "gluma-si-produsul", "produs-in-mana", "corpul-ca-tema"],
    protocols: [
      {
        cite: "Wirtz, Sparks & Zimbres, Int. J. Advertising, 2018",
        n: "78 de studii, în unele calcule cu peste 5.000 de oameni",
        result:
          "Reclama se ține minte mai bine (d = 0,38), marca nu (0,09, p = 0,30). Părerea despre marcă scade puțin (−0,22). Dorința de cumpărare nu se schimbă (0,01).",
        status: "ține",
      },
      {
        cite: "Lull & Bushman, Psychological Bulletin, 2015",
        n: "53 de experimente, 8.489 de oameni, despre sex și violență la un loc",
        result:
          "Mărcile din reclamele sexuale au fost judecate mai rău, fără câștig la memorie sau la dorința de cumpărare.",
        status: "ține",
      },
      {
        cite: "Hornik, Ofir & Rachamim, J. Advertising Research, 2017",
        n: "nu e un experiment cu N citit aici. Sinteză; rezumatul nu spune câte studii a adunat",
        result:
          "Reclamele sexuale și cele amuzante ies în fruntea celor convingătoare, înaintea celor cu frică sau cu argumente. Pare să se bată cap în cap cu celelalte două sinteze.",
        status: "contestat",
      },
    ],
  },
  {
    id: "gluma-si-produsul",
    domain: "strategie",
    node: "str",
    title: "Gluma te face să placi reclama, nu neapărat marca",
    kicker: "Eisend, J. Academy of Marketing Science, 2009 · Walter et al., 2018",
    summary:
      "Gluma atrage atenția și face reclama plăcută, dar pe marcă o ajută cam pe jumătate. Pentru dorința de cumpărare, ajutorul e mic. Cel care glumește pare și ceva mai puțin de crezut. O glumă tare ajută memoria când e despre ce promite produsul; altfel o poate încurca.",
    mechanism:
      "Râsul dă o stare bună, iar ea se lipește de reclamă și, mai slab, de marcă. Dar gluma cere și ea atenție. Dacă e departe de produs, atenția rămâne la glumă. E o explicație probabilă.",
    substrate:
      "Nu e un scaner. Sunt păreri și lucruri ținute minte după reclamă, adunate din multe studii. Nu sunt cumpărături.",
    evidence:
      "Eisend, Journal of the Academy of Marketing Science, 2009, 37:191–203 (am citit rezumatul). 369 de rezultate adunate: gluma crește atenția, plăcerea pentru reclamă, părerea despre marcă și dorința de cumpărare, și scade credibilitatea. Efectul asupra reclamei e de două ori cât cel asupra mărcii. Autorul scrie că rezultatele universitarilor sunt puțin părtinitoare. Walter și colab., Human Communication Research, 2018, 44:343–373 (am citit rezumatul): 89 de studii, nu doar despre reclame; convingere r = 0,13, cunoștințe r = 0,23, păreri r = 0,12, intenție r = 0,09. Krishnan și Chakravarti, Journal of Consumer Psychology, 2003, și Cline și Kellaris, Journal of Advertising, 2007 (am citit rezumatele): gluma tare ajută memoria când ține de mesaj. Warren, Carter și McGraw, International Journal of Advertising, 2019, citit pe secțiuni: 38 de reclame de la Super Bowl 2018, 868 de oameni. Părerea despre marcă a mers mult mai strâns cu reacțiile neplăcute, ca jena sau supărarea (r = −0,62, p < 0,001), decât cu cât de amuzantă era reclama (r = 0,28, p = 0,09). Despre ordine, întâi produsul, apoi gluma, vorbește studiul lui Teixeira și colab., 2014, din legea „Emoția te ajută când vine din produs”.",
    signature: "„Ce am râs! Stai, ce vindeau?”",
    recognize:
      "Povestește gluma cuiva fără să pomenești produsul. Dacă merge la fel, gluma e de una singură.",
    design:
      "Fă gluma despre problema pe care o rezolvă produsul. Arată produsul înaintea glumei sau în timpul ei, nu după. Apoi spune o dată, serios, ce face. La probă nu întreba doar „E amuzantă?”, ci și „Te-a deranjat ceva?”: într-un studiu, ce i-a deranjat pe oameni a cântărit mai mult decât râsul.",
    refuse:
      "Nu ascunde în glumă o taxă, un termen sau o condiție: Legea 363/2007, art. 7, o numește omisiune înșelătoare. Nu face haz de un grup, de un corp sau de un accent.",
    limits:
      "Efectele sunt mici și sunt mai ales păreri. Nu e lămurit cât de multă glumă e prea multă: la Eisend, marca place cu atât mai mult cu cât reclama e mai amuzantă; la Walter și colab., de la un punct mai multă glumă strică. La sinteze am citit rezumatele. Între reacțiile neplăcute și marcă e o legătură, nu o cauză dovedită. N-am găsit un test făcut în România.",
    tags: ["reclama", "umor", "eisend", "walter", "warren", "mcgraw"],
    related: [
      "viteza-bucuriei",
      "emotie-din-produs",
      "simpatie",
      "momeala-sexuala",
      "gluma-fara-voce",
    ],
    protocols: [
      {
        cite: "Eisend, J. Academy of Marketing Science, 2009",
        n: "369 de rezultate adunate",
        result:
          "Gluma crește atenția, plăcerea pentru reclamă, părerea despre marcă și dorința de cumpărare, și scade credibilitatea. Asupra reclamei lucrează de două ori mai tare decât asupra mărcii.",
        status: "mic",
      },
      {
        cite: "Walter, Cody, Xu & Murphy, Human Communication Research, 2018",
        n: "89 de studii, nu doar despre reclame",
        result:
          "Convingere r = 0,13, păreri r = 0,12, intenție r = 0,09. De la un punct, mai multă glumă strică.",
        status: "mic",
      },
      {
        cite: "Warren, Carter & McGraw, Int. J. Advertising, 2019",
        n: "38 de reclame, 868 de oameni",
        result:
          "Părerea despre marcă merge mult mai strâns cu reacțiile neplăcute (r = −0,62) decât cu cât de amuzantă e reclama (r = 0,28, p = 0,09).",
        status: "mic",
      },
    ],
  },
];
