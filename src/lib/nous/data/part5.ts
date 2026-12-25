import type { Entry } from "@/lib/nous/types";

export const part5: Entry[] = [
  {
    id: "deturnare-amigdala",
    domain: "creier",
    node: "amy",
    title: "Deturnarea amigdalei",
    kicker: "Goleman i-a dat numele. Anatomia spune mai puțin.",
    summary:
      "Furia și frica îți trag atenția spre amenințare și îți îngustează judecata. Nu îți sting mintea ca pe un bec și nu te lasă incapabil să gândești.",
    mechanism:
      "Amigdala marchează ce pare urgent: o amenințare, o noutate, un semn de la alți oameni. Sub stres, partea din față a creierului, care ține regulile și cântărește viitorul, lucrează mai slab (Arnsten, Nature Reviews Neuroscience, 2009; am citit rezumatul). Atunci câștigă, probabil, reacția cea mai la îndemână: furia, distribuirea, riposta. Goleman a numit asta „hijack”, deturnare. Drumul scurt spre amigdală, care ar ocoli gândirea, e contestat la om (Pessoa și Adolphs, Nature Reviews Neuroscience, 2010; am citit rezumatul).",
    substrate:
      "Studiile de aici nu au văzut un întrerupător. Unul a numărat redistribuiri de mesaje, fără scaner. Unul a urmărit trei pacienți fără amigdală. Două au scanat grupuri mici de oameni, ca să vadă ce prezice cumpărarea.",
    evidence:
      "Brady și colegii, PNAS, 2017, n = 563.312 mesaje de pe Twitter: fiecare cuvânt moral și emoțional în plus a mers împreună cu circa 20% mai multe redistribuiri, media pe trei teme, IRR 1,20. O sinteză din 2025 a coborât cifra la 13%. Pe arme, studiul 1: IRR 1,19, circa 19%. Feinstein și colegii, 2013: trei pacienți fără amigdală au intrat în panică la aer cu 35% CO₂, deci frica nu stă doar acolo. La cumpărat, amigdala nu a spus nimic sigur: la 26 de oameni în scaner nu a prezis ce cumpără (Knutson și colegii, Neuron, 2007), iar la 26 de reclame TV nu a prezis vânzările, −0,164, eroare standard 0,253 (Venkatraman și colegii, Journal of Marketing Research, 2015).",
    signature:
      "Pulsul crește, sentința e gata, iar argumentul îl cauți după. Să verifici sursa pare o trădare.",
    recognize:
      "Spune propoziția fără cuvântul care jignește sau sperie. Dacă nu mai rămâne nimic, ai o emoție, nu o informație.",
    design:
      "Înainte să distribui, întreabă: care e sursa, din câți e numărul, ce ar spune un om cinstit din tabăra cealaltă? Dacă scrii tu mesajul, pune răspunsurile la vedere.",
    refuse: "Nu ține o mulțime în alarmă ca să-i vinzi atenția. Nu numi asta trezire civică.",
    limits:
      "Nu e un buton de vânzare: în cele două studii despre cumpărat citate aici, amigdala nu a prezis nimic sigur. Nu orice furie e deturnare, unele amenințări sunt reale. „Deturnarea” e o comparație dintr-o carte pentru publicul larg, nu un diagnostic.",
    tags: ["amigdala", "hijack", "indignare", "frica", "stres", "goleman", "outrage", "fight"],
    related: [
      "salienta",
      "axa-stres",
      "control-executiv",
      "negativitate",
      "grandstanding",
      "fara-buton-de-cumparare",
    ],
  },
  {
    id: "conditionare-operanta",
    domain: "creier",
    node: "str",
    title: "Condiționarea operantă",
    kicker: "Skinner · programul, nu caracterul",
    summary:
      "Ce urmează după o acțiune îi schimbă frecvența. În laborator, ce e recompensat doar uneori se stinge mai greu decât ce e recompensat de fiecare dată.",
    mechanism:
      "Operant înseamnă că răspunsul e emis ca să schimbe mediul. Raportul variabil, ca la păcănele, dă multe răspunsuri pentru puține întăriri și nu învață animalul când să se oprească, pentru că oprirea nu e semnalată. Like-ul, mesajul, noutatea sunt întăriri sociale, nu peleți. Analogia e de program de întărire, nu de identitate între om și porumbel.",
    substrate:
      "Striatumul dorsal învață obiceiul. Eroarea de predicție dopaminergică marchează întărirea surprinzătoare, nu plăcerea. Vezi wanting, nu o supă de dopamină.",
    evidence:
      "Ferster și Skinner, 1957, pe programe de recompensă. În 2016, 122 de oameni au jucat la păcănele simulate: după ce câștigurile s-au oprit, cei care câștigaseră la 30% dintre încercări au continuat mai mult decât cei cu 70%. Alt grup a găsit același lucru în 2023, pe 99 de oameni: cine fusese recompensat doar uneori a renunțat mai încet. Cât din timpul pe telefon vine din recompensa imprevizibilă și cât din informație reală nu e măsurat ca un singur procent cinstit.",
    signature:
      "Deschizi aplicația fără să știi ce cauți. Golul de după nu te învață să te oprești.",
    recognize:
      "Dacă nu poți spune ce anume ar conta ca destul, programul nu are criteriu de oprire.",
    design:
      "Întărire previzibilă și rară, la o oră aleasă, nu la fiecare deschidere. Oprirea trebuie să aibă un semnal la fel de clar ca recompensa.",
    refuse: "Nu proiecta un raport variabil asupra atenției cuiva care nu a cerut să fie antrenat.",
    limits:
      "Avantajul e din laborator. O lucrare din 2013 (am citit rezumatul) spune că cercetările de pe teren nu l-au confirmat, iar într-un studiu a dispărut când aceiași oameni au avut ambele feluri de recompensă. Nu orice folos intens e condiționare. Oamenii mai au scopuri. Programul explică persistența, nu tot conținutul.",
    tags: ["skinner", "operant", "intarire", "pacanele", "variabil", "extinctie"],
    related: ["recompensa-variabila", "rpe", "wanting-liking", "obicei"],
    protocols: [
      {
        cite: "Matthews, Shimoff, Catania & Sagvolden, JEAB, 1977",
        n: "38 de studenți în primul experiment",
        result:
          "Când apăsarea a fost modelată, nu demonstrată, și punctul cerea un gest de consum, raportul variabil a ținut o rată mai mare decât intervalul variabil cuplat, în fiecare pereche. Când răspunsul a fost demonstrat, diferența a dispărut. Programul schimbă frecvența. Instrucțiunea o poate acoperi.",
        status: "ține",
      },
    ],
  },
  {
    id: "conditionare-clasica",
    domain: "creier",
    node: "amy",
    title: "Semnalul care sună înainte",
    kicker: "Pavlov · sunetul nu e mesajul",
    summary:
      "Un sunet neutru, pus mereu înaintea unei vești, poate ajunge să-ți tragă puțin atenția, chiar dacă nu răspunzi. La telefon s-a măsurat că sunetul distrage. Nu s-a măsurat cum înveți să aștepți vestea.",
    mechanism:
      "În condiționarea clasică, un semnal neutru vine mereu înaintea a ceva important și ajunge să-l anunțe. Tonul notificării, vibrația și bulina roșie ar putea anunța la fel o veste de la cineva. La telefoane, asta e o explicație probabilă, nu una măsurată. Apăsarea ca să vezi ce e ține de alt mecanism, învățarea din rezultat (condiționarea operantă). Cele două se pot lega: semnalul trezește așteptarea, gestul o stinge.",
    substrate:
      "Amigdala și striatumul învață predicția. Nucleul accumbens răspunde la semnalul care anunță, adesea mai tare decât la recompensa deja așteptată.",
    evidence:
      "Că un semnal poate ajunge să anunțe altceva se știe de la Pavlov. La telefoane, Stothart și colegii, 2015, 166 de oameni analizați: un apel sau un mesaj la care omul nu răspundea a crescut greșelile la o sarcină de atenție. La mesaj, rezultatul e mai puțin clar decât la apel. Alt grup a măsurat în 2022, pe 69 de studenți: după vibrația unui telefon oarecare, nu după tonul lor, au răspuns în 432,97 milisecunde, față de 429,70 după alt sunet (d = 0,04, un efect foarte mic), iar greșelile nu au crescut. Niciunul dintre aceste studii nu a urmărit cum se învață așteptarea.",
    signature: "Tresari la un ton din altă cameră, apoi ești dezamăgit că nu era al tău.",
    recognize:
      "Dacă sunetul îți fură atenția înainte să știi ce scrie, lucrează semnalul, nu mesajul.",
    design:
      "Lasă sunet doar pentru câțiva oameni aleși. Restul, fără ton, mai ales când faci ceva care cere atenție.",
    refuse: "Nu pune un ton pe orice ca să împrumuți urgența unei vești reale.",
    limits:
      "Un studiu a găsit o distragere clară la apel și mai puțin clară la mesaj, altul una foarte mică, iar niciunul nu arată că sunetul te robește. În teorie, un semnal după care nu mai vine nimic își pierde puterea, iar unul după care vine din când în când ceva mare și-o păstrează.",
    tags: ["pavlov", "clasic", "notificare", "sunet", "anticipare", "ton"],
    related: ["conditionare-operanta", "recompensa-variabila", "salienta", "incertitudine-mesaj"],
  },
  {
    id: "modelul-fogg",
    domain: "individ",
    node: "str",
    title: "Comportamentul are nevoie de un semnal",
    kicker: "Fogg · dorință, ușurință, semnal",
    summary:
      "Faci un lucru când îl vrei, îți e ușor și ceva te pornește chiar atunci. E un fel folositor de a gândi un buton sau un obicei, nu o lege dovedită.",
    mechanism:
      "B.J. Fogg spune că dorința și ușurința trebuie să treacă împreună un prag, în clipa în care apare semnalul. Dorința urcă și coboară. Ușurința ține de câți pași sunt și cât trebuie să te gândești. Semnalul vine din afară, cum e o notificare, sau din tine: plictiseală, singurătate, o pauză.",
    substrate:
      "Nu e o scanare a creierului. Un studiu a întrebat oamenii ce vor, ce pot și ce fac. Altul a numărat vizitele și cumpărăturile de pe site, înainte și după reclame TV.",
    evidence:
      "Modelul e un cadru pentru cei care proiectează, nu un experiment. Agha și colegii, Journal of Health Communication, 2019, sondaj pe 617 bărbați căsătoriți din Pakistan: cei care spuneau că vor și pot foloseau prezervativul mult mai des. E o legătură din răspunsurile lor și nu încearcă semnalul. Semnalul are o măsurare mare: Liaukonyte, Teixeira și Wilbur, Marketing Science, 2015, 1.224 de reclame TV ale 20 de mărci (am citit rezumatul). Cele care cereau o acțiune au crescut vizitele pe site și vânzările imediat după difuzare. Cele cu informație sau emoție au scăzut vizitele, dar au crescut cumpărăturile. Contează și ce spune semnalul: Grant și Hofmann, Psychological Science, 2011, au pus afișe chiar lângă dozatoarele de săpun și gel dintr-un spital. Cel care amintea de pacienți a urcat folosirea de la 37,25% la 54,18%, cel despre propria sănătate n-a schimbat nimic.",
    signature: "Deschizi telefonul în fiecare pauză scurtă, fără să-ți amintești că ai hotărât.",
    recognize:
      "Întreabă ce te-a pornit, cât de ușor era și ce simțeai. Dacă toate trei erau acolo, nu da vina doar pe voință.",
    design:
      "Când omul vrea deja lucrul, cere un singur pas clar și fă-l ușor. Un obicei bun leagă-l de un semnal care vine mereu la fel. Pe unul rău îl slăbești dacă scoți semnalul sau pui un pas în plus.",
    refuse: "Nu lega semnalul de singurătatea sau de frica omului, ca să apese fără să vrea.",
    limits:
      "Reclamele TV arată doar că un semnal clar lucrează pe loc, nu că modelul întreg e adevărat. Sondajul arată o legătură, nu o cauză. Afișele au fost într-un singur spital. Un semnal nu ajută dacă omul nu vrea lucrul sau nu îl poate face.",
    tags: ["fogg", "prompt", "trigger", "abilitate", "captologie", "obicei", "plictiseala"],
    related: [
      "obicei",
      "frictiune",
      "conditionare-clasica",
      "plictiseala",
      "aparare-feed",
      "cere-pasul",
    ],
    protocols: [
      {
        cite: "Agha, Tollefson, Paul, Green & Babigumira, J. Health Commun., 2019",
        n: "617 bărbați căsătoriți, Pakistan urban, două valuri de sondaj",
        result:
          "Chestionar, nu experiment. Șansele de folosire a prezervativului au fost de 34 de ori mai mari la cei care spuneau că vor și pot decât la cei care spuneau că nici nu vor, nici nu pot. Arată o legătură din spusele lor, nu o cauză. Semnalul nu a fost încercat.",
        status: "mic",
      },
    ],
  },
  {
    id: "zeigarnik",
    domain: "individ",
    node: "acc",
    title: "Bucla deschisă",
    kicker: "Zeigarnik · neterminatul trage",
    summary:
      "O sarcină tăiată cere să fie reluată. Că o ții minte mai bine decât pe una terminată nu s-a ținut la meta-analiză. Badge-ul folosește bucla, nu o lege de memorie.",
    mechanism:
      "Zeigarnik a raportat în 1927 că sarcinile întrerupte se reamintesc mai bine. Meta-analiza nu a găsit acest avantaj de memorie. Ovsiankina a arătat tendința de a relua, și aceea s-a ținut. O notificare necitită e o sarcină fără sfârșit. Designul care taie intenționat la climax folosește restanța, nu o lege de memorie.",
    substrate:
      "Cingulatul anterior semnalează conflictul dintre scopul deschis și ceea ce faci acum. Memoria de lucru ține restanța până se închide sau decade.",
    evidence:
      "Meta-analiza din 2025, pe 38 de publicații, a găsit raport 0,99: neterminatul nu s-a ținut minte mai bine. Zeigarnik, 1927, pe primii 32 de subiecți, găsise reamintire de circa 1,9 ori mai bună. Reluarea, nu memoria, e partea care s-a ținut.",
    signature: "Nu numeri notificările. Le simți ca pe o ușă întredeschisă.",
    recognize:
      "Dacă revii ca să stingi un număr, nu ca să faci ceva, bucla e a produsului, nu a ta.",
    design:
      "Închide buclele la ore alese. Zero nesfârșit pe ecranul de blocare. Un final vizibil bate o infinitate de puncte.",
    refuse: "Nu tăia o conversație sau un episod doar ca să lași o restanță care readuce omul.",
    limits:
      "Oamenii uită și bucle importante. Anxietatea și perfecționismul umflă efectul. Nu e universal.",
    tags: ["zeigarnik", "bucla", "neterminat", "notificare", "badge"],
    related: ["conflict-acc", "modelul-fogg", "scroll-infinit", "incertitudine-mesaj"],
  },
  {
    id: "recompensa-variabila",
    domain: "creier",
    node: "str",
    title: "Recompensa care nu are orar",
    kicker: "Raport variabil · rezistă la gol",
    summary:
      "Dacă uneori vine ceva și de multe ori nu, verificarea continuă. Golul nu stinge comportamentul. Îl prelungește.",
    mechanism:
      "Pe un program variabil, următoarea întărire poate fi peste un răspuns sau peste treizeci. Oprirea e irațională local, pentru că următorul gest poate fi cel câștigător. Feed-ul, mesajele văzute fără răspuns și loot box-urile împart structura, nu neapărat aceeași putere. Eroarea de predicție e mare exact când nu te așteptai.",
    substrate:
      "Dopamina de wanting urcă la semnal și la surpriză, nu la sațietate. Striatumul leagă gestul de șansa, nu de plăcerea de după, care e adesea mică.",
    evidence:
      "La animale, raportul variabil e cel mai rezistent la extincție. La oameni, jocurile și rețelele sunt citate de designeri ca intenție. Dovezile de teren sunt mai slabe decât sloganul. Mecanismul de laborator e solid.",
    signature: "Încă o dată, deși ultimele zece n-au dat nimic.",
    recognize:
      "Dacă justifici următoarea deschidere prin faptul că asta ar putea fi cea bună, ești în program, nu în curiozitate.",
    design:
      "Arată când nu mai e nimic nou. Un gol cinstit stinge mai repede decât un gol care poate fi premiu.",
    refuse: "Nu ascunde golul ca să vinzi încă o tragere.",
    limits:
      "Nu e identic cu dependența de joc. Multe trageri sunt și sociale, și informative. Programul e o componentă, nu tot diagnosticul.",
    tags: ["variabil", "slot", "extinctie", "like", "loot", "dopamina", "wanting", "ferster"],
    related: ["conditionare-operanta", "rpe", "wanting-liking", "incertitudine-mesaj"],
    protocols: [
      {
        cite: "Flora & Pavlik, Bull. Psychon. Soc., 1990",
        n: "52 de studenți; grupurile din interiorul aceluiași om, câte 12",
        result:
          "Între grupuri, cei întăriți de fiecare dată au răspuns cel mai puțin la extincție. În același om, pe întărire continuă față de raport variabil 3, toți cei 12 au răspuns mai mult, la extincție, pe butonul întărit de fiecare dată. Efectul parțial a ținut între oameni și s-a inversat în același om. F(1, 34) = 9,62.",
        status: "contestat",
      },
    ],
  },
  {
    id: "incertitudine-mesaj",
    domain: "individ",
    node: "ins",
    title: "Mesajul văzut și tăcerea",
    kicker: "Incertitudine · nu e automat traumă",
    summary:
      "Un mesaj citit și lăsat fără răspuns supără mai des și mai repede decât unul necitit. Că asta te face să verifici mai des e o presupunere. Tăcerea nu este, prin ea însăși, legătură traumatică.",
    mechanism:
      "O explicație posibilă e intoleranța la incertitudine, descrisă de Dugas: starea de „nu știu încă” e mai greu de purtat decât un nu clar. Un mesaj văzut și fără răspuns spune că celălalt a citit, dar nu și ce urmează. Verificarea poate liniști pe moment și poate deveni un obicei. Un răspuns cald venit rar ar putea întări obiceiul ăsta, dar nu am găsit un studiu care să-l fi măsurat pe mesaje.",
    substrate:
      "Insula ține neliniștea interoceptivă. Amigdala marchează ambiguitatea socială ca posibilă amenințare. Atașamentul anxios îngustează pragul, nu inventează mecanismul.",
    evidence:
      "Hoyle și colegii, 2017, sondaj: când mesajul a fost citit și n-a venit răspuns, 42,8% au spus că s-au supărat, față de 30,3% când mesajul n-a fost citit. O echipă din Japonia a întrebat 317 studenți, în 2017, și 213 studente, în 2020: sentimentele neplăcute apăreau mai repede după un mesaj citit fără răspuns (am citit rezumatele). Toate sunt chestionare. Nu am găsit un experiment care să arate că un răspuns imprevizibil te ține să verifici. Dutton și Painter descriu legătura traumatică în abuz, cu frică și dependență de agresor. Să pui numele ăsta pe un mesaj fără răspuns întinde un termen clinic până se rupe.",
    signature: "Citești conversația pe care nu o deschizi, ca să nu rămână în aer.",
    recognize:
      "Dacă verifici ca să stingi o senzație, nu ca să afli ceva nou, verificarea a devenit un fel de a te liniști.",
    design:
      "Răspunsuri cu orar sau tăceri explicite. Pentru tine: o fereastră de răspuns, nu o vigilență continuă.",
    refuse: "Nu dispărea și nu reveni ca tactică. Nu numi asta chimie.",
    limits:
      "Sunt chestionare, iar cât de des verifici telefonul nu au măsurat. Oamenii au și vieți în care nu pot răspunde. Tăcerea poate durea fără să fie strategie. Nu judeca o relație după un semn de „văzut”.",
    tags: ["incertitudine", "vazut", "mesaj", "trauma", "atasament", "siguranta", "intermitent"],
    related: [
      "recompensa-variabila",
      "atasament",
      "intermitenta-sociala",
      "verificare-siguranta",
      "viteza-raspunsului",
      "prescurtari",
    ],
    protocols: [
      {
        cite: "Hoyle, Das, Kapadia, Lee & Vaniea, CHI, 2017",
        n: "402 expeditori și 316 destinatari, Mechanical Turk",
        result:
          "Când mesajul a fost citit și n-a venit răspuns, 42,8% au spus că s-au supărat, față de 30,3% când mesajul n-a fost citit. S-au simțit ignorați 26,9%, față de 12,7%. Dintre 294 de destinatari care credeau că celălalt poate vedea citirea, 201 (68,4%) au evitat să deschidă un mesaj din cauza semnului «văzut». E sondaj, nu un experiment de tăcere.",
        status: "ține",
      },
    ],
  },
  {
    id: "plictiseala",
    domain: "creier",
    node: "dmn",
    title: "Plictiseala nu e un gol de umplut",
    kicker: "DMN · mintea fără sarcină",
    summary:
      "Plictiseala e semnalul că sarcina e prea ușoară sau prea fără sens. Umplută instant, dispare și antrenamentul de a sta cu propriile gânduri.",
    mechanism:
      "Eastwood: plictiseala e dorința neîmplinită de angajare, nu simplă lipsă de stimuli. Rețeaua implicită se aprinde când nu ai o sarcină externă: simulare, amintire, proiect. Creația și ruminația folosesc aceeași rețea. Dacă orice secundă goală e astupată, rămâne anxietatea la contactul cu golul, nu pentru că golul e periculos, ci pentru că a devenit neantrenat.",
    substrate:
      "DMN: prefrontal medial, precuneus, joncțiune temporo-parietală. Saliența te scoate din ea la primul punct roșu. Telefonul prezent, chiar cu fața în jos, ocupă o parte din banda de lucru.",
    evidence:
      "Ward și colegii, 2017, au găsit că telefonul pe birou coboară memoria de lucru. Replicarea din 2022 nu a găsit efectul. Hartmann, 2020, pe 302 oameni, n-a găsit efect general pe memoria de scurtă durată sau pe cea prospectivă. Böttger, 2023: 22 de studii, g = −0,14; doar memoria a rămas semnificativă. Legătura plictiseală–creativitate e mică și instabilă. Nu vinde plictiseala ca pe un tonic garantat. Vinde-o ca pe o stare pe care merită să o poți tolera.",
    signature: "Trei secunde de coadă și mâna a găsit deja sticla.",
    recognize:
      "Dacă golul de două minute produce neliniște corporală, toleranța s-a subțiat. Nu e dependență dovedită. E un reflex de umplere.",
    design:
      "Lasă pauze fără ecran în tranziții: drum, masă, adormire. Un singur loc fără telefon antrenează mai mult decât o regulă globală.",
    refuse: "Nu umple fiecare așteptare a cuiva cu un stimul ca să nu simtă că există.",
    limits:
      "Plictiseala cronică poate fi și depresie sau mediu sărac, nu doar telefon. DMN nu e muzeul creativității.",
    tags: ["plictiseala", "dmn", "gol", "telefon", "ward", "creativitate", "rumina"],
    related: ["sine-narativ", "modelul-fogg", "reziduu-atentie", "somn-deplasare"],
  },
  {
    id: "reziduu-atentie",
    domain: "individ",
    node: "pfc",
    title: "Reziduul de atenție",
    kicker: "Leroy · comutarea nu e gratis",
    summary:
      "Când sari dintr-o sarcină neterminată, o parte din ea rămâne aprinsă în minte și te poate costa puțin la sarcina următoare. Dacă apuci s-o termini înainte să treci mai departe, costul dispare.",
    mechanism:
      "Sophie Leroy: după o comutare, scopul vechi nu se stinge pe loc. Monsell: trecerea de la o regulă la alta are un cost măsurabil. O notificare poate cere mai mult decât secunda ei, pentru că trebuie să reiei firul de unde l-ai lăsat. Ophir, Nass și Wagner, 2009: din 262 de studenți, au fost comparați 19 care făceau foarte des mai multe lucruri deodată și 22 care făceau asta rar. La comutare, costul celor dintâi a fost cu 167 de milisecunde mai mare. Wiradhany și Nieuwenstein, 2017: din 14 teste, 5 au dat o diferență clară; sinteza pe 39 de rezultate a găsit o legătură slabă, care nu mai e sigură după corecția pentru studii mici. Wiradhany, van Vugt și Nieuwenstein, 2019: 261 de oameni analizați, fără legătură între obiceiul ăsta și cât de ușor își pierd atenția. Repetările dau rezultate amestecate.",
    substrate:
      "Prefrontalul ține un singur set dominant. Cingulatul plătește conflictul la fiecare salt. Nu există un modul de paralelism pentru două judecăți verbale.",
    evidence:
      "Leroy, 2009, două experimente cu 84 și 78 de oameni: după o sarcină neterminată, cuvintele ei au rămas mai active în minte. Alt grup a încercat din nou, în 2020, cu 346 de oameni: cu cât se implicaseră mai mult în prima sarcină, cu atât le rămânea mai mult gândul la ea, mai ales când era neterminată. Costul asupra sarcinii următoare a fost însă foarte mic, −0,02, și a dispărut când prima fusese dusă la capăt. La 20 de membri de echipaj, urmăriți la 477 de treceri între sarcini, a fost și mai mic, −0,01. Cât costă o notificare reală, în muncă reală, studiile acestea nu măsoară.",
    signature: "Te întorci la text și recitești aceeași propoziție.",
    recognize:
      "Dacă ai nevoie de un minut ca să știi din nou ce făceai, secunda de ecran a fost un împrumut cu dobândă.",
    design:
      "Loturi: mesaje de trei ori pe zi, nu la fiecare vibrație. O sarcină închisă lasă mai puțin reziduu decât una abandonată la mijloc.",
    refuse: "Nu întrerupe munca adâncă a cuiva cu un prompt care putea aștepta un lot.",
    limits:
      "Costul măsurat asupra sarcinii următoare e foarte mic și se vede mai ales când prima rămâne neterminată. Unele comutări sunt necesare. Expertiza reduce costul, nu îl șterge. Un studiu vechi despre făcut mai multe deodată nu e o sentință despre o generație.",
    tags: ["reziduu", "switch", "multitasking", "leroy", "notificare"],
    related: ["control-executiv", "conflict-acc", "zeigarnik", "aparare-feed"],
  },
  {
    id: "ruta-periferica",
    domain: "individ",
    node: "pfc",
    title: "Ruta periferică",
    kicker: "Petty & Cacioppo · când subiectul te privește puțin",
    summary:
      "Când subiectul te privește puțin și n-ai încă o părere, semnele din jur pot cântări mai mult decât argumentul: cine vorbește, câți sunt de acord, cum arată. Studiile mari se contrazic în privința asta.",
    mechanism:
      "Modelul probabilității de elaborare: pe ruta centrală examinezi argumentele, iar pentru asta trebuie să vrei și să poți. Pe ruta periferică te iei după indicii: câți au distribuit, cât de indignat e tonul, dacă pare un expert. Modelul spune că indiciile cântăresc mai mult când îți pasă puțin sau când nu poți fi atent.",
    substrate:
      "Elaborarea centrală consumă prefrontal. Indiciile periferice sunt evaluări rapide de saliență și de normă, ieftine pentru amigdală și pentru citirea socială.",
    evidence:
      "Petty, Cacioppo și Goldman, JPSP, 1981, 145 de studenți. Când examenul era anul următor, argumentul tare a bătut argumentul slab. Când era peste 10 ani, a contat dacă sursa părea expertă. Argumentele tari: acord mediu 0,36. Cele slabe: −0,36. O sinteză din 2015, cu 134 de rezultate, susține în general ideea că argumentul bun contează mai mult când oamenii chiar se gândesc la mesaj. Un test din 2016, pe 2.365 de oameni, nu a găsit asta la cei cărora le place să gândească, iar altul din 2017, în nouă locuri, a găsit un efect foarte mic. O sinteză din 2010, cu 53 de studii, arată că sursa credibilă cântărește mai mult la cei care n-au încă o părere, dar cam la fel fie că subiectul îi privește mult, fie că îi privește puțin.",
    signature: "Știi că e adevărat pentru că toți sunt furioși, nu pentru că ai văzut cifra.",
    recognize:
      "Dacă poți numi emoția și nu poți numi propoziția, poate că te-ai luat după semne, nu după argument.",
    design:
      "Pune argumentul cel mai tare la vedere: și în testul din 2016, argumentele tari au convins mai mult decât cele slabe. Dacă omul n-are încă o părere, spune și cine vorbește și de ce se pricepe. Dă timp și o singură cifră verificabilă înainte să arăți câți sunt de acord.",
    refuse:
      "Nu îngropa un argument slab sub indignare, sub o mulțime și sub o față. Asta e periferic folosit ca să nu existe central.",
    limits:
      "Studiul din 1981 a schimbat doar cât de mult îl privea subiectul pe student. Nu a încercat graba, frica sau oboseala. Unele indicii periferice sunt informate: o instituție serioasă chiar prezice calitatea. Scurtătura nu e mereu eroare.",
    tags: ["elm", "periferic", "elaborare", "petty", "oboseala", "indiciu"],
    related: ["sisteme-duale", "deturnare-amigdala", "autoritate", "norme-dovada"],
  },
  {
    id: "adevar-iluzoriu",
    domain: "individ",
    node: "hip",
    title: "Adevărul prin repetare",
    kicker: "Hasher · fluent înseamnă familiar",
    summary:
      "O propoziție repetată se simte puțin mai adevărată, chiar când prima dată ai știut că e îndoielnică. Faptul că sună cunoscut trece drept dovadă.",
    mechanism:
      "Efectul adevărului iluzoriu: repetiția crește ușurința de procesare, iar ușurința e citită, greșit, ca familiaritate verificată. Funcționează și pentru afirmații pe care omul le-ar putea contrazice, dacă nu e atent în clipa aia. Un feed care reia aceeași teză de cinci ori nu argumentează. Crește fluența.",
    substrate:
      "Familiaritatea are o semnătură de memorie, distinctă de recuperarea sursei. Hipocampul ține episodul. Dacă sursa cade și fluența rămâne, rămâne senzația de deja știut.",
    evidence:
      "Hasher, Goldstein și Toppino, 1977: 40 de studenți. Enunțurile repetate au urcat de la 4,35 la 4,74 pe o scală de la 1 la 7, inclusiv cele false. Cele nereluate au rămas pe loc. O sinteză din 2026 a adunat 182 de studii cu 31.184 de oameni: efectul e sigur, dar mic (g = 0,37). Alt grup a urmărit 567 de oameni, în 2021 (am citit rezumatul): efectul se vedea și după o lună, dar scădea cu timpul.",
    signature: "A treia oară când o auzi, nu mai simți nevoia de sursă.",
    recognize:
      "Întreabă: de unde o știu, sau doar de câte ori. Dacă nu găsești prima sursă, ai fluență.",
    design:
      "Pune proba lângă idee de fiecare dată când o reiei. O idee adevărată, auzită din nou, pare puțin mai adevărată, iar efectul scade cu timpul, deci n-o spune o singură dată. Nu te baza însă doar pe repetiție: ajută puțin. Ca să aperi pe cineva de o minciună, spune-i cum lucrează repetiția înainte s-o audă iar.",
    refuse: "Nu inunda un public cu aceeași propoziție ca să se simtă cercetată.",
    limits:
      "Efectul e mic și scade cu timpul. Repetiția nu convertește orice. O credință puternică și opusă rezistă. Efectul e pe evaluarea de moment, mai ales la afirmații pe care nu le verifici.",
    tags: ["repetitie", "fluent", "hasher", "iluzoriu", "familiar", "minciuna"],
    related: ["disponibilitate", "influenta-continua", "memorie-falsa", "inoculare"],
  },
  {
    id: "influenta-continua",
    domain: "individ",
    node: "hip",
    title: "Influența care rămâne după corectare",
    kicker: "Informația retrasă nu pleacă de tot",
    summary:
      "O știre falsă, corectată, poate continua să-ți miște judecata, uneori doar puțin. Corectura spune că nu e așa. Povestea din cap o poate folosi mai departe.",
    mechanism:
      "Efectul de influență continuă: odată intrată într-o poveste cu cauză și urmare, informația nu se șterge mereu de tot printr-o negație. Creierul pare să prefere o cauză, chiar retrasă, unui gol. Corecturile funcționează mai bine când oferă o cauză alternativă, nu doar un „nu e adevărat”. De aceea o dezmințire seacă poate lăsa în urmă ceva din povestea inițială.",
    substrate:
      "Memoria episodică poate marca sursa ca falsă în timp ce inferența, deja consolidată, rămâne disponibilă. Cele două nu se actualizează împreună.",
    evidence:
      "Johnson și Seifert, 1994: 32 și 33 de studenți în primele două experimente. Corectura pusă imediat după faptul fals a lăsat tot atâtea concluzii greșite ca și corectura de la final. O cauză alternativă a redus efectul. O negație singură nu l-a șters. Alt grup a repetat primul experiment, în 2023, cu 44 de vorbitori de franceză, și rezultatul s-a confirmat. Că rămâne ceva e clar, cât rămâne nu: o sinteză cu 6.878 de oameni găsește un rest mare (d între 0,75 și 1,06), alta, cu 6.527 de oameni, unul foarte mic (r = −0,05). La cele trei studii noi am citit rezumatele.",
    signature: "Știi că s-a dezmințit și tot povestești varianta veche, cu un se zice.",
    recognize:
      "Dacă corectura ta e doar o negație, povestea inițială a rămas singura cauză din cameră.",
    design:
      "Înlocuiește cauza, nu o șterge. Spune ce s-a întâmplat de fapt, în aceeași lungime în care a circulat falsul. Nu te baza pe o etichetă: un clip fals, anunțat dinainte ca fals, tot a mișcat judecata oamenilor. De aceea nu pune pe nimeni să spună, într-un clip făcut cu AI, ce n-a spus.",
    refuse:
      "Nu lansa o cauză falsă ca să câștigi ziua, știind că dezmințirea de mâine s-ar putea să nu o scoată de tot din mintea oamenilor.",
    limits:
      "Cele două sinteze dau răspunsuri diferite la cât rămâne: una spune mult, alta foarte puțin. Rămâne mai mult când falsul a fost repetat, vine dintr-o sursă de încredere sau corectura vine târziu. Oamenii motivați să verifice reduc efectul. Nu e o condamnare la minciună permanentă.",
    tags: [
      "dezmintire",
      "continua",
      "lewandowsky",
      "sursa",
      "cauza",
      "fals",
      "johnson",
      "seifert",
      "corectie",
      "corectura",
    ],
    related: [
      "adevar-iluzoriu",
      "memorie-falsa",
      "reconsolidare",
      "transport-narativ",
      "om-sau-ai",
    ],
  },
  {
    id: "heuristica-afect",
    domain: "individ",
    node: "ins",
    title: "Ce îți place pare mai puțin riscant",
    kicker: "Slovic · întâi senzația, apoi riscul",
    summary:
      "Dacă ceva îți place, pare și mai folositor, și mai puțin riscant. Dacă te sperie, pare și mai puțin folositor. În lume, riscul și folosul merg adesea împreună. În minte, merg invers.",
    mechanism:
      "Slovic spune că întrebăm întâi sentimentul și din el deducem faptele. E o explicație, nu ceva măsurat direct: repetările arată că riscul și folosul merg invers în minte, nu de ce.",
    substrate:
      "Nu e o scanare a creierului. Oamenii au dat note: cât de riscant și cât de folositor li se pare un lucru.",
    evidence:
      "Finucane și colegii, Journal of Behavioral Decision Making, 2000, 54 de oameni: pe 23 de activități, cu cât folosul părea mai mare, cu atât riscul părea mai mic. Legătura a fost −0,75 fără grabă și −0,80 sub presiune de timp. Efendić și colegii, Social Psychological and Personality Science, 2022, au repetat al doilea lor studiu pe 1.552 de oameni: un risc spus mai mare a scăzut folosul perceput, iar un folos spus mai mare a scăzut riscul. O excepție: când folosul era spus mic, riscul a rămas pe loc.",
    signature: "Cifra care contrazice sentimentul pare propagandă.",
    recognize:
      "Scrie într-un cuvânt ce simți, apoi citește cifrele. Dacă nu mută nimic, judecă sentimentul.",
    design:
      "Arată riscul și folosul unul lângă altul, cu sursa, nu în două mesaje opuse. Lasă omului timp între emoție și hotărâre.",
    refuse:
      "Nu stârni întâi frica sau adorația ca omul să nu mai vadă cifra. Dacă produsul are un risc, spune-l.",
    limits:
      "Repetările arată că riscul și folosul merg invers în minte, nu că sentimentul e cauza. Întrebările au fost despre tehnologii și activități, nu despre produse din magazin. Sentimentul e și el o informație: un pericol adevărat trebuie simțit.",
    tags: ["afect", "slovic", "risc", "sentiment", "dezgust", "valoare"],
    related: ["prospect", "deturnare-amigdala", "interoceptie", "disponibilitate"],
  },
  {
    id: "dezvoltare-adolescent",
    domain: "creier",
    node: "pfc",
    title: "Creierul încă sensibil la grup",
    kicker: "Blakemore · adolescența nu e un defect",
    summary:
      "În adolescență, părerea semenilor cântărește mai mult decât la adulți. Când doar privesc, semenii împing puțin spre risc; când arată că vor riscul, împing mai tare. Nu e o lipsă de morală. E o vârstă la care controlul pe termen lung e încă în construcție.",
    mechanism:
      "Sarah-Jayne Blakemore și Eveline Crone: regiunile din creier legate de viața socială se maturizează în alt ritm decât cele care țin de control. Contează mai mult ce arată semenii că fac și cred decât simplul fapt că sunt de față. Like-urile nu creează nevoia de statut. O găsesc acolo și o pun în cifre. Aceeași vârstă face posibil și învățatul de la ceilalți, nu doar rana.",
    substrate:
      "Striatumul răspunde puternic la recompensa socială în acești ani. Prefrontalul își rafinează conexiunile mai lent. Nu e un frontal lipsă. E un frontal încă scump de folosit sub presiunea grupului.",
    evidence:
      "Gardner și Steinberg, 2005, într-un joc de condus: cu doi semeni de față, oamenii au riscat mai mult, iar diferența a fost mai mare la adolescenți și la tineri decât la adulți. Alții au adunat apoi 53 de lucrări, în 2022: când semenii doar privesc, adolescenții riscă doar puțin mai mult, g = 0,16, un efect mic, clar doar când semenii arată că vor riscul. O sinteză din 2026, pe 79 de lucrări, găsește o influență mai mare, g = 0,47, mai ales când adolescentul află ce fac sau ce cred ceilalți, dar nu compară adolescenții cu adulții. Pe 563 de oameni, în 2015, influența părerii altora a scăzut cu vârsta. Despre ecrane și bunăstare, Orben și Przybylski găsesc legături mici la nivel de populație.",
    signature: "„Ce o să zică ceilalți?” vine înaintea lui „ce cred eu?”.",
    recognize:
      "Dacă un adolescent verifică înainte să simtă, mediul a pus un contor pe o sensibilitate normală.",
    design:
      "Arată-i ce fac bine cei de vârsta lui și ce cred ei: asta îl mișcă mai mult decât simplul fapt că îl privește cineva. Spații fără cifre publice. Norme de grup care premiază și absența, nu doar prezența.",
    refuse:
      "Nu exploata fereastra de statut a unui minor cu metrici, streak-uri și comparație publică.",
    limits:
      "Adolescenții nu sunt incapabili de judecată. Mulți o folosesc bine. Vârsta nu e o diagnoză și nici o scuză pentru design prădător.",
    tags: ["adolescent", "blakemore", "semeni", "statut", "risc", "minor"],
    related: ["control-executiv", "sociometru", "comparatie-sociala", "identitate-sociala"],
  },
  {
    id: "somn-deplasare",
    domain: "creier",
    node: "hpa",
    title: "Somnul e împins, nu doar luminat",
    kicker: "Deplasare · lumina albastră e supra-vândută",
    summary:
      "Telefonul strică somnul mai ales pentru că fură ora și te ține agitat, nu pentru că un pixel albastru îți oprește melatonina ca într-o reclamă.",
    mechanism:
      "Două căi, de puteri diferite. Lumina seara poate deplasa ceasul, dar doza unui ecran obișnuit e mică față de luminile camerei și față de soarele de dimineață. Calea mare e deplasarea: încă un episod în locul somnului, plus agitația din conflict, joc sau mesaj. Corpul nu se liniștește la comandă când închizi ecranul. A doua zi plătești datoria: te stăpânești mai greu și redeschizi telefonul.",
    substrate:
      "Nucleul suprachiasmatic pentru ceas. HPA și noradrenalina pentru starea de veghe. Somnul cu unde lente consolidează. Tăierea lui subțiază a doua zi exact controlul de care ai nevoie ca să nu tai din nou somnul.",
    evidence:
      "Chang și colegii, 2015, pe 12 adulți, au găsit că un cititor luminos, circa 4 ore seara, a suprimat melatonina și a întârziat adormirea față de cartea tipărită. Doza e de laborator. Agarwal și Ananthakrishnan, Management Science, 2026 (am citit rezumatul), pe aproape 7.000 de telefoane americane: cei care au ajuns să folosească mult TikTok au stat cu 221 de minute mai mult pe telefon pe săptămână, mai ales noaptea, s-au culcat mai târziu și au dormit ceva mai puțin. Nu dovedește că orice privire pe telefon face același lucru. Nu vinde ochelari galbeni ca soluție principală.",
    signature: "Promiți că asta e ultima și ora se mută de două ori.",
    recognize: "Dacă problema e ora, nu nuanța, filtrul de culoare e un ritual, nu o intervenție.",
    design:
      "Un încărcător în afara patului și o oră de oprire a feed-ului. Lumina de dimineață bate filtrul de noapte.",
    refuse: "Nu proiecta autoplay după ora la care omul a spus că doarme.",
    limits:
      "Unii au insomnie fără ecran. Un telefon poate fi și unealta unui om de noapte. Mecanismul nu acoperă toate veghile.",
    tags: ["somn", "albastru", "melatonina", "deplasare", "noapte", "autoplay", "chang"],
    related: ["axa-stres", "control-executiv", "scroll-infinit", "plictiseala"],
  },
  {
    id: "verificare-siguranta",
    domain: "individ",
    node: "acc",
    title: "Verificarea ca liniștire",
    kicker: "Comportament de siguranță · anxietatea învață",
    summary:
      "Gestul care îți taie anxietatea pe loc o învață că fără gest nu erai în siguranță. Verificarea e tratament de o secundă și antrenament de un an.",
    mechanism:
      "În modelele de anxietate, comportamentul de siguranță previne catastrofa temută și astfel nu lași catastrofa să fie infirmată. Verificarea mesajului, a like-ului, a știrii îngrozitoare reduce tensiunea. Creierul înregistrează: tensiunea a trecut pentru că am verificat. Data viitoare, pragul e mai jos. Este aceeași logică ca la reassurance seeking, nu o voință slabă.",
    substrate:
      "Cingulatul ține conflictul deschis până la gest. Închiderea lui e întărire negativă: nu primești un premiu, scapi de o stare. Scăparea se învață la fel de bine.",
    evidence:
      "Salkovskis pe comportamente de siguranță în anxietate. Experimentele în care siguranța e blocată arată că anxietatea urcă scurt și apoi coboară dacă nu apare catastrofa. Fără acest test, bucla rămâne.",
    signature: "Te liniștești trei minute, apoi nu mai știi dacă ai verificat bine.",
    recognize:
      "Dacă funcția gestului e să stingă o senzație, nu să îndeplinească o sarcină, e siguranță.",
    design:
      "Amână verificarea cu o fereastră fixă. Lasă anxietatea să coboare fără gest, o dată, ca să învețe cealaltă lecție.",
    refuse: "Nu trimite alarme ca să creezi o tensiune pe care doar produsul tău o poate închide.",
    limits:
      "Unele verificări sunt justificate: un copil, o gardă, o știre care chiar schimbă ziua. Criteriul e catastrofa, nu obiceiul.",
    tags: ["siguranta", "anxietate", "verificare", "linistire", "salkovskis", "bucla"],
    related: ["incertitudine-mesaj", "axa-stres", "zeigarnik", "conflict-acc"],
  },
];
