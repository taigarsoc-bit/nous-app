import type { Entry } from "@/lib/nous/types";

export const part13: Entry[] = [
  {
    id: "goebbels",
    domain: "masa",
    node: "pfc",
    title: "Goebbels: repetiție și dușman comun",
    kicker: "Joseph Goebbels · 1897–1945",
    summary: "Ministrul propagandei naziste. A controlat presa, radioul și filmul. A mizat pe repetiție, pe un dușman comun și pe emoție în loc de argumente. Asta spune ce a făcut, nu cât a mers: la alegerile din martie 1933, radioul le-a adus naziștilor câteva puncte procentuale.",
    mechanism: "Repetă aceeași temă, dar nu la nesfârșit: după jurnalul lui, credea că repetiția strică atunci când tema plictisește. Numește un dușman. Leagă totul de el. Emoția vine înaintea dovezii. Nu e o tehnică de învățat. E un avertisment despre controlul total al canalelor.",
    substrate:
      "Nu e un circuit. E monopol pe canale plus repetiție. Când un singur actor controlează radioul, presa și filmul, repetiția nu mai are contra-voce.",
    evidence: "Documentat în arhivele Ministerului Propagandei. Studiat ca exemplu de propagandă de stat, nu ca model. Ellul și alții l-au analizat ca să arate limitele și costurile. Doob, 1950, a citit aproape 6.800 de pagini din jurnalul atribuit lui: repetiția și dușmanul comun sunt acolo, iar o campanie antisemită a ținut săptămâni. Jurnalul poate să nu spună tot adevărul. Cât a mers s-a numărat mai târziu: radioul le-a adus naziștilor cam 2,9 puncte procentuale la alegerile din martie 1933, iar mesajul antisemit a avut efect invers unde antisemitismul era slab. Discursurile lui Hitler au schimbat foarte puțin voturile, cu o excepție: turul al doilea al prezidențialelor din 1932.",
    signature: "Aceeași frază, de multe ori, cu un dușman numit.",
    recognize: "Dacă un mesaj se repetă identic pe toate canalele și are un dușman clar, e tiparul. Nu înseamnă că e adevărat.",
    design: "Pentru a recunoaște: caută repetiția și dușmanul. Pentru a te apăra: cere sursa și contra-argumentul.",
    refuse: "Nu scriu mesaje în stilul ăsta. Nu e un instrument. E un avertisment.",
    limits: "Context istoric specific: stat totalitar, monopol media. Nu se transferă direct la platforme deschise. Studiul lui e despre ce se întâmplă când nu există contra-voce.",
    tags: ["goebbels", "propaganda", "repetitie", "dusman", "nazist"],
    related: ["bernays", "ellul", "adevar-iluzoriu"],
  },
  {
    id: "ivy-lee",
    domain: "strategie",
    node: "pfc",
    title: "Ivy Lee: comunicatul și gestionarea imaginii",
    kicker: "Ivy Lee · 1877–1934",
    summary:
      "Rivalul lui Bernays. A inventat comunicatul de presă și a gestionat imaginea companiilor după scandaluri. A lucrat pentru Rockefeller după Ludlow.",
    mechanism:
      "În loc să ascundă, publică o versiune. Comunicatul de presă dă faptele pe care vrei să le circule. Gestionarea imaginii e despre ce se spune după ce s-a întâmplat, nu despre a împiedica să se întâmple.",
    substrate:
      "Nu e psihologie de circuit. E control al narațiunii prin primul mesaj care ajunge la presă.",
    evidence:
      "A lucrat pentru Pennsylvania Railroad și pentru Rockefeller. Comunicatul de presă ca formă standard e asociat cu el. Nu a lăsat o teorie academică. A lăsat o practică.",
    signature: "Un scandal, apoi un comunicat care spune ce s-a întâmplat, în termeni controlați.",
    recognize: "Dacă primul mesaj după un scandal vine de la cel implicat și e formulat ca fapt, e tiparul Lee.",
    design: "Pentru transparență: comunicatul e util când e urmat de acces la date. Pentru manipulare: e util când e singurul mesaj.",
    refuse: "Nu scriu comunicate care ascund. Dacă vrei să gestionezi o imagine, spune ce s-a întâmplat.",
    limits: "Practică de început de secol XX. Presa era mai centralizată. Azi, comunicatul e unul dintre multe mesaje.",
    tags: ["ivy lee", "comunicat", "imagine", "scandal", "rockefeller"],
    related: ["bernays", "presuasiune"],
  },
  {
    id: "munzenberg",
    domain: "masa",
    node: "pfc",
    title: "Münzenberg: organizații de fațadă",
    kicker: "Willi Münzenberg · 1889–1940",
    summary:
      "Propagandistul Cominternului. A creat rețele de organizații care păreau independente, dar serveau aceeași linie. Tehnica se folosește și azi.",
    mechanism:
      "Nu spui direct. Creezi sau finanțezi organizații care par separate. Ele repetă mesajul. Publicul vede mai multe voci, nu una. Pare consens, e coordonare.",
    substrate:
      "Nu e un circuit. E arhitectură organizațională. Identitatea socială se leagă de organizația vizibilă, nu de sursa din spate.",
    evidence:
      "Documentat în istoria Cominternului. Organizații precum Liga împotriva Imperialismului. Studiat ca tehnică de influență prin intermediari. Nu e o teorie psihologică. E o practică politică.",
    signature: "Mai multe organizații, același mesaj, nicio legătură vizibilă.",
    recognize: "Dacă mai multe grupuri spun același lucru cu aceleași cuvinte și nu se citează între ele, întreabă de sursă.",
    design: "Pentru transparență: arată finanțarea. Pentru a recunoaște: caută coordonarea, nu doar mesajul.",
    refuse: "Nu proiectez rețele de fațadă. Dacă vrei influență, spune cine ești.",
    limits: "Context istoric specific. Tehnica e reală, dar eficacitatea depinde de cât de închis e mediul informațional.",
    tags: ["munzenberg", "fatada", "comintern", "retea", "intermediar"],
    related: ["identitate-sociala", "cascada-informationala"],
  },
  {
    id: "cambridge-analytica",
    domain: "strategie",
    node: "str",
    title: "Cambridge Analytica: microtargeting",
    kicker: "2014–2018",
    summary:
      "Firmă care a construit profiluri psihologice din like-uri de Facebook și a livrat mesaje diferite la oameni diferiți. Scandalul a arătat unde se ajunge cu datele personale.",
    mechanism:
      "Like-urile prezic trăsături. Trăsăturile prezic ce mesaj te mișcă. În loc de un mesaj pentru toți, ai mii de variante. Fiecare vede ce i se potrivește. Nu e magie. E segmentare pe scară.",
    substrate:
      "Date comportamentale plus modele de personalitate. Nu e un circuit nou. E același wanting și aceeași identitate, dar livrate individual.",
    evidence:
      "Documentat în investigații (Guardian, NYT, 2018) și în audieri. Christopher Wylie a descris procesul. Efectul real pe vot e disputat. Ce nu e disputat: datele au fost luate fără consimțământ clar.",
    signature: "Același subiect, mesaje diferite, în funcție de cine ești.",
    recognize: "Dacă vezi reclame foarte specifice pe teme politice și nu știi de ce ți se arată, e tiparul.",
    design: "Pentru apărare: limitează datele. Pentru transparență: cere să vezi de ce ți se arată un mesaj.",
    refuse: "Nu construiesc profiluri din date personale. Nu scriu variante de mesaj pe segmente psihologice.",
    limits: "Că un profil ar fi mutat alegeri nu e dovedit, iar o sinteză din 2025, pe 41 de studii, găsește că mesajele potrivite pe personalitatea ghicită abia mișcă ce face omul: vezi „Reclama potrivită pe personalitatea ghicită de pe internet aproape că nu schimbă nimic”. Ce e clar: datele au fost strânse pe ascuns.",
    tags: ["cambridge", "microtargeting", "facebook", "date", "profil"],
    related: ["identitate-sociala", "meniu-algoritmic", "personalitatea-ghicita"],
  },
  {
    id: "lifton",
    domain: "individ",
    node: "pfc",
    title: "Lifton: cele 8 criterii ale reformei gândirii",
    kicker: "Robert Jay Lifton · 1961",
    summary:
      "A vorbit cu 25 de occidentali și 15 chinezi care trecuseră prin reformă a gândirii. A descris 8 criterii prin care un mediu închis schimbă ce crede omul. Se folosesc și azi ca să recunoști sectele.",
    mechanism:
      "Controlul mediului, controlul comunicării, cererea de puritate, cultul confesiunii, știința sacră, încărcarea limbajului, doctrina peste persoană, dispensarea existenței. Nu e o tehnică. E o descriere a ce se întâmplă când un grup controlează tot ce auzi și tot ce poți spune.",
    substrate:
      "Presiune socială plus izolare informațională. Nu e un circuit special. E conformitate și identitate, duse la extrem.",
    evidence:
      "Thought Reform and the Psychology of Totalism (1961). Douăzeci și cinci de occidentali și cincisprezece chinezi. În medie circa 15–20 de ore cu fiecare occidental. Prefața mulțumește celor patruzeci. Sunt discuții, nu un experiment controlat. Cele 8 criterii sunt folosite în literatura despre secte.",
    signature: "Un grup care controlează ce auzi, ce spui și cine ești.",
    recognize: "Dacă un grup îți cere să rupi legăturile, să confesezi public și să folosești doar limbajul lor, e tiparul.",
    design: "Pentru a recunoaște: verifică dacă poți pleca și dacă poți auzi alte voci. Pentru a te apăra: păstrează o legătură în afara grupului.",
    refuse: "Nu descriu cum să aplici criteriile. Le descriu ca să le recunoști.",
    limits: "Context de prizonierat și de secte închise. Nu se aplică direct la media deschise. Eficacitatea depinde de izolare.",
    tags: ["lifton", "thought reform", "secta", "criterii", "izolare"],
    related: ["conformitate", "identitate-sociala", "obedienta"],
  },
  {
    id: "schein",
    domain: "individ",
    node: "pfc",
    title: "Schein: persuasiune coercitivă",
    kicker: "Edgar Schein · Coercive Persuasion",
    summary:
      "A vorbit cu 15 americani care trecuseră prin reformă a gândirii. Autorii spun că nu e un eșantion reprezentativ. Schimbarea, când a venit, a fost legată de presiune de grup și de controlul recompenselor, nu de magie.",
    mechanism:
      "Izolare, apoi presiune de la cei din jur, apoi recompensă când cedezi. Nu e spălare de creier în sensul popular. E condiționare socială în mediu închis. Omul cedează ca să scape de presiune, apoi găsește motive.",
    substrate:
      "Conformitate plus recompensă socială. Același mecanism ca în experimentele de grup, dar cu miză mai mare și fără ieșire.",
    evidence:
      "Coercive Persuasion (1961), cu Inge Schneier și Curtis Barker. Eșantionul final: only fifteen people. Autorii nu au căutat un eșantion reprezentativ. Discuțiile au fost la trei–cinci ani după. Cer ca afirmațiile să fie citite ca ipoteze.",
    signature: "Presiune de la grup, apoi ușurare când ești de acord.",
    recognize: "Dacă singura cale de a scăpa de presiune e să fii de acord, e tiparul.",
    design: "Pentru a recunoaște: întreabă dacă poți spune nu fără cost. Pentru a te apăra: păstrează o ieșire.",
    refuse: "Nu descriu cum să aplici presiunea. O descriu ca să o recunoști.",
    limits: "Context de captivitate. În medii deschise, omul poate pleca. Eficacitatea scade când există alternativă.",
    tags: ["schein", "coercitiv", "presiune", "grup", "prizonier"],
    related: ["conformitate", "lifton", "disonanta"],
  },
  {
    id: "ellul",
    domain: "masa",
    node: "pfc",
    title: "Ellul: propaganda ca mit colectiv",
    kicker: "Jacques Ellul · Propaganda, 1962",
    summary:
      "Cea mai profundă analiză a propagandei moderne. Nu minte neapărat. Integrează omul într-un mit colectiv. Omul participă, nu e doar țintă.",
    mechanism:
      "Propaganda orizontală: oamenii se conving între ei. Propaganda verticală: de sus în jos. Modernă e mai ales orizontală. Nu îți spune ce să crezi. Îți dă un cadru în care ce crezi deja are sens. Mitul e povestea care leagă totul.",
    substrate:
      "Nu e un circuit. E un sistem de sens. Omul caută coerență. Propaganda îi dă o coerență gata făcută.",
    evidence:
      "Propaganda: The Formation of Men's Attitudes (1962). Ellul scrie că metoda lui nu e nici abstractă, nici statistică, și că în fața propagandei totale testele sunt inutile. Analiză teoretică, nu experiment. A argumentat că propaganda eficientă nu e minciună, ci selecție și cadru.",
    signature: "Nu ți se spune ce să crezi. Ți se dă o poveste în care ce crezi deja se potrivește.",
    recognize: "Dacă un mesaj nu contrazice nimic din ce crezi și leagă totul într-o poveste, e tiparul Ellul.",
    design: "Pentru a recunoaște: caută ce lipsește din poveste. Pentru a te apăra: cere faptele care nu se potrivesc.",
    refuse: "Nu construiesc mituri colective. Dacă vrei să convingi, spune faptele și lasă omul să le lege.",
    limits: "Teorie, nu date experimentale. Ellul a scris înainte de internet. Mecanismul de coerență rămâne, canalele s-au schimbat.",
    tags: ["ellul", "propaganda", "mit", "coerenta", "orizontal"],
    related: ["confirmare", "identitate-sociala", "bernays"],
  },
  {
    id: "hare",
    domain: "individ",
    node: "pfc",
    title: "Hare: psihopatia apare și în afara închisorii, dar rar",
    kicker: "Robert Hare · Snakes in Suits",
    summary: "Trăsături psihopatice apar și în afara închisorii, dar rar, iar legătura lor cu funcțiile de conducere e slabă. Hare le-a descris în corporații și în relații: farmec, minciună și lipsă de empatie. Cei mai mulți oameni care mint nu sunt psihopați.",
    mechanism: "Tiparul descris de Hare: farmec la început. Minciună fără cost emoțional. Lipsă de remușcare. Folosirea celorlalți ca instrumente. Nu e o tehnică pe care o înveți. E un tipar de personalitate. Hare a construit o listă de criterii (PCL-R) pentru evaluare clinică.",
    substrate:
      "Diferențe în procesarea emoțională și în controlul impulsurilor. Nu e un circuit pe care îl activezi. E o distribuție de trăsături.",
    evidence: "Snakes in Suits (2006, cu Paul Babiak) descrie tiparul, nu îl numără. PCL-R e instrument clinic, nu test de internet. În normele ediției a 2-a, 5.408 bărbați deținuți au avut media 22,1, abatere 7,9. Alții au adunat apoi studiile din afara închisorii, în 2021: pe 11.497 de adulți, mulți dintre ei studenți, psihopatia măsurată cu instrumentul lui Hare apare la circa 1,2%, cu interval de la 0 la 3,7%. În organizații a ieșit 12,9%, dar din doar trei eșantioane, deci cifra e nesigură. O sinteză din 2019, pe 92 de eșantioane, găsește doar o legătură slabă între aceste trăsături și funcțiile de conducere.",
    signature: "Farmec, apoi folosire, apoi nicio remușcare.",
    recognize: "Dacă cineva pare perfect la început și apoi folosește oamenii fără cost, e un semnal. Nu e diagnostic.",
    design: "Pentru a recunoaște: uită-te la comportament pe termen lung, nu la prima impresie. Pentru apărare: verifică faptele, nu te lua după farmec.",
    refuse: "Nu descriu cum să manipulezi. Descriu tiparul ca să-l recunoști.",
    limits: "PCL-R e pentru clinică, nu pentru etichetare pe internet. Majoritatea oamenilor care mint nu sunt psihopați. Tiparul e rar.",
    tags: ["hare", "psihopat", "manipulator", "charm", "pcl"],
    related: ["simpatie", "disonanta"],
  },
];
