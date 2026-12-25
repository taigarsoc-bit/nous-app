# Pagina „Nous” (laboratorul)

Pagina care verifică, înainte să publici, un clip scurt, un film lung de YouTube, un text vorbit, o reclamă, un produs, o
pagină de magazin sau orice alt material făcut pentru oameni (un mesaj, un meniu, un discurs), iar după publicare le pune lângă
cifrele lor reale. A pornit din Nous și folosește atlasul lui:
aceleași legi psihologice, cu aceleași studii și același statut (ține, efect mic, contestat, mort la replicare). Statutul
nu e copiat, ci socotit cu regula din `src/lib/nous/protocol.ts`; studiile fără un număr de oameni citit au eticheta „fără
N”, ca în aplicație.

## Acasă: o căsuță și o discuție

Pagina pornește acasă (`#acasa`), cu o singură căsuță în care omul pune orice: un text, o poză, un link, un video, o
întrebare sau o rugăminte („scrie-mi o postare pentru…”). Tot ce urmează se întâmplă într-o discuție, sub ea.
O discuție plină (40 de mesaje sau cât încape într-un document) merge mai departe în alta, legată de ea prin `dinainte`; din
cea veche nu se șterge nimic, iar Claude știe și ce s-a spus acolo. Un mesaj scris într-una plină merge la capătul șirului, iar la
redeschidere vine discuția în care omul a scris ultima dată.

Dacă omul spune limpede că e în pericol, primește întâi numerele la care răspunde cineva (`src/lib/nous/pericol.ts`, același
fișier ca în aplicație), înaintea oricărui filtru și fără să întrebe modelul. La fel la „Pas cu pas”: dacă era un text de
verificat, apasă încă o dată „Pornește analiza”. Un text de peste 600 de semne se citește mai departe, sub numere, dacă nu
vorbește limpede despre omul care scrie. O scrisoare sau un mesaj pentru cineva, cerut îndată după „vreau să mor”, nu se scrie:
apar iar numerele.
Dacă vorba poate fi și o zicală, un scenariu sau un necaz de magazin („sunt disperat, nu se vinde nimic”), nu se oprește nimic:
omul își primește răspunsul întreg, iar deasupra stă un rând cu numerele. O scuză coboară un mesaj doar de pe prima treaptă pe a
doua, niciodată la nimic. Vorbele știute nu prind toate felurile în care se spune asta. Restul îi mai poate recunoaște modelul,
când se uită ce e mesajul: atunci filtrul nu mai pornește și apar aceleași numere. 112 și linia de ajutor stau tot timpul sub
căsuță, și pe claude.ai, și în aplicație.

1. **Ce e.** Întâi semnele sigure, fără Claude: un fișier video, linkul unui clip, „Capitolul 1” și „Capitolul 2”, „ține minte”,
   o politețe. Dacă nu ajung, o singură întrebare scurtă către Claude, care are voie să spună că nu știe. Tot el spune dacă un
   text lung, cu titluri, e film sau articol: un film costă de peste douăzeci de ori mai mult decât întrebarea. Pagina scrie ce a
   înțeles; cu „Nu e asta” omul alege alt fel. Nicio analiză din care a răspuns Claude nu se șterge: cea dinainte rămâne la
   „Ce a trecut”, iar dacă felul ales are deja una gata din același text, se pune aceea, fără nicio cerere. Cât se lucrează, și la
   „Încearcă din nou”, ce era rămâne pe ecran și în bază (`inainte`); dacă nu vine ceva mai bun, se pune la loc.
2. **Are ce judeca?** Un filtru întreg costă la fel pe un cuvânt ca pe o pagină. De aceea un cuvânt, un link singur, o cerere
   fără material („verifică reclama asta”) nu pornesc nimic: omul află ce lipsește, iar ce a scris i se întoarce în căsuță. Dacă
   spune „E tot”, filtrul pornește. Un clip în care nu vorbește nimeni nu mai e gol: se judecă după imagini (`acasa/mut.js`).
3. **Un material** trece prin filtrul care există deja. Formularul „Pas cu pas” e împrumutat: pagina îl completează, pornește
   filtrul, apoi pune la loc ce scrisese omul în el. Se poate opri și continua. Un clip care vinde are două fețe: întâi trece
   prin legea reclamelor, apoi, la o apăsare, prin filtrul de clipuri, care se uită la imagini. Fiecare fișă spune ce a ieșit în
   cealaltă.
4. **Fișa** arată la fel pentru orice și începe cu ce îi folosește omului, nu cu un verdict. În ordine: varianta mai puternică, gata
   de copiat, cu încă una-două idei la o apăsare; „De ce prinde”, cu legea din spate; „De știut”, cel mult trei rânduri calme
   despre ce l-ar fi putut costa, scrise de pagină din regulile picate, cu vorbele lui; o singură întrebare („Cât costă acum?”),
   al cărei răspuns intră singur în text; „Ce face creierul”, pas cu pas, fiecare cu ce se întâmplă, „fiindcă” ce, legea și
   ce faci ca să ajungi la el, iar la o poză, cu cifre puse chiar pe ea; ce poate face mai departe cu mâna lui; ce a făcut deja bine.
   Ce n-are ce spune nu apare. O face `hCard()` din documentul salvat de fiecare filtru, iar „Vezi tot” deschide rezultatul întreg.
   - Reducerea, graba, stocul și recenziile neconfirmate nu intră în varianta nouă: ea merge fără ele, iar fișa întreabă după.
   - Lângă fiecare lege de pe fișă scrie cât de sigură e; una contestată sau căzută nu apare. Nu se numesc părți din creier.
   - Cât se lucrează, pașii creierului apar primii, după vreo douăzeci de secunde. Varianta nouă apare imediat ce e gata, cu
     butonul ei de copiat, chiar dacă legile și cumpărătorii închipuiți mai merg.
   - Când Claude nu e sigur ce fel de text e, pagina merge pe cel mai apropiat, iar omul îl schimbă cu „Nu e asta”.
