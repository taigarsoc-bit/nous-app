// Întrebări de probă, câte una pentru fiecare lege din valul despre cifre, oferte, căutări, mesaje și vorbitul cu omul.
//
// Trase la sorți din întrebările lăsate de cei care au scris legile și din altele, puse cu alte vorbe. Niciuna nu e printre
// întrebările-model din intrebari.ts: așa se vede dacă Nous înțelege și ce n-a mai auzit. Le folosesc testele aplicației,
// ale căutării și ale chatului din pagină, deci stau într-un singur loc. Când una nu-și găsește legea, adaugi la legea ei
// întrebări-model cu același înțeles și alte cuvinte, nu chiar pe ea.
export const askedInTests = `
  castigatori-intamplatori | de unde știu că n-a fost doar o întâmplare că a mers mai bine a doua reclamă?
  blestemul-castigatorului | De ce la al doilea test câștigul a ieșit mai mic?
  pandirea-cifrei | e o problemă că verific cifrele testului de zece ori pe zi?
  clicuri-amagitoare | plătesc puțin pe un clic și totuși nu vând, unde greșesc?
  incrementalitate | De unde știu că reclama nu plătește pentru oameni care veneau oricum?
  experimente-nereusite | Eram sigur că reclama asta o să meargă. De ce n-a mers?
  sortare-algoritmica | Pe Facebook a ieșit mai bine reclama cu familia. Asta vor cumpărătorii mei?
  fluctuatii-saptamanale | Cum îmi dau seama dacă modificarea paginii a contat?
  momeala-pe-raft | Merge trucul cu varianta-momeală, ca la abonamentul la revistă?
  pachetul-mediu | Câte pachete să fac și pe care să-l pun la mijloc?
  plusul-afisat | Cum fac să ia clientul varianta mai mare?
  lei-pe-zi | merge să compar prețul cu o cafea?
  taxe-desprinse | Trec transportul separat pe ofertă sau îl includ?
  suta-rotunda | Ce preț să cer când știu că omul o să negocieze?
  scump-si-bun | Reducerea îmi face produsul să pară mai slab?
  fara-bancnote | Merită să-mi iau aparat de card?
  brelocul-din-pachet | Pun și niște stickere în pachet, crește valoarea?
  reducere-in-lei | Regula sutei la reduceri e pe bune?
  trial-abonament | cât de lungă să fie proba ca omul să rămână abonat?
  cod-pentru-cos | Să trimit un cod de reducere celor care au lăsat produsele în coș?
  ecoul-interogarii | Să pun în titlu exact cuvintele pe care le caută omul?
  titluri-vagi | E bine să pun o întrebare în titlu?
  ghicitul-titlurilor | Câte titluri pun într-un anunț Google?
  cernerea-clicurilor | Merge îndemnul „Comandă acum” într-o reclamă?
  treapta-licitata | Reclama noastră e a treia în listă. Ce pierdem?
  brand-licitat | Merită reclamă la căutările cu numele firmei?
  mentiunea-sponsorizat | Mi se propune un loc într-un clasament, fără să scrie că e plătit. Accept?
  retargeting-dinamic | Le arăt produsul la care s-au uitat sau toată colecția?
  reamintire-grabita | Cineva a lăsat o rochie în coș acum o oră. Îi scriu deja?
  personalizare-vizibila | De ce se simt oamenii urmăriți de reclame?
  cincizeci-de-milisecunde | contează ce culori are magazinul meu online?
  latenta-paginii | Grăbesc întâi pagina de plată sau pe cea de produs?
  insigne-sigilii | Magazinul meu e nou și nu mă știe nimeni. Ce pun ca să aibă oamenii încredere?
  newsletter-rar | Pot să trimit zilnic oferte?
  reamintirile | Merită să trimit un mesaj celor care au lăsat produse în coș?
  pus-deoparte | Să scriu „ți-am pus deoparte produsul”?
  prenume-lipit | Încep e-mailul cu numele omului?
  taie-randuri | Cât text pun într-un mail ca să mi se răspundă?
  titlu-simplu | Cum fac un titlu pe care să-l apese oamenii?
  jargon | Pun toate datele tehnice pe pagina produsului?
  ora-trimiterii | Pun „!” la subiectul mailului?
  viteza-raspunsului | Cât am voie să întârzii cu răspunsul la un client?
  eu-nu-noi | Când le scriu clienților, zic „am verificat” sau „am verificat noi, echipa”?
  tu-ori-dvs | Pe pagina magazinului scriu „alege” sau „alegeți”?
  prescurtari | E o problemă dacă scriu clienților „mrc” și „pt”?
  gluma-fara-voce | Am scris ceva la mișto și clientul s-a enervat. De ce?
  plangere-ascultata | Cum liniștesc un client furios?
  replica-publica | Scriu ceva și la recenziile de cinci stele?
  apel-de-multumire | Îmi sun cumpărătorii doar ca să le zic mersi?
  cuvant-cu-gust | Cum descriu mâncarea ca să facă poftă?
  emoji-si-hashtag | Pun multe # la postare?
  cod-nefolosit | Cum aflu dacă e-mailul cu reducere chiar a vândut?
  cifra-indrazneata | Trimit oferta de preț și dispar toți. De ce?
  jumatatea-drumului | clientul îmi cere jumătate din preț, cu cât mă întorc?
  cerere-de-aproape | Cum îi fac pe clienți să-mi lase recenzii?
  cerere-nerostita | Mă tem că o să fiu refuzat dacă cer o favoare.
  presupunerea-defectului | cum îl iau la întrebări pe un furnizor nou?
  urechea-si-argumentul | Ascult ce vrea clientul și tot nu cumpără. Ce fac greșit?
  libertate-rostita | adaug „nu ești obligat să cumperi” la mesaj?
  pretext-gol | Chiar funcționează trucul cu „pentru că”?
  capete-calde | Cum deschid și cum termin o convorbire cu un client supărat?
  apel-recitat | citesc textul de vânzare la telefon sau vorbesc liber?
  trei-secunde | când negociez, e bine să fac o pauză înainte să răspund?
`;

/** La fel, pentru legile despre AI, clipuri și felul în care se cumpără acum. Multe sunt spuse pe jumătate, ca pe telefon. */
export const askedOfNewLaws = `
  eticheta-ai | se supără lumea dacă reclama mea e generată cu AI și o spun?
  efortul-din-spate | mi-au scăzut reacțiile de când marchez clipurile ca AI
  povestea-semnata-ai | povestea brutăriei o scriu eu sau o pun pe ChatGPT?
  ai-cat-omul | are rost să dau bani pe un om care scrie, când am AI?
  discutia-bate-textul | pagina lungă sau un chat unde să mă întrebe?
  convingator-dar-gresit | am cerut AI-ului un text mai tare și a băgat cifre de la el
  faptele-nu-trucurile | ce îl convinge pe unul care e contra, argumente sau vorbe calde?
  asistentul-impinge | robotul de pe site le recomandă ce am eu pe stoc. E în regulă?
  cu-masina-nu-te-certi | de ce nu mă cert cu un robot cum mă cert cu un vânzător?
  lauda-masinii | de fiecare dată când întreb AI-ul zice că e super. Îl cred?
  idei-gemene | cer idei la ChatGPT și toate sună la fel
  om-sau-ai | lumea zice că filmarea mea e AI, deși am filmat cu telefonul
  personaj-virtual | să-mi fac o vedetă pe calculator care să prezinte produsele?
  ai-pe-nevazute | poza de produs făcută cu AI o să meargă în reclamă?
  raspuns-unde-nu-era-nimeni | pun un asistent AI pe magazinul meu online?
  robotul-mormait | cum să fac robotul să nu îi enerveze pe clienți?
  raspunsul-de-deasupra | nu mai primesc vizitatori din Google, de ce?
  pana-ghiceste | toată lumea ghicește finalul clipului meu
  glas-sigur | cum să sune vocea mai hotărâtă în reclamă?
  maini-care-arata | țin mâinile în buzunar când filmez, e o problemă?
  fata-pe-langa | pun pe coperta clipului o mutră speriată?
  stiu-ca-e-live | ce are live-ul în plus față de un clip?
  tonul-schimbat-live | la live-uri lumea comentează mult și cumpără puțin
  clipuri-si-atentie | shorts-urile îi strică atenția băiatului meu?
  clipuri-legate | explic montajul mobilei într-un film lung sau în mai multe scurte?
  suspans-vazut | cum fac oamenii să aibă emoții până la rezultat?
  un-singur-gest | în poza de Instagram am trei oameni care fac trei lucruri diferite, e bine?
  cui-ii-pasa | ce clipuri trimit oamenii pe WhatsApp?
  pretextul-bun | nu am mai vorbit de ani cu o prietenă, cum încep mesajul?
  dorul-de-altadata | poze cu jucării din copilărie în reclamă, merge?
  tu-al-tuturor | în clip zic tu sau oamenii?
  primul-like | postarea fără niciun like, o promovez?
  graba-parelnica | de ce rezolv prostii urgente și las lucrul important?
  pe-hartie-si-pe-bune | am întrebat 50 de oameni și toți au zis că ar lua. Comand marfa?
  nu-stim-sigur | scriu „în 2-5 zile” la livrare?
  armonia-produsului | cum aleg ambalajul?
  departe-si-abstract | tabăra e abia la vară, scriu programul sau visul?
  recenzia-de-weekend | duminica e bine să cer păreri?
  lauda-micsorata | un client ne-a lăudat pe Google. Ce îi scriu înapoi?
  corpul-ca-tema | vând rochii mărimi mari, vorbesc despre acceptare sau despre rochie?
  pretul-pe-bucata | la bax de 6 scriu cât vine una?
  pachet-din-cosuri | ce pun lângă cremă ca să facă un set bun?
  personalitatea-ghicita | pot ținti reclama pe oameni introvertiți?
  povestea-continua | lumea dă clic pe reclama cu povestea Anei și pleacă de pe pagină
  motivul-cerut | pun câmp obligatoriu cu de ce pleacă la dezabonare?
  modestia-marcii | e bine să scriu că suntem numărul 1 în oraș?
  reducerea-luata-cu-mana | aplic reducerea automat sau le dau un cod?
  scumpirea-explicata | din ianuarie cresc tarifele la salon. Cum le zic clientelor?
  calitatea-taiata-pe-ascuns | am schimbat materialul cu unul mai prost, spun?
  mai-intreb-o-data | după ce alege planul lunar îi mai arăt o dată planul anual?
  o-parte-din-bani-fara-retur | returul e mai scump decât produsul, îl las să-l țină?
`;

/** Scrise pe telefon, la repezeală: fără diacritice, cu greșeli și prescurtări, multe fără semnul întrebării. Pentru legile
    noi și pentru vecinele lor vechi. Fiecare își deschide legea prima. */
