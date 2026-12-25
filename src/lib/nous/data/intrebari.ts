// Întrebări-model: cum întreabă oamenii, cu vorbele lor, despre fiecare lege.
//
// O întrebare nouă ajunge la legea cu ale cărei întrebări seamănă cel mai mult; cum se socotește asemănarea scrie în
// ../intrebari.ts. Le citesc aplicația, `npm run cauta` și chatul din pagină, deci fișierul n-are importuri și nici tipuri.
//
// Când o întrebare firească nu-și găsește legea, scrie-o aici, sub legea ei, așa cum a pus-o omul. La o lege nouă pui de la
// început șase-opt, cât mai diferite între ele: una lungă, una scurtă, una cu alte cuvinte decât cele din lege. Întrebările
// din teste nu se pun aici: ele arată dacă înțelege și ce n-a mai văzut.
export const askedAbout = {
  /* Întrebări de meserie la care nicio lege de aici nu răspunde încă: mai bine o spunem decât să ghicim. Când apare legea
     potrivită, întrebarea se mută sub ea. */
  "": `
    Câți bani să bag în reclame pe Facebook?
    Ce buget pun pe zi la reclame?
    Cât costă o reclamă pe Google?
    Cât costă reclama la televizor?
    Cât costă un spot TV?
    Cum fac cont de reclame?
    De ce mi-a respins Facebook reclama?
    Mi s-a blocat contul de Instagram. Ce fac?
    Cum pun pixelul pe site?
    Cui arăt reclama, ce vârstă și ce interese aleg?
    Cum fac reclamă pentru o campanie socială?
    Cum găsesc clienți noi?
    Câți clienți noi vin pe lună la un magazin?
    Ce ofertă să fac de Black Friday?
    Cum vând mai mult de Crăciun?
    Cum îmi cresc vânzările?
    Îmi trebuie un logo. Cine îl face?
    Ce scriu în bio pe Instagram?
    Cum cresc numărul de urmăritori?
    Ce postez săptămâna asta?
    Câte postări pe săptămână să fac?
    Cum fac un video pentru produs?
    Cum filmez și cum montez clipul?
    În ce program editez pozele și clipurile?
    Ce telefon sau ce cameră îmi trebuie ca să fac poze la produse?
    Cum fac un clip care prinde?
    Câte clipuri pe zi postez?
    Cât de des să postez pe Facebook?
    Câte cadre pe secundă pun la filmare?
    La câte fps filmez un vlog sau un clip?
    Filmez la 30 sau la 60 fps?
    Câte cadre pe minut intră în montajul unui clip?
    Cât de des schimb cadrul la montaj, într-un clip?
    La ce rezoluție salvez clipul?
    Cât costă un clip de prezentare?
    Cât cer pentru un montaj?
    Folosesc în clip vocea mea sau o voce făcută de AI?
    Cum aleg subiectul unui clip?
    Cum scriu scenariul unui clip?
    Cum fac un documentar care să nu plictisească?
    Cum cresc pe TikTok sau pe YouTube?
    De ce a mers un clip și altul la fel nu?
    Cum fac un clip fără voce?
    Mi-a copiat altcineva pozele și textele. Ce fac?
    Ce produse să vând?
    Ce se vinde bine acum?
    Ce vinde concurența?
    Unde vând, pe eMAG, pe Amazon sau pe site-ul meu?
    Cum îmi fac magazin online?
    De unde încep ca să vând pe internet?
    Shopify sau WooCommerce pentru magazinul online?
    Unde țin site-ul și cum cumpăr un domeniu?
    Cum traduc magazinul în altă limbă?
    Cum import marfă din China?
    Unde găsesc furnizori buni?
    Cât adaos pun la marfă și ce profit rămâne?
    Cât câștigă cineva cu un magazin online?
    De unde fac rost de bani ca să pornesc afacerea?
    Ce taxe plătește o firmă?
    Îmi fac PFA sau SRL?
    Cum fac o factură?
    Cum țin contabilitatea și stocul?
    Ce fac cu stocul nevândut?
    Am rămas cu marfă nevândută. Cum scap de ea?
    Ce fac dacă un client nu îmi plătește?
    Clienții plătesc târziu. Cum îi fac să plătească la timp?
    Un client îmi datorează bani și nu răspunde.
    Clientul vrea să plătească clipul în rate. Accept?
    Clientul cere modificări la clip și nu plătește în plus. Ce fac?
    Clientul anulează în ultima clipă. Ce fac?
    Ce scriu în termenii și condițiile magazinului?
    Ce fac dacă îmi dă amendă ANPC?
    Cum îmi înregistrez marca?
    Ce trec în contractul cu un colaborator?
    Cum fac un contract cu un client, pentru un clip?
    Cât cere un influencer pentru o postare?
    Angajez pe cineva la magazin?
    Ce firmă de curierat aleg?
    Cum trimit un colet în altă țară?
    S-a pierdut un colet. Ce fac?
    În ce împachetez produsele ca să nu se spargă?
    Cum aranjez marfa în vitrină și pe rafturi?
    Fac fluturași și cărți de vizită?
    Merită un banner pe stradă sau reclamă la radio?
    Cum vând la piață sau la un târg?
    Scriu alergenii și caloriile în meniu?
    Meniu pe hârtie sau cu cod QR?
    Traduc meniul în engleză?
    Pot să scriu că firma mea tratează clienții cu respect?
    Cu ce program AI fac poze și clipuri?
    Ce AI folosesc pentru reclame?
    Care AI e cel mai bun pentru poze?
    Cât costă un clip făcut de AI?
    Cum fac o poză cu AI, pas cu pas?
    Pun gume și ciocolată lângă casa de marcat, aduce ceva?
    Ce marfă mică așez la casă?
    Îmi e jenă să apar în fața camerei. Cum scap de asta?
    N-am curaj să mă filmez.
    Mi-e jenă să apar pe cameră.
    Ce să scrie pe punga de la magazin?`,

  /* ---------- cifrele unei reclame ---------- */
  "castigatori-intamplatori": `
    Am testat două reclame și una a ieșit câștigătoare. Pot să mă bazez pe rezultat?
    Testul zice că varianta B e mai bună, 95% sigur. Cât de sigur e de fapt?
    De câte ori trebuie să repet un test ca să fiu sigur?
    Cum știu că reclama care a câștigat testul n-a avut doar noroc?
    A ieșit mai bună varianta A. E sigur sau e întâmplare?
    Un singur test ajunge ca să aleg reclama?
    Trebuie să refac testul ca să am încredere în el?
    Din două poze testate, una a luat mai multe comenzi. Gata, am găsit rețeta?
    Cum fac diferența între o reclamă bună și una care a avut baftă?
    Am un câștigător la test. Îl mai verific o dată?
    Testul a arătat că titlul nou e mai bun. Pot să zic că s-a dovedit?
    Cât de des se înșală un test?
    O variantă a ieșit prima de două ori la rând. Acum o pot crede?
    A câștigat reclama roșie. Mai fac o dată testul sau merg pe mâna ei?
    Pot să zic că am învățat ceva dintr-un singur test?
    Una dintre cele două reclame a bătut-o pe cealaltă la test. Cât de mult mă încred în asta?
    Aplicația de teste îmi arată 95% pentru varianta nouă. Înseamnă că sigur e mai bună?
    Cât de des refac un test până îl cred?
    Două poze la aceeași reclamă: una a adus mai multe comenzi. E clar care e mai bună?
    Am pornit testul de la capăt și acum pierde. Care e adevărul?
    Prima reclamă are 31 de vânzări, a doua 27. Prima e mai bună?
    Am încercat zece titluri deodată și unul a ieșit primul. E chiar cel mai bun?
    am schimbat pagina dupa un test castigat si vanzarile au ramas la fel
    Butonul verde a bătut butonul gri săptămâna trecută. Refac tot site-ul?
    Agenția îmi arată un A/B cu plus 18%. Ce îi întreb?
    De ce nu se mai repetă rezultatul bun de luna trecută?
    Merită să plătesc un clip scump doar pentru că a mers mai bine o dată?
    Diferență de cinci comenzi între afișe, e ceva sau e la noroc?
    semnificativ statistic inseamna ca e sigur?
    Subiectul de e-mail B a câștigat. Îl folosesc de acum sau mai încerc?`,
  "blestemul-castigatorului": `
    Mi-a ieșit +60% la o reclamă. Pot să-mi fac planul de bani pe cifra asta?
    Butonul cu colțuri rotunjite chiar aduce mai multe clicuri?
    Am avut +200% la test. E real?
    Varianta nouă a ieșit cu 80% mai bună din 12 comenzi. Mă bazez pe asta?
    Când am repetat testul, diferența a fost mult mai mică. E normal?
    Am citit că butoanele rotunde aduc cu 55% mai multe clicuri. E adevărat?
    Un prieten zice că și-a dublat vânzările schimbând un buton. E posibil?
    Am scos 120% în plus cu alt titlu. Cât pun în plan?
    Rezultatul bun de la primul test nu s-a mai repetat. De ce?
    Cifra din primul test e prea frumoasă. O cred?
    Cu noua poză am avut dublu de comenzi. O să țină?
    Cu noul buton am avut cu 70% mai multe comenzi, dar din 20 de clienți. Îmi fac planuri?
    De ce nu mai iese la fel de bine cum a ieșit prima dată la test?
    Reclama nouă a adus cu 60 la sută mai mult. Pot conta pe creșterea asta și luna viitoare?
    Chiar contează dacă butonul e rotunjit?
    A doua oară când am testat, plusul s-a făcut mic. De ce?
    La început reclama a mers de două ori mai bine, acum merge ca aia veche. Ce s-a întâmplat?
    În test creștea mult, iar acum, pe tot site-ul, nu se mai vede nimic. De ce?
    O agenție se laudă cu un studiu de caz cu +340% conversii. Cât să cred?
    Prima zi cu afișul nou am vândut enorm, apoi s-a liniștit. A fost noroc?
    din 30 de vizite 6 comenzi, e varianta castigatoare?
    De ce cresc vânzările în test cu jumătate, iar în contabilitate nu se vede?
    Pot să-mi angajez încă un om bazându-mă pe un singur experiment reușit?
    Descoperirile spectaculoase din ziare dispar când le verifică alții. Care e motivul?
    am schimbat subiectul la mail si s-a deschis dublu, repet testul?
    Noul meniu a mers fantastic în weekendul de probă. Socotesc la fel pentru tot anul?
    Un procent uriaș la un test e semn de greșeală de numărare?`,
  "pandirea-cifrei": `
    După câte zile opresc testul dintre două reclame?
    O reclamă e în față după trei zile. O opresc pe cealaltă?
    E rău să mă uit zilnic la rezultatele testului?
    Cât timp las să ruleze testul între două reclame?
    Când pot să opresc un test A/B?
    Varianta B conduce după două zile. Închid testul?
    Verific testul în fiecare seară. Stric ceva?
    Cât las două reclame să concureze înainte să aleg?
    Mă uit în fiecare zi în contul de reclame și schimb ceva. Greșesc?
    După 2 zile una dintre reclame are mai multe vânzări. O păstrez doar pe ea?
    La câte comenzi mă opresc și aleg reclama?
    Dacă o reclamă pierde din prima zi, o opresc?
    Câte zile trebuie să aștept rezultatul unui test?
    Cât aștept până declar câștigătoare o reclamă?
    De luni merge mai bine una din reclame, o închid pe cealaltă azi?
    Când închei un test cu două reclame?
    Prima reclamă conduce după weekend. O sting pe a doua?
    Intru de câteva ori pe zi să văd cum merge testul. E greșit?
    Mai las varianta slabă câteva zile sau o opresc azi?
    ieri castiga poza rosie, azi castiga cea verde, ce cred?
    Hotărăsc dinainte când se termină comparația sau văd pe parcurs?
    Am trimis două subiecte de e-mail. După o oră primul e în față, mă opresc?
    De ce câștigătoarea de săptămâna trecută merge prost acum?
    Diferența dintre anunțuri e reală sau noroc?
    12 comenzi la una, 7 la cealaltă. E destul ca să mă decid?
    testez doua miniaturi la clip, cate zile le las
    Agenția îmi raportează un învingător după 48 de ore. Mă grăbesc dacă îi cred?
    Am două pagini de prezentare și ard de nerăbdare să aleg una. Câte săptămâni rabd?
    După o zi, una dintre variante conduce. Opresc testul?
    abia am pornit testul si deja am o castigatoare`,
  "clicuri-amagitoare": `
    Am multe clicuri, dar nu cumpără nimeni. De ce?
    Aleg reclama cu clicurile cele mai ieftine?
    E bine să scriu prețul în reclamă, dacă scad clicurile?
    Reclama are clicuri ieftine și zero vânzări. De ce?
    Ce contează mai mult, clicurile sau comenzile?
    Optimizez campania pentru clicuri sau pentru cumpărături?
    Reclama cu cele mai multe clickuri e cea mai bună?
    Lumea apasă pe reclamă, dar nu ia nimic.
    Am cost pe click mic. E bine?
    Ce cifră urmăresc la o reclamă?
    Ce scop aleg la campania de pe Facebook, trafic sau cumpărături?
    Am trafic mult pe site și vânzări puține.
    La o reclamă mă uit la clicuri sau la bani?
    Vine lume multă din reclamă și nu vând nimic. Ce e greșit?
    Clienții intră pe site din reclamă, dar pleacă fără să cumpere.
    Reclama asta are mult mai multe clicuri decât cealaltă. O aleg pe ea?
    Intră lume multă din reclamă și nu comandă. Unde e problema?
    Merg pe reclama la care clicul costă cel mai puțin?
    Dacă trec prețul în reclamă, dau mai puțini click. E rău?
    Țintesc oameni care dau click sau oameni care cumpără?
    Agenția se laudă cu vizitele aduse, dar casa e goală.
    Reclama la mobilă strânge curioși care nici nu întreabă de preț.
    platforma imi recomanda obiectiv de trafic, il iau?
    Cum fac reclama să ajungă la cumpărători, nu la gură-cască?
    Puțină lume apasă pe anunț, dar comenzile curg. Îl opresc?
    Am plătit 200 de lei și mi-au venit 900 de vizitatori și o singură rezervare.
    cum masor daca o reclama aduce bani
    Oamenii au văzut reclama online, n-au apăsat și au venit direct la magazin. Se poate?
    Un CTR mare înseamnă că am o reclamă reușită?
    Am băgat bani în reclamă și n-am nicio vânzare.
    300 de lei cheltuiți pe reclame și zero comenzi
    dau bani pe reclama si nu vand`,
  incrementalitate: `
    Facebook zice că reclama mi-a adus 20 de comenzi. E adevărat?
    Merită să plătesc reclamă Google pe numele magazinului meu?
    Cum aflu dacă reclama aduce clienți noi sau pe cei care cumpărau oricum?
    Comenzile din Facebook Ads sunt reale sau veneau oricum?
    Cum știu dacă reclama chiar aduce vânzări în plus?
    Google zice că mi-a adus 50 de vânzări. Pot să cred?
    Dacă opresc reclama, pierd vânzări sau vin oricum oamenii?
    Ar fi cumpărat și fără reclamă?
    Raportul de la Meta arată mai multe comenzi decât am avut eu. De ce?
    Cum aflu ce vânzări vin de la reclamă și ce vine singur?
    Reclama își trece la socoteală și clienți care veneau singuri?
    Merită reclama, dacă vindeam și înainte?
    Ce se întâmplă cu vânzările dacă fac o pauză la reclame?
    Dacă nu mai dau reclamă o lună, vând mai puțin?
    Cum îmi dau seama dacă reclamele chiar îmi aduc bani sau clienții veneau și fără ele?
    Tiktok ads se laudă cu 30 de vânzări, e pe bune?
    Dacă fac pauză la reclame, o să vând mai puțin?
    Meta îmi arată 20 de vânzări din reclamă. Le cred?
    Google își trece în cont clienți care mă știau deja. Cum verific?
    Agenția zice că fiecare leu băgat aduce opt. Cum verific?
    am oprit reclamele din greseala o saptamana si comenzile au venit la fel
    Aceeași comandă apare și la o platformă, și la cealaltă. A cui e?
    Reclama îi urmărește pe cei care erau deja cu produsul în coș. Îi convinge ea sau luau oricum?
    Cum fac o probă cinstită: reclamă în câteva județe și în altele nu?
    Vânzările raportate, adunate, dau mai mult decât casa de marcat.
    platesc pentru oameni care ma stiau deja?
    Trimit oferta pe mail la toată lista. De unde știu că mailul a adus vânzarea?
    Experimentul ăla cu eBay care a tăiat reclamele, ce a arătat?`,
  "experimente-nereusite": `
    Câte idei de reclamă trebuie să încerc până găsesc una bună?
    Cu cât pot să cresc vânzările dacă îmi schimb pagina?
    De ce nu merge nicio idee de reclamă pe care o încerc?
    Câte teste ies bine de obicei?
    Credeam că pagina nouă o să vândă mai mult și n-a vândut. De ce?
    Câte variante de reclamă să fac?
    Am făcut cinci reclame și niciuna nu merge.
    Cât de des dă lovitura o idee nouă de reclamă?
    La ce creștere mă aștept dacă refac reclama?
    De ce pică cele mai multe idei de reclamă?
    Merită să testez o reclamă de care nu sunt sigur?
    Reclama în care am crezut cel mai mult a fost un eșec. De ce?
    Am zece idei de clipuri pentru produs. Câte o să meargă?
    De ce au picat toate variantele pe care le-am încercat?
    Din câte idei iese o reclamă bună?
    Am mizat pe o reclamă și a fost un eșec. Cum așa?
    Dacă modific pagina, cât mai mult vând?
    Am muncit mult la un clip și n-a vândut nimic.
    Tot schimb câte ceva în magazin și vânzările stau pe loc.
    Din câte lucruri pe care le încerc merge unul?
    Schimb bannere, texte și poze de un an și cifrele nu se clintesc. Fac eu ceva prost?
    Pariez tot bugetul pe un singur spot sau îl împart pe mai multe încercări ieftine?
    cat de des au dreptate expertii cand spun ca o schimbare va functiona
    Șeful e convins că ideea lui va dubla comenzile. Cum îi temperez așteptările?
    și firmele uriașe dau rateuri când încearcă noutăți?
    merita sa tin o lista cu ce am probat si n-a mers?
    Am introdus un desert nou în cofetărie, apoi altul, niciunul nu a prins.
    Consultantul garantează că ce propune el va aduce rezultate. Se poate garanta?
    Filmez opt variante de reel și sper la una. E realist?`,
  "sortare-algoritmica": `
    Am testat două reclame pe Facebook și a câștigat cea cu familia. Înseamnă că oamenii o preferă?
    Pot folosi pe site textul care a câștigat în testul de pe Facebook?
    Testul A/B de pe Facebook îmi spune ce preferă clienții?
    Facebook arată cele două reclame la aceiași oameni?
    Reclama câștigătoare pe Facebook merge și în e-mail?
    Dacă pe TikTok a câștigat clipul A, îl folosesc și pe Instagram?
    Facebook împarte corect oamenii când testez două reclame?
    A câștigat reclama cu copilul. Înseamnă că așa vor clienții?
    Reclama cu femeia merge mai bine pe Facebook. O folosesc peste tot?
    Cui arată Facebook reclama mea?
    Ce a mers la reclama de pe Instagram merge și în magazin?
    Pe Instagram a mers mai bine reclama cu băiatul. O pun și pe pagina produsului?
    Când compar două reclame pe facebook, le văd aceiași oameni?
    Textul bun de pe Facebook e bun și pe site?
    Facebook a dat aproape toți banii pe o singură reclamă. E chiar mai bună?
    Una a fost văzută mai mult de femei peste 50, cealaltă de tineri. Mai pot să le compar?
    Clipul meu cu câinele a bătut clipul cu bunicul la promovare. Îl trec și pe pliant?
    split test pe meta, publicul e acelasi la ambele?
    Platforma alege singură cui duce anunțul. Îmi strică asta comparația?
    Cum compar corect două mesaje, ca să știu de ce unul a fost mai bun?
    Titlul învingător din promovarea plătită îl scriu și pe firma magazinului?
    reclama cu gluma a iesit prima, deci lumea vrea glume?
    De ce o variantă ajunge numai la bărbați, deși am cerut același public?
    Vreau să aflu gustul clienților, nu doar ce apasă algoritmul. Cum testez?`,
  "fluctuatii-saptamanale": `
    Am schimbat poza produsului și săptămâna asta am vândut mai mult. Poza a făcut diferența?
    Cum aflu dacă schimbarea de pe pagină a ajutat?
    Luna asta am vândut mai puțin decât luna trecută. E de vină reclama nouă?
    Am schimbat titlul paginii și au crescut vânzările. De la titlu e?
    Vânzările au scăzut săptămâna asta. Ce am greșit?
    Cum compar vânzările dinainte și după ce am schimbat prețul?
    De când am pus poze noi vând mai bine. De la ele e?
    Ieri am avut 10 comenzi și azi una. Ce s-a întâmplat?
    Am schimbat descrierea și au venit mai multe comenzi. De la ea e?
    În decembrie am vândut dublu. E de la site-ul nou?
    De unde știu că nu era oricum o lună bună la vânzări?
    Vânzările sar în sus și în jos. Ce înseamnă?
    Am schimbat prețul marți și de atunci vând mai mult. E de la preț?
    Săptămâna trecută am avut 40 de comenzi, acum 25, ce am stricat?
    De când am altă poză la produs am mai multe comenzi. Poza e cauza?
    Vânzările sunt mai mici ca luna trecută. Reclama e problema?
    După reducere vând mai puțin ca înainte. De ce?
    Am pus muzică în cafenea și sâmbătă a fost plin. E meritul muzicii?
    Am repictat firma frizeriei și vin mai mulți. Cum știu că din cauza asta?
    o saptamana proasta apoi una buna, desi n-am facut nimic
    Cât timp testez vitrina nouă până trag o concluzie?
    Am dat reclamă la radio și au crescut căutările. Chiar de la spot vine?
    L-am certat pe copil după o notă mică și apoi a luat una mai mare. A mers cearta?
    Agenția zice că a dublat încasările față de anul trecut. Cum verific?
    dupa ce schimb ceva, compar cu luna dinainte sau cum fac
    Un canal cu vizualizări când sus, când jos. Mă iau după ultimul clip?`,
  "vizualizari-nu-vanzari": `
    De ce au clipurile multe vizualizări și nu vând?
    Am multe like-uri și zero vânzări.
    Am 3.000 de like-uri la reclamă și zero comenzi. E bună?
    Un clip viral aduce și clienți?
    Dacă am mulți urmăritori, vând mai mult?
    Lumea distribuie postarea, dar nu comandă nimeni.
    Contează aprecierile la o reclamă?
    Fac clipuri virale sau clipuri care vând?
    Clipul a făcut 100.000 de vizualizări și am vândut trei bucăți.
    Agenția se laudă cu câți oameni au văzut reclama. Ce ar trebui să-i cer, de fapt?
    am 40 de mii de urmaritori si abia platesc chiria la atelier
    Ce cifre să urmăresc ca să știu dacă clipurile îmi aduc bani?
    Un clip amuzant cu pisica mea a explodat, dar n-am vândut nicio pernă.
    Să cumpăr aprecieri pentru pagina de cofetărie?
    Cum aflu din care clip a venit comanda?
    inimioare multe, telefoane deloc
    Fac concurs cu „dă like și share” ca să cresc vânzările?
    Postarea cu 200 de vizualizări mi-a adus cinci clienți, cea cu 50.000 niciunul.`,
  "saturatia-reclamei": `
    De câte ori să arăt aceeași reclamă?
    Se satură lumea de reclama mea?
    Rulez aceeași reclamă de două luni. O schimb?
    Oamenii văd reclama de prea multe ori?
    Reclama mergea bine și acum nu mai merge. S-a obosit?
    Cât de des repet aceeași reclamă?
    De câte ori trebuie să vadă omul reclama?
    După cât timp schimb reclama?
    Aceeași reclamă nu mai aduce comenzi ca la început. De ce?
    Cât timp las o reclamă până o schimb?
    Lumea îmi spune că vede reclama mea peste tot.
    frecventa a ajuns la 8 si costul pe comanda creste intruna
    Am un singur clip publicitar. Mai fac două diferite sau îl țin pe ăsta?
    Reclama la radio de la noi din oraș o aud de zece ori pe zi și nu mai suport firma aia.
    Schimb doar culoarea pozei sau refac anunțul de la zero?
    Când devine enervant un spot?
    Firma mea e nouă. Se plictisesc oamenii mai repede de anunțul meu decât de al unui brand mare?
    m-am plictisit eu de reclama mea, o schimb sau o las ca inca vinde
    Pun pauză câteva zile la campanie și o reiau?
    De ce rezultatele campaniei se duc în jos după câteva săptămâni?
    La un magazin mic, la câte săptămâni schimb reclama?`,

  /* ---------- prețul și oferta ---------- */
  "momeala-pe-raft": `
    Să pun o variantă mai proastă lângă cea scumpă, ca să o vând pe cea scumpă?
    Pun o a treia variantă doar ca să pară bună cealaltă?
    Funcționează efectul de momeală la prețuri?
    Merită să adaug un pachet pe care să nu-l cumpere nimeni?
    Să bag un pachet inutil de scump, ca să pară în regulă celălalt?
    Trucul cu trei prețuri chiar păcălește oamenii?
    Pun o opțiune proastă intenționat?
    Dacă pun lângă el unul scump și prost, se vinde mai bine cel bun?
    Pun o variantă falsă în lista de prețuri?
    Dacă arăt și o variantă mai slabă, pare mai bună cea pe care o vând?
    Dacă adaug o variantă pe care n-ar lua-o nimeni, se vinde mai bine cea scumpă?
    Merge șmecheria cu un pachet pus doar ca să arate bine celălalt?
    Pun lângă produsul scump unul mai slab, ca să iasă bine primul?
    Mai ține figura cu varianta pusă de momeală?
    Exemplul cu revista: online, tipărit și amândouă la același preț. E adevărat?
    popcorn mediu aproape cat cel mare, asta chiar ma face sa-l iau pe cel mare?
    Contabilul mi-a zis să pun un abonament prost ca să fugă lumea la cel bun. Îl ascult?
    Am citit despre efectul decoy. Îl aplic la tariful de fotograf?
    Am în ofertă un pachet pe care nu-l ia nimeni. Îl scot?
    bag in meniu un vin prost si scump ca sa se vanda celalalt?
    E cinstit să arăt o opțiune pe care nici eu n-aș recomanda-o?
    Pensiune: o cameră mai mică la aproape același preț o face atrăgătoare pe cea mare?
    De ce n-a mers la mine trucul cu opțiunea asimetrică din cărți?`,
  "pachetul-mediu": `
    De ce iau clienții mereu pachetul mediu?
    Câte variante de preț să am pe pagină?
    Pachetul pe care vreau să-l vând îl pun la mijloc?
    Fac trei pachete sau două?
    Oamenii aleg de obicei varianta din mijloc?
    Lumea ia pachetul ieftin. Cum îi mut pe cel din mijloc?
    Mic, mediu, mare: merge la prețuri?
    Câte abonamente diferite să ofer?
    Câte opțiuni de preț arăt?
    Pun și o variantă foarte scumpă deasupra celorlalte două?
    Unde pun oferta pe care vreau să o aleagă lumea?
    Am două pachete. Îl fac și pe al treilea?
    Unde așez oferta pe care vreau s-o ia cei mai mulți?
    Câte variante de pachet ofer și care stă în mijloc?
    De ce aleg oamenii pachetul de mijloc?
    Am trei prețuri. Pe care îl pun în centru?
    Fac o variantă simplă, una bună și una premium?
    Cum fac pachetele de preț?
    Fac oferta cu trei variante?
    Cafea mică, medie și mare: de ce o iau toți pe cea medie?
    Sunt fotograf de nuntă și am ofertă de 300, 600 și 1.200 de euro. Pe care o vor alege mirii?
    Pe talonul de donații ce sume trec și în ce ordine?
    la vinuri clientii il evita pe cel mai ieftin si pe cel mai scump
    Vreau să se vândă tunsoarea cu spălat și masaj. Mai adaug ceva peste ea?
    basic standard premium, cum le asez
    Ar trebui să adaug la spălătoria auto un program de top, ca să pară normal cel de 60 de lei?
    Tortul de 2 kg se vinde cel mai bine, între cel de 1 și cel de 4. Coincidență?
    Fug oamenii de extreme când aleg?
    Vând mierea la borcan mic, la borcan mare sau la amândouă?
    Fac gem. Ce mărimi de borcan scot?`,
  "plusul-afisat": `
    Scriu „+20 de lei” sau prețul întreg la pachetul mare?
    Cum conving clientul să ia setul mai mare?
    Arăt diferența de preț dintre pachete sau totalul?
    Cum vând pachetul mare în loc de cel mic?
    Cum îi fac să aleagă pachetul scump?
    Cum conving oamenii să ia 3 bucăți în loc de una?
    Scriu cât costă în plus pachetul complet?
    Cum îi fac pe clienți să cheltuie mai mult?
    Cât scriu în plus la varianta mare?
    Vreau să vând seturi, nu bucăți. Cum le arăt?
    Clienții iau mereu varianta mică. Cum îi fac s-o ia pe cea mare?
    La pachetul mare arăt doar cât e în plus?
    Cum îl fac pe client să treacă la pachetul mai mare?
    La pachetul mare trec diferența sau suma întreagă?
    Scriu doar cât mai adaugă la varianta mare?
    Ce nu se vinde îl pun în set cu altceva?
    Albumul foto de 30 de pagini e cu 90 de lei peste cel de 20. Cum trec asta în ofertă?
    meniul mare „doar 5 lei in plus”, de ce ma prinde mereu?
    Spăl mașina la exterior sau complet: scriu cât adaugă interiorul?
    Mirii aleg pachetul de bază. Cum prezint varianta cu fum și lumini?
    La cafea, scriu „mare: +3 lei” pe tablă?
    Vreau să crească valoarea coșului la tricouri. Ce afișez lângă cutia de șase?
    Abonamentul de 12 ședințe îl prezint ca supliment față de cel de 8?
    camera cu balcon, pun pretul total sau „inca 40 de lei pe noapte”?
    E cinstit să afișez numai suplimentul, fără total?`,
  "lei-pe-zi": `
    E bine să scriu „doar 2 lei pe zi” în reclamă?
    Pot să spun „cât o cafea pe zi” la un abonament sau la o rată?
    Scriu prețul pe zi sau pe lună la abonament?
    E în regulă să zic că e cât o cafea pe zi?
    1 leu pe zi sună mai bine decât 365 pe an?
    Împart prețul la zile ca să pară mic?
    Zic 300 pe lună sau 10 pe zi?
    „Mai puțin de un leu pe zi” sună bine?
    Cum fac un preț mare să pară mic?
    Rata zilnică sau lunară în reclamă?
    Pot să zic „3 lei pe zi” în loc de „90 pe lună”?
    Spun că produsul costă 2 lei pe zi?
    Compar rata cu prețul unei cafele?
    Cotizația la sală e 1.200 pe an. Zic „trei lei și ceva zilnic”?
    Cum îi conving pe oameni să pună bani deoparte puțin câte puțin?
    la donatii cer 1 leu in fiecare zi sau 30 o data
    Asigurarea pare scumpă pe an. O sparg pe zile?
    E o păcăleală să arăt numai cât vine ziua de abonament?
    Meditațiile costă 400 lunar. Le socotesc părinților pe zi?
    Ce sună mai ușor de dus: o sumă mică zilnic sau una mare rar?
    trec si totalul langa pretul pe zi?
    Mâncare gătită la abonament: afișez costul pe săptămână sau pe fiecare zi?`,
  "taxe-desprinse": `
    Scriu montajul și transportul separat sau totul într-un singur preț?
    Pun transportul inclus în preț sau separat?
    Arăt prețul pe bucăți, cu montaj și livrare, sau totalul?
    Defalc prețul în ofertă?
    Scriu 900 + 150 montaj sau 1.050 cu tot?
    Detaliez prețul pe componente?
    Livrarea o bag în preț?
    Trec manopera separat de materiale?
    Pun TVA-ul și transportul în preț?
    Scriu pe ofertă fiecare cost în parte?
    Clientul vrea să știe din ce e făcut prețul, îi desfac suma?
    Pun montajul și livrarea pe rânduri diferite sau dau un singur total?
    Pensiunea cere separat curățenia. Se supără turiștii?
    taxa de ambalare 5 lei, o scriu sau o ascund in pret
    În deviz trec totalul primul sau la sfârșit?
    Clientul s-a enervat când a văzut „taxă de procesare” pe factură.
    Sunt instalator. Pun deplasarea pe rând separat?
    Biletul de avion pare ieftin și apoi se adună bagaj, loc, taxe. De ce e așa?
    Nuntă: scriu formația, sunetul și drumul fiecare cu suma lui?
    in cate bucati impart suma din oferta fara sa zapacesc omul
    Service auto: piese atât, muncă atât sau o sumă la un loc?`,
  "scump-si-bun": `
    Dacă pun un preț mai mare, o să pară produsul mai bun?
    Dacă e prea ieftin, o să creadă lumea că e prost?
    Un preț mare face produsul să pară de calitate?
    Cum justific un preț mai mare decât la alții?
    Dacă scad prețul, o să creadă că e o prostie?
    Dacă fac des reduceri, pare marfa mai slabă?
    Cum explic că sunt mai scump ca ceilalți?
    Produsul ieftin pare de proastă calitate?
    Clientul zice că e prea scump. Ce îi spun?
    Clienții mi se plâng că e prea scump. Ce le zic?
    Cât de scump trebuie să fiu ca să par serios?
    Un produs de lux trebuie să fie scump?
    Mi se pare că lumea nu are încredere fiindcă sunt prea ieftin. Ridic prețul?
    Se vinde mai bine dacă pare de lux?
    Dacă scumpesc produsul, o să creadă lumea că e mai bun?
    Pare mai ieftin și mai prost dacă îl pun la reducere?
    Mi-e frică să cresc prețurile, ca să nu-mi plece clienții.
    Dacă mă scumpesc, mă iau clienții mai în serios?
    Alții vând același lucru mai ieftin. Cum le explic oamenilor prețul meu?
    Mi se spune că la supermarket e mult mai ieftin. Ce le răspund?
    Clientul zice că un clip costă prea mult. Ce îi răspund?
    Prețul meu e mic. Par slab?
    Cum răspund când zic oamenii că e scump?
    Concurența e mai ieftină ca mine. Ce fac?
    Vinul scump chiar are gust mai bun sau ni se pare?
    O pastilă mai scumpă își face treaba mai bine, din cap?
    Dau meditații cu 50 de lei ora și părinții se uită ciudat că e așa puțin.
    de ce credem ca ce costa mult e si de calitate
    Am ieftinit cremele făcute în casă și au început să mă întrebe dacă sunt expirate.
    Mierea mea e dublu față de raft. Ce pun lângă etichetă?
    Mă tocmesc toți, zic că la altul e jumate. Cum îmi apăr tariful?
    pret de lux la o cafenea mica, se intoarce lumea?
    Se simte diferența între un parfum ieftin și unul scump dacă nu vezi prețul?
    De ce ia lumea de la altul, dacă la mine costă mai puțin?
    Am cel mai mic preț din zonă și tot la concurență se duc.
    Mă întreabă cât costă, le spun și pe urmă tac. Unde greșesc?
    Aud suma și nu mai răspund la mesaj. De ce?
    Mi se zice că la altul e pe jumătate. Ce răspund?
    Vecinul de peste drum e mai scump, dar are mai mulți clienți. De ce?
    Fiecare client îmi cere reducere. Cum țin de preț?`,
  "fara-bancnote": `
    Cumpără lumea mai mult dacă primesc plata cu cardul?
    Să iau POS la magazin?
    Merită să accept plata cu cardul?
    Clienții cheltuie mai mult cu cardul decât cu cash?
    Pierd clienți dacă nu am card?
    Plata cu telefonul ajută vânzările?
    Iau doar cash. E o problemă?
    Numerar sau card la livrare?
    Primesc doar plata online?
    Merită comisionul pentru plata cu cardul?
    Oamenii dau mai ușor banii când plătesc cu cardul?
    Vând mai mult dacă pot plăti cu cardul?
    Îmi iau terminal de plată pentru tarabă?
    Iau aparat de plată la târg? Vând mai mult așa?
    Imi fug banii de pe card si nu stiu pe ce
    Ca să fac economie, scot bani gheață la început de lună?
    Cutia cu bancnote de la biserică sau un cititor de carduri la donații?
    De când plătesc cu ceasul parcă dau mai mult pe prostii.
    contactless la frizerie, creste bonul?
    Adolescentului îi dau bani în mână sau card de buzunar?
    Vând brânză la piață și mulți n-au mărunțiș. Pun aparat?
    E adevărat că bancnotele te dor mai tare când le dai din mână?
    Metoda plicurilor cu bani pentru cheltuieli are vreo bază?`,
  "brelocul-din-pachet": `
    Să adaug un cadou mic în pachet ca să pară mai valoros?
    Ce pun în titlul pachetului și ce las ca surpriză?
    Pun și un breloc gratis lângă produs?
    Cadoul mic din colet scade valoarea pachetului?
    Ce trec în titlul setului?
    Ofer și o pungă de pânză cadou la set?
    Bonusurile mici ajută pachetul?
    Să mai bag ceva mic în cutie, ca să pară mai mult?
    Umplu pachetul cu lucruri mici?
    Ce arăt în poza setului?
    Dacă trec și mărunțișurile în ofertă, pare mai bogată?
    Bag și un mic cadou în pachet. Pare mai valoros?
    Ce scriu în numele pachetului și ce țin surpriză?
    Bag un magnet sau un sticker pe lângă produs?
    Pun o mostră lângă produs, ca omul să simtă că primește mai mult?
    Mai pun și o felicitare în cutie, sau strică?
    Trei borcane bune și unul mai prost în coșul cadou. Îl scot pe ultimul?
    La cursul video adaug și un PDF subțire. Ieftinește oferta?
    vand un set de vase, doua sunt ciobite, le las gratis?
    Din albumul de nuntă fac cadou și un CD cu poze slabe. Îl mai anunț?
    De ce pare mai ieftin un set cu mai multe piese?
    Înșir toate accesoriile din trusă sau numai sculele serioase?
    Un ceai ieftin lângă o ceașcă fină strică impresia?
    pachetul mare langa cel mic pe aceeasi pagina, se vede ca e mai avantajos?
    Laud și pixul primit la agendă ori tac din gură despre el?
    Pun ceva mic și neașteptat în colet de sărbători?
    Bag un cadou în fiecare comandă de sărbători?`,
  "reducere-in-lei": `
    Scriu reducerea în procente sau în lei?
    E adevărată regula lui 100?
    -20% sau -100 de lei, ce scriu?
    Reducerea o trec în procente ori ca sumă?
    Cum arăt reducerea la un produs de 800 de lei?
    Scriu „economisești 50 de lei” sau 10%?
    Ce sună mai bine, 30% sau 90 de lei reducere?
    Cum scriu reducerea pe poză?
    Cum scriu o reducere ca să pară mare?
    Minus 50 de lei sau minus 10 la sută?
    La un produs de 1.200 de lei scriu -15% sau -180 de lei?
    Reducerea o arăt ca procent?
    Trec reducerea ca procent sau ca sumă?
    Pun -20% sau -30 de lei la reducere?
    Mobilă de 3.000 cu zece la sută mai puțin. Cum formulez ca să impresioneze?
    la un sapun de 20 de lei scriu 25% sau 5 lei?
    Afiș în vitrină: loc doar pentru un număr. Pun suma sau semnul de procent?
    Tai prețul vechi și îl scriu pe cel nou. Mai adaug și cât economisește?
    Oamenii nu știu să calculeze 15% din 640. Le fac eu socoteala?
    ofer 300 lei discount la aparatul dentar, sau zic 10%?
    Mai vechi 500, acum 350. Ajunge atât?
    De ce magazinele scriu când „-40%”, când „-200 lei”?
    Reducere mică la un curs de 900 de lei, în ce formă pare mai consistentă?`,
  "trial-abonament": `
    Câte zile de probă gratuită să dau la aplicație sau la curs?
    Cât să țină perioada de probă?
    7 zile gratis sau 30?
    Dau o lună gratis la abonament?
    Cât timp las omul să încerce gratis aplicația?
    Prima lună gratuită, merge?
    Perioadă de test gratuit pentru curs, câte zile?
    Proba gratuită aduce clienți care plătesc?
    Lumea ia proba gratuită și nu plătește apoi.
    Dau acces gratuit o săptămână?
    Dau două săptămâni gratis la program sau o lună?
    Cât de lungă fac proba gratuită la cursul meu?
    Cât folosește omul gratis aplicația până plătește?
    Cât timp las aplicația moca până cer bani?
    Cât îl las pe om să folosească programul fără bani?
    Cât să dureze proba, ca să mi se aboneze lumea?
    Platforma mea de lecții de pian: las deschis gratis trei zile, o săptămână sau mai mult?
    Cer cardul de la început la perioada de încercare?
    multi uita sa anuleze dupa trial, pe asta se bazeaza?
    Cei care testează programul intră în prima zi și apoi dispar până la expirare.
    trial scurt sau trial lung
    Un termen de încercare prea generos îi face pe oameni leneși?
    Ce le scriu în prima zi celor care și-au făcut cont de probă?
    La softul de facturare, încercarea fără plată durează 60 de zile. E prea mult?
    Cum trec utilizatorii de la varianta de test la cea cu plată?`,
  "cod-pentru-cos": `
    Cui dau reducerea mare, clienților noi sau celor vechi?
    Dau voucher celor cu coșul abandonat?
    Reducere pentru clienți noi sau pentru cei fideli?
    Să trimit cupon cui n-a terminat comanda?
    Le dau 10% celor care n-au terminat comanda?
    Ce reducere dau unui client nou?
    Îi conving cu o reducere să termine comanda?
    Să dau reducere la prima comandă?
    Clienții vechi primesc și ei reducere?
    Merită să dau reducere cuiva care era gata să cumpere?
    Clientul a umplut coșul și a plecat. Îi dau o reducere?
    Merită să le ofer un cupon clienților vechi?
    Le trimit o reducere celor care și-au uitat produsele în coș?
    Cine merită reducerea, clientul nou sau cel vechi?
    trimit sms a doua zi celor care n-au finalizat, cu sau fara discount?
    Dacă dau mereu cupon la coșurile părăsite, se învață oamenii să aștepte?
    Un simplu „ai uitat ceva” e destul sau trebuie și un procent?
    Pierd bani dacă ofer 15% unuia care era aproape hotărât?
    După cât timp îi scriu celui care s-a oprit înainte de plată?
    las produse in cos intentionat ca sa primesc voucher, patesc asta si clientii mei?
    Reducerile dese îi strică pe cumpărătorii fideli?
    Cineva și-a ales cizmele, a completat adresa și a dispărut. Îi trimit o ofertă?
    Ce adaos trebuie să am ca să-mi permit un cupon de recuperare a comenzii?`,
  "suta-rotunda": `
    Vând ceva la mâna a doua: pun 500 de lei sau 485?
    Pun 500 sau 485 de lei la un anunț negociabil?
    Vreau să vând repede ceva folosit. Cum pun prețul?
    Cum pun prețul la un anunț pe OLX?
    1.000 de lei fix sau 980 negociabil?
    Vând mașina. Pun preț rotund?
    Vând bicicleta, 800 sau 789?
    Ce sumă pun la un telefon vechi, ca să plece repede?
    Pun la vânzare un aparat folosit. Cât cer?
    Scriu prețul „negociabil” sau fix?
    La un apartament pun preț exact sau rotund?
    Vând canapeaua pe OLX. 700 sau 685 de lei?
    Dau mașina, pun 4.500 sau 4.480 euro?
    La ceva second hand cer 500 sau 485?
    Știu că o să se tocmească. Ce sumă scriu în anunț?
    Anunțul e negociabil. 500 sau 485?
    Cum stabilesc prețul la un lucru folosit de care vreau să scap repede?
    Vând căruciorul copilului. Cer 600 fix și mai las?
    m-au tocmit la sange pe drujba, am pus pret gresit?
    Trimit o ofertă de zugrăveală: 1.840 sau „cam 2.000”?
    Dau garsoniera, vreau s-o iau cât mai scumpă. Ce cifră trec?
    Un preț ca 1.137 îi face să negocieze mai puțin?
    Licitație între mai mulți doritori pentru un tablou vechi. De la cât pornesc?
    De ce primesc oferte atât de mici la anunțul cu pianul?
    cer 3000 pe tractoras dar accept 2700, cum scriu
    Colecționarii se uită ciudat când cer 219 pe o monedă. De ce?`,
  "cost-ascuns": `
    Să ascund taxa de livrare până la final?
    De ce intră lumea pe site și nu cumpără nimeni?
    Vin oameni pe site, dar nu comandă nimeni. De ce?
    De ce abandonează lumea coșul?
    De ce pleacă oamenii din coș?
    Cât să coste livrarea?
    E bine să arăt prețul în reclamă?
    Să pun prețul la vedere în postare?
    Scriu prețul în anunț sau îl zic doar în privat?
    Spun prețurile pe față sau scriu „detalii în mesaj privat”?
    Când îi spun omului cât costă transportul?
    Pun „preț în privat” la postare?
    Aflu că oamenii pleacă la ultimul pas, când văd costul. Ce fac?
    Clienții intră pe site și nu cumpără nimic. Ce îi sperie?
    Pun prețul pe Facebook sau îl dau în privat?
    Clienții vin pe site, pun în coș și nu cumpără.
    Scriu prețul chiar în reclamă?
    Am găsit cazare ieftină și la plată a apărut taxa de curățenie. E legal?
    de ce apar taxe in plus abia cand bag cardul
    TVA-ul îl includ de la început sau îl adaug pe factură la urmă?
    Le spun mirilor de la prima discuție că deplasarea se plătește separat?
    Biletul era 80 de lei și la sfârșit m-a costat 103. Au voie?
    Pun tarifele pe site-ul cabinetului sau le zic să sune?
    Comision de rezervare: îl trec lângă tarif sau îl las pentru ultima pagină?
    clientul s-a suparat ca manopera nu era in pretul spus la telefon
    Concurența afișează preț mic și încarcă pe parcurs. Fac și eu la fel?
    Umplu coșul și pleacă înainte să plătească.
    De ce rămân coșurile la jumătate?
    adauga in cos si nu mai finalizeaza
    Pun produsele în coș, dar nu apasă pe comandă.
    clientii ajung la plata si pleaca`,
  "pret-taiat": `
    E bine să pun prețul vechi tăiat?
    Pot să pun „-50%” dacă am crescut prețul săptămâna trecută?
    Am mărit prețul și acum pun reducere. E în regulă?
    Pot să scriu „reducere” dacă am mărit prețul înainte?
    Cum arăt prețul vechi și prețul nou?
    Pun tăiat un preț pe care produsul nu l-a avut?
    De la ce preț socotesc reducerea?
    Cât de mare să fie reducerea ca să meargă?
    Arăt cât costa produsul înainte?
    Pun 200 tăiat și 149 dedesubt?
    Am voie să inventez un preț mai mare ca să pară chilipir?
    Mă amendează cineva pentru o ofertă cu preț de dinainte fals?
    legea aia cu 30 de zile la promotii
    Cum calculez procentul dacă în ultima lună am avut două prețuri?
    Scriu „era 80, acum 75” sau diferența e prea mică?
    De ce mă bucur când văd o cifră barată cu roșu?
    Magazinul scumpește în octombrie și ieftinește în noiembrie. E legal?
    Îmi trebuie dovezi cu prețurile vechi la un control?
    Pe eticheta de la raft trec și cât era săptămâna trecută?`,
  "cel-mult-cateva-reduceri": `
    La câte produse să pun reducere?
    Dacă pun tot magazinul la reducere, mai are efect?
    E rău să am reduceri tot timpul?
    Pun eticheta de promoție pe toate produsele?
    Câte produse țin la promoție?
    Reducerile prea dese strică magazinul?
    Am mai mult de jumătate din produse la promoție. E prea mult?
    Țin promoții lună de lună. Strică?
    Pun „reducere” pe tot raftul?
    Fac reduceri de Black Friday la tot magazinul?
    Marfa veche o dau la jumătate de preț?
    Cât timp țin o reducere?
    Dau la jumătate de preț ce nu s-a vândut?
    În vitrină am „-30%” pe fiecare raion și parcă nimeni nu le mai vede.
    La câte articole din zece pun buline roșii?
    tot catalogul e plin de etichete galbene, mai conteaza vreuna?
    Dacă ieftinesc și restul rochiilor, se vând mai slab cele deja ieftinite?
    Lichidez stocul de iarnă: anunț o dată sus sau pe fiecare haină?
    Magazinul vecin are oferte non-stop și nu-l mai crede nimeni.
    Prea multe chilipiruri pe un raft se anulează între ele?
    Cât la sută din marfă poate fi la ofertă?
    Marchez drept „ofertă” doar vedetele raftului?`,
  "cifra-din-stanga": `
    99 de lei sau 100 de lei?
    Să scriu 99 lei sau 100 lei?
    Ce preț să pun la o cană făcută de mână?
    Prețurile care se termină în 9 chiar ajută?
    Cum scriu prețul ca să pară mai mic?
    Pun 49,99 sau 50?
    299 sau 300 de lei?
    Contează dacă prețul are 9 la coadă?
    Trec 29,90 sau 30 pe etichetă?
    Las prețul rotund sau cu 9 la final?
    Cum scriu prețurile în meniu?
    De ce scriu magazinele 1.999 și nu 2.000?
    kilogramul de rosii 9,99 sau 10
    Tunsoarea e 50 de lei. Câștig ceva dacă o fac 49?
    Pare 199 mult mai ieftin decât 200 sau doar cred eu?
    Am varianta mică 99 și cea mare 120 și toți rămân la cea mică.
    Trucul cu un ban mai puțin mai păcălește pe cineva?
    abonament la sala 149 sau 150
    De la 101 lei coborâm la 99, merită?
    Clienții zic că prețurile cu ,99 par ieftine și neserioase. Să le las?`,
  "zero-lei": `
    Merită să dau transport gratuit?
    Transport gratuit de la 200 de lei, e bine?
    Să dau un produs gratis la comandă?
    Transport gratuit sau reducere?
    Vine lumea dacă dau ceva gratis?
    Scriu „gratuit” în reclamă?
    Pun livrare gratuită?
    Dau mostre gratis?
    Scot taxa de livrare de tot?
    Fac transportul moca?
    Dau ceva pe gratis la fiecare comandă?
    Pun „transport gratuit” în titlul reclamei?
    Atelierul de ceramică e fără plată, s-au înscris 40 și au venit 9.
    Pun 5 lei la intrare sau las liber la eveniment?
    de ce se inghesuie lumea la orice e pe degeaba
    Cer un preț simbolic pentru prima lecție de chitară sau nu cer nimic?
    1 leu sau 0 lei, e vreo diferenta?
    Bomboanele alea de un cent din experiment, care e povestea?
    Cumpăr ceva de care n-am nevoie doar ca să prind livrarea fără bani. De ce?
    La două pizza a treia din partea casei, atrage mai mult decât un preț mai mic?
    Webinarul nu costă nimic și nu intră nimeni până la final. Pun taxă mică?`,
  "termen-limita": `
    Să pun un ceas cu numărătoare inversă pe pagină?
    Am pus oferta doar azi, dar o țin toată luna. E în regulă?
    Ultima zi de ofertă, dar o prelungesc. E bine?
    Scriu „doar azi” în fiecare zi. E bine?
    Ajută un cronometru lângă ofertă?
    Cât timp să țină oferta?
    Pun termen la ofertă?
    Merge „doar până duminică” la o reducere?
    Scriu că oferta expiră diseară?
    Grăbesc oamenii cu o dată limită?
    Pun un termen la reducere sau o las deschisă?
    Cât de mult aduce în plus o promoție care se încheie la miezul nopții?
    countdown pe site, da sau nu
    Îmi fac de rușine magazinul dacă reiau promoția care tocmai s-a terminat?
    Scriu „comandă până pe 18 ca să ajungă de Moș Nicolae”?
    Reducerile cu timp limitat chiar funcționează online?
    Înscrierile la cursul de chitară se închid duminică. Îi mobilizează asta?
    am tot vazut „mai ai 10 minute” pe un site, e o pacaleala?
    Presez cumpărătorul cu timpul sau îl ajut să-și găsească mărimea?
    Pun „numai astăzi” în titlu?
    Scriu în reclamă „până diseară”?
    Vineri am ultimele ore la săpunuri. Vând mai mult sau îmi vin mai multe retururi?`,
  scarcitate: `
    Mai sunt doar 3 bucăți. Funcționează dacă scriu asta?
    Scriu „stoc limitat”?
    Pot să zic „ultimele bucăți” dacă mai am multe?
    Arăt câte bucăți au mai rămas?
    Merge „mai sunt 2 în stoc”?
    Fac o serie limitată?
    Mai am patru locuri la curs. Le zic oamenilor?
    Scriu că au mai rămas puține?
    Zic că mai sunt două locuri libere?
    Spun că fac doar zece bucăți pe lună?
    Anunț că e ultima pereche?
    Merge „locuri limitate”?
    Mai am câteva locuri la curs. Spun asta?
    Pun un ceas care numără invers pe pagina cu oferta?
    „Oferta expiră la miezul nopții”, iar mâine o pun din nou. E ok?
    Pensiunea mea mai are o singură cameră liberă de Paști. Scriu asta în anunț?
    de ce vrea lumea mai tare un lucru cand se termina
    Am făcut doar 20 de borcane de dulceață de trandafiri. Cum anunț asta fără să par că presez?
    ultima sansa, azi e ultima zi... mai merge textul asta?
    Clienții cumpără în grabă la promoția fulger și apoi îmi trimit marfa înapoi.
    Ce scriu când s-a epuizat stocul și mai vine peste o săptămână?
    Fotografiez nunți și mai am libere două sâmbete în august. Le spun mirilor?
    Pun în titlu câte bucăți au mai rămas?
    Scriu „au rămas doar două” în anunț?`,
  "retur-usor": `
    Să ofer retur gratuit?
    Retur gratuit ajută vânzările?
    Dacă dau banii înapoi ușor, o să profite lumea?
    Câte zile de retur să dau?
    Scriu despre retur lângă buton?
    Las omul să trimită hainele înapoi pe banii mei?
    Mi-e teamă că o să primesc multe retururi dacă le fac ușoare.
    Cât timp îi las pe clienți să se răzgândească?
    Scriu mare „retur în 30 de zile”?
    Accept produsul înapoi fără întrebări?
    Cât timp îi las pe clienți să returneze?
    Clienta întreabă dacă poate schimba rochia în caz că n-o prinde. Afișez regula asta?
    daca nu le place il trimit inapoi, scriu asta mare pe pagina?
    60 de zile de probă la o saltea, mă ruinez?
    Oamenii ezită să ia pantofi online că nu-i pot proba. Cum îi liniștesc?
    Formularul de returnare are trei pagini. Îl simplific?
    Garanție „nu-ți place, îți dăm banii”, aduce comenzi?
    Cine plătește curierul când se întoarce coletul, eu sau cumpărătorul?
    am termen de 14 zile, daca il fac 30 vin mai multe pachete inapoi?
    Ce trebuie să scriu despre dreptul de retragere, la ce e obligat un magazin online?`,
  "protocol-optiuni": `
    Câte produse să pun pe pagină?
    Prea multe variante încurcă omul?
    Câte feluri trec în meniu?
    Meniul are zeci de feluri. Tai din ele?
    Câte culori să am la același produs?
    Reduc numărul de produse din magazin?
    Câte modele de produs arăt?
    Se pierde omul în prea multe produse?
    Am vreo 60 de feluri de săpun. Sunt prea multe?
    Las omului trei modele sau douăzeci?
    Scot din sortiment ce se vinde greu?
    Clientul nu se hotărăște, are prea multe de ales.
    Meniu lung sau meniu scurt?
    Meniu cu 6 feluri sau cu 30?
    Renunț la o parte din produse?
    Câte lucruri bag într-un pachet?
    Meniul site-ului are prea multe pagini?
    experimentul cu gemurile din supermarket, 24 sau 6
    Cofetăria are 40 de sortimente de prăjituri. Le e greu oamenilor să aleagă?
    Trimit mirilor trei pachete foto sau zece?
    la vopsea am un paletar cu sute de nuante si lumea pleaca fara nimic
    Câți furnizori de gresie îi propun clientului la renovare?
    De ce stau o oră să aleg un film și până la urmă nu mă uit la nimic?
    Oferta de cursuri are 15 grupe. O scurtez sau doar o ordonez mai bine?
    E un mit că alegerea multă paralizează?
    Câte recomandări dau pe mesaj cuiva care m-a întrebat de un cadou?
    Las mai puține produse?
    Tai din sortiment?
    Scot din produse?
    Fac un singur meniu al zilei sau dau trei la alegere?
    La prânz ajunge un singur meniu?
    Restaurantul meu are un singur meniu de prânz. Mai adaug unul?`,

  /* ---------- căutările, titlurile și pagina ---------- */
  "ecoul-interogarii": `
    Ce scriu în titlul reclamei de pe Google?
    Ce cuvinte pun în titlul anunțului Google?
    Cum scriu titlurile la Google Ads?
    Repet cuvintele căutate în titlu?
    Cum fac titluri care să apară când caută lumea rucsac?
    Titlurile de Google trebuie să aibă cuvântul-cheie?
    Ce scriu în anunțul din căutări?
    Cum fac să se potrivească reclama cu ce caută omul?
    Pun numele produsului în titlul reclamei de pe Google?
    Fac anunț pe Google pentru „pantofi de alergare”. Pun fix cuvintele astea în titlu?
    Ce trec în titluri ca să mi se potrivească anunțul cu ce scrie omul în google?
    Ce titlu dau reclamei din Google?
    Titlul să aibă fix vorbele căutate de om?
    Omul tastează ceva în căutare. Reclama mea trebuie să spună la fel?
    Oamenii tastează „instalator urgențe Cluj”. Așa îmi botez pagina?
    Colecția se cheamă „Boema”, dar lumea caută „rochie de in”. Ce nume afișez?
    apar in cautari dar nu apasa nimeni pe mine
    Pun vorbele din căutare în titlu sau în textul mic de dedesubt?
    Ce subiect dau unui răspuns la mailul în care omul m-a întrebat de transport?
    Cum numesc clipul ca să-l găsească cine caută „cum repar robinetul”?
    keywords in headline la reclame, conteaza?
    Cabinet stomatologic: scriu „Zâmbete sănătoase” sau „detartraj preț”?
    Am cincisprezece titluri de completat la anunț. Le fac pe toate la fel?`,
  "titluri-vagi": `
    Merge un titlu misterios, care te face curios?
    Titlu clickbait sau titlu clar?
    Las ceva nespus în titlu, ca să intre lumea?
    Să fac titlul cu suspans?
    Să nu spun tot în titlu?
    Titlu de genul „nu o să crezi ce a urmat”?
    Un titlu care lasă omul în ceață e bun?
    Un titlu care nu spune tot aduce mai multe clicuri?
    Cât ascund în titlu?
    Las titlul puțin neclar ca să dea lumea click?
    Pun întrebare sau afirmație în titlu?
    E bun un titlu care stârnește curiozitatea?
    Merge titlul sub formă de întrebare?
    Ce scriu la titlul clipului de pe YouTube, spun rezultatul sau îl păstrez?
    am pus la articol „Ce am descoperit ieri” si nu intra nimeni
    Subiectul mailului: „Ceva pentru tine” sau „Torturi cu 20% mai ieftine”?
    Dacă dau tot răspunsul în titlu, mai deschide cineva articolul?
    Ziarele astea cu „Medicii sunt șocați” de ce scriu așa?
    Cum numesc episodul de podcast ca să fie clar, dar să mai aibă ceva de aflat?
    titlu prea lamurit sau prea ascuns, unde e mijlocul?
    La o reclamă plătită las titlul enigmatic? Dau bani pe clicuri de curioși.
    Mă tem că titlul meu e momeală și se simt păcăliți.`,
  "ghicitul-titlurilor": `
    Cum aflu care titlu e cel mai bun?
    Câte titluri diferite scriu pentru o reclamă Google?
    Un program mi-a dat nota 92 la titlu. Mă iau după ea?
    Cum aleg între două titluri?
    Care titlu o să meargă mai bine? Pot să știu dinainte?
    Câte titluri să probez?
    Pun ChatGPT să-mi aleagă titlul?
    Am cinci titluri. Pe care îl pun?
    Îmi dau seama singur ce titlu merge?
    Cum testez titlurile?
    Cât lucrez la un singur titlu?
    Am scris trei titluri și nu știu pe care să-l pun. Cum hotărăsc?
    Un AI îmi dă note la titluri, mă iau după el?
    Cum îmi dau seama care titlu câștigă?
    Un site mi-a notat titlul cu 92 din 100. Îl cred?
    Plătesc un copywriter cu experiență. El știe sigur ce titlu prinde?
    am intrebat zece prieteni care titlu le place, ma iau dupa ei?
    Redactorul-șef alege mereu titlul după fler. Nimerește mai des decât o monedă?
    Trimit newsletterul cu două subiecte diferite la bucăți din listă?
    soția vrea un titlu, eu altul, cine are dreptate
    Inteligența artificială poate prezice câte clicuri strânge un titlu?
    Specialiștii în marketing greșesc și ei când aleg textul?
    Stau o săptămână să șlefuiesc un nume de articol. Merită sau scriu mai multe la repezeală?
    Am ales titlul din instinct și a ieșit pe dos decât mă așteptam.`,
  "cernerea-clicurilor": `
    Am multe clicuri pe Google și aproape nicio comandă. Ce schimb în text?
    Scriu „Comandă acum” în reclamă?
    Am clicuri din Google Ads, dar nu comandă nimeni.
    Scriu „comandă acum” în anunț?
    Cum fac să dea click doar cine chiar cumpără?
    Cum opresc clicurile de la oameni care nu cumpără?
    Ce text pun la Google ca să vină doar cine vrea să cumpere?
    „Cumpără acum” ajută în anunț?
    Vreau cumpărători, nu gură-cască, la reclama pe Google.
    Ce scriu în anunț ca să cumpere, nu doar să intre?
    Pun prețul în anunțul de pe Google, ca să nu mai apese cine n-are bani?
    Cum țin curioșii departe de reclama mea?
    Pe google intră mulți din anunț, dar nu cumpără. Schimb textul?
    Scriu prețul în anunțul google ca să nu intre curioșii?
    Pe Google plătesc multe clicuri și vând foarte puțin. Ce rescriu?
    Rata de clic e mare și vânzările mici la anunțul de căutare.
    Scriu în anunț „recomandat de medici” sau explic de ce ajută salteaua?
    Anunțul cu cifre atrage mulți, dar din ăștia cumpără unul la sută.
    ma suna lumea din reclama de pe google doar sa intrebe, nu sa repare masina
    Mai puține clicuri, dar mai multe cereri de ofertă: e bine așa?
    Ce titlu aleg la Google Ads pentru instalații, unul care atrage sau unul care lămurește?
    dau 5 lei pe fiecare apasare si nu iese nimic, ce fac cu titlul
    Mă uit la CTR sau la cât mă costă o comandă?
    Pun „sună acum” în anunțul de căutare al cabinetului sau spun ce problemă rezolv?`,
  "treapta-licitata": `
    Merită să plătesc ca să fiu primul pe Google?
    Suntem pe locul trei în căutări. Pierdem mult?
    Trebuie să fiu pe primul loc în Google?
    Cât contează poziția reclamei în căutări?
    Plătesc mai mult pe clic ca să urc mai sus?
    Apar pe locul 5 la Google. Plătesc mai mult?
    Cât de sus trebuie să apară anunțul meu pe Google?
    Locul întâi la căutări aduce mai multe vânzări?
    Cât dau pe un clic ca să apar sus?
    Reclama mea apare jos în Google. E grav?
    Reclama mea e a doua sau a treia în listă. Contează?
    Apar al patrulea la căutare. Să ridic suma pe clic?
    Cât câștig dacă sunt primul în rezultatele plătite?
    Contează să ies primul în Google?
    Concurentul e deasupra mea la reclame. Mă bat cu el pe bani?
    Agenția îmi cere buget dublu ca să fiu capul listei.
    am coborat o pozitie si platesc mai putin, pierd clienti?
    Merită un anunț promovat în vârful site-ului de imobiliare?
    Pensiunea mea e nouă. Dau bani pentru locul de sus?
    Cât la sută din oameni apasă pe primul rezultat?
    de pe 3 pe 2 in google ads, se simte la comenzi?
    Licitez agresiv la cuvinte sau mă uit la costul pe comandă?
    Cei din fruntea paginii vând mai mult pentru că stau acolo sau pentru că sunt buni?`,
  "brand-licitat": `
    Are rost să plătesc reclamă pe numele firmei mele?
    Un concurent apare deasupra mea când mă caută lumea pe nume. Ce fac?
    Să fac reclamă Google pe numele meu?
    Concurența licitează pe numele firmei mele. Ce fac?
    Când mă caută cineva pe Google apare altă firmă prima. Ce fac?
    Apar gratis când scrie cineva numele magazinului pe Google. Mai plătesc?
    Altă firmă folosește numele meu în Google Ads.
    Licitez pe propriul brand?
    Dau bani ca să apar când îmi scriu oamenii numele în Google?
    Altul cumpără reclamă pe numele magazinului meu.
    Mă găsesc oamenii oricum când îmi scriu numele. Mai dau bani pe reclama asta?
    Un competitor își face reclamă pe marca mea, trebuie să fac și eu?
    Dau bani pe Google ca să apar la numele magazinului meu?
    Când îmi caută cineva firma, apare un concurent primul. Cum reacționez?
    Plătesc 300 de lei pe lună pe căutările cu numele cabinetului meu. E bani aruncați?
    concurentul de peste drum iese primul cand scriu pensiunea mea
    Un rival mi-a pus marca în anunțul lui sponsorizat. Câți clienți îmi ia?
    Dacă scot anunțul plătit pe denumirea firmei, mai intră lumea pe rezultatul gratuit?
    Agenția ține campanie de brand și se laudă cu ea. O opresc?
    Sunt primul la rezultate când mă cauți. De ce mai apare și anunțul meu sus?
    Cât de des verific cine se afișează deasupra firmei mele?
    Mut bugetul de la numele meu la „reparații frigidere”?
    ce scriu in anunt cand altii se baga peste numele meu`,
  "mentiunea-sponsorizat": `
    Fuge lumea când vede că scrie „Sponsorizat”?
    Se vede că e reclamă. Mai dă cineva click?
    Trebuie să scriu că postarea e plătită?
    Lumea evită rezultatele sponsorizate?
    Scriu „publicitate” la postarea cu influencerul?
    Pierd clicuri dacă se vede eticheta de reclamă?
    Un site vrea bani ca să mă pună pe primul loc în top. E în regulă?
    Ascund faptul că e reclamă?
    Omul fuge dacă știe că am plătit locul din listă?
    Dacă scrie „reclamă” deasupra, mai apasă cineva?
    Influencerul trebuie să spună că l-am plătit?
    Îi alungă pe oameni cuvântul „Sponsorizat”?
    Mi-au oferit un loc în top fără să spună că am plătit. E bine să zic da?
    Influencerița nu vrea să scrie că e plătită. Are voie?
    Bloggerița trebuie să spună că a primit produsul gratis de la mine?
    Când caut un restaurant pe net, sar peste primele, că-s plătite. Toți fac așa?
    ad sau anunt langa link, strica?
    Mai bine apar organic decât cu plată, ca să nu mă ocolească lumea?
    Portalul de nunți îmi vinde poziția de sus și mă marchează ca promovat. Pierd miri?
    bifez parteneriat plătit la reel sau nu mai bine tac
    Apare scris că e anunț plătit. Mă sună mai puțini?
    Un ghid turistic îmi oferă articol advertorial despre pensiune. Cer să fie marcat?
    Mă deranjează mențiunea „promovat” de sub postarea mea. O pot face mai puțin vizibilă?
    sunt nou in oras, reclama marcata ma ajuta sau ma face de ras?`,
  "retargeting-dinamic": `
    Ce reclamă le arăt celor care au fost pe site și n-au cumpărat?
    Cum fac remarketing la cei care au vizitat site-ul?
    Le arăt același produs din nou sau altele?
    Ce reclamă arăt cui a intrat pe site și a plecat?
    Cum îi readuc pe cei care s-au uitat la un produs?
    Reclamă cu exact rucsacul pe care l-a văzut?
    Urmăresc cu reclame pe cine a intrat pe site?
    Îi arăt din nou papucii la care s-a uitat?
    Cât timp îl urmăresc cu reclame pe un vizitator?
    Ce le arăt celor care s-au uitat la pantofi și au ieșit de pe site?
    Îi mai urmăresc cu reclama la produsul pe care l-au văzut?
    Au intrat pe site și au plecat fără să ia nimic. Ce reclamă le dau?
    Le arăt fix produsul văzut sau mai multe produse?
    S-a uitat la o pereche de cizme. Îi arăt tot cizmele alea?
    m-am uitat la o canapea si acum o vad peste tot, chiar functioneaza?
    Remarketing cu produsul exact sau cu toată categoria?
    Cineva a căutat cazare la mine și n-a rezervat. Îi arăt aceeași cameră sau pensiunea în general?
    După câte zile nu mai are sens să-l mai urmăresc cu bannere?
    E deranjant să-i apară omului fix rochia la care s-a uitat ieri?
    Celor care au pus în coș le arăt altceva decât celor care doar au răsfoit?
    Reclame dinamice din catalog, merită pentru un magazin mic?
    omul compara mai multe modele de bicicleta, ce reclama ii dau dupa aia?
    Vizitatorul m-a găsit o dată și n-a revenit. Îi reamintesc brandul sau modelul?`,
  "reamintire-grabita": `
    Când trimit mesajul pentru coșul abandonat?
    Clientul a zis că se mai gândește. Când îi scriu din nou?
    La cât timp trimit mail după ce au lăsat coșul?
    După câte ore le scriu celor care n-au finalizat comanda?
    Când revin la un client care a zis că se gândește?
    Cât de repede scriu după ce a plecat din coș?
    Trimit mesajul de coș imediat sau a doua zi?
    Clientul zice că se gândește. Cât aștept?
    Îi scriu imediat celui care a lăsat coșul?
    Peste câte zile îl întreb pe client dacă s-a hotărât?
    După cât timp îi dau mesaj celui care n-a terminat comanda?
    La cât timp scriu cuiva care a abandonat coșul?
    Clientul „se mai gândește”. Când revin la el?
    Omul a pus ghetele în coș și a închis pagina. Îl bat la cap azi?
    Programul de mailuri trimite automat la 30 de minute după abandon. Îl las așa?
    i-am dat oferta la bucatarie, a zis ca vorbeste cu sotia. cand sun?
    Îl sperii dacă îi amintesc prea curând de ce a lăsat necumpărat?
    Au trecut cinci zile de când a renunțat la plată. Mai are sens un mesaj?
    Câte remindere trimit pentru un coș uitat?
    mail la o ora sau la 24 de ore
    A început rezervarea la pensiune și s-a oprit la jumătate. După cât îi scriu?
    Vânzătorul meu îi hărțuiește imediat pe cei nehotărâți. Să mai aștepte?
    Clientul s-a luat pe gânduri. Cu ce încep mesajul către el?
    Ce îi scriu celui care a zis că se mai gândește?`,
  "personalizare-vizibila": `
    Pot să scriu în reclamă orașul și vârsta omului?
    E ciudat dacă reclama spune vârsta omului?
    Cât de personalizată să fie reclama?
    Oamenii se sperie când reclama știe prea multe despre ei?
    Să le zic în reclamă că știu că sunt din Cluj?
    Reclama prea țintită deranjează?
    Cum folosesc datele clienților fără să îi sperii?
    Îi spun omului pe nume în reclamă?
    Reclama arată exact ce a căutat omul. Nu e prea mult?
    Scriu în reclamă „pentru mămicile din Iași”?
    Se supără lumea dacă reclama pare că știe ce au căutat?
    Am voie să scriu în reclamă vârsta și orașul celui care o vede?
    De ce li se pare oamenilor că îi urmăresc reclamele?
    Am primit o reclamă cu pantofii la care m-am uitat ieri și m-am speriat.
    stiu ziua de nastere a clientilor, o folosesc in reclama?
    Scriu „pentru tine, Andreea” la începutul reclamei?
    Aceeași reclamă la toți sau una făcută pentru fiecare grup?
    Sunt veterinar. Trimit anunțuri diferite la stăpâni de pisici și de câini?
    De unde știu ăștia că sunt gravidă? Așa m-a întrebat o clientă.
    Clientele mi-au spus mărimea. Cum mă folosesc de ea fără să par că spionez?
    reclama care ma urmareste peste tot, imi pica prost
    Ce date cer la înscriere și cum explic la ce le folosesc?`,
  "cincizeci-de-milisecunde": `
    Îmi refac site-ul. O să vând mai mult dacă arată mai frumos?
    Ce culoare pun la butonul de cumpărare?
    Un site mai frumos vinde mai mult?
    Merită să plătesc un designer pentru site?
    Contează culoarea butonului?
    Cât de repede își face omul o părere despre pagină?
    Îmi trebuie un site arătos ca să vând?
    Schimb tema magazinului online. Ajută?
    Buton verde sau roșu?
    Contează cum arată magazinul online?
    Refac aspectul paginii?
    Site-ul meu e cam urât. Pierd vânzări din cauza asta?
    Îmi fac site nou, mai frumos. Cresc vânzările?
    Butonul de comandă ce culoare să aibă?
    Site-ul meu arată vechi. Dacă îl refac, vând mai mult?
    Contează ce vede omul când intră prima dată pe site?
    De ce închid un site din prima, înainte să citesc ceva?
    Am dat 3.000 de euro pe redesign și încasările au rămas la fel.
    prima impresie la un website
    Prefer pagina simplă, albă, sau una plină de bannere și animații?
    Webdesignerul insistă pe un aspect original, nemaivăzut. Sau să semene cu ce știe lumea?
    sa schimb portocaliu cu albastru la „Adaugă în coș”?
    Ajunge o secundă ca omul să judece coperta clipului?
    Investesc în look sau în ofertă și în descrieri?
    Cabinetul meu stomatologic are o pagină din 2010. O modernizez ca să am pacienți?`,
  "latenta-paginii": `
    Site-ul se încarcă greu. Cât pierd din asta?
    Ce fac mai rapid întâi, pagina produsului sau pagina de plată?
    Pagina mea se mișcă greu. Pierd clienți?
    Cât de repede trebuie să se încarce magazinul?
    Site lent. Ce repar prima dată?
    Pozele mari încetinesc pagina. Contează?
    Clienții pleacă pentru că durează mult să se deschidă site-ul.
    În câte secunde trebuie să se deschidă pagina?
    Magazinul online merge greu pe telefon.
    Cât așteaptă omul până se deschide pagina?
    Pagina mea se deschide în 6 secunde. E rău?
    Pe telefon magazinul merge greu, pierd comenzi?
    Magazinul se deschide încet. Câți clienți pierd?
    Pozele au câțiva mega și se încarcă greu pe telefon.
    se invarte rotita la plata si oamenii inchid
    Am instalat vreo douăzeci de pluginuri în magazin și acum se târăște. Le scot?
    Trimit catalogul pe WhatsApp, are 40 de mega și nimeni nu-l descarcă.
    Merită să plătesc un programator ca să facă site-ul mai rapid?
    Contează o jumătate de secundă la un magazin online?
    Clipul de fundal de pe prima pagină îmi îngreunează totul. Renunț la el?
    google zice ca am viteza slaba pe mobil, e grav?
    Din reclamă omul ajunge pe o pagină albă câteva clipe. Pierd bani?
    Schimb găzduirea pentru că pagina de rezervări răspunde lent?
    De pe telefon intră lumea în magazinul online și iese imediat.
    Pe mobil mi se încarcă greu site-ul și pleacă oamenii.`,
  "insigne-sigilii": `
    Pun insigne de încredere lângă butonul de plată?
    Ce siglă de încredere pun pe site?
    Cum par de încredere dacă sunt la început?
    Ajută un sigiliu de magazin verificat?
    Cum arăt că nu sunt țepar?
    Pun siglele Visa și Mastercard pe site?
    Mă ajută o insignă de magazin de încredere?
    Oamenii nu au încredere să plătească pe site-ul meu.
    Ce îl face pe un client nou să aibă încredere în magazin?
    Ce arăt lângă plată ca să nu se teamă omul că ia țeapă?
    Ce pun lângă buton ca să nu se teamă omul să plătească?
    Sunt magazin nou, ajută o insignă „cumpărături sigure”?
    Pun niște sigilii lângă plată?
    Nu mă cunoaște nimeni, abia am deschis magazinul. Cum câștig încrederea oamenilor?
    Lumea se teme să pună cardul pe site-ul meu.
    Cum arăt că nu sunt escroc?
    Cum conving un om care nu mă cunoaște că nu-l înșel?
    Pun un lacăt și siglele cardurilor lângă plată?
    Am șase embleme în josul paginii. Le mai răresc?
    Clienții întreabă dacă site-ul e pe bune.
    scriu „plata securizata” cu o iconita, ajuta?
    Pictograma cu protecția consumatorului trebuie să stea pe prima pagină?
    Diploma de la Camera de Comerț o afișez la casă?
    Vând bijuterii online de o lună și toți cer ramburs, că le e frică.
    Certificatul ăsta plătit pentru site chiar aduce comenzi?
    Ce logo recunoscut pun ca să nu par o fantomă?
    trusted shop, merita abonamentul?`,
  "o-privire": `
    De ce vinde o reclamă?
    De ce cumpără oamenii?
    Cum fac o reclamă care vinde?
    Cum fac pagina de start a magazinului?
    De ce nu vinde reclama mea?
    E bună reclama asta?
    Reclama trebuie să se înțeleagă din prima?
    Lumea intră pe pagină și pleacă imediat. De ce?
    Se înțelege din prima secundă ce vând?
    De ce nu merge reclama mea?
    Intră clienți pe site, se uită puțin și pleacă fără să cumpere.
    Am un panou pe marginea drumului. Câte cuvinte apucă șoferul să citească?
    Afișul e foarte artistic, dar lumea mă întreabă ce comercializez.
    fac o reclama misterioasa, fara sa zic ce e?
    Bannerul meu arată un apus frumos și sigla. Ajunge?
    Pe autocolantul de pe dubă scriu „instalator” mare sau un slogan isteț?
    Cum verific repede dacă fluturașul e limpede?
    Colegii râd de gluma din reclamă, dar străinii n-o prind.
    Teaser cu „va urma” pe un afiș din stație, idee bună sau nu?
    Omul vede reclama o clipă, dând din deget. Ce trebuie să apară în ea?`,
  "produs-in-mana": `
    Cum fac poza produsului să vândă?
    Ce poză să pun la produs?
    Ce poză merge mai bine, cu om sau fără om?
    Să pun fața mea în reclamă?
    Poza cu un om merge mai bine?
    Pun fața mea în reclamă sau produsul?
    Pun un selfie cu produsul?
    Arăt produsul în mână?
    Pun un om în poza de la reclamă?
    Pozez produsul singur sau purtat de cineva?
    Pun poze în meniu, la fiecare fel de mâncare?
    Îmi pun fața pe miniatura clipului?
    Pun poze cu oameni care chiar folosesc produsul?
    Poză cu crema în mână sau doar crema?
    Îmi pun fața pe thumbnail sau pun produsul?
    Pun în reclamă oameni adevărați sau modele?
    Pun brățările pe o masă sau pe încheietura cuiva?
    poza cu mine zambind are o gramada de inimioare dar nimeni nu intreaba cat costa
    Vând burgeri. Îi fotografiez pe farfurie sau cum îi ține cineva cu două mâini?
    Filmez cana de aproape, ca și cum ai ține-o tu?
    Influencerița să-și arate chipul sau doar degetele pe cutie?
    Ce primește mai multe „vreau și eu”: portretul sau obiectul?
    fac ochelari de soare, ii pozez pe fata sau separat?
    Am căști de vânzare. Fotografie din perspectiva celui care le folosește sau pe fundal alb?
    Multe like-uri la selfie-uri, zero comenzi la săpunuri. Ce schimb în fotografii?
    Trebuie să mă văd eu în filmare sau ajunge marfa?
    Apar și eu în clipuri sau filmez doar ce vând?
    Îmi pun fotografia pe site?
    Pun pe coperta clipului fața mea?`,
  "marime-si-centru": `
    Unde se uită omul prima dată pe o poză?
    Unde pun textul pe imagine?
    Cât de mare să fie produsul în poză?
    Pun produsul la mijloc sau într-o parte?
    Ce se vede primul în poza produsului?
    Cum fac produsul să iasă în față pe imagine?
    Ce pun în mijlocul pozei?
    Unde pun oferta pe pagină, ca s-o vadă toată lumea?
    Fac logo-ul mare sau produsul mare?
    Unde așez produsul în cadru?
    Nimeni nu observă prețul din poză. Unde îl mut?
    Bannerul nostru are zece elemente și ochiul nu știe unde să se ducă.
    am pus borcanul mic in colt si nu-l vede nimeni
    Fac un afiș pentru concert. Ce fac mai mare, numele trupei sau data?
    Fotografiez inele. Umplu tot cadrul cu ele sau las spațiu?
    Pe raft, produsele de la mijloc sunt privite mai mult?
    Cât text încape pe o poză fără să acopere marfa?
    scot florile si decorul din jurul tortului in fotografie?
    Culoare aprinsă sau dimensiune, ce atrage ochiul mai tare?
    Pliantul e aglomerat. Ce tai și ce măresc?
    Cum opresc trecătorii la standul meu?
    Lumea trece pe lângă masa mea de la târg și nu se oprește.
    Cum atrag cumpărătorii la taraba mea?`,
  "text-mediu": `
    De ce o anumită mărime de text funcționează mai bine?
    Cât text să pun pe imagine?
    Câte cuvinte să pun pe poză la reclamă?
    Cât de mare să fie scrisul pe poză?
    Ce mărime să aibă textul pe reclamă?
    Textul de pe poză e prea mic?
    Pun mult sau puțin text pe poza de la reclamă?
    Pun o frază întreagă pe poza de la reclamă sau două cuvinte?
    Merge o poză de reclamă fără niciun text pe ea?
    Ce pun pe miniatura de la video?
    Fac bannerul pentru un turneu de fotbal, cu un jucător în săritură. Cât loc ocupă scrisul?
    ce font si cati pixeli pentru un vizual de 1080
    Pe telefon nu se citește ce am scris pe afișul de pe Facebook.
    Literele acoperă jumătate din fotografie. E prea mult?
    Am o poză cu un biciclist în plină viteză. Unde așez mesajul și cât de mare?
    Grafica are data, locul, prețul și telefonul, toate cu litere mărunte.
    cat la suta din imagine poate fi scris
    Vreau bannerul cu titlu uriaș, să se vadă de la o poștă. E bine?
    Micșorez literele ca să încapă tot sau tai din cuvinte?`,
  "emotie-din-produs": `
    Emoția vinde?
    Cum pun emoție într-o reclamă?
    Ce sentiment să trezească reclama mea?
    Fac o reclamă care te face să plângi?
    Merge o reclamă tristă?
    Vreau să înduioșez lumea cu reclama. Ajută?
    Reclamele care emoționează vând mai bine?
    Pun un câine trist în reclamă?
    Cum fac o reclamă care să atingă omul la suflet?
    Are rost o reclamă emoționantă la ceva banal, ca niște șuruburi?
    Spotul meu cu bunici a făcut lumea să plângă, dar nimeni n-a reținut ce marcă e.
    Clipul amuzant s-a dat mai departe peste tot și vânzarea la detergent n-a crescut.
    Filmez clipa când clienta își vede părul gata și se luminează la față?
    bag o poveste de dragoste intr-o reclama la gresie
    Copii și pisici în reclama la service auto, are legătură?
    Reclamă haioasă sau una care doar explică ce face aparatul?
    Vând alarme pentru casă. Arăt ușurarea mamei care pleacă liniștită?
    Când arăt produsul într-un film sensibil, la început sau numai la urmă?
    Surpriza și mirarea din reclamă trebuie să vină chiar din marfă?`,
  "fara-buton-de-cumparare": `
    95% din decizii sunt emoție?
    90% din acțiunile umane sunt din emoție?
    Cum activez amigdala ca să cumpere instant?
    Există un buton în creier care te face să cumperi?
    Neuromarketingul chiar funcționează?
    E adevărat că oamenii cumpără numai din emoție?
    Se poate vorbi direct cu creierul reptilian al clientului?
    Cât din decizia de cumpărare e inconștient?
    Merită banii un curs de neuromarketing?
    O agenție îmi promite că țintește subconștientul cumpărătorului. Îi dau bani?
    cumparaturile sunt decizii rationale sau emotionale
    Ce zonă din creier se aprinde când vrem să luăm ceva?
    Există cuvinte-declanșator care ocolesc gândirea și te fac să scoți cardul?
    Am văzut un webinar despre creier și vânzări, cu amigdala și dopamina. E serios?
    Scanările de creier prezic ce o să se vândă?
    omul decide cu inima si justifica apoi cu mintea, asa e?
    Merită să plătesc un studiu cu casca de EEG sau întreb câțiva clienți cât ar da?
    trucuri psihologice sigure care hipnotizeaza clientul`,
  "cere-pasul": `
    Ce zic la final în reclamă?
    Pun un buton la sfârșitul reclamei?
    Le spun oamenilor ce să facă după clip?
    Cer un singur lucru la final?
    Ce îi cer omului la sfârșitul clipului?
    Scriu „intră pe site” sau „scrie-mi” la finalul reclamei?
    Spun clar ce vreau să facă omul după reclamă?
    Închei cu „comandă acum”?
    Îl las pe client să-și dea seama singur ce are de făcut?
    Pare agresiv un îndemn la cumpărare?
    Cer like, comentariu și comandă, toate odată?
    Ce spun la finalul clipului?
    Ce text pun pe butonul de cumpărare?
    Spotul de la radio să spună „sună acum” sau doar cine suntem?
    Pe fluturașul de la salon scriu „programează-te” ori las doar numărul?
    oamenii vad reclama, le place si nu fac nimic mai departe
    Cum îndemn publicul să se înscrie la curs fără să par că îl comand?
    E suficientă adresa site-ului afișată în ultimul cadru?
    „Rezervă o cameră” sau „află mai multe”?
    call to action la sfarsit, da sau nu
    Îi dau trei variante de contact în încheiere sau una singură?
    Reclama mea explică tot, dar nu zice nicăieri unde se comandă.`,
  "momeala-sexuala": `
    Să pun o femeie dezbrăcată în reclamă?
    Vinde o reclamă sexy?
    Ajută un decolteu în poza de reclamă?
    Pun un model în costum de baie lângă produs?
    Merge o reclamă cu femei frumoase la scule?
    Atrag clienți cu poze sexy?
    O reclamă provocatoare, cu trupuri goale, vinde?
    Service-ul vecin are calendar cu fete goale. Să-mi fac și eu?
    o tipa in bikini pe bannerul de la spalatoria auto, bun sau prost
    Sexul vinde, e adevărat?
    Agenția propune o aluzie deocheată la reclama pentru gresie. Accept?
    Toți se uită la fată și nimeni nu știe ce firmă era.
    Un bărbat fără tricou în spotul la detergent atrage cumpărătoare?
    Vând lenjerie. Aici are sens să arăt corpul?
    Poză cu buze și limbă la o reclamă de înghețată, exagerez?
    glume cu dublu inteles in reclama la carnati, ajuta marca?`,
  "gluma-si-produsul": `
    Să fac o glumă în reclamă?
    Reclama mea cu glume nu vinde. De ce?
    Merge umorul în reclame?
    O reclamă amuzantă vinde mai bine?
    Fac haz în reclamă sau rămân serios?
    Reclama e haioasă, dar nimeni nu ține minte ce vând.
    Pun o glumă care n-are legătură cu produsul?
    Aduce clienți un clip amuzant?
    Fac caterincă în postările firmei?
    Sunt instalator și vreau să fac un sketch comic cu o țeavă spartă. Îmi aduce comenzi?
    ras am scos, comenzi zero
    Un cabinet de avocat poate face bancuri în reclame?
    Toți îmi zic că spotul e de milioane, dar habar n-au a cui e firma.
    Par mai puțin serios dacă mă prostesc în clipurile pentru service?
    Unde pun poanta, înainte sau după ce arăt aspiratorul?
    meme cu produsul meu, da sau nu
    Reclama comică la servicii funerare, mare greșeală?
    Un actor de comedie ar prezenta oferta. Lumea o să-l creadă?`,
  "mai-multe-dovezi": `
    Ce scriu în reclamă ca să mă creadă lumea?
    Cum fac o reclamă care să convingă fără să mint?
    Câte argumente să pun pe pagina produsului?
    Ce dovezi pun lângă produs?
    Câte motive dau ca să cumpere cineva produsul?
    Câte avantaje trec în reclamă?
    Pun și recenzii, și certificate, și poze de la clienți, sau e prea mult?
    Dau un singur motiv sau cinci?
    Cum dovedesc că produsul chiar merge?
    Am un certificat de la laborator pentru miere. Ajunge doar el sau mai adaug ceva?
    scriu ca e rezistent, frumos, ieftin, ecologic, elegant... prea multe laude?
    Clientul nu crede că vopseaua ține zece ani. Ce îi arăt?
    Trei calități sau șapte pe eticheta borcanului?
    Pun diploma, fotografiile înainte și după și părerea unei paciente, toate la un loc?
    Un argument foarte bun se pierde printre altele slabe?
    la cererea de finantare pentru ong cate dovezi atasez
    Zic de multe ori că suntem cei mai buni și lumea ridică din sprâncene.
    Cum susțin o afirmație din clip ca să nu pară vorbe goale?`,
  "minus-recunoscut": `
    Spun și ce nu e bun la produs?
    E bine să recunosc un defect al produsului?
    Dacă scriu un minus al produsului, pierd clienți?
    Recunosc că livrarea durează mult?
    Produsul are un cusur. Îl spun sau tac?
    Spun în reclamă că se pătează ușor?
    Le zic din start că nu e pentru oricine?
    Recunosc că e mai scump decât la alții?
    Îi spun clientului ce nu poate face aparatul?
    Vând mobilă din lemn masiv care crapă puțin iarna. Pomenesc de asta în prezentare?
    Închiriez o cabană fără semnal la telefon. Scriu în anunț sau află la fața locului?
    par mai credibil daca zic si partea proasta?
    Laud numai calitățile și oamenii se uită chiorâș.
    vand masina second hand, zic de zgarietura din poza sau astept sa intrebe
    Dacă admit o slăbiciune la interviul de angajare, câștig puncte?
    Săpunul meu natural nu face spumă multă. Cum formulez asta pe pagină?
    Reclama aia care spune „nu suntem cei mai mari”, e o tactică bună?
    Avertizez pe pagină că pantofii sunt strâmți pentru picior lat?
    Arăt și ce nu mi-a ieșit perfect?
    Pun pe pagină și lucrări care au ieșit mai prost?`,
  concret: `
    Cum scriu descrierea produsului?
    Ce scriu la descriere la produs?
    Scriu „calitate superioară” sau ce face produsul?
    Ce cuvinte folosesc ca să vadă omul produsul?
    Ce scriu despre produs, în loc de „e de calitate”?
    Cum descriu o geantă ca să se vadă că e bună?
    Scriu „durabil” sau „ține 10 ani”?
    Descrierile mele sună toate la fel. Cum le schimb?
    Pun cifre în descriere sau vorbe frumoase?
    „Mobilier premium” sau „masă din stejar de patru centimetri”?
    Clienta mă întreabă de comandă: zic „produsul dumneavoastră” sau „rochia albastră”?
    scriu „servicii complete” pe site si nimeni nu pricepe ce fac
    Cum explic la telefon ce repar, ca să-și imagineze omul?
    De ce uit imediat textele pline de „soluții” și „excelență”?
    La pensiune spun „confort” sau „saltea nouă și liniște după zece”?
    Elevii țin minte „măr”, dar nu „dreptate”. De ce?
    Vorbele abstracte strică un anunț?
    descriu painea: „gustoasa” sau „coaja care trosneste”`,
  "faima-singura": `
    Să plătesc un influencer?
    Merită o vedetă în reclamă?
    Aleg un influencer mare sau unul mic?
    Cum aleg influencerul potrivit?
    Merită să dau bani unei vedete ca să poarte hainele mele?
    Un youtuber cu mulți urmăritori îmi aduce vânzări?
    Iau în reclamă un om cunoscut sau un client obișnuit?
    Câți urmăritori să aibă influencerul?
    Un cântăreț cere bani ca să apară cu produsul meu. Plătesc?
    Colaborez cu o bloggeriță?
    Fotbalistul din oraș vrea bani să pozeze cu ghetele mele. Mă ajută?
    Dau zece produse la zece creatori mici sau tot bugetul unuia celebru?
    am platit o vedeta si n-am vandut mai nimic
    Actrița din reclamă nu folosește crema. Se simte?
    Cum aflu câte comenzi a adus fiecare colaborator?
    Bucătarul din cartier sau o cântăreață, pentru reclama la cuțite?
    merg vedetele in reclame sau e bani aruncati
    Un cont de 3.000 de oameni pasionați de pescuit e prea puțin pentru undițele mele?
    Pun premiul câștigat la târg sau poza cu un artist?`,
  "cele-mai-cerute": `
    Pun o listă cu cele mai vândute produse?
    Ajută eticheta „cel mai cumpărat”?
    Arăt ce au cumpărat alții?
    Arăt topul vânzărilor din magazin?
    Fac o secțiune cu ce cumpără ceilalți?
    Scriu „preferatul clienților” lângă produs?
    Pun pe primul loc ce se vinde cel mai bine?
    Marchez în meniu ce se comandă cel mai des?
    Clienții nu știu ce să ia de la cofetărie. Le arăt ce pleacă cel mai repede din vitrină?
    pun la frizerie un afis cu cele mai cerute 3 tunsori
    Scriu în meniu „recomandarea casei” sau „ce iau cei mai mulți”?
    E bine să mint că un produs e nr. 1 la vânzări?
    Noii veniți pe site se pierd printre 200 de modele. Un clasament i-ar ajuta?
    Bestseller scris pe copertă ajută cartea?
    Ce serie de clipuri urmăresc ceilalți: o afișez pe canal ca să aleagă mai ușor?
    topul dupa comenzi il schimb in fiecare luna sau il las fix
    Afișez preferințele altora și tot nu crește bonul mediu. E normal?`,

  /* ---------- recenziile ---------- */
  "primele-recenzii": `
    Câte recenzii îmi trebuie?
    Ce fac dacă nu am nicio recenzie?
    Pot să îmi scriu singur câteva recenzii la început?
    Ajută recenziile la un produs nou?
    Nu am nicio părere pe pagină. Cum încep?
    Câte recenzii ajung ca să mă creadă lumea?
    Magazin nou, fără recenzii. Cumpără cineva?
    De unde iau primele recenzii?
    Îi rog pe prieteni să-mi lase recenzii?
    Am o singură recenzie la cremă. O afișez sau arată jalnic?
    Dau un cupon primului care scrie o părere?
    de la cate pareri incolo se misca vanzarile
    Tocmai am deschis cabinetul stomatologic și n-am nicio stea pe hartă.
    Merită să alerg după sute de comentarii sau ajung câteva?
    Ascund rubrica de opinii până se umple?
    E ilegal să public păreri false despre pensiunea mea?
    Scriu „produs proaspăt lansat, fii primul care își dă cu părerea”?
    Un curs online cu zero evaluări, se înscrie careva?`,
  "nota-si-numarul": `
    Ce contează mai mult, nota sau numărul de recenzii?
    Am 4,3 stele. E bine?
    O notă de 5 din 5 pare falsă?
    E mai bine 4,7 din 200 de recenzii sau 5 din 3?
    Am 4,8 din 12 recenzii, iar vecinul 4,3 din 700. Cine stă mai bine?
    Nota mea a scăzut la 4,1. E grav?
    Am numai note de 5. O să pară false?
    Contează câte păreri am sau cât de bune sunt?
    Am nota 4,6 pe Google. E rău?
    Abia am deschis pensiunea și am doar patru recenzii. Le afișez?
    de ce iau oamenii produsul cu mii de recenzii desi are stele mai putine
    Scriu „4,9 stele” sau și de la câți clienți?
    Restaurantul cu 3,9 din 2.000 de voturi e plin, al meu cu 4,9 e gol.
    Am o singură recenzie de cinci stele. Arată bine sau suspect?
    numar mare de comentarii sau punctaj mare, dupa ce aleg un hotel?
    Aplicația îmi afișează media, dar ascunde câți au votat. E corect?
    Câte păreri îmi trebuie până să mă ia lumea în serios?
    Cumpăr un aspirator: cel cu 12 voturi perfecte sau cel cu 3.000 și notă mai mică?`,
  "recenzia-rea": `
    Am o recenzie proastă. O șterg?
    Un client mi-a dat o stea. Ce îi răspund?
    Clientul mi-a lăsat o recenzie rea. Ce îi răspund?
    Cum răspund la o recenzie de o stea?
    Cât mă costă o recenzie negativă?
    Ascund recenziile negative?
    Cineva a scris minciuni despre firma mea pe Google. Ce fac?
    Raportez o recenzie rea sau îi răspund?
    Șterg comentariile urâte de la postare?
    Mi-a dat o stea fără să cumpere nimic.
    La pensiune am nota 4,9 și un singur comentariu cu mizerie în baie. Mă afectează?
    Dacă toate părerile sunt de cinci stele, pare fals?
    Pun doar părerile frumoase pe site. Am voie?
    cineva s-a plans ca bormasina s-a stricat dupa o luna, cat rau imi face asta la vanzari
    O critică despre culoare strică la fel de mult ca una despre calitate?
    Îi rog pe prieteni să-mi ridice media cu câteva note maxime?
    am 2 stele de la un concurent, cred
    Doar nemulțumiții scriu, cei mulțumiți tac. Cum echilibrez?
    Media mare de pe site aduce mai multe produse returnate?`,
  "replica-publica": `
    Să răspund la recenziile proaste?
    Să răspund și la recenziile bune?
    Răspund la toate recenziile?
    Ce scriu sub o recenzie negativă?
    Ajută dacă răspund la recenzii pe Google?
    Mulțumesc sub fiecare recenzie?
    Las recenzia proastă fără răspuns?
    Mi-au dat 2 stele pe Google. Le scriu ceva?
    Trebuie să răspund la fiecare recenzie de pe Google?
    Ce răspund la o recenzie de o stea fără text?
    Are rost să răspund când primesc o recenzie rea?
    Le răspund și celor care mă laudă?
    Cineva mi-a făcut praf pensiunea pe un site de cazări. Ce îi scriu și cine semnează?
    Copiez același mesaj de mulțumire la toți cei care au dat stele?
    daca raspund la reclamatii publice imi creste nota?
    Îmi cer scuze în public sau îl chem pe client să vorbim separat?
    Un turist a scris că a fost frig în cameră. Intru în ceartă sub comentariul lui?
    am 80 de pareri pe google si n-am raspuns la niciuna, recuperez?
    Răspunde patronul sau angajata de la recepție la părerile de pe net?
    Recenzia e mincinoasă, omul nici n-a fost la noi. Reacționez?
    Scriu „vă mai așteptăm cu drag” unuia care a plecat nervos?`,

  /* ---------- mesajele către oameni ---------- */
  "newsletter-rar": `
    Cât de des să trimit e-mailuri cu oferte?
    De ce se dezabonează lumea de la newsletter?
    E bine să trimit ofertă în fiecare zi?
    Câte mailuri pe săptămână să trimit?
    Trimit prea multe e-mailuri?
    Mi se dezabonează clienții. De ce?
    Îi bat la cap pe abonați dacă scriu săptămânal?
    Câte oferte trimit pe lună pe mail?
    Abonații pleacă după fiecare mail.
    Scriu prea des abonaților?
    La câte zile trimit oferta pe mail?
    Câte e-mailuri pe lună sunt prea multe?
    Mi-au plecat 50 de abonați după ultima ofertă, scriu prea des?
    La ce interval trimit mailuri cu promoții?
    Lumea iese din lista de mail. De ce?
    Trimit newsletterul zilnic?
    Trimit notificări din aplicație zilnic și îmi șterg oamenii aplicația.
    sms-uri cu reduceri la salon, cat de des fara sa enervez
    De Black Friday scriu listei în fiecare zi?
    Am ajuns la patru mesaje promoționale pe lună. E prea puțin?
    Lista mea se micșorează după fiecare promoție.
    Cui pot să-i scriu mai des, celor care au luat ceva recent?
    Ferma mea vinde coșuri cu legume. Anunț oferta săptămânal sau lunar?
    o data la doua zile sau in fiecare zi, pentru oferte pe email
    Dacă răresc mailurile, pierd din vânzări?`,
  reamintirile: `
    De câte ori să-i reamintesc clientului de programare?
    Cum fac să nu mai lipsească clienții de la programări?
    Să le trimit clienților SMS înainte de programare?
    Clienții uită de programare. Ce fac?
    Câte mesaje de reamintire trimit?
    Oamenii își fac programare și nu vin.
    Le dau clienților un mesaj cu o zi înainte de programare?
    Al doilea mesaj de reamintire enervează?
    Cum le amintesc clienților de rezervare?
    Trimit SMS de reamintire?
    Le scriu celor care au lăsat ceva în coș?
    Îi trimit clientei un SMS înainte de programarea la coafor?
    Mai trimit un mesaj dacă nu a răspuns la primul?
    Le scriu celor cu produse rămase în coș?
    Câte mesaje îi dau clientului înainte de programare?
    Mulți nu vin la programare. Cum repar?
    Cum le spun clienților că au oră la mine?
    Oamenii uită că au oră la salon. Ce fac?
    Trimit un e-mail celor care și-au uitat produsele în coș?
    Pacienții cabinetului lipsesc și nu anunță. Ce le trimit și cu cât timp înainte?
    Dacă mai dau un mail celor de pe listă, se dezabonează?
    la cat timp dupa ce pleaca omul din cos ii scriu, o ora sau o zi?
    Service auto: clientul trebuia să vină joi la revizie și a uitat complet.
    Elevii mei de engleză uită de lecția online. Cum îi atenționez fără să-i bat la cap?
    Cosmeticiană: stau degeaba o oră că n-a apărut clienta.
    mesaj automat cu trei zile inainte sau cu cinci?
    Cum formulez SMS-ul ca omul să poată renunța din timp, să dau locul altuia?
    ONG: am trimis o rugăminte de donație și n-a răspuns lumea. Revin cu un al doilea e-mail?`,
  "pus-deoparte": `
    Ajută „rezervat pentru tine” într-un SMS?
    Merge mesajul „te așteaptă în coș”?
    Scriu că produsul e rezervat pentru el?
    Ajută să zic că i-am păstrat mărimea?
    „Comanda ta te așteaptă” e un mesaj bun?
    Să le zic că le-am oprit produsul până vineri?
    Merge „am păstrat unul pentru tine”?
    Scriu „ți-am păstrat locul”?
    Îi spun clientului că i-am ținut produsul?
    Îi scriu „ți-am oprit mărimea 38”?
    Ajută să zic „te așteaptă la magazin”?
    Îi spun clientului că i-am pus produsul la o parte?
    Merge un SMS cu „e rezervat pentru tine”?
    Scriu că le-am păstrat un loc la curs?
    Zic „l-am oprit pentru dumneavoastră”?
    Merge „îți țin locul până vineri”?
    Îi zic clientei că i-am ținut perechea la spate?
    „Locul tău la vaccin e gata”: de ce îmi scriu așa?
    ii scriu mamei ca am pus o tarta la o parte pe numele ei?
    Cum formulez SMS-ul de reamintire ca pacientul să vină la control?
    Oamenii nu-și ridică coletele. Schimbă ceva dacă scriu că e al lor?
    Am un scaun liber la atelierul de olărit și i-l țin unei cliente. Cum îi zic?
    Notez în mesaj „doza ta” în loc de „o doză”?
    amana de doua luni programarea, daca ii zic ca ora e a lui vine?
    Merge să sugerez că produsul e deja al omului, ca să vină după el?
    Clientul a întrebat de bicicletă. Îi scriu că am dat-o deoparte din vitrină?`,
  "prenume-lipit": `
    Să pun numele clientului în subiectul e-mailului?
    De ce nu-mi deschide nimeni e-mailurile?
    Să-i spun pe nume în newsletter?
    Pun prenumele în mail?
    Nu deschide lumea mailurile mele. De ce?
    „Bună, Ana” în mail ajută?
    Mailurile mele nu sunt deschise.
    Folosesc numele omului în mailul trimis la toți?
    Încep mailul cu „Dragă Maria”?
    Ce pun în subiect ca să deschidă mailul?
    Doar 8 din 100 îmi deschid newsletterul, ce fac?
    Trec prenumele clientului în titlul mailului?
    Nu se uită nimeni la mailurile mele. Ce fac?
    Programul de mailing știe să bage automat cum îl cheamă pe om. Îl folosesc?
    Primesc mailuri cu „Ioana, avem ceva pentru tine” și mă enervează.
    personalizez mesajele cu numele sau cu ce au cumparat
    La invitația pentru spectacol scriu „Stimate domnule Popescu” la fiecare?
    Abonații noi nu mă știu. Îi iau pe nume din prima?
    ONG-ul trimite scrisori donatorilor. Îi menționăm nominal în titlu?
    Pun în mail și orașul, și ultima comandă a omului, sau e prea mult?
    Rata de deschidere e mică. Mă scapă un {nume} în subiect?
    Pe privat îi zic „Bună, Mihai” sau direct la subiect?`,
  "taie-randuri": `
    Cât de lung să fie un e-mail ca să primesc răspuns?
    De ce nu-mi răspund clienții la chestionar?
    Cât de lung să fie mesajul către client?
    Mail scurt sau lung?
    Cum fac să completeze lumea chestionarul?
    Mesajul meu are 10 rânduri. E prea mult?
    Nimeni nu completează formularul.
    Câte întrebări pun în sondaj?
    Ce scriu într-un e-mail de vânzare?
    Cum scriu un mail către clienți?
    Oamenii nu citesc mesajele lungi.
    Cât scriu într-un SMS?
    Scriu un mesaj lung cu toate detaliile sau unul scurt?
    Câte rânduri să aibă un mail prin care cer ceva?
    Am trimis un chestionar și n-a răspuns aproape nimeni. De ce?
    Câte propoziții pun într-un mail de ofertă?
    Cum le cer părinților să confirme excursia, ca să răspundă toți?
    ong, cerem donatii pe mail, povestim tot sau pe scurt?
    Formularul de programare are 15 câmpuri. Câte las?
    Le scriu furnizorilor câte o pagină și nu-mi zice nimeni nimic.
    Sondaj de satisfacție la pensiune: trei întrebări sau douăzeci?
    Prescurtez cuvintele în mesaj ca să fie mai scurt?
    am scris un roman pe whatsapp si mi-a dat seen
    Cum cer o recenzie în două fraze?
    Câte rugăminți încap într-un mesaj?
    Intră lumea pe pagină, dar formularul rămâne necompletat.
    Am destui vizitatori, însă puțini îmi lasă datele în formular. De ce?`,
  "titlu-simplu": `
    Cum scriu un titlu pe care să apese lumea?
    Titlul trebuie să fie scurt?
    Ce titlu prinde mai bine?
    Titlu scurt sau lung?
    Scriu titlul cu cuvinte simple?
    Cum fac un titlu bun?
    Titlul trebuie să sune inteligent?
    Ce titlu dau clipului?
    Ce titlu pun la reclamă?
    Cum îi zic articolului sau clipului?
    Titlul meu sună prea complicat.
    Cum trebuie să fie titlul ca să dea lumea click?
    Folosesc cuvinte mari sau simple în titlu?
    E mai bun un titlu scurt?
    „Soluții integrate de mentenanță” sau „Îți repar centrala”?
    Contabil fiind, scriu articole cu termeni de specialitate în cap de pagină. Le deschide cineva?
    imi suna prea banal, de copil, dar toti il inteleg
    Un titlu pompos te face să dai click sau să treci mai departe?
    Înlocuiesc „optimizare” cu un cuvânt de pe stradă?
    subiect de mail pe intelesul tuturor
    Blogul meu de grădinărit are denumiri latinești la fiecare articol și nu intră lumea.
    Vorbesc ca la piață sau elegant pe coperta videoului?
    Cum numesc episodul de podcast ca să-l înțeleagă și mama?`,
  jargon: `
    Pot să folosesc termeni tehnici în descrierea produsului?
    Cum explic un produs tehnic pe înțelesul tuturor?
    Scriu specificații tehnice sau pe înțelesul omului?
    Clienții nu înțeleg termenii din descriere. Ce fac?
    Cum vorbesc simplu despre un produs complicat?
    Scriu 180 g/m² sau că nu se vede prin el?
    Clienții mă întreabă ce înseamnă cuvintele de pe pagina produsului.
    Folosesc cuvinte de specialitate în ofertă?
    Omul nu pricepe ce vând. Cum îi spun simplu?
    Cum spun simplu ce face aparatul?
    Cum spun pe înțelesul tuturor ce înseamnă un cuvânt tehnic de pe cutie?
    Cum le explic oamenilor ce e aia „membrană Gore-Tex”?
    Scriu cuvintele tehnice pe pagina produsului?
    Cum fac să priceapă oricine un produs complicat?
    Vând ceva tehnic și lumea nu înțelege ce spun.
    Oamenii nu știu ce înseamnă „densitate” sau „gramaj”. Cum le spun?
    Sunt contabil și clienții cască ochii când le zic de D112. Cum vorbesc cu ei?
    doctorul mi-a explicat in latina si n-am inteles nimic, de ce fac asta?
    Scriu „tratament endodontic” sau „scoatem nervul”?
    Pe factura de la service trec denumirea piesei sau ce am reparat, pe limba omului?
    Cum explic într-un clip ceva științific fără să adorm lumea?
    Par mai priceput dacă folosesc vorbe complicate?
    ghidul meu e plin de prescurtari si nimeni nu-l citeste pana la capat
    Emisii de CO2 sau kilometri de condus: ce pricepe lumea mai ușor?
    Textul legal din ofertă îl rescriu pe românește?`,
  "ora-trimiterii": `
    La ce oră e cel mai bine să trimit newsletterul?
    În ce zi să postez ca să vadă mai mulți?
    E bine să pun semnul exclamării în subiect?
    Când e cel mai bine să postez?
    Mai bine trimit mailul dimineața sau seara?
    Ce zi e bună pentru newsletter?
    Postez marți sau duminică?
    E prea devreme la 7 dimineața pentru un newsletter?
    La ce oră sunt oamenii pe Instagram?
    La ce oră să postez?
    Vineri seara e un moment bun pentru ofertă?
    În ce zile citesc oamenii mailul?
    Pun „!” în titlul mailului?
    Când pun clipul ca să-l vadă mai multă lume?
    Trimit oferta luni dimineața sau vineri?
    Newsletterul pleacă mai bine dimineața sau la prânz?
    Care e ziua bună pentru o postare?
    Weekendul e bun pentru postări?
    Brutăria postează covrigii la șase dimineața. E cineva treaz?
    Duminica dorm toți sau stau pe net?
    trimit invitatia la eveniment la pranz sau dupa serviciu
    Restaurantul meu dă meniul zilei pe mail. Până la cât trebuie să plece?
    Mă chinui să prind momentul perfect de publicare. Are sens?
    Public noaptea și nu vede nimeni. Mut pe la opt?
    marti la 10 e chiar cea mai buna, cum zic toti?
    Câți abonați îmi trebuie ca să compar două ore între ele?
    E mai bine în timpul programului sau după ce ajung oamenii acasă?`,
  "viteza-raspunsului": `
    Cât de repede trebuie să răspund la mesajele clienților?
    Merită un răspuns automat pe WhatsApp?
    Dacă răspund după o zi, pierd clientul?
    În cât timp să răspund la un mesaj de la un client?
    Pun mesaj automat când nu pot răspunde clienților?
    Pierd vânzări dacă răspund abia seara?
    Clientul a scris acum 3 ore. Mai răspund?
    Cât de urgent e să răspund la comentarii?
    Să pun chat pe site?
    Răspund și duminica la mesajele clienților?
    Clienții așteaptă mult până le răspund. Îi pierd?
    Mi-a scris un client noaptea. Mai contează dacă îi răspund dimineața?
    Îmi pun robot care să răspundă la mesaje?
    Las WhatsApp-ul să răspundă singur?
    Las un mesaj automat care zice că revin?
    Sunt zugrav și văd cererile abia după lucru. Le iau alții lucrarea?
    cine raspunde primul ia clientul?
    Am primit o cerere de ofertă pentru nuntă. Răspund acum scurt sau mâine complet?
    Fac freelancing. De ce îi aleg pe alții, deși am preț mai bun?
    Dau drumul la reclamă vineri seara, dar n-are cine să stea pe mesaje.
    Cum îi spun omului că verific și revin, fără să-l pierd?
    telefonul suna cand sunt cu mainile in motor, sun inapoi cand?
    M-a întrebat dacă am loc sâmbătă și am uitat să-i scriu. A mers la alt salon.
    Angajez pe cineva doar să răspundă la întrebări?
    Scriu „cât e?”, le răspund seara și nu mai zic nimic.`,
  "eu-nu-noi": `
    Scriu „eu” sau „noi” când răspund clienților?
    Cum răspund ca să simtă clientul că mă ocup de el?
    Lucrez singur. Vorbesc despre firmă ca despre o echipă?
    Răspund în numele firmei sau în numele meu?
    Semnez mesajele către clienți cu numele meu?
    Sunt singur în firmă. Scriu la plural?
    Le zic clienților „verificăm” sau „verific”?
    Mesajele mele par scrise de o firmă mare și rece. Ce schimb?
    Vorbesc ca firmă sau ca om?
    Semnez mesajul ca echipă sau cu numele meu?
    Vreau să par o firmă mai mare. Scriu „noi”?
    Cum fac clientul să simtă că vorbește cu un om, nu cu o firmă?
    Răspund clienților ca Andrei sau ca firmă?
    E mai bine „mă ocup” sau „ne ocupăm”?
    Cum îi arăt clientului că mă interesează problema lui?
    Răspund clienților la singular sau la plural?
    Sunt singur, dar scriu „echipa noastră”. E în regulă?
    Zic „rezolv” sau „rezolvăm” în mesajele către clienți?
    Clienții zic că răspund ca un robot.
    Pe site scriu „facem”, deși lucrez doar eu. E bine?
    Răspund la mailul unui cumpărător: „am găsit coletul” sau „am găsit coletul dumneavoastră împreună cu colegii”?
    persoana intai singular in corespondenta cu clientul?
    Angajata de la suport semnează „Departamentul Relații Clienți”. Sună distant?
    Contează pronumele într-un răspuns la o întrebare despre comandă?
    ii zic „puteti verifica pe site” sau verific in locul lui?
    Croitoreasă, lucrez acasă. Zic „o să vă sunăm” ca să par mai mare?
    Când recomand o mărime, spun ce port eu sau ce spune magazinul?
    Mesajele noastre automate zic „ne pare rău, analizăm situația” și lumea se simte ignorată.
    Pun prenumele meu la finalul răspunsurilor de pe chat?`,
  "tu-ori-dvs": `
    Le zic clienților „tu” sau „dumneavoastră”?
    Tutuiesc clienții?
    Vorbesc cu „tu” sau cu „dvs” în reclamă?
    E nepoliticos să le spun clienților „tu”?
    Cum mă adresez clienților?
    Zic „vă” sau „te” în reclamă?
    La clienții mai în vârstă folosesc „dumneavoastră”?
    Vorbesc oficial sau prietenos cu clienții?
    Scriu „cumpără” sau „cumpărați” pe buton?
    Scriu „comandă” sau „comandați” în reclamă?
    Pot să-i zic „tu” unui client pe care nu-l cunosc?
    Clienților le vorbesc la persoana a doua sau cu „dumneavoastră”?
    Le vorbesc clienților cu „tu” sau cu „dumneavoastră” pe pagină?
    Am cabinet de avocat. Pe site scriu „te ajut” sau „vă ajut”?
    profa de engleza online, le zic elevilor adulti pe nume sau cu dumneavoastra
    O clientă s-a supărat că i-am zis „tu” la telefon.
    Pub-ul nostru scrie foarte oficial pe Instagram. Sună ciudat?
    Am amestecat „vino” cu „veniți” în același pliant. Se observă?
    Mecanicul să fie politicos cu „dvs.” sau să vorbească ca între băieți?
    clientul imi scrie „salut, frate”, ii raspund la fel?
    La o clinică stomatologică merge tonul familiar?
    Newsletterul cofetăriei: „te așteptăm” sau „vă așteptăm”?`,
  prescurtari: `
    Pot să scriu prescurtat în mesajele către clienți?
    E în regulă „mrc” în loc de „mulțumesc” la un client?
    Se supără clienții dacă folosesc prescurtări?
    Scriu „ms” la clienți?
    Îi deranjează pe clienți dacă nu scriu cuvintele întregi?
    Scriu clienților ca pe chat, cu prescurtări?
    Clienta scrie prescurtat. Răspund la fel?
    Ajunge un „ok” ca răspuns la un client?
    Merge să scriu „ms, pa” unei cliente?
    E urât să scriu prescurtat când răspund la comenzi?
    Se supără cineva dacă scriu „pt” și „mrc”?
    Le scriu clienților „bn” și „vb”?
    Fiul meu îi scrie profesoarei „bv” și „dc”. Pare nepoliticos?
    Colega îmi scrie „k” și simt că mă repede.
    pe whatsapp la programari scriu „sal, cf” sau intreg?
    Tastez repede și mănânc litere. Cred oamenii că nu-mi pasă?
    I-am scris unei fete „cmf” și nu mi-a mai răspuns.
    Scriu recrutorului „mersi, npc”?
    Cum să scriu repede la zeci de întrebări fără să ciuntesc cuvintele?
    Un „vă pup, tb să fug” trimis unui pacient e neserios?
    abrevierile intr-un mesaj de scuze, par ca nu-i sincer?`,
  "gluma-fara-voce": `
    Pot să glumesc în răspunsurile către clienți?
    De ce s-a supărat clientul pe un mesaj scris în glumă?
    Clientul n-a înțeles gluma din mesaj. De ce?
    E bine să fiu ironic în comentarii?
    Pot să fac o glumă într-un mail către client?
    Clientul a luat gluma în serios.
    Să răspund cu o ironie la un comentariu prost?
    Se înțelege gluma în scris?
    Cum glumesc în scris fără să supăr clientul?
    Un client a crezut că râd de el în mesaj.
    Am glumit cu un client pe chat și s-a supărat. De ce?
    Răspund ironic unui hater?
    Fac glume când le scriu clienților?
    Am scris ceva la mișto în comentarii și s-au supărat toți.
    Îi trimit clientului mesaj vocal sau îi scriu?
    I-am scris șefului „bravo, super treabă” și a crezut că vorbesc serios.
    pun emoticon ca sa se vada ca glumesc?
    De ce ne certăm din mesaje, deși niciunul n-a vrut să jignească?
    Sarcasmul din postarea mea a fost luat de bun.
    Vestea că amân lucrarea o dau în scris sau la telefon?
    Nu-mi dau seama dacă prietena mea e supărată sau face haz pe chat.
    Reclama mea e ironică și unii au crezut că așa gândesc. Ce verific înainte să public?
    punctul de la sfarsitul mesajului ma face sa par rece?
    Se simte tonul dintr-un email?`,
  "plangere-ascultata": `
    Ce scriu când un client se plânge public pe Facebook?
    Un client urlă la mine pe mesaj. Ce îi zic?
    Ce răspund la o reclamație pe Facebook?
    Cum vorbesc cu un client supărat?
    Coletul a ajuns spart și clientul țipă. Ce scriu?
    Cum împac un client?
    Ce fac când cineva mă face praf în comentarii?
    Cum răspund unui client nervos?
    Cum răspund la un client nemulțumit?
    Îmi cer scuze de la un client supărat?
    Cum răspund la comentarii urâte?
    O clientă face scandal în comentarii. Ce îi răspund?
    Clientul e nervos că a întârziat coletul, cum îl calmez?
    Mi se plânge un client sub o postare. Ce îi scriu?
    Clientul e foarte furios. Cum îl potolesc?
    Clienta e foc și pară. Cum o iau?
    O clientă îmi scrie mesaje furioase că a primit altceva. Cu ce încep?
    Un client țipă la mine la telefon. Ce fac?
    Oaspetele pensiunii a scris public că apa a fost rece și e turbat de supărare. Care e prima propoziție?
    Îi spun întâi „vă înțeleg” sau trec direct la rezolvare?
    mireasa e in lacrimi si nervoasa ca florile au venit ofilite, ce ii raspund
    Un om calm mi-a descris exact ce nu a mers la reparație. Îi răspund la fel ca unuia care înjură?
    Ceilalți care citesc cearta de sub postare ce părere își fac despre mine?
    am raspuns politicos si sec si s-a enervat si mai tare
    E bine să-i zic „aveți dreptate să fiți supărat” sau recunosc vina prea mult?
    reclamant agresiv pe pagina firmei
    Repet cu vorbele mele ce a pățit cumpărătorul, ca să vadă că am înțeles?`,
  "apel-de-multumire": `
    Să-mi sun clienții ca să le mulțumesc?
    Merită să pun un bilet scris de mână în colet?
    Să sun oamenii după comandă, să le zic mersi?
    Pun un bilețel de mulțumire în pachet?
    Ajută să le mulțumesc clienților?
    Aduce vânzări dacă le mulțumesc clienților?
    Scriu de mână câteva cuvinte în fiecare colet?
    Dau un telefon după livrare ca să le zic mulțumesc?
    Cum le mulțumesc celor care au cumpărat?
    Merită timpul să scriu felicitări clienților?
    Îi sun pe cei care au comandat ca să le spun mulțumesc?
    Bag în colet o felicitare scrisă de mine?
    Pun în pachet un bilet scris cu pixul?
    ONG-ul nostru vrea să sune toți donatorii. Vor mai da și la anul?
    Scrisoarea de recunoștință către sponsori aduce bani data viitoare?
    pun o vedere scrisa de mana in cutia cu ceai
    Angajez pe cineva doar ca să telefoneze cumpărătorilor mulțumiți?
    Lipesc și un cod de reducere pe cartonașul de „vă mulțumesc”?
    Merge un bilet tipărit care imită scrisul meu?
    După nuntă le trimit mirilor un gând caligrafiat. Mă recomandă mai des?
    Recunoștința arătată clienților îi face să revină?
    la salon trimit mesaj de multumire dupa tuns, se intorc mai repede?`,
  "cuvant-cu-gust": `
    Ce cuvinte să folosească influencerul în postare?
    Cum descriu o prăjitură în postare?
    Ce cuvinte fac poftă?
    Ce să spună influencerul despre crema mea?
    Cum fac să pară delicios în text?
    Cum descriu un fel de mâncare în meniu?
    Ce scriu în meniu sub fiecare fel?
    descrierea mâncării în meniu
    Cum povestesc despre mâncare ca să-i simtă mirosul?
    Cum descriu textura unei creme?
    Îi dau influencerului textul gata scris?
    Cum fac omul să simtă produsul din text?
    Scriu „moale”, „cald”, „crocant” în descriere?
    Cum scriu despre brânza mea ca să le lase gura apă?
    Ce cuvinte să zică fata care îmi promovează crema?
    Ce vorbe îi dau influencerului pentru postare?
    Cum scriu despre mâncare ca să le fie poftă?
    Ce scriu lângă poza cu plăcintă, ca să-i fie omului foame?
    Fac săpunuri. Scriu „spumă groasă, miros de lavandă udă” sau „calitate premium”?
    cum zic despre o patura cat e de pufoasa
    O bloggeriță îmi promovează cafeaua. Să vorbească despre aromă și abur?
    Postarea sponsorizată sună a reclamă, nu pare că a folosit crema.
    Adjective despre atingere și miros aduc comentarii?
    vand lumanari parfumate, cum descriu mirosul in scris
    Am doar 900 de urmăritori. Mă ajută descrierile astea gustoase?
    Cum prezint un ulei de măsline ca să creadă lumea că l-am încercat?
    Să povestesc cum foșnește și cum se rupe coaja pâinii?`,
  "emoji-si-hashtag": `
    Să pun întrebări la finalul postărilor?
    Câte hashtaguri și emoji să pun?
    Folosesc emoji în reclamă?
    Câte hashtaguri pun la o postare?
    Pun o întrebare la sfârșitul postării, ca să comenteze lumea?
    Pun inimioare și fețe zâmbitoare în postare?
    Hashtaguri multe sau puține?
    Cum primesc mai multe comentarii la postări?
    Nu comentează nimeni la postările mele.
    E copilăros să pun emoji la o firmă?
    Termin postarea cu „voi ce părere aveți?”
    Închei postările cu o întrebare?
    Câte emoji și diezuri merg la o postare?
    Câte # pun sub poză?
    Pun figurina cu torta lângă cuvântul „tort” în anunțul cofetăriei?
    subiectul mailului cu o steluta sau o floricica, se deschide mai mult?
    Mai folosește cineva diez la postări sau e degeaba?
    🔥🔥🔥 în loc de „ofertă” se înțelege?
    Întreb lumea „ce tort v-ar plăcea?” și primesc răspunsuri, dar mai puține inimioare.
    semnele alea colorate într-un text de avocat, da neseriozitate?
    Pun față zâmbitoare când răspund cuiva care reclamă o factură?
    Vreau conversație sub poze, nu doar like-uri. Cu ce închei textul?
    30 de hashtaguri sub fotografia de nuntă, ajuta la ceva?`,
  "cod-nefolosit": `
    Nimeni nu folosește codul de reducere din e-mail. Îl opresc?
    Doar 5 oameni au folosit cuponul. A fost degeaba?
    Cum măsor dacă oferta pe mail a mers?
    Codul de reducere din newsletter n-a fost folosit. Ce înseamnă?
    Oferta de pe mail a adus ceva dacă nu au folosit codul?
    Puțini au folosit reducerea din mail. O mai trimit?
    Cum știu cât a vândut newsletterul?
    Câți trebuie să folosească voucherul ca să fi mers oferta?
    Cum văd dacă SMS-ul cu oferta a vândut?
    Am trimis o reducere pe mail și codul l-au folosit doar trei. A mers prost?
    De unde știu dacă mailul cu oferta a adus vânzări?
    Nu l-a folosit nimeni, scot codul de reducere din mail?
    De unde știu dacă mailul cu promoția a adus bani?
    Au crescut vânzările după newsletter, dar la plată nimeni n-a introdus codul. E de la mail?
    Trimit același e-mail fără nicio reducere, ca să văd dacă iese la fel?
    numar cupoanele folosite sau banii incasati in saptamana aia?
    Jumătate din listă să nu primească oferta, ca să pot compara?
    Oamenii au cumpărat la preț întreg după ce le-am scris de promoție. De ce?
    Las 10% din abonați pe dinafară la promoția de sărbători?
    mailul de black friday a adus vanzari sau veneau oricum
    Cuponul tipărit în ziar s-a întors de două ori. Anunțul a fost inutil?
    Promoția s-a încheiat duminică și luni tot mai vin comenzi. Se leagă de mesajul trimis?`,

  /* ---------- vorbitul cu omul ---------- */
  "cifra-indrazneata": `
    Cât să cer la început când negociez cu un client?
    E mai bine să spun eu primul prețul sau să aștept oferta lui?
    De ce nu mai răspund oamenii după ce le trimit oferta de preț?
    Cine spune primul prețul?
    Cer mai mult la început, ca să am de unde lăsa?
    Am trimis prețul și clientul a dispărut. De ce?
    Încep de la un preț mare ca să am loc de negociere?
    Îl las pe el să zică o sumă?
    Le dau prețul și nu mai zic nimic. Ce greșesc?
    Cum negociez prețul cu un client?
    Cum cer mai mulți bani pe o colaborare?
    Cu ce preț încep negocierea?
    Am cerut prea mult și clientul a plecat?
    Să cer un preț mare la început și să las din el?
    I-am zis prețul și n-a mai răspuns, am cerut prea mult?
    Ce sumă cer prima dată la o negociere?
    Zic eu prețul primul sau îl las pe el?
    Mi-e greu să spun prețul cu voce tare. Cu ce încep?
    Cum aud prețul, nu mai răspund.
    Pornesc de sus, ca să ajung la suma pe care o vreau?
    Spun prețul din prima sau abia la sfârșit?
    Vând mașina. Scriu în anunț o sumă umflată, ca să am de unde ceda?
    La interviu mă întreabă ce salariu vreau. Arunc eu o cifră?
    un brand ma intreaba cat iau pe un clip, zic mult?
    Trimit devizul la baie și mi se răspunde „mai vorbim”. Am exagerat?
    Adaug „e un preț corect” după ce spun tariful?
    Zic un interval, „între 800 și 1.000”, sau o sumă fixă?
    La piață ceri dublu și te tocmești. E bine și la servicii?
    Formația mea cere 5.000 pe seară și mirii fug. Pornesc mai jos?
    Nu știu cât valorează tabloul bunicii. Las cumpărătorul să ofere?
    Spun prețul din prima sau la urmă?`,
  "jumatatea-drumului": `
    Ce contraofertă are cele mai mari șanse să fie acceptată?
    Furnizorul cere 1.000, eu vreau 900. Cu ce cifră încep?
    Ne întâlnim la mijloc cu prețul?
    Ce preț propun dacă el zice 800 și eu 1.000?
    Cum fac o contraofertă?
    Împărțim diferența la preț?
    El vrea 500, eu 700. Unde ajungem?
    Cât să las din preț când se tocmește?
    Clientul vrea să las din preț. Cât îi las?
    Accept oferta de la mijloc?
    El zice 300, eu 400. Propun 350?
    Cum fac o contraofertă pe care s-o accepte?
    Furnizorul zice 1.000. Eu pot da 900. Ce spun prima dată?
    Eu cer 900, el dă 600. Unde ne întâlnim?
    Un client vrea să-i las la jumătate de preț.
    Vând mașina cu 5.000 de euro, omul dă 4.400. Ce cifră zic ca să batem palma?
    negociez chiria, proprietarul cere 450, eu pot 380
    De ce pare corect să tăiem diferența în două?
    La târg, meșterul cere 200 pe coș, turistul oferă 120. Unde se opresc de obicei?
    Dacă pornesc de foarte jos, mă trage mijlocul în favoarea mea?
    Clientul îmi propune „hai să ne înțelegem la jumate”. E un preț cinstit sau mă păcălește?
    negociere salariu, ei zic 4000 eu 5000
    Umflu prețul de la început, știind că se va tocmi?
    Pe site-ul de anunțuri primesc oferte sub preț la bicicletă. Cu ce răspund?`,
  "trei-secunde": `
    După ce spun prețul, tac și aștept?
    Tac după ce zic prețul?
    Cât să aștept într-o negociere până răspund?
    Ajută tăcerea la negociere?
    Fac pauză după ce zic suma?
    Răspund pe loc la oferta lui sau mă gândesc?
    Mă grăbesc să umplu liniștea când negociez.
    Cât să tac într-o negociere?
    Ce fac după ce aud o ofertă proastă?
    E ciudat dacă tac la telefon când negociez?
    Mi-e teamă de ce zice clientul când aude prețul.
    Am zis suma. Tac sau continui să vorbesc?
    Am spus cât costă. Acum tac?
    Cum reacționează clientul când îi spun prețul și ce fac după?
    I-am spus clientului cât face. Aștept să zică el ceva?
    La negocierea salariului, după ce aud cifra, răspund imediat?
    am citit ca cine vorbeste primul dupa pret pierde, e adevarat?
    Furnizorul mi-a zis un tarif și am acceptat din prima. Trebuia să respir puțin?
    Cum câștig timp de gândit când cineva îmi cere o reducere?
    De ce mă bâlbâi și las din preț singur când celălalt nu zice nimic?
    Tocmesc o mașină la mâna a doua. Folosesc liniștea ca să cedeze omul?
    mirii au tacut dupa ce am zis tariful formatiei, ce fac
    Pauza lungă înainte de răspuns sperie partenerul de afaceri?
    Cum obținem amândoi o înțelegere mai bună la contract?`,
  "cerere-de-aproape": `
    Cer o colaborare pe mesaj sau îl sun?
    Cum cer recenzii ca să chiar le primesc?
    Mai bine cer ajutor la telefon sau pe e-mail?
    Cum cer o recenzie unui client?
    Propun colaborarea pe mail sau față în față?
    Mă duc la el sau îi scriu când am o rugăminte?
    Cum obțin o recenzie de la un client mulțumit?
    Vreau să colaborez cu un magazin. Îi sun sau le dau mail?
    Îi cer favoarea în persoană sau pe WhatsApp?
    Cum conving un magazin să lucreze cu mine?
    Cum îi rog pe clienți să scrie o recenzie?
    Vreau o recenzie de la cineva mulțumit. Îi scriu sau o cer la livrare?
    Cum propun o colaborare unui magazin, pe mail sau mă duc acolo?
    Propun colaborarea în scris sau la telefon?
    Trec pe la magazin sau le scriu, dacă vreau să facem ceva împreună?
    Cum îi fac pe clienți să lase o părere pe Google?
    Cum conving clienții să scrie câteva cuvinte despre mine pe Google?
    Vreau să-mi expun produsele la o cafenea. Le scriu sau trec pe la ei?
    Am trimis douăzeci de mailuri după sponsori și n-a răspuns nimeni. Mă duc pe la ei?
    vreau sa ma ajute vecinul la mutat, bat la usa sau ii dau mesaj?
    Cer mărire de salariu pe e-mail sau intru în biroul șefei?
    Furnizorul să-mi mai lase două săptămâni la plată: îl sun?
    Caut voluntari pentru ONG. Postez pe grup sau vorbesc cu fiecare?
    De ce ignoră lumea rugămințile trimise în scris?
    Vreau să filmez într-un atelier. Cum îl rog pe proprietar să mă lase?
    mi-e rusine sa cer in fata, e la fel de bun un mesaj vocal?
    La casă, îi rog pe loc să-mi scrie o părere sau le trimit link acasă?`,
  "cerere-nerostita": `
    Mi-e teamă să cer o favoare. Dacă zice nu?
    Câți oameni trebuie să rog până îmi spune cineva da?
    Mi-e rușine să cer ajutor de la necunoscuți. Ce fac?
    Cum rog pe cineva să mă ajute cu un filmuleț?
    La câte persoane să scriu ca să accepte una?
    Mi-e jenă să rog clienții să-mi trimită o poză.
    Cum cer o poză cu produsul de la clienți?
    Câți influenceri trebuie să întreb până acceptă unul?
    Cum cer o favoare unui prieten?
    Nu îndrăznesc să cer recenzii de la clienți.
    Cum cer cuiva să mă lase să filmez la el?
    Mă jenez să cer clienților o poză cu produsul. O să mă refuze?
    Câți oameni întreb ca să accepte unul să filmez la el?
    Pe câți oameni întreb până acceptă unul?
    Trimit mail la 200 de firme pentru sponsorizare sau bat la ușă la zece?
    Am împărțit chestionare pentru licență și abia s-au întors câteva.
    mai bine cer fata in fata decat pe mesaj?
    Mă rog de vecini să-mi țină cheile și mi se face rău de emoție.
    De ce acceptă necunoscuții mai ușor decât credeam?
    Caut voluntari pentru curățenie: pun fluturași sau vorbesc cu oamenii pe stradă?
    Vreau un termen de plată mai lung la furnizor, dar nu îndrăznesc să deschid gura.
    am postat ca am nevoie de haine donate si au raspuns doi
    Cum abordez un meșter bătrân să apară în documentarul meu?`,
  "presupunerea-defectului": `
    Ce întreb când cumpăr o mașină sau un telefon la mâna a doua?
    Cum aflu de la un furnizor dacă întârzie comenzile?
    Cum aflu ce defecte are o mașină second hand?
    Ce întreb vânzătorul înainte să cumpăr un laptop folosit?
    Cum îl fac pe furnizor să-mi spună problemele?
    Cumpăr un telefon de pe OLX. Ce îl întreb pe vânzător?
    Cum verific dacă mașina rulată a fost lovită?
    Cum aflu ce nu-mi spune furnizorul?
    Cum scot adevărul de la un vânzător?
    Ce verific la o bicicletă la mâna a doua?
    Vreau să iau un telefon folosit. Ce îl întreb pe om ca să nu mă păcălească?
    Cumpăr un telefon folosit. Ce întrebări pun?
    Furnizorul livrează la timp? Cum aflu?
    Iau o unealtă folosită. Cum aflu ce hibe are?
    Iau un cățel de la un crescător. Ce îl întreb ca să aflu dacă a fost bolnav?
    vad o garsoniera de inchiriat, cum scot de la proprietar ce nu merge
    La interviu, cum aflu ce nu știe să facă omul?
    Vreau păreri sincere de la clienți, dar toți zic „a fost ok”.
    I-am zis „merge bine, da?” și a zis da. Acasă nu pornea.
    Vând frigiderul și are o ușă care scârțâie. Zic din prima?
    meșterul zice ca totul e in regula, cum il intreb altfel
    Fac interviuri pentru documentar și oaspeții ocolesc partea urâtă. Cum formulez?
    Cumpăr un apartament vechi. Ce întrebare face proprietarul să recunoască igrasia?`,
  "urechea-si-argumentul": `
    Clientul a fost încântat de discuție, dar n-a cumpărat. De ce?
    Ajunge să ascult clientul ca să vând?
    Ascult clientul sau îi explic produsul?
    Clientul a stat de vorbă cu mine o oră și n-a luat nimic. De ce?
    Vorbesc prea mult când vând?
    Pun întrebări clientului sau îi prezint produsul?
    Toți zic că le place, dar nu cumpără.
    Clientul vorbește mult cu mine și pleacă fără să ia nimic.
    Clienții stau de vorbă, dar nu iau nimic.
    Cât ascult și cât vorbesc la o vânzare?
    Vorbesc eu mai mult sau îl las pe client să vorbească?
    A vorbit frumos cu mine o jumătate de oră și n-a luat nimic. De ce?
    Dacă doar îl ascult pe client, cumpără?
    E destul să las clientul să vorbească sau îi și explic?
    La cursul de vânzări ne-au zis că trebuie doar să ascultăm activ. Ajunge?
    soțul mă ascultă răbdător, dar tot nu mă convinge
    Sunt agent imobiliar: îi las pe oameni să povestească tot, mă îndrăgesc, apoi cumpără de la altul.
    Dacă îl las pe celălalt să-și spună oful, e mai dispus să-mi dea dreptate?
    tac si dau din cap sau vin si eu cu ceva nou?
    Clienta de la salon îmi spune toată viața ei, dar nu vrea tratamentul recomandat.
    Ascultarea empatică schimbă opinii sau doar te face simpatic?
    După ce mi-a zis ce îl doare la vechiul aspirator, ce fac cu informația?
    Mă plac toți la prezentare și nimeni nu semnează contractul.`,
  "libertate-rostita": `
    Merge să-i spun clientului că e liber să refuze?
    Ajută să scriu „fără nicio obligație” în ofertă?
    Îi zic clientului că nu e obligat să cumpere?
    Scriu „fără obligații” în reclamă?
    Merge „ești liber să spui nu”?
    Să-i zic clientului că nu-i nicio problemă dacă refuză?
    „Fără presiune” ajută la vânzare?
    Îl las pe client să decidă singur?
    Îi spun clientului că se poate răzgândi?
    Insist sau îl las în pace pe client?
    Îi spun omului că poate să zică nu?
    Îi zic omului că nu e nicio obligație?
    E bine să scriu „fără obligații” la ofertă?
    Le spun că nu trebuie să cumpere nimic?
    Îi spun omului „nu trebuie să te hotărăști acum”?
    Scrisoarea de donații: adaug că alegerea e a lor?
    cum fac sa nu para ca il preseaz pe client
    „Dar ești liber să alegi”, trucul ăsta din cărți e real?
    Îi zic clientei să probeze rochia liniștită, că nu trebuie s-o ia?
    De ce accept mai ușor când cineva îmi lasă o portiță de ieșire?
    Adolescentul face pe dos. Îi spun că hotărârea îi aparține?
    la finalul mesajului pun „daca nu va trebuie, nicio suparare”?
    Agentul imobiliar care zice „nu vă grăbesc” câștigă mai mult?
    Le reamintesc oamenilor că pot refuza cererea mea sau îi încurajez astfel să plece?`,
  "pretext-gol": `
    E adevărat că oamenii fac ce le ceri dacă spui „pentru că”?
    Cum explic de ce cer avans?
    Trebuie să dau un motiv când cer ceva?
    Funcționează cuvintele „pentru că” în reclame?
    Cum le spun clienților că cer bani în avans?
    Dau un motiv când cer numărul de telefon?
    „Pentru că meriți” e bun în reclamă?
    Cum cer un avans fără să se supere clientul?
    Spun de ce am nevoie de adresa clientului?
    Cum îi spun omului de ce vreau bani înainte să încep lucrarea?
    Trebuie să spun de ce cer banii înainte?
    Chiar merge dacă pui un „pentru că” în reclamă?
    Cum îi spun clientului de ce vreau bani înainte?
    Le dau un motiv, chiar și unul prostesc. Zic „da” mai ușor?
    Vreau jumătate din bani înainte. Cum le-o spun frumos?
    studiul cu coada la xerox
    Îmi explică cineva dacă orice scuză te bagă în față la rând?
    Cer data nașterii în formular. Scriu alături la ce îmi folosește?
    Am scumpit tunsoarea. Le dau o explicație sau tac?
    pun orice motiv acolo, numai sa fie unul?
    Rog chiriașul să plece mai devreme. Ce motiv cântărește?
    Un curs de vânzări zice că ajunge să legi cererea de un „fiindcă”.
    Le cer pacienților să vină cu un sfert de oră înainte. Se conformează mai ușor dacă știu rostul?
    „Sună azi, pentru că suntem cei mai buni” e un argument?`,
  "capete-calde": `
    Cum încep și cum închei o discuție cu un client nemulțumit?
    Zâmbesc larg în poza de profil a firmei?
    Cum vorbesc la telefon cu clienții ca să fie mulțumiți?
    Zâmbesc în poza de profil?
    Cum termin o conversație cu un client?
    Cum răspund la telefon când sună un client?
    Ce zic la sfârșitul apelului cu un client?
    Poză serioasă sau zâmbitoare pe pagina firmei?
    Ce poză de profil pun la magazin?
    Cum salut un client la telefon?
    Cum par mai prietenos în poza de profil?
    Cu ce propoziție închei un răspuns către client?
    Râd sau stau serios în poza de pe pagina firmei?
    În poza de profil a magazinului zâmbesc sau nu?
    Cum încep și cum închid discuția cu un om nemulțumit?
    Cum închei discuția cu un client?
    Lucrez la recepție. Vorbesc prietenos tot timpul sau trec repede la rezervare?
    prima propozitie pe chat, buna ziua si atat?
    Angajata mea e drăguță la telefon, dar lungește vorba. Ce îi spun?
    Cabinet stomatologic: medicul din fotografie să râdă cu dinții la vedere?
    Operatorul a fost rece la sfârșit și mi-a stricat toată impresia.
    Unde pun amabilitățile într-un răspuns scris despre un colet întârziat?
    cum ii invat pe baietii de la service sa vorbeasca frumos cu lumea
    Sunt contabil. În portret stau cu un zâmbet discret sau larg?
    Script pentru call center: când suntem calzi și când dăm informația?`,
  "apel-recitat": `
    Îmi scriu un scenariu pentru apelurile de vânzare?
    De ce îmi închid oamenii telefonul din primele secunde?
    Am voie să sun clienții cu oferte?
    Ce zic când sun un client pe care nu-l cunosc?
    Citesc de pe foaie la telefon?
    Cum vând la telefon?
    Sun clienți noi la rece. Ce le spun?
    Învăț pe de rost ce zic la telefon?
    Mi-e greu să vând la telefon, nu mă lasă să vorbesc.
    Cum sun un client care nu mă știe?
    Ce fac ca să nu par robot la telefon cu clienții?
    Ce spun în primele zece secunde când sun un client nou?
    Îmi pregătesc un text pentru când sun clienții?
    Oamenii îmi închid imediat când îi sun. De ce?
    E voie să sun oameni ca să le vând ceva?
    Abia apuc să zic bună ziua și îmi închid.
    Îmi scriu dinainte ce spun la telefon unui client?
    Angajata de la call center sună de parcă ar recita o poezie. Contează?
    am un script fix pentru operatori, ii las sa improvizeze?
    Mă bâlbâi și zic „ăă” când sun potențiali clienți. Strică?
    De ce refuz imediat pe oricine mă sună cu un text învățat?
    Vocea trebuie să fie super entuziastă la apel?
    telemarketing, cateva idei notate sau discurs complet scris
    Sun firme să le ofer curățenie la birouri și mă trimit la plimbare după prima frază.
    Facem un sondaj telefonic pentru primărie și oamenii nu vor să răspundă.
    Las mesaj vocal unui client. Îl citesc sau îl spun liber?`,

  /* ---------- legi mai vechi, la care se ajunge și din întrebări despre reclame ---------- */
  ancorare: `
    Arăt întâi produsul cel mai scump?
    De ce cred primul preț pe care îl văd?
    Pun un preț mare lângă al meu, ca să pară mic?
    Cu ce preț încep lista de produse?
    Îi arăt întâi varianta scumpă, apoi pe cea ieftină?
    Pun în capul listei ceva foarte scump, ca restul să pară ieftin?
    Contează primul preț pe care îl aude clientul?
    Pun primul în listă produsul scump?
    Am auzit o sumă aiurea înainte să ghicesc cât costă casa și am zis ceva pe-aproape. De ce?
    Dacă îi spun mai întâi cât îl costă pe an centrala veche, îi pare suportabil devizul meu?
    de ce cand vad un ceas de 5000 cel de 800 mi se pare ok
    Pe pliantul cu pachete foto pun sus pachetul complet de nuntă sau ședința simplă?
    Încep prezentarea cu cifra mare de la concurență și abia apoi zic tariful meu?
    Mă influențează un număr văzut la întâmplare?
    experimentul ala cu roata norocului si tarile din africa
    La evaluarea mașinii, mecanicul a pomenit 10.000 și de atunci nu-mi mai iese suma din minte.
    Cât ar da la service pentru aceeași reparație: îi pomenesc clientului înainte de tariful meu?`,
  "norme-dovada": `
    Scriu câți clienți am?
    Merge „peste 1.000 de oameni au cumpărat”?
    Arăt că și alții cumpără produsul?
    Pun numărul de clienți pe site?
    Scriu „500 de clienți mulțumiți”?
    Zic în reclamă că vecinii au cumpărat deja?
    Ajută să arăt că mulți au luat produsul?
    Scriu câte bucăți s-au vândut până acum?
    Scriu în titlu câți clienți mulțumiți am?
    Pun în meniu un semn la cele mai cerute mâncăruri?
    „Cel mai ales pachet” lângă o ofertă îl ajută pe om să se decidă?
    la pensiune scriu ca majoritatea oaspetilor refolosesc prosopul. are efect?
    De ce intrăm la terasa plină și nu la cea goală de alături?
    Afișez că mulți pacienți nu vin la programare, ca să-i fac să vină?
    Fac un top cinci al prăjiturilor preferate de clienți?
    Toți colegii au luat același telefon și acum îl vreau și eu.
    efectul de turma la cumparaturi
    Le zic elevilor că aproape toată grupa a plătit deja cursul?
    Scriu în titlu câți clienți am avut?
    Pun în titlu că am servit mii de oameni?
    Titlul cu numărul de clienți ajută?`,
  autoritate: `
    Pun un medic în reclamă?
    Scriu „recomandat de specialiști” la produs?
    Ajută un specialist în reclamă?
    Produsul e testat în laborator. Scriu asta?
    Pun un doctor în halat alb în reclamă?
    Ajută dacă scriu că sunt inginer de 20 de ani?
    Cine să vorbească în reclamă, eu sau un specialist?
    Scriu pe site ce diplome am?
    Am un certificat de la un curs de cosmetică. Îl înrămez la vedere în salon?
    de ce ii credem pe cei imbracati la costum
    Un actor cunoscut ar face reclamă la mierea mea. Ajută sau mai bine un apicultor?
    Experimentul ăla cu șocurile electrice, unde ascultau orice le spunea profesorul
    Am luat o medalie la un concurs de vinuri. O lipesc pe sticlă?
    Mama crede tot ce zice un domn doctor la televizor, chiar și despre bani.
    Sunt mecanic autorizat. Cum le arăt oamenilor că mă pricep?
    ce expert invit in documentar ca sa fie credibil
    Contează să am „Dr.” în fața numelui pe pagina cabinetului?`,
  "apel-frica": `
    Merge frica în reclame?
    Sperii omul ca să cumpere?
    Arăt în reclamă ce pățește dacă nu cumpără?
    O reclamă care sperie vinde mai bine?
    Arăt în reclamă ce pățește cine n-are asigurare?
    E bine să bag spaima în oameni ca să cumpere?
    Vând scaune auto. Arăt un accident?
    Cât de tare pot să sperii clientul?
    Sunt dentist. Le arăt pacienților poze cu dinți stricați ca să vină la control?
    pozele urate de pe pachetele de tigari chiar conving pe cineva?
    Vând detectoare de fum. Vorbesc despre incendii sau e prea mult?
    Vreau să sperii tinerii cu ce pățesc dacă beau la volan. Ajută?
    Fac o campanie despre cancerul de piele. Cât de dur să fie mesajul?
    Zic „fără revizie îți pot ceda frânele”, dar le spun și ce să facă. E corect?
    De ce unii închid ochii la mesajele alarmante?
    clip cu un batran cazut in baie ca sa vand bare de sustinere
    Când îi avertizezi pe oameni de un pericol, ce trebuie să pui lângă?`,
  "transport-narativ": `
    Spun o poveste în reclamă?
    Merge povestea unui client în clipul meu?
    Poveste sau argumente în reclamă?
    Cum spun povestea magazinului meu?
    Povestesc în reclamă cum am început afacerea?
    Pun povestea bunicii în reclama la dulceață?
    Cum fac o reclamă ca o poveste?
    Vinde mai bine o poveste decât o listă de calități?
    De ce plâng la un film deși știu că e inventat?
    Un serial poate să-ți schimbe părerea despre un subiect?
    strangem bani pentru un copil bolnav, povestim cazul lui sau dam statistici
    M-a prins romanul și am ajuns să gândesc ca eroul. E normal?
    La prezentarea ONG-ului pun viața unei bătrâne sau graficul cu cifre?
    Sunt dentist. Povestesc prin ce a trecut un pacient sau zic direct ce tratament fac?
    cum fac un documentar care sa schimbe mentalitati fara sa tina predici
    De ce ții minte mai bine pățania vecinului decât un raport întreg?
    E manipulare dacă folosesc întâmplarea unui om ca să conving?`,
  "aversiune-pierdere": `
    Scriu în reclamă ce pierde omul sau ce câștigă?
    „Nu pierde” sau „câștigă” în reclamă?
    Pun accent pe ce ratează dacă nu cumpără?
    Scriu „economisești 200 de lei” sau „pierzi 200 de lei”?
    Îi arăt clientului cât îl costă dacă nu schimbă?
    Le spun cât pierd în fiecare lună fără produsul meu?
    De ce mă doare mai tare că am pierdut o sută de lei decât mă bucur când găsesc una?
    nu pot sa arunc hainele vechi desi nu le mai port, de ce mi-e asa greu
    Vreau să le schimb clienților pachetul cu unul mai bun și se agață de cel vechi. De ce?
    Clienta ține la contabila veche deși la mine ar plăti mai puțin. De ce îi e frică să se mute?
    Garanția că poate da înapoi marfa îl face pe om să riște mai ușor?
    mi-e frica sa renunt la salariul sigur desi oferta noua e mai buna
    E adevărat că o pagubă cântărește dublu față de un câștig?
    De ce cer oamenii pe mașina lor mai mult decât ar da ei pe una la fel?
    Sperii gospodarul cu recolta stricată sau îi arăt cât strânge în plus?`,
  "expunere-mera": `
    Dacă mă vede lumea des, mă place mai mult?
    Postez des ca să țină minte magazinul?
    Oamenii aleg marca pe care au mai văzut-o?
    De câte ori trebuie să mă vadă omul ca să mă țină minte?
    Dacă îmi văd des numele, au clienții mai multă încredere?
    Postez zilnic ca să mă recunoască lumea?
    la inceput nu suportam melodia asta, acum o fredonez, cum vine asta?
    De ce ajunge să-ți placă un coleg pe care îl vezi zilnic pe scări?
    Logo-ul nou nu-i place nimănui. Se obișnuiesc cu el în timp?
    Pun numele service-ului pe mașină, pe tricouri și pe garduri. Mă ajută cu ceva?
    Copilul strâmbă din nas la broccoli. Să i-l tot pun în farfurie?
    efectul de familiaritate, e pe bune?
    Aleg mereu aceeași cafea doar fiindcă îmi e cunoscută?
    Merită să sponsorizez tricourile echipei din sat, doar ca să-mi vadă lumea sigla?
    De ce ni se pare frumos orașul în care am crescut?`,
  restorff: `
    Cum ies în evidență între celelalte reclame?
    Fac produsul să arate altfel decât restul?
    Pun o culoare diferită la oferta pe care o vreau aleasă?
    Toți concurenții au reclame albastre. Fac una roșie?
    Cum fac oferta mea să sară în ochi?
    Ce fac ca să nu semăn cu celelalte firme?
    Fac un ambalaj ciudat, ca să mă remarce lumea?
    Am zece produse pe listă și vreau să rămână unul în minte. Cum fac?
    de ce tin minte doar mireasa imbracata in rosu
    Prezint ultimul din opt vorbitori. Cum fac să mă rețină juriul?
    Toate vitrinele de pe stradă arată la fel. Ce schimb la a mea ca să o țină minte trecătorii?
    Într-o listă de cuvinte îl reții pe cel ciudat. Așa e?
    Dacă scriu tot cu majuscule, mai iese ceva din rând?
    am un slide altfel decat restul, pe ala si-l aminteste lumea?
    Cartea mea de vizită să fie rotundă, când toate sunt dreptunghiulare?
    Învăț la istorie. Colorez o singură dată din toată pagina?`,
  frictiune: `
    Câți pași să aibă comanda pe site?
    Îl pun pe om să își facă cont ca să cumpere?
    Câte câmpuri las în formularul de comandă?
    Oamenii ajung la produs și nu apasă pe „cumpără”. Unde se împiedică?
    Cere prea multe date comanda de pe site?
    Cum fac să se comande mai ușor de pe telefon?
    Clienții intră în magazinul online, dar nu ajung la plată. Ce îi oprește?
    Formularul de comandă are zece câmpuri. Scot din ele?
    Câte clicuri să fie până la plată?
    Cer și numărul de telefon la comandă?
    Oamenii renunță la plată. E prea lung formularul?
    Mă sună lumea să se programeze la tuns pentru că pe site e prea complicat. Cum simplific?
    las comanda fara inregistrare, ca vizitator?
    De ce amân luni întregi un lucru care durează cinci minute de completat?
    Vreau să mănânc mai puține dulciuri. Ajută dacă le pun pe raftul de sus?
    Pun buton de rezervare direct în profil sau îi trimit pe pagina pensiunii?
    Pentru înscrierea la cursul de germană cer un PDF tipărit, semnat și scanat. Pierd elevi?
    donatorii incep sa completeze si se lasa pagubasi la jumatate
    Cum fac returul să fie simplu, fără hârtii și drumuri?
    Mă opresc mai greu din cumpărat când am cardul salvat în telefon?`,
  "emotie-raspandire": `
    Cum devin viral?
    De ce devin virale unele clipuri?
    Ce fel de clipuri trimit oamenii mai departe?
    Ce emoție face lumea să dea share?
    Cum fac oamenii să distribuie clipul?
    Merge mai bine un clip trist sau unul vesel?
    Se distribuie mai mult un clip care enervează?
    De ce circulă știrile revoltătoare mai repede decât cele bune?
    Am făcut un filmuleț emoționant cu bunicul meu, toți au plâns, dar nu l-a trimis nimeni.
    ce il face pe om sa dea forward la un articol
    Mirarea sau supărarea aduce mai multe redistribuiri?
    Vreau ca postarea despre tradiții să ajungă la cât mai mulți. Ce sentiment trezesc?
    Sfaturile practice se trimit între prieteni mai des decât poveștile?
    filmarea cu ursul din spatele pensiunii a ajuns peste tot, de ce tocmai aia?
    Fac pe indignatul într-un clip, ca să se împrăștie?
    De ce mi-au ajuns pe grupul familiei aceleași articole care sperie?`,
  "gol-curiozitate": `
    Cum fac un hook bun?
    Cum stârnesc curiozitatea în primele secunde din clip?
    Cu ce încep clipul ca să rămână lumea?
    Încep clipul cu o întrebare fără răspuns?
    Las ceva nespus la începutul filmului, ca să se uite până la capăt?
    Cum fac suspans într-un documentar?
    Cum scriu prima frază dintr-un clip?
    Cum țin lumea până la finalul filmului?
    Cum încep o postare?
    Cum încep reclama, cu ce propoziție?
    Cum încep scenariul unui film?
    De ce stăm până la reclamă ca să aflăm cine a câștigat?
    am un secret de familie in documentar, il spun in primul minut sau la urma?
    De ce vreau să știu răspunsul la o întrebare de cultură generală care nu-mi folosește?
    Bannerul meu de pe șosea zice „Ghici ce deschidem?”. E bună ghicitoarea?
    Fac un podcast de investigații. Cum las ascultătorul cu întrebarea până la episodul următor?
    reclama misterioasa sau spun din prima ce vand
    Am pus pe geam doar „Vine ceva mare”. Trece lumea și nu întreabă nimeni.
    E adevărat că ne doare când nu știm cum se termină o poveste?
    Deschid filmul cu scena finală și apoi mă întorc în timp?
    Cum încep un articol?
    Cu ce deschid un articol ca să fie citit?
    Ce zici de hook-ul meu?`,
  reciprocitate: `
    Dau ceva gratis înainte să cumpere clientul?
    Dacă îi fac clientului un cadou, cumpără apoi?
    Ofer un ghid gratuit în schimbul adresei de mail?
    Dau o mostră ca să se simtă omul dator?
    Dacă îl ajut pe gratis pe client, mă alege pe mine?
    Ofer o cafea celor care intră în magazin?
    Dau o consultație gratis, ca să mă aleagă apoi?
    Vecinul mi-a adus cozonac și acum simt că trebuie să-i duc și eu ceva.
    De ce dau la supermarket felii de cașcaval la degustare?
    imi e jena sa plec fara sa cumpar dupa ce mi-a aratat vanzatoarea zece rochii
    La service am verificat gratis frânele clientului. O să se întoarcă la mine?
    Un furnizor mi-a trimis o sticlă scumpă de Crăciun. Ce așteaptă de la mine?
    daca ii fac o favoare, imi face si el una?
    Pun o bomboană lângă nota de plată, primesc bacșiș mai mare?
    Am primit un pix și o felicitare de la o fundație și mă simt obligat să donez.
    Fotograf fiind, le dau mirilor câteva poze în plus, ca să mă recomande mai departe?
    De ce mă simt dator să cumpăr de la un vânzător care s-a purtat frumos?`,
  "cupon-reparator": `
    Ajunge să-mi cer iertare după o întârziere sau dau și un cupon?
    Am trimis comanda cu trei zile peste ce promisesem. Îi dau omului o reducere la următoarea sau ajunge un mesaj frumos?
    Am greșit comanda unui client. Cum mă revanșez?
    clientul nu s-a plans ca n-am ajuns la timp. ii zic eu ceva sau tac
    Revin pe TikTok după o lună. Încep clipul cu „scuze că n-am mai postat”?
    Mi-a ieșit sunetul prost la filmare. Îmi cer iertare din prima sau nu zic nimic?
    Pizza a făcut un sfert de oră în plus pe drum. Îl sun pe client să-mi cer iertare sau îl las în pace?
    E a treia oară când îi greșesc comanda aceluiași om. Îi mai dau o reducere?
    Îi dau 10 lei înapoi cuiva care a așteptat prea mult?
    Îi dau o reducere data viitoare, după ce am dat-o în bară cu comanda lui?
    Mașina trebuia gata vineri și e gata luni. Îi scad ceva din manoperă?
    Am ajuns la client cu 20 de minute mai târziu. Mă scuz sau intru direct în treabă?
    tortul a ajuns turtit, ce ii ofer mamei
    „Ne cerem scuze pentru neplăceri” mai impresionează pe cineva?
    Site-ul a picat o oră. Trimit mail de scuze tuturor?
    I-am încurcat programarea și a stat degeaba. Îi dau următorul tuns mai ieftin?
    Aplicația de curse mi-a dat un voucher după ce a întârziat. De ce fac asta?
    coletul intarzie o zi, il anunt cu scuze sau doar ii zic noua data?
    Promit că nu se mai repetă, deși nu sunt sigur?`,
  "remedierea-ingrata": `
    Am stricat haina unei cliente. Cum îndrept greșeala?
    Dacă repar repede o greșeală, o să mă placă mai mult clientul?
    I-am rezolvat omului problema pe loc și tot n-a mai comandat. De ce?
    Se zice că un om nemulțumit, dacă îi rezolvi problema, devine cel mai bun cumpărător. E adevărat?
    I-am dus alt tort în locul celui stricat. Mai cumpără de la mine?
    prima comanda a iesit prost si am rezolvat-o imediat. mai vine omul ala la mine?
    Am trimis unei firme un montaj cu numele ei scris aiurea și l-am refăcut pe gratis. Mai lucrează cu mine?
    Fac un clip despre cum am rezolvat o problemă la o comandă. Dă bine sau mă strică?
    Aceeași femeie a primit de două ori la rând marfă spartă. Se mai întoarce dacă îi dau banii înapoi?
    S-a plâns, am rezolvat, mi-a mulțumit frumos și de atunci nu l-am mai văzut.
    O plângere rezolvată frumos îmi aduce ceva?
    Paradoxul recuperării, că greșeala te apropie de client, există?
    am intarziat cu tortul si i-am dat reducere, s-a dus oricum
    Merită să greșesc puțin și să repar spectaculos, ca să impresionez?
    I-am schimbat gratis țeava prost montată. Mă mai cheamă data viitoare?
    Turiștii au avut apă rece, le-am returnat o noapte. Mai vin la vară?
    Pun banii în compensații sau în verificarea coletelor înainte să plece?
    clienta noua, prima vopsea iesita prost. o mai recuperez?
    Cel care a reclamat și a fost despăgubit cumpără mai des decât ceilalți?
    Am rezolvat reclamația perfect, dar comenzile lui s-au rărit.`,
  "asimetria-sosirii": `
    E mai bine să ajungă coletul mai devreme decât am zis?
    Ce termen de livrare scriu pe site, două zile sau cinci?
    Zic „ajunge mâine”, chiar dacă nu-s sigur?
    Promit o săptămână și trimit în trei zile, ca să fie surpriză plăcută?
    Plătesc curier expres ca să ajungă înainte de ziua promisă?
    mi-a dat 3 stele doar pt ca a ajuns joi in loc de marti
    Anunț că episodul următor iese vineri, deși n-am terminat montajul?
    Câte zile îi zic omului că durează montajul, trei sau șapte, ca să fiu acoperit?
    Văd că nu ajunge comanda în ziua promisă. Îi dau de știre clientului sau aștept să mă sune el?
    Se supără lumea dacă ajunge cu o zi peste termen?
    Pizza a venit cu 20 de minute mai târziu și clientul n-a mai comandat o lună.
    Fac mobilă la comandă: spun trei săptămâni și poate termin în două sau zic exact?
    curierul a intarziat, nota mea a scazut. e normal?
    Mai bine promit puțin și fac mai mult?
    Am zis marți, iar comanda pleacă abia joi. Cu ce mă aleg?
    Dacă scriu termen lung ca să fiu sigur, pleacă oamenii la altul?
    coletul ajunge inainte de data anuntata, primesc macar un plus la nota?
    Predau albumul de nuntă peste termen. Cât de grav e pentru mirii mei?
    Magazinele scriu „livrare în 24 de ore” și nu se țin de cuvânt. Le aduce ceva bun?`,
  "culise-operationale": `
    Le arăt oamenilor munca din spate sau doar ce iese?
    Filmez cum frământ pâinea sau doar pâinea scoasă din cuptor?
    Merită să pun cadre din culise?
    ma intreaba toti de ce dureaza atat, desi lucrez la comanda lor zi si noapte
    Fac lumânările la comandă și durează o săptămână. Îi arăt clientului cum lucrez la ale lui, ca să aibă răbdare?
    Pun un geam între bucătărie și sală, să se uite lumea cum gătim?
    A ieșit cam slab documentarul. Mai povestesc cât am lucrat la el?
    Aplicația mea caută vreo zece secunde. Arăt ce face sau pun doar o rotiță?
    Pun pe TikTok cum lucrez sau doar produsul gata?
    Îi spun clientului la ce pas sunt cu comanda lui?
    Clientul crede că reparația a durat zece minute. Îi arăt poze cu motorul desfăcut?
    de ce mi se pare mai buna pizza cand vad cum o fac
    Contabilitatea nu se vede. Cum le arăt clienților câtă treabă e în spate?
    Trimit mirilor un mesaj când încep editarea fotografiilor și altul când termin?
    Tâmplar fiind, postez rindeluitul și șlefuitul sau numai masa finită?
    Oamenii se plâng de preț la croitorie. Dacă ar vedea orele de lucru, s-ar schimba ceva?
    site-ul arata „cautam in 200 de hoteluri”, de ce fac asta?
    Coletul întârzie. Le povestesc ce se întâmplă în atelier?
    Bucătarul să vadă și el clienții pentru care gătește?`,
  "cadenta-expedierii": `
    Coletul stă pe loc de două zile chiar înainte să ajungă. Îmi scade nota?
    Câte mesaje îi dau omului de când comandă până îi ajunge la ușă?
    aplicatia curierului arata de trei zile acelasi depozit si lumea se enerveaza pe mine
    Îi scriu imediat după comandă și apoi nu mai zic nimic două săptămâni. Stric ceva?
    Îi trimit clientului bucăți din montaj de la început sau abia când e aproape gata?
    Închei clipul cu logo-ul meu sau cu prăjitura tăiată?
    Îi scriu clientului și în dimineața livrării?
    Îi trimit o poză înainte să împachetez?
    Dau toate veștile din prima sau pe rând, până ajunge pachetul?
    Când îi zic clientului că a plecat pachetul?
    Fac mobilă la comandă în șase săptămâni. Când îi dau semne că lucrez?
    Pachetul s-a mișcat repede la început și apoi a înghețat la depozitul din oraș.
    tot dau refresh la urmarirea coletului si nu se schimba nimic
    Ultimele zile de așteptare îl enervează pe om mai tare decât primele?
    Îi arăt rochia de mireasă înainte de ultima probă sau la croit?
    Ce mesaj dau în ziua în care sosește curierul?
    Renovez o baie. Raportez des la început sau spre predare?
    Ce las pentru ultimele secunde ale filmării cu lemnul: masa terminată ori adresa mea?
    status livrare: cate notificari si cand`,
  "stampile-daruite": `
    Fac card cu ștampile la cafenea. Câte să aibă?
    A zecea cafea e gratis la mine, dar aproape nimeni n-ajunge până acolo.
    A șaptea tunsoare gratis sau a zecea?
    Îi bifez omului două căsuțe din oficiu sau pornește de la zero?
    dupa ce-si iau cafeaua gratis nu mai vin asa des. ce fac
    Scriu pe fiecare episod „3 din 8”, ca să se uite lumea până la ultimul?
    Am un curs video cu zece lecții și toți se opresc la a doua. Cum îi fac să-l termine?
    Le arăt cât au strâns deja sau cât mai au de strâns?
    Premiul e la 500 de lei cumpărături și n-ajunge aproape nimeni la el. E prea sus?
    Cum îi fac pe clienți să strângă toate cele zece cafele?
    Spălătorie auto: cardul de zece îl dau gol sau cu ceva deja bifat?
    de ce termini mai repede cand ai deja inceput
    Bara de progres la înscriere să pornească de la 20%?
    Clienții pierd cardul de fidelitate după două vizite.
    Frizerie: la câte vizite dau una din partea casei ca să prindă?
    Sala mea dă abonament gratis după 50 de intrări. Prea departe?
    Le scriu cursanților „ai făcut deja primul pas”?
    puncte de bun venit la inscriere, folosesc la ceva?
    Copilul strânge abțibilduri pentru fapte bune. Îi pun eu primele două?`,
  "fidelizare-supraestimata": `
    Are rost un program de fidelitate la o brutărie de cartier?
    Cei cu card de puncte cumpără dublu față de ceilalți. E meritul cardului?
    Dau puncte sau bani înapoi?
    Toți au cardul meu în portofel și vânzările stau pe loc.
    fac card pe niveluri, bronz argint si aur, sau incurc lumea
    Cei care s-au făcut membri pe canal se uită la tot ce pun. De la asta e sau erau oricum fani?
    Filmez evenimente pentru firme. Le fac a cincea filmare la jumătate de preț, ca să rămână la mine?
    Le las 5% celor cu card, dar ei veneau oricum. Pierd bani?
    O firmă vrea să-mi vândă un sistem cu puncte și zice că magazinele vând cu 30% mai bine. O cred?
    Cum îi țin pe cei care vin des, ca să nu plece la concurență?
    Ce să fac să revină clienții?
    Să fac program de fidelitate?
    A zecea cafea din partea casei: chiar îi face pe oameni să vină mai des?
    ștampile pe cartonaș la coafor, ajuta?
    Aplicația cu recompense costă 200 de lei pe lună. Își scoate banii?
    Cum știu dacă reducerea pentru clienți fideli mai aduce ceva sau dau bani pe geam?
    Membrii clubului cheltuie mult mai mult ca restul, deci bag bani în club?
    abonatii vechi primesc discount, cei noi nu, are logica?
    De ce au toate benzinăriile și supermarketurile carduri cu puncte?
    Spălătorie auto: a cincea spălare gratis sau nu mă complic?
    Recompensa pentru clienții constanți o fac în lei sau în stele de strâns?`,
  "letargia-abonatului": `
    Abonamentul se prelungește singur sau îl întreb pe om dacă mai vrea?
    După luna gratis le iau banii automat?
    Lumea se ferește să dea cardul la perioada de probă. Le e frică să nu uite să oprească plata?
    Am 40 de inși care plătesc lunar și nu folosesc nimic. Le scriu sau tac?
    le zic cu cateva zile inainte ca urmeaza plata sau tac, ca sa nu renunte
    Cursul meu video e cu plată lunară. Se oprește după trei luni sau merge până renunță omul?
    Cei care mă susțin lunar pe YouTube mai plătesc doar fiindcă au uitat de mine?
    Le-a expirat cardul la câțiva și n-au mai revenit.
    Cutia mea lunară cu lumânări se reînnoiește automat. Scriu asta mare sau în josul paginii?
    Câștig mai mult dacă uită să oprească plata?
    Cum fac să nu renunțe oamenii la abonament?
    mi-au luat bani de la sala desi nu mai merg de juni
    Aplicația de meditații: cer cardul la început sau abia după probă?
    Reînnoire automată sau reconfirmare la fiecare an?
    Îmi fac trial și mereu uit să închid. De ce nu mă mai înscriu nicăieri?
    Trei zile înainte de încasare trimit un e-mail de avertizare?
    Vreau membri plătitori pentru canal. Le spun clar cum opresc plata?
    revista noastra vrea abonati, le dam o luna de incercare care se termina de la sine?
    Se câștigă mult din clienții care uită că plătesc?
    Scriu lângă buton data la care începe să fie taxat?`,
  "cooptarea-clientilor": `
    Clienții veniți printr-un prieten sunt mai buni decât cei din reclamă?
    Cine vine din vorbă în vorbă rămâne mai mult la mine?
    Cui îi cer să mă recomande?
    cum aflu de unde a auzit lumea de mine
    Cei care intră pe canal fiindcă le-a trimis cineva clipul rămân sau se uită o dată și gata?
    Când le cer să mă recomande, din prima zi sau după câteva luni?
    O cumpărătoare veche s-a lăsat de mine și au dispărut și cele trei venite din partea ei.
    Fac un clip în care îi rog pe abonații vechi să mă recomande?
    Un fotograf îmi tot trimite firme la filmat. Rămân mai mult la mine decât cele de pe internet?
    Merită să mă bazez pe recomandări?
    Dau o lună gratis celui care îmi aduce un prieten la sală. Îmi scot banii?
    Elevii trimiși de alți părinți se lasă mai greu de meditații?
    daca pleaca unul din gasca pleaca toti
    Pe fișa de la cabinet trec și cine l-a trimis pe pacient?
    Clientul adus de o rudă cheltuie mai mult?
    Program „adu un prieten”: pe cine invit în el?
    Un mușteriu vechi s-a mutat la concurență. Ce fac cu cei pe care mi i-a adus?
    Investesc în reclame sau în bonusuri pentru recomandări?
    vecina mi-a trimis trei cliente la unghii, astea sunt mai statornice?`,
  "rasplatire-cedata": `
    Cui îi dau reducerea, celui care mă recomandă sau celui care vine?
    Am oferta „adu un prieten și ai 20 de lei” și nu se mișcă nimeni.
    Li se pare aiurea oamenilor să mă recomande pentru bani?
    la sfarsitul clipului zic trimite-l cuiva care are nevoie sau le promit ceva daca il trimit
    Dau voucher amândurora, și celui care recomandă, și celui recomandat?
    Pun în colet un cartonaș cu un cod pentru altcineva. Ce scriu pe el?
    Fac tragere la sorți pentru cine mă recomandă?
    Le dau ceva celor care mă recomandă?
    Zic de codul de reducere la finalul clipului. Cum fac să-l trimită lumea și altora?
    Scriu „câștigi 30 de lei” sau „fă-i cadou 30 de lei”?
    Cum formulez invitația ca elevii mei să mai aducă un coleg la meditații?
    aduci o prietena si primeste ea manichiura mai ieftina, merge?
    Clienții mulțumiți nu zic nimănui de mine. Le ofer bani?
    Bonusul îl ia cel nou sau cel vechi?
    Sală de sport: „vino cu un prieten”, cine primește luna gratuită?
    Vreau ca abonații să dea mai departe codul. Pe cine pun în față în text?
    mi-e jena sa trimit prietenilor linkuri din care castig eu
    Program de recomandări la service-ul auto, cum îl fac să meargă?
    Turiștii mulțumiți pot dărui prietenilor o noapte mai ieftină?`,
  "sondarea-clientelei": `
    Îi întreb pe clienți ce să schimb?
    Cum aflu ce vor oamenii de la mine?
    Arăt filmul la zece inși înainte de premieră. Cum aflu ce nu le-a plăcut?
    am strans o gramada de pareri si nu stiu ce fac cu ele
    Am impresia că îi deranjează ceva la mine în magazin, dar nimeni nu zice nimic.
    Le cer urmăritorilor părerea despre clipuri sau fac cum știu eu?
    Merită să pierd vremea cu păreri?
    Fac un sondaj sau cer părerea câtorva oameni la casă?
    O cumpărătoare mi-a zis că n-am mărimi mari. Mă iau după ea?
    Ce îmbunătățesc întâi la magazin?
    Las un caiet de sugestii la intrarea în restaurant?
    Chestionar de satisfacție după tuns, ajută la ceva?
    trimit formular cu 20 de intrebari dupa fiecare comanda?
    Sunt dentist și nu știu de ce unii pacienți nu mai revin. Cum aflu?
    Ce două întrebări pun la final oaspeților de la pensiune?
    mi-e teama sa cer feedback, daca aud numai rele?
    Unii vor muzică mai încet, alții mai tare. Cum aleg ce schimb din ce mi se spune?
    Dacă îl întreb pe cumpărător ce notă îmi dă, vine mai des doar pentru că l-am întrebat?
    Patronul de la chioșc zice că știe el mai bine ce vrea lumea. Pierde ceva?`,
  "mostra-neceruta": `
    Dau ceva gratis la intrare, chiar dacă omul pleacă fără să ia nimic?
    Fac degustare la ușa brutăriei. Pierd bani sau scot mai mult?
    Pun o mostră gratis în colet, fără să-i spun?
    anul trecut am facut cadou o sticla de vin, anul asta am bani doar de ciocolata. mai bine nimic?
    Le fac urmăritorilor un clip în plus, ca surpriză, fără să cer nimic. Se leagă mai tare de mine?
    Le dau gratis celor care mă urmăresc niște filtre video făcute de mine. Mă aleg cu ceva?
    O firmă vrea să pun în pachetele mele fluturași cu reduceri de la ei. Zic da?
    Dau mostre la toată lumea sau doar cui plătește ceva?
    Am dat mostre gratis o lună întreagă și nu știu dacă a meritat.
    Le dau să guste gratis. Cumpără pe urmă?
    Le dau clientelor o cafea cât așteaptă la coafor. Cheltuiesc mai mult?
    ofer un pahar de vin la intrarea in magazinul de haine, merita?
    Un cadou surpriză la comanda online îi aduce înapoi?
    De ce cumpăr ceva după ce mi s-a dat gratis un pahar de suc în magazin?
    Pun un săculeț de lavandă în fiecare pachet, fără explicații?
    Anul trecut am oferit coșuri scumpe partenerilor. Dacă fac acum ceva mai modest, se supără?
    La pensiune las prăjituri în cameră, din partea casei. Îmi scot banii?
    Tombolă cu condiții sau un mic dar pentru toată lumea?
    calendar gratis la fiecare client de la service, bani aruncati?`,
  "marcaj-artizanal": `
    Scriu „făcut de mână” pe etichetă? Chiar îi pasă cuiva?
    Cum le arăt că lumânările le torn eu, nu le iau din China?
    Merge să scriu „cu drag” pe borcanele cu dulceață?
    in clipul cu sapunuri zic ca le lucrez eu sau se vede oricum
    Vând coșuri împletite de bunica. Scriu pe pagină cine le-a lucrat?
    Vine 8 martie. Zic că bijuteriile sunt lucrate de mine sau las doar prețul?
    Dacă zic că am lucrat opt ore la o geantă, pot să cer mai mult pe ea?
    O mașină îmi face jumătate din treabă. Mai am voie să zic că e lucrat manual?
    Cum fac să se vadă în clip că e handmade, nu de la fabrică?
    Contează că e lucrat manual?
    „Handmade” mai spune ceva sau s-a tocit?
    Croșetez jucării. Pomenesc pe etichetă câte ore am stat la ele?
    brelocuri de lemn sculptate de tata, cadou pentru corporatisti, zic ca-s manuale?
    Merită să-mi arăt mâinile frământând aluatul?
    De ce dau oamenii mai mult pe o cană strâmbă de la olar?
    Fac bucătării și jumătate e tăiată la CNC. Cum o numesc corect?
    Vine Crăciunul: subliniez că fularele sunt tricotate de mine?
    E mai atrăgător un săpun de casă decât unul industrial?
    la o piesa de schimb scriu ca e lucrata artizanal?`,
  "remanenta-amagirii": `
    Am mințit un client și a aflat. Se mai repară ceva?
    Îi spun adevărul, că i-am uitat pachetul pe raft, sau dau vina pe curier?
    Am zis ceva neadevărat într-un clip și m-au prins în comentarii. Cum îi fac să mă creadă iar?
    Am pus în documentar o scenă jucată și n-am zis. Acum a aflat lumea.
    cat dureaza pana ma cred iar dupa ce i-am dezamagit
    Ajunge să promit că nu se mai întâmplă?
    Clienții nu mă mai cred. Ce fac?
    Am lăudat crema mai mult decât merita și s-au prins. Recunosc?
    Cum le recâștig încrederea?
    Țin un discurs în care recunosc că firma a greșit. Promit ceva concret?
    Am scris „lână 100%” și era amestec. Cum mai dreg busuiocul?
    mi-am mintit sotia cu banii, o sa mai aiba incredere?
    Meșterul mi-a promis de trei ori și n-a venit. De ce nu-l mai cred, deși acum vine?
    Ajung scuzele sau trebuie să fac ceva?
    Copilul a mințit la școală. Cum își recapătă încrederea noastră?
    Am dat vina pe furnizor și s-a aflat că era vina mea.
    Se câștigă greu și se pierde repede încrederea, e adevărat?
    sponsor nedeclarat in clip, abonatii sunt furiosi, ce fac de acum
    Am greșit o factură, fără intenție. E la fel de grav ca o minciună?`,
  "cumparatori-rari": `
    Am o marcă mică și clienții vin rar. Greșesc eu undeva?
    La magazinul mare din colț vin aceiași în fiecare zi, la mine o dată pe lună. De ce?
    Fac clipuri pentru cei care mă urmăresc deja sau pentru oameni noi?
    canalul meu e la inceput si nici astia care ma urmaresc nu se uita la toate. e de rau?
    Mă chinui să-i țin pe ăștia vechi sau caut oameni noi?
    Iau o singură dată și apoi dispar.
    De ce ia lumea pâine tot de la ăia mari, dacă a mea e mai bună?
    Fiecare clip trebuie să se înțeleagă și fără cele dinainte?
    Toți au fost mulțumiți de cozonac, dar nu mai vin. De ce?
    E normal să revină doar câțiva?
    Fac săpunuri de casă și majoritatea cumpără o dată pe an. Trebuie să-mi fac griji?
    De ce au mărcile uriașe și clienți mai mulți, și mai fideli?
    bugetul de reclama il dau pe clientii existenti sau pe cei care n-au auzit de mine
    Cresc dacă îi fac pe actualii mei cumpărători să ia mai des?
    Berăria mea artizanală are puțini fideli. E o problemă de gust sau de mărime?
    Cum crește un brand mic, prin loialitate sau prin public nou?
    am 50 de clienti, doar 6 au luat a doua oara
    dubla pedeapsa a marcilor mici, ce e asta?
    Vecinul cu lanț de patiserii are cozi zilnic cu aceleași fețe, eu văd mereu alți trecători.`,
  "multiplicatorul-tarp": `
    Chiar e de cinci ori mai ieftin să păstrezi un client decât să aduci altul?
    Cumpărătorii vechi chiar lasă mai mulți bani?
    Cum calculez cât mă costă un cumpărător nou?
    o agentie imi zice sa bag banii in aia vechi, ca ies mai bine. o cred?
    Vreau să zic într-un clip că un om nou te costă mult mai mult decât unul vechi. Am pe ce mă baza?
    Am găsit pentru discurs o cifră despre cât costă un cumpărător nou, dar nimeni nu scrie de unde e. O zic?
    E mai ușor să vinzi cuiva care a mai luat de la tine?
    Montez un video pentru o agenție și vor pe ecran „un cumpărător nou costă de 5x mai mult”. Îl las?
    Tot aud că e mai scump să aduci oameni noi, dar nimeni nu-mi arată de unde a scos-o.
    Bag banii în oameni noi sau în cei vechi?
    Cine a făcut studiul cu „de 5 ori mai scump să atragi clienți”?
    am vazut intr-un curs ca un client nou costa de 5-25 ori mai mult
    Merită un card de fidelitate sau mai bine plătesc promovare?
    Consultantul îmi arată un slide cu retenția mai ieftină decât achiziția. Îi cer sursa?
    Cum socotesc cât m-a costat fiecare om venit din reclame?
    Clienții fideli ai salonului sunt chiar cei mai profitabili?
    statistica aia despre pastrarea clientilor e mit?
    Scriu un articol despre loialitate și caut dovada pentru celebra cifră cu cinci.
    Cei care se întorc ar fi venit și fără punctele mele de fidelitate?`,
  "anecdota-si-procentul": `
    Ce țin minte oamenii mai bine, povestea sau cifrele?
    În clip pun statistici sau un om care a pățit asta?
    am dat o gramada de procente in prezentare si a doua zi nu mai stia nimeni niciunul
    Țin un discurs la firmă. Dau date sau exemple din viață?
    Nimeni nu reține numerele din clipul meu, dar întâmplarea cu clienta o știu toți.
    Documentarul meu are numai date și grafice. Caut și un om căruia i s-a întâmplat?
    Ce crede lumea mai ușor: o clientă care zice că a ajutat-o crema sau un studiu pe 500 de oameni?
    Toți îmi zic să bag storytelling în loc de date. Au dreptate?
    Pun nota medie sau o singură recenzie lungă, de la o clientă?
    Un caz real bate o statistică?
    Cer donații: spun povestea Anei sau câți copii ajutăm?
    La ședință îmi adorm colegii cu tabele. Ce le rămâne în cap?
    stire cu cifre sau cu un caz
    Povestea unui pacient convinge mai tare decât rata de reușită a tratamentului?
    Predau istorie. Elevii uită anii, dar știu întâmplările.
    E adevărat că o poveste se reține de 22 de ori mai bine?
    Vând panouri solare: dau economia medie sau ce a pățit nea Gheorghe?
    Pot să folosesc și întâmplarea, și procentul în același clip?
    cum fac o statistica sa nu fie uitata pana maine`,
  "procente-nascocite": `
    E adevărat că reținem 90% din ce facem și 20% din ce auzim?
    La un curs mi-au zis că s-a dovedit la Stanford: o poveste se reține de 22 de ori mai mult. Să cred?
    E reală piramida învățării?
    trainerul ne-a aratat o schema cu cat la suta retinem din ce vedem, auzim si facem. o pun si eu intr-un clip?
    Pot să scriu pe pagina atelierului meu că reții 90% din ce lucrezi cu mâna ta?
    Cât la sută din ce aude reține omul?
    Am pentru documentar o statistică grozavă despre cum învață oamenii, dar nu scrie nicăieri cine a măsurat. O folosesc?
    Am zis într-un clip că ținem minte 20% din ce auzim și unul mi-a cerut sursa.
    Reții 70% din ce discuți cu alții, e pe bune?
    De unde vine ideea că reținem mai mult din ce facem decât din ce auzim?
    Piramida aia cu 10% citit, 50% văzut, 90% predat altora
    profa de pedagogie zice ca uitam 80% din ce auzim, are dovezi?
    Vreau să scriu în prezentare că poveștile sunt de 22 de ori mai memorabile. Mă fac de râs?
    Cum verific o cifră frumoasă găsită pe internet înainte s-o pun în film?
    Conul experienței al lui Dale e real?
    Un speaker motivațional a dat procente despre memorie. Le-a scos din burtă?
    toata lumea citeaza acelasi studiu si nu-l gasesc nicaieri
    Ajută poveștile la ținut minte sau e doar vorbă de marketing?
    Scriu într-un material didactic cât reține elevul dacă vede și aude. Ce procent e corect?`,
  "pestisorul-auriu": `
    Am auzit că avem atenția unui peștișor, 8 secunde. E pe bune?
    Clip scurt sau lung?
    mi s-a spus sa fac clipurile cat mai scurte, ca lumea nu mai are rabdare. asa e?
    Cât de lung fac filmul, ca să nu plece lumea?
    Împart filmul în episoade scurte sau îl las întreg?
    Mi se uită lumea doar la jumătate din clip.
    Pe pagina cu lumânări pun un singur video lung sau trei mici?
    Cât pot să vorbesc la un discurs până se plictisește sala?
    Pe YouTube se vede doar o treime din episodul meu. E prea lung?
    Chiar nu se mai poate concentra lumea ca pe vremuri?
    De ce ies oamenii din clip după trei secunde?
    Cât de lung să fie un clip pe TikTok?
    Cât trebuie să dureze un clip?
    Fac clipul de 30 de secunde sau de un minut?
    Trainerul zice că trebuie să schimb cadrul la opt secunde, că atât ține mintea omului.
    Generația tânără nu mai are capacitate de concentrare, e dovedit?
    Lecția video are 25 de minute. E obligatoriu să fie sub șase?
    atentia umana a scazut sub cea a unui peste auriu
    Copilul meu stă trei ore la un joc, dar zece minute la teme. Cât e de fapt atenția lui?
    Documentarul meu are 90 de minute și producătorul vrea 40.
    procent mic de vizionare la filme lungi, ma ingrijorez sau ma uit la minute?
    Cât timp e omul dispus să se uite la o prezentare de produs?
    Podcastul de două ore mai are ascultători sau îl scurtez?
    Cât de lung fac clipul?
    Câte secunde să aibă un clip?
    Cât să țină un video?
    cat dureaza un clip bun`,
  rasturnari: `
    Cum fac povestea mai interesantă?
    În documentarul meu totul merge bine, nu e niciun conflict și parcă adormi.
    La „Despre noi” scriu și momentele grele ale brutăriei, sau doar ce a mers?
    Câte răsturnări de situație pun într-un clip de un minut?
    Pun toate necazurile la început și tot binele la sfârșit, sau le amestec?
    filmul meu e previzibil, la mijloc nu se mai intampla nimic
    În discurs vorbesc doar despre reușite sau și despre eșecuri?
    Personajul din film are numai probleme. E prea mult?
    Inventez un necaz în clip, ca să fie mai multă tensiune?
    Când explic ceva, sar de la o idee la alta ca să fie mai viu?
    Pun o răsturnare de situație în poveste?
    cum fac un documentar sa nu plictiseasca
    Povestea merge drept, fără nicio surpriză. E prea plată?
    De câte ori schimb direcția într-un film de douăzeci de minute?
    De ce mă ține lipit de ecran un serial cu suișuri și coborâșuri?
    scenariul meu e liniar, cum il fac sa aiba suspans
    Eroul reușește tot din prima. Se plictisește cititorul?
    Într-un vlog de călătorie arăt și trenul pierdut, sau doar peisajele?
    Aranjez scenele vesele și triste alternativ sau le grupez?
    Spun în video că prima încercare de a repara mașina a dat greș?
    Filmul de nuntă e numai zâmbete. Pun și emoțiile, ploaia, panica dinainte?
    cate schimbari de noroc are un roman bun?
    La o prezentare științifică fac întorsături sau merg în linie dreaptă?`,
  "deznodamant-dezvaluit": `
    Dacă le spun finalul din titlu, stric povestea?
    Arăt prăjitura gata de la începutul clipului sau abia la sfârșit?
    daca arat din prima ca omul a scapat, mai sta cineva la film?
    Toată lumea știe cum s-a terminat procesul. Mai are rost să fac documentarul?
    Dau spoiler la început?
    Filmez cum zugrăvesc. Arăt rezultatul din prima sau îl las la urmă?
    Curăț canapele. La „înainte și după”, cu care încep?
    Fac recenzii de filme. Pot să zic cum se termină?
    Cât dezvălui în trailer?
    În discurs zic din prima cum s-a încheiat întâmplarea sau păstrez surpriza?
    Spun finalul de la început?
    Mi-a zis colega cine e criminalul. Mai are rost să văd serialul?
    Restaurez o mobilă veche. Pun cadrul cu ea lucioasă în deschidere?
    spoilerele chiar strica filmul?
    Titlul „Cum am pierdut 30 de kile” dă totul de gol?
    Pe copertă arăt tortul finit sau o parte acoperită?
    Un studiu zicea că ne place mai mult când știm sfârșitul. Se confirmă?
    Povestesc o expediție: încep cu vârful atins sau cu plecarea?
    La machiaj, clipul pornește de la rezultat ori de la fața curată?
    am zis deznodamantul in primele 5 secunde si au plecat, din cauza asta?`,
  "ghicitul-prealabil": `
    În clip pun o întrebare și răspund după două secunde. Țin minte mai ușor așa?
    Îi las să ghicească întâi câte ore arde lumânarea și abia apoi le zic?
    Un quiz la începutul clipului?
    la prezentare cer salii sa zica un numar si abia dupa aia arat cat e de fapt. are vreun rost?
    Fac lecții pe YouTube și elevii nu rețin nimic. Îi pun să încerce ei întâi?
    Filmul are cinci capitole. La fiecare îi pun întâi să ghicească ceva?
    Îi pun să ghicească sau le spun direct?
    Dacă încearcă să ghicească și greșesc, nu rămân cu prostia în cap?
    Am pus un test la începutul lecției video și mulți au ieșit imediat.
    Pun în mail „ghici câte pâini facem pe noapte” și dedesubt numărul. Prinde?
    Ghid turistic: îi întreb pe oameni câți ani are cetatea înainte să le spun?
    copilul invata la geografie, il pun sa raspunda inainte sa citeasca lectia?
    Cum fac să rămână publicul cu prețul sau cu cifra importantă din prezentare?
    Profesor de engleză: dau testul înainte de predare?
    Întreb în story „cât crezi că ține bateria?” și dau răspunsul după. Îi ajută să rețină?
    Dacă răspund aiurea la început, învăț mai bine după?
    la muzeu pun intrebari pe panouri si raspunsul sub clapeta
    Le dau variante A, B, C înainte de explicație?
    Vreau ca pacienții să rețină cum se periază corect. Îi întreb întâi pe ei?`,
  "amanuntul-savuros": `
    Dau multe amănunte pe lângă subiect. Mai înțelege cineva ideea?
    toti tin minte catelul din clip si niciunul nu stie ce am explicat
    Am o secvență tare de tot, dar n-are legătură cu tema. O las în documentar?
    Alții pun un joc pe jumătate de ecran cât vorbesc. Să pun și eu?
    Bag în clip o curiozitate fără legătură, ca să nu plece lumea?
    Fac multe paranteze când țin un discurs. E rău?
    Scot glumele din tutorial?
    Ce tai din film când am prea multe lucruri interesante?
    Pe pagina cu lumânări am amestecat povestea atelierului cu modul de folosire. Încurcă?
    Las un gif haios pe fundal cât explic?
    Profesoara povestește atâtea bancuri că elevii uită lecția.
    Pun fapte trăsnite la marginea manualului, ca să fie mai atrăgător?
    divaghez cand explic, dar lumea rade. e bine?
    Ghid de muzeu: anecdotele picante îi ajută pe turiști să înțeleagă exponatul sau îi distrag?
    Animația drăguță din colțul slide-ului distrage de la explicație?
    detalii interesante care n-au treaba cu subiectul, le pastrez?
    Rețeta mea începe cu o poveste lungă despre vacanța în Italia. O tai?
    Ce exemplu ajută la explicat și ce exemplu doar umple timpul?
    Documentarul despre albine are și o paranteză amuzantă cu un vecin. O arunc?`,
  "fraza-dublata": `
    Pun și text pe ecran cât vorbesc?
    Merită să stau să fac subtitrare la fiecare clip?
    Scriu pe clip tot ce zic sau doar cuvintele importante?
    lumea citeste subtitrarea si nu se mai uita la produs
    Pe slide-uri pun tot ce spun sau doar două-trei cuvinte?
    Mulți se uită la clip cu sunetul oprit. Cum înțeleg ce zic?
    Filmul e în română. Îl mai subtitrez?
    În clip zic numele brutăriei sau ajunge să-l scriu?
    Arăt cum împletesc cozonacul. Mai scriu ceva peste filmare?
    Am subtitrări și deasupra un titlu mare cu aceeași propoziție. E prea mult?
    Pun subtitrări la clip?
    Scriu pe ecran cuvânt cu cuvânt ce spun?
    Le citesc elevilor de pe planșă sau le vorbesc liber?
    captions la tiktok, pe un rand sau pe doua?
    Mama nu aude bine și se uită la clipuri. Contează că apare scris ce spun?
    Fac un tutorial de coafură. Textul mare acoperă mișcarea mâinilor?
    De ce nu văd ce se întâmplă în film când citesc jos traducerea?
    Prezentarea are paragrafe întregi și sala citește în loc să mă asculte.
    las doar un cuvant langa piesa pe care o arat sau toata explicatia
    Subtitrarea ajută la ținut minte numele firmei?
    Reel-uri mute în autobuz: scriu dialogul pe ele?`,
  "semnalizare-vizuala": `
    Cum le arăt unde să se uite?
    Fac tutoriale pe calculator și toți mă întreabă pe ce buton am apăsat.
    Săgeată, cerculeț sau zoom?
    in clip zic „aici, jos” si nimeni nu pricepe la ce ma refer
    Filmez genți. Cum îi fac să observe un detaliu, de exemplu cusătura?
    Am o hartă în documentar și se pierde lumea pe ea.
    Graficul din prezentare are zece linii și doar una contează. O colorez numai pe ea?
    Pun etichete pe părțile rucsacului, direct pe poză, sau fac o legendă?
    Pun în clip o săgeată care clipește, când vorbesc despre o piesă?
    am incercuit cu rosu tot ce era important si acum nu mai iese nimic in fata
    Predau biologie cu planșe. Colorez doar organul despre care vorbesc?
    Manualul de montaj al dulapului îi zăpăcește pe clienți. Cum marchez pașii?
    mut mouse-ul pe ecran si nu-l urmareste nimeni
    Filmez cum schimb o placă de frână. Cum indic șurubul?
    Numerotez părțile din schemă sau scriu numele lângă ele?
    Fac un spot de lumină pe piesa importantă sau o vopsesc în altă culoare?
    Slide-ul meu are de toate și sala nu știe ce să citească.
    cum subliniez ceva intr-o poza cu explicatii
    Împart un film explicativ lung în capitole cu titlu?`,
  "blestemul-cunoasterii": `
    Știu bine meseria, dar când o explic nu mă înțelege nimeni.
    mie mi se pare simplu ce zic in clip, dar nu pricepe nimeni
    Fac pâine de 20 de ani. Cum explic cuiva care n-a frământat niciodată?
    Filmul îl arăt întâi unui specialist sau unuia de pe stradă?
    Țin un discurs în fața unora care n-au habar de domeniul meu. Explic și ce mi se pare evident?
    Cum aflu dacă pagina mea e clară și pentru un străin?
    Fac tutoriale de montaj și nu-mi dau seama unde se încurcă începătorii.
    Instrucțiunile le scrie cel mai priceput din echipă sau unul nou?
    La rețetă scriu că e gata repede și toți îmi zic că au stat cu orele.
    Cui dau scenariul la verificat?
    Sunt contabilă și clienții dau din cap, dar nu înțeleg ce le explic.
    medicul mi-a vorbit numai in termeni si am plecat mai confuz
    Cine citește textul site-ului înainte să-l public, colegul sau vecina?
    De ce profesorii foarte buni la mate explică prost?
    Folosesc cuvinte din meserie fără să-mi dau seama.
    bunicul nu intelege cum merge telefonul si eu imi pierd rabdarea
    Manualul de montaj al mobilei mele îi derutează pe oameni.
    Documentar despre albine: cât de multe presupun că știe spectatorul?
    Cât timp îi zic unui ucenic că îi ia, dacă mie îmi ia zece minute?`,
  "lectura-continuata": `
    De ce nu citește nimeni până la capăt articolele mele mai triste?
    Fraze scurte sau lungi?
    Lumea dă scroll și nu ajunge la sfârșitul postării.
    am scris despre niste caini abandonati si toti pleaca dupa doua randuri
    Când înregistrez vocea pentru film rămân fără aer la jumătatea frazei.
    Filmul meu e despre o înmormântare. O să plece lumea?
    Lumea intră pe blog și pleacă după primul paragraf.
    Am scris pe site, pe vreo 20 de rânduri, cum am început cu lumânările. Ajunge cineva până jos?
    Scenariul are propoziții de câte trei rânduri. Le tai în două?
    Cum scriu un text lung fără să pierd oamenii pe drum?
    De ce se uită oamenii la clipuri triste?
    Newsletterul e deschis de mulți, dar aproape nimeni nu ajunge la ultimul rând.
    Cum scriu o poveste lungă pe Facebook care să fie citită toată?
    ma opresc din citit dupa trei fraze intortocheate, asa patesc si altii cu textul meu?
    Paragrafe kilometrice pe pagina „Despre noi”. Le sparg?
    Creez un pic de neliniște la început, ca omul să citească mai departe?
    am un text despre boala mamei, foarte trist, cum fac sa nu il abandoneze lumea
    Raportul pentru ONG are 12 pagini și nimeni nu-l duce la capăt.
    Cuvintele grele îl fac pe cititor să renunțe la jumătate?
    Scriu romane pe bloc și cititorii se pierd după capitolul întâi, că e apăsător.`,
  "etalon-familiar": `
    Cum zic o cifră uriașă ca s-o înțeleagă oricine?
    În documentar zic „12.000 de hectare” și nu-și dă seama nimeni cât e.
    clientele ma tot intreaba cat de mare e lumanarea, desi am scris dimensiunile
    Spun „cât două terenuri de fotbal” sau zic metrii exacți?
    Pun o monedă în poza cu cerceii, ca să se vadă mărimea?
    În discurs zic „trei miliarde”. Cum îi fac să simtă cât înseamnă?
    În clip spun „greu cât un pui de elefant” sau scriu kilogramele?
    Oala are 12 litri și oamenii nu știu dacă e mult sau puțin.
    Merge o metaforă în reclamă?
    Numerele mari nu le spun nimic oamenilor. Cu ce le compar?
    Terenul are 800 de metri pătrați și cumpărătorii nu-și imaginează cât vine asta.
    Cum le arăt copiilor cât de departe e Luna?
    5 gigawati, cu ce compar ca sa priceapa bunica
    Ghiozdanul cântărește 900 de grame. Cum zic asta mai pe înțeles?
    ONG-ul a strâns 40 de tone de gunoi. Cum fac cifra să impresioneze?
    Dau exemplu „cât o cutie de chibrituri” pentru porția de brânză?
    E greu de ținut minte bugetul în milioane. Ajută o paralelă cu salariul?
    Spun că lotul e cât o curte de școală sau dau suprafața în ari?
    tabloul are 40 pe 60 si lumea se mira ca e mic cand ajunge`,
  "neuro-ornament": `
    Pun o poză cu creierul în clip, ca să fie mai convingător?
    Zic de dopamină în clip?
    Scriu că mirosul lumânării „activează serotonina”?
    Mă crede sala mai mult dacă aduc neuroștiința în discurs?
    Fac un film despre obiceiuri. Spun și ce se petrece în neuroni sau tai partea asta?
    daca pun „neuro” in numele ceaiului se vinde mai bine?
    La prăjitura cu ciocolată scriu „eliberează endorfine” sau doar că e bună?
    De ce pare mai deștept cineva când vorbește despre neuroni și hormoni?
    În toate clipurile aud de cortizol și dopamină. Înseamnă ceva sau doar dă bine?
    Îi impresionează pe clienți termenii de neuroștiință?
    „Neuromarketing” sună bine, dar chiar vinde?
    Un trainer arată scanări cerebrale la fiecare slide. Îl fac mai credibil?
    pun un rmn colorat in articol, il crede lumea mai mult?
    Cursul meu de limbi „reprogramează sinapsele”. Scriu așa ceva?
    E doar vrăjeală când zic „creierul tău reptilian”?
    Oferta de masaj să pomenească oxitocina?
    De ce mă las dus când aud „oamenii de știință au văzut în cortex”?
    Explic un truc de vânzare prin amigdală sau pe românește?
    Fac un clip despre frică. Bag termeni medicali despre creier?`,
  "paleta-de-culori": `
    Contează ce culori pun pe ambalaj, ca să vând mai bine?
    Am dat de un tabel în care albastrul dă încredere și verdele liniștește. Îmi aleg eticheta după el?
    Fundal roșu sau albastru la reclamă?
    Zugrăvesc brutăria în galben sau în verde? Se zice că galbenul binedispune.
    O clientă mi-a zis că eticheta neagră o duce cu gândul la înmormântare.
    stau de o saptamana sa aleg nuanta cutiei, are vreun rost
    Pun un filtru pe clip, ca prăjiturile să aibă o nuanță mai aurie?
    Montez un film despre o despărțire. Îl dau pe gri sau pe albastru, ca să simtă lumea tristețea?
    Trimit lumânări și în străinătate. Acolo verdele și negrul transmit altceva?
    La coperțile de pe YouTube pun când verde, când galben. Rămân la o singură nuanță?
    Ce culoare aleg la o reclamă nouă?
    Butonul de comandă roșu sau verde?
    psihologia culorilor, e serioasa sau povesti
    Rebranding: schimb logo-ul din portocaliu în albastru ca să par de încredere?
    Designerul îmi cere bani pentru studiul de culoare al mărcii. Merită?
    De ce asociem negrul cu doliul?
    ce culoare vinde cel mai bine
    Cabinet de psihologie: pereți bleu sau crem, simte omul diferența?
    Clienții din altă țară înțeleg altfel o cutie roz?
    Butonul se pierde în fundal. Schimb culoarea lui sau fundalul?`,
  "procente-din-neant": `
    E adevărat că 90% din decizia de cumpărare ține de culoare?
    Am auzit la un curs că imaginile se văd de 60.000 de ori mai repede decât textul. Bag cifra asta în clip?
    Un designer zice că nuanța potrivită te face cu 80% mai ușor de recunoscut. De unde a scos cifra?
    Agenția mi-a trimis o prezentare plină de procente despre poze și nuanțe, fără nicio sursă.
    De unde știu dacă o statistică de pe net e inventată?
    Naratorul din documentar zice „studiile arată”, dar nu știu care studii. Las fraza?
    toti repeta aceeasi cifra pe tiktok si nu dau de niciun studiu
    Vreau să-mi încep discursul cu un procent care să-i lase cu gura căscată. Cum verific dacă e adevărat?
    Pot să pun un procent în reel, dacă l-am văzut pe zece bloguri?
    Cum aflu sursa unei cifre?
    Pe un slide scrie că oamenii judecă după culoare în 90 de secunde. Cine a măsurat?
    creierul proceseaza vizual de 60000 de ori mai rapid, mit sau realitate
    Vând vopsele. Pot scrie că roșul crește vânzările cu un anumit procent?
    Un client îmi cere sursa pentru cifra din ofertă și eu am luat-o de pe un blog.
    Statisticile din marketing sunt luate din burtă?
    de ce apare acelasi numar peste tot si nimeni nu zice de unde
    Scriu un articol și am găsit un procent superb, fără autor și an. Renunț la el?
    Profesorul ne-a dat un infografic cu 80% recunoaștere de brand datorită culorii. E corect?
    Cum prind o cifră falsă înainte s-o repet în fața clienților?`,
  "mitul-stacojiu": `
    Sunt mai atrăgătoare dacă mă îmbrac în roșu când filmez?
    Pe coperta clipului am fundal bordo, bluză bordo și săgeată bordo. E prea mult?
    Cu ce culoare de bluză mă pozez, ca să ies mai frumoasă?
    Vând rujuri bordo. Pot să zic că te fac irezistibilă?
    Se zice că e culoarea pasiunii. O pun pe fundal la poza de profil?
    La discurs merg cu cravată grena sau bleumarin? Vreau să mă placă sala.
    am citit ca o rochie visinie te face mai frumoasa in ochii barbatilor, e pe bune
    Fotograful îmi zice să port ceva vișiniu, că așa ies mai frumoasă.
    Îmbrac ospătărițele în vișiniu, ca să pară mai drăguțe?
    rochie bordo in clip, da sau nu
    ma imbrac in rosu la prima intalnire, ajuta?
    Efectul roșu, cel din studii cu femei și bărbați, mai e valabil?
    Ruj roșu sau natural pentru poza de pe un site de întâlniri?
    Fac ședințe foto. Fundalul roșu îl avantajează pe model?
    Am citit că bărbații se uită mai mult după femeile în roșu. E dovedit?
    Cămașă roșie sau albastră la bal, ca să mă placă fata?
    colega zice ca de cand poarta palton rosu are mai multi admiratori
    Chenar roșu în jurul feței pe miniatură, ca să par mai atractivă?
    Vând rochii roșii. Pot să scriu că atrag privirile bărbaților?`,
  "trucuri-retestate": `
    Am văzut pe TikTok tot felul de trucuri cu forma și culoarea pachetului. Chiar merg?
    Întorc cana cu toarta spre dreapta în poză, ca s-o vrea lumea mai mult?
    Am dat o grămadă de bani pe cărți de vizită din carton gros și tot nu mă ia nimeni în serios.
    La clipul cu înainte și după, pun partea veche în stânga?
    Dacă fac eticheta mai țipătoare, pare borcanul mai mare?
    Desenez mai mulți biscuiți pe pungă, ca să pară mai plină?
    Caut nume pentru o lumânare micuță. Contează cum sună?
    in meniu pun salatele in stanga si prajiturile in dreapta, se vinde altfel
    Sigla rotundă transmite confort?
    Filmez borcanul întors spre mâna cu care îl iei sau cum se vede mai bine?
    Un sfat zicea să pun furculița în poză spre mâna dreaptă. Ajută la ceva?
    mapa mai grea face oferta mai serioasa?
    Culorile aprinse fac cutia să pară mai mare?
    Logo colțuros sau rotunjit, simte omul vreo diferență?
    Numele cu „i” par mai mici? Vreau să botez o mașinuță.
    Am citit un articol cu „10 șmecherii de ambalaj”. Câte sunt adevărate?
    Pun imaginea produsului jos pe cutie ca să pară mai greu?
    Tipăresc invitațiile pe hârtie grea ca să par important?
    psihologia formelor la ambalaje e reala sau povesti`,
  "font-chinuit": `
    Ce font pun la subtitrări, ca să se citească ușor?
    Dacă scriu cu litere încâlcite, se oprește lumea să le descifreze?
    Am pus în meniu litere înflorite și toți mă întreabă ce scrie acolo.
    Litere caligrafice pe etichetă?
    Pe coperta clipului am litere subțiri, elegante, și pe mobil nu se mai distinge nimic.
    Subliniez cu galben un rând sau îl scriu cu alte litere, ca să nu-l uite nimeni?
    am auzit de niste litere strambe care te ajuta sa memorezi, le folosesc la discurs
    Regulamentul concursului îl scriu mic și înghesuit, ca să fie lumea atentă la el?
    Pun un scris de mână, tremurat, pe coperta filmului. Atrage sau obosește?
    Litere groase sau subțiri pe clip?
    Cu ce font scriu meniul?
    Clienții în vârstă nu pot citi pliantul. Schimb literele?
    sans forgetica
    Învăț mai bine dacă notițele sunt scrise urât?
    Logo cu scris gotic pentru berărie, se descurcă lumea?
    Studenții rețin mai mult dacă slide-urile sunt greu de descifrat?
    Ce fel de scris aleg pentru un afiș văzut din mașină?
    vreau sa tina minte pretul, il scriu cu un font ciudat?
    Invitația de nuntă are bucle peste tot și a greșit lumea ora.
    Cum evidențiez avertismentul de pe etichetă, îngroșat, colorat sau cu alt caracter?`,
  "muchii-curbe": `
    Plac mai mult formele rotunde sau cele cu colțuri?
    Torn lumânările în pahare rotunde sau pătrate?
    eticheta ovala sau patrata
    Designerul ține la modelul ascuțit, iar clienții îl iau mereu pe cel rotunjit.
    Logo-ul meu e numai unghiuri ascuțite. Îl refac mai rotund?
    Pe coperta clipului pun textul într-un dreptunghi sau într-o bulă rotundă?
    Îmi iau mese rotunde la cafenea, în loc de pătrate?
    Decorul pentru filmare îl fac cu arcade rotunjite sau cu linii drepte?
    desenez singura sticla de parfum si nu stiu daca o fac rotunda sau cu muchii
    De ce pun mâna mereu pe ce e rotund?
    Meșter în lemn: fac tocătoarele cu colțurile teșite sau drepte?
    De ce ni se par mai prietenoase obiectele fără muchii?
    ambalajul de sapun il fac cu linii moi sau taios
    Cartea de vizită cu colțuri rotunde atrage mai mult?
    Oglinda rotundă sau dreptunghiulară, care place la mai multă lume?
    Proiectez o lampă și ezit între contur ondulat și geometric.
    e in natura omului sa prefere rotunjimile?
    Borcanul de miere hexagonal sau bombat?
    Arhitecta îmi propune pereți curbați în salon. Le va plăcea clientelor?`,
  "bannere-zvacnite": `
    Enervez lumea dacă am pe site o reclamă care se mișcă întruna?
    Pun pe prima pagină un slider care se rotește singur?
    gif animat sau poza fixa
    Las prețul să clipească, ca să-l vadă toți?
    Pe pagina mea sar două ferestre până ajungi la lumânări. Le scot?
    am trei bannere animate pe marginea blogului si lumea fuge dupa cateva secunde
    Literele din clip să sară sau să stea cât le citește lumea?
    Subtitrările animate, care sar cuvânt cu cuvânt, obosesc lumea?
    Îmi iau spațiu pe site-ul unui ziar. Bannerul meu să clipească sau să stea cuminte?
    Un pop-up la intrarea pe site gonește clienții?
    Am pus o bulină care pulsează lângă reducere. Deranjează?
    nu pot sa citesc retete pe net ca sar reclame din toate partile
    Caruselul cu cinci fotografii care se schimbă la trei secunde, îl las?
    Câștig puțin din reclamele animate de pe blog, dar îmi pleacă cititorii. Merită?
    Fulgi care cad pe pagină de Crăciun: drăguț sau enervant?
    Pornesc clipul singur când intră omul pe pagina produsului?
    Banner care se agită sau imagine statică pe un portal local?
    textul care palpaie pe ecran la tv de ce ma scoate din sarite?
    Vreau să închiriez spațiu publicitar pe site-ul meu. Accept și animații?`,
  "vitrina-aerisita": `
    Las loc gol între produse, ca să pară mai scumpe?
    În vitrină pun trei lumânări, cu spațiu între ele, sau o umplu toată?
    Spre seară mai am puțină pâine pe raft, răsfirată, și nu o mai ia nimeni.
    Pe site înghesui cinci bijuterii pe un rând sau pun doar trei?
    Pe coperta clipului am trei cuvinte mici și în rest spațiu alb. Le măresc?
    Filmez un singur borcan pe o masă mare sau înghesui mai multe lângă el?
    masa mea de la targ e prea aglomerata, mai scot din marfa ca sa arate elegant
    Cât spațiu las între cutii?
    Cum aranjez marfa ieftină pe tarabă, înghesuită sau rară?
    Postarea mea are mult spațiu alb și o singură frază. E prea pustie?
    Galeria de artă ține un singur tablou pe perete. De ce arată a scump?
    Au mai rămas trei cozonaci răzleți în galantar. Îi strâng laolaltă?
    rafturi pe jumatate goale, alunga clientii?
    Butic de rochii: atârn zece pe bară sau patruzeci?
    Legumele la tarabă le fac grămadă ori le răsfir?
    Afișul cu un singur rând mic în mijloc pare neterminat?
    De ce în magazinele de lux e atât de puțină marfă?
    Câte inele așez pe o tavă de catifea?
    Aerisesc pagina magazinului sau o umplu cu poze?`,
  "manechinul-priveste": `
    În poza de reclamă țin ochii pe produs sau mă uit în cameră?
    Contează încotro stă întors modelul din poză?
    Când prezint ceva în clip, stau cu fața la cameră sau întors spre ce arăt?
    Pe miniatură stau cu fața spre public sau spre scris?
    Invitatul din documentar vorbește pe lângă cameră, nu drept în ea. Îl refilmez?
    am pozat fata cu capul intors spre geam si nu baga nimeni de seama geanta
    Îmi filmez discursul. Vorbesc spre cameră sau spre sală?
    Cum fac să observe lumea cerceii din poză, nu fața fetei?
    Filmez cum desfac un colet. Țin capul în cutie sau ridicat spre cameră?
    Vorbesc drept în cameră?
    Mireasa din poză se uită la buchet sau la fotograf?
    fata din banner sa se uite la text
    Bebelușul din reclama la scutece, cu ochii la noi sau la pachet?
    Toți observă modelul și nimeni ceasul de la mână.
    De ce mă uit și eu unde se uită cineva pe stradă?
    Coperta cărții: personajul privește spre titlu?
    pun om in poza cu canapeaua sau doar canapeaua?
    Când arăt produsul la filmare, îmi cobor privirea la el?
    Bucătarul din fotografie se uită în farfurie. E mai bine așa?`,
  "afisul-vegheaza": `
    Un afiș cu ochi îi face pe oameni să fure mai puțin?
    Lipesc deasupra cutiei de donații un chip care se holbează, ca să dea lumea mai mult?
    Mi se fură ciocolate de la casă. Ajută o poză cu cineva care se holbează la clienți?
    Toți aruncă mucuri și gunoi lângă brutărie. Ce lipesc pe gard?
    Dacă te simți privit, te porți mai frumos?
    Scriu „zonă supravegheată”, deși n-am nicio cameră?
    Montez un clip pentru o strângere de fonduri. Închei cu un chip care te fixează, ca să doneze mai mulți?
    vreau sa filmez un poster cu o privire fixa pus la ghena, sa vad daca mai arunca lumea gunoi pe jos
    Se tot fură biciclete din fața sălii și nu-mi permit camere.
    Cum opresc furtul din raft?
    Vecinii lasă saci lângă tomberon. Dacă pun o fotografie cu o privire severă, se potolesc?
    Experimentul cu ochii deasupra cutiei pentru cafea de la birou, mai e valabil?
    se poarta omul mai cinstit cand are impresia ca il vede cineva?
    Dispare mâncare din frigiderul comun de la serviciu. Lipesc niște ochi pe ușă?
    Câinii fac mizerie în fața blocului și stăpânii nu strâng. Ajută un afiș cu privire?
    ochi pe pagina de donatii a asociatiei, aduc ceva?
    Magazin sătesc cu autoservire și cutie de bani, lipsesc sume. Ce atârn pe perete?
    Poza cu ochi mari reduce furturile din vestiar?
    Icoana sau portretul de deasupra casei îi face pe oameni mai darnici?`,
  "coloana-sonora": `
    Dacă pun o muzică de groază, pare omul din film mai rău decât e?
    Ce melodie pun în documentar, sub mărturia unui acuzat?
    Poate o melodie să scoată vinovat un om nevinovat?
    Montez un caz nelămurit și sub scenele cu suspectul am pus un sunet apăsător. E cinstit?
    in comentarii zic toti ca femeia din clip e o scorpie, dar eu doar am bagat o piesa de groaza
    Filmez cum fac dulceața. Pun o melodie veselă pe fundal sau una liniștită?
    Fac un clip cu detergentul concurenței. Bag peste el un sunet de film de groază?
    pun sunet de suspans aici
    De ce devine tristă o scenă banală când bag un pian sub ea?
    Personajul meu tace tot filmul. Se înțelege din melodie dacă e bun sau periculos?
    Ce fel de muzică se potrivește sub un filmuleț?
    nu stiu ce melodie sa aleg la un video cu mancare
    Ce melodie pun pe clip?
    De ce mi-e frică de rechini mai ales când aud melodia aceea?
    la stiri pun muzica dramatica pe orice, ne manipuleaza?
    Vecinul din documentar pare criminal numai din cauza coloanei sonore.
    Las sunetul ambiental sau adaug ceva tensionat la interviul cu primarul?
    scena e neutra dar cu vioara pare ca se intampla o nenorocire
    Cum verific dacă muzica îmi strâmbă povestea?
    Filmul de prezentare al pensiunii: ce acorduri i se potrivesc?
    Aceeași imagine cu două melodii diferite spune două povești?
    Reportaj despre un accident: e corect să pun ceva sumbru dedesubt?`,
  "versuri-sub-text": `
    Pun muzică cu versuri sub un clip cu explicații?
    Sub un tutorial merge o piesă cântată sau una instrumentală?
    melodia sub voce, ce volum
    Toți îmi scriu că nu mă aud din cauza melodiei. Cu cât o dau mai încet?
    Fac filmulețe cu grafice și cifre. Merită să plătesc pentru o piesă bună?
    Las ceva să cânte pe fundal cât se uită sala la slide-uri?
    de cand bag hituri in tutoriale mi-au scazut vizualizarile
    Las să pornească singură o melodie când deschide omul site-ul?
    Documentarul are pasaje lungi de text. Las sub ele un cântec cu cuvinte?
    Filmulețul meu cu sfaturi n-are nicio melodie. Pierd ceva?
    Pot să învăț pentru bac cu melodii în căști?
    Colega dă radioul tare și nu pot să citesc contractele.
    fundal muzical la un reel cu text pe ecran, cu voce sau fara?
    Cu câți decibeli las coloana sonoră sub narator?
    Cumpăr licență pentru o piesă la un film de prezentare cu statistici?
    Pe pagina cu descrieri lungi îmi cântă ceva. Îl opresc?
    De ce nu mă concentrez la lectură când cântă cineva în română?
    Un curs video are nevoie de coloană sonoră sau merge în liniște?
    pun lofi sau manele cat scriu si citesc?`,
  "muzak-la-raft": `
    Ce muzică pun în magazin ca să cresc vânzările?
    ce piese dau in brutarie
    E adevărat că la piese lente clienții stau și cumpără mai mult?
    Angajații își pun cântecele lor în salon și dau boxa la maximum.
    O firmă îmi vinde un abonament la melodii care cică te fac să cumperi mai mult. Îl iau?
    am coada la mese in restaurant, daca pun piese mai alerte se elibereaza mai repede
    Vând vin. Pun melodii franțuzești lângă sticlele din Franța?
    Fac un clip despre șmecheriile din supermarketuri. Chiar te țin la raft melodiile lente?
    Sâmbăta e liniște la mine în cafenea. Dau drumul la radio?
    Montez un documentar despre mall-uri și naratorul zice că melodiile lente te fac să cheltui. E adevărat?
    Ce ascultă clienții în sala de așteptare contează?
    boutique de haine, bag radio sau liniste?
    Merită un playlist special pentru florărie în timpul săptămânii?
    Barmanul dă muzica tare și parcă pleacă lumea mai repede.
    jazz sau pop in cafenea
    Cum golesc mesele la prânz fără să-i dau afară pe clienți?
    Colindele din magazine ne fac să cheltuim mai mult?
    Site-ul meu să pornească cu o melodie în fundal?
    Las vânzătoarele să schimbe ele cântecele sau fac eu lista?`,
  "viteza-naratiei": `
    Vorbesc prea repede în clip. Se mai înțelege explicația?
    Accelerez vocea la montaj?
    Scot bâlbele și pauzele sau grăbesc vocea din program?
    La discurs vorbesc în goană de emoție. Mai prinde lumea ceva?
    Am 20 de secunde de reclamă și la final trebuie să încapă și condițiile. Le spun în goană?
    Dacă vorbesc rar, par nesigur pe mine?
    Cei mai în vârstă îmi scriu că vorbesc prea iute și nu țin pasul.
    Cursanții dau lecțiile mele la 2x. Mai rămân cu ceva?
    naratorul din documentar vorbeste foarte rar, il grabesc
    Toți creatorii vorbesc de parcă îi aleargă cineva. Trebuie și eu?
    Vorbesc repede sau rar în clip?
    Explic prea repede în lecțiile mele filmate?
    Ascult cursurile de la facultate la 1,5. Pierd ceva?
    Vocea din reclamă trebuie să fie alertă sau așezată?
    cate procente sa cresc viteza la inregistrare
    La radio, partea cu „citiți cu atenție prospectul” e turuită. Mă ajută sau mă încurcă la vânzări?
    Cine vorbește iute pare mai deștept?
    dau podcasturile pe repede inainte, retin la fel?
    Bunica nu înțelege tutorialul meu, spune că turui.
    Audiobook la viteză dublă, are rost?
    Am strâns textul de două minute într-unul singur, spus alert. Se mai pricepe ceva?`,
  "reluarea-incetinita": `
    Dacă pun reluarea cu încetinitorul, pare că a făcut-o intenționat?
    Pun bătaia în slow motion?
    Montez un accident. Îl arăt întâi normal și abia apoi mai lent?
    Fac clipuri cu faze de fotbal și în slow motion orice fault zici că e făcut dinadins.
    Am pe cameră un client care răstoarnă raftul. Cum îmi dau seama dacă a făcut-o dinadins?
    Scriu pe ecran că am dat filmarea mai lent?
    toata lumea sare pe tipul din clip ca a vrut s-o impinga, dar eu doar am dat faza mai lent
    E cinstit să pun în slow motion momentul în care lovește?
    Curierul a scăpat coletul în fața camerei. Arăt filmarea normal sau cadru cu cadru?
    Un client jură că n-a vrut să spargă borcanul. Judec după filmarea dată mai lent?
    VAR-ul cu încetinitorul îl face pe arbitru să dea mai multe cartonașe?
    la proces au aratat filmarea incet si parea ca a vrut sa-l loveasca
    Fiul meu a împins un coleg, iar școala are înregistrarea pe slow. Pare vinovat din cauza asta?
    La ce viteză arăt probele video, ca să judece lumea corect?
    De ce pare că fotbalistul a avut timp să se gândească, când îl vezi în reluare?
    am o camera de bord, trimit la asigurare clipul normal sau rarit?
    Încetinesc filmarea ca să se vadă unde s-a crăpat vaza. Pățesc ceva?
    Reluarea lentă arată adevărul mai bine decât viteza reală?
    Un comentator spune „uitați, e clar cu intenție” după ce dă imaginea încet. Îl cred?`,
  "lux-incetinit": `
    Filmez produsul încetinit, ca să pară de lux?
    Filmez cum curge mierea. Normal sau slow motion?
    Cum fac să arate scump un clip cu ciocolată?
    Când mușc din prăjitură în slow motion, zice lumea că joc teatru.
    Toate cadrele mele sunt pe slow. E prea mult?
    Câte secunde țin un cadru lent cu flacăra lumânării?
    fac un clip cu orasul noaptea, il dau lent sau accelerat
    Filmez cabana și pădurea din jur. Le las să curgă lin sau le grăbesc?
    Dau lent și fata care probează rochia sau doar materialul?
    filmez lumanarile in slow motion
    Turnatul cafelei la viteză redusă face localul să pară mai șic?
    filmare la 120 de cadre pentru parfum, merita?
    Mirele râzând cu încetinitorul arată fals?
    Prezint un vin. Îl las să curgă leneș în pahar?
    Un clip pentru parcul de distracții, rapid sau domol?
    Bucătarul gustă sosul în ralanti și pare că se preface.
    Cum fac un săpun ieftin să arate a produs de fițe în video?
    Încetinesc tot filmul de prezentare sau doar o secundă?
    cascada de langa pensiune: viteza normala sau incetinita`,
  "cadru-vertical": `
    Filmez reclama pentru telefon pe verticală sau pe orizontală?
    Țin camera în picioare sau pe lat când trag un clip pentru TikTok?
    9:16 sau 16:9 pentru Reels?
    Am clipuri vechi, pe lat. Cum le pun pe Reels fără dungi negre?
    Documentarul merge și pe televizor, și pe Instagram. Îl trag pe lat sau în picioare?
    imi apar doua benzi negre la clipuri pe instagram
    Tai marginile unui clip lat sau îl trag din nou pentru Shorts?
    Cumpărătorii mei au peste 60 de ani. Tot în picioare țin camera?
    Chiar nu mai întoarce nimeni mobilul pe lat?
    Am decupat mijlocul cadrului și mi-a rămas capul pe dinafară.
    Filmez pe verticală sau pe orizontală?
    Cum poziționez telefonul pe trepied pentru o reclamă la salon?
    clipul meu apare mic la mijloc pe ecran
    Fotograful de nuntă mi-a dat filmul lat. Merge pe story?
    Oamenii nu rotesc ecranul ca să vadă clipul, pierd din ei?
    Format portret sau peisaj la un video sponsorizat?
    ce dimensiune are un clip bun pentru mobil
    Trag un tutorial de YouTube lung, pentru televizor. Îl fac tot înalt?
    Am o singură cameră și vreau și reel, și film. Cum încadrez?
    Videoclipul în picioare e urmărit până la sfârșit mai mult?`,
  "poza-memorabila": `
    Ce ține minte lumea mai bine, o poză sau niște cuvinte?
    Cum fac să rețină clienții numele brutăriei?
    Lumea vorbește de clipul cu pisica, dar nu știe cum mă cheamă.
    Ajunge sigla în colțul clipului sau scriu și numele firmei?
    imagini sau text pe slide
    Vorbesc zece minute cu același perete în spate. Pun altă imagine la fiecare idee?
    am numai text in prezentare si dupa o ora nu mai stie nimeni nimic
    Mă recunoaște lumea doar după slogan?
    Filmez lumânarea aprinsă sau scriu mare cum se numește, ca să nu mă uite lumea?
    Ce desen bag în film ca să le rămână ideea în cap?
    Învăț cuvinte noi la spaniolă cu desene sau cu liste scrise?
    Oamenii își amintesc ursulețul de pe dubă, dar nu firma de instalații.
    de ce tin minte fete si locuri, dar nu nume
    Numele florăriei îl scriu lângă floarea din emblemă sau îl las separat?
    Pe prăjituri pun fotografie sau descriere, ca să fie ținute minte?
    vreau ca pretul sa le ramana in cap, cum il scriu
    Toate slide-urile mele au același font și aceeași culoare, nimeni nu le mai deosebește.
    Logo fără nume, ca mărcile celebre, la un atelier necunoscut?
    O imagine valorează cât o mie de cuvinte când e vorba de memorie?`,
  "viteza-bucuriei": `
    Reclama mea e haioasă, dar pleacă lumea pe la jumătate. De ce?
    Pun toate glumele la început sau le las să crească?
    clipul e vesel de la cap la coada, tot la fel. e bine asa?
    Cum fac să crească veselia pe parcursul clipului?
    Unde pun surpriza într-un video?
    Unde așez momentul haios în spot, înainte sau după ce apare produsul?
    reclama amuzanta la covoare, cand arat covorul?
    Cum mențin interesul într-un spot de 30 de secunde, să fie tot mai amuzant?
    Prima glumă e cea mai tare și apoi cade. Ordinea contează?
    Râd toți la reclama mea, dar nimeni nu știe ce vindeam.
    Un final fericit care se construiește treptat ține omul la ecran?
    sa sara un urs din cutie la secunda 5, ajuta la ceva?
    Spotul să fie emoționant tot mai mult sau direct cu veselia maximă?
    De ce sar oamenii peste spotul video după câteva secunde, chiar dacă e simpatic?`,
  "pozitie-seriala": `
    În ce ordine pun cinci sfaturi?
    ce spun la inceput si ce las la urma, din tot ce am de zis
    Partea cea mai importantă a ajuns la mijloc. Se pierde acolo?
    Am zece avantaje de înșirat. Pe care îl zic primul și pe care ultimul?
    Cum aranjez ideile într-un discurs ca să le țină minte?
    Soția mi-a zis la telefon ce să cumpăr și am uitat tot ce era între lapte și pâine.
    A câta melodie din concert o reține lumea?
    la interviu e mai bine sa fiu primul sau ultimul candidat
    Copilul învață poezia și tot strofa a doua o încurcă.
    Unde ascund informația mai slabă într-o prezentare vorbită?
    De ce rețin doar începutul și sfârșitul cursului?
    Citesc zece nume la premiere. Pe care le uită sala?
    Spotul radio are cinci idei. Adresa o zic în deschidere sau în încheiere?
    prima si ultima impresie dintr-o lista`,
  "varf-final": `
    Finalul clipului contează mai mult decât restul?
    cum inchei un discurs ca sa ramana ceva in cap
    Clientul a așteptat mult, dar la plecare am fost foarte drăguți. Îl ajută cu ceva?
    Momentul cel mai tare îl pun la sfârșit?
    Repar întâi ce îl supără cel mai tare sau cum se termină vizita?
    Cum termin un clip sau un film, ca să rămână lumea cu ceva?
    Cu ce închei clipul?
    Vacanța a fost superbă, dar ultima zi a stricat tot. De ce doar pe aia o țin minte?
    Sunt dentist. Cum fac să nu rămână pacientul cu amintirea durerii?
    ce le ofer oaspetilor la plecare de la pensiune ca sa le ramana gust bun
    Peak-end, regula aia cu vârful, e adevărată?
    La nuntă cântăm piesa cea mai bună la mijloc sau pe final?
    Un tratament lung, dar suportabil, e ținut minte mai rău decât unul scurt și cumplit?
    nasterea a durat o zi si imi amintesc doar cateva clipe
    Ospătarul a fost grosolan doar când a adus nota. Strică asta toată seara?
    Lecția a fost grea. O termin cu ceva ușor pentru copii?`,
  zeigarnik: `
    De ce îmi rămâne în cap un lucru pe care nu l-am terminat?
    fac clipul in doua parti, revin sa vada partea a doua?
    Opresc povestea fix când e mai interesantă. Se întorc?
    Zic la început că răspunsul vine la final. Ține lumea?
    mi-am lasat treaba neterminata si ma tot gandesc la ea
    Serialul se taie la suspans și nu pot să dorm până nu văd episodul următor.
    De ce mă sâcâie bulina roșie cu mesaje necitite?
    ma trezesc noaptea cu gandul la ce n-am apucat sa fac la birou
    E adevărat că ospătarii țin minte comenzile neachitate și le uită pe cele plătite?
    Dacă scriu pe foaie ce a rămas de făcut, îmi iese din minte?
    Las un mister la sfârșit de episod, ca să revină la următorul?
    Bara aia cu „profil completat 80%” mă împinge să termin?
    Un proiect început și lăsat baltă mă apasă mai tare decât unul neînceput?
    chestia cu treburile intrerupte pe care le tii minte`,
  "incarcare-cognitiva": `
    Am băgat prea multe idei într-un clip?
    oamenii imi scriu ca n-au inteles nimic din video
    Câte lucruri pot să explic într-un minut?
    Slide-urile mele sunt pline până la refuz. Strică?
    prea multe efecte si texte pe ecran deodata, ameteste lumea?
    Profesorul scrie, vorbește și proiectează în același timp și eu nu mai prind nimic.
    Predau germana începătorilor. Dau gramatica și vocabularul nou în aceeași oră?
    cat de multa informatie baga omul in cap dintr-o data
    Rețeta filmată are zece pași spuși pe nerăsuflate și toți mă întreabă cantitățile.
    Explic clientului trei lucruri tehnice deodată la mașină și se uită pierdut.
    Noul angajat uită jumătate din ce îi arăt în prima zi.
    Simt că mi se umple capul când învăț. De ce?
    Pe ecran am titlu, subtitrare, săgeți și tabel. Ce las?
    Copilul rezolvă problema la mate, dar a doua zi nu mai știe cum a făcut-o.`,
  "auto-referinta": `
    Zic „tu” sau „oamenii” când vorbesc în clip?
    Cum îl fac pe cel care se uită să se vadă pe el în poveste?
    sa le zic „gandeste-te la ziua ta de luni”?
    De ce prinde mai bine când vorbești despre el, nu despre tine?
    Încep discursul cu mine sau cu ei?
    De ce rețin ușor ce mi se potrivește mie și uit restul lecției?
    cum ii fac pe elevi sa tina minte cuvintele, sa le lege de viata lor?
    Predau istoria și nimic nu rămâne. Îi pun să se compare cu personajele?
    La curs îi întreb „tu cum ești?” înainte să le dau definiția?
    Leg sfatul despre dinți de dimineața pacientului sau îl spun general?
    de ce tin minte doar zilele de nastere apropiate de a mea
    Învăț mai repede dacă îmi caut exemple din propria viață?
    Vorbesc la un liceu. Îi rog să-și imagineze că li se întâmplă lor?
    Cum fac explicația să i se lipească omului de el?`,
  "adevar-iluzoriu": `
    De ce ajungi să crezi o minciună dacă o auzi de o sută de ori?
    repet ideea principala de mai multe ori sau ii enervez
    De câte ori spun sloganul ca să rămână?
    O chestie falsă, spusă des, pare adevărată?
    zic acelasi mesaj in fiecare clip, ajuta?
    bunica crede ca te trage curentul fiindca asa a auzit toata viata
    Dacă zic în fiecare clip că mierea mea e naturală, încep oamenii să mă creadă?
    De ce mi se pare adevărat ceva doar pentru că îmi sună cunoscut?
    Am citit de trei ori aceeași prostie pe grupuri și parcă încep să o cred.
    Toată lumea zice că folosim doar 10% din creier. De ce prinde o asemenea poveste?
    e adevarat ca o minciuna repetata devine adevar
    Copilul aude întruna la școală un zvon. Cum îl feresc să nu-l ia de bun?
    Reiau la cursuri aceeași idee cu dovada lângă sau o zic o singură dată?
    Politețea vânzătorului care îmi tot spune „e cel mai bun” mă păcălește?`,
  negativitate: `
    De ce se uită lumea la știri proaste?
    titlul cu ceva rau prinde mai bine decat unul vesel?
    Din o sută de comentarii bune țin minte unul urât. De ce?
    Încep clipul cu o veste proastă?
    Merge mai bine „greșeli” decât „sfaturi” în titlu?
    De ce nu mă pot opri din derulat nenorociri seara în pat?
    titluri cu „atentie” si „evita” aduc mai multe vizualizari?
    Lumea chiar e mai rea sau doar așa pare din jurnal?
    Scriu „ce strică părul vopsit” sau „cum ai grijă de părul vopsit”?
    Un titlu trist strânge mai multe clicuri decât unul speriat?
    Presa dă numai accidente și crime. Din ce cauză?
    Sunt mecanic și fac clipuri. Pornesc de la ce se defectează sau de la ce merge bine?
    mama se uita la stiri toata ziua si zice ca e sfarsitul lumii
    Merită să sperii lumea în titlu ca să apese?`,
  "valoare-impartire": `
    Ce îi face pe oameni să dea clipul mai departe?
    am vizualizari dar zero share-uri, de ce
    Cum fac o postare pe care să și-o trimită unul altuia?
    De ce trimite cineva un filmuleț prietenilor?
    Cum fac să meargă din om în om pe grupuri?
    de ce imi trimite sora mea articole despre sanatate in fiecare zi
    Ce articol se distribuie cel mai des între prieteni?
    Oamenii salvează rețeta, dar nu o trimit nimănui. Ce lipsește?
    Dau share ca să par deștept sau ca să ajut?
    Clipul cu trucul de reparat robinetul l-au trimis sute de oameni, celelalte nimic. Cum vine asta?
    se poate vedea in creier ce o sa devina viral?
    Vreau ca părinții să-și dea unul altuia materialul meu despre alergii.
    Scriu „trimite-i și prietenei tale” sau textul trebuie să fie folositor prin el însuși?
    Ce simte cineva înainte să apese pe „distribuie”?`,
  "aproape-de-casa": `
    Prinde mai bine o știre din orașul lor decât una din țară?
    pun numele localitatii in titlu?
    Fac clipuri despre satul meu sau despre lucruri generale?
    De ce se uită lumea la ce se întâmplă pe strada ei?
    Vorbesc de judet sau de tot
    O pagină locală prinde mai bine decât una națională?
    Se distribuie mai tare un accident din comună decât unul din Franța?
    Fac podcast cu oameni din Bacău sau cu invitați de peste tot?
    scriu „in cartierul nostru” la inceput de postare?
    Documentarul meu e despre un râu din zonă. Îl promovez întâi celor de aici?
    De ce dau oamenii share la poze cu piața din orașul lor?
    Știrile externe nu le citește nimeni la noi pe pagină.
    Prezint o poveste din străinătate. Caut o legătură cu România?
    Pomenesc în clip strada și satul unde am filmat?`,
  kuleshov: `
    Contează ce cadru pun înaintea feței?
    aceeasi fata, alta imagine langa ea. se schimba ce simte omul?
    Dacă schimb ordinea cadrelor, se schimbă emoția?
    Cum arăt la montaj că omului îi e frică?
    Pun un plan cu ușa înainte de fața lui?
    Actorul privește în gol, apoi tai pe un sicriu. Publicul îl vede speriat?
    experimentul ala rusesc cu supa si fata actorului
    Același portret pus lângă un câine care mârâie pare altfel?
    La montajul nunții lipesc un cadru cu mireasa de fața neutră a mirelui. O să pară fericit?
    Pot să fac un om să pară îngrozit doar din ordinea planurilor?
    montajul schimba expresia sau doar mi se pare
    Într-un documentar, dacă pun incendiul înaintea chipului martorului, manipulez?
    Personajul meu nu joacă deloc emoția. O salvez din tăietură?
    Alătur o față serioasă cu niște copii care râd. Se transmite veselia?`,
  contagiune: `
    Dacă zâmbesc în clip, zâmbește și lumea?
    plang in fata camerei, ii ia si pe ei plansul?
    Se ia proasta dispoziție de la unul la altul?
    Vorbesc plin de energie. Se simte dincolo de ecran?
    am intrat nervos la sedinta si s-au incruntat toti
    Profesoara intră entuziasmată în clasă și se trezesc și copiii. E real?
    sotul vine suparat de la munca si ne strica seara la toti
    De ce râdem când râde altcineva, chiar dacă n-am prins poanta?
    Cânt la nunți. Dacă eu sunt obosit pe scenă, simt și mesenii?
    S-a panicat unul la coadă și s-a agitat toată lumea.
    Vocea calmă a medicului liniștește pacientul?
    Tonul naratorului schimbă starea celui care ascultă documentarul?
    cum linistesc o sala agitata, vorbesc mai rar?
    De ce plângem la nuntă când plâng mirii?`,
  "o-singura-fata": `
    Strâng bani pentru un copil bolnav. Povestesc despre el sau spun câți copii sunt?
    la o strangere de fonduri arat un caine sau tot adapostul?
    Scriu o postare pentru un caz umanitar. Cum o încep?
    Conving mai bine cifrele sau un singur om?
    De ce donează lumea pentru un copil și nu pentru o mie?
    Cum scriu o postare de donații fără să par că îi santajez?
    ONG-ul nostru hrănește 400 de bătrâni. Pun pe pliant toți bătrânii sau doar pe tanti Maria?
    Pun poza unei fetițe cu nume pe cutia de donații sau scriu câte familii ajutăm?
    De ce ne înduioșează un singur om, iar mii de victime ne lasă reci?
    adapost de pisici, facem campanie cu o pisica anume?
    O moarte e o tragedie, un milion e o statistică. E ceva adevărat aici?
    Scriem cerere de sponsorizare pentru orfelinat. Începem cu portretul unui copil?
    facem afis pentru sinistrati, punem casa unei familii sau numarul de case inundate
    E dovedit că lumea dă mai mulți bani când vede un beneficiar cu nume și poză?
    Strângem pentru un aparat la spital. Arătăm un pacient salvat sau câți pacienți vin pe an?`,
  reactanta: `
    De ce face copilul exact invers decât îi spun?
    cu cat insist mai mult cu atat nu vrea
    Cum îi spun cuiva ce să facă fără să se supere?
    Cum o conving pe mama să meargă la doctor?
    îi interzic telefonul si il vrea si mai tare
    Pun un afiș cu „Interzis să atingeți” și toți pun mâna. Cum îl scriu altfel?
    sotul nu vrea sa se lase de fumat, cu cat ii zic mai mult cu atat fumeaza
    Cum îi rog pe voluntari să vină sâmbătă fără să se simtă obligați?
    Angajatul face pe dos când îi dau ordine
    Sună mai bine „trebuie să reciclați” sau „puteți recicla aici”?
    Le-am zis elevilor că n-au voie mâncare în clasă și s-au revoltat.
    De ce mă enervează când îmi spune cineva ce să fac, chiar dacă are dreptate?
    afis pentru vaccinare la cabinet, ce ton folosesc ca sa nu se burzuluiasca lumea
    Dacă îi dau adolescentului să aleagă ora de culcare, se împotrivește mai puțin?`,
  "canvass-adanc": `
    Cum schimb părerea cuiva care e sigur de contrariul?
    Cum vorbesc cu cineva care crede altceva fără să ne certăm?
    Merge mai bine o poveste de-a mea sau o listă de argumente?
    merg din usa in usa pentru o cauza, ce le spun oamenilor?
    Omul s-a hotărât deja. Îl mai pot face să se gândească?
    Tata are niște prejudecăți urâte despre un grup de oameni. Cum îl fac să se mai înmoaie?
    Suntem voluntari și batem la uși pentru drepturile persoanelor cu dizabilități. Cum purtăm discuția?
    Se poate schimba o convingere veche printr-o singură conversație?
    am incercat cu statistici sa il scot din prejudecati si s-a incapatanat mai rau
    Ajută să povestesc ce a pățit cineva apropiat când vecinii mei îi judecă pe cei ca el?
    cat tine schimbarea dupa ce ai convins pe cineva, se intoarce la vechea parere?
    Fac un documentar despre refugiați. Mărturia unui om poate mișca opinia unui spectator ostil?
    discutii in familie pe teme sensibile, cum le duc
    Vreau să conving satul să accepte un centru pentru copii cu autism. Merg din poartă în poartă?`,
  "protocol-backfire": `
    Dacă îi arăt cuiva că greșește, se încăpățânează și mai tare?
    corectez o minciuna in comentarii sau o fac mai mare?
    I-am dat dovada și tot nu mă crede. A fost mai rău că am zis?
    Merită să contrazic pe cineva cu cifre?
    ii zic clar ca nu e adevarat sau o iau pe ocolite
    Tata crede că pământul e plat. Mai bine tac sau îi arăt poze?
    efectul backfire exista sau e o legenda
    Un client scrie că pâinea mea are chimicale. Îl lămuresc public sau îl las?
    Am citit că, dacă demontezi un mit, îl întărești. Așa e?
    Pacienta e convinsă că plombele otrăvesc. Îi explic sau se supără și mai rău?
    Fac un clip în care demontez o teorie falsă. O fac mai populară?
    prietena mea nu crede in vaccinuri, are rost sa-i trimit studii
    De câte ori îi repet corectura unuia care nu vrea să audă?
    Oamenii își schimbă părerea când văd cifrele reale sau se încuie?`,
  prebunking: `
    Cum îi feresc pe părinți de țepele la telefon?
    le arat dinainte cum arata o inselatorie, ajuta?
    Cum îi pregătesc pe oameni să nu creadă o minciună care urmează?
    Fac un clip despre trucurile escrocilor. Îi apără?
    Ce le spun elevilor ca să recunoască o știre falsă?
    Vreau să-i învăț pe bunici ce fac hoții care se dau drept polițiști. Merge dinainte?
    e mai bine sa previi zvonul sau sa-l dezminti dupa
    Cum îmi vaccinez publicul împotriva manipulării?
    Fac un atelier la școală despre poze trucate. Le arăt întâi un exemplu inofensiv?
    Le explic clienților mei cum arată un SMS fals de la curier. Se mai lasă păcăliți?
    Există un joc care te învață să recunoști dezinformarea, chiar funcționează?
    daca stiu smecheria dinainte, mai cad in plasa?
    Vecina a dat bani unui fals nepot. Cum îi avertizez pe ceilalți din bloc din timp?
    După un filmuleț despre manipulare, omul devine imun sau doar mai atent?`,
  "influenta-continua": `
    Am corectat o știre falsă și lumea tot o crede. De ce?
    ramane ceva in cap si dupa ce afli ca nu era adevarat?
    Cum dezmint un zvon ca să dispară?
    s-a dovedit ca n-a fost el si tot il arata cu degetul
    Dau o erată la ce am spus greșit în clip. Se mai repară?
    S-a zvonit că am avut gândaci în cofetărie. Am arătat actele de la control și tot vin mai puțini.
    Mama a aflat că leacul ăla e o păcăleală, dar îl recomandă în continuare.
    De ce nu ajunge un simplu „nu e adevărat”?
    ziarul a dat dezmintire, vecinii tot cu varianta veche
    Spun doar că e fals sau explic și ce s-a petrecut în realitate?
    Dacă scriu pe clip „scenă inventată”, mai rămâne lumea cu impresia greșită?
    Un fost angajat a împrăștiat o minciună despre atelierul meu. Cum îi scot lumii povestea din minte?
    juratii chiar pot ignora o proba retrasa?
    Am spus elevilor o dată greșită la istorie, am corectat-o, iar la test tot pe aia au scris-o.`,
  "protocol-lally": `
    În câte zile se formează un obicei?
    21 de zile e pe bune?
    Cât durează până îmi intră în reflex să fac mișcare?
    ma tin de sala de doua saptamani, cand devine automat?
    Am sărit o zi. O iau de la capăt?
    Beau apă dimineața de o lună și tot trebuie să-mi pun alarmă. E normal?
    dupa cat timp nu mai simt efortul la citit seara
    Am lipsit trei zile de la alergat, am stricat tot?
    Cât îi ia unui copil să se obișnuiască să-și facă patul singur?
    66 de zile, de unde vine cifra asta?
    Provocările de 30 de zile chiar lasă ceva în urmă?
    Vreau să scriu zilnic o pagină. Câte luni până merge de la sine?
    de ce la unii se prinde o rutina in trei saptamani si la mine nu
    Am ratat o seară de exersat la chitară. Se duce tot progresul?
    Cât durează să mă obișnuiesc cu un lucru nou?`,
  "intentii-implementare": `
    Îmi propun și nu fac. Cum mă țin de plan?
    ma apuc de sala si renunt dupa doua saptamani, mereu la fel
    Cum fac să nu mai amân?
    îmi tot zic ca incep de luni
    Merge să-mi notez când și unde fac lucrul ăla?
    Am abonament la sală de trei luni și am fost de două ori.
    vreau sa invat engleza in fiecare seara dar uit sau imi gasesc altceva de facut
    Cum îmi fac un obicei nou care să țină?
    Mi-am promis că scriu zilnic câte o pagină la carte și nu m-am așezat niciodată la birou.
    motivatie am, dar nu trec la fapte
    Ajută să-mi pun în calendar ora exactă la care fac facturile?
    Cum îl ajut pe copil să se apuce de teme fără să-i spun de zece ori?
    Rezoluțiile de Anul Nou se duc pe apa sâmbetei până în februarie. Ce fac altfel anul ăsta?
    daca se intampla x atunci fac y, regula asta chiar functioneaza?`,
  obicei: `
    De ce fac un lucru fără să mă gândesc la el?
    mananc seara la televizor desi nu mi-e foame
    Cum scap de un obicei prost?
    De ce iau telefonul în mână fără să vreau?
    cum imi schimb rutina de dimineata
    Cum îmi fac un ritual zilnic de scris, fără să mă forțez de fiecare dată?
    de cate ori intru in bucatarie deschid frigiderul, automat
    Vreau să mă las de țigara de la cafea. Cu ce încep?
    Rod unghiile când mă uit la un film și nici nu observ.
    Cum îl învăț pe copil să se spele pe dinți fără să-i mai amintesc?
    sa pun adidasii langa pat ma ajuta sa alerg?
    Conduc pe pilot automat și ajung acasă fără să știu cum
    M-am mutat în alt oraș și am scăpat singur de gustările de la miezul nopții. De ce?
    De ce mă duc tot la aceeași cafenea, deși nu-mi mai place?
    Cum îmi formez un obicei?
    cum fac sa devina ceva o obisnuinta`,
  spectator: `
    De ce nu ajută nimeni când cade un om pe stradă?
    am scris pe grup ca am nevoie de ajutor si n-a raspuns nimeni
    Cum cer ajutor ca să sară cineva?
    De ce se uită toți și nu face nimeni nimic?
    la un accident filmau toti
    Cineva leșină în autobuz și lumea stă pe loc. Ce fac eu?
    Un copil era bruscat în curtea școlii, zeci de elevi priveau și niciunul n-a intervenit.
    de ce nu suna nimeni la 112, toti cred ca a sunat altul
    Întreb în grupul de părinți cine aduce masa la serbare și e liniște totală.
    La ONG am rugat „pe cineva” să care cutiile și n-a venit niciun voluntar.
    Vecinii au auzit țipetele și nimeni n-a coborât. Sunt oameni răi?
    cazul kitty genovese
    E mai bine să arăt cu degetul un om anume când am nevoie de o mână de ajutor?
    Cu cât e mai multă lume în jur, cu atât mai puțin mă ajută cineva?`,
  "ignoranta-pluralista": `
    La ședință tac toți și apoi îmi spun pe hol că nu sunt de acord.
    am intrebat daca e clar, n-a zis nimeni nimic si nu pricepuse nimeni
    Toți râd la gluma aia proastă și nimănui nu-i place. De ce?
    Cum aflu ce cred oamenii cu adevărat, nu ce zic în fața altora?
    credeam ca numai mie mi se pare ciudat
    Toți colegii stau peste program și cred că doar eu aș vrea să plec la cinci.
    La facultate bea toată lumea la petreceri, dar mi se pare că nimănui nu-i place de fapt.
    De ce nu ridică nimeni mâna la curs când nu înțelege?
    parintii din grupul clasei sunt de acord cu cadoul scump, dar in privat se plang toti
    Hainele noi ale împăratului, chiar se întâmplă așa între oameni?
    Cum îi fac pe angajați să spună deschis că nu le convine programul?
    toata lumea se preface ca e ok
    În sat fiecare dă bani mulți la nuntă de gura lumii, deși niciunul nu mai vrea obiceiul.
    De unde știu dacă o regulă nescrisă de la firmă mai e susținută de cineva sau o respectăm din inerție?`,
  conformitate: `
    De ce fac oamenii ce fac ceilalți?
    m-am luat dupa gasca desi stiam ca nu e bine
    De ce zic și eu ca ei când știu că greșesc?
    toti au ridicat mana si am ridicat-o si eu
    Copilul meu se ia după ceilalți. De ce?
    experimentul ala cu liniile unde toti raspundeau gresit intentionat
    La ședință nimeni nu zice nimic împotrivă, iar pe hol toți se plâng. De ce?
    Cum aflu ce cred cu adevărat angajații, dacă în grup aprob toți ce zice primul?
    De ce mi-e rușine să fiu singurul cu altă părere?
    fata mea s-a apucat de fumat ca fumeaza toata clasa
    Fac un vot secret sau pe față, ca să fie răspunsurile sincere?
    La degustare primul a zis că vinul e bun și restul au dat din cap. Pot să mă iau după ei?
    Presiunea grupului chiar te face să negi ce vezi cu ochii tăi?
    am tacut ca sa nu ma cert cu restul comitetului de parinti`,
  "comparatie-sociala": `
    Mă simt prost când văd ce vieți au alții pe Instagram.
    toti prietenii mei au reusit si eu nu
    De ce mă compar mereu cu ceilalți?
    fata mea zice ca toate colegele arata mai bine ca ea
    Cum nu mai pun la suflet ce postează alții?
    Colegii mei de liceu au case și mașini, iar eu stau în chirie. Am rămas în urmă?
    ma uit la canalele mari si imi vine sa renunt la al meu
    De ce mă deprimă pozele de vacanță ale altora?
    Fratele meu câștigă mai bine și nu mă mai bucur de salariul meu.
    Concurenta are salonul plin în poze și al meu pare gol. Oare chiar îi merge așa?
    dupa ce stau pe retele ma simt un nimic
    Adolescentul meu zice că toți au viața perfectă numai el nu
    E bine să arăt pe pagină și zilele proaste, nu doar reușitele?
    Când mă uit la alte mame par toate mai organizate decât mine.`,
  fomo: `
    De ce mi-e teamă că pierd ceva dacă nu intru pe net?
    nu suport sa stiu ca ei ies si eu stau acasa
    Verific grupul la fiecare minut, să nu scap ceva.
    Merg la petreceri doar ca să nu rămân pe dinafară.
    mi-e greu sa inchid telefonul in vacanta
    Văd pozele prietenilor de la mare și mi se strică toată ziua.
    fiica mea nu lasa telefonul din mana, zice ca altfel nu mai stie ce se discuta in gasca
    De ce spun da la toate invitațiile, deși sunt obosit?
    ce inseamna fomo
    Am șters aplicațiile și după două ore le-am pus la loc, de neliniște.
    Cum scap de senzația că toată lumea se distrează fără mine?
    Mă trezesc noaptea să văd ce au mai postat ceilalți.
    teama de a rata ceva
    Fac un grup pentru cursanți. Cum fac să nu se simtă pierduți cei care lipsesc câteva zile?`,
  "scroll-infinit": `
    Nu mă pot opri din derulat.
    stau trei ore pe tiktok fara sa vreau
    De ce nu se termină niciodată pagina pe Facebook?
    Deschid telefonul pentru o secundă și trece o oră.
    cum fac sa stau mai putin pe telefon
    De ce la ziar mă opresc, iar pe internet nu?
    Pe site-ul meu pun butonul „pagina următoare” sau se încarcă singure produsele?
    ma uit la un clip si porneste singur altul si altul
    Adorm cu telefonul în mână, tot dând cu degetul în sus.
    Fiica mea nu lasă telefonul din mână, zice că „mai urmează ceva”.
    Cum fac o aplicație care să nu-i țină pe oameni lipiți de ecran?
    Există o limită unde se gătă postările?
    opresc redarea automata, ma ajuta la ceva?
    Mă pierd printre postări în loc să învăț pentru examen.`,
  "recompensa-variabila": `
    De ce verific telefonul din cinci în cinci minute?
    trag de ecran sa vad daca a mai venit ceva
    De ce joacă omul la păcănele deși pierde?
    Nu știu când vine mesajul și tot mă uit.
    de ce sunt asa bune cutiile cu surprize pentru copii
    Intru de zece ori pe zi să văd dacă mi-a mai scris cineva la anunț.
    de ce nu ma pot opri din dat in sus pe tiktok
    Copilul vrea încă un plic cu cartonașe, poate îi iese cel rar. Ce-l ține?
    De ce sunt atât de lipicioase jocurile pe telefon cu premii la întâmplare?
    Îmi răspunde când vrea el, uneori drăguț, alteori deloc, și eu tot aștept.
    razuiesc lozuri in fiecare zi si castig foarte rar
    De ce stau pescarii ore întregi pe baltă pentru un pește?
    Când îi dau câinelui biscuit doar câteodată, de ce ascultă mai bine?
    Reîncarc pagina cu statistici tot timpul, poate au mai crescut vizualizările`,
  "protocol-testare": `
    Cum învăț mai bine pentru examen, recitesc sau mă testez singur?
    citesc de zece ori si tot nu tin minte
    Fac fișe cu întrebări sau subliniez?
    Ce îl ajută pe copil să țină minte lecția?
    ma ascult singur sau mai citesc o data
    Am bacul în două luni. Fac teste grilă sau mai trec o dată prin cărți?
    De ce știu tot seara și a doua zi la teză nu mai știu nimic?
    Permis auto: fac chestionare sau citesc legislația?
    Predau engleza. Le dau extemporale dese sau îi pun să recapituleze?
    inchid cartea si spun cu voce tare ce am retinut, e o metoda buna?
    cum memorez un rol de teatru ca sa nu-l uit peste o saptamana
    tocesc notitele si le uit imediat
    Fiul meu subliniază tot manualul cu markerul. Învață ceva așa?
    Îi pun întrebări fetei din capitolul la istorie sau o las să-l parcurgă iar?`,
  "protocol-spatiare": `
    Învăț tot într-o noapte sau câte puțin în fiecare zi?
    am examen peste o luna, cum impart materia
    De ce uit tot după ce toceam o noapte întreagă?
    Cât timp las între două repetiții?
    cum repet cuvintele la engleza ca sa ramana
    La câte zile recapitulez lecția ca să n-o uit până la bac?
    flashcarduri, la ce interval le reiau
    Elevii mei uită vocabularul de la o săptămână la alta. Cum programez recapitularea?
    Curba uitării, cum lupt cu ea?
    Copilul are teză vineri. Exersează zilnic câte un sfert de oră sau totul joi?
    Iau permisul în două luni. Cum îmi eșalonez legislația?
    tabla inmultirii o repetam seara de seara sau cu pauze mai lungi?
    Pauză prea mare între lecțiile de pian strică memoria?
    Vreau să știu și la anul ce am învățat la cursul de prim ajutor. Când îl reiau?
    De câte ori recitesc materia ca să rămână?
    cum repet lectia ca sa n-o uit`,
  "protocol-dunning": `
    De ce cred unii că știu tot când nu știu nimic?
    cel mai slab din echipa se crede cel mai bun
    Cum îmi dau seama dacă mă pricep cu adevărat?
    am citit doua articole si ma simt expert
    Colegul meu nu vede cât greșește. Cum vine asta?
    Efectul ăla cu proștii care se cred deștepți e adevărat?
    toti soferii se cred mai buni decat media
    Elevul meu iese din examen sigur de zece și ia patru.
    Cum îi arăt unui ucenic că nu e încă gata, fără să-l jignesc?
    Cu cât știi mai puțin, cu atât ești mai sigur pe tine?
    Un începător mi-a dat lecții despre meseria mea. De ce are atâta tupeu?
    am facut un curs de o zi si ma cred deja fotograf, e capcana?
    Dunning Kruger, e pe bune graficul ăla cu muntele?
    Cumnatul se crede mare electrician și a ars siguranțele.`,
  "protocol-mbti": `
    Testul cu 16 personalități e adevărat?
    mi-a iesit INFJ, ce inseamna
    Angajez după testul de personalitate cu patru litere?
    am facut testul de doua ori si a iesit altceva
    Mă ajută cu ceva să știu ce tip sunt?
    Introvertit sau extrovertit, chiar suntem de un fel sau altul?
    Ce e MBTI și cât pot să mă bazez pe el?
    la interviu m-au pus sa fac un test si au zis ca sunt ENTJ
    Mi s-a schimbat personalitatea într-o lună sau e testul prost?
    Aleg facultatea după tipul meu de personalitate?
    iubita zice ca nu ne potrivim dupa literele alea
    Fac echipa din firmă după cele 16 tipologii?
    Psihologii serioși mai folosesc Myers-Briggs?
    Firma vrea să plătească un training cu tipuri de oameni. Are vreo valoare?`,
  "protocol-mituri": `
    Folosim doar 10% din creier?
    sunt om de emisfera dreapta, de aia sunt creativ?
    E adevărat că avem un creier de reptilă?
    ce mituri despre creier circula degeaba
    Muzica lui Mozart îl face pe copil mai deștept?
    Copilul meu învață vizual sau auditiv? Chiar există tipuri de elevi?
    E adevărat că doar 7% din comunicare sunt cuvintele și restul limbajul corpului?
    Dacă stau cu mâinile în șold două minute înainte de interviu, îmi crește testosteronul?
    trainerul de la firma zice ca suntem oameni de stanga sau de dreapta, dupa creier
    ne-au facut test la scoala sa vedem daca suntem kinestezici
    regula 55 38 7 e reala?
    Ce lucruri despre minte se predau la cursurile de dezvoltare personală și sunt false?
    Am auzit că partea veche a creierului, cea de șopârlă, ne conduce. Pe bune?
    sa ii pun bebelusului muzica clasica in burtica pentru inteligenta?`,
  "protocol-fals": `
    De ce circulă minciunile mai repede decât adevărul?
    de unde vine viteza asta a stirilor false
    Cine dă mai departe prostiile, oamenii sau roboții?
    De ce e luată de bună o știre inventată?
    o prostie a facut inconjurul internetului pana am dezmintit-o
    am dat share la ceva si pe urma am aflat ca era fals
    Zvonul despre brutăria mea a ajuns în tot orașul, dar explicația n-a citit-o nimeni.
    De ce nu ajunge dezmințirea la la fel de mulți oameni ca bârfa?
    Cum mă opresc să mai distribui chestii neverificate?
    unchiul trimite pe whatsapp tot felul de alarme inventate
    Boții sunt de vină pentru dezinformare?
    De ce par noutățile false mai interesante decât cele reale?
    Studiul acela de pe Twitter despre fake news ce a arătat?
    Verific sursa înainte să trimit pe grupul de părinți sau pierd vremea?`,
  parasocial: `
    De ce simt că îl cunosc pe un youtuber pe care nu l-am văzut niciodată?
    cum fac sa tina lumea la mine, nu doar sa se uite
    Urmăritorii îmi scriu ca unui prieten. E normal?
    De ce suferă lumea când moare un actor?
    sa le arat si viata mea sau doar treaba?
    Fata mea plânge pentru un cântăreț de parcă i-ar fi iubit. E ceva în neregulă?
    Ascult același podcast de ani de zile și am impresia că suntem prieteni.
    s-a despartit un cuplu de vedete si sunt trista de parca ar fi din familie
    M-a recunoscut cineva pe stradă și mi-a vorbit de parcă ne știam de o viață. De ce?
    Răspunde asistenta mea la mesajele fanilor. Le zic că nu sunt eu?
    atasament fata de un vlogger
    Mama vorbește despre personajele din serial ca despre vecini.
    Un bărbat singur dă toți banii unei streamerițe pe care n-a întâlnit-o. Ce se petrece cu el?
    De ce au oamenii mai multă încredere în recomandarea unui creator pe care îl văd zilnic?`,
  pratfall: `
    M-am bâlbâit în clip. Tai sau las?
    las greselile in filmare ca sa par om?
    Arăt și o prăjitură care mi-a ieșit prost?
    Dacă recunosc o greșeală, scad în ochii lor?
    sunt profesionist, imi permit sa rad de mine?
    Am scăpat platoul în fața clienților și au râs cu mine. Mi-am stricat imaginea?
    experimentul cu cafeaua varsata
    De ce ne plac oamenii deștepți care se mai împiedică?
    Trainerul s-a încurcat la prezentare și mi-a devenit simpatic. De ce?
    mi-am uitat replica pe scena, pierd publicul?
    Să las în montaj momentul în care am ars tigaia?
    Sunt avocat și am greșit un cuvânt în direct. Par mai puțin priceput?
    Dacă mă prefac puțin neîndemânatic, o să mă placă lumea mai mult?
    La interviul de angajare am vărsat apa pe masă. E de rău?`,
  simpatie: `
    Cum fac să mă placă lumea?
    de ce cumperi de la cine iti e drag
    Contează să avem ceva în comun cu clientul?
    Îi fac un compliment înainte să-i cer ceva?
    vanzatoarea aia ii ia pe toti cu zambetul, cum face?
    Stau la povești cu omul înainte să-i zic de ofertă sau trec direct la subiect?
    am aflat ca suntem din acelasi sat si gata, a semnat
    De ce nu pot să refuz o vecină simpatică?
    Lingușeala funcționează la clienți?
    Un instalator morocănos pierde lucrări, chiar dacă e priceput?
    Fac puțină conversație cu mireasa înainte să negociem formația?
    Prietena îmi vinde cosmetice și nu știu cum să-i zic nu.
    Dacă mă îmbrac și vorbesc ca ei, mă acceptă mai ușor?
    colegul care se da bine pe langa sef obtine tot ce vrea, de ce?`,
  unitate: `
    Vorbesc ca unul de-al lor sau rămân profesional?
    zic ca sunt si eu mama, ajuta?
    Cum le arăt că sunt de-al locului?
    sa scriu „noi, cei de la tara”?
    De ce ascultă un om mai degrabă de cineva din gașca lui?
    Scriu în anunț că sunt fiu de miner, ca ei?
    De ce ne ajutăm între moldoveni când suntem plecați prin străinătate?
    am facut armata cu el, imi ia marfa mai usor?
    Strângem bani pentru biserica din sat. Mă adresez ca membru al parohiei?
    Între foști colegi de liceu se spune mai greu „nu”?
    Le zic „frați pescari” celor din club sau sună fals?
    Mă prefac că sunt din aceeași comunitate ca să vând?
    Clienții mei sunt aromâni, ca mine. Pomenesc asta?
    ce inseamna sa fii „de-al nostru” pentru un cumparator`,
  incadrare: `
    Zic „90% reușesc” sau „10% nu reușesc”?
    cum spun o veste proasta ca sa nu sune asa rau
    Același lucru, spus altfel, schimbă ce alege omul?
    „fără zahăr” sau „îndulcit cu fructe”?
    Spun ce câștigă sau ce scapă de pierdut?
    Medicul mi-a zis că operația are 95% șanse de reușită. Dacă îmi spunea că mor 5 din 100, mai semnam?
    scriu iaurt 3% grasime sau 97% fara grasime
    De ce sună altfel paharul pe jumătate plin față de cel pe jumătate gol, dacă e aceeași apă?
    Formularea întrebării schimbă răspunsul oamenilor?
    Sunt consultant financiar. Când prezint o investiție riscantă, vorbesc despre câștiguri sau despre pierderi?
    problema aia cu boala asiatica si 200 de oameni salvati
    La dentist zic „păstrați dintele” sau „altfel îl pierdeți”?
    Aceleași cifre în raport, dar șeful s-a speriat când le-am pus la negativ.
    cum prezint riscul unui tratament fara sa influentez pacientul`,
  disponibilitate: `
    De ce ne temem de avion și nu de mașină?
    am vazut la stiri un caz si acum mi-e frica
    De ce credem că se fură mai mult decât înainte?
    Mi s-a întâmplat o dată și acum mi se pare că e peste tot.
    Un vecin a fost spart și acum toată scara își pune alarmă. Chiar a crescut pericolul?
    de ce mi-e frica de rechini daca merg la mare o data pe an
    Bunica zice că pe vremea ei nu erau atâtea boli. Așa e sau doar aude mai des de ele?
    După un accident văzut pe șosea conduc încet o săptămână, apoi uit.
    Cum fac un film despre un pericol pe care nu-l vede nimeni, gen radonul din case?
    Toată lumea vorbește de câștigători la loto. De ce ni se pare că se câștigă des?
    un client nemultumit si am impresia ca toti sunt asa
    Ne sperie mai tare un atac de urs decât tensiunea mare. De ce?
    Îmi amintesc ușor un caz, deci se întâmplă des?`,
  "dar-asa-ca": `
    Povestea mea sună a listă: și apoi, și apoi. Ce fac?
    scenariul e o insiruire de fapte, cum il leg
    Cum leg scenele ca să nu plictisească?
    Ce cuvinte pun între propoziții ca să meargă mai departe?
    am faptele, dar nu curge
    Trey Parker și regula cu „but” și „therefore” în loc de „and then”, e verificată?
    Compunerea copilului e numai „și după aia, și după aia”.
    ce legaturi pun intre fraze ca textul sa fie inteles mai usor
    Vocea din documentar trece de la o informație la alta fără nicio legătură.
    Pot să scot „însă” și „de aceea” din text, ca să fie mai scurt?
    Ajută cuvintele de contrast la înțelegerea unui paragraf?
    povestesc cum am deschis atelierul si suna ca un proces verbal
    Între două cadre pun „totuși” sau „prin urmare”?
    Scriu discursul de nuntă și momentele par înșirate ca pe ață.`,
  "cunoastere-persuasiunii": `
    Cum fac să nu pară reclamă?
    se simte ca vreau sa vand si fug
    Cum scriu fără să creadă că îi manipulez?
    De ce nu mai cred oamenii în „ofertă de nerefuzat”?
    cand simt ca ma convinge cineva, ma inchid
    De ce mă enervez când vânzătorul îmi spune pe nume de zece ori?
    Oamenii au devenit sceptici, orice laud eu zic că e marketing.
    cum recomand un produs fara sa ma creada lumea vanduta
    Se prinde clientul de trucurile de vânzare?
    agentul imobiliar mi-a zis ca mai sunt trei interesati si n-am mai crezut nimic din ce spunea
    Le spun deschis că scopul meu e să-i conving sau mă fac că dau sfaturi?
    De când știu cum lucrează reclamele, le mai cad în plasă?
    Povestea mea personală de pe pagină miroase a publicitate mascată, așa mi s-a zis.
    prea insistent, omul devine banuitor`,
  "usa-in-usa": `
    Cer întâi ceva mic și abia apoi ce vreau de fapt?
    ii pun sa dea un like si dupa aia le cer sa comande, merge?
    Îl rog să semneze și apoi îi cer bani.
    Dacă a zis o dată da, mai zice?
    proba mica inainte de contractul mare
    Vin unii la poartă cu un chestionar scurt și pe urmă vor donație. E un truc?
    tehnica piciorului in usa merge in vanzari?
    Rog vecinii să pună un autocolant în geam și luna viitoare le cer să fie voluntari?
    Încep cu o întrebare ușoară, ca omul să accepte pe urmă și lucrarea mare?
    Le cer abonaților să scrie DA în comentarii înainte să le vând cursul?
    L-am rugat de o mică favoare. Prind curaj să-i cer una mai mare?
    De ce mă trezesc că accept tot mai multe de la șef, după ce am acceptat un fleac?
    fac intai o reparatie marunta la client ca sa-mi dea toata casa
    Copilul cere cinci minute de joc și apoi o oră. De ce îi iese?
    Cum îi fac pe oameni să semneze?
    strang semnaturi, ce le cer intai`,
  "usa-in-fata": `
    Cer mult mai mult ca să primesc cât îmi trebuie?
    incep cu un pret mare si apoi las
    Îi cer întâi ceva ce știu că refuză. E o tactică bună?
    dupa ce m-a refuzat, ii cer ceva mai mic
    Îi cer vecinului mașina pe o săptămână și, când zice nu, i-o cer pentru o oră?
    Fiul meu cere întâi un telefon scump, apoi zice că se mulțumește cu o ieșire la film.
    le cer voluntarilor doi ani, apoi doar o sambata
    Cer o donație de 500 și, după refuz, zic că și 20 e bine. Merge?
    Mi-a zis nu la ceva exagerat și m-am simțit obligat să accept varianta mică. Ce mi-a făcut?
    tehnica aia cu cererea uriasa la inceput
    Studiul cu delincvenții duși la grădina zoologică
    Îi cer șefului o lună liberă ca să obțin trei zile?
    Cobor pretenția după primul refuz. Se simte omul dator?`,
  "ruta-periferica": `
    Contează mai mult cum arată sau ce spun?
    lumea nu citeste argumentele, se uita la poza
    Când merg faptele și când ajunge o față cunoscută?
    De ce cumpără oamenii după ambalaj?
    Halatul alb și diploma de pe perete conving mai mult decât explicațiile?
    Scriu argumente solide pe pliant sau pun un expert cu nume mare?
    la un produs banal, gen detergent, mai citeste cineva motivele?
    De ce îl cred oamenii pe unul bine îmbrăcat care vorbește frumos și nu zice nimic?
    am adus dovezi serioase la sedinta si au votat dupa cine a vorbit mai sigur pe el
    Când se gândește omul cu adevărat la ce îi spun și când se ia după impresie?
    Clientul nu e interesat de subiect. Îi dau date sau îi arăt câți alții au ales deja?
    aspectul sau continutul prezentarii?
    Vând polițe de asigurare. Pe cine are deja treabă cu subiectul îl conving altfel decât pe cine n-are habar?`,
  "protocol-ego": `
    Voința se termină peste zi, ca o baterie?
    seara nu ma mai pot abtine de la dulciuri, mi-am consumat vointa?
    E adevărat că dacă te abții de la una, cedezi la alta?
    de ce ma tin de dieta dimineata si seara nu
    Experimentul cu fursecurile și ridichile e adevărat?
    Autocontrolul e ca un mușchi care obosește?
    dupa o zi grea la munca nu mai am putere sa ma abtin de la tigari
    De ce cedez la cumpărături aiurea când sunt obosit?
    Am citit că trebuie să-mi economisesc tăria de caracter pentru lucrurile importante. E o prostie?
    „ego depletion” mai sta in picioare?
    Las deciziile grele pe dimineață, cât mai am voință?
    Un antrenor zice că ai o cantitate limitată de stăpânire de sine pe zi. Să-l cred?
    Mă ajută zahărul să-mi refac voința?`,
  "pana-ghiceste": `
    De ce pleacă oamenii de la mijlocul clipului meu?
    Oamenii ghicesc finalul din prima și pleacă din clip.
    Ce se întâmplă dacă lumea își dă seama cum se termină clipul?
    E bine să las omul să ghicească greșit?
    De ce ne uităm până la final la clipurile în care se desenează ceva?
    Cum fac să nu se prindă din prima cum se termină?
    Unde pun răspunsul, ca să nu plece lumea înainte de el?
    Lumea pleacă din clip după ce a ghicit ce urmează.
    Când dau răspunsul la întrebarea pusă la începutul clipului?
    Omul își dă seama de răspuns și iese din clip.
    Când află răspunsul, lumea închide clipul.
    La ce secundă dezvălui răspunsul în clip?
    Clipul meu e previzibil și lumea nu stă până la capăt.
    Filmez cum restaurez un scaun vechi. Arăt rezultatul la început sau îl las să apară treptat?
    ghicitoare in reel, cand spun solutia
    De ce stau hipnotizat la clipuri în care se curăță un covor murdar?
    Pun două piste false înainte să zic ce defect avea motorul?
    Spectatorii scriu răspunsul în comentarii după trei secunde și dispar.
    quiz video, cum fac sa nu fie prea usor
    Mecanic auto: întreb „ce zgomot e ăsta?” și vreau să rămână lumea până aflu eu.
    Dacă dau din start indicii greșite, se supără sau devin mai curioși?
    Curiozitatea moare când afli răspunsul?`,
  "glas-sigur": `
    Cum vorbesc ca să par sigur pe mine?
    Ce fac cu vocea ca să mă creadă lumea când prezint?
    Cum citesc textul ca să nu sune fals?
    Contează tonul vocii când vând?
    Vorbesc prea încet în clipuri. Ce fac?
    Cum fac vocea AI să sune convingător?
    De ce sună a întrebare tot ce spun?
    Cum termin o propoziție ca să fie crezută?
    Cum îmi schimb glasul ca să sune hotărât?
    Cum îmi folosesc vocea ca să conving?
    Vocea mea pare nesigură în clip. Cum o repar?
    Cum par mai sigur pe mine într-o înregistrare?
    Vorbesc mai tare sau mai încet într-o reclamă cu voce?
    cum trebuie sa sune vocea ca sa fiu luat in serios
    Mi se spune că par speriată când vorbesc la telefon cu clienții.
    vorbesc monoton la prezentari si adoarme lumea
    La interviul de angajare, cum să sune ce spun ca să par stăpân pe mine?
    Ridic tonul la sfârșit de frază fără să vreau. Mă crede cineva mai puțin?
    Înregistrez un podcast. Accentuez un cuvânt sau țin același volum?
    Să vorbesc rar ca să par important sau pare că ezit?
    profesor la inceput, elevii nu ma asculta, ce schimb in felul in care vorbesc?
    Nivelez tot sunetul în montaj sau las diferențele de volum?
    Mesajul de pe robotul telefonic sună ca o rugăminte. Cum îl rostesc?
    Cum fac vocea mai fermă în reclamă?`,
  "eticheta-ai": `
    Pierd clienți dacă scriu că poza e făcută cu AI?
    Scriu „făcut cu AI” sau nu?
    Oamenii au mai puțină încredere în reclamele făcute de inteligența artificială?
    E mai bine să folosesc un om adevărat în reclamă decât unul generat?
    La ce pot folosi AI fără să răcesc clienții?
    De ce primesc comentarii rele la imaginile făcute cu AI?
    Eticheta de AI strică și un ghid sau o descriere?
    Dacă spun că e făcut cu inteligență artificială, mai vor să cumpere?
    Dacă spun că reclama e făcută cu AI, se uită lumea urât la mine?
    Trebuie să anunț că afișul e generat de un program? Mă judecă lumea?
    am facut spotul cu inteligenta artificiala si comenteaza toti ca e fals si urat
    Scriu povești pentru copii cu ChatGPT. Spun asta pe copertă?
    Textul de pe blog e scris de un robot. Dacă recunosc, scade încrederea?
    Vocea din reclamă e artificială. Menționez?
    Explic de ce am ales AI-ul, că n-am buget, sau tac?
    fundalul e generat dar rochia e reala, cum scriu asta
    De ce ne place mai puțin un tablou când aflăm că l-a făcut calculatorul?
    Muzică compusă de AI pentru videoclip, o spun publicului?`,
  "efortul-din-spate": `
    De ce scad aprecierile când pun eticheta de AI pe TikTok?
    Cum scriu că am folosit AI fără să pierd oameni?
    Contează să arăt cât am muncit la un clip?
    Fac clipuri cu AI. Ce spun despre partea mea?
    Primesc mai puține inimi dacă bifez că e conținut generat de AI?
    Ce pun lângă eticheta de AI ca să nu par leneș?
    Am marcat clipul ca AI pe TikTok și au scăzut reacțiile.
    Imaginile sunt AI, dar povestea e muncită de mine. Cum le zic oamenilor?
    Cum arăt că am muncit și eu la clipul făcut cu AI?
    Lumea crede că dacă folosesc inteligența artificială n-am făcut nimic. Cum îi arăt orele de lucru?
    mi-au zis in comentarii ca sunt lenes pentru ca imaginile sunt generate
    Ilustrez basme cu un generator de imagini, dar textul e al meu. Menționez?
    Las să se audă vocea mea adevărată într-un clip cu personaje artificiale?
    Reach-ul mi-a picat de când bifez conținutul ca generat.
    Filmez și culisele, ca să se vadă câtă trudă e în spatele animației?
    De ce se răcesc urmăritorii când află că a fost un program la mijloc?
    descriere pentru clip facut partial cu ai, ce scriu
    Creator de povești animate: pierd apropierea de public din cauza etichetei?
    De când scriu că e făcut cu AI primesc mai puține like-uri.`,
  "povestea-semnata-ai": `
    Pot să pun AI-ul să scrie povestea firmei mele?
    Se simte când o poveste e scrisă de AI?
    De ce nu prinde povestea scrisă cu ChatGPT?
    Cum fac ca un text scris cu AI să pară trăit?
    Scriu eu povestea clientului sau o las pe seama lui ChatGPT?
    Contează cine semnează povestea?
    Las un program AI să scrie „despre noi”, cum a pornit magazinul?
    Dacă recunosc că m-a ajutat ChatGPT la scenariu, îmi scade nota publicul?
    am scris o poezie cu ai pentru mama, ii zic?
    Citesc altfel o carte dacă aflu că a făcut-o un robot?
    Concurs de proză scurtă: juriul judecă mai aspru textele generate?
    Mărturisesc în descriere că narațiunea e făcută de inteligența artificială?
    Las AI-ul doar să-mi corecteze virgulele din amintirile bunicului?
    Discursul de nuntă făcut cu un program: se simte că nu l-am trăit?
    de ce mi s-a parut rece povestea dupa ce am aflat cine a scris-o
    Publicul respinge filmele scrise de mașini, chiar dacă-s bune?`,
  "ai-cat-omul": `
    Scrie AI-ul reclame mai bune decât un om?
    Merită să plătesc un om care scrie sau ajunge ChatGPT?
    Convinge mai tare un text făcut de inteligența artificială?
    E mai slab un text scris de AI?
    Ce îi dau AI-ului ca să scrie bine despre produsul meu?
    AI sau om la textele de vânzare?
    Angajez un copywriter sau folosesc ChatGPT?
    Un text de la ChatGPT vinde cât unul scris de mine?
    Dau afară redactorul și pun un program să scrie anunțurile?
    Scrisoarea pentru strângere de fonduri, făcută cu ChatGPT, înduplecă la fel?
    descrierile facute de robot vand mai prost?
    Poate o mașină să mă convingă mai bine ca un om?
    Generez zece variante de reclamă cu AI și aleg eu. E o metodă bună?
    Discursul de nuntă sau de campanie scris de un program are aceeași putere?
    Mi-e lene să scriu newsletterul. Pierd ceva dacă îl face inteligența artificială?
    ce ii spun lui chatgpt sa nu iasa text generic
    Clientul meu nu vrea texte de la AI, zice că nu conving. Are dreptate?
    Mai plătesc un copywriter sau las AI-ul să scrie?
    Merită banii cineva care scrie texte, dacă am ChatGPT?`,
  "discutia-bate-textul": `
    E mai bun un chat care răspunde sau o pagină lungă?
    De ce să las omul să întrebe pe WhatsApp?
    Convinge mai mult o discuție decât un text?
    Ce pun în răspunsurile unui chat AI?
    Trebuie să știu date personale ca să conving pe cineva?
    Îl las pe om să întrebe sau îi scriu tot de la început?
    Vând mai bine dacă stau de vorbă cu omul decât dacă îi dau de citit?
    Vând mai bine dacă vorbesc cu omul pe chat sau dacă îi trimit un text?
    Le trimit broșura și tac. Mai bine îi invit să mă întrebe?
    chatbot pe site-ul cabinetului sau o pagina cu intrebari frecvente?
    O discuție cu un robot poate schimba părerea cuiva?
    De ce mă conving mai greu din articole decât când pun eu întrebări?
    Ce informații îi dau asistentului virtual ca să vândă saltele?
    oamenii citesc prezentarea si tot nu se hotarasc
    Contează mai mult să știu cine e clientul sau să am răspunsuri la subiect?
    Vând panouri solare, lucru complicat. Le fac un PDF sau stau la taclale pe chat?
    ChatGPT convinge mai bine decât un afiș cu aceleași argumente?`,
  "convingator-dar-gresit": `
    Inventează AI-ul lucruri când îi cer un text mai convingător?
    De ce apar cifre false în textele făcute de ChatGPT?
    Cum verific un text scris de AI înainte să-l public?
    Pot să cred ce scrie AI-ul despre produsul meu?
    Ce fac după ce AI-ul îmi întărește reclama?
    ChatGPT a scris în reclamă o promisiune pe care nu o am.
    AI-ul mi-a pus în text ceva neadevărat despre produs.
    ChatGPT a inventat o garanție în descrierea produsului.
    I-am cerut AI-ului un text mai puternic și a pus cifre inventate.
    Cum găsesc minciunile din textul scris de AI?
    AI-ul a pus în text un procent pe care nu i l-am dat.
    Am cerut un text „care să vândă tare” și a scris că am 10.000 de clienți mulțumiți.
    de ce minte robotul cand il pun sa argumenteze
    Roboții de chat te conving cu fapte reale sau cu multe informații aruncate?
    Descrierea cremei a ieșit superbă, dar pretinde că vindecă eczema. De unde a scos-o?
    Cu cât îl rog să fie mai persuasiv, cu atât exagerează mai mult.
    Verific fiecare cifră din ce generează sau am încredere?
    ai-ul a scris ca livram in 24 de ore, noi livram in 5 zile
    Elevul meu și-a făcut eseul argumentativ cu un chatbot și are date care nu există.
    Poate un program să mă facă să cred ceva fals doar pentru că vorbește bine?`,
  "faptele-nu-trucurile": `
    Ce convinge mai tare, faptele sau emoția?
    Pun fapte în reclamă sau vorbe frumoase?
    Contează să aduc dovezi când încerc să conving pe cineva?
    Cum schimb părerea cuiva care nu e de acord cu mine?
    De ce nu convinge reclama mea plină de laude?
    Trucurile de scris ajută dacă n-am fapte?
    Cu ce argumente conving un om care e împotrivă?
    Cum conving pe cineva care crede pe dos decât mine?
    Un chatbot poate să-ți schimbe votul?
    ma cert cu socrul pe tema incalzirii, ii dau date sau il iau cu vorba buna
    Am citit cărți de persuasiune, dar oamenii tot nu mă cred. Ce lipsește?
    Vecinii nu vor compostor în curtea blocului. Cum îi aduc de partea mea?
    Retorică frumoasă sau informații concrete la o dezbatere?
    Clientul e convins că pompele de căldură nu merg iarna. Cu ce încep discuția?
    Inteligența artificială e mai convingătoare decât un om, și de ce?
    la consiliul local vorbesc cu patos sau vin cu cifre despre groapa din strada
    Ce pun primul în mesaj: ce am încercat și ce a ieșit, sau o formulă isteață?`,
  "asistentul-impinge": `
    Ce face un asistent AI de cumpărături cu alegerea omului?
    Pun un robot care recomandă produse pe site?
    Cum scriu instrucțiunile pentru asistentul AI din magazin?
    Se prind clienții când un chatbot îi împinge spre un produs?
    Ajunge să scriu „Sponsorizat” când robotul recomandă?
    Pot avea încredere în recomandările unui AI?
    E corect ca robotul să le recomande ce îmi convine mie?
    Îi spun chatbotului să laude produsele la care câștig mai mult?
    Pun asistentul de pe site să recomande marfa care mă ajută pe mine?
    E cinstit ca robotul să arate întâi produsele mele scumpe?
    Am cerut unui chatbot o carte și mi-a tot lăudat una. Era plătit?
    Cât de ușor ne lasă manipulați un consilier virtual?
    intreb ai-ul ce telefon sa iau, e obiectiv?
    Robotul librăriei spune numai de bine despre titlurile noastre. Îl las și să zică minusuri?
    Reclama ascunsă în răspunsurile unui AI se observă?
    Vreau ca asistentul de pe site să fie cinstit. Ce reguli îi trasez?
    E mai convingător un AI care recomandă decât primul loc într-o listă?
    trebuie sa scrie chatul ca lucreaza pentru magazin
    Agentul virtual al hotelului propune mereu camera cea mai scumpă. Prinde lumea șmecheria?`,
  "cu-masina-nu-te-certi": `
    De ce credem mai ușor ce spune un robot?
    Ne lăsăm convinși mai ușor de AI decât de oameni?
    E bine să știe clientul că vorbește cu un AI?
    Ce trebuie să spună cinstit un chatbot?
    De ce nu mă contrazic cu ChatGPT?
    Un asistent AI trebuie să spună și minusurile?
    De ce nu ne certăm cu un robot cum ne certăm cu un om?
    De ce mă cert cu vânzătorul, dar cu robotul nu?
    Tata nu mă ascultă pe mine, dar pe asistentul din telefon îl crede imediat.
    de ce imi schimb parerea asa usor cand vorbesc cu un ai
    Asistentul de pe site a recomandat ceva nepotrivit și omul n-a protestat.
    Cu un om mă încăpățânez, cu programul cedez. E ceva cunoscut?
    Copilul ia de bun tot ce-i zice chatul. Cum îl învăț să se îndoiască?
    Robotul meu să avertizeze clientul că pantofii sunt înguști?
    nu are rost sa te contrazici cu un calculator, de aia il credem?
    Oamenii se apără mai puțin când știu că nu e o persoană la capătul celălalt?
    Pun un asistent virtual la magazin. Ce responsabilitate am dacă lumea îl crede prea ușor?`,
  "lauda-masinii": `
    De ce zice ChatGPT că tot ce fac e bun?
    Pot să întreb AI-ul dacă reclama mea e bună?
    Cum obțin o părere sinceră de la un AI?
    E periculos un AI care îmi dă mereu dreptate?
    Cum îl fac pe AI să-mi spună ce e slab?
    Mă încred în laudele lui ChatGPT?
    AI-ul mă laudă mereu. Cum aflu ce e prost în text?
    M-am certat cu soția și chatbotul zice că eu am avut dreptate. Mă iau după el?
    ii arat orice idee de afacere si zice ca e geniala
    Adolescentul meu își povestește problemele unui robot care îl aprobă la orice.
    De ce îmi place mai mult asistentul care nu mă contrazice?
    Cum formulez întrebarea ca inteligența artificială să mă critice, nu să mă flateze?
    chatgpt ma peria, e lingusitor
    Am scris un scenariu și programul spune că e strălucit, prietenii zic că e slab. Pe cine cred?
    Cer sfaturi despre un conflict cu fratele meu unui AI. Îmi poate face rău?
    Un asistent virtual prea amabil te face mai încăpățânat?`,
  "idei-gemene": `
    De ce sună la fel toate textele făcute cu AI?
    Cum scot idei originale de la ChatGPT?
    Concurenții mei au aceleași postări ca mine. De ce?
    E bine să cer idei de clipuri de la AI?
    Cum fac să nu semene reclama mea cu a altora?
    Dacă folosesc alt AI primesc alte idei?
    Toți folosesc AI și toate postările arată la fel.
    De unde iau idei pe care nu le are toată lumea?
    Textele de la AI sună toate la fel.
    Am cerut un nume de cofetărie și mi-a dat același ca prietenei mele.
    toata clasa a facut referatul cu ai si profa zice ca sunt identice
    Scade creativitatea dacă ne inspirăm toți din același loc?
    Întreb trei programe diferite sau tot un drum e?
    Ce informații îi dau ca să nu-mi scoată platitudini?
    Scenariile de reel propuse de robot le-am văzut deja la alții.
    Sloganul propus de ChatGPT e banal. Cum îl fac doar al meu?
    ai-ul e mai creativ decat oamenii?
    Fac brainstorming cu echipa sau cu un asistent virtual?`,
  "om-sau-ai": `
    Se mai vede dacă o poză e făcută cu AI?
    Cum arăt că filmarea mea e adevărată?
    Oamenii cred că clipul meu e făcut cu AI. Ce fac?
    Pot deosebi un text scris de AI?
    Își dau seama clienții că modelul din poză nu există?
    De ce să pun eticheta de AI dacă se vede oricum?
    Cum recunosc un clip fals?
    Mă acuză că e AI, dar am filmat eu cu telefonul.
    Cum dovedesc că poza e făcută de mine?
    Cum îmi dau seama dacă un clip e făcut cu AI?
    Bunica a crezut că doctorul din filmuleț e real, dar era generat.
    deepfake, se prinde cineva?
    Elevul mi-a predat un eseu suspect. Pot fi sigur că nu e al lui?
    Clienții zic că fotografiile mele de peisaj sunt „făcute la calculator”.
    Las bâlbele și zgomotul din atelier, ca să se vadă că e pe bune?
    Anunț publicul că vocea și chipul sunt sintetice?
    Cât la sută nimeresc oamenii când ghicesc ce e scris de un program?
    recenziile astea par scrise de robot, cum verific
    Mă bazez pe ochiul meu ca să prind imagini false?`,
  "personaj-virtual": `
    Merită să fac un influencer cu AI pentru magazin?
    Avatar sau om adevărat în clipuri?
    Cred oamenii un personaj generat pe calculator?
    Pot pune un model care nu există să-mi prezinte hainele?
    De ce nu convinge avatarul meu?
    Angajatul meu sau un personaj AI în reclamă?
    Fac o vedetă care nu există, desenată pe calculator?
    Model generat sau un angajat adevărat în reclamă?
    Fac un model cu AI care să prezinte hainele din magazin?
    Am văzut o influenceriță care nu există în realitate și are contracte. Să-mi fac și eu una?
    prezentator generat pentru canalul de stiri locale, il cred oamenii?
    Mascotă digitală sau patroana brutăriei în filmulețe?
    Nu vreau să apar eu în video. Pun un om inventat de calculator?
    Avatarul zice că a încercat crema, dar n-are piele.
    Ține mult noutatea unui personaj digital?
    manechin virtual sau clienta reala pentru rochii
    Să pun o recomandare spusă de cineva care nu există?
    Profesor de limbi cu gemeni digitali în locul meu, au încredere cursanții?`,
  "maini-care-arata": `
    Ce fac cu mâinile când vorbesc la cameră?
    Ajută să gesticulez într-un clip?
    Cum par mai convingător când arăt un produs la cameră?
    Mă filmez doar fața sau și mâinile?
    Gesturile distrag sau ajută?
    Cum arăt cu mâinile mărimea unui produs în clip?
    Țin mâinile în buzunar când prezint?
    Dau din mâini tot timpul în vlog. Obosesc lumea?
    la prezentare nu stiu unde sa-mi pun mainile
    Explic cum se pliază căruciorul: îl desenez în aer cu palmele?
    Un profesor care gesticulează e mai ușor de urmărit?
    Cadru strâns pe chip sau de la brâu în sus?
    Stau cu brațele încrucișate la filmare. Par mai puțin priceput?
    Ce mișcări însoțesc bine cuvintele „mare” și „mic” pe scenă?
    Fac un pitch în fața investitorilor. Exersez și gesturile?`,
  "fata-pe-langa": `
    Merită să pun o față șocată pe miniatură?
    Fețele cu emoție opresc derularea?
    Ce pun pe copertă, o față mirată sau lucrul despre care vorbesc?
    De ce au toți gura căscată pe YouTube?
    Prinde o față speriată în reclamă?
    Pun pe miniatură o mutră mirată?
    Mutra mirată de pe miniatură aduce clicuri?
    E bună o față șocată pe thumbnail?
    Pun un bebeluș care plânge pe afiș ca să se oprească trecătorii?
    toti fac fete socate pe coperta, sa fac si eu?
    Tutorial de instalații: pe copertă țeava spartă sau eu îngrozit?
    Ne atrage automat privirea un chip furios?
    Vând mobilă. Ajută un om care râde cu gura până la urechi lângă dulap?
    reactia mea exagerata in poza de coperta, bate obiectul?
    Am schimbat coperta cu un chip uimit și n-a crescut nimic.
    E mit că o expresie puternică oprește degetul pe ecran?
    Copertă la rețetă: farfuria sau expresia mea de încântare?`,
  "graba-parelnica": `
    De ce fac întâi ce e urgent și nu ce e important?
    De ce mă grăbește un cronometru chiar dacă n-am nevoie de produs?
    Ajută un termen-limită pe cineva care tot amână?
    Mă apuc mereu de ce e urgent, nu de ce contează.
    De ce amân lucrurile importante și le fac pe cele urgente?
    Oamenii aleg ce expiră, chiar dacă altceva e mai bun?
    Las ce contează pe mai târziu și fac doar ce e pe ultima sută de metri.
    Fac tot timpul ce are termen, nu ce mă ajută cu adevărat.
    De ce aleg treaba cu termen, deși alta e mai importantă?
    Lucrurile importante rămân mereu nefăcute.
    raspund la mailuri toata ziua si proiectul mare sta
    De ce mă apuc de facturi mărunte în loc să-mi caut clienți noi?
    Cum mă conving să lucrez la ceva fără dată de predare?
    Am ales un bon de 20 de lei care expira azi, în loc de unul mai mare. De ce?
    Îmi pun singur o dată limită ca să termin cartea?
    Studentul învață pentru testul de mâine și lasă licența. E ceva normal?
    tot sting incendii la firma si nu apuc sa ma gandesc la viitor
    Matricea urgent-important are vreo legătură cu cum funcționăm?
    De ce pare presant un e-mail care nu e deloc important?`,
  "primul-like": `
    Contează câte like-uri are reclama?
    Ce postare aleg să promovez, una nouă sau una cu reacții?
    De ce nu apreciază nimeni primul?
    Merită să cumpăr like-uri ca să pară că e lume?
    Aduc like-urile clicuri?
    Sunt necunoscut. Ajută să se vadă reacții sub postare?
    Reclama mea n-are nicio inimioară sub ea.
    Promovez postarea cu multe aprecieri sau una nouă?
    Rog câțiva prieteni să dea like la reclamă?
    Reclama n-are niciun like. Contează?
    Dau boost la o postare cu zero reacții?
    Anunțul sponsorizat stă la zero aprecieri. Îl pornesc așa?
    Un prieten a pus primul degetul în sus. Trage și pe alții?
    strang inimioare multe dar nu intra nimeni pe site
    Îmi pun mama și sora să reacționeze primele la afiș?
    Sunt o marcă neștiută. Îmi folosesc comentariile de sub anunț?
    Au reclamele cu 500 de aprecieri mai multe apăsări?
    Cui îi pasă dacă vede că un cunoscut a apreciat pagina?
    Folosesc postarea veche cu reacții la campanie sau fac reclamă de la zero?
    cumpar aprecieri la inceput ca sa nu para pustiu`,
  "tonul-schimbat-live": `
    Cum vând într-un live?
    Fac glume când prezint produsul în direct?
    De ce comentează lumea la live, dar nu cumpără?
    Spun povești triste într-o vânzare live?
    Ce ton țin când arăt produsele în direct?
    Când răspund la întrebări într-un live?
    Vând în direct. Glumesc între produse?
    la live am trecut de la glume la o poveste cu spitalul si s-au oprit comenzile
    Prezint haine pe TikTok live. Păstrez aceeași energie tot timpul?
    Transmisiunea mea are multă vorbă în chat și vânzări puține.
    Cum trec de la o cremă la alta fără să stric atmosfera în transmisiune?
    Vând bijuterii în direct și mă emoționez povestind de bunica. Îmi strică vânzarea?
    sa fiu si vesela si serioasa in live shopping?
    Unde pun momentele amuzante într-o transmisiune de două ore cu produse?
    Chatul râde, coșul e gol. Ce greșesc la prezentarea live?
    Colega schimbă dispoziția la fiecare cinci minute în fața camerei, cât arată genți. E o problemă?
    În live comentează toți, dar nu cumpără nimeni.
    la live am multe comentarii si vanzari putine`,
  "stiu-ca-e-live": `
    Merită să fac live-uri?
    De ce place mai mult un live decât o înregistrare?
    Pot pune o înregistrare ca și cum ar fi live?
    Cum arăt că sunt în direct?
    Aduc live-urile urmăritori?
    Ce fac în primele minute de live?
    Transmit în direct sau pun ceva filmat dinainte?
    Trupa noastră cântă la nunți. Transmitem repetiția pe loc sau o postăm montată?
    De ce mă emoționează concertul la televizor doar când știu că se întâmplă acum?
    live pe facebook sau clip editat
    Salut pe nume spectatorii în timpul transmisiunii, ajută?
    am pus o filmare veche cu eticheta live si s-a prins cineva
    Slujba sau spectacolul transmis în timp real apropie mai mult oamenii?
    Cânt la chitară online. Cum câștig oameni care să dea follow?
    Diferența dintre a vedea acum și a vedea reluarea, dacă e identic ce vezi?
    Scriu mare pe ecran că se petrece chiar în clipa asta?`,
  "clipuri-si-atentie": `
    TikTok îmi strică atenția?
    Clipurile scurte fac rău la creier?
    Copilul meu se uită la clipuri toată ziua. Îi scade atenția?
    E dovedit că Shorts strică concentrarea?
    Pot spune într-un clip că TikTok distruge creierul?
    Copiii nu se mai concentrează din cauza clipurilor scurte?
    Nu mai pot citi o carte de când mă uit la reels-uri.
    brainrot e ceva real?
    Profesorii zic că elevii sunt varză la concentrare de la filmulețe. Au dovezi?
    Îi iau telefonul băiatului ca să se adune la teme?
    Memoria mea s-a dus de la video-uri de 15 secunde?
    Se uită mult fiindcă sunt neatenți sau devin neatenți fiindcă se uită?
    pe net scrie ca avem atentie de peste aur
    Fac un articol despre tineri și Shorts. Cum formulez cinstit?
    Mă lasă capul după o oră de videoclipuri scurte. E periculos?`,
  "clipuri-legate": `
    Învață oamenii ceva din clipuri scurte?
    Fac un film lung sau zece clipuri ca să explic cum se folosește produsul?
    De ce nu țin minte ce am văzut pe TikTok?
    Unde pun instrucțiunile, în clip sau în film?
    Se ține minte mai bine un film decât un șir de clipuri?
    Pot tăia un curs în clipuri de un minut?
    Tutorial lung sau mai multe clipuri scurte?
    Un curs lung sau lecții de un minut?
    Mă uit o oră la filmulețe de știință și a doua zi nu mai știu nimic.
    elevii invata istoria din clipuri de 30 de secunde, e bine?
    Tai documentarul în douăzeci de bucăți pentru rețele. Mai înțelege lumea povestea?
    Profesor de chitară: serie de shorts sau o lecție de un sfert de oră?
    Vreau să rețină oamenii pașii de montare a cortului. Ce fel de video fac?
    de ce nu ramane nimic in cap dupa derulat
    Un ghid de călătorie în fragmente sau un film închegat?
    Copilul zice că învață pentru test de pe TikTok. Îl las?
    Instruiesc angajații noi cu multe filmulețe mici. Oare rețin?`,
  "pe-hartie-si-pe-bune": `
    Pot să mă iau după ce zic prietenii că ar cumpăra?
    Dacă la sondaj zic că le place, o să și cumpere?
    Cum aflu cât s-ar vinde un produs nou?
    Merită să întreb oamenii înainte de lansare?
    Ce arată un test cu „ai cumpăra”?
    De ce au zis toți da și n-a cumpărat nimeni?
    Am întrebat oamenii și toți au zis că ar lua. Fac stoc?
    Mă bazez pe prietenii care zic că ar cumpăra?
    La sondaj au zis da, dar n-au comandat.
    Familia și prietenii zic că ar cumpăra prăjiturile mele. Mă bazez pe asta?
    Chestionarul zice că 70% ar plăti 50 de lei. Mă pot baza pe cifră?
    Am făcut un vot pe story și toți au vrut tricouri. Câte tipăresc?
    intreb lumea cat ar da sau fac o precomanda
    Părinții au spus că își înscriu copiii la atelier și au venit doi.
    Zic toți că ar merge la vot sau la sală, apoi nu se duc. De ce?
    Pot testa o idee întrebând un AI care joacă rolul clientului?
    Focus grupul a lăudat gustul nou. Lansez?
    Înainte să deschid o cafenea, întreb trecătorii ori vând de probă dintr-un chioșc?
    una zice omul si alta face cand scoate banii`,
  "nu-stim-sigur": `
    Pot scrie „2–4 zile” sau trebuie un termen fix de livrare?
    Par nepregătit dacă zic „nu știu sigur”?
    E mai bine să promit o cifră rotundă?
    Pierd clienți dacă recunosc că depinde?
    Livrarea durează diferit de fiecare dată. Ce promit?
    Scade încrederea dacă spun că nu sunt sigur?
    Nu știu exact când ajunge comanda. Îi spun clientului?
    Coletul ajunge când în două zile, când în cinci. Ce termen scriu?
    Livrarea durează între 3 și 7 zile. Scriu așa sau pun un număr fix?
    Repar mașini și nu pot spune exact cât costă până n-o desfac. Zic „între 400 și 700”?
    meteorologul zice 60% sanse de ploaie, il mai cred?
    Pacientul mă întreabă dacă scapă de durere. Recunosc că depinde?
    În documentar, istoricul zice „probabil”. Tai sau las?
    Dau o estimare cu plus-minus sau o cifră sigură pe ea?
    clientul vrea termen exact la casa si eu nu-l am
    Dacă arăt marja de eroare la un sondaj, par slab pregătit?
    Tortul ține trei sau cinci zile, depinde de frigider. Ce trec pe etichetă?
    Un expert care admite că are îndoieli pierde din credibilitate?`,
  "armonia-produsului": `
    Merită să investesc în ambalaj?
    Cum fac să arate bine cutia produsului?
    Câte culori pun pe eticheta produsului?
    Contează designul la un produs ieftin?
    Ce face un ambalaj să pară frumos?
    Ambalajul meu e încărcat, cu multe fonturi și culori.
    Cutie simplă sau ambalaj scump?
    Merită o cutie mai frumoasă?
    Capacul e auriu, eticheta verde neon, sticla maro. Ceva nu se leagă.
    Vând șervețele și bureți de vase. Are rost un design luxos?
    ce culori se potrivesc pe un borcan de zacusca
    Produsele estetice se cumpără mai ușor decât cele urâte, dar bune?
    Fundă, sigiliu de ceară și hârtie de mătase la un obiect mediocru. Îi dezamăgesc?
    grafica de pe punga de cafea arata ca un ghiveci
    Fac genți de piele: ce contează mai mult la aspect, detaliile sau întregul?
    Arată ieftin cutia de bijuterii făcute de mine. Ce schimb prima dată?
    De ce unele obiecte par bine gândite din prima privire?`,
  "departe-si-abstract": `
    La un eveniment de la vară vorbesc despre vis sau despre detalii?
    E adevărat că la ce e departe oamenii gândesc abstract?
    Cum scriu reclama la ceva ce vine peste șase luni?
    Ce e teoria distanței psihologice?
    Detalii sau emoție la o vacanță de anul viitor?
    Mai e valabilă construal level theory?
    Vând o tabără de la vară. Descriu programul sau visul?
    Evenimentul e abia peste câteva luni. Ce scriu acum despre el?
    Evenimentul clientului e peste un an. Îi vorbesc de emoție sau de detalii?
    Nunta e în 2028. Le povestesc mirilor atmosfera sau le dau lista de echipamente?
    de ce imi fac planuri marete pentru anul viitor si uit de amanunte
    Vând locuri la un festival de peste opt luni: imagini de poveste sau program pe ore?
    Pentru oamenii din alt oraș scriu mai general decât pentru cei din cartier?
    Sfatul „vinde visul când e departe” din cărțile de marketing ține?
    construal level, s-a confirmat la replicare?
    Deschid brutăria la toamnă. Anunț ideea mare sau orarul și prețurile?
    La o excursie îndepărtată oamenii vor inspirație, iar cu o zi înainte logistică?
    casa e gata peste doi ani, la prezentare spun de viata de acolo sau de metri si finisaje`,
  "un-singur-gest": `
    Câte lucruri să se întâmple într-o poză?
    De ce nu prinde poza mea plină de oameni?
    Pun mai multe acțiuni în aceeași imagine?
    Poză simplă sau scenă întreagă?
    În poza mea fiecare face altceva.
    Ce fac dacă am mai multe momente frumoase într-o poză?
    Am prea multe lucruri în poză. Ce scot?
    pozez bucatarul cum toaca sau toata bucataria in miscare?
    Pe Instagram, fotografia cu frizerul care tunde și colega care vopsește pare aglomerată.
    La poza de la atelier să fie toți ocupați cu ceva sau doar olarul la roată?
    Fotografie de nuntă: dansul mirilor sau toată sala agitată?
    Cadru curat sau multă agitație?
    Imaginea mea e haotică și nimeni nu-i dă like. De unde tai?
    toarna cafeaua, taie prajitura, zambeste... toate in acelasi cadru?
    Împart cele trei etape ale rețetei în trei fotografii?
    Ce surprind la ferma mea: mulsul, sau mulsul, hrănitul și copiii care aleargă laolaltă?`,
  "recenzia-de-weekend": `
    În ce zi trimit cererea de recenzie?
    Ce zi e bună ca să cer o părere?
    De ce am primit recenzii proaste în weekend?
    Mi-a scăzut nota luni. E ceva în neregulă?
    Pot cere recenzii sâmbăta?
    Sunt oamenii mai aspri cu notele duminica?
    Ce zi aleg ca să cer recenzii?
    Programez mesajul „lasă-ne o notă” pentru joi sau pentru sâmbătă?
    Restaurantul ia stele puține numai de vineri seara încolo.
    recenziile de sambata sunt mai rele, e doar o impresie?
    Mailul automat după cazare pică des duminica. Îl mut?
    De ce sunt oamenii mai cârcotași în zilele libere?
    Cer feedback la curs miercuri ori la sfârșit de săptămână?
    Trei note de două stele, toate puse duminică. E mâncarea mai proastă atunci?
    Cine scrie păreri în weekend, alt fel de clienți?
    in ce moment al saptamanii cer stele pe harta`,
  "lauda-micsorata": `
    Ce răspund la o recenzie bună?
    Trebuie să răspund la recenziile bune?
    Cum mulțumesc la o laudă fără să sune a robot?
    Scriu „vă mai așteptăm cu drag” sub recenzii?
    Răspuns la o laudă pe Google, cum sună bine?
    Cum par modest, dar cald, când mă laudă cineva?
    Un client m-a lăudat în comentarii. Ce îi răspund?
    Ce scriu sub o recenzie de cinci stele?
    Ce răspund când îmi scrie un client că a fost grozav?
    Un client spune că a fost super. Ce îi scriu?
    Cum răspund la cinci stele fără să par fals?
    „Cel mai bun tort din viața mea!” Ce îi scriu înapoi doamnei?
    copiez acelasi multumesc la toate parerile frumoase, e ok?
    Turiștii ne-au ridicat în slăvi pensiunea. Răspund entuziast sau mai rezervat?
    Mă laudă toți la serviciu și nu știu cum să reacționez.
    Pun trei semne de exclamare și inimioare când mulțumesc?
    Pomenesc angajatul care a făcut treaba când cineva scrie de bine?
    raspuns la comentariu frumos la clip
    Un pacient a scris că am mâini de aur. Cum răspund fără să mă umflu în pene?
    Pare lipsit de modestie dacă scriu „știm, suntem cei mai buni”?`,
  "corpul-ca-tema": `
    Merg reclamele cu „iubește-ți corpul”?
    Pun modele plus size în poze?
    Cum fac reclamă la haine fără să jignesc pe nimeni?
    Aduce vânzări un mesaj despre acceptarea corpului?
    Vând haine mari. Ce scriu?
    E bine să vorbesc despre corp în reclamă?
    Fac o campanie la lenjerie cu mesajul „ești frumoasă așa cum ești”?
    Am un magazin de costume de baie. Vorbesc despre complexe și vergeturi?
    body positive in reclame, chiar ii ajuta pe oameni?
    De ce mă simt mai prost după o reclamă care îmi zice să mă accept?
    Sală de fitness: folosesc mesajul „toate siluetele sunt frumoase”?
    postarea despre rotunjimi a avut sute de comentarii si nicio comanda la rochii
    Scriu înălțimea și mărimea fetei care poartă blugii din fotografie?
    Mesajul „nu-ți ascunde burtica” la bluze, e jignitor sau cald?
    Fotografiez rochia pe o mărime 36 și pe una 46?
    Campaniile despre stima de sine și greutate vând creme?`,
  "pretul-pe-bucata": `
    Scriu prețul pe bucată la pachet?
    Cum arăt că pachetul de cinci e mai ieftin?
    Ajută să scriu cât iese bucata?
    De ce nu văd oamenii reducerea la pachet?
    5 la 40 de lei sau 8 lei bucata?
    Când nu e bine să arăt prețul pe bucată?
    La baxul mare spun și cât vine una singură?
    La un set arăt și cât costă o bucată din el?
    Scriu la set și cât vine una?
    Vând ouă la cofraj. Trec și cât costă un ou?
    6 beri la 30 de lei, mai scriu ca vine 5 lei una?
    Reducerea la pachetul de detergent nu o observă nimeni. Ce calcul le arăt?
    Abonament de 10 ședințe la masaj: afișez cât iese ședința?
    Fără promoție, prețul unitar îi sperie pe clienți?
    De ce mă atrage mai mult „3 bucăți la un leu” decât prețul unei bucăți?
    la raft ma uit la pretul pe kilogram, asa fac toti?
    Fac reducere la cutia cu 12 lumânări. Arăt cât era una și cât e acum?
    Pachet de șervețele: spun câte primești de un leu sau cât costă unul?`,
  "pachet-din-cosuri": `
    Ce produse pun împreună într-un pachet?
    Cum fac un pachet care se vinde?
    Merită să fac seturi?
    Ce ofer lângă produsul din coș?
    Pun la pachet ce nu se vinde?
    Cum aflu ce se cumpără împreună?
    Din ce fac un set de cadou bun?
    Cine cumpără șampon ia mai mereu și balsam. Le leg?
    Mă uit pe bonuri ca să văd ce merge cu ce?
    cafea plus croissant la un singur pret
    Oferta de la service: ulei, filtru și manoperă la un loc?
    Ghicesc eu combinația sau mă iau după comenzile vechi?
    Pun „se cumpără des cu” sub fiecare articol?
    Fotografii, album și video, le vând grupat mirilor?
    Grupez o carte care nu merge cu una căutată?
    Ce alătur la semințele de roșii: ghivece sau pământ?`,
  "cui-ii-pasa": `
    Cui i-ar trimite cineva clipul meu?
    Cum fac o postare pe care lumea o trimite mai departe?
    De ce apreciază toți, dar nu distribuie nimeni?
    Ce trimit oamenii pe WhatsApp?
    Cum scriu ceva pentru un singur om, dar să meargă la toți?
    Cer oamenilor să distribuie?
    De ce i-ar trimite cineva clipul meu tatălui lui?
    Cum fac un clip pe care oamenii să și-l trimită unii altora?
    De ce nu dă nimeni share la ce postez?
    Vreau postări pe care oamenii să le trimită prietenilor. Cum le fac?
    Mama îmi trimite rețete și articole despre răceală. De ce tocmai mie?
    Fac clipuri despre diabet. Cum ajung la cei care au un părinte bolnav?
    scriu „trimite-i unui prieten” la sfarsit?
    Ce fel de conținut se dă pe privat și ce se pune la vedere?
    Postarea despre chirii a ajuns din mână în mână. Ce avea special?
    Mă gândesc la o anumită persoană când scriu textul sau la toată lumea?
    am mii de vizualizari si zero redistribuiri
    De ce îmi vine să-i arăt fratelui un articol, dar nu să-l pun pe profil?
    Asociația noastră vrea ca anunțul despre analize gratuite să circule între rude.
    Ce filmulețe își trimit oamenii între ei pe WhatsApp?
    ce clip ajunge sa fie dat pe grupuri`,
  "pretextul-bun": `
    De ce nu trimit oamenii clipul meu drăguț?
    Ce motiv îl face pe om să scrie unui prieten vechi?
    Cum fac o reclamă la cadouri care să pornească ceva?
    Îmi e jenă să-i scriu cuiva după mult timp. E normal?
    Merge un clip de ziua cuiva?
    Vreau să-i scriu unei prietene cu care n-am mai vorbit de mult.
    Cum încep mesajul către un prieten cu care nu m-am mai auzit de ani?
    Ce scriu unui fost coleg de facultate după zece ani?
    vreau sa reiau legatura cu cineva si tot aman
    Vând tablouri cu poze vechi. Cum îi fac pe oameni să le trimită prietenilor?
    Am numărul ei, am timp, și tot nu-i dau mesaj. Ce mă blochează?
    E ziua unui prieten uitat. E o ocazie bună să-l caut?
    Felicitări cu text gata scris, ce amintire pun în ele?
    „M-am gândit la tine când am văzut asta” ajunge ca motiv?
    mi-e dor de prietenii din copilarie dar nu stiu cum sa sparg gheata
    Clip de Crăciun care să-i facă pe oameni să-și sune vechii prieteni`,
  "suspans-vazut": `
    Cum țin oamenii până la capătul clipului?
    E mai bun suspansul sau surpriza?
    De ce mă uit la un meci strâns până la final?
    Cum fac suspans fără să mint?
    Cum țin suspansul până la rezultat?
    Cum îi fac să aibă emoții și să vrea să vadă cum se termină?
    Cum țin oamenii cu sufletul la gură până la sfârșitul clipului?
    Filmez un concurs de gătit între vecini. Spun de la început cine a câștigat?
    sa fie batut la puncte pana la ultima runda sau rasturnare neasteptata
    Comentez jocuri video pe stream și lumea pleacă atunci când conduc prea clar.
    Provocarea mea: reușesc sau nu să repar barca până seara? Cum întrețin tensiunea?
    rasturnari de situatie, cat de multe sa pun
    La tenis îmi plac loviturile neașteptate, la fotbal finalul strâns. Există o explicație?
    Arăt și ce se întâmplă dacă pierd, înainte de proba finală?
    Documentar despre o cursă de sănii: cum mențin întrebarea „cine ajunge primul”?
    Mai are farmec un meci la care știi deja scorul?`,
  "dorul-de-altadata": `
    Merge nostalgia în reclame?
    Pun poze vechi ca să vând?
    Cum folosesc amintirile din copilărie într-o reclamă?
    Le place doar bătrânilor ce e de altădată?
    Obiecte vechi sau o scenă de familie?
    Funcționează dorul de casă într-un clip?
    Reclamă cu bunici și mâncare ca pe vremuri, prinde?
    Amintiri cu bunicii într-un clip, prinde la oameni?
    Fac dulceață după rețeta străbunicii. Filmez masa de duminică sau ceaunul ruginit?
    anii 90 in reclama, vinde?
    Pensiune la țară: arăt vara la bunici, cu copii în fân?
    Tinerii de 20 de ani rezonează cu vremurile pe care nu le-au prins?
    reclama cu Craciunul de demult, cu toata familia la masa
    Etichetă retro la sirop de soc sau o fotografie cu oameni de atunci?
    De ce cumpăr jucăria pe care o aveam când eram mic?
    Scriu despre serile de altădată sau le arăt într-o imagine?
    Magazin de costume populare: evoc hora satului ca să vând ii?`,
  "tu-al-tuturor": `
    Contează să scriu cu „tu” în reclamă?
    Mă adresez direct omului sau povestesc despre altul?
    E adevărat că „tu” vinde mai bine?
    Cât de des spun „tu” într-un clip?
    Ajută persoana a doua?
    Scriu „tu” sau „oamenii”?
    În text scriu „tu” sau „lumea”?
    De ce citatele care îmi plac sunt scrise la persoana a doua?
    „cand pierzi pe cineva, inveti sa taci”, de ce ma atinge o fraza ca asta?
    Într-o ceartă pe net, ajută să zic „când ești obosit, greșești” în loc de „oamenii greșesc”?
    Scriu o carte. Folosesc un „tu” general în pasajele de reflecție?
    Frazele subliniate în cărți au ceva în comun?
    vorbesc despre boala mea, zic „te trezesti noaptea” sau „ma trezesc noaptea”?
    În textul despre doliu, spun „mergi mai departe” ca pentru oricine sau dau numele femeii?
    Cum fac o idee generală să pară apropiată de cititor?
    E obositor un text care zice „tu” la fiecare rând?`,
  "personalitatea-ghicita": `
    Merită țintirea psihologică?
    Pot face reclame după personalitatea omului?
    Știe Facebook ce fel de om sunt?
    Scriu alt mesaj pentru introvertiți?
    Funcționează profilurile psihologice în reclame?
    Cui arăt reclama, după personalitate sau după interes?
    O firmă îmi vinde reclame potrivite pe caracterul fiecăruia.
    Pot face reclama după personalitatea clientului?
    Se poate afla din like-uri cum e omul la fire?
    scandalul ala cu datele de pe facebook si profilele psihologice, chiar a mers?
    Am un test de personalitate al clienților. Fac reclame separate pe tipuri?
    Extrovertiților le scriu altceva decât timizilor?
    Un consultant promite reclame după temperament, sangvin sau melancolic.
    E adevărat că ne manipulează după cum suntem în adâncul nostru?
    reclame dupa zodie sau fire, are rost?
    Aplicația zice că îmi citește caracterul din postări. O cred?
    Vând echipament de munte: vorbesc altfel cu cei curajoși și cu cei prudenți?`,
  "ai-pe-nevazute": `
    Merge o reclamă cu poză făcută cu AI?
    E mai bună poza făcută de mine sau cea făcută cu AI?
    De ce nu apasă nimeni pe reclama mea cu imagine AI?
    Cum fac să nu pară făcută cu AI poza?
    Se prind oamenii că poza din reclamă e AI?
    Culorile foarte tari ajută sau strică într-o poză de reclamă?
    Poza generată arată prea perfect. O las așa în reclamă?
    Cum fac o poză cu AI care să pară reală?
    Vreau o imagine făcută cu AI care să nu bată la ochi.
    Se cunoaște că poza e făcută cu AI. Pierd vânzări din asta?
    Am pus lumânările mele pe un fundal generat de calculator. Mai dau oamenii click?
    mana are sase degete in imaginea din reclama, conteaza?
    Fotografia mea reală e atât de lucioasă că lumea zice că e generată.
    Economisesc bani cu imagini artificiale la bannere sau chem un fotograf?
    Vizual creat de un program, rata de click e mai mică?
    pielea modelelor arata ca de plastic, se vede de la o posta
    Pun produsul adevărat pe o masă inventată de AI. E în regulă?
    Cum testez dacă o imagine generată trece drept autentică?
    Ce lumină și ce culori îi cer generatorului ca să iasă ceva firesc?
    O poză de produs generată cu AI merge în reclamă?`,
  "povestea-continua": `
    Oamenii apasă pe reclamă, dar nu cumpără. De ce?
    Ce pun la începutul paginii la care duce reclama?
    Trebuie ca pagina să semene cu reclama?
    Merge o reclamă cu povestea unui client?
    Unde trimit omul care a apăsat pe un clip cu o poveste?
    Pun povestea clientului pe pagină sau direct prețul?
    Reclama spune o întâmplare, iar pagina începe cu prețurile.
    Încep pagina cu aceeași poveste ca în reclamă?
    Reclama are clicuri bune, dar pagina nu vinde.
    În video apare un client care a scăpat de umezeală, iar linkul duce la lista de tarife.
    Reclama vorbește despre o familie, dar pagina de destinație e generală. O schimb?
    dau click multi, nu cumpara nimeni, se rupe firul undeva
    Duc lumea din reclamă pe prima pagină a site-ului sau pe una făcută special?
    Vând asigurări și am povestea unui păgubit. O repet și după ce apasă?
    landing page cu testimonial sau cu oferta?
    Clipul spune cum a învățat Ana germană la 50 de ani. Cu ce o întâmpin pe cea care intră pe site?
    Omul ajunge pe site și nu recunoaște nimic din ce a văzut în anunț.
    Aceeași eroină și în spot, și în pagina de comandă?`,
  "motivul-cerut": `
    Pot cere motivul la dezabonare?
    De ce nu mă dezabonez, deși vreau?
    E bine să întreb clientul de ce renunță?
    Cum aflu de ce se dezabonează oamenii?
    Trebuie să spun de ce returnez un produs?
    De ce rămân la abonamentul ăsta, deși nu-l folosesc?
    Fac obligatoriu câmpul „motivul” la renunțare?
    Pun abonatul să scrie de ce pleacă?
    ma intreaba de ce plec si mi-e jena sa zic ca nu-mi permit
    Vreau să schimb dentistul, dar mi-e rușine să-i explic.
    Pun întrebarea după ce omul a anulat sau înainte?
    La sală îmi cer în scris explicații ca să mă lase să plec. De ce fac asta?
    Le cer angajaților justificare dacă nu vor varianta implicită. Îi influențez?
    De ce rămân cu opțiunea bifată din start când trebuie să dau explicații?
    chestionar la plecarea din abonament, cu „sari peste” sau obligatoriu
    Părinții care nu vor manualul ales de școală trebuie să justifice. Mai refuză cineva?
    Vreau răspunsuri sincere despre plecare, nu să țin omul cu forța. Cum întreb?`,
  "modestia-marcii": `
    Să mă laud în reclamă?
    E bine să scriu „cei mai buni din oraș”?
    Cum spun că sunt bun fără să par lăudăros?
    Merge o reclamă modestă?
    Cum vorbește o marcă mică despre ea?
    De ce nu mă cred oamenii când spun că sunt nr. 1?
    Scriu că suntem lideri pe piață?
    Pot să mă laud că sunt cel mai bun din zonă?
    Scriu pe pagină că sunt cel mai bun electrician din oraș?
    Scriu „nr. 1 în România” pe ambalaj sau în reclamă?
    „Probabil cea mai bună plăcintă din cartier” sună mai simpatic?
    Scriu simplu „facem pâine bună de 12 ani” sau „liderul panificației”?
    concurenta urla ca e cea mai tare, eu sunt mai retinut, pierd?
    Prezentarea firmei mele e plină de superlative. Le tai?
    Am o marcă de lux. Să fiu smerit sau îngâmfat în anunț?
    Pe site recunosc că suntem doar trei oameni într-un garaj?
    Cabinetul de contabilitate să se declare „excepțional”?
    Mă enervează firmele care se umflă în pene. Și pe alții?
    tonul smerit vinde sau pare lipsa de incredere`,
  "raspuns-unde-nu-era-nimeni": `
    Merită un robot care răspunde clienților pe site?
    Pun un chat automat în magazin?
    Un asistent AI chiar vinde mai mult?
    Clienții îmi scriu noaptea și nu le răspunde nimeni. Ce fac?
    La ce mă ajută AI-ul în magazin, de fapt?
    Las AI-ul să scrie descrierile produselor?
    Merită să pun un chat pe site?
    Nu apuc să răspund la toate mesajele. Las un AI să răspundă?
    Pun un chatbot care să răspundă seara, când eu nu pot?
    Pierd comenzi noaptea fiindcă nu răspund. Mă ajută un chatbot?
    Merită un bot care răspunde duminica, când eu sunt liber?
    Sunt singur în service, cu mâinile pline de ulei, și ratez toate mesajele. Ce pun să răspundă în locul meu?
    robotul ala de pe site mai mult ma enerveaza, chiar aduce ceva?
    Angajez o fată la mesaje sau pun un asistent virtual?
    Rezervările la pensiune vin la miezul nopții. Răspuns automat sau las pe dimineață?
    Când trebuie să treacă discuția de la bot la un om adevărat?
    Ce întrebări frecvente trec în mesajul automat de pe WhatsApp?
    De unde încep cu inteligența artificială într-un magazin mic?
    am 300 de produse fara descriere, le completez cu ai?
    Eu răspund deja în cinci minute. Mai câștig ceva cu un chatbot?`,
  "robotul-mormait": `
    Se supără clienții dacă le răspunde un robot?
    Pierd clienți dacă spun că e robot?
    De ce urăsc oamenii roboții de pe site?
    Cum fac un chat automat care nu enervează?
    Să-i dau robotului un nume de om?
    Când trec clientul de la robot la un om?
    Robotul de la telefon alungă lumea?
    Sun la firmă și dau de „apăsați tasta 2”. Mai așteaptă cineva?
    Pun un chatbot la programări la cabinet. Fug pacienții?
    vreau sa vorbesc cu un om, nu cu o masinarie!!
    Răspunsurile automate de pe pagină scad comenzile?
    Anunț din primul rând că mesajele le dă un program?
    Reclamațiile le las pe seama asistentului virtual?
    Cum formulez salutul unui bot la service auto?
    Îl botez „Andreea” ca să creadă că e fată reală?
    Clienta a scris de trei ori „operator” și botul i-a dat iar meniul.`,
  "raspunsul-de-deasupra": `
    De ce mi-au scăzut vizitele din Google?
    Am aceleași afișări în Google și mai puține clicuri. De ce?
    Îmi fură AI-ul din Google clienții?
    Mai merită să scriu articole pe site?
    Ce fac dacă Google răspunde în locul meu?
    Mai dă cineva clic pe rezultatele din Google?
    Rezumatele AI strică și reclamele?
    Google pune un răspuns AI sus și nu mai intră nimeni pe site.
    Blogul de rețete și-a pierdut jumătate din cititori de când răspunde motorul de căutare singur.
    lumea citeste rezumatul de sus si gata
    Ce să pun pe pagină ca să aibă omul un motiv să intre, nu doar să citească rezumatul?
    Am un site despre grădinărit. Mai scriu ghiduri sau fac altceva?
    AI Overviews îmi taie traficul?
    Reclamele plătite mai prind clicuri când e un răspuns generat deasupra?
    sunt pe primul loc in cautari si nu mai intra nimeni
    Cum fac să apară numele cabinetului în rezumatul făcut de inteligența artificială?
    Oamenii caută direct în modul AI. Mai ajung la magazinul meu?`,
  "reducerea-luata-cu-mana": `
    Reducere aplicată singură sau cu cod?
    Las omul să apese ca să primească reducerea?
    Cât de complicat poate fi un cod?
    Îl pun să scrie codul sau îi scad automat reducerea?
    Cod scurt la plată sau reducere direct în preț?
    Dacă pun omul să scrie un cod la plată, îl încurc?
    De ce prinde mai bine reducerea pe care o ia omul cu mâna lui?
    Reducere cu cod sau preț tăiat din start?
    Voucher de scris la plată sau reducere pusă direct în coș?
    Pun un buton „Vreau cei 10%” sau îi scad direct?
    ce cuvant aleg pentru codul promotional
    Cuponul de decupat din pliant mai are sens?
    Le-am dat reducerea din oficiu și parcă nici n-au observat-o.
    Să-și facă omul cont ca să primească discountul?
    Bifezi căsuța și ai transport redus. E mai bine decât automat?
    cod din 14 litere si cifre, renunta lumea?
    Clientele mai în vârstă nu știu unde să introducă voucherul.
    La pizzerie: spui parola la casă și ai reducere. Prinde?`,
  "scumpirea-explicata": `
    Cum le spun clienților că scumpesc?
    Trebuie să măresc prețul. Ce le scriu?
    Ce motiv dau la scumpire?
    Cum scumpesc fără să pierd clienți?
    Spun că au crescut costurile?
    Anunț scumpirea dinainte sau tac?
    De luna viitoare cresc tarifele. Cum anunț clienții?
    Ce motiv dau când măresc prețul?
    Le zic clienților că am crescut prețurile?
    Cum anunț că se scumpește abonamentul?
    Făina și curentul s-au dus în sus, trebuie să pun pâinea la 9 lei. Ce afișez la ușă?
    majorare de tarif la contabilitate, ce mail trimit firmelor
    Dau vina pe facturi sau zic că toți din zonă cer la fel?
    Cu cât timp înainte îi avertizez pe elevi că ora de meditație va costa mai mult?
    Chiriașul meu va plăti mai mult din ianuarie. Cum îi explic?
    am pus 10 lei in plus la tuns si unii au strambat din nas
    Spun că scumpesc pentru că am investit în calitate?
    Ajustare de preț la mentenanță, cum formulez scrisoarea?
    Îmi pleacă abonații de la sală dacă ridic cotizația. Ce justificare îi ține?
    Cum cer mai mult decât acum fără să-mi plece lumea?
    Vreau să iau mai mulți bani pe aceeași muncă. Cum le spun celor vechi?`,
  "calitatea-taiata-pe-ascuns": `
    Materialul s-a scumpit. Îl fac mai slab sau măresc prețul?
    Micșorez porția sau scumpesc?
    Spun clienților că am schimbat rețeta?
    E mai bine să fac produsul mai mic?
    De ce s-au supărat clienții vechi pe produs?
    Pot schimba materialul fără să spun?
    Folosesc un material mai ieftin și țin prețul. Se supără clienții?
    Pun mai puțin în borcan sau schimb rețeta?
    Am micșorat porția la același preț. Le spun clienților?
    ciocolata nu mai are gustul de altadata, de ce ma enerveaza asa tare
    Făina bună s-a scumpit. Trec la una proastă sau pun un leu în plus la pâine?
    Brandul meu preferat face tricouri mai subțiri la același preț. Au dreptul să tacă?
    Clienții au observat că săpunul nu mai face spumă ca înainte. Ce le zic?
    Cum anunț că am înlocuit untul cu margarină?
    Shrinkflation sau ingrediente mai slabe, ce iartă lumea mai ușor?
    tai din ambalaj sau din piele la portofele, ca sa nu scumpesc?
    Mesele le făceam din stejar, acum din pal. Îi avertizez pe cei care recomandă?
    Se prind clienții că am pus piese mai ieftine la reparații?`,
  "mai-intreb-o-data": `
    Cum îi trec pe clienți la abonamentul anual?
    Să-l mai întreb o dată înainte de plată?
    Merge o fereastră cu ofertă înainte de comandă?
    De ce pierd comenzi când propun ceva în plus?
    Plan lunar sau anual, cum îl fac să treacă la cel anual?
    După ce a ales, îi mai propun o dată varianta mare?
    Cum îi fac să treacă de la plata lunară la cea anuală?
    Aplicația mă întreabă „sigur nu vrei planul pe 12 luni?”. De ce face asta?
    Bifează o lună la sală și îi arăt imediat oferta pe tot anul?
    pop-up cu garantie extinsa dupa ce a pus in cos, strica?
    Îi întind o a doua șansă să ia pachetul mare după ce l-a ales pe cel mic?
    Clienta s-a supărat că am insistat cu o variantă mai scumpă după ce hotărâse.
    Mut abonații la revista mea de pe plată lunară pe una pentru tot anul?
    ecran „ramai la alegerea ta sau schimbi”
    Pun o pagină în plus cu servicii între coș și casă?
    Curs plătit pe lună: cât de tare insist pentru un an întreg?`,
  "o-parte-din-bani-fara-retur": `
    Îi las clientului produsul și îi dau o parte din bani?
    Returul mă costă mai mult decât produsul. Ce fac?
    Ce fac cu retururile la produse ieftine?
    Cât la sută îi dau înapoi dacă păstrează produsul?
    Merită să accept retur fără trimis înapoi?
    Cum scad costul retururilor?
    Păstrează produsul și primește jumătate din bani, e o idee bună?
    Îl las să păstreze haina și îi întorc o parte din bani?
    Clientul vrea să returneze un lucru ieftin. Îl las să-l păstreze și îi dau o parte din bani?
    O cană de 20 de lei ciobită ușor. Cer s-o trimită sau îi dau jumătate din sumă?
    clienta zice ca e larga bluza, ii propun 30% inapoi si o tine
    Rambursare parțială fără să mai plimb coletul, ies în câștig?
    Se învață oamenii să ceară bani dacă îi las cu marfa?
    Curierul la întoarcere mă costă 25, obiectul face 30.
    Marile platforme îți zic să păstrezi produsul. De ce fac asta?
    pot sa-i las si marfa si sa-i dau si ceva bani?
    De când ofer compensație fără expediere, au crescut cererile.
    La ce produse se merită să nu mai cer înapoi coletul?
    Transportul la retur costă mai mult decât lucrul. Îl las clientului?`,
  "deviza-memorabila": `
    Vreau o frază scurtă sub siglă pe care clienții s-o recunoască și mai târziu. Pun și numele firmei în ea?
    Cum fac un slogan bun?
    slogan scurt si simplu sau ceva mai ciudat?
    Lumii îi place reclama mea, dar nu știe a cui e. Ce schimb la fraza de final?
    Fraza cu care închei fiecare clip să conțină numele canalului?
    e mai bine un motto cu cuvinte de zi cu zi sau unul mai poetic?
    Ce scriu pe dubă sub numele firmei de instalații, ca omul să ne țină minte când îi curge țeava?
    am spot la radio local 20 de secunde, cum inchei ca sa ramana lumea cu numele nostru in cap
    Toți zic că sloganul nostru e drăguț, dar peste o săptămână nimeni nu-l mai poate repeta.
    Refolosesc pe firma de la stradă textul din reclama de pe Facebook sau scriu altul?
    Slogan ușor de reținut pentru frizerie
    sloganul sa fie placut sau sa fie tinut minte?
    Avem o pensiune și ne trebuie o vorbă care să rămână în mintea turiștilor. Folosim cuvinte generale, gen „liniște și confort”, sau ceva concret, care se vede?
    De ce uită oamenii sloganul meu, deși e scris simplu și clar?
    e bine sa repet numele brutariei in slogan sau ajunge logo-ul
    Agenția mi-a dat două propuneri: una banală, care îmi place, și una cu un cuvânt mai neobișnuit. Pe care o pun pe tricouri și pe mașină?
    Suntem un ONG mic și căutăm un îndemn pentru bannere, pe care lumea să-l mai știe și după eveniment.
    Vreau clicuri pe reclamă acum, nu faimă. Cât de simplu scriu fraza principală?`,
  "grafie-stalcita": `
    Domeniul cu numele corect e luat. Pot să schimb o literă, să pun k în loc de c, ca să-l iau pe cel liber?
    Scriu numele brandului cu greșeală, ca să fie mai cool?
    e ok sa scriu numele magazinului cu y si z?
    Mărcile mari își scriu numele fără vocale. Să fac și eu la fel la început?
    Clienții cred că am greșit la firmă, dar așa am vrut. Ce le spun?
    nume de brand scris aiurea, ajuta sau strica?
    Vreau să-i zic cafenelei „Kafea”, cu K. Dă bine sau pare șmecherie?
    adresa de site e ocupata, mai bine schimb ortografia sau mai adaug un cuvant?
    Dublez o literă în numele firmei ca să fie unic. Mă ajută?
    Mi-am botezat salonul cu „sh” în loc de „ș” și unii mă iau peste picior.
    nume cu litere inlocuite, pare neserios?
    Numele nostru e scris ciudat fiindcă așa îl scria străbunica. Merită să povestesc asta pe site?
    fiica mea zice ca numele scris ca pe messenger atrage tinerii, are dreptate?
    Scriu corect, ca în dicționar, sau modific puțin cuvântul ca să-l pot înregistra ca marcă?
    Fac un festival de muzică și vreau un nume scris jucăuș, cu litere schimbate. La evenimente merge?
    Clienții mă caută pe internet și nu mă găsesc, pentru că numele se aude normal, dar se scrie altfel.
    Am scos vocalele din numele brandului de haine și parcă oamenii se uită suspicios la el. E de la nume?
    canalul meu are numele scris cu cifre in loc de litere, gen 3 in loc de e, il las asa?`,
  "denumire-graitoare": `
    Deschid un magazin de lumânări și nu știu dacă îi pun un nume care spune ce vând sau unul inventat. Ce aleg?
    ce nume pun la firma, sa se inteleaga din el cu ce ma ocup?
    Dacă numele spune doar „pâine” și peste un an vând și cafea, mă încurc?
    Sigla să arate produsul sau să fie doar ceva abstract?
    Un nume inventat e o idee bună pentru un produs nou?
    cum botez o serie de clipuri ca sa priceapa lumea despre ce e
    Vreau să-i zic firmei „Curățenie Rapidă”. Dacă apoi vreau să laud că folosim soluții naturale, mai prinde?
    nume descriptiv sau nume de fantezie pentru un atelier de tamplarie?
    Trec oamenii pe lângă magazin și nu-și dau seama ce se vinde înăuntru. E numele de vină?
    Am început cu mierea, acum fac și săpunuri, dar pe etichetă scrie numele cu albine. Îl schimb?
    ce desenez in logo la o firma noua de instalatii, o teava sau doar initialele?
    Fac deratizare. Pun un șobolan în siglă sau o casă curată?
    Să treacă în numele cremei la ce ajută?
    Canalul meu are un nume care nu spune nimic despre subiect. Pierd privitori noi din cauza asta?
    Numele produsului promite că ține mult, dar eu vreau să spun și că e ieftin. De ce rețin toți doar prima parte?
    sa pun in denumirea firmei si serviciul, gen dentist sau contabilitate, ori las doar numele simplu
    Cum aleg un nume care să nu mă limiteze când o să adaug și alte produse?
    Ce rând scurt pun sub nume, ca să se vadă cu ce ne ocupăm?
    Ce nume îi pun unui restaurant nou?
    Cum îi zic cafenelei pe care o deschid?
    Caut un nume pentru cofetărie. După ce mă iau?
    Cum botez cofetăria pe care o deschid?
    Cum aleg numele la un local nou?
    Deschid un local și nu știu ce nume să-i pun.`,
  "pronuntie-lesnicioasa": `
    Toată lumea se bâlbâie când îmi citește numele magazinului și mă întreabă cum se zice. Contează sau exagerez?
    Nume scurt sau lung?
    cum aleg un nume de cont ca sa aiba lumea incredere sa cumpere de la mine
    Am trei variante de nume pentru firmă. Cum aflu repede care e mai bună?
    Merge un nume franțuzesc pe care clienții nu știu să-l spună?
    cum verific daca un nume de brand e bun inainte sa-l inregistrez
    La telefon trebuie să spun numele firmei pe litere de trei ori. Pierd clienți din cauza asta?
    nume greu de spus la firma, il schimb?
    Contul meu de vânzări e format din prenume, trei cifre și câteva litere. Arată a țeapă?
    Pun numele din două cuvinte sau îl scurtez la unul singur, de patru litere?
    Am un nume de familie polonez, plin de consoane, și e trecut pe cabinet. Cum îi ajut pe pacienți să-l rostească?
    clientii ma recomanda altora dar pocesc numele salonului, ce fac
    De ce am mai multă încredere într-un vânzător online cu numele simplu decât în altul cu unul încâlcit?
    Vreau un nume englezesc pentru pensiune, dar bunicile din sat nu-l pot zice.
    cate silabe sa aiba numele unui magazin online ca sa para serios?
    Numele trupei noastre de nuntă e lung și nașii îl uită sau îl spun greșit. Îl prescurtăm?
    Cum testez cu prietenii dacă numele ales se spune ușor?
    Spun la începutul clipului cum se citește numele meu sau pare că fac pe deșteptul?`,
  "ingredient-impronuntabil": `
    O clientă mi-a scris că nu cumpără crema fiindcă are pe etichetă un cuvânt pe care nu-l poate citi. Ce îi răspund?
    E rău un ingredient cu nume chimic?
    Am văzut un clip în care cineva citește E-uri și sperie lumea. Are vreo bază?
    Cum explic un conservant fără să fugă clientul?
    daca suna a chimie, lumea crede ca e toxic?
    Îmi fac reclamă cu „fără ingrediente pe care nu le poți citi”. E cinstit?
    Pe borcanul meu de zacuscă apare acid citric și mă întreabă lumea ce otravă e aia.
    e adevarat ca daca nu poti citi ce scrie pe eticheta nu trebuie sa mananci?
    Fac săpunuri și sunt obligat să trec denumirile latinești pe ambalaj. Se sperie cumpărătorii de ele?
    Ascund denumirea complicată a aditivului sau o explic pe înțelesul tuturor?
    Mama aruncă tot ce are pe listă cuvinte lungi și ciudate. Are dreptate să se teamă?
    cum scriu lista de ingrediente la prajituri ca sa nu para plina de chimicale
    Vreau să fac un clip în care citesc eticheta unui iaurt cuvânt cu cuvânt. Cum evit să bag frica în oameni?
    Vopseaua de păr are în compoziție niște denumiri kilometrice și o clientă a refuzat-o. Cum o liniștesc?
    Denumirea grea înseamnă că e nociv?
    mi-au comentat la produs ca are e-uri cu nume dubioase, ce scriu inapoi
    Regula aia cu „să poată citi și un copil ce scrie pe pachet” e dovedită sau e doar o vorbă?
    Părinții mă întreabă la farmacie de ce siropul are atâtea substanțe pe care nu le pot rosti.`,
  "vocale-sugestive": `
    Vreau un cuvânt inventat pentru un produs mic și rapid. Contează ce litere pun în el?
    Ce litere sună bine într-un nume de brand?
    am un nume inventat, cum stiu daca suna bine si in romana
    Cum aleg numele unui personaj ca să pară blând?
    numele inventat suna dur sau moale, conteaza la vanzare?
    Cum știu ce le trece oamenilor prin cap când aud un cuvânt nou, fără înțeles?
    Sunetele ascuțite, ca i și e, duc cu gândul la ceva mic?
    caut nume pentru o ciocolata densa si amaruie, sa aiba o si u in el?
    Am inventat două nume pentru o bicicletă ușoară, „Tili” și „Dubo”. Care se potrivește?
    E adevărat că oamenii leagă anumite sunete de forme rotunde sau colțuroase?
    cum sa sune numele unui monstru din povestea mea pentru copii ca sa para greoi
    Am citit că vocalele din numele unui brand influențează cumpărătorul. Se aplică și la noi, în România?
    Îmi place cum sună cuvântul inventat, dar un prieten zice că seamănă cu o vorbă urâtă. Cât contează?
    nume care suna rotund pentru o perna, exista asa ceva?
    Un consultant îmi cere bani ca să aleagă numele după „energia literelor”. E ceva real acolo?
    K și T sună mai tăios decât M și L?
    Vreau ca numele mascotei să pară drăgălaș doar din sunet, fără să însemne nimic.
    Cum botez un sortiment de înghețată foarte cremoasă cu un cuvânt care nu există?`,
  "cifra-de-model": `
    Am trei variante ale aceluiași aparat și vreau să le deosebesc prin numere. Cum le numerotez ca să înțeleagă omul care e mai bun?
    Pun cifre în numele produsului?
    Vreau să numesc pachetele 100, 200 și 300. E bine sau îi încurc pe oameni?
    De ce mi se pare mai bun un telefon doar fiindcă are număr mai mare?
    Un concurent a pus un număr mai mare la un produs mai slab. Păcălește lumea?
    seria x100 sau x200, care se vinde mai bine
    Vând pompe de apă și clienții o cer mereu pe cea cu cifra mai mare, deși nu le trebuie.
    versiunea 2 sau versiunea 5, cum e mai bine sa-i zic produsului nou?
    Trec wații în denumirea becului sau îi pun un nume frumos?
    De ce aleg oamenii drujba 500 în loc de drujba 300, fără să întrebe ce înseamnă?
    fac boxe artizanale in trei marimi, le zic 1 2 3 sau 10 20 30
    Clientul a crezut că aparatul 900 e mai puternic decât 700, dar era invers. Cum evit confuzia asta?
    Abonamentele de la sală să se cheme după numărul de ședințe sau Basic și Premium?
    Numărul din denumire trebuie să însemne ceva anume?
    Am luat aspiratorul cu număr mare și e mai slab decât cel vechi. Cum de m-am lăsat dus?
    ce numar pun la un model nou ca sa se vada ca e mai bun decat ala vechi
    Repar laptopuri și mulți judecă procesorul doar după cifra din coadă. Cum le explic diferența?
    Pe pagina unde compar generatoarele, numele cu cifre mari îi trage pe toți spre cel scump. Ce scriu sub cel mic?`,
  eponimie: `
    Sunt cofetar și vreau să-mi deschid laboratorul. Îi pun numele meu sau un nume de firmă, dacă poate îl vând peste zece ani?
    Îmi pun numele pe firmă?
    e bine sa botez magazinul dupa mine?
    Scriu pe firmă doar numele de familie sau și ce fac, gen „Cofetăria Popescu”?
    Firmă de familie: păstrăm numele de familie sau luăm altul?
    Să aleg un nume care începe cu A, ca să fiu primul în listă?
    Sunt avocată la început de drum. Cabinetul să poarte numele meu sau ceva neutru?
    firma cu numele proprietarului inspira mai multa incredere?
    Atelierul auto se cheamă după tata, iar acum îl preiau eu. Păstrez numele lui?
    Mi-e teamă că, dacă pun numele meu pe ușă și iese prost, mă fac de râs în tot orașul.
    canal de youtube cu numele meu sau cu un nume inventat?
    Dacă firma mă are pe mine în nume, mai pot angaja oameni sau toți o să mă vrea doar pe mine?
    Merg mai bine afacerile botezate după patron?
    Doi asociați, două nume de familie. Le punem pe amândouă la firmă?
    sunt fotograf de nunta, semnez cu prenume si nume sau imi fac brand separat
    Prenumele meu în numele cofetăriei, gen „Dulciurile Mariei”, e prea personal?
    Vreau s-o las copiilor sau s-o dau altcuiva mai târziu. Mă încurcă dacă scrie „Ionescu” pe ea?
    Am nume neutru la salon și clientele nu știu cine e în spate. Cum le arăt fața mea fără să schimb firma?`,
  "rima-si-adevarul": `
    Mi-au propus un text de reclamă în versuri, ca pe vremuri. Mai prinde așa ceva sau pare ieftin?
    de ce proverbele care suna bine par mai adevarate
    „Marțea merelor” sună mai bine decât „oferta de marți”? Ajută la vânzări?
    Cum fac o ofertă să sune bine fără să scad prețul?
    Un vânzător mi-a spus ceva în rimă și l-am crezut. De ce?
    final de clip cu rima, e ok sau e penibil?
    Am găsit o rimă pentru punga de pâine. O tipăresc sau las fraza obișnuită?
    slogan cu rima, da sau nu?
    Soacra are câte o zicală pentru orice și parcă îmi vine s-o cred doar pentru că se potrivesc cuvintele.
    Cum fac un sfat de sănătate să sune convingător fără să mint?
    fraza care suna ca o poezie e mai credibila decat una normala?
    Lucrez la un ONG de mediu și vreau un îndemn care rimează pentru copii. Ajută la ceva?
    Rima din reclama concurenței îi convinge pe oameni chiar dacă n-au nicio dovadă?
    Zilele de promoție să aibă nume care încep cu aceeași literă, gen „Vinerea Vinului”?
    imi iese rima cam fortata in text, o las asa
    De ce mă conving mai repede vorbele din bătrâni decât explicațiile doctorului?
    Ca profesoară, le dau elevilor regulile în versuri. Le iau mai în serios așa?
    Colegul zice că versurile pe afiș sunt de prost gust. Eu cred că îi fac pe clienți să ne creadă mai ușor.`,
  "recunostinta-comerciala": `
    Comanda a ajuns cu două zile mai târziu. Ce îi scriu clientului, îmi cer iertare sau îi zic că apreciez că a așteptat?
    Ce spun când e coadă la casă?
    cum raspund unui client care a asteptat prea mult
    Trebuie să anunț din timp că livrarea o să întârzie. Cum formulez?
    Am întârziat cu partea a doua a clipului. Ce le zic celor care m-au întrebat?
    I-am stricat omului comanda de nuntă. E destul să-i mulțumesc pentru înțelegere?
    clientul e nervos ca am intarziat, ce ii zic prima data?
    Pacienta a stat douăzeci de minute peste ora programată. Ce îi zic când o chem în cabinet?
    scuze sau multumesc pentru rabdare?
    Mașina clientului e gata abia mâine, nu azi. Ce mesaj îi trimit?
    Mă scuz de zece ori pe zi pentru fiecare mică întârziere și parcă îi enervez mai tare.
    curierul a intarziat o zi, ce scriu in mail catre cumparator
    Cum formulez politicos la restaurant când mâncarea iese greu din bucătărie?
    I-am montat prost chiuveta și i-am inundat baia. Încep cu „îmi pare rău” sau cu altceva?
    Am răspuns la mesaj abia după trei zile. Cum încep?
    am ajuns tarziu la o intalnire cu un client, imi cer scuze sau ii multumesc ca a asteptat
    Chelnerița mea zice „scuzați” la fiecare masă. Există o vorbă mai bună?
    Merge „vă mulțumim că ați avut răbdare” și când greșeala e gravă?
    Predau pozele de la nuntă cu o săptămână mai târziu. Ce le scriu mirilor ca să nu rămână supărați?`,
  "ezitare-sonora": `
    Când vorbesc la cameră zic „ăă” la fiecare propoziție. Le tai pe toate la montaj sau las câteva?
    Cum scap de „ăă”?
    ma balbai in clipuri, pierd credibilitate?
    La montaj scot „ăă”-ul și rămâne o gaură de liniște. O las sau o tai și pe ea?
    La prezentare mă opresc des ca să-mi caut cuvintele. Ce crede lumea despre mine?
    cate ezitari sunt prea multe intr-un minut de vorbit
    Mă ascult în podcast și aud numai „ăăă” și „îîî”. Par nepregătit?
    taceri sau „aaa” cand imi caut vorbele, care e mai rau?
    Profesorul nostru zice „ăă” după fiecare cuvânt și nu-l mai iau în serios. E doar la mine așa?
    Am interviu de angajare și, când am emoții, umplu pauzele cu tot felul de sunete.
    sa curat vorbirea invitatului din documentar de toate balbele?
    Cum vorbesc cursiv când filmez, fără să mă poticnesc?
    O pauză înainte să spun prețul ajută omul să-l rețină?
    Montajul fără nicio ezitare sună robotic. Câte las?
    sun clienti la rece si ma mai incurc in vorbe, asta ii face sa refuze?
    Fiul meu are de susținut lucrarea și face „ăm” la fiecare idee. Cum îl ajut să exerseze?
    Predau online și cursanții mi-au scris că ezit prea mult când explic.
    ticuri verbale la camera, le observa lumea?`,
  "accentul-vorbitorului": `
    Sunt din Republica Moldova și vreau să fac clipuri pentru România. Mă ia lumea mai puțin în serios din cauza felului în care vorbesc?
    Îmi ascund accentul în clipuri?
    vorbesc cu accent, sa pun o voce facuta de ai in locul meu?
    Cred oamenii mai puțin un străin?
    O clientă din altă țară mi-a filmat o părere despre produs, cu accent. O pun pe pagină?
    am accent strain si vand online, cum fac sa am incredere de la clienti
    Soțul meu e italian și vrea să prezinte el produsele în filmări. Îl cred românii?
    am accent moldovenesc si mi-e rusine sa vorbesc in clipuri
    Vorbesc engleza cu accent românesc. Fac clipuri pentru străini sau plătesc pe altcineva să citească?
    Angajez la recepție o fată din Ucraina care vorbește bine româna, dar i se simte accentul?
    accentul ardelenesc strica la o reclama?
    Predau franceza, dar nu sunt nativă. Par mai puțin pricepută când mă aud elevii?
    Se vede în comentarii că unii râd de cum pronunț. Pun subtitrare sau mă las?
    Voce de actor sau vocea mea cu accent unguresc?
    m-am intors dupa 20 de ani in spania si vorbesc stricat romaneste, mai pot sa vand la telefon
    În documentar, martorul principal vorbește românește cu accent puternic. Îl dublez?
    Cum arăt că mă pricep dacă oamenii aud din prima că nu sunt de aici?
    Colegul străin spune lucruri corecte la ședință și parcă nu-l ascultă nimeni.`,
  "litere-caligrafiate": `
    Fac gemuri acasă și vreau etichete noi. Pun un scris care pare de mână sau unul drept, de tipar?
    Ce font pun pe ambalaj?
    font de mana sau font normal pe eticheta?
    Vând scule și un designer mi-a propus litere caligrafice. E o idee bună?
    Cum fac ambalajul să pară făcut de un om, nu de o fabrică?
    Într-o reclamă la mâncare făcută de mine, ajută scrisul care pare de mână?
    Scriu etichetele de la dulceață cu stiloul sau le tipăresc simplu?
    font cursiv pe cutia de bomboane, vinde mai bine?
    Fac lumânări parfumate și caut un scris potrivit pentru cutiuță, ceva cald.
    Pe un detergent merge scrisul acela înflorit, ca de caiet?
    meniu scris de mana cu creta sau printat, pentru o cofetarie
    Firma de contabilitate are sigla cu litere de mână și parcă nu inspiră seriozitate.
    Vreau ca mierea mea să pară de casă doar din felul în care arată scrisul de pe borcan.
    Ingredientele le pun tot cu litere caligrafice, ca numele, sau cu altele?
    vand suplimente si creme de durere, ce fel de scris pun pe flacon ca sa inspire incredere?
    Toate borcanele de la târg au același scris de mână. Mai ies în evidență dacă fac și eu la fel?
    Pungile de cadou cu text care pare scris cu pensula chiar atrag cumpărătorii?
    Ce tip de litere pun pe cutia unei truse de șurubelnițe?`,
  "verzale-lungi": `
    Pe reclama mea tot titlul e cu litere mari, ca să se vadă. Se citește mai bine așa sau mai prost?
    caps lock in reclama, ajuta sau enerveaza?
    Ce cuvânt scot în evidență pe coperta clipului?
    Prietenul meu zice să scriu totul mare pe afiș. Are dreptate?
    Am voie să scriu un cuvânt cu litere mari într-o reclamă pe Google?
    text mare pe tot ecranul, il mai citeste cineva?
    Bannerul de la șosea are o frază de zece cuvinte, toate cu majuscule. O apucă cineva din mers?
    scriu titlul cu litere mici sau cu majuscule?
    Vreau să sară în ochi că montajul e gratuit. Scriu mare doar partea asta?
    Titlurile clipurilor mele sunt toate cu litere de tipar și cineva mi-a zis că parcă țip.
    majuscule pe pliant, cat de mult e prea mult
    Anunțul de angajare e scris tot cu litere mari. Oamenii îl sar pentru că obosesc citindu-l?
    Cum fac să se vadă din prima avantajul în titlul reclamei?
    Pe ușa salonului am scris programul și ofertele numai cu majuscule și tot mă întreabă lumea ce scrie acolo.
    la titlu scurt de doua cuvinte e ok tot cu litere mari?
    Graficianul a pus tot titlul în majuscule și au dispărut virgulițele de la ș și ț. Las așa?
    Scot în evidență prețul sau cuvântul „fără” într-un titlu lung de afiș?
    Subiectul de e-mail scris numai cu majuscule se citește mai greu?`,
  "intaietatea-meniului": `
    Am un restaurant mic și refac meniul: ce fel de mâncare scriu primul la fiecare categorie ca să se ceară mai des?
    ce pun primul in meniu?
    Contează ordinea în lista de prețuri?
    De ce nu se comandă un fel bun care stă pe la mijlocul listei?
    In ce ordine asez produsele pe ecranul de comanda?
    Dacă mut un produs la coada listei, se vinde mai puțin?
    Dacă urc toată categoria de salate prima pe ecran, se vând mai multe salate?
    Pe care dintre cele trei pachete de fotografie de nuntă îl trec în capul listei?
    am o cafenea si vreau sa vand mai multa limonada, o mut sus pe tabla cu bauturi?
    Am schimbat locul unei plăcinte din coada listei în vârf și parcă se cere mai des. E întâmplare sau chiar poziția contează?
    Produsul vedetă: la început sau la sfârșit?
    La salon am 20 de servicii pe listă, iar tratamentul pe care îl recomand eu e îngropat undeva pe la jumătate. Îl urc?
    ordinea bauturilor in meniu
    Las sortimentele în ordine alfabetică sau le așez după ce vreau eu să vând?
    trimit oferta de torturi pe whatsapp, cu care incep lista?
    Dacă trec mâncărurile de post înaintea celor cu carne, o să comande lumea mai mult de post?
    Fac un clip cu cinci creme și nu știu pe care s-o arăt prima, ca să se vândă tocmai ea.
    Clienții aleg mereu ce scrie pe primele rânduri din meniu și restul parcă nici nu există.
    Pe site, în pagina de categorie, ce articol afișez pe prima poziție și ce las mai jos?`,
  "eticheta-savuroasa": `
    Am un sortiment de zacuscă făcută pe jar și pe etichetă scrie doar „Zacuscă premium”. Cum îl botez ca să-l ia lumea de pe raft?
    scriu pe borcan ca e sanatos sau ca e bun la gust?
    Fac prăjituri și nu știu ce nume să le pun ca să sune apetisant.
    Merge mai bine „delicios” sau să spun ce se simte când muști?
    ce nume pun la o supa ca s-o comande mai multi
    Vând salate și nimeni nu le vrea. Ajută dacă le schimb denumirea?
    Cum numesc felurile din meniu ca să facă poftă, nu să sune a dietă?
    Scriu „sănătos” pe etichetă sau scriu ce gust are?
    Vând mâncare sănătoasă și lumea fuge când aude că e fără zahăr. Cum o descriu?
    Ajută să scriu cum e gătit felul de mâncare?
    Ce scriu sub poza cu mancarea?
    De ce nu ia nimeni garnitura de legume?
    Cum numesc felurile din meniu?
    Ce nume pun la feluri în meniu?
    La cantina școlii rămâne broccoli în tăvi. Dacă îi zic altfel pe afiș, îl iau copiii?
    cum descriu o ciorba de linte sa para gustoasa
    Trec pe tablă „dovlecei la grătar cu usturoi” sau simplu „dovlecei”?
    Am pus „bio, bogat în fibre, fără grăsimi” pe pâinea mea și stă pe raft. Greșesc cuvintele?
    Ce adjective folosesc pentru o mâncare?
    fac meniu vegetarian la pensiune si turistii il ocolesc, cum il prezint sa le lase gura apa
    „Bogat în vitamine” sau „crocant și dulceag” pentru punga de chipsuri din sfeclă?
    Vând dulceață de casă și vreau să scriu ceva pe borcan care să trezească pofta, nu doar „dulceață de vișine”.
    cuvinte care fac pofta de mancare
    Filmez rețete cu legume. În titlu zic că e o rețetă ușoară și slabă sau povestesc aroma și cum trosnește crusta?
    Zic „meniu light” sau e mai bine să povestesc ingredientele și rumeneala?
    Catering pentru birouri: pachetele pe care scrie „fit” se întorc necomandate, deși mâncarea e foarte bună.`,
  "laborator-retras": `
    E adevărat că dacă merg flămând la cumpărături cheltui mai mult?
    am citit ca din farfurii mari mananci mai mult, e dovedit?
    Cine e Brian Wansink și de ce i-au fost retrase articolele?
    Vreau să folosesc într-un clip un studiu de la Cornell despre mâncare. Pot avea încredere în el?
    Morcovii cu nume haios chiar îi fac pe copii să mănânce legume?
    ce fac daca am postat un studiu care s-a dovedit fals?
    Cum verific dacă un studiu a fost retras înainte să-l pomenesc într-o postare?
    Să mănânc ceva înainte să plec la supermarket, ca să nu umplu căruciorul, sau e doar o vorbă?
    farfurie mica ca sa slabesti, chiar functioneaza?
    Nutriționista mi-a zis să iau boluri mai mici. Are vreo dovadă serioasă în spate sau e un mit?
    ce inseamna retracted la un articol stiintific
    Am pus pe blog o cifră despre cât mănâncă oamenii și un cititor îmi scrie că cercetarea a fost anulată. O șterg sau pun o corectură?
    Vreau să fac un episod despre cercetări faimoase despre mâncare care s-au dovedit șubrede. De unde pornesc?
    Dacă un studiu e retras, înseamnă că sfatul e fals?
    le spun copiilor ca morcovii le dau puteri de supererou, are vreo baza stiintifica?
    Predau biologia și în manualul vechi scrie de experimentul cu castroanele de supă. Îl mai dau ca exemplu elevilor?
    studii despre alimentatie, care mai sunt valabile?
    Găsesc peste tot aceeași statistică despre porții și ambalaje, dar nimeni nu dă sursa. Mi-e teamă să n-o iau de la un cercetător compromis.`,
  "pragul-livrarii": `
    De la ce sumă ar trebui să ofer transport gratuit în magazinul meu online ca să nu ies în pierdere?
    Ce prag pun pentru curier gratuit?
    Transport gratuit la toată lumea sau doar peste o sumă?
    Dacă nu mai iau bani pe transport, cumpără lumea mai mult?
    Cresc retururile când plătesc eu curierul?
    cum fac clientii sa mai puna ceva in cos?
    De la câți lei în sus le dau curierul pe gratis?
    vand bijuterii handmade, coletul ma costa 20 lei, il suport eu sau il pune clientul?
    Toți mă întreabă dacă transportul e inclus și renunță când aud că mai au de plătit curierul.
    Livrare 0 lei fără condiții sau cu comandă minimă?
    Am pus transport gratuit la tot și la sfârșitul lunii am avut mai multe colete, dar mai puțini bani.
    comanda minima pentru livrare gratis cat sa fie
    Fac livrări de prăjituri prin oraș. Pun o sumă de la care nu mai cer bani de drum?
    Coșul mediu e de 130 de lei. Pragul pentru transport îl pun la 150 sau la 200?
    ajuta mesajul mai adauga 30 lei si nu mai platesti transportul?
    Cum socotesc dacă îmi permit să ofer livrarea din buzunarul meu?
    Unii comandă trei perechi de pantofi ca să treacă de suma pentru transport gratis și apoi trimit două înapoi. Cum mă apăr?
    Scriu în reclamă doar „livrare gratuită” sau spun și de la ce sumă?`,
  "obol-atasat": `
    Vreau să dau 5 lei din fiecare produs la un adăpost de animale. Mă ajută și la vânzări sau doar mă costă?
    Donez o parte din încasări. Cum scriu asta în reclamă?
    Cumpără oamenii mai mult dacă știu că o parte merge la caritate?
    Pot face și reducere mare, și donație în aceeași ofertă?
    Trebuie să aleg o cauză care se potrivește cu ce vând?
    Cum arăt că banii chiar au ajuns la spital?
    campanie caritabila de sarbatori la magazin, ce sa scriu
    Suntem un ONG și o brutărie vrea să ne dea un leu din fiecare pâine vândută. Îi aduce și ei clienți în plus?
    dau un procent din vanzari la copii bolnavi, scriu pe produs sau e lauda?
    Vând lumânări și vreau să dau din fiecare câte 3 lei la un azil. O să se vândă mai bine?
    Reducere de 50% sau preț întreg cu o parte pentru o cauză bună?
    Fac un concert caritabil. Oamenii iau mai multe bilete dacă știu că banii ajung la școala din sat?
    produs cu donatie inclusa
    De Paște vreau ca din fiecare cozonac o sumă mică să ajungă la o familie nevoiașă. Unde trec asta, pe cutie sau lângă preț?
    Am ajutat o asociație cu bani din vânzări, dar niciun client n-a observat. Ce am făcut greșit?
    aleg cainii fara stapan sau plantarea de copaci, conteaza pentru cumparatori?
    Cât la sută din preț să donez ca să merite și pentru mine?
    Mi-e teamă că lumea o să creadă că mă folosesc de caritate ca să vând. Cum dovedesc unde se duc banii?
    Licitez niște tablouri pe internet și jumătate din bani merg la spitalul de copii. Se dă mai mult pe ele așa?`,
  "sirul-descurajant": `
    La ora de vârf se face rând până la ușă și unii pleacă fără să cumpere. Ce pot face fără să mai angajez?
    E bine să se vadă coadă la magazin?
    pleaca lumea cand vede coada
    Fac un singur rând lung sau două mai scurte?
    De la câți oameni la casă încep să pierd vânzări?
    cum fac sa nu mai plece cel care sta ultimul la rand?
    Sâmbăta la covrigărie stau douăzeci de oameni pe trotuar și mulți dau din mână și se duc mai încolo.
    Deschid a doua casă sau las toată lumea la una singură?
    bonuri de ordine la un magazin mic, merita?
    Am pus încă un om la servit, dar cei care intră tot se sperie de câtă lume e în față. De ce nu observă că merge repede?
    coada mare la food truck
    La târg am mereu îmbulzeală la tarabă. Mă ajută, că par căutat, sau îmi gonește cumpărătorii?
    cat de lung poate fi randul pana se enerveaza oamenii si pleaca
    Sunt eu cu soția la tejghea, vindem brânză, și la prânz se adună lumea. Cum îi țin pe ultimii veniți?
    Dau numere și îi las să se plimbe printre rafturi sau îi țin aliniați la rând?
    Filmez coada din fața gelateriei și o pun pe TikTok? Mi-e că sperii lumea în loc s-o atrag.
    Scriem pe site „avem foarte multe comenzi, vă rugăm răbdare” și parcă de atunci comandă mai puțini. Avem vreo legătură?
    Oamenii se mută de la un ghișeu la altul și se ceartă. Se liniștesc dacă le arăt cât de repede se avansează?`,
  "asteptare-anuntata": `
    Îi spun omului că durează zece minute sau zic mai puțin ca să nu plece?
    cat sa zic ca dureaza?
    Mai bine promit mai mult timp și termin mai repede?
    Ce scriu pe site la termenul de livrare ca să nu renunțe lumea la comandă?
    Ajută să-i arăt cât mai are de așteptat?
    Clienții renunță când le spun cât durează. Să nu le mai spun?
    Livrez pizza și clientul mă întreabă la telefon în cât timp ajunge. Zic 40 de minute sau adaug ceva de rezervă?
    Mașina e gata pe la 5, dar poate întârzii. Ce oră îi spun clientului la service?
    cat de mult pot sa lungesc termenul fara sa pierd comanda
    Taximetrist fiind, dacă îi zic omului că ajung în 8 minute în loc de 5, anulează?
    Am zis „gata în cinci minute” și au trecut cincisprezece. Data viitoare spun ora adevărată?
    pacientii din sala de asteptare ma tot intreaba cat mai dureaza, le dau un timp?
    Pun pe pagina coletului o zi fixă sau un interval?
    Ajung în 10 minute sau 15?
    Răspund greu pe WhatsApp. Le scriu oamenilor la ce oră revin sau îi las așa?
    Clientul sună din oră în oră să întrebe unde e comanda. Îi trimit mesaj la fiecare etapă?
    Instalator, mereu în întârziere de la o lucrare la alta. Ce estimare dau ca să nu cheme pe altcineva?
    in clipurile de gatit arat cati pasi mai sunt pana la final, ca sa stea lumea?`,
  "parfum-ambiental": `
    Un vânzător de difuzoare îmi zice că parfumul în magazin crește vânzările. E adevărat?
    Merită să cumpăr un aparat de parfumat magazinul?
    Mirosul de pâine caldă chiar face lumea să cumpere?
    Cât cresc vânzările dacă miroase frumos?
    Miros de ciocolată într-o librărie, funcționează?
    cum testez daca parfumul din magazin ajuta la ceva?
    Am boutique de haine. Dacă dau cu un spray cu vanilie dimineața, stau clientele mai mult și cumpără?
    lumanari parfumate in salon, conteaza la incasari?
    Firma de odorizante cere abonament lunar și promite 20% în plus la vânzări. Semnez?
    Las ușa de la cuptor deschisă ca să iasă aroma de cozonac în stradă?
    In spatiul inchiriat miroase a mucegai si a vopsea, il acopar cu un odorizant sau il scot mai intai?
    Parfum în recepția pensiunii sau mai bine las aerul curat?
    Am citit că marile magazine folosesc arome speciale ca să ne facă să cheltuim. Chiar are efect asupra noastră?
    Râșnesc cafeaua în fața clientului, ca să se simtă aroma, sau în spate, unde e mai comod?
    vand sapunuri online, cum le spun oamenilor cum miros?
    Aroma de lavandă din florărie îmi place mie, dar vânzările sunt la fel ca înainte. O mai țin?
    Lămâie, scorțișoară sau nimic în magazinul de cadouri de Crăciun?`,
  "obarsia-marfii": `
    Produsele mele sunt făcute aici și costă mai mult decât cele din China. Dacă scriu asta mare, or să dea oamenii mai mulți bani?
    Ajută să scriu „produs românesc”?
    cat plateste lumea in plus pentru ceva facut in tara?
    De ce zic toți că vor local și apoi iau varianta mai ieftină?
    Cum mă laud că e făcut în satul meu?
    steagul pe eticheta creste vanzarile?
    Cos ii lucrate de mână, iar la piață stau lângă unele din import, la jumătate de preț. Cum explic diferența?
    scriu pe brânză de la ce stână vine?
    Cu cât pot să cer mai mult pentru că e lucrat la noi în atelier?
    Tricolorul pe ambalaj sau numele satului?
    Am mobilă făcută la Reghin de meșteri de aici, la preț dublu față de cea adusă din afară, și toată lumea admiră, dar nu cumpără.
    made in romania ajuta la vanzare?
    „Produs local” e destul sau trebuie să spun exact de unde vine mierea?
    Oamenii îmi scriu „bravo, susținem producătorii noștri” și apoi comandă de pe site-uri străine.
    legume din gradina mea vs din import, cum le prezint la taraba ca sa merite pretul?
    Merită să arăt în clip atelierul și localitatea, sau pe cumpărător îl interesează doar cât costă?
    Țesem covoare în Maramureș. Trec locul în titlul anunțului?
    cumpara romanii romaneste daca e mai scump?`,
  "pipaitul-marfii": `
    Las oamenii să pună mâna pe marfă sau o țin în vitrină, ca să nu se strice?
    de ce sa scot un produs din cutie in magazin?
    Vând pe internet și nimeni nu poate pipăi haina. Ce pun în loc?
    E o idee bună să pun „nu atingeți”?
    Îi dau clientului obiectul în mână când îi vorbesc despre el?
    ajuta un mostrar pe tejghea?
    Vând pături de lână la târg și toți le mângâie, dar puțini scot banii. Atinsul nu ajută?
    sa las telefoanele libere sau in dulap cu cheie?
    Clienta a ținut geanta pe umăr zece minute, s-a uitat în oglindă și apoi a plecat fără ea. Credeam că, dacă o probează, o ia.
    Fac ceramică. Îi las pe oameni să ia cana în palmă sau mi-e mai bine cu ele pe raft, sus?
    pun un exemplar desfacut langa cutii la jucarii?
    Cum fac pe cineva să simtă că lucrul e deja al lui?
    În clip arăt doar tricoul întins sau și o mână care strânge materialul?
    Mi se murdăresc eșarfele de la atâtea mâini. Merită paguba?
    Dacă omul își imaginează canapeaua la el în sufragerie, o dorește mai tare?
    am vazut afise cu va rugam atingeti, sa pun si eu la magazinul de lemn sculptat?
    Copilul meu vrea orice jucărie pe care o ține puțin în brațe. Așa pățim și noi, adulții, la cumpărături?
    Tejghea închisă sau marfa la liber?`,
  "ambalaj-translucid": `
    Fac biscuiți de casă și aleg cutiile: iau din cele cu geam sau din cele închise cu poză?
    Punga transparentă vinde mai bine?
    ce ambalaj aleg ca sa se vada produsul?
    Produsul meu nu arată grozav scos din pungă. Îl mai arăt?
    Mi-am schimbat ambalajul și au scăzut vânzările. De ce?
    cutie cu fereastra sau fara pentru sapunuri?
    Fac paste de casă. Le pun în pungă cu geamuleț sau în cutie de carton tipărită?
    borcan de sticla simplu sau acoperit cu eticheta mare?
    Zacusca se vede cam maronie prin borcan și nu arată prea bine. O acopăr?
    Cât de mare să fie decupajul din cutie prin care se zărește fursecul?
    Vând ceaiuri vrac în plicuri de hârtie închise și lumea tot întreabă cum arată înăuntru.
    celofan sau cutie inchisa la turta dulce?
    Am trecut de la caserola transparentă la una colorată și nu mai merge salata la vânzare. Să revin?
    Nuci și migdale în pungă de hârtie sau la vedere?
    Pentru magazinul online, pun și o fotografie cu produsul despachetat sau e destul cutia?
    Mâncare gătită la caserolă: capac prin care se vede tocana sau poză cu farfuria aranjată?
    mi-e frica sa nu se strice uleiul in sticla transparenta, dar vreau sa se vada culoarea
    Cadourile se cumpără mai bine dacă se vede ce e înăuntru sau dacă sunt ambalate complet?`,
  "etape-fotografiate": `
    Oamenii nu cred pozele mele înainte și după, zic că sunt trucate. Cum le fac mai de crezut?
    Câte poze pun ca să arăt o transformare?
    cum fac poze inainte si dupa?
    Arăt și cum a mers pe parcurs sau doar rezultatul?
    Când e mai bine să arăt doar începutul și sfârșitul?
    cum arat progresul unui client in timp?
    Renovez băi. Fac poze și când e totul spart sau numai la început și la final?
    antrenor de sala, clientii zic ca pozele cu slabitul sunt photoshop
    Am o reclamă cu două imagini la o cremă pentru acnee și în comentarii mă fac mincinos. Ce mai adaug?
    La câte zile fac poză ca să se vadă evoluția tenului?
    restaurez mobila veche, arat si slefuitul sau doar cum arata gata?
    Trei clienți cu rezultate diferite sau un singur client urmărit pas cu pas?
    Vând o soluție care scoate pata în zece secunde. Mai are rost să arăt etapele?
    Mă tem că, dacă arăt săptămânile de la mijloc, oamenii văd cât durează și renunță.
    poze de pe santier pentru pagina firmei
    Grădina clientului a crescut frumos din martie până în august. Cum pun fotografiile ca să nu pară făcute în altă parte?
    Stomatolog: pacienții nu cred că dinții aceia erau ai aceluiași om. Cum le arăt că e real?
    Un videoclip cu transformarea dintr-o tăietură sau cu câteva momente de pe drum?`,
  "degustare-la-raft": `
    Dau mostre gratuite la gustat în magazin sau pun produsul la capătul raftului? Ce vinde mai mult?
    merita sa dau lumii sa guste?
    Cât pot să cheltui pe o zi de degustare ca să nu ies în pierdere?
    Cât timp mai vând după o zi de degustare?
    La cât timp schimb ce e pe raftul de la capăt?
    Vând miere la târg. Ajută dacă las oamenii să guste?
    Am scos o farfurie cu bucățele de cașcaval la tejghea. Se întoarce lumea să cumpere și peste câteva săptămâni?
    degustare de vin la crama, castig ceva din ea sau doar beau oamenii gratis?
    Lumea gustă din toate brânzeturile, zice mulțumesc și pleacă. Să mai dau probe?
    Trimit pliculețe de cafea în colet ca să încerce și alt sortiment?
    Un magazin îmi dă loc la capăt de culoar, contra cost. Îl iau sau pun banii într-o fată care împarte mostre?
    Ce zi și ce oră aleg pentru degustare?
    platou cu prajituri taiate mic la intrare in cofetarie, merita?
    Sunt producător de sirop și vreau să intru în magazine mici. Cu ce încep: cu paharele de probă sau cu un stand frumos?
    Pun la gustat același cârnat în fiecare sâmbătă sau îl schimb mereu?
    mostre gratis cat ma costa
    De la o vreme nu mai ia nimeni nimic de pe masa cu oferte de la intrare. La început mergea foarte bine.
    Dau prima lecție din curs pe gratis, ca o mostră, sau îi pierd pe cei care ar fi plătit?`,
  "moneda-nescrisa": `
    Am auzit că, dacă scot „lei” din meniu, clienții cheltuiesc mai mult. E adevărat?
    scriu 45 sau 45 de lei in meniu?
    Contează dacă pun simbolul monedei lângă preț?
    Pe site las prețul doar ca cifră?
    Cum scriu prețurile în meniu ca să nu sperie?
    chiar creste nota de plata cu 8% daca scot dolarul?
    Designerul mi-a făcut meniul numai cu numere, fără „lei” sau „RON”. E vreun truc sau doar arată mai curat?
    ron, lei sau nimic dupa pret?
    Prețul în litere, „patruzeci de lei”, sau în cifre?
    Un consultant zice că dispare durerea plății dacă nu apare moneda pe listă. Să-l cred?
    La bistro am scos cuvântul „lei” din toată lista și încasările sunt la fel ca înainte.
    Pe afișul cu prețuri de la frizerie trec „50” sau „50 lei”?
    am clienti straini la pensiune, daca scriu doar cifra nu se incurca cu euro?
    Trimit oferta pe mesaj: pun „lei” lângă sumă sau las numărul simplu?
    meniu fara lei, mit sau adevar
    De ce restaurantele scumpe scriu doar numărul lângă fiecare fel?
    Am văzut un clip în care se spunea că semnul de la bani îi face pe oameni zgârciți la restaurant. S-a verificat vreodată?
    Retipăresc meniurile fără monedă pentru nota de plată sau arunc banii pe tipografie?`,
  "microfon-de-tinichea": `
    Am bani ori de o cameră mai bună, ori de un microfon. Pe care îl iau întâi dacă vreau să fiu crezut în clipuri?
    contează sunetul la clip?
    de ce nu par serios cand ma filmez cu laptopul
    se aude ca din baie când vorbesc, pierd oameni din cauza asta?
    invitatul meu a vorbit din căști proaste, mai public interviul?
    vocea din reclamă se aude prost, pierd clienți?
    la o voce AI contează calitatea fișierului?
    Merită să dau bani pe o lavalieră pentru clipurile cu sfaturi de la cabinet?
    am inregistrat cu telefonul de la doi metri si ma aud slab, refac filmarea?
    Sunt contabil și mă filmez în birou, dar vocea are ecou. Mă ia lumea mai puțin în serios?
    se înțelege ce zic, dar sunetul e înfundat, îl las așa?
    dau un interviu de angajare online, conteaza ce casti am
    Imaginea e clară, dar sonorul e de proastă calitate. Lumea zice că nu par profesionist.
    cum scap de ecou când înregistrez acasă?
    Țin cursuri pe internet și elevii zic că mă aud ca la telefon. Par mai slab pregătit din cauza asta?
    camera scumpă sau sunet curat?
    podcast cu un medic invitat prin apel video, vocea lui harsaie, il mai cred oamenii?
    Unde pun microfonul ca să sune vocea aproape și curat, pe masă sau prins de cămașă?
    zgomot de fond si voce metalica in filmarea de prezentare a firmei, imi strica imaginea?`,
  "taietura-pe-miscare": `
    Cum fac montajul ca să nu se simtă că am lipit două filmări diferite ale aceluiași gest?
    unde tai când cineva mișcă mâna?
    de ce mi se văd tăieturile și la filme nu?
    trec de la plan larg la plan apropiat și sare în ochi, ce greșesc?
    când e bine să se simtă că s-a schimbat cadrul?
    las sunetul sa continue peste taietura?
    Filmez cum frământ aluatul din două unghiuri. În ce clipă trec de la unul la altul ca să curgă frumos?
    cum lipesc doua cadre fara sa se vada
    montajul meu pare sacadat, sare imaginea de la un plan la altul
    tai înainte de gest, în timpul lui sau după?
    Am filmat tâmplarul de departe și apoi de aproape, dar când le pun cap la cap se simte ruptura.
    trecere lină între cadre fără efecte și tranziții, cum se face?
    la un documentar cu un olar, cum ascund schimbarea de cadru?
    trebuie sa filmez aceeasi actiune de doua ori ca sa am ce monta?
    Vreau ca privitorul să simtă clar că trec la alt capitol al filmului. Cum tai atunci?
    folosesc tranziții din aplicație sau tai direct când omul se ridică de pe scaun?
    racord de miscare la montaj, chiar functioneaza?
    Când coafeza ridică foarfeca schimb cadrul și parcă nu se leagă. Unde trebuia pusă tăietura?`,
  "ochiul-la-mijloc": `
    Unde pun textul pe ecran imediat după ce schimb cadrul, ca omul să apuce să-l citească?
    unde se uită omul prima dată?
    de ce nu vede nimeni pretul scris in colt
    produsul în centru sau pe o parte la început de cadru?
    am pus scrisul sus în dreapta și nimeni nu l-a observat, de ce?
    in ce parte a ecranului pun produsul
    Oferta apare jos în stânga chiar când se schimbă imaginea și lumea mă întreabă în comentarii cât costă.
    cat timp dupa ce apare cadrul nou sa bag textul
    unde așez titlul în clip ca să fie citit?
    Începutul fiecărui cadru: pun tortul fix în centru sau lateral, ca la poze?
    lumea nu apuca sa citeasca ce scriu pe video
    Am pus numărul de telefon într-un colț, la ultimul cadru, și nu l-a văzut nimeni.
    textul apare odată cu imaginea sau puțin după?
    La filmul de nuntă, mirii sunt când în stânga, când în dreapta, și obosești căutându-i cu privirea. Cum îi încadrez?
    scriu reducerea sus, jos sau in centru la reclama video?
    Montez un reportaj cu planuri rapide. Unde trebuie să fie personajul ca să-l găsească privirea imediat?
    cadru nou, privirea unde cade?
    subtitrarea explicativa sta departe de obiectul aratat, o mut langa el?`,
  "salt-intre-cadre": `
    Fac clipuri de vânzare și tot sar de la mine la produs și la decor. Strică vânzările montajul ăsta?
    pun fata mea sau produsul mai mult in clip
    clipul meu cu produsul e distribuit, dar nu vine nicio comandă; arăt prea mult fața mea?
    clipul meu pare haotic, ce tai?
    să mă arăt eu sau să arăt doar marfa?
    prea multe cadre diferite oboseste omul?
    Reclama la mierea mea trece de la stupi la mine, la borcan, la masă și iar la mine. E prea amestecată?
    cate schimbari de scena sa am intr-un clip in care vand ceva
    Vând genți pe TikTok. Arăt întâi toate cadrele cu geanta și abia apoi vorbesc eu?
    clip de vanzare: totul intr-un singur loc sau in mai multe locuri?
    am multe distribuiri cand vorbesc eu la camera dar vanzari ioc
    Colega vrea să alternăm la fiecare secundă vânzătoarea, crema și baia. Mie mi se pare amețitor pentru cine vrea să cumpere.
    în ce ordine pun cadrele la un clip care trebuie să aducă comenzi?
    sar prea des de la una la alta?
    grupez filmările de același fel sau le amestec ca să fie dinamic?
    Montaj alert cu multe decoruri sau simplu, doar cu marfa în mână, ca să vând lumânări?
    am schimbat fundalul de zece ori in 20 de secunde si nu a cumparat nimeni
    Arăt mai mult produsul sau prezentatorul în clipul de vânzare?`,
  "sigla-pe-rand": `
    Las logo-ul tot timpul în colțul reclamei video sau îl arăt doar din când în când?
    când arăt marca în reclamă?
    pun logo-ul la inceput sau la final
    de ce sar oamenii peste reclama mea când apare numele firmei?
    vreau ca lumea să trimită clipul mai departe, unde pun numele firmei?
    strica daca se vede firma tot timpul in clip
    Cum strecor numele brutăriei în reclama video fără să dea lumea skip?
    emblema firmei sta lipita pe ecran de la cap la coada, o scot?
    De câte ori și cât timp să se vadă brandul într-o reclamă de 20 de secunde?
    filmuletul e haios, vreau sa-l dea oamenii pe grup, semnatura firmei o pun la sfarsit?
    Agenția mi-a pus sigla mare trei secunde la început și cei mai mulți închid reclama atunci.
    numele service-ului pe tricoul mecanicului ajunge sau îl scriu pe ecran?
    dacă apare firma abia la final, mai află cineva a cui e reclama?
    marca apare o data lung sau de mai multe ori scurt?
    Vreau să se țină minte cine suntem, dar fără să gonim privitorii cu logoul.
    reclamă pe YouTube la pensiune: când spun cum ne cheamă?
    cutia cu numele meu pe ea în câteva cadre sau un ecran întreg cu sigla?
    se uita la reclama pana apare brandul si apoi o sar`,
  "filmat-de-sus": `
    La ce înălțime pun telefonul când mă filmez vorbind, ca să par om de încredere?
    mă filmez de jos sau de sus?
    de ce arăt ciudat când mă filmez cu laptopul pe masă?
    cum așez camera la un interviu cu doi oameni?
    selfie de sus la o postare despre firmă, e o idee bună?
    unghiul camerei schimba ce cred oamenii despre mine
    Pun telefonul pe birou, sprijinit de o cană, și mi se vede bărbia. Contează pentru clienți?
    cat de sus sa fie trepiedul cand vorbesc la camera
    Fotograful zice să mă pozeze de jos, ca să par puternic. E bine pentru site-ul cabinetului de avocatură?
    camera la ochi sau mai jos?
    par arogant in filmari, o fi de la cum tin telefonul?
    Poza de profil pentru firmă: aparatul la nivelul feței sau de deasupra?
    am apel video cu un client important, ridic laptopul pe niste carti?
    Personajul din documentar stă pe scaun și operatorul e în picioare. Îl facem să pară mic?
    filmez directorul de jos in sus ca sa aiba autoritate?
    Când promit garanție în fața camerei vreau să fiu crezut. Cum potrivesc telefonul pe verticală?
    sunt înalt și camera mă ia de la piept în sus, dă impresia greșită?
    filmarea ușor de sus te face să pari mai mic în ochii lumii?`,
  "obraz-de-aproape": `
    Când merită să mă apropii cu camera de fața cuiva și când rămân pe un cadru larg?
    cât de aproape filmez fața?
    cum fac sa se vada ce simte omul din film
    prim-plan sau plan larg la o mărturie?
    am prea multe fețe mari pe ecran în documentar, e o problemă?
    de ce nu mișcă pe nimeni cadrul cu fața mea?
    apropii camera cand plange cineva?
    Filmez o mamă care povestește despre boala copilului pentru ONG. Dau zoom pe chip sau o las așa?
    in ce moment fac zoom pe fata omului
    La filmarea de nuntă, când tatăl miresei lăcrimează, mă duc aproape de el sau stau la distanță?
    câte prim-planuri pun într-un film de zece minute?
    Am ținut tot interviul pe un cadru strâns cu fața și omul e fără expresie. Spune ceva privitorului?
    publicul nu intelege ca personajul meu e suparat
    cadru strâns pe chip sau să se vadă și camera în care stă?
    filmez reactia clientei cand se vede in oglinda dupa tuns, de unde o iau?
    Mă filmez cu fața cât tot ecranul și mi s-a zis că sunt cam agresiv. Mă dau mai în spate?
    vreau emoție în film, dar totul e filmat de departe și pare rece
    detaliu pe ochi si gura la o scena trista, ajuta?
    Fetița mea joacă într-un scurtmetraj de școală. La scena cu plânsul, cum o încadrăm ca să se simtă ce trăiește?`,
  "din-ochii-lui": `
    Fac un tutorial despre cum se montează un produs. Filmez din față sau peste umăr, cum văd eu mâinile?
    cum filmez un tutorial?
    de unde filmez mainile cand arat cum se face
    oamenii se încurcă la montaj deși au văzut clipul, de ce?
    filmatul de parcă ai fi tu cel care face, prinde pe TikTok?
    clipul cu instrucțiuni de pe pagina produsului cum trebuie filmat?
    cont mic: merge sa filmez din perspectiva mea?
    Vreau să arăt cum se împletește un coș. Țin camera în spatele meu sau în fața mesei?
    filmez reteta cu telefonul prins pe piept, invata lumea mai usor?
    Clienții montează greșit dulapul după filmulețul nostru, în care omul stă cu fața la cameră.
    camera deasupra umărului la lecția de croșetat?
    elevii vad miscarile in oglinda cand le arat acordurile la chitara din fata
    cum arăt pas cu pas să-și schimbe singuri filtrul, ca să le iasă din prima?
    Fac video pentru angajații noi: cum se leagă cablurile în tablou. Din ce unghi înțeleg cel mai bine?
    filmare subiectiva ca si cum ai avea tu mainile alea, pentru cine e buna?
    să se vadă doar mâinile sau tot omul când explic cum se coase un nasture?
    Am puțini urmăritori și fac ceramică. Filmez de parcă ar lucra privitorul la roată?
    ce unghi pun la un filmulet despre legatul sireturilor pentru copii
    am facut clip cu aplicarea unghiilor si fetele zic ca nu pot urmari, il refilmez de la mine spre maini?`,
  "ochi-in-obiectiv": `
    Citesc textul de pe ecran când mă filmez și se vede că nu mă uit la oameni. Cât de mult strică?
    mă uit în cameră sau la text?
    trebuie să mă uit fix în cameră tot timpul sau e destul din când în când?
    e mai bine să pun doar vocea peste imagini decât să citesc de pe foaie?
    merită programul care îți mută ochii cu AI spre cameră?
    la o întâlnire online unde trebuie să privesc?
    se observa daca citesc de pe telefon
    Mă uit la mine pe ecran cât filmez și prietenii zic că am privirea pierdută.
    unde ma uit cand filmez cu telefonul, la poza mea sau la gaura camerei
    Folosesc prompter și mi se mișcă ochii pe rânduri. Se supără lumea?
    la interviul de angajare pe video mă uit la om sau la cameră?
    cum fac să nu mai citesc de pe notițe în clip?
    Colega vorbește frumos, dar tot trage cu ochiul la hârtie. Mai bine o înregistrăm doar cu vocea?
    in filmul documentar omul se uita la mine sau direct la public?
    privire în obiectiv, cât la sută din timp?
    Dau meditații online și copiii parcă nu simt că vorbesc cu ei, eu privesc fețele lor de pe monitor.
    cand spun pretul sa privesc direct spre lume?
    Nu pot învăța textul pe dinafară. Cum lipesc foaia ca să nu par că citesc?
    evit camera din timiditate, par nesigur sau antipatic?`,
  "pauza-la-capat-de-scena": `
    Unde pun pauza de reclamă într-un film lung de pe YouTube, ca omul să nu se enerveze și să nu piardă firul?
    unde bag sponsorul în video?
    in ce loc pun reclama in mijlocul filmului
    reclama la început sau la jumătate, care supără mai puțin?
    cum împart un video lung pe capitole?
    s-au supărat că reclama a picat la jumătatea frazei, contează?
    las youtube sa puna singur reclamele?
    În podcastul de o oră trebuie să anunț cine ne plătește. La ce minut, ca să nu tai vorba invitatului?
    reclamele imi intrerup filmul fix cand omul spune ceva important
    Pot muta eu locul unde intră publicitatea în video și unde ar fi cel mai puțin deranjant?
    tai la suspans sau după ce se termină scena?
    mi-au scris ca au pierdut firul povestii dupa publicitate
    Am un curs filmat de 40 de minute. Unde îl rup în bucăți ca să țină minte elevii?
    mesajul sponsorului: imediat la început sau între două părți ale poveștii?
    las o secunda de liniste intre pasi la un tutorial de tencuit?
    Spun de reducerea partenerului în mijlocul rețetei și lumea comentează urât. Greșesc locul?
    cate minute las pana la prima pauza publicitara
    Documentarul are trei povești. Pun reclama între ele sau în toiul uneia?
    publicitate băgată aiurea în clip, se enervează spectatorii pe produs?`,
  "sunetul-lucrului": `
    La reclama produsului pun o melodie la modă sau las să se audă cum se deschide și cum scârțâie?
    merge asmr la reclame?
    sa las sunetul real sau sa pun muzica peste produs
    cum fac să li se facă poftă de produs doar din sunet?
    șoptitul în reclamă enervează lumea?
    vorbesc in soapta in clipul de prezentare, e bine?
    reclamă rapidă cu tăieturi sau una liniștită?
    Am filmat pâinea când o rup și trosnește coaja. Las trosnetul sau îl acopăr cu un cântec?
    reclama la cafenea doar cu zgomotul rasnitei si al laptelui, fara muzica, tine?
    Fata care ne face clipurile vorbește pe șoptite, că așa e la modă. Clienții noștri nu ne știu încă.
    sfârâitul grătarului în clip vinde?
    muzica acopera tot in reclama la atelierul de lemn, nu se mai aude rindeaua
    Cum înregistrez separat foșnetul și clinchetul produsului pentru un clip de prezentare?
    clip lent cu sunete plăcute sau unul alert cu beat, pentru săpunuri făcute de mână?
    vocea aia soptita de pe tiktok e buna si pentru reclame?
    Vând ceasuri mecanice. Dacă se aude ticăitul de aproape, îl vrea lumea mai tare?
    scot melodia din reclamă de tot?
    la o bere artizanala filmez incet cum se desface capacul si curge in pahar, ajunge atat?
    Mi-au zis că reclama mea e prea zgomotoasă, cu muzică tare și cadre scurte. Încerc una calmă, în care se aude lucrul?`,
  "desen-pe-loc": `
    Vreau să explic cum funcționează un aparat. Arăt schema gata făcută sau o desenez în timp ce vorbesc?
    desenez în clip sau pun o poză?
    ajuta sa se vada mana care deseneaza
    nu știu să desenez, cum explic ceva greu într-un video?
    animație tip tablă albă, merită?
    harta o arăt toată deodată sau pe bucăți?
    cum fac sa inteleaga lumea ideea dintr-un clip scurt
    Predau matematică online. Scriu pe tablă în timp ce explic sau arăt slide-ul gata scris?
    filmez o foaie si un marker cand explic instalatia de incalzire, se prinde lumea mai repede?
    Clienții nu pricep cum merge pompa de căldură din poza cu schema.
    am schema deja facuta, plimb mausul pe ea cand vorbesc?
    schiță cu mâna sau infografic?
    Sunt dentist și vreau să arăt pacienților ce e un implant. Le schițez eu în fața lor?
    liniile apar singure in animatie, e la fel de bine ca atunci cand se vede mana?
    în documentar vreau să arăt drumul satului pe hartă, îl trasez pe parcurs?
    Copilul meu nu înțelege fracțiile din carte. Să i le desenez pas cu pas?
    explic un contract de asigurare in video, ce fac sa nu fie doar vorba goala
    am arătat graficul întreg dintr-odată și s-au uitat toți pierduți la el
    desenez pe tabletă cât vorbesc, dar durează mult. Accelerez filmarea?`,
  "glas-ingrosat": `
    Să-mi cobor vocea la montaj ca să par mai de încredere în reclame?
    vocea groasă convinge mai mult?
    am vocea subtire, pierd clienti din cauza asta
    ce voce AI aleg, una joasă sau una obișnuită?
    trebuie să vorbesc mai gros la cameră?
    Am glas de copil și vând asigurări la telefon. Să încerc să vorbesc mai jos?
    in programul de editare pot cobori tonul, par mai serios asa?
    Sunt femeie, conduc o firmă și mi s-a spus să-mi îngroș vocea la prezentări. Are rost?
    voce de bărbat, gravă, pentru reclama la service auto sau una normală?
    vocea piuita ma face sa par nepriceput?
    naratorul filmului trebuie să aibă voce adâncă?
    Îmi forțez vocea să sune gros în clipuri și parcă nu mai sunt eu.
    ton jos sau ton firesc la interviu?
    am ales un glas AI foarte grav pentru reclama si unii zic ca suna fals
    Băiatul meu candidează la șefia clasei și exersează o voce de om mare. Îl ajută?
    se zice că oamenii cu voce joasă par mai competenți, e adevărat?
    fac cursuri de dictie ca sa cobor vocea sau imi vad de treaba cu vocea mea?`,
  "prea-multi-urmaritori": `
    Vreau să plătesc un influencer, dar nu știu dacă îl iau pe cel cu două milioane de oameni sau pe cel cu două sute de mii. Ce mă uit la el?
    Câți urmăritori e prea mult?
    De ce are atâta lume pe pagină și așa puține inimi la reclamă?
    cum verific un influencer inainte sa il platesc
    E bun unul care face reclamă la orice?
    Îi scriu eu textul influencerului sau îl las în felul lui?
    Am buget de reclamă pentru o singură vedetă sau pentru trei creatori de mărime mijlocie. Ce aleg?
    iau un tiktoker mare sau mai multi mai mici
    Cofetăria mea e într-un oraș mic. Are rost să chem un influencer cu sute de mii de fani din toată țara?
    O vloggeriță cu un milion și jumătate de abonați îmi cere o avere pentru un story. Merită banii?
    Ce mărime de influencer aduce cele mai multe reacții la banii dați?
    Vedeta pe care am plătit-o are fani cu milioanele, dar la postarea despre cremele mele abia au reacționat câțiva.
    cum aflu daca influencerul mi-a adus comenzi sau doar like-uri
    Un instagramer pune reclamă plătită la fiecare a doua postare. Mai are efect dacă îl iau și eu?
    Cu cât e mai cunoscut omul, cu atât merge mai bine reclama?
    vreau o colaborare platita pt salonul meu, cati followeri sa aiba persoana
    Micro influencer sau unul uriaș?
    Îi dau un cod de reducere creatorului ca să văd câți cumpără prin el?`,
  "vorbe-aprinse": `
    Influencerul mi-a trimis textul plin de semne de exclamare și litere mari. Îl las așa sau îi cer să fie mai așezat?
    Ajută să scrii „incredibil” în postare?
    De ce pare falsă bucuria celor foarte cunoscuți?
    cat de entuziasmat sa fie textul la o reclama platita
    Creatorul mic se bucură prea tare în clip. Îl opresc?
    Fata cu 30.000 de urmăritori scrie „sunt îndrăgostită de crema asta!!!”. E prea mult pentru o postare plătită?
    Superlative sau ton calm la o colaborare plătită?
    am un creator cu 400 de mii de fani si striga in clip ca e cel mai tare produs, suna fals
    Cât de tare să laude produsul un influencer cunoscut?
    Vedeta a scris „WOW, cel mai bun din lume” despre lumânările mele și lumea n-a prea reacționat.
    Îi cer influencerului să spună și un minus al produsului sau să fie numai încântat?
    pun multe emoji si semne de exclamare in textul pt influencer
    De ce la un creator mic entuziasmul pare sincer și la unul mare pare reclamă?
    „Obsedată de rochia asta” e o formulare bună pentru o postare sponsorizată?
    Vreau să tai din textul unei bloggerițe mici toate exclamațiile și cuvintele tari. Fac bine?
    ton exagerat in reclama cu influencer
    Același text entuziast îl dau și creatorului mic, și celui cu o jumătate de milion de fani?`,
  "costul-etichetei": `
    Mi-e teamă că dacă influencerul scrie că e plătit, nu mai cumpără nimeni de la el. Chiar se întâmplă asta?
    Pierd inimi dacă scriu „publicitate”?
    Unde pun eticheta de reclamă în clip?
    De ce merg postările cu parteneriat mai slab?
    Folosesc butonul de parteneriat plătit sau scriu eu în text?
    Cum anunț că am primit produsul gratis?
    Influencerul nu vrea să scrie că e reclamă, zice că îi scad aprecierile. Are dreptate?
    trebuie sa apara cuvantul reclama la inceput sau merge la sfarsit printre hashtaguri
    Dacă lumea vede că postarea e sponsorizată, mai are încredere în cel care o face?
    Scriu #ad sau „publicitate” pe românește?
    Am trimis miere gratis unei bloggerițe. Cum spune ea cinstit că a primit-o de la mine?
    Postarea marcată ca plătită a luat jumătate din inimile unei postări normale. A fost degeaba?
    se supara lumea cand afla ca e promovare platita
    Zic cu voce că e reclamă sau ajunge un text mic pe ecran?
    Oamenii apreciază dacă le spui pe față că ești plătit?
    Mi-e frică să recunosc că filmarea e sponsorizată, să nu mă creadă vânduți abonații.
    colaborare platita, ascund sau spun
    Fac recenzii pe YouTube și o firmă mi-a dat bani. Îmi scad vânzările din link dacă anunț asta?`,
  "recenzie-ceruta-devreme": `
    După câte zile de la livrare îi scriu omului să-mi lase o recenzie, ca să nu-l enervez?
    Când cer recenzia?
    la cat timp dupa comanda cer stele
    De ce nu lasă nimeni recenzii deși trimit e-mail imediat?
    Am pensiune: scriu oaspetelui a doua zi după ce pleacă sau mai târziu?
    E prea târziu să cer o recenzie după două săptămâni?
    Vând pantofi online. Mesajul în care rog clientul să scrie o părere pleacă în ziua livrării sau peste vreo două săptămâni?
    dupa cate zile trimit mesaj sa ma rog de o parere
    Programul magazinului trimite automat cererea de recenzie la 24 de ore. Las așa sau schimb?
    Organizez drumeții cu ghid. Le cer turiștilor părerea în autocar, la întoarcere, sau după câteva zile?
    Mă grăbesc prea tare cu rugămintea de a lăsa stele?
    Clienta abia a primit rochia și eu deja îi cer calificativ. E devreme?
    Când e momentul potrivit pentru un reminder de recenzie?
    am cabana, cand le scriu turistilor sa puna o nota pe booking
    Omul n-a apucat să folosească salteaua și i-a venit deja mailul cu „spune-ne părerea”.
    De câte ori am voie să-i reamintesc clientului să scrie două vorbe despre produs?
    cer parerea imediat sau astept
    Vând cosmetice făcute în casă și nu știu cât să las să treacă înainte să întreb cum a fost crema.`,
  "recenzie-ceruta-tuturor": `
    Cer recenzii doar celor care mi-au mulțumit sau le trimit la toți cumpărătorii?
    Pot să întreb întâi dacă a fost mulțumit și abia apoi să-l trimit pe Google?
    cum fac sa scrie si clientii obisnuiti o recenzie
    Îmi scad stelele dacă rog pe toată lumea să scrie?
    Notele mele arată ce cred oamenii cu adevărat?
    Am voie să ocolesc clienții supărați când cer păreri?
    Pe pagina service-ului meu scriu doar ăi foarte nervoși sau ăi foarte fericiți. Cum aduc și restul lumii?
    trimit cererea de recenzie la toata lista de clienti sau aleg eu cui
    Am numai recenzii de o stea și de cinci stele, nimic la mijloc. De ce?
    Mi-e teamă să cer păreri și de la cei nemulțumiți, că îmi strică media.
    Selectez pacienții pe care îi rog să scrie despre cabinet?
    cei multumiti tac si cei suparati scriu imediat
    Ce scriu pe bonul de casă ca să lase o părere orice cumpărător?
    E bună și o recenzie de patru stele sau arăt numai de cinci?
    Clientul tăcut, care a zis doar „a fost ok”, merită rugat să scrie ceva pe Google?
    Cum obțin mai multe recenzii la frizerie fără să dau nimic la schimb?
    rog toti clientii sau doar pe cei incantati
    Dacă trimit un e-mail simplu la toată lumea, primesc note mai bune sau mai proaste decât cele venite singure?`,
  "recenzie-rasplatita": `
    Dacă le dau oamenilor zece la sută reducere ca să scrie o recenzie, o să scrie mai frumos sau mai rău?
    Dau voucher pentru recenzie?
    Am voie să ofer un cadou pentru stele pe Google?
    merita sa platesc clientii ca sa scrie o parere
    Recenziile primite la schimb cu o reducere sunt cinstite?
    Trebuie să spun că omul a primit ceva pentru părerea lui?
    Vreau să pun în colet un bilet cu „lasă o recenzie și ai transport gratis data viitoare”. E o idee bună?
    dau o cafea gratis cui lasa o parere pe google, am voie?
    Dacă primesc ceva la schimb, oamenii mai scriu ce gândesc cu adevărat?
    Cupon de reducere pentru păreri: aduce mai multe sau le strică?
    Dau cadoul doar celor cu cinci stele sau oricui scrie?
    Am oferit oaspeților o reducere la următorul sejur dacă scriu despre pensiune și au apărut păreri mai proaste.
    tombola printre cei care lasa recenzii e ok
    Cer părerea pe degeaba sau ofer un mic bonus?
    Cum trec pe site că cel care a scris a fost recompensat?
    Un coleg oferă puncte de fidelitate pentru fiecare recenzie. Să fac și eu la fel la salon?
    bonus pentru recenzie, da sau nu
    Clienții nu vor să scrie nimic dacă nu le ofer ceva. Ce le promit?`,
  "recenzii-cumparate": `
    Mi-a scris cineva că îmi vinde cincizeci de recenzii de cinci stele. Ce se întâmplă dacă le iau?
    Concurentul are păreri false. O să-i meargă mult timp?
    cat tine efectul recenziilor false
    De unde știu că recenziile unui produs sunt plătite?
    Ce fac în loc să cumpăr stele când am magazin nou?
    Le dau banii înapoi celor care scriu cinci stele, e în regulă?
    O agenție îmi oferă un pachet de review-uri gata scrise pentru magazinul online. Mă ajută pe termen lung?
    daca imi pun prietenii si rudele sa dea 5 stele la produs pateste ceva magazinul
    Vecinul de piață online și-a luat sute de păreri pe bani și acum vinde mai mult ca mine. Cât îl ține?
    Riscă să-mi șteargă platforma recenziile inventate?
    Am plătit pentru niște stele acum o lună și acum curg notele de 1. De ce?
    cumpar recenzii la inceput ca sa pornesc vanzarile?
    Produsul meu nu are nicio părere încă. Ce arăt în loc, ca să nu le scriu eu din burtă?
    Îmi scriu singur recenziile de pe alte conturi. Se întoarce împotriva mea?
    review-uri false, merita?
    Bag banii în recenzii pozitive sau în repararea produsului de care se plâng oamenii?
    Cresc vânzările dacă iau aprecieri scrise de necunoscuți contra cost?
    un tip pe telegram vinde pareri pt produse, e o afacere buna sau ma ard`,
  "recenzie-cu-poza": `
    Merită să rog clienții să pună și o poză când scriu despre produs, sau ajunge textul?
    Ce poză să ceară magazinul de la cumpărător?
    ce recenzie pun prima pe pagina produsului
    Omul a pus o poză cu cutia închisă. O folosesc?
    Cum arăt o recenzie într-un clip?
    Pot să iau poza unei cliente și s-o pun în reclamă?
    O clientă a scris că geanta e încăpătoare, dar în fotografie se vede doar fermoarul. O pun sus pe pagină?
    pozele facute de clienti ajuta la ceva langa parere
    Cum le cer clienților să fotografieze mobila montată la ei acasă, nu doar să scrie „super”?
    Am primit o recenzie foarte frumoasă, dar imaginea e mișcată și întunecată. O mai arăt?
    Părere scurtă cu fotografie sau părere lungă fără?
    La restaurant, lumea scrie de ciorbă și pune poză cu terasa. Contează că nu se potrivesc?
    ce le zic oamenilor sa pozeze cand lasa recenzie
    Ordonez recenziile de pe site: pe care le urc primele, cele cu imagini?
    Vreau să folosesc într-un reel un screenshot cu o recenzie. Ce arăt pe ecran în același timp?
    recenzii cu imagini sau doar text
    Fotografiile trimise de cumpărători arată mai urât decât ale mele. Le las lângă recenzie?
    Fac torturi la comandă și clientele îmi trimit fotografii de la petrecere. Cum le leg de ce au scris despre tort?`,
  "cearta-din-comentarii": `
    Sub reclama mea s-a pornit o ceartă și văd că am mai multe clicuri. O las să curgă sau intervin?
    Ascund comentariile urâte de la reclamă?
    Mă ajută hejterii?
    ce fac cu injuraturile de sub postarea platita
    Închid de tot comentariile la clip?
    Strică vânzarea două înjurături sub reclamă?
    Se bat oamenii în replici sub postarea sponsorizată și cresc cifrele. E bine sau rău pentru firmă?
    sterg comentariile negative de la reclama sau le las
    Am un ONG și sub campania de strângere de fonduri s-au adunat cârcotași. Ne scad donațiile din cauza lor?
    Mi-au umplut reclama cu spam și linkuri dubioase. Contează dacă nu le curăț?
    Scandalul de sub clip îmi aduce vizualizări, dar comenzi nu văd.
    Blochez comentariile la reclame ca să scap de răutăți?
    cat de des ma uit la comentariile de la reclame
    Critica unui client o ascund la fel ca pe o jignire?
    Trebuie să răspund la fiecare comentariu drăguț de sub reclamă sau n-ajută la nimic?
    Publicitate negativă în comentarii, tot publicitate e?
    trolii de sub anunt imi sperie clientii?
    Un clip de-al meu a pornit o dispută și algoritmul îl împinge. Mă bucur sau îmi strică imaginea?`,
  "focul-din-comentarii": `
    O clientă furioasă a scris pe pagina noastră și se strânge lume. Îmi cer scuze întâi sau explic ce s-a întâmplat?
    Cum sting un scandal pe Facebook?
    Îi scriu „vă rog în privat” când lumea e deja supărată?
    Dau bani înapoi din prima ca să tacă?
    Pun același răspuns la toți cei care se plâng?
    Mai bine nu răspund deloc și aștept să treacă?
    Am întârziat toate comenzile de Paște și pagina e plină de oameni nervoși. Ce scriu în primul răspuns?
    o postare impotriva firmei mele se distribuie peste tot, ce fac
    Un client revoltat ne-a făcut praf pe grupul orașului și toți dau share. Cum opresc valul?
    Explic greșeala sau zic doar că îmi pare rău?
    În cât timp trebuie să reacționez când se inflamează lumea pe pagina brutăriei?
    Am tot lipit „ne cerem scuze pentru neplăceri” la fiecare și s-au enervat și mai tare.
    s-a viralizat o plangere despre pensiunea mea
    Clipul meu a supărat multă lume. Fac altul în care explic sau scriu un comentariu fixat?
    Plângerile scrise cu furie se răspândesc mai repede decât cele triste?
    Tac până se liniștesc apele sau ies cu o explicație publică?
    criza pe pagina de facebook, primul mesaj
    Mama unui copil de la grădinița noastră a scris o postare plină de nervi, iar alți părinți se adună în comentarii.`,
  "gluma-la-atac": `
    Cineva mi-a jignit produsul într-un comentariu. Pot să-i răspund cu o glumă sau par nesimțit?
    Răspund la hejter cu umor?
    Când e mai bine să-mi cer scuze decât să fac o poantă?
    cum raspund amuzant la un comentariu rautacios
    Pot să-mi tachinez clienții pe pagină?
    Clientul are dreptate, dar vorbește urât. Glumesc?
    Unul a scris sub poza cu tortul meu „arată ca o cărămidă”. Îi răspund cu o ironie sau îl ignor?
    replica haioasa la un comentariu urat
    Când un client se plânge frumos, e în regulă să fac haz de situație?
    Cum răspund la o jignire fără să par acru sau scorțos?
    Am răspuns cu o poantă la o nemulțumire și omul s-a simțit luat peste picior. Unde am greșit?
    Fac mișto de cel care mă înjură sau râd împreună cu el?
    mi-a zis ca am voce de cioara in clip, fac un video in care raspund amuzant?
    Un necunoscut mă insultă pe TikTok, fără să fi cumpărat ceva. Merge o replică glumeață?
    Ce părere își fac ceilalți cititori dacă o firmă răspunde cu o glumă la o răutate?
    Sarcasm pe pagina firmei, da sau nu?
    Hejterul a revenit după ce i-am dat o replică simpatică. Mai continui cu glumele?
    cand scuze si cand gluma la comentarii`,
  "ce-e-la-vedere": `
    Cum fac să vorbească oamenii despre magazinul meu când stau la o cafea, nu doar în prima săptămână?
    De ce nu mă recomandă nimeni?
    Ce pun în colet ca să-și amintească de mine?
    Dau mostre multora sau produsul întreg câtorva?
    Trebuie să fiu original ca să ajung din gură în gură?
    De ce au uitat toți de noi după lansare?
    La deschidere vorbea tot cartierul de cofetăria mea, acum nu mai zice nimeni nimic. Cum mențin discuția?
    pun sigla mea pe un magnet sau pe un pix ca sa ma tina lumea minte?
    Vreau ca numele meu să vină în discuție de fiecare dată când se strică o țeavă la cineva.
    Ce obiect mic pun în pachet ca să rămână pe masa din bucătărie?
    Reclamă din vorbă în vorbă pentru un produs banal, cum e detergentul, se poate?
    Borcan cu etichetă frumoasă ținut la vedere sau unul uitat în cămară: contează?
    cum fac clientii sa povesteasca la prieteni despre atelierul meu
    Am dat sute de mostre la târg și n-am auzit pe nimeni vorbind de noi.
    Trebuie să fie ceva ciudat sau surprinzător ca să ajungă în discuțiile oamenilor?
    De ce moment din zi îmi leg cafeaua ca să le vină mereu în minte?
    obiecte personalizate cu numele firmei, ajuta la recomandari?
    Cum rămân pe buzele lumii mult după lansare?`,
  "lauda-concurentului": `
    Un client mă întreabă de ce să nu ia de la magazinul de vizavi. Pot să spun ceva bun despre ei fără să pierd vânzarea?
    Laud concurența?
    pot sa spun ca altii sunt mai buni la ceva
    Îmi strică dacă recunosc că rivalul are livrare mai rapidă?
    Felicit o firmă din același domeniu pe pagina mea?
    Mai bine mă laud pe mine sau spun ceva frumos despre rival?
    Am un salon și o clientă mi-a zis că merge și la altă coafeză. Pot să zic că e pricepută sau mă sap singură?
    vorbesc de bine firma cealalta sau tac
    Ce zic când mă compară cineva cu un competitor care chiar e bun?
    Pare mai de încredere un meseriaș care își recomandă colegii de breaslă?
    Vreau să filmez un clip în care spun ce fac bine alți fotografi din oraș. Pierd clienți?
    Cealaltă brutărie face cozonaci mai buni ca mine și toți știu. Recunosc asta în public?
    sa scriu la multi ani altei florarii pe pagina mea e o prostie?
    Se vinde mai bine dacă nu-mi vorbesc de rău competitorii, ci dimpotrivă?
    Trimit clientul la altcineva mai potrivit pentru el sau îl țin la mine?
    respect fata de rivali in reclama
    Pe site scriu numai cât de grozavi suntem noi și sună a lăudăroșenie. Ajută o vorbă bună despre alții?
    Dacă spun că și alții au produse bune, le fac reclamă gratis?`,
  "tema-fierbinte": `
    Vreau să pun o întrebare pe care lumea să se contrazică, dar mi-e frică să nu iasă urât. Cât de aprinsă poate să fie?
    Postez ceva controversat?
    De ce nu comentează nimeni la subiecte grele?
    ce intrebare pun ca sa se certe lumea frumos in comentarii
    Mă bag în politică pe pagina firmei?
    E bun un clip în care spun o părere cu care unii nu sunt de acord?
    Vreau un subiect de dezbatere pentru pagina cofetăriei, dar fără scandal. Cu zahăr sau fără zahăr merge?
    am intrebat ce parere au despre alegeri si n-a scris nimeni nimic
    Cât de provocatoare să fie întrebarea de la finalul clipului ca să primesc comentarii?
    De ce le e rușine oamenilor să-și spună părerea sub numele lor?
    Subiect sensibil: fac sondaj anonim sau întreb în comentarii?
    Postările mele cuminți nu stârnesc nicio discuție. Le fac mai îndrăznețe?
    religie, vaccin, politica, vorbesc despre ele pe canalul meu sau nu
    „Ananas pe pizza, da sau nu?” e genul de întrebare care pornește conversația?
    Fac documentare și tema e foarte delicată. Cum îi conving pe spectatori să spună ce cred?
    O opinie împotriva curentului îmi aduce comentarii sau îi face pe toți să tacă?
    teme de discutie care impart lumea dar nu supara
    Am zis o părere tare într-un video și în loc de discuții a fost liniște totală.`,
  "grupul-clientilor": `
    Toată lumea îmi zice să fac un grup cu cumpărătorii mei. Chiar o să comande mai mult dacă îi adun acolo?
    Merită munca pentru o comunitate?
    oamenii din grup cumpara mai mult sau doar vorbesc
    La ce folosește un grup de WhatsApp cu clienții?
    De unde știu dacă grupul îmi aduce vânzări?
    Membrii din grup erau deja clienții mei cei mai buni?
    Mă gândesc să fac o comunitate pe Facebook pentru cei care îmi cumpără lâna de tricotat. Cresc comenzile?
    grup de clienti pe whatsapp, se merita bataia de cap?
    Am adunat 800 de cumpărători într-un grup și cheltuie la fel ca înainte.
    Cine intră într-un club al clienților cumpără mai mult sau era oricum fidel?
    Ce fac concret cu un grup al firmei, în afară de a pune oferte?
    Îmi trebuie cineva care să aibă grijă zilnic de grup?
    fac un club pt elevii de la cursurile mele de engleza ca sa se inscrie iar?
    Cum testez dacă o comunitate online îmi crește cifra de afaceri?
    Investesc timp într-un forum al clienților sau în altceva care vinde?
    Grupul nostru e activ, lumea se ajută, dar încasările stau pe loc. E normal?
    la ce e bun un grup daca nu vinde
    Despre ce să vorbească oamenii în grupul atelierului meu de mobilă?`,
  "urmaritori-cu-premiu": `
    Am făcut un concurs și am strâns o mie de oameni noi pe pagină, dar nimeni nu cumpără. Ce am greșit?
    Merită un giveaway?
    Pleacă oamenii după ce se termină tombola?
    Ce fac cu cei veniți doar pentru premiu?
    La ce îmi folosesc urmăritorii dacă postările nu ajung la ei?
    Îi pun pe oameni să marcheze trei prieteni?
    Dau un telefon la concurs sau un coș cu produsele mele?
    am dublat numarul de followeri cu o tragere la sorti dar vanzarile sunt la fel
    Îi rog pe clienții noi să-mi dea follow la pagină. Cumpără mai des după aia?
    Ce premiu aleg la concursul de Crăciun ca să vină oameni interesați de ceramica mea?
    Trebuie notar pentru o extragere pe Facebook?
    Am mii de urmăritori și la postări ajung doar câteva zeci. La ce bun?
    concurs pe instagram, ce le cer sa faca in comentarii
    După giveaway au dat unfollow o grămadă de oameni.
    Plătesc reclamă ca să vadă postările cei care mă urmăresc deja?
    Cum transform în cumpărători oamenii strânși la concurs?
    Contează numărul de like-uri de pe pagina pensiunii dacă nu sună nimeni?
    Ce le arăt celor abia veniți pe pagină în primele zile după extragere?`,
  "sisteme-duale": `
    De ce iau decizii la repezeală și abia după aia îmi dau seama că am greșit?
    cum fac sa nu mai semnez contracte din prima fara sa le verific
    E adevărat că 95% din decizii le luăm emoțional?
    am zis da unui client pe loc, la telefon, si a doua zi mi-am dat seama ca pretul era prost calculat
    Să mă iau după prima impresie sau să mai las o noapte?
    gandire rapida si gandire lenta
    De ce creierul meu alege varianta comodă și nu mai verifică nimic?
    Am angajat omul după cinci minute de vorbă, că mi s-a părut băiat bun. Acum îmi pare rău.
    cum îmi fac o regulă ca să nu mai cumpăr utilaje din impuls?
    merita sa rog pe altcineva sa se uite peste oferta inainte sa o trimit?
    cartea aia cu doua sisteme in cap, unul iute si unul lenes
    Chiar există în creier o parte care gândește repede și una care gândește încet?
    contabila mea verifica totul de doua ori, eu merg pe instinct, cine are dreptate
    De ce pic în capcană la problemele simple de matematică la care răspunsul pare evident?`,
  "memorie-context": `
    De ce uit ce am vorbit cu clientul, dar îmi amintesc imediat când intru iar în atelier?
    cum fac sa tin minte ce am hotarat la sedinta
    mi se intampla sa intru in camera si sa uit de ce am venit
    Eram sigur că îmi amintesc exact ziua accidentului, dar fratele meu povestește cu totul altceva.
    Amintirile sunt ca un film înregistrat sau le inventăm pe parcurs?
    de ce un miros sau o melodie imi aduce aminte de vacanta de acum 20 de ani
    Cum îi ajut pe cursanți să-și amintească lecția și acasă, nu doar în sală?
    fiul meu stie lectia acasa si la scoala nu mai stie nimic
    Ce rol are hipocampul?
    Îmi propun să sun furnizorul și uit mereu. Ajută dacă leg treaba de un loc sau de o oră?
    doi martori la aceeasi intamplare si doua povesti diferite, minte unul?
    Filmez un documentar cu bătrâni din sat, cât pot să mă bazez pe ce își amintesc?
    pot fi foarte sigur de o amintire si totusi sa fie falsa
    De ce cineva cu amnezie mai știe să meargă pe bicicletă, dar nu știe ce a mâncat dimineață?`,
  interoceptie: `
    De ce mi se pare totul groaznic când mi-e foame?
    am un gol in stomac cand ma gandesc la oferta asta, e un semn sau doar emotii
    Să mă iau după ce simt în burtă când aleg un partener de afaceri?
    Îmi bate inima tare înainte de filmare și trag concluzia că ideea e proastă.
    cum ma linistesc fizic inainte sa iau o hotarare grea
    E adevărat că starea corpului îmi schimbă părerile?
    de ce sunt mai rau cu clientii cand imi e cald si transpir
    ce face insula din creier
    Cum îmi dau seama dacă nu-mi place omul sau doar mă doare capul?
    mi s-a facut greata la intalnire si am refuzat colaborarea, oare am judecat bine
    Respiratul adânc înainte de o discuție despre bani chiar ajută la ceva?
    am baut trei cafele si acum mi se pare ca toate merg prost la firma
    Intuiția din stomac e reală sau e doar corpul agitat?
    simt pulsul in gat si cred ca e un pericol, desi nu s-a intamplat nimic`,
  prospect: `
    De ce mă doare mai tare că am pierdut 100 de lei decât mă bucur când câștig 100?
    ce suna mai bine: economisesti 200 lei sau pierzi 200 lei daca nu faci revizia
    aversiunea la pierdere
    De ce joacă lumea la loto dacă șansele sunt aproape zero?
    Am mărit prețul cu 5 lei și clienții s-au supărat de parcă le-am luat casa.
    cum le spun clientilor ce pierd daca nu repara acoperisul acum, fara sa-i sperii
    De ce nu vor oamenii să renunțe la abonamentul vechi, deși cel nou e mai bun?
    am castigat mai mult ca anul trecut dar tot nemultumit sunt, ca ma asteptam la mai mult
    De ce ținem de o investiție care scade, în loc să o vindem?
    E adevărat că pierderea doare de două ori mai tare decât câștigul?
    oamenii platesc asigurare pentru lucruri care nu se intampla aproape niciodata, de ce
    Să le zic pacienților „9 din 10 reușesc” sau „1 din 10 nu reușește”?
    De ce aceeași sumă pare mare sau mică, după ce aveam înainte?
    dentist: cum explic cat costa sa amani plomba, nu doar cat costa plomba`,
  atasament: `
    De ce mă panichez când iubitul nu-mi răspunde la telefon?
    copilul meu plange de fiecare data cand plec de la gradinita, am gresit cu ceva?
    Fug de fiecare dată când o relație devine serioasă.
    ce inseamna atasament anxios si atasament evitant
    Cum fac să se simtă copilul în siguranță cu mine?
    prietena mea zice ca am stil evitant dupa o singura cearta, e corect?
    De ce unii oameni nu cer niciodată ajutor, nici când le e greu?
    am adoptat un copil si nu are incredere in noi, ce ajuta mai mult, vorbele sau rutina?
    Se poate schimba stilul de atașament la maturitate?
    partenerul meu ba e lipit de mine ba ma respinge
    E adevărat că relația cu mama îți hotărăște toate relațiile?
    sa las bebelusul sa planga sau sa ma duc la el de fiecare data
    I-am ținut soției un discurs că poate conta pe mine și tot nu mă crede. Ce o convinge?
    De ce mă descurc mereu singură și nu mă bazez pe nimeni?`,
  "identitate-sociala": `
    De ce ținem cu ai noștri chiar și când greșesc?
    cei de la depozit si cei din magazin se poarta ca doua tabere, cum ii impac
    E adevărat că oamenii se împart în tabere și dacă îi grupezi la întâmplare?
    noi si ei
    De ce ni se pare că toți ăia din orașul vecin sunt la fel?
    am unit doua echipe si vechii angajati nu-i accepta pe cei noi
    Ce ajută mai mult: un team building sau să lucreze împreună la o comandă adevărată?
    De ce se urăsc suporterii a două echipe de fotbal, deși sunt oameni la fel?
    elevii mei s-au impartit pe gasti si rad unii de altii, ce fac ca profesor?
    Cum fac o comunitate în jurul canalului meu fără să-i pun pe oameni împotriva altora?
    de ce ma simt jignit cand cineva vorbeste urat de satul meu
    Voluntarii vechi din ONG îi privesc de sus pe cei nou-veniți.
    experimentul in care au impartit baieti in grupe la intamplare si isi dadeau mai mult alor lor
    E rău să fii mândru de grupul tău?`,
  "spirala-tacerii": `
    De ce nu zice nimeni nimic la ședință și după aia bombăne toți pe hol?
    mi-e frica sa spun ce cred pe grupul de parinti ca par singurul care gandeste asa
    Am întrebat echipa dacă e cineva împotrivă. Tăcere. După o lună am aflat că jumătate nu erau de acord.
    vot secret sau mâna sus?
    Cum aflu ce cred cu adevărat angajații, nu ce cred ei că vreau să aud?
    daca toata lumea tace inseamna ca e de acord?
    De ce pare că toți gândesc la fel pe internet?
    am sters comentariul inainte sa-l postez ca toti ceilalti ziceau altceva
    E adevărat că oamenii își ascund părerea când cred că sunt puțini?
    La cursul meu, după ce vorbește primul elev, ceilalți zic la fel sau tac.
    cum il protejez pe ala care are curaj sa zica altfel in asociatia de bloc
    N-a comentat nimeni la video, oare le e frică să spună că nu sunt de acord?
    De ce o părere dispare din discuții, deși mulți încă o au?
    să pun oamenii să scrie ideile pe hârtie înainte să vorbim?`,
  "contagiune-complexa": `
    De ce află tot satul o bârfă într-o zi, dar un obicei nou nu prinde nici într-un an?
    toti stiu de cursul meu dar nimeni nu vrea sa fie primul
    Cum conving fermierii din zonă să treacă la o metodă nouă dacă fiecare zice că așteaptă să vadă la altul?
    Să-mi împrăștii reclama în tot orașul sau să prind întâi câteva familii care se cunosc între ele?
    clientii zic ca li se pare ciudat produsul si le e jena sa-l foloseasca primii
    De câți prieteni care au început deja are nevoie cineva ca să se apuce și el?
    am un ong si vreau ca oamenii din bloc sa sorteze gunoiul, de unde incep
    Un influencer mare sau zece oameni din același grup de prieteni?
    de ce provocarea mea a fost vazuta de mii de oameni dar n-a facut-o nimeni
    Copiii din clasă poartă cască la bicicletă doar dacă poartă și prietenii lor. Cum pornesc asta?
    E adevărat că o schimbare se ia din om în om ca gripa?
    cum fac sa prinda moda asta la mine in cartier
    Vreau ca frizerii din zonă să treacă pe programări online, dar nimeni nu se mișcă până nu se mișcă ceilalți.
    m-am lasat de fumat abia cand s-au lasat trei colegi deodata, e o explicatie?`,
  consistenta: `
    Dacă omul zice da la ceva mic, zice da și la ceva mare după?
    tehnica piciorul in usa
    De ce mă simt obligat să cumpăr după ce am acceptat o mostră și am zis că-mi place?
    cum fac cursantii sa se tina de promisiune, sa-i pun sa o scrie in grup?
    Mi-am anunțat pe pagină că scot un video pe săptămână, ajută că am zis-o în public?
    am semnat o petitie si acum imi cer bani, de ce imi vine greu sa refuz
    E corect să cer întâi un favor mic și după aia pe cel mare?
    Un vânzător m-a întrebat dacă îmi pasă de sănătatea copiilor și apoi n-am mai putut să zic nu.
    De ce nu-și schimbă oamenii părerea după ce au spus-o de față cu alții?
    voluntarii care au facut o ora vin si la actiunea mare?
    Cum îi cer clientului un prim pas fără să se simtă prins în capcană?
    am zis da la inceput si acum mi-e rusine sa dau inapoi
    Să le cer oaspeților să confirme cu gura lor că vin, ca să nu mai lipsească?
    Mi-au adus aminte că eu am fost de acord luna trecută. Pot să mă răzgândesc?`,
  "modelul-fogg": `
    Oamenii zic că vor să se programeze, dar nu apasă pe buton. Ce lipsește?
    cum fac sa-mi iau pastilele in fiecare zi fara sa uit
    Vreau să mă apuc de sport și nu mă apuc niciodată, de unde încep?
    abonatii uita sa intre pe curs, le trimit un memento?
    Cum mă las de statul pe telefon seara?
    De ce nu e destul că omul vrea, dacă nu-i amintește nimeni la momentul potrivit?
    cum leg un obicei nou de cafeaua de dimineata
    motivație, ușurință și semnal
    Un singur buton la finalul videoului sau mai multe variante?
    clientii promit ca lasa recenzie si nu lasa, cand e bine sa le cer?
    Mâncam dulciuri mereu când le vedeam pe masă, de când le-am pus în dulap nu mai mănânc.
    am pus un afis langa chiuveta sa se spele pe maini, chiar are efect?
    E mai bine să-i conving mai tare sau să le fac pasul mai ușor?
    copilul meu nu se spala pe dinti decat daca ii zic, cum ii fac obicei din asta`,
  "heuristica-afect": `
    De ce mi se pare sigură o afacere doar pentru că îmi place ideea?
    mi-e frica de avion dar cu masina merg linistit desi e mai periculos
    Îmi place mult mașina asta second hand, oare de-asta nu-i văd defectele?
    clientii se sperie de cuvantul chimic si nu mai vad la ce ajuta produsul
    Cum le arăt pacienților și riscurile, și foloasele, fără să-i sperii?
    E adevărat că dacă ne sperie ceva îl credem și mai puțin folositor?
    prietenul meu e indragostit de terenul ala si nu vrea sa auda ca se inunda
    de ce unii vad doar partea buna la tratamente si altii doar pericolul
    Să pun avertismentele și avantajele pe aceeași pagină sau separat?
    Investiția asta mă încântă, cum verific dacă nu e mai riscantă decât pare?
    ce ne place ni se pare sigur
    Am făcut un film despre energia nucleară și oamenii ori o iubesc, ori o văd numai pericol.
    motocicleta mi se pare mai putin periculoasa de cand mi-am luat una, e normal?
    De ce judecăm pericolul după simpatie și nu după cifre?`,
  sociometru: `
    De ce mă simt fără valoare când o poză ia puține aprecieri?
    fata mea sta numai cu ochii pe like-uri si se intristeaza
    Să ascund numărul de aprecieri de la postările mele?
    n-am fost invitata la petrecere si ma simt un nimeni
    De unde vine stima de sine, din mine sau din ce cred ceilalți?
    Am scăzut la urmăritori și parcă valorez mai puțin ca om.
    Cum fac să nu mai depindă starea mea de câte inimioare primesc?
    de ce doare asa tare cand te exclude grupul
    E adevărat că rețelele le strică adolescenților încrederea în ei?
    Ce ajută mai mult un creator la început: părerea a trei oameni sau un contor de vizualizări?
    ma compar cu altii dupa cati urmaritori au
    Vreau un grup de cursanți fără clasament, ca să nu se simtă nimeni ultimul. E o idee bună?
    dupa ce m-au laudat colegii am avut incredere in mine toata saptamana
    De ce avem atâta nevoie să fim plăcuți?`,
  "intermitenta-sociala": `
    De ce mă atrag oamenii care îmi scriu rar?
    raspunde o data la trei zile dar cand raspunde e super dulce si nu ma pot desprinde
    Să răspund repede la mesaje sau să mă las așteptat?
    Un creator pe care îl urmăresc apare din când în când și răspunde cald, iar eu stau numai cu ochii pe pagina lui.
    ba cald ba rece
    De ce mi se pare plictisitor un om care e mereu bun cu mine?
    e trauma bonding daca imi scrie doar cand are chef?
    Cum scap de cineva care mă ține agățat cu câte un mesaj drăguț pe lună?
    sa fiu mereu disponibil pentru comunitatea mea sau sa apar rar ca sa fiu dorit
    Tatăl meu era tandru doar uneori și tot după el alergam.
    De ce mă gândesc obsesiv la cineva care dispare și apoi revine?
    E manipulare când cineva îți dă atenție pe apucate?
    seful ma lauda o data pe an si ma simt in al noualea cer, de ce
    Prietenul meu e doar ocupat sau se joacă cu mine când îmi răspunde târziu?`,
  "contagiune-experiment": `
    De ce mă întristez după ce stau pe rețele și văd numai știri proaste?
    experimentul ala in care au umblat la feed-ul oamenilor fara sa le spuna
    E adevărat că starea de spirit se ia de pe internet?
    daca postez numai lucruri triste ii intristez si pe cei care ma urmaresc?
    Au voie rețelele să testeze pe noi ce ne face fericiți sau triști?
    Prietenii mei postează numai nervi și parcă mă enervez și eu.
    cat de mult ne schimba dispozitia ce vedem cand dam scroll
    Pot rețelele să ne arate intenționat mai multe postări triste?
    Vreau să fac un test pe abonații mei cu două feluri de conținut, trebuie să le zic?
    am citit ca au manipulat emotiile a sute de mii de oameni, e pe bune sau exagerat?
    Să fac clipuri vesele ca să-i înveselesc pe oameni, chiar merge?
    se ia tristetea prin postari
    Fiica mea e mai abătută după telefon, poate fi de la ce vede acolo?
    De unde știu că ce văd în flux nu a fost ales ca să mă facă să simt ceva?`,
  goodhart: `
    Le-am pus vânzătorilor țintă la număr de bonuri și acum sparg cumpărăturile în două ca să iasă cifra.
    de ce nu mai merg bine lucrurile de cand ne uitam numai la cifre
    Am ajuns să fac clipuri doar pentru vizualizări și nu mai știu ce voiam să spun.
    copilul meu invata doar pentru note, nu mai intelege nimic
    Ce să măsor la angajați ca să nu trișeze?
    E bine să dau bonus după numărul de recenzii?
    cand masura devine tinta
    Câte cifre să urmăresc la afacerea mea: una singură sau mai multe?
    profesorii predau doar ce se da la examen
    Mecanicii mei se grăbesc să bifeze cât mai multe mașini pe zi și se întorc clienții cu ele stricate.
    sa renunt de tot la statistici sau sa le tin?
    De ce un ONG ajunge să numere participanții în loc să vadă dacă i-a ajutat?
    am multe like-uri si zero vanzari, ma uit la ce nu trebuie?
    Cum pun un obiectiv în cifre fără să stric treaba adevărată?`,
  "protocol-brady": `
    De ce se distribuie așa de mult postările pline de indignare?
    ce cuvinte fac o postare politica sa fie data mai departe
    E adevărat că algoritmul iubește ura?
    sa scriu rusine in titlu sau sa scriu neutru
    Am scris un text calm despre climă și nu l-a distribuit nimeni, altul cu „e o crimă” a zburat.
    Dacă pun furie în postarea magazinului, vând mai mult?
    de ce vad numai postari cu e revoltator si e imoral
    Cum scriu despre un subiect aprins ca oamenii să judece ideea, nu doar s-o dea mai departe?
    postarile suparate ajung si la cei din tabara cealalta sau numai la ai mei?
    Cu cât crește distribuirea dacă folosesc un cuvânt moral și emoțional?
    fac documentare sociale, titlul cu nedreptate strigatoare la cer ajuta?
    Mesajele ONG-ului meu despre drepturi sunt date mai departe doar când sunt revoltate.
    De ce se încing certurile pe rețele de la un singur cuvânt?
    o postare distribuita de mii de ori chiar schimba parerea cuiva?`,
  "protocol-milgram": `
    experimentul ala cu socurile electrice si profesorul in halat
    E adevărat că 65% dintre oameni ar electrocuta pe cineva dacă li se ordonă?
    De ce fac oamenii lucruri rele când le zice un șef?
    milgram
    Câți oameni au mers până la 450 de volți?
    angajatul meu a facut o prostie si zice ca asa i s-a spus, de ce n-a refuzat
    Eu aș fi fost dintre cei care se opresc?
    cum ii spun nu unei autoritati cand imi cere ceva gresit
    A fost real experimentul cu supunerea sau s-a dovedit că e trucat?
    Vreau să fac un clip despre obediență, ce cifre sunt corecte din toate variantele?
    de ce asculta lumea de cineva doar ca pare oficial
    Chiar era orice om capabil de așa ceva sau depindea de cum era aranjată camera?
    Psihiatrii au ghicit dinainte câți vor asculta până la capăt?
    colegii mei executa orice zice directorul, chiar si cand vad ca face rau cuiva`,
  "protocol-priming": `
    E adevărat că dacă citești cuvinte despre bătrâni începi să mergi mai încet?
    experimentul cu studentii care mergeau incet pe hol
    Pot să influențez clienții pe ascuns cu niște cuvinte puse în magazin?
    am citit ca un cuvant citit in treacat iti schimba purtarea, e pe bune sau nu
    Ce s-a întâmplat când au repetat studiul cu bătrânețea?
    priming
    De ce unele experimente celebre nu mai ies când le reface altcineva?
    Trainerul de la curs ne-a zis că vorbele despre bătrânețe te încetinesc. Să-l cred?
    daca eu stiu ce rezultat vreau, pot strica testul fara sa vreau?
    Cum testez două afișe fără ca angajatul care numără clienții să știe pe care îl prefer?
    mesajele ascunse in cuvinte chiar functioneaza
    Vreau să povestesc într-un video studiul cu mersul încet, mai e valabil?
    cel care masura cu cronometrul a influentat rezultatul?
    Există totuși vreun fel de influență prin cuvinte arătate foarte scurt care e reală?`,
  "protocol-rpe": `
    Dopamina e hormonul plăcerii sau nu?
    de ce ma bucur mai mult cand primesc ceva la care nu ma asteptam
    Tot dau scroll, deși nu-mi mai place. De ce nu mă pot opri?
    de ce o surpriza mica in pachet incanta mai tare decat una anuntata
    detox de dopamina, functioneaza?
    De ce mă dezamăgește un cadou bun dacă așteptam ceva și mai bun?
    diferenta dintre a vrea si a-ti placea
    Clienții nu se mai bucură de prăjitura gratis de când o dau la fiecare comandă.
    cum fac sa nu mai verific telefonul din cinci in cinci minute, ce ma tine acolo?
    E adevărat că rețelele ne dau doze de dopamină?
    Fumez, dar nici nu-mi mai place țigara. Cum se explică?
    de ce asteptarea vacantei e mai tare decat vacanta
    Ce se întâmplă în creier când primești mai puțin decât ți s-a promis?
    urmaritorii mei stiu deja cum se termina clipurile si nu mai asteapta, ce sa schimb`,
  "aproape-ratat": `
    Mi-a lipsit un singur număr la păcănele și mi-a venit să mai joc.
    de ce vrei sa mai incerci cand ai fost la un pas
    Să fac un joc cu premii în care oamenii aproape câștigă, ca să revină?
    E adevărat că păcănelele sunt făcute să pară că era cât pe ce?
    fratele meu zice mereu ca era cat pe ce sa castige si baga alti bani
    Merge să țin lumea la clip cu „aproape am reușit” până la următorul episod?
    A rata la limită te enervează mai tare decât a pierde clar?
    am pierdut la un nivel la mustata si am stat inca o ora pe joc
    La roata norocului de pe site, să se oprească lângă premiul mare?
    butonul de stop de la pacanele chiar controleaza ceva?
    Cum îl fac pe om să continue: îi arăt că mai are puțin sau că a făcut deja un pas?
    aproape castigat
    De ce răzuim încă un loz după ce au ieșit două simboluri la fel din trei?
    promit raspunsul in clip si il las pentru data viitoare, ii tine sau ii pierd?`,
  "protocol-burger": `
    S-a mai repetat în zilele noastre experimentul cu șocurile electrice?
    daca s-ar face azi experimentul ala cu supunerea, ar iesi la fel?
    Oamenii de azi sunt mai puțin ascultători decât cei din anii '60?
    De ce s-au oprit la 150 de volți când au refăcut experimentul?
    burger 2009 obedienta
    Dacă un coleg refuză în fața tuturor, refuză și ceilalți?
    varianta moderna si etica a experimentului lui milgram
    Am făcut un clip despre obediență și cineva comentează că azi nimeni n-ar mai asculta așa.
    câți au continuat după ce omul a strigat prima oară că vrea să iasă
    E destul să vadă angajații un om care zice nu, ca să aibă și ei curaj?
    profesoara zice ca experimentul cu voltii nu se mai poate face din motive de etica, a gasit cineva o cale?
    Cum au putut cercetătorii să repete experimentul fără să traumatizeze participanții?
    70 la suta au continuat si in zilele noastre, e adevarat?
    De ce punctul în care victima protestează prima dată e așa important?`,
  "protocol-somn-amigdala": `
    De ce mă enervez din orice când n-am dormit?
    am stat toata noaptea la montaj si acum ma cert cu toata lumea
    E bine să răspund la comentarii urâte după o noapte nedormită?
    ce se intampla in creier dupa o noapte alba
    Avem bebeluș, nu dormim, și sărim unul la altul din nimic. E ceva în neregulă cu noi?
    Să iau decizia despre împrumut azi, obosit, sau mâine, după ce dorm?
    E adevărat că nesomnul te face cu 60% mai emotiv?
    dupa ture de noapte plang la orice reclama
    Am cântat la nuntă până dimineața și a doua zi m-am certat cu clientul la telefon.
    de ce pare totul mai grav cand esti nedormit
    adolescentul meu sta pe telefon pana la 3 si dimineata e imposibil, e caracterul sau somnul?
    Pot să am o discuție grea cu un angajat după ce am dormit două ore?
    lipsa de somn si nervii
    Soțul meu lucrează în schimburi și se sperie sau se supără de orice.`,
  "protocol-zambet": `
    Dacă zâmbești forțat, te simți mai bine?
    experimentul cu pixul tinut in dinti
    Să-mi pun angajatele să zâmbească la clienți ca să aibă și ele o stare mai bună?
    zambeste si o sa fii fericit, e adevarat sau povesti
    Am văzut un clip că dacă ții un creion între dinți te înveselești. Merge?
    cat de mult ajuta sa zambesti in oglinda dimineata
    Poate un zâmbet să te scoată din depresie?
    Când mă strâmb a râs înainte de filmare parcă îmi trece supărarea. E ceva real?
    fata ne schimba starea sau starea ne schimba fata?
    Ce a mai rămas din teoria că expresia feței îți dă emoția?
    trainerul ne pune sa ranjim cinci minute inainte de program, are vreun rost?
    Pot să promit la curs că zâmbetul voit schimbă dispoziția?
    zambet prefacut
    am incercat trucul cu pixul in gura si n-am simtit nimic`,
  "protocol-halo": `
    De ce ni se pare mai frumos un om care se poartă cald cu noi?
    daca clientul ma place, ii place si munca mea?
    La interviu mi-a plăcut de el din prima și i-am dat note mari la toate.
    efectul de halou
    Accentul meu îi deranjează pe oameni sau îi deranjează că par rece?
    de ce ma enerveaza totul la cineva pe care nu-l suport, si cum vorbeste si cum merge
    Cum notez corect elevii pe care îi simpatizez?
    profesor simpatic, note mai bune la evaluare?
    Suntem conștienți când simpatia ne schimbă judecata despre un om?
    Să fiu serios sau cald în clipurile mele, ca să placă și felul cum vorbesc?
    juriu la un concurs de prajituri si o stiu pe una din concurente, cum fac sa fiu corect
    E adevărat că o impresie bună le acoperă pe toate celelalte?
    Cum compar candidații la angajare fără să mă ia valul de la prima impresie?
    o clienta a zis ca sunt antipatica si de atunci nu-i mai place nici tunsoarea`,
  "protocol-neajutorare": `
    De ce renunță oamenii după ce au încercat de multe ori și nu s-a schimbat nimic?
    experimentul cu cainii care nu mai fugeau de curent
    neajutorarea invatata
    Elevul meu nici nu mai încearcă la matematică, zice că oricum pică.
    angajatii nu mai propun nimic, ca oricum nu conteaza ce zic ei
    Cum îl fac pe cineva să creadă iar că ce face el contează?
    postez de un an si nimic nu are efect, mi-a disparut cheful de tot
    E adevărat că neajutorarea se învață?
    Durerea îi face pe oameni să cedeze sau faptul că nu o pot opri?
    cineva care a trecut prin multe necazuri nu mai lupta, chiar cand are o iesire
    Se poate spune că un om deprimat e ca acei câini din experiment?
    Beneficiarii ONG-ului nostru nu mai vin să ceară ajutor, au fost refuzați peste tot.
    Ce primă reușită mică îi dau unui cursant care s-a lăsat păgubaș?
    Fermierul vecin a pierdut trei recolte la rând și nu mai vrea să încerce nici cu irigații.`,
  "protocol-ikea": `
    De ce ținem așa mult la mobila pe care am montat-o noi?
    sa-i las pe clienti sa-si decoreze singuri tortul sau sa-l dau gata?
    Aș vrea să vând kituri de făcut lumânări acasă, plătește lumea mai mult dacă le face cu mâna ei?
    am facut un gard cu mana mea si nimeni nu vrea sa-mi dea pretul pe care il cer
    efectul ikea
    Cât să-l las pe om să-și personalizeze produsul fără să-l obosesc?
    Fiul meu nu se desparte de jucăria strâmbă pe care a construit-o el.
    De ce cred meșterii că obiectele lor fac mai mult decât dau cumpărătorii?
    clientii isi aleg singuri culoarea si bilelele la bratara, creste valoarea in ochii lor?
    Dacă omul nu termină de montat, îi mai place produsul?
    atelier de ceramica: sa plece cu vaza terminata sau pe jumatate?
    E adevărat că munca pusă într-un lucru ți-l face mai drag?
    vand casa renovata de mine si toti zic ca e prea scumpa
    Să trimit coșul cadou gata făcut sau să-l compună clientul?`,
  "creier-politic": `
    De ce nu-l pot convinge pe tata cu dovezi că politicianul lui a mințit?
    sustinatorii unui candidat ii iarta orice
    I-am arătat cifrele și s-a supărat și mai tare pe mine.
    ce se intampla in creier cand auzi ceva rau de omul pe care il votezi
    Cum vorbesc cu cineva din tabăra cealaltă fără să ne certăm la masă?
    e adevarat ca la politica nu mai gandim rational?
    De ce vedem minciunile celorlalți, dar nu și pe ale candidatului nostru?
    Fac un documentar despre alegători, încep cu fapte sau cu povestea unui om?
    Prietena mea găsește mereu o scuză pentru partidul ei.
    votam cu capul sau cu inima
    Un tabel cu dovezi sau o poveste, dacă vreau să mă asculte un susținător înfocat?
    de ce simt ca ma ataca pe mine cand cineva imi critica votul
    Oamenii care votează altfel sunt proști sau e altceva la mijloc?
    am citit de un studiu cu partizani bagati in scaner, ce au gasit?`,
  "psihologia-multimilor": `
    De ce fac oamenii în grup lucruri pe care singuri nu le-ar face?
    la meci oameni linistiti ajung sa sparga scaune
    E adevărat că mulțimea e mereu proastă?
    gustave le bon
    Merită citită cartea aia veche despre psihologia mulțimilor sau e depășită?
    lumea imbulzita la reducere se calca in picioare, cum previn asta la magazin
    De ce scriu oamenii lucruri așa urâte când au cont fără nume?
    Organizez un concert în aer liber, cum fac să nu scape publicul de sub control?
    in grup ne pierdem mintile?
    Pe pagina mea s-au adunat zeci de oameni să înjure pe unul singur. Cum îi opresc?
    ce schimba daca pun camere si reguli la intrare la festivalul din sat
    Omul din mulțime devine altcineva sau doar simte că are voie?
    elevii sunt cuminti unul cate unul, dar toti la un loc sunt de nestapanit
    Ajunge un singur om care zice „opriți-vă” ca să se rupă valul?`,
  "model-euristic": `
    Citesc clienții toată descrierea sau se uită doar câte stele are?
    text lung cu argumente sau scurt cu parerea unui expert?
    De ce cred unii un mesaj doar pentru că e lung și pare documentat?
    cand conteaza ce spui si cand conteaza cine spune
    Cum fac un client neinteresat să mă asculte măcar un minut?
    Vând centrale termice: pun detaliile tehnice sau spun că le recomandă instalatorii?
    oamenii se iau dupa cati sunt de acord si nu dupa argumente, mereu?
    Pun întâi argumentul cel mai tare sau îl las la final?
    am scris o oferta foarte buna si omul a intrebat doar cine mai lucreaza cu mine
    E adevărat că dacă nu te interesează subiectul te iei după cine vorbește?
    pentru un produs ieftin mai are rost sa explic atatea?
    Cum îi fac pe elevi să gândească la argumente, nu să zică „așa a zis profesorul”?
    Vreau ca oamenii să cântărească bine înainte să aleagă un curs scump, ce îi întreb?
    de ce aceeasi reclama convinge pe unul cu date si pe altul cu o fata cunoscuta`,
  "ivy-lee": `
    Cine a inventat comunicatul de presă?
    mai are rost sa trimit comunicat la ziare in ziua de azi
    A apărut un scandal cu firma mea, dau un comunicat sau tac?
    ivy lee
    Cum și-au curățat imaginea marile companii după scandaluri, acum o sută de ani?
    comunicatul firmei spune ca totul e in regula, cum imi dau seama daca ascund ceva
    Pensiunea noastră a avut o problemă cu mâncarea și a ajuns în presă. Ce scriem ziariștilor?
    cum a ajuns rockefeller sa fie vazut bine de lume
    Ajunge un comunicat sau trebuie să arăt și actele?
    fac un video despre inceputurile relatiilor publice, de la cine pornesc?
    Ziarele copiază pur și simplu ce le trimit firmele?
    ONG-ul e acuzat că a cheltuit aiurea banii, ce punem lângă declarația oficială?
    rivalul lui bernays, cum il chema
    Declarația de presă e transparență sau spălare de imagine?`,
  schein: `
    Cum funcționează spălarea pe creier?
    sora mea a intrat intr-un grup si nu mai gandeste cu capul ei
    Cum îmi dau seama dacă un grup mă ține cu forța, deși zice că sunt liber să plec?
    ce le-au facut prizonierilor americani de si-au schimbat convingerile
    Poate cineva să-ți schimbe convingerile dacă nu te lasă să pleci?
    la cursul asta de dezvoltare personala ne tin inchisi trei zile si ne pun sa ne marturisim greselile, e normal?
    E adevărat că oamenii pot fi reprogramați?
    reforma gandirii
    Un prieten nu poate spune nu în comunitatea lui fără să fie pedepsit de toți.
    fac un documentar despre secte, cum explic ca oamenii raman acolo
    Cum mă apăr când toți din jur mă presează și depind de ei pentru bani și casă?
    controlul recompenselor si presiunea grupului pot schimba un om?
    Merge spălarea creierului și când omul poate pleca oricând?
    cum il ajut pe cineva sa-si pastreze o portita de iesire dintr-un grup care il controleaza`,
  "triada-intunecata": `
    Cum îmi dau seama dacă partenerul de afaceri e manipulator?
    triada intunecata
    Un om foarte fermecător mi-a promis marea cu sarea și nu vrea să semneze nimic.
    e psihopat fostul meu?
    Care e diferența între narcisic, machiavelic și psihopat?
    cum ma apar de cineva care minte frumos si se foloseste de oameni
    Pot să aflu din mesaje dacă cineva e narcisist?
    asociatul meu e sarmant cu clientii si pe mine ma toarna pe la spate
    E adevărat că mulți șefi sunt psihopați?
    Un client mare, foarte simpatic, tot amână contractul scris. Să am încredere?
    test de narcisism de pe internet, inseamna ceva?
    De ce ne păcălesc tocmai cei mai simpatici?
    seful meu manipuleaza pe toata lumea, are o boala sau asa e el
    Am fost înșelat de un om care părea cel mai de treabă. Ce fac altfel data viitoare?`,
  "adancime-explicativa": `
    Credeam că știu cum funcționează frigiderul până m-a întrebat copilul.
    de ce ma blochez cand trebuie sa explic ceva ce credeam ca stiu
    Cum verific dacă am înțeles cu adevărat lecția sau doar mi se pare cunoscută?
    am citit cursul de trei ori, il stiam, si la examen n-am putut sa explic nimic
    De ce au oamenii păreri așa sigure despre lucruri pe care nu le pot explica?
    stii cum merge un fermoar?
    Fac clipuri în care explic lucruri, cum văd dacă nu cumva nici eu nu le înțeleg?
    Un client îmi spune el mie, instalator, cum merge centrala, dar când îl întreb nu știe.
    sa-l pun pe elev sa-mi explice cu vorbele lui ajuta?
    E adevărat că ne credem mai pricepuți decât suntem până ne pune cineva să explicăm?
    stiu cum se numeste fenomenul dar nu stiu cum functioneaza
    Angajatul nou zice că a înțeles aparatul. Cum mă asigur înainte să-l las singur?
    iluzia ca intelegi
    Cum îl fac pe un sfătos să vadă singur că nu știe chiar tot, fără să-l jignesc?`,
  "protocol-nocebo": `
    Pot să am dureri doar pentru că am citit prospectul?
    ma dor muschii de la pastila de colesterol sau mi se pare
    efectul nocebo
    De ce au oamenii reacții adverse și la pastile fără nimic în ele?
    mama a oprit statina ca zice ca-i face rau, chiar de la ea era?
    E adevărat că dacă te aștepți la efecte secundare, le simți?
    am citit reactiile adverse si dupa o ora le aveam pe toate
    Cum le vorbesc pacienților despre efecte adverse fără să le provoc prin ce spun?
    studiul cu statina, placebo si luni fara pastila
    Simptomele de la medicament sunt inventate sau sunt adevărate?
    tatal meu are ameteli de cand ia tratamentul, dar le avea si inainte, cum stim?
    Fac un video despre frica de medicamente, există un test unde pastila falsă a dat aceleași simptome?
    placebo poate sa-ti faca si rau?
    Să nu mai citesc deloc foaia din cutia de medicamente?`,
  "protocol-flow": `
    De ce uit de timp când lucrez la ceva greu care îmi place?
    starea de flow
    Sunt mai fericit la atelier decât în concediu, e ceva în neregulă cu mine?
    ma plictisesc la munca, e prea usor ce fac, cum ma simt mai bine
    E adevărat că ne simțim mai bine în timpul liber decât la serviciu?
    cand montez clipuri intru intr-o stare in care nu mai aud nimic
    Cum dau angajaților sarcini nici prea grele, nici prea ușoare?
    stau toata duminica pe canapea si seara ma simt tot prost
    Cum aleg piese pentru elevul meu la chitară ca să nu se plictisească și nici să nu se sperie?
    De ce mă simt bine când e greu, dar mă pricep?
    am studiat fericirea la munca vs acasa, unde sunt oamenii mai multumiti?
    Scrollul de o oră se pune la relaxare bună?
    ce ma ajuta sa fiu absorbit de ce fac
    Tâmplarii mei sunt cei mai mulțumiți la comenzile complicate, nu la cele simple. De ce?`,
  "protocol-maslow": `
    Piramida nevoilor e dovedită științific?
    maslow
    E adevărat că nu te poți gândi la dezvoltare personală dacă n-ai bani de mâncare?
    care sunt cele cinci nevoi ale omului
    La cursul de marketing mi-au arătat triunghiul cu nevoi, chiar mă pot baza pe el?
    copiii vin flamanzi la scoala, are sens sa le cer sa invete?
    Trebuie să fie împlinite pe rând nevoile sau pot sări peste una?
    Artiști săraci care creează orice ar fi, asta nu contrazice piramida?
    angajatii vor salariu mai mare sau respect, ce vine primul?
    A desenat Maslow piramida?
    Ajutăm familii nevoiașe: începem cu mâncare și adăpost sau cu cursuri?
    ce e autoactualizarea si cand ajungi la ea
    Ce experiment a făcut Maslow ca să iasă ierarhia?
    vreau sa fac un clip despre nevoile de baza, ce pot spune sigur si ce nu`,
  "protocol-vygotsky": `
    De la ce vârstă înțelege copilul noțiuni abstracte?
    fiica mea de 8 ani stie definitia pe de rost dar nu intelege ce inseamna
    Cât să-l ajut la teme: îi arăt primul pas sau îl las singur?
    zona proximei dezvoltari
    De ce la adolescență încep copiii să gândească altfel?
    Predau engleză la copii mici și nu prind regulile de gramatică, e prea devreme?
    daca ii arat de o suta de ori cum se face, de ce tot nu intelege?
    E adevărat că un copil nu gândește în concepte până pe la 12-13 ani?
    elevul meu copiaza rezolvarea perfect si la problema urmatoare se blocheaza
    Învață copilul doar imitându-ne?
    vigotski ala cu invatarea la copii
    Ce poate face azi cu ajutor, va putea face mâine singur?
    fac clipuri educative pentru copii de 7 ani, pot folosi idei abstracte sau numai exemple?
    Cum aflu ce e pregătit copilul să învețe acum și ce e încă prea greu?`,
  "control-executiv": `
    De ce știu exact ce am de făcut și tot fac altceva, mai ușor?
    ma apuc de facturi si ma trezesc ca fac cu totul altceva
    E adevărat că voința e ca un rezervor care se golește până seara?
    cum fac sa ma tin de regula mea cand clientul insista sa ii las mai ieftin
    Mi-am propus să nu mai accept lucrări peste program, dar gura zice da înainte să apuc să mă gândesc.
    de ce cedez seara la dulciuri desi dimineata eram hotarat
    Unde să-mi scriu regula ca să o și respect: în agendă sau chiar lângă casa de marcat?
    cum imi tin mintea la un singur scop toata ziua
    După o noapte nedormită nu mă pot abține de la nimic. E lipsă de caracter?
    lobul frontal chiar decide ce fel de om esti?
    Autocontrolul se antrenează sau te naști cu el?
    am zis ca nu mai fumez in pauza si mana s-a dus singura la pachet
    Cum scap de obiceiul vechi când am învățat angajații o metodă nouă de lucru?
    vointa sau sa ascund tentatia din fata ochilor?`,
  reconsolidare: `
    Se poate șterge o amintire urâtă din cap?
    de fiecare data cand povestesc o intamplare parca se schimba putin
    E adevărat că o amintire se modifică atunci când ți-o aduci aminte?
    cum scap de frica de caini ramasa din copilarie
    După accident mi-e teamă să mai conduc. Pot să uit ce s-a întâmplat?
    am vazut o reclama la o terapie care promite ca iti sterge trauma, e pe bune?
    Copilul s-a speriat la dentist și acum nu mai vrea să intre în cabinet. Cum îi trece teama?
    e bine sa tot rascolesc o amintire dureroasa sau o las in pace?
    Teama veche dispare de tot sau doar înveți ceva nou peste ea?
    sterg trecutul sau ma obisnuiesc treptat cu ce ma sperie
    De ce îmi revine frica de înec deși credeam că am scăpat de ea?
    creierul salveaza din nou amintirile cand le scoti la suprafata?
    Fac un documentar despre traume și cineva zice că amintirile pot fi rescrise. Cât e adevărat?
    exista pastila sau metoda care sa stearga amintirile ca in filme?`,
  "sine-narativ": `
    De ce îmi fuge mintea la trecut și la viitor când nu fac nimic?
    tot imi zic ca nu sunt om de vanzari, cum schimb povestea asta despre mine
    Cum ajung să mă văd ca fotograf adevărat, nu ca unul care se joacă cu aparatul?
    ma gasesc pe mine sau ma construiesc?
    La volan sau la duș mă trezesc că îmi derulez viața în cap. Ce face creierul atunci?
    mi-am spus toata viata ca sunt dezordonat, se mai poate schimba?
    Întâi cred despre mine că pot și apoi fac, sau invers?
    ce inseamna de fapt sa te regasesti
    După ce am închis atelierul nu mai știu cine sunt.
    de ce ne spunem mereu povesti despre noi insine
    E adevărat că identitatea e doar o poveste pe care ne-o repetăm?
    m-am lasat de sport de atatea ori ca ma consider lenes, de unde incep
    Vreau să fac un film despre cum își povestesc oamenii propria viață. De ce simt nevoia asta?
    afirmatiile in oglinda te schimba sau conteaza ce faci zi de zi?`,
  confirmare: `
    De ce văd doar dovezile care îmi dau dreptate?
    am hotarat ca reclama merge si acum gasesc numai semne ca merge
    Cum verific dacă ideea mea de afacere e bună fără să mă mint singur?
    tata cauta pe net doar articole care zic ce crede el deja
    Am o bănuială despre un angajat și tot ce face mi se pare că o confirmă.
    cum fac sa nu aleg doar interviurile care se potrivesc cu ideea filmului meu
    De ce, când cineva îmi arată un caz contrar, zic imediat că e o excepție?
    cine sa imi caute greselile din plan inainte sa bag banii
    Mecanicul a zis din prima că e bateria și n-a mai căutat altceva. De ce facem asta?
    mi-am facut o parere despre client din prima si nu mai vad altceva
    E normal să cer mai multe dovezi când nu-mi convine concluzia?
    citesc recenzii doar ca sa imi confirm ca am ales bine
    Cum îmi testez o părere înainte să mă bazez pe ea?
    perseverenta sau incapatanare, cum imi dau seama ca ma insel?`,
  "memorie-falsa": `
    Pot să-mi amintesc clar ceva ce nu s-a întâmplat niciodată?
    eu si sotia ne amintim complet diferit aceeasi cearta
    Clientul jură că i-am promis alt preț. Minte sau chiar așa ține minte?
    doi martori spun acelasi lucru, inseamna ca e adevarat?
    E adevărat că poți băga o amintire în capul cuiva doar prin cum pui întrebarea?
    cum iau interviu unui batran pentru documentar fara sa ii pun vorbe in gura
    Dacă cineva povestește cu multe detalii și e foarte sigur pe el, îl pot crede?
    am o amintire din copilarie dar mama zice ca nu a fost asa
    De ce după ce discutăm împreună ne amintim toți la fel?
    sa notez ce am vorbit cu clientul imediat sau mai tarziu?
    S-a spart un geam la pensiune și fiecare angajat povestește altfel. Pe cine întreb și cum?
    de ce tin minte lucruri doar din poze si din ce mi-au povestit ai mei
    Martorii oculari greșesc des?
    ne amintim cu totii gresit o replica din film, cum se poate?`,
  "gandire-grup": `
    La ședință toți dau din cap, iar apoi pe hol aflu că nu erau de acord.
    de ce nimeni nu imi spune cand am o idee proasta
    Cum îi fac pe angajați să spună ce nu le place la plan?
    patronul sa isi spuna parerea primul sau ultimul in sedinta?
    Suntem o echipă foarte unită, dar am luat o decizie groaznică împreună. Cum s-a ajuns aici?
    cine zice altceva la noi in firma e privit ca tradator
    Ne-am grăbit cu toții să aprobăm meniul nou și nimeni n-a ridicat o problemă.
    cum fac sa aud si obiectiile la consiliul asociatiei
    E bine să pun pe cineva anume să critice proiectul?
    toata echipa de filmare vedea ca scena nu merge si nimeni n-a zis nimic
    De ce tac oamenii când văd că grupul merge spre o greșeală?
    sa cer parerile in scris inainte de sedinta sau le discutam direct
    Mi-e teamă să-mi contrazic colegii ca să nu stric atmosfera.
    oameni destepti care iau impreuna o hotarare proasta, cum se explica?`,
  "ratiune-identitara": `
    De ce oameni foarte deștepți cred prostii și le mai și apără bine?
    cu cat ii aduc mai multe dovezi fratelui meu cu atat se incapataneaza mai tare
    Cum vorbesc cu cineva pentru care subiectul ține de cine este el?
    cine ar trebui sa le spuna fermierilor din sat ca metoda veche nu mai e buna, eu sau unul de-al lor?
    Un profesor universitar din familie găsește argumente perfecte pentru orice crede gașca lui.
    scoala multa te face mai obiectiv sau doar te certi mai bine?
    ONG-ul nostru vine cu fapte clare, dar oamenii simt că le atacăm felul de a fi.
    de ce o discutie despre mancare ajunge sa fie despre ce fel de om esti
    Pot să schimb părerea cuiva fără să-l fac să-și trădeze grupul?
    m-am certat la masa de familie desi aveam toate argumentele
    De ce apărăm cu dinții ce crede gașca noastră?
    cum prezint un subiect sensibil in clip fara sa se simta atacati cei din cealalta tabara
    E adevărat că inteligența nu te ferește de păreri strâmbe?
    de la ce valoare comuna pornesc cand vorbesc cu oameni care gandesc altfel`,
  inoculare: `
    Cum îmi pregătesc copilul să nu cadă în plasa celor care îl vor păcăli?
    sa le spun clientilor dinainte ce o sa zica concurenta despre mine?
    E adevărat că te poți vaccina împotriva minciunilor de pe internet?
    bunica crede orice telefon cu premii, cum o invat sa se fereasca din timp
    Credeam ceva de o viață și primul om care m-a contrazis m-a lăsat fără replică.
    cum ii pregatesc pe elevi sa recunoasca trucurile din reclame
    E mai bine să previi o minciună sau să o dezminți după ce s-a răspândit?
    angajatii mei de la vanzari se blocheaza la prima obiectie mai dura
    Vreau să fac clipuri scurte care arată cum funcționează manipularea. Ajută la ceva?
    sa pomenesc eu primul criticile care mi se aduc sau sa tac?
    Cum fac o convingere să reziste când o să fie atacată?
    adolescentul meu nu a auzit niciodata parerea opusa, e bine sau rau?
    Voluntarii noștri vor auzi zvonuri urâte despre asociație. Ce le spun de dinainte?
    jocurile alea in care inveti sa recunosti stirile false chiar functioneaza?
    Cum recunosc o manipulare?
    cum ma apar de cei care ma manipuleaza
    Cum îmi dau seama că cineva încearcă să mă manipuleze?`,
  "deturnare-amigdala": `
    De ce dau share la nervi și abia pe urmă verific?
    e adevarat ca atunci cand te enervezi creierul se opreste?
    Am citit că o parte din creier preia comanda când ți-e frică. Cât e adevărat?
    cum fac sa nu mai distribui postari care ma infurie
    M-a înfuriat o știre, am trimis-o la toată familia și era o prostie.
    postarile care sperie lumea vand mai bine?
    Ce să mă întreb înainte să dau mai departe ceva care m-a scos din sărite?
    amigdala din creier ne face sa cumparam?
    Un trainer zice să apăs pe butonul fricii din creierul clientului. Există așa ceva?
    de ce cand mi-e frica vad numai pericolul si nimic altceva
    Scriu un anunț despre un pericol real în cartier. Cum îl scriu ca oamenii să nu intre în panică?
    creierul reptilian preia controlul la furie sau e o poveste?
    Pot să gândesc limpede când sunt furios?
    m-am aprins la un comentariu si am dat mai departe fara sa ma uit la sursa`,
  "incertitudine-mesaj": `
    Mi-a văzut mesajul și nu răspunde de două ore.
    de ce ma doare mai tare cand a citit si tace decat cand nu a deschis deloc
    Clienta a dat seen la ofertă și nimic. Ce fac?
    sa dezactivez confirmarea de citire la mesajele firmei?
    Cum le spun clienților când răspund, ca să nu se supere că am citit și am tăcut?
    mi-a dat seen si a plecat
    Verific telefonul din cinci în cinci minute să văd dacă mi-a scris înapoi.
    daca nu raspunde inseamna ca nu ii pasa?
    E un joc de manipulare când cineva îți citește mesajul și te lasă așa?
    am citit mesajul unui client si am uitat sa raspund, acum e suparat
    Prietena mea se supără dacă văd ce scrie și nu răspund imediat.
    ce scriu cand am vazut mesajul dar nu pot raspunde acum
    Cele două bifuțe albastre îmi strică toată seara.
    las clientul pe citit pana maine sau ii zic ca revin?`,
  "dezvoltare-adolescent": `
    De ce fiul meu de 14 ani ascultă de prieteni și nu de mine?
    fata mea face prostii doar cand e cu gasca
    Cum îi conving pe elevi să nu fumeze: îi sperii sau le arăt că majoritatea colegilor nu o fac?
    adolescentii risca mai mult cand ii privesc prietenii?
    Băiatul conduce cuminte cu mine și ca nebunul când are prieteni în mașină.
    de ce la 15 ani conteaza atat de mult ce zic ceilalti
    E o fază sau l-am crescut prost dacă se ia după anturaj?
    la ce varsta se maturizeaza creierul
    Organizez o tabără pentru liceeni. Cum fac ca grupul să tragă în sus, nu în jos?
    copilul e obsedat de cate like-uri ia fata de colegi
    Pot adolescenții să judece bine singuri sau nu?
    face orice ca sa fie acceptat de cei de varsta lui
    Fac clipuri pentru liceeni. Pe cine pun să vorbească, un adult sau unul de vârsta lor?
    presiunea grupului la adolescenti, cum lucrez cu ea ca profesor`,
  "dismorfie-filtru": `
    Fiica mea nu mai vrea nicio poză fără filtru.
    de ce ma vad urata in oglinda dupa ce ma uit la pozele editate
    Sunt fotograf. Cât retușez fața clientei fără să-i fac rău?
    a venit o clienta la salon cu poza ei cu filtru si vrea sa arate asa
    E adevărat că filtrele te fac să-ți urăști fața?
    snapchat dysmorphia e o boala adevarata?
    Mă filmez doar cu efectul de înfrumusețare și mi-e jenă să apar altfel.
    filtru sau fata mea naturala in clipuri?
    Tinerii cer operații ca să semene cu selfie-ul lor?
    camera telefonului imi netezeste singura pielea, e o problema?
    De ce mi se pare că am nasul mare de când folosesc aplicații de editat poze?
    cum ii explic unei fete de 12 ani ca nimeni nu arata ca in pozele alea
    La cabinetul stomatologic vin oameni cu zâmbetul modificat pe telefon și îl vor la fel.
    ma joc cu filtrele, e ceva in neregula cu mine?`,
  streak: `
    De ce intru în aplicație doar ca să nu-mi pierd zilele la rând?
    am 200 de zile la rand la lectia de engleza si nu mai invat nimic
    Copilul plânge că i s-a stins focul cu prietena din aplicație.
    am ratat o zi si m-am lasat de tot
    Vreau să le dau cursanților mei puncte pentru zile consecutive. E bine sau rău?
    cum fac sa nu renunte omul dupa ce a sarit peste o zi
    Postez zilnic de trei luni și mi-e frică să fac o pauză, ca să nu stric seria.
    sa numar zilele la rand sau cat am lucrat de fapt?
    De ce mă simt vinovat când întrerup un lanț de zile?
    ma tin de sport doar ca sa nu rup sirul
    Aplicațiile cu serii zilnice te ajută să înveți sau te țin prizonier?
    provocarea de 30 de zile functioneaza?
    Fata mea trimite poze negre la miezul nopții ca să nu piardă flăcările.
    pun o zi de gratie in programul de fidelitate cu vizite la rand?`,
  phubbing: `
    Soțul stă pe telefon când îi vorbesc.
    cum fac sa nu mai stea toti cu ochii in telefon la masa
    De ce mă simt dat la o parte când omul din fața mea se uită în ecran?
    vorbesc cu clientul si imi suna telefonul, raspund sau il las?
    Am observat că vânzătoarea scrie pe telefon când intră lumea în magazin. Cât strică asta?
    exagerez daca ma supar ca se uita pe telefon cand iesim la cafea?
    Copilul îmi zice că eu sunt mereu pe telefon.
    ii spun de fata cu toti sa lase telefonul sau punem o regula acasa?
    La întâlnirea cu mirii să țin telefonul pe masă sau în geantă?
    prietena mea butoneaza cand ii povestesc ceva important
    Pun coș pentru telefoane la intrarea în restaurant, e o idee bună?
    cum ii zic frumos sa puna telefonul deoparte fara sa iasa cearta
    Strică telefonul relația de cuplu?
    sedinta in care toti se uita in telefoane`,
  "aparare-feed": `
    Cum scap de statul ore în șir pe clipuri scurte?
    deschid telefonul un minut si ma trezesc dupa o ora
    Ce notificări să las pornite și pe care să le opresc?
    n-am vointa sa ma las de derulat, ce fac concret?
    Lucrez la calculator și mă pierd pe rețele din jumătate în jumătate de oră.
    sa sterg aplicatia sau sa imi pun limita de timp?
    Cum opresc videoclipurile care pornesc unul după altul?
    trebuie sa postez pentru firma dar raman blocat in feed
    E de ajuns să fiu hotărât ca să stau mai puțin pe telefon?
    vreau sa dorm si tot dau cu degetul in sus
    Am nevoie de reguli simple ca să nu mă mai înghită telefonul.
    de cate ori pe zi ar trebui sa verific telefonul
    Ce schimb în setări ca să nu mai fiu tras înapoi în aplicație?
    cum ma feresc de scroll fara sa renunt la internet`,
  "protocol-orben": `
    Chiar strică ecranele fericirea copiilor?
    cate ore pe telefon sunt prea multe pentru un adolescent
    Ce îi face mai rău fetei mele: telefonul sau faptul că doarme prost?
    e adevarat ca tableta deprima copiii?
    Citesc peste tot că rețelele distrug o generație. Ce arată studiile mari?
    ii iau telefonul sau ma uit intai daca e hartuit la scoala?
    Sunt diriginte și părinții dau vina pe calculator pentru tot. Au dreptate?
    studiul ala cu ecranele si adolescentii cu 0,4 la suta
    Fac un documentar despre copii și tehnologie și nu vreau să exagerez pericolul.
    timpul petrecut pe ecran cat conteaza cu adevarat pentru starea copilului
    Fiul meu e trist și stă mult pe jocuri. De la jocuri e trist?
    micul dejun si somnul conteaza mai mult decat telefonul?
    Merită să ne certăm zilnic pentru orele de telefon?
    nepotul sta pe net toata ziua, sa ma ingrijorez?`,
  "protocol-stanford": `
    experimentul ala cu inchisoarea
    E adevărat că studenții puși gardieni au devenit cruzi de la sine?
    experimentul cu gardieni si detinuti a fost trucat?
    Dacă îi dai omului o uniformă și putere, devine automat rău?
    am vazut filmul despre experimentul din inchisoare, cat e adevarat din el?
    Pot să pomenesc studiul cu închisoarea din subsolul universității într-un curs sau e discreditat?
    zimbardo a mintit?
    Le-a spus cineva gardienilor cum să se poarte?
    l-am facut sef de tura si a inceput sa tipe la toti, functia il schimba?
    Profesoara de psihologie ne-a predat experimentul cu deținuții ca pe un fapt dovedit.
    ce s-a intamplat de fapt la stanford in 1971
    Situația îl strică pe om sau i s-a cerut să se poarte așa?
    de ce nu mai e crezut studiul cu studentii inchisi in pivnita
    Vreau să fac un clip despre cum puterea corupe. Folosesc experimentul cu închisoarea sau nu?`,
  "protocol-numeracy": `
    De ce le arăt cifre clare și tot nu mă cred?
    am pus statistica in clip si fiecare a inteles ce a vrut
    Cei buni la matematică sunt mai obiectivi?
    contabilul meu stie numere dar cand nu ii convine rezultatul le citeste stramb
    Aceleași date, două concluzii opuse. Cum se poate?
    cine sa prezinte cifrele ca sa fie crezute, noi sau cineva de-ai lor?
    ONG-ul nostru are un raport plin de procente și oamenii din tabăra opusă îl resping.
    cum arat un procent ca sa il inteleaga si cine nu e bun la numere
    De ce verific calculele doar când nu-mi place ce iese?
    graficele conving pe cineva care crede deja altceva?
    Un inginer din familie citește greșit un tabel simplu doar pentru că îl contrazice.
    mai multe date sau alta sursa?
    E de ajuns să învățăm copiii statistică, ca să nu mai fie părtinitori?
    am dat numarul corect intr-o discutie aprinsa si n-a schimbat nimic`,
  "protocol-arnsten": `
    De ce mi se golește mintea la examen când am emoții mari?
    la nunta m-am stresat si am uitat versurile pe care le stiam de ani de zile
    E bine să iau decizii când sunt sub presiune?
    putin stres ajuta sau strica?
    Când e coadă la tejghea, uit ce aveam de făcut și încep să greșesc.
    sub stres fac totul din reflex si pierd firul
    E adevărat că stresul îți oprește creierul?
    cum pregatesc echipa din bucatarie pentru ora de varf ca sa nu se blocheze
    Am semnat un contract într-o zi nebună și acum regret.
    ma blochez in fata camerei cand se aprinde lumina rosie
    Să fac o listă cu pași pentru urgențe sau mă bazez pe ce țin minte?
    de ce unii lucreaza mai bine cu termenul in ceafa
    Un client a țipat la mine și n-am mai știut să răspund nimic.
    ce se intampla in cap cand esti foarte stresat`,
  "efect-adormit": `
    Unde pun avertismentul în clip: la început, la sfârșit sau în descriere?
    am zis la final ca e doar o parere si lumea a retinut doar afirmatia
    De ce ajung să cred după o lună ceva ce citisem pe un site dubios?
    tin minte informatia dar nu mai stiu de unde o am
    E de ajuns să scriu în descriere că e publicitate sau că nu e sfat medical?
    dezmintirea venita dupa mai ajuta la ceva?
    Uităm cine a zis ceva și rămânem doar cu ce a zis?
    un barfitor mi-a spus ceva, nu l-am crezut, iar acum parca il cred
    Pun limitele produsului lângă promisiune sau jos cu litere mici?
    mesajul de la o sursa proasta poate convinge mai tarziu?
    Am un documentar cu un martor nesigur. Când îi avertizez pe spectatori?
    steluta cu conditii in josul afisului, o citeste cineva?
    De ce lumea ține minte reclama mincinoasă și uită că a fost demascată?
    avertisment separat sau in aceeasi fraza cu afirmatia`,
  "protocol-latane": `
    De ce nu sare nimeni în ajutor când e lume multă în jur?
    daca mi se face rau pe strada cum cer ajutor ca sa ma ajute cineva
    E adevărat că trecătorii stau și se uită fără să intervină?
    am cerut pe grup ajutor pentru mutat mobila si n-a raspuns nimeni
    Scriu tuturor voluntarilor că am nevoie de oameni și toți așteaptă să se ofere altul.
    cum e cu efectul martorului, mai e valabil?
    Unui copil i s-a făcut rău în parc și toți ne uitam unii la alții.
    cer ajutorul tuturor sau aleg un singur om?
    Oamenii chiar nu mai au suflet sau cineva totuși intervine la o bătaie?
    in magazin toti angajatii vad balta de pe jos si nimeni nu o sterge
    Predau prim ajutor. Cum îi învăț să ceară ajutor din mulțime?
    cu cat sunt mai multi martori cu atat ajuta mai putini?
    Am postat pentru o strângere de fonduri și toată lumea a crezut că donează alții.
    povestea femeii ucise in timp ce vecinii se uitau de la geam`,
  "protocol-fmri": `
    Se poate vedea într-o scanare de creier ce gândește omul?
    cica 70% din studiile cu scanari ale creierului sunt false, e adevarat?
    O firmă îmi vinde neuromarketing cu imagini din creier. Merită banii?
    pozele alea cu creierul colorat dovedesc ceva?
    Cât de serioase sunt titlurile de tipul «s-a descoperit zona din creier pentru iubire»?
    rezonanta magnetica poate arata activitate unde nu e nimic?
    Vreau să citez în clip un studiu cu imagini ale creierului. Cum verific dacă e bun?
    somonul mort care gandea in aparat
    Au greșit cercetătorii mii de studii din cauza unui program de calculator?
    un studiu cu 12 oameni bagati in scaner e de ajuns?
    Un curs de vânzări pretinde că știe din scanări ce zonă îl face pe client să cumpere.
    mai pot avea incredere in studiile despre creier?
    De ce apar pete aprinse pe creier la oameni care stau degeaba?
    am citit in ziar ca toate scanarile creierului sunt gresite`,
  "protocol-prosop": `
    Ce scriu în baia pensiunii ca oaspeții să nu ceară zilnic prosoape curate?
    mesajul despre mediu sau ce fac ceilalti oaspeti?
    E adevărat că oamenii refolosesc prosopul dacă le zici că așa fac toți?
    am pus cartonas in camera sa economisim apa si tot arunca prosoapele pe jos
    Merge să scriu «majoritatea clienților noștri își aduc sacoșa de acasă»?
    studiul ala cu prosoapele din hotel
    Cum îi conving pe turiști să nu mai schimbe lenjeria în fiecare zi?
    pot sa scriu ca 75% din oaspeti fac asta daca nu am numarat?
    La cabană consumăm enorm cu spălătoria. Ce mesaj funcționează?
    cei care au stat in aceasta camera, merge formularea asta?
    De ce la hotelul altuia merge afișul cu ce fac ceilalți și la mine nu?
    cum fac clientii cafenelei sa isi aduca paharul lor
    «Protejați natura» mai convinge pe cineva la hotel?
    cat castig daca le spun oaspetilor ce fac altii, mult sau putin?`,
  "protocol-marshmallow": `
    testul cu bezeaua la copii
    E adevărat că un copil care poate aștepta dulcele ajunge mai bun la școală?
    copilul meu nu are rabdare deloc, o sa aiba probleme in viata?
    Cum îl învăț pe cel mic să aștepte fără să facă scandal?
    am facut acasa experimentul cu bomboana si a mancat-o imediat
    Ce fac copiii care reușesc să reziste la dulciuri?
    cum astept sa creasca banii pusi deoparte fara sa ii cheltui
    Educatoarea zice că răbdarea de la 4 ani îți arată viitorul.
    sa ii ascund prajitura sau sa il las sa se uite la ea pana dupa masa?
    Experimentul cu copiii și bezelele a fost infirmat?
    clientii mici de la frizerie nu au stare la coada, ce le dau sa faca?
    Mă pun la dietă și mă uit la prăjituri toată ziua în cofetăria mea.
    doua dulciuri mai tarziu sau unul acum
    Pot să spun despre un copil că n-are voință după un joc cu dulciuri?`,
  "protocol-bandura": `
    experimentul cu papusa batuta
    Dacă un copil vede un adult lovind, o să lovească și el?
    cel mic imita tot ce fac eu, si prostiile
    Îi zic să nu țipe, dar eu țip la el. Ce învață de fapt?
    de unde a invatat sa dea cu pumnul ca noi nu il batem
    Copiii fac ce le spui sau ce te văd făcând?
    fac clipuri pentru copii, e periculos sa arat o scena in care cineva loveste?
    La grădiniță, după ce unul a trântit o jucărie, au trântit toți.
    papusa bobo ce a demonstrat de fapt
    Cum îl învăț pe copil să se poarte frumos cu câinele?
    un copil care vede bataie acasa ajunge violent?
    Vreau să le arăt celor mici un gest bun, nu doar să le interzic unul rău.
    de ce repeta fetita exact vorbele urate pe care le-a auzit de la unchiul ei
    Studiul din anii 60 cu copiii care loveau o păpușă gonflabilă mai e valabil?`,
  "protocol-schachter": `
    Am băut trei cafele și mă enervează toți clienții. E de la cafea?
    inima imi bate tare, sunt indragostit sau speriat?
    E adevărat că emoția e doar agitație plus o etichetă pusă de minte?
    experimentul cu injectia de adrenalina
    De ce mă contaminez de veselia celor din jur când sunt deja agitat?
    am alergat dupa autobuz si apoi m-am rastit la coleg fara motiv
    Putem confunda emoțiile între ele?
    sa duc fata la film de groaza la prima intalnire ca sa ma placa?
    Cum îmi dau seama dacă sunt supărat pe om sau doar obosit și încordat?
    teoria celor doi factori ai emotiei mai sta in picioare?
    Tremur înainte de concert. Pot să-mi spun că e entuziasm și nu frică?
    corpul simte la fel si la furie si la bucurie?
    Înainte de o discuție grea cu un angajat, să-i spun că sunt agitat din alt motiv?
    mi-a crescut pulsul si nu stiu de ce, ma iau dupa starea celor din camera`,
  presuasiune: `
    Pot să strecor un cuvânt înainte de ofertă ca omul să zică da?
    mesajele subliminale functioneaza?
    Ce îi spun clientului chiar înainte să-i cer banii?
    intrebarea aia dinainte, esti o persoana aventuroasa?, chiar ajuta la vanzare?
    E adevărat că o poză cu nori pe site îi face pe oameni să aleagă confortul?
    un curs ma invata sa pregatesc mintea clientului pe ascuns, sa il cred?
    Unde pun costul livrării și returul: în altă pagină sau lângă butonul de comandă?
    sa il pregatesc pe client dinainte sau sa ii zic direct?
    Dacă pun muzică franțuzească în magazin, vând mai mult vin franțuzesc?
    unde lipesc afisul cu spalatul pe maini ca lumea chiar sa se spele
    Experimentul cu studenții care mergeau mai încet după ce citeau cuvinte despre bătrâni e real?
    ce intreb inainte de o cerere ca sa fie cinstit
    Cu ce încep discuția de vânzare ca omul să fie deja pe jumătate convins?
    imagini ascunse in clip care il fac pe om sa cumpere`,
  "principii-cialdini": `
    Care sunt trucurile de bază prin care oamenii sunt convinși să spună da?
    dau o mostra gratis si omul se simte obligat sa cumpere, e corect?
    Ce metode de convingere pot folosi cinstit la magazinul meu?
    cele 7 principii ale persuasiunii
    De ce am cumpărat ceva de care n-aveam nevoie doar pentru că vânzătorul era simpatic?
    cartea aia despre psihologia persuasiunii mai e buna azi?
    Ce folosesc pe pagina de vânzare: recenzii, stoc limitat sau părerea unui specialist?
    cum imi dau seama ce tehnica foloseste vanzatorul pe mine
    Vreau o listă scurtă cu ce îi face pe oameni să accepte o cerere.
    reciprocitate autoritate raritate cum le aplic la un salon
    Strângem donații pentru adăpost. Ce ne ajută să primim mai multe răspunsuri pozitive?
    daca pun toate tehnicile de convingere pe site vand sigur?
    Cum refuz politicos când cineva mi-a dat un cadou și acum vrea ceva de la mine?
    de ce zicem da cand suntem grabiti`,
  "stiri-false": `
    am postat o informatie corecta si n-a vazut-o nimeni, zvonul a ajuns la toti
    Cine răspândește știrile false, roboții sau oamenii?
    un zvon despre brutaria mea a facut inconjurul orasului intr-o zi
    Cum fac o informație adevărată să fie la fel de distribuită ca o bârfă?
    e adevarat ca o minciuna ajunge de 6 ori mai repede la lume?
    Fac clipuri de educație și cei care inventează au de zece ori mai multe vizualizări.
    de ce da lumea mai departe prostii inventate
    Cum prezint un fapt real ca să surprindă, fără să-l umflu?
    mama trimite pe grup numai stiri inventate
    Studiul cu știrile false de pe Twitter ce a găsit?
    dezmintirea are 20 de distribuiri si minciuna 5000
    Ce au știrile mincinoase de se împrăștie așa ușor?
    boti sau oameni normali distribuie falsurile?
    De ce crede lumea minciunile de pe internet?`,
  munzenberg: `
    Cum îmi dau seama cine stă de fapt în spatele unei asociații?
    mai multe pagini diferite posteaza exact acelasi text in aceeasi zi
    Cine a inventat organizațiile de fațadă?
    un grup de parinti ingrijorati care pare facut de o firma, cum verific?
    Suntem un ONG mic și lumea ne întreabă cine ne plătește. Ce arătăm?
    willi munzenberg cine a fost
    Am găsit cinci site-uri independente care spun toate același lucru cu aceleași cuvinte.
    cum recunosc o miscare spontana care nu e deloc spontana
    De ce ar crea cineva zeci de comitete care par că n-au legătură între ele?
    sa scriu pe site cine ne finanteaza sau starnesc banuieli?
    Fac un documentar despre propaganda dintre războaie. Cum erau folosiți artiștii și intelectualii?
    asociatii false folosite pentru propaganda, exemplu din istorie
    Expertul acesta neutru e plătit de cineva? Unde mă uit?
    mai exista azi organizatii paravan?`,
  ellul: `
    Propaganda înseamnă neapărat minciună?
    cum pot fi manipulat daca tot ce mi se spune e adevarat
    De ce participă oamenii cu drag la propagandă în loc să i se opună?
    ce lipseste din povestea asta? cum imi dau seama
    Bunicul povestea cum toți credeau în marele vis comun de atunci. Cum prinde așa ceva o țară întreagă?
    jacques ellul despre propaganda pe scurt
    Un film de epocă frumos, fără nicio minciună, poate fi propagandă?
    oamenii educati sunt feriti de propaganda?
    Cum mă apăr de o poveste care se leagă prea perfect?
    diferenta dintre informare si propaganda
    Fac un documentar despre afișe vechi și lozinci. De ce simțeau oamenii că fac parte din ceva măreț?
    totul se potriveste prea bine in versiunea lor, ce fapte sa cer?
    Ce carte serioasă explică cum funcționează propaganda modernă?
    suntem doar victime ale propagandei sau o ducem si noi mai departe?`,
  "polarizare-grup": `
    De ce, după o discuție între noi, ieșim toți mai radicali decât am intrat?
    am intrat pe un grup de mamici si in cateva luni parerile au ajuns extreme
    Grupul de vecini era doar nemulțumit, iar după ședință voia proces.
    cum conduc o discutie ca oamenii sa se apropie nu sa se indeparteze
    E bine să discuți doar cu cei care gândesc ca tine?
    toti din echipa erau un pic pentru risc si dupa ce am vorbit am riscat de doua ori mai mult
    De ce se înfierbântă grupurile închise unde toți sunt de aceeași părere?
    sa chem si pe cineva cu parere opusa la dezbatere?
    Fac o emisiune cu invitați. Am nevoie de moderator și reguli sau îi las liber?
    prietenii ne ascutim unii altora parerile
    La cercul de lectură pornim cu o ușoară antipatie față de carte și ajungem să o urâm.
    internetul radicalizeaza oamenii?
    Cum opresc o discuție de asociație să alunece într-o direcție tot mai dură?
    cand vorbesti numai cu ai tai ajungi mai extremist?`,
  ovsiankina: `
    De ce simt nevoia să termin ceva ce am lăsat la jumătate?
    daca opresc clipul la mijloc se intoarce omul sa il vada?
    M-a sunat un client în timp ce lucram și apoi m-am întors direct la ce făceam.
    tii minte mai bine ce nu ai terminat?
    Să tai povestea în două părți ca să revină lumea?
    de ce nu am liniste pana nu inchid treaba inceputa
    Cum mă apuc din nou de cursul abandonat la jumătate?
    formularul pe jumatate completat, il reia omul singur?
    Copilul e chemat la masă în mijlocul jocului și fuge înapoi la el imediat. De ce?
    sa las intentionat o lectie neterminata ca elevul sa revina?
    E adevărat că lucrurile neterminate te trag înapoi?
    efectul zeigarnik e adevarat sau nu
    Dacă întrerup o lucrare la mașină ca să iau alta, mă mai întorc la prima?
    las intrebarea deschisa la finalul episodului sau raspund?`,
  "protocol-stereotip": `
    Fetele iau note mai mici la mate dacă le amintești că sunt fete?
    daca ii zic ca testul arata cat e de destept se blocheaza?
    Cum prezint proba de lucru la angajare ca să nu-i sperii pe candidați?
    amenintarea stereotipului mai e valabila?
    I-am spus elevei că fetele nu sunt bune la fizică și a scris prost la test.
    sa le spun elevilor ca e un test de inteligenta sau un simplu exercitiu?
    E adevărat că prejudecățile despre grupul tău îți scad rezultatul la examen?
    cer varsta si sexul la inceputul testului sau la sfarsit?
    Un candidat de 55 de ani s-a pierdut la testul de calculator după o glumă despre vârstă.
    studiul cu studentii negri si testul verbal
    Cum vorbesc cu fiica mea înainte de olimpiada de matematică?
    un test spus altfel da alt punctaj?
    Sunt profesor. Ce să nu zic înainte de o lucrare?
    de ce unii iau mai putin cand stiu ca li se masoara capacitatea`,
  "protocol-grit": `
    Contează mai mult perseverența sau talentul?
    e adevarat ca cine nu renunta ajunge sigur departe?
    Copilul se lasă repede de toate. O să-i meargă prost la școală?
    am vazut un discurs despre grit, cat de mult conteaza de fapt?
    Merită un curs de perseverență pentru elevi ca să le crească notele?
    angajez omul incapatanat sau omul constiincios?
    Chestionarul care îți măsoară tenacitatea spune ceva despre viitor?
    muncesc de 5 ani la canal si nu renunt, e de ajuns?
    Ce diferență e între a fi perseverent și a fi conștiincios?
    pasiune si perseverenta pe termen lung, reteta succesului?
    Le tot spun elevilor că doar să tragă tare și reușesc. Îi mint?
    cat la suta din reusita vine din ambitie si tenacitate
    De ce unii care nu se dau bătuți tot nu reușesc?
    cartea despre puterea pasiunii si a perseverentei exagereaza?`,
  "protocol-generare": `
    Elevii țin minte mai bine dacă le dau cuvântul sau dacă îl găsesc singuri?
    predau engleza si copiii uita cuvintele a doua zi
    Să las un spațiu gol în slogan, pe care să-l completeze omul?
    citesc de zece ori si nu retin nimic, cum invat altfel?
    Cum fac un clip educativ din care lumea chiar să rămână cu ceva?
    le dau raspunsul sau ii las sa ghiceasca dintr-un indiciu?
    Merită fișele cu litere lipsă la vocabular?
    de ce retin mai bine ce am zis eu decat ce am citit
    Cum îi învăț pe noii angajați denumirile produselor ca să nu le uite?
    rebus sau lista de cuvinte pentru invatat?
    Vreau ca spectatorul să spună el cuvântul înaintea mea. Îl ajută să-l țină minte?
    subliniatul in carte ajuta sau mai bine completez din minte?
    Fiica mea copiază definițiile în caiet și tot nu le știe.
    numele firmei cu o litera lipsa se tine minte mai usor?`,
  "conflict-acc": `
    De ce simt un fel de alarmă în cap când îmi dau seama că am greșit?
    ce parte din creier se activeaza cand faci o greseala
    Cum fac să învețe angajații din greșeli fără să-i cert?
    am gresit o comanda la tort si mi-a sarit inima inainte sa inteleg ce am facut, ce se intampla in creier?
    E adevărat că avem în creier un centru al moralei care ne spune ce e bine și ce e rău?
    Când sunt între două răspunsuri și nu mă pot hotărî, ce face creierul meu?
    dupa o nunta filmata prost cum discutam ce a mers rau fara sa caut vinovati
    Mă blochez când trebuie să aleg repede între două variante care se bat cap în cap.
    cingulatul anterior la ce foloseste
    Pedepsesc ucenicul când strică o piesă sau stăm de vorbă despre ce n-a mers?
    cum prind greselile din timp, cand inca ma costa putin
    Angajații îmi ascund greșelile și aflu de ele abia când e prea târziu.
    de ce ma incurc cand scrie rosu cu litere albastre
    Simt că ceva nu e în regulă, dar nu știu ce. Asta înseamnă că am luat decizia greșită?`,
  rpe: `
    E adevărat că dopamina e hormonul plăcerii?
    ce e de fapt dopamina
    De ce nu mă mai bucur de un lucru după ce m-am obișnuit cu el?
    clientii nu mai reactioneaza la cadoul pe care il pun mereu in colet, inainte erau incantati
    Bonusul de Crăciun nu mai încântă pe nimeni din echipă, îl așteaptă toți ca pe salariu.
    de ce o surpriza mica ne bucura mai tare decat ceva mare la care ne asteptam
    Am promis prea mult în reclamă și oamenii au fost dezamăgiți, deși produsul e bun. De ce?
    De ce mi se pare mai frumoasă așteptarea vacanței decât vacanța?
    dopamina = fericire sau nu?
    Abonații mei știu deja cum se termină fiecare clip și nu mai sunt curioși.
    cum premiez copilul la teme ca sa tina de invatat, nu de noroc
    Ce se întâmplă în creier când primești mai puțin decât sperai?
    pun surprize la intamplare in aplicatie sau o recompensa clara pentru munca facuta?
    am citit ca telefonul iti da dopamina la fiecare notificare, asa e?`,
  predictie: `
    De ce văd uneori ce mă aștept să văd, nu ce e de fapt acolo?
    e adevarat ca creierul ghiceste realitatea
    Mi-a vibrat telefonul în buzunar, dar nu mă sunase nimeni. Cum se explică?
    am recitit textul de pe afis de zece ori si tot n-am vazut litera lipsa
    Cum îi schimb cuiva o părere veche fără să-l îngrop în argumente?
    I-am dat clientului o grămadă de dovezi și s-a încăpățânat și mai tare.
    de ce iluziile optice ne pacalesc chiar daca stim ca sunt iluzii
    Aud cuvinte într-o melodie pusă invers abia după ce mi se spune ce să aud.
    Vedem lumea așa cum este sau cum ne-o închipuim?
    ii dau un singur exemplu care nu se potriveste sau ii rastorn toata convingerea dintr-o data?
    de ce nu ne putem gadila singuri
    Elevii mei țin la o regulă greșită de gramatică. Cum îi fac să o corecteze?
    Vinul mi s-a părut mai bun când am crezut că e scump. Ce face creierul?
    creierul completeaza singur ce lipseste din imagine?`,
  disonanta: `
    De ce își apără omul alegerea chiar când vede că a fost proastă?
    ce e disonanta cognitiva pe intelesul tuturor
    Am dat o grămadă de bani pe un curs slab și mă tot conving că a meritat.
    de ce fumatorii stiu ca le face rau si tot gasesc scuze
    Clientul a cumpărat și acum îl roade gândul că a ales greșit. Ce îi scriu?
    De ce ne vine așa greu să recunoaștem că am greșit?
    daca las oamenii sa returneze produsul vor fi mai linistiti cu alegerea?
    vulpea care zicea ca strugurii sunt acri
    Știu că n-am procedat corect cu un client, dar îmi tot spun că și-a meritat-o.
    iubesc animalele dar mananc carne, cum impaca mintea asta
    Asociatul meu nu vrea să închidem magazinul care pierde bani și găsește mereu un motiv nou.
    De ce sectele cred și mai tare după ce nu vine sfârșitul lumii?
    iau utilajul definitiv sau il inchiriez intai, ca sa nu ma mint singur ca am ales bine?
    Cum se face că ne schimbăm părerea ca să se potrivească cu ce am făcut deja?`,
  atribuire: `
    Când întârzie altul zic că e neserios, când întârzii eu e de vină traficul. De ce?
    de ce ii judecam pe altii mai aspru decat pe noi
    Angajata nouă e morocănoasă cu clienții. E firea ei sau e ceva la muncă?
    Clientul a țipat la mine la telefon. E om rău sau a avut o zi proastă?
    soferul care mi-a taiat calea e un nesimtit sau poate se grabea la spital
    Cum îmi dau seama dacă omul e leneș sau doar obosit și prost organizat?
    Am dat afară doi vânzători pe același post și al treilea face la fel. Oare postul e problema?
    de ce credem ca saracii sunt de vina ca sunt saraci
    Profesorul zice că fiul meu e obraznic, dar acasă e altfel.
    de ce pun etichete pe oameni dupa o singura fapta
    cum scriu un personaj negativ intr-un film fara sa para rau din nascare
    Mi-a răspuns sec la mesaj și am tras concluzia că e arogantă. M-am pripit?
    Un client n-a plătit la timp și eu l-am făcut țepar, dar era în spital.
    schimb omul sau schimb conditiile de lucru`,
  praguri: `
    De ce nu dansează nimeni la nuntă până nu se ridică primii doi-trei?
    nimeni nu vrea sa fie primul care comanda, asteapta sa vada pe altii
    Cum conving primii oameni să se înscrie, ca să vină apoi și ceilalți?
    De ce la un concert se ridică toată sala în picioare și la altul nimeni?
    am intrebat grupul cine vine la excursie si toti zic ca vin daca mai vin si altii
    Cum pornește o revoltă de la un singur om care aruncă o piatră?
    caut 10 vecini pentru panouri solare, toata lumea zice sa inceapa altul
    La ședință tac toți, dar după ce vorbește unul curg întrebările.
    de cati oameni e nevoie ca sa porneasca o moda
    Două sate la fel, același proiect: într-unul s-a băgat toată lumea, în celălalt nimeni. De ce?
    Ofer reducere primilor clienți sau îi arăt pe cei din cartier care au încercat deja?
    daca aplauda unul aplauda toti?
    Sondajul zicea că oamenii sunt interesați, dar când am lansat n-a mișcat niciunul.
    Aduc o vedetă la deschidere sau îi conving întâi pe câțiva vecini cunoscuți?`,
  "fundamente-morale": `
    De ce unora li se pare o rușine un lucru pe care eu îl văd normal?
    cum scriu un apel la donatii care sa mearga si la cei traditionali si la cei moderni
    Fratele meu vorbește de respect și tradiție, eu de dreptate. De ce nu ne înțelegem?
    de ce oameni buni ajung sa se certe pe ce e moral
    Vrem să strângem semnături pentru adăpostul de câini și jumătate din sat zice că sunt prostii.
    E adevărat că întâi simțim că ceva e greșit și abia apoi căutăm motivul?
    loialitate, grija, dreptate, autoritate, de ce conteaza diferit pentru fiecare
    Cum vorbesc despre ecologie cu oameni care nu dau doi bani pe natură?
    Facem un documentar pe o temă care împarte lumea. Cum să nu ne asculte doar cei deja de acord?
    conservatorii si liberalii au valori chiar asa de diferite?
    mesajul campaniei noastre misca doar oamenii care gandesc ca noi
    Îmi pare greșit ce a făcut, dar nu pot să spun exact de ce.
    teoria lui haidt despre moralitate
    Bunica zice că e păcat, nepoata zice că nu face rău nimănui. Cum le împac?`,
  "arhitectura-alegerii": `
    Contează în ce ordine pun felurile în meniu?
    pun marimea medie bifata din start la comanda sau ii las sa aleaga?
    Toată lumea ia prima variantă din listă fără să se uite la rest.
    E adevărat că oamenii rămân pe ce e setat din start?
    Cum aranjez formularul de programare ca omul să aleagă ușor ce i se potrivește?
    ce e un nudge, un ghiont din asta
    dacă pun fructele la casă în loc de ciocolată, cumpără lumea mai sănătos?
    Pot să ajut clientul să aleagă bine fără să-l forțez?
    am trei pachete foto si nu stiu pe care sa-l arat ca recomandat
    De ce în unele țări aproape toți sunt donatori de organe și în altele aproape nimeni?
    am scos doi pasi din formular, o sa se inscrie mai multi?
    Ajută la ceva un mesaj prin care le reamintesc pacienților de control?
    E cinstit să pun ceva gata ales în coș, dacă îi spun clientului?
    Exista vreun fel neutru de a prezenta o ofertă sau orice aș face îl influențez?`,
  "conditionare-operanta": `
    Cum dresez câinele: îi dau recompensă de fiecare dată sau doar uneori?
    de ce nu se poate opri omul de la pacanele desi pierde
    Copilul face crize în magazin și dacă îi cumpăr doar câteodată e și mai rău.
    experimentul cu sobolanii care apasa pe maneta
    Dau premiu la fiecare comandă sau doar din când în când, ca să revină clienții?
    De ce verific telefonul întruna, deși de cele mai multe ori n-am primit nimic?
    pedeapsa sau rasplata, ce merge mai bine cu copiii
    Laud angajatul de fiecare dată când face bine sau se obișnuiește?
    cutia lui skinner ce a aratat
    Cum fac să treacă un obicei prost la cel mic dacă bunica îi cedează uneori?
    am taiat bonusurile si in doua luni n-a mai facut nimeni nimic in plus
    vreau sa dau recompense in aplicatie dar sa nu-i fac dependenti
    Găina, porumbelul, câinele, toți învață la fel, prin ce primesc după?
    De ce se repetă un comportament după care a urmat ceva plăcut?`,
  plictiseala: `
    E bine să las copilul să se plictisească?
    nu mai pot sta doua minute fara telefon in mana
    De ce mă plictisesc la muncă, deși am ce face toată ziua?
    Copilul îmi zice mereu că se plictisește. Îi dau tableta sau îl las așa?
    e adevarat ca plictiseala te face creativ
    La coadă, în tramvai, la semafor, scot telefonul automat. Pierd ceva?
    unde sa incep sa stau fara telefon, la masa sau in pat?
    Angajatul meu bun s-a plictisit de aceleași lucrări și vrea să plece.
    idei bune imi vin doar la dus sau la volan, de ce
    Mi-e greu să rămân singur cu gândurile mele.
    elevii mei casca la ora, e prea usor sau nu vad rostul?
    Mă plictisesc de tot de luni de zile, nimic nu mă atrage. E normal?
    trebuie sa le umplu copiilor toata vacanta cu activitati?
    Montez clipuri și mă apucă plictiseala după zece minute. Ce îmi spune asta?`,
  "somn-deplasare": `
    E adevărat că lumina albastră de la telefon îți strică somnul?
    nu pot adormi dupa ce stau pe telefon
    Merită să cumpăr ochelari cu filtru de lumină albastră pentru seara?
    Zic că mă uit cinci minute la clipuri în pat și se face unu noaptea.
    modul de noapte de pe telefon ajuta la somn sau e degeaba
    Unde să țin telefonul noaptea ca să dorm mai bine?
    adolescentul meu sta pe telefon noaptea si dimineata nu se poate trezi
    Răspund la mesaje de la clienți la 11 noaptea și apoi mă foiesc în pat.
    cu cat timp inainte de culcare las telefonul jos?
    melatonina si ecranele, cat e adevar si cat e reclama
    Ajută să ies la lumină dimineața ca să dorm mai bine seara?
    Am pus filtrul galben pe ecran și tot nu dorm.
    telefonul langa perna, rau sau nu
    De ce sunt obosit dimineața, deși m-am băgat în pat la zece cu telefonul?
    Dorm prost din cauza telefonului.`,
  "camera-ecou": `
    De ce văd pe net numai oameni care gândesc ca mine?
    algoritmul imi arata doar ce vreau sa aud?
    E adevărat că trăim fiecare în bula lui pe rețele?
    Unchiul meu citește doar pagini care îi dau dreptate și nu-l mai poți scoate din ale lui.
    cum ies din bula de pe internet
    Fac un documentar și mi-e teamă că am vorbit numai cu oameni care sunt de aceeași părere.
    in grupul nostru toti sunt de acord cu toti, e semn rau?
    Cum prezint cinstit părerea cu care nu sunt de acord?
    camera de ecou exista sau e exagerata
    De ce ne place să citim ce credeam deja?
    Urmăresc și pagini care mă enervează sau rămân la ale mele?
    am zis ceva diferit pe un forum si m-au sarit toti, acolo se aplauda intre ei
    Comentariile la clipurile mele sunt numai laude, de unde aflu ce zic cei cărora nu le place?
    dau like la un singur filmulet si pe urma primesc numai de-astea`,
  dezinhibitie: `
    De ce sunt oamenii așa de răi în comentarii?
    in fata e om cumsecade, pe net injura pe toata lumea
    Un client mi-a scris un mesaj urât pe care nu cred că mi l-ar fi spus în față.
    cum opresc jignirile din grupul de facebook al blocului
    Să-i oblig pe cei din grup să scrie cu numele real?
    Copilul meu a scris ceva urât unui coleg pe net, deși la școală e cuminte.
    de ce le spunem unor straini pe internet lucruri pe care nu le spunem acasa
    Am trimis un mesaj la nervi și acum îmi pare rău. Cum fac să nu mai pățesc?
    haterii de pe tiktok sunt asa si in viata reala?
    Mă cert cu un colaborator pe mesaje de două zile. Îl sun sau mai scriu?
    de ce avem curaj in spatele ecranului
    Oamenii cu poză și nume adevărat vorbesc mai frumos decât cei anonimi?
    Pe chat lumea îmi povestește probleme pe care la cabinet le ascunde.
    pun comentarii anonime pe site sau cer cont?`,
  "tipare-intunecate": `
    De ce mă abonez cu un click și ca să renunț trebuie să sun la telefon?
    am voie sa pun casuta de newsletter bifata din start
    Clienții se supără că taxa de livrare apare abia la ultimul pas.
    butonul de refuz e gri si mic, cel de accept e mare si verde, e legal?
    E în regulă să scriu pe buton nu, mulțumesc, nu vreau să economisesc?
    dark patterns
    Cum fac o fereastră de cookies cinstită, cu refuzul la vedere?
    M-am trezit că plătesc un abonament pe care nu l-am cerut. Cum m-au păcălit?
    trucuri de site care scot bani din oameni fara sa-si dea seama
    Vreau să pun un cronometru fals la ofertă, ca să grăbesc lumea. Ce risc?
    asigurarea aia bagata singura in cos cand cumperi bilet
    Să le îngreunez dezabonarea ca să nu plece sau îi las să iasă ușor?
    Vorbeam de un preț la cazare și la final a ieșit altul, cu taxe ascunse.
    o intrebare in plus inainte de stergerea contului e protectie sau smecherie?`,
  "protocol-sm": `
    E adevărat că există o femeie care nu simte frica?
    pacienta fara amigdala care nu se temea de nimic
    Dacă ți se scoate amigdala din creier, mai simți frică?
    ce se intampla cu un om care nu se sperie de serpi si paianjeni
    Unde stă frica în creier, chiar e un singur loc?
    de ce intri in panica atunci cand nu ai aer
    Am citit că amigdala e centrul fricii. E corect?
    experimentul cu dioxid de carbon si atacul de panica
    Frica de un câine și senzația că te sufoci sunt același lucru?
    Vreau să fac un clip despre femeia fără frică. Care e povestea adevărată?
    de ce filmele de groaza nu sperie chiar pe toata lumea, poate fi ceva in creier?
    Un atac de panică poate să pornească din corp, fără niciun pericol în jur?
    se poate opri frica ca de la un buton?
    Poate cineva neînfricat să facă totuși atac de panică?`,
  "protocol-kramer": `
    Experimentul ăla în care Facebook a umblat la emoțiile oamenilor, ce a ieșit?
    e adevarat ca reteaua te poate face trist dupa ce iti arata in feed
    S-au făcut teste pe sute de mii de oameni fără să li se spună?
    Tristețea se ia de la postările altora?
    daca vad numai stiri negative o sa scriu si eu mai negativ?
    Pot platformele să schimbe starea unei țări întregi din ce aleg să arate?
    cat de mult ne influenteaza de fapt dispozitia ce apare pe ecran
    Aveau voie să experimenteze pe utilizatori fără acordul lor?
    studiul cu 689 de mii de oameni si postarile vesele sau triste
    Vreau să testez pe abonații mei două feluri de postări. Trebuie să le spun?
    contagiunea emotionala pe internet e reala sau umflata de presa
    Dacă efectul e foarte mic, mai contează că n-au întrebat pe nimeni?
    Postez doar lucruri vesele pe pagina brutăriei. Chiar îi fac pe oameni mai bucuroși?
    au ascuns postarile fericite ca sa vada ce fac oamenii`,
  "protocol-asian": `
    De ce sună mai bine 200 de oameni salvați decât 400 de morți, dacă e același lucru?
    problema aia cu boala asiatica si 600 de oameni
    Medicul zice 90% supraviețuiesc sau 10% mor. De ce mă sperie doar a doua?
    De ce riscă oamenii mai mult când e vorba de pierderi?
    spun ca pastram 8 angajati sau ca dam afara 4?
    Aceleași cifre spuse altfel și lumea a votat pe dos. Cum e posibil?
    cum prezint asociatiei de bloc doua variante fara sa-i influentez din cuvinte
    Experimentul cu salvați sigur sau șansa de o treime să scape toți.
    De ce la câștig luăm ce e sigur și la pagubă jucăm la noroc?
    fac un documentar despre epidemie, scriu cati au murit sau cati au scapat?
    Pacienții mei refuză lucrarea când le spun cât la sută eșuează, dar o vor când le zic cât reușește.
    clientul prefera sa riste reparatia ieftina decat sa piarda sigur bani pe una noua
    kahneman si tversky cu vietile salvate
    E o păcăleală să arăt doar partea bună a unei statistici?`,
  "protocol-bani": `
    De ce oamenii plătiți cu un dolar au ajuns să creadă ce spuneau, iar cei cu douăzeci nu?
    experimentul cu un dolar si douazeci de dolari
    Dacă plătesc pe cineva să-mi laude produsul, ajunge să-i și placă?
    dau bani putini sau multi pentru o recenzie, care il face sa creada ce zice?
    Am spus de atâtea ori că îmi place jobul, pe bani puțini, că acum chiar cred.
    festinger cu sarcina aia plictisitoare
    Voluntarii noștri fac o muncă plicticoasă pe gratis și zic că e minunat. De ce?
    Cer unui client să scrie de bine despre noi în schimbul unui cadou mic?
    cu cat e platit mai prost cu atat isi apara firma mai tare, cum se explica
    E adevărat că o minciună spusă pe bani puțini ajunge să te convingă pe tine?
    Am primit un produs gratis de filmat, l-am lăudat și acum nu mai știu dacă îmi place.
    cum obtin o parere sincera de la cineva pe care il platesc
    Plata mare strică sau întărește convingerea omului?
    au pus niste studenti sa invarta cuie si apoi sa minta ca a fost interesant`,
  "protocol-centola": `
    De ce o știre se împrăștie imediat, dar un obicei bun nu prinde?
    cum fac sa prinda in sat compostarea, incep cu o strada sau cu oameni din tot satul?
    Clipul are mii de distribuiri, dar nimeni nu s-a apucat de ce arăt în el.
    Pornesc cu un grup mic de prieteni sau cu mulți oameni care nu se cunosc?
    de cate ori trebuie sa auda omul de la cunoscuti ca sa se apuce si el
    Vreau ca mamele din cartier să vină la cursul de prim ajutor. Pe unde încep?
    zvonul circula mai repede decat sfatul bun, de ce
    Un singur prieten mi-a zis de sala aia și n-am mers. Când mi-au zis patru, m-am dus.
    Ce contează mai mult ca oamenii să se schimbe: străinii sau gașca lor?
    studiul cu forumul de sanatate si retelele de prieteni
    ong mic, vrem ca lumea sa colecteze separat, fac reclama larga sau lucrez pe o scara de bloc?
    Influencerii mari aduc vizualizări, dar nu aduc oameni care chiar se apucă de treabă.
    cum se raspandeste un comportament intr-o comunitate
    Colegii de la un singur atelier au adoptat programul nou, la celelalte nu l-a luat nimeni.`,
  "inca-unul": `
    De ce zic încă un episod și mă trezesc la trei noaptea?
    nu ma pot opri din uitat la clipuri scurte
    Câți oameni se opresc de fapt când le apare următorul video?
    Să pun pe site-ul meu ca următorul clip să pornească singur?
    mai vad doar unul si gata, si trece o ora
    Exista vreo cifră clară despre cât ne prinde redarea automată?
    Am început un serial prost și tot îl termin, că am văzut deja patru episoade.
    cum fac sa ma opresc la timp cand ma uit la filmulete
    Aplicația să mă întrebe dacă vreau să continui sau să meargă singură mai departe?
    de ce e asa usor sa continui si asa greu sa inchizi
    Copilul zice încă unul, mamă, la fiecare desen animat. Ce fac?
    am citit ca 70 la suta nu se pot opri din vazut clipuri, e o cifra reala?
    vreau un canal care sa nu tina omul lipit cu forta, ce fac la finalul clipului
    Știu că mâine o să-mi pară rău și tot mai dau drumul la unul.`,
  "protocol-loftus": `
    Poate o întrebare să schimbe ce își amintește omul?
    experimentul cu masinile care s-au lovit si cioburile
    Cum întreb un martor ce a văzut fără să-i pun vorbe în gură?
    Fac interviuri pentru un documentar și mi-e teamă că îi conduc pe oameni prin întrebări.
    de ce doi martori la acelasi accident povestesc viteze diferite
    E adevărat că ne putem aminti lucruri care n-au existat?
    s-au izbit sau s-au atins, conteaza cuvantul?
    Întreb clientul ce s-a stricat sau ce s-a întâmplat? Parcă răspunde altfel.
    copilul imi povesteste ce s-a intamplat la gradinita, cum il intreb ca sa nu inventeze
    Amintirile false, cum se fac?
    sunt sigur ca am vazut ceva la fata locului dar pe filmare nu apare
    Un service auto: clientul zice că a bubuit motorul după ce l-am întrebat eu dacă a bubuit.
    psiholoaga americana loftus, cu memoria martorilor
    Jurnalistul m-a întrebat cât de grav a fost, nu dacă a fost grav. E o întrebare cinstită?`,
  "protocol-fluenta": `
    E adevărat că o minciună repetată de o mie de ori devine adevăr?
    aud mereu aceeasi prostie si incep s-o cred desi stiu ca nu e asa
    Cum dezmint un zvon despre firma mea fără să-l răspândesc și mai tare?
    Să scriu zvonul în titlu și să-l neg mai jos sau spun direct cum e?
    de ce credem reclamele pe care le auzim zilnic
    Un concurent tot repetă că folosesc făină proastă și clienții au început să întrebe.
    te poate prinde o minciuna chiar daca stii raspunsul corect?
    De câte ori să repet un mesaj adevărat ca să pară de încredere?
    mama tot primeste pe whatsapp aceeasi stire falsa si acum zice ca o fi ceva
    Fac un clip cu mituri despre dinți. Încep cu mitul sau cu adevărul?
    iluzia adevarului prin repetitie
    Știu bine că folosim mai mult de 10% din creier, dar de câte ori am auzit invers, parcă ezit.
    De ce ni se par cunoscute și deci corecte proverbele?
    repet sloganul la fiecare filmare, chiar ma crede lumea mai mult?`,
  "protocol-facebook": `
    Dacă renunț la Facebook o lună, o să mă simt mai bine?
    mi-am sters facebook-ul, cat dureaza pana simt o diferenta
    E adevărat că pauza de rețele îți resetează dopamina?
    Ce s-a întâmplat cu oamenii plătiți să-și închidă contul patru săptămâni?
    cat timp castigi pe zi daca lasi facebookul
    Merită un detox digital sau e doar o modă?
    daca ies de pe retele raman in urma cu stirile?
    Fac pauză de rețele o lună sau doar stau mai puțin pe ele?
    ma enerveaza certurile de pe net, daca plec o vreme ma mai linistesc?
    Vreau să filmez o lună fără rețele sociale. La ce schimbare mă pot aștepta?
    sunt mai fericiti oamenii care nu au facebook?
    Am stat o lună fără Facebook și nu m-am simțit cine știe ce altfel. E normal?
    Ce să notez dacă încerc să stau fără rețele, ca să văd dacă îmi face bine?
    reteaua ma deprima sau doar imi mananca timpul`,
  "protocol-placebo": `
    Efectul placebo chiar vindecă?
    pastila cu zahar ajuta la ceva
    Mi-a trecut durerea după un ceai de la o vecină. A fost ceaiul sau mi s-a părut?
    E adevărat că dacă crezi într-un tratament te faci bine?
    placebo la durere merge sau nu
    Clienții de la masaj zic că se simt mult mai bine. Cum știu că e de la masaj?
    ce inseamna ca un medicament a fost comparat cu placebo
    Se poate micșora o boală doar prin puterea minții?
    bunica jura pe o bratara de cupru pentru reumatism
    Pacientul zice că e mai bine, dar analizele sunt la fel. Pe ce mă iau?
    greata trece daca iti zice cineva ca ai luat ceva pentru ea?
    Fac un clip despre leacuri băbești care merg doar pentru că le credem. Ce pot să afirm?
    ti-ar fi trecut si singur daca nu luai nimic, cum verifici?
    De ce simt că îmi e mai bine imediat ce ies de la doctor?`,
  "protocol-sherif": `
    Experimentul cu punctul de lumină din camera întunecată, ce a arătat?
    de ce ajungem toti la aceeasi parere dupa ce discutam in grup
    Întreb echipa cât crede că durează lucrarea și toți se iau după primul care zice o cifră.
    Cum cer păreri într-o ședință fără să se influențeze unii pe alții?
    cand nimeni nu stie raspunsul sigur, cum se formeaza regula grupului
    De ce rămân cu obiceiurile de la vechiul loc de muncă și după ce am plecat?
    sherif si iluzia ca lumina se misca
    Să scrie fiecare estimarea pe hârtie înainte sau vorbim direct?
    suntem trei mesteri si dupa o vreme dam toti acelasi pret din ochi, de unde vine?
    Cum apar regulile nescrise într-un grup de oameni care abia s-au cunoscut?
    juriul da note apropiate dupa ce se uita unul la altul
    Ne-am obișnuit cu toții să evaluăm la fel, deși nimeni nu știe dacă e corect.
    ce facem cand habar n-avem si ne uitam la ceilalti ca sa ghicim
    De ce o punctuație stabilită împreună rămâne în capul fiecăruia și când e singur?`,
  "protocol-mindset": `
    Dacă îi spun copilului că poate dacă muncește, îi cresc notele?
    growth mindset chiar functioneaza la scoala
    E adevărat că mentalitatea de creștere te face mai bun la învățătură?
    Școala vrea să plătească un curs de o zi despre mentalitate. Merită banii?
    laud copilul ca e destept sau ca s-a straduit?
    carol dweck si mentalitatea
    Elevul meu zice că nu e făcut pentru matematică. Ajută să-i schimb gândirea?
    am facut atelierul motivational cu clasa si mediile au ramas la fel
    ce ajuta mai mult la nota, exercitiul sau increderea ca poti
    Conferențiarul ne-a spus că totul stă în mentalitate. Cât e adevărat?
    Predau engleza. Le vorbesc elevilor despre atitudine sau îi pun să exerseze?
    inteligenta se poate dezvolta si cat se vede asta in rezultate?
    Vând un curs pentru elevi. Pot să promit medii mai mari dacă își schimbă mentalitatea?
    mentalitate fixa, mentalitate de crestere, cat conteaza de fapt`,
  bernays: `
    Cine a fost omul care a inventat relațiile publice?
    nepotul lui freud care le-a convins pe femei sa fumeze
    Cum ajung oamenii să-și dorească ceva ce nici nu le trebuia?
    E adevărat că micul dejun cu ouă și bacon a fost inventat de o reclamă?
    cum imi dau seama ca o moda e facuta de cineva din spate
    Am văzut zece creatori spunând aceeași frază în aceeași săptămână. E o campanie plătită?
    Trebuie să spun în clip cine m-a plătit?
    propaganda si reclama sunt acelasi lucru?
    fac un documentar despre cum se manipuleaza masele, de unde pornesc
    Un ONG luptă pentru ceva, dar banii vin de la firma care câștigă. Cum se cheamă asta?
    dorintele noastre chiar sunt ale noastre
    Mi s-a propus să laud un produs fără să spun că e reclamă. Ce e în neregulă?
    fabricarea consimtamantului ce inseamna
    Dacă toată lumea zice la fel, e un plan ascuns sau chiar așa gândesc oamenii?`,
  "energie-libera": `
    De ce ne deranjează atât de tare necunoscutul?
    teoria lui friston cu energia libera explicata simplu
    Există o teorie care explică tot ce face creierul?
    E adevărat că orice ființă vie încearcă să evite surprizele?
    de ce ne plac rutina si lucrurile pe care le stim dinainte
    Cum îi fac pe elevi să ghicească răspunsul înainte să li-l arăt? Ajută la ceva?
    principiul energiei libere e dovedit sau e doar o teorie
    De ce mă simt pierdut când mi se schimbă tot programul dintr-odată?
    ce au in comun o bacterie si un om cand e vorba sa ramana in viata
    Îmi notez cât cred că o să vând și compar la final de lună. Mă ajută să învăț?
    sa cer echipei sa scrie ce crede ca se va intampla inainte de lansare?
    Dacă tot ce vrem e să nu fim surprinși, de ce nu stăm toată ziua într-o cameră goală?
    creierul vrea sa reduca incertitudinea, asta e scopul lui?
    Citesc despre free energy principle și nu pricep nimic. Pe scurt, ce spune?`,
  "rationament-motivat": `
    De ce găsim mereu argumente pentru ce vrem noi să fie adevărat?
    vreau sa cumpar masina si caut numai pareri bune despre ea
    Cum mă feresc să mă mint singur când îmi verific cifrele de vânzări?
    Soțul meu a hotărât deja și acum caută motive. Cum discut cu el?
    cand analiza iese prost o repet, cand iese bine n-o mai verific
    Stabilesc dinainte ce înseamnă reușită sau văd după ce ies rezultatele?
    De ce cerem dovezi grele numai pentru lucrurile care nu ne convin?
    suporterii vad fault doar la echipa adversa
    Omul deștept se păcălește mai greu sau doar își găsește scuze mai bune?
    am ales sa deschid al doilea salon si toate semnele mi se par bune, ma amagesc?
    Cum aleg corect un angajat când unul dintre candidați îmi place din prima?
    oamenii rastalmacesc cifrele dupa ce tabara tin?
    Documentez un film și mă prind că păstrez doar mărturiile care îmi susțin povestea.
    avocatul din capul nostru, judecam cinstit sau aparam ce ne dorim?`,
  "cambridge-analytica": `
    Ce a fost scandalul Cambridge Analytica?
    firma aia care a luat datele oamenilor de pe facebook
    Chiar au schimbat alegerile cu datele alea din like-uri?
    Ce pot afla unii despre mine doar din ce apreciez pe net?
    cum aflu de ce mi se arata mie reclama asta
    Am completat un test de personalitate pe net. Unde ajung răspunsurile?
    cum imi protejez datele de firme care fac profiluri
    E adevărat că pot trimite fiecărui om alt mesaj, după frica lui?
    Vreau să fac un clip despre datele furate de pe rețele. Ce e dovedit și ce nu?
    o aplicatie de pe facebook a strans si datele prietenilor, cum a fost posibil?
    microtargeting, ce inseamna si cat de periculos e
    Mi se cere acces la lista de prieteni ca să fac un quiz. Accept?
    Prietena mea vede cu totul alte mesaje de campanie decât mine. De ce?
    s-au folosit de profilul psihologic al oamenilor la vot, mit sau adevar`,
  hare: `
    E adevărat că mulți șefi mari sunt psihopați?
    cum recunosti un psihopat
    Fostul meu asociat era fermecător, mințea tot timpul și nu-i părea rău de nimic. Ce era?
    omul care minte des e psihopat?
    Câți psihopați sunt printre oamenii obișnuiți, nu în pușcării?
    testul lui hare cu 40 de puncte pot sa-l fac singur pe net?
    Un partener nou de afaceri e prea șarmant. La ce să fiu atent?
    fostul iubit ma manipula si nu avea pic de mila, pot sa-i zic psihopat?
    Scriu un personaj de psihopat într-un film. Cum arată unul în realitate, fără clișee?
    sunt psihopatii toti criminali
    Șeful meu nu are empatie deloc și toată lumea îl adoră. Cum mă apăr?
    psihopati in costum, la birou
    Mă încred în prima impresie sau verific ce a făcut omul în ultimii ani?
    pe tiktok toata lumea e narcisist sau psihopat, chiar sunt atat de multi?`,
  "a-treia-persoana": `
    De ce crede toată lumea că reclamele îi prostesc pe alții, dar nu pe ei?
    pe mine nu ma influenteaza reclamele, pe altii da
    Clienții îmi zic că nu se uită la reclame, dar cumpără exact ce am promovat.
    De ce vrem să fie interzise clipuri care, zicem noi, nu ne fac nimic?
    mama zice ca tinerii sunt spalati pe creier de tiktok, ea nu
    Sunt eu imun la manipulare sau doar așa mi se pare?
    parintii cer sa se interzica un joc video desi al lor nu e afectat, zic ei
    E adevărat că fiecare se crede mai greu de păcălit decât vecinul?
    am facut un sondaj si toti raspund ca altii pica in plasa, cum intreb mai bine?
    Cum aflu dacă un mesaj mă mișcă și pe mine, nu doar pe ceilalți?
    stirile false prind la prosti, nu la mine
    De ce ne temem mereu pentru ceilalți când e vorba de filme violente?
    cenzura ca sa protejam lumea, cine zice ca lumea are nevoie?
    Soția zice că eu cad în plasa ofertelor, eu zic că ea. Cine are dreptate?`,
  "fluenta-adevar": `
    Pare mai adevărat un text dacă se citește ușor?
    scris gri deschis pe fond alb, conteaza la incredere?
    Ce contrast să am între litere și fundal ca să se poată citi pe telefon?
    Am făcut afișul cu litere galbene pe alb și nimeni nu înțelege nimic.
    cat de mari sa fie literele pe ecranul telefonului
    E adevărat că oamenii cred mai repede ce e scris clar?
    culoarea textului schimba daca lumea ma crede?
    Clienții în vârstă nu pot citi meniul pus pe site.
    rosu pe verde se citeste prost, ce culori aleg pentru anunt
    Schimb culoarea scrisului ca să par mai de încredere sau doar ca să se vadă?
    subtitrarile din clip se pierd pe fundal, cum le fac lizibile
    Un site cu scris spălăcit pare mai puțin serios?
    cum verific daca se citeste bine textul de pe pagina mea
    Dacă un lucru e ușor de citit, înseamnă că e și corect?`,
  "protocol-contact": `
    Dacă oamenii din grupuri diferite se cunosc între ei, scad prejudecățile?
    cum fac copiii romi si romani sa se inteleaga mai bine la scoala
    ONG-ul nostru vrea să apropie localnicii de refugiați. Ajută o masă comună?
    E adevărat că te temi de străini doar până ajungi să cunoști unul?
    taica-meu vorbea urat de straini pana a lucrat cu unul
    Ajunge să-i pun în aceeași clasă sau trebuie să facă ceva împreună?
    cat de mult se schimba omul daca are un prieten de alta religie
    Tabăra cu copii din două etnii schimbă ceva sau e doar frumos în poze?
    ipoteza contactului allport
    Am angajat un băiat dintr-un centru și clienții se uită ciudat. Se obișnuiesc?
    cum scapa un sat de ura fata de vecinii din celalalt sat
    Fac un documentar despre două comunități care nu se suportă. Îi aduc față în față?
    de ce au prejudecati mai mari cei care n-au cunoscut niciodata pe nimeni de acolo
    Un proiect cu tineri cu dizabilități la noi la club îi face pe ceilalți mai deschiși?`,
  "protocol-harlow": `
    Experimentul cu puii de maimuță și mama de pânză, ce a arătat?
    maimutica ce alegea mama moale in loc de cea cu lapte
    Copilul are nevoie mai mult de mâncare sau de brațe?
    E adevărat că puii lipsiți de atingere cresc speriați?
    harlow experimentul cu mama de sarma
    De ce se liniștește bebelușul când îl ții la piept, chiar dacă a mâncat deja?
    daca il tin mult in brate il rasfat?
    De ce nu se desparte copilul de păturica lui moale?
    am luat un catelus speriat, cum il linistesc, doar cu mancare nu merge
    Vreau să povestesc într-un clip experimentul crud cu maimuțele. Ce e corect să spun despre copii?
    iubirea de mama vine din faptul ca te hraneste?
    Se poate trage o concluzie despre bebeluși din ce au făcut niște macaci?
    lucrez la un centru de copii, ajunge sa fie hraniti si curati?
    De ce fug puii la ceva moale când se sperie?`,
  "protocol-ebbinghaus": `
    Cât uităm din ce am învățat după o zi?
    curba uitarii
    Învăț cuvinte în engleză și a doua zi nu mai știu mai nimic.
    E adevărat că uiți jumătate în prima oră?
    cand repet lectia ca sa nu o uit, peste o ora sau peste o saptamana?
    Am ținut un curs angajaților și după o lună parcă n-ar fi fost.
    omul care a invatat silabe fara sens ca sa vada cat uita
    Dacă reiau ceva ce am uitat, îl învăț mai repede a doua oară?
    am tocit toata noaptea pentru examen si dupa o saptamana s-a dus tot
    Ebbinghaus a testat pe câți oameni?
    clientul uita ce i-am explicat pana ajunge acasa
    Graficul ăla cu cât la sută uităm, pe care îl arată toți trainerii, e valabil pentru oricine?
    Ce-am învățat acum o lună s-a șters de tot sau mai rămâne ceva?
    uitam repede la inceput si apoi mai incet?`,
  salienta: `
    Ajută să-i sperii pe clienți ca să cumpere sau îi blochez?
    fac un afis cu pericolul de incendiu de la centrale vechi, cum il fac sa nu sperie degeaba
    Le-am spus pacienților ce pățesc dacă nu vin la control și tot nu vin. Ce să adaug lângă sperietură?
    de ce ne sar in ochi stirile cu accidente si restul le uitam
    Ce face amigdala în creier?
    E adevărat că amigdala e centrul fricii?
    am un ONG pentru siguranta rutiera, punem poze socante sau spunem ce sa faca omul?
    De ce ținem minte mai bine o întâmplare care ne-a speriat decât o zi obișnuită?
    Vreau să avertizez oamenii de gazul scăpat, dar nu știu ce să scriu după partea cu pericolul.
    campaniile care sperie chiar functioneaza?
    Cum îi conving pe șoferi să schimbe plăcuțele de frână fără să-i bag doar în panică?
    creierul observa intai pericolul?
    Filmez un clip despre înec la copii. Ce le dau părinților de făcut, ca să nu rămână doar cu groaza?
    de ce imi fuge atentia imediat la ceva periculos, chiar daca sunt ocupat cu altceva`,
  "wanting-liking": `
    De ce tot dau scroll deși nici nu-mi mai place ce văd?
    mananc chipsuri desi nu ma mai bucura deloc, de ce le vreau totusi
    E același lucru să vrei ceva și să-ți placă?
    Am poftă de țigară toată ziua și când o aprind nu simt nimic.
    cum scap de pofta de dulce cand stiu ca dupa imi pare rau
    Copilul cere tableta întruna, dar când o are pare plictisit. Ce se întâmplă?
    de ce vreau ceva si dupa ce il am nu ma bucur
    Dopamina înseamnă plăcere sau dorință?
    Deschid aplicația din reflex și o închid dezamăgit, de zece ori pe zi.
    Clienta mea tot comandă haine și îmi zice că nici nu le mai poartă cu drag. De ce continuă?
    ma uit la seriale din inertie, nu mai simt nicio placere
    Cum mă las de un obicei: arunc lucrul sau scap de ce îmi aduce aminte de el?
    poti sa fii dependent de ceva ce nu iti mai place?
    Tot îmi vine să joc la păcănele, deși de mult nu mai e distractiv.`,
  "axa-stres": `
    Stresul e mereu rău sau poate să și ajute?
    de ce uit tot cand sunt stresat de luni de zile
    Lucrez fără zi liberă de jumătate de an la brutărie și nu mai pot gândi limpede.
    E adevărat că stresul lung strică memoria?
    cum ma refac dupa o perioada grea la munca
    Am sezon plin la pensiune și sunt mereu în alertă, chiar și când se culcă turiștii.
    stres scurt sau stres continuu, care e diferenta
    De ce nu mai reușesc să fac planuri pe termen lung când sunt epuizat?
    Angajații mei sunt obosiți și irascibili după luni de ore suplimentare. Ce le dau ca să-și revină?
    nu ma pot opri din gandit la firma nici noaptea in pat
    Ce face cortizolul în corp?
    Înainte de examen am emoții și învăț mai bine, dar după sesiune sunt praf. De ce?
    cum stiu ca stresul m-a dus prea departe
    Sunt contabil și în perioada declarațiilor corpul meu nu mai iese din alarmă. Ajută dacă pun o oră fixă de închidere?`,
  "reglare-emotie": `
    Cum îmi stăpânesc nervii cu un client care țipă la mine?
    e bine sa tii in tine cand esti suparat?
    Zâmbesc toată ziua la recepție deși fierb pe dinăuntru și seara sunt terminată.
    cum ma calmez inainte sa raspund la un mesaj urat
    De ce mă simt mai rău când mă prefac că nu m-a deranjat nimic?
    Să-mi ascund furia sau să mă gândesc altfel la ce s-a întâmplat?
    ajuta sa spui cu voce tare ce simti?
    Am plâns în fața unui client și vreau să știu cum mă controlez data viitoare.
    cum il ajut pe copil sa isi gestioneze furia
    Primesc comentarii răutăcioase la clipuri și mă aprind. Ce fac din timp, ca să nu ajung acolo?
    E adevărat că dacă îți înăbuși emoțiile corpul rămâne agitat?
    sefa ma nedreptateste, sa ma linistesc sau am dreptate sa fiu furios
    cum schimb felul in care vad o situatie care ma enerveaza
    Mă apucă tracul înainte să cânt la nuntă și încerc doar să nu se vadă.`,
  obedienta: `
    experimentul ala cu socurile electrice
    De ce fac oamenii lucruri rele doar pentru că le-a zis șeful?
    am facut ce mi-a cerut patronul desi stiam ca nu e corect, de ce n-am zis nu
    E adevărat că oamenii obișnuiți pot răni pe cineva dacă primesc ordin?
    Cum fac ca angajații să mă oprească atunci când le cer ceva greșit?
    Contabila a semnat niște acte pentru că așa i s-a spus de sus.
    cum ajunge un om cumsecade sa execute ordine crude
    Vreau ca mecanicii din service să poată refuza o lucrare nesigură, chiar dacă le-o cer eu.
    „Eu doar am executat ordinul” e o scuză sau chiar așa funcționează omul?
    Fac un documentar despre gardieni și caut de ce s-au supus.
    mi s-a cerut intai ceva mic, apoi tot mai mult, si am ajuns sa fac ceva de care mi-e rusine
    De ce e mai ușor să faci rău cuiva pe care nu-l vezi?
    asistentele asculta de medic chiar daca doza e gresita?`,
  deindividualizare: `
    De ce sunt oamenii atât de răi în comentarii când n-au numele la vedere?
    sub masca omul se poarta altfel?
    Pe grupul nostru de cartier, conturile fără poză înjură cel mai tare.
    e adevarat ca in multime oamenii isi pierd capul
    Să las comentarii anonime pe site sau să cer numele?
    Galeria de pe stadion urlă lucruri pe care niciunul nu le-ar spune singur.
    cum opresc jignirile de pe forumul meu
    Dacă toți poartă aceeași uniformă, se schimbă cum se poartă?
    Copilul meu e cuminte acasă, dar cu gașca face prostii.
    anonimatul ne face mai rai sau doar mai ca ceilalti
    Am pus o cutie de sugestii fără nume și au scris numai răutăți. De ce?
    Cum îi fac pe voluntari să se poarte frumos când sunt mulți și nu-i cunoaște nimeni?
    de ce un grup de anonimi poate fi si foarte generos, nu doar agresiv
    Ajută să le spun oamenilor pe nume ca să se poarte mai civilizat?`,
  "cascada-informationala": `
    De ce se duc toți la restaurantul plin deși cel gol poate fi mai bun?
    in sedinta toti repeta ce a zis primul
    Cum aflu ce crede fiecare angajat, fără să se ia unul după altul?
    Toată lumea a cumpărat și am cumpărat și eu, deși știam că nu e bun.
    sa votam cu mana ridicata sau pe biletele?
    Dacă o mie de oameni aleg ceva, chiar înseamnă că e bun?
    primele recenzii le influenteaza pe toate celelalte?
    De ce ajunge o părere greșită să fie crezută de toți, când fiecare avea dubii?
    Șeful vorbește primul și după aia nimeni nu mai spune altceva. În ce ordine să ne dăm cu părerea?
    cum rup sirul cand toti merg dupa altii
    Juriul de la concurs s-a luat după prima notă dată. Cum fac la anul?
    Prietenii investesc în ceva doar pentru că investesc și alții, nimeni nu știe de ce.
    de ce ne luam dupa ceilalti desi noi stim altceva
    Clipul are deja multe aprecieri și de asta mai primește? Sau chiar e bun?`,
  "angajament-prealabil": `
    Cum mă oblig să pun bani deoparte înainte să-i cheltui?
    ulise legat de catarg
    Seara îmi promit că mă trezesc la 6, dimineața opresc ceasul. Ce pot aranja dinainte?
    merge sa dau bani unui prieten si sa ii pierd daca nu ma tin de sala?
    Dacă îmi pun singur termene, le respect mai bine?
    cont de economii din care nu pot scoate bani, ajuta?
    Vreau să mă las de fumat și știu că o să cedez. Cum îmi tai calea din timp?
    Elevii mei zic că învață și nu se țin. Să-i pun să semneze ceva?
    cum fac sa nu mai cheltui banii firmei imediat ce ii incasez
    Mi-am dat telefonul soției ca să termin de montat clipul. E o metodă bună?
    un contract cu mine insumi chiar functioneaza?
    Hotărăsc ceva când sunt calm și fac pe dos când mă ia pofta.
    Câți oameni renunță chiar dacă au pus bani la bătaie că se țin de plan?
    sa blochez aplicatiile dinainte sau sa ma bazez pe vointa`,
  "conditionare-clasica": `
    De ce tresar la sunetul de mesaj chiar dacă nu mă uit?
    cainele lui pavlov
    Să las sunetul la telefon când lucrez sau îl opresc?
    ma distrage un bip de notificare daca nu raspund la el?
    Când aud soneria aia, mă gândesc imediat la vești proaste de la bancă.
    la salon suna telefonul intruna si pierd sirul la tuns
    De la cine să las notificările cu ton și de la cine nu?
    E adevărat că sunetele telefonului ne dresează?
    copilul se intoarce din teme la fiecare clinchet de pe grupul clasei
    Apelul te încurcă mai mult decât mesajul?
    Am auzit același ton la telefonul altcuiva și am sărit să-l iau pe al meu.
    cum fac sa nu mai reactionez la fiecare sunet din telefon
    Lucrez la strung cu telefonul în buzunar și țiuie toată ziua. Cât de rău e?
    dupa un timp te obisnuiesti cu soneria si nu te mai deranjeaza?`,
  "reziduu-atentie": `
    De ce nu mă pot concentra după ce las o treabă la jumătate?
    raspund la mesaje intre doua programari si apoi nu mai stiu unde eram
    E mai bine să termin un lucru înainte să trec la altul?
    sar de la montaj la mailuri si inapoi si nu termin nimic
    De câte ori pe zi să-mi citesc mesajele ca să pot și lucra?
    multitasking-ul chiar ne scade randamentul?
    Mă gândesc încă la factura neterminată când vorbesc cu următorul client.
    cum imi impart ziua cand am zece treburi marunte deodata
    Fac contabilitate la mai multe firme și mă tot mut de la una la alta. Pierd timp din cauza asta?
    mintea imi ramane la ce faceam inainte
    Întrerup mecanicul de la o mașină ca să se uite la alta. Greșesc?
    Generația tânără chiar poate face mai multe lucruri odată?
    cat costa sa schimbi des sarcina
    Să le grupez pe toate de același fel sau să le iau cum vin?`,
  "verificare-siguranta": `
    Verific de cinci ori dacă am încuiat atelierul. De ce nu-mi trece?
    ma uit in cont la fiecare ora ca sa fiu linistit
    De ce mă liniștesc o clipă când verific și apoi îmi e și mai frică?
    am trimis oferta si tot intru sa vad daca a citit-o clientul
    Cum scap de obiceiul de a verifica aragazul la nesfârșit?
    caut simptome pe internet ca sa ma calmez si ma sperii mai tare
    Îmi sun fata din oră în oră să văd că e bine. E normal sau îmi hrănesc teama?
    sa ma abtin sa verific sau sa verific odata si gata?
    Recitesc fiecare mesaj de zece ori înainte să-l trimit, de frică să nu fi greșit.
    ii cer sotului mereu sa ma asigure ca totul e ok
    Dacă nu mă mai uit la știri o oră, mă apucă neliniștea.
    cat sa astept inainte sa verific din nou
    Când e bine să verifici și când e doar anxietate?
    Mă uit întruna la statisticile clipului ca să mă liniștesc că merge.`,
  "meniu-algoritmic": `
    Eu aleg ce văd pe telefon sau alege aplicația pentru mine?
    de ce imi apar mereu aceleasi clipuri
    Cum văd postările în ordinea în care au fost puse, nu cum vrea platforma?
    Am un magazin online și pun primele produsele care îmi convin mie. E cinstit?
    cine hotaraste ce e primul in lista
    Pare că aleg liber, dar aleg doar din ce mi se arată.
    ce pun primul in meniul de la restaurant, si trebuie sa le spun oamenilor de ce?
    E manipulare să ordonezi produsele într-un anume fel?
    algoritmul decide in locul nostru?
    Aplicația de livrări îmi arată sus restaurante plătite și nu scrie nicăieri.
    cum le spun clientilor dupa ce criteriu sunt puse produsele pe site
    Copilul zice că el își alege singur ce se uită. Chiar așa e?
    recomandarile de filme imi ingusteaza gusturile?
    Dacă apăs eu pe buton, mai pot zice că m-au păcălit?`,
  grandstanding: `
    De ce se dau unii mari moraliști pe internet?
    omul asta chiar e revoltat sau vrea doar aplauze
    Cum îmi dau seama dacă cineva e indignat sincer?
    Fiecare vrea să pară mai bun decât celălalt în comentarii la o faptă rea.
    aprecierile ne fac sa scriem tot mai furios?
    Firma mea face donații. Să mă laud cu ele sau par fals?
    de ce primesc mai multe like-uri cand ma revolt
    Am observat că postez tot mai indignat de când am urmăritori.
    E adevărat că oamenii recunosc că fac morală ca să fie văzuți bine?
    cum tinem o discutie in ong fara ca fiecare sa se dea virtuos
    Colegul predică despre cinste la ședință, dar numai când e șefa de față.
    sa laud public pe cine a ajutat sau pe cine vorbeste frumos?
    te-ai mai revolta daca nu te-ar vedea nimeni?
    Se ceartă toți pe grup cine e mai corect moral și nu face nimeni nimic.`,
  "dependenta-dezbatere": `
    Sunt dependent de telefon sau doar îl folosesc mult?
    detoxul de dopamina chiar functioneaza?
    Fiul meu stă șase ore pe zi pe jocuri. E dependență?
    cum stiu daca e adictie sau obicei
    Există dependență de rețele sociale ca boală?
    Stau pe telefon toată seara, dar merg la muncă și văd prieteni. Trebuie să mă îngrijorez?
    am citit ca toti suntem dependenti de ecrane, e adevarat?
    Când e cazul să merg la un specialist pentru cât stau online?
    pauza de o saptamana fara ecrane ma vindeca?
    Soțul nu mai doarme, nu mai iese și nu se poate opri din jocuri.
    ce semne arata ca ai pierdut controlul
    Vreau să fac un clip despre dependența de telefon și nu știu dacă e corect cuvântul.
    ce pun in locul telefonului ca sa stau mai putin pe el
    Elevii spun că sunt „addicted”. E doar un fel de a vorbi?`,
  "protocol-ledoux": `
    E adevărat că frica ajunge în creier pe un drum scurt, înainte să gândim?
    corpul reactioneaza inainte sa simti frica?
    Am sărit de o creangă crezând că e șarpe și abia apoi m-am speriat.
    ledoux calea joasa si calea inalta
    Ce s-a dovedit la șobolani despre frică și nu la oameni?
    de ce imi bate inima inainte sa imi dau seama ca mi-e frica
    E același lucru reacția corpului la pericol și sentimentul de frică?
    un trainer zice ca amigdala ne ia controlul in milisecunde, e corect?
    Creierul de reptilă care reacționează primul e o poveste sau știință?
    Am auzit la un podcast că avem două drumuri ale fricii în cap.
    omul ala cu amigdala si sobolanii ce a zis de fapt pana la urma
    La un pas de accident am frânat fără să gândesc, tremuratul a venit după.
    pericolul e judecat rapid sau trece prin tot creierul
    Pregătesc un material video despre cum apare frica și nu vreau să repet un mit. Cum e de fapt?`,
  "protocol-asch": `
    experimentul cu liniile
    Câți oameni spun o prostie doar pentru că așa zic ceilalți?
    de ce am zis ca ei desi vedeam clar ca gresesc
    E adevărat că o treime dintre oameni cedează la presiunea grupului?
    La ședință toți au spus că e bine și am tăcut, deși se vedea greșeala.
    un singur om care zice altfel schimba ceva?
    Cum îi dau curaj cuiva din echipă să spună că nu e de acord?
    solomon asch 1951
    Elevul meu știa răspunsul corect, dar l-a schimbat când a auzit clasa.
    cati nu cedeaza deloc cand toti ceilalti spun altceva
    Oamenii se conformează chiar și la lucruri evidente?
    Vreau să povestesc într-un clip studiul despre conformism. Care sunt cifrele corecte?
    prietenii ziceau ca rochia e bleu si am zis si eu, desi o vedeam verde
    La degustare toți au lăudat vinul oțetit. Dacă unul strâmba din nas, vorbeau și alții?`,
  "protocol-libet": `
    Avem liber arbitru sau creierul decide înaintea noastră?
    experimentul cu degetul si creierul care hotaraste primul
    E adevărat că s-a dovedit că liberul arbitru nu există?
    libet
    Am citit că hotărârea e luată în creier înainte să știm noi. E sigur?
    creierul stie ce o sa fac inainte sa stiu eu?
    Un prof ne-a zis că nu alegem nimic, că s-a măsurat cu electrozi.
    ce a aratat schurger despre decizii
    Dacă totul e hotărât de creier, mai sunt vinovat de ce fac?
    s-a contrazis studiul ala cu liberul arbitru?
    Vreau să fac un episod despre liberul arbitru. Ce dovadă a căzut între timp?
    cu cat timp inainte se vede in creier ca o sa misti mana
    Semnalul din creier de dinaintea unei mișcări este chiar decizia?
    ma cert cu un prieten: el zice ca suntem roboti, ca a demonstrat stiinta`,
  "protocol-wason": `
    testul cu patru carti
    De ce căutăm doar dovezi că avem dreptate?
    cum imi verific o idee de afacere fara sa ma pacalesc singur
    Întreb doar clienții mulțumiți și zic că totul merge bine.
    Ghicitoarea aia cu 2 4 6, de ce greșesc toți?
    sunt sigur ca reclama aduce clienti, cum aflu daca ma insel
    Cine din echipă să caute unde e greșit planul?
    wason vocala si numar par
    Mecanicul a zis din prima că e pompa și a căutat numai semne de pompă.
    ce intrebare imi poate darama teoria
    E adevărat că cei mai mulți oameni pică un test simplu de logică?
    Cum testez o regulă: caut cazuri care se potrivesc sau cazuri care o strică?
    am crezut ca postez bine la ora 6 si m-am uitat doar la clipurile care au mers
    Vreau să pun pe cineva să-mi critice proiectul, dar toți mă aprobă din politețe.`,
  "amplificare-vizuala": `
    De ce atrage privirea o față speriată?
    pun pe miniatura o fata ingrozita sau cifra?
    Vedem mai bine când ne uităm la un chip speriat?
    am pus o poza cu un om inspaimantat si nimeni n-a mai vazut pretul
    E adevărat că fără amigdală nu mai observi fețele de frică?
    cum pun si o cifra importanta si o fata speriata in acelasi cadru
    Fac un documentar și am un prim-plan cu o femeie îngrozită. Mai citește lumea textul de lângă?
    creierul vede mai tare fetele de frica?
    Ce se întâmplă în ochi și în creier când vezi o expresie de groază?
    fata speriata in reclama fura atentia de la mesaj?
    Pe afișul ONG-ului avem un copil speriat și un număr mic jos. Nimeni nu reține numărul.
    pacientii cu amigdala distrusa cum vad fetele
    Când intră statistica în clip: înainte de imaginea cu omul speriat sau după?
    am auzit ca frica vizuala ne opreste judecata, s-a masurat asta?`,
  "protocol-replicare": `
    Câte studii de psihologie mai ies când sunt refăcute?
    mai pot avea incredere in psihologie?
    Am citit că un truc crește vânzările cu 30%. Cât să cred?
    e adevarat ca jumatate din studii sunt false
    Cursul de marketing promite procente mari dintr-un studiu. La ce câștig să mă aștept de fapt?
    criza replicarii
    De ce nu mi-a ieșit și mie rezultatul din articolul ăla?
    un studiu zice una, altul zice pe dos, pe care il cred
    Cum verific dacă o cercetare citată pe internet ține?
    am aplicat ce scria in carte si n-am vazut nici un sfert din ce promitea
    Dacă un studiu e publicat într-o revistă serioasă, e sigur adevărat?
    de ce efectele din studii sunt umflate
    Vreau să citez un studiu în clip. Ce întreb înainte ca să nu mă fac de râs?
    36 la suta din psihologie e buna si restul gunoi?`,
  "protocol-drm": `
    De ce îmi amintesc ceva ce nu s-a întâmplat?
    memoria poate inventa lucruri?
    Jur că a zis cuvântul ăla și pe înregistrare nu e.
    martorul e foarte sigur pe el, inseamna ca spune adevarul?
    Testul acela cu lista de cuvinte în care toți își amintesc „somn”.
    amintiri false experiment
    Fac un documentar cu martori. Cum verific ce povestesc?
    sotia zice ca am promis ceva, eu stiu sigur ca nu, cine are dreptate
    Clientul e convins că i-am spus alt preț. Poate chiar crede asta?
    E adevărat că poți avea o amintire falsă fără să te influențeze nimeni?
    ce il intreb pe un martor ca sa vad daca tine minte sau completeaza
    Am învățat o listă pentru test și am scris un cuvânt care nu era acolo.
    daca iti amintesti clar ceva, sigur s-a intamplat?
    Cât de des își amintesc oamenii cuvinte pe care nu le-au auzit?`,
  "protocol-schiller": `
    Se poate șterge o frică din memorie?
    am auzit ca la 10 minute dupa ce iti amintesti poti schimba amintirea
    De ce se întoarce frica după ce credeam că am scăpat de ea?
    studiul cu patratul colorat si frica stearsa
    Dacă îmi aduc aminte de spaimă și apoi stau liniștit, îmi trece?
    e adevarat ca amintirile se pot rescrie cand le scoti la suprafata
    Cineva vinde ședințe care promit ștergerea traumei în câteva minute. E ceva real în spate?
    cand trebuie sa vii cu lucrul linistitor dupa ce ai trezit frica
    Mi-a fost frică de câini, m-am dezobișnuit și acum iar mi-e frică.
    reconsolidarea memoriei functioneaza la oameni?
    Merge metoda asta și pentru stres posttraumatic?
    s-a contestat studiul in care frica nu se mai intorcea?
    Vreau să fac un clip despre cum scapi definitiv de o teamă. Ce am voie să promit?
    la 10 minute sau la 6 ore dupa ce ti-ai amintit, conteaza?`,
  "protocol-acuratete": `
    De ce dau oamenii mai departe știri false?
    mama imi trimite numai prostii pe whatsapp, cum o fac sa verifice
    Cum îi fac pe oameni să se gândească dacă e adevărat înainte să distribuie?
    am dat share la ceva si apoi am aflat ca era fals
    Oamenii distribuie minciuni intenționat sau din neatenție?
    ajuta sa intrebi e corect? inainte de buton
    Administrez un grup mare și se umple de știri inventate. Ce mesaj pun?
    de ce distribuim fara sa citim
    Știam că titlul e dubios și tot l-am trimis prietenilor.
    cum opresc zvonurile false despre brutaria mea din grupul orasului
    E mai bun un avertisment scurt sau niște sfaturi despre cum citești o știre?
    elevii mei dau mai departe orice vad, ce exercitiu fac cu ei
    Regulile grupului despre știri false nu le citește nimeni. Unde pun întrebarea?
    se poate reduce raspandirea stirilor false cu o simpla intrebare?`,
  "protocol-pygmalion": `
    E adevărat că elevii devin mai deștepți dacă profesorul crede în ei?
    efectul pygmalion
    Dacă îi spun copilului că e deștept, chiar ajunge mai deștept?
    studiul cu profesorii carora li s-a spus ca unii copii o sa infloreasca
    Învățătoarea l-a trecut la „slabi” și de atunci nu-l mai ascultă. Îi strică notele?
    daca am asteptari mari de la angajati, o sa lucreze mai bine?
    Cât contează ce crede profesorul despre un elev?
    predau engleza la copii, cum le arat ca am incredere in ei fara vorbe goale
    La un curs ni s-a zis că așteptările ridică IQ-ul. E chiar așa?
    profetia care se implineste singura la scoala
    Contează la ce vârstă începe un copil să fie încurajat de învățător?
    bloomers oak school
    Am un ucenic pe care toți îl cred slab. Dacă îl tratez ca pe unul bun, se schimbă ceva?
    cate puncte de iq castiga copiii in care crede profesorul`,
  "protocol-aronson": `
    Dacă intri greu într-un grup, îl apreciezi mai mult?
    sa pun o proba grea la intrarea in club sau sa fie usor?
    De ce țin studenții la frății după ce au fost umiliți la inițiere?
    botezul bobocilor chiar ii leaga?
    Vreau un grup închis pentru cursanți. Îi pun să treacă un test greu ca să prețuiască locul?
    am muncit atat sa intru aici incat zic ca e grozav, desi e plictisitor
    Cum îi fac pe voluntarii noi să se simtă legați de ONG?
    experimentul cu fetele care citeau un text rusinos ca sa intre in grup
    E adevărat că ce obții cu suferință ți se pare mai valoros?
    la noi in echipa noii angajati sunt pusi la incercari urate, zice seful ca ii uneste
    Ce leagă mai bine un membru nou: o intrare grea sau un cadou de bun venit?
    s-a mai confirmat studiul despre initierea dura?
    Comunitatea mea plătită are formular lung de înscriere și mă gândesc să-l fac și mai greu.
    aronson si mills 1959`,
  "marker-somatic": `
    E adevărat că fără emoții nu putem lua decizii?
    sa ma iau dupa ce simt in stomac cand aleg?
    Cum îl fac pe client să simtă acum cât îl costă peste un an reparația amânată?
    jocul ala cu cartile si pacientii cu creierul lovit
    De ce unii oameni inteligenți aleg mereu prost pe termen lung?
    damasio
    Am o presimțire rea despre un contract. Corpul știe ceva ce eu nu știu?
    am citit ca 95% din decizii sunt emotionale, e adevarat?
    Tatăl meu a avut un accident la cap și de atunci face numai afaceri proaste, deși gândește bine.
    le arat pacientilor un tabel cu costuri viitoare si nu ii misca deloc
    Când se strânge stomacul la o ofertă, e un semn bun de ascultat?
    phineas gage si deciziile
    Cum arăt o pierdere din viitor ca să pară reală azi, nu doar niște cifre?
    de ce alege cineva castigul mare de acum desi pierde la final`,
  "mobilizare-fata": `
    Ce aduce oamenii la vot: afișele sau vizita la ușă?
    mergem din usa in usa pentru referendumul local sau dam mesaje?
    ONG-ul nostru vrea să scoată tinerii la vot. Pe ce punem banii?
    am trimis mii de mesaje sa vina lumea la vot si n-a venit nimeni in plus
    E adevărat că dacă vorbești față în față cu omul, merge mai des la vot?
    apelurile automate cu vot conving pe cineva?
    Cât crește prezența dacă baținem din poartă în poartă?
    fluturasi in cutia postala sau voluntari la usa
    Ce le spunem oamenilor la ușă ca să meargă să voteze?
    Alegem președintele asociației de proprietari și nu vine nimeni, deși am pus anunț în scară.
    merita sa platesc bannere ca sa creasca prezenta la urne
    În sat la noi oamenii nu mai ies la vot. Cum îi mobilizăm?
    mesajele in masa sau discutia personala, pentru prezenta la alegeri
    Voluntarii noștri sună cu un robot care se dă drept vecin. E bine așa?`,
  "emotii-construite": `
    Ne naștem cu emoțiile sau le învățăm?
    de ce acelasi nod in gat e o data emotie si alta data frica
    Există un loc în creier pentru tristețe?
    cum imi dau seama ce simt de fapt
    Copilul zice că îl doare burta înainte de școală. Să-i spun eu că e speriat?
    lisa feldman barrett emotii
    Oamenii din alte țări simt aceleași emoții ca noi?
    am inima care bate tare si nu stiu daca sunt nervos sau entuziasmat
    E adevărat că pe față se citește exact ce simte omul?
    in interviu il intreb daca a fost trist sau il las sa zica el cum a fost
    Emoțiile sunt declanșate de ce ni se întâmplă sau le face creierul?
    muzica asta e trista sau o fac eu trista?
    I-am spus clientei că pare supărată și s-a închis. Trebuia să o las să numească ea?
    cu cat stii mai multe cuvinte pentru ce simti, simti altfel?`,
  goebbels: `
    O minciună repetată de o mie de ori devine adevăr, cine a zis asta?
    goebbels
    Cum funcționa propaganda nazistă?
    cum recunosc propaganda dupa felul in care vorbeste
    De ce propaganda are mereu nevoie de un dușman?
    chiar a convins radioul nazist atat de multi oameni?
    Fac un documentar despre Germania anilor '30. Ce metode folosea ministrul propagandei?
    cum au fost manipulati germanii inainte de razboi
    Aud același mesaj peste tot, cu același vinovat pentru toate. Ce verific?
    cum ma apar de propaganda
    Profesorul de istorie ne-a cerut un referat despre propaganda lui Hitler. Pe ce se baza?
    ce se intampla cand o singura voce controleaza ziarele, radioul si filmul
    Se mai pot aplica azi trucurile de propagandă din regimul nazist?
    de ce credeau oamenii tot ce auzeau la radio in al treilea reich`,
  lifton: `
    Cum îmi dau seama dacă un grup e sectă?
    sora mea a intrat intr-un grup spiritual si nu mai vorbeste cu noi
    Spălarea creierului există cu adevărat?
    ce semne are o secta
    Grupul de dezvoltare personală la care merg nu ne lasă să punem întrebări.
    cum scot pe cineva dintr-o secta
    Cele opt semne ale controlului minții care sunt?
    lifton reforma gandirii china
    Cursul ăsta îmi cere să rup legătura cu prietenii care nu cred. E normal?
    prizonierii din china chiar si-au schimbat convingerile?
    Fac un documentar despre o comunitate închisă. Ce întrebări le pun foștilor membri?
    de ce nu pleaca oamenii din secte
    Liderul are un răspuns la orice și cine pleacă e trădător.
    firma asta de vanzari se poarta ca o secta, dupa ce verific?`,
  "minge-joasa": `
    Să spun prețul întreg de la început sau după ce zice da?
    am acceptat oferta si apoi a aparut o taxa in plus, de ce n-am renuntat
    Dealerul mi-a dat un preț bun și la semnat a crescut. Cum se cheamă truca asta?
    ii spun clientului de costul deplasarii din prima sau la sfarsit?
    De ce rămânem la un lucru după ce aflăm că e mai scump decât ni s-a zis?
    clientii se supara cand afla la final ca transportul e separat
    Am zis da la o ședință foto și abia apoi mi-au spus că e la 5 dimineața.
    instalatorul a zis 200 de lei si dupa ce a desfacut a zis 500
    E cinstit să anunț un preț mic și să adaug montajul după ce acceptă?
    mi-a cerut o favoare si dupa ce am acceptat mi-a zis cat dureaza
    Cum fac oferta la nuntă ca să nu pară că am ascuns orele suplimentare?
    metoda cu pretul mic la inceput care creste dupa ce te-ai hotarat
    Cum mă apăr când condițiile se schimbă după ce am bătut palma?
    merge mai bine daca ascund un cost pana accepta omul?`,
  "consens-fals": `
    De ce cred că toată lumea gândește ca mine?
    mie imi place produsul asta, deci o sa le placa si clientilor?
    Eram sigur că toți vor vrea pâine fără sare și n-a cumpărat nimeni.
    toti fac asa, nu? sau doar mi se pare
    Cum aflu ce vor clienții, nu ce aș vrea eu?
    De ce ni se pare ciudat cine alege altfel decât noi?
    credeam ca toti parintii sunt de acord cu mine si la vot am pierdut
    Îmi fac clipurile după gustul meu și mă mir că nu prind.
    ma pot lua dupa parerea mea cand aleg meniul de la nunta?
    Colegul zice că „nimeni nu mai citește mailuri” doar pentru că nu citește el.
    cat de des ne inselam cand ghicim cati sunt de aceeasi parere cu noi
    E adevărat că oamenii își cred alegerile mai normale decât sunt?
    am pus program doar dimineata ca asa mi se pare firesc si lumea se plange
    Tot satul gândește așa, zice tata, dar n-a întrebat pe nimeni.`,
  "tabara-cealalta": `
    De ce se distribuie mai mult postările care îi atacă pe ceilalți?
    noi contra ei aduce vizualizari?
    Să pomenesc adversarul în postare ca să fie dată mai departe?
    de ce sunt atat de populare postarile cu ei sunt de vina
    E adevărat că dacă scrii despre tabăra adversă crește șansa de share?
    am scris de bine despre ai nostri si nimic, am scris de rau despre ceilalti si a explodat
    Canalul meu despre două echipe rivale merge doar când îi iau peste picior pe ceilalți.
    de ce feedul e plin de postari despre dusmanii cuiva
    Cât urcă distribuirile dacă numești tabăra cealaltă?
    67% mai multe distribuiri studiu postari politice
    Îmi e teamă că învrăjbesc lumea dacă tot scriu despre „ceilalți”, dar așa am audiență.
    rautatile despre grupul opus se raspandesc mai repede?
    ONG-ul nostru să numească vinovatul în postare sau doar problema?
    Se aplică și la noi studiul american despre postările care îi vorbesc de rău pe adversari?`,
  "protocol-canetti": `
    Ce se întâmplă cu un om când intră într-o mulțime?
    canetti masele si puterea
    De ce ne simțim toți egali la un concert mare?
    cum se naste o multime din niste oameni stransi la un loc
    De ce îți place înghesuiala la concert, deși în autobuz o urăști?
    filmez un festival, la ce ma uit ca sa se simta multimea
    Cânt la nunți și e un moment când toți devin una pe ring. Ce e acel moment?
    de ce vrea o multime sa fie tot mai mare
    Caut o carte bună despre mulțimi pentru un documentar.
    ce tine o multime impreuna si de ce se destrama
    Am pus scaune rare în piață și n-a fost atmosferă deloc. Contează să stea lumea strânsă?
    omul care a scris despre mase si a luat nobelul ce zicea
    O mulțime fără un scop comun se împrăștie?
    descarcarea multimii ce inseamna`,
  "protocol-albert": `
    experimentul cu bebelusul si sobolanul alb
    De unde vin fricile copiilor, se nasc cu ele?
    micul albert ce a patit dupa
    Copilul meu s-a speriat de un aspirator și acum plânge la orice lucru cu blană sau zgomot.
    se poate invata frica?
    E adevărat că au speriat intenționat un bebeluș pentru știință?
    de ce i-e frica de toti cainii daca l-a latrat unul singur
    Watson și copilul speriat cu o bară de metal
    fetita a auzit un tunet cand era langa pisica si acum fuge de pisica
    Pot să mă bazez pe un experiment făcut pe un singur copil?
    Fac un clip despre experimente crude din psihologie. Ce s-a întâmplat exact cu bebelușul?
    l-au vindecat pe copilul ala de frica pana la urma?
    Un pacient mic plânge când vede halatul alb, pentru că l-a durut o dată la dentist.
    de la sobolan la iepure si la haina de blana, cum se muta frica`,
  "protocol-conservare": `
    De ce crede copilul că în paharul înalt e mai mult suc?
    piaget experimentul cu plastilina
    La ce vârstă înțelege copilul că plastilina turtită e tot atâta?
    am taiat clatita in patru si copilul zice ca are mai mult
    Fetița plânge că fratele are mai mult, deși am turnat la fel în pahare diferite.
    cum testez daca un copil intelege cantitatea
    E normal ca la cinci ani să creadă că o bilă făcută cârnat cântărește altfel?
    piaget pe cati copii a facut testele
    Predau la clasele mici și unii nu pricep că greutatea rămâne aceeași când schimbi forma. Ce fac?
    copilul raspunde corect dar nu stiu daca a inteles sau a ghicit
    Ce înțelege copilul întâi: cantitatea, greutatea sau volumul?
    baiatul zice ca e la fel pentru ca n-am luat nimic, e un raspuns bun?
    Conservarea cantității la copii, pe înțelesul unui părinte?
    biscuitele rupt in doua i se pare mai mult decat unul intreg`,
};

/* Întrebări din viața de zi cu zi care seamănă cu cele ale unui vânzător: au „card”, „programare”, „titlu” sau „recenzie”, dar
   omul învață, se plânge, cumpără sau scrie cuiva drag. Una care seamănă mai mult cu ele nu deschide o lege pentru vânzători.
   Când o întrebare despre viața cuiva primește totuși un sfat de vânzare, scrie-o aici. */
export const askedInLife = `
  Am mâinile înghețate iarna. Ce fac?
  Îmi tremură mâinile când vorbesc cu cineva.
  Mă dor mâinile de la calculator.
  Mi-e dor de copilărie.
  Mi-e dor de casa bunicilor.
  S-a stricat robotul de bucătărie.
  Ce robot de aspirat să-mi iau?
  Mă uit la clipuri până adorm.
  Vorbesc cu ChatGPT când sunt singur.
  Copilul își face temele cu ChatGPT.
  Cât fac 20% din 150?
  Ce părere ai despre politică?
  Tu cu cine votezi?
  Unde găsesc o pizzerie bună în zonă?
  Cum calculez 15% din 80?
  Câinele vecinilor latră toată noaptea.
  Mi-am blocat cardul. Ce fac?
  Am uitat pinul de la card.
  Nu îmi merge cardul la bancomat.
  Nu mai merge cardul la metrou.
  Mi-au luat bani de pe card fără să știu.
  Cum plătesc cu telefonul la magazin?
  Copilul a cumpărat jocuri cu cardul meu.
  Mi-a venit cardul nou acasă.
  Cum comand o pizza?
  Ce comand la restaurant?
  Ce gătesc diseară?
  Ce mâncare fac la botez, ca să ajungă la toți?
  Mi-am comandat o rochie și e prea mare.
  Am comandat un telefon și a venit altceva.
  Nu mi-a venit comanda.
  Unde e coletul meu?
  Curierul a aruncat coletul peste gard.
  Îi trimit un pachet surorii mele.
  S-a pierdut pachetul trimis de mama.
  Ce îi pun copilului în pachet la școală?
  Vreau banii înapoi pe bilet.
  Cât durează până îmi vin banii înapoi?
  Cum fac o plângere la magazin?
  Prețul de la raft era altul decât la casă.
  Vânzătoarea a fost nepoliticoasă cu mine.
  Mi-e rușine să returnez ceva la magazin.
  Cum scap de un vânzător insistent?
  Cum îi zic nu unui vânzător care bate la ușă?
  Un agent de vânzări mă sună întruna.
  Mă bate la cap un agent de asigurări.
  Mă simt obligată să cumpăr când mă ajută cineva în magazin.
  Clientul din fața mea la coadă a țipat la casieră.
  Un client de la masa vecină urla la chelner.
  Sunt client la banca asta de zece ani.
  Nu mai vreau să primesc reclame.
  M-am săturat de reclame la televizor.
  Cum blochez reclamele de pe YouTube?
  De ce văd reclame la ce am vorbit?
  Reclama aia mă face să plâng.
  Un prieten mi-a cerut să-i fac reclamă.
  Am văzut o reclamă la un telefon. Să-l iau?
  Îmi plac reclamele amuzante.
  Copilul vrea tot ce vede în reclame.
  Ce telefon să-mi cumpăr?
  Ce marcă de mașină e mai bună?
  Îmi iau mașină nouă sau o repar pe asta?
  Am luat o bluză la reducere și nu-mi vine.
  Îmi iau frigiderul acum, la reducere, sau mai aștept?
  Mă uit la prețuri și tot nu cumpăr nimic.
  Ce mărime port la pantofi?
  Soțul meu cumpără numai prostii.
  Trebuie să vând casa părintească și îmi pare rău.
  Îmi vând mașina ca să plătesc datoriile.
  Proprietarul mi-a mărit chiria. Ce fac?
  Prețul chiriei e prea mare pentru mine.
  Mi-a cerut 300 de lei împrumut.
  Am 200 de lei până la salariu.
  Câți bani dau la nuntă, 500 sau 700?
  Cât pun în plic la botez?
  Cât bacșiș las?
  Cum îi cer șefului o mărire?
  Îi spun șefului prin mesaj sau personal?
  Îmi dau demisia prin mail sau față în față?
  Am primit o ofertă de muncă. O accept?
  Mă cheamă altă firmă la ei. Plec?
  Sunt în perioada de probă la serviciu.
  Firma unde lucrez se închide.
  Am o programare la medic.
  Am o programare la coafor mâine.
  Am uitat de programarea la dentist.
  Cum îmi fac programare la pașapoarte?
  Am rezervat o masă și nu mai pot ajunge.
  Cum anulez o rezervare la hotel?
  Site-ul primăriei nu merge.
  Nu merge site-ul de la bilete.
  Butonul de la lift nu merge.
  Cum completez formularul de la primărie?
  Am primit un mesaj ciudat pe WhatsApp.
  Cum șterg un mesaj de pe WhatsApp?
  Mă sună un număr necunoscut.
  Mă sună mereu cineva cu oferte.
  Cine m-a sunat de pe numărul ăsta?
  Mi-au spart mailul.
  Primesc prea multe mailuri.
  Cât de lung să fie un mail către profesor?
  Cum scriu un mail la secretariat?
  Îmi scrie prescurtat. Îi pasă de mine?
  Îmi răspunde după ore întregi.
  I-am scris și n-a răspuns. Îi mai scriu?
  Mi-a dat like la o poză veche.
  Mi-a pus inimioară la poză.
  Am primit comentarii urâte la poza mea.
  Cum șterg o postare veche?
  Îmi place un influencer.
  Copiii mei vor să fie influenceri.
  Câți urmăritori are vedeta mea?
  Ce poze pun pe un site de întâlniri?
  Zâmbesc în poza de buletin?
  Ce poză pun în rama de la bunici?
  Ce culoare pun la pereți?
  Ce variantă de rochie aleg pentru nuntă?
  Câte persoane chem la botez?
  Ce titlu pun la referat?
  Ce titlu dau poeziei mele?
  Cum scriu o recenzie la o carte pentru școală?
  Am de făcut o descriere la română.
  Cum fac descrierea bunicii pentru temă?
  Ce argumente pun în eseu?
  Câte cuvinte să aibă eseul?
  Am de făcut un proiect la școală despre reclame.
  Am test mâine la mate.
  Am luat o notă mică la română.
  Sunt pe locul trei la concurs.
  Am câștigat la loto.
  A făcut o glumă proastă și m-a durut.
  M-a reclamat vecina la poliție.
  Șeful m-a făcut praf în ședință.
  Mi-a zis preotul să am răbdare.
  I-am dat o a doua șansă.
  Îi zic soacrei „tu” sau „dumneavoastră”?
  Fratele meu și-a luat o mașină second hand și i s-a stricat.
  Pun sare în apa de paste?
  Pun zahăr în cafea sau renunț de tot?
  Pun geaca la spălat la 40 de grade?
  Pun alarma la șase și tot adorm la loc.
  Pun totul la suflet.
  Fac duș rece dimineața?
  Fac sport dimineața sau seara?
  Fac curățenie înainte de Paște?
  Fac baie bebelușului în fiecare zi?
  Dau apă la flori în fiecare zi?
  Dau telefonul copilului la masă?
  Dau vina mereu pe mine.
  Las copilul la bunici două săptămâni?
  Las fereastra deschisă noaptea?
  Las câinele singur opt ore?
  Cer scuze primul?
  Arăt mai bine cu părul scurt?
  Arăt obosit în toate pozele.
  Trimit felicitare sau sun?
  Trimit eu primul mesaj?
  Răspund la mesaj sau îl las să aștepte?
  Spun adevărul sau tac?
  Zic da la cununie?
  Merge cămașa albastră cu pantaloni maro?
  Merită să merg la munte pentru o zi?
  Merită să învăț germană la 40 de ani?
  Ajută ceaiul de mușețel la somn?
  Iau trenul sau autobuzul?
  Iau pastila înainte sau după masă?
  Schimb medicul de familie?
  Scot carnea din congelator de cu seară?
  Țin dietă de luni și deja mi-e foame.
  Vând mașina sau o las fratelui meu?
  Ce pun în valiză pentru trei zile?
  Ce pun la sandviș pentru școală?
  Ce scriu pe felicitarea de nuntă?
  Ce fac cu hainele vechi?
  Cât las aluatul la dospit?
  Cât țin ouăle la fiert?
  Cum scot pata de vin?
  Cum fac să adorm mai repede?
  Oamenii se uită la mine în autobuz.
  Nimeni nu mă invită nicăieri.
  Când mă trezesc noaptea nu mai adorm.
  Mi-a venit un mesaj că am câștigat un premiu, îl șterg, nu?
  Soacra vine în vizită duminică și eu n-am făcut nici curat, nici mâncare.
  Cum contest o amendă de parcare?
  Ce vin merge la pește?
  cozonacul mi s-a lasat dupa ce l-am scos din cuptor, ce am gresit la aluat
  Imprimanta scoate foile albe, deși cartușul e nou.
  cum se rezolva regula de trei simpla am uitat
  Ce cadou îi iau învățătoarei la sfârșit de an?
  Mi-au dat vecinii o găleată de prune, gem sau țuică?
  Cu ce pot înlocui smântâna într-o ciorbă de perișoare?
  Nepotul fratelui meu ce rudă e cu copiii mei?
  cum citesc contorul de apa care cifre conteaza
  Ce adaptor de priză îmi trebuie pentru Anglia?
  Administratorul mi-a trecut trei persoane la întreținere, deși suntem doi.
  Telefonul meu zice că nu mai are memorie, ce pot șterge?
  Nașa vrea alt nume pentru copil decât cel ales de noi, și botezul e sâmbătă.
  ninge la voi
  Nu-mi pornește mașina dimineața când e ger.
  nu ma mai aude nimeni la telefon cred ca s a stricat microfonul
  s a stricat aparatul de cafea de la serviciu e jale
  vecina uda florile si imi curge pe geamuri
  Ce aspirator să-mi iau, cu sac sau fără?
  Mi-a venit factura la curent de două ori mai mare decât luna trecută.
  cat tine zacusca dupa ce deschid borcanul
  seful mi-a respins concediul in august
  suntem invitati la botez ce ducem in afara de bani
  Câte calorii are o porție de mămăligă cu brânză?
  am lasat o umbrela in cosul de cumparaturi si m am dus acasa fara ea
  Vecinul de sus dă cu bormașina duminica la prânz.
  ce marime e 38 la pantofi in marimi englezesti
  Câte zile ajung ca să văd Roma pe îndelete?
  Ce acte îmi trebuie ca să înmatriculez o mașină cumpărată din Germania?
  La ce oră se fură mireasa, de obicei?
  ce jocuri putem face cu prietenii intr o seara de iarna
  Am rău de mașină pe serpentine, unde e mai bine să stau?
  De la ce vârstă scot puiul de câine afară?
  La ședința de bloc iar n-a venit nimeni, că era meci.
  cand se da ora inapoi
  Fetița mea are mâine test la matematică și abia acum mi-a zis.
  Mi-a blocat bancomatul cardul, ce fac acum?
  Mi-a rămas încărcătorul la hotel, oare mi-l trimit prin poștă?
  unde se poate juca tenis de masa in cartier
  ce pun in bagajul de mana la avion
  am gasit 50 de lei intr o haina veche ce bucurie
  Cum scot o pată de vin roșu de pe fața de masă albă?
  cum rambursez anticipat o parte din credit
  Mi-a rămas mărunțiș cât pentru un covrig până la salariu, haha.
  colega de birou da aerul la 18 grade si eu inghet
  Credit cu dobândă fixă sau variabilă pentru o casă?
  Cine îmi poate ține câinele o săptămână cât sunt plecat?
  Lei sau euro să iau la mine în Bulgaria?
  Internetul merge în sufragerie, dar în dormitor deloc.
  Mi-a expirat buletinul, cât am la dispoziție să-l schimb?
  Se dă zi liberă pentru cununia civilă?
  pana la ce ora e voie cu muzica in bloc
  ce nume ii pun unui catel maro si pufos
  Sora mea mi-a împrumutat rochia și mi-a adus-o înapoi pătată.
  Iar m-a trezit tractorul vecinului la cinci dimineața.
  Cum aflu de cine e mașina care îmi blochează garajul?
  După-școală sau bunica, la clasa întâi?
  Câte zile de concediu am dreptul pe an dacă m-am angajat în martie?
  cat fierb ouale ca sa iasa moi in mijloc
  mi e pofta de ceva dulce si nu am nimic in casa
  Am pus prea multă sare în ciorbă, cum o mai salvez?
  Cum schimb furnizorul de energie electrică?
  unde verific daca am rovinieta valabila
  cum scap de melcii din salata
  Bicicletă sau role, ca să mă mai mișc și eu?
  s-a stricat interfonul la scara cine plateste repararea
  zilele de concediu neluate se platesc
  ce acte trebuie pt loc de parcare la bloc
  Plouă mâine la Cluj?
  Buchetul de mireasă din bujori se găsește în septembrie?
  Cum desfund chiuveta de la bucătărie fără să chem instalatorul?
  imi trebuie bilet de trimitere pt oftalmolog sau ma duc direct
  Trebuie să-mi dau demisia, câte zile are preavizul?
  La ochelari noi, magazinul are nevoie de rețetă sau îmi măsoară ei dioptriile?
  Mi-a venit altă culoare la perdele decât am comandat, eu voiam bej.
  Soțul meu sforăie și eu dorm pe canapea de-o săptămână.
  Magazinul de lângă bloc e deschis pe 1 ianuarie?
  Ce înseamnă triunghiul tăiat de pe eticheta de la cămașă?
  Mă ajuți cu o temă la istorie despre Ștefan cel Mare?
  motanul mananca doar plicuri si nu se uita la boabe
  ce perna e buna daca dorm pe o parte
  Cum se calculează salariul net din brut?
  Formație sau DJ la nunta noastră?
  Mâine e prima mea zi la serviciul nou!
  In ce zile e liber de Craciun anul asta la stat?
  am uitat ziua de nastere a nasei cum o dreg
  Pot să pun usturoi în ghiveci pe balcon?
  nu am cu cine lasa copilul ca sa merg la nunta
  Am visat că zburam deasupra satului bunicilor, ce frumos era!
  Am comandat o lampă și mi-a venit spartă, cui scriu?
  Unde găsesc nasturi mari, maro, pentru un palton vechi?
  cine plateste lumanarile de cununie nasii sau mirii
  bonul fiscal s-a sters mai e buna garantia
  Mi-a căzut telefonul în chiuvetă, îl pun în orez?
  Vreau să-mi fac programare la dentist pentru detartraj, cu cât timp înainte se sună?
  Miroase a mâncare prăjită pe toată casa scării, dar parcă mi s-a făcut și mie foame.
  Mașina de spălat face un zgomot ciudat la stoarcere și se plimbă prin baie.
  cum se numeste ce se pune copilului la mot pe tava
  Am cumpărat niște adidași și mă strâng, îi pot da înapoi dacă i-am purtat o dată în casă?
  Am primit un mesaj de la șef la zece noaptea cu programul de mâine.
  Îmi trebuie pașaport pentru pisică dacă merg cu ea în Austria?
  cum fac scrisul mai mare pe telefon pt mama
  cand se schimba cauciucurile de iarna
  A dat bruma peste flori și mi-a părut rău că nu le-am băgat în casă.
  Comand pizza sau mă apuc de gătit?
  Pot intra în Grecia doar cu buletinul?
  Cine duce tortul la birou, eu că e ziua mea sau colegii?
  Cum scot zgârietura mică de pe ușa mașinii?
  Analizele de sânge se fac pe nemâncate?
  Mi s-a prins mâncarea de fundul oalei și nu mai iese nici cu buretele de sârmă.
  Bonuri de masă: pot plăti cu ele la restaurant?
  testul auto la ochi pentru permis unde se face
  am mancat cea mai buna placinta cu mere azi
  ce culoare de zugraveala merge in dormitor cu mobila de nuc
  Să iau umbrela azi?
  Îmi schimb numele după căsătorie, ce documente trebuie refăcute?
  Știi o ghicitoare pentru copii de grădiniță?
  De unde iau certificatul fiscal pentru vânzarea casei?
  Am rămas fără locuri la grădinița de stat din cartier, unde mai pot căuta?
  program primarie vineri
  Am șters din greșeală o poză cu bunicul, se mai poate recupera?
  Cum aleg un restaurant după recenzii?
  Pot să am încredere în recenziile de la hoteluri?
  sunt adevarate parerile de pe net despre un film?
  Nu mai țin minte când am râs ultima oară.
  De când n-am mai fost fericit?
  nu mai stiu cand m-am simtit bine ultima data`;
