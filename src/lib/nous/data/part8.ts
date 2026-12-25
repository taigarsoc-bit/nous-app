import type { Entry } from "@/lib/nous/types";

export const part8: Entry[] = [
  {
    id: "amplificare-vizuala",
    domain: "protocol",
    node: "amy",
    title: "Fața de frică primește un plus vizual, dar rolul amigdalei e disputat",
    kicker: "Vuilleumier, Nature Neuroscience, 2004",
    summary:
      "Când vezi o față de frică, partea din creier care prelucrează ce vezi (cortexul vizual) lucrează mai tare. Într-un studiu, plusul a lipsit la pacienții cu amigdala lezată, deși cortexul vizual era întreg. Fața se vedea, dar nu mai tare. Alt studiu, cu scene emoționale, a găsit plusul și la oameni fără o amigdală.",
    mechanism:
      "Studiul din 2004 a pus fețe de frică sau neutre în poziție importantă sau neimportantă pentru sarcină. Toți oamenii, inclusiv cei cu leziuni, au avut mai multă activare în zona pentru fețe când fața era importantă pentru sarcină. Frica a mai adăugat un plus, dar nu la cei cu amigdala lezată. Leziunea de hipocamp, altă zonă din creier, nu a șters plusul. De aici ideea că amigdala întărește ce se vede când apare frica. Un studiu din 2013 a găsit însă plusul și fără amigdala de pe o parte, deci explicația nu e închisă.",
    substrate:
      "Amigdală către cortex vizual, la distanță. Pacienții au scleroză de lob temporal medial. Cortexul vizual, structural, era întreg.",
    evidence:
      "Vuilleumier, Richardson, Armony, Driver și Dolan, Nature Neuroscience, 2004, 7:1271–1278. 26 de pacienți și 13 oameni sănătoși. Cu cât leziunea de amigdală era mai mare, cu atât plusul pentru frică era mai mic. Alt grup a căutat plusul în 2013, la 18 pacienți cu amigdala scoasă pe o parte: la scene emoționale, a apărut și la ei, fără diferență sigură față de oamenii sănătoși. La 3 maimuțe cu amigdala lezată, în schimb, plusul pentru fețele cu emoție a fost puternic stricat. La ultimele două studii am citit rezumatele. Nu am găsit rezultatul din 2004 repetat cu fețe de frică la oameni.",
    signature: "Ții minte fața și nu ții minte cifra scrisă lângă ea.",
    recognize: "Dacă poți redesena cadrul și nu poți restabili propoziția, cadrul a primit banda.",
    design: "Cifra înaintea cadrului, la fel de mare. Nu în competiție cu o față de frică.",
    refuse: "Nu acoperi un dosar subțire cu o față care se prelucrează mai tare decât faptele.",
    limits:
      "Nu e lămurit dacă plusul vizual are nevoie de amigdală. Sunt pacienți și imagini de laborator, nu un șir de clipuri. Studiul din 2004 nu măsoară o cale de 12 milisecunde și nu arată că frica stinge judecata.",
    tags: ["vuilleumier", "fusiform", "frica", "leziune", "vedere"],
    related: ["deturnare-amigdala", "protocol-sm", "salienta", "fata-pe-langa"],
    protocols: [
      {
        cite: "Vuilleumier et al., Nat. Neurosci., 2004, 7:1271",
        n: "26 pacienți cu scleroză temporală medială + 13 controale",
        status: "ține",
        result:
          "Plusul vizual pentru frică lipsește când amigdala e lezată și rămâne când e lezat doar hipocampul. Relevanța sarcinii urcă fusiformul la toți.",
      },
    ],
  },
  {
    id: "kuleshov",
    domain: "protocol",
    node: "ins",
    title: "Tăietura mută frica, nu bucuria",
    kicker: "Barratt 2016 · Calbi 2017 · EEG 2019",
    summary:
      "Aceeași față neutră, alt context. Frica mută judecata. Bucuria, în replicarea din 2017, nu se deosebește de contextul neutru. Legenda că orice tăietură rescrie orice emoție este mai mare decât datele.",
    mechanism:
      "Pelicula originală a lui Kuleshov s-a pierdut. Astăzi se arată o față neutră după o scenă și omul spune cât de plăcută i se pare starea ei, cât de agitată și ce emoție e. Barratt, 2016, cu 36 de oameni și 24 de secvențe pe 6 contexte, a găsit că emoția aleasă tinde să urmeze contextul. Urmărirea privirii nu a arătat diferențele așteptate între emoții pe zonele feței. Calbi, 2017, a găsit efectul la frică, nu și la bucurie. Undele creierului, măsurate în 2019, arată o așteptare pusă de context, după autori, nu o schimbare a felului în care se vede fața.",
    substrate:
      "Nu există un centru al tăieturii. Este atribuire: scena pregătește o categorie, fața ambiguă o primește. Nu s-a arătat că pixelii feței se schimbă în cortexul vizual.",
    evidence:
      "Calbi și colegii, Frontiers in Psychology, 2017: 28 de adulți. Contextul de frică a urcat scorul mediu cu 1,29 puncte față de neutru (β = 1,29, SE = 0,2, t = 5,9, p < 0,0001). Contextul vesel: β = 0,33, t = 1,4, p = 0,17. Scientific Reports, 2019: după scene de frică, fața a părut mai neplăcută, −0,93 față de neutru (p = 0,0001), și mai agitată, +0,79 (p = 0,005). Vesel față de neutru, la cât de plăcută: p = 0,35.",
    signature:
      "Scoți cadrul de dinainte și emoția feței cade. Dacă scena era veselă, căderea e mică.",
    recognize:
      "Acoperă contextul. Dacă verdictul nu stă pe față singură, era al tăieturii. Nu te aștepta la același efect pentru bucurie.",
    design: "Scena întreagă, nu cuplul care forțează cauza. Sunet neutru când vrei judecată.",
    refuse: "Nu lipi o față reală de un context care îi inventează vina.",
    limits:
      "Efectul e pe fețe neutre, de laborator. Nu rescrie o expresie clară. Nu a fost măsurat ca mărime pe un feed.",
    tags: ["kuleshov", "barratt", "calbi", "taietura", "frica", "eeg"],
    related: ["amplificare-vizuala", "heuristica-afect", "transport-narativ"],
    protocols: [
      {
        cite: "Barratt et al., Perception, 2016, 45:847",
        n: "36 de oameni, 24 de secvențe, 6 contexte, eye-tracking",
        status: "mic",
        result:
          "Categoria urmează contextul. Privirea pe față nu a arătat diferența așteptată între emoții.",
      },
      {
        cite: "Calbi et al., Front. Psychol., 2017",
        n: "28 de adulți, 18 secvențe",
        status: "ține",
        result:
          "Frica: +1,29 puncte față de neutru. Bucuria nu se deosebește de neutru (p = 0,17).",
      },
      {
        cite: "Calbi et al., Sci. Rep., 2019",
        n: "24 recrutați, 11 femei și 13 bărbați; 19 în analiza EEG, 8 femei și 11 bărbați",
        status: "contestat",
        result:
          "Valență în frică: −0,93. Autorii spun că e așteptarea pusă de context, nu emoția citită de pe față.",
      },
    ],
  },
  {
    id: "gol-curiozitate",
    domain: "protocol",
    node: "acc",
    title: "Curiozitatea se plătește, nu s-a măsurat ca durere",
    kicker: "Kang, Psychological Science, 2009",
    summary:
      "Oamenii dau jetoane și timp ca să afle un răspuns care nu le folosește la nimic, mai ales când sunt curioși. Că „golul” doare e o teorie, nu o măsurătoare. În reclame, ghicitoarea pierde la privirea scurtă și câștigă la cea lungă.",
    mechanism:
      "Loewenstein, 1994, a spus că ne trage golul dintre ce știm și ce vrem să știm. Kang și colegii au pus întrebări de cultură generală la scaner: cu cât omul era mai curios, cu atât era mai activ caudatul, o zonă legată de așteptarea unei răsplăți. Apoi oamenii au plătit, în jetoane sau în așteptare, ca să vadă răspunsul. La 11–16 zile au ținut minte mai bine răspunsurile care îi făcuseră curioși. La macac, Bromberg-Martin și Hikosaka au văzut că aceiași neuroni care anunță apa anunță și informația despre apă.",
    substrate:
      "Aici chiar e o scanare, pe 19 studenți: caudatul, la citirea întrebării. La macac s-au înregistrat neuroni. Reclamele au fost judecate prin note, fără scaner.",
    evidence:
      "Kang, Hsu, Krajbich, Loewenstein, McClure, Wang și Camerer, Psychological Science, 2009: 19 studenți scanați, 40 de întrebări. Curiozitatea a mers împreună cu caudatul stâng. Experimentul 2: 16 studenți, 11 bărbați și 5 femei; 12 s-au întors și au intrat în analiza de memorie, la 11–16 zile. Bromberg-Martin și Hikosaka, Neuron, 2009, e pe macac. Pe reclame: Elsen, Pieters și Wedel, Journal of Marketing Research, 2016, trei experimente (am citit rezumatul). Reclamele care ascund ce vând au fost judecate prost la o privire scurtă și bine la una lungă. Cele care spun din prima ce vând, bine de la o zecime de secundă până la 30 de secunde.",
    signature: "Stai până afli și, după, nu poți spune la ce îți folosește.",
    recognize: "Dacă nu poți spune ce ai învăța și tot nu ieși, te ține golul, nu răspunsul.",
    design:
      "Într-o reclamă pe lângă care omul trece repede, spune din prima ce vinzi. Dacă ai un fapt folositor, pune-l chiar în titlu. Suspansul păstrează-l pentru poveștile pe care omul le-a cerut.",
    refuse:
      "Nu promite un răspuns pe care nu îl dai. Google respinge reclamele care ascund informația ca să obțină clicul, iar Facebook arată mai rar linkurile de acest fel.",
    limits:
      "În reclame, ghicitoarea nu strică mereu: pierde la privirea scurtă și câștigă la cea lungă. Niciun studiu de aici nu e pe un titlu de rețea. La titluri de articole, misterul a ajutat doar până la un punct: vezi „Titlul cu mister ajută doar până la un punct”. „Doare” nu a fost măsurat cu o scală de durere.",
    tags: ["kang", "curiozitate", "caudat", "loewenstein", "informatie", "macac"],
    related: [
      "zeigarnik",
      "rpe",
      "aproape-ratat",
      "titluri-vagi",
      "pana-ghiceste",
      "suspans-vazut",
    ],
    protocols: [
      {
        cite: "Kang et al., Psychol. Sci., 2009",
        n: "19 studenți scanați; experimentul 2: 16 studenți, 12 în analiza de memorie",
        status: "mic",
        result:
          "Curiozitatea la citirea întrebării a covariat cu caudatul stâng. În experimentul 2, 12 s-au întors la 11–16 zile. Oamenii au plătit jetoane sau timp ca să afle. Eșantionul e mic. „Doare” nu a fost măsurat.",
      },
      {
        cite: "Bromberg-Martin & Hikosaka, Neuron, 2009, 63:119",
        n: "nu e un experiment cu N citit aici. macaci, informație despre mărimea apei",
        status: "ține",
        result:
          "Aceiași neuroni dopaminergici semnalează apa așteptată și informația așteptată. Nu e un studiu pe oameni.",
      },
    ],
  },
  {
    id: "aproape-ratat",
    domain: "protocol",
    node: "str",
    title: "Aproape-câștigul poate da poftă de joc, dar nu în toate studiile",
    kicker: "Clark, Neuron, 2009",
    summary:
      "Când ai fost la un pas de câștig, uneori vrei să mai joci mai mult decât după un ratat clar. Unele studii găsesc pofta asta, altele nu. Nici dacă se simte mai rău sau mai bine decât un ratat clar nu e hotărât: rezultatele merg în ambele sensuri.",
    mechanism:
      "Clark, Lawrence, Astley-Jones și Gray au comparat aproape-câștigul cu ratatul clar. La ei, plăcerea și pofta de joc s-au despărțit: aproape-câștigul era mai puțin plăcut, dar creștea dorința de a juca, și doar când omul aranja el jocul. În scanner, striatul, o zonă din creier, răspundea ca la un câștig, fără câștig. Condiția cu jocul aranjat de om am găsit-o repetată doar de același laborator, pe 33 de studenți. Un clip tăiat înainte de răspuns nu este acest experiment. Împrumută doar structura: un eșec aproape de țintă.",
    substrate:
      "Striat ventral și insulă anterioară, regiuni care răspund și la câștigul în bani. Cingulatul rostral a variat cu controlul personal. Nu rezultă că eroarea de predicție e pozitivă. Rezultă că un eșec apropiat recrutează circuite de câștig și, separat, e trăit urât.",
    evidence:
      "Neuron, 2009, 61:481–490: 40 de voluntari la joc; în scanner, 17 recrutați, 15 analizați. Aproape-câștigul a fost mai puțin plăcut, dar a dat mai multă poftă de joc, doar când omul aranja el jocul. Unul dintre autori a încercat din nou, în 2024, cu 659 de oameni: dorința de a continua a crescut iar, dar aproape-câștigul a fost simțit ca mai plăcut decât ratatul clar. Alt grup, din Suedia, nu a găsit în 2023, la 270 de tineri, nicio diferență sigură, nici la plăcere, nici la poftă. În 2020, la 178 de studenți, cei care văzuseră aproape-câștiguri nu au jucat mai mult decât ceilalți după ce câștigurile s-au oprit. În schimb, 60 de jucători de Candy Crush, în 2017, au fost cel mai frustrați și au vrut cel mai tare să continue exact când pierduseră la un pas. Extensia la „aproape ai înțeles clipul” este o comparație, nu un lucru măsurat.",
    signature:
      "Nu ai aflat nimic și tot simți că următoarea tragere e cea bună, pentru că tu ai apăsat.",
    recognize:
      "Scrie ce ai câștigat de fapt. Dacă rândul rămâne gol, nu ai progres, ai doar un „aproape”. Întreabă și cine a aranjat jocul, tu sau altcineva.",
    design:
      "Dă răspunsul în același clip în care l-ai promis. Dacă vrei să-l ții pe om, arată-i un pas făcut cu adevărat: pe un „aproape” nu te poți baza. Fără un buton de control care nu controlează nimic.",
    refuse: "Nu tăia la 90 la sută și nu da un gest de control fals ca să crești pofta.",
    limits:
      "Studiile sunt pe sloturi, adică păcănele, și pe un joc de telefon, nu pe clipuri. Cât spune omul că vrea să joace nu e același lucru cu cât joacă.",
    tags: ["clark", "near", "slot", "striat", "control", "insula"],
    related: ["gol-curiozitate", "rpe", "wanting-liking"],
    protocols: [
      {
        cite: "Clark et al., Neuron, 2009, 61:481",
        n: "40 de voluntari; în scanner, 15 analizați din 17",
        status: "ține",
        result:
          "Near-miss: mai puțin plăcut decât ratatul clar, dar mai multă poftă de joc doar când subiectul a aranjat el jocul. Striatul și insula răspund ca la câștig.",
      },
    ],
  },
  {
    id: "o-singura-fata",
    domain: "protocol",
    node: "ins",
    title: "O fată identificată ia uneori banii statisticii",
    kicker: "Small, Loewenstein & Slovic, OBHDP, 2007",
    summary:
      "Într-un studiu din 2007, un copil cu nume a primit mai mulți bani decât o statistică. La o repetare mai mare, cu donații închipuite, diferența nu a mai apărut. Cu bani adevărați, prin poștă, a apărut într-un test și nu a apărut în altul.",
    mechanism:
      "Probabil un om anume ne mișcă mai ușor decât un număr. În studiul din 2007, unora li s-a explicat că dăm mai mult când vedem un om anume. Au dat mai puțin copilului și nu mai mult statisticii. Copilul pus lângă statistică a primit și el mai puțin.",
    substrate:
      "Nu e o scanare a creierului. S-au măsurat bani: dați pe loc, spuși într-un chestionar sau trimiși după o scrisoare.",
    evidence:
      "Small, Loewenstein și Slovic, Organizational Behavior and Human Decision Processes, 2007, 121 de oameni abordați, bani adevărați. În analiza raportată cu F(1,115), victima cu nume a primit în medie 2,12 dolari, statistica 1,21, F = 6,75, p < 0,05, eta pătrat parțial 0,06. Unde li s-a explicat efectul, oamenii au dat mai puțin, 1,31 față de 2,00; victimei cu nume, 1,36 față de 2,83. Maier, Wong și Feldman, Collabra: Psychology, 2024, repetare anunțată dinainte, 1.004 oameni, donații închipuite: 2,71 dolari pentru victima cu nume, 2,73 pentru statistică, F = 0,01, p = 0,92. Tot ei au refăcut sinteza lui Lee și Feeley din 2016, 41 de rezultate, r = 0,05: după corecția pentru studiile nepublicate rămâne r = 0,002. Cu bani adevărați, prin poștă, sunt două teste mari. Sudhir, Roy și Cherian, Marketing Science, 2016, 184.396 de oameni din India: au donat 0,24% când scrisoarea arăta un om și 0,09% când arăta un grup. Lesner și Rasmussen, Applied Economics, 2014, 25.797 de foști donatori (am citit rezumatul): scrisoarea despre un singur om nu a adus sigur mai mulți bani decât cea cu statistica.",
    signature: "După un singur caz, vorbești ca și cum i-ai fi văzut pe toți.",
    recognize: "Înainte să dai bani sau să te înfurii, întreabă din câți e cazul.",
    design:
      "Pune fața și cifra una lângă alta, la fel de ușor de citit. Arată un om adevărat, cu acordul lui.",
    refuse:
      "Nu folosi suferința unui om ca să sugerezi că așa e peste tot, când cifra spune altceva.",
    limits:
      "Studiile bune se contrazic: cu donații închipuite efectul nu a apărut, iar cu bani adevărați o dată da și o dată nu. Sunt donații, nu vânzări. La produse, fața omului a adus aprecieri, iar produsul singur sau ținut în mână, mai multe comentarii de cumpărare (Hartmann și colegii, Journal of Marketing Research, 2021).",
    tags: ["small", "victima", "identificabila", "donatie", "statistica", "fata", "2dolari"],
    related: ["disponibilitate", "heuristica-afect", "amplificare-vizuala", "produs-in-mana"],
    protocols: [
      {
        cite: "Small, Loewenstein & Slovic, OBHDP, 2007, 102:143",
        n: "121 de oameni abordați; analiza raportată cu F(1,115)",
        status: "contestat",
        result:
          "Victima cu nume a primit mai mult: 2,12 dolari față de 1,21. Eta pătrat parțial 0,06. Când li s-a explicat efectul, oamenii au dat mai puțin victimei cu nume și nu mai mult statisticii.",
      },
      {
        cite: "Maier, Wong & Feldman, Collabra: Psychology, 2024",
        n: "1.004 oameni din SUA, online",
        status: "contestat",
        result:
          "Repetare anunțată dinainte, cu donații închipuite, nu cu bani reali. Victima cu nume: 2,71 dolari. Statistica: 2,73. F = 0,01, p = 0,92, eta pătrat parțial 0,00, interval 0,00–0,003. Fața pusă lângă statistică a primit ceva mai puțin, 2,35, dar nesigur. Nici explicarea efectului nu a schimbat ceva.",
      },
      {
        cite: "Sudhir, Roy & Cherian, Marketing Science, 2016",
        n: "184.396 de oameni din India, scrisori prin poștă",
        result:
          "Test pe teren, cu bani adevărați. Au donat 0,24% când scrisoarea arăta un om și 0,09% când arăta un grup. La foștii donatori diferența a fost mult mai mică: 1,33% față de 1,14%. Alt test prin poștă, pe 25.797 de foști donatori, nu a găsit o diferență sigură (Lesner și Rasmussen, Applied Economics, 2014; am citit rezumatul).",
        status: "contestat",
      },
    ],
  },
  {
    id: "efect-adormit",
    domain: "protocol",
    node: "hip",
    title: "Avertismentul moare dacă vine după, separat",
    kicker: "Kumkale & Albarracín, Psychological Bulletin, 2004",
    summary:
      "Mesajul cu o sursă slabă poate convinge mai tare mai târziu, nu mai devreme. Meta-analiza nu spune că orice avertisment se uită. Spune în ce condiții se întâmplă.",
    mechanism:
      "Efectul adormit: imediat, indiciul de reducere (sursa nu e credibilă) ține persuasiunea jos. Mai târziu, dacă indiciul și argumentul s-au desprins, persuasiunea urcă. Kumkale și Albarracín au strâns 24 de rapoarte, 72 de seturi de date. Creșterea a fost mai clară când și mesajul, și indiciul avuseseră un impact inițial tare, când omul avea abilitatea și motivația să se gândească, și când indiciul venea după mesaj, nu înainte. Un „reclamă” scris mic, după cadru, este mai aproape de condiția în care efectul apare. Un avertisment împletit în fiecare propoziție, nu.",
    substrate:
      "Memoria sursei cade altfel decât familiaritatea mesajului. Nu e un circuit unic. Este o desprindere între două urme.",
    evidence:
      "Psychological Bulletin, 2004, 130(1):143–172. 24 de rapoarte, 72 de seturi, 2.480 de oameni în condițiile cu indiciu de reducere. Persuasiunea a urcat în medie cu d+ = 0,08, interval 0,03–0,13. Când indiciul a venit după mesaj și oamenii au procesat, media acelor condiții a fost 0,25. Efectul nu e universal.",
    signature: "Peste zile repeți scena și nu mai știi de ce nu trebuia crezută.",
    recognize: "Dacă ții lovitura și ai pierdut reducerea, reducerea a fost pusă separat, după.",
    design:
      "Spune limita în aceeași propoziție cu afirmația, nu la sfârșitul filmului: „un studiu mic arată că…”, nu „apropo, studiul era mic”.",
    refuse: "Nu pune avertismentul unde se uită și lovitura unde se ține minte.",
    limits:
      "Meta-analiza e pe persuasiune de laborator, nu pe un montaj viral. Dacă indiciul nu a avut impact la început, nu are ce să se desprindă.",
    tags: ["sleeper", "kumkale", "albarracin", "sursa", "meta", "avertisment"],
    related: ["adevar-iluzoriu", "influenta-continua", "o-singura-fata"],
    protocols: [
      {
        cite: "Kumkale & Albarracín, Psychol. Bull., 2004, 130:143",
        n: "24 de rapoarte, 72 de seturi, 2.480 de oameni în condițiile cu indiciu de reducere",
        status: "ține",
        result:
          "Pe toate seturile cu indiciu de reducere, persuasiunea a urcat cu d+ = 0,08, interval 0,03–0,13. Când indiciul a venit după mesaj și procesarea a fost înaltă, media a fost 0,25.",
      },
    ],
  },
  {
    id: "inca-unul",
    domain: "protocol",
    node: "pfc",
    title: "„Încă unul” nu are un n pe sesiunea de video",
    kicker: "Modelul e real. Măsura pe clip nu e publicată aici",
    summary:
      "Discounting-ul hiperbolic și costul scufundat sunt literare serioase. Că o sesiune de video le instanțiază cu o mărime anume nu este un rezultat pe care să-l pot cita fără să inventez.",
    mechanism:
      "Ainslie și Mazur descriu o hiperbolă: recompensa apropiată e supra-ponderată față de costul care stă peste câteva minute. Arkes și Blumer, 1985, au arătat că banii deja cheltuiți trag continuarea, deși nu se recuperează. Ambele predic că „încă unul” se simte mic și că minutele deja date fac ieșirea să pară pierdere. Predicția nu este o măsurătoare a unei aplicații. Unde nu am un n, nu pun un procent de oameni care nu se opresc.",
    substrate:
      "Valoarea imediată înclină evaluarea. Oprirea e un act separat. Nu atribui un vârf de striat unei sesiuni pe care nimeni nu a scanat-o în protocolul citat.",
    evidence:
      "Arkes și Blumer, 1985. Pe un chestionar, 33 au ales drumul de 100 de dolari și 28 pe cel de 50, deși al doilea era preferat. La teatru, 60 de cumpărători, 54 analizați: în prima jumătate a stagiunii, cine plătise prețul întreg a folosit 4,11 bilete, față de 3,32 și 3,29 la reducere. În a doua jumătate, diferența nu a mai ținut. Nu e un feed.",
    signature: "Spui că acesta e ultimul și nu există un moment în care chiar ai ales ora.",
    recognize:
      "Dacă motivul să rămâi e că ai stat deja, costul scufundat e ipoteza. Nu e, încă, un diagnostic.",
    design:
      "Continuarea cere un gest. Ieșirea nu. Asta schimbă implicitul. Nu pretinde că ai măsurat câți se opresc.",
    refuse: "Nu face din continuat drumul fără gest.",
    limits:
      "Nu cita un procent de sesiune. Nu există în dosarul ăsta. Mecanismul e o ipoteză legată de două literaturi, nu un efect de clip.",
    tags: ["inca", "scufundat", "sunk", "arkes", "blumer", "ainslie", "hiperbola", "sesiune"],
    related: ["aproape-ratat", "scroll-infinit", "protocol-libet"],
    protocols: [
      {
        cite: "Arkes & Blumer, OBHDP, 1985",
        n: "chestionar: 33 și 28 de răspunsuri; teatru: 60 de cumpărători, 54 analizați",
        status: "ține",
        result:
          "33 au ales drumul de 100 de dolari, 28 pe cel de 50, deși Wisconsin era preferat. La teatru, prima jumătate: 4,11 bilete la preț întreg, 3,32 la reducere de 2 dolari, 3,29 la reducere de 7. A doua jumătate nu a mai despărțit grupurile. Chestionarul nu a folosit bani reali.",
      },
      {
        cite: "Aplicarea la „încă un clip”",
        n: "nu e un experiment cu N citit aici. fără protocol publicat în dosarul ăsta",
        status: "contestat",
        result:
          "Structura seamănă. Mărimea pe o sesiune de video nu este citată, ca să nu fie inventată.",
      },
    ],
  },
];
