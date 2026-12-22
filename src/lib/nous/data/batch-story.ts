import type { Entry } from "@/lib/nous/types";

// Povești, exemple și explicații: ce se înțelege și ce rămâne.
export const batchStory: Entry[] = [
  {
    id: "anecdota-si-procentul",
    domain: "strategie",
    node: "hip",
    title: "Povestea rămâne în minte mai bine decât cifra, dar nu convinge mereu mai tare",
    kicker: "Mar et al., Psychonomic Bulletin & Review, 2021 · Graeber et al., 2024",
    summary:
      "Textele spuse ca poveste se înțeleg și se țin minte mai bine decât cele care doar explică. La recenzii de produse, un caz povestit mișca încă părerea oamenilor a doua zi, iar procentul se cam ștersese. Pe loc însă, cifra convinge cel puțin la fel de bine; povestea câștigă mai ales la sănătate, la pericole și când e vorba de tine.",
    mechanism:
      "O poveste are un om, un loc și un șir de întâmplări, deci ai de ce să te agăți când vrei să ți-o amintești. Procentele seamănă între ele și probabil se încurcă unele pe altele: cu cât oamenii vedeau mai multe produse deodată, cu atât uitau mai mult cifrele, iar poveștile aproape deloc. E explicația autorilor, sprijinită de câteva probe ale lor.",
    substrate:
      "Nu a fost scanat nimeni. S-au dat teste de înțelegere și de memorie, iar la recenzii oamenii au ghicit, cu un premiu în bani la mijloc, cât de bun e un produs inventat. Nu s-au numărat cumpărături.",
    evidence:
      "Mar, Li, Nguyen și Ta, Psychonomic Bulletin & Review, 2021, 28:732–749, citit: 37 de articole, 150 de rezultate, 33.078 de oameni. Povestea față de textul care explică: g = 0,55 (între 0,31 și 0,79); la ținut minte 0,72, la înțeles 0,48. Sunt semne că studiile fără efect s-au publicat mai rar. Graeber, Roth și Zimmermann, Quarterly Journal of Economics, 2024, 139:2181–2225, rezumatul și manuscrisul din 2022: 985 de oameni, trei produse inventate. Despre unul aflau câte recenzii bune are, despre altul citeau o singură recenzie, povestită. Pe loc, cifra le-a mutat părerea cu 20,6 puncte din 100, povestea cu 18,3. A doua zi rămăseseră 5,6 și 12,3. Își aminteau corect 27% dintre cifre și 61% dintre povești. Când, lângă cifră, oamenii și-au închipuit o recenzie obișnuită, a doua zi rămâneau 7,3 puncte în loc de 5,4. Zebregs și colab., Health Communication, 2015, 30:282–289, citit: 15 studii care pun față în față cifra și cazul. Cifra a mișcat ceva mai mult ce cred oamenii (d = 0,16), povestea ceva mai mult ce spun că vor face (d = 0,10, la limită). Freling și colab., Organizational Behavior and Human Decision Processes, 2020, 160:51–67 (am citit rezumatul): 61 de articole. Cazul convinge mai bine la pericole grave, la sănătate și când e vorba de tine; în rest, cifra.",
    signature: "„Procentul l-am uitat, dar faza cu fermoarul o știu și acum.”",
    recognize:
      "Întreabă pe cineva a doua zi ce i-a rămas din clip sau de pe pagină. Dacă povestește un om și o întâmplare și nu mai știe nicio cifră, ai văzut legea la lucru.",
    design:
      "Pune cazul lângă cifră, nu în locul ei. Pe pagina produsului: „4,7 din 212 recenzii”, iar imediat dedesubt o recenzie întreagă, cu ce a făcut omul cu produsul. Într-un clip, spune cifra, apoi arată un singur caz care seamănă cu ea. Într-un film lung, dă fiecărei idei mari un om și o întâmplare. Cine cumpără pe loc se poate mulțumi cu cifra; cine se mai gândește câteva zile are nevoie și de caz. Ultima împărțire e a noastră, la fel și proba: arată pagina la zece oameni și întreabă-i a doua zi ce țin minte.",
    refuse:
      "Nu alege cazul cel mai fericit când cifra spune altceva și nu inventa clientul. Un caz rar, bine povestit, rămâne în minte ca și cum ar fi regula. La un produs cu risc, cifra nu are voie să lipsească.",
    limits:
      "Că rămâne în minte nu înseamnă că vinde: n-am găsit un test cu cumpărături. Produsele din experiment erau inventate, oamenii veneau de pe o platformă de sondaje, iar a doua zi e departe de o lună. În sinteză, studiile diferă foarte mult între ele, iar în cele opt în care povestea și explicația aveau același conținut avantajul n-a mai fost sigur. De 22 de ori mai bine, cum se tot spune, n-a măsurat nimeni.",
    tags: ["storytelling", "anecdota", "statistica", "graeber", "zebregs", "freling"],
    related: ["transport-narativ", "o-singura-fata", "primele-recenzii", "procente-nascocite"],
    protocols: [
      {
        cite: "Mar, Li, Nguyen & Ta, Psychonomic Bulletin & Review, 2021",
        n: "33.078 de oameni; 150 de rezultate din 37 de articole",
        result:
          "Textele spuse ca poveste s-au înțeles mai bine (0,48) și s-au ținut minte mai bine (0,72) decât cele care explică. Sunt semne că unele studii fără efect n-au fost publicate.",
        status: "ține",
      },
      {
        cite: "Graeber, Roth & Zimmermann, Quarterly J. Economics, 2024",
        n: "985 de oameni, trei produse inventate",
        result:
          "După o zi, efectul cifrei asupra părerii scăzuse cu 73%, al poveștii cu 32%. Pe loc, cifra mișcase puțin mai mult.",
        status: "mic",
      },
      {
        cite: "Zebregs, van den Putte, Neijens & de Graaf, Health Communication, 2015",
        n: "15 studii; 1.546 de oameni la păreri, 1.338 la intenții",
        result:
          "Cifra a mișcat ceva mai mult ce cred oamenii (0,16), povestea ceva mai mult ce spun că vor face (0,10, la limită).",
        status: "mic",
      },
    ],
  },
  {
    id: "procente-nascocite",
    domain: "strategie",
    node: "hip",
    title: "„De 22 de ori” și „10% din ce citești”: cifre despre memorie fără niciun studiu",
    kicker: "Letrud & Hernes, Cogent Education, 2018 · Masters, Medical Teacher, 2013",
    summary:
      "Că povestea se ține minte „de 22 de ori mai bine” și că reținem „10% din ce citim, 20% din ce auzim” n-a măsurat nimeni. Cine a căutat sursa a găsit doar oameni care se citează unii pe alții, iar procentele se schimbă de la o versiune la alta. Povestea ajută cu adevărat memoria, dar mult mai puțin de atât.",
    mechanism:
      "O cifră rotundă pare măsurată, iar numele unei universități sau al unui profesor îi ține loc de dovadă. Probabil de aceea e luată fără să fie căutată. Fiecare prezentare care o repetă devine apoi sursa următoarei.",
    substrate:
      "Nu s-a măsurat nimic, tocmai asta e descoperirea. S-au căutat sursele: articole vechi, cărți, baze de date și răspunsuri de la cei care spun că cifrele sunt ale lor.",
    evidence:
      "Letrud și Hernes, Cogent Education, 2018, 5:1518638 (am citit rezumatul): au găsit versiuni ale „piramidei învățării” vechi de peste 160 de ani și conchid că ea nu vine din cercetare. Masters, Medical Teacher, 2013, citit: 43 de articole și lucrări de educație medicală folosesc procentele, dar ele nu se potrivesc de la una la alta și nu duc la niciun studiu. Institutul american NTL spune că sunt ale lui, dar n-a putut arăta datele. Edgar Dale, căruia îi sunt puse în seamă, a desenat în 1946 un con fără niciun procent. Subramony și colab., Educational Technology, 2014 (am citit rezumatul): fiecare sursă dată drept cea adevărată s-a dovedit falsă la verificare. „De 22 de ori”: o pagină a Universității Stanford o spune fără să arate vreun studiu, iar la bibliografie trece o carte a lui Jerome Bruner din 1986. Firma Anecdote, care se ocupă de povestitul în afaceri, a căutat sursa și a scris în 2015 că n-a găsit niciun studiu; nici noi, în decembrie 2026. Ce s-a măsurat: în 150 de rezultate, povestea trece de textul care explică cu cam jumătate de abatere standard (Mar și colab., 2021, vezi legea despre poveste și cifră).",
    signature: "„Cifra asta am auzit-o peste tot. Și cine a măsurat-o?”",
    recognize:
      "Procente rotunde, din zece în zece, sau un „de atâtea ori mai bine”, fără câți oameni, fără an și fără ce s-a întrebat. Cauți cifra și găsești sute de prezentări, dar niciun experiment.",
    design:
      "Nu pune cifrele astea în clip, într-o prezentare sau pe pagina unui curs. Spune în loc ce s-a măsurat: „În zeci de studii, textele spuse ca poveste s-au ținut minte mai bine”. Dacă vrei ca oamenii să rețină ceva, pune-i să răspundă la o întrebare; asta chiar ajută. Când găsești o cifră frumoasă pentru un film, cere-i trei lucruri înainte s-o folosești: câți oameni, ce s-a măsurat, unde scrie. Dacă lipsește unul, spune ideea fără cifră. Regula celor trei întrebări e a noastră.",
    refuse:
      "Nu vinde un curs, un atelier sau un produs cu „reții 90% din ce faci”. E o promisiune pe care n-o poți dovedi, fiindcă n-a măsurat-o nimeni.",
    limits:
      "Că nu s-a găsit sursa nu dovedește că nu există, dar au căutat-o zeci de ani oameni care se ocupă cu asta. Moartă e cifra, nu ideea: povestea, exercițiul și întrebările ajută memoria, doar că mai puțin și diferit de la caz la caz. La Letrud și Hernes și la Subramony am citit rezumatele. Pentru „de 22 de ori” avem căutarea noastră și a unei firme, nu un studiu.",
    tags: ["piramida", "letrud", "masters", "retentie", "bruner", "aaker"],
    related: [
      "anecdota-si-procentul",
      "protocol-testare",
      "protocol-mituri",
      "ghicitul-prealabil",
      "pestisorul-auriu",
    ],
    protocols: [
      {
        cite: "Masters, Medical Teacher, 2013",
        n: "43 de articole și lucrări de educație medicală",
        result:
          "Procentele nu se potrivesc între ele și nu duc la niciun studiu. Institutul care spune că sunt ale lui n-a putut arăta datele.",
        status: "mort",
      },
      {
        cite: "Letrud & Hernes, Cogent Education, 2018",
        n: "0 oameni măsurați; versiuni ale piramidei din peste 160 de ani",
        result: "„10% din ce citești, 20% din ce auzi” nu vine din cercetare.",
        status: "mort",
      },
      {
        cite: "„De 22 de ori mai ușor de ținut minte”, căutarea sursei, 2026",
        n: "0 studii găsite, de noi și de o firmă care se ocupă de povestitul în afaceri",
        result:
          "O pagină de universitate o repetă fără studiu și trece la bibliografie o carte din 1986.",
        status: "mort",
      },
    ],
  },
  {
    id: "pestisorul-auriu",
    domain: "strategie",
    node: "acc",
    title: "Atenția n-are un număr fix: nici 8 secunde, nici 6 minute",
    kicker: "Guo, Kim & Rubin, Learning at Scale, 2014 · Parker, Bunch & Pike, 2024",
    summary:
      "Că oamenii sunt atenți 8 secunde, mai puțin decât un peștișor, n-a măsurat nimeni. Nici regula „filmul să aibă cel mult 6 minute” nu e sigură: la cursurile de pe internet, oamenii se opreau cam pe la 6 minute dintr-odată, dar se întorceau des și continuau. Cât stă cineva depinde mult de ce primește și de ce are de câștigat.",
    mechanism:
      "Atenția se schimbă după treabă: același om trece în fugă pe lângă o reclamă și stă două ore la un film. Probabil socotește mereu dacă merită să rămână, iar când se oprește la jumătate nu înseamnă că a renunțat. Așa văd lucrurile cercetătorii întrebați; nu e o măsurătoare.",
    substrate:
      "Pentru cifra de 8 secunde nu există o măsurătoare. La filme s-a numărat, din calculatoarele cursurilor, cât a rulat fiecare. Asta nu spune cât de atent era omul.",
    evidence:
      "Cifra de 8 secunde a pornit dintr-un raport Microsoft Canada din 2015. Firma întrebase 2.000 de canadieni și urmărise activitatea creierului la 112 oameni, dar cifra era luată de pe un site, Statistic Brain. Un ziarist BBC (10 martie 2017, citit într-o copie universitară) a întrebat sursele trecute acolo: niciuna nu avea studiul. Nici peștișorul nu e uituc; pe el se studiază memoria. În 2021, jumătate dintre 2.093 de britanici credeau cifra (King's College London). La un test de concentrare, adulții au ieșit cu timpul mai bine, nu mai prost: 21.291 de oameni din 32 de țări, 1990–2021 (Andrzejewski și colab., Personality and Individual Differences, 2024, am citit rezumatul). Guo, Kim și Rubin, conferința Learning at Scale, 2014, citit: 6,9 milioane de vizionări, 862 de filme, patru cursuri. Oricât de lung era filmul, timpul obișnuit a fost de cel mult 6 minute; la cele de peste 9 minute, oamenii se opreau des înainte de jumătate. La cele sub 3 minute, trei din patru vizionări treceau de trei sferturi din film. Parker, Bunch și Pike, Computers & Education, 2024, 222:105148 (am citit rezumatul): 3,1 milioane de vizionări la cursuri de științe biomedicale. Oamenii reveneau des la același film, iar cu toate vizitele adunate regula celor 6 minute nu se mai susține. Rey și colab., Educational Psychology Review, 2019 (am citit rezumatul): 56 de cercetări; lecția tăiată în bucăți cu rost, cu pauză între ele, s-a înțeles și s-a ținut minte mai bine.",
    signature: "„M-am oprit la jumătate, dar m-am întors seara.”",
    recognize:
      "Întrebi cât de lung să fie clipul și ți se răspunde „lumea nu mai are răbdare, fă-l de 15 secunde”, fără să ți se arate de unde. Sau judeci un film lung după prima vizită, fără să vezi câți se întorc.",
    design:
      "Nu tăia un film după un număr auzit. Uită-te la graficul tău: în ce secundă pleacă oamenii și ce se întâmplă acolo. La un clip de un minut, spune din primele secunde ce primește omul și scoate ce nu duce acolo. Un film de 20 de minute împarte-l în capitole cu titlu, fiecare cu o idee întreagă, ca omul să se poată opri și întoarce. Pe pagina produsului, mai bine trei filme scurte, câte unul pentru o întrebare („cum se montează”, „cum se spală”, „cât e de mare”), decât unul lung. Pentru clipuri și pagini, sfaturile sunt ale noastre: studiile sunt despre cursuri.",
    refuse:
      "Nu ascunde o condiție sau un risc pe motiv că „oricum nu mai citește nimeni”. Și nu da mai departe cifra cu peștișorul: n-are nicio dovadă.",
    limits:
      "Sunt cursuri, multe cu oameni care voiau o diplomă, nu clipuri pe telefon. La Guo e o observație, nu un test: filmele scurte puteau fi și mai bine gândite. Că un film rulează nu înseamnă că se uită cineva la el. N-am găsit un studiu la fel de mare pe YouTube sau pe paginile de magazin. Scurt rămâne bun când ai puțin de spus.",
    tags: ["goldfish", "pestisor", "guo", "parker", "edx", "capitole", "lungime"],
    related: ["procente-nascocite", "ovsiankina", "viteza-bucuriei", "inca-unul"],
    protocols: [
      {
        cite: "Microsoft Canada, „Attention Spans”, 2015",
        n: "2.000 de canadieni întrebați și 112 urmăriți în laborator; cifra de 8 secunde nu vine de la ei",
        result:
          "Cifra e luată de pe un site, iar sursele trecute acolo n-au putut arăta niciun studiu. Despre peștișori se știe că învață și țin minte.",
        status: "mort",
      },
      {
        cite: "Guo, Kim & Rubin, Learning at Scale, 2014",
        n: "6,9 milioane de vizionări, 127.839 de cursanți, 862 de filme",
        result:
          "Oricât de lung era filmul, timpul obișnuit petrecut dintr-odată a fost de cel mult 6 minute. E o observație pe patru cursuri, nu un test.",
        status: "contestat",
      },
      {
        cite: "Parker, Bunch & Pike, Computers & Education, 2024",
        n: "3,1 milioane de vizionări la cursuri de științe biomedicale",
        result:
          "Oamenii revin des la același film. Cu toate vizitele adunate, regula celor 6 minute nu se susține; contează mult și ce urmează după film, de exemplu un test.",
        status: "contestat",
      },
    ],
  },
  {
    id: "rasturnari",
    domain: "strategie",
    node: "str",
    title: "Poveștile în care lucrurile se întorc mai des au avut ceva mai mult succes",
    kicker: "Knight, Rocklage & Bart, Science Advances, 2024 · Toubia et al., 2021",
    summary:
      "Filmele, serialele și romanele în care lucrurile se întorc mai des din bine în rău și înapoi au primit note mai bune sau au fost descărcate mai mult. Și cererile de ajutor scrise așa și-au atins mai des ținta. Diferența e mică și e doar o legătură: cine scrie bine face multe lucruri deodată. La textele care explică, saltul repede de la o idee la alta a mers mai prost.",
    mechanism:
      "Cât timp totul merge la fel, omul știe ce urmează. Când se întoarce, probabil vrea să afle cum iese. Autorii cred că surpriza ține trează atenția, dar n-au măsurat-o. La o explicație, fiecare salt îl pune pe cititor să lege singur ideile, iar asta probabil obosește.",
    substrate:
      "Niciun privitor n-a fost scanat sau întrebat. Un program a socotit, din cuvinte, când trece povestea din bine în rău, iar rezultatul a fost pus lângă note, descărcări și bani strânși.",
    evidence:
      "Knight, Rocklage și Bart, Science Advances, 2024, 10:eadl2013, citit: 3.713 filme, 19.339 de episoade, 8.663 de romane și 1.133 de cereri de ajutor de pe GoFundMe. Un film avea în medie vreo 14 răsturnări, un episod vreo 12. Cu aproape trei răsturnări în plus, un film avea cu 0,17 stele din 10 mai mult; după ce scoteau bugetul, genul, anul, lungimea și altele, cu 0,09. La episoade, cu 0,04, iar între episoadele aceluiași serial, cu 0,02. Au contat și răsturnările mai mari. Romanele cu mai multe răsturnări au fost descărcate mai des, iar cererile de ajutor și-au atins mai des ținta. Un semn sigur că sunt prea multe n-au găsit, dar au văzut doar povești ajunse la public. Răsturnările explică singure vreo 2% din diferențele dintre notele filmelor. Toubia, Berger și Eliashberg, PNAS, 2021, 118:e2011695118, citit: 4.118 filme, 12.336 de episoade și 29.300 de articole științifice. Filmele și episoadele care trec repede de la o idee la alta au avut note puțin mai mari (cu 0,05 și 0,07 din 10). Articolele care fac la fel au fost citate cu vreo 12% mai rar, iar cele care se întorc la aceleași idei, cu vreo 7% mai des.",
    signature: "„Credeam că s-a rezolvat. Și atunci s-a stricat iar.”",
    recognize:
      "Scrie firul pe hârtie și pune plus sau minus la fiecare scenă. Dacă ai cinci plusuri la rând, acolo povestea stă pe loc.",
    design:
      "La un film de 20 de minute, pune plus sau minus la fiecare scenă și vezi cât rămâne povestea pe același semn. Unde rămâne mult, taie, mută o scenă sau spune ce a mers prost. Ca reper, un episod de serial avea vreo 12 întoarceri, numărate de un program. La un clip de un minut ajunge una adevărată: „Am crezut că e de la baterie. Nu era.” Pe pagina „Despre noi”, spune și ce n-a ieșit din prima, dacă așa a fost. Când explici ceva, fă invers: mergi pas cu pas și întoarce-te la ideea principală. Pentru clipuri scurte și pagini, sfaturile sunt ale noastre; s-au măsurat doar texte lungi.",
    refuse:
      "Nu inventa un necaz, un faliment sau o boală ca să ai o răsturnare. Dacă dai povestea drept adevărată, adevărate trebuie să fie și întorsăturile.",
    limits:
      "E o legătură, nu o cauză: nimeni n-a arătat aceeași poveste cu și fără răsturnări. La filme efectul e mic, la episoade foarte mic. Notele și descărcările nu sunt minute văzute și nici vânzări. Programul citește cuvinte, nu imagini. Cele două echipe au numărat lucruri diferite, deci niciuna n-a repetat-o pe cealaltă.",
    tags: ["peripetie", "scenariu", "knight", "rocklage", "toubia", "imdb", "gofundme"],
    related: ["transport-narativ", "viteza-bucuriei", "dar-asa-ca", "deznodamant-dezvaluit"],
    protocols: [
      {
        cite: "Knight, Rocklage & Bart, Science Advances, 2024",
        n: "3.713 filme, 19.339 de episoade, 8.663 de romane, 1.133 de cereri de ajutor",
        result:
          "Mai multe răsturnări au mers cu note puțin mai bune (0,09 stele din 10 la filme, după socoteala cu buget și gen), mai multe descărcări și mai multe ținte atinse. O legătură, nu o cauză.",
        status: "mic",
      },
      {
        cite: "Toubia, Berger & Eliashberg, PNAS, 2021",
        n: "4.118 filme, 12.336 de episoade, 29.300 de articole științifice",
        result:
          "Trecerea repede de la o idee la alta a mers cu note puțin mai mari la filme și episoade, dar cu mai puține citări la articolele științifice.",
        status: "mic",
      },
    ],
  },
  {
    id: "deznodamant-dezvaluit",
    domain: "strategie",
    node: "str",
    title: "Finalul spus de la început nu strică sigur povestea, dar nici n-o ajută sigur",
    kicker: "Leavitt & Christenfeld, Psychological Science, 2011 · Johnson & Rosenbaum, 2015",
    summary:
      "Într-un studiu din 2011, povestirile cu finalul spus dinainte au plăcut mai mult, dar alte echipe n-au mai găsit asta: ori au plăcut mai puțin, ori n-a contat. La filme, recenziile care dau mai mult de gol au mers cu încasări puțin mai mari. Dacă arăți rezultatul la început, probabil nu pierzi mult, dar nici nu conta pe un câștig.",
    mechanism:
      "Cine știe finalul urmărește mai ușor firul și vede cum se leagă lucrurile. Dar pierde întrebarea „ce se întâmplă?”. Probabil cele două trag în părți opuse, iar care câștigă depinde de poveste: când toată distracția e surpriza de la capăt, întrebarea cântărește mai mult.",
    substrate:
      "Nu a fost scanat nimeni. Oamenii au citit povestiri și au dat note. La filmele de cinema s-au pus alături recenzii și încasări.",
    evidence:
      "Leavitt și Christenfeld, Psychological Science, 2011, 22:1152–1154 (am citit începutul și două prezentări ale articolului): 819 oameni, 12 povestiri cu răsturnare, polițiste sau literare. Cu finalul spus într-un paragraf dinainte, au plăcut mai mult la toate cele trei feluri. Când finalul a fost scris chiar în poveste, n-a contat. Johnson și Rosenbaum, Communication Research, 2015 (am citit rezumatul): 412 oameni, fiecare cu povestiri de ambele feluri. A ieșit pe dos: cele cu finalul neștiut au plăcut mai mult, au fost mai palpitante și mai emoționante. Levine și Raines, Scientific Study of Literature, 2025, 14:27–44, citit pe secțiuni: 326 de studenți, trei povestiri cu surpriză la final. Nici finalul, nici tema spusă dinainte n-au schimbat sigur plăcerea. Ei trec în revistă și restul: nicio altă echipă n-a repetat câștigul din 2011; unele au găsit pierdere, altele nimic. Ryoo, Wang și Lu, Journal of Marketing, 2021, 85:70–88 (am citit rezumatul): la filme din SUA, cu cât recenziile dezvăluie mai mult, cu atât încasările sunt puțin mai mari (elasticitate 0,06, adică vreo 0,6% la 10% în plus), mai ales la filmele cu puțină reclamă. E un calcul din date, nu o tragere la sorți.",
    signature: "„Știam cum se termină și tot am vrut să văd cum ajung acolo.”",
    recognize:
      "Clipul începe cu prăjitura gata, cu peretele zugrăvit sau cu „am vândut tot în trei zile”, apoi se întoarce la început.",
    design:
      "Dacă drumul e interesant, poți arăta rezultatul în primele secunde: prăjitura gata, apoi cum se face. La un film lung, titlul poate spune ce s-a întâmplat și lăsa deschis cum. Pe pagina produsului pune rezultatul sus, fiindcă reclama clară place mai mult decât ghicitoarea. Dacă tot farmecul e surpriza, păstreaz-o și n-o da de gol în titlu sau pe copertă. Proba, gândită de noi: același clip cu două începuturi, unul cu rezultatul și unul fără, în aceeași săptămână. Compară câți ajung la capăt, nu câte aprecieri strâng.",
    refuse:
      "Nu promite o surpriză pe care ai dat-o deja de gol sau care nu vine. Și spune-le oamenilor înainte să povestești finalul filmului sau al cărții altcuiva.",
    limits:
      "Studiile se contrazic, iar aproape toate sunt cu povestiri scurte, la care oamenii au dat o notă imediat după citit. Nimeni n-a măsurat aici cât se uită omul la un clip și nici dacă cumpără. Finalul a fost spus altfel de la un studiu la altul, uneori blând, alteori brutal, ceea ce poate explica o parte din neînțelegere.",
    tags: ["spoiler", "deznodamant", "leavitt", "christenfeld", "rosenbaum", "suspans"],
    related: ["rasturnari", "gol-curiozitate", "o-privire", "titluri-vagi"],
    protocols: [
      {
        cite: "Leavitt & Christenfeld, Psychological Science, 2011",
        n: "819 oameni, 12 povestiri",
        result:
          "Cu finalul spus într-un paragraf dinainte, povestirile au plăcut mai mult. Când finalul a fost scris chiar în poveste, n-a contat.",
        status: "contestat",
      },
      {
        cite: "Johnson & Rosenbaum, Communication Research, 2015",
        n: "412 oameni",
        result:
          "Pe dos: povestirile cu finalul neștiut au plăcut mai mult, au fost mai palpitante și mai emoționante.",
        status: "contestat",
      },
      {
        cite: "Levine & Raines, Scientific Study of Literature, 2025",
        n: "326 de studenți, trei povestiri cu surpriză la final",
        result:
          "Finalul spus dinainte n-a schimbat sigur nici plăcerea, nici celelalte păreri despre poveste.",
        status: "contestat",
      },
    ],
  },
  {
    id: "ghicitul-prealabil",
    domain: "strategie",
    node: "hip",
    title: "Întrebarea pusă înaintea răspunsului îl face mai ușor de ținut minte",
    kicker: "St. Hilaire, Chan & Ahn, Psychonomic Bulletin & Review, 2024 · Motz et al., 2026",
    summary:
      "Cine încearcă să ghicească răspunsul înainte să-l afle îl ține minte mai bine. Așa a ieșit în zeci de experimente și în 30 de clase adevărate, cu filme de cel mult cinci minute. Câștigul e doar pentru lucrul întrebat, nu și pentru restul. Iar câțiva elevi, mai ales cei care știau puțin, n-au mai pornit filmul deloc.",
    mechanism:
      "Întrebarea scoate la suprafață ce știe omul deja, iar răspunsul are unde să se prindă. În clase, probabil asta a contat, nu o atenție mai mare: cei întrebați n-au urmărit mai mult din film. Cei care nimereau răspunsul au câștigat mai mult decât cei care greșeau.",
    substrate:
      "Nu a fost scanat nimeni. S-au numărat răspunsurile bune la teste, iar în clase și cât a rulat filmul.",
    evidence:
      "St. Hilaire, Chan și Ahn, Psychonomic Bulletin & Review, 2024, 31:411–441 (am citit rezumatul), sinteză cu planul scris dinainte: la ce s-a întrebat, g = 0,54 (97 de rezultate); la restul materialului, 0,04 (91 de rezultate), adică nimic. Motz și colab., Journal of Educational Psychology, 2026, 118:153–175, citit ca manuscris: 1.571 de elevi și studenți din 30 de clase au primit ca temă două filme de cel mult cinci minute. Înaintea unuia, ales la întâmplare, au avut întrebări cu variante, fără răspunsuri. La un test de mai târziu, în medie după vreo 12 zile, au primit chiar întrebările acelea și altele la fel despre celălalt film: 73,7% răspunsuri bune, față de 68,8%. Dar vreo 5% n-au mai pornit filmul din cauza întrebărilor, mai ales cei care știau mai puțin. Keller și colab., npj Science of Learning, 2024, citit: 239 de oameni, trei variante. Când o întrebare îi făcea foarte curioși, un fapt citit imediat după ea, fără legătură cu ea, îl țineau minte mai prost, cu 4–5 puncte din 100. Cu fețe, altă echipă a găsit invers, un mic câștig, dar numai imediat după întrebare (Murphy și colab., Learning & Memory, 2021, 61 și 32 de oameni).",
    signature: "„Am zis 40. Erau 140. Acum nu mai uit.”",
    recognize:
      "Cineva te întreabă „Cât crezi că ține?” și tace o clipă înainte să-ți spună. A doua zi știi cifra.",
    design:
      "În clip, pune întrebarea exact despre lucrul pe care vrei să-l țină minte, lasă două secunde, apoi răspunde: „Câte spălări crezi că duce? Zi un număr.” Între întrebare și răspuns nu strecura prețul sau alt lucru important: acolo se poate pierde. Într-un film de 20 de minute, începe fiecare capitol cu o întrebare și două-trei variante. Fă-o destul de ușoară cât să ghicească și cine nu știe nimic. Merge și într-un e-mail sau pe pagina produsului: întrebarea sus, cifra imediat dedesubt. Studiile sunt despre lecții; la reclame și la cele două secunde e presupunerea noastră.",
    refuse:
      "Nu pune o întrebare la care nu răspunzi și nu face un test doar ca să strângi date despre oameni.",
    limits:
      "Ajută doar pentru ce ai întrebat, deci alege bine întrebarea. În clase, testul a folosit aceleași întrebări, deci o parte din câștig poate veni din faptul că elevii le mai văzuseră. Tot acolo filmul era temă; pe telefon se pleacă mai ușor, iar o întrebare grea poate goni oameni. S-au măsurat răspunsuri la teste, nu cumpărături. În 5 clase din 30 întrebările n-au ajutat.",
    tags: ["quiz", "hilaire", "motz", "manyclasses", "keller", "ghicitoare"],
    related: [
      "protocol-testare",
      "protocol-generare",
      "gol-curiozitate",
      "emoji-si-hashtag",
      "anecdota-si-procentul",
    ],
    protocols: [
      {
        cite: "St. Hilaire, Chan & Ahn, Psychonomic Bulletin & Review, 2024",
        n: "97 de rezultate la ce s-a întrebat, 91 la restul",
        result:
          "Ce s-a întrebat dinainte s-a ținut minte mai bine (0,54). La restul materialului, nicio diferență (0,04).",
        status: "ține",
      },
      {
        cite: "Motz et al., Journal of Educational Psychology, 2026",
        n: "1.571 de elevi și studenți din 30 de clase",
        result:
          "Răspunsuri bune la testul de mai târziu, cu aceleași întrebări: 73,7% când le primiseră și înaintea filmului, 68,8% când nu. Vreo 5% n-au mai pornit filmul din cauza întrebărilor.",
        status: "ține",
      },
      {
        cite: "Keller et al., npj Science of Learning, 2024",
        n: "239 de oameni, trei variante ale probei",
        result:
          "După o întrebare care stârnea curiozitatea, un fapt fără legătură cu ea s-a ținut minte mai prost, cu 4–5 puncte din 100.",
        status: "mic",
      },
    ],
  },
  {
    id: "amanuntul-savuros",
    domain: "strategie",
    node: "pfc",
    title: "Amănuntul savuros, dar pe lângă subiect, scade puțin ce se înțelege",
    kicker: "Cheng et al., Educational Psychology Review, 2026 · Rey, 2012",
    summary:
      "Când o explicație primește amănunte interesante, dar fără legătură cu ideea, oamenii înțeleg și țin minte puțin mai prost ideea. S-a văzut în zeci de studii, iar cea mai nouă sinteză găsește un efect mic. E vorba de amănuntul care nu duce nicăieri, nu de exemplul care arată chiar ideea.",
    mechanism:
      "Amănuntul cere și el loc în minte, iar ce e savuros îl ia primul. În studiile adunate, pierderea a mers mai ales împreună cu efortul în plus pe care îl simțeau oamenii. E explicația cea mai probabilă, nu singura.",
    substrate:
      "Nu e un scaner. S-au dat teste despre ce au înțeles și ce țin minte oamenii după o lecție. Nu s-a măsurat cât stau la un film și nici ce cumpără.",
    evidence:
      "Cheng și colab., Educational Psychology Review, 2026, 38:28 (am citit rezumatul): 177 de rezultate din 50 de studii, g = −0,16; la înțeles −0,19, la ținut minte −0,17, la folosit ideea în alt loc −0,12. Cu alte cuvinte, cineva obișnuit din grupul cu amănunte ar întrece vreo 44 din 100 dintre ceilalți, nu 50 (socoteala noastră). Sundararajan și Adesope, aceeași revistă, 2020, 32:707–734 (am citit rezumatul): aceeași direcție. Rey, Educational Research Review, 2012 (am citit rezumatul): 39 de comparații, efect de la mic la mijlociu, deci mai mare decât cel de acum. Ibrahim și colab., Learning, Media and Technology, 2012 (am citit rezumatul): un film despre insecte împărțit în bucăți, cu semne și curățat de balast a fost înțeles mai bine decât originalul; s-au schimbat însă trei lucruri deodată.",
    signature: "„Țin minte faza cu pisica. Dar despre ce era clipul?”",
    recognize:
      "Întreabă pe cineva „Despre ce a fost?”. Dacă îți povestește gluma sau curiozitatea, nu ideea, amănuntul a câștigat.",
    design:
      "La fiecare glumă, curiozitate sau poveste din scenariu, întreabă: dacă o scot, se mai înțelege ideea la fel? Dacă da, scoate-o sau leag-o de idee. La un clip de un minut, o singură idee și numai amănunte care o arată. La un film de 20 de minute, curiozitatea bună, dar pe lângă, mut-o în descriere sau fă din ea alt clip. Pe pagina produsului, ține povestea firmei departe de „cum se folosește”. Un amănunt poate totuși să-l facă pe om să rămână; asta nu s-a măsurat aici. Întrebările de control sunt ale noastre.",
    refuse:
      "Nu arunca un amănunt spectaculos exact când ajungi la partea slabă a ofertei, ca să treacă neobservată.",
    limits:
      "Efectul e mic și diferă de la un studiu la altul. Sunt lecții, nu reclame. S-a măsurat ce se înțelege, nu ce place: un amănunt savuros poate ține omul la film și, în același timp, să-i ia din idee. Am citit rezumatele, nu articolele întregi.",
    tags: ["digresiune", "balast", "sundararajan", "adesope", "cheng"],
    related: ["incarcare-cognitiva", "gluma-si-produsul", "momeala-sexuala", "fraza-dublata"],
    protocols: [
      {
        cite: "Cheng et al., Educational Psychology Review, 2026",
        n: "177 de rezultate din 50 de studii",
        result:
          "Cu amănunte interesante, dar pe lângă, ideea s-a înțeles (−0,19) și s-a ținut minte (−0,17) puțin mai prost.",
        status: "mic",
      },
      {
        cite: "Rey, Educational Research Review, 2012",
        n: "39 de comparații",
        result: "Aceeași direcție, cu un efect de la mic la mijlociu.",
        status: "mic",
      },
      {
        cite: "Sundararajan & Adesope, Educational Psychology Review, 2020",
        n: "nu e un experiment cu N citit aici. Sinteză; rezumatul nu spune câte studii a adunat",
        result: "Amănuntele fără legătură pot strica învățatul; cât de mult depinde de lecție.",
        status: "mic",
      },
    ],
  },
  {
    id: "fraza-dublata",
    domain: "strategie",
    node: "acc",
    title: "Pe ecran ajută câteva cuvinte-cheie, nu toată fraza rostită",
    kicker: "Adesope & Nesbit, Journal of Educational Psychology, 2012 · Mayer & Johnson, 2008",
    summary:
      "Când o voce explică, câteva cuvinte-cheie pe ecran ajută mai mult decât tot textul, scris cuvânt cu cuvânt. Dacă pe ecran e și o imagine de urmărit, textul întreg poate chiar să strice înțelegerea. Subtitrarea de jos e altceva: ajută și ea, mai ales pe cine nu aude bine sau nu stăpânește limba.",
    mechanism:
      "Ochiul nu poate citi o frază și urmări un desen în aceeași secundă, așa că pierde din una dintre ele. Două-trei cuvinte se citesc dintr-o privire și arată ce contează. E explicația probabilă, dată de autori.",
    substrate:
      "Nu e un scaner. Oamenii au urmărit lecții scurte și au dat teste despre ce țin minte și ce au înțeles.",
    evidence:
      "Adesope și Nesbit, Journal of Educational Psychology, 2012, 104:250–263 (am citit rezumatul; nu spune cât de mari sunt efectele): 57 de studii, mai ales cu studenți. Voce plus text a mers mai bine decât numai voce, mai ales când nu era imagine, când filmul curgea singur și când oamenii știau puțin despre subiect. Față de numai text, nicio diferență. Cuvintele-cheie luate din ce spune vocea au mers mai bine decât textul întreg și au adus o mare parte din câștig. Mayer și Johnson, aceeași revistă, 2008 (am citit rezumatul): lecții cu desen și voce, 8–10 secunde pe cadru. Două-trei cuvinte puse lângă partea potrivită a desenului au ajutat memoria (d = 0,47 și 0,70), dar nu și folosirea ideii în alt loc. Mayer, Heiser și Lonn, aceeași revistă, 2001, 93:187–198 (am citit rezumatul): textul adăugat pe ecran, peste imagine și voce, a încărcat privirea și a scăzut înțelegerea. Gernsbacher, Policy Insights from the Behavioral and Brain Sciences, 2015 (am citit rezumatul): peste o sută de studii arată că subtitrarea în limba filmului ajută la înțeles, la atenție și la memorie.",
    signature: "„Citeam ce scria și am pierdut ce arăta.”",
    recognize:
      "Pe ecran e aceeași frază pe care o auzi, iar lângă ea se mișcă ceva important. La final știi textul, dar nu și ce s-a arătat.",
    design:
      "Subtitrarea ține-o într-un singur loc, jos, pe rânduri scurte. Peste imagine pune doar cuvântul-cheie, două-trei cuvinte, lângă lucrul despre care vorbești și în clipa în care îl spui: „cusătură dublă”, chiar lângă cusătură. Nu adăuga și un al doilea text cu toată fraza. Într-un film lung cu planșe, nu citi planșa: lasă pe ea termenul și desenul, restul spune-l. Când n-ai nicio imagine, textul întreg nu strică. Pentru cine se uită fără sunet, subtitrarea duce tot mesajul, deci n-o scoate. Locul subtitrării și exemplul sunt ale noastre.",
    refuse:
      "Nu pune pe ecran, mărunt și în fugă, o condiție pe care vocea n-o spune sau o spune altfel.",
    limits:
      "Din rezumate nu știm cât de mare e câștigul, iar la Mayer și Johnson a apărut doar la memorie. Sunt lecții scurte, cu studenți, nu clipuri pe telefon. Regula e pentru cine aude vocea. Numărul de două-trei cuvinte vine dintr-un singur articol.",
    tags: ["subtitrari", "redundanta", "adesope", "nesbit", "mayer", "gernsbacher"],
    related: ["semnalizare-vizuala", "incarcare-cognitiva", "text-mediu", "amanuntul-savuros"],
    protocols: [
      {
        cite: "Adesope & Nesbit, Journal of Educational Psychology, 2012",
        n: "57 de studii, mai ales cu studenți",
        result:
          "Voce plus text a mers mai bine decât numai voce, mai ales fără imagine. Cuvintele-cheie au mers mai bine decât textul întreg. Rezumatul nu dă mărimea efectelor.",
        status: "mic",
      },
      {
        cite: "Mayer & Johnson, Journal of Educational Psychology, 2008",
        n: "nu e un experiment cu N citit aici. Două experimente; rezumatul nu spune câți studenți",
        result:
          "Două-trei cuvinte lângă desen au ajutat memoria (0,47 și 0,70), dar nu și folosirea ideii în alt loc.",
        status: "mic",
      },
      {
        cite: "Gernsbacher, Policy Insights from the Behavioral and Brain Sciences, 2015",
        n: "peste 100 de studii, trecute în revistă de o singură autoare",
        result:
          "Subtitrarea în limba filmului ajută la înțeles, la atenție și la memorie, mai ales pe cei care nu aud bine sau învață limba.",
        status: "mic",
      },
    ],
  },
  {
    id: "semnalizare-vizuala",
    domain: "strategie",
    node: "acc",
    title: "Un semn care arată unde să te uiți ajută la înțeles",
    kicker:
      "Alpizar, Adesope & Wong, Educational Technology Research and Development, 2020 · Richter et al., 2016",
    summary:
      "O săgeată, un cerc, o culoare sau un titlu care arată ce contează îi ajută pe oameni să înțeleagă mai bine o explicație cu imagini. Au găsit asta două echipe, fiecare din zeci de experimente. Câștigul e mai ales al celor care știu puțin despre subiect; pe cei care îl știau bine, semnele în plus i-au încurcat într-un studiu.",
    mechanism:
      "Cine nu cunoaște lucrul nu știe unde să se uite, iar imaginea trece până găsește. Semnul îi scurtează căutarea. Cine îl cunoaște are deja drumul lui, iar semnul probabil îl întrerupe.",
    substrate:
      "Nu e un scaner. Oamenii au primit lecții cu și fără semne, apoi teste despre ce au înțeles și ce țin minte.",
    evidence:
      "Alpizar, Adesope și Wong, Educational Technology Research and Development, 2020, 68:2095–2119 (am citit rezumatul): 29 de experimente, 2.726 de oameni, d = 0,38; câștigul s-a văzut și în studiile făcute cu grijă. Adică cineva obișnuit din grupul cu semne ar întrece vreo 65 din 100 dintre ceilalți (socoteala noastră). Richter, Scheiter și Eitel, Educational Research Review, 2016, 17:19–36 (am citit rezumatul): 27 de studii, 2.464 de oameni, semne care leagă textul de imagine; după corecturi, r = 0,17 (între 0,11 și 0,22), mai ales la cei care știau puțin. Aceeași echipă, Journal of Educational Psychology, 2018 (am citit rezumatul): într-un manual digital de clasa a opta, semnele în plus i-au ajutat pe elevii care știau puțin și i-au încurcat pe cei care știau mult.",
    signature: "„A, aia e! Nu știam la ce să mă uit.”",
    recognize:
      "Vocea spune „aici”, iar pe ecran apare un cerc, o săgeată sau imaginea se apropie. Fără semn, te trezești căutând cu ochii.",
    design:
      "În clip, când numești o piesă, arat-o în aceeași secundă: cu degetul, cu un cerc, cu o săgeată sau cu imaginea mărită. Apoi ia semnul de acolo. În poza produsului, pune 1, 2, 3 pe părțile importante și aceleași numere în text. Într-un film lung, spune „sunt trei motive” și scrie-l pe fiecare când ajungi la el. Un singur semn odată: dacă totul e încercuit, nimic nu mai e. Pentru cine știe deja, de exemplu un mecanic, lasă desenul curat. Exemplele și sfatul cu un singur semn sunt ale noastre.",
    refuse:
      "Nu desena un buton, un semn de pornire sau o săgeată care pare că se apasă și nu face nimic. Și nu încercui ceva ca să muți ochii de pe un defect.",
    limits:
      "Sunt lecții cu imagini, nu reclame: s-a măsurat ce înțeleg oamenii, nu ce cumpără. Efectele diferă mult, de la mic la mare, și am citit doar rezumatele. Un semn ajută dacă arată lucrul potrivit; pe o imagine simplă, cu un singur produs, probabil nu aduce nimic.",
    tags: ["sageata", "sageti", "semnalizare", "evidentiere", "alpizar", "richter", "infografic"],
    related: ["fraza-dublata", "marime-si-centru", "restorff", "incarcare-cognitiva"],
    protocols: [
      {
        cite: "Alpizar, Adesope & Wong, Educational Technology Research and Development, 2020",
        n: "2.726 de oameni, 29 de experimente",
        result: "Lecțiile cu semne care arată ce contează s-au învățat mai bine: d = 0,38.",
        status: "ține",
      },
      {
        cite: "Richter, Scheiter & Eitel, Educational Research Review, 2016",
        n: "2.464 de oameni, 27 de studii",
        result:
          "Semnele care leagă textul de imagine au ajutat: r = 0,17 [0,11; 0,22], mai ales la cei care știau puțin.",
        status: "ține",
      },
    ],
  },
  {
    id: "blestemul-cunoasterii",
    domain: "strategie",
    node: "dmn",
    title: "Cine știe bine un lucru uită cât de greu e pentru cine nu-l știe",
    kicker: "Warren et al., Journal of Marketing, 2021 · Hinds, 1999 · Tullis & Feder, 2023",
    summary:
      "Cu cât știm mai bine un lucru, cu atât ni se pare că îl știu și ceilalți și îl explicăm mai greu de înțeles. Cercetătorii de marketing au scris mai încâlcit tocmai despre studiile pe care le știau mai bine, iar cei mai pricepuți au ghicit cel mai prost cât le ia începătorilor o treabă. Efectul e adevărat, dar măsurat cu grijă e mai mic decât se spune.",
    mechanism:
      "După ce ai aflat un lucru, nu-ți mai poți aminti cum era fără el. Ți se pare ușor și probabil iei asta drept dovadă că e ușor pentru toți. Să-ți spui „mă pun eu în locul lui” n-a prea ajutat: în experimentul lui Hinds, trucurile de corectare n-au schimbat mare lucru.",
    substrate:
      "Nu a fost scanat nimeni. S-au comparat ghicirile oamenilor cu rezultatele adevărate și s-a măsurat cât de greu se citesc niște texte.",
    evidence:
      "Warren, Farmer, Gu și Warren, Journal of Marketing, 2021, 85:42–57 (am citit rezumatul): două experimente și 1.640 de articole. Cine știa mai multe despre un studiu l-a descris mai abstract, cu mai mulți termeni și mai impersonal. Articolele scrise așa s-au înțeles mai greu și au fost citate mai rar; partea cu citările e o legătură. Hinds, Journal of Experimental Psychology: Applied, 1999, 5:205–221 (am citit rezumatul): cei mai pricepuți au ghicit cel mai prost cât le ia începătorilor o treabă; cei cu experiență mijlocie par să ghicească mai bine. Tullis și Feder, Memory & Cognition, 2023, 51:1214–1234, citit: 131 de studenți, 40 de întrebări de cultură generală la care răspund bine, în medie, 44% dintre oameni. Studenții ghiceau 53%, iar după ce au învățat răspunsurile, 57%. Ryskin și Brown-Schmidt, PLOS ONE, 2014, e92406, citit: șapte experimente, 3.074 de oameni, o poveste cu o vioară mutată dintr-o cutie în alta. Efectul a ieșit, dar sub jumătate față de studiul vechi (d = 0,20 în loc de 0,47). Experimentul cu melodii bătute cu degetul în masă, povestit peste tot, vine dintr-o teză din 1990 pe care n-am putut-o deschide, deci nu ne bazăm pe el.",
    signature: "„Dar e evident!” „Pentru tine.”",
    recognize:
      "Îți citești textul și totul pare limpede. Dă-l cuiva din afară și numără de câte ori întreabă „adică?”.",
    design:
      "Arată reclama, pagina sau începutul filmului unui om care nu știe produsul și cere-i să spună ce vinzi și ce are de făcut. Nu-i explica nimic; ascultă unde se împiedică. Dă textul la verificat și cuiva nou în echipă, nu doar celui mai priceput. Pe pagina produsului, scrie întâi întrebările pe care le primești de la clienți și răspunde cu vorbele lor. La un film lung, fă lista termenilor pe care îi spui fără să-i explici. Proba cu omul din afară și listele sunt ideile noastre.",
    refuse:
      "Nu profita de ce nu știe clientul ca să-i vinzi ce nu-i trebuie. Dacă vezi că n-a înțeles, spune-i.",
    limits:
      "În testele făcute cu grijă, efectul e mic. Sunt studenți, cercetători și întrebări de cultură generală, nu clienți și magazine. La Warren și la Hinds am citit rezumatele. Un cunoscător poate vrea tocmai termenul exact, deci ținta contează.",
    tags: ["hinds", "tullis", "ryskin", "expertiza", "cunoscator"],
    related: ["jargon", "adancime-explicativa", "gluma-fara-voce", "ghicitul-titlurilor"],
    protocols: [
      {
        cite: "Warren, Farmer, Gu & Warren, Journal of Marketing, 2021",
        n: "1.640 de articole, plus două experimente",
        result:
          "Cine știa mai multe despre un studiu l-a descris mai abstract și mai tehnic. Textele scrise așa s-au înțeles mai greu și au fost citate mai rar.",
        status: "mic",
      },
      {
        cite: "Tullis & Feder, Memory & Cognition, 2023",
        n: "131 de studenți în primul experiment",
        result:
          "După ce au învățat răspunsurile, au crezut că le știu mai mulți: 57% în loc de 53%. În realitate, 44%.",
        status: "mic",
      },
      {
        cite: "Ryskin & Brown-Schmidt, PLOS ONE, 2014",
        n: "3.074 de oameni, șapte experimente",
        result:
          "Efectul există, dar e sub jumătate față de studiul vechi: d = 0,20 în loc de 0,47.",
        status: "mic",
      },
    ],
  },
  {
    id: "lectura-continuata",
    domain: "strategie",
    node: "str",
    title: "Articolele ușor de citit au fost duse mai des până la capăt, cele triste mai rar",
    kicker: "Berger, Moe & Schweidel, Journal of Marketing, 2023",
    summary:
      "Pe nouă site-uri de știri, articolele cu cuvinte și fraze scurte au fost citite mai des până la capăt. Când același text avea cuvinte neliniștite, 80% dintre oameni au vrut să citească mai departe; când avea cuvinte triste, doar 52%. Clicul îl aduce titlul, dar felul în care e scris textul merge împreună cu cât rămâne cititorul.",
    mechanism:
      "Ce se citește ușor obosește mai puțin. Când nu știi cum iese și te simți pus pe jar, vrei să afli; tristețea, în schimb, te moaie. În experimentele autorilor, tocmai nesiguranța și starea de alertă au legat emoția de dorința de a citi mai departe. E tot o explicație probabilă.",
    substrate:
      "Nu a fost scanat nimeni. Pe site-uri s-a numărat până unde derulează omul, paragraf cu paragraf. În experimente, oamenii au ales dacă citesc mai departe sau trec la altceva.",
    evidence:
      "Berger, Moe și Schweidel, Journal of Marketing, 2023, 87:793–809: am citit rezumatul și, pe secțiuni, un manuscris mai vechi al autorilor, din care sunt cifrele. 600.000 de citiri la peste 35.000 de articole, pe nouă site-uri de știri, două săptămâni. Au intrat doar cititorii care mișcaseră pagina de cel puțin două ori. Un articol cu cuvinte și fraze mai scurte (cu o abatere standard) era terminat cu vreo 25% mai des, unul cu mai multe cuvinte neliniștite, cu vreo 14% mai des; cuvintele triste au mers cu mai puțină citire. Asta e o legătură, socotită după subiect, lungime și site. Ca să vadă cauza, au dat la 278 de oameni începutul aceluiași articol despre bursă, cu câteva cuvinte schimbate. Au vrut să citească mai departe 80% la varianta neliniștită, 71% la cea furioasă și 52% la cea tristă. În alt experiment, 248 de oameni și-au amintit un moment de entuziasm, de speranță sau de mulțumire liniștită, apoi au citit începutul unui articol neutru. Primii doi au vrut mai mult să continue: 4,4 și 4,2 din 7, față de 3,6.",
    signature: "„Nu știam cum iese, așa că am citit până la capăt.”",
    recognize:
      "Uită-te unde se oprește derularea. Dacă toți pleacă la același paragraf, citește-l cu voce tare: ori e o frază lungă, ori povestea s-a lămurit deja, ori apasă și atât.",
    design:
      "Taie frazele lungi în două și înlocuiește cuvântul rar. Într-o postare, un e-mail sau povestea de pe pagina produsului, spune devreme ce nu se știa: „N-am știut dacă ține. L-am lăsat o iarnă afară.” Dacă povestea e tristă, arată repede că există o ieșire. La un film presupunem noi că merge la fel: citește scenariul cu voce tare și taie unde rămâi fără aer. În reclamă nu lăsa în aer ce vinzi. Numără câți ajung la ultimul paragraf sau la ultima secundă, nu câți deschid.",
    refuse:
      "Nu speria oamenii doar ca să citească mai departe. Autorii înșiși avertizează că un algoritm care urmărește numai atenția ar împinge în față texte neliniștite și furioase.",
    limits:
      "Sunt articole de știri, în engleză, de la o singură echipă. A derula nu înseamnă a citi, iar a citi nu înseamnă a cumpăra. Partea cu frazele scurte e o legătură, nu un test: cine scrie simplu poate scrie și despre lucruri mai plăcute. Experimentele au fost pe câte un singur text. Cifrele sunt dintr-un manuscris, deci pot diferi puțin de articolul publicat.",
    tags: ["lizibilitate", "derulare", "schweidel", "berger", "articole"],
    related: ["titlu-simplu", "jargon", "emotie-raspandire", "viteza-bucuriei"],
    protocols: [
      {
        cite: "Berger, Moe & Schweidel, Journal of Marketing, 2023",
        n: "600.000 de citiri la peste 35.000 de articole de știri",
        result:
          "Articolele cu cuvinte și fraze mai scurte au fost terminate cu vreo 25% mai des, cele cu mai multe cuvinte neliniștite cu vreo 14%, cele triste mai rar. O legătură.",
        status: "mic",
      },
      {
        cite: "Berger, Moe & Schweidel, Journal of Marketing, 2023, experimentul cu bursa",
        n: "278 de oameni, același text cu câteva cuvinte schimbate",
        result:
          "Au vrut să citească mai departe 80% la varianta neliniștită, 71% la cea furioasă, 52% la cea tristă.",
        status: "mic",
      },
    ],
  },
  {
    id: "etalon-familiar",
    domain: "strategie",
    node: "pfc",
    title: "O cifră pusă lângă ceva cunoscut se înțelege și se ține minte mai bine",
    kicker: "Barrio, Goldstein & Hofman, CHI, 2016 · Van Stee, Communication Studies, 2018",
    summary:
      "O comparație scurtă cu ceva cunoscut i-a ajutat pe oameni să țină minte mai bine cifrele din știri, să estimeze mai bine și să prindă mai ușor greșelile. Folosul s-a văzut și după șase săptămâni. De convins, o comparație sau o metaforă convinge doar cu puțin mai mult decât vorba directă.",
    mechanism:
      "O cifră singură n-are de ce se prinde: nu știi dacă e mult sau puțin. Lângă un lucru știut, probabil capătă o mărime pe care o poți vedea cu ochii minții. Rezumatele citite arată efectul, nu cauza.",
    substrate:
      "Nu a fost scanat nimeni. S-au dat, pe internet, întrebări despre cifre citite mai devreme, iar la metafore s-au cerut păreri. Nu s-au numărat cumpărături.",
    evidence:
      "Barrio, Goldstein și Hofman, conferința CHI, 2016 (am citit rezumatul; nu spune cât de mare e câștigul): cifre luate din știri, trei experimente pe internet, peste 3.200 de oameni. Cu o propoziție de comparație alături, au ținut minte mai bine cifrele, au estimat mai bine altele și au găsit mai des cifrele schimbate. Riederer, Hofman și Goldstein, conferința CHI, 2018 (am citit rezumatul): peste 1.000 de oameni, comparații ca „695.000 de kilometri pătrați, cam cât Texasul”; folosul a ținut șase săptămâni. Cao și colab., manuscris, 2023, citit pe secțiuni: 243 de oameni au găsit mai de folos comparațiile legate de subiectul textului, dar legătura e slabă. Van Stee, Communication Studies, 2018 (am citit rezumatul): mesajele cu metaforă au convins puțin mai mult decât cele directe, r = 0,09 (între 0,06 și 0,12). Sopory și Dillard, Human Communication Research, 2002 (am citit rezumatul): r = 0,07; mult mai mult când era o singură metaforă, nouă, despre un lucru cunoscut și pusă la început.",
    signature: "„A, cât patru găleți. Acum înțeleg.”",
    recognize:
      "Citești o cifră și nu știi dacă e mare sau mică. Apoi cineva spune „cât un litru de lapte” și o simți în mână.",
    design:
      "Lângă cifră pune un lucru pe care omul l-a ținut în mână: „40 de litri, cât patru găleți”, „1,2 kilograme, cât un litru de lapte și un pahar”. Într-un clip, arată comparația: produsul lângă o palmă, o monedă, o ușă. Pe pagina produsului, poza cu produsul în mână stă lângă dimensiuni. Într-o reclamă, o singură comparație, la început. Fă socoteala de două ori înainte s-o scrii. Spune și la ce anume seamănă („doar la greutate”), fiindcă o comparație duce cu ea mai mult decât vrei; sfatul ăsta și exemplele sunt ale noastre.",
    refuse:
      "Nu alege comparația care face o cifră mare să pară mică, dacă știi că omul va înțelege greșit. Nu compara un produs obișnuit cu un medicament.",
    limits:
      "Din rezumate nu știm cât de mare e câștigul la memorie. Cifrele erau din știri, despre țări și bugete, nu despre produse, iar cele două studii cu cifre sunt ale aceleiași echipe. La convins, câștigul e foarte mic. Nimeni n-a măsurat vânzări, iar în română n-am găsit niciun test.",
    tags: ["metafora", "analogie", "barrio", "riederer", "sopory"],
    related: ["jargon", "concret", "lei-pe-zi", "produs-in-mana"],
    protocols: [
      {
        cite: "Barrio, Goldstein & Hofman, CHI, 2016",
        n: "peste 3.200 de oameni, trei experimente",
        result:
          "Cu o comparație scurtă alături, cifrele din știri s-au ținut minte mai bine, iar greșelile s-au văzut mai des. Rezumatul nu dă mărimea câștigului.",
        status: "mic",
      },
      {
        cite: "Riederer, Hofman & Goldstein, CHI, 2018",
        n: "peste 1.000 de oameni",
        result:
          "Comparațiile au ajutat la înțeles cifre neobișnuite, iar folosul a ținut șase săptămâni.",
        status: "mic",
      },
      {
        cite: "Van Stee, Communication Studies, 2018",
        n: "nu e un experiment cu N citit aici. Sinteză a studiilor din 2001–2015; rezumatul nu spune câte",
        result: "Mesajele cu metaforă au convins puțin mai mult decât cele directe: r = 0,09.",
        status: "mic",
      },
    ],
  },
  {
    id: "neuro-ornament",
    domain: "strategie",
    node: "pfc",
    title: "Vorbele despre creier fac explicația mai plăcută, dar abia mai convingătoare",
    kicker: "Bennett & McLaughlin, Public Understanding of Science, 2024 · Weisberg et al., 2008",
    summary:
      "O propoziție despre creier, pusă degeaba într-o explicație, o face să pară ceva mai bună, mai ales celor care nu se pricep. De convins însă aproape că nu convinge, iar într-un test nepublicat al acelorași autori nu a crescut nici dorința de a cumpăra. Iar poza cu un creier, despre care se spunea că face orice de crezut, n-a mai avut aproape niciun efect când a fost încercată din nou.",
    mechanism:
      "O vorbă despre creier sună a știință și pare că spune cauza, chiar când nu adaugă nimic. Probabil dă o senzație de lămurire, nu un motiv. Specialiștii văd că propoziția e de prisos și nu se lasă mișcați.",
    substrate:
      "Nu a fost scanat nimeni, deși e vorba despre creier. Oamenii au citit explicații cu și fără o propoziție despre creier și le-au dat note.",
    evidence:
      "Bennett și McLaughlin, Public Understanding of Science, 2024, 33:290–307, varianta autorilor, citită pe secțiuni: 60 de experimente din 28 de publicații, 13.088 de oameni. Per total, g = 0,25 (între 0,18 și 0,31). Când oamenii spuneau cât de bună sau de limpede e explicația, 0,28; când spuneau dacă sunt de acord cu ea, 0,09. Sunt semne că lipsesc studii fără efect. Într-un test nepublicat al autorilor, explicațiile „din creier” despre foloasele unui produs n-au crescut dorința de cumpărare (g = 0,04). Weisberg și colab., Journal of Cognitive Neuroscience, 2008, 20:470–477 (am citit rezumatul): propoziția de prisos i-a mulțumit pe cei fără pregătire și pe studenți, nu și pe specialiști, și a ascuns mai ales greșelile explicațiilor proaste. Väth și colab., Royal Society Open Science, 2024, 11:241120 (am citit rezumatul): 430 de oameni, cu planul scris dinainte; vorbele despre creier au ridicat notele mai ales la cei care știau puțin. Michael și colab., Psychonomic Bulletin & Review, 2013, 20:720–725 (am citit rezumatul): poza cu creierul, încercată din nou în 10 experimente cu aproape 2.000 de oameni, n-a schimbat aproape nimic.",
    signature: "„Nu știu ce înseamnă, dar sună serios.”",
    recognize:
      "Taie propoziția cu „creier”, „dopamină” sau „neuro”. Dacă explicația rămâne la fel, era de decor.",
    design:
      "În reclamă, spune ce face produsul și cum l-ai încercat, nu ce „activează în creier”. Într-un clip sau într-un film despre psihologie, taie propoziția despre creier și vezi dacă ideea mai stă în picioare: dacă stă, las-o tăiată; dacă nu, nu era o explicație. Când chiar contează, povestește studiul: câți oameni, ce au făcut, ce s-a măsurat. Pe pagina produsului, credem că o probă simplă, pe care o poate repeta și clientul, face mai mult decât „neuro” în nume; asta n-a testat-o nimeni.",
    refuse:
      "Nu scrie că un produs „activează”, „echilibrează” sau „resetează” creierul dacă nu ai un studiu făcut pe produsul tău. Și nu pune un creier în poză doar ca să pari om de știință.",
    limits:
      "Sunt note date unor explicații, nu cumpărături. Singurul test cu un produs e nepublicat și știm despre el doar o frază. Efectul diferă mult de la un studiu la altul și e mai mare când omul vede ambele variante una după alta. La Weisberg, Väth și Michael am citit rezumatele.",
    tags: ["neurostiinta", "neuromarketing", "weisberg", "bennett"],
    related: ["protocol-fmri", "fara-buton-de-cumparare", "autoritate", "protocol-mituri"],
    protocols: [
      {
        cite: "Bennett & McLaughlin, Public Understanding of Science, 2024",
        n: "13.088 de oameni, 60 de experimente",
        result:
          "Cu o propoziție de prisos despre creier, explicația a părut ceva mai bună (0,28), dar abia mai convingătoare (0,09).",
        status: "mic",
      },
      {
        cite: "Väth et al., Royal Society Open Science, 2024",
        n: "430 de oameni",
        result: "Vorbele despre creier au ridicat notele mai ales la cei care știau puțin.",
        status: "mic",
      },
      {
        cite: "Weisberg et al., Journal of Cognitive Neuroscience, 2008",
        n: "nu e un experiment cu N citit aici. Trei grupuri: oameni obișnuiți, studenți, specialiști; rezumatul nu spune câți",
        result:
          "Propoziția de prisos a făcut mai ales explicațiile proaste să pară mai bune. Pe specialiști nu i-a mișcat.",
        status: "mic",
      },
    ],
  },
];
