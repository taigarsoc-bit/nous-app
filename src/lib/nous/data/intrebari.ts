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
    Cum îmi aleg numele magazinului?
    Ce nume pun la firmă?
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
    Pot să scriu că firma mea tratează clienții cu respect?`,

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
    Prima reclamă are 31 de vânzări, a doua 27. Prima e mai bună?`,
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
    În test creștea mult, iar acum, pe tot site-ul, nu se mai vede nimic. De ce?`,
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
    Mai las varianta slabă câteva zile sau o opresc azi?`,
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
    Țintesc oameni care dau click sau oameni care cumpără?`,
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
    Google își trece în cont clienți care mă știau deja. Cum verific?`,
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
    Din câte lucruri pe care le încerc merge unul?`,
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
    Facebook a dat aproape toți banii pe o singură reclamă. E chiar mai bună?`,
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
    După reducere vând mai puțin ca înainte. De ce?`,
  "vizualizari-nu-vanzari": `
    De ce au clipurile multe vizualizări și nu vând?
    Am multe like-uri și zero vânzări.
    Am 3.000 de like-uri la reclamă și zero comenzi. E bună?
    Un clip viral aduce și clienți?
    Dacă am mulți urmăritori, vând mai mult?
    Lumea distribuie postarea, dar nu comandă nimeni.
    Contează aprecierile la o reclamă?
    Fac clipuri virale sau clipuri care vând?
    Clipul a făcut 100.000 de vizualizări și am vândut trei bucăți.`,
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
    Lumea îmi spune că vede reclama mea peste tot.`,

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
    Mai ține figura cu varianta pusă de momeală?`,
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
    Fac oferta cu trei variante?`,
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
    Ce nu se vinde îl pun în set cu altceva?`,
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
    Compar rata cu prețul unei cafele?`,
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
    Pun montajul și livrarea pe rânduri diferite sau dau un singur total?`,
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
    Le zic clienților că am crescut prețurile?`,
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
    Iau aparat de plată la târg? Vând mai mult așa?`,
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
    Mai pun și o felicitare în cutie, sau strică?`,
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
    Trec reducerea ca procent sau ca sumă?`,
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
    Cât să dureze proba, ca să mi se aboneze lumea?`,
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
    Cine merită reducerea, clientul nou sau cel vechi?`,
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
    Cum stabilesc prețul la un lucru folosit de care vreau să scap repede?`,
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
    Scriu prețul chiar în reclamă?`,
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
    Pun 200 tăiat și 149 dedesubt?`,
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
    Dau la jumătate de preț ce nu s-a vândut?`,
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
    Cum scriu prețurile în meniu?`,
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
    Dau ceva pe gratis la fiecare comandă?`,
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
    Pun un termen la reducere sau o las deschisă?`,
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
    Merge „locuri limitate”?`,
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
    Accept produsul înapoi fără întrebări?`,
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
    Meniul site-ului are prea multe pagini?`,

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
    Omul tastează ceva în căutare. Reclama mea trebuie să spună la fel?`,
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
    Merge titlul sub formă de întrebare?`,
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
    Un site mi-a notat titlul cu 92 din 100. Îl cred?`,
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
    Pe Google plătesc multe clicuri și vând foarte puțin. Ce rescriu?`,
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
    Contează să ies primul în Google?`,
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
    Când îmi caută cineva firma, apare un concurent primul. Cum reacționez?`,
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
    Bloggerița trebuie să spună că a primit produsul gratis de la mine?`,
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
    S-a uitat la o pereche de cizme. Îi arăt tot cizmele alea?`,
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
    Clientul „se mai gândește”. Când revin la el?`,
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
    De ce li se pare oamenilor că îi urmăresc reclamele?`,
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
    Site-ul meu arată vechi. Dacă îl refac, vând mai mult?`,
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
    Pozele au câțiva mega și se încarcă greu pe telefon.`,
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
    Pun un lacăt și siglele cardurilor lângă plată?`,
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
    Intră clienți pe site, se uită puțin și pleacă fără să cumpere.`,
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
    Pun poze cu oameni care chiar folosesc produsul?`,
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
    Nimeni nu observă prețul din poză. Unde îl mut?`,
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
    Ce pun pe miniatura de la video?`,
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
    Are rost o reclamă emoționantă la ceva banal, ca niște șuruburi?`,
  "fara-buton-de-cumparare": `
    95% din decizii sunt emoție?
    90% din acțiunile umane sunt din emoție?
    Cum activez amigdala ca să cumpere instant?
    Există un buton în creier care te face să cumperi?
    Neuromarketingul chiar funcționează?
    E adevărat că oamenii cumpără numai din emoție?
    Se poate vorbi direct cu creierul reptilian al clientului?
    Cât din decizia de cumpărare e inconștient?
    Merită banii un curs de neuromarketing?`,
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
    Ce spun la finalul clipului?`,
  "momeala-sexuala": `
    Să pun o femeie dezbrăcată în reclamă?
    Vinde o reclamă sexy?
    Ajută un decolteu în poza de reclamă?
    Pun un model în costum de baie lângă produs?
    Merge o reclamă cu femei frumoase la scule?
    Atrag clienți cu poze sexy?
    O reclamă provocatoare, cu trupuri goale, vinde?`,
  "gluma-si-produsul": `
    Să fac o glumă în reclamă?
    Reclama mea cu glume nu vinde. De ce?
    Merge umorul în reclame?
    O reclamă amuzantă vinde mai bine?
    Fac haz în reclamă sau rămân serios?
    Reclama e haioasă, dar nimeni nu ține minte ce vând.
    Pun o glumă care n-are legătură cu produsul?
    Aduce clienți un clip amuzant?
    Fac caterincă în postările firmei?`,
  "mai-multe-dovezi": `
    Ce scriu în reclamă ca să mă creadă lumea?
    Cum fac o reclamă care să convingă fără să mint?
    Câte argumente să pun pe pagina produsului?
    Ce dovezi pun lângă produs?
    Câte motive dau ca să cumpere cineva produsul?
    Câte avantaje trec în reclamă?
    Pun și recenzii, și certificate, și poze de la clienți, sau e prea mult?
    Dau un singur motiv sau cinci?
    Cum dovedesc că produsul chiar merge?`,
  "minus-recunoscut": `
    Spun și ce nu e bun la produs?
    E bine să recunosc un defect al produsului?
    Dacă scriu un minus al produsului, pierd clienți?
    Recunosc că livrarea durează mult?
    Produsul are un cusur. Îl spun sau tac?
    Spun în reclamă că se pătează ușor?
    Le zic din start că nu e pentru oricine?
    Recunosc că e mai scump decât la alții?
    Îi spun clientului ce nu poate face aparatul?`,
  concret: `
    Cum scriu descrierea produsului?
    Ce scriu la descriere la produs?
    Scriu „calitate superioară” sau ce face produsul?
    Ce cuvinte folosesc ca să vadă omul produsul?
    Ce scriu despre produs, în loc de „e de calitate”?
    Cum descriu o geantă ca să se vadă că e bună?
    Scriu „durabil” sau „ține 10 ani”?
    Descrierile mele sună toate la fel. Cum le schimb?
    Pun cifre în descriere sau vorbe frumoase?`,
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
    Colaborez cu o bloggeriță?`,
  "cele-mai-cerute": `
    Pun o listă cu cele mai vândute produse?
    Ajută eticheta „cel mai cumpărat”?
    Arăt ce au cumpărat alții?
    Arăt topul vânzărilor din magazin?
    Fac o secțiune cu ce cumpără ceilalți?
    Scriu „preferatul clienților” lângă produs?
    Pun pe primul loc ce se vinde cel mai bine?
    Marchez în meniu ce se comandă cel mai des?`,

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
    Îi rog pe prieteni să-mi lase recenzii?`,
  "nota-si-numarul": `
    Ce contează mai mult, nota sau numărul de recenzii?
    Am 4,3 stele. E bine?
    O notă de 5 din 5 pare falsă?
    E mai bine 4,7 din 200 de recenzii sau 5 din 3?
    Am 4,8 din 12 recenzii, iar vecinul 4,3 din 700. Cine stă mai bine?
    Nota mea a scăzut la 4,1. E grav?
    Am numai note de 5. O să pară false?
    Contează câte păreri am sau cât de bune sunt?`,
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
    Mi-a dat o stea fără să cumpere nimic.`,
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
    Le răspund și celor care mă laudă?`,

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
    Trimit newsletterul zilnic?`,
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
    Oamenii uită că au oră la salon. Ce fac?`,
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
    Îi zic clientei că i-am ținut perechea la spate?`,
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
    Nu se uită nimeni la mailurile mele. Ce fac?`,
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
    Câte propoziții pun într-un mail de ofertă?`,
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
    E mai bun un titlu scurt?`,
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
    Oamenii nu știu ce înseamnă „densitate” sau „gramaj”. Cum le spun?`,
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
    Weekendul e bun pentru postări?`,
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
    Las un mesaj automat care zice că revin?`,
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
    Pe site scriu „facem”, deși lucrez doar eu. E bine?`,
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
    Clienților le vorbesc la persoana a doua sau cu „dumneavoastră”?`,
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
    Le scriu clienților „bn” și „vb”?`,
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
    Îi trimit clientului mesaj vocal sau îi scriu?`,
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
    O clientă îmi scrie mesaje furioase că a primit altceva. Cu ce încep?`,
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
    Pun în pachet un bilet scris cu pixul?`,
  "cuvant-cu-gust": `
    Ce cuvinte să folosească influencerul în postare?
    Cum descriu o prăjitură în postare?
    Ce cuvinte fac poftă?
    Ce să spună influencerul despre crema mea?
    Cum fac să pară delicios în text?
    Cum descriu un fel de mâncare în meniu?
    Cum numesc felurile din meniu?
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
    Ce nume pun la feluri în meniu?`,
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
    Câte # pun sub poză?`,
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
    De unde știu dacă mailul cu promoția a adus bani?`,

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
    Spun prețul din prima sau abia la sfârșit?`,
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
    Un client vrea să-i las la jumătate de preț.`,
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
    I-am spus clientului cât face. Aștept să zică el ceva?`,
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
    Vreau să-mi expun produsele la o cafenea. Le scriu sau trec pe la ei?`,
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
    Pe câți oameni întreb până acceptă unul?`,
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
    Iau o unealtă folosită. Cum aflu ce hibe are?`,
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
    E destul să las clientul să vorbească sau îi și explic?`,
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
    Îi spun omului „nu trebuie să te hotărăști acum”?`,
  "pretext-gol": `
    E adevărat că oamenii fac ce le ceri dacă spui „pentru că”?
    Cum explic de ce cer avans?
    Trebuie să dau un motiv când cer ceva?
    Funcționează cuvintele „pentru că” în reclame?
    Cum le spun clienților că cer bani în avans?
    Dau un motiv când cer numărul de telefon?
    „Pentru că meriți” e bun în reclamă?
    Cum cer un avans fără să se supere clientul?
    Ce motiv dau când măresc prețul?
    Spun de ce am nevoie de adresa clientului?
    Cum îi spun omului de ce vreau bani înainte să încep lucrarea?
    Trebuie să spun de ce cer banii înainte?
    Chiar merge dacă pui un „pentru că” în reclamă?
    Cum îi spun clientului de ce vreau bani înainte?
    Le dau un motiv, chiar și unul prostesc. Zic „da” mai ușor?
    Vreau jumătate din bani înainte. Cum le-o spun frumos?`,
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
    Cum închei discuția cu un client?`,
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
    Îmi scriu dinainte ce spun la telefon unui client?`,

  /* ---------- legi mai vechi, la care se ajunge și din întrebări despre reclame ---------- */
  ancorare: `
    Arăt întâi produsul cel mai scump?
    De ce cred primul preț pe care îl văd?
    Pun un preț mare lângă al meu, ca să pară mic?
    Cu ce preț încep lista de produse?
    Îi arăt întâi varianta scumpă, apoi pe cea ieftină?
    Pun în capul listei ceva foarte scump, ca restul să pară ieftin?
    Contează primul preț pe care îl aude clientul?
    Pun primul în listă produsul scump?`,
  "norme-dovada": `
    Scriu câți clienți am?
    Merge „peste 1.000 de oameni au cumpărat”?
    Arăt că și alții cumpără produsul?
    Pun numărul de clienți pe site?
    Scriu „500 de clienți mulțumiți”?
    Zic în reclamă că vecinii au cumpărat deja?
    Ajută să arăt că mulți au luat produsul?
    Scriu câte bucăți s-au vândut până acum?`,
  autoritate: `
    Pun un medic în reclamă?
    Scriu „recomandat de specialiști” la produs?
    Ajută un specialist în reclamă?
    Produsul e testat în laborator. Scriu asta?
    Pun un doctor în halat alb în reclamă?
    Ajută dacă scriu că sunt inginer de 20 de ani?
    Cine să vorbească în reclamă, eu sau un specialist?
    Scriu pe site ce diplome am?`,
  "apel-frica": `
    Merge frica în reclame?
    Sperii omul ca să cumpere?
    Arăt în reclamă ce pățește dacă nu cumpără?
    O reclamă care sperie vinde mai bine?
    Arăt în reclamă ce pățește cine n-are asigurare?
    E bine să bag spaima în oameni ca să cumpere?
    Vând scaune auto. Arăt un accident?
    Cât de tare pot să sperii clientul?`,
  "transport-narativ": `
    Spun o poveste în reclamă?
    Merge povestea unui client în clipul meu?
    Poveste sau argumente în reclamă?
    Cum spun povestea magazinului meu?
    Povestesc în reclamă cum am început afacerea?
    Pun povestea bunicii în reclama la dulceață?
    Cum fac o reclamă ca o poveste?
    Vinde mai bine o poveste decât o listă de calități?`,
  "aversiune-pierdere": `
    Scriu în reclamă ce pierde omul sau ce câștigă?
    „Nu pierde” sau „câștigă” în reclamă?
    Pun accent pe ce ratează dacă nu cumpără?
    Scriu „economisești 200 de lei” sau „pierzi 200 de lei”?
    Îi arăt clientului cât îl costă dacă nu schimbă?
    Le spun cât pierd în fiecare lună fără produsul meu?`,
  "expunere-mera": `
    Dacă mă vede lumea des, mă place mai mult?
    Postez des ca să țină minte magazinul?
    Oamenii aleg marca pe care au mai văzut-o?
    De câte ori trebuie să mă vadă omul ca să mă țină minte?
    Dacă îmi văd des numele, au clienții mai multă încredere?
    Postez zilnic ca să mă recunoască lumea?`,
  restorff: `
    Cum ies în evidență între celelalte reclame?
    Fac produsul să arate altfel decât restul?
    Pun o culoare diferită la oferta pe care o vreau aleasă?
    Toți concurenții au reclame albastre. Fac una roșie?
    Cum fac oferta mea să sară în ochi?
    Ce fac ca să nu semăn cu celelalte firme?
    Fac un ambalaj ciudat, ca să mă remarce lumea?`,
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
    Cer și numărul de telefon la comandă?`,
  "emotie-raspandire": `
    Cum devin viral?
    De ce devin virale unele clipuri?
    Ce fel de clipuri trimit oamenii mai departe?
    Ce emoție face lumea să dea share?
    Cum fac oamenii să distribuie clipul?
    Merge mai bine un clip trist sau unul vesel?
    Se distribuie mai mult un clip care enervează?`,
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
    Cum încep scenariul unui film?`,
  reciprocitate: `
    Dau ceva gratis înainte să cumpere clientul?
    Dacă îi fac clientului un cadou, cumpără apoi?
    Ofer un ghid gratuit în schimbul adresei de mail?
    Dau o mostră ca să se simtă omul dator?
    Dacă îl ajut pe gratis pe client, mă alege pe mine?
    Ofer o cafea celor care intră în magazin?
    Dau o consultație gratis, ca să mă aleagă apoi?`,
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
    Îi dau o reducere data viitoare, după ce am dat-o în bară cu comanda lui?`,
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
    O plângere rezolvată frumos îmi aduce ceva?`,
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
    Se supără lumea dacă ajunge cu o zi peste termen?`,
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
    Îi spun clientului la ce pas sunt cu comanda lui?`,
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
    Când îi zic clientului că a plecat pachetul?`,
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
    Cum îi fac pe clienți să strângă toate cele zece cafele?`,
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
    Să fac program de fidelitate?`,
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
    Cum fac să nu renunțe oamenii la abonament?`,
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
    Merită să mă bazez pe recomandări?`,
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
    Scriu „câștigi 30 de lei” sau „fă-i cadou 30 de lei”?`,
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
    Ce îmbunătățesc întâi la magazin?`,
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
    Le dau să guste gratis. Cumpără pe urmă?`,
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
    Contează că e lucrat manual?`,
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
    Țin un discurs în care recunosc că firma a greșit. Promit ceva concret?`,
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
    E normal să revină doar câțiva?`,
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
    Bag banii în oameni noi sau în cei vechi?`,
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
    Un caz real bate o statistică?`,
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
    De unde vine ideea că reținem mai mult din ce facem decât din ce auzim?`,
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
    Cât trebuie să dureze un clip?`,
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
    De câte ori schimb direcția într-un film de douăzeci de minute?`,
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
    Spun finalul de la început?`,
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
    Pun în mail „ghici câte pâini facem pe noapte” și dedesubt numărul. Prinde?`,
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
    Las un gif haios pe fundal cât explic?`,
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
    Pun subtitrări la clip?`,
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
    am incercuit cu rosu tot ce era important si acum nu mai iese nimic in fata`,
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
    Cui dau scenariul la verificat?`,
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
    De ce se uită oamenii la clipuri triste?`,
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
    Numerele mari nu le spun nimic oamenilor. Cu ce le compar?`,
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
    Îi impresionează pe clienți termenii de neuroștiință?`,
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
    La coperțile de pe YouTube pun când verde, când galben. Rămân la o singură nuanță?`,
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
    Cum aflu sursa unei cifre?`,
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
    rochie bordo in clip, da sau nu`,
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
    Filmez borcanul întors spre mâna cu care îl iei sau cum se vede mai bine?`,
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
    Cu ce font scriu meniul?`,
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
    De ce pun mâna mereu pe ce e rotund?`,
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
    Un pop-up la intrarea pe site gonește clienții?`,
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
    Postarea mea are mult spațiu alb și o singură frază. E prea pustie?`,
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
    Vorbesc drept în cameră?`,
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
    Cum opresc furtul din raft?`,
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
    Ce melodie pun pe clip?`,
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
    Filmulețul meu cu sfaturi n-are nicio melodie. Pierd ceva?`,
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
    Montez un documentar despre mall-uri și naratorul zice că melodiile lente te fac să cheltui. E adevărat?`,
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
    Vorbesc repede sau rar în clip?`,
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
    Un client jură că n-a vrut să spargă borcanul. Judec după filmarea dată mai lent?`,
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
    filmez lumanarile in slow motion`,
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
    Filmez pe verticală sau pe orizontală?`,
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
    Ce desen bag în film ca să le rămână ideea în cap?`,
  "viteza-bucuriei": `
    Reclama mea e haioasă, dar pleacă lumea pe la jumătate. De ce?
    Pun toate glumele la început sau le las să crească?
    clipul e vesel de la cap la coada, tot la fel. e bine asa?
    Cum fac să crească veselia pe parcursul clipului?
    Unde pun surpriza într-un video?`,
  "pozitie-seriala": `
    În ce ordine pun cinci sfaturi?
    ce spun la inceput si ce las la urma, din tot ce am de zis
    Partea cea mai importantă a ajuns la mijloc. Se pierde acolo?
    Am zece avantaje de înșirat. Pe care îl zic primul și pe care ultimul?
    Cum aranjez ideile într-un discurs ca să le țină minte?`,
  "varf-final": `
    Finalul clipului contează mai mult decât restul?
    cum inchei un discurs ca sa ramana ceva in cap
    Clientul a așteptat mult, dar la plecare am fost foarte drăguți. Îl ajută cu ceva?
    Momentul cel mai tare îl pun la sfârșit?
    Repar întâi ce îl supără cel mai tare sau cum se termină vizita?
    Cum termin un clip sau un film, ca să rămână lumea cu ceva?
    Cu ce închei clipul?`,
  zeigarnik: `
    De ce îmi rămâne în cap un lucru pe care nu l-am terminat?
    fac clipul in doua parti, revin sa vada partea a doua?
    Opresc povestea fix când e mai interesantă. Se întorc?
    Zic la început că răspunsul vine la final. Ține lumea?
    mi-am lasat treaba neterminata si ma tot gandesc la ea`,
  "incarcare-cognitiva": `
    Am băgat prea multe idei într-un clip?
    oamenii imi scriu ca n-au inteles nimic din video
    Câte lucruri pot să explic într-un minut?
    Slide-urile mele sunt pline până la refuz. Strică?
    prea multe efecte si texte pe ecran deodata, ameteste lumea?`,
  "auto-referinta": `
    Zic „tu” sau „oamenii” când vorbesc în clip?
    Cum îl fac pe cel care se uită să se vadă pe el în poveste?
    sa le zic „gandeste-te la ziua ta de luni”?
    De ce prinde mai bine când vorbești despre el, nu despre tine?
    Încep discursul cu mine sau cu ei?`,
  "adevar-iluzoriu": `
    De ce ajungi să crezi o minciună dacă o auzi de o sută de ori?
    repet ideea principala de mai multe ori sau ii enervez
    De câte ori spun sloganul ca să rămână?
    O chestie falsă, spusă des, pare adevărată?
    zic acelasi mesaj in fiecare clip, ajuta?`,
  negativitate: `
    De ce se uită lumea la știri proaste?
    titlul cu ceva rau prinde mai bine decat unul vesel?
    Din o sută de comentarii bune țin minte unul urât. De ce?
    Încep clipul cu o veste proastă?
    Merge mai bine „greșeli” decât „sfaturi” în titlu?`,
  "valoare-impartire": `
    Ce îi face pe oameni să dea clipul mai departe?
    am vizualizari dar zero share-uri, de ce
    Cum fac o postare pe care să și-o trimită unul altuia?
    De ce trimite cineva un filmuleț prietenilor?
    Cum fac să meargă din om în om pe grupuri?`,
  "aproape-de-casa": `
    Prinde mai bine o știre din orașul lor decât una din țară?
    pun numele localitatii in titlu?
    Fac clipuri despre satul meu sau despre lucruri generale?
    De ce se uită lumea la ce se întâmplă pe strada ei?
    Vorbesc de judet sau de tot`,
  kuleshov: `
    Contează ce cadru pun înaintea feței?
    aceeasi fata, alta imagine langa ea. se schimba ce simte omul?
    Dacă schimb ordinea cadrelor, se schimbă emoția?
    Cum arăt la montaj că omului îi e frică?
    Pun un plan cu ușa înainte de fața lui?`,
  contagiune: `
    Dacă zâmbesc în clip, zâmbește și lumea?
    plang in fata camerei, ii ia si pe ei plansul?
    Se ia proasta dispoziție de la unul la altul?
    Vorbesc plin de energie. Se simte dincolo de ecran?
    am intrat nervos la sedinta si s-au incruntat toti`,
  "o-singura-fata": `
    Strâng bani pentru un copil bolnav. Povestesc despre el sau spun câți copii sunt?
    la o strangere de fonduri arat un caine sau tot adapostul?
    Scriu o postare pentru un caz umanitar. Cum o încep?
    Conving mai bine cifrele sau un singur om?
    De ce donează lumea pentru un copil și nu pentru o mie?
    Cum scriu o postare de donații fără să par că îi santajez?`,
  reactanta: `
    De ce face copilul exact invers decât îi spun?
    cu cat insist mai mult cu atat nu vrea
    Cum îi spun cuiva ce să facă fără să se supere?
    Cum o conving pe mama să meargă la doctor?
    îi interzic telefonul si il vrea si mai tare`,
  "canvass-adanc": `
    Cum schimb părerea cuiva care e sigur de contrariul?
    Cum vorbesc cu cineva care crede altceva fără să ne certăm?
    Merge mai bine o poveste de-a mea sau o listă de argumente?
    merg din usa in usa pentru o cauza, ce le spun oamenilor?
    Omul s-a hotărât deja. Îl mai pot face să se gândească?`,
  "protocol-backfire": `
    Dacă îi arăt cuiva că greșește, se încăpățânează și mai tare?
    corectez o minciuna in comentarii sau o fac mai mare?
    I-am dat dovada și tot nu mă crede. A fost mai rău că am zis?
    Merită să contrazic pe cineva cu cifre?
    ii zic clar ca nu e adevarat sau o iau pe ocolite`,
  prebunking: `
    Cum îi feresc pe părinți de țepele la telefon?
    le arat dinainte cum arata o inselatorie, ajuta?
    Cum îi pregătesc pe oameni să nu creadă o minciună care urmează?
    Fac un clip despre trucurile escrocilor. Îi apără?
    Ce le spun elevilor ca să recunoască o știre falsă?`,
  "influenta-continua": `
    Am corectat o știre falsă și lumea tot o crede. De ce?
    ramane ceva in cap si dupa ce afli ca nu era adevarat?
    Cum dezmint un zvon ca să dispară?
    s-a dovedit ca n-a fost el si tot il arata cu degetul
    Dau o erată la ce am spus greșit în clip. Se mai repară?`,
  "protocol-lally": `
    În câte zile se formează un obicei?
    21 de zile e pe bune?
    Cât durează până îmi intră în reflex să fac mișcare?
    ma tin de sala de doua saptamani, cand devine automat?
    Am sărit o zi. O iau de la capăt?`,
  "intentii-implementare": `
    Îmi propun și nu fac. Cum mă țin de plan?
    ma apuc de sala si renunt dupa doua saptamani, mereu la fel
    Cum fac să nu mai amân?
    îmi tot zic ca incep de luni
    Merge să-mi notez când și unde fac lucrul ăla?`,
  obicei: `
    De ce fac un lucru fără să mă gândesc la el?
    mananc seara la televizor desi nu mi-e foame
    Cum scap de un obicei prost?
    De ce iau telefonul în mână fără să vreau?
    cum imi schimb rutina de dimineata`,
  spectator: `
    De ce nu ajută nimeni când cade un om pe stradă?
    am scris pe grup ca am nevoie de ajutor si n-a raspuns nimeni
    Cum cer ajutor ca să sară cineva?
    De ce se uită toți și nu face nimeni nimic?
    la un accident filmau toti`,
  "ignoranta-pluralista": `
    La ședință tac toți și apoi îmi spun pe hol că nu sunt de acord.
    am intrebat daca e clar, n-a zis nimeni nimic si nu pricepuse nimeni
    Toți râd la gluma aia proastă și nimănui nu-i place. De ce?
    Cum aflu ce cred oamenii cu adevărat, nu ce zic în fața altora?
    credeam ca numai mie mi se pare ciudat`,
  conformitate: `
    De ce fac oamenii ce fac ceilalți?
    m-am luat dupa gasca desi stiam ca nu e bine
    De ce zic și eu ca ei când știu că greșesc?
    toti au ridicat mana si am ridicat-o si eu
    Copilul meu se ia după ceilalți. De ce?`,
  "comparatie-sociala": `
    Mă simt prost când văd ce vieți au alții pe Instagram.
    toti prietenii mei au reusit si eu nu
    De ce mă compar mereu cu ceilalți?
    fata mea zice ca toate colegele arata mai bine ca ea
    Cum nu mai pun la suflet ce postează alții?`,
  fomo: `
    De ce mi-e teamă că pierd ceva dacă nu intru pe net?
    nu suport sa stiu ca ei ies si eu stau acasa
    Verific grupul la fiecare minut, să nu scap ceva.
    Merg la petreceri doar ca să nu rămân pe dinafară.
    mi-e greu sa inchid telefonul in vacanta`,
  "scroll-infinit": `
    Nu mă pot opri din derulat.
    stau trei ore pe tiktok fara sa vreau
    De ce nu se termină niciodată pagina pe Facebook?
    Deschid telefonul pentru o secundă și trece o oră.
    cum fac sa stau mai putin pe telefon`,
  "recompensa-variabila": `
    De ce verific telefonul din cinci în cinci minute?
    trag de ecran sa vad daca a mai venit ceva
    De ce joacă omul la păcănele deși pierde?
    Nu știu când vine mesajul și tot mă uit.
    de ce sunt asa bune cutiile cu surprize pentru copii`,
  "protocol-testare": `
    Cum învăț mai bine pentru examen, recitesc sau mă testez singur?
    citesc de zece ori si tot nu tin minte
    Fac fișe cu întrebări sau subliniez?
    Ce îl ajută pe copil să țină minte lecția?
    ma ascult singur sau mai citesc o data`,
  "protocol-spatiare": `
    Învăț tot într-o noapte sau câte puțin în fiecare zi?
    am examen peste o luna, cum impart materia
    De ce uit tot după ce toceam o noapte întreagă?
    Cât timp las între două repetiții?
    cum repet cuvintele la engleza ca sa ramana`,
  "protocol-dunning": `
    De ce cred unii că știu tot când nu știu nimic?
    cel mai slab din echipa se crede cel mai bun
    Cum îmi dau seama dacă mă pricep cu adevărat?
    am citit doua articole si ma simt expert
    Colegul meu nu vede cât greșește. Cum vine asta?`,
  "protocol-mbti": `
    Testul cu 16 personalități e adevărat?
    mi-a iesit INFJ, ce inseamna
    Angajez după testul de personalitate cu patru litere?
    am facut testul de doua ori si a iesit altceva
    Mă ajută cu ceva să știu ce tip sunt?`,
  "protocol-mituri": `
    Folosim doar 10% din creier?
    sunt om de emisfera dreapta, de aia sunt creativ?
    E adevărat că avem un creier de reptilă?
    ce mituri despre creier circula degeaba
    Muzica lui Mozart îl face pe copil mai deștept?`,
  "protocol-fals": `
    De ce circulă minciunile mai repede decât adevărul?
    de unde vine viteza asta a stirilor false
    Cine dă mai departe prostiile, oamenii sau roboții?
    De ce e luată de bună o știre inventată?
    o prostie a facut inconjurul internetului pana am dezmintit-o`,
  parasocial: `
    De ce simt că îl cunosc pe un youtuber pe care nu l-am văzut niciodată?
    cum fac sa tina lumea la mine, nu doar sa se uite
    Urmăritorii îmi scriu ca unui prieten. E normal?
    De ce suferă lumea când moare un actor?
    sa le arat si viata mea sau doar treaba?`,
  pratfall: `
    M-am bâlbâit în clip. Tai sau las?
    las greselile in filmare ca sa par om?
    Arăt și o prăjitură care mi-a ieșit prost?
    Dacă recunosc o greșeală, scad în ochii lor?
    sunt profesionist, imi permit sa rad de mine?`,
  simpatie: `
    Cum fac să mă placă lumea?
    de ce cumperi de la cine iti e drag
    Contează să avem ceva în comun cu clientul?
    Îi fac un compliment înainte să-i cer ceva?
    vanzatoarea aia ii ia pe toti cu zambetul, cum face?`,
  unitate: `
    Vorbesc ca unul de-al lor sau rămân profesional?
    zic ca sunt si eu mama, ajuta?
    Cum le arăt că sunt de-al locului?
    sa scriu „noi, cei de la tara”?
    De ce ascultă un om mai degrabă de cineva din gașca lui?`,
  incadrare: `
    Zic „90% reușesc” sau „10% nu reușesc”?
    cum spun o veste proasta ca sa nu sune asa rau
    Același lucru, spus altfel, schimbă ce alege omul?
    „fără zahăr” sau „îndulcit cu fructe”?
    Spun ce câștigă sau ce scapă de pierdut?`,
  disponibilitate: `
    De ce ne temem de avion și nu de mașină?
    am vazut la stiri un caz si acum mi-e frica
    De ce credem că se fură mai mult decât înainte?
    Mi s-a întâmplat o dată și acum mi se pare că e peste tot.`,
  "dar-asa-ca": `
    Povestea mea sună a listă: și apoi, și apoi. Ce fac?
    scenariul e o insiruire de fapte, cum il leg
    Cum leg scenele ca să nu plictisească?
    Ce cuvinte pun între propoziții ca să meargă mai departe?
    am faptele, dar nu curge`,
  "cunoastere-persuasiunii": `
    Cum fac să nu pară reclamă?
    se simte ca vreau sa vand si fug
    Cum scriu fără să creadă că îi manipulez?
    De ce nu mai cred oamenii în „ofertă de nerefuzat”?
    cand simt ca ma convinge cineva, ma inchid`,
  "usa-in-usa": `
    Cer întâi ceva mic și abia apoi ce vreau de fapt?
    ii pun sa dea un like si dupa aia le cer sa comande, merge?
    Îl rog să semneze și apoi îi cer bani.
    Dacă a zis o dată da, mai zice?
    proba mica inainte de contractul mare`,
  "usa-in-fata": `
    Cer mult mai mult ca să primesc cât îmi trebuie?
    incep cu un pret mare si apoi las
    Îi cer întâi ceva ce știu că refuză. E o tactică bună?
    dupa ce m-a refuzat, ii cer ceva mai mic`,
  "ruta-periferica": `
    Contează mai mult cum arată sau ce spun?
    lumea nu citeste argumentele, se uita la poza
    Când merg faptele și când ajunge o față cunoscută?
    De ce cumpără oamenii după ambalaj?`,
  "protocol-ego": `
    Voința se termină peste zi, ca o baterie?
    seara nu ma mai pot abtine de la dulciuri, mi-am consumat vointa?
    E adevărat că dacă te abții de la una, cedezi la alta?
    de ce ma tin de dieta dimineata si seara nu`,
};

/* Întrebări din viața de zi cu zi care seamănă cu cele ale unui vânzător: au „card”, „programare”, „titlu” sau „recenzie”, dar
   omul învață, se plânge, cumpără sau scrie cuiva drag. Una care seamănă mai mult cu ele nu deschide o lege pentru vânzători.
   Când o întrebare despre viața cuiva primește totuși un sfat de vânzare, scrie-o aici. */
export const askedInLife = `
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
  Când mă trezesc noaptea nu mai adorm.`;
