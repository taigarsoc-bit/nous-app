import type { Entry } from "@/lib/nous/types";

// Povești, exemple și explicații: ce se înțelege și ce rămâne.
export const batchStory: Entry[] = [
  {
    id: "anecdota-si-procentul",
    domain: "strategie",
    node: "hip",
    title: "Ce spui ca poveste se ține minte mai bine, dar nu convinge mai tare decât cifra",
    kicker: "Mar et al., Psychonomic Bulletin & Review, 2021 · Graeber et al., 2024 · Xu, 2023",
    summary:
      "Un text spus ca poveste se înțelege și se ține minte mai bine decât unul care doar explică. Într-un experiment cu recenzii, a doua zi 62% dintre oameni își aminteau ce spusese povestea și doar 29% ce spusese cifra. De convins însă, povestea și cifra conving la fel: 50 de studii puse la un loc nu găsesc nicio diferență.",
    mechanism:
      "O poveste are un om, un loc și un șir de întâmplări, deci ai de ce să te agăți când vrei să ți-o amintești. Cifrele seamănă între ele și probabil se încurcă unele pe altele: când oamenii vedeau un singur produs, efectul cifrei ținea aproape cât al poveștii, iar la mai multe se ștergea tot mai mult. E explicația autorilor, sprijinită de câteva probe ale lor.",
    substrate:
      "Nu a fost scanat nimeni. S-au dat teste de înțelegere și de memorie, iar la recenzii oamenii au ghicit, cu un premiu în bani la mijloc, cât de bun e un produs inventat. Nu s-au numărat cumpărături.",
    evidence:
      "Mar, Li, Nguyen și Ta, Psychonomic Bulletin & Review, 2021, 28:732–749, citit: 37 de articole, 150 de rezultate, 33.078 de oameni. Povestea față de textul care explică: g = 0,55 (între 0,31 și 0,79); la înțeles 0,48, la ținut minte 0,72. La ținut minte sunt semne că studiile fără efect s-au publicat mai rar. Graeber, Roth și Zimmermann, Quarterly Journal of Economics, 2024, 139:2181–2225, citit pe secțiuni, cu ultima variantă de lucru: 933 de oameni, trei produse inventate. Despre unul aflau câte recenzii bune are, despre altul citeau o singură recenzie, povestită. Pe loc, cifra le-a mutat părerea cu 21,8 puncte din 100, povestea cu 18,2. A doua zi rămăseseră 5,9 și 12,3. Când lângă cifră au pus și povestea uneia dintre recenzii, a doua zi și-au amintit 58% dintre oameni, față de 21% doar cu cifra (alți 673 de oameni). Xu, Health Communication, 2023, 38:3113–3123 (am citit rezumatul): 50 de studii, 13.113 oameni; la convins, între caz și cifră nicio diferență, r = 0,016 (între −0,014 și 0,045). Zebregs și colab., Health Communication, 2015, 30:282–289, citit, 15 studii: cifra a mișcat ceva mai mult ce cred oamenii (d = 0,16), cazul ceva mai mult ce spun că vor face (d = 0,10, la limită). Freling și colab., Organizational Behavior and Human Decision Processes, 2020, 160:51–67 (am citit rezumatul): 61 de articole. Cazul convinge mai bine la pericole grave, la sănătate și când e vorba de tine; în rest, cifra.",
    signature: "„Procentul l-am uitat, dar faza cu fermoarul o știu și acum.”",
    recognize:
      "Întreabă pe cineva a doua zi ce i-a rămas din clip sau de pe pagină. Dacă povestește un om și o întâmplare și nu mai știe nicio cifră, ai văzut legea la lucru.",
    design:
      "Pune cazul lângă cifră, nu în locul ei: așa informația s-a ținut minte mult mai des. Pe pagina produsului: „Nota 4,7, din 212 recenzii”, iar imediat dedesubt o recenzie întreagă, cu ce a făcut omul cu produsul. Într-un clip, spune cifra, apoi arată un singur caz care seamănă cu ea. Într-un film lung, dă fiecărei idei mari un om și o întâmplare. Contează mai ales când omul compară mai multe produse sau se mai gândește până a doua zi: acolo s-a văzut diferența. Proba e a noastră: arată pagina la zece oameni și întreabă-i a doua zi ce țin minte.",
    refuse:
      "Nu alege cazul cel mai fericit când cifra spune altceva și nu inventa clientul. Un caz rar, bine povestit, rămâne în minte ca și cum ar fi regula. La un produs cu risc, arată și cifra.",
    limits:
      "Că rămâne în minte nu înseamnă că vinde: n-am găsit un test cu aceeași pagină, cu și fără poveste, la care să se fi numărat cumpărăturile. Produsele erau inventate, oamenii veneau de pe o platformă de sondaje, iar a doua zi e departe de o lună. În sinteza cea mare, studiile diferă foarte mult între ele; în cele opt articole în care povestea și explicația aveau același conținut, avantajul a fost la fel de mare, dar nesigur. De 22 de ori mai bine, cum se tot spune, n-a măsurat nimeni.",
    tags: ["storytelling", "anecdota", "graeber", "zebregs", "freling"],
    related: ["transport-narativ", "o-singura-fata", "primele-recenzii", "procente-nascocite"],
    protocols: [
      {
        cite: "Mar, Li, Nguyen & Ta, Psychonomic Bulletin & Review, 2021",
        n: "33.078 de oameni; 150 de rezultate din 37 de articole",
        result:
          "Textele spuse ca poveste s-au înțeles mai bine (0,48) și s-au ținut minte mai bine (0,72) decât cele care explică. La ținut minte lipsesc probabil studii fără efect.",
        status: "ține",
      },
      {
        cite: "Graeber, Roth & Zimmermann, Quarterly J. Economics, 2024",
        n: "933 de oameni, trei produse inventate",
        result:
          "După o zi, efectul cifrei asupra părerii scăzuse cu 73%, al poveștii cu 32%. Pe loc, cifra mișcase puțin mai mult. Când oamenii vedeau un singur produs, cele două au ținut aproape la fel.",
        status: "mic",
      },
      {
        cite: "Xu, Health Communication, 2023",
        n: "13.113 oameni, 50 de studii",
        result:
          "La convins, între un caz povestit și o cifră n-a ieșit nicio diferență (0,016). Cazul a fost mai bun doar la mesajele despre prevenirea bolilor.",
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
      "O cifră pare măsurată, iar numele unei universități sau al unui profesor îi ține loc de dovadă. Probabil de aceea e luată fără să fie căutată. Fiecare prezentare care o repetă devine apoi sursa următoarei.",
    substrate:
      "Nu s-a măsurat nimic, tocmai asta e descoperirea. S-au căutat sursele: articole vechi, cărți, baze de date și răspunsuri de la cei care spun că cifrele sunt ale lor.",
    evidence:
      "Letrud și Hernes, Cogent Education, 2018, 5:1518638 (am citit rezumatul): au găsit versiuni ale „piramidei învățării” vechi de peste 160 de ani și conchid că ea nu vine din cercetare. Masters, Medical Teacher, 2013, citit: 43 de articole și lucrări de educație medicală folosesc procentele, dar ele nu se potrivesc de la una la alta și nu duc la niciun studiu. Institutul american NTL spune că sunt ale lui, dar n-a putut arăta datele. Edgar Dale, căruia îi sunt puse în seamă, a desenat în 1946 un con fără niciun procent. Subramony și colab., Educational Technology, 2014 (am citit rezumatele a două articole): fiecare sursă dată drept cea adevărată s-a dovedit falsă la verificare, iar critici ale cifrelor se scriu cel puțin din 1971. „De 22 de ori”: o pagină a Universității Stanford o spune fără să arate vreun studiu, iar la bibliografie trece o carte a lui Jerome Bruner din 1986. Firma Anecdote, care se ocupă de povestitul în afaceri, a căutat sursa și a scris în 2015 că n-a găsit niciun studiu; nici noi, în decembrie 2026. Ce s-a măsurat: în 150 de rezultate, povestea trece de textul care explică cu cam jumătate de abatere standard (Mar și colab., 2021, vezi legea despre poveste și cifră).",
    signature: "„Cifra asta am auzit-o peste tot. Și cine a măsurat-o?”",
    recognize:
      "Procente din zece în zece sau un „de atâtea ori mai bine”, fără câți oameni, fără an și fără ce s-a întrebat. Cauți cifra și găsești sute de prezentări, dar niciun experiment.",
    design:
      "Spune ce s-a măsurat cu adevărat: „În zeci de studii, textele spuse ca poveste s-au înțeles și s-au ținut minte mai bine”. E la fel de ușor de spus și ține dacă te întreabă cineva. Cifrele inventate lasă-le afară din clip, din prezentare și de pe pagina cursului. Dacă vrei ca oamenii să rețină ceva, pune-i să răspundă la o întrebare; asta chiar ajută. Când găsești o cifră frumoasă pentru un film, cere-i trei lucruri: câți oameni, ce s-a măsurat, unde scrie. Dacă lipsește unul, spune ideea fără cifră. Regula celor trei întrebări e a noastră.",
    refuse:
      "Nu vinde un curs, un atelier sau un produs cu „reții 90% din ce faci”. E o promisiune pe care n-o poți dovedi, fiindcă n-a măsurat-o nimeni.",
    limits:
      "Că nu s-a găsit sursa nu dovedește că nu există, dar au căutat-o zeci de ani oameni care se ocupă cu asta. Fără dovadă e cifra, nu ideea: povestea, exercițiul și întrebările ajută memoria, doar că mai puțin și diferit de la caz la caz. La Letrud și Hernes și la Subramony am citit rezumatele. Pentru „de 22 de ori” avem căutarea noastră și a unei firme, nu un studiu.",
    tags: ["letrud", "subramony", "bruner", "aaker"],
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
        n: "nu e un experiment cu N citit aici. 43 de articole și lucrări de educație medicală care folosesc procentele",
        result:
          "Procentele nu se potrivesc între ele și nu duc la niciun studiu. Institutul care spune că sunt ale lui n-a putut arăta datele.",
        status: "contestat",
      },
      {
        cite: "Letrud & Hernes, Cogent Education, 2018",
        n: "nu e un experiment cu N citit aici. Versiuni ale piramidei din peste 160 de ani",
        result: "„10% din ce citești, 20% din ce auzi” nu vine din cercetare.",
        status: "contestat",
      },
      {
        cite: "„De 22 de ori mai ușor de ținut minte”, căutarea sursei, 2026",
        n: "nu e un experiment cu N citit aici. Niciun studiu găsit, nici de noi, nici de o firmă care se ocupă de povestitul în afaceri",
        result:
          "O pagină de universitate o repetă fără studiu și trece la bibliografie o carte din 1986.",
        status: "contestat",
      },
    ],
  },
  {
    id: "pestisorul-auriu",
    domain: "strategie",
    node: "acc",
    title: "Atenția n-are un număr fix: nici 8 secunde, nici 6 minute",
    kicker: "Guo, Kim & Rubin, Learning at Scale, 2014 · Parker et al., 2024 · Wu et al., 2018",
    summary:
      "Că oamenii sunt atenți 8 secunde, mai puțin decât un peștișor, n-a măsurat nimeni. Nici regula „filmul să aibă cel mult 6 minute” nu e sigură: la cursurile de pe internet, la o vizită oamenii se opreau cam pe la 6 minute, dar se întorceau des și continuau. Pe YouTube, dintr-un film mai lung se vede o parte mai mică, dar mai multe minute. Cât stă cineva depinde mult de ce primește.",
    mechanism:
      "Atenția se schimbă după treabă: același om trece în fugă pe lângă o reclamă și stă două ore la un film. Probabil socotește mereu dacă merită să rămână, iar când se oprește la jumătate nu înseamnă că a renunțat. Așa văd lucrurile cercetătorii întrebați; nu e o măsurătoare.",
    substrate:
      "Pentru cifra de 8 secunde nu există o măsurătoare. La filme s-a numărat, din calculatoarele cursurilor și de pe YouTube, cât a rulat fiecare. Asta nu spune cât de atent era omul.",
    evidence:
      "Cifra de 8 secunde a pornit dintr-un raport Microsoft Canada din 2015. Firma întrebase 2.000 de canadieni și urmărise activitatea creierului la 112 oameni, dar cifra era luată de pe un site, Statistic Brain. Un ziarist BBC (10 martie 2017, citit într-o copie universitară) a întrebat sursele trecute acolo: niciuna nu avea studiul. Nici peștișorul nu e uituc; pe el se studiază memoria. La un test de concentrare, adulții au ieșit cu timpul mai bine, nu mai prost, iar copiii la fel ca înainte: 21.291 de oameni din 32 de țări, 1990–2021 (Andrzejewski și colab., Personality and Individual Differences, 2024, am citit rezumatul). Guo, Kim și Rubin, conferința Learning at Scale, 2014, citit: 6,9 milioane de vizionări, 862 de filme, patru cursuri. Oricât de lung era filmul, timpul obișnuit la o vizită a fost de cel mult 6 minute; la cele de peste 9 minute, oamenii se opreau des înainte de jumătate. Parker, Bunch și Pike, Computers & Education, 2024, 222:105148 (am citit rezumatul): 3,1 milioane de vizionări la cursuri de științe biomedicale. Oamenii reveneau des la același film, iar cu toate vizitele adunate regula celor 6 minute nu se mai susține. Wu, Rizoiu și Xie, conferința ICWSM, 2018, citit: 5,3 milioane de filme de pe YouTube, trimise pe Twitter în 2016. Cu cât filmul e mai lung, cu atât se vede o parte mai mică din el, dar, pe grafic, mai multe minute. Două filme de vreo 5 minute: unul văzut 70%, altul 21%. Rey și colab., Educational Psychology Review, 2019 (am citit rezumatul): 56 de cercetări; lecția tăiată în bucăți cu rost, cu pauză între ele, s-a înțeles și s-a ținut minte mai bine.",
    signature: "„M-am oprit la jumătate, dar m-am întors seara.”",
    recognize:
      "Întrebi cât de lung să fie clipul și ți se răspunde „lumea nu mai are răbdare, fă-l de 15 secunde”, fără să ți se arate de unde. Sau judeci un film lung după prima vizită, fără să vezi câți se întorc.",
    design:
      "Uită-te la graficul tău: în ce secundă pleacă oamenii și ce se întâmplă acolo. La filmele lungi urmărește minutele văzute, nu doar procentul, care scade oricum cu lungimea, și compară-le cu altele la fel de lungi. La un clip de un minut, spune din primele secunde ce primește omul și scoate ce nu duce acolo. Un film de 20 de minute împarte-l în capitole cu titlu, fiecare cu o idee întreagă, ca omul să se poată opri și întoarce. Pe pagina produsului, mai bine trei filme scurte, câte unul pentru o întrebare („cum se montează”, „cum se spală”, „cât e de mare”), decât unul lung. Pentru clipuri și pagini, sfaturile sunt ale noastre.",
    refuse:
      "Nu ascunde o condiție sau un risc pe motiv că „oricum nu mai citește nimeni”. Și nu da mai departe cifra cu peștișorul: n-are nicio dovadă.",
    limits:
      "La cursuri erau mulți oameni care voiau o diplomă, iar la Guo filmele scurte puteau fi și mai bine gândite: e o observație, nu un test. Că un film rulează nu înseamnă că se uită cineva la el. Despre clipurile de sub un minut și despre filmele de pe paginile de magazin n-am găsit un studiu la fel de mare. Scurt rămâne bun când ai puțin de spus.",
    tags: ["lungime", "goldfish", "guo", "parker", "edx", "mooc"],
    related: [
      "procente-nascocite",
      "ovsiankina",
      "viteza-bucuriei",
      "inca-unul",
      "clipuri-si-atentie",
      "clipuri-legate",
    ],
    protocols: [
      {
        cite: "Microsoft Canada, „Attention Spans”, 2015",
        n: "nu e un experiment cu N citit aici. Firma a întrebat 2.000 de canadieni și a urmărit 112 în laborator, dar cifra de 8 secunde nu vine de la ei",
        result:
          "Cifra e luată de pe un site, iar sursele trecute acolo n-au putut arăta niciun studiu. Despre peștișori se știe că învață și țin minte.",
        status: "contestat",
      },
      {
        cite: "Guo, Kim & Rubin, Learning at Scale, 2014",
        n: "6,9 milioane de vizionări, 127.839 de cursanți, 862 de filme",
        result:
          "Oricât de lung era filmul, timpul obișnuit petrecut la o vizită a fost de cel mult 6 minute. E o observație pe patru cursuri, nu un test.",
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
    title: "Poveștile în care lucrurile se întorc mai des plac ceva mai mult",
    kicker:
      "Knight, Rocklage & Bart, Science Advances, 2024 · Berger, Kim & Meyer, J. Consumer Research, 2021",
    summary:
      "Filmele, serialele și romanele în care lucrurile se întorc mai des din bine în rău și înapoi au primit note ceva mai bune sau au fost descărcate mai mult. Când aceleași scene, bune și rele, au fost puse pe rând în loc de grămadă, povestea a plăcut mai mult. Câștigul e mic, iar la documentare n-a fost sigur. Articolele științifice care săreau de la o idee la alta au fost însă citate mai rar.",
    mechanism:
      "Cât timp totul merge la fel, omul știe ce urmează. Când se întoarce, probabil vrea să afle cum iese. În experimente, povestea cu scenele amestecate a părut mai palpitantă, iar asta a explicat de ce a plăcut mai mult. La o explicație, fiecare salt îl pune pe cititor să lege singur ideile, iar asta probabil obosește.",
    substrate:
      "Nu a fost scanat nimeni. Un program a socotit, din cuvinte, când trece povestea din bine în rău, iar rezultatul a fost pus lângă note, descărcări și bani strânși. În experimente, oamenii au citit scene și au spus cât le-au plăcut.",
    evidence:
      "Knight, Rocklage și Bart, Science Advances, 2024, 10:eadl2013, citit: 3.713 filme, 19.339 de episoade, 8.663 de romane și 1.133 de cereri de ajutor de pe GoFundMe. Cu aproape trei întoarceri în plus (un film are în medie vreo 14, numărate de un program), un film avea cu 0,17 stele din 10 mai mult; după ce scoteau bugetul, genul, anul și altele, cu 0,09. Între episoadele aceluiași serial, cu 0,02. Romanele au fost descărcate mai des, iar cererile de ajutor și-au atins mai des ținta. Un număr de la care sunt prea multe n-au găsit, dar au văzut doar povești ajunse la public. Berger, Kim și Meyer, Journal of Consumer Research, 2021, 48:235–250, citit: peste 4.000 de filme și 32.085 de articole de pe internet, aceeași direcție; cel mai mult la thrillere, nesigur la documentare. Experimentul: 142 de oameni au citit aceleași patru scene, două bune și două rele. Puse pe rând au plăcut mai mult decât grupate, 4,0 față de 3,4 din 7; a ieșit la fel în încă trei probe mici; într-a cincea, doar la cei care caută senzații. Ghasemi, Astvansh și Sepehri, Journal of the Academy of Marketing Science, 2026, 54:1080–1100 (am citit rezumatul): la 33.598 de podcasturi și 3.381 de discursuri TED, cu cât emoția urca și cobora mai des, cu atât publicul a reacționat mai mult, mai ales la ce se înțelege ușor. Toubia, Berger și Eliashberg, PNAS, 2021, 118:e2011695118, citit: la 29.300 de articole științifice, saltul repede de la o idee la alta a mers cu vreo 12% mai puține citări, iar întoarcerea la aceleași idei, cu vreo 7% mai multe.",
    signature: "„Credeam că s-a rezolvat. Și atunci s-a stricat iar.”",
    recognize:
      "Scrie firul pe hârtie și pune plus sau minus la fiecare scenă. Dacă ai cinci plusuri la rând, acolo povestea stă pe loc.",
    design:
      "Unde ai multe plusuri sau multe minusuri la rând, mută o scenă, taie sau spune ce a mers prost. La un film de 20 de minute fă asta pentru fiecare capitol. La un clip de un minut ajung una până la trei întoarceri mici, adevărate și legate între ele: „Am crezut că e de la baterie. Nu era.” Pe pagina „Despre noi”, spune și ce n-a ieșit din prima, dacă așa a fost. Când explici ceva, mergi pas cu pas și întoarce-te la ideea principală. Pentru clipuri scurte, pagini și explicații, sfaturile sunt ale noastre; s-au măsurat filme, romane, podcasturi și articole.",
    refuse:
      "Nu inventa un necaz, un faliment sau o boală ca să ai o răsturnare. Dacă dai povestea drept adevărată, adevărate trebuie să fie și întorsăturile.",
    limits:
      "Câștigul e mic la filme și foarte mic la episoade. Experimentele citite sunt ale unei singure echipe, cu puțini oameni și cu scene scrise, nu filmate. În rest sunt legături: cine scrie bine face multe lucruri deodată. S-a măsurat mai ales cât place povestea, nu cât se uită omul și nici cât cumpără. Programul citește cuvinte, nu imagini.",
    tags: ["peripetie", "rasturnare", "knight", "rocklage", "toubia", "imdb", "gofundme"],
    related: [
      "transport-narativ",
      "viteza-bucuriei",
      "dar-asa-ca",
      "deznodamant-dezvaluit",
      "suspans-vazut",
    ],
    protocols: [
      {
        cite: "Knight, Rocklage & Bart, Science Advances, 2024",
        n: "3.713 filme, 19.339 de episoade, 8.663 de romane, 1.133 de cereri de ajutor",
        result:
          "Mai multe răsturnări au mers cu note puțin mai bune (0,09 stele din 10 la filme, după socoteala cu buget și gen), mai multe descărcări și mai multe ținte atinse. O legătură, nu o cauză.",
        status: "mic",
      },
      {
        cite: "Berger, Kim & Meyer, Journal of Consumer Research, 2021",
        n: "peste 4.000 de filme, 32.085 de articole; 142 de oameni în experimentul principal",
        result:
          "Aceleași patru scene au plăcut mai mult când cele bune și cele rele veneau pe rând (4,0 din 7) decât grupate (3,4). La filme și articole, aceeași direcție.",
        status: "mic",
      },
      {
        cite: "Ghasemi, Astvansh & Sepehri, J. Academy of Marketing Science, 2026",
        n: "33.598 de podcasturi și 3.381 de discursuri TED",
        result:
          "Cu cât emoția urca și cobora mai des, cu atât publicul a reacționat mai mult, mai ales la ce se înțelege ușor. Rezumatul nu dă mărimea.",
        status: "mic",
      },
    ],
  },
  {
    id: "deznodamant-dezvaluit",
    domain: "strategie",
    node: "str",
    title: "Finalul spus dinainte nu strică mult povestea, dar nici n-o ajută",
    kicker:
      "Leavitt & Christenfeld, Psychological Science, 2011 · Johnson & Rosenbaum, 2015 · Daniel & Katz, 2019",
    summary:
      "Poveștile cu finalul spus dinainte au plăcut, în aproape toate studiile, la fel sau ceva mai puțin. Cel celebru, din 2011, găsise pe dos, dar nicio altă echipă n-a mai obținut câștigul. Pare să conteze ce dezvălui: la un film scurt, finalul spus n-a schimbat plăcerea, drumul până la el a scăzut-o. Deci poți arăta rezultatul la început, dacă păstrezi pentru mai târziu cum ajungi la el.",
    mechanism:
      "Cine știe finalul urmărește mai ușor firul, dar pierde întrebarea „ce se întâmplă?”. Probabil cele două trag în părți opuse și de aceea diferențele ies mici. Când toată distracția e surpriza de la capăt, întrebarea cântărește mai mult.",
    substrate:
      "Nu a fost scanat nimeni. Oamenii au citit povestiri sau au văzut filme și au dat note. La filmele de cinema s-au pus alături recenzii și încasări.",
    evidence:
      "Leavitt și Christenfeld, Psychological Science, 2011, 22:1152–1154 (am citit începutul și două prezentări ale articolului): 819 oameni, 12 povestiri. Cu finalul spus într-un paragraf dinainte, au plăcut mai mult; cu finalul scris chiar în povestire, n-a contat. Johnson și Rosenbaum, Communication Research, 2015 (am citit rezumatul), 412 oameni: pe dos, cele cu finalul neștiut au plăcut mai mult și au fost mai palpitante. Levine și Raines, Scientific Study of Literature, 2025, 14:27–44, citit: 326 de studenți, trei povestiri, nicio diferență sigură. Ei trec în revistă și restul: câștigul din 2011 nu l-a mai obținut nicio altă echipă. La filme: Daniel și Katz, Psychological Reports, 2019, 122:1794–1807, citit ca manuscris: 430 de studenți, episoade întregi de televiziune; cu finalul spus, nota a scăzut de la 62 la 59 din 100. Yan și Tsang, Journal of Consumer Psychology, 2016 (am citit rezumatul și ce spun Levine și Raines despre el): un film scurt, cu suspans; finalul spus n-a schimbat plăcerea, drumul spus a scăzut-o. Johnson și Rosenbaum, Media Psychology, 2018 (am citit rezumatul): la fragmente de film și de serial, efecte mici. Ryoo, Wang și Lu, Journal of Marketing, 2021, 85:70–88 (am citit rezumatul): la filme din SUA, cu cât recenziile dezvăluie mai mult, cu atât încasările sunt puțin mai mari (vreo 0,6% la 10% în plus). E un calcul din date, nu o tragere la sorți.",
    signature: "„Știam cum se termină și tot am vrut să văd cum ajung acolo.”",
    recognize:
      "Clipul începe cu prăjitura gata, cu peretele zugrăvit sau cu „am vândut tot în trei zile”, apoi se întoarce la început.",
    design:
      "Poți arăta rezultatul în primele secunde: prăjitura gata, peretele zugrăvit, apoi cum s-a făcut. Nu povesti dinainte și drumul: la filmul scurt din studiu, asta a stricat plăcerea. La un film lung, titlul poate spune ce s-a întâmplat și lăsa deschis cum. Pe pagina produsului și în reclamă pune rezultatul sus: la o privire scurtă, ce e limpede place mai mult decât ghicitoarea. Dacă tot farmecul e surpriza, păstreaz-o și n-o da de gol în titlu sau pe copertă. Proba, gândită de noi: același clip cu două începuturi, unul cu rezultatul și unul fără, în aceeași săptămână. Compară câți ajung la capăt, nu câte aprecieri strâng.",
    refuse:
      "Nu promite o surpriză pe care ai dat-o deja de gol sau care nu vine. Și spune-le oamenilor înainte să povestești finalul filmului sau al cărții altcuiva.",
    limits:
      "Studiile se contrazic, iar diferențele sunt mici. Cele mai multe sunt cu povestiri scurte, la care oamenii au dat o notă imediat după citit. Partea cu drumul spus dinainte vine dintr-un singur experiment, pe care îl știm din rezumat. Nimeni n-a măsurat aici cât se uită omul la un clip și nici dacă cumpără.",
    tags: ["spoiler", "deznodamant", "leavitt", "christenfeld", "rosenbaum"],
    related: ["rasturnari", "gol-curiozitate", "o-privire", "titluri-vagi", "suspans-vazut"],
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
        cite: "Daniel & Katz, Psychological Reports, 2019",
        n: "430 de studenți, câte două episoade întregi de televiziune",
        result:
          "Cu finalul spus dinainte, episoadele au plăcut ceva mai puțin: 59 față de 62 din 100. La povestiri scurte, aceeași echipă n-a găsit nicio diferență.",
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
      "Întrebarea scoate la suprafață ce știe omul deja, iar răspunsul are unde să se prindă. În clase, probabil asta a contat, nu o atenție mai mare: cei întrebați n-au urmărit mai mult din film, iar cei care nimereau răspunsul au câștigat mai mult decât cei care greșeau. Sinteza cea mare înclină totuși spre atenție, deci nu e lămurit.",
    substrate:
      "Nu a fost scanat nimeni. S-au numărat răspunsurile bune la teste, iar în clase și cât a rulat filmul.",
    evidence:
      "St. Hilaire, Chan și Ahn, Psychonomic Bulletin & Review, 2024, 31:411–441 (am citit rezumatul), sinteză cu planul scris dinainte: la ce s-a întrebat, g = 0,54 (97 de rezultate); la restul materialului, 0,04 (91 de rezultate), adică nimic. Motz și colab., Journal of Educational Psychology, 2026, 118:153–175, citit ca manuscris: 1.571 de elevi și studenți din 30 de clase au primit ca temă două filme de cel mult cinci minute. Înaintea unuia, ales la întâmplare, au avut întrebări cu variante, fără răspunsuri. La un test de mai târziu, în medie după vreo 12 zile, au primit chiar întrebările acelea și altele la fel despre celălalt film: 73,7% răspunsuri bune, față de 68,8%. Dar cu întrebări n-au pornit filmul 21,6%, fără ele 16,5%. Înaintea lor, la ore de 50–100 de minute, două din trei studii făcute în clase adevărate nu găsiseră un câștig sigur, scriu autorii. Keller și colab., npj Science of Learning, 2024, citit: 239 de oameni, trei variante. Un fapt fără legătură, citit între întrebare și răspuns sau imediat după răspuns, s-a ținut minte mai prost când întrebarea îi făcea foarte curioși, cu 4–5 puncte din 100. Cu fețe, altă echipă a găsit invers, un mic câștig, dar numai imediat după întrebare (Murphy și colab., Learning & Memory, 2021, 61 și 32 de oameni).",
    signature: "„Am zis 40. Erau 140. Acum nu mai uit.”",
    recognize:
      "Cineva te întreabă „Cât crezi că ține?” și tace o clipă înainte să-ți spună. A doua zi știi cifra.",
    design:
      "În clip, pune întrebarea exact despre lucrul pe care vrei să-l țină minte, lasă două secunde, apoi răspunde: „Câte spălări crezi că duce? Zi un număr.” Ține prețul și orice alt lucru important departe de momentul ăsta: ce e lipit de întrebare sau de răspuns se poate pierde. Într-un film de 20 de minute, dă fiecărui capitol întrebarea lui, cu două-trei variante, în loc să le pui pe toate la început. Fă-o destul de ușoară cât să ghicească și cine nu știe nimic. Merge și într-un e-mail sau pe pagina produsului: întrebarea sus, cifra imediat dedesubt. Studiile sunt despre lecții; reclamele, capitolele și cele două secunde sunt presupunerea noastră.",
    refuse:
      "Nu pune o întrebare la care nu răspunzi și nu face un test doar ca să strângi date despre oameni.",
    limits:
      "Ajută doar pentru ce ai întrebat, deci alege bine întrebarea. În clase, testul a folosit aceleași întrebări, deci o parte din câștig poate veni din faptul că elevii le mai văzuseră. Tot acolo filmul era temă; pe telefon se pleacă mai ușor, iar o întrebare grea poate goni oameni. În 5 din cele 30 de clase n-a ieșit așa, poate și din întâmplare. S-au măsurat răspunsuri la teste, nu cumpărături.",
    tags: ["quiz", "hilaire", "motz", "manyclasses", "keller"],
    related: [
      "protocol-testare",
      "protocol-generare",
      "gol-curiozitate",
      "emoji-si-hashtag",
      "anecdota-si-procentul",
      "pana-ghiceste",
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
          "Lângă o întrebare care stârnea curiozitatea, un fapt fără legătură cu ea s-a ținut minte mai prost, cu 4–5 puncte din 100.",
        status: "mic",
      },
    ],
  },
  {
    id: "amanuntul-savuros",
    domain: "strategie",
    node: "pfc",
    title: "Amănuntul savuros, dar pe lângă subiect, scade puțin ce se înțelege",
    kicker: "Cheng et al., Educational Psychology Review, 2026 · Sundararajan & Adesope, 2020",
    summary:
      "Când o explicație primește amănunte interesante, dar fără legătură cu ideea, oamenii înțeleg și țin minte puțin mai prost ideea. S-a văzut în zeci de studii, iar cea mai nouă sinteză găsește un efect mic. A stricat mai ales ce rămâne tot timpul pe ecran, nu ce trece. E vorba de amănuntul care nu duce nicăieri, nu de exemplul care arată chiar ideea.",
    mechanism:
      "Amănuntul cere și el loc în minte, iar ce e savuros îl ia primul. În studiile adunate, pierderea a mers mai ales împreună cu efortul în plus pe care îl simțeau oamenii. E explicația cea mai probabilă, nu singura.",
    substrate:
      "Nu e un scaner. S-au dat teste despre ce au înțeles și ce țin minte oamenii după o lecție. Nu s-a măsurat cât stau la un film și nici ce cumpără.",
    evidence:
      "Cheng și colab., Educational Psychology Review, 2026, 38:28 (am citit rezumatul și comunicatul): 177 de rezultate din 50 de studii, 20.883 de elevi și studenți, g = −0,16; la înțeles −0,19, la ținut minte −0,17, la folosit ideea în alt loc −0,12. Cu alte cuvinte, cineva obișnuit din grupul cu amănunte ar întrece vreo 44 din 100 dintre ceilalți, nu 50 (socoteala noastră). Sundararajan și Adesope, aceeași revistă, 2020, 32:707–734 (am citit rezumatul, comunicatul și cifrele preluate de Noetel și colab., Review of Educational Research, 2022): 58 de studii, peste 7.500 de oameni; fără amănunte pe lângă subiect s-a învățat mai bine, g = 0,33. Când amănuntul stătea tot timpul pe ecran, 0,43; când trecea, 0,12, nesigur. Rey, Educational Research Review, 2012 (am citit rezumatul): 39 de comparații, aceeași direcție, de la mic la mijlociu. Ibrahim și colab., Learning, Media and Technology, 2012 (am citit rezumatul): un film despre insecte împărțit în bucăți, cu semne și curățat de balast a fost înțeles mai bine decât originalul; s-au schimbat însă trei lucruri deodată.",
    signature: "„Țin minte faza cu pisica. Dar despre ce era clipul?”",
    recognize:
      "Întreabă pe cineva „Despre ce a fost?”. Dacă îți povestește gluma sau curiozitatea, nu ideea, amănuntul a câștigat.",
    design:
      "Leagă gluma, curiozitatea sau povestea chiar de idee: atunci lucrează pentru tine. La fiecare, întreabă: dacă o scot, se mai înțelege ideea la fel? Dacă da, leag-o sau mut-o în descriere ori în alt clip. O glumă scurtă, care trece, strică mai puțin decât un decor amuzant care se mișcă tot timpul lângă explicație. La un clip de un minut, o singură idee și numai amănunte care o arată. Pe pagina produsului, ține povestea firmei departe de „cum se folosește”. Un amănunt poate totuși să-l facă pe om să rămână; asta nu s-a măsurat aici. Întrebarea de control și exemplele sunt ale noastre.",
    refuse:
      "Nu arunca un amănunt spectaculos exact când ajungi la partea slabă a ofertei, ca să treacă neobservată.",
    limits:
      "Efectul e mic și diferă de la un studiu la altul; sinteza din 2020 îl vedea cam de două ori mai mare. Sunt lecții, nu reclame. S-a măsurat ce se înțelege, nu ce place: un amănunt savuros poate ține omul la film și, în același timp, să-i ia din idee. Am citit rezumatele, nu articolele întregi.",
    tags: ["digresiune", "sundararajan", "adesope", "cheng"],
    related: ["incarcare-cognitiva", "gluma-si-produsul", "momeala-sexuala", "fraza-dublata"],
    protocols: [
      {
        cite: "Cheng et al., Educational Psychology Review, 2026",
        n: "20.883 de elevi și studenți, 50 de studii",
        result:
          "Cu amănunte interesante, dar pe lângă, ideea s-a înțeles (−0,19) și s-a ținut minte (−0,17) puțin mai prost.",
        status: "mic",
      },
      {
        cite: "Sundararajan & Adesope, Educational Psychology Review, 2020",
        n: "peste 7.500 de elevi și studenți, 58 de studii",
        result:
          "Fără amănunte pe lângă subiect s-a învățat mai bine (0,33). Au stricat mai ales cele care stăteau tot timpul pe ecran.",
        status: "mic",
      },
      {
        cite: "Rey, Educational Research Review, 2012",
        n: "39 de comparații",
        result: "Aceeași direcție, cu un efect de la mic la mijlociu.",
        status: "mic",
      },
    ],
  },
  {
    id: "fraza-dublata",
    domain: "strategie",
    node: "acc",
    title: "Textul de pe ecran ajută vorbele, dar ia din ce se vede",
    kicker:
      "Adesope & Nesbit, Journal of Educational Psychology, 2012 · Brasel & Gips, J. Academy of Marketing Science, 2014",
    summary:
      "Când cuvintele rostite apar și pe ecran, oamenii țin minte mai bine ce s-a spus și mai prost ce s-a arătat. La reclame TV, subtitrarea a făcut marca mai ținută minte, iar una scurtată a mers aproape la fel de bine. Când imaginea e cea care explică, textul în plus poate strica înțelegerea; acolo ajung două-trei cuvinte, lângă lucrul arătat.",
    mechanism:
      "Ochiul nu poate citi o frază și urmări o imagine în aceeași secundă, așa că pierde din una dintre ele. La o reclamă, subtitrarea a luat cam un sfert din timpul de privit. Două-trei cuvinte se citesc dintr-o privire și arată ce contează. E explicația probabilă, dată de autori.",
    substrate:
      "Nu e un scaner al creierului. La reclame, unora li s-a urmărit privirea, iar ceilalți au spus ce mărci și ce amănunte țin minte. La lecții s-au dat teste despre ce s-a înțeles.",
    evidence:
      "Adesope și Nesbit, Journal of Educational Psychology, 2012, 104:250–263 (am citit rezumatul, iar mărimea efectelor la Noetel și colab., Review of Educational Research, 2022): 57 de studii, mai ales cu studenți. Textul adăugat la voce a ajutat puțin (g = 0,29), mai ales când nu era imagine; vocea adăugată la text, deloc. Cuvintele-cheie au mers mai bine decât textul întreg. Brasel și Gips, Journal of the Academy of Marketing Science, 2014, 42:322–336, citit: reclame TV văzute de studenți în limba lor. Cu subtitrare, marca a fost ținută minte de 65% față de 31% la o reclamă și de 52% față de 25% la alta (63 de oameni). Alți 61 au văzut șapte reclame: și-au amintit 3,9 mărci cu subtitrarea întreagă, 3,5 cu una scurtată, 2,5 fără. Amănuntele văzute, mai prost: 5,7 și 6,1 din 14, față de 7,1 fără text. Când marca era doar pe siglă, nu și rostită, subtitrarea a stricat. Mayer, Heiser și Lonn, Journal of Educational Psychology, 2001, 93:187–198 (am citit rezumatul): la un desen animat explicat cu voce, textul pus pe ecran a scăzut și memoria, și înțelegerea, chiar când doar rezuma. Mayer și Johnson, aceeași revistă, 2008, 100:380–386 (am citit rezumatul): două-trei cuvinte puse chiar lângă partea potrivită a desenului au ajutat memoria (d = 0,47 și 0,70), dar nu și folosirea ideii în alt loc. Gernsbacher, Policy Insights from the Behavioral and Brain Sciences, 2015, citit: peste o sută de studii; subtitrarea ajută mai ales pe cine nu aude bine, învață să citească sau nu stăpânește limba. Szarkowska și colab., PLOS ONE, 2024, citit pe bucăți: 161 de oameni din trei țări au văzut clipuri cu subtitrare, cu și fără sunet. Fără sunet au înțeles puțin mai slab (77,7 față de 81,3%), dar cu mai mult efort, și le-a plăcut mai puțin (4,47 față de 5,52 din 7).",
    signature: "„Citeam ce scria și am pierdut ce arăta.”",
    recognize:
      "Pe ecran e aceeași frază pe care o auzi, iar lângă ea se mișcă ceva important. La final știi textul, dar nu și ce s-a arătat.",
    design:
      "Când vrei să rămână vorbele și marca, pune subtitrare, jos, pe rânduri scurte, și rostește numele mărcii: ce nu se aude nu ajunge în subtitrare. La clipul vertical, un singur rând când contează ce se vede: pe două rânduri, ochii stau mai mult pe text, chiar la același număr de semne. Când imaginea e cea care convinge, lasă pe ecran doar două-trei cuvinte, lângă lucrul despre care vorbești și în clipa în care îl spui: „cusătură dublă”, chiar lângă cusătură. Nu pune și subtitrare, și încă un text cu aceeași frază. Într-un film lung cu planșe, nu citi planșa: lasă pe ea termenul și desenul, restul spune-l. Pentru cine se uită fără sunet, subtitrarea duce tot mesajul, deci n-o scoate. Locul subtitrării, sfatul cu un singur text și exemplul sunt ale noastre.",
    refuse:
      "Nu pune pe ecran, mărunt și în fugă, o condiție pe care vocea n-o spune sau o spune altfel.",
    limits:
      "S-a măsurat memoria, nu vânzarea. Reclamele erau la televizor, văzute de grupuri mici de studenți; restul sunt lecții scurte. Pe clip vertical am găsit un singur studiu, despre unde se uită oamenii, nu despre memorie sau vânzare. La o reclamă deja plină de imagini și de vorbe, subtitrarea n-a mai ajutat și a plăcut mai puțin. Numărul de două-trei cuvinte vine dintr-un singur articol.",
    tags: ["subtitrari", "redundanta", "adesope", "nesbit", "mayer", "gernsbacher", "brasel"],
    related: ["semnalizare-vizuala", "incarcare-cognitiva", "text-mediu", "amanuntul-savuros"],
    protocols: [
      {
        cite: "Adesope & Nesbit, Journal of Educational Psychology, 2012",
        n: "57 de studii, mai ales cu studenți",
        result:
          "Textul adăugat la voce a ajutat puțin (0,29), mai ales când nu era imagine. Cuvintele-cheie au mers mai bine decât textul întreg.",
        status: "mic",
      },
      {
        cite: "Brasel & Gips, J. Academy of Marketing Science, 2014",
        n: "63 de studenți în primul test, 61 în cel cu subtitrare scurtată",
        result:
          "Din șapte reclame, oamenii și-au amintit 3,9 mărci cu subtitrarea întreagă, 3,5 cu una scurtată și 2,5 fără. Ce se vedea în reclame s-a ținut minte mai prost.",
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
      "Schneider et al., Educational Research Review, 2018 · Alpizar, Adesope & Wong, 2020 · Richter et al., 2016",
    summary:
      "Un titlu, o parte colorată sau o săgeată care arată ce contează îi ajută pe oameni să înțeleagă și să țină minte mai bine o explicație cu imagini. Au găsit asta trei sinteze, cea mai mare din 103 studii. Cel mai sigur au mers titlurile și culoarea; cercul de lumină n-a ajutat sigur, iar la semnele care clipeau a ieșit pe dos. Două sinteze spun că ajută mai ales pe cine știe puțin; a treia, pe toți.",
    mechanism:
      "Cine nu cunoaște lucrul nu știe unde să se uite, iar imaginea trece până găsește. Semnul îi scurtează probabil căutarea. Când li s-a urmărit privirea, oamenii s-au uitat mai mult la locul arătat.",
    substrate:
      "Nu e un scaner al creierului. Oamenii au primit lecții cu și fără semne, apoi teste despre ce au înțeles și ce țin minte; în unele studii li s-a urmărit și privirea.",
    evidence:
      "Schneider, Beege, Nebel și Rey, Educational Research Review, 2018, 23:1–24 (am citit prezentarea ei, făcută de Clearing House, de la Universitatea Tehnică din München): 103 studii, 12.201 oameni. La ținut minte g = 0,53, la folosit ideea în alt loc 0,33. În texte au mers cel mai bine titlurile și cuvintele îngroșate (0,71). În imagini, culoarea a ajutat la amândouă (0,44 și 0,39), săgeata sigur doar la ținut minte (0,33), cercul de lumină nesigur; la semnele care clipeau a ieșit pe dos, dar din numai trei comparații. Au câștigat și cei care știau mult. Alpizar, Adesope și Wong, Educational Technology Research and Development, 2020, 68:2095–2119 (am citit rezumatul): 29 de experimente, 2.726 de oameni, d = 0,38; câștigul s-a văzut și în studiile făcute cu grijă. Adică cineva obișnuit din grupul cu semne ar întrece vreo 65 din 100 dintre ceilalți (socoteala noastră). Richter, Scheiter și Eitel, Educational Research Review, 2016, 17:19–36 (am citit rezumatul): 27 de studii, 2.464 de oameni, semne care leagă textul de imagine; după corecturi, r = 0,17 (între 0,11 și 0,22), mai ales la cei care știau puțin. Aceeași echipă, Journal of Educational Psychology, 2018 (am citit rezumatul): într-un manual digital de clasa a opta, semnele în plus i-au ajutat pe elevii care știau puțin și i-au încurcat pe cei care știau mult. Un lucru înrudit: eticheta pusă lângă piesă, nu într-o legendă, a ajutat și ea (g = 0,63, 58 de comparații; Schroeder și Cenkci, 2018, cifră luată din sinteza lui Noetel și colab., Review of Educational Research, 2022, citită pe secțiuni).",
    signature: "„A, aia e! Nu știam la ce să mă uit.”",
    recognize:
      "Vocea spune „aici”, iar pe ecran se colorează o parte, apare o săgeată sau imaginea se apropie. Fără semn, te trezești căutând cu ochii.",
    design:
      "În clip, când numești o piesă, arat-o în aceeași secundă: colorează doar partea ei, pune o săgeată, arat-o cu degetul sau mărește imaginea. Apoi ia semnul de acolo și nu-l face să clipească. Pe pagina produsului, la pozele de după prima, scrie numele părții chiar lângă ea; dacă nu încape, pune 1, 2, 3 și aceleași numere în text. Într-un film lung, spune „sunt trei motive” și scrie-l pe fiecare când ajungi la el. Un singur semn odată: dacă totul e încercuit, nimic nu mai e. Exemplele și sfatul cu un singur semn sunt ale noastre.",
    refuse:
      "Nu desena un buton, un semn de pornire sau o săgeată care pare că se apasă și nu face nimic. Și nu încercui ceva ca să muți ochii de pe un defect.",
    limits:
      "Sunt lecții cu imagini, nu reclame: s-a măsurat ce înțeleg oamenii, nu ce cumpără. Cele trei sinteze au probabil și studii comune, deci nu sunt trei dovezi separate, iar noi am citit rezumate și o prezentare. Dacă semnele îi ajută sau îi încurcă pe cei pricepuți, nu cad de acord. Pe o imagine simplă, cu un singur produs, un semn probabil nu aduce nimic.",
    tags: ["semnalizare", "evidentiere", "alpizar", "richter", "infografic"],
    related: [
      "fraza-dublata",
      "marime-si-centru",
      "restorff",
      "incarcare-cognitiva",
      "maini-care-arata",
    ],
    protocols: [
      {
        cite: "Schneider, Beege, Nebel & Rey, Educational Research Review, 2018",
        n: "12.201 oameni, 103 studii",
        result:
          "Cu semne care arată ce contează, oamenii au ținut minte mai bine (0,53) și au folosit mai bine ideea în alt loc (0,33). În imagini, cel mai sigur a mers culoarea.",
        status: "ține",
      },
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
      "După ce ai învățat un lucru, propria ta experiență nu-ți mai spune unde se încurcă un începător. Într-un studiu cu patru experimente, oamenii greșeau nu fiindcă se luau prea mult după ei, ci fiindcă nu mai aveau alte semne despre ceilalți. Poate de aceea nu ajunge să-ți spui „mă pun eu în locul lui”: în experimentul lui Hinds, trucurile de corectare n-au schimbat mare lucru.",
    substrate:
      "Nu a fost scanat nimeni. S-au comparat ghicirile oamenilor cu rezultatele adevărate și s-a măsurat cât de greu se citesc niște texte.",
    evidence:
      "Warren, Farmer, Gu și Warren, Journal of Marketing, 2021, 85:42–57 (am citit rezumatul): două experimente și 1.640 de articole. Cine știa mai multe despre un studiu l-a descris mai abstract, cu mai mulți termeni și mai impersonal. Articolele scrise așa s-au înțeles mai greu și au fost citate mai rar; partea cu citările e o legătură. Hinds, Journal of Experimental Psychology: Applied, 1999, 5:205–221 (am citit rezumatul): cei mai pricepuți au ghicit cel mai prost cât le ia începătorilor o treabă; cei cu experiență mijlocie par să ghicească mai bine. Tullis și Feder, Memory & Cognition, 2023, 51:1214–1234, citit: 131 de studenți, 40 de întrebări de cultură generală la care răspund bine, în medie, 44% dintre oameni. Studenții ghiceau 53%, iar după ce au învățat răspunsurile, 57%. În al doilea experiment, cu alți 131, la întrebările al căror răspuns nu li s-a arătat părerea n-a mai urcat sigur. Ryskin și Brown-Schmidt, PLOS ONE, 2014, e92406, citit: șapte experimente, 3.074 de oameni, o poveste cu o vioară mutată dintr-o cutie în alta. Efectul a ieșit, dar sub jumătate față de studiul vechi (d = 0,20 în loc de 0,47). Experimentul cu melodii bătute cu degetul în masă, povestit peste tot, vine dintr-o teză din 1990 pe care n-am putut-o deschide, deci nu ne bazăm pe el.",
    signature: "„Dar e evident!” „Pentru tine.”",
    recognize:
      "Îți citești textul și totul pare limpede. Dă-l cuiva din afară și numără de câte ori întreabă „adică?”.",
    design:
      "Arată reclama, pagina sau începutul filmului unui om care nu știe produsul și cere-i să spună ce vinzi și ce are de făcut. Nu-i explica nimic; ascultă unde se împiedică. Dă textul la verificat și cuiva nou în echipă, nu doar celui mai priceput. Pe pagina produsului, scrie întâi întrebările pe care le primești de la clienți și răspunde cu vorbele lor. La un film lung, fă lista termenilor pe care îi spui fără să-i explici. Proba cu omul din afară și listele sunt ideile noastre.",
    refuse:
      "Nu profita de ce nu știe clientul ca să-i vinzi ce nu-i trebuie. Dacă vezi că n-a înțeles, spune-i.",
    limits:
      "În testele făcute cu mulți oameni, efectul e mic. Sunt studenți, cercetători și întrebări de cultură generală, nu clienți și magazine. La Warren și la Hinds am citit rezumatele. Un cunoscător poate vrea tocmai termenul exact, deci contează pentru cine scrii.",
    tags: ["hinds", "tullis", "ryskin"],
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
        n: "131 de studenți în primul experiment, din patru",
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
      "Pe nouă site-uri de știri, articolele cu cuvinte și fraze scurte au fost citite mai des până la capăt. Când același text avea cuvinte neliniștite, 80% dintre oameni au ales să citească mai departe; când avea cuvinte triste, doar 52%. Clicul îl aduce titlul, dar felul în care e scris textul merge împreună cu cât rămâne cititorul.",
    mechanism:
      "Ce se citește ușor obosește mai puțin. Când nu știi cum iese și te simți pus pe jar, vrei să afli; tristețea, în schimb, te moaie. În experimentele autorilor, tocmai nesiguranța și starea de alertă au legat emoția de dorința de a citi mai departe. E tot o explicație probabilă.",
    substrate:
      "Nu a fost scanat nimeni. Pe site-uri s-a numărat până unde derulează omul, paragraf cu paragraf. În experimente, oamenii au ales dacă citesc mai departe sau trec la altceva.",
    evidence:
      "Berger, Moe și Schweidel, Journal of Marketing, 2023, 87:793–809: am citit rezumatul și, pe secțiuni, un manuscris mai vechi al autorilor, din care sunt cifrele. 600.000 de citiri la peste 35.000 de articole, pe nouă site-uri de știri, două săptămâni. Au intrat doar cititorii care atinseseră pagina de cel puțin două ori. Un articol cu cuvinte și fraze mai scurte (cu o abatere standard) era terminat cu vreo 25% mai des, unul cu mai multe cuvinte neliniștite, cu vreo 14% mai des. Au ajutat și cuvintele concrete și cele cunoscute; cele triste au mers cu mai puțină citire. Asta e o legătură, socotită după subiect, lungime și site. Ca să vadă cauza, au dat la 278 de oameni începutul aceluiași articol despre bursă, cu câteva cuvinte schimbate. Au ales să citească mai departe 80% la varianta neliniștită, 71% la cea furioasă și 52% la cea tristă. În alt experiment, cu planul scris dinainte, 248 de oameni și-au amintit un moment de entuziasm, de speranță sau de mulțumire liniștită, apoi au citit începutul unui articol neutru. Primii doi au vrut mai mult să continue: 4,4 și 4,2 din 7, față de 3,6.",
    signature: "„Nu știam cum iese, așa că am citit până la capăt.”",
    recognize:
      "Uită-te unde se oprește derularea. Dacă toți pleacă la același paragraf, citește-l cu voce tare: ori e o frază lungă, ori povestea s-a lămurit deja, ori apasă și atât.",
    design:
      "Taie frazele lungi în două și înlocuiește cuvântul rar cu unul pe care îl știe oricine. Într-o postare, un e-mail sau povestea de pe pagina produsului, spune devreme ce nu se știa: „N-am știut dacă ține. L-am lăsat o iarnă afară.” Dacă povestea e tristă, arată repede că există o ieșire. La un film presupunem noi că merge la fel: citește scenariul cu voce tare și taie unde rămâi fără aer. În reclamă nu lăsa în aer ce vinzi. Numără câți ajung la ultimul paragraf sau la ultima secundă, nu câți deschid.",
    refuse:
      "Nu speria oamenii doar ca să citească mai departe. Autorii înșiși avertizează că un algoritm care urmărește numai atenția ar împinge în față texte neliniștite și furioase.",
    limits:
      "Sunt articole de știri, în engleză, de la o singură echipă. A derula nu înseamnă a citi, iar a citi nu înseamnă a cumpăra. Partea cu frazele scurte e o legătură, nu un test: cine scrie simplu poate scrie și despre lucruri mai plăcute. Experimentele au fost pe câte un singur text. Cifrele sunt dintr-un manuscris, deci pot diferi puțin de articolul publicat.",
    tags: ["lizibilitate", "schweidel", "berger"],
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
          "Au ales să citească mai departe 80% la varianta neliniștită, 71% la cea furioasă, 52% la cea tristă.",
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
      "Cu o comparație scurtă alături, oamenii au ținut minte cam jumătate dintre cifrele citite; fără ea, cam o treime. Au și estimat ceva mai bine cifre pe care nu le văzuseră, iar într-un studiu de mai târziu folosul a ținut șase săptămâni. De convins, o comparație sau o metaforă convinge doar cu puțin mai mult decât vorba directă.",
    mechanism:
      "O cifră singură n-are de ce se prinde: nu știi dacă e mult sau puțin. Lângă un lucru știut, probabil capătă o mărime pe care o poți vedea cu ochii minții. O parte din câștig vine și din faptul că cifra e spusă de două ori, dar nu tot: simpla repetare a ajutat mai puțin.",
    substrate:
      "Nu a fost scanat nimeni. S-au dat, pe internet, întrebări despre cifre citite mai devreme, iar la metafore s-au cerut păreri. Nu s-au numărat cumpărături.",
    evidence:
      "Barrio, Goldstein și Hofman, conferința CHI, 2016, citit: 12 cifre luate din știri, trei experimente pe internet. La ținut minte (760 de oameni): după două minute de joc, cu comparația alături își aminteau exact cam jumătate dintre cifre, fără ea cam o treime. „300 de milioane de arme, cam una de fiecare om din SUA” a trecut de la 40% la aproape 55%. La estimat cifre nevăzute (1.168 de oameni), 39% dintre răspunsuri au fost aproape de adevăr, față de 33%. La găsit cifre greșite (1.304 oameni), câștigul a fost mic, 3 puncte din 100, iar la câteva texte comparația a încurcat. Riederer, Hofman și Goldstein, conferința CHI, 2018 (am citit rezumatul): peste 1.000 de oameni, comparații ca „695.000 de kilometri pătrați, cam cât Texasul”; folosul a ținut șase săptămâni. Cao și colab., manuscris, 2023, citit pe secțiuni: 243 de oameni au găsit mai de folos comparațiile legate de subiectul textului, dar legătura e slabă. Van Stee, Communication Studies, 2018 (am citit rezumatul): mesajele cu metaforă au convins puțin mai mult decât cele directe, r = 0,09 (între 0,06 și 0,12). Sopory și Dillard, Human Communication Research, 2002 (am citit rezumatul): r = 0,07; mult mai mult când era o singură metaforă, nouă, despre un lucru cunoscut și pusă la început.",
    signature: "„A, cât patru găleți. Acum înțeleg.”",
    recognize:
      "Citești o cifră și nu știi dacă e mare sau mică. Apoi cineva spune „cât un litru de lapte” și o simți în mână.",
    design:
      "Lângă cifră pune un lucru pe care omul l-a ținut în mână: „40 de litri, cât patru găleți”, „1,2 kilograme, cât un litru de lapte și un pahar”. Într-un clip, arată comparația: produsul lângă o palmă, o monedă, o ușă. Pe pagina produsului, poza cu produsul în mână stă lângă dimensiuni. Într-o reclamă, o singură comparație, la început. Păstreaz-o pentru cifrele greu de cântărit; la cele pe care oamenii le nimereau și singuri n-a ajutat. Fă socoteala de două ori înainte s-o scrii. Spune și la ce anume seamănă („doar la greutate”), fiindcă o comparație duce cu ea mai mult decât vrei; sfatul ăsta și exemplele sunt ale noastre.",
    refuse:
      "Nu alege comparația care face o cifră mare să pară mică, dacă știi că omul va înțelege greșit. Nu compara un produs obișnuit cu un medicament.",
    limits:
      "Cifrele erau din știri, despre țări și bugete, nu despre produse, iar cele două studii cu cifre sunt ale aceleiași echipe. În cel citit întreg, memoria s-a verificat după două minute; de cele șase săptămâni știm doar din rezumat. La convins, câștigul e foarte mic. Nimeni n-a măsurat vânzări, iar în română n-am găsit niciun test.",
    tags: ["metafora", "analogie", "barrio", "riederer", "sopory"],
    related: ["jargon", "concret", "lei-pe-zi", "produs-in-mana"],
    protocols: [
      {
        cite: "Barrio, Goldstein & Hofman, CHI, 2016",
        n: "760 de oameni la memorie, 1.168 la estimat, 1.304 la găsit greșeli",
        result:
          "Cu o comparație scurtă alături, oamenii au ținut minte cam jumătate dintre cifre, fără ea cam o treime. Au estimat ceva mai bine și au prins puțin mai des greșelile.",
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
      "Bennett și McLaughlin, Public Understanding of Science, 2024, 33:290–307, varianta autorilor, citită pe secțiuni: 60 de experimente din 28 de publicații, 13.088 de oameni. Per total, g = 0,25 (între 0,18 și 0,31). Când oamenii spuneau cât de bună sau de limpede e explicația, 0,28; când spuneau dacă sunt de acord cu ea, 0,09. Sunt semne că lipsesc studii fără efect. Într-un test nepublicat al autorilor, explicațiile „din creier” despre foloasele unui produs n-au crescut dorința de cumpărare (g = 0,04). Weisberg și colab., Journal of Cognitive Neuroscience, 2008, 20:470–477, citit pe secțiuni: 81 de oameni obișnuiți, 22 de studenți și 48 de specialiști. Propoziția de prisos i-a mulțumit pe oamenii obișnuiți și pe studenți, nu și pe specialiști, și a ascuns mai ales greșelile explicațiilor proaste. Väth și colab., Royal Society Open Science, 2024, 11:241120, citit: la 430 de oameni de pe internet, cu planul scris dinainte, vorbele despre creier au ridicat notele mai ales la cei care știau puțin; la 887 de studenți, în sala de curs, explicația bună a plăcut mai mult fără ele. Michael și colab., Psychonomic Bulletin & Review, 2013, 20:720–725 (am citit rezumatul): poza cu creierul, încercată din nou în 10 experimente cu aproape 2.000 de oameni, n-a schimbat aproape nimic.",
    signature: "„Nu știu ce înseamnă, dar sună serios.”",
    recognize:
      "Taie propoziția cu „creier”, „dopamină” sau „neuro”. Dacă explicația rămâne la fel, era de decor.",
    design:
      "În reclamă, spune ce face produsul și cum l-ai încercat, nu ce „activează în creier”. Într-un clip sau într-un film despre psihologie, taie propoziția despre creier și vezi dacă ideea mai stă în picioare: dacă stă, las-o tăiată; dacă nu, nu era o explicație. Când chiar contează, povestește studiul: câți oameni, ce au făcut, ce s-a măsurat. Pe pagina produsului, credem că o probă simplă, pe care o poate repeta și clientul, face mai mult decât „neuro” în nume; asta n-a testat-o nimeni.",
    refuse:
      "Nu scrie că un produs „activează”, „echilibrează” sau „resetează” creierul dacă nu ai un studiu făcut pe produsul tău. Și nu pune un creier în poză doar ca să pari om de știință.",
    limits:
      "Sunt note date unor explicații, nu cumpărături. Singurul test cu un produs e nepublicat și știm despre el doar o frază. Efectul diferă mult de la un studiu la altul și e mai mare când omul vede ambele variante una după alta. La Michael am citit rezumatul.",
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
        n: "430 de oameni pe internet, 887 de studenți în sala de curs",
        result:
          "Vorbele despre creier au ridicat notele mai ales la cei care știau puțin. În sala de curs, explicația bună a plăcut mai mult fără ele.",
        status: "mic",
      },
      {
        cite: "Weisberg et al., Journal of Cognitive Neuroscience, 2008",
        n: "81 de oameni obișnuiți, 22 de studenți, 48 de specialiști",
        result:
          "Propoziția de prisos a făcut mai ales explicațiile proaste să pară mai bune. Pe specialiști nu i-a mișcat.",
        status: "mic",
      },
    ],
  },
];
