import type { Entry } from "@/lib/nous/types";

// Prețul, dovada și încrederea într-un magazin.
export const batchAdsTrust: Entry[] = [
  {
    id: "cost-ascuns",
    domain: "strategie",
    node: "amy",
    title: "Costul arătat abia la final aduce bani și e interzis",
    kicker: "Blake, Moshary, Sweeney & Tadelis, Marketing Science, 2021",
    summary:
      "Un site mare de bilete a ascuns taxele până la plată pentru o parte dintre vizitatori. Ei au cumpărat mai des și locuri mai scumpe decât cei care au văzut prețul întreg de la început. Oferta era aceeași, doar că au aflat târziu cât costă. În Uniunea Europeană e interzis. Fișa stă aici ca să recunoști practica, nu ca s-o copiezi.",
    mechanism:
      "Probabil omul alege după prima cifră pe care o vede, iar când apare costul întreg a pornit deja cumpărarea. Unii renunță atunci, dar până acolo ajung mai mulți, așa că totalul tot crește. Se adaugă și efortul de a căuta din nou: puțini s-au întors de la plată ca să aleagă altceva.",
    substrate:
      "S-au numărat comenzi și bani pe un site real. Nu e o scanare a creierului, iar autorii vorbesc despre cât de vizibil e prețul, nu despre emoții.",
    evidence:
      "Blake, Moshary, Sweeney și Tadelis, Marketing Science, 2021, 40:619–636: câteva milioane de vizitatori StubHub din SUA, împărțiți la întâmplare, între 19 și 31 august 2015. Cu taxele (cam 15%) arătate abia la plată, încasările pe vizitator au fost cu 20,64% mai mari (eroare standard 1,38), iar șansa de cumpărare cu 14,1%. La ultimul pas, șansa de a termina comanda a fost cu 44,58% mai mică, dar până acolo ajunseseră mai mulți. La cei cu cel puțin zece vizite, încasările au fost cu 15,09% mai mari. Într-un test din 2012, pe 99 de meciuri, taxele la vedere au scăzut șansa de cumpărare cu 12,38% (p = 0,076). Alt rezultat au găsit Dertwinkel-Kalt, Köster și Sutter, European Economic Review, 2020 (am citit varianta de lucru): 34.902 oameni pe site-ul unui cinema german, nouă luni. Suplimentul 3D de 3 euro, pomenit doar în notă, a crescut punerea biletelor în coș cu 5,4 puncte procentuale, dar nu și cumpărările. Chetty, Looney și Kroft, American Economic Review, 2009 (am citit rezumatul): într-un magazin alimentar, etichetele cu taxa inclusă au scăzut cererea cu 8%. Brown, Hossain și Morgan, Quarterly Journal of Economics, 2010, 125:859–876 (am citit rezumatul), la licitații online: o livrare mare și ascunsă a crescut încasările, dar când livrarea era mică, vânzătorul a câștigat mai mult dacă o spunea.",
    signature: "„Pe pagină scria 100 de lei. La plată s-au făcut 119.”",
    recognize:
      "Caută un cost obligatoriu care apare abia în coș: livrare, procesare, ambalare, ramburs. Dacă există, e o greșeală de reparat, nu o idee de copiat.",
    design:
      "Scrie prețul întreg de la prima afișare, cu livrarea lângă el: „100 de lei, livrarea 19, total 119”. Dacă livrarea depinde de comandă, spune cum se calculează. Dacă e mică, spune-o fără grijă: la licitațiile online, livrarea mică spusă din start a adus mai mult. Proba: totalul de la ultimul pas minus totalul anunțat la început trebuie să dea zero.",
    refuse:
      "Nu ascunde niciun cost obligatoriu până la ultimul pas, oricât ar aduce. În România e omisiune înșelătoare (Legea 363/2007, articolul 7), cu amendă de la 20.000 la 100.000 de lei, dublă dacă sunt afectați peste 100 de consumatori. Clientul nici nu datorează un cost care nu i s-a spus înainte de comandă (OUG 34/2014, articolul 6).",
    limits:
      "Testul mare e pe bilete, în SUA, cu o taxă procentuală. La un cinema german, unde costul se afla repede și renunțarea era ușoară, oamenii au pus mai des bilete în coș, dar n-au cumpărat mai mult. La cei care veneau des pe site, efectul e mai mic, nu zero. În anul de după, clienții nu au plecat mai des, dar între timp tot site-ul trecuse la taxe ascunse. Ce pierde firma în timp nu știm.",
    tags: ["livrare", "ramburs", "drip", "stubhub", "blake", "tadelis"],
    related: ["minge-joasa", "tipare-intunecate", "frictiune", "pret-taiat", "taxe-desprinse"],
    protocols: [
      {
        cite: "Blake, Moshary, Sweeney & Tadelis, Marketing Science, 2021",
        n: "câteva milioane de vizitatori pe StubHub, în 2015; plus 99 de meciuri în testul din 2012",
        result:
          "Cu taxele arătate abia la plată, încasările pe vizitator au fost cu 20,64% mai mari, iar șansa de cumpărare cu 14,1%. Câștigul vine din faptul că omul nu vede prețul întreg când alege.",
        status: "ține",
      },
      {
        cite: "Dertwinkel-Kalt, Köster & Sutter, European Economic Review, 2020",
        n: "34.902 oameni pe site-ul unui cinema german, nouă luni",
        result:
          "Suplimentul 3D pomenit doar în notă a crescut punerea biletelor în coș cu 5,4 puncte procentuale, dar nu și cumpărările. Când costul se află repede și renunțarea e ușoară, ascunderea nu a mai adus nimic.",
        status: "contestat",
      },
    ],
  },
  {
    id: "pret-taiat",
    domain: "strategie",
    node: "str",
    title: "Prețul tăiat prinde. Cel inventat e interzis",
    kicker: "Krishna, Briesch, Lehmann & Yuan, Journal of Retailing, 2002",
    summary:
      "Un preț vechi mai mare, pus lângă cel de acum, face oferta să pară mai bună, iar oamenii cumpără mai ușor. Se vede și la produse al căror preț vechi nu a existat niciodată. De aceea legea cere ca prețul tăiat să fie unul adevărat. Dacă alături scrie și prețul cerut de obicei, efectul dispare. La reducerile mici, prețul tăiat nu ajută.",
    mechanism:
      "Probabil puțini știu cât costă de obicei un lucru, așa că iau cifra tăiată drept măsură, iar diferența se simte ca un câștig. Se pare că o cred pe cuvânt: într-un experiment, când au văzut că prețul vechi era inventat, oferta nu le-a mai părut mai bună, iar vânzătorul le-a părut mai necinstit.",
    substrate:
      "S-a măsurat cât de bună pare oferta, ce aleg oamenii într-un experiment și cât plătesc în magazine. Nu e o scanare a creierului.",
    evidence:
      "Krishna, Briesch, Lehmann și Yuan, Journal of Retailing, 2002, 78:101–118 (am citit rezumatul, care nu dă mărimea efectului): sinteză pe 20 de articole. Prețul obișnuit afișat face oferta să pară mai bună la reducerile mari, credibile sau exagerate, nu și la cele mici. Compeau și Grewal, Journal of Public Policy & Marketing, 1998, 17:257–273 (am citit rezumatul), altă sinteză: comparația cu un preț mai mare e o unealtă puternică și lasă mult loc de înșelat. Staelin, Urbany și Ngwe, Journal of Marketing, 2023, 87:826–846 (am citit rezumatul și articolul autorilor), în laborator: 900 de oameni, cu alegeri care le schimbau plata. Prețul obișnuit pus lângă cel redus a crescut șansa de cumpărare, iar prețul cerut cel mai des, scris alături, a șters efectul. Ngwe, document de lucru, Harvard Business School, 2018 (am citit articolul școlii despre el): în magazinele outlet ale unui brand mare din SUA, un dolar în plus la prețul tăiat a mers cu 77 de cenți în plus plătiți, și la produse care nu se vânduseră niciodată la acel preț. E o legătură din date de vânzări, nu un test. Park, Xie și Xie, Marketing Science, 2023, 42:37–47 (am citit rezumatul): 13 luni de date de pe Amazon; cei care au ridicat prețul și au pus în aceeași clipă un preț tăiat au câștigat mai mult pe bucată și au vândut mai multe bucăți.",
    signature: "„De la 400 la 199! Nici nu știam că fusese 400.”",
    recognize:
      "Caută un preț tăiat sau un procent cu minus. La ce preț s-a vândut chiar aici în ultima lună? Dacă nimeni nu poate arăta, cifra tăiată e decor.",
    design:
      "Taie doar cel mai mic preț la care ai vândut tu produsul în cele 30 de zile dinaintea reducerii și calculează procentul de la el. Exemplu: l-ai vândut cu 149, apoi cu 129, acum ceri 99. Tai 129, nu 149, și scrii −23%. Dacă 129 era deja o treaptă din aceeași campanie de reduceri, rămâne 149. Păstrează istoricul prețurilor, pentru că dovada o aduci tu. La o reducere mică lasă doar prețul nou.",
    refuse:
      "Nu tăia un preț pe care nu l-ai cerut și nu urca prețul înainte de reducere. HG 947/2000, articolul 4¹: prețul anterior e cel mai mic din ultimele 30 de zile, altfel amendă de la 5.000 la 30.000 de lei. Curtea de Justiție a UE (cauza C-330/23) spune că și procentul, și lauda de tip „preț avantajos” pornesc tot de la el.",
    limits:
      "Nu știm cât aduce, în lei, o reducere cinstită la un magazin mic. Cifra din magazinele outlet e o legătură dintr-un singur lanț. Sintezele măsoară mai ales cât de bună pare oferta, nu vânzări, iar rezumatul nu spune de unde încolo o reducere e „mare”. Experimentul din 2023 nu l-am găsit refăcut. Cine îți știe prețurile e mai greu de mișcat.",
    tags: ["reducere", "discount", "outlet", "krishna", "ngwe", "staelin"],
    related: [
      "ancorare",
      "cel-mult-cateva-reduceri",
      "reducere-in-lei",
      "cod-pentru-cos",
      "scump-si-bun",
      "cost-ascuns",
      "prospect",
    ],
    protocols: [
      {
        cite: "Krishna, Briesch, Lehmann & Yuan, Journal of Retailing, 2002",
        n: "20 de articole publicate; numărul de oameni nu e în rezumat",
        result:
          "Prețul obișnuit afișat lângă cel redus face oferta să pară mai bună la reducerile mari, chiar și exagerate, nu și la cele mici. S-au măsurat păreri, nu vânzări.",
        status: "ține",
      },
      {
        cite: "Staelin, Urbany & Ngwe, Journal of Marketing, 2023",
        n: "900 de oameni, cu alegeri care le schimbau plata",
        result:
          "Prețul obișnuit pus lângă cel redus a crescut șansa de cumpărare. Când scria alături și prețul cerut cel mai des, efectul a dispărut.",
        status: "mic",
      },
      {
        cite: "Ngwe, Harvard Business School, document de lucru, 2018",
        n: "nu e un experiment cu N citit aici. magazinele outlet ale unui brand mare din SUA",
        result:
          "Un dolar în plus la prețul tăiat a mers cu 77 de cenți în plus plătiți, și la produse care nu se vânduseră niciodată la acel preț. E o legătură, nu un test.",
        status: "mic",
      },
    ],
  },
  {
    id: "cifra-din-stanga",
    domain: "strategie",
    node: "pfc",
    title: "99 în loc de 100 ajută, dar puțin",
    kicker: "Troll et al., Journal of Consumer Psychology, 2024",
    summary:
      "Un preț aflat imediat sub un număr rotund pare mai mic decât este. Se vede la milioane de curse cu mașina, în supermarketuri și când aduni experimentele la un loc. Dar câștigul e mic, iar când ții seama de studiile rămase nepublicate, uneori nu se mai vede. Și se poate întoarce împotriva ta: când varianta mică stă sub prag, oamenii trec mai greu la cea mare.",
    mechanism:
      "Citim numărul de la stânga, iar prima parte fixează impresia. De la 10,99 la 11,00 e doar un ban, dar se schimbă partea din față, deci pare un salt. Probabil e economie de atenție, nu o greșeală de calcul: la produsele pe care clienții le știau din anii trecuți, efectul a fost mai slab.",
    substrate:
      "S-au numărat curse acceptate, produse vândute și răspunsuri în experimente. Nu e o scanare a creierului.",
    evidence:
      "Troll, Frankenbach, Friese și Loschelder, Journal of Consumer Psychology, 2024, 34:299–325 (am citit rezumatul), sinteză cu planul scris dinainte: pe 69 de studii, 362 de rezultate și 40.541 de oameni, prețul de imediat sub prag crește puțin cumpărarea, g = 0,13 [0,01; 0,25]. Prețul pare mai bun, g = 0,28 [0,09; 0,48], calitatea la fel, g = 0,00. După corecția pentru studii nepublicate efectele scad, iar unele nu se mai deosebesc sigur de zero. List, Muir, Pope și Sun, Review of Economic Studies, 2023, 90:3186–3237: 1,7 milioane de oferte Lyft între 10,96 și 11,03 dolari, acceptate de 50,1% la 10,99 și de 48,7% la 11,00. Apoi un test pe 21 de milioane de pasageri, două luni: prețurile aflate cu cel mult nouă cenți peste prag au coborât sub el. Cel mai bun dintre cele cinci grupuri a adus 0,39% profit în plus pe utilizator (eroare standard 0,11). Strulov-Shlain, Review of Economic Studies, 2023, 90:2612–2645 (am citit rezumatul): 3.500 de produse, 25 de lanțuri din SUA; un cent peste un preț terminat în 99 e simțit ca peste 20 de cenți. Anderson și Simester, Quantitative Marketing and Economics, 2003, 1:93–110 (am citit rezumatul): trei teste pe teren, cerere mai mare în toate, mai ales la produse noi. Kim, Malkoc și Goodman, Journal of Consumer Research, 2022, 48:1096–1112 (am citit rezumatul și comunicatul universității), la o tarabă cu cafea: cu cafeaua mică la 1 dolar, 56% au luat-o pe cea mare; cu ea la 0,95, doar 29%.",
    signature: "„E nouăzeci și ceva de lei”, spus despre 99,99.",
    recognize:
      "Stă prețul exact pe un număr rotund sau cu puțin peste: 100, 101, 201? Partea din față lucrează împotriva lui. Se termină în 99? Lucrează pentru el, dar puțin.",
    design:
      "Dacă prețul cade exact pe un prag rotund sau imediat peste el, coboară-l sub prag: 99 în loc de 100 sau 101. Mai mult nu merită tăiat pentru atât. Dacă vrei ca omul să treacă la varianta mare, fă invers: varianta mică la 100, nu la 99, când cea mare e 120. Lasă ajustarea asta la urmă, după prețul întreg, poze și recenzii.",
    refuse:
      "Nu scrie banii atât de mic încât 99,99 să fie citit 99. Nu împărți prețul pe zi sau pe lună ca să pară sub un prag, cu totalul ascuns: prețul întreg e informație esențială (Legea 363/2007, articolul 7, alineatul 4).",
    limits:
      "Efectul mediu e mic și, după corecții, poate fi zero. Niciun test citit nu e în lei: pragul de 100 de lei e o presupunere. La o cursă se decide repede; la o mobilă sau la un cadou poate fi altfel. Când oamenii știu prețurile, efectul pare mai slab.",
    tags: ["lyft", "strulov", "loschelder", "malkoc"],
    related: [
      "ancorare",
      "incadrare",
      "pret-taiat",
      "suta-rotunda",
      "reducere-in-lei",
      "plusul-afisat",
    ],
    protocols: [
      {
        cite: "Troll, Frankenbach, Friese & Loschelder, Journal of Consumer Psychology, 2024",
        n: "69 de studii, 362 de rezultate, 40.541 de oameni",
        result:
          "Prețul de imediat sub prag crește puțin cumpărarea (g = 0,13 [0,01; 0,25]). După corecția pentru studii nepublicate, efectul scade și uneori nu se mai deosebește sigur de zero.",
        status: "mic",
      },
      {
        cite: "List, Muir, Pope & Sun, Review of Economic Studies, 2023",
        n: "21 de milioane de pasageri Lyft în test, două luni; peste 600 de milioane de oferte în datele dinainte",
        result:
          "Au acceptat cursa 50,1% la 10,99 dolari și 48,7% la 11,00. În test, mutarea unor prețuri sub prag a adus cel mult 0,39% profit în plus pe utilizator.",
        status: "mic",
      },
      {
        cite: "Strulov-Shlain, Review of Economic Studies, 2023",
        n: "3.500 de produse, 25 de lanțuri de magazine din SUA",
        result:
          "Un cent peste un preț terminat în 99 a scăzut vânzările de parcă prețul ar fi crescut cu peste 20 de cenți. E din date de casă, nu dintr-un test.",
        status: "mic",
      },
    ],
  },
  {
    id: "zero-lei",
    domain: "strategie",
    node: "str",
    title: "Zero lei nu e doar un preț mai mic",
    kicker: "Shampanier, Mazar & Ariely, Marketing Science, 2007",
    summary:
      "Când un lucru a trecut de la un ban la gratis, mult mai mulți oameni l-au luat, deși altul mai bun se ieftinise exact la fel. Mai târziu, alte echipe au văzut și reversul. La gratis iau mai mulți, dar fiecare ia mai puțin. Iar când trebuie drum, timp sau un risc, un preț mic poate atrage mai bine decât zero.",
    mechanism:
      "Probabil un lucru fără niciun cost se simte bine înainte de orice calcul. Dar tot zero îl face pe om să se uite la ce mai are de dat: drum, timp, un risc. Dacă astea sunt mari, bucuria nu le acoperă. Când iei de pe masă, poate lucrează și bunul-simț: la gratis nu se cade să iei mult.",
    substrate:
      "S-a numărat ce au luat oamenii de pe masă și la ce cursuri s-au înscris. Starea lor au spus-o singuri, pe o scară. Nu e o scanare a creierului.",
    evidence:
      "Shampanier, Mazar și Ariely, Marketing Science, 2007, 26:742–757, experimentul 2, 398 de oameni: când două bomboane s-au ieftinit amândouă cu un cent, cea ajunsă la zero a urcat de la 27% la 69% dintre cei care au luat ceva. Masa era într-un centru studențesc din SUA, iar prețurile se schimbau cam la 45 de minute, nu pe om. La o cantină, cu 232 de clienți, de la 21% la 71%. Zhang, Lane și Grisolía, Experimental Economics, 2025, 28:1101–1122: 944 de observații, în două valuri (418 și 526), într-o cafenea și un mall din Ningbo, China. La zero, față de un preț de un ban, ciocolata simplă a fost luată de 42,74% în loc de 20,66%, dar câte 1,98 bucăți în loc de 6,72; la cea scumpă, creșterea numărului de oameni e nesigură. Fan, Cai și Bodenhausen, Journal of the Academy of Marketing Science, 2022, 50:521–537: 3.511 cursuri pentru elevi, din China. La cele online, cererea cea mai mare a fost la zero, la cele cu drum a fost la un preț mic.",
    signature: "„E gratis, iau și eu.” Apoi: „Da, dar trebuie să ajung până acolo.”",
    recognize:
      "Caută „gratuit”, „cadou”, „bonus”, „0 lei” și întreabă: ce mai dă omul ca să-l primească? Bani, drum, date, timp, un abonament? Dacă dă ceva, trebuie scris lângă.",
    design:
      "Folosește „gratuit” unde omul chiar nu mai dă nimic și scrie condiția în aceeași frază: transport, comandă minimă, durată. Unde îi ceri drum sau timp, probează și un preț mic, simbolic, cu oamenii împărțiți la întâmplare. Numără câți vin până la capăt, nu doar câți se înscriu.",
    refuse:
      "Nu numi „gratuit” un lucru pentru care omul plătește altceva decât livrarea. E pe lista neagră: Legea 363/2007, anexa 1, practici înșelătoare, punctul 20. Nu lăsa proba gratuită să devină singură abonament fără prețul și data scrise la vedere.",
    limits:
      "Testele celebre sunt pe bomboane de câțiva cenți, într-un campus. La lucruri scumpe nu știm cât ține. Un cadou slab pus lângă un lucru bun poate chiar strica: vezi „Un adaos slab poate face tot pachetul să pară mai ieftin”. E contestat pentru că studiile nu spun același lucru: uneori zero aduce mai mulți oameni, uneori nu schimbă nimic sigur, uneori strică. Datele despre cursuri sunt o legătură, nu o tragere la sorți.",
    tags: ["gratis", "gratuit", "bonus", "shampanier"],
    related: [
      "heuristica-afect",
      "reciprocitate",
      "cost-ascuns",
      "trial-abonament",
      "brelocul-din-pachet",
    ],
    protocols: [
      {
        cite: "Shampanier, Mazar & Ariely, Marketing Science, 2007",
        n: "398 de oameni în experimentul 2; 232 de clienți la cantină",
        result:
          "De la un cent la gratis, bomboana simplă a urcat de la 27% la 69% dintre cei care au luat ceva, deși și cea bună se ieftinise cu un cent. La cantină, de la 21% la 71%.",
        status: "contestat",
      },
      {
        cite: "Zhang, Lane & Grisolía, Experimental Economics, 2025",
        n: "944 de observații într-o cafenea și un mall din China",
        result:
          "La zero, ciocolata simplă a fost luată de 42,74% în loc de 20,66%, dar câte 1,98 bucăți în loc de 6,72. La cea scumpă, creșterea e nesigură.",
        status: "contestat",
      },
      {
        cite: "Fan, Cai & Bodenhausen, Journal of the Academy of Marketing Science, 2022",
        n: "3.511 cursuri; plus patru studii, unul cu 205 studenți",
        result:
          "La cursurile online, cererea cea mai mare a fost la zero. La cele cu drum, un preț mic a umplut mai multe locuri decât zero.",
        status: "contestat",
      },
    ],
  },
  {
    id: "termen-limita",
    domain: "strategie",
    node: "amy",
    title: "Pe internet, oferta cu termen ajută puțin sau deloc",
    kicker: "Hmurovic, Lamberton & Goldsmith, Journal of Marketing Research, 2023",
    summary:
      "Pe internet, oferta cu termen nu aduce un câștig constant față de aceeași ofertă fără termen. Întrebați, oamenii spun că ar cumpăra mai ușor când e un termen. În magazinele online însă câștigul e mic, cu destule rezultate pe minus, iar ajutorul s-a văzut mai ales la gesturi ușoare, cum e clicul. Într-un test, mesajele care presează au adus și mai multe retururi.",
    mechanism:
      "Pe internet, graba îl face pe om să se întrebe ce vrea vânzătorul de la el. Autoarele cred că asta strică efectul. Un motiv din afara magazinului, o sărbătoare sau un sezon, pare să mai liniștească bănuiala. Termenul scurt are și un cost simplu: cine nu poate azi, pierde oferta.",
    substrate:
      "S-au măsurat interes, clicuri, bani pe vizitator și cereri de împrumut. Nu s-a măsurat stresul și nu e o scanare a creierului.",
    evidence:
      "Hmurovic, Lamberton și Goldsmith, Journal of Marketing Research, 2023, 60:299–328 (am citit rezumatul și interviul cu autoarele): o sinteză și mai multe experimente, două pe teren, în care câștigurile văzute în magazine nu apar constant online. Când au apărut, au fost mai ales la gesturi care nu costă nimic, ca deschisul unui email. Un motiv din afara magazinului poate ajuta, mai ales când mai e puțin timp. Browne și Swarbrick Jones, Qubit, 2017, raportul unei firme care vinde astfel de teste: 119 variante cu cronometru, +1,5% venit pe vizitator, interval 0,7–2,3, cam 7 din 10 pe plus; nu se spune câte termene erau adevărate. Ghose, Lee, Nam și Oh, Journal of Marketing Research, 2024, 61:517–535 (am citit rezumatul și comunicatul universității), aproape 6.000 de clienți, împărțiți la întâmplare: mesajele care presează, cu stoc puțin, timp puțin sau ce fac alții, au adus vânzări puțin mai mari și mai multe retururi. Tiemessen, Schraffenberger și Acar, CHI, 2023 (am citit teza din spatele lui), 245 de oameni într-un magazin simulat: cu un cronometru fals, produsul redus nu a fost ales mai des decât cu reducerea simplă, iar unii au numit cronometrul manipulare. De partea cealaltă, Barton, Zlatevska și Oppewal, Journal of Retailing, 2022, 98:741–758: în 27 de rezultate cu 3.265 de oameni, termenul a crescut intenția de cumpărare, efect 0,34 [0,16; 0,53], dar doar 24 din cele 416 rezultate ale lor despre raritate măsoară fapte, nu intenții. Pe hârtie, Bertrand, Karlan, Mullainathan, Shafir și Zinman, Quarterly Journal of Economics, 2010, 125:263–305 (cifrele sunt din varianta de lucru): 53.194 de scrisori cu oferte de împrumut, Africa de Sud, termen pus la întâmplare. Două săptămâni în plus au adus cam 3 puncte procentuale în plus la cereri, față de o medie de 8,5%, poate și pentru că unii deschid plicul târziu.",
    signature: "„Iar expiră în zece minute. Ca ieri.”",
    recognize:
      "Caută „doar azi”, „ultima zi”, un cronometru. Reîncarcă pagina și revino mâine: dacă ora de sfârșit s-a mutat, termenul e fals. Dacă nu scrie de ce se termină, e slab.",
    design:
      "Pune termen doar când oferta chiar se închide și scrie data, ora și un motiv care nu ține de tine: „până pe 20 decembrie, ora 12, ca să ajungă înainte de Crăciun”. Fără motiv, renunță la cronometru și ajută omul să aleagă bine, de exemplu mărimea: într-un test, asta a vândut la fel de bine după retururi. Dacă ai destui vizitatori, probează cu și fără termen, pe oameni împărțiți la întâmplare, și numără comenzile rămase după retururi, nu clicurile.",
    refuse:
      "Nu porni un cronometru care o ia de la capăt și nu scrie „doar azi” în fiecare zi. Termenul fals e pe lista neagră: Legea 363/2007, anexa 1, practici înșelătoare, punctul 7, cu amendă de la 20.000 la 100.000 de lei, dublă dacă sunt afectați peste 100 de consumatori. Nu prelungi pe tăcute oferta la același preț.",
    limits:
      "Sinteza despre online nu am putut-o citi întreagă, deci nu știm mărimea efectelor. Cea care găsește un efect bun măsoară aproape numai ce spun oamenii că ar face. Scrisorile erau despre împrumuturi. E contestat pentru că studiile nu spun același lucru.",
    tags: ["cronometru", "countdown", "expira", "hmurovic", "lamberton", "qubit"],
    related: [
      "scarcitate",
      "fomo",
      "cunoastere-persuasiunii",
      "tipare-intunecate",
      "cod-pentru-cos",
      "graba-parelnica",
    ],
    protocols: [
      {
        cite: "Hmurovic, Lamberton & Goldsmith, Journal of Marketing Research, 2023",
        n: "nu e un experiment cu N citit aici. o sinteză și mai multe experimente, două pe teren",
        result:
          "Ofertele cu termen, care păreau să meargă în magazine, nu aduc un câștig constant online. Când ajută, ajută mai ales la gesturi ușoare. Un motiv din afara magazinului poate ajuta.",
        status: "contestat",
      },
      {
        cite: "Browne & Swarbrick Jones, Qubit, 2017, testele cu cronometru",
        n: "119 variante cu cronometru, testate pe magazine online",
        result:
          "În medie +1,5% venit pe vizitator, interval 0,7–2,3, cu cam 3 din 10 pe minus. Raportul e al unei firme care vinde astfel de teste.",
        status: "contestat",
      },
      {
        cite: "Tiemessen, Schraffenberger & Acar, CHI, 2023",
        n: "245 de oameni într-un magazin simulat, fără cumpărături adevărate",
        result:
          "Cu reducere simplă, produsul redus a fost ales de 56%. Cu reducere și cronometru fals, de 45,6%. Diferența e nesigură: cronometrul nu a adus un câștig, iar unii l-au numit manipulare.",
        status: "contestat",
      },
    ],
  },
  {
    id: "primele-recenzii",
    domain: "strategie",
    node: "pfc",
    title: "Câteva recenzii ajută, dar nu fac minuni",
    kicker: "Babić Rosario et al., Journal of Marketing Research, 2016",
    summary:
      "Produsele cu recenzii se vând, în medie, ceva mai bine. Într-un magazin, saltul cel mai mare a fost de la niciuna la primele câteva. Cifrele uriașe care circulă vin însă de acolo, dintr-un singur loc. În teste cu tragere la sorți, o secțiune cu prea puține comentarii a stricat în loc să ajute, iar prima recenzie obținută cu un cupon nu a adus mai mulți bani.",
    mechanism:
      "Fără nicio recenzie, omul nu știe dacă a încercat cineva. Primele câteva păreri scot probabil o parte din teamă; a suta nu mai aduce mare lucru nou. Dar două-trei păreri pe o pagină mare pot spune și altceva: că aproape nimeni nu cumpără de aici. E o presupunere, nu s-a măsurat direct.",
    substrate:
      "S-au numărat produse puse în coș, comenzi și nopți rezervate. Încrederea nu s-a măsurat și nu e o scanare a creierului.",
    evidence:
      "Babić Rosario, Sotgiu, de Valck și Bijmolt, Journal of Marketing Research, 2016, 53:297–318 (am citit rezumatul): 1.532 de efecte din 96 de studii, legătură medie cu vânzările 0,091, mai puternică la produsele noi; numărul recenziilor contează mai mult decât nota. You, Vadakkepatt și Joshi, Journal of Marketing, 2015, 79:19–39 (am citit rezumatul), pe 51 de studii, spun invers: nota 0,417, numărul 0,236. Askalidis și Malthouse, RecSys, 2016 (am citit rezumatul), și raportul Centrului Spiegel, 2017, făcut cu PowerReviews, firmă care vinde programe de recenzii: un singur magazin de cadouri, circa 15,5 milioane de vizualizări și 1.800 de produse. Șansa de cumpărare a urcat cu până la 270%, mai ales de la primele cinci recenzii; la produsele scumpe până la 380%, la cele ieftine 190%. Huang, Sun, Chen și Golden, Information Systems Research, 2019, 30:805–818 (am citit rezumatul), test cu tragere la sorți pe un magazin american: o secțiune de comentarii, legată de rețele sociale, ajută peste un anumit număr de comentarii și strică sub el; pragul nu e în rezumat. Fradkin și Holtz, Marketing Science, 2023, 42:853–865 (am citit varianta de lucru): 654.595 de locuințe Airbnb fără recenzii; la jumătate, oaspeții au primit un cupon de 25 de dolari pentru o recenzie. Recenzia în plus a adus cu 9,1% mai multe rezervări în 120 de zile, dar mai scurte, deci nopți și bani la fel.",
    signature: "„Are o singură recenzie, din 2022. Mai bine caut altul.”",
    recognize:
      "Numără recenziile de pe pagină. La un produs scump sau nou, zero ori una lasă întrebarea „l-a cumpărat cineva?”. De la vreo cinci în sus, fiecare aduce mai puțin.",
    design:
      "Strânge întâi păreri la produsele noi și scumpe, măcar cinci. Cere-le tuturor cumpărătorilor, la câteva zile după livrare, fără să ceri o notă anume. Până atunci scrie „produs nou, încă fără recenzii” și pune altă dovadă: fișa produsului, garanția, un test. Spune și dacă verifici, și cum, că recenziile vin de la cumpărători: o cere Legea 363/2007, articolul 7. Cinci e un reper dintr-un singur magazin, nu un prag dovedit.",
    refuse:
      "Nu scrie tu primele recenzii, nu le cumpăra și nu le muta de la alt produs. Recenziile false sunt interzise: Legea 363/2007, anexa 1, practici înșelătoare, punctul 27. Dacă ai dat produsul gratis pentru o părere, scrie asta lângă ea.",
    limits:
      "Legătura nu spune cine pe cine trage: produsele bune strâng și recenzii, și cumpărători. Cifra uriașă e „până la” și vine dintr-un singur magazin; nu promite nimănui așa ceva. Cele două sinteze nu cad de acord dacă numărul sau nota cântărește mai mult. Pe Airbnb, cele mai multe locuințe ar fi primit oricum o recenzie, cu câteva zile mai târziu. Pentru un magazin mic nu am găsit niciun test.",
    tags: ["recenzii", "recenzie", "spiegel", "airbnb", "fradkin", "askalidis"],
    related: [
      "nota-si-numarul",
      "recenzia-rea",
      "norme-dovada",
      "insigne-sigilii",
      "replica-publica",
    ],
    protocols: [
      {
        cite: "Babić Rosario, Sotgiu, de Valck & Bijmolt, Journal of Marketing Research, 2016",
        n: "1.532 de efecte din 96 de studii",
        result:
          "Părerile de pe internet merg împreună cu vânzări ceva mai mari: legătură medie 0,091. E o legătură mică, nu o cauză dovedită.",
        status: "mic",
      },
      {
        cite: "Askalidis & Malthouse, RecSys, 2016",
        n: "un singur magazin de cadouri; circa 15,5 milioane de vizualizări și 1.800 de produse, după raportul Centrului Spiegel",
        result:
          "Primele recenzii au mers cu cele mai mari creșteri, iar cele de mai târziu au adus tot mai puțin. Un singur magazin, date venite printr-o firmă care vinde programe de recenzii.",
        status: "mic",
      },
      {
        cite: "Fradkin & Holtz, Marketing Science, 2023",
        n: "654.595 de locuințe Airbnb fără recenzii, împărțite la întâmplare",
        result:
          "O recenzie obținută cu un cupon a adus cu 9,1% mai multe rezervări în 120 de zile, dar mai scurte. Nopțile și banii au rămas la fel.",
        status: "mic",
      },
    ],
  },
  {
    id: "nota-si-numarul",
    domain: "strategie",
    node: "pfc",
    title: "Multe păreri atrag, chiar și când nota e slabă",
    kicker: "Powell, Yu, DeWolf & Holyoak, Psychological Science, 2017",
    summary:
      "Între două produse, oamenii îl aleg des pe cel cu mai multe recenzii, chiar și când notele arată că e mai slab. Iau numărul drept semn că produsul e popular, nu drept semn că nota e sigură. Iar nota medie o cred și când vine din câteva voturi. De aceea cele două cifre stau împreună, iar când sunt puține voturi, se spune.",
    mechanism:
      "Media e un singur număr, ușor de citit. Cât de sigură e, din câte voturi, cere un calcul pe care aproape nimeni nu îl face la cumpărături. Numărul mare de păreri spune ceva mai simplu: mulți l-au luat, deci nu poate fi rău. Probabil de aici vine greșeala.",
    substrate:
      "S-au măsurat alegeri între produse pe ecran și păreri despre calitate, iar notele au fost comparate cu teste independente. Nu e o scanare a creierului.",
    evidence:
      "Powell, Yu, DeWolf și Holyoak, Psychological Science, 2017, 28:1432–1442, două experimente online cu 132 și 105 oameni în analiză: când husa de telefon cu mai puține recenzii era probabil mai bună, au ales-o tot pe cea cu multe în 65,5% și 72,3% din cazuri. Heck, Seiling și Bröder, Cognition, 2020 (am citit rezumatul): regăsit la 244 de oameni. Watson, Pocheptsova Ghosh și Trusov, Journal of Marketing, 2018, 82:109–131 (am citit rezumatul și comunicatul universității): șapte studii; când notele sunt slabe sau numerele mici, oamenii trec spre produsul cu mai multe recenzii. Tot ei au văzut că un număr mic, arătat, îi face pe unii să amâne cumpărarea. De Langhe, Fernbach și Lichtenstein, Journal of Consumer Research, 2016, 42:817–833 (am citit rezumatul): 1.272 de produse din 120 de categorii. Nota nu se potrivește cu testele Consumer Reports, vine des din prea puține voturi, iar oamenii o cântăresc mai mult decât prețul și numărul de note. Winer și Fader, în aceeași revistă (am citit rezumatul), răspund că nepotrivirea era de așteptat și că o sursă în plus ajută.",
    signature: "„Are cinci stele!” Da, din trei păreri.",
    recognize:
      "Caută o notă sau niște stele și vezi dacă lângă ele scrie din câte păreri vin. Fără număr, o medie din trei voturi arată la fel ca una din trei mii.",
    design:
      "Pune mereu amândouă cifrele împreună, în reclamă și pe pagină: „4,6 din 5, din 38 de recenzii”. Dacă sunt puține, spune-o în cuvinte: „doar 6 păreri deocamdată”. Numărul mic îi face pe unii să amâne, dar leacul e să strângi recenzii, nu să-l ascunzi. Verifică media: ce scrie pe pagină trebuie să iasă din recenziile publicate.",
    refuse:
      "Nu scrie nota fără numărul de păreri și nu aduna recenziile unor produse diferite. Nu rotunji în sus și nu pune stele ca decor: o notă umflată poate fi acțiune înșelătoare (Legea 363/2007, articolul 6) și aduce retururi.",
    limits:
      "Alegerile sunt din experimente pe ecran, cu produse simple și fără bani cheltuiți. Cât de bună e nota ca măsură a calității e contestat: alți cercetători spun că rămâne o sursă folositoare, chiar dacă nu se potrivește cu testele. Nu știm cât se schimbă vânzările când arăți ambele cifre.",
    tags: ["rating", "recenzii", "powell", "langhe", "trusov"],
    related: [
      "primele-recenzii",
      "recenzia-rea",
      "cele-mai-cerute",
      "norme-dovada",
      "replica-publica",
      "recenzia-de-weekend",
    ],
    protocols: [
      {
        cite: "Powell, Yu, DeWolf & Holyoak, Psychological Science, 2017",
        n: "132 și 105 oameni în analiză, două experimente",
        result:
          "Când produsul cu mai puține recenzii era probabil mai bun, l-au ales tot pe cel cu multe, în 65,5% și 72,3% din cazuri. O altă echipă a regăsit greșeala la 244 de oameni.",
        status: "ține",
      },
      {
        cite: "de Langhe, Fernbach & Lichtenstein, Journal of Consumer Research, 2016",
        n: "1.272 de produse din 120 de categorii",
        result:
          "Nota medie nu se potrivește cu testele independente și vine des din prea puține voturi. Alți cercetători răspund că nepotrivirea era de așteptat și că nota rămâne o sursă în plus.",
        status: "contestat",
      },
      {
        cite: "Watson, Pocheptsova Ghosh & Trusov, Journal of Marketing, 2018",
        n: "7 studii; plus date despre peste 2,4 milioane de produse",
        result:
          "Când notele sunt slabe sau numerele mici, oamenii trec spre produsul cu mai multe recenzii, chiar dacă nota lui e mai mică.",
        status: "mic",
      },
    ],
  },
  {
    id: "recenzia-rea",
    domain: "strategie",
    node: "amy",
    title: "O recenzie proastă costă vânzări, o notă umflată aduce retururi",
    kicker: "Varga & Albuquerque, Journal of Marketing Research, 2024",
    summary:
      "La un magazin britanic, cine a coborât până la recenzii și a găsit una proastă a cumpărat mult mai rar. A contat când critica era despre cum merge produsul sau despre servire, nu despre gust. În alt magazin, când nota afișată era mai mare decât cea reală, oamenii au returnat mai mult. Iar legea cere să arăți toate recenziile, și pe cele care dor.",
    mechanism:
      "Printre multe păreri bune, una proastă spune ceva nou: ce se poate strica. Omul se oprește din citit și se uită la alt produs. Când nota promite prea mult, cumperi cu așteptări pe care lucrul nu le ține, iar asta probabil explică retururile în plus.",
    substrate:
      "S-au numărat vizite, cumpărături și colete întoarse în magazine reale. Oamenii nu au fost împărțiți la întâmplare; cercetătorii s-au folosit de faptul că recenziile noi le împing în jos pe cele vechi. Nu e o scanare a creierului.",
    evidence:
      "Varga și Albuquerque, Journal of Marketing Research, 2024, 61:803–820 (am citit versiunea acceptată), un magazin online mare din Regatul Unit, februarie și martie 2015: 68.960 de vizite la produse, 37.032 de oameni, 1.775 de cumpărări. Cine a văzut măcar o recenzie de cel mult 3 stele printre cele cinci de pe pagină a cumpărat cu 41,8% mai rar, adică cu 1,16 puncte procentuale. Doar unul din cinci vizitatori cobora până la recenzii, deci pe toți scăderea e de circa 8,4%. Șansa de a căuta alt produs a crescut cu 9,7%. Criticile despre gust nu au contat. La produsele practice cu notă mare, o recenzie proastă în plus a costat 2,9 puncte procentuale când recenziile erau puține și 1,4 când erau multe. La cărți, pe Amazon și Barnes & Noble, o recenzie de o stea a cântărit de obicei mai mult decât una de cinci (Chevalier și Mayzlin, Journal of Marketing Research, 2006, 43:345–354; am citit rezumatul). Sahoo, Dellarocas și Srinivasan, Information Systems Research, 2018, 29:723–738 (am citit rezumatul), doi ani la un comerciant din America de Nord: nota afișată peste cea reală a mers cu mai multe retururi, iar mai multe recenzii cu mai puține. Minnema, Bijmolt, Gensler și Wiesel, Journal of Retailing, 2016, 92:253–267 (am citit rezumatul): la electronice și mobilă, notele prea bune aduc și cumpărături, și retururi, iar numărul de recenzii aproape nu schimbă retururile. Excepție, Berger, Sorensen și Rasmussen, Marketing Science, 2010, 29:815–827 (am citit rezumatul): o cronică proastă în New York Times a crescut vânzările cărților puțin cunoscute și le-a scăzut pe ale autorilor cunoscuți. Recenzia lucrează și după cumpărare. Yadin, Munichor, Williams și Stockheim, Journal of Marketing Research, 2026 (am citit rezumatul), cinci studii cu recenzii și produse adevărate: cine a citit o recenzie proastă s-a bucurat apoi mai puțin de produs, fiindcă vedea mai tare defectul. Recenziile bune n-au făcut produsul să pară mai bun.",
    signature: "„4,8, dar uite ce scrie aici: s-a stricat după o lună.”",
    recognize:
      "Caută ce lipsește: nicio părere proastă la zeci de recenzii sau niciun buton spre toate? Semn de întrebare. Dacă vezi una, uită-te despre ce e: defect, servire sau gust.",
    design:
      "Lasă recenzia la vedere, scrie scurt sub ea ce ai schimbat și repară cauza: o critică despre funcționare sau servire costă, una despre culoare aproape deloc. Cere păreri tuturor cumpărătorilor: cu multe recenzii în jur, una proastă a costat pe jumătate. Dacă arată o limită adevărată, pune limita în descriere. În colet pune un rând: „Încearcă-l și fă-ți singur o părere.” În studiu, omul prevenit și îndemnat să judece singur a fost mai puțin influențat de recenzia proastă. Pe bilet nu pomeni defectul, ca să nu-l scoți tu în față; biletul e adaptarea noastră. Numără câte păreri de 1–3 stele ai primit și câte se văd: trebuie să fie tot atâtea, în afară de cele dovedit false.",
    refuse:
      "Nu ascunde și nu șterge recenziile proaste reale: legea cere acces la toate. Așa scrie în Legea 363/2007, articolul 7, alineatul 6, unde ți se cere să spui și dacă verifici că vin de la cumpărători. Lipsa lor e omisiune înșelătoare, cu amendă de la 20.000 la 100.000 de lei, dublă dacă sunt afectați peste 100 de consumatori. Nu da bani sau reduceri ca omul să-și schimbe părerea.",
    limits:
      "Cifra mare vine de la un singur magazin, pe două luni, la cei care citesc recenziile; de aceea statutul e „mic”, deși efectul de acolo e mare. Nu e o tragere la sorți. Vana și Lambrecht, Marketing Science, 2021, găsesc și ei un efect puternic, dar pe aceleași date, deci nu e o repetare. La lucruri cumpărate pentru gust, efectul aproape dispare. Că nota umflată aduce retururi spun două echipe, dar mărimea nu am putut-o citi, iar despre numărul de recenzii nu cad de acord.",
    tags: ["recenzie", "recenzii", "retururi", "varga", "albuquerque", "sahoo"],
    related: [
      "negativitate",
      "nota-si-numarul",
      "primele-recenzii",
      "retur-usor",
      "plangere-ascultata",
      "replica-publica",
    ],
    protocols: [
      {
        cite: "Varga & Albuquerque, Journal of Marketing Research, 2024",
        n: "68.960 de vizite la produse, 37.032 de oameni, 1.775 de cumpărări, un magazin britanic",
        result:
          "Cine a văzut o recenzie proastă pe pagină a cumpărat cu 41,8% mai rar. Pe toți vizitatorii, și cei care nu coboară până la recenzii, scăderea e de circa 8,4%.",
        status: "mic",
      },
      {
        cite: "Sahoo, Dellarocas & Srinivasan, Information Systems Research, 2018",
        n: "nu e un experiment cu N citit aici. doi ani de comenzi la un comerciant din America de Nord",
        result:
          "Când nota afișată era mai mare decât cea reală, oamenii au returnat mai mult. Când erau mai multe recenzii, au returnat mai puțin.",
        status: "mic",
      },
      {
        cite: "Yadin, Munichor, Williams & Stockheim, Journal of Marketing Research, 2026",
        n: "nu e un experiment cu N citit aici. Cinci studii; rezumatul nu spune câți oameni",
        result:
          "Cine a citit o recenzie proastă înainte să folosească produsul s-a bucurat mai puțin de el. Recenziile bune n-au schimbat nimic sigur. Cei preveniți și îndemnați să-și facă singuri o părere au fost mai puțin influențați. Am citit rezumatul.",
        status: "mic",
      },
    ],
  },
  {
    id: "cele-mai-cerute",
    domain: "strategie",
    node: "str",
    title: "Lista celor mai cerute mută comenzile spre ele",
    kicker: "Cai, Chen & Fang, American Economic Review, 2009",
    summary:
      "Într-un lanț de restaurante, mesele care au primit lista celor mai cerute feluri le-au comandat mai des, iar oamenii au plecat mai mulțumiți. Nota de plată nu a crescut. Simpla pomenire a unor feluri nu a schimbat nimic sigur. Când, în alt experiment, clasamentul a fost întors pe dos, oamenii au luat în total mai puțin. Iar unde produsul e deja cunoscut, un loc fals în clasament se corectează repede.",
    mechanism:
      "Când nu știi ce să alegi, alegerea altora e o informație ieftină: au încercat înaintea ta. Probabil de aceea lista ajută mai mult pe cei care vin rar. O listă falsă trimite oamenii spre lucruri slabe, iar ei pleacă mai repede. Cine știe deja produsul are propria părere.",
    substrate:
      "S-au numărat feluri comandate, cântece descărcate și filme închiriate. Mulțumirea au spus-o oamenii. Nu e o scanare a creierului.",
    evidence:
      "Cai, Chen și Fang, American Economic Review, 2009, 99:864–882 (am citit rezumatul, fișa datelor și tabelele publicate de autori), nouă localuri ale unui lanț din Beijing: cererea pentru felurile din lista celor mai cerute cinci, făcută după porțiile vândute cu o săptămână înainte, a crescut cu 13–20%, iar pentru cele doar pomenite nu. Au fost două săptămâni din octombrie 2006, 13.302 note de plată, cu localuri și mese trase la sorți; efectul pare ceva mai mare la clienții rari. În localurile cu listă, nota medie din săptămâna testului a fost de 139 de yuani la mesele cu listă și de 147 la celelalte, diferență nesigură (p = 0,07). Salganik și Watts, Social Psychology Quarterly, 2008, 71:338–355: 12.207 participanți, 48 de cântece necunoscute. Cu clasamentul întors pe dos, descărcările au scăzut de la 2.898 la 2.197 și 2.160. Godinho de Matos, Ferreira, Smith și Telang, Management Science, 2016, 62:2563–2580 (am citit varianta autorilor): 22.043 de abonați, 24 de săptămâni, filme plătite. Un loc mai sus a adus cam 4% vânzări în plus, dar un film urcat artificial a vândut cu 15,9% mai puțin decât unul ajuns acolo pe merit; la filmele foarte cunoscute efectul unui loc e cu 84% mai mic. Tucker și Zhang, Management Science, 2011, 57:828–842 (am citit rezumatul), pe un site cu servicii de nuntă: după ce s-a afișat popularitatea, ofertele de nișă au primit mai multe vizite decât cele pentru toată lumea, la fel de căutate. Browne și Swarbrick Jones, Qubit, 2017, raport de firmă: mesajele despre ce fac alții au adus +2,3% venit pe vizitator, interval 1,7–2,9.",
    signature: "„Ce se ia cel mai mult aici?”",
    recognize:
      "Caută „cel mai vândut”, „numărul 1”, „X oameni au cumpărat”. Întreabă: dintre ce, în ce perioadă, după ce cifre? Dacă nu scrie, e o laudă, nu o listă.",
    design:
      "Arată o listă scurtă și adevărată, cu perioadă și categorie: „cele mai cerute 5 rucsacuri de la noi, în noiembrie”. Pune-o unde omul nu știe încă ce vrea: pe prima pagină, în categorie, în primul mesaj. Refă lista în fiecare lună din comenzile reale. Așteaptă o alegere mai ușoară, nu o comandă mai mare.",
    refuse:
      "Nu inventa un „numărul 1”, un contor de cumpărători sau „Maria tocmai a comandat”. Popularitatea falsă poate fi acțiune înșelătoare (Legea 363/2007, articolul 6), iar la control dovada o aduci tu (articolul 11).",
    limits:
      "Restaurantul e un singur lanț, în China, unde o masă împarte felurile. Lista a mutat comenzile spre felurile din ea, nu a mărit nota de plată. În magazinele online, efectul mediu pare mult mai mic. Un test independent pe eticheta „cel mai vândut” dintr-un magazin online nu am găsit.",
    tags: ["bestseller", "popularitate", "salganik", "godinho"],
    related: [
      "norme-dovada",
      "cascada-informationala",
      "conformitate",
      "protocol-optiuni",
      "primul-like",
      "pachet-din-cosuri",
    ],
    protocols: [
      {
        cite: "Cai, Chen & Fang, American Economic Review, 2009",
        n: "13.302 note de plată din nouă localuri ale unui lanț din Beijing",
        result:
          "Cererea pentru felurile din lista celor mai cerute cinci a crescut cu 13–20%. Pentru felurile doar pomenite, nimic sigur. Nota de plată nu a crescut.",
        status: "ține",
      },
      {
        cite: "Salganik & Watts, Social Psychology Quarterly, 2008",
        n: "12.207 participanți, 48 de cântece necunoscute",
        result:
          "Cu clasamentul întors pe dos, descărcările au scăzut de la 2.898 la 2.197 și 2.160. Cântecele cele mai bune și-au recăpătat totuși locul, în timp.",
        status: "mic",
      },
      {
        cite: "Godinho de Matos, Ferreira, Smith & Telang, Management Science, 2016",
        n: "22.043 de abonați, 24 de săptămâni",
        result:
          "Un loc mai sus în listă a adus cam 4% vânzări în plus. Filmul urcat artificial a vândut cu 15,9% mai puțin decât cel ajuns acolo pe merit, iar la filmele foarte cunoscute locul a contat mult mai puțin.",
        status: "ține",
      },
    ],
  },
  {
    id: "faima-singura",
    domain: "strategie",
    node: "dmn",
    title: "Faima singură schimbă puțin. Contează potrivirea",
    kicker: "Knoll & Matthes, J. Academy of Marketing Science, 2017",
    summary:
      "Adunate la un loc, studiile despre vedete în reclame dau un efect mediu aproape de zero. Unele merg foarte bine, altele strică, iar o parte din diferență o face potrivirea dintre om și produs. Față de o reclamă fără nimeni, vedeta face produsul puțin mai plăcut, dar nu schimbă intenția de a cumpăra. La o firmă care a plătit influenceri, cei cu puțini urmăritori au adus mai mult pentru fiecare leu.",
    mechanism:
      "Că cineva e cunoscut nu spune nimic despre produs. Când are un motiv limpede să fie acolo, îl folosește, se pricepe sau are aceeași nevoie ca tine, apariția lui devine o informație. La cei cu puțini urmăritori, autorii pun diferența pe seama legăturii mai strânse cu oamenii lor.",
    substrate:
      "La vedete s-au măsurat păreri și intenții, în studii adunate la un loc. La influenceri s-au numărat vânzări. Nu e o scanare a creierului.",
    evidence:
      "Knoll și Matthes, Journal of the Academy of Marketing Science, 2017, 45:55–75: pe 46 de studii și 10.357 de oameni, efectul mediu al vedetei în reclamă e aproape zero, d = 0,04 [−0,09; 0,17]. Față de nicio recomandare, părerea despre produs crește puțin, d = 0,24 [0,04; 0,43], intenția de cumpărare nu, d = 0,01 [−0,21; 0,24]. Rezultatele merg de la d = 0,90 la d = −0,96, după potrivire, după cine e omul și după cum apare: în studiile unde doar folosea produsul sau stătea lângă el a mers mai bine decât unde îl lăuda pe față. Vedeta e mai slabă decât un sigiliu sau un premiu, d = −0,44 [−0,81; −0,07]. Beichert, Bayerl, Goldenberg și Lanz, Journal of Marketing, 2024, 88:40–63 (am citit rezumatul și articolul autorilor): o firmă europeană, 1.881.533 de cumpărături și trei studii pe teren cu 319 influenceri plătiți. Cei mari au adus de 6 ori mai mulți bani, dar au costat de 18 ori mai mult. Contraexemplu, Elberse și Verleun, Journal of Advertising Research, 2012, 52:149–165 (am citit rezumatul): la sportivi, contractul a mers cu vânzări mai mari, efect care scade în timp. Barari, Eisend și Jain, Journal of the Academy of Marketing Science, 2025 (am citit rezumatul), 71 de lucrări: influencerii merg mai bine decât vedetele; cei mari ridică mai mult intenția de cumpărare, cei mici reacțiile.",
    signature: "„E simpatic, dar ce treabă are el cu aspiratoarele?”",
    recognize:
      "Întreabă de persoana din reclamă: folosește produsul, se pricepe la el, are aceeași nevoie ca tine? Dacă e acolo doar fiindcă e cunoscută, faima duce greul singură.",
    design:
      "Caută pe cineva care folosește deja produsul și arată-l folosindu-l, cu un lucru precis din viața lui. Dacă ai bani puțini, împarte-i la mai mulți oameni cu urmăritori puțini și dă fiecăruia un cod al lui, ca să numeri ce aduce fiecare leu. Un sigiliu sau un premiu adevărat pune-l înaintea unei vedete. Scrie „Publicitate” de la început.",
    refuse:
      "Nu pune pe cineva să spună că folosește produsul dacă nu îl folosește. Banii, produsul primit sau comisionul se spun de la început: recomandarea plătită dată drept părere de client e pe lista neagră (Legea 363/2007, anexa 1, practici înșelătoare, punctele 11, 22 și 27).",
    limits:
      "Sinteza se oprește în 2016 și măsoară mai ales păreri, nu vânzări. Comparația dintre mici și mari vine de la o singură firmă. O sinteză mai nouă spune că cei mari ridică mai mult intenția de cumpărare, iar la sportivi s-au văzut și vânzări mai mari. Deci faima nu e inutilă, doar nu ajunge singură.",
    tags: ["vedeta", "influencer", "celebritate", "knoll", "beichert"],
    related: [
      "autoritate",
      "simpatie",
      "parasocial",
      "protocol-halo",
      "cuvant-cu-gust",
      "personaj-virtual",
    ],
    protocols: [
      {
        cite: "Knoll & Matthes, J. Academy of Marketing Science, 2017",
        n: "46 de studii, 10.357 de oameni",
        result:
          "Efectul mediu al vedetei în reclamă e aproape zero (d = 0,04 [−0,09; 0,17]). Rezultatele sunt foarte diferite de la un studiu la altul, după potrivirea dintre om și produs.",
        status: "mic",
      },
      {
        cite: "Beichert, Bayerl, Goldenberg & Lanz, Journal of Marketing, 2024",
        n: "1.881.533 de cumpărături; 319 influenceri plătiți în trei studii pe teren",
        result:
          "Influencerii mari au adus de 6 ori mai mulți bani, dar au costat de 18 ori mai mult. Pe leu plătit, cei mici au adus mai mult. O singură firmă europeană.",
        status: "mic",
      },
    ],
  },
  {
    id: "retur-usor",
    domain: "strategie",
    node: "amy",
    title: "Un retur ușor crește cumpărarea mai mult decât retururile",
    kicker: "Janakiraman, Syrdal & Freling, Journal of Retailing, 2016",
    summary:
      "Când oamenii știu că pot da produsul înapoi ușor și primesc toți banii, cumpără mai mult. Cresc și retururile, dar mai puțin. Un termen mai lung a mers chiar cu mai puține colete întoarse. Asta nu înseamnă că returul gratuit aduce profit: la un magazin suedez a mărit comanda, dar a costat mai mult decât a adus.",
    mechanism:
      "Pe internet nu poți pipăi nimic, iar teama e că rămâi cu un lucru nepotrivit. Un retur ușor probabil scoate teama din cale. Un termen lung îl lasă pe om fără grabă, iar între timp se obișnuiește cu lucrul; un autor crede că de aceea îl trimite mai rar înapoi.",
    substrate:
      "S-au măsurat cumpărături, intenții și retururi. Teama nu s-a măsurat și nu e o scanare a creierului.",
    evidence:
      "Janakiraman, Syrdal și Freling, Journal of Retailing, 2016, 92:226–235 (am citit rezumatul, care nu dă mărimea efectului, și comunicatul universității): sinteză pe 21 de articole, în care condițiile blânde de retur cresc cumpărarea mai mult decât retururile. Cumpărarea crește când dai toți banii înapoi și ceri puțin efort. Retururile cresc când primești înapoi și produsele la reducere și scad când termenul e lung sau când dai bani, nu bon. Patel, Baldauf, Karlsson și Oghazi, Journal of Operations Management, 2021, 67:511–555 (am citit rezumatul): magazin suedez de haine, retur gratuit doar pentru clienții din Danemarca, din noiembrie 2017. Comanda a crescut cu 9,15%, produsele returnate cu 7,86%, câștigul brut pe comandă cu 9,71%, dar returul gratuit a costat mai mult decât câștigul în plus. Luo, Wang, Wu și Moriguchi, Manufacturing & Service Operations Management, 2025, 27:1224–1241 (am citit rezumatul), test pe teren cu oameni plecați fără să cumpere: oferta de retur gratuit a crescut cumpărarea cu 31,6% și câștigul campaniei cu 37,8%, livrarea gratuită cu 18,6% și 28,2%, simpla reamintire nimic sigur.",
    signature: "„Îl iau. Dacă nu-mi vine, îl dau înapoi.”",
    recognize:
      "Caută lângă butonul de cumpărare patru lucruri: câte zile ai, cine plătește returul, când vin banii, câți pași sunt. Ce lipsește, omul trebuie să ghicească.",
    design:
      "Scrie cele patru lucruri lângă butonul de cumpărare, în două rânduri. La comenzile online, cu câteva excepții, legea cere măcar 14 zile, toți banii înapoi și, din 19 iunie 2026, un buton de retragere pe site (OUG 34/2014, articolele 9, 11¹ și 13). La cumpărare au ajutat pașii puțini, la retururi mai puține au ajutat zilele în plus: probează 30 sau 60. Înainte să plătești tu transportul înapoi, socotește ce aduc comenzile în plus, minus coletele întoarse ori costul unuia.",
    refuse:
      "Nu vinde dreptul legal de 14 zile ca pe un cadou al magazinului. E pe lista neagră: Legea 363/2007, anexa 1, practici înșelătoare, punctul 10. Nu da bon în loc de bani dacă omul nu l-a cerut și nu promite „retur simplu” dacă urmează telefoane și taxe.",
    limits:
      "Nu am putut citi cât de mare e efectul mediu, doar direcția lui, și nici câte dintre studii sunt pe magazine online. Comparația din Suedia e între țări, nu o tragere la sorți, și arată doar costul pe termen scurt, la haine. Când returul gratuit a fost oferit doar celor plecați fără să cumpere, un alt test a ieșit pe plus, deci socoteala o faci la tine.",
    tags: ["retur", "returul", "returnare", "rambursare", "janakiraman", "patel"],
    related: [
      "aversiune-pierdere",
      "frictiune",
      "cost-ascuns",
      "recenzia-rea",
      "cod-pentru-cos",
      "reamintire-grabita",
    ],
    protocols: [
      {
        cite: "Janakiraman, Syrdal & Freling, Journal of Retailing, 2016",
        n: "21 de articole; numărul de oameni nu e în rezumat",
        result:
          "Condițiile blânde de retur cresc cumpărarea mai mult decât retururile. Un termen mai lung a mers cu mai puține retururi, nu cu mai multe.",
        status: "ține",
      },
      {
        cite: "Patel, Baldauf, Karlsson & Oghazi, Journal of Operations Management, 2021",
        n: "nu e un experiment cu N citit aici. un magazin suedez de haine, clienții din Danemarca față de alte țări",
        result:
          "Returul gratuit a mărit comanda cu 9,15%, dar a costat mai mult decât a adus, pe termen scurt.",
        status: "mic",
      },
    ],
  },
  {
    id: "minus-recunoscut",
    domain: "strategie",
    node: "acc",
    title: "Un minus recunoscut te face crezut, dar abia schimbă părerea",
    kicker: "O’Keefe, 1999 · O’Keefe & Hoeken, Frontiers in Psychology, 2021",
    summary:
      "Reclamele care recunosc o limită a produsului par mai de încredere decât cele care spun doar lucruri bune. De convins, conving la fel sau doar cu puțin mai bine; sintezele nu spun același lucru. La oamenii care nu au încredere în reclame pare să ajute. Merită făcut pentru că omul alege mai bine, nu ca să vinzi mai mult.",
    mechanism:
      "Cine spune și ce nu-i convine pare să nu ascundă nimic, deci restul se crede mai ușor. Dar minusul e și un motiv în plus să nu cumperi. Probabil cele două aproape se anulează.",
    substrate:
      "S-au măsurat păreri, credibilitate și intenții, în experimente cu mesaje, nu vânzări. Nu e o scanare a creierului.",
    evidence:
      "O’Keefe, Annals of the International Communication Association, 1999, 22:209–249 (am citit rezumatul): în reclame, minusul pomenit fără să fie combătut aduce credibilitate mai mare, dar aceeași putere de convingere. O’Keefe și Hoeken, Frontiers in Psychology, 2021, 12:664160, au recalculat pe toate temele, cu minusul combătut sau nu: 107 comparații, 20.111 oameni, r = −0,002 [−0,035; 0,030]; într-un studiu nou ar putea ieși oriunde între −0,277 și 0,273. Doar pe reclame, altă sinteză dă un plus mic: Hornik și Miniero, document de lucru, Universitatea din Tel Aviv, 2010, 37 de studii, 7.321 de oameni, r = 0,11 [0,07; 0,15]. Ei tipăresc și cifrele lui Eisend, International Journal of Research in Marketing, 2006, tot pe reclame: 26 de studii, r între 0,07 și 0,13. Hernandez, da Costa Filho și Strano, International Journal of Consumer Studies, 2023, 47:317–333 (am citit rezumatul): trei experimente; intenția de cumpărare a crescut doar la cei neîncrezători în reclame. Tadelis și Zettelmeyer, American Economic Review, 2015, 105:886–905 (am citit rezumatul): la licitații de mașini între comercianți, starea mașinii dezvăluită la întâmplare a crescut încasările și când veștile erau proaste.",
    signature: "„Măcar spune din start că nu e impermeabil.”",
    recognize:
      "Caută o frază care ar putea face un om nepotrivit să renunțe: ce nu face produsul, cui nu i se potrivește. „Singurul defect: e prea bun” nu se pune.",
    design:
      "Spune o limită adevărată și folositoare, aproape de avantajul principal: „Laptopul de 16 inch nu încape. Pentru 15 inch e făcut.” Pune-o pe pagina produsului, unde omul alege; într-o reclamă foarte scurtă poate lipsi. Nu aștepta vânzări mai mari de la ea. Uită-te dacă scad retururile și întrebările care se repetă.",
    refuse:
      "Nu inventa un defect mic ca să pari sincer și nu ascunde unul mare după el. Informația esențială ascunsă e omisiune înșelătoare (Legea 363/2007, articolul 7). Riscurile pentru sănătate și siguranță se spun întregi și la vedere.",
    limits:
      "Efectul mediu e zero sau foarte mic, dar foarte diferit de la caz la caz, și nu știm dinainte în ce parte cade. Din sinteza doar pe reclame am citit un document de lucru. Studiul despre neîncrezători nu l-am găsit refăcut. Minusul scris de altcineva, într-o recenzie, lucrează altfel: acolo cumpărarea scade.",
    tags: ["credibilitate", "sinceritate", "okeefe", "hornik"],
    related: [
      "pratfall",
      "cunoastere-persuasiunii",
      "mai-multe-dovezi",
      "recenzia-rea",
      "presupunerea-defectului",
      "modestia-marcii",
    ],
    protocols: [
      {
        cite: "O’Keefe & Hoeken, Frontiers in Psychology, 2021",
        n: "107 comparații, 20.111 oameni",
        result:
          "Mesajul care arată și partea cealaltă convinge în medie la fel ca mesajul care spune doar lucruri bune: r = −0,002 [−0,035; 0,030]. Sunt teme de tot felul, nu doar reclame.",
        status: "mic",
      },
      {
        cite: "O’Keefe, Annals of the International Communication Association, 1999",
        n: "107 comparații, pe toate temele, număr tipărit de O’Keefe și Hoeken, 2021; câte sunt din reclame nu scrie în rezumat",
        result:
          "În reclame, minusul pomenit fără să fie combătut a adus credibilitate mai mare, dar aceeași putere de convingere.",
        status: "mic",
      },
      {
        cite: "Hornik & Miniero, Universitatea din Tel Aviv, document de lucru, 2010",
        n: "37 de studii despre reclame, 7.321 de oameni",
        result:
          "Reclamele care recunosc un minus au convins cu puțin mai bine decât cele care spun doar lucruri bune: r = 0,11 [0,07; 0,15].",
        status: "mic",
      },
    ],
  },
  {
    id: "mai-multe-dovezi",
    domain: "strategie",
    node: "pfc",
    title: "Mai multe dovezi ajută puțin, dar aproape mereu",
    kicker: "O’Keefe & Hoeken, Frontiers in Psychology, 2021",
    summary:
      "Când aduci mai multe dovezi, mesajul prinde ceva mai bine, și asta aproape de fiecare dată. Din zeci de feluri de a schimba un mesaj, foarte puține fac la fel. Câștigul e mic. Dovada e un fapt care se poate verifica. Laudele înșirate una după alta pot face invers, pentru că omul simte că vrei să-i vinzi ceva.",
    mechanism:
      "O dovadă îi dă omului ceva de cântărit, nu doar părerea vânzătorului. Probabil cu cât sunt mai multe și mai diferite, cu atât e mai greu să le pui pe toate la îndoială. Când sunt laude, nu fapte, mulțimea lor trezește bănuiala. Poate de aceea studiile despre „câte argumente” nu ies la fel cu cele despre „câte dovezi”.",
    substrate:
      "S-au măsurat păreri după citirea unui mesaj, în experimente, nu cumpărături. Nu e o scanare a creierului.",
    evidence:
      "O’Keefe și Hoeken, Frontiers in Psychology, 2021, 12:664160, tabelul 1: mai multe dovezi conving ceva mai bine decât mai puține, r = 0,225 [0,182; 0,268], pe 31 de comparații și 4.697 de oameni. Într-un studiu nou ar ieși cel mai probabil între 0,040 și 0,395. Din 30 de schimbări comparate, la 28 un studiu nou ar putea ieși și pe minus. Comparațiile vin dintr-o sinteză a lui Stiff, Communication Monographs, 1986, deci experimentele au cel puțin patruzeci de ani. Shu și Carlson, Journal of Marketing, 2014, 78:127–139 (am citit rezumatul), patru experimente: când sursa vrea să convingă, impresia crește până la trei laude și scade de la a patra. Bergman, Hussein, Catapano și Tormala, Personality and Social Psychology Bulletin, 2025 (am citit rezumatul): cine aduce multe argumente pare mai priceput, dar și mai pornit să convingă; câștigul total e mic sau lipsește. Weaver, Garcia și Schwarz, Journal of Consumer Research, 2012 (am citit rezumatul): un detaliu slab pus lângă unul bun scade impresia.",
    signature: "„Bine, dar arată-mi.”",
    recognize:
      "Ia fiecare afirmație importantă și caută lângă ea un fapt care se poate verifica: o cifră, un test, o poză, o sursă cu dată. Numără faptele separat de laude.",
    design:
      "Pune lângă promisiunea principală două-trei dovezi de feluri diferite: o măsurătoare cu sursă și dată, o poză din folosire, o recenzie de la un cumpărător. La laude oprește-te la trei. Dacă ai o singură dovadă tare, las-o lângă promisiune și nu o îneca printre altele slabe.",
    refuse:
      "Nu umple mesajul cu dovezi pe care nu le ai: „testat”, „97% mulțumiți”, „numărul 1”. La control, dovada o aduci tu; dacă lipsește, afirmația se consideră inexactă (Legea 363/2007, articolul 11).",
    limits:
      "Experimentele sunt vechi, din laborator, pe teme diverse, nu anume pe reclame, și măsoară păreri imediat după citit, nu cumpărături. Statutul e „mic” pentru că efectul e mic, iar studiile noi despre numărul de argumente nu mai găsesc un câștig clar. „Cel mult trei laude” vine de la o singură echipă. Nu știm câte dovezi încap într-o reclamă scurtă.",
    tags: ["dovezi", "argumente", "laude", "okeefe", "stiff"],
    related: [
      "ruta-periferica",
      "concret",
      "model-euristic",
      "minus-recunoscut",
      "brelocul-din-pachet",
      "faptele-nu-trucurile",
    ],
    protocols: [
      {
        cite: "O’Keefe & Hoeken, Frontiers in Psychology, 2021",
        n: "31 de comparații, 4.697 de oameni",
        result:
          "Mesajul cu mai multe dovezi convinge ceva mai bine decât cel cu mai puține: r = 0,225 [0,182; 0,268]. E una dintre puținele schimbări care merg aproape mereu în aceeași direcție.",
        status: "mic",
      },
    ],
  },
  {
    id: "cel-mult-cateva-reduceri",
    domain: "strategie",
    node: "amy",
    title: "Semnul de reducere slăbește când e peste tot",
    kicker: "Anderson & Simester, Marketing Science, 2001",
    summary:
      "Un semn de reducere vinde produsul pe care stă, dar cu cât sunt mai multe semne în jur, cu atât fiecare ajută mai puțin. Într-un catalog de haine, semnul pus pe mai multe produse le-a ajutat pe ele și le-a stricat pe cele care îl aveau deja, iar pe total nu s-a câștigat nimic sigur. În supermarket, raftul a vândut cel mai mult când doar o parte dintre produse aveau semnul.",
    mechanism:
      "Semnul îi spune omului că aici e un preț bun și nu mai trebuie să caute. Dacă îl vede pe toate, nu-i mai spune nimic și probabil nu mai e crezut. Autorii găsesc semne că încrederea e o parte din explicație; altă parte poate fi că oamenii doar se mută de la un produs la altul.",
    substrate:
      "S-au numărat comenzi din catalog și vânzări la casă. Partea despre încredere vine din chestionare. Nu e o scanare a creierului.",
    evidence:
      "Anderson și Simester, Marketing Science, 2001, 20:121–142, catalog de haine trimis la două grupuri de câte 67.000 de gospodării din SUA: când semnul „Pre-Season SALE” a stat pe toate cele 8 produse, nu doar pe 3, cele 5 care l-au primit s-au vândut cu 57% mai mult, iar cele 3 care îl aveau deja cu 62% mai puțin. Prețurile erau aceleași, grupurile împărțite aproape la întâmplare, după codul poștal, iar pe total nu a fost nicio diferență sigură. Din date vechi de catalog, pe o pagină cu cinci produse, semnul aduce +17% când e singurul, +3% când mai e unul, nimic când sunt mai multe. În circa 80 de supermarketuri din Chicago, 169 de săptămâni, la suc congelat, pastă de dinți și ton, vânzările raftului au fost cele mai mari când cam 25% din produse aveau semnul și au scăzut clar peste 30%.",
    signature: "„Aici e tot timpul reducere la tot.”",
    recognize:
      "Numără câte produse de pe prima pagină sau din categorie au etichetă de reducere. Dacă sunt aproape toate, eticheta nu mai arată nimic.",
    design:
      "Pune semnul pe cel mult un sfert din produsele unei categorii și alege-le pe cele unde prețul e cu adevărat mai mic. Dacă poți împărți vizitatorii la întâmplare, arată unora o pagină plină de etichete și altora una cu trei-patru, în aceleași zile. La o zi cu reducere la tot, spune-o o singură dată, sus, nu pe fiecare produs.",
    refuse:
      "Nu pune „reducere” pe un produs vândut la prețul lui obișnuit, chiar dacă merge. În testul din catalog, produsele cu semn aveau același preț ca în varianta fără semn. La noi reducerea se calculează de la cel mai mic preț din ultimele 30 de zile: HG 947/2000, articolul 4¹, amendă de la 5.000 la 30.000 de lei.",
    limits:
      "O singură echipă, SUA, înainte de 2001, catalog pe hârtie și supermarket. Nu am găsit testul refăcut într-un magazin online. Sfertul e vârful din trei rafturi de supermarket, nu o regulă pentru orice magazin. În catalog, o parte din scădere poate veni din faptul că oamenii au ales alt produs, nu din neîncredere.",
    tags: ["promotii", "eticheta", "simester", "anderson"],
    related: [
      "pret-taiat",
      "restorff",
      "cunoastere-persuasiunii",
      "scarcitate",
      "cod-pentru-cos",
      "reducere-in-lei",
    ],
    protocols: [
      {
        cite: "Anderson & Simester, Marketing Science, 2001",
        n: "două grupuri de câte 67.000 de gospodării; plus circa 80 de supermarketuri, 169 de săptămâni",
        result:
          "Când semnul a stat pe toate cele 8 produse, nu doar pe 3, cele 5 care l-au primit s-au vândut cu 57% mai mult, iar cele 3 care îl aveau deja cu 62% mai puțin, fără câștig sigur pe total. În supermarket, vânzările raftului scad când semnul e pe peste 30% din produse.",
        status: "ține",
      },
    ],
  },
];
