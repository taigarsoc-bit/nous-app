import type { Protocol } from "@/lib/nous/types";

/**
 * Ce au găsit alții care au încercat din nou aceeași lege, după ce o vreme legea a stat pe un singur studiu. Fiecare sursă a
 * fost deschisă de doi cititori, unul după altul; unde s-a citit doar rezumatul, scrie. Prima de la fiecare lege stă în capul
 * fișei, fiindcă din ea se vede cel mai bine cât de sigură e; celelalte, după studiul de la care a pornit legea.
 */
export const refaceri: Record<string, Protocol[]> = {
  "adancime-explicativa": [
    {
      cite: "Meyers et al., Judgment and Decision Making, 2023",
      n: "240, 327 și 264 de oameni, în trei experimente",
      result:
        "După ce au încercat să explice un obiect, nota de înțelegere a scăzut puțin în toate trei: de la 3,99 la 3,60, de la 3,47 la 3,11 și de la 4,07 la 3,86, pe o scală de la 1 la 7. Au scăzut și notele pentru obiecte neexplicate, deci o parte din efect nu vine din explicație.",
      status: "mic",
    },
  ],
  "adevar-iluzoriu": [
    {
      cite: "Ye et al., Nature Communications, 2026",
      n: "31.184 de oameni, în 182 de studii",
      result:
        "Repetiția face o afirmație să pară mai adevărată. După corecția pentru studiile mici, efectul e mic, dar sigur: g = 0,37, cu intervalul între 0,30 și 0,44.",
      status: "mic",
    },
    {
      cite: "Henderson, Simons & Barr, Journal of Cognition, 2021",
      n: "567 de oameni analizați, din 608",
      result:
        "Afirmațiile repetate au fost notate mai adevărate decât cele noi: 4,52 față de 4,14. Efectul a apărut imediat, după o zi, după o săptămână și după o lună, dar a scăzut cu timpul.",
      status: "mic",
    },
  ],
  "amplificare-vizuala": [
    {
      cite: "Edmiston et al., Journal of Neuroscience, 2013",
      n: "18 pacienți cu amigdala scoasă pe o parte + 16 oameni sănătoși",
      result:
        "Imaginile emoționale au urcat activarea în cortexul vizual și la pacienții fără o amigdală, fără diferență sigură față de oamenii sănătoși. Erau scene, nu fețe de frică.",
      status: "contestat",
    },
    {
      cite: "Hadj-Bouziane et al., PNAS, 2012",
      n: "6 maimuțe: 3 cu amigdala lezată și 3 întregi",
      result:
        "La maimuțele cu amigdala lezată, plusul pentru fețele cu emoție a fost puternic stricat în zona care vede fețe, iar răspunsul la fețe în general a rămas neschimbat. E un studiu pe animale, foarte mic.",
      status: "mic",
    },
  ],
  ancorare: [
    {
      cite: "Schley & Weingarten, Management Science, 2026",
      n: "2.601 de rezultate, dintre care 1.280 de comparații între o cifră mare și una mică",
      result:
        "Prima cifră trage după ea estimarea: efect mare, cu intervalul 0,765–0,884, și după corecția pentru studii nepublicate. Scade mult sau dispare când cifra e la întâmplare, e despre altceva, trece doar pe lângă ochi sau când sunt bani în joc. Am citit rezumatul.",
      status: "ține",
    },
  ],
  "angajament-prealabil": [
    {
      cite: "Ashraf, Karlan & Yin, Quarterly Journal of Economics, 2006",
      n: "1.777 de clienți ai unei bănci din Filipine; 710 au primit la întâmplare oferta",
      result:
        "202 din 710, adică 28,4%, au deschis un cont din care nu puteau scoate banii înainte de termen. După 12 luni, economiile grupului cu ofertă crescuseră cu 81 de puncte procentuale mai mult decât ale grupului de comparație.",
      status: "ține",
    },
    {
      cite: "John, When Commitment Fails, Management Science, 2020",
      n: "913 oameni cu venituri mici din Filipine",
      result:
        "Oferta de a se obliga la rate fixe, cu o penalizare aleasă de ei, a crescut mult economiile în medie. Dar 55% dintre cei care au semnat nu s-au ținut de plan și au pierdut bani.",
      status: "ține",
    },
    {
      cite: "Ashraf, Karlan & Yin, Female Empowerment, Yale Economic Growth Center, documentul de lucru 949, 2006",
      n: "aceiași clienți ca în studiul de mai sus, urmăriți 32 de luni",
      result:
        "Câștigul la economii nu a durat. În acest calcul era de 72% după 12 luni și a scăzut la 32% după 32 de luni, prea puțin ca să fie deosebit sigur de întâmplare.",
      status: "mic",
    },
  ],
  "aproape-ratat": [
    {
      cite: "Palmer, Ferrari & Clark, Psychology of Addictive Behaviors, 2024",
      n: "659 de oameni în patru experimente online: 169, 148, 170 și 172",
      result:
        "Aproape-câștigul a crescut dorința de a continua, a grăbit jocul și a mărit miza. Dar a fost simțit ca mai plăcut decât ratatul clar, invers față de studiul din 2009, și asta a ieșit de două ori.",
      status: "contestat",
    },
    {
      cite: "Hultman et al., Journal of Gambling Studies, 2023",
      n: "270 de tineri din Suedia, 140 de femei și 130 de bărbați",
      result:
        "La un slot simulat, aproape-câștigul nu s-a deosebit de ratatul clar nici la plăcere, nici la dorința de a continua. Pulsul a crescut totuși cel mai mult la aproape-câștig.",
      status: "mort",
    },
    {
      cite: "Pisklak, Yong & Spetch, Journal of Gambling Studies, 2020",
      n: "178 de studenți analizați, din 296 recrutați",
      result:
        "După ce câștigurile au fost oprite, cei care văzuseră aproape-câștiguri nu au continuat să joace mai mult decât ceilalți, p = 0,148. Studiul măsoară cât joacă oamenii, nu cât spun că vor să joace.",
      status: "mort",
    },
  ],
  autoritate: [
    {
      cite: "Hamer, Epton, Hamer & Armitage, PSPB, 2026",
      n: "7.995 de oameni, 40 de rezultate din 34 de lucrări",
      result:
        "O sursă de încredere schimbă puțin ce fac oamenii: d = 0,14, interval 0,04–0,23. S-a văzut sigur când era cadru medical, vorbea față în față și cerea un singur gest, făcut pe loc. Am citit rezumatul.",
      status: "mic",
    },
  ],
  "cascada-informationala": [
    {
      cite: "Alevy, Haigh & List, Journal of Finance, 2007 (citită versiunea de lucru din 2003)",
      n: "55 de oameni de la bursa din Chicago și 54 de studenți, 1.647 de decizii",
      result:
        "Același joc cu urne, altă echipă: cascada era posibilă în 466 de decizii și a apărut în 262, adică 56%. Una din patru cascade a mers pe urna greșită.",
      status: "ține",
    },
    {
      cite: "Weizsäcker, American Economic Review, 2010 (citită versiunea de lucru IZA din 2008)",
      n: "2.813 participanți din 13 experimente; procentele vin din 15.734 dintre cele 29.923 de decizii",
      result:
        "Când era mai bine să-i urmeze pe ceilalți împotriva propriului semnal, oamenii au făcut-o în 44% din cazuri; când propriul semnal era cel bun, l-au urmat în 91%. Deci oamenii copiază, dar mai puțin decât spune teoria.",
      status: "mic",
    },
    {
      cite: "Goeree, Palfrey, Rogers & McKelvey, Review of Economic Studies, 2007 (citită versiunea de lucru din 2004)",
      n: "șiruri de câte 20 și 40 de oameni, 322 de șiruri în total",
      result:
        "În șiruri lungi, cascadele apar, se rup și se refac. Una care a pornit și a ținut până la capăt s-a văzut doar în 17 din 206 șiruri de câte 20 de oameni și în 8 din 116 șiruri de câte 40.",
      status: "mic",
    },
  ],
  "conditionare-clasica": [
    {
      cite: "Upshaw, Stevens, Ganis & Zabelina, PLoS ONE, 2022",
      n: "73 de studenți, utilizatori zilnici de telefon; 69 rămași în analiza vitezei și a greșelilor",
      result:
        "După vibrația unui telefon oarecare, oamenii au răspuns în medie în 432,97 milisecunde, față de 429,70 după un sunet de control, o diferență foarte mică (d = 0,04). Greșelile nu au crescut: 2,72% față de 2,95%.",
      status: "mic",
    },
  ],
  "conditionare-operanta": [
    {
      cite: "James, O'Malley & Tunney, Frontiers in Psychology, 2016",
      n: "122 de oameni, pe un joc de păcănele simulat",
      result:
        "Unii au câștigat la 30% dintre încercări, alții la 70%. După ce câștigurile au fost oprite, cei cu 70% s-au lăsat mai repede, iar cei cu 30% au continuat mult mai mult.",
      status: "ține",
    },
    {
      cite: "Thrailkill, Journal of Experimental Psychology: Animal Learning and Cognition, 2023",
      n: "99 de oameni analizați în experimentul 2, din 128 înscriși",
      result:
        "Oamenii recompensați doar la o parte dintre încercări au renunțat mai încet decât cei recompensați de fiecare dată. La fel a ieșit și în experimentul 1.",
      status: "ține",
    },
    {
      cite: "Hochman & Erev, Psychonomic Bulletin & Review, 2013",
      n: "2 experimente; rezumatul citit nu spune câți oameni",
      result:
        "Recompensa dată doar uneori i-a făcut pe oameni să continue mai mult după oprirea ei, dar câștigul a fost mult mai mic decât pierderea din timpul învățării. Autorii spun că cercetările de pe teren nu au confirmat avantajul din laborator.",
      status: "contestat",
    },
  ],
  conformitate: [
    {
      cite: "Bond & Smith, Psychological Bulletin, 1996",
      n: "133 de studii cu liniile lui Asch, din 17 țări; 4.627 de oameni",
      result:
        "Efectul mediu e mare, d = 0,92. În medie, oamenii au mers cu grupul greșit în 29% din încercări, iar în repetările cele mai fidele în 25%, mai puțin decât cele 37% ale lui Asch.",
      status: "ține",
    },
    {
      cite: "Franzen & Mader, PLoS ONE, 2023",
      n: "210 oameni, fiecare singur între cinci complici: 102 fără plată pentru răspunsul corect, 108 cu plată",
      result:
        "Fără plată, oamenii au greșit cu grupul în 33% din încercări, aproape ca la Asch. Când răspunsul corect era plătit, greșelile au scăzut la 25%, dar nu au dispărut.",
      status: "ține",
    },
  ],
  "consens-fals": [
    {
      cite: "Klein et al., Many Labs 2, Advances in Methods and Practices in Psychological Science, 2018",
      n: "7.205 oameni la povestea cu supermarketul, 7.827 la cea cu amenda",
      result:
        "La supermarket, cei care au ales prima variantă credeau că 69,19% ar face la fel; ceilalți credeau că doar 43,35% ar alege-o. Efectele sunt mari la ambele povești: d = 1,18 și d = 0,95.",
      status: "ține",
    },
    {
      cite: "Bursztyn & Yang, Annual Review of Economics, 2022",
      n: "79 de articole, 434 de păreri despre ceilalți măsurate, peste un milion de răspunsuri",
      result:
        "Oamenii presupun că cei din grupul lor sunt ca ei. Despre cei din afara grupului cred invers, că sunt opusul lor.",
      status: "ține",
    },
  ],
  "contagiune-complexa": [
    {
      cite: "Beaman, BenYishay, Magruder & Mobarak, American Economic Review, 2021",
      n: "200 de sate din Malawi, câte 50 pe fiecare fel de alegere a primilor fermieri, urmărite 3 ani (citită versiunea de lucru din 2020)",
      result:
        "Fermierii legați de doi oameni instruiți auziseră mai des de noua metodă de plantat decât cei legați de unul singur (p = 0,02). La folosirea ei, în al doilea an, cei cu două legături erau cu 3,9 puncte procentuale peste cei fără nicio legătură, iar cei cu una cu 1,2 puncte, dar diferența dintre două și una nu e sigură (p = 0,16).",
      status: "mic",
    },
    {
      cite: "Airoldi & Christakis, Science, 2024",
      n: "24.702 oameni din 176 de sate izolate din Honduras",
      result:
        "Un program de sănătate de 22 de luni, dat doar unei părți din familii, a trecut și la alții, iar cunoștințele s-au întins mai ușor decât comportamentele. Studiul nu a măsurat dacă e nevoie de mai mulți cunoscuți care au început deja.",
      status: "mic",
    },
  ],
  "dezvoltare-adolescent": [
    {
      cite: "Powers et al., Psychological Bulletin, 2022",
      n: "peste 5.000 de participanți, din 53 de lucrări",
      result:
        "Când sunt priviți de semeni, adolescenții riscă puțin mai mult decât atunci când nu îi vede nimeni, g = 0,16, un efect mic. Efectul a fost clar doar când semenii arătau că sunt pentru risc.",
      status: "mic",
    },
    {
      cite: "Meehan & Hubbard, Journal of Adolescence, 2026",
      n: "peste 9.500 de participanți, din 79 de lucrări",
      result:
        "În experimente, semenii schimbă pe loc comportamentul adolescenților, g = 0,47, mai mult când adolescentul află ce fac sau ce cred ceilalți. Rezultatele diferă mult de la un studiu la altul, iar rezumatul nu compară adolescenții cu adulții.",
      status: "ține",
    },
    {
      cite: "Knoll et al., Psychological Science, 2015",
      n: "563 de participanți, din copilăria târzie până la vârsta adultă",
      result:
        "Toate vârstele și-au schimbat părerea despre cât de riscantă e o situație după ce au aflat părerea altora, iar schimbarea a scăzut cu vârsta. Doar adolescenții mici s-au luat mai mult după adolescenți decât după adulți.",
      status: "ține",
    },
  ],
  "fara-bancnote": [
    {
      cite: "Bechler, Catapano, Huang & Urminsky, Journal of Consumer Research, 2026",
      n: "32.371 de oameni, 13 refaceri mari, 65 de produse",
      result:
        "Refaceri anunțate dinainte, la prețuri de la 1,09 la 400 de dolari. Plata cu bani gheață doare mai mult și azi, iar cu cardul se cheltuie ceva mai mult. Efectul e mai sigur la suma cheltuită decât la întrebarea „cât ai plăti?”. Am citit rezumatul.",
      status: "ține",
    },
  ],
  fomo: [
    {
      cite: "Fioravanti et al., Computers in Human Behavior, 2021",
      n: "33 de eșantioane, 21.473 de oameni",
      result:
        "Cei cu mai multă frică de a rămâne pe dinafară folosesc mai mult rețelele și au mai multă anxietate și depresie. Sunt legături, nu cauze; rezumatul citit nu dă mărimea lor.",
      status: "ține",
    },
    {
      cite: "Akbari et al., Journal of Behavioral Addictions, 2021",
      n: "55.134 de oameni, 86 de rezultate",
      result:
        "Legătura dintre această frică și folosirea internetului merge de la slabă la puternică, r între 0,11 și 0,63. Autorii nu au găsit dovadă că cele două se împing una pe alta.",
      status: "ține",
    },
    {
      cite: "Hou et al., Addictive Behaviors, 2026",
      n: "1.596 de tineri, în medie de 19,7 ani, întrebați de cinci ori",
      result:
        "Cine avea mai multă frică de a rămâne pe dinafară folosea mai problematic telefonul și rețelele la runda următoare, și invers. Efectele sunt mici.",
      status: "mic",
    },
  ],
  "fundamente-morale": [
    {
      cite: "Klein et al., Many Labs 2, întrebarea despre morală, AMPPS, 2018",
      n: "6.966 de oameni la această întrebare",
      result:
        "Oamenii de dreapta au dat mai multă greutate loialității, autorității și purității decât cei de stânga. Diferența a ieșit din nou, dar mică: r = 0,14, d = 0,29, față de 0,52 în studiul original.",
      status: "mic",
    },
    {
      cite: "Kivikangas et al., Psychological Bulletin, 2021",
      n: "33.804 oameni, în 89 de eșantioane",
      result:
        "Diferențele de bază dintre conservatori și liberali se confirmă. Ele se schimbă însă de la o țară la alta și de la un grup la altul.",
      status: "mic",
    },
    {
      cite: "McHugh et al., Memory & Cognition, 2023",
      n: "165 de oameni din China, 181 din India și 264 mai ales din Africa de Nord și Orientul Mijlociu",
      result:
        "Unii oameni au condamnat o faptă fără să poată spune de ce, dar puțini: între 9% și 36%, după poveste și studiu. Majoritatea au spus că au motive.",
      status: "mic",
    },
  ],
  goebbels: [
    {
      cite: "Doob, Public Opinion Quarterly, 1950",
      n: "nu un eșantion de oameni: aproape 6.800 de pagini din jurnalul atribuit lui Goebbels, din ianuarie 1942 până în decembrie 1943",
      result:
        "Din jurnal reies repetiția și dușmanul: „bolșevicii” și evreii erau țintele preferate ale urii. Goebbels credea însă că repetiția are o limită: când tema plictisește, strică.",
      status: "ține",
    },
    {
      cite: "Adena, Enikolopov, Petrova, Santarosa & Zhuravskaya, Quarterly Journal of Economics, 2015 (citită versiunea WZB din 2015)",
      n: "peste 850 de districte din Germania, alegeri între 1928 și 1933",
      result:
        "După ce naziștii au luat radioul, în ianuarie 1933, el le-a adus la alegerile din martie cam 2,9 puncte procentuale: 43,9% în loc de 41,0%. Propaganda antisemită a prins unde antisemitismul era vechi și a avut efect invers unde era slab.",
      status: "mic",
    },
    {
      cite: "Selb & Munzert, American Political Science Review, 2018",
      n: "455 de apariții publice ale lui Hitler între 1927 și 1933, cu cel puțin 4,5 milioane de spectatori după o estimare brută; cinci alegeri naționale",
      result:
        "Discursurile lui Hitler au schimbat foarte puțin voturile; un efect s-a văzut doar la turul al doilea al prezidențialelor din 1932. Studiul e despre discursuri, nu despre radio sau despre Goebbels.",
      status: "mic",
    },
  ],
  grandstanding: [
    {
      cite: "Brady et al., Science Advances, 2021",
      n: "7.331 de utilizatori Twitter, cu 12,7 milioane de mesaje",
      result:
        "Cine primea mai multe aprecieri și distribuiri pentru indignare scria mai indignat a doua zi, dar puțin: când primea de două ori mai multe, indignarea creștea cu 2–3%. Studiul arată că publicul întărește indignarea, nu că ea e falsă.",
      status: "mic",
    },
    {
      cite: "Jungkunz, Political Psychology, 2026",
      n: "8.420 de oameni din Germania, Franța, Grecia și Ungaria",
      result:
        "Bărbații între 18 și 35 de ani au spus cel mai des că folosesc vorbirea morală ca să-i domine pe alții, indiferent de partid. Dorința de a fi admirat era împărțită mai egal.",
      status: "mic",
    },
  ],
  hare: [
    {
      cite: "Sanz-García et al., Frontiers in Psychology, 2021",
      n: "11.497 de adulți, din 16 eșantioane, mulți dintre ei studenți",
      result:
        "Măsurată cu instrumentul lui Hare, psihopatia apare la circa 1,2% dintre adulți, cu interval de la 0 la 3,7%. În organizații a ieșit mai mult, 12,9%, dar din doar trei eșantioane și cu un interval foarte larg, de la 3,2% la 24,7%.",
      status: "mic",
    },
    {
      cite: "Landay, Harms & Credé, Journal of Applied Psychology, 2019",
      n: "92 de eșantioane independente; rezumatul nu dă numărul de oameni",
      result:
        "Trăsăturile psihopatice se leagă doar slab de ajunsul în funcții de conducere și, tot slab, de o conducere mai proastă. Autorii scriu că îngrijorarea despre șefii cu astfel de trăsături ar putea fi exagerată.",
      status: "mic",
    },
  ],
  "identitate-sociala": [
    {
      cite: "Fischer & Derham, SpringerPlus, 2016",
      n: "21.266 de participanți din 18 societăți, 269 de eșantioane",
      result:
        "Favorizarea propriului grup a ieșit moderată: 0,369 pe o scară de tip corelație, cu interval de la 0,327 la 0,410. Mărimea diferă mult de la un studiu la altul.",
      status: "ține",
    },
    {
      cite: "Balliet, Wu & De Dreu, Psychological Bulletin, 2014",
      n: "sinteză de experimente despre cooperare; rezumatul dă 3 mărimi ale efectului, dar nu numărul de oameni",
      result:
        "Oamenii cooperează mai mult cu cei din grupul lor decât cu ceilalți, d = 0,32, un efect mic spre mediu. Când nimeni nu depinde de nimeni, d = 0,19; când depind unii de alții, d = 0,42.",
      status: "ține",
    },
    {
      cite: "Boldry, Gaertner & Quinn, Group Processes & Intergroup Relations, 2007",
      n: "12.078 de participanți, din 173 de eșantioane",
      result:
        "Oamenii îi văd pe cei din alt grup puțin mai asemănători între ei, d = −0,20. La grupurile formate pe loc, cu o etichetă fără importanță, diferența nu a apărut: d = −0,04, cu interval de la −0,20 la 0,12.",
      status: "mic",
    },
  ],
  "ignoranta-pluralista": [
    {
      cite: "Andre, Boneva, Chopra & Falk, Nature Climate Change, 2024",
      n: "aproape 130.000 de oameni din 125 de țări",
      result:
        "69% au spus că ar da 1% din venit pentru climă, dar au estimat că doar 43% dintre ceilalți ar face la fel. Cifrele sunt citite într-o prezentare a studiului, nu în articol.",
      status: "ține",
    },
    {
      cite: "Bursztyn & Yang, Annual Review of Economics, 2022",
      n: "79 de articole, 434 de păreri despre ceilalți măsurate, peste un milion de răspunsuri",
      result:
        "Oamenii se înșală des despre ce cred și ce fac ceilalți, de obicei toți în aceeași direcție. Când li se arată cifra reală, își corectează părerea, dar comportamentul se schimbă doar uneori și adesea numai imediat după.",
      status: "ține",
    },
    {
      cite: "Geiger et al., Psychological Science, 2025",
      n: "3.653 de adulți din 11 țări în primul studiu",
      result:
        "În toate cele 11 țări, oamenii au crezut că mai puțini sunt de partea climei decât sunt de fapt. Când li s-a spus adevărul despre ceilalți, aproape nimic nu s-a schimbat în ce făceau.",
      status: "ține",
    },
  ],
  incadrare: [
    {
      cite: "Klein et al., Many Labs, Social Psychology, 2014",
      n: "6.271 de oameni, în 36 de eșantioane",
      result:
        "Au repetat problema bolii cu 600 de vieți. Rama a schimbat din nou alegerea: d = 0,60, față de 1,13 în studiul din 1981.",
      status: "ține",
    },
    {
      cite: "Steiger & Kühberger, Zeitschrift für Psychologie, 2018",
      n: "datele sintezei din 1998: peste 100 de studii și circa 30.000 de oameni (numere citite în Kühberger, EXCLI Journal, 2023)",
      result:
        "Au recalculat sinteza din 1998 ținând cont de studiile rămase nepublicate. Efectul ramei a ieșit d = 0,52, iar pe studii din 2016 a ieșit 0,56.",
      status: "ține",
    },
  ],
  "incertitudine-mesaj": [
    {
      cite: "Kato, Kato & Ozawa, International Journal of Cyber Behavior, Psychology and Learning, 2017",
      n: "317 studenți din Japonia",
      result:
        "Când mesajul era marcat ca citit și nu venea răspuns, sentimentele neplăcute apăreau mai repede. E un chestionar, nu un experiment.",
      status: "mic",
    },
    {
      cite: "Kato, Kato & Ozawa, International Journal of Technology and Human Interaction, 2020",
      n: "213 studente din Japonia",
      result:
        "Sentimentele neplăcute (tristețe, neliniște, furie, vină) apăreau mai repede după un mesaj citit fără răspuns decât după unul necitit. Tot chestionar, aceeași echipă ca în 2017.",
      status: "mic",
    },
  ],
  "influenta-continua": [
    {
      cite: "Chan, Jones, Hall Jamieson & Albarracín, Psychological Science, 2017",
      n: "6.878 de oameni, 52 de comparații adunate",
      result:
        "Informația falsă a continuat să conteze și după ce a fost demontată, cu un efect mare, d între 0,75 și 1,06. A rezistat mai bine când oamenii își găsiseră singuri motive s-o creadă.",
      status: "ține",
    },
    {
      cite: "Laurent, Kosinski & Rusinek, Acta Psychologica, 2023",
      n: "44 de vorbitori de franceză: 21 au citit informația falsă, 23 nu",
      result:
        "Au repetat primul experiment al lui Johnson și Seifert, în franceză. Rezultatul din 1994 s-a confirmat, pe un grup mic: cei care citiseră informația falsă, corectată apoi, au tras mai multe concluzii din ea.",
      status: "ține",
    },
    {
      cite: "Walter & Tukachinsky, Communication Research, 2020",
      n: "6.527 de oameni din 32 de studii",
      result:
        "În medie, corectura nu a șters complet efectul informației false, dar ce a rămas a fost puțin, r = −0,05, p = 0,045. A rămas mai mult când falsul fusese repetat, venea dintr-o sursă de încredere sau corectura a venit târziu.",
      status: "mic",
    },
    {
      cite: "Clark & Lewandowsky, Communications Psychology, 2026",
      n: "175, 275 și 223 de oameni, trei experimente anunțate dinainte",
      result:
        "Oamenii avertizați dinainte că un clip e fals tot s-au luat după el când au judecat omul din clip: 53% în primul experiment, față de 12% la cei care văzuseră un clip fără mărturisire. În al doilea experiment, avertizarea a micșorat efectul, de la 86,5% la 47,1%, dar nu l-a șters. Autorii spun că și felul întrebării poate explica o parte.",
      status: "mic",
    },
  ],
  inoculare: [
    {
      cite: "Banas & Rains, Communication Monographs, 2010",
      n: "10.660 de oameni în cele 41 de comparații cu un grup fără mesaj",
      result:
        "Cei inoculați au rezistat mai bine la atac decât cei care nu primiseră nimic, d = 0,43, și la fel de bine la argumente care nu fuseseră combătute dinainte. După două săptămâni protecția părea ceva mai slabă, 0,35 față de 0,42, dar diferența nu e sigură.",
      status: "ține",
    },
  ],
  "memorie-falsa": [
    {
      cite: "Scoboria et al., Memory, 2017",
      n: "423 de relatări, din opt studii publicate",
      result:
        "În 30,4% din cazuri s-a format o amintire falsă, iar alte 23% au acceptat într-o măsură întâmplarea inventată. E o minoritate, dar una mare.",
      status: "ține",
    },
    {
      cite: "Murphy et al., Lost in the mall again, Memory, 2023",
      n: "123 de participanți, cu planul de analiză anunțat dinainte",
      result:
        "Cercetătorii au judecat că 35% au relatat o amintire falsă despre cum s-au pierdut într-un mall în copilărie; în studiul original fuseseră 25%. Întrebați direct, doar 14% au spus că își amintesc, iar alți 52% au crezut că întâmplarea a avut loc.",
      status: "ține",
    },
    {
      cite: "Ito et al., Journal of Applied Research in Memory and Cognition, 2018",
      n: "486 de participanți din 10 țări",
      result:
        "Doi oameni au văzut versiuni diferite ale aceluiași film, fără să știe, apoi au discutat. La testul individual, mulți au dat răspunsuri pe care le auziseră doar de la celălalt, în toate cele 10 țări.",
      status: "ține",
    },
  ],
  "model-euristic": [
    {
      cite: "Ebersole et al., Many Labs 3, JESP, 2016, calitatea argumentului",
      n: "2.365 de oameni, în laborator",
      result:
        "Argumentele tari au convins mai mult decât cele slabe, dar nu a contat dacă omului îi place sau nu să gândească (p = 0,720). Cifrele sunt citite într-un catalog de repetări care citează articolul.",
      status: "contestat",
    },
    {
      cite: "Carpenter, Human Communication Research, 2015",
      n: "134 de rezultate adunate; rezumatul nu spune câți oameni",
      result:
        "Diferența dintre argumentele tari și cele slabe e, în general, mai mare când oamenii chiar se gândesc la mesaj. Rezumatul nu dă mărimea efectului.",
      status: "ține",
    },
    {
      cite: "Kumkale, Albarracín & Seignourel, Journal of Applied Social Psychology, 2010",
      n: "53 de studii, 4.502 oameni",
      result:
        "La oamenii fără o părere dinainte, sursa credibilă a cântărit mai mult când știau puțin despre subiect (0,75 față de 0,46). La cei cu părere formată, a contat cam la fel când subiectul îi privea puțin (0,31) și când îi privea mult (0,33).",
      status: "contestat",
    },
  ],
  "norme-dovada": [
    {
      cite: "Papakonstantinou et al., Nature Human Behaviour, 2025",
      n: "85.759 de oameni, 89 de teste cu tragere la sorți",
      result:
        "Mesajul „majoritatea fac așa” a mișcat puțin obiceiurile de sănătate, d = 0,14, interval 0,09–0,19. După corecția pentru studii nepublicate, 0,01.",
      status: "contestat",
    },
    {
      cite: "Chapman, Spence, Dixon, Smith & Hornsey, Personality and Social Psychology Bulletin, 2025",
      n: "100.469 de oameni, 113 eșantioane din 22 de țări",
      result:
        "La donații, ce fac și ce aprobă ceilalți se leagă puțin de cât dă omul, r = 0,18. Mai mult contează familia și prietenii, și mai mult ce aprobă ei decât ce fac. Efectul s-a văzut doar în studiile publicate și neanunțate dinainte. Am citit rezumatul.",
      status: "contestat",
    },
  ],
  "polarizare-grup": [
    {
      cite: "Caluwaerts et al., Frontiers in Political Science, 2023",
      n: "80 de studii, publicate între 1966 și 2022",
      result:
        "În 29 de studii discuția a mărit polarizarea, în 31 a micșorat-o. Discuția liberă duce mai des spre extreme; cea cu reguli, moderator și informații echilibrate duce mai des spre apropiere.",
      status: "contestat",
    },
    {
      cite: "Luskin et al., British Journal of Political Science, 2022",
      n: "21 de sondaje cu discuții în grup, cu 2.601 perechi grup–temă",
      result:
        "Puțin sub jumătate dintre cazuri, 45,4%, s-au dus spre extremă; celelalte s-au dus spre mijloc. În medie, părerile s-au mutat foarte puțin spre mijloc, −0,022.",
      status: "contestat",
    },
    {
      cite: "Schkade, Sunstein & Hastie, California Law Review, 2007",
      n: "63 de cetățeni din Colorado, în 10 grupuri",
      result:
        "În grupuri de oameni cu vederi asemănătoare, în 26 din 30 de discuții, adică 87%, media părerilor s-a mutat mai departe în direcția în care înclina deja grupul. S-a văzut și în răspunsurile anonime de după.",
      status: "ține",
    },
  ],
  "pozitie-seriala": [
    {
      cite: "Healey & Kahana, Journal of Experimental Psychology: General, 2014",
      n: "126 de tineri de 17–30 de ani, câte 16 liste de 16 cuvinte pe sesiune, șase sesiuni",
      result:
        "93% au ținut minte primele patru cuvinte mai bine decât pe cele din mijloc, iar 90% au ținut mai bine ultimele șase. Cuvintele erau citite pe ecran, nu auzite.",
      status: "ține",
    },
  ],
  praguri: [
    {
      cite: "Andreoni, Nikiforakis & Siegenthaler, PNAS, 2021",
      n: "1.020 de studenți, în 54 de grupuri; potrivirea cu modelul e dată pe 24 de grupuri",
      result:
        "Un model cu praguri diferite de la om la om a nimerit dacă grupul renunță la o normă dăunătoare în 23 din 24 de grupuri, dar fusese potrivit chiar pe datele experimentului. Doar ceva mai mult de 40% dintre oameni s-au purtat mereu ca și cum ar avea un singur prag fix.",
      status: "mic",
    },
  ],
  prebunking: [
    {
      cite: "Wang et al., PNAS Nexus, 2025",
      n: "3.832 de oameni în cele patru experimente cu clipul de prebunking",
      result:
        "Într-un flux care imită o rețea socială, clipul nu a schimbat reacția la postările reale și nici la cele amestecate. Distribuirile au scăzut puțin, d = 0,16, doar când fluxul conținea numai exemple create de cercetători cu tehnica arătată în clip.",
      status: "contestat",
    },
    {
      cite: "Modirrousta-Galian & Higham, Journal of Experimental Psychology: General, 2023",
      n: "5 studii mai vechi, reanalizate; rezumatul nu dă numărul de oameni",
      result:
        "Jocurile Bad News și Go Viral! nu i-au făcut pe oameni să deosebească mai bine știrile adevărate de cele false. I-au făcut să spună mai des „fals” la toate știrile, și la cele adevărate.",
      status: "contestat",
    },
    {
      cite: "Simchon et al., Current Opinion in Psychology, 2026",
      n: "37.025 de oameni, din 33 de experimente",
      result:
        "După jocuri sau clipuri de prebunking, oamenii au deosebit mai bine știrile de încredere de cele îndoielnice și nu au devenit mai neîncrezători în toate. Unul dintre autori a lucrat și la studiul din 2019 despre jocul Bad News.",
      status: "ține",
    },
  ],
  prospect: [
    {
      cite: "Ruggeri et al., Nature Human Behaviour, 2020",
      n: "4.098 de oameni din 19 țări, în 13 limbi",
      result:
        "Au repetat întrebările din 1979 despre alegeri riscante cu bani, iar rezultatul a ieșit din nou la 94% dintre întrebări, de obicei mai slab decât atunci. Partea cea mai slabă e trecerea la risc când e vorba de pierderi: una dintre aceste comparații a ieșit doar în 16% dintre țări.",
      status: "ține",
    },
    {
      cite: "Brown, Imai, Vieider & Camerer, JEL, 2024",
      n: "607 măsurători din 150 de articole",
      result:
        "O pierdere cântărește, în medie, cam de două ori mai mult decât un câștig egal: 1,955, cu intervalul între 1,82 și 2,10. Altă sinteză din 2024, pe mai puține date, a găsit doar 1,31.",
      status: "ține",
    },
    {
      cite: "Klein et al., Many Labs, Social Psychology, 2014",
      n: "6.271 de oameni, în 36 de eșantioane",
      result:
        "Au repetat problema bolii cu 600 de vieți. Rama a schimbat din nou alegerea: d = 0,60, față de 1,13 în studiul din 1981.",
      status: "ține",
    },
  ],
  "protocol-acuratete": [
    {
      cite: "Roozenbeek, Freeman & van der Linden, Psychological Science, 2021",
      n: "1.583 de oameni, în două etape: 701 și 882",
      result:
        "Au repetat un studiu din 2020 al aceleiași echipe, cu același îndemn, pe titluri despre COVID-19. În prima etapă nu a apărut niciun efect vizibil; cu toți oamenii adunați, a apărut unul mic: diferența dintre titlurile adevărate și cele false a fost d = 0,14 cu îndemn și d = 0,10 fără.",
      status: "mic",
    },
    {
      cite: "Porter et al., Behavioural Public Policy, 2024",
      n: "4.900 de oameni, împărțiți în patru grupuri",
      result:
        "Altă echipă a folosit chiar îndemnul din studiul 3 al lucrării din Nature. Dorința de a distribui postări false nu a scăzut clar: −0,06 pe o scală de șase trepte.",
      status: "contestat",
    },
    {
      cite: "Pennycook & Rand, Nature Communications, 2022",
      n: "26.863 de oameni, în 20 de experimente ale aceleiași echipe",
      result:
        "Îndemnul a scăzut cu 10% intenția de a distribui titluri false, față de grupul fără îndemn. E sinteza autorilor inițiali, nu a unei echipe din afară.",
      status: "mic",
    },
  ],
  "protocol-aronson": [
    {
      cite: "Kamau, International Journal of Psychology, 2012",
      n: "70 de participanți",
      result:
        "Au repetat studiul din 1959, iar inițierea grea nu i-a legat pe oameni de grup mai mult decât cea ușoară. O inițiere ușoară urmată de o recompensă i-a legat mai mult decât una grea urmată de recompensă.",
      status: "contestat",
    },
    {
      cite: "Lodewijkx & Syroit, Current Research in Social Psychology, 2001",
      n: "138 de studenți: două grupuri de 46 cu inițiere dură și unul de 46 cu inițiere blândă",
      result:
        "Două organizații studențești reale din Olanda. Cei trecuți prin inițierea dură nu și-au plăcut grupul mai mult decât ceilalți.",
      status: "contestat",
    },
    {
      cite: "Cimino & Thomas, Evolution and Human Behavior, 2022",
      n: "126 de candidați, în șase serii ale unei frății studențești",
      result:
        "I-au urmărit cam zece săptămâni. La cei care s-au distrat mediu, asprimea nu s-a legat clar de apropierea de colegi; la cei care s-au distrat puțin, s-a legat ușor.",
      status: "contestat",
    },
  ],
  "protocol-asian": [
    {
      cite: "Klein et al., Many Labs, Social Psychology, 2014",
      n: "6.271 de oameni, în 36 de eșantioane",
      result:
        "Au repetat chiar problema bolii cu 600 de vieți, iar rama a schimbat din nou alegerea: d = 0,60, față de 1,13 în studiul din 1981. Efectul a ieșit clar în 86% dintre eșantioane și invers în niciunul.",
      status: "ține",
    },
    {
      cite: "Steiger & Kühberger, Zeitschrift für Psychologie, 2018",
      n: "datele sintezei din 1998: peste 100 de studii și circa 30.000 de oameni (numere citite în Kühberger, EXCLI Journal, 2023)",
      result:
        "Au recalculat sinteza din 1998 ținând cont de studiile rămase nepublicate. Efectul ramei a ieșit d = 0,52, iar pe studii din 2016 a ieșit 0,56.",
      status: "ține",
    },
  ],
  "protocol-bandura": [
    {
      cite: "Comitetul științific al Surgeon General, Television and Growing Up, raport oficial SUA, 1972",
      n: "cam 20 de experimente publicate; raportul nu adună numărul de copii",
      result:
        "Raportul spune că toate cele aproximativ 20 de experimente au arătat că un copil mic poate imita agresiunea văzută în film și că uneori o și face. Dacă o imită de fapt depinde de situație, de reguli și de cei din jur.",
      status: "ține",
    },
    {
      cite: "Whitman & Taub, raport ERIC ED086373, 1972",
      n: "57 de copii de grădiniță, 33 de băieți și 24 de fete",
      result:
        "Copiii au văzut pe video un adult care lovea o păpușă, dar făcea și gesturi pașnice: la 43 au predominat gesturile agresive imitate, la 13 cele pașnice. Toți au văzut modelul, deci nu există un grup care să nu fi văzut nimic.",
      status: "mic",
    },
  ],
  "protocol-bani": [
    {
      cite: "Schlenker, Forsyth, Leary & Miller, JPSP, 1980",
      n: "80 de studenți în primul experiment și alți 80 în al doilea",
      result:
        "În primul experiment, plata mică (0,50 dolari, nu 2,50) a schimbat părerea mai mult doar când nu se pomenea de morală. În al doilea, când banii erau dați pe față ca să accepte, a ieșit invers: plata mare a schimbat părerea mai mult.",
      status: "contestat",
    },
    {
      cite: "Linder, Cooper & Jones, JPSP, 1967",
      n: "2 experimente; rezumatul citit nu spune câți oameni",
      result:
        "Când omul se simțea liber să refuze, plata mică a schimbat părerea mai mult. Când libertatea era redusă, a ieșit invers: plata mare a schimbat-o mai mult.",
      status: "contestat",
    },
  ],
  "protocol-brady": [
    {
      cite: "Brady, Rathje, Globig & Van Bavel, PNAS Nexus, 2025",
      n: "4.821.006 mesaje, 27 de studii, cinci echipe; plus o refacere pe 849.266 de mesaje",
      result:
        "Fiecare cuvânt moral și emoțional: cu 13% mai multe distribuiri, interval 6–20%. Refacerea anunțată dinainte: +17%. Doi dintre autori sunt și ai studiului din 2017.",
      status: "ține",
    },
  ],
  "protocol-centola": [
    {
      cite: "Wan, Riedl & Lazer, PNAS, 2025",
      n: "0 oameni: simulări pe calculator și calcule, nu un experiment",
      result:
        "În cele mai multe situații simulate, un comportament s-a întins în rețelele la întâmplare la fel de departe sau mai departe decât în cele grupate. Rețelele grupate au câștigat cu cel puțin 5% doar în 22% din situații, și asta în condițiile cele mai bune pentru ele.",
      status: "contestat",
    },
    {
      cite: "Beaman, BenYishay, Magruder & Mobarak, American Economic Review, 2021",
      n: "200 de sate din Malawi, câte 50 pe fiecare fel de alegere a primilor fermieri, urmărite 3 ani (citită versiunea de lucru din 2020)",
      result:
        "La folosirea unei metode noi de plantat, în al doilea an, fermierii legați de doi oameni instruiți erau cu 3,9 puncte procentuale peste cei fără nicio legătură, iar cei legați de unul cu 1,2 puncte; diferența dintre două și una nu e sigură (p = 0,16). Studiul nu compară rețele grupate cu rețele la întâmplare.",
      status: "mic",
    },
  ],
  "protocol-conservare": [
    {
      cite: "Uzgiris, Child Development, 1964",
      n: "120 de copii de școală primară",
      result:
        "Ordinea a fost cea a lui Piaget: întâi materia, apoi greutatea, apoi volumul, cu fiecare dintre materialele încercate. Copiii care au ieșit din ordine au fost rari.",
      status: "ține",
    },
    {
      cite: "Elkind, Journal of Genetic Psychology, 1961",
      n: "copii de 5–11 ani, câte 25 la fiecare dintre cele 7 vârste",
      result:
        "Volumul vine ultimul, ca la Piaget: la 10 ani, conservarea apărea în 94% din cazuri la materie, 89% la greutate și 19% la volum. Cifrele sunt luate dintr-o pagină de curs care reproduce tabelul.",
      status: "ține",
    },
  ],
  "protocol-dunning": [
    {
      cite: "McIntosh, Moore, Liu & Della Sala, Royal Society Open Science, 2022",
      n: "151 de oameni cu date valabile",
      result:
        "Graficul cunoscut a apărut, dar venea aproape tot din scorurile la test, nu din felul în care oamenii se judecau. Cei slabi erau chiar mai puțin siguri pe ei decât cei buni.",
      status: "contestat",
    },
    {
      cite: "Jansen, Rafferty & Griffiths, Nature Human Behaviour, 2021",
      n: "circa 4.000 de oameni în fiecare din cele două studii",
      result:
        "Studiul a fost refăcut pe mult mai mulți oameni, la gramatică și logică. Cei cu rezultate slabe au fost mai puțin capabili să spună dacă au răspuns corect, ceea ce susține explicația inițială.",
      status: "ține",
    },
    {
      cite: "Gignac & Zajenkowski, Intelligence, 2020",
      n: "929 de oameni din populația generală",
      result:
        "Oamenii și-au estimat inteligența și au dat un test. Cu metode care nu sunt păcălite de felul în care e calculat graficul, cei slabi nu s-au judecat mai prost decât cei buni.",
      status: "contestat",
    },
  ],
  "protocol-fluenta": [
    {
      cite: "Ye et al., Nature Communications, 2026",
      n: "182 de studii, 31.184 de oameni",
      result:
        "Afirmațiile repetate par mai adevărate decât cele noi. După corectarea pentru studiile mici, efectul rămâne, dar e mic: g = 0,37, iar la titluri de știri g = 0,17.",
      status: "mic",
    },
    {
      cite: "Fazio & Sherry, Psychological Science, 2020",
      n: "24 de copii de 5 ani, 24 de copii de 10 ani și 32 de adulți",
      result:
        "Repetiția a făcut afirmațiile să pară mai adevărate la toate cele trei vârste, iar ce știau deja nu i-a protejat. Autoarea principală e aceeași ca în 2015.",
      status: "mic",
    },
  ],
  "protocol-halo": [
    {
      cite: "Guerin & Innes, Journal of General Psychology, 1981",
      n: "102 participanți în primul experiment",
      result:
        "Au repetat studiul lui Nisbett și Wilson, iar oamenii și-au dat seama că impresia generală le-a influențat notele. Autorii spun că datele nu dovedesc nici că oamenii știu, nici că nu știu.",
      status: "contestat",
    },
    {
      cite: "Niimi & Goto, PLOS ONE, 2023",
      n: "457 de adulți în experimentul 2",
      result:
        "Aceeași față a fost notată ca mai atrăgătoare când omul fusese descris ca foarte cinstit. Studiul măsoară fața, nu accentul sau gesturile.",
      status: "ține",
    },
  ],
  "protocol-ikea": [
    {
      cite: "Pelled, Demetriades & Walter, Psychology & Marketing, 2025",
      n: "5.454 de oameni, 55 de rezultate",
      result:
        "Ce faci tu ți se pare mai valoros: d = 0,57, la produse foarte diferite. Rezumatul nu spune cât rămâne după corecția pentru studii nepublicate.",
      status: "ține",
    },
  ],
  "protocol-lally": [
    {
      cite: "Buyalskaya et al., PNAS, 2023",
      n: "30.110 oameni care merg la sală și 3.124 de angajați din spitale",
      result:
        "Obiceiul de a merge la sală s-a format în luni, cu o mediană estimată între 122 și 226 de zile, iar spălatul pe mâini în spital în săptămâni. Autorii spun că nu există un număr magic de zile.",
      status: "ține",
    },
    {
      cite: "Singh, Murphy, Maher & Smith, Healthcare, 2024",
      n: "2.601 participanți din 20 de studii; timpul până la obicei apare în 4 dintre ele",
      result:
        "Mediana a fost de 59–66 de zile, iar de la om la om a variat între 4 și 335 de zile. Printre cele 4 studii e și Lally, iar 11 din cele 20 au fost notate ca nesigure.",
      status: "ține",
    },
  ],
  "protocol-neajutorare": [
    {
      cite: "Hiroto, Journal of Experimental Psychology, 1974",
      n: "96 de studenți, trei grupuri",
      result:
        "Oamenii care ascultaseră un zgomot puternic fără să-l poată opri au eșuat apoi să scape de el în peste 50% din cele 18 încercări. Cei care îl putuseră opri au eșuat în 13%, iar cei fără zgomot înainte în 11%.",
      status: "ține",
    },
    {
      cite: "Meine, Schüler, Richter-Levin, Scholz & Wessa, International Journal of Molecular Sciences, 2020",
      n: "80 de oameni analizați în primul studiu și 100 în al doilea",
      result:
        "În primul studiu, lipsa controlului nu a despărțit grupurile. În al doilea, cei fără control au scăpat mai puțin eficient în partea a doua a testului (p < 0,01), dar nu au devenit pasivi: s-au mișcat și au explorat mai mult.",
      status: "contestat",
    },
  ],
  "protocol-nocebo": [
    {
      cite: "Herrett et al., StatinWISE, BMJ, 2021",
      n: "200 de participanți; 151 au intrat în analiza principală",
      result:
        "Durerile musculare au fost la fel pe statină și pe placebo: diferență de −0,11 pe o scară de la 0 la 10, interval de la −0,36 la 0,14, p = 0,40. S-au comparat doar perioade cu statină și perioade cu placebo.",
      status: "ține",
    },
    {
      cite: "Cholesterol Treatment Trialists' Collaboration, The Lancet, 2022",
      n: "123.940 de oameni, din 19 studii cu statină sau placebo",
      result:
        "Dureri sau slăbiciune musculară au raportat 27,1% dintre cei cu statină și 26,6% dintre cei cu placebo. În primul an, doar cam una din 15 plângeri ale celor cu statină venea chiar de la statină.",
      status: "ține",
    },
  ],
  "protocol-numeracy": [
    {
      cite: "Stagnaro, Tappin & Rand, PNAS, 2023",
      n: "2.355 de oameni, eșantion reprezentativ pentru SUA",
      result:
        "Oamenii au citit mai corect tabelul când rezultatul convenea taberei lor, iar cei buni la numere au fost mai exacți în ambele cazuri. Abilitatea nu a mărit deloc părtinirea: legătura dintre ele a fost 0,002, p = 0,94.",
      status: "ține",
    },
    {
      cite: "McKenna & Dunning, Journal of Experimental Psychology: General, 2025",
      n: "2.799 de oameni în trei studii",
      result:
        "Când datele despre arme le conveneau politic, oamenii ajungeau mai des la concluzia corectă. Părtinirea asta nu a depins de cât de buni erau la numere.",
      status: "ține",
    },
  ],
  "protocol-replicare": [
    {
      cite: "Tyner et al., proiectul SCORE, Nature, 2026",
      n: "274 de rezultate din 164 de lucrări, 54 de reviste, publicate între 2009 și 2018",
      result:
        "S-au repetat 49,3% dintre lucrări, interval 43,8–54,7. Efectul din mijloc a scăzut de la r = 0,25 la r = 0,10. Am citit rezumatul.",
      status: "ține",
    },
  ],
  "protocol-schachter": [
    {
      cite: "Marshall & Zimbardo, Journal of Personality and Social Psychology, 1979 (citit prin cursul lui Knut Drewing, Universitatea din Gießen)",
      n: "85 de participanți",
      result:
        "Au repetat partea cu veselia: adrenalină sau placebo, plus un om vesel ori unul doar prietenos în cameră. Nu a apărut niciun efect în direcția așteptată, iar adrenalina a făcut starea mai degrabă neplăcută.",
      status: "mort",
    },
    {
      cite: "Erdmann & Janke, Biological Psychology, 1978",
      n: "72 de studenți bărbați",
      result:
        "Agitația a venit de la un medicament ascuns (efedrină). La furie și la bucurie, starea oamenilor s-a mutat după situație, cum spune teoria; la teamă nu.",
      status: "contestat",
    },
  ],
  "protocol-sherif": [
    {
      cite: "Kuroda et al., Communications Biology, 2022",
      n: "42 de oameni în perechi și 21 singuri",
      result:
        "Oamenii au estimat câte puncte văd pe ecran, alt stimul decât lumina lui Sherif: singuri, apoi în perechi, apoi din nou singuri. La a doua rundă făcută singuri, partenerii judecau mai asemănător decât la prima (d = 0,61).",
      status: "ține",
    },
    {
      cite: "Abrams, Wetherell, Cochrane, Hogg & Turner, British Journal of Social Psychology, 1990",
      n: "3 experimente, primul cu lumina lui Sherif; rezumatul nu spune câți oameni",
      result:
        "Cu aceeași lumină care pare că se mișcă, ceilalți din cameră au influențat norma care s-a format. Influența lor a scăzut când era mai limpede că fac parte din alt grup.",
      status: "mic",
    },
  ],
  "protocol-sm": [
    {
      cite: "Wiest, Lehner-Baumgartner & Baumgartner, Archives of Neurology, 2006",
      n: "1 pacient de 38 de ani, văzut de altă echipă, la Viena",
      result:
        "Avea ambele amigdale calcificate de aceeași boală și totuși făcea atacuri de panică din senin. Autorii spun că atacurile de panică nu depind în mod hotărâtor de o amigdală întreagă.",
      status: "ține",
    },
    {
      cite: "Khalsa et al., Journal of Neuroscience, 2016",
      n: "2 dintre cei trei pacienți din 2013, surorile gemene",
      result:
        "O substanță asemănătoare adrenalinei, dată în venă, le-a făcut anxioase pe amândouă, dar doar una a avut un atac de panică întreg. E aceeași echipă, cu altă metodă, deci nu o confirmare din afară.",
      status: "mic",
    },
  ],
  "protocol-vygotsky": [
    {
      cite: "Towsey & Macdonald, Mind, Culture, and Activity, 2009",
      n: "60 de oameni între 3 și 76 de ani, câte 10 pe grupă de vârstă",
      result:
        "Au repetat proba cu blocuri: scorul a crescut cu vârsta, iar cel mai mare salt a fost între 11 și 15 ani, puțin peste 25 de puncte procentuale. Între cei de 15 ani și adulți nu a fost o diferență mare.",
      status: "mic",
    },
    {
      cite: "de Lima Dias, Kafrouni, Baltazar & Stocki, Psicologia Escolar e Educacional, 2014",
      n: "20 de studenți între 18 și 24 de ani",
      result:
        "Au repetat aceeași probă, doar pe adulți, și toți au ajuns la un concept. Pașii nu au fost însă aceiași la toți; doar o parte au urmat ordinea descrisă de Vygotsky.",
      status: "mic",
    },
  ],
  "rationament-motivat": [
    {
      cite: "Ditto et al., Perspectives on Psychological Science, 2019",
      n: "peste 18.000 de oameni, în 51 de experimente",
      result:
        "Oamenii au notat mai bine aceeași informație când le susținea tabăra decât când o contrazicea: r = 0,245, un efect modest, dar constant. La liberali și la conservatori a fost aproape la fel: 0,235 și 0,255.",
      status: "ține",
    },
    {
      cite: "Hubeny, Nahon & Gawronski, Psychological Science, 2026",
      n: "1.411 adulți din SUA, în două experimente",
      result:
        "Oamenii au primit la întâmplare o tabără, deci nu știau dinainte mai mult despre ea. Tot au acceptat mai ușor informația care îi convenea taberei lor.",
      status: "ține",
    },
    {
      cite: "Maguire, Persson, Västfjäll & Tinghög, Medical Decision Making, 2022",
      n: "1.500 de oameni din SUA",
      result:
        "Republicani și democrați au citit aceleași cifre despre măsurile contra COVID-19. Nu a apărut niciun semn că ar fi interpretat cifrele după tabără; au judecat după ce credeau deja.",
      status: "contestat",
    },
  ],
  "reziduu-atentie": [
    {
      cite: "Newton et al., Journal of Applied Psychology, 2020",
      n: "346 de participanți în laborator; plus 20 de membri de echipaj, cu 477 de treceri între sarcini",
      result:
        "Cu cât oamenii s-au implicat mai mult în prima sarcină, cu atât le-a rămas mai mult gândul la ea, mai ales când rămăsese neterminată. Costul asupra sarcinii următoare a fost foarte mic, −0,02 în laborator, cu interval de la −0,051 la −0,001, și a dispărut când prima sarcină fusese terminată.",
      status: "mic",
    },
  ],
  "ruta-periferica": [
    {
      cite: "Ebersole et al., Many Labs 3, JESP, 2016, calitatea argumentului",
      n: "2.365 de oameni, în laborator",
      result:
        "Argumentele tari au convins mai mult decât cele slabe, dar celor cărora le place să gândească nu le-a păsat mai mult de calitatea argumentului decât celorlalți (p = 0,720). Cifrele sunt citite într-un catalog de repetări care citează articolul.",
      status: "contestat",
    },
    {
      cite: "Carpenter, Human Communication Research, 2015",
      n: "134 de rezultate adunate; rezumatul nu spune câți oameni",
      result:
        "Diferența dintre argumentele tari și cele slabe e, în general, mai mare când oamenii chiar se gândesc la mesaj, cum spune modelul. Rezumatul nu dă mărimea efectului.",
      status: "ține",
    },
    {
      cite: "Kumkale, Albarracín & Seignourel, Journal of Applied Social Psychology, 2010",
      n: "53 de studii, 4.502 oameni",
      result:
        "La oamenii fără o părere dinainte, sursa credibilă a cântărit mai mult când știau puțin despre subiect (0,75 față de 0,46). La cei cu părere formată, a contat cam la fel când subiectul îi privea puțin (0,31) și când îi privea mult (0,33).",
      status: "contestat",
    },
  ],
  sociometru: [
    {
      cite: "Mahadevan, Gregg & Sedikides, Journal of Personality and Social Psychology, 2019",
      n: "1.930 de oameni în patru studii: 940, 627, 104 și 259",
      result:
        "Cei care se simțeau mai acceptați aveau o stimă de sine mai mare, iar în două experimente acceptarea dată de cercetători a crescut-o. La fel a făcut și statutul, deci stima de sine nu măsoară doar apartenența.",
      status: "ține",
    },
    {
      cite: "Gerber & Wheeler, Perspectives on Psychological Science, 2009",
      n: "88 de studii experimentale; rezumatul nu dă numărul de oameni",
      result:
        "Respingerea coboară moderat starea de spirit, d = −0,50, și stima de sine, d = −0,70. Lovește și nevoia de apartenență, și nevoia de control.",
      status: "ține",
    },
    {
      cite: "Blackhart et al., Personality and Social Psychology Review, 2009",
      n: "192 de studii despre excludere; rezumatul nu dă numărul de oameni",
      result:
        "Acceptarea a crescut moderat stima de sine. Cei respinși nu au avut însă o stimă de sine mai mică decât cei din grupul neutru.",
      status: "contestat",
    },
  ],
  "somn-deplasare": [
    {
      cite: "Agarwal & Ananthakrishnan, Management Science, 2026",
      n: "aproape 7.000 de americani cu telefonul urmărit, cu acordul lor",
      result:
        "După ce și-au pus TikTok, cei care îl foloseau mult au stat cu 221 de minute mai mult pe telefon pe săptămână, mai ales noaptea. S-au culcat mai târziu și au dormit ceva mai puțin. La ceilalți, nicio schimbare. Comparație înainte și după, nu tragere la sorți. Am citit rezumatul.",
      status: "mic",
    },
  ],
  "transport-narativ": [
    {
      cite: "Rahmani, Montano, Groves & Green, Behavioural Public Policy, 2025",
      n: "77 de experimente, 377 de rezultate",
      result:
        "Filmele, serialele și poveștile la radio schimbă păreri și fapte, 0,236 abateri, interval 0,139–0,332, iar efectul se vede și după săptămâni. Față de aceeași informație spusă direct, povestea n-a ieșit sigur mai bună: 0,231, interval de la −0,133 la 0,595.",
      status: "ține",
    },
  ],
  "triada-intunecata": [
    {
      cite: "Knitter, Hoffmann, Eid & Koch, Frontiers in Psychology, 2024",
      n: "13.467 de oameni din 13 eșantioane la un chestionar scurt și 2.727 din 6 eșantioane la altul",
      result:
        "În chestionarele scurte, machiavelismul și psihopatia se amestecă, mai ales la întrebările despre răzbunare. Autorii citează sinteza lui Muris din 2017, unde legătura dintre cele două e 0,58, față de 0,38 și 0,34 la celelalte perechi.",
      status: "contestat",
    },
    {
      cite: "O'Boyle, Forsyth, Banks & McDaniel, Journal of Applied Psychology, 2012",
      n: "43.907 oameni din 245 de eșantioane",
      result:
        "Adunând studii din 1951 până în 2011, cele trei trăsături merg împreună, dar autorii le găsesc destul de diferite ca să fie tratate separat.",
      status: "ține",
    },
  ],
  "valoare-impartire": [
    {
      cite: "Scholz et al., PNAS Nexus, 2025",
      n: "572 de oameni scanați, 739 de mesaje, date brute din 16 studii",
      result:
        "Mesajele care au mers la mulți oameni au aprins mai tare, la cei scanați, zonele pentru răsplată și pentru gândul la ceilalți. Efect mic: d de circa 0,22. O legătură, nu o cauză.",
      status: "mic",
    },
  ],
};