5. **O întrebare** face două cereri: una alege din lista tuturor legilor și regulilor, cealaltă răspunde cu cele alese, puse
   întregi. Legea din spatele unei idei e un număr mic, care o deschide pe loc; numele și cât ține stau sub răspuns. Când
   niciuna nu răspunde, pagina scrie asta. O variantă scrisă în chat e căutată de cifre, nume și promisiuni pe care omul nu
   le-a scris. Întrebările trimise una după alta primesc răspuns pe rând, ca fiecare să știe ce s-a spus înainte. La „ce se
   întâmplă în capul lui când vede asta?”, cu un text sau cu o poză, răspunsul merge pe clipe, în ordine: unde se duce ochiul,
   ce înțelege, ce simte, de ce rămâne sau pleacă, ce schimbi; lângă numărul fiecărei legi scrie și cât e de sigură.
6. **Un text cerut** („scrie-mi…”, „dă-mi trei titluri”, „fă-l mai tare: …”, „ce răspund la recenzia asta?”) face cinci
   cereri. Cea care alege legile spune și ce e de scris, pentru cine și în ce clipă îl prinde; apoi vin trei variante care
   pornesc din locuri diferite, o alegere oarbă, varianta finală, făcută din cea aleasă, și o citire cu voce tare. Codul e în
   `acasa/scris.js`, iar loviturile și întrebarea pusă celui care alege sunt cele din `comun/arsenal.js`, aceleași pentru toată
   pagina.
   - Cererea numește toate loviturile locului, dar exemplul întreg îl au doar una-două la fiecare moment, ca un model mic să aibă
     loc de text. La poză, unde sunt puține, îl au toate cele fără `cand`. În `src/lib/nous/data/arsenal.json`, `cand` are începuturile de cuvinte din material la care exemplul se
     potrivește, iar `intai`, locurile unde lovitura a câștigat des la alegerea oarbă și vine mereu. Restul se trag la sorți la
     fiecare cerere, ca variantele să nu iasă mereu din aceleași.
   - Regulile de scris țin de clipă (`H_CLIPA`): altfel se scrie pentru cine derulează, pentru cine caută chiar asta, pentru
     cine primește un mesaj, pentru un afiș sau un titlu. Vin din probe cu oameni închipuiți care au ales orb între textele
     noi și cele vechi: când un text pierde, cauza se repară acolo, nu în text.
   - Ce îi trebuie cititorului și omul n-a scris rămâne în text ca loc gol, `[de completat: numărul]`. La copiere, pagina spune
     câte mai sunt.
   - Varianta care aduce cifre, clienți sau promisiuni pe care omul nu le-a scris iese înainte de alegere. Un total socotit din
     prețurile lui, „gratis” în loc de „niciun ban” sau gândul cititorului pus între ghilimele nu sunt fapte noi.
   - Cine alege e un om închipuit de model, nu unul adevărat, iar pagina o spune. Știe doar cui îi e adresat textul, nu și omul
     imaginat de cel care l-a scris, și nu știe care text e al cui. Al omului intră și el la ales, dacă l-a pus în mesaj și îl
     vrea doar mai tare; dacă el câștigă, rămâne, cu ce era de reparat. Unul pe care îl vrea altfel („mai scurt”, „e prea
     rece”) nu intră: ar putea câștiga exact ce nu mai vrea.
   - Cine îl citește la urmă nu l-a scris. Spune simplu rândurile pe care nu le-ar zice nimeni așa, dar numai dacă nu se pierde
     nicio cifră și niciun fapt, arată ce spune textul și omul n-a scris („E adevărat?”) și ce se întâmplă în capul cititorului.
   - Omul primește textul gata de copiat și un rând despre ce face el cu cine îl citește. La o apăsare: ce se întâmplă în capul
     lui, fiecare rând cu legea lui, și celelalte idei. La „trei titluri” primește trei, cele mai tari întâi; cel mult zece
     deodată. La un nume sau un slogan cerut fără număr primește cinci, ca să aibă de unde alege, mai ales dacă primul e luat. Dintr-un text lung se rescrie doar începutul.
   - Cine cere ceva ce nu e cinstit (recenzii inventate, „mai sunt doar 3”) primește varianta cinstită care face același lucru
     și un rând despre ce s-a pus în loc. Un text care ar păcăli pe cineva să dea bani sau date, ori ar trece drept trimis de
     altcineva, nu se scrie: pagina o spune într-o propoziție și se oferă să-l scrie în numele omului.
   - Când legea cere ceva la un text ca ăsta (bani înapoi, tragere la sorți, lichidare, oferte pe WhatsApp), cine scrie știe, iar
     omul vede sub text „De știut înainte”, cu pagina de unde vine, fără să fi întrebat. Sunt doar lucrurile la zi scrise
     în lege sau în regula unei meserii, alese pentru mesajul lui, cel mult două (`hStiut`).
   - Ce e gata se salvează după fiecare cerere. Dacă se oprește pe drum, rămâne un text bun, iar „Continuă” cere doar restul.
7. **„Ține minte”** arată întâi ce reține și cât de sigur e. După „da”, stă la „Ce a învățat” până o ia actualizarea zilnică.
   Din pagină, nimic nu intră mai sus de „semn”.
8. **Cifrele** („clipul a făcut 12.000, de obicei fac 800, e bine?”, „o las sau o opresc?”, „cât să pun pe zi?”) le citește și
   le socotește pagina, în `acasa/cifre.js`, pe loc și fără Claude. El e chemat numai când mesajul e încâlcit sau numerele stau
   într-o poză, și atunci doar le copiază: un număr care nu e în mesaj cade. Răspunsul are mereu trei părți: ce se poate spune,
   ce nu se știe încă, un singur lucru de făcut mâine.
   - Pragurile platformelor (cât cere Meta, TikTok sau Google înainte să judeci) stau într-un singur tabel, `HC_PRAG`, cu data
     și adresa paginii citite. Când se schimbă la ele, se schimbă acolo.
   - Se păstrează numerele, nu răspunsul: el se face din ele de fiecare dată.

Fără Claude sau la limita lui, legile se caută după cuvinte (`hLaws()`). Omul spune „coșul plin”, legile spun „livrare” și
„plată”: perechile stau în `H_SAYS`, din `acasa/text.js`, și se adaugă acolo când o întrebare obișnuită nu-și găsește legea.

