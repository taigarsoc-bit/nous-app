import type { Entry } from "@/lib/nous/types";

// Cum aleg oamenii între oferte, pachete și prețuri.
export const batchOffers: Entry[] = [
  {
    id: "momeala-pe-raft",
    domain: "strategie",
    node: "pfc",
    title: "Varianta-momeală merge pe hârtie, la cumpărături mai rar",
    kicker: "Frederick, Lee & Baskin, Journal of Marketing Research, 2014 · Rafaï et al., 2022",
    summary:
      "O variantă pusă anume ca să pară mai proastă decât cea pe care vrei s-o vinzi ajută în teste cu cifre, dar rar se simte când oamenii cumpără cu adevărat. Cu produse gustate, atinse sau văzute în poze, efectul n-a apărut în niciuna dintre 27 de încercări. Pe un site de zboruri n-a schimbat nimic sigur, iar la milioane de sticle de vin a mișcat alegerea cu cam un procent. Doar la un magazin online de diamante autorii au găsit un câștig limpede. Exemplul celebru cu abonamentul la o revistă, refăcut pe mai mulți oameni, n-a mai ieșit.",
    mechanism:
      "Când o variantă e mai ieftină și alta mai bună, alegerea e grea. O a treia, clar mai slabă decât una dintre ele, îi dă omului un motiv ușor: „asta o bate pe aia”. Probabil de aceea merge când totul e scris în cifre. La cumpărături, puțini observă că o variantă o bate pe alta, iar gustul, poza și ce știu deja cântăresc mai mult.",
    substrate:
      "Nu e o scanare a creierului. S-au numărat alegeri în chestionare, treceri spre pagina unde se cumpără biletul de avion, sticle de vin și diamante vândute.",
    evidence:
      "Frederick, Lee și Baskin, Journal of Marketing Research, 2014, 51:487–507, citit: 38 de studii. Cu variantele descrise numai în cifre, momeala a mers în 4 din 5. Când ceva se putea gusta, atinge sau vedea în poză, în niciunul din 27. Abonamentul la revistă, cu varianta „doar tipărit” la același preț ca „tipărit și pe internet”, l-au refăcut cu 515 oameni, apoi cu 2.003, fără efect; în al doilea test mulți au ales chiar momeala, deci el spune mai puțin. Yang și Lynn, aceeași revistă, 2014, 51:508–513 (am citit rezumatul): 91 de încercări, 11 reușite. Rafaï și colab., Decision Support Systems, 2022, 153:113672, citit în varianta autorilor: 146.851 de căutări pe un site de zboruri. Cu o a treia recomandare, clar mai slabă, 17,26% dintre oameni au mers mai departe spre cumpărare, fără ea 16,92% (p = 0,33). Zborul ajutat de momeală a fost ales la fel de des ca celălalt, 2,08% și 2,03%. Devine și colab., npj Science of Learning, 2025, citit: 3,6 milioane de sticle de vin dintr-un lanț britanic; alegerea s-a mutat cu cam 1%, iar la cei care cumpără des mai puțin sau deloc. Wu și Cosguner, Marketing Science, 2020, 39:974–995 (am citit rezumatul de pe pagina autorului): la un magazin online de diamante, momeala e observată în 11–25% din cazuri. Atunci șansa ca diamantul bun să se vândă crește de 1,8–3,2 ori, iar autorii socotesc un profit brut cu 14,3% mai mare.",
    signature: "„Cine ar lua-o pe asta? E pusă aici doar ca s-o iau pe cealaltă.”",
    recognize:
      "Caută o variantă pe care n-ar alege-o nimeni: costă cât alta și dă mai puțin. Acoper-o cu mâna și întreabă-te dacă ai alege la fel.",
    design:
      "Nu-ți face planul pe trucul ăsta. Pe pagina de prețuri și în oferta trimisă pe mesaj, pune doar variante pe care le-ai recomanda cuiva și scrie pentru cine e fiecare. Dă-le aceleași rânduri, în aceeași ordine, ca diferența să se vadă dintr-o privire. O probă gândită de noi: ia varianta pe care n-o cumpără nimeni, scoate-o două săptămâni, pune-o înapoi alte două și numără ce se vinde din celelalte. La vin, mișcarea a fost de cam un procent; una atât de mică nu se vede într-un magazin mic, deci dacă nu observi nimic, las-o scoasă.",
    refuse:
      "Nu pune la vedere o variantă pe care refuzi apoi s-o arăți sau s-o vinzi, doar ca să împingi altceva. E pe lista neagră: Legea 363/2007, anexa 1, practici înșelătoare, punctul 6.",
    limits:
      "E contestat. Cei care au descris primii efectul spun că el rămâne dacă refaci condițiile lor (Huber, Payne și Puto, 2014, am citit rezumatul). Altă echipă l-a găsit și în imagini când diferența se vede ca mărime, iar pe dos când e de culoare (Brendl și colab., 2022, am citit rezumatul). La vin și la diamante sunt legături din date de vânzare, nu trageri la sorți. Pe site-ul de zboruri s-a numărat trecerea spre vânzător, nu biletul plătit. Niciun test citit nu e din România.",
    tags: ["momeala", "decoy", "frederick", "rafai", "devine", "cosguner"],
    related: ["calea-de-mijloc", "protocol-optiuni", "arhitectura-alegerii", "ancorare"],
    protocols: [
      {
        cite: "Frederick, Lee & Baskin, J. Marketing Research, 2014",
        n: "38 de studii; abonamentul la revistă, refăcut cu 515 și cu 2.003 oameni",
        result:
          "Cu variantele descrise numai în cifre, momeala a mers în 4 din 5 studii. Când ceva se putea gusta, atinge sau vedea în poză, în niciunul din 27.",
        status: "contestat",
      },
      {
        cite: "Rafaï, Babutsidze, Delahaye, Hanaki & Acuna-Agost, Decision Support Systems, 2022",
        n: "146.851 de căutări pe un site de zboruri, la întâmplare cu sau fără momeală",
        result:
          "Au mers mai departe spre cumpărare 17,26% dintre oameni cu momeală și 16,92% fără (p = 0,33). Zborul ajutat de ea n-a fost ales mai des.",
        status: "contestat",
      },
      {
        cite: "Devine, Goulding, Harvey, Skatova & Otto, npj Science of Learning, 2025",
        n: "3,6 milioane de sticle de vin, 755.158 de clienți ai unui lanț britanic",
        result:
          "O variantă clar mai slabă în jur a mers cu o mutare de cam 1% spre vinul care o întrecea. La cei care cumpără des, mai puțin sau deloc.",
        status: "contestat",
      },
    ],
  },
  {
    id: "calea-de-mijloc",
    domain: "strategie",
    node: "acc",
    title: "Din trei variante, cea din mijloc e aleasă mai des",
    kicker: "Neumann, Böckenholt & Sinha, Journal of Consumer Psychology, 2016",
    summary:
      "Când au de ales între mic, mijlociu și mare, oamenii iau mai des varianta din mijloc. Se vede în 142 de rezultate puse la un loc, în meniul unui restaurant și într-o scrisoare prin care un spital cerea donații. Acolo, suma de 100 de dolari a fost dată de trei ori mai des după ce deasupra ei au apărut 250 și 500. Cât de puternic e efectul se schimbă mult de la un loc la altul, iar la cei care caută prețul mic e slab.",
    mechanism:
      "Cine nu știe exact cât îi trebuie se ferește de margini: una pare prea puțin, alta prea mult. Mijlocul e și ușor de apărat în fața altora; în primele teste, efectul a fost mai puternic la cei care știau că își vor explica alegerea. E o explicație probabilă.",
    substrate:
      "Nu e o scanare a creierului. S-a numărat ce au ales oamenii: în experimente, la comandă într-un restaurant și pe talonul unei donații.",
    evidence:
      "Neumann, Böckenholt și Sinha, Journal of Consumer Psychology, 2016, 26:193–212 (am citit rezumatul, care nu dă mărimea medie): 142 de rezultate din experimente. Mijlocul e ales sigur mai des, dar, după cum e făcut testul, efectul ajunge și la de trei ori media. E mai slab când alegi între preț și calitate și la lucruri care se consumă repede, mai puternic la produse utile și când variantele nu sunt descrise în cifre. Ekström, Journal of Behavioral and Experimental Economics, 2021, 90:101639, citit în varianta de lucru: un spital din Chicago a trimis 63.494 de scrisori, cele mai multe pe e-mail, cu sumele trase la sorți. Cu 10, 50 și 100 de dolari pe talon, 0,04% au dat 100; cu 250 și 500 adăugate deasupra, 0,12% (p < 0,01). Adică vreo 8 oameni față de 26, socoteala noastră. Cei darnici n-au dat mai puțin. Pinger, Ruhmer și Schumacher, Journal of Economic Behavior & Organization, 2016, 128:14–34 (am citit rezumatul): felurile ajunse la mijloc după schimbarea meniului au câștigat în medie 5% cotă din comenzi; la clienții veniți singuri, nimic sigur. Müller, Vogt și Kroll, Psychology & Marketing, 2012, 29:107–116 (am citit rezumatul): cu mărci adevărate și bani plătiți, efectul e puternic la cei care caută calitate și nesigur la cei atenți la preț. Simonson, Journal of Consumer Research, 1989, 16:158–174 (am citit rezumatul), cel care a descris efectul: mai puternic la cei care se așteptau să-și explice alegerea.",
    signature: "„Nici cea mai ieftină, nici cea mai scumpă. Pe asta.”",
    recognize:
      "Uită-te la o listă cu trei prețuri și vezi spre care te duci înainte să citești. Apoi acoperă-l pe cel mai scump: tot la fel alegi?",
    design:
      "Pune la mijloc varianta potrivită celor mai mulți dintre clienții tăi și scrie lângă fiecare pentru cine e. Dacă cea pe care o recomanzi e acum cea mai scumpă, o variantă adevărată deasupra ei o poate ajuta. Se potrivește pe o pagină de prețuri, într-un meniu și într-o ofertă trimisă pe mesaj: „mică, pentru două persoane; medie, pentru patru; mare, pentru o petrecere”. Proba, gândită de noi: numără o lună ce se ia din fiecare, adaugă varianta de sus, numără încă o lună. Dacă la tine vin mai ales cei care caută prețul mic, nu te aștepta la mult.",
    refuse:
      "Nu pune sus o variantă pe care știi că nu o poți da la prețul scris, doar ca mijlocul să pară cuminte. Dacă taci despre asta, e pe lista neagră: Legea 363/2007, anexa 1, practici înșelătoare, punctul 5. Iar dacă cea mică îi ajunge omului, spune-i.",
    limits:
      "Sinteza adună experimente, nu vânzări, iar rezumatul nu spune cât de mare e efectul mediu. La spital au donat doar 241 de oameni, deci cifrele stau pe puțini. Când răspunsul bun se putea calcula, mijlocul a fost ales mai rar, nu mai des (Crosetto și Gaudeul, 2024, am citit rezumatul). N-am găsit un test pe pagina unui magazin. Ales mai des nu înseamnă câștig mai mare: depinde cât îți rămâne din fiecare variantă.",
    tags: ["neumann", "ekstrom", "simonson", "pinger"],
    related: ["momeala-pe-raft", "ancorare", "arhitectura-alegerii", "plusul-aratat"],
    protocols: [
      {
        cite: "Neumann, Böckenholt & Sinha, J. Consumer Psychology, 2016",
        n: "142 de rezultate din experimente; numărul de oameni nu e în rezumat",
        result:
          "Varianta din mijloc e aleasă sigur mai des decât celelalte. Efectul se schimbă mult după cum e făcut testul și e mai slab când se alege între preț și calitate.",
        status: "ține",
      },
      {
        cite: "Ekström, J. Behavioral and Experimental Economics, 2021",
        n: "63.494 de scrisori ale unui spital din Chicago, 241 de donatori",
        result:
          "Cu 250 și 500 de dolari adăugate deasupra, suma de 100 a fost dată de 0,12% dintre oameni în loc de 0,04%. Cei darnici n-au dat mai puțin.",
        status: "mic",
      },
      {
        cite: "Pinger, Ruhmer & Schumacher, J. Economic Behavior & Organization, 2016",
        n: "nu e un experiment cu N citit aici. comenzile dintr-un restaurant, înainte și după schimbarea meniului",
        result:
          "Felurile ajunse la mijloc au câștigat în medie 5% cotă din comenzi. Mai ales la grupuri; la clienții singuri, nimic sigur.",
        status: "mic",
      },
    ],
  },
  {
    id: "plusul-aratat",
    domain: "strategie",
    node: "pfc",
    title: "„+19 euro” îi trece pe unii la pachetul mai mare",
    kicker:
      "Köcher et al., Marketing Letters, 2024 · Allard, Hardisty & Griffin, Journal of Marketing Research, 2019",
    summary:
      "Dacă la varianta mai mare scrie cât costă în plus, nu cât costă cu totul, ceva mai mulți oameni o aleg. Un magazin german de haine a încercat asta pe 138.026 de vizitatori: seturile mai mari au urcat de la 14,5% la 16,9% din cumpărături. N-au cumpărat mai mulți oameni, doar seturi mai mari. În coș diferența păruse mult mai mare decât la plată, deci numără banii, nu coșurile.",
    mechanism:
      "Diferența e un număr mai mic decât totalul, iar omul se uită la numărul din fața lui. Varianta mare pare atunci mai puțin scumpă. În teste, la cei puși să aleagă încet efectul a slăbit, deci e probabil o primă privire, nu o socoteală. Bănuiala noastră: de aceea s-a și micșorat până la plată.",
    substrate:
      "Nu e o scanare a creierului. S-au numărat seturi puse în coș, seturi plătite și bani. În studiile dinainte, oamenii au ales mai ales fără să plătească.",
    evidence:
      "Köcher și colab., Marketing Letters, 2024, 35:159–170, citit: 43 de produse de zi cu zi (tricouri, șosete, lenjerie), fiecare în trei mărimi de set, între 27 mai și 10 iunie 2022. 68.694 de vizitatori au văzut prețul întreg al fiecărui set, de pildă 24,99, 43,99 și 61,99 euro. Alți 69.332 au văzut 24,99, apoi „+19” și „+37”; după ce alegeau, apărea și totalul. Seturile medii și mari au urcat în coș de la 18,3% la 28,9%, iar la cumpărare de la 14,5% la 16,9%. Au comandat ceva 11,8% și 11,7% dintre oameni, adică la fel (p = 0,53). Comanda medie a crescut de la 50,98 la 52,50 euro, iar banii pe vizitator de la 6,22 la 6,38. Allard, Hardisty și Griffin, Journal of Marketing Research, 2019, 56:826–841 (am citit rezumatul; cifrele sunt din articolul lui Köcher): zece studii, 4.379 de oameni. În primul, varianta scumpă a urcat de la 42% la 58% când scria diferența și la 53% când scriau și diferența, și totalul.",
    signature: "„E doar cu douăzeci mai mult. O iau pe aia mare.”",
    recognize:
      "Caută semnul plus sau „în plus” lângă varianta mai mare. Vezi și totalul? Dacă nu, adună tu înainte să alegi.",
    design:
      "Pe pagina produsului, la setul mai mare, scrie totalul și lângă el diferența: „6 tricouri, 159 de lei, cu 60 mai mult decât 3”. La fel într-un mesaj: „cel mare e 159, cu 60 peste cel mic, și ai de două ori mai multe”. Adaugă prețul pe bucată, ca omul să vadă dacă merită. Într-un experiment, cu totalul la vedere efectul a rămas, dar mai mic. Proba: împarte vizitatorii la întâmplare, două săptămâni, și numără comenzile plătite. În coș, câștigul a părut de peste patru ori mai mare decât la plată.",
    refuse:
      "Nu scrie doar diferența, cu totalul ascuns: prețul cu toate taxele e informație esențială (Legea 363/2007, articolul 7, alineatul 4). Nu striga „doar +60” la un set care costă pe bucată cât cel mic.",
    limits:
      "Testul mare e la un singur magazin, din Germania, două săptămâni, pe seturi din același produs. Câștigul e mic: 16 cenți pe vizitator. Unii autori lucrează la o agenție, nu la universitate. Articolul nu spune câte seturi mari s-au întors ca retur. La variante de alt fel, ca un zbor direct sau un disc mai încăpător, avem doar experimente.",
    tags: ["kocher", "allard", "hardisty", "upgrade"],
    related: ["calea-de-mijloc", "cifra-din-stanga", "suma-faramitata", "ancorare"],
    protocols: [
      {
        cite: "Köcher et al., Marketing Letters, 2024",
        n: "138.026 de vizitatori ai unui magazin german de haine, 30.426 de seturi cumpărate",
        result:
          "Cu diferența afișată, seturile mai mari au urcat de la 14,5% la 16,9% din cumpărături, iar în coș de la 18,3% la 28,9%. Numărul de cumpărători nu s-a schimbat.",
        status: "mic",
      },
      {
        cite: "Allard, Hardisty & Griffin, J. Marketing Research, 2019",
        n: "4.379 de oameni, zece studii, cele mai multe fără plată",
        result:
          "Varianta mai scumpă a fost aleasă mai des când scria cât costă în plus. Efectul a rămas și cu totalul scris, dar a slăbit la cei care alegeau încet.",
        status: "mic",
      },
    ],
  },
  {
    id: "suma-faramitata",
    domain: "strategie",
    node: "acc",
    title: "La economisit, „5 pe zi” a convins mai mulți decât „150 pe lună”",
    kicker:
      "Hershfield, Shu & Benartzi, Marketing Science, 2020 · Gourville, Journal of Consumer Research, 1998",
    summary:
      "Aceeași sumă, spusă pe zi în loc de pe lună, a făcut de patru ori mai mulți oameni să accepte. Era o aplicație de economisit din SUA: „5 dolari pe zi” au acceptat 29,9%, „150 pe lună” doar 7,1%. După o lună au renunțat mai mulți dintre cei cu suma pe zi, dar tot au rămas mai mulți. La sume mari se întoarce: 11,50 pe zi a plăcut mai puțin decât 4.200 pe an. Iar la rate și abonamente, un preț pe zi, fără total, ascunde cât plătești.",
    mechanism:
      "Suma mică trimite gândul la alte cheltuieli mici, de zi cu zi, iar cea mare la cheltuieli mari și rare. Altă echipă spune că ne gândim și la folosul din fiecare zi, nu o dată pe an. Sunt explicații probabile, din experimente.",
    substrate:
      "Nu e o scanare a creierului. S-a numărat cine a pornit depunerea și cine a oprit-o în trei luni. E economisire, nu o cumpărătură.",
    evidence:
      "Hershfield, Shu și Benartzi, Marketing Science, 2020, 39:1039–1051, citit în varianta autorilor: 8.931 de utilizatori noi ai aplicației Acorns, SUA, ianuarie 2017, trași la sorți. Depunerea era aceeași, scrisă altfel: 5 dolari pe zi au acceptat 29,9%, 35 pe săptămână 10,3%, 150 pe lună 7,1%. După o lună renunțaseră cam un sfert dintre cei cu suma pe zi și cam 15% dintre ceilalți. La o sumă mai mică, 7 pe săptămână au acceptat 39,9%, iar 30 pe lună 21,8%. Gourville, Journal of Consumer Research, 1998, 24:395–403 (am citit rezumatul): în laborator, prețul spus pe zi a ajutat la mai multe feluri de produse. Gourville, 2003, așa cum îl citează Hershfield: 1 dolar pe zi a plăcut mai mult decât 365 pe an, dar 4.200 pe an mai mult decât 11,50 pe zi. Atlas și Bartels, Journal of Consumer Research, 2018, 45:350–364 (am citit rezumatul): opt experimente și un test pe teren; prețul pe bucăți de timp ajută mai ales la lucruri din care primele porții bucură cel mai mult.",
    signature: "„Cinci pe zi? Atât dau pe cafea.”",
    recognize:
      "Caută „pe zi”, „cât o cafea”, „mai puțin de un leu pe oră”. Înmulțește cu 30, apoi cu 365. Dacă totalul nu e scris lângă, tocmai pe el ar fi trebuit să-l vezi.",
    design:
      "Pune suma pe zi doar lângă totalul întreg, scris la fel de mare: „365 de lei pe an, adică 1 leu pe zi”. Se potrivește la un lucru folosit zilnic, pe pagina unui abonament sau într-un mesaj către cine întreabă cât costă. La sume mari lasă totalul singur. Cel mai aproape de ce s-a testat e un țel al omului: „pune deoparte 5 lei pe zi”. Că ar merge și la timp, „10 minute pe zi” în loc de „5 ore pe lună”, e ideea noastră și trebuie probată.",
    refuse:
      "Nu da suma pe zi sau rata fără prețul întreg, numărul de plăți și totalul de plată. La reclama pentru un credit care dă cifre despre cost, Directiva (UE) 2023/2225, articolul 8, cere dobânda, DAE, durata, totalul de plată și mărimea ratelor, plus un avertisment ca „Atenție! Banii împrumutați costă bani”; statele UE trebuie să aplice regulile din 20 noiembrie 2026. La orice produs, prețul cu toate taxele e informație esențială: Legea 363/2007, articolul 7, alineatul 4.",
    limits:
      "Testul mare e despre bani puși deoparte pentru tine, nu despre bani dați unui magazin. E un singur test, pe oameni care tocmai depuseseră ceva, deci mai dornici decât restul; o spun și autorii. După trei luni nu mai știm. La cumpărături, ce am citit vine mai ales din experimente. N-am găsit un test în lei și nici unul pe o reclamă.",
    tags: ["gourville", "hershfield", "acorns", "benartzi"],
    related: ["incadrare", "bucati-fara-total", "plusul-aratat", "tipare-intunecate"],
    protocols: [
      {
        cite: "Hershfield, Shu & Benartzi, Marketing Science, 2020",
        n: "8.931 de utilizatori noi ai unei aplicații de economisit din SUA",
        result:
          "Aceeași depunere a fost acceptată de 29,9% ca „5 dolari pe zi”, 10,3% ca „35 pe săptămână” și 7,1% ca „150 pe lună”. Cei cu suma pe zi au renunțat mai des, dar tot au rămas mai mulți.",
        status: "mic",
      },
      {
        cite: "Atlas & Bartels, J. Consumer Research, 2018",
        n: "opt experimente și un test pe teren; numărul de oameni nu e în rezumat",
        result:
          "Costul spus ca plăți dese, nu ca sumă mare, poate crește dorința de a cumpăra sau de a dona, pentru că omul se gândește la foloase care se repetă.",
        status: "mic",
      },
    ],
  },
  {
    id: "bucati-fara-total",
    domain: "strategie",
    node: "pfc",
    title: "Prețul rupt în bucăți place mai mult când lipsește totalul",
    kicker: "Abraham & Hamilton, Journal of Marketing Research, 2018",
    summary:
      "Un preț rupt în bucăți, de exemplu produsul plus transportul, e primit mai bine decât același preț întreg mai ales când nimeni nu scrie totalul. Așa arată 27 de articole puse la un loc. Ajută și când costul desprins e unul obișnuit și aduce un folos mare. Altfel, o taxă pusă separat îl poate supăra pe om mai tare decât prețul întreg. Cum totalul trebuie scris oricum, rămâne partea cinstită: arată-i omului pe ce dă banii.",
    mechanism:
      "Omul reține prețul de bază și pierde din vedere restul, așa că își amintește un total mai mic. Dar fiecare taxă desprinsă îl face și să se întrebe dacă o merită. Una trage în sus, alta în jos, iar autorii cred că de aceea studiile ies amestecate.",
    substrate:
      "Nu e o scanare a creierului. S-a adunat cât de bine primesc oamenii un preț; rezumatul nu desparte părerile de cumpărături. Într-un studiu din 1998 s-a întrebat și ce total țin minte.",
    evidence:
      "Abraham și Hamilton, Journal of Marketing Research, 2018, 55:686–703 (am citit rezumatul, care nu dă mărimea efectului): 17 ani de studii, 27 de articole, 149 de rezultate, 12.878 de oameni. Prețul în bucăți e primit mai bine decât cel întreg când totalul lipsește, când prețul e mare, când taxa e obișnuită la acel produs, când pare să aducă un folos mare și la produsele utile. Morwitz, Greenleaf și Johnson, aceeași revistă, 1998, 35:453–463 (am citit rezumatul): cu prețul în două bucăți, oamenii și-au amintit un total mai mic, iar cererea a crescut. Huber, Gatzert și Schmeiser, Journal of Risk and Insurance, 2015, 82:401–432 (am citit rezumatul): la asigurări de viață, niciun efect clar. Ce se întâmplă pe un site când taxa apare abia la plată e în legea despre costul arătat la final.",
    signature: "„Masa e 900. A, montajul e separat? Încă 150.”",
    recognize:
      "Numără câte prețuri are un singur lucru și caută totalul. Dacă trebuie să aduni tu, oferta pare mai mică decât e.",
    design:
      "Scrie întâi totalul, apoi bucățile: „1.050 de lei: masa 900, montajul 150”. Desprinde doar un cost care îi aduce ceva omului și spune ce: „montajul: vin doi oameni și iau ambalajele”. Ce nu-i aduce nimic, ca „procesarea comenzii”, pune în preț. Fă la fel pe pagina produsului și în devizul trimis pe mesaj. Cu totalul la vedere, nu te aștepta la vânzări în plus din felul cum împarți prețul; o faci ca omul să înțeleagă.",
    refuse:
      "Nu lăsa omul să adune singur și nu trece o taxă obligatorie la asterisc. Prețul cu toate taxele și costurile de livrare sunt informații esențiale: Legea 363/2007, articolul 7, alineatul 4, litera c.",
    limits:
      "Am citit doar rezumate, deci nu știm cât de mare e efectul mediu, câte rezultate sunt cumpărături și nici cum s-a ținut seama de studiile rămase nepublicate. Condițiile de mai sus vin din compararea unor studii între ele, nu dintr-un singur experiment. N-am găsit un test în lei.",
    tags: ["morwitz", "greenleaf", "abraham", "partitionat"],
    related: ["cost-ascuns", "suma-faramitata", "incadrare"],
    protocols: [
      {
        cite: "Abraham & Hamilton, J. Marketing Research, 2018",
        n: "12.878 de oameni, 27 de articole, 149 de rezultate",
        result:
          "Prețul în bucăți e primit mai bine decât cel întreg când totalul lipsește, când taxa e obișnuită sau pare folositoare și la produsele utile. În alte condiții poate ieși invers.",
        status: "contestat",
      },
      {
        cite: "Morwitz, Greenleaf & Johnson, J. Marketing Research, 1998",
        n: "experimente; numărul de oameni nu e în rezumat",
        result:
          "Cu prețul împărțit în două, oamenii și-au amintit un total mai mic, iar cererea a crescut.",
        status: "contestat",
      },
    ],
  },
  {
    id: "cifra-rotunda",
    domain: "strategie",
    node: "acc",
    title: "La negociere, prețul rotund vinde mai ușor, dar primește oferte mai mici",
    kicker: "Backus, Blake & Tadelis, Journal of Political Economy, 2019",
    summary:
      "Pe eBay, lucrurile puse la un preț rotund, ca 200 sau 300 de dolari, au primit oferte mai mici, dar s-au vândut mai des. Cifra rotundă pare să spună „mai las din preț”. Una exactă, ca 213, pare socotită, iar oamenii oferă mai aproape de ea. Nu e o regulă peste tot: la Amsterdam, când casele se vindeau peste prețul cerut, cele cu preț rotund au mers mai sus. Iar pe cei care se pricep, un preț prea exact îi poate îndepărta.",
    mechanism:
      "Vânzătorii grăbiți par să folosească cifre rotunde, iar cumpărătorii înțeleg semnalul; cei cu preț rotund chiar au acceptat mai ușor oferte asemănătoare. Apoi, la un preț exact omul negociază cu pași mai mici, deci rămâne mai aproape de el. Sunt explicații probabile.",
    substrate:
      "Nu e o scanare a creierului. S-au numărat oferte și vânzări pe eBay, prețuri la care s-au vândut case și oferte făcute în experimente.",
    evidence:
      "Backus, Blake și Tadelis, Journal of Political Economy, 2019, 127:1599–1628 (am citit rezumatul): milioane de negocieri pe eBay. La multipli de 100 de dolari, ofertele au fost cu 8–12% mai mici, iar șansa de vânzare cu 15–25% mai mare. Varianta de lucru din 2015 dădea cifre mai mici și oferte venite cu 6–11 zile mai repede. Leib și colab., Management Science, 2021, 67:1048–1055, citit: într-un experiment cu 1.809 oameni, când cumpărătorii ofereau sub preț, cel exact a ținut ofertele mai sus; când ofereau peste, cel rotund. La 8.278 de case vândute la Amsterdam în 2017, o treaptă în plus de rotunjire a mers împreună cu un preț cu 0,6% mai mare, cam 2.099 de euro. Thomas, Simon și Kadiyali, Marketing Science, 2010, 29:175–190 (am citit rezumatul): în alte două piețe, casele cu preț mai exact s-au vândut mai scump. Loschelder și colab., Psychological Science, 2016, 27:1573–1587 (am citit rezumatul), 1.320 de oameni: pe nepricepuți, un preț tot mai exact i-a ținut tot mai aproape de el; pe experți, de la un punct i-a îndepărtat, pentru că vânzătorul părea nepriceput. Un motiv bun repara asta.",
    signature: "„Cere 500? Îi dau 400 și-l iau azi.”",
    recognize:
      "Uită-te la ultimele cifre din anunț. 500 sau 1.000 sună a „mai vorbim”. 485 sau 1.120 sună a preț socotit.",
    design:
      "Vrei să scapi repede de un lucru? Pune în anunț un preț rotund și așteaptă-te la oferte cu vreo zecime mai mici. Ai timp și vrei mai mult? Pune un preț exact și spune de unde vine: „1.120: aparatul 1.000, geanta și bateria noi 120”. Motivul contează mai ales la cei care se pricep. Nu exagera: 1.119,37 e genul de preț care i-a îndepărtat pe experți. Când trimiți pe mesaj o ofertă pentru o lucrare, încearcă la fel: „1.840 de lei: 23 de ore a câte 80”. Extinderea la servicii e a noastră, netestată.",
    refuse:
      "Nu inventa un calcul ca prețul să pară socotit. Dacă vinzi ca firmă, o informație falsă despre cum ai calculat prețul e acțiune înșelătoare: Legea 363/2007, articolul 6.",
    limits:
      "Datele de pe eBay și de la case arată ce merge împreună, nu o tragere la sorți: cine pune preț rotund poate fi alt fel de vânzător. Nu știm cum e pe site-urile de anunțuri din România, în lei. La un magazin cu preț fix, legea asta nu spune nimic; acolo vezi „99 în loc de 100”. Ideea vecină, că prețul rotund se potrivește la plăceri și cel exact la lucruri utile, n-a mai ieșit la o refacere cu 588 de oameni (Harms și colab., 2018, am citit rezumatul).",
    tags: ["ebay", "backus", "leib", "rotunjit", "harms"],
    related: ["cifra-din-stanga", "ancorare"],
    protocols: [
      {
        cite: "Backus, Blake & Tadelis, J. Political Economy, 2019",
        n: "milioane de negocieri pe eBay",
        result:
          "La multipli de 100 de dolari, ofertele au fost cu 8–12% mai mici, dar lucrurile au avut cu 15–25% mai multe șanse să se vândă. E o legătură din date, nu o tragere la sorți.",
        status: "mic",
      },
      {
        cite: "Leib, Köbis, Francke, Shalvi & Roskes, Management Science, 2021",
        n: "1.809 oameni într-un experiment și 8.278 de case vândute la Amsterdam",
        result:
          "Când se oferă sub prețul cerut, cel exact ține ofertele mai sus. Când se oferă peste el, cel rotund aduce mai mult.",
        status: "mic",
      },
      {
        cite: "Loschelder, Friese, Schaerer & Galinsky, Psychological Science, 2016",
        n: "1.320 de experți și nepricepuți, cinci experimente",
        result:
          "Pe nepricepuți, prețul mai exact i-a ținut mai aproape de el. Pe experți, prea multă exactitate i-a îndepărtat, dacă nu era explicată.",
        status: "mic",
      },
    ],
  },
  {
    id: "pretul-promite",
    domain: "strategie",
    node: "str",
    title: "Prețul mare ridică așteptarea, dar nu mereu și plăcerea",
    kicker: "Kurz, Efendić & Goukens, Psychology & Marketing, 2023 · Shiv, Carmon & Ariely, 2005",
    summary:
      "Un preț mai mare îi face pe oameni să se aștepte la ceva mai bun, dar după ce încearcă produsul, efectul nu mai e sigur. Ideea celebră spune că prețul lucrează ca un placebo: cine a luat la reducere o băutură „pentru minte” a rezolvat apoi mai puține probleme. Șase studii noi, cu 2.842 de oameni, au găsit mereu așteptări mai mari, dar nu și o plăcere mai mare de fiecare dată. Un vin ieftin a plăcut mai mult când i s-a scris un preț umflat; cu prețurile adevărate, vinul scump n-a plăcut mai mult decât cel ieftin.",
    mechanism:
      "Mulți au învățat că ce e scump e mai bun, așa că prețul umple golul când nu știu altceva. După ce gustă sau folosesc, au o dovadă mai bună decât prețul. Se potrivește cu faptul că legătura e mai slabă la cei care cunosc produsul. E o explicație probabilă.",
    substrate:
      "Nu e o scanare a creierului. S-au măsurat note, date înainte și după ce oamenii au încercat produsul, iar într-un studiu, câte probleme au rezolvat. Nu s-au numărat vânzări.",
    evidence:
      "Kurz, Efendić și Goukens, Psychology & Marketing, 2023, 40:1115–1129 (am citit rezumatul): șase studii, 2.842 de oameni, studenți ai unei universități olandeze și oameni din SUA. Prețul mai mare a ridicat mereu așteptarea. După ce au încercat produsul, efectul asupra calității și plăcerii n-a mai fost constant. Werner și colab., Food Quality and Preference, 2021, 92:104223, citit: 140 de oameni la o degustare din Basel, vinuri de 10, 32 și 65 de franci. Cu prețul adevărat scris, au plăcut la fel (p = 0,44). Vinul de 10, anunțat la 40, a primit 3,04 în loc de 2,53 (p = 0,02); cel de 65, anunțat la 16, n-a plăcut mai puțin. Shiv, Carmon și Ariely, Journal of Marketing Research, 2005, 42:383–393 (am citit rezumatul): trei experimente; cine a plătit preț redus pentru o băutură care ar ajuta mintea a rezolvat mai puține probleme decât cine a plătit prețul întreg. Völckner și Hofmann, Marketing Letters, 2007, 18:181–196 (am citit rezumatul): sinteză a studiilor din 1989–2006. Legătura dintre preț și calitatea bănuită slăbise; e mai puternică la produse scumpe și în Europa, mai slabă la servicii, la lucruri care țin mult și la cei care cunosc produsul.",
    signature: "„La banii ăștia, trebuie să fie bun.”",
    recognize:
      "Întreabă un client de ce crede că produsul e bun. Dacă răspunde doar „e scump”, îi lipsește o dovadă.",
    design:
      "Nu lăsa prețul să vorbească singur. Dacă ceri mai mult decât alții, spune de ce chiar lângă preț: materialul, orele de lucru, garanția, nota clienților. Spune același lucru pe pagină și în mesajul către cine întreabă „de ce e mai scump?”. Dacă faci o reducere, scrie motivul: „ultima serie, același material”. Dacă produsul convinge la încercare, lasă omul să-l încerce: după aceea prețul pare să cântărească mai puțin. Sunt sfaturile noastre, scoase din rezultatele de aici, nu teste pe vânzări.",
    refuse:
      "Nu umfla prețul doar ca lucrul să pară mai bun și nu lăsa prețul să spună ce nu poți dovedi. O informație falsă despre calitățile sau rezultatele unui produs e acțiune înșelătoare: Legea 363/2007, articolul 6.",
    limits:
      "E contestat: unii găsesc efectul și după încercare, alții nu. Testele sunt cu note date pe loc, multe de la studenți sau de pe internet, iar la vin de la oameni veniți la un eveniment al universității. Nu spun ce preț să pui și nici dacă un preț mare vinde mai mult.",
    tags: ["shiv", "kurz", "werner", "volckner"],
    related: ["protocol-placebo", "nota-si-numarul", "pret-taiat", "heuristica-afect"],
    protocols: [
      {
        cite: "Kurz, Efendić & Goukens, Psychology & Marketing, 2023",
        n: "2.842 de oameni, șase studii",
        result:
          "Prețul mai mare a ridicat mereu așteptările. După ce oamenii au încercat produsul, calitatea simțită și plăcerea n-au mai crescut constant.",
        status: "contestat",
      },
      {
        cite: "Werner et al., Food Quality and Preference, 2021",
        n: "140 de oameni la o degustare din Basel",
        result:
          "Cu prețul adevărat, vinurile de 10, 32 și 65 de franci au plăcut la fel. Cel de 10, anunțat la 40, a plăcut mai mult; cel de 65, anunțat la 16, n-a pierdut nimic.",
        status: "contestat",
      },
      {
        cite: "Shiv, Carmon & Ariely, J. Marketing Research, 2005",
        n: "trei experimente; numărul de oameni nu e în rezumat",
        result:
          "Cine a plătit preț redus pentru o băutură energizantă a rezolvat apoi mai puține probleme decât cine a plătit prețul întreg.",
        status: "contestat",
      },
    ],
  },
  {
    id: "fara-numerar",
    domain: "strategie",
    node: "ins",
    title: "Cu cardul cheltuim puțin mai mult decât în numerar",
    kicker: "Schomburgk, Belli & Hoffmann, Journal of Retailing, 2024",
    summary:
      "Când plătesc fără bani gheață, oamenii cheltuie puțin mai mult. Așa arată 71 de lucrări puse la un loc. Diferența e mică, se schimbă mult de la un studiu la altul și a slăbit cu anii, poate pentru că ne-am obișnuit cu cardul. E mai mare la lucruri cumpărate ca să fie văzute și nu se vede la donații. În Franța, magazinele care au primit plata fără atingere au încasat mai mult pe card, dar nu știm câți dintre acei bani ar fi venit oricum în numerar.",
    mechanism:
      "Banii gheață îi numeri și îi dai din mână, așa că plata se simte. La card se simte mai puțin. E explicația obișnuită, dar sinteza n-a găsit diferențe între felurile de plată fără numerar, deși unele se văd mai puțin decât altele. Deci cauza rămâne o presupunere.",
    substrate:
      "Nu e o scanare a creierului. S-a numărat cât au cheltuit oamenii, câte lucruri au luat sau cât ar fi dat pe ele.",
    evidence:
      "Schomburgk, Belli și Hoffmann, Journal of Retailing, 2024, 100:382–403, citit: 392 de rezultate din 71 de lucrări, 11.257 de oameni și 338.513 plăți, din 17 țări. Efectul mediu e g = 0,135 [0,068; 0,203], adică mic, iar rezultatele merg de la −1,51 la +1,85. Autorii au căutat semne că lipsesc studii nepublicate și cred că e puțin probabil. Efectul e mai puternic la cumpărături făcute ca să fie văzute și în ani buni pentru economie; la donații și alte gesturi pentru alții nu se mai vede. Bounie și Camara, Journal of Banking & Finance, 2020, 119:105938 (am citit rezumatul variantei de lucru): 275.580 de comercianți din Franța, 2018. Cei care primeau plata fără atingere au avut încasări pe card cu 15,3% mai mari decât alții asemănători. E o comparație, nu o tragere la sorți, iar cercetarea e sprijinită și de rețeaua franceză de carduri.",
    signature: "„Am dat cu cardul, nici n-am simțit.”",
    recognize:
      "Fără să te uiți în aplicație, spune cât ai cheltuit ieri cu cardul. Apoi verifică. Diferența e ce nu s-a simțit.",
    design:
      "Ca vânzător, primește cardul și plata fără atingere, la tejghea și la livrare, dar pune în plan un câștig mic. Arată suma mare, înainte ca omul să apropie cardul, și trimite-i bonul. La o strângere de bani lasă și cutia: acolo cardul n-a adus mai mult. Într-un mesaj sau un clip despre economii poți da sfatul autorilor pentru cei cărora le e greu să se oprească: plătește cu bani gheață, când se poate.",
    refuse:
      "Nu ascunde suma la plată și nu păstra cardul cuiva ca să iei bani fără ca el să confirme. Nu folosi plata fără numerar ca să vinzi mai mult tocmai celor care se luptă cu datoriile.",
    limits:
      "Media e mică, iar la tine poate fi zero: rezultatele merg în ambele direcții. Unele studii sunt cu situații închipuite. Pentru că efectul a slăbit cu anii, azi e probabil mai mic decât media. Nu știm câte studii sunt din România. Sinteza spune cât se cheltuie, nu dacă omul a fost mai mulțumit sau a luat ce îi trebuia.",
    tags: ["numerar", "schomburgk", "contactless", "bounie"],
    related: ["frictiune", "cost-ascuns", "tipare-intunecate"],
    protocols: [
      {
        cite: "Schomburgk, Belli & Hoffmann, J. Retailing, 2024",
        n: "11.257 de oameni și 338.513 plăți, 71 de lucrări, 17 țări",
        result:
          "Fără bani gheață se cheltuie puțin mai mult (g = 0,135 [0,068; 0,203]). Efectul a slăbit cu anii și nu se vede la donații.",
        status: "mic",
      },
      {
        cite: "Bounie & Camara, J. Banking & Finance, 2020",
        n: "275.580 de comercianți din Franța",
        result:
          "Cei care primeau plata fără atingere au încasat pe card cu 15,3% mai mult decât alții asemănători. E o comparație și numără doar banii de pe card.",
        status: "mic",
      },
    ],
  },
  {
    id: "adaosul-care-scade",
    domain: "strategie",
    node: "pfc",
    title: "Un adaos slab poate face tot pachetul să pară mai ieftin",
    kicker:
      "List, American Economic Review, 2002 · Weaver, Garcia & Schwarz, Journal of Consumer Research, 2012",
    summary:
      "Un lucru slab pus lângă unul bun poate scădea valoarea pachetului în ochii oamenilor, deși primesc mai mult. La un târg de cartonașe de colecție, zece bucăți bune au primit în medie oferte de 4,86 dolari, iar aceleași zece plus trei uzate, de 3,06. Puse unul lângă altul, setul mai mare a luat mai mult, cum era firesc. Deci contează dacă omul are cu ce compara. Nu iese de fiecare dată: într-un test din Polonia, diferența n-a fost sigură.",
    mechanism:
      "Când vezi un singur pachet, probabil nu aduni valorile, ci îți faci o părere de ansamblu, ca o medie, iar lucrul slab o trage în jos. Când vezi două pachete alături, observi că unul îl cuprinde pe celălalt și aduni corect. O altă echipă a arătat că felul comparației explică o bună parte din rezultat.",
    substrate:
      "Nu e o scanare a creierului. La târg s-au numărat oferte la o licitație cu bani adevărați. În celelalte studii, oamenii au spus cât ar da sau cât de darnic li se pare un cadou.",
    evidence:
      "List, American Economic Review, 2002, 92:1636–1643, citit: 241 de oameni la un târg de cartonașe sportive. Văzute separat, 10 cartonașe bune au primit în medie 4,86 dolari, iar aceleași 10 plus 3 uzate, 3,06 (35 și 37 de oameni, p < 0,05). Văzute împreună, 3,72 și 4,52. La negustori diferența a fost mai mică și nesigură: 3,20 și 2,70. Weaver, Garcia și Schwarz, Journal of Consumer Research, 2012, 39:445–460, citit: un iPod cu husă, prețuit la 242 de dolari; cu încă o melodie gratuită, la 177 (p < 0,05), pe un grup mic. Brough și Chernev, aceeași revistă, 2012, 39:399–414 (am citit rezumatul): cinci studii în care oamenii ar fi dat mai puțin pe un lucru scump plus unul ieftin decât pe cel scump singur. Krüger, Mata și Ihmels, aceeași revistă, 2014, 41:1127–1136 (am citit rezumatul): puși să compare, oamenii au preferat pachetul cu adaos; văzute separat, cele două le-au fost cam la fel. Klein și colab., Many Labs 2, 2018, citit la acest efect: o eșarfă de 45 de dolari, scumpă pentru o eșarfă, a părut un dar mai generos decât o haină de 55, ieftină pentru o haină (7.646 de oameni, d = 0,78 [0,74; 0,83]). Sobków și colab., Polish Psychological Bulletin, 2022, citit: un serviciu de masă cu câteva piese sparte, văzut separat, a fost prețuit la 294 de zloți, iar cel fără ele la 300 (p = 0,57).",
    signature: "„Mi-au pus și un breloc ieftin. Parcă nici restul nu mai e așa bun.”",
    recognize:
      "Acoperă cu mâna lucrul cel mai slab din pachet. Dacă oferta arată mai bine fără el, acela e în plus.",
    design:
      "Într-o reclamă, unde pachetul stă singur, arată doar lucrurile bune din el. Mărunțișul îl pui în colet, ca surpriză, nu în titlu. Dacă vrei să se vadă că setul mare e mai avantajos, pune-l pe pagină chiar lângă cel mic: puse alături, setul mai mare a fost prețuit mai mult. Într-un mesaj cu oferta, scrie întâi ce contează. Surpriza din colet și proba asta sunt ideile noastre: arată pachetul cu adaos la 30 de oameni, fără el la alți 30, și întreabă-i cât ar da.",
    refuse:
      "Nu ascunde că un lucru din pachet e uzat sau mai slab, doar ca să nu strice impresia. O informație esențială tăinuită e omisiune înșelătoare: Legea 363/2007, articolul 7. Și nu umple un pachet cu ce nu se vinde, ca să pară mare.",
    limits:
      "La târg au fost cam 35 de oameni pe grup și sume de câțiva dolari. Restul sunt păreri, iar unii n-au găsit nicio scădere. Studiul cu eșarfa arată o idee vecină, un lucru judecat față de ai lui, nu un pachet. N-am găsit un test într-un magazin online. E vorba de lucruri dintr-un pachet, nu de argumente: acolo mai multe ajută puțin, vezi legea „Mai multe dovezi”. Nici dacă un cadou vinde mai bine decât o reducere de aceeași valoare nu știm: o echipă spune că produsul dat gratis pare apoi mai ieftin (Raghubir, 2004), alta că nu (Palmeira și Srivastava, 2013). Am citit rezumatele și n-am găsit un test cu vânzări.",
    tags: ["weaver", "hsee", "bundle", "brough", "raghubir"],
    related: ["mai-multe-dovezi", "zero-lei", "plusul-aratat"],
    protocols: [
      {
        cite: "List, American Economic Review, 2002",
        n: "241 de oameni la un târg de cartonașe, dintre care 130 de cumpărători obișnuiți",
        result:
          "Văzute separat, 10 cartonașe bune au primit 4,86 dolari, iar aceleași 10 plus 3 uzate, 3,06. Văzute împreună, setul mai mare a primit mai mult.",
        status: "mic",
      },
      {
        cite: "Weaver, Garcia & Schwarz, J. Consumer Research, 2012",
        n: "șapte studii; 54 de oameni în cel cu iPodul",
        result:
          "Un iPod cu husă a fost prețuit la 242 de dolari, iar cu încă o melodie gratuită, la 177. Altă echipă a arătat apoi că o bună parte vine din felul comparației.",
        status: "contestat",
      },
      {
        cite: "Sobków et al., Polish Psychological Bulletin, 2022",
        n: "202 oameni din Polonia, 135 la varianta văzută separat",
        result:
          "Serviciul de masă cu piese sparte în plus, văzut separat, a fost prețuit la 294 de zloți față de 300. Diferența nu e sigură (p = 0,57).",
        status: "contestat",
      },
    ],
  },
  {
    id: "procentul-si-suma",
    domain: "strategie",
    node: "pfc",
    title: "La lucruri scumpe, reducerea scrisă ca sumă pare mai mare decât procentul",
    kicker: "González et al., Journal of Business Research, 2016 · Gendall et al., 2006",
    summary:
      "În teste făcute mai ales cu studenți, aceeași reducere la un produs de peste 100 de dolari a plăcut mai mult scrisă ca sumă decât ca procent. La produse ieftine, felul în care o scrii n-a schimbat nimic sigur. Așa sună și „regula lui 100”, spusă peste tot de parcă ar fi dovedită la vânzări. Nu e: s-au măsurat mai ales păreri, iar într-un restaurant adevărat procentul și suma au vândut cam la fel. Acolo a mers mai bine altceva: să scrie cât economisești, nu doar prețul vechi și cel nou.",
    mechanism:
      "Ne uităm la numărul mai mare. La 500 de lei, 30% înseamnă 150, iar 150 arată mai mult decât 30. La 50 de lei, 30% înseamnă 15, deci procentul arată mai bine. Așa explică autorii; la produse ieftine însă nu s-a văzut sigur.",
    substrate:
      "Nu e o scanare a creierului. S-a întrebat cât de bună pare oferta și dacă omul ar cumpăra. Doar în restaurant s-au numărat porții vândute.",
    evidence:
      "González, Esteva, Roggeveen și Grewal, Journal of Business Research, 2016, 69(3), citit în varianta autorilor: trei experimente, cu 151 de studenți, 163 de oameni și 232 de studenți. Peste 100 de dolari, suma a plăcut mai mult decât procentul, și ca ofertă, și ca dorință de a cumpăra; sub 100, diferența n-a fost sigură. Autorii trec în revistă și studii mai vechi care n-au găsit nicio diferență la dorința de a cumpăra. Gendall și colab., Journal of Product & Brand Management, 2006, 15:458–465 (am citit rezumatul): la combine muzicale și calculatoare suma a mers mai bine; la chipsuri și cola, puțin sau deloc. Pham, teză de doctorat, University of Western Australia, 2013, citită pe secțiuni: un burrito de 7,95 dolari, redus cu un sfert. Cu „25% reducere” s-au vândut 71, cu „2 dolari reducere” 65 (p = 0,55), cu „7,95, azi 5,95” doar 40, fără reducere 24. Fiecare variantă a stat o singură zi de luni.",
    signature: "„Minus 150 de lei! Cât vine asta... treizeci la sută?”",
    recognize:
      "Fă socoteala invers: din procent în lei, din lei în procent. Dacă unul dintre numere te bucură mai tare, deși reducerea e aceeași, ai prins efectul.",
    design:
      "Scrie-le pe amândouă, lângă prețul final: „350 de lei în loc de 500, economisești 150 (30%)”. Omul nu mai are de calculat, iar în restaurant economia scrisă a vândut mai mult decât cele două prețuri singure. Dacă ai loc pentru un singur număr, într-o poză sau în titlul unui mesaj, la peste 100 de lei pune suma, iar sub 100 procentul; nu te aștepta la mult. Pragul a fost încercat în dolari. În lei e doar aritmetică: la 100, cele două numere sunt egale.",
    refuse:
      "Nu alege numărul mai mare ca să ascunzi prețul final și nu socoti procentul de la un preț inventat: vezi legea despre prețul tăiat. O informație falsă despre un avantaj de preț e acțiune înșelătoare: Legea 363/2007, articolul 6.",
    limits:
      "E contestat: studiile nu spun toate același lucru, iar cele mai multe măsoară intenții, în dolari. În restaurant a fost un singur fel de mâncare, câte o zi pentru fiecare variantă, deci ziua poate explica o parte. N-am găsit un test mare cu vânzări și niciunul în lei.",
    tags: ["procent", "gonzalez", "gendall", "pham"],
    related: ["pret-taiat", "cifra-din-stanga", "cel-mult-cateva-reduceri", "incadrare"],
    protocols: [
      {
        cite: "González, Esteva, Roggeveen & Grewal, J. Business Research, 2016",
        n: "546 de oameni în trei experimente, cei mai mulți studenți",
        result:
          "Peste 100 de dolari, suma economisită a plăcut mai mult decât procentul. Sub 100, diferența n-a fost sigură. S-au măsurat păreri și intenții.",
        status: "contestat",
      },
      {
        cite: "Gendall, Hoek, Pope & Young, J. Product & Brand Management, 2006",
        n: "două experimente de alegere; numărul de oameni nu e în rezumat",
        result:
          "La combine muzicale și calculatoare, suma a fost mai bună decât procentul. La chipsuri și cola, puțin sau deloc.",
        status: "contestat",
      },
      {
        cite: "Pham, teză de doctorat, University of Western Australia, 2013",
        n: "816 produse vândute în patru zile de luni, într-un restaurant",
        result:
          "Același burrito redus: 71 vândute cu procentul, 65 cu suma (p = 0,55), 40 doar cu prețul vechi și cel nou. Câte o zi de fiecare.",
        status: "contestat",
      },
    ],
  },
  {
    id: "proba-lunga",
    domain: "strategie",
    node: "str",
    title: "O probă gratuită mai lungă nu aduce sigur mai mulți clienți",
    kicker: "Yoganarasimhan, Barzegary & Pani, Management Science, 2023",
    summary:
      "La un program pentru calculator, proba gratuită de 7 zile a adus puțin mai mulți clienți plătitori decât cea de 30. Au fost 337.724 de oameni, cu durata trasă la sorți. O pauză lungă la sfârșitul probei a mers împreună cu mai puține abonări. Alt test uriaș a arătat că nici prea scurt nu e bine: 7 zile au fost ceva mai bune decât 3. Probabil contează ca omul să apuce să folosească lucrul cât încă îl interesează.",
    mechanism:
      "În câteva zile, omul învață produsul cât încă îl interesează. Într-o lună îl uită. Când proba e prea scurtă, unii nici n-o pornesc. Autorii sprijină asta pe cum au folosit oamenii programul, dar rămâne o explicație probabilă.",
    substrate:
      "Nu e o scanare a creierului. S-au numărat probe pornite, abonamente plătite și bani, timp de doi ani.",
    evidence:
      "Yoganarasimhan, Barzegary și Pani, Management Science, 2023, 69:3220–3240 (am citit rezumatul și varianta de lucru din 2020): o firmă mare de programe, șase piețe, 337.724 de oameni cu probă de 7, 14 sau 30 de zile. S-au abonat 15,36%, 14,96% și 14,67%. Șapte zile au adus cu 4–6% mai multe abonamente decât treizeci; paisprezece nu s-au deosebit sigur. Cei pricepuți au avut de câștigat mai degrabă din proba lungă, începătorii din cea scurtă. Zhang și Duan, Frontiers in Psychology, 2025, 16:1568868, citit: alt program, care rămâne gratuit cu funcții mai puține, 680.588 de oameni din 190 de țări, probă de 3 sau de 7 zile. Cu 7 zile au pornit-o 0,95%, cu 3 zile 0,86%. Imediat după ea au plătit cam la fel (0,24% și 0,22%, diferență nesigură). În doi ani au ajuns să plătească 0,45% și 0,37%.",
    signature: "„Am o lună întreagă, mă uit eu mâine.”",
    recognize:
      "Întreabă câți dintre cei care au început proba au folosit produsul și în ultima săptămână. Dacă aproape nimeni, proba e mai lungă decât interesul.",
    design:
      "Fă proba cât îi trebuie unui om ca să ajungă o dată la rezultat, nu cât fac alții. La o aplicație sau un curs, încearcă 7 zile față de 30, pe oameni împărțiți la întâmplare, și numără câți plătesc și câți mai sunt după trei luni. În mesajul din prima zi cere un singur pas: „deschide lecția 1, durează 5 minute”; asta e ideea noastră. Pe pagină scrie de la început când se termină proba, cât costă apoi și cum se oprește.",
    refuse:
      "Nu lăsa proba să devină abonament plătit fără să spui la vedere prețul și data și nu te baza pe uitare. „Gratis” pentru ceva la care omul plătește altceva e pe lista neagră: Legea 363/2007, anexa 1, practici înșelătoare, punctul 20.",
    limits:
      "Sunt două programe pentru calculator, ale unor firme mari; nu știm cum e la un produs pe care îl ții în mână, la o sală sau la o cremă. Diferența e mică: mai puțin de un om în plus la o sută. Duratele comparate sunt altele, 7 cu 30 și 7 cu 3, deci testele nu se bat cap în cap. În al doilea, plata pornea singură dacă nu opreai proba. Că atingerea face un lucru să pară al tău se spune din 2009 (Peck și Shu, am citit rezumatul), dar n-am găsit un test cu vânzări.",
    tags: ["freemium", "yoganarasimhan", "saas", "peck"],
    related: ["zero-lei", "retur-usor", "frictiune"],
    protocols: [
      {
        cite: "Yoganarasimhan, Barzegary & Pani, Management Science, 2023",
        n: "337.724 de oameni din șase piețe, cu durata probei trasă la sorți",
        result:
          "S-au abonat 15,36% după 7 zile de probă, 14,96% după 14 și 14,67% după 30. Șapte bat treizeci cu puțin; paisprezece nu se deosebesc sigur.",
        status: "mic",
      },
      {
        cite: "Zhang & Duan, Frontiers in Psychology, 2025",
        n: "680.588 de oameni din 190 de țări, urmăriți doi ani",
        result:
          "Față de 3 zile, 7 zile au crescut puțin pornirea probei și abonarea de mai târziu (0,45% față de 0,37% în doi ani), nu și pe cea de imediat după probă.",
        status: "mic",
      },
    ],
  },
  {
    id: "cosul-rasplatit",
    domain: "strategie",
    node: "str",
    title: "Reducerea la ce e în coș vinde azi, apoi oamenii plătesc mai puțin",
    kicker: "Zhang et al., Management Science, 2020 · Anderson & Simester, Marketing Science, 2004",
    summary:
      "O reducere pentru produsele lăsate în coș le-a dublat vânzarea în ziua aceea, dar în luna următoare oamenii au plătit mai puțin pentru ce au cumpărat. Testul a fost pe peste 100 de milioane de clienți ai unei platforme uriașe din China. Cei cu reducere au pus apoi în coș mai multe din ce vedeau, poate ca să mai primească una. Au și văzut mai multe produse, și au cumpărat mai des. La un catalog, reducerile mari i-au adus înapoi pe clienții noi și i-au făcut pe cei vechi să cumpere mai puțin după.",
    mechanism:
      "Omul învață repede jocul: lași produsul în coș, vine o ofertă. Autorii spun asta ca pe o bănuială, nu ca pe ceva dovedit. La clienții vechi, o parte din vânzările de azi sunt și cumpărături făcute doar mai devreme.",
    substrate:
      "Nu e o scanare a creierului. S-au numărat produse văzute, puse în coș, cumpărate și prețul plătit.",
    evidence:
      "Zhang și colab., Management Science, 2020, 66:2589–2609 (am citit rezumatul): peste 100 de milioane de clienți și 11.000 de magazine de pe platforma Alibaba, cu reducerea trasă la sorți. Vânzarea produselor cu reducere s-a dublat în ziua ofertei. În luna de după, cei care o primiseră au văzut mai multe produse și au cumpărat mai des, dar au pus în coș o parte mai mare din ce vedeau și au plătit mai puțin pe produs. Efectele au trecut și la magazine care nu dăduseră nicio reducere. Rezumatul nu spune cât de mari sunt. Anderson și Simester, Marketing Science, 2004, 23:4–20 (am citit rezumatul): trei teste mari pe teren, la un catalog cu produse de folosință îndelungată. Reducerile mai mari au crescut cumpărăturile de mai târziu ale clienților noi și le-au scăzut pe ale celor vechi. La cei vechi, cifrele din primele zile umflă câștigul.",
    signature: "„Îl las în coș. Sigur îmi trimit un cod.”",
    recognize:
      "Uită-te la cine lasă coșul și se întoarce exact când vine codul. Dacă sunt mereu aceiași oameni, au învățat regula.",
    design:
      "Nu trimite automat un cod la fiecare coș lăsat. Dacă dai o reducere mare, dă-o celor care n-au mai cumpărat de la tine: în catalog, la ei a adus cumpărături și mai târziu, la clienții vechi le-a scăzut. În mesajul către ceilalți răspunde la ce îi poate ține pe loc: cât costă livrarea, cum e returul, ce mărime să ia. Fă la fel în reclama arătată celor care au văzut deja produsul. Proba, gândită de noi: împarte coșurile la întâmplare, unele cu reducere, altele fără, și compară banii rămași după două luni, nu comenzile din prima zi.",
    refuse:
      "Nu scrie „doar azi, doar pentru tine” la un cod pe care îl primește oricine, oricând. Termenul fals e pe lista neagră: Legea 363/2007, anexa 1, practici înșelătoare, punctul 7.",
    limits:
      "E o platformă uriașă din China, unde omul cumpără de la mii de vânzători; la un magazin mic nu știm. Pentru că oamenii au și cumpărat mai des, reducerea n-a fost neapărat o pierdere. Explicația cu așteptatul e a autorilor, nu ceva măsurat. Catalogul e de dinainte de 2004. Un alt test, pe clienți plecați fără să cumpere, a găsit că oferta de retur gratuit aduce comenzi, iar simpla amintire nimic sigur: vezi legea despre retur.",
    tags: ["alibaba", "simester", "cupon"],
    related: ["retur-usor", "pret-taiat", "cel-mult-cateva-reduceri", "termen-limita"],
    protocols: [
      {
        cite: "Zhang et al., Management Science, 2020",
        n: "peste 100 de milioane de clienți și 11.000 de magazine de pe Alibaba",
        result:
          "Reducerea pentru produsele din coș le-a dublat vânzarea în ziua ofertei. În luna următoare, oamenii au cumpărat mai des, dar au plătit mai puțin pe produs.",
        status: "ține",
      },
      {
        cite: "Anderson & Simester, Marketing Science, 2004",
        n: "trei teste mari pe teren, la un catalog; numărul de clienți nu e în rezumat",
        result:
          "Reducerile mai mari au crescut cumpărăturile de mai târziu ale clienților noi și le-au scăzut pe ale celor vechi.",
        status: "ține",
      },
    ],
  },
];
