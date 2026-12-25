# Cum afli ce merge la tine

Cercetare făcută pe 22 decembrie 2026 pentru filtrul de reclame, completată pe 25 decembrie. 13 reguli și 12 mituri. Citatele sunt în limba sursei. Ce înseamnă etichetele și cum se folosesc: [README.md](README.md).

În Nous, „învățat” se scrie `regula`, „indiciu” se scrie `semn`, iar „nimic” rămâne `ipoteza`. Pragurile după care se scrie
le verifică unealta și sunt în [REGULI-COMUNE.md](../../REGULI-COMUNE.md), partea 4. Cercetarea de mai jos cere două teste,
fiindcă la pragul obișnuit (întâmplarea dă diferența o dată la 20) un singur test greșește des. Unealta cere pentru `regula`
un prag de cinci ori mai aspru (o dată la 100) și cel puțin 30 de comenzi la fiecare variantă, deci poate ajunge și un singur
test mare. Repetarea rămâne cea mai bună dovadă.

## Regulile

### Scrie „am învățat” doar după două teste, cu o singură diferență, câștigate clar la comenzi. Un singur test e indiciu. Numere mici înseamnă „nu știm”.

**Cât de sigur:** ține · legătură observată, nu test. **Unde:** măsurare.

Cam una din cinci „victorii” dintr-un singur test e doar noroc. Repetarea taie la jumătate victoriile false.