Unda de sub căsuță are câte o bară pentru fiecare lege, cu atât mai înaltă cu cât dovada e mai bună. Se aprind cele la care
s-a sprijinit ultimul răspuns.

## Ce mai știe să facă chatul

Pe lângă filtre, întrebări și texte, chatul face câteva treburi întregi. Omul nu le caută într-un meniu: le cere cu vorbele lui sau
apasă un buton de sub un text. Lista lor, cu câte o cerere gata scrisă, stă pe prima pagină, deasupra exemplelor, și vine și la „ce știi să
faci?” (`stie.js`); una nouă se adaugă și acolo. Regula e aceeași la toate: AI-ul propune vorbe, iar pagina socotește, numără, pune datele și verifică.
Un număr, un nume sau o promisiune pe care omul nu le-a scris nu intră în ce primește.

| Omul spune                                                    | Primește                                                                                                                     | Fișierul din `acasa/` |
| ------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- | --------------------- |
| „dă-mi idei”, „care din astea trei?”, „clipul a prins”        | idei scrise până la capăt, alese orb de cititori închipuiți; ce faci după un hit sau după o cădere                           | `idei.js`             |
| „unde se plictisesc?”, sub un clip                            | harta așteptării: ce mai vrea să afle omul după fiecare frază, golurile, secunda răspunsului                                 | `harta.js`            |
| un clip în care nu vorbește nimeni                            | ce pricepe un străin din imagini, clipa cea mai tare, un montaj mai strâns din secundele care există                         | `mut.js`              |
| „scoate-mi clipuri din asta”, lângă o vorbire lungă           | până la cinci tăieturi, cu textul exact rostit, de unde până unde și titlul de pe ecran                                      | `taieturi.js`         |
| „fă-l și pentru TikTok și LinkedIn”                           | același lucru, spus altfel pentru fiecare rețea, cu ce cere ea acum                                                          | `retele.js`           |
| „fă-mi foaia de filmare”, „fă-mi cererea pentru imagine”      | tabelul de filmat, cadru cu cadru; cereri gata de lipit în uneltele de imagini, video, voce și muzică                        | `cereri.js`           |
| bifele de sub un text sau de pe o fișă                        | ce etichetă pornești, ce scrii și ce oprești pe fiecare rețea; fără AI, din „La zi”                                          | `publicare.js`        |
| „clipul a făcut 12.000, e bine?”, „o las sau o opresc?”       | ce se poate spune din cifrele lui, ce nu se știe încă, un singur lucru de făcut                                              | `cifre.js`            |
| „vând lumânări, 45 de lei, am 100 de lei pe zi”               | campania întreagă: unde merg banii, reclama, pagina, postările, când te uiți din nou                                         | `campanie.js`         |
| „fă-mi mesajele magazinului”                                  | toate mesajele pentru clienți, pe o singură voce, cu ziua în care pleacă fiecare; și instrucțiunile robotului                | `mesaje.js`           |
| „cum fac să mă recomande ChatGPT?”, un `robots.txt`           | în câte răspunsuri apare, cine apare în locul lui, ce are de făcut; cine are voie pe site și ce se schimbă                   | `aivede.js`           |
| „1.200 de vizite, 40 de coșuri, 2 comenzi”                    | treapta care se repară întâi și ce se verifică acolo; reclama pusă lângă pagina ei                                           | `drum.js`             |
| „fă-mi un plan de postări pe două săptămâni”                  | ce postezi, în ce zi și pe ce rețea, cu zilele care contează pentru el; se schimbă din vorbe, iar ideile alese intră primele | `plan.js`             |
| „am postat clipul cu ușa, mă aștept la 5.000”, „carnetul meu” | un rând pentru fiecare postare: la cât se aștepta, cât a făcut, și ce merge la el, spus abia de la 30 de postări             | `carnet.js`           |
| „cum verific dacă merge?”, „pe care o aleg?”                  | cui i-o arată și ce îl întreabă fără să-i dea răspunsul; sau două variante, cu zilele trase la sorți                         | `proba.js`            |
| „vând cu 45, mă costă 14, vreau 20% reducere”                 | cât îi rămâne la o vânzare și de câte vânzări are nevoie ca să fie la fel; socoteala pe care o face clientul                 | `socoteala.js`        |
| „[de completat: prețul]” rămas într-un text                   | o căsuță mică sub text; ce scrie în ea intră singur la locul gol                                                             | `goluri.js`           |

Ce ține de un singur om (gustul lui, ce a hotărât, cifrele lui) stă doar la el, în `data/users/<el>/`, și ajunge numai în
întrebările puse pentru el (`eu.js`).

O treabă nouă e un fișier care se termină cu `hTreaba("nume", { … })`. Câmpurile, cu ce face fiecare, sunt scrise la începutul
lui `acasa/trebi.js`; `teste/trebi.test.mjs` le verifică pe toate. Rândul `alege` are cel mult 350 de semne, fiindcă îl plătește
fiecare întrebare pusă în chat.

## Ce face la un clip scurt

1. Se uită la cadrele clipului și citește textul.
2. Verifică regulile generale: unele numărate din text, altele citite de Claude. Fiecare are eticheta dovezii și sursa
   (vezi [REGULI.md](REGULI.md)). Ce n-are rost la textul de acum nu se întreabă: despre ce se vede la început, doar dacă pagina
   știe ce se vede (din cadre sau dintr-o notă pusă în fața textului); despre mijloc, nu la o știre, la o glumă sau sub 80 de
   cuvinte; despre „cel mai” și „primul”, doar dacă scrie așa ceva. O regulă picată ajunge la cine scrie varianta nouă, ca de
   reparat, iar varianta se judecă pe imaginile ei, nu pe ale textului vechi. O regulă care nu se aplică nu intră la socoteală.
3. Trece textul prin toate legile din atlasul Nous, una câte una, și spune care lucrează, care lipsește și care e folosită
   într-un fel de evitat.
