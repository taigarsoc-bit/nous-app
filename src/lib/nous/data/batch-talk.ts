import type { Entry } from "@/lib/nous/types";

// Discuția de vânzare, negocierea și cererea față în față.
export const batchTalk: Entry[] = [
  {
    id: "cifra-indrazneata",
    domain: "strategie",
    node: "acc",
    title: "Cine cere mult la început ia adesea mai mult, dar pierde mai des înțelegerea",
    kicker: "Petrowsky et al., Organizational Behavior and Human Decision Processes, 2025",
    summary:
      "O primă cifră îndrăzneață trage prețul final spre ea, dar rupe mai multe negocieri și îl supără pe celălalt. Așa arată 90 de studii puse la un loc și două experimente noi. Sfatul „vorbește tu primul” stă mult mai prost: când cercetătorii au ținut cont de studiile nepublicate, avantajul celui care începe aproape a dispărut. Pare să conteze cât ceri, nu cine deschide gura primul.",
    mechanism:
      "Prima cifră pare să devină un reper de la care pleacă răspunsul celuilalt. Cum anume, nu e limpede: ideea obișnuită, că o cifră mare te face să vezi părțile bune ale lucrului, a ieșit pe dos în experimentele noi. Rupturile se explică mai ușor. Cei care au primit o cifră prea mare s-au enervat și l-au găsit pe vânzător neplăcut.",
    substrate:
      "S-au măsurat prețul la care s-a ajuns, câte negocieri s-au rupt și ce părere a rămas despre celălalt. Aproape totul vine din laborator, de la cursuri sau din situații imaginate. Nu e o scanare a creierului.",
    evidence:
      "Organizational Behavior and Human Decision Processes, 2025, 191:104448, citit. Sinteză cu planul scris dinainte: 374 de rezultate din 90 de studii, 16.334 de oameni. Prima cifră îndrăzneață față de una moderată: preț mai bun pentru cel care cere (g = 1,14, interval 0,73–1,55; două corecturi pentru studii nepublicate îl coboară la 0,56 și 0,32), mai puține înțelegeri (g = −0,42, doar 13 rezultate) și un partener mai nemulțumit (g = −0,40). Cine începe față de cine răspunde: g = 0,42 la prima vedere; după patru corecturi, −0,13, −0,03, 0,10 și 0,32. Două experimente noi, cu planul scris dinainte, 1.052 și 1.069 de oameni din SUA puși în rolul cumpărătorului: cu cât a cerut vânzătorul mai mult, cu atât au urcat contraofertele și au scăzut șansa de înțelegere și părerea bună despre el. Când se discută mai multe lucruri, nu doar prețul, toate efectele sunt mai mici. Ames și Mason, Journal of Personality and Social Psychology, 2015, 108:254–274 (am citit rezumatul), cinci studii: unele intervale, de felul „între 7.200 și 7.600 de dolari”, au adus un preț mai bun fără să strice relația; rezumatul nu spune care anume.",
    signature: "„La cifra asta nici n-am mai răspuns.”",
    recognize:
      "Ai spus prețul și s-a făcut liniște. Sau omul a zis „mă mai gândesc”, fără nicio altă cifră. Ori suma a fost prea mare pentru el, ori a venit fără nicio explicație.",
    design:
      "Cere partea de sus a ce poți apăra și spune în aceeași frază de unde vine. La telefon sau față în față: „Cer 2.400 de lei: sunt 12 ore de lucru și două rânduri de corecturi.” Într-o ofertă scrisă, lasă o ușă deschisă: „Dacă e peste ce aveați în plan, spuneți-mi suma și văd ce scot din pachet.” Explicația și ușa sunt sfatul nostru, nu rezultatul studiului. Ține socoteala: din ultimele zece oferte, la câte n-a mai răspuns nimeni? Peste jumătate înseamnă că ceri prea mult; niciuna, că mai ai loc. Pragul e tot al nostru. Cu cine vrei să lucrezi ani la rând, cere mai aproape de ce aștepți.",
    refuse:
      "Nu cere de trei ori prețul doar ca „reducerea” de după să pară un cadou și nu spune că ai alt cumpărător dacă nu ai.",
    limits:
      "366 din cele 374 de rezultate vin din laborator, de la cursuri sau din situații imaginate, nu din vânzări adevărate, iar 77 din 90 de studii sunt din țări vestice. Despre înțelegeri pierdute sunt doar 13 rezultate. Numai șase studii își scriseseră planul dinainte, iar la preț cele mai multe verificări au găsit semne de studii nepublicate. Rezultatele diferă mult: uneori, cine a început a ieșit mai prost.",
    tags: ["petrowsky", "loschelder", "tocmeala", "ames", "mason"],
    related: ["ancorare", "suta-rotunda", "jumatatea-drumului", "usa-in-fata"],
    protocols: [
      {
        cite: "Petrowsky et al., OBHDP, 2025, cât de mare e prima cifră",
        n: "16.334 de oameni în toată sinteza; 187 de rezultate despre preț și 13 despre negocieri rupte",
        result:
          "Cifra îndrăzneață aduce un preț mai bun (g = 1,14; după corecturi, între 0,32 și 0,56), dar mai puține înțelegeri (g = −0,42) și un partener mai nemulțumit (g = −0,40).",
        status: "ține",
      },
      {
        cite: "Petrowsky et al., OBHDP, 2025, cine vorbește primul",
        n: "80 de rezultate din aceeași sinteză de 16.334 de oameni",
        result:
          "La prima vedere, cine începe iese mai bine (g = 0,42). După trei din patru corecturi pentru studii nepublicate, avantajul ajunge pe la zero.",
        status: "contestat",
      },
      {
        cite: "Petrowsky et al., OBHDP, 2025, experimentele 2a și 2b",
        n: "2.121 de oameni din SUA, în rolul cumpărătorului",
        result:
          "Cu cât vânzătorul a cerut mai mult, cu atât contraofertele au fost mai mari, iar șansa de înțelegere și părerea despre el, mai mici. Negocierile erau pe hârtie, nu cu bani adevărați.",
        status: "mic",
      },
    ],
  },
  {
    id: "suta-rotunda",
    domain: "strategie",
    node: "str",
    title: "Prețul rotund aduce oferte mai mici, dar se vinde mai ușor",
    kicker: "Backus, Blake & Tadelis, Journal of Political Economy, 2019 · Leib et al., 2021",
    summary:
      "Un anunț negociabil cu sumă rotundă primește oferte mai mici, dar se vinde mai repede și mai des decât unul cu sumă precisă. Așa a ieșit pe milioane de anunțuri de pe eBay. Cumpărătorii par să citească suta rotundă ca pe un „mai las din preț”. Când cumpărătorii se bat între ei pe același lucru, se întoarce pe dos: acolo suma rotundă a mers cu prețuri ceva mai mari.",
    mechanism:
      "O sumă rotundă pare pusă din ochi, de cineva care vrea să termine repede. Una precisă pare socotită, deci mai greu de mișcat. Semnalul e în parte adevărat: pe eBay, vânzătorii cu preț rotund chiar acceptau mai ușor aceeași ofertă. Mai e ceva: la o sumă precisă, cumpărătorul răspunde și el în pași mai mici.",
    substrate:
      "S-au numărat oferte, vânzări și prețuri adevărate, pe eBay și la case. Ce gândesc cumpărătorii e presupus din ce au făcut; nimeni n-a fost scanat.",
    evidence:
      "Journal of Political Economy, 2019, 127:1599–1628, citit pe secțiuni: 10,5 milioane de anunțuri negociabile de pe eBay, din SUA, 2012–2013, obiecte de colecție între 50 și 550 de dolari; 2,1 milioane s-au vândut. La multipli de 100 de dolari, prima ofertă a fost cu 8–12% mai mică și a venit cu 6–11 zile mai devreme, iar vânzarea a fost cu 15–25% mai probabilă decât la sumele precise de alături. Prețurile de tip 99 s-au purtat ca cele rotunde. Ca să nu fie de vină obiectele, autorii au comparat aceleași anunțuri britanice văzute de britanici, cu suma rotundă în lire, și de americani, cu suma schimbată în dolari: pe britanici rotundul i-a atras mult mai tare. În medie, prima ofertă e 63% din prețul cerut, iar vânzarea se face la 79%. Thomas, Simon și Kadiyali, Marketing Science, 2010, 29:175–190 (am citit rezumatul), altă echipă: și la case, prețurile cerute mai precise au mers cu prețuri de vânzare mai mari. Leib și colab., Management Science, 2021, 67:1048–1055 (am citit rezumatul): 1.809 oameni într-un experiment și 8.278 de locuințe vândute la Amsterdam în 2017, din care 70% peste prețul cerut. Acolo, fiecare treaptă de rotunjire a mers cu 0,6% în plus, în medie 2.099 de euro. Loschelder și colab., Psychological Science, 2016, 27:1573–1587 (am citit rezumatul), 1.320 de experți și amatori: la experți, prea multă precizie a stricat, dacă cifra nu era explicată.",
    signature: "„A pus 500 fix. Îi zic 400 și îl dă.”",
    recognize:
      "La „500 de lei, negociabil” îți vine să spui 400. La „485 de lei” îți vine să spui 460.",
    design:
      "Hotărăște întâi ce vrei: repede sau mai mult. Te grăbești? Pune suta rotundă. Ai timp? Pune suma socotită și arată socoteala în anunț: „480 de lei: 650 nou, scad doi ani de folosit”. La o ofertă trimisă unui client, la fel: „1.850 de lei, din care 1.200 manopera”, nu „vreo 2.000”. La cineva care se pricepe, nu pune o cifră ca 1.847,50 fără explicație. Probă: două lucruri asemănătoare, unul rotund și unul precis; notezi prima ofertă și câte zile au stat. Exemplele sunt ale noastre.",
    refuse:
      "Nu pune o cifră precisă ca să pară calculată dacă nu e. La întrebarea „de ce 487?” trebuie să ai un răspuns adevărat.",
    limits:
      "E vorba de prețuri la care se negociază, nu de prețul fix din magazin; acolo lucrează legea despre cifra din stânga. Anunțurile n-au fost trase la sorți, iar pe eBay erau obiecte de colecție, în SUA, acum peste zece ani. Nu am citit date din România sau de pe site-urile de anunțuri de la noi.",
    tags: ["backus", "tadelis", "leib", "ebay", "rotunjire", "tocmeala"],
    related: ["cifra-din-stanga", "cifra-indrazneata", "jumatatea-drumului", "ancorare"],
    protocols: [
      {
        cite: "Backus, Blake & Tadelis, J. Political Economy, 2019",
        n: "10,5 milioane de anunțuri negociabile de pe eBay, 2,1 milioane vândute",
        result:
          "La multipli de 100 de dolari, prima ofertă e cu 8–12% mai mică, dar vânzarea e cu 15–25% mai probabilă și vine mai repede. Sunt anunțuri adevărate, nu trase la sorți.",
        status: "ține",
      },
      {
        cite: "Leib, Köbis, Francke, Shalvi & Roskes, Management Science, 2021",
        n: "1.809 oameni în experiment și 8.278 de locuințe vândute la Amsterdam",
        result:
          "Suma precisă ajută vânzătorul când cumpărătorii trag în jos. Când se întrec și urcă peste prețul cerut, suma rotundă a mers cu prețuri mai mari: 0,6% la fiecare treaptă de rotunjire.",
        status: "mic",
      },
      {
        cite: "Loschelder, Friese, Schaerer & Galinsky, Psychological Science, 2016",
        n: "1.320 de experți și amatori, în cinci experimente",
        result:
          "La amatori, cu cât cifra e mai precisă, cu atât ține mai bine. La experți, de la un punct încolo strică: pare nepricepere, dacă nu e explicată.",
        status: "mic",
      },
    ],
  },
  {
    id: "jumatatea-drumului",
    domain: "strategie",
    node: "acc",
    title: "Oferta de la jumătatea drumului e primită mai des decât cele din jurul ei",
    kicker: "Backus et al., Quarterly Journal of Economics, 2020 · Keniston et al., 2024",
    summary:
      "Pe eBay, oferta pusă exact la mijloc între ultimele două cifre a fost acceptată mai des chiar și decât oferte puțin mai bune pentru celălalt. Același obicei s-a văzut la mașini rulate, case, despăgubiri și ricșe. Mijlocul sună drept, deși depinde de cât de departe a pornit fiecare.",
    mechanism:
      "„Ne întâlnim la jumătate” e ușor de spus și ușor de primit: niciunul nu pare că a pierdut. Dar jumătatea dintre cifre nu e jumătatea câștigului adevărat, fiindcă niciunul nu știe până unde ar fi mers celălalt. Autorii vorbesc despre un simț al dreptății; nu l-au măsurat.",
    substrate:
      "S-au numărat oferte făcute, acceptate și refuzate în negocieri adevărate, cu bani. Nimeni n-a fost întrebat ce simte și nimeni n-a fost scanat.",
    evidence:
      "Quarterly Journal of Economics, 2020, 135:1319–1361, citit în varianta de lucru din 2018: 25,4 milioane de negocieri de pe eBay. Circa 7% dintre oferte cad exact la mijloc între ultimele două cifre. Ele sunt acceptate cu 5–10 puncte procentuale mai des decât te-ai aștepta după mărimea lor, în orice moment al negocierii. În medie, prima ofertă e 61% din prețul cerut. Vânzătorii o acceptă pe loc în 33% din cazuri, o refuză în 40% și răspund cu altă cifră în 27%. Până la urmă, 45% din negocieri se încheie cu o înțelegere. Cele în care vânzătorul cedează foarte puțin la început se rup mai des. Keniston și colab., International Economic Review, 2024, 65:1911–1939 (am citit rezumatul): același tipar la mașini rulate, despăgubiri de asigurare, case, taxe vamale, un joc TV, eBay și ricșe. Ofertele de la mijloc sunt acceptate mai des, alungă mai rar partenerul și sunt urmate mai des de o altă jumătate.",
    signature: "„Hai să ne întâlnim la jumătate.”",
    recognize:
      "El a cerut 1.000, tu ai zis 800, el spune „hai 900”. Pare corect. Întreabă-te însă dacă 1.000 a fost vreodată un preț adevărat.",
    design:
      "Înainte să spui o cifră, socotește unde cade mijlocul, fiindcă acolo se ajunge des. El cere 1.000 și tu ai da cel mult 900? Dacă spui 900 din prima, mijlocul e 950. Dacă spui 800, cu un motiv adevărat, mijlocul e 900. Când vrei să închei, propune jumătatea pe față, la telefon sau pe mesaj: „Ați zis 1.000, eu 800. Facem 900 și vin azi după el?” Cu un furnizor poți face la fel la termen sau la cantitate. Exemplele sunt ale noastre; studiile arată doar că mijlocul e primit mai des.",
    refuse:
      "Nu umfla cifra de pornire doar ca mijlocul să cadă unde vrei tu. E aceeași păcăleală ca prețul vechi inventat.",
    limits:
      "Ofertele n-au fost trase la sorți: cine propune mijlocul poate fi și altfel mai împăciuitor. Pe eBay oamenii nu se văd. Cele două lucrări au un autor comun, deci nu sunt două echipe cu totul diferite. Nu am citit date din România. Mijlocul e un obicei, nu dovada că prețul e bun: compară-l cu ce cer alții.",
    tags: ["backus", "larsen", "keniston", "tadelis", "ebay", "tocmeala"],
    related: ["cifra-indrazneata", "suta-rotunda", "usa-in-fata", "ancorare"],
    protocols: [
      {
        cite: "Backus, Blake, Larsen & Tadelis, Quarterly Journal of Economics, 2020",
        n: "25,4 milioane de negocieri de pe eBay",
        result:
          "Oferta aflată exact la mijloc între ultimele două e acceptată cu 5–10 puncte procentuale mai des decât ar arăta mărimea ei, mai des chiar decât una puțin mai bună.",
        status: "ține",
      },
      {
        cite: "Keniston et al., International Economic Review, 2024",
        n: "șapte feluri de negocieri adevărate; numărul de oameni nu e în rezumat",
        result:
          "La mașini, case, despăgubiri, taxe vamale, ricșe, un joc TV și eBay, oferta de la mijloc e acceptată mai des și alungă mai rar partenerul.",
        status: "ține",
      },
    ],
  },
  {
    id: "cerere-de-aproape",
    domain: "strategie",
    node: "dmn",
    title: "Favorul cerut față în față se face mai des decât cel cerut prin telefon sau email",
    kicker: "Roghanizad & Bohns, Social Psychological and Personality Science, 2022",
    summary:
      "Când a fost cerut față în față, un mic favor l-au făcut patru prieteni din cinci; prin telefon, video sau mesaj înregistrat, doi-trei din cinci. Emailul, încercat separat, a mers cel mai prost. Cei care cereau nu se așteptau la diferențe așa de mari. Dacă nu poți merge la om, sună-l: a ajutat de două ori mai mult decât să-i scrii.",
    mechanism:
      "Cu omul în față e mai greu să spui nu și mai ușor să ai încredere. Un mesaj îl lași pe mai târziu, iar mai târziu îl uiți. Așa cred autorii; în experimentele acestea s-a numărat doar cine a ajutat.",
    substrate:
      "S-a numărat câți prieteni chiar au făcut favorul, adică au corectat o jumătate de pagină. Nu s-a vândut nimic și nu e o scanare a creierului.",
    evidence:
      "Social Psychological and Personality Science, 2022, 13:1163–1172, citit. Experimentul 1: 144 de oameni au rugat fiecare cinci prieteni să corecteze o jumătate de pagină, cu același text, pe o cale aleasă prin tragere la sorți. Din cinci au ajutat în medie 4,00 față în față, 2,86 la apel video, 2,44 la mesaj vocal, 2,21 la telefon și 2,13 la mesaj video. Experimentul 2, cu planul scris dinainte, 298 de oameni: 2,95 la telefon, 2,53 la apel video și 1,47 pe email. Înainte, cei puși pe email credeau că vor ajuta 2,99. Aceiași autori, Journal of Experimental Social Psychology, 2017, 69:223–226 (am citit prezentarea făcută de Association for Psychological Science): 45 de studenți au rugat fiecare zece necunoscuți să completeze un chestionar; și acolo față în față a mers mult mai bine, deși cei care cereau se așteptau la același rezultat.",
    signature: "„Dacă îmi scria, uitam. A venit la mine și am făcut-o pe loc.”",
    recognize:
      "Ai trimis aceeași rugăminte la zece oameni și ți-a răspuns unul. Întreabă-te pe câți dintre ei îi puteai suna.",
    design:
      "Împarte cererile în două. Cele mici pleacă pe mesaj. Cele care contează le ceri față în față sau, dacă nu se poate, la telefon: o colaborare, un termen mai lung la furnizor, un loc pe raftul cuiva. „Bună, am o rugăminte de zece minute. Pot să te sun acum?” După ce spune da, trimite linkul pe mesaj, ca să aibă ce face. În magazin, cere recenzia când omul e la casă, de la toți clienții, nu doar de la cei mulțumiți. La recenzii nu s-a testat, așa că încearcă: o săptămână ceri la casă, una pe email, și numeri câte vin.",
    refuse:
      "Nu profita de faptul că omului îi e greu să spună nu când ești în fața lui. La o vânzare, lasă-l să plece și să se gândească. Să-i dai impresia că nu poate pleca până nu semnează e practică agresivă: Legea 363/2007, anexa 1, practici agresive, punctul 1.",
    limits:
      "Sunt favoruri mici, cerute prietenilor, nu vânzări. Rezultatul l-au notat chiar cei care au cerut, iar în al doilea experiment aproape patru din zece n-au mai trimis rezultatul. Toate testele sunt ale aceleiași echipe. Cifra „de 34 de ori mai bine decât emailul”, care circulă mult, vine din testul lor mic din 2017; aici, telefonul a adus de două ori mai mult decât emailul, nu de zeci de ori.",
    tags: ["roghanizad", "bohns"],
    related: ["cerere-nerostita", "libertate-rostita", "mobilizare-fata", "simpatie"],
    protocols: [
      {
        cite: "Roghanizad & Bohns, SPPS, 2022, exp. 1",
        n: "144 de oameni care cer, 720 de prieteni rugați",
        result:
          "Din cinci prieteni au ajutat în medie 4,00 când au fost rugați față în față, 2,86 la apel video și între 2,1 și 2,4 la telefon sau prin mesaj înregistrat.",
        status: "mic",
      },
      {
        cite: "Roghanizad & Bohns, SPPS, 2022, exp. 2",
        n: "298 de oameni care cer, 1.490 de prieteni rugați",
        result:
          "Din cinci prieteni au ajutat în medie 2,95 la telefon, 2,53 la apel video și 1,47 pe email. Toți se așteptaseră la mai mult.",
        status: "mic",
      },
    ],
  },
  {
    id: "cerere-nerostita",
    domain: "strategie",
    node: "dmn",
    title: "Ne așteptăm la mai multe refuzuri decât primim",
    kicker: "Flynn & Lake, JPSP, 2008 · Zhao & Epley, Psychological Science, 2022",
    summary:
      "Când avem de cerut un ajutor, credem că trebuie să întrebăm cam de două ori mai mulți oameni decât e nevoie. Așa a ieșit la studenți care cereau favoruri unor necunoscuți și la voluntari care strângeau bani pentru bolnavi. Oamenii au și dat mai mult decât se aștepta cel care cerea. Altă echipă a găsit la fel: ceilalți ajută mai bucuroși decât credem noi.",
    mechanism:
      "Cel care cere se gândește la cât îl costă pe celălalt să ajute și uită cât de greu e să spui nu cuiva care te roagă. A doua echipă adaugă ceva: multora le face plăcere să ajute, iar noi nu ne așteptăm la asta. Cât trage fiecare la cântar nu se știe.",
    substrate:
      "S-a numărat câți oameni au trebuit rugați până s-au strâns destule „da” și s-a comparat cu ce credea înainte cel care cere. Nu e o scanare a creierului.",
    evidence:
      "Flynn și Lake, Journal of Personality and Social Psychology, 2008, 95:128–143, citit. Studiul 1, 42 de studenți din New York care aveau de strâns cinci chestionare completate de necunoscuți: credeau că vor ruga 20,5 oameni, au rugat 10,5. Studiul 2, 29 de studenți care cereau un telefon împrumutat sau să fie conduși până la sală: 8,6 așteptați, 5,1 în realitate. Studiul 3, pe teren, circa 90 de voluntari care strângeau bani pentru lupta cu cancerul de sânge: credeau că vor ruga 210 oameni, au rugat 122; așteptau 48,33 de dolari de om, au primit 63,80. Bohns, Current Directions in Psychological Science, 2016, 25:119–123 (am citit rezumatul): în studiile echipei, cu peste 14.000 de necunoscuți rugați, cel care cere crede că vor accepta mai puțini decât acceptă, în medie cu 48%. Zhao și Epley, Psychological Science, 2022, 33:1708–1731 (am citit rezumatul), altă echipă, 2.118 adulți din SUA: cine are nevoie de ajutor crede că ceilalți vor mai puțin să ajute, că se vor bucura mai puțin și că îi va încurca mai tare decât spun ei.",
    signature: "„N-am mai întrebat. Oricum zicea nu.”",
    recognize:
      "Ai scris mesajul și l-ai șters. Sau ai cerut atât de pe ocolite, încât celălalt n-a înțeles că ceri ceva.",
    design:
      "Fă o listă cu ce n-ai cerut luna asta de teamă: o recenzie, un termen mai lung la furnizor, o poză cu produsul de la un client, o filmare în atelierul cuiva. Notează cât crezi că vei primi. Cere pe rând, direct și cu un lucru anume: „Ne ajută o recenzie, bună sau rea. Vă trimit linkul?” Sau, la telefon: „Aș vrea să filmez la dumneavoastră joi, 20 de minute. Se poate? Dacă nu, e în regulă.” La sfârșitul lunii compari cu ce notaseși. Lista e ideea noastră, nu a studiilor.",
    refuse:
      "Nu apăsa pe jena omului. Un „da” spus doar ca să scape de tine nu e un acord. Dacă a spus nu, oprește-te: solicitarea persistentă și nedorită prin telefon sau email e practică agresivă, Legea 363/2007, anexa 1, practici agresive, punctul 3.",
    limits:
      "E vorba de favoruri și donații, nu de vânzări. La vânzare refuzul e regula: într-un studiu încă nepublicat într-o revistă, pe 11.627 de apeluri ale unei firme de telefonie, doar 5,5% s-au încheiat cu o vânzare (Manzoor, Ascarza și Netzer, 2025). Cele mai multe studii sunt din SUA, multe cu studenți. Cu prietenii ghicim mai bine decât cu necunoscuții. Unii participanți au renunțat înainte să ceară, deci au rămas cei mai curajoși.",
    tags: ["flynn", "bohns", "epley"],
    related: ["cerere-de-aproape", "libertate-rostita", "ignoranta-pluralista"],
    protocols: [
      {
        cite: "Flynn & Lake, JPSP, 2008",
        n: "42 de studenți în primul studiu, 29 în al doilea și circa 90 de voluntari în al treilea",
        result:
          "Credeau că trebuie să roage 20,5 oameni; au rugat 10,5. Voluntarii: 210 așteptați, 122 în realitate, iar donația medie a fost 63,80 de dolari, nu 48,33.",
        status: "ține",
      },
      {
        cite: "Zhao & Epley, Psychological Science, 2022",
        n: "2.118 adulți din SUA",
        result:
          "Cine are nevoie de ajutor crede că ceilalți vor mai puțin să ajute și că se vor bucura mai puțin decât spun ei înșiși.",
        status: "ține",
      },
      {
        cite: "Bohns, Current Directions in Psychological Science, 2016",
        n: "peste 14.000 de necunoscuți, în studiile aceleiași echipe",
        result:
          "Cei care cer subestimează câți vor accepta, în medie cu 48%. E o trecere în revistă a propriilor studii.",
        status: "ține",
      },
    ],
  },
  {
    id: "presupunerea-defectului",
    domain: "strategie",
    node: "pfc",
    title: "„Ce probleme are?” scoate mai mult adevăr decât „N-are probleme, nu?”",
    kicker:
      "Minson, VanEpps, Yip & Schweitzer, Organizational Behavior and Human Decision Processes, 2018",
    summary:
      "Puși să vândă un iPod care se blocase de două ori, oamenii au spus asta aproape mereu la „Ce probleme are?”, în șase cazuri din zece la „N-are probleme, nu?” și aproape niciodată la „Ce îmi poți spune despre el?”. Câștigau o parte din preț, deci aveau de ce să tacă. La întrebarea largă povesteau de husă și de muzică. Primești răspuns la ce întrebi, nu la ce ar trebui să știi.",
    mechanism:
      "Întrebarea arată cât știi. Cine pornește de la ideea că există un defect pare că se pricepe și că nu se lasă dus. În experiment, vânzătorii chiar l-au văzut așa, iar asta a explicat o parte din sinceritate. La o întrebare largă, poți răspunde cinstit și totuși să ocolești.",
    substrate:
      "S-a numărat câți au spus de defect, într-o discuție scrisă pe calculator și în una față în față. Obiectul și rolurile erau inventate, câștigul din preț era adevărat. Nu e o scanare a creierului.",
    evidence:
      "Organizational Behavior and Human Decision Processes, 2018, 147:76–93, citit. Studiul 3: 219 oameni în rolul vânzătorului unui iPod folosit care se blocase de două ori și își pierduse muzica; primeau 5% din preț. Au spus de defect 89% la „Ce probleme are?”, 61% la „N-are probleme, nu?” și 8% la „Ce îmi poți spune despre el?”. Studiul 2: 101 oameni, față în față, jucau angajatorul și știau că angajații se plânseseră; au recunoscut plângerile 100%, 39% și 12%. Studiul 1: 900 de oameni pe internet, despre propriile abateri de la serviciu: 28%, 19% și 0%. Studiul 4: când lucrul presupus e rar, cel care întreabă așa e văzut mai prost. Un studiu mai vechi, citat acolo (Schweitzer și Croson, 1999), avertizează: întrebați direct, oamenii tac mai rar, dar mint mai des în față.",
    signature: "„M-a întrebat direct ce are stricat. Ce era să-i zic?”",
    recognize:
      "Ai întrebat „e totul în regulă cu el?” și ți s-a răspuns „da, merge bine”. La o întrebare moale primești un răspuns moale.",
    design:
      "Când cumperi ceva folosit, alegi un furnizor sau angajezi, pornește de la ideea că există un minus: „Ce probleme are?”, „Când ați întârziat ultima dată o comandă și de ce?”. Pe mesaj merge la fel; în experiment discuția era scrisă. Când vinzi tu, spune defectul înainte să fie întrebat, cu poză: „Are o zgârietură pe spate, iar bateria ține o zi.” Când vrei părerea clienților, încearcă „Ce v-a încurcat la comandă?” în loc de „Totul a fost bine?”; mutarea asta e a noastră. Nu presupune lucruri rare sau grave: sună a acuzație.",
    refuse:
      "Nu tăcea despre un defect pe motiv că n-a întrebat nimeni. La o firmă, ascunderea unei informații esențiale e omisiune înșelătoare: Legea 363/2007, articolul 7.",
    limits:
      "Obiectul, slujba și rolurile erau inventate, iar oamenii erau din SUA. Toate cele patru studii sunt ale aceleiași echipe; n-am găsit o repetare făcută de altcineva. Întrebarea te ajută să afli, nu te apără: cere și actele, proba și garanția.",
    tags: ["minson", "schweitzer", "vanepps", "second-hand"],
    related: ["minus-recunoscut", "protocol-loftus", "urechea-si-argumentul"],
    protocols: [
      {
        cite: "Minson, VanEpps, Yip & Schweitzer, OBHDP, 2018, studiul 3",
        n: "219 oameni în rolul vânzătorului",
        result:
          "Au spus de defect 89% la „Ce probleme are?”, 61% la „N-are probleme, nu?” și 8% la „Ce îmi poți spune despre el?”.",
        status: "mic",
      },
      {
        cite: "Minson, VanEpps, Yip & Schweitzer, OBHDP, 2018, studiul 2",
        n: "101 oameni, față în față, în rolul angajatorului",
        result:
          "Au recunoscut plângerile angajaților 100%, 39% și 12%, la aceleași trei întrebări.",
        status: "mic",
      },
    ],
  },
  {
    id: "urechea-si-argumentul",
    domain: "strategie",
    node: "dmn",
    title: "Omul ascultat te place mai mult, dar nu se lasă convins mai ușor",
    kicker: "Santoro, Broockman, Kalla & Porat, PNAS, 2025",
    summary:
      "Aproape 1.500 de americani au vorbit câte zece minute, pe video, cu cineva care credea altceva decât ei; cei ascultați cu răbdare l-au plăcut mai mult, dar nu și-au schimbat mai mult părerea. Părerea a mișcat-o povestea pe care o spunea celălalt. Ascultatul n-a adăugat nimic sigur, nici pe loc, nici după cinci săptămâni. Ascultă ca să afli și ca omul să se simtă bine. Apoi spune și tu ceva nou.",
    mechanism:
      "Credem că ne convinge omul care ne place. Aici oamenii și-au schimbat părerea și după cineva pe care îl plăceau mai puțin, probabil fiindcă povestea le-a spus ceva ce nu știau. Simpatia și convingerea par să meargă pe drumuri mai despărțite decât credem.",
    substrate:
      "S-au măsurat răspunsuri la întrebări, pe loc și după cinci săptămâni: cât îl plac pe celălalt, ce cred despre imigranți, dacă susțin o măsură. Nu s-a vândut nimic și nimeni n-a fost scanat.",
    evidence:
      "PNAS, 2025, 122(8):e2421982122, citit: experiment cu planul scris dinainte, 1.485 de oameni din SUA, circa 10 minute pe video cu opt oameni pregătiți anume. S-a tras la sorți dacă aceștia ascultau cu răbdare și dacă spuneau povestea unui imigrant. Susțineau măsura discutată 33,6% după o discuție obișnuită, 34,5% după ascultat, 45,9% după poveste și 48,8% după amândouă. Ultimele două nu diferă sigur, iar după cinci săptămâni diferența era zero. Toți cei 17 oameni care au lucrat la experiment pariaseră pe varianta cu ascultat. Huang și colab., Journal of Personality and Social Psychology, 2017, 113:430–452, citit: 199 de perechi au vorbit 15 minute pe chat; cei puși să pună multe întrebări au fost plăcuți mai mult (5,79 față de 5,31 din 7), mai ales datorită întrebărilor care continuau ce spusese celălalt. În 2025 revista a publicat o corectură: greșeli mici de raportare, cu concluziile confirmate de o verificare independentă. Partea despre întâlniri rapide o lăsăm deoparte: alți cercetători au refăcut socoteala și le-a ieșit altceva (Kluger și Malloy, aceeași revistă, 2019), iar autorii i-au contrazis. Kluger și colab., Journal of Business and Psychology, 2023, 39:295–344 (am citit rezumatul), 664 de rezultate de la locul de muncă: cine se simte ascultat are relații mai bune (r = 0,51) și o muncă mai bună (r = 0,36; 0,21 fără datele în care omul se notează singur). Pe apeluri de vânzare sunt și cifrele firmei Gong, care vinde programe de analizat apeluri: în 326.000 de apeluri, la cele câștigate vânzătorul vorbea 57% din timp și punea 15–16 întrebări, la cele pierdute 62% și vreo 20. Diferențele sunt mici, iar firma are un interes.",
    signature: "„A fost tare drăguț, m-a ascultat. Tot nu iau.”",
    recognize:
      "Clientul pleacă zâmbind și nu cumpără. Ai întrebat mult și n-ai spus niciun lucru pe care să nu-l știe.",
    design:
      "Împarte discuția în două. Întâi o întrebare, apoi una care continuă răspunsul: „Ce vă supără la cel de acum?”, „Și cât de des pățiți asta?”. Pe urmă spune un lucru nou și adevărat, legat de ce ai auzit: „Ați zis că se descarcă la prânz. Uitați-l pe al meu, pornit de dimineață.” Pe mesaj, la fel: o întrebare, apoi un fapt sau o poză. Într-un clip nu poți asculta pe nimeni, așa că pune povestea unui client adevărat, cu acordul lui. Ordinea e propunerea noastră.",
    refuse:
      "Nu mima ascultatul și nu folosi ce ți-a spus omul la necaz ca să-l apeși unde îl doare.",
    limits:
      "E o discuție politică între necunoscuți, nu o vânzare; un experiment pe vânzări n-am găsit. Povestea era aceeași pentru toți: dacă asculți ca să alegi ce spui, câștigul poate fi altul, dar asta nu s-a măsurat. Un ajutor mic din ascultat nu se poate exclude. Autorii studiului cu întrebări spun că prea multe pot obosi omul. Experimentul lămurește și legea despre cele zece minute de ascultat: acolo ascultatul și povestea veneau împreună, aici au fost despărțite.",
    tags: ["santoro", "broockman", "kalla", "huang", "kluger", "gong"],
    related: ["canvass-adanc", "simpatie", "transport-narativ", "presupunerea-defectului"],
    protocols: [
      {
        cite: "Santoro, Broockman, Kalla & Porat, PNAS, 2025",
        n: "1.485 de oameni din SUA, discuții video de circa 10 minute",
        result:
          "Povestea a urcat sprijinul de la 33,6% la 45,9%. Cu ascultat pe deasupra, 48,8%, diferență nesigură care a dispărut în cinci săptămâni. Cel care asculta a fost plăcut mai mult.",
        status: "ține",
      },
      {
        cite: "Huang, Yeomans, Brooks, Minson & Gino, JPSP, 2017",
        n: "199 de perechi care au vorbit pe chat, în primul studiu",
        result:
          "Cine a pus mai multe întrebări, mai ales de continuare, a fost plăcut mai mult: 5,79 față de 5,31 din 7. Nu s-a măsurat nicio cumpărare.",
        status: "mic",
      },
      {
        cite: "Kluger et al., Journal of Business and Psychology, 2023",
        n: "664 de rezultate de la locul de muncă, 400.020 de observații",
        result:
          "Cine se simte ascultat are relații mai bune (r = 0,51) și o muncă mai bună (r = 0,36; 0,21 fără datele în care omul se notează singur). E o legătură, nu o cauză.",
        status: "ține",
      },
    ],
  },
  {
    id: "libertate-rostita",
    domain: "strategie",
    node: "acc",
    title:
      "„Sunteți liber să refuzați” pare să ajute, dar în studiile făcute cu grijă nu mai e sigur",
    kicker: "Fillon, Souchet, Pascual & Girandola, Meta-Psychology, 2023 · Carpenter, 2013",
    summary:
      "Se spune că o cerere încheiată cu „dar sunteți liber să refuzați” primește mult mai multe „da”, iar 52 de experimente puse la un loc chiar asta arată. Când cercetătorii au păstrat doar cele șapte studii făcute cu grijă, efectul n-a mai fost sigur. Pe email, prin poștă și pe internet nu e sigur nici când le aduni pe toate. Spune fraza fiindcă e corect s-o spui, nu fiindcă ar aduce vânzări.",
    mechanism:
      "Ideea e că omul căruia îi amintești că poate refuza nu se mai simte împins și nu se mai apără. Se potrivește cu legea despre reactanță. E o explicație frumoasă, dar aici nu știm sigur nici dacă efectul există.",
    substrate:
      "S-a numărat câți oameni au făcut ce li s-a cerut: au dat mărunțiș, au completat un chestionar, au răspuns la un mesaj. Nu e o scanare a creierului.",
    evidence:
      "Meta-Psychology, 2023, 7, MP.2020.2640, citit: sinteză cu planul scris dinainte, 52 de experimente, 19.528 de oameni, efect mediu g = 0,44, interval 0,36–0,51. Față în față 0,49; pe email 0,19, nesigur; prin scrisoare 0,02; pe internet −0,01; la telefon, un singur studiu, 0,43. Corecturile pentru studii nepublicate îl lasă pe la 0,34–0,38. Problema e calitatea: aproape 40% din studii nu spun dacă oamenii au fost împărțiți la întâmplare, iar la jumătate nu e sigur cum s-au numărat răspunsurile. La cele șapte cu risc mic de greșeală, efectul e 0,11, cu interval de la −0,18 la 0,40; unul dintre ele, pe email, a ieșit chiar pe minus. În primul studiu, din 2000, cu 80 de oameni, cererea de mărunțiș pentru autobuz urca de la 10% la 47,5%. Carpenter, Communication Studies, 2013, 64:6–17 (am citit rezumatul), 42 de studii: ajută la orice fel de cerere, mai puțin când omul hotărăște mai târziu.",
    signature: "„Mi-a zis că pot să refuz, așa că m-am uitat mai liniștit.”",
    recognize:
      "Vezi „fără nicio obligație”, „fără presiune” sau „decizia e a ta” lipite chiar de cerere.",
    design:
      "Spune-o când e adevărat și când omul chiar poate pleca ușor. Pe mesaj: „Vă trimit oferta. Dacă nu vă trebuie, spuneți-mi și nu vă mai scriu.” În magazin: „Probați-o liniștit, nu trebuie s-o luați.” Nu rescrie reclama de dragul ei: pe internet, în două teste mici, n-a arătat nimic. Dacă vrei să știi cum e la tine, trimite aceeași ofertă la două grupuri trase la sorți, cu și fără frază, și numără comenzile.",
    refuse:
      "Nu spune „sunteți liber să refuzați” dacă urmează trei telefoane. Solicitarea persistentă și nedorită prin telefon sau email e practică agresivă: Legea 363/2007, anexa 1, practici agresive, punctul 3.",
    limits:
      "Cele mai multe studii sunt din Franța, pe stradă, cu cereri mici făcute unor necunoscuți. N-am citit un test cu cumpărături scumpe. „Nu e sigur că ajută” nu înseamnă că strică: în cele mai multe studii fraza n-a făcut rău.",
    tags: ["fillon", "carpenter", "byaf"],
    related: ["reactanta", "cerere-de-aproape", "cerere-nerostita", "usa-in-fata"],
    protocols: [
      {
        cite: "Fillon, Souchet, Pascual & Girandola, Meta-Psychology, 2023",
        n: "19.528 de oameni, în 52 de experimente",
        result:
          "La grămadă, efectul e 0,44. La cele șapte studii cu risc mic de greșeală, 0,11, cu interval de la −0,18 la 0,40: poate fi și zero.",
        status: "contestat",
      },
      {
        cite: "Carpenter, Communication Studies, 2013",
        n: "42 de studii; numărul de oameni nu e în rezumat",
        result:
          "Fraza a crescut numărul de „da” la orice fel de cerere, mai puțin când hotărârea se lua mai târziu. Sinteza mai nouă a găsit că multe dintre studii sunt slabe.",
        status: "contestat",
      },
    ],
  },
  {
    id: "pretext-gol",
    domain: "strategie",
    node: "pfc",
    title: "„Pentru că” nu e o formulă magică",
    kicker: "Langer, Blank & Chanowitz, JPSP, 1978 · Folkes, JPSP, 1985",
    summary:
      "Se povestește că oamenii te lasă în față dacă spui „pentru că”, chiar și fără un motiv adevărat; în studiul din 1978 asta a mers doar la o rugăminte mică. La una mare, motivul gol n-a ajutat deloc. Altcineva a repetat testul de două ori și n-a mai văzut nicio diferență sigură. A contat în schimb cât de bun era motivul: „mi-e rău” a mers mai bine decât „nu vreau să aștept”.",
    mechanism:
      "Langer credea că, la lucruri mărunte, auzim doar forma „cer ceva, pentru că…” și nu mai ascultăm restul. Folkes a arătat că oamenii aud ce spui: un motiv care nu depinde de tine trece mai ușor decât unul de comoditate. Poate că la favoruri mărunte aproape toți spun da oricum, iar cuvântul nu mai are ce adăuga.",
    substrate:
      "S-a numărat câți oameni au lăsat pe altcineva în față la copiator. E un favor de un minut, nu o cumpărătură, și nimeni n-a fost scanat.",
    evidence:
      "Langer, Blank și Chanowitz, Journal of Personality and Social Psychology, 1978, 36:635–642, citit: 120 de oameni la un copiator dintr-o universitate din New York. Pentru 5 pagini au spus da 60% fără motiv, 93% la „pentru că trebuie să fac copii” și 94% la „pentru că mă grăbesc”, cu 15–16 oameni în fiecare grup. Pentru 20 de pagini: 24%, 24% și 42%; aici câștigul motivului adevărat e la limită. Folkes, aceeași revistă, 1985, 48:600–604, citit: în experimentele 2 și 3, cu 42 și 96 de oameni, fără motiv au spus da 93% și 83%, iar cu un motiv, gol sau adevărat, 94% și 73%. Aproape toți acceptau oricum, deci un câștig mic nu s-ar fi văzut. În primul experiment, „mi-e foarte rău” a convins 18 oameni din 19, „nu vreau să aștept” 13 din 19. În al patrulea, cu oameni puși să se gândească bine la o situație imaginată: fără motiv 58%, motiv gol 52%, motiv adevărat 92%.",
    signature: "„Pentru că e momentul? Și ce-mi spune asta?”",
    recognize:
      "Un „pentru că” după care nu vine nimic: „Alege-ne, pentru că meriți”, „Cumpără acum, pentru că e momentul”.",
    design:
      "Citește doar ce scrie după „pentru că”. Dacă omul nu află nimic nou, taie fraza. Pune un motiv adevărat acolo unde ceri mult și omul stă să se gândească. Pe pagină: „Cerem avans 30%, pentru că tăiem lemnul pe măsura dumneavoastră și nu îl mai putem vinde altcuiva.” La telefon: „Vă sun azi, pentru că vineri trimitem comanda la furnizor.” Lângă o căsuță din formular: „Telefonul, pentru că vă sună curierul.” La pagini și la reclame nu s-a testat; e sfatul nostru.",
    refuse:
      "Nu inventa motivul. „Dacă nu vând, îmi pierd serviciul” e practică agresivă: Legea 363/2007, anexa 1, practici agresive, punctul 7. Graba inventată e practică înșelătoare, punctul 7 din cealaltă listă a aceleiași anexe.",
    limits:
      "Grupurile din 1978 aveau 15–25 de oameni, toți la același copiator. La repetare, prea mulți spuneau da de la început, așa că un efect mic nu se poate exclude. O repetare mare și nouă n-am găsit. Rezultatul cu 92% vine dintr-o situație imaginată.",
    tags: ["langer", "folkes", "copiator", "xerox"],
    related: ["dar-asa-ca", "model-euristic", "termen-limita"],
    protocols: [
      {
        cite: "Langer, Blank & Chanowitz, JPSP, 1978, exp. 1",
        n: "120 de oameni la un copiator, câte 15–25 în fiecare grup",
        result:
          "Pentru 5 pagini: 60% fără motiv, 93% cu motiv gol, 94% cu motiv adevărat. Pentru 20 de pagini: 24%, 24% și 42%.",
        status: "contestat",
      },
      {
        cite: "Folkes, JPSP, 1985, exp. 2 și 3",
        n: "42 și 96 de oameni, tot la copiatoare",
        result:
          "Fără motiv 93% și 83%, cu motiv gol sau adevărat 94% și 73%: nicio diferență sigură. Aproape toți acceptau oricum.",
        status: "contestat",
      },
    ],
  },
  {
    id: "capete-calde",
    domain: "strategie",
    node: "ins",
    title: "Cald la început și la final, la obiect la mijloc: așa au fost clienții mai mulțumiți",
    kicker: "Packard, Li & Berger, Journal of Consumer Research, 2024 · Wang et al., 2017",
    summary:
      "La telefon, clienții au fost mai mulțumiți când angajatul era cald la început și la final, iar la mijloc vorbea la obiect. S-a văzut la un magazin online și la o companie aeriană. Căldura pusă la mijloc n-a ajutat. Într-un test, aceleași cuvinte așezate pe dos au plăcut mai puțin, deci contează și când le spui, nu doar câte sunt.",
    mechanism:
      "La început omul vrea să simtă că e binevenit, la mijloc vrea treaba rezolvată. Un „vă înțeleg perfect” spus când el așteaptă numărul coletului poate părea tras de timp. La final, o vorbă caldă lasă un gust bun. Așa cred autorii; clipă de clipă n-au măsurat.",
    substrate:
      "S-au numărat cuvintele calde și cele la obiect din fiecare replică și s-au legat de nota clientului. În teste, oamenii citeau o convorbire și spuneau cât ar fi de mulțumiți. Nu e o scanare a creierului.",
    evidence:
      "Journal of Consumer Research, 2024, 51:634–653, citit. 185 de apeluri la un magazin online mare și 204 la o companie aeriană din SUA, aproape 24.000 de replici. Autorii spun că și cumpărăturile din următoarele 30 de zile urmau același tipar la magazin, dar cifra e doar în anexă. Cu prima și ultima pătrime a convorbirii făcute mai calde, mulțumirea a urcat de la 4,61 la 5,10 din 7. În ultimul test, cu 154 de oameni și exact aceleași cuvinte, ordinea cald, la obiect, cald a primit 5,74, iar ordinea inversă 5,06. Cele patru experimente au avut 1.589 de oameni. Wang și colab., Journal of Consumer Research, 2017, 43:787–805, citit pe secțiuni: în poză, zâmbetul larg te face să pari mai cald, dar mai puțin priceput. La 324 de proiecte de pe Kickstarter, autorii cu zâmbet larg în poza de profil au avut de două ori mai multe distribuiri decât cei cu zâmbet mic (475 față de 225), dar au strâns jumătate din bani (10.179 de dolari față de 21.560). Acolo e o legătură, nu o cauză.",
    signature: "„M-a luat frumos, mi-a rezolvat repede și mi-a urat o zi bună.”",
    recognize:
      "Ia o convorbire sau un chat cu un client și subliniază vorbele calde. Dacă prima replică e „cu ce vă ajut?” și scuzele se adună la mijloc, sunt puse pe dos.",
    design:
      "Împarte discuția în patru. Prima pătrime, caldă: „Bună ziua, mă bucur că ați sunat. Cum vă pot ajuta?” Cele două din mijloc, fapte: „Coletul e la curier. Ajunge mâine, între 10 și 14.” Ultima, din nou caldă: „Mulțumesc că ați avut răbdare. Să vă bucurați de comandă!” Pe chat și pe email la fel: prima și ultima propoziție calde, restul la obiect; mutarea pe scris e a noastră. La poza de profil, dacă vinzi ceva scump sau riscant, încearcă un zâmbet mic în locul unuia larg.",
    refuse:
      "Nu acoperi cu vorbe calde un răspuns prost. „Ne pare nespus de rău” nu ține loc de termen și de bani înapoi.",
    limits:
      "Sunt apeluri de ajutor, nu de vânzare, în engleză, la două firme din SUA. Apelurile n-au fost trase la sorți, iar în teste oamenii au citit o convorbire, n-au purtat-o. Câștigul e de vreo jumătate de punct din șapte. S-a măsurat mai ales mulțumirea, nu vânzarea. La zâmbet s-au judecat poze, nu oameni în carne și oase.",
    tags: ["packard", "wang", "kickstarter"],
    related: ["eul-vanzatorului", "varf-final", "concret", "apel-recitat"],
    protocols: [
      {
        cite: "Packard, Li & Berger, Journal of Consumer Research, 2024",
        n: "389 de apeluri adevărate și 1.589 de oameni în patru experimente",
        result:
          "Clienții sunt mai mulțumiți când vorbele calde vin la început și la final, iar cele la obiect la mijloc: 5,74 față de 5,06 din 7 cu aceleași cuvinte puse pe dos.",
        status: "mic",
      },
      {
        cite: "Wang, Mao, Li & Liu, Journal of Consumer Research, 2017",
        n: "324 de proiecte de pe Kickstarter, plus patru experimente cu poze",
        result:
          "Zâmbetul larg pare mai cald, dar mai puțin priceput. Pe Kickstarter a mers cu de două ori mai multe distribuiri și cu jumătate din bani. E o legătură, nu o cauză.",
        status: "mic",
      },
    ],
  },
  {
    id: "apel-recitat",
    domain: "strategie",
    node: "ins",
    title: "La telefon, cine pare că citește de pe foaie primește mai puține „da”",
    kicker: "Benkí et al., 2011 · Conrad et al., 2013 · Broome, 2015",
    summary:
      "Oamenii sunați pentru un sondaj au acceptat mai rar când operatorul părea că citește și mai des când vorbea normal: nici repede, nici rar, cu câte o pauză și chiar cu câte un „ăă”. Să pară prietenos sau sigur pe el nu l-a ajutat. Prea multe bâlbâieli stricau și ele. Pare mai bine să suni ca un om decât ca o înregistrare.",
    mechanism:
      "O voce fără nicio pauză sună a text învățat, iar oamenilor probabil nu le plac discursurile citite. Prea multe pauze și bâlbâieli sună nepregătit. E presupunerea autorilor, nu o măsurătoare.",
    substrate:
      "S-au ascultat apeluri adevărate, s-au numărat cuvintele pe secundă, pauzele și „ăă”-urile și s-a văzut cine a acceptat. Se cerea un răspuns la sondaj, nu o cumpărătură. Nu e o scanare a creierului.",
    evidence:
      "Benkí și colab., lucrările secției de sondaje a American Statistical Association, 2011, p. 5947–5956, citit: 1.215 invitații telefonice făcute de 100 de operatori din Michigan. Cel mai des s-a acceptat la circa 3,5 cuvinte pe secundă, în engleză, și cu cel puțin o pauză, dar nu mai mult de una la două replici. Cam 40% din apeluri n-aveau nicio pauză și mergeau mai slab. Conrad și colab., Journal of the Royal Statistical Society A, 2013, 176:191–210 (am citit rezumatul), 1.380 de apeluri din aceeași colecție: cel mai bine au mers cei cu câțiva „ăă”, nici fără, nici prea mulți; iar când cei doi vorbeau unul peste altul, urma mai des un refuz. Broome, Journal of Official Statistics, 2015, 31:611–625, citit: 3.403 ascultători au dat note primelor secunde din 283 de apeluri ale aceleiași colecții, făcute de 49 de operatori. Din douăsprezece însușiri, una singură s-a legat de rezultat: cei care păreau că citesc au primit mai puține acceptări (p = 0,01). „Prietenos”, „priceput” sau „sigur pe el” n-au contat.",
    signature: "„Suna ca o înregistrare. Am închis.”",
    recognize:
      "Înregistrează deschiderea ta de apel. Dacă o spui de două ori la fel, cuvânt cu cuvânt și fără nicio pauză, celălalt aude foaia.",
    design:
      "Nu citi. Scrie pe foaie trei idei, nu fraze: cine ești, de ce suni, ce ceri. Spune-le cu vorbele tale și oprește-te după prima întrebare: „Bună ziua, sunt Mihai, de la magazinul de unde ați luat masa. Ați spus că vă putem suna cu oferte, iar eu am un ulei pentru ea. Aveți un minut?” Nu vorbi peste om. La un mesaj vocal sau la un clip în care vorbești la cameră, fă aceeași probă: o variantă citită, una din idei, și întreabă doi oameni care sună a om. Mutarea la clipuri e a noastră.",
    refuse:
      "Nu suna cu oferte pe cine nu ți-a dat dinainte acordul: Legea 506/2004, articolul 12. Nu ascunde că suni ca să vinzi: OUG 34/2014, articolul 8, cere să spui de la început cine ești și că apelul e comercial, iar omul e legat abia după ce semnează oferta sau își trimite acordul în scris. Dacă vorbește un robot, spune că e robot.",
    limits:
      "E o legătură, nu un experiment: poate că operatorii buni vorbesc natural și mai fac și altceva bine. Prima analiză nu ține cont că același operator a dat multe telefoane; autorii o spun singuri. Sunt sondaje din SUA, în engleză, așa că cele 3,5 cuvinte pe secundă nu se mută la română. Toate cele trei studii pornesc de la aceeași colecție de apeluri și de la aceeași echipă. La note s-au încercat douăsprezece însușiri și a ieșit una, deci poate fi și un pic de întâmplare.",
    tags: ["benki", "conrad", "broome", "telemarketing"],
    related: ["capete-calde", "urechea-si-argumentul", "cunoastere-persuasiunii"],
    protocols: [
      {
        cite: "Benkí, Broome, Conrad, Groves & Kreuter, 2011",
        n: "1.215 apeluri făcute de 100 de operatori",
        result:
          "Cele mai multe acceptări au venit la o viteză potrivită, circa 3,5 cuvinte englezești pe secundă, și cu câteva pauze. Fără nicio pauză a mers mai slab.",
        status: "mic",
      },
      {
        cite: "Broome, Journal of Official Statistics, 2015",
        n: "283 de apeluri ale 49 de operatori, notate de 3.403 ascultători",
        result:
          "Cei care păreau că citesc au primit mai puține acceptări (p = 0,01). Celelalte unsprezece însușiri, printre care „prietenos” și „sigur pe el”, n-au avut nicio legătură cu rezultatul.",
        status: "mic",
      },
      {
        cite: "Conrad et al., Journal of the Royal Statistical Society A, 2013",
        n: "1.380 de apeluri înregistrate",
        result:
          "Cel mai des s-a acceptat la operatorii cu câțiva „ăă”: nici perfecți, nici bâlbâiți. Vorbitul unul peste altul a mers cu mai multe refuzuri.",
        status: "mic",
      },
    ],
  },
  {
    id: "trei-secunde",
    domain: "strategie",
    node: "pfc",
    title: "Câteva secunde de tăcere au adus înțelegeri ceva mai bune pentru amândoi",
    kicker: "Curhan, Overbeck, Cho, Zhang & Yang, Journal of Applied Psychology, 2022",
    summary:
      "Când unul dintre negociatori a tăcut câteva secunde înainte să răspundă, cei doi au ajuns la o înțelegere ceva mai bună pentru amândoi. Se spune că după preț trebuie să taci, ca să-l faci pe celălalt să cedeze. Aici n-a ieșit așa: tăcerea n-a schimbat cine ia mai mult. A dat timp de gândit.",
    mechanism:
      "Fără pauză, răspunzi din reflex și vă bateți pe o singură cifră. În tăcere îți vine mai ușor ideea unui schimb: eu plătesc acum, tu livrezi mai repede. Cei puși să tacă au spus că s-au gândit mai mult și au văzut mai puțin negocierea ca pe o luptă în care unul pierde ce câștigă celălalt. E o explicație probabilă.",
    substrate:
      "S-au numărat secundele de tăcere și punctele strânse de amândoi într-un joc de negociere. Nu e o vânzare adevărată și nu e o scanare a creierului.",
    evidence:
      "Journal of Applied Psychology, 2022, 107:78–94, citit în varianta autorilor. Studiul 1, 124 de oameni: tăcerile de peste 3 secunde au mers împreună cu înțelegeri mai bune. Studiul 2, 206 studenți, adică 103 perechi, negociau o angajare cu șase puncte de discutat. Când măcar unul fusese sfătuit să numere în gând până la 20 înainte să vorbească, cei doi au strâns împreună 8.146 de puncte; fără sfat, 6.990 (p = 0,007). Doi tăcuți n-au făcut mai bine decât unul, iar cine ia mai mult nu s-a schimbat. Studiul 3: a ajutat tăcerea celui cu rang mai mare, nu a celui cu rang mai mic. Studiul 4, cel mai mare, cu peste 600 de studenți: câștigul a fost mic, 7.813 puncte față de 7.646 (p = 0,02).",
    signature: "„Lasă-mă o clipă să mă gândesc.”",
    recognize:
      "Răspunzi la fiecare cifră în aceeași secundă și de zece minute vorbiți doar despre preț.",
    design:
      "Când auzi o cifră sau o condiție, spune „Lasă-mă o clipă” și numără în gând până la zece. În studiu sfatul era până la 20, dar pauzele ieșeau mai scurte. Folosește pauza ca să cauți un schimb, nu ca să te uiți urât: termen, cantitate, garanție, livrare. La telefon, anunță pauza, ca omul să nu creadă că s-a întrerupt: „Stați puțin, socotesc.” Pe mesaj, scrie „Revin într-o oră cu o variantă” și chiar revino. Mutarea la telefon și pe mesaj e a noastră.",
    refuse:
      "Nu folosi tăcerea ca pedeapsă sau ca să-l sperii pe celălalt. În studiu nici n-a mers așa.",
    limits:
      "Sunt studenți americani, în negocieri de laborator, la o singură echipă; o repetare făcută de alții n-am întâlnit. Câștigul mare e din studiul mai mic; în cel mai mare e de vreo 2%. Toate jocurile aveau mai multe lucruri de împărțit; la un preț și atât, nu știm. Dacă ai mai puțină putere decât celălalt, pauza n-a ajutat. Autorii avertizează că în alte țări tăcerea se poate citi altfel.",
    tags: ["curhan", "overbeck", "tocmeala"],
    related: ["jumatatea-drumului", "cifra-indrazneata", "sisteme-duale"],
    protocols: [
      {
        cite: "Curhan et al., Journal of Applied Psychology, 2022, studiul 2",
        n: "206 studenți, în 103 perechi",
        result:
          "Cu măcar un om sfătuit să tacă înainte să răspundă, perechea a strâns 8.146 de puncte, față de 6.990. Împărțeala dintre ei nu s-a schimbat.",
        status: "mic",
      },
      {
        cite: "Curhan et al., Journal of Applied Psychology, 2022, studiul 4",
        n: "peste 600 de studenți, din două clase",
        result: "Câștigul s-a repetat, dar mic: 7.813 puncte față de 7.646, p = 0,02.",
        status: "mic",
      },
    ],
  },
  {
    id: "eul-vanzatorului",
    domain: "strategie",
    node: "dmn",
    title: "„Mă ocup eu” mulțumește clientul mai mult decât „ne ocupăm noi”",
    kicker: "Packard, Moore & McFerran, Journal of Marketing Research, 2018",
    summary:
      "Oamenii puși în locul clientului au fost mai mulțumiți de un răspuns scris cu „eu” decât de același răspuns scris cu „noi”. Firmele fac pe dos: toate cele 40 de magazine online încercate au răspuns cu „noi”, iar managerii cred că așa e bine. La un magazin adevărat, clienții cărora li s-a scris mai mult cu „eu” au și cumpărat mai mult în următoarele trei luni, dar acolo e doar o legătură.",
    mechanism:
      "„Eu” arată că un om anume a auzit și face ceva. „Noi” poate fi oricine, deci nimeni. În teste, „eu” l-a făcut pe angajat să pară că îi pasă și că se mișcă, iar asta a explicat o parte din mulțumire.",
    substrate:
      "S-au numărat cuvintele din emailuri și dolarii cheltuiți în 90 de zile; în teste, oamenii au dat note punându-se în locul clientului. Nu e o scanare a creierului.",
    evidence:
      "Journal of Marketing Research, 2018, 55:541–555, citit în varianta autorilor. Teren: 1.277 de discuții pe email ale unui magazin online mare, din 2004, legate de contul clientului. Mai mult „eu” în răspuns a mers cu cumpărături mai mari în următoarele 90 de zile; „noi” și „dumneavoastră” n-au avut nicio legătură. Test cu răspunsuri adevărate de la șase firme, 211 studenți canadieni: cu „eu” în loc de „noi”, mulțumirea a urcat de la 4,48 la 5,32 din 7, iar dorința de a mai cumpăra, de la 4,40 la 5,07. Alt test, cu 159 de oameni, arată că „eu” ajută, nu că „noi” strică. Din 40 de magazine online mari, toate au folosit „noi” și doar 45% măcar un „eu”. Dintre 67 de manageri întrebați, 92% au ales varianta cu „noi”.",
    signature: "„Mi-a scris «mă uit eu acum și revin». Știam cine se ocupă.”",
    recognize:
      "Deschide ultimele zece răspunsuri către clienți și caută ce face un om anume. Dacă găsești doar „vom analiza” și „vă vom contacta”, răspunde o firmă, nu cineva.",
    design:
      "Semnează cu numele tău și scrie la persoana întâi ce faci: „Am verificat coletul, e la Cluj. Sun eu curierul azi și vă scriu până la ora 17. Ana”. La telefon: „Stați să mă uit eu.” Păstrează „noi” pentru ce ține de firmă: „livrăm de luni până vineri”. Probă: la jumătate din răspunsuri, trase la sorți, scrii cu „eu”, la cealaltă jumătate cu „noi”, și compari notele clienților.",
    refuse:
      "Nu semna cu un om care nu există și nu scrie „mă ocup eu” dacă răspunde un robot sau nu se ocupă nimeni.",
    limits:
      "Pe teren e o legătură: poate că angajații buni spun „eu” și rezolvă și mai bine. Emailurile sunt din 2004 și în engleză, unde „eu” se scrie mereu. În română persoana stă de obicei în verb („verific”, „mă uit”), iar asta nu s-a testat. În teste, oamenii își închipuiau că sunt clienți. O repetare făcută de altă echipă n-am întâlnit.",
    tags: ["packard", "mcferran", "pronume"],
    related: ["capete-calde", "concret", "simpatie"],
    protocols: [
      {
        cite: "Packard, Moore & McFerran, JMR, 2018, studiul 1",
        n: "1.277 de discuții pe email, legate de contul clientului",
        result:
          "Mai mult „eu” în răspunsul angajatului a mers cu cumpărături mai mari în următoarele 90 de zile. „Noi” n-a avut nicio legătură. Nu e un experiment.",
        status: "mic",
      },
      {
        cite: "Packard, Moore & McFerran, JMR, 2018, studiul 2",
        n: "211 studenți canadieni",
        result:
          "Același răspuns, cu „eu” în loc de „noi”: mulțumire 5,32 față de 4,48 din 7, dorința de a mai cumpăra 5,07 față de 4,40.",
        status: "mic",
      },
    ],
  },
];