- **Cum verifici** (se numără): Din registrul testelor. ÎNVĂȚAT = toate cinci: (1) o singură diferență între variante; (2) aceleași zile, public împărțit la întâmplare; (3) numărul de comenzi și data de final scrise înainte de start; (4) avansul cerut atins la comenzi (regula avans-scris-dinainte); (5) al doilea test, în alte zile, câștigat de aceeași variantă. INDICIU = punctele 1–3 îndeplinite, dar un singur test câștigat, sau câștig clar doar la adăugări în coș. NIMIC = sub 20 de comenzi în total, avans neatins, două lucruri schimbate deodată sau perioade diferite. La „nimic” poți alege varianta din față, dar scrii „am ales”, nu „am învățat”. Pică orice notă care spune mai mult decât treapta ei.
- **Limite:** Cele trei trepte și pragul de 20 de comenzi sunt o convenție de lucru, nu rezultatul unui studiu. „Am învățat” e valabil pentru publicul, prețul și perioada ta, nu pentru orice magazin. Cifrele despre victorii false vin de la firme cu trafic mare.
- **Nu așa:** Nu transforma un test mic într-o promisiune publică de tip „testat” sau „dovedit”. Testul arată ce s-a vândut mai bine, nu că produsul e mai bun.
- **Legi din Nous:** `castigatori-intamplatori`, `confirmare`, `protocol-wason`, `protocol-replicare`
- **Surse:**
  - [Berman & Van den Bulte, False Discovery in A/B Testing, Management Science 68(9), 2022](https://ron-berman.com/papers/fdr.pdf); 2.766 de experimente, 4.964 de efecte, pe o platformă comercială de teste. Între 18% și 25% dintre câștigurile „sigure” nu aveau niciun efect real. În simularea autorilor, un singur test dă cam 24% victorii false, iar testul repetat cam 12%. „decision makers should expect 1 in 5 interventions achieving significance at 5% confidence to be ineffective when deployed in the field”
  - [Feit & Berman, Test & Roll: Profit-Maximizing A/B Tests, Marketing Science, 2019](https://arxiv.org/pdf/1811.00457); exemplu bazat pe 2.101 teste de site. La 100.000 de vizitatori, testul cel mai profitabil are 2.284 de oameni pe variantă, nu 18.468 cât cere testul clasic, dar alege varianta slabă în 10% din cazuri. Poți alege repede, fără să pretinzi că ai învățat. „practitioners should be encouraged to run small tests and act on them”
  - [Kohavi, Deng & Vermeer, A/B Testing Intuition Busters, KDD 2022](https://bit.ly/ABTestingIntuitionBusters); rate de succes publicate de Microsoft, Bing, Booking, Google Ads, Netflix, Airbnb. Dacă doar 8–33% dintre idei reușesc, între 5,9% și 26,4% dintre victoriile „sigure” sunt false, chiar la teste destul de mari. „We recommend that experimentation platforms show the FPR or estimates of the posterior probability in addition to p-values, and that surprising results be replicated”

### Hotărăște dinainte la câte comenzi în total te oprești. Câștigă doar varianta care ajunge la avansul din tabel; altfel scrie „nu știm”.

**Cât de sigur:** ține · practică. **Unde:** măsurare, reclamă cu text, reclamă cu imagine, reclamă video, pagina produsului, preț și ofertă.

La numere mici, norocul face diferențe care par mari: 12 comenzi la 5 poate fi întâmplare. Cu avansul scris dinainte te poți uita zilnic fără să te păcălești.

- **Cum verifici** (se numără): N = comenzile A + B planificate, scrise înainte. Avans cerut = 2,25 × √N, rotunjit în sus: 20→11, 30→13, 50→16, 75→20, 100→23, 150→28, 200→32, 300→39, 400→45, 1.000→72. TRECE: |A − B| atinge avansul până când totalul ajunge la N. PICĂ: totalul ajunge la N fără avans = „nu știm”; continui cu ce e mai ieftin. Condiție: vizitatori egali (diferență sub 5% până la 200 de comenzi, sub 2% peste). La trafic inegal, o singură citire la final: z = (pB − pA) ÷ √(p(1−p)(1/nA + 1/nB)); trece la |z| > 1,96. Ce vede regula în 8 din 10 cazuri: 76 de comenzi pentru o dublare, 215 pentru +50%, 520 pentru +30%, 1.020 pentru +20%. Sub 20 de comenzi nu se dă verdict.
- **Limite:** E un calcul de probabilități, nu un studiu. Numără comenzi, la rate de cumpărare mici, sub 10%. Dacă valoarea comenzilor diferă mult între variante, compară și banii. Un avans atins o dată rămâne indiciu până la repetare.
- **Nu așa:** Nu muta ținta după ce ai văzut cifrele și nu prelungi testul până „iese”. Așa îți fabrici câștigul.
- **Legi din Nous:** `pandirea-cifrei`, `angajament-prealabil`, `confirmare`, `protocol-replicare`
- **Surse:**
  - [Evan Miller, Simple Sequential A/B Testing, 2015](https://www.evanmiller.org/sequential-ab-testing.html); procedură matematică, nu un studiu cu oameni. Autorul dă regula avansului de 2,25 × √N când ambele variante pot câștiga. Am verificat-o exact, comandă cu comandă: la variante identice dă un câștigător fals în cel mult 5% din cazuri, pentru toate valorile din tabel. „Notably, this test completely ignores the number of failures in each group, which makes it significantly easier to implement in low-conversion settings”
  - [Kohavi, Deng & Vermeer, A/B Testing Intuition Busters, KDD 2022](https://bit.ly/ABTestingIntuitionBusters); exemplu real: 82 și 75 de vizitatori. Un test cu 3 comenzi din 82 de vizitatori și 12 din 75 a fost anunțat ca +337%. Autorii explică de ce nu trebuie crezut: puterea testului era cam 3%. Regula noastră îl respinge, are doar 15 comenzi. „never seen any change that improves conversions anywhere near this amount”
  - [Feit & Berman, Test & Roll, Marketing Science, 2019](https://arxiv.org/pdf/1811.00457). Pentru a alege, nu pentru a învăța, ajung teste mult mai mici. Calculul nostru: după 20 de comenzi, varianta din față e chiar cea bună în 65% din cazuri dacă diferența reală e +20% și în 94% dacă e dublă. „In all three cases, the optimal sample sizes are substantially smaller than for a traditional hypothesis test, resulting in higher profit.”

### Alege câștigătorul după comenzi. Dacă sunt prea puține, folosește adăugările în coș sau vizitele pe pagina produsului, niciodată aprecierile sau vizualizările.

**Cât de sigur:** ține · test pe teren. **Unde:** măsurare, postare, reclamă cu text, reclamă cu imagine, reclamă video.

Cine apreciază sau dă clic nu seamănă cu cine cumpără. O reclamă care arată prețul poate primi mai puține clicuri și cumpărători mai buni.

- **Cum verifici** (se numără): Citește măsura după care s-a dat verdictul. TRECE: comenzi sau bani pe vizitator. TRECE DOAR CA INDICIU: adăugări în coș, vizite pe pagina produsului. PICĂ: aprecieri, vizualizări, comentarii, urmăritori, cost pe clic, rată de clic. Când folosești vizitele, socotește că un plus de 10% la vizitatori aduce cam 5–7% la cumpărători, nu 10%.
- **Limite:** La produse scumpe, cumpărate rar, comenzile vin târziu; lucrează cu pasul cel mai apropiat de comandă. Aprecierile pot ajuta altfel, de pildă ca să ai cui să arăți reclame, dar nu dovedesc vânzări.
- **Nu așa:** Nu cumpăra aprecieri sau vizualizări ca să pari popular. Umfli o cifră care nu vinde și îi înșeli pe cei care o văd.
- **Legi din Nous:** `clicuri-amagitoare`, `vizualizari-nu-vanzari`, `goodhart`
- **Surse:**
  - [Johnson, Lewis & Nubbemeyer, The Online Display Ad Effectiveness Funnel & Carryover: Lessons from 432 Field Experiments, 2017](https://www.gwern.net/docs/www/marketing.wharton.upenn.edu/98b3a717aba3f9ec1df8a56ae92c766ff811260f.pdf); 432 de experimente, 2,2 miliarde de observații, rețeaua Google. Reclamele au crescut vizitele cu 17% și comenzile cu 8% (valori mediane). Vizitatorii aduși de reclamă cumpără mai rar decât cei obișnuiți. „a 10% lift in site visitors translates into a 5-7% lift in converters”
  - [Dalessandro, Hook, Perlich & Provost, Evaluating and Optimizing Online Advertising, Big Data 3(2), 2015](https://doi.org/10.1089/big.2015.0006); 58 de campanii reale. Vizitele pe site au prezis bine cumpărătorii, clicurile nu. Am citit rezumatul editorului, din registrul Crossref. „clicks are not good proxies for evaluation or for optimization: clickers do not resemble buyers”
  - [John, Emrich, Gupta & Norton, Does “Liking” Lead to Loving?, Journal of Marketing Research 54(1), 2017](https://dash.harvard.edu/server/api/core/bitstreams/7312037e-1d78-6bd4-e053-0100007fdf3b/content); cinci experimente și două meta-analize, peste 14.000 de oameni. Aprecierea paginii nu a crescut cumpărarea. Cine aprecia ținea deja la marcă. „brand attitudes and purchasing are predicted by consumers’ preexisting fondness for brands, and are the same regardless of when and whether consumers “like” brands”
  - [Kohavi, Deng, Longbotham & Xu, Seven Rules of Thumb for Web Site Experimenters, KDD 2014](https://www.exp-platform.com/Documents/2014%20experimentersRulesOfThumb.pdf); un test Microsoft Office Online. Pagina cu prețul afișat a avut cu 64% mai puține clicuri pe om, dar oameni mult mai hotărâți să cumpere. „The Treatment page, which showed the price of the product, attracted fewer clicks, but those users were better qualified and had a much higher conversion-rate.”
  - [Mochon, Johnson, Schwartz & Ariely, What Are Likes Worth?, Journal of Marketing Research 54(2), 2017](https://doi.org/10.1509/jmr.15.0409); un experiment de teren. Urmăritorii câștigați au contat doar când firma a plătit ca să le arate postările. Am citit rezumatul din registrul Crossref. „No effect of acquired page likes is found when customers interact organically with the firm's page”

### Înainte de test, vezi în tabel câți vizitatori îți trebuie. Dacă nu-i strângi în 4–6 săptămâni, testează o schimbare mai mare.

**Cât de sigur:** ține · practică. **Unde:** măsurare, pagina produsului, pagina de acasă, reclamă cu text, reclamă cu imagine, reclamă video.

Diferențele mici cer zeci de mii de vizitatori. Un magazin mic nu le poate vedea, oricât de atent ar fi.

- **Cum verifici** (se numără): Formula pentru două proporții (95% siguranță în ambele sensuri, 80% șanse să vezi diferența), n pe variantă = [1,96·√(2m(1−m)) + 0,84·√(p1(1−p1) + p2(1−p2))]² ÷ (p2 − p1)². p1 = comenzi la un vizitator acum, p2 = cât speri, m = media lor. Vizitatori PE FIECARE VARIANTĂ pentru +10% / +20% / +30% / +50% / +100%. La 0,5%: 327.922 / 85.862 / 39.885 / 15.599 / 4.673. La 1%: 163.095 / 42.693 / 19.827 / 7.750 / 2.319. La 2%: 80.682 / 21.109 / 9.798 / 3.826 / 1.141. La 3%: 53.211 / 13.914 / 6.455 / 2.518 / 749. La 5%: 31.234 / 8.158 / 3.780 / 1.471 / 435. La 10%: 14.751 / 3.841 / 1.774 / 686 / 199. TRECE: vizitatorii tăi din 6 săptămâni ÷ 2 ≥ n. PICĂ: sub n → alege o diferență mai mare sau nu porni testul.
- **Limite:** Rata de acum e și ea o estimare; la puține comenzi poate fi greșită mult. Tabelul presupune trafic împărțit egal și un singur verdict, la final.
- **Nu așa:** Nu arăta unui partener sau client un test prea mic ca dovadă. Spune cât de mic a fost.
- **Legi din Nous:** `experimente-nereusite`, `protocol-replicare`
- **Surse:**
  - [Kohavi, Deng & Vermeer, A/B Testing Intuition Busters, KDD 2022](https://bit.ly/ABTestingIntuitionBusters). Formula scurtă din articol, n = 16σ²/δ², dă pentru o rată de 3,7% și un plus de 10% 41.642 de oameni pe variantă. Tabelul de mai sus e calculul nostru cu formula completă, verificat prin simulare: 79–82% șanse de reușită, 5% alarme false. „With an industry standard power of 80%, and p-value threshold of 0.05, the sample size for each of two equally sized variants can be determined”
  - [TikTok Ads Manager, Split Test Best Practices, actualizat în noiembrie 2026](https://ads.tiktok.com/help/article/split-test-best-practices). Platforma însăși cere un buget care dă 80% șanse să vezi diferența. „We recommend a budget that gives you a power value of at least 80%.”
  - [Google Ads Help, About the Experiments page](https://support.google.com/google-ads/answer/10682377). Google cere 4–6 săptămâni când rezultatul nu e încă hotărât. „we recommend allowing it to run for at least 4 to 6 weeks to collect enough data to evaluate the results”
  - [Georgiev, What Can Be Learned From 1,001 A/B Tests?, Analytics-Toolkit, 2022](https://blog.analytics-toolkit.com/2022/what-can-be-learned-from-1001-a-b-tests/); 1.001 teste ale unor specialiști. Câștigul tipic e aproape zero. Jumătate dintre teste aveau peste 60.342 de utilizatori. Sursa vinde o unealtă de testare. „The median lift of all tests is estimated at 0.08%, and the mean at 2.08%”

### Scrie data de final înainte de start, la cel puțin două săptămâni întregi, și nu opri testul mai devreme fiindcă o variantă pare în față.

**Cât de sigur:** ține · practică. **Unde:** măsurare, reclamă cu text, reclamă cu imagine, reclamă video, pagina produsului, pagina de acasă, preț și ofertă.

Cine se uită zilnic și oprește la primul semn bun găsește câștigători care nu există. Săptămânile întregi prind și oamenii care cumpără doar în weekend.

- **Cum verifici** (se numără): Compară datele din registru. TRECE: data de final scrisă înainte de start, minimum 14 zile, multiplu de 7, oprit la data scrisă, nimic modificat pe parcurs. EXCEPȚII permise: s-a atins avansul din regula avans-scris-dinainte sau s-a atins suma maximă de pierdere, scrisă și ea dinainte. PICĂ: oprit mai devreme cu motivul „câștigă”, sub 14 zile, durată care nu e multiplu de 7, reclamă schimbată în timpul testului. Notează separat dacă perioada a prins reduceri mari, sărbători sau zile de salariu: atunci concluzia e valabilă doar pentru astfel de zile.
- **Limite:** O reclamă care pierde bani serios se oprește oricând; atunci scrii „oprită de cost”, nu „a pierdut testul”. Unele unelte au calcule făcute anume pentru verificare zilnică.
- **Nu așa:** Oprirea în ziua convenabilă îți dă o cifră frumoasă și falsă. Nu o arăta partenerilor ca rezultat.
- **Legi din Nous:** `pandirea-cifrei`, `angajament-prealabil`, `confirmare`
- **Surse:**
  - [Evan Miller, How Not To Run an A/B Test, 2010](https://www.evanmiller.org/how-not-to-run-an-ab-test.html); calcul, nu studiu cu oameni. Cu verificare după fiecare vizitator, alarmele false urcă de la 5% la 26,1%. Calculul nostru: două variante identice, verificate zilnic 14 zile, „câștigă” fals în 22% din cazuri, față de 5% la o singură citire. „The more you peek, the more your significance levels will be off.”
  - [Johari, Pekelis & Walsh, Always Valid Inference: Bringing Sequential Analysis to A/B Testing](https://arxiv.org/pdf/1512.04922); metodă folosită pe sute de mii de experimente comerciale. Privitul continuu poate înmulți de cinci ori victoriile false. „Even with 10,000 samples (a sample size which is quite common in online A/B testing), Type I error can easily increase fivefold.”
  - [Kohavi, Longbotham, Sommerfield & Henne, Controlled experiments on the web: survey and practical guide, 2009](https://ai.stanford.edu/~ronnyk/2009controlledExperimentsOnTheWebSurvey.pdf). Motivul: oamenii din weekend sunt alții. Autorii extind lecția la sărbători și sezoane. „we strongly recommend running experiments for at least a week or two, then continuing by multiples of a week”
  - [TikTok Ads Manager, Split Test Best Practices, actualizat în noiembrie 2026](https://ads.tiktok.com/help/article/split-test-best-practices). TikTok: minimum 7 zile, maximum 60, fără modificări după pornire. Noi cerem două săptămâni, mai prudent. „We recommend testing for a minimum of 7 days to obtain the most reliable results.”
  - [Google Ads Help, Monitor your experiments](https://support.google.com/google-ads/answer/6318747). Google: 2–3 săptămâni. „We recommend allowing your experiment to run for 2 to 3 weeks to gather data.”

### Zero comenzi nu înseamnă că reclama e moartă până nu ai de trei ori clicurile din care aștepți o comandă.

**Cât de sigur:** ține · practică. **Unde:** măsurare, reclamă cu text, reclamă cu imagine, reclamă video, preț și ofertă.

Dacă vinzi la unul din 50 de vizitatori, 100 de clicuri fără nicio comandă apar din pur ghinion în 13% din cazuri.

- **Cum verifici** (se numără): C = clicuri fără nicio comandă. R = rata de care ai nevoie ca să nu pierzi bani = costul unui clic ÷ câștigul brut dintr-o comandă. Verdictul „nu merge” TRECE dacă C ≥ 3 ÷ R. Exemple: R = 1% → 300 de clicuri; 2% → 150; 3% → 100; 5% → 60. PICĂ: verdict dat sub acest număr → scrie „nu știm”. Valabil de la 30 de clicuri în sus. Scrie dinainte și suma maximă pe care accepți s-o pierzi până acolo.
- **Limite:** E un prag de 95% siguranță; rar, pică și o reclamă bună. Nu spune de ce nu se vinde: poate fi pagina, prețul, livrarea sau stocul.
- **Nu așa:** Nu folosi regula ca scuză să arzi bani la nesfârșit. Suma maximă scrisă dinainte rămâne în picioare.
- **Surse:**
  - [Eypasch, Lefering, Kum & Troidl, Probability of adverse events that have not yet occurred, BMJ 311:619, 1995](https://pmc.ncbi.nlm.nih.gov/articles/PMC2550668/); formulă statistică, nu un studiu. Dacă ceva nu s-a întâmplat în n încercări, șansa reală poate fi totuși până la 3 împărțit la n. Am citit rezumatul prin serviciul oficial NCBI. „upper limit of 95% confidence interval = maximum risk = 3/n (for n > 30)”
  - [John D. Cook, Statistical rule of three, 2010](https://www.johndcook.com/blog/2010/03/30/statistical-rule-of-three/). Aceeași regulă, explicată pe înțelesul tuturor, cu demonstrație. „if you’ve tested N cases and haven’t found what you’re looking for, a reasonable estimate is that the probability is less than 3/N”

### Compară variantele în aceleași zile, cu o singură diferență între ele. Nu compara săptămâna asta cu săptămâna trecută.

**Cât de sigur:** ține · test pe teren. **Unde:** măsurare, reclamă cu text, reclamă cu imagine, reclamă video, poză de produs, pagina produsului, pagina de acasă, preț și ofertă.

După o săptămână foarte proastă, următoarea iese de obicei mai bună și fără să schimbi nimic. Iar dacă ai schimbat două lucruri, nu știi care a contat.

- **Cum verifici** (se judecă, cu citat): Două întrebări, cu dovadă citată. (1) Datele: variantele au rulat în aceleași zile? (2) Pune variantele una lângă alta și numără diferențele: text, poză, preț, public, buget, pagină. TRECE: aceleași zile și exact o diferență. PICĂ: „înainte și după” sau minimum două diferențe → cel mult „nu știm”. Excepție: poți compara două pachete întregi, dar atunci a câștigat pachetul, nu o idee anume din el.
- **Limite:** Când schimbi tot magazinul nu poți rula două variante deodată. Atunci compară cu aceeași perioadă din anul trecut și cu mai multe săptămâni, dar scrii cel mult „indiciu”.
- **Nu așa:** Nu arăta un „înainte și după” ca dovadă dacă în aceleași zile ai avut reducere, sărbătoare sau alt buget.
- **Legi din Nous:** `fluctuatii-saptamanale`, `confirmare`
- **Surse:**
  - [Kohavi, Longbotham, Sommerfield & Henne, Controlled experiments on the web, 2009](https://ai.stanford.edu/~ronnyk/2009controlledExperimentsOnTheWebSurvey.pdf). Doar atunci diferența de vânzări poate fi pusă pe seama schimbării. „the only thing consistently different between the two variants is the change between the Control and Treatment”
  - [Barnett, van der Pols & Dobson, Regression to the mean, International Journal of Epidemiology 34(1), 2005](https://pubmed.ncbi.nlm.nih.gov/15333621/); articol de metodă. Valorile extreme sunt urmate de valori mai apropiate de medie. Calculul nostru: magazin cu 35 de comenzi pe săptămână, nimic schimbat; după cea mai slabă săptămână din opt, următoarea e mai bună în 87% din cazuri, în medie cu 32%. „RTM is a ubiquitous phenomenon in repeated data and should always be considered as a possible cause of an observed change.”
  - [Gordon, Zettelmeyer, Bhargava & Chapsky, A Comparison of Approaches to Advertising Measurement, Marketing Science 38(2), 2019](https://www.kellogg.northwestern.edu/faculty/gordon_b/files/fb_comparison.pdf); 15 experimente pe Facebook, 500 de milioane de observații. Fără împărțire la întâmplare, chiar și calculele complicate au greșit efectul de trei ori în jumătate din cazuri. „in half of our studies, the estimated percentage increase in purchase outcomes is off by a factor of three across all methods”
  - [Pinterest Business Help, Create and manage A/B tests](https://help.pinterest.com/en/business/article/create-and-manage-ab-tests). Platforma cere același obiectiv, aceleași bugete și aceleași zile pentru ambele variante. „Between variants, make sure all non-test variables are identical”

### Nu scrie „reclama a adus 20 de comenzi”. Scrie „platforma îi atribuie 20” și urmărește comenzile totale ale magazinului.

**Cât de sigur:** ține · test pe teren. **Unde:** măsurare, reclamă cu text, reclamă cu imagine, reclamă video.

Platforma își trece în cont și oamenii care ar fi cumpărat oricum. Efectul adevărat se vede doar când o parte dintre oameni nu primesc reclama.

- **Cum verifici** (se judecă, cu citat): (1) Textul: PICĂ orice notă cu „a adus”, „a generat”, „datorită reclamei” fără un test în care un grup nu a văzut reclama. (2) Numerele: adună comenzile atribuite de toate platformele; dacă suma e mai mare decât comenzile reale, aceeași comandă e numărată de mai multe ori. TRECE: „platforma X îi atribuie N comenzi din T în total”. Test posibil la un magazin mic: tragi la sorți săptămâni cu și fără reclama pe numele propriului magazin, minimum 4 cu 4, și compari comenzile totale.
- **Limite:** eBay era cunoscut de toată lumea. Un magazin nou poate pierde comenzi când oprește reclama pe numele lui, mai ales dacă un concurent licitează pe el. La bugete mici, câștigul exact al reclamei nu poate fi măsurat; urmărești doar direcția.
- **Când sare cifra singură:** din martie 2026, la Meta „din clic” înseamnă doar clic pe link; comenzile de după un like, o salvare sau 5 secunde de clip se numără separat, o zi. Meta poate porni singură „evenimente automate” pe pixelurile vechi, iar cumpărările adăugate așa n-au valoare. Atribuirea „incrementală” e o estimare, nu un test. Fără „consent mode”, Google vede mai puține comenzi decât ai. Deci nu compara lunile de dinainte cu cele de după o asemenea schimbare: uită-te la totalul din magazin.
- **Nu așa:** Nu prezenta cifra platformei ca profit adus de reclamă unui partener, client sau investitor.
- **Legi din Nous:** `incrementalitate`, `brand-licitat`, `goodhart`
- **Surse:**
  - [Blake, Nosko & Tadelis, Consumer Heterogeneity and Paid Search Effectiveness, Econometrica 83(1), 2015](https://faculty.haas.berkeley.edu/stadelis/BNT_ECMA_rev.pdf); experimente eBay; 30% din traficul din SUA pentru cuvintele fără numele firmei. Calculul obișnuit arăta un randament de peste 4.100%; experimentul, −63%. La reclamele pe numele eBay, 99,5% din clicuri veneau oricum gratuit. „then used our experimental methods to control for endogeneity and found a ROI of −63%, with a 95% confidence interval of [−124%, −3%]”
  - [Gordon, Moakler & Zettelmeyer, Close Enough?, Marketing Science 42(4), 2023](https://arxiv.org/abs/2201.07055); 663 de experimente mari pe Facebook, peste 5.000 de trăsături folosite în calcule. În experimentul din mijlocul listei, reclama a crescut cumpărăturile cu 5%; cele două metode fără grup de comparație arătau 24% și 64%. Unul dintre autori lucrează la Meta. „we are unable to reliably estimate an ad campaign’s causal effect”
  - [Lewis & Rao, The Unfavorable Economics of Measuring the Returns to Advertising, Quarterly Journal of Economics 130(4), 2015](https://econpapers.repec.org/RePEc:oup:qjecon:v:130:y:2015:i:4:p:1941-1973); 25 de experimente mari, 2,8 milioane de dolari în reclame. Chiar și cu peste un milion de oameni pe campanie, câștigul exact al reclamei a rămas neclar. „The median confidence interval on return on investment is over 100 percentage points wide.”
  - [Meta for Business, Simplifying Ad Measurement, 3 martie 2026](https://www.facebook.com/business/news/click-attribution)
  - [Meta, About automatic events, citită la 25 decembrie 2026](https://www.facebook.com/business/help/1292598407460746). „A higher event count does not always mean that more unique conversions happened or that ad performance improved.”
  - [Google Ads, Consent mode în Spațiul Economic European, citită la 25 decembrie 2026](https://support.google.com/google-ads/answer/13695607?hl=en)

### La testul A/B al platformei scrie „a mers mai bine acolo”, nu „oamenii preferă mesajul ăsta”.

**Cât de sigur:** ține · legătură observată, nu test. **Unde:** măsurare, reclamă cu text, reclamă cu imagine, reclamă video.

Platforma arată fiecare variantă altor oameni, celor despre care crede că răspund. Diferența poate veni din public, nu din mesaj.

- **Cum verifici** (se judecă, cu citat): Citește concluzia scrisă. TRECE: numește platforma, publicul și perioada. PICĂ: „oamenii preferă”, „clienții noștri vor” sau mutarea concluziei pe site, pe ambalaj ori pe altă platformă fără test nou. Pentru un test mai curat: același obiectiv, același public, același buget, același mod de licitare, loc de afișare ales manual. Verifică pragul: dacă platforma anunță câștigător sub 95% siguranță, treci cifrele prin regula avans-scris-dinainte.
- **Limite:** Dacă vrei doar să alegi reclama care rulează mai departe pe aceeași platformă, testul ei e potrivit. Testele cu un grup care nu vede reclama nu au avut problema asta.
- **Nu așa:** Nu prezenta un câștigător de platformă drept studiu despre ce vor oamenii.
- **Legi din Nous:** `sortare-algoritmica`, `meniu-algoritmic`
- **Surse:**
  - [Burtch, Moakler, Gordon, Zhang & Hill, Characterizing and Minimizing Divergent Delivery in Meta Advertising Experiments, 2025](https://arxiv.org/pdf/2508.21251); 181.890 de teste A/B și 3.204 teste cu grup fără reclamă. La testele A/B, 22% din comparațiile de public treceau pragul de diferență vizibilă; la testele cu grup fără reclamă, 0,16%. Mai mulți autori sunt angajați Meta. „Lift tests show no meaningful audience imbalance, confirming their causal validity, while A/B tests show clear imbalance, as expected.”
  - [Braun & Schwartz, Where A/B Testing Goes Wrong, Journal of Marketing 89(2), 2025, prezentat de autori la AMA](https://www.ama.org/2025/01/07/can-you-trust-your-ad-data-a-new-study-exposes-a-hidden-flaw-in-a-b-testing-on-digital-ad-platforms/); simulări, analiză și un test real. Amestecul de public poate schimba mărimea și chiar semnul rezultatului. Pentru a alege reclama care rulează mai departe pe aceeași platformă, autorii spun că testul rămâne bun. „ad may have performed better simply because the algorithm showed it to users who were more prone to respond to the ad”
  - [TikTok Ads Manager, About Split Testing, actualizat în ianuarie 2026](https://ads.tiktok.com/help/article/split-testing). TikTok declară câștigător la 90% siguranță, sub pragul obișnuit de 95%. „Split testing is scientifically designed to perform an accurate A/B test with a 90% confidence rate to determine which ad group performs better.”
  - [Meta Business Help Center, About confidence in your tests and experiments](https://www.facebook.com/business/help/239549606692303), citită la 25 decembrie 2026. La testele cu un grup fără reclamă Meta cere 90%. Un „câștigător” la 65% poate fi destul de des doar noroc. „For A/B tests, a 65 percent or higher confidence percentage represents a winning result.”

### Până nu repeți testul, pune în planul de bani cel mult jumătate din câștigul măsurat. Primul câștig iese aproape mereu prea mare.

**Cât de sigur:** ține · sinteză de studii. **Unde:** măsurare, preț și ofertă.

La numere mici, doar diferențele umflate de noroc par sigure. De aceea prima măsurătoare exagerează.

- **Cum verifici** (se numără): M = plusul măsurat la primul test, în procente. TRECE: planul de bani folosește cel mult M ÷ 2. PICĂ: folosește M întreg după un singur test. SEMNAL ROȘU: M peste 50% la sub 200 de comenzi în total, sau peste 100% oricând → caută întâi greșeala (comenzi numărate de două ori, public diferit, comenzi de probă), apoi repetă. După al doilea test folosește plusul calculat pe comenzile adunate din ambele.
- **Limite:** Jumătatea e o regulă de prudență, nu o lege. La teste foarte mari exagerarea e mică; la teste foarte mici poate fi de câteva ori mai mare.
- **Nu așa:** Nu pune în ofertă, în prezentare sau în reclamă procentul cel mai mare, obținut o singură dată.
- **Legi din Nous:** `blestemul-castigatorului`, `protocol-replicare`
- **Surse:**
  - [Gelman & Carlin, Beyond Power Calculations, Perspectives on Psychological Science 9(6), 2014](https://sites.stat.columbia.edu/gelman/research/published/retropower_final.pdf); analiză statistică. Cu cât testul e mai mic, cu atât câștigul „sigur” e mai umflat. Calculul nostru: rată de 2%, plus real de 10%, 2.000 de vizitatori pe variantă; testele ieșite „sigure” arată în medie +71%, iar 12% arată invers. „when power gets much below 0.5, the exaggeration ratio becomes high”
  - [Kohavi, Deng & Vermeer, A/B Testing Intuition Busters, KDD 2022](https://bit.ly/ABTestingIntuitionBusters); zeci de mii de teste la Airbnb, Booking, Amazon, Microsoft. Autorii numesc asta blestemul câștigătorului și cer repetarea rezultatelor surprinzătoare. „a statistically significant finding with low power is likely to highly exaggerate the size of the effect”
  - [DellaVigna & Linos, RCTs to Scale, Econometrica 90(1), 2022](https://doi.org/10.3982/ECTA18709); 126 de experimente, 23 de milioane de oameni. Ghionturile publicate în reviste aveau în medie 8,7 puncte; testele mari ale unor unități guvernamentale, 1,4 puncte. Cam 70% din diferență vine din publicarea mai ales a reușitelor, agravată de teste mici. Rezumat citit în Crossref și la NBER. „the average impact is still sizable and highly statistically significant, but smaller at 1.4 percentage points, an 8.0% increase”

### Testează două variante foarte diferite: altă ofertă, altă promisiune, altă poză principală. Nu zece variante aproape la fel, nu culoarea butonului.

**Cât de sigur:** ține · date de la firme. **Unde:** reclamă cu text, reclamă cu imagine, reclamă video, poză de produs, pagina produsului, pagina de acasă, preț și ofertă, măsurare.

Schimbările de aspect mișcă vânzările aproape deloc. Iar cu cât compari mai multe variante, cu atât una „câștigă” mai des din noroc.

- **Cum verifici** (se judecă, cu citat): Numără variantele: TRECE cu 2, acceptabil 3, PICĂ peste 3 dacă testul are sub 1.000 de comenzi. Apoi judecă diferența, cu citat din ambele: TRECE dacă se schimbă oferta, beneficiul promis, dovada sau ce se vede în prima poză; PICĂ dacă se schimbă doar un sinonim, o culoare, un simbol sau ordinea cuvintelor. La k comparații fără nicio diferență reală, șansa unui câștigător fals este 1 − 0,95^k: 14% la 3, 23% la 5, 40% la 10.
- **Limite:** Datele vin de la site-uri mari și de la firme care vând unelte de testare. Culoarea contează când textul nu se poate citi, dar aceea e o reparație, nu un test.
- **Nu așa:** Nu căuta „diferența mare” în minciună: stoc inventat, cronometru fals, preț vechi umflat.
- **Surse:**
  - [Browne & Swarbrick Jones, What works in e-commerce: a meta-analysis of 6700 online experiments, Qubit, 2017](https://www.gwern.net/doc/economics/advertising/2017-browne.pdf); peste 6.700 de experimente din comerț online, metodă verificată de PwC. Culoare: 0,0%. Butoane: −0,2%. Îndemnuri reformulate: −0,3%. Stoc limitat: +2,9%. Ce fac alți clienți: +2,3%. Qubit vindea unelte de testare. „We find that 90% of experiments have an effect of less than 1.2% on revenue, positive or negative”
  - [TikTok Ads Manager, Split Test Best Practices, actualizat în noiembrie 2026](https://ads.tiktok.com/help/article/split-test-best-practices). Platforma cere diferențe evidente, altfel testul nu poate alege. „we recommend that the settings for the two test groups differ significantly”
  - [Berman & Van den Bulte, False Discovery in A/B Testing, Management Science 68(9), 2022](https://ron-berman.com/papers/fdr.pdf); 2.766 de experimente. Cu cinci sau mai multe variante citite neglijent, victoriile false cam se dublează. „the FDR roughly doubles when multiple comparisons involve 5 or more variations”
  - [Azevedo, Deng, Montiel Olea, Rao & Weyl, A/B Testing with Fat Tails, versiunea din 2019](https://eduardomazevedo.github.io/papers/azevedo-et-al-ab.pdf); 1.450 de experimente Bing. Aproape tot câștigul vine din câteva idei neobișnuite, nu din retușuri. E un singur produs, Bing. „We find that 74.8% of the historical gains come from the top 2% ideas.”

### Ține o listă cu toate testele, și cele pierdute: data, varianta, numerele, concluzia. O listă doar cu victorii te minte.

**Cât de sigur:** practică. **Unde:** măsurare.

Cele mai multe idei nu câștigă, nici la firmele mari. Dacă uiți înfrângerile, ajungi să crezi că norocul e pricepere.

- **Cum verifici** (se numără): Fiecare test are: data de început și de sfârșit, ce s-a schimbat, vizitatorii și comenzile fiecărei variante, treapta (învățat, indiciu, nimic). TRECE: toate câmpurile sunt completate și există și teste pierdute sau „nu știm”. PICĂ: lipsește un câmp, sau sunt peste 5 teste și toate câștigate (când reușește o idee din trei, șansa e sub 1%).
- **Limite:** Lista nu face sigure testele mici. Îți arată câte încercări au fost până la o victorie. Nu există un studiu care să măsoare câștigul magazinelor care țin un astfel de registru.
- **Nu așa:** Nu publica doar testele câștigate, ca și cum ar fi toate.
- **Legi din Nous:** `experimente-nereusite`, `confirmare`, `protocol-replicare`, `protocol-wason`
- **Surse:**
  - [Kohavi et al., Online Controlled Experiments at Large Scale, KDD 2013](https://www.exp-platform.com/Documents/2013%20controlledExperimentsAtScale.pdf); experimente Microsoft. Două treimi dintre ideile în care specialiștii credeau nu au ajutat. Tabelul din 2022 al lui Kohavi pune Bing la 15%, Booking, Google Ads și Netflix la 10%, căutarea Airbnb la 8%. „Only one third of the ideas tested at Microsoft improved the metric(s) they were designed to improve”
  - [Georgiev, What Can Be Learned From 1,001 A/B Tests?, 2022](https://blog.analytics-toolkit.com/2022/what-can-be-learned-from-1001-a-b-tests/); 1.001 teste. Chiar la specialiști, două din trei teste nu ies câștigătoare. „33.5% of A/B tests resulted in a statistically significant positive outcome”
  - [Maier, Bartoš, Stanley, Shanks, Harris & Wagenmakers, No evidence for nudging after adjusting for publication bias, PNAS 119(31), 2022](https://pmc.ncbi.nlm.nih.gov/articles/PMC9351501/); reanaliza a peste 200 de studii. Un domeniu întreg părea puternic (0,43) fiindcă lipseau eșecurile; corectat, 0,04. Același lucru se poate întâmpla în lista ta. „when this publication bias is appropriately corrected for, no evidence for the effectiveness of nudges remains”

### Înainte să adaugi o idee dintr-o carte, află studiul, câți oameni a avut și dacă s-a repetat. Fără ele, e doar o idee de testat.

**Cât de sigur:** practică. **Unde:** măsurare, reclamă cu text, postare, pagina produsului, preț și ofertă.

Cărțile celebre păstrează și idei căzute. Cartea rămâne pe raft și după ce studiul din ea a fost retras.

- **Cum verifici** (se judecă, cu citat): Pentru fiecare idee cere patru lucruri: linkul studiului, numărul de oameni, o repetare făcută de alții sau o sinteză, mărimea efectului. TRECE ca regulă: toate patru, iar repetarea a ieșit. TRECE doar ca „idee de testat”: lipsește repetarea. PICĂ: articol retras, repetare eșuată, citat fără sursă, „s-a demonstrat că” fără link. Caută titlul studiului împreună cu „retraction” și „replication”.
- **Limite:** O repetare eșuată nu dovedește mereu că ideea e falsă. Iar o idee neverificată poate merge la tine: de aceea o testezi, nu o arunci și nici nu o scrii ca regulă.
- **Nu așa:** Nu folosi numele unui autor sau al unei universități ca dovadă într-un text de vânzare, mai ales dacă studiul a căzut.
- **Legi din Nous:** `protocol-priming`, `protocol-replicare`, `protocol-mituri`, `autoritate`
- **Surse:**
  - [Daniel Kahneman, comentariu public din 14 februarie 2017 pe blogul Replicability-Index](https://replicationindex.com/2017/02/02/reconstruction-of-a-train-wreck-how-priming-research-went-of-the-rails/comment-page-1/). Kahneman recunoaște că a pus prea multă încredere în studii cu prea puțini oameni, chiar în cartea lui cea mai cunoscută. „authors who review a field should be wary of using memorable results of underpowered studies as evidence for their claims”
  - [Psychological Science 37(9), 2026, retragerea articolului Ariely & Wertenbroch din 2002](https://doi.org/10.1177/09567976261488042). Un studiu celebru despre termene limită, retras după 24 de ani. Am citit înregistrarea editorului în registrul Crossref, nu textul notei. „Retraction: Procrastination, Deadlines, and Performance: Self-Control by Precommitment”
  - [Milkman et al., Megastudies improve the impact of applied behavioural science, Nature 600, 2021](https://www.nature.com/articles/s41586-021-04128-4); 61.293 de oameni, 54 de programe. 45% dintre programe au mers, dar evaluatorii (profesori, practicieni, oameni obișnuiți) nu au ghicit dinainte care. „Forecasts by impartial judges failed to predict which interventions would be most effective”
  - [Kohavi, Deng, Longbotham & Xu, Seven Rules of Thumb for Web Site Experimenters, KDD 2014](https://www.exp-platform.com/Documents/2014%20experimentersRulesOfThumb.pdf). Rezultatele spectaculoase ale altora ies de obicei mai slab la tine. „attempts to replicate stellar results reported by others will likely not be as successful”

## Mituri

**Se spune:** Cuvinte și imagini pe care omul nu le observă îl împing pe furiș să cumpere (Kahneman, „Gândire rapidă, gândire lentă”, capitolul despre amorsare).

**De fapt:** Kahneman însuși a scris în 2017 că s-a încrezut prea mult în studii mici; încă mai crede că amorsarea există, dar nu atât de mare și de sigură pe cât spunea capitolul. Un studiu celebru de amorsare, refăcut în 23 de laboratoare cu 4.493 de oameni, a dat o diferență de 0,14%. Nu arunca toată cartea: ancorarea, de pildă, s-a refăcut (vezi legea din atlas).

- [Daniel Kahneman, comentariu public, 14 februarie 2017, blogul Replicability-Index](https://replicationindex.com/2017/02/02/reconstruction-of-a-train-wreck-how-priming-research-went-of-the-rails/comment-page-1/). „I placed too much faith in underpowered studies”
- [O'Donnell et al., Registered Replication Report: Dijksterhuis & van Knippenberg (1998), Perspectives on Psychological Science 13(2), 2018 (rezumat citit în registrul Crossref)](https://doi.org/10.1177/1745691618755704). „We observed no overall difference in trivia performance between participants primed with the “professor” category and those primed with the “hooligan” category”
- [Schimmack, A Meta-Scientific Perspective on “Thinking: Fast and Slow”, 2020 (blog de cercetător)](https://replicationindex.com/2020/12/30/a-meta-scientific-perspective-on-thinking-fast-and-slow/). „So, replicability is somewhere between 12% and 46%.”

**Se spune:** Un gest mic schimbă purtarea: semnătura pusă sus, cele zece porunci amintite înainte, termenele impuse (Ariely).

**De fapt:** Articolul cu semnătura pusă sus a fost retras în 2021, iar refacerile, cu peste 5.700 de oameni, nu au găsit niciun efect. Articolul despre termene a fost retras în septembrie 2026, după o refacere nereușită, iar cele zece porunci, refăcute în 25 de locuri, nu au redus trișatul. Verifică orice cifră din aceste cărți înainte s-o folosești.

- [PNAS 118(38), 2021, retragerea articolului Shu, Mazar, Gino, Ariely & Bazerman (2012) (înregistrarea PubMed)](https://pubmed.ncbi.nlm.nih.gov/34518237/). „Retraction for Shu et al., Signing at the beginning makes ethics salient and decreases dishonest self-reports in comparison to signing at the end”
- [Kristal et al., Signing at the beginning versus at the end does not decrease dishonesty, PNAS 117(13), 2020, corectat în iunie 2026 fără schimbarea concluziei](https://pmc.ncbi.nlm.nih.gov/articles/PMC7132248/). „we observed no effect of signing first on honest reporting”
- [Psychological Science 37(9), 2026, retragerea articolului Ariely & Wertenbroch (2002) (înregistrarea editorului în Crossref)](https://doi.org/10.1177/09567976261488042). „Retraction: Procrastination, Deadlines, and Performance: Self-Control by Precommitment”
- [Hyndman & Bisin, Replication of “Procrastination, Deadlines, and Performance”, Psychological Science 37(8), 2026 (rezumat citit în registrul Crossref)](https://doi.org/10.1177/09567976261460772). „We show that our results do not replicate those of the original article.”
- [Verschuere et al., Registered Replication Report on Mazar, Amir & Ariely (2008), 2018, 25 de replicări, 5.786 de oameni (rezumat citit în registrul Crossref)](https://doi.org/10.1177/2515245918781032). „This small effect was numerically in the opposite direction of the effect observed in the original study”

**Se spune:** Un ghiont mic schimbă mult: muți un buton sau un implicit și vânzările sar (Thaler și Sunstein, „Nudge”).

**De fapt:** În articole, efectul mediu părea serios (0,43); corectat pentru studiile nepublicate, rămâne 0,04, adică poate fi și zero. În 126 de teste mari ale unor unități guvernamentale, plusul mediu a fost de 1,4 puncte, nu 8,7 ca în reviste. Unele ghionturi merg, dar nu știi dinainte care, așa că le testezi.

- [Mertens, Herberz, Hahnel & Brosch, The effectiveness of nudging, PNAS 119(1), 2022, corectat ulterior la d = 0,43](https://pmc.ncbi.nlm.nih.gov/articles/PMC8740589/). „these results point to a publication bias in the literature that may favor the reporting of successful as opposed to unsuccessful implementations”
- [Maier, Bartoš, Stanley, Shanks, Harris & Wagenmakers, PNAS 119(31), 2022: 0,43 devine 0,04 (0,00–0,14)](https://pmc.ncbi.nlm.nih.gov/articles/PMC9351501/). „when this publication bias is appropriately corrected for, no evidence for the effectiveness of nudges remains”
- [DellaVigna & Linos, RCTs to Scale, Econometrica 90(1), 2022, 126 de experimente, 23 de milioane de oameni (rezumat citit în Crossref și la NBER)](https://doi.org/10.3982/ECTA18709). „the average impact is still sizable and highly statistically significant, but smaller at 1.4 percentage points, an 8.0% increase”
- [Szaszi et al., PNAS 119(31), 2022](https://pmc.ncbi.nlm.nih.gov/articles/PMC9351519/). „we see no reason to expect large and consistent effects when designing nudge experiments or running interventions”

**Se spune:** Pierderea doare de două ori mai tare, deci scrie mereu ce pierde omul, nu ce câștigă (din Kahneman și Thaler).

**De fapt:** Prima jumătate ține: în 607 estimări, pierderea cântărește în medie de 1,96 ori cât câștigul. A doua nu ține: în 165 de comparații, cu 50.780 de oameni, mesajele despre pierdere nu au convins mai mult decât cele despre câștig. Alege varianta mai adevărată și mai clară, apoi testeaz-o.

- [Brown, Imai, Vieider & Camerer, Meta-analysis of Empirical Estimates of Loss Aversion, Journal of Economic Literature 62(2), 2024 (rezumat citit în registrul Crossref)](https://doi.org/10.1257/jel.20221698). „the mean loss aversion coefficient is 1.955 with a 95 percent probability that the true value falls in the interval [1.820, 2.102]”
- [O'Keefe & Jensen, The Advantages of Compliance or the Disadvantages of Noncompliance?, Communication Yearbook 30, 2006 (r mediu = 0,016, nesemnificativ)](https://www.dokeefe.net/pub/OKeefeJensen06AICA.pdf). „loss-framed appeals are not generally more persuasive than gain-framed appeals”

**Se spune:** Vinzi „creierului reptilian”, iar 95% din decizia de cumpărare e inconștientă (cărțile de neuromarketing; Zaltman, „How Customers Think”).

**De fapt:** Nu avem un creier de reptilă sub cel uman; cercetătorii creierului au renunțat demult la idee. Cifra de 95% apare la Zaltman fără să spună cum a fost calculată și nu poate fi măsurată. Multe alegeri sunt rapide, dar de aici nu iese nicio rețetă: arată produsul și spune clar ce primește omul.

- [Cesario, Johnson & Eisthen, Your Brain Is Not an Onion With a Tiny Reptile Inside, Current Directions in Psychological Science 29(3), 2020 (rezumat citit în registrul Crossref)](https://doi.org/10.1177/0963721420917687). „This belief, although widely shared in introductory psychology textbooks, has long been discredited among neurobiologists”
- [SalesBrain, firmă de neuromarketing: forma de azi a afirmației](https://www.salesbrain.com/). „The primal brain decides what deserves attention before the rational brain reads a single word.”
- [Harvard Business School Working Knowledge, interviu cu Gerald Zaltman, 2003: originea cifrei](https://www.library.hbs.edu/working-knowledge/the-subconscious-mind-of-the-consumer-and-how-to-reach-it). „Harvard Business School professor Gerald Zaltman says that 95 percent of our purchase decision making takes place in the subconscious mind.”
- [Times Higher Education, recenzia cărții lui Zaltman, 2003: întreabă cum au fost calculate cifrele și notează că autorul nu spune](https://www.timeshighereducation.com/books/sigmund-fells-trendy-straw-men/177940.article). „How are these figures calculated?”
- [Research World (ESOMAR), 3 dangerous behavioural science myths](https://researchworld.com/articles/3-dangerous-behavioural-science-myths-and-what-to-do-about-them). „Unfortunately however, there is no evidence to back up this claim.”

**Se spune:** Scanarea creierului arată ce cumpără oamenii, iar avertismentele de pe țigări îi fac să fumeze mai mult (Lindstrom, „Buyology”).

**De fapt:** O zonă aprinsă în creier nu spune ce gândește omul și nici ce va cumpăra. Testul real a ieșit invers: din 2.149 de fumători, cei cu imagini pe pachet au încercat mai des să se lase, 40% față de 34%. Cercetarea serioasă pe creier adaugă ceva peste chestionare, dar nu e o unealtă pentru un magazin mic.

- [Martin Lindstrom, pagina oficială a cărții Buyology: afirmația](https://www.martinlindstrom.com/our-books/buyology/). „Why do the majority of anti-smoking campaigns inadvertently encourage people to smoke?”
- [E. R. Murphy, blogul Law and Biosciences, Stanford Law School, 2008](https://law.stanford.edu/?p=101843). „The problem of reverse inference in neuroimaging studies appears to be utterly ignored by the media.”
- [Brewer et al., Effect of Pictorial Cigarette Pack Warnings on Changes in Smoking Behavior, JAMA Internal Medicine 176(7), 2016](https://pmc.ncbi.nlm.nih.gov/articles/PMC5458743/). „40% of smokers in the pictorial arm made a quit attempt compared with 34% in the text-only arm, a significant difference”
- [Scholz et al., Brain activity explains message effectiveness: a mega-analysis of 16 neuroimaging studies, PNAS Nexus 4(11), 2025 (rezumat PubMed; 572 de oameni, 739 de mesaje)](https://pubmed.ncbi.nlm.nih.gov/41200100/). „brain activity provides complementary information on message effectiveness at scale beyond self-reports”

**Se spune:** Dacă urmezi rețeta din „Contagious” (Berger) sau „Made to Stick” (frații Heath), mesajul devine viral și rămâne în minte.

**De fapt:** Viral nu se face la rețetă: peste 99% din lanțurile de distribuire se opresc după un singur pas, iar un succes viral apare cam o dată la un milion. Ce ține din „Made to Stick”: după o zi, efectul unei cifre scade cu 73%, al unei povești cu 32%. Într-o sinteză din sănătate, cifrele au schimbat mai bine părerile, iar poveștile intențiile: pune-le împreună.

- [Goel, Anderson, Hofman & Watts, The Structural Virality of Online Diffusion, Management Science 62(1), 2016, un miliard de distribuiri pe Twitter](https://5harad.com/papers/twiral.pdf). „“viral hits” appear at a rate closer to one in a million”
- [Goel, Watts & Goldstein, The Structure of Online Diffusion Networks, EC 2012, șapte domenii online](https://5harad.com/papers/diffusion.pdf). „adoptions resulting from chains of referrals are extremely rare”
- [Graeber, Roth & Zimmermann, Stories, Statistics, and Memory, Quarterly Journal of Economics 139(4), 2024 (rezumat citit în registrul Crossref)](https://doi.org/10.1093/qje/qjae020). „average impact of statistics on beliefs fades by 73% over the course of a day, but the impact of a story fades by only 32%”
- [Zebregs, van den Putte, Neijens & de Graaf, meta-analiză, Health Communication 30(3), 2015 (rezumat PubMed)](https://pubmed.ncbi.nlm.nih.gov/24836931/). „Statistical evidence was found to have a stronger influence than narrative evidence on beliefs and attitude, whereas narrative evidence had a stronger influence on intention.”

**Se spune:** Mărcile cresc doar prin clienți noi, loialitatea nu contează (Sharp, „How Brands Grow”).

**De fapt:** Regula de bază ține: când o marcă crește, numărul de cumpărători se mișcă mai mult decât loialitatea. Dar nici autorii nu spun că loialitatea e zero, iar o sinteză cu 429 de rezultate arată că programele de fidelizare cresc cumpărăturile repetate. Multe date vin de la produse de raft, nu de la magazine mici.

- [Romaniuk, Dawes & Nenycz-Thiel, Modeling brand market share change in emerging markets, International Marketing Review 35(5), 2018, 17 categorii de produse ambalate (rezumat citit în registrul Crossref; autori din institutul lui Sharp)](https://doi.org/10.1108/IMR-01-2017-0006). „market share change is accompanied by a greater change in penetration than in any other metric”
- [Graham, Bennett, Franke, Henfrey & Nagy-Hamada, Double Jeopardy – 50 Years On, Australasian Marketing Journal 25(4), 2017, 32 de replicări (rezumat citit în registrul Crossref)](https://doi.org/10.1016/j.ausmj.2017.10.009). „find no boundary condition to the operation of the Double Jeopardy characteristic”
- [Ehrenberg-Bass Institute, Answering critics](https://marketingscience.info/news-and-insights/answering-critics). „some of the sales growth also comes from existing customers becoming a little more frequent, a little more brand loyal”
- [Belli et al., 40 years of loyalty programs, Journal of the Academy of Marketing Science 50(1), 2022, 429 de mărimi de efect (rezumat)](https://ideas.repec.org/a/spr/joamsc/v50y2022i1d10.1007_s11747-021-00804-z.html). „while LPs particularly enhance behavioral loyalty, shifting consumers’ attitudinal loyalty is more challenging”

**Se spune:** Principiile lui Cialdini sunt butoane sigure: apeși și omul cumpără („Influence”).

**De fapt:** Direcția ține, mărimea e mică: „ușa în față” s-a refăcut după 45 de ani, dar mesajul „alți oaspeți refolosesc prosopul” nu a bătut mesajul obișnuit în două hoteluri germane (pe șapte studii, plusul e de vreo 6 puncte). În magazine online, stocul limitat a adus în medie +2,9% la bani pe vizitator, ce fac alții +2,3%, cronometrul +1,5%. Toate, doar dacă informația e adevărată.

- [Genschow et al., Does social psychology persist over half a century?, Journal of Personality and Social Psychology 120(2), 2021 (rezumat PubMed)](https://pubmed.ncbi.nlm.nih.gov/33030935/). „compliance rates in our replication were similarly high as those Cialdini et al. (1975) found 45 years ago”
- [Bohner & Schlüter, A Room with a Viewpoint Revisited, PLOS ONE 9(8), 2014, 724 și 204 observații](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0104086). „descriptive norm messages were not more effective than the standard message”
- [van der Linden & Chryst, reanaliza a șapte studii cu prosoape, Frontiers in Applied Mathematics and Statistics, 2017](https://www.frontiersin.org/journals/applied-mathematics-and-statistics/articles/10.3389/fams.2017.00012/full). „there is a 95% probability that the mean difference between the combined experiment and control groups falls between 2.5 and 9.5%”
- [Browne & Swarbrick Jones, Qubit, 2017, peste 6.700 de experimente (firmă care vindea unelte de testare)](https://www.gwern.net/doc/economics/advertising/2017-browne.pdf). „social proof (informing users of others’ behaviour) +2.3% uplift”
- [Barton, Zlatevska & Oppewal, Scarcity tactics in marketing, Journal of Retailing 98(4), 2022, 416 mărimi de efect (mai ales intenții, nu vânzări)](https://pure.bond.edu.au/ws/portalfiles/portal/182976505/Scarcity_tactics_in_marketing.pdf). „demand-based scarcity is most effective for utilitarian products, supply-based scarcity for experiences, and time-based scarcity for high involvement products”

**Se spune:** Marii publicitari știu ce vinde: titlul e 80% din reclamă (Ogilvy), ideea ilogică bate logica (Sutherland, „Alchemy”).

**De fapt:** E experiență și povești bune, nu teste: pentru raportul de cinci la unu al lui Ogilvy nu am găsit datele publicate, iar un studiu cu 1.363 de reclame arată că imaginea prinde privirea oricât de mică ar fi. Nici experții nu ghicesc: din 54 de programe testate pe 61.293 de oameni, evaluatorii nu au nimerit câștigătoarele. Ia ideea, apoi testeaz-o.

- [David Ogilvy, citat pe Copyblogger: afirmația](https://copyblogger.com/the-david-ogilvy-playbook-for-business-blogging/). „On the average, five times as many people read the headline as read the body copy.”
- [Pieters & Wedel, Attention Capture and Transfer in Advertising, Journal of Marketing 68(2), 2004, 1.363 de reclame, peste 3.600 de oameni (rezumat citit în registrul Crossref)](https://doi.org/10.1509/jmkg.68.2.36.27794). „The pictorial is superior in capturing attention, independent of its size.”
- [Penguin, prezentarea cărții Alchemy: afirmația](https://www.penguin.co.uk/books/430379/alchemy-by-rory-sutherland/9780753556528). „why abandoning logic and casting aside rationality is the best way to solve any problem”
- [Milkman et al., Megastudies improve the impact of applied behavioural science, Nature 600, 2021](https://www.nature.com/articles/s41586-021-04128-4). „Forecasts by impartial judges failed to predict which interventions would be most effective”

**Se spune:** 60% au deschis newsletterul, iar SMS-urile sunt citite în proporție de 98%.

**De fapt:** Telefoanele Apple descarcă singure e-mailurile, deci apar deschise și când nu le citește nimeni. Un SMS nu trimite înapoi nicio dovadă că a fost citit; cifra de 98% circulă fără un studiu în spate. Numără clicuri, răspunsuri, comenzi și dezabonări.

- [Litmus, octombrie 2026, 1,7 miliarde de deschideri; 75,8% apăreau la Apple](https://www.litmus.com/email-client-market-share)
- [FCC, document din 2018 care citează industria](https://docs.fcc.gov/public/attachments/DOC-355527A2.txt)

**Se spune:** „Suntem pe locul 2 în ChatGPT”, iar clienții de acolo cumpără de cinci ori mai des.

**De fapt:** Aceeași întrebare, pusă de o sută de ori, a dat aceeași listă de firme în mai puțin de un caz din o sută. Întreabă de 20–30 de ori și numără în câte răspunsuri apari. Pe 973 de magazine, vizitele din căutarea neplătită au cumpărat cu circa 13% mai des decât cele din ChatGPT.

- [SparkToro, ianuarie 2026](https://sparktoro.com/blog/new-research-ais-are-highly-inconsistent-when-recommending-brands-or-products-marketers-should-take-care-when-tracking-ai-visibility/)
- [Kaiser și Schulze, Marketing Science, 2026, date până în iulie 2025](https://ecommerceresearch.org/organic-llm/)

## Cum s-a citit și ce lipsește

Ce nu am putut deschide sau confirma. 1) Am citit doar rezumatul (în registrul Crossref, PubMed, NCBI sau IDEAS), nu articolul întreg, la: Dalessandro 2015, Mochon 2017, DellaVigna și Linos 2022, Brown 2024, Cesario 2020, O'Donnell 2018, Verschuere 2018, Hyndman și Bisin 2026, Graeber 2024, Zebregs 2015, Pieters și Wedel 2004, Graham 2017, Romaniuk 2018, Belli 2022, Genschow 2021, Scholz 2025, Barnett 2005, Eypasch 1995, Lewis și Rao (aici și introducerea). 2) Retragerea din 2026 a studiului Ariely și Wertenbroch: am văzut înregistrarea oficială a editorului, din 2 septembrie 2026, și declarația publică a lui Ariely, nu textul notei. Blogul Data Colada (postările 138 și 139) susține că datele au fost modificate. Filtrul ar trebui să spună doar „retras” și să nu acuze pe nimeni. 3) Numere calculate de noi, nu luate din surse: tabelul de vizitatori, tabelul de avansuri, câte comenzi cer diferențele de 20–100%, precum și 13%, 22%, 23%, 65%, 94%, 71%, 12%, 87% și 32%. Tabelul de vizitatori a fost verificat prin simulare, cel de avansuri prin calcul exact. 4) Pragul de 20 de comenzi, jumătatea din câștig, cele două săptămâni, limita de trei variante și cele trei trepte sunt alegeri de prudență. Proprietarii le pot schimba. 5) Cifrele din comerț vin de la site-uri mari și de la firme care vând testare (Qubit, Analytics-Toolkit, date Optimizely). Nu am găsit niciun studiu pe magazine foarte mici. 6) Nu am găsit datele din spatele raportului de cinci la unu al lui Ogilvy, o verificare independentă a cărții „Alchemy” sau un test al legilor lui Sharp pe mărci mici. 7) Căutarea web a fost limitată o parte din timp, deci pot lipsi critici recente. NPR și New York Times nu s-au deschis; afirmația din „Buyology” e luată de pe pagina autorului. Copiile de pe gwern.net sunt oglinzi ale lucrărilor.