4. Dă sfaturi în ordinea dovezii, apoi face varianta nouă. Întâi variante întregi, care pornesc din locuri diferite: mijlocul
   întâmplării, o probă arătată la cameră, ce crede omul greșit; la o poveste, clipa cea mai încordată, ce a rămas de atunci,
   primul lucru neobișnuit. La „cum se face” și la prezentări vin din două cereri deodată, una cu reguli și una scurtă, cu exemple
   întregi, și intră cel mult cinci la alegere. Apoi cinci oameni închipuiți de AI, foarte diferiți, le pun în ordine pe ele și pe
   textul autorului, fără să știe care e a cui; toate au imagini la fel de bune, ca să se bată textele, iar la fiecare văd întâi
   primul cadru și primele două propoziții. Câștigă cea pusă prima de cel puțin trei; dacă gusturile se împart, cea care stă cel
   mai bine la toți. Urmează ultima mână: cel mult trei locuri schimbate în textul ales (cinci, dacă e chiar al autorului) și ce
   se vede la început, la mijloc și la sfârșit. La urmă, fișa: de ce prinde și ce se schimbă la fiecare clipă. Dacă e ales textul
   autorului, rămâne al lui.
   - Cine scrie variantele primește și zece învățături care vorbesc despre clipul ăsta, plus cel mult cinci lucruri la zi de pe
     rețelele unde merge. Rețeaua se ia din formular sau din ce a scris omul („clipul ăsta de TikTok”). Ultima mână nu le mai
     citește: n-are voie să schimbe decât câteva rânduri.
   - Un clip ține o singură idee. Sfaturile celelalte, condițiile, prețurile pe rând și programul stau scrise pe ecran; ce nu
     încape nici acolo apare la „Ce a rămas pe dinafară”, ca să poată ieși alt clip din el.
   - Primele două cereri merg la modelul cel mai bun (`complex`), restul la cel obișnuit. Dacă cel mai bun e la limită, răspunde
     cel obișnuit.
   - O variantă care aduce cifre, nume, clienți, păreri, laude, grabă, stoc, garanții sau „gratis” nu intră la alegere, iar
     o schimbare sau un rând de pe ecran cu așa ceva nu se pune. Ce spune varianta nouă și n-a scris autorul (o explicație
     dusă până la capăt, un pas în plus) se vede imediat sub ea și e marcat în text, ca s-o confirme el.
   - Ultima mână nu atinge primele două rânduri ale variantei alese: după ele au ales cei cinci.
   - Dacă ceva nu se leagă chiar în textul autorului (o zi care nu se potrivește cu data, două rânduri care se bat cap în cap),
     i se spune sub text, la „De lămurit înainte să filmezi”.
   - Dacă alegerea sau ultima mână nu vine, rămâne ce a venit, iar „Reia ce a picat” cere doar ce lipsește.
   - De ce așa, din probele oarbe cu un model adevărat (oameni închipuiți, nu spectatori): rescris întreg la sfârșit, textul
     ales pierdea în fața lui însuși, de 21 de ori la 14; un singur om alegea aproape la întâmplare, iar cinci au nimerit de
     13 ori din 16 varianta pe care o alegeau judecătorii; un text lung căruia i se schimbau doar începutul și sfârșitul
     pierdea toate voturile în fața unei rescrieri simple. Un răspuns ținut
     anume până după jumătate a pierdut la explicațiile scurte, deci cine scrie nu mai e pus să-l amâne; iar cu ceva de văzut la
     fiecare propoziție, până la șase cadre în loc de patru, aceleași texte au câștigat 23 din 32.
5. Simulează 100 de spectatori. Sunt personaje inventate, nu oameni reali, și nu intră în nicio decizie până nu trec
   verificarea pe clipurile vechi.
6. După ce vin cifrele reale, își verifică singur propriile predicții și schimbă ponderile doar când dovada trece pragul.

O analiză face 16 sau 17 cereri către Claude, iar prima dată încă vreo 10, pentru verificarea spectatorilor pe clipurile vechi.

## Ce face la un film lung

Primește scriptul cu titlurile capitolelor pe rânduri separate (merge și înainte de filmare) și, dacă le ai, filmul gata
și coperta.

1. Împarte filmul în capitole, socotește minutele și verifică regulile numărate din text. Arată separat ce a luat drept
   notă de imagine sau de scenă și nu a socotit rostit, ca o greșeală de citire să se vadă.
2. Face harta filmului: întrebarea care îl ține, unde vine răspunsul, ce rămâne deschis după fiecare capitol, ce detalii
   sunt puse și plătite, care sunt clipele foarte tari și cât ține cea mai lungă bucată fără niciuna, ce se poate tăia. O clipă
   foarte tare nu se taie. Dacă are cadre din film, judecă după ele și dacă începutul arată ce promite titlul.
3. Trece filmul prin aceleași legi din atlas.
4. Scoate lista faptelor de verificat și cifrele din script care nu se leagă între ele. Unde e disponibilă căutarea pe
   internet, le caută pe cele riscante și pune linkurile găsite. O sursă se socotește doar dacă linkul ei e dintre paginile
   găsite la căutare; altfel faptul rămâne de verificat. Doar o astfel de sursă poate pune în textul nou o cifră sau un nume
   care nu erau în script, iar locul se vede deasupra textului, cu linkul de deschis înainte de înregistrare.
5. Scrie din nou, întregi, doar deschiderea și finalul, fiindcă acolo se hotărăște filmul: câte trei variante din locuri
   diferite ale minții, făcute doar din faptele, scenele și vorbele care sunt deja în film. O scenă din mijloc poate sta în
   față, dacă spune de unde vine. Un om închipuit de AI, care nu știe care e a autorului, le citește amestecate, alege și
   spune ce l-a oprit, ce a găsit moale și ce nu crede; după el se face varianta finală. El știe doar titlul filmului și ce se
   aude lângă locul acela: descrierea făcută de cel care a scris variantele nu ajunge la el, fiindcă în probe îl făcea să ia
   rândul scris pe măsura ei. Dacă alege textul autorului, acela rămâne.
   - Se înlocuiește doar ce nu e încă film: tot ce e până la primul titlu sau, fără titluri, paragrafele în care autorul
     salută, se prezintă și anunță. Precizările lui („nu țin loc de medic”) rămân, după primul paragraf.
   - La alegere intră și filmul lui fără salut, cu vorbele lui: în probe a câștigat des, iar atunci nu se mai scrie nimic.
     O variantă care spune chiar scena de la început îi ține locul, ca scena să se audă o singură dată, strânsă; codul nu o
     lasă să înlocuiască o explicație, o limită sau mai mult de un amănunt cu cifră.
   - Filmul se aude întreg, deci o cerere aparte leagă deschiderea de rest: ce propoziție a autorului rămâne imediat după ea,
     un cuvânt de legătură („Azi sunt apicultor…”) și cum merge mai departe, la locul ei, scena adusă în față, ca să nu se
     audă de două ori. Codul nu lasă reluarea să scoată o cifră, un nume, o vorbă a cuiva sau o limită. Ce nu mai e spus
     nicăieri în film scrie sub deschidere.
   - Pasul face cinci cereri, rar șase, și poate fi reluat de unde s-a oprit. Într-un interviu se scriu din nou doar vorbele
     celui care întreabă, iar un film sub 200 de cuvinte rămâne cum e.
