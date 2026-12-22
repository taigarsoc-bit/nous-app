import type { Entry } from "@/lib/nous/types";

// Cum măsori o reclamă fără să te păcălești singur.
export const batchAdsMeasure: Entry[] = [
  {
    id: "castigatori-intamplatori",
    domain: "strategie",
    node: "pfc",
    title: "Din cinci variante câștigătoare, cam una a avut doar noroc",
    kicker: "Berman & Van den Bulte, Management Science, 2022",
    summary:
      "Când un test spune că o variantă a câștigat sigur, cam o dată din cinci varianta nu e cu nimic mai bună. Așa reiese din aproape 2.800 de teste făcute de firme pe site-urile lor. Cele mai multe idei testate nu schimbau nimic, iar din atâtea, câteva ies în față din întâmplare. Dacă repeți testul și pui la un loc cele două rezultate, victoriile false se taie cam la jumătate, după calculul autorilor.",
    mechanism:
      "Pragul obișnuit de „sigur” lasă întâmplarea să treacă o dată din douăzeci. Pare puțin, dar se aplică la toate ideile care nu fac nimic, iar ele sunt cele mai multe: cam 70 din 100. Trei-patru dintre ele tot par că schimbă ceva și se amestecă printre cele cu adevărat bune. E aritmetică, nu o slăbiciune a oamenilor. De ce sunt atât de multe idei fără efect nu se știe; autorii dau mai multe explicații și nu aleg.",
    substrate:
      "Nu e un scaner și nu sunt vânzări. S-a numărat câți vizitatori au apăsat ceva, oriunde, pe pagina testată.",
    evidence:
      "Berman și Van den Bulte, Management Science, 2022, 68(9):6762–6782, citit pe secțiuni, în varianta autorilor din 2021. 2.766 de teste și 4.964 de comparații, făcute de 1.349 de conturi pe o platformă de testare, în 2014; testul din mijlocul listei a ținut 15 zile. Doar 20% dintre comparații au ieșit sigure la pragul de 5%, în bine sau în rău. Dintre ele, între 18% și 25% nu aveau de fapt niciun efect, după trei feluri de calcul. La un prag mai blând, de 10%, între 28% și 37%, adică vreo una din trei. Cam 70% din toate comparațiile nu schimbau nimic. Într-o simulare a autorilor, un singur test dă 24% câștigători falși, iar testul repetat și adunat cu primul, vreo 12%. Kohavi, Deng și Vermeer, KDD, 2022, citit pe secțiuni: pornind de la câte idei reușesc la firmele mari, de la 33% la Microsoft până la 8% la căutarea Airbnb, câștigătorii falși ar fi între 6% și 26%, chiar la teste destul de mari. TikTok anunță câștigătorul la 90% siguranță, deci tot la un prag blând (pagina de ajutor, ianuarie 2026).",
    signature: "„A câștigat varianta B. Gata, am învățat ce merge.”",
    recognize:
      "Cineva spune „testul a arătat că…” și are un singur test. Întreabă câte au fost până la el și dacă l-a repetat cineva. Ferește-te și de lista în care toate testele sunt câștigate: dacă reușește o idee din trei, cinci victorii la rând ies o dată din 243.",
    design:
      "Repetă testul câștigat, în alte zile, și adună cele două rezultate înainte să spui că ai învățat ceva; până atunci spune „am ales”. Dacă schimbarea nu costă nimic, cum e alt titlu la reclamă sau alt subiect la e-mail, păstrează varianta din față și după un singur test: și autorii spun că, dacă vrei doar cel mai mare câștig, așa e cel mai bine. Dacă schimbarea costă, cum e o pagină nouă, alt preț sau un clip scump, cere și al doilea test. Poți proba și mai multe variante deodată, dar atunci a doua rundă e obligatorie, doar cu cea veche și cu cea mai bună: la zece variante identice cu cea veche, măcar una pare sigur diferită în 29% din cazuri, nu în 5% (calculul nostru). Runda a doua e sfatul autorilor; „am ales” și „am învățat” sunt cuvintele noastre.",
    refuse:
      "Nu scrie „testat” sau „dovedit” lângă produs pentru că ți-a câștigat o reclamă; testul a comparat reclame, nu produsul. Informația care induce în eroare despre testele făcute produsului e practică înșelătoare: Legea 363/2007, art. 6.",
    limits:
      "Unu din cinci e o estimare, de pe o singură platformă, și privește clicuri, nu vânzări. Testele sunt din 2014; cele din 2016–2018 de pe aceeași platformă semănau, spun autorii. Nimeni n-a refăcut testele unul câte unul; partea de noroc s-a socotit din forma rezultatelor. Firmele uriașe, cu uneltele lor, nu sunt în date. Cine făcuse multe teste avea mai puține victorii false, dar nu se știe de ce: poate învățase, poate avea mai mulți vizitatori, poate rămân la teste tocmai cei cărora le merge. La un magazin mic, cu puțini vizitatori, partea de noroc poate fi mai mare: așa iese din aceeași formulă, nu dintr-un studiu.",
    tags: ["berman", "bulte", "kohavi", "optimizely"],
    related: ["blestemul-castigatorului", "pandirea-cifrei", "protocol-replicare", "confirmare"],
    protocols: [
      {
        cite: "Berman & Van den Bulte, Management Science, 2022",
        n: "2.766 de teste pe site-uri, 4.964 de comparații",
        result:
          "Între 18% și 25% dintre rezultatele sigure nu aveau de fapt niciun efect. În simulare, un singur test dă 24% câștigători falși; repetat și adunat cu primul, vreo 12%. S-au numărat clicuri, nu vânzări.",
        status: "ține",
      },
      {
        cite: "Kohavi, Deng & Vermeer, KDD, 2022",
        n: "nu e un experiment cu N citit aici. Un calcul pornit de la câte idei reușesc la Microsoft, Bing, Booking, Google Ads, Netflix și Airbnb",
        result:
          "Dacă reușesc între 8% și 33% dintre idei, atunci între 26% și 6% dintre câștigătorii siguri sunt falși, chiar la teste destul de mari.",
        status: "mic",
      },
    ],
  },
  {
    id: "blestemul-castigatorului",
    domain: "strategie",
    node: "str",
    title: "Câștigul uriaș dintr-un test mic se topește de obicei la repetare",
    kicker: "Kohavi et al., KDD, 2026 · Biswas et al., JCR, 2023",
    summary:
      "Într-un test cu 919 vizite, butonul cu colțuri rotunjite a adus cu 55% mai multe clicuri; pe șapte milioane de oameni, plusul a fost de vreo 0,2% și poate fi zero. Nu e un caz rar. Din opt teste mari, făcute ca să verifice patru idei lăudate, toate au ieșit mult sub ce se promitea. Primul câștig măsurat e de obicei prea mare, mai ales când au fost puțini oameni în test.",
    mechanism:
      "Într-un test mic, cifrele sar mult. O îmbunătățire obișnuită nu se vede, iar pragul îl trec doar cele umflate de noroc. Pe acelea le povestim. La repetare, norocul nu mai ajută și rămâne doar ce era adevărat. Cercetătorii îi spun blestemul câștigătorului. Ține de calcul, nu de rea-voință.",
    substrate:
      "Nu e un scaner. S-au numărat clicuri și adăugări în coș. Pentru comenzi și bani, spun autorii, nici milioane de oameni n-au fost destui.",
    evidence:
      "Biswas, Abell și Chacko, Journal of Consumer Research, 2023, 51(3):552–570 (am citit rezumatul; cifrele testului le dă articolul care l-a refăcut): 919 vizite, +55% clicuri, p = 0,037, cu un interval între +3% și +147%. Kohavi, Linowski, Vermeer și colab., Econ Journal Watch, martie 2026, 23(1):139–172, citit: butoane drepte față de rotunjite, pe site-ul unui parc de distracții din SUA și pe două site-uri de magazine din Norvegia. +0,16% la 2,8 milioane de oameni, +0,29% la 2,2 milioane, +0,73% la 1,9 milioane, niciunul sigur; adunate, +0,21%, p = 0,08. Altă firmă a refăcut testul de două ori, pe câte 167.000 de oameni: +0,68% și +0,07%, tot nesigure. Kohavi și colab., KDD, 2026, p. 7533–7544 (am citit rezumatul): opt teste pe patru idei, adică butoane rotunjite, viteza paginii, câmpul pentru codul de reducere și butonul care rămâne pe ecran; testul din mijlocul listei a avut 2,4 milioane de oameni. Cele cu butoane par să fie aceleași de mai sus. Toate au ieșit mult sub ce se susținea; două au fost sigure în direcția bună, unul în cea greșită. DellaVigna și Linos, Econometrica, 2022, 90(1):81–116 (am citit rezumatul): ghionturile, adică schimbările mici în felul în care li se cere ceva oamenilor, aduceau în reviste 8,7 puncte în medie; la două unități guvernamentale din SUA, în 126 de teste cu 23 de milioane de oameni, 1,4 puncte. Cam 70% din diferență vine din faptul că se publică mai ales reușitele, adesea din teste mici. Calculul nostru: dacă 2% dintre vizitatori cumpără și varianta e cu adevărat mai bună cu 10%, testele cu 2.000 de vizitatori pe variantă care ies sigur câștigate arată în medie +71%. Făcute încă o dată la fel, arată în medie +13%. Amândouă la un loc arată tot +37%.",
    signature: "„+55% la clicuri! De mâine schimbăm toate butoanele.”",
    recognize:
      "Un procent mare, spus fără numărul de oameni. Sau un procent uriaș lângă puține comenzi: 12 față de 5 înseamnă +140%, dar două reclame identice ajung la o diferență cel puțin la fel de mare o dată din șapte (calculul nostru).",
    design:
      "Pune în planul de bani cel mult jumătate din primul câștig măsurat, iar la sub 200 de comenzi în total, nimic până la al doilea test. Pragurile sunt prudența noastră, nu dintr-un studiu. Adunate, cele două teste îți spun dacă varianta e mai bună. Cu cât e mai bună îți spune doar al doilea, fiindcă primul a fost ales tocmai pentru că ieșise mare. Când o reclamă, o pagină sau un e-mail iese cu peste 50% mai bine, caută întâi greșeala: comenzi numărate de două ori, alte zile, alt public, prea puțini oameni. Când citești pe internet un asemenea procent, întreabă din câți oameni și cine l-a mai găsit.",
    refuse:
      "Nu pune într-o ofertă sau într-o prezentare procentul cel mai mare, obținut o singură dată. Spune și câți oameni au fost, și ce a ieșit la repetare.",
    limits:
      "S-au refăcut patru schimbări de pagină, nu oferte, prețuri sau promisiuni. Autorii nu exclud efecte mai mari în anumite locuri, dar nu prea cred în ele. Butonul rotunjit nu strică; doar nu aștepta vânzări de la el. Când testul are destui oameni, umflarea aproape dispare: cu 80.000 de vizitatori pe variantă, același +10% iese în medie +11% (calculul nostru).",
    tags: ["kohavi", "linowski", "vermeer", "biswas"],
    related: [
      "castigatori-intamplatori",
      "experimente-nereusite",
      "protocol-replicare",
      "pandirea-cifrei",
    ],
    protocols: [
      {
        cite: "Kohavi, Linowski, Vermeer et al., KDD, 2026",
        n: "opt teste; cel din mijlocul listei a avut 2,4 milioane de oameni",
        result:
          "Patru idei lăudate, refăcute la scară mare. Toate au ieșit mult sub ce se susținea: două sigure în direcția bună, unul în cea greșită, cinci nesigure.",
        status: "ține",
      },
      {
        cite: "Kohavi, Linowski, Vermeer et al., EJW, 2026, butoanele rotunjite",
        n: "peste 7,1 milioane de oameni, trei teste",
        result:
          "Clicuri: +0,16%, +0,29% și +0,73%, niciunul sigur; adunate, +0,21%. Primul test spusese +55%.",
        status: "ține",
      },
      {
        cite: "Biswas, Abell & Chacko, JCR, 2023, studiul 2",
        n: "919 vizite pe un site",
        result:
          "Butonul rotunjit părea să aducă +55% clicuri. Refăcut de cinci ori, pe câte 167.000 până la 2,8 milioane de oameni, plusul a fost de fiecare dată sub 1% și nesigur.",
        status: "mort",
      },
    ],
  },
  {
    id: "pandirea-cifrei",
    domain: "strategie",
    node: "pfc",
    title: "Testul oprit la primul semn bun găsește mai mulți câștigători falși",
    kicker: "Johari et al., Operations Research, 2022 · Berman et al., 2018",
    summary:
      "Două reclame identice, verificate în fiecare seară timp de două săptămâni, ajung să pară sigur diferite în 22% din cazuri. Dacă te uiți o singură dată, la final, doar în 5%. Cine oprește testul la primul semn bun ia norocul drept victorie. Asta e socoteală și e sigură. Cât de des fac așa firmele adevărate nu se știe: pe o platformă s-a văzut, pe alta nu.",
    mechanism:
      "La început, cifrele mici sar mult. Dacă te uiți o singură dată, norocul are o singură șansă să te păcălească. Dacă te uiți în fiecare seară, are paisprezece, iar tu te oprești tocmai în seara în care ține cu o variantă. Partea asta e matematică. De ce ne grăbim e doar o bănuială: la firmele la care s-a văzut graba, ea apărea la veștile bune, nu la cele rele.",
    substrate:
      "Nu e un scaner. Partea despre câștigători falși e calcul și simulare. Partea despre oameni vine din zilele în care firmele și-au oprit testele.",
    evidence:
      "Johari, Koomen, Pekelis și Walsh, Operations Research, 2022, 70(3):1806–1821, citit pe secțiuni în varianta din 2019 (autorii au lucrat pentru firma care vinde unealta): dacă verifici mereu, chiar și la 10.000 de vizitatori, alarmele false pot crește ușor de cinci ori. Evan Miller, pagină din 2010, citită: verificat după fiecare vizitator, un test dă alarmă falsă în 26,1% din cazuri, nu în 5%. Calculul nostru, cu o privire pe zi: 17% într-o săptămână, 22% în două, 27% în patru. Berman, Pekelis, Scott și Van den Bulte, 2018, variantă de lucru, citită pe secțiuni: 2.101 teste din 2014, ale 916 conturi, la care se numărau clicuri. La cam 73% dintre cei cu testul aproape de pragul de 90%, atingerea lui grăbea oprirea: șansa să închidă testul în ziua aceea sărea de la 2% la 13%. Victoriile false au urcat la ei de la 33% la 40%. Miller și Hosanagar, Information Systems Research, 2025, 36(3):1691–1717 (am citit rezumatul și, pe secțiuni, o variantă de lucru din 2020): 2.270 de teste ale 242 de firme, pe altă platformă, unde se numărau mai ales cumpărături; niciun semn că oamenii s-ar opri așa.",
    signature: "„E în față! Oprește testul și mută tot bugetul.”",
    recognize:
      "Testul nu are dată de final sau s-a oprit într-o marți oarecare, fix după ce o variantă a luat-o înainte. Ori primești în fiecare seară o captură cu scorul. Ia două reclame identice, cu câte două comenzi pe zi fiecare: în vreuna din cele 14 seri, una pare să aibă dublu în 40% din cazuri; la sfârșit, doar în 1,5% (calculul nostru, de la zece comenzi în sus).",
    design:
      "Scrie înainte de start după câte zile sau la câte comenzi oprești testul, și alege săptămâni întregi, măcar două. Dacă o reclamă e în față după trei zile, n-o opri pe cealaltă. Te poți uita zilnic, dar nu hotărî înainte de data scrisă. Reclama care arde bani o oprești oricând, dar scrii „oprită de cost”, nu „a pierdut”. Dacă vrei voie să te oprești mai devreme, folosește avansul lui Evan Miller: la 50 de comenzi plănuite în total, câștigă doar varianta care ajunge cu 16 înaintea celeilalte; la 100, cu 23; la 200, cu 32. Dacă s-au strâns toate și niciuna n-a luat avansul, scrii „nu știm”. Merge la fel pentru două reclame pe care cheltui aceiași bani și pentru două pagini sau două subiecte de e-mail la care ajung cam tot atâția oameni. Săptămânile întregi sunt sfatul lui Kohavi și al colegilor (2009), fiindcă în weekend vin alți oameni; că sunt măcar două e prudența noastră.",
    refuse:
      "Nu opri testul în ziua convenabilă ca să arăți un procent frumos unui client sau unui partener. Nici nu-l prelungi până iese cum vrei.",
    limits:
      "Socoteala e sigură; cât de des se păcălesc așa firmele adevărate, nu. Două studii mari spun lucruri diferite: graba s-a văzut pe o platformă care avea și o variantă gratuită, la clicuri, nu și pe una plătită, la cumpărături. Nici acolo unde s-a văzut, paguba n-a fost de cinci ori mai mare: de la 33% la 40%. Avansul lui Miller merge când cumpără puțini dintre cei care vin, iar la comenzi puține prinde doar diferențe mari: la 50 de comenzi, o reclamă de două ori mai bună îl ia cam în două cazuri din trei (calculul nostru). Unele unelte noi au calcule făcute anume ca să te poți uita zilnic; la ele urmezi regula lor. Studiile sunt pe pagini de site, nu pe reclame.",
    tags: ["johari", "pekelis", "hosanagar", "peeking"],
    related: [
      "castigatori-intamplatori",
      "blestemul-castigatorului",
      "angajament-prealabil",
      "confirmare",
    ],
    protocols: [
      {
        cite: "Johari, Koomen, Pekelis & Walsh, Operations Research, 2022",
        n: "calcul, la teste cu 10.000 de vizitatori",
        result:
          "Cine verifică mereu și se oprește la primul rezultat sigur poate avea de cinci ori mai multe alarme false. Evan Miller a socotit 26,1% în loc de 5%.",
        status: "ține",
      },
      {
        cite: "Berman, Pekelis, Scott & Van den Bulte, 2018",
        n: "2.101 teste ale 916 conturi",
        result:
          "La cam 73% dintre cei cu testul aproape de pragul de 90%, atingerea lui grăbea oprirea: șansa din ziua aceea sărea de la 2% la 13%. Victoriile false au urcat la ei de la 33% la 40%.",
        status: "contestat",
      },
      {
        cite: "Miller & Hosanagar, Information Systems Research, 2025",
        n: "2.270 de teste ale 242 de firme",
        result:
          "Pe altă platformă, plătită, unde se numărau mai ales cumpărături, niciun semn că firmele și-ar opri testele la momentul convenabil.",
        status: "contestat",
      },
    ],
  },
  {
    id: "clicuri-amagitoare",
    domain: "strategie",
    node: "str",
    title: "Cine dă clic nu e neapărat cel care cumpără",
    kicker: "Wernerfelt et al., Marketing Science, 2025 · Lewis & Reiley, 2014",
    summary:
      "Pe Facebook și Instagram, când aceleași reclame au fost trimise spre oameni care dau clic, nu spre oameni care cumpără, un client nou a ieșit cam cu 31% mai scump. S-a încercat pe reclamele a peste 70.000 de firme. Iar la un lanț de magazine din SUA, 78% din vânzările aduse în plus de o reclamă pe internet au venit de la oameni care n-au apăsat niciodată pe ea; aproape toți au cumpărat din magazin. Deci reclama cu cele mai multe clicuri nu e neapărat cea care vinde.",
    mechanism:
      "Un clic costă o clipă, o cumpărătură costă bani. Unii apasă din curiozitate sau din greșeală. Alții văd reclama, nu apasă și cumpără mai târziu, din magazin. Iar platforma caută ce îi ceri: dacă îi ceri clicuri, găsește oameni care apasă ușor. E explicația probabilă: studiile au numărat ce au făcut oamenii, nu i-au întrebat de ce.",
    substrate:
      "Nu e un scaner. S-au numărat clicuri, vizite pe site și cumpărături adevărate, din magazine și de pe internet.",
    evidence:
      "Wernerfelt, Tuchman, Shapiro și Moakler, Marketing Science, 2025, 44(2):268–286 (am citit rezumatul și, pe secțiuni, o variantă de lucru din 2022; doi autori lucrau atunci la Meta): peste 70.000 de firme cu reclame pe Facebook și Instagram, făcute ca să aducă cumpărături. O mică parte din fiecare campanie a fost trimisă ca pentru clicuri, iar o parte dintre oameni n-au văzut reclama deloc, pentru comparație. La mijlocul listei, un client câștigat costa 38,16 dolari când se căutau cumpărători și ajungea la 49,93 când se căutau clicuri, adică +31%. Firmele mici pierdeau mai mult: în varianta din 2022, +37%, față de +19% la cele mari. Lewis și Reiley, Quantitative Marketing and Economics, 2014, 12(3):235–266 (am citit rezumatul și varianta din 2011; autorii lucrau la Yahoo!): 1,6 milioane de clienți ai unui lanț de magazine, împărțiți la întâmplare. Reclamele au crescut cumpărăturile cu 5%. 93% din plus a venit din magazine, iar 78% de la cei care n-au apăsat niciodată. Apăsaseră 7,2% dintre cei care văzuseră reclama. La cumpărăturile de pe internet însă, cine n-a apăsat n-a cumpărat mai mult. Dalessandro, Hook, Perlich și Provost, Big Data, 2015, 3(2):90–102 (am citit rezumatul; autorii lucrau la Dstillery, firmă care alege cui se arată reclamele): 58 de campanii reale; clicul nu era un semn bun pentru cumpărare, vizita pe site era. Johnson, Lewis și Nubbemeyer, lucrare din 2017, citită pe secțiuni (un autor lucra la Google): 432 de experimente în rețeaua de reclame Google; în campania din mijlocul listei, vizitele au crescut cu 17% și comenzile cu 8%, iar 10% mai mulți vizitatori însemnau doar 5–7% mai mulți cumpărători. Gordon, Moakler și Zettelmeyer, Marketing Science, 2023, 42(4):768–793 (am citit rezumatul și începutul variantei de lucru): 663 de experimente pe Facebook; tot la mijlocul listei, +29% la pagini văzute, +18% la adăugări în coș și pași asemănători, +5% la cumpărare. Crook și colab., KDD, 2009, citit pe secțiuni: pe un site Microsoft, pagina care arăta prețul, 149,95 dolari, a primit cu 64% mai puține clicuri pe linkurile de cumpărare; autorii spun că cele rămase erau ale unor oameni mult mai hotărâți, dar nu scriu dacă s-a vândut mai mult în total. Agarwal, Hosanagar și Smith, Journal of Marketing Research, 2011, 48(6):1057–1073 (am citit rezumatul): la reclamele din căutare ale unui magazin online, locurile de mai jos primeau mai puține clicuri, dar o parte mai mare dintre ele se terminau cu o comandă.",
    signature: "„Are clicuri ca lumea. De ce nu vinde?”",
    recognize:
      "Raportul se laudă cu clicuri ieftine și tace despre comenzi. Sau ce te face să apeși n-are legătură cu produsul: un concurs, o poză ciudată, o întrebare fără răspuns.",
    design:
      "Când pornești o campanie, cere-i platformei cumpărături, nu clicuri sau trafic. Pentru asta, site-ul trebuie să-i spună, cu acordul vizitatorului, când s-a făcut o comandă. Alege reclama după câte comenzi aduc aceiași bani, nu după cât costă un clic. Dacă ai prea puține comenzi, ia pasul cel mai apropiat de ele: adăugarea în coș, vizita pe pagina produsului, întrebarea de preț venită pe mesaj. Dar nu-l socoti comandă: 10% mai mulți vizitatori înseamnă cam 5–7% mai mulți cumpărători. Scrie prețul în reclamă și din primul răspuns la mesaje, ca să vină la tine cine își permite produsul; sfatul e al nostru, iar în spatele lui stă un singur test. Dacă ai și magazin, întreabă la casă de unde a aflat omul de tine.",
    refuse:
      "Nu strânge clicuri cu o momeală fără legătură cu produsul și nu i le arăta unui client drept vânzări.",
    limits:
      "Cine vinde doar pe internet poate avea mai multă încredere în clic. Partea cu 78% vine de la clienți vechi ai unui singur lanț din SUA, cu reclame de pe Yahoo!, din 2007; pe internet, cine n-a apăsat n-a cumpărat mai mult. Și acolo clicul conta: cei 7 din 100 care apăsaseră au adus 22% din plus. Clicul care se termină cu o comandă e un semn bun: în 998 de experimente pe platformele Meta, socoteala de după clic a așezat campaniile aproape în ordinea adevărată, deși era umflată (Gordon și colab., 2026). Testul cu 70.000 de firme e făcut împreună cu Meta, care vinde reclamele. Despre prețul arătat am găsit un singur test, la Microsoft.",
    tags: ["reiley", "wernerfelt", "dalessandro", "perlich"],
    related: ["vizualizari-nu-vanzari", "incrementalitate", "goodhart", "cere-pasul"],
    protocols: [
      {
        cite: "Wernerfelt, Tuchman, Shapiro & Moakler, Marketing Science, 2025",
        n: "peste 70.000 de firme cu reclame pe Facebook și Instagram",
        result:
          "Trimise spre oameni care dau clic, nu spre oameni care cumpără, aceleași reclame aduceau un client la 49,93 de dolari, nu la 38,16: cu 31% mai scump, la mijlocul listei. Firmele mici pierdeau mai mult.",
        status: "ține",
      },
      {
        cite: "Lewis & Reiley, Quantitative Marketing and Economics, 2014",
        n: "1,6 milioane de clienți ai unui lanț de magazine",
        result:
          "Reclamele au crescut cumpărăturile cu 5%. 78% din plus a venit de la oameni care n-au apăsat niciodată pe ele, iar 93% din magazine, nu de pe internet.",
        status: "ține",
      },
      {
        cite: "Johnson, Lewis & Nubbemeyer, 2017",
        n: "432 de experimente, 2,2 miliarde de observații",
        result:
          "În campania din mijlocul listei, vizitele au crescut cu 17% și comenzile cu 8%. 10% mai mulți vizitatori aduc doar 5–7% mai mulți cumpărători.",
        status: "ține",
      },
    ],
  },
  {
    id: "incrementalitate",
    domain: "strategie",
    node: "acc",
    title: "Platforma își trece în cont și oameni care cumpărau oricum",
    kicker: "Blake, Nosko & Tadelis, Econometrica, 2015 · Gordon et al., 2026",
    summary:
      "eBay a oprit reclamele care apăreau când cineva căuta chiar „eBay”, iar 99,5% dintre vizite au venit oricum, pe linkul gratuit. Au făcut la fel și opt mărci mici, care vând doar pe internet: la niciuna nu s-a văzut o schimbare sigură a vânzărilor. Contul de reclame îi trece însă și pe oamenii ăștia la reușite. Cât e umflată cifra depinde de loc: pe platformele Meta, la magazinele online, cam cu o cincime. Iar la un site american despre mașini, fără reclama pe numele lui s-au pierdut peste jumătate dintre vizitele care veneau din ea, deci acolo chiar conta.",
    mechanism:
      "Reclama ajunge des la oameni care erau deja pe drum: îți caută numele, te știu, au produsul în coș. Pe ei îi urmărește și reclama care se tot întoarce după ce ai intrat pe un site (retargeting). Platforma vede clicul, apoi comanda, și le leagă. N-are cum să vadă ce ar fi făcut omul fără reclamă. De aceea cifra e probabil cel mai umflată acolo unde omul te căuta deja.",
    substrate:
      "Nu e un scaner. S-au numărat clicuri, vizite, adăugări în coș și vânzări, cu reclama pornită pentru unii și oprită pentru alții.",
    evidence:
      "Blake, Nosko și Tadelis, Econometrica, 2015, 83(1):155–174, citit pe secțiuni, în varianta autorilor din 2014 (toți trei lucrau și la eBay). În martie 2012, eBay a oprit pe MSN și Yahoo! reclamele la căutările cu numele ei și le-a lăsat pe Google, pentru comparație: s-au pierdut 0,5% dintre vizite. Reclamele la celelalte căutări, oprite 60 de zile în cam 30% din SUA, aduceau doar 0,66% la vânzări, cu un interval de la −0,42% la +1,74%; ajutau la clienții noi și la cei care cumpărau rar. Socotit în felul obișnuit, fără experiment, câștigul la banii băgați ieșea de peste 4.100%; măsurat prin experiment, −63% (interval de la −124% la −3%). Beknazarova și colab., Journal of Business Research, 2026, 218:116485 (am citit rezumatul și pe cel al tezei din 2023; are o corectură din decembrie 2026, pe care n-am putut-o deschide): nouă experimente la opt mărci mici, care vând doar pe internet; au oprit reclamele la căutările cu numele lor și la niciuna nu s-a văzut o schimbare sigură a vânzărilor. Coviello, Gneezy și Goette, CESifo Working Paper 6684, 2017, citit pe secțiuni: Edmunds, un site american despre mașini, a oprit pe Yahoo și Bing reclamele la numele lui, în 105 zone din 210, vreo trei săptămâni; peste jumătate dintre vizitele aduse de reclamă s-au pierdut. Simonov, Nosko și Rao, Marketing Science, 2018, 37(2):200–215 (am citit rezumatul): mii de mărci pe Bing. Fără concurenți în jur, reclama la numele tău aduce 1–4% clicuri în plus; dacă ei licitează pe numele tău și tu nu, îți iau 18–42% dintre clicuri. Gordon, Moakler și Zettelmeyer, arXiv 2304.06828, varianta din aprilie 2026, citit pe secțiuni (un autor lucrează la Meta): 998 de experimente, cu 2.226 de rezultate numărate, de la pagini văzute la cumpărături. Ce se trecea în contul reclamei, în șapte zile după ultimul clic, era în medie de 1,33 ori mai mult decât adusese ea cu adevărat: de 1,2 ori la magazinele online, de 1,5 la restul comerțului, de 2 la turism. Ordinea campaniilor, de la cea mai bună la cea mai slabă, ieșea aproape la fel, dar la 12–20% dintre ele hotărârea ar fi fost alta. Gordon și colab., Marketing Science, 2019, 38(2):193–225, citit pe secțiuni: 15 experimente pe Facebook; la jumătate dintre ele, calculele făcute fără tragere la sorți greșeau efectul asupra cumpărăturilor de trei ori.",
    signature: "„Platforma zice că ne-a adus 20 de comenzi.”",
    recognize:
      "Cineva scrie „reclama a adus” și nu are niciun loc și nicio perioadă fără reclamă. Adună comenzile pe care și le trec în cont toate platformele: dacă ies mai multe decât ai vândut, aceeași comandă e numărată de mai multe ori.",
    design:
      "Scrie „platforma îi atribuie 20 de comenzi”, nu „a adus 20”, și pune alături totalul comenzilor din magazin. La reclama Google pe numele tău, caută-te întâi dintr-o fereastră privată: dacă apari primul și gratis, iar deasupra nu e niciun concurent, plătești probabil pentru oameni care veneau oricum. Ca să afli, trage la sorți opt săptămâni, patru cu ea și patru fără, și compară totalul comenzilor (numărul e al nostru). Dacă un concurent licitează pe numele tău, păstreaz-o. La celelalte reclame, fă ca eBay: trage la sorți câteva județe, oprește acolo reclama patru săptămâni și compară totalul lor cu al altora la fel de mari. La 200 de comenzi de fiecare parte vezi sigur doar un plus de la vreo 30% în sus (calculul nostru), deci un magazin mic află numai dacă efectul e mare. La e-mail, alege la întâmplare o parte din listă și nu-i scrie (la o listă mică, chiar jumătate), apoi compară cât cumpără unii și alții.",
    refuse:
      "Nu prezenta cifra platformei drept profit adus de reclamă unui client, unui partener sau unui investitor.",
    limits:
      "Cât din cifră e umflat depinde mult de firmă: aproape tot la căutarea „eBay”, sub jumătate la Edmunds, puțin la magazinele online de pe Meta. eBay e cunoscută de toată lumea, iar la mărcile mici comenzile sunt puține, deci „nicio schimbare sigură” nu înseamnă zero. Un magazin nou poate pierde comenzi dacă își oprește toată reclama: la 7.209 restaurante din SUA care au primit gratis trei luni de reclamă pe o platformă de recenzii, semnele de interes au crescut cu 7–19%, mai mult la cele independente (Dai, Kim și Luca, Marketing Science, 2023, rezumat). La Edmunds s-au numărat vizite, nu vânzări. S-a măsurat mai ales efectul pe termen scurt. Uneori cifra platformei e chiar prea mică, fiindcă nu vede cumpărăturile din magazin ale celor care n-au apăsat.",
    tags: [
      "incremental",
      "nosko",
      "simonov",
      "zettelmeyer",
      "coviello",
      "beknazarova",
      "retargeting",
    ],
    related: ["clicuri-amagitoare", "fluctuatii-saptamanale", "goodhart", "vizualizari-nu-vanzari"],
    protocols: [
      {
        cite: "Blake, Nosko & Tadelis, Econometrica, 2015",
        n: "cam 30% din traficul eBay din SUA, 60 de zile",
        result:
          "La căutarea „eBay”, fără reclamă, 99,5% dintre vizite au venit oricum. La celelalte căutări, reclamele aduceau 0,66% la vânzări, poate zero. Fără experiment păreau să câștige de peste 4.100%; cu experiment, −63%.",
        status: "ține",
      },
      {
        cite: "Gordon, Moakler & Zettelmeyer, arXiv, 2026",
        n: "998 de experimente cu reclame pe platformele Meta, 2.226 de rezultate numărate",
        result:
          "Ce trece platforma în contul reclamei, după ultimul clic, e în medie de 1,33 ori mai mult decât a adus ea cu adevărat; la magazinele online, de 1,2 ori. Ordinea campaniilor iese însă aproape la fel.",
        status: "mic",
      },
      {
        cite: "Beknazarova et al., JBR, 2026",
        n: "nouă experimente la opt mărci mici, care vând doar pe internet",
        result:
          "Au oprit reclamele la căutările cu numele lor și la niciuna nu s-a văzut o schimbare sigură a vânzărilor. Am citit doar rezumatul.",
        status: "mic",
      },
    ],
  },
  {
    id: "experimente-nereusite",
    domain: "strategie",
    node: "pfc",
    title: "Cele mai multe idei testate nu schimbă mai nimic",
    kicker: "Berman & Van den Bulte, Management Science, 2022 · Milkman et al., Nature, 2021",
    summary:
      "La Microsoft, doar una din trei idei testate a îmbunătățit lucrul pentru care fusese făcută, iar la alte firme mari reușesc și mai puține. La 252 de magazine online, jumătate dintre teste au schimbat numărul cumpărătorilor cu cel mult unul la o mie de vizitatori. Și nici specialiștii nu ghicesc dinainte: la un test uriaș despre mersul la sală, oamenii întrebați, printre ei 156 de profesori, au crezut că ideile vor ajuta de nouă ori mai mult decât au ajutat. Deci încearcă ieftin și nu te aștepta la salturi.",
    mechanism:
      "Autorii dau mai multe explicații și nu aleg între ele. Poate că paginile sunt deja destul de bune și rămâne puțin de câștigat. Poate că schimbările sunt prea mărunte. Sau pur și simplu nu știm dinainte ce îi pasă clientului. Toate sunt presupuneri: s-au numărat reușitele, nu cauzele.",
    substrate:
      "Nu e un scaner. S-au numărat, după firmă, clicuri, cumpărători, încasări sau vizite la sala de sport.",
    evidence:
      "Kohavi și colab., KDD, 2013, citit pe secțiuni: doar o treime dintre ideile testate la Microsoft au îmbunătățit măsura pentru care fuseseră făcute; articolul nu spune câte au fost. Kohavi, Deng și Vermeer, KDD, 2022, citit pe secțiuni: 15% la Bing, 10% la Booking, Google Ads și Netflix, 8% la căutarea Airbnb; sunt cifre spuse de oamenii firmelor, socotite fiecare în felul ei. Berman și Van den Bulte, Management Science, 2022: pe o platformă folosită de 1.349 de conturi, cam 70% din 4.964 de comparații nu schimbau nimic. Miller și Hosanagar, lucrare de lucru din 2020, citită pe secțiuni: 2.732 de teste ale 252 de magazine online, de la unele cu sub 100 de vizitatori pe zi la unele cu peste 100.000. La jumătate dintre teste, partea celor care cumpără s-a mișcat cu cel mult 0,1 puncte, în sus sau în jos; o cincime dintre teste au adunat 81% din toată mișcarea. Cel mai mult au mișcat reducerile de preț și schimbările de pe paginile cu lista de produse. Browne și Swarbrick Jones, Qubit, 2017, citit pe secțiuni (firma vindea teste): peste 6.700 de teste; 90% au avut un efect sub 1,2% asupra încasărilor pe vizitator, în plus sau în minus. Altă culoare: 0,0%. Alte butoane: −0,2%. Azevedo și colab., Journal of Political Economy, 2020, citit pe secțiuni în varianta din 2019: la 1.450 de teste de la Bing, cele mai bune 2% dintre idei au adus 74,8% din tot câștigul. Milkman și colab., Nature, 2021, 600:478–483, citit pe secțiuni: 30 de cercetători au făcut 54 de programe ca să aducă la sală 61.293 de abonați; 45% au crescut vizitele, cu 9–27%, dar numai 8% se mai simțeau după cele patru săptămâni. 301 oameni obișnuiți, 156 de profesori și 90 de specialiști au încercat să ghicească: părerile lor nu s-au potrivit cu ce a ieșit (r = 0,02), iar câștigul l-au crezut, în medie, de 9,1 ori mai mare. La alt test uriaș, despre vaccinare, cu 689.693 de oameni, nici specialiștii, nici ceilalți n-au nimerit mesajul câștigător (Milkman și colab., PNAS, 2022, rezumat).",
    signature: "„Eram sigur că asta o să meargă.”",
    recognize:
      "Toată lumea e convinsă înainte de test, iar planul se sprijină pe o singură idee. Sau cineva îți arată numai testele câștigate: la firmele mari, ele sunt minoritatea.",
    design:
      "Pregătește de la început trei sau patru idei ieftine, nu una scumpă, și socotește că cel mult una va merge. Probează fiecare idee în forma cea mai ieftină: întâi ca titlu de reclamă sau ca subiect de e-mail, abia apoi ca pagină nouă sau ca film. Fă ideile foarte diferite între ele, cu altă promisiune, altă ofertă sau altă poză, nu cu altă culoare de buton. Ține o listă cu toate testele, și cu cele pierdute. În planul de vânzări pune câteva procente în plus, nu zeci. Numărul de idei și lista sunt sfaturile noastre; cifrele din spatele lor sunt din studii.",
    refuse:
      "Nu promite unui client că îi dublezi vânzările din „optimizări” și nu-i arăta doar testele câștigate.",
    limits:
      "Procentele vin mai ales de la firme mari, cu pagini deja lucrate, și fiecare a numărat altfel. Între cele 252 de magazine erau și unele mici, dar n-am găsit cum le-a mers separat. Un magazin nou, cu o greșeală mare în pagină, poate câștiga mult mai mult din repararea ei; asta e o presupunere. Qubit vindea teste. La sala de sport au mers aproape jumătate dintre programe, deci cât de des reușești depinde și de idee, și de oameni. Nici părerile nu sunt mereu degeaba: în alt experiment, media multor specialiști a nimerit bine ce a ieșit (DellaVigna și Pope, 2018, rezumat). Un test pierdut poate însemna și că au fost prea puțini oameni ca să se vadă ceva.",
    tags: ["kohavi", "berman", "azevedo"],
    related: ["castigatori-intamplatori", "blestemul-castigatorului", "confirmare"],
    protocols: [
      {
        cite: "Berman & Van den Bulte, Management Science, 2022",
        n: "2.766 de teste pe site-uri, 4.964 de comparații",
        result:
          "Cam 70% dintre comparații nu schimbau nimic. Doar 20% au ieșit sigure, în bine sau în rău. S-au numărat clicuri, nu vânzări.",
        status: "ține",
      },
      {
        cite: "Miller & Hosanagar, lucrare de lucru, 2020",
        n: "2.732 de teste ale 252 de magazine online",
        result:
          "La jumătate dintre teste, numărul cumpărătorilor s-a schimbat cu cel mult unul la o mie de vizitatori, în plus sau în minus. O cincime dintre teste au adunat 81% din toată mișcarea.",
        status: "mic",
      },
      {
        cite: "Milkman et al., Nature, 2021",
        n: "61.293 de abonați la sală, 54 de programe; 547 de oameni care au încercat să ghicească",
        result:
          "45% dintre programe au crescut vizitele la sală, cu 9–27%. Nici profesorii, nici specialiștii n-au ghicit care. În medie, cei întrebați au crezut câștigul de 9,1 ori mai mare.",
        status: "mic",
      },
    ],
  },
  {
    id: "sortare-algoritmica",
    domain: "strategie",
    node: "acc",
    title: "În testul platformei, reclamele ajung adesea la alt fel de oameni",
    kicker: "Burtch et al., 2025 · Braun & Schwartz, Journal of Marketing, 2025",
    summary:
      "Când pui două reclame la întrecere pe Facebook, platforma nu le arată acelorași feluri de oameni: pe fiecare o duce la cei despre care crede că vor răspunde. La testele făcute ca să aducă comenzi sau înscrieri, chiar cu același public cerut și același buget, cam una din șapte trăsături comparate, cum sunt vârsta sau obiceiurile de pe platformă, diferea între cei care văzuseră o reclamă și cei care o văzuseră pe cealaltă. De aceea câștigătoarea poate avea alt public, nu neapărat un mesaj mai bun. Ca să alegi ce rulezi mai departe acolo, testul e potrivit. Ca să afli ce preferă oamenii, nu.",
    mechanism:
      "Platforma caută pentru fiecare reclamă oamenii care par cei mai dispuși să răspundă și nu se oprește în timpul testului. Dacă una prinde mai mult la tineri și alta la vârstnici, fiecare pleacă pe drumul ei. La sfârșit compari două reclame și două mulțimi de oameni deodată. Cercetătorii care lucrează la Meta spun că e făcut intenționat: testul arată cum va merge reclama în viața reală.",
    substrate:
      "Nu e un scaner. S-au comparat oamenii la care a ajuns fiecare reclamă: vârstă, sex, ce fac pe platformă și zeci de alte trăsături. Nu s-a numărat de câte ori s-ar fi schimbat câștigătoarea.",
    evidence:
      "Burtch, Moakler, Gordon, Zhang și Hill, arXiv 2508.21251, august 2025, citit pe secțiuni (patru dintre cei cinci autori sunt plătiți de Meta). La 181.890 de teste de pe platformele Meta, publicurile difereau în 22% dintre comparațiile de trăsături cu peste 0,2 abateri standard, pragul de la care diferența se ia de obicei în seamă. Aici intră însă și teste la care firma ceruse anume alt public, alt scop sau alt buget. La 46.912 teste cu același public, scop, buget și licitare, tot difereau: în 14,4% dintre comparații când scopul era o comandă, o înscriere sau alt pas făcut pe site, în 5% când reclama trebuia doar să fie văzută. În 3.204 teste în care un grup nu primea reclama deloc, doar în 0,16%. În 20 de teste făcute doar ca să fie văzute, cu o singură poză și cam o afișare de om, diferența aproape că nu s-a mai văzut; la fel într-un test făcut anume, cu aceleași zile și același loc de afișare. Braun și Schwartz, Journal of Marketing, 2025, 89(2):71–95 (am citit rezumatul și prezentarea de pe site-ul revistei): amestecul de public poate schimba mărimea și chiar direcția rezultatului; cine vrea doar să aleagă reclama pentru aceeași platformă poate folosi testul mai departe. Boegershausen, Cornil, Yi și Hardisty, International Journal of Research in Marketing, 2025, 42(3):886–903 (am citit rezumatul): din 133 de studii publicate, făcute cu testele unor platforme ca Facebook și Google, cele mai multe fuseseră prezentate greșit ca experimente adevărate.",
    signature: "„Oamenii preferă reclama cu câinele. Am testat pe Facebook.”",
    recognize:
      "Concluzia vorbește despre „oameni”, dar testul a fost pe o singură platformă. Deschide raportul și uită-te la vârsta și sexul celor la care a ajuns fiecare reclamă. Dacă diferă, ai comparat și publicuri. Dacă nu diferă, tot nu e sigur: celelalte trăsături nu ți se arată.",
    design:
      "Scrie „a mers mai bine pe Facebook, la publicul acesta”, nu „oamenii preferă”. Dacă reclama rămâne acolo, păstrează câștigătoarea. Dacă vrei să-i duci ideea pe pagina produsului, într-un e-mail sau într-o discuție de vânzare, testeaz-o din nou acolo. Pentru o comparație mai curată, autorii cer același scop (să ajungă la cât mai mulți oameni, nu clicuri sau vânzări), același buget, același public, aceleași zile și locul de afișare ales de tine, nu de platformă; schimbi doar reclama. Un asemenea test aduce probabil puține comenzi; noi l-am face doar când chiar vrei să afli de ce a mers. La e-mail e mai simplu: împarți tu lista în două, la întâmplare, deci diferența vine din mesaj ori din noroc.",
    refuse:
      "Nu prezenta câștigătoarea unei platforme drept studiu despre ce vor oamenii și nu scrie „preferată de clienți” pe baza ei.",
    limits:
      "S-a măsurat cât diferă publicurile, nu cât de des schimbă asta câștigătoarea. Cifrele mari sunt de la Meta, despre Meta; pe alte platforme poate fi altfel. Nici testul cu toate setările la fel nu e garantat curat, spun autorii, iar astfel de teste au fost puține. Testele cu un grup care nu vede reclama deloc n-au avut problema asta, dar ele răspund la altă întrebare: dacă reclama ajută, nu care reclamă e mai bună.",
    tags: ["burtch", "moakler", "boegershausen"],
    related: ["castigatori-intamplatori", "clicuri-amagitoare", "meniu-algoritmic", "text-mediu"],
    protocols: [
      {
        cite: "Burtch, Moakler, Gordon, Zhang & Hill, arXiv, 2025",
        n: "46.912 teste cu același public, scop și buget; 3.204 teste cu un grup fără reclamă",
        result:
          "Când scopul era o comandă sau o înscriere, publicurile tot difereau în 14,4% dintre comparațiile de trăsături; când reclama trebuia doar să fie văzută, în 5%. La testele cu un grup fără reclamă, în 0,16%.",
        status: "ține",
      },
      {
        cite: "Braun & Schwartz, Journal of Marketing, 2025",
        n: "nu e un experiment cu N citit aici. Analiză și un test pe teren; rezumatul nu spune câți oameni",
        result:
          "Amestecul de public poate schimba mărimea și chiar direcția rezultatului unui test de reclame.",
        status: "mic",
      },
      {
        cite: "Boegershausen, Cornil, Yi & Hardisty, IJRM, 2025",
        n: "133 de studii publicate",
        result:
          "Cele mai multe erau prezentate greșit ca experimente în care oamenii fuseseră împărțiți la întâmplare.",
        status: "mic",
      },
    ],
  },
  {
    id: "fluctuatii-saptamanale",
    domain: "strategie",
    node: "hip",
    title: "Creșterea de după o schimbare poate veni din altă parte",
    kicker: "Lewis, Rao & Reiley, WWW, 2011 · Barnett et al., 2005",
    summary:
      "În ziua unei reclame mari, căutările după marcă s-au dublat, dar s-au dublat și la cei cărora li se arătase altceva; reclama adusese doar vreo 5%. Cine compara numai înainte și după o lăuda de aproape 20 de ori prea mult. La fel se întâmplă după o săptămână foarte slabă: următoarea iese de obicei mai bună, chiar dacă nu schimbi nimic. Deci, dacă schimbi poza și săptămâna asta vinzi mai mult, încă nu știi dacă poza a făcut diferența.",
    mechanism:
      "Vânzările urcă și coboară singure: salarii, vreme, sărbători, noroc. Iar o schimbare o facem probabil mai ales când merge prost, adică tocmai înainte să crească oricum. La reclame se adaugă ceva: le vedem în zilele în care stăm mult pe internet, iar în zilele acelea facem mai mult din toate, și căutări, și înscrieri. Ultima parte s-a văzut în date.",
    substrate:
      "Nu e un scaner. S-au numărat căutări, pagini văzute, înscrieri și clicuri, la cei care au primit reclama și la cei care au primit altceva în locul ei.",
    evidence:
      "Lewis, Rao și Reiley, conferința WWW, 2011, p. 157–166, citit pe secțiuni (autorii lucrau la Yahoo!). O reclamă de o zi pe prima pagină Yahoo!; la 5% dintre browsere, alese la întâmplare, s-a arătat altceva. Efectul adevărat: +5,4% oameni care caută marca. Înainte și după: cam +100%. Cei care văzuseră reclama față de cei care nu o văzuseră: între +871% și +1.198%, pe 50 de milioane de oameni. În al doilea experiment, comparația înainte și după umfla efectul cu 350%. În al treilea, înscrierile la un concurent creșteau aproape la fel și la cei care nu văzuseră reclama. Blake, Nosko și Tadelis, Econometrica, 2015: când eBay a oprit o reclamă, clicurile păreau să scadă cu 5,6%; comparate cu un loc unde reclama mergea mai departe, cu 0,5%. Barnett, van der Pols și Dobson, International Journal of Epidemiology, 2005, 34(1):215–220 (am citit rezumatul): o valoare neobișnuit de mică sau de mare e urmată de obicei de una mai apropiată de medie, iar asta trebuie bănuită mereu. Calculul nostru, la un magazin cu 35 de comenzi pe săptămână, unde nu se schimbă nimic: după cea mai slabă săptămână din opt, următoarea e mai bună în 87% din cazuri, de obicei cu vreo 30%.",
    signature: "„De când am schimbat poza, vindem mai mult.”",
    recognize:
      "Două cifre din perioade diferite și un „de când am…” între ele. Întreabă ce s-a mai schimbat atunci: salariile, vremea, o sărbătoare, o reducere, alt buget. Și dacă schimbarea a venit după o perioadă proastă.",
    design:
      "Ca să afli dacă o schimbare a ajutat, compară în aceleași zile: jumătate dintre oameni primesc varianta veche, jumătate pe cea nouă. Nu compara luna asta cu luna trecută. La e-mail e simplu: împarți lista în două, la întâmplare. La pagina produsului îți trebuie o unealtă care împarte vizitatorii. Când nu se poate, cum e la un scenariu de vânzare la telefon sau la vitrina magazinului, trage la sorți săptămânile: patru cu varianta veche, patru cu cea nouă, apoi compară totalurile. Patru și patru e numărul nostru de lucru; la 35 de comenzi pe săptămână, vezi așa sigur abia un plus de vreo 40%. O singură săptămână nu spune mai nimic: la 35 de comenzi, iese cu cel puțin 20% peste sau sub cea dinainte în patru cazuri din zece, fără să fi schimbat ceva (calculele noastre).",
    refuse:
      "Nu arăta un „înainte și după” drept dovadă dacă în aceleași zile ai avut o reducere, o sărbătoare sau alt buget.",
    limits:
      "Experimentele au numărat căutări, înscrieri și clicuri, nu vânzări, și sunt vechi de peste zece ani. Uneori greșeala merge invers: la un lanț de magazine, cei mai activi pe internet cumpărau de obicei mai puțin de acolo, așa că reclama părea să strice, deși vindea (Lewis și Reiley, 2014). Un salt uriaș, de câteva ori peste orice altă săptămână, poate fi adevărat și fără comparație; e părerea noastră, nu din studii.",
    tags: ["reiley", "barnett", "dobson"],
    related: [
      "incrementalitate",
      "blestemul-castigatorului",
      "castigatori-intamplatori",
      "confirmare",
    ],
    protocols: [
      {
        cite: "Lewis, Rao & Reiley, WWW, 2011",
        n: "trei experimente; în primul, 50 de milioane de oameni comparați",
        result:
          "Efectul adevărat al reclamei: +5,4% la căutări. Înainte și după arăta cam +100%, iar comparația cu cei care n-au văzut-o, între +871% și +1.198%.",
        status: "ține",
      },
      {
        cite: "Barnett, van der Pols & Dobson, International Journal of Epidemiology, 2005",
        n: "nu e un experiment cu N citit aici. Articol despre metodă",
        result:
          "După o valoare neobișnuit de mare sau de mică, următoarea e de obicei mai aproape de medie. Arată ca o schimbare, dar nu e.",
        status: "ține",
      },
    ],
  },
];
