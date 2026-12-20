import type { Entry } from "@/lib/nous/types";

export const part2: Entry[] = [
  {
    id: "obicei",
    domain: "individ",
    node: "str",
    title: "Circuitul obiceiului",
    kicker: "Indiciul pornește, scopul poate fi uitat",
    summary:
      "Un obicei nu e o decizie repetată. E o acțiune scoasă de sub deliberare. Indiciul o pornește chiar dacă scopul original a murit.",
    mechanism:
      "La început acțiunea urmărește rezultatul și se oprește dacă rezultatul nu mai e bun. Cu repetiția în același context, controlul migrează în striatul dorsal și devine insensibil la devalorizare.",
    substrate:
      "Dorsomedial pentru scop, dorsolateral pentru obicei. Prefrontalul poate relua controlul doar înainte ca rutina să pornească.",
    evidence:
      "La animale, antrenamentul lung face apăsarea levierului rezistentă la devalorizare. Wood și Neal: intenția prezice comportamentul nou, contextul îl prezice pe cel vechi.",
    signature: "Te trezești la jumătatea gestului. Motivația a fost ocolită.",
    recognize: "Dacă schimbarea ține doar cât ești motivat, supraveghezi o rutină, nu ai schimbat un obicei.",
    design: "Leagă acțiunea nouă de un indiciu existent. Fă primul pas prea mic ca să ceară decizie. Ca să omori o rutină, schimbă contextul.",
    refuse: "Nu vinde voință oamenilor care trăiesc în același cuib de indicii.",
    limits: "Bucla indiciu-rutină-recompensă e utilă și incompletă. Nu orice repetiție devine obicei.",
    tags: ["obicei", "habit", "striatum", "indiciu", "rutina"],
    related: ["rpe", "intentii-implementare", "frictiune"],
  },
  {
    id: "prospect",
    domain: "individ",
    node: "pfc",
    title: "Teoria prospectului",
    kicker: "Kahneman și Tversky, 1979",
    summary:
      "Oamenii evaluează schimbări față de un punct de referință, nu valoarea finală. Pierderile dor mai tare decât bucură câștigurile egale. Probabilitățile mici sunt umflate.",
    mechanism:
      "Curba e concavă pe câștiguri, deci preferi sigurul, și convexă pe pierderi, deci riști ca să eviți o pierdere sigură. Pierderile cântăresc mai greu decât câștigurile egale. Nu există un coeficient universal 2. De aceea există și asigurări, și loterii.",
    substrate:
      "Nu există un centru al prospectului. Referința e psihologică și se mută prin încadrare, fără să schimbi matematica. Striatul și prefrontalul medial poartă evaluarea relativă.",
    evidence:
      "Problema asiatică a bolii, 1981: aceleași numere, rame diferite, preferințe inversate. Curba s-a replicat. Mărimea exactă variază cu miza.",
    signature: "Refuzi un schimb cu valoare așteptată pozitivă doar pentru că există o pierdere pe masă.",
    recognize: "Întreabă față de ce zero e măsurată disputa. Adesea zero-ul a fost mutat, nu faptele.",
    design: "Încadrează costul inacțiunii fără să minți cifrele. Spune ambele rame când decizia e a omului.",
    refuse: "Nu ascunde rama de pierdere ca să împingi un risc pe care nu ți l-ai asuma.",
    limits: "Teoria descrie laboratorul mai bine decât viața, unde există țeluri și identitate.",
    tags: ["prospect", "kahneman", "tversky", "pierdere", "risc", "referinta"],
    related: ["incadrare", "aversiune-pierdere", "sisteme-duale"],
  },
  {
    id: "incadrare",
    domain: "individ",
    node: "pfc",
    title: "Încadrarea",
    kicker: "Aceeași matematică, altă ramă",
    summary:
      "Descrierea schimbă alegerea chiar și când numerele rămân identice. Rama e punctul de referință pe care îl bagi în calcul fără să-l vezi.",
    mechanism:
      "Rama de câștig îndeamnă la sigur. Rama de pierdere îndeamnă la risc. Ce nu e numit cântărește aproape zero. Traducerea unei rame în alta cere control și dispare sub presiune de timp.",
    substrate:
      "Prefrontalul face traducerea. Cuvintele emoționale modulează insula și amigdala înainte de calcul.",
    evidence:
      "Tversky și Kahneman, 1981. Levin și colegii au separat rama de risc, rama de atribut și rama de scop. Efectele sunt mai tari când echivalența nu e vizibilă.",
    signature: "Două descrieri ale aceluiași obiect, alese diferit după verb.",
    recognize: "Rescrie propoziția cu semnul schimbat. Dacă preferința se răstoarnă, erai în ramă.",
    design: "Alege rama care face vizibil ce omul vrea să vadă la rece. Arată și cealaltă când miza e ireversibilă.",
    refuse: "Nu forța un da printr-o ramă de pierdere pe care întrebarea echivalentă nu l-ar primi.",
    limits: "Cine vede ambele rame deodată e mai puțin captiv. Nu e o sentință asupra prostiei.",
    tags: ["incadrare", "framing", "prospect", "limbaj"],
    related: ["prospect", "sisteme-duale", "arhitectura-alegerii"],
  },
  {
    id: "aversiune-pierdere",
    domain: "individ",
    node: "amy",
    title: "Aversiunea la pierdere",
    kicker: "A ceda doare mai tare decât a căpăta",
    summary:
      "A renunța la ceva ce ai cântărește mai greu decât a nu obține același lucru. De aceea abonamentele rămân, iar schimbările bune par amenințări.",
    mechanism:
      "Efectul de dotare apare repede: prețul de vânzare sare peste prețul de cumpărare după câteva minute de posesie. Așteptarea tratată ca posesie doare la fel.",
    substrate:
      "Pierderea potențială implică amigdala și insula. La unii pacienți cu leziuni amigdaliene, aversiunea de laborator scade. Nu e o singură pată.",
    evidence:
      "Kahneman, Knetsch și Thaler, 1990, experimentul 5: 29 de cumpărători și 30 de vânzători. Mediana de vânzare a cănii a fost 5,75 dolari, mediana de cumpărare 2,25. S-au făcut 6 schimburi din 14,5 așteptate.",
    signature: "Argumentele pentru statu-quo apar abia după ce proprietatea a fost simțită.",
    recognize: "Dacă singurul motiv să continui e că ai investit deja, e cost irecuperabil plus durerea de a închide contul.",
    design: "Lasă o ieșire ușoară. Ea reduce durerea anticipată și ajută decizia, nu doar vânzarea.",
    refuse: "Nu fabrica o posesie, e deja al tău, ca să faci renunțarea dureroasă.",
    limits: "Uneori refuzul de risc e precauție rațională, nu o biasare. Ruina reală nu e o cană.",
    tags: ["pierdere", "endowment", "dotare", "status quo", "thaler", "cana"],
    related: ["prospect", "angajament-prealabil", "scarcitate"],
  },
  {
    id: "ancorare",
    domain: "individ",
    node: "pfc",
    title: "Ancorarea",
    kicker: "Primul număr rămâne în calcul",
    summary:
      "Un număr văzut înainte de estimare trage estimarea spre el, chiar dacă știi că e absurd. Ajustarea pornește din ancoră și se oprește prea devreme.",
    mechanism:
      "Ajustare insuficientă, plus accesibilitate selectivă: ancora activează fapte compatibile cu ea. Funcționează și când numărul e aleator, și când e respins cu voce tare.",
    substrate:
      "Ajustarea cere memorie de lucru. Sub încărcare, rămâi mai aproape de ancoră. Nu există un nucleu al ancorei.",
    evidence:
      "Tversky și Kahneman, Science, 1974: medianele pentru procentul țărilor africane din ONU au fost 25 și 45, după ancorele 10 și 65. Textul demonstrației nu dă N. Klein și colab., Social Psychology, 2014: 36 de eșantioane, 6.344 de oameni în tot proiectul. Pe cele patru întrebări de ancorare, efectul ponderat a fost d = 2,42, 2,23, 1,79 și 1,17. Toate cele 36 de eșantioane au ieșit în direcția așteptată.",
    signature: "Oferta de deschidere devine intervalul rezonabilului.",
    recognize: "Notează un interval propriu înainte să vezi cifra lor. Diferența e ancora.",
    design: "Orice număr pe care îl pui în lume va ancora. Alege-l pentru că e adevărat.",
    refuse: "Nu inventa prețuri vechi sau statistici de deschidere ca să muți estimarea.",
    limits: "O singură încercare pe tine nu dovedește efectul. El se vede între grupuri.",
    tags: ["ancorare", "anchoring", "estimare", "negociere", "tversky"],
    related: ["sisteme-duale", "disponibilitate", "arhitectura-alegerii"],
    protocols: [
      {
        cite: "Tversky & Kahneman, Science, 1974",
        n: "nu e un experiment cu N citit aici. demonstrația din 1974 nu dă N",
        result: "Medianele pentru procentul țărilor africane din ONU au fost 25 și 45, după ancorele 10 și 65.",
        status: "ține",
      },
      {
        cite: "Klein et al., Many Labs, Social Psychology, 2014",
        n: "6.344 în tot proiectul; 5.609 pe întrebarea despre nașteri",
        result:
          "Efect ponderat pe cele patru întrebări: d = 2,42, 2,23, 1,79 și 1,17. Originalul, pe toate întrebările la un loc, fusese d = 0,93. Replicarea a dat ancora și a cerut estimarea, fără întrebarea mai mare sau mai mic.",
        status: "ține",
      },
    ],
  },
  {
    id: "confirmare",
    domain: "individ",
    node: "pfc",
    title: "Biasul de confirmare",
    kicker: "Ipoteza își alege probele",
    summary:
      "O ipoteză activă își strânge dovezile. Contraexemplul devine excepție, zgomot sau atac. Când ipoteza e identitate, standardul de dovadă se dublează.",
    mechanism:
      "Întrebările care caută unde e adevărat sunt mai ușor de generat decât testele care ar putea ucide ipoteza. Pentru ai mei, puțin ajunge. Pentru ceilalți, nimic nu ajunge.",
    substrate:
      "Conflictul dintre fapt și convingere aprinde cingulatul. Respingerea faptului stinge conflictul mai ieftin decât actualizarea modelului.",
    evidence:
      "Wason: oamenii confirmă regula, nu o falsifică. Lord, Ross și Lepper, 1979: aceleași studii polarizează părerile deja formate.",
    signature: "Bibliografie într-o singură direcție și surpriză că există oameni informați de cealaltă parte.",
    recognize: "Scrie ce observație ți-ar schimba părerea. Dacă nu există, ai o identitate, nu o ipoteză.",
    design: "Dă cuiva sarcina, nu doar dreptul, să omoare ipoteza înainte de concluzie.",
    refuse: "Nu hrăni pe nimeni într-un singur sens și numi asta informare.",
    limits: "Perseverența e uneori corectă. Biasul începe când standardul se schimbă după direcție.",
    tags: ["confirmare", "wason", "ipoteza", "polarizare", "lord"],
    related: ["ratiune-identitara", "predictie", "gandire-grup"],
  },
  {
    id: "disponibilitate",
    domain: "individ",
    node: "hip",
    title: "Euristica disponibilității",
    kicker: "Ce-ți vine ușor pare frecvent",
    summary:
      "Judecăm frecvența după cât de ușor ne vine un exemplu. Ușurința ține de emoție, imagini și recență, nu de rata de bază.",
    mechanism:
      "Memoria nu returnează o bază de date. Știrile schimbă accesibilitatea fără să schimbe frecvența. Riscurile fără imagini sunt subestimate. Emoția și disponibilitatea se hrănesc reciproc.",
    substrate:
      "Hipocampul recuperează exemplare. Amigdala le face mai ușor de chemat data viitoare.",
    evidence:
      "Tversky și Kahneman, 1973. Lichtenstein și colegii: morțile spectaculoase par mai frecvente decât cele banale, invers decât actele de deces.",
    signature: "O anecdotă recentă bate un tabel. Cunosc pe cineva e trăit ca frecvență.",
    recognize: "Caută numitorul. De câte ori la mia de ocazii, nu în poveștile pe care le poți spune.",
    design: "Un risc real și invizibil are nevoie de imagine corectă și de cifră, împreună.",
    refuse: "Nu selecta ororile cele mai disponibile ca să umfli un risc mic.",
    limits: "Euristica e bună când lumea, nu un filtru, a scris memoria.",
    tags: ["disponibilitate", "risc", "anecdota", "memorie", "frecventa"],
    related: ["ancorare", "memorie-context", "salienta"],
  },
  {
    id: "disonanta",
    domain: "individ",
    node: "acc",
    title: "Disonanța cognitivă",
    kicker: "Festinger",
    summary:
      "Când fapta și convingerea se lovesc, convingerea se mută. E mai ieftin decât să te numești omul care a greșit.",
    mechanism:
      "După o alegere grea între opțiuni apropiate, cea aleasă urcă, cea respinsă coboară. Un efort dureros, intrat liber, trebuie să fi meritat. E o reparație a imaginii de agent rațional, nu neapărat o minciună conștientă.",
    substrate:
      "Conflictul seamănă cu semnalul din cingulat, urmat de o reevaluare care liniștește tensiunea. Harta pe creier e mai puțin solidă decât efectul comportamental.",
    evidence:
      "Festinger și Carlsmith, 1959: 20 de oameni în fiecare condiție. Plăcerea sarcinii, de la −5 la +5, a fost −0,45 în control, +1,35 după un dolar și −0,05 după 20 de dolari. Brehm, 1956: 225 de studente înscrise. După o alegere grea, obiectul respins a scăzut cu 0,66. La cadou, nota nu s-a mișcat.",
    signature: "Entuziasmul pentru o decizie proastă crește exact după ce ieșirea s-a închis.",
    recognize: "Dacă lauda crește după ireversibilitate, s-a închis disonanța, nu s-a descoperit valoarea.",
    design: "Ține deciziile reversibile cât timp înveți. Reversibilitatea reduce nevoia de a te minți că ai ales perfect.",
    refuse: "Nu forța un compromis murdar mic ca să obligi omul să-și rescrie valorile în jurul lui.",
    limits: "Sub constrângere clară, am fost obligat ajunge ca explicație și disonanța scade.",
    tags: ["disonanta", "festinger", "brehm", "alegere", "justificare", "1956"],
    related: ["conflict-acc", "consistenta", "confirmare"],
  },
  {
    id: "reglare-emotie",
    domain: "individ",
    node: "pfc",
    title: "Reglarea emoției",
    kicker: "Gross · reevaluare, nu față împietrită",
    summary:
      "Emoția se schimbă mai bine la început: ce situație alegi și cum o citești. Reprimarea expresiei, la final, lasă corpul aprins.",
    mechanism:
      "Selecție, modificare, atenție, reevaluare, apoi modularea răspunsului. Reevaluarea scade experiența. Suprimarea păstrează activarea și strică memoria și relația. Emoția e o evaluare rapidă a unui scop.",
    substrate:
      "Reevaluarea recrutează prefrontalul, care modulează amigdala. Suprimarea e un efort de a nu arăta, cu cost autonom.",
    evidence:
      "Aceeași imagine, instrucțiuni diferite, decenii de laborator Gross. Unde norma culturală cere față liniștită, suprimarea costă mai puțin social.",
    signature: "Față calmă, corp treaz, iritare care iese în altă parte.",
    recognize: "Dacă singura unealtă e să nu se vadă, emoția decide pe dedesubt.",
    design: "Numeste emoția și scopul ei, apoi schimbă interpretarea sau situația.",
    refuse: "Nu cere suprimarea ca profesionalism. Pierzi informația și păstrezi alarma.",
    limits: "Furia la o nedreptate reală e informație. A o dizolva prea devreme poate fi complicitate.",
    tags: ["emotie", "gross", "reevaluare", "suprimare", "reglare"],
    related: ["interoceptie", "salienta", "control-executiv"],
  },
  {
    id: "atasament",
    domain: "individ",
    node: "amy",
    title: "Atașamentul",
    kicker: "Bowlby · Ainsworth",
    summary:
      "Atașamentul e o predicție: când sunt în dificultate, celălalt se apropie, trebuie să mă descurc singur, sau ambele, imprevizibil.",
    mechanism:
      "Sensibilitatea repetată învață o bază sigură. Distanța învață să nu ceri. Imprevizibilul învață să ceri tare și să nu te liniștești. La adult, aceleași politici apar în cuplu și față de autoritate.",
    substrate:
      "Nu e o pată. Saliență, oxitocină, vasopresină, prefrontal, memorie relațională. Un stil e o politică învățată, nu o leziune.",
    evidence:
      "Situația stranie. Hazan și Shaver la adulți. Longitudinalele arată continuitate fără destin: o relație sigură ulterioară poate actualiza așteptarea.",
    signature: "Sub stres, unii dispar, alții urmăresc, alții cer și se potolesc.",
    recognize: "Retragerea nu e lipsă de iubire, iar intensitatea nu e dovada ei. Sunt strategii de proximitate.",
    design: "Siguranța vine din răspunsuri repetate și previzibile, nu din discursuri.",
    refuse: "Nu folosi frica de abandon ca instrument.",
    limits: "Etichetele populare sunt grosiere. Un stil nu scuză cruzimea și nu se pune dintr-o ceartă.",
    tags: ["atasament", "bowlby", "ainsworth", "relatie", "siguranta"],
    related: ["reglare-emotie", "salienta", "sine-narativ"],
  },
  {
    id: "memorie-falsa",
    domain: "individ",
    node: "hip",
    title: "Memoria falsă",
    kicker: "Loftus",
    summary:
      "Poți fi sincer, detaliat și greșit. Încrederea nu certifică amintirea. Întrebarea, imaginea și acordul celorlalți intră în reconstrucție.",
    mechanism:
      "Informația de după eveniment se amestecă în episod. Imaginarea repetată crește familiaritatea, citită apoi ca amintire. Sursa se pierde separat de conținut.",
    substrate:
      "Hipocampul leagă, nu ștampilează adevărul. Monitorizarea sursei e prefrontală și cedează când atenția e ocupată.",
    evidence:
      "Loftus: presupozițiile schimbă relatările. Implantarea unui eveniment reușește la o minoritate, prin sugestie repetată. Destul cât să conteze.",
    signature: "Detalii senzoriale adăugate pe parcurs și certitudine care crește după repovestire.",
    recognize: "Întreabă de sursă înainte de detalii. Ce ai aflat mai târziu.",
    design: "Consemnează înainte de discuția comună. Discuția aliniază amintirile și fabrică convergență.",
    refuse: "Nu sugera un vinovat și apoi cere căutarea până îl găsește.",
    limits: "Memoria reconstructivă nu face relatările inutile. Face procedura parte din probă.",
    tags: ["memorie falsa", "loftus", "sugestie", "martor"],
    related: ["memorie-context", "reconsolidare", "conformitate"],
  },
  {
    id: "intentii-implementare",
    domain: "individ",
    node: "pfc",
    title: "Intenții de implementare",
    kicker: "Gollwitzer · dacă, atunci",
    summary:
      "Vreau să mă mișc pierde în fața zilei. Dacă e marți seara, atunci pantofii sunt la ușă predă controlul unui indiciu.",
    mechanism:
      "Dacă-atunci leagă un indiciu concret de un răspuns. La apariția indiciului, răspunsul pornește cu mai puțină deliberare. Funcționează când obstacolul e uitarea sau un moment previzibil, nu lipsa de pricepere, și doar dacă scopul e chiar al omului.",
    substrate:
      "Planul e prefrontal. Execuția legată de indiciu depinde mai puțin de memoria de lucru și mai mult de asocierea striată.",
    evidence:
      "Meta-analizele lui Gollwitzer și Sheeran găsesc efecte medii și mari pe sănătate și învățare. Efectul cade când omul nu vrea scopul.",
    signature: "Nu m-am motivat. Am făcut-o când a venit momentul.",
    recognize: "Voi face mai mult nu are indiciu. Marți, la opt, o pagină are.",
    design: "Indiciu care chiar se întâmplă, răspuns sub două minute, obstacol scris dinainte.",
    refuse: "Nu pune dacă-atunci pe voința altuia. Devine o lesă elegantă.",
    limits: "Nu înlocuiește resursele. Un plan perfect pe patru ore de somn rămâne o glumă.",
    tags: ["implementare", "gollwitzer", "plan", "scop", "obicei"],
    related: ["obicei", "control-executiv", "angajament-prealabil"],
  },
  {
    id: "atribuire",
    domain: "individ",
    node: "dmn",
    title: "Eroarea de atribuire",
    kicker: "Ross · caracterul lor, situația mea",
    summary:
      "La alții vedem personalitatea. La noi vedem contextul. Judecata morală devine rapidă și adesea nedreaptă.",
    mechanism:
      "Eticheta de caracter e fluentă. Simularea constrângerilor cere efort. În grup, ai noștri au motive, ceilalți au natură.",
    substrate:
      "Mentalizarea folosește joncțiunea temporo-parietală și rețeaua implicită. Sub amenințare, simularea se scurtează și rămâne eticheta.",
    evidence:
      "Jones și Harris, 1967: un eseu impus e tot atribuit parțial autorului. Efectul e real, mai modest decât legenda, și variază cultural.",
    signature: "O propoziție despre caracter unde încăpea una despre presiune.",
    recognize: "Întreabă în ce situație ar face și un om ca mine același lucru. A explica nu înseamnă a ierta.",
    design: "Schimbă indiciile, norma, oboseala, frica. Dacă fapta se schimbă, cauza era în câmp.",
    refuse: "Nu lipi un viciu de o categorie ca să nu-i mai vezi condițiile.",
    limits: "Situația nu anulează responsabilitatea. Uneori dispoziția chiar e stabilă.",
    tags: ["atribuire", "ross", "situatie", "caracter"],
    related: ["identitate-sociala", "sine-narativ", "spectator"],
  },
];