6. Îmbunătățește restul prin schimbări, tăieturi și adăugiri. Ce nu atinge rămâne literă cu literă, cu tot cu notele de
   imagine și numele celor care vorbesc. Pagina respinge o schimbare care aduce cifre, nume, surse sau citate care nu
   erau în script, atinge un citat, scoate un „nu”, o sursă, un „poate” sau un marcaj [de verificat], pune un „poate” care
   nu era ori un loc gol de completat, taie o cifră spusă o singură dată sau o limită pusă de autor („nu toate, dar sunt”),
   amestecă vorbele a doi oameni sau scoate întrebarea mare. Într-un interviu, din vorbele invitatului se poate doar tăia: nimic
   nou nu i se pune în gură. Aceleași lucruri nu au voie nici în deschidere și în final, iar un zvon rămâne zvon. Toate cele respinse se văd în pagină, cu motivul. Un al
   doilea Claude compară fiecare text nou cu cel vechi: dacă deschiderea aleasă schimba un fapt, îi ia locul cea dinaintea
   ultimei mâini, apoi altă variantă curată, iar dacă nu e niciuna, textul autorului.
7. Propune trei titluri cu coperta lor, se uită la coperta ta la mărimea de pe telefon și pregătește capitolele pentru
   descriere. Lângă ele stau lucrurile la zi de la YouTube care contează la publicare, cu ziua în care au fost citite.
8. După publicare primește cifrele de la YouTube și arată unde cade linia de retenție și ce se aude acolo.
9. Spune ce n-a ieșit. Un răspuns al lui Claude oprit la mijloc se păstrează, dar pagina scrie că e incomplet, iar
   reluarea cere doar pașii neterminați; la deschidere, la fapte și la verificarea schimbărilor, doar restul lor. Sfaturile
   se refac numai dacă fuseseră făcute fără hartă, fără regulile citite sau fără psihologie. Schimbările deja acceptate rămân.
10. Nu pierde ce era. Înainte ca un film să fie scris peste, analiza lui, chiar oprită la jumătate, se păstrează cu scriptul
    ei. Dacă o reanaliză se oprește pe drum, rezultatele dinainte țin locul celor care n-au venit și sunt însemnate, dar
    numai dacă laboratorul împarte textul în propoziții la fel ca atunci: altfel o schimbare veche ar cădea în altă parte.

## Ce face la o reclamă, un produs, o pagină sau orice altceva

Primește textul, cel mult patru imagini, prețurile, dovezile și câteva bife pe care doar omul le poate pune („recenziile
sunt de la clienți adevărați”).

1. Numără regulile care ies din text și din prețuri: de exemplu dacă reducerea scrisă iese la socoteală față de cel mai mic
   preț din ultimele 30 de zile.
2. Claude se uită la imagine, citește textul de pe ea și răspunde la restul regulilor. Ce s-a lămurit din numărătoare nu i se
   mai cere. Un răspuns fără un citat care chiar e în material nu se socotește: regula rămâne „neverificată”. Regulile care
   privesc doar un fel de lucru (un supliment, un robot care stă de vorbă, un mesaj despre un colet, o cerere de recenzie) se
   întreabă doar când materialul e despre el.
3. Ce pică dintre regulile de lege și de platformă se repară în varianta nouă, iar pe fișă stă un rând calm, la „De știut”. Lista
   întreagă e la „Vezi tot”.
4. Trece materialul prin legile din atlas și scoate lista promisiunilor, cu dovada de care are nevoie fiecare.
5. Dă sfaturi în ordinea dovezii și scrie varianta nouă. Scrisul pornește odată cu trecerea prin legi, nu după ea:
   - **variante din două locuri ale minții,** cerute deodată: ce simte omul cu lucrul în mână și ce pățește fără el. Întrebările
     sunt scurte și învață din exemple întregi „înainte → după” (`R_EX`, din `reclame/intrebari.js`): cu cât au avut mai multe
     reguli de bifat, cu atât textul a ieșit mai șters. Scena e adevărată pentru cei mai mulți dintre oamenii pentru care e făcut
     materialul și nu-i ceartă; la un anunț pe care omul îl caută singur (o mașină, o chirie) nu e scenă, ci faptul pe care
     ceilalți îl ascund, iar lângă o imagine fără niciun cuvânt sunt doar fapte: imaginea l-a oprit deja. Dintr-o variantă pleacă
     fraza care aduce cifre, clienți, grabă, stoc, garanții sau promisiuni de sănătate pe care autorul nu le-a scris; dacă fără
     ea nu mai stă în picioare, cade toată. Când ar cădea toate, se taie doar vorbele cu pricina („Cel mai bun rucsac din
     România, 119 lei” → „Rucsac, 119 lei”), iar dacă nici așa nu se poate, se mai cere o dată. O socoteală din numerele lui
     rămâne, dacă o poate face și cititorul: „8 lecții, 480 de lei, adică 60 de lei lecția”;
   - **ce știm la zi.** Din `lazi.json`, cine scrie primește cel mult trei lucruri despre locul bifat, doar dintre cele care
     schimbă textul (`rLazi`, din `reclame/intrebari.js`); la o pagină și la Google, niciunul. Omul le vede la „Vezi tot”. La o postare, fiecare rețea se bifează separat. Un supliment, o
     haină, un vin sau un coș lăsat își aduc rândul lor (`R_FELURI`); la o geantă nu vine niciunul;
   - **un om alege orb.** Un AI îl joacă pe cel pentru care e făcut materialul, primește varianta autorului și pe cele
     curate, amestecate, și spune care l-a oprit, ce merită furat și unde l-a pierdut câștigătoarea. Pagina spune că e
     închipuit. La o pagină se compară primul ecran; o imagine fără text se bate doar cu cele noi între ele;
   - **varianta finală** pornește de la cea aleasă și schimbă doar locul moale, ce n-a crezut omul și cel mult un rând mai
     slab. Un adevăr neplăcut spus pe față rămâne: de la el e crezut restul. Dacă a câștigat a autorului, rămâne ea: se
     repară doar ce e de reparat, iar dacă modelul o rescrie degeaba, pagina o pune la loc exact cum era. Faptele pe care
     le-a întrebat omul și autorul nu le-a spus nu intră în text, ci la „Și mai tare, dacă e adevărat”;
   - **a doua citire:** alt Claude caută ce spun variantele în plus, iar omul hotărăște dacă e adevărat. Tot el arată
     greșelile de limbă; pagina îndreaptă rândul singură, dar numai dacă rămân aceleași cifre și aproape aceleași cuvinte;
   - **fișa** pune cele două texte alături și spune de ce prinde cel nou, ce se schimbă la fiecare clipă și ce întrebare l-ar face
     și mai tare. Fără ea, varianta rămâne.
