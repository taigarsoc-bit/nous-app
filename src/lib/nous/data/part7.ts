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

export const part7: Entry[] = [
  study({
    id: "protocol-sm",
    node: "amy",
    title: "Pacienta SM și panica la CO₂",
    kicker: "Feinstein, Nature Neuroscience, 2013",
    summary:
      "SM, o pacientă fără amigdală, aproape nu se sperie de pericole din afară: păianjeni, case bântuite, filme. La 35% dioxid de carbon, ea și alți doi pacienți fără amigdală au făcut atac de panică. Amigdala nu este necesară pentru frica pornită din corp, cum e sufocarea.",
    mechanism:
      "La SM, leziunea pe ambele părți, din boala Urbach-Wiethe, scoate aproape de tot frica de amenințarea din afară. Interocepția de sufocare, adică semnalul din corp că nu ai aer, rămâne, prin trunchi și insulă. De aceea „centrul fricii” nu supraviețuiește probei care separă amenințarea din afară de alarma din corp.",
    substrate:
      "SM are amigdale distruse. Comparație: 12 femei fără leziune. Toți trei pacienții au panicat la prima inhalare și la repetări.",
    evidence:
      "Feinstein, Buzza, Hurlemann și colaboratorii, 2013. Panică la toți trei pacienții. Grupul de comparație a panicat mult mai rar. Rezultatul desparte frica de stimul extern de panica internă. Altă echipă, la Viena, descrisese în 2006 un pacient de 38 de ani cu ambele amigdale calcificate de aceeași boală, care făcea totuși atacuri de panică din senin. În 2016, echipa din 2013 a dat la două dintre paciente o substanță asemănătoare adrenalinei: amândouă au devenit anxioase, iar una a avut un atac de panică întreg.",
    signature:
      "Cine îți arată un desen cu cortexul „oprit” și amigdala „pornită” nu a citit cazul SM.",
    recognize:
      "Dacă explicația nu poate spune de ce SM panică fără amigdală, este un desen, nu un mecanism.",
    design:
      "Vorbește de circuite de amenințare și de alarmă interoceptivă, separat. Nu de un comutator.",
    refuse: "Nu vinde hijack-ul ca pe o anatomie închisă.",
    limits:
      "Trei pacienți. Boala nu șterge doar amigdala. Cazul ucide teza „fără amigdală nu există frică”, nu harta completă a emoției.",
    tags: ["sm", "feinstein", "co2", "amigdala", "panica", "urbach"],
    related: ["deturnare-amigdala", "protocol-ledoux", "interoceptie"],
    protocols: [
      {
        cite: "Feinstein et al., 2013, Nat. Neurosci.",
        n: "3 pacienți Urbach-Wiethe, 12 comparații",
        result:
          "35% CO₂ a produs panică la toți trei, inclusiv la SM, care nu se teme de amenințări externe.",
        status: "ține",
      },
      {
        cite: "LeDoux, Psychology Today, 2015",
        n: "nu e un experiment cu N citit aici. retragere conceptuală",
        result:
          "Activitatea amigdalei nu înseamnă că frica este simțită. Circuitul defensiv și sentimentul nu sunt același sistem.",
        status: "ține",
      },
    ],
  }),
  study({
    id: "protocol-ledoux",
    node: "amy",
    title: "Două sisteme, nu o cale joasă de basm",
    kicker: "LeDoux & Pine, 2016 · Pessoa & Adolphs, 2010",
    summary:
      "Drumul scurt prin care un sunet ajunge direct la amigdală, zona care dă alarma, s-a văzut la șobolani. La om, Pessoa și Adolphs spun că pericolul e judecat pe multe căi, prin scoarța creierului. LeDoux însuși a despărțit reacția de apărare a corpului de sentimentul de frică.",
    mechanism:
      "În „Coming to Terms with Fear”, 2014, LeDoux cere să nu mai numim „frică” și circuitul care îngheață corpul, și experiența conștientă. LeDoux și Pine, American Journal of Psychiatry, 2016: două sisteme. Fanselow nu e de acord cu tăietura, pentru că la animal nu poți întreba ce simte. Dezbaterea e deschisă. Desenul cu cortexul stins nu e în ea.",
    substrate:
      "Nucleul lateral al amigdalei primește semnal talamic și cortical. La om, cortexul nu e ocolit ca în schema de manual.",
    evidence:
      "Pessoa și Adolphs, Nature Reviews Neuroscience, 2010: de la „low road” la „many roads”. Metafora lui Goleman rămâne pedagogie, nu circuit.",
    signature: "O săgeată roșie unică, desenată peste un creier de profil, fără citare.",
    recognize: "Dacă schema are două culori și zero lucrări, e poster.",
    design:
      "Ține separat trei lucruri: observi pericolul, corpul se pregătește, apoi apare sentimentul.",
    refuse:
      "Nu spune că omul e incapabil de gândire critică pentru că amigdala a preluat creierul.",
    limits:
      "Separarea lui LeDoux e o propunere, nu un consens. Nu o înlocui cu cealaltă caricatură.",
    tags: ["ledoux", "pine", "pessoa", "lowroad", "frica"],
    related: ["protocol-sm", "deturnare-amigdala", "salienta"],
    protocols: [
      {
        cite: "LeDoux, PNAS, 2014",
        n: "nu e un experiment cu N citit aici. sinteză de circuit",
        result:
          "„Fear conditioning” amestecă un sentiment cu un răspuns defensiv neconștient. Amigdala nu e semnătura fricii simțite.",
        status: "ține",
      },
      {
        cite: "Pessoa & Adolphs, Nat. Rev. Neurosci., 2010",
        n: "nu e un experiment cu N citit aici. review",
        result:
          "La primate, evaluarea semnificației biologice nu stă pe o singură cale subcorticală.",
        status: "ține",
      },
      {
        cite: "Fanselow & Pennington, 2018",
        n: "nu e un experiment cu N citit aici. critică",
        result:
          "Tăierea în două sisteme îngreunează cercetarea acolo unde animalul nu poate raporta sentimentul.",
        status: "contestat",
      },
    ],
  }),
  study({
    id: "protocol-brady",
    node: "amy",
    title: "Un cuvânt moral și emoțional duce o postare politică mai departe, cam cu 13%",
    kicker: "Brady, Wills, Jost, Tucker, Van Bavel, PNAS, 2017",
    summary:
      "Nu „algoritmul iubește ura”. Pe 563.312 mesaje despre arme, căsătorie și climă, un cuvânt care e și moral, și emoțional a urcat retweet-ul cu circa 19–20%. Pe toate studiile adunate până în 2025, plusul a ieșit mai mic: 13%. Efectul e mai tare în interiorul taberei decât între tabere.",
    mechanism:
      "Limbajul doar moral sau doar emoțional nu a prezis la fel de stabil. Combinația da. Contagiunea morală e mărginită de grup: îți inflamează pe ai tăi mai mult decât îi convertește pe ceilalți.",
    substrate:
      "Nu e o măsurătoare de amigdală. Este difuzie de text. Legătura cu saliența e o inferență, nu un fMRI al celor 563 de mii.",
    evidence:
      "Pe 563.312 mesaje, media pe trei teme este IRR 1,20, circa 20%. Studiul 1, arme, n = 102.328: IRR 1,19, p < 0,001, interval 1,14–1,23, circa 19%. Studiul 2, căsătorie, n = 47.373: IRR 1,17, circa 17%. Studiul 3, climă, n = 413.611: IRR 1,24, circa 24%.",
    signature: "O propoziție cu „trădare”, „copii” și „ascuns” călătorește fără o cifră.",
    recognize:
      "Numără cuvintele care judecă și dor. Dacă sunt și una, și alta, ai combustibilul măsurat, nu o conspirație necesară.",
    design:
      "Scoate adjectivul moral din titlu dacă vrei ca propoziția să fie judecată, nu transportată.",
    refuse: "Nu adăuga cuvinte moral-emoționale ca să cumperi difuzia.",
    limits:
      "Mesaje politice, pe rețele. Sinteza din 2025 a coborât cifra de la 20% la 13%, iar o parte dintre autori sunt aceiași. E pe distribuit, nu pe schimbarea unei credințe și nici pe cumpărat: la un magazin, furia aduce ochi, nu clienți.",
    tags: ["brady", "pnas", "moral", "retweet", "contagiune", "20"],
    related: ["negativitate", "grandstanding", "deturnare-amigdala"],
    protocols: [
      {
        cite: "Brady et al., PNAS, 2017",
        n: "563.312 comunicări",
        result:
          "Media pe trei teme: IRR 1,20, circa 20% în plus la retweet. Pe arme, studiul 1, n = 102.328: IRR 1,19, circa 19%. Pe căsătorie, n = 47.373: IRR 1,17. Pe climă, n = 413.611: IRR 1,24. Mai puternic în interiorul rețelei ideologice.",
        status: "ține",
      },
    ],
  }),
  study({
    id: "protocol-orben",
    node: "pfc",
    title: "Ecranul explică cel mult 0,4%",
    kicker: "Orben & Przybylski, Nature Human Behaviour, 2019",
    summary:
      "Pe 355.358 de adolescenți, asocierea dintre tehnologia digitală și bunăstare este negativă și mică. Explică cel mult 0,4% din variație. Bullying-ul și somnul sunt în alt ordin de mărime.",
    mechanism:
      "Specification curve analysis: aceleași date, sute de feluri legitime de a le tăia. Curba arată de ce lucrările se contrazic. Când lași analistul să aleagă tăietura, poate ieși o poveste. Când le arăți pe toate, efectul stă lângă zero.",
    substrate:
      "Nu e un creier. Sunt trei cohorturi: Monitoring the Future, Youth Risk Behavior, Millennium Cohort, 2007–2016.",
    evidence:
      "Autorii scriu că efectul e prea mic ca să justifice, singur, o schimbare de politică. Ochelarii corectori aveau o asociere mai rea. Marijuana de circa 2,7 ori, bullying-ul de circa 4,3 ori, față de ecran, în comunicarea lor.",
    signature: "Un grafic cu o singură specificație, aleasă după ce a ieșit alarma.",
    recognize: "Cere intervalul peste toate specificațiile, nu coeficientul din titlu.",
    design:
      "Dacă vrei bunăstarea unui adolescent, măsoară somnul, micul dejun, bullying-ul și relațiile înainte să măsori orele.",
    refuse:
      "Nu transforma 0,4% într-o generație distrusă, și nu folosi mica asociere ca permis pentru un produs fără margini.",
    limits:
      "Este corelație, nu cauză. Un efect mic în medie poate fi mare pentru o minoritate. Lucrarea nu spune că designul variabilei e inocent.",
    tags: ["orben", "przybylski", "0.4", "ecran", "adolescent", "wellbeing"],
    related: ["dezvoltare-adolescent", "comparatie-sociala", "dependenta-dezbatere"],
    protocols: [
      {
        cite: "Orben & Przybylski, Nat. Hum. Behav., 2019",
        n: "355.358",
        result:
          "Asociere negativă, cel mult 0,4% din variația bunăstării. Prea mică, spun autorii, pentru o politică bazată doar pe ea.",
        status: "mic",
      },
    ],
  }),
  study({
    id: "protocol-kramer",
    node: "ins",
    title: "Contagiunea care aproape nu se vede",
    kicker: "Kramer, Guillory, Hancock, PNAS, 2014",
    summary:
      "689.003 de oameni. Feed-ul emoțional a fost subțiat fără să li se spună. Efectul pe cuvintele pe care le-au scris apoi a fost de ordinul unei miimi. Problema etică e mare. Efectul psihologic, pe persoană, nu e.",
    mechanism:
      "Când postările pozitive scădeau, cuvintele pozitive au scăzut cu B = −0,1%, d = 0,02, iar cele negative au urcat cu B = 0,04%. Când scădeau cele negative, cuvintele negative au scăzut cu B = −0,07%, d = 0,02. Autorii dau d până la 0,001.",
    substrate:
      "Măsura e un dicționar de cuvinte, nu o stare. Sarcasmul nu e în dicționar. Nu au măsurat amigdala nimănui.",
    evidence:
      "Reducerea negativului: B = −0,07% cuvinte negative, d = 0,02. Autorii scriu explicit că efectele sunt mici, până la d = 0,001.",
    signature: "„Facebook ne controlează emoțiile”, fără d.",
    recognize: "La N de sute de mii, p < 0,001 nu înseamnă că simți diferența.",
    design:
      "Orice înclinare a unui flux este o intervenție. Se spune înainte. Nu se justifică prin mărimea efectului și nu se ascunde prin ea.",
    refuse: "Nu optimiza starea unei mulțimi pe ascuns, nici când efectul e mic.",
    limits:
      "Efectul mic nu anulează capacitatea de a înclina meniul. Anulează panica că un comutator face o țară tristă într-o săptămână.",
    tags: ["kramer", "facebook", "689003", "d", "contagiune"],
    related: ["contagiune-experiment", "protocol-brady", "meniu-algoritmic"],
    protocols: [
      {
        cite: "Kramer et al., PNAS, 2014",
        n: "689.003",
        result:
          "d până la 0,001. Direcția există. Mărimea, pe persoană, este sub pragul la care ai simți-o.",
        status: "mic",
      },
    ],
  }),
  study({
    id: "protocol-asch",
    node: "acc",
    title: "O treime din răspunsuri, nu o treime din oameni",
    kicker: "Asch, 1951 și 1956",
    summary:
      "Linia era evidentă. În 1951, 68% din estimările critice au rămas corecte. Media a fost 3,84 greșeli din 12, față de 0,08 la control. Un sfert nu a cedat deloc.",
    mechanism:
      "Raportul din 1951 are 50 în condiția experimentală și 37 în control, 12 încercări critice. Un sfert nu a cedat deloc. O treime a mers cu grupul la jumătate din încercări sau mai mult. Monografia din 1956 are 123 de studenți: media a fost 4,41 greșeli din 12, adică 36,8% din estimările critice, față de 0,08 la control. Cifra „oamenii se conformează” ascunde că majoritatea răspunsurilor au rămas corecte.",
    substrate: "Nu e imagistică. Este o sarcină de discriminare vizuală cu unanimitate fabricată.",
    evidence:
      "Asch, 1951: 50 și 37. 68% din estimările critice au rămas corecte. Media 3,84 greșeli din 12, față de 0,08 la control. Un sfert nu a cedat deloc.",
    signature:
      "„Asch a dovedit că nu ne credem ochilor.” Nu. A dovedit că unanimitatea mută o minoritate mare de răspunsuri.",
    recognize: "Cere unitatea: răspunsuri sau oameni. Și cere condiția de control.",
    design: "Un singur dezacord vizibil. Asch a arătat că aliatul prăbușește efectul. Nu predica.",
    refuse: "Nu construi o unanimitate falsă ca să muți un fapt vizibil.",
    limits:
      "Bărbați, studenți, Statele Unite, anii 1950. Mărimea nu e o constantă. Protocolul rămâne.",
    tags: ["asch", "123", "conformitate", "linie"],
    related: ["conformitate", "protocol-milgram"],
    protocols: [
      {
        cite: "Asch, 1951, raportul cu 50",
        n: "50 experimental, 37 control",
        result:
          "68% din estimările critice au rămas corecte. Media 3,84 greșeli din 12, față de 0,08 la control. Un sfert nu a cedat deloc. O treime a cedat la cel puțin jumătate din încercări.",
        status: "ține",
      },
      {
        cite: "Asch, Psychological Monographs, 1956",
        n: "123 de studenți; controlul a totalizat 37",
        result:
          "Media a fost 4,41 greșeli din 12, adică 36,8% din estimările critice. La control, media a fost 0,08. Unanimitatea mușcă. Majoritatea răspunsurilor au rămas corecte.",
        status: "ține",
      },
    ],
  }),
  study({
    id: "protocol-milgram",
    node: "pfc",
    title: "65% este o condiție, nu omul",
    kicker: "Milgram, 1963 · Haslam, PLOS One, 2014",
    summary:
      "În varianta devenită faimoasă, 26 din 40 au ajuns la 450 de volți. Nimeni nu s-a oprit înainte de 300 V. Cinci s-au oprit la 300. Pe 21 de condiții, obediința totală este 323 din 740, adică 43,6%. Paisprezece seniori de la Yale au prezis o medie de 1,2%.",
    mechanism:
      "Haslam și Reicher citesc arhiva ca followership angajat: oamenii continuă când se identifică cu proiectul științific, nu când sunt doar comandați. Condițiile în care experimentatorul e ilegitim, inconsecvent sau departe, și în care victima e aproape, scad rata. A spune „oamenii se supun orbește” alege condiția de 65% pentru că era nici prea mică, nici de 100%.",
    substrate:
      "Nu există un centru al obedienței. Există identificarea cu o cauză, pași de 15 volți și o victimă în altă cameră.",
    evidence:
      "Meta-Milgram, PLOS One, 2014: opt factori prezic continuarea până la 450 V. Distanța, legitimitatea, presiunea grupului de a se opri.",
    signature: "Un singur procent, 65, scos dintr-un tabel cu zeci de procente.",
    recognize:
      "Cere condiția. Dacă nu ți se spune câți s-au oprit când victima era în aceeași cameră, ți se vinde posterul.",
    design: "Legitimitatea se retrage când scopul e spus pe șleau și când cineva refuză vizibil.",
    refuse:
      "Nu urca pe o scară de 15 de volți, cu victima abstractă și cu lauda pentru cine nu întreabă.",
    limits:
      "Followership-ul angajat este o reinterpretare puternică, nu un consens care șterge rezultatul. 65% din acea cameră s-a întâmplat.",
    tags: ["milgram", "65", "450", "haslam", "loughnan", "reicher", "obedienta"],
    related: ["obedienta", "protocol-stanford", "autoritate"],
    protocols: [
      {
        cite: "Milgram, 1963, condiția devenită poster",
        n: "40",
        result:
          "26/40, 65%, până la 450 V. Nimeni nu s-a oprit înainte de 300 V. Cinci s-au oprit la 300 și au refuzat să meargă mai departe. Paisprezece seniori de la Yale, la psihologie, au prezis o medie de 1,2%, între 0 și 3%.",
        status: "ține",
      },
      {
        cite: "Haslam, Loughnan & Perry, PLOS One, 2014",
        n: "740, 21 de condiții",
        result:
          "43,6% până la capăt. Rata se mișcă cu legitimitatea, distanța și presiunea de a se opri.",
        status: "ține",
      },
    ],
  }),
  study({
    id: "protocol-stanford",
    node: "pfc",
    title: "Închisoarea care a fost regizată",
    kicker: "Le Texier, American Psychologist, 2019",
    summary:
      "Experimentul închisorii Stanford nu arată că un rol te transformă singur în tiran. Arhiva arată cereri, indicații către gardieni și o concluzie scrisă înainte ca datele să o poată susține.",
    mechanism:
      "Relatarea populară: oameni obișnuiți, puși gardieni, devin cruzi pentru că rolul îi înghite. Critica: Zimbardo a vrut o demonstrație, le-a spus gardienilor ce fel de duritate caută, iar „prizonierii” știau scenariul. Haslam și Reicher citesc cruzimea ca identificare cu scopul cercetătorului, nu ca o alunecare oarbă în rol.",
    substrate:
      "Nu e un creier de gardian. Este o cerere experimentală. Efectul cererii este el însuși un mecanism: oamenii produc ce cred că se așteaptă de la ei.",
    evidence:
      "Haney, Banks și Zimbardo, 1973: 75 de voluntari, 24 aleși, 22 au participat; analiza pe 10 prizonieri și 11 gardieni. Studiul a fost oprit după șase zile. Le Texier, 2019: arhiva și interviuri cu 15 participanți. Gardienii au primit indicații precise. Zimbardo a contestat lectura. Două experimente asemănătoare n-au mai văzut rolul schimbând singur oamenii; niciunul nu e o copie exactă. Lovibond și colab., Australian Psychologist, 1979 (am citit rezumatul și ce scrie Le Texier): 60 de bărbați, trei feluri de închisoare; ostilitatea a apărut la cea cu reguli dure, nu și la celelalte două. Reicher și Haslam, British Journal of Social Psychology, 2006 (am citit rezumatul și o pagină a autorilor): opt zile, fără indicații pentru gardieni; ei nu s-au regăsit în rol, iar prizonierii i-au biruit. Nu cita SPE ca dovadă că situația singură fabrică cruzimea.",
    signature: "„S-a văzut la Stanford” ca înlocuitor de protocol.",
    recognize:
      "Dacă gardienii au fost instruiți să fie duri, nu ai măsurat rolul. Ai măsurat regia.",
    design:
      "Un rol fără cerere ascunsă. Dacă vrei să știi ce face situația, nu-i șopti rezultatul.",
    refuse:
      "Nu folosi închisoarea Stanford ca permis teoretic pentru cruzime sau ca dovadă închisă.",
    limits:
      "Critica nu dovedește că rolurile sunt neputincioase. Dovedește că acest studiu nu e proba.",
    tags: ["stanford", "zimbardo", "letexier", "rol", "gardian"],
    related: ["protocol-milgram", "deindividualizare", "obedienta"],
    protocols: [
      {
        cite: "Haney, Banks & Zimbardo, Int. J. Criminol. Penol., 1973",
        n: "75 de voluntari, 24 aleși, 22 au participat; analiza pe 10 prizonieri și 11 gardieni",
        result:
          "Studiul a fost oprit după șase zile, nu după cele două săptămâni planificate. Predat decenii ca dovadă că rolul înghite persoana.",
        status: "mort",
      },
      {
        cite: "Le Texier, American Psychologist, 2019",
        n: "arhiva SPE și interviuri cu 15 participanți",
        result:
          "Gardienii au primit indicații precise despre tratamentul prizonierilor. Datele au fost strânse incomplet. Participanții aproape niciodată nu au fost complet cufundați în situație.",
        status: "contestat",
      },
    ],
  }),
  study({
    id: "protocol-asian",
    node: "pfc",
    title: "72% și 22%, aceeași matematică",
    kicker: "Tversky & Kahneman, Science, 1981",
    summary:
      "Problema vorbește de 600 de vieți, nu de 600 de participanți. Din 152, 72% au ales „200 salvați sigur”. Din 155, 22% au ales „400 mor sigur”, același lucru. Restul au luat riscul.",
    mechanism:
      "Nu e aversiunea la pierdere, deși așa se predă. Explicația autorilor: când e vorba de câștiguri, preferi siguranța; când e vorba de pierderi, preferi riscul care poate șterge pierderea. Rama mută punctul de referință. Numerele nu se mută.",
    substrate:
      "Două grupuri independente. Nu aceiași oameni citind ambele forme. De aceea nu e o contradicție înăuntrul unui cap, ci o răsturnare între grupuri.",
    evidence:
      "Programul A, 200 salvați: 72%. Programul B, riscul echivalent: 28%. Programul C, 400 mor: 22%. Programul D: 78%. Alte echipe au dat aceeași problemă din nou, în 2014, la 6.271 de oameni din 36 de eșantioane. Rama a schimbat iar alegerea, cu un efect cam la jumătate față de 1981 (d = 0,60, față de 1,13). În niciun eșantion nu a ieșit clar invers.",
    signature: "Aceeași politică, două procente, nici o mențiune că e același număr.",
    recognize: "Rescrie propoziția cu verbul opus. Dacă alegerea se răstoarnă, rama lucra.",
    design: "Arată ambele rame înainte de vot. Siguranța și riscul, în câștig și în pierdere.",
    refuse: "Nu alege rama după rezultatul pe care îl vrei și nu spune că ai prezentat faptele.",
    limits:
      "Este o problemă ipotetică, pe studenți și pe public, în 1981. Direcția s-a replicat des. Procentele exacte nu sunt o lege.",
    tags: [
      "incadrare",
      "asian",
      "asiatica",
      "problema asiatica",
      "72",
      "tversky",
      "kahneman",
      "rama",
    ],
    related: ["incadrare", "prospect", "protocol-milgram"],
    protocols: [
      {
        cite: "Tversky & Kahneman, Science, 1981",
        n: "152 și 155",
        result: "72% sigur în rama de câștig. 22% sigur în rama de pierdere. Matematica identică.",
        status: "ține",
      },
    ],
  }),
  study({
    id: "protocol-ego",
    node: "pfc",
    title: "Rezervorul de voință nu a trecut proba",
    kicker: "Hagger et al., 2016, 23 de laboratoare",
    summary:
      "În 1998, cine rezista la fursecuri abandona mai repede un puzzle: 8,35 minute față de 18,90. Meta-analiza din 2010 dădea d = 0,62. Proba preregistrată, pe 2.141 de oameni, a dat d = 0,04, intervalul trece prin zero.",
    mechanism:
      "Modelul spunea că autocontrolul e un mușchi cu glicogen. Oboseala există. Rezervorul unic, golit de orice efort anterior și măsurat cu două sarcini la rând, nu s-a ținut. O altă combinație de sarcini, 12 laboratoare, N = 1.775, a găsit d = 0,10, interval 0,01–0,19 pe rata de erori, mic dar peste zero. Deci nu e „totul e fals”. Este „efectul mare din manual nu e real”.",
    substrate:
      "Baumeister, experimentul 1, N = 67. Hagger, 23 de laboratoare, protocol comun: tăiere de litere, apoi MSIT.",
    evidence:
      "Carter și McCullough au arătat că în meta-analiza mare lipseau studiile nereușite, rămase nepublicate. Estimarea corectată nu se deosebea de zero.",
    signature: "„Nu mai am voință, mi s-a golit rezervorul”, spus după o reclamă.",
    recognize:
      "Dacă intervenția promite să-ți umple voința ca pe un rezervor, îți vinde modelul care a căzut.",
    design:
      "Schimbă mediul și somnul. Nu conta pe o resursă unică care se golește în cincisprezece minute de litere.",
    refuse:
      "Nu epuiza pe cineva ca să-i vinzi apoi impulsul. Și nu-ți baza produsul pe un efect cu d = 0,04.",
    limits:
      "Hagger a testat un protocol, nu toate protocoalele. Oboseala, foamea și somnul rămân reale. Metafora rezervorului nu.",
    tags: ["ego", "depletion", "hagger", "baumeister", "vointa", "0.04"],
    related: ["control-executiv", "obicei", "somn-deplasare"],
    protocols: [
      {
        cite: "Baumeister et al., 1998, exp. 1",
        n: "67",
        result: "Ridichi 8,35 min pe puzzle, fursecuri 18,90, fără mâncare 20,86.",
        status: "contestat",
      },
      {
        cite: "Hagger et al., Perspect. Psychol. Sci., 2016",
        n: "2.141, k = 23",
        result: "d = 0,04, interval −0,07 până la 0,15. Compatibil cu zero.",
        status: "mort",
      },
      {
        cite: "Dang și colab., 12 laboratoare",
        n: "1.775",
        result:
          "d = 0,10, interval 0,01–0,19 pe rata de erori; același d = 0,10 pe timpul de reacție. Pe alt cuplu de sarcini. Mic.",
        status: "mic",
      },
    ],
  }),
  study({
    id: "protocol-lally",
    node: "str",
    title: "66 de zile nu este o lege",
    kicker: "Lally, van Jaarsveld, Potts, Wardle, 2010",
    summary:
      "96 de oameni și-au ales un comportament zilnic, 12 săptămâni. Mediana de 66 de zile (jumătate au avut nevoie de mai puțin, jumătate de mai mult) se citează de pe cei la care curba s-a potrivit bine. Intervalul din lucrare este 18–254 de zile. În studiul acesta, o zi ratată nu a stricat formarea.",
    mechanism:
      "Automatitatea urcă în curbă spre o asimptotă, nu sare în ziua 21. 21 de zile vine dintr-o carte de chirurg estetician, Maxwell Maltz, 1960, nu dintr-un studiu. Abstractul: 82 au dat date suficiente, modelul s-a potrivit la 62, bine la 39. Consistența prezice potrivirea, nu un număr magic.",
    substrate:
      "Self-Report Habit Index, zilnic. Nu un scan al striatului. Comportamente alese de om: mâncare, băutură, o acțiune, în același context.",
    evidence:
      "European Journal of Social Psychology, online 2009, tipar 2010. „66” este mediana zilelor până la 95% din nivelul la care obiceiul fiecăruia nu mai creștea, doar la cei cu potrivire bună. Alt grup a verificat în 2023, pe 30.110 oameni care merg la sală și 3.124 de angajați din spitale: sala a intrat în obicei în luni (mediana, între 122 și 226 de zile), spălatul pe mâini în săptămâni. O sinteză din 2024 a găsit, în patru studii, mediane de 59–66 de zile, dar de la om la om între 4 și 335. Unul dintre cele patru e chiar studiul lui Lally.",
    signature:
      "O aplicație care sărbătorește ziua 21 sau ziua 66 ca și cum creierul ar avea un calendar.",
    recognize: "Dacă ți se promite o zi fixă, ți se vinde Maltz sau un titlu, nu curba.",
    design:
      "Același context, în fiecare zi, și răbdare: la unii durează mult. Dacă ai ratat o zi, reia a doua zi. În studiul lui Lally, o zi ratată nu a stricat formarea.",
    refuse: "Nu vinde un termen de formare. Nu rupe o serie ca pedeapsă pentru o zi.",
    limits:
      "Nu e un esantion clinic. Nu măsoară obiceiuri impuse de un produs cu recompensă variabilă. Acelea pot fi mai lipicioase sau mai goale.",
    tags: ["lally", "66", "21", "obicei", "maltz", "automat"],
    related: ["obicei", "streak", "modelul-fogg"],
    protocols: [
      {
        cite: "Lally et al., Eur. J. Soc. Psychol., 2010",
        n: "96 înscriși, 39 cu potrivire bună",
        result:
          "18–254 de zile până la 95% din asimptotă. Mediana citată: 66. O zi lipsă nu anulează curba.",
        status: "ține",
      },
      {
        cite: "Maltz, Psycho-Cybernetics, 1960",
        n: "nu e un experiment cu N citit aici. nicio probă",
        result: "21 de zile, din observații de chirurgie plastică. Nu este un rezultat.",
        status: "mort",
      },
    ],
  }),
  study({
    id: "protocol-libet",
    node: "pfc",
    title: "Potențialul de pregătire nu este decizia",
    kicker: "Libet, 1983 · Schurger, 2012",
    summary:
      "Libet a văzut o rampă electrică înainte ca omul să spună că a decis să miște un deget. De aici s-a scos „creierul a decis înaintea ta”. Schurger a arătat că rampa poate fi o acumulare zgomotoasă, nu o decizie inconștientă.",
    mechanism:
      "În sarcina lui Libet nu există un motiv să miști acum sau mai târziu. Omul alege un moment gol. Potențialul de pregătire urcă pentru că semnalul difuzează până trece un prag, iar momentul în care trece este tocmai momentul mișcării. Nu ai măsurat o decizie morală, o alegere de meniu sau un vot.",
    substrate:
      "EEG, zona motorie suplimentară, mișcare de deget. Raportul verbal al „intenției” este el însuși o sarcină, întârziată și reconstruită.",
    evidence:
      "Libet și colegii, Brain, 1983: 5 oameni, cel puțin 6 ședințe. La mișcările fără plan, rampa a precedat relatarea intenției cu circa 350 ms în medie, minimum circa 150 ms. Schurger, Sitt și Dehaene, 2012: 16 participanți. Doi fără rampă identificabilă au ieșit din analiza EEG. Pe sarcina clasică, n = 14. Urgența relatată a venit cu 152 ms înainte de mișcare. Nu e o fereastră în care altcineva îți trăiește viața.",
    signature: "„Liberul arbitru a murit în 1983”, pus lângă un algoritm de feed.",
    recognize: "Dacă sarcina nu are miză, nu exporta concluzia la o miză.",
    design:
      "Atacă meniul, nu metafizica. Omul poate fi autorul gestului și totuși să nu fi văzut raftul.",
    refuse:
      "Nu cita Libet ca să spui că utilizatorul oricum nu alege, deci meniul poate fi cum vrei.",
    limits: "Schurger nu dovedește liberul arbitru. Dovedește că proba celebră nu l-a ucis.",
    tags: ["libet", "schurger", "arbitru", "pregatire", "eeg"],
    related: ["meniu-algoritmic", "control-executiv"],
    protocols: [
      {
        cite: "Libet et al., Brain, 1983",
        n: "5 oameni, cel puțin 6 ședințe, mișcări de deget",
        result:
          "La seriile fără plan, rampa a precedat relatarea intenției cu circa 350 ms în medie și minimum circa 150 ms. Sarcina nu are miză.",
        status: "contestat",
      },
      {
        cite: "Schurger, Sitt & Dehaene, PNAS, 2012",
        n: "16 participanți; 14 în analiza EEG a sarcinii clasice; 13 pe sarcina cu întrerupere",
        result:
          "Urgența relatată a venit cu 152 ms înainte de mișcare. Rampa poate fi zgomot care trece un prag. Nu e o decizie inconștientă citită în avans.",
        status: "ține",
      },
    ],
  }),
  study({
    id: "protocol-mituri",
    node: "pfc",
    title: "Cimitirul pe scurt",
    kicker: "Ce se predă încă și nu are protocol",
    summary:
      "O mână de propoziții circulă pentru că sunt simetrice, nu pentru că au supraviețuit. 10% din creier. Creierul stâng și dreptul ca personalități. Creierul triun, cu șopârla la subsol. Stiluri de învățare. Mozart care urcă IQ-ul. Pozarea de putere care urcă hormonii. „55% corp, 38% voce, 7% cuvinte”, care e doar despre sentimente spuse pe un ton ce contrazice vorbele.",
    mechanism:
      "Fiecare a avut un sâmbure: imagistica folosește o parte din creier într-o sarcină, emisferele sunt specializate pentru unele funcții, Maltz și MacLean au scris cărți memorabile, Rauscher a găsit un efect scurt pe o sarcină spațială, Carney a raportat hormoni pe un eșantion mic. Replicarea și anatomia nu au ținut forma populară.",
    substrate:
      "Nielsen și colegii, PLOS One, 2013: conexiunile nu se împart în oameni „de stânga” și „de dreapta”. MacLean: modelul reptilian nu este anatomia folosită azi. Pashler, McDaniel, Rohrer și Bjork, 2008: nu există dovadă adecvată că predarea pe stilul declarat îmbunătățește învățarea.",
    evidence:
      "Ranehill și colegii, Psychological Science, 2015, N = 200: poziția de putere nu a schimbat cortizolul sau testosteronul. Wagenmakers și 17 laboratoare, 2016: pixul în dinți nu a replicat feedback-ul facial al lui Strack. Cesario, Johnson și Eisthen, 2020 (am citit rezumatul): că peste un creier vechi, de reptilă, s-ar fi așezat unul nou, care gândește, e o idee pe care cei ce studiază evoluția creierului au părăsit-o demult, deși se mai predă la psihologie.",
    signature: "O listă de „fapte despre creier” fără un singur N.",
    recognize: "Dacă propoziția încape pe o cană, cere protocolul înainte să o crezi.",
    design:
      "Predă mecanismul care a rămas: specializare locală, nu personalitate de emisferă. Atenție și somn, nu Mozart.",
    refuse:
      "Nu clasifica oameni în stiluri, emisfere sau creiere reptiliene ca să le vinzi o metodă.",
    limits:
      "Un efect mort nu înseamnă că domeniul e gol. Înseamnă că forma aceea a murit. Unele versiuni slabe, subiective, ale posturii încă se discută. Hormonii, nu.",
    tags: [
      "mit",
      "mozart",
      "stiluri",
      "triun",
      "emisfera",
      "putere",
      "postura",
      "cuddy",
      "10",
      "ranehill",
      "reptilian",
      "cesario",
    ],
    related: ["protocol-ego", "protocol-lally", "sisteme-duale", "fara-buton-de-cumparare"],
    protocols: [
      {
        cite: "Pashler, McDaniel, Rohrer, Bjork, 2008",
        n: "nu e un experiment cu N citit aici. review",
        result:
          "Nu există dovadă adecvată pentru predarea după stilul de învățare declarat. Review-ul citează Sternberg și colegii, 1999: 324 de elevi, 112 reținuți după un scor mult mai mare pe o aptitudine. Autorii review-ului numesc dovada aceea subțire.",
        status: "mort",
      },
      {
        cite: "Ranehill et al., Psychol. Sci., 2015",
        n: "200",
        result:
          "N = 200, 98 de femei și 102 bărbați. Poziția de putere a urcat sentimentul raportat de putere, diferență 0,245, d = 0,344. Cortizolul, testosteronul și riscul financiar nu s-au mișcat semnificativ.",
        status: "mort",
      },
      {
        cite: "Wagenmakers et al., 2016",
        n: "17 laboratoare",
        result: "Feedback-ul facial, pixul în gură, nu s-a replicat.",
        status: "mort",
      },
      {
        cite: "Nielsen et al., PLOS One, 2013",
        n: "1011 scanări, vârsta 7–29, media 18,3; 587 bărbați și 424 femei",
        result:
          "Lateralizarea e locală. Datele nu susțin un creier întreg de emisferă stângă sau dreaptă.",
        status: "mort",
      },
      {
        cite: "Cesario, Johnson & Eisthen, Current Directions in Psychological Science, 2020",
        n: "nu e un experiment cu N citit aici. trecere în revistă a studiilor despre evoluția creierului",
        result:
          "Creierul nostru nu e unul de reptilă cu unul nou pus deasupra. Ideea e încă în manuale, dar cei care studiază evoluția creierului au respins-o demult.",
        status: "mort",
      },
    ],
  }),
  study({
    id: "protocol-priming",
    node: "pfc",
    title: "Bătrânii care nu au încetinit mersul",
    kicker: "Bargh, 1996 · Doyen, 2012",
    summary:
      "Când cronometrul nu știa ipoteza, cuvintele despre bătrânețe nu au încetinit mersul: 6,27 secunde față de 6,39, la 120 de oameni. Efectul a apărut doar când experimentatorul se aștepta la el, și s-a inversat când se aștepta la contrariu.",
    mechanism:
      "Doyen și colegii au arătat că așteptarea celui care măsoară poate produce diferența. Nu cuvintele. Criza primingului social nu spune că nicio pregătire perceptivă nu există. Spune că efectele mari, spectaculoase, nemăsurate orb, nu sunt de crezut.",
    substrate:
      "Cronometrare de mers pe hol. Variabila ascunsă era cunoașterea ipotezei de către cel cu cronometrul.",
    evidence:
      "Doyen și colegii, PLOS One, 2012. Experimentul 1: 120 de studenți, cronometru cu infraroșu. Primul grup a parcurs holul în 6,27 secunde, al doilea în 6,39. Fără așteptarea experimentatorului, diferența nu a apărut. Experimentul 2: 50 de oameni. Efectul a apărut doar când experimentatorul se aștepta la el, și s-a inversat când se aștepta la contrariu. La fel a pățit alt studiu celebru, din 1998: cine se gândise la profesori răspundea mai bine, cu 13%, la întrebări de cultură generală decât cine se gândise la huligani. În 23 de laboratoare, cu 4.493 de oameni, diferența a fost 0,14% (O’Donnell și colegii, Perspectives on Psychological Science, 2018; am citit rezumatul). Iar din 70 de refaceri apropiate ale unor studii de felul ăsta, cele 52 făcute fără autorii vechi au dat, în medie, zero (Mac Giolla și colegii, Meta-Psychology, 2024; am citit rezumatul).",
    signature:
      "„Creierul face X doar dacă citește cuvântul Y”, dintr-un studiu cu N mic și fără orbire.",
    recognize: "Cere dacă cel care măsoară știa rezultatul dorit.",
    design:
      "Orbește măsurarea. Publică și nulul. Un efect care trăiește doar în laboratorul inventatorului nu e un mecanism.",
    refuse:
      "Nu proiecta un produs pe un truc cu imagini ascunse care nu a trecut proba cu cercetători care nu știu ce se așteaptă.",
    limits:
      "Primingul perceptual, de milisecunde, pe cuvinte și fețe, este alt capitol și este real. Nu îl arunca odată cu holul.",
    tags: ["priming", "bargh", "doyen", "orbire", "mers"],
    related: ["protocol-ego", "protocol-mituri", "sisteme-duale", "presuasiune"],
    protocols: [
      {
        cite: "Bargh, Chen & Burrows, 1996",
        n: "30 în experimentul 2a; alți 30 în replicarea 2b",
        result:
          "La 2a, mersul a durat 8,28 s după cuvintele de bătrânețe și 7,30 s la neutru, t(28) = 2,86. La 2b, 8,20 față de 7,23, t(28) = 2,16. Lucrarea spune că experimentatorul era orb la condiție. Cronometrul l-a ținut un confederat. Doyen, cu senzori, nu a găsit diferența.",
        status: "mort",
      },
      {
        cite: "Doyen et al., PLOS One, 2012",
        n: "120 în experimentul orb; 50 când așteptarea a fost manipulată",
        result:
          "Orb, timpii au fost 6,27 și 6,39 secunde. Cu așteptarea că vor merge mai încet, diferența a apărut. Cu așteptarea contrară, s-a inversat.",
        status: "ține",
      },
      {
        cite: "O’Donnell et al., Perspectives on Psychological Science, 2018",
        n: "4.493 de oameni, 23 de laboratoare",
        result:
          "Profesor față de huligan: 0,14% diferență la întrebări de cultură generală, adică nimic. În 1998 fusese 13%.",
        status: "ține",
      },
    ],
  }),
  study({
    id: "protocol-numeracy",
    node: "pfc",
    title: "Cifra nu vindecă tabăra",
    kicker: "Kahan, 2017; încercat din nou în 2023 și 2025",
    summary:
      "Oamenii citesc mai bine cifrele care convin taberei lor. Cei buni la numere greșesc mai rar, dar părtinirea rămâne și la ei. Studiul din 2017 spunea și că priceperea la numere desparte mai tare taberele. Partea asta nu a ieșit la repetările mari.",
    mechanism:
      "Kahan și colegii au dat același tabel, cu două rânduri și două coloane, o dată despre o cremă și o dată despre controlul armelor. Ei au crezut că cei pricepuți la numere găsesc mai ușor citirea care le salvează tabăra. Repetările mari spun altceva: priceperea ajută la citit în ambele cazuri, dar nu scoate tabăra din joc. Rațiunea nu e un judecător neutru pus peste identitate.",
    substrate:
      "Nu e un lob special. Este performanță pe o sarcină de covariere, măsurată împreună cu identitatea culturală.",
    evidence:
      "Lucrarea de pornire este Kahan, Peters, Dawson și Slovic, „Motivated numeracy and enlightened self-government”, 2017: acolo, abilitatea creștea polarizarea pe tema de identitate. Alt grup a încercat din nou, în 2023, pe 2.355 de oameni aleși să semene cu populația Statelor Unite: tabelul a fost citit mai bine când convenea taberei, dar priceperea la numere nu a mărit deloc diferența, 0,002, adică aproape zero. La fel a ieșit în 2025, pe 2.799 de oameni. O echipă din Australia a regăsit efectul din 2017, mai multe altele nu l-au găsit, iar unele au avut rezultate amestecate.",
    signature:
      "„Dacă le arătăm datele, se liniștesc.” Pe tema de tabără, fiecare citește mai bine cifra care îi convine.",
    recognize:
      "Dă același tabel pe un subiect neutru și pe unul care atinge tabăra. Dacă omul greșește doar la al doilea, îl trage tabăra, nu nepriceperea la cifre.",
    design:
      "Schimbă sursa, nu doar cifra. O cifră spusă de ai lor intră mai ușor decât aceeași cifră spusă de dușman. Și fă-o ușor de citit: cine se descurcă bine cu numerele greșește mai rar, indiferent cui îi convine rezultatul.",
    refuse:
      "Nu inunda o tabără cu tabele și nu numi asta informare. Ce nu convine taberei tot se citește mai prost.",
    limits:
      "Nu pe toate temele și nu la toți. Legea nu spune că nimeni nu-și schimbă părerea. Spune că priceperea la numere nu ajunge ca să scapi de părtinire.",
    tags: ["kahan", "numeratie", "identitate", "polarizare", "tabela"],
    related: ["ratiune-identitara", "camera-ecou", "confirmare"],
    protocols: [
      {
        cite: "Kahan, Peters, Dawson & Slovic, Behavioural Public Policy, 2017",
        n: "1.111 adulți",
        result:
          "La tabelul despre cremă, priceperea la numere a ajutat. La cel despre arme, cei pricepuți s-au despărțit și mai tare după tabără. Partea asta nu a ieșit la repetările mari.",
        status: "contestat",
      },
    ],
  }),
  study({
    id: "protocol-fals",
    node: "hip",
    title: "Știrea falsă circulă mai repede",
    kicker: "Vosoughi, Roy, Aral, Science, 2018",
    summary:
      "Pe Twitter, între 2006 și 2017, știrile false au ajuns mai departe, mai repede și la mai mulți oameni decât cele adevărate. Noutatea și emoția explică mai mult decât boții.",
    mechanism:
      "Autorii au urmărit circa 126.000 de cascade, distribuite de circa 3 milioane de oameni. Falsul era cu circa 70% mai probabil să fie retweetat. Adevărul ajungea mai greu la o audiență de mărimea miilor. Oamenii, nu boții, purtau diferența. Mecanismul propus: falsul e mai nou, iar noutatea atrage.",
    substrate:
      "Nu e o măsură de memorie individuală. Este difuzie. Se leagă de disponibilitate și de adevărul iluzoriu doar după ce repetiția a făcut falsul familiar.",
    evidence:
      "Science, 2018. Criticile ulterioare nu anulează diferența de viteză. Atrag atenția că „fals” și „adevărat” depind de verificatori și că noutatea e o variabilă, nu o sentință morală.",
    signature: "O poveste nouă, fără numitor, care ajunge la tine de trei ori într-o oră.",
    recognize:
      "Viteza nu e un proxy pentru adevăr. Este, în datele astea, un proxy pentru noutate.",
    design:
      "Încetinește distribuirea la prima vedere. Pune sursa lângă propoziție, nu după ce fluența s-a instalat.",
    refuse: "Nu fabrica noutate ca să câștigi cursa pe care datele o descriu.",
    limits:
      "O platformă, o perioadă, un mod de a eticheta adevărul. Nu spune că orice lucru repetat e fals. Spune că falsul are un avantaj de viteză.",
    tags: ["vosoughi", "roy", "aral", "fals", "70", "cascade", "noutate", "twitter"],
    related: ["adevar-iluzoriu", "disponibilitate", "influenta-continua", "protocol-brady"],
    protocols: [
      {
        cite: "Vosoughi, Roy & Aral, Science, 2018",
        n: "circa 126.000 de cascade, circa 3 milioane de oameni, peste 4,5 milioane de distribuiri",
        result:
          "Falsul, cu circa 70% mai probabil să fie retweetat. Mai departe, mai repede, mai mult. Boții nu explică diferența.",
        status: "ține",
      },
    ],
  }),
  study({
    id: "protocol-bani",
    node: "acc",
    title: "În 1959, un dolar a convins mai tare decât douăzeci",
    kicker: "Festinger & Carlsmith, 1959",
    summary:
      "După o sarcină plicticoasă, cine a fost plătit cu un dolar să spună că a fost interesantă a raportat, apoi, că chiar a fost mai interesantă decât cine a luat douăzeci. Minciuna ieftină nu avea o justificare din afară, așa că părerea s-a mutat ca să închidă golul. În studii de mai târziu, în alte condiții, plata mare a convins mai tare.",
    mechanism:
      "Explicația autorilor e disonanța: două gânduri care nu încap împreună. „A fost plictisitor” și „am spus că a fost interesant”, fără bani care să explice vorba. Douăzeci de dolari, în 1959, explicau vorba. Un dolar nu. Atunci se schimbă ce spui că ai simțit. Nu se schimbă trecutul. Se schimbă relatarea, și uneori evaluarea.",
    substrate:
      "Nu e un circuit numit disonanță. Conflictul se vede în cingulat când oamenii sunt puși să susțină ce nu cred, în studiile ulterioare. Aici proba este comportamentală.",
    evidence:
      "Festinger și Carlsmith, Journal of Abnormal and Social Psychology, 1959. 71 de studenți, 11 scoși, 20 de oameni în fiecare condiție. Pe scala de la −5 la +5, sarcina a luat −0,45 fără minciună, +1,35 după un dolar și −0,05 după 20 de dolari. Alt grup a văzut, în 1967 (am citit rezumatul), că plata mică schimbă părerea mai mult doar când omul se simte liber să refuze; altfel, câștigă plata mare. În 1980, în două experimente cu câte 80 de studenți, au apărut din nou ambele direcții, după cum erau oferiți banii.",
    signature: "Un angajament public mic, apoi entuziasm crescut pentru ce ai făcut.",
    recognize:
      "Dacă omul a acceptat de bunăvoie, pe o plată simbolică, și apoi laudă lucrul mai mult decât înainte, poate și-a mutat părerea ca să se potrivească cu ce a spus.",
    design:
      "Nu cere unui om să-și laude propria capcană pe gratis. Dacă vrei o părere, plătește-i independența, nu rolul.",
    refuse: "Nu smulge un angajament mic ca să produci, apoi, convingerea.",
    limits:
      "Direcția depinde de condiții: s-a văzut și plata mică învingând, și plata mare. Contează dacă omul se simte liber să refuze și dacă banii sunt dați pe față ca să fie de acord. Studiile clasice au puțini oameni și proceduri care azi nu ar trece un comitet fără modificări. Nu transforma un efect de laborator într-o tehnică de convertire.",
    tags: ["festinger", "dolar", "disonanta", "1", "20", "carlsmith"],
    related: ["disonanta", "consistenta", "angajament-prealabil"],
    protocols: [
      {
        cite: "Festinger & Carlsmith, 1959",
        n: "71 de studenți, 11 scoși, 20 în fiecare condiție",
        result:
          "Plăcerea sarcinii: −0,45 în control, +1,35 după un dolar, −0,05 după 20 de dolari. Justificarea mare a protejat atitudinea.",
        status: "ține",
      },
    ],
  }),
  study({
    id: "protocol-wason",
    node: "pfc",
    title: "Cartea care ar putea ucide regula",
    kicker: "Wason, 1966 · regula 2-4-6, 1960",
    summary:
      "Pe patru cărți, ca să testezi „dacă vocală pe o parte, atunci număr par pe cealaltă”, cel mai des se întorc cărțile care confirmă. Cartea care poate ucide regula rămâne cu fața în jos. În 2-4-6, oamenii caută triplete care se potrivesc, nu triplete care ar dărâma.",
    mechanism:
      "Testul selecției: A, B, 2, 3. Corect este A și 3. A confirmă sau infirmă. 3 infirmă dacă are vocală. 2 nu poate infirma. B nu poate infirma. În cele patru experimente strânse în 1970, cele mai frecvente răspunsuri au fost A și 2, și doar A. Restul caută unde regula e vie.",
    substrate:
      "Este o sarcină de logică, nu o leziune. Când regula e concretă și deontică, „dacă bei, ai peste vârsta legală”, performanța urcă. Conținutul schimbă rata, nu doar „iraționalitatea”.",
    evidence:
      "Wason, 1960, Quarterly Journal of Experimental Psychology: 29 de studenți, 17 bărbați și 12 femei. 6 au anunțat regula corectă din prima. 22 au greșit prima dată. Unul nu a anunțat nimic. Regula era orice trei numere crescătoare. Wason, 1968: 36 recrutați, 2 respinși, 34 analizați. La selecția inițială, 18 din 34 au ales P și Q, iar 1 din 34 a ales perechea corectă. Johnson-Laird și Wason, 1970: patru experimente, 128 de studenți. Tabelul tipărește 59, 42, 9, 5 și 13. Textul spune că cele mai frecvente răspunsuri sunt A și 4, și doar A. Răspunsul corect este A și 7. Din cele 13 de la „others”, 10 au inclus consoana sau au omis vocala, 3 au ales toate cele patru cărți.",
    signature: "O bibliografie formată doar din cazuri care se potrivesc.",
    recognize:
      "Scrie tripleta care, dacă iese, te face să arunci ipoteza. Dacă nu există, nu testezi.",
    design:
      "Dă-i cuiva din echipă sarcina să caute dovada care ți-ar strica ideea. Nu ajunge să aibă voie: să fie treaba lui.",
    refuse: "Nu-i arăta omului doar cărțile care confirmă și spune că a verificat.",
    limits:
      "Rata de pe proba abstractă nu e o constantă. Regulile sociale se descurcă mai bine. Textul din 1970 spune care sunt cele mai frecvente răspunsuri și care e răspunsul corect. Nu dă, în fraza aceea, câți au ales răspunsul corect.",
    tags: ["wason", "falsificare", "2-4-6", "carti", "confirmare"],
    related: ["confirmare", "protocol-numeracy", "sisteme-duale"],
    protocols: [
      {
        cite: "Wason, Quarterly Journal of Experimental Psychology, 1968",
        n: "36 recrutați, 2 respinși, 34 analizați",
        result:
          "La selecția inițială, 18 din 34 au ales P și Q. Unul din 34 a ales P și not-Q. În grupul experimental, nimeni nu a ales din prima perechea corectă.",
        status: "ține",
      },
      {
        cite: "Johnson-Laird & Wason, Cognitive Psychology, 1970",
        n: "128 de studenți, patru experimente",
        result:
          "Tabelul tipărește 59, 42, 9, 5 și 13. Textul: cele mai frecvente răspunsuri sunt A și 4, și doar A. Corect este A și 7. Fraza nu spune câți au ales răspunsul corect.",
        status: "ține",
      },
      {
        cite: "Wason, Quarterly Journal of Experimental Psychology, 1960",
        n: "29 de studenți la psihologie, 17 bărbați și 12 femei",
        result:
          "6 din 29 au anunțat din prima regula corectă: orice trei numere crescătoare. 22 au greșit prima dată. 13 au greșit o dată, 9 de două ori sau mai mult, unul nu a anunțat nimic. Cine a greșit de mai multe ori nu și-a testat ipoteza.",
        status: "ține",
      },
    ],
  }),
  study({
    id: "protocol-rpe",
    node: "str",
    title: "Dopamina înseamnă diferența, nu plăcerea",
    kicker: "Schultz · Berridge",
    summary:
      "Neuronii cu dopamină, aflați adânc în creier, urcă atunci când recompensa e mai mare decât te așteptai și coboară când e mai mică. Plăcerea stă pe opioide, în puncte mici. Dorința, urmărirea, stă pe dopamină. De aceea poți dori tare ceva care nu-ți mai place.",
    mechanism:
      "Schultz, Dayan și Montague, Science, 1997: semnalul scurt al dopaminei arată cât a greșit așteptarea, nu câtă plăcere ai. Berridge și Robinson au despărțit dorința de plăcere, la animale, cu leziuni și cu substanțe. Un animal poate alerga după un lucru care, după fața lui, nu îi place.",
    substrate:
      "Aria tegmentală ventrală și substantia nigra spre nucleul accumbens și striatul dorsal. Hedonic hotspots: porțiuni mici din accumbens și pallidumul ventral, opioide și endocanabinoide.",
    evidence:
      "Predicția învățată mută semnalul de pe recompensă pe semnalul care o anunță. De aceea tonul notificării poate trage mai tare decât mesajul, odată ce mesajul e așteptat. Surpriza reaprinde semnalul.",
    signature:
      "„Am nevoie de dopamină” spus despre o plăcere. Dacă ar fi plăcere, sațietatea te-ar opri. Wanting-ul nu se satură la fel.",
    recognize: "Urmărești, dar fața nu arată plăcere când primești. Asta e dorință fără plăcere.",
    design:
      "Fă recompensa previzibilă dacă vrei să stingi urmărirea. Surpriza este motorul, nu conținutul.",
    refuse: "Nu proiecta surpriză pe o recompensă care nu mai place, și nu numi asta fericire.",
    limits:
      "Dopamina face și alte lucruri: mișcare, atenție la ce contează, învățare. A reduce totul la greșeala așteptării este tot un manual. Este însă manualul bun, nu cel cu rezervorul de plăcere.",
    tags: [
      "schultz",
      "dayan",
      "montague",
      "berridge",
      "rpe",
      "wanting",
      "liking",
      "dopamina",
      "1997",
    ],
    related: ["rpe", "wanting-liking", "recompensa-variabila", "dependenta-dezbatere"],
    protocols: [
      {
        cite: "Schultz, Dayan, Montague, Science, 1997",
        n: "nu e un experiment cu N citit aici. înregistrări pe neuron",
        result:
          "Fazic: plus când recompensa depășește predicția, minus când o ratează. Semnalul se mută pe predictor.",
        status: "ține",
      },
      {
        cite: "Berridge & Robinson",
        n: "nu e un experiment cu N citit aici. leziuni și farmacologie",
        result:
          "Dopamina poate fi scoasă și plăcerea facială rămâne. Urmărirea cade. Wanting ≠ liking.",
        status: "ține",
      },
    ],
  }),
  study({
    id: "protocol-arnsten",
    node: "pfc",
    title: "Stresul nu stinge cortexul. Îi schimbă modul",
    kicker: "Arnsten, Nature Reviews Neuroscience, 2009",
    summary:
      "Partea din față a creierului, care ține minte ce ai de făcut acum, are nevoie de o cantitate potrivită de noradrenalină și dopamină. Sub stres puternic cantitatea sare, firul se pierde și preiau comanda părțile care reacționează din reflex. Acelea merg bine sub stres.",
    mechanism:
      "Nu e un întrerupător pus de amigdală. Este o chimie: prea multă noradrenalină pe receptori alfa-1 și prea multă dopamină pe D1 deschid canale HCN, prin cAMP, și neuronii prefrontali nu mai își țin semnalul. Reflexul și obiceiul rămân. De aceea sub frică alegi rapid și greșit, deși „știi” regula când ești liniștit.",
    substrate:
      "Arnsten descrie exact această cascadă. Cortizolul, pe durată mai lungă, întărește amigdala și subțiază funcția prefrontală. Nu o șterge.",
    evidence:
      "Review-ul din 2009 este sinteza de citat. Datele sunt din fiziologie pe animal și din sarcini pe om sub stres. Nu dintr-un tweet.",
    signature: "Știi regula și, cu pulsul sus, faci opusul. Apoi îți construiești motivul.",
    recognize:
      "Dacă greșești doar când ești agitat, nu și când recitești regula pe hârtie, stresul ți-a schimbat felul de a lucra.",
    design:
      "Mută decizia în afara momentelor de agitație. Scrie regula acolo unde mâna ajunge înaintea pulsului.",
    refuse:
      "Nu lua decizii de la oameni pe care îi ții în alarmă și nu numi rezultatul caracterul lor.",
    limits:
      "Un stres moderat poate și ascuți. Curba e inversată în U, nu o prăpastie. „Orice emoție stinge cortexul” este fals.",
    tags: ["arnsten", "noradrenalina", "hcn", "stres", "prefrontal", "2009"],
    related: ["deturnare-amigdala", "control-executiv", "axa-stres"],
    protocols: [
      {
        cite: "Arnsten, Nat. Rev. Neurosci., 2009",
        n: "nu e un experiment cu N citit aici. sinteză de fiziologie",
        result:
          "Stresul acut scoate prefrontalul din modul de lucru prin catecolamine și canale HCN. Amigdala și obiceiul rămân online.",
        status: "ține",
      },
    ],
  }),
  study({
    id: "protocol-centola",
    node: "dmn",
    title: "Unele comportamente trec mai greu prin străini",
    kicker: "Centola, Science, 2010",
    summary:
      "O informație simplă poate circula prin legături slabe. Un comportament costisitor, mai greu. În experimentul lui Centola, înscrierea la un forum de sănătate s-a întins mai bine în rețele grupate, unde același om primea semnalul de la mai mulți, decât în rețele făcute la întâmplare.",
    mechanism:
      "Ideea se numește contagiune complexă: un singur contact nu ajunge mereu, iar același semnal venit din mai multe părți poate cântări mai greu. Granovetter explica de ce legăturile slabe aduc noutăți. Centola propune de ce noutatea nu ajunge mereu ca să schimbi un comportament: s-ar putea să ai nevoie de confirmări de la mai mulți oameni.",
    substrate:
      "Experiment online pe rețele construite, nu pe un creier. Diferența este de topologie: clustering versus legături lungi.",
    evidence:
      "Science, 2010: 1.528 de oameni, șase perechi de rețele. Înscrierea a ajuns în medie la 53,77% în rețelele grupate și la 38,26% în cele făcute la întâmplare. Nu am găsit comparația asta repetată cu oameni. Alt grup a încercat-o pe calculator, în 2025: în cele mai multe situații, rețelele la întâmplare au dus comportamentul la fel de departe sau mai departe. Cele grupate au câștigat cu cel puțin 5% doar în 22% din situații, chiar în condițiile cele mai bune pentru ele. În 200 de sate din Malawi, legătura cu doi oameni instruiți a părut să ajute mai mult decât legătura cu unul, dar diferența nu e sigură.",
    signature:
      "Un mesaj trimis la cât mai mulți străini, și mirarea că nimeni nu și-a schimbat comportamentul.",
    recognize:
      "Dacă adopția apare doar după al doilea și al treilea semnal din același cerc, e contagiune complexă.",
    design:
      "Pentru un comportament, poți începe cu un grup strâns, în care oamenii se văd între ei, dar măsoară dacă prinde. Pentru o știre, legătura slabă ajunge, și tocmai de aceea zvonul o poate lua înaintea obiceiului bun.",
    refuse: "Nu confunda impresia de audiență cu schimbarea unui comportament.",
    limits:
      "Am găsit un singur experiment cu oameni care compară cele două feluri de rețele. Nu orice comportament are același prag. Unele se iau dintr-un singur model prestigios. Măsoară pragul, nu-l presupune.",
    tags: ["centola", "complex", "clustering", "granovetter", "prag", "science"],
    related: ["contagiune-complexa", "praguri", "protocol-brady"],
    protocols: [
      {
        cite: "Centola, Science, 2010",
        n: "1.528 de participanți, șase perechi de rețele",
        result:
          "Înscrierea la forum a ajuns în medie la 53,77% în rețelele grupate și la 38,26% în cele aleatorii. Difuzia în rețelele grupate a fost de peste patru ori mai rapidă.",
        status: "ține",
      },
    ],
  }),
];
