import type { Entry } from "@/lib/nous/types";

// De ce revin oamenii: încredere, obicei, așteptare, greșeli reparate.
export const batchLoyal: Entry[] = [
  {
    id: "cupon-reparator",
    domain: "strategie",
    node: "ins",
    title: "După o întârziere, scuzele singure n-au ajutat; un cupon mic, puțin",
    kicker:
      "Halperin, Ho, List & Muir, The Economic Journal, 2022 · Jenkins, Fombelle & Steffel, Journal of Consumer Research, 2026",
    summary:
      "La 1,5 milioane de clienți Uber ajunși cu întârziere, un e-mail cu scuze n-a crescut cheltuielile de după, iar un cupon de 5 dolari le-a crescut cu cam 1%. La o firmă americană care livrează mâncare, cei sunați cu scuze pentru câteva minute de întârziere au comandat apoi mai rar decât cei cărora nu li s-a spus nimic. Poate abia scuza i-a făcut s-o observe.",
    mechanism:
      "O scuză nu costă nimic, deci o poate trimite oricine. Un cupon costă, așa că pare mai credibil și dă un motiv să mai încerci o dată. Iar când omul n-a observat întârzierea, scuza i-o arată. Sunt explicațiile autorilor, probabile; ultima e sprijinită și de experimente.",
    substrate:
      "Nu e o scanare a creierului. S-au numărat banii cheltuiți, cursele și comenzile de după, timp de patru până la 13 săptămâni, iar pe eBay, câți oameni și-au retras nota slabă.",
    evidence:
      "Halperin și colab., The Economic Journal, 2022, 132:273–298, citit în varianta autorilor din decembrie 2018; trei dintre ei lucrau și la Uber. SUA, 2017: oameni ajunși cu vreo 10–15 minute mai târziu decât scria în aplicație primeau după o oră, la întâmplare, nimic, un cupon de 5 dolari, una din trei scuze ori scuză și cupon. Cuponul, singur sau lângă o scuză simplă: +1,5% cheltuieli în prima săptămână, cel mult vreun procent după 12. Scuza singură: nimic sigur, iar cea cu „lucrăm ca să fie mai bine”, −1,6% după opt săptămâni. La a treia întârziere, încă o scuză cu cupon a mers sigur mai prost decât tăcerea. Jenkins, Fombelle și Steffel, Journal of Consumer Research, 2026, 53:1–21, citit pe secțiuni: 3.083 de clienți cu cel mult 15 minute întârziere, care nu se plânseseră. Patru săptămâni n-a fost sunat nimeni; alte patru, cei cu comanda întârziată au fost sunați cu scuze. În 90 de zile au mai comandat 78,8% dintre cei nesunați și 74,8% dintre cei sunați. În scenarii imaginate, simpla veste despre noua oră n-a scăzut sigur mulțumirea, iar după o plângere scuza a crescut-o. Cohen, Fiszer și Kim, Management Science, 2022, 68:2432–2464, citit pe secțiuni: 3.943 de clienți ai firmei de curse Via. Un credit de 5 dolari: +12% cheltuieli în patru săptămâni, dar numai după așteptări lungi. Mesajul de scuze și cursa făcută gratuită: nicio diferență. Pe eBay Germania a ieșit invers: din 632 de oameni rugați să-și retragă nota slabă, au acceptat 45% după scuze și 21% când li se ofereau la schimb 2,50 sau 5 euro (Abeler și colab., Economics Letters, 2010, 107:233–235, citit în varianta de lucru).",
    signature: "„Nici nu observasem că întârzie, până m-au sunat să-și ceară scuze.”",
    recognize:
      "Citește mesajul pe care îl trimiți după o greșeală. Omul știa deja că ceva n-a mers sau află de la tine? Și are în el ceva care te costă pe tine, sau doar vorbe?",
    design:
      "Întâi uită-te dacă omul a observat. La o întârziere mică, de care n-a întrebat nimeni, spune doar noua oră, fără scuze: „Ajunge pe la 19:20.” Când s-a plâns sau a pierdut timp din vina ta, spune într-un rând ce s-a întâmplat și pune lângă scuză un cupon: „A ajuns cu două zile mai târziu decât am promis. Ai 15 lei la următoarea comandă, se scad singuri.” Nu promite „nu se va mai întâmpla” dacă n-ai reparat cauza. La a treia problemă cu același om, nici scuza cu cupon n-a mai ajutat: repară întâi. La un clip, nu începe cu „scuzați sunetul”: poate nu l-a observat nimeni. Suma și clipul sunt ideile noastre.",
    refuse:
      "Nu tăcea despre o problemă care îl costă pe om bani, timp sau sănătate doar fiindcă n-a observat-o. Nu-i cere să-și schimbe recenzia ca să primească banii: prezentarea înșelătoare a recenziilor e pe lista neagră (Legea 363/2007, anexa 1, practici înșelătoare, punctul 27).",
    limits:
      "Câștigul din cupon e mic, cam un procent: într-un magazin mic nu-l vei vedea în cifre. Sunt curse și mâncare comandată, în SUA, unde treci ușor la altă firmă; la un colet nu știm. Testul cu telefoanele a schimbat regula după patru săptămâni, nu la fiecare client, deci o parte din diferență poate veni din perioadă. Doar vreo 30% dintre e-mailurile Uber au fost deschise, iar pe eBay nota nu e o cumpărătură.",
    tags: ["halperin", "jenkins", "steffel", "abeler", "ebay", "cupon"],
    related: [
      "plangere-ascultata",
      "remedierea-ingrata",
      "asimetria-sosirii",
      "remanenta-amagirii",
      "o-parte-din-bani-fara-retur",
    ],
    protocols: [
      {
        cite: "Halperin, Ho, List & Muir, The Economic Journal, 2022",
        n: "1,5 milioane de clienți Uber din SUA, în opt grupuri trase la sorți",
        result:
          "Cupon de 5 dolari, singur sau cu o scuză simplă: +1,5% cheltuieli în prima săptămână, cel mult +1% după 12. Scuza singură: nimic sigur. A treia scuză, cu cupon: sigur pe minus.",
        status: "mic",
      },
      {
        cite: "Jenkins, Fombelle & Steffel, J. Consumer Research, 2026, studiul 1",
        n: "3.083 de clienți ai unei firme americane care livrează mâncare, cu cel mult 15 minute întârziere",
        result:
          "Au mai comandat în 90 de zile 74,8% dintre cei sunați cu scuze și 78,8% dintre cei cărora nu li s-a spus nimic. S-au schimbat perioadele, nu s-au tras oamenii la sorți.",
        status: "mic",
      },
      {
        cite: "Cohen, Fiszer & Kim, Management Science, 2022",
        n: "3.943 de clienți ai firmei de curse Via, după o așteptare sau un drum prea lung",
        result:
          "Un credit de 5 dolari a adus +12% cheltuieli în patru săptămâni, dar numai după așteptări lungi. Mesajul de scuze și cursa făcută gratuită n-au schimbat nimic.",
        status: "mic",
      },
    ],
  },
  {
    id: "remedierea-ingrata",
    domain: "strategie",
    node: "acc",
    title: "Nu s-a confirmat că o greșeală bine reparată face clientul mai fidel",
    kicker: "de Matos et al., JSR, 2007 · Knox & van Oest, Journal of Marketing, 2014",
    summary:
      "Se spune că un client căruia i-ai rezolvat frumos o problemă îți rămâne mai fidel decât unul care n-a avut-o, dar studiile puse la un loc nu arată asta. Oamenii sunt uneori mai mulțumiți după o reparație bună, însă nu spun că ar cumpăra mai des. La 20.000 de clienți noi ai unui magazin, rezolvarea a micșorat pierderea de după o plângere, dar aproape niciodată n-a șters-o.",
    mechanism:
      "O rezolvare bună surprinde, iar surpriza ridică nota dată pe loc. Omul a aflat însă și că la tine se poate strica ceva. Cumpărăturile bune de dinainte par să-l ajute să treacă peste. E o explicație probabilă.",
    substrate:
      "Nu e o scanare a creierului. În sinteză, oamenii au dat note și au spus ce ar face. La magazin s-au numărat comenzi, plângeri și rezolvări adevărate.",
    evidence:
      "De Matos, Henrique și Rossi, Journal of Service Research, 2007, 10:60–77 (am citit rezumatul, care nu dă mărimi): sinteză. Un necaz rezolvat ridică sigur mulțumirea peste cea a clienților fără probleme, dar nu și dorința de a cumpăra din nou, recomandările sau părerea despre firmă. Michel și Meuter, International Journal of Service Industry Management, 2008, 19:441–457 (am citit rezumatul): peste 11.000 de clienți ai unei bănci, întrebați. Efectul există, dar e foarte rar, iar diferențele sunt mici. Knox și van Oest, Journal of Marketing, 2014, 78:42–57 (am citit rezumatul): 20.000 de clienți noi ai unui magazin online și pe catalog, urmăriți doi ani și jumătate. După o plângere a crescut mult șansa ca omul să nu mai cumpere. Cumpărăturile de dinainte slăbeau efectul, iar o a doua problemă venită repede îl întărea. Altfel, relația revenea curând la normal. Rezolvarea a tras înapoi, dar aproape niciodată până la capăt. Edström și colab., Journal of Service Theory and Practice, 2022, 32:1–13, citit: 150 de suedezi și-au închipuit că au primit la hotel o cameră mai mică decât cea plătită cu 1.500 de coroane. Cu 1.204 coroane înapoi au ajuns cam la mulțumirea celor cărora totul le mersese bine; sigur peste ei, abia la 1.774, adică mai mult decât costase camera.",
    signature: "„Mi-au rezolvat-o frumos. Dar data viitoare iau de unde n-am avut probleme.”",
    recognize:
      "Cineva îți spune că o greșeală e „o șansă” să câștigi un client pe viață. Întreabă-l câți dintre cei cu probleme au mai cumpărat, față de cei fără.",
    design:
      "Pune efortul întâi în a nu greși la primele comenzi: acolo omul n-are încă amintiri bune la care să se întoarcă. Când greșești, rezolvă repede și întreg, ca să pierzi mai puțin, nu ca să câștigi. Verifică cu mâna ta următoarea comandă a celui care s-a plâns: a doua problemă, venită repede, strică cel mai mult. Dacă povestești într-un clip sau într-o postare cum ai reparat ceva, arată și ce ai schimbat ca să nu se repete. Verificarea de mână și clipul sunt ideile noastre. Proba: ia clienții care au comandat prima oară anul trecut și compară câți au mai cumpărat dintre cei fără probleme, cei cu problema rezolvată și cei cu problema nerezolvată.",
    refuse:
      "Nu lăsa anume o mică problemă ca s-o rezolvi apoi frumos și nu povesti o greșeală inventată ca să pari apropiat.",
    limits:
      "La sinteză, la bancă și la magazin am citit doar rezumatele, iar ele nu dau mărimile. În sinteză, oamenii mai mult spun ce ar face. Cumpărăturile adevărate vin de la un singur magazin, iar cei care s-au plâns nu au fost trași la sorți. Cine pleacă fără o vorbă nu apare nicăieri.",
    tags: ["matos", "knox", "meuter", "edstrom"],
    related: ["cupon-reparator", "plangere-ascultata", "remanenta-amagirii", "recenzia-rea"],
    protocols: [
      {
        cite: "Knox & van Oest, J. Marketing, 2014",
        n: "20.000 de clienți noi ai unui magazin online și pe catalog, doi ani și jumătate",
        result:
          "După o plângere, mai mulți oameni nu mai cumpără. Rezolvarea micșorează paguba, dar aproape niciodată n-o șterge. Cine cumpărase bine înainte trece mai ușor peste.",
        status: "contestat",
      },
      {
        cite: "Michel & Meuter, IJSIM, 2008",
        n: "peste 11.000 de clienți ai unei bănci, întrebați",
        result:
          "Clienți mai mulțumiți după o problemă rezolvată decât fără ea există, dar foarte rar, iar diferențele sunt mici.",
        status: "contestat",
      },
      {
        cite: "de Matos et al., JSR, 2007",
        n: "nu e un experiment cu N citit aici. sinteză; rezumatul nu spune câte studii",
        result:
          "Mulțumirea crește sigur peste cea a clienților fără probleme. Dorința de a cumpăra din nou, recomandările și părerea despre firmă, nu.",
        status: "contestat",
      },
    ],
  },
  {
    id: "asimetria-sosirii",
    domain: "strategie",
    node: "acc",
    title: "Livrarea întârziată face rău; cea venită mai devreme ajută puțin sau deloc",
    kicker:
      "Nozari & Alavi, Production and Operations Management, 2026 · Harter, Stich & Spann, Journal of Service Research, 2025",
    summary:
      "La peste 11 milioane de produse comandate pe o platformă online, livrarea întârziată a tăiat în medie 0,4 stele din notă, iar cea venită înainte de ziua promisă a tăiat și ea 0,2. La mâncarea comandată, oamenii au revenit mai târziu după o întârziere și ceva mai curând după o sosire mai devreme, dar câștigul a fost mai mic decât paguba. Un termen prea optimist vinde azi și aduce mai puține reveniri.",
    mechanism:
      "Ziua promisă devine reperul omului. Ce vine după ea se simte ca o pierdere, iar pierderile cântăresc de obicei mai mult decât câștigurile. De ce strică uneori și coletul venit devreme nu se știe sigur; autorii cred că, așteptând, omul se obișnuiește cu ce a cumpărat. În alte experimente, cine făcuse mai mult decât promisese nici n-a fost văzut ca muncind mai mult. Sunt explicații probabile.",
    substrate:
      "Nu e o scanare a creierului. S-au numărat stelele date comenzilor și zilele până la următoarea comandă.",
    evidence:
      "Nozari și Alavi, Production and Operations Management, 2026, 35:3488–3507 (am citit rezumatul și prezentarea universității): 500.000 de clienți, peste 11 milioane de produse. Livrarea întârziată a tăiat în medie 0,4 stele, la unele feluri de produse 0,6; cea venită mai devreme, 0,2, la unele 0,5. Excepție: la mâncare și băuturi, clienții cu experiență au dat note puțin mai bune când comanda venea mai devreme. Un studiu mult mai mic spune altceva: Ravula, Journal of Marketing Analytics, 2023, 11:149–159, citit, 942 de comenzi, câte 314 de fiecare fel. Venite în medie cu 11 zile mai devreme: nota 4,41; la timp: 4,16; cu vreo două zile întârziere: 3,45. Harter, Stich și Spann, Journal of Service Research, 2025, 28:211–227 (am citit rezumatul, fără mărimi): un serviciu de livrat mâncare din Europa de Vest și un experiment online. La aceeași abatere, întârzierea a amânat următoarea comandă mai mult decât a apropiat-o sosirea mai devreme. Cui și colab., Manufacturing & Service Operations Management, 2024, 26:233–251 (am citit rezumatul): un magazin american de produse foto a schimbat doar termenul scris pe site, nu și livrarea. Termenul mai scurt a crescut vânzările și profitul, dar și retururile, și a scăzut revenirea clienților. Oblander și Jerath, aceeași revistă, 2026, 28:1051–1067 (am citit rezumatul): la o firmă care vinde altor firme, termenele sub o săptămână n-au mișcat cererea, cele mai lungi au tăiat-o repede. Gneezy și Epley, Social Psychological and Personality Science, 2014, 5:796–804 (am citit rezumatul și prezentarea universității): promisiunea călcată e judecată aspru, cea depășită, nu mai bine decât cea ținută.",
    signature: "„Au zis marți și e joi. Că data trecută a venit luni nici nu mai țin minte.”",
    recognize:
      "Uită-te la termenul scris pe pagina produsului și la ultimele 50 de comenzi. Câte au ajuns după el? De acolo pot veni notele mici.",
    design:
      "Scrie termenul pe care îl prinzi aproape mereu, nu cea mai bună zi a ta: ziua în care ajunseseră măcar 45 din ultimele 50 de comenzi. Pe pagina produsului și în reclamă: „ajunge marți sau miercuri”, nu „livrare fulger”. Dacă vezi că întârzii mult, scrie noua zi înainte să treacă cea promisă. Nu plăti curier expres doar ca să surprinzi: câștigul e mic sau lipsește. Nici nu te ascunde după „până la 14 zile”: termenele lungi taie comenzi. La finalul unui clip, spune „partea a doua vineri” doar dacă e gata filmată. Pragul de 45 din 50, anunțul și clipul sunt ideile noastre, neîncercate.",
    refuse:
      "Nu scrie un termen pe care știi că nu-l prinzi doar ca să iei comanda: o informație falsă despre livrare e acțiune înșelătoare (Legea 363/2007, articolul 6). Dacă nu livrezi nici într-un termen nou cerut de client, el poate renunța și îi dai toți banii înapoi (OUG 34/2014, articolul 18).",
    limits:
      "Întârzierile n-au fost trase la sorți, deci comenzile întârziate pot fi altfel decât celelalte. Despre coletul venit devreme studiile se contrazic. O stea în minus nu e o vânzare pierdută. La mâncare contează minutele, la un colet zilele. Din cele mai multe lucrări am citit doar rezumatul. N-am găsit cifre din România.",
    tags: ["nozari", "harter", "ravula", "gneezy", "epley", "curier", "expediere"],
    related: [
      "aversiune-pierdere",
      "cupon-reparator",
      "cadenta-expedierii",
      "termen-limita",
      "nu-stim-sigur",
    ],
    protocols: [
      {
        cite: "Nozari & Alavi, Production and Operations Management, 2026",
        n: "peste 11 milioane de produse cumpărate de 500.000 de clienți ai unei platforme online",
        result:
          "Întârzierea a tăiat în medie 0,4 stele din notă, sosirea mai devreme 0,2. Socoteală pe comenzi obișnuite, nu un experiment.",
        status: "mic",
      },
      {
        cite: "Harter, Stich & Spann, Journal of Service Research, 2025",
        n: "nu e un experiment cu N citit aici. clienții unui serviciu de livrat mâncare din Europa de Vest; rezumatul nu spune câți",
        result:
          "Întârzierea amână următoarea comandă, sosirea mai devreme o apropie, dar mai puțin, la aceeași abatere.",
        status: "mic",
      },
      {
        cite: "Cui et al., M&SOM, 2024",
        n: "nu e un experiment cu N citit aici. clienții unui magazin american de produse foto; rezumatul nu spune câți",
        result:
          "Un termen mai scurt scris pe site, cu aceeași livrare: mai multe vânzări și profit, dar mai multe retururi și mai puține reveniri.",
        status: "mic",
      },
    ],
  },
  {
    id: "culise-operationale",
    domain: "strategie",
    node: "dmn",
    title: "Când au văzut munca din spate, oamenii au prețuit mai mult serviciul",
    kicker:
      "Buell & Norton, Management Science, 2011 · Buell, Kim & Tsay, Management Science, 2017",
    summary:
      "Între două site-uri de bilete cu aceleași rezultate, 63% dintre oameni l-au ales pe cel care îi punea să aștepte un minut, dar arăta ce caută, nu pe cel care răspundea pe loc. Când așteptarea nu arăta nimic, doar 23%. Într-o cantină, clienții au dat mâncării note cu 22% mai mari, dar numai când și bucătarii îi vedeau pe ei. Dacă rezultatul e slab, munca arătată face mai mult rău.",
    mechanism:
      "Omul vede că cineva se străduiește pentru el și simte că primește mai mult; în experimente, sentimentul ăsta a explicat o parte din notă. Iar cine lucrează și vede pentru cine pare să se străduiască și el mai mult. Când rezultatul e prost, aceeași muncă arată că nu te pricepi. E o explicație probabilă.",
    substrate:
      "Nu e o scanare a creierului. Oamenii au dat note și au ales între două servicii, iar în cantine s-au măsurat nota clienților și timpul de pregătire.",
    evidence:
      "Buell și Norton, Management Science, 2011, 57:1564–1579, citit pe secțiuni: cinci experimente, 923 de oameni, pe site-uri inventate de bilete de avion și de întâlniri. Primul, 266 de oameni: cu munca la vedere („acum căutăm la…”), valoarea serviciului a primit 5,36 din 7, fără ea 4,96. Al doilea, 118 oameni, între un site care răspunde pe loc și unul care cere 30 sau 60 de secunde, cu aceleași rezultate: cu munca la vedere l-au ales pe cel lent 62% și 63%, fără ea 42% și 23%. Al cincilea, 280 de oameni, un site de întâlniri: când persoana propusă nu era atrăgătoare, cei care văzuseră munca au dat note mai mici decât cei care primiseră răspunsul pe loc (2,47 față de 3,24 din 7, la 15 secunde). Buell, Kim și Tsay, Management Science, 2017, 63:1673–1695, citit pe secțiuni, în varianta de lucru din 2015: două cantine de universitate și două experimente. În prima cantină au fost întrebați 299 de clienți. Când clienții și bucătarii se vedeau pe un ecran, nota mâncării a crescut cu 22%; când doar clienții vedeau bucătăria, nimic sigur. Mâncarea a ieșit și cu 19% mai repede, dar la limită. În a doua, 48 de clienți: cei care așteptau cu munca sub ochi au prețuit-o puțin mai mult, deși au așteptat mai mult. N-am găsit o repetare făcută de altă echipă.",
    signature: "„A, acum o coase. Atunci mai aștept.”",
    recognize:
      "Pune-te în locul clientului a doua zi după comandă. Știe ce se întâmplă cu ea acum, sau vede doar „în procesare”?",
    design:
      "Arată pașii adevărați, cu nume: „Am primit comanda”, „Ana o coase acum”, „Pleacă mâine la curier”. Pune-i în mesajele de după comandă și pe pagina unde omul își urmărește comanda. În clip, arată câteva secunde din lucru, nu doar produsul gata. Când dai un preț la cerere: „Întreb trei furnizori și îți răspund mâine până la 12.” Dacă lucrează altcineva, spune-i și lui pentru cine e comanda. Vestea proastă o spui repede, fără povestea muncii tale. Exemplele sunt ale noastre; s-au încercat doar site-uri și cantine. Proba: o lună cu pașii în mesaje, o lună fără, și numără câți te întreabă „unde e comanda mea?”.",
    refuse:
      "Nu pune o bară de încărcare falsă și nu ține pe loc un răspuns care e gata. Nu scrie că „verificăm stocul” când nu verifică nimeni.",
    limits:
      "Pe site-uri așteptarea a fost de cel mult un minut, iar oamenii au dat note sau au ales, n-au plătit. În cantine grupurile au fost mici, iar nota mai bună poate veni din mâncare mai bună, fiindcă și bucătarii vedeau pentru cine gătesc. Toate testele sunt ale aceleiași echipe. La zilele de așteptat un colet nu știm.",
    tags: ["buell", "norton", "tsay"],
    related: [
      "cadenta-expedierii",
      "marcaj-artizanal",
      "latenta-paginii",
      "viteza-raspunsului",
      "efortul-din-spate",
    ],
    protocols: [
      {
        cite: "Buell & Norton, Management Science, 2011",
        n: "923 de oameni în cinci experimente, adunați de noi",
        result:
          "Așteptarea de un minut cu munca la vedere a fost aleasă de 63% în locul răspunsului pe loc; fără ea, de 23%. Când rezultatul era slab, munca arătată a scăzut nota.",
        status: "mic",
      },
      {
        cite: "Buell, Kim & Tsay, Management Science, 2017",
        n: "299 de clienți întrebați într-o cantină de universitate și 48 în alta",
        result:
          "Când clienții și bucătarii se vedeau: nota mâncării +22%, timpul de pregătire −19%, ultimul la limită. Când doar clienții vedeau bucătăria: nimic sigur.",
        status: "mic",
      },
    ],
  },
  {
    id: "cadenta-expedierii",
    domain: "strategie",
    node: "hip",
    title: "Coletul care a stat pe loc spre final a primit note puțin mai mici",
    kicker: "Bray, M&SOM, 2023",
    summary:
      "La 4,68 milioane de colete din China, livrarea a primit note puțin mai mici când coletul a stat pe loc spre final decât când a stat pe loc la început. Diferența e mică, cât ar face o zi de livrare în plus. Oamenii vedeau în aplicație fiecare mișcare, de felul „a plecat din depozit”. La livrările rapide efectul a fost mai slab. Nu știm dacă oamenii au și cumpărat din nou.",
    mechanism:
      "Nota se dă după ce s-a terminat, când ultimele ore sunt cele proaspete. E explicația pe care autorul o crede cea mai probabilă; celelalte, de pildă că un început grăbit ridică așteptările, s-au potrivit mai slab cu datele.",
    substrate:
      "Nu e o scanare a creierului. S-au folosit orele din urmărirea coletelor și nota de la 1 la 5 pe care clientul o dă livrării.",
    evidence:
      "Bray, Manufacturing & Service Operations Management, 2023, 25:812–826, citit pe secțiuni: livrări ale firmei Cainiao (Alibaba), ianuarie–iulie 2017. Fiecare avea între 4 și 10 mișcări pe care omul le vedea în aplicație. Nota medie: 4,82 din 5. Când mișcările se mutau, în medie, de la o cincime din drum la patru cincimi, nota era mai mare cu 0,05 puncte, cât 1,1 zile de livrare mai rapidă. Autorul a încercat și socoteli care izolează cauza, de pildă după ziua din săptămână, și au ieșit în aceeași direcție. Pentru experiențe de tot felul, o sinteză cu 174 de rezultate (Alaybek și colab., Organizational Behavior and Human Decision Processes, 2022, 170:104149, am citit rezumatul) spune că vârful și finalul se leagă puternic de nota de după (0,58 [0,49; 0,66]), dar media întregii experiențe se leagă la fel de puternic. Cât a durat, aproape deloc. Sinteza are o îndreptare din 2024. Textul ei n-am putut să-l deschidem, dar în tabelele îndreptate, puse de autori pe osf.io/74tph, legăturile rămân: 0,53 la vârf și final, 0,60 la medie, 0,04 la durată.",
    signature: "„Trei zile stă pe loc, tocmai acum, când trebuia să ajungă.”",
    recognize:
      "Pune pe o linie toate veștile pe care le primește clientul de la comandă până la ușă. Dacă sunt toate în prima zi și apoi tăcere, ai pus greutatea la capătul greșit.",
    design:
      "Împarte veștile: un mesaj la confirmare, unul când pleacă și unul în dimineața livrării, cu ora. Contează mai ales când omul așteaptă mult, ca la un lucru făcut la comandă. Dacă ai o singură poză de arătat, trimite-o aproape de final: lucrul gata, înainte de ambalat. Termină bine și un clip: ultimele secunde să arate rezultatul, nu numele firmei. Mesajele, poza și clipul sunt presupunerea noastră; s-au studiat doar mișcările din aplicația de urmărire. Proba: o lună trimite poza în ziua comenzii, o lună înainte de livrare, și compară notele.",
    refuse:
      "Nu ascunde o întârziere până la final și nu inventa mișcări: coletul „plecat” trebuie să fi plecat.",
    limits:
      "Câștigul e foarte mic: 0,05 pe o scară de la 1 la 5. E o singură platformă, din China, în 2017, mai ales colete cu livrarea obișnuită, cea mai lentă, și cu notă lăsată de client. Nu a fost o tragere la sorți, iar nota nu e o a doua comandă.",
    tags: ["bray", "cainiao", "alaybek", "tracking"],
    related: ["varf-final", "asimetria-sosirii", "culise-operationale", "pozitie-seriala"],
    protocols: [
      {
        cite: "Bray, M&SOM, 2023",
        n: "4,68 milioane de livrări Cainiao (Alibaba), ianuarie–iulie 2017",
        result:
          "Mișcările strânse spre final au mers cu o notă mai mare cu 0,05 din 5, cât 1,1 zile de livrare mai rapidă.",
        status: "mic",
      },
    ],
  },
  {
    id: "stampile-daruite",
    domain: "strategie",
    node: "str",
    title: "Cardul cu două ștampile puse dinainte s-a umplut mai repede",
    kicker:
      "Kivetz, Urminsky & Zheng, Journal of Marketing Research, 2006 · Nunes & Drèze, Journal of Consumer Research, 2006",
    summary:
      "La o cafenea, clienții cu un card de 12 ștampile, două deja puse, au luat cele zece cafele în 12,7 zile; cei cu un card gol de zece, în 15,6. La o spălătorie auto, cardul început dinainte a fost dus la capăt de 34% dintre clienți, cel gol de 19%, la același număr de cumpărături. Pragul trebuie însă să fie la îndemână: la un lanț hotelier, cine l-a ratat a cumpărat apoi mai puțin.",
    mechanism:
      "Omul pare să măsoare ce parte din drum a făcut, nu câți pași mai are. Cu două ștampile puse, drumul e deja început, iar aproape de capăt trage mai tare. Autorii au verificat și alte explicații, dar rămâne una probabilă.",
    substrate:
      "Nu e o scanare a creierului. S-au numărat ștampile, zile între cumpărături, carduri duse la capăt și nopți de hotel.",
    evidence:
      "Kivetz, Urminsky și Zheng, Journal of Marketing Research, 2006, 43:39–58, citit pe secțiuni: o cafenea dintr-un campus american. 108 clienți au primit la întâmplare un card gol de zece sau unul de 12 cu două ștampile puse, prezentate ca ofertă de înscriere: 12,7 față de 15,6 zile (p < 0,05). La 949 de carduri completate, pauza dintre cafele s-a scurtat cu 20% de la început la sfârșit; la al doilea card, ritmul a pornit iar încet. Clienții cu carduri neterminate n-au grăbit deloc. Nunes și Drèze, Journal of Consumer Research, 2006, 32:504–512 (am citit rezumatul; cifrele sunt din legea „Șirul care nu trebuie rupt”): 300 de carduri la o spălătorie auto. Cardul de zece cu două ștampile puse a fost dus la capăt de 34%, cel gol de opt, de 19% (p < 0,01). A contat și dacă omului i se spunea de ce primește ștampilele. Wang și colab., Marketing Science, 2016, 35:565–575 (am citit rezumatul): 95.532 de clienți cu card ai unui lanț hotelier. O parte au primit o ofertă: un premiu dacă stau, în opt luni, cu un anumit procent mai multe nopți decât înainte. Una peste alta, oferta a crescut cumpărăturile și după aceea, dar pragul l-au atins doar 20%. Cei care l-au atins au cumpărat apoi mai mult, cei care l-au ratat, mai puțin; ratarea i-a răcit cel mai tare pe clienții cei mai buni.",
    signature: "„Am deja șapte din zece. Mă opresc aici și azi.”",
    recognize:
      "Uită-te la cardul sau la bara de progres în prima zi. Dacă e goală, omul vede cât are de mers. Dacă are ceva pe ea, vede că a pornit.",
    design:
      "Dă cardul deja început și spune pe față regula și motivul: „ai nevoie de zece comenzi; cardul are 12 căsuțe, două sunt din partea noastră, pentru că te-ai înscris”. Pune pragul unde pot ajunge cei mai mulți dintre cei care revin, nu doar câțiva. Arată mereu cât a făcut omul, nu doar cât mai are: în e-mailul de după comandă, „ai 7 din 10”. La un curs sau la o serie de clipuri, înscrierea poate conta ca prim pas: „1 din 6, gata”. În ziua premiului dă pe loc cardul următor, tot început, fiindcă atunci cade ritmul. E-mailul, cursul și cardul din ziua premiului sunt ideile noastre. Proba: dă o lună cardul gol și cel început, pe rând, și numără câte se termină.",
    refuse:
      "Nu muta pragul după ce omul a pornit, nu ascunde data la care expiră ștampilele și nu lăsa să se creadă că sunt mai puține cumpărături decât sunt.",
    limits:
      "S-a încercat la lucruri mici și dese, o cafea, o spălare, în SUA, acum vreo douăzeci de ani. Cardul i-a grăbit pe cei care oricum veneau. Un card umplut mai repede e și un premiu dat mai repede, deci nu neapărat câștig. La hotel, cine a ratat pragul poate că oricum rărea. Cât ajută un program întreg, vezi legea despre programele de fidelitate.",
    tags: ["kivetz", "nunes", "dreze", "urminsky", "stampile"],
    related: ["streak", "fidelizare-supraestimata", "aproape-ratat", "ovsiankina"],
    protocols: [
      {
        cite: "Kivetz, Urminsky & Zheng, J. Marketing Research, 2006",
        n: "108 clienți ai unei cafenele, cu cardul tras la sorți, și 949 de carduri completate",
        result:
          "Cardul de 12 cu două ștampile puse: zece cafele în 12,7 zile, față de 15,6 cu cardul gol de zece. Aproape de premiu, pauzele s-au scurtat cu 20%, apoi ritmul a căzut.",
        status: "ține",
      },
      {
        cite: "Nunes & Drèze, Journal of Consumer Research, 2006, studiul 1",
        n: "300 de carduri de loialitate, câte 150 pe condiție, la o spălătorie auto",
        result:
          "Cardul cu 10 ștampile și 2 deja puse a fost dus la capăt de 34%, față de 19% pentru cardul cu 8 ștampile goale. χ²(1) = 8,1, p < 0,01.",
        status: "ține",
      },
      {
        cite: "Wang, Lewis, Cryder & Sprigg, Marketing Science, 2016",
        n: "95.532 de clienți cu card ai unui lanț hotelier",
        result:
          "Oferta cu prag a crescut cumpărăturile și după ce s-a terminat. Pragul l-au atins doar 20%; ei au cumpărat apoi mai mult, ceilalți mai puțin.",
        status: "mic",
      },
    ],
  },
  {
    id: "fidelizare-supraestimata",
    domain: "strategie",
    node: "str",
    title: "Programul de fidelitate ajută, dar mult mai puțin decât pare",
    kicker:
      "Belli et al., Journal of the Academy of Marketing Science, 2022 · Leenheer et al., 2007 · Gopalakrishnan et al., 2021",
    summary:
      "Clienții cu card cumpără mai mult decât cei fără, dar cea mai mare parte a diferenței era acolo și înainte: cardul și-l fac tocmai clienții fideli. La supermarketurile din Olanda, efectul adevărat a fost de șapte ori mai mic decât părea. La un lanț de frizerii din SUA, un program simplu a ținut mai mulți clienți, dar nu i-a făcut să cheltuie mai mult la o vizită.",
    mechanism:
      "Programul îi dă omului un mic motiv să nu încerce în altă parte. Nu-l face să-i placă mai mult magazinul: în sinteză, cumpărăturile s-au mișcat mai ușor decât părerea. E o explicație probabilă.",
    substrate: "Nu e o scanare a creierului. S-au numărat cumpărături, vizite și clienți plecați.",
    evidence:
      "Belli și colab., Journal of the Academy of Marketing Science, 2022, 50:147–173 (am citit rezumatul, fără mărimi): 429 de rezultate din 1990–2020. Programele cresc sigur fidelitatea, mai ales cumpărăturile; părerea despre firmă se mișcă mai greu. Leenheer și colab., International Journal of Research in Marketing, 2007, 24:31–47, citit pe secțiuni, în varianta de lucru: 1.909 gospodării olandeze, șapte programe de supermarket. Cine avea cardul lăsa acolo 36% din banii de cumpărături, cu 29 de puncte mai mult decât cine nu-l avea. Scoțând din socoteală faptul că își fac card tocmai cei care cumpărau oricum acolo, cardul adaugă 4,1 puncte. Gopalakrishnan și colab., Marketing Science, 2021, 40:508–526, citit pe secțiuni: 5.544 de clienți noi ai unui lanț de frizerii pentru bărbați, cu 5 dolari înapoi la fiecare 100 cheltuiți, fără niveluri. Față de clienți asemănători rămași pe dinafară, cei trecuți automat în program au valorat cu 29,5% mai mult, socotit pe cinci ani. Peste 80% din câștig a venit din faptul că au plecat mai puțini. Au venit cu 5–6% mai des și au cheltuit la fel pe vizită. Doar 5% dintre membri au folosit vreun cupon.",
    signature: "„Am card fiindcă veneam oricum aici.”",
    recognize:
      "Cineva îți arată că „membrii cumpără de trei ori mai mult”. Întreabă cât cumpărau aceiași oameni înainte să-și facă card.",
    design:
      "Nu compara clienții cu card cu cei fără: sunt altfel de oameni. Dacă pornești un program, dă-l la început unei jumătăți, la întâmplare, și numără după șase luni câți mai cumpără din fiecare. Fă-l simplu: la frizerii a ajuns o singură regulă. Judecă-l după câți rămân, nu după coșul mediu. Pe pagina de plată, în e-mailul de după comandă și în reclamă, spune premiul în lei, nu în puncte: „la fiecare 500 de lei, 25 înapoi”. Împărțirea în două și scrisul în lei sunt ideile noastre.",
    refuse:
      "Nu umfla prețul la raft ca să-l „reduci” apoi cu cardul și nu ascunde că punctele expiră.",
    limits:
      "La frizerii nu s-a tras la sorți: cei înscriși automat își lăsaseră deja adresa de e-mail, ceilalți nu, iar cei 29,5% sunt o estimare pe cinci ani. Din sinteză am citit doar rezumatul, iar studiul din Olanda e vechi și pe supermarketuri. Cât te costă premiile date celor care veneau oricum socotești tu.",
    tags: ["belli", "leenheer", "gopalakrishnan", "bijmolt", "fidelizare"],
    related: [
      "stampile-daruite",
      "incrementalitate",
      "multiplicatorul-tarp",
      "cel-mult-cateva-reduceri",
    ],
    protocols: [
      {
        cite: "Belli et al., J. Academy of Marketing Science, 2022",
        n: "429 de rezultate din studii apărute între 1990 și 2020; numărul de oameni nu e în rezumat",
        result:
          "Programele de fidelitate cresc sigur cumpărăturile clienților. Părerea lor despre firmă se schimbă mai greu.",
        status: "ține",
      },
      {
        cite: "Leenheer, van Heerde, Bijmolt & Smidts, Int. J. Research in Marketing, 2007",
        n: "1.909 gospodării olandeze, șapte programe de supermarket",
        result:
          "Cardul adaugă 4,1 puncte la partea din bani lăsată la acel lanț. Comparația simplă, cu card față de fără card, arăta de șapte ori mai mult.",
        status: "mic",
      },
      {
        cite: "Gopalakrishnan, Jiang, Nevskaya & Thomadsen, Marketing Science, 2021",
        n: "5.544 de clienți noi ai unui lanț american de frizerii",
        result:
          "Valoarea clientului pe cinci ani: +29,5%, estimată, peste 80% din ea fiindcă pleacă mai puțini. Banii lăsați la o vizită nu s-au schimbat.",
        status: "mic",
      },
    ],
  },
  {
    id: "letargia-abonatului",
    domain: "strategie",
    node: "pfc",
    title: "Abonamentul care se prelungește singur a adus, cu timpul, mai puțini abonați",
    kicker:
      "Miller, Sahni & Strulov-Shlain, manuscris, 2026 · Einav, Klopack & Mahoney, American Economic Review, 2025",
    summary:
      "Un ziar european a pus în fața a 1,4 milioane de cititori o probă care la final fie se prelungea singură, fie se oprea singură. Pe cea cu prelungire au luat-o cu 35% mai puțini oameni. Cu tot cu cele 20 de luni de după, a strâns cu 23% mai puțini abonați; numai în acele 20 de luni, cu 7%. Banii în plus de la început, de la cei care nu opreau plata, n-au mai fost siguri din luna 16. Mulți știu că vor uita și se feresc.",
    mechanism:
      "Cine a plătit luni întregi pentru ceva uitat citește altfel „se reînnoiește automat”. Autorii socotesc că cei mai mulți dintre cei care uită știu asta despre ei. Cine intră totuși rămâne din inerție, nu din plăcere: abonații prelungiți automat aproape că nu deschideau ziarul. E o explicație probabilă, sprijinită de date.",
    substrate:
      "Nu e o scanare a creierului. S-au numărat abonați, zile de abonament, încasări și citiri pe site, iar la carduri, câți renunță când plata trebuie confirmată din nou.",
    evidence:
      "Miller, Sahni și Strulov-Shlain, manuscris din 22 ianuarie 2026, citit pe secțiuni: 1.389.869 de cititori ajunși la articolele cu plată, mai–august 2018, urmăriți până în aprilie 2020. Proba ținea două sau patru săptămâni și costa zero sau 0,99 euro. Cu prelungire automată: −35% la luarea probei, apoi câteva luni cu mai mulți abonați, iar după un an din nou mai puțini. În total, −23% oameni abonați vreodată, cu tot cu probă; numai în lunile de după probă, −7%. Încasările au fost mai mari la început, dar diferența n-a mai fost sigură din luna 16. Einav, Klopack și Mahoney, American Economic Review, 2025, 115:1650–1671, citit pe secțiuni, în varianta din iunie 2024: 870.358 de abonamente la zece servicii din SUA. În luna în care li se schimbă cardul și trebuie să confirme plata, renunță mult mai mulți oameni. Uitarea și efortul de a opri cam dublează încasările vânzătorului, socotesc autorii. Ascarza, Iyengar și Schleicher, Journal of Marketing Research, 2016, 53:46–60 (am citit rezumatul și prezentarea universității): o firmă de telefonie mobilă le-a recomandat unor clienți, trași la sorți, un plan mai potrivit. În trei luni au plecat 10% dintre ei, față de 6% dintre cei lăsați în pace.",
    signature: "„Nu mă abonez, că știu că uit să-l opresc.”",
    recognize:
      "Uită-te câți dintre abonații tăi n-au folosit nimic în ultima lună. Pe ei îi ține inerția, iar ziua în care li se schimbă cardul o să ți-i arate.",
    design:
      "Scrie lângă buton suma, ziua și cum se oprește: „gratis până pe 14 mai, apoi 29 de lei pe lună, oprești din cont”. Încearcă și proba care se oprește singură, cu un mesaj înainte de final: „ți-a fost de folos? continui cu un clic”. Dacă se oprește singură, spune-o și în reclamă sau la finalul clipului; bănuim că e un motiv în plus să încerci. La cea cu prelungire, trimite o reamintire cu trei zile înainte de plată. Proba: jumătate dintre vizitatori văd o variantă, jumătate pe cealaltă; numără abonații plătitori după un an, nu încasările din prima lună. Celor care nu mai folosesc nimic scrie-le cinstit și nu-ți face planul pe banii lor: unii vor pleca. Reamintirea și mesajele sunt ideile noastre.",
    refuse:
      "Nu ascunde prelungirea în litere mici: durata, prelungirea și felul în care se oprește se spun înainte de comandă (OUG 34/2014, articolul 6). Nu muta oprirea la telefon când pornirea e un clic și nu-i număra la fideli pe cei care au uitat.",
    limits:
      "E un singur ziar, online, în 2018, iar abonați au ajuns sub 1% dintre cititori. Lucrarea e încă manuscris; o variantă mai veche dădea −24% și −10%. Nu e dovedit că oprirea automată aduce mai mulți bani: încasările au rămas mereu puțin mai mari cu prelungire, doar că diferența n-a mai fost sigură. La o sală sau la o cutie lunară nu știm. Creșterea plecărilor din telefonie vine de la o singură firmă.",
    tags: ["strulov", "einav", "ascarza", "sahni", "autorenew"],
    related: [
      "trial-abonament",
      "frictiune",
      "tipare-intunecate",
      "obicei",
      "motivul-cerut",
      "mai-intreb-o-data",
    ],
    protocols: [
      {
        cite: "Miller, Sahni & Strulov-Shlain, manuscris, 2026",
        n: "1.389.869 de cititori ai unui ziar european, cu oferta trasă la sorți",
        result:
          "Prelungirea automată: −35% la luarea probei. Cu tot cu cele 20 de luni de după, −23% abonați; numai în acele 20 de luni, −7%. Încasările, mai mari la început, n-au mai fost sigur mai mari din luna 16.",
        status: "ține",
      },
      {
        cite: "Einav, Klopack & Mahoney, American Economic Review, 2025",
        n: "870.358 de abonamente la zece servicii din SUA",
        result:
          "Când se schimbă cardul și plata trebuie confirmată, renunțările cresc mult. Autorii socotesc că inerția cam dublează încasările vânzătorului.",
        status: "ține",
      },
      {
        cite: "Ascarza, Iyengar & Schleicher, J. Marketing Research, 2016",
        n: "nu e un experiment cu N citit aici. clienții unei firme de telefonie mobilă, trași la sorți; rezumatul nu spune câți",
        result:
          "După ce li s-a recomandat un plan mai potrivit, au plecat 10% în trei luni, față de 6% dintre cei cărora nu li s-a spus nimic.",
        status: "mic",
      },
    ],
  },
  {
    id: "cooptarea-clientilor",
    domain: "strategie",
    node: "dmn",
    title: "Clienții aduși de un prieten au plecat mai rar",
    kicker:
      "Schmitt, Skiera & Van den Bulte, Journal of Marketing, 2011 · Armelini, Barrot & Becker, International Journal of Research in Marketing, 2015",
    summary:
      "La o bancă din Germania, după aproape trei ani mai erau clienți 82 din 100 dintre cei veniți la recomandarea cuiva și 79 din 100 dintre ceilalți. Că pleacă mai rar au găsit și alte două echipe. Că aduc și mai mulți bani, nu: la o firmă de telecomunicații au adus mai puțini. Când cel care i-a adus pleacă și el, avantajul se întoarce pe dos: pleacă mai ușor decât ceilalți.",
    mechanism:
      "Prietenul știe și firma, și omul, deci îl trimite când se potrivesc. Apoi rămâne o legătură: pleci mai greu din locul unde e și el. Datele băncii se potrivesc cu amândouă, dar sunt legături, nu un experiment.",
    substrate:
      "Nu e o scanare a creierului. S-au numărat zile de client, plecări și câștigul firmei de la fiecare om.",
    evidence:
      "Schmitt, Skiera și Van den Bulte, Journal of Marketing, 2011, 75:46–59, citit pe secțiuni: 5.181 de clienți veniți prin recomandare și 4.633 veniți altfel, în 2006, urmăriți până la 33 de luni. Cine recomanda primea un tichet de 25 de euro. Ținând cont de vârstă, sex și luna venirii, cei recomandați au plecat cu 18% mai rar; la sfârșit mai erau clienți 82,0%, față de 79,2%. În medie aduceau cu un sfert mai mult pe zi, dar avantajul s-a topit în vreo 29 de luni. Pe șase ani, un client recomandat valora cu 16% mai mult. Armelini, Barrot și Becker, International Journal of Research in Marketing, 2015, 32:449–452 (am citit rezumatul), au repetat studiul: cei recomandați pleacă mai rar, dar nu sunt neapărat mai valoroși; mai valoroși erau cei asemănători cu prietenul care i-a adus. Van den Bulte și colab., Journal of Marketing Research, 2018, 55:132–146, citit pe secțiuni: 1.799 de perechi de la banca germană. Cât timp prietenul era client, cei aduși plecau cu vreo 40% mai rar decât clienții obișnuiți; după ce pleca el, de aproape patru ori mai des. Wolters și Gedenk, Journal of Marketing Behavior, 2019, 3:335–353 (am citit rezumatul): la o firmă de telecomunicații, de asemenea mai puține plecări, dar câștig mai mic pe client.",
    signature: "„Aici m-a trimis Andrei și tot aici vine și el.”",
    recognize:
      "Întreabă-ți clienții cei mai vechi cum au ajuns la tine. Numără de câte ori auzi un nume de om în loc de „pe internet”.",
    design:
      "Întreabă fiecare client nou de unde a aflat de tine și notează. După un an, vezi câți din fiecare fel mai cumpără: abia atunci știi cât merită să dai pentru o recomandare. Cere recomandări de la cei care cumpără de măcar șase luni și par că rămân, cum sfătuiesc autorii. E-mailul de după a treia comandă e un loc bun; la un canal, un clip pentru abonații vechi. Când pleacă un client care ți-a adus oameni, scrie-le și lor: ei sunt următorii care pot pleca. Locurile și ultimul sfat sunt ideile noastre, neîncercate.",
    refuse:
      "Nu plăti oameni ca să pretindă că sunt clienți încântați: recomandările false sunt pe lista neagră (Legea 363/2007, anexa 1, practici înșelătoare, punctul 27). Nici nu face un sistem în care omul plătește ca să intre și câștigă mai ales din alți oameni aduși, nu din produse vândute: tot acolo, punctul 14.",
    limits:
      "Nu s-a tras la sorți: cine are un prieten client poate fi din start altfel. Diferența de la bancă e de trei oameni din o sută. Banca și telecomunicațiile au contracte; la un magazin, unde pleci fără să spui, nu știm. Repetarea și studiul din telecomunicații le-am citit doar în rezumat.",
    tags: ["schmitt", "skiera", "bulte", "armelini", "wolters", "gedenk", "referral"],
    related: ["rasplatire-cedata", "simpatie", "norme-dovada", "vizualizari-nu-vanzari"],
    protocols: [
      {
        cite: "Schmitt, Skiera & Van den Bulte, J. Marketing, 2011",
        n: "9.814 clienți noi ai unei bănci din Germania, urmăriți până la 33 de luni",
        result:
          "Mai erau clienți 82,0% dintre cei recomandați și 79,2% dintre ceilalți. Pe șase ani, un client recomandat valora cu 16% mai mult. O legătură, nu un experiment.",
        status: "ține",
      },
      {
        cite: "Van den Bulte et al., J. Marketing Research, 2018",
        n: "1.799 de perechi ale aceleiași bănci: cine a recomandat și cine a venit",
        result:
          "Cei aduși pleacă mai rar doar cât timp prietenul e încă client. După ce pleacă el, pleacă mai des decât ceilalți.",
        status: "mic",
      },
      {
        cite: "Armelini, Barrot & Becker, Int. J. Research in Marketing, 2015",
        n: "nu e un experiment cu N citit aici. repetarea studiului de la bancă; rezumatul nu spune câți clienți",
        result:
          "Cei recomandați au plecat și aici mai rar. Că ar fi și mai valoroși nu s-a confirmat.",
        status: "mic",
      },
    ],
  },
  {
    id: "rasplatire-cedata",
    domain: "strategie",
    node: "dmn",
    title: "Premiul spus ca un câștig al prietenului a adus mai mulți clienți noi",
    kicker:
      "„Words Matter!”, Information Systems Research, 2020 · Gershon, Cryder & John, Journal of Marketing Research, 2020",
    summary:
      "Când invitația punea în față câștigul prietenului, clienții unui magazin online american au făcut cu 86% mai multe recomandări decât grupul de comparație, la același premiu. Altă echipă a găsit, la alte firme, că premiul dat prietenului aduce mai mulți clienți noi decât premiul dat celui care recomandă, într-un test abia la limită. Din 351 de programe numărate, doar vreo 3 din 100 dau premiul numai prietenului.",
    mechanism:
      "Nu e plăcut să pari că scoți bani de la un prieten. Când premiul e al lui, recomandarea arată ca un cadou, iar el are un motiv să se și înscrie. E explicația autorilor, sprijinită de experimente.",
    substrate:
      "Nu e o scanare a creierului. S-au numărat invitații trimise și clienți noi, iar în experimente s-a întrebat de ce.",
    evidence:
      "Jung, Bapna, Golden și Sun, „Words Matter!”, Information Systems Research, 2020, 31:16–36 (am citit rezumatul; cifrele sunt din prezentarea unuia dintre autori): două teste pe teren, câte 100.000 de clienți trași la sorți. Premiul era același, vorbele altele. Invitația spusă ca un câștig al prietenului a bătut-o și pe cea despre câștigul tău, și pe cea despre amândoi. Față de grupul de comparație, șansa ca omul să recomande pe cineva a crescut cu 60%, iar numărul recomandărilor cu 86%. Gershon, Cryder și John, Journal of Marketing Research, 2020, 57:156–172 (am citit rezumatul și prezentarea universității; are și o îndreptare, pe care n-am putut-o deschide): două teste pe teren și șase experimente. La trimiterea invitației, cele două premii merg la fel; la înscriere câștigă premiul prietenului. Într-un test, cu 6.364 de clienți ai unei aplicații, 5 dolari pentru prieten au mers doar la limită mai bine decât 5 dolari pentru cel care recomandă. Li, Belo și Li, Management Science, 2026, 72:9389–9407 (am citit rezumatul): peste 160.000 de clienți ai unui operator din China. Un premiu la noroc pentru prieten a scăzut recomandările cu 12,3%. Gershon și Jiang, Journal of Marketing Research, 2025, 62:97–116, citit pe secțiuni: amintirea că și ei au venit printr-un prieten i-a făcut pe oameni să recomande cu 21% mai mult, dar de la un nivel foarte mic. Dose și colab., Journal of the Academy of Marketing Science, 2019, 47:438–459, citit pe secțiuni: la produse foarte noi, premiul la vedere poate scădea dorința de a recomanda.",
    signature: "„Ia codul meu, ai 30 de lei reducere. Mie nu-mi trebuie nimic.”",
    recognize:
      "Citește invitația ta de recomandare și subliniază cine câștigă. Dacă primul cuvânt despre bani e „primești” și e spus celui care trimite, vorbești cu omul greșit.",
    design:
      "Schimbă întâi vorbele, nu suma: „Dă-i unei prietene 30 de lei la prima comandă”, în loc de „Câștigă 30 de lei pentru fiecare prietenă”. Dacă primesc amândouă, spune întâi ce primește prietena, apoi ce primește clienta ta. Pune invitația în e-mailul de după livrare, pe un cartonaș în colet și la sfârșitul unui clip: „dacă știi pe cineva cu problema asta, trimite-i codul”. Premiul prietenei să fie sigur și scris, nu la noroc. Cere-le întâi celor care au venit ei înșiși printr-un prieten și amintește-le asta. Sumele, cartonașul și clipul sunt ideile noastre. Proba: două texte, împărțite la întâmplare între clienți, aceleași zile, și numără clienții noi care au cumpărat, nu invitațiile.",
    refuse:
      "Nu ascunde premiul celui care recomandă: dacă are și el unul, prietenul află din invitație. Nu trimite mesaje în numele clientului și nu-i lua agenda din telefon.",
    limits:
      "Cei 86% vin din prezentarea unui autor; rezumatul confirmă doar direcția. În unul dintre testele celei de-a doua echipe diferența a fost abia la limită. Recomandările rămân puține oricum le-ai cere. Sunt firme mari din SUA și China; la un magazin mic sau în România n-am găsit un test.",
    tags: ["bapna", "gershon", "cryder", "referral"],
    related: ["cooptarea-clientilor", "auto-referinta", "valoare-impartire", "cod-nefolosit"],
    protocols: [
      {
        cite: "„Words Matter!”, Information Systems Research, 2020",
        n: "două teste pe teren, câte 100.000 de clienți",
        result:
          "Același premiu, spus ca un câștig al prietenului: cu 60% mai mare șansa să recomande, cu 86% mai multe recomandări. Cifrele sunt din prezentarea unui autor.",
        status: "ține",
      },
      {
        cite: "Gershon, Cryder & John, J. Marketing Research, 2020",
        n: "două teste pe teren, unul cu 6.364 de clienți, și șase experimente",
        result:
          "Premiul dat prietenului a adus mai mulți clienți noi decât premiul dat celui care recomandă; într-un test, abia la limită.",
        status: "mic",
      },
      {
        cite: "Li, Belo & Li, Management Science, 2026",
        n: "peste 160.000 de clienți ai unui operator de telecomunicații din China",
        result:
          "Un premiu la noroc pentru prieten: −12,3% recomandări. Un premiu la noroc pentru cel care recomandă: +20,9%.",
        status: "mic",
      },
    ],
  },
  {
    id: "sondarea-clientelei",
    domain: "strategie",
    node: "pfc",
    title: "Afacerile mici care și-au întrebat clienții ce să schimbe au vândut mai mult",
    kicker: "Kaul, Anderson, Chintagunta & Vilcassim, Marketing Science, 2025",
    summary:
      "În Rwanda, 137 de afaceri mici, alese la întâmplare, au fost ajutate să-și întrebe o parte din clienți ce notă dau și ce ar îmbunătăți; după un an încasau cu 62% mai mult decât alte 137. Cumpărau mai mult și clienții pe care nu-i întrebase nimeni, semn că a contat ce s-a schimbat în magazin. Dacă și simpla întrebare îl face pe om să cumpere e mai puțin sigur: studiile se contrazic.",
    mechanism:
      "Patronul află ce nu vede singur, repară, iar de reparație se bucură toți clienții. Cel întrebat își amintește și el de magazin. Autorii cred că lucrează amândouă, dar mai ales prima; e o explicație probabilă.",
    substrate:
      "Nu e o scanare a creierului. S-au strâns, prin chestionare, încasările și câștigul afacerilor, ce au schimbat ele și cât spun clienții că au cumpărat.",
    evidence:
      "Kaul și colab., Marketing Science, 2025, 44:129–154, citit pe secțiuni: 274 de magazine și servicii mici din trei orașe, cu 3.937 de clienți, 2020–2022. Toate au primit un telefon și o aplicație de contacte. Jumătate, trase la sorți, au primit și o fișă cu două întrebări, ce notă dai și ce am putea face mai bine, plus câte un om care le-o amintea la două săptămâni. După 12 luni: încasări +62%, câștig +54,5%. Clienții neîntrebați cumpărau cu 77% mai mult decât clienții celorlalte afaceri, iar cei întrebați, cu încă 27% peste ei. La produse au schimbat ceva 22% dintre cele care întrebau, față de 4%. Cine a întrebat 30% dintre clienți n-a ieșit sigur mai slab decât cine a întrebat 70%. Despre simpla întrebare: Wood și colab., Personality and Social Psychology Review, 2016, 20:245–268, citit pe secțiuni: 116 teste, 0,24, scăzut la 0,15 după corecția pentru studiile nepublicate; la cumpărături și alte alegeri de client, 21 de teste, 0,34 [0,20; 0,48]. Miles și colab., Journal of Clinical Epidemiology, 2020, 123:59–68, citit pe secțiuni: 43 de teste despre sănătate, 0,06 [0,02; 0,09], iar în cele șase cu planul anunțat dinainte, nimic (−0,02 [−0,07; 0,04]). Bone și colab., Journal of Marketing Research, 2017, 54:156–170 (am citit rezumatul): la un lanț american, clienții al căror chestionar începea cu „ce a mers bine?” au cheltuit într-un an cu 8,25% mai mult decât cei cu un chestionar obișnuit.",
    signature: "„Le-am zis că n-au mărimi mari. Luna asta au adus.”",
    recognize:
      "Ia ultimele zece păreri primite. Pentru câte poți arăta ce ai schimbat? Dacă pentru niciuna, ai strâns note, nu ai întrebat.",
    design:
      "În fiecare săptămână alege câțiva clienți, nu pe toți, și întreabă două lucruri: ce notă dau și ce ai putea face mai bine. La telefon, la casă sau într-un mesaj scurt după livrare; la un canal, într-un comentariu fixat: „ce n-a fost clar?”. Scrie răspunsurile într-un singur loc și, o dată pe lună, repară lucrul care apare cel mai des. Nu trimite chestionare lungi sperând că întrebarea în sine vinde. Comentariul și reparația lunară sunt ideile noastre. Proba: notează încasările și câți clienți revin în următoarele trei luni și compară-le cu aceleași luni din anul trecut.",
    refuse:
      "Nu întreba dacă n-ai de gând să schimbi nimic și nu ascunde o vânzare într-un chestionar. Nu publica doar răspunsurile bune: prezentarea înșelătoare a recenziilor e pe lista neagră (Legea 363/2007, anexa 1, practici înșelătoare, punctul 27).",
    limits:
      "E un singur experiment, în pandemie, cu afaceri din Rwanda care nu-și întrebaseră niciodată clienții pe îndelete; la cine întreabă deja, câștigul va fi probabil mult mai mic. Au avut și un om care le amintea. Cifrele vin din răspunsurile patronilor, nu din casa de marcat. Care dintre schimbări a vândut nu se știe. Testele în care simpla întrebare n-a făcut nimic sunt despre sănătate, nu despre cumpărături.",
    tags: ["kaul", "chintagunta", "vilcassim", "rwanda", "chestionar"],
    related: [
      "plangere-ascultata",
      "primele-recenzii",
      "experimente-nereusite",
      "taie-randuri",
      "pe-hartie-si-pe-bune",
    ],
    protocols: [
      {
        cite: "Kaul, Anderson, Chintagunta & Vilcassim, Marketing Science, 2025",
        n: "274 de afaceri mici din Rwanda, trase la sorți, cu 3.937 de clienți",
        result:
          "Cele puse să-și întrebe clienții: încasări +62% și câștig +54,5% după un an. Au cumpărat mai mult și clienții neîntrebați.",
        status: "mic",
      },
      {
        cite: "Miles et al., J. Clinical Epidemiology, 2020",
        n: "43 de teste despre sănătate, 104.096 de oameni",
        result:
          "Simpla întrebare schimbă foarte puțin ce fac oamenii: 0,06 [0,02; 0,09]. În cele șase teste cu planul anunțat dinainte, nimic.",
        status: "contestat",
      },
      {
        cite: "Wood et al., Personality and Social Psychology Review, 2016",
        n: "116 teste, 54.985 de oameni",
        result:
          "Întrebarea despre ce ai de gând să faci mișcă puțin fapta: 0,24, scăzut la 0,15 după corecția pentru studiile nepublicate. La alegeri de client, 0,34, fără corecție.",
        status: "contestat",
      },
    ],
  },
  {
    id: "mostra-neceruta",
    domain: "strategie",
    node: "str",
    title: "Un cadou mic la intrare, fără condiții, a crescut cumpărăturile din ziua aceea",
    kicker:
      "Fombelle et al., Journal of the Academy of Marketing Science, 2026 · Haisley & Loewenstein, Journal of Marketing Research, 2011",
    summary:
      "Într-un magazin mare din nordul Europei, clienții care au primit la intrare o cafea de vreo 5 dolari au cheltuit în medie 43 de dolari, față de 33 cei care n-au primit nimic. La o companie aeriană, un cupon de zbor trimis prin poștă a adus bani în plus; cupoanele pentru produsele altora, nu. La o bancă, un al doilea cadou mai mic decât primul a făcut rău. Pentru cadoul pus în colet n-am găsit un test.",
    mechanism:
      "Cine primește ceva fără să i se ceară simte recunoștință, care îl face să vrea să revină, și o mică datorie, care îl face să cumpere pe loc. Iar cine primește data viitoare mai puțin compară și se simte dezamăgit. E explicația autorilor, probabilă.",
    substrate:
      "Nu e o scanare a creierului. S-au citit bonuri la ieșire, s-au urmărit bilete cumpărate și depozite la o bancă, iar în experimente oamenii au spus ce ar face.",
    evidence:
      "Fombelle și colab., Journal of the Academy of Marketing Science, 2026, 54:557–578, citit pe secțiuni. Într-un magazin mare, 209 clienți care au acceptat să-și arate bonul. În unele ore cine intra primea o doză de cafea gata de băut, de vreo 5 dolari, în altele nimic: 42,83 dolari pe bon, față de 32,53 (p = 0,01). Într-un supermarket, 307 clienți: 69,23 dolari cu o cafea de 8 dolari în mână, 54,26 fără; cu un tichet pentru aceeași cafea, 62,81, la limită. În experimente cu scene filmate, un cadou de 50 de cenți a mers cam ca unul de 16 dolari, dar acolo oamenii doar au spus ce ar face. Marchand și colab., Journal of Service Research, 2017, 20:105–119, citit pe secțiuni: 1.950 de clienți ai unei companii aeriene din Germania au primit prin poștă, trași la sorți, un cadou cu o scrisoare. Autorii socotesc, cu un model, banii în plus pe 12 săptămâni: un cupon de zbor, +19,92 euro; o inimă de ciocolată, +9,32; cupoane pentru produsele altor firme, −3,22. Haisley și Loewenstein, Journal of Marketing Research, 2011, 48:103–115 (am citit rezumatul): la o bancă, cadourile au crescut depozitele și mulțumirea. Când întâi a venit unul de 100 de dolari și apoi unul de 35, depozitele au scăzut mult, iar efectul a ținut.",
    signature: "„Nici nu cumpărasem nimic și mi-au dat o cafea. Hai să văd ce au.”",
    recognize:
      "Întreabă-te ce trebuie să facă omul ca să primească darul. Dacă răspunsul e „să cumpere”, e o promoție, nu un cadou.",
    design:
      "Fă întâi socoteala: cadoul de 5 dolari a adus vreo 10 dolari în plus pe bon, deci la un adaos mic ieși în pierdere. Începe cu ceva ieftin și legat de ce vinzi: o mostră, o rezervă, un ghid scurt; nu un cupon pentru produsele altora. În magazin, dă-l la intrare. La comenzi, pune-l în colet cu un rând scris: „am pus și o mostră, poate îți prinde bine”, fără cod și fără rugăminte. Abonaților unui canal le poți da un clip în plus, neanunțat. Nu începe prea sus, ca să nu fii nevoit să scazi data viitoare. Coletul și clipul sunt presupunerea noastră. Proba: pune mostra în fiecare a doua comandă, trei luni, și numără câți mai cumpără.",
    refuse:
      "Nu cere în schimb o recenzie bună. Nu numi „cadou” ceva băgat în preț: „gratis” când omul plătește altceva e pe lista neagră (Legea 363/2007, anexa 1, practici înșelătoare, punctul 20). Nu trimite un produs necerut ca apoi să-i ceri banii (practici agresive, punctul 6).",
    limits:
      "Sunt două magazine, doar cu clienți care au vrut să-și arate bonul, și doar banii din ziua aceea: dacă revin mai des nu s-a urmărit. Cadoul s-a dat pe ore, nu tras la sorți om cu om, unor oameni care erau deja în magazin. De la bancă am citit doar rezumatul. La colete și la magazine online nu știm.",
    tags: ["fombelle", "haisley", "marchand", "mostra"],
    related: ["reciprocitate", "apel-de-multumire", "zero-lei", "brelocul-din-pachet"],
    protocols: [
      {
        cite: "Fombelle et al., J. Academy of Marketing Science, 2026",
        n: "209 clienți într-un magazin mare și 307 într-un supermarket",
        result:
          "Cadou fără condiții la intrare: 42,83 dolari pe bon față de 32,53 într-un magazin, 69,23 față de 54,26 în altul.",
        status: "mic",
      },
      {
        cite: "Marchand et al., JSR, 2017",
        n: "1.950 de clienți ai unei companii aeriene din Germania, trași la sorți",
        result:
          "Pe 12 săptămâni, socotit cu un model: cuponul de zbor +19,92 euro, inima de ciocolată +9,32, cupoanele pentru produsele altor firme −3,22.",
        status: "mic",
      },
      {
        cite: "Haisley & Loewenstein, J. Marketing Research, 2011",
        n: "nu e un experiment cu N citit aici. clienții unei bănci, trași la sorți; rezumatul nu spune câți",
        result:
          "Cadourile au crescut depozitele. Un cadou de 35 de dolari venit după unul de 100 le-a scăzut mult, și pe termen lung.",
        status: "mic",
      },
    ],
  },
  {
    id: "marcaj-artizanal",
    domain: "strategie",
    node: "ins",
    title: "„Făcut de mână” a crescut dorința de a cumpăra, mai ales la cadouri pentru cei dragi",
    kicker:
      "Fuchs, Schreier & van Osselaer, Journal of Marketing, 2015 · Song, He & Jiang, Psychology & Marketing, 2023",
    summary:
      "Același săpun, cadou pentru mama, a primit oferte cu 17% mai mari când scria că e făcut de mână. Aceeași cană și același fular au plăcut și ele mai mult cu eticheta asta. La cadouri, dorința a crescut pentru cei dragi, nu și pentru cunoștințe. La oamenii făcuți să simtă că n-au control asupra vieții lor s-a întors pe dos. Vânzări dintr-un magazin n-am găsit.",
    mechanism:
      "Oamenii par să creadă că în lucrul făcut de mână a intrat și grija celui care l-a făcut, iar un cadou cu grijă în el spune mai mult. E explicația autorilor, probabilă; au verificat și alte motive, ca efortul sau calitatea.",
    substrate:
      "Nu e o scanare a creierului. Oamenii au dat note, au spus dacă ar cumpăra, iar în două experimente au făcut oferte pe bani adevărați, puțini.",
    evidence:
      "Fuchs, Schreier și van Osselaer, Journal of Marketing, 2015, 79:98–110, citit: patru studii, 1.246 de oameni. La 263 de americani, chiar înainte de Ziua Mamei, cât ar da cel mult pe un săpun pentru ea, cu bani și săpunuri adevărate trase la sorți: 6,56 dolari când scria „făcut de mână”, 5,63 când scria „făcut la mașină”. La 434 de oameni, dorința de a cumpăra un cadou a crescut pentru cei dragi (4,32 față de 3,61 din 7), nu și pentru cunoștințe (3,92 și 3,99). Vorbele „făcut cu dragoste”, puse lângă produs, n-au schimbat nimic. Song, He și Jiang, Psychology & Marketing, 2023, 40:1431–1445, citit pe secțiuni, altă echipă: patru experimente, 1.048 de oameni. Cana: 6,15 față de 5,21 din 9. Fularul: 7,08 față de 5,83. Un suport de pahar, cu bani adevărați, la 218 studenți: 7,98 față de 5,04 dolari din Hong Kong. Toate, doar la cei cărora nu li se stârnise sentimentul că n-au control; la ceilalți a ieșit invers. Despre munca văzută: Ziano și colab., Collabra: Psychology, 2023, 9:87489 (am citit rezumatul), 1.405 americani, două repetări anunțate dinainte ale unui experiment cunoscut. Rezultate amestecate: ideea că s-a muncit mai mult a ridicat uneori părerea despre calitate, nu și prețul.",
    signature: "„E făcută de cineva, nu de o mașină. Pe asta i-o iau mamei.”",
    recognize:
      "Uită-te dacă eticheta spune cine, unde și în cât timp. Vorbele „făcut cu dragoste”, singure, n-au schimbat nimic în studiu.",
    design:
      "Scrie „lucrat manual” doar la ce chiar e, și spune cine, în cât timp, din ce: „cusută de Maria, la Botoșani, în două ore”. Pe pagina produsului pune rândul lângă preț; în clip, câteva secunde cu mâinile la lucru. Folosește-l mai ales înainte de sărbători și la cadourile pentru cei apropiați; la cele pentru colegi, spune mai degrabă la ce folosește lucrul. La o piesă sau un încărcător, unde contează să fie exact, bănuim că nu ajută. Exemplele sunt ale noastre. Proba: același produs, cu și fără rândul despre cine l-a făcut, pe vizitatori împărțiți la întâmplare, și numără comenzile.",
    refuse:
      "Nu scrie „făcut de mână” pe marfă de serie căreia i-ai lipit o etichetă: informația falsă despre felul în care e făcut un produs e acțiune înșelătoare (Legea 363/2007, articolul 6).",
    limits:
      "S-a măsurat ce spun oamenii și ce oferte mici fac, nu vânzări. Obiectele erau ieftine: căni, fulare, săpunuri. Că efectul se întoarce la cei fără sentiment de control a găsit o singură echipă. Munca multă, spusă ca laudă, nu ridică sigur prețul.",
    tags: ["fuchs", "schreier", "osselaer", "handmade", "artizanal", "ziano"],
    related: [
      "protocol-ikea",
      "culise-operationale",
      "emotie-din-produs",
      "scump-si-bun",
      "efortul-din-spate",
    ],
    protocols: [
      {
        cite: "Fuchs, Schreier & van Osselaer, J. Marketing, 2015",
        n: "1.246 de oameni în patru studii, adunați de noi",
        result:
          "Pentru același săpun, cadou pentru mama, 6,56 dolari când scria că e făcut de mână și 5,63 când scria că e făcut la mașină. La cadouri, efectul apare doar pentru cei apropiați.",
        status: "mic",
      },
      {
        cite: "Song, He & Jiang, Psychology & Marketing, 2023",
        n: "1.048 de oameni în patru experimente, adunați de noi",
        result:
          "În grupul obișnuit, „făcut de mână” a ridicat nota (cana: 6,15 față de 5,21 din 9) și suma licitată (7,98 față de 5,04). La cei făcuți să simtă că n-au control, invers.",
        status: "mic",
      },
      {
        cite: "Ziano, Yeung, Lee, Shi & Feldman, Collabra: Psychology, 2023",
        n: "1.405 oameni din SUA, două repetări anunțate dinainte",
        result:
          "Ideea că s-a muncit mai mult a ridicat părerea despre calitate în unele teste. Prețul dat pe obiect n-a crescut sigur.",
        status: "contestat",
      },
    ],
  },
  {
    id: "remanenta-amagirii",
    domain: "strategie",
    node: "amy",
    title: "Încrederea pierdută s-a refăcut prin fapte; după o minciună, nu de tot",
    kicker: "Schweitzer et al., Organizational Behavior and Human Decision Processes, 2006",
    summary:
      "Într-un joc pe bani cu 262 de studenți, cei cărora partenerul le-a luat banii au avut din nou încredere după câteva runde corecte; cei pe care îi și mințise au rămas mai neîncrezători. Promisiunea „de acum fac altfel” a grăbit revenirea, scuzele singure nu. Că încrederea s-ar pierde mereu mai repede decât se câștigă e mai puțin sigur: studiile se împart.",
    mechanism:
      "O pagubă poate veni din împrejurări și se îndreaptă. O minciună spune ceva despre om, iar vorbele lui de după sunt cântărite altfel: în joc, promisiunea a ajutat mai puțin când venea de la cineva care mințise. E o explicație probabilă.",
    substrate:
      "Nu e o scanare a creierului. S-a numărat de câte ori omul și-a încredințat banii partenerului și ce notă i-a dat.",
    evidence:
      "Schweitzer, Hershey și Bradlow, Organizational Behavior and Human Decision Processes, 2006, 101:1–19, citit pe secțiuni: 262 de studenți americani, șapte runde. În fiecare, omul păstra niște bani sau îi încredința unui partener. Partenerul, scris de fapt dinainte de cercetători, a fost incorect în primele două runde, apoi corect. La jumătate dintre oameni le trimisese înainte și mesaje false: „îți dau înapoi 12 dolari”. Pe termen lung, la cei mințiți șansa să mai încredințeze banii a rămas cu 37 de puncte mai mică, un rezultat la limită. O promisiune a ridicat-o cu 58 de puncte în runda imediat următoare; scuzele singure n-au schimbat nimic sigur. Schniter, Sheremeta și Sznycer, Journal of Economic Behavior & Organization, 2013, 94:242–256, citit pe secțiuni, în varianta de lucru: 458 de oameni, tot un joc pe bani. După o promisiune călcată, au primit din nou încredere 23 din 28 dintre cei care și-au recunoscut greșeala, de obicei cu o ofertă mai bună, și 2 din 8 dintre ceilalți; ce scriau au ales ei, nu sorții. Că încrederea s-ar pierde mai repede decât se câștigă e o idee a lui Slovic, din 1993. Poortinga și Pidgeon, Risk Analysis, 2004, 24:1475–1486 (am citit rezumatul), 396 de britanici, despre alimente modificate genetic: veștile proaste au cântărit mai mult, dar mai ales la cei nehotărâți. Zhu și colab., Frontiers in Psychology, 2023, 14:1207453 (am citit rezumatul), 286 de studenți: o pățanie proastă a scăzut încrederea puțin mai mult decât a crescut-o una bună (p = 0,05), dar veștile doar citite au cântărit la fel.",
    signature: "„Că ați greșit, treacă. Dar mi-ați spus că a plecat și nu plecase.”",
    recognize:
      "Citește explicațiile pe care le-ai dat clienților luna asta. Câte ar rămâne în picioare dacă omul ar vedea ce s-a întâmplat de fapt?",
    design:
      "Când ai greșit, spune motivul adevărat, chiar dacă nu te avantajează: „am uitat comanda pe raft”, nu „a fost o problemă la curier”. Apoi promite un singur lucru pe care îl poți ține și ține-l de câteva ori la rând: în joc, faptele au refăcut încrederea, iar promisiunea doar a grăbit-o. Pe pagina produsului și în reclamă, scoate orice vorbă pe care omul o poate prinde ca falsă când deschide cutia. Într-un clip în care recunoști o greșeală, arată ce ai schimbat. Exemplele sunt ale noastre; s-au încercat doar jocuri.",
    refuse:
      "Nu inventa un motiv pentru o întârziere sau un defect și nu lăuda produsul cu ce nu are: informația falsă care îl face pe om să cumpere e acțiune înșelătoare (Legea 363/2007, articolul 6).",
    limits:
      "Sunt jocuri cu câțiva dolari, mai ales cu studenți, nu un magazin. În primul au fost cam 30–40 de oameni în fiecare grup, iar „pe termen lung” e o socoteală a autorilor din șapte runde, nu ani. O repetare a lui n-am găsit. În al doilea, cine s-a scuzat a și promis mai mult, deci nu știm ce a ajutat.",
    tags: ["schweitzer", "bradlow", "schniter", "poortinga", "pidgeon", "slovic"],
    related: [
      "cupon-reparator",
      "remedierea-ingrata",
      "minus-recunoscut",
      "negativitate",
      "calitatea-taiata-pe-ascuns",
      "convingator-dar-gresit",
    ],
    protocols: [
      {
        cite: "Schweitzer et al., OBHDP, 2006",
        n: "262 de studenți americani, un joc pe bani în șapte runde",
        result:
          "După fapte corecte, încrederea revine. La cei mințiți rămâne pe termen lung cu 37 de puncte mai jos, la limită. Promisiunea grăbește revenirea, scuzele singure nu.",
        status: "mic",
      },
      {
        cite: "Schniter, Sheremeta & Sznycer, J. Economic Behavior & Organization, 2013",
        n: "458 de oameni, un joc pe bani în două runde",
        result:
          "După o promisiune călcată, 23 din 28 dintre cei care și-au recunoscut greșeala au primit din nou încredere, față de 2 din 8 dintre ceilalți. Nu au fost trași la sorți.",
        status: "mic",
      },
      {
        cite: "Zhu, Yao & Jiang, Frontiers in Psychology, 2023",
        n: "286 de studenți, două experimente cu un joc pe bani",
        result:
          "Pățaniile proaste scad încrederea puțin mai mult decât o cresc cele bune (p = 0,05). Veștile doar citite cântăresc la fel.",
        status: "contestat",
      },
    ],
  },
  {
    id: "cumparatori-rari",
    domain: "strategie",
    node: "hip",
    title: "Mărcile mici au mai puțini clienți, iar ei cumpără și ceva mai rar",
    kicker:
      "Ehrenberg, Goodhardt & Barwise, Journal of Marketing, 1990 · „Double Jeopardy – 50 Years On”, Australasian Marketing Journal, 2017",
    summary:
      "O marcă mică are mult mai puțini cumpărători decât una mare, iar cei pe care îi are cumpără de la ea și puțin mai rar. Regula s-a regăsit în 32 de verificări, unele la peste 35 de ani distanță, și la cumpărăturile mari, și în țări în dezvoltare. Dacă la tine revin mai puțini decât la un magazin mare, e de așteptat, nu neapărat un semn că greșești.",
    mechanism:
      "Cine cumpără rar dintr-o categorie ia de obicei marca pe care o știe toată lumea. Cine cumpără des încearcă mai multe, deci marca mică își împarte clienții cu cele mari. E explicația obișnuită, probabilă.",
    substrate:
      "Nu e o scanare a creierului. S-a numărat câți oameni cumpără o marcă și cât de des.",
    evidence:
      "Ehrenberg, Goodhardt și Barwise, Journal of Marketing, 1990, 54:82–91 (am citit rezumatul): trecere în revistă; există și excepții cunoscute. Graham și colab., „Double Jeopardy – 50 Years On”, Australasian Marketing Journal, 2017, 25:278–287 (am citit rezumatul): 32 de verificări noi, pe cumpărare de lungă durată, piețe în dezvoltare, cumpărături mari și firme cu mai multe mărci, fără să găsească un loc unde regula nu ține. Un exemplu cu cifre, dintr-un raport al Institutului Ehrenberg-Bass publicat de LinkedIn, care vinde reclame, citit pe secțiuni: firmele din Marea Britanie și băncile lor. Barclays are drept cliente 41% dintre firme, cu 5,7 produse în medie; Metro, 11%, cu 3,2 produse. Nici mulțumirea nu spune sigur cine revine. Curtis și colab., Journal of Consumer Satisfaction, Dissatisfaction & Complaining Behavior, 2011, 24:1–26, citit pe secțiuni: mulțumirea se leagă strâns de intenția de a cumpăra din nou (0,63). La cumpărăturile adevărate, în șase studii, legătura medie a fost 0,56, dar atât de împrăștiată încât putea fi și zero.",
    signature: "„Îmi place la ei, dar de obicei iau de unde ia toată lumea.”",
    recognize:
      "Te compari cu un magazin mare și te sperii că la el revin mai mulți. Întâi compară câți clienți are fiecare cu totul.",
    design:
      "Compară-te cu magazine de mărimea ta. Dacă vrei să crești, pune grosul banilor în a fi găsit de oameni care n-au cumpărat niciodată de la tine: reclamă, căutare, clipuri pentru cine nu te știe. E sfatul pe care autorii îl trag din regulă, nu un test. Revenirea ține-o ușoară: comandă din nou dintr-un clic, un mesaj când se termină produsul. La un canal mic bănuim că e la fel, deci fă clipuri care se înțeleg fără cele dinainte. Proba: în fiecare lună scrie două numere, câți clienți noi ai avut și câte comenzi pe client. Când vânzările cresc, vezi care s-a mișcat.",
    refuse:
      "Nu te da drept mare: „mii de clienți fideli” când ai zeci e o informație falsă și poate fi acțiune înșelătoare (Legea 363/2007, articolul 6).",
    limits:
      "E o regularitate între mărci, nu un test: nu spune ce se întâmplă dacă lucrezi un an la fidelitate. Cele două lucrări despre regulă le-am citit în rezumat, fără mărimi. Institutul care o apără o folosește și ca argument pentru reclamă către toată lumea. Există mărci mici cu clienți foarte fideli.",
    tags: ["ehrenberg", "goodhardt", "barwise", "jeopardy"],
    related: ["multiplicatorul-tarp", "fidelizare-supraestimata", "faima-singura", "expunere-mera"],
    protocols: [
      {
        cite: "„Double Jeopardy – 50 Years On”, Australasian Marketing Journal, 2017",
        n: "32 de verificări pe piețe diferite, unele la peste 35 de ani distanță",
        result:
          "Mărcile mici au mai puțini cumpărători și puțin mai puțin fideli. Nu s-a găsit un loc unde regula să nu țină.",
        status: "ține",
      },
      {
        cite: "Ehrenberg, Goodhardt & Barwise, J. Marketing, 1990",
        n: "nu e un experiment cu N citit aici. trecere în revistă a datelor despre multe mărci",
        result:
          "O marcă mică are mult mai puțini cumpărători decât una mare, iar ei tind s-o cumpere mai rar.",
        status: "ține",
      },
      {
        cite: "Curtis et al., J. Consumer Satisfaction, Dissatisfaction & Complaining Behavior, 2011",
        n: "șase studii cu cumpărături adevărate, 13.098 de oameni",
        result:
          "Mulțumirea se leagă de intenția de a cumpăra din nou (0,63). De cumpărăturile adevărate, legătura medie e 0,56, dar putea fi și zero.",
        status: "contestat",
      },
    ],
  },
  {
    id: "multiplicatorul-tarp",
    domain: "strategie",
    node: "pfc",
    title: "„De cinci ori mai ieftin să păstrezi un client” circulă fără niciun studiu la vedere",
    kicker:
      "Keiningham et al., Loyalty Myths, 2005 · East, Hammond & Gendall, Journal of Marketing Management, 2006",
    summary:
      "Cifra că un client nou costă de cinci ori mai mult decât unul păstrat circulă din anii '80, dar sursele pe care le-am deschis nu numesc niciun studiu. O fișă a guvernului american o dă fără an și fără metodă, iar o revistă de la Harvard scrie „între 5 și 25 de ori”, tot fără sursă. La un mare magazin pe catalog, clienții vechi n-au fost neapărat și cei mai profitabili.",
    mechanism:
      "Sună logic, fiindcă pe clientul vechi îl ai deja, iar o cifră rotundă repetată destul ajunge să pară dovedită. Din socoteală lipsesc de obicei reducerile date celor care oricum ar fi cumpărat. De ce ține mitul e doar părerea noastră, nu ceva măsurat.",
    substrate:
      "Nu e o scanare a creierului, iar la cifra de cinci n-am găsit nicio măsurătoare. În studiile de mai târziu s-au urmărit cumpărături, costuri și câștig pe client.",
    evidence:
      "Am mers pe urma cifrei. Harvard Business Review, 2014, citit: „între 5 și 25 de ori, după ce studiu crezi”, fără să numească vreunul. O fișă a Biroului pentru consumatori al guvernului american, citită: „de 5 ori (TARP)”, fără an, titlu sau metodă; TARP era o firmă de cercetare din zona Washingtonului. Keiningham și colab., Loyalty Myths, 2005, am citit fragmentul publicat de Ipsos, firma autorilor, care vinde studii despre clienți: cel mai vechi fir găsit de ei duce la TARP, la sfârșitul anilor '80. Recunosc că au repetat și ei cifra și o numesc mit. East, Hammond și Gendall, Journal of Marketing Management, 2006, 22:5–23 (am citit rezumatul): pe multe piețe sunt puține dovezi că un client vechi valorează mai mult decât unul nou, iar pe cei vechi poate fi greu să-i influențezi cu câștig. Reinartz și Kumar, Journal of Marketing, 2000, 64:17–35 (am citit rezumatul): un mare magazin pe catalog, cumpărături zilnice pe trei ani. Datele au contrazis așteptările că un client vechi aduce mai mult câștig, costă mai puțin și plătește mai mult.",
    signature: "„Toată lumea știe că e de cinci ori mai ieftin.”",
    recognize:
      "Vezi cifra într-o prezentare, fără an și fără nume. Întreabă: cinci ori față de ce, la ce firmă, măsurat cum?",
    design:
      "Fă socoteala ta, o dată la trei luni. Un client nou: tot ce ai dat pe reclame și pe reduceri la prima comandă, împărțit la câți clienți noi au venit. O revenire: ce ai dat pe e-mailuri, coduri și puncte, împărțit la comenzile în plus față de oameni cărora nu le-ai trimis nimic. Fără grupul ăsta, îi treci la „păstrați” și pe cei care reveneau oricum. Dacă auzi cifra într-un curs, într-un clip sau în oferta unei agenții, cere studiul. Dacă o ai tu într-un clip sau pe o pagină, scoate-o. Împărțirea asta e a noastră.",
    refuse:
      "Nu folosi „de cinci ori” ca să vinzi un program de fidelizare, un curs sau o aplicație. O cifră pe care n-o poți dovedi nu intră în reclamă.",
    limits:
      "Că n-are dovadă nu înseamnă că e pe dos: la tine poate fi chiar mai ieftin să aduci înapoi un om mulțumit. Raportul firmei TARP nu l-am găsit, deci poate există undeva. Studiile de mai târziu sunt vechi, le-am citit în rezumat, iar la bănci, telefonie și alte contracte lucrurile pot sta altfel.",
    tags: ["tarp", "keiningham", "reinartz", "gendall"],
    related: ["cumparatori-rari", "fidelizare-supraestimata", "incrementalitate", "cod-pentru-cos"],
    protocols: [
      {
        cite: "TARP, cifra „de cinci ori”, anii '80",
        n: "nu e un experiment cu N citit aici. trei surse deschise de noi, niciun studiu cu metodă",
        result:
          "Cifra e dată fără an, fără firme și fără fel de măsurare. Cercetătorii care i-au luat urma o numesc mit.",
        status: "contestat",
      },
      {
        cite: "Reinartz & Kumar, J. Marketing, 2000",
        n: "nu e un experiment cu N citit aici. clienții unui mare magazin pe catalog, trei ani; rezumatul nu spune câți",
        result:
          "Clienții vechi n-au fost neapărat profitabili, iar așteptarea că ar costa mai puțin sau ar plăti mai mult n-a ieșit.",
        status: "contestat",
      },
      {
        cite: "East, Hammond & Gendall, J. Marketing Management, 2006",
        n: "nu e un experiment cu N citit aici. trecere în revistă a cercetărilor despre păstrarea clienților",
        result:
          "Pe multe piețe, puține dovezi că un client vechi valorează mai mult decât unul nou. Clienții noi au fost poate subprețuiți.",
        status: "contestat",
      },
    ],
  },
];
