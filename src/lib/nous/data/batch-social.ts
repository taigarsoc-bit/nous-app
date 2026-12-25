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

export const batchSocial: Entry[] = [
  study({
    id: "protocol-nocebo",
    node: "ins",
    title: "Placebo-ul a adus aproape aceleași simptome ca statina",
    kicker: "Wood et al., NEJM, 2020",
    summary:
      "60 de pacienți care opriseră statina din cauza efectelor adverse au luat, pe rând, atorvastatină 20 mg, placebo și nicio pastilă. Media simptomelor a fost 8,0 fără pastilă, 15,4 la placebo și 16,3 la statină. Placebo-ul și statina nu s-au despărțit.",
    mechanism:
      "Așteptarea unui rău poate urca simptomul raportat, chiar când pastila e inertă. Asta nu înseamnă că statina nu are niciun efect advers. În acest eșantion, povara de simptome de pe statină a fost aproape aceeași cu cea de pe placebo. Diferența clară a fost între a lua o pastilă și a nu lua nimic.",
    substrate:
      "Nu e un scaner. Este un scor zilnic de la 0 la 100, pe luni cu pastilă, cu placebo sau fără pastilă. Simptomul raportat nu e o leziune musculară măsurată.",
    evidence: "New England Journal of Medicine, 2020, 383:2182–2184. 60 de pacienți randomizați, 49 au terminat cele 12 luni. Raportul nocebo original a fost 2,2, cu interval de la −62,3 la 66,7. Analiza pe date reunite a dat 0,90. Fără pastilă: 8,0, interval 4,7–11,3. Placebo: 15,4, interval 12,1–18,7, p < 0,001 față de lunile fără pastilă. Statină: 16,3, interval 13,0–19,6, p < 0,001 față de fără pastilă și p = 0,39 față de placebo. Autorii scriu că 90% din povara de simptome de pe statină a apărut și pe placebo. După șase luni, 30 din 60, adică 50%, reîncepuseră statina. Alt grup a încercat din nou, în 2021, cu 200 de oameni, dintre care 151 analizați: durerile musculare au fost la fel pe statină și pe placebo. În 19 studii cu 123.940 de oameni, adunate în 2022, dureri sau slăbiciune musculară au raportat 27,1% cu statină și 26,6% cu placebo. La unii, efectul advers e totuși real: într-un studiu din 2016, 42,6% din 491 de pacienți care nu suportau statina au avut simptome musculare pe statină, dar nu pe placebo. Comparația cu lunile fără nicio pastilă stă doar pe studiul din 2020.",
    signature: "„Pastila îmi face rău”, spus după o lună de placebo, cu același scor ca pe medicament.",
    recognize: "Dacă simptomul urcă și pe o pastilă inertă, nu poți pune tot răul pe moleculă. Compară cu lunile fără pastilă.",
    design: "Separă medicamentul, placebo-ul și lipsa tratamentului. Nu interpreta un simptom nou doar din prospect.",
    refuse: "Nu spune pacientului că simptomul e inventat, și nu opri un tratament doar pe baza fricii de prospect.",
    limits:
      "Sunt 60 de oameni care deja opriseră statina. Scorul e subiectiv. Studiul nu spune că statina nu produce niciodată efecte adverse. Spune că, aici, placebo-ul a acoperit aproape toată povara raportată pe statină.",
    tags: ["nocebo", "wood", "statina", "placebo", "2020", "nejm"],
    related: ["protocol-placebo", "interoceptie", "protocol-schachter"],
    protocols: [
      {
        cite: "Wood et al., NEJM, 2020",
        n: "60 randomizați; 49 au terminat cele 12 luni",
        result:
          "Simptome: 8,0 fără pastilă, 15,4 la placebo, 16,3 la statină. Placebo față de statină, p = 0,39. Raport nocebo pe date reunite: 0,90. 30 din 60 au reînceput statina după șase luni.",
        status: "ține",
      },
    ],
  }),
  study({
    id: "protocol-stereotip",
    node: "dmn",
    title: "Când testul e despre abilitate, scorul poate cădea",
    kicker: "Steele & Aronson, JPSP, 1995 · Flore & Wicherts, 2015",
    summary:
      "La Stanford, studenții negri au rezolvat mai puțin când testul verbal era prezentat ca măsură a abilității. În studiul 2, 40 de studente, interacțiunea rasă × descriere a testului a fost F(1, 35) = 8,07. Pe fete sub 18 ani, meta-analiza a găsit g = −0,22, apoi un efect corectat de −0,07, care nu s-a mai despărțit de zero.",
    mechanism:
      "Amenințarea de stereotip nu cere ca omul să creadă stereotipul. Ajunge să știe că poate fi judecat prin el. Când testul e despre abilitate, sau când i se cere să-și noteze rasa, performanța poate scădea. Asta e o situație de laborator, nu o explicație a întregii diferențe de scoruri.",
    substrate:
      "Nu e un scaner. Este un test verbal greu, cu SAT-ul ca covariată. Scorul ajustat nu e o măsură a valorii studentului.",
    evidence:
      "Steele și Aronson, Journal of Personality and Social Psychology, 1995, 69:797–811. Studiul 1: 117 recrutați, 114 analizați. Studenții negri din condiția diagnostică au ieșit sub cei din condiția nediagnostică, t(107) = 2,88, p < 0,01, și sub albii din condiția diagnostică, t(107) = 2,64, p < 0,01. Interacțiunea pe tot designul nu a atins pragul, p < 0,19. Acuratețea medie ajustată a negrilor din condiția diagnostică a fost 0,420. Studiul 2: 20 de studente negre și 20 albe, câte 10 pe condiție. Negrii din condiția diagnostică au terminat în medie 12,38 itemi, față de 18,53, 20,93 și 21,45 în celelalte celule. Studiul 4: câte 11 pe condiție. Doar notarea rasei, pe un test nediagnostic, a coborât performanța: interacțiune F(1, 39) = 7,82, p < 0,01. Negrii cu rasă notată au terminat 11,58 itemi, albii 20,15. Fără notarea rasei: 15,32 și 13,03. Flore și Wicherts, Journal of School Psychology, 2015, 53:25–44: 26 de lucrări, 47 de mărimi, 3.760 de fete. g = −0,22, interval −0,34 până la −0,10. După trim-and-fill, g = −0,07, p = 0,27. Pe eșantioane de cel puțin 60: g = −0,13, p = 0,10, k = 23.",
    signature: "„Testul ăsta îmi măsoară grupul”, spus înainte de primul item.",
    recognize: "Dacă scorul cade doar când sarcina e prezentată ca verdict despre grup, uită-te la instrucțiune, nu doar la pregătire.",
    design: "Spune ce măsoară testul, fără să lipești un stereotip pe candidat. Nu folosi notarea rasei ca ritual înainte de probă.",
    refuse: "Nu explica un scor mic doar prin amenințarea de stereotip, și nu induce amenințarea ca să demonstrezi teoria.",
    limits:
      "Studiile din 1995 sunt pe studenți de la Stanford, cu celule mici. Studiul 1 nu a avut o interacțiune clară pe tot designul. Meta-analiza din 2015 e pe fete și matematică, nu pe același test verbal. După corecția de publicare, media nu mai e distinctă de zero.",
    tags: ["stereotip", "stereotype", "threat", "steele", "aronson", "amenintare", "1995"],
    related: ["identitate-sociala", "protocol-pygmalion", "protocol-mindset"],
    protocols: [
      {
        cite: "Steele & Aronson, JPSP, 1995, studiul 2",
        n: "40 de studente, câte 10 pe condiție",
        result:
          "Interacțiune rasă × descriere: F(1, 35) = 8,07, p < 0,01. Negrii din condiția diagnostică au terminat 12,38 itemi, față de 18,53, 20,93 și 21,45.",
        status: "ține",
      },
      {
        cite: "Steele & Aronson, JPSP, 1995, studiul 4",
        n: "câte 11 pe condiție, după înlocuiri",
        result:
          "Notarea rasei, pe test nediagnostic: interacțiune F(1, 39) = 7,82, p < 0,01. Itemi terminați: 11,58 la negrii cu rasă notată, 20,15 la albii din aceeași condiție.",
        status: "ține",
      },
      {
        cite: "Flore & Wicherts, J. Sch. Psychol., 2015",
        n: "47 de mărimi, 3.760 de fete",
        result:
          "g = −0,22. După trim-and-fill, g = −0,07, p = 0,27. Pe eșantioane de cel puțin 60, g = −0,13, nesemnificativ.",
        status: "contestat",
      },
    ],
  }),
  study({
    id: "protocol-contact",
    node: "dmn",
    title: "Contactul scade prejudecata, în medie, puțin",
    kicker: "Allport, prin Pettigrew & Tropp, 2006",
    summary:
      "Pe 713 eșantioane din 515 studii, 250.089 de oameni, contactul dintre grupuri s-a legat de mai puțină prejudecată. Media pe eșantioane, cu efecte aleatoare, a fost r = −0,210. 94% din eșantioane au arătat o legătură inversă.",
    mechanism:
      "Allport a cerut statut egal, scop comun, cooperare și sprijinul autorității. Pettigrew și Tropp au tratat aceste condiții ca pe un pachet. Programele construite să le apropie au avut o medie mai mare, r = −0,287. Contactul fără acest pachet tot s-a legat de mai puțină prejudecată, r = −0,204. Condițiile ajută. Nu sunt obligatorii în aceste date.",
    substrate:
      "Nu e un circuit. Este o corelație între contactul raportat sau provocat și un scor de prejudecată. Apropierea de cartier, fără contact real, a fost exclusă din sinteză.",
    evidence:
      "Journal of Personality and Social Psychology, 2006, 90:751–783. 515 studii, 713 eșantioane independente, 1.383 de teste, 38 de țări. Media aleatoare pe eșantioane: r = −0,210, limite −0,22 și −0,20. Fără posibilitatea de a alege contactul: r = −0,280, 116 eșantioane, 15.133 de oameni. Programe structurate după condițiile lui Allport: 134 de eșantioane, 10.400 de oameni, r = −0,287. Fără program: 562 de eșantioane, r = −0,204. Pe 77 de eșantioane cu măsuri și controale riguroase, r = −0,323, față de −0,202 la rest. Pe cele 134 de programe, scopul comun, cooperarea și statutul egal nu au ieșit predictori independenți. 51% din eșantioane au vizat grupuri rasiale sau etnice. Statele Unite au dat 71% din studii. Experimentele adevărate au fost 5%.",
    signature: "„I-am pus în aceeași sală, deci prejudecata scade.” Sala nu e contactul măsurat aici.",
    recognize: "Întreabă dacă oamenii chiar au interacționat, și dacă prejudecata s-a mutat dincolo de persoana întâlnită.",
    design: "Contact real, nu doar amestec. Un scop comun ajută, dar datele nu cer tot pachetul lui Allport ca să apară o scădere.",
    refuse: "Nu forța un contact umilitor și nu numi proximitatea o dovadă că prejudecata a scăzut.",
    limits:
      "Media r = −0,21 e mică spre medie. Multe studii sunt sondaje. Cauzalitatea e mai curată unde omul nu și-a ales contactul. Cartea lui Allport din 1954 nu e un experiment cu N. Cifrele de aici sunt din meta-analiză.",
    tags: ["contact", "allport", "pettigrew", "tropp", "prejudecata", "2006"],
    related: ["identitate-sociala", "protocol-sherif", "conformitate"],
    protocols: [
      {
        cite: "Allport, The Nature of Prejudice, 1954, prin Pettigrew & Tropp",
        n: "nu e un experiment cu N citit aici. carte, nu un studiu",
        result:
          "Condițiile reținute de meta-analiză: statut egal, scop comun, cooperare, sprijinul autorității. Autorii le tratează ca pachet, nu ca patru comutatoare separate.",
        status: "contestat",
      },
      {
        cite: "Pettigrew & Tropp, JPSP, 2006",
        n: "713 eșantioane, 515 studii, 250.089 de oameni",
        result:
          "r mediu pe eșantioane: −0,210. 94% din eșantioane, legătură inversă. Programele structurate: −0,287. Fără program: −0,204.",
        status: "ține",
      },
    ],
  }),
  study({
    id: "protocol-mbti",
    node: "pfc",
    title: "Tipul MBTI se poate schimba în cinci săptămâni",
    kicker: "Pittenger, 1993, o critică · McCrae & Costa, Journal of Personality, 1989",
    summary:
      "MBTI pune omul într-unul din 16 tipuri și spune că tipul rămâne. Pittenger relatează că, la un retest scurt, chiar de 5 săptămâni, până la 50% dintre oameni primesc alt tip. Alt studiu, pe 468 de oameni, n-a găsit tipuri separate, ci patru însușiri pe care le avem mai mult sau mai puțin. Despre cât de bine măsoară testul, studiile se contrazic.",
    mechanism:
      "Scorul e tăiat la un prag. Doi oameni apropiați pot primi litere diferite. Dacă tipul sare la retest, eticheta nu e o trăsătură stabilă. Legătura cu meseria, în cifrele relatate de Pittenger, seamănă cu distribuția pe sexe, nu cu o potrivire specială de tip.",
    substrate:
      "Nu e un circuit. Este un chestionar cu patru perechi de litere. Litera nu e o măsură a valorii omului la un post.",
    evidence:
      "Pittenger, Journal of Career Planning and Employment, 1993. Retest la circa 5 săptămâni: până la 50% clasificați în alt tip, după Howes și Carskadon, 1979, cum îi citează Pittenger. Pe scala EI, fidelitate 0,82 și abatere 25, eroarea standard relatată e circa 10,6. Sipps, Alexander și Friedt, Educational and Psychological Measurement, 1985 (am citit rezumatul): la 1.291 de oameni, întrebările s-au strâns în șase grupe, iar patru semănau cu scalele testului. Sprijinul pentru întrebări a ieșit slab; după Pittenger, 83% din diferențe au rămas neexplicate de MBTI. McCrae și Costa, Journal of Personality, 1989 (am citit rezumatul): la 267 de bărbați și 201 femei n-au găsit tipuri separate, ci patru însușiri destul de independente. Alții apără testul: Thompson și Borrello, Educational and Psychological Measurement, 1986, pe 359 de studenți, i-au regăsit structura, iar Carlson, Journal of Personality Assessment, 1985, a strâns vreo 24 de studii, în general favorabile (am citit rezumatele). ESTJ în învățământ: 12%, ca în populația generală. Tipurile din nursing corelează 0,91 cu femeile în general și 0,21 cu bărbații. Tipurile din management corelează 0,92 cu bărbații. Pittenger notează că Institutul de Cercetare al Armatei a recomandat să nu se folosească instrumentul la consilierea de carieră.",
    signature: "„Sunt INTJ, deci nu pot face munca asta.” Litera a venit dintr-un test care, la retest, poate da altă literă.",
    recognize: "Dacă o decizie de angajare stă pe patru litere, cere fidelitatea la retest și dovada că tipul prezice reușita.",
    design: "Folosește probe de lucru, nu o etichetă de tip. Nu trata litera ca pe un destin.",
    refuse: "Nu angaja, nu respinge și nu consilia pe cineva după un tip MBTI.",
    limits:
      "Pittenger e o critică, nu un experiment nou. Cifra de 50% e un maxim relatat, nu un N citit aici din articolul de retest. Nu am deschis manualul MBTI. Unele studii regăsesc cele patru scale, altele mai puțin. Critica lovește folosirea tipului ca verdict, nu orice descriere vagă de preferință.",
    tags: ["mbti", "myers", "briggs", "pittenger", "tip", "personalitate", "1993"],
    related: ["protocol-halo", "confirmare", "protocol-dunning", "personalitatea-ghicita"],
    protocols: [
      {
        cite: "Pittenger, J. Career Plan. Employ., 1993",
        n: "nu e un experiment cu N citit aici. recenzie, nu un studiu nou",
        result:
          "La retest de circa 5 săptămâni, până la 50% primesc alt tip. Fidelitate 0,82 pe EI, eroare standard circa 10,6. Consilierea de carieră pe MBTI e respinsă de autor.",
        status: "contestat",
      },
      {
        cite: "McCrae & Costa, Journal of Personality, 1989",
        n: "267 de bărbați și 201 femei",
        result:
          "Niciun sprijin pentru tipuri separate. Testul măsoară patru însușiri destul de independente. Am citit rezumatul.",
        status: "contestat",
      },
      {
        cite: "Sipps, Alexander & Friedt, Educational and Psychological Measurement, 1985",
        n: "1.291 de oameni",
        result:
          "Întrebările s-au strâns în șase grupe; patru semănau cu scalele testului. Sprijin slab pentru întrebări. Am citit rezumatul.",
        status: "contestat",
      },
    ],
  }),
  study({
    id: "protocol-canetti",
    node: "amy",
    title: "Mulțimea, la Canetti, începe la descărcare",
    kicker: "Canetti, Crowds and Power, 1960",
    summary:
      "Canetti scrie că mulțimea nu există înainte de descărcare. Atunci oamenii își lasă diferențele și se simt egali. Apoi le dă patru atribute: vrea să crească, ține la egalitate, iubește densitatea și are nevoie de o direcție.",
    mechanism:
      "Descărcarea e momentul în care rangul, averea și distanța dintre oameni cad, pentru o clipă. Egalitatea e simțită, nu câștigată. Mulțimea deschisă crește fără margine. Mulțimea închisă renunță la creștere și ține la repetare, într-un spațiu cu margine. Direcția comună ține mulțimea de la destrămare.",
    substrate:
      "Nu e un scaner și nu e un experiment. Este o descriere de carte despre corpuri apropiate, densitate și un scop comun. Canetti însuși scrie că densitatea ar putea, într-o zi, să fie măsurată. Aici nu e măsurată.",
    evidence:
      "Elias Canetti, Masse und Macht, 1960; traducerea engleză Crowds and Power. Descărcarea: înaintea ei, mulțimea nu există propriu-zis. În densitate, omul e atât de aproape de celălalt cât e de sine. Cele patru atribute, în text: mulțimea vrea mereu să crească; înăuntru egalitatea e absolută; iubește densitatea; are nevoie de o direcție. O mulțime există cât timp are un scop neatins. Cartea nu dă un eșantion și nu dă un procent.",
    signature: "„Toți suntem egali acum”, spus într-o sală densă, înainte ca oamenii să se întoarcă la casele lor.",
    recognize: "Dacă egalitatea ține doar cât timp corpurile sunt lipite și există un scop comun, ești în descrierea lui Canetti, nu într-o măsurătoare.",
    design: "Uită-te la densitate, la marginea spațiului și la scopul comun. Nu trata cartea ca pe un protocol de laborator.",
    refuse: "Nu folosi descărcarea ca rețetă de a suda o sală, și nu numi orice adunare o mulțime fără direcție.",
    limits:
      "Este un eseu, nu un studiu cu N. Nu dă un procent de oameni care se schimbă în mulțime. Nu înlocuiește fișele de contagiune, deindividualizare sau praguri, care au altă probă.",
    tags: ["canetti", "multime", "descarcare", "masa", "crowds", "1960"],
    related: ["psihologia-multimilor", "contagiune", "deindividualizare", "praguri"],
    protocols: [
      {
        cite: "Canetti, Crowds and Power, 1960",
        n: "nu e un experiment cu N citit aici. eseu, nu un studiu",
        result:
          "Descărcarea creează mulțimea: diferențele cad și oamenii se simt egali. Patru atribute: creștere, egalitate, densitate, direcție. Fără N și fără procent.",
        status: "contestat",
      },
    ],
  }),
];
