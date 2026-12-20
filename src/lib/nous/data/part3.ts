import type { Entry } from "@/lib/nous/types";

export const part3: Entry[] = [
  {
    id: "conformitate",
    domain: "masa",
    node: "acc",
    title: "Conformitatea",
    kicker: "Asch · linia e clară, grupul nu",
    summary:
      "Oamenii își corectează uneori un fapt pe care îl văd, ca să nu rămână singuri. Nu pentru că nu văd. Pentru că dezacordul public are un cost.",
    mechanism:
      "Presiunea e informațională, poate ei știu, sau normativă, vreau să rămân. Când stimulul e clar și grupul e unanim, rămâne a doua. Un singur aliat prăbușește conformitatea. Efectul de mărime se saturează pe la trei-patru oameni.",
    substrate:
      "Dezacordul activează conflictul. La unii, conformitatea schimbă și relatările perceptive, nu doar vorba. Excluderea atinge cingulatul și insula. Prefrontalul poate susține răspunsul propriu, cu cost.",
    evidence:
      "Asch, 1951: 50 în grup, 37 de controale, 12 încercări critice. 68% din estimările critice au rămas corecte. Media: 3,84 greșeli din 12, față de 0,08 la control. Un sfert nu a cedat deloc. O treime a mers cu grupul la jumătate din încercări sau mai mult. Monografia din 1956 are 123 de studenți: media 4,41 greșeli din 12, adică 36,8% din estimările critice, față de 0,08 la control.",
    signature: "Adevărul spus pe hol, tăcere în sală. Sau o schimbare sinceră după ce toți au spus același lucru calm.",
    recognize: "Unanimitatea fără un dezacord înregistrat nu e dovadă. E un cost social neplătit.",
    design: "Protejează primul dezacord. Anonimitatea inițială scoate informația înainte ca norma să o mănânce.",
    refuse: "Nu fabrica unanimitate ca să forțezi vederea. Din Asch știi cât de puțin îți trebuie.",
    limits: "O treime nu e o constantă a naturii. În grupuri reale, identitatea și puterea schimbă mărimea.",
    tags: ["conformitate", "asch", "grup", "unanimitate", "norma"],
    related: ["gandire-grup", "obedienta", "spirala-tacerii"],
  },
  {
    id: "obedienta",
    domain: "masa",
    node: "pfc",
    title: "Obediența",
    kicker: "Milgram · responsabilitatea urcă pe scară",
    summary:
      "Oameni obișnuiți duc un act departe când o autoritate pare să preia responsabilitatea, când sarcina crește în pași mici și când victima e departe.",
    mechanism:
      "Starea agentică: omul se vede instrument, nu autor. Primul pas e inofensiv. Fiecare următor e doar un pic peste, iar refuzul ar contrazice faptele de până atunci. Un exemplu de neobediență, văzut, schimbă rata.",
    substrate:
      "Nu există centrul obedienței. E control prefrontal pus pe o regulă externă, cu stres care crește pe măsură ce conflictul crește. Suferința nu dovedește rezistența. Dovedește conflictul pierdut.",
    evidence:
      "Condiția devenită poster: 26 din 40, 65%, până la 450 V. Nimeni nu s-a oprit înainte de 300 V. Cinci s-au oprit la 300. Pe 21 de condiții, Haslam, Loughnan și Perry, 2014: 323 din 740, adică 43,6%. Paisprezece seniori de la Yale au prezis o medie de 1,2%, între 0 și 3%. 65% nu este omul. Este o cameră.",
    signature: "Eu doar am urmat procedura. Disconfort vizibil și căutarea privirii autorității.",
    recognize: "Uită-te la pașii mici de la început, nu doar la ultima faptă. Dacă nimeni nu poate spune nu, ai o scară agentică.",
    design: "Nume pe decizie, dreptul explicit de a opri, un exemplu vizibil de refuz, contact cu cel afectat.",
    refuse: "Nu construi ordine în pași mici, cu victima abstractă și cu lauda pentru cei care nu întreabă.",
    limits: "Obediența nu explică singură violența. Identitatea și interesul contează. Situația nu e totul, dar e mult.",
    tags: ["obedienta", "milgram", "autoritate", "agentic"],
    related: ["conformitate", "autoritate", "disonanta"],
  },
  {
    id: "identitate-sociala",
    domain: "masa",
    node: "dmn",
    title: "Identitatea socială",
    kicker: "Tajfel · grupul minim",
    summary:
      "Oamenii își iau o parte din sine din categorii. Ca să rămână categoria bună, își supraestimează grupul și îi văd pe ceilalți mai omogeni. Uneori ajunge o etichetă trasă la sorți.",
    mechanism:
      "Categorizare, identificare, comparație. Favorizarea ai-noștri apare fără istorie și fără câștig personal. Când identitatea e amenințată, comparația se ascute. Omul crede că gândește singur exact când recită grupul.",
    substrate:
      "Categoria se simulează în rețelele de mentalizare, acolo unde stă și povestea despre mine. Nu e un modul al tribului. E sinele extins la plural.",
    evidence:
      "Tajfel, Billig, Bundy și Flament, 1971: 64 de băieți, 54 au favorizat propriul grup. În al doilea experiment, 48 de băieți, 47 analizați, 34 au avut majoritatea alegerilor pentru grupul propriu. Ostilitatea crește la competiție, Sherif, și scade la un scop care nu poate fi atins decât împreună.",
    signature: "Ei sunt toți la fel. Noi suntem nuanțați. Critica grupului se simte ca o rană personală.",
    recognize: "Dacă nu poți numi două dezacorduri serioase în tabăra ta, vezi o categorie, nu un grup.",
    design: "Scopuri comune concrete bat discursul despre unitate. Contactul între egali, pe o treabă reală, reduce omogenizarea.",
    refuse: "Nu inventa un ei compact ca să-ți strângi noi.",
    limits: "Identitatea nu e o boală. E modul în care cooperarea trece de familia mică. Problema e umilirea celuilalt ca să te simți sigur.",
    tags: ["identitate", "tajfel", "grup minimal", "noi", "trib"],
    related: ["sine-narativ", "ratiune-identitara", "fundamente-morale"],
  },
  {
    id: "gandire-grup",
    domain: "masa",
    node: "pfc",
    title: "Gândirea de grup",
    kicker: "Janis · acordul ca scop",
    summary:
      "Un grup coeziv, închis, sub presiune, începe să protejeze acordul în locul deciziei. Disidența e citită ca neloialitate.",
    mechanism:
      "Iluzia invulnerabilității, raționalizarea, presiunea pe disidenți, autocenzura, paznicii care filtrează veștile rele. Să contrazici direcția înseamnă să riști apartenența exact când ea pare singura siguranță.",
    substrate:
      "Același conflict ca la Asch, amplificat de ierarhie. Grupul nu devine un creier. Devine un loc în care semnalele de eroare nu mai urcă.",
    evidence:
      "Janis a lucrat pe studii de caz, bogate și necontrolate. Park, 2000, pe 64 de grupuri: direcția s-a potrivit în 10 din 23 de predicții. Cu semnificație, doar coeziunea pe simptome și inventarul incomplet al alternativelor pe calitatea planului. Leadershipul închis a mers invers. Pachetul întreg nu e o lege de laborator.",
    signature: "Întâlniri scurte, umor despre cei care se îndoiesc, niciun proces-verbal al obiecțiilor.",
    recognize: "Dacă ultima persoană care a contrazis liderul nu mai e în cameră, nu ai consens. Ai selecție.",
    design: "Liderul vorbește ultimul. Cineva are rolul să atace planul. Obiecțiile se scriu înainte de discuție.",
    refuse: "Nu numi loialitate tăcerea din jurul unei decizii.",
    limits: "Coeziunea nu produce automat gândire de grup. Frica, nu afecțiunea, închide gura.",
    tags: ["groupthink", "janis", "consens", "lider", "disidenta"],
    related: ["conformitate", "confirmare", "spirala-tacerii"],
  },
  {
    id: "spectator",
    domain: "masa",
    node: "acc",
    title: "Efectul spectatorului",
    kicker: "Darley și Latané",
    summary:
      "Prezența altora diluează responsabilitatea și dă un indiciu fals: dacă nimeni nu se mișcă, probabil nu e grav. Ajutorul întârzie din definiția situației, nu din răutate.",
    mechanism:
      "Trei pași: observ, interpretez că e urgență, decid că e al meu. Ignoranța pluralistă oprește interpretarea. Difuzia oprește decizia. Dacă situația e clară și cineva e numit, efectul se prăbușește.",
    substrate:
      "Nu e o regiune a indiferenței. E conflict între norma de a nu exagera și costul de a interveni. Oamenii nu sunt liniștiți cât timp nu ajută. Sunt prinși între pași.",
    evidence:
      "Darley și Latané, 1968: 72 de studenți contactați, 70 analizați. Singuri, 85% au anunțat criza înainte să se termine. Cu încă patru martori, 31%. Latané și Darley, 1968, camera cu fum: din 24 de bărbați singuri, 75% au anunțat fumul. Cu doi confederați pasivi, 1 din 10. În opt grupuri de câte trei, doar 3 din 24 de oameni au anunțat, și doar 38% din grupuri au avut măcar un anunț. Fischer și colegii, 2011: 53 de articole, 105 mărimi independente, peste 7.700 de oameni, g = −0,35. Efectul a fost mai mic când situația era periculoasă. Legenda cazului Genovese a fost mai simplă decât faptele.",
    signature: "O sală care aude și se uită lateral. Fiecare așteaptă definiția de la altcineva.",
    recognize: "Faptul că nimeni nu reacționează nu e informație curată. Poate fi oglinda ta.",
    design: "Arată o persoană, dă-i o sarcină, spune ce se întâmplă în cuvinte concrete. Tu, cheamă salvarea.",
    refuse: "Nu crea scene ambigue în care răul arată a normalitate.",
    limits: "Oamenii intervin des când pericolul e clar. Efectul nu spune că mulțimea e rece.",
    tags: ["spectator", "bystander", "latane", "urgenta", "responsabilitate", "difuziune"],
    related: ["ignoranta-pluralista", "conformitate", "atribuire"],
  },
  {
    id: "praguri",
    domain: "masa",
    node: "str",
    title: "Modelul pragurilor",
    kicker: "Granovetter · mulțimea nu are suflet",
    summary:
      "Fiecare are un prag: câți alții trebuie să fi început înainte să încep și eu. Distribuția pragurilor decide dacă se întâmplă totul sau nimic. Media nu spune nimic.",
    mechanism:
      "Dacă există un lanț, cineva cu prag zero, apoi unu, apoi doi, cascada poate cuprinde grupul. Dacă lipsește o verigă, cascada moare, deși aproape toți ar fi participat dacă ar fi văzut destui. Două grupuri cu aceeași medie pot avea destine opuse.",
    substrate:
      "Nu e un organ al mulțimii. Fiecare prag e o decizie individuală sub informație locală: frica de a fi primul, dorința de a nu fi ultimul. Le Bon a descris sentimentul. Granovetter a descris mecanismul.",
    evidence:
      "Modelul formal s-a potrivit cu revolte, greve, adopții și cu plecarea de la petreceri. Contagiunea complexă, Centola, arată că unele comportamente cer întărire de la mai multe surse.",
    signature: "Liniște lungă, apoi o schimbare pe care toți o declară evidentă. Sau o majoritate privată care nu pornește niciodată.",
    recognize: "Nu întreba ce vrea mulțimea ca persoană. Întreabă cine are pragul cel mai mic și cine nu-l vede.",
    design: "Coboară costul de a fi printre primii și fă primii vizibili local, nu doar celebri departe.",
    refuse: "Nu împinge o cascadă pe care nu o poți opri, doar ca să vezi mulțimea mișcându-se.",
    limits: "Pragurile se mută. Modelul e o hartă, nu o prezicere de minut.",
    tags: ["prag", "granovetter", "cascada", "multime", "revolta"],
    related: ["contagiune-complexa", "cascada-informationala", "norme-dovada"],
  },
  {
    id: "contagiune",
    domain: "masa",
    node: "ins",
    title: "Contagiunea emoțională",
    kicker: "Starea trece înaintea argumentului",
    summary:
      "Emoțiile se transmit prin voce, ritm, față și postură, înainte de conținut. Grupul poate fi furios sau speriat înainte ca cineva să fi verificat de ce.",
    mechanism:
      "Mimica și feedbackul corporal schimbă starea. În mulțime, fiecare citește pe ceilalți, nu sursa. Apoi povestea umple golul: găsim un motiv pe măsura sentimentului deja instalat.",
    substrate:
      "Insula și rețeaua de saliență urmăresc corpul propriu în oglinda stării observate. Sincronizarea comportamentală e mai sigură decât mitul unui neuron special al empatiei.",
    evidence:
      "Hatfield, Cacioppo și Rapson. Mișcarea comună în coruri și marșuri crește afilierea. Experimentele de feed au efecte mici și probleme etice, aliniate cu ideea că expunerea schimbă tonul.",
    signature: "Aceeași emoție la ieșirea din sală, motive diferite inventate după.",
    recognize: "Dacă inima s-a potrivit cu sala înainte de propoziție, ești în contagiune. Schimbă indiciile fizic.",
    design: "Ritmul și vocea pot ține un grup la o treabă adevărată. Nu le folosi ca să sudezi sala înainte de o cerere.",
    refuse: "Nu încălzi o sală până la furie și abia apoi să-i dai ținta.",
    limits: "Neîncrederea și oboseala blochează transmisia. Un străin care țipă nu molipește o sală lucidă.",
    tags: ["contagiune", "emotie", "multime", "sincronizare"],
    related: ["interoceptie", "deindividualizare", "praguri"],
  },
  {
    id: "deindividualizare",
    domain: "masa",
    node: "pfc",
    title: "Deindividualizarea",
    kicker: "Anonimatul schimbă norma, nu șterge mintea",
    summary:
      "Când oamenii se simt anonimi, scade atenția la standardele personale și crește atenția la norma locală. Nu devin bestii. Devin foarte sensibili la norma grupului, oricare ar fi ea.",
    mechanism:
      "Zimbardo a pus accentul pe anonimat și arousal. Modelul SIDE, Reicher, corectează: anonimatul față de exterior face norma grupului mai puternică. Dacă grupul e pașnic, anonimatul poate crește ajutorul.",
    substrate:
      "Automonitorizarea ține de atenție și de prefrontal. Când indiciile personale sunt slabe, modelul activ e cel de grup. Arousalul lasă doar indiciile tari și locale.",
    evidence:
      "Experimentele cu costume și întuneric, plus literatura SIDE și comportamentul online, se potrivesc mai bine cu norma de grup decât cu teza bestiei. Le Bon rămâne o descriere de secol XIX.",
    signature: "Gesturi pe care aceiași oameni nu le-ar face cu numele pe piept, aliniate la cercul lor, nu la o agresivitate universală.",
    recognize: "Dacă grupul se poartă altfel doar când fețele dispar, uită-te la norma rămasă vizibilă.",
    design: "Numele și privirea unui om concret readuc standardul personal. Dacă vrei curaj civic, fă norma explicită și păstrează responsabilitatea.",
    refuse: "Nu dizolva oamenii în anonimat și apoi le da o normă pe care cu numele lor nu ar atinge-o.",
    limits: "Multe excese de mulțime sunt obediență, identitate și praguri, nu pierderea sinelui.",
    tags: ["deindividualizare", "anonimat", "zimbardo", "side", "le bon", "multime"],
    related: ["identitate-sociala", "contagiune", "praguri"],
  },
  {
    id: "spirala-tacerii",
    domain: "masa",
    node: "dmn",
    title: "Spirala tăcerii",
    kicker: "Noelle-Neumann",
    summary:
      "Oamenii tac dacă părerea lor pare în scădere. Tăcerea o face și mai invizibilă. Spirala nu măsoară acordul. Îl fabrică optic.",
    mechanism:
      "Frica de izolare plus o estimare continuă a climatului, hrănită de ce se spune tare. Cei care se simt în minoritate vorbesc mai puțin, în afara unui nucleu care nu se teme. Distribuția vizibilă nu mai seamănă cu cea privată.",
    substrate:
      "Izolarea e o amenințare socială, saliență plus simularea viitorului în grup. E conformitate normativă aplicată vorbirii, repetată.",
    evidence:
      "Studiile despre disponibilitatea de a discuta o temă controversată susțin o versiune moderată. Efectul depinde de cât de moralizată e tema și de cât de dură pare sancțiunea.",
    signature: "O singură părere la microfon. O distribuție în privat. Surpriză când votul secret nu seamănă cu sala.",
    recognize: "Dacă toată lumea pare de acord și nimeni nu poate cita o conversație în care a fost minoritar, poate e o spirală.",
    design: "Vot secret, runde scrise înainte de vorbire, protecție pentru primul care spune altfel.",
    refuse: "Nu ocupa microfoanele ca să faci o părere să pară deja câștigătoare. Tăcerea produsă nu e adeziune.",
    limits: "Nu orice tăcere e frică. Nu diagnistica o spirală doar pentru că nu ești aplaudat.",
    tags: ["spirala tacerii", "opinie", "izolare", "climat", "noelle", "neumann"],
    related: ["conformitate", "ignoranta-pluralista", "gandire-grup"],
    protocols: [
      {
        cite: "Hayes, Journal of Communication, 2007",
        n: "815 studenți; 406 în climat ostil",
        result:
          "Într-un scenariu scris de petrecere, evitarea exprimării a fost 2,15 în climat ostil și 2,04 în climat prietenos, pe o scară de la 1 la 5, η² = 0,01. Plecatul a urcat de la 1,66 la 1,91. Tăcerea nu s-a mișcat. Efectul climatului e mic. Nu e o discuție reală.",
        status: "mic",
      },
    ],
  },
  {
    id: "ratiune-identitara",
    domain: "masa",
    node: "pfc",
    title: "Rațiunea care apără tabăra",
    kicker: "Kahan · cogniție protectoare de identitate",
    summary:
      "Pe temele legate de cine ești, mai multa inteligență nu apropie taberele. Le dă unelte mai bune ca să apere concluzia cerută de grup.",
    mechanism:
      "Prețul social al trădării e imediat. Prețul unei credințe false pe o temă publică e difuz. E rațional, local, să aperi apartenența. Numerele funcționează când rezultatul nu amenință tabăra și se strică, selectiv, când o amenință.",
    substrate:
      "Cifra care lovește identitatea e o eroare de predicție personală. Rezolvarea comodă, reinterpretarea cifrei, folosește exact capacitatea analitică pe care ai spera să te salveze.",
    evidence:
      "Kahan și colegii, 2017, pe 1.111 adulți: cei mai numerici au fost mai exacți pe o cremă și mai polarizați pe controlul armelor. Replicarea din 2021, pe 3.154 de oameni, nu a găsit același tipar.",
    signature: "Aceeași persoană citește fin metoda când rezultatul convine și o distruge, cu talent, când nu.",
    recognize: "Dacă priceperea apare doar într-o direcție, e apărare. Testează pe o cifră care te costă.",
    design: "Schimbă miza identitară înainte de date: un mesager din interior, o valoare pe care grupul o are deja.",
    refuse: "Nu lega o faptă de trădarea de sine a celuilalt și apoi să te miri că nu se uită la tabel.",
    limits: "Nu toate dezacordurile sunt identitare. Uneori oamenii au valori diferite cu aceleași fapte.",
    tags: ["kahan", "identitate", "polarizare", "motivated reasoning", "cifre"],
    related: ["identitate-sociala", "confirmare", "fundamente-morale"],
  },
  {
    id: "fundamente-morale",
    domain: "masa",
    node: "ins",
    title: "Fundamentele morale",
    kicker: "Haidt · intuiția întâi",
    summary:
      "Judecata morală pornește adesea ca un fulger. Argumentele vin să-l apere. Oamenii diferă după ce familii de valori aud, nu doar după cât de buni sunt.",
    mechanism:
      "Grijă, corectitudine, loialitate, autoritate, sacralitate, libertate: un vocabular, nu o anatomie închisă. Rațiunea schimbă verdicte mai ales prin alți oameni. Cine aude doar grija îl va vedea pe cel alarmat de loialitate ca imoral, și invers.",
    substrate:
      "Evaluările rapide implică insula, amigdala și prefrontalul ventromedial. Dilemele de calcul recrutează control dorsolateral. Fundamentele lui Haidt nu sunt module dovedite una câte una.",
    evidence:
      "Dumbfounding: condamnare imediată, apoi incapacitate de a explica, pe scenarii inofensive dar dezgustătoare. Chestionarul arată diferențe de grup, replicate parțial, și a fost criticat structural.",
    signature: "Dezgust imediat, argument slab, enervare pe cine demontează argumentul fără să atingă sentimentul.",
    recognize: "Înainte să numești pe cineva rău, întreabă ce fundament aude și tu nu.",
    design: "Tradu o cerere în mai mult decât un singur fundament dacă vrei să fii auzit dincolo de tabără.",
    refuse: "Nu folosi dezgustul ca argument și nu trata o intuiție diferită ca pe o boală.",
    limits: "Lista nu e închisă. Nu îți dă dreptate. Îți dă o ipoteză despre ce nu a fost auzit.",
    tags: ["haidt", "morala", "intuitie", "fundamente", "dezgust"],
    related: ["interoceptie", "identitate-sociala", "reglare-emotie"],
    protocols: [
      {
        cite: "Haidt, Koller & Dias, JPSP, 1993",
        n: "360: 180 de adulți și 180 de copii, în Recife, Porto Alegre și Philadelphia",
        result:
          "Pe povești ofensatoare, fără victimă, 19% dintre adulții cu statut înalt din Philadelphia au spus că fapta trebuie oprită sau pedepsită. În Recife, la statut jos, 63%. În grupurile care moralizau, universalizarea s-a potrivit mai bine cu «te-ar deranja să vezi asta?» (concordanță 70%) decât cu «e cineva rănit?» (56%). Studentul de elită nu e regula.",
        status: "ține",
      },
    ],
  },
  {
    id: "ignoranta-pluralista",
    domain: "masa",
    node: "dmn",
    title: "Ignoranța pluralistă",
    kicker: "Toți cred că doar ei gândesc altfel",
    summary:
      "O normă poate supraviețui pentru că fiecare o joacă în public crezând că ceilalți o cred în privat. Nimeni nu o crede. Toți se tem să fie primii.",
    mechanism:
      "Oamenii își compară starea privată cu comportamentul public al celorlalți. Discrepanța e citită ca eu sunt excepția. Când cineva spune adevărul privat și nu e pedepsit, norma goală se poate prăbuși repede.",
    substrate:
      "E o eroare de mentalizare: modelul despre ceilalți e construit din fețe care joacă același joc. Frica de a fi deviant ține de saliență socială.",
    evidence:
      "Prentice și Miller, JPSP, 1993, studiul 1, N = 132: confortul propriu cu băutul a fost în medie 5,33, iar confortul atribuit studentului mediu 7,04. Corectarea normei percepute bate predica.",
    signature: "Aplauze în care fiecare aplaudă ca să nu se vadă că nu aplaudă.",
    recognize: "Acord unanim și entuziasm plat: întreabă în privat. Diferența e mărimea ignoranței.",
    design: "Arată distribuția reală, fără rușine. Protejează-l pe primul care vorbește.",
    refuse: "Nu întreține o normă pe care știi că nimeni nu o crede, doar pentru că tăcerea îți convine.",
    limits: "Nu orice normă publică e goală. Testul e conversația privată, nu cinismul.",
    tags: ["ignoranta pluralista", "norma", "privat", "public", "prentice"],
    related: ["spirala-tacerii", "norme-dovada", "conformitate"],
  },
  {
    id: "cascada-informationala",
    domain: "masa",
    node: "pfc",
    title: "Cascada informațională",
    kicker: "Rațional să copiezi, chiar când toți se înșală",
    summary:
      "Dacă primii au ales public A, următorul poate ignora propriul semnal. De la el încolo nimeni nu mai aduce informație. Mulțimea pare sigură și e ecoul primilor.",
    mechanism:
      "Fiecare are un semnal privat slab. La un punct, semnalul public cântărește mai greu. Alegerea lui nu mai reflectă ce știe. Cascada e fragilă: o informație nouă, credibilă, o poate rupe, pentru că nu era cunoaștere acumulată.",
    substrate:
      "E un calcul, nu o regiune. Prefrontalul face ce trebuie cu informația vizibilă. Problema e că informația a încetat să fie independentă. Conformitatea normativă întărește cascada dincolo de calcul.",
    evidence:
      "Bikhchandani, Hirshleifer și Welch. Experimentele cu urne reproduc cascadele. Ele explică mode, zvonuri și prețuri citite ca dovezi.",
    signature: "Toată lumea citează pe toată lumea. Nimeni nu a văzut datele. Încrederea crește cu repetițiile, nu cu sursele independente.",
    recognize: "Numără sursele independente. Dacă lanțul se întoarce în trei pași la același om, e o cascadă.",
    design: "Colectează semnalele privat și simultan, înainte ca oamenii să se vadă. Ordinea de vorbire e arhitectură.",
    refuse: "Nu pune martori falși la începutul unui lanț. Ceilalți vor fi raționali și tot se vor înșela.",
    limits: "Nu orice consens e cascadă. Testul e independența semnalelor.",
    tags: ["cascada", "informatie", "zvon", "imitatie"],
    related: ["praguri", "conformitate", "disponibilitate"],
  },
  {
    id: "contagiune-complexa",
    domain: "masa",
    node: "dmn",
    title: "Contagiunea complexă",
    kicker: "Centola · unele schimbări cer mai multe surse",
    summary:
      "Un zvon sare prin cunoștințe slabe. Un comportament cu cost social nu sare așa. Are nevoie ca mai mulți din cercul tău să fi început deja.",
    mechanism:
      "Contagiunea simplă: o expunere. Contagiunea complexă: o fracțiune din rețeaua locală. Legăturile slabe răspândesc informația și nu răspândesc comportamentul riscant. Clusterele dense, unde oamenii se văd, sunt mai bune pentru a doua.",
    substrate:
      "Pragul e local. Creierul cântărește costul de a fi deviant între cei care te văd zilnic, nu în fața unui celebru de departe.",
    evidence:
      "Experimentele lui Centola: comportamentele care cer întărire merg mai departe în rețele clusterizate decât în cele aleatorii, invers decât boala sau știrea.",
    signature: "Toată lumea a auzit, nimeni din grup nu face. Sau un cerc întreg se schimbă dintr-odată, din aproape în aproape.",
    recognize: "Dacă mesajul a ajuns peste tot și fapta nu s-a schimbat, nu ai o problemă de megafon. Ai un prag local neatins.",
    design: "Lucrează în cuiburi: câțiva care se văd și adoptă împreună, vizibil. Apoi cuibul următor.",
    refuse: "Nu confunda reach-ul cu adoptarea și nu pretinde că impresia e deja o practică.",
    limits: "O informație utilă, fără cost de identitate, poate merge pe legături slabe. Diagnosticul vine din risc.",
    tags: ["centola", "retea", "adoptie", "legaturi slabe", "prag"],
    related: ["praguri", "norme-dovada", "identitate-sociala"],
  },
  {
    id: "inoculare",
    domain: "masa",
    node: "pfc",
    title: "Inocularea",
    kicker: "McGuire · un vaccin pentru persuasiune",
    summary:
      "O convingere niciodată atacată cade la primul argument puternic. O convingere întâlnită cu o versiune slabă a atacului, plus refutația, devine mai rezistentă.",
    mechanism:
      "Amenințarea motivează apărarea, refutația îi dă conținut. Inocularea modernă, van der Linden, învață tehnicile: emoție falsă, polarizare, impostor, urgență, conspirație. Recunoașterea tehnicii se transferă pe teme noi. De aceea e mai cinstită decât corectarea fiecărui fapt după ce cascada a plecat.",
    substrate:
      "E o schemă prefrontală de detectare. Odată învățată, detectarea devine mai rapidă. Merită antrenată înainte, nu în mijlocul furiei.",
    evidence:
      "McGuire, Sociometry, 1961: 168 de studenți. Atacul singur a dus credința de la 12,44 la 9,94. Cu apărare, 11,32. Refutația a ținut când atacul repeta contraargumentele refutate și nu a ținut pe contraargumente noi. Lucrarea nu măsoară săptămânile de după. Prebunking-ul din 2019 e pe altă fișă.",
    signature: "Omul numește trucul înainte să se lase în conținut. Ăsta e scarcitate, nu o ofertă.",
    recognize: "Emoție înainte de fapt, un inamic caricaturizat, urgență să distribui: oprește-te la formă.",
    design: "Învață tehnicile pe exemple slabe, înainte de campanie, și arată că trucul poate fi și al taberei tale. Un vaccin într-un singur sens e recrutare.",
    refuse: "Nu numi inoculare un mesaj care doar îți atacă adversarul, fără refutație transferabilă.",
    limits: "Nu repară singură încrederea distrusă și nu bate o identitate amenințată.",
    tags: ["inoculare", "prebunking", "mcguire", "persuasiune", "manipulare"],
    related: ["cascada-informationala", "scarcitate", "transport-narativ"],
  },
];