6. Simulează 100 de cumpărători: sunt personaje inventate, n-au fost comparate niciodată cu oameni reali și nu intră în
   nicio hotărâre.
7. Socotește câți oameni trebuie să vadă două variante ca să se vadă o diferență. După ce rulează, din cifre iese un verdict
   cu pragurile din `unelte/invatat.mjs` și textul învățăturii pentru `invatat/reclame`.

O ofertă a cărei dată a trecut iese întreagă din varianta nouă, cu tot cu prețul ei, iar fișa întreabă cât costă acum. Când termenul
trece după analiză, fișa spune că textul nu mai e bun de pus. La o
pagină poți scrie și reclama din care vine omul: primul ecran o duce mai departe.

„Vezi tot” începe tot cu varianta nouă: ideea ei, cum s-a ales și ce face creierul, pas cu pas; la o poză, scena de făcut și cifrele
puse pe poza ta. Ce ține doar de varianta veche (ce era de schimbat, scorul, propozițiile tăiate, promisiunile de dovedit) stă
strâns într-un singur loc, „Dacă păstrezi varianta ta de acum”: cine o ia pe cea nouă nu mai are ce repara acolo. Dacă pică
alegerea sau varianta finală, rămâne ce e bun și se cere din nou doar ce lipsește.

**La reclama din căutarea Google** nu alege nimeni orb, fiindcă Google alege singur ce arată; fiecare rând trebuie să
lovească singur. Se numără fiecare titlu și fiecare descriere, semn cu semn, și se spune cât e de scos.
Regulile verifică și dacă titlurile spun lucruri diferite, dacă au cuvintele căutate și dacă pagina deschisă are același
preț. Varianta nouă e un set: până la 15 titluri și 4 descrieri, fiecare cu ideea sau legea ei, plus ce merită fixat și ce se
testează întâi. Lângă el vin textele scurte și linkurile spre alte pagini, cel mult 25 de semne. Pagina numără setul din nou,
scurtează doar la un capăt de propoziție și aruncă ce e prea lung, inventat, repetat sau strigat, cu motivul. Un rând cu o
condiție („la comenzi peste 200 de lei”) nu se scurtează, iar rândurile autorului care n-ar trece de regulile de cinste nu se
întorc în set. Dacă rămân goluri, mai cere o dată doar rândurile lipsă. Titlurile pot fi lipite dintr-un chat sau dintr-un
tabel: steluțele, numerele din față și numărătoarea din coadă nu se socotesc.

**„Altceva”** e orice nu e reclamă, produs sau pagină: un e-mail, un mesaj, o ofertă, un meniu, un afiș, un discurs, un nume.
Omul spune ce este, pentru cine și ce ar trebui să facă cel care îl primește. Se aplică doar regulile care țin la orice text sau
imagine, spuse cu vorbe potrivite; prețurile stau închise până le deschide omul. O grabă falsă sau o părere inventată nu
intră în varianta nouă nici când nu se vinde nimic. Regulile despre preț, reamintiri și „pentru că meriți” vorbesc doar când se aude cel care vinde: între
prieteni, colegi sau vecini tac, dacă autorul n-a scris că le vinde ceva („mesaj pentru vecini, vând gem”).

Câteva greșeli sigure le vede pagina și fără Claude, la orice fel: vina spusă pe față („numai tu n-ai donat”), premiul pentru
care omul plătește, câștigul garantat, promisiunea că vindecă, chiar dacă lângă ea scrie „medic”. Sumele mari promise pe lună
nu se opresc, se întreabă omul dacă are dovada. Pagina caută doar vorbele pe care le știe: când tace, nu înseamnă că e bine.

O analiză face 16 cereri către Claude, plus una dacă varianta finală aducea ceva ce n-a scris autorul și a trebuit cerută din
nou. La reclama Google sunt 14, plus una dacă lipsesc rânduri după numărătoare, iar la poza unui produs sunt 7, fiindcă acolo
nu e text de rescris și nu se simulează cumpărători. Reclamele nu intră în statisticile
clipurilor sau ale filmelor.

## Chatul, fără pagină

Tot ce face chatul de acasă merge și fără browser, cu același cod: `unelte/motor.mjs` lipește bucățile paginii, iar
`unelte/fara-ecran.mjs` ține locul celor câteva funcții care desenează. O treabă înscrisă cu `hTreaba` e de găsit aici fără niciun rând
în plus; ce arată ea pe ecran devine text (`local/chat.mjs`). Din el pornesc două lucruri:

- `npm run treaba` (`unelte/treaba.mjs`), pentru sesiuni: modelul e agentul care rulează comanda. Întrebările și răspunsurile stau
  într-un dosar trecător, iar fiecare rulare reface același drum, cu aceeași oră și aceleași zaruri;
- `POST /api/chat`, pentru programe, la Nous de pe calculator (`local/server.mjs`).

