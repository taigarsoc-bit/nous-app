import type { Entry } from "@/lib/nous/types";

export const part1: Entry[] = [
  {
    id: "sisteme-duale",
    domain: "individ",
    node: "pfc",
    title: "Două sisteme de gândire",
    kicker: "Kahneman · proces dual",
    summary:
      "Mintea are un mod rapid, mereu pornit, și un mod lent, care verifică. Cel lent cere efort și de obicei doar aprobă ce a propus deja cel rapid.",
    mechanism:
      "Sistemul 1 dă impresii și răspunsuri care vin de la sine: recunoaștere, amenințare, citirea unei fețe. Sistemul 2 intră când ceva nu se potrivește, când apare ceva nou sau când trebuie ținută minte o regulă. Nu e un om mic și înțelept din cap. E un controlor care poate urmări puține lucruri deodată.",
    substrate:
      "La Frederick s-au numărat răspunsurile corecte la trei întrebări, nu s-a scanat creierul. În alte studii, când trebuie ținută o regulă sau oprit un răspuns grăbit, lucrează mai mult zone din fața creierului.",
    evidence:
      "Frederick, 2005: 3.428 de oameni în 35 de studii, mai ales studenți. Media la testul de reflecție a fost 1,24 din 3. 33% au avut scor 0. 17% au avut scor 3. La MIT media a fost 2,18, la Toledo 0,57. Evans și Stanovich au separat tipuri de procese, nu două creiere. DeWall și colegii, Emotion Review, 2016 (am citit rezumatul): emoția simțită pe loc a prezis ce fac sau ce judecă oamenii în 22% din testele adunate; emoția la care te aștepți după, în 87%, dar acolo testele sunt puține. Cifra de «95%» circula ca regulă aproximativă despre gândirea neconștientă (Lakoff și Johnson, 1999; am citit un fragment). Într-un interviu din 2003, profesorul Gerald Zaltman de la Harvard o leagă de deciziile de cumpărare, iar o recenzie a cărții lui, în Times Higher Education, spune că nu arată cum a calculat-o.",
    signature: "Răspuns imediat, încredere mare, justificare construită după.",
    recognize:
      "Dacă ai avut întâi concluzia și abia apoi argumentele, mintea lentă doar a căutat motive pentru ea.",
    design:
      "Mută deciziile grele într-un moment lent: pauză, regulă scrisă, a doua privire de la cineva care nu a văzut prima impresie.",
    refuse: "Nu grăbi omul ca să nu apuce să gândească. Lasă-i timp și o cale ușoară să spună nu.",
    limits:
      "Metafora nu e anatomie. Nu există un comutator. «95% din decizii sunt emoționale» nu e din Kahneman și nu e măsurat: cifra vorbea despre gândirea neconștientă, iar neconștient nu înseamnă emoțional. Multe greșeli vin din lipsa de cunoștințe, nu din lene.",
    tags: [
      "sistem 1",
      "sistem 2",
      "kahneman",
      "decizie",
      "intuitie",
      "control",
      "frederick",
      "crt",
      "reflectie",
    ],
    related: ["control-executiv", "conflict-acc", "prospect", "fara-buton-de-cumparare"],
  },
  {
    id: "control-executiv",
    domain: "creier",
    node: "pfc",
    title: "Controlul executiv",
    kicker: "Prefrontal · o regulă ținută activă",
    summary:
      "Partea din față a creierului nu e sediul personalității. Ține un scop activ în timp ce lumea împinge un răspuns mai ușor, mai vechi sau mai pe placul celorlalți.",
    mechanism:
      "Trei operații: ții minte și împrospătezi ce ai de făcut, treci de la o sarcină la alta, oprești răspunsul care vine primul. Un scop limpede înclină balanța. Fără el câștigă legătura cea mai puternică. Miller și Cohen l-au descris ca o împingere de sus în jos.",
    substrate:
      "Dorsolateral pentru reguli. Ventromedial pentru valoarea pe termen lung contra impulsului. Cingulatul anunță conflictul. Ganglionii bazali execută sau frânează.",
    evidence:
      "Leziunile frontale pot lăsa scorurile de inteligență intacte și rupe viața: perseverare, impuls, nepăsare față de consecințe. Stroop și Wisconsin sunt probele solide, nu anecdota lui Gage.",
    signature: "Știe regula și tot o încalcă când rutina veche are indiciul potrivit.",
    recognize:
      "Dacă regula dispare sub oboseală, foame sau viteză, controlul a fost doar declarat, nu pus în mediu.",
    design:
      "Scrie regula acolo unde se face fapta. Scoate din vedere răspunsul care vine primul. De somn are nevoie partea asta a creierului; nu e un premiu moral.",
    refuse: "Nu cere unui om epuizat să se abțină prin caracter.",
    limits:
      "Teza tare a epuizării eului nu s-a replicat. Oboseala contează. Rezervorul unic e prea simplu.",
    tags: ["prefrontal", "inhibitie", "stroop", "executiv", "vointa", "macleod"],
    related: ["conflict-acc", "sisteme-duale", "obicei"],
  },
  {
    id: "conflict-acc",
    domain: "creier",
    node: "acc",
    title: "Monitorul de conflict",
    kicker: "Cingulat anterior",
    summary:
      "O zonă din mijlocul creierului, cingulatul, nu decide ce e bine. Semnalează că două răspunsuri se bat sau că a ieșit mai rău decât te așteptai. E alarma, nu judecătorul.",
    mechanism:
      "În modelul lui Botvinick, conflictul cere mai mult control prefrontal. În variantele mai noi, regiunea codifică surpriza neplăcută. Conflictul e un semnal de învățare, nu o emoție de rușine.",
    substrate:
      "Cingulatul anterior dorsal, legat de prefrontal. Potențialul ERN apare pe EEG la zeci de milisecunde după greșeală, adesea înainte de relatarea conștientă.",
    evidence:
      "Stroop și flanker produc ERN. Leziunile schimbă ajustarea de după eroare. Regiunea ține și de efort, și de durere socială. O singură funcție nu o acoperă.",
    signature:
      "O strângere scurtă, înainte de explicație. Jenă, îndoială sau instinct sunt numele pe care li le dăm.",
    recognize:
      "Tăcerea după o obiecție neformulată e tot conflict. Monitorul a sunat, controlul a ales apartenența.",
    design:
      "Fă eroarea vizibilă și ieftină devreme. Un debrief fără pedeapsă lasă semnalul să învețe.",
    refuse: "Nu folosi rușinea publică ca monitor artificial. Rușinea închide raportarea.",
    limits: "Spune conflict sau surpriză, nu centru al moralei.",
    tags: ["cingulat", "acc", "conflict", "eroare", "stroop", "ern", "macleod"],
    related: ["control-executiv", "disonanta", "conformitate"],
  },
  {
    id: "salienta",
    domain: "creier",
    node: "amy",
    title: "Ce contează acum: amigdala și amenințarea",
    kicker: "Amigdală · nu centrul fricii",
    summary:
      "Amigdala, o zonă mică din creier, marchează ce contează acum și trage atenția și memoria spre acel lucru. Frica e doar unul dintre lucrurile care contează.",
    mechanism:
      "Un lucru neutru legat de ceva puternic ajunge să pară și el urgent. Când legătura se stinge, urma nu dispare. Se învață o frână nouă, care ține mai ales în locul în care a fost învățată.",
    substrate:
      "Scanări ale creierului, adunate din sute de studii, și teste pe oameni cu amigdala vătămată pe ambele părți. Frâna ține de partea din față a creierului, iar locul în care e valabilă, de hipocamp.",
    evidence:
      "Oamenii cu amigdala vătămată pe ambele părți recunosc mai greu frica de pe fețe, dar nu toți: din nouă, unii aveau o greutate mare, alții erau aproape normali (Adolphs și colegii, Neuropsychologia, 1999). Cel mai studiat e cazul S.M. În 385 de studii cu scanarea creierului, amigdala a răspuns mai des la ce stârnea emoție decât la ce era neutru, inclusiv la lucruri plăcute, iar la frică și dezgust mai des decât la bucurie (Costafreda și colegii, Brain Research Reviews, 2008). La amândouă am citit rezumatul.",
    signature:
      "Atenția se lipește. Corpul se pregătește înaintea poveștii. Memoria rămâne vie și îngustă.",
    recognize:
      "Un mesaj care te sperie înainte să-ți dea o cifră ți-a prins deja atenția. Întreabă-te ce ai scăpat din vedere cât te uitai la amenințare.",
    design:
      "Lângă un pericol real spune și un gest care chiar ajută și pe care omul îl poate face. Fără el, frica schimbă puțin, și nici asta sigur.",
    refuse: "Nu ridica frica ca să vinzi o scăpare falsă.",
    limits:
      "Nu diagnostica pe nimeni dintr-o reacție. Frica socială și cea fizică nu sunt identice.",
    tags: ["amigdala", "frica", "amenintare", "conditionare", "salienta"],
    related: ["axa-stres", "memorie-context", "scarcitate", "apel-frica"],
    protocols: [
      {
        cite: "Costafreda, Brammer, David & Fu, Brain Research Reviews, 2008",
        n: "385 de studii PET și fMRI",
        result:
          "Stimulii emoționali au avut o probabilitate mai mare de activare a amigdalei decât cei neutri. Frica și dezgustul au avut o probabilitate mai mare decât fericirea. Învățarea aversivă a urcat și ea probabilitatea.",
        status: "ține",
      },
      {
        cite: "Adolphs et al., Neuropsychologia, 1999",
        n: "9 persoane cu leziune bilaterală de amigdală",
        result:
          "Grupul a fost afectat la recunoașterea fricii față de controale. Performanțele individuale au mers de la afectare severă la aproape normale. Niciun subiect nu a fost afectat la recunoașterea fețelor fericite.",
        status: "mic",
      },
    ],
  },
  {
    id: "memorie-context",
    domain: "creier",
    node: "hip",
    title: "Memorie și context",
    kicker: "Hipocamp · episodul, nu fișierul",
    summary:
      "Hipocampul leagă unde, când, cu cine și ce a urmat. Fără el rămân deprinderi și fapte rupte de scena lor. Memoria e o reconstrucție, nu o redare.",
    mechanism:
      "Un fragment reaprinde patternul întregului episod. Golurile se completează cu schemă. Contextul decide ce se recuperează. De aceea uiți în altă cameră de ce ai intrat.",
    substrate:
      "Hipocamp și cortex entorinal pentru indice. Cortexul păstrează treptat schemele. Somnul cu unde lente consolidează. Cortizolul cronic îngustează codarea.",
    evidence:
      "H.M. a pierdut episoadele noi și a păstrat procedurile. Studiul cu scafandrii, Godden și Baddeley, 1975: 18 testați, analiza pe 16, reamintire mai bună în același mediu. Replicarea din 2021, pe 16 scafandri, nu a găsit același tipar.",
    signature:
      "Încredere fără acces la sursă: știi că s-a întâmplat, nu dacă ai văzut, auzit sau dedus.",
    recognize: "O amintire vividă nu e o probă. Vividitatea urmărește emoția și repetiția.",
    design: "Leagă o decizie de un loc, o oră, o propoziție. Indiciile externe bat intenția goală.",
    refuse:
      "Nu reconstrui trecutul cuiva prin întrebări sugestive și apoi trata versiunea ca pe un fapt.",
    limits: "Amintirile flash nu sunt imune. Încrederea și acuratețea se despart sub emoție.",
    tags: ["hipocamp", "memorie", "context", "consolidare"],
    related: ["memorie-falsa", "reconsolidare", "axa-stres"],
  },
  {
    id: "reconsolidare",
    domain: "creier",
    node: "hip",
    title: "Reconsolidarea",
    kicker: "Amintirea se rescrie când e redeschisă",
    summary:
      "O amintire reactivată e, pentru o fereastră scurtă, maleabilă. Creierul o salvează din nou. Nu e buton de ștergere.",
    mechanism:
      "Actualizarea cere o eroare de predicție, nu doar reamintire. Fără surpriză, redeschiderea nu rescrie mare lucru. Extincția învață o frână nouă, nu șterge urma veche.",
    substrate:
      "Hipocamp pentru episoade, amigdală pentru frica asociată, prefrontal pentru context. Nader la animale, Schiller la oameni sunt reperele, nu un protocol clinic închis.",
    evidence:
      "Meta-analizele pe traume și fobii sunt mixte. Efectul există și nu e un ștergător universal.",
    signature:
      "Povestea se schimbă puțin la fiecare repovestire. Omul poate re-salva fără să mintă intenționat.",
    recognize: "Întrebările cu detalii sugerate scriu peste urmă. Nu scot adevărul curat.",
    design:
      "Pentru o teamă învățată, expunerea ca extincție e mai cinstită decât promisiunea că ștergi trecutul.",
    refuse: "Nu promite nimănui rescrierea unei amintiri la comandă.",
    limits: "Granița dintre reconsolidare și extincție e încă disputată.",
    tags: ["reconsolidare", "memorie", "extinctie", "nader", "schafe"],
    related: ["memorie-context", "memorie-falsa", "salienta"],
    protocols: [
      {
        cite: "Schiller et al., Nature, 2010",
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
  },
  {
    id: "rpe",
    domain: "creier",
    node: "str",
    title: "Dopamina: cât a greșit așteptarea",
    kicker: "Schultz · eroarea de predicție, nu fericirea",
    summary:
      "Dopamina măsoară diferența dintre ce ai primit și ce te așteptai. Nu măsoară plăcerea. Din surpriză înveți. Previzibilul se stinge.",
    mechanism:
      "Înainte de învățare, neuronii trag la recompensă. După, trag la semnalul care o prezice și tac dacă ea vine exact. Dacă lipsește, activitatea cade sub linia de bază. Acesta e semnalul pe care îl folosesc modelele de reinforcement learning.",
    substrate:
      "Aria tegmentală ventrală către striatul ventral și prefrontal. Striatul dorsal preia rutinele previzibile. Plăcerea senzorială ține mai mult de opioide, în puncte mici, nu de vârful de dopamină.",
    evidence:
      "Schultz, Dayan și Montague, 1997. La oameni, semnale compatibile în striat. Recompensele rare și variabile țin predicția nesăturată: jocuri, notificări, streak-uri.",
    signature:
      "Urmărirea crește când rezultatul e aproape și incert. Obținerea previzibilă pare plictiseală. E predicție împlinită.",
    recognize: "Recompensele variabile nu îți dau bucurie. Îți țin eroarea de predicție deschisă.",
    design:
      "Leagă o recompensă previzibilă de un efort real. Una întâmplătoare învață compulsiunea.",
    refuse: "Nu proiecta recompense variabile ca să ții oamenii agățați de un click gol.",
    limits:
      "Dopamina face și mișcare, și efort, și atenție la ce contează. Nu e nici fericire, nici doar o formulă.",
    tags: ["dopamina", "recompensa", "striatum", "rpe", "schultz", "dayan", "montague"],
    related: ["wanting-liking", "obicei", "frictiune"],
    protocols: [
      {
        cite: "Pessiglione et al., Nature, 2006",
        n: "39 de adulți scanați: 13 placebo, 13 haloperidol, 13 L-DOPA",
        result:
          "L-DOPA a câștigat 66,7 lire, eroare standard 1,00. Haloperidolul a câștigat 61,0, eroare standard 2,10, P < 0,05. Pierderile nu s-au despărțit la fel: 26,7 față de 28,9. Semnalul striatal de eroare de predicție a fost modulat de droguri pe câștiguri, nu pe pierderi.",
        status: "mic",
      },
    ],
  },
  {
    id: "wanting-liking",
    domain: "creier",
    node: "str",
    title: "Dorință fără plăcere",
    kicker: "Berridge · a dori nu e același lucru cu a-ți plăcea",
    summary:
      "Poți dori puternic ceva care nu-ți mai place. În creier, dorința și plăcerea merg pe drumuri diferite. Dependența și scroll-ul stau în crăpătura dintre ele.",
    mechanism:
      "Dorința ține de dopamină: un semn, ca o notificare sau un miros, te împinge spre lucrul acela. Plăcerea, când îl ai, ține mai mult de opioidele din creier. Cu timpul, dorința poate crește fără să crească și plăcerea. Adesea semnul, nu lucrul, aprinde dorința.",
    substrate:
      "Nucleus accumbens: câteva zone mici pentru plăcere, o rețea largă pentru dorință. Partea din față a creierului poate ști că nu merită și tot pierde în fața semnului. Robinson și Berridge îi spun sensibilizare.",
    evidence:
      "La animale, dopamina crește apăsarea pe manetă fără să crească semnele de plăcere de pe față. La oameni, pofta mare și plăcerea scăzută pot sta împreună.",
    signature:
      "Urgență înainte, mai puțin decât promitea în timpul actului, ușurare scurtă, apoi indiciul următor.",
    recognize:
      "Dacă vrei mai tare tocmai când îți place mai puțin, dorința s-a desprins de plăcere.",
    design:
      "Scoate din cale semnul care pornește pofta (iconița, sunetul, ora), nu doar lucrul. În locul vechiului gest pune altul.",
    refuse: "Nu aprinde pofta cu semne, ca apoi să vinzi calmantul.",
    limits: "Nu orice dorință intensă e dependență. Despărțirea e semnalul, nu intensitatea.",
    tags: ["wanting", "liking", "berridge", "robinson", "craving", "dependenta", "dopamina"],
    related: ["rpe", "obicei", "salienta"],
    protocols: [
      {
        cite: "Pool, Brosch, Delplanque & Sander, JEP: Animal Learning and Cognition, 2015",
        n: "36 analizați, câte 18 pe grup; 41 recrutați, 5 excluși",
        result:
          "Sub stres, indiciul legat de mirosul de ciocolată a crescut strângerile față de grupul fără stres, t(34) = 2,32, p = 0,02, d = 0,77. Plăcerea mirosului nu s-a deosebit, t(34) = 0,19, p = 0,85.",
        status: "mic",
      },
    ],
  },
  {
    id: "interoceptie",
    domain: "creier",
    node: "ins",
    title: "Interocepția: corpul luat drept părere",
    kicker: "Insulă · corpul ca dovadă",
    summary:
      "O zonă din creier, insula, transformă pulsul, respirația, greața și căldura într-un sentiment despre lume. Adesea crezi că judeci o idee. Judeci un corp.",
    mechanism:
      "Semnalele viscerale devin un sentiment care înclină riscul, dezgustul și empatia. Nepotrivirea dintre ce te așteptai să simți și ce simți e anxietate sau impuls.",
    substrate:
      "Insula anterioară, împreună cu cingulatul, în rețeaua de saliență. Trunchiul cerebral aduce materia primă.",
    evidence:
      "Precizia interoceptivă, măsurată grosier prin bătăile inimii, se leagă de folosirea corpului în decizii. Insula răspunde la dezgust fizic și, parțial, la încălcări care evocă dezgust. Nu e aceeași treabă.",
    signature: "O certitudine în stomac care rezistă cifrelor. Argumentul vine după senzație.",
    recognize:
      "Înainte să numești o reacție principiu, întreabă ce face corpul: foame, somn, durere, aglomerație.",
    design:
      "Schimbă starea corpului înainte de un verdict greu. E igiena semnalului, nu slăbiciune.",
    refuse:
      "Nu stârni greață ca să lipești o persoană de o categorie. Dezgustul generalizează murdar.",
    limits: "Insula face și durere, și gust. Nu e busolă morală.",
    tags: ["insula", "interoceptie", "corp", "dezgust", "anxietate", "emotie"],
    related: ["reglare-emotie", "fundamente-morale", "salienta"],
  },
  {
    id: "sine-narativ",
    domain: "creier",
    node: "dmn",
    title: "Sinele narativ",
    kicker: "Rețeaua implicită",
    summary:
      "Când nu ai o sarcină, creierul simulează trecut, viitor și locul tău în poveste. Identitatea e o simulație repetată, nu un obiect găsit.",
    mechanism:
      "Scenele dau continuitate. Prin ele intră și grupul: îți împrumuți vocea ca să rămâi un personaj coerent. O critică care atinge povestea doare mai tare decât una care atinge performanța.",
    substrate:
      "Prefrontal medial, precuneus, cingulat posterior, joncțiune temporo-parietală. Rețeaua e anticorlată cu atenția executivă. Ruminația e o rețea care nu mai cedează.",
    evidence:
      "Raichle a descris consumul de energie în repaus. Mentalizarea și memoria autobiografică se suprapun parțial pe aceleași noduri.",
    signature: "Eu sunt genul de om care. Trăsătura e apărată apoi ca un teritoriu.",
    recognize: "Dacă o critică doare disproporționat față de fapte, a atins povestea.",
    design:
      "Schimbă comportamentul înaintea poveștii. Identitatea se actualizează din dovezi repetate.",
    refuse: "Nu pune pe cineva într-o etichetă din care nu poate ieși fără să se trădeze.",
    limits: "Rețeaua nu e sinele întreg. Sinele include corp, obicei și roluri.",
    tags: ["dmn", "sine", "narativ", "identitate", "mentalizare"],
    related: ["identitate-sociala", "atribuire", "transport-narativ"],
  },
  {
    id: "predictie",
    domain: "creier",
    node: "pfc",
    title: "Creierul care prezice",
    kicker: "Clark · Friston",
    summary:
      "Percepția e o ipoteză verificată cu simțurile. Creierul trimite o predicție în jos și primește înapoi mai ales eroarea: ce nu se potrivea.",
    mechanism:
      "Precizia decide cine câștigă, predicția sau dovada. Predicție prea sigură: ignori datele. Simțuri prea zgomotoase și luate de bune: orice fir pare mesaj. Atenția, în acest cadru, e precizie mărită pe un canal.",
    substrate:
      "Nu e o regiune. E o organizare: predicții în jos, erori în sus. Cadrul e puternic și, pe alocuri, prea elastic ca să fie ușor de falsificat.",
    evidence:
      "Iluziile, pata oarbă umplută și potențialele de tip mismatch arată că creierul calculează abateri de la un model.",
    signature:
      "Lumea pare clară exact unde modelul e puternic. Surpriza adevărată se trăiește ca dezorientare.",
    recognize:
      "Când toate faptele noi ți se așază perfect, caută eroarea pe care modelul nu o poate înghiți.",
    design:
      "Schimbă o convingere cu o eroare mică, precisă, integrabilă, nu cu un volum care prăbușește modelul.",
    refuse: "Nu inunda pe cineva cu stimuli ca să-i strici modelul și să-i vinzi apoi al tău.",
    limits: "Procesarea predictivă riscă să explice orice. E o lentilă, nu o dovadă.",
    tags: ["predictie", "friston", "clark", "perceptie", "atentie"],
    related: ["sisteme-duale", "confirmare", "rpe"],
    protocols: [
      {
        cite: "Kok, Jehee & de Lange, Neuron, 2012",
        n: "20 recrutați, 18 analizați",
        result:
          "Orientarea așteptată a scăzut răspunsul în V1, F(1,17) = 14,3, p = 0,002. Clasificarea orientării a fost totuși mai bună pentru stimulul așteptat, F(1,17) = 8,3, p = 0,010. Câștigul neural s-a legat de cel comportamental, r = 0,53, p = 0,023.",
        status: "mic",
      },
    ],
  },
  {
    id: "axa-stres",
    domain: "creier",
    node: "hpa",
    title: "Axa de stres",
    kicker: "HPA · cortizolul nu e dușmanul",
    summary:
      "Stresul scurt te pune în mișcare. Stresul fără odihnă lasă alarma din creier pornită, memoria fără context și gândul fără un scop lung.",
    mechanism:
      "Simpaticul răspunde în secunde. Axa hipotalamus-hipofiză-corticosuprarenală, în minute. Cortizolul ar trebui să și stingă răspunsul. Dacă semnalul nu se stinge, vigilența rămâne sus și controlul scade.",
    substrate:
      "Hipotalamus, hipofiză, corticosuprarenală. Hipocampul și prefrontalul au receptori de glucocorticoizi și sunt vulnerabile la expunerea lungă. Amigdala poate fi facilitată.",
    evidence:
      "Sapolsky a documentat costul rangului instabil la primate. La oameni, somnul rupt scade performanța prefrontală. Nu orice cortizol ridicat e boală: trezirea are propriul vârf.",
    signature:
      "Gândire scurtă, iritabilitate, hipervigilență la ton. Omul pare dificil. Sistemul nu a primit semnalul de terminat.",
    recognize: "O decizie în vârf de stres e o stare, nu o filozofie.",
    design:
      "Recuperarea e parte din sistem: somn, un capăt al zilei, control asupra a ceva mic, o prezență sigură.",
    refuse:
      "Nu ține oamenii în nesiguranță ca să-i faci docili. Stresul cronic nu produce loialitate.",
    limits: "Provocarea aleasă, cu recuperare, construiește. Amenințarea fără ieșire uzează.",
    tags: ["stres", "cortizol", "hpa", "sapolsky"],
    related: ["salienta", "control-executiv", "memorie-context"],
  },
];
