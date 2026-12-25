import type { Entry, NodeId, Protocol } from "@/lib/nous/types";

function study(row: {
  id: string;
  node: NodeId;
  title: string;
  kicker: string;
  summary: string;
  mechanism: string;
  substrate: string;
  evidence: string;
  signature: string;
  recognize: string;
  design: string;
  refuse: string;
  limits: string;
  tags: string[];
  related: string[];
  protocols: Protocol[];
}): Entry {
  return { domain: "protocol", ...row };
}

export const batchMemory: Entry[] = [
  study({
    id: "protocol-testare",
    node: "hip",
    title: "Testul ține mai mult decât recitirea",
    kicker: "Roediger & Karpicke, Psychological Science, 2006",
    summary:
      "După 5 minute, recitirea a bătut testul: 81% față de 75%. După 2 zile, testul a urcat: 68% față de 54%. După o săptămână, 56% față de 42%. În al doilea experiment, trei teste au dat 61% după o săptămână, iar patru citiri au dat 40%.",
    mechanism:
      "Recitirea lasă materialul pe masă. Testul cere recuperarea. Pe un test imediat, recitirea câștigă. Pe un test amânat, recuperarea câștigă, chiar fără feedback. Încrederea merge invers: cine a citit de patru ori a prezis 4,8 că va ține minte peste o săptămână, iar cine a dat trei teste a prezis 4,0.",
    substrate:
      "Nu e un scaner. Este recall liber pe pasaje de proză, fără feedback. Hipocampul e locul atlasului pentru episod, nu o pată măsurată aici.",
    evidence:
      "Psychological Science, 2006, 17:249–255. Experimentul 1: 120 de studenți, 18–24 de ani. Pasajele „The Sun” și „Sea Otters”, 256 și 275 de cuvinte, câte 30 de unități de idee. La testul inițial, media a fost 20,9 unități, circa 70%. Interacțiunea condiție × interval: F(2, 117) = 32,10, ηp² = 0,35. La 5 minute: 81% față de 75%, t(39) = 3,22, d = 0,52. La 2 zile: 68% față de 54%, t(39) = 6,97, d = 0,95. La o săptămână: 56% față de 42%, t(39) = 6,41, d = 0,83. Experimentul 2: 180 de studenți, câte 30 pe fiecare din cele șase celule. După 5 minute: SSSS 83%, SSST 78%, STTT 71%. După o săptămână: STTT 61%, SSST 56%, SSSS 40%. Uitarea proporțională: 52%, 28% și 14%. Citiri medii: 14,2, 10,3 și 3,4. Predicția de reținere: 4,8, 4,2 și 4,0.",
    signature: "„Am recitit de patru ori, deci țin minte.” Predicția a urcat. Recall-ul de peste o săptămână a coborât.",
    recognize: "Dacă omul e sigur după recitire și gol după o săptămână, ești în condiția SSSS, nu într-o memorie slabă de caracter.",
    design: "După citire, cere un recall fără text. Un test fără feedback a ținut mai mult decât o recitire, pe pasajele lor.",
    refuse: "Nu numi recitirea metodă de durată doar pentru că testul de peste 5 minute a ieșit mai bine.",
    limits:
      "Sunt studenți, două pasaje TOEFL și recall liber. Testele n-au avut feedback. Autorii spun că feedback-ul ar putea urca și mai mult. Nu e o notă de examen și nu e o lege pentru orice materie.",
    tags: ["testare", "roediger", "karpicke", "recall", "recitire", "2006", "testing effect"],
    related: ["memorie-context", "protocol-fluenta", "protocol-lally"],
    protocols: [
      {
        cite: "Roediger & Karpicke, Psychol. Sci., 2006, exp. 1",
        n: "120 de studenți, câte 40 pe interval",
        result:
          "La 5 minute, recitirea 81%, testul 75%. La 2 zile, 54% față de 68%. La o săptămână, 42% față de 56%.",
        status: "ține",
      },
      {
        cite: "Roediger & Karpicke, Psychol. Sci., 2006, exp. 2",
        n: "180 de studenți, câte 30 pe celulă",
        result:
          "După o săptămână: trei teste 61%, un test 56%, patru citiri 40%. Uitarea: 14%, 28%, 52%. Citirile: 3,4 față de 14,2.",
        status: "ține",
      },
    ],
  }),
  study({
    id: "protocol-spatiare",
    node: "hip",
    title: "Pauza dintre studii urcă recall-ul, apoi îl coboară",
    kicker: "Cepeda et al., 2006 · Cepeda et al., 2008",
    summary:
      "Pe 271 de comparații, prezentarea spațiată a dat 47,3% recall, iar cea masată 36,7%. În studiul pe internet, 1.354 de oameni au învățat 32 de fapte. Față de pauza zero, pauza optimă a urcat recall-ul final cu 64%. Pauza prea lungă a coborât din nou scorul.",
    mechanism:
      "Spațierea înseamnă două episoade separate de cel puțin o secundă, cu același timp de studiu. Pauza optimă crește când testul e mai târziu. Ca fracție din intervalul de retenție, pauza optimă scade. Un interval expandat a bătut, în medie, un interval fix, pe puține comparații și cu erori mari între studii.",
    substrate:
      "Nu e un circuit. Sunt recall verbal, în meta-analiză, și fapte obscure învățate online, cu test de recall și de recunoaștere.",
    evidence:
      "Cepeda, Pashler, Vul, Wixted și Rohrer, Psychological Bulletin, 2006, 132:354–380. Din 427 de articole, 317 experimente în 184 de articole: 839 de evaluări și 169 de mărimi de efect. Masat față de spațiat: 36,7% față de 47,3%, 271 de diferențe, 254 de studii, 14.811 participanți, t(540) = 6,6, p < 0,001. Doar 12 din 271 de comparații n-au arătat avantaj de spațiere. La 8–30 de zile: 32,8% față de 62,2%, 6 studii, 492 de participanți, t(10) = 2,3, p < 0,05. La 31 de zile sau mai mult: un singur studiu, 43 de participanți, 17,0% față de 39,0%. Cepeda, Vul, Rohrer, Wixted și Pashler, Psychological Science, 2008, 19:1095–1102. 1.354 de subiecți, vârsta medie 34 de ani, SD 11, interval 18–72, 72% femei. 26 de condiții. Față de pauza zero, pauza optimă: +64% recall, d = 1,1, și +26% recunoaștere, d = 1,5. Pentru retenții de 7, 35, 70 și 350 de zile, pauzele optime din studiu au fost 1, 11, 21 și 21 de zile la recall. Creșterile de recall: 10%, 59%, 111% și 77%. Studiul de laborator citat ca reper: 150 de subiecți, test la 6 luni, recall maxim la pauza de o lună.",
    signature: "„Am repetat tot azi, deci e învățat.” Testul de peste săptămâni a ținut mai bine după o pauză.",
    recognize: "Dacă scorul urcă după o pauză și scade după o pauză și mai lungă, ești pe creasta lor, nu pe regula „cât mai rar”.",
    design: "Alege pauza după cât de târziu vei fi testat. Pentru un test la un an, pauza optimă din datele lor a fost de ordinul săptămânilor, nu al lunilor.",
    refuse: "Nu vinde o pauză unică pentru orice material și orice termen. Pauza prea lungă a coborât recall-ul.",
    limits:
      "Meta-analiza e pe recall verbal. Studiul din 2008 e pe 32 de fapte obscure, online, cu abandon mai mare la intervalele lungi. Pauzele interpolate din spline sunt aproximări ale autorilor. Un studiu cu 43 de participanți nu închide retenția de peste o lună.",
    tags: ["spatiere", "spacing", "cepeda", "pashler", "pauza", "2006", "2008", "practica distribuita"],
    related: ["memorie-context", "protocol-lally", "obicei", "clipuri-legate"],
    protocols: [
      {
        cite: "Cepeda et al., Psychol. Bull., 2006, masat față de spațiat",
        n: "271 de comparații, 254 de studii, 14.811 participanți",
        result: "Recall 36,7% masat, 47,3% spațiat, t(540) = 6,6, p < 0,001. 12 din 271 fără avantaj de spațiere.",
        status: "ține",
      },
      {
        cite: "Cepeda et al., Psychol. Sci., 2008",
        n: "1.354 de subiecți, 26 de condiții, 32 de fapte",
        result:
          "Pauza optimă față de pauza zero: +64% recall, d = 1,1. La retenții de 7, 35, 70 și 350 de zile, pauzele optime de recall din studiu: 1, 11, 21 și 21 de zile.",
        status: "ține",
      },
      {
        cite: "Cepeda et al., Psychol. Bull., 2006, interval expandat față de fix",
        n: "22 de comparații de acuratețe, 8 mărimi de efect",
        result:
          "Media a fost 62,0% la interval expandat și 58,6% la interval fix, dar diferența nu a fost semnificativă, t(42) = 0,5, p = 0,61. Autorii numesc concluzia tentativă: erorile între studii sunt mari, iar trei cercetători au găsit expandat, fix sau nicio diferență.",
        status: "contestat",
      },
    ],
  }),
  study({
    id: "protocol-generare",
    node: "hip",
    title: "Cuvântul produs de tine s-a recunoscut mai des",
    kicker: "Slamecka & Graf, 1978",
    summary:
      "24 de studenți au citit sau au generat aceleași cuvinte. Generarea a urcat recunoașterea, F(1, 20) = 9,68. Efectul a ținut și când același om a făcut ambele condiții, și la recall liber, și la recall cu indiciu.",
    mechanism:
      "Omul primește un cuvânt, o regulă și prima literă, apoi produce ținta. Ținta e aceeași ca la citire, ca să nu câștige generarea prin alegere liberă. La recunoaștere, avantajul a stat pe cuvântul generat. Cuvântul-stimul, care nu era generat, nu a urcat la fel. La recall cu indiciu, autorii n-au putut închide aceeași selectivitate.",
    substrate:
      "Nu e un scaner. Sunt cărți de index, recunoaștere cu trei alternative și recall scris. Hipocampul e locul atlasului pentru episod.",
    evidence:
      "Journal of Experimental Psychology: Human Learning and Memory, 1978, 4:592–604. Cinci experimente, 96 de studenți. Experimentul 1: 24 de studenți, 100 de itemi, câte 20 pe regulă. Eroarea mediană de generare: 6%, din care 86% la asociat și categorie. Generare față de citire: F(1, 20) = 9,68, MSe = 0,07. Ritmul temporizat și cel liber: medii 0,75 și 0,79, F < 1. Regulile: F(4, 80) = 5,28, din cauza rimei. Experimentul 2: 12 subiecți, F(1, 10) = 27,17. Informați față de neinformați: 0,72 și 0,77, F < 1. Alocarea G/R pe itemii recunoscuți: 0,74, t(11) = 6,00. Experimentul 3: 24 de subiecți, 66 de rime. Generare față de citire: F(1, 20) = 26,19. Avantaj la răspuns, t(20) = 5,94, nu la stimul. Experimentul 4: 12 subiecți, recall liber, F(1, 11) = 19,84. Experimentul 5: 24 de subiecți, recall cu indiciu, F(1, 22) = 6,19. Recall mediu pe răspuns: 0,68 generat, 0,61 citit. Pe stimul: 0,53 și 0,51. Interacțiunea n-a fost semnificativă, F(1, 22) = 1,82.",
    signature: "„Am citit lista.” Lista citită a ieșit mai jos decât aceeași listă completată de om.",
    recognize: "Dacă omul a produs cuvântul dintr-o regulă și o literă, recunoașterea lui a urcat față de citirea aceluiași cuvânt.",
    design: "Lasă omul să completeze ținta dintr-un indiciu, când ținta e constrânsă. Citirea aceleiași ținte a ținut mai puțin în experimentele lor.",
    refuse: "Nu lăsa generarea liberă și apoi compara cu o listă citită. Autorii au constrâns răspunsul tocmai ca să evite această confuzie.",
    limits:
      "Sunt studenți, cuvinte și reguli scurte. Experimentele 2 și 4 au câte 12 oameni. La recall cu indiciu, selectivitatea pe răspuns n-a fost semnificativă. Autorii cer o replicare cu mai mulți subiecți.",
    tags: ["generare", "slamecka", "graf", "recall", "recunoastere", "1978", "generation effect"],
    related: ["memorie-context", "protocol-fluenta", "reconsolidare"],
    protocols: [
      {
        cite: "Slamecka & Graf, 1978, exp. 1",
        n: "24 de studenți",
        result: "Generarea a bătut citirea la recunoaștere, F(1, 20) = 9,68. Ritmul n-a contat: 0,75 față de 0,79.",
        status: "ține",
      },
      {
        cite: "Slamecka & Graf, 1978, exp. 2–5",
        n: "12, 24, 12 și 24 de studenți",
        result:
          "Efectul a ținut în design within-subjects, la recall liber și la recall cu indiciu. La recunoaștere, stimulul n-a urcat. La recall cu indiciu, interacțiunea n-a fost semnificativă.",
        status: "ține",
      },
    ],
  }),
  study({
    id: "protocol-ebbinghaus",
    node: "hip",
    title: "Economia la reînvățare a scăzut de la 58,2% la 21,1%",
    kicker: "Ebbinghaus, 1885, traducerea Ruger & Bussenius, 1913",
    summary:
      "Un singur om, Ebbinghaus, a învățat serii de silabe fără sens și le-a reînvățat. După 19 minute, economia a fost 58,2%. După 63 de minute, 44,2%. După 24 de ore, 33,7%. După 31 de zile, 21,1%.",
    mechanism:
      "Măsura nu e câte silabe mai poți spune. Este timpul economisit la reînvățare, până la două recitări fără greșeală. Economia scade repede la început și încet după aceea. El însuși spune că cifrele absolute sunt individuale. Relația dintre ele e ce oferă ca general.",
    substrate:
      "Nu e un eșantion. Sunt 163 de teste duble, pe el, în 1879–80. Seriile aveau 13 silabe, de regulă opt serii pe test, iar 38 de teste de la 11–12 aveau șase serii.",
    evidence:
      "Memory: A Contribution to Experimental Psychology, 1885/1913, capitolul despre retenție. 163 de teste duble. Intervale: circa o treime de oră, 1 oră, 9 ore, o zi, două zile, șase zile, 31 de zile. Tabelul rezumat: după 0,33 ore, economie 58,2%, uitat 41,8%, P.E.m = 1. După 1 oră: 44,2% și 55,8%. După 8,8 ore: 35,8% și 64,2%. După 24 de ore: 33,7% și 66,3%, P.E.m = 1,2. După 48 de ore: 27,8% și 72,2%. După 6 × 24 de ore: 25,4% și 74,6%. După 31 × 24 de ore: 21,1% și 78,9%, P.E.m = 0,8. Testele pe interval: 12 la 19 minute, 16 la 63 de minute, 12 la 525 de minute, 26 la o zi, 26 la două zile, 26 la șase zile, 45 la 31 de zile. Control: serii de 10 silabe, 18 minute, economie 56%. Șapte teste din 1883–84, câte nouă serii de 12 silabe, 24 de ore, economie 33,4%.",
    signature: "Curba desenată ca procent de oameni care uită. Raportul lui măsoară timp economisit, pe un singur om.",
    recognize: "Dacă cifra e „uităm 70%”, întreabă dacă e economia lui de reînvățare sau un procent de persoane.",
    design: "Pentru material nou, așteaptă o cădere rapidă în prima oră și o cădere lentă după o zi. Nu transforma 21,1% într-o normă de clasă.",
    refuse: "Nu cita curba ca procent de studenți care au uitat. El a numărat teste pe sine.",
    limits:
      "Un singur subiect, silabe fără sens, anii 1879–80. Corecțiile pentru ora zilei, la 1 oră și la 8,8 ore, sunt ale lui și le numește inexacte. El însuși bănuiește că 33,7% de la 24 de ore ar putea fi cu 1–2 unități prea mare.",
    tags: ["ebbinghaus", "uitare", "economie", "silabe", "1885", "reinvatare"],
    related: ["memorie-context", "reconsolidare", "protocol-lally"],
    protocols: [
      {
        cite: "Ebbinghaus, 1885/1913, cele 163 de teste duble",
        n: "un singur subiect, 163 de teste duble",
        result:
          "Economie: 58,2% la 0,33 ore, 44,2% la 1 oră, 35,8% la 8,8 ore, 33,7% la 24 de ore, 27,8% la 48 de ore, 25,4% la 6 zile, 21,1% la 31 de zile.",
        status: "ține",
      },
      {
        cite: "Ebbinghaus, teste de control din alte perioade",
        n: "același subiect; 6 teste pe serii de 10 silabe; 7 teste pe serii de 12 silabe",
        result: "După 18 minute, economie 56%. După 24 de ore, economie 33,4%, aproape de 33,7% din seria principală.",
        status: "ține",
      },
    ],
  }),
  study({
    id: "protocol-conservare",
    node: "pfc",
    title: "Din 180 de copii, 55 n-aveau nicio conservare",
    kicker: "Piaget & Inhelder, 1941",
    summary:
      "Pe 180 de copii de patru până la zece ani, din Geneva, Lausanne și Neuchâtel, 55 n-aveau nicio noțiune de conservare. 67 admiteau materia, fără greutate și fără volum. 38 admiteau materia și greutatea, fără volum. Circa douăzeci, „une vingtaine”, admiteau materia, greutatea și volumul.",
    mechanism:
      "Se dau două bile de lut, egale. Una e alungită, turtită sau tăiată. Copilul spune dacă materia, greutatea și volumul au rămas aceleași. Autorii văd o ordine: întâi materia, apoi greutatea, apoi volumul. Greutatea, scriu ei, apare în medie spre zece-unsprezece ani. Volumul, spre unsprezece-doisprezece.",
    substrate:
      "Nu e un scaner și nu e un test de memorie. Este un interviu clinic, cu justificarea copilului. Lutul deformat nu e o măsură de inteligență.",
    evidence: "Le développement des quantités chez l’enfant, 1941, capitolul despre bila de lut. 180 de copii, 4–10 ani, trei orașe. 55 fără conservare. 67 cu materia, fără greutate și fără volum. 38 cu materia și greutatea, fără volum. Circa douăzeci, „une vingtaine”, cu toate trei. Articolul din 1939, Piaget și Szeminska, despre lichid turnat dintr-un pahar în altul, descrie trei stadii și exemple nominale. Textul citit aici nu dă un N pentru acel articol. Alt cercetător a încercat din nou, în 1964, pe 120 de copii de școală primară: ordinea a ieșit la fel, întâi materia, apoi greutatea, apoi volumul, cu fiecare material încercat. Și într-un studiu din 1961, pe copii de 5–11 ani, volumul a venit ultimul.",
    signature: "„S-a turtit, deci e mai puțină plastilină.” Copilul judecă după forma pe care o vede.",
    recognize: "Dacă egalitatea se rupe când forma se schimbă, întreabă ce cantitate judecă: materia, greutatea sau volumul.",
    design: "Cere justificarea, nu doar da sau nu. Identitatea („n-am luat nimic”) și reversibilitatea („dacă o fac iar bilă”) sunt argumentele pe care le notează autorii la stadiul de trecere.",
    refuse: "Nu clasa un copil după un singur pahar sau o singură bilă, și nu transforma interviul într-o notă.",
    limits:
      "180 e un număr de copii examinați, fără test statistic în fragmentul citit. „Une vingtaine”, circa douăzeci, e formularea autorilor. Vârstele de 10–11 și 11–12 sunt medii spuse de ei. Articolul din 1939, în textul citit aici, nu raportează câți copii au fost văzuți.",
    tags: ["piaget", "inhelder", "conservare", "lut", "1941", "cantitate"],
    related: ["confirmare", "dezvoltare-adolescent", "protocol-dunning"],
    protocols: [
      {
        cite: "Piaget & Inhelder, 1941, bila de lut",
        n: "180 de copii, 4–10 ani, Geneva, Lausanne, Neuchâtel",
        result:
          "55 fără conservare. 67 cu materia, fără greutate și volum. 38 cu materia și greutatea, fără volum. Circa douăzeci cu toate trei.",
        status: "ține",
      },
      {
        cite: "Piaget & Szeminska, 1939, cantități continue",
        n: "nu e un experiment cu N citit aici. interviu clinic, exemple nominale",
        result:
          "Trei stadii: cantitatea urmează forma paharului; conservarea apare la unele turnări; conservarea e postulată dinainte. Textul citit nu dă câți copii.",
        status: "mic",
      },
    ],
  }),
  study({
    id: "protocol-vygotsky",
    node: "pfc",
    title: "Conceptul adevărat, în datele lor, se maturizează târziu",
    kicker: "Vygotsky, Thinking and Speech, 1934",
    summary: "Sakharov a început studiile, apoi Kotelova și Pashkovska. Au participat mai mult de 300 de copii, adolescenți și adulți tipici, plus câțiva oameni cu patologie de intelect și vorbire. Concluzia scrisă: procesele care duc la concept încep devreme și se maturizează în vârsta de trecere, adică în adolescență.",
    mechanism:
      "Pe o planșă stau obiecte care diferă prin culoare, formă și mărime. Sub fiecare e un cuvânt fără sens. Subiectul grupează obiectele, iar experimentatorul dezvăluie încă un nume după fiecare încercare. Cuvântul e mijlocul prin care omul își dirijează atenția și își sortează trăsăturile. Înainte de adolescență, autorul descrie formațiuni care seamănă cu conceptul și lucrează altfel.",
    substrate:
      "Nu e un scaner. Sunt obiecte pe o planșă, cuvinte fără sens și vârste comparate. Zona proximei dezvoltări e definită ca distanța dintre ce rezolvă copilul singur și ce rezolvă cu ajutor.",
    evidence: "Thinking and Speech, 1934, capitolul despre studiul experimental al conceptelor, în traducerea citită aici. Mai mult de 300 de participanți tipici. Textul nu dă un N exact și nu dă procente pe vârstă. Exemplul zonei proxime e introdus cu „Să presupunem”: doi copii cu vârsta mentală opt; cu ajutor, unul ajunge la probleme de doisprezece ani, celălalt la probleme de nouă. Zona e 4 pentru primul și 1 pentru al doilea. E un exemplu, nu un tabel de eșantion. Alt grup a repetat proba cu blocuri în 2009, pe 60 de oameni între 3 și 76 de ani: scorul a crescut cu vârsta, cu cel mai mare salt între 11 și 15 ani. În 2014, toți cei 20 de studenți testați au ajuns la un concept, dar nu prin aceiași pași.",
    signature: "„Are vârsta mentală opt, deci e la fel ca celălalt.” Exemplul din carte desparte tocmai doi copii cu aceeași vârstă mentală.",
    recognize: "Dacă măsori doar ce face copilul singur, măsori nivelul actual. Ajutorul arată cât de departe poate merge acum.",
    design: "Predă ce copilul poate face cu un prim pas arătat. Exemplul din carte spune că imitația are un plafon: nu orice demonstrație mută gândirea.",
    refuse: "Nu transforma „mai mult de 300” într-un procent pe vârstă, și nu trata exemplul cu 8, 12 și 9 ca pe un experiment numărat.",
    limits: "Singura repetare modernă găsită care compară vârste are câte 10 oameni pe grupă. Ordinea fixă a pașilor nu a ieșit la fel la toți adulții. Cartea nu dă N-ul exact, nici câți erau copii, adolescenți sau adulți. Stadiile sunt descrise, fără un tabel de frecvențe în fragmentul citit. Exemplul zonei proxime e o presupunere didactică.",
    tags: ["vygotsky", "concept", "sakharov", "zona proxima", "1934", "adolescent"],
    related: ["dezvoltare-adolescent", "confirmare", "control-executiv"],
    protocols: [
      {
        cite: "Vygotsky, Thinking and Speech, 1934, studiile Sakharov",
        n: "mai mult de 300 de copii, adolescenți și adulți tipici; N exact necitit aici",
        result:
          "Formarea conceptului maturizează în vârsta de trecere. Înainte apar formațiuni asemănătoare, cu altă structură. Textul nu dă procente pe grupă.",
        status: "ține",
      },
      {
        cite: "Același volum, zona proximei dezvoltări",
        n: "nu e un experiment cu N citit aici. exemplu introdus cu „Assume”",
        result:
          "Doi copii cu vârsta mentală opt: cu ajutor, unul rezolvă probleme de doisprezece ani, celălalt de nouă. Zona: 4 și 1. E ilustrație, nu eșantion.",
        status: "mic",
      },
    ],
  }),
];