Un AI de pe calculator citește încet și are loc puțin (16.384 de bucăți de text). Pagina o află din `S.imgLim.scurt`, prin
`aiMic()` din `comun/arsenal.js`, și îi dă aceleași reguli în mai puține vorbe: `loveste()`, `hRed()`, `H_RASPUNS_SCURT`, `hLawScurt`,
`hPickMic`, cererea scurtă la clipuri. O regulă de cinste schimbată în varianta lungă se schimbă și în cea scurtă. Ce se vede din
vorbe (`hLimpede`) nu se mai întreabă; cine poate fi la greu e citit mereu întâi de AI. Testul din `teste/local.test.mjs` pică
dacă o cerere iese din loc: modelul s-ar încărca din nou la fiecare mesaj.

De aceea o treabă nouă nu citește ecranul în `face()`, iar ora și întâmplarea le ia din `Date` și `Math.random`, nu din altă parte.

## Ce e la fel peste tot

Analiza se salvează pe parcurs: dacă pagina se închide, se continuă de unde a rămas. O reanalizare care nu merge până la
capăt nu șterge ce era, iar analizele mai vechi se pot deschide din pagină.

Filmele stau separat de clipuri și nu intră în statisticile lor. Regulile pentru filme sunt, cele mai multe, practică:
care contează se vede abia din cifrele filmelor publicate (de la 6 în sus).

Nicio unealtă nu ghicește vizualizările, iar laboratorul o spune peste tot.

## Ce e în dosar

| Fișier               | Ce e                                                                                                    |
| -------------------- | ------------------------------------------------------------------------------------------------------- |
| `pagina/`            | pagina, pe bucăți: `acasa/`, `comun/`, `clipuri/`, `filme/`, `reclame/`; ordinea lor e în `ordine.json` |
| `verificare.py`      | verificarea zilnică: pune cifrele reale lângă predicții și pregătește schimbările de ponderi            |
| `SARCINA-ZILNICA.md` | instrucțiunile sesiunii programate care rulează `verificare.py`                                         |
| `PUBLICARE.md`       | cum își face fiecare laboratorul lui în claude.ai și cum îl ține la zi                                  |
| `aplicatie/punte.js` | ce primește pagina în aplicația Nous în locul uneltelor din claude.ai                                   |
| `construieste.mjs`   | leagă pagina la un loc, scoate atlasul din `src/lib/nous` și scrie `REGULI.md`                          |
| `REGULI.md`          | toate regulile, cu dovada și sursa lor (făcut automat)                                                  |
| `teste/`             | testele; `pagina.mjs` rulează în browser cazurile din `pagina-*.mjs`, cu un Claude de probă             |
| `gata/`              | fișierele de pus în claude.ai, făcute de `npm run laborator` (nu stau în Git)                           |

Pagina din aplicație (`public/laborator/`) se face și ea singură la `npm run dev` și `npm run build` și nu stă în Git. Așa,
doi oameni care schimbă pagina în același timp nu se ciocnesc în fișiere făcute automat.

## Comenzi

```sh
npm run laborator                 # leagă pagina, atlasul și lista de reguli
npm run laborator -- --check      # doar spune dacă lista de reguli nu mai e la zi
npm run test:laborator            # testele fără browser
node laborator/teste/pagina.mjs   # pagina în browser, cap-coadă (are nevoie de Playwright și Chromium)
node laborator/teste/pagina.mjs "reclamă"   # doar cazurile cu numele ăsta
node laborator/teste/pagina.mjs 1/6         # doar o șesime din ele, ca să le poți rula pe părți
```

Bucățile paginii se lipesc într-un singur script, deci se văd una pe alta: un nume nu poate fi folosit de două ori. Un
test găsește numele lipsă sau dublate și spune în ce bucată sunt.

O regulă nouă spune din ce lege din atlas vine (`legi`) și are texte care trec și texte care pică. Textele cinstite care i-ar
semăna intră în `teste/texte-cinstite.mjs`, pe care nicio regulă numărată din legi nu are voie să le certe: o alarmă falsă
strică mai mult decât o greșeală scăpată. Paza de la variantele noi (`newInAd`) are și ea două liste, în
`teste/paza-randuri.mjs`: ce trebuie oprit și ce trebuie lăsat în pace.

## Unde merge

- **În aplicația Nous**, ca primă pagină: aceeași căsuță, același chat și aceleași filtre. `aplicatie/punte.js` îi dă paginii ce
  ar fi avut în claude.ai: modelul aplicației, întrebat prin server (`src/lib/nous/cere.server.ts`), și memoria browserului
  pentru analize, discuții și poze, deci ce faci rămâne pe aparatul tău. Și ce îi spui să țină minte rămâne tot acolo: de
  acolo nu-l ia nicio actualizare zilnică. Căutarea pe internet și vidIQ nu există acolo. La construire, `construieste.mjs`
  potrivește și vorbele: unde pagina spune „Claude”, aplicația spune „AI-ul”, iar sub căsuță și la fiecare formular scrie că
  textele le citește Grok, de la xAI. Fiecare întrebare se plătește din creditele stăpânului aplicației. Limitele din
  `cere.server.ts` stau în memoria serverului, deci sunt o frână; lacătul e limita de bani pusă în contul xAI. Când modelul nu
  răspunde, chatul răspunde doar din legi, cu motorul din `src/lib/nous/agent.ts`, și spune asta.
- **În afara lor** (fișierul deschis singur, sau în claude.ai fără să fii conectat): căutarea în legi, regulile numărate din
  text, cadrele din video și atlasul. Pagina ascunde tot ce are nevoie de un AI și spune că nimic nu se salvează.
- **Ca artefact în claude.ai**: totul. Pagina folosește acolo capabilitățile `db`, `sample` (cu imagini și căutare pe
  internet), `assets`, `user`, `ui` și, opțional, conectorul vidIQ. Se pun toate fișierele din `gata/`, cu numele lor;
  pașii sunt în `PUBLICARE.md`.

Baza de date din artefact are colecțiile `clips`, `films`, `ads`, `analyses`, `weights`, `meta`, `calibration`, `reviews`,
`proposals`, `loop`, `tests`, `changelog`, `selfchecks`, `discutii`, `treceri` și `sesiuni`. Un laborator gol își face singur
ponderile de început.