export const askedOnThePhone = `
  eticheta-ai | dak scriu facut cu ai la postare pierd clienti
  ai-pe-nevazute | pozele de la ai par prea perfecte si nu da nimeni clic
  ai-pe-nevazute | cum fac o imagine ai sa nu se vada ca e ai
  graba-parelnica | mereu fac intai ce are termen desi stiu ca altceva conteaza mai mult
  pana-ghiceste | cand isi dau seama de raspuns ies din clip
  cui-ii-pasa | cum fac un clip pe care sa-l trimita mama la prietenele ei
  povestea-continua | am reclama cu povestea unei cliente, ce pun pe pagina unde ajung?
  raspuns-unde-nu-era-nimeni | seara nu raspund la mesaje si pierd comenzi, bag un chatbot?
  reducerea-luata-cu-mana | cod de reducere sau pret taiat direct?
  scumpirea-explicata | trebuie sa maresc preturile la cursuri cum anunt parintii
  calitatea-taiata-pe-ascuns | pun mai putin unt in cozonac ca s-a scumpit, le zic?
  modestia-marcii | sa ma laud ca sunt cel mai bun mecanic din oras?
  pretul-pe-bucata | la set de 10 pahare arat si pretu pe unu?
  recenzia-de-weekend | in ce zi cer recenzi
  nu-stim-sigur | daca zic ca nu stiu exact cand ajunge coletul isi pierd increderea?
  personaj-virtual | influencer facut cu ai pentru magazinul meu, e ok?
  fata-pe-langa | ajuta o fata socata pe thumbnail?
  glas-sigur | vocea mea suna nesigura in clip, ce schimb
  clipuri-si-atentie | e adevarat ca tiktok iti strica atentia
  primul-like | reclama nu are nici un like, cer prietenilor sa dea?
  raspunsul-de-deasupra | de cand cu raspunsurile alea ai de la google nu mai intra nimeni pe blog
  om-sau-ai | cum imi dau seama daca un filmulet e facut cu ai
  lauda-masinii | chatgpt zice ca reclama mea e geniala, ma iau dupa el?
  idei-gemene | toate textele de la ai suna a fel
  convingator-dar-gresit | ai-ul a pus in text un procent pe care nu i l-am dat eu
  motivul-cerut | sa oblig omul sa zica de ce vrea sa se dezaboneze?
  stiu-ca-e-live | merita sa fac live in loc de clip?
  pretextul-bun | vreau sa ii scriu unui prieten vechi dar nu stiu cum
  suta-rotunda | ce pret pun pe olx daca stiu ca se negociaza
  viteza-raspunsului | cat de repede trebuie sa raspund la un mesaj
  retur-usor | sa le dau 30 de zile de retur?
  termen-limita | merge oferta valabila doar azi?
  reamintirile | trimit mail la cei care au uitat produse in cos?
  minus-recunoscut | sa spun si ce nu e bun la produsul meu?
  ancorare | arat intai pretul mare si apoi pe cel mic?
  emotie-raspandire | ce fel de clipuri se dau mai departe, alea care te enerveaza?
  cele-mai-cerute | pun o lista cu cele mai vandute?
  ghicitul-titlurilor | care titlu din doua e mai bun, il aleg eu?
  frictiune | multi renunta la plata, formularul e prea lung?
  eticheta-ai | trebuie sa zic ca reclama e facuta cu ai? o sa se uite urat la mine?
  efortul-din-spate | cum scriu la un clip facut cu ai ca sa se vada ca am muncit si eu
  povestea-semnata-ai | cititorii simt daca povestea e scrisa de chatgpt?
  faptele-nu-trucurile | mai bine pun cifre in reclama decat vorbe frumoase?
  cu-masina-nu-te-certi | lumea are mai multa incredere in robot decat in vanzator?
  robotul-mormait | clientii se enerveaza ca le raspunde robotul, il scot?
  clipuri-legate | mai bine un film de 10 min sau 10 clipuri scurte ca sa invete lumea ceva
  suspans-vazut | cum tin lumea cu sufletul la gura in clip
  un-singur-gest | cate lucruri sa se intample intr-o poza de reclama
  dorul-de-altadata | reclama cu bunica si cozonac, prinde?
  pe-hartie-si-pe-bune | rudele zic ca ar cumpara tortul meu, sa ma bazez pe asta?
  armonia-produsului | ce ambalaj aleg la lumanari, simplu sau aratos?
  corpul-ca-tema | merge o reclama cu iubeste-te asa cum esti la lenjerie
  pachet-din-cosuri | ce produse bag in acelasi set cadou
  personalitatea-ghicita | se poate face reclama dupa personalitatea omului
  mai-intreb-o-data | dupa ce a ales omul il mai intreb daca nu vrea varianta mai mare
  tonul-schimbat-live | cand fac live de vanzare e bine sa spun si glume si chestii triste
  reducerea-luata-cu-mana | sa puna omul un cod la plata ca sa ia reducerea sau i-o dau din prima
  scumpirea-explicata | s-a scumpit faina, cum le spun clientilor ca painea costa mai mult
  pana-ghiceste | la ce secunda dezvalui raspunsul ca sa nu plece
  cui-ii-pasa | de ce nu da nimeni share la clipurile mele
  povestea-continua | reclama are clicuri bune da pagina nu vinde
  raspunsul-de-deasupra | mai are rost sa scriu articole pe site daca google raspunde singur?
  stiu-ca-e-live | sa scriu ca e live daca e inregistrat?
  calitatea-taiata-pe-ascuns | am facut pizza mai mica la acelasi pret, zic ceva?
  lei-pe-zi | scriu ca abonamentul costa cat o cafea pe zi?
  pret-taiat | pun pretul vechi taiat langa cel nou?
  primele-recenzii | cum fac rost de primele pareri la un produs nou
  newsletter-rar | cat de des trimit mail la clienti
  nota-si-numarul | mai bine 4,7 cu multe recenzii sau 5 cu trei?
  scarcitate | scriu ca mai sunt doar 3 bucati?
  clicuri-amagitoare | am multe clicuri si nici o vanzare
  trial-abonament | cate zile gratis sa dau la aplicatie
  cod-pentru-cos | dau reducere celor care nu au terminat comanda?
`;

/** Pentru legile despre nume, magazin, filmare și oameni: câte o întrebare de la fiecare, trasă la sorți și scoasă dintre
    modele, ca proba să fie pe una nemaiauzită. */
export const askedOfLatestLaws = `
  deviza-memorabila | Ce scriu pe mașina firmei ca să rămână în capul oamenilor?
  grafie-stalcita | Numele meu de familie se scrie ciudat și l-am pus pe produs. Pierd clienți?
  denumire-graitoare | Cum îmi numesc magazinul?
  pronuntie-lesnicioasa | Contul meu de vânzător are cifre și litere la întâmplare. Îl schimb?
  ingredient-impronuntabil | sa scot denumirile complicate din lista de pe pagina produsului?
  vocale-sugestive | Agenția îmi zice că vocala o face produsul să pară mai solid. E adevărat?
  cifra-de-model | de ce cumpara lumea modelul 500 si nu 300 daca-s aproape la fel
  eponimie | merge mai bine o afacere care poarta numele proprietarului?
  rima-si-adevarul | Pun rimă în reclamă?
  recunostinta-comerciala | Tot scriu „ne cerem scuze” în mesaje. Există ceva mai bun?
  ezitare-sonora | O pauză înainte de preț ajută sau pare că ezit?
  accentul-vorbitorului | Angajez pe cineva la telefon care vorbește bine româna, dar se aude că e străin. Pierd clienți?
  litere-caligrafiate | scris cursiv pe borcane, ajuta la vanzare?
  verzale-lungi | Pun titlul cu caps?
  intaietatea-meniului | Pe site am opt servicii unul sub altul. Pe care îl urc sus?
  eticheta-savuroasa | cum botez o salata ca sa se vanda?
  laborator-retras | Cum aflu dacă un studiu a fost retras?
  pragul-livrarii | merita sa dau livrare gratis?
  obol-atasat | merita sa leg produsul de o cauza buna?
  sirul-descurajant | Coada merge repede, dar tot renunță oamenii. De ce?
  asteptare-anuntata | cum tin omul pe fir pana ii vine randul?
  parfum-ambiental | ce miros pun in magazin?
  obarsia-marfii | Pot scrie că e românesc dacă doar îl împachetez aici?
  pipaitul-marfii | E adevărat că, dacă îi pui omului produsul în mână, îl cumpără?
  ambalaj-translucid | Cât de mare să fie fereastra de pe cutie?
  etape-fotografiate | Pentru o renovare fac clip cu etapele sau doar cu finalul?
  degustare-la-raft | cum fac o degustare care aduce bani, nu doar mancaciosi
  moneda-nescrisa | De ce au unele restaurante prețuri fără nicio monedă?
  microfon-de-tinichea | vocea mea sună metalic în filmare, e grav?
  taietura-pe-miscare | cum ascund o taietura in film
  ochiul-la-mijloc | cât aștept până apare textul pe ecran?
  salt-intre-cadre | la un clip de vânzare pun multe cadre diferite sau puține?
  sigla-pe-rand | cât timp ține un logo pe ecran?
  filmat-de-sus | daca ma filmez de jos par mai puternic?
  obraz-de-aproape | dacă stau foarte aproape de cameră și mă uit fix, sperii oamenii?
  din-ochii-lui | prind telefonul pe piept când lucrez?
  ochi-in-obiectiv | unde ma uit cand ma filmez vorbind
  pauza-la-capat-de-scena | fac o pauză între pași la un clip de „cum se face”?
  sunetul-lucrului | clip lent cu mâini și zgomote mici, vinde?
  desen-pe-loc | plimb cursorul pe planșă când explic, ajută?
  glas-ingrosat | e adevărat că oamenii cu voce joasă par mai pricepuți?
  prea-multi-urmaritori | Cum împart bugetul între mai mulți creatori?
  vorbe-aprinse | Cum să vorbească o vedetă despre produsul meu ca să fie crezută?
  costul-etichetei | scade increderea daca spui ca ai fost platit
  recenzie-ceruta-devreme | Trimit rugămintea de recenzie chiar în ziua în care ajunge coletul?
  recenzie-ceruta-tuturor | De ce am numai note de cinci și de unu?
  recenzie-rasplatita | Cum îi fac să scrie recenzii mai lungi?
  recenzii-cumparate | Cumpăr recenzii?
  recenzie-cu-poza | Ajută pozele de la clienți?
  cearta-din-comentarii | Se supără lumea dacă află că am șters o critică?
  focul-din-comentarii | s-au strans o suta de comentarii rele la postare ce raspund
  gluma-la-atac | Brandurile obraznice pe internet chiar câștigă ceva?
  ce-e-la-vedere | produsul meu e banal cum fac sa se vorbeasca despre el
  lauda-concurentului | Ce zic când cineva mă compară cu alt magazin?
  tema-fierbinte | Fac sondaj sau întreb în comentarii când tema e delicată?
  grupul-clientilor | Fac grup de Facebook pentru magazin?
  urmaritori-cu-premiu | ce premiu dau la concurs ca sa vina clienti adevarati`;

/** Câte o întrebare pentru fiecare lege, scrisă de cineva care a văzut doar legea, nu și întrebările-model. Aici se vede cinstit
    cât de des găsește Nous legea bună când omul întreabă cu vorbele lui. Nu se mută la modele. */
