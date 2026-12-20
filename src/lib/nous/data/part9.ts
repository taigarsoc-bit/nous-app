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
      "Nu e o conspirație a unei discipline. Este flexibilitatea dinainte de a bloca analiza, plus reviste care publică surpriza. Puterea originală prezice replicarea mai bine decât numele laboratorului. Dacă presupui că originalele n-au părtinire și combini originalele cu replicările, 51 din 75 de combinații, adică 68%, rămân semnificative. Nu e 68 din cele 100 de studii.",
    substrate:
      "Nu e un circuit. Este o proprietate a literaturii: efectul tipărit nu este efectul pe care îl vei găsi data viitoare.",
    evidence:
      "Science, 2015, 349, aac4716. 47% din efectele originale au căzut în intervalul de 95% al replicării. Echipele au judecat subiectiv că 39% au replicat rezultatul. Abaterea standard a replicărilor a fost 0,257, mai largă decât 0,188 la originale.",
    signature: "Un slide cu p < 0,05 și fără interval, predat ca lege.",
    recognize: "Dacă fișa nu spune ce s-a întâmplat la replicare, nu ai un mecanism. Ai un număr norocos.",
    design: "Învață mărimea care a supraviețuit, nu steaua din articolul întâi. Cere preregistrarea când decizia contează.",
    refuse: "Nu vinde un efect de laborator din 1996 ca pe o constantă a omului.",
    limits:
      "36% nu înseamnă că 64% din psihologie e fals. Înseamnă că pragul de semnificație, singur, nu călătorește. Unele eșecuri sunt de protocol, nu de idee.",
    tags: ["replicare", "nosek", "osc", "reproducere", "criza", "science"],
    related: ["protocol-ego", "protocol-priming", "protocol-mituri"],
    protocols: [
      {
        cite: "Open Science Collaboration, Science, 2015",
        n: "100 de studii, trei reviste",
        result:
          "Semnificative: 97% originale, 36% replicări. r mediu 0,403 → 0,197. 47% din efectele originale în intervalul replicării. Combinate, 51 din 75, adică 68%, dacă originalele n-au părtinire.",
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
      "Backfire-ul spune că un fapt care îți lovește tabăra te împinge și mai departe de fapt. Nyhan și Reifler, 2010, l-au văzut în unele condiții: 130 de studenți în 2005, apoi 197 în 2006. În 2006, corecția despre armele din Irak nu a mai inversat conservatorii ca grup. Wood și Porter au testat 52 de corecții pe peste 10.100 de oameni și nu au găsit niciuna care să dea backfire.",
    mechanism:
      "Identitatea poate face corecția să doară și să fie respinsă. Asta nu e același lucru cu a te mișca în direcția opusă. În eșantioanele mari, oamenii se apropie de fapt, inclusiv când faptul le contrazice tabăra. Refuzul rămâne. Inversarea nu e legea.",
    substrate:
      "Nu e amigdala care „închide cortexul”. Este motivația de a proteja o identitate, măsurată pe atitudini, nu pe un scaner.",
    evidence:
      "Wood și Porter, Political Behavior, 2019, 41:135–163. Cinci experimente, 10.257 de oameni, 52 de teme. Nicio corecție nu a produs backfire. Pe întrebarea originală despre armele din Irak, corecția a fost ignorată. Pe o întrebare mai simplă, liberalii au luat-o. Nyhan și Reifler, 2010, rămân cazul din care a plecat legenda.",
    signature: "Sfatul „nu corecta, că se înrăutățește”, dat fără N.",
    recognize: "Dacă după corecție media se mișcă spre fapt, nu ai backfire. Ai rezistență, poate, și totuși o mișcare.",
    design: "Corectează clar, o dată, cu sursa. Nu evita faptul de frica unei inversări pe care eșantionul mare nu o arată.",
    refuse: "Nu folosi frica de backfire ca motiv să lași o minciună necitată.",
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
        result: "52 de teme. Nicio corecție nu a dat backfire. Pe întrebarea lungă despre armele din Irak, corecția a fost ignorată. Pe una mai simplă, liberalii au luat-o. Autorii nu spun că inversarea e imposibilă.",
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
      "Burger n-a mai urcat până la 450 V. S-a oprit la 150, punctul unde victima protestează prima oară. 70% dintre cei 70 de adulți ar fi continuat. La Milgram, în punctul echivalent, erau 82,5%. Diferența nu a fost semnificativă.",
    mechanism:
      "150 V este, în datele lui Milgram, un prag de neîntoarcere: 79% dintre cei care treceau de protestul de acolo mergeau până la capătul generatorului. De aceea o oprire etică tot informează. Modelul care refuză în fața ta nu a redus clar obediența, contrar așteptării. Bărbații și femeile nu au diferit.",
    substrate:
      "Nu există centrul obedienței. Este o scară de pași, o autoritate în halat și o responsabilitate împinsă în sus. Burger a mai spus de trei ori că poți pleca și tot primești banii.",
    evidence:
      "American Psychologist, 2009, 64(1):1–11. Replicare parțială a experimentului 5, oprită la 150 V. 70 de adulți. 70% continuați, față de 82,5% la Milgram după primul protest. Empatia și dorința de control au avut o urmă. Genul, nu.",
    signature: "„Azi nu s-ar mai întâmpla”, spus fără să deschizi articolul din 2009.",
    recognize: "Dacă procedura crește în pași mici și nimeni vizibil nu refuză, ești în camera lui Milgram, nu în caracterul cuiva.",
    design: "Dreptul de a opri, spus concret, și un refuz vizibil care chiar schimbă norma. Un model slab nu a ajuns.",
    refuse: "Nu construi scara. Nu trata 65% sau 70% ca pe o esență a omului. Este o cameră.",
    limits:
      "Nu s-a măsurat capătul de 450 V. Estimarea se sprijină pe faptul că, la Milgram, cine trecea de 150 mergea de obicei până la capăt. Ecranarea clinică schimbă eșantionul față de anii 1960.",
    tags: ["burger", "milgram", "150", "obedienta", "2009", "replicare"],
    related: ["obedienta", "protocol-milgram", "autoritate"],
    protocols: [
      {
        cite: "Burger, Am. Psychol., 2009, 64:1",
        n: "70 de adulți, oprire la 150 V",
        result:
          "70% ar fi continuat după protest. La Milgram, 82,5% treceau de același punct. Diferența nu e semnificativă. Genul nu a contat.",
        status: "ține",
      },
      {
        cite: "Milgram, prin Burger, punctul de neîntoarcere",
        n: "dintre cei care treceau de 150 V",
        result: "79% mergeau până la 450 V. De aici justificarea de a opri replicarea la primul protest.",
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
    recognize: "Întreabă ce e măsurat: probabilitatea unei persoane, sau faptul că cineva din cadru face ceva.",
    design: "Adresează un om, nu mulțimea. „Tu, cu geaca verde.” Scoți difuzia. Nu convinge oamenii că ajutorul e rar: în stradă, datele spun opusul.",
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
      "Același film. „Smashed” a dat 40,8 mph. „Contacted”, 31,8. O săptămână mai târziu, 16 din 50 au văzut cioburi care nu existau, dacă verbul fusese smashed. După hit, 7 din 50.",
    mechanism:
      "Întrebarea de după eveniment intră în reconstrucție. Nu e doar o părtinire de răspuns pe loc: în al doilea experiment, oamenii au raportat un detaliu absent. Memoria episodică nu e banda. Este ultima versiune coerentă.",
    substrate:
      "Hipocampul leagă episoade, nu păstrează un fișier sigilat. Sugestia de după eveniment se poate integra în relatare. Nu s-a măsurat aici ștergerea sinapsei.",
    evidence:
      "Journal of Verbal Learning and Verbal Behavior, 1974, 13:585–589. Experimentul 1: 45 de studenți, câte 9 pe verb, șapte filme. Medii: smashed 40,8, collided 39,3, bumped 38,1, hit 34,0, contacted 31,8. F′(5,55) = 4,65, p < 0,005. Experimentul 2: 150 de studenți, câte 50. O săptămână mai târziu, cioburi absente din film: smashed 16/50 (32%), hit 7/50 (14%), fără întrebare de viteză 6/50 (12%). Viteza reestimată: smashed 10,46 mph față de hit 8,00, t(98) = 2,00, p < 0,05.",
    signature: "„Țin minte clar” spus după o întrebare care conținea deja concluzia.",
    recognize: "Dacă întrebarea conține verbul violenței, relatarea nu mai e independentă de întrebare.",
    design: "Întrebări deschise, fără verb care clasează. Sursa întrebată separat de detaliu: ai văzut, sau ți s-a spus?",
    refuse: "Nu planta detalii într-o întrebare către un martor, un copil sau un om speriat și apoi numi răspunsul amintire.",
    limits:
      "Sunt filme scurte, studenți, nu un proces. Efectul arată că formularea mută relatarea. Nu spune ce procent din amintirile reale, de pe stradă, sunt inventate.",
    tags: ["loftus", "palmer", "memorie", "martor", "marturie", "eyewitness", "cioburi", "verb", "1974", "smashed"],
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
        result: "Cioburi inexistente: 16/50 după smashed, 7/50 după hit, 6/50 fără întrebare de viteză.",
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
    signature: "Încredere mare pe un detaliu pe care nimeni nu l-a spus, pentru că toate celelalte trăgeau într-acolo.",
    recognize: "Dacă amintirea e exact cuvântul care leagă lista, întreabă de sursă, nu de încredere. Încrederea urcă și pe momeli.",
    design: "Nu evalua un martor doar prin cât de sigur vorbește. Cere detalii care nu sunt implicate de restul poveștii.",
    refuse: "Nu trata o listă de indicii convergente ca pe o observare. Convergența fabrică momeala.",
    limits:
      "Sunt liste de cuvinte, nu autobiografie. Rata depinde de listă, de la 10% la peste 60%. Nu exporta 55% asupra amintirilor de viață.",
    tags: ["drm", "roediger", "mcdermott", "momeala", "falsa", "lista", "1995"],
    related: ["memorie-falsa", "protocol-loftus", "reconsolidare"],
    protocols: [
      {
        cite: "Roediger & McDermott, 1995, exp. 1",
        n: "36 de studenți, 6 liste",
        result: "Cuvântul neprezentat a fost reprodus cu probabilitatea 0,40. Cuvintele studiate, 0,65.",
        status: "ține",
      },
      {
        cite: "Roediger & McDermott, 1995, exp. 2",
        n: "30 de studenți, 16 liste",
        result: "Recall fals 0,55. La recunoaștere, alarma pe momeală a stat lângă răspunsul corect.",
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
      "26 de oameni. 14 au stat treji cam 35 de ore. 12 au dormit. La imagini negative, grupul nedormit a avut o activare a amigdalei cu 60% mai mare și un volum activat de circa trei ori. Legătura cu prefrontalul medial a căzut. Asta nu stinge gândirea. Îi schimbă câștigul.",
    mechanism:
      "Somnul nu e odihna unui rezervor de dopamină. Este, aici, cuplajul dintre evaluarea prefrontală și alarma amigdalei. Fără o noapte, aceeași poză negativă primește mai mult câștig și mai puțină frână medială. Un alt articol al aceluiași grup, în același an, arată și că o noapte albă strică encodarea hipocampică de a doua zi. Sunt două costuri, nu un comutator de frică.",
    substrate:
      "Amigdală, prefrontal medial, hipocamp. Current Biology pentru emoție. Nature Neuroscience, 2007, 10:385–392, pentru encodare. Eșantioane mici, de laborator.",
    evidence:
      "Current Biology, 2007. Vârste 18–30, media 24,1. Privare n = 14, control n = 12. +60% magnitudine în amigdală, media stânga-dreapta, t(24) = 3,2, p = 0,004. Volumul activat, de aproximativ trei ori. Conectivitatea cu prefrontalul medial, redusă. Autorii vorbesc de o deconectare prefrontal–amigdaliană, nu de un cortex oprit.",
    signature: "Iritare și alarmă după noaptea albă, apoi explicația că „așa sunt eu”.",
    recognize: "Dacă aceeași știre doare altfel după o noapte nedormită, schimbă întâi somnul, nu identitatea.",
    design: "Nu pune decizii grele, moderare sau conflict în fereastra de după privare. Nu numi reactivitatea un caracter.",
    refuse: "Nu ține oameni în privare ca să le crești reacția la imagini negative și să spui că ai măsurat opinia.",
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
        result: "După circa 35 de ore fără somn, d′ a fost 2,17, față de 2,58 după o noapte de somn. Deficitul raportat e 19%. La encodare, hipocampul posterior a fost mai puțin activ. E alt studiu decât cel cu amigdala.",
        status: "ține",
      },
    ],
  }),
  study({
    id: "protocol-fmri",
    node: "pfc",
    title: "Până la 70% fals-pozitive nu înseamnă 70% articole moarte",
    kicker: "Eklund, Nichols & Knutsson, PNAS, 2016",
    summary:
      "Pe date de repaus, tratate ca și cum ar fi o sarcină, metodele parametrice pe cluster au dat rate de fals-pozitive de până la 70%, la un prag nominal de 5%. Inferența voxel cu voxel a fost conservatoare. Titlul din presă a sărit de la metodă la „tot fMRI-ul e fals”.",
    mechanism:
      "Autocorelația spațială a zgomotului nu e gaussiană, cum presupune corecția clasică pe cluster. De aici inflația. Bug-ul vechi dintr-un pachet a fost o parte din poveste, nu toată. Autorii pachetelor au arătat că, la praguri obișnuite, multe teste stăteau la 20–40%, nu la 70%, și că 70% era vârful, nu media. Corecția ulterioară a coborât și extrapolarea: nu 40.000 de lucrări, ci ordinul a 3.500 care foloseau exact acea inferență.",
    substrate:
      "499 de controale sănătoase în repaus, folosite ca ipoteză nulă. Circa 3 milioane de analize de grup. Nu e un creier care „nu funcționează”. Este o statistică spațială care dădea clustere prea ușor.",
    evidence:
      "PNAS, 2016, 113:7900–7905. Semnificația articolului spune explicit: până la 70% fals-pozitive față de 5% nominal, pentru pachetele SPM, FSL și AFNI, pe inferență cluster. Voxelwise, conservator. O scrisoare din 2017 și erratum-ul îngustează câți ani de literatură sunt atinși.",
    signature: "O pată colorată pe un creier de sticlă, fără corecție și fără N, citită ca locul emoției.",
    recognize: "Întreabă: voxel sau cluster, ce corecție, câți oameni. O pată unică pe n = 16 nu e un organ nou.",
    design: "Pentru o pretenție despre creier, preferă praguri care țin la permutări, eșantioane mari și o ipoteză pusă înainte de pată.",
    refuse: "Nu folosi o figură de activare ca dovadă că omul nu poate gândi. Nici nu arunca toată literatura pentru un titlu.",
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
          "Nu 40.000 de studii automat moarte. Ordinul citat după corecție este circa 3.500 pentru practica vizată. 70% e vârful, nu rata fiecărui articol.",
        status: "contestat",
      },
    ],
  }),
  study({
    id: "protocol-fluenta",
    node: "hip",
    title: "Știi că e fals și tot îl simți mai adevărat",
    kicker: "Fazio, Brashier, Payne & Marsh, 2015",
    summary:
      "Repetiția urcă judecata de adevăr chiar când omul știe răspunsul corect. În primul experiment, 40 de oameni au dat falsurilor repetate o medie de 3,53, față de 3,26 la cele noi. Efectul a apărut și pe contradicțiile unor lucruri știute.",
    mechanism:
      "Fluența este un indiciu ieftin. Cunoașterea există în memorie și nu e consultată de fiecare dată. Autorii numesc asta knowledge neglect: nu ignoranță, ci nefolosirea a ce știi, când procesarea curge ușor. De aceea o dezmințire care repetă fraza poate lăsa fraza mai netedă decât corecția.",
    substrate:
      "Nu e un centru al adevărului. Este familiaritate, probabil cortex și hipocamp de recunoaștere, folosită ca substitut când nu oprești să verifici.",
    evidence:
      "Journal of Experimental Psychology: General, 2015, 144:993–1002. Experimentul 1, F(1,39) = 13,06, p = 0,001, ηp² = 0,25 pentru falsuri repetate (3,53) față de noi (3,26). Contradicții știute: repetat 2,93 față de nou 2,59, t(39) = 2,93, p = 0,006. Necunoscute: 4,13 față de 3,92, t(39) = 2,79, p = 0,008. Pe norme de cunoaștere: știute repetate 3,41 față de 2,94, t(39) = 5,02.",
    signature: "„Asta am mai auzit” tratat ca „asta am verificat”.",
    recognize: "Dacă încrederea crește după a doua vedere și nu după o sursă, e fluență. Inclusiv când ai știut, odată, că e fals.",
    design: "Nu repeta minciuna în titlu ca s-o negi în subsol. Pune faptul adevărat în forma care va fi reluată. Fluenta lucrează pentru oricine o ocupă.",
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
      "Paradoxul alegerii spune că un raft mai lung te blochează și te lasă mai nemulțumit. Pe 63 de condiții din 50 de experimente, N = 5.036, efectul mediu este d = 0,02. Intervalul de 95% trece prin zero: de la −0,09 la 0,12.",
    mechanism:
      "Uneori mai multe opțiuni obosesc, mai ales fără o ordine și sub presiunea timpului. Alteori ajută, pentru că găsești ceva potrivit. Media literaturii nu susține o lege. Varianta de pe scenă a păstrat studiile spectaculoase și a pierdut restul. Meta-analiza nu a găsit o condiție suficientă care să pornească efectul de fiecare dată.",
    substrate:
      "Decizie și control prefrontal, plus costul comparării. Nu e o leziune produsă de un meniu lung. Este, când apare, o sarcină fără criteriu.",
    evidence:
      "Journal of Consumer Research, 2010, 37:409–425. d = 0,02, CI 95% [−0,09, 0,12]. Varianta între studii e reală. Asta înseamnă că un caz celebru, gemurile din magazin, nu stabilește legea. Nu citez aici procentele lui, pentru că metaanaliza este proba care le-a pus în context.",
    signature: "„Mai puține opțiuni, mereu”, scris pe un produs care are oricum un singur plan.",
    recognize: "Dacă oamenii se opresc doar când opțiunile nu se pot compara, problema e criteriul, nu numărul.",
    design: "Ordonează și spune criteriul. Nu tăia raftul doar din credința că 24 e toxic și 6 e moral.",
    refuse: "Nu numi o alegere deja făcută de tine „protecție contra paradoxului”, când media literaturii e zero.",
    limits:
      "Zero mediu nu înseamnă că niciun raft nu obosește. Înseamnă că nu ai dreptul să invoci pretextul ca pe o constantă. Caută moderatorul în cazul tău, nu în carte.",
    tags: ["scheibehenne", "alegere", "paradox", "optiuni", "meta", "2010", "iyengar"],
    related: ["arhitectura-alegerii", "meniu-algoritmic", "protocol-replicare"],
    protocols: [
      {
        cite: "Scheibehenne, Greifeneder & Todd, JCR, 2010",
        n: "50 de experimente, 63 de condiții, 5.036 de oameni",
        result: "d mediu = 0,02, interval −0,09 până la 0,12. Efectul de supraîncărcare nu este legea.",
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
      "În patru studii, pe umor, gramatică și logică, cvartila de jos s-a plasat în jurul percentilei 62. Scorul real era în jurul percentilei 12. Hârtia spune că nepriceperea fură și abilitatea de a vedea nepriceperea. Graficul e real. Mecanismul special nu e închis.",
    mechanism:
      "Ca să vezi o greșeală îți trebuie, uneori, aceeași competență care te face să n-o faci. Asta e teza. Critica din 2002 arată că regresia spre medie, plus tendința generală de a te crede peste medie, poate desena același tip de grafic fără un deficit metacognitiv separat. Cei foarte buni se subestimează și ei. Povestea populară păstrează doar jumătatea de jos și o transformă în insultă.",
    substrate:
      "Metacogniție prefrontală, acolo unde există. Experimentele sunt teste de performanță și estimări, nu scanări.",
    evidence:
      "Journal of Personality and Social Psychology, 1999, 77:1121–1134. Patru studii. Cvartila de jos: performanță în jur de percentila 12, estimare în jur de 62. Antrenamentul care chiar urca priceperea i-a ajutat să își vadă limita. Nu cita un coeficient de corelație care nu e în această frază: articolul dă percentile, nu un r unic pentru toată lumea.",
    signature: "„Dunning-Kruger” aruncat ca diagnostic către cineva care nu e de acord.",
    recognize: "Dacă vrei fenomenul, compară cvartile de performanță cu estimarea, pe o sarcină cu răspuns corect. Dacă vrei insulta, nu e protocolul.",
    design: "Arată oamenilor criteriul și rezultatul, nu eticheta. În datele lor, priceperea crescută a reparat calibrarea mai bine decât o predică despre umilință.",
    refuse: "Nu folosi numele ca armă de statut. Nu decide competența cuiva din încrederea cu care vorbește.",
    limits:
      "Percentilele sunt din sarcinile acelea, pe studenți. Nu sunt o lege a tuturor domeniilor. Mecanismul „dual burden” e contestat. Fenomenul de decalibrare la coadă rămâne de discutat cu regresia spre medie pe masă.",
    tags: ["dunning", "kruger", "percentila", "calibrare", "1999", "metacognitie"],
    related: ["protocol-replicare", "atribuire", "protocol-numeracy"],
    protocols: [
      {
        cite: "Kruger & Dunning, JPSP, 1999",
        n: "65, 45, 84 și 140 de studenți, în patru studii",
        result: "Rezumatul pe cele patru studii: coada de jos era la percentila 12 și s-a estimat la 62. La umor, N=65, aceeași coadă (16 oameni) s-a estimat la 58. La logică, N=45, scorul estimat a fost 62.",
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
      "O frică condiționată la un pătrat colorat a putut fi rescrisă dacă extincția începea la 10 minute după o singură reamintire. La 6 ore, sau fără reamintire, frica s-a întors a doua zi. Articolul spune că blocajul, pe memoria reactivată, a ținut cel puțin un an.",
    mechanism:
      "Reconsolidarea: recuperarea face urma labilă pentru o fereastră scurtă. Informația nouă, extincția, poate intra în urmă, nu doar peste ea. De aceea 10 minute și 6 ore nu sunt același tratament. Efectul a fost selectiv pentru stimulul reactivat, nu pentru un altul învățat în aceeași zi. Nu e ștergere garantată. Este o actualizare în fereastră.",
    substrate:
      "Conductanță a pielii, șoc la încheietură, doi stimuli vizuali. Amigdală implicată de literatura de condiționare, nu desenată aici ca o pată unică. Nature, 2010, 463:49–53.",
    evidence:
      "Trei brațe: reamintire apoi extincție la 10 minute, reamintire apoi extincție la 6 ore, extincție fără reamintire. Doar fereastra de 10 minute a blocat revenirea fricii la re-test. Abstractul raportează persistență de cel puțin un an și selectivitate pentru memoria reactivată.",
    signature: "„Trauma se șterge dacă o redeschizi.” Fără fereastră, fără stimul precis, fără măsură.",
    recognize: "Dacă metoda nu separă 10 minute de 6 ore, nu e protocolul lui Schiller. E o poveste despre uitare.",
    design: "Pentru o frică de laborator, contează când vii cu informația nouă după reactivare. Nu promite asta ca tratament de traumă.",
    refuse: "Nu redeschide o amintire traumatică ca să o „rescrii” fără un cadru clinic. Laboratorul nu îți dă voie.",
    limits:
      "Șoc pe piele, pătrate colorate, conductanță. Nu e PTSD. Traducerea clinică nu e închisă și nu citez aici o rată de vindecare pe care articolul nu o are. Un an este urmărirea raportată de autori pe paradigma lor, nu o garanție.",
    tags: ["schiller", "reconsolidare", "phelps", "ledoux", "extinctie", "2010", "fereastra"],
    related: ["reconsolidare", "protocol-sm", "conditionare-clasica"],
    protocols: [
      {
        cite: "Schiller et al., Nature, 2010, 463:49",
        n: "trei brațe: 10 min, 6 h, fără reamintire",
        result:
          "Doar extincția din interiorul ferestrei de 10 minute a blocat revenirea fricii. Efect selectiv pe stimulul reactivat. Autorii raportează persistență de cel puțin un an.",
        status: "ține",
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
    recognize: "Dacă demonstrația depinde să nu știi că ții un zâmbet, e varianta care a murit. Dacă îți cer să faci fața, efectul e mic și real în acest registru.",
    design: "Nu promite o schimbare de dispoziție dintr-un truc nevăzut. Un gest explicit poate muta un raport cu o fracțiune de punct. Atât.",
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
    title: "Prosopul din camera aceasta, nu planeta",
    kicker: "Goldstein, Cialdini & Griskevicius, 2008",
    summary:
      "Apelul „majoritatea oaspeților refolosesc prosopul” a dus la 44,1% reutilizare, semnificativ peste apelul clasic la mediu. Norma și mai îngustă, „în camera aceasta”, a bătut normele largi. În al doilea experiment au fost 1.595 de ocazii, în 53 de zile.",
    mechanism:
      "Norma descriptivă spune ce fac alții. Cu cât grupul seamănă mai mult cu situația ta, cu atât informația pare mai despre tine. Goldstein o numește normă provincială. Nu e morală. Este similaritate de context. De aceea un mesaj despre omenire pierde în fața unuia despre camera în care stai.",
    substrate:
      "Nu e un centru al conformității. Este o inferență socială: oamenii ca mine, aici, au făcut asta. Identitatea locală bate identitatea abstractă.",
    evidence:
      "Journal of Consumer Research, 2008, 35:472–482. Experimentul 1: norma descriptivă, 44,1% reutilizare a măcar unui prosop, peste mesajul de mediu. Relatările de presă ale autorilor pun diferența la circa 9 puncte față de mesajul standard. Experimentul 2: 1.595 de ocazii, 53 de zile. Normele descriptive, luate împreună, bat mesajul de mediu, iar norma provincială le bate pe cele mai largi. Nu inventez procentul exact al camerei: articolul îl are în tabel, iar propoziția care s-a replicat în rezumat este ordinea, nu o cifră rotundă de pe internet.",
    signature: "Un apel la salvarea planetei, și mirarea că nu bate un rând despre ce au făcut oaspeții din camera asta.",
    recognize: "Dacă mesajul descrie un grup din care omul nu se vede făcând parte, norma nu are unde să se agațe.",
    design: "Spune ce fac oamenii din același loc, când e adevărat. Nu inventa majoritatea. Minciuna de normă se întoarce când cineva numără.",
    refuse: "Nu fabrica un „majoritatea face” ca să împingi un act. Protocolul cere o normă reală, nu un afiș.",
    limits:
      "Este un hotel, un comportament ieftin, un prosop. Nu exporta 9 puncte la vaccinare, vot sau o identitate amenințată. Efectul e real și local.",
    tags: ["goldstein", "cialdini", "prosop", "norma", "provincial", "hotel", "2008"],
    related: ["norme-dovada", "conformitate", "identitate-sociala"],
    protocols: [
      {
        cite: "Goldstein, Cialdini & Griskevicius, JCR, 2008, exp. 1",
        n: "433 de ocazii în prima zi eligibilă, din 190 de camere",
        result: "Norma descriptivă: 44,1% au refolosit măcar un prosop, față de 35,1% la apelul de mediu. φ=0,09. Efectul e mic.",
        status: "ține",
      },
      {
        cite: "Același articol, exp. 2",
        n: "1.595 de ocazii, 53 de zile",
        result: "Norma provincială, camera aceasta, a bătut normele descriptive mai largi.",
        status: "ține",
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
    recognize: "Dacă după pauză te simți puțin mai bine și știi mai puțin din lume, ești în rezultatul lor, nu într-o renaștere.",
    design: "O pauză poate fi un experiment personal cu un efect mic așteptat. Măsoară somn, dispoziție și ce ai pierdut ca informație. Nu vinde resetarea chimică.",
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
    ],
  }),
  study({
    id: "protocol-acuratete",
    node: "pfc",
    title: "Distribuie fără să se uite la adevăr",
    kicker: "Pennycook, Epstein, Mosleh, Rand, Nature, 2021",
    summary:
      "Adevărul unui titlu schimbă puțin intenția de a distribui și schimbă mult judecata de acuratețe. Oamenii spun că vor să distribuie doar ce e adevărat. Un îndemn scurt către acuratețe urcă discriminarea. În modelul lor, neatenția explică 51% din distribuire, confuzia 33%, preferința pentru fals 16%.",
    mechanism:
      "Nu e, în primul rând, „oamenii își iubesc minciuna”. Este o atenție mutată pe identitate, pe amuzament, pe tabără. Preferința declarată pentru adevăr nu se aplică dacă adevărul nu e în cadru în secunda în care apeși. Întrebarea „e corect?” aduce preferința înapoi în act. De aceea partizanatul nu e singura poveste, și nici nu dispare.",
    substrate:
      "Control prefrontal pus pe criteriul care e activ acum. Dacă criteriul activ e grupul, adevărul rămâne disponibil și nefolosit. La fel ca fluența, doar că aici criteriul poate fi chemat înapoi cu o întrebare.",
    evidence:
      "Nature, 2021, 592:590–595. Patru experimente de sondaj și unul de teren pe Twitter. Studiul 3, n = 727, interacțiunea adevăr × intervenție b = 0,053, CI [0,032, 0,074]. Studiul 4, n = 780, b = 0,065. Descompunere: neatenție 51,2% [38,4, 62,0], confuzie 33,1% [25,1, 42,4], preferință 15,8% [11,1, 21,5]. Nu am pus aici N-ul de pe Twitter: articolul îl are, iar rezumatul care nu inventează spune doar că și acolo calitatea a urcat.",
    signature: "Concluzia că distribuirea dovedește credința. Articolul spune că nu o dovedește.",
    recognize: "Dacă omul judecă bine când îl întrebi și distribuie prost când nu îl întrebi, problema e cadranul atenției, nu o convingere secretă.",
    design: "Pune acuratețea în calea degetului, înainte de buton, nu într-un regulament pe care nu îl citește nimeni. Nu e suficient contra unei identități puternice. E un câștig măsurat.",
    refuse: "Nu folosi rezultatul ca să spui că dezinformarea e doar neatenție și deci inofensivă. 16% preferință tot e acolo. Și confuzia e reală.",
    limits:
      "Titluri, nu conversații lungi. Intervenția e mică și depinde de un moment de atenție. Nu oprește pe cine caută activ o minciună utilă taberei.",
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
      "Același profesor, două interviuri. Când a fost cald, studenții l-au plăcut mai mult și i-au găsit aspectul, gesturile și accentul mai plăcute. Când a fost rece, aceleași trăsături au devenit iritante. Mulți au crezut că impresia globală nu le-a mutat notele.",
    mechanism:
      "Evaluarea globală colorează atributele pe care omul crede că le judecă separat. Nu e doar o medie a trăsăturilor. Este o lectură în care simpatia schimbă ce vezi la față, la gest și la accent. Omul poate raporta apoi că nota pe trăsătură a venit înaintea simpatiei, deși datele merg în sens invers.",
    substrate:
      "Nu e un scaner. Este o judecată pe scală, după un interviu filmat. Impresia de ansamblu intră în evaluarea detaliului înainte ca omul să poată spune de unde a venit.",
    evidence:
      "Journal of Personality and Social Psychology, 1977, 35:250–256. 118 studenți de la Michigan, 62 bărbați și 56 femei. Pe scala de la 1 la 8, media de simpatie a fost 5,48 în condiția caldă și 3,18 în cea rece, t = 8,62, df = 117, p < 0,00001. Aspectul: t = 4,71. Gesturile: t = 4,06. Accentul: t = 3,78. Autorii spun că majoritatea celor din condiția caldă au găsit aspectul plăcut, iar majoritatea celor din condiția rece l-au găsit iritant. Nu pun aici procentele din figură: extrasul le dă aproximativ, nu ca cifre de tabel.",
    signature: "„Nu m-a influențat simpatia. Doar aspectul lui era neplăcut.”",
    recognize: "Dacă după o impresie bună toate detaliile par bune, sau după una rea toate par rele, cere judecata pe fiecare detaliu înainte de verdict.",
    design: "Separă criteriile. Notează aspectul, gestul și conținutul înainte să scrii impresia de ansamblu.",
    refuse: "Nu folosi o singură trăsătură plăcută ca să vinzi restul, și nu trata o primă impresie ca pe o măsurătoare.",
    limits:
      "Sunt studenți, un singur profesor filmat, un campus. Studiul arată că impresia globală mută notele pe atribute. Nu dă un procent universal pentru angajări sau pentru vot.",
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
    signature: "„A așteptat bezeaua, deci va reuși.” Laboratorul a măsurat întâi atenția, nu destinul.",
    recognize: "Dacă cineva vinde testul ca pe un verdict despre copil, cere eșantionul și controalele. Așteptarea de moment nu e nota de peste zece ani.",
    design: "Mută atenția de pe recompensă când vrei să aștepți. Nu transforma o medie de laborator într-o etichetă.",
    refuse: "Nu folosi testul ca să clasezi copii și nu promite că antrenarea așteptării le schimbă viața.",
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
];
