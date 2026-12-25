import type { Entry } from "@/lib/nous/types";

// Filmatul și montajul: tăietura, distanța, unghiul, privirea în cameră, sunetul.
export const batchFilming: Entry[] = [
  {
    id: "microfon-de-tinichea",
    domain: "strategie",
    node: "ins",
    title: "Cu un microfon prost, omul pare mai puțin de crezut, chiar dacă se înțelege tot",
    kicker:
      "Walter-Terrill, Ongchoco & Scholl, PNAS, 2025 · Bild et al., Law and Human Behavior, 2021 · Newman & Schwarz, Science Communication, 2018",
    summary:
      "Aceleași vorbe sunt crezute mai puțin când sună ca printr-un microfon ieftin. Cel care vorbește pare și ceva mai puțin deștept, și mai puțin bun de angajat. Nu fiindcă nu s-ar înțelege: în studiul cel mai nou, oamenii au putut scrie după ureche aproape fiecare cuvânt. S-a văzut și la o voce făcută de calculator.",
    mechanism:
      "Ce sună aspru pare probabil mai slab, iar omul pune asta pe seama celui care vorbește, nu a microfonului. E explicația autorilor. Starea lui de spirit nu s-a schimbat, deci nu era doar supărat; nota proastă a căzut pe vorbitor.",
    substrate:
      "Note date după ascultat: cât de sigur l-ar angaja, cât îl cred, cât de deștept pare. La studiul despre martori, și ce au ținut minte oamenii. Nu e o scanare a creierului și nu s-au numărat vizionări.",
    evidence:
      "Walter-Terrill, Ongchoco și Scholl, Proceedings of the National Academy of Sciences, 2025, e2415254122, citit: șase experimente, cu 600 sau 1.200 de vorbitori de engleză fiecare. Aceeași înregistrare, curată sau stricată cât să sune a laptop ieftin. „L-ai angaja?”, pe o scară până la 100: 76 față de 68,5 (d = 0,35); cu voce de calculator, 69,3 față de 59,6 (d = 0,43). Cât de crezut e un șofer după un accident: 66,9 față de 63,5 (d = 0,16). Deștept: 73 față de 69,7 (d = 0,20). Altă echipă, Bild și colab., Law and Human Behavior, 2021, 45(5), citit pe secțiuni: 593 de oameni, trei experimente; martorul auzit prost a fost crezut mai puțin (d = 0,32 și 0,55), iar faptele spuse de el au fost ținute minte mai slab (d = 0,44). Acolo, sunetul prost se și înțelegea mai greu. Newman și Schwarz, Science Communication, 2018 (am citit rezumatul): la fel, la conferințe și la interviuri de radio.",
    signature: "„Nu știu de ce, dar nu prea mă convinge omul ăsta.”",
    recognize:
      "Ascultă clipul cu ochii închiși, pe telefon. Dacă vocea pare spusă dintr-o cutie, din baie sau din celălalt capăt al camerei, asta aude și omul înainte să te creadă.",
    design:
      "Înainte de o cameră mai bună, repară vocea. În clip sau în reclamă, ține microfonul aproape de gură și filmează într-o încăpere cu covor, perdele sau haine, nu cu pereții goi. La un film lung cu invitat, roagă-l să-și pună microfonul lui, nu să vorbească în laptop. La o voce făcută cu AI, ascultă fișierul final după ce ai pus muzica și l-ai urcat. Proba: înregistrează aceeași propoziție cu microfonul de acum și cu altul, apoi întreabă cinci oameni care om pare mai priceput. Sfaturile de înregistrare și proba sunt ale noastre; din studii vine doar că sunetul curat ajută.",
    refuse:
      "Nu strica dinadins sunetul celui cu care nu ești de acord, ca să pară mai puțin de crezut. Dacă o mărturie s-a auzit prost, scrie pe ecran ce a spus, întreg.",
    limits:
      "Diferențele sunt mici sau mijlocii și vin din note, nu din vânzări sau vizionări. Au ascultat vorbitori de engleză, la calculator, câte o înregistrare scurtă. Nu știm cât contează la un clip în care se vede și omul. Un vuiet de stradă sau un ecou natural nu s-a încercat în studiul cel nou. Sunetul bun nu repară un lucru neadevărat.",
    tags: ["walter-terrill", "microfon", "calitatea sunetului"],
    related: ["fluenta-adevar", "glas-sigur", "versuri-sub-text", "coloana-sonora"],
    protocols: [
      {
        cite: "Walter-Terrill, Ongchoco & Scholl, PNAS, 2025",
        n: "șase experimente cu 600 sau 1.200 de oameni fiecare",
        result:
          "Aceeași voce, cu sunet de microfon ieftin: „l-aș angaja” 68,5 în loc de 76 din 100; crezut și socotit deștept ceva mai puțin.",
        status: "ține",
      },
      {
        cite: "Bild et al., Law and Human Behavior, 2021",
        n: "593 de oameni, trei experimente",
        result:
          "Martorul auzit prost a fost crezut mai puțin (d = 0,32 și 0,55), iar vorbele lui s-au ținut minte mai slab.",
        status: "ține",
      },
    ],
  },
  {
    id: "taietura-pe-miscare",
    domain: "strategie",
    node: "acc",
    title: "Când tai pe o mișcare, omul observă mai rar tăietura",
    kicker:
      "Smith & Henderson, Journal of Eye Movement Research, 2008 · Smith & Martin-Portugues Santacreu, Media Psychology, 2017",
    summary:
      "Puși să apese un buton la fiecare tăietură din filme, oamenii au ratat cam una din trei când ea cădea pe o mișcare începută și una din zece când se trecea la altă scenă. Al doilea studiu arată că mișcarea de după tăietură contează mai mult decât cea de dinainte. Sunetul pare și el să ajute la ascuns.",
    mechanism:
      "Ochiul e prins probabil de gest, iar mintea se așteaptă să-l vadă terminat. Dacă planul nou îl continuă, n-are de ce să observe schimbarea. Autorii cred că se pierde atenția, nu vederea: clipitul a explicat doar o mică parte din tăieturile ratate.",
    substrate:
      "S-au numărat apăsările pe buton la tăieturi și s-a urmărit privirea. Nu s-a măsurat dacă filmul a plăcut, dacă a fost ținut minte sau privit mai mult.",
    evidence:
      "Smith și Henderson, Journal of Eye Movement Research, 2008, 2(2):6, citit pe secțiuni: doar șapte oameni, șapte fragmente de film a câte cinci minute. Tăieturi ratate: 32,4% pe mișcare, 25,1% în aceeași scenă, 10,9% când planul arată la ce se uita personajul, 9,4% între scene diferite. Între tăietura pe mișcare și cea obișnuită din aceeași scenă, diferența putea fi și întâmplare. Smith și Martin-Portugues Santacreu, Media Psychology, 2017 (citită varianta acceptată): 27 de oameni și 80 de fragmente cu o tăietură pe mișcare. Cu sunet, au ratat 14,1% din tăieturile neatinse și 7,8% când mișcarea de după tăietură era scoasă din film. Când era scoasă doar cea de dinainte, 11,5%, prea aproape ca să fie sigur diferit. Fără sunet, felul tăieturii n-a mai contat, dar comparația cu și fără sunet e la limită.",
    signature: "„Stai, când s-a schimbat cadrul?”",
    recognize:
      "Roagă pe cineva care n-a văzut clipul să bată din palme la fiecare tăietură. Unde nu bate, tăietura e ascunsă bine.",
    design:
      "Când vrei ca omul să rămână în poveste, taie în timpul gestului: mâna pornește spre capac într-un plan și îl deschide în următorul, văzut mai de aproape. Filmează gestul întreg de două ori, de departe și de aproape, ca să ai din ce alege. Începe planul nou cu mișcarea deja pornită și lasă sunetul să curgă peste tăietură. Merge la un film lung cu mâini care lucrează, la fel și la o reclamă în care produsul e folosit. Când vrei ca omul să simtă că începe altceva, fă invers: taie pe nemișcare și schimbă și sunetul. Partea din urmă și exemplele sunt ale noastre.",
    refuse:
      "Nu ascunde într-o tăietură ce a făcut altcineva sau altceva decât produsul: pata scoasă cu alt detergent, ora de așteptare care lipsește. Dacă ai sărit peste timp, scrie cât a trecut.",
    limits:
      "Puțini oameni, în primul studiu doar șapte, și același prim autor în amândouă. Oamenii căutau tăieturile; cine se uită de plăcere le observă probabil și mai rar. Erau fragmente de film de cinema, nu clipuri pe telefon. O tăietură nevăzută nu înseamnă un clip mai privit: asta n-a măsurat nimeni aici.",
    tags: ["smith", "henderson", "racord pe miscare", "edit blindness"],
    related: ["salt-intre-cadre", "ochiul-la-mijloc", "kuleshov"],
    protocols: [
      {
        cite: "Smith & Henderson, Journal of Eye Movement Research, 2008",
        n: "7 oameni, șapte fragmente de film a câte cinci minute",
        result:
          "Tăieturi ratate: 32,4% pe mișcare, 25,1% în aceeași scenă, 9,4% între scene diferite.",
        status: "mic",
      },
      {
        cite: "Smith & Martin-Portugues Santacreu, Media Psychology, 2017",
        n: "27 de oameni, 80 de fragmente",
        result:
          "Mișcarea de după tăietură a ascuns-o cel mai bine: 14,1% ratate, față de 7,8% când era scoasă. Fără sunet, diferența a dispărut.",
        status: "mic",
      },
    ],
  },
  {
    id: "ochiul-la-mijloc",
    domain: "strategie",
    node: "acc",
    title: "După o tăietură, ochiul sare întâi spre mijlocul ecranului",
    kicker: "Smith, în Psychocinematics, 2013 · Tseng et al., Journal of Vision, 2009",
    summary:
      "Imediat după ce se schimbă planul, privirile celor mai mulți se adună la mijlocul ecranului. În secunda următoare se împrăștie spre ce e de văzut. S-a văzut la trailere, știri, sport și documentare. Un text sau un produs pus într-un colț chiar la începutul planului riscă deci să fie văzut târziu.",
    mechanism:
      "Pe de o parte, cine filmează pune de obicei lucrul important la mijloc. Pe de alta, privirea pare să se întoarcă acolo oricum, ca la un loc bun de pornire. Un studiu mai vechi a găsit amândouă cauzele, prima mai puternică.",
    substrate:
      "S-a înregistrat unde se uită ochii, cadru cu cadru. Nu s-a măsurat dacă textul a fost citit, ținut minte sau dacă cineva a cumpărat.",
    evidence:
      "Tim Smith, „Watching You Watch Movies”, capitol în Psychocinematics, Oxford University Press, 2013, citit pe secțiuni, povestește proiectul lui: 251 de oameni cu privirea urmărită la filme scurte și clipuri de multe feluri. Tendința spre mijloc a apărut la aproape toate, mai ales în prima sau primele două mișcări ale ochilor de după tăietură, și a scăzut în secunda următoare. Excepție: cadrele cu mai multe lucruri importante deodată. Tseng și colegii, Journal of Vision, 2009 (am citit rezumatul), 17 oameni și 40 de clipuri ca la MTV: ochii stau la mijloc mai ales fiindcă acolo pune cameramanul lucrul important, dar la începutul scenei merg acolo și din obișnuință. La reclame, Teixeira, Wedel și Pieters, Marketing Science, 2010 (am citit rezumatul), au văzut și reversul: marca pusă la mijlocul ecranului a mers cu mai multe plecări de la reclamă.",
    signature: "„A scris ceva acolo? N-am apucat să văd.”",
    recognize:
      "Oprește clipul la primul cadru de după fiecare tăietură și pune degetul pe mijlocul ecranului. Ce e sub deget se vede întâi.",
    design:
      "Începe fiecare plan cu fața, mâna sau produsul aproape de mijloc. Textul lasă-l să apară puțin mai târziu, cam după o jumătate de secundă, lângă lucrul despre care vorbește, nu în colțul opus. La o reclamă scurtă, planul cu prețul ține-l pe un singur lucru de citit. La un film lung, dacă muți ochiul în stânga la sfârșitul unui plan, pune începutul planului următor tot în stânga. Jumătatea de secundă și potrivirea stânga cu stânga sunt propunerile noastre, trase din ce se știe despre privire. Proba: arată clipul o dată cuiva și întreabă ce scria pe ecran.",
    refuse:
      "Nu pune o condiție pe care omul trebuie s-o știe în colț, chiar în clipa tăieturii. Acolo n-o vede aproape nimeni, iar asta o știi dinainte.",
    limits:
      "Studiile s-au făcut pe calculator sau televizor, cu imagini pe lat. Pe telefon ținut în picioare, unde butoanele și descrierea acoperă marginile, n-am găsit aceeași măsurătoare. E o tendință a grupului, nu a fiecărui ochi. O față, un text sau o mișcare puternică pot trage privirea și în altă parte. Unde se uită omul nu spune dacă îi place.",
    tags: ["tseng", "tim smith", "eye tracking"],
    related: ["taietura-pe-miscare", "marime-si-centru", "fraza-dublata", "sigla-pe-rand"],
    protocols: [
      {
        cite: "Smith, Psychocinematics (Oxford University Press), 2013",
        n: "251 de oameni cu privirea urmărită la clipuri de multe feluri",
        result:
          "După tăietură, primele mișcări ale ochilor merg spre mijlocul ecranului; în secunda următoare privirile se împrăștie.",
        status: "ține",
      },
      {
        cite: "Tseng et al., Journal of Vision, 2009",
        n: "17 oameni, 40 de clipuri cu schimbări dese de scenă",
        result:
          "Ochii stau la mijloc fiindcă acolo e pus lucrul important, iar la începutul scenei și din felul în care privim. Am citit rezumatul.",
        status: "ține",
      },
    ],
  },
  {
    id: "salt-intre-cadre",
    domain: "strategie",
    node: "pfc",
    title: "Clipurile de vânzare care sar des între om, produs și decor au vândut mai puțin",
    kicker:
      "Pan, Xia & Hou, J. Theoretical and Applied Electronic Commerce Research, 2026 · Lang et al., Communication Research, 1993",
    summary:
      "În 3.426 de clipuri scurte care vindeau cărți în China, cu cât imaginea sărea mai des între prezentator, produs și scena de folosire, cu atât erau mai puține distribuiri și vânzări. Clipurile cu mult prezentator au fost distribuite mai mult, dar au vândut mai puțin. Cele care arătau produsul au mers bine la amândouă. E o legătură, nu o dovadă că una o produce pe cealaltă.",
    mechanism:
      "Fiecare fel de imagine cere altceva de la cap: să judeci un om, să citești un obiect, să înțelegi un loc. Saltul între ele costă probabil efort, iar la clipul scurt nu e timp. Într-un test mai vechi, după o tăietură spre o scenă fără legătură oamenii au răspuns mai încet.",
    substrate:
      "Distribuiri și vânzări adevărate, făcute prin linkul din clip, pe Douyin; felul imaginii l-a hotărât un program, cadru cu cadru. În testul mai vechi: viteza de răspuns, bătăile inimii și memoria.",
    evidence:
      "Pan, Xia și Hou, J. Theoretical and Applied Electronic Commerce Research, 2026, 21(7):200, citit pe secțiuni: 3.426 de clipuri cu cărți, 249.043 de cadre împărțite în trei feluri: produsul, produsul într-o scenă, prezentatorul. Un clip obișnuit avea 7 treceri între feluri (mijlocul șirului), media 10,4. Trecerile dese au mers cu mai puține distribuiri (−0,153) și cu vânzări mai mici (−0,299). Prezentatorul: mai multe distribuiri (0,301), vânzări mai mici (−0,220). Scena de folosire a mers doar cu vânzări mai mari (0,154). Lang și colab., Communication Research, 1993 (am citit rezumatul): la televizor, memoria a fost mai bună după tăieturile spre ceva legat decât după cele spre altceva, mai ales pentru imagini.",
    signature: "„Prea multe deodată. Până la urmă ce vindea?”",
    recognize:
      "Uită-te la clip fără sunet și notează O la om, P la produs, S la scenă. Un șir ca O-P-O-S-P-O-P înseamnă că privitorul o ia mereu de la capăt.",
    design:
      "Nu număra doar tăieturile, numără și salturile. Strânge la un loc planurile de același fel: întâi mâna care folosește lucrul, din trei apropieri, abia apoi omul care spune prețul. Într-o reclamă, taie cât vrei în aceeași scenă, dar schimbă scena doar când începe altă idee. Într-un film lung, leagă planul nou de cel vechi prin ceva comun: același obiect sau același sunet. Dacă vrei comenzi, dă-i produsului mai mult timp decât feței. Proba, gândită de noi: același material montat cu 3 salturi și cu 10, în aceleași zile; numeri comenzile.",
    refuse:
      "Nu trece în fugă peste planul în care se vede defectul sau mărimea adevărată, bizuindu-te că nimeni nu mai apucă să se uite.",
    limits:
      "Clipurile n-au fost trase la sorți, deci poate că vânzătorii mai buni montau și mai simplu. Un clip lung are și mai multe salturi; autorii au ținut cont de asta doar în calcule. Doar cărți, doar în China. Vânzările, făcute prin linkul din clip, vin de la un serviciu care urmărește platforma. Tăieturile din aceeași scenă nu intră la salturi, deci legea nu spune să tai rar. La muzică, umor sau călătorii poate fi altfel.",
    tags: ["douyin", "annie lang", "ritmul montajului"],
    related: [
      "produs-in-mana",
      "taietura-pe-miscare",
      "incarcare-cognitiva",
      "vizualizari-nu-vanzari",
    ],
    protocols: [
      {
        cite: "Pan, Xia & Hou, J. Theoretical and Applied Electronic Commerce Research, 2026",
        n: "3.426 de clipuri de vânzare a cărților pe Douyin, 249.043 de cadre",
        result:
          "Salturile dese între om, produs și scenă au mers cu mai puține distribuiri și vânzări. Prezentatorul: distribuiri mai multe, vânzări mai puține.",
        status: "mic",
      },
      {
        cite: "Lang et al., Communication Research, 1993",
        n: "nu e un experiment cu N citit aici; rezumatul nu dă numărul de oameni",
        result:
          "La televizor, după o tăietură spre o scenă fără legătură, oamenii au răspuns mai încet și au ținut minte mai puțin.",
        status: "mic",
      },
    ],
  },
  {
    id: "sigla-pe-rand",
    domain: "strategie",
    node: "acc",
    title: "Marca arătată scurt, de mai multe ori, alungă mai puțini oameni de la reclamă",
    kicker:
      "Teixeira, Wedel & Pieters, Marketing Science, 2010 · Tellis et al., Journal of Marketing, 2019",
    summary:
      "La reclamele TV, când marca stătea mult pe ecran, oamenii săreau mai des peste reclamă. Același timp cu marca, tăiat în apariții scurte și dese, ține mai mulți oameni, după calculul autorilor și un test. La distribuiri iese altfel: pe YouTube, reclamele cu marca abia la final au fost date mai departe mai des. Alegi după ce vrei: să fie văzută sau trimisă altora.",
    mechanism:
      "O siglă care stă pe ecran îi amintește probabil omului că i se vinde ceva, iar gândul crește cu fiecare secundă. O apariție scurtă apucă să fie văzută înainte de asta. Cine trimite un clip unui prieten vrea probabil să dăruiască o poveste, nu o reclamă.",
    substrate:
      "S-a înregistrat clipa în care fiecare om a sărit peste reclamă și unde se uita. La al doilea studiu, distribuirile de pe rețele. Nu s-au numărat cumpărături.",
    evidence:
      "Teixeira, Wedel și Pieters, Marketing Science, 2010, 29(5) (rezumatul articolului și varianta de lucru din 2008, citită pe secțiuni): 31 de reclame TV, 1.998 de oameni cu privirea urmărită, care puteau trece peste reclamă. Marca ținută mult și cea pusă la mijlocul ecranului au mers cu mai multe plecări; mărimea ei, nu. Socotind pe calculator reclamele rearanjate, plecările au scăzut cu 7,9% în medie, între 2% și 19,1%. Rezumatul publicat spune că și un experiment cu reclame montate din nou a ieșit la fel. Tellis, MacInnis, Tirunillai și Zhang, Journal of Marketing, 2019, 83(4), citit pe secțiuni: 345 și apoi 512 reclame de pe YouTube. În amândouă, marca pusă la final a adunat mai multe distribuiri decât cea de la început sau cea presărată prin mijloc. Autorii scriu chiar ei că asta nu se potrivește cu sfatul de la televizor.",
    signature: "„A, e reclamă la…”, și a trecut mai departe.",
    recognize:
      "Numără secundele la rând în care se vede sigla. Dacă stă nemișcată în colț de la cap la coadă, sau zece secunde la final, nu mai e o apariție, e un afiș.",
    design:
      "La o reclamă plătită, pe care omul o poate sări, arată marca des și câte puțin: pe cutie când se deschide, pe tricou, spusă o dată cu voce. Leag-o de ce se întâmplă, nu lipi o siglă peste imagine. Nu aștepta sfârșitul: cine pleacă devreme n-o mai vede. La un clip pe care îl vrei trimis din om în om, pune marca abia la final. Proba: aceeași reclamă cu sigla fixă și cu patru apariții de o secundă; numeri câți ajung la capăt și câți țin minte marca. Patru și o secundă sunt numerele noastre.",
    refuse:
      "Nu ascunde că e reclamă doar ca să nu plece omul. Marca poate fi discretă, dar plata nu: dacă ai fost plătit, spune-o de la început.",
    limits:
      "E o singură echipă pentru aparițiile scurte, iar cifra de 7,9% vine dintr-o socoteală pe calculator. Datele sunt de la televizor, dinainte de clipurile scurte. A pleca mai rar nu înseamnă a cumpăra mai mult. La distribuiri e doar o legătură văzută pe reclame deja făcute.",
    tags: ["teixeira", "tellis", "pulsing"],
    related: [
      "viteza-bucuriei",
      "o-privire",
      "ochiul-la-mijloc",
      "emotie-din-produs",
      "produs-in-mana",
    ],
    protocols: [
      {
        cite: "Teixeira, Wedel & Pieters, Marketing Science, 2010",
        n: "1.998 de oameni, 31 de reclame TV",
        result:
          "Marca mult timp la rând și la mijlocul ecranului: mai multe plecări. Aceeași durată în apariții scurte: cu 7,9% mai puține plecări, socotit pe calculator.",
        status: "mic",
      },
      {
        cite: "Tellis et al., Journal of Marketing, 2019",
        n: "345 și 512 reclame de pe YouTube, în două studii",
        result:
          "Marca pusă la final a adunat mai multe distribuiri decât cea de la început sau cea presărată prin mijloc. E o legătură, nu o cauză.",
        status: "mic",
      },
    ],
  },
  {
    id: "filmat-de-sus",
    domain: "strategie",
    node: "amy",
    title: "Filmat de la nivelul ochilor, omul pare cel mai de încredere",
    kicker:
      "Baranowski & Hecht, Empirical Studies of the Arts, 2018 · Hoffmann, Maran & Marin, J. of Leadership & Organizational Studies, 2023",
    summary:
      "Aceiași oameni au făcut aceeași promisiune, filmați de jos, de la nivelul ochilor și de sus. Cei mai de încredere au părut când camera era la nivelul ochilor. Altă echipă a găsit ceva asemănător la poze cu șefi: unghiurile mari, în sus sau în jos, au luat cele mai mici note. Filmatul de jos, despre care se spune că te arată puternic, n-a adus încredere.",
    mechanism:
      "La nivelul ochilor îi vedem pe cei cu care stăm de vorbă, deci unghiul acesta pare probabil firesc și cinstit. Unghiurile mari seamănă a truc. Sunt presupuneri; ce s-a măsurat e doar nota.",
    substrate:
      "Note de încredere, răspunsul „spune adevărul sau minte?”, iar la poze și „ai investi în planul lui?”. Bani adevărați nu s-au mișcat.",
    evidence:
      "Baranowski și Hecht, Empirical Studies of the Arts, 2018, 36(1), citit: 12 actori au promis, în 15 secunde, că împart cinstit un premiu; 34 de studenți i-au notat, din 9 puncte. La nivelul ochilor 5,03; de jos 4,27; de sus 4,57, aici diferența fiind la limită (p = 0,08). Unghiul era mare, vreo 30°. Hoffmann, Maran și Marin, Journal of Leadership & Organizational Studies, 2023, 30(4), citit pe secțiuni: patru experimente cu poze, 2.474 de oameni. La șase conducători fotografiați de la −18° (de jos) la 18° (de sus), capetele au luat note mai mici decât unghiurile blânde; unghiul a explicat 2–3% din diferențe. Împotrivă: Fauville și colab., Technology, Mind, and Behavior, 2022 (am citit rezumatul), 3.982 de oameni și capturi din convorbiri video: cei văzuți de sus au părut mai atrăgători ca oameni și mai puțin amenințători decât cei văzuți de jos.",
    signature: "„Parcă vorbea cu mine, nu peste mine.”",
    recognize:
      "Uită-te unde e obiectivul față de ochii omului. Dacă vezi creștetul, e filmat de sus. Dacă vezi nările și tavanul, e prea de jos, cum iese de pe laptopul lăsat pe masă.",
    design:
      "Când promiți ceva într-un clip sau dai o garanție pe pagina magazinului, pune telefonul la înălțimea ochilor: două cărți sub el ajung. Dacă nu iese exact, mai bine puțin mai sus decât mai jos: la convorbirile video, de jos oamenii au părut mai amenințători. La un interviu dintr-un film lung, ține-i pe amândoi la aceeași înălțime, ca imaginea să nu dea verdictul. Dacă vrei un aer de poveste, coboară sau urcă puțin; în studiul cu poze, nouă grade n-au stricat aproape nimic. Cărțile, interviul și pagina de magazin sunt ideile noastre.",
    refuse:
      "Nu filma de sus un client nemulțumit sau un concurent, ca să pară ridicol, și de jos pe cel care te plătește.",
    limits:
      "Diferențele sunt mici. Studiul cu filmări are doar 34 de studenți, iar cel mare a folosit poze cu oameni la costum. La o femeie fotografiată singură, unghiul n-a schimbat nimic sigur. Ce înseamnă „mai bine” depinde de întrebare: de sus poți părea mai plăcut și totuși mai puțin conducător. Despre produse filmate de jos nu spune nimic. Filmatul de sus al mâinilor care lucrează e altceva: acolo arăți fapta, nu omul.",
    tags: ["baranowski", "hoffmann", "unghiul camerei", "contraplonjeu"],
    related: ["ochi-in-obiectiv", "din-ochii-lui", "kuleshov"],
    protocols: [
      {
        cite: "Baranowski & Hecht, Empirical Studies of the Arts, 2018",
        n: "34 de studenți, 12 actori filmați din trei unghiuri",
        result:
          "Încredere, din 9: 5,03 la nivelul ochilor, 4,27 de jos, 4,57 de sus; ultima diferență e la limită.",
        status: "mic",
      },
      {
        cite: "Hoffmann, Maran & Marin, Journal of Leadership & Organizational Studies, 2023",
        n: "2.474 de oameni, patru experimente cu poze",
        result:
          "De la 18° de sus, conducătorul a primit note mai mici la farmec, încredere și sprijin. Nici 18° de jos nu l-au ajutat. Unghiul a explicat 2–3% din diferențe.",
        status: "mic",
      },
    ],
  },
  {
    id: "obraz-de-aproape",
    domain: "strategie",
    node: "dmn",
    title:
      "O față tristă, văzută de aproape, îi face pe oameni să vorbească mai mult despre ce simte personajul",
    kicker:
      "Rooney & Bálint, Frontiers in Psychology, 2018 · Bálint, Blessing & Rooney, Poetics, 2020",
    summary:
      "După un film desenat, oamenii au povestit mai des ce simte personajul dacă îi văzuseră fața tristă de aproape. Fața fără expresie, tot de aproape, n-a făcut asta. Într-un al doilea studiu, mai multe planuri apropiate păreau să ajute doar până la un punct. Apropierea ajută deci când e ceva de citit pe față.",
    mechanism:
      "De departe vezi ce face omul; de aproape vezi ce i se întâmplă pe față. Planul apropiat probabil doar îndreaptă atenția spre asta. Când au fost întrebați direct ce simte personajul, toți au știut la fel de bine.",
    substrate:
      "Oamenii au scris cu vorbele lor ce s-a întâmplat, iar cercetătorii au numărat cuvintele despre gânduri și simțiri. Nu s-a măsurat mila, ajutorul dat sau timpul de privit.",
    evidence:
      "Rooney și Bálint, Frontiers in Psychology, 2018, citit pe secțiuni: 136 de oameni, mai ales studenți, au văzut o scenă desenată cu planuri largi, cu fața tristă de aproape sau cu fața neutră de aproape. Fața tristă de aproape a adus mai multe cuvinte despre simțirile personajului decât planul larg (p = 0,05, chiar la limită) și decât fața neutră (p = 0,013). Celălalt personaj, arătat de departe, n-a câștigat nimic. Bálint, Blessing și Rooney, Poetics, 2020 (am citit rezumatul): 495 de oameni, treisprezece variante ale unui film; numărul de planuri apropiate a schimbat cât scriau oamenii de la sine despre gândurile personajului, cu creștere până la un punct și apoi scădere.",
    signature: "„I se citea pe față.”",
    recognize:
      "Oprește-te la planul apropiat și acoperă-i textul. Dacă nu poți spune ce simte omul, ești aproape degeaba.",
    design:
      "Ține planul larg pentru ce se întâmplă și păstrează-l pe cel apropiat pentru clipa în care fața se schimbă: vede nota de plată, probează haina, îi pornește mașina. Într-un film lung, două-trei apropieri alese spun mai mult decât o față care umple ecranul tot timpul. Într-o reclamă, după fața omului arată imediat și lucrul care a schimbat-o. Când vorbești tu la cameră, lasă să se vadă și umerii: o față care umple ecranul și te fixează poate apăsa. Exemplele și numărul de apropieri sunt ale noastre, neîncercate.",
    refuse:
      "Nu te apropia cu camera de cineva care plânge și n-a fost întrebat dacă vrea să se vadă. Nu pune un actor să plângă drept client păgubit.",
    limits:
      "E aceeași echipă, cu filme desenate și mai ales cu tineri. Diferența e mică și la limita întâmplării în primul studiu. S-au numărat cuvinte, nu cumpărături, nu donații, nu vizionări. Despre o față veselă de aproape nu știm din ele. La oameni adevărați, pe capturi din convorbiri video notate de 3.982 de oameni, apropierea singură n-a schimbat părerea; aproape și cu ochii fix în cameră, omul a părut mai prezent, dar și mai amenințător (Fauville și colab., 2022, am citit rezumatul).",
    tags: ["rooney", "balint", "gros-plan"],
    related: ["transport-narativ", "fata-pe-langa", "produs-in-mana", "ochi-in-obiectiv"],
    protocols: [
      {
        cite: "Rooney & Bálint, Frontiers in Psychology, 2018",
        n: "136 de oameni, trei variante ale unei scene desenate",
        result:
          "Fața tristă de aproape a adus mai multe cuvinte despre ce simte personajul decât planul larg (p = 0,05) și decât fața neutră de aproape (p = 0,013).",
        status: "mic",
      },
      {
        cite: "Bálint, Blessing & Rooney, Poetics, 2020",
        n: "495 de oameni, treisprezece variante de film",
        result:
          "Mai multe planuri apropiate au ajutat până la un punct; dincolo de el, oamenii scriau iar mai puțin despre gândurile personajului.",
        status: "mic",
      },
    ],
  },
  {
    id: "din-ochii-lui",
    domain: "strategie",
    node: "pfc",
    title: "Un lucru făcut cu mâinile se învață mai bine filmat din ochii celui care îl face",
    kicker:
      "Fiorella, van Gog, Hoogerheide & Mayer, Journal of Educational Psychology, 2017 · de Koning et al., British J. of Educational Psychology, 2023",
    summary:
      "Cine a văzut montajul filmat peste umăr, cum îl vezi când îl faci tu, l-a refăcut mai corect decât cine l-a văzut din față. A ieșit în două laboratoare cu un circuit electric și la altă echipă cu noduri de sfoară. Pentru vizualizări nu mai e la fel de limpede: pe TikTok, filmatul din ochii tăi a mers mai bine la conturile mici și mai prost la cele mari.",
    mechanism:
      "Din față, stânga lui e dreapta ta și trebuie să întorci imaginea în cap. Din ochii lui, copiezi direct. Pare și că mâinile văzute așa seamănă mai mult cu ale tale. Prima parte e explicația cea mai simplă; a doua e o presupunere.",
    substrate:
      "Cât de corect au refăcut oamenii lucrul, cu mâna lor, și în cât timp. La clipuri: aprecieri și alte reacții de pe TikTok. Nu s-au numărat vânzări.",
    evidence:
      "Fiorella, van Gog, Hoogerheide și Mayer, Journal of Educational Psychology, 2017 (am citit rezumatul): două experimente cu studenți, în laboratoare diferite; circuitul cu opt piese a ieșit mai corect după filmarea din ochii celui care lucra, în amândouă. Mai repede, doar în primul. La sarcina mai grea, câștigul a fost mai mare. De Koning și colab., British Journal of Educational Psychology, 2023, 93(S2), citit pe secțiuni: 60 de studenți, două noduri arătate în animații; din ochii celui care leagă au reușit mai bine decât din față (p = 0,002). La dans, Versace și colab., PLoS One, 2026 (am citit rezumatul), 32 de dansatori: coregrafia văzută din spate s-a învățat mai bine decât din față, mai ales de cei cu puțin antrenament. Împotrivă: o lucrare de masterat de la Utrecht, cu 94 de elevi și un decupaj în linoleum, n-a găsit nicio diferență (am văzut doar un fragment din rezumat). La 70 de medici care învățau să pună un cateter (Liao și colab., BMC Medical Education, 2026, am citit rezumatul), a ieșit mai bine doar la nota generală. Pe TikTok, Ma și colab., conferința PACIS, 2025 (am citit rezumatul): filmatul din ochii tăi a mers cu mai multe reacții la creatorii mici și cu mai puține la cei mari. Peng și colab., EMAC, 2025 (doar rezumatul, fără cifre), spun că a ajutat și pe YouTube Shorts, și în reclame pe Facebook.",
    signature: "„Așa, cum le văd eu când le fac.”",
    recognize:
      "Încearcă să repeți gestul în timp ce te uiți la clip. Dacă trebuie să te răsucești sau să întrebi „stânga lui sau a mea?”, camera e pe partea greșită.",
    design:
      "La „cum se face” (montezi un raft, împachetezi, coși, aplici o cremă pe mână), pune telefonul peste umăr sau pe piept și lasă mâinile în cadru. Pe pagina produsului, pune așa filmulețul de montaj: ai probabil mai puține întrebări. Într-un film lung, vorbește din față și treci peste umăr când începe lucrul. În reclamă, prima secundă cu mâinile „tale” pe produs merită încercată, mai ales dacă ești un cont mic. Exemplele, pagina de produs și reclama sunt ale noastre; studiile au folosit circuite și noduri.",
    refuse:
      "Nu filma din ochii unui „client” care de fapt ești tu și nu da drept filmare reală una făcută cu AI. Unghiul acesta pare mărturie, deci minte mai tare.",
    limits:
      "Învățatul s-a încercat mai ales cu studenți și sarcini scurte, iar la un lucru simplu câștigul poate lipsi. La întrebările care cereau altceva decât refacerea, câștigul n-a mai apărut la noduri. Când mâinile nu se vedeau deloc, rezultatul n-a fost sigur mai slab: contează întâi unghiul. Partea despre reacții vine din rezumate de conferință, nu din articole verificate, și iese amestecat. O filmare tremurată de pe cap obosește; asta n-a fost măsurat aici.",
    tags: ["fiorella", "van gog", "pov", "tutorial"],
    related: ["produs-in-mana", "maini-care-arata", "desen-pe-loc", "filmat-de-sus"],
    protocols: [
      {
        cite: "Fiorella et al., Journal of Educational Psychology, 2017",
        n: "nu e un experiment cu N citit aici. Două experimente cu studenți, în laboratoare diferite",
        result:
          "Circuitul a fost refăcut mai corect după filmarea din ochii celui care lucra, în amândouă laboratoarele.",
        status: "ține",
      },
      {
        cite: "de Koning et al., British Journal of Educational Psychology, 2023",
        n: "60 de studenți, două noduri",
        result:
          "Nodurile văzute din ochii celui care le leagă au ieșit mai bine decât cele văzute din față. La probele care cereau altceva, nicio diferență.",
        status: "mic",
      },
      {
        cite: "Versace et al., PLoS One, 2026",
        n: "32 de dansatori, o coregrafie filmată din trei unghiuri",
        result:
          "Văzută din spate, coregrafia a fost învățată mai bine decât văzută din față, mai ales de cei cu puțin antrenament. Am citit rezumatul.",
        status: "mic",
      },
    ],
  },
  {
    id: "ochi-in-obiectiv",
    domain: "strategie",
    node: "dmn",
    title: "Când te uiți în cameră, nu la ecran, oamenii te plac mai mult",
    kicker:
      "Fauville et al., Technology, Mind, and Behavior, 2022 · Shinya et al., Scientific Reports, 2024 · Fullwood & Doherty-Sneddon, Applied Ergonomics, 2006",
    summary:
      "Aproape 4.000 de oameni au notat capturi din convorbiri video: cine privea în cameră a părut mai plăcut și mai aproape de ei. La un interviu jucat, aceiași studenți, cu aceleași răspunsuri, au luat note mai mici cu ochii la ecran. Iar un vânzător care privea în cameră cam o treime din timp a fost ținut minte mai bine. La interviu, doar vocea a mers la fel de bine.",
    mechanism:
      "Ochii care trec pe lângă tine par probabil lipsă de interes sau ceva de ascuns, deși omul doar își citește foaia. Fără imagine, nu mai e nimic de interpretat. Autorii o dau ca posibilă explicație.",
    substrate:
      "Note date unor capturi și filmări, iar la vânzător câte lucruri despre produs și-au amintit oamenii. Nimeni n-a fost angajat de-adevăratelea, nu s-au numărat cumpărături și nu s-au măsurat clipuri de pe rețele.",
    evidence:
      "Fauville și colab., Technology, Mind, and Behavior, 2022, 3(1) (am citit rezumatul), experiment anunțat dinainte, 3.982 de oameni: privirea în cameră a mers cu note mai bune la simpatie, la prezență și la atracția ca om. Shinya, Yamane, Mori și Teaman, Scientific Reports, 2024, 14:12056, citit pe secțiuni: 38 de angajați japonezi au notat 12 studenți cu ochii în cameră, la ecran sau doar auziți. „L-aș angaja”: cameră față de ecran, d = 1,16 (între 0,74 și 1,57); doar vocea față de ecran, d = 1,28; cameră față de doar vocea, nicio diferență sigură. Fullwood și Doherty-Sneddon, Applied Ergonomics, 2006, 37(2), citit pe secțiuni: un vânzător prezenta două săpunuri unor studenți, 32 cu totul. Când ridica ochii spre cameră în 30% din timp, la vorbele importante, și-au amintit 7,02 lucruri din 21; când n-o făcea, 5,70. La programele care mută ochii cu AI spre cameră, Wichers și colab., conferința QoMEX, 2025 (am citit rezumatul), 32 de oameni: privirea a părut mai puțin firească, iar neliniștea a crescut.",
    signature: "„Cu cine vorbește, că nu cu mine.”",
    recognize:
      "Oprește clipul la întâmplare de trei ori. Dacă de două ori ochii sunt sub obiectiv sau pe lângă el, se vede că citești.",
    design:
      "Nu trebuie să te uiți fix tot timpul. Alege vorbele care contează (prețul, promisiunea, scuza) și spune-le cu ochii în obiectiv; vânzătorul din studiu a privit așa cam o treime din timp. Ține textul lipit de cameră, împărțit în idei scurte: citește una în gând, ridică ochii și spune-o. Dacă nu poți scăpa de foaie, pune vocea peste imagini cu produsul: la interviu, doar vocea a mers la fel de bine. Într-un film lung, omul poate privi spre cel care întreabă, dar atunci să se vadă sau să se audă cu cine vorbește. Când arăți produsul, uită-te la el: vezi „Ochii care se uită la produs duc privirea spre el; despre vânzări avem un singur test”. Textul lângă cameră, vocea peste imagini și filmul lung sunt sfaturile noastre.",
    refuse:
      "Nu te uita adânc în cameră ca să spui ceva ce nu știi sigur. Privirea te face mai plăcut, nu mai corect.",
    limits:
      "S-au măsurat păreri și amintiri, nu vânzări. Studiul cel mare a folosit imagini oprite, iar rezumatul nu spune cât de mare e diferența. La interviu au fost doar 38 de evaluatori, toți în Japonia, iar un efect atât de mare se micșorează de obicei la refacere. Vânzătorul a fost unul singur. Nu știm dacă ține la un clip văzut trei secunde. La reclamele care vor să emoționeze, într-un test pe Facebook a mers mai bine omul care nu privea spre privitor.",
    tags: ["fauville", "shinya", "prompter", "contact vizual"],
    related: ["manechinul-priveste", "filmat-de-sus", "parasocial", "glas-sigur"],
    protocols: [
      {
        cite: "Fauville et al., Technology, Mind, and Behavior, 2022",
        n: "3.982 de oameni, capturi din convorbiri video",
        result:
          "Cine privea în cameră a părut mai plăcut și mai prezent decât cine privea la ecran sau în altă parte. Am citit rezumatul.",
        status: "ține",
      },
      {
        cite: "Shinya et al., Scientific Reports, 2024",
        n: "38 de evaluatori, 12 studenți filmați",
        result:
          "Cu ochii la ecran în loc de cameră, note mai mici la toate; „l-aș angaja”, d = 1,16. Doar vocea a mers la fel de bine ca privirea în cameră.",
        status: "mic",
      },
      {
        cite: "Fullwood & Doherty-Sneddon, Applied Ergonomics, 2006",
        n: "32 de studenți, un vânzător filmat",
        result:
          "Cu ochii în cameră 30% din timp, oamenii și-au amintit 7,02 lucruri din 21, față de 5,70. Fără imagine, nicio diferență.",
        status: "mic",
      },
    ],
  },
  {
    id: "pauza-la-capat-de-scena",
    domain: "strategie",
    node: "hip",
    title: "Reclama pusă între scene supără mai puțin decât cea care rupe scena",
    kicker:
      "Christy et al., Journal of Advertising Research, 2023 · Boltz, J. Experimental Psychology: HPP, 1992 · Gold, Zacks & Flores, 2017",
    summary:
      "Reclama care pornește în mijlocul unei scene sau al unei fraze enervează mai mult și trezește mai puțin interes pentru produs. Și povestea are de pierdut: la un film polițist, oamenii au ținut minte mai bine ce s-a întâmplat când reclamele cădeau între episoade decât când cădeau în mijlocul lor. La filme despre treburi de zi cu zi, un semn la capătul fiecărei fapte a ajutat puțin memoria.",
    mechanism:
      "Mintea pare să taie singură ce vede în bucăți: a terminat de spălat, începe să clătească. La capăt de bucată probabil o strânge și o pune deoparte. O pauză acolo îi lasă timp; una la mijloc îi rupe firul.",
    substrate:
      "Cât de enervați au zis că sunt și ce și-au amintit oamenii, imediat după. Nu s-a numărat câți au plecat sau ce au cumpărat.",
    evidence:
      "Christy, Mi, Tao și Lu, Journal of Advertising Research, 2023, 63(2) (am citit rezumatul și prezentarea făcută de editor, fără cifre): 506 americani, clipuri ca pe YouTube. Reclamele care rup scena, fraza sau vorba au dus la mai multă enervare și mai puțin interes pentru produs; cele din mijlocul clipului, în general, au lăsat marca mai greu de recunoscut decât cele de la început. Freeman și colab., Journal of Promotion Management, 2022, citit pe secțiuni, 327 de oameni: furie 2,68 din 7 cu reclama la mijloc, 1,96 cu ea la început. Boltz, Journal of Experimental Psychology: Human Perception and Performance, 1992, 18(1) (am citit rezumatul): pauzele de reclamă dintre episoade au dus la amintiri mai bune și mai în ordine decât cele din interiorul lor. Gold, Zacks și Flores, Cognitive Research: Principles and Implications, 2017, 2:1, citit: două experimente, 98 și 80 de oameni. Cu un clopoțel, un cadru oprit și o săgeată la capătul faptei, și-au amintit 0,29 din întâmplări, față de 0,26 și 0,25 fără semne (d = 0,17 și 0,29). Semnele puse la mijloc au ajutat și ele, dar mai puțin.",
    signature: "„Tocmai acum? Era la jumătatea vorbei.”",
    recognize:
      "Dă filmul unui prieten și roagă-l să ridice mâna când simte că s-a terminat ceva și începe altceva. Unde ridică mai mulți mâna, acolo e capătul.",
    design:
      "Într-un film lung, pune reclama, sponsorul sau capitolul nou după ce s-a încheiat o faptă, nu în mijlocul unei fraze. Dacă ai de ales, prima reclamă la început supără mai puțin decât una la mijloc. Dacă platforma pune singură pauzele, mută-le tu cu mâna. Într-un clip de „cum se face”, lasă o clipă de liniște după fiecare pas gata: șurubul e strâns, ai o jumătate de secundă, apoi urmează pasul doi. La o lecție, spune la capăt într-o propoziție ce s-a făcut. Pentru a ține omul, poți lăsa deschisă o întrebare, dar termină scena. Clipa de liniște și ultimul sfat sunt ale noastre.",
    refuse:
      "Nu tăia dinadins în mijlocul unei explicații despre siguranță sau despre preț, ca omul să rămână fără partea neplăcută.",
    limits:
      "S-au măsurat enervarea și memoria, nu câți rămân. O tăietură în plin suspans poate ține oamenii pe loc, chiar dacă îi supără. Câștigul din 2017 e mic, iar acolo semnele nu erau reclame. Din studiile din 1992 și 2023 am citit doar rezumate. Clipuri de câteva secunde nu s-au încercat.",
    tags: ["christy", "boltz", "zacks", "mid-roll"],
    related: ["clipuri-legate", "gol-curiozitate", "taietura-pe-miscare", "incarcare-cognitiva"],
    protocols: [
      {
        cite: "Christy et al., Journal of Advertising Research, 2023",
        n: "506 oameni din America",
        result:
          "Reclama care rupe scena sau fraza a enervat mai mult și a trezit mai puțin interes pentru produs decât cea pusă la locul ei. Am citit rezumatul și prezentarea editorului.",
        status: "mic",
      },
      {
        cite: "Boltz, J. Experimental Psychology: HPP, 1992",
        n: "nu e un experiment cu N citit aici; rezumatul nu spune câți oameni",
        result:
          "Reclamele puse între episoade au dus la amintiri mai bune despre poveste decât cele puse în mijlocul lor.",
        status: "mic",
      },
      {
        cite: "Gold, Zacks & Flores, Cognitive Research, 2017",
        n: "98 și 80 de oameni, două experimente",
        result:
          "Un semn la capătul fiecărei fapte: 0,29 din întâmplări amintite, față de 0,26 și 0,25 fără semne. Semnul la mijloc a ajutat mai puțin.",
        status: "mic",
      },
    ],
  },
  {
    id: "sunetul-lucrului",
    domain: "strategie",
    node: "ins",
    title:
      "Reclama lentă, cu sunetele lucrului, a dat poftă de cumpărat; vocea șoptită a plăcut mai puțin",
    kicker:
      "De Kerpel, Van Kerckhove & Tessitore, International Journal of Advertising, 2023 · Cohen et al., J. of Retailing and Consumer Services, 2024",
    summary:
      "La o mașină și la o bere, reclama lentă, în care se aud pietrișul sub roți și sticla care se deschide, a dat puțin mai multă poftă de cumpărat decât cea cu tăieturi iuți și muzică. Dar când altă echipă a schimbat doar vocea, din normală în șoptită, reclama a plăcut mai puțin în trei teste din trei. Păstrează sunetele, renunță la șoaptă.",
    mechanism:
      "Sunetul apropiat dă probabil senzația că ești lângă lucru. În cifrele autorilor, cine s-a simțit mai liniștit a și vrut mai mult; asta e o legătură, nu o dovadă a cauzei. Șoapta pare prea intimă pentru mulți; celor care simt furnicături la astfel de sunete le place.",
    substrate:
      "Răspunsuri la întrebări, imediat după o singură reclamă: cât de liniștiți s-au simțit, cât le-a plăcut reclama, cât de probabil ar cumpăra. Nici vânzări, nici vizionări.",
    evidence:
      "De Kerpel, Van Kerckhove și Tessitore, International Journal of Advertising, 2023, citit pe secțiuni. Primul experiment, 108 britanici, reclamă la o mașină electrică: dorință de cumpărare 4,75 față de 4,29 din 7, chiar la limita întâmplării (p = 0,05). Al doilea, 143 de belgieni, o bere pe care n-o cunoșteau: 4,15 față de 3,58 (d = 0,38, p = 0,025). Reclama lentă avea sunete înregistrate de aproape, mâini în cadru, dar și marca spusă în șoaptă. Într-o probă separată, 27 din 150 de oameni au găsit-o enervantă, iar 103 plăcută. Cohen, Sands, Campbell și Mavrommatis, Journal of Retailing and Consumer Services, 2024, 80, citit pe secțiuni: trei experimente, 285, 236 și 250 de oameni. Aceeași reclamă și același vorbitor, cu voce normală sau șoptită: șoptită, reclama a plăcut mai puțin în toate trei. La o marcă necunoscută a scăzut și părerea despre marcă. Celor cu furnicături le-a plăcut mai mult.",
    signature: "„Parcă îl aud cum scârțâie în mâna mea.”",
    recognize:
      "Închide ochii la reclama ta. Dacă auzi doar o melodie care ar merge la orice, produsul e mut.",
    design:
      "Filmează o dată doar pentru sunet: telefonul la o palmă de lucru, fără muzică, fără vorbă. Fermoarul care se închide, cuțitul prin coajă, capacul care prinde. Pune apoi sunetul acela în clip exact pe gest și lasă muzica jos sau deloc timp de două-trei secunde. Pe pagina produsului, un filmuleț de zece secunde cu mâini și sunetul adevărat merită încercat lângă poze. Vorbește normal, nu în șoaptă, mai ales dacă marca ta nu e cunoscută: acolo șoapta a costat și marca. Cum înregistrezi, durata și pagina de produs sunt ideile noastre. Proba: aceeași reclamă cu melodie și cu sunetele lucrului, în aceleași zile; numeri comenzile.",
    refuse:
      "Nu pune un „clac” greu de seif peste un capac de plastic. Dacă sunetul e luat din altă parte, omul crede despre produs ceva ce nu e adevărat.",
    limits:
      "S-au schimbat deodată și sunetul, și ritmul, și șoapta, deci nu știm care a lucrat. Două experimente mici, primul chiar la limită. Al doilea studiu a încercat doar șoapta. Sunete fără șoaptă, cum sfătuim noi, n-a încercat nimeni aici. Oamenii au fost puși să privească, nu derulau. Pe telefon, mulți văd fără sunet: imaginea trebuie să spună singură tot. La reclame gălăgioase, de petrecere sau de ofertă, poate ieși invers.",
    tags: ["asmr", "de kerpel", "sunet de produs", "soapta"],
    related: ["coloana-sonora", "microfon-de-tinichea", "produs-in-mana", "lux-incetinit"],
    protocols: [
      {
        cite: "De Kerpel, Van Kerckhove & Tessitore, International Journal of Advertising, 2023",
        n: "108 și 143 de oameni, două experimente",
        result:
          "Reclama lentă, cu sunete de aproape: dorință de cumpărare 4,75 față de 4,29 și 4,15 față de 3,58 din 7, în locul celei cu tăieturi iuți și muzică.",
        status: "mic",
      },
      {
        cite: "Cohen et al., Journal of Retailing and Consumer Services, 2024",
        n: "771 de oameni, trei experimente",
        result:
          "Aceeași reclamă, spusă în șoaptă, a plăcut mai puțin în toate trei; la o marcă necunoscută a scăzut și părerea despre marcă.",
        status: "mic",
      },
    ],
  },
  {
    id: "desen-pe-loc",
    domain: "strategie",
    node: "pfc",
    title: "Un desen făcut sub ochii omului se înțelege mai bine decât unul gata făcut",
    kicker:
      "Fiorella & Mayer, Journal of Educational Psychology, 2016 · Schneider et al., Heliyon, 2023 · Zhang et al., Memory & Cognition, 2025",
    summary:
      "Aceeași explicație și același desen, dar trasat pe loc, l-au ajutat pe om să înțeleagă mai bine. Au văzut asta trei echipe, la studenți și la elevi. În două studii a contat și mâna care desenează: când liniile apăreau singure, câștigul n-a fost sigur. Un cursor plimbat peste schema gata făcută, odată cu vorba, a ajutat la fel de mult.",
    mechanism:
      "Linia care se trage acum arată despre ce se vorbește acum, deci omul nu caută prin desen. Desenul gata făcut îi dă tot deodată. Mâna mai dă probabil și senzația că cineva îi explică lui. Partea cu mâna e nesigură.",
    substrate:
      "Răspunsuri la întrebări despre lecție: ce au ținut minte și dacă pot folosi ideea în alt caz. Nu s-au numărat vizionări, distribuiri sau vânzări.",
    evidence:
      "Fiorella și Mayer, Journal of Educational Psychology, 2016 (am citit rezumatul): patru experimente cu o lecție filmată. Când se vedea profesorul desenând, cei care știau puțin au înțeles mai bine (d = 0,58), cei care știau mult, nu (d = −0,24). Când se vedea doar mâna, au câștigat toți (d = 0,35). Fără mână, nimic (d = −0,16). Schneider și colab., Heliyon, 2023, 9(2):e13229, citit pe secțiuni: 133 de elevi, două lecții; desenul treptat a crescut și ce au ținut minte, și ce au înțeles. Zhang și colab., Memory & Cognition, 2025, 53(1), citit pe secțiuni: la 63 de studenți, mâna care desenează a bătut și planșele, și desenul fără mână (14,59 față de 11,77 și 12,93 puncte); la testul dat mai târziu diferența n-a mai fost sigură. La alți 92, un cursor care se mișca pe planșe a mers la fel de bine ca mâna. Împotriva mâinii: Krieglstein și colab., Smart Learning Environments, 2023 (am citit rezumatul), 84 de studenți, nicio diferență la învățat între cu mână și fără.",
    signature: "„Aha, deci de-aici vine apa.”",
    recognize:
      "Oprește clipul la jumătatea explicației. Dacă schema e deja întreagă pe ecran, omul citește înaintea ta și nu te mai aude.",
    design:
      "Când explici cum merge ceva, desenează odată cu vorba: tragi săgeata în clipa în care spui „pe aici iese aerul”. Filmează de sus o foaie și o cariocă groasă sau fă același lucru pe tabletă. Într-un film lung, construiește harta din bucăți, nu o pune întreagă. Într-o reclamă la ceva greu de înțeles (o saltea, un filtru, un abonament), zece secunde de desen pot înlocui trei fraze. Nu știi să desenezi? Pune schema gata făcută și plimbă degetul sau cursorul pe ea exact când spui fiecare lucru. Reclama, foaia și harta sunt ideile noastre.",
    refuse:
      "Nu desena ca simplu și sigur un lucru pe care nu l-a arătat nimeni. O săgeată de la „cremă” la „fără riduri” nu e o explicație.",
    limits:
      "S-au încercat lecții, cu oameni puși să fie atenți, nu clipuri derulate. Din primul articol am citit rezumatul, iar la elevi a fost aceeași grupă în ambele lecții. După o vreme, câștigul s-a mai șters. Cine știe deja subiectul câștigă puțin sau deloc. Desenatul lent poate plictisi: taie timpii morți, dar păstrează ordinea.",
    tags: ["fiorella", "mayer", "whiteboard", "schema"],
    related: ["pana-ghiceste", "semnalizare-vizuala", "maini-care-arata", "din-ochii-lui"],
    protocols: [
      {
        cite: "Fiorella & Mayer, Journal of Educational Psychology, 2016",
        n: "nu e un experiment cu N citit aici. Patru experimente; rezumatul nu spune câți oameni",
        result:
          "Desenul făcut de o mână, sub ochii lor, a crescut înțelegerea (d = 0,35); fără mână la vedere, nu.",
        status: "mic",
      },
      {
        cite: "Schneider et al., Heliyon, 2023",
        n: "133 de elevi, două lecții",
        result:
          "Desenul făcut treptat a bătut imaginile gata făcute la ținut minte și la înțeles, în amândouă lecțiile.",
        status: "mic",
      },
      {
        cite: "Zhang et al., Memory & Cognition, 2025",
        n: "63 și 92 de studenți, două experimente",
        result:
          "Mâna care desenează a bătut planșele imediat după lecție; mai târziu, nesigur. Un cursor mișcat pe planșe a mers la fel de bine.",
        status: "mic",
      },
    ],
  },
  {
    id: "glas-ingrosat",
    domain: "strategie",
    node: "ins",
    title: "Vocea îngroșată te face uneori să pari mai priceput, dar nu te poți baza pe asta",
    kicker:
      "Wilms, Oostrom & van Garderen, The Leadership Quarterly, 2025 · Tsantani et al., Perception, 2016",
    summary:
      "Se spune că o voce joasă aduce încredere, dar studiile nu se potrivesc. În teste mici, cu frânturi de voce, cea joasă a părut mai de încredere. Într-o serie mare de teste cu femei care candidau la un post de conducere, o coborâre mică n-a schimbat nimic, iar una mai mare a ajutat într-un test și a răcit părerea în altul.",
    mechanism:
      "O voce joasă duce probabil cu gândul la un om mare și matur. Când se aud și cuvinte, și un CV, gândul acesta cântărește mai puțin. De aceea, poate, efectul e limpede la „aaa” și se pierde la un discurs.",
    substrate:
      "Alegeri între două voci și note după ascultat. Vocile au fost coborâte sau urcate cu programul de sunet, nu vorbite altfel.",
    evidence:
      "Tsantani, Belin, Paterson și McAleer, Perception, 2016 (am citit rezumatul): vocea joasă a fost aleasă mai des ca fiind de încredere; preferința generală pentru ea a apărut doar la bărbați. Oleszkiewicz și colab., Psychonomic Bulletin & Review, 2016 (am citit rezumatul): 50 de ascultători, 27 dintre ei nevăzători, au socotit mai pricepute și mai de încredere vocalele coborâte. Wilms, Oostrom și van Garderen, The Leadership Quarterly, 2025, citit pe secțiuni: trei experimente anunțate dinainte, 2.408 oameni. Coborâtă sau urcată cu 20 Hz, vocea femeii n-a schimbat nimic. Coborâtă mai mult, a făcut-o în al doilea test să pară mai pricepută și mai bună de angajat; în al treilea, doar mai puțin caldă. În Japonia, pe 414 oameni (Japanese Journal of Political Science, 2023), alegătorii n-au preferat, în general, candidata cu vocea mai joasă; doar bărbații au înclinat spre ea.",
    signature: "„Vorbește mai gros, să pari serios.”",
    recognize:
      "Vocea coboară doar când pornește camera, iar capetele de propoziție se sting în gât. Se aude că e jucată.",
    design:
      "Nu coborî vocea în programul de montaj ca să pari mai de încredere, nici la clipul tău, nici la vocea făcută cu AI: câștigul e nesigur, iar vocea poate suna nefiresc. Vorbește la înălțimea ta obișnuită, după un pahar cu apă, și lucrează la ce a mers mai clar: un microfon bun și sfârșitul coborât al faptelor. Când alegi o voce AI pentru o reclamă sau pentru un film lung, dă-le la cinci oameni două voci, una mai joasă și una obișnuită, cu textul tău, și întreabă pe cine ar suna. Dacă răspunsurile se împart, ia vocea care se înțelege mai ușor. Proba e a noastră.",
    refuse:
      "Nu îngroșa vocea ca un sfat nesigur să pară al unui specialist și nu copia vocea cuiva cunoscut.",
    limits:
      "Studiile măsoară prima impresie, de la voci necunoscute, nu încrederea adunată în zeci de clipuri. Cel mare a fost doar cu voci de femei, la un post de conducere. Româna n-a fost încercată. N-am găsit o măsurătoare pe reclame sau pe vânzări.",
    tags: ["wilms", "oostrom", "tsantani", "inaltimea vocii"],
    related: ["glas-sigur", "microfon-de-tinichea", "protocol-halo"],
    protocols: [
      {
        cite: "Wilms, Oostrom & van Garderen, The Leadership Quarterly, 2025",
        n: "2.408 oameni, trei experimente",
        result:
          "Vocea femeii cu 20 Hz mai jos sau mai sus: nicio schimbare. Mai jos de atât: un câștig într-un test, mai puțină căldură în altul.",
        status: "contestat",
      },
      {
        cite: "Oleszkiewicz et al., Psychonomic Bulletin & Review, 2016",
        n: "50 de ascultători, 27 dintre ei nevăzători",
        result:
          "Vocalele coborâte au părut mai pricepute și mai de încredere; la femei, cele urcate au părut mai calde.",
        status: "contestat",
      },
    ],
  },
];