export const askedForEveryLaw = `
  sisteme-duale | Iau hotărâri pe loc, din prima impresie, și abia a doua zi îmi dau seama că am greșit. Cum fac să mă opresc și să judec la rece lucrurile importante?
  salienta | de ce imi ramane in cap fix ce m-a speriat si restul zilei nu mi-l mai amintesc
  rpe | Prima dată când le-am dat clienților o prăjitură din partea casei au fost încântați, acum o iau ca pe ceva normal. De ce nu-i mai bucură?
  sine-narativ | Mi-am tot spus de mic că sunt un om leneș și chiar așa mă port. Pot să ajung să mă văd altfel?
  obicei | vreau sa ma apuc de facut miscare in fiecare dimineata dar ma las dupa o saptamana, cum fac sa intre in rutina
  aversiune-pierdere | Le propun clienților vechi un abonament mai bun la aceiași bani și tot se agață de cel pe care îl au. Le e frică să renunțe la el.
  disponibilitate | dupa ce am vazut la stiri un accident de avion mi-e frica sa zbor desi cu masina merg zilnic, de ce
  atasament | Când ne certăm, eu vreau să vorbim imediat, iar el se închide și pleacă. De ce reacționăm așa diferit când ne e greu?
  atribuire | Când întârzie angajatul zic că e nepăsător, când întârzii eu zic că a fost trafic. De ce judec așa?
  identitate-sociala | cei din atelier si cei de la birou tin fiecare cu ai lor si se vorbesc de rau, cum ii fac sa traga impreuna
  praguri | Toți vecinii zic că ar veni la curățenia din parc, dar fiecare așteaptă să vadă întâi câți se duc. Cum pornesc treaba?
  spirala-tacerii | La ședință întreb dacă are cineva altă părere și tac toți. Pe urmă aflu pe la colțuri că jumătate nu erau de acord, dar credeau că sunt singuri și n-au îndrăznit.
  ignoranta-pluralista | la noi la birou toata lumea sta peste program si am impresia ca de fapt niciunul nu crede ca e normal, dar fiecare zice ca ceilalti asa vor
  inoculare | Cum îmi pregătesc copilul să nu-și schimbe părerea despre fumat la primul prieten care vine cu argumente?
  frictiune | la mine pe site trebuie sa-si faca cont, sa confirme mailul si abia apoi comanda. pierd oameni din cauza asta?
  scarcitate | Mai am patru bucăți dintr-o geantă. E bine să scriu „ultimele bucăți” sau par că mint ca să-i grăbesc?
  deturnare-amigdala | Am dat mai departe la nervi o postare care m-a scos din sărite și era falsă. De ce nu mai gândesc limpede când mă enervez?
  modelul-fogg | Clientele îmi zic că vor să se programeze din nou, dar uită. Ce le-ar face să o facă chiar atunci, pe loc?
  incertitudine-mesaj | mi-a dat seen de ieri si nu zice nimic, de ce ma macina mai tare decat daca nu l-ar fi citit
  ruta-periferica | Oamenii care nu se pricep la centrale nu ascultă ce le explic, se uită doar cine sunt și câți au mai cumpărat. Mai are rost să le dau argumente?
  heuristica-afect | Fratele meu e îndrăgostit de motociclete și zice că nu sunt deloc periculoase. De ce nu mai vede riscul când îi place ceva?
  verificare-siguranta | verific de cinci ori daca am inchis gazul si ma linistesc doar cateva minute, cum scap de asta
  dismorfie-filtru | Fata mea nu mai vrea să se pozeze fără filtre, zice că e urâtă în realitate.
  camera-ecou | E adevărat că pe rețele vedem numai păreri ca ale noastre și trăim fiecare închis în bula lui?
  scroll-infinit | intru pe telefon cinci minute si ma trezesc dupa doua ore, de ce nu gasesc niciodata un loc unde sa ma opresc
  dezinhibitie | De ce scriu oamenii pe internet răutăți pe care nu mi le-ar zice niciodată în față?
  contagiune-experiment | daca vad toata ziua numai postari triste ma intristez si eu de la ele?
  dependenta-dezbatere | Băiatul meu stă câte cinci ore pe jocuri, dar la școală merge bine și are prieteni. E dependent sau doar îi place mult?
  aparare-feed | Mi-am promis de zece ori că stau mai puțin pe telefon și nu mă țin de cuvânt. Ce setări schimb ca să nu mai depind de voință?
  protocol-brady | de ce postarile politice cu cuvinte gen rusine si tradatori sunt distribuite mai mult decat alea spuse calm
  protocol-asch | Dacă toți ceilalți dau un răspuns vădit greșit, chiar ajung oamenii să zică și ei la fel, deși văd bine că nu e așa?
  protocol-asian | Medicul a zis că 90 din 100 scapă și am fost liniștiți, altul a zis că 10 din 100 mor și ne-am speriat. E același lucru, de ce am hotărât altfel?
  protocol-libet | e adevarat ca creierul hotaraste inainte sa stim noi si ca de fapt nu avem liber arbitru?
  protocol-numeracy | I-am arătat cumnatului statistici clare despre partidul lui și le-a întors tot în favoarea lui, deși e inginer și se pricepe la numere.
  protocol-wason | Sunt convins că am găsit de ce scad vânzările și văd peste tot dovezi că am dreptate. Cum verific dacă nu cumva mă înșel?
  protocol-centola | barfele se duc in tot satul intr-o zi dar cand vreau sa-i conving sa se apuce de compost nu se ia unul dupa altul, de ce
  gol-curiozitate | Pentru o reclamă plătită la detergentul meu, scriu „nu o să ghicești ce scoate pata” sau zic direct ce vând?
  efect-adormit | Dacă spun în film o afirmație îndoielnică și abia la final, pe generic, precizez că sursa nu e sigură, mai ține lumea minte precizarea peste o lună?
  protocol-backfire | are rost sa-i corectez pe cei care cred o minciuna sau ii fac sa creada si mai tare in ea?
  protocol-loftus | Fac interviuri cu martori pentru un documentar. Dacă întreb „cât de tare s-au izbit mașinile”, le pot schimba amintirea?
  protocol-fmri | Am citit că toate studiile cu scanări ale creierului sunt false. Mai pot cita vreunul într-un clip?
  protocol-dunning | e adevarat ca aia care se pricep cel mai putin se cred cei mai buni?
  protocol-prosop | Vreau să pun în baie, la pensiune, un bilet ca oaspeții să nu ceară zilnic prosoape curate. Scriu că majoritatea le păstrează sau că ajută natura?
  protocol-halo | La interviu mi-a plăcut mult o fată, era caldă și zâmbitoare, și i-am dat note mari la toate. Mă tem că m-am lăsat păcălit de prima impresie.
  protocol-pygmalion | daca invatatoarea crede despre un copil ca e destept, chiar ajunge el mai inteligent?
  protocol-sherif | Când estimăm în echipă cât durează o lucrare, după zece minute de vorbă zicem toți cam același număr, deși nimeni nu știe de fapt. Cum aflu ce credea fiecare?
  protocol-schachter | Se poate să iau bătăile inimii de la cafea drept furie pe cineva? Am auzit că emoția depinde de ce crezi că ți se întâmplă în corp.
  creier-politic | tata nu accepta nimic rau despre politicianul lui, oricate dovezi ii aduc. cum vorbesc cu el fara sa ne certam
  unitate | Sunt din același sat cu mulți dintre clienți. E bine să le spun că sunt de-al lor sau pare că profit?
  prebunking | Dacă le arăt bunicilor dinainte cum arată un truc de știre falsă, îl vor recunoaște când dau peste el pe Facebook?
  psihologia-multimilor | de ce oameni cumsecade ajung sa sparga geamuri cand sunt in gloata, isi pierd mintea in multime?
  emotii-construite | Ne naștem cu frica și tristețea gata făcute în creier sau le învățăm pe parcurs?
  rationament-motivat | Îmi doream mult localul ăla și am căutat numai motive ca să-l iau, pe cele contra le-am tot scuzat. Cum mă feresc data viitoare?
  munzenberg | cum imi dau seama ca mai multe asociatii care par independente sunt de fapt platite de acelasi om si spun acelasi lucru
  schein | Sora mea a intrat într-un grup care îi spune cu cine să vorbească și o pedepsește cu tăcerea dacă nu ascultă. Chiar se poate spăla creierul cuiva?
  usa-in-usa | Dacă îi fac întâi să accepte ceva mărunt, de exemplu un chestionar, o să zică mai ușor da și la donația mare?
  apel-frica | vand detectoare de fum, e ok sa arat in reclama o casa arsa sau ii sperii degeaba
  polarizare-grup | Ne-am strâns numai părinți supărați pe școală și la final eram toți mult mai porniți decât la început. De ce se întâmplă asta?
  adancime-explicativa | Credeam că știu cum funcționează frâna, până m-a pus un client să-i explic și m-am blocat.
  restorff | am o lista cu zece servicii care arata toate la fel, cum fac sa ramana unul in mintea omului
  pozitie-seriala | Am șapte lucruri de spus la o prezentare. Pe care le zic primele și pe care ultimele, ca să fie ținute minte?
  fluenta-adevar | Textul gri deschis pe fundal alb arată elegant, dar se vede greu. Pare mai puțin adevărat ce scriu acolo?
  valoare-impartire | ce se intampla in creier cand hotarasti sa trimiti un articol unui prieten?
  dar-asa-ca | Când povestesc, leg totul cu „și apoi, și apoi” și sună ca o listă. Ce cuvinte de legătură pun între propoziții ca să se înțeleagă mai bine?
  protocol-contact | Dacă îi pun pe copiii romi și români să lucreze împreună, scad prejudecățile dintre ei sau degeaba?
  protocol-flow | cand lucrez la o piesa grea de lemn uit de timp si ma simt mai bine decat in concediu, e normal?
  protocol-albert | Copilul s-a speriat de o bubuitură când mângâia un câine și acum plânge la orice animal cu blană. Se poate învăța frica așa?
  marime-si-centru | Unde pun produsul în poza de reclamă ca să se uite lumea la el, și cât de mare să fie?
  emotie-din-produs | am facut o reclama emotionanta cu un bunic si nepotul, toti au distribuit-o dar nimeni n-a tinut minte ca vand miere. unde am gresit
  saturatia-reclamei | Rulez aceeași reclamă de două luni și parcă nu mai merge. De câte ori poate să o vadă un om până se plictisește de ea?
  gluma-si-produsul | Clipul meu cu bancuri despre instalatori a făcut lumea să râdă, dar nu m-a sunat nimeni. Să renunț la umor în reclame?
  cifra-din-stanga | pun 100 de lei sau 99 la tuns?
  primele-recenzii | Tocmai am deschis magazinul online și nu am nicio părere de la clienți la produse. De câte am nevoie ca să conteze?
  cele-mai-cerute | Clienții stau minute în șir cu meniul în mână și nu știu ce să ia. Ar ajuta să scriu care feluri se comandă cel mai des?
  minus-recunoscut | daca spun pe pagina ca rucsacul nu e impermeabil pierd vanzari sau ma cred oamenii mai mult
  castigatori-intamplatori | Am testat două pagini și una a ieșit mai bună. Pot să mă bazez pe rezultat sau a fost doar noroc?
  clicuri-amagitoare | O reclamă de-a mea strânge o grămadă de apăsări și aproape nicio comandă, iar alta, cu puține, vinde. Pe care bag banii?
  sortare-algoritmica | am pus doua reclame una contra alteia pe facebook si a castigat a doua. inseamna ca mesajul ala e mai bun sau a aratat-o altor oameni
  pachetul-mediu | Am pachet foto mic și pachet mare. Dacă adaug încă unul, și mai scump, o să ia lumea mai des ce vreau eu să vând?
  taxe-desprinse | În deviz scriu manopera, piesele și deplasarea separat sau dau o singură sumă?
  brelocul-din-pachet | vand un set de cosmetice bune si am bagat in el si un burete ieftin sa para mai mult. acum zic oamenii ca e scump
  cod-pentru-cos | Celor care au lăsat produsele în coș le dau 10% reducere sau îi învăț să aștepte mereu oferta?
  ghicitul-titlurilor | Scriu de zece ani și tot nu nimeresc care titlu o să prindă. Există cineva care chiar poate să-și dea seama dinainte?
  brand-licitat | platesc reclama pe google cand ma cauta lumea fix pe numele firmei, dar oricum ies primul. arunc banii?
  reamintire-grabita | La cât timp după ce a plecat omul fără să termine comanda îi scriu? Eu trimit acum mailul după 30 de minute.
  latenta-paginii | Site-ul meu se mișcă greu, mai ales când ajunge omul să plătească. Cât pierd din cauza asta?
  reamintirile | imi lipsesc de la programari cam 2 din 10 paciente, ajuta daca le dau sms inainte?
  taie-randuri | Trimit clienților un mail lung, cu tot ce trebuie să știe, și aproape nimeni nu-mi răspunde. Să-l scurtez?
  ora-trimiterii | in ce zi si la ce ora e mai bine sa trimit newsletterul
  tu-ori-dvs | Am un cabinet de contabilitate și nu știu cum să mă adresez pe site: „te ajutăm” sau „vă ajutăm”?
  plangere-ascultata | O clientă nervoasă mi-a scris public că i-am stricat rochia. Cu ce încep răspunsul, ca să se mai liniștească?
  cuvant-cu-gust | cum descriu placinta in postare ca sa le lase gura apa, ca „delicioasa” scrie toata lumea
  cifra-indrazneata | La negociere cer din start mult mai mult decât vreau sau risc să plece omul de la masă?
  cerere-de-aproape | Am scris pe mail la zece cunoscuți să mă ajute la un târg și n-a zis nimeni da. Era mai bine să mă duc la ei?
  urechea-si-argumentul | am un client care nu crede in pompe de caldura. daca il las sa vorbeasca si il ascult cu rabdare, se razgandeste?
  capete-calde | Când sună un client cu o problemă, în ce moment al convorbirii să fiu mai prietenos și când să trec la treabă?
  cupon-reparator | Am livrat tortul cu o oră mai târziu și mi-am cerut scuze. E destul sau îi dau și o reducere data viitoare?
  culise-operationale | clientii cred ca repar un ceas in cinci minute si nu pretuiesc munca. sa le arat ce fac in atelier pas cu pas?
  fidelizare-supraestimata | Merită să fac card cu ștampile, a zecea cafea gratis? Cei care îl iau vin oricum mai des.
  rasplatire-cedata | Vreau ca elevii mei de la engleză să-și aducă prietenii. Reducerea o dau celui care recomandă sau celui nou?
  marcaj-artizanal | cosmeticele mele sunt lucrate manual acasa, are rost sa scriu asta pe eticheta de cadou?
  multiplicatorul-tarp | E adevărat că un client nou te costă de cinci ori mai mult decât să-l ții pe cel vechi?
  pestisorul-auriu | am auzit ca oamenii mai sunt atenti doar 8 secunde, deci filmele mele de 15 minute n-au nicio sansa?
  ghicitul-prealabil | La lecțiile mele filmate, elevii uită repede ce le spun. Ajută să-i pun să încerce un răspuns înainte să-l dau eu?
  semnalizare-vizuala | Filmez cum se schimbă un filtru și oamenii îmi scriu că nu văd despre ce piesă vorbesc. Pun săgeți sau colorez piesa?
  etalon-familiar | scriu ca rezervorul are 300 de litri si nimeni nu pricepe cat inseamna, cum le explic
  procente-din-neant | Un designer mi-a zis că 90% din decizia de cumpărare ține de culoare și că trebuie să-mi refac tot. Chiar așa e?
  font-chinuit | E adevărat că dacă scriu cu litere mai greu de descifrat, lumea citește mai atent și ține minte mai bine?
  vitrina-aerisita | am bijuterii in vitrina, le inghesui pe toate sau las spatiu intre ele
  coloana-sonora | Am pus o melodie sumbră peste un interviu cu primarul și acum pare vinovat, deși n-a zis nimic grav. E cinstit așa?
  viteza-naratiei | daca maresc viteza vocii la tutorial la 1.5 mai inteleg oamenii ce zic?
  cadru-vertical | Filmez reclama cu telefonul în picioare sau culcat?
  pe-hartie-si-pe-bune | Am întrebat 40 de cunoscuți dacă ar cumpăra dulceața mea și 35 au zis da. Când am scos-o la vânzare, au luat-o trei.
  departe-si-abstract | vand vacante pentru vara viitoare. acum le vorbesc de vis si abia aproape de plecare le dau detaliile, asa am citit intr-o carte, e corect?
  corpul-ca-tema | Vând rochii și vreau o campanie cu mesajul „ești frumoasă așa cum ești”. Le face pe femei să se simtă mai bine și să cumpere?
  personalitatea-ghicita | Mi-a propus cineva reclame făcute separat pentru timizi și pentru sociabili, după ce dau ei like. Merită banii?
  modestia-marcii | scriu pe site ca suntem cei mai buni tamplari din judet sau mai bine nu ma laud
  calitatea-taiata-pe-ascuns | S-a scumpit untul. Pun margarină în cozonac fără să zic nimic, îl fac mai mic sau urc prețul?
  pana-ghiceste | Fac clipuri în care restaurez obiecte vechi și lumea pleacă imediat ce își dă seama ce e. Cum îi țin până la capăt?
  fata-pe-langa | toti isi pun pe coperta la video o mutra socata cu gura cascata, chiar atrage privirea?
  clipuri-si-atentie | E adevărat că TikTok le strică copiilor capacitatea de concentrare?
  un-singur-gest | Am pozat pentru Instagram toată echipa: unul frământă, altul coace, altul servește. A ieșit aglomerat și a luat puține inimioare.
  dorul-de-altadata | fac gem dupa reteta bunicii, ce arat in reclama ca sa le aduca aminte de copilarie, borcanul vechi sau familia la masa
  eticheta-ai | Dacă trec sub poză că e generată cu inteligența artificială, o să fugă clienții de reclama mea?
  ai-cat-omul | Textele de vânzare le scriu eu sau le las pe ChatGPT? Care conving mai bine?
  faptele-nu-trucurile | ce il face pe om sa-si schimbe parerea cand vorbesc cu el, date concrete sau vorbe mestesugite?
  lauda-masinii | I-am arătat lui ChatGPT planul meu de afaceri și mi-a zis că e genial. Pot să am încredere sau îmi cântă în strună?
  personaj-virtual | Vreau să fac un influencer inventat, cu AI, care să prezinte cremele mele, ca să nu plătesc un om. O să-l creadă lumea?
  robotul-mormait | am pus un chatbot pe site si lumea se plange ca vrea sa vorbeasca cu cineva real, il scot?
  grafie-stalcita | Vreau să-mi botez cafeneaua „Kafea” cu K, ca să iasă în evidență. E o idee bună?
  ingredient-impronuntabil | clientele se sperie de denumirile chimice de pe eticheta sapunului, zic ca daca nu le pot citi sunt nocive
  eponimie | Îmi deschid atelier de croitorie. Îi pun numele meu sau unul inventat?
  ezitare-sonora | Când mă filmez zic „ăăă” la fiecare două vorbe. Le tai pe toate la montaj sau par natural așa?
  verzale-lungi | scriu titlul de pe afis cu litere mari de tot sau normal
  laborator-retras | E adevărat că nu e bine să mergi flămând la cumpărături? Voiam să fac un clip și am auzit că studiul a fost anulat.
  sirul-descurajant | Sâmbăta se face rând până la ușă la brutărie și unii se uită, văd câtă lume e și pleacă, deși merge repede.
  obarsia-marfii | tricourile mele sunt cusute in romania dar costa dublu fata de cele din china, o sa plateasca lumea diferenta pt asta?
  etape-fotografiate | Recondiționez canapele și pun poza cu cum era și cum a ieșit, dar unii zic că e trucată. Cum îi fac să mă creadă?
  microfon-de-tinichea | Clipurile mele se aud ca dintr-o cutie, dar se înțelege ce spun. Contează sau dau banii pe o cameră mai bună?
  salt-intre-cadre | in clipul de prezentare trec repede de la mine la produs, apoi la bucatarie si iar la mine. e prea mult pt vanzari?
  obraz-de-aproape | La documentar, când plânge femeia, mă apropii cu camera de fața ei sau rămân mai departe?
  pauza-la-capat-de-scena | Unde bag sponsorul într-un video de 25 de minute, ca să nu se enerveze lumea?
  glas-ingrosat | am vocea subtire, daca o fac mai groasa din program o sa am mai multa credibilitate?
  costul-etichetei | Am primit bani de la o firmă ca să-i arăt crema. Dacă scriu că e publicitate, îmi scad like-urile și vânzările?
  recenzie-rasplatita | Dacă le ofer clienților o cafea gratis ca să-mi lase o părere, o să scrie numai de bine?
  cearta-din-comentarii | sub reclama mea se injura lumea si vad ca are mai multe click-uri asa, las comentariile sau le ascund?
  ce-e-la-vedere | La lansare a vorbit tot orașul despre înghețata noastră neagră, după o lună n-a mai pomenit-o nimeni. Cum fac să rămân în gura lumii?
  grupul-clientilor | Vreau să fac un grup de Facebook cu cumpărătoarele mele de fire de tricotat. O să cumpere mai mult dacă sunt acolo?
  protocol-spatiare | am examen peste doua luni, invat totul odata sau repet din cand in cand, si la cate zile?
  protocol-conservare | Am turnat sucul dintr-un pahar lat într-unul înalt și fetița de cinci ani zice că acum e mai mult. La ce vârstă înțeleg că e la fel?
  control-executiv | Știu foarte bine ce am de făcut dimineața, dar mereu ajung să fac altceva, mai comod. Cum mă țin de ce mi-am propus?
  memorie-context | imi propun sa sun un client si uit pana seara, cum fac sa mi aduc aminte la momentul potrivit
  wanting-liking | Stau ore întregi cu degetul pe ecran seara și nici măcar nu-mi face plăcere. De ce tot vreau?
  predictie | e adevarat ca vedem ce ne asteptam sa vedem si nu ce e de fapt in fata noastra
  prospect | De ce mă supăr mai tare când pierd 100 de lei decât mă bucur când câștig 100?
  ancorare | Când îi spun clientului prețul, să încep cu varianta cea mai scumpă sau cu cea ieftină?
  disonanta | Am dat o grămadă de bani pe un utilaj prost și mă trezesc că îi conving pe toți că e bun. De ce nu pot să recunosc că am greșit?
  memorie-falsa | eu si sotia ne amintim complet diferit aceeasi discutie si amandoi suntem siguri, cum e posibil
  conformitate | La ședință toți au zis că e bine și am zis și eu la fel, deși vedeam clar că e greșit. De ce fac asta?
  gandire-grup | Suntem o echipă foarte unită, dar nimeni nu mai critică niciun plan și am luat câteva decizii proaste la rând. Cum îi fac să spună ce nu merge?
  contagiune | cand vin eu nervos la salon toata echipa devine nervoasa in 5 minute, chiar daca nu zic nimic
  ratiune-identitara | De ce oameni deștepți și cu școală nu se lasă convinși de date când vorbim de politică?
  cascada-informationala | Întreb echipa pe rând ce părere are și după ce vorbesc primii doi, restul zic la fel. Cum aflu ce crede fiecare de fapt?
  arhitectura-alegerii | pe formularul de comanda sa las o marime deja bifata sau sa aleaga omul singur
  norme-dovada | Ajută la ceva dacă scriu în meniu care sunt cele mai cerute feluri de la noi?
  consistenta | daca omul a zis da la ceva mic, e mai usor sa zica da si la ceva mai mare dupa?
  conditionare-operanta | Să-i dau copilului o recompensă de fiecare dată când își face temele sau doar din când în când?
  zeigarnik | bulina aia rosie cu notificari necitite ma scoate din minti pana o deschid, de ce are asa putere asupra mea
  plictiseala | Fiul meu cere tableta imediat ce n-are ce face, în mașină, la masă, peste tot. Să-l las să stea fără nimic?
  adevar-iluzoriu | Dacă spun același lucru despre produsul meu în fiecare postare, ajunge lumea să mă creadă mai mult?
  dezvoltare-adolescent | fata mea de 14 ani nu mai asculta de noi, conteaza doar ce zic prietenele ei. e normal?
  sociometru | Când o poză de-a mea strânge puține inimioare mă simt efectiv mai puțin bună ca om. De ce mă afectează așa?
  fomo | nu pot sa ies din grupuri ca mi e frica sa nu pierd ceva important
  meniu-algoritmic | Chiar aleg eu ce văd pe telefon sau aleg doar din ce mi se pune în față?
  streak | Am 200 de zile la rând pe o aplicație de engleză și intru doar ca să nu pierd numărătoarea, nu mai învăț nimic.
  parasocial | Mă uit de ani de zile la o vloggeriță și simt că mi-e prietenă, deși habar n-are că exist. E în regulă?
  phubbing | sotul sta cu ochii in telefon cand ii vorbesc si ma simt ca si cum n as exista
  goodhart | I-am pus pe băieții de la service să fie plătiți după câte mașini fac pe zi și acum lucrează de mântuială. Ce am greșit?
  protocol-sm | exista oameni care nu simt deloc frica? am auzit de o femeie care nu se speria de nimic
  protocol-orben | Chiar îi face telefonul pe adolescenți nefericiți sau exagerăm noi, părinții?
  protocol-milgram | e adevarat ca doi din trei oameni ar electrocuta un strain daca le ordona cineva in halat
  protocol-ego | E adevărat că voința e ca o baterie și până seara se consumă?
  protocol-mituri | e adevarat ca folosim doar 10% din creier?
  protocol-fals | De ce se împrăștie o minciună pe net mult mai repede decât dezmințirea?
  protocol-rpe | Dopamina e hormonul plăcerii, nu? Asta am auzit în toate clipurile.
  amplificare-vizuala | daca pun in clip o fata speriata langa o cifra, mai vede cineva cifra?
  aproape-ratat | Mi-a lipsit un singur simbol la păcănele și parcă mi-a venit și mai tare să bag bani. De ce?
  inca-unul | zic ca ma mai uit la un singur clip si ma trezesc la 2 noaptea, exista vreo cifra cat stau oamenii asa?
  protocol-burger | Azi oamenii ar mai asculta orbește de un ordin să facă rău cuiva sau asta era doar pe vremuri, prin anii '60?
  protocol-drm | Jur că era și pâine pe lista de cumpărături, dar m-am uitat și nu scria nicăieri. Cum să-mi amintesc un cuvânt care n-a fost acolo?
  protocol-fluenta | vreau sa demontez un zvon despre firma mea, e ok sa il repet in titlu si sa scriu ca e fals?
  protocol-schiller | Am citit că o frică se poate șterge dacă îți amintești de ea și în câteva minute vezi că nu pățești nimic. Chiar merge?
  protocol-facebook | daca imi inchid contul de facebook o luna o sa ma simt mai bine?
  protocol-marshmallow | Băiatul meu de 4 ani nu are răbdare deloc, vrea dulcele pe loc. Înseamnă că o să meargă prost la școală?
  protocol-neajutorare | Am un angajat care nici nu mai încearcă, zice că oricum nu se schimbă nimic orice ar face. Cum îl scot din starea asta?
  protocol-aronson | sa fac greu de intrat in clubul nostru ca sa tina oamenii mai mult la el?
  protocol-mindset | La școală ni s-a spus că dacă îi repet copilului că poate deveni mai deștept îi cresc notele. E așa?
  reciprocitate | Un client mi-a adus o sticlă de vin din senin și acum mă simt obligat să-i fac ceva reducere. De ce?
  presuasiune | se poate sa strecor un cuvant sau o poza inainte de oferta ca sa l fac pe client sa zica da fara sa si dea seama?
  mobilizare-fata | Candidez la primărie în comună și am bani puțini. Bat din poartă în poartă sau pun afișe pe stâlpi?
  principii-cialdini | Care sunt trucurile clasice prin care cineva te face să spui da când ești grăbit?
  model-euristic | cum ii conving pe cei carora nu prea le pasa de subiect, le dau argumente sau e destul sa vorbeasca un expert
  goebbels | Cum au reușit naziștii să prostească un popor întreg prin radio și ziare?
  cambridge-analytica | e adevarat ca o firma a manipulat alegerile cu datele luate din like urile oamenilor?
  ellul | Poate să fie propagandă și când tot ce se spune e adevărat, dar oamenii intră singuri în povestea aia?
  usa-in-fata | Pentru strângerea de fonduri mă gândesc să cer întâi o sumă mare, să mă refuze, și apoi una mică. Merge?
  triada-intunecata | Am un asociat foarte șarmant, dar minte și se folosește de toți. Cum mă protejez de un om ca ăsta?
  a-treia-persoana | pe mine reclamele nu ma pacalesc, dar pe altii da. asa crede toata lumea?
  auto-referinta | Elevii mei uită cuvintele noi de la o oră la alta. Ajută dacă îi pun să lege fiecare cuvânt de ei înșiși?
  incarcare-cognitiva | am bagat in acelasi clip pretul, cum se foloseste, garantia si oferta si nimeni nu retine nimic
  ovsiankina | Dacă omul e întrerupt la jumătatea unui formular, se mai întoarce singur să-l termine?
  emotie-raspandire | Am făcut un clip foarte trist despre un câine abandonat, lumea a plâns, dar aproape nimeni nu l-a dat mai departe.
  aproape-de-casa | am o pagina de stiri, oamenii distribuie mai mult ce se intampla la noi sau ce se intampla in alte tari?
  protocol-nocebo | Am citit prospectul la pastilele de colesterol și acum mă dor toți mușchii. Poate să fie doar în capul meu?
  protocol-mbti | am facut un test din ala cu 4 litere si acum mi a dat alt tip decat luna trecuta, ma pot lua dupa el la angajari?
  protocol-grit | Contează mai mult să fii perseverent decât deștept ca să reușești în viață?
  protocol-maslow | Piramida nevoilor e dovedită științific? Ne-au pus-o la cursul de management ca pe o lege.
  text-mediu | cat de mari sa fie literele pe o poza de reclama cu un biciclist in miscare, sa se citeasca dar sa nu acopere omul
  vizualizari-nu-vanzari | Clipul meu a făcut 80.000 de vizualizări și am primit două comenzi. Ce s-a întâmplat?
  cere-pasul | La finalul reclamei să le spun clar ce să facă sau îi las să se prindă singuri?
  cost-ascuns | pot sa arat taxa de ambalare abia la ultimul pas, sa nu se sperie lumea de total?
  zero-lei | Să fac atelierul gratis sau să cer 10 lei? La cel gratis s-au înscris 40 și au venit 9.
  nota-si-numarul | am nota 4,9 dar doar din 7 pareri, iar vecinul are 4,3 din 300 si toti se duc la el
  faima-singura | Merită să plătesc o vedetă de la televizor să apară cu produsul meu?
  mai-multe-dovezi | cate argumente sa pun intr o reclama, unul bun sau mai multe?
  blestemul-castigatorului | Prima dată reclama nouă a ieșit cu 60% mai bine, dar când am repetat testul n-a mai rămas aproape nimic din câștig.
  incrementalitate | In contul de reclame scrie ca mi a adus 50 de comenzi dar eu cred ca jumatate cumparau si fara. cum verific?
  fluctuatii-saptamanale | Am schimbat vitrina lunea trecută și săptămâna asta am vândut mai mult. De la vitrină e sau e doar noroc?
  plusul-afisat | la pachetul mare sa scriu cat costa in total sau doar cu cati lei e mai mult fata de cel mic?
  scump-si-bun | Dacă pun un preț mai mare la vinul meu, o să li se pară oamenilor și mai bun la gust?
  reducere-in-lei | La o canapea de 2.000 de lei scriu «300 de lei mai puțin» sau «minus 15%»?
  ecoul-interogarii | in titlul reclamei pe google sa scriu exact ce cauta omul, gen instalator non stop, sau ceva mai creativ?
  cernerea-clicurilor | Reclama mea din căutări e apăsată mult, plătesc fiecare clic, dar nu cumpără aproape nimeni. Cum scriu titlul ca să intre doar cine vrea cu adevărat?
  mentiunea-sponsorizat | mi e teama ca lumea nu apasa pe anuntul meu platit pt ca scrie sponsorizat pe el
  personalizare-vizibila | Pot să-i scriu clientului în reclamă că știu ce vârstă are și din ce oraș e, sau îl sperii?
  insigne-sigilii | am magazin online nou si nu ma cunoaste nimeni, cate embleme din alea de site verificat sa pun la plata?
  pus-deoparte | Dacă îi scriu clientei că i-am păstrat rochia până vineri, vine mai sigur decât cu un simplu mesaj de aducere aminte?
  titlu-simplu | Eu scriu titluri mai alese, cu termeni de specialitate, și parcă nu le deschide nimeni. Să scriu ca pentru vecina?
  viteza-raspunsului | Până apuc să răspund la cererile de ofertă, seara, oamenii și-au găsit deja alt electrician.
  prescurtari | e ok sa le scriu clientilor cu mrc, vb, pt sau pare neserios
  replica-publica | Am o pensiune și n-am răspuns niciodată la părerile lăsate de turiști pe net. Mi-ar crește nota dacă aș începe?
  emoji-si-hashtag | sa pun fetite si inimioare in postare sau par neserioasa? si o intrebare la final ajuta?
  suta-rotunda | Vând o mașină la mâna a doua și știu că se negociază. Pun 5.000 fix sau 5.130?
  cerere-nerostita | Mi-e jenă să rog vecinii de pe stradă să mă lase să filmez la ei. Mai bine le trimit un mesaj sau mă duc la ușă?
  libertate-rostita | daca ii zic clientului ca poate sa refuze linistit, creste sansa sa zica da?
  apel-recitat | Fata care sună clienții citește totul de pe o foaie și îi închid telefonul imediat. Să-i scriu alt text?
  remedierea-ingrata | Am auzit că un client nemulțumit căruia îi rezolvi problema îți rămâne mai credincios decât unul care n-a avut niciodată probleme. Așa e?
  cadenta-expedierii | lucrez mobila la comanda si dureaza 5 saptamani, cand e mai bine sa le trimit poze si vesti, la inceput sau spre livrare?
  letargia-abonatului | La luna gratuită de probă, să se oprească singură sau să treacă direct pe plată dacă omul nu zice nimic?
  sondarea-clientelei | Merită să stau să întreb clienții de la frizerie ce le-ar plăcea să schimb sau pierd vremea?
  remanenta-amagirii | I-am spus unei cliente că întârzie curierul, dar de fapt uitasem eu de comandă, și a aflat. Cum o fac să mai aibă încredere în mine?
  anecdota-si-procentul | ce convinge mai mult, sa spun patania unui client sau sa dau un procent?
  rasturnari | Documentarul meu merge numai din bine în mai bine și prietenii zic că e plat. Să bag și momentele în care ne-a ieșit prost?
  amanuntul-savuros | cand explic ceva in clip mai bag curiozitati haioase pe langa, ca sa nu fie sec. strica?
  blestemul-cunoasterii | Sunt contabil de 20 de ani și clienții zic că nu pricep nimic din ce le explic, deși mie mi se pare simplu.
  neuro-ornament | Dacă scriu pe ambalaj că produsul «activează zone din creier», mă cred oamenii mai mult?
  mitul-stacojiu | e adevarat ca daca te imbraci in rosu pari mai atragatoare in poza de profil?
  muchii-curbe | Fac borcane pentru dulceață și nu știu ce să aleg: rotunjite sau cu colțuri. Ce le place oamenilor?
  manechinul-priveste | in poza de reclama fata sa se uite la camera sau la geanta pe care o vand?
  versuri-sub-text | Pot să pun o melodie cu cuvinte pe un clip unde lumea are de citit pe ecran?
  reluarea-incetinita | Am filmarea cu curierul care scapă coletul și, dată încet, parcă îl aruncă dinadins. Pe normal pare un accident.
  poza-memorabila | lumea isi aminteste reclama cu pisica dar nu stie ca e a mea, ce fac sa retina si firma?
  nu-stim-sigur | Dacă îi spun clientului «durează între 3 și 5 zile, nu știu exact», par nepriceput?
  recenzia-de-weekend | duminica primesc cele mai rautacioase pareri de la clienti, e o coincidenta?
  pretul-pe-bucata | Am ofertă la baxul de șase sucuri. Să scriu și cât vine unul singur?
  povestea-continua | Reclama mea spune ce a pățit o clientă, dar când apasă pe ea ajung direct la lista de produse și ies. Ce ar trebui să vadă acolo?
  reducerea-luata-cu-mana | sa le dau un cod pe care sa l scrie la plata sau sa le scad direct din pret?
  mai-intreb-o-data | După ce omul a ales abonamentul pe o lună, e bine să-l mai întreb dacă nu-l vrea pe un an?
  glas-sigur | cand ma ascult in clipuri parca pun intrebari la sfarsitul fiecarei propozitii si nu sun convingator
  stiu-ca-e-live | Cânt la chitară și mă gândesc: transmit pe loc, să mă vadă lumea atunci, sau filmez dinainte și postez?
  clipuri-legate | Vreau să-i învăț pe oameni să altoiască pomi. Îi ajută mai mult zece filmulețe de un minut sau unul de zece minute?
  cui-ii-pasa | ce il face pe om sa trimita clipul meu unui prieten anume pe mesaj?
  tu-al-tuturor | Când povestesc ceva general despre viață, e mai bine să zic «când pierzi pe cineva» sau «când oamenii pierd pe cineva»?
  efortul-din-spate | Fac clipuri cu povești de la bunica și imagini generate, iar de când apare eticheta de AI am mai puține reacții, deși muncesc zile întregi la ele.
  discutia-bate-textul | ce convinge mai tare, un chat pe site unde omul pune intrebari sau o pagina bine scrisa?
  asistentul-impinge | Când întreb un robot din ăsta ce să cumpăr, poate să mă împingă spre ceva plătit fără să-mi dau seama?
  idei-gemene | cer idei de postari de la chat si vad ca toti ceilalti au exact aceleasi idei ca mine
  ai-pe-nevazute | Am făcut poza de reclamă cu inteligența artificială. Pierd clicuri dacă se vede că nu e reală?
  raspunsul-de-deasupra | De când Google răspunde singur sus la întrebări, pe blogul meu nu mai intră aproape nimeni.
  denumire-graitoare | deschid o spalatorie de covoare, ii pun un nume care zice ce fac sau unul inventat care suna frumos?
  vocale-sugestive | Inventez un nume pentru o bomboană mică și acrișoară. Contează ce litere are, cum sună?
  rima-si-adevarul | un slogan care rimeaza e mai credibil sau suna a gluma?
  accentul-vorbitorului | Sunt din Moldova de peste Prut, soțul e italian și apare el în clipuri cu româna lui stricată. O să-l creadă lumea?
  intaietatea-meniului | Vreau să se vândă mai mult limonada casei. Unde o trec în lista de băuturi?
  pragul-livrarii | de la cati lei in sus sa le dau transportul pe gratis ca sa nu ies in pierdere?
  asteptare-anuntata | Clientul întreabă în cât timp ajung cu mâncarea. Îi spun 40 de minute, cât e de fapt, sau 30, ca să nu renunțe?
  pipaitul-marfii | am ceramica facuta de mana la targ, sa i las pe oameni sa puna mana pe cani? cumpara mai usor asa?
  degustare-la-raft | Vând brânză la piață. Dacă dau câte o bucățică de probă, îmi scot banii sau doar mănâncă lumea pe gratis?
  taietura-pe-miscare | cand montez se vede urat trecerea de la un cadru la altul, unde sa tai ca sa nu se observe?
  sigla-pe-rand | Să țin numele firmei pe ecran toată reclama sau să apară doar câte puțin, din când în când?
  din-ochii-lui | Filmez cum se împletește un coș și lumea zice că nu reușește să facă după mine. Unde să pun camera?
  sunetul-lucrului | la clipul cu painea scoasa din cuptor pun muzica sau las sa se auda cum trosneste coaja?
  prea-multi-urmaritori | Am bani de o singură colaborare: iau unul cu două milioane de urmăritori sau câțiva cu vreo 200 de mii?
  recenzie-ceruta-devreme | la cate zile dupa ce a primit rochia sa i scriu clientei sa mi lase o parere?
  recenzii-cumparate | Un tip îmi oferă 50 de păreri de cinci stele contra cost. Toți fac asta, merită?
  focul-din-comentarii | Un client foarte nervos a scris pe pagina noastră și se tot strâng oameni sub postare. Îmi cer scuze sau explic ce s-a întâmplat?
  lauda-concurentului | ma intreaba lumea de cofetaria de vizavi, e o prostie sa zic ca au si ei prajituri bune?
  urmaritori-cu-premiu | Am dat un telefon la tombolă și au venit 3.000 de oameni pe pagină, dar niciunul nu cumpără nimic.
  protocol-generare | cand invat pt examen e mai bine sa recitesc cuvintele sau sa acopar foaia si sa le completez eu?
  protocol-vygotsky | De la ce vârstă poate un copil să înțeleagă cu adevărat noțiuni abstracte, nu doar să le repete după mine?
  conflict-acc | ce se intampla in creier cand simti pe loc ca ai gresit ceva
  reconsolidare | Pot să șterg din minte o amintire urâtă dacă mă tot gândesc la ea?
  interoceptie | Când mi-e foame sau sunt răcit, toate ofertele de la furnizori mi se par proaste. Oare judec oferta sau doar mă simt eu rău?
  axa-stres | De luni de zile muncesc fără nicio pauză la service, uit lucruri și sar din orice. Nu mai pot să mă gândesc nici la luna viitoare.
  incadrare | zic clientului ca reparatia reuseste in 90% din cazuri sau ca nu reuseste in 10%? ca e acelasi lucru
  confirmare | Mi-a intrat în cap că ideea mea de afacere e bună și văd numai semne că am dreptate. Cum îmi dau seama dacă mă mint singur?
  reglare-emotie | cand ma enerveaza un client tin in mine si zambesc dar fierb toata ziua, ce sa fac altfel
  intentii-implementare | Îmi tot propun să fac mișcare și să postez săptămânal, dar trece ziua și nu fac nimic. Voință am, dar uit sau amân.
  obedienta | De ce fac angajații ceva ce știu că e greșit doar pentru că le-a zis șeful?
  spectator | am scris pe grupul asociatiei ca avem nevoie de ajutor sambata si toti au vazut dar n a raspuns nimeni
  deindividualizare | De ce devin oamenii așa de răi pe internet când nu li se vede numele?
  fundamente-morale | Strâng semnături pentru un parc și îi conving numai pe cei care gândesc ca mine. Cum le vorbesc și celor care țin la alte lucruri, la tradiție sau la ordine?
  contagiune-complexa | vreau sa i conving pe vecinii din sat sa treaca la alt fel de cultivat dar nimeni nu vrea sa fie primul de rasul lumii, cu cine incep
  angajament-prealabil | Cum fac să nu mă ating de banii puși deoparte, că știu că la primul chef îi cheltui?
  autoritate | Ajută dacă pun pe site diplomele mele și premiul de la concurs sau mai bine iau o vedetă să mă laude?
  transport-narativ | In clipul pentru asociatie spun intamplarea unui om sau dau direct cifrele, ce convinge mai tare?
  conditionare-clasica | cum suna telefonul cum imi zboara gandul de la lucru chiar daca nici nu raspund
  recompensa-variabila | De ce intru de o sută de ori pe zi să văd dacă a mai apărut ceva, deși de cele mai multe ori nu e nimic?
  reziduu-atentie | Las contabilitatea la jumătate ca să răspund la mesaje, apoi mă apuc de altceva și capul meu e tot la prima treabă. Nu mai termin nimic cum trebuie.
  influenta-continua | S-a dus vorba prin oraș că am avut șobolani în brutărie. Am dezmințit, am arătat și actele, dar oamenii tot se uită ciudat la mine.
  somn-deplasare | daca pun filtrul ala galben pe telefon seara dorm mai bine?
  comparatie-sociala | Mă uit la ce postează alți fotografi și toți au nunți de vis și călătorii. Parcă numai mie îmi merge prost.
  negativitate | De ce sunt la știri numai nenorociri? Chiar merge lumea mai rău sau așa ne atrag pe noi să dăm click?
  intermitenta-sociala | ma vad cu cineva care e super dragut o zi si apoi dispare o saptamana, de ce ma gandesc numai la el
  reactanta | Cu cât îi spun băiatului de 16 ani că n-are voie, cu atât se încăpățânează mai tare. Cum să-i zic ca să nu sară în sus?
  grandstanding | Oamenii care se revoltă pe internet la orice nedreptate chiar simt asta sau o fac pentru aplauze?
  tipare-intunecate | e ok sa ascund putin butonul de dezabonare ca sa nu plece lumea asa usor?
  expunere-mera | De câte ori pot să arăt aceeași reclamă până se satură lumea de ea?
  protocol-ledoux | E adevărat că frica apare în creier pe o scurtătură, înainte să apucăm să gândim?
  protocol-kramer | e adevarat ca o retea sociala a umblat la ce vad oamenii ca sa i faca tristi? chiar a mers?
  protocol-stanford | Profa ne-a povestit de studenții puși să facă pe gardienii și care au devenit cruzi în câteva zile. Chiar așa a fost sau a fost aranjat?
  protocol-lally | E adevărat că în 21 de zile îți formezi un obicei? Și dacă sar o zi o iau de la capăt?
  protocol-priming | am citit ca daca citesti cuvinte despre batranete incepi sa mergi mai incet, e pe bune?
  protocol-bani | Dacă îi plătesc puțin pe oameni să spună că le place ceva, ajung să și creadă? Parcă era un experiment vechi cu un dolar.
  protocol-arnsten | Când e plin salonul și țipă toți la mine, uit ce aveam de făcut și iau decizii pe repede înainte. Pe urmă îmi pare rău.
  kuleshov | daca pun acelasi cadru cu un om serios dupa o imagine trista sau una vesela lumea o sa vada alta expresie pe fata lui?
  o-singura-fata | Pentru strângerea de fonduri pun poza unui singur copil sau scriu câte sute de copii ajutăm?
  protocol-replicare | Citesc peste tot că un studiu a arătat nu știu ce minune de psihologie. Cât din ce promit articolele astea mai rămâne când le verifică altcineva?
  protocol-latane | daca mi se face rau pe strada sau ma ataca cineva chiar nu sare nimeni in ajutor?
  protocol-somn-amigdala | După o noapte nedormită cu bebelușul mă enervez din orice și mă cert cu toată lumea. Ce are nesomnul cu nervii?
  protocol-optiuni | Am 40 de feluri de săpun în magazin. Le las pe toate sau tai din ele ca să nu se blocheze omul?
  protocol-zambet | e adevarat ca daca zambesti fortat ajungi sa te simti mai bine?
  protocol-acuratete | Mama dă mai departe pe grup tot felul de prostii fără să se întrebe dacă-s adevărate. Cum o fac să se oprească o secundă înainte?
  protocol-placebo | Dacă iei o pastilă fără nimic în ea, dar crezi în ea, te poate vindeca?
  protocol-bandura | copilul de 4 ani loveste exact cum a vazut la un unchi, chiar copiaza tot ce fac adultii?
  protocol-ikea | Fac cutii cu lumânări. Să le dau gata făcute sau să-l las pe client să pună și el ceva cu mâna lui, ca să țină mai mult la ele?
  marker-somatic | e adevarat ca oamenii care nu mai simt emotii dupa o lovitura la cap iau numai decizii proaste?
  simpatie | Dacă stau puțin la povești cu omul înainte să-i cer un serviciu, crește șansa să mă ajute?
  bernays | Cine a inventat ideea de a face lumea să vrea ceva fără să-și dea seama că e împinsă din spate?
  canvass-adanc | Tata are o părere foarte proastă despre un grup de oameni și ne certăm mereu cu argumente. Se poate schimba ceva dintr-o singură discuție?
  energie-libera | am auzit o teorie ca mintea ghiceste tot timpul ce urmeaza si nu i place sa fie luata prin surprindere, ce inseamna
  stiri-false | De ce se împrăștie minciunile pe internet mai repede decât adevărul? Sunt roboți sau chiar oamenii?
  ivy-lee | Cine a început să scrie anunțuri pentru ziare în numele firmelor, ca să le spele imaginea după un scandal?
  lifton | Sora mea s-a băgat într-un grup spiritual, nu mai vorbește cu noi și repetă numai ce zice liderul. După ce semne îmi dau seama că e sectă?
  hare | sefu e fermecator cu toti dar minte de ingheata apele si nu i pasa de nimeni, o fi psihopat?
  minge-joasa | Omul mi-a zis da la prețul de pornire și abia apoi i-am spus de manoperă și deplasare. A rămas, dar mă simt aiurea. De ce nu s-a răzgândit?
  cunoastere-persuasiunii | Dacă scriu clar la început că postarea e plătită, mă mai crede cineva?
  consens-fals | eram sigur ca toata lumea gandeste ca mine la faza asta si cand am intrebat eram aproape singurul, de ce ne inselam asa
  concret | Când răspund unei cliente zic „articolul dumneavoastră” sau „rochia verde cu nasturi”? Contează?
  varf-final | Pacienții mei țin minte doar clipa în care i-a durut și cum au plecat din cabinet, deși restul a mers bine. Ce să îmbunătățesc întâi?
  pratfall | Dacă mă bâlbâi sau scap ceva din mână când filmez, tai sau las, că poate par mai simpatic?
  tabara-cealalta | postarile in care ii injura pe ailalti din politica se dau mai departe cel mai mult, asa e sau mi se pare
  viteza-bucuriei | Fac o reclamă video amuzantă. Pun poanta mare din prima sau las veselia să crească pe parcurs, ca să nu plece lumea?
  protocol-stereotip | E adevărat că fetele iau note mai mici la mate dacă le amintești înainte că fetele sunt mai slabe la mate?
  protocol-canetti | Fac un documentar despre proteste și caut o carte care descrie clipa în care o grămadă de oameni devine una singură și toți se simt egali.
  protocol-harlow | care era faza cu puii de maimuta care stateau lipiti de o papusa moale si nu de aia care le dadea lapte
  o-privire | Am făcut un afiș misterios, să-i fac curioși, dar lumea trece pe lângă el și nu pricepe ce vând.
  produs-in-mana | la poza cu cana ma pun si eu in cadru zambind sau arat doar cum o tin?
  fara-buton-de-cumparare | E adevărat că 95% din ce cumpărăm e emoție și că există un loc în creier pe care dacă îl atingi omul scoate banii?
  momeala-sexuala | Un prieten îmi zice să pun o tipă în costum de baie în reclama la anvelope, că așa se uită lumea. Merită?
  pret-taiat | pot sa scriu 200 lei taiat si 120 langa daca n am vandut niciodata cu 200?
  termen-limita | Merită să pun pe site un ceas care numără invers până se termină oferta?
  recenzia-rea | Mi-a lăsat cineva o stea și a scris că i s-a stricat produsul după o săptămână. O șterg sau o las acolo?
  retur-usor | daca le zic clar ca pot trimite haina inapoi in 30 de zile o sa mi vina toate coletele inapoi?
  cel-mult-cateva-reduceri | Am pus etichetă roșie de promoție pe aproape tot magazinul și nu mai atrage pe nimeni.
  pandirea-cifrei | Am două reclame pornite de trei zile și una e deja în față. O opresc pe cealaltă acum sau mai aștept?
  experimente-nereusite | Am schimbat o grămadă de lucruri pe site, am probat fiecare idee și aproape niciuna n-a adus nimic. E normal sau fac eu ceva prost?
  momeala-pe-raft | daca pun langa pachetul pe care vreau sa l vand unul prost facut intentionat la aproape acelasi pret, il iau mai multi pe ala bun?
  lei-pe-zi | Scriu 90 de lei pe lună la abonament sau 3 lei pe zi, cât o cafea mică?
  fara-bancnote | La tarabă iau numai cash. Dacă îmi iau aparat de card, o să cumpere lumea mai mult?
  trial-abonament | cate zile gratis sa le dau la aplicatie inainte sa plateasca, 7 sau 30
  titluri-vagi | Cât să spun din articol în titlu, ca să fie curioși, dar să nu mă înjure că i-am păcălit?
  treapta-licitata | Plătesc o grămadă pe click ca să apar primul când caută lumea instalator. Chiar merită sau e bine și pe locul trei?
  retargeting-dinamic | Celor care s-au uitat la o geantă și au plecat le arăt în reclamă fix geanta aia sau ceva mai general?
  cincizeci-de-milisecunde | Vreau să refac site-ul de la zero că mi se pare urât. O să vând mai mult dacă arată mai bine?
  newsletter-rar | cat de des sa trimit mailuri la clienti ca sa nu se dezaboneze
  prenume-lipit | Să pun „Bună, Maria” la începutul mailului trimis la toată lista? Ajută la ceva?
  jargon | Le explic clienților ce am reparat la mașină și se uită la mine ca la felul paișpe. Vorbesc prea tehnic și parcă îi și supăr.
  eu-nu-noi | cand raspund la un client scriu verificam si revenim sau ma ocup eu si va scriu? lucrez singura
  gluma-fara-voce | I-am scris unei cliente ceva în glumă și s-a supărat, a crezut că vorbesc serios. De ce nu se prinde lumea în mesaje?
  apel-de-multumire | Suntem un ONG mic. Merită să sunăm fiecare om care a donat, ca să-i mulțumim, ca să doneze și la anul?
  cod-nefolosit | am trimis un cupon pe mail si l au folosit doar 5 oameni, dar in saptamana aia am vandut mai mult ca de obicei. a mers sau nu?
  jumatatea-drumului | Eu cer 1000 pe bicicletă, el zice 800. Dacă propun 900, sunt șanse mari să accepte?
  presupunerea-defectului | Merg să văd o mașină la mâna a doua. Cum îl întreb pe vânzător ca să-mi spună ce e stricat la ea?
  pretext-gol | e adevarat ca daca zici pentru ca si dupa aia orice prostie lumea te lasa in fata la coada?
  trei-secunde | Am auzit că după ce spui prețul trebuie să taci, și primul care vorbește pierde. Așa e?
  asimetria-sosirii | Promit coletul în două zile ca să prind comanda sau zic patru, că uneori mai întârzie curierul?
  stampile-daruite | vreau sa fac cartonase la cafenea cu a zecea cafea gratis dar lumea le uita prin buzunare, cum fac sa le termine
  cooptarea-clientilor | Clienții care vin trimiși de un cunoscut rămân mai mult decât cei veniți din reclamă?
  mostra-neceruta | Vreau să ofer câte o cafea la intrarea în magazin, fără să cer nimic. O să cumpere mai mult sau doar beau și pleacă?
  cumparatori-rari | Am un magazin mic și clienții mei revin mult mai rar decât la lanțurile mari. Mă bat să-i fac fideli sau caut oameni noi?
  procente-nascocite | e adevarat ca tinem minte doar 10% din ce citim si 20% din ce auzim? vreau sa pun in prezentare
  deznodamant-dezvaluit | Dacă arăt din prima tortul gata și abia apoi cum îl fac, mai stă cineva până la capăt?
  fraza-dublata | Pun tot ce zic și scris pe ecran, dar parcă nu se mai uită nimeni la ce arăt cu mâinile. Las subtitrarea sau o scot?
  lectura-continuata | Lumea îmi deschide articolele de pe blog, dar pleacă după două paragrafe. Cum scriu ca să rămână până la sfârșit?
  paleta-de-culori | ce culoare sa fac butonul de comanda, rosu sau verde, ca sa cumpere mai multi
  trucuri-retestate | Mi-a zis cineva să fac cărți de vizită pe carton gros și greu, că așa par mai important. Chiar ține?
  bannere-zvacnite | Am pe site un banner care se tot rotește și o etichetă care clipește lângă preț. Cineva mi-a zis că îl obosesc și închide pagina.
  afisul-vegheaza | daca lipesc o poza cu niste ochi langa cutia de donatii pun oamenii mai multi bani?
  muzak-la-raft | Ce muzică să pun în magazin ca să cumpere lumea mai mult? Am auzit că cea lentă e cea mai bună.
  lux-incetinit | filmez ciocolata cum curge cu incetinitorul sau normal? vreau sa para scumpa
  graba-parelnica | Toată ziua rezolv mărunțișuri care par urgente, iar treaba care îmi aduce bani cu adevărat rămâne mereu pe mâine.
  armonia-produsului | Borcanele mele au etichetă frumoasă, capac frumos, dar puse la un loc parcă nu se leagă. Contează așa mult la cumpărat?
  lauda-micsorata | O clientă a scris că a fost cel mai bun tort din viața ei. Ce îi răspund, ca să nu sune nici lăudăros, nici copiat?
  pachet-din-cosuri | ce produse sa pun impreuna intr un set ca sa se vanda? acum le am ales dupa cum mi a placut mie
  motivul-cerut | Am vrut să ies din planul la care m-au trecut ei automat și mi-au cerut să explic de ce. Mi-a fost jenă și am rămas.
  scumpirea-explicata | Trebuie să măresc abonamentul la sală. Le spun că mi-au crescut facturile sau că atât se cere acum peste tot?
  o-parte-din-bani-fara-retur | clienta vrea sa trimita inapoi o bluza de 50 lei si transportul ma costa 20, sa i zic sa o tina si ii dau jumate din bani?
  maini-care-arata | Când vorbesc la cameră nu știu ce să fac cu mâinile. Le țin cuminți sau dau din ele?
  tonul-schimbat-live | Vând haine live și fac și glume, spun și povești triste, lumea comentează mult, dar comenzi ies puține.
  suspans-vazut | Filmez un concurs de gătit între doi prieteni. Cum fac să stea lumea până se află cine câștigă?
  pretextul-bun | vreau sa i scriu unei prietene din liceu dupa 10 ani si nu stiu cu ce sa incep, mi e jena
  primul-like | Reclama mea n-are nicio inimioară și arată pustiu. Contează să aibă măcar câteva înainte să bag bani în ea?
  povestea-semnata-ai | daca zic ca povestea am scris o cu chatgpt o sa placa mai putin?
  convingator-dar-gresit | I-am cerut programului de inteligență artificială un text care să vândă mai tare și a băgat cifre pe care nu le știu de nicăieri. De ce face asta?
  cu-masina-nu-te-certi | De ce cu soțul mă cert pe orice, dar când îmi zice același lucru un robot de pe internet îi dau dreptate?
  om-sau-ai | mai poti sa ti dai seama daca un clip cu un om care vorbeste e real sau facut pe calculator?
  raspuns-unde-nu-era-nimeni | Seara îmi scriu oameni pe pagină cu întrebări și până dimineața nu le răspunde nimeni. Să pun un robot care să le zică ceva?
  deviza-memorabila | Caut o frază pentru firma de pe brutărie. O fac simplă, să sune plăcut, sau mai ciudată, dar să le rămână în cap?
  pronuntie-lesnicioasa | Mi-am pus la firmă un nume străin și toată lumea se împiedică în el la telefon. Să-l schimb cu unul mai simplu?
  cifra-de-model | am doua lampi facute de mine, le zic model 1 si 2 sau model 100 si 200? conteaza pt client?
  recunostinta-comerciala | A așteptat omul un sfert de oră la coadă. Îi zic „îmi pare rău” sau „mersi că ați stat”?
  litere-caligrafiate | la eticheta de dulceata pun un scris ca de mana sau unul normal de tipar?
  eticheta-savuroasa | Am trecut în meniu „salată sănătoasă, bogată în fibre” și n-o comandă nimeni. Cum să-i zic?
  obol-atasat | Dacă scriu că 5 lei din fiecare lumânare merg la un adăpost de câini, se vând mai bine?
  parfum-ambiental | merita sa iau un aparat de ala care da miros placut in magazin? zic astia ca vinzi mai mult
  ambalaj-translucid | Pun biscuiții în pungă cu geam, să se vadă, sau într-una închisă, cu poză pe ea?
  moneda-nescrisa | In meniul de la restaurant scriu 45 sau 45 lei? Am citit undeva că fără lei lumea cheltuie mai mult.
  ochiul-la-mijloc | Am pus prețul în colțul de sus chiar când se schimbă cadrul și nimeni nu l-a observat. Unde trebuia să-l pun?
  filmat-de-sus | la ce inaltime pun telefonul cand ma filmez vorbind, mai jos ca sa par puternic sau drept in fata?
  ochi-in-obiectiv | Când mă filmez, mă uit tot timpul la mine pe ecran sau la foaia cu textul. Se vede și parcă par nesigur.
  desen-pe-loc | Predau online și am schemele gata făcute. Le arăt întregi sau le fac cu carioca în timp ce explic?
  vorbe-aprinse | Am plătit o fată cu 300.000 de urmăritori să-mi laude crema și a scris numai „WOW, e nebunie!!!”. Reacții aproape deloc.
  recenzie-ceruta-tuturor | imi scriu pareri doar cei foarte incantati sau cei foarte suparati, restul tac. cum ii fac si pe ei sa zica ceva
  recenzie-cu-poza | Să-i rog pe clienți să pună și o fotografie când își scriu părerea? Și ce să se vadă în ea?
  gluma-la-atac | Unul mi-a scris sub postare că am cele mai urâte căni din lume, așa, din senin. Îi răspund cu o poantă sau îl ignor?
  tema-fierbinte | Vreau să se încingă puțin discuția sub postările mele, dar când am întrebat de politică n-a scris nimeni nimic. Despre ce să întreb?
  protocol-testare | Citesc lecția de cinci ori și la examen tot nu mai știu nimic. Să mă apuc să mă întreb singur din ea?
  protocol-ebbinghaus | cat de repede uiti ce ai invatat pe de rost, dupa o ora, o zi, o luna?`;

