import type { Entry } from "@/lib/nous/types";

// E-mailuri, mesaje și postări: ce le face citite și urmate.
export const batchMessages: Entry[] = [
  {
    id: "newsletter-rar",
    domain: "strategie",
    node: "hpa",
    title: "E-mailul mai rar vinde azi puțin mai puțin, dar pierde mult mai puțini abonați",
    kicker: "Baek și colab., manuscris, 2026 · Damgaard & Gravert, 2018",
    summary:
      "La un magazin online mare, clienții care au primit oferte pe e-mail la două zile, nu zilnic, au cumpărat ceva mai puțin cât a ținut testul, dar s-au dezabonat de peste două ori mai rar. Cine se dezabonează cumpără apoi mult mai puțin, deci vânzarea de azi se poate plăti mai târziu. Nici prea rar nu e bine: un alt studiu socotește pierderi și când scrii prea puțin. Numărul potrivit îl afli doar pe lista ta.",
    mechanism:
      "Fiecare e-mail îi amintește cuiva să cumpere și îl sâcâie pe altcineva. Vânzarea se vede în aceeași zi, sâcâiala abia când omul pleacă din listă. De aceea pare mereu că mai merită unul. E o explicație probabilă: supărarea nu s-a măsurat direct, cercetătorii au dedus-o din dezabonări.",
    substrate:
      "Nu e un scaner. S-au numărat dezabonări, cumpărături și bani cheltuiți de clienți adevărați.",
    evidence:
      "Baek, Chen, Ma și Mitrofanov, manuscris din 2026, citit: 603.153 de clienți ai unui magazin online mare din America de Nord, trași la sorți timp de o săptămână, în octombrie 2024, să primească un cupon pe e-mail în fiecare zi sau o dată la două zile. La cei cărora li s-a scris mai rar, dezabonările au fost cu 59,2% mai puține (p < 0,01), banii încasați pe zi cu 7,6% mai puțini, iar șansa de a cumpăra într-o zi cu 4,8% mai mică (ambele, p < 0,05). În cifre absolute, într-o săptămână pleacă doar câțiva oameni dintr-o mie. Pe datele unui an întreg, de la vreo 200.000 de clienți, autorii socotesc că cine se dezabonează cheltuie apoi cu 36% mai puțin pe lună. Damgaard și Gravert, Journal of Public Economics, 2018, 157:15–26, citit în varianta de lucru: 43.489 de donatori din Danemarca. Când e-mailul spunea că în următoarele trei luni mai vine doar unul, s-au dezabonat 0,30%; când spunea că vine cam unul pe lună, 0,49% (p = 0,01). Donațiile n-au diferit. Zhang, Kumar și Cosguner, Journal of Marketing Research, 2017, 54:851–866 (am citit rezumatul), pe datele unui magazin american pentru casă: după modelul lor, numărul cel mai bun era șapte e-mailuri; cu patru, câștigul adus în timp de un client ar scădea cu 32%, iar cu zece, cu 16%. Rezumatul nu spune în cât timp se trimit cele șapte.",
    signature: "„Iar un e-mail de la ei. Gata, mă dezabonez.”",
    recognize:
      "Pune pe aceeași foaie, pe zile, e-mailurile trimise, vânzările și dezabonările. Dacă vânzările sar în ziua trimiterii, iar lista se subțiază de la o lună la alta, cheltui clienții de mâine.",
    design:
      "Împarte lista în două, la întâmplare, pentru patru săptămâni: o jumătate primește în ritmul de acum, cealaltă de două ori mai rar. Compară banii pe abonat și dezabonările. Dacă urmează o perioadă mai liniștită, spune-o chiar în e-mail: „Până în martie îți mai scriem o singură dată.” În Danemarca, o propoziție de felul ăsta a scăzut dezabonările cu 39% față de „îți scriem cam o dată pe lună”. La SMS, la WhatsApp și la notificări pornește și mai rar: ele îl întrerup pe om. Pentru ele n-am găsit cifre la fel de bune, deci partea asta e părerea noastră.",
    refuse:
      "Nu trimite oferte pe e-mail sau SMS cui n-a spus „da” dinainte și pune în fiecare mesaj o ieșire simplă și gratuită: Legea 506/2004, art. 12. Unui client care a cumpărat îi poți scrie pe e-mail despre produse asemănătoare, dacă poate refuza ușor de la început și la fiecare mesaj. Solicitarea persistentă și nedorită, prin telefon sau e-mail, e practică agresivă: Legea 363/2007, anexa 1, punctul 3.",
    limits:
      "Testul mare e un manuscris, nu un articol publicat. A durat o săptămână, la un singur magazin, cu un cupon pe zi. La tine ritmul de plecare e probabil altul. Ce se întâmplă pe termen lung e socotit, nu testat, iar dezabonarea poate fi și semnul că omul plecase deja, spun chiar autorii. Studiul din 2017 e un model făcut pe date, nu o tragere la sorți.",
    tags: ["newsletter", "emailuri", "dezabonare", "dezabonari", "baek", "cosguner", "damgaard"],
    related: ["saturatia-reclamei", "reactanta", "goodhart", "reamintirile"],
    protocols: [
      {
        cite: "Baek, Chen, Ma & Mitrofanov, manuscris, 2026",
        n: "603.153 de clienți trași la sorți, o săptămână",
        result:
          "Ofertă la două zile față de zilnic: dezabonări cu 59,2% mai puține, bani pe zi cu 7,6% mai puțini, șansa de cumpărare cu 4,8% mai mică.",
        status: "mic",
      },
      {
        cite: "Damgaard & Gravert, J. Public Economics, 2018",
        n: "17.391 și 43.489 de donatori din Danemarca, două experimente",
        result:
          "Când e-mailul anunța mesaje mai rare, s-au dezabonat 0,30% față de 0,49% (p = 0,01). Donațiile n-au diferit.",
        status: "mic",
      },
      {
        cite: "Zhang, Kumar & Cosguner, JMR, 2017",
        n: "nu e un experiment cu N citit aici. Rezumatul nu spune câți clienți",
        result:
          "Un model pe datele unui magazin american: cel mai bine ies șapte e-mailuri. Cu patru, câștigul pe client scade cu 32%, cu zece, cu 16%.",
        status: "mic",
      },
    ],
  },
  {
    id: "reamintirile",
    domain: "strategie",
    node: "hip",
    title: "O reamintire aduce câțiva oameni în plus și pierde câțiva abonați",
    kicker: "Milkman et al., PNAS, 2022 · Damgaard & Gravert, 2018",
    summary:
      "La aproape 700.000 de clienți ai unor farmacii americane, un SMS care le amintea de vaccin a adus cam doi oameni în plus la fiecare sută. La programările la medic, câștigul a fost mai mare: au venit 79 din o sută, față de 68 fără mesaj. Reamintirea are și un preț: la o organizație de caritate din Danemarca, al doilea e-mail a adus câteva donații în plus, dar dezabonările au urcat de la 2,1% la 3,7%.",
    mechanism:
      "Mulți voiau deja să facă lucrul și l-au uitat printre altele. Mesajul li-l pune din nou în față. De aceea ajută probabil la ce e deja început, cum e o programare, și mai puțin la ce omul nu vrea. Pe cel care nu vrea, al doilea mesaj îl poate împinge doar afară din listă.",
    substrate:
      "Nu e un scaner. S-au numărat vaccinuri făcute, programări respectate, donații și dezabonări.",
    evidence:
      "Milkman și colab., PNAS, 2022, 119:e2115126119 (am citit rezumatul): 689.693 de clienți ai farmaciilor Walmart, trași la sorți între 22 de SMS-uri diferite și niciun mesaj. În trei luni, vaccinarea a crescut cu 2,0 puncte, adică cu 6,8%. Cele mai bune mesaje au venit în zile diferite, nu o singură dată, și spuneau că vaccinul te așteaptă. La alt lanț de farmacii, pentru vaccinul împotriva COVID-19, +1,05 puncte (Milkman și colab., Nature, 2024, rezumat). Gurol-Urganci și colab., Cochrane, 2013 (am citit rezumatul): opt teste la medic, 6.615 oameni; au venit 78,6% dintre cei cu SMS și 67,8% dintre cei fără (de 1,14 ori mai mulți [1,03; 1,26]), la fel de bine ca după un telefon. La economisit, efectul aproape dispare: la aproape două milioane de clienți ai unei bănci, e-mailurile au ridicat cu 0,05 puncte șansa ca omul să pună bani deoparte (Milkman și colab., PNAS Nexus, 2025, rezumat). Costul: Damgaard și Gravert, Journal of Public Economics, 2018, 157:15–26, citit în varianta de lucru. La 17.391 de donatori, al doilea e-mail, după o săptămână, a ridicat donatorii de la 0,35% la 0,53% (p = 0,066, la limită) și dezabonările de la 2,1% la 3,7% (p < 0,001). La cumpărături: e-mailurile automate către cei plecați de pe site fără să cumpere au crescut vânzările online ale unui comerciant care are și magazine (Goić, Rojas și Saavedra, Journal of Interactive Marketing, 2021, rezumat).",
    signature: "„Bine că mi-ați scris, uitasem.”",
    recognize:
      "E o reamintire dacă omul a început sau a promis ceva: o programare, o plată, un colet de ridicat, un coș plin. Dacă n-a început nimic, e o reclamă care se dă drept reamintire.",
    design:
      "La o programare, trimite un SMS cu o zi înainte și lasă o ieșire: „Mâine la 10 vă așteptăm la tuns. Nu mai puteți? Răspundeți NU și eliberăm locul.” La un coș părăsit, trimite un e-mail cu produsul și cu răspunsul la ce l-a putut opri: livrarea, mărimea, returul. A doua reamintire încearc-o doar pe jumătate din listă și numără tot: în Danemarca, la fiecare donație în plus au plecat vreo opt oameni, după socoteala noastră. Ieșirea cu „NU” și ce pui în e-mail sunt tot sfatul nostru, nu rezultatul studiilor.",
    refuse:
      "Nu numi „reamintire” o ofertă și nu scrie „ai uitat ceva în coș” cui n-a pus nimic. Mesajul comercial trebuie să se vadă că e comercial: Legea 365/2002, art. 6. Insistența nedorită e practică agresivă: Legea 363/2007, anexa 1, punctul 3.",
    limits:
      "Testele mari sunt despre vaccinuri, în SUA, nu despre cumpărături. Un câștig de doi la sută se vede doar pe liste mari. Dezabonările le-am găsit numărate doar la organizația din Danemarca, iar plusul ei de donații e la limita întâmplării. La clinici, cercetătorii numesc dovezile slabe spre moderate.",
    tags: ["reamintire", "reminder", "milkman", "gravert", "damgaard", "gurol"],
    related: ["intentii-implementare", "modelul-fogg", "newsletter-rar", "retur-usor"],
    protocols: [
      {
        cite: "Milkman et al., PNAS, 2022",
        n: "689.693 de clienți ai unor farmacii, 22 de mesaje diferite",
        result:
          "SMS-ul de reamintire a crescut vaccinarea cu 2,0 puncte, adică cu 6,8%, în trei luni.",
        status: "ține",
      },
      {
        cite: "Gurol-Urganci et al., Cochrane, 2013",
        n: "opt teste, 6.615 oameni",
        result:
          "La programările la medic au venit 78,6% dintre cei cu SMS și 67,8% dintre cei fără: de 1,14 ori mai mulți, interval 1,03–1,26.",
        status: "ține",
      },
      {
        cite: "Damgaard & Gravert, J. Public Economics, 2018",
        n: "17.391 și 43.489 de donatori din Danemarca, două experimente",
        result:
          "Al doilea e-mail a ridicat donatorii de la 0,35% la 0,53% (p = 0,066) și dezabonările de la 2,1% la 3,7% (p < 0,001).",
        status: "mic",
      },
    ],
  },
  {
    id: "pus-deoparte",
    domain: "strategie",
    node: "dmn",
    title: "„E pus deoparte pentru tine” adaugă puțin la o reamintire simplă",
    kicker: "Buttenheim et al., JAMA Network Open, 2022 · Saccardo et al., 2024",
    summary:
      "SMS-ul „un vaccin a fost rezervat pentru tine” a adus ceva mai mulți oameni decât „vaccinuri vor fi disponibile”, dar diferența e atât de mică încât poate fi întâmplare. Într-un test mult mai mare, „cere-ți doza ta” a adus cam opt oameni în plus la o mie. Cuvintele care fac lucrul al tău par să ajute puțin. Reamintirea în sine contează cel puțin la fel de mult.",
    mechanism:
      "Ce pare deja al tău e mai greu de lăsat să se piardă. Sau poate cuvintele arată doar că cineva te așteaptă, deci e firesc să vii. Ce au simțit oamenii nu s-a măsurat în testele acestea, deci amândouă sunt bănuieli.",
    substrate:
      "Nu e un scaner. S-au numărat vaccinuri făcute și răspunsuri la SMS. Nu s-a vândut nimic.",
    evidence:
      "Buttenheim și colab., JAMA Network Open, 2022, 5:e2143388, citit: 11.188 de pacienți americani cu programare la medic, trași la sorți. „Rezervat pentru tine” față de „vor fi disponibile”: +1,4 puncte (p = 0,31). Față de niciun mesaj: +3,3 puncte (p = 0,004). La SMS-ul cu „rezervat” au răspuns „da” 31,5%, la celălalt 26,5%. Saccardo și colab., Nature Human Behaviour, 2024, 8:878–890, citit: 314.824 de pacienți din California. Mesajele cu „cere-ți doza” au adus cu 0,78 puncte mai multe vaccinuri decât celelalte reamintiri cu link [0,48; 1,07]; fără mesaj se vaccinau 12,39%. Comparația aceasta n-a fost anunțată dinainte, scriu autorii, deci e doar un indiciu. Tot acolo, linkul direct la locul programării a bătut linkul spre o pagină generală cu 0,5 puncte (p = 0,043). Patel și colab., American Journal of Health Promotion, 2023, citit: 74.811 pacienți, 19 mesaje. Cel mai bun spunea „rezervat pentru tine” (+3,1 puncte față de niciun mesaj), dar când s-a căutat dacă tocmai cuvintele acestea fac diferența, un calcul a dat p = 0,12 și altul p = 0,04.",
    signature: "„Dacă mi l-au pus deoparte, trec să-l iau.”",
    recognize:
      "Caută „al tău”, „rezervat”, „pus deoparte”, „te așteaptă”. Apoi întreabă: există ceva cu numele omului pe el? Dacă nu, sunt doar vorbe.",
    design:
      "Spune-o când e adevărat. Într-un SMS: „Comanda ta a ajuns și te așteaptă până sâmbătă.” Într-un mesaj privat: „Ți-am pus deoparte mărimea 40, până vineri la 18.” Pune termenul adevărat și un link direct la produs sau la programare, nu la prima pagină. Nu aștepta minuni de la formulare: compar-o cu un mesaj simplu, pe două jumătăți din listă. Exemplele cu magazinul sunt ale noastre; s-au testat doar vaccinuri.",
    refuse:
      "Nu scrie „rezervat pentru tine” când toți primesc același mesaj și raftul e plin. Afirmația falsă că un produs va fi disponibil doar foarte puțin timp e interzisă în orice situație: Legea 363/2007, anexa 1, practici înșelătoare, punctul 7.",
    limits:
      "Toate testele sunt despre vaccinuri, în SUA, la oameni care aveau deja un medic. Câștigul adus de cuvinte e sub un punct și jumătate, iar în testul făcut anume pentru ele poate fi și întâmplare. Într-un alt test, pe un stat american întreg, SMS-urile n-au schimbat nimic, scriu Saccardo și colab. Că ar merge la un magazin e presupunerea noastră.",
    tags: ["buttenheim", "saccardo", "patel", "reamintire"],
    related: ["reamintirile", "scarcitate", "aversiune-pierdere", "termen-limita"],
    protocols: [
      {
        cite: "Buttenheim et al., JAMA Network Open, 2022",
        n: "11.188 de pacienți trași la sorți",
        result:
          "„Rezervat pentru tine” față de „vor fi disponibile”: +1,4 puncte, p = 0,31. Față de niciun mesaj: +3,3 puncte, p = 0,004.",
        status: "mic",
      },
      {
        cite: "Saccardo et al., Nature Human Behaviour, 2024",
        n: "314.824 de pacienți, 14 mesaje diferite",
        result:
          "Mesajele cu „cere-ți doza” au adus cu 0,78 puncte mai multe vaccinuri decât celelalte reamintiri cu link, interval 0,48–1,07.",
        status: "mic",
      },
      {
        cite: "Patel et al., Am. J. Health Promotion, 2023",
        n: "74.811 pacienți, 19 mesaje",
        result:
          "Cel mai bun mesaj spunea „rezervat pentru tine”: +3,1 puncte față de niciun mesaj. Că tocmai cuvintele au făcut diferența nu e sigur (p = 0,12 și p = 0,04).",
        status: "mic",
      },
    ],
  },
  {
    id: "prenume-lipit",
    domain: "strategie",
    node: "dmn",
    title: "Prenumele în subiectul e-mailului a mers într-un studiu, apoi n-a mai mers",
    kicker: "Sahni, Wheeler & Chintagunta, 2018 · Defau & Zauner, 2023",
    summary:
      "Într-un studiu american, e-mailurile cu prenumele în subiect au fost deschise mai des, dar când o echipă din Austria a încercat același lucru, n-a ieșit nicio diferență. În studiul american au scăzut și dezabonările. În schimb, la austrieci, „domnule” sau „doamnă” și numele de familie au adus ceva mai multe deschideri, la niște politicieni. Numele e un lucru de probat, nu o rețetă.",
    mechanism:
      "Numele tău îți sare în ochi și poate câștiga o clipă de atenție. Autorii primului studiu cred că omul citește apoi mai atent și restul. Când toți fac la fel, trucul probabil se tocește; așa își explică rezultatul echipa din Austria, dar n-a putut verifica.",
    substrate:
      "Nu e un scaner. S-au numărat e-mailuri deschise, clicuri, posibili clienți câștigați și dezabonări, nu vânzări.",
    evidence:
      "Sahni, Wheeler și Chintagunta, Marketing Science, 2018, 37:236–258 (am citit rezumatul și prezentarea universității): e-mailuri trimise la milioane de oameni, cu trei organizații, o firmă care pregătește pentru examene, un magazin online uriaș din America de Sud și o universitate. La prima, cu numele în subiect au deschis 10,80%, față de 9,05%. Posibilii clienți au crescut de la 0,39% la 0,51%, iar dezabonările au scăzut de la 1,2% la 1,0%. Defau și Zauner, Marketing Letters, 2023, 34:727–733, citit: la 3.521 de studenți au deschis 56,9% cu prenume și 58,5% fără (p = 0,33), iar clicurile au fost la fel, 4,5%. În alt test, cu 3.700 de politicieni locali, „domnule” sau „doamnă” și numele de familie au ridicat deschiderile de la 34,7% la 38,8% (p = 0,01); clicurile n-au crescut sigur (4,3% și 4,9%, p = 0,37). La invitațiile la chestionare, tonul mai personal ajută puțin: 12 teste cu 48.910 oameni, șanse de răspuns de 1,24 ori mai mari [1,17; 1,32] (Edwards și colab., Cochrane, 2023, citit pe secțiuni).",
    signature: "„Scrie numele meu, dar e trimis la toată lumea.”",
    recognize: "Citește subiectul fără nume. Dacă nu mai spune nimic, numele era singura momeală.",
    design:
      "Scrie întâi un subiect bun fără nume: ce e înăuntru și pentru cine. Apoi pune numele la jumătate din listă și uită-te la comenzi și la dezabonări, nu doar la câți au deschis. Într-un mesaj privat, unde chiar îi scrii unui om anume, spune-i pe nume și pomenește ce a întrebat: „Bună, Ana! Ai întrebat de rochia verde, mărimea M.” Partea cu mesajul privat e sfatul nostru, nu s-a testat aici.",
    refuse:
      "Nu folosi numele ca să pari un prieten și nu ascunde cine scrie: e-mailul comercial care ascunde identitatea celui care îl trimite e interzis (Legea 506/2004, art. 12). Nu pune în subiect ce știi despre boala, datoriile sau copiii omului.",
    limits:
      "Studiile diferă prin țară, limbă, public și ani: datele primului sunt din 2014, scriu Defau și Zauner. Testul din Austria e mult mai mic, deci un câștig mic i-ar fi putut scăpa. Studenții primeau e-mailul de la un club pe care îl știau; niciun test din Austria nu vindea ceva. Mai multe deschideri nu înseamnă mai multe comenzi.",
    tags: ["prenume", "personalizare", "sahni", "defau", "zauner"],
    related: ["auto-referinta", "titlu-simplu", "newsletter-rar", "cunoastere-persuasiunii"],
    protocols: [
      {
        cite: "Sahni, Wheeler & Chintagunta, Marketing Science, 2018",
        n: "milioane de oameni, trei organizații; rezumatul nu dă numărul exact",
        result:
          "Numele în subiect: deschideri 10,80% față de 9,05%, posibili clienți 0,51% față de 0,39%, dezabonări 1,0% față de 1,2%.",
        status: "contestat",
      },
      {
        cite: "Defau & Zauner, Marketing Letters, 2023",
        n: "3.521 de studenți și 3.700 de politicieni locali",
        result:
          "Prenumele n-a ajutat: 56,9% față de 58,5% deschideri (p = 0,33). „Domnule” și numele de familie, da: 38,8% față de 34,7% (p = 0,01).",
        status: "contestat",
      },
    ],
  },
  {
    id: "taie-randuri",
    domain: "strategie",
    node: "pfc",
    title: "Când ceri puțin, răspund mai mulți; ajută și mesajul scurt",
    kicker: "Edwards et al., Cochrane, 2023 · Rogers & Lasky-Fink, 2020",
    summary:
      "Chestionarele mai scurte se completează mai des, arată zeci de teste cu peste 90.000 de oameni. Și textul scurt pare să ajute: un e-mail tăiat de la 127 de cuvinte la 49 a adus aproape de două ori mai mulți oameni într-un chestionar, 4,8% față de 2,7%. Întrebați dinainte, doi din trei oameni pariaseră pe e-mailul lung.",
    mechanism:
      "Omul ocupat se uită o clipă și hotărăște dacă are timp. Un text lung pare muncă, iar cererea se pierde în el. E o explicație probabilă; testul arată doar că varianta scurtă a mers mai bine.",
    substrate:
      "Nu e un scaner. S-au numărat clicuri spre un chestionar și chestionare completate. Nu s-a vândut nimic.",
    evidence:
      "Rogers și Lasky-Fink, Boston Globe, 19 decembrie 2020, articolul autorilor, citit; n-am găsit testul publicat într-o revistă științifică. 7.002 conducători de școli din SUA, trași la sorți: e-mailul de 49 de cuvinte era cel de 127, fără cinci propoziții din mijloc. Au intrat în chestionar 4,8% față de 2,7%. Din 148 de oameni întrebați dinainte, 67% au crezut că va merge mai bine cel lung. Tot acolo, firma la care lucrau amândoi autorii a trimis unui număr de 22.694 de părinți aceleași două propoziții, într-un singur SMS sau în două; în două, au răspuns cu 15% mai mulți. Edwards și colab., Cochrane, 2023, citit pe secțiuni. Chestionarele mai scurte: șanse de răspuns de 1,51 ori mai mari pe internet [1,06; 2,16], din 5 teste cu 12.325 de oameni, și de 1,58 ori pe hârtie [1,40; 1,78], din 72 de teste cu 84.954 de oameni. Un e-mail scurt față de unul amănunțit: șanse de 3,26 ori mai mari [1,79; 5,94], dar dintr-un singur test, cu 1.250 de oameni; la scrisorile pe hârtie, un test cu 500 de oameni n-a găsit nicio diferență. Un termen de răspuns a ajutat puțin (1,18 [1,03; 1,34], un test).",
    signature: "„E lung, îl citesc mai târziu.” Și nu-l mai citește.",
    recognize:
      "Numără cuvintele până la cerere. Dacă omul trebuie să dea cu degetul ca s-o găsească, e prea jos. Numără și cererile: la trei deodată nu știi la care aștepți răspuns.",
    design:
      "Scrie mesajul, apoi taie tot ce nu-l ajută pe om să răspundă. Pornește de la sub 50 de cuvinte și o singură cerere, pusă sus: „Ana, a mers crema? Răspunde cu o notă de la 1 la 10.” Pe WhatsApp, împarte textul în două mesaje scurte. Într-o reclamă care cere ceva, la fel: un pas, spus în primul rând. Pragul de 50, cererea unică și reclama sunt ideile noastre; studiile au testat lungimea, nu numărul de cereri.",
    refuse:
      "Nu scurta tăind tocmai ce îl costă pe om: prețul întreg, cât ține abonamentul, condiția. Informația importantă ascunsă sau spusă neclar e omisiune înșelătoare: Legea 363/2007, art. 7.",
    limits:
      "Se cerea completarea unui chestionar, nu o cumpărătură. Testul cu cele 49 de cuvinte e povestit de autori într-un ziar, iar testul cu SMS-uri l-a făcut firma la care lucrau. Despre lungimea textului sunt deci puține teste; despre lungimea chestionarului, multe. La titluri nu e la fel: în mii de teste, titlurile mai lungi n-au mers mai prost. La o hotărâre scumpă omul vrea amănunte; pune-le pe pagină, nu în mesaj.",
    tags: ["lasky", "edwards", "chestionar", "sondaj", "concizie"],
    related: ["frictiune", "incarcare-cognitiva", "cere-pasul", "titlu-simplu"],
    protocols: [
      {
        cite: "Edwards et al., Cochrane, 2023",
        n: "12.325 de oameni pe internet și 84.954 pe hârtie, la chestionarele mai scurte",
        result:
          "Chestionarul mai scurt a avut șanse de răspuns de 1,51 ori mai mari pe internet, interval 1,06–2,16, și de 1,58 ori pe hârtie, interval 1,40–1,78.",
        status: "ține",
      },
      {
        cite: "Rogers & Lasky-Fink, Boston Globe, 2020",
        n: "7.002 conducători de școli din SUA",
        result: "E-mail de 49 de cuvinte față de 127: 4,8% față de 2,7% au intrat în chestionar.",
        status: "mic",
      },
    ],
  },
  {
    id: "titlu-simplu",
    domain: "strategie",
    node: "pfc",
    title: "Titlurile cu cuvinte simple au fost deschise ceva mai des",
    kicker: "Shulman, Markowitz & Rogers, Science Advances, 2024",
    summary:
      "În peste 30.000 de teste făcute de două site-uri de știri, titlurile cu cuvinte obișnuite au strâns ceva mai multe clicuri decât cele complicate. Câștigul e foarte mic, dar a apărut la amândouă. Ziariștii puși să ghicească titlul câștigător au nimerit cât la aruncarea banului. La strângerea de bani s-a văzut invers: textele mai complicate au adunat mai mult, dar acolo nu a fost un test.",
    mechanism:
      "Într-o listă plină, omul trece probabil peste ce pare greu și se oprește la ce înțelege dintr-o privire. Într-un experiment al aceleiași echipe, oamenii au recunoscut apoi mai bine titlurile simple, semn că le citiseră mai atent. Cei care scriu de meserie nu fac așa: citesc altfel decât publicul.",
    substrate:
      "Nu e un scaner. S-au numărat clicuri pe titluri. Nu știm dacă omul a citit până la capăt sau a cumpărat ceva.",
    evidence:
      "Science Advances, 2024, 10:eadn2555, citit. The Washington Post: 7.371 de teste cu 19.926 de titluri, 2021–2022. Upworthy: 22.664 de teste cu 105.551 de titluri, 2013–2015. Aceeași știre primea titluri diferite, arătate unor cititori diferiți. Legătura dintre cât de simplu era titlul și câte clicuri a strâns, unde 0 e nimic și 1 e totul: 0,055 la primul și 0,022 la al doilea. Au ajutat cuvintele des folosite și textul ușor de citit. Lungimea n-a stricat: la primul n-a contat, la al doilea titlurile mai lungi au mers chiar mai bine. Într-un experiment cu 524 de oameni, titlul a fost ales de 34,8% când era scris simplu și de 22,2% când era scris complicat. Pe aceeași arhivă Upworthy, altă echipă (Gligorić și colab., PLOS ONE, 2023, citit pe secțiuni) n-a găsit nicio legătură sigură cu ușurința la citit, dar a găsit un câștig la titlurile mai lungi. Markowitz și Shulman, PNAS, 2021, 118:e2026045118 (am citit rezumatul), pe 12 seturi de date cu peste un milion de texte: cuvintele simple au mers cu mai multă atenție și mai multe reacții, iar la strângeri de fonduri și la cereri de finanțare textele complicate au primit mai mulți bani. E o legătură, nu o cauză.",
    signature: "„N-am înțeles din titlu despre ce e. Am trecut mai departe.”",
    recognize:
      "Citește titlul cu voce tare cuiva care nu e din domeniu. Dacă întreabă „adică?”, e prea complicat.",
    design:
      "Înlocuiește cuvântul rar cu cel pe care îl spune clientul: „Cum scapi de mucegaiul din baie”, nu „Soluții de igienizare a suprafețelor”. Încearcă la fel la subiectul e-mailului, la titlul reclamei și la coperta clipului; acolo e presupunerea noastră, fiindcă s-au testat doar titluri de știri. Nu scurta cu orice preț: contează să fie ușor, nu mic. Scrie două variante care spun același lucru și arată-le în aceleași zile, nu te lua după gustul celui care le-a scris.",
    refuse:
      "Nu simplifica până devine fals. „Vindecă”, „garantat” sau „gratuit” sunt simple și pot fi minciuni.",
    limits:
      "Efectul e atât de mic încât titlul simplu pierde și el de multe ori. Clicul nu e vânzare. Sunt titluri în engleză, pe două site-uri de știri din SUA, iar a doua echipă, pe o parte din aceleași date, n-a regăsit partea cu ușurința la citit.",
    tags: ["titluri", "headline", "shulman", "markowitz", "upworthy"],
    related: ["fluenta-adevar", "gol-curiozitate", "jargon", "o-privire"],
    protocols: [
      {
        cite: "Shulman, Markowitz & Rogers, Science Advances, 2024",
        n: "30.035 de teste cu 125.477 de titluri, două site-uri de știri",
        result:
          "Titlurile mai simple au strâns ceva mai multe clicuri. Legătura e foarte slabă: 0,055 la The Washington Post și 0,022 la Upworthy.",
        status: "mic",
      },
      {
        cite: "Markowitz & Shulman, PNAS, 2021",
        n: "12 seturi de date, 1.064.533 de texte",
        result:
          "Limbajul simplu a mers cu mai multă atenție, cel complicat cu mai mulți bani strânși. O legătură, nu o cauză.",
        status: "mic",
      },
      {
        cite: "Gligorić, Lifchits, West & Anderson, PLOS ONE, 2023",
        n: "mii de teste cu titluri, dintr-o arhivă de 32.487",
        result:
          "Pe datele Upworthy, ușurința la citit n-a avut o legătură sigură cu succesul titlului. Titlurile mai lungi au câștigat mai des.",
        status: "mic",
      },
    ],
  },
  {
    id: "jargon",
    domain: "strategie",
    node: "acc",
    title: "Cuvintele de specialitate se citesc greu și scad bunăvoința",
    kicker: "Bullock et al., 2019 · Tucker et al., manuscris SSRN",
    summary:
      "O firmă de reciclare din China le-a spus unor gospodării câți kilometri de condus au economisit, în loc de câte kilograme de CO₂, iar ele au reciclat cu 2,2% mai mult. Mesajul limpede a mers cel puțin la fel de bine ca o mică recompensă în bani. Într-un experiment american, textele pline de termeni s-au citit mai greu și au fost primite cu mai multă împotrivire.",
    mechanism:
      "Ce se citește greu pare mai riscant și mai străin. Omul nu-și spune „nu știu cuvântul ăsta”, ci „nu e pentru mine”. Așa citesc cercetătorii rezultatele; e o explicație probabilă.",
    substrate:
      "Nu e un scaner. În China s-a cântărit ce au dat oamenii la reciclat. În experimentele americane, oamenii au spus ce cred.",
    evidence:
      "Tucker, Li, Yan și Wang, manuscris SSRN 5127815 (am citit doar prezentarea de la MIT Sloan, 5 mai 2026): peste 380.000 de gospodării, iunie–august 2023, în patru grupuri. Cantitatea reciclată a crescut cu 2,2% la mesajul în kilometri, cu 1,9% la mesajul vechi plus recompense în bani și cu 1,2% când au fost puse împreună. Prezentarea nu dă intervale. Bullock, Colón Amill, Shulman și Dixon, Public Understanding of Science, 2019, 28:845–853 (am citit rezumatul): 650 de oameni; termenii de specialitate au îngreunat citirea, iar odată cu ea au venit mai multă împotrivire, mai multă teamă de riscuri și mai puțină susținere pentru o tehnologie nouă. Într-un articol înrudit, tot cu 650 de oameni (Shulman și colab., 2020, rezumat), definițiile date alături n-au făcut textul mai ușor. Lasky-Fink, Robinson, Chang și Rogers, Educational Researcher, 2021, 50:442–450 (am citit rezumatul): scrisori despre absențe, pentru 131.312 elevi din SUA. Cea cu limbaj simplu și ton încurajator a scăzut absențele din luna următoare cu 0,07 zile față de scrisoarea oficială, cu circa 40% mai bine decât ea. Acolo s-au schimbat mai multe lucruri deodată, nu doar cuvintele.",
    signature: "„Nu știu ce înseamnă, dar sună a ceva ce nu-mi trebuie.”",
    recognize:
      "Subliniază fiecare cuvânt pe care ar trebui să i-l explici unui vecin: prescurtări, cuvinte englezești, nume de norme, unități de măsură fără înțeles.",
    design:
      "Spune ce se întâmplă pentru om, apoi, dacă trebuie, termenul. Într-un mesaj: „Coletul a plecat, ajunge mâine”, nu „AWB-ul a fost procesat în hub”. Pe pagina produsului: „Nu se vede prin el”, iar mai jos, în tabel, „180 g/m²”. Într-o reclamă, cifra tehnică o traduci în timp, bani sau drum. Un cuvânt greu mai bine îl înlocuiești decât să-l explici: explicațiile n-au ajutat la citit. Exemplele sunt ale noastre.",
    refuse:
      "Nu ascunde un defect sau o condiție în termeni pe care omul nu-i înțelege: informația importantă dată neclar e omisiune înșelătoare (Legea 363/2007, art. 7). Nu pune cuvinte de laborator ca să pari dovedit.",
    limits:
      "Testul mare e despre reciclare, la o singură firmă din China, e încă manuscris și i-am citit doar prezentarea; 2,2% e puțin. Experimentele americane sunt despre tehnologii noi, nu despre cumpărături. Cui e de meserie termenul exact îi folosește: la o piesă de mașină, scrie codul. La strângerea de fonduri, textele complicate au adunat uneori mai mult (vezi legea despre titluri).",
    tags: ["jargon", "bullock", "tucker"],
    related: ["titlu-simplu", "incarcare-cognitiva", "fluenta-adevar", "concret"],
    protocols: [
      {
        cite: "Bullock, Colón Amill, Shulman & Dixon, Public Understanding of Science, 2019",
        n: "650 de oameni",
        result:
          "Termenii de specialitate au îngreunat citirea, iar cu ea au venit mai multă împotrivire și mai puțină susținere. Mărimea nu e în rezumat.",
        status: "mic",
      },
      {
        cite: "Tucker, Li, Yan & Wang, manuscris SSRN 5127815",
        n: "peste 380.000 de gospodării din China",
        result:
          "Kilometri de condus în loc de kilograme de CO₂: reciclare cu 2,2% mai mare. Recompensele în bani: 1,9%. Am citit doar prezentarea.",
        status: "mic",
      },
      {
        cite: "Lasky-Fink, Robinson, Chang & Rogers, Educational Researcher, 2021",
        n: "131.312 elevi, scrisori către părinți",
        result:
          "Scrisoarea simplă și încurajatoare a scăzut absențele cu 0,07 zile într-o lună față de cea oficială. S-au schimbat mai multe lucruri deodată.",
        status: "mic",
      },
    ],
  },
  {
    id: "ora-trimiterii",
    domain: "strategie",
    node: "amy",
    title: "Ora și ziua trimiterii au mișcat puțin clicurile",
    kicker: "Office of Evaluation Sciences, SUA, 2015 · Sauermann & Roach, 2013",
    summary:
      "Același e-mail, trimis din oră în oră la grupuri de câte 96.000 de angajați americani, a strâns 13,3% clicuri la ora cea mai slabă și 15,3% la cea mai bună. Cel mai prost a mers înainte de nouă dimineața; de la zece la două a fost aproape la fel. Marțea și miercurea au bătut vinerea cu un punct. Un alt test, cu peste 24.000 de tineri cercetători, n-a găsit niciun câștig sigur din oră sau din zi.",
    mechanism:
      "Dimineața, mesajul intră probabil într-un morman, iar spre prânz omul îl vede sus. E o bănuială: testele au numărat clicuri, nu i-au întrebat pe oameni de ce.",
    substrate:
      "Nu e un scaner. S-au numărat deschideri, clicuri și chestionare completate, nu cumpărături.",
    evidence:
      "Office of Evaluation Sciences, biroul de evaluare al guvernului american (am citit rezumatele celor două teste). Pe 10 iulie 2014, șase grupuri de câte 96.000 de angajați federali, trase la sorți, au primit același e-mail la ore diferite. Clicuri la 8:55, 9:55, 10:55, 11:55, 12:55 și 13:55: 13,3%, 14,7%, 14,6%, 15,3%, 14,8% și 14,9%. La 11:55 față de 8:55: +1,5 puncte [1,19; 1,82]. Al doilea test, cu câte 23.000 de oameni de trei ori pe zi, șapte zile lucrătoare: marțea a avut cu 1,2 puncte mai multe clicuri decât vinerea, miercurea cu 1,0, iar prânzul cu 0,3 mai multe decât dimineața. În același test, „vă rugăm” în subiect a adus cu un punct mai mult decât îndemnul sec, iar semnul exclamării a luat o jumătate de punct (toate, p < 0,01). Sauermann și Roach, Research Policy, 2013, 42:273–286 (am citit rezumatul), un chestionar trimis la peste 24.000 de tineri cercetători și ingineri: ziua și ora n-au adus câștiguri sigure; schimbarea textului de la o reamintire la alta a crescut șansele de răspuns cu peste 30%. La postări avem doar o legătură: la un ziar american, 5.706 postări pe Facebook, cele de dimineață au avut cu 8,8% mai multe clicuri decât cele de după-amiază (Kanuri, Chen și Sridhar, Journal of Marketing, 2018, citite rezumatul și prezentarea).",
    signature: "„Se zice că marțea la zece e ora de aur.”",
    recognize:
      "Cineva îți dă o oră magică. Întreabă-l: câți oameni, ce oră față de ce oră, și s-au numărat comenzi sau doar deschideri?",
    design:
      "Alege ora la care omul poate face pe loc ce îi ceri: meniul zilei înainte de prânz, coletul de ridicat înainte de închidere. Apoi probează două ore, cu aceeași listă împărțită la întâmplare. Ca să vezi o diferență ca aceea de aici îți trebuie cam 8.500 de oameni în fiecare jumătate, după socoteala noastră. Dacă ai mai puțini, nu pierde vremea cu ora: schimbă textul. La subiect, încearcă „vă rugăm” și scoate semnul exclamării. La postări, încearcă două ore, câteva săptămâni, cu postări de același fel.",
    refuse:
      "Nu trimite noaptea ca să prinzi omul obosit. Nu umple o oră slabă cu „doar azi” dacă mâine e la fel: Legea 363/2007, anexa 1, practici înșelătoare, punctul 7.",
    limits:
      "Sunt angajați ai statului american, pe adresa de serviciu, acum mai bine de zece ani, la un chestionar. O ofertă primită acasă poate merge altfel. N-am putut citi un test cu comenzi numărate: am găsit doar titlul unuia din 2025 (Beurer-Züllig și colab.). La postarea pe rețele, platforma hotărăște cui și când o arată.",
    tags: ["newsletter", "sauermann", "kanuri"],
    related: ["newsletter-rar", "reziduu-atentie", "reamintirile"],
    protocols: [
      {
        cite: "Office of Evaluation Sciences, SUA, 2015, ora trimiterii",
        n: "576.000 de angajați federali, șase ore diferite",
        result:
          "Clicuri între 13,3% (8:55) și 15,3% (11:55). Diferența: 1,5 puncte după corecții, interval 1,19–1,82.",
        status: "mic",
      },
      {
        cite: "Office of Evaluation Sciences, SUA, 2015, ziua și subiectul",
        n: "circa 480.000 de angajați federali, șapte zile lucrătoare",
        result:
          "Marțea și miercurea: cu 1,2 și 1,0 puncte mai multe clicuri decât vinerea. „Vă rugăm” în subiect: +1,0. Semnul exclamării: −0,5.",
        status: "mic",
      },
      {
        cite: "Sauermann & Roach, Research Policy, 2013",
        n: "peste 24.000 de tineri cercetători din SUA",
        result:
          "Schimbarea zilei sau a orei n-a adus câștiguri sigure la un chestionar pe internet.",
        status: "mic",
      },
    ],
  },
  {
    id: "viteza-raspunsului",
    domain: "strategie",
    node: "str",
    title: "Cine își oferă serviciile e ales mai des dacă răspunde repede",
    kicker: "Hart, VanEpps, Sezer & Amir, Management Science, 2026",
    summary:
      "Pe un site unde oamenii își vând munca, o oră de întârziere la primul răspuns a mers împreună cu 46% mai puține angajări, iar o zi, cu vreo 90% mai puține. În experimente, răspunsul rapid a fost luat drept semn că omul va fi de găsit și mai târziu. Când părea scris de o mașină, avantajul dispărea.",
    mechanism:
      "Cumpărătorul nu știe încă cum lucrezi. Viteza primului răspuns e printre puținele lucruri pe care le vede, deci o ia drept probă. În experimente, cel rapid a părut mai cald, mai priceput și mai ușor de găsit la nevoie. Nu pare să fie doar că altul a ajuns primul: întârzierea a stricat și când fusese întrebat un singur om, spun autorii.",
    substrate:
      "Nu e un scaner. S-au numărat angajări pe site. În experimente, oamenii au ales pe cine ar angaja.",
    evidence:
      "Management Science, 2026, publicat online în iunie (am citit rezumatul și prezentările a două universități, San Diego și George Mason). Circa 11,66 milioane de discuții de pe Fiverr. O oră de întârziere a mers cu 46% mai puține angajări, o zi cu circa 90% mai puține, iar și 5–10 minute au contat. Aici nu s-a tras la sorți, deci e o legătură. În trei experimente cu 3.603 oameni și în alte cinci cu 5.039, cel care răspundea mai repede a fost ales mai des, și când se vedeau nota și mesajul lui. Un mesaj atent, trimis târziu, a mers totuși mai bine decât unul sec, trimis repede. La plângeri: Istanbulluoglu, Computers in Human Behavior, 2017, citit pe secțiuni. 422 de oameni care se plânseseră unor firme pe Facebook sau Twitter au fost mai mulțumiți când primul răspuns și rezolvarea au venit mai repede. Se așteptau la un răspuns în una până la trei ore pe Twitter și în trei până la șase pe Facebook. Cifra care circulă, de șapte ori mai multe șanse dacă răspunzi în prima oră, vine dintr-un articol din Harvard Business Review, martie 2011; unul dintre autori era directorul firmei InsideSales.com, iar noi am putut deschide doar începutul lui.",
    signature: "„Mi-a răspuns în două minute. Cu el merg.”",
    recognize:
      "Scrie-ți singur, de pe alt cont, întrebarea unui client, la prânz și seara. Cronometrează. Asta vede și el.",
    design:
      "Pune-ți o țintă pentru cererile noi: sub zece minute, în program. Răspunsul poate fi scurt, dar la întrebare: „Da, avem M pe verde. Ajunge joi.” Dacă nu știi încă, spune când revii și ține-te de ceas: „Verific la depozit și vă scriu până la 14.” Pornește reclama și trimite e-mailul cu oferta când are cine răspunde, nu vineri seara. În afara programului, spune în profil când răspunzi. Ținta de zece minute pleacă de la studiu, restul e practica noastră.",
    refuse:
      "Nu da un răspuns automat drept om și nu promite „în cinci minute” dacă nu poți. Nu ține omul de vorbă doar ca să nu scrie altcuiva.",
    limits:
      "E piața muncii la distanță, nu un magazin. Pe site nimeni n-a fost tras la sorți, iar cei rapizi pot fi și mai buni, deși efectul s-a văzut și în experimente. Cifrele de 46% și 90% le-am luat din prezentările universităților, nu din articol. La plângeri, oamenii și-au amintit singuri cât au așteptat.",
    tags: ["hart", "vanepps", "fiverr", "istanbulluoglu"],
    related: ["incertitudine-mesaj", "eu-nu-noi", "simpatie", "frictiune"],
    protocols: [
      {
        cite: "Hart, VanEpps, Sezer & Amir, Management Science, 2026",
        n: "circa 11,66 milioane de discuții și opt experimente cu 8.642 de oameni",
        result:
          "O oră de întârziere a mers cu 46% mai puține angajări, o zi cu circa 90% mai puține. În experimente, cel mai rapid a fost ales mai des.",
        status: "mic",
      },
      {
        cite: "Istanbulluoglu, Computers in Human Behavior, 2017",
        n: "422 de oameni care s-au plâns pe Facebook sau Twitter",
        result:
          "Cu cât primul răspuns și rezolvarea au venit mai repede, cu atât oamenii au fost mai mulțumiți. Un chestionar, nu un experiment.",
        status: "mic",
      },
    ],
  },
  {
    id: "eu-nu-noi",
    domain: "strategie",
    node: "dmn",
    title: "„Verific eu” i-a mulțumit pe clienți mai mult decât „verificăm noi”",
    kicker: "Packard, Moore & McFerran, Journal of Marketing Research, 2018",
    summary:
      "Oamenii care au citit răspunsul unui angajat scris cu „eu” au fost mai mulțumiți și au spus că ar cumpăra mai degrabă decât cei care au citit același răspuns cu „noi”. Firmele fac de obicei invers. Cuvintele „tu” și „dumneavoastră” puse în plus n-au ajutat, iar când îi dădeau treabă clientului, au stricat puțin.",
    mechanism:
      "„Eu” arată că există un om care se ocupă. „Noi” sună a firmă în care nu răspunde nimeni anume. În experimente, oamenii au simțit că angajatul care zice „eu” îi înțelege și lucrează pentru ei, iar asta a mers împreună cu mulțumirea. Explicația e sprijinită de date, dar vine de la o singură echipă.",
    substrate:
      "Nu e un scaner. Oamenii au notat cât sunt de mulțumiți și cât ar vrea să cumpere după un răspuns scris. La un magazin s-au numărat și banii cheltuiți după aceea.",
    evidence:
      "Journal of Marketing Research, 2018, 55:541–555, citit în varianta autorilor. La un magazin online mare, e-mailuri din 2004 și 1.277 de clienți cu cumpărături știute: unde angajatul scrisese mai des „eu”, clientul a cumpărat mai mult în următoarele 90 de zile. Cu 10% mai mult „eu” au mers 0,8% mai multe cumpărături; „noi” și „you” n-au avut nicio legătură. E o legătură, nu o cauză. Experiment cu 211 studenți din Canada, note până la 7: mulțumire 5,32 cu „eu” și 4,48 cu „noi”, dorința de a cumpăra 5,07 și 4,40. Experiment cu 159 de americani: 5,19 cu „eu”, 4,01 cu „noi”, 4,38 fără niciunul. Experiment cu 451 de americani: când răspunsul îl punea pe client să facă el treaba („puteți verifica”), nota a fost 4,41; când clientul era cel pentru care se face treaba, 4,88. Alt experiment: când angajatul arătase deja că îi pasă, „eu” n-a mai adus nimic. Ceva asemănător la titluri, la altă echipă (Gligorić și colab., PLOS ONE, 2023, citit pe secțiuni): cele cu „eu” au câștigat mai des, cele cu „noi” mai rar, iar „you” n-a ajutat sigur. Pe dos, la postările de pe Facebook ale firmelor și în două experimente, „you” i-a implicat mai mult pe oameni, dar nu și pe cei care pun grupul înaintea lor (Cruz, Leonhardt și Pezzuti, Journal of Interactive Marketing, 2017, 39:104–116, am citit rezumatul).",
    signature: "„În sfârșit, un om care zice «mă ocup eu».”",
    recognize:
      "Numără în răspunsurile tale „vom verifica”, „echipa noastră”, „se va procesa”. Dacă nicio propoziție nu spune cine face ce, clientul nu știe pe cine se bazează.",
    design:
      "Semnează cu prenumele și vorbește la persoana întâi: „Sunt Mihai. Am găsit comanda, vorbesc acum cu curierul și vă scriu până la 15.” În română nu-ți trebuie cuvântul „eu”: „verific” în loc de „verificăm” face același lucru. Nu muta treaba pe client: în loc de „puteți urmări coletul pe site”, scrie „am verificat, ajunge mâine; aici e și linkul”. Păstrează „noi” pentru regulile firmei. Încearcă la fel în comentarii și în e-mailul de după comandă. S-a testat doar în engleză; partea cu verbul românesc e deducția noastră.",
    refuse:
      "Nu semna cu un nume inventat și nu scrie „mă ocup eu” dacă nu se ocupă nimeni. Un răspuns automat spune că e automat.",
    limits:
      "Răspunsuri în engleză, e-mailuri vechi de peste douăzeci de ani, o singură echipă. În experimente, oamenii își închipuiau că sunt clienți. Titlurile sunt altceva decât răspunsurile: acolo „eu” e cel care povestește.",
    tags: ["pronume", "packard", "mcferran", "gligoric", "pezzuti"],
    related: ["concret", "auto-referinta", "viteza-raspunsului", "simpatie"],
    protocols: [
      {
        cite: "Packard, Moore & McFerran, JMR, 2018",
        n: "1.277 de clienți reali și peste 1.600 de oameni în experimente",
        result:
          "„Eu” față de „noi”: mulțumire 5,32 față de 4,48, dorința de a cumpăra 5,07 față de 4,40, la 211 studenți. În datele firmei, doar „eu” a mers cu mai multe cumpărături.",
        status: "mic",
      },
      {
        cite: "Gligorić, Lifchits, West & Anderson, PLOS ONE, 2023",
        n: "mii de teste cu titluri, dintr-o arhivă de 32.487",
        result:
          "Titlurile cu „eu” au câștigat mai des, cele cu „noi” mai rar. „You” n-a avut un efect sigur.",
        status: "mic",
      },
      {
        cite: "Cruz, Leonhardt & Pezzuti, J. Interactive Marketing, 2017",
        n: "nu e un experiment cu N citit aici. Rezumatul nu spune câte postări și câți oameni",
        result:
          "Postările cu „you” i-au implicat mai mult pe oameni și le-au plăcut mai mult, dar nu celor care pun grupul înaintea lor.",
        status: "mic",
      },
    ],
  },
  {
    id: "tu-ori-dvs",
    domain: "strategie",
    node: "dmn",
    title: "„Tu” pare să se potrivească firmei prietenoase, „dumneavoastră” celei pricepute",
    kicker: "Leung et al., Journal of Consumer Psychology, 2023 · de Hoop et al., 2024",
    summary:
      "În cinci studii, oamenii au primit mai bine „tu” de la mărcile care par prietenoase și „dumneavoastră” de la cele care par foarte pricepute. Alte teste au ieșit amestecate: într-unul, reclama cu „tu” a plăcut mai mult; în altul n-a contat, doar că produsul cu „dumneavoastră” a părut mai scump. Nu există o formă bună pentru toți. În română n-am găsit niciun test.",
    mechanism:
      "„Tu” apropie, „dumneavoastră” arată respect și seriozitate. Când felul de a vorbi se potrivește cu ce crede omul despre firmă, probabil totul pare la locul lui.",
    substrate:
      "Nu e un scaner. Oamenii au ales între mărci, au notat reclame și au ghicit prețuri. Nu s-au numărat vânzări.",
    evidence:
      "Leung, Lenoir, Puntoni și van Osselaer, Journal of Consumer Psychology, 2023, 33:546–560 (am citit rezumatul și descrierea a două dintre studii în articolul lui de Hoop). 293 de studenți din Olanda au ales între un restaurant descris drept cald și prietenos și unul descris drept foarte priceput. Cei mai mulți, 77%, l-au ales pe cel prietenos, dar cel priceput a fost ales de aproape două ori mai des când sloganul spunea „dumneavoastră”. Schoenmakers, Hachimi și de Hoop, Journal of International Consumer Marketing, 36:99–114 (am citit rezumatul): în olandeză, reclama cu „tu” a plăcut mai mult. De Hoop și colab., Languages, 2024, 9:290, citit: 189 de olandezi. Între „tu” și „dumneavoastră”, nicio diferență sigură la cât place reclama (p = 0,17) sau la dorința de a cumpăra (p = 0,60), dar produsul cu „dumneavoastră” a fost socotit mai scump (p = 0,002). Același articol amintește că, în cataloagele IKEA, mulți vorbitori de germană și de maghiară au găsit „tu” nepotrivit.",
    signature: "„De unde ne tutuim? Nici nu ne cunoaștem.”",
    recognize:
      "Citește pe rând pagina, e-mailul de confirmare și răspunsurile din mesaje. Dacă într-un loc scrie „tu” și în altul „dumneavoastră”, omul vorbește parcă cu două firme.",
    design:
      "Hotărăște o dată și păstrează peste tot: în reclamă, pe pagină, în e-mail. „Tu” pentru haine, mâncare, cadouri; „dumneavoastră” unde omul plătește pentru pricepere sau are de ce să se teamă: medic, avocat, credit, reparații. În mesajele private, vorbește cum ți-a scris omul. Dacă nu ești sigur, ocolește: „Comanda a plecat, ajunge mâine” nu are nevoie de niciunul. Împărțirea pe domenii și oglindirea sunt sfatul nostru.",
    refuse: "Nu-l tutui pe un om în vârstă sau speriat ca să pari de-al casei și să-l grăbești.",
    limits:
      "Studiile pe care le-am putut citi mai de aproape sunt din Olanda, unul cu studenți de 20 de ani și două restaurante inventate. Nimeni n-a cumpărat nimic. Granița dintre „tu” și „dumneavoastră” diferă de la o țară la alta, deci pentru România e doar o idee de probat.",
    tags: ["tutuire", "pronume", "leung", "puntoni", "schoenmakers"],
    related: ["eu-nu-noi", "simpatie", "autoritate"],
    protocols: [
      {
        cite: "Leung, Lenoir, Puntoni & van Osselaer, J. Consumer Psychology, 2023",
        n: "cinci studii; în două dintre ele, 293 și 106 studenți din Olanda",
        result:
          "„Tu” a fost preferat la mărcile prietenoase, „dumneavoastră” la cele pricepute. Restaurantul priceput a fost ales de aproape două ori mai des cu „dumneavoastră”.",
        status: "mic",
      },
      {
        cite: "de Hoop et al., Languages, 2024",
        n: "189 de olandezi, câte trei reclame fiecare",
        result:
          "Între „tu” și „dumneavoastră”, nicio diferență sigură la plăcere sau la dorința de a cumpăra. Produsul cu „dumneavoastră” a fost socotit mai scump (p = 0,002).",
        status: "mic",
      },
      {
        cite: "Schoenmakers, Hachimi & de Hoop, J. International Consumer Marketing, 2024",
        n: "nu e un experiment cu N citit aici. Rezumatul nu spune câți oameni",
        result: "În olandeză, reclama cu „tu” a plăcut mai mult decât cea cu „dumneavoastră”.",
        status: "mic",
      },
    ],
  },
  {
    id: "prescurtari",
    domain: "strategie",
    node: "acc",
    title: "Mesajele prescurtate par mai puțin sincere și primesc mai rar răspuns",
    kicker: "Fang, Zhang & Maglio, Journal of Experimental Psychology: General, 2025",
    summary:
      "În opt studii cu peste 5.300 de oameni, cei care scriau prescurtat au părut mai puțin sinceri și au primit mai rar răspuns decât cei care scriau cuvintele întregi. Cititorul crede că nu s-au străduit. N-a contat dacă oamenii se cunoșteau. Au fost discuții între oameni, nu între firme și clienți.",
    mechanism:
      "Prescurtarea pare să spună „nu merita efortul”, iar cine primește puțin efort dă înapoi la fel. Cercetătorii au măsurat și impresia de efort, iar ea se potrivește cu explicația.",
    substrate:
      "Nu e un scaner. S-au numărat răspunsuri și s-a măsurat cât au ținut discuțiile. În experimente, oamenii au spus cât de sincer li se pare cel care scrie.",
    evidence:
      "Journal of Experimental Psychology: General, 2025, 154:39–57 (am citit rezumatul și prezentarea Universității din Toronto): opt studii anunțate dinainte, 5.306 oameni. Pe Discord, aproape 2.000 de mesaje cereau o recomandare, scrise întreg sau prescurtat; trei feluri de prescurtări din patru au primit mai puține răspunsuri. La niște întâlniri rapide online, cu vreo 200 de tineri americani, cei care scriau întreg au părut mai sinceri și au primit mai des datele de contact. Pe Tinder, în discuțiile a 700 de oameni, fiecare procent de prescurtări în plus a mers cu discuții în medie cu 7% mai scurte; asta e o legătură, nu o cauză. Tot acolo, 80% credeau că celorlalți nu le pasă de prescurtări.",
    signature: "„Mi-a scris «mrc, rev». Nici n-a citit ce am întrebat.”",
    recognize:
      "Caută în răspunsurile tale către clienți „mrc”, „pt”, „ms”, „cf”, „nmk” sau un „ok” singur.",
    design:
      "Scrie cuvintele întregi la primul mesaj și ori de câte ori ceri ceva: „Mulțumesc pentru comandă! Pleacă azi”, nu „mrc, plc azi”. La fel în comentarii și în e-mailuri. Dacă răspunzi de zece ori pe zi la aceeași întrebare, ține câteva răspunsuri gata scrise, întregi, și schimbă numele și amănuntul. Prescurtările care sunt nume, ca TVA, rămân. Că merge la fel între magazin și client e presupunerea noastră.",
    refuse:
      "Nu te preface atent cu un text gata făcut care nu răspunde la întrebare. Dacă nu ai citit, nu scrie că ai citit.",
    limits:
      "Sunt mai ales tineri, în engleză, în discuții personale. Nimeni n-a numărat comenzi. E o singură echipă, iar noi am citit rezumatul, nu articolul. Prescurtările scrise după sunet, ca „plz”, n-au stricat într-unul dintre teste, dar într-altul da.",
    tags: ["prescurtari", "abrevieri", "fang", "maglio"],
    related: ["viteza-raspunsului", "incertitudine-mesaj", "simpatie"],
    protocols: [
      {
        cite: "Fang, Zhang & Maglio, JEP: General, 2025",
        n: "5.306 oameni, opt studii",
        result:
          "Cine scrie prescurtat pare mai puțin sincer și primește mai rar răspuns. Rezumatul nu dă mărimea.",
        status: "mic",
      },
    ],
  },
  {
    id: "gluma-fara-voce",
    domain: "strategie",
    node: "dmn",
    title: "Tonul din scris se pierde mai des decât crezi",
    kicker: "Kruger, Epley, Parker & Ng, JPSP, 2005",
    summary:
      "Studenții care trimiteau pe e-mail propoziții ironice, serioase, triste sau furioase se așteptau să fie înțeleși în aproape 9 cazuri din 10, dar tonul a fost ghicit cam în 6. Spus cu voce tare, a fost ghicit cam în 7 din 10. N-a contat dacă erau prieteni sau străini.",
    mechanism:
      "Când scrii, îți auzi în minte propriul ton și uiți că celălalt vede doar litere. Un experiment sprijină explicația: cei puși să-și citească propozițiile pe tonul nepotrivit au devenit mai puțin siguri că vor fi înțeleși.",
    substrate: "Nu e un scaner. S-a numărat de câte ori a ghicit celălalt tonul.",
    evidence:
      "Journal of Personality and Social Psychology, 2005, 89:925–936, citit pe secțiuni. Cinci experimente cu studenți americani. Cu 29 de perechi: ironia spusă cu voce tare a fost recunoscută în aproape trei sferturi din cazuri, iar cea de pe e-mail, cât la aruncarea banului. Cei care scriau n-au bănuit diferența. Cu 154 de perechi: tonul a fost ghicit la 62,8% dintre propoziții pe e-mail, la 73,3% doar cu vocea și la 73,9% față în față, iar oamenii se așteptau la circa 89%, oricum ar fi vorbit. Într-o probă în plus, fețele zâmbitoare făcute din semne n-au micșorat distanța dintre așteptare și realitate.",
    signature: "„Era o glumă!” „De unde să știu?”",
    recognize:
      "Citește mesajul cu voce tare, pe un ton supărat. Dacă merge și așa, cineva îl va citi chiar așa.",
    design:
      "În răspunsurile către clienți și sub postări, scrie ce vrei să spui, nu opusul. Dacă ții la o glumă dintr-o reclamă sau dintr-un e-mail, arat-o unui om care nu știe despre ce e și întreabă-l ce a înțeles. Când vestea e grea sau omul e supărat, sună sau trimite un mesaj vocal. O față zâmbitoare poate ajuta, dar nu te baza pe ea. Sfaturile sunt ale noastre; studiul a măsurat doar cât se înțelege tonul.",
    refuse:
      "Nu te ascunde după „era o glumă” când ai jignit pe cineva sau ai promis ceva. Dacă omul a înțeles altceva, repari.",
    limits:
      "Sunt studenți din SUA, acum douăzeci de ani, cu propoziții scrise la comandă. Astăzi scriem mult mai mult și poate ne pricepem mai bine. N-am găsit o repetare făcută de altă echipă. Nu s-a măsurat ce urmează după o neînțelegere: o ceartă, o recenzie, un client pierdut.",
    tags: ["sarcasm", "epley", "kruger"],
    related: ["gluma-si-produsul", "atribuire", "dezinhibitie", "plangere-ascultata"],
    protocols: [
      {
        cite: "Kruger, Epley, Parker & Ng, JPSP, 2005",
        n: "154 de perechi de studenți, plus alte patru experimente",
        result:
          "Ton ghicit: 62,8% pe e-mail, 73,3% cu vocea, 73,9% față în față. Oamenii se așteptau la circa 89%.",
        status: "mic",
      },
    ],
  },
  {
    id: "plangere-ascultata",
    domain: "strategie",
    node: "hpa",
    title: "Clienții furioși mulțumesc mai des când răspunsul arată că ai auzit",
    kicker: "Herhausen et al., Journal of Marketing, 2023",
    summary:
      "Clienții furioși care s-au plâns public unei firme au mulțumit mai des când răspunsul relua ce au pățit și recunoștea ce simt, chiar înainte să se rezolve ceva. Cu cât plângerea era mai aprinsă, cu atât mulțumirile veneau mai rar. Recunoașterea supărării a cântărit mai mult decât reluarea cuvintelor. Un „mulțumesc” nu înseamnă însă că omul rămâne client.",
    mechanism:
      "Furia îl ține pe om pe poziție până simte că a fost auzit. Când își vede cuvintele în răspuns, probabil se liniștește destul cât să citească soluția. În experimente, oamenii chiar au spus că sunt mai puțin agitați după un astfel de răspuns.",
    substrate:
      "Nu e un scaner. S-a numărat, după o listă de cuvinte, dacă omul mulțumește sub răspunsul firmei. În experimente, oamenii au spus cât sunt de agitați și de recunoscători.",
    evidence:
      "Journal of Marketing, 2023, 87:210–231, citit pe secțiuni. Plângeri reale la care firma a răspuns, iar clientul a scris din nou: 682 de pe Facebook, la 30 de firme germane de servicii; 5.068 de pe Facebook, la o mare companie aeriană; 564 de pe Twitter, la un mare magazin britanic. Un procent în plus de cuvinte de furie a mers cu până la 19% mai puține șanse de mulțumire. Un procent în plus de cuvinte care arată că ai ascultat a mers cu până la 14% mai multe, iar un procent de cuvinte de compasiune, cu până la 90% mai multe. Sunt legături, nu cauze. Trei experimente anunțate dinainte, cu 315, 850 și 851 de americani, au schimbat doar răspunsul și merg în aceeași direcție. La plângerile liniștite, reluarea cuvintelor clientului a ajutat doar până la un punct, iar compasiunea, când da, când nu.",
    signature: "„Măcar au citit ce am scris.”",
    recognize:
      "Pune plângerea lângă răspuns. Dacă „ne pare rău pentru situația creată” ar merge sub orice altă plângere, omul știe că n-a fost citit.",
    design:
      "Primul rând, ce a pățit, cu vorbele lui: „Ați așteptat coletul trei zile și a venit spart.” Al doilea, ce simte, fără să exagerezi: „Înțeleg de ce sunteți supărat.” Al treilea, ce faci și până când: „Trimit azi altul. Vă scriu în privat pentru adresă.” La fel într-un e-mail, deși studiul a fost doar pe rețele. Nu copia toată plângerea. Al treilea rând e practica noastră: fără o rezolvare adevărată, primele două sunt doar vorbe.",
    refuse:
      "Nu pune compasiunea în locul rezolvării și nu cere omului să șteargă plângerea ca să primească ce i se cuvine.",
    limits:
      "S-a măsurat dacă omul a mulțumit, nu dacă a mai cumpărat sau și-a schimbat nota. Au fost numărați doar cei care au mai scris o dată după răspuns. E o singură echipă și firme mari. Cifrele cu „până la” sunt maxime, nu medii.",
    tags: ["reclamatii", "herhausen", "villarroel", "webcare"],
    related: ["replica-publica", "recenzia-rea", "reglare-emotie", "eu-nu-noi"],
    protocols: [
      {
        cite: "Herhausen et al., J. Marketing, 2023",
        n: "6.314 plângeri reale și 2.016 oameni în trei experimente",
        result:
          "Când răspunsul reia problema și recunoaște supărarea, clienții furioși se liniștesc și mulțumesc mai des, chiar fără rezolvare.",
        status: "mic",
      },
    ],
  },
  {
    id: "replica-publica",
    domain: "strategie",
    node: "acc",
    title: "La hoteluri, răspunsul la recenzii a ridicat puțin nota, dar poate chema și critici",
    kicker: "Proserpio & Zervas, 2017 · Chevalier, Dover & Mayzlin, 2018",
    summary:
      "Hotelurile din Texas care au început să răspundă public la recenzii au câștigat în medie 0,12 stele și au primit cu 12% mai multe recenzii. Cele slabe s-au rărit, dar au devenit mai lungi. Alt studiu, tot pe hoteluri, a găsit și partea cealaltă: după ce conducerea începe să răspundă, oamenii scriu mai mult, mai ales de rău. La magazine nu știm.",
    mechanism:
      "Cine știe că va fi citit și întrebat se gândește de două ori înainte să scrie doar „groaznic”. Așa ar apărea mai puține recenzii slabe, dar mai bine argumentate. Pe de altă parte, cine vede că e ascultat are un motiv în plus să se plângă. Probabil lucrează amândouă, iar care câștigă depinde de loc.",
    substrate:
      "Nu e un scaner. S-au comparat notele și numărul recenziilor înainte și după primul răspuns, pe un site unde hotelul răspundea și pe altul unde nu.",
    evidence:
      "Proserpio și Zervas, Marketing Science, 2017, 36:645–665, citit în varianta autorilor: 5.356 de hoteluri din Texas cu 314.776 de recenzii pe TripAdvisor, până în 2013, comparate cu Expedia, unde hotelurile aproape nu răspund. După primul răspuns, nota a crescut cu 0,12 stele, iar numărul recenziilor cu 12%. La 27% dintre hotelurile care au răspuns, nota rotunjită a urcat cu cel puțin o jumătate de stea în șase luni. Chevalier, Dover și Mayzlin, Marketing Science, 2018, 37:688–709 (am citit rezumatul): același hotel înainte și după, față de site-uri unde nu se poate răspunde; au crescut recenziile, mai ales cele proaste. Wang și Chaudhry, Journal of Marketing Research, 2018, 55:163–177 (am citit rezumatul): răspunsul la o recenzie proastă îi face mai blânzi pe următorii, mai ales când e scris pe problema ei; răspunsul la una bună îi face mai aspri. Golmohammadi și colab., Journal of Marketing, 2021, 85:1–23 (am citit rezumatul): pe rețele, multe replici publice cu același nemulțumit fac plângerea văzută de mai mulți și aduc altele.",
    signature: "„Au răspuns la fiecare critică. Măcar le citesc.”",
    recognize:
      "Uită-te la ultimele zece recenzii sub patru stele. La câte s-a răspuns și câte răspunsuri sunt copiate unul după altul?",
    design:
      "Răspunde la recenziile slabe într-un singur mesaj, la obiect: ce s-a întâmplat, ce ai reparat, unde te găsește omul. Apoi continuă în privat, nu în zece replici sub postare. La cele bune, un „mulțumim” scurt, din când în când, fără reclamă la alt produs. La fel pe Google, pe pagina produsului și în comentarii. Notează ziua în care începi și compară nota și numărul recenziilor pe trei luni înainte și trei după; proba e a noastră.",
    refuse:
      "Nu șterge criticile adevărate și nu plăti pe nimeni ca să le schimbe. Recenziile false și prezentarea înșelătoare a recenziilor sunt interzise în orice situație: Legea 363/2007, anexa 1, practici înșelătoare, punctul 27.",
    limits:
      "Sunt hoteluri, pe date vechi de peste zece ani. Hotelurile au ales singure să răspundă; nu s-a tras la sorți, deci poate au și reparat ceva în același timp. O notă mai mare cu 0,12 stele nu e totuna cu mai mulți clienți. La produse n-am găsit un test.",
    tags: ["recenzii", "tripadvisor", "proserpio", "zervas", "chevalier", "golmohammadi"],
    related: ["recenzia-rea", "nota-si-numarul", "primele-recenzii", "plangere-ascultata"],
    protocols: [
      {
        cite: "Proserpio & Zervas, Marketing Science, 2017",
        n: "5.356 de hoteluri, 314.776 de recenzii",
        result:
          "După ce hotelul începe să răspundă: nota +0,12 stele, recenziile +12%. Cele slabe sunt mai rare, dar mai lungi.",
        status: "contestat",
      },
      {
        cite: "Chevalier, Dover & Mayzlin, Marketing Science, 2018",
        n: "nu e un experiment cu N citit aici. Rezumatul nu spune câte hoteluri",
        result:
          "După ce conducerea începe să răspundă, vin mai multe recenzii, mai ales proaste. Rezumatul nu dă mărimea.",
        status: "contestat",
      },
      {
        cite: "Wang & Chaudhry, JMR, 2018",
        n: "nu e un experiment cu N citit aici. Rezumatul nu spune câte hoteluri",
        result:
          "Răspunsul la recenziile proaste îmblânzește notele următoare. Răspunsul la cele bune le strică.",
        status: "contestat",
      },
    ],
  },
  {
    id: "apel-de-multumire",
    domain: "strategie",
    node: "str",
    title: "Telefonul de mulțumire n-a adus donații în plus",
    kicker: "Samek & Longfield, American Economic Journal: Applied Economics, 2023",
    summary:
      "Circa 500.000 de donatori noi au fost trași la sorți să primească sau nu un telefon de mulțumire, iar în anul următor au donat din nou la fel de mulți în ambele grupuri: 28%. Oamenii din meserie pariaseră pe o creștere de 80%. A mulțumi rămâne frumos, dar aici n-a fost o metodă de a aduce bani. La un magazin online din Coreea, un bilet scris de mână a crescut totuși cumpărăturile clienților fideli.",
    mechanism:
      "Cine a dat o dată are motivele lui, iar un telefon venit peste câteva luni probabil nu le schimbă. Cercetătorii au încercat și un text mai cald, fără folos. La biletul scris de mână, autorii cred că e vorba de căldură. De ce ar merge hârtia și nu telefonul nu știm: nu au fost comparate.",
    substrate: "Nu e un scaner. S-au numărat donațiile și cumpărăturile de după.",
    evidence:
      "American Economic Journal: Applied Economics, 2023, 15:103–124, citite rezumatul și varianta de lucru: circa 500.000 de donatori noi de la 67 de televiziuni publice și de la o organizație națională din SUA, telefoane date la 3–7 luni după prima donație. Întrebați dinainte, profesioniștii au prezis că vor reveni cu 80% mai mulți. La televiziuni au donat din nou 27,97% dintre cei trecuți pe lista de sunat și 28,06% dintre ceilalți; suma medie, 35,52 și 35,49 dolari. La organizația națională și cu un text mai cald, la fel: nimic sigur. Un apel costa cam un dolar. Altă echipă a refăcut calculele din aceleași date și a ajuns la același lucru (Borowsky și colab., 2023, citit). Kim, Choi și Kim, Journal of Interactive Marketing, 2022, 57:651–664 (am citit rezumatul și un rezumat făcut de altcineva): 1.232 de clienți ai unui magazin online de cosmetice din Coreea de Sud, trași la sorți. Biletul scris de mână a crescut cheltuielile de după, dar numai la clienții fideli și mai puțin când venea cu o reducere sau un cadou. Un bilet tipărit a mers cam cât niciunul.",
    signature: "„Drăguț că au sunat. Dar nu de asta donez.”",
    recognize:
      "Cineva îți vinde un „program de mulțumiri” și promite vânzări. Întreabă-l ce a cumpărat grupul care n-a primit nimic.",
    design:
      "Mulțumește fiindcă se cade, pe loc și fără să ceri ceva: în e-mailul de după comandă, în mesaj, la livrare. Nu plăti ore de sunat clienți vechi așteptând comenzi. Dacă ai un magazin mic, probează biletul scris de mână: pune-l în fiecare a doua comandă, trei luni, și compară câți revin. Nu lipi de el un cod de reducere: în Coreea, reducerea a slăbit efectul. Proba cu fiecare a doua comandă e a noastră.",
    refuse:
      "Nu ascunde o vânzare într-un telefon de mulțumire și nu da drept scris de mâna ta un bilet făcut de o mașină.",
    limits:
      "Telefonul s-a încercat la donatori din SUA, la câteva luni distanță, nu la cumpărători și nu a doua zi. Biletul e un singur magazin din Coreea, iar articolul nu l-am citit întreg. Un alt test, cu 2.000 de cumpărători, anunțat la un seminar din 2021, spune și el că scrisoarea de mână ajută, dar că fotocopia nu; în Coreea, fotocopia a mers la fel ca originalul.",
    tags: ["donatii", "donatori", "samek", "longfield"],
    related: ["reciprocitate", "simpatie", "principii-cialdini"],
    protocols: [
      {
        cite: "Samek & Longfield, AEJ: Applied Economics, 2023",
        n: "circa 500.000 de donatori noi, trei experimente",
        result:
          "Telefonul de mulțumire n-a schimbat nimic: au donat din nou 27,97% și 28,06%. Cei din meserie pariaseră pe +80%.",
        status: "mort",
      },
      {
        cite: "Kim, Choi & Kim, J. Interactive Marketing, 2022",
        n: "1.232 de clienți ai unui magazin online din Coreea de Sud",
        result:
          "Biletul scris de mână a crescut cheltuielile de după, dar numai la clienții fideli. O reducere pusă lângă el a slăbit efectul.",
        status: "mic",
      },
    ],
  },
  {
    id: "cuvant-cu-gust",
    domain: "strategie",
    node: "ins",
    title: "Cuvintele legate de simțuri au mers cu mai multe reacții la postările plătite",
    kicker: "Cascio Rizzo, Berger, De Angelis & Pozharliev, Journal of Consumer Research, 2023",
    summary:
      "La aproape 7.000 de postări plătite ale unor influenceri, cele cu mai multe cuvinte legate de simțuri, ca „fărâmițează” sau „suculent”, au strâns mai multe aprecieri și comentarii. În experimente, oamenii care citeau astfel de cuvinte credeau mai degrabă că influencerul chiar folosește produsul și au spus că l-ar cumpăra mai degrabă. Câștigul a apărut la cei cu mulți urmăritori, nu la cei mici.",
    mechanism:
      "Cine a gustat sau a atins un lucru îl descrie altfel decât cine a citit eticheta. Cititorul ia probabil cuvintele acestea drept semn că omul l-a folosit. Când încrederea exista deja, ele n-au mai adus nimic, ceea ce se potrivește cu explicația.",
    substrate:
      "Nu e un scaner. S-au numărat aprecieri și comentarii. În experimente, oamenii au spus cât ar vrea să cumpere.",
    evidence:
      "Journal of Consumer Research, 2023, 50:810–825, citit. 6.908 postări plătite de pe Instagram: o abatere standard în plus de cuvinte de simțire a mers cu 3,2% mai multe reacții, adică vreo 49 la fiecare astfel de cuvânt. 654 de clipuri de pe TikTok, după cuvintele rostite: cu 18% mai multe. Sunt legături, nu cauze. Experiment cu 291 de americani, o postare despre un unt de arahide, cu cuvinte obișnuite („pune”, „adaugă”, „grozav”) sau cu cuvinte care se simt („întinde”, „fărâmițează”, „suculent”): dorința de a reacționa, din 9, a fost 2,06 și 2,85, iar dorința de a cumpăra, 2,88 și 3,51. Experiment cu 280 de oameni: câștigul a apărut când influencerul avea mulți urmăritori și a dispărut când avea puțini. Autorii au verificat că nu e doar vorbire concretă.",
    signature: "„Parcă îi simt gustul.”",
    recognize:
      "Subliniază cuvintele pe care le poți gusta, atinge, mirosi sau auzi. Dacă nu e niciunul, textul putea fi scris de cineva care n-a avut produsul în mână.",
    design:
      "Folosește produsul, apoi scrie ce ai simțit: „scârțâie când muști”, „e rece la început, apoi se încălzește în palmă”. Pune-le în postare, rostite în clip, și în primul rând al e-mailului, în locul lui „calitate superioară”. Trimite-i influencerului produsul înainte și lasă-l să-și aleagă singur cuvintele. În studiu, diferența s-a făcut din patru cuvinte. E-mailul e presupunerea noastră: s-au testat doar postări.",
    refuse:
      "Nu descrie un gust sau un miros pe care nu l-ai simțit și nu-l pune pe influencer să se prefacă. Cine e plătit ca să recomande o spune: publicitatea mascată e interzisă (Legea 363/2007, anexa 1, practici înșelătoare, punctul 11).",
    limits:
      "Aprecierile nu sunt vânzări. La postări e o legătură; cauza s-a văzut doar în experimente, pe intenții. E o singură echipă, cu influenceri plătiți. La cei cu puțini urmăritori n-a ajutat, deci pentru un magazin mic e nesigur.",
    tags: ["senzorial", "influenceri", "cascio", "pozharliev"],
    related: ["concret", "faima-singura", "emotie-din-produs", "vizualizari-nu-vanzari"],
    protocols: [
      {
        cite: "Cascio Rizzo, Berger, De Angelis & Pozharliev, J. Consumer Research, 2023",
        n: "6.908 postări de pe Instagram, 654 de clipuri de pe TikTok și trei experimente mari, cu 291, 280 și 292 de oameni",
        result:
          "Mai multe cuvinte de simțire au mers cu 3,2% mai multe reacții la o abatere standard. În experiment, dorința de a cumpăra a crescut de la 2,88 la 3,51.",
        status: "mic",
      },
    ],
  },
  {
    id: "emoji-si-hashtag",
    domain: "strategie",
    node: "amy",
    title: "Întrebările din postări strâng comentarii, nu aprecieri",
    kicker: "de Vries, Gensler & Leeflang, Journal of Interactive Marketing, 2012",
    summary:
      "La 355 de postări ale unor mărci mari pe o rețea de socializare, cele cu o întrebare au avut mai multe comentarii, dar mai puține aprecieri. Emoji-urile au mers cu mai multe aprecieri la mărcile urmărite pe Twitter, iar hashtagurile, la doi candidați americani, cu mai puține. Sunt legături văzute în postări vechi, nu teste, și niciun studiu dintre acestea n-a numărat vânzări.",
    mechanism:
      "La o întrebare poți răspunde doar scriind, deci comentariile cresc, iar aprecierea singură nu mai e un răspuns. Emoji-ul dă probabil un aer de joacă, iar un șir de hashtaguri face textul mai greu de citit. Sunt explicațiile autorilor, nu lucruri dovedite.",
    substrate: "Nu e un scaner. S-au numărat aprecieri, comentarii și distribuiri.",
    evidence:
      "De Vries, Gensler și Leeflang, Journal of Interactive Marketing, 2012, 26:83–91, citit pe secțiuni: 355 de postări ale 11 mărci din șase domenii, din 2010–2011; articolul nu spune numele rețelei. Întrebarea a mers cu mai multe comentarii (coeficient 0,968, p < 0,01) și cu mai puține aprecieri (−0,193, p < 0,05). McShane, Pancer, Poole și Deng, Journal of Interactive Marketing, 2021, 53:96–110 (am citit rezumatul): la cele mai urmărite vedete și mărci de pe Twitter, postările cu emoji au avut mai multe aprecieri și distribuiri; în două experimente, totul a depins de cum se lega emoji-ul de text. Pancer și Poole, Social Influence, 2016, 11:259–270 (am citit rezumatul): la postările lui Hillary Clinton și Donald Trump, timp de trei luni, hashtagurile, linkurile și numele altor conturi au mers cu mai puține aprecieri și distribuiri, iar pozele cu mai multe. La titluri, întrebarea a adus mai mulți cititori în două teste pe teren, dar nu la toate temele (Lai și Farbrot, Social Influence, 2014, rezumat). În răspunsurile către clienți, fețele zâmbitoare îl fac pe angajat să pară mai cald, dar mai puțin priceput (Li, Chan și Kim, Journal of Consumer Research, 2019, 45:973–987, rezumat).",
    signature: "„Voi ce culoare ați alege?” Și cincizeci de oameni scriu „verde”.",
    recognize:
      "Uită-te ce vrei de la postare. Dacă vrei comenzi, numărul de răspunsuri la „pisici sau câini?” nu-ți spune nimic despre ele.",
    design:
      "Pune o întrebare când îți trebuie răspunsul și are legătură cu produsul: „Ce v-a deranjat la ultimul rucsac?” Apoi citește și răspunde. Dacă vrei ca omul să intre pe link, cere doar asta. În postare, un emoji legat de text; în răspunsul la o plângere sau la o întrebare despre bani, mai bine niciunul. Hashtagurile, puține și la coadă, nu în mijlocul propoziției. Probează două săptămâni cu întrebare și două fără, și numără comenzile și întrebările de preț. Că emoji-ul te arată mai puțin priceput vine din studiul despre răspunsuri; restul sfaturilor și proba sunt ale noastre.",
    refuse:
      "Nu cere aprecieri sau „scrie DA în comentarii” doar ca să umfli cifra. Nu pune întrebări la care nu citești răspunsul.",
    limits:
      "Postări din 2010–2011 și din 2016, de la mărci uriașe și politicieni, când platformele arătau altfel. La postări nimeni n-a tras la sorți nimic, deci poate că întrebările se puneau tocmai la temele care oricum stârneau discuții. Din patru dintre studii am citit doar rezumatul.",
    tags: ["emoji", "hashtag", "hashtaguri", "gensler", "pancer", "mcshane"],
    related: ["vizualizari-nu-vanzari", "cere-pasul", "goodhart", "plangere-ascultata"],
    protocols: [
      {
        cite: "de Vries, Gensler & Leeflang, J. Interactive Marketing, 2012",
        n: "355 de postări ale 11 mărci",
        result:
          "Întrebarea din postare a mers cu mai multe comentarii (0,968) și cu mai puține aprecieri (−0,193). O legătură, nu o cauză.",
        status: "mic",
      },
      {
        cite: "McShane, Pancer, Poole & Deng, J. Interactive Marketing, 2021",
        n: "nu e un experiment cu N citit aici. Rezumatul nu spune câte postări",
        result:
          "La vedetele și mărcile cele mai urmărite, postările cu emoji au avut mai multe aprecieri și distribuiri.",
        status: "mic",
      },
      {
        cite: "Pancer & Poole, Social Influence, 2016",
        n: "nu e un experiment cu N citit aici. Rezumatul nu spune câte postări, ale doi candidați",
        result:
          "Hashtagurile, linkurile și numele altor conturi au mers cu mai puține aprecieri și distribuiri.",
        status: "mic",
      },
    ],
  },
  {
    id: "cod-nefolosit",
    domain: "strategie",
    node: "str",
    title: "Oferta pe e-mail crește cumpărăturile și la cei care nu folosesc reducerea",
    kicker: "Sahni, Zou & Chintagunta, Management Science, 2017",
    summary:
      "În 70 de teste ale unui site de bilete, oamenii cărora li s-a trimis o reducere pe e-mail au cheltuit în medie cu 37% mai mult cât a ținut oferta, dar 90% din câștig n-a trecut prin reducere. E-mailul a lucrat ca o reclamă, nu doar ca un preț mai mic. O parte din câștig a rămas și în săptămâna de după. De aceea numărul de coduri folosite spune prea puțin.",
    mechanism:
      "E-mailul îi amintește omului că magazinul există și că voia ceva de acolo. Unii intră pentru ofertă și iau altceva. Așa citesc autorii rezultatul; ce au gândit oamenii nu s-a măsurat.",
    substrate:
      "Nu e un scaner. S-au numărat banii cheltuiți de cei care au primit oferta și de cei care, trași la sorți, n-au primit-o.",
    evidence:
      "Management Science, 2017, 63:2688–2705 (am citit rezumatul). 70 de experimente ale unei platforme mari de revândut bilete. Cheltuiala medie a crescut cu 3,03 dolari, adică 37,2%, cât a ținut oferta, iar în săptămâna de după cu încă 1,55 dolari. Puțini au folosit reducerea; 90% din câștig a venit altfel. Au crescut și cumpărăturile la bilete pentru care oferta nu se aplica. Efectul a fost mai mare la cei care cheltuiseră mult înainte și la cei care nu cumpăraseră nimic în anul dinaintea ofertei. Rezumatul nu spune câți oameni au fost și nu dă intervale.",
    signature: "„Am intrat pentru reducere și am luat altceva.”",
    recognize:
      "Raportul numără codurile folosite și spune că oferta a mers prost. Lipsește întrebarea: cât au cumpărat cei cărora nu li s-a trimis nimic?",
    design:
      "Ține deoparte, la întâmplare, o zecime din listă și nu-i trimite oferta. După o săptămână de la încheiere, împarte banii cheltuiți la toți oamenii din fiecare grup și compară. Încearcă și un e-mail fără reducere: dacă vinde aproape la fel, ai dat reducerea degeaba. La SMS și la reclamele cu ofertă fă aceeași socoteală; acolo nu știm dacă iese la fel. Zecimea și e-mailul fără reducere sunt sfatul nostru.",
    refuse:
      "Nu trimite o reducere fără condițiile ei: ele trebuie să fie clare și ușor de găsit (Legea 365/2002, art. 6). Nu umfla prețul dinainte ca să arăți un procent mai mare.",
    limits:
      "E o singură firmă, care revinde bilete, adică lucruri pe care le cumperi rar. Cu reduceri trimise des, oamenii pot învăța să le aștepte. Am citit doar rezumatul. Testul spune că oferta a crescut banii încasați, nu că a crescut câștigul după ce scazi reducerea.",
    tags: ["cupon", "voucher", "sahni", "chintagunta"],
    related: [
      "cel-mult-cateva-reduceri",
      "vizualizari-nu-vanzari",
      "newsletter-rar",
      "reamintirile",
    ],
    protocols: [
      {
        cite: "Sahni, Zou & Chintagunta, Management Science, 2017",
        n: "70 de experimente pe o platformă mare de bilete",
        result:
          "Oferta pe e-mail a crescut cheltuiala medie cu 37,2% cât a ținut. 90% din câștig n-a trecut prin reducere, iar o parte a continuat o săptămână.",
        status: "ține",
      },
    ],
  },
];
