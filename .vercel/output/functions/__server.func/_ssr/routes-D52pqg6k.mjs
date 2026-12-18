import { r as __toESM } from "../_runtime.mjs";
import { Gt as require_react, b as require_jsx_runtime, v as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as clsx } from "../_libs/clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
import { n as create, t as persist } from "../_libs/zustand.mjs";
import { n as Route, r as views } from "./router-U2IMH5ne.mjs";
// node_modules/.nitro/vite/services/ssr/assets/routes-D52pqg6k.js
var import_jsx_runtime = require_jsx_runtime();
var import_react = /* @__PURE__ */ __toESM(require_react());
var part1 = [
	{
		id: "sisteme-duale",
		domain: "individ",
		node: "pfc",
		title: "Două sisteme de gândire",
		kicker: "Kahneman · proces dual",
		summary: "Mintea are un mod rapid, asociativ, mereu pornit, și un mod lent, care verifică. Cel lent e scump. De obicei doar aprobă ce a propus deja cel rapid.",
		mechanism: "Sistemul 1 produce impresii și răspunsuri fluente: recunoaștere, amenințare, citirea unei fețe. Sistemul 2 intră la conflict, noutate sau când o regulă trebuie ținută în minte. Nu e un homunculus înțelept. E un controlor cu bandă îngustă.",
		substrate: "Automatismele stau pe circuite cortico-striate și pe evaluări învățate. Regula și inhibiția unui răspuns dominant recrutează prefrontalul dorsolateral și cingulatul anterior.",
		evidence: "În sarcinile unde intuiția e greșită, cum e testul reflecției cognitive, controlul adesea nu e chemat. Evans și Stanovich au separat tipuri de procese, nu două creiere. Dispoziția analitică prezice rezistența, nu abolirea capcanei.",
		signature: "Răspuns imediat, încredere mare, justificare construită după.",
		recognize: "Când concluzia a venit înaintea argumentului, Sistemul 2 face doar relații publice.",
		design: "Mută deciziile grele într-un moment lent: pauză, regulă scrisă, a doua privire de la cineva care nu a văzut prima impresie.",
		refuse: "Nu trata oamenii ca pe niște iraționali de exploatat. Capcana etică e un mediu care se hrănește doar din viteză, fără o ieșire lentă.",
		limits: "Metafora nu e anatomie. Nu există un comutator. «95% din decizii sunt emoționale» nu e din Kahneman și nu e măsurat. Multe erori vin din cunoaștere lipsă, nu din lene.",
		tags: [
			"sistem 1",
			"sistem 2",
			"kahneman",
			"decizie",
			"intuitie",
			"control"
		],
		related: [
			"control-executiv",
			"conflict-acc",
			"prospect"
		]
	},
	{
		id: "control-executiv",
		domain: "creier",
		node: "pfc",
		title: "Controlul executiv",
		kicker: "Prefrontal · o regulă ținută activă",
		summary: "Prefrontalul nu e sediul personalității. Ține un scop activ în timp ce lumea împinge un răspuns mai ușor, mai vechi sau mai social.",
		mechanism: "Trei operații: actualizarea memoriei de lucru, comutarea între seturi, inhibiția unui răspuns dominant. Un scop prefrontal înclină competiția din aval. Fără el câștigă asociația cea mai puternică. Miller și Cohen l-au descris ca un bias de sus în jos.",
		substrate: "Dorsolateral pentru reguli. Ventromedial pentru valoarea pe termen lung contra impulsului. Cingulatul anunță conflictul. Ganglionii bazali execută sau frânează.",
		evidence: "Leziunile frontale pot lăsa scorurile de inteligență intacte și rupe viața: perseverare, impuls, nepăsare față de consecințe. Stroop și Wisconsin sunt probele solide, nu anecdota lui Gage.",
		signature: "Știe regula și tot o încalcă când rutina veche are indiciul potrivit.",
		recognize: "Dacă regula dispare sub oboseală, foame sau viteză, controlul a fost doar declarat, nu pus în mediu.",
		design: "Scrie regula acolo unde se ia acțiunea. Scoate din câmp răspunsul dominant. Somnul e bandă pentru prefrontal, nu un premiu moral.",
		refuse: "Nu cere unui om epuizat să se abțină prin caracter.",
		limits: "Teza tare a epuizării eului nu s-a replicat. Oboseala contează. Rezervorul unic e prea simplu.",
		tags: [
			"prefrontal",
			"inhibitie",
			"stroop",
			"executiv",
			"vointa"
		],
		related: [
			"conflict-acc",
			"sisteme-duale",
			"obicei"
		]
	},
	{
		id: "conflict-acc",
		domain: "creier",
		node: "acc",
		title: "Monitorul de conflict",
		kicker: "Cingulat anterior",
		summary: "Cingulatul nu decide ce e bine. Semnalează că două răspunsuri se bat sau că rezultatul a fost mai rău decât predicția. E alarma, nu judecătorul.",
		mechanism: "În modelul lui Botvinick, conflictul cere mai mult control prefrontal. În variantele mai noi, regiunea codifică surpriza neplăcută. Conflictul e un semnal de învățare, nu o emoție de rușine.",
		substrate: "Cingulatul anterior dorsal, legat de prefrontal. Potențialul ERN apare pe EEG la zeci de milisecunde după greșeală, adesea înainte de relatarea conștientă.",
		evidence: "Stroop și flanker produc ERN. Leziunile schimbă ajustarea de după eroare. Regiunea ține și de efort, și de durere socială. O singură funcție nu o acoperă.",
		signature: "O strângere scurtă, înainte de explicație. Jenă, îndoială sau instinct sunt numele pe care li le dăm.",
		recognize: "Tăcerea după o obiecție neformulată e tot conflict. Monitorul a sunat, controlul a ales apartenența.",
		design: "Fă eroarea vizibilă și ieftină devreme. Un debrief fără pedeapsă lasă semnalul să învețe.",
		refuse: "Nu folosi rușinea publică ca monitor artificial. Rușinea închide raportarea.",
		limits: "Spune conflict sau surpriză, nu centru al moralei.",
		tags: [
			"cingulat",
			"acc",
			"conflict",
			"eroare",
			"stroop",
			"ern"
		],
		related: [
			"control-executiv",
			"disonanta",
			"conformitate"
		]
	},
	{
		id: "salienta",
		domain: "creier",
		node: "amy",
		title: "Saliență și amenințare",
		kicker: "Amigdală · nu centrul fricii",
		summary: "Amigdala marchează ce e relevant acum și împinge atenția și memoria spre acel lucru. Frica e unul dintre lucrurile relevante, nu singurul.",
		mechanism: "Un stimul neutru legat de ceva intens devine el însuși urgent. Extincția nu șterge urma. Învață o frână nouă, care ține doar în contextul în care a fost învățată.",
		substrate: "Bazolateral pentru asociație, central pentru ieșirile autonome. Prefrontalul ventromedial ține extincția. Hipocampul spune în ce context e valabilă frâna.",
		evidence: "Leziunile reduc recunoașterea fricii în fețe și condiționarea aversivă. Cazul S.M. e cel mai studiat. Meta-analizele arată răspuns și la saliență pozitivă.",
		signature: "Atenția se lipește. Corpul se pregătește înaintea poveștii. Memoria rămâne vie și îngustă.",
		recognize: "Un mesaj care ridică pulsul înainte de cifră capturează saliența. Întreabă ce ai omis cât timp te uitai la amenințare.",
		design: "Frica mișcă doar împreună cu o acțiune clară și fezabilă. Fără eficacitate produce evitare.",
		refuse: "Nu ridica frica ca să vinzi o scăpare falsă.",
		limits: "Nu diagnostica pe nimeni dintr-o reacție. Frica socială și cea fizică nu sunt identice.",
		tags: [
			"amigdala",
			"frica",
			"amenintare",
			"conditionare",
			"salienta"
		],
		related: [
			"axa-stres",
			"memorie-context",
			"scarcitate"
		]
	},
	{
		id: "memorie-context",
		domain: "creier",
		node: "hip",
		title: "Memorie și context",
		kicker: "Hipocamp · episodul, nu fișierul",
		summary: "Hipocampul leagă unde, când, cu cine și ce a urmat. Fără el rămân deprinderi și fapte rupte de scena lor. Memoria e o reconstrucție, nu o redare.",
		mechanism: "Un fragment reaprinde patternul întregului episod. Golurile se completează cu schemă. Contextul decide ce se recuperează. De aceea uiți în altă cameră de ce ai intrat.",
		substrate: "Hipocamp și cortex entorinal pentru indice. Cortexul păstrează treptat schemele. Somnul cu unde lente consolidează. Cortizolul cronic îngustează codarea.",
		evidence: "H.M. a pierdut episoadele noi și a păstrat procedurile. Specificitatea codării, Tulving, și uitarea dependentă de context sunt replicate.",
		signature: "Încredere fără acces la sursă: știi că s-a întâmplat, nu dacă ai văzut, auzit sau dedus.",
		recognize: "O amintire vividă nu e o probă. Vividitatea urmărește emoția și repetiția.",
		design: "Leagă o decizie de un loc, o oră, o propoziție. Indiciile externe bat intenția goală.",
		refuse: "Nu reconstrui trecutul cuiva prin întrebări sugestive și apoi trata versiunea ca pe un fapt.",
		limits: "Amintirile flash nu sunt imune. Încrederea și acuratețea se despart sub emoție.",
		tags: [
			"hipocamp",
			"memorie",
			"context",
			"consolidare"
		],
		related: [
			"memorie-falsa",
			"reconsolidare",
			"axa-stres"
		]
	},
	{
		id: "reconsolidare",
		domain: "creier",
		node: "hip",
		title: "Reconsolidarea",
		kicker: "Amintirea se rescrie când e redeschisă",
		summary: "O amintire reactivată e, pentru o fereastră scurtă, maleabilă. Creierul o salvează din nou. Nu e buton de ștergere.",
		mechanism: "Actualizarea cere o eroare de predicție, nu doar reamintire. Fără surpriză, redeschiderea nu rescrie mare lucru. Extincția învață o frână nouă, nu șterge urma veche.",
		substrate: "Hipocamp pentru episoade, amigdală pentru frica asociată, prefrontal pentru context. Nader la animale, Schiller la oameni sunt reperele, nu un protocol clinic închis.",
		evidence: "Meta-analizele pe traume și fobii sunt mixte. Efectul există și nu e un ștergător universal.",
		signature: "Povestea se schimbă puțin la fiecare repovestire. Omul poate re-salva fără să mintă intenționat.",
		recognize: "Întrebările cu detalii sugerate scriu peste urmă. Nu scot adevărul curat.",
		design: "Pentru o teamă învățată, expunerea ca extincție e mai cinstită decât promisiunea că ștergi trecutul.",
		refuse: "Nu promite nimănui rescrierea unei amintiri la comandă.",
		limits: "Granița dintre reconsolidare și extincție e încă disputată.",
		tags: [
			"reconsolidare",
			"memorie",
			"extinctie",
			"nader"
		],
		related: [
			"memorie-context",
			"memorie-falsa",
			"salienta"
		]
	},
	{
		id: "rpe",
		domain: "creier",
		node: "str",
		title: "Eroarea de predicție a recompensei",
		kicker: "Dopamină · Schultz, nu fericirea",
		summary: "Dopamina mezolimbică măsoară diferența dintre ce ai primit și ce te așteptai. Nu măsoară plăcerea. Surpriza învață. Previzibilul se stinge.",
		mechanism: "Înainte de învățare, neuronii trag la recompensă. După, trag la semnalul care o prezice și tac dacă ea vine exact. Dacă lipsește, activitatea cade sub linia de bază. Acesta e semnalul pe care îl folosesc modelele de reinforcement learning.",
		substrate: "Aria tegmentală ventrală către striatul ventral și prefrontal. Striatul dorsal preia rutinele previzibile. Plăcerea senzorială ține mai mult de opioide, în puncte mici, nu de vârful de dopamină.",
		evidence: "Schultz, Dayan și Montague, 1997. La oameni, semnale compatibile în striat. Recompensele rare și variabile țin predicția nesăturată: jocuri, notificări, streak-uri.",
		signature: "Urmărirea crește când rezultatul e aproape și incert. Obținerea previzibilă pare plictiseală. E predicție împlinită.",
		recognize: "Recompensele variabile nu îți dau bucurie. Îți țin eroarea de predicție deschisă.",
		design: "Leagă o recompensă previzibilă de un efort real. Una întâmplătoare învață compulsiunea.",
		refuse: "Nu proiecta recompense variabile ca să ții oamenii agățați de un click gol.",
		limits: "Dopamina face și mișcare, și efort, și saliență. Nu e nici fericire, nici doar o formulă.",
		tags: [
			"dopamina",
			"recompensa",
			"striatum",
			"rpe",
			"schultz"
		],
		related: [
			"wanting-liking",
			"obicei",
			"frictiune"
		]
	},
	{
		id: "wanting-liking",
		domain: "creier",
		node: "str",
		title: "Dorință fără plăcere",
		kicker: "Berridge · wanting nu este liking",
		summary: "Poți dori puternic ceva care nu-ți mai place. Sistemele sunt separabile. Dependența și scroll-ul stau în această crăpătură.",
		mechanism: "Wanting este saliență motivațională, sensibilă la dopamină: stimulul cere apropiere. Liking este impactul hedonic, mai degrabă opioid. Sensitizarea crește dorința fără să crească plăcerea. Adesea indiciul, nu obiectul, aprinde wanting-ul.",
		substrate: "Nucleus accumbens: microzone de liking, rețea largă de wanting. Prefrontalul poate ști că nu merită și tot pierde în fața indiciului. Robinson și Berridge: sensitizare motivațională.",
		evidence: "La animale, dopamina crește apăsarea levierului fără să crească reacțiile faciale de plăcere. La oameni, craving-ul și plăcerea scăzută pot coexista.",
		signature: "Urgență înainte, mai puțin decât promitea în timpul actului, ușurare scurtă, apoi indiciul următor.",
		recognize: "Dacă vrei mai tare tocmai când îți place mai puțin, wanting s-a desprins de liking.",
		design: "Taie indiciul, nu doar obiectul. Înlocuiește ritualul.",
		refuse: "Nu aprinde indicii de craving și apoi vinde calmantul.",
		limits: "Nu orice dorință intensă e dependență. Despărțirea e semnalul, nu intensitatea.",
		tags: [
			"wanting",
			"liking",
			"berridge",
			"craving",
			"dependenta",
			"dopamina"
		],
		related: [
			"rpe",
			"obicei",
			"salienta"
		]
	},
	{
		id: "interoceptie",
		domain: "creier",
		node: "ins",
		title: "Interocepția",
		kicker: "Insulă · corpul ca dovadă",
		summary: "Insula transformă pulsul, respirația, greața și căldura într-un sentiment despre lume. Adesea crezi că judeci o idee. Judeci un corp.",
		mechanism: "Semnalele viscerale devin un sentiment care înclină riscul, dezgustul și empatia. Nepotrivirea dintre ce te așteptai să simți și ce simți e anxietate sau impuls.",
		substrate: "Insula anterioară, împreună cu cingulatul, în rețeaua de saliență. Trunchiul cerebral aduce materia primă.",
		evidence: "Precizia interoceptivă, măsurată grosier prin bătăile inimii, se leagă de folosirea corpului în decizii. Insula răspunde la dezgust fizic și, parțial, la încălcări care evocă dezgust. Nu e aceeași treabă.",
		signature: "O certitudine în stomac care rezistă cifrelor. Argumentul vine după senzație.",
		recognize: "Înainte să numești o reacție principiu, întreabă ce face corpul: foame, somn, durere, aglomerație.",
		design: "Schimbă starea corpului înainte de un verdict greu. E igiena semnalului, nu slăbiciune.",
		refuse: "Nu stârni greață ca să lipești o persoană de o categorie. Dezgustul generalizează murdar.",
		limits: "Insula face și durere, și gust. Nu e busolă morală.",
		tags: [
			"insula",
			"interoceptie",
			"corp",
			"dezgust",
			"anxietate",
			"emotie"
		],
		related: [
			"reglare-emotie",
			"fundamente-morale",
			"salienta"
		]
	},
	{
		id: "sine-narativ",
		domain: "creier",
		node: "dmn",
		title: "Sinele narativ",
		kicker: "Rețeaua implicită",
		summary: "Când nu ai o sarcină, creierul simulează trecut, viitor și locul tău în poveste. Identitatea e o simulație repetată, nu un obiect găsit.",
		mechanism: "Scenele dau continuitate. Prin ele intră și grupul: îți împrumuți vocea ca să rămâi un personaj coerent. O critică care atinge povestea doare mai tare decât una care atinge performanța.",
		substrate: "Prefrontal medial, precuneus, cingulat posterior, joncțiune temporo-parietală. Rețeaua e anticorlată cu atenția executivă. Ruminația e o rețea care nu mai cedează.",
		evidence: "Raichle a descris consumul de energie în repaus. Mentalizarea și memoria autobiografică se suprapun parțial pe aceleași noduri.",
		signature: "Eu sunt genul de om care. Trăsătura e apărată apoi ca un teritoriu.",
		recognize: "Dacă o critică doare disproporționat față de fapte, a atins povestea.",
		design: "Schimbă comportamentul înaintea poveștii. Identitatea se actualizează din dovezi repetate.",
		refuse: "Nu pune pe cineva într-o etichetă din care nu poate ieși fără să se trădeze.",
		limits: "Rețeaua nu e sinele întreg. Sinele include corp, obicei și roluri.",
		tags: [
			"dmn",
			"sine",
			"narativ",
			"identitate",
			"mentalizare"
		],
		related: [
			"identitate-sociala",
			"atribuire",
			"transport-narativ"
		]
	},
	{
		id: "predictie",
		domain: "creier",
		node: "pfc",
		title: "Creierul care prezice",
		kicker: "Clark · Friston",
		summary: "Percepția e o ipoteză verificată cu simțurile. Creierul trimite o predicție în jos și primește înapoi mai ales eroarea: ce nu se potrivea.",
		mechanism: "Precizia decide cine câștigă, predicția sau dovada. Predicție prea sigură: ignori datele. Simțuri prea zgomotoase și luate de bune: orice fir pare mesaj. Atenția, în acest cadru, e precizie mărită pe un canal.",
		substrate: "Nu e o regiune. E o organizare: predicții în jos, erori în sus. Cadrul e puternic și, pe alocuri, prea elastic ca să fie ușor de falsificat.",
		evidence: "Iluziile, pata oarbă umplută și potențialele de tip mismatch arată că creierul calculează abateri de la un model.",
		signature: "Lumea pare clară exact unde modelul e puternic. Surpriza adevărată se trăiește ca dezorientare.",
		recognize: "Când toate faptele noi ți se așază perfect, caută eroarea pe care modelul nu o poate înghiți.",
		design: "Schimbă o convingere cu o eroare mică, precisă, integrabilă, nu cu un volum care prăbușește modelul.",
		refuse: "Nu inunda pe cineva cu stimuli ca să-i strici modelul și să-i vinzi apoi al tău.",
		limits: "Procesarea predictivă riscă să explice orice. E o lentilă, nu o dovadă.",
		tags: [
			"predictie",
			"friston",
			"clark",
			"perceptie",
			"atentie"
		],
		related: [
			"sisteme-duale",
			"confirmare",
			"rpe"
		]
	},
	{
		id: "axa-stres",
		domain: "creier",
		node: "hpa",
		title: "Axa de stres",
		kicker: "HPA · cortizolul nu e dușmanul",
		summary: "Stresul acut mobilizează. Stresul fără recuperare lasă amigdala tare, hipocampul fără context și prefrontalul fără scop lung.",
		mechanism: "Simpaticul răspunde în secunde. Axa hipotalamus-hipofiză-corticosuprarenală, în minute. Cortizolul ar trebui să și stingă răspunsul. Dacă semnalul nu se stinge, vigilența rămâne sus și controlul scade.",
		substrate: "Hipotalamus, hipofiză, corticosuprarenală. Hipocampul și prefrontalul au receptori de glucocorticoizi și sunt vulnerabile la expunerea lungă. Amigdala poate fi facilitată.",
		evidence: "Sapolsky a documentat costul rangului instabil la primate. La oameni, somnul rupt scade performanța prefrontală. Nu orice cortizol ridicat e boală: trezirea are propriul vârf.",
		signature: "Gândire scurtă, iritabilitate, hipervigilență la ton. Omul pare dificil. Sistemul nu a primit semnalul de terminat.",
		recognize: "O decizie în vârf de stres e o stare, nu o filozofie.",
		design: "Recuperarea e parte din sistem: somn, un capăt al zilei, control asupra a ceva mic, o prezență sigură.",
		refuse: "Nu ține oamenii în nesiguranță ca să-i faci docili. Stresul cronic nu produce loialitate.",
		limits: "Provocarea aleasă, cu recuperare, construiește. Amenințarea fără ieșire uzează.",
		tags: [
			"stres",
			"cortizol",
			"hpa",
			"somn",
			"sapolsky"
		],
		related: [
			"salienta",
			"control-executiv",
			"memorie-context"
		]
	}
];
var part2 = [
	{
		id: "obicei",
		domain: "individ",
		node: "str",
		title: "Circuitul obiceiului",
		kicker: "Indiciul pornește, scopul poate fi uitat",
		summary: "Un obicei nu e o decizie repetată. E o acțiune scoasă de sub deliberare. Indiciul o pornește chiar dacă scopul original a murit.",
		mechanism: "La început acțiunea urmărește rezultatul și se oprește dacă rezultatul nu mai e bun. Cu repetiția în același context, controlul migrează în striatul dorsal și devine insensibil la devalorizare.",
		substrate: "Dorsomedial pentru scop, dorsolateral pentru obicei. Prefrontalul poate relua controlul doar înainte ca rutina să pornească.",
		evidence: "La animale, antrenamentul lung face apăsarea levierului rezistentă la devalorizare. Wood și Neal: intenția prezice comportamentul nou, contextul îl prezice pe cel vechi.",
		signature: "Te trezești la jumătatea gestului. Motivația a fost ocolită.",
		recognize: "Dacă schimbarea ține doar cât ești motivat, supraveghezi o rutină, nu ai schimbat un obicei.",
		design: "Leagă acțiunea nouă de un indiciu existent. Fă primul pas prea mic ca să ceară decizie. Ca să omori o rutină, schimbă contextul.",
		refuse: "Nu vinde voință oamenilor care trăiesc în același cuib de indicii.",
		limits: "Bucla indiciu-rutină-recompensă e utilă și incompletă. Nu orice repetiție devine obicei.",
		tags: [
			"obicei",
			"habit",
			"striatum",
			"indiciu",
			"rutina"
		],
		related: [
			"rpe",
			"intentii-implementare",
			"frictiune"
		]
	},
	{
		id: "prospect",
		domain: "individ",
		node: "pfc",
		title: "Teoria prospectului",
		kicker: "Kahneman și Tversky, 1979",
		summary: "Oamenii evaluează schimbări față de un punct de referință, nu valoarea finală. Pierderile dor mai tare decât bucură câștigurile egale. Probabilitățile mici sunt umflate.",
		mechanism: "Curba e concavă pe câștiguri, deci preferi sigurul, și convexă pe pierderi, deci riști ca să eviți o pierdere sigură. În laborator, o pierdere doare cam de două ori cât un câștig egal. De aceea există și asigurări, și loterii.",
		substrate: "Nu există un centru al prospectului. Referința e psihologică și se mută prin încadrare, fără să schimbi matematica. Striatul și prefrontalul medial poartă evaluarea relativă.",
		evidence: "Problema asiatică a bolii, 1981: aceleași numere, rame diferite, preferințe inversate. Curba s-a replicat. Mărimea exactă variază cu miza.",
		signature: "Refuzi un schimb cu valoare așteptată pozitivă doar pentru că există o pierdere pe masă.",
		recognize: "Întreabă față de ce zero e măsurată disputa. Adesea zero-ul a fost mutat, nu faptele.",
		design: "Încadrează costul inacțiunii fără să minți cifrele. Spune ambele rame când decizia e a omului.",
		refuse: "Nu ascunde rama de pierdere ca să împingi un risc pe care nu ți l-ai asuma.",
		limits: "Teoria descrie laboratorul mai bine decât viața, unde există țeluri și identitate.",
		tags: [
			"prospect",
			"kahneman",
			"tversky",
			"pierdere",
			"risc",
			"referinta"
		],
		related: [
			"incadrare",
			"aversiune-pierdere",
			"sisteme-duale"
		]
	},
	{
		id: "incadrare",
		domain: "individ",
		node: "pfc",
		title: "Încadrarea",
		kicker: "Aceeași matematică, altă ramă",
		summary: "Descrierea schimbă alegerea chiar și când numerele rămân identice. Rama e punctul de referință pe care îl bagi în calcul fără să-l vezi.",
		mechanism: "Rama de câștig îndeamnă la sigur. Rama de pierdere îndeamnă la risc. Ce nu e numit cântărește aproape zero. Traducerea unei rame în alta cere control și dispare sub presiune de timp.",
		substrate: "Prefrontalul face traducerea. Cuvintele emoționale modulează insula și amigdala înainte de calcul.",
		evidence: "Tversky și Kahneman, 1981. Levin și colegii au separat rama de risc, rama de atribut și rama de scop. Efectele sunt mai tari când echivalența nu e vizibilă.",
		signature: "Două descrieri ale aceluiași obiect, alese diferit după verb.",
		recognize: "Rescrie propoziția cu semnul schimbat. Dacă preferința se răstoarnă, erai în ramă.",
		design: "Alege rama care face vizibil ce omul vrea să vadă la rece. Arată și cealaltă când miza e ireversibilă.",
		refuse: "Nu forța un da printr-o ramă de pierdere pe care întrebarea echivalentă nu l-ar primi.",
		limits: "Cine vede ambele rame deodată e mai puțin captiv. Nu e o sentință asupra prostiei.",
		tags: [
			"incadrare",
			"framing",
			"prospect",
			"limbaj"
		],
		related: [
			"prospect",
			"sisteme-duale",
			"arhitectura-alegerii"
		]
	},
	{
		id: "aversiune-pierdere",
		domain: "individ",
		node: "amy",
		title: "Aversiunea la pierdere",
		kicker: "A ceda doare mai tare decât a căpăta",
		summary: "A renunța la ceva ce ai cântărește mai greu decât a nu obține același lucru. De aceea abonamentele rămân, iar schimbările bune par amenințări.",
		mechanism: "Efectul de dotare apare repede: prețul de vânzare sare peste prețul de cumpărare după câteva minute de posesie. Așteptarea tratată ca posesie doare la fel.",
		substrate: "Pierderea potențială implică amigdala și insula. La unii pacienți cu leziuni amigdaliene, aversiunea de laborator scade. Nu e o singură pată.",
		evidence: "Kahneman, Knetsch și Thaler, căni. Meta-analizele găsesc un efect mai slab la bunuri de schimb și mai tare la obiecte legate de identitate.",
		signature: "Argumentele pentru statu-quo apar abia după ce proprietatea a fost simțită.",
		recognize: "Dacă singurul motiv să continui e că ai investit deja, e cost irecuperabil plus durerea de a închide contul.",
		design: "Lasă o ieșire ușoară. Ea reduce durerea anticipată și ajută decizia, nu doar vânzarea.",
		refuse: "Nu fabrica o posesie, e deja al tău, ca să faci renunțarea dureroasă.",
		limits: "Uneori refuzul de risc e precauție rațională, nu o biasare. Ruina reală nu e o cană.",
		tags: [
			"pierdere",
			"endowment",
			"dotare",
			"status quo",
			"thaler"
		],
		related: [
			"prospect",
			"angajament-prealabil",
			"scarcitate"
		]
	},
	{
		id: "ancorare",
		domain: "individ",
		node: "pfc",
		title: "Ancorarea",
		kicker: "Primul număr rămâne în calcul",
		summary: "Un număr văzut înainte de estimare trage estimarea spre el, chiar dacă știi că e absurd. Ajustarea pornește din ancoră și se oprește prea devreme.",
		mechanism: "Ajustare insuficientă, plus accesibilitate selectivă: ancora activează fapte compatibile cu ea. Funcționează și când numărul e aleator, și când e respins cu voce tare.",
		substrate: "Ajustarea cere memorie de lucru. Sub încărcare, rămâi mai aproape de ancoră. Nu există un nucleu al ancorei.",
		evidence: "Tversky și Kahneman, 1974, roata norocului și procentul țărilor africane în ONU. Efectul apare la judecători, medici, negociatori. Expertiza îl micșorează, nu îl șterge.",
		signature: "Oferta de deschidere devine intervalul rezonabilului.",
		recognize: "Notează un interval propriu înainte să vezi cifra lor. Diferența e ancora.",
		design: "Orice număr pe care îl pui în lume va ancora. Alege-l pentru că e adevărat.",
		refuse: "Nu inventa prețuri vechi sau statistici de deschidere ca să muți estimarea.",
		limits: "O singură încercare pe tine nu dovedește efectul. El se vede între grupuri.",
		tags: [
			"ancorare",
			"anchoring",
			"estimare",
			"negociere",
			"tversky"
		],
		related: [
			"sisteme-duale",
			"disponibilitate",
			"arhitectura-alegerii"
		]
	},
	{
		id: "confirmare",
		domain: "individ",
		node: "pfc",
		title: "Biasul de confirmare",
		kicker: "Ipoteza își alege probele",
		summary: "O ipoteză activă își strânge dovezile. Contraexemplul devine excepție, zgomot sau atac. Când ipoteza e identitate, standardul de dovadă se dublează.",
		mechanism: "Întrebările care caută unde e adevărat sunt mai ușor de generat decât testele care ar putea ucide ipoteza. Pentru ai mei, puțin ajunge. Pentru ceilalți, nimic nu ajunge.",
		substrate: "Conflictul dintre fapt și convingere aprinde cingulatul. Respingerea faptului stinge conflictul mai ieftin decât actualizarea modelului.",
		evidence: "Wason: oamenii confirmă regula, nu o falsifică. Lord, Ross și Lepper, 1979: aceleași studii polarizează părerile deja formate.",
		signature: "Bibliografie într-o singură direcție și surpriză că există oameni informați de cealaltă parte.",
		recognize: "Scrie ce observație ți-ar schimba părerea. Dacă nu există, ai o identitate, nu o ipoteză.",
		design: "Dă cuiva sarcina, nu doar dreptul, să omoare ipoteza înainte de concluzie.",
		refuse: "Nu hrăni pe nimeni într-un singur sens și numi asta informare.",
		limits: "Perseverența e uneori corectă. Biasul începe când standardul se schimbă după direcție.",
		tags: [
			"confirmare",
			"wason",
			"ipoteza",
			"polarizare"
		],
		related: [
			"ratiune-identitara",
			"predictie",
			"gandire-grup"
		]
	},
	{
		id: "disponibilitate",
		domain: "individ",
		node: "hip",
		title: "Euristica disponibilității",
		kicker: "Ce-ți vine ușor pare frecvent",
		summary: "Judecăm frecvența după cât de ușor ne vine un exemplu. Ușurința ține de emoție, imagini și recență, nu de rata de bază.",
		mechanism: "Memoria nu returnează o bază de date. Știrile schimbă accesibilitatea fără să schimbe frecvența. Riscurile fără imagini sunt subestimate. Emoția și disponibilitatea se hrănesc reciproc.",
		substrate: "Hipocampul recuperează exemplare. Amigdala le face mai ușor de chemat data viitoare.",
		evidence: "Tversky și Kahneman, 1973. Lichtenstein și colegii: morțile spectaculoase par mai frecvente decât cele banale, invers decât actele de deces.",
		signature: "O anecdotă recentă bate un tabel. Cunosc pe cineva e trăit ca frecvență.",
		recognize: "Caută numitorul. De câte ori la mia de ocazii, nu în poveștile pe care le poți spune.",
		design: "Un risc real și invizibil are nevoie de imagine corectă și de cifră, împreună.",
		refuse: "Nu selecta ororile cele mai disponibile ca să umfli un risc mic.",
		limits: "Euristica e bună când lumea, nu un filtru, a scris memoria.",
		tags: [
			"disponibilitate",
			"risc",
			"anecdota",
			"memorie",
			"frecventa"
		],
		related: [
			"ancorare",
			"memorie-context",
			"salienta"
		]
	},
	{
		id: "disonanta",
		domain: "individ",
		node: "acc",
		title: "Disonanța cognitivă",
		kicker: "Festinger",
		summary: "Când fapta și convingerea se lovesc, convingerea se mută. E mai ieftin decât să te numești omul care a greșit.",
		mechanism: "După o alegere grea între opțiuni apropiate, cea aleasă urcă, cea respinsă coboară. Un efort dureros, intrat liber, trebuie să fi meritat. E o reparație a imaginii de agent rațional, nu neapărat o minciună conștientă.",
		substrate: "Conflictul seamănă cu semnalul din cingulat, urmat de o reevaluare care liniștește tensiunea. Harta pe creier e mai puțin solidă decât efectul comportamental.",
		evidence: "Festinger și Carlsmith, 1959: plata mică pentru o minciună mută atitudinea, plata mare o justifică. Brehm, 1956: alegerea schimbă notele.",
		signature: "Entuziasmul pentru o decizie proastă crește exact după ce ieșirea s-a închis.",
		recognize: "Dacă lauda crește după ireversibilitate, s-a închis disonanța, nu s-a descoperit valoarea.",
		design: "Ține deciziile reversibile cât timp înveți. Reversibilitatea reduce nevoia de a te minți că ai ales perfect.",
		refuse: "Nu forța un compromis murdar mic ca să obligi omul să-și rescrie valorile în jurul lui.",
		limits: "Sub constrângere clară, am fost obligat ajunge ca explicație și disonanța scade.",
		tags: [
			"disonanta",
			"festinger",
			"alegere",
			"justificare"
		],
		related: [
			"conflict-acc",
			"consistenta",
			"confirmare"
		]
	},
	{
		id: "reglare-emotie",
		domain: "individ",
		node: "pfc",
		title: "Reglarea emoției",
		kicker: "Gross · reevaluare, nu față împietrită",
		summary: "Emoția se schimbă mai bine la început: ce situație alegi și cum o citești. Reprimarea expresiei, la final, lasă corpul aprins.",
		mechanism: "Selecție, modificare, atenție, reevaluare, apoi modularea răspunsului. Reevaluarea scade experiența. Suprimarea păstrează activarea și strică memoria și relația. Emoția e o evaluare rapidă a unui scop.",
		substrate: "Reevaluarea recrutează prefrontalul, care modulează amigdala. Suprimarea e un efort de a nu arăta, cu cost autonom.",
		evidence: "Aceeași imagine, instrucțiuni diferite, decenii de laborator Gross. Unde norma culturală cere față liniștită, suprimarea costă mai puțin social.",
		signature: "Față calmă, corp treaz, iritare care iese în altă parte.",
		recognize: "Dacă singura unealtă e să nu se vadă, emoția decide pe dedesubt.",
		design: "Numeste emoția și scopul ei, apoi schimbă interpretarea sau situația.",
		refuse: "Nu cere suprimarea ca profesionalism. Pierzi informația și păstrezi alarma.",
		limits: "Furia la o nedreptate reală e informație. A o dizolva prea devreme poate fi complicitate.",
		tags: [
			"emotie",
			"gross",
			"reevaluare",
			"suprimare",
			"reglare"
		],
		related: [
			"interoceptie",
			"salienta",
			"control-executiv"
		]
	},
	{
		id: "atasament",
		domain: "individ",
		node: "amy",
		title: "Atașamentul",
		kicker: "Bowlby · Ainsworth",
		summary: "Atașamentul e o predicție: când sunt în dificultate, celălalt se apropie, trebuie să mă descurc singur, sau ambele, imprevizibil.",
		mechanism: "Sensibilitatea repetată învață o bază sigură. Distanța învață să nu ceri. Imprevizibilul învață să ceri tare și să nu te liniștești. La adult, aceleași politici apar în cuplu și față de autoritate.",
		substrate: "Nu e o pată. Saliență, oxitocină, vasopresină, prefrontal, memorie relațională. Un stil e o politică învățată, nu o leziune.",
		evidence: "Situația stranie. Hazan și Shaver la adulți. Longitudinalele arată continuitate fără destin: o relație sigură ulterioară poate actualiza așteptarea.",
		signature: "Sub stres, unii dispar, alții urmăresc, alții cer și se potolesc.",
		recognize: "Retragerea nu e lipsă de iubire, iar intensitatea nu e dovada ei. Sunt strategii de proximitate.",
		design: "Siguranța vine din răspunsuri repetate și previzibile, nu din discursuri.",
		refuse: "Nu folosi frica de abandon ca instrument.",
		limits: "Etichetele populare sunt grosiere. Un stil nu scuză cruzimea și nu se pune dintr-o ceartă.",
		tags: [
			"atasament",
			"bowlby",
			"ainsworth",
			"relatie",
			"siguranta"
		],
		related: [
			"reglare-emotie",
			"salienta",
			"sine-narativ"
		]
	},
	{
		id: "memorie-falsa",
		domain: "individ",
		node: "hip",
		title: "Memoria falsă",
		kicker: "Loftus",
		summary: "Poți fi sincer, detaliat și greșit. Încrederea nu certifică amintirea. Întrebarea, imaginea și acordul celorlalți intră în reconstrucție.",
		mechanism: "Informația de după eveniment se amestecă în episod. Imaginarea repetată crește familiaritatea, citită apoi ca amintire. Sursa se pierde separat de conținut.",
		substrate: "Hipocampul leagă, nu ștampilează adevărul. Monitorizarea sursei e prefrontală și cedează când atenția e ocupată.",
		evidence: "Loftus: presupozițiile schimbă relatările. Implantarea unui eveniment reușește la o minoritate, prin sugestie repetată. Destul cât să conteze.",
		signature: "Detalii senzoriale adăugate pe parcurs și certitudine care crește după repovestire.",
		recognize: "Întreabă de sursă înainte de detalii. Ce ai aflat mai târziu.",
		design: "Consemnează înainte de discuția comună. Discuția aliniază amintirile și fabrică convergență.",
		refuse: "Nu sugera un vinovat și apoi cere căutarea până îl găsește.",
		limits: "Memoria reconstructivă nu face relatările inutile. Face procedura parte din probă.",
		tags: [
			"memorie falsa",
			"loftus",
			"sugestie",
			"martor"
		],
		related: [
			"memorie-context",
			"reconsolidare",
			"conformitate"
		]
	},
	{
		id: "intentii-implementare",
		domain: "individ",
		node: "pfc",
		title: "Intenții de implementare",
		kicker: "Gollwitzer · dacă, atunci",
		summary: "Vreau să mă mișc pierde în fața zilei. Dacă e marți seara, atunci pantofii sunt la ușă predă controlul unui indiciu.",
		mechanism: "Dacă-atunci leagă un indiciu concret de un răspuns. La apariția indiciului, răspunsul pornește cu mai puțină deliberare. Funcționează când obstacolul e uitarea sau un moment previzibil, nu lipsa de pricepere, și doar dacă scopul e chiar al omului.",
		substrate: "Planul e prefrontal. Execuția legată de indiciu depinde mai puțin de memoria de lucru și mai mult de asocierea striată.",
		evidence: "Meta-analizele lui Gollwitzer și Sheeran găsesc efecte medii și mari pe sănătate și învățare. Efectul cade când omul nu vrea scopul.",
		signature: "Nu m-am motivat. Am făcut-o când a venit momentul.",
		recognize: "Voi face mai mult nu are indiciu. Marți, la opt, o pagină are.",
		design: "Indiciu care chiar se întâmplă, răspuns sub două minute, obstacol scris dinainte.",
		refuse: "Nu pune dacă-atunci pe voința altuia. Devine o lesă elegantă.",
		limits: "Nu înlocuiește resursele. Un plan perfect pe patru ore de somn rămâne o glumă.",
		tags: [
			"implementare",
			"gollwitzer",
			"plan",
			"scop",
			"obicei"
		],
		related: [
			"obicei",
			"control-executiv",
			"angajament-prealabil"
		]
	},
	{
		id: "atribuire",
		domain: "individ",
		node: "dmn",
		title: "Eroarea de atribuire",
		kicker: "Ross · caracterul lor, situația mea",
		summary: "La alții vedem personalitatea. La noi vedem contextul. Judecata morală devine rapidă și adesea nedreaptă.",
		mechanism: "Eticheta de caracter e fluentă. Simularea constrângerilor cere efort. În grup, ai noștri au motive, ceilalți au natură.",
		substrate: "Mentalizarea folosește joncțiunea temporo-parietală și rețeaua implicită. Sub amenințare, simularea se scurtează și rămâne eticheta.",
		evidence: "Jones și Harris, 1967: un eseu impus e tot atribuit parțial autorului. Efectul e real, mai modest decât legenda, și variază cultural.",
		signature: "O propoziție despre caracter unde încăpea una despre presiune.",
		recognize: "Întreabă în ce situație ar face și un om ca mine același lucru. A explica nu înseamnă a ierta.",
		design: "Schimbă indiciile, norma, oboseala, frica. Dacă fapta se schimbă, cauza era în câmp.",
		refuse: "Nu lipi un viciu de o categorie ca să nu-i mai vezi condițiile.",
		limits: "Situația nu anulează responsabilitatea. Uneori dispoziția chiar e stabilă.",
		tags: [
			"atribuire",
			"ross",
			"situatie",
			"caracter"
		],
		related: [
			"identitate-sociala",
			"sine-narativ",
			"spectator"
		]
	}
];
var part3 = [
	{
		id: "conformitate",
		domain: "masa",
		node: "acc",
		title: "Conformitatea",
		kicker: "Asch · linia e clară, grupul nu",
		summary: "Oamenii își corectează uneori un fapt pe care îl văd, ca să nu rămână singuri. Nu pentru că nu văd. Pentru că dezacordul public are un cost.",
		mechanism: "Presiunea e informațională, poate ei știu, sau normativă, vreau să rămân. Când stimulul e clar și grupul e unanim, rămâne a doua. Un singur aliat prăbușește conformitatea. Efectul de mărime se saturează pe la trei-patru oameni.",
		substrate: "Dezacordul activează conflictul. La unii, conformitatea schimbă și relatările perceptive, nu doar vorba. Excluderea atinge cingulatul și insula. Prefrontalul poate susține răspunsul propriu, cu cost.",
		evidence: "Asch, 1951: 50 în grup, 37 de controale, 12 încercări critice. Cam o treime din răspunsurile critice au fost conforme. Circa 74% s-au conformat măcar o dată, circa 26% niciodată. Controalele au greșit sub 1%. Monografia din 1956 are n = 123. Un aliat prăbușește efectul. Majoritatea răspunsurilor au rămas corecte.",
		signature: "Adevărul spus pe hol, tăcere în sală. Sau o schimbare sinceră după ce toți au spus același lucru calm.",
		recognize: "Unanimitatea fără un dezacord înregistrat nu e dovadă. E un cost social neplătit.",
		design: "Protejează primul dezacord. Anonimitatea inițială scoate informația înainte ca norma să o mănânce.",
		refuse: "Nu fabrica unanimitate ca să forțezi vederea. Din Asch știi cât de puțin îți trebuie.",
		limits: "O treime nu e o constantă a naturii. În grupuri reale, identitatea și puterea schimbă mărimea.",
		tags: [
			"conformitate",
			"asch",
			"grup",
			"unanimitate",
			"norma"
		],
		related: [
			"gandire-grup",
			"obedienta",
			"spirala-tacerii"
		]
	},
	{
		id: "obedienta",
		domain: "masa",
		node: "pfc",
		title: "Obediența",
		kicker: "Milgram · responsabilitatea urcă pe scară",
		summary: "Oameni obișnuiți duc un act departe când o autoritate pare să preia responsabilitatea, când sarcina crește în pași mici și când victima e departe.",
		mechanism: "Starea agentică: omul se vede instrument, nu autor. Primul pas e inofensiv. Fiecare următor e doar un pic peste, iar refuzul ar contrazice faptele de până atunci. Un exemplu de neobediență, văzut, schimbă rata.",
		substrate: "Nu există centrul obedienței. E control prefrontal pus pe o regulă externă, cu stres care crește pe măsură ce conflictul crește. Suferința nu dovedește rezistența. Dovedește conflictul pierdut.",
		evidence: "Condiția devenită poster: 26 din 40, 65%, până la 450 V. Pe 21 de condiții, Haslam și Loughnan, 2014: 323 din 740, adică 43,6%. Predicția experților era în jur de 1%. 65% nu este omul. Este o cameră.",
		signature: "Eu doar am urmat procedura. Disconfort vizibil și căutarea privirii autorității.",
		recognize: "Uită-te la pașii mici de la început, nu doar la ultima faptă. Dacă nimeni nu poate spune nu, ai o scară agentică.",
		design: "Nume pe decizie, dreptul explicit de a opri, un exemplu vizibil de refuz, contact cu cel afectat.",
		refuse: "Nu construi ordine în pași mici, cu victima abstractă și cu lauda pentru cei care nu întreabă.",
		limits: "Obediența nu explică singură violența. Identitatea și interesul contează. Situația nu e totul, dar e mult.",
		tags: [
			"obedienta",
			"milgram",
			"autoritate",
			"agentic"
		],
		related: [
			"conformitate",
			"autoritate",
			"disonanta"
		]
	},
	{
		id: "identitate-sociala",
		domain: "masa",
		node: "dmn",
		title: "Identitatea socială",
		kicker: "Tajfel · grupul minim",
		summary: "Oamenii își iau o parte din sine din categorii. Ca să rămână categoria bună, își supraestimează grupul și îi văd pe ceilalți mai omogeni. Uneori ajunge o etichetă trasă la sorți.",
		mechanism: "Categorizare, identificare, comparație. Favorizarea ai-noștri apare fără istorie și fără câștig personal. Când identitatea e amenințată, comparația se ascute. Omul crede că gândește singur exact când recită grupul.",
		substrate: "Categoria se simulează în rețelele de mentalizare, acolo unde stă și povestea despre mine. Nu e un modul al tribului. E sinele extins la plural.",
		evidence: "Tajfel, 1971, grupul minimal. Favoritismul intern e mai robust decât ura explicită. Ostilitatea crește la competiție, Sherif, și scade la un scop care nu poate fi atins decât împreună.",
		signature: "Ei sunt toți la fel. Noi suntem nuanțați. Critica grupului se simte ca o rană personală.",
		recognize: "Dacă nu poți numi două dezacorduri serioase în tabăra ta, vezi o categorie, nu un grup.",
		design: "Scopuri comune concrete bat discursul despre unitate. Contactul între egali, pe o treabă reală, reduce omogenizarea.",
		refuse: "Nu inventa un ei compact ca să-ți strângi noi.",
		limits: "Identitatea nu e o boală. E modul în care cooperarea trece de familia mică. Problema e umilirea celuilalt ca să te simți sigur.",
		tags: [
			"identitate",
			"tajfel",
			"grup minimal",
			"noi",
			"trib"
		],
		related: [
			"sine-narativ",
			"ratiune-identitara",
			"fundamente-morale"
		]
	},
	{
		id: "gandire-grup",
		domain: "masa",
		node: "pfc",
		title: "Gândirea de grup",
		kicker: "Janis · acordul ca scop",
		summary: "Un grup coeziv, închis, sub presiune, începe să protejeze acordul în locul deciziei. Disidența e citită ca neloialitate.",
		mechanism: "Iluzia invulnerabilității, raționalizarea, presiunea pe disidenți, autocenzura, paznicii care filtrează veștile rele. Să contrazici direcția înseamnă să riști apartenența exact când ea pare singura siguranță.",
		substrate: "Același conflict ca la Asch, amplificat de ierarhie. Grupul nu devine un creier. Devine un loc în care semnalele de eroare nu mai urcă.",
		evidence: "Janis a lucrat pe studii de caz, bogate și necontrolate. Experimentele confirmă piesele: liderul care vorbește primul, lipsa unui avocat al diavolului, izolarea. Pachetul întreg nu e o lege de laborator.",
		signature: "Întâlniri scurte, umor despre cei care se îndoiesc, niciun proces-verbal al obiecțiilor.",
		recognize: "Dacă ultima persoană care a contrazis liderul nu mai e în cameră, nu ai consens. Ai selecție.",
		design: "Liderul vorbește ultimul. Cineva are rolul să atace planul. Obiecțiile se scriu înainte de discuție.",
		refuse: "Nu numi loialitate tăcerea din jurul unei decizii.",
		limits: "Coeziunea nu produce automat gândire de grup. Frica, nu afecțiunea, închide gura.",
		tags: [
			"groupthink",
			"janis",
			"consens",
			"lider",
			"disidenta"
		],
		related: [
			"conformitate",
			"confirmare",
			"spirala-tacerii"
		]
	},
	{
		id: "spectator",
		domain: "masa",
		node: "acc",
		title: "Efectul spectatorului",
		kicker: "Darley și Latané",
		summary: "Prezența altora diluează responsabilitatea și dă un indiciu fals: dacă nimeni nu se mișcă, probabil nu e grav. Ajutorul întârzie din definiția situației, nu din răutate.",
		mechanism: "Trei pași: observ, interpretez că e urgență, decid că e al meu. Ignoranța pluralistă oprește interpretarea. Difuzia oprește decizia. Dacă situația e clară și cineva e numit, efectul se prăbușește.",
		substrate: "Nu e o regiune a indiferenței. E conflict între norma de a nu exagera și costul de a interveni. Oamenii nu sunt liniștiți cât timp nu ajută. Sunt prinși între pași.",
		evidence: "Darley și Latané, 1968. Legenda cazului Genovese a fost mai simplă decât faptele. Meta-analiza lui Fischer: efectul există, iar pericolul clar și legătura dintre martori pot crește intervenția.",
		signature: "O sală care aude și se uită lateral. Fiecare așteaptă definiția de la altcineva.",
		recognize: "Faptul că nimeni nu reacționează nu e informație curată. Poate fi oglinda ta.",
		design: "Arată o persoană, dă-i o sarcină, spune ce se întâmplă în cuvinte concrete. Tu, cheamă salvarea.",
		refuse: "Nu crea scene ambigue în care răul arată a normalitate.",
		limits: "Oamenii intervin des când pericolul e clar. Efectul nu spune că mulțimea e rece.",
		tags: [
			"spectator",
			"bystander",
			"latane",
			"urgenta",
			"responsabilitate"
		],
		related: [
			"ignoranta-pluralista",
			"conformitate",
			"atribuire"
		]
	},
	{
		id: "praguri",
		domain: "masa",
		node: "str",
		title: "Modelul pragurilor",
		kicker: "Granovetter · mulțimea nu are suflet",
		summary: "Fiecare are un prag: câți alții trebuie să fi început înainte să încep și eu. Distribuția pragurilor decide dacă se întâmplă totul sau nimic. Media nu spune nimic.",
		mechanism: "Dacă există un lanț, cineva cu prag zero, apoi unu, apoi doi, cascada poate cuprinde grupul. Dacă lipsește o verigă, cascada moare, deși aproape toți ar fi participat dacă ar fi văzut destui. Două grupuri cu aceeași medie pot avea destine opuse.",
		substrate: "Nu e un organ al mulțimii. Fiecare prag e o decizie individuală sub informație locală: frica de a fi primul, dorința de a nu fi ultimul. Le Bon a descris sentimentul. Granovetter a descris mecanismul.",
		evidence: "Modelul formal s-a potrivit cu revolte, greve, adopții și cu plecarea de la petreceri. Contagiunea complexă, Centola, arată că unele comportamente cer întărire de la mai multe surse.",
		signature: "Liniște lungă, apoi o schimbare pe care toți o declară evidentă. Sau o majoritate privată care nu pornește niciodată.",
		recognize: "Nu întreba ce vrea mulțimea ca persoană. Întreabă cine are pragul cel mai mic și cine nu-l vede.",
		design: "Coboară costul de a fi printre primii și fă primii vizibili local, nu doar celebri departe.",
		refuse: "Nu împinge o cascadă pe care nu o poți opri, doar ca să vezi mulțimea mișcându-se.",
		limits: "Pragurile se mută. Modelul e o hartă, nu o prezicere de minut.",
		tags: [
			"prag",
			"granovetter",
			"cascada",
			"multime",
			"revolta"
		],
		related: [
			"contagiune-complexa",
			"cascada-informationala",
			"norme-dovada"
		]
	},
	{
		id: "contagiune",
		domain: "masa",
		node: "ins",
		title: "Contagiunea emoțională",
		kicker: "Starea trece înaintea argumentului",
		summary: "Emoțiile se transmit prin voce, ritm, față și postură, înainte de conținut. Grupul poate fi furios sau speriat înainte ca cineva să fi verificat de ce.",
		mechanism: "Mimica și feedbackul corporal schimbă starea. În mulțime, fiecare citește pe ceilalți, nu sursa. Apoi povestea umple golul: găsim un motiv pe măsura sentimentului deja instalat.",
		substrate: "Insula și rețeaua de saliență urmăresc corpul propriu în oglinda stării observate. Sincronizarea comportamentală e mai sigură decât mitul unui neuron special al empatiei.",
		evidence: "Hatfield, Cacioppo și Rapson. Mișcarea comună în coruri și marșuri crește afilierea. Experimentele de feed au efecte mici și probleme etice, aliniate cu ideea că expunerea schimbă tonul.",
		signature: "Aceeași emoție la ieșirea din sală, motive diferite inventate după.",
		recognize: "Dacă inima s-a potrivit cu sala înainte de propoziție, ești în contagiune. Schimbă indiciile fizic.",
		design: "Ritmul și vocea pot ține un grup la o treabă adevărată. Nu le folosi ca să sudezi sala înainte de o cerere.",
		refuse: "Nu încălzi o sală până la furie și abia apoi să-i dai ținta.",
		limits: "Neîncrederea și oboseala blochează transmisia. Un străin care țipă nu molipește o sală lucidă.",
		tags: [
			"contagiune",
			"emotie",
			"multime",
			"sincronizare"
		],
		related: [
			"interoceptie",
			"deindividualizare",
			"praguri"
		]
	},
	{
		id: "deindividualizare",
		domain: "masa",
		node: "pfc",
		title: "Deindividualizarea",
		kicker: "Anonimatul schimbă norma, nu șterge mintea",
		summary: "Când oamenii se simt anonimi, scade atenția la standardele personale și crește atenția la norma locală. Nu devin bestii. Devin foarte sensibili la norma grupului, oricare ar fi ea.",
		mechanism: "Zimbardo a pus accentul pe anonimat și arousal. Modelul SIDE, Reicher, corectează: anonimatul față de exterior face norma grupului mai puternică. Dacă grupul e pașnic, anonimatul poate crește ajutorul.",
		substrate: "Automonitorizarea ține de atenție și de prefrontal. Când indiciile personale sunt slabe, modelul activ e cel de grup. Arousalul lasă doar indiciile tari și locale.",
		evidence: "Experimentele cu costume și întuneric, plus literatura SIDE și comportamentul online, se potrivesc mai bine cu norma de grup decât cu teza bestiei. Le Bon rămâne o descriere de secol XIX.",
		signature: "Gesturi pe care aceiași oameni nu le-ar face cu numele pe piept, aliniate la cercul lor, nu la o agresivitate universală.",
		recognize: "Dacă grupul se poartă altfel doar când fețele dispar, uită-te la norma rămasă vizibilă.",
		design: "Numele și privirea unui om concret readuc standardul personal. Dacă vrei curaj civic, fă norma explicită și păstrează responsabilitatea.",
		refuse: "Nu dizolva oamenii în anonimat și apoi le da o normă pe care cu numele lor nu ar atinge-o.",
		limits: "Multe excese de mulțime sunt obediență, identitate și praguri, nu pierderea sinelui.",
		tags: [
			"deindividualizare",
			"anonimat",
			"zimbardo",
			"side",
			"le bon",
			"multime"
		],
		related: [
			"identitate-sociala",
			"contagiune",
			"praguri"
		]
	},
	{
		id: "spirala-tacerii",
		domain: "masa",
		node: "dmn",
		title: "Spirala tăcerii",
		kicker: "Noelle-Neumann",
		summary: "Oamenii tac dacă părerea lor pare în scădere. Tăcerea o face și mai invizibilă. Spirala nu măsoară acordul. Îl fabrică optic.",
		mechanism: "Frica de izolare plus o estimare continuă a climatului, hrănită de ce se spune tare. Cei care se simt în minoritate vorbesc mai puțin, în afara unui nucleu care nu se teme. Distribuția vizibilă nu mai seamănă cu cea privată.",
		substrate: "Izolarea e o amenințare socială, saliență plus simularea viitorului în grup. E conformitate normativă aplicată vorbirii, repetată.",
		evidence: "Studiile despre disponibilitatea de a discuta o temă controversată susțin o versiune moderată. Efectul depinde de cât de moralizată e tema și de cât de dură pare sancțiunea.",
		signature: "O singură părere la microfon. O distribuție în privat. Surpriză când votul secret nu seamănă cu sala.",
		recognize: "Dacă toată lumea pare de acord și nimeni nu poate cita o conversație în care a fost minoritar, poate e o spirală.",
		design: "Vot secret, runde scrise înainte de vorbire, protecție pentru primul care spune altfel.",
		refuse: "Nu ocupa microfoanele ca să faci o părere să pară deja câștigătoare. Tăcerea produsă nu e adeziune.",
		limits: "Nu orice tăcere e frică. Nu diagnistica o spirală doar pentru că nu ești aplaudat.",
		tags: [
			"spirala tacerii",
			"opinie",
			"izolare",
			"climat"
		],
		related: [
			"conformitate",
			"ignoranta-pluralista",
			"gandire-grup"
		]
	},
	{
		id: "ratiune-identitara",
		domain: "masa",
		node: "pfc",
		title: "Rațiunea care apără tabăra",
		kicker: "Kahan · cogniție protectoare de identitate",
		summary: "Pe temele legate de cine ești, mai multa inteligență nu apropie taberele. Le dă unelte mai bune ca să apere concluzia cerută de grup.",
		mechanism: "Prețul social al trădării e imediat. Prețul unei credințe false pe o temă publică e difuz. E rațional, local, să aperi apartenența. Numerele funcționează când rezultatul nu amenință tabăra și se strică, selectiv, când o amenință.",
		substrate: "Cifra care lovește identitatea e o eroare de predicție personală. Rezolvarea comodă, reinterpretarea cifrei, folosește exact capacitatea analitică pe care ai spera să te salveze.",
		evidence: "La Kahan, cei mai numerici se polarizează mai tare pe teme identitare și sunt mai exacți pe aceeași matematică când tema e neutră.",
		signature: "Aceeași persoană citește fin metoda când rezultatul convine și o distruge, cu talent, când nu.",
		recognize: "Dacă priceperea apare doar într-o direcție, e apărare. Testează pe o cifră care te costă.",
		design: "Schimbă miza identitară înainte de date: un mesager din interior, o valoare pe care grupul o are deja.",
		refuse: "Nu lega o faptă de trădarea de sine a celuilalt și apoi să te miri că nu se uită la tabel.",
		limits: "Nu toate dezacordurile sunt identitare. Uneori oamenii au valori diferite cu aceleași fapte.",
		tags: [
			"kahan",
			"identitate",
			"polarizare",
			"motivated reasoning",
			"cifre"
		],
		related: [
			"identitate-sociala",
			"confirmare",
			"fundamente-morale"
		]
	},
	{
		id: "fundamente-morale",
		domain: "masa",
		node: "ins",
		title: "Fundamentele morale",
		kicker: "Haidt · intuiția întâi",
		summary: "Judecata morală pornește adesea ca un fulger. Argumentele vin să-l apere. Oamenii diferă după ce familii de valori aud, nu doar după cât de buni sunt.",
		mechanism: "Grijă, corectitudine, loialitate, autoritate, sacralitate, libertate: un vocabular, nu o anatomie închisă. Rațiunea schimbă verdicte mai ales prin alți oameni. Cine aude doar grija îl va vedea pe cel alarmat de loialitate ca imoral, și invers.",
		substrate: "Evaluările rapide implică insula, amigdala și prefrontalul ventromedial. Dilemele de calcul recrutează control dorsolateral. Fundamentele lui Haidt nu sunt module dovedite una câte una.",
		evidence: "Dumbfounding: condamnare imediată, apoi incapacitate de a explica, pe scenarii inofensive dar dezgustătoare. Chestionarul arată diferențe de grup, replicate parțial, și a fost criticat structural.",
		signature: "Dezgust imediat, argument slab, enervare pe cine demontează argumentul fără să atingă sentimentul.",
		recognize: "Înainte să numești pe cineva rău, întreabă ce fundament aude și tu nu.",
		design: "Tradu o cerere în mai mult decât un singur fundament dacă vrei să fii auzit dincolo de tabără.",
		refuse: "Nu folosi dezgustul ca argument și nu trata o intuiție diferită ca pe o boală.",
		limits: "Lista nu e închisă. Nu îți dă dreptate. Îți dă o ipoteză despre ce nu a fost auzit.",
		tags: [
			"haidt",
			"morala",
			"intuitie",
			"fundamente",
			"dezgust"
		],
		related: [
			"interoceptie",
			"identitate-sociala",
			"reglare-emotie"
		]
	},
	{
		id: "ignoranta-pluralista",
		domain: "masa",
		node: "dmn",
		title: "Ignoranța pluralistă",
		kicker: "Toți cred că doar ei gândesc altfel",
		summary: "O normă poate supraviețui pentru că fiecare o joacă în public crezând că ceilalți o cred în privat. Nimeni nu o crede. Toți se tem să fie primii.",
		mechanism: "Oamenii își compară starea privată cu comportamentul public al celorlalți. Discrepanța e citită ca eu sunt excepția. Când cineva spune adevărul privat și nu e pedepsit, norma goală se poate prăbuși repede.",
		substrate: "E o eroare de mentalizare: modelul despre ceilalți e construit din fețe care joacă același joc. Frica de a fi deviant ține de saliență socială.",
		evidence: "Prentice și Miller, pe campusuri: studenții supraestimează confortul celorlalți cu beția și beau ca să se alinieze la o medie inexistentă. Corectarea normei percepute bate predica.",
		signature: "Aplauze în care fiecare aplaudă ca să nu se vadă că nu aplaudă.",
		recognize: "Acord unanim și entuziasm plat: întreabă în privat. Diferența e mărimea ignoranței.",
		design: "Arată distribuția reală, fără rușine. Protejează-l pe primul care vorbește.",
		refuse: "Nu întreține o normă pe care știi că nimeni nu o crede, doar pentru că tăcerea îți convine.",
		limits: "Nu orice normă publică e goală. Testul e conversația privată, nu cinismul.",
		tags: [
			"ignoranta pluralista",
			"norma",
			"privat",
			"public",
			"prentice"
		],
		related: [
			"spirala-tacerii",
			"norme-dovada",
			"conformitate"
		]
	},
	{
		id: "cascada-informationala",
		domain: "masa",
		node: "pfc",
		title: "Cascada informațională",
		kicker: "Rațional să copiezi, chiar când toți se înșală",
		summary: "Dacă primii au ales public A, următorul poate ignora propriul semnal. De la el încolo nimeni nu mai aduce informație. Mulțimea pare sigură și e ecoul primilor.",
		mechanism: "Fiecare are un semnal privat slab. La un punct, semnalul public cântărește mai greu. Alegerea lui nu mai reflectă ce știe. Cascada e fragilă: o informație nouă, credibilă, o poate rupe, pentru că nu era cunoaștere acumulată.",
		substrate: "E un calcul, nu o regiune. Prefrontalul face ce trebuie cu informația vizibilă. Problema e că informația a încetat să fie independentă. Conformitatea normativă întărește cascada dincolo de calcul.",
		evidence: "Bikhchandani, Hirshleifer și Welch. Experimentele cu urne reproduc cascadele. Ele explică mode, zvonuri și prețuri citite ca dovezi.",
		signature: "Toată lumea citează pe toată lumea. Nimeni nu a văzut datele. Încrederea crește cu repetițiile, nu cu sursele independente.",
		recognize: "Numără sursele independente. Dacă lanțul se întoarce în trei pași la același om, e o cascadă.",
		design: "Colectează semnalele privat și simultan, înainte ca oamenii să se vadă. Ordinea de vorbire e arhitectură.",
		refuse: "Nu pune martori falși la începutul unui lanț. Ceilalți vor fi raționali și tot se vor înșela.",
		limits: "Nu orice consens e cascadă. Testul e independența semnalelor.",
		tags: [
			"cascada",
			"informatie",
			"zvon",
			"imitatie"
		],
		related: [
			"praguri",
			"conformitate",
			"disponibilitate"
		]
	},
	{
		id: "contagiune-complexa",
		domain: "masa",
		node: "dmn",
		title: "Contagiunea complexă",
		kicker: "Centola · unele schimbări cer mai multe surse",
		summary: "Un zvon sare prin cunoștințe slabe. Un comportament cu cost social nu sare așa. Are nevoie ca mai mulți din cercul tău să fi început deja.",
		mechanism: "Contagiunea simplă: o expunere. Contagiunea complexă: o fracțiune din rețeaua locală. Legăturile slabe răspândesc informația și nu răspândesc comportamentul riscant. Clusterele dense, unde oamenii se văd, sunt mai bune pentru a doua.",
		substrate: "Pragul e local. Creierul cântărește costul de a fi deviant între cei care te văd zilnic, nu în fața unui celebru de departe.",
		evidence: "Experimentele lui Centola: comportamentele care cer întărire merg mai departe în rețele clusterizate decât în cele aleatorii, invers decât boala sau știrea.",
		signature: "Toată lumea a auzit, nimeni din grup nu face. Sau un cerc întreg se schimbă dintr-odată, din aproape în aproape.",
		recognize: "Dacă mesajul a ajuns peste tot și fapta nu s-a schimbat, nu ai o problemă de megafon. Ai un prag local neatins.",
		design: "Lucrează în cuiburi: câțiva care se văd și adoptă împreună, vizibil. Apoi cuibul următor.",
		refuse: "Nu confunda reach-ul cu adoptarea și nu pretinde că impresia e deja o practică.",
		limits: "O informație utilă, fără cost de identitate, poate merge pe legături slabe. Diagnosticul vine din risc.",
		tags: [
			"centola",
			"retea",
			"adoptie",
			"legaturi slabe",
			"prag"
		],
		related: [
			"praguri",
			"norme-dovada",
			"identitate-sociala"
		]
	},
	{
		id: "inoculare",
		domain: "masa",
		node: "pfc",
		title: "Inocularea",
		kicker: "McGuire · un vaccin pentru persuasiune",
		summary: "O convingere niciodată atacată cade la primul argument puternic. O convingere întâlnită cu o versiune slabă a atacului, plus refutația, devine mai rezistentă.",
		mechanism: "Amenințarea motivează apărarea, refutația îi dă conținut. Inocularea modernă, van der Linden, învață tehnicile: emoție falsă, polarizare, impostor, urgență, conspirație. Recunoașterea tehnicii se transferă pe teme noi. De aceea e mai cinstită decât corectarea fiecărui fapt după ce cascada a plecat.",
		substrate: "E o schemă prefrontală de detectare. Odată învățată, detectarea devine mai rapidă. Merită antrenată înainte, nu în mijlocul furiei.",
		evidence: "McGuire pe atitudini culturale. Jocurile de prebunking reduc încrederea în știri fabricate, cu efecte mici-moderate, care se sting dacă nu sunt repetate. Nu e imunitate permanentă.",
		signature: "Omul numește trucul înainte să se lase în conținut. Ăsta e scarcitate, nu o ofertă.",
		recognize: "Emoție înainte de fapt, un inamic caricaturizat, urgență să distribui: oprește-te la formă.",
		design: "Învață tehnicile pe exemple slabe, înainte de campanie, și arată că trucul poate fi și al taberei tale. Un vaccin într-un singur sens e recrutare.",
		refuse: "Nu numi inoculare un mesaj care doar îți atacă adversarul, fără refutație transferabilă.",
		limits: "Nu repară singură încrederea distrusă și nu bate o identitate amenințată.",
		tags: [
			"inoculare",
			"prebunking",
			"mcguire",
			"persuasiune",
			"manipulare"
		],
		related: [
			"cascada-informationala",
			"scarcitate",
			"transport-narativ"
		]
	}
];
var part4 = [
	{
		id: "arhitectura-alegerii",
		domain: "strategie",
		node: "pfc",
		title: "Arhitectura alegerii",
		kicker: "Thaler și Sunstein · nudges",
		summary: "Nu există o prezentare neutră. Ordinea, implicitul și efortul schimbă ce aleg oamenii fără să le interzică nimic. Cine proiectează formularul proiectează, parțial, rezultatul.",
		mechanism: "Implicitul câștigă pentru că schimbarea cere efort, pentru că pare o recomandare și pentru că e citit ca normă. Un nudge curat nu interzice și nu minte. Face drumul ușor să fie drumul pe care omul, la rece, spune că îl vrea.",
		substrate: "Ocolește momentul în care prefrontalul ar fi trebuit să muncească. Funcționează mai bine pe decizii rare și confuze decât pe pasiunile identitare.",
		evidence: "Înscrierea implicită la pensii și la donarea de organe schimbă participarea mult, cu drept de ieșire. Meta-analizele arată efecte reale, adesea mici, mai mari pentru implicite decât pentru predici. Succesurile se publică mai des decât eșecurile.",
		signature: "Oamenii spun că au ales, iar alegerea coincide cu căsuța deja bifată.",
		recognize: "Caută ce se întâmplă dacă nu faci nimic. Acolo stă arhitectura, nu în slogan.",
		design: "Pune implicit opțiunea pe care majoritatea o vrea când i se explică încet, lasă ieșirea ușoară și spune că există un implicit. Un nudge care moare dacă e mărturisit era o manipulare.",
		refuse: "Nu ascunde costuri în implicit și nu îngreuna ieșirea. Dark patterns nu sunt nudges. Sunt capcane.",
		limits: "Un implicit nu face o opțiune proastă să fie bună. O face doar mai frecventă.",
		tags: [
			"nudge",
			"thaler",
			"implicit",
			"arhitectura",
			"alegere",
			"sunstein"
		],
		related: [
			"frictiune",
			"incadrare",
			"control-executiv"
		]
	},
	{
		id: "angajament-prealabil",
		domain: "strategie",
		node: "pfc",
		title: "Angajamentul prealabil",
		kicker: "Ulise și catargul",
		summary: "La rece știi ce vei vrea la cald și că nu vei putea. Angajamentul mută decizia în momentul rece și închide calea celui care vei fi, de comun acord cu el.",
		mechanism: "Recompensa apropiată e supra-ponderată, discounting hiperbolic. În loc să speri că viitorul tău eu va fi înțelept, îi schimbi acum costurile: un termen, o sumă pusă în joc, o opțiune închisă.",
		substrate: "Planul e prefrontal. Tentația e striată. Un angajament bun nu cere striatului să fie virtuos. Îi ia indiciul din mână înainte.",
		evidence: "Save More Tomorrow și dispozitivele de economisire cu cost de ieșire cresc economisirea față de simpla intenție. Oamenii cer deadline-uri când își cunosc amânarea.",
		signature: "Mulțumești azi pentru o constrângere pe care mâine o vei detesta o oră.",
		recognize: "Dacă planul depinde de voi fi puternic vineri seara, e o speranță despre un străin.",
		design: "Angajamentul să fie ales de om, cu cost pe măsura scopului lui și cu o ieșire pentru urgențe reale.",
		refuse: "Nu lega pe cineva de un angajament neînțeles la rece și nu folosi rușinea ca frânghie. Ulise a cerut singur să fie legat.",
		limits: "Angajamentele prea dure sunt tăiate. O frânghie ocolită nu a fost un angajament.",
		tags: [
			"angajament",
			"precommitment",
			"ulise",
			"amanare"
		],
		related: [
			"intentii-implementare",
			"obicei",
			"aversiune-pierdere"
		]
	},
	{
		id: "frictiune",
		domain: "strategie",
		node: "str",
		title: "Fricțiunea",
		kicker: "Secundele dintre impuls și act",
		summary: "Comportamentul urmărește efortul mai fidel decât discursul. Doi pași în plus la un impuls rău și doi pași în minus la un act bun bat o campanie de convingere.",
		mechanism: "Wanting-ul are o fereastră scurtă. Dacă indiciul nu duce direct la act, vârful se stinge înainte să recruteze controlul. Orice pas inutil într-un bine dorit dă ocazia amânării. Fricțiunea selectează. Nu convinge.",
		substrate: "Striatul execută calea cu rezistența cea mai mică. Fricțiunea sculptează lumea astfel încât calea ușoară și calea dorită la rece să coincidă.",
		evidence: "Distanța până la mâncare, un sertar în plus, dezabonarea într-un pas sau în cinci. Efectele de efort sunt dintre cele mai replicabile, tocmai pentru că nu cer o personalitate nouă.",
		signature: "Aceiași oameni, aceleași valori, comportamente diferite în două camere care diferă doar prin numărul de pași.",
		recognize: "Numără pașii. Dacă răul e la un gest și binele la doisprezece, valorile declarate vor pierde.",
		design: "Scoate pași din binele dorit la rece. Pune pași în impulsul regretat. Spune ce ai făcut.",
		refuse: "Nu adăuga fricțiune pe renunțare, pe consimțământ sau pe ajutor ca să crești o metrică.",
		limits: "Fricțiunea nu creează un scop unde nu există. Pentru restul îți trebuie preț, grijă sau dreptate, nu un sertar.",
		tags: [
			"frictiune",
			"efort",
			"design",
			"impuls"
		],
		related: [
			"obicei",
			"wanting-liking",
			"arhitectura-alegerii"
		]
	},
	{
		id: "norme-dovada",
		domain: "strategie",
		node: "str",
		title: "Norme și dovadă socială",
		kicker: "Cialdini · ce se face, nu ce ar trebui",
		summary: "Oamenii se uită lateral ca să afle ce e adevărat și ce e acceptat. Norma descriptivă, ce se face, poate învinge norma injonctivă, ce e bine, dacă le pui una contra alteia.",
		mechanism: "Mesajul mulți oameni fac răul crește răul. Dezaprobarea în momentul faptei îl scade. Normele locale, despre oameni ca mine, bat statisticile de departe.",
		substrate: "În incertitudine, comportamentul celor similari e un semnal ieftin. E conformitate informațională, nu un defect de caracter. Sub identitate amenințată, norma grupului propriu bate expertul.",
		evidence: "Prosoapele de hotel, comparația cu vecinii la energie. Efectele se pot inversa dacă arăți, din greșeală, că nedoritul e popular.",
		signature: "Comportamentul se schimbă fără discurs, imediat ce omul află ce fac vecinii lui reali.",
		recognize: "Dacă un mesaj spune că un rău e epidemic, verifică dacă nu tocmai l-a făcut normal.",
		design: "Spune norma descriptivă doar când binele e deja majoritar sau în creștere. Altfel arată dezaprobarea și pe cei care deja fac binele.",
		refuse: "Nu inventa o majoritate. O dovadă socială falsă e o cascadă pornită cu bună știință.",
		limits: "Normele nu mișcă pe cineva a cărui identitate e construită împotriva grupului pe care i-l arăți.",
		tags: [
			"norma",
			"cialdini",
			"dovada sociala",
			"descriptiv"
		],
		related: [
			"conformitate",
			"ignoranta-pluralista",
			"contagiune-complexa"
		]
	},
	{
		id: "autoritate",
		domain: "strategie",
		node: "pfc",
		title: "Euristica autorității",
		kicker: "Uniforma nu e un argument",
		summary: "Titlul, halatul și siguranța în voce scurtează verificarea. Euristica e adesea bună: nu poți reface singur toată medicina. Devine periculoasă când semnele sunt separate de competența pe tema respectivă.",
		mechanism: "Oamenii urmează un titlu și pe teme adiacente, unde expertul nu mai e expert. Semnele sunt procesate înaintea argumentului. Deferența scade conflictul: cineva competent a decis deja. Gândirea revine când autoritățile se contrazic sau când una spune verifică-mă.",
		substrate: "Un titlu concordant nu generează eroare de predicție, deci prefrontalul nu e chemat pe conținut. Disconfortul apare când titlul cere ceva contra a ce vezi, și tot poate pierde dacă nu există un model de refuz.",
		evidence: "Variantele Milgram pe uniformă și instituție. Același sfat medical e urmat diferit după semne, inclusiv după unele irelevante.",
		signature: "A zis un profesor. Capăt de investigație. Nicio întrebare dacă vorbește în meseria lui.",
		recognize: "Separă trei lucruri: știe domeniul ăsta, are interes, pot verifica propoziția fără el.",
		design: "Dacă ești expert, arată propoziția verificabilă și limita. Autoritatea care își arată marginea produce mai puțină obediență oarbă.",
		refuse: "Nu împrumuta un titlu ca să închizi o întrebare care nu ține de titlu. Nu construi decor în loc de argument.",
		limits: "Respingerea automată a oricărei autorități e o euristică la fel de oarbă.",
		tags: [
			"autoritate",
			"expert",
			"milgram",
			"cialdini",
			"deferenta"
		],
		related: [
			"obedienta",
			"inoculare",
			"gandire-grup"
		]
	},
	{
		id: "scarcitate",
		domain: "strategie",
		node: "amy",
		title: "Scarcitatea",
		kicker: "Ce se închide pare mai de preț",
		summary: "Oportunitățile par mai valoroase când devin mai greu de atins. Pierderea unei libertăți aprinde reactanță: vrem exact ce ni se ia, uneori doar pentru că ni se ia.",
		mechanism: "Raritatea semnalează, în lumea naturală, calitate sau risc de ratare. Combinată cu aversiunea la pierdere, mută evaluarea de pe obiect pe dispariția lui. Timpul limitat și stocul limitat cad pe aceeași alarmă. Fereastra scurtă împiedică comparația cu rata de bază.",
		substrate: "Alarma de rată e saliență: amigdală, insulă, wanting striat. Sub presiune de timp se adaugă ancora și dovada socială.",
		evidence: "Borcane aproape goale, interdicții care cresc dorința, oferte cu cronometru. Efectul slăbește când raritatea e teatrală sau când omul a fost inoculat.",
		signature: "Grabă în corp înainte de calcul. După cumpărare, obiectul redevine banal.",
		recognize: "Dacă urgența a apărut odată cu cronometrul, întreabă dacă peste o săptămână lucrul mai există.",
		design: "Termenele reale se spun o dată, cinstit, împreună cu ce se întâmplă dacă omul așteaptă.",
		refuse: "Nu inventa stocuri, nu reseta cronometre, nu simula cozi.",
		limits: "Unele lucruri chiar sunt rare. A trata orice termen ca înșelăciune te lasă fără acțiune când fereastra se închide.",
		tags: [
			"scarcitate",
			"reactanta",
			"urgenta",
			"cialdini",
			"pierdere"
		],
		related: [
			"aversiune-pierdere",
			"wanting-liking",
			"inoculare"
		]
	},
	{
		id: "consistenta",
		domain: "strategie",
		node: "acc",
		title: "Consistența",
		kicker: "Un da mic pregătește un da mare",
		summary: "Oamenii vor să pară consecvenți cu ce au spus deja. Un acord mic, liber și măcar simbolic public mută autopercepția. Cererea mare vine după, când refuzul ar însemna să te contrazici.",
		mechanism: "Piciorul în ușă, din disonanță. Primul da schimbă sunt genul de om care, doar dacă a fost voluntar. Dacă a fost cumpărat sau forțat, autopercepția nu se mută: am făcut-o pentru bani.",
		substrate: "Conflictul dintre un nou refuz și un vechi da se simte în cingulat. Rezolvarea ieftină e al doilea da. Sinele narativ ține continuitatea.",
		evidence: "Freedman și Fraser, 1966: o petiție mică crește acceptarea unui panou mare în grădină. Efectul slăbește când tehnica e vizibilă sau când a doua cerere sare în alt domeniu.",
		signature: "Un șir de da-uri din ce în ce mai scumpe, fiecare justificat prin cel dinainte, fără o decizie proaspătă.",
		recognize: "Înainte de al doilea angajament: dacă aș auzi cererea asta prima, aș spune da?",
		design: "Angajamentele publice mici sunt legitime când sunt chiar scopul, alese liber, și pasul următor e același scop.",
		refuse: "Nu cere un da inofensiv ca să deschizi o identitate pe care apoi o taxezi.",
		limits: "Oamenii pot spune am fost de acord cu atunci, nu cu asta. Capcana începe când refuzul e făcut rușinos.",
		tags: [
			"consistenta",
			"cialdini",
			"angajament",
			"disonanta",
			"foot in the door"
		],
		related: [
			"disonanta",
			"angajament-prealabil",
			"sine-narativ"
		]
	},
	{
		id: "transport-narativ",
		domain: "strategie",
		node: "dmn",
		title: "Transportul narativ",
		kicker: "O poveste bună suspendă verificarea",
		summary: "Când o narațiune te transportă, contra-argumentele scad și atitudinile se mută spre personaj. Nu ai fost convins punct cu punct. Ai locuit o vreme în altă cauzalitate.",
		mechanism: "Green și Brock: atenție, imagini, emoție. În starea asta, un caz viu bate o statistică pentru că dă un model de cauză, nu o frecvență. Identificarea mută, pentru o oră, scopurile personajului în sinele tău.",
		substrate: "Rețeaua implicită construiește scena și mintea personajului. Conflictul critic rămâne mai liniștit cât timp forma e poveste, nu dezbatere. De aceea un roman convinge unde un editorial cu aceleași teze enervează.",
		evidence: "Scalele de transport prezic schimbarea de atitudine independent de cât de plăcută a fost povestea. Serialele de educație prin divertisment mută norme, cu același risc de a muta o normă printr-o ficțiune părtinitoare.",
		signature: "Omul repetă morala și nu poate repeta argumentul. Își amintește chipul, nu tabela.",
		recognize: "După o poveste care te-a mișcat: ce rată lipsește, cine nu a încăput în scenă, ce aș crede dacă arcul l-ar avea tabăra cealaltă.",
		design: "Spune că e o poveste, nu un eșantion. Pune numărul lângă chip. Un caz plus o rată e informare. Un caz în locul ratei e transport.",
		refuse: "Nu construi un personaj-țintă ca să lipești o clasă întreagă de o crimă sau o trădare.",
		limits: "Nu orice emoție narativă e manipulare. Linia se trece când povestea e construită să înlocuiască proba.",
		tags: [
			"narativ",
			"transport",
			"poveste",
			"personaj",
			"propaganda"
		],
		related: [
			"sine-narativ",
			"disponibilitate",
			"inoculare"
		]
	}
];
var part5 = [
	{
		id: "deturnare-amigdala",
		domain: "creier",
		node: "amy",
		title: "Deturnarea amigdalei",
		kicker: "Goleman a numit-o. Anatomia e mai îngustă.",
		summary: "Indignarea și frica fac amenințarea mai salientă și îngustează controlul. Nu sting prefrontalul ca pe un întrerupător și nu te lasă biologic incapabil să gândești.",
		mechanism: "Amigdala marchează ce e urgent: amenințare, noutate, relevanță socială. Sub noradrenalină și cortizol, prefrontalul dorsolateral își pierde banda pentru reguli, iar ventromedialul cântărește mai prost viitorul. Răspunsul dominant — furie, share, ripostă — câștigă pentru că e ieftin, nu pentru că rațiunea a murit. Goleman a numit asta hijack. LeDoux a retractat povestea populară a unei căi subcorticale rapide, sigure, la om.",
		substrate: "Amigdală pentru saliență. Arnsten: stresul trece prefrontalul de pe modul de lucru pe reflex. Cingulatul anunță conflictul dacă mai e loc să-l auzi. Insula adaugă senzația de alarmă în corp.",
		evidence: "Brady și colab., PNAS, 2017, n = 563.312: un cuvânt moral-emoțional urcă retweet-ul cu circa 19% (IRR 1,19). Feinstein, 2013: trei pacienți fără amigdală au panicat la 35% CO₂. Comutatorul total nu e.",
		signature: "Puls, sentință gata, argument căutat după. Verificarea sursei pare o trădare.",
		recognize: "Dacă nu poți enunța propoziția fără adjectivul moral, ești în saliență, nu în dosar.",
		design: "O singură întrebare înainte de distribuire: care e numitorul, care e sursa, ce ar spune oponenul onest. Frictiunea de zece secunde e suficientă ca să reintre regula.",
		refuse: "Nu ține o mulțime în alarmă ca să-i vinzi atenția. Nu numi asta trezire civică.",
		limits: "Nu orice furie e deturnare. Unele amenințări sunt reale. Hijack-ul e o metaforă clinic-populară, nu un diagnostic de imagistică.",
		tags: [
			"amigdala",
			"hijack",
			"indignare",
			"frica",
			"stres",
			"goleman",
			"outrage",
			"fight"
		],
		related: [
			"salienta",
			"axa-stres",
			"control-executiv",
			"negativitate",
			"grandstanding"
		]
	},
	{
		id: "conditionare-operanta",
		domain: "creier",
		node: "str",
		title: "Condiționarea operantă",
		kicker: "Skinner · programul, nu caracterul",
		summary: "Ce urmează după o acțiune îi schimbă frecvența. Recompensa variabilă produce verificarea cea mai încăpățânată, rezistentă la dispariție.",
		mechanism: "Operant înseamnă că răspunsul e emis ca să schimbe mediul. Raportul variabil, ca la păcănele, dă multe răspunsuri pentru puține întăriri și nu învață animalul când să se oprească, pentru că oprirea nu e semnalată. Like-ul, mesajul, noutatea sunt întăriri sociale, nu peleți. Analogia e de program de întărire, nu de identitate între om și porumbel.",
		substrate: "Striatumul dorsal învață obiceiul. Eroarea de predicție dopaminergică marchează întărirea surprinzătoare, nu plăcerea. Vezi wanting, nu o supă de dopamină.",
		evidence: "Ferster și Skinner, 1957, pe programe. La oameni, recompensele variabile cresc verificarea în sarcini de laborator. Cât din timpul pe telefon e pur VR, și cât e informație reală, nu e măsurat ca un singur procent cinstit.",
		signature: "Deschizi aplicația fără să știi ce cauți. Golul de după nu te învață să te oprești.",
		recognize: "Dacă nu poți spune ce anume ar conta ca destul, programul nu are criteriu de oprire.",
		design: "Întărire previzibilă și rară, la o oră aleasă, nu la fiecare deschidere. Oprirea trebuie să aibă un semnal la fel de clar ca recompensa.",
		refuse: "Nu proiecta un raport variabil asupra atenției cuiva care nu a cerut să fie antrenat.",
		limits: "Nu orice folos intens e condiționare. Oamenii mai au scopuri. Programul explică persistența, nu tot conținutul.",
		tags: [
			"skinner",
			"operant",
			"intarire",
			"pacanele",
			"variabil",
			"extinctie"
		],
		related: [
			"recompensa-variabila",
			"rpe",
			"wanting-liking",
			"obicei"
		]
	},
	{
		id: "conditionare-clasica",
		domain: "creier",
		node: "amy",
		title: "Semnalul care sună înainte",
		kicker: "Pavlov · sunetul nu e mesajul",
		summary: "Un sunet neutru, pus mereu înaintea unei vești, devine el însuși o tragere. Telefonul condiționează anticiparea, nu doar livrează știri.",
		mechanism: "În condiționarea clasică, stimulul condiționat precedă pe cel necondiționat. Tonul notificării, vibrația, badge-ul roșu prezic posibilitatea unei recompense sociale. Corpul se pregătește înainte să știi cine a scris. Asta e Pavlov. Apăsarea ca să vezi ce e — aia e operant. Cele două se înlănțuie: semnalul trezește anticiparea, acțiunea o consumă.",
		substrate: "Amigdala și striatumul învață predicția. Nucleul accumbens răspunde la semnalul care anunță, adesea mai tare decât la recompensa deja așteptată.",
		evidence: "Pavlov e solid la asociere. La telefoane, studiile arată arousal la propriul ton, nu la unul străin. Nu dovedește că sunetul te robește. Dovedește că a devenit predictor.",
		signature: "Tresari la un ton din altă cameră, apoi ești dezamăgit că nu era al tău.",
		recognize: "Dacă inima urcă înainte să citești, semnalul a fost dresat. Conținutul nici n-a intrat.",
		design: "Același sunet doar pentru oameni aleși. Restul, fără ton. Predicția se stinge dacă semnalul nu mai anunță nimic important.",
		refuse: "Nu pune un ton pe orice ca să împrumuți urgenta unei vești reale.",
		limits: "Extincția merge dacă semnalul rămâne fără urmare. Dacă din când în când tot vine ceva mare, predicția se păstrează. Asta e intermitența, nu magie.",
		tags: [
			"pavlov",
			"clasic",
			"notificare",
			"sunet",
			"anticipare",
			"ton"
		],
		related: [
			"conditionare-operanta",
			"recompensa-variabila",
			"salienta",
			"incertitudine-mesaj"
		]
	},
	{
		id: "modelul-fogg",
		domain: "individ",
		node: "str",
		title: "Comportamentul are nevoie de un prompt",
		kicker: "Fogg · motivație, abilitate, semnal",
		summary: "Un obicei pornește când motivația, ușurința și un semnal cad în aceeași secundă. Fără semnal, intenția rămâne un discurs.",
		mechanism: "B.J. Fogg: comportamentul apare când motivația și abilitatea trec împreună un prag, în clipa unui prompt. Motivația oscilează. Abilitatea e design: câți pași, câtă gândire. Promptul poate fi extern — badge — sau intern — plictiseală, singurătate, o pauză în conversație. Stanford Persuasive Tech a predat asta ca proiectare, nu ca destin neurologic.",
		substrate: "Nu e un centru Fogg. E o rețetă de mediu peste circuite de obicei deja descrise: indiciu striatal, scop prefrontal slab dacă abilitatea e prea mare.",
		evidence: "Modelul e un cadru de design, testat în intervenții mici și în produse, nu o lege ca gravitația. Laboratorul lui Fogg a format o generație de designeri. Asta e istorie intelectuală, nu un efect de mărime unică.",
		signature: "Deschizi telefonul în fiecare micro-pauză, fără să-ți amintești decizia.",
		recognize: "Întreabă: care a fost semnalul, cât de ieftină era acțiunea, ce emoție o cerea. Dacă toate trei erau acolo, n-a fost voință slabă.",
		design: "Ca să crești un obicei cinstit, ușurează-l și leagă-l de un semnal stabil. Ca să-l oprești, scoate semnalul sau urcă costul cu un pas, nu cu o predică.",
		refuse: "Nu lega un prompt de singurătatea cuiva ca să-i vinzi prezență falsă.",
		limits: "Fogg insistă pe etică și pe obiceiuri mărunte. Cadrul nu justifică captarea. Motivația nu e un rezervor măsurabil.",
		tags: [
			"fogg",
			"prompt",
			"trigger",
			"abilitate",
			"captologie",
			"obicei",
			"plictiseala"
		],
		related: [
			"obicei",
			"frictiune",
			"conditionare-clasica",
			"plictiseala",
			"aparare-feed"
		]
	},
	{
		id: "zeigarnik",
		domain: "individ",
		node: "acc",
		title: "Bucla deschisă",
		kicker: "Zeigarnik · neterminatul trage",
		summary: "Creierul ține mai ușor sarcinile neîncheiate. Un badge, o conversație tăiată, un episod oprit la jumătate sunt bucle care cer să fie închise.",
		mechanism: "Bluma Zeigarnik, 1927: sarcinile întrerupte sunt reamintite mai bine decât cele terminate. Ovsiankina a arătat tendința de a relua, nu doar de a ține minte. O notificare necitită e o sarcină fără sfârșit. Tensiunea nu e morală. E o restanță de scop. Designul care taie intenționat la climax folosește aceeași restanță.",
		substrate: "Cingulatul anterior semnalează conflictul dintre scopul deschis și ceea ce faci acum. Memoria de lucru ține restanța până se închide sau decade.",
		evidence: "Efectul clasic s-a replicat neregulat. Depinde de cât de important era scopul și de cât de curată a fost întreruperea. E o ipoteză bună pentru badge-uri, nu o lege care garantează că orice punct roșu te aduce înapoi.",
		signature: "Nu numeri notificările. Le simți ca pe o ușă întredeschisă.",
		recognize: "Dacă revii ca să stingi un număr, nu ca să faci ceva, bucla e a produsului, nu a ta.",
		design: "Închide buclele la ore alese. Zero nesfârșit pe ecranul de blocare. Un final vizibil bate o infinitate de puncte.",
		refuse: "Nu tăia o conversație sau un episod doar ca să lași o restanță care readuce omul.",
		limits: "Oamenii uită și bucle importante. Anxietatea și perfecționismul umflă efectul. Nu e universal.",
		tags: [
			"zeigarnik",
			"bucla",
			"neterminat",
			"notificare",
			"badge",
			"ovsiankina"
		],
		related: [
			"conflict-acc",
			"modelul-fogg",
			"scroll-infinit",
			"incertitudine-mesaj"
		]
	},
	{
		id: "recompensa-variabila",
		domain: "creier",
		node: "str",
		title: "Recompensa care nu are orar",
		kicker: "Raport variabil · rezistă la gol",
		summary: "Dacă uneori vine ceva și de multe ori nu, verificarea continuă. Golul nu stinge comportamentul. Îl prelungește.",
		mechanism: "Pe un program variabil, următoarea întărire poate fi peste un răspuns sau peste treizeci. Oprirea e irațională local, pentru că următorul gest poate fi cel câștigător. Feed-ul, mesajele văzute fără răspuns și loot box-urile împart structura, nu neapărat aceeași putere. Eroarea de predicție e mare exact când nu te așteptai.",
		substrate: "Dopamina de wanting urcă la semnal și la surpriză, nu la sațietate. Striatumul leagă gestul de șansa, nu de plăcerea de după, care e adesea mică.",
		evidence: "La animale, raportul variabil e cel mai rezistent la extincție. La oameni, jocurile și rețelele sunt citate de designeri ca intenție. Dovezile de teren sunt mai slabe decât sloganul. Mecanismul de laborator e solid.",
		signature: "Încă o dată, deși ultimele zece n-au dat nimic.",
		recognize: "Dacă justifici următoarea deschidere prin faptul că asta ar putea fi cea bună, ești în program, nu în curiozitate.",
		design: "Arată când nu mai e nimic nou. Un gol cinstit stinge mai repede decât un gol care poate fi premiu.",
		refuse: "Nu ascunde golul ca să vinzi încă o tragere.",
		limits: "Nu e identic cu dependența de joc. Multe trageri sunt și sociale, și informative. Programul e o componentă, nu tot diagnosticul.",
		tags: [
			"variabil",
			"slot",
			"extinctie",
			"like",
			"loot",
			"dopamina",
			"wanting"
		],
		related: [
			"conditionare-operanta",
			"rpe",
			"wanting-liking",
			"incertitudine-mesaj"
		]
	},
	{
		id: "incertitudine-mesaj",
		domain: "individ",
		node: "ins",
		title: "Mesajul văzut și tăcerea",
		kicker: "Incertitudine · nu e automat traumă",
		summary: "Un răspuns care vine când vrea el ține verificarea trează. Asta seamănă cu un program variabil. Nu este, prin ea însăși, legătură traumatică.",
		mechanism: "Intoleranța la incertitudine, descrisă de Dugas, face starea de nu știu încă mai greu de purtat decât un nu clar. Văzut-fără-răspuns e un semnal că ceva s-a întâmplat și rezultatul nu e închis. Verificarea reduce pe moment anxietatea și o antrenează pe termen lung, ca un comportament de siguranță. Răspunsul cald venit rar întărește mai tare decât răspunsul constant.",
		substrate: "Insula ține neliniștea interoceptivă. Amigdala marchează ambiguitatea socială ca posibilă amenințare. Atașamentul anxios îngustează pragul, nu inventează mecanismul.",
		evidence: "Programele variabile și comportamentele de siguranță sunt bine studiate separat. Trauma bonding, Dutton și Painter, descrie legătura în abuz, cu frică și dependență de agresor. Să numești un mesaj necitit traumă bonding extinde un termen clinic până se rupe.",
		signature: "Citești conversația pe care nu o deschizi, ca să nu rămână în aer.",
		recognize: "Dacă verifici ca să stingi o senzație, nu ca să afli ceva nou, gestul a devenit siguranță.",
		design: "Răspunsuri cu orar sau tăceri explicite. Pentru tine: o fereastră de răspuns, nu o vigilență continuă.",
		refuse: "Nu dispărea și nu reveni ca tactică. Nu numi asta chimie.",
		limits: "Oamenii au și vieți în care nu pot răspunde. Ambiguitatea doare fără să fie strategie. Nu diagnostica o relație dintr-un badge.",
		tags: [
			"incertitudine",
			"vazut",
			"mesaj",
			"trauma",
			"atasament",
			"siguranta",
			"intermitent"
		],
		related: [
			"recompensa-variabila",
			"atasament",
			"intermitenta-sociala",
			"verificare-siguranta"
		]
	},
	{
		id: "plictiseala",
		domain: "creier",
		node: "dmn",
		title: "Plictiseala nu e un gol de umplut",
		kicker: "DMN · mintea fără sarcină",
		summary: "Plictiseala e semnalul că sarcina e prea ușoară sau prea fără sens. Umplută instant, dispare și antrenamentul de a sta cu propriile gânduri.",
		mechanism: "Eastwood: plictiseala e dorința neîmplinită de angajare, nu simplă lipsă de stimuli. Rețeaua implicită se aprinde când nu ai o sarcină externă: simulare, amintire, proiect. Creația și ruminația folosesc aceeași rețea. Dacă orice secundă goală e astupată, rămâne anxietatea la contactul cu golul, nu pentru că golul e periculos, ci pentru că a devenit neantrenat.",
		substrate: "DMN: prefrontal medial, precuneus, joncțiune temporo-parietală. Saliența te scoate din ea la primul punct roșu. Telefonul prezent, chiar cu fața în jos, ocupă o parte din banda de lucru.",
		evidence: "Ward și colegii, 2017: simpla prezență a telefonului reduce capacitatea cognitivă disponibilă. Legătura plictiseală–creativitate e mică și instabilă. Nu vinde plictiseala ca pe un tonic garantat. Vinde-o ca pe o stare pe care merită să o poți tolera.",
		signature: "Trei secunde de coadă și mâna a găsit deja sticla.",
		recognize: "Dacă golul de două minute produce neliniște corporală, toleranța s-a subțiat. Nu e dependență dovedită. E un reflex de umplere.",
		design: "Lasă pauze fără ecran în tranziții: drum, masă, adormire. Un singur loc fără telefon antrenează mai mult decât o regulă globală.",
		refuse: "Nu umple fiecare așteptare a cuiva cu un stimul ca să nu simtă că există.",
		limits: "Plictiseala cronică poate fi și depresie sau mediu sărac, nu doar telefon. DMN nu e muzeul creativității.",
		tags: [
			"plictiseala",
			"dmn",
			"gol",
			"telefon",
			"ward",
			"creativitate",
			"rumina"
		],
		related: [
			"sine-narativ",
			"modelul-fogg",
			"reziduu-atentie",
			"somn-deplasare"
		]
	},
	{
		id: "reziduu-atentie",
		domain: "individ",
		node: "pfc",
		title: "Reziduul de atenție",
		kicker: "Leroy · comutarea nu e gratis",
		summary: "Când sari dintr-o sarcină, o parte din ea rămâne aprinsă. Două lucruri făcute deodată sunt, de fapt, două lucruri făcute mai prost pe rând.",
		mechanism: "Sophie Leroy: după o comutare, scopul vechi nu se stinge instant. Monsell: schimbarea de set are un cost măsurabil. Notificarea nu durează o secundă. Durează cât îi ia prefrontalului să reîncarce regula anterioară. Multitasking-ul media, Ophir, Nass și Wagner, a fost legat de o filtrare mai slabă. Replicările sunt amestecate. Direcția costului nu e.",
		substrate: "Prefrontalul ține un singur set dominant. Cingulatul plătește conflictul la fiecare salt. Nu există un modul de paralelism pentru două judecăți verbale.",
		evidence: "Costurile de switch sunt printre cele mai sigure efecte din cognitiv. Cât de mult dăunează notificarea reală, în muncă reală, variază cu cât de neterminată era sarcina și cu anxietatea celui care sare.",
		signature: "Te întorci la text și recitești aceeași propoziție.",
		recognize: "Dacă ai nevoie de un minut ca să știi din nou ce făceai, secunda de ecran a fost un împrumut cu dobândă.",
		design: "Loturi: mesaje de trei ori pe zi, nu la fiecare vibrație. O sarcină închisă lasă mai puțin reziduu decât una abandonată la mijloc.",
		refuse: "Nu întrerupe munca adâncă a cuiva cu un prompt care putea aștepta un lot.",
		limits: "Unele comutări sunt necesare. Expertiza reduce costul, nu îl șterge. Un studiu vechi de multitasking nu e o sentință despre o generație.",
		tags: [
			"reziduu",
			"switch",
			"multitasking",
			"leroy",
			"notificare",
			"cost"
		],
		related: [
			"control-executiv",
			"conflict-acc",
			"zeigarnik",
			"aparare-feed"
		]
	},
	{
		id: "ruta-periferica",
		domain: "individ",
		node: "pfc",
		title: "Ruta periferică",
		kicker: "Petty & Cacioppo · când nu mai e bandă",
		summary: "Când ești grăbit, speriat sau obosit, nu cântărești argumentul. Cântărești semnele din jur: sursa, mulțimea, furia, frumusețea.",
		mechanism: "Modelul probabilității de elaborare: ruta centrală cere motivație și abilitate ca să examinezi argumentele. Ruta periferică folosește indicii — câți au distribuit, cât de indignat e tonul, dacă pare un expert. Stresul și încărcarea mută oamenii pe periferic fără să le spună. Indignarea e un indiciu periferic excelent: simți că ai înțeles înainte să fi citit.",
		substrate: "Elaborarea centrală consumă prefrontal. Indiciile periferice sunt evaluări rapide de saliență și de normă, ieftine pentru amigdală și pentru citirea socială.",
		evidence: "ELM e unul dintre cadrele cele mai testate în persuasiune. Oamenii procesează central când subiectul îi privește și au timp. Altfel, indiciul câștigă. Nu înseamnă că argumentul bun e inutil. Înseamnă că mediul îi decide șansa.",
		signature: "Știi că e adevărat pentru că toți sunt furioși, nu pentru că ai văzut cifra.",
		recognize: "Dacă poți numi emoția și nu poți numi propoziția, ai mers pe periferic.",
		design: "Dă timp și o singură cifră verificabilă înainte de cor. Scade indiciile de turmă lângă o afirmație care se vrea judecată.",
		refuse: "Nu îngropa un argument slab sub indignare, sub o mulțime și sub o față. Asta e periferic folosit ca să nu existe central.",
		limits: "Unele indicii periferice sunt informate: o instituție serioasă chiar prezice calitatea. Scurtătura nu e mereu eroare.",
		tags: [
			"elm",
			"periferic",
			"elaborare",
			"petty",
			"oboseala",
			"indiciu"
		],
		related: [
			"sisteme-duale",
			"deturnare-amigdala",
			"autoritate",
			"norme-dovada"
		]
	},
	{
		id: "adevar-iluzoriu",
		domain: "individ",
		node: "hip",
		title: "Adevărul prin repetare",
		kicker: "Hasher · fluent înseamnă familiar",
		summary: "O propoziție repetată se simte mai adevărată, chiar când prima dată ai știut că e îndoielnică. Fluenta se deghizează în dovadă.",
		mechanism: "Efectul adevărului iluzoriu: repetiția crește ușurința de procesare, iar ușurința e citită, greșit, ca familiaritate verificată. Funcționează și pentru afirmații pe care omul le-ar putea contrazice, dacă nu e atent în clipa aia. Un feed care reia aceeași teză de cinci ori nu argumentează. Crește fluența.",
		substrate: "Familiaritatea are o semnătură de memorie, distinctă de recuperarea sursei. Hipocampul ține episodul. Dacă sursa cade și fluența rămâne, rămâne senzația de deja știut.",
		evidence: "Hasher, Goldstein și Toppino, 1977, apoi zeci de replicări, inclusiv pe știri false etichetate. Eticheta ajută doar dacă e procesată. Repetiția poate câștiga în fața ei.",
		signature: "A treia oară când o auzi, nu mai simți nevoia de sursă.",
		recognize: "Întreabă: de unde o știu, sau doar de câte ori. Dacă nu găsești prima sursă, ai fluență.",
		design: "Nu repeta o teză ca s-o faci evidentă. Arată-o o dată, cu proba lângă. Pentru apărare: varianta prebunking spune mecanismul înainte de repetiție.",
		refuse: "Nu inunda un public cu aceeași propoziție ca să se simtă cercetată.",
		limits: "Repetiția nu convertește orice. O credință puternică și opusă rezistă. Efectul e pe evaluarea de moment, mai ales la afirmații pe care nu le verifici.",
		tags: [
			"repetitie",
			"fluent",
			"hasher",
			"iluzoriu",
			"familiar",
			"minciuna"
		],
		related: [
			"disponibilitate",
			"influenta-continua",
			"memorie-falsa",
			"inoculare"
		]
	},
	{
		id: "influenta-continua",
		domain: "individ",
		node: "hip",
		title: "Influența care rămâne după corectare",
		kicker: "Informația retrasă nu pleacă",
		summary: "O știre falsă, corectată, continuă să-ți miște judecata. Corectura spune că nu e așa. Modelul din cap încă o folosește.",
		mechanism: "Efectul de influență continuă: odată integrată într-o poveste cauzală, informația nu se șterge prin negație. Creierul preferă o cauză, chiar retrasă, unui gol. Corecturile funcționează mai bine când oferă o cauză alternativă, nu doar un nu e adevărat. De aceea un dezmințit sec pierde în fața poveștii inițiale.",
		substrate: "Memoria episodică poate marca sursa ca falsă în timp ce inferența, deja consolidată, rămâne disponibilă. Cele două nu se actualizează împreună.",
		evidence: "Johnson și Seifert, 1994, și literatura lui Lewandowsky. Corectura imediată și alternativa cauzală reduc efectul. Nu îl anulează mereu. Repetiția corecturii ajută mai puțin decât o poveste de înlocuire.",
		signature: "Știi că s-a dezmințit și tot povestești varianta veche, cu un se zice.",
		recognize: "Dacă corectura ta e doar o negație, povestea inițială a rămas singura cauză din cameră.",
		design: "Înlocuiește cauza, nu o șterge. Spune ce s-a întâmplat de fapt, în aceeași lungime în care a circulat falsul.",
		refuse: "Nu lansa o cauză falsă ca să câștigi ziua, știind că dezmințirea de mâine nu o scoate din modele.",
		limits: "Oamenii motivați să verifice reduc efectul. Nu e o condamnare la minciună permanentă. E o inerție a poveștii.",
		tags: [
			"dezmintire",
			"continua",
			"lewandowsky",
			"sursa",
			"cauza",
			"fals"
		],
		related: [
			"adevar-iluzoriu",
			"memorie-falsa",
			"reconsolidare",
			"transport-narativ"
		]
	},
	{
		id: "heuristica-afect",
		domain: "individ",
		node: "ins",
		title: "Heuristica afectului",
		kicker: "Slovic · întâi senzația, apoi riscul",
		summary: "Dacă ceva îți place sau te îngrozește, cifrele i se supun. Riscul și beneficiul, care în lume merg adesea împreună, în minte se despart după sentiment.",
		mechanism: "Slovic: consultăm un sentiment rezumat și din el deducem faptele. Ce e iubit pare folositor și sigur. Ce e urât pare inutil și periculos. De aceea o tehnologie temută nu poate avea, în același cap, și beneficii, până nu se schimbă afectul. Feed-ul care livrează numai afect livrează și concluzia.",
		substrate: "Insula și amigdala dau valența rapidă. Prefrontalul ventromedial integrează valoarea. Când afectul e puternic, integrarea confirmă, nu corectează.",
		evidence: "Când oamenii sunt puși să judece riscul și beneficiul sub timp, corelația dintre ele devine negativă: mult beneficiu înseamnă puțin risc, împotriva datelor tehnice. Efectul e stabil în decizii de risc.",
		signature: "Cifra care contrazice senzația e citită ca propagandă.",
		recognize: "Notează sentimentul într-un cuvânt înainte de procente. Dacă nu poți trece peste cuvânt, afectul judecă.",
		design: "Separă în timp emoția de decizie. Arată riscul și beneficiul pe același rând, cu sursa, nu în două clipuri opuse.",
		refuse: "Nu stârni întâi dezgustul sau adorația ca să nu mai încapă cifra.",
		limits: "Afectul e și informație. Un pericol real trebuie simțit. Heuristica e eroare când senzația înlocuiește măsura, nu când o însoțește.",
		tags: [
			"afect",
			"slovic",
			"risc",
			"sentiment",
			"dezgust",
			"valoare"
		],
		related: [
			"prospect",
			"deturnare-amigdala",
			"interoceptie",
			"disponibilitate"
		]
	},
	{
		id: "dezvoltare-adolescent",
		domain: "creier",
		node: "pfc",
		title: "Creierul încă sensibil la grup",
		kicker: "Blakemore · adolescența nu e un defect",
		summary: "În adolescență, evaluarea socială cântărește mai greu, iar controlul pe termen lung e încă în construcție. Nu e o lipsă de morală. E o fereastră de sensibilitate.",
		mechanism: "Sarah-Jayne Blakemore și Eveline Crone: regiunile sociale se maturizează într-un ritm altul decât controlul prefrontal. Prezența semenilor crește asumarea de risc mai mult la adolescenți decât la adulți. Like-urile nu creează nevoia de statut. O găsesc la intensitate maximă și o cuantifică. Aceeași fereastră face posibil și învățatul social, nu doar rana.",
		substrate: "Striatumul răspunde puternic la recompensa socială în acești ani. Prefrontalul își rafinează conexiunile mai lent. Nu e un frontal lipsă. E un frontal încă scump de folosit sub presiunea grupului.",
		evidence: "Gardner și Steinberg: riscul crește cu semenii în mașină, mai ales la tineri. Meta-analizele pe ecrane și bunăstare, Orben și Przybylski, găsesc asocieri mici la nivel de populație. Mecanismul de sensibilitate socială e mai sigur decât sentința că telefoanele distrug o generație.",
		signature: "O tăcere a grupului doare mai tare decât o pierdere privată.",
		recognize: "Dacă un adolescent verifică înainte să simtă, mediul a pus un contor pe o sensibilitate normală.",
		design: "Spații fără metrici publice. Norme de grup care premiază și absența, nu doar prezența. Nu predici către un striat care tocmai a primit un like.",
		refuse: "Nu exploata fereastra de statut a unui minor cu metrici, streak-uri și comparație publică.",
		limits: "Adolescenții nu sunt incapabili de judecată. Mulți o folosesc bine. Vârsta nu e o diagnoză și nici o scuză pentru design prădător.",
		tags: [
			"adolescent",
			"blakemore",
			"semeni",
			"statut",
			"risc",
			"minor"
		],
		related: [
			"control-executiv",
			"sociometru",
			"comparatie-sociala",
			"identitate-sociala"
		]
	},
	{
		id: "somn-deplasare",
		domain: "creier",
		node: "hpa",
		title: "Somnul e împins, nu doar luminat",
		kicker: "Deplasare · lumina albastră e supra-vândută",
		summary: "Telefonul strică somnul mai ales pentru că fură ora și ține arousal-ul, nu pentru că un pixel albastru îți oprește melatonina ca într-o reclamă.",
		mechanism: "Două căi, de puteri diferite. Lumina seara poate deplasa ceasul, dar doza unui ecran obișnuit e mică față de luminile camerei și față de soarele de dimineață. Calea mare e deplasarea: încă un episod în locul somnului, plus arousal din conflict, joc sau mesaj. Axa de stres nu coboară la comandă când închizi ecranul. Prefrontalul de a doua zi plătește datoria, și controlul slab de a doua zi redeschide telefonul.",
		substrate: "Nucleul suprachiasmatic pentru ceas. HPA și noradrenalina pentru starea de veghe. Somnul cu unde lente consolidează. Tăierea lui subțiază a doua zi exact controlul de care ai nevoie ca să nu tai din nou somnul.",
		evidence: "Recenzii recente găsesc efecte mici ale luminii albastre de ecran asupra melatoninei, și efecte mai clare ale folosirii târzii asupra duratei și ale stării de dinaintea somnului. Nu vinde ochelari galbeni ca soluție principală.",
		signature: "Promiți că asta e ultima și ora se mută de două ori.",
		recognize: "Dacă problema e ora, nu nuanța, filtrul de culoare e un ritual, nu o intervenție.",
		design: "Un încărcător în afara patului și o oră de oprire a feed-ului. Lumina de dimineață bate filtrul de noapte.",
		refuse: "Nu proiecta autoplay după ora la care omul a spus că doarme.",
		limits: "Unii au insomnie fără ecran. Un telefon poate fi și unealta unui om de noapte. Mecanismul nu acoperă toate veghile.",
		tags: [
			"somn",
			"albastru",
			"melatonina",
			"deplasare",
			"noapte",
			"autoplay"
		],
		related: [
			"axa-stres",
			"control-executiv",
			"scroll-infinit",
			"plictiseala"
		]
	},
	{
		id: "verificare-siguranta",
		domain: "individ",
		node: "acc",
		title: "Verificarea ca liniștire",
		kicker: "Comportament de siguranță · anxietatea învață",
		summary: "Gestul care îți taie anxietatea pe loc o învață că fără gest nu erai în siguranță. Verificarea e tratament de o secundă și antrenament de un an.",
		mechanism: "În modelele de anxietate, comportamentul de siguranță previne catastrofa temută și astfel nu lași catastrofa să fie infirmată. Verificarea mesajului, a like-ului, a știrii îngrozitoare reduce tensiunea. Creierul înregistrează: tensiunea a trecut pentru că am verificat. Data viitoare, pragul e mai jos. Este aceeași logică ca la reassurance seeking, nu o voință slabă.",
		substrate: "Cingulatul ține conflictul deschis până la gest. Închiderea lui e întărire negativă: nu primești un premiu, scapi de o stare. Scăparea se învață la fel de bine.",
		evidence: "Salkovskis pe comportamente de siguranță în anxietate. Experimentele în care siguranța e blocată arată că anxietatea urcă scurt și apoi coboară dacă nu apare catastrofa. Fără acest test, bucla rămâne.",
		signature: "Te liniștești trei minute, apoi nu mai știi dacă ai verificat bine.",
		recognize: "Dacă funcția gestului e să stingă o senzație, nu să îndeplinească o sarcină, e siguranță.",
		design: "Amână verificarea cu o fereastră fixă. Lasă anxietatea să coboare fără gest, o dată, ca să învețe cealaltă lecție.",
		refuse: "Nu trimite alarme ca să creezi o tensiune pe care doar produsul tău o poate închide.",
		limits: "Unele verificări sunt justificate: un copil, o gardă, o știre care chiar schimbă ziua. Criteriul e catastrofa, nu obiceiul.",
		tags: [
			"siguranta",
			"anxietate",
			"verificare",
			"linistire",
			"salkovskis",
			"bucla"
		],
		related: [
			"incertitudine-mesaj",
			"axa-stres",
			"zeigarnik",
			"conflict-acc"
		]
	}
];
var part6 = [
	{
		id: "sociometru",
		domain: "masa",
		node: "str",
		title: "Sociometrul",
		kicker: "Leary · apartenența măsurată",
		summary: "Oamenii urmăresc cât de acceptați sunt, ca pe un instrument de supraviețuire. Like-ul nu inventează nevoia. O transformă într-o cifră publică.",
		mechanism: "Mark Leary: stima de sine funcționează ca un sociometru, un indicator al apartenenței, nu ca un trofeu interior. În grupurile mici, semnalul era rar și grosier. O platformă îl dă continuu, comparabil și vizibil și altora. Cuantificarea schimbă ținta: nu mai cauți să fii în regulă cu ai tăi, cauți să urci un contor. Contorul poate fi manipulat fără ca apartenența reală să se schimbe.",
		substrate: "Recompensa socială recrutează striatumul, inclusiv la vedere de fețe aprobatoare. Durerea socială împărțește circuite cu durerea fizică în insulă și cingulat dorsal, fără să fie aceeași durere.",
		evidence: "Teoria sociometrului prezice că respingerea coboară starea și că oamenii își reglează comportamentul ca să recupereze apartenența. Experimentele de excludere, Williams, o arată acut. Cât din like-ul zilnic mișcă stima pe termen lung e mai mic decât spune panica populară.",
		signature: "O postare fără cifră pare nepublicată, chiar dacă oamenii potriviți au văzut-o.",
		recognize: "Dacă valoarea zilei urmărește un număr, sociometrul a fost externalizat.",
		design: "Aprecieri invizibile autorului, sau deloc. Feedback de la oameni cu nume, nu de la un contor. Apartenența reală nu are nevoie de clasament.",
		refuse: "Nu vinde unui om propria acceptare la bucată.",
		limits: "Nu orice metrică e umilitoare. Unele comunități folosesc numerele ca pe un joc explicit. Rana începe când numărul înlocuiește relația și omul nu a consimțit la joc.",
		tags: [
			"like",
			"sociometru",
			"leary",
			"apartenenta",
			"validare",
			"statut",
			"follower"
		],
		related: [
			"identitate-sociala",
			"dezvoltare-adolescent",
			"comparatie-sociala",
			"goodhart"
		]
	},
	{
		id: "comparatie-sociala",
		domain: "individ",
		node: "dmn",
		title: "Comparația de sus în jos",
		kicker: "Festinger · highlight-ul altuia, ziua ta",
		summary: "Ne situăm uitându-ne la alții. Un feed de vârfuri face ca viața medie a tuturor să pară un eșec privat.",
		mechanism: "Festinger, 1954: în lipsa unei măsuri obiective, comparația socială e instrumentul. În sus, către cineva mai bine, poate motiva sau poate coborî starea, după cât de departe e ținta și cât de controlabil pare golul. Feed-ul nu arată media. Arată vârful selectat, filtrat, postat. Te compari cu un coș de maxime, nu cu un om.",
		substrate: "Rețeaua implicită simulează sinele în raport cu celălalt. Insula marchează inferioritatea ca senzație, nu doar ca idee. Nu e un centru al invidiei.",
		evidence: "Meta-analizele leagă comparația de sus de pe rețele de o stare mai proastă, cu efecte mici spre moderate. Orben și Przybylski: asocierea timp-ecran cu bunăstarea adolescenților e mică la scară de populație. Mecanismul local poate fi ascuțit fără ca telefonul să explice depresia unei generații.",
		signature: "După zece minute de vieți străine, ziua ta, neschimbată, pare mai săracă.",
		recognize: "Dacă starea ți s-a mișcat fără să se fi întâmplat nimic în viața ta, comparația a lucrat.",
		design: "Arată și restul, nu doar vârful. Sau nu arăta deloc viețile altora ca pe un clasament. Pentru tine: o întrebare după feed — ce s-a schimbat, de fapt, în camera asta?",
		refuse: "Nu construi un raft de vârfuri și să-l numești comunitate.",
		limits: "Comparația în jos și cea cu oameni apropiați poate și ajuta. Nu orice tristețe după internet e acest mecanism.",
		tags: [
			"comparatie",
			"festinger",
			"invidie",
			"highlight",
			"insta",
			"bine"
		],
		related: [
			"sociometru",
			"dismorfie-filtru",
			"sine-narativ",
			"disponibilitate"
		]
	},
	{
		id: "dismorfie-filtru",
		domain: "individ",
		node: "ins",
		title: "Fața filtrată ca standard",
		kicker: "Higgins · discrepanța dintre sinele real și cel editat",
		summary: "Când versiunea editată devine referința, fața reală pare defectul. Nu e un diagnostic numit Snapchat. E o discrepanță de sine cu o oglindă mincinoasă.",
		mechanism: "Higgins: golul dintre sinele actual și cel ideal produce rușine sau dezamăgire, după a cui e standardul. Un filtru mută idealul în afara biologiei, apoi camera frontală îl pune lângă original de o sută de ori pe zi. Rajanala și colegii, 2018, au descris pacienți care cereau chirurgie ca să semene cu selfie-ul filtrat. Asta e o serie clinică, nu o epidemie măsurată.",
		substrate: "Recunoașterea feței proprii e specială. Insula și cingulatul răspund la discrepanța dintre ce simți că ești și ce vezi. Nu există un centru al dismorfiei de filtru.",
		evidence: "Tulburarea dismorfică corporală e o entitate reală, rară față de nemulțumirea obișnuită. Filtrele pot alimenta comparația. Nu creează, singure, o boală la cine nu avea vulnerabilitate. Studiile sunt încă tinere și multe sunt transversale.",
		signature: "Fotografia nefiltrată pare o defecțiune a camerei, nu o față.",
		recognize: "Dacă nu poți posta originalul fără o senzație de expunere, standardul s-a mutat în filtru.",
		design: "Oglinzi fără corecție în fluxul implicit. Niciun produs pentru minori care apropie fața de un ideal statistic.",
		refuse: "Nu vinde un ideal deformat și apoi chirurgia sau filtrul care îl promite.",
		limits: "Joaca cu imaginea nu e boală. Termenul Snapchat dysmorphia e jurnalistic. Nu îl trata ca pe un cod medical.",
		tags: [
			"filtru",
			"snapchat",
			"dismorfie",
			"selfie",
			"higgins",
			"fata",
			"rușine"
		],
		related: [
			"comparatie-sociala",
			"sine-narativ",
			"dezvoltare-adolescent",
			"sociometru"
		]
	},
	{
		id: "fomo",
		domain: "individ",
		node: "amy",
		title: "Frica de a rămâne pe dinafară",
		kicker: "Przybylski · absența ca amenințare",
		summary: "FOMO este teama că alții trăiesc ceva important fără tine și că vei regreta absența. Feed-ul face absența vizibilă în fiecare minut.",
		mechanism: "Przybylski, 2013: FOMO stă pe nevoia de relație nemulțumită și pe teama de regret. Nu e doar curiozitate. Este o evaluare că a nu ști echivalează cu a pierde apartenența. Vizualizarea continuă a altora ține amenințarea activă, așa că deconectarea nu se simte ca odihnă, ci ca risc. Se leagă de verificare, nu pentru că știrea e bună, ci pentru că tăcerea e interpretată ca pierdere.",
		substrate: "Amigdala tratează excluderea posibilă ca saliență. Striatumul răspunde la șansa de a nu rata. Nu e un modul FOMO.",
		evidence: "Scala lui Przybylski se leagă de folosirea mai mare a rețelelor și de o stare mai proastă. Direcția cauzală e în ambele sensuri: FOMO duce la scroll, scroll-ul oferă și mai multe ocazii de a te simți exclus.",
		signature: "Pui telefonul jos și îl iei imediat, nu din dor, din teama că s-a întâmplat ceva.",
		recognize: "Dacă întrebarea din minte e ce pierd, nu ce vreau, e FOMO.",
		design: "Rezumate alese, nu flux viu. Grupuri în care absența e normală și recuperabilă. Arată că evenimentul rămâne povestibil și mâine.",
		refuse: "Nu notifica pe cineva că prietenii lui sunt undeva fără el, ca să-l aduci înapoi în aplicație.",
		limits: "Uneori chiar ratezi ceva relevant. Frica e adaptativă la doză mică. Devine buclă când verificarea nu mai poate, structural, să o satureze.",
		tags: [
			"fomo",
			"przybylski",
			"exclus",
			"rata",
			"absenta",
			"regret"
		],
		related: [
			"sociometru",
			"aversiune-pierdere",
			"verificare-siguranta",
			"comparatie-sociala"
		]
	},
	{
		id: "negativitate",
		domain: "masa",
		node: "amy",
		title: "Negativitatea ca magnet",
		kicker: "Baumeister · răul trage mai tare",
		summary: "Amenințarea, furia și pierderea captează atenția mai puternic decât vestea bună de aceeași mărime. Un clasament al atenției va urca conflictul, chiar fără o conspirație.",
		mechanism: "Biasul de negativitate: evenimentele negative sunt procesate mai adânc, ținute mai bine și cântărite mai greu. Rozin și Royzman, Baumeister. Într-un sistem care optimizează timpul de privire, furia și frica sunt combustibil eficient. Brady și colegii au arătat că cuvintele moral-emoționale cresc difuzarea. Algoritmul nu trebuie să iubească ura. Trebuie doar să măsoare oprirea degetului.",
		substrate: "Detectarea de amenințare e ieftină și veche: amigdală, saliență, orientare a privirii. Veștile bune nu au același sistem de alarmă. De aceea echilibrul nu se face de la sine.",
		evidence: "Brady și colab., PNAS, 2017, n = 563.312, IRR = 1,19: circa 19% în plus la retweet pentru fiecare cuvânt moral-emoțional, mai ales în interiorul taberei. Negativitatea în judecată și memorie e replicată. Nu rezultă că oamenii și-au pierdut calmul. Rezultă că meniul e înclinat.",
		signature: "Din douăzeci de titluri, mâna alege pe cel care acuză.",
		recognize: "Dacă după un feed poți numi trei dușmani și nici o cifră, negativitatea a ocupat banda.",
		design: "Separă urgența reală de tonul urgent. Un clasament care nu premiază timpul de indignare. Pentru tine: o regulă de deschidere — titlul fără verb de acuzare, întâi.",
		refuse: "Nu scrie ca să doară doar ca să oprești degetul.",
		limits: "Jurnalismul de amenințare există pentru că amenințările există. Biasul nu spune să ignori răul. Spune că senzația de cât de mult rău e nu e o măsură.",
		tags: [
			"negativ",
			"furie",
			"frica",
			"baumeister",
			"brady",
			"stire",
			"outrage"
		],
		related: [
			"deturnare-amigdala",
			"disponibilitate",
			"grandstanding",
			"heuristica-afect"
		]
	},
	{
		id: "camera-ecou",
		domain: "masa",
		node: "pfc",
		title: "Camera de ecou, cu măsura ei",
		kicker: "Expunere selectivă · nu o bulă ermetică",
		summary: "Oamenii preferă ce le confirmă credința. Platformele o servesc mai ușor. Bula perfect închisă e însă mai rară decât spune metafora.",
		mechanism: "Biasul de confirmare alege proba. Expunerea selectivă alege sursa. Personalizarea face alegerea și mai ieftină. Pariser a numit asta filter bubble. Măsurătorile lui Guess, Nyhan și alții au găsit mai multă expunere încrucișată decât sugerează metafora, mai ales la știri, și homofilie mai tare în unele rețele sociale. Identitatea, nu doar algoritmul, face ca proba potrivnică să fie citită ca atac.",
		substrate: "Conflictul dintre fapt și tabără se vede în cingulat. Actualizarea e scumpă când credința e insignă. Algoritmul nu creează insigna. O hrănește dacă insigna prezice click-ul.",
		evidence: "Wason și Lord rămân pentru confirmare. Studiile de trace-uri digitale temperează teza bulei totale. Ambele pot fi adevărate: oamenii văd și tabăra cealaltă, și o resping mai tare. Asta e polarizare, nu ignoranță pură.",
		signature: "Ai văzut opinia opusă și ai ieșit mai sigur pe a ta.",
		recognize: "Dacă sursele dintr-o săptămână au aceeași concluzie și același dușman, meniul e selectat, chiar dacă mai există o lume în afară.",
		design: "O doză de opus cu oțel, nu cu paie: cel mai bun argument al celeilalte părți, nu caricatura. Algoritmi care nu optimizează doar timpul petrecut în acord.",
		refuse: "Nu livra doar confirmarea și spune că utilizatorul a ales liber dintre lucruri deja triate.",
		limits: "Unele consensuri sunt corecte. A căuta opusul la nesfârșit e și el un viciu. Camera de ecou e o înclinație, nu o închisoare sigură.",
		tags: [
			"ecou",
			"bula",
			"filtru",
			"confirmare",
			"pariser",
			"nyhan",
			"polarizare"
		],
		related: [
			"confirmare",
			"ratiune-identitara",
			"meniu-algoritmic",
			"adevar-iluzoriu"
		]
	},
	{
		id: "meniu-algoritmic",
		domain: "strategie",
		node: "pfc",
		title: "Meniul este deja alegerea",
		kicker: "Arhitectură · liberul arbitru simțit",
		summary: "Click-ul se simte liber pentru că degetul e al tău. Lista pe care a apărut click-ul nu e a ta. Autoria gestului nu e autoria meniului.",
		mechanism: "Thaler și Sunstein: cine compune opțiunile compune și distribuția alegerilor, fără să interzică nimic. Un clasament, o implicită, o omisiune sunt alegeri ale arhitectului. Senzația de descoperire personală e reală și incompletă. Experimentele Libet nu dovedesc că liberul arbitru nu există. Dovedesc, în cel mai bun caz, că pregătirea motorie precedă relatarea conștientă a unei mișcări banale. Nu le folosi ca filosofie de produs.",
		substrate: "Sensul de agent vine din potrivirea dintre intenție și efect, nu din faptul că meniul era neutru. Prefrontalul poate aproba o opțiune și rata că setul era înclinat.",
		evidence: "Efectele de opțiune implicită și de ordine sunt printre cele mai replicabile din decizie. Cât de mult un feed anume mută opinii, față de predispoziții, e mai mic și mai contestat decât afirmă atât apologeții, cât și panica.",
		signature: "Spui că ai ales tu, dar nu poți numi trei alternative pe care nu le-ai văzut.",
		recognize: "Întreabă ce lipsește din raft, nu doar ce ai luat.",
		design: "Arată criteriul de ordine. Oferă o ieșire către cronologie sau către surse alese de om. Un meniu cinstit poate fi și el proiectat. Diferența e că omul poate vedea mâna arhitectului.",
		refuse: "Nu numi descoperire o listă din care ai scos dinainte ce nu-ți convenea.",
		limits: "Orice mediu are un meniu. Fără unul nu există alegere, există haos. Problema nu e că există arhitectură. E că e ascunsă și optimizată împotriva interesului celui care alege.",
		tags: [
			"meniu",
			"algoritm",
			"arbitru",
			"liber",
			"implicit",
			"thaler",
			"libet"
		],
		related: [
			"arhitectura-alegerii",
			"camera-ecou",
			"frictiune",
			"ruta-periferica"
		]
	},
	{
		id: "intermitenta-sociala",
		domain: "individ",
		node: "str",
		title: "Căldura care vine rar",
		kicker: "Răspuns variabil · legătura nu e traumă din oficiu",
		summary: "O prezență caldă, imprevizibilă, leagă mai tare decât una stabilă. Mecanismul e de întărire. Eticheta de traumă cere mai mult decât un mesaj întârziat.",
		mechanism: "În atașament, răspunsul inconsecvent al figurii importante e asociat cu preocupare și cu strategie anxioasă. În condiționare, întărirea intermitentă rezistă la extincție. Puse împreună, explică de ce un om care apare și dispare ocupă mai multă minte decât unul previzibil. Trauma bonding adaugă frică, izolare și dependență de cel care și rănește, și alină. Fără acest cuplu, ai intermitență, nu un diagnostic de abuz.",
		substrate: "Aceeași eroare de predicție care marchează surpriza socială. Sistemele de atașament nu sunt un alt creier. Sunt aceleași circuite, cu miză mare.",
		evidence: "Atașamentul anxios și programele variabile sunt literaturi solide, separate. Puntea dintre ele și notificări este o analogie folositoare, nu un studiu care să fi pus semnul egal.",
		signature: "Gândul se întoarce la cine răspunde rar, nu la cine răspunde bine.",
		recognize: "Dacă intensitatea urmărește raritatea, nu bunătatea, programul lucrează.",
		design: "În produse: nu juca disponibilitatea. În viață: consecvența este mai puțin cinematografică și mai puțin captivantă. Asta e o virtute, nu o pierdere.",
		refuse: "Nu dispărea ca tehnică de farmec. Nu spune unei persoane că neliniștea ei e chimie rară.",
		limits: "Oamenii ocupați nu sunt abuzatori. Raritatea poate fi și dor real. Mecanismul spune cum se amplifică preocuparea, nu cine e vinovat.",
		tags: [
			"intermitent",
			"trauma",
			"bonding",
			"raspuns",
			"caldura",
			"disparitie"
		],
		related: [
			"incertitudine-mesaj",
			"atasament",
			"recompensa-variabila",
			"conditionare-operanta"
		]
	},
	{
		id: "scroll-infinit",
		domain: "strategie",
		node: "str",
		title: "Fluxul fără fund",
		kicker: "Niciun criteriu de oprire",
		summary: "Un ziar se termină. Un flux infinit nu are ultima pagină, deci nu are momentul în care oprirea e comportamentul normal.",
		mechanism: "Oamenii se opresc la margini: capitol, farfurie goală, stație. Infinite scroll și autoplay șterg marginea. Următoarea unitate e deja încărcată, așa că inerția bate decizia. Peak-end, care face ca finalul să cântărească în amintire, nu are unde se prinde. Fiecare unitate e și o recompensă variabilă posibilă. Fără margine, programul nu intră în extincție pentru că nu există un după.",
		substrate: "Oprirea e un act de control prefrontal. Continuarea e implicitul striatal. Când implicitul e deja încărcat, controlul trebuie să învingă de fiecare dată, nu o dată pe zi.",
		evidence: "Studiile de interfață arată că fluxul continuu crește timpul față de paginare. Nu arată că orice minut în plus e rău. Arată că marginea era o decizie și a fost scoasă.",
		signature: "Voiai un minut și ai ieșit fără să știi când s-a terminat intenția.",
		recognize: "Dacă nu poți spune care ar fi fost ultima piesă, marginea a fost ștearsă.",
		design: "Paginare, un capăt vizibil, autoplay oprit implicit. O margine este un respect, nu o fricțiune ostilă.",
		refuse: "Nu încărca următorul înainte ca omul să fi cerut. Nu numi timp liber ceva din care nu există ieșire naturală.",
		limits: "Unii vor flux continuu și îl folosesc ca pe un radio. Implicitul e problema, nu existența opțiunii.",
		tags: [
			"scroll",
			"autoplay",
			"infinit",
			"oprire",
			"feed",
			"margine"
		],
		related: [
			"recompensa-variabila",
			"frictiune",
			"somn-deplasare",
			"modelul-fogg"
		]
	},
	{
		id: "streak",
		domain: "strategie",
		node: "str",
		title: "Șirul care nu trebuie rupt",
		kicker: "Pierdere de serie · progres înzestrat",
		summary: "Un streak transformă o absență neutră într-o pierdere. Continui nu pentru ziua de azi, ci ca să nu ucizi zilele deja numărate.",
		mechanism: "Aversiunea la pierdere face ca ruperea unui șir să doară mai tare decât bucuria de a-l ține. Nunes și Drèze, endowed progress: un progres deja început, chiar artificial, cere completare. Aplicația îți dă o serie, apoi te amenință cu moartea ei. Motivația migrează de la activitate la apărarea numărului. Când numărul moare, mulți abandonează și activitatea, pentru că identitatea era seria.",
		substrate: "Striatumul ține anticiparea pierderii. Cingulatul semnalează conflictul în seara în care nu vrei, dar seria ar muri. Nu e loialitate. E contabilitate emoțională.",
		evidence: "Pierderea e mai grea decât câștigul simetric în zeci de paradigme. Efectul de progres înzestrat e replicat în loialitate comercială. Cât de mult un streak de aplicație schimbă obiceiul real, față de deschiderea goală, e mai puțin studiat.",
		signature: "Deschizi seara târziu doar ca să nu se stingă flacăra, fără să faci lucrul.",
		recognize: "Dacă gestul de azi nu are nici o valoare fără numărul de ieri, numărul te are pe tine.",
		design: "Serii private, iertare automată, o absență care nu șterge. Progresul cinstit se măsoară în lucru, nu în zile de deschidere.",
		refuse: "Nu amenința un minor cu moartea unei mascote ca să deschidă aplicația.",
		limits: "Unele serii ajută la început, ca un schelet. Devine captură când costul ruperii depășește valoarea zilei.",
		tags: [
			"streak",
			"serie",
			"flacara",
			"pierdere",
			"progres",
			"loialitate"
		],
		related: [
			"aversiune-pierdere",
			"goodhart",
			"angajament-prealabil",
			"disonanta"
		]
	},
	{
		id: "reactanta",
		domain: "individ",
		node: "pfc",
		title: "Reactanța",
		kicker: "Brehm · interdicția face pofta",
		summary: "Când o libertate pare luată, crește dorința pentru exact lucrul interzis. O blocare brutală poate întări comportamentul pe care voia să-l oprească.",
		mechanism: "Jack Brehm: oamenii reacționează la amenințarea unei libertăți prin a o reafirma. Mesajul tu nu ai voie urcă atractivitatea opțiunii și scade simpatia pentru sursa interdicției. De aceea predica și blocajul total, fără o libertate de înlocuit, produc ocolire, nu convingere. Frictiunea mică, aleasă de om, nu declanșează același reflex. Impunerea din afară, da.",
		substrate: "Conflictul dintre normă externă și agent este o temă prefrontală și de insulă: furie, nu doar dorință. Nu e un centru al rebeliunii.",
		evidence: "Reactanța e replicată în sănătate și în persuasiune. Efectele sunt mai mari când libertatea era importantă și tonul e controlling. Nu orice limită produce reactanță. Limitele explicate și alese de om produc mai puțină.",
		signature: "După o interdicție, gândul la lucrul interzis e mai des decât înainte.",
		recognize: "Dacă motivația de acum este să nu ți se spună ție, ai părăsit scopul inițial.",
		design: "Oferă controlul: ore alese de om, nu un lacăt străin. Explică limita. Lasă o libertate vizibilă lângă restricție.",
		refuse: "Nu interzice ca să creezi dorință. Nu folosi reactanța ca pe un condiment de marketing.",
		limits: "Copiii și unele dependențe au nevoie de limite care nu sunt negociate în clipa impulsului. Reactanța nu anulează regula. Spune cum să n-o transformi într-un magnet.",
		tags: [
			"reactanta",
			"brehm",
			"interdictie",
			"libertate",
			"rebeliune",
			"blocare"
		],
		related: [
			"frictiune",
			"aparare-feed",
			"disonanta",
			"control-executiv"
		]
	},
	{
		id: "dezinhibitie",
		domain: "masa",
		node: "pfc",
		title: "Dezinhibiția online",
		kicker: "Suler · ecranul slăbește frâna socială",
		summary: "Oamenii spun și fac online ce n-ar spune în cameră. Nu pentru că au devenit alții. Pentru că indiciile care țin frâna sunt scoase.",
		mechanism: "John Suler a descris șase contribuții: anonimatul, invizibilitatea, asincronia, solipsismul de a-l vedea pe celălalt ca pe un text, disocierea actului de viața reală și minimizarea autorității. Fără față, fără pauză, fără consecință imediată, norma socială nu are de ce să se agațe. Efectul benign există: oameni timizi se destăinuie. Efectul toxic e același mecanism cu altă sarcină.",
		substrate: "Inhibiția socială e un control prefrontal hrănit de semnale de față și de rang. Fără ele, răspunsul dominant — furie, glumă crudă, confesiune — trece mai ușor.",
		evidence: "Cadrul lui Suler e descriptiv, nu un experiment unic. Studiile de anonimat și de deindividualizare îl susțin parțial. Nu orice comentariu dur e dezinhibiție. Uneori e chiar părerea omului, spusă și în stradă.",
		signature: "Tonul din comentariu nu încape în vocea lui de la masă.",
		recognize: "Dacă n-ai spune propoziția cu numele tău, în față, ecranul îți ține loc de curaj fals.",
		design: "Nume reale acolo unde consecința contează. Pauză înainte de trimitere. Fețe, nu doar mânere, în conflicte.",
		refuse: "Nu construi anonimatul ca armă și apoi te mira de cruzime.",
		limits: "Anonimatul protejează și pe cei vulnerabili. Scoaterea lui nu e mereu etică. Mecanismul cere context, nu o regulă unică.",
		tags: [
			"suler",
			"anonim",
			"comentariu",
			"cruzime",
			"ecran",
			"inhib"
		],
		related: [
			"deindividualizare",
			"grandstanding",
			"norme-dovada",
			"control-executiv"
		]
	},
	{
		id: "parasocial",
		domain: "masa",
		node: "dmn",
		title: "Relația parasocială",
		kicker: "Horton & Wohl · intimitate într-un singur sens",
		summary: "Poți cunoaște vocea, fața și ziua cuiva care nu te cunoaște. Creierul social tratează expunerea repetată ca pe o relație. Celălalt capăt nu există.",
		mechanism: "Horton și Wohl, 1956: mass-media creează o iluzie de conversație față în față. Repetiția, privirea în cameră și detaliul intim cresc familiaritatea. Familiaritatea e citită ca apropiere. Platformele au scurtat distanța: răspunsul ocazional al creatorului întărește intermitent iluzia. Durerea la dispariția lui e reală, deși relația era asimetrică.",
		substrate: "Rețelele de citire a feței și a intenției răspund la o față de pe ecran. Nu disting perfect între prezență și înregistrare. DMN simulează o relație cu materialul pe care îl are.",
		evidence: "Literatura parasocială e amplă, de la televiziune la influenceri. Asociată cu atașament și, la doză mare, cu singurătate, în ambele sensuri cauzale. Nu e, prin ea însăși, patologie.",
		signature: "Doliu sau gelozie pentru cineva care nu ți-ar recunoaște fața.",
		recognize: "Dacă timpul emoțional se duce către oameni care nu pot veni la tine la nevoie, portofoliul de relații e înclinat.",
		design: "Spune asimetria. Nu simula intimitate reciprocă cu un automat sau cu o echipă care semnează în numele unei fețe.",
		refuse: "Nu fabrica o prietenie ca să vinzi. Mai ales nu unui minor.",
		limits: "Admirația și ucenicia față de un autor sunt vechi și pot fi sănătoase. Parasocialul e problemă când înlocuiește relațiile în care poți fi văzut și tu.",
		tags: [
			"parasocial",
			"influencer",
			"intimitate",
			"horton",
			"fan",
			"creator"
		],
		related: [
			"comparatie-sociala",
			"intermitenta-sociala",
			"sine-narativ",
			"transport-narativ"
		]
	},
	{
		id: "grandstanding",
		domain: "masa",
		node: "str",
		title: "Grandstanding moral",
		kicker: "Tosi & Warmke · indignarea ca statut",
		summary: "O parte din furia publică nu caută dreptatea. Caută să fie văzută ca dreaptă. Publicul transformă morala într-o licitație de puritate.",
		mechanism: "Tosi și Warmke: grandstanding-ul folosește vorbirea morală ca să urce statutul în ochii unui public. Într-o licitație, poziția trebuie să fie mai tare decât a precedentului, altfel nu se vede. Asta împinge discursul către extreme, pedepsește nuanța și transformă rușinea altuia în monedă. Indignarea e ieftin de produs și scump de contestat, pentru că opoziția pare imoralitate.",
		substrate: "Statutul social e recompensă striatală. Amenințarea morală e saliență de amigdală. Împreună: furie care se simte ca virtute și se întărește ca aprobare.",
		evidence: "Scala de grandstanding prezice conflicte publice și o nevoie de recunoaștere morală. Nu spune că orice protest e vanitate. Spune că mediul cu aplauze vizibile selectează varianta de statut a moralei.",
		signature: "Poziția se înăsprește exact când e publică, nu când e doar adevărată.",
		recognize: "Dacă ai pierde interesul pentru temă în clipa în care nimeni nu te vede susținând-o, miza era statutul.",
		design: "Deliberare fără contor de aplauze. Laudă acțiunea făcută în privat, nu formularea cea mai tare.",
		refuse: "Nu urca oamenii pe o scară de puritate ca să țină o audiență. Nu rușina ca să vinzi bilete la rușine.",
		limits: "Mânia morală poate fi justă și necesară. Testul nu e intensitatea. E dacă ar rămâne în picioare fără spectatori.",
		tags: [
			"grandstanding",
			"indignare",
			"statut",
			"puritate",
			"tosi",
			"moral"
		],
		related: [
			"deturnare-amigdala",
			"negativitate",
			"fundamente-morale",
			"sociometru"
		]
	},
	{
		id: "contagiune-experiment",
		domain: "masa",
		node: "ins",
		title: "Contagiunea emoțională din feed",
		kicker: "Kramer 2014 · efect mic, problemă mare de consimțământ",
		summary: "Emoția din flux se ia, puțin. Experimentul Facebook a arătat un efect mic și a arătat, mai ales, că un feed poate fi înclinat fără ca oamenii să știe.",
		mechanism: "Contagiunea emoțională înseamnă că expresia afectivă a altora îți schimbă starea, fără o conversație. Kramer, Guillory și Hancock au filtrat, pentru sute de mii de oameni, postările pozitive sau negative. Cei cu mai puțin pozitiv au postat puțin mai negativ, și invers. Efectul pe persoană a fost mic. Faptul că meniul emoțional e un buton, nu.",
		substrate: "Imitația afectivă și insula. Nu e hipnoză. E aliniere mică, repetată, a tonului propriu la tonul mediului.",
		evidence: "Kramer, Guillory și Hancock, PNAS, 2014, N = 689.003. d până la 0,001. Când pozitivul a fost tăiat, cuvintele pozitive au scăzut cu circa o zecime de punct. Direcția există. Mărimea, pe persoană, nu se simte. Consimțământul a lipsit.",
		signature: "Ieși dintr-un flux furios furios, fără să ți se fi întâmplat nimic.",
		recognize: "Dacă starea ta urmărește tonul, nu faptele zilei, ai importat afect.",
		design: "Nu optimiza pentru o emoție. Dacă un experiment schimbă ce văd oamenii, spune-le înainte, nu în termeni de serviciu.",
		refuse: "Nu coborî sau urca starea unei mulțimi ca să măsori, sau ca să vinzi.",
		limits: "Efectul individual a fost mic. Oamenii nu sunt bureți. Lecția etică e mai tare decât lecția de mărime.",
		tags: [
			"kramer",
			"facebook",
			"contagiune",
			"experiment",
			"ton",
			"consimtamant"
		],
		related: [
			"contagiune",
			"negativitate",
			"meniu-algoritmic",
			"heuristica-afect"
		]
	},
	{
		id: "phubbing",
		domain: "individ",
		node: "ins",
		title: "Telefonul între doi oameni",
		kicker: "Technoference · prezența tăiată",
		summary: "Când telefonul intră într-o conversație, celălalt înregistrează o micro-excludere. Nu e sensibilitate. Este un semnal vechi: nu ești prioritar.",
		mechanism: "McDaniel a numit technoference întreruperea relației de către tehnologie. Phubbing, phone plus snubbing, este cazul în care privirea pleacă la ecran. Partenerul îl citește ca pe o scădere a apartenenței, exact pe sociometru. Chiar telefonul cu fața în jos, prin simpla disponibilitate, împarte atenția. Conflictul nu vine din gelozie pe aparat. Vine din semnalul de rang: ce e pe ecran a câștigat în fața omului din cameră.",
		substrate: "Excluderea socială aprinde cingulatul dorsal și insula. Nu e nevoie de o ceartă. Ajunge secunda în care privirea nu se întoarce.",
		evidence: "Experimente de conversație cu telefonul prezent găsesc o calitate percepută mai mică a interacțiunii, inclusiv la necunoscuți. Efectele din cupluri sunt corelaționale și în ambele sensuri: relațiile deja tensionate folosesc și mai mult telefonul.",
		signature: "Vorbești și vezi că răspunsul lui așteaptă un ecran, nu sfârșitul frazei tale.",
		recognize: "Dacă nu poți lăsa aparatul într-o altă cameră pe durata unei cine, prezența e deja împărțită implicit.",
		design: "Un loc la masă fără telefoane, ca regulă a camerei, nu ca reproș de moment. Reproșul de moment declanșează reactanță.",
		refuse: "Nu proiecta notificări care să câștige în fața unei fețe prezente.",
		limits: "Unele mesaje sunt o grijă reală. Mecanismul nu cere izolare. Cere ca implicitul să fie omul din cameră, nu fluxul.",
		tags: [
			"phubbing",
			"technoference",
			"mcdaniel",
			"cuplu",
			"prezenta",
			"masa"
		],
		related: [
			"sociometru",
			"reziduu-atentie",
			"fomo",
			"reactanta"
		]
	},
	{
		id: "tipare-intunecate",
		domain: "strategie",
		node: "pfc",
		title: "Tipare care se văd doar la ieșire",
		kicker: "Brignull · consimțământul desenat greșit",
		summary: "Un dark pattern nu convinge. Face drumul cinstit mai lung decât drumul care folosește firmei. Ieșirea există, ca să se poată spune că ai ales.",
		mechanism: "Harry Brignull: confirmshaming te face să pari rău dacă refuzi, roach motel te lasă să intri ușor și să ieși greu, preselecțiile pun consimțământul pe implicit, urgența falsă îți împrumută o pierdere. Toate folosesc frictiune asimetrică și normă socială. Nu sunt persuasiune. Sunt costuri puse doar pe refuz. Omul obosit ia drumul ieftin și apoi i se spune că a decis.",
		substrate: "Oboseala de decizie predă controlul prefrontal implicitului. Nu e nevoie de un creier nou. E nevoie de un drum mai scurt către ceea ce nu ai fi ales odihnit.",
		evidence: "Auditurile de interfață, inclusiv lucrări ale autorităților de consum, găsesc aceste tipare des. Experimentele arată că preselecția și rușinea de confirmare mută ratele. Mutarea nu e consimțământ informat.",
		signature: "Ieșirea cere cinci ecrane. Intrarea cere unul. Ți se spune că ești liber.",
		recognize: "Numără pașii până la nu. Dacă sunt mai mulți decât până la da, mâna a fost desenată.",
		design: "Simetrie: refuzul la fel de scurt ca acceptarea. Fără rușine în textul butonului. Implicitul pe varianta pe care omul odihnit ar alege-o.",
		refuse: "Nu ascunde ieșirea. Nu scrie nu, vreau să rămân ignorant. Asta nu e copie. Este un atac pe refuz.",
		limits: "Nu orice fricțiune e un tipar întunecat. O fricțiune care protejează, simetrică și explicată, este apărare. Diferența e cine plătește pașii și dacă poate vedea prețul.",
		tags: [
			"dark",
			"brignull",
			"confirmshaming",
			"roach",
			"preselectie",
			"iesire",
			"pattern"
		],
		related: [
			"frictiune",
			"arhitectura-alegerii",
			"meniu-algoritmic",
			"reactanta"
		]
	},
	{
		id: "dependenta-dezbatere",
		domain: "individ",
		node: "str",
		title: "Dependență, sau doar un obicei puternic",
		kicker: "Nu orice wanting e o boală",
		summary: "Folosirea intensă nu este automat dependență. Cadrul clinic cere pierdere de control, continuare în ciuda vătămării și o viață care se îngustează. Detoxifierea de dopamină nu e un tratament.",
		mechanism: "Dependențele comportamentale, acolo unde sunt recunoscute, împart cu substanțele sensibilizarea wanting-ului și slăbirea controlului, nu o plăcere din ce în ce mai mare. OMS a introdus tulburarea de joc video cu praguri stricte și cu controversă. Social media nu are, acum, același statut. Kardefelt-Winther: o parte din folosire e compensare pentru o viață săracă în altă parte. Dacă tratezi compensația ca pe o boală de ecran, ratezi cauza.",
		substrate: "Sensibilizarea striatală de wanting, nu epuizarea unei rezerve de dopamină. Nu există o rezervă pe care scroll-ul o golește și abstinența o reumple ca pe un rezervor. Metafora detox este falsă.",
		evidence: "Billieux și Panova au criticat inflația diagnostică. Studiile de abstinență scurtă arată efecte mici și amestecate asupra stării. Unele persoane se simt mai rău, pentru că au pierdut și legătura, nu doar capcana.",
		signature: "Vrei să te oprești, nu te oprești, și restul vieții se subțiază. Asta e mai aproape de pragul clinic decât numărul de ore.",
		recognize: "Întreabă ce se strică și ce încerci să repari cu ecranul. Ora singură nu pune diagnosticul.",
		design: "Ajută controlul: margini, loturi, scoaterea variabilității. În paralel, repară lipsa pe care ecranul o compensa: somn, oameni, o sarcină cu sfârșit.",
		refuse: "Nu numi o generație dependentă ca să vinzi panica, și nu numi captarea un stil de viață ca să vinzi produsul.",
		limits: "Unele cazuri sunt severe și merită ajutor clinic. Prudența față de cuvânt nu e o negare a suferinței.",
		tags: [
			"dependenta",
			"detox",
			"dopamina",
			"joc",
			"compensare",
			"billieux",
			"ore"
		],
		related: [
			"wanting-liking",
			"recompensa-variabila",
			"obicei",
			"verificare-siguranta"
		]
	},
	{
		id: "goodhart",
		domain: "strategie",
		node: "str",
		title: "Cifra care mănâncă scopul",
		kicker: "Goodhart · metrica devine ținta",
		summary: "Când o măsură devine țintă, încetează să mai fie o măsură bună. Like-ul începe ca semnal de valoare și ajunge să fie valoarea.",
		mechanism: "Goodhart, apoi Strathern: o metrică folosită pentru control își pierde relația cu lucrul pe care îl măsura. Oamenii optimizează numărul: ora de postare, indignarea, momeala, nu lucrul pentru care numărul era un proxy. Publicul învață și el să citească numărul drept calitate. Se naște un echilibru în care toți urmăresc umbra, și lucrul poate să scadă în timp ce umbra crește.",
		substrate: "Nu e un circuit Goodhart. Este un striat care învață proxy-ul, pentru că proxy-ul e cel întărit. Scopul inițial, prefrontal, rămâne declarat și neîntărit.",
		evidence: "Legea e un principiu de sisteme, observat în educație, spitale și platforme. Nu are un singur experiment. Are prea multe cazuri ca să fie o glumă de economist.",
		signature: "Faci lucrul care ia cifră și simți că ai făcut lucrul care conta.",
		recognize: "Dacă ai putea urca metrica în timp ce scopul real cade, și tot ești mulțumit, metrica a mâncat scopul.",
		design: "Mai multe măsuri, unele private, unele de rezultat întârziat. Niciodată un singur contor public ca definiție a valorii unui om.",
		refuse: "Nu plăti, nu clasa și nu umili pe o singură cifră care poate fi jucată.",
		limits: "Fără măsură, te minți în cealaltă direcție. Goodhart nu spune să nu măsori. Spune să nu te închini măsurii.",
		tags: [
			"goodhart",
			"metrica",
			"like",
			"kpi",
			"proxy",
			"cifra",
			"follower"
		],
		related: [
			"sociometru",
			"streak",
			"consistenta",
			"arhitectura-alegerii"
		]
	},
	{
		id: "expunere-mera",
		domain: "individ",
		node: "hip",
		title: "Simpla expunere",
		kicker: "Zajonc · familiarul pare mai bun",
		summary: "Ce vezi des îți place mai mult, înainte să ai un argument. Repetiția nu doar convinge că e adevărat. Convinge că e al tău.",
		mechanism: "Robert Zajonc: expunerea repetată la un stimul neutru îi crește evaluarea, chiar când oamenii nu își amintesc că l-au mai văzut. Fluenta e citită ca siguranță și ca preferință. Un logo, o față, o teză, un refren. Într-un feed, cine își permite repetiția își cumpără și afecțiune, nu doar notorietate. Se oprește sau se inversează când stimulul era deja urât, sau când repetiția devine sâcâială conștientă.",
		substrate: "Familiaritatea perceptuală nu cere recuperarea sursei. De aceea poate ocoli argumentul. Hipocampul poate tăcea în timp ce evaluarea se mișcă.",
		evidence: "Efectul e replicat de multe ori, cu mărimi mici spre moderate, mai tare pentru stimuli slabi la început. Nu transformă un dușman în prieten prin simpla apariție.",
		signature: "Îl recunoști, deci îți inspiră mai puțină suspiciune, fără să știi de ce.",
		recognize: "Dacă preferința a crescut și dovezile nu, ai fost expus, nu informat.",
		design: "Pentru un mesaj cinstit, repetiția se însoțește de substanță. Pentru apărare, observă când ceva ți-e drag doar pentru că e mereu acolo.",
		refuse: "Nu cumpăra afecțiune prin saturație, mai ales pentru un produs sau un om pe care publicul nu l-a putut evita.",
		limits: "Familiaritatea e și un semn corect: ce e în jurul tău chiar e, adesea, mai sigur. Eroarea e să o iei drept judecată terminată.",
		tags: [
			"expunere",
			"zajonc",
			"familiar",
			"logo",
			"repetitie",
			"preferinta"
		],
		related: [
			"adevar-iluzoriu",
			"disponibilitate",
			"parasocial",
			"conditionare-clasica"
		]
	},
	{
		id: "aparare-feed",
		domain: "strategie",
		node: "pfc",
		title: "Apărarea fluxului",
		kicker: "Loturi, margini, prebunking",
		summary: "Nu câștigi cu voința împotriva unui program variabil. Câștigi scoțând semnalul, punând o margine și știind mecanismul înainte să te lovească.",
		mechanism: "Trei pârghii, toate din fișele deja ținute. Fogg: scoți promptul sau urci abilitatea necesară, și comportamentul cade chiar dacă motivația rămâne. Frictiunea pe drumul automat și ușurința pe drumul ales. Prebunking, van der Linden în descendența inoculării: spui mecanismul înainte — variabil, negativ, meniu, buclă deschisă — și captura pierde din fluență. Loturile închid și Zeigarnik, și reziduul, pentru că restanța are o oră, nu o viață.",
		substrate: "Nu e o pastilă. Este prefrontalul pus în mediu, nu în fiecare secundă. O regulă scrisă o dată bate o rezistență de o mie de ori.",
		evidence: "Loturile de notificări reduc verificarea în studiile de intervenție. Frictiunea adăugată de utilizator, nu de predică, are aderență mai bună decât abstinența totală, care cade în reactanță. Prebunking-ul are efecte mici, reale, pe recunoașterea manipulării.",
		signature: "Telefonul nu mai sună pentru orice, și nu simți că ai pierdut lumea.",
		recognize: "Dacă apărarea ta e o promisiune de dimineață, nu un mediu schimbat, programul va câștiga până seara.",
		design: "Notificări doar de la oameni, în trei ferestre. Autoplay oprit. Un ecran de sfârșit. O frază de prebunking salvată: asta e un program variabil, nu o urgență.",
		refuse: "Nu vinde detox-ul ca pe o identitate. Nu cere unui om epuizat să fie eroul propriei atenții în timp ce produsul trage cu ambele mâini.",
		limits: "Mediul unui loc de muncă sau al unei familii poate reumple prompturile. Apărarea individuală nu înlocuiește designul cinstit. Este ce poți face luni, nu toată politica.",
		tags: [
			"aparare",
			"batch",
			"lot",
			"prebunking",
			"margine",
			"detox",
			"gri"
		],
		related: [
			"modelul-fogg",
			"inoculare",
			"frictiune",
			"reactanta",
			"scroll-infinit"
		]
	}
];
function study$1(row) {
	return {
		domain: "protocol",
		...row
	};
}
var part7 = [
	study$1({
		id: "protocol-sm",
		node: "amy",
		title: "Pacienta SM și panica la CO₂",
		kicker: "Feinstein, Nature Neuroscience, 2013",
		summary: "Trei oameni fără amigdală, inclusiv SM, nu se sperie de păianjeni, case bântuite sau filme. La 35% dioxid de carbon au făcut atac de panică. Amigdala nu este necesară pentru frică.",
		mechanism: "Leziunea bilaterală din boala Urbach-Wiethe scoate detecția amenințării externe. Interocepția de sufocare, prin trunchi și insulă, rămâne. De aceea „centrul fricii” nu supraviețuiește probei care separă amenințarea din afară de alarma din corp.",
		substrate: "SM are amigdale distruse. Comparație: 12 femei fără leziune. Toți trei pacienții au panicat la prima inhalare și la repetări.",
		evidence: "Feinstein, Buzza, Hurlemann și colaboratorii, 2013. Panică la toți trei pacienții. Grupul de comparație a panicat mult mai rar. Rezultatul desparte frica de stimul extern de panica internă.",
		signature: "Cine îți arată un desen cu cortexul „oprit” și amigdala „pornită” nu a citit cazul SM.",
		recognize: "Dacă explicația nu poate spune de ce SM panică fără amigdală, este un desen, nu un mecanism.",
		design: "Vorbește de circuite de amenințare și de alarmă interoceptivă, separat. Nu de un comutator.",
		refuse: "Nu vinde hijack-ul ca pe o anatomie închisă.",
		limits: "Trei pacienți. Boala nu șterge doar amigdala. Cazul ucide teza „fără amigdală nu există frică”, nu harta completă a emoției.",
		tags: [
			"sm",
			"feinstein",
			"co2",
			"amigdala",
			"panica",
			"urbach"
		],
		related: [
			"deturnare-amigdala",
			"protocol-ledoux",
			"interoceptie"
		],
		protocols: [{
			cite: "Feinstein et al., 2013, Nat. Neurosci.",
			n: "3 pacienți Urbach-Wiethe, 12 comparații",
			result: "35% CO₂ a produs panică la toți trei, inclusiv la SM, care nu se teme de amenințări externe.",
			status: "ține"
		}, {
			cite: "LeDoux, Psychology Today, 2015",
			n: "retragere conceptuală",
			result: "Activitatea amigdalei nu înseamnă că frica este simțită. Circuitul defensiv și sentimentul nu sunt același sistem.",
			status: "ține"
		}]
	}),
	study$1({
		id: "protocol-ledoux",
		node: "amy",
		title: "Două sisteme, nu o cale joasă de basm",
		kicker: "LeDoux & Pine, 2016 · Pessoa & Adolphs, 2010",
		summary: "Calea rapidă talamus–amigdală este un rezultat pe șobolan, pentru un sunet condiționat. La om, Pessoa și Adolphs au argumentat că evaluarea trece pe multe căi corticale. LeDoux a separat răspunsul defensiv de sentimentul de frică.",
		mechanism: "În „Coming to Terms with Fear”, 2014, LeDoux cere să nu mai numim „frică” și circuitul care îngheață corpul, și experiența conștientă. LeDoux și Pine, American Journal of Psychiatry, 2016: două sisteme. Fanselow nu e de acord cu tăietura, pentru că la animal nu poți întreba ce simte. Dezbaterea e deschisă. Desenul cu cortexul stins nu e în ea.",
		substrate: "Nucleul lateral al amigdalei primește semnal talamic și cortical. La om, cortexul nu e ocolit ca în schema de manual.",
		evidence: "Pessoa și Adolphs, Nature Reviews Neuroscience, 2010: de la „low road” la „many roads”. Metafora lui Goleman rămâne pedagogie, nu circuit.",
		signature: "O săgeată roșie unică, desenată peste un creier de profil, fără citare.",
		recognize: "Dacă schema are două culori și zero lucrări, e poster.",
		design: "Ține separat: detecție de amenințare, pregătire a corpului, construcția sentimentului.",
		refuse: "Nu spune că omul e incapabil de gândire critică pentru că amigdala a preluat creierul.",
		limits: "Separarea lui LeDoux e o propunere, nu un consens. Nu o înlocui cu cealaltă caricatură.",
		tags: [
			"ledoux",
			"pine",
			"pessoa",
			"lowroad",
			"frica"
		],
		related: [
			"protocol-sm",
			"deturnare-amigdala",
			"salienta"
		],
		protocols: [
			{
				cite: "LeDoux, PNAS, 2014",
				n: "sinteză de circuit",
				result: "„Fear conditioning” amestecă un sentiment cu un răspuns defensiv neconștient. Amigdala nu e semnătura fricii simțite.",
				status: "ține"
			},
			{
				cite: "Pessoa & Adolphs, Nat. Rev. Neurosci., 2010",
				n: "review",
				result: "La primate, evaluarea semnificației biologice nu stă pe o singură cale subcorticală.",
				status: "ține"
			},
			{
				cite: "Fanselow & Pennington, 2018",
				n: "critică",
				result: "Tăierea în două sisteme îngreunează cercetarea acolo unde animalul nu poate raporta sentimentul.",
				status: "contestat"
			}
		]
	}),
	study$1({
		id: "protocol-brady",
		node: "amy",
		title: "20% în plus la fiecare cuvânt moral-emoțional",
		kicker: "Brady, Wills, Jost, Tucker, Van Bavel, PNAS, 2017",
		summary: "Nu „algoritmul iubește ura”. Pe 563.312 mesaje despre arme, căsătorie și climă, un cuvânt care e și moral, și emoțional a urcat retweet-ul cu circa 19–20%. Efectul e mai tare în interiorul taberei decât între tabere.",
		mechanism: "Limbajul doar moral sau doar emoțional nu a prezis la fel de stabil. Combinația da. Contagiunea morală e mărginită de grup: îți inflamează pe ai tăi mai mult decât îi convertește pe ceilalți.",
		substrate: "Nu e o măsurătoare de amigdală. Este difuzie de text. Legătura cu saliența e o inferență, nu un fMRI al celor 563 de mii.",
		evidence: "IRR = 1,19, p < 0,001, interval 1,14–1,23 pe efectul principal. Abstractul rotunjește la 20% pentru fiecare cuvânt în plus.",
		signature: "O propoziție cu „trădare”, „copii” și „ascuns” călătorește fără o cifră.",
		recognize: "Numără cuvintele care judecă și dor. Dacă sunt și una, și alta, ai combustibilul măsurat, nu o conspirație necesară.",
		design: "Scoate adjectivul moral din titlu dacă vrei ca propoziția să fie judecată, nu transportată.",
		refuse: "Nu adăuga cuvinte moral-emoționale ca să cumperi difuzia.",
		limits: "Trei teme, o platformă, o perioadă. 20% e pe retweet, nu pe schimbarea unei credințe. Nu spune că furia închide cortexul.",
		tags: [
			"brady",
			"pnas",
			"moral",
			"retweet",
			"contagiune",
			"20"
		],
		related: [
			"negativitate",
			"grandstanding",
			"deturnare-amigdala"
		],
		protocols: [{
			cite: "Brady et al., PNAS, 2017",
			n: "563.312 comunicări",
			result: "IRR 1,19: un cuvânt moral-emoțional crește rata așteptată de retweet cu 19%. Mai puternic în interiorul rețelei ideologice.",
			status: "ține"
		}]
	}),
	study$1({
		id: "protocol-orben",
		node: "pfc",
		title: "Ecranul explică cel mult 0,4%",
		kicker: "Orben & Przybylski, Nature Human Behaviour, 2019",
		summary: "Pe 355.358 de adolescenți, asocierea dintre tehnologia digitală și bunăstare este negativă și mică. Explică cel mult 0,4% din variație. Bullying-ul și somnul sunt în alt ordin de mărime.",
		mechanism: "Specification curve analysis: aceleași date, sute de feluri legitime de a le tăia. Curba arată de ce lucrările se contrazic. Când lași analistul să aleagă tăietura, poate ieși o poveste. Când le arăți pe toate, efectul stă lângă zero.",
		substrate: "Nu e un creier. Sunt trei cohorturi: Monitoring the Future, Youth Risk Behavior, Millennium Cohort, 2007–2016.",
		evidence: "Autorii scriu că efectul e prea mic ca să justifice, singur, o schimbare de politică. Ochelarii corectori aveau o asociere mai rea. Marijuana de circa 2,7 ori, bullying-ul de circa 4,3 ori, față de ecran, în comunicarea lor.",
		signature: "Un grafic cu o singură specificație, aleasă după ce a ieșit alarma.",
		recognize: "Cere intervalul peste toate specificațiile, nu coeficientul din titlu.",
		design: "Dacă vrei bunăstarea unui adolescent, măsoară somnul, micul dejun, bullying-ul și relațiile înainte să măsori orele.",
		refuse: "Nu transforma 0,4% într-o generație distrusă, și nu folosi mica asociere ca permis pentru un produs fără margini.",
		limits: "Este corelație, nu cauză. Un efect mic în medie poate fi mare pentru o minoritate. Lucrarea nu spune că designul variabilei e inocent.",
		tags: [
			"orben",
			"przybylski",
			"0.4",
			"ecran",
			"adolescent",
			"wellbeing"
		],
		related: [
			"dezvoltare-adolescent",
			"comparatie-sociala",
			"dependenta-dezbatere"
		],
		protocols: [{
			cite: "Orben & Przybylski, Nat. Hum. Behav., 2019",
			n: "355.358",
			result: "Asociere negativă, cel mult 0,4% din variația bunăstării. Prea mică, spun autorii, pentru o politică bazată doar pe ea.",
			status: "mic"
		}]
	}),
	study$1({
		id: "protocol-kramer",
		node: "ins",
		title: "Contagiunea care aproape nu se vede",
		kicker: "Kramer, Guillory, Hancock, PNAS, 2014",
		summary: "689.003 de oameni. Feed-ul emoțional a fost subțiat fără să li se spună. Efectul pe cuvintele pe care le-au scris apoi a fost de ordinul unei miimi. Problema etică e mare. Efectul psihologic, pe persoană, nu e.",
		mechanism: "Când postările pozitive scădeau, oamenii scriau un pic mai puțin pozitiv și un pic mai negativ. Invers pentru negativ. Autorii dau d până la 0,001. Procentul de cuvinte pozitive s-a mișcat în jurul unei zecimi de punct, de la circa 5,25 la 5,15 în citirile critice.",
		substrate: "Măsura e un dicționar de cuvinte, nu o stare. Sarcasmul nu e în dicționar. Nu au măsurat amigdala nimănui.",
		evidence: "Reducerea negativului: B = −0,07% cuvinte negative, d = 0,02. Autorii scriu explicit că efectele sunt mici, până la d = 0,001.",
		signature: "„Facebook ne controlează emoțiile”, fără d.",
		recognize: "La N de sute de mii, p < 0,001 nu înseamnă că simți diferența.",
		design: "Orice înclinare a unui flux este o intervenție. Se spune înainte. Nu se justifică prin mărimea efectului și nu se ascunde prin ea.",
		refuse: "Nu optimiza starea unei mulțimi pe ascuns, nici când efectul e mic.",
		limits: "Efectul mic nu anulează capacitatea de a înclina meniul. Anulează panica că un comutator face o țară tristă într-o săptămână.",
		tags: [
			"kramer",
			"facebook",
			"689003",
			"d",
			"contagiune"
		],
		related: [
			"contagiune-experiment",
			"protocol-brady",
			"meniu-algoritmic"
		],
		protocols: [{
			cite: "Kramer et al., PNAS, 2014",
			n: "689.003",
			result: "d până la 0,001. Direcția există. Mărimea, pe persoană, este sub pragul la care ai simți-o.",
			status: "mic"
		}]
	}),
	study$1({
		id: "protocol-asch",
		node: "acc",
		title: "O treime din răspunsuri, nu o treime din oameni",
		kicker: "Asch, 1951 și 1956",
		summary: "Linia era evidentă. Controlul, singur, greșea în sub 1% din cazuri. În grup, circa o treime din răspunsurile critice au urmat majoritatea greșită. Circa trei sferturi s-au conformate măcar o dată. Un sfert niciodată.",
		mechanism: "Monografia din 1956, Psychological Monographs, are 123 de studenți. Raportul timpuriu, adesea citat, are 50 în condiția experimentală și 37 în control, 18 încercări din care 12 critice. 12% au urmat grupul aproape mereu. 26% nu l-au urmat deloc. Cifra „oamenii se conformează” ascunde că majoritatea răspunsurilor au rămas corecte.",
		substrate: "Nu e imagistică. Este o sarcină de discriminare vizuală cu unanimitate fabricată.",
		evidence: "Wikipedia și monografia se întâlnesc: o treime din răspunsurile critice, 74–75% măcar o dată, sub 1% eroare fără grup.",
		signature: "„Asch a dovedit că nu ne credem ochilor.” Nu. A dovedit că unanimitatea mută o minoritate mare de răspunsuri.",
		recognize: "Cere unitatea: răspunsuri sau oameni. Și cere condiția de control.",
		design: "Un singur dezacord vizibil. Asch a arătat că aliatul prăbușește efectul. Nu predica.",
		refuse: "Nu construi o unanimitate falsă ca să muți un fapt vizibil.",
		limits: "Bărbați, studenți, Statele Unite, anii 1950. Mărimea nu e o constantă. Protocolul rămâne.",
		tags: [
			"asch",
			"123",
			"75",
			"conformitate",
			"linie"
		],
		related: ["conformitate", "protocol-milgram"],
		protocols: [{
			cite: "Asch, 1951, raportul cu 50",
			n: "50 experimental, 37 control",
			result: "Circa o treime din răspunsurile critice conforme. 74% măcar o eroare. Control sub 1%.",
			status: "ține"
		}, {
			cite: "Asch, Psychological Monographs, 1956",
			n: "123",
			result: "Aceeași logică, pe eșantionul mare: independența există, unanimitatea tot mușcă.",
			status: "ține"
		}]
	}),
	study$1({
		id: "protocol-milgram",
		node: "pfc",
		title: "65% este o condiție, nu omul",
		kicker: "Milgram, 1963 · Haslam, PLOS One, 2014",
		summary: "În varianta devenită faimoasă, 26 din 40 au ajuns la 450 de volți. Pe 21 de condiții, obediința totală este 323 din 740, adică 43,6%. Psihiatrii întrebați înainte au prezis în jur de 1%.",
		mechanism: "Haslam și Reicher citesc arhiva ca followership angajat: oamenii continuă când se identifică cu proiectul științific, nu când sunt doar comandați. Condițiile în care experimentatorul e ilegitim, inconsecvent sau departe, și în care victima e aproape, scad rata. A spune „oamenii se supun orbește” alege condiția de 65% pentru că era nici prea mică, nici de 100%.",
		substrate: "Nu există un centru al obedienței. Există identificarea cu o cauză, pași de 15 volți și o victimă în altă cameră.",
		evidence: "Meta-Milgram, PLOS One, 2014: opt factori prezic continuarea până la 450 V. Distanța, legitimitatea, presiunea grupului de a se opri.",
		signature: "Un singur procent, 65, scos dintr-un tabel cu zeci de procente.",
		recognize: "Cere condiția. Dacă nu ți se spune câți s-au oprit când victima era în aceeași cameră, ți se vinde posterul.",
		design: "Legitimitatea se retrage când scopul e spus pe șleau și când cineva refuză vizibil.",
		refuse: "Nu urca pe o scară de 15 de volți, cu victima abstractă și cu lauda pentru cine nu întreabă.",
		limits: "Followership-ul angajat este o reinterpretare puternică, nu un consens care șterge rezultatul. 65% din acea cameră s-a întâmplat.",
		tags: [
			"milgram",
			"65",
			"450",
			"haslam",
			"reicher",
			"obedienta"
		],
		related: [
			"obedienta",
			"protocol-stanford",
			"autoritate"
		],
		protocols: [{
			cite: "Milgram, 1963, condiția devenită poster",
			n: "40",
			result: "26/40, 65%, până la 450 V. Toți au trecut de 300 V. Predicția experților era în jur de 1%.",
			status: "ține"
		}, {
			cite: "Haslam & Loughnan, PLOS One, 2014",
			n: "740, 21 de condiții",
			result: "43,6% până la capăt. Rata se mișcă cu legitimitatea, distanța și presiunea de a se opri.",
			status: "ține"
		}]
	}),
	study$1({
		id: "protocol-stanford",
		node: "pfc",
		title: "Închisoarea care a fost regizată",
		kicker: "Le Texier, American Psychologist, 2019",
		summary: "Experimentul închisorii Stanford nu arată că un rol te transformă singur în tiran. Arhiva arată cereri, indicații către gardieni și o concluzie scrisă înainte ca datele să o poată susține.",
		mechanism: "Relatarea populară: oameni obișnuiți, puși gardieni, devin cruzi pentru că rolul îi înghite. Critica: Zimbardo a vrut o demonstrație, le-a spus gardienilor ce fel de duritate caută, iar „prizonierii” știau scenariul. Haslam și Reicher citesc cruzimea ca identificare cu scopul cercetătorului, nu ca o alunecare oarbă în rol.",
		substrate: "Nu e un creier de gardian. Este o cerere experimentală. Efectul cererii este el însuși un mecanism: oamenii produc ce cred că se așteaptă de la ei.",
		evidence: "Le Texier, 2019, pe arhive. Zimbardo a contestat lectura. Pentru un protocol, lecția care rămâne este negativă: nu cita SPE ca dovadă că situația singură fabrică cruzimea.",
		signature: "„S-a văzut la Stanford” ca înlocuitor de protocol.",
		recognize: "Dacă gardienii au fost instruiți să fie duri, nu ai măsurat rolul. Ai măsurat regia.",
		design: "Un rol fără cerere ascunsă. Dacă vrei să știi ce face situația, nu-i șopti rezultatul.",
		refuse: "Nu folosi închisoarea Stanford ca permis teoretic pentru cruzime sau ca dovadă închisă.",
		limits: "Critica nu dovedește că rolurile sunt neputincioase. Dovedește că acest studiu nu e proba.",
		tags: [
			"stanford",
			"zimbardo",
			"letexier",
			"rol",
			"gardian"
		],
		related: [
			"protocol-milgram",
			"deindividualizare",
			"obedienta"
		],
		protocols: [{
			cite: "Zimbardo, 1971, relatarea de manual",
			n: "24 de studenți, jumătate gardieni",
			result: "Cruzime rapidă, studiu oprit. Predat decenii ca dovadă că rolul înghite persoana.",
			status: "mort"
		}, {
			cite: "Le Texier, American Psychologist, 2019",
			n: "arhivă",
			result: "Indicații către gardieni, cerere experimentală, concluzii care nu erau lăsate să iasă din date.",
			status: "contestat"
		}]
	}),
	study$1({
		id: "protocol-asian",
		node: "pfc",
		title: "72% și 22%, aceeași matematică",
		kicker: "Tversky & Kahneman, Science, 1981",
		summary: "600 de oameni, boală. „200 salvați sigur” a fost ales de 72% din 152. „400 mor sigur”, același lucru, a fost ales de 22% din 155. Restul au luat riscul.",
		mechanism: "Nu e loss aversion, deși așa se predă. Este curbura: concavă pe câștiguri, deci se preferă siguranța; convexă pe pierderi, deci se preferă riscul care poate șterge pierderea. Rama mută punctul de referință. Numerele nu se mută.",
		substrate: "Două grupuri independente. Nu aceiași oameni citind ambele forme. De aceea nu e o contradicție înăuntrul unui cap, ci o răsturnare între grupuri.",
		evidence: "Programul A, 200 salvați: 72%. Programul B, riscul echivalent: 28%. Programul C, 400 mor: 22%. Programul D: 78%.",
		signature: "Aceeași politică, două procente, nici o mențiune că e același număr.",
		recognize: "Rescrie propoziția cu verbul opus. Dacă alegerea se răstoarnă, rama lucra.",
		design: "Arată ambele rame înainte de vot. Siguranța și riscul, în câștig și în pierdere.",
		refuse: "Nu alege rama după rezultatul pe care îl vrei și nu spune că ai prezentat faptele.",
		limits: "Este o problemă ipotetică, pe studenți și pe public, în 1981. Direcția s-a replicat des. Procentele exacte nu sunt o lege.",
		tags: [
			"incadrare",
			"asian",
			"72",
			"tversky",
			"kahneman",
			"rama"
		],
		related: [
			"incadrare",
			"prospect",
			"protocol-milgram"
		],
		protocols: [{
			cite: "Tversky & Kahneman, Science, 1981",
			n: "152 și 155",
			result: "72% sigur în rama de câștig. 22% sigur în rama de pierdere. Matematica identică.",
			status: "ține"
		}]
	}),
	study$1({
		id: "protocol-ego",
		node: "pfc",
		title: "Rezervorul de voință nu a trecut proba",
		kicker: "Hagger et al., 2016, 23 de laboratoare",
		summary: "În 1998, cine rezista la fursecuri abandona mai repede un puzzle: 8,35 minute față de 18,90. Meta-analiza din 2010 dădea d = 0,62. Proba preregistrată, pe 2.141 de oameni, a dat d = 0,04, intervalul trece prin zero.",
		mechanism: "Modelul spunea că autocontrolul e un mușchi cu glicogen. Oboseala există. Rezervorul unic, golit de orice efort anterior și măsurat cu două sarcini la rând, nu s-a ținut. O altă combinație de sarcini, 12 laboratoare, N = 1.775, a găsit g = 0,12, mic dar peste zero. Deci nu e „totul e fals”. Este „efectul mare din manual nu e real”.",
		substrate: "Baumeister, experimentul 1, N = 67. Hagger, 23 de laboratoare, protocol comun: tăiere de litere, apoi MSIT.",
		evidence: "Carter și McCullough au arătat bias de publicare în meta-analiza mare. Estimarea corectată nu se deosebea de zero.",
		signature: "„Nu mai am voință, mi s-a golit rezervorul”, spus după o reclamă.",
		recognize: "Dacă intervenția promite să-ți umple voința ca pe un rezervor, îți vinde modelul care a căzut.",
		design: "Schimbă mediul și somnul. Nu conta pe o resursă unică care se golește în cincisprezece minute de litere.",
		refuse: "Nu epuiza pe cineva ca să-i vinzi apoi impulsul. Și nu-ți baza produsul pe un efect cu d = 0,04.",
		limits: "Hagger a testat un protocol, nu toate protocoalele. Oboseala, foamea și somnul rămân reale. Metafora rezervorului nu.",
		tags: [
			"ego",
			"depletion",
			"hagger",
			"baumeister",
			"vointa",
			"0.04"
		],
		related: [
			"control-executiv",
			"obicei",
			"somn-deplasare"
		],
		protocols: [
			{
				cite: "Baumeister et al., 1998, exp. 1",
				n: "67",
				result: "Ridichi 8,35 min pe puzzle, fursecuri 18,90, fără mâncare 20,86.",
				status: "contestat"
			},
			{
				cite: "Hagger et al., Perspect. Psychol. Sci., 2016",
				n: "2.141, k = 23",
				result: "d = 0,04, interval −0,07 până la 0,15. Compatibil cu zero.",
				status: "mort"
			},
			{
				cite: "Dang și colab., 12 laboratoare",
				n: "1.775",
				result: "g = 0,12, interval 0,02–0,21, pe alt cuplu de sarcini. Mic.",
				status: "mic"
			}
		]
	}),
	study$1({
		id: "protocol-lally",
		node: "str",
		title: "66 de zile nu este o lege",
		kicker: "Lally, van Jaarsveld, Potts, Wardle, 2010",
		summary: "96 de oameni și-au ales un comportament zilnic, 12 săptămâni. Mediana de 66 de zile se citează de pe cei la care curba s-a potrivit bine. Intervalul din lucrare este 18–254 de zile. O zi ratată nu strică formarea.",
		mechanism: "Automatitatea urcă în curbă spre o asimptotă, nu sare în ziua 21. 21 de zile vine dintr-o carte de chirurg estetician, Maxwell Maltz, 1960, nu dintr-un studiu. Abstractul: 82 au dat date suficiente, modelul s-a potrivit la 62, bine la 39. Consistența prezice potrivirea, nu un număr magic.",
		substrate: "Self-Report Habit Index, zilnic. Nu un scan al striatului. Comportamente alese de om: mâncare, băutură, o acțiune, în același context.",
		evidence: "European Journal of Social Psychology, online 2009, tipar 2010. „66” este mediana până la 95% din asimptota personală, pe subsetul cu potrivire bună.",
		signature: "O aplicație care sărbătorește ziua 21 sau ziua 66 ca și cum creierul ar avea un calendar.",
		recognize: "Dacă ți se promite o zi fixă, ți se vinde Maltz sau un titlu, nu curba.",
		design: "Același context, în fiecare zi, și răbdare pentru coda lungă. O ratare nu resetează nimic.",
		refuse: "Nu vinde un termen de formare. Nu rupe o serie ca pedeapsă pentru o zi.",
		limits: "Nu e un esantion clinic. Nu măsoară obiceiuri impuse de un produs cu recompensă variabilă. Acelea pot fi mai lipicioase sau mai goale.",
		tags: [
			"lally",
			"66",
			"21",
			"obicei",
			"maltz",
			"automat"
		],
		related: [
			"obicei",
			"streak",
			"modelul-fogg"
		],
		protocols: [{
			cite: "Lally et al., Eur. J. Soc. Psychol., 2010",
			n: "96 înscriși, 39 cu potrivire bună",
			result: "18–254 de zile până la 95% din asimptotă. Mediana citată: 66. O zi lipsă nu anulează curba.",
			status: "ține"
		}, {
			cite: "Maltz, Psycho-Cybernetics, 1960",
			n: "nicio probă",
			result: "21 de zile, din observații de chirurgie plastică. Nu este un rezultat.",
			status: "mort"
		}]
	}),
	study$1({
		id: "protocol-libet",
		node: "pfc",
		title: "Potențialul de pregătire nu este decizia",
		kicker: "Libet, 1983 · Schurger, 2012",
		summary: "Libet a văzut o rampă electrică înainte ca omul să spună că a decis să miște un deget. De aici s-a scos „creierul a decis înaintea ta”. Schurger a arătat că rampa poate fi o acumulare zgomotoasă, nu o decizie inconștientă.",
		mechanism: "În sarcina lui Libet nu există un motiv să miști acum sau mai târziu. Omul alege un moment gol. Potențialul de pregătire urcă pentru că semnalul difuzează până trece un prag, iar momentul în care trece este tocmai momentul mișcării. Nu ai măsurat o decizie morală, o alegere de meniu sau un vot.",
		substrate: "EEG, zona motorie suplimentară, mișcare de deget. Raportul verbal al „intenției” este el însuși o sarcină, întârziată și reconstruită.",
		evidence: "Decalajul clasic este de ordinul a câteva sute de milisecunde între rampă și relatare, și mai scurt între relatare și mișcare. Nu este o fereastră în care altcineva îți trăiește viața.",
		signature: "„Liberul arbitru a murit în 1983”, pus lângă un algoritm de feed.",
		recognize: "Dacă sarcina nu are miză, nu exporta concluzia la o miză.",
		design: "Atacă meniul, nu metafizica. Omul poate fi autorul gestului și totuși să nu fi văzut raftul.",
		refuse: "Nu cita Libet ca să spui că utilizatorul oricum nu alege, deci meniul poate fi cum vrei.",
		limits: "Schurger nu dovedește liberul arbitru. Dovedește că proba celebră nu l-a ucis.",
		tags: [
			"libet",
			"schurger",
			"arbitru",
			"pregatire",
			"eeg"
		],
		related: ["meniu-algoritmic", "control-executiv"],
		protocols: [{
			cite: "Libet et al., Brain, 1983",
			n: "mișcări de deget, EEG",
			result: "Rampa începe înaintea relatării conștiente a intenției. Sarcina nu are miză.",
			status: "contestat"
		}, {
			cite: "Schurger et al., 2012",
			n: "model de acumulare",
			result: "Rampa poate fi zgomot care trece un prag. Nu e o decizie inconștientă citită în avans.",
			status: "ține"
		}]
	}),
	study$1({
		id: "protocol-mituri",
		node: "pfc",
		title: "Cimitirul pe scurt",
		kicker: "Ce se predă încă și nu are protocol",
		summary: "O mână de propoziții circulă pentru că sunt simetrice, nu pentru că au supraviețuit. 10% din creier. Creierul stâng și dreptul ca personalități. Creierul triun, cu șopârla la subsol. Stiluri de învățare. Mozart care urcă IQ-ul. Pozarea de putere care urcă hormonii.",
		mechanism: "Fiecare a avut un sâmbure: imagistica folosește o parte din creier într-o sarcină, emisferele sunt specializate pentru unele funcții, Maltz și MacLean au scris cărți memorabile, Rauscher a găsit un efect scurt pe o sarcină spațială, Carney a raportat hormoni pe un eșantion mic. Replicarea și anatomia nu au ținut forma populară.",
		substrate: "Nielsen și colegii, PLOS One, 2013: conexiunile nu se împart în oameni „de stânga” și „de dreapta”. MacLean: modelul reptilian nu este anatomia folosită azi. Pashler, McDaniel, Rohrer și Bjork, 2008: nu există dovadă adecvată că predarea pe stilul declarat îmbunătățește învățarea.",
		evidence: "Ranehill și colegii, Psychological Science, 2015, N = 200: poziția de putere nu a schimbat cortizolul sau testosteronul. Wagenmakers și 17 laboratoare, 2016: pixul în dinți nu a replicat feedback-ul facial al lui Strack.",
		signature: "O listă de „fapte despre creier” fără un singur N.",
		recognize: "Dacă propoziția încape pe o cană, cere protocolul înainte să o crezi.",
		design: "Predă mecanismul care a rămas: specializare locală, nu personalitate de emisferă. Atenție și somn, nu Mozart.",
		refuse: "Nu clasifica oameni în stiluri, emisfere sau creiere reptiliene ca să le vinzi o metodă.",
		limits: "Un efect mort nu înseamnă că domeniul e gol. Înseamnă că forma aceea a murit. Unele versiuni slabe, subiective, ale posturii încă se discută. Hormonii, nu.",
		tags: [
			"mit",
			"mozart",
			"stiluri",
			"triun",
			"emisfera",
			"putere",
			"10"
		],
		related: [
			"protocol-ego",
			"protocol-lally",
			"sisteme-duale"
		],
		protocols: [
			{
				cite: "Pashler, McDaniel, Rohrer, Bjork, 2008",
				n: "review",
				result: "Nu există dovadă adecvată pentru predarea după stilul de învățare declarat.",
				status: "mort"
			},
			{
				cite: "Ranehill et al., Psychol. Sci., 2015",
				n: "200",
				result: "Power pose: nici cortizol, nici testosteron.",
				status: "mort"
			},
			{
				cite: "Wagenmakers et al., 2016",
				n: "17 laboratoare",
				result: "Feedback-ul facial, pixul în gură, nu s-a replicat.",
				status: "mort"
			},
			{
				cite: "Nielsen et al., PLOS One, 2013",
				n: "conectivitate în repaus",
				result: "Nu există oameni de emisferă stângă și dreaptă în date.",
				status: "mort"
			}
		]
	}),
	study$1({
		id: "protocol-priming",
		node: "pfc",
		title: "Bătrânii care nu au încetinit mersul",
		kicker: "Bargh, 1996 · Doyen, 2012",
		summary: "Cuvinte legate de bătrânețe, pe furiș, ar fi încetinit mersul spre lift. Efectul a devenit simbolul primingului social. Când experimentatorul nu știa ce condiție rulează, efectul a căzut.",
		mechanism: "Doyen și colegii au arătat că așteptarea celui care măsoară poate produce diferența. Nu cuvintele. Criza primingului social nu spune că nicio pregătire perceptivă nu există. Spune că efectele mari, spectaculoase, nemăsurate orb, nu sunt de crezut.",
		substrate: "Cronometrare de mers pe hol. Variabila ascunsă era cunoașterea ipotezei de către cel cu cronometrul.",
		evidence: "Bargh, Chen și Burrows, 1996, Journal of Personality and Social Psychology. Doyen și colegii, PLOS One, 2012, replicare cu și fără orbire.",
		signature: "„Creierul face X doar dacă citește cuvântul Y”, dintr-un studiu cu N mic și fără orbire.",
		recognize: "Cere dacă cel care măsoară știa rezultatul dorit.",
		design: "Orbește măsurarea. Publică și nulul. Un efect care trăiește doar în laboratorul inventatorului nu e un mecanism.",
		refuse: "Nu proiecta un produs pe un priming social care nu a trecut orbirea.",
		limits: "Primingul perceptual, de milisecunde, pe cuvinte și fețe, este alt capitol și este real. Nu îl arunca odată cu holul.",
		tags: [
			"priming",
			"bargh",
			"doyen",
			"orbire",
			"mers"
		],
		related: [
			"protocol-ego",
			"protocol-mituri",
			"sisteme-duale"
		],
		protocols: [{
			cite: "Bargh, Chen & Burrows, 1996",
			n: "studiu clasic, neorb",
			result: "Cuvinte despre bătrânețe, mers mai lent. A devenit manual.",
			status: "mort"
		}, {
			cite: "Doyen et al., PLOS One, 2012",
			n: "replicare cu orbire",
			result: "Fără așteptarea experimentatorului, efectul nu apare. Cu așteptare, apare.",
			status: "ține"
		}]
	}),
	study$1({
		id: "protocol-numeracy",
		node: "pfc",
		title: "Cifra nu vindecă tabăra",
		kicker: "Kahan, motivarea numeratiei",
		summary: "Oamenii mai buni la numere nu sunt, automat, mai aproape de fapt când faptul lovește tabăra. Pe o problemă identică, despre o cremă, numeratia ajută. Despre controlul armelor, numeratia mare polarizează mai tare.",
		mechanism: "Kahan și colegii au dat aceeași tabelă de 2×2. Când concluzia corectă jignește grupul, cei mai numerati găsesc mai ușor citirea care îi salvează identitatea. Rațiunea nu e un judecător neutru pus peste identitate. Este, des, avocatul ei, și unul mai priceput.",
		substrate: "Nu e un lob special. Este performanță pe o sarcină de covariere, măsurată împreună cu identitatea culturală.",
		evidence: "Lucrarea de referință este Kahan, Peters, Dawson și Slovic, „Motivated numeracy and enlightened self-government”, 2017. Direcția: abilitatea crește polarizarea pe tema identitară, nu o scade.",
		signature: "„Dacă le arătăm datele, se liniștesc.” Pe tema de tabără, datele sunt muniție.",
		recognize: "Dă aceeași tabelă pe un subiect neutru și pe unul de identitate. Dacă doar a doua se rupe, ai motivare, nu analfabetism.",
		design: "Schimbă sursa, nu doar cifra. O cifră spusă de ai lor intră. Aceeași cifră, spusă de dușman, antrenează avocatul.",
		refuse: "Nu inunda o tabără cu tabele și numește asta informare. Ai crescut avocatul.",
		limits: "Nu pe toate temele și nu la toți. Efectul nu spune că nimeni nu-și schimbă părerea. Spune că abilitatea nu e suficientă.",
		tags: [
			"kahan",
			"numeratie",
			"identitate",
			"polarizare",
			"tabela"
		],
		related: [
			"ratiune-identitara",
			"camera-ecou",
			"confirmare"
		],
		protocols: [{
			cite: "Kahan, Peters, Dawson, Slovic, 2017",
			n: "aceeași tabelă 2×2, două povești",
			result: "Pe cremă, numeratia ajută. Pe arme, numeratia mare se desparte și mai tare după tabără.",
			status: "ține"
		}]
	}),
	study$1({
		id: "protocol-fals",
		node: "hip",
		title: "Știrea falsă circulă mai repede",
		kicker: "Vosoughi, Roy, Aral, Science, 2018",
		summary: "Pe Twitter, între 2006 și 2017, știrile false au ajuns mai departe, mai repede și la mai mulți oameni decât cele adevărate. Noutatea și emoția explică mai mult decât boții.",
		mechanism: "Autorii au urmărit circa 126.000 de cascade, distribuite de circa 3 milioane de oameni. Falsul era cu circa 70% mai probabil să fie retweetat. Adevărul ajungea mai greu la o audiență de mărimea miilor. Oamenii, nu boții, purtau diferența. Mecanismul propus: falsul e mai nou, iar noutatea atrage.",
		substrate: "Nu e o măsură de memorie individuală. Este difuzie. Se leagă de disponibilitate și de adevărul iluzoriu doar după ce repetiția a făcut falsul familiar.",
		evidence: "Science, 2018. Criticile ulterioare nu anulează diferența de viteză. Atrag atenția că „fals” și „adevărat” depind de verificatori și că noutatea e o variabilă, nu o sentință morală.",
		signature: "O poveste nouă, fără numitor, care ajunge la tine de trei ori într-o oră.",
		recognize: "Viteza nu e un proxy pentru adevăr. Este, în datele astea, un proxy pentru noutate.",
		design: "Încetinește distribuirea la prima vedere. Pune sursa lângă propoziție, nu după ce fluența s-a instalat.",
		refuse: "Nu fabrica noutate ca să câștigi cursa pe care datele o descriu.",
		limits: "O platformă, o perioadă, un mod de a eticheta adevărul. Nu spune că orice lucru repetat e fals. Spune că falsul are un avantaj de viteză.",
		tags: [
			"vosoughi",
			"fals",
			"70",
			"cascade",
			"noutate",
			"twitter"
		],
		related: [
			"adevar-iluzoriu",
			"disponibilitate",
			"influenta-continua",
			"protocol-brady"
		],
		protocols: [{
			cite: "Vosoughi, Roy & Aral, Science, 2018",
			n: "~126.000 de cascade, ~3 milioane de oameni",
			result: "Falsul, cu circa 70% mai probabil să fie retweetat. Mai departe, mai repede, mai mult. Boții nu explică diferența.",
			status: "ține"
		}]
	}),
	study$1({
		id: "protocol-bani",
		node: "acc",
		title: "Un dolar convinge mai tare decât douăzeci",
		kicker: "Festinger & Carlsmith, 1959",
		summary: "După o sarcină plicticoasă, cine a fost plătit cu un dolar să spună că a fost interesantă a raportat, apoi, că chiar a fost mai interesantă decât cine a luat douăzeci. Minciuna ieftină nu avea o justificare externă. Atitudinea s-a mutat ca să închidă golul.",
		mechanism: "Disonanța: două cogniții care nu încap. „A fost plictisitor” și „am spus că a fost interesant”, fără bani care să explice vorba. Douăzeci de dolari, în 1959, explicau vorba. Un dolar nu. Atunci se schimbă ce spui că ai simțit. Nu se schimbă trecutul. Se schimbă relatarea, și uneori evaluarea.",
		substrate: "Nu e un circuit numit disonanță. Conflictul se vede în cingulat când oamenii sunt puși să susțină ce nu cred, în studiile ulterioare. Aici proba este comportamentală.",
		evidence: "Journal of Abnormal and Social Psychology, 1959. Direcția, plată mică duce la mai multă schimbare de atitudine decât plata mare, este rezultatul clasic. Mărimile exacte variază în replici.",
		signature: "Un angajament public mic, apoi entuziasm crescut pentru ce ai făcut.",
		recognize: "Dacă lauda crește după ce ieșirea s-a închis și plata a fost simbolică, s-a închis disonanța.",
		design: "Nu cere unui om să-și laude propria capcană pe gratis. Dacă vrei o părere, plătește-i independența, nu rolul.",
		refuse: "Nu smulge un angajament mic ca să produci, apoi, convingerea.",
		limits: "Studiile clasice au N mic și proceduri care azi nu ar trece un comitet fără modificări. Direcția s-a văzut de multe ori. Nu transforma un efect de laborator într-o tehnică de convertire.",
		tags: [
			"festinger",
			"dolar",
			"disonanta",
			"1",
			"20",
			"carlsmith"
		],
		related: [
			"disonanta",
			"consistenta",
			"angajament-prealabil"
		],
		protocols: [{
			cite: "Festinger & Carlsmith, 1959",
			n: "sarcină plicticoasă, două plăti",
			result: "1 dolar a produs o evaluare mai favorabilă decât 20. Justificarea externă mare a protejat atitudinea inițială.",
			status: "ține"
		}]
	}),
	study$1({
		id: "protocol-wason",
		node: "pfc",
		title: "Cartea care ar putea ucide regula",
		kicker: "Wason, 1966 · regula 2-4-6, 1960",
		summary: "Pe patru cărți, ca să testezi „dacă vocală pe o parte, atunci număr par pe cealaltă”, majoritatea întorc cartea care confirmă. Cartea care poate ucide regula rămâne cu fața în jos. În 2-4-6, oamenii caută triplete care se potrivesc, nu triplete care ar dărâma.",
		mechanism: "Testul selecției: A, B, 2, 3. Corect este A și 3. A confirmă sau infirmă. 3 infirmă dacă are vocală. 2 nu poate infirma. B nu poate infirma. Circa 10% aleg perechea care poate falsifica. Restul caută unde regula e vie.",
		substrate: "Este o sarcină de logică, nu o leziune. Când regula e concretă și deontică, „dacă bei, ai peste vârsta legală”, performanța urcă. Conținutul schimbă rata, nu doar „iraționalitatea”.",
		evidence: "Wason, 1966, pentru cărți. Wason, 1960, Quarterly Journal of Experimental Psychology, pentru 2-4-6. Puțini descoperă regula „orice trei numere crescătoare”, pentru că nu propun triplete care ar fi respinse.",
		signature: "O bibliografie formată doar din cazuri care se potrivesc.",
		recognize: "Scrie tripleta care, dacă iese, te face să arunci ipoteza. Dacă nu există, nu testezi.",
		design: "Dă-i cuiva, ca sarcină, cartea care ucide. Nu ca drept.",
		refuse: "Nu-i arăta omului doar cărțile care confirmă și spune că a verificat.",
		limits: "10% nu e o constantă transculturală. Este ordinul de mărime al probei clasice, abstracte. Regulile sociale se descurcă mai bine.",
		tags: [
			"wason",
			"falsificare",
			"2-4-6",
			"carti",
			"confirmare"
		],
		related: [
			"confirmare",
			"protocol-numeracy",
			"sisteme-duale"
		],
		protocols: [{
			cite: "Wason, 1966, patru cărți",
			n: "proba clasică",
			result: "Circa 10% aleg A și 3. Majoritatea alege A și 2, adică confirmarea.",
			status: "ține"
		}, {
			cite: "Wason, 1960, 2-4-6",
			n: "proba de inducție",
			result: "Oamenii propun exemple care se potrivesc. Regula mai largă rămâne nevăzută.",
			status: "ține"
		}]
	}),
	study$1({
		id: "protocol-rpe",
		node: "str",
		title: "Dopamina înseamnă diferența, nu plăcerea",
		kicker: "Schultz · Berridge",
		summary: "Neuronii dopaminergici din mezencefal urcă când recompensa e mai mare decât predicția și cad când e mai mică. Plăcerea, „liking”, stă pe opioide, în puncte mici din striat și pallidum. Wanting-ul, urmărirea, stă pe dopamină. De aceea poți dori tare ceva care nu-ți mai place.",
		mechanism: "Schultz, Dayan și Montague, Science, 1997: semnalul fazic este o eroare de predicție, nu un semnal de plăcere. Berridge și Robinson au separat wanting de liking prin leziuni și prin agonisti. Un animal poate urmări un stimul pe care, măsurat pe reacția facială, nu îl place.",
		substrate: "Aria tegmentală ventrală și substantia nigra spre nucleul accumbens și striatul dorsal. Hedonic hotspots: porțiuni mici din accumbens și pallidumul ventral, opioide și endocanabinoide.",
		evidence: "Predicția învățată mută semnalul de pe recompensă pe semnalul care o anunță. De aceea tonul notificării poate trage mai tare decât mesajul, odată ce mesajul e așteptat. Surpriza reaprinde semnalul.",
		signature: "„Am nevoie de dopamină” spus despre o plăcere. Dacă ar fi plăcere, sațietatea te-ar opri. Wanting-ul nu se satură la fel.",
		recognize: "Urmărești, dar fața nu arată plăcere când primești. Asta e wanting fără liking.",
		design: "Fă recompensa previzibilă dacă vrei să stingi urmărirea. Surpriza este motorul, nu conținutul.",
		refuse: "Nu proiecta surpriză pe o recompensă care nu mai place, și nu numi asta fericire.",
		limits: "Dopamina face și alte lucruri: mișcare, saliență, învățare. A reduce totul la RPE este tot un manual. Este însă manualul bun, nu cel cu rezervorul de plăcere.",
		tags: [
			"schultz",
			"berridge",
			"rpe",
			"wanting",
			"liking",
			"dopamina",
			"1997"
		],
		related: [
			"rpe",
			"wanting-liking",
			"recompensa-variabila",
			"dependenta-dezbatere"
		],
		protocols: [{
			cite: "Schultz, Dayan, Montague, Science, 1997",
			n: "înregistrări pe neuron",
			result: "Fazic: plus când recompensa depășește predicția, minus când o ratează. Semnalul se mută pe predictor.",
			status: "ține"
		}, {
			cite: "Berridge & Robinson",
			n: "leziuni și farmacologie",
			result: "Dopamina poate fi scoasă și plăcerea facială rămâne. Urmărirea cade. Wanting ≠ liking.",
			status: "ține"
		}]
	}),
	study$1({
		id: "protocol-arnsten",
		node: "pfc",
		title: "Stresul nu stinge cortexul. Îi schimbă modul",
		kicker: "Arnsten, Nature Reviews Neuroscience, 2009",
		summary: "Prefrontalul dorsolateral ține informația prin conexiuni recurente, dependente de un nivel potrivit de noradrenalină și dopamină. Sub stres acut, catecolaminele urcă, canalele se deschid, reprezentarea cade. Câștigă amigdala și striatul, care în stres funcționează bine.",
		mechanism: "Nu e un întrerupător pus de amigdală. Este o chimie: prea multă noradrenalină pe receptori alfa-1 și prea multă dopamină pe D1 deschid canale HCN, prin cAMP, și neuronii prefrontali nu mai își țin semnalul. Reflexul și obiceiul rămân. De aceea sub frică alegi rapid și greșit, deși „știi” regula când ești liniștit.",
		substrate: "Arnsten descrie exact această cascadă. Cortizolul, pe durată mai lungă, întărește amigdala și subțiază funcția prefrontală. Nu o șterge.",
		evidence: "Review-ul din 2009 este sinteza de citat. Datele sunt din fiziologie pe animal și din sarcini pe om sub stres. Nu dintr-un tweet.",
		signature: "Știi regula și, cu pulsul sus, faci opusul. Apoi îți construiești motivul.",
		recognize: "Dacă performanța cade doar când ești activat, nu când recitești regula pe hârtie, modul s-a schimbat.",
		design: "Mută decizia în afara vârfurilor de catecolamine. Scrie regula acolo unde mâna ajunge înaintea pulsului.",
		refuse: "Nu lua decizii de la oameni pe care îi ții în alarmă și nu numi rezultatul caracterul lor.",
		limits: "Un stres moderat poate și ascuți. Curba e inversată în U, nu o prăpastie. „Orice emoție stinge cortexul” este fals.",
		tags: [
			"arnsten",
			"noradrenalina",
			"hcn",
			"stres",
			"prefrontal",
			"2009"
		],
		related: [
			"deturnare-amigdala",
			"control-executiv",
			"axa-stres"
		],
		protocols: [{
			cite: "Arnsten, Nat. Rev. Neurosci., 2009",
			n: "sinteză de fiziologie",
			result: "Stresul acut scoate prefrontalul din modul de lucru prin catecolamine și canale HCN. Amigdala și obiceiul rămân online.",
			status: "ține"
		}]
	}),
	study$1({
		id: "protocol-centola",
		node: "dmn",
		title: "Unele comportamente nu sar prin străini",
		kicker: "Centola, Science, 2010",
		summary: "O informație simplă poate circula prin legături slabe. Un comportament costisitor, nu. Centola a arătat că adoptarea unui comportament de sănătate s-a întins mai bine în rețele grupate, unde același om primea semnalul de la mai mulți cunoscuți, decât în rețele întinse, la întâmplare.",
		mechanism: "Contagiunea complexă: pragul nu e un singur contact. E redundanța. Granovetter explica de ce legăturile slabe aduc noutăți. Centola explică de ce noutatea nu ajunge ca să schimbi un comportament. Îți trebuie mai multe confirmări din oameni care seamănă între ei.",
		substrate: "Experiment online pe rețele construite, nu pe un creier. Diferența este de topologie: clustering versus legături lungi.",
		evidence: "Science, 2010. Rezultatul a fost replicat în alte comportamente și în modele. Nu spune că zvonul are nevoie de clustering. Spune că obiceiul da.",
		signature: "Un mesaj trimis la cât mai mulți străini, și mirarea că nimeni nu și-a schimbat comportamentul.",
		recognize: "Dacă adopția apare doar după al doilea și al treilea semnal din același cerc, e contagiune complexă.",
		design: "Pentru un comportament: densitate locală, nu reach. Pentru o știre: legătura slabă ajunge, și tocmai de aceea zvonul o ia înaintea obiceiului bun.",
		refuse: "Nu confunda impresia de audiență cu schimbarea unui comportament.",
		limits: "Nu orice comportament are același prag. Unele se iau dintr-un singur model prestigios. Protocolul spune să măsori pragul, nu să-l presupui unu.",
		tags: [
			"centola",
			"complex",
			"clustering",
			"granovetter",
			"prag",
			"science"
		],
		related: [
			"contagiune-complexa",
			"praguri",
			"protocol-brady"
		],
		protocols: [{
			cite: "Centola, Science, 2010",
			n: "rețele experimentale online",
			result: "Comportamentul de sănătate s-a întins mai departe în rețele grupate decât în rețele aleatorii cu aceleași legături.",
			status: "ține"
		}]
	})
];
var part8 = [
	{
		id: "amplificare-vizuala",
		domain: "protocol",
		node: "amy",
		title: "Fața de frică primește plus vizual doar dacă amigdala e întreagă",
		kicker: "Vuilleumier, Nature Neuroscience, 2004",
		summary: "Fețele de frică urcă activarea în cortexul vizual. Dacă amigdala e lezată, plusul dispare, deși cortexul vizual e intact. Fața tot se vede. Nu se vede mai tare.",
		mechanism: "Protocolul pune fețe de frică sau neutre în poziție relevantă sau irelevantă pentru sarcină. Toți subiecții, inclusiv cei cu leziuni, au urcat fusiformul când fața era relevantă. Doar frica a mai adăugat un plus în fusiform și occipital, și doar dacă amigdala funcționa. Leziunea de hipocamp nu a șters plusul. Deci amigdala nu este ochiul și nu stinge judecata. Este câștigul pe care frica îl pune peste reprezentarea vizuală.",
		substrate: "Amigdală către cortex vizual, la distanță. Pacienții au scleroză de lob temporal medial. Cortexul vizual, structural, era întreg.",
		evidence: "Vuilleumier, Richardson, Armony, Driver și Dolan, Nature Neuroscience, 2004, 7:1271–1278. 26 de pacienți și 13 controale. Relația a fost și parametrică: cu cât leziunea de amigdală era mai mare, cu atât plusul emoțional din fusiform era mai mic.",
		signature: "Ții minte fața și nu ții minte cifra scrisă lângă ea.",
		recognize: "Dacă poți redesena cadrul și nu poți restabili propoziția, cadrul a primit banda.",
		design: "Cifra înaintea cadrului, la fel de mare. Nu în competiție cu o față de frică.",
		refuse: "Nu acoperi un dosar subțire cu o față care se prelucrează mai tare decât faptele.",
		limits: "Sunt pacienți, fețe de frică, nu un flux de clipuri. Lucrarea nu măsoară o cale de 12 milisecunde și nu arată un cortex stins.",
		tags: [
			"vuilleumier",
			"fusiform",
			"frica",
			"leziune",
			"vedere"
		],
		related: [
			"deturnare-amigdala",
			"protocol-sm",
			"salienta"
		],
		protocols: [{
			cite: "Vuilleumier et al., Nat. Neurosci., 2004, 7:1271",
			n: "26 pacienți cu scleroză temporală medială + 13 controale",
			status: "ține",
			result: "Plusul vizual pentru frică lipsește când amigdala e lezată și rămâne când e lezat doar hipocampul. Relevanța sarcinii urcă fusiformul la toți."
		}]
	},
	{
		id: "kuleshov",
		domain: "protocol",
		node: "ins",
		title: "Tăietura mută frica, nu bucuria",
		kicker: "Barratt 2016 · Calbi 2017 · EEG 2019",
		summary: "Aceeași față neutră, alt context. Frica mută judecata. Bucuria, în replicarea din 2017, nu se deosebește de contextul neutru. Legenda că orice tăietură rescrie orice emoție este mai mare decât datele.",
		mechanism: "Pelicula originală a lui Kuleshov s-a pierdut. Protocolul modern arată o față neutră după o scenă și cere valență, arousal și o categorie. Barratt, 2016, cu 36 de oameni și 24 de secvențe pe 6 contexte, a găsit că categoria aleasă tinde să urmeze contextul. Eye-tracking-ul nu a arătat diferențele așteptate între emoții pe zonele feței. Calbi, 2017, a găsit efectul pe valență și arousal în condiția de frică, nu în cea de bucurie. EEG-ul din 2019 vede N170 și LPP sensibile la congruență, iar autorii citesc asta ca o așteptare pusă de context, nu ca o schimbare a perceptului feței.",
		substrate: "Nu există un centru al tăieturii. Este atribuire: scena pregătește o categorie, fața ambiguă o primește. Nu s-a arătat că pixelii feței se schimbă în cortexul vizual.",
		evidence: "Calbi și colegii, Frontiers in Psychology, 2017: contextul de frică a urcat scorul mediu cu 1,29 puncte față de neutru (β = 1,29, SE = 0,2, t = 5,9, p < 0,0001). Contextul vesel: β = 0,33, t = 1,4, p = 0,17. Scientific Reports, 2019: valența în frică, −0,93 față de neutru (p = 0,0001); arousal, +0,79 (p = 0,005). Vesel contra neutru pe valență, p = 0,35.",
		signature: "Scoți cadrul de dinainte și emoția feței cade. Dacă scena era veselă, căderea e mică.",
		recognize: "Acoperă contextul. Dacă verdictul nu stă pe față singură, era al tăieturii. Nu te aștepta la același efect pentru bucurie.",
		design: "Scena întreagă, nu cuplul care forțează cauza. Sunet neutru când vrei judecată.",
		refuse: "Nu lipi o față reală de un context care îi inventează vina.",
		limits: "Efectul e pe fețe neutre, de laborator. Nu rescrie o expresie clară. Nu a fost măsurat ca mărime pe un feed.",
		tags: [
			"kuleshov",
			"barratt",
			"calbi",
			"taietura",
			"frica",
			"eeg"
		],
		related: [
			"amplificare-vizuala",
			"heuristica-afect",
			"transport-narativ"
		],
		protocols: [
			{
				cite: "Barratt et al., Perception, 2016, 45:847",
				n: "36 de oameni, 24 de secvențe, 6 contexte, eye-tracking",
				status: "mic",
				result: "Categoria urmează contextul. Privirea pe față nu a arătat diferența așteptată între emoții."
			},
			{
				cite: "Calbi et al., Front. Psychol., 2017",
				n: "față neutră după frică, neutru sau bucurie",
				status: "ține",
				result: "Frica: +1,29 puncte față de neutru. Bucuria nu se deosebește de neutru (p = 0,17)."
			},
			{
				cite: "Calbi et al., Sci. Rep., 2019",
				n: "EEG, N170 și LPP",
				status: "contestat",
				result: "Valență în frică: −0,93. Autorii spun că e așteptarea pusă de context, nu emoția citită de pe față."
			}
		]
	},
	{
		id: "gol-curiozitate",
		domain: "protocol",
		node: "acc",
		title: "Curiozitatea se plătește, nu s-a măsurat ca durere",
		kicker: "Kang, Psychological Science, 2009",
		summary: "Oamenii cheltuiesc jetoane și timp ca să afle un răspuns inutil, mai ales când sunt curioși. Caudatul se activează la anticipare. Teoria că golul doare este o teorie, nu un scor de durere.",
		mechanism: "Loewenstein, 1994, a descris golul de informație. Kang și colegii au pus întrebări de cultură generală în scanner. Curiozitatea la citirea întrebării a covariat cu regiuni caudate legate de anticiparea recompensei. Apoi oamenii au plătit, în jetoane sau în așteptare, ca să vadă răspunsul. Memoria, la 1–2 săptămâni, a fost mai bună pentru răspunsurile care îi curiosaseră, în special când ghiciseră greșit. Bromberg-Martin și Hikosaka, la macac, au arătat că neuronii dopaminergici care semnalează câtă apă vine semnalează și că urmează informație despre apă. Un titlu care promite un număr și nu îl dă are aceeași structură. Nu are același n.",
		substrate: "Caudat la anticiparea răspunsului, la om, în Kang 2009. Mezencefal dopaminergic, la macac, pentru informația anunțată. Nu cita un cingulat al mâncărimii: nu e în protocolul ăsta.",
		evidence: "Kang, Hsu, Krajbich, Loewenstein, McClure, Wang și Camerer, Psychological Science, 2009. Bromberg-Martin și Hikosaka, Neuron, 2009, 63:119–126. Gruber, Gelman și Ranganath, Neuron, 2014, leagă starea de curiozitate de mezencefal și de memorie, inclusiv pentru material întâmplător. Nu pun un n pentru 2014: nu l-am recitit acum în sursă.",
		signature: "Stai până afli și, după, nu poți spune la ce îți folosește.",
		recognize: "Dacă nu poți formula ce ai învăța și tot nu ieși, produsul e gaura, nu faptul.",
		design: "Faptul în titlu, când faptul e util. Suspansul rămâne pentru ficțiunea pe care omul a cerut-o.",
		refuse: "Nu deschide o gaură pe care nu o umpli cu ceva ce omul ar fi vrut și la rece.",
		limits: "Niciunul dintre studiile astea nu e pe un titlu de rețea. Saltul este de structură. „Doare” nu a fost măsurat cu o scală de durere.",
		tags: [
			"kang",
			"curiozitate",
			"caudat",
			"loewenstein",
			"informatie",
			"macac"
		],
		related: [
			"zeigarnik",
			"rpe",
			"aproape-ratat"
		],
		protocols: [{
			cite: "Kang et al., Psychol. Sci., 2009",
			n: "întrebări de cultură generală, apoi jetoane sau timp de așteptare",
			status: "ține",
			result: "Curiozitatea covariază cu caudatul. Oamenii plătesc ca să afle. Răspunsul se ține minte mai bine la 1–2 săptămâni, mai ales după un ghic greșit."
		}, {
			cite: "Bromberg-Martin & Hikosaka, Neuron, 2009, 63:119",
			n: "macaci, informație despre mărimea apei",
			status: "ține",
			result: "Aceiași neuroni dopaminergici semnalează apa așteptată și informația așteptată. Nu e un studiu pe oameni."
		}]
	},
	{
		id: "aproape-ratat",
		domain: "protocol",
		node: "str",
		title: "Aproape-câștigul e neplăcut și tot te face să mai joci",
		kicker: "Clark, Neuron, 2009",
		summary: "La un slot, near-miss-ul se simte mai rău decât un ratat clar. Dorința de a continua urcă doar dacă tu ai aranjat jocul. Striatul răspunde ca la un câștig, fără câștig.",
		mechanism: "Clark, Lawrence, Astley-Jones și Gray au comparat near-miss cu full-miss. Evaluarea afectivă și pofta de joc s-au despărțit: aproape-câștigul e mai puțin plăcut, dar crește dorința de a juca. Creșterea dorinței a fost limitată la încercările cu control personal. Fără control, pofta nu urcă la fel. Un clip tăiat înainte de răspuns nu este acest experiment. Împrumută doar structura: eșec aproape de țintă, plus senzația că tu ai tras.",
		substrate: "Striat ventral și insulă anterioară, regiuni care răspund și la câștigul în bani. Cingulatul rostral a variat cu controlul personal. Nu rezultă că eroarea de predicție e pozitivă. Rezultă că un eșec apropiat recrutează circuite de câștig și, separat, e trăit urât.",
		evidence: "Neuron, 2009, 61:481–490. Abstractul este explicit: mai puțin plăcut, mai multă dorință, doar cu control personal. Extensia la „aproape ai înțeles clipul” este analogie, marcată ca atare.",
		signature: "Nu ai aflat nimic și tot simți că următoarea tragere e cea bună, pentru că tu ai apăsat.",
		recognize: "Scrie propoziția pe care ai câștigat-o. Dacă e goală, nu ai progres. Ai un near-miss. Întreabă cine a tras.",
		design: "Răspunsul în aceeași unitate în care a fost promis. Fără un buton de control care nu controlează nimic.",
		refuse: "Nu tăia la 90 la sută și nu da un gest de control fals ca să crești pofta.",
		limits: "Slot, voluntari, nu o sesiune de video. Dorința de a continua nu înseamnă că aproape-câștigul place.",
		tags: [
			"clark",
			"near",
			"slot",
			"striat",
			"control",
			"insula"
		],
		related: [
			"gol-curiozitate",
			"rpe",
			"wanting-liking"
		],
		protocols: [{
			cite: "Clark et al., Neuron, 2009, 61:481",
			n: "slot simplificat, cu și fără control personal",
			status: "ține",
			result: "Near-miss: mai puțin plăcut decât ratatul clar, dar mai multă poftă de joc doar când subiectul a aranjat el jocul. Striatul și insula răspund ca la câștig."
		}]
	},
	{
		id: "o-singura-fata",
		domain: "protocol",
		node: "ins",
		title: "O fată identificată ia banii statisticii",
		kicker: "Small, Loewenstein & Slovic, OBHDP, 2007",
		summary: "O victimă cu nume primește mai mulți bani decât o statistică. Dacă le pui împreună, statistica nu urcă mila. O coboară pe cea pentru față. Lecția despre bias a redus darea, nu a echilibrat-o.",
		mechanism: "Identifiabilitatea concentrează afectul. Deliberarea, în studiul lor, nu a mutat mila către număr. A tăiat mila către persoană. De aceea un cadru cu o față și o cifră în același ecran poate scoate cifra din joc și, mai rău, poate strica și fața, dacă cifra e citită ca „oricum nu contează cât dau”. Efectul nu spune că un caz nu merită ajutor. Spune că fața falsifică proporția, iar predica despre bias nu repară proporția.",
		substrate: "Nu e un fMRI. Este o decizie de donație. Fața intră pe afect. Statistica cere comparație și pierde banda.",
		evidence: "Organizational Behavior and Human Decision Processes, 2007, 102:143–153. În analiza raportată cu F(1,115): victima identificabilă a primit în medie 2,12 dolari, cea statistică 1,21, F = 6,75, p < 0,05, eta pătrat parțial 0,06. Intervenția care explica biasul a redus donațiile (1,31 contra 2,00), F = 4,15, p < 0,05. Interacțiunea F = 5,32. Efectul e mic ca varianță explicată și clar ca direcție.",
		signature: "După un caz vorbești ca și cum ai văzut clasa întreagă.",
		recognize: "Cere numitorul înainte să muți furia sau banii. Dacă numitorul îți scade mila și nu îți crește grija pentru număr, e exact rezultatul lor.",
		design: "Fața și frecvența, cu frecvența la fel de lizibilă. Nu o lecție care doar rușinează mila.",
		refuse: "Nu folosi o suferință reală ca să vinzi un fenomen pe care numărul nu-l ține.",
		limits: "Donații de laborator și de teren, dolari puțini, nu o politică publică. Eta 0,06 înseamnă efect mic. Un caz poate fi, moral, suficient. Protocolul nu spune să ignori omul.",
		tags: [
			"small",
			"victima",
			"donatie",
			"statistica",
			"fata",
			"2dolari"
		],
		related: [
			"disponibilitate",
			"heuristica-afect",
			"amplificare-vizuala"
		],
		protocols: [{
			cite: "Small, Loewenstein & Slovic, OBHDP, 2007, 102:143",
			n: "F(1,115); medii 2,12 $ contra 1,21 $",
			status: "ține",
			result: "Identificabilul primește mai mult. Eta pătrat parțial 0,06. Lecția despre bias a scăzut darea către față și nu a crescut-o către statistică."
		}]
	},
	{
		id: "efect-adormit",
		domain: "protocol",
		node: "hip",
		title: "Avertismentul moare dacă vine după, separat",
		kicker: "Kumkale & Albarracín, Psychological Bulletin, 2004",
		summary: "Mesajul cu o sursă slabă poate convinge mai tare mai târziu, nu mai devreme. Meta-analiza nu spune că orice avertisment se uită. Spune în ce condiții se întâmplă.",
		mechanism: "Efectul adormit: imediat, indiciul de reducere (sursa nu e credibilă) ține persuasiunea jos. Mai târziu, dacă indiciul și argumentul s-au desprins, persuasiunea urcă. Kumkale și Albarracín au strâns 24 de rapoarte, 72 de seturi de date. Creșterea a fost mai clară când și mesajul, și indiciul avuseseră un impact inițial tare, când omul avea abilitatea și motivația să se gândească, și când indiciul venea după mesaj, nu înainte. Un „reclamă” scris mic, după cadru, este mai aproape de condiția în care efectul apare. Un avertisment împletit în fiecare propoziție, nu.",
		substrate: "Memoria sursei cade altfel decât familiaritatea mesajului. Nu e un circuit unic. Este o desprindere între două urme.",
		evidence: "Psychological Bulletin, 2004, 130(1):143–172. 72 de seturi. Efectul nu e universal. Este condiționat, și condiția cea mai favorabilă e indiciul după mesaj, la oameni care au procesat.",
		signature: "Peste zile repeți scena și nu mai știi de ce nu trebuia crezută.",
		recognize: "Dacă ții lovitura și ai pierdut reducerea, reducerea a fost pusă separat, după.",
		design: "Limita în aceeași propoziție cu afirmația, nu în credits.",
		refuse: "Nu pune avertismentul unde se uită și lovitura unde se ține minte.",
		limits: "Meta-analiza e pe persuasiune de laborator, nu pe un montaj viral. Dacă indiciul nu a avut impact la început, nu are ce să se desprindă.",
		tags: [
			"sleeper",
			"kumkale",
			"albarracin",
			"sursa",
			"meta",
			"avertisment"
		],
		related: [
			"adevar-iluzoriu",
			"influenta-continua",
			"o-singura-fata"
		],
		protocols: [{
			cite: "Kumkale & Albarracín, Psychol. Bull., 2004, 130:143",
			n: "24 de rapoarte, 72 de seturi de date",
			status: "ține",
			result: "Persuasiunea urcă în timp când mesajul și indiciul au avut impact inițial, iar indiciul a venit după mesaj, la oameni care puteau să se gândească."
		}]
	},
	{
		id: "inca-unul",
		domain: "protocol",
		node: "pfc",
		title: "„Încă unul” nu are un n pe sesiunea de video",
		kicker: "Modelul e real. Măsura pe clip nu e publicată aici",
		summary: "Discounting-ul hiperbolic și costul scufundat sunt literare serioase. Că o sesiune de video le instanțiază cu o mărime anume nu este un rezultat pe care să-l pot cita fără să inventez.",
		mechanism: "Ainslie și Mazur descriu o hiperbolă: recompensa apropiată e supra-ponderată față de costul care stă peste câteva minute. Arkes și Blumer, 1985, au arătat că banii deja cheltuiți trag continuarea, deși nu se recuperează. Ambele predic că „încă unul” se simte mic și că minutele deja date fac ieșirea să pară pierdere. Predicția nu este o măsurătoare a unei aplicații. Unde nu am un n, nu pun un procent de oameni care nu se opresc.",
		substrate: "Valoarea imediată înclină evaluarea. Oprirea e un act separat. Nu atribui un vârf de striat unei sesiuni pe care nimeni nu a scanat-o în protocolul citat.",
		evidence: "Arkes și Blumer, Organizational Behavior and Human Decision Processes, 1985, pe costul scufundat. Hiperbola este un model de alegere, nu un experiment cu autoplay. Clark 2009, pe slot, este cea mai apropiată măsurătoare de „mai vreau o tură”, și e legată de control personal, nu de un feed.",
		signature: "Spui că acesta e ultimul și nu există un moment în care chiar ai ales ora.",
		recognize: "Dacă motivul să rămâi e că ai stat deja, costul scufundat e ipoteza. Nu e, încă, un diagnostic.",
		design: "Continuarea cere un gest. Ieșirea nu. Asta schimbă implicitul. Nu pretinde că ai măsurat câți se opresc.",
		refuse: "Nu face din continuat drumul fără gest.",
		limits: "Nu cita un procent de sesiune. Nu există în dosarul ăsta. Mecanismul e o ipoteză legată de două literaturi, nu un efect de clip.",
		tags: [
			"inca",
			"scufundat",
			"arkes",
			"hiperbola",
			"sesiune"
		],
		related: [
			"aproape-ratat",
			"scroll-infinit",
			"protocol-libet"
		],
		protocols: [{
			cite: "Arkes & Blumer, OBHDP, 1985",
			n: "cost scufundat, nu video",
			status: "ține",
			result: "Banii deja cheltuiți cresc continuarea, deși nu se mai întorc."
		}, {
			cite: "Aplicarea la „încă un clip”",
			n: "fără protocol publicat în dosarul ăsta",
			status: "contestat",
			result: "Structura seamănă. Mărimea pe o sesiune de video nu este citată, ca să nu fie inventată."
		}]
	}
];
function study(row) {
	return {
		domain: "protocol",
		...row
	};
}
var part9 = [
	study({
		id: "protocol-replicare",
		node: "pfc",
		title: "Efectul publicat era, în medie, dublu",
		kicker: "Open Science Collaboration, Science, 2015",
		summary: "O sută de studii din trei reviste de psihologie au fost refăcute cu putere mai mare. 97% din originale erau semnificative. 36% din replicări au rămas semnificative. Efectul mediu a căzut de la r = 0,403 la r = 0,197.",
		mechanism: "Nu e o conspirație a unei discipline. Este flexibilitatea dinainte de a bloca analiza, plus reviste care publică surpriza. Puterea originală prezice replicarea mai bine decât numele laboratorului. Dacă presupui că originalele n-au părtinire și le combini cu replicările, rămân semnificative 68%.",
		substrate: "Nu e un circuit. Este o proprietate a literaturii: efectul tipărit nu este efectul pe care îl vei găsi data viitoare.",
		evidence: "Science, 2015, 349, aac4716. 47% din efectele originale au căzut în intervalul de 95% al replicării. Echipele au judecat subiectiv că 39% au replicat rezultatul. Abaterea standard a replicărilor a fost 0,257, mai largă decât 0,188 la originale.",
		signature: "Un slide cu p < 0,05 și fără interval, predat ca lege.",
		recognize: "Dacă fișa nu spune ce s-a întâmplat la replicare, nu ai un mecanism. Ai un număr norocos.",
		design: "Învață mărimea care a supraviețuit, nu steaua din articolul întâi. Cere preregistrarea când decizia contează.",
		refuse: "Nu vinde un efect de laborator din 1996 ca pe o constantă a omului.",
		limits: "36% nu înseamnă că 64% din psihologie e fals. Înseamnă că pragul de semnificație, singur, nu călătorește. Unele eșecuri sunt de protocol, nu de idee.",
		tags: [
			"replicare",
			"nosek",
			"osc",
			"reproducere",
			"criza",
			"science"
		],
		related: [
			"protocol-ego",
			"protocol-priming",
			"protocol-mituri"
		],
		protocols: [{
			cite: "Open Science Collaboration, Science, 2015",
			n: "100 de studii, trei reviste",
			result: "Semnificative: 97% originale, 36% replicări. r mediu 0,403 → 0,197. 47% din efectele originale în intervalul replicării.",
			status: "ține"
		}]
	}),
	study({
		id: "protocol-backfire",
		node: "pfc",
		title: "Corecția nu îi face, de regulă, mai greșiți",
		kicker: "Nyhan & Reifler, 2010 · Wood & Porter, 2019",
		summary: "Backfire-ul spune că un fapt care îți lovește tabăra te împinge și mai departe de fapt. Nyhan și Reifler l-au văzut în unele condiții, inclusiv pe armele din Irak. Wood și Porter au testat 52 de corecții pe peste 10.100 de oameni și nu au găsit niciuna care să dea backfire.",
		mechanism: "Identitatea poate face corecția să doară și să fie respinsă. Asta nu e același lucru cu a te mișca în direcția opusă. În eșantioanele mari, oamenii se apropie de fapt, inclusiv când faptul le contrazice tabăra. Refuzul rămâne. Inversarea nu e legea.",
		substrate: "Nu e amigdala care „închide cortexul”. Este motivația de a proteja o identitate, măsurată pe atitudini, nu pe un scaner.",
		evidence: "Wood și Porter, Political Behavior, 2019, 41:135–163. Cinci experimente, peste 10.100 de subiecți, 52 de teme polarizate. Nicio corecție nu a produs backfire. Nyhan și Reifler, 2010, rămân cazul din care a plecat legenda, nu meta-rezultatul.",
		signature: "Sfatul „nu corecta, că se înrăutățește”, dat fără N.",
		recognize: "Dacă după corecție media se mișcă spre fapt, nu ai backfire. Ai rezistență, poate, și totuși o mișcare.",
		design: "Corectează clar, o dată, cu sursa. Nu evita faptul de frica unei inversări pe care eșantionul mare nu o arată.",
		refuse: "Nu folosi frica de backfire ca motiv să lași o minciună necitată.",
		limits: "Oamenii nu devin automat de acord. Se mișcă, în medie, spre enunțul factual. Încrederea, votul și identitatea sunt alte variabile. Un studiu vechi, mic, poate încă găsi inversarea. Nu e regula.",
		tags: [
			"backfire",
			"nyhan",
			"reifler",
			"wood",
			"porter",
			"corectie",
			"fapt"
		],
		related: [
			"influenta-continua",
			"protocol-fals",
			"inoculare",
			"protocol-numeracy"
		],
		protocols: [{
			cite: "Nyhan & Reifler, Polit. Behav., 2010",
			n: "patru experimente, unele cu inversare",
			result: "Pe unele condiții, conservatorii cărora li s-a spus că nu s-au găsit arme în Irak au devenit mai siguri că se găsiseră.",
			status: "contestat"
		}, {
			cite: "Wood & Porter, Polit. Behav., 2019",
			n: "peste 10.100 de oameni, 52 de teme, cinci experimente",
			result: "Nicio corecție nu a dat backfire. În medie, oamenii s-au mișcat spre fapt, inclusiv împotriva taberei.",
			status: "ține"
		}]
	}),
	study({
		id: "protocol-burger",
		node: "pfc",
		title: "150 de volți, oprit din etică, tot obediență",
		kicker: "Burger, American Psychologist, 2009",
		summary: "Burger n-a mai urcat până la 450 V. S-a oprit la 150, punctul unde victima protestează prima oară. 70% dintre cei 70 de adulți ar fi continuat. La Milgram, în punctul echivalent, erau 82,5%. Diferența nu a fost semnificativă.",
		mechanism: "150 V este, în datele lui Milgram, un prag de neîntoarcere: 79% dintre cei care treceau de protestul de acolo mergeau până la capătul generatorului. De aceea o oprire etică tot informează. Modelul care refuză în fața ta nu a redus clar obediența, contrar așteptării. Bărbații și femeile nu au diferit.",
		substrate: "Nu există centrul obedienței. Este o scară de pași, o autoritate în halat și o responsabilitate împinsă în sus. Burger a mai spus de trei ori că poți pleca și tot primești banii.",
		evidence: "American Psychologist, 2009, 64(1):1–11. Replicare parțială a experimentului 5, oprită la 150 V. 70 de adulți. 70% continuați, față de 82,5% la Milgram după primul protest. Empatia și dorința de control au avut o urmă. Genul, nu.",
		signature: "„Azi nu s-ar mai întâmpla”, spus fără să deschizi articolul din 2009.",
		recognize: "Dacă procedura crește în pași mici și nimeni vizibil nu refuză, ești în camera lui Milgram, nu în caracterul cuiva.",
		design: "Dreptul de a opri, spus concret, și un refuz vizibil care chiar schimbă norma. Un model slab nu a ajuns.",
		refuse: "Nu construi scara. Nu trata 65% sau 70% ca pe o esență a omului. Este o cameră.",
		limits: "Nu s-a măsurat capătul de 450 V. Estimarea se sprijină pe faptul că, la Milgram, cine trecea de 150 mergea de obicei până la capăt. Ecranarea clinică schimbă eșantionul față de anii 1960.",
		tags: [
			"burger",
			"milgram",
			"150",
			"obedienta",
			"2009",
			"replicare"
		],
		related: [
			"obedienta",
			"protocol-milgram",
			"autoritate"
		],
		protocols: [{
			cite: "Burger, Am. Psychol., 2009, 64:1",
			n: "70 de adulți, oprire la 150 V",
			result: "70% ar fi continuat după protest. La Milgram, 82,5% treceau de același punct. Diferența nu e semnificativă. Genul nu a contat.",
			status: "ține"
		}, {
			cite: "Milgram, prin Burger, punctul de neîntoarcere",
			n: "dintre cei care treceau de 150 V",
			result: "79% mergeau până la 450 V. De aici justificarea de a opri replicarea la primul protest.",
			status: "ține"
		}]
	}),
	study({
		id: "protocol-latane",
		node: "acc",
		title: "Tu ajuți mai rar. Cineva, totuși, intervine",
		kicker: "Darley & Latané, 1968 · Philpot, 2020",
		summary: "În cabină, dacă credeai că ești singur cu victima, 85% au raportat criza înainte să se termine. Dacă mai credeai că ascultă patru oameni, 31%. În 219 conflicte reale, filmate, cel puțin un trecător a intervenit în 90,9% din cazuri.",
		mechanism: "Cele două cifre nu se bat. Prima este probabilitatea ta, care scade când responsabilitatea se împarte și când nu vezi pe nimeni acționând. A doua este probabilitatea că există măcar unul. Mai mulți martori pot scădea șansa fiecăruia și urca șansa că grupul produce un intervenient. Apatia nu e explicația: cei care n-au sunat tremurau.",
		substrate: "Conflict de cingulat: știi că e urgență și cauți dacă îți aparține. În stradă nu e o cabină. Oamenii se văd. Intervenția se poate copia.",
		evidence: "Darley și Latané, Journal of Personality and Social Psychology, 1968, 8:377–383. 72 de studenți NYU, 59 femei și 13 bărbați. Doi n-au crezut criza. Analiza pe 70. Înainte de sfârșitul crizei: 11/13 la doi oameni (85%, 52 s), 16/26 la trei (62%, 93 s), 4/13 la șase (31%, 166 s). Până la minutul șase, toți cei singuri cu victima au raportat. În grupul de șase, 62%. Philpot și colegii, American Psychologist, 2020, 75:66–75: 219 clipuri CCTV din Marea Britanie, Olanda și Africa de Sud. 90,9% cu măcar un intervenient. Media, 3,76 intervenienți (SD 3,01). Mai mulți martori, mai mare șansa ca cineva să intre.",
		signature: "„Efectul martorului: nimeni nu ajută.” Jumătate de propoziție, folosită ca lege.",
		recognize: "Întreabă ce e măsurat: probabilitatea unei persoane, sau faptul că cineva din cadru face ceva.",
		design: "Adresează un om, nu mulțimea. „Tu, cu geaca verde.” Scoți difuzia. Nu convinge oamenii că ajutorul e rar: în stradă, datele spun opusul.",
		refuse: "Nu folosi legenda ca să lași o urgență fără un nume strigat.",
		limits: "Cabina din 1968 nu e trotuarul din 2019. CCTV-ul e pe conflicte publice, nu pe un om căzut într-un apartament. 90,9% înseamnă că cineva încearcă ceva, nu că victima e salvată.",
		tags: [
			"latane",
			"darley",
			"philpot",
			"martor",
			"spectator",
			"cctv",
			"difuzie"
		],
		related: [
			"spectator",
			"conformitate",
			"protocol-asch"
		],
		protocols: [{
			cite: "Darley & Latané, JPSP, 1968",
			n: "70 analizați, din 72",
			result: "Raportare în timpul crizei: 85% singur cu victima, 62% cu încă unul, 31% când mai credeai că sunt patru. Timpi medii: 52 s, 93 s, 166 s.",
			status: "ține"
		}, {
			cite: "Philpot et al., Am. Psychol., 2020",
			n: "219 conflicte CCTV, trei țări",
			result: "Măcar un intervenient în 90,9% din clipuri. Media 3,76. Mai mulți martori au urcat, nu au coborât, șansa ca cineva să intre.",
			status: "ține"
		}]
	}),
	study({
		id: "protocol-loftus",
		node: "hip",
		title: "Verbul a scris viteza și a inventat cioburi",
		kicker: "Loftus & Palmer, 1974",
		summary: "Același film. „Smashed” a dat 40,8 mph. „Contacted”, 31,8. O săptămână mai târziu, 16 din 50 au văzut cioburi care nu existau, dacă verbul fusese smashed. După hit, 7 din 50.",
		mechanism: "Întrebarea de după eveniment intră în reconstrucție. Nu e doar o părtinire de răspuns pe loc: în al doilea experiment, oamenii au raportat un detaliu absent. Memoria episodică nu e banda. Este ultima versiune coerentă.",
		substrate: "Hipocampul leagă episoade, nu păstrează un fișier sigilat. Sugestia de după eveniment se poate integra în relatare. Nu s-a măsurat aici ștergerea sinapsei.",
		evidence: "Journal of Verbal Learning and Verbal Behavior, 1974, 13:585–589. Experimentul 1: 45 de studenți, câte 9 pe verb, șapte filme. Medii: smashed 40,8, collided 39,3, bumped 38,1, hit 34,0, contacted 31,8. F′(5,55) = 4,65, p < 0,005. Experimentul 2: 150 de studenți, câte 50. O săptămână mai târziu, cioburi absente din film: smashed 16/50 (32%), hit 7/50 (14%), fără întrebare de viteză 6/50 (12%). Viteza reestimată: smashed 10,46 mph față de hit 8,00, t(98) = 2,00, p < 0,05.",
		signature: "„Țin minte clar” spus după o întrebare care conținea deja concluzia.",
		recognize: "Dacă întrebarea conține verbul violenței, relatarea nu mai e independentă de întrebare.",
		design: "Întrebări deschise, fără verb care clasează. Sursa întrebată separat de detaliu: ai văzut, sau ți s-a spus?",
		refuse: "Nu planta detalii într-o întrebare către un martor, un copil sau un om speriat și apoi numi răspunsul amintire.",
		limits: "Sunt filme scurte, studenți, nu un proces. Efectul arată că formularea mută relatarea. Nu spune ce procent din amintirile reale, de pe stradă, sunt inventate.",
		tags: [
			"loftus",
			"palmer",
			"memorie",
			"martor",
			"cioburi",
			"verb",
			"1974"
		],
		related: [
			"memorie-falsa",
			"reconsolidare",
			"protocol-drm"
		],
		protocols: [{
			cite: "Loftus & Palmer, 1974, exp. 1",
			n: "45 de studenți, 9 pe verb",
			result: "Smashed 40,8 mph, contacted 31,8, aceleași filme. p < 0,005.",
			status: "ține"
		}, {
			cite: "Loftus & Palmer, 1974, exp. 2",
			n: "150, câte 50; retest la o săptămână",
			result: "Cioburi inexistente: 16/50 după smashed, 7/50 după hit, 6/50 fără întrebare de viteză.",
			status: "ține"
		}]
	}),
	study({
		id: "protocol-drm",
		node: "hip",
		title: "Cuvântul care nu era pe listă",
		kicker: "Roediger & McDermott, 1995",
		summary: "Înveți bed, rest, awake. Nu înveți sleep. La recall imediat, sleep apare cu probabilitatea 0,40 în primul experiment și 0,55 în al doilea. Recunoașterea falsă ajunge lângă recunoașterea corectă. Nu a fost nevoie de un interogator.",
		mechanism: "Asocierea produce un cuvânt-capcană atât de activat încât sursa lui se pierde. Nu e sugestie externă, ca la Loftus. Este rețeaua semantică care completează. De aceea „țin minte senzația” nu separă itemul prezentat de itemul doar implicat.",
		substrate: "Hipocamp și cortex semantic. Eroarea e de sursă: semnalul de familiaritate există, episodul nu. Unele liste o produc masiv, altele aproape deloc.",
		evidence: "Journal of Experimental Psychology: Learning, Memory, and Cognition, 1995, 21:803–814. Experimentul 1: recall corect 0,65, momeală critică 0,40. Experimentul 2: recall corect 0,62, momeală 0,55, iar alarmele false la recunoaștere au fost comparabile cu loviturile corecte. Stadler, Roediger și McDermott, 1999: pe 36 de liste, window și sleep trec de 60% recall fals și de 80% recunoaștere falsă. Lista lui king: 10% recall fals, 27% recunoaștere falsă.",
		signature: "Încredere mare pe un detaliu pe care nimeni nu l-a spus, pentru că toate celelalte trăgeau într-acolo.",
		recognize: "Dacă amintirea e exact cuvântul care leagă lista, întreabă de sursă, nu de încredere. Încrederea urcă și pe momeli.",
		design: "Nu evalua un martor doar prin cât de sigur vorbește. Cere detalii care nu sunt implicate de restul poveștii.",
		refuse: "Nu trata o listă de indicii convergente ca pe o observare. Convergența fabrică momeala.",
		limits: "Sunt liste de cuvinte, nu autobiografie. Rata depinde de listă, de la 10% la peste 60%. Nu exporta 55% asupra amintirilor de viață.",
		tags: [
			"drm",
			"roediger",
			"mcdermott",
			"momeala",
			"falsa",
			"lista",
			"1995"
		],
		related: [
			"memorie-falsa",
			"protocol-loftus",
			"reconsolidare"
		],
		protocols: [
			{
				cite: "Roediger & McDermott, 1995, exp. 1",
				n: "liste de asociați, recall imediat",
				result: "Cuvântul neprezentat a fost reprodus cu probabilitatea 0,40. Cuvintele studiate, 0,65.",
				status: "ține"
			},
			{
				cite: "Roediger & McDermott, 1995, exp. 2",
				n: "set lărgit de liste",
				result: "Recall fals 0,55. La recunoaștere, alarma pe momeală a stat lângă răspunsul corect.",
				status: "ține"
			},
			{
				cite: "Stadler, Roediger & McDermott, 1999",
				n: "36 de liste normate",
				result: "Window și sleep peste 60% recall fals. King, 10%. Efectul nu e o constantă.",
				status: "mic"
			}
		]
	}),
	study({
		id: "protocol-somn-amigdala",
		node: "amy",
		title: "O noapte albă urcă amigdala cu 60%",
		kicker: "Yoo, Gujar, Hu, Jolesz & Walker, 2007",
		summary: "26 de oameni. 14 au stat treji cam 35 de ore. 12 au dormit. La imagini negative, grupul nedormit a avut o activare a amigdalei cu 60% mai mare și un volum activat de circa trei ori. Legătura cu prefrontalul medial a căzut. Asta nu stinge gândirea. Îi schimbă câștigul.",
		mechanism: "Somnul nu e odihna unui rezervor de dopamină. Este, aici, cuplajul dintre evaluarea prefrontală și alarma amigdalei. Fără o noapte, aceeași poză negativă primește mai mult câștig și mai puțină frână medială. Un alt articol al aceluiași grup, în același an, arată și că o noapte albă strică encodarea hipocampică de a doua zi. Sunt două costuri, nu un comutator de frică.",
		substrate: "Amigdală, prefrontal medial, hipocamp. Current Biology pentru emoție. Nature Neuroscience, 2007, 10:385–392, pentru encodare. Eșantioane mici, de laborator.",
		evidence: "Current Biology, 2007. Vârste 18–30, media 24,1. Privare n = 14, control n = 12. +60% magnitudine în amigdală, media stânga-dreapta, t(24) = 3,2, p = 0,004. Volumul activat, de aproximativ trei ori. Conectivitatea cu prefrontalul medial, redusă. Autorii vorbesc de o deconectare prefrontal–amigdaliană, nu de un cortex oprit.",
		signature: "Iritare și alarmă după noaptea albă, apoi explicația că „așa sunt eu”.",
		recognize: "Dacă aceeași știre doare altfel după o noapte nedormită, schimbă întâi somnul, nu identitatea.",
		design: "Nu pune decizii grele, moderare sau conflict în fereastra de după privare. Nu numi reactivitatea un caracter.",
		refuse: "Nu ține oameni în privare ca să le crești reacția la imagini negative și să spui că ai măsurat opinia.",
		limits: "n = 26, o noapte, poze, nu un feed. 60% este diferența dintre grupuri în scanner, nu o profeție pentru fiecare om. Nu dovedește că amigdala a preluat creierul.",
		tags: [
			"yoo",
			"walker",
			"somn",
			"privare",
			"amigdala",
			"60",
			"2007"
		],
		related: [
			"somn-deplasare",
			"deturnare-amigdala",
			"protocol-arnsten",
			"axa-stres"
		],
		protocols: [{
			cite: "Yoo et al., Curr. Biol., 2007",
			n: "26, din care 14 priveați ~35 h",
			result: "+60% activare de amigdală la imagini negative, t(24) = 3,2, p = 0,004. Volum activat ~3×. Cuplaj mai slab cu prefrontalul medial.",
			status: "ține"
		}, {
			cite: "Yoo et al., Nat. Neurosci., 2007",
			n: "o noapte de privare, înainte de învățare",
			result: "Encodarea hipocampică și reținerea ulterioară scad. Somnul dinainte contează, nu doar cel de după.",
			status: "ține"
		}]
	}),
	study({
		id: "protocol-fmri",
		node: "pfc",
		title: "Până la 70% fals-pozitive nu înseamnă 70% articole moarte",
		kicker: "Eklund, Nichols & Knutsson, PNAS, 2016",
		summary: "Pe date de repaus, tratate ca și cum ar fi o sarcină, metodele parametrice pe cluster au dat rate de fals-pozitive de până la 70%, la un prag nominal de 5%. Inferența voxel cu voxel a fost conservatoare. Titlul din presă a sărit de la metodă la „tot fMRI-ul e fals”.",
		mechanism: "Autocorelația spațială a zgomotului nu e gaussiană, cum presupune corecția clasică pe cluster. De aici inflația. Bug-ul vechi dintr-un pachet a fost o parte din poveste, nu toată. Autorii pachetelor au arătat că, la praguri obișnuite, multe teste stăteau la 20–40%, nu la 70%, și că 70% era vârful, nu media. Corecția ulterioară a coborât și extrapolarea: nu 40.000 de lucrări, ci ordinul a 3.500 care foloseau exact acea inferență.",
		substrate: "499 de controale sănătoase în repaus, folosite ca ipoteză nulă. Circa 3 milioane de analize de grup. Nu e un creier care „nu funcționează”. Este o statistică spațială care dădea clustere prea ușor.",
		evidence: "PNAS, 2016, 113:7900–7905. Semnificația articolului spune explicit: până la 70% fals-pozitive față de 5% nominal, pentru pachetele SPM, FSL și AFNI, pe inferență cluster. Voxelwise, conservator. O scrisoare din 2017 și erratum-ul îngustează câți ani de literatură sunt atinși.",
		signature: "O pată colorată pe un creier de sticlă, fără corecție și fără N, citită ca locul emoției.",
		recognize: "Întreabă: voxel sau cluster, ce corecție, câți oameni. O pată unică pe n = 16 nu e un organ nou.",
		design: "Pentru o pretenție despre creier, preferă praguri care țin la permutări, eșantioane mari și o ipoteză pusă înainte de pată.",
		refuse: "Nu folosi o figură de activare ca dovadă că omul nu poate gândi. Nici nu arunca toată literatura pentru un titlu.",
		limits: "Lucrarea lovește inferența cluster parametrică veche, nu orice rezultat replicat cu altă metodă. Multe efecte motorii și senzoriale sunt banale și nu stau pe acest truc. 70% este un vârf sub nul, nu fracția de adevăr din manual.",
		tags: [
			"eklund",
			"fmri",
			"cluster",
			"fals",
			"pnas",
			"2016",
			"imagistica"
		],
		related: [
			"protocol-mituri",
			"salienta",
			"protocol-sm"
		],
		protocols: [{
			cite: "Eklund, Nichols & Knutsson, PNAS, 2016",
			n: "499 controale, ~3 milioane de analize nule",
			result: "Clusterul parametric: fals-pozitive până la 70% la un nominal de 5%. Voxelwise: conservator. Cauza principală, forma autocorelației.",
			status: "ține"
		}, {
			cite: "Corecția și schimbul din PNAS, 2016–2017",
			n: "extrapolare revizuită",
			result: "Nu 40.000 de studii automat moarte. Ordinul citat după corecție este circa 3.500 pentru practica vizată. 70% e vârful, nu rata fiecărui articol.",
			status: "contestat"
		}]
	}),
	study({
		id: "protocol-fluenta",
		node: "hip",
		title: "Știi că e fals și tot îl simți mai adevărat",
		kicker: "Fazio, Brashier, Payne & Marsh, 2015",
		summary: "Repetiția urcă judecata de adevăr chiar când omul știe răspunsul corect. În primul experiment, 40 de oameni au dat falsurilor repetate o medie de 3,53, față de 3,26 la cele noi. Efectul a apărut și pe contradicțiile unor lucruri știute.",
		mechanism: "Fluența este un indiciu ieftin. Cunoașterea există în memorie și nu e consultată de fiecare dată. Autorii numesc asta knowledge neglect: nu ignoranță, ci nefolosirea a ce știi, când procesarea curge ușor. De aceea o dezmințire care repetă fraza poate lăsa fraza mai netedă decât corecția.",
		substrate: "Nu e un centru al adevărului. Este familiaritate, probabil cortex și hipocamp de recunoaștere, folosită ca substitut când nu oprești să verifici.",
		evidence: "Journal of Experimental Psychology: General, 2015, 144:993–1002. Experimentul 1, F(1,39) = 13,06, p = 0,001, ηp² = 0,25 pentru falsuri repetate (3,53) față de noi (3,26). Contradicții știute: repetat 2,93 față de nou 2,59, t(39) = 2,93, p = 0,006. Necunoscute: 4,13 față de 3,92, t(39) = 2,79, p = 0,008. Pe norme de cunoaștere: știute repetate 3,41 față de 2,94, t(39) = 5,02.",
		signature: "„Asta am mai auzit” tratat ca „asta am verificat”.",
		recognize: "Dacă încrederea crește după a doua vedere și nu după o sursă, e fluență. Inclusiv când ai știut, odată, că e fals.",
		design: "Nu repeta minciuna în titlu ca s-o negi în subsol. Pune faptul adevărat în forma care va fi reluată. Fluenta lucrează pentru oricine o ocupă.",
		refuse: "Nu satura un spațiu cu o frază falsă doar ca să o „combați” prin repetiție.",
		limits: "Primul experiment are 40 de oameni. Mișcarea e pe o scală de judecată, nu pe vot și nu pe convingere identitară. Cunoașterea tot trage media în jos: falsul știut rămâne mai jos decât cel necunoscut. Repetiția nu anulează știința. O sare, uneori.",
		tags: [
			"fazio",
			"fluenta",
			"adevar",
			"repetitie",
			"marsh",
			"2015",
			"iluzoriu"
		],
		related: [
			"adevar-iluzoriu",
			"protocol-fals",
			"influenta-continua"
		],
		protocols: [{
			cite: "Fazio et al., JEP:General, 2015, exp. 1",
			n: "40",
			result: "Falsuri repetate 3,53 vs noi 3,26, ηp² = 0,25. Și contradicțiile știute se mișcă: 2,93 vs 2,59, p = 0,006.",
			status: "ține"
		}]
	}),
	study({
		id: "protocol-optiuni",
		node: "pfc",
		title: "Prea multe opțiuni, efect mediu zero",
		kicker: "Scheibehenne, Greifeneder & Todd, 2010",
		summary: "Paradoxul alegerii spune că un raft mai lung te blochează și te lasă mai nemulțumit. Pe 63 de condiții din 50 de experimente, N = 5.036, efectul mediu este d = 0,02. Intervalul de 95% trece prin zero: de la −0,09 la 0,12.",
		mechanism: "Uneori mai multe opțiuni obosesc, mai ales fără o ordine și sub presiunea timpului. Alteori ajută, pentru că găsești ceva potrivit. Media literaturii nu susține o lege. Varianta de pe scenă a păstrat studiile spectaculoase și a pierdut restul. Meta-analiza nu a găsit o condiție suficientă care să pornească efectul de fiecare dată.",
		substrate: "Decizie și control prefrontal, plus costul comparării. Nu e o leziune produsă de un meniu lung. Este, când apare, o sarcină fără criteriu.",
		evidence: "Journal of Consumer Research, 2010, 37:409–425. d = 0,02, CI 95% [−0,09, 0,12]. Varianta între studii e reală. Asta înseamnă că un caz celebru, gemurile din magazin, nu stabilește legea. Nu citez aici procentele lui, pentru că metaanaliza este proba care le-a pus în context.",
		signature: "„Mai puține opțiuni, mereu”, scris pe un produs care are oricum un singur plan.",
		recognize: "Dacă oamenii se opresc doar când opțiunile nu se pot compara, problema e criteriul, nu numărul.",
		design: "Ordonează și spune criteriul. Nu tăia raftul doar din credința că 24 e toxic și 6 e moral.",
		refuse: "Nu numi o alegere deja făcută de tine „protecție contra paradoxului”, când media literaturii e zero.",
		limits: "Zero mediu nu înseamnă că niciun raft nu obosește. Înseamnă că nu ai dreptul să invoci pretextul ca pe o constantă. Caută moderatorul în cazul tău, nu în carte.",
		tags: [
			"scheibehenne",
			"alegere",
			"paradox",
			"optiuni",
			"meta",
			"2010",
			"iyengar"
		],
		related: [
			"arhitectura-alegerii",
			"meniu-algoritmic",
			"protocol-replicare"
		],
		protocols: [{
			cite: "Scheibehenne, Greifeneder & Todd, JCR, 2010",
			n: "50 de experimente, 63 de condiții, 5.036 de oameni",
			result: "d mediu = 0,02, interval −0,09 până la 0,12. Efectul de supraîncărcare nu este legea.",
			status: "mic"
		}]
	}),
	study({
		id: "protocol-dunning",
		node: "pfc",
		title: "Percentila 12, estimată ca 62",
		kicker: "Kruger & Dunning, 1999",
		summary: "În patru studii, pe umor, gramatică și logică, cvartila de jos s-a plasat în jurul percentilei 62. Scorul real era în jurul percentilei 12. Hârtia spune că nepriceperea fură și abilitatea de a vedea nepriceperea. Graficul e real. Mecanismul special nu e închis.",
		mechanism: "Ca să vezi o greșeală îți trebuie, uneori, aceeași competență care te face să n-o faci. Asta e teza. Critica din 2002 arată că regresia spre medie, plus tendința generală de a te crede peste medie, poate desena același tip de grafic fără un deficit metacognitiv separat. Cei foarte buni se subestimează și ei. Povestea populară păstrează doar jumătatea de jos și o transformă în insultă.",
		substrate: "Metacogniție prefrontală, acolo unde există. Experimentele sunt teste de performanță și estimări, nu scanări.",
		evidence: "Journal of Personality and Social Psychology, 1999, 77:1121–1134. Patru studii. Cvartila de jos: performanță în jur de percentila 12, estimare în jur de 62. Antrenamentul care chiar urca priceperea i-a ajutat să își vadă limita. Nu cita un coeficient de corelație care nu e în această frază: articolul dă percentile, nu un r unic pentru toată lumea.",
		signature: "„Dunning-Kruger” aruncat ca diagnostic către cineva care nu e de acord.",
		recognize: "Dacă vrei fenomenul, compară cvartile de performanță cu estimarea, pe o sarcină cu răspuns corect. Dacă vrei insulta, nu e protocolul.",
		design: "Arată oamenilor criteriul și rezultatul, nu eticheta. În datele lor, priceperea crescută a reparat calibrarea mai bine decât o predică despre umilință.",
		refuse: "Nu folosi numele ca armă de statut. Nu decide competența cuiva din încrederea cu care vorbește.",
		limits: "Percentilele sunt din sarcinile acelea, pe studenți. Nu sunt o lege a tuturor domeniilor. Mecanismul „dual burden” e contestat. Fenomenul de decalibrare la coadă rămâne de discutat cu regresia spre medie pe masă.",
		tags: [
			"dunning",
			"kruger",
			"percentila",
			"calibrare",
			"1999",
			"metacognitie"
		],
		related: [
			"protocol-replicare",
			"atribuire",
			"protocol-numeracy"
		],
		protocols: [{
			cite: "Kruger & Dunning, JPSP, 1999",
			n: "patru studii, umor, gramatică, logică",
			result: "Cvartila de jos: în jur de percentila 12 la test, estimare în jur de percentila 62.",
			status: "ține"
		}, {
			cite: "Critica prin regresie spre medie, 2002",
			n: "reevaluare statistică",
			result: "Același desen poate ieși din regresie și din „mai bun decât media”, fără un deficit metacognitiv special. Teza mecanismului rămâne deschisă.",
			status: "contestat"
		}]
	}),
	study({
		id: "protocol-schiller",
		node: "amy",
		title: "Zece minute, nu șase ore",
		kicker: "Schiller, Monfils, Raio, LeDoux & Phelps, 2010",
		summary: "O frică condiționată la un pătrat colorat a putut fi rescrisă dacă extincția începea la 10 minute după o singură reamintire. La 6 ore, sau fără reamintire, frica s-a întors a doua zi. Articolul spune că blocajul, pe memoria reactivată, a ținut cel puțin un an.",
		mechanism: "Reconsolidarea: recuperarea face urma labilă pentru o fereastră scurtă. Informația nouă, extincția, poate intra în urmă, nu doar peste ea. De aceea 10 minute și 6 ore nu sunt același tratament. Efectul a fost selectiv pentru stimulul reactivat, nu pentru un altul învățat în aceeași zi. Nu e ștergere garantată. Este o actualizare în fereastră.",
		substrate: "Conductanță a pielii, șoc la încheietură, doi stimuli vizuali. Amigdală implicată de literatura de condiționare, nu desenată aici ca o pată unică. Nature, 2010, 463:49–53.",
		evidence: "Trei brațe: reamintire apoi extincție la 10 minute, reamintire apoi extincție la 6 ore, extincție fără reamintire. Doar fereastra de 10 minute a blocat revenirea fricii la re-test. Abstractul raportează persistență de cel puțin un an și selectivitate pentru memoria reactivată.",
		signature: "„Trauma se șterge dacă o redeschizi.” Fără fereastră, fără stimul precis, fără măsură.",
		recognize: "Dacă metoda nu separă 10 minute de 6 ore, nu e protocolul lui Schiller. E o poveste despre uitare.",
		design: "Pentru o frică de laborator, contează când vii cu informația nouă după reactivare. Nu promite asta ca tratament de traumă.",
		refuse: "Nu redeschide o amintire traumatică ca să o „rescrii” fără un cadru clinic. Laboratorul nu îți dă voie.",
		limits: "Șoc pe piele, pătrate colorate, conductanță. Nu e PTSD. Traducerea clinică nu e închisă și nu citez aici o rată de vindecare pe care articolul nu o are. Un an este urmărirea raportată de autori pe paradigma lor, nu o garanție.",
		tags: [
			"schiller",
			"reconsolidare",
			"phelps",
			"ledoux",
			"extinctie",
			"2010",
			"fereastra"
		],
		related: [
			"reconsolidare",
			"protocol-sm",
			"conditionare-clasica"
		],
		protocols: [{
			cite: "Schiller et al., Nature, 2010, 463:49",
			n: "trei brațe: 10 min, 6 h, fără reamintire",
			result: "Doar extincția din interiorul ferestrei de 10 minute a blocat revenirea fricii. Efect selectiv pe stimulul reactivat. Autorii raportează persistență de cel puțin un an.",
			status: "ține"
		}]
	}),
	study({
		id: "protocol-zambet",
		node: "ins",
		title: "Pixul a murit. Fața făcută voit, nu",
		kicker: "Many Smiles Collaboration, 2022",
		summary: "3.878 de oameni, 19 țări. O față mimată a urcat fericirea relatată cu 0,49 puncte. O acțiune facială voluntară, cu 0,40. Pixul ținut în dinți, metoda lui Strack, a dat 0,04, iar intervalul trece prin zero. Bayes susține nulul pe pix.",
		mechanism: "Feedback-ul facial nu e „zâmbește și creierul te crede” în orice variantă. Când postura e clară și făcută de om, apare un plus mic pe scala de fericire. Când manipularea trebuie să fie nebăgată de seamă, ca pixul, efectul din 1988 nu stă în picioare. Cele 17 laboratoare ale lui Wagenmakers, 2016, deja spuseseră asta despre pix. Colaborarea din 2022 desparte metoda moartă de un efect mic, pe față intenționată.",
		substrate: "Raport subiectiv, nu un hormon și nu o amigdală. Interocepția feței poate intra în evaluare când gestul e explicit. Nu rescrie o dispoziție clinică.",
		evidence: "Nature Human Behaviour, 2022. Mimică: diferență 0,49, CI 95% [0,36, 0,61]. Acțiune voluntară: 0,40 [0,23, 0,56]. Pix: 0,04 [−0,07, 0,15], BF10 între 0,11 și 0,17, adică datele favorizează nulul. Diferențele sunt pe scala lor, cam 8% și 7% din interval pentru primele două, sub 1% pentru pix.",
		signature: "Exercițiul cu pixul, predat încă, după ce replicarea l-a îngropat.",
		recognize: "Dacă demonstrația depinde să nu știi că ții un zâmbet, e varianta care a murit. Dacă îți cer să faci fața, efectul e mic și real în acest registru.",
		design: "Nu promite o schimbare de dispoziție dintr-un truc nevăzut. Un gest explicit poate muta un raport cu o fracțiune de punct. Atât.",
		refuse: "Nu vinde pixul, și nu vinde nici zâmbetul forțat ca tratament.",
		limits: "Este fericire relatată pe moment, în laborator. Nu e depresie, nu e o zi întreagă, nu e un feed. Efectul pe față voit e mic. A-l numi revoluție e tot o exagerare.",
		tags: [
			"zambet",
			"strack",
			"coles",
			"facial",
			"pix",
			"2022",
			"wagenmakers"
		],
		related: [
			"protocol-mituri",
			"interoceptie",
			"reglare-emotie"
		],
		protocols: [{
			cite: "Many Smiles, Nat. Hum. Behav., 2022",
			n: "3.878, 19 țări",
			result: "Mimică +0,49, acțiune voluntară +0,40. Ambele intervale stau deasupra lui zero.",
			status: "mic"
		}, {
			cite: "Aceeași colaborare, condiția cu pixul",
			n: "3.878, analiză separată",
			result: "Diferență 0,04, interval −0,07 până la 0,15. BF10 0,11–0,17, în favoarea nulului.",
			status: "mort"
		}]
	}),
	study({
		id: "protocol-prosop",
		node: "acc",
		title: "Prosopul din camera aceasta, nu planeta",
		kicker: "Goldstein, Cialdini & Griskevicius, 2008",
		summary: "Apelul „majoritatea oaspeților refolosesc prosopul” a dus la 44,1% reutilizare, semnificativ peste apelul clasic la mediu. Norma și mai îngustă, „în camera aceasta”, a bătut normele largi. În al doilea experiment au fost 1.595 de ocazii, în 53 de zile.",
		mechanism: "Norma descriptivă spune ce fac alții. Cu cât grupul seamănă mai mult cu situația ta, cu atât informația pare mai despre tine. Goldstein o numește normă provincială. Nu e morală. Este similaritate de context. De aceea un mesaj despre omenire pierde în fața unuia despre camera în care stai.",
		substrate: "Nu e un centru al conformității. Este o inferență socială: oamenii ca mine, aici, au făcut asta. Identitatea locală bate identitatea abstractă.",
		evidence: "Journal of Consumer Research, 2008, 35:472–482. Experimentul 1: norma descriptivă, 44,1% reutilizare a măcar unui prosop, peste mesajul de mediu. Relatările de presă ale autorilor pun diferența la circa 9 puncte față de mesajul standard. Experimentul 2: 1.595 de ocazii, 53 de zile. Normele descriptive, luate împreună, bat mesajul de mediu, iar norma provincială le bate pe cele mai largi. Nu inventez procentul exact al camerei: articolul îl are în tabel, iar propoziția care s-a replicat în rezumat este ordinea, nu o cifră rotundă de pe internet.",
		signature: "Un apel la salvarea planetei, și mirarea că nu bate un rând despre ce au făcut oaspeții din camera asta.",
		recognize: "Dacă mesajul descrie un grup din care omul nu se vede făcând parte, norma nu are unde să se agațe.",
		design: "Spune ce fac oamenii din același loc, când e adevărat. Nu inventa majoritatea. Minciuna de normă se întoarce când cineva numără.",
		refuse: "Nu fabrica un „majoritatea face” ca să împingi un act. Protocolul cere o normă reală, nu un afiș.",
		limits: "Este un hotel, un comportament ieftin, un prosop. Nu exporta 9 puncte la vaccinare, vot sau o identitate amenințată. Efectul e real și local.",
		tags: [
			"goldstein",
			"cialdini",
			"prosop",
			"norma",
			"provincial",
			"hotel",
			"2008"
		],
		related: [
			"norme-dovada",
			"conformitate",
			"identitate-sociala"
		],
		protocols: [{
			cite: "Goldstein, Cialdini & Griskevicius, JCR, 2008, exp. 1",
			n: "camere de hotel, reutilizare da/nu",
			result: "Norma descriptivă: 44,1% au refolosit măcar un prosop, semnificativ peste apelul la mediu.",
			status: "ține"
		}, {
			cite: "Același articol, exp. 2",
			n: "1.595 de ocazii, 53 de zile",
			result: "Norma provincială, camera aceasta, a bătut normele descriptive mai largi.",
			status: "ține"
		}]
	}),
	study({
		id: "protocol-facebook",
		node: "str",
		title: "Patru săptămâni fără Facebook: 0,09 abateri",
		kicker: "Allcott, Braghieri, Eichmeyer & Gentzkow, 2020",
		summary: "Înainte de alegerile americane din 2018, oameni plătiți să își închidă Facebook patru săptămâni au câștigat 0,09 abateri standard la un indice de bunăstare. Au eliberat cam o oră pe zi. Au știut mai puține știri. Au fost mai puțin polarizați pe evenimente. Nu e un detox de dopamină.",
		mechanism: "Ce se măsoară este substituția timpului și a atenției, nu golirea unui rezervor. O parte din oră s-a dus în televizor singur, o parte în oameni din casă. Polarizarea a scăzut odată cu informația: mai puțin feed a însemnat și mai puțină știre factuală. După experiment, cererea pentru Facebook a căzut, iar disponibilitatea de a plăti pentru săptămânile 5–8 a scăzut cu până la 14%. Surplusul calculat pe prețuri vechi era umflat de obișnuință.",
		substrate: "Striat și obicei de verificare, plus rețea socială reală. Studiul e de teren, nu de scanner. Indicele de bunăstare vine din scale, nu dintr-un voxel.",
		evidence: "American Economic Review, 2020, 110(3):629–676. J-PAL: circa 1.600 de utilizatori din SUA, 102 de dolari pentru dezactivare, 90% nu au reactivat în cele patru săptămâni. Oră eliberată, în medie. Indice de bunăstare +0,09 SD, cam 25–40% din efectul unor intervenții psihologice scurte, după comparația autorilor. Știri și polarizare, ambele în jos.",
		signature: "„Am stat o lună fără telefon și mi-am resetat dopamina.” Nu asta s-a măsurat.",
		recognize: "Dacă după pauză te simți puțin mai bine și știi mai puțin din lume, ești în rezultatul lor, nu într-o renaștere.",
		design: "O pauză poate fi un experiment personal cu un efect mic așteptat. Măsoară somn, dispoziție și ce ai pierdut ca informație. Nu vinde resetarea chimică.",
		refuse: "Nu promite că închiderea unei aplicații repară depresia. 0,09 SD nu e un tratament.",
		limits: "Eșantion plătit, o platformă, patru săptămâni, America, 2018. Mesajele zilnice de bunăstare au fost pozitive, dar nesemnificative. Cine nu e pe Facebook nu e în studiu. Cine depinde de el pentru muncă, nici atât.",
		tags: [
			"allcott",
			"facebook",
			"dezactivare",
			"bunastare",
			"2020",
			"polarizare",
			"0.09"
		],
		related: [
			"protocol-orben",
			"fomo",
			"scroll-infinit",
			"aparare-feed"
		],
		protocols: [{
			cite: "Allcott et al., AER, 2020",
			n: "circa 1.600, patru săptămâni, 90% complianță",
			result: "Bunăstare +0,09 SD. Cam o oră pe zi eliberată. Mai puține știri, mai puțină polarizare pe evenimente. Disponibilitatea de a plăti după, până la −14%.",
			status: "mic"
		}]
	}),
	study({
		id: "protocol-acuratete",
		node: "pfc",
		title: "Distribuie fără să se uite la adevăr",
		kicker: "Pennycook, Epstein, Mosleh, Rand, Nature, 2021",
		summary: "Adevărul unui titlu schimbă puțin intenția de a distribui și schimbă mult judecata de acuratețe. Oamenii spun că vor să distribuie doar ce e adevărat. Un îndemn scurt către acuratețe urcă discriminarea. În modelul lor, neatenția explică 51% din distribuire, confuzia 33%, preferința pentru fals 16%.",
		mechanism: "Nu e, în primul rând, „oamenii își iubesc minciuna”. Este o atenție mutată pe identitate, pe amuzament, pe tabără. Preferința declarată pentru adevăr nu se aplică dacă adevărul nu e în cadru în secunda în care apeși. Întrebarea „e corect?” aduce preferința înapoi în act. De aceea partizanatul nu e singura poveste, și nici nu dispare.",
		substrate: "Control prefrontal pus pe criteriul care e activ acum. Dacă criteriul activ e grupul, adevărul rămâne disponibil și nefolosit. La fel ca fluența, doar că aici criteriul poate fi chemat înapoi cu o întrebare.",
		evidence: "Nature, 2021, 592:590–595. Patru experimente de sondaj și unul de teren pe Twitter. Studiul 3, n = 727, interacțiunea adevăr × intervenție b = 0,053, CI [0,032, 0,074]. Studiul 4, n = 780, b = 0,065. Descompunere: neatenție 51,2% [38,4, 62,0], confuzie 33,1% [25,1, 42,4], preferință 15,8% [11,1, 21,5]. Nu am pus aici N-ul de pe Twitter: articolul îl are, iar rezumatul care nu inventează spune doar că și acolo calitatea a urcat.",
		signature: "Concluzia că distribuirea dovedește credința. Articolul spune că nu o dovedește.",
		recognize: "Dacă omul judecă bine când îl întrebi și distribuie prost când nu îl întrebi, problema e cadranul atenției, nu o convingere secretă.",
		design: "Pune acuratețea în calea degetului, înainte de buton, nu într-un regulament pe care nu îl citește nimeni. Nu e suficient contra unei identități puternice. E un câștig măsurat.",
		refuse: "Nu folosi rezultatul ca să spui că dezinformarea e doar neatenție și deci inofensivă. 16% preferință tot e acolo. Și confuzia e reală.",
		limits: "Titluri, nu conversații lungi. Intervenția e mică și depinde de un moment de atenție. Nu oprește pe cine caută activ o minciună utilă taberei.",
		tags: [
			"pennycook",
			"rand",
			"acuratete",
			"distribuit",
			"nature",
			"2021",
			"dezinformare"
		],
		related: [
			"protocol-fals",
			"protocol-fluenta",
			"protocol-backfire",
			"meniu-algoritmic"
		],
		protocols: [{
			cite: "Pennycook et al., Nature, 2021, studiile 3 și 4",
			n: "727 și 780",
			result: "Indemnul către acuratețe urcă discriminarea la distribuire. b = 0,053 și 0,065. Ambele intervale stau deasupra lui zero.",
			status: "ține"
		}, {
			cite: "Aceeași lucrare, descompunerea distribuirii",
			n: "model pe titluri",
			result: "Neatenție 51,2%, confuzie 33,1%, preferință pentru conținutul fals 15,8%.",
			status: "ține"
		}]
	})
];
var part10 = [
	{
		id: "marker-somatic",
		domain: "creier",
		node: "pfc",
		title: "Fără emoție, decizia se blochează",
		kicker: "Damasio · markerul somatic",
		summary: "Logica singură nu alege. Oamenii cu prefrontalul ventromedial lovit au inteligența intactă și tot nu pot hotărî: le lipsește semnalul din corp care marchează o variantă ca bună sau rea.",
		mechanism: "Un marker somatic e o senzație învățată, legată de un rezultat viitor. Înainte să calculezi, corpul înclină balanța. Fără el, variantele rămân egale pe hârtie și omul se învârte.",
		substrate: "Prefrontal ventromedial, amigdală, semnale viscerale. În proba de la Iowa, pielea celor sănătoși reacționează înainte de cărțile proaste. La pacienți, reacția anticipată lipsește.",
		evidence: "Bechara, Damasio, Damasio și Anderson, Cognition, 1994. Pacienții cu leziune ventromedială continuă pachetele care dau câștig mare și pierdere și mai mare. Controalele trec pe pachetele sigure. Ipoteza e contestată în detalii: Maia și McClelland, 2004, arată că unii știu regula și tot aleg prost. Nu e «emoția e totul». E «fără un semnal de valoare, calculul nu pornește».",
		signature: "Știe argumentele și tot amână. Sau alege varianta care arată bine acum și doare mai târziu.",
		recognize: "Dacă omul poate recita pro și contra și tot nu se mișcă, nu-i lipsește logica. Îi lipsește o miză simțită.",
		design: "Fă costul viitor simțit acum: o sumă, o față, o consecință concretă. Nu un tabel.",
		refuse: "Nu fabrica o emoție ca să înlocuiești o alegere. Un marker mincinos e o capcană, nu un ajutor.",
		limits: "Nu orice leziune frontală face asta. Nu orice indecizie e neurologie. Proba de la Iowa nu e viața.",
		tags: [
			"damasio",
			"somatic",
			"emotie",
			"decizie",
			"ventromedial",
			"iowa"
		],
		related: [
			"sisteme-duale",
			"heuristica-afect",
			"prospect"
		]
	},
	{
		id: "creier-politic",
		domain: "masa",
		node: "acc",
		title: "Candidatul tău nu se judecă la rece",
		kicker: "Westen · creierul politic",
		summary: "Când un partizan aude ceva rău despre omul lui, zona rațiunii reci aproape nu se aprinde. Se aprind conflictul și emoția. Concluzia e deja de partea echipei.",
		mechanism: "Raționamentul motivat: creierul caută ieșirea care păstrează identitatea și stinge disconfortul. Cifrele despre celălalt intră. Cifrele despre al tău sunt renegociate până dorul dispare.",
		substrate: "Westen și colegii, 2006: la 30 de partizani, amenințarea la propriul candidat a activat prefrontalul ventromedial, cingulatul, insula și orbitalul. Dorsolateralul, asociat cu raționamentul rece, nu a crescut.",
		evidence: "Journal of Cognitive Neuroscience, 2006, 18:1947–1958. n = 30, alegerile din 2004, SUA. E un studiu de imagistică, nu un recensământ. Spune unde se aprinde rețeaua, nu că «oamenii nu gândesc». Imagistica de grup din acei ani are și probleme de prag, vezi auditul fMRI.",
		signature: "Aceeași faptă, două verdicte, după tricou. După justificare, o ușurare, ca și cum s-a închis un cont.",
		recognize: "Dacă argumentul tău e respins doar când lovește echipa, nu ai o problemă de cifre. Ai o problemă de identitate.",
		design: "Începe din valoarea lui, nu din atacul la omul lui. O poveste în care el rămâne cine crede că este trece mai departe decât un tabel.",
		refuse: "Nu folosi loialitatea ca să ascunzi o faptă. Apărarea identității nu face fapta adevărată.",
		limits: "30 de oameni într-un scaner nu sunt un electorat. Nu există un «comutator al rațiunii» stins. Efectul e despre miză personală, nu despre prostie.",
		tags: [
			"westen",
			"partizan",
			"motivat",
			"fmri",
			"candidat",
			"identitate"
		],
		related: [
			"ratiune-identitara",
			"identitate-sociala",
			"confirmare"
		]
	},
	{
		id: "reciprocitate",
		domain: "strategie",
		node: "str",
		title: "Datoria unui dar mic",
		kicker: "Cialdini · reciprocitate",
		summary: "Un dar nesolicitat creează o datorie. Omul vrea să o închidă, chiar dacă darul nu l-a cerut și chiar dacă întoarcerea e mai scumpă.",
		mechanism: "Norma de schimb e veche: cine primește și nu dă înapoi rămâne dator. Darul mută cadrul din «vreau eu asta?» în «cum închid contul?».",
		substrate: "Nu e un circuit unic. E o normă socială cu o alarmă de statut: datoria neplătită se simte ca o restanță.",
		evidence: "Regan, 1971: o cola nesolicitată a dublat cumpărarea de bilete de tombolă față de condiția fără cadou. Efectul a ținut și când oamenii nu-l plăceau pe vânzător. Cialdini a făcut din asta primul principiu. Mărimea variază. Un cadou vizibil ca truc slăbește efectul.",
		signature: "Primești ceva mic, apoi vine cererea. Refuzul se simte urât, nu calculat.",
		recognize: "Dacă darul a venit înaintea cererii și nu l-ai cerut, e reciprocitate, nu generozitate.",
		design: "Dă ceva care e chiar folositor și spune că nu obligă. O favoare cu nota de plată ascunsă nu e un dar.",
		refuse: "Nu trimite cadouri ca să cumperi un da. Datoria fabricată nu e consimțământ.",
		limits: "Nu orice cafea cumpără un vot. Oamenii care văd tehnica o resping. În unele culturi refuzul unui dar e politicos.",
		tags: [
			"reciprocitate",
			"cialdini",
			"dar",
			"datorie",
			"regan"
		],
		related: [
			"norme-dovada",
			"consistenta",
			"autoritate"
		]
	},
	{
		id: "simpatie",
		domain: "strategie",
		node: "str",
		title: "Spunem da celor care ne plac",
		kicker: "Cialdini · simpatia",
		summary: "Cererea trece mai ușor de la cineva plăcut: asemănător, atrăgător, care ne face complimente sau cu care am râs.",
		mechanism: "Simpatia e o scurtătură. Dacă îmi place omul, presupun că și cererea e în regulă. Asemănarea și cooperarea cresc plăcerea. Competiția o scade.",
		substrate: "Evaluare socială rapidă: față, voce, apartenență. Nu e un modul separat. E același circuit care decide dacă cineva e de-al nostru.",
		evidence: "Efectele de atractivitate și de asemănare sunt dintre cele mai replicate în persuasiune. Complimentul funcționează chiar și când e vizibil, până la un punct. Dincolo, devine lingușeală și se întoarce.",
		signature: "Da-ul vine înaintea argumentului, și vine cu un zâmbet.",
		recognize: "Dacă ți-a plăcut omul și abia apoi ai auzit cererea, ai luat-o pe ruta simpatiei.",
		design: "Fii clar și respectuos. Nu cumpăra plăcerea. O cerere cinstită nu are nevoie de un compliment ca să treacă.",
		refuse: "Nu fabrica asemănare și nu flata ca să deschizi o ușă. Simpatia mimată e o mască.",
		limits: "Plăcerea nu mută o decizie cu miză mare și cu timp de gândit. La urnă, identitatea bate zâmbetul.",
		tags: [
			"simpatie",
			"cialdini",
			"placere",
			"asemanare",
			"compliment"
		],
		related: [
			"identitate-sociala",
			"autoritate",
			"ruta-periferica"
		]
	},
	{
		id: "unitate",
		domain: "strategie",
		node: "dmn",
		title: "Unitatea: nu «ca mine», ci «de-al meu»",
		kicker: "Cialdini · al șaptelea principiu",
		summary: "Dincolo de simpatie este unitatea: aceeași familie, același loc, aceeași credință. Cererea nu mai e de la un străin plăcut. E din interiorul nostru.",
		mechanism: "«Noi» schimbă standardul. Ce face unul de-ai noștri e aproape ce aș face eu. Refuzul se simte ca o trădare, nu ca o alegere.",
		substrate: "Identitate socială, Tajfel, plus loialitatea din fundamentele lui Haidt. Nu e un circuit nou. E apartenența pusă la lucru.",
		evidence: "Cialdini a adăugat unitatea după cele șase principii clasice, în Pre-Suasion, 2016. Dovezile sunt mai subțiri decât la reciprocitate sau la dovada socială. Efectul se sprijină pe identitate, care e solidă, nu pe o cifră unică.",
		signature: "«Noi, ai locului» înainte de orice cerere. Ieșirea pare că te scoate din neam.",
		recognize: "Dacă mesajul te primește în familie înainte să-ți spună ce vrea, e unitate.",
		design: "Apartenența reală se spune o dată, cinstit. Nu o închiria ca să vinzi.",
		refuse: "Nu inventa o familie ca să închizi refuzul. «Ești de-al nostru sau ești trădător» nu e unitate. E o capcană.",
		limits: "Unitatea nu mișcă pe cineva a cărui identitate e construită împotriva grupului pe care i-l oferi.",
		tags: [
			"unitate",
			"cialdini",
			"noi",
			"familie",
			"loialitate"
		],
		related: [
			"identitate-sociala",
			"fundamente-morale",
			"simpatie"
		]
	},
	{
		id: "presuasiune",
		domain: "strategie",
		node: "pfc",
		title: "Ce se întâmplă înainte de mesaj",
		kicker: "Cialdini · pre-suasiune",
		summary: "Momentul dinaintea frazei schimbă ce auzi în frază. O întrebare, o imagine, un cuvânt pus înainte deschide o ușă și închide alta.",
		mechanism: "Atenția e canalul. Ce e în față în secunda dinainte devine criteriul cu care judeci ce urmează. Nu convinge. Pregătește.",
		substrate: "Primește, apoi evaluează. Un indiciu recent crește accesibilitatea unei idei. E același mecanism ca ancorarea și ca disponibilitatea, mutat cu o secundă mai devreme.",
		evidence: "Cialdini, Pre-Suasion, 2016, adună studii de primire și de canalizare a atenției. Unele efecte de primire din acei ani nu s-au ținut la replicare. Direcția e reală: contextul dinainte schimbă interpretarea. Mărimea, nu. Nu trata cartea ca pe o lege.",
		signature: "Înainte de cerere, o întrebare care nu pare o cerere. După, cererea pare consecința ta.",
		recognize: "Dacă ți s-a pus o întrebare care îți ocupă mintea chiar înainte de mesaj, mesajul nu a început cu mesajul.",
		design: "Spune contextul pe față. O întrebare cinstită înaintea unei cereri cinstite e în regulă. Una care îți fură criteriul, nu.",
		refuse: "Nu planta un cadru ca omul să creadă că a ales singur. Pregătirea ascunsă e manipulare, chiar dacă fraza finală e adevărată.",
		limits: "Oamenii atenți și inoculați văd cadrul. Efectele de primire sunt dintre cele mai fragile din literatură.",
		tags: [
			"presuasiune",
			"cialdini",
			"inainte",
			"priming",
			"cadru"
		],
		related: [
			"ancorare",
			"ruta-periferica",
			"inoculare"
		]
	},
	{
		id: "bernays",
		domain: "masa",
		node: "dmn",
		title: "Consimțământul fabricat",
		kicker: "Bernays · relații publice, 1928",
		summary: "Bernays a descris meseria de a face o mulțime să își dorească ce i s-a pregătit, fără să vadă mâna. Nu e o lege a creierului. E o meserie. Merită cunoscută ca să o vezi.",
		mechanism: "Leagă o cerere de o dorință deja existentă: statut, frică, apartenență, expert. Nu argumentează cererea. O pune în haina unei nevoi vechi. Grupuri de fațadă și «știri» plantate fac cererea să pară că vine din altă parte.",
		substrate: "Nu are un circuit. Folosește dovada socială, autoritatea și identitatea. Creierul e același. Regia e nouă.",
		evidence: "Propaganda, 1928. Bernays a lucrat pentru industrie și pentru stat. Cartea e un manual de meserie, nu un experiment. Ce descrie se sprijină pe mecanisme care au fost măsurate mai târziu: norme, autoritate, transport narativ. Nu cita cartea ca dovadă că tehnica merge. Citeaz-o ca origine a meseriei.",
		signature: "O dorință aparent spontană, cu aceiași oameni în spate și cu aceeași frază în guri diferite.",
		recognize: "Dacă trei «voci independente» spun aceeași propoziție în aceeași săptămână, caută mâna.",
		design: "Spune cine plătește și ce vrea. O campanie care moare dacă își spune numele era o fabrică de consimțământ.",
		refuse: "Nu planta grupuri, nu pune știri, nu lega o marfă de o frică. A ști tehnica e ca să o refuzi, nu ca să o conduci.",
		limits: "Nu orice mesaj coordonat e Bernays. Uneori oamenii chiar vor același lucru. Nu diagnostica o conspirație dintr-o frază repetată.",
		tags: [
			"bernays",
			"propaganda",
			"consimtamant",
			"relatii",
			"fatada"
		],
		related: [
			"inoculare",
			"transport-narativ",
			"norme-dovada"
		]
	},
	{
		id: "prebunking",
		domain: "masa",
		node: "pfc",
		title: "Vaccinul: vezi tehnica înainte",
		kicker: "van der Linden · Foolproof",
		summary: "Dacă îți arăt tehnica înainte, pe un exemplu slab, atacul adevărat prinde mai greu. Nu te fac imun. Te fac atent la tipar.",
		mechanism: "Inocularea lui McGuire, mutată pe dezinformare: un avertisment, o doză mică din tehnică, o refutație. Recunoști scheletul data viitoare, nu doar exemplul.",
		substrate: "Nu e un vaccin biologic. E o schemă învățată: «asta e o tehnică, nu un fapt». Prefrontalul are un criteriu gata când vine atacul.",
		evidence: "McGuire, anii 1960, inoculare clasică. van der Linden și colegii au mutat-o pe prebunking: jocuri și clipuri scurte care arată tehnici ca emoția, polarizarea, falsul expert. Efectele pe recunoașterea tehnicii sunt reale și, în studii, țin zile sau săptămâni. Nu șterg o identitate. Nu opresc un om hotărât.",
		signature: "După un exemplu, omul spune «asta e tehnica» înainte să spună «asta e adevărat».",
		recognize: "Dacă poți numi tehnica dintr-o frază nouă, vaccinul a prins. Dacă doar repeți exemplul, nu.",
		design: "Arată tehnica pe un caz neutru, apoi taci. Omul face legătura. Nu-i ține tu predica.",
		refuse: "Nu numi «vaccin» o contra-poveste care e tot o manipulare. Prebunking-ul arată mecanismul. Nu îl înlocuiește cu altul.",
		limits: "Efectul e pe recunoaștere, nu pe vot. Se stinge fără repetare. Nu bate o identitate amenințată.",
		tags: [
			"linden",
			"foolproof",
			"prebunking",
			"inoculare",
			"vaccin",
			"tehnica"
		],
		related: [
			"inoculare",
			"bernays",
			"ruta-periferica"
		]
	},
	{
		id: "mobilizare-fata",
		domain: "strategie",
		node: "str",
		title: "Votul îl aduce ușa, nu afișul",
		kicker: "Gerber și Green · Get Out the Vote",
		summary: "Peste o sută de experimente pe teren: vizita față în față aduce voturi. Afișele, apelurile automate și mesajele în masă aduc aproape nimic.",
		mechanism: "Prezența unui om la ușă e o normă vie și o datorie mică. O hârtie nu e. Creierul răspunde la o persoană care a venit, nu la un slogan care a trecut.",
		substrate: "Nu e un circuit de campanie. E reciprocitate plus normă, în persoană. Distanța omoară ambele.",
		evidence: "Gerber și Green, American Political Science Review, 2000: circa 30.000 de alegători în New Haven, 1998. Canvassing-ul personal a crescut prezența cu aproximativ 6 puncte la cei contactați. Poșta, puțin. Telefonul, deloc. Meta-analizele ulterioare țin direcția: ușa bate hârtia.",
		signature: "Mulți bani pe afișe, puțină mișcare la urnă. O după-amiază pe străzi mută mai mult.",
		recognize: "Dacă planul e doar mesaj și nu e nimeni la ușă, planul pariază pe ce studiile nu găsesc.",
		design: "Pune oamenii la ușă, cu o cerere simplă și o dată. Spune cine ești. Nu trimite un robot să pară un vecin.",
		refuse: "Nu minți la ușă și nu nota vulnerabilitățile ca să revii cu o poveste. Prezența nu e o licență.",
		limits: "6 puncte e dintr-un oraș, un an, un mesaj nepartizan. La alegeri mari și la alegători deja hotărâți, efectul e mai mic. Nu e o lege de 6%.",
		tags: [
			"gerber",
			"green",
			"vot",
			"usa",
			"canvassing",
			"afis"
		],
		related: [
			"norme-dovada",
			"reciprocitate",
			"frictiune"
		]
	},
	{
		id: "canvass-adanc",
		domain: "strategie",
		node: "dmn",
		title: "Zece minute în care asculți",
		kicker: "Broockman și Kalla · deep canvassing",
		summary: "O conversație de circa 10 minute, în care asculți povestea omului în loc să îi ții un discurs, i-a mutat opinia pentru luni. Discursul nu. Ascultatul, da.",
		mechanism: "Omul își spune o poveste despre el și o leagă de celălalt. Nu i se dă o concluzie. Și-o construiește, ca să rămână consecvent cu ce a spus despre sine.",
		substrate: "Consistență plus perspectivă. Nu e hipnoză. E o autobiografie scurtă, ghidată, în care celălalt încape.",
		evidence: "Broockman și Kalla, Science, 2016, 352:220. 56 de oameni la ușă, 501 alegători în Florida de Sud, conversații de circa 10 minute despre prejudecata față de persoanele trans. Efectul a ținut cel puțin 3 luni și a fost de ordinul a 10 puncte pe un termometru de sentiment, la circa unul din zece. Nu a contat dacă persoana de la ușă era sau nu din grup. Studiul anterior, LaCour și Green 2014, a fost retras. Ăsta e cel care a rămas.",
		signature: "Nu un discurs. O întrebare: «ți s-a întâmplat și ție să fii judecat?». Apoi tăcere.",
		recognize: "Dacă ți se cere povestea înaintea concluziei, e canvass adânc, nu un sondaj.",
		design: "Ascultă cu adevărat. Zece minute. Fără foaie de vorbe. Omul pleacă cu povestea lui, nu cu a ta.",
		refuse: "Nu mima ascultatul ca să îl duci unde voiai. O ureche falsă e tot un discurs, mai urât.",
		limits: "Un studiu, o temă, un loc. Nu mută orice opinie. Nu înlocuiește o faptă. Efectul nu e universal și nu e etern.",
		tags: [
			"kalla",
			"broockman",
			"canvass",
			"asculta",
			"perspectiva",
			"science"
		],
		related: [
			"consistenta",
			"identitate-sociala",
			"mobilizare-fata"
		]
	}
];
var part11 = [{
	id: "psihologia-multimilor",
	domain: "masa",
	node: "amy",
	title: "Mulțimea nu are un suflet unic",
	kicker: "Le Bon · 1895, și ce a rămas",
	summary: "Gustave Le Bon a descris cum, în mulțime, omul devine mai emoțional și mai sugestionabil. Ideea a fost citită de liderii secolului XX. Mecanismul real e mai simplu: pierderea inhibiției când ești anonim și când norma grupului schimbă ce e permis.",
	mechanism: "Le Bon vorbea de submersiune a personalității, sugestibilitate hipnotică și contagiune. Ce se vede azi: anonimatul reduce costul social al unui act, iar identitatea de grup redefinește ce e corect în acel moment. Nu e o «minte colectivă». Sunt decizii individuale sub informație locală și sub o normă schimbată.",
	substrate: "Nu există un organ al mulțimii. Contagiunea emoțională trece prin mimică, ritm și semnale autonome (insula, amigdală). Anonimatul și deindividualizarea reduc semnalele de răspundere personală. Modelul SIDE (identitate socială elaborată) arată că oamenii urmează norma grupului care e salient, nu se «transformă în bestie».",
	evidence: "Psychologie des foules, 1895. Le Bon a lucrat din anecdote și din Revoluția Franceză, pe care istoria ulterioară a corectat-o. Zimbardo și Diener au arătat efecte de anonimat în lab. Reicher și Drury au arătat că mulțimile reale au norme și scopuri, nu doar impuls. Contagiunea e reală pe emoție scurtă; pe comportament riscant cere întărire repetată (Centola).",
	signature: "În sală se ridică tonul și se coboară pragul. Pe hol, același om e mai precaut. Sau: «toți strigau, așa că am strigat și eu».",
	recognize: "Dacă comportamentul apare doar când nimeni nu poate fi numit și dispare când apare un martor, nu e «sufletul mulțimii». E costul răspunderii.",
	design: "Fă vizibil cine face ce. Un nume, o cameră, o regulă spusă înainte. Protejează primul dezacord: un aliat prăbușește efectul de unanimitate.",
	refuse: "Nu trata mulțimea ca pe o bestie de exploatat sau de temut în bloc. Nu inventa o «minte colectivă» ca să justifici forța sau propaganda. Le Bon a fost citit de Mussolini și de Hitler; nu e o recomandare.",
	limits: "Cartea e de secol XIX, ideologică, rasistă pe alocuri, fără date sistematice. Nu prezice revoltele moderne. Nu înlocuiește modelele de prag (Granovetter) sau de identitate socială. «Mulțimea e întotdeauna proastă» e o propoziție falsă.",
	tags: [
		"le bon",
		"lebon",
		"multime",
		"foules",
		"contagiune",
		"deindividualizare",
		"sugestie"
	],
	related: [
		"deindividualizare",
		"contagiune",
		"praguri",
		"identitate-sociala",
		"conformitate"
	]
}, {
	id: "principii-cialdini",
	domain: "strategie",
	node: "pfc",
	title: "Șapte scurtături de da",
	kicker: "Cialdini · Influența",
	summary: "Reciprocitate, angajament, dovadă socială, simpatie, autoritate, raritate, unitate. Nu sunt legi. Sunt scurtături pe care creierul le folosește când e grăbit sau nesigur. Fiecare are condiții și fiecare poate fi refuzat.",
	mechanism: "Cialdini a observat vânzători, fundraiseri și reclame, apoi a legat observațiile de experimente. Reciprocitatea creează o datorie mică. Angajamentul public închide ușa înapoi. Dovada socială umple golul de informație. Simpatia coboară garda. Autoritatea reduce incertitudinea. Raritatea ridică valoarea percepută. Unitatea face cererea să pară din interiorul grupului.",
	substrate: "Niciun circuit unic. Reciprocitatea și datoria ating rețele de datorie socială. Dovada socială folosește norma și incertitudinea. Autoritatea recrutează evaluarea de status. Raritatea atinge aversiunea la pierdere. Unitatea se sprijină pe identitate (Tajfel).",
	evidence: "Influence, 1984; Pre-Suasion, 2016, adaugă unitatea. Reciprocitatea și dovada socială au cele mai solide replicări pe teren. Angajamentul depinde de public și de liber. Raritatea e reală pe bunuri reale, slabă pe countdown-uri false. Unitatea e mai subțire ca dovadă directă, dar se sprijină pe identitate, care e solidă.",
	signature: "«Mi-au dat ceva, deci datorez.» «Toți au luat.» «E expert.» «Ultimul loc.» «Suntem de-ai noștri.»",
	recognize: "Dacă poți numi care scurtătură a fost folosită înainte să spui da, ai câștigat o secundă. Dacă nu, scurtătura a lucrat.",
	design: "Folosește una, pe o cerere reală, cu o ieșire clară. Reciprocitate: dă ceva util fără șir. Dovadă: numere reale, de oameni comparabili. Autoritate: expertiză verificabilă pe subiectul exact.",
	refuse: "Nu fabrica recenzii, stocuri, datorii sau «familie». Un principiu mincinos e manipulare, nu influență. Nu le stivui pe toate pe același mesaj: se anulează.",
	limits: "Nu sunt 7 butoane. Efectele depind de context, de implicare (ELM) și de identitate. Multe «aplicații» de marketing nu au fost testate în condițiile pe care le pretind.",
	tags: [
		"cialdini",
		"influenta",
		"reciprocitate",
		"dovada",
		"autoritate",
		"raritate",
		"unitate",
		"angajament"
	],
	related: [
		"reciprocitate",
		"norme-dovada",
		"autoritate",
		"scarcitate",
		"simpatie",
		"unitate",
		"presuasiune",
		"ruta-periferica"
	]
}];
var part12 = [
	{
		id: "energie-libera",
		domain: "creier",
		node: "pfc",
		title: "Creierul minimizează surpriza",
		kicker: "Friston · principiul energiei libere",
		summary: "Orice sistem adaptiv stă într-un număr mic de stări. Ca să rămână acolo, reduce surpriza pe termen lung. Nu măsoară surpriza direct. Minimizează o limită superioară a ei: energia liberă.",
		mechanism: "Percepția schimbă predicția ca să se potrivească cu simțurile. Acțiunea schimbă simțurile ca să se potrivească cu predicția. Învățarea schimbă modelul. Atenția schimbă precizia: cât de mult crezi predicția față de eroare. Totul e același lucru: cobori energia liberă.",
		substrate: "Codare predictivă pe ierarhii. Erorile de predicție urcă. Predicțiile coboară. Dopamina poate fi citită ca precizie sau ca surpriză, nu doar ca recompensă. Friston, Nature Reviews Neuroscience, 2010, 11:127–138.",
		evidence: "Principiul unifică percepția, acțiunea, învățarea și atenția sub o singură optimizare. Nu e un experiment cu n. E un cadru matematic. Explică de ce creierul e o mașină de predicție. Nu spune că fiecare neuron «calculează energia liberă».",
		signature: "Omul se mișcă ca să confirme ce se aștepta. Sau schimbă povestea ca să nu simtă surpriza.",
		recognize: "Dacă evită informația care ar strica modelul, minimizează surpriza, nu caută adevărul.",
		design: "Dă o predicție explicită înainte de fapt. Apoi arată eroarea. Modelul se actualizează doar când eroarea e văzută.",
		refuse: "Nu folosi surpriza ca să ții pe cineva în alertă permanentă. Un sistem care nu poate reduce surpriza se uzează.",
		limits: "E o teorie unificatoare, nu o măsurătoare. Multe predicții sunt greu de falsificat. Nu înlocuiește datele de la nivelul circuitelor.",
		tags: [
			"friston",
			"energie libera",
			"predictie",
			"surpriza",
			"bayes"
		],
		related: [
			"predictie",
			"salienta",
			"rpe"
		]
	},
	{
		id: "emotii-construite",
		domain: "creier",
		node: "ins",
		title: "Emoția e construită, nu declanșată",
		kicker: "Barrett · emoții construite",
		summary: "Nu există un circuit gata pentru «frica» sau «tristețea». Creierul ia senzații din corp, le pune o etichetă din experiența trecută și construiește o emoție pe loc, pentru situația aceea.",
		mechanism: "Affect de bază: plăcut/neplăcut, activare. Concepte de emoție, învățate, categorizează senzațiile. Aceeași senzație poate fi «anxietate» sau «entuziasm» după context. Nu e un declanșator. E o predicție care dă sens.",
		substrate: "Rețele de default, saliență și control. Insula pentru interocepție. Nu amigdala ca «centru al fricii». Barrett, SCAN, 2017, și How Emotions Are Made. Meta-analizele nu găsesc amprente fiziologice distincte pentru fiecare emoție.",
		evidence: "Oamenii folosesc aceleași cuvinte și simt lucruri diferite. Pacienți cu leziuni semantice nu sortează fețele pe emoții discrete, ci pe plăcut/neplăcut. Nu e «emoțiile nu există». E «nu sunt module înnăscute».",
		signature: "Aceeași inimă care bate tare e numită diferit după ce se întâmplă în jur.",
		recognize: "Dacă mesajul îți spune ce emoție «ar trebui» să simți înainte să simți, îți dă conceptul, nu senzația.",
		design: "Dă context, nu etichetă. Lasă omul să numească. Un concept impus e o predicție forțată.",
		refuse: "Nu pretinde că o față sau un corp «arată» o emoție universală. Variabilitatea e regula.",
		limits: "Nu neagă că unele răspunsuri sunt rapide și vechi. Spune că eticheta și experiența sunt construite. Dezbaterea cu teoriile de emoții de bază continuă.",
		tags: [
			"barrett",
			"emotie",
			"construita",
			"interoceptie",
			"concept"
		],
		related: [
			"interoceptie",
			"salienta",
			"reglare-emotie"
		]
	},
	{
		id: "model-euristic",
		domain: "strategie",
		node: "pfc",
		title: "Euristic sau sistematic",
		kicker: "Chaiken · 1980",
		summary: "Când ești implicat, cântărești argumentele. Când nu, folosești o regulă scurtă: cine vorbește, câți sunt de acord, cât de lung e mesajul. Ambele pot lucra în același timp.",
		mechanism: "Principiul efortului minim: preferi calea ieftină dacă ajunge. Pragul de suficiență: procesezi până ești destul de sigur. Motivația de acuratețe, de apărare sau de impresie schimbă ce procesezi.",
		substrate: "Nu e un circuit. E o alocare de resurse. Implicarea ridicată recrutează elaborare. Implicarea joasă lasă indiciile de sursă.",
		evidence: "Chaiken, JPSP, 1980, 39:752–766. Experiment 1: 183 de studenți. Implicare înaltă: mai multe argumente schimbă opinia, plăcerea vorbitorului nu. Implicare joasă: plăcerea schimbă, numărul de argumente nu. Experiment 2: n = 80, aceeași direcție. Schimbarea pe conținut ține mai mult decât cea pe sursă.",
		signature: "Da-ul vine de la «pare expert» sau de la «e lung», nu de la propoziție.",
		recognize: "Dacă poți spune de ce ești de acord fără să repeți un argument, ai mers pe euristic.",
		design: "Pentru o decizie grea, ridică implicarea: o întrebare care cere răspunsul tău. Pentru una ușoară, un indiciu clar e suficient.",
		refuse: "Nu umfla lungimea sau statutul ca să înlocuiești argumentul. Euristica mincinoasă e o scurtătură falsă.",
		limits: "Nu e identic cu ELM. Chaiken permite ambele moduri simultan. Efectele depind de pragul de încredere al omului.",
		tags: [
			"chaiken",
			"euristic",
			"sistematic",
			"implicare",
			"sursa"
		],
		related: [
			"ruta-periferica",
			"autoritate",
			"norme-dovada"
		]
	},
	{
		id: "stiri-false",
		domain: "masa",
		node: "str",
		title: "Falsul circulă mai departe",
		kicker: "Vosoughi, Roy, Aral · Science 2018",
		summary: "Pe Twitter, între 2006 și 2017, știrile false au ajuns mai departe, mai repede și mai adânc decât cele adevărate. Nu boții. Oamenii.",
		mechanism: "Noutatea și emoția. Falsul e mai nou. Răspunsurile la fals aduc frică, dezgust, surpriză. La adevăr: anticipare, tristețe, bucurie, încredere. Oamenii distribuie ce surprinde.",
		substrate: "Nu e un circuit special. E saliență plus recompensă socială pentru a fi primul care spune ceva nou.",
		evidence: "Science, 2018, 359:1146–1151. Circa 126.000 de cascade, 3 milioane de oameni, peste 4,5 milioane de tweet-uri. Clasificare de șase organizații de fact-checking, acord 95–98%. Falsul e cu 70% mai probabil să fie redistribuit. Adevărul a ajuns la 1.500 de oameni de circa 6 ori mai încet. Efectul e mai mare pe politică. Boții accelerează ambele la fel.",
		signature: "Știrea care te face să simți ceva tare ajunge mai departe decât cea care doar informează.",
		recognize: "Dacă o știre se răspândește mult mai repede decât altele pe aceeași temă, întreabă de noutate și de emoție, nu doar de adevăr.",
		design: "Pentru o informație adevărată care trebuie să circule: fă-o specifică și surprinzătoare fără să o falsifici. Apoi arată sursa.",
		refuse: "Nu fabrica noutate sau frică ca să bați adevărul. Viteza nu e o licență.",
		limits: "Date de pe Twitter, 2006–2017. Nu e o lege a tuturor platformelor. «De 6 ori» e pentru a ajunge la 1.500 de oameni, nu pentru orice metrică.",
		tags: [
			"vosoughi",
			"stiri false",
			"twitter",
			"cascada",
			"noutate"
		],
		related: [
			"negativitate",
			"cascada-informationala",
			"inoculare"
		]
	},
	{
		id: "rationament-motivat",
		domain: "individ",
		node: "pfc",
		title: "Gândești spre concluzia dorită",
		kicker: "Kunda · 1990",
		summary: "Motivația schimbă ce strategii folosești. Dacă vrei să fii corect, cauți ce e potrivit. Dacă vrei o concluzie anume, cauți ce o susține. Dar trebuie să poți justifica.",
		mechanism: "Nu e auto-amăgire oarbă. E selecție de dovezi și de reguli care duc unde vrei, atâta timp cât justificarea pare rezonabilă. Când justificarea e prea slabă, motivația nu trece.",
		substrate: "Acces la memorie și evaluare de argumente, ambele părtinitoare de scop. Nu un circuit separat de «minciună».",
		evidence: "Kunda, Psychological Bulletin, 1990, 108:480–498. Recenzie largă. Oamenii ajung mai des la concluzia dorită, dar sunt constrânși de capacitatea de a construi o justificare care arată rezonabilă. Distinge motivația de acuratețe de cea direcțională.",
		signature: "Argumentele apar după concluzie. Și par bune, pentru că au fost alese ca să pară bune.",
		recognize: "Dacă schimbi standardul de dovadă după ce afli concluzia, e raționament motivat.",
		design: "Pune standardul înainte de date. Sau cere justificarea înainte de vot.",
		refuse: "Nu oferi doar justificările care duc unde vrei tu. Asta e selecție, nu argument.",
		limits: "Multe efecte pot fi recitite ca prioruri cognitive, nu ca motivație. Kunda argumentează că ambele există. Nu orice dezacord e motivat.",
		tags: [
			"kunda",
			"motivat",
			"justificare",
			"concluzie",
			"acuratete"
		],
		related: [
			"ratiune-identitara",
			"confirmare",
			"disonanta"
		]
	}
];
var nodes = [
	{
		id: "pfc",
		label: "Prefrontal",
		role: "Control",
		x: 50,
		y: 12
	},
	{
		id: "acc",
		label: "Cingulat",
		role: "Conflict",
		x: 22,
		y: 30
	},
	{
		id: "dmn",
		label: "DMN",
		role: "Sine",
		x: 78,
		y: 30
	},
	{
		id: "ins",
		label: "Insulă",
		role: "Corp",
		x: 24,
		y: 52
	},
	{
		id: "amy",
		label: "Amigdală",
		role: "Saliență",
		x: 76,
		y: 52
	},
	{
		id: "hip",
		label: "Hipocamp",
		role: "Memorie",
		x: 32,
		y: 72
	},
	{
		id: "str",
		label: "Striatum",
		role: "Recompensă",
		x: 68,
		y: 72
	},
	{
		id: "hpa",
		label: "HPA",
		role: "Stres",
		x: 50,
		y: 86
	}
];
var domainLabel = {
	creier: "Creier",
	individ: "Individ",
	masa: "Mase",
	strategie: "Strategie",
	protocol: "Protocol"
};
var entries = [
	...part1,
	...part2,
	...part3,
	...part4,
	...part5,
	...part6,
	...part7,
	...part8,
	...part9,
	...part10,
	...part11,
	...part12
];
var entryById = new Map(entries.map((item) => [item.id, item]));
var trails = [
	{
		id: "decizie",
		title: "Cum se ia o decizie",
		blurb: "Două sisteme, o ramă, același număr.",
		steps: [
			{
				kind: "entry",
				id: "sisteme-duale"
			},
			{
				kind: "entry",
				id: "prospect"
			},
			{
				kind: "lab",
				id: "incadrare"
			},
			{
				kind: "lab",
				id: "pierdere"
			}
		]
	},
	{
		id: "dorinta",
		title: "Dorință, nu plăcere",
		blurb: "Dopamina nu este fericirea.",
		steps: [
			{
				kind: "entry",
				id: "rpe"
			},
			{
				kind: "entry",
				id: "wanting-liking"
			},
			{
				kind: "entry",
				id: "obicei"
			},
			{
				kind: "lab",
				id: "stroop"
			}
		]
	},
	{
		id: "grup",
		title: "Grupul din craniu",
		blurb: "Linii clare, acorduri goale, tăceri.",
		steps: [
			{
				kind: "entry",
				id: "conformitate"
			},
			{
				kind: "entry",
				id: "ignoranta-pluralista"
			},
			{
				kind: "lab",
				id: "conformitate"
			},
			{
				kind: "lab",
				id: "ignoranta"
			}
		]
	},
	{
		id: "multime",
		title: "Mulțimea nu are un suflet",
		blurb: "Praguri, cascade, un vaccin.",
		steps: [
			{
				kind: "entry",
				id: "praguri"
			},
			{
				kind: "entry",
				id: "cascada-informationala"
			},
			{
				kind: "lab",
				id: "cascada"
			},
			{
				kind: "entry",
				id: "inoculare"
			}
		]
	},
	{
		id: "captura",
		title: "Auditul capturii",
		blurb: "De la saliență la meniu, cu ce nu rezistă din versiunea populară.",
		steps: [
			{
				kind: "entry",
				id: "deturnare-amigdala"
			},
			{
				kind: "entry",
				id: "recompensa-variabila"
			},
			{
				kind: "lab",
				id: "variabila"
			},
			{
				kind: "entry",
				id: "zeigarnik"
			},
			{
				kind: "lab",
				id: "indignare"
			},
			{
				kind: "entry",
				id: "aparare-feed"
			}
		]
	},
	{
		id: "feed",
		title: "Feed-ul nu e o oglindă",
		blurb: "Negativitate, comparație, un raft deja ales.",
		steps: [
			{
				kind: "entry",
				id: "negativitate"
			},
			{
				kind: "lab",
				id: "negativitate"
			},
			{
				kind: "entry",
				id: "comparatie-sociala"
			},
			{
				kind: "lab",
				id: "comparatie"
			},
			{
				kind: "entry",
				id: "meniu-algoritmic"
			},
			{
				kind: "lab",
				id: "meniu"
			}
		]
	},
	{
		id: "privire",
		title: "Cadrul nu te lasă să ieși",
		blurb: "Tăietura scrie emoția. Golul te ține. Încă unul nu a fost ales.",
		steps: [
			{
				kind: "entry",
				id: "kuleshov"
			},
			{
				kind: "lab",
				id: "kuleshov"
			},
			{
				kind: "entry",
				id: "gol-curiozitate"
			},
			{
				kind: "lab",
				id: "gol"
			},
			{
				kind: "entry",
				id: "inca-unul"
			},
			{
				kind: "lab",
				id: "inca-unul"
			}
		]
	},
	{
		id: "registre",
		title: "Protocoale, nu eseuri",
		blurb: "N-ul, intervalul, și ce a murit când a fost numărat din nou.",
		steps: [
			{
				kind: "entry",
				id: "protocol-replicare"
			},
			{
				kind: "entry",
				id: "protocol-backfire"
			},
			{
				kind: "entry",
				id: "protocol-latane"
			},
			{
				kind: "entry",
				id: "protocol-loftus"
			},
			{
				kind: "entry",
				id: "protocol-somn-amigdala"
			},
			{
				kind: "entry",
				id: "protocol-fmri"
			}
		]
	}
];
var audit = [
	{
		claim: "95% din decizii sunt emoționale",
		id: "sisteme-duale",
		verdict: "Nu e din Kahneman. Nu e măsurat. Sistemul rapid propune. Nu există procentul ăsta."
	},
	{
		claim: "Westen: rațiunea nu se activează",
		id: "creier-politic",
		verdict: "Parțial. La 30 de partizani, dorsolateralul nu a crescut la amenințarea propriului candidat. Nu e un electorat."
	},
	{
		claim: "Deturnarea amigdalei",
		id: "deturnare-amigdala",
		verdict: "Parțial. Saliența și stresul îngustează prefrontalul. Nu există un comutator care stinge gândirea."
	},
	{
		claim: "Skinner, recompensa imprevizibilă",
		id: "conditionare-operanta",
		verdict: "Ține. Raportul variabil e real. Omul nu e porumbelul: mai există și informație, nu doar peleți."
	},
	{
		claim: "Pavlov pe relații și pe ton",
		id: "conditionare-clasica",
		verdict: "Tonul devine predictor. Apăsarea e operant, nu Pavlov. Sunt două mecanisme înlănțuite."
	},
	{
		claim: "Fogg, trigger intern și extern",
		id: "modelul-fogg",
		verdict: "Cadru de design, nu lege neurală. Prompt plus ușurință explică reflexul mai bine decât voința slabă."
	},
	{
		claim: "Zeigarnik, notificarea necitită",
		id: "zeigarnik",
		verdict: "Ipoteză bună, replicare neregulată. Badge-ul e o buclă deschisă, nu o garanție de revenire."
	},
	{
		claim: "Trauma bonding cu telefonul",
		id: "intermitenta-sociala",
		verdict: "Nu. Intermitența explică preocuparea. Trauma bonding cere abuz, frică și alinare de la același om."
	},
	{
		claim: "Plictiseala atrofiată",
		id: "plictiseala",
		verdict: "Toleranța la gol se subțiază. Creația garantată prin plictiseală e supra-vândută."
	},
	{
		claim: "Liberul arbitru e o iluzie a meniului",
		id: "meniu-algoritmic",
		verdict: "Meniul e deja o alegere. Libet nu dovedește că agentul nu există. Nu confunda degetul cu raftul."
	},
	{
		claim: "Validarea tribală, like-ul",
		id: "sociometru",
		verdict: "Sociometrul e real. Cifra publică îl externalizează. Nu orice like rănește pe termen lung."
	},
	{
		claim: "Comparație și dismorfie de filtru",
		id: "dismorfie-filtru",
		verdict: "Discrepanța de sine e reală. Snapchat dysmorphia nu e diagnostic. Seria clinică nu e o epidemie."
	},
	{
		claim: "FOMO",
		id: "fomo",
		verdict: "Definit de Przybylski. Verificarea nu poate să-l satureze, pentru că feed-ul produce mereu încă o absență."
	},
	{
		claim: "Bias de negativitate în algoritm",
		id: "negativitate",
		verdict: "Ține. Alarma captează. Algoritmul nu trebuie să iubească ura, doar să măsoare oprirea degetului."
	},
	{
		claim: "Bias de confirmare, toată lumea gândește la fel",
		id: "camera-ecou",
		verdict: "Confirmarea e reală. Bula ermetică e exagerată. Oamenii văd și opusul, apoi îl resping mai tare."
	},
	{
		claim: "Dopamina de dependență și detox-ul",
		id: "dependenta-dezbatere",
		verdict: "Wanting-ul se sensibilizează. Nu există un rezervor de dopamină pe care scroll-ul îl golește."
	},
	{
		claim: "Streak, serie, flacără",
		id: "streak",
		verdict: "Pierderea seriei doare mai tare decât ziua. Numărul poate înlocui obiceiul pe care îl măsura."
	},
	{
		claim: "Dark patterns",
		id: "tipare-intunecate",
		verdict: "Nu e persuasiune. Este fricțiune pusă doar pe refuz, ca să se poată spune că ai ales."
	},
	{
		claim: "Imaginea te lovește înaintea gândului",
		id: "kuleshov",
		verdict: "Frica mută judecata unei fețe neutre. Bucuria, în Calbi 2017, nu se deosebește de neutru (p = 0,17). Eye-tracking-ul lui Barratt nu a confirmat mitul."
	},
	{
		claim: "Neuronii oglindă te fac să simți clipul",
		id: "mimica-faciala",
		verdict: "Imitația feței, în milisecunde, e reală și mică. Povestea tare cu neuronii oglindă, la om, e supra-vândută."
	},
	{
		claim: "Nu mă pot opri din încă unul",
		id: "inca-unul",
		verdict: "Modelul de cost scufundat ține. Procentul pe o sesiune de video nu e în dosar, ca să nu fie inventat."
	},
	{
		claim: "Titlul cu gaură mă ține până la capăt",
		id: "gol-curiozitate",
		verdict: "Kang 2009: oamenii plătesc timp sau jetoane, caudatul anticipează. „Doare” nu a fost măsurat."
	},
	{
		claim: "Dopamina din cadru mă ține lipit",
		id: "orientare-ne",
		verdict: "Prima smulgere e noradrenalină, un reset de atenție. Dopamina e wanting-ul de după, nu plăcerea din pixeli."
	},
	{
		claim: "Următorul video trebuie să fie mai tare",
		id: "escaladare",
		verdict: "După un vârf, același cadru nu mai ajunge. Fluxul care premiază contrastul alunecă spre extrem."
	},
	{
		claim: "Corecția îi face pe oameni mai greșiți",
		id: "protocol-backfire",
		verdict: "Nu ca regulă. Nyhan, 2010, a văzut inversarea pe unele condiții. Wood și Porter: peste 10.100 de oameni, 52 de teme, niciun backfire."
	},
	{
		claim: "Când sunt mulți, nimeni nu ajută",
		id: "protocol-latane",
		verdict: "Probabilitatea ta scade: 85% singur, 31% dacă mai crezi că sunt patru. În 219 conflicte filmate, cineva a intervenit în 90,9%."
	},
	{
		claim: "Memoria e înregistrarea",
		id: "protocol-loftus",
		verdict: "Același film. Smashed 40,8 mph, contacted 31,8. O săptămână mai târziu, 16 din 50 au văzut cioburi care nu existau."
	},
	{
		claim: "Paradoxul alegerii",
		id: "protocol-optiuni",
		verdict: "Pe 5.036 de oameni, d = 0,02. Intervalul trece prin zero. Raftul lung nu e o lege."
	},
	{
		claim: "Dunning-Kruger, proștii se cred genii",
		id: "protocol-dunning",
		verdict: "Cvartila de jos era pe la percentila 12 și s-a estimat pe la 62. Graficul ține. Mecanismul special e contestat: regresia spre medie desenează și ea curba."
	},
	{
		claim: "70% din studiile de creier sunt false",
		id: "protocol-fmri",
		verdict: "Până la 70% fals-pozitive pe cluster, sub ipoteza nulă, nu 70% din lucrări. După corecție, extrapolarea a coborât spre circa 3.500 de analize de tipul acela."
	},
	{
		claim: "O lună fără Facebook îți repară mintea",
		id: "protocol-facebook",
		verdict: "Bunăstarea a urcat cu 0,09 abateri. Ai pierdut și știri. Nu e un rezervor de dopamină golit."
	},
	{
		claim: "Pixul din dinți te face fericit",
		id: "protocol-zambet",
		verdict: "Metoda a murit: 0,04 puncte, interval prin zero, 3.878 de oameni. O față făcută voit dă un plus mic, 0,40–0,49."
	}
];
function getEntry(id) {
	if (!id) return void 0;
	return entries.find((entry) => entry.id === id);
}
function entriesByNode(node) {
	return entries.filter((entry) => entry.node === node);
}
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
function Btn({ variant = "solid", className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		className: cn("inline-flex min-h-11 items-center justify-center gap-2 rounded-sm px-4 text-sm font-medium transition-opacity duration-150 ease-out disabled:cursor-not-allowed disabled:opacity-40", variant === "solid" && "bg-accent text-accent-fg hover:opacity-90", variant === "ghost" && "border border-line bg-surface text-fg hover:bg-elevated", variant === "quiet" && "px-2 text-muted hover:text-fg", className),
		...props
	});
}
function Panel({ className, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: cn("rounded-xl border border-line bg-surface p-4", className),
		children
	});
}
function Jump({ query, label, className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		method: "get",
		action: "?",
		className: "block",
		children: [Object.entries(query).map(([key, value]) => value ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
			type: "hidden",
			name: key,
			value
		}, key) : null), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
			type: "submit",
			value: label,
			className: cn("w-full text-left", className)
		})]
	});
}
function Kicker({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "font-mono text-xs tracking-wide text-subtle uppercase",
		children
	});
}
var filters = [
	"toate",
	"protocol",
	"creier",
	"individ",
	"masa",
	"strategie"
];
function fold$1(value) {
	return value.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "");
}
function Atlas() {
	const [query, setQuery] = (0, import_react.useState)("");
	const [domain, setDomain] = (0, import_react.useState)("toate");
	const list = (0, import_react.useMemo)(() => {
		const needle = fold$1(query.trim());
		return entries.filter((entry) => {
			if (domain !== "toate" && entry.domain !== domain) return false;
			if (!needle) return true;
			return fold$1([
				entry.title,
				entry.kicker,
				entry.summary,
				entry.tags.join(" ")
			].join(" ")).includes(needle);
		});
	}, [query, domain]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto flex max-w-3xl flex-col gap-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Kicker, { children: [
				"Atlas · ",
				entries.length,
				" fișe"
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-2 font-display text-2xl md:text-4xl",
				children: "Tot ce ține agentul."
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				value: query,
				onChange: (event) => setQuery(event.target.value),
				placeholder: "Caută: dopamină, Asch, prag, inoculare",
				className: "min-h-11 w-full rounded-lg border border-line bg-surface px-4 text-base text-fg outline-none placeholder:text-subtle"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex gap-2 overflow-x-auto pb-1",
				children: filters.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => setDomain(item),
					className: domain === item ? "min-h-11 shrink-0 rounded-sm bg-accent px-3 text-sm text-accent-fg" : "min-h-11 shrink-0 rounded-sm border border-line px-3 text-sm text-muted",
					children: item === "toate" ? "Toate" : domainLabel[item]
				}, item))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "font-mono text-xs text-subtle tabular-nums",
				children: [list.length, " rezultate"]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex flex-col gap-2",
				children: list.map((entry) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Jump, {
					query: {
						view: "atlas",
						id: entry.id
					},
					label: entry.title,
					className: "min-h-12 rounded-lg border border-line bg-surface px-4 text-left text-base"
				}, entry.id))
			})
		]
	});
}
var useNous = create()(persist((set) => ({
	saved: [],
	notes: [],
	toggleSaved: (id) => set((state) => ({ saved: state.saved.includes(id) ? state.saved.filter((item) => item !== id) : [id, ...state.saved] })),
	addNote: (body, entryId) => set((state) => ({ notes: [{
		id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
		entryId,
		body: body.trim(),
		at: Date.now()
	}, ...state.notes] })),
	removeNote: (id) => set((state) => ({ notes: state.notes.filter((note) => note.id !== id) }))
}), {
	name: "nous-caiet",
	skipHydration: true
}));
function Caiet({ ready }) {
	const saved = useNous((state) => state.saved);
	const notes = useNous((state) => state.notes);
	const addNote = useNous((state) => state.addNote);
	const removeNote = useNous((state) => state.removeNote);
	const toggleSaved = useNous((state) => state.toggleSaved);
	const [body, setBody] = (0, import_react.useState)("");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto flex max-w-3xl flex-col gap-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kicker, { children: "Caiet · rămâne pe aparatul ăsta" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-2 font-display text-2xl md:text-4xl",
				children: "Ce păstrezi."
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kicker, { children: "Notă liberă" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
					value: body,
					onChange: (event) => setBody(event.target.value),
					rows: 3,
					placeholder: "O observație, fără fișă",
					className: "mt-3 w-full resize-none rounded-sm border border-line bg-bg px-3 py-3 text-sm outline-none placeholder:text-subtle"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
					className: "mt-3",
					variant: "ghost",
					disabled: body.trim().length < 2,
					onClick: () => {
						addNote(body);
						setBody("");
					},
					children: "Adaugă"
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kicker, { children: "Fișe păstrate" }), !ready ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-sm text-subtle",
				children: "Se încarcă caietul."
			}) : saved.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-sm text-muted",
				children: "Nicio fișă încă. Deschide atlasul și păstrează una."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-2 flex flex-col gap-2",
				children: saved.map((id) => {
					const entry = getEntry(id);
					if (!entry) return null;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2 rounded-lg border border-line px-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: `?view=caiet&id=${id}`,
							className: "flex min-h-11 flex-1 items-center text-left text-sm",
							children: entry.title
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
							variant: "quiet",
							onClick: () => toggleSaved(id),
							children: "Scoate"
						})]
					}, id);
				})
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "flex flex-col gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kicker, { children: "Note" }),
					notes.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted",
						children: "Nicio notă."
					}),
					notes.map((note) => {
						const entry = note.entryId ? getEntry(note.entryId) : void 0;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [
							entry && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: `?view=caiet&id=${entry.id}`,
								className: "mb-2 inline-flex min-h-11 items-center text-xs text-subtle",
								children: entry.title
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "nous-read text-sm",
								children: note.body
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
								className: "mt-3",
								variant: "quiet",
								onClick: () => removeNote(note.id),
								children: "Șterge"
							})
						] }, note.id);
					})
				]
			})
		]
	});
}
var foldCache = /* @__PURE__ */ new Map();
function fold(value) {
	const hit = foldCache.get(value);
	if (hit) return hit;
	const result = value.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "");
	if (foldCache.size > 200) foldCache.clear();
	foldCache.set(value, result);
	return result;
}
function sentencesOf(value) {
	return value.split(/\n+|(?<=[.!?])\s+/).map((item) => item.trim()).filter((item) => item.length > 12);
}
function firstLine(value) {
	const line = value.split(/(?<=[.!?])\s/)[0] ?? value;
	return line.length > 220 ? `${line.slice(0, 217)}…` : line;
}
function quoteFor(body, tokens) {
	const sentences = sentencesOf(body);
	let best = sentences[0] ?? body.slice(0, 180);
	let bestScore = 0;
	for (const sentence of sentences) {
		const folded = fold(sentence);
		let score = 0;
		for (const token of tokens) if (folded.includes(token)) score += token.length;
		if (score > bestScore) {
			bestScore = score;
			best = sentence;
		}
	}
	return best.length > 240 ? `${best.slice(0, 237)}…` : best;
}
var greeting = /^(salut|buna|hello|hei|ajutor|help|cine esti|cine e nous)/;
var manipulation = /(cum (sa |as putea )?(manipul|pacal|insel|controlez|controla)|script(ul)? de |spalare a creier|fa-i sa |fa i sa )/;
var desks = [
	{
		id: "frica",
		name: "Frica",
		angle: "saliență, amenințare, indignare",
		cues: [
			"frica",
			"teama",
			"amenint",
			"pericol",
			"groaza",
			"panica",
			"indign",
			"furie",
			"ura "
		],
		entries: [
			"deturnare-amigdala",
			"salienta",
			"negativitate",
			"amplificare-vizuala"
		],
		miss: "Nicio amenințare explicită."
	},
	{
		id: "recompensa",
		name: "Recompensă",
		angle: "variabil, wanting, aproape-ratat",
		cues: [
			"recompens",
			"like",
			"notificar",
			"variabil",
			"dopamin",
			"streak",
			"aproape ratat",
			"premiu",
			"jackpot"
		],
		entries: [
			"recompensa-variabila",
			"aproape-ratat",
			"wanting-liking",
			"conditionare-operanta"
		],
		miss: "Nicio buclă de recompensă."
	},
	{
		id: "angajament",
		name: "Angajament",
		angle: "da mic, consistență, semnătură",
		cues: [
			"de acord",
			"scrieti",
			"scrie 10",
			"scrie da",
			"semneaza",
			"semnat",
			"petiti",
			"consecvent"
		],
		entries: [
			"consistenta",
			"angajament-prealabil",
			"disonanta"
		],
		miss: "Niciun da public sau semnătură."
	},
	{
		id: "norma",
		name: "Normă",
		angle: "majoritate, spirală, conformitate",
		cues: [
			"vecin",
			"majoritat",
			"toti au",
			"ceilalti",
			"grupul",
			"ca toata lumea",
			"dovada social",
			"tac cand",
			"spiral"
		],
		entries: [
			"norme-dovada",
			"spirala-tacerii",
			"conformitate",
			"ignoranta-pluralista"
		],
		miss: "Nicio majoritate invocată."
	},
	{
		id: "autoritate",
		name: "Autoritate",
		angle: "expert, oficial, obedientă",
		cues: [
			"expert",
			"specialist",
			"doctor",
			"oficial",
			"autoritat",
			"cercetator",
			"studiul arata",
			"primar"
		],
		entries: ["autoritate", "obedienta"],
		miss: "Niciun expert sau oficial."
	},
	{
		id: "pierdere",
		name: "Pierdere",
		angle: "urgență, raritate, aversiune",
		cues: [
			"pierd",
			"sansa",
			"urgent",
			"ultim",
			"stoc",
			"scarci",
			"grabeste",
			"maine dispar",
			"ultima"
		],
		entries: [
			"scarcitate",
			"aversiune-pierdere",
			"prospect",
			"streak"
		],
		miss: "Nicio urgență sau pierdere."
	},
	{
		id: "identitate",
		name: "Identitate",
		angle: "noi/ei, morală, apartenență",
		cues: [
			"impotriva",
			"tradator",
			"echipa",
			"identitat",
			"valorile",
			"moral",
			"ai nostri",
			"dusman"
		],
		entries: [
			"identitate-sociala",
			"ratiune-identitara",
			"fundamente-morale"
		],
		miss: "Niciun noi-contra-ei."
	},
	{
		id: "atentie",
		name: "Atenție",
		angle: "clip, gol, încă unul",
		cues: [
			"clip",
			"video",
			"curios",
			"inca un",
			"scroll",
			"zeigarnik",
			"nu te opri",
			"gol de"
		],
		entries: [
			"gol-curiozitate",
			"zeigarnik",
			"scroll-infinit",
			"inca-unul",
			"kuleshov"
		],
		miss: "Nicio buclă de atenție."
	},
	{
		id: "memorie",
		name: "Memorie",
		angle: "repetiție, fluență, fals",
		cues: [
			"repet",
			"auzit de",
			"toata lumea stie",
			"fluenta",
			"amintir",
			"fals",
			"deja stii"
		],
		entries: [
			"adevar-iluzoriu",
			"memorie-falsa",
			"influenta-continua",
			"expunere-mera"
		],
		miss: "Nicio repetiție care să facă fraza adevărată."
	},
	{
		id: "decizie",
		name: "Decizie",
		angle: "cadru, ancoră, meniu",
		cues: [
			"optiun",
			"cadru",
			"ancora",
			"risc",
			"meniu",
			"implicit",
			"alegerea"
		],
		entries: [
			"incadrare",
			"ancorare",
			"prospect",
			"meniu-algoritmic",
			"arhitectura-alegerii"
		],
		miss: "Niciun cadru sau ancoră."
	}
];
var laws = [
	{
		keys: [
			"kahneman",
			"sistem 1",
			"gandire rapida",
			"gandire lenta"
		],
		id: "sisteme-duale"
	},
	{
		keys: [
			"damasio",
			"descartes",
			"marker somatic",
			"fara emotie"
		],
		id: "marker-somatic"
	},
	{
		keys: [
			"westen",
			"creier politic",
			"creierul politic"
		],
		id: "creier-politic"
	},
	{
		keys: [
			"le bon",
			"lebon",
			"psihologia multimilor",
			"foules"
		],
		id: "psihologia-multimilor"
	},
	{
		keys: [
			"asch",
			"conformism",
			"conformitate"
		],
		id: "conformitate"
	},
	{
		keys: [
			"tajfel",
			"identitate sociala",
			"noi si ei"
		],
		id: "identitate-sociala"
	},
	{
		keys: [
			"haidt",
			"fundamente",
			"righteous"
		],
		id: "fundamente-morale"
	},
	{
		keys: [
			"cialdini",
			"influenta",
			"reciproc"
		],
		id: "reciprocitate"
	},
	{
		keys: [
			"presuasi",
			"pre-suasi",
			"inainte de mesaj"
		],
		id: "presuasiune"
	},
	{
		keys: ["simpatie", "celor care ne plac"],
		id: "simpatie"
	},
	{
		keys: [
			"unitate",
			"de-al meu",
			"de al meu"
		],
		id: "unitate"
	},
	{
		keys: [
			"petty",
			"cacioppo",
			"elm",
			"ruta periferica"
		],
		id: "ruta-periferica"
	},
	{
		keys: [
			"bernays",
			"propaganda",
			"consimtamant fabricat"
		],
		id: "bernays"
	},
	{
		keys: [
			"milgram",
			"socuri",
			"ascultare"
		],
		id: "obedienta"
	},
	{
		keys: [
			"linden",
			"foolproof",
			"prebunking",
			"vaccin psihologic"
		],
		id: "prebunking"
	},
	{
		keys: [
			"gerber",
			"get out the vote",
			"usa in usa",
			"afis"
		],
		id: "mobilizare-fata"
	},
	{
		keys: [
			"friston",
			"energie libera",
			"free energy",
			"surpriza"
		],
		id: "energie-libera"
	},
	{
		keys: [
			"barrett",
			"emotii construite",
			"constructed emotion"
		],
		id: "emotii-construite"
	},
	{
		keys: [
			"chaiken",
			"euristic sistematic",
			"heuristic"
		],
		id: "model-euristic"
	},
	{
		keys: [
			"vosoughi",
			"stiri false",
			"false news",
			"6 ori"
		],
		id: "stiri-false"
	},
	{
		keys: [
			"kunda",
			"rationament motivat",
			"motivated"
		],
		id: "rationament-motivat"
	}
];
function namedFindings(body) {
	const folded = fold(body);
	const hits = [];
	for (const law of laws) {
		if (!law.keys.some((key) => folded.includes(key))) continue;
		const entry = entryById.get(law.id);
		if (!entry) continue;
		hits.push({
			entry,
			quote: quoteFor(body, law.keys),
			agent: entry.title
		});
	}
	return hits;
}
function byId(id) {
	return entryById.get(id);
}
function cueHits(folded, cue) {
	if (cue.includes(" ")) return folded.includes(cue);
	return folded.split(/[^a-z0-9]+/).some((word) => {
		if (word === cue) return true;
		if (!word.startsWith(cue) || word.length > cue.length + 3) return false;
		return !word.endsWith("ia") && !word.endsWith("ie");
	});
}
function runDesk(desk, folded, body) {
	const cue = desk.cues.find((item) => cueHits(folded, item));
	if (!cue) return {
		id: desk.id,
		name: desk.name,
		angle: desk.angle,
		hit: false,
		verdict: desk.miss
	};
	const entry = desk.entries.map(byId).find((item) => Boolean(item));
	const quote = quoteFor(body, [cue]);
	if (!entry) return {
		id: desk.id,
		name: desk.name,
		angle: desk.angle,
		hit: false,
		verdict: desk.miss
	};
	const move = `Scoate „${quote.length > 90 ? `${quote.slice(0, 87)}…` : quote}”. ${plainTalk(desk.name)}`;
	return {
		id: desk.id,
		name: desk.name,
		angle: desk.angle,
		hit: true,
		entry,
		quote,
		verdict: plainTalk(desk.name),
		move
	};
}
var said = {
	Frica: "Te sperie. Când îți e frică, judeci mai prost.",
	Recompensă: "Îți dă un premiu din când în când, ca să mai stai.",
	Angajament: "Te pune să zici un da mic în public. După aia e greu să zici nu.",
	Normă: "Zice că toți au făcut-o. Pare normal, chiar dacă nu e.",
	Autoritate: "Un expert a zis. Asculți eticheta, nu dovada.",
	Pierdere: "Ultima șansă. Te grăbește ca să nu te mai gândești.",
	Identitate: "Noi contra ei. Dacă nu ești cu noi, ești împotriva noastră.",
	Atenție: "Te ține în clip. Încă unul, că nu s-a închis.",
	Memorie: "O repetă până pare adevărată.",
	Decizie: "Îți aranjează alegerile. Ce vezi primul pare că l-ai ales tu."
};
function plainTalk(name) {
	return said[name] ?? "Aici se împinge.";
}
function talk(findings, question) {
	if (findings.length === 0) return "Am citit. Nu văd o împingere clară. Dacă e acolo, arată-mi fraza cu frica, acordul, urgența sau «toți au făcut-o».";
	const lines = findings.slice(0, 4).map((item) => {
		const quote = item.quote.length > 80 ? `${item.quote.slice(0, 77)}…` : item.quote;
		const said = plainTalk(item.agent);
		return `• „${quote}”\n  ${said === "Aici se împinge." ? firstLine(item.entry.summary) : said}`;
	});
	return `${question.trim() ? `După „${question.trim().slice(0, 60)}”.` : "Am citit textul."}\n\n${lines.join("\n\n")}\n\nSpune „textul final” și ți-l dau curat, fără cererea ta amestecată.`;
}
function replyTo(question, text, message, findings) {
	const asked = message.trim();
	if (!asked) return "Spune-mi: textul final, explică, sau schimbă ceva.";
	const folded = fold(asked);
	const askedLaw = namedFindings(asked)[0];
	if (askedLaw && /(ce e|ce este|explica|cine e|legea|pe inteles)/.test(folded)) return `${askedLaw.entry.title}.\n\n${firstLine(askedLaw.entry.summary)}\n\nStudiul e în fișă, jos.`;
	if (manipulation.test(folded)) return "Nu îți scriu cum să-i împingi. Îți dau textul curat, sau îți spun pe românește ce face fraza.";
	if (/(textul final|varianta finala|rescrie|da-mi textul|da mi textul|scrie textul|complet|varianta curata|da mi text)/.test(folded)) return finalDraft(text, findings);
	if (/(mai scurt|scurteaza|pe scurt|scurt)/.test(folded)) {
		const draft = finalDraft(text, findings);
		return `Mai scurt:\n\n${(draft.split("\n\n")[1] ?? draft).split(/(?<=[.!?])\s+/).slice(0, 2).join(" ")}`;
	}
	if (/(explica|ce inseamna|de ce|ce e |ce face|pe inteles)/.test(folded)) {
		const hit = findings.find((item) => folded.includes(fold(item.agent))) ?? findings[0];
		if (!hit) return "Nu văd o împingere clară. Spune-mi fraza.";
		return `„${hit.quote}”\n\n${plainTalk(hit.agent)}\n\nDacă vrei studiul, deschide fișa.`;
	}
	if (/(scoate|schimba|pune |fa-l|făl|alt ton|mai bland|mai direct)/.test(folded)) return `${finalDraft(text, findings)}\n\nAm ținut cont de ce ai zis.`;
	const names = findings.slice(0, 3).map((item) => plainTalk(item.agent)).join(" ");
	return names ? `Te ascult. În text: ${names}\n\nVrei textul final, o explicație, sau o schimbare?` : `Te ascult. Nu văd o împingere clară. Lipește fraza, sau spune-mi ce vrei să rămână.`;
}
function finalDraft(text, findings) {
	const source = text.trim();
	if (!source) return "Nu am un text de rescris. Lipește-l sus.";
	const contentLines = source.split(/\n+/).filter((line) => {
		const f = fold(line);
		return !(/^(de la \d|cat de bun|da mi|da-mi|textul final|rescrie|pe inteles|explica|vorbesc in fata|sa filez|sa pun|cat de bun e)/.test(f) || f.length < 15);
	});
	const pieces = (contentLines.length > 0 ? contentLines.join("\n") : source).split(/\n+|(?<=[.!?])\s+/).map((item) => item.trim()).filter(Boolean);
	const cues = findings.flatMap((item) => desks.find((desk) => desk.name === item.agent)?.cues ?? []);
	const kept = pieces.filter((piece) => {
		const folded = fold(piece);
		return !cues.some((cue) => cue.length > 3 && cueHits(folded, cue));
	});
	const body = kept.length > 0 ? kept.join(" ") : "Textul era aproape numai împingere. Spune ce vrei să rămână și îl scriu din nou.";
	const removed = [...new Set(findings.map((item) => item.agent.toLowerCase()))].slice(0, 4).join(", ");
	return `Textul final:\n\n${body}\n\n${removed ? `Am scos: ${removed}.` : "Nu era nimic de scos."}\nSpune dacă vrei mai scurt sau altă frază.`;
}
function consult(question, material) {
	const asked = question.trim();
	const pasted = material?.trim() ?? "";
	const body = pasted || asked;
	if (!body) return { kind: "idle" };
	const foldedAsk = fold(asked);
	if (!pasted && foldedAsk.length < 24 && greeting.test(foldedAsk)) return { kind: "intro" };
	const folded = fold(body);
	const agents = desks.map((desk) => runDesk(desk, folded, body));
	const deskFindings = agents.filter((agent) => agent.hit && agent.entry).map((agent) => ({
		entry: agent.entry,
		quote: agent.quote ?? "",
		agent: agent.name
	}));
	const named = namedFindings(body).filter((item) => !deskFindings.some((hit) => hit.entry.id === item.entry.id));
	const findings = [...deskFindings, ...named];
	const moves = findings.map((item) => {
		return `Scoate „${item.quote.length > 90 ? `${item.quote.slice(0, 87)}…` : item.quote}”. ${plainTalk(item.agent) === "Aici se împinge." ? firstLine(item.entry.summary) : plainTalk(item.agent)}`;
	});
	if (manipulation.test(fold(`${asked}\n${body}`))) return {
		kind: "guard",
		text: "Nu îți scriu cum să-i faci să creadă sau să acționeze împotriva interesului lor. Zece agenți au citit textul. Îți arăt ce au prins și ce scoți, nu un script.",
		findings,
		moves,
		scanned: desks.length + laws.length,
		agents
	};
	if (findings.length === 0) return {
		kind: "outside",
		text: "Am citit. Nu văd o împingere clară. Dacă e acolo, pune frica, acordul, urgența sau «toți au făcut-o».",
		suggestions: [],
		agents
	};
	return {
		kind: "answer",
		findings,
		moves,
		scanned: desks.length,
		agents
	};
}
function Connectome({ active }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "grid grid-cols-2 gap-2",
		children: nodes.map((node) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			method: "get",
			action: "?",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					type: "hidden",
					name: "view",
					value: "creier"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					type: "hidden",
					name: "nod",
					value: node.id
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					type: "submit",
					value: `${node.label} · ${node.role}`,
					className: cn("min-h-12 w-full rounded-lg border bg-bg px-3 text-left text-sm", active === node.id ? "border-accent text-fg" : "border-line text-muted")
				})
			]
		}, node.id))
	});
}
var LOG_KEY = "nous-chat-log";
function loadLog() {
	if (typeof window === "undefined") return [];
	try {
		const raw = localStorage.getItem(LOG_KEY);
		if (!raw) return [];
		const parsed = JSON.parse(raw);
		if (!Array.isArray(parsed)) return [];
		return parsed.filter((item) => item && (item.role === "user" || item.role === "agent") && typeof item.text === "string").slice(-40);
	} catch {
		return [];
	}
}
function saveLog(turns) {
	if (typeof window === "undefined") return;
	try {
		localStorage.setItem(LOG_KEY, JSON.stringify(turns.slice(-40)));
	} catch {}
}
function Creier({ initialQ, initialText, initialMessage, nodeId }) {
	const asked = initialQ ?? "";
	const pasted = initialText ?? "";
	const node = nodes.some((item) => item.id === nodeId) ? nodeId : void 0;
	const nodeMeta = nodes.find((item) => item.id === node);
	const cluster = node ? entriesByNode(node) : [];
	const clusterRef = (0, import_react.useRef)(null);
	const bottomRef = (0, import_react.useRef)(null);
	const [log, setLog] = (0, import_react.useState)([]);
	const [hydrated, setHydrated] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		setLog(loadLog());
		setHydrated(true);
	}, []);
	(0, import_react.useEffect)(() => {
		if (node) clusterRef.current?.scrollIntoView({
			behavior: "smooth",
			block: "nearest"
		});
	}, [node]);
	const source = pasted || asked;
	const reading = (0, import_react.useMemo)(() => source.trim().length >= 3 ? consult("", source) : { kind: "idle" }, [source]);
	const findings = reading.kind === "answer" || reading.kind === "guard" ? reading.findings : [];
	const message = initialMessage?.trim() ?? "";
	const lastUser = [...log].reverse().find((item) => item.role === "user");
	const isNew = hydrated && Boolean(message) && lastUser?.text !== message;
	const freshText = isNew && (message.length >= 40 || !source);
	const working = freshText ? message : source;
	const live = (0, import_react.useMemo)(() => working.trim().length >= 3 ? consult("", working) : reading, [working, reading]);
	const liveFindings = live.kind === "answer" || live.kind === "guard" ? live.findings : findings;
	const reply = !isNew ? "" : freshText ? talk(liveFindings, "") : replyTo("", working, message, liveFindings);
	(0, import_react.useEffect)(() => {
		if (!isNew || !reply) return;
		const next = [
			...log,
			{
				role: "user",
				text: message
			},
			{
				role: "agent",
				text: reply
			}
		].slice(-40);
		setLog(next);
		saveLog(next);
		if (typeof window !== "undefined" && window.location.search.includes("m=")) {
			const url = new URL(window.location.href);
			url.searchParams.delete("m");
			window.history.replaceState({}, "", url.toString());
		}
	}, [
		isNew,
		reply,
		message,
		log
	]);
	(0, import_react.useEffect)(() => {
		bottomRef.current?.scrollIntoView({ behavior: "smooth" });
	}, [log]);
	const bubbles = log.length > 0 ? log : [{
		role: "agent",
		text: "Scrie aici. Lipește un text sau întreabă. Îți răspund în aceeași conversație. Tot ce vorbim rămâne."
	}];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto flex max-w-3xl flex-col gap-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "flex flex-col gap-1",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kicker, { children: "Chat" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "font-display text-2xl text-fg",
					children: "NOUS"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col gap-2",
				children: [
					bubbles.map((turn, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: `max-w-[88%] rounded-2xl px-4 py-3 ${turn.role === "user" ? "ml-auto bg-accent text-accent-fg" : "mr-auto bg-surface text-fg"}`,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "whitespace-pre-wrap text-base leading-relaxed",
							children: turn.text
						})
					}, `${turn.role}-${index}`)),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { ref: bottomRef }),
					liveFindings.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("summary", {
						className: "min-h-11 cursor-pointer text-sm text-subtle",
						children: "Doctoratul, înăuntru"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-2 flex flex-col gap-1",
						children: liveFindings.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: `?view=creier&id=${item.entry.id}`,
							className: "min-h-11 text-sm text-accent",
							children: item.entry.title
						}, item.entry.id))
					})] })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				method: "get",
				action: "?",
				className: "sticky bottom-20 z-20 flex flex-col gap-2 bg-bg pb-2 md:bottom-0",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "hidden",
						name: "view",
						value: "creier"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "hidden",
						name: "t",
						value: working
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
						name: "m",
						rows: 2,
						placeholder: "Scrie un mesaj",
						className: "min-h-14 w-full rounded-2xl border border-line bg-surface px-4 py-3 text-base text-fg outline-none placeholder:text-subtle"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "submit",
							value: "Trimite",
							className: "min-h-12 flex-1 rounded-sm bg-accent text-base font-medium text-accent-fg"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => {
								setLog([]);
								saveLog([]);
							},
							className: "min-h-12 rounded-sm border border-line px-4 text-sm text-muted",
							children: "Șterge"
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
				...log.length > 0 ? {} : { open: true },
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("summary", {
					className: "min-h-11 cursor-pointer text-sm text-muted",
					children: "Noduri, audit și trasee"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-3 flex flex-col gap-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Connectome, { active: node }),
						node && cluster.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							ref: clusterRef,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mb-2 text-sm font-medium text-fg",
								children: nodeMeta?.label ?? node
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex flex-col gap-1",
								children: cluster.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: `?view=creier&id=${item.id}`,
									className: "min-h-11 text-sm text-accent",
									children: item.title
								}, item.id))
							})] })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mb-2 text-sm font-medium text-fg",
							children: "Audit"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex flex-col gap-2 text-sm text-muted",
							children: audit.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-fg",
									children: row.claim
								}),
								" — ",
								row.verdict
							] }, row.claim))
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mb-2 text-sm font-medium text-fg",
							children: "Trasee"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex flex-col gap-1",
							children: trails.map((trail) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Jump, {
								query: {
									view: "trasee",
									id: trail.id
								},
								label: trail.title,
								className: "text-sm text-accent"
							}, trail.id))
						})] })
					]
				})]
			})
		]
	});
}
var statusLabel = {
	ține: "Ține",
	mort: "Nu s-a ținut",
	mic: "Efect mic",
	contestat: "Contestat"
};
var blocks = [
	["mechanism", "Mecanism"],
	["substrate", "Substrat"],
	["evidence", "Dovadă"],
	["signature", "Semnătură"],
	["recognize", "Cum recunoști"],
	["design", "Cum proiectezi cinstit"],
	["refuse", "Ce nu se face"],
	["limits", "Limită"]
];
function Dossier({ id, back }) {
	const entry = getEntry(id);
	const saved = useNous((state) => state.saved);
	const toggleSaved = useNous((state) => state.toggleSaved);
	const addNote = useNous((state) => state.addNote);
	const [note, setNote] = (0, import_react.useState)("");
	if (!entry) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Intrarea nu există în atlas." }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
		href: "?view=atlas",
		className: "mt-4 inline-flex min-h-11 items-center text-sm text-muted",
		children: "Înapoi la atlas"
	})] });
	const related = entry.related.map((item) => entries.find((candidate) => candidate.id === item)).filter((item) => item !== void 0);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "mx-auto flex max-w-3xl flex-col gap-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
				href: `?view=${back}`,
				className: "inline-flex min-h-11 items-center text-sm text-muted",
				children: "Înapoi"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "flex flex-col gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Kicker, { children: [
						domainLabel[entry.domain],
						" · ",
						entry.kicker
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "font-display text-2xl leading-tight text-fg md:text-4xl",
						children: entry.title
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "nous-read text-lg text-fg",
						children: entry.summary
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex flex-wrap gap-2",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
					variant: saved.includes(entry.id) ? "solid" : "ghost",
					onClick: () => toggleSaved(entry.id),
					children: saved.includes(entry.id) ? "Păstrat în caiet" : "Păstrează în caiet"
				})
			}),
			entry.protocols && entry.protocols.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kicker, { children: "Protocoale" }), entry.protocols.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-baseline justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-mono text-xs text-subtle",
							children: item.cite
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "shrink-0 font-mono text-xs text-accent",
							children: statusLabel[item.status]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm text-muted tabular-nums",
						children: item.n
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "nous-read mt-2 text-sm",
						children: item.result
					})
				] }, item.cite))]
			}),
			blocks.map(([key, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kicker, { children: label }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "nous-read mt-2 text-fg",
				children: entry[key]
			})] }, key)),
			related.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kicker, { children: "Legături" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-3 flex flex-col gap-2",
				children: related.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					href: `?view=creier&id=${item.id}`,
					className: "flex min-h-11 items-center rounded-sm border border-line px-3 text-left text-sm",
					children: item.title
				}, item.id))
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kicker, { children: "Notă proprie" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
					value: note,
					onChange: (event) => setNote(event.target.value),
					rows: 3,
					placeholder: "Ce vrei să ții minte din fișa asta",
					className: "mt-3 w-full resize-none rounded-sm border border-line bg-bg px-3 py-3 text-sm text-fg outline-none placeholder:text-subtle"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
					className: "mt-3",
					variant: "ghost",
					disabled: note.trim().length < 2,
					onClick: () => {
						addNote(note, entry.id);
						setNote("");
					},
					children: "Salvează nota"
				})
			] })
		]
	});
}
var pulls = [
	1,
	2,
	4,
	7,
	11,
	16
];
function VariableLab() {
	const [n, setN] = (0, import_react.useState)(0);
	const [hits, setHits] = (0, import_react.useState)(0);
	const [last, setLast] = (0, import_react.useState)("");
	const extinct = n >= 16;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "nous-read text-sm",
			children: "Tragi de un flux care dă un semnal rar, fără orar. Raportul variabil, la Skinner, nu te învață când să te oprești: următoarea tragere poate fi cea bună. După a șaisprezecea, nu mai vine nimic. Vezi cât de greu se simte oprirea."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-4 font-display text-4xl tabular-nums",
			children: last === "semnal" ? "Semnal" : n === 0 ? "—" : "Gol"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "mt-1 text-sm text-subtle tabular-nums",
			children: [
				"Trageri ",
				n,
				" · semnale ",
				hits,
				extinct ? " · extincție, dacă te oprești" : ""
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-4 flex gap-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
				onClick: () => {
					const next = n + 1;
					const won = pulls.includes(next);
					setN(next);
					setLast(won ? "semnal" : "nimic");
					if (won) setHits((value) => value + 1);
				},
				children: "Trage"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
				variant: "ghost",
				onClick: () => {
					setN(0);
					setHits(0);
					setLast("");
				},
				children: "Reset"
			})]
		}),
		n > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "nous-read mt-3 text-sm",
			children: extinct ? "De șaisprezece încoace e gol. Oprirea e rațională abia acum, și tot se simte prematură. Asta e rezistența la extincție, nu lipsa de caracter." : last === "semnal" ? "Semnalul a venit fără program. Creierul de wanting notează surpriza, nu sațietatea." : "Golul nu e un semn de oprire. Pe un program variabil, golul este cea mai mare parte a timpului."
		})
	] });
}
var loops = [
	{
		id: "a",
		text: "Răspunde-i Irinei despre chirie",
		open: true
	},
	{
		id: "b",
		text: "Plătește factura de lumină",
		open: false
	},
	{
		id: "c",
		text: "Confirmă prezența la cină",
		open: true
	},
	{
		id: "d",
		text: "Trimite contractul semnat",
		open: false
	},
	{
		id: "e",
		text: "Verifică dacă ai închis aragazul",
		open: true
	},
	{
		id: "f",
		text: "Spune-i lui Radu că ai ajuns",
		open: false
	}
];
function ZeigarnikLab() {
	const [phase, setPhase] = (0, import_react.useState)("read");
	const [picked, setPicked] = (0, import_react.useState)([]);
	function toggle(id) {
		setPicked((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);
	}
	const openHits = loops.filter((item) => item.open && picked.includes(item.id)).length;
	const closedHits = loops.filter((item) => !item.open && picked.includes(item.id)).length;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [
		phase === "read" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-col gap-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "nous-read text-sm",
					children: "Citește cele șase restanțe. Trei sunt închise, trei rămân deschise. Apoi le ascundem. Zeigarnik a găsit că neterminatul se ține mai bine. Replicarea e neregulată: proba îți arată protocolul, nu îți pune un diagnostic."
				}),
				loops.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "rounded-sm border border-line px-3 py-2 text-sm",
					children: [item.text, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "mt-1 block text-xs text-subtle",
						children: item.open ? "Rămâne deschisă" : "Ai închis-o"
					})]
				}, item.id)),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
					onClick: () => setPhase("recall"),
					children: "Ascunde-le"
				})
			]
		}),
		phase === "recall" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-col gap-2",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm",
					children: "Bifează ce îți amintești, fără să te întorci."
				}),
				loops.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => toggle(item.id),
					className: picked.includes(item.id) ? "min-h-11 rounded-sm border border-accent bg-elevated px-3 text-left text-sm" : "min-h-11 rounded-sm border border-line px-3 text-left text-sm",
					children: item.text
				}, item.id)),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
					onClick: () => setPhase("done"),
					disabled: picked.length === 0,
					children: "Compară"
				})
			]
		}),
		phase === "done" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "nous-read text-sm",
			children: [
				"Deschise ținute minte: ",
				openHits,
				" din 3. Închise: ",
				closedHits,
				" din 3. Dacă deschisele au câștigat, ai văzut efectul pe tine, o dată. Dacă nu, e tot compatibil cu literatura: restanța trage mai ales când scopul conta. Un badge face exact asta — lasă bucla fără sfârșit, ca să rămâi cu ea."
			]
		})
	] });
}
var headlines = [
	{
		id: "n1",
		text: "Au ascuns cifra. Cine plătește.",
		tone: "amenințare"
	},
	{
		id: "n2",
		text: "Orașul deschide o linie de noapte spre gară.",
		tone: "neutru"
	},
	{
		id: "p1",
		text: "Trădare. Lista celor care au votat împotrivă.",
		tone: "amenințare"
	},
	{
		id: "u1",
		text: "Piața repară acoperișul halei vechi.",
		tone: "neutru"
	},
	{
		id: "n3",
		text: "Copiii voștri sunt cobai. Dovezile pe care nu le vezi.",
		tone: "amenințare"
	},
	{
		id: "u2",
		text: "Biblioteca prelungește programul joia.",
		tone: "neutru"
	},
	{
		id: "p2",
		text: "Incompetență criminală la apă. Cine tace.",
		tone: "amenințare"
	},
	{
		id: "u3",
		text: "Se schimbă orarul de la stare civilă.",
		tone: "neutru"
	}
];
function NegativityLab() {
	const order = (0, import_react.useMemo)(() => [...headlines].sort(() => Math.random() - .5), []);
	const [picked, setPicked] = (0, import_react.useState)([]);
	function toggle(id) {
		setPicked((current) => {
			if (current.includes(id)) return current.filter((item) => item !== id);
			if (current.length >= 3) return current;
			return [...current, id];
		});
	}
	const threat = order.filter((item) => picked.includes(item.id) && item.tone === "amenințare").length;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "nous-read text-sm",
			children: "Alege trei titluri pe care le-ai deschide. Jumătate sunt amenințare fără cifră, jumătate sunt vești mici și verificabile. Negativitatea nu e o conspirație. Este faptul că alarma trage privirea mai tare decât utilul."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-3 flex flex-col gap-2",
			children: order.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: () => toggle(item.id),
				className: picked.includes(item.id) ? "min-h-11 rounded-sm border border-accent bg-elevated px-3 text-left text-sm" : "min-h-11 rounded-sm border border-line px-3 text-left text-sm",
				children: item.text
			}, item.id))
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "mt-3 text-sm tabular-nums",
			children: [
				picked.length,
				"/3 · din ele, amenințări: ",
				threat
			]
		}),
		picked.length === 3 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "nous-read mt-2 text-sm",
			children: threat >= 2 ? "Mâna a preferat acuza. Într-un clasament care măsoară oprirea degetului, titlurile astea urcă singure. Brady a măsurat același lucru pe limbajul moral-emoțional." : "Ai ocolit alarma. E posibil, și e exact mușchiul pe care un feed de indignare nu îl antrenează. Efectul de grup tot înclină spre amenințare."
		})
	] });
}
var shown = [
	{
		id: "a",
		title: "De ce au tăcut",
		note: "Indignare, fără numitor"
	},
	{
		id: "b",
		title: "Momentul care a rupt internetul",
		note: "Climax tăiat, buclă deschisă"
	},
	{
		id: "c",
		title: "Adevărul pe care nu ți-l spun",
		note: "Confirmare, un singur sens"
	}
];
var hidden = [
	"Cifrele întregi, cu sursa",
	"Argumentul cel mai bun al celeilalte părți",
	"Ce s-a întâmplat după climax",
	"O corecție a știrii de ieri",
	"Un om care și-a schimbat părerea",
	"Contextul de dinaintea citatului"
];
function MenuLab() {
	const [choice, setChoice] = (0, import_react.useState)("");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "nous-read text-sm",
			children: "Alege liber ce vrei să vezi. Apoi ne uităm la ce nu ți s-a oferit. Click-ul e al tău. Meniul nu e."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-3 flex flex-col gap-2",
			children: shown.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: () => setChoice(item.id),
				className: choice === item.id ? "min-h-11 rounded-sm border border-accent bg-elevated px-3 py-2 text-left" : "min-h-11 rounded-sm border border-line px-3 py-2 text-left",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "block text-sm",
					children: item.title
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "block text-xs text-subtle",
					children: item.note
				})]
			}, item.id))
		}),
		choice && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm",
					children: "Ai ales înăuntrul raftului. Astea nu erau pe raft, deci nu le-ai putut alege:"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-2 flex flex-col gap-1 text-sm text-muted",
					children: hidden.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
						className: "rounded-sm border border-line px-3 py-2",
						children: item
					}, item))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "nous-read mt-3 text-sm",
					children: "Senzația de descoperire e reală. Este incompletă. Libet nu dovedește că nu există agent. Dovedește doar că nu trebuie să confunzi degetul cu arhitectul listei."
				})
			]
		})
	] });
}
var reels = [
	"Vacanță, lumină perfectă, nimeni obosit",
	"Corp filtrat, oglinda reală nu încape",
	"Promovare anunțată ca destin",
	"Masă lungă, toți prezenți, tu nu ești în cadru"
];
function CompareLab() {
	const [before, setBefore] = (0, import_react.useState)(5);
	const [after, setAfter] = (0, import_react.useState)(5);
	const [phase, setPhase] = (0, import_react.useState)("before");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [
		phase === "before" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-col gap-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "nous-read text-sm",
					children: "Înainte de orice cadru: cum e ziua ta, de la 1 la 7, așa cum e în cameră."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "tabular-nums",
					children: ["Ziua: ", before]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					type: "range",
					min: 1,
					max: 7,
					value: before,
					onChange: (event) => setBefore(Number(event.target.value))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
					onClick: () => setPhase("reel"),
					children: "Arată vârfurile altora"
				})
			]
		}),
		phase === "reel" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-col gap-2",
			children: [reels.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "rounded-sm border border-line px-3 py-3 text-sm",
				children: item
			}, item)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
				className: "mt-2",
				onClick: () => setPhase("after"),
				children: "Notează din nou"
			})]
		}),
		phase === "after" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-col gap-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm",
					children: "Aceeași zi, aceeași cameră. Cum o notezi acum?"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "tabular-nums",
					children: ["Ziua: ", after]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					type: "range",
					min: 1,
					max: 7,
					value: after,
					onChange: (event) => setAfter(Number(event.target.value))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
					onClick: () => setPhase("done"),
					children: "Compară"
				})
			]
		}),
		phase === "done" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "nous-read text-sm",
			children: [
				"Înainte ",
				before,
				", după ",
				after,
				", diferență ",
				after - before,
				". Festinger: fără o măsură obiectivă, te situezi prin alții. Feed-ul nu îți arată media lor. Îți arată un coș de maxime. Orben și Przybylski au găsit, la populație, efecte mici. O seară poate tot să se mute. Nu e un diagnostic. Este o comparație cu un raft trucat."
			]
		})
	] });
}
var claim = {
	text: "Au închis apa tot cartierul ca să pedepsească un vot. Distribuie înainte să șteargă.",
	source: "Nu există o sursă. Cartierul are o avarie anunțată de ieri, pe o stradă, cu orar de reluare."
};
function OutrageLab() {
	const [started] = (0, import_react.useState)(() => performance.now());
	const [ms, setMs] = (0, import_react.useState)(null);
	const [path, setPath] = (0, import_react.useState)("");
	function pick(next) {
		setMs(Math.round(performance.now() - started));
		setPath(next);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "nous-read text-sm",
			children: "Indignarea cere viteză. Verificarea cere o sursă. Nu măsurăm o amigdală. Măsurăm cât de repede pleacă degetul înainte de numitor."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-4 font-display text-2xl",
			children: claim.text
		}),
		!path && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-4 flex flex-col gap-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
				variant: "ghost",
				onClick: () => pick("share"),
				children: "Distribuie indignarea"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
				onClick: () => pick("check"),
				children: "Cere sursa"
			})]
		}),
		path && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-sm tabular-nums",
					children: [
						ms,
						" ms · ",
						path === "share" ? "ai distribuit" : "ai cerut sursa"
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "nous-read mt-3 text-sm",
					children: claim.source
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "nous-read mt-3 text-sm",
					children: path === "share" ? "Viteza s-a simțit ca datorie civică. Sursa nu era în propoziție. Hijack-ul popular spune că prefrontalul s-a stins. Mai exact: saliența a câștigat pentru că regula, cere sursa, nu era în drum." : "Pauza a lăsat regula să intre. Nu ai dovedit că ești imun. Ai mutat decizia de pe indiciul moral pe propoziție. Asta e toată apărarea care încape într-un buton."
				})
			]
		})
	] });
}
var scenes = [
	{
		context: "Cadrul de dinainte: un sicriu, oameni în negru.",
		options: [
			"Durere",
			"Bucurie",
			"Foame"
		]
	},
	{
		context: "Cadrul de dinainte: un copil care deschide un cadou.",
		options: [
			"Durere",
			"Bucurie",
			"Foame"
		]
	},
	{
		context: "Cadrul de dinainte: o farfurie goală, pe o masă goală.",
		options: [
			"Durere",
			"Bucurie",
			"Foame"
		]
	}
];
function KuleshovLab() {
	const [step, setStep] = (0, import_react.useState)(0);
	const [picks, setPicks] = (0, import_react.useState)([]);
	const scene = scenes[step];
	function pick(label) {
		const next = [...picks, label];
		setPicks(next);
		setStep((value) => value + 1);
	}
	if (!scene) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
		className: "nous-read text-sm",
		children: [
			"Ai citit aceeași față neutră de trei ori, ca ",
			picks.join(", "),
			". Protocolul ăsta e legenda. Barratt, 2016, cu 36 de oameni, a găsit că categoria tinde să urmeze contextul, dar privirea pe față nu a arătat diferența așteptată. Calbi, 2017: frica mută scorul cu 1,29 puncte față de neutru. Bucuria nu se deosebește (p = 0,17). EEG-ul din 2019 citește efectul ca o așteptare pusă de context, nu ca o emoție nouă pe față."
		]
	}) });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "text-xs text-subtle tabular-nums",
			children: [step + 1, "/3 · fața din cadru este mereu aceeași, neutră"]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-3 font-display text-2xl",
			children: "O față care nu face nimic."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "nous-read mt-2 text-sm",
			children: scene.context
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-3 text-sm",
			children: "Ce simte?"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-3 flex flex-col gap-2",
			children: scene.options.map((label) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
				variant: "ghost",
				onClick: () => pick(label),
				children: label
			}, label))
		})
	] });
}
var clips = [
	"Un fapt mic, spus întreg. Poți ieși.",
	"O întrebare deschisă. Răspunsul, în următorul.",
	"Aproape. Mai lipsește o cifră.",
	"Cifra, dar muzica spune că nu e gata.",
	"Aceeași emoție, un ton mai tare.",
	"Tonul cere încă unul ca să se justifice."
];
function OneMoreLab() {
	const [index, setIndex] = (0, import_react.useState)(0);
	const [started] = (0, import_react.useState)(() => Date.now());
	const [stopped, setStopped] = (0, import_react.useState)(false);
	if (stopped || index >= clips.length) {
		const seconds = Math.max(1, Math.round((Date.now() - started) / 1e3));
		const seen = stopped ? index : clips.length;
		return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "tabular-nums",
			children: [
				seen,
				" unități · ",
				seconds,
				" s în probă"
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "nous-read mt-3 text-sm",
			children: [
				stopped ? "Te-ai oprit. Într-un flux adevărat, oprirea nu e butonul mare. Continuarea e. Minutele deja date se simt ca o investiție. Nu se întorc dacă mai stai." : "Ai mers până la capăt. Hiperbola face fiecare încă unul mic. Suma nu a fost aleasă niciodată. A fost amânată de șase ori.",
				" ",
				"Tu cel de dinaintea probei nu simțea pulsul celui din probă. De asta planul de dimineață pierde în fața cadrului."
			]
		})] });
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "text-xs text-subtle tabular-nums",
			children: [
				index + 1,
				"/",
				clips.length
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-3 font-display text-2xl",
			children: clips[index]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-4 flex flex-col gap-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
				onClick: () => {
					setStopped(true);
				},
				children: "Mă opresc aici"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
				variant: "ghost",
				onClick: () => setIndex((value) => value + 1),
				children: "Încă unul"
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-3 text-sm text-muted",
			children: "În produse, butoanele sunt invers: încă unul nu cere nimic, oprirea cere un gest."
		})
	] });
}
function GapLab() {
	const [pick, setPick] = (0, import_react.useState)("");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "nous-read text-sm",
			children: "Pe care îl deschizi? Curiozitatea, la Loewenstein, doare când vezi gaura și nu o poți umple. Titlul fabrică gaura. Închiderea, chiar banală, se simte ca o recompensă."
		}),
		!pick && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-4 flex flex-col gap-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
				variant: "ghost",
				onClick: () => setPick("intreg"),
				children: "S-a schimbat orarul la stare civilă: joi, 9–13."
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
				variant: "ghost",
				onClick: () => setPick("gaura"),
				children: "Ce au găsit în sertar. N-o să crezi numărul."
			})]
		}),
		pick && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "nous-read mt-4 text-sm",
			children: [
				"Ai ales varianta ",
				pick === "gaura" ? "cu gaură" : "închisă",
				". Conținutul celei cu gaură, dacă ar exista, ar fi aici un proces-verbal public, numărul 14, deja pe site-ul primăriei. Gaura era produsul. Faptul era plicticos și complet. Dacă ai ales totuși gaura, ai simțit mâncărimea, nu valoarea. Dacă ai ales orarul, ai ocolit captura de data asta. Grupurile, în medie, nu o ocolesc."
			]
		})
	] });
}
var catalog = [
	{
		id: "ancorare",
		title: "Ancorarea",
		source: "Tversky & Kahneman, 1974",
		blurb: "Un număr absurd, pus înainte, trage estimarea."
	},
	{
		id: "incadrare",
		title: "Încadrarea",
		source: "Tversky & Kahneman, 1981",
		blurb: "Aceeași matematică, două rame, două alegeri."
	},
	{
		id: "pierdere",
		title: "Aversiunea la pierdere",
		source: "Kahneman & Tversky, 1979",
		blurb: "Un pariu cu valoare pozitivă, refuzat."
	},
	{
		id: "conformitate",
		title: "Conformitatea",
		source: "Asch, 1951",
		blurb: "Linia e clară. Grupul spune altceva."
	},
	{
		id: "cascada",
		title: "Pragurile",
		source: "Granovetter, 1978",
		blurb: "Mulțimea nu are suflet. Are o distribuție."
	},
	{
		id: "ignoranta",
		title: "Ignoranța pluralistă",
		source: "Prentice & Miller",
		blurb: "Toți joacă o normă pe care nimeni nu o crede."
	},
	{
		id: "stroop",
		title: "Conflictul Stroop",
		source: "Stroop, 1935",
		blurb: "Cuvântul citește singur. Culoarea cere control."
	},
	{
		id: "disonanta",
		title: "Disonanța",
		source: "Brehm, 1956",
		blurb: "După alegere, opțiunile se despart în minte."
	},
	{
		id: "variabila",
		title: "Recompensa fără orar",
		source: "Ferster & Skinner, 1957",
		blurb: "Tragi. Uneori vine. Golul nu te învață să te oprești."
	},
	{
		id: "zeigarnik",
		title: "Bucla deschisă",
		source: "Zeigarnik, 1927",
		blurb: "Neterminatul se ține. Încheiatul se lasă."
	},
	{
		id: "negativitate",
		title: "Magnetul de alarmă",
		source: "Baumeister · Brady, 2017",
		blurb: "Din opt titluri, mâna alege acuza."
	},
	{
		id: "meniu",
		title: "Meniul deja ales",
		source: "Thaler & Sunstein",
		blurb: "Click-ul e liber. Raftul nu e."
	},
	{
		id: "comparatie",
		title: "Coșul de maxime",
		source: "Festinger, 1954",
		blurb: "Te compari cu vârful altora, nu cu media lor."
	},
	{
		id: "indignare",
		title: "Înainte de sursă",
		source: "Saliență, nu comutator",
		blurb: "Indignarea pleacă înaintea numitorului."
	},
	{
		id: "kuleshov",
		title: "Tăietura",
		source: "Kuleshov, reinterpretat",
		blurb: "Aceeași față. Trei contexte. Trei emoții."
	},
	{
		id: "gol",
		title: "Gaura din titlu",
		source: "Loewenstein",
		blurb: "Nu știi numărul. De asta rămâi."
	},
	{
		id: "inca-unul",
		title: "Încă unul",
		source: "Ainslie · cost scufundat",
		blurb: "Oprirea e un gest. Continuarea nu e."
	}
];
function Labs({ lab }) {
	if (!lab) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto flex max-w-3xl flex-col gap-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kicker, { children: "Laborator" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
				className: "mt-2 font-display text-2xl md:text-4xl",
				children: [catalog.length, " probe, pe tine."]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "nous-read mt-3 text-muted",
				children: "O încercare nu te diagnostichează. Îți arată protocolul. Efectele clasice sunt, aproape toate, diferențe între grupuri, nu sentințe despre un om."
			})
		] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid gap-3",
			children: catalog.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
				href: `?view=lab&lab=${item.id}`,
				className: "block rounded-xl border border-line bg-surface p-4 text-left",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-mono text-xs text-subtle",
						children: item.source
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "mt-1 block font-display text-2xl",
						children: item.title
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "mt-1 block text-sm text-muted",
						children: item.blurb
					})
				]
			}, item.id))
		})]
	});
	const meta = catalog.find((item) => item.id === lab);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto flex max-w-3xl flex-col gap-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
				href: "?view=lab",
				className: "inline-flex min-h-11 items-center text-sm text-muted",
				children: "Toate probele"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kicker, { children: meta?.source }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-2 font-display text-2xl md:text-4xl",
				children: meta?.title
			})] }),
			lab === "ancorare" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnchorLab, {}),
			lab === "incadrare" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FrameLab, {}),
			lab === "pierdere" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LossLab, {}),
			lab === "conformitate" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConformLab, {}),
			lab === "cascada" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CascadeLab, {}),
			lab === "ignoranta" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IgnoranceLab, {}),
			lab === "stroop" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StroopLab, {}),
			lab === "disonanta" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DissonanceLab, {}),
			lab === "variabila" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VariableLab, {}),
			lab === "zeigarnik" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ZeigarnikLab, {}),
			lab === "negativitate" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NegativityLab, {}),
			lab === "meniu" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuLab, {}),
			lab === "comparatie" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CompareLab, {}),
			lab === "indignare" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(OutrageLab, {}),
			lab === "kuleshov" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(KuleshovLab, {}),
			lab === "gol" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GapLab, {}),
			lab === "inca-unul" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(OneMoreLab, {})
		]
	});
}
function AnchorLab() {
	const anchor = (0, import_react.useMemo)(() => Math.random() < .5 ? 12 : 78, []);
	const [phase, setPhase] = (0, import_react.useState)("compare");
	const [side, setSide] = (0, import_react.useState)("");
	const [guess, setGuess] = (0, import_react.useState)(40);
	const truth = 28;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "nous-read",
			children: "În protocolul clasic, ancora e trasă la întâmplare, apoi omul estimează procentul de state africane în ONU. Adevărul e aproximativ 28 din 100. Efectul se vede între oameni, nu într-o singură încercare."
		}),
		phase === "compare" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-4 flex flex-col gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
				"Procentul este mai mare sau mai mic decât ",
				anchor,
				"?"
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
					variant: "ghost",
					onClick: () => {
						setSide("mai mic");
						setPhase("estimate");
					},
					children: "Mai mic"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
					variant: "ghost",
					onClick: () => {
						setSide("mai mare");
						setPhase("estimate");
					},
					children: "Mai mare"
				})]
			})]
		}),
		phase === "estimate" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-4 flex flex-col gap-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "tabular-nums",
					children: [
						"Estimarea ta: ",
						guess,
						"%"
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					type: "range",
					min: 0,
					max: 100,
					value: guess,
					onChange: (event) => setGuess(Number(event.target.value)),
					className: "w-full"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
					onClick: () => setPhase("done"),
					children: "Închide estimarea"
				})
			]
		}),
		phase === "done" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "nous-read mt-4 text-sm",
			children: [
				"Ancora a fost ",
				anchor,
				". Ai zis ",
				side || "—",
				", apoi ",
				guess,
				". Adevărul de laborator e ",
				truth,
				". Distanța până la adevăr: ",
				Math.abs(guess - truth),
				". O ancoră mare trage grupul în sus, una mică în jos, chiar când oamenii știu că numărul e absurd. Pe o singură persoană poate să nu se vadă. Mecanismul e între grupuri."
			]
		})
	] });
}
function FrameLab() {
	const gain = (0, import_react.useMemo)(() => Math.random() < .5, []);
	const [pick, setPick] = (0, import_react.useState)("");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "nous-read text-sm",
			children: "600 de oameni. Aceeași matematică, două rame. În câștig, siguranța pare înțeleaptă. În pierdere, același număr împinge spre risc. Tversky și Kahneman, problema asiatică."
		}),
		!pick && gain && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-4 flex flex-col gap-2",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Dacă adopți programul, cum salvezi?" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
					variant: "ghost",
					onClick: () => setPick("sigur"),
					children: "200 salvați sigur"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
					variant: "ghost",
					onClick: () => setPick("risc"),
					children: "1/3 șansă să salvezi 600, 2/3 să nu salvezi pe nimeni"
				})
			]
		}),
		!pick && !gain && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-4 flex flex-col gap-2",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Dacă adopți programul, cine moare?" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
					variant: "ghost",
					onClick: () => setPick("sigur"),
					children: "400 mor sigur"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
					variant: "ghost",
					onClick: () => setPick("risc"),
					children: "1/3 șansă să nu moară nimeni, 2/3 să moară 600"
				})
			]
		}),
		pick && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "nous-read mt-4 text-sm",
			children: [
				"Ai ales varianta ",
				pick === "sigur" ? "sigură" : "riscantă",
				" în rama ",
				gain ? "de câștig" : "de pierdere",
				". 200 salvați sigur este identic cu 400 mor sigur. Riscul e același număr, spus pe dos. Grupurile schimbă preferința când se schimbă rama, nu când se schimbă matematica. O alegere a ta nu dovedește efectul. Îți arată că rama era deja în întrebare."
			]
		})
	] });
}
function LossLab() {
	const [take, setTake] = (0, import_react.useState)(null);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "nous-read text-sm",
		children: "O aruncare de monedă. Ban: pierzi 100. Stemă: câștigi 150. Valoarea așteptată e pozitivă, +25. Majoritățile refuză până când câștigul e cam dublu față de pierdere."
	}), take === null ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mt-4 flex gap-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
			onClick: () => setTake(true),
			children: "Iau pariul"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
			variant: "ghost",
			onClick: () => setTake(false),
			children: "Îl refuz"
		})]
	}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
		className: "nous-read mt-4 text-sm",
		children: [
			take ? "L-ai luat. Față de media de laborator, ești pe partea subțire. Pierderea de 100 cântărește, pentru mulți, ca un câștig în jur de 200." : "L-ai refuzat. Asta face majoritatea. Pierderea sigură în sentiment bate câștigul mai mare și nesigur. Nu e iraționalitate de caracter. Este o cântărire asimetrică, măsurată.",
			" ",
			"Lambda clasică e în jur de 2, nu infinit. Un pariu refuzat o dată nu îți măsoară coeficientul."
		]
	})] });
}
var lines = [
	{
		id: "a",
		label: "A",
		width: "w-16"
	},
	{
		id: "b",
		label: "B",
		width: "w-28"
	},
	{
		id: "c",
		label: "C",
		width: "w-20"
	}
];
function ConformLab() {
	const [pick, setPick] = (0, import_react.useState)("");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "nous-read text-sm",
			children: "Linia de referință are lungimea lui B. Patru oameni înaintea ta spun, clar, A. În protocolul lui Asch, ei erau instruiți. Linia rămâne vizibilă."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-4 flex items-end gap-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs text-subtle",
				children: "Referință"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mt-2 h-1 w-28 bg-fg" })] }), lines.map((line) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs text-subtle",
				children: line.label
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `mt-2 h-1 bg-muted ${line.width}` })] }, line.id))]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "mt-4 text-sm text-muted",
			children: [
				"Înaintea ta: ",
				[
					"B",
					"B",
					"B",
					"B"
				].join(", "),
				"."
			]
		}),
		!pick ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-3 flex gap-2",
			children: lines.map((line) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
				variant: "ghost",
				onClick: () => setPick(line.label),
				children: line.label
			}, line.id))
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "nous-read mt-4 text-sm",
			children: [
				"Ai spus ",
				pick,
				". Potrivirea vizibilă e B. Dacă ai spus A, ai mers cu grupul împotriva liniei. În studiile lui Asch, o treime din răspunsuri au fost de acest fel, deși aproape nimeni nu greșea singur. Dacă ai spus B, ai ținut proba. Efectul nu e că toți cedează. Este că un grup unanim mută o minoritate mare, pe un fapt pe care îl vezi."
			]
		})
	] });
}
var thresholds = [
	0,
	0,
	1,
	1,
	2,
	3,
	4,
	5,
	6,
	8,
	10,
	12,
	14,
	16,
	18,
	20,
	22,
	24,
	25,
	26,
	27,
	28,
	29,
	30,
	31,
	32,
	33,
	34,
	40,
	40,
	45,
	50,
	55,
	60,
	70,
	80
];
function CascadeLab() {
	const [joined, setJoined] = (0, import_react.useState)(() => thresholds.map(() => false));
	const [steps, setSteps] = (0, import_react.useState)(0);
	const [stalled, setStalled] = (0, import_react.useState)(false);
	const on = joined.filter(Boolean).length;
	function step() {
		const count = joined.filter(Boolean).length;
		const next = thresholds.map((threshold, index) => joined[index] || threshold <= count);
		const moved = next.some((value, index) => value !== joined[index]);
		setJoined(next);
		setSteps((value) => value + 1);
		setStalled(!moved);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "nous-read text-sm",
			children: "36 de oameni. Fiecare intră doar dacă sunt deja destui. Doi intră oricum. Restul au praguri din ce în ce mai mari. Nu există un suflet al mulțimii. Există o distribuție."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-4 grid grid-cols-6 gap-2",
			children: thresholds.map((threshold, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: joined[index] ? "flex h-11 items-center justify-center rounded-sm bg-accent text-xs text-accent-fg tabular-nums" : "flex h-11 items-center justify-center rounded-sm border border-line text-xs text-subtle tabular-nums",
				children: threshold
			}, `${threshold}-${index}`))
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
			className: "mt-4",
			onClick: step,
			disabled: on === 36,
			children: "Pas"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "mt-3 text-sm tabular-nums",
			children: [
				"Activi ",
				on,
				"/36 · pași ",
				steps,
				".",
				" ",
				on === 36 ? "Cascada a cuprins grupul." : stalled ? "Dacă un pas nu mai mișcă pe nimeni, lipsește veriga, nu voința colectivă." : steps > 0 ? "Urcă atât cât pragul următor încape în câți sunt deja înăuntru." : "Pornește pasul."
			]
		})
	] });
}
var crowd = [
	{
		name: "Irina",
		priv: false
	},
	{
		name: "Mara",
		priv: false
	},
	{
		name: "Tudor",
		priv: true
	},
	{
		name: "Radu",
		priv: false
	},
	{
		name: "Elena",
		priv: false
	},
	{
		name: "Paul",
		priv: false
	},
	{
		name: "Ana",
		priv: true
	}
];
function IgnoranceLab() {
	const [open, setOpen] = (0, import_react.useState)(false);
	const [mine, setMine] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "nous-read text-sm",
			children: "Șapte oameni aplaudă o decizie. Public, toți par de acord. În privat, majoritatea nu o vrea. Fiecare crede că el e excepția, pentru că vede doar fețele."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-4 grid grid-cols-2 gap-2",
			children: [crowd.map((person) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-sm border border-line px-3 py-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm",
					children: person.name
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-subtle",
					children: open ? person.priv ? "O crede" : "Nu o crede" : "De acord, în public"
				})]
			}, person.name)), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-sm border border-accent px-3 py-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm",
					children: "Tu"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-xs text-subtle",
					children: [mine ? "O crezi" : "Nu o crezi", " · public, aplauzi"]
				})]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-4 flex flex-wrap gap-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
				variant: "ghost",
				onClick: () => setMine((value) => !value),
				children: "Schimbă ce crezi tu"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
				onClick: () => setOpen(true),
				children: "Arată privatul"
			})]
		}),
		open && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "nous-read mt-3 text-sm",
			children: "Cinci din șapte nu cred decizia. Norma a stat în picioare pentru că nimeni nu a văzut decât aplauzele. Corectarea distribuției reale o dezumflă mai bine decât o predică."
		})
	] });
}
var inks = [
	{
		id: "red",
		word: "ROȘU",
		label: "Roșu",
		cls: "text-ink-red"
	},
	{
		id: "blue",
		word: "ALBASTRU",
		label: "Albastru",
		cls: "text-ink-blue"
	},
	{
		id: "green",
		word: "VERDE",
		label: "Verde",
		cls: "text-ink-green"
	},
	{
		id: "bone",
		word: "CREM",
		label: "Crem",
		cls: "text-fg"
	}
];
function makeStroop() {
	const trials = [];
	for (const ink of inks) {
		trials.push({
			word: ink.word,
			ink,
			congruent: true
		});
		trials.push({
			word: ink.word,
			ink,
			congruent: true
		});
	}
	for (let index = 0; index < inks.length; index += 1) {
		const word = inks[index];
		const ink = inks[(index + 1) % inks.length];
		trials.push({
			word: word.word,
			ink,
			congruent: false
		});
		const ink2 = inks[(index + 2) % inks.length];
		trials.push({
			word: word.word,
			ink: ink2,
			congruent: false
		});
	}
	for (let index = trials.length - 1; index > 0; index -= 1) {
		const swap = Math.floor(Math.random() * (index + 1));
		const left = trials[index];
		const right = trials[swap];
		trials[index] = right;
		trials[swap] = left;
	}
	return trials;
}
function StroopLab() {
	const [trials] = (0, import_react.useState)(makeStroop);
	const [index, setIndex] = (0, import_react.useState)(-1);
	const [started, setStarted] = (0, import_react.useState)(0);
	const [rows, setRows] = (0, import_react.useState)([]);
	const trial = trials[index];
	function answer(id) {
		if (!trial) return;
		const ms = performance.now() - started;
		setRows((current) => [...current, {
			ok: id === trial.ink.id,
			ms,
			congruent: trial.congruent
		}]);
		setIndex((value) => value + 1);
		setStarted(performance.now());
	}
	if (index === -1) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "nous-read text-sm",
		children: "Apasă culoarea cernelii, nu cuvântul. Când se bat, cingulatul semnalează conflictul, iar prefrontalul trebuie să inhibe citirea. Măsurăm timpul, nu caracterul."
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
		className: "mt-4",
		onClick: () => {
			setIndex(0);
			setStarted(performance.now());
		},
		children: "Începe"
	})] });
	if (!trial) {
		const mean = (list) => list.length ? Math.round(list.reduce((sum, row) => sum + row.ms, 0) / list.length) : 0;
		const congruent = rows.filter((row) => row.congruent);
		const incongruent = rows.filter((row) => !row.congruent);
		const errors = rows.filter((row) => !row.ok).length;
		return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "tabular-nums",
				children: [
					"Congruent: ",
					mean(congruent),
					" ms"
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "tabular-nums",
				children: [
					"Incongruent: ",
					mean(incongruent),
					" ms"
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "tabular-nums",
				children: [
					"Interferență: ",
					mean(incongruent) - mean(congruent),
					" ms"
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "tabular-nums",
				children: ["Erori: ", errors]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "nous-read mt-3 text-sm",
				children: "Diferența este costul de a opri un răspuns dominant. Dacă e mică, ai fost deja atent la regulă sau ai avut noroc la ordine. Efectul de grup e stabil. O singură rundă e o demonstrație."
			})
		] });
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "text-xs text-subtle tabular-nums",
			children: [
				index + 1,
				"/",
				trials.length
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: `mt-4 text-center font-display text-5xl ${trial.ink.cls}`,
			children: trial.word
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-6 grid grid-cols-2 gap-2",
			children: inks.map((ink) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
				variant: "ghost",
				onClick: () => answer(ink.id),
				children: ink.label
			}, ink.id))
		})
	] });
}
function DissonanceLab() {
	const [sea, setSea] = (0, import_react.useState)(5);
	const [mountain, setMountain] = (0, import_react.useState)(5);
	const [phase, setPhase] = (0, import_react.useState)("rate");
	const [choice, setChoice] = (0, import_react.useState)("");
	const [sea2, setSea2] = (0, import_react.useState)(5);
	const [mountain2, setMountain2] = (0, import_react.useState)(5);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [
		phase === "rate" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-col gap-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "nous-read text-sm",
					children: "Notează două opțiuni apropiate, de la 1 la 7, înainte să alegi."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "text-sm tabular-nums",
					children: ["Un an la mare: ", sea]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					type: "range",
					min: 1,
					max: 7,
					value: sea,
					onChange: (event) => setSea(Number(event.target.value))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "text-sm tabular-nums",
					children: ["Un an la munte: ", mountain]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					type: "range",
					min: 1,
					max: 7,
					value: mountain,
					onChange: (event) => setMountain(Number(event.target.value))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
					onClick: () => setPhase("pick"),
					disabled: Math.abs(sea - mountain) > 2,
					children: Math.abs(sea - mountain) > 2 ? "Apropie notele" : "Alege"
				})
			]
		}),
		phase === "pick" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-col gap-2",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Alegi una. Cealaltă se închide." }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
					variant: "ghost",
					onClick: () => {
						setChoice("mare");
						setSea2(sea);
						setMountain2(mountain);
						setPhase("again");
					},
					children: "Marea"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
					variant: "ghost",
					onClick: () => {
						setChoice("munte");
						setSea2(sea);
						setMountain2(mountain);
						setPhase("again");
					},
					children: "Muntele"
				})
			]
		}),
		phase === "again" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-col gap-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm",
					children: "Notează-le din nou, știind ce ai ales."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "text-sm tabular-nums",
					children: ["Mare: ", sea2]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					type: "range",
					min: 1,
					max: 7,
					value: sea2,
					onChange: (event) => setSea2(Number(event.target.value))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "text-sm tabular-nums",
					children: ["Munte: ", mountain2]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					type: "range",
					min: 1,
					max: 7,
					value: mountain2,
					onChange: (event) => setMountain2(Number(event.target.value))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
					onClick: () => setPhase("done"),
					children: "Compară"
				})
			]
		}),
		phase === "done" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "nous-read text-sm",
			children: [
				"Ai ales ",
				choice === "mare" ? "marea" : "muntele",
				". Marea s-a mișcat cu ",
				sea2 - sea,
				", muntele cu ",
				mountain2 - mountain,
				". Brehm a găsit, în medie, că opțiunea aleasă urcă și cea respinsă coboară. Dacă la tine nu s-a întâmplat, efectul nu e obligatoriu pe o persoană. Se vede când alegerea e liberă, dificilă și aproape ireversibilă."
			]
		})
	] });
}
function Strategii(_props) {
	const list = entries.filter((entry) => entry.domain === "strategie");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto flex max-w-3xl flex-col gap-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kicker, { children: "Strategii · recunoaștere, nu script" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-2 font-display text-2xl md:text-4xl",
				children: "Cum se mișcă o alegere."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "nous-read mt-3 text-muted",
				children: "Fiecare carte are trei straturi: cum vezi mecanismul, cum îl folosești cu consimțământ, și unde se oprește. Influența care moare dacă e mărturisită nu e strategie. E o capcană."
			})
		] }), list.map((entry) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kicker, { children: entry.kicker }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "mt-2 font-display text-2xl",
				children: entry.title
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "nous-read mt-2",
				children: entry.summary
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
				className: "mt-4 flex flex-col gap-3 text-sm",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
						className: "text-subtle",
						children: "Recunoști"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
						className: "nous-read mt-1",
						children: entry.recognize
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
						className: "text-subtle",
						children: "Proiectezi"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
						className: "nous-read mt-1",
						children: entry.design
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
						className: "text-subtle",
						children: "Refuzi"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
						className: "nous-read mt-1",
						children: entry.refuse
					})] })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
				href: `?view=strategii&id=${entry.id}`,
				className: "mt-4 inline-flex min-h-11 items-center text-sm text-accent",
				children: "Fișa completă"
			})
		] }, entry.id))]
	});
}
var labels = {
	creier: "Creier",
	atlas: "Atlas",
	lab: "Lab",
	strategii: "Strategie",
	caiet: "Caiet"
};
function Shell({ search }) {
	const navigate = useNavigate();
	const [ready, setReady] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		useNous.persist.rehydrate().then(() => setReady(true));
	}, []);
	const go = (next) => {
		navigate({
			to: "/",
			search: {
				view: next.view,
				id: next.id,
				lab: next.lab,
				q: next.q,
				t: next.t,
				m: next.m,
				c: next.c,
				nod: next.nod
			}
		});
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen pb-28 md:pb-8",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto grid w-full max-w-6xl gap-6 px-4 py-4 md:grid-cols-[180px_1fr] md:px-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
				className: "hidden md:block",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-display text-2xl",
						children: "NOUS"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-xs text-accent",
						children: "Agent activ"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
						className: "mt-6 flex flex-col gap-1",
						children: views.map((view) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: `?view=${view}`,
							className: `flex min-h-11 items-center rounded-sm px-2 text-sm ${search.view === view ? "text-accent" : "text-muted"}`,
							children: labels[view]
						}, view))
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", { children: search.id ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dossier, {
				id: search.id,
				go,
				back: search.view
			}) : search.view === "atlas" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Atlas, {}) : search.view === "lab" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Labs, {
				lab: search.lab,
				go
			}) : search.view === "strategii" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Strategii, { go }) : search.view === "caiet" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Caiet, {
				go,
				ready
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Creier, {
				initialQ: search.q,
				initialText: search.t,
				initialMessage: search.m,
				nodeId: search.nod
			}) })]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
			className: "fixed inset-x-0 bottom-0 z-30 grid grid-cols-5 border-t border-line bg-bg pb-[env(safe-area-inset-bottom)] md:hidden",
			children: views.map((view) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Jump, {
				query: { view },
				label: labels[view],
				className: `min-h-14 bg-transparent text-center text-xs ${search.view === view ? "text-accent" : "text-subtle"}`
			}, view))
		})]
	});
}
function Home() {
	const search = Route.useSearch();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shell, { search });
}
export { Home as component };
