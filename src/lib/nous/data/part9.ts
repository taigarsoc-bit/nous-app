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

export const part9: Entry[] = [
  study({
    id: "protocol-replicare",
    node: "pfc",
    title: "Efectul publicat era, în medie, dublu",
    kicker: "Open Science Collaboration, Science, 2015",
    summary:
      "O sută de studii din trei reviste de psihologie au fost refăcute cu putere mai mare. 97% din originale erau semnificative. 36% din replicări au rămas semnificative. Efectul mediu a căzut de la r = 0,403 la r = 0,197.",
    mechanism:
      "Nu e o conspirație a unei discipline. Este flexibilitatea dinainte de a bloca analiza, plus reviste care publică surpriza. Puterea originală prezice replicarea mai bine decât numele laboratorului. Rezumatul publicat spune 68% combinații semnificative, dacă originalele n-au părtinire. PDF-ul articolului tipărește 51 din 75. Textul de pe pagina Science tipărește 52 din 74, adică 70,3%. Nu e 68 din cele 100 de studii.",
    substrate:
      "Nu e un circuit. Este o proprietate a literaturii: efectul tipărit nu este efectul pe care îl vei găsi data viitoare.",
    evidence:
      "Science, 2015, 349, aac4716. 47% din efectele originale au căzut în intervalul de 95% al replicării. Echipele au judecat subiectiv că 39% au replicat rezultatul. Abaterea standard a replicărilor a fost 0,257, mai largă decât 0,188 la originale.",
    signature: "Un slide cu p < 0,05 și fără interval, predat ca lege.",
    recognize:
      "Dacă fișa nu spune ce s-a întâmplat la replicare, nu ai un mecanism. Ai un număr norocos.",
    design:
      "Învață mărimea care a rămas după refacere, nu pe cea din primul articol. Când citești „crește vânzările cu 30%”, întreabă dacă a mai încercat cineva, plănuiește cu mai puțin de jumătate din câștigul promis și fă proba ta.",
    refuse: "Nu vinde un efect de laborator din 1996 ca pe o constantă a omului.",
    limits:
      "36% nu înseamnă că 64% din psihologie e fals. Înseamnă că pragul de semnificație, singur, nu călătorește. Unele eșecuri sunt de protocol, nu de idee.",
    tags: ["replicare", "nosek", "osc", "reproducere", "criza", "science"],
    related: [
      "protocol-ego",
      "protocol-priming",
      "protocol-mituri",
      "castigatori-intamplatori",
      "blestemul-castigatorului",
      "departe-si-abstract",
    ],
    protocols: [
      {
        cite: "Open Science Collaboration, Science, 2015",
        n: "100 de studii, trei reviste",
        result:
          "Semnificative: 97% originale, 36% replicări. r mediu 0,403 → 0,197. 47% din efectele originale în intervalul replicării. Rezumatul publicat: 68%. PDF-ul articolului: 51 din 75. Textul de pe pagina Science: 52 din 74, 70,3%.",
        status: "ține",
      },
    ],
  }),
  study({
    id: "protocol-backfire",
    node: "pfc",
    title: "Corecția nu îi face, de regulă, mai greșiți",
    kicker: "Nyhan & Reifler, 2010 · Wood & Porter, 2019",
    summary:
      "Se spunea că un fapt care îți lovește tabăra te împinge și mai departe de fapt (în engleză, backfire). Nyhan și Reifler, 2010, l-au văzut în unele condiții: 130 de studenți în 2005, apoi 197 în 2006. În 2006, corecția despre armele din Irak nu a mai inversat conservatorii ca grup. Wood și Porter au testat 52 de corecții pe peste 10.100 de oameni și niciuna nu i-a dus pe oameni în partea opusă.",
    mechanism:
      "Identitatea poate face corecția să doară și să fie respinsă. Asta nu e același lucru cu a te mișca în direcția opusă. În eșantioanele mari, oamenii se apropie de fapt, inclusiv când faptul le contrazice tabăra. Refuzul rămâne. Inversarea nu e legea.",
    substrate:
      "Nu e amigdala care „închide cortexul”. Este motivația de a proteja o identitate, măsurată pe atitudini, nu pe un scaner.",
    evidence:
      "Wood și Porter, Political Behavior, 2019, 41:135–163. Cinci experimente, 10.257 de oameni, 52 de teme. Nicio corecție nu s-a întors împotrivă. Pe întrebarea originală despre armele din Irak, corecția a fost ignorată. Pe o întrebare mai simplă, liberalii au luat-o. Nyhan și Reifler, 2010, rămân cazul din care a plecat legenda.",
    signature: "Sfatul „nu corecta, că se înrăutățește”, dat fără N.",
    recognize:
      "Dacă după corecție media se mișcă spre fapt, corecția nu s-a întors împotrivă. Ai rezistență, poate, și totuși o mișcare.",
    design:
      "Corectează clar, o dată, cu sursa. Nu evita faptul de frica unei inversări pe care eșantionul mare nu o arată.",
    refuse: "Nu lăsa o minciună necorectată de teamă că faptul se întoarce împotriva ta.",
    limits:
      "Oamenii nu devin automat de acord. Se mișcă, în medie, spre enunțul factual. Încrederea, votul și identitatea sunt alte variabile. Un studiu vechi, mic, poate încă găsi inversarea. Nu e regula.",
    tags: ["backfire", "nyhan", "reifler", "wood", "porter", "corectie", "corectura", "fapt"],
    related: ["influenta-continua", "protocol-fals", "inoculare", "protocol-numeracy"],
    protocols: [
      {
        cite: "Nyhan & Reifler, Polit. Behav., 2010",
        n: "130 de studenți în 2005; 197 în 2006, modelele pe 195",
        result:
          "În 2005, conservatorii corectați au crezut mai tare că Irakul avea arme. În 2006, pe taxe, acordul lor a urcat de la 36% la 67%, n=60. Pe Irak, inversarea nu a ținut la conservatori ca grup. Studenți, nu un eșantion național.",
        status: "contestat",
      },
      {
        cite: "Wood & Porter, Polit. Behav., 2019",
        n: "10.257 în total: 3.127, 2.801, 977 și 1.333; apoi 995 pe un panel și 1.024 pe Turk",
        result:
          "52 de teme. Nicio corecție nu a dat backfire. Pe întrebarea lungă despre armele din Irak, corecția a fost ignorată. Pe una mai simplă, liberalii au luat-o. Autorii nu spun că inversarea e imposibilă.",
        status: "ține",
      },
    ],
  }),
  study({
    id: "protocol-burger",
    node: "pfc",
    title: "150 de volți, oprit din etică, tot obediență",
    kicker: "Burger, American Psychologist, 2009",
    summary:
      "Burger n-a mai urcat până la 450 V. S-a oprit la 150, punctul unde victima protestează prima oară. În condiția de bază, 28 din 40 au continuat, adică 70%. În condiția cu un refuz model, 19 din 30, adică 63,3%. La Milgram, în punctul echivalent, erau 82,5%. Diferența față de Milgram nu a fost semnificativă.",
    mechanism:
      "150 V este, în datele lui Milgram, un prag de neîntoarcere: 79% dintre cei care treceau de protestul de acolo mergeau până la capătul generatorului. De aceea o oprire etică tot informează. Modelul care refuză în fața ta nu a redus clar obediența, contrar așteptării. Bărbații și femeile nu au diferit.",
    substrate:
      "Nu există centrul obedienței. Este o scară de pași, o autoritate în halat și o responsabilitate împinsă în sus. Burger a mai spus de trei ori că poți pleca și tot primești banii.",
    evidence:
      "American Psychologist, 2009, 64(1):1–11. Replicare parțială a experimentului 5, oprită la 150 V. 70 de adulți în total: 40 în condiția de bază, 30 în condiția cu refuz model. 28 din 40 au continuat, 70,0%. 19 din 30 au continuat, 63,3%. La Milgram, 33 din 40, 82,5%, după primul protest. Empatia și dorința de control au avut o urmă. Genul, nu.",
    signature: "„Azi nu s-ar mai întâmpla”, spus fără să deschizi articolul din 2009.",
    recognize:
      "Dacă procedura crește în pași mici și nimeni vizibil nu refuză, ești în camera lui Milgram, nu în caracterul cuiva.",
    design:
      "Dreptul de a opri, spus concret, și un refuz vizibil care chiar schimbă norma. Un model slab nu a ajuns.",
    refuse: "Nu construi scara. Nu trata 65% sau 70% ca pe o esență a omului. Este o cameră.",
    limits:
      "Nu s-a măsurat capătul de 450 V. Estimarea se sprijină pe faptul că, la Milgram, cine trecea de 150 mergea de obicei până la capăt. Ecranarea clinică schimbă eșantionul față de anii 1960.",
    tags: ["burger", "milgram", "150", "obedienta", "2009", "replicare"],
    related: ["obedienta", "protocol-milgram", "autoritate"],
    protocols: [
      {
        cite: "Burger, Am. Psychol., 2009, 64:1",
        n: "70 de adulți: 40 în condiția de bază, 30 cu refuz model; oprire la 150 V",
        result:
          "28 din 40 au continuat după protest, 70,0%. Cu refuz model, 19 din 30, 63,3%. La Milgram, 82,5% treceau de același punct. Diferența nu e semnificativă. Genul nu a contat.",
        status: "ține",
      },
      {
        cite: "Milgram, prin Burger, punctul de neîntoarcere",
        n: "dintre cei care treceau de 150 V",
        result:
          "79% mergeau până la 450 V. De aici justificarea de a opri replicarea la primul protest.",
        status: "ține",
      },
    ],
  }),
  study({
    id: "protocol-latane",
    node: "acc",
    title: "Tu ajuți mai rar. Cineva, totuși, intervine",
    kicker: "Darley & Latané, 1968 · Philpot, 2020",
    summary:
      "În cabină, dacă credeai că ești singur cu victima, 85% au raportat criza înainte să se termine. Dacă mai credeai că ascultă patru oameni, 31%. În 219 conflicte reale, filmate, cel puțin un trecător a intervenit în 90,9% din cazuri.",
    mechanism:
      "Cele două cifre nu se bat. Prima este probabilitatea ta, care scade când responsabilitatea se împarte și când nu vezi pe nimeni acționând. A doua este probabilitatea că există măcar unul. Mai mulți martori pot scădea șansa fiecăruia și urca șansa că grupul produce un intervenient. Apatia nu e explicația: cei care n-au sunat tremurau.",
    substrate:
      "Conflict de cingulat: știi că e urgență și cauți dacă îți aparține. În stradă nu e o cabină. Oamenii se văd. Intervenția se poate copia.",
    evidence:
      "Darley și Latané, Journal of Personality and Social Psychology, 1968, 8:377–383. 72 de studenți NYU, 59 femei și 13 bărbați. Doi n-au crezut criza. Analiza pe 70. Înainte de sfârșitul crizei: 11/13 la doi oameni (85%, 52 s), 16/26 la trei (62%, 93 s), 4/13 la șase (31%, 166 s). Până la minutul șase, toți cei singuri cu victima au raportat. În grupul de șase, 62%. Philpot și colegii, American Psychologist, 2020, 75:66–75: 219 clipuri CCTV din Marea Britanie, Olanda și Africa de Sud. 90,9% cu măcar un intervenient. Media, 3,76 intervenienți (SD 3,01). Mai mulți martori, mai mare șansa ca cineva să intre.",
    signature: "„Efectul martorului: nimeni nu ajută.” Jumătate de propoziție, folosită ca lege.",
    recognize:
      "Întreabă ce e măsurat: probabilitatea unei persoane, sau faptul că cineva din cadru face ceva.",
    design:
      "Adresează un om, nu mulțimea. „Tu, cu geaca verde.” Scoți difuzia. Nu convinge oamenii că ajutorul e rar: în stradă, datele spun opusul.",
    refuse: "Nu folosi legenda ca să lași o urgență fără un nume strigat.",
    limits:
      "Cabina din 1968 nu e trotuarul din 2019. CCTV-ul e pe conflicte publice, nu pe un om căzut într-un apartament. 90,9% înseamnă că cineva încearcă ceva, nu că victima e salvată.",
    tags: ["latane", "darley", "philpot", "martor", "spectator", "cctv", "difuzie"],
    related: ["spectator", "conformitate", "protocol-asch"],
    protocols: [
      {
        cite: "Darley & Latané, JPSP, 1968",
        n: "70 analizați, din 72",
        result:
          "Raportare în timpul crizei: 85% singur cu victima, 62% cu încă unul, 31% când mai credeai că sunt patru. Timpi medii: 52 s, 93 s, 166 s.",
        status: "ține",
      },
      {
        cite: "Philpot et al., Am. Psychol., 2020",
        n: "219 conflicte CCTV, trei țări",
        result:
          "Măcar un intervenient în 90,9% din clipuri. Media 3,76. Mai mulți martori au urcat, nu au coborât, șansa ca cineva să intre.",
        status: "ține",
      },
    ],
  }),
  study({
    id: "protocol-loftus",
    node: "hip",
    title: "Verbul a scris viteza și a inventat cioburi",
    kicker: "Loftus & Palmer, 1974",
    summary:
      "Șapte filme în primul experiment. „Smashed” a dat 40,8 mph. „Contacted”, 31,8. În al doilea, un singur film: o săptămână mai târziu, 16 din 50 au văzut cioburi care nu existau, dacă verbul fusese smashed. După hit, 7 din 50. Viteza reestimată: 10,46 mph față de 8,00.",
    mechanism:
      "Întrebarea de după eveniment intră în reconstrucție. Nu e doar o părtinire de răspuns pe loc: în al doilea experiment, oamenii au raportat un detaliu absent. Memoria episodică nu e banda. Este ultima versiune coerentă.",
    substrate:
      "Hipocampul leagă episoade, nu păstrează un fișier sigilat. Sugestia de după eveniment se poate integra în relatare. Nu s-a măsurat aici ștergerea sinapsei.",
    evidence:
      "Journal of Verbal Learning and Verbal Behavior, 1974, 13:585–589. Experimentul 1: 45 de studenți, câte 9 pe verb, șapte filme. Medii: smashed 40,8, collided 39,3, bumped 38,1, hit 34,0, contacted 31,8. F′(5,55) = 4,65, p < 0,005. Experimentul 2: 150 de studenți, câte 50. O săptămână mai târziu, cioburi absente din film: smashed 16/50 (32%), hit 7/50 (14%), fără întrebare de viteză 6/50 (12%). Viteza reestimată: smashed 10,46 mph față de hit 8,00, t(98) = 2,00, p < 0,05.",
    signature: "„Țin minte clar” spus după o întrebare care conținea deja concluzia.",
    recognize:
      "Dacă întrebarea conține verbul violenței, relatarea nu mai e independentă de întrebare.",
    design:
      "Întrebări deschise, fără verb care clasează. Sursa întrebată separat de detaliu: ai văzut, sau ți s-a spus?",
    refuse:
      "Nu planta detalii într-o întrebare către un martor, un copil sau un om speriat și apoi numi răspunsul amintire.",
    limits:
      "Sunt filme scurte, studenți, nu un proces. Efectul arată că formularea mută relatarea. Nu spune ce procent din amintirile reale, de pe stradă, sunt inventate.",
    tags: [
      "loftus",
      "palmer",
      "memorie",
      "martor",
      "marturie",
      "eyewitness",
      "cioburi",
      "verb",
      "1974",
      "smashed",
    ],
    related: ["memorie-falsa", "reconsolidare", "protocol-drm"],
    protocols: [
      {
        cite: "Loftus & Palmer, 1974, exp. 1",
        n: "45 de studenți, 9 pe verb",
        result: "Smashed 40,8 mph, contacted 31,8, aceleași filme. p < 0,005.",
        status: "ține",
      },
      {
        cite: "Loftus & Palmer, 1974, exp. 2",
        n: "150, câte 50; retest la o săptămână",
        result:
          "Un film, nu cele șapte din experimentul 1. Cioburi inexistente: 16/50 după smashed, 7/50 după hit, 6/50 fără întrebare de viteză. Viteza reestimată: smashed 10,46 mph, hit 8,00.",
        status: "ține",
      },
    ],
  }),
  study({
    id: "protocol-drm",
    node: "hip",
    title: "Cuvântul care nu era pe listă",
    kicker: "Roediger & McDermott, 1995",
    summary:
      "Înveți bed, rest, awake. Nu înveți sleep. La recall imediat, sleep apare cu probabilitatea 0,40 în primul experiment și 0,55 în al doilea. Recunoașterea falsă ajunge lângă recunoașterea corectă. Nu a fost nevoie de un interogator.",
    mechanism:
      "Asocierea produce un cuvânt-capcană atât de activat încât sursa lui se pierde. Nu e sugestie externă, ca la Loftus. Este rețeaua semantică care completează. De aceea „țin minte senzația” nu separă itemul prezentat de itemul doar implicat.",
    substrate:
      "Hipocamp și cortex semantic. Eroarea e de sursă: semnalul de familiaritate există, episodul nu. Unele liste o produc masiv, altele aproape deloc.",
    evidence:
      "Journal of Experimental Psychology: Learning, Memory, and Cognition, 1995, 21:803–814. Experimentul 1, 36 de studenți: recall corect 0,65, momeală critică 0,40. Experimentul 2, 30 de studenți: recall corect 0,62, momeală 0,55, iar alarmele false la recunoaștere au fost comparabile cu loviturile corecte. Stadler, Roediger și McDermott, 1999: pe 36 de liste, window și sleep trec de 60% recall fals și de 80% recunoaștere falsă. Lista lui king: 10% recall fals, 27% recunoaștere falsă.",
    signature:
      "Încredere mare pe un detaliu pe care nimeni nu l-a spus, pentru că toate celelalte trăgeau într-acolo.",
    recognize:
      "Dacă amintirea e exact cuvântul care leagă lista, întreabă de sursă, nu de încredere. Încrederea urcă și pe momeli.",
    design:
      "Nu evalua un martor doar prin cât de sigur vorbește. Cere detalii care nu sunt implicate de restul poveștii.",
    refuse:
      "Nu trata o listă de indicii convergente ca pe o observare. Convergența fabrică momeala.",
    limits:
      "Sunt liste de cuvinte, nu autobiografie. Rata depinde de listă, de la 10% la peste 60%. Nu exporta 55% asupra amintirilor de viață.",
    tags: ["drm", "roediger", "mcdermott", "momeala", "falsa", "lista", "1995"],
    related: ["memorie-falsa", "protocol-loftus", "reconsolidare"],
    protocols: [
      {
        cite: "Roediger & McDermott, 1995, exp. 1",
        n: "36 de studenți, 6 liste",
        result:
          "Cuvântul neprezentat a fost reprodus cu probabilitatea 0,40. Cuvintele studiate, 0,65.",
        status: "ține",
      },
      {
        cite: "Roediger & McDermott, 1995, exp. 2",
        n: "30 de studenți, 16 liste",
        result:
          "Recall fals 0,55. La recunoaștere, alarma pe momeală a stat lângă răspunsul corect.",
        status: "ține",
      },
      {
        cite: "Stadler, Roediger & McDermott, 1999",
        n: "36 de liste normate",
        result: "Window și sleep peste 60% recall fals. King, 10%. Efectul nu e o constantă.",
        status: "mic",
      },
    ],
  }),
  study({
    id: "protocol-somn-amigdala",
    node: "amy",
    title: "O noapte albă urcă amigdala cu 60%",
    kicker: "Yoo, Gujar, Hu, Jolesz & Walker, 2007",
    summary:
      "14 oameni au stat treji cam 35 de ore, alți 12 au dormit. La imagini neplăcute, amigdala celor nedormiți, zona din creier care dă alarma, a reacționat cu 60% mai tare și pe o suprafață de circa trei ori mai mare. Legătura ei cu partea din față a creierului, care o ține în frâu, a slăbit. Nesomnul nu stinge gândirea, dă alarma mai tare.",
    mechanism:
      "Somnul nu e odihna unui rezervor de dopamină. Este, aici, cuplajul dintre evaluarea prefrontală și alarma amigdalei. Fără o noapte, aceeași poză negativă primește mai mult câștig și mai puțină frână medială. Un alt articol al aceluiași grup, în același an, arată și că o noapte albă strică encodarea hipocampică de a doua zi. Sunt două costuri, nu un comutator de frică.",
    substrate:
      "Amigdală, prefrontal medial, hipocamp. Current Biology pentru emoție. Nature Neuroscience, 2007, 10:385–392, pentru encodare. Eșantioane mici, de laborator.",
    evidence:
      "Current Biology, 2007. Vârste 18–30, media 24,1. Privare n = 14, control n = 12. +60% magnitudine în amigdală, media stânga-dreapta, t(24) = 3,2, p = 0,004. Volumul activat, de aproximativ trei ori. Conectivitatea cu prefrontalul medial, redusă. Autorii vorbesc de o deconectare prefrontal–amigdaliană, nu de un cortex oprit.",
    signature: "Iritare și alarmă după noaptea albă, apoi explicația că „așa sunt eu”.",
    recognize:
      "Dacă aceeași știre doare altfel după o noapte nedormită, schimbă întâi somnul, nu identitatea.",
    design:
      "Nu pune decizii grele, moderare sau conflict în fereastra de după privare. Nu numi reactivitatea un caracter.",
    refuse:
      "Nu ține oameni în privare ca să le crești reacția la imagini negative și să spui că ai măsurat opinia.",
    limits:
      "n = 26, o noapte, poze, nu un feed. 60% este diferența dintre grupuri în scanner, nu o profeție pentru fiecare om. Nu dovedește că amigdala a preluat creierul.",
    tags: ["yoo", "walker", "somn", "privare", "amigdala", "60", "2007"],
    related: ["somn-deplasare", "deturnare-amigdala", "protocol-arnsten", "axa-stres"],
    protocols: [
      {
        cite: "Yoo et al., Curr. Biol., 2007",
        n: "26, din care 14 privați ~35 h",
        result:
          "+60% activare de amigdală la imagini negative, t(24) = 3,2, p = 0,004. Volum activat ~3×. Cuplaj mai slab cu prefrontalul medial.",
        status: "ține",
      },
      {
        cite: "Yoo et al., Nat. Neurosci., 2007",
        n: "28 de oameni, 14 în fiecare grup",
        result:
          "După circa 35 de ore fără somn, d′ a fost 2,17, față de 2,58 după o noapte de somn. Deficitul raportat e 19%. La encodare, hipocampul posterior a fost mai puțin activ. E alt studiu decât cel cu amigdala.",
        status: "ține",
      },
    ],
  }),
  study({
    id: "protocol-fmri",
    node: "pfc",
    title: "Până la 70% alarme false nu înseamnă 70% articole moarte",
    kicker: "Eklund, Nichols & Knutsson, PNAS, 2016",
    summary:
      "Cercetătorii au luat scanări ale unor oameni care nu făceau nimic și le-au analizat ca și cum ar fi avut o sarcină. O metodă folosită des a „găsit” activitate în creier în până la 70% din cazuri, deși ar fi trebuit în cel mult 5%. Altă metodă, mai strictă, a greșit rar. Titlul din presă a sărit de aici la „toate scanările sunt false”.",
    mechanism:
      "Autocorelația spațială a zgomotului nu e gaussiană, cum presupune corecția clasică pe cluster. De aici inflația. Bug-ul vechi dintr-un pachet a fost o parte din poveste, nu toată. Autorii pachetelor au arătat că, la praguri obișnuite, multe teste stăteau la 20–40%, nu la 70%, și că 70% era vârful, nu media. Corecția din 2016 a scos cifra de 40.000 și a lăsat „un număr de studii”. Nichols a estimat apoi, pe blog, circa 3.500 de lucrări care foloseau pragul de cluster p = 0,01. Corecția însăși nu tipărește 3.500.",
    substrate:
      "499 de controale sănătoase în repaus, folosite ca ipoteză nulă. Circa 3 milioane de analize de grup. Nu e un creier care „nu funcționează”. Este o statistică spațială care dădea clustere prea ușor.",
    evidence:
      "PNAS, 2016, 113:7900–7905. Semnificația articolului spune explicit: până la 70% fals-pozitive față de 5% nominal, pentru pachetele SPM, FSL și AFNI, pe inferență cluster. Voxelwise, conservator. O scrisoare din 2017 și erratum-ul îngustează câți ani de literatură sunt atinși.",
    signature:
      "O pată colorată pe un creier de sticlă, fără corecție și fără N, citită ca locul emoției.",
    recognize:
      "Când citești că „s-a aprins o zonă din creier”, întreabă câți oameni au fost și cum s-au ferit de alarme false. O pată unică la 16 oameni nu e un organ nou.",
    design:
      "Pentru o pretenție despre creier, cere mulți oameni, o metodă care ține la verificări stricte și o presupunere scrisă înainte de a vedea pata.",
    refuse:
      "Nu folosi o figură de activare ca dovadă că omul nu poate gândi. Nici nu arunca toată literatura pentru un titlu.",
    limits:
      "Lucrarea lovește inferența cluster parametrică veche, nu orice rezultat replicat cu altă metodă. Multe efecte motorii și senzoriale sunt banale și nu stau pe acest truc. 70% este un vârf sub nul, nu fracția de adevăr din manual.",
    tags: ["eklund", "fmri", "cluster", "fals", "pnas", "2016", "imagistica"],
    related: ["protocol-mituri", "salienta", "protocol-sm"],
    protocols: [
      {
        cite: "Eklund, Nichols & Knutsson, PNAS, 2016",
        n: "499 controale, ~3 milioane de analize nule",
        result:
          "Clusterul parametric: fals-pozitive până la 70% la un nominal de 5%. Voxelwise: conservator. Cauza principală, forma autocorelației.",
        status: "ține",
      },
      {
        cite: "Corecția și schimbul din PNAS, 2016–2017",
        n: "nu e un experiment cu N citit aici. extrapolare revizuită",
        result:
          "Nu 40.000 de studii automat moarte. Corecția a scos acea cifră. Nichols a estimat apoi circa 3.500 de lucrări cu pragul de cluster p = 0,01. Corecția nu tipărește 3.500. 70% e vârful, nu rata fiecărui articol.",
        status: "contestat",
      },
    ],
  }),
  study({
    id: "protocol-fluenta",
    node: "hip",
    title: "Știi că e fals și tot îl simți puțin mai adevărat",
    kicker: "Fazio, Brashier, Payne & Marsh, 2015",
    summary:
      "Repetiția urcă puțin judecata de adevăr, chiar când omul știe răspunsul corect. În primul experiment, 40 de oameni au dat falsurilor repetate o medie de 3,53, față de 3,26 la cele noi. Efectul a apărut și pe contradicțiile unor lucruri știute.",
    mechanism:
      "Fluența, adică ușurința cu care îți trece o frază prin minte, este un indiciu ieftin. Cunoașterea există în memorie și nu e consultată de fiecare dată. Autorii spun că nu e ignoranță, ci nefolosirea a ce știi, când fraza curge ușor. De aceea o dezmințire care repetă fraza poate lăsa fraza mai netedă decât corecția.",
    substrate:
      "Nu e un centru al adevărului. Este familiaritate, probabil cortex și hipocamp de recunoaștere, folosită ca substitut când nu oprești să verifici.",
    evidence:
      "Journal of Experimental Psychology: General, 2015, 144:993–1002. Experimentul 1, F(1,39) = 13,06, p = 0,001, ηp² = 0,25 pentru falsuri repetate (3,53) față de noi (3,26). Contradicții știute: repetat 2,93 față de nou 2,59, t(39) = 2,93, p = 0,006. Necunoscute: 4,13 față de 3,92, t(39) = 2,79, p = 0,008. Pe norme de cunoaștere: știute repetate 3,41 față de 2,94, t(39) = 5,02. O sinteză din 2026, cu 182 de studii și 31.184 de oameni, arată că afirmațiile repetate par mai adevărate, dar puțin: g = 0,37 după corectarea pentru studiile mici, un efect mic, iar la titluri de știri g = 0,17. În 2020, aceeași autoare principală a încercat pe copii de 5 și 10 ani și pe adulți: repetiția a mers la toate vârstele, iar ce știau deja nu i-a protejat.",
    signature: "„Asta am mai auzit” tratat ca „asta am verificat”.",
    recognize:
      "Dacă încrederea crește după a doua vedere și nu după o sursă, e fluență. Inclusiv când ai știut, odată, că e fals.",
    design:
      "Nu repeta minciuna în titlu ca s-o negi în subsol. Pune faptul adevărat în forma care va fi reluată. Repetiția ajută puțin, dar îl ajută pe oricine o folosește, deci și adevărul.",
    refuse: "Nu satura un spațiu cu o frază falsă doar ca să o „combați” prin repetiție.",
    limits:
      "Primul experiment are 40 de oameni. Mișcarea e pe o scală de judecată, nu pe vot și nu pe convingere identitară. Cunoașterea tot trage media în jos: falsul știut rămâne mai jos decât cel necunoscut. Repetiția nu anulează știința. O sare, uneori.",
    tags: ["fazio", "fluenta", "adevar", "repetitie", "marsh", "2015", "iluzoriu"],
    related: ["adevar-iluzoriu", "protocol-fals", "influenta-continua"],
    protocols: [
      {
        cite: "Fazio et al., JEP:General, 2015, exp. 1",
        n: "40",
        result:
          "Falsuri repetate 3,53 vs noi 3,26, ηp² = 0,25. Și contradicțiile știute se mișcă: 2,93 vs 2,59, p = 0,006.",
        status: "ține",
      },
    ],
  }),
  study({
    id: "protocol-optiuni",
    node: "pfc",
    title: "Prea multe opțiuni, efect mediu zero",
    kicker: "Scheibehenne, Greifeneder & Todd, 2010",
    summary:
      "Se spune că un raft prea lung te blochează. Pe zeci de experimente la un loc, efectul mediu a ieșit aproape zero. Raftul lung strică uneori, mai ales când alegerea e grea sau omul vrea să termine repede.",
    mechanism:
      "Probabil mai multe variante te obosesc când nu știi după ce să alegi. Alteori ajută, pentru că găsești ceva potrivit. Sinteza din 2010 nu a găsit o condiție care să aducă efectul de fiecare dată. Cea din 2015 a găsit patru care îl aduc mai des.",
    substrate:
      "Nu e o scanare a creierului. S-a măsurat dacă oamenii au cumpărat, ce au ales și cât de mulțumiți au fost.",
    evidence:
      "Scheibehenne, Greifeneder și Todd, Journal of Consumer Research, 2010, 50 de experimente, 63 de condiții, 5.036 de oameni: d = 0,02, interval −0,09 până la 0,12. Studiile diferă mult între ele. Iyengar și Lepper, 2000: din 242 de clienți care au trecut pe lângă 24 de gemuri, 60% s-au oprit; din 260 care au trecut pe lângă 6 gemuri, 40% s-au oprit. Dintre cei opriți, au cumpărat 3% (4) la raftul lung și aproape 30% (31) la raftul scurt. Cazul e real, dar nu e regula. Chernev, Böckenholt și Goodman, Journal of Consumer Psychology, 2015, 99 de observații, 7.202 oameni (am citit rezumatul): efectul apare la alegeri grele, opțiuni complicate, preferințe neclare și când omul vrea să termine repede. Long și colegii, Manufacturing & Service Operations Management, 2025, 1,6 milioane de clienți Alibaba care întrebaseră deja de un produs. Mesajul arăta produsul singur sau cu unul, două ori trei asemănătoare: au cumpărat 3,08%, 5,13%, 4,53% și 4,29%. Pe un site de călătorii, lista mai scurtă i-a ajutat pe unii și pe alții nu (Aparicio și colegii, 2025, rezumat citit).",
    signature: "„Mai puține opțiuni, mereu”, scris pe un produs care are oricum un singur plan.",
    recognize:
      "Dacă oamenii se blochează fiindcă nu pot compara, le lipsește un criteriu. Un raft mai scurt nu rezolvă asta.",
    design:
      "Ordonează și spune după ce să aleagă omul. Nu tăia raftul doar de teamă că e prea lung. Într-un mesaj cu recomandări, pornește de la două produse și compară cu trei.",
    refuse: "Nu ascunde variantele mai ieftine sub cuvânt că „prea multe opțiuni încurcă”.",
    limits:
      "Media zero nu înseamnă că niciun raft nu obosește. Strică mai des când alegerea e grea, opțiunile sunt complicate, omul nu știe ce vrea sau vrea să termine repede. Testul Alibaba e pe oameni care întrebaseră deja de un produs, nu pe oricine.",
    tags: ["scheibehenne", "alegere", "paradox", "optiuni", "meta", "2010", "iyengar"],
    related: [
      "arhitectura-alegerii",
      "meniu-algoritmic",
      "protocol-replicare",
      "momeala-pe-raft",
      "pachetul-mediu",
    ],
    protocols: [
      {
        cite: "Scheibehenne, Greifeneder & Todd, JCR, 2010",
        n: "50 de experimente, 63 de condiții, 5.036 de oameni",
        result:
          "d mediu = 0,02, interval −0,09 până la 0,12. Efectul de supraîncărcare nu este legea.",
        status: "mic",
      },
      {
        cite: "Iyengar & Lepper, JPSP, 2000, studiul 1",
        n: "242 de clienți au trecut pe lângă 24 de gemuri, 260 pe lângă 6",
        result:
          "S-au oprit 60% la raftul lung și 40% la cel scurt. Dintre cei opriți, au cumpărat 3% (4) și aproape 30% (31). Cazul din magazin e real. Media pe studii rămâne lângă zero.",
        status: "contestat",
      },
      {
        cite: "Chernev, Böckenholt & Goodman, J. Consumer Psychology, 2015",
        n: "99 de observații, 7.202 oameni",
        result:
          "Meta-analiză (am citit rezumatul). Patru condiții aduc efectul: alegere grea, opțiuni complicate, preferințe neclare și dorința de a termina cu efort puțin. Ținând cont de ele, efectul total iese semnificativ, invers față de meta-analiza din 2010.",
        status: "contestat",
      },
      {
        cite: "Long et al., Manufacturing & Service Operations Management, 2025",
        n: "1,6 milioane de clienți ai magazinelor Alibaba",
        result:
          "Test cu tragere la sorți, pe mesaje trimise celor care întrebaseră de un produs. Mesajul arăta produsul singur sau cu unul, două ori trei asemănătoare. Au cumpărat ceva din listă 3,08%, 5,13%, 4,53% și 4,29%. Până la 64% din scădere vine de la oameni care nu au mai deschis niciun produs.",
        status: "mic",
      },
    ],
  }),
  study({
    id: "protocol-dunning",
    node: "pfc",
    title: "Percentila 12, estimată ca 62",
    kicker: "Kruger & Dunning, 1999",
    summary:
      "În patru studii, pe umor, gramatică și logică, sfertul cu cele mai slabe scoruri s-a plasat în jurul percentilei 62, adică peste 62 de oameni din 100. Scorul real era în jurul percentilei 12. Autorii spun că nepriceperea îți ia și putința de a-ți vedea nepriceperea. Graficul e real, dar o parte din el, poate cea mai mare, vine din felul în care e calculat. Studiile bune nu sunt de acord cât rămâne.",
    mechanism:
      "Ca să vezi o greșeală îți trebuie, uneori, aceeași competență care te face să n-o faci. Asta e teza. Critica din 2002 arată că regresia spre medie (cine are un scor foarte mic se estimează ușor mai sus), plus tendința generală de a te crede peste medie, poate desena același tip de grafic fără ca cei slabi să fie orbi la propria nepricepere. Cei foarte buni se subestimează și ei. Povestea populară păstrează doar jumătatea de jos și o transformă în insultă.",
    substrate:
      "Metacogniție prefrontală, acolo unde există. Experimentele sunt teste de performanță și estimări, nu scanări.",
    evidence:
      "Journal of Personality and Social Psychology, 1999, 77:1121–1134. Patru studii. Cvartila de jos, adică sfertul cu cele mai slabe scoruri: performanță în jur de percentila 12, estimare în jur de 62. Antrenamentul care chiar urca priceperea i-a ajutat să își vadă limita. Nu cita un coeficient de corelație care nu e în această frază: articolul dă percentile, nu un r unic pentru toată lumea. Alt grup a încercat din nou, în 2021, cu circa 4.000 de oameni în fiecare din două studii: cei slabi își dădeau mai greu seama dacă au răspuns corect. Alte două echipe au ajuns la altceva. În 2020, pe 929 de oameni, cei slabi nu s-au judecat mai prost decât cei buni, iar în 2022, pe 151 de oameni, graficul venea aproape tot din scorurile la test.",
    signature: "„Dunning-Kruger” aruncat ca diagnostic către cineva care nu e de acord.",
    recognize:
      "Ca să vezi dacă cineva își cunoaște nivelul, întreabă-l la fiecare răspuns dacă crede că l-a nimerit, pe o sarcină cu răspuns corect. Graficul pe grupe de scor nu ajunge singur: o parte din el iese din calcul. Dacă vrei insulta, nu e protocolul.",
    design:
      "Arată oamenilor criteriul și rezultatul, nu eticheta. În studiul din 1999, oamenii și-au văzut mai bine limita după ce au învățat să facă mai bine sarcina.",
    refuse:
      "Nu folosi numele ca armă de statut. Nu decide competența cuiva din încrederea cu care vorbește.",
    limits:
      "Percentilele sunt din sarcinile acelea, pe studenți. Nu sunt o lege a tuturor domeniilor. Explicația cu nepriceperea care te împiedică să-ți vezi nepriceperea e contestată. O parte din grafic apare din calcul: cine are un scor foarte mic la un test se estimează ușor mai sus, fiindcă mai jos aproape nu are unde.",
    tags: ["dunning", "kruger", "percentila", "calibrare", "1999", "metacognitie"],
    related: ["protocol-replicare", "atribuire", "protocol-numeracy"],
    protocols: [
      {
        cite: "Kruger & Dunning, JPSP, 1999",
        n: "65, 45, 84 și 140 de studenți, în patru studii",
        result:
          "Rezumatul pe cele patru studii: coada de jos era la percentila 12 și s-a estimat la 62. La umor, N=65, aceeași coadă (16 oameni) s-a estimat la 58. La logică, N=45, scorul estimat a fost 62.",
        status: "ține",
      },
      {
        cite: "Critica prin regresie spre medie, 2002",
        n: "nu e un experiment cu N citit aici. reevaluare statistică",
        result:
          "Același desen poate ieși din regresie și din „mai bun decât media”, fără un deficit metacognitiv special. Teza mecanismului rămâne deschisă.",
        status: "contestat",
      },
    ],
  }),
  study({
    id: "protocol-schiller",
    node: "amy",
    title: "Zece minute, nu șase ore",
    kicker: "Schiller, Monfils, Raio, LeDoux & Phelps, 2010",
    summary:
      "În 2010, oamenilor care învățaseră să se teamă de un pătrat colorat li s-a amintit de el, iar la 10 minute după li s-a arătat de multe ori fără să pățească nimic. Frica nu s-a mai întors. La 6 ore după, sau fără reamintire, s-a întors. O reanaliză din 2020 a numit rezultatul nesigur când nu mai scoți din calcul aceiași oameni.",
    mechanism:
      "Reconsolidarea: recuperarea face urma labilă pentru o fereastră scurtă. Informația nouă, extincția, poate intra în urmă, nu doar peste ea. De aceea 10 minute și 6 ore nu sunt același tratament. Efectul a fost selectiv pentru stimulul reactivat, nu pentru un altul învățat în aceeași zi. Nu e ștergere garantată. Este o actualizare în fereastră.",
    substrate:
      "Conductanță a pielii, șoc la încheietură, doi stimuli vizuali. Amigdală implicată de literatura de condiționare, nu desenată aici ca o pată unică. Nature, 2010, 463:49–53.",
    evidence:
      "Experimentul 1 a analizat 65 de oameni, câte 20, 23 și 22 pe grup. Experimentul 2 a analizat 18. Extincția la 10 minute: t = 0,28. Fără reamintire: t = 2,69. La 6 ore: t = 2,66. Autorii au raportat persistență pe 19 din 65. Chalkia, Cortex, 2020, a reanalizat experimentul 1: 65, 74, 35 și 84, după criteriul de excludere. Pe eșantionul complet, diferența dintre grupuri a dispărut.",
    signature:
      "„Trauma se șterge dacă o redeschizi.” Fără fereastră, fără stimul precis, fără măsură.",
    recognize:
      "Dacă metoda nu separă 10 minute de 6 ore, nu e protocolul lui Schiller. E o poveste despre uitare.",
    design:
      "Pentru o frică de laborator, contează când vii cu informația nouă după reactivare. Nu promite asta ca tratament de traumă.",
    refuse:
      "Nu redeschide o amintire traumatică ca să o „rescrii” fără un cadru clinic. Laboratorul nu îți dă voie.",
    limits:
      "Șoc pe piele, pătrate colorate, conductanță. Nu e PTSD. Traducerea clinică nu e închisă. Un an este urmărirea raportată de autori, nu o garanție. Reanaliza din 2020 a găsit că diferența dintre grupuri depinde de criteriul de excludere.",
    tags: ["schiller", "reconsolidare", "phelps", "ledoux", "extinctie", "2010", "fereastra"],
    related: ["reconsolidare", "protocol-sm", "conditionare-clasica"],
    protocols: [
      {
        cite: "Schiller et al., Nature, 2010, 463:49",
        n: "experimentul 1: 65 analizați, câte 20, 23 și 22 pe grup; experimentul 2: 18",
        result:
          "Extincția la 10 minute după reamintire a blocat revenirea spontană a fricii, t = 0,28. Fără reamintire, t = 2,69. La 6 ore, t = 2,66. Autorii au raportat persistență de cel puțin un an pe 19 din 65.",
        status: "contestat",
      },
      {
        cite: "Chalkia, Van Oudenhove & Beckers, Cortex, 2020",
        n: "reanaliză pe datele lui Schiller: 65, 74, 35 și 84 în experimentul 1, după criteriul de excludere",
        result:
          "Cu excluderile originale, tiparul din interiorul grupului a putut fi reprodus. Cu criterii principiale sau pe eșantionul complet, diferența de revenire între grupuri a dispărut. Autorii au numit rezultatele din 2010 nesigure.",
        status: "contestat",
      },
    ],
  }),
  study({
    id: "protocol-zambet",
    node: "ins",
    title: "Pixul a murit. Fața făcută voit, nu",
    kicker: "Many Smiles Collaboration, 2022",
    summary:
      "3.878 de oameni, 19 țări. O față mimată a urcat fericirea relatată cu 0,49 puncte. O acțiune facială voluntară, cu 0,40. Pixul ținut în dinți, metoda lui Strack, a dat 0,04, iar intervalul trece prin zero. Bayes susține nulul pe pix.",
    mechanism:
      "Feedback-ul facial nu e „zâmbește și creierul te crede” în orice variantă. Când postura e clară și făcută de om, apare un plus mic pe scala de fericire. Când manipularea trebuie să fie nebăgată de seamă, ca pixul, efectul din 1988 nu stă în picioare. Cele 17 laboratoare ale lui Wagenmakers, 2016, deja spuseseră asta despre pix. Colaborarea din 2022 desparte metoda moartă de un efect mic, pe față intenționată.",
    substrate:
      "Raport subiectiv, nu un hormon și nu o amigdală. Interocepția feței poate intra în evaluare când gestul e explicit. Nu rescrie o dispoziție clinică.",
    evidence:
      "Nature Human Behaviour, 2022. Mimică: diferență 0,49, CI 95% [0,36, 0,61]. Acțiune voluntară: 0,40 [0,23, 0,56]. Pix: 0,04 [−0,07, 0,15], BF10 între 0,11 și 0,17, adică datele favorizează nulul. Diferențele sunt pe scala lor, cam 8% și 7% din interval pentru primele două, sub 1% pentru pix.",
    signature: "Exercițiul cu pixul, predat încă, după ce replicarea l-a îngropat.",
    recognize:
      "Dacă demonstrația depinde să nu știi că ții un zâmbet, e varianta care a murit. Dacă îți cer să faci fața, efectul e mic și real în acest registru.",
    design:
      "Nu promite o schimbare de dispoziție dintr-un truc nevăzut. Un gest explicit poate muta un raport cu o fracțiune de punct. Atât.",
    refuse: "Nu vinde pixul, și nu vinde nici zâmbetul forțat ca tratament.",
    limits:
      "Este fericire relatată pe moment, în laborator. Nu e depresie, nu e o zi întreagă, nu e un feed. Efectul pe față voit e mic. A-l numi revoluție e tot o exagerare.",
    tags: ["zambet", "strack", "coles", "facial", "pix", "2022", "wagenmakers"],
    related: ["protocol-mituri", "interoceptie", "reglare-emotie"],
    protocols: [
      {
        cite: "Many Smiles, Nat. Hum. Behav., 2022",
        n: "3.878, 19 țări",
        result: "Mimică +0,49, acțiune voluntară +0,40. Ambele intervale stau deasupra lui zero.",
        status: "mic",
      },
      {
        cite: "Aceeași colaborare, condiția cu pixul",
        n: "3.878, analiză separată",
        result: "Diferență 0,04, interval −0,07 până la 0,15. BF10 0,11–0,17, în favoarea nulului.",
        status: "mort",
      },
    ],
  }),
  study({
    id: "protocol-prosop",
    node: "acc",
    title: "Prosopul refolosit: „așa fac ceilalți” nu merge mereu",
    kicker: "Goldstein, Cialdini & Griskevicius, 2008",
    summary:
      "Într-un hotel american, mesajul că majoritatea oaspeților refolosesc prosopul a mers mai bine decât apelul pentru mediu, iar „în camera aceasta” și mai bine. În alte hoteluri nu a ieșit la fel.",
    mechanism:
      "Ce fac oamenii din locul în care ești și tu pare, probabil, mai mult despre tine decât ce face toată lumea. Așa explică Goldstein și colegii rezultatul lor. În alte hoteluri, ideea nu s-a confirmat clar.",
    substrate:
      "Nu e o scanare a creierului. S-a numărat câți oaspeți au refolosit măcar un prosop.",
    evidence:
      "Journal of Consumer Research, 2008, 35:472–482. Experimentul 1: 1.058 de ocazii în 190 de camere, pe 80 de zile; analiza pe prima zi eligibilă. Norma descriptivă: 44,1%, față de 35,1% la apelul de mediu, χ²(1, N=433) = 3,72, p = 0,05, φ = 0,09. Experimentul 2: 1.595 de ocazii, 53 de zile. Normele descriptive împreună: 44,5%, față de 37,2% mesajul de mediu, χ²(1, N=1.595) = 4,94, p = 0,03. Norma din camera aceasta: 49,3%, față de 42,8% la celelalte trei norme descriptive, χ²(1, N=1.318) = 4,18, p < 0,05, φ = 0,06. Celelalte norme: cetățean 43,5%, gen 40,9%, oaspete 44,0%. Bohner și Schlüter, PLOS ONE, 2014, două hoteluri din Germania, N = 724 și N = 204: norma nu a bătut mesajul de mediu, iar în primul hotel „camera aceasta” a ieșit sub „oaspeții hotelului”, 78,0% față de 85,6%, p = 0,017. Scheibehenne și colegii, Psychological Science, 2016: niciuna dintre cele cinci repetări nu e clară singură, dar toate cele șapte experimente la un loc dau dreptate normei. Socotite din nou, dau circa 6 puncte în plus, cu interval de la 2,5 la 9,5 (van der Linden și Chryst, 2017). Carlsson și colegii, 2017, contestă felul în care au fost adunate și socotesc dovada neclară.",
    signature: "Un afiș cu „toți fac așa”, pus fără ca cineva să fi numărat.",
    recognize:
      "Dacă mesajul descrie un grup din care omul nu simte că face parte, nu are de ce să-l miște.",
    design:
      "Spune ce fac oamenii din același loc doar când e adevărat și numărat. Un mesaj simplu despre mediu merge și el: în două hoteluri din Germania a mers cel puțin la fel de bine.",
    refuse: "Nu inventa „majoritatea face așa”. Dacă nu ai numărat, nu scrie.",
    limits:
      "În alte hoteluri nu a ieșit la fel, mai ales partea cu „camera aceasta”. Dacă efectul există, e mic: adunate, experimentele dau circa 6 puncte, nu cele 9 din primul. E vorba de un prosop, un gest care nu costă nimic: nu muta cifra la vot, la vaccin sau la vânzări.",
    tags: ["goldstein", "cialdini", "prosop", "norma", "provincial", "hotel", "2008"],
    related: ["norme-dovada", "conformitate", "identitate-sociala"],
    protocols: [
      {
        cite: "Goldstein, Cialdini & Griskevicius, JCR, 2008, exp. 1",
        n: "433 de ocazii în prima zi eligibilă, din 190 de camere",
        result:
          "Norma descriptivă: 44,1% au refolosit măcar un prosop, față de 35,1% la apelul de mediu. φ=0,09. Efectul e mic.",
        status: "contestat",
      },
      {
        cite: "Goldstein, Cialdini & Griskevicius, JCR, 2008, exp. 2",
        n: "1.595 de ocazii, 53 de zile",
        result:
          "Norma din camera aceasta: 49,3% au refolosit măcar un prosop, față de 42,8% la celelalte trei norme descriptive luate împreună. χ²(1, N=1.318) = 4,18, p < 0,05, φ = 0,06. Normele descriptive împreună: 44,5%, față de 37,2% mesajul de mediu.",
        status: "contestat",
      },
      {
        cite: "Bohner & Schlüter, PLOS ONE, 2014",
        n: "724 și 204 ocazii, două hoteluri din Germania",
        result:
          "Norma nu a mers mai bine decât mesajul obișnuit de mediu: 81,9% față de 83,7% în primul hotel, 76,5% față de 93,3% în al doilea. „Camera aceasta” a ieșit sub „oaspeții hotelului” în primul, 78,0% față de 85,6%, și deasupra în al doilea, 82,0% față de 71,8%, dar nesigur. Cei mai mulți refoloseau oricum prosopul.",
        status: "contestat",
      },
    ],
  }),
  study({
    id: "protocol-facebook",
    node: "str",
    title: "Patru săptămâni fără Facebook: 0,09 abateri",
    kicker: "Allcott, Braghieri, Eichmeyer & Gentzkow, 2020",
    summary:
      "Înainte de alegerile americane din 2018, oameni plătiți să își închidă Facebook patru săptămâni au câștigat 0,09 abateri standard la un indice de bunăstare. Au eliberat cam o oră pe zi. Au știut mai puține știri. Au fost mai puțin polarizați pe evenimente. Nu e un detox de dopamină.",
    mechanism:
      "Ce se măsoară este substituția timpului și a atenției, nu golirea unui rezervor. O parte din oră s-a dus în televizor singur, o parte în oameni din casă. Polarizarea a scăzut odată cu informația: mai puțin feed a însemnat și mai puțină știre factuală. După experiment, cererea pentru Facebook a căzut, iar disponibilitatea de a plăti pentru săptămânile 5–8 a scăzut cu până la 14%. Surplusul calculat pe prețuri vechi era umflat de obișnuință.",
    substrate:
      "Striat și obicei de verificare, plus rețea socială reală. Studiul e de teren, nu de scanner. Indicele de bunăstare vine din scale, nu dintr-un voxel.",
    evidence:
      "American Economic Review, 2020, 110(3):629–676. J-PAL: circa 1.600 de utilizatori din SUA, 102 de dolari pentru dezactivare, 90% nu au reactivat în cele patru săptămâni. Oră eliberată, în medie. Indice de bunăstare +0,09 SD, cam 25–40% din efectul unor intervenții psihologice scurte, după comparația autorilor. Știri și polarizare, ambele în jos.",
    signature: "„Am stat o lună fără telefon și mi-am resetat dopamina.” Nu asta s-a măsurat.",
    recognize:
      "Dacă după pauză te simți puțin mai bine și știi mai puțin din lume, ești în rezultatul lor, nu într-o renaștere.",
    design:
      "O pauză poate fi un experiment personal cu un efect mic așteptat. Măsoară somn, dispoziție și ce ai pierdut ca informație. Nu vinde resetarea chimică.",
    refuse: "Nu promite că închiderea unei aplicații repară depresia. 0,09 SD nu e un tratament.",
    limits:
      "Eșantion plătit, o platformă, patru săptămâni, America, 2018. Mesajele zilnice de bunăstare au fost pozitive, dar nesemnificative. Cine nu e pe Facebook nu e în studiu. Cine depinde de el pentru muncă, nici atât.",
    tags: ["allcott", "facebook", "dezactivare", "bunastare", "2020", "polarizare", "0.09"],
    related: ["protocol-orben", "fomo", "scroll-infinit", "aparare-feed"],
    protocols: [
      {
        cite: "Allcott et al., AER, 2020",
        n: "circa 1.600, patru săptămâni, 90% complianță",
        result:
          "Bunăstare +0,09 SD. Cam o oră pe zi eliberată. Mai puține știri, mai puțină polarizare pe evenimente. Disponibilitatea de a plăti după, până la −14%.",
        status: "mic",
      },
      {
        cite: "Allcott et al., American Economic Journal: Economic Policy, 2026",
        n: "19.857 de utilizatori de Facebook și 15.585 de Instagram",
        result:
          "Șase săptămâni fără Facebook: starea mai bună cu 0,060 abateri; fără Instagram, cu 0,041. Comparați cu oameni care au făcut o săptămână de pauză. Am citit rezumatul.",
        status: "mic",
      },
    ],
  }),
  study({
    id: "protocol-acuratete",
    node: "pfc",
    title: "Distribuie fără să se uite la adevăr",
    kicker: "Pennycook, Epstein, Mosleh, Rand, Nature, 2021",
    summary:
      "Că un titlu e adevărat sau fals schimbă mult nota pe care i-o dau oamenii când îi întrebi dacă e corect, dar schimbă puțin ce vor să distribuie. Ei spun că vor să distribuie doar ce e adevărat. Un îndemn scurt, „e corect?”, îi ajută puțin să aleagă mai bine, iar uneori deloc. Într-un singur model, al unei singure echipe, neatenția explică 51% din distribuire, confuzia 33%, preferința pentru fals 16%.",
    mechanism:
      "În modelul autorilor, cauza principală nu e „oamenii își iubesc minciuna”. Este o atenție mutată pe identitate, pe amuzament, pe tabără. Preferința declarată pentru adevăr nu se aplică dacă adevărul nu e în cadru în secunda în care apeși. Întrebarea „e corect?” o poate aduce înapoi în act. De aceea partizanatul nu e singura poveste, și nici nu dispare.",
    substrate:
      "Control prefrontal pus pe criteriul care e activ acum. Dacă criteriul activ e grupul, adevărul rămâne disponibil și nefolosit. La fel ca fluența, doar că aici criteriul poate fi chemat înapoi cu o întrebare.",
    evidence:
      "Nature, 2021, 592:590–595. Patru experimente de sondaj și unul de teren pe Twitter. În studiul 3, cu 727 de oameni, îndemnul a ajutat puțin la alegerea între adevărat și fals: b = 0,053, între 0,032 și 0,074. În studiul 4, cu 780 de oameni, b = 0,065. Și pe Twitter calitatea a urcat; numărul de oameni de acolo nu e notat aici. Împărțirea din modelul lor: neatenție 51,2% (între 38,4 și 62,0), confuzie 33,1% (între 25,1 și 42,4), preferință 15,8% (între 11,1 și 21,5). Nu am găsit altă echipă care s-o fi verificat. Alt grup a repetat, în 2021, un studiu mai vechi al echipei, cu 1.583 de oameni: întâi nu s-a văzut nimic, apoi, cu toți adunați, un efect mic. În 2024, altă echipă a folosit chiar îndemnul din studiul 3, într-un test cu 4.900 de oameni, iar dorința de a distribui postări false nu a scăzut clar. Sinteza autorilor, cu 26.863 de oameni, găsește o scădere de 10%.",
    signature: "Concluzia că distribuirea dovedește credința. Articolul spune că nu o dovedește.",
    recognize:
      "Dacă omul judecă bine când îl întrebi și distribuie prost când nu îl întrebi, problema poate fi unde îi stă atenția, nu o convingere secretă.",
    design:
      "Pune întrebarea „e corect?” în calea degetului, înainte de buton, nu într-un regulament pe care nu îl citește nimeni. Câștigul e mic, deci adaugă și un sfat de citire critică: într-un test cu 33.233 de oameni, încă neverificat de alți cercetători, astfel de sfaturi au mers mai bine decât îndemnul. Nu e suficient contra unei identități puternice.",
    refuse:
      "Nu folosi rezultatul ca să spui că dezinformarea e doar neatenție și deci inofensivă. 16% preferință tot e acolo. Și confuzia e reală.",
    limits:
      "Intervenția e mică, uneori nu se vede deloc și depinde de un moment de atenție. Împărțirea 51%, 33%, 16% vine dintr-un singur model al unei singure echipe. Sunt titluri, nu conversații lungi. Nu oprește pe cine caută activ o minciună utilă taberei.",
    tags: ["pennycook", "rand", "acuratete", "distribuit", "nature", "2021", "dezinformare"],
    related: ["protocol-fals", "protocol-fluenta", "protocol-backfire", "meniu-algoritmic"],
    protocols: [
      {
        cite: "Pennycook et al., Nature, 2021, studiile 3 și 4",
        n: "727 și 780",
        result:
          "Indemnul către acuratețe urcă discriminarea la distribuire. b = 0,053 și 0,065. Ambele intervale stau deasupra lui zero.",
        status: "ține",
      },
      {
        cite: "Aceeași lucrare, descompunerea distribuirii",
        n: "nu e un experiment cu N citit aici. model pe titluri",
        result: "Neatenție 51,2%, confuzie 33,1%, preferință pentru conținutul fals 15,8%.",
        status: "ține",
      },
    ],
  }),
  study({
    id: "protocol-halo",
    node: "pfc",
    title: "Căldura a mutat și fața, și accentul",
    kicker: "Nisbett & Wilson, JPSP, 1977",
    summary:
      "Același profesor, două interviuri. Când a fost cald, studenții l-au plăcut mai mult și i-au găsit aspectul, gesturile și accentul mai plăcute. Când a fost rece, aceleași trăsături au devenit iritante. În studiul din 1977, mulți au crezut că impresia generală nu le-a mutat notele. La o repetare din 1981, oamenii și-au dat seama de influență.",
    mechanism:
      "Evaluarea globală colorează atributele pe care omul crede că le judecă separat. Nu e doar o medie a trăsăturilor. Este o lectură în care simpatia schimbă ce vezi la față, la gest și la accent. Uneori omul e convins că a judecat fiecare trăsătură separat, alteori își dă seama că l-a mutat simpatia.",
    substrate:
      "Nu e un scaner. Este o judecată pe scală, după un interviu filmat. Impresia de ansamblu intră în evaluarea detaliului înainte ca omul să poată spune de unde a venit.",
    evidence:
      "Journal of Personality and Social Psychology, 1977, 35:250–256. 118 studenți de la Michigan, 62 bărbați și 56 femei. Pe scala de la 1 la 8, media de simpatie a fost 5,48 în condiția caldă și 3,18 în cea rece, t = 8,62, df = 117, p < 0,00001. Aspectul: t = 4,71. Gesturile: t = 4,06. Accentul: t = 3,78. Autorii spun că majoritatea celor din condiția caldă au găsit aspectul plăcut, iar majoritatea celor din condiția rece l-au găsit iritant. Nu pun aici procentele din figură: extrasul le dă aproximativ, nu ca cifre de tabel. Alt grup a repetat studiul în 1981 (am citit rezumatul), cu 102 participanți în primul experiment: de data asta, oamenii și-au dat seama că impresia generală le-a influențat notele. Partea despre față a ieșit și într-un alt fel de studiu, în 2023, la 457 de adulți: aceeași față a părut mai atrăgătoare când omul fusese descris ca foarte cinstit.",
    signature: "„Nu m-a influențat simpatia. Doar aspectul lui era neplăcut.”",
    recognize:
      "Dacă după o impresie bună toate detaliile par bune, sau după una rea toate par rele, cere judecata pe fiecare detaliu înainte de verdict.",
    design:
      "Separă criteriile. Notează aspectul, gestul și conținutul înainte să scrii impresia de ansamblu.",
    refuse:
      "Nu folosi o singură trăsătură plăcută ca să vinzi restul, și nu trata o primă impresie ca pe o măsurătoare.",
    limits:
      "Că oamenii nu-și dau seama de influență s-a văzut în 1977, dar nu și la repetarea din 1981, iar autorii ei spun că datele nu hotărăsc cine are dreptate. În 1977 au fost studenți, un singur profesor filmat, un campus. Studiul arată că impresia globală mută notele pe atribute. Studiul din 2023 sprijină partea despre față; gesturile și accentul nu le măsoară. Nu dă un procent universal pentru angajări sau pentru vot.",
    tags: ["halo", "efectul halo", "nisbett", "wilson", "impresie", "1977"],
    related: ["confirmare", "protocol-dunning", "disponibilitate"],
    protocols: [
      {
        cite: "Nisbett & Wilson, JPSP, 1977",
        n: "118 studenți, 62 bărbați și 56 femei",
        result:
          "Simpatia: 5,48 în condiția caldă, 3,18 în cea rece, t = 8,62. Aspectul, gesturile și accentul s-au mutat în aceeași direcție. Mulți au negat că simpatia le-a mutat notele.",
        status: "ține",
      },
    ],
  }),
  study({
    id: "protocol-marshmallow",
    node: "pfc",
    title: "Bezeaua ține de atenție. Predicția lungă s-a micșorat",
    kicker: "Mischel, Ebbesen & Zeiss, 1972 · Watts, Duncan & Quan, 2018",
    summary:
      "În 1972, copiii care vedeau recompensa și nu aveau cu ce să-și mute atenția au așteptat sub jumătate de minut. Cu o jucărie, media a fost 8,59 minute. Cu gânduri distractive, 12,12. Predicția că așteptarea de la 4 ani prezice notele de mai târziu a ieșit mult mai mică într-un eșantion mai mare, și a dispărut când s-au controlat abilitățile de la aceeași vârstă.",
    mechanism:
      "Așteptarea nu e un test de caracter gol. În laboratorul din 1972, ce conta era dacă atenția stătea pe recompensă sau era mutată. Când copiii au fost puși să se gândească la recompensă, chiar acoperită, așteptarea a scăzut. Legătura cu rezultatele de peste ani e altă întrebare: o corelație mică, tăiată de mediul familial și de ce știa deja copilul.",
    substrate:
      "Nu e un scaner. Este timpul până când copilul sună clopoțelul, apoi, în studiul din 2018, note și comportament raportat de mamă. Autocontrolul de moment și predicția pe termen lung nu sunt aceeași măsură.",
    evidence:
      "Mischel, Ebbesen și Zeiss, JPSP, 1972, 21:204–218. Experimentul 1: 50 de copii de la grădinița Bing, 25 de băieți și 25 de fete, câte 10 pe condiție. Fără distractor, media a fost sub jumătate de minut și niciun copil nu a așteptat cele 15 minute. Cu jucărie, 8,59 minute. Cu gânduri distractive, 12,12. În condițiile cu distractor, jumătate au așteptat până la capăt. Experimentul 3: 16 copii; când recompensa era acoperită și li s-a cerut să se gândească la ea, media a fost 0,78 minute, față de 12,86 fără instrucțiune și 14,48 la „gândește-te la ceva distractiv”. Watts, Duncan și Quan, Psychological Science, 2018: eșantion analitic 918, analiza principală pe 552 de copii ai căror mame nu terminaseră facultatea. La 15 ani, asocierea brută cu performanța a fost β = 0,24. Cu controale timpurii, 0,08. Cu controale de la 54 de luni, 0,05, p = 0,140. Pe comportament, aproape nicio legătură, nici fără controale. Watts notează că Shoda, Mischel și Peake raportaseră r = 0,57 la matematică și r = 0,42 la verbal, pe urmărirea mică.",
    signature:
      "„A așteptat bezeaua, deci va reuși.” Laboratorul a măsurat întâi atenția, nu destinul.",
    recognize:
      "Dacă cineva vinde testul ca pe un verdict despre copil, cere eșantionul și controalele. Așteptarea de moment nu e nota de peste zece ani.",
    design:
      "Mută atenția de pe recompensă când vrei să aștepți. Nu transforma o medie de laborator într-o etichetă.",
    refuse:
      "Nu folosi testul ca să clasezi copii și nu promite că antrenarea așteptării le schimbă viața.",
    limits:
      "1972 e o grădiniță de campus, grupuri de câte 10. 2018 e o replicare conceptuală, cu plafon la 7 minute, nu protocolul original de 15 sau 20. Asocierea brută există. După controalele de la aceeași vârstă, pe performanța de la 15 ani, nu mai e semnificativă.",
    tags: ["marshmallow", "bezea", "mischel", "watts", "amanare", "gratificare", "1972", "2018"],
    related: ["protocol-ego", "inca-unul", "protocol-lally"],
    protocols: [
      {
        cite: "Mischel, Ebbesen & Zeiss, JPSP, 1972, exp. 1",
        n: "50 de copii, câte 10 pe condiție",
        result:
          "Fără distractor, sub jumătate de minut și nimeni până la 15 minute. Cu jucărie, 8,59 minute. Cu gânduri distractive, 12,12. Jumătate din cei cu distractor au așteptat până la capăt.",
        status: "ține",
      },
      {
        cite: "Watts, Duncan & Quan, Psychol. Sci., 2018",
        n: "918 în eșantionul analitic; 552 în analiza principală",
        result:
          "La 15 ani, β = 0,24 fără controale, 0,08 cu controale timpurii, 0,05 și p = 0,140 cu controale de la 54 de luni. Pe comportament, aproape nicio legătură.",
        status: "contestat",
      },
    ],
  }),
  study({
    id: "protocol-placebo",
    node: "ins",
    title: "Placebo-ul nu vindecă, în general, boala",
    kicker: "Hróbjartsson & Gøtzsche, Cochrane, 2010",
    summary:
      "Față de lipsa tratamentului, placebo-ul nu a adus beneficii clinice importante în general. Pe rezultatele raportate de pacient, mai ales durere și greață, apare un efect modest. Pe durere, efectul a mers de la mare la inexistent, chiar în probe mai bine făcute.",
    mechanism:
      "Așteptarea și ritualul pot muta ce spune omul că simte. Asta nu e același lucru cu vindecarea bolii. Când măsura e a observatorului, efectul scade. Când măsura e raportul pacientului, efectul e mai mare și mai greu de despărțit de felul în care omul răspunde la întrebare.",
    substrate:
      "Nu e un hormon citat aici. Este o comparație între placebo și fără tratament, pe 60 de probleme clinice. Durerea raportată nu e o leziune măsurată.",
    evidence:
      "Cochrane Database of Systematic Reviews, 2010, CD003974. Din 234 de probe, 202 aveau date, pe 60 de condiții. Riscul de bias a fost mic doar în 16 probe, adică 8%. Pe 44 de probe cu rezultat binar, 6.041 de pacienți, riscul relativ a fost 0,93, interval 0,88–0,99. Pe 158 de probe cu rezultat continuu, 10.525 de pacienți, diferența standardizată a fost −0,23, interval −0,28 până la −0,17. Raportat de pacient: −0,26. Raportat de observator: −0,13. Durere: −0,28. Greață: −0,25. Autorii nu au găsit efect semnificativ pe fumat, demență, depresie, obezitate, hipertensiune, insomnie și anxietate, cu intervale largi.",
    signature: "„Placebo-ul vindecă orice”, spus fără grup fără tratament.",
    recognize:
      "Dacă proba nu are un grup care nu primește nimic, nu poți despărți placebo-ul de cursul natural al bolii.",
    design:
      "Compară cu lipsa tratamentului, nu doar cu un alt ritual. Separă ce spune pacientul de ce măsoară observatorul.",
    refuse:
      "Nu vinde un placebo ca tratament pentru o boală, și nu spune că efectul e zero pe orice durere.",
    limits:
      "Meta-analiza amestecă 60 de condiții. Pe durere, rezultatul nu e stabil. Un efect pe raportul pacientului poate fi și o schimbare de răspuns, nu o schimbare a bolii.",
    tags: ["placebo", "hrobjartsson", "gotzsche", "cochrane", "durere", "2010"],
    related: ["protocol-mituri", "interoceptie", "reglare-emotie", "scump-si-bun"],
    protocols: [
      {
        cite: "Hróbjartsson & Gøtzsche, Cochrane, 2010, rezultate binare",
        n: "44 de probe, 6.041 de pacienți",
        result:
          "Risc relativ 0,93, interval 0,88–0,99. Autorii nu văd un efect clinic important în general.",
        status: "mic",
      },
      {
        cite: "Aceeași sinteză, rezultate continue",
        n: "158 de probe, 10.525 de pacienți",
        result:
          "Diferență standardizată −0,23. Raportat de pacient −0,26, de observator −0,13. Durere −0,28, cu variație mare.",
        status: "mic",
      },
    ],
  }),
  study({
    id: "protocol-pygmalion",
    node: "dmn",
    title: "Așteptarea profesorului nu a urcat IQ-ul peste tot",
    kicker: "Rosenthal & Jacobson, 1968 · Raudenbush, 1984",
    summary:
      "În tabelul republicat din studiul de la Oak School, copiii numiți „bloomers” au câștigat în medie 12,22 puncte IQ, iar ceilalți 8,42. Diferența de 3,80 a stat în clasele 1 și 2. În clasa 4 avantajul a fost 3,4. În clasele 3, 5 și 6 a fost 0,0, 0,0 și −0,7. Sinteza pe 18 experimente a găsit un efect mediu mic, d = 0,11.",
    mechanism:
      "O etichetă dată profesorului poate schimba atenția, timpul și feedback-ul. Asta nu înseamnă că orice așteptare urcă inteligența. Când profesorul cunoștea deja clasa, efectul din sinteză a dispărut. Replicarea pe 12 clase întâi nu a găsit câștig relativ după două luni.",
    substrate:
      "Nu e un scaner. Este un test de IQ repetat, după o listă dată profesorului. Câștigul de puncte nu e o măsură a valorii copilului.",
    evidence:
      "Tabelul 7-1 din Rosenthal și Jacobson, 1968, republicat: 65 de copii experimentali, câștig mediu 12,22; 255 de copii de control, 8,42; avantaj 3,80, p < 0,02 unilateral. Clasa 1: 7 copii, +27,4, față de 48, +12,0, avantaj 15,4. Clasa 2: 12 copii, +16,5, față de 47, +7,0, avantaj 9,5. Clasa 4: avantaj 3,4. Clasele 3, 5 și 6: avantaj 0,0, 0,0 și −0,7. Raudenbush, Journal of Educational Psychology, 1984, 76:85–97: 18 experimente, efecte de la 0,55 la −0,13, medie 0,11. La cel mult două săptămâni de contact, media pe 10 studii a fost 0,23. Peste două săptămâni, media pe 8 studii a fost −0,06. Claiborn, Journal of Educational Psychology, 1969, 60:377–383: 12 clase întâi, retest după 2 luni, fără câștig relativ pentru copiii numiți bloomers.",
    signature:
      "„Profesorul a crezut în ei, deci le-a crescut IQ-ul”, spus fără clasele unde diferența a fost zero.",
    recognize:
      "Dacă efectul e vândut ca lege, cere clasa și cât îl cunoștea deja profesorul pe copil.",
    design:
      "Așteptarea se vede în timp și în feedback, nu într-o etichetă lipită pe dosar. Nu promite puncte de IQ.",
    refuse:
      "Nu clasifica elevi după o listă de „bloomers” și nu folosi studiul ca să spui că restul clasei a fost ținut pe loc.",
    limits:
      "Tabelul original e dintr-o singură școală. Clasa 1 experimentală are 7 copii. Sinteza din 1984 găsește un efect mic, care depinde de testul statistic. Nu e o rețetă de ridicat inteligența.",
    tags: [
      "pygmalion",
      "rosenthal",
      "jacobson",
      "asteptare",
      "profesor",
      "iq",
      "raudenbush",
      "claiborn",
    ],
    related: ["protocol-halo", "confirmare", "protocol-dunning"],
    protocols: [
      {
        cite: "Rosenthal & Jacobson, 1968, tabelul 7-1",
        n: "65 experimentali și 255 de control",
        result:
          "Câștig mediu 12,22 față de 8,42. Avantaj 3,80. Clasa 1: avantaj 15,4. Clasa 2: avantaj 9,5. Clasele 3, 5 și 6: 0,0, 0,0 și −0,7.",
        status: "contestat",
      },
      {
        cite: "Raudenbush, J. Educ. Psychol., 1984",
        n: "18 experimente",
        result:
          "Efect mediu d = 0,11. După mai mult de două săptămâni de contact, media pe 8 studii a fost −0,06.",
        status: "mic",
      },
      {
        cite: "Claiborn, J. Educ. Psychol., 1969",
        n: "12 clase întâi",
        result:
          "După 2 luni, fără câștig relativ pentru elevii numiți bloomers. Autorul a lăsat dovada echivocă.",
        status: "contestat",
      },
    ],
  }),
  study({
    id: "protocol-neajutorare",
    node: "hpa",
    title: "Șocul de neoprit, la câine, nu o sentință despre om",
    kicker: "Seligman & Maier, JEP, 1967",
    summary:
      "Câinii care puteau opri șocul au învățat apoi să sară în cutie. Cei care primiseră același șoc, fără să-l poată opri, au eșuat mai des. Șocul singur nu a fost diferența. Controlul a fost.",
    mechanism:
      "Când oprirea nu depinde de ce faci, răspunsul de scăpare slăbește. În experiment, câinii din grupul fără control au încetat să mai apese panoul și, a doua zi, mulți nu au mai sărit bariera. Explicația s-a schimbat între timp: în 2016, chiar Maier și Seligman au scris că cea veche era pe dos. Pasivitatea vine de la sine după un rău lung, iar ce se învață e controlul. Experimentul nu e o măsură a depresiei la om.",
    substrate:
      "Nu e un studiu pe oameni. Sunt câini în hamac și apoi într-o cutie cu barieră. Nu mut rezultatul pe un feed, pe un job sau pe un diagnostic.",
    evidence:
      "Journal of Experimental Psychology, 1967, 74:1–9. Experimentul 1: 30 de câini, 24 rămași după excluderi, câte 8 pe grup. Timpul mediu până la scăpare, în cutie: 27,00 secunde la cei care putuseră opri șocul, 25,93 la cei fără șoc înainte, 48,22 la cei cu șoc de neoprit. Eșecuri medii de scăpare: 2,63, 2,25 și 7,25. Șase din cei 8 câini fără control au eșuat la 9 sau mai multe din 10 încercări. Alt cercetător a încercat cu oameni, în 1974: 96 de studenți și un zgomot puternic în loc de șoc. Cei care nu îl putuseră opri au eșuat apoi să scape de el în peste 50% din încercări, față de 13% la cei care îl putuseră opri. În 2020, un alt grup a găsit efectul doar în parte: într-un studiu deloc, în altul oamenii au scăpat mai puțin eficient, dar nu au devenit pasivi.",
    signature:
      "„Oricum nu contează ce fac”, spus după un protocol pe câini, ca și cum ar fi o lege clinică.",
    recognize:
      "Dacă cineva nu mai încearcă după ce efortul a fost rupt de rezultat, întreabă ce control a avut. Nu pune diagnostic din experimentul cu câini.",
    design: "Leagă din nou gestul de un rezultat vizibil. Nu vinde neajutorarea ca identitate.",
    refuse:
      "Nu folosi șocul, neputința sau umilința ca să „antrenezi” pe cineva, și nu numi omul neajutorat după un eșec.",
    limits:
      "Experimentul din 1967 e cu câini, șoc electric și o cutie de laborator. La oameni s-a văzut ceva asemănător cu un zgomot, dar nu de fiecare dată. Nu dă un procent de oameni depresivi și nu se aplică direct la viața de zi cu zi.",
    tags: ["neajutorare", "learned helplessness", "seligman", "maier", "control", "1967"],
    related: ["protocol-ego", "axa-stres", "reactanta"],
    protocols: [
      {
        cite: "Seligman & Maier, J. Exp. Psychol., 1967, exp. 1",
        n: "24 de câini, câte 8 pe grup",
        result:
          "Latență 48,22 secunde după șocul de neoprit, față de 27,00 și 25,93. 6 din 8 câini fără control au eșuat la 9 sau mai multe din 10 încercări.",
        status: "ține",
      },
    ],
  }),
  study({
    id: "protocol-bandura",
    node: "amy",
    title: "În 1961, copiii au copiat lovitura pe care au văzut-o",
    kicker: "Bandura, Ross & Ross, 1961",
    summary:
      "În 1961, după ce au văzut un adult lovind păpușa Bobo, copiii au repetat loviturile și vorbele. Cei care văzuseră un adult liniștit, și cei din control, aproape că nu au făcut asta. Cât de des se întâmplă azi nu e clar.",
    mechanism:
      "Imitația nu cere o recompensă dată copilului în timpul demonstrației. Modelul face un gest nou, iar copilul îl poate reproduce. Dacă o și face depinde de situație, de reguli și de cei din jur. În 1961, agresiunea fizică a fost imitată mai tare de băieți decât de fete. Nu e o dovadă că orice film produce un agresor.",
    substrate:
      "Nu e un scaner. Este observația unui copil, după un adult, într-o cameră cu jucării. Păpușa nu e un om.",
    evidence:
      "Journal of Abnormal and Social Psychology, 1961, 63:575–582. 72 de copii, 36 de băieți și 36 de fete, de la 37 la 69 de luni, media 52. Opt grupuri experimentale de câte 6 și un control de 24. În condiția agresivă, copiii au reprodus agresiunea fizică și verbală a modelului. În condiția neagresivă și în control, aproape deloc: circa 70% au avut scor zero. Cam o treime din condiția agresivă au repetat și vorbele neagresive ale modelului; nimeni din celelalte grupuri. Băieții au imitat mai multă agresiune fizică decât fetele, t = 2,50, p < 0,01. Fetele cu model neagresiv: medie 0,5 lovituri de ciocan spre alte obiecte, față de 18,0 la modelul agresiv și 13,1 la control. Un raport oficial american din 1972 numără cam 20 de experimente și spune că toate arată că un copil mic poate imita agresiunea din film, iar uneori o și face. Alt grup, în 1972, le-a arătat la 57 de copii un adult care și lovea, și făcea gesturi pașnice: 43 au imitat mai ales gesturile agresive, 13 mai ales pe cele pașnice. Acolo toți copiii văzuseră modelul, deci lipsește grupul de comparație.",
    signature: "„A văzut, deci va face”, spus ca lege, fără camera și fără păpușa.",
    recognize:
      "Dacă un copil repetă un gest distinct, întreabă cine l-a făcut în fața lui. Nu pune diagnostic dintr-o imitație.",
    design:
      "Arată gestul pe care vrei să-l vezi. Nu presupune că interdicția verbală șterge ce a fost demonstrat.",
    refuse:
      "Nu folosi studiul ca rețetă de a învăța un copil să lovească, și nu numi un copil violent după o oră de joacă.",
    limits:
      "Sunt copii de grădiniță, o singură ședință și o păpușă. Repetările citite sunt din anii 1960 și 1970 și folosesc mai ales filme, nu un adult prezent în cameră. Studiul din 1961 arată imitația imediată a unor gesturi noi. Nu măsoară violența de mai târziu și nu spune ce face un film văzut acasă.",
    tags: ["bandura", "bobo", "imitatie", "agresivitate", "model", "1961"],
    related: ["protocol-halo", "contagiune", "protocol-priming"],
    protocols: [
      {
        cite: "Bandura, Ross & Ross, J. Abnorm. Soc. Psychol., 1961",
        n: "72 de copii, 36 de băieți și 36 de fete",
        result:
          "După modelul agresiv, copiii au imitat loviturile și vorbele. În condiția neagresivă și în control, circa 70% au avut scor zero. Băieții au imitat mai multă agresiune fizică decât fetele.",
        status: "ține",
      },
    ],
  }),
  study({
    id: "protocol-sherif",
    node: "dmn",
    title: "Când lumina nu se mișcă, grupul tot își face o normă",
    kicker: "Sherif, 1935",
    summary:
      "Un punct de lumină fix, într-o cameră întunecată, pare că se mișcă. Singur, fiecare om își face o măsură a lui. În grup, măsurile se apropie. Norma făcută împreună rămâne și când omul e din nou singur.",
    mechanism:
      "Când stimulul e ambiguu, judecata altuia devine un reper. Nu e aceeași situație ca la Asch, unde linia corectă se vede. Aici nu există un răspuns pe care ochiul să-l poată verifica.",
    substrate:
      "Nu e un centru al conformismului. Este o estimare fără reper obiectiv, spusă cu voce tare lângă alții.",
    evidence:
      "A Study of Some Social Factors in Perception, 1935. În experimentul individual de rază au fost 19 subiecți. Medianele lor au mers de la 0,36 la 9,62 inci. În experimentele de grup au fost 40 de subiecți: 8 grupuri de câte 2 și 8 grupuri de câte 3. Cine începea singur avea mediane depărtate. În grup, medianele s-au apropiat. Cine începea în grup păstra norma și în sesiunea de după, făcută singur. Alt grup a încercat, în 2022, cu altceva decât lumina: oamenii estimau câte puncte văd pe un ecran. După ce au judecat în perechi, partenerii au rămas mai asemănători și când au judecat din nou singuri (d = 0,61). În 1990, o altă echipă a folosit chiar lumina lui Sherif și a văzut că ceilalți din cameră influențează norma, mai puțin când se vede că sunt din alt grup.",
    signature: "„Toți văd la fel”, spus despre o lumină care nu se mișcă.",
    recognize: "Dacă nimeni nu poate verifica cifra, prima estimare spusă tare trage restul.",
    design: "Cere estimarea în scris, înainte de discuție, când răspunsul nu se poate vedea.",
    refuse: "Nu fabrica un consens pe o întrebare fără reper și nu-l numi percepție comună.",
    limits:
      "Sunt bărbați, studenți, o cameră întunecată și o iluzie. Studiul arată formarea unei norme. Nu dă un procent de oameni care cedează, și nu e experimentul lui Asch.",
    tags: ["sherif", "autocinetic", "norma", "1935", "perceptie"],
    related: ["conformitate", "protocol-asch", "norme-dovada"],
    protocols: [
      {
        cite: "Sherif, 1935, raza individuală și grupurile",
        n: "19 singuri; 40 în grupuri de 2 și de 3",
        result:
          "Singuri, medianele au mers de la 0,36 la 9,62 inci. În grup, medianele s-au apropiat. Norma de grup a rămas și când omul a judecat apoi singur.",
        status: "ține",
      },
    ],
  }),
  study({
    id: "protocol-aronson",
    node: "acc",
    title: "În 1959, inițierea grea a făcut grupul plictisitor să pară mai bun",
    kicker: "Aronson & Mills, 1959",
    summary:
      "Femeile care au citit un text jenant ca să intre în grup au notat discuția și membrii mai sus decât cele care nu citiseră nimic. Inițierea ușoară nu s-a despărțit de control. La o repetare din 2012 și în grupuri studențești reale, efectul nu a mai apărut clar.",
    mechanism:
      "Explicația propusă: efortul făcut de bunăvoie cere o justificare, iar dacă grupul e banal, nota urcă. Nu e o dovadă că orice ritual dureros creează loialitate.",
    substrate:
      "Conflictul dintre jenă și apartenență se repară prin reevaluarea grupului. Nu e o leziune.",
    evidence:
      "Journal of Abnormal and Social Psychology, 1959. 63 de studente, câte 21 pe condiție. Suma pe 17 scale: control 166,7, inițiere ușoară 171,1, inițiere severă 195,3. Sever față de control, t = 3,32, p < 0,01. Sever față de ușor, t = 2,33, p < 0,05. Ușor față de control, t = 0,49, deci nicio diferență clară. Discuția fusese înregistrată și făcută anume plictisitoare. Alt grup a repetat studiul în 2012, cu 70 de oameni (am citit rezumatul): inițierea grea nu i-a mai legat de grup mai mult decât cea ușoară. Nici în două organizații studențești din Olanda, cu 138 de studenți, inițierea dură nu a făcut grupul mai plăcut. Într-o frăție studențească, cu 126 de candidați, asprimea s-a legat ușor de apropiere doar la cei care s-au distrat puțin.",
    signature: "„Dacă a fost greu să intru, grupul merită”, spus după o discuție goală.",
    recognize:
      "Dacă lauda crește după un ritual de intrare, întreabă ce a auzit omul, nu doar cât a plătit.",
    design:
      "Fă intrarea în grup ușoară și pune o recompensă după ea. În repetarea din 2012, asta i-a legat pe oameni mai mult decât o intrare grea urmată de recompensă. Nu ai nevoie de un prag umilitor.",
    refuse: "Nu folosi jena sau durerea ca taxă de admitere și nu numi asta selecție.",
    limits:
      "Rezultatul din 1959 nu a mai ieșit la repetarea din 2012. Un studiu din 2022 notează că primele câteva repetări au reușit, iar cele de mai târziu au eșuat, total sau parțial. În 1959 au fost 63 de studente, o discuție înregistrată și un text citit. Studiul acela nu arată că inițierea ușoară schimbă nota. Nu se mută pe orice organizație.",
    tags: ["aronson", "mills", "initiere", "disonanta", "1959"],
    related: ["disonanta", "consistenta", "protocol-ikea"],
    protocols: [
      {
        cite: "Aronson & Mills, J. Abnorm. Soc. Psychol., 1959",
        n: "63 de studente, câte 21 pe condiție",
        result:
          "Nota totală: 195,3 după inițierea severă, 171,1 după cea ușoară, 166,7 la control. Ușoara nu s-a despărțit de control.",
        status: "ține",
      },
    ],
  }),
  study({
    id: "protocol-ikea",
    node: "str",
    title: "Ce ai asamblat tu valorează mai mult, dacă l-ai terminat",
    kicker: "Norton, Mochon & Ariely, 2012",
    summary:
      "Cine a montat cutia IKEA a licitat mai mult decât cine a primit-o gata. Dacă munca a fost desfăcută, sau cutia n-a fost terminată, plusul s-a micșorat.",
    mechanism:
      "Efortul dus până la capăt urcă prețul pe care omul îl pune pe obiect. Efortul neterminat nu face același lucru. Nu e același mecanism ca aversiunea la pierdere.",
    substrate:
      "Nu e un hormon citat aici. Este o licitație după asamblare. Prețul mic de laborator nu e prețul din magazin.",
    evidence:
      "Journal of Consumer Psychology, 2012. Experimentul 1A: 52 de participanți. Constructorii au licitat 0,78 dolari, ceilalți 0,48, t(50) = 2,12. Plăcerea: 3,81 față de 2,50. Experimentul 2: 118 studenți, seturi Lego. Cine a construit a licitat 0,84 pe setul propriu și 0,42 pe al partenerului. La setul gata făcut: 0,32 și 0,26. După construire și desfacere: 0,43 și 0,29. Experimentul 3: 39 de participanți. Cutia terminată: 1,46 dolari. Cutia oprită înainte de ultimii doi pași: 0,59, t(37) = 2,35.",
    signature: "„Am muncit, deci valorează”, spus și când lucrul a rămas neterminat.",
    recognize: "Dacă prețul urcă doar pentru că e al tău, separă munca de calitate.",
    design:
      "Lasă-i omului o parte mică și sigură: alege culoarea, compune setul, pune ultima piesă. Să fie ușor de terminat, fiindcă ce rămâne neterminat nu ajută. Nu confunda munca lui cu valoarea pentru altcineva.",
    refuse: "Nu umfla prețul unui lucru doar pentru că clientul a asamblat o parte.",
    limits:
      "Sunt studenți, cutii ieftine și origami. Plusul de 63% e pe o medie de 0,78 față de 0,48. Nu e o lege a oricărui produs.",
    tags: ["ikea", "norton", "ariely", "efort", "2012"],
    related: ["aversiune-pierdere", "protocol-aronson", "disonanta", "reducerea-luata-cu-mana"],
    protocols: [
      {
        cite: "Norton, Mochon & Ariely, J. Consum. Psychol., 2012, exp. 1A",
        n: "52",
        result: "Constructorii au licitat 0,78 dolari, ceilalți 0,48. Plăcerea: 3,81 față de 2,50.",
        status: "ține",
      },
      {
        cite: "Același articol, exp. 2 și 3",
        n: "118 la Lego; 39 la cutia neterminată",
        result:
          "La Lego, cine a construit a licitat 0,84 pe setul propriu și 0,42 pe al celuilalt. Cutia terminată: 1,46. Cutia neterminată: 0,59.",
        status: "ține",
      },
    ],
  }),
  study({
    id: "protocol-schachter",
    node: "ins",
    title: "Aceeași agitație, două nume? Testul din 1962 nu a mai ieșit în 1979",
    kicker: "Schachter & Singer, 1962",
    summary:
      "Într-un experiment din 1962, oamenii care primiseră adrenalină fără explicație au luat mai ușor starea celui de lângă ei. Cine știa ce urmează să simtă a fost mai puțin mutat de veselia sau de furia din cameră. La o repetare din 1979, efectul nu a mai apărut, iar adrenalina a făcut starea mai degrabă neplăcută.",
    mechanism:
      "Ideea autorilor: agitația din corp nu vine cu o etichetă gata. Dacă nu ai o cauză, cauți una în situație. Dacă ți s-a spus că injecția face palpitații, aceeași agitație se leagă de injecție, nu de vecin. Alt studiu a găsit asta la furie și la bucurie, dar nu la teamă.",
    substrate:
      "Adrenalina a urcat pulsul și palpitațiile față de placebo. Emoția raportată a depins de explicație și de comportamentul celuilalt din cameră.",
    evidence:
      "Psychological Review, 1962, 69:379–399. 185 de studenți, toți bărbați. Unul a refuzat injecția. În partea cu veselia, după excluderi, au rămas câte 25 în grupurile cu adrenalină și 26 la placebo (injecție fără adrenalină). Cât de veseli s-au notat: 0,98 cei informați, 1,78 cei fără explicație, 1,90 cei informați greșit, 1,61 cei cu placebo. Diferența dintre cei informați și cei informați greșit e sigură (p < 0,01). Dar cei fără explicație sunt aproape de placebo, deci adrenalina însăși a schimbat puțin. În partea cu furia, nota a fost 1,91 la cei informați, pe 22 de oameni, și 1,39 la cei fără explicație, pe 23. Alt grup a repetat partea cu veselia, în 1979, cu 85 de oameni: niciun efect în direcția așteptată (citit printr-un curs universitar, nu direct). Un studiu din 1978, cu 72 de studenți, a găsit efectul la furie și la bucurie, dar nu la teamă (am citit rezumatul).",
    signature: "„Inima bate, deci sunt furios pe el”, când cauza poate fi alta.",
    recognize:
      "Dacă starea e mare și cauza e neclară, uită-te ce ți s-a spus și cine e lângă tine.",
    design:
      "Dacă știi de unde vine agitația din corp, spune-o înainte să ceri o judecată despre alt om. E o precauție bună, nu un efect dovedit.",
    refuse: "Nu injecta pe nimeni și nu folosi agitația altuia ca să-i pui o emoție în gură.",
    limits:
      "Studiile se contrazic: repetarea din 1979 nu a găsit efectul, iar un studiu din 1978 l-a găsit doar în parte. În 1962 au fost doar bărbați, o injecție și un actor în cameră, iar oamenii și-au notat singuri starea. Studiul nu spune că orice emoție e doar o etichetă.",
    tags: ["schachter", "singer", "adrenalina", "emotie", "1962", "atribuire"],
    related: ["reglare-emotie", "interoceptie", "emotii-construite"],
    protocols: [
      {
        cite: "Schachter & Singer, Psychol. Rev., 1962, euforie",
        n: "185 recrutați; în tabel, 25, 25, 25 și 26",
        result:
          "Autoevaluarea euforiei: 0,98 la cei informați, 1,78 la cei ignoranți, 1,90 la cei informați greșit, 1,61 la placebo.",
        status: "ține",
      },
    ],
  }),
  study({
    id: "protocol-mindset",
    node: "pfc",
    title: "Mentalitatea de creștere mișcă puțin nota, în medie",
    kicker: "Sisk et al., Psychological Science, 2018",
    summary:
      "Legătura dintre mentalitatea de creștere și rezultatul școlar e mică. Intervențiile, în medie, au mutat nota tot puțin. Nu e zero peste tot. Nu e pârghia mare din prezentări.",
    mechanism:
      "Credința că inteligența se poate schimba poate muta efortul. Meta-analiza spune că, pe note, mutarea medie e mică. La adulți, legătura cu rezultatul a fost aproape absentă.",
    substrate:
      "Nu e un circuit citat aici. Sunt corelații și intervenții pe elevi și studenți, adunate din multe studii.",
    evidence:
      "Psychological Science, 2018, 29:549–571. Prima meta-analiză: 273 de mărimi de efect, 365.915 de oameni. Corelația medie dintre mentalitate și rezultat: 0,10, interval 0,08–0,13. La adulți: 0,02, interval −0,005 până la 0,05, nesemnificativ. A doua: 43 de mărimi, 57.155 de elevi. Intervenția față de control: d = 0,08, interval 0,02–0,14. Pe materiale citite, d = 0,20. Pe programe pe calculator, d = 0,03, nesemnificativ.",
    signature: "„Schimbă mentalitatea și notele urcă”, spus fără mărimea medie.",
    recognize:
      "Dacă ți se vinde o intervenție de mentalitate, cere efectul pe note, nu doar pe chestionar.",
    design: "Predă ce se poate exersa. Nu promite o urcare mare de medie dintr-o ședință.",
    refuse:
      "Nu eticheta un elev ca fix și nu vinde mentalitatea ca tratament pentru eșecul școlar.",
    limits:
      "Media ascunde studii foarte diferite. Un efect mic poate conta pentru unii elevi. Nu e o dovadă că mentalitatea nu există. E o dovadă că, pe note, media e mică.",
    tags: ["mindset", "dweck", "mentalitate", "crestere", "sisk", "2018"],
    related: ["protocol-pygmalion", "protocol-dunning", "obicei"],
    protocols: [
      {
        cite: "Sisk et al., Psychol. Sci., 2018, corelația",
        n: "273 de mărimi de efect, 365.915 de oameni",
        result: "Corelația medie cu rezultatul școlar: 0,10. La adulți: 0,02, nesemnificativ.",
        status: "mic",
      },
      {
        cite: "Sisk et al., Psychol. Sci., 2018, intervențiile",
        n: "43 de mărimi de efect, 57.155 de elevi",
        result:
          "Intervenția față de control: d = 0,08. Pe materiale citite: 0,20. Pe calculator: 0,03, nesemnificativ.",
        status: "mic",
      },
    ],
  }),
];