### Colecțiile de acasă

- `discutii/<id>`: o discuție, `{ titlu, inceput, data, mesaje }`, cu cel mult 40 de mesaje. Un mesaj ține ce a scris omul, ce
  a înțeles pagina și răspunsul; rezultatul unui filtru e doar numele documentului (`doc: "ads/…"`), iar pozele, doar numele
  lor din `assets`. `n` e ora la care a fost pus mesajul și îi ține loc de nume, iar `v`, ora ultimei schimbări: după ele se
  unesc mesajele când aceeași discuție e deschisă și pe telefon, și pe calculator.
  Semnele unui mesaj, puse doar când sunt adevărate: `scurtat` (aici e doar începutul textului), `alege` (omul alege ce e),
  `scurt` (e prea puțin) și `tot` (omul a zis că atât e), `vq` (se poate citi cu vidIQ), `vorba` (o politețe), `ajutor` (are
  numerele la care răspunde un om), `rupt` și `refuzat` (răspuns tăiat sau respins), `local` și `motor` (răspuns din legi, fără
  model), `cap` (răspunsul merge pe clipe), `nescris` (a cerut un text care nu se scrie). `si` e celălalt filtru prin care mai poate trece un clip care vinde, iar `pereche`, mesajul din care a pornit al doilea.
  `facute` sunt analizele făcute din mesajul ăsta după „Nu e asta”, ca niciuna să nu se plătească de două ori.
  Un text scris la cerere stă în `scris`: `fel` (`text`, `clip`, `poza`, `pagina`), `cate`, `ce`, `cui`, `unde`, apoi textele,
  fiecare `{ t, idea, hits }`: `main` e cel de folosit, `more`, restul celor cerute, `alts`, ideile care au pierdut. `prev`: a
  pornit de la un text scris tot de Nous; `part`: s-a rescris doar începutul. `om`, `strong`, `omul`, `cap`, `miss` și `changed`
  au forma comună tuturor filtrelor (cine îl citește, rândul cel mai tare al omului, ce a zis cine a ales, ce se întâmplă în
  capul lui, ce fapte l-ar face și mai tare, ce s-a schimbat); un rând din `cap` mai poate avea `law`, legea aleasă pentru el
  dintre ale loviturii. `does` spune ce face textul cu omul, `gone`, ce s-a pus în locul a ceva necinstit, `extra`, ce spune
  textul și omul n-a scris, `zi`, lucrurile la zi care răspund la ce a mai întrebat, `stiut`, ce cere legea la un text ca ăsta, iar
  `seen`, ce scria în poză. `rest` există doar cât mai e ceva de cerut; `rest.fin` înseamnă că
  lipsește doar citirea. Același răspuns, ca text, stă în `spus`, cu fiecare variantă între `[[[` și `]]]`.
- `treceri/<id>`: ce a trecut prin Nous în altă sesiune Claude a omului. Pagina doar citește de aici, verifică fiecare câmp și arată
  aceeași fișă. Forma: `{ data, fel, nume, de_unde, inainte, varianta, prinde: { t, lege }, stiut: [text], ramane: { acum, nou },
cap: [{ la, ce, fiindca, lege, nou, mana, bine }], bun: [text], mai_tare: [text] }`. `data` e o dată ISO; `fel` e unul dintre
  felurile paginii (`clip`, `film`, `postare`, `pagina-produs`…) sau un cuvânt; `lege` e id-ul sau titlul unei legi din atlas;
  `cap` are cel mult cinci pași, în ordinea în care se întâmplă: `nou` e ce se întâmplă acolo cu varianta nouă, `mana: true` spune
  că depinde de om, iar `bine: true`, că lucra deja. Forma veche, cu `opreste`, `nu`, `merge` și `sigur`, se citește în continuare.
- `sesiuni/<id>`: ce e de ținut minte, `{ pe_scurt, text, segment, cat_de_sigur, hotarare, data, de_unde }`. `segment`:
  `clipuri`, `filme`, `reclame` sau `general`. `cat_de_sigur`: `ipoteza` sau `semn`. `hotarare`: `da` ori `nu`; lipsește când o
  propune altă sesiune, iar atunci pagina îl întreabă pe om. După ce o învățătură a ajuns în `invatat/`, cine a dus-o pune
  `preluat: true`, ca să nu mai apară la cele care așteaptă.

### Setările unui laborator

Pagina e aceeași pentru oricine. Ce ține de un singur creator stă în baza lui, iar un laborator gol merge fără ele:

- `meta/current.lab.series`: seriile de clipuri aduse din afară, `[{ source, name, note }]`; apar ca filtre la „Ce a trecut”.
- `meta/current.lab.signature`: fraze repetate dinadins în fiecare clip. Oricum, o frază care apare în cel puțin trei
  clipuri vechi e socotită semnătură, nu copiere.
- `meta/current.lab.checkFrom`: de la ce zi verifică `verificare.py` clipurile. Fără ea, verifică doar clipurile analizate
  în laborator.
- `meta/current.lab.testSource`: pe ce serie se citesc probele deschise. Fără ea, pe clipurile analizate în laborator.
- `loop/<id>.check`: cum se verifică singur un punct din buclă, de exemplu
  `{ what: "cuvinte", min: 170, max: 250, label: "170–250 de cuvinte" }`. `what` poate fi `cuvinte`, `adresare`,
  `fara-bara` sau `fata`.
- `clips/<id>.noStats: true`: scoate un clip din toate calculele.

## Ce nu e aici

Repo-ul e public, deci nu pune aici cifrele clipurilor, scripturi nepublicate, linkul artefactului sau chei. Datele stau
doar în baza de date a artefactului.

## Reguli de cinste

- Nu se inventează cifre, studii, oameni sau rezultate.
- Un clip e un semn, nu o dovadă; pragurile sunt corectate pentru câte comparații se fac.
- Statisticile din pagină și din `verificare.py` trebuie să dea exact același rezultat. Dacă schimbi una, schimbi și pe
  cealaltă; un test le compară.
- Nicio schimbare de ponderi nu se șterge: fiecare are etichetă, dată, dovadă și poate fi anulată.
