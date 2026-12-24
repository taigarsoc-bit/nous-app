import type { Entry } from "@/lib/nous/types";

export const part12: Entry[] = [
  {
    id: "energie-libera",
    domain: "creier",
    node: "pfc",
    title: "Creierul minimizează surpriza",
    kicker: "Friston · principiul energiei libere",
    summary:
      "Orice sistem adaptiv stă într-un număr mic de stări. Ca să rămână acolo, reduce surpriza pe termen lung. Nu măsoară surpriza direct. Minimizează o limită superioară a ei: energia liberă.",
    mechanism:
      "Percepția schimbă predicția ca să se potrivească cu simțurile. Acțiunea schimbă simțurile ca să se potrivească cu predicția. Învățarea schimbă modelul. Atenția schimbă precizia: cât de mult crezi predicția față de eroare. Totul e același lucru: cobori energia liberă.",
    substrate:
      "Codare predictivă pe ierarhii. Erorile de predicție urcă. Predicțiile coboară. Dopamina poate fi citită ca precizie sau ca surpriză, nu doar ca recompensă. Friston, Nature Reviews Neuroscience, 2010, 11:127–138.",
    evidence:
      "Principiul unifică percepția, acțiunea, învățarea și atenția sub o singură optimizare. Nu e un experiment cu n. E un cadru matematic. Explică de ce creierul e o mașină de predicție. Nu spune că fiecare neuron «calculează energia liberă».",
    signature:
      "Omul se mișcă ca să confirme ce se aștepta. Sau schimbă povestea ca să nu simtă surpriza.",
    recognize:
      "Dacă evită informația care ar strica modelul, minimizează surpriza, nu caută adevărul.",
    design:
      "Dă o predicție explicită înainte de fapt. Apoi arată eroarea. Modelul se actualizează doar când eroarea e văzută.",
    refuse:
      "Nu folosi surpriza ca să ții pe cineva în alertă permanentă. Un sistem care nu poate reduce surpriza se uzează.",
    limits:
      "E o teorie unificatoare, nu o măsurătoare. Multe predicții sunt greu de falsificat. Nu înlocuiește datele de la nivelul circuitelor.",
    tags: ["friston", "energie libera", "predictie", "surpriza", "bayes"],
    related: ["predictie", "salienta", "rpe"],
  },
  {
    id: "emotii-construite",
    domain: "creier",
    node: "ins",
    title: "Emoția e construită, nu declanșată",
    kicker: "Barrett · emoții construite",
    summary:
      "Nu există un circuit gata pentru «frica» sau «tristețea». Creierul ia senzații din corp, le pune o etichetă din experiența trecută și construiește o emoție pe loc, pentru situația aceea.",
    mechanism:
      "Affect de bază: plăcut/neplăcut, activare. Concepte de emoție, învățate, categorizează senzațiile. Aceeași senzație poate fi «anxietate» sau «entuziasm» după context. Nu e un declanșator. E o predicție care dă sens.",
    substrate:
      "Rețele de default, saliență și control. Insula pentru interocepție. Nu amigdala ca «centru al fricii». Barrett, SCAN, 2017, și How Emotions Are Made. Meta-analizele nu găsesc amprente fiziologice distincte pentru fiecare emoție.",
    evidence:
      "Oamenii folosesc aceleași cuvinte și simt lucruri diferite. Pacienți cu leziuni semantice nu sortează fețele pe emoții discrete, ci pe plăcut/neplăcut. Nu e «emoțiile nu există». E «nu sunt module înnăscute».",
    signature: "Aceeași inimă care bate tare e numită diferit după ce se întâmplă în jur.",
    recognize:
      "Dacă mesajul îți spune ce emoție «ar trebui» să simți înainte să simți, îți dă conceptul, nu senzația.",
    design:
      "Dă context, nu etichetă. Lasă omul să numească. Un concept impus e o predicție forțată.",
    refuse:
      "Nu pretinde că o față sau un corp «arată» o emoție universală. Variabilitatea e regula.",
    limits:
      "Nu neagă că unele răspunsuri sunt rapide și vechi. Spune că eticheta și experiența sunt construite. Dezbaterea cu teoriile de emoții de bază continuă.",
    tags: ["barrett", "emotie", "construita", "interoceptie", "concept"],
    related: ["interoceptie", "salienta", "reglare-emotie"],
  },
  {
    id: "model-euristic",
    domain: "strategie",
    node: "pfc",
    title: "Euristic sau sistematic",
    kicker: "Chaiken · 1980",
    summary:
      "Când ești implicat, tinzi să cântărești argumentele. Când nu ești implicat și n-ai încă o părere, te poți lua după o regulă scurtă: cine vorbește, câți sunt de acord, cât de lung e mesajul. Ambele pot lucra în același timp, iar testele mari nu sunt de acord cât de tare se vede diferența.",
    mechanism:
      "Modelul pornește de la efortul minim: preferi calea ieftină dacă ajunge. Are și un prag de suficiență: te gândești până ești destul de sigur. Contează și de ce te gândești: ca să afli adevărul, ca să te aperi sau ca să faci impresie.",
    substrate:
      "Nu e un circuit. E o alocare de resurse. Implicarea ridicată recrutează elaborare. Implicarea joasă lasă indiciile de sursă.",
    evidence:
      "Chaiken, JPSP, 1980, 39:752–766. Experimentul 1: 207 au început, 183 au rămas după eliminări. Implicare înaltă: mai multe argumente schimbă opinia, plăcerea vorbitorului nu. Implicare joasă: plăcerea schimbă, numărul de argumente nu. Experimentul 2: 80. După circa 10 zile, schimbarea pe implicare înaltă a rămas. O sinteză din 2015, cu 134 de rezultate, susține în general ideea că argumentul bun contează mai mult când oamenii se gândesc la mesaj. Un test din 2016, pe 2.365 de oameni, nu a găsit asta la cei cărora le place să gândească, iar altul din 2017, în nouă locuri, a găsit un efect foarte mic. O sinteză din 2010, cu 53 de studii, arată că sursa credibilă cântărește mai mult la cei care n-au încă o părere, dar cam la fel fie că subiectul îi privește mult, fie că îi privește puțin.",
    signature: "Da-ul vine de la «pare expert» sau de la «e lung», nu de la propoziție.",
    recognize:
      "Dacă poți spune de ce ești de acord fără să repeți un argument, probabil te-ai luat după o regulă scurtă.",
    design:
      "Pune întâi argumentul tare: și în testul din 2016 a convins mai mult decât cel slab. Pentru o decizie grea, ridică implicarea: o întrebare care cere răspunsul tău. Pentru una ușoară, la cineva fără o părere, un indiciu clar poate ajunge.",
    refuse:
      "Nu umfla lungimea sau statutul ca să înlocuiești argumentul. Euristica mincinoasă e o scurtătură falsă.",
    limits:
      "N-am găsit o repetare a experimentelor lui Chaiken. Testele mari au încercat ideea generală, nu simpatia pentru vorbitor sau lungimea mesajului. Nu e identic cu modelul rutei centrale și periferice: Chaiken permite ambele moduri simultan. Efectele depind de pragul de încredere al omului.",
    tags: ["chaiken", "euristic", "sistematic", "implicare", "sursa"],
    related: ["ruta-periferica", "autoritate", "norme-dovada", "pretext-gol"],
  },
  {
    id: "stiri-false",
    domain: "masa",
    node: "str",
    title: "Falsul circulă mai departe",
    kicker: "Vosoughi, Roy, Aral · Science 2018",
    summary:
      "Pe Twitter, între 2006 și 2017, știrile false au ajuns mai departe, mai repede și mai adânc decât cele adevărate. Nu boții. Oamenii.",
    mechanism:
      "Noutatea și emoția. Falsul e mai nou. Răspunsurile la fals aduc frică, dezgust, surpriză. La adevăr: anticipare, tristețe, bucurie, încredere. Oamenii distribuie ce surprinde.",
    substrate:
      "Nu e un circuit special. E saliență plus recompensă socială pentru a fi primul care spune ceva nou.",
    evidence:
      "Science, 2018, 359:1146–1151. Circa 126.000 de cascade, 3 milioane de oameni, peste 4,5 milioane de tweet-uri. Clasificare de șase organizații de fact-checking, acord 95–98%. Falsul e cu 70% mai probabil să fie redistribuit. Adevărul a ajuns la 1.500 de oameni de circa 6 ori mai încet. Efectul e mai mare pe politică. Boții accelerează ambele la fel.",
    signature:
      "Știrea care te face să simți ceva tare ajunge mai departe decât cea care doar informează.",
    recognize:
      "Dacă o știre se răspândește mult mai repede decât altele pe aceeași temă, întreabă de noutate și de emoție, nu doar de adevăr.",
    design:
      "Pentru o informație adevărată care trebuie să circule: fă-o specifică și surprinzătoare fără să o falsifici. Apoi arată sursa.",
    refuse: "Nu fabrica noutate sau frică ca să bați adevărul. Viteza nu e o licență.",
    limits:
      "Date de pe Twitter, 2006–2017. Nu e o lege a tuturor platformelor. «De 6 ori» e pentru a ajunge la 1.500 de oameni, nu pentru orice metrică.",
    tags: ["vosoughi", "roy", "aral", "stiri false", "twitter", "cascada", "noutate"],
    related: ["negativitate", "cascada-informationala", "inoculare"],
  },
  {
    id: "rationament-motivat",
    domain: "individ",
    node: "pfc",
    title: "Gândești spre concluzia dorită",
    kicker: "Kunda · 1990",
    summary:
      "Motivația schimbă ce strategii folosești. Dacă vrei să fii corect, cauți ce e potrivit. Dacă vrei o concluzie anume, cauți ce o susține. Kunda adaugă o limită: te oprești unde nu mai poți justifica.",
    mechanism:
      "După Kunda, nu e auto-amăgire oarbă. E selecție de dovezi și de reguli care duc unde vrei, atâta timp cât justificarea pare rezonabilă. Când justificarea e prea slabă, motivația nu trece.",
    substrate:
      "Acces la memorie și evaluare de argumente, ambele părtinitoare de scop. Nu un circuit separat de «minciună».",
    evidence:
      "Kunda, Psychological Bulletin, 1990, 108:480–498. Recenzie largă. Oamenii ajung mai des la concluzia dorită, dar sunt opriți de cât pot să justifice în mod rezonabil. Deosebește dorința de a fi corect de dorința de a ajunge la o concluzie anume. O sinteză din 2019, cu 51 de experimente și peste 18.000 de oameni, a confirmat partea principală: aceeași informație e notată mai bine când îți susține tabăra. Efectul e modest (r = 0,245) și aproape la fel la liberali și la conservatori. În 2026 (am citit rezumatul), 1.411 adulți puși la întâmplare într-o tabără au acceptat și ei mai ușor ce îi convenea.",
    signature:
      "Argumentele apar după concluzie. Și par bune, pentru că au fost alese ca să pară bune.",
    recognize: "Dacă schimbi standardul de dovadă după ce afli concluzia, e raționament motivat.",
    design: "Pune standardul înainte de date. Sau cere justificarea înainte de vot.",
    refuse: "Nu oferi doar justificările care duc unde vrei tu. Asta e selecție, nu argument.",
    limits:
      "Efectul e modest și nu apare la orice subiect: în 2022, 1.500 de americani au citit cifre despre COVID-19 și nu s-a văzut niciun semn că le-ar fi răstălmăcit după tabără (am citit rezumatul). Partea cu „trebuie să poți justifica” vine din recenzia lui Kunda, nu din studiile adăugate aici. Uneori omul judecă după ce credea deja, nu după ce își dorește. Kunda spune că ambele există. Nu orice dezacord e motivat.",
    tags: ["kunda", "motivat", "justificare", "concluzie", "acuratete"],
    related: ["ratiune-identitara", "confirmare", "disonanta"],
    protocols: [
      {
        cite: "Lord, Ross & Lepper, JPSP, 1979",
        n: "151 au completat chestionarul; 48 recrutați, 24 pentru și 24 contra pedepsei cu moartea",
        result:
          "Aceleași studii inventate au fost judecate mai convingătoare când confirmau poziția inițială. Diferența de convingere a depins de atitudine: F(1, 44) = 32,07, p < 0,001. Susținătorii au notat studiul pro-descurajare cu 1,4 și pe cel contra cu −1,8. Oponenții: −2,1 și 0,1. E o temă, un campus, studii fictive.",
        status: "ține",
      },
    ],
  },
];
