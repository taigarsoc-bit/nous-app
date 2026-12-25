import type { Entry } from "@/lib/nous/types";

// Ce ține omul la un clip sau la o poveste și ce îl face s-o dea mai departe.
export const batchWatching: Entry[] = [
  {
    id: "pana-ghiceste",
    domain: "strategie",
    node: "acc",
    title: "Omul se uită până ghicește răspunsul",
    kicker: "Hsiung, Poh, Huettel & Adcock, PNAS, 2023",
    summary:
      "Oamenii au privit desene care se făceau linie cu linie și au spus pe parcurs ce cred că e și cât de curioși sunt. Cât timp erau curioși, se uitau mai departe, chiar dacă puteau sări direct la final. După ce ghiceau bine sau erau foarte siguri, voiau mai des să se oprească. O ghicire greșită nu le-a stins curiozitatea: a rămas la fel sau a crescut. Dar când răspunsul era la un clic, după o ghicire greșită săreau mai des la el.",
    mechanism:
      "Curiozitatea nu se stinge la ultima linie, ci când omul își spune „știu ce e”. Autorii cred că drumul spre răspuns are și el valoare, nu doar răspunsul. O ghicire greșită probabil deschide alte variante, deci mai e ceva de aflat.",
    substrate:
      "Nu e o scanare. Oamenii au scris ce cred că e desenul, și-au notat curiozitatea și siguranța pe o scară, apoi au ales: mă uit mai departe sau mă opresc.",
    evidence:
      "Hsiung, Poh, Huettel și Adcock, Proceedings of the National Academy of Sciences, 2023, 120(43):e2301974120, citit. 2.043 de oameni de pe internet, plătiți, în două studii (1.033 și 1.010); fiecare a văzut cel puțin 25 de filmulețe de 20–30 de secunde. Unii puteau opri filmulețul și treceau mai departe fără răspuns, alții săreau direct la desenul gata. Curiozitatea a mers cu alegerea de a continua la amândouă grupele, în amândouă studiile. Ghicirea corectă a mers cu oprirea (β = −2,08 și −1,94), siguranța mare la fel (−0,79 și −0,78). Când ghicirile oamenilor erau împrăștiate, continuau mai des. Trecerea de la o ghicire greșită la una bună a scăzut curiozitatea; de la o greșeală la alta a crescut în primul studiu și a rămas la fel în al doilea. Cei care puteau sări la final au continuat mai rar decât ceilalți, mai ales după o ghicire greșită. Chiar și dintre cei care ghiciseră, cei mai curioși voiau să vadă până la capăt.",
    signature: "„Știu ce e”, și degetul a derulat deja.",
    recognize:
      "Oprește clipul la fiecare zece secunde și întreabă pe cineva ce crede că urmează. Dacă de la jumătate toți zic același lucru, și e bun, acolo s-a terminat pentru ei.",
    design:
      "Găsește răspunsul la care se gândește toată lumea și dărâmă-l devreme: „Nu, nu de la baterie e.” Lasă la vedere două-trei variante cu putință și răspunsul adevărat pentru după jumătate. Desenul care se face, obiectul care se curăță, urma care se mărește: arată-le pe rând, nu gata făcute. La o reclamă pe lângă care se trece repede, nu ascunde ce vinzi; aici ghicitul se pune pe cum merge sau cât ține. Pentru clipuri, sfaturile sunt ale noastre.",
    refuse:
      "Nu amâna la nesfârșit un răspuns și nu da unul care nu se potrivește cu indiciile. Cine a ghicit cinstit și a fost dus cu vorba nu mai stă data viitoare.",
    limits:
      "Un singur articol, al unei singure echipe. Oamenii erau plătiți să se uite, iar desenele erau scurte și fără sunet, fără poveste. Alegerea era „mai departe sau nu”, nu derulatul pe telefon. Pe telefon, omul poate și să tragă bara la capăt, deci între două ghiciri greșite dă-i și ceva sigur. Legătura dintre curiozitate și alegere e măsurată, nu provocată de cercetători.",
    tags: ["hsiung", "adcock", "huettel", "curiozitate"],
    related: ["gol-curiozitate", "ghicitul-prealabil", "deznodamant-dezvaluit", "rasturnari"],
    protocols: [
      {
        cite: "Hsiung et al., PNAS, 2023",
        n: "2.043 de oameni în două studii (1.033 și 1.010)",
        result:
          "Curiozitatea a mers cu alegerea de a se uita mai departe, chiar când puteau sări la final. Ghicirea corectă și siguranța mare au mers cu oprirea.",
        status: "mic",
      },
    ],
  },
  {
    id: "glas-sigur",
    domain: "strategie",
    node: "ins",
    title:
      "O voce puțin mai tare și cu tărie schimbătoare convinge un pic mai mult; finalul care urcă sună nesigur",
    kicker:
      "Van Zant & Berger, Journal of Personality and Social Psychology, 2020 · Goupil et al., Nature Communications, 2021",
    summary:
      "Când cineva încearcă să convingă din voce, vorbește de obicei ceva mai tare și schimbă mai des tăria. Ascultătorii îl simt mai sigur pe el și le place ceva mai mult ce recomandă. Efectul e mic. Separat, vorbitori de trei limbi au auzit la fel nesiguranța: început moale, vorbă lentă, sfârșit care urcă.",
    mechanism:
      "Pare că tăria și sfârșitul coborât spun „sunt sigur”, iar siguranța trece asupra lucrului despre care vorbești. În primul studiu, siguranța percepută a explicat cea mai mare parte din efect. Ascultătorii au simțit că omul încearcă să convingă și tot au fost puțin mai convinși.",
    substrate:
      "Nu e o scanare a creierului. S-au dat note după ascultat: cât de sigur sau de sincer pare omul și cât de mult le-ar plăcea produsul. Într-un singur experiment s-a măsurat o alegere.",
    evidence:
      "Van Zant și Berger, Journal of Personality and Social Psychology, publicat online în 2019, citit pe secțiuni: patru experimente. Oameni obișnuiți au citit aceeași recenzie a unui televizor de două ori, o dată normal, o dată ca să convingă, fără să schimbe vorbele. Pe 188 de înregistrări și 2.903 ascultători, tăria (0,09) și schimbările de tărie (0,06) s-au legat de părerea ascultătorului; pentru ton, viteză și pauze n-a ieșit o legătură sigură. Vorbitorul părea mai sigur pe el: 5,46 față de 5,15 din 7 (d = 0,19). Goupil și colab., Nature Communications, 2021, 12:861, citit pe secțiuni: 20 de francezi au ales dintre pronunțări ale unor cuvinte inventate; altele, ascultate de 63 de vorbitori de franceză, engleză și spaniolă, au fost judecate la fel. Sfârșitul coborât, începutul tare și vorba mai iute au sunat a siguranță. În același studiu, vorbele spuse nesigur au fost ținute minte puțin mai bine (d = 0,26). Pe 77 de perechi de clipuri măsurate de noi, nici melodia, nici tăria schimbătoare, nici finalul frazei n-au deosebit clipul mare de cel obișnuit.",
    signature: "„Spune-o ca și cum ai ști-o.”",
    recognize:
      "Înregistrează-te și ascultă doar capetele de propoziție. Dacă urcă toate, ca la întrebări, sună a „nu-s sigur”, chiar când ai dreptate.",
    design:
      "În clip sau în reclamă, coboară vocea la sfârșitul faptului: „Ține zece ani.” Spune un singur cuvânt mai tare, cel care contează, și lasă propoziția următoare mai încet. Păstrează finalul care urcă pentru întrebările adevărate. La o voce făcută cu AI, pune punct la capăt, nu „!” și nu „?”. Nu trage toate propozițiile la aceeași tărie în programul de montaj. Exemplele și sfaturile pentru vocea AI sunt ale noastre.",
    refuse:
      "Nu folosi tonul sigur ca să acoperi un lucru pe care nu-l știi. Dacă nu ești sigur, spune „cred” sau „am verificat doar”. O afirmație falsă spusă apăsat rămâne falsă: Legea 363/2007, articolul 6.",
    limits:
      "Efectul e mic și s-a măsurat pe recenzii scurte, în engleză, ascultate pe internet, cu oameni plătiți să asculte. Al doilea studiu a folosit cuvinte fără sens, nu propoziții de vânzare. Româna n-a fost încercată. Nu s-au numărat vânzări, iar la clipuri vocea sigură n-a adus vizionări. La sondajele prin telefon, operatoarele care păreau sigure pe ele n-au primit mai multe „da”: vezi „La telefon, cine pare că citește de pe foaie primește mai puține „da””.",
    tags: ["van zant", "goupil", "intonatie"],
    related: ["apel-recitat", "viteza-naratiei", "trei-secunde", "parasocial"],
    protocols: [
      {
        cite: "Van Zant & Berger, Journal of Personality and Social Psychology, 2020",
        n: "188 de înregistrări, 2.903 ascultători, patru experimente",
        result:
          "Vocea ceva mai tare și cu tărie schimbătoare a convins puțin mai mult; tonul, viteza și pauzele, nesigur. Omul părea mai sigur pe el, d = 0,19.",
        status: "mic",
      },
      {
        cite: "Goupil et al., Nature Communications, 2021",
        n: "63 de ascultători în trei limbi; 20 și 40 în celelalte probe",
        result:
          "Sfârșitul care urcă, începutul moale și vorba lentă au sunat nesigur, la fel la francezi, englezi și spanioli.",
        status: "mic",
      },
    ],
  },
  {
    id: "maini-care-arata",
    domain: "protocol",
    node: "acc",
    title: "Mâinile care arată ce spui te fac mai ușor de înțeles și mai convingător",
    kicker: "Cascio Rizzo, Berger & Zhou, J. Marketing Research, 2026",
    summary:
      "Cine desenează cu mâinile ce spune, cât de mare e, cum se deschide, unde se pune, pare mai priceput și convinge mai mult. Gesturile care nu arată nimic n-au ajutat la fel, iar mâinile nemișcate au ieșit mai slab.",
    mechanism:
      "Autorii arată că gestul face vorba mai ușor de înțeles, iar cine se face înțeles pare că se pricepe.",
    substrate:
      "Note de convingere și de pricepere date de privitori și reacții la prezentări. Nu vânzări.",
    evidence:
      "Cascio Rizzo, Berger și Zhou, Journal of Marketing Research, 2026 (citit manuscrisul): mii de prezentări și aproape 200.000 de fragmente de film, plus experimente anunțate dinainte. Într-unul, cu 685 de oameni: convingere 4,22 cu gesturi care arată, 3,87 cu mâinile nemișcate (p = 0,006). La prezentări, de două ori mai mult gest mergea cu vreo 5% mai multe reacții; asta e o legătură.",
    signature: "„Atâta e de mare”, cu palmele depărtate.",
    recognize: "Oprește sunetul. Dacă mâinile tot mai spun ceva, lucrează.",
    design:
      "Filmează-te de la talie în sus, ca mâinile să se vadă. La cuvântul care are o mărime, o formă sau o mișcare, arat-o. La rest, lasă mâinile în pace.",
    refuse: "Nu arăta o mărime mai mare decât cea adevărată.",
    limits: "Prezentări și un clip scurt de vânzare, în engleză. O singură echipă.",
    tags: ["cascio rizzo", "gesticulat"],
    related: ["semnalizare-vizuala", "etalon-familiar", "produs-in-mana", "concret"],
    protocols: [
      {
        cite: "Cascio Rizzo, Berger & Zhou, J. Marketing Research, 2026",
        n: "685 de oameni într-un experiment; aproape 200.000 de fragmente de prezentări",
        result:
          "Convingere 4,22 cu gesturi care arată ce spui și 3,87 cu mâinile nemișcate. La prezentări, gesturile duble au mers cu circa 5% mai multe reacții.",
        status: "mic",
      },
    ],
  },
  {
    id: "fata-pe-langa",
    domain: "protocol",
    node: "amy",
    title: "O față speriată sau veselă nu fură privirea când omul se uită după altceva",
    kicker: "Maxwell, Torrence & Ruthruff, Psychological Bulletin, 2025",
    summary:
      "Se spune că o față plină de emoție prinde ochiul imediat. Pe 160 de comparații, când fața n-avea legătură cu ce căuta omul, efectul a fost aproape zero. A contat doar când omul chiar căuta fața aceea.",
    mechanism: "Probabil ne uităm după ce ne trebuie. O emoție fără poveste în jur e doar o poză.",
    substrate:
      "Cât de repede se mută atenția în probe de laborator, cu fotografii de fețe nemișcate.",
    evidence:
      "Maxwell, Torrence și Ruthruff, Psychological Bulletin, 2025 (am citit rezumatul): 160 de comparații, g = 0,08, când emoția n-are legătură cu sarcina; 25 de comparații, g = 0,41, când are.",
    signature: "Gură căscată pe copertă și, dedesubt, nimic de spus.",
    recognize: "Acoperă fața cu mâna. Se mai înțelege despre ce e clipul?",
    design:
      "Pune mare lucrul pentru care vine omul. Fața păstreaz-o când arată ceva: cum folosește produsul, unde se uită, ce i s-a întâmplat.",
    refuse: "Nu pune o față îngrozită peste un subiect care nu sperie pe nimeni.",
    limits:
      "Fotografii de laborator, fețe nemișcate, fără context; o spun și autorii. Coperte și clipuri nu s-au măsurat aici.",
    tags: ["maxwell", "torrence", "ruthruff"],
    related: ["amplificare-vizuala", "marime-si-centru", "produs-in-mana", "manechinul-priveste"],
    protocols: [
      {
        cite: "Maxwell, Torrence & Ruthruff, Psychological Bulletin, 2025",
        n: "160 de comparații și încă 25 adunate dintr-o sinteză",
        result:
          "Emoția de pe o față care n-are legătură cu sarcina abia mută atenția: g = 0,08. Când omul caută fața: g = 0,41. Am citit rezumatul.",
        status: "ține",
      },
    ],
  },
  {
    id: "stiu-ca-e-live",
    domain: "protocol",
    node: "dmn",
    title: "Aceleași imagini plac mai mult când știi că sunt în direct",
    kicker: "Duani, Barasch & Ward, Journal of Marketing, 2026",
    summary:
      "Oamenii au văzut aceleași cântări. Cei cărora li s-a spus că e în direct s-au simțit mai aproape de cel care cânta, s-au uitat mai mult, le-a plăcut mai tare și au vrut mai des să urmărească pagina.",
    mechanism: "Autorii spun că simți că ești acolo, în aceeași clipă cu celălalt.",
    substrate: "Cât s-au uitat, cât le-a plăcut și dacă ar urmări pagina. Nu vânzări.",
    evidence:
      "Duani, Barasch și Ward, Journal of Marketing, 2026 (am citit rezumatul): mai multe studii cu muzicieni amatori. Rezumatul nu dă nici numărul de oameni, nici mărimea.",
    signature: "„Stai, chiar acum cântă?”",
    recognize:
      "Spune cineva ora, numele unui comentator, ce se întâmplă pe geam? Atunci se simte că e viu.",
    design:
      "Dacă transmiți în direct, spune-o și dovedește-o: citește un nume din comentarii, arată ceasul.",
    refuse: "Nu scrie „LIVE” pe o înregistrare. Când se află, pierzi tocmai apropierea.",
    limits:
      "Numai muzicieni amatori. La vânzarea în direct s-au măsurat alte lucruri: vezi „La vânzarea în direct, schimbările dese de stare țin vorba, dar scad vânzările”.",
    tags: ["duani", "barasch", "livestream"],
    related: ["parasocial", "tonul-schimbat-live"],
    protocols: [
      {
        cite: "Duani, Barasch & Ward, Journal of Marketing, 2026",
        n: "nu e un experiment cu N citit aici. Mai multe studii cu aceleași filmări; rezumatul nu dă numărul de oameni",
        result:
          "Simplul fapt de a ști că e în direct a crescut apropierea, plăcerea, timpul privit și dorința de a urmări pagina.",
        status: "mic",
      },
    ],
  },
  {
    id: "tonul-schimbat-live",
    domain: "protocol",
    node: "acc",
    title: "La vânzarea în direct, schimbările dese de stare țin vorba, dar scad vânzările",
    kicker: "Meng, Mathmann & Wang, J. Academy of Marketing Science, 2026",
    summary:
      "Vesel, apoi grav, apoi iar vesel: până la un punct, asta îi ține pe oameni în comentarii. Vânzările au scăzut însă mereu când starea se schimba des, iar cel mai rău au stricat trecerile bruște de la vesel la trist și invers, chiar în minutele în care se prezenta produsul.",
    mechanism:
      "Probabil omul care tocmai se hotăra trebuie să se împace întâi cu altă stare și pierde firul.",
    substrate:
      "Vânzări pe bucată și comentarii, minut cu minut. E o legătură din date, nu o tragere la sorți.",
    evidence:
      "Meng, Mathmann și Wang, Journal of the Academy of Marketing Science, 2026 (am citit rezumatul): 1.308 transmisiuni, 12.949 de prezentări de produs, 80.600 de minute.",
    signature: "Râdea, apoi a povestit de spital, apoi: „și geanta asta costă…”.",
    recognize: "Pune comenzile pe minute lângă filmare: unde au căzut, ce ton tocmai se schimbase?",
    design:
      "Cât arăți produsul, ține același ton și răspunde la întrebările despre el. Glumele și poveștile pune-le între produse.",
    refuse: "Nu forța lacrimi în timp ce vinzi.",
    limits:
      "Transmisiuni cu influenceri, pe un singur fel de platformă. Când lumea vorbea despre produs, paguba era mai mică.",
    tags: ["mathmann", "livestream"],
    related: ["emotie-din-produs", "produs-in-mana", "viteza-bucuriei", "stiu-ca-e-live"],
    protocols: [
      {
        cite: "Meng, Mathmann & Wang, J. Academy of Marketing Science, 2026",
        n: "1.308 transmisiuni, 12.949 de prezentări de produs",
        result:
          "Schimbările dese de stare au crescut întâi reacțiile, apoi le-au scăzut; vânzările au scăzut constant. Cel mai rău, trecerile bruște. O legătură.",
        status: "mic",
      },
    ],
  },
  {
    id: "clipuri-si-atentie",
    domain: "protocol",
    node: "pfc",
    title:
      "Clipurile scurte și atenția slabă merg împreună, dar nu se știe care o produce pe cealaltă",
    kicker: "Nguyen și colab., Psychological Bulletin, 2025 · Chen și colab., 2026",
    summary:
      "Cine se uită mult la clipuri scurte are, în medie, atenție și stăpânire de sine mai slabe. E o legătură, nu o vină dovedită: poate că oamenii mai neatenți se uită mai mult. Un studiu nou, care a citit timpul din telefon, n-a mai găsit legătura cu atenția, dar a găsit una mică cu memoria.",
    mechanism:
      "Nu se știe. Poate clipurile obosesc atenția, poate atenția slabă caută clipuri, poate amândouă vin din somn puțin sau griji.",
    substrate:
      "Chestionare și probe de atenție și memorie, într-un singur moment. Nu o scanare și nu o urmărire în timp.",
    evidence:
      "Nguyen și colab., Psychological Bulletin, 2025 (rezumatul): 71 de studii, 98.299 de oameni; atenție r = −0,38, stăpânire de sine r = −0,41. Chen și colab., bioRxiv, 2026, document nepublicat încă (rezumatul): 395 de tineri cu timpul luat din telefon; atenție, nimic sigur; memorie, β = −0,15.",
    signature: "„TikTok ți-a mâncat creierul.”",
    recognize: "Când auzi „clipurile strică atenția”, întreabă: s-a văzut ce a fost întâi?",
    design:
      "Într-un clip sau un articol spune: „merg împreună, nu se știe ce o produce pe cealaltă”. E adevărat și tot prinde.",
    refuse: "Nu speria părinții cu o cauză pe care n-a dovedit-o nimeni.",
    limits:
      "Legături dintr-un singur moment, mai ales cu timp spus din memorie. Studiul nou nu e publicat încă.",
    tags: ["nguyen", "neatentie", "tiktok"],
    related: ["pestisorul-auriu", "clipuri-legate", "scroll-infinit", "protocol-orben"],
    protocols: [
      {
        cite: "Nguyen et al., Psychological Bulletin, 2025",
        n: "98.299 de oameni, 71 de studii",
        result:
          "Mai multe clipuri scurte, atenție mai slabă (r = −0,38) și stăpânire de sine mai slabă (r = −0,41). Legături, nu cauze.",
        status: "contestat",
      },
      {
        cite: "Chen et al., bioRxiv, 2026",
        n: "395 de tineri de 18–24 de ani, cu timpul luat din telefon",
        result:
          "Nicio legătură sigură cu atenția; memorie mai slabă, β = −0,15. Document nepublicat încă.",
        status: "contestat",
      },
    ],
  },
  {
    id: "clipuri-legate",
    domain: "protocol",
    node: "hip",
    title: "Dintr-un șir de clipuri scurte ții minte mai puțin decât dintr-un film la fel de lung",
    kicker: "Wei și colab., Communications Psychology, 2026",
    summary:
      "Studenții au văzut zece minute de călătorii: unii ca un șir de clipuri scurte, alții ca un film cu fir. La întrebările de după, cei cu clipurile au răspuns bine la 41–44%, cei cu filmul la 53–66%.",
    mechanism:
      "Probabil fiecare tăietură te pune să o iei de la capăt, iar faptele rămân fără fir care să le lege.",
    substrate:
      "Răspunsuri bune la întrebări despre ce s-a văzut. Studiul are și o scanare, dar cifrele de aici sunt răspunsurile.",
    evidence:
      "Wei și colab., Communications Psychology, 2026 (citit textul): 180 de oameni, 40,7% față de 53,3%; apoi 185 de oameni care știau că vor fi întrebați, 43,5% față de 65,8%. Studiul nu a fost anunțat dinainte.",
    signature: "„Am văzut ceva despre asta ieri… nu mai știu ce.”",
    recognize:
      "Cere-i cuiva, a doua zi, să spună ce a văzut. Din clipuri rămâne senzația, din film rămâne povestea.",
    design:
      "Când vrei ca omul să țină minte cum se face ceva, pune pe pagină sau pe YouTube un film cu fir. Clipul scurt ține o singură idee și trimite la film.",
    refuse: "Nu promite „înveți meseria din clipuri de 30 de secunde”.",
    limits:
      "Studenți dintr-un oraș din China, filme de călătorie. Un singur clip, văzut separat, nu s-a testat.",
    tags: ["wei communications", "memorie video", "tiktok"],
    related: ["clipuri-si-atentie", "protocol-spatiare", "incarcare-cognitiva", "pestisorul-auriu"],
    protocols: [
      {
        cite: "Wei et al., Communications Psychology, 2026",
        n: "180 și 185 de studenți în primele două experimente",
        result:
          "Răspunsuri bune: 40,7% după clipuri și 53,3% după film; când știau că vor fi întrebați, 43,5% și 65,8%.",
        status: "mic",
      },
    ],
  },
  {
    id: "suspans-vazut",
    domain: "protocol",
    node: "acc",
    title: "La meciuri și jocuri, așteptarea ține lumea; surpriza, doar uneori",
    kicker: "Simonov, Ursu & Zheng, 2022 · Buraimo și colab., 2020 · Bizzozero și colab., 2016",
    summary:
      "Cât timp rezultatul se poate întoarce, oamenii rămân. La turneele de jocuri video a contat așteptarea, nu surpriza. La fotbal au contat amândouă. La tenis, surpriza a adus mai mulți privitori decât așteptarea.",
    mechanism:
      "Suspansul cere să vezi două sfârșituri posibile și să-ți pese care vine. Surpriza lucrează doar în clipa ei.",
    substrate:
      "Câți oameni rămân sau vin, minut cu minut. Sport și jocuri, nu clipuri și nu reclame.",
    evidence:
      "Simonov, Ursu și Zheng, Journal of Marketing Research, 2022 (rezumatul): turnee de Counter-Strike pe Twitch; un suspans mai mare scade plecările cu 0,27 puncte pe rundă, surpriza aproape deloc. Buraimo, Forrest, McHale și Tena, Economic Inquiry, 2020 (rezumatul): aproape 50.000 de minute de fotbal englez; contează și suspansul, și surpriza. Bizzozero, Flepp și Franck, Journal of Economic Behavior & Organization, 2016: tenis la Wimbledon; surpriza a adus circa 2.630 de privitori pe minut, suspansul 1.260.",
    signature: "„Cade sau nu cade?”",
    recognize:
      "Oprește clipul la jumătate și întreabă: ce se mai poate întâmpla? Dacă e un singur răspuns, nu e suspans.",
    design:
      "Arată din timp amândouă sfârșiturile, și reușita, și ce se strică, apoi amână clipa în care se hotărăște. Răspunsul adevărat vine la capăt. Păstrează și surprizele, când le ai.",
    refuse: "Nu inventa un pericol și nu promite un sfârșit pe care nu-l arăți.",
    limits:
      "La clipuri scurte și la explicații n-a măsurat nimeni. Ce se întâmplă după ce omul ghicește e altă lege: vezi „Omul se uită până ghicește răspunsul”. Că merge și acolo e o presupunere bună. În reclamă, omul tot trebuie să știe repede ce vinzi.",
    tags: ["simonov", "ursu zheng", "buraimo", "bizzozero", "suspans"],
    related: [
      "gol-curiozitate",
      "rasturnari",
      "titluri-vagi",
      "viteza-bucuriei",
      "pana-ghiceste",
      "deznodamant-dezvaluit",
    ],
    protocols: [
      {
        cite: "Simonov, Ursu & Zheng, Journal of Marketing Research, 2022",
        n: "nu e un experiment cu N citit aici. Turnee de Counter-Strike pe Twitch; rezumatul nu dă numărul de privitori",
        result:
          "O abatere în plus de suspans: plecări cu 0,27 puncte mai mici pe rundă. Surpriza, aproape nimic.",
        status: "mic",
      },
      {
        cite: "Buraimo, Forrest, McHale & Tena, Economic Inquiry, 2020",
        n: "aproape 50.000 de minute de fotbal englez la televizor",
        result:
          "Audiența urcă și cu suspansul, și cu surpriza, și cu răsturnările față de ce se aștepta înainte de meci.",
        status: "ține",
      },
      {
        cite: "Bizzozero, Flepp & Franck, J. Economic Behavior & Organization, 2016",
        n: "nu e un experiment cu N citit aici. Meciuri de la Wimbledon",
        result: "Surpriza a adus circa 2.630 de privitori pe minut, suspansul circa 1.260.",
        status: "contestat",
      },
    ],
  },
  {
    id: "un-singur-gest",
    domain: "protocol",
    node: "ins",
    title: "O poză cu o singură acțiune place mai mult decât una în care se întâmplă multe deodată",
    kicker: "Bünzli, Weber & Gräbner, International Journal of Advertising, 2026",
    summary:
      "Pe Instagram, pozele în care cineva face un singur lucru au strâns mai multe aprecieri decât cele cu mai multe acțiuni. Un experiment a arătat și de ce: mai multe acțiuni fac poza dezordonată și mai greu de priceput.",
    mechanism: "Ochiul caută ce se întâmplă. Când sunt trei răspunsuri, renunță.",
    substrate: "Aprecieri pe postări și note într-un experiment. Nu clicuri și nu vânzări.",
    evidence:
      "Bünzli, Weber și Gräbner, International Journal of Advertising, 2026 (am citit rezumatul): 7.142 de postări ale 100 de mărci mari și un experiment cu 503 oameni.",
    signature: "Copilul fuge, câinele sare, mama toarnă, și tu nu știi unde să te uiți.",
    recognize: "Spune într-un verb ce se întâmplă în poză. Ai nevoie de două?",
    design: "O poză, un gest: mâna care toarnă. Dacă ai trei momente, fă trei poze.",
    refuse: "Nu tăia din poză un lucru care schimbă înțelesul, de pildă defectul.",
    limits: "Mărci mari și aprecieri. La postări e o legătură; cauza s-a văzut doar în experiment.",
    tags: ["bunzli", "grabner"],
    related: ["o-privire", "marime-si-centru", "text-mediu", "incarcare-cognitiva"],
    protocols: [
      {
        cite: "Bünzli, Weber & Gräbner, International Journal of Advertising, 2026",
        n: "7.142 de postări ale 100 de mărci și 503 oameni într-un experiment",
        result:
          "O singură acțiune în poză: mai multe aprecieri. Mai multe acțiuni fac imaginea dezordonată și greu de priceput.",
        status: "mic",
      },
    ],
  },
  {
    id: "cui-ii-pasa",
    domain: "protocol",
    node: "dmn",
    title: "Trimitem ce îi privește pe cei pe care îi știm",
    kicker: "Cosme și colab., PNAS Nexus, 2025 · Barasch & Berger, 2014",
    summary:
      "Când oamenii s-au gândit de ce i-ar privi o știre pe cei pe care îi știu, au vrut mai des s-o dea mai departe. Unui singur om îi trimitem mai ales ce îi folosește lui; în fața tuturor avem grijă să nu ieșim prost noi.",
    mechanism:
      "Când scrii unuia singur, te gândești la el. Când scrii la toți, te gândești la tine. Așa explică autorii.",
    substrate:
      "Dorința de a trimite și trimiteri în experimente, plus o scanare într-unul dintre studii. Erau știri și povești, nu clipuri.",
    evidence:
      "Cosme și colab., PNAS Nexus, 2025, citit pe secțiuni: patru studii, 2.559 de oameni din Statele Unite și Olanda, știri despre climă și sănătate. Legătura dintre „îi privește pe ai mei” și trimitere a fost mai mare la mesajul direct (0,36, interval 0,33–0,38) decât la postarea publică (0,21, interval 0,19–0,23). În experimentul din viața de zi cu zi, doar ea a mers și cu trimiterea adevărată, iar îndemnul „gândește-te cui îi folosește” a ajutat puțin. Barasch și Berger, Journal of Marketing Research, 2014: șase studii; ce e folositor ajungea mai des la un singur om (76,7%) decât la mai mulți (61,4%).",
    signature: "„Asta e pentru mama.” Și degetul e deja pe „trimite”.",
    recognize:
      "Completează: „i-l trimit lui ___, cu vorbele ___”. Dacă rămâne gol, nimeni nu-l trimite.",
    design:
      "Înainte să scrii, alege omul care îl primește: tatăl care nu merge la doctor, prietena care se mută. Scrie apoi o frază în care expeditorul îl recunoaște. Nu cere tu trimiterea.",
    refuse:
      "Nu pune „trimite-i-l mamei” ca momeală: Facebook și Instagram arată mai puțin postările care cer distribuiri.",
    limits:
      "Știri și povești, nu clipuri. Cât a mișcat îndemnul diferă mult de la un studiu la altul: mult pe internet, puțin în viața de zi cu zi, deloc în scanner. O trimitere nu e o vizualizare în plus și nici o vânzare.",
    tags: ["cosme", "barasch", "distribuire"],
    related: [
      "valoare-impartire",
      "emotie-raspandire",
      "aproape-de-casa",
      "auto-referinta",
      "pretextul-bun",
    ],
    protocols: [
      {
        cite: "Cosme et al., PNAS Nexus, 2025",
        n: "2.559 de oameni din Statele Unite și Olanda, patru studii",
        result:
          "Când s-au gândit de ce îi privește știrea pe ei sau pe cei pe care îi știu, oamenii au vrut mai des s-o trimită. Pentru trimiterea directă, legătura cu cei cunoscuți: 0,36; pentru postarea publică: 0,21.",
        status: "mic",
      },
      {
        cite: "Barasch & Berger, Journal of Marketing Research, 2014",
        n: "nu e un experiment cu N citit aici. Șase studii; numărul de oameni nu e în rezumat",
        result:
          "Unui singur om i s-a trimis mai des ceva folositor: 76,7% față de 61,4% la mai mulți.",
        status: "mic",
      },
    ],
  },
  {
    id: "pretextul-bun",
    domain: "protocol",
    node: "dmn",
    title: "Vrem să-i scriem cuiva și nu îndrăznim; „am văzut ceva drăguț” e un pretext slab",
    kicker: "Aknin & Sandstrom, Communications Psychology, 2024 · Liu și colab., 2023",
    summary:
      "Cam o treime dintre oameni i-au scris unui prieten vechi, deși voiau, îi aveau numărul și li s-a dat timp. Întrebați ce motiv i-ar face să scrie, au pus sus ziua lui de naștere, apoi o amintire trăită împreună și o sărbătoare. „Am văzut ceva ce i-ar plăcea” a ieșit penultimul din opt.",
    mechanism:
      "Un prieten vechi pare aproape un străin, deci ne jenăm. Un motiv care e al celor doi trece peste jenă.",
    substrate: "Câți au trimis cu adevărat mesajul și note date motivelor, de la 1 la 7.",
    evidence:
      "Aknin și Sandstrom, Communications Psychology, 2024 (citit): 401 studenți canadieni la motive, nota pentru ziua de naștere 4,8, pentru amintirea comună 3,6, pentru sărbătoare 3,5, pentru ceva văzut cam 2,7 (citită de pe grafic). La trimis pe bune, 453 și 604 oameni: au scris 27,8% și 36,8%. După câteva minute de mesaje către oameni apropiați, 53% față de 31%. Liu și colab., Journal of Personality and Social Psychology, 2023 (rezumatul): cel care primește se bucură mai mult decât crede cel care scrie.",
    signature: "„I-aș scrie, dar ce zic după atâta timp?”",
    recognize:
      "Caută în clip sau în felicitare ceva ce doar doi oameni știu. Dacă e doar drăguț, nu deschide ușa.",
    design:
      "Fă materialul în jurul unei amintiri pe care o au doi oameni sau al unei zile: ziua de naștere, prima zăpadă, bacalaureatul. La un cadou, dă și vorba gata scrisă: „mi-am adus aminte de noi la mare”.",
    refuse: "Nu face oamenii să se simtă vinovați că n-au sunat.",
    limits:
      "Studenți canadieni și prieteni vechi. Despre mamă, frate sau clipuri pe rețele n-a întrebat nimeni. Nota de 2,7 e citită de pe grafic.",
    tags: ["aknin", "sandstrom"],
    related: ["cui-ii-pasa", "cerere-nerostita", "dorul-de-altadata"],
    protocols: [
      {
        cite: "Aknin & Sandstrom, Communications Psychology, 2024",
        n: "401 studenți la motive; 453 și 604 oameni la trimis",
        result:
          "Motive de a scrie: ziua de naștere 4,8 din 7, o amintire comună 3,6, o sărbătoare 3,5; „am văzut ceva ce i-ar plăcea”, penultimul din opt. Au trimis mesajul 27,8% și 36,8%.",
        status: "mic",
      },
      {
        cite: "Liu, Rim, Min & Min, J. Personality and Social Psychology, 2023",
        n: "nu e un experiment cu N citit aici. Mai multe experimente anunțate dinainte; rezumatul nu dă numărul de oameni",
        result:
          "Oamenii cred că celălalt se va bucura mai puțin decât se bucură de fapt când cineva îi scrie.",
        status: "mic",
      },
    ],
  },
  {
    id: "dorul-de-altadata",
    domain: "protocol",
    node: "hip",
    title:
      "Dorul de altădată crește dorința de a cumpăra, mai ales printr-o întâmplare văzută, nu printr-un obiect vechi",
    kicker: "Santini și colab., Psychology & Marketing, 2023",
    summary:
      "Amintirile frumoase îi fac pe oameni să se simtă bine, să placă mai mult ce le arăți și să spună că ar cumpăra. O întâmplare de atunci, cu oameni, a mers mai bine decât un obiect vechi, iar imaginea mai bine decât textul. Vârsta n-a contat.",
    mechanism: "Autorii leagă dorul de senzația că viața ta e una singură, de atunci până azi.",
    substrate: "Stare, păreri și intenții, în experimente. Nu vânzări și nu vizualizări.",
    evidence:
      "Santini, Lim, Ladeira, Pinto, Herter și Rasul, Psychology & Marketing, 2023 (am citit rezumatul): 22 de experimente, 90 de rezultate, 9.757 de oameni. Rezumatul nu dă mărimea.",
    signature: "„Mirosul de cozonac din bucătăria mică, cu ușa închisă.”",
    recognize: "În poza ta sunt oameni sau doar un radio vechi?",
    design:
      "Arată masa, oamenii și ce făceau, apoi produsul în locul lui din scenă. Întâmplarea să fie cu putință, nu de poveste.",
    refuse: "Nu inventa o tradiție de familie sau un an de înființare.",
    limits:
      "Mai ales intenții, mai mari unde au fost mai multe femei. În culturile care se uită mai mult spre viitor, efectul scade. La clipuri, dorul nu desparte singur ce merge de ce nu merge.",
    tags: ["santini", "nostalgie", "nostalgic"],
    related: ["transport-narativ", "auto-referinta", "pretextul-bun"],
    protocols: [
      {
        cite: "Santini et al., Psychology & Marketing, 2023",
        n: "22 de experimente, 90 de rezultate, 9.757 de oameni",
        result:
          "Dorul crește plăcerea, părerea bună și intenția de a cumpăra. Mai tare la întâmplări decât la obiecte și la imagini decât la text; vârsta n-a contat. Am citit rezumatul.",
        status: "ține",
      },
    ],
  },
  {
    id: "tu-al-tuturor",
    domain: "protocol",
    node: "dmn",
    title: "„Tu” spus despre oricine apropie puțin; lipit peste orice, nu ajută",
    kicker: "Orvell, Kross & Gelman, PNAS, 2020 · Niu și colab., Scientific Reports, 2025",
    summary:
      "„Nu înțelegi un om până nu mergi un drum în papucii lui.” Acel „tu” e al tuturor. În cărți, frazele subliniate îl au mult mai des, iar în experimente a apropiat ideea de om, dar puțin. Și în certurile de pe internet, comentariile cu acest „tu” au schimbat ceva mai des părerea cuiva.",
    mechanism:
      "Probabil „tu” te pune o clipă în locul acela, chiar când știi că nu despre tine e vorba.",
    substrate:
      "Ce subliniază cititorii și cât de aproape simt o idee, pe o scară până la 5. Nu clicuri.",
    evidence:
      "Orvell, Kross și Gelman, Proceedings of the National Academy of Sciences, 2020: subliniate de peste un sfert de milion de ori, 26% dintre pasaje aveau acest „tu”, față de 3% la celelalte. Patru experimente, 1.900 de oameni: diferență de 0,07–0,09 pe o scară până la 5. Pe clipurile TikTok numărate de noi, cuvântul „tu” a apărut la fel de des la cele mari și la cele slabe. Niu și colab., Scientific Reports, 2025 (rezumatul), printre autori fiind și cei trei de la primul studiu: 204.120 de comentarii dintr-un loc unde lumea se contrazice; fiecare „tu” al tuturor a mers cu până la 14% mai multe șanse de a convinge. O legătură, nu o cauză: când au încercat și printr-un experiment, „tu” spus despre oricine n-a convins mai mult decât „tu” spus omului.",
    signature: "„Știi cum e când îți uiți cheile?”",
    recognize: "Înlocuiește „tu” cu „oamenii”. Dacă nu se pierde nimic, era de umplutură.",
    design:
      "Folosește „tu” când lucrul chiar i se poate întâmpla omului. Altfel spune povestea celuilalt, cu numele lui.",
    refuse: "Nu-i spune omului ceva despre el pe care n-ai de unde să-l știi.",
    limits:
      "Efect foarte mic în experimente, iar cele două studii vin de la aceeași echipă. Pasajele subliniate sunt o legătură: cine scrie bine folosește și „tu”. În română, unde „tu” se simte altfel față de „dumneavoastră”, nu s-a măsurat.",
    tags: ["orvell", "kross", "gelman", "jurgens"],
    related: ["auto-referinta", "tu-ori-dvs", "unitate"],
    protocols: [
      {
        cite: "Orvell, Kross & Gelman, PNAS, 2020",
        n: "1.900 de oameni în patru experimente; plus pasaje din cărți electronice",
        result:
          "Pasajele subliniate aveau „tu”-ul general în 26% din cazuri, celelalte în 3%. În experimente, diferența a fost de 0,07–0,09 pe o scară până la 5.",
        status: "mic",
      },
      {
        cite: "Niu et al., Scientific Reports, 2025",
        n: "204.120 de comentarii dintr-o dezbatere pe internet",
        result:
          "Fiecare „tu” spus despre oricine: cu până la 14% mai multe șanse de a schimba o părere. O legătură. Am citit rezumatul.",
        status: "mic",
      },
    ],
  },
  {
    id: "primul-like",
    domain: "protocol",
    node: "ins",
    title:
      "Primul like de sub o reclamă contează; următoarele aduc mai mult like-uri decât clicuri",
    kicker: "Huang & Lin, Journal of Marketing, 2025",
    summary:
      "Când sub o reclamă se vede primul like al unui prieten, oamenii și apreciază, și dau clic mai mult. Like-urile care vin după aduc alte like-uri, dar nu și clicuri, în afară de mărcile puțin cunoscute, unde ajută și la clicuri.",
    mechanism:
      "Primul like arată că reclama nu e pustie. După el, numărul mai spune ceva nou doar despre cine nu e cunoscut.",
    substrate:
      "Aprecieri și clicuri pe WeChat, unde se văd like-urile prietenilor. Nu cumpărături.",
    evidence:
      "Huang și Lin, Journal of Marketing, 2025 (am citit rezumatul): un test mare pe WeChat, trei studii pe internet și un model. Rezumatul nu dă mărimea.",
    signature: "Zero reacții sub reclamă, și parcă ți-e rușine să fii primul.",
    recognize: "Compară clicurile, nu inimile, la aceeași postare cu puține și cu multe reacții.",
    design:
      "Dacă ești mic, promovează o postare care are deja reacții adevărate, nu una goală. Cere câtorva clienți mulțumiți să scrie ce au primit.",
    refuse:
      "Nu cumpăra like-uri. Aprecierile false sunt interzise (Legea 363/2007, anexa 1, punctul 27) și, dincolo de primul, nici nu aduc clicuri celor cunoscuți.",
    limits:
      "Pe Facebook sau TikTok omul vede like-uri de la necunoscuți, deci poate ieși altfel. O singură echipă.",
    tags: ["huang lin", "primul like", "wechat"],
    related: ["vizualizari-nu-vanzari", "norme-dovada", "cele-mai-cerute"],
    protocols: [
      {
        cite: "Huang & Lin, Journal of Marketing, 2025",
        n: "nu e un experiment cu N citit aici. Un test mare pe WeChat și trei studii; rezumatul nu dă numărul de oameni",
        result:
          "Primul like crește și aprecierile, și clicurile. Următoarele cresc clicurile doar la mărcile puțin cunoscute.",
        status: "mic",
      },
    ],
  },
];
