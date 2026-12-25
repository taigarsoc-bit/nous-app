import type { Entry } from "@/lib/nous/types";

// Cine vorbește despre tine: oameni cu mulți urmăritori, clienți, recenzii cerute, păreri împărțite.
export const batchPeople: Entry[] = [
  {
    id: "prea-multi-urmaritori",
    domain: "strategie",
    node: "dmn",
    title:
      "Reacțiile la reclama unui influencer cresc cu urmăritorii doar până pe la un milion și ceva",
    kicker: "Wies, Bleier & Edeling, Journal of Marketing, 2023",
    summary:
      "La postările plătite de pe Instagram, mai mulți urmăritori au însemnat mai multe reacții, dar numai până pe la un milion și ceva. De acolo în sus au fost tot mai puține. Când cercetătorii au socotit și cât costă fiecare, cel mai bine au ieșit cei cu 100.000–500.000 de urmăritori, nu cei foarte mici și nici cei uriași.",
    mechanism:
      "Un om cu mulți urmăritori ajunge la mai multă lume, dar pare și mai departe de fiecare. De la un punct, a doua parte o întrece probabil pe prima. Un text scris în felul lui și o marcă mică par să arate că a ales el, nu doar că a fost plătit.",
    substrate:
      "S-au numărat reacții la postări, s-a urmărit privirea și s-au pus întrebări în experimente. Vânzările nu s-au numărat aici.",
    evidence:
      "Wies, Bleier și Edeling, Journal of Marketing, 2023, 87:383–405, citit pe secțiuni: 802 campanii de pe Instagram, 1.738 de influenceri, 6.422 de postări, 2017–2020. În medie aveau 179.000 de urmăritori; acolo, cu 10% mai mulți urmăritori mergeau 6,2% mai multe aprecieri. Vârful a ieșit la 1,43 milioane la postări și la 1,25 milioane la clicul din poveste. La un buget de probă de 50.000 de dolari, calculul a dat cele mai multe aprecieri la 100.000–500.000. Textele diferite de la un influencer la altul au îndulcit căderea, iar marca puțin cunoscută, doar în parte. Leung și colab., Journal of Marketing, 2022, 86(6), citit pe secțiuni: 5.835 de postări plătite, 2.412 influenceri, pe o rețea din China. Cu 1% mai mulți bani au venit cu 0,46% mai multe reacții. Banii au adus mai mult la cei cu conținut propriu și mai puțin la textele numai cu laude. Li, Gao, Gu și Leung, Journal of Marketing, 2026, citit pe secțiuni: 6.869 de postări plătite ale 4.908 influenceri din Australia. Cele mai slabe reacții au ieșit la cei cu cam 39–48% postări plătite. Într-un experiment cu 208 studenți, postarea a fost dată mai departe de 42% când omul făcea rar reclamă, de 22% când făcea cam jumătate și de 44% când făcea des. Barari, Eisend și Jain, 2025 (am citit rezumatul), 135 de experimente: cei mici și mijlocii aduc mai multe reacții, cei mari mai multă dorință de a cumpăra.",
    signature: "„Are un milion de urmăritori, dar pe mine nu mă știe.”",
    recognize:
      "Numără câte dintre ultimele douăzeci de postări ale omului sunt plătite. Apoi compară reacțiile de la cele plătite cu cele de la restul. Dacă la cele plătite se rupe firul, plătești faima, nu legătura.",
    design:
      "Dacă ai bani pentru un om uriaș, întreabă întâi cât costă trei de mijloc. Ferește-te de cel la care cam jumătate din postări sunt plătite. Pentru o postare, dă-i faptele produsului și lasă-l să spună în felul lui. Pentru un clip, cere-i să spună și ce nu i-a plăcut. Dă fiecăruia un cod și numără comenzile, nu inimile. Împărțirea la trei și codul sunt ideea noastră. Pentru un magazin de cartier nu căuta 100.000 de urmăritori: întreabă-l câți sunt din zona ta. Nici asta n-am văzut încercată.",
    refuse:
      "Nu cumpăra urmăritori sau aprecieri și nu da drept părere liberă un text pe care l-ai scris tu. Aprecierile false sunt interzise: Legea 363/2007, anexa 1, practici înșelătoare, punctul 27.",
    limits:
      "S-au numărat reacții, nu vânzări. La o firmă unde s-au numărat vânzările, cei mici au adus mai mult pentru fiecare leu: vezi „Faima singură schimbă puțin. Contează potrivirea”. Influencerii nu au fost împărțiți la întâmplare. Costurile din calcul vin de la o firmă și nu sunt din România. Pe rețeaua din China, cei cu mai mulți urmăritori au folosit chiar puțin mai bine banii.",
    tags: ["influencer", "influenceri", "urmaritori", "wies", "edeling", "leung"],
    related: [
      "faima-singura",
      "vorbe-aprinse",
      "costul-etichetei",
      "vizualizari-nu-vanzari",
      "parasocial",
      "cuvant-cu-gust",
    ],
    protocols: [
      {
        cite: "Wies, Bleier & Edeling, Journal of Marketing, 2023",
        n: "802 campanii, 1.738 de influenceri, 6.422 de postări plătite de pe Instagram",
        result:
          "Reacțiile la postarea plătită cresc cu numărul de urmăritori până pe la 1,4 milioane, apoi scad. Din calcul, aceiași bani aduc cele mai multe aprecieri la 100.000–500.000 de urmăritori.",
        status: "mic",
      },
      {
        cite: "Leung et al., Journal of Marketing, 2022",
        n: "5.835 de postări plătite, 2.412 influenceri, 1.256 de campanii",
        result:
          "Cu 1% mai mulți bani, cu 0,46% mai multe reacții. Mai mult la cei cu conținut propriu; mai puțin la textele numai cu laude și la anunțul unui produs nou.",
        status: "mic",
      },
      {
        cite: "Li, Gao, Gu & Leung, Journal of Marketing, 2026",
        n: "6.869 de postări plătite ale 4.908 influenceri; experimente cu 168 și 208 oameni",
        result:
          "Cele mai slabe reacții sunt la cei cu cam 39–48% postări plătite pe Instagram. Cei care pomenesc și produse neplătite pierd mai puțin.",
        status: "mic",
      },
    ],
  },
  {
    id: "vorbe-aprinse",
    domain: "strategie",
    node: "ins",
    title: "„E INCREDIBIL!!!” a prins la influencerii mai mici și a stricat la cei mari",
    kicker: "Cascio Rizzo et al., Journal of Marketing, 2024",
    summary:
      "Aceleași vorbe aprinse au lucrat pe dos, după cine le spunea. La influencerii cu 10.000–100.000 de urmăritori, postările plătite cu cuvinte tari au strâns ceva mai multe reacții. La cei cu 100.000 până la un milion au strâns mai puține. Pare să fie o chestiune de încredere: la cel mic se aude bucurie, la cel mare se aude reclamă.",
    mechanism:
      "Când vorbește cineva cu mulți urmăritori, oamenii se gândesc probabil mai repede la bani. Cuvântul tare le confirmă bănuiala. La cineva mai apropiat, același cuvânt pare că vine din plăcere.",
    substrate:
      "S-au numărat aprecieri și comentarii, iar în experimente oamenii au spus dacă ar reacționa și câtă încredere au. Vânzări nu s-au numărat.",
    evidence:
      "Cascio Rizzo, Villarroel Ordenes, Pozharliev, De Angelis și Costabile, Journal of Marketing, 2024, 88:107–128, citit pe secțiuni în varianta acceptată. 20.923 de postări plătite de pe Instagram, de la 1.376 de influenceri din SUA, după prezentarea revistei. Cât de aprinse sunt vorbele s-a socotit din cuvinte, litere mari, emoji și semne de exclamare. Vorbe cu 10% mai aprinse au mers împreună cu 5,4% mai multe reacții la cei mici, cam 49, și cu 8,4% mai puține la cei mari, cam 346. Pe 654 de clipuri de pe TikTok, la fel: cu cât erau mai mulți urmăritori, cu atât vocea ascuțită și vorbele aprinse mergeau cu mai puține reacții. Într-un experiment cu 279 de oameni și un influencer inventat, dorința de a reacționa la vorbele aprinse a fost 2,60 față de 1,94 când avea 20.000 de urmăritori și 1,90 față de 2,49 când avea 660.000. În alt experiment, tot cu 279 de oameni și doar cu influencerul mare, căderea a dispărut când postarea voia să informeze, nu să vândă. La fel ajută și când spune ceva bun, și ceva rău.",
    signature: "„Prea se entuziasmează. Sigur e plătit.”",
    recognize:
      "Numără într-o postare plătită cuvintele cu litere mari, semnele de exclamare și vorbele ca „incredibil”, „obsedată”, „cel mai”. Apoi uită-te câți urmăritori are omul.",
    design:
      "Lucrezi cu cineva sub 100.000 de urmăritori? Lasă-i bucuria, nu i-o tăia din text. Are mai mulți? Cere-i un ton așezat: un fapt, cum l-a folosit, un lucru care nu i-a plăcut. „Ține o zi întreagă. Pe ploaie n-am încercat-o.” Pentru clip, același lucru cu vocea: mai puțin țipăt la cel mare. Pentru postările unei firme nu s-a încercat; noi am începe cu tonul așezat. Exemplele sunt ale noastre.",
    refuse:
      "Nu scrie tu entuziasmul altuia și nu cere cuvinte pe care omul nu le crede. O bucurie dictată, dată drept părere personală, e o recomandare falsă.",
    limits:
      "O singură echipă. Pe Instagram și TikTok s-a văzut o legătură; experimentele au fost cu oameni care citeau o postare inventată. Granița de 100.000 a fost pusă de cercetători, nu descoperită. S-au măsurat reacții și intenții, nu cumpărături.",
    tags: ["influencer", "influenceri", "entuziasm", "cascio rizzo", "villarroel"],
    related: [
      "prea-multi-urmaritori",
      "cuvant-cu-gust",
      "faima-singura",
      "minus-recunoscut",
      "modestia-marcii",
      "costul-etichetei",
    ],
    protocols: [
      {
        cite: "Cascio Rizzo et al., Journal of Marketing, 2024",
        n: "20.923 de postări plătite de pe Instagram; un experiment cu 279 de oameni",
        result:
          "Vorbe cu 10% mai aprinse: cu 5,4% mai multe reacții la influencerii mici, cu 8,4% mai puține la cei mari. Experimentul arată în aceeași direcție.",
        status: "mic",
      },
    ],
  },
  {
    id: "costul-etichetei",
    domain: "strategie",
    node: "pfc",
    title:
      "Postările care spun „publicitate” strâng ceva mai puține aprecieri; dorința de a cumpăra n-a scăzut sigur",
    kicker: "Karagür et al., IJRM, 2022 · Liu & Zhao, Marketing Letters, 2025",
    summary:
      "Postările de influenceri care spun că sunt reclamă au strâns ceva mai puține reacții decât cele care doar păreau reclamă. Oamenii recunosc mai ușor reclama și îl cred puțin mai puțin pe influencer. Când s-au adunat 37 de studii, părerea despre marcă și dorința de a cumpăra nu s-au schimbat sigur. Unii chiar prețuiesc că li s-a spus.",
    mechanism:
      "Eticheta trage în două părți. Îi amintește omului că e vorba de bani, deci devine mai atent. Dar arată și că cineva joacă cinstit. Probabil de aceea, la final, rămâne puțin.",
    substrate:
      "S-au numărat aprecieri și comentarii, iar în experimente s-a întrebat cât de reclamă pare, câtă încredere are omul și dacă ar cumpăra. Cumpărături adevărate, nu.",
    evidence:
      "Karagür, Becker, Klein și Edeling, International Journal of Research in Marketing, 2022, 39:313–335, citit pe secțiuni: 3.593 de postări ale unor 61 de influenceri germani, din 2018. La cele 2.331 care promovau ceva, eticheta scrisă în text a mers cu reacții mai puține cu 0,30 puncte procentuale, iar eticheta pusă prin unealta platformei cu 0,64; rata din mijloc era 3,12%. Doar 87 de postări foloseau numai unealta, deci diferența dintre ele nu e sigură. Într-un experiment, eticheta a făcut postarea să pară mai transparentă, iar asta a adus înapoi o parte din încredere. Liu și Zhao, Marketing Letters, 2025, 36:519–532: 37 de studii, 12.721 de oameni; recunoașterea reclamei a crescut (d = 0,394), încrederea în influencer a scăzut puțin (d = −0,137), părerea despre marcă (0,014) și intenția de cumpărare (−0,035) nu s-au schimbat sigur. Pe conținut plătit de orice fel, nu doar la influenceri, Eisend și colab., 2020, au găsit și o părere puțin mai slabă despre marcă (r = −0,108).",
    signature: "„Măcar a zis că e plătit.”",
    recognize:
      "Caută eticheta în primul rând al textului și în primele secunde ale clipului. Dacă trebuie să apeși „mai mult” ca s-o vezi, e ascunsă.",
    design:
      "Pune-o la început, în vorbele omului: „Publicitate: am primit crema și bani ca s-o încerc trei săptămâni.” În clip, spune-o cu voce și pune-o pe ecran. Apoi dă repede faptul folositor. Când compari postări, nu pune una cu etichetă lângă una fără și nu judeca după inimi: numără comenzile venite prin cod. Formula e a noastră, neîncercată.",
    refuse:
      "Nu ascunde eticheta ca să salvezi câteva aprecieri. Reclama plătită și nespusă e pe lista neagră: Legea 363/2007, anexa 1, practici înșelătoare, punctul 11.",
    limits:
      "Diferența de reacții e o legătură văzută la 61 de influenceri dintr-o singură țară, nu un test cu tragere la sorți. Cele mai multe studii adunate întreabă ce ar face omul, nu ce a făcut. Dacă influencerul e crezut mai puțin de fiecare dată, pe termen lung, nu s-a măsurat.",
    tags: ["influencer", "influenceri", "publicitate", "karagur", "disclosure"],
    related: [
      "cunoastere-persuasiunii",
      "mentiunea-sponsorizat",
      "prea-multi-urmaritori",
      "faima-singura",
      "eticheta-ai",
      "parasocial",
    ],
    protocols: [
      {
        cite: "Karagür, Becker, Klein & Edeling, IJRM, 2022",
        n: "3.593 de postări ale unor 61 de influenceri; modelul pe 2.331",
        result:
          "Eticheta în text a mers cu reacții mai puține cu 0,30 puncte procentuale, cea a platformei cu 0,64. Rata din mijloc era 3,12%.",
        status: "mic",
      },
      {
        cite: "Liu & Zhao, Marketing Letters, 2025",
        n: "37 de studii, 12.721 de oameni",
        result:
          "Doar influenceri. Cu etichetă, oamenii au recunoscut mai ușor reclama, d = 0,394, și au avut mai puțină încredere în influencer, d = −0,137. Părerea despre marcă, d = 0,014, și intenția de cumpărare, d = −0,035, nu s-au schimbat sigur.",
        status: "mic",
      },
    ],
  },
  {
    id: "recenzie-ceruta-devreme",
    domain: "strategie",
    node: "hip",
    title: "Reamintirea recenziei a ajutat la două săptămâni și a stricat puțin în prima zi",
    kicker: "Jung, Ryu, Han & Cho, Journal of Marketing, 2023",
    summary:
      "Când li s-a amintit cam la o zi să scrie o recenzie, oamenii au scris ceva mai rar decât cei lăsați în pace. Când li s-a amintit după două săptămâni, au scris mai des. Așa a ieșit la un magazin de haine și la o platformă de excursii din Coreea. La un site de vacanțe din Europa a mers însă mai bine cererea trimisă repede.",
    mechanism:
      "Prea devreme, omul n-a apucat să folosească lucrul și se simte împins. Mai târziu, a uitat, iar reamintirea chiar îi e de folos. La o vacanță încheiată știe deja ce crede, deci probabil de aceea graba n-a stricat acolo.",
    substrate:
      "S-au numărat recenziile scrise de oameni împărțiți la întâmplare. Supărarea că ești împins e explicația autorilor.",
    evidence:
      "Jung, Ryu, Han și Cho, Journal of Marketing, 2023, 87:528–549 (am citit rezumatul și două prezentări, una a Centrului Keller). Două teste cu tragere la sorți. La haine, 291.954 de clienți: la 16–30 de ore au scris 7,31% dintre cei cărora li s-a amintit și 7,78% dintre ceilalți; la 14 zile, 2,16% față de 1,32%, adică cu 63,6% mai mulți. La excursii, 8.123 de oameni, cu reamintire după 1, 5, 9 sau 13 zile: cea grăbită a scăzut șansa unei recenzii. Notele și lungimea recenziilor au rămas cam la fel. Graba a stricat mai ales la tineri. Pe dos: Brandes, Godes și Mayzlin, Journal of Marketing Research, 2022, citit în varianta de lucru. La un site european de vacanțe, 189.842 de rezervări, au scris 20% dintre cei întrebați în prima zi după întoarcere și 17% dintre cei întrebați abia în a noua. Acolo se numărau toate recenziile și mai plecau două e-mailuri celor care nu răspundeau.",
    signature: "„Abia a venit coletul și deja îmi cer cinci stele.”",
    recognize:
      "Comandă ceva de la tine și notează ziua în care vine cererea. Ai apucat să folosești produsul până atunci?",
    design:
      "Pune cererea după momentul în care omul știe ce crede. La haine, cam două săptămâni de la livrare. După o cazare, chiar a doua zi. La excursii, graba a stricat, deci lasă câteva zile. La restaurant, la o cremă sau la o saltea nu am găsit un test: așteaptă până are ce povesti. Scrie un singur lucru: „Ai purtat-o de câteva ori? Spune-le celorlalți cum ți-a venit.” Dacă ceri de mai multe ori, spune asta și oprește-te când a răspuns. Proba noastră: jumătate din cumpărători la 3 zile, jumătate la 14, o lună, și numeri recenziile.",
    refuse:
      "Nu trimite cererea înainte să ajungă coletul și nu bate la ușă zilnic. Nu lega de recenzie garanția, returul sau restul de primit.",
    limits:
      "Testele nu cad de acord, iar produsul pare să facă diferența. Sunt o platformă de excursii, un magazin de haine și un site de vacanțe; pentru un magazin mic nu am găsit niciun test. Diferența din prima zi e mică: sub jumătate de punct. Câștigul de la 14 zile e mare ca procent, dar înseamnă opt recenzii în plus la o mie de cumpărători.",
    tags: ["recenzie", "recenzii", "ryu", "brandes", "mayzlin", "reminder"],
    related: [
      "recenzie-ceruta-tuturor",
      "primele-recenzii",
      "reamintire-grabita",
      "reamintirile",
      "recenzia-de-weekend",
      "reactanta",
    ],
    protocols: [
      {
        cite: "Jung, Ryu, Han & Cho, Journal of Marketing, 2023",
        n: "291.954 de clienți ai unui magazin de haine și 8.123 ai unei platforme de excursii, împărțiți la întâmplare",
        result:
          "La 16–30 de ore, reamintirea a scăzut recenziile de la 7,78% la 7,31%. La 14 zile le-a crescut de la 1,32% la 2,16%.",
        status: "contestat",
      },
    ],
  },
  {
    id: "recenzie-ceruta-tuturor",
    domain: "strategie",
    node: "dmn",
    title: "Când ceri tuturor o recenzie, scriu mai des și cei cu o părere obișnuită",
    kicker: "Brandes, Godes & Mayzlin, JMR, 2022 · Karaman, Management Science, 2021",
    summary:
      "Fără să-i întrebe nimeni, scriu mai ales cei foarte încântați și cei foarte supărați. Un e-mail simplu, fără premiu, trimis tuturor clienților unui site de vacanțe, i-a adus și pe cei cu o părere obișnuită: recenziile extreme au scăzut de la 61% la 55%. La patru magazine online, recenziile cerute prin e-mail aveau și note mai bune decât cele venite singure.",
    mechanism:
      "Cine a pățit ceva deosebit ține minte să scrie. Cine a fost doar mulțumit uită. Cererea îi amintește, așa că intră în numărătoare și el.",
    substrate:
      "S-au numărat recenziile și notele lor. Într-unul dintre studii s-a știut și cât de mulțumiți erau clienții care n-au scris nimic în public.",
    evidence:
      "Brandes, Godes și Mayzlin, Journal of Marketing Research, 2022, 59:675–695, citit în varianta de lucru. Un site european de vacanțe a tras la sorți ziua în care pleacă e-mailul: 189.842 de rezervări de hotel, 35.238 de recenzii, 2017. În prima zi după întoarcere, recenziile extreme au fost 55% la cei care primiseră e-mailul și 61% la ceilalți. Au scăzut și cele foarte proaste, și cele foarte bune. Karaman, Management Science, 2021, 67:4420–4445 (am citit rezumatul), știa nota dată în particular de fiecare client. Cererea i-a făcut pe toți să scrie mai des, mai ales pe cei cu o experiență potrivită, deci împărțirea notelor a semănat mai bine cu părerea tuturor. Media a rămas însă la fel de umflată, cu cerere sau fără. Pe un alt site de recenzii s-au rărit cele de o stea. Askalidis, Kim și Malthouse, Decision Support Systems, 2017, 97:23–30, citit în varianta de lucru: 238.809 recenzii de la patru mari magazine online. Cele cerute prin e-mail aveau nota medie 4,3, cele venite singure 3,88. Erau și mai scurte. Aici nu s-a tras la sorți cine primește e-mailul.",
    signature: "„A fost bine, dar nu m-am gândit să scriu.”",
    recognize:
      "Uită-te la notele tale: dacă ai doar cinci și unu, probabil că n-ai întrebat pe nimeni. Caută câte recenzii de trei și patru stele au text.",
    design:
      "Trimite aceeași cerere fiecărui cumpărător, nu doar celor care ți-au mulțumit. Un e-mail simplu ajunge, fără cadou. Pe bonul din magazin sau pe cartonașul din colet pune același îndemn: „Cum a fost? Bun, rău, scrie ce ți-ar fi fost de folos înainte să cumperi.” Pe pagină sau în reclamă poți folosi și o recenzie de patru stele care spune un amănunt. Textele sunt ale noastre, neîncercate.",
    refuse:
      "Nu întreba întâi „ai fost mulțumit?” ca să-i trimiți la recenzii numai pe cei care zic da. Regulile Google interzic să ceri recenzii doar celor mulțumiți sau să-i descurajezi pe ceilalți.",
    limits:
      "Primul studiu e despre vacanțe, pe un singur site. Al doilea, citit doar în rezumat, nu ne spune câți clienți a urmărit. Al treilea arată doar o legătură. Nu s-a măsurat dacă magazinul vinde mai mult așa. Schimbarea la cele extreme e de câteva puncte. Studiile nu spun la fel despre medie: la magazine, cei rugați au dat note mai bune, la Karaman media a rămas la fel.",
    tags: ["recenzie", "recenzii", "brandes", "karaman", "mayzlin"],
    related: [
      "recenzie-ceruta-devreme",
      "recenzie-rasplatita",
      "primele-recenzii",
      "nota-si-numarul",
      "recenzia-rea",
      "sondarea-clientelei",
    ],
    protocols: [
      {
        cite: "Brandes, Godes & Mayzlin, Journal of Marketing Research, 2022",
        n: "189.842 de rezervări de hotel, 35.238 de recenzii, cu ziua e-mailului trasă la sorți",
        result:
          "Cu e-mailul trimis, recenziile extreme au fost 55% din total, față de 61% fără el.",
        status: "ține",
      },
      {
        cite: "Karaman, Management Science, 2021",
        n: "nu e un experiment cu N citit aici. Notele date în particular de clienți, puse lângă recenziile publice; rezumatul nu dă numărul",
        result:
          "Cererea îi aduce mai ales pe cei cu experiențe potrivite, deci recenziile seamănă mai bine cu părerea tuturor. Extremele rămân totuși prea multe.",
        status: "ține",
      },
      {
        cite: "Askalidis, Kim & Malthouse, Decision Support Systems, 2017",
        n: "238.809 recenzii de la patru mari magazine online",
        result:
          "Recenziile cerute prin e-mail aveau nota medie 4,3, cele venite singure 3,88. Nu s-a tras la sorți cine primește e-mailul.",
        status: "mic",
      },
    ],
  },
  {
    id: "recenzie-rasplatita",
    domain: "strategie",
    node: "str",
    title: "Răsplata pentru o recenzie schimbă tonul, dar studiile nu spun la fel în ce parte",
    kicker: "Woolley & Sharif, JMR, 2021 · Fradkin & Holtz, Marketing Science, 2023",
    summary:
      "O răsplată aduce mai multe recenzii, iar despre ton studiile se contrazic. În experimente, oamenii răsplătiți au scris mai vesel. Pe Airbnb, recenziile venite cu un cupon au fost mai proaste decât celelalte, fiindcă a scris și cine altfel ar fi tăcut. Cuponul n-a adus gazdelor mai mulți bani.",
    mechanism:
      "Se amestecă două lucruri. Cadoul face scrisul mai plăcut, iar plăcerea trece probabil în cuvinte. Dar cadoul îi trage la scris și pe cei care n-ar fi zis nimic, iar unii dintre ei au fost doar pe jumătate mulțumiți.",
    substrate:
      "S-au numărat recenzii, lungimea lor, cuvintele bune și rele, notele, nopțile rezervate și încasările.",
    evidence:
      "Woolley și Sharif, Journal of Marketing Research, 2021, 58:539–558 (am citit rezumatul și două prezentări): șapte experimente despre filme, servicii și produse, cu răsplăți de 20 de cenți sau un dolar. Partea de vorbe bune față de cele rele a crescut. Efectul s-a stins când cadoul nu era legat de scris sau venea de la o firmă neplăcută. Fradkin și Holtz, Marketing Science, 2023, 42:853–865, citit în varianta de lucru: 654.595 de locuințe Airbnb fără recenzii, la jumătate cu un cupon pentru oaspete. Au venit mai multe recenzii, dar mai negative, iar nopțile vândute și banii au rămas la fel. Burtch, Hong, Bapna și Griskevicius, Management Science, 2018, 64:2065–2082 (am citit rezumatul), la un mare magazin de haine din China și pe internet: banii au adus mai multe recenzii, nu mai lungi. Când oamenii aflau câte recenzii au scris alții, le scriau mai lungi. Cele două împreună au mers cel mai bine.",
    signature: "„Mi-au dat un voucher, hai să zic ceva frumos.”",
    recognize:
      "Citește cinci recenzii venite cu răsplată și cinci venite singure. Au același fel de amănunte și aceleași minusuri?",
    design:
      "Întâi cere fără să dai nimic și spune adevărul despre ceilalți: „Luna asta au scris 212 cumpărători”, dacă au scris atâția. Pe site-ul tău, dacă dai un cadou, dă-l la fel pentru orice notă, spune-o de la început și pune eticheta „a primit o reducere pentru recenzie”. Pe cartonașul din colet pune „pentru orice părere”, nu „pentru cinci stele”. Pe Google nu da nimic: acolo răsplata e interzisă. Textele sunt propunerile noastre.",
    refuse:
      "Nu plăti pentru stele, nu cere textul gata făcut și nu oferi ceva ca omul să șteargă o recenzie rea. Regulile Google interzic și cadoul, și reducerea, în schimbul unei recenzii.",
    limits:
      "Experimentele măsoară cuvintele scrise la cerere, Airbnb măsoară cine ajunge să scrie; de aceea pot avea amândouă dreptate. Din două studii am citit doar rezumatul, care nu dă mărimea efectului. Pentru un magazin mic nu am găsit niciun test.",
    tags: ["recenzie", "recenzii", "woolley", "burtch", "fradkin"],
    related: [
      "primele-recenzii",
      "recenzie-ceruta-tuturor",
      "recenzii-cumparate",
      "norme-dovada",
      "rasplatire-cedata",
    ],
    protocols: [
      {
        cite: "Woolley & Sharif, Journal of Marketing Research, 2021",
        n: "șapte experimente; rezumatul nu dă câți oameni",
        result:
          "Recenziile răsplătite au avut mai multe vorbe bune față de cele rele. Pe Airbnb, alt studiu a găsit pe dos.",
        status: "contestat",
      },
    ],
  },
  {
    id: "recenzii-cumparate",
    domain: "strategie",
    node: "pfc",
    title:
      "Recenziile cumpărate au ridicat nota doar câteva săptămâni, apoi s-au înmulțit cele de o stea",
    kicker: "He, Hollenbeck & Proserpio, Marketing Science, 2022",
    summary:
      "Produsele de pe Amazon care și-au cumpărat recenzii au avut o notă mai bună vreo două săptămâni și vânzări mai bune cât a ținut cumpărarea. După ce s-a oprit, nota și vânzările au scăzut, iar recenziile de o stea s-au înmulțit. Se plângeau mai ales de calitate. Amazon a șters până la urmă peste 40% din recenziile acestor produse.",
    mechanism:
      "Nota falsă aduce cumpărători care se așteaptă la mai mult decât primesc. Probabil tocmai ei scriu apoi cele mai aspre recenzii, iar acelea rămân.",
    substrate:
      "Cercetătorii au intrat în grupurile de pe Facebook unde se vindeau recenzii, apoi au urmărit pe Amazon notele, locul la vânzări și recenziile șterse.",
    evidence:
      "He, Hollenbeck și Proserpio, Marketing Science, 2022, 41:896–921, citit pe secțiuni în varianta de lucru din august 2021. Circa 1.500 de produse prinse când cereau recenzii de cinci stele în schimbul banilor înapoi, urmărite 9 luni și comparate cu alte 2.714 produse asemănătoare. În primele două săptămâni, recenziile s-au înmulțit, nota a urcat cu circa 0,11 stele, iar locul la vânzări s-a îmbunătățit. După două săptămâni, câștigul de notă nu mai era sigur; vânzările și numărul de recenzii rămâneau mai bune. După ce vânzătorii s-au oprit, nota a coborât de la 4,4 la 4,1 în opt săptămâni și au scăzut și vânzările. Partea recenziilor de o stea a crescut mult: la produsele foarte noi, la peste 20% după două luni. Circa 43% dintre recenziile lor au fost șterse, față de 23% la celelalte produse, dar în medie după peste 100 de zile. Autorii spun că trucul nu rezolvă pornirea de la zero.",
    signature: "„Avea 4,8 și s-a stricat în prima săptămână.”",
    recognize:
      "Caută multe recenzii de cinci stele venite în aceleași zile, urmate de unele de o stea despre calitate. Citește întâi cele mai noi, nu media.",
    design:
      "Pune banii pe care i-ai da pe recenzii în produs și în cerere: repară plângerea care se repetă, apoi cere-le părerea tuturor cumpărătorilor. Până vin păreri, arată altă dovadă: un clip cu produsul la lucru, pe pagină și în reclamă, sau „produs nou, îl poți returna în 30 de zile”, dacă așa e. Urmărește lunar câte recenzii de o stea vin și despre ce. Sfaturile sunt ale noastre, studiul nu le-a încercat.",
    refuse:
      "Nu cumpăra recenzii, nu le schimba pe produse gratis cu notă promisă și nu pune angajații să scrie. Legea 363/2007, anexa 1, practici înșelătoare, punctul 27, le interzice oricând.",
    limits:
      "Produsele n-au fost împărțite la întâmplare: cine cumpără recenzii poate vinde și lucruri mai slabe. Data exactă a cumpărării nu se știe. E doar Amazon, vânzătorii găsiți erau mai ales din China, iar vânzările sunt deduse din locul în clasament. O singură echipă.",
    tags: ["recenzie", "recenzii", "recenzii false", "amazon", "hollenbeck"],
    related: [
      "primele-recenzii",
      "recenzia-rea",
      "recenzie-ceruta-tuturor",
      "recenzie-rasplatita",
      "remanenta-amagirii",
      "nota-si-numarul",
    ],
    protocols: [
      {
        cite: "He, Hollenbeck & Proserpio, Marketing Science, 2022",
        n: "circa 1.500 de produse de pe Amazon care și-au cumpărat recenzii",
        result:
          "Nota a urcat cu circa 0,11 stele în primele două săptămâni, apoi câștigul s-a pierdut. După oprire au scăzut nota și vânzările și au crescut recenziile de o stea.",
        status: "mic",
      },
    ],
  },
  {
    id: "recenzie-cu-poza",
    domain: "strategie",
    node: "hip",
    title: "Recenzia cu poză ajută mai mult când poza arată chiar ce scrie în text",
    kicker: "Ceylan, Diehl & Proserpio, Journal of Marketing Research, 2024",
    summary:
      "Recenziile cu poze au fost socotite mai folositoare decât cele fără. Cel mai mult au ajutat când poza și textul spuneau același lucru: scrie de supă și se vede supa. O poză neclară a stricat din efect. S-a măsurat cât de folositoare pare recenzia, nu dacă omul a cumpărat.",
    mechanism:
      "Când vede exact lucrul despre care citește, omul înțelege probabil mai repede. Când poza arată altceva, are de împăcat două povești.",
    substrate:
      "S-au numărat voturile de „folositor” de pe Yelp și s-au dat note în experimente. Cumpărături nu s-au numărat.",
    evidence:
      "Ceylan, Diehl și Proserpio, Journal of Marketing Research, 2024, 61:5–26 (am citit rezumatul). 7,4 milioane de recenzii de pe Yelp, cu 3,5 milioane de poze; un program a socotit cât de mult seamănă poza cu textul, iar oameni au verificat socoteala. Pozele au crescut cât de folositoare pare recenzia, iar potrivirea dintre poză și text a crescut-o și mai mult. La fel în cinci experimente. Când textul era greu de citit sau poza slabă, potrivirea a ajutat mai puțin. Xue și Melumad, Journal of Marketing Research, 2026 (am citit rezumatul): șase studii, 4.218 oameni, plus 669.937 de recenzii de pe Amazon și Yelp. Oamenii își dau mai multă silință la poza unui lucru care le-a plăcut, iar pozele mai bune par și mai folositoare.",
    signature: "„A zis că e mare și se vede în mâna ei cât e de mare.”",
    recognize:
      "Acoperă textul recenziei și uită-te doar la poză. Ghicești despre ce e vorba? Dacă poza e doar cutia închisă, nu ajută pe nimeni.",
    design:
      "Când ceri o recenzie, cere o poză anume: „Fă-i o poză acolo unde o folosești și scrie ce se vede.” Pe pagina produsului pune sus o recenzie în care poza dovedește vorba: scrie „încape laptopul”, se vede laptopul înăuntru. În clip sau în reclamă, arată recenzia și, în aceeași clipă, lucrul despre care vorbește. Regula de ordine pe pagină și cea pentru clip sunt ale noastre, neîncercate.",
    refuse:
      "Nu pune o poză de-a ta sau una făcută cu AI lângă vorbele unui client și nu folosi poza omului în reclamă fără să-l întrebi.",
    limits:
      "Un vot de „folositor” nu e o vânzare, iar rezumatul nu spune cât de mare e efectul. Yelp înseamnă mai ales restaurante și servicii din America. Partea despre potrivire vine de la o singură echipă. Pozele se adună mai ușor de la cei mulțumiți, deci nu lua galeria drept părerea tuturor.",
    tags: ["recenzie", "recenzii", "ceylan", "yelp", "fotografia din recenzie"],
    related: [
      "recenzie-ceruta-tuturor",
      "primele-recenzii",
      "produs-in-mana",
      "poza-memorabila",
      "fraza-dublata",
      "mai-multe-dovezi",
    ],
    protocols: [
      {
        cite: "Ceylan, Diehl & Proserpio, Journal of Marketing Research, 2024",
        n: "7,4 milioane de recenzii de pe Yelp și cinci experimente",
        result:
          "Pozele fac recenzia să pară mai folositoare, mai ales când arată același lucru ca textul. Rezumatul nu dă mărimea.",
        status: "mic",
      },
    ],
  },
  {
    id: "cearta-din-comentarii",
    domain: "strategie",
    node: "amy",
    title: "Comentariile potrivnice au adus mai multe clicuri, dar și o părere mai proastă",
    kicker: "Donati & Song, 2026 · Park & De Freitas, 2026",
    summary:
      "Sub aceeași postare a unei organizații, comentariile potrivnice au adus mai multe reacții și clicuri; cele de susținere, aproape nimic. În alt experiment însă, cine le citea avea o părere mai proastă și dona mai rar. La reclame, ascunderea înjurăturilor și a spamului a mers împreună cu rezultate mai bune. Răspunsurile firmei la comentariile bune n-au schimbat nimic sigur.",
    mechanism:
      "O ceartă atrage privirea și îi face pe oameni să intre în vorbă. În același timp, ce scriu alții sub postare pare să se lipească de cel care a postat. De aceea clicul crește și încrederea scade.",
    substrate:
      "Pe Facebook s-au numărat reacții și clicuri. În celelalte teste, donații, înscrieri, cumpărături și ce spun oamenii că ar face.",
    evidence:
      "Donati și Song, document de lucru, 2026, citit pe secțiuni. 1.054.015 oameni din SUA au văzut aceeași postare a unei organizații împotriva rasismului, cu comentarii alese la întâmplare. Fără comentarii au dat clic 0,228%; cu cele potrivnice, cu 0,034 puncte mai mulți, adică 15%. Reacțiile, comentariile și distribuirile au crescut cu circa 45%. Diferența a venit mai ales de la bărbați și din zonele conservatoare. Într-un experiment separat, cu circa 5.000 de oameni, au donat cu 5,5 puncte mai puțini decât cei 73% care nu văzuseră comentarii. Park și De Freitas, document de lucru, 2026, citit pe secțiuni, făcut cu firma care vinde programul de ascuns comentarii. La un serviciu de trimis bani, înscrierile după clic au fost 1,67% în cinci luni fără program și 1,94% în următoarele cinci. Într-un test A/B au fost 22 de cumpărături față de 15, prea puține. Într-un experiment cu 398 de oameni, fără două comentarii cu înjurături dorința de a cumpăra a fost 47,2 din 100, față de 36,9. Când platforma arăta că s-au ascuns atacuri la adresa mărcii, oamenii voiau chiar mai puțin să cumpere. Când firma își scria singură regula în profil, câștigul rămânea.",
    signature: "„M-am dus direct la comentarii să văd ce zice lumea.”",
    recognize:
      "Deschide reclama ta de pe contul altcuiva și citește primele trei comentarii. Ele fac parte din reclamă, chiar dacă nu sunt ale tale.",
    design:
      "Citește comentariile de sub reclame măcar o dată pe zi. Ascunde înjurăturile, înșelătoriile și spamul. Plângerea adevărată o lași și îi răspunzi. Pune în profil: „Ascundem jignirile și spamul. Criticile rămân.” Sub un clip, nu te lăuda cu vizualizările venite dintr-o ceartă: numără comenzile. Dacă un comentariu întreabă ceva bun, fă din el următorul clip; ultimul sfat e al nostru.",
    refuse:
      "Nu ascunde o plângere cinstită și nu porni o ceartă cu conturi false. Când oamenii află că le-ai șters criticile, iartă mai greu și vorbesc mai rău (Liao și colab., 2024, rezumat).",
    limits:
      "Primul test e despre o cauză politică, nu despre un produs. Al doilea are legătură cu firma care vinde programul, iar pe teren programul și ascundea, și răspundea. Nici unul nu e încă publicat într-o revistă. Să închizi de tot comentariile costă și asta: influencerii care au făcut-o au părut mai puțin sinceri (Daniels și Wu, 2024, rezumat).",
    tags: ["comentarii", "comentariu", "donati", "de freitas", "moderare"],
    related: [
      "recenzia-rea",
      "replica-publica",
      "plangere-ascultata",
      "negativitate",
      "vizualizari-nu-vanzari",
      "focul-din-comentarii",
    ],
    protocols: [
      {
        cite: "Donati & Song, document de lucru, 2026",
        n: "1.054.015 oameni pe Facebook; separat, circa 5.000 într-un experiment",
        result:
          "Comentariile potrivnice au crescut clicurile cu 15%, cele de susținere nu. În experimentul separat, donațiile au scăzut cu 5,5 puncte.",
        status: "mic",
      },
      {
        cite: "Park & De Freitas, document de lucru, 2026",
        n: "o reclamă cu 3,4 milioane de clicuri, un test A/B și patru experimente, unul cu 398 de oameni",
        result:
          "Cu comentariile răutăcioase ascunse, înscrierile după clic au fost 1,94% față de 1,67%, în luni diferite. În experiment, dorința de cumpărare 47,2 față de 36,9 din 100.",
        status: "mic",
      },
    ],
  },
  {
    id: "focul-din-comentarii",
    domain: "strategie",
    node: "amy",
    title: "Postarea foarte furioasă s-a întins mai puțin când firma a explicat ce s-a întâmplat",
    kicker: "Herhausen et al., Journal of Marketing, 2019",
    summary:
      "Pe Facebook, plângerile furioase s-au întins mai mult decât cele triste. La cele foarte furioase, un prim răspuns care explica ce s-a întâmplat a mers cu mai puține aprecieri și comentarii decât unul doar plin de compasiune. Pe toate la un loc, compasiunea a mers mai bine. Autorii spun că cel mai rău e să nu răspunzi. Diferențele sunt mici.",
    mechanism:
      "La început, lumea vrea probabil să știe ce s-a întâmplat. O vorbă caldă fără explicație poate părea că ocolește. Când răspunzi a treia oară cu aceeași explicație, pare că te aperi.",
    substrate:
      "Un program a citit cuvintele plângerilor și ale răspunsurilor. Întinderea s-a socotit din aprecieri și comentarii.",
    evidence:
      "Herhausen, Ludwig, Grewal, Wulf și Schögel, Journal of Marketing, 2019, 83(3):1–21, citit pe secțiuni. 472.995 de plângeri de pe paginile de Facebook ale unor 89 de mari firme americane, 2011–2016. Firmele au răspuns la 70%, aproape mereu în mai puțin de o oră. 78% dintre focuri s-au stins într-o zi. Au ars mai tare plângerile furioase, cele ale oamenilor activi pe pagină și cele scrise în felul comunității. Pe toate plângerile la un loc, primul răspuns cu multă compasiune a mers cu mai puțină întindere decât cel cu multă explicație; la cele foarte furioase a fost invers. Tot la primul răspuns, scuza și „scrieți-ne în privat” au mers cu ceva mai puțină întindere, iar despăgubirea oferită pe loc, cu ceva mai multă. La cele 15.762 de plângeri care se întinseseră și primiseră mai multe răspunsuri a ieșit pe dos: scuza, mutarea în privat și mai multă explicație au mers cu mai mult foc, iar despăgubirea și răspunsurile diferite între ele, cu mai puțin. Un șir potrivit de răspunsuri ar putea micșora întinderea cu cel mult 11%, după socoteala autorilor.",
    signature: "„Nu-mi spune că îți pare rău, spune-mi ce s-a întâmplat.”",
    recognize:
      "Uită-te la cuvintele plângerii: furie și litere mari, sau dezamăgire? Și la cine se plânge: un om care comentează des la tine duce vorba mai departe.",
    design:
      "Răspunde repede, în aceeași oră dacă poți. În primul răspuns pune trei lucruri: că înțelegi, ce s-a întâmplat și ce faci acum. „Aveți dreptate să fiți supărați. Coletele de marți au plecat greșit din depozit. Le retrimitem azi.” Dacă se strâng oameni, nu lipi același text: spune ce ai aflat între timp și ce primesc. La fel sub un clip care a supărat: întâi faptele, într-un comentariu fixat, apoi un clip scurt. Exemplele, comentariul fixat și împărțirea în trei sunt ale noastre.",
    refuse:
      "Nu șterge plângerea ca să stingi focul, nu trimite prieteni să te apere și nu inventa o explicație. Dacă nu știi încă, spune asta.",
    limits:
      "Sunt legături, nu un experiment, și efecte mici. Firmele erau foarte mari, din America, cu date din 2011–2016. S-a măsurat cât se întinde plângerea, nu dacă omul e împăcat. Studii mai noi, unul al aceleiași echipe, au găsit că un client furios mulțumește mai des când îi recunoști supărarea și că la plângerile foarte furioase vorba caldă place și celor care citesc: vezi „Clienții furioși mulțumesc mai des când le recunoști supărarea”. De aceea noi le punem pe amândouă în același răspuns.",
    tags: ["reclamatie", "comentarii", "herhausen", "ludwig", "firestorm"],
    related: [
      "plangere-ascultata",
      "replica-publica",
      "cearta-din-comentarii",
      "gluma-la-atac",
      "emotie-raspandire",
      "cupon-reparator",
    ],
    protocols: [
      {
        cite: "Herhausen et al., Journal of Marketing, 2019",
        n: "472.995 de plângeri de pe paginile a 89 de firme",
        result:
          "Plângerile furioase se întind mai mult. La cele foarte furioase, primul răspuns cu explicație a mers cu mai puțină întindere; la toate la un loc, cel cu compasiune. Un șir potrivit de răspunsuri: cel mult 11% mai puțină întindere, după calcul.",
        status: "mic",
      },
    ],
  },
  {
    id: "gluma-la-atac",
    domain: "strategie",
    node: "ins",
    title: "La un comentariu jignitor merge și o glumă caldă; la o plângere politicoasă, scuza",
    kicker: "Béal, Grégoire & Carrillat, Journal of Interactive Marketing, 2023",
    summary:
      "Cei care citesc de pe margine au primit bine gluma firmei când clientul era jignitor. Când plângerea era politicoasă, scuza a mers mai bine. A contat și felul glumei: cea care râde împreună cu omul a plăcut mai mult decât cea care râde de el. Clientul pățit nu gustă însă gluma și iartă mai greu.",
    mechanism:
      "Când cineva jignește, lumea nu mai ține cu el, așa că gluma pare nevinovată. Când omul are dreptate și vorbește frumos, aceeași glumă pare bătaie de joc.",
    substrate:
      "S-au numărat aprecieri și distribuiri la răspunsuri adevărate, iar în experimente oamenii au spus dacă ar cumpăra și ce cred despre firmă.",
    evidence:
      "Béal, Grégoire și Carrillat, Journal of Interactive Marketing, 2023, 58:34–51 (am citit rezumatul): trei experimente. La plângerea jignitoare, gluma caldă a adus mai multe reacții decât scuza și aceeași dorință de a cumpăra; la cea politicoasă, scuza a mers mai bine. Béal și Grégoire, Journal of Service Research, 2022, 25:242–259 (am citit rezumatul): răspunsuri glumețe adevărate din rețele și două experimente. Gluma cu omul a strâns mai multe aprecieri, distribuiri și intenții de cumpărare decât gluma pe seama lui, în afară de mărcile cunoscute ca îndrăznețe. Honora, Japutra și Septianto, Journal of Business Ethics, 2025, 207:99–117 (am citit rezumatul): pentru clientul care a pățit necazul, gluma a sunat des a sarcasm și l-a făcut să ierte mai greu, mai ales înainte să i se rezolve problema. Despre mărcile care își tachinează clienții: Oba, Howe și Fitzsimons, Journal of Consumer Research, 2025, 52:70–92, citit pe secțiuni, unsprezece studii. Pe 311 răspunsuri ale unui lanț de burgeri, dintr-o zi în care oamenii ceruseră singuri să fie ironizați, cele mai tachinante au strâns mai multe reacții. Tachinarea blândă apropie, cea care atinge un punct sensibil nu mai apropie.",
    signature: "„Bine le-a zis-o, și fără să-l facă de râs.”",
    recognize:
      "Înainte să glumești, întreabă-te două lucruri: omul are dreptate? Și de cine se râde, de necaz sau de el?",
    design:
      "Împarte comentariile în trei. Plângere politicoasă: scuză și rezolvare, fără glumă. Supărat, dar cu dreptate: la fel. Doar jignire, fără nicio plângere: o glumă caldă, o singură dată, sau nimic. La „Aveți cele mai urâte căni din lume”: „Le-am spus. S-au supărat și acum stau cu fața la perete.” Într-un clip poți răspunde la fel unui comentariu rău, cu numele acoperit. Glumele și împărțirea în trei sunt ale noastre. Dacă omul mai răspunde o dată, te oprești.",
    refuse:
      "Nu râde de cum arată, de cum scrie sau de cât câștigă cineva și nu-i arăta numele ca să sară lumea pe el. Unui client păgubit nu-i răspunzi cu o glumă.",
    limits:
      "Din primele trei articole am citit rezumatul, fără mărimea efectelor. Experimentele cer oamenilor să-și închipuie că citesc. Mărcile tachinante studiate sunt mari și cunoscute pentru asta; la un magazin mic nu am găsit niciun test. Tăcerea n-a fost pusă la probă în studiile acestea.",
    tags: ["comentarii", "comentariu", "beal", "gregoire", "tachinare", "humor"],
    related: [
      "focul-din-comentarii",
      "plangere-ascultata",
      "gluma-fara-voce",
      "gluma-si-produsul",
      "cearta-din-comentarii",
      "replica-publica",
    ],
    protocols: [
      {
        cite: "Béal, Grégoire & Carrillat, Journal of Interactive Marketing, 2023",
        n: "trei experimente; rezumatul nu dă câți oameni",
        result:
          "La plângeri jignitoare, gluma caldă a adus mai multe reacții decât scuza și aceeași dorință de cumpărare. La cele politicoase, scuza a mers mai bine.",
        status: "mic",
      },
      {
        cite: "Oba, Howe & Fitzsimons, Journal of Consumer Research, 2025",
        n: "unsprezece studii; 311 răspunsuri adevărate ale unei mărci, experimente cu 485 și 859 de oameni",
        result:
          "Mărcile care tachinează blând au strâns mai multe reacții și par mai apropiate. Tachinarea care atinge un punct sensibil pierde avantajul.",
        status: "mic",
      },
    ],
  },
  {
    id: "ce-e-la-vedere",
    domain: "strategie",
    node: "hip",
    title: "În timp, se vorbește mai mult despre ce vezi des decât despre ce e doar interesant",
    kicker: "Berger & Schwartz, Journal of Marketing Research, 2011",
    summary:
      "Lucrurile interesante au stârnit mai multă vorbă doar la început. Pe toată durata, oamenii au vorbit mai mult despre produsele care se văd sau de care îi amintește ceva din jur. Cel mai mult a ajutat produsul întreg primit de încercat și lucrurile mici cu numele mărcii. Mostrele și cupoanele nu s-au legat de mai multă vorbă.",
    mechanism:
      "La masă sau la cafea, oamenii nu caută cel mai grozav subiect. Spun ce le vine în minte, iar în minte vine probabil ce se vede sau ce le amintește locul.",
    substrate:
      "S-au numărat discuții raportate de oameni înscriși în campanii și discuții înregistrate în laborator. Vânzările nu s-au numărat.",
    evidence:
      "Berger și Schwartz, Journal of Marketing Research, 2011, 48:869–880, citit. Discuțiile a 2.000 de oameni din campanii pentru peste 300 de produse, la o firmă care vindea astfel de campanii. Produsele de care amintește des ceva din jur au avut cu 15% mai multe discuții decât cele rar amintite, cele care se văd în public cu 8% mai multe. Cele interesante, mai multe la început, dar nu în total. Produsul întreg primit acasă a mers cu 20% mai multă vorbă, lucrurile mici cu numele mărcii cu 15%, mostrele și cupoanele cu nimic. Test pe teren, 1.687 de oameni și un restaurant: când mesajele îl legau de cină, au vorbit cu 20% mai mult cei care nu-l știau ca loc de cină; la limita siguranței. În laborator, 120 de oameni: s-a vorbit despre un obiect în 19% din discuții când era în cameră și în 2% când nu era. Pe internet poate fi altfel: acolo omul alege întâi ce trimite, apoi cui. Baker, Donthu și Kumar, Journal of Marketing Research, 2016 (am citit rezumatul), pe 186.775 de discuții: vorba bună sau rea spusă față în față s-a legat mai tare de dorința de a cumpăra decât cea de pe internet.",
    signature: "„A, stai, că mi-am adus aminte de o chestie.”",
    recognize:
      "Întreabă-te unde e produsul tău la o săptămână după cumpărare: pe masă, la mână, sau într-un sertar? Și ce lucru de fiecare zi ți-l poate aduce în minte?",
    design:
      "Leagă-l de un moment care vine des: „cafeaua de luni”, „înainte să plece copiii la școală”. Spune același moment în reclamă și în clip, de fiecare dată. În colet pune ceva care rămâne la vedere și e folositor: un magnet cu tabelul de spălare, o etichetă frumoasă pe borcan. Dacă ai puține bucăți de dat, dă produsul întreg câtorva oameni potriviți, nu mostre multora. Exemplele sunt ale noastre. Întreabă-i pe cei noi „de unde ai aflat?” și ține socoteala o lună.",
    refuse:
      "Nu plăti oameni ca să te laude printre prieteni fără să spună că primesc ceva. Vorba dintre prieteni ține cât timp e cinstită.",
    limits:
      "Oamenii din campanii erau înscriși ca să vorbească despre produse și raportau singuri. Partea mare arată legături; testul pe teren e la limită. O singură echipă și date de dinainte de clipurile scurte. Mai multă vorbă nu e sigur mai multe vânzări.",
    tags: ["recomandare", "vorba", "berger", "schwartz", "word of mouth", "din gura in gura"],
    related: [
      "cooptarea-clientilor",
      "rasplatire-cedata",
      "cui-ii-pasa",
      "mostra-neceruta",
      "disponibilitate",
      "emotie-raspandire",
    ],
    protocols: [
      {
        cite: "Berger & Schwartz, Journal of Marketing Research, 2011",
        n: "2.000 de oameni din campanii pentru peste 300 de produse; test pe teren cu 1.687; laborator cu 120",
        result:
          "Ce e amintit des de lucrurile din jur: +15% discuții; ce se vede în public: +8%. Ce e interesant: mai multă vorbă doar la început.",
        status: "mic",
      },
    ],
  },
  {
    id: "lauda-concurentului",
    domain: "strategie",
    node: "ins",
    title: "Marca ce și-a lăudat cinstit concurentul a plăcut mai mult decât când s-a lăudat pe ea",
    kicker: "Zhou, Du & Cutright, Journal of Marketing, 2022",
    summary:
      "Când o marcă a vorbit frumos despre concurentul ei, oamenii au găsit-o mai caldă și au ales-o mai des. Într-un test, cine a văzut o ciocolată lăudându-și rivala a spus după 11 zile că a cumpărat-o cu 34% mai des decât cine o văzuse lăudându-se singură. Rivala lăudată n-a fost cumpărată mai mult.",
    mechanism:
      "Lauda pentru un rival pare să coste ceva, de aceea e crezută. Oamenii trag probabil concluzia că o firmă care nu bârfește nu îi păcălește nici pe ei.",
    substrate:
      "S-au măsurat părerea despre marcă, clicuri, reacții, alegeri și cumpărături povestite de participanți.",
    evidence:
      "Zhou, Du și Cutright, Journal of Marketing, 2022, 86(4):57–72 (am citit rezumatul și două prezentări, a revistei și a universității). Rezumatul spune șapte studii, în laborator, pe internet și pe teren; prezentarea spune circa 4.000 de participanți. Oamenii au văzut o postare inventată de cercetători: fie „Concurenți sau nu, felicitări pentru cei 54 de ani! Chiar și noi recunoaștem că sunteți delicioși”, fie una de laudă de sine. După 11 zile, primii cumpăraseră marca cu 34% mai des. Efectul a fost mai mare la oamenii neîncrezători în reclame și la firmele de la care nu te aștepți la căldură. N-a ieșit când cel lăudat nu era concurent și nici când lauda părea falsă sau fără risc.",
    signature: "„Dacă îl laudă pe celălalt, înseamnă că nu mă duce cu vorba.”",
    recognize:
      "Caută într-o reclamă o vorbă bună despre altcineva din același domeniu. Dacă o găsești, întreabă-te dacă firma avea ceva de pierdut spunând-o.",
    design:
      "Spune un lucru adevărat la care celălalt e bun, apoi pentru cine ești tu. Pe pagină: „Pentru alergat zilnic, cei de la firma X au un model excelent. Noi facem pantofi de mers pe jos.” Într-un clip, ca răspuns la „de ce nu iau de la ei?”: „Au livrare mai rapidă decât noi. Noi îți schimbăm mărimea gratis.” Felicită un vecin de meserie la aniversare. Exemplele sunt ale noastre; studiul a încercat lauda simplă, nu comparația.",
    refuse:
      "Nu lăuda ca să înțepi și nu pune în gura concurentului ceva ce n-a spus. Dacă lauda e o ironie, e atac.",
    limits:
      "O singură echipă, iar testul cu ciocolata a folosit două mărci foarte cunoscute, din America. Cumpărăturile au fost povestite, nu numărate la casă. N-am citit articolul întreg, deci nu știm câți oameni erau în testul cu 34% și nici cât de sigură e cifra. Pentru un magazin mic, ai cărui cumpărători nu-l știu pe concurent, nu s-a încercat: poate doar îi faci reclamă.",
    tags: ["concurent", "concurenta", "cutright", "rival"],
    related: [
      "minus-recunoscut",
      "modestia-marcii",
      "simpatie",
      "cunoastere-persuasiunii",
      "lauda-micsorata",
    ],
    protocols: [
      {
        cite: "Zhou, Du & Cutright, Journal of Marketing, 2022",
        n: "șapte studii, circa 4.000 de oameni",
        result:
          "Marca ce și-a lăudat rivala a fost cumpărată cu 34% mai des în 11 zile decât cea care s-a lăudat singură. Rivala n-a câștigat nimic.",
        status: "mic",
      },
    ],
  },
  {
    id: "tema-fierbinte",
    domain: "strategie",
    node: "acc",
    title:
      "O temă care împarte puțin lumea aduce vorbă; una prea fierbinte îi face pe mulți să tacă",
    kicker: "Chen & Berger, Journal of Consumer Research, 2013",
    summary:
      "Știrile puțin controversate au strâns mai multe comentarii decât cele cuminți, dar la cele foarte controversate creșterea s-a oprit. În experimente, când nu li se vedea numele, oamenii au vrut cel mai des să vorbească despre teme de mijloc. Când li se vedea, nici tema de mijloc n-a mai ajutat, iar cea fierbinte a fost ocolită.",
    mechanism:
      "Trag două forțe. Dezacordul face subiectul interesant. Frica de a părea cum nu trebuie îl face incomod. La un moment dat, a doua o întrece pe prima.",
    substrate:
      "S-au numărat comentariile la știri, iar în experimente oamenii au spus cât de probabil e să vorbească despre o temă.",
    evidence:
      "Chen și Berger, Journal of Consumer Research, 2013, 40(3), citit pe secțiuni. 208 știri de pe un site american, culese în două zile din ianuarie 2011, cu 4.741 de comentarii. Controversa a crescut comentariile (0,92), dar tot mai puțin, apoi pe dos (−0,10 la pătrat); la fel după ce s-a ținut cont de subiect și de lungime. Într-un experiment cu 120 de oameni, dorința de a vorbi, din 7, a fost 3,34 la tema cuminte, 4,44 la cea de mijloc și 3,29 la cea foarte aprinsă. În altul, cu 146 de oameni, când rămâneau fără nume, tema de mijloc a câștigat din nou (4,24, 5,61 și 4,04). Când li se vedea numele, tema de mijloc nu mai ajuta, iar cea foarte aprinsă a fost ocolită mai mult decât cea cuminte (3,58 față de 4,87). Cu prietenii, tema aprinsă n-a mai speriat: 3,65 la cea cuminte, 4,81 la cea de mijloc, 5,00 la cea foarte aprinsă.",
    signature: "„Am o părere, dar nu mă bag.”",
    recognize:
      "Întreabă trei oameni ce cred. Dacă râd și se contrazic, tema e bună. Dacă se uită unul la altul și schimbă vorba, e prea fierbinte.",
    design:
      "Pe Facebook, Instagram sau TikTok numele se vede, deci alege un dezacord mic, la care nimeni nu se rușinează de răspuns: „Cafeaua cu lapte: laptele înainte sau după?”, „Perdele până la podea sau până la calorifer?”. Într-un clip, ia o parte și lasă-l pe celălalt să te contrazică. Într-o postare, pune două variante și cere una. Dacă vrei o temă mai aprinsă, dă-le un loc unde ceilalți nu văd cine a răspuns: un sondaj, nu un comentariu. Exemplele și sondajul sunt ale noastre.",
    refuse:
      "Nu folosi credința, boala, sărăcia sau nașterea de copii ca momeală pentru comentarii și nu susține o părere pe care nu o ai.",
    limits:
      "Știrile sunt din două zile, de pe un site unde lumea comenta fără nume, iar experimentele au câte o sută și ceva de oameni care își închipuie o discuție. O singură echipă. Pe rețelele de azi, unde platforma împinge cearta, curba poate arăta altfel. S-au numărat comentarii, nu vânzări: o temă care aduce vorbă poate să nu vândă nimic.",
    tags: ["controversa", "controversat", "zoey chen", "topix"],
    related: [
      "emotie-raspandire",
      "spirala-tacerii",
      "dezinhibitie",
      "emoji-si-hashtag",
      "cearta-din-comentarii",
      "tabara-cealalta",
    ],
    protocols: [
      {
        cite: "Chen & Berger, Journal of Consumer Research, 2013",
        n: "208 știri cu 4.741 de comentarii; experimente cu 120 și 146 de oameni",
        result:
          "Puțină controversă aduce mai multă vorbă, multă nu. În experiment, fără nume: 3,34 la tema cuminte, 4,44 la cea de mijloc, 3,29 la cea foarte aprinsă.",
        status: "mic",
      },
    ],
  },
  {
    id: "grupul-clientilor",
    domain: "strategie",
    node: "dmn",
    title: "O comunitate în jurul mărcii nu-i face sigur pe oameni să cumpere mai mult",
    kicker:
      "Algesheimer et al., Marketing Science, 2010 · Manchanda et al., Marketing Science, 2015",
    summary:
      "Două studii mari se contrazic. La un magazin de cărți, muzică și filme, clienții intrați în comunitatea lui au cheltuit apoi mai mult decât alții asemănători. La eBay Germania, unde invitația s-a tras la sorți, cei aduși în comunitate au cheltuit mai puțin. Grupul strânge de obicei oameni care te plăceau deja.",
    mechanism:
      "Cine intră într-un grup al unei mărci o iubește probabil de dinainte, deci pare că grupul l-a făcut client bun. Iar într-un grup oamenii învață unii de la alții, inclusiv când să nu cumpere.",
    substrate:
      "S-au numărat cheltuieli, licitații, produse puse la vânzare și comenzi. Atașamentul nu e măsurat în cifrele astea.",
    evidence:
      "Algesheimer, Borle, Dholakia și Singh, Marketing Science, 2010, 29:756–769 (am citit rezumatul și o prezentare): 13.735 de clienți noi ai eBay Germania, un an. Unii au primit un e-mail cu invitația în comunitate și au intrat cu circa 23% mai des. Intrarea n-a schimbat numărul de licitări și nici încasările celor care vindeau, dar a scăzut banii cheltuiți și numărul de produse puse la vânzare. Autorii cred că oamenii au devenit mai chibzuiți. Manchanda, Packard și Pattabhiramaiah, Marketing Science, 2015, 34:367–387, citit pe secțiuni în varianta autorilor: 7.909 clienți intrați în comunitatea unui mare magazin nord-american de cărți, muzică și filme, comparați cu 1.255 care nu intraseră. Cei intrați au cheltuit în plus 127 de dolari în 15 luni, circa 19% din ce cheltuiau. Au câștigat mai mult cei care și scriau și cei cu mai multe legături. Nu s-a tras la sorți cine intră; autorii au încercat mai multe feluri de a-i face asemănători și rezultatul a rămas.",
    signature: "„Am intrat în grup și am aflat că nu-mi trebuia.”",
    recognize:
      "Ia cumpărătorii din grup și vezi cât cumpărau înainte să intre. Dacă erau deja cei mai buni, grupul i-a strâns, nu i-a făcut.",
    design:
      "Fă un grup dacă vrei să afli ce îi doare pe oameni, să-i ajuți și să se ajute între ei. Pune-l în seama cuiva care răspunde zilnic. Cere-le să arate, nu doar să citească: „Arată cum ai pus raftul.” Ia de acolo întrebări pentru clipuri și pentru pagina produsului. Dacă vrei să știi dacă vinde, invită jumătate din cumpărătorii noi, aleși la întâmplare, și compară comenzile după trei luni. Sfaturile și proba sunt ale noastre.",
    refuse:
      "Nu pune oameni de-ai tăi să joace clienți în grup și nu da afară un om fiindcă spune că un produs nu e bun.",
    limits:
      "Două firme mari, cu comunități pe site-ul lor, înainte de 2015. Un grup de Facebook sau de WhatsApp al unui magazin mic e altceva și nu am găsit un test pe el. Studiul cu tragere la sorți e mai greu de păcălit, dar eBay e o piață unde oamenii se bat la preț, deci cumpătarea poate conta mai mult acolo.",
    tags: ["comunitate", "algesheimer", "dholakia", "manchanda", "ebay"],
    related: [
      "fidelizare-supraestimata",
      "identitate-sociala",
      "vizualizari-nu-vanzari",
      "sondarea-clientelei",
      "incrementalitate",
      "urmaritori-cu-premiu",
    ],
    protocols: [
      {
        cite: "Algesheimer, Borle, Dholakia & Singh, Marketing Science, 2010",
        n: "13.735 de clienți noi ai eBay Germania, cu invitația trasă la sorți",
        result:
          "Cei intrați în comunitate au cheltuit mai puțin și au pus mai puține produse la vânzare. Licitările și încasările au rămas la fel.",
        status: "contestat",
      },
      {
        cite: "Manchanda, Packard & Pattabhiramaiah, Marketing Science, 2015",
        n: "7.909 clienți din comunitate, 1.255 din afara ei",
        result:
          "Cei intrați au cheltuit cu circa 19% mai mult, 127 de dolari în 15 luni. Nu s-a tras la sorți cine intră.",
        status: "contestat",
      },
    ],
  },
  {
    id: "urmaritori-cu-premiu",
    domain: "strategie",
    node: "str",
    title: "Urmăritorii noi ajută când ajungi la ei, nu când doar îi numeri",
    kicker: "Mochon, Johnson, Schwartz & Ariely, Journal of Marketing Research, 2017",
    summary:
      "O firmă a rugat o parte dintre clienții ei noi, trași la sorți, să-i urmărească pagina. Patru luni, asta n-a schimbat nimic la ei. Abia când a plătit ca postările să ajungă la ei, au strâns cu cel puțin 8% mai multe puncte în programul ei de sănătate. Despre urmăritorii strânși cu un premiu n-am găsit niciun test cu clienți numărați.",
    mechanism:
      "Apăsarea pe buton nu îl schimbă pe om; ce vede după, poate. Iar fără plată, multe postări probabil nu ajung la el. La un premiu vine și lume care vrea premiul, nu pe tine; asta e bănuiala noastră.",
    substrate:
      "S-au numărat punctele strânse de clienți într-un program de sănătate, pentru lucruri făcute în afara internetului. Nu vânzări.",
    evidence:
      "Mochon, Johnson, Schwartz și Ariely, Journal of Marketing Research, 2017, 54:306–317 (am citit rezumatul și două prezentări). 4.054 de clienți ai unui program de sănătate, împărțiți la întâmplare: unii au fost rugați să aprecieze pagina de Facebook și 69% au făcut-o. În primele patru luni, cu postări obișnuite, punctele au fost la fel ca la ceilalți. În următoarele două, firma a plătit pentru două postări pe săptămână, iar punctele au crescut cu 8% până la 10%. Despre concursuri circulă cifre de la oameni care vând servicii de rețele. Nu e un studiu verificat de alți cercetători, iar comparația e doar cu 52 de conturi asemănătoare.",
    signature: "„Am câștigat o mie de urmăritori și nicio comandă.”",
    recognize:
      "Notează câți urmăritori ai înainte de concurs, la final și peste o lună. Apoi caută câte comenzi au venit de la cei noi, cu un cod dat doar lor.",
    design:
      "Dacă faci un concurs, premiul să fie chiar produsul tău: un telefon scump îi aduce pe toți, o ladă de miere îi aduce pe cei cărora le place mierea. Dacă tragi la sorți, regulamentul se face la notar înainte; dacă premiezi cel mai bun răspuns, nu (OG 99/2000, art. 41–46). Cere un răspuns care îți folosește, nu trei prieteni marcați: „Ce ai găti prima dată?” După concurs, arată-le celor noi, în primele două săptămâni, o postare plătită și un clip despre ce faci. Numără comenzile la o lună. Toate sunt sfaturile noastre; studiul arată doar că fără să ajungi la ei nu se întâmplă nimic.",
    refuse:
      "Nu cumpăra urmăritori, nu anunța un câștigător inventat și nu ascunde regulile concursului. La tragerea la sorți ești obligat să faci publice numele câștigătorilor și premiile: OG 99/2000, art. 42.",
    limits:
      "Un singur test, la un program de sănătate cu puncte, nu la un magazin, când Facebook arăta postările altfel decât azi. Invitația nu era un concurs, deci legătura cu premiile e o presupunere.",
    tags: ["concurs", "giveaway", "tombola", "urmaritori", "mochon"],
    related: [
      "vizualizari-nu-vanzari",
      "primul-like",
      "goodhart",
      "incrementalitate",
      "grupul-clientilor",
      "zero-lei",
    ],
    protocols: [
      {
        cite: "Mochon, Johnson, Schwartz & Ariely, Journal of Marketing Research, 2017",
        n: "4.054 de clienți ai unui program de sănătate, împărțiți la întâmplare, șase luni",
        result:
          "Patru luni, nicio diferență între cei invitați să urmărească pagina și ceilalți. După ce firma a plătit ca postările să ajungă la ei, cu 8–10% mai multe puncte.",
        status: "mic",
      },
    ],
  },
];
