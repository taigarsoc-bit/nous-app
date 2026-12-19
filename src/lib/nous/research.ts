import type { Protocol } from "@/lib/nous/types";

/**
 * One protocol per filter entry that did not already carry a counted study.
 * Numbers here are the ones already in the dossier or checked against the paper.
 * Where the literature has no single honest N, the protocol says so.
 */
export const researchById: Record<string, Protocol[]> = {
  "deturnare-amigdala": [
    {
      cite: "Brady et al., PNAS, 2017",
      n: "563.312",
      result: "Fiecare cuvânt moral-emoțional a urcat retweet-ul cu circa 19% (IRR 1,19), mai ales în interiorul taberei. Nu e un comutator care stinge prefrontalul.",
      status: "ține",
    },
  ],
  salienta: [
    {
      cite: "Cazul S.M. și meta-analizele de saliență",
      n: "un caz foarte studiat, nu o populație",
      result: "Leziunea de amigdală reduce recunoașterea fricii în fețe și condiționarea aversivă. Aceeași structură răspunde și la saliență pozitivă. Frica nu e singurul ei obiect.",
      status: "mic",
    },
  ],
  negativitate: [
    {
      cite: "Brady et al., PNAS, 2017",
      n: "563.312",
      result: "IRR 1,19: circa 19% în plus la retweet pentru fiecare cuvânt moral-emoțional. Algoritmul nu trebuie să iubească ura. Măsoară oprirea.",
      status: "ține",
    },
  ],
  "recompensa-variabila": [
    {
      cite: "Ferster & Skinner, Schedules of Reinforcement, 1957",
      n: "programe de laborator, porumbei și șobolani",
      result: "Raportul variabil rezistă la extincție mai bine decât recompensa de fiecare dată. Cât din timpul pe telefon e pur acest program nu e măsurat ca un singur procent.",
      status: "ține",
    },
  ],
  "wanting-liking": [
    {
      cite: "Berridge & Robinson, wanting fără liking",
      n: "modele animale; la om, craving și plăcere se despart clinic",
      result: "Dopamina crește apăsarea, nu reacția facială de plăcere. Dorința poate urca în timp ce plăcerea scade.",
      status: "ține",
    },
  ],
  "conditionare-operanta": [
    {
      cite: "Ferster & Skinner, 1957",
      n: "programe, nu un eșantion de oameni pe telefon",
      result: "Recompensa variabilă crește verificarea în laborator. Pe teren, informația reală și programul se amestecă. Nu există procentul cinstit unic.",
      status: "ține",
    },
  ],
  consistenta: [
    {
      cite: "Freedman & Fraser, JPSP, 1966, exp. 2",
      n: "aceeași temă și aceeași sarcină N=25; control cu o singură cerere N=24",
      result: "76% au acceptat panoul mare după semnul mic de condus prudent, față de 16,7% întrebați doar de panou. Măsura e acordul, nu panoul montat. Celula e mică.",
      status: "ține",
    },
  ],
  "angajament-prealabil": [
    {
      cite: "Thaler & Benartzi, Save More Tomorrow",
      n: "implementări de teren, nu un singur laborator",
      result: "Angajamentul luat la rece, cu creșterea legată de mărirea viitoare, a urcat economisirea față de intenția simplă. O frânghie ocolită nu a fost un angajament.",
      status: "ține",
    },
  ],
  disonanta: [
    {
      cite: "Festinger & Carlsmith, J. Abnorm. Soc. Psychol., 1959",
      n: "trei condiții: control, 1 dolar, 20 de dolari",
      result: "Plata de 1 dolar a mutat atitudinea față de sarcina plicticoasă mai tare decât 20 de dolari. Suma mare justifică minciuna. Suma mică nu, așa că se schimbă părerea.",
      status: "ține",
    },
  ],
  "norme-dovada": [
    {
      cite: "Goldstein, Cialdini & Griskevicius, J. Consumer Res., 2008",
      n: "exp. 1, N=433; exp. 2, N=1.595",
      result: "Norma descriptivă 44,1% prosoape refolosite față de 35,1% apelul de mediu. „În camera asta” 49,3%, peste celelalte norme (42,8%) și peste mediul standard (37,2%). Efectele sunt mici (φ în jur de 0,06–0,09).",
      status: "ține",
    },
  ],
  "spirala-tacerii": [
    {
      cite: "Noelle-Neumann, spirala tăcerii",
      n: "sondaje pe disponibilitatea de a vorbi, nu un singur experiment",
      result: "Oamenii tac mai des când cred că sunt în minoritate și că abaterea se sancționează. Efectul e moderat și depinde de cât de moralizată e tema.",
      status: "mic",
    },
  ],
  conformitate: [
    {
      cite: "Asch, Psychological Monographs, 1956",
      n: "condiția clasică 50 contra 37 de controale; monografia N=123",
      result: "Cam o treime din răspunsurile critice au fost conforme. Circa 74% s-au conformat măcar o dată, circa 26% niciodată. Controalele au greșit sub 1%. Un aliat prăbușește efectul.",
      status: "ține",
    },
  ],
  "ignoranta-pluralista": [
    {
      cite: "Prentice & Miller, JPSP, 1993, studiul 1",
      n: "N=132",
      result:
        "Confortul propriu cu băutul pe campus a fost în medie 5,33. Confortul atribuit studentului mediu, 7,04. Oamenii se credeau mai rezervați decât norma pe care o vedeau.",
      status: "ține",
    },
  ],
  autoritate: [
    {
      cite: "Milgram, J. Abnorm. Soc. Psychol., 1963",
      n: "40 în condiția devenită poster",
      result: "26 din 40, 65%, au mers la 450 V. Cifra e a unei camere cu un experimentator, nu a oricărui halat. Pe 21 de condiții, Haslam și Loughnan, 2014: 323 din 740, adică 43,6%.",
      status: "ține",
    },
  ],
  obedienta: [
    {
      cite: "Milgram, 1963; agregat Haslam & Loughnan, 2014",
      n: "40 în poster; 740 pe 21 de condiții",
      result: "65% până la 450 V în camera clasică. 43,6% pe toate condițiile publicate în agregatul lor. Predicția experților era în jur de 1%. 65% nu este omul. Este o cameră.",
      status: "ține",
    },
  ],
  scarcitate: [
    {
      cite: "Worchel, Lee & Adewole, JPSP, 1975",
      n: "evaluări de borcane cu prăjituri",
      result: "Borcanul aproape gol a făcut prăjitura mai dorită, mai ales când raritatea părea să vină din cererea altora. Un cronometru resetat nu e același studiu.",
      status: "ține",
    },
  ],
  "aversiune-pierdere": [
    {
      cite: "Kahneman, Knetsch & Thaler, căni",
      n: "piețe de laborator cu obiecte reale",
      result: "Prețul cerut ca să vinzi a stat peste prețul oferit ca să cumperi. Meta-analizele găsesc coeficientul mai mic la bunuri de schimb și mai mare la obiecte legate de identitate. Nu există lambda universal 2.",
      status: "ține",
    },
  ],
  prospect: [
    {
      cite: "Tversky & Kahneman, Science, 1981",
      n: "problema asiatică a bolii, aceeași aritmetică, două rame",
      result: "În rama de câștig, 72% au ales salvarea sigură a 200 din 600. În rama de pierdere, 78% au ales varianta riscantă echivalentă. Numerele sunt aceleași. Preferința se inversează.",
      status: "ține",
    },
  ],
  "identitate-sociala": [
    {
      cite: "Tajfel, grupul minimal, 1971",
      n: "grupuri făcute printr-o etichetă, fără istorie și fără câștig personal",
      result: "Au favorizat propriul grup la împărțirea punctelor. Favoritismul intern e mai robust decât ura explicită. Un scop care nu poate fi atins decât împreună o reduce.",
      status: "ține",
    },
  ],
  "ratiune-identitara": [
    {
      cite: "Kahan, Peters, Dawson & Slovic, Behavioural Public Policy, 2017",
      n: "aceeași matematică, o dată pe o cremă, o dată pe controlul armelor",
      result: "Cei mai numerici au fost mai exacți pe tema neutră și mai polarizați pe tema identitară. Numărul nu te apără când rezultatul îți lovește tabăra.",
      status: "ține",
    },
  ],
  "fundamente-morale": [
    {
      cite: "Haidt, Koller & Dias, dumbfounding; Moral Foundations Questionnaire",
      n: "demonstrații și chestionar, nu un efect cu un singur d",
      result: "Condamnare imediată, apoi incapacitate de a explica, pe scenarii inofensive dar dezgustătoare. Diferențele de grup pe chestionar s-au replicat parțial și au fost criticate structural.",
      status: "mic",
    },
  ],
  "gol-curiozitate": [
    {
      cite: "Kang et al., Psychological Science, 2009",
      n: "oameni care plătesc timp sau jetoane ca să închidă un gol",
      result: "Caudatul anticipează răspunsul. „Doare” nu a fost măsurat. N-ul exact nu e rescris aici, ca să nu fie inventat.",
      status: "ține",
    },
  ],
  zeigarnik: [
    {
      cite: "Zeigarnik, 1927",
      n: "sarcini întrerupte; replicări neregulate",
      result: "Sarcinile neterminate au fost ținute minte mai bine când scopul conta. Badge-ul e o ipoteză bună, nu o garanție că punctul roșu te aduce înapoi.",
      status: "contestat",
    },
  ],
  "adevar-iluzoriu": [
    {
      cite: "Hasher, Goldstein & Toppino, 1977; Fazio et al., 2015",
      n: "zeci de replicări, inclusiv pe enunțuri false cunoscute",
      result: "Repetiția urcă judecata de adevăr. Eticheta de fals ajută doar dacă e procesată. Altfel, fluența poate câștiga în fața ei.",
      status: "ține",
    },
  ],
  "memorie-falsa": [
    {
      cite: "Loftus & Palmer, 1974, exp. 2",
      n: "150 de studenți, câte 50; retest la o săptămână",
      result: "Același film. Smashed 40,8 mph, contacted 31,8. Cioburi care nu erau în film: 16/50 după smashed, 7/50 după hit, 6/50 fără întrebare de viteză.",
      status: "ține",
    },
  ],
  "influenta-continua": [
    {
      cite: "Johnson & Seifert, 1994; sinteze Lewandowsky",
      n: "corecturi care lasă o gaură cauzală",
      result: "Retragerea faptului nu șterge influența dacă nu pui o cauză alternativă. Repetiția corecturii ajută mai puțin decât o poveste de înlocuire.",
      status: "ține",
    },
  ],
  "expunere-mera": [
    {
      cite: "Zajonc, 1968, și replicările de simplă expunere",
      n: "efecte mici spre moderate, mai tari la stimuli slabi la început",
      result: "Repetiția crește plăcerea față de un stimul neutru. Nu transformă un dușman în prieten prin simpla apariție.",
      status: "ține",
    },
  ],
  incadrare: [
    {
      cite: "Tversky & Kahneman, Science, 1981",
      n: "aceleași 600 de vieți, două propoziții",
      result: "Rama de câștig: 72% aleg salvarea sigură. Rama de pierdere: 78% aleg riscul echivalent. Levin și colegii au separat rama de risc, de atribut și de scop.",
      status: "ține",
    },
  ],
  ancorare: [
    {
      cite: "Tversky & Kahneman, Science, 1974",
      n: "roata norocului și procentul țărilor africane în ONU",
      result: "O ancoră arbitrară mută estimarea. Expertiza o micșorează. Nu o șterge. Nu pun aici medianele din memorie, ca să nu le încurc.",
      status: "ține",
    },
  ],
  "meniu-algoritmic": [
    {
      cite: "Nu există un N doctoral pentru „feed-ul e o alegere deja făcută”",
      n: "cadru, nu un experiment unic",
      result: "Meniul e deja o selecție. Libet nu dovedește că agentul nu există. Nu confund degetul cu raftul și nu inventez un procent de opțiuni ascunse.",
      status: "mic",
    },
  ],
  "arhitectura-alegerii": [
    {
      cite: "Thaler & Sunstein; meta-analize de nudge",
      n: "implicitul la pensii și la donarea de organe, plus meta-analize",
      result: "Implicitul schimbă participarea mult când ieșirea rămâne deschisă. Efectele medii sunt reale și adesea mici, mai mari pentru implicite decât pentru predici. Succesurile se publică mai des.",
      status: "ține",
    },
  ],
  streak: [
    {
      cite: "Nu există un experiment doctoral pe flacăra de pe ecran",
      n: "mecanism împrumutat: aversiunea la pierdere",
      result: "Pierderea seriei doare prin pierdere, nu printr-o lege proprie a numărului. Cifra poate înlocui obiceiul pe care îl măsura.",
      status: "mic",
    },
  ],
  "scroll-infinit": [
    {
      cite: "Nu pun un procent de sesiune",
      n: "nu e în dosar",
      result: "Costul scufundat și bucla deschisă sunt ipoteze. Procentul „nu mă pot opri” pe un flux nu e măsurat aici, așa că nu îl inventez.",
      status: "mic",
    },
  ],
  reciprocitate: [
    {
      cite: "Regan, 1971",
      n: "o cola nesolicitată, apoi bilete de tombolă",
      result: "Cadoul a dublat cumpărarea față de condiția fără cadou și a ținut și când oamenii nu-l plăceau pe vânzător. Un cadou vizibil ca truc slăbește efectul.",
      status: "ține",
    },
  ],
  simpatie: [
    {
      cite: "Literatura de atractivitate și asemănare",
      n: "efecte replicate, fără un procent unic cinstit",
      result: "Spunem da mai des celor care ne plac, ne seamănă sau ne complimentează. Dincolo de un punct, complimentul se citește ca lingușeală și se întoarce.",
      status: "ține",
    },
  ],
  reactanta: [
    {
      cite: "Brehm, A Theory of Psychological Reactance, 1966",
      n: "replicată în sănătate și în persuasiune, fără un singur d canonic",
      result: "O libertate importantă, luată pe un ton care controlează, crește dorința pentru lucrul interzis. Limita explicată și aleasă produce mai puțină reactanță.",
      status: "ține",
    },
  ],
  "transport-narativ": [
    {
      cite: "Green & Brock, 2000, și studiile de educație prin divertisment",
      n: "scale de transport, nu un singur procent de convertire",
      result: "Transportul prezice schimbarea de atitudine independent de cât de plăcută a fost povestea. O ficțiune părtinitoare poate muta o normă la fel de bine ca una cinstită.",
      status: "ține",
    },
  ],
  "ruta-periferica": [
    {
      cite: "Petty & Cacioppo, Communication and Persuasion, 1986",
      n: "cadrul cel mai testat în persuasiune",
      result: "Când subiectul te privește și ai timp, argumentul contează. Când nu, câștigă indiciul: sursă, lungime, număr. Cadrul nu spune că argumentul bun e inutil.",
      status: "ține",
    },
  ],
  inoculare: [
    {
      cite: "McGuire, anii 1960; jocurile de prebunking",
      n: "efecte mici-moderate pe recunoașterea tehnicii",
      result: "Amenințarea slabă plus refutația reduc prinderea unui atac ulterior. Efectul se stinge dacă nu e repetat. Nu e imunitate și nu mută o identitate.",
      status: "ține",
    },
  ],
  spectator: [
    {
      cite: "Darley & Latané, JPSP, 1968",
      n: "72 studenți, 70 analizați; grupuri de 13, 26 și 13",
      result:
        "Când credeau că sunt singuri, 85% au anunțat criza înainte să se termine. Cu încă patru martori, 31%. Timpul mediu: 52 de secunde față de 166. E un laborator cu voci înregistrate, nu o stradă.",
      status: "ține",
    },
  ],
  "intentii-implementare": [
    {
      cite: "Gollwitzer & Sheeran, 2006",
      n: "94 de teste, 8.461 de participanți",
      result:
        "Planul „dacă apare Y, fac X” a ajutat atingerea scopului, d = 0,65, interval 0,60–0,70. Nu înlocuiește un scop pe care omul nu îl are.",
      status: "ține",
    },
  ],
  "stiri-false": [
    {
      cite: "Vosoughi, Roy & Aral, Science, 2018",
      n: "circa 126.000 de cascade, circa 3 milioane de oameni, peste 4,5 milioane de distribuiri",
      result:
        "Falsul a mers mai departe, mai repede și mai adânc decât adevărul. Un tweet fals a fost cu circa 70% mai probabil să fie redistribuit. Studiul nu arată că noutatea e cauza.",
      status: "ține",
    },
  ],
  "mobilizare-fata": [
    {
      cite: "Gerber & Green, APSR, 2000",
      n: "29.380 de alegători înregistrați, New Haven, 1998",
      result:
        "Contactul personal la ușă a urcat prezența la vot cu 8,7 puncte procentuale printre cei contactați, eroare standard 2,6. Apelul telefonic nu a avut efect măsurabil. Poșta a mișcat puțin.",
      status: "ține",
    },
  ],
  rpe: [
    {
      cite: "Schultz, Dayan & Montague, Science, 1997",
      n: "neuroni dopaminergici la maimuțe, nu un eșantion de oameni",
      result:
        "Neuronii răspund la recompensa neașteptată, tac când recompensa prezisă vine, și scad sub linie când recompensa promisă lipsește. E o sinteză de fiziologie, nu un procent de comportament uman.",
      status: "ține",
    },
  ],
  "sisteme-duale": [
    {
      cite: "Frederick, Journal of Economic Perspectives, 2005",
      n: "3.428 de răspunsuri, 35 de studii",
      result:
        "Media la testul de reflecție a fost 1,24 din 3. 33% au greșit toate cele trei probleme. 17% le-au nimerit pe toate. Răspunsul rapid „10 cenți” e greșit. Testul măsoară oprirea, nu un al doilea creier.",
      status: "ține",
    },
  ],
  confirmare: [
    {
      cite: "Lord, Ross & Lepper, JPSP, 1979",
      n: "151 chestionați, 48 în experiment: 24 pentru pedeapsa cu moartea, 24 contra",
      result:
        "Aceleași două studii au fost judecate mai convingătoare de tabăra pe care o confirmau. După dovezi amestecate, părerile s-au depărtat, nu s-au apropiat.",
      status: "ține",
    },
  ],
  disponibilitate: [
    {
      cite: "Tversky & Kahneman, Cognitive Psychology, 1973, studiul 3",
      n: "N=152",
      result:
        "105 au judecat că litera stă mai des pe primul loc decât pe al treilea. În text, cele cinci litere testate stau cam de două ori mai des pe locul al treilea. Ce vine ușor în minte pare mai frecvent.",
      status: "ține",
    },
    {
      cite: "Lichtenstein, Slovic, Fischhoff, Layman & Combs, 1978",
      n: "5 experimente, 660 de adulți",
      result:
        "Oamenii au supraestimat morțile rare și le-au subestimat pe cele frecvente. Cauzele vii în minte au părut mai dese. Instrucțiunea de a corecta biasul nu l-a scos.",
      status: "ține",
    },
  ],
  atribuire: [
    {
      cite: "Jones & Harris, JESP, 1967, experimentul 1",
      n: "N=51",
      result:
        "Pe o scală de la 10 la 70, eseul pro-Castro scris la alegere a fost citit ca atitudine 59,62. Același sens, impus de profesor, a rămas la 44,10. Constrângerea a mutat cifra. Nu a șters-o.",
      status: "ține",
    },
  ],
  "contagiune-complexa": [
    {
      cite: "Centola, Science, 2010",
      n: "1.528 de participanți, șase perechi de rețele",
      result:
        "Înscrierea la un forum de sănătate a ajuns în medie la 53,8% în rețelele grupate și la 38,3% în cele aleatorii. Comportamentul a cerut mai multe surse. Nu s-a răspândit ca un zvon cu o singură atingere.",
      status: "ține",
    },
  ],
  "dezvoltare-adolescent": [
    {
      cite: "Gardner & Steinberg, Developmental Psychology, 2005",
      n: "N=306: 106 adolescenți, 105 tineri, 95 adulți",
      result:
        "Cu doi semeni în cameră, oamenii au luat mai multe riscuri decât singuri. Diferența a fost mai mare la adolescenți și la tineri decât la adulți. E un joc de condus, nu o stradă.",
      status: "ține",
    },
  ],
  plictiseala: [
    {
      cite: "Ward, Duke, Gneezy & Bos, 2017; Ruiz Pardo & Minda, 2022",
      n: "520 în primul experiment Ward; replicarea a recrutat 453",
      result:
        "În 2017, telefonul pe birou, stins, a coborât scorul la memoria de lucru față de telefonul din altă cameră. Replicarea preregistrată din 2022 nu a găsit efectul. Nu trata prezența telefonului ca pe o lege.",
      status: "contestat",
    },
  ],
  "reziduu-atentie": [
    {
      cite: "Leroy, OBHDP, 2009",
      n: "84 în primul experiment, 78 în al doilea",
      result:
        "După o sarcină neterminată, cuvintele ei au rămas mai active în minte la trecerea pe sarcina următoare. Comutarea nu e gratis. Cât costă o notificare reală, în muncă reală, studiul nu măsoară.",
      status: "ține",
    },
  ],
  fomo: [
    {
      cite: "Przybylski, Murayama, DeHaan & Gladwell, 2013",
      n: "1.013 în studiul scalei; 2.079 adulți din Marea Britanie în studiul 2",
      result:
        "Scala de frică de a rămâne pe dinafară s-a legat de o stare mai proastă și de o satisfacție mai mică cu viața. Legătura e corelațională. Nu spune că telefonul a cauzat starea.",
      status: "ține",
    },
  ],
  "marker-somatic": [
    {
      cite: "Bechara, Damasio, Damasio & Anderson, Cognition, 1994",
      n: "7 pacienți cu leziune ventromedială, 44 de controale sănătoase",
      result:
        "Controalele au tras mai mult din pachetele care câștigă pe termen lung. Pacienții au tras mai mult din pachetele cu câștig mare și pierdere și mai mare. E un eșantion mic, de leziune, nu o regulă pentru orice decizie.",
      status: "ține",
    },
  ],
  "creier-politic": [
    {
      cite: "Westen, Blagov, Harenski, Kilts & Hamann, JOCN, 2006",
      n: "n=30: 15 democrați și 15 republicani, bărbați dreptaci",
      result:
        "Când informația lovea propriul candidat, s-au aprins zone de emoție și de conflict, nu zonele de raționament rece. E imagistică pe 30 de oameni, în 2004, nu un recensământ.",
      status: "mic",
    },
  ],
  "canvass-adanc": [
    {
      cite: "Broockman & Kalla, Science, 2016",
      n: "56 de oameni la ușă, 501 alegători, Florida de Sud",
      result:
        "O conversație de circa 10 minute a urcat termometrul de sentiment față de persoanele trans cu circa 10 puncte. Efectul a ținut cel puțin 3 luni. Nu a contat dacă omul de la ușă era sau nu din grup.",
      status: "ține",
    },
  ],
  "model-euristic": [
    {
      cite: "Chaiken, JPSP, 1980",
      n: "experimentul 1 a pornit de la 207 studenți; experimentul 2, 80",
      result:
        "La implicare înaltă, mai multe argumente au mutat opinia, iar plăcerea vorbitorului nu. La implicare joasă, plăcerea a mutat, numărul de argumente nu. Schimbarea pe conținut a ținut mai mult.",
      status: "ține",
    },
  ],
  "contagiune-experiment": [
    {
      cite: "Kramer, Guillory & Hancock, PNAS, 2014",
      n: "N=689.003",
      result:
        "Când postările pozitive au fost reduse, cuvintele pozitive au scăzut cu 0,1 puncte procentuale, d=0,02. Efectele încrucișate au fost și mai mici, până la d=0,001. Direcția există. Pe un om, nu se simte. Consimțământul a lipsit.",
      status: "mic",
    },
  ],
  "heuristica-afect": [
    {
      cite: "Finucane, Alhakami, Slovic & Johnson, 2000, studiul 1",
      n: "N=54",
      result:
        "Pe 23 de activități, riscul și beneficiul judecate au mers invers: corelație −0,80 sub presiune de timp și −0,75 fără presiune. Ce e plăcut pare mai puțin riscant. Eșantionul e mic, de studenți.",
      status: "ține",
    },
  ],
  "reglare-emotie": [
    {
      cite: "Gross, JPSP, 1998",
      n: "N=120, câte 40 pe condiție",
      result:
        "Reevaluarea a scăzut dezgustul simțit. Suprimarea feței a scăzut expresia, dar nu dezgustul, și a urcat activarea simpatică. Fața liniștită nu e același lucru cu emoția stinsă.",
      status: "ține",
    },
  ],
  reconsolidare: [
    {
      cite: "Nader, Schafe & LeDoux, Nature, 2000",
      n: "șobolani, frică de un sunet, nu un eșantion de oameni",
      result:
        "După ce amintirea a fost redeschisă, blocarea sintezei de proteine în amigdală a șters frica la testul următor. Fără redeschidere, același tratament a lăsat frica intactă. Nu e un ștergător clinic.",
      status: "ține",
    },
  ],
  frictiune: [
    {
      cite: "Johnson & Goldstein, Science, 2003",
      n: "161 în experimentul online; registre din țări europene",
      result:
        "Cu acord implicit, 42% au acceptat să fie donatori. Cu refuz implicit, 82%. În țările cu consimțământ presupus, ratele au fost aproape de 100%. Un clic schimba alegerea. Implicitul a mutat-o oricum.",
      status: "ține",
    },
  ],
  sociometru: [
    {
      cite: "Williams, Cheung & Choi, JPSP, 2000, studiul 1",
      n: "1.486 de participanți din 62 de țări",
      result:
        "Într-un joc online cu doi jucători fictivi, cu cât omul primea mai rar mingea, cu atât raporta stare mai proastă, mai puțin control și mai puțină apartenență. Excluderea scurtă se simte. Studiul nu măsoară like-ul zilnic.",
      status: "ține",
    },
  ],
  "comparatie-sociala": [
    {
      cite: "Orben & Przybylski, Nature Human Behaviour, 2019",
      n: "355.358 de adolescenți, trei seturi de date",
      result:
        "Legătura dintre folosirea tehnologiei și starea de bine a fost negativă și mică: cel mult 0,4% din variația stării. Comparația de pe ecran poate ustura local. Nu explică, singură, starea unei generații.",
      status: "mic",
    },
  ],
  prebunking: [
    {
      cite: "van der Linden și colegii, prebunking",
      n: "jocuri și clipuri scurte pe tehnici, nu pe o minciună anume",
      result: "Recunoașterea tehnicii (emoție, polarizare, fals expert) ține zile sau săptămâni în studii. Nu oprește un om deja hotărât.",
      status: "ține",
    },
  ],
};
