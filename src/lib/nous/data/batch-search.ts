import type { Entry } from "@/lib/nous/types";

// Ce se întâmplă de la căutarea pe Google până la pagina magazinului.
export const batchSearch: Entry[] = [
  {
    id: "ecoul-interogarii",
    domain: "strategie",
    node: "amy",
    title: "Titlurile cu vorbele căutate strâng mai multe clicuri",
    kicker: "Yue, Patel & Roehrig, WWW, 2010 · Rutz & Trusov, 2011",
    summary:
      "Pe Google, rezultatele care au în titlu cuvintele scrise de om au fost apăsate mai des, chiar și când pagina din spate nu era mai bună. Aceleași cuvinte puse în descrierea de sub titlu au contat mult mai puțin. La reclame s-a văzut ceva asemănător, la o firmă cu tonuri de apel: titlul cu vorba căutată a mers cu ceva mai multe clicuri. Toate astea sunt clicuri, nu vânzări.",
    mechanism:
      "Omul are deja o vorbă în minte și trece repede peste listă. Când își vede vorba în titlu, crede probabil că acolo e răspunsul. Cercetătorii numesc asta „miros de informație”: mergi după semnele care par să ducă la ce cauți. E o explicație veche, propusă de Pirolli și Card în 1999. Studiile de aici au numărat clicuri, nu gânduri.",
    substrate:
      "Nu e un scaner. S-au numărat clicuri pe rezultatele din căutări și pe reclame. Niciun studiu de aici n-a legat cuvintele din titlu de vânzări.",
    evidence:
      "Yue, Patel și Roehrig, World Wide Web Conference, 2010, p. 1011–1018, citit pe secțiuni: 439.246 de clicuri pe Google, din august 2009. Rezultatele vecine își schimbau locul la întâmplare, iar la circa 1.100 de perechi niște oameni au judecat separat care pagină e mai bună. La aceeași calitate și pe același loc, fiecare cuvânt căutat în plus în titlu a crescut șansele de clic de 1,16 ori (coeficient 0,150 ± 0,120), iar în descriere de 1,04 ori, nesigur. Paginile acelea nu fuseseră judecate mai bune (1,02, nesigur). Clarke, Agichtein, Dumais și White, SIGIR, 2007, p. 135–142, citit pe secțiuni: aproape 5.000 de perechi de pe motorul Microsoft în care rezultatul de jos era apăsat mai des decât cel de deasupra lui. Când cele două titluri nu aveau la fel de multe cuvinte căutate, cel de jos avea mai multe în 58,8% din cazuri, față de 48,5% la perechile obișnuite (p < 0,0001). Rutz și Trusov, Marketing Science, 2011, 30:789–800, citit pe secțiuni: reclamele Google ale unui vânzător de tonuri de apel, 80 de cuvinte-cheie, adică de căutări pe care plătea, 20 de zile din 2007, în medie 3.555 de afișări și 487 de clicuri pe zi. Vorba căutată pusă în titlu a mers cu 7,9% mai multe clicuri; pusă sub titlu, cu nimic sigur. Un cuvânt mai puțin în titlu a mers cu 2,2% mai multe clicuri. Reisenbichler, Reutterer și Schweidel, Marketing Science, 2025, 45:123–141 (citită varianta de lucru din 2023): două luni de reclame Google, 151.089 de afișări, 9.201 clicuri, la o școală de afaceri și la o firmă de IT. La școală, reclamele scrise pentru fiecare cuvânt-cheie au fost arătate mai des și au costat mai puțin pe clic decât cele obișnuite, făcute pentru toate (0,49 față de 0,56 euro), dar la o sută de afișări au fost apăsate mai rar (10,4 față de 14,0, socoteala noastră). Ideea de „miros” e din Pirolli și Card, Psychological Review, 1999, 106:643–675, pe care o știm doar din rezumatul altui studiu.",
    signature: "„Asta căutam.”",
    recognize:
      "Scrie în Google ce ar scrie cumpărătorul tău și citește doar titlurile. În care îți vezi vorbele? Dacă reclama ta spune „Calitate superioară” și nimic din ce ai scris, semnul lipsește.",
    design:
      "La o reclamă Google ai până la 15 titluri, fiecare de cel mult 30 de caractere. În câteva dintre ele pune exact ce scrie omul: „Rucsac laptop 15 inch” are 21. În celelalte spune altceva: prețul, livrarea, dovada. Google le amestecă singur, deci fiecare trebuie să se înțeleagă și fără celelalte. Căutările care cer lucruri diferite au nevoie de titluri diferite, nu de aceleași pentru toate. Pagina la care duce reclama să înceapă cu aceleași vorbe. La un e-mail de răspuns, pune în subiect vorbele din întrebarea omului. Câte titluri de fiecare fel, pagina și e-mailul sunt practica noastră, nu rezultatul studiilor.",
    refuse:
      "Nu pune în titlu un produs pe care nu îl ai, ca să prinzi căutarea. A anunța un produs la un preț și a refuza apoi să-l vinzi, ca să împingi altul, e practică înșelătoare: Legea 363/2007, anexa 1, punctul 6. Nu lăsa să se creadă că produsul tău e al altui producător: punctul 13.",
    limits:
      "Sunt clicuri, nu comenzi. Cuvintele din titlu n-au fost trase la sorți în niciunul dintre studii. Datele Google sunt din 2009 și sunt rezultate obișnuite, nu reclame; pe atunci vorbele căutate apăreau și îngroșate, iar asta putea să tragă ochiul. La reclame, dovada vine de la o singură firmă, din 2007. Dacă toate reclamele din listă repetă căutarea, nu știm ce te mai scoate în față.",
    tags: ["adwords", "keyword", "serp", "headline", "yue", "clarke", "rutz", "trusov", "pirolli"],
    related: ["cernerea-clicurilor", "ghicitul-titlurilor", "titluri-vagi", "o-privire"],
    protocols: [
      {
        cite: "Yue, Patel & Roehrig, World Wide Web Conference, 2010",
        n: "439.246 de clicuri pe Google; circa 1.100 de perechi de rezultate judecate și de oameni",
        result:
          "La aceeași calitate și pe același loc, fiecare cuvânt căutat în plus în titlu a crescut șansele de clic de 1,16 ori. În descriere, nimic sigur.",
        status: "mic",
      },
      {
        cite: "Rutz & Trusov, Marketing Science, 2011",
        n: "80 de cuvinte-cheie ale unei singure firme, 20 de zile, în medie 3.555 de afișări pe zi",
        result:
          "Vorba căutată pusă în titlul reclamei a mers cu 7,9% mai multe clicuri. Pusă în textul de sub titlu, cu nimic sigur.",
        status: "mic",
      },
      {
        cite: "Clarke, Agichtein, Dumais & White, SIGIR, 2007",
        n: "aproape 5.000 de perechi de rezultate de pe motorul de căutare Microsoft",
        result:
          "Când rezultatul de jos îl bătea pe cel de sus, titlul lui avea mai des mai multe cuvinte căutate: 58,8% din cazuri, față de 48,5% la perechile obișnuite.",
        status: "mic",
      },
    ],
  },
  {
    id: "titluri-vagi",
    domain: "strategie",
    node: "str",
    title: "Titlul cu mister ajută doar până la un punct",
    kicker: "Aubin Le Quéré & Matias, Scientific Reports, 2025",
    summary:
      "La aproape 9.000 de teste cu titluri de articole, cel mai bine au mers cele de la mijloc: nici prea vagi, nici cu tot răspunsul în ele. Diferențele sunt mici, cam de o zecime de punct procentual. Testele vin de pe un site cunoscut tocmai pentru titluri care ațâță, iar articolele erau gratuite. La o reclamă, clicul dat din curiozitate îl plătești, chiar dacă omul nu voia să cumpere nimic.",
    mechanism:
      "Dacă nu înțelegi nimic din titlu, n-ai de ce să fii curios. Dacă ai aflat deja tot, nu mai ai pentru ce să intri. La mijloc rămâne o întrebare la care simți că poți primi răspuns. Așa explică autorii, iar cifrele se potrivesc, dar curiozitatea în sine n-au măsurat-o.",
    substrate:
      "Nu e un scaner. S-au numărat clicuri pe titluri. Cât de concret e un titlu l-a socotit un program, după cuvinte; nota lui se potrivea destul de bine cu a oamenilor (r = 0,61).",
    evidence:
      "Aubin Le Quéré și Matias, Scientific Reports, 2025, 15:994, citit: plan scris dinainte, 8.977 de teste cu 35.910 titluri de pe Upworthy, din 2013–2015, cu cititorii împărțiți la întâmplare. Când toate titlurile unui test erau foarte vagi, modelul dă 0,91% clicuri la cel mai concret și 0,86% la cel mai vag. Când toate erau foarte concrete, e invers: 1,06% față de 1,17%. Prea vagi erau titlurile din 8,7% dintre teste, prea concrete cele din 50,9%. Nouă rezultate mai vechi, adunate de autori, se bat cap în cap: la trei misterul strică, la două ajută, la patru nu se vede nimic sigur. Banerjee și Urminsky, Marketing Science, 2025, 44:566–592 (am citit rezumatul și o variantă din 2021, pe o parte din date), tot pe Upworthy: titlurile cu „el”, „ea” sau „asta” lăsate nelămurite au strâns mai multe clicuri, la fel cele cu numere, iar cele care pun o întrebare sau promit o lecție, mai puține. Lai și Farbrot, Social Influence, 2014, 9:289–299 (am citit rezumatul), două experimente pe teren: titlurile-întrebare au strâns mai mulți cititori decât cele obișnuite, dar nu la orice subiect. Kuiken, Schuth, Spitters și Marx, Digital Journalism, 2017, 5:1300–1314 (am citit rezumatul), la un chioșc digital: cele mai multe trucuri de momeală au crescut clicurile dintr-un newsletter. La 22% dintre testele Upworthy împărțirea la întâmplare pare stricată; cei care țin arhiva spun că rezultatele publicate nu s-au schimbat după ce au fost scoase.",
    signature: "„Bine, dar despre ce e vorba?”",
    recognize:
      "Citește titlul singur, fără poză și fără text. Nu poți spune despre ce e: prea vag. Poți povesti deja tot ce urmează: n-ai lăsat niciun motiv să intre cineva.",
    design:
      "La un articol, un clip sau un e-mail, spune limpede despre ce e vorba și lasă pe dinafară un singur lucru, pe care îl dai imediat după clic: „Am spălat rucsacul de 30 de ori. Iată ce a cedat primul”, dacă chiar ai făcut proba. Într-o reclamă Google nu lăsa nimic pe dinafară: produsul, prețul și termenul să se vadă din titluri. Proba: arată titlul cuiva și întreabă „Despre ce e?”. Dacă nu știe, mai pune un cuvânt concret. Partea despre Google și proba sunt ale noastre, nu din studiu.",
    refuse:
      "Nu ascunde ce vinzi ca să obții clicul și nu promite un răspuns care nu vine. Google nu acceptă reclame de felul „Apasă ca să afli” sau „Nu o să-ți vină să crezi”. Un titlu care păcălește e acțiune înșelătoare chiar dacă fiecare cuvânt e adevărat: Legea 363/2007, articolul 6.",
    limits:
      "E un singur site, în engleză, din 2013–2015, iar cititorii lui erau obișnuiți cu titluri care ațâță; autorii spun ei înșiși că asta poate schimba rezultatul. S-au numărat clicuri pe articole gratuite, nu comenzi. Despre întrebarea pusă în titlu studiile se contrazic. N-am găsit un test la fel de mare pe reclame la produse.",
    tags: ["clickbait", "upworthy", "headline", "matias", "urminsky", "farbrot", "kuiken"],
    related: ["gol-curiozitate", "ghicitul-titlurilor", "ecoul-interogarii", "o-privire"],
    protocols: [
      {
        cite: "Aubin Le Quéré & Matias, Scientific Reports, 2025",
        n: "8.977 de teste cu 35.910 titluri, de pe un singur site",
        result:
          "Titlul mai concret câștigă când toate sunt vagi (0,91% față de 0,86% clicuri) și pierde când toate sunt foarte concrete (1,06% față de 1,17%).",
        status: "mic",
      },
      {
        cite: "Banerjee & Urminsky, Marketing Science, 2025",
        n: "nu e un experiment cu N citit aici. Mii de teste de pe Upworthy; rezumatul nu dă numărul",
        result:
          "Sfaturile din studii și din industrie despre titluri nu arată mereu direcția bună. În varianta din 2021, întrebarea din titlu scădea clicurile, iar numerele le creșteau.",
        status: "mic",
      },
      {
        cite: "Lai & Farbrot, Social Influence, 2014",
        n: "nu e un experiment cu N citit aici. Două experimente pe teren; rezumatul nu spune câți oameni",
        result:
          "Titlurile-întrebare au strâns mai mulți cititori decât cele obișnuite, dar efectul a depins de subiect.",
        status: "contestat",
      },
    ],
  },
  {
    id: "ghicitul-titlurilor",
    domain: "strategie",
    node: "acc",
    title: "Nici ziariștii n-au ghicit ce titlu câștigă",
    kicker: "Shulman, Markowitz & Rogers, Science Advances, 2024",
    summary:
      "Puși să spună care dintre două titluri a strâns mai multe clicuri, cei care scriu pentru public au nimerit cam jumătate, ca la datul cu banul. Nici un program care cântărea cuvintele n-a făcut mult mai bine: 54 din 100. La peste 30.000 de teste, titlul scris mai simplu a avut un avantaj, dar foarte mic. De aceea merită să scrii mai multe titluri diferite și să le probezi.",
    mechanism:
      "Oamenii trec repede peste multe titluri și se opresc probabil la cele care se înțeleg fără efort. Cei care scriu titluri nu citesc așa: în experiment, ei au ales și au recunoscut titlurile complicate la fel de bine ca pe cele simple. Poate de aceea nu simt ce simte cititorul. E explicația autorilor.",
    substrate:
      "Nu e un scaner. S-au numărat clicuri pe titluri de ziar, iar în experimente, titluri alese pe ecran și titluri recunoscute. Nu s-au numărat cumpărături.",
    evidence:
      "Shulman, Markowitz și Rogers, Science Advances, 2024, 10(23):eadn2555, citit pe secțiuni: 7.371 de teste de la The Washington Post, cu 19.926 de titluri, și 22.664 de la Upworthy, cu 105.551. Un program a socotit cât de simplu e titlul: vorbe obișnuite, citire ușoară, puține litere. Legătura cu clicurile: r = 0,055 la ziar și 0,022 la Upworthy, amândouă p < 0,001. Într-un experiment cu 524 de oameni, titlurile simple au fost alese mai des (raport de șanse 2,83) și recunoscute mai bine (d = 0,55). În alt experiment au fost chemați 249 de oameni care scriu pentru public, cei mai mulți ziariști; la ei diferența n-a apărut, iar din șase perechi au ghicit în medie 3,09 câștigători, adică la noroc (p = 0,43). Gligorić, Lifchits, West și Anderson, PLOS ONE, 2023, 18:e0281682, citit pe secțiuni: 24.333 de perechi de titluri de pe Upworthy, plan scris dinainte. Un model care știa lungimea, tonul și felul cuvintelor a ghicit câștigătorul în 54% din cazuri. Cât de ușor se citește titlul n-a contat sigur (0,02, p = 0,17), iar cele mai lungi au câștigat ceva mai des (0,07, p < 0,001). Kuiken, Schuth, Spitters și Marx, Digital Journalism, 2017 (am citit rezumatul): din trucurile folosite în titlu nu se poate ghici cât de bine merge.",
    signature: "„Ăsta sigur merge.” Apoi a câștigat celălalt.",
    recognize:
      "Cineva alege titlul după gust și nimeni nu spune ce se va număra. Sau toate cele 15 titluri zic același lucru cu alte vorbe.",
    design:
      "Scrie mai multe titluri cu adevărat diferite, nu unul șlefuit o săptămână: unul cu ce caută omul, unul cu prețul, unul cu ziua livrării, unul cu o dovadă, unul cu necazul care trece. Folosește vorbe pe care le-ar spune și un vecin: „Încape laptopul de 15 inch”, nu „Compartiment dedicat pentru dispozitive”. Apoi lasă cifrele să aleagă și numără comenzile, nu doar clicurile. La un e-mail, trimite două subiecte la două bucăți mici din listă, trase la sorți, și pe cel mai bun la restul. Cele cinci feluri de titluri sunt propunerea noastră; studiile au numărat clicuri la știri.",
    refuse:
      "Nu da clientului un titlu „câștigător” sau un scor făcut de un program ca pe o certitudine. Nu păstra o minciună fiindcă aduce clicuri: rămâne acțiune înșelătoare, Legea 363/2007, articolul 6.",
    limits:
      "Sunt știri și articole gratuite, în engleză, din SUA, nu reclame la produse. Avantajul titlului simplu e foarte mic, iar altă echipă, pe aceleași date Upworthy, nu l-a găsit. Că ziariștii nu ghicesc stă pe șase perechi de titluri. N-am găsit un test de felul ăsta pe titluri Google sau în română.",
    tags: ["headline", "upworthy", "shulman", "markowitz", "gligoric", "kuiken"],
    related: ["titluri-vagi", "ecoul-interogarii", "fluenta-adevar", "vizualizari-nu-vanzari"],
    protocols: [
      {
        cite: "Shulman, Markowitz & Rogers, Science Advances, 2024",
        n: "30.035 de teste cu titluri; în experimente, 524 de oameni și alți 249 care scriu pentru public",
        result:
          "Titlul mai simplu câștigă ceva mai des (r = 0,055 la ziar, 0,022 la Upworthy). Cei care scriu pentru public au ghicit 3,09 titluri câștigătoare din 6, ca la noroc.",
        status: "mic",
      },
      {
        cite: "Gligorić, Lifchits, West & Anderson, PLOS ONE, 2023",
        n: "24.333 de perechi de titluri de pe Upworthy",
        result:
          "După lungime, ton și felul cuvintelor, câștigătorul s-a ghicit în 54% din cazuri. Cât de ușor se citește titlul n-a contat sigur.",
        status: "mic",
      },
    ],
  },
  {
    id: "cernerea-clicurilor",
    domain: "strategie",
    node: "pfc",
    title: "Vorbele care aduc clicuri nu aduc mereu și comenzi",
    kicker: "Haans, Raassens & van Hout, Marketing Letters, 2013",
    summary:
      "La niște reclame din căutări, cifrele și părerea unui specialist au strâns mai multe clicuri, dar explicația de ce ajută produsul a adus mai multe comenzi sau cereri la suta de clicuri. Nici îndemnul din reclamă nu ajută mereu: într-un alt test, felul de a scrie care aducea cele mai puține clicuri aducea și cele mai multe comenzi sau cereri. La căutări plătești fiecare clic, deci contează cine intră, nu doar câți. Studiile sunt puține, așa că ia-le ca pe un semn.",
    mechanism:
      "Reclama nu doar cheamă, ci și alege cine intră. O cifră mare sau numele unui specialist îi atrage probabil și pe cei care doar se uită. Explicația îi oprește pe cei care înțeleg că produsul nu e pentru ei. Autorii celui de-al doilea studiu scriu că au găsit primele semne pentru o asemenea alegere, nu o dovadă.",
    substrate:
      "Nu e un scaner. S-au numărat clicuri și „conversii”, adică pasul pe care firma îl voia după clic: o comandă, o înscriere, o cerere. Rezumatele nu spun care.",
    evidence:
      "Haans, Raassens și van Hout, Marketing Letters, 2013, 24:151–163 (am citit rezumatul, care nu dă numărul reclamelor și nici mărimea efectului): reclamele cu părerea unui specialist sau cu cifre au avut rate de clic mai mari decât cele cu explicația cauzei, iar cele cu explicația, rate de conversie mai mari decât toate celelalte. Schlangenotto și Kundisch, conferința ECIS, 2016 (am citit rezumatul), un experiment pe teren: îndemnul la acțiune nu îmbunătățește neapărat reclama plătită din căutări, iar o anumită formulare a adus cele mai puține clicuri și cele mai multe conversii. Aceiași, conferința HICSS, 2017 (am citit rezumatul): un text mai scurt nu e mereu mai bun, iar oamenii răspund altfel după ce au căutat. Rutz și Trusov, Marketing Science, 2011, 30:789–800, citit pe secțiuni: la o firmă cu tonuri de apel, reclamele cu îndemn au strâns cu 32,9% mai multe clicuri; dacă au adus și mai multe abonări nu s-a calculat. Rutz, Sonnier și Trusov, Journal of Marketing Research, 2017, 54:885–900, citit pe secțiuni: 284 de reclame text pentru aceeași lampă, comparate două câte două de oameni pe internet. Au fost alese mai des pentru clic cele care trezesc interes și dorință și îndeamnă la un pas; că fac marca mai cunoscută n-a contat. Prima din clasament avea în titlu numele exact al produsului, iar dedesubt livrarea gratuită și sute de modele.",
    signature: "„Am intrat, m-am uitat, n-aveam ce face acolo.”",
    recognize:
      "Reclama are multe clicuri și puține comenzi. Citește-o ca unul care nu are nevoie de produs. Te-ar face să intri? Atunci plătești și pentru el.",
    design:
      "Scrie titluri pentru două treburi și socotește-le separat. Unele cheamă: o cifră sau părerea unui specialist, amândouă adevărate. Altele aleg: de ce ajută, pentru cine e, cât costă. „Pereți dubli: ține cald 6 ore” are 29 de caractere și spune și cât, și de ce. În contul Google compară costul pe comandă, nu rata de clic. Într-un mesaj de ofertă fă la fel și pune lângă promisiune motivul: „nu intră apa, cusăturile sunt lipite”. Nu te baza pe „Comandă acum” ca să vândă singur. Prețul folosit ca sită e ideea noastră; n-am găsit un studiu care s-o probeze la căutări.",
    refuse:
      "Nu pune o cifră sau un specialist pe care nu îi ai doar fiindcă aduc clicuri. Că produsul e agreat sau aprobat de cineva, când nu e adevărat, stă pe lista neagră: Legea 363/2007, anexa 1, punctul 4.",
    limits:
      "Dovada e subțire. Primele două studii le-am citit doar în rezumat: nu știm ce produse erau, câte reclame și cât de mare e diferența. N-am găsit pe nimeni care să le fi repetat, iar autorii primului îl numesc ei înșiși explorator. La reclamele TV, un îndemn clar a mers cu mai multe vizite și vânzări, deci îndemnul nu e de aruncat; vezi „Când ceri un pas clar, unii îl fac pe loc”.",
    tags: ["ctr", "conversie", "adwords", "haans", "raassens", "schlangenotto", "kundisch", "rutz"],
    related: ["cere-pasul", "ecoul-interogarii", "mai-multe-dovezi", "vizualizari-nu-vanzari"],
    protocols: [
      {
        cite: "Haans, Raassens & van Hout, Marketing Letters, 2013",
        n: "nu e un experiment cu N citit aici. Rezumatul nu spune câte reclame sau câte clicuri",
        result:
          "Părerea specialistului și cifrele au adus mai multe clicuri, explicația cauzei mai multe comenzi sau cereri la suta de clicuri. Mărimea nu e în rezumat.",
        status: "mic",
      },
      {
        cite: "Schlangenotto & Kundisch, ECIS, 2016",
        n: "nu e un experiment cu N citit aici. Un experiment pe teren cu reclame din căutări; rezumatul nu dă numere",
        result:
          "Îndemnul la acțiune nu îmbunătățește neapărat reclama. O anumită formulare a adus cele mai puține clicuri și cele mai multe conversii.",
        status: "mic",
      },
      {
        cite: "Rutz & Trusov, Marketing Science, 2011",
        n: "80 de cuvinte-cheie ale unei singure firme, 20 de zile, în medie 3.555 de afișări pe zi",
        result:
          "Reclamele cu îndemn au strâns cu 32,9% mai multe clicuri. Dacă îndemnul aduce și abonări nu s-a calculat.",
        status: "mic",
      },
    ],
  },
  {
    id: "treapta-licitata",
    domain: "strategie",
    node: "amy",
    title: "Primul loc din căutări aduce mai puțin decât pare",
    kicker: "Narayanan & Kalyanam, Marketing Science, 2015 · Ursu, 2018",
    summary:
      "O reclamă pusă mai sus în Google e apăsată mai des, dar câștigul adevărat e mult mai mic decât arată o simplă comparație între locuri. Reclamele bune stau oricum mai sus, așa că locul primește laude pentru munca lor. De pe locul trei pe doi nu s-a câștigat nimic, deși costa mai mult. Cine a apăsat pare să cumpere cam la fel de des, oriunde ar fi fost reclama, dar aici studiile nu cad toate de acord. Cel mai mult ajută locul de sus firmele puțin cunoscute.",
    mechanism:
      "Lista se citește de sus, iar locul bun te face mai ușor de găsit. Nu face produsul mai bun. O firmă cunoscută e recunoscută și mai jos; una necunoscută are probabil nevoie să-i stea omului în drum. Testul cu hoteluri a găsit chiar asta: locul scurtează căutarea, nu schimbă cât îți place ce ai găsit.",
    substrate: "Nu e un scaner. S-au numărat clicuri, comenzi, rezervări și bani plătiți pe clic.",
    evidence:
      "Narayanan și Kalyanam, Marketing Science, 2015, 34:388–407 (am citit rezumatul și articolul universității): reclamele Google a patru magazine mari, foste concurente. S-au comparat situațiile în care o reclamă prindea la limită un loc mai sus cu cele în care îl pierdea la limită. Primul loc de deasupra rezultatelor și primul din dreapta au avut cu circa 20% mai multe clicuri decât următorul; de pe trei pe doi, nimic. Comparațiile simple arată uneori de trei-patru ori mai mult. Jeziorski și Moorthy, Management Science, 2018, 64:1365–1383 (am citit rezumatul), pe motorul Microsoft, la căutări de aparate foto: pe locul 1 față de 2, un magazin puțin cunoscut strânge cu 30–50% mai multe clicuri, unul foarte cunoscut cu 0–13%. Ursu, Marketing Science, 2018, 37:530–552 (am citit rezumatul): pe Expedia, hotelurile au fost așezate la întâmplare; locul a schimbat ce deschid oamenii, nu și ce cumpără după ce au deschis. Herrmann și Möller, document de lucru, Universitatea Paderborn, 2014, citit pe secțiuni: 7.048 de cuvinte-cheie ale cinci magazine germane, apoi un test de opt săptămâni pe Google, cu 198 de cuvinte trase la sorți. Cele coborâte au stat în medie pe locul 2,96, celelalte pe 1,65. Au strâns mai puține clicuri, dar cam tot atâtea comenzi la suta de clicuri. O comandă a costat 16,59 euro în loc de 24,61, însă sunt doar 24 și 30 de comenzi. Google scria și el, în 2009, că rata de cumpărare diferă cu mai puțin de 5% între locuri; el vinde locurile. Altfel spun două studii pe câte un comerciant: Agarwal, Hosanagar și Smith, Journal of Marketing Research, 2011, 48:1057–1073 (citit pe secțiuni), că rata crește mai jos în listă; Ghose și Yang, Management Science, 2009, 55:1605–1622 (am citit rezumatul), că scade.",
    signature: "„Suntem primii pe Google. De ce nu vindem mai mult?”",
    recognize:
      "Cineva vrea „să fim primii” și nu știe cât îl costă o comandă de pe locul întâi și cât una de pe locul trei.",
    design:
      "Nu cere locul întâi, cere costul pe comandă. Trage la sorți jumătate din cuvintele-cheie, scade la ele cât ești dispus să plătești pe clic și lasă așa câteva săptămâni. Compară banii dați pe o comandă, cu măcar 30 de comenzi de fiecare parte; pragul e regula casei. Dacă firma ta e puțin cunoscută, locul de sus merită mai mult, mai ales la căutări generale, ca „rucsac laptop”. Mai jos în listă, titlul duce tot greul: fă-l limpede. La un loc promovat plătit pe un site de anunțuri sau într-un newsletter, fă aceeași socoteală: o săptămână cu, una fără. Partea asta e prelungirea noastră.",
    refuse:
      "Nu vinde cuiva „locul 1” ca pe o garanție de vânzări. Nu plăti pentru un loc mai sus într-o listă de rezultate care nu spune că e plătit: Legea 363/2007, anexa 1, punctul 24.",
    limits:
      "Cele mai multe date sunt de acum peste zece ani, când reclamele stăteau și în dreapta paginii. Sunt mai ales magazine mari, din SUA și Germania; la hoteluri, lista nu era de reclame. Dacă rata de cumpărare se schimbă cu locul nu e lămurit. Testul german are prea puține comenzi ca să fie sigur. Locul de sus aduce totuși cei mai mulți oameni, deci nu e inutil.",
    tags: [
      "serp",
      "adwords",
      "ranking",
      "bidding",
      "narayanan",
      "kalyanam",
      "ursu",
      "expedia",
      "jeziorski",
    ],
    related: ["brand-licitat", "ecoul-interogarii", "marime-si-centru", "pozitie-seriala"],
    protocols: [
      {
        cite: "Narayanan & Kalyanam, Marketing Science, 2015",
        n: "patru magazine mari cu reclame pe Google; rezumatul nu spune câte zile sau căutări",
        result:
          "Locul aduce clicuri, dar mult mai puține decât arată comparația simplă și numai pe unele trepte. Contează mai mult la firmele mai mici.",
        status: "mic",
      },
      {
        cite: "Ursu, Marketing Science, 2018",
        n: "nu e un experiment cu N citit aici. Căutări de hoteluri pe Expedia, cu ordinea trasă la sorți",
        result:
          "Locul schimbă ce hoteluri deschid oamenii, nu și ce cumpără după ce le-au deschis.",
        status: "ține",
      },
      {
        cite: "Herrmann & Möller, Universitatea Paderborn, document de lucru, 2014",
        n: "7.048 de cuvinte-cheie ale cinci magazine; test cu 198 de cuvinte, opt săptămâni",
        result:
          "Mai jos în listă: mai puține clicuri, cam tot atâtea comenzi la suta de clicuri, cost mai mic pe comandă (16,59 față de 24,61 euro), dar din numai 24 și 30 de comenzi.",
        status: "mic",
      },
    ],
  },
  {
    id: "brand-licitat",
    domain: "strategie",
    node: "hip",
    title: "Reclama pe numele tău merită când altul stă deasupra ta",
    kicker: "Simonov, Nosko & Rao, Marketing Science, 2018 · Blake et al., 2015",
    summary:
      "Când cineva te caută pe nume și niciun concurent nu plătește acolo, reclama ta aduce aproape numai oameni care te găseau și fără ea. Dacă însă un concurent stă pe primul loc plătit și tu n-ai reclamă, îți ia între 18 și 42 de clicuri din 100. Cu reclama ta deasupra, ceilalți mai iau cel mult 5. La un site de mașini pe numele căruia plăteau și concurenții, oprirea reclamei a pierdut peste jumătate dintre vizitele aduse de ea. S-au numărat clicuri și vizite, nu vânzări.",
    mechanism:
      "Cine îți scrie numele vrea de obicei să ajungă la tine și apasă pe primul link care pare să ducă acolo. Fără concurenți, reclama ta stă chiar peste linkul tău gratuit și îi ia clicurile. Cu un concurent deasupra, unii apasă la el, poate doar fiindcă e primul. E o explicație probabilă; ce gândeau oamenii nu s-a măsurat.",
    substrate:
      "Nu e un scaner. S-au numărat clicurile care ajung pe site-ul mărcii, plătite și gratuite, când reclamele erau arătate sau ascunse la întâmplare.",
    evidence:
      "Simonov, Nosko și Rao, Marketing Science, 2018, 37:200–215, citit pe secțiuni: experiment pe Bing cu 2.517 mărci. La 824 de mărci care își fac mereu reclamă pe nume, fără concurenți în listă, reclama a adus în plus 2,27% trafic, iar la cele foarte cunoscute aproape nimic. Cam 60% dintre clicuri treceau prin linkul plătit; cu trei concurenți în listă, 84%. Concurenții de pe locurile 2–4 au luat 1–5% din clicuri. La 181 de mărci fără reclamă, cu un concurent pe primul loc, s-au pierdut 18–42%. Blake, Nosko și Tadelis, Econometrica, 2015, 83:155–174, citit pe secțiuni în varianta autorilor: când eBay și-a oprit reclamele pe numele lui, pe motorul Microsoft, 99,5% dintre clicurile pierdute au venit prin linkul gratuit. Coviello, Gneezy și Goette, CESifo, document de lucru 6684, 2017, citit pe secțiuni: Edmunds, un site american despre mașini cu concurenți care plăteau pe numele lui, și-a oprit reclamele pe nume, pe Bing și Yahoo, în jumătate din 210 zone; peste jumătate dintre vizitele aduse de ele s-au pierdut. Altfel a ieșit la Golden și Horton, Management Science, 2021, 67:342–362 (am citit rezumatul): o firmă și-a oprit reclamele Google în piețe trase la sorți, iar concurentul ei direct a câștigat surprinzător de puțin, chiar și la căutările pe numele ei.",
    signature: "„Plătesc ca să mă găsească cei care deja mă căutau.”",
    recognize:
      "Caută-ți numele pe un telefon care nu e al tău. Ce stă deasupra linkului tău gratuit: nimic, reclama ta sau a altcuiva?",
    design:
      "Fă proba asta în fiecare lună. Nu e nimeni deasupra și pagina ta iese prima: oprește reclama pe nume două săptămâni și uită-te la toate vizitele din căutare, plătite și gratuite la un loc. Dacă totalul nu scade, mută banii la căutările generale. E un concurent deasupra: păstreaz-o, cu numele tău în titlu și cu ce găsește omul numai la tine. Pe ambalaj, în postări și în clipuri scrie numele mereu la fel, ca să poată fi căutat. Proba de două săptămâni e a noastră, după modelul testului eBay.",
    refuse:
      "Nu scrie numele unui concurent în reclama ta ca să pară că ești el. A-l face pe om să creadă că produsul e al altui producător e practică înșelătoare: Legea 363/2007, anexa 1, punctul 13.",
    limits:
      "Sunt clicuri și vizite, nu vânzări. Testul mare e pe Bing, în SUA, cu mărci destul de căutate; cum e la un magazin abia deschis nu știm. Cele 18–42 de clicuri vin de la mărci care aleseseră singure să nu-și facă reclamă, deci pot fi altfel decât a ta. La altă firmă, concurentul n-a luat aproape nimic. Dacă numele tău e un cuvânt obișnuit, socoteala se schimbă.",
    tags: [
      "brand",
      "keyword",
      "bing",
      "ebay",
      "simonov",
      "nosko",
      "tadelis",
      "coviello",
      "adwords",
    ],
    related: ["treapta-licitata", "ecoul-interogarii", "mentiunea-sponsorizat"],
    protocols: [
      {
        cite: "Simonov, Nosko & Rao, Marketing Science, 2018",
        n: "2.517 mărci căutate pe Bing, cu reclame arătate sau ascunse la întâmplare",
        result:
          "Fără concurenți, reclama pe propriul nume aduce în plus 1–4% clicuri. Dacă marca n-are reclamă și un concurent stă primul, el ia 18–42% din clicuri.",
        status: "ține",
      },
      {
        cite: "Blake, Nosko & Tadelis, Econometrica, 2015",
        n: "un singur comerciant, eBay; căutările pe numele lui de pe motorul Microsoft, în 2012",
        result:
          "Când și-a oprit reclamele pe propriul nume, 99,5% dintre clicurile pierdute au venit prin linkul gratuit.",
        status: "ține",
      },
      {
        cite: "Coviello, Gneezy & Goette, CESifo, 2017",
        n: "105 zone cu reclama oprită, 105 cu ea pornită",
        result:
          "La Edmunds, un site pe numele căruia plăteau și concurenții, peste jumătate dintre vizitele aduse de reclama pe nume s-au pierdut când a fost oprită.",
        status: "mic",
      },
    ],
  },
  {
    id: "mentiunea-sponsorizat",
    domain: "strategie",
    node: "acc",
    title: "Eticheta de reclamă din căutări nu gonește mereu oamenii",
    kicker: "Sahni & Nair, Review of Economic Studies, 2020 · Sahni & Zhang, 2024",
    summary:
      "Într-o aplicație de restaurante, reclamele care spuneau că sunt reclame au adus mai multe apeluri decât aceleași reclame fără etichetă. Pe un motor de căutare, oamenii care vedeau mai multe reclame l-au folosit ceva mai mult, nu mai puțin. Un studiu mai vechi a găsit însă invers: când eticheta a devenit „reclamă plătită”, clicurile pe reclame au scăzut cu un sfert. Nu știm deci sigur în ce parte trage eticheta.",
    mechanism:
      "Unii cred probabil că cine plătește ca să fie văzut e serios, fiindcă se așteaptă ca oamenii să fie mulțumiți. Așa explică autorii de ce eticheta a ajutat mai mult la restaurantele cu puține note și la oamenii plecați din orașul lor. Alții văd în etichetă doar pe cineva care vrea să le vândă ceva. Pot lucra amândouă.",
    substrate:
      "Nu e un scaner. S-au numărat apeluri la restaurante, căutări și clicuri pe reclame.",
    evidence:
      "Sahni și Nair, Review of Economic Studies, 2020, 87:1529–1564, citit pe secțiuni: aplicația Zomato, 265.975 de oameni din 13 orașe din Asia, peste 600 de restaurante; cine vede eticheta s-a tras la sorți. Au sunat la restaurant 0,055% dintre cei cu etichetă și 0,031% dintre cei fără, adică 161 și 23 de apeluri (p = 0,002). Socotind și apelurile de mai târziu, diferența se micșorează: 0,252% față de 0,214%. Sahni și Zhang, Quantitative Marketing and Economics, 2024, 22:63–114 (citită o variantă din 2020): 3,3 milioane de oameni din SUA, două luni. Jumătate au văzut cu 20% mai multe reclame în mijlocul paginii; au căutat cu 2,47% mai mult decât ceilalți. Edelman și Gilchrist, Information Economics and Policy, 2012, 24:75–89 (am citit rezumatul): când etichetele „Sponsored links” și „Ads” au devenit „Paid Advertisements”, oamenii au apăsat cu 25%, respectiv 27% mai puține reclame, mai ales la căutările de cumpărături și mai ales cei cu puțină școală și puțină experiență pe internet.",
    signature: "„Scrie că e reclamă. Măcar știu.”",
    recognize:
      "Cineva îți propune să nu se vadă că ai plătit: un articol fără „publicitate”, un loc în clasament fără „promovat”.",
    design:
      "Nu te feri de etichetă și folosește restul reclamei ca să spui ce nu spune lista obișnuită: că ai deschis de curând, că livrezi azi, că ai atelier în oraș. La un loc promovat pe un site de anunțuri sau într-un ghid, cere să fie marcat și pune lângă el o dovadă: nota, garanția, adresa. Dacă ești puțin cunoscut, câștigul pare mai mare. La un influencer, scrie „Publicitate” de la început. Exemplele sunt ale noastre, nu din studii.",
    refuse:
      "Nu plăti un loc într-o listă de rezultate care nu spune că e plătit (Legea 363/2007, anexa 1, punctul 24) și nu publica un articol plătit fără să scrie asta (punctul 11). Nu face reclama să arate ca un rezultat obișnuit.",
    limits:
      "E contestat: două studii mari merg într-o parte, unul în cealaltă. La restaurante, câștigul stă pe puține apeluri, într-o singură aplicație, iar un apel nu e o comandă. Pe motorul de căutare s-a măsurat cât îl folosesc oamenii, nu cât cumpără. Pe Google, eticheta o pune Google; tu nu o poți schimba. Cum lucrează eticheta la postările plătite vezi la „Cunoașterea persuasiunii”.",
    tags: ["sponsorizat", "zomato", "sahni", "nair", "edelman", "gilchrist", "disclosure"],
    related: ["cunoastere-persuasiunii", "brand-licitat", "treapta-licitata"],
    protocols: [
      {
        cite: "Sahni & Nair, Review of Economic Studies, 2020",
        n: "265.975 de oameni într-o aplicație de restaurante din Asia",
        result:
          "Cu eticheta de reclamă au sunat 0,055% dintre oameni, fără ea 0,031%: 161 și 23 de apeluri. Mai târziu, diferența se micșorează.",
        status: "contestat",
      },
      {
        cite: "Sahni & Zhang, Quantitative Marketing and Economics, 2024",
        n: "3,3 milioane de oameni din SUA, două luni, un motor de căutare",
        result:
          "Cei care au văzut cu 20% mai multe reclame la mijlocul paginii au căutat cu 2,47% mai mult, nu mai puțin.",
        status: "contestat",
      },
      {
        cite: "Edelman & Gilchrist, Information Economics and Policy, 2012",
        n: "nu e un experiment cu N citit aici. Un experiment pe internet; rezumatul nu spune câți oameni",
        result:
          "Cu eticheta „reclamă plătită” în loc de „link sponsorizat”, oamenii au apăsat cu 25% mai puține reclame.",
        status: "contestat",
      },
    ],
  },
  {
    id: "retargeting-dinamic",
    domain: "strategie",
    node: "pfc",
    title: "Produsul exact în reclama de revenire ajută uneori, alteori strică",
    kicker: "Lambrecht & Tucker, Journal of Marketing Research, 2013 · Frick & Li, 2016",
    summary:
      "Reclama care îți arată exact produsul la care te-ai uitat a vândut mai slab decât una generală la un site de călătorii și mai bine la un mare magazin online. La călătorii, n-a mai pierdut la cei care trecuseră și pe la site-uri de recenzii, adică începuseră să compare. Chiar după vizită, reclama foarte personală e cea mai apăsată, apoi se stinge repede. Nu există un răspuns bun pentru toți.",
    mechanism:
      "La început omul știe doar că vrea „o vacanță la mare”, iar un hotel anume nu îi spune mare lucru. După ce a comparat, produsul exact îi scurtează drumul. Așa explică Lambrecht și Tucker. De ce a ieșit invers la magazinul online nu e lămurit; poate acolo oamenii știau mai repede ce vor. Ultima parte e presupunerea noastră.",
    substrate:
      "Nu e un scaner. S-au numărat clicuri și cumpărături după reclame arătate pe alte site-uri sau pe Facebook.",
    evidence:
      "Lambrecht și Tucker, Journal of Marketing Research, 2013, 50:561–576, citit pe secțiuni: 77.937 de oameni care se uitaseră la un hotel anume, 21 de zile; în fiecare zi vedeau, la întâmplare, fie o reclamă generală, cu plaja și marca, fie hotelul văzut și altele asemănătoare. În medie, reclama generală a adus mai multe cumpărături; în cifre absolute diferențele sunt mici, spun autorii. La cei care trecuseră pe un site de recenzii, reclama cu hotelul văzut n-a mai rămas în urmă. Frick și Li, conferința ICIS, 2016, citit pe secțiuni: un mare magazin online, pe Facebook, 28 de zile din mai 2015, 198.234 de oameni, 25.577 de clicuri, 1.070 de cumpărături. Produsul văzut a bătut reclama cu cele mai vândute trei produse din aceeași categorie, și la clicuri (0,742, p < 0,001), și la cumpărături (1,088, p < 0,001). Bleier și Eisenbeiss, Marketing Science, 2015, 34:669–688 (am citit rezumatul), două experimente mari pe teren: reclama foarte personală e cea mai apăsată chiar după vizită, dar una personală pe jumătate o întrece cu timpul. Tot ei, Journal of Retailing, 2015, 91:390–409 (am citit rezumatul): la un magazin în care oamenii au mai puțină încredere, reclama foarte personală nu pare mai utilă și stârnește împotrivire. Sahni, Narayanan și Kalyanam, Journal of Marketing Research, 2019, 56:401–418 (am citit rezumatul): la un magazin cu produse pentru casă, reclamele de revenire au adus înapoi cu 14,6% mai mulți oameni în patru săptămâni, iar o treime din efectul primei săptămâni a fost în prima zi.",
    signature: "„M-am uitat o dată la adidașii ăia și acum îi văd peste tot.”",
    recognize:
      "Ai ieșit de pe un magazin și, pe alt site, te așteaptă chiar produsul ăla. Întreabă-te: doar te uitai sau comparai deja?",
    design:
      "Împarte oamenii după cât au înaintat. Cui s-a uitat o dată arată-i categoria și marca: „Rucsacuri pentru laptop, de la 129 de lei”. Cui a pus în coș, a revenit sau a citit recenziile arată-i produsul exact. Fă-o în primele zile, apoi rărește. La un mesaj e la fel: cine întreabă „ce aveți?” primește trei variante, cine întreabă de un model primește modelul. Împărțirea asta e traducerea noastră; în studiu, semnul era vizita pe un site de recenzii. Dacă ai destui vizitatori, trage la sorți cele două reclame și numără comenzile.",
    refuse:
      "Nu urmări oamenii după boli, datorii sau credință. Platformelor online le e interzis să arate reclame pe baza unor profiluri făcute cu date sensibile: Regulamentul (UE) 2022/2065, articolul 26. Nu urmări pe cine a refuzat.",
    limits:
      "E contestat: cele două teste mari au ieșit pe dos. În călătorii oamenii caută mult și varietatea contează, spun chiar autorii, deci la produse luate repede poate fi altfel. La magazinul online, comparația n-a fost cu o reclamă de marcă, ci cu una pe categorie. Toate testele sunt de dinainte de 2020, iar pe Facebook platforma alege singură cui arată reclama.",
    tags: ["retargeting", "remarketing", "lambrecht", "tucker", "bleier", "eisenbeiss", "frick"],
    related: ["reamintire-grabita", "personalizare-vizibila", "saturatia-reclamei", "reactanta"],
    protocols: [
      {
        cite: "Lambrecht & Tucker, Journal of Marketing Research, 2013",
        n: "77.937 de oameni, 21 de zile, un singur site de călătorii",
        result:
          "În medie, reclama generală a vândut mai bine decât cea cu hotelul văzut. La cei care trecuseră pe un site de recenzii, cea cu hotelul văzut n-a mai rămas în urmă.",
        status: "contestat",
      },
      {
        cite: "Frick & Li, ICIS, 2016",
        n: "198.234 de oameni, 1.070 de cumpărături, un singur magazin online",
        result:
          "Produsul văzut a adus mai multe clicuri și mai multe cumpărături decât reclama cu produse din aceeași categorie.",
        status: "contestat",
      },
      {
        cite: "Bleier & Eisenbeiss, Marketing Science, 2015",
        n: "nu e un experiment cu N citit aici. Două experimente mari pe teren și două în laborator; rezumatul nu spune câți oameni",
        result:
          "Reclama foarte personală e cea mai apăsată chiar după vizită și se stinge repede. Cea personală pe jumătate o întrece cu timpul.",
        status: "mic",
      },
    ],
  },
  {
    id: "reamintire-grabita",
    domain: "strategie",
    node: "hip",
    title: "Reamintirea coșului trimisă în prima oră a pierdut cumpărători",
    kicker: "Li, Luo, Lu & Moriguchi, Journal of Marketing, 2021",
    summary:
      "Clienții cărora li s-a amintit de coș în prima oră după ce au plecat au cumpărat mai rar decât cei lăsați în pace. Cei cărora li s-a scris după o zi sau după trei au cumpărat mai des decât cei cărora nu li s-a scris. Așa a ieșit la un magazin de modă din Japonia, iar la unul cu lucruri pentru bebeluși din China, la fel pentru prima oră și pentru a doua zi.",
    mechanism:
      "În prima oră mulți se întorc singuri. Mesajul venit atunci nu le amintește nimic și pare probabil că îi împinge, așa că unii renunță. După o zi, coșul începe să se uite, iar mesajul devine de folos. Așa cred autorii; supărarea n-au măsurat-o.",
    substrate:
      "Nu e un scaner. S-au numărat cumpărăturile din luna de după mesaj, la primul magazin, și din săptămâna de după, la al doilea.",
    evidence:
      "Li, Luo, Lu și Moriguchi, Journal of Marketing, 2021, 85(4):123–140, citit pe secțiuni. Primul studiu: peste 40.500 de clienți ai unui magazin de modă din Japonia, septembrie–octombrie 2016. La fiecare interval de la plecare, unii primeau mesajul, alții nu, trași la sorți. E-mail la o jumătate de oră: au cumpărat 13,1%, față de 15,2% fără mesaj (p = 0,012). La o oră: 13,4% față de 16,7% (p < 0,01). Între 3 și 9 ore, nimic sigur. La 24 de ore: 8,3% față de 6,0%; la 72 de ore: 4,8% față de 1,8% (amândouă p < 0,01). Prin aplicație, același desen: la o oră 14,4% față de 18,8%, la limita siguranței (p = 0,074); la 24 de ore 8,0% față de 4,0% (p < 0,01). Al doilea studiu: 23.900 de clienți ai unui magazin din China, în 2017, prin SMS: la o oră mai puține cumpărături decât fără mesaj, la 24 de ore mai multe (p < 0,01).",
    signature: "„Abia am închis pagina și deja îmi scriu.”",
    recognize:
      "Pune ceva în coș la tine în magazin, pleacă și uită-te la ceas. Dacă mesajul vine în prima oră, vine prea repede.",
    design:
      "Trimite prima reamintire a doua zi, iar a doua, dacă mai e nevoie, după trei zile. Scoate din listă pe cine a cumpărat între timp. Scrie ce a rămas în coș și răspunsul la ce îl putea opri: livrarea, returul, mărimea. Lasă de fiecare dată un grup mic, tras la sorți, fără niciun mesaj. Fără el te păcălești: mesajele rapide par cele mai bune, fiindcă prind oameni care cumpărau oricum. Cu un client care ți-a spus „mă mai gândesc” fă la fel și lasă-i o zi. Ultima parte și ce scrii în mesaj sunt ale noastre, nu din studiu.",
    refuse:
      "Nu scrie cui nu ți-a dat voie și nu trimite mesaj după mesaj până cedează. Solicitarea insistentă și nedorită, la telefon sau pe e-mail, e practică agresivă: Legea 363/2007, anexa 1, practici agresive, punctul 3.",
    limits:
      "E o singură echipă, cu două magazine din Asia, unul de modă și unul cu lucruri pentru bebeluși. Între 24 și 72 de ore nu s-a încercat nimic. La comenzi care nu pot aștepta, ca mâncarea sau un bilet, poate fi altfel; n-am găsit un test. Un test mai nou, la care a lucrat și Moriguchi, a găsit că simpla reamintire nu aduce nimic sigur, iar oferta de retur gratuit da; vezi „Un retur ușor crește cumpărarea mai mult decât retururile”.",
    tags: ["checkout", "reminder", "remarketing", "moriguchi", "luo"],
    related: ["retargeting-dinamic", "retur-usor", "termen-limita", "reactanta"],
    protocols: [
      {
        cite: "Li, Luo, Lu & Moriguchi, Journal of Marketing, 2021",
        n: "peste 40.500 și 23.900 de clienți, la două magazine, în trei experimente",
        result:
          "Mesajul trimis la o oră a scăzut cumpărarea (13,4% față de 16,7% fără mesaj). Trimis la 24 de ore, a crescut-o (8,3% față de 6,0%).",
        status: "ține",
      },
    ],
  },
  {
    id: "personalizare-vizibila",
    domain: "strategie",
    node: "dmn",
    title: "Reclama pe măsura omului ajută în medie, uneori îl deranjează",
    kicker: "Eisend, Niewiadomska & van Noort, Journal of Marketing, 2026",
    summary:
      "Adunate la un loc, sute de studii arată că reclama potrivită cu omul convinge mai bine decât una pentru toți, iar părțile rele se văd puțin. Au fost însă și teste în care clicurile au scăzut, de pildă când reclama arăta deodată că știe interesele, vârsta, sexul și locul omului. Când oamenii știau că li se folosesc datele, reclama personală i-a făcut mai dornici să apese. Când aflau că se face pe ascuns, nu.",
    mechanism:
      "Când reclama vorbește despre ce îți trebuie, o citești. Când vezi în ea lucruri pe care nu le-ai spus, te întrebi probabil ce mai știe. O sinteză a verificat amândouă drumurile: efectul bun vine din potrivire, iar senzația că reclama se bagă în viața ta n-a explicat nimic. De ce uneori supărarea câștigă totuși nu e lămurit.",
    substrate:
      "Nu e un scaner. Sunt păreri, intenții și clicuri. Dacă s-au numărat și vânzări, rezumatele nu o spun.",
    evidence:
      "Eisend, Niewiadomska și van Noort, Journal of Marketing, 2026 (am citit rezumatul, care nu dă mărimea efectului): 1.536 de rezultate din 290 de studii. Personalizarea convinge, iar efectele rele sunt neglijabile; cele mai bune rezultate apar la personalizarea cea mai puternică. Yeo, Chu și Li, Journal of Advertising Research, 2025, 65:616–631 (am citit rezumatul): 53 de experimente; reclama personală bate reclama generală, prin cât de potrivită pare. Aguirre și colab., Journal of Retailing, 2015, 91:34–49, citit pe secțiuni. Cinci zile pe Facebook, în Olanda, cu reclame pentru toți, după interese și după interese plus vârstă, sex și loc: 0,017%, 0,077% și 0,032% clicuri la o firmă financiară; 0,047%, 0,064% și 0,033% la o mâncare de câini. Apoi un experiment pe internet cu 137 de oameni: când citeau că Facebook le folosește datele pe față, reclama mai personală îi făcea mai dornici să apese (4,38 față de 2,67); când citeau că o face pe ascuns, nu (3,16 față de 2,94). Tucker, Journal of Marketing Research, 2014, 51:546–562 (am citit rezumatul): după ce o rețea socială le-a dat oamenilor mai mult control asupra datelor, reclamele personale au fost apăsate de aproape două ori mai des, deși firmele foloseau datele la fel. Goldfarb și Tucker, Marketing Science, 2011, 30:389–404 (am citit rezumatul): reclama potrivită cu pagina și reclama care sare în ochi ajută fiecare în parte; împreună, nu. Kim, Barasz și John, Journal of Consumer Research, 2019, 45:906–932 (am citit rezumatul): când aflau că reclama vine din ce făcuseră pe alt site sau din ce ghicise firma despre ei, oamenii răspundeau mai slab.",
    signature: "„De unde știu ăștia că am câine?”",
    recognize:
      "Citește reclama cu ochii omului și subliniază tot ce arată că știi despre el. Ar ghici de unde știi? Dacă nu, acolo se oprește.",
    design:
      "Potrivește reclama cu nevoia, nu cu persoana. „Hrană pentru câini de talie mică” e bine. „Ai 34 de ani, stai în Cluj și ai un teckel” e prea mult. Dacă folosești ceva ce ți-a spus omul, spune de unde: „Ne-ai cerut mărimea 42. A revenit în stoc.” La reclamele din căutări n-ai nevoie de date despre el: ți-a scris singur ce vrea. Cere doar datele pe care le folosești și arată-i unde le poate schimba. Exemplele sunt ale noastre.",
    refuse:
      "Nu scrie în reclamă ce boală, vârstă sau credință are omul și nu strânge date pe ascuns. Platformelor online le e interzis să arate reclame pe baza unor profiluri făcute cu date sensibile: Regulamentul (UE) 2022/2065, articolul 26. Când te întreabă de unde ai datele, răspunde drept.",
    limits:
      "Din sinteze am citit doar rezumatele, iar mărimea efectului nu e în ele. Testul de pe Facebook a ținut cinci zile, cu două mărci, fără să spună câte afișări, iar platforma alege singură cui arată reclama. Studiile despre control și despre reclama care sare în ochi sunt de acum peste zece ani. Unde se termină „potrivit” și începe „prea mult” n-am găsit măsurat.",
    tags: ["personalizare", "targeting", "eisend", "yeo", "aguirre", "goldfarb", "privacy"],
    related: ["retargeting-dinamic", "auto-referinta", "cunoastere-persuasiunii", "reactanta"],
    protocols: [
      {
        cite: "Eisend, Niewiadomska & van Noort, Journal of Marketing, 2026",
        n: "1.536 de rezultate din 290 de studii",
        result:
          "Personalizarea ajută convingerea, iar efectele rele sunt neglijabile. Rezumatul nu dă mărimea.",
        status: "ține",
      },
      {
        cite: "Yeo, Chu & Li, Journal of Advertising Research, 2025",
        n: "53 de experimente",
        result:
          "Reclama personală convinge mai bine decât cea generală, fiindcă pare mai potrivită. Cât de băgăcioasă pare n-a explicat efectul.",
        status: "ține",
      },
      {
        cite: "Aguirre, Mahr, Grewal, de Ruyter & Wetzels, Journal of Retailing, 2015",
        n: "două mărci pe Facebook, cinci zile; plus experimente, primul cu 137 de oameni",
        result:
          "La o firmă financiară: 0,017% clicuri cu reclama pentru toți, 0,077% cu cea după interese, 0,032% cu cea care arăta și vârsta, sexul și locul.",
        status: "contestat",
      },
    ],
  },
  {
    id: "cincizeci-de-milisecunde",
    domain: "strategie",
    node: "amy",
    title: "Pagina place sau nu dintr-o clipă. Că vinde, nu s-a arătat",
    kicker: "Tuch et al., Int. J. Human-Computer Studies, 2012 · Lindgaard et al., 2006",
    summary:
      "Prima impresie, dacă o pagină e frumoasă sau nu, se face în mai puțin de o zecime de secundă. Oamenilor le plac mai mult paginile puțin încărcate și cele care arată cum te aștepți de la un site de felul lor. Părerea asta nu e însă o vânzare. În sutele de teste ale unei firme, culorile, butoanele și paginile refăcute aproape n-au mișcat încasările.",
    mechanism:
      "Într-o clipă nu apuci să citești, dar vezi cât de plină e pagina și dacă seamănă cu ce știi. Ce se cuprinde ușor place probabil mai mult. Până la cumpărare mai sunt însă produsul, prețul și încrederea, iar pe ele le afli mai târziu.",
    substrate:
      "Nu e un scaner. Oamenii au văzut o clipă capturi de ecran și au dat note pentru frumusețe. La magazine s-au numărat bani pe vizitator.",
    evidence:
      "Tuch și colab., International Journal of Human-Computer Studies, 2012, 70:794–811, citit pe secțiuni în varianta autorilor: 59 de oameni, mai ales studenți la psihologie, și circa 120 de capturi de pagini de firme pe care nu le știau, arătate 50, 500 sau 1.000 de milisecunde. Paginile încărcate au primit note mai mici, cele tipice note mai mari, la orice durată. Cât de tipică e pagina conta mult când era simplă (d = 1,96) și puțin când era foarte încărcată (d = 0,24). În al doilea experiment, cu 82 de oameni, diferențele se vedeau deja la 17 milisecunde. Lindgaard și colab., Behaviour & Information Technology, 2006, 25:115–126 (am citit rezumatul): notele date după 50 de milisecunde se potriveau strâns cu cele date după 500. Tractinsky, Cokhavi și Kirschenbaum, 2004 (am citit rezumatul): 40 de oameni, 50 de pagini; părerea după o jumătate de secundă se potrivea cu cea după zece. Despre folos: Thielsch, Haines și Flacke, PeerJ, 2019, 7:e6516 (am citit rezumatul): 331 de oameni au avut de lucru pe un site frumos sau pe unul urât și s-au descurcat la fel. Browne și Swarbrick Jones, Qubit, 2017, raportul unei firme care vinde teste pentru magazine: la pagini refăcute (83 de teste) venitul pe vizitator a crescut în medie cu 0,2%, la culori (81) cu 0,0%, la butoane (197) a scăzut cu 0,2%.",
    signature: "„Nu știu de ce, dar nu mi-a plăcut cum arată.”",
    recognize:
      "Arată pagina cuiva o secundă, apoi acoperă ecranul și întreabă: „Ce se vinde aici? Arată a magazin?” Dacă ezită, pagina e prea plină sau prea ciudată.",
    design:
      "Fă pagina să semene cu ce se așteaptă omul: numele sus, produsul mare, prețul și butonul la locul obișnuit. Scoate din primul ecran ce nu ajută. Cine vine dintr-o reclamă să vadă sus aceleași vorbe și același produs ca în reclamă. Proba de o secundă merge și la coperta unui clip sau la prima planșă a unei prezentări. Apoi oprește-te din schimbat culori: timpul e mai bine pus în preț, livrare, poze și recenzii. Proba și sfatul despre reclamă sunt practica noastră.",
    refuse:
      "Nu copia înfățișarea unui magazin, a unui curier sau a unei bănci ca să pari cunoscut. Prezentarea care induce în eroare e acțiune înșelătoare: Legea 363/2007, articolul 6.",
    limits:
      "Notele sunt despre frumusețe, nu despre cumpărat, și vin de la grupuri mici, mai ales studenți, cu pagini văzute pe calculator acum peste zece ani. Nu știm cum e pe telefon. Cifrele despre încasări sunt medii și vin de la o firmă care vinde teste; la tine, o pagină refăcută poate și ajuta, și strica. Ce e „tipic” diferă de la un fel de site la altul.",
    tags: ["webdesign", "landing", "milisecunde", "lindgaard", "tuch", "tractinsky", "qubit"],
    related: ["o-privire", "latenta-paginii", "fluenta-adevar", "protocol-halo"],
    protocols: [
      {
        cite: "Tuch, Presslaber, Stöcklin, Opwis & Bargas-Avila, Int. J. Human-Computer Studies, 2012",
        n: "59 și 82 de oameni, circa 120 de pagini",
        result:
          "Paginile puțin încărcate și cele tipice par mai frumoase, chiar și văzute numai 50 de milisecunde.",
        status: "ține",
      },
      {
        cite: "Lindgaard, Fernandes, Dudek & Brown, Behaviour & Information Technology, 2006",
        n: "nu e un experiment cu N citit aici. Trei experimente; rezumatul nu spune câți oameni",
        result:
          "Notele pentru frumusețe date după 50 de milisecunde se potrivesc strâns cu cele date după 500.",
        status: "ține",
      },
      {
        cite: "Browne & Swarbrick Jones, Qubit, 2017, testele cu schimbări de aspect",
        n: "361 de teste pe magazine online: pagini refăcute, culori, butoane",
        result:
          "Venitul pe vizitator aproape nu s-a mișcat: în medie +0,2%, 0,0% și −0,2%. Raportul e al unei firme care vinde astfel de teste.",
        status: "mic",
      },
    ],
  },
  {
    id: "latenta-paginii",
    domain: "strategie",
    node: "acc",
    title: "Pagina lentă pierde vânzări, mai ales la plată",
    kicker: "Gallino, Karacaoglu & Moreno, Operations Research, 2023 · Kohavi et al., 2014",
    summary:
      "Când un magazin online se încarcă mai greu, vinde mai puțin, chiar dacă întârzierea e de o fracțiune de secundă. La plată oamenii au și mai puțină răbdare. Pe un motor de căutare, fiecare zecime de secundă câștigată a adus cu 0,6% mai mulți bani. Nu contează însă orice: când a întârziat doar o coloană din dreapta paginii, nu s-a văzut nicio pagubă.",
    mechanism:
      "Așteptarea e un cost pe care îl plătești înainte să vezi ceva. Unii pleacă, alții își pierd firul. La plată omul a hotărât deja și vrea să termine, iar o pagină care stă îl poate face să se teamă pentru card. Ultima parte e presupunerea noastră; studiul spune doar că acolo răbdarea e mai mică.",
    substrate:
      "Nu e un scaner. S-au numărat vizite, comenzi și bani, iar timpul l-au măsurat programe.",
    evidence:
      "Kohavi, Deng, Longbotham și Xu, KDD, 2014, citit pe secțiuni: timp de două săptămâni, pe Bing, 10% dintre oameni au primit pagina cu 100 de milisecunde mai târziu și alți 10% cu 250. De aici reiese că fiecare 100 de milisecunde câștigate aduc 0,6% venit. În alt test, cu aproape 20 de milioane de oameni, numai coloana din dreapta a întârziat cu 250 de milisecunde și nu s-a văzut niciun efect. Gallino, Karacaoglu și Moreno, Operations Research, 2023, 71:876–894 (am citit rezumatul și un interviu cu autorul): mai multe magazine online și schimbările obișnuite de viteză, nu o tragere la sorți. O viteză cu 10% mai mică, la pagini care se încarcă în circa 3 secunde, a mers cu 4,2% mai puține vânzări. Vodafone, test publicat în 2021 de Google, care promovează viteza: pagina la care duceau reclamele, cu imaginea sau textul principal apărut cu 31% mai repede, a vândut cu 8% mai mult decât aceeași pagină neatinsă, la circa 34.000 de vizite pe zi de fiecare parte. Basalla și colab., Journal of Organizational Computing and Electronic Commerce, 2021, 31:1–17 (am citit rezumatul), la un magazin real: încetineala strică mai mult pe telefon și mai puțin la cei care cunosc deja site-ul. Cifra „100 de milisecunde costă Amazon 1% din vânzări” vine dintr-o prezentare; Kohavi o citează fără date.",
    signature: "„Se tot învârte. Lasă, mă uit altă dată.”",
    recognize:
      "Deschide pe un telefon mai vechi, fără wi-fi, pagina la care duce reclama. Numără secundele până vezi produsul. Apoi fă la fel cu pagina de plată.",
    design:
      "Repară întâi plata, apoi pagina la care duce reclama, apoi restul. Micșorează poza mare și scoate programele adăugate de care nu ai nevoie; lasă la urmă ce stă în margine sau jos. Reperul Google: imaginea sau textul principal să apară în cel mult 2,5 secunde. Dacă trimiți un clip sau un catalog într-o conversație, trimite o variantă ușoară, care se deschide imediat. Ordinea și sfatul despre fișiere sunt ale noastre, pornind de la studii.",
    refuse:
      "Nu pune o bară falsă, de felul „verificăm stocul…”, ca să umpli așteptarea. O informație falsă despre cât de disponibil e produsul e înșelătoare: Legea 363/2007, articolul 6.",
    limits:
      "Cifrele nu se mută de la un site la altul. Bing nu e magazin. La magazinele din studiul mare e o legătură, nu un test, iar 4,2% l-am citit într-un interviu. Rezultatul Vodafone e publicat de cel care promovează viteza. Fiecare întârziere în plus doare tot mai puțin, scriu autorii. O pagină rapidă nu repară o ofertă neclară.",
    tags: ["latenta", "pagespeed", "lcp", "kohavi", "gallino", "karacaoglu"],
    related: ["frictiune", "cincizeci-de-milisecunde", "cost-ascuns"],
    protocols: [
      {
        cite: "Kohavi, Deng, Longbotham & Xu, KDD, 2014",
        n: "20% dintre cei care foloseau Bing, două săptămâni; în alt test, aproape 20 de milioane de oameni",
        result:
          "Fiecare 100 de milisecunde câștigate aduc 0,6% venit. Când a întârziat numai coloana din dreapta, nu s-a văzut niciun efect.",
        status: "ține",
      },
      {
        cite: "Gallino, Karacaoglu & Moreno, Operations Research, 2023",
        n: "nu e un experiment cu N citit aici. Mai multe magazine online; rezumatul nu spune câte",
        result:
          "Încetinirile scad vânzările, cel mai tare la plată. După autor, cu 10% mai lent înseamnă cu 4,2% mai puține vânzări. E o legătură, nu un test.",
        status: "mic",
      },
      {
        cite: "Vodafone, test publicat de Google, web.dev, 2021",
        n: "circa 34.000 de vizite pe zi la fiecare variantă",
        result:
          "Pagina la care duceau reclamele, făcută cu 31% mai rapidă, a vândut cu 8% mai mult. Rezultatul e publicat de cine promovează viteza.",
        status: "mic",
      },
    ],
  },
  {
    id: "insigne-sigilii",
    domain: "strategie",
    node: "amy",
    title: "Un sigiliu ajută un magazin puțin cunoscut. O grămadă, nu",
    kicker: "Özpolat & Jank, Decision Support Systems, 2015 · Özpolat et al., 2013",
    summary:
      "Un semn de încredere pus pe site a făcut mai mulți oameni să-și termine comanda, mai ales la magazine mici și la clienți noi. Unde erau mai mult de două, comenzile păreau să scadă. Datele vin însă de la o firmă care vinde sigilii, iar un experiment mic, făcut de altcineva, a văzut un folos doar la sigiliul cunoscut. Și un sigiliu nu dovedește singur că magazinul e cinstit.",
    mechanism:
      "Când nu te știe nimeni, omul se uită probabil după altcineva care te-a verificat. Dacă are deja încredere în tine, sigiliul nu mai adaugă mare lucru. Prea multe pot părea că vrei să acoperi ceva; asta e bănuiala autorilor, nu o măsurătoare.",
    substrate:
      "Nu e un scaner. S-au numărat coșuri duse până la plată. Într-un alt studiu s-a verificat câte site-uri cu sigiliu erau socotite nesigure de un program de protecție.",
    evidence:
      "Özpolat, Gao, Jank și Viswanathan, Information Systems Research, 2013, 24:1100–1111 (am citit rezumatul): 9.098 de vizite la un magazin, cu sigiliul arătat la întâmplare; cu el s-a cumpărat mai des. Özpolat și Jank, Decision Support Systems, 2015 (am citit rezumatul și, pe secțiuni, teza din 2011 a primului autor): 288.169 de coșuri la 493 de magazine, în 2007, iar jumătate dintre oameni vedeau sigiliul. Șansele de a termina comanda au fost cu 15,49% mai mari, adică de la vreo 24 la vreo 27 de coșuri din 100 (socoteala noastră). Ajutorul a fost mai mare la magazinele mici și la cumpărătorii noi. Mai mult de două sigilii pot scădea comenzile, scrie rezumatul. Testele le-a făcut chiar firma de sigilii. van Baal, Electronic Commerce Research, 2015, 15:177–206 (am citit rezumatul): 300 de oameni și două sigilii europene; în medie nimic, un folos doar la cel răspândit. Adam și colab., ECIS, 2020 (am citit rezumatul): 240 de oameni; sigiliul a crescut încrederea doar la site-urile care aveau puțină. Edelman, Electronic Commerce Research and Applications, 2011, 10:17–25, citit în varianta autorului: dintre cele 924 de site-uri cu sigiliul TRUSTe, 5,4% erau socotite nesigure, față de 2,5% dintre celelalte; la un sigiliu dat după o verificare mai serioasă, nu s-a văzut asta.",
    signature: "„Cine sunt ăștia? N-am auzit de ei.”",
    recognize:
      "Numără insignele de lângă butonul de plată și apasă pe fiecare. Duce undeva unde scrie numele firmei tale? Dacă nu, e doar un desen.",
    design:
      "Dacă magazinul e nou, pune lângă plată un singur semn adevărat, pe care oamenii îl știu, legat de pagina care îl confirmă. În reclama Google spune același lucru în vorbe, numai dacă e așa: „Magazin verificat de…”. Alături arată ce ține de tine: firma, adresa, telefonul, returul. Când ai deja clienți și recenzii, nu mai aduna insigne. La prima discuție cu un client nou, un singur om pe care îl știe și el poate face aceeași treabă. Reclama și discuția sunt prelungirea noastră.",
    refuse:
      "Nu pune o siglă pe care n-ai primit-o. Certificatul sau marca de calitate afișate fără drept sunt pe lista neagră: Legea 363/2007, anexa 1, punctul 2. Nu desena tu un „100% sigur”.",
    limits:
      "Cifrele bune vin de la firma care vinde sigiliul și din 2007, când cumpăratul pe internet era mai nou. N-am găsit un test independent pe un magazin adevărat și nici unul cu un sigiliu din România. Câte insigne sunt prea multe s-a văzut din comparații între magazine, nu dintr-o tragere la sorți.",
    tags: ["sigiliu", "insigna", "trustmark", "ozpolat", "jank", "edelman", "truste"],
    related: ["autoritate", "primele-recenzii", "faima-singura", "retur-usor"],
    protocols: [
      {
        cite: "Özpolat & Jank, Decision Support Systems, 2015",
        n: "288.169 de coșuri la 493 de magazine, după teza din care vine articolul",
        result:
          "Cu sigiliu, șansele de a termina comanda au fost cu 15,49% mai mari, mai ales la magazine mici și la clienți noi. Mai mult de două sigilii le pot scădea. Testele sunt ale firmei care vinde sigiliul.",
        status: "mic",
      },
      {
        cite: "van Baal, Electronic Commerce Research, 2015",
        n: "300 de oameni, într-un experiment pe internet",
        result: "În medie, două sigilii europene n-au ajutat. Cel mai răspândit dintre ele, da.",
        status: "mic",
      },
      {
        cite: "Edelman, Electronic Commerce Research and Applications, 2011",
        n: "924 de site-uri cu sigiliul TRUSTe și 528.457 fără el",
        result:
          "Dintre site-urile cu sigiliu, 5,4% erau socotite nesigure, față de 2,5% dintre celelalte.",
        status: "mic",
      },
    ],
  },
];