/** Mesaje din viața de zi cu zi, tot nemaiauzite: nicio lege nu răspunde la ele. */
export const askedAtHome = `
  Am pierdut avionul din cauza traficului, biletul de întoarcere mai e valabil?
  Bate vântul de-mi zboară rufele de pe sârmă.
  Pot să beau cafea înainte de analize?
  cat face masina pana la Constanta pe autostrada
  am uitat parola de la mail
  Orhideea mea n-a mai înflorit de doi ani, dar frunzele sunt frumoase.
  Cât se pune în plic la nuntă dacă merg singur?
  Pot să merg în rochie albă la nunta unei prietene?
  Cât stă un colet la locker până îl trimit înapoi?
  mi se ingalbenesc frunzele la castraveti
  Trenul spre Brașov a întârziat două ore, primesc banii înapoi pe bilet?
  Când se sapă grădina, înainte sau după îngheț?
  Banca îmi ia comision lunar pentru un card pe care nu-l mai folosesc. Cum îl închid?
  Mi-am uitat ecusonul acasă și nu mă lasă portarul să intru.
  imi expira cardul luna asta vine altul singur sau merg la banca
  curierul zice ca nu m-a gasit acasa si eu am stat toata ziua
  Se poate merge cu cortul pe malul lacului sau trebuie aprobare?
  Câte sarmale se fac pentru o sută de invitați?
  Fiică-mea vrea telefon la 9 ani. Aveți un model simplu, doar cu apeluri?
  Mâncăm la ai mei sau la ai tăi de Paște?
  Cât vine impozitul pe un apartament cu două camere?
  copilul nu vrea sa poarte caciula si afara sunt minus 5
  Mi-am pierdut vocea de la cântat în cor, cu ce ceai o dreg?
  Ce acte îmi trebuie pentru înscrierea la clasa pregătitoare?
  Verișoara mea se însoară cu un băiat din Spania, cum îi zic eu lui, cumnat?
  Cineva își lasă bicicleta fix în fața ușii mele pe palier.
  Am uitat la ce oră am programarea la doctor mâine și nu mai răspunde nimeni la cabinet.
  La ce oră e meciul diseară?
  cand e vacanta de primavara anul asta
  reteta de clatite pentru 4 persoane va rog
  Cât am voie să scot de la bancomat într-o zi?
  m am dus o data la sala si ma dor picioarele de nu pot cobori scarile
  Saltea tare sau moale, ce ați luat voi?
  Ce acte ne trebuie la starea civilă pentru cununie?
  Aștept un pachet din Germania de trei săptămâni și tot scrie că e în tranzit.
  ce gatesc azi
  Pot să-i fac mamei o procură ca să-mi ridice ea actele?
  Când se pun roșiile în grădină?
  paste fericit si sarbatori cu bine
  caut o geaca de iarna calduroasa pana in 400 de lei
  Frigiderul meu face gheață pe peretele din spate, e normal?
  Cum scriu o scutire de sport pentru copil?
  Mi-au greșit fluturașul de salariu, lipsesc orele suplimentare.
  Azi mi-a zâmbit bebelușul pentru prima dată.
  Aragaz pe gaz sau plită electrică pentru un apartament mic?
  Am stat o oră la coadă la casa de marcat și era o singură casă deschisă.
  Vecinul a luat coletul în locul meu și acum e plecat la țară.
  cat de des ud un cactus
  Copilul are nevoie de pașaport sau merge și cu certificatul de naștere?
  Cât de des se spală un câine cu blană lungă?
  Mare sau munte în iulie, cu doi copii mici?
  Televizorul nou are un pixel mort, se schimbă în garanție?
  Coletul meu scrie că e livrat, dar eu n-am primit nimic.
  Am lăsat farurile aprinse și s-a descărcat bateria.
  Cafea la ibric sau la espressor?
  Ați putea să-i transmiteți mamei că ajung pe la opt?
  Cât aer bag în roți dacă plec încărcat la drum lung?
  ce fac cu bananele prea coapte
  A pierdut iar mănușile la școală, a treia pereche iarna asta.
  Mi s-a aprins becul de motor în bord, pot să mai merg până acasă?
  Mulțumesc mult, m-ai ajutat!
  vreau sa alerg 5 km cu ce ritm incep
  Băiatul a luat nota 4 la română și se teme să-i spună lui taică-su. Cum se calculează media acum?
  Bateria nu-mi mai ține nici până la prânz.
  Ce film bun pentru toată familia ne uităm diseară?
  De ce îmi ies gogoșile crude la mijloc și arse pe margini?
  Restaurantul de ieri avea meniul doar în engleză și mama a comandat la nimereală.
  La raft era un preț, la casă mi-au luat mai mult. Pot cere diferența?
  imi trebuie cazier unde ma duc
  Mi-a mucegăit rostul dintre plăcile de faianță din baie și nu știu cu ce să-l curăț.
  unde e pachetul meu
  am gasit un arici in curte ii dau ceva de mancare?
  ce costum ii fac baiatului pt serbare trebuie sa fie ciuperca
  Cum opresc reclamele care îmi apar pe tot ecranul la telefon?
  La mulți ani tuturor Mariilor!
  Am trimis bani din greșeală în contul altcuiva, se pot întoarce?
  Am un card cadou de la o librărie și nu știu cum văd câți bani mai sunt pe el.
  cum dau de pe telefon pe televizor un film
  Mi-a spart cineva oglinda în parcare și n-a lăsat nici un bilet.
  Papagalul meu imită soneria și mă ridic degeaba de zece ori pe zi.
  Cum îmi schimb medicul de familie dacă m-am mutat în alt oraș?
  Ce căldură e, nici noaptea nu se mai răcorește în apartament.
  Mi s-a spart cana preferată, o aveam din facultate.
  am pierdut cardul de sanatate ce fac
  la ce ora pleaca ultimul autobuz spre gara
  am pus adresa gresita la comanda si a plecat deja coletul
  Ce încălțăminte îmi trebuie pentru drumeție la munte?
  unde trec indexul la gaz
  Benzină sau diesel dacă fac doar drumuri prin oraș?
  ce i iau tatei de ziua lui implineste 70 de ani
  Pot să-mi păstrez numărul dacă trec la altă rețea?
  Vreau o adeverință de salariat pentru bancă, de la cine o cer?
  Hamster sau pește, pentru un copil de șase ani?
  cum mut pozele de pe telefonul vechi pe cel nou
  ce vizitam la sibiu intr o zi
  ma intalnesc cu colegii de liceu dupa 20 de ani si nu am cu ce ma imbraca
  Laptopul îmi cere parola și sigur o scriu bine.
  Ce scriu pe felicitarea de nuntă pentru un văr?
  A nins toată noaptea și acum trebuie să dezgrop mașina. Lopata e în mașină.
  am picat proba practica la permis a doua oara, cand ma pot reprograma
  ce pun la pachet copilului pt scoala ca sa nu vina cu el inapoi
  Bună dimineața!
  Pisica îmi zgârie canapeaua, deși are ansamblu de joacă.
  unde vad daca sunt asigurat la sanatate
  Mi-am luat blugi la reducere și acasă am văzut că au fermoarul stricat.
  mi a expirat itp ul ieri ce amenda risc
  spune mi un banc cu Bula
  la cate grade spal lenjeria de pat
  Câinele vecinilor latră toată noaptea, unde pot să fac sesizare?
  Cum obțin un duplicat după certificatul de naștere?
  Mi-a sunat alarma sâmbăta la șase, am uitat s-o opresc.
  am un pulover de lana care a intrat la apa mai pot sa l repar
  Pot să desfac pachetul înainte să plătesc ramburs?
  Trandafirii se taie toamna sau primăvara?
  tura de noapte se plateste cu spor?
  Cât costă un abonament la bazin pentru pensionari?
  Noapte bună și vise plăcute!
  Bunica nu mai știe cum să pornească televizorul de când i-am schimbat telecomanda.
  Sarmale în foi de varză sau de viță?
  Am terminat puzzle-ul de o mie de piese și lipsește exact una.
  azi noapte am dormit 4 ore si am sedinta la 8
  salut ce mai faci
  Am stat la coadă la ghișeu și mi-au zis că mai trebuie o copie după copie.
  Am plătit de două ori aceeași factură la apă.`;
