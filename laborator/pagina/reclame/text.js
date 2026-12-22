/* ---------- reclame, produse, poze și pagini: regulile și ce se poate număra din text ---------- */
const R_KINDS = [
  ["reclama-imagine", "reclamă: text cu imagine"],
  ["reclama-text", "reclamă doar cu text"],
  ["reclama-video", "reclamă video: scenariul"],
  ["postare", "postare de produs"],
  ["poza-produs", "poza unui produs"],
  ["pagina-produs", "pagina unui produs"],
  ["pagina-acasa", "pagina de acasă a magazinului"],
];
const rKindLabel = (k) => (R_KINDS.find((x) => x[0] === k) || ["", "reclamă"])[1];
const isAd = (d) => isObj(d) && d.format === "ad";
/* cum îi spunem materialului în propoziții: „Nu o publica așa” merge la toate */
const rThe = (k) =>
  k === "postare"
    ? "postarea"
    : k === "poza-produs"
      ? "poza"
      : /^pagina/.test(k)
        ? "pagina"
        : "reclama";
const R_PLATS = [
  ["meta", "Facebook și Instagram"],
  ["tiktok", "TikTok"],
  ["google", "Google"],
  ["youtube", "YouTube"],
  ["site", "site-ul meu"],
];
const R_ADS = ["reclama-imagine", "reclama-text", "reclama-video", "postare"];
const R_PAGES = ["pagina-produs", "pagina-acasa"];
const R_IMG = ["reclama-imagine", "postare"];
const R_ALL = R_KINDS.map((x) => x[0]);
const R_WORDS = R_ALL.filter((k) => k !== "poza-produs");

/* ce confirmă omul; fără confirmare, o afirmație de felul ăsta nu trece */
const R_CONFIRM = {
  pret: "Prețul tăiat e cel mai mic preț pe care l-am cerut în ultimele 30 de zile dinaintea reducerii",
  termen: "Oferta chiar se termină la data scrisă, iar după aceea prețul se schimbă",
  stoc: "Numărul de bucăți scris e cel din stocul de azi",
  recenzii: "Recenziile sunt scrise de clienți adevărați și se văd toate, și cele slabe",
  dovezi: "Am dovada pentru tot ce promit (test, certificat, document)",
  oameni:
    "Am acordul scris al oamenilor care se văd sau se aud, iar muzica și pozele străine au licență pentru reclame",
  pagina:
    "Reclama duce la pagina cu același produs, același preț și aceeași reducere, iar produsul e în stoc",
  eticheta:
    "Pun eticheta de reclamă a platformei și scriu unde am folosit AI pentru ceva ce pare real",
};

/* bad: numele lucrului când pică (la ce e de reparat, „Fapte, nu laude” s-ar citi pe dos); fix: ce face omul, cu vorbe
   simple. La o regulă numărată care oprește publicarea, detaliul spune deja ce faci, cu cifrele și cuvintele din text,
   deci fix nu se mai repetă acolo.
   la: la ce fel de material se aplică; by: numarat (din text și din cifrele scrise), judecat (de Claude, cu citat),
   om (confirmă omul); stop: nu se publică așa; link și citit: pagina deschisă pentru o lege sau o regulă de platformă și
   ziua în care a fost citită. Legile și regulile platformelor se schimbă: după șase luni se citesc din nou. */
const R_READ = "2026-12-22";
const R_META = {
  r1: {
    name: "Se vede din prima ce vinzi",
    bad: "Nu se vede din prima ce vinzi",
    la: R_ALL,
    by: "judecat",
    ev: "studiu",
    src: "Elsen, Pieters și Wedel, Journal of Marketing Research, 2016: reclamele care arată imediat ce vând plac și după o clipă, și după o privire lungă; cele misterioase displac la o privire scurtă. S-a măsurat plăcerea, nu vânzarea.",
    fix: "Arată produsul mare sau scrie în primele cuvinte ce este: „rucsac de oraș, 20 de litri”.",
    why: "Cele mai multe reclame primesc o singură privire. Dacă omul nu înțelege ce e, trece mai departe.",
    q: "Uită-te o secundă la imagine și la primele cuvinte (sau doar la titlu și la prima propoziție, dacă nu ai imagine). Poate un om care nu cunoaște firma să spună ce fel de produs se vinde aici? Răspunde DA doar dacă se poate numi felul produsului.",
  },
  r2: {
    name: "Un singur lucru mare în imagine",
    bad: "Sunt prea multe lucruri în imagine",
    la: [...R_IMG, "poza-produs"],
    by: "judecat",
    img: true,
    ev: "studiu",
    src: "Orquin, Lahm și Stojić, Psychological Bulletin, 2021 (122 de rezultate adunate): privirea merge la ce e central (ρ = 0,43), la ce e mare (ρ = 0,35) și unde sunt puține lucruri în jur (ρ = 0,24); culoarea tare ajută mult mai puțin (ρ = 0,13). Pragul de 5 elemente e al nostru.",
    fix: "Scoate întâi etichetele, al doilea text și decorul. Lasă produsul cel mai mare, spre mijloc.",
    why: "Fiecare lucru în plus ia din atenția celui important.",
    q: "Numără elementele separate din imagine (produs, om, fiecare bloc de text, siglă, etichetă, săgeată, obiect de decor). DA doar dacă produsul sau oferta e cel mai mare element și sunt cel mult 5 elemente; spune câte ai numărat și care e cel mai mare.",
  },
  r3: {
    name: "Textul din imagine se citește pe telefon",
    bad: "Textul din imagine e prea mic",
    la: R_IMG,
    by: "numarat",
    img: true,
    ev: "studiu",
    src: "Farace și colab., Journal of Marketing, 2026: aceeași reclamă pe Facebook, cu text mic, mediu și mare, a adus 0,15%, 0,33% și 0,26% clicuri (165.617 afișări, pe calculator; o singură reclamă, cu o poză de schi, a unei firme inventate pentru test). La pozele liniștite, cum e un produs pe masă, aceiași cercetători n-au văzut un efect constant. Legge și Bigelow, Journal of Vision, 2011: sub 1,4 mm litera mică se citește mult mai încet. Pragurile în procente din lățime sunt calculul nostru.",
    fix: "Taie din cuvinte, apoi mărește literele: cele mici la cel puțin 24 de pixeli, mesajul principal la cel puțin 38, pe o imagine lată de 1080.",
    why: "Textul prea mic nu se citește, iar cel uriaș nu ajută mai mult decât cel mediu.",
  },
  r4: {
    name: "Textul iese clar din fundal",
    bad: "Textul se pierde în fundal",
    la: R_IMG,
    by: "numarat",
    img: true,
    ev: "studiu",
    src: "W3C, WCAG 2.2, criteriul 1.4.3: contrast de cel puțin 4,5 la 1, sau 3 la 1 la litere mari. Buchner și Baumgartner, Ergonomics, 2007: o diferență de culoare nu ține locul diferenței de lumină.",
    fix: "Pune sub text o bandă plină: închisă sub litere deschise, deschisă sub litere închise.",
    why: "La citit contează cât de luminos e textul față de fundal, nu ce culoare are.",
  },
  r5: {
    name: "Pe imagine, o singură idee, în puține cuvinte",
    bad: "Sunt prea multe cuvinte pe imagine",
    la: R_IMG,
    by: "numarat",
    img: true,
    ev: "orientare",
    src: "Brysbaert, Journal of Memory and Language, 2019: citim în gând cam 238 de cuvinte pe minut; Facebook spunea că o postare e privită pe telefon 1,7 secunde, adică vreo 7 cuvinte. Studiile pe imagini cu mult text se bat cap în cap, deci pragul de 12 cuvinte e doar de lucru.",
    fix: "Lasă pe imagine o singură idee. Restul merge în textul de lângă ea.",
    why: "Ce nu se citește dintr-o privire pe imagine merge mai bine în textul postării.",
  },
  r6: {
    name: "Textul nu acoperă produsul, fața sau zona butoanelor",
    bad: "Textul stă peste produs, peste o față sau sub butoane",
    la: R_IMG,
    by: "judecat",
    img: true,
    ev: "studiu",
    src: "Farace și colab., Journal of Marketing, 2026: pe o poză de surf, același text pus la margine a adus 0,74% clicuri, în mijloc 0,62% (diferență la limita întâmplării). Marginile acoperite de aplicație sunt din ghidul Meta pentru Stories și Reels, citit la 22 decembrie 2026.",
    fix: "Mută textul pe o parte goală din imagine: cer, perete, masă. Dacă nu e loc, lasă imaginea fără text.",
    why: "Textul pus peste subiect face imaginea dezordonată, iar ce e sub butoanele aplicației nu se vede.",
    q: "Textul pus pe imagine acoperă fața cuiva, partea importantă a produsului sau stă lipit de margini? La o imagine înaltă (9:16), zona liberă e fără 14% sus, 35% jos și 6% pe laturi. DA dacă textul e într-un loc liber; NA dacă imaginea nu are text pus peste ea.",
  },
  r7: {
    name: "Poza principală e curată: produsul întreg, fără text",
    bad: "Poza principală nu e curată",
    la: ["poza-produs"],
    by: "judecat",
    img: true,
    ev: "regulă de platformă",
    src: "Google Merchant Center, „Image link”: textul, prețul, sigla, filigranul sau chenarul puse peste poza principală duc la respingerea ei; se recomandă produsul pe 75–90% din cadru. De la 31 ianuarie 2027, poza are cel puțin 500 pe 500 de pixeli. Meta recomandă același lucru pentru catalog.",
    link: "https://support.google.com/merchants/answer/6324350?hl=en",
    citit: R_READ,
    fix: "Scoate textul, prețul, sigla și chenarul de pe poză. Arată produsul întreg, mare, pe fundal simplu.",
    why: "O poză curată merge oriunde, și în căutările Google. Oferta se scrie în preț și în titlu.",
    q: "Pe poză e pus vreun text, preț, etichetă, siglă sau chenar (în afară de ce scrie chiar pe produs)? Produsul se vede întreg și ocupă cea mai mare parte din cadru, pe fundal curat? DA doar dacă nu e nimic adăugat și produsul e întreg și mare.",
  },
  r8: {
    name: "Se vede produsul adevărat, clar",
    bad: "Produsul nu se vede clar",
    la: [...R_IMG, "poza-produs", "pagina-produs"],
    by: "judecat",
    img: true,
    ev: "studiu",
    src: "Ma și colab., WACV, 2019 (circa 75.000 de poze): pe eBay, pozele mai bune au mers cu șanse de vânzare mai mari (de 1,17 ori la pantofi, de 1,25 la genți), iar pozele proprii au dat mai multă încredere decât cele generice. E o legătură, nu un test.",
    fix: "Fă din nou poza, ziua, lângă fereastră, cu produsul pe care îl trimiți.",
    why: "Pe ecran, poza ține locul produsului. Pozele de decor sunt sărite cu privirea.",
    q: "Produsul e clar, bine luminat, fără umbre care îl ascund, și pare fotografiat de firmă, nu luat dintr-o bancă de imagini? DA doar dacă toate sunt adevărate.",
  },
  r9: {
    name: "Se înțelege cât de mare e produsul",
    bad: "Nu se înțelege cât de mare e produsul",
    la: ["poza-produs", "pagina-produs"],
    by: "judecat",
    ev: "practică",
    src: "Baymard Institute, 2017 (firmă care vinde cercetare): 42% dintre cumpărători au căutat mărimea în poze. N-am găsit un test care să spună cât vinde în plus.",
    fix: "Arată produsul în mână sau lângă un obiect cunoscut și scrie mărimile în centimetri.",
    why: "Omul nu poate lua produsul în mână, deci ghicește mărimea și greșește.",
    q: "Se înțelege mărimea fără calcule: produsul e în mâna cuiva, pe un om, lângă un obiect cunoscut sau are dimensiunile scrise? NA la bilete, servicii, abonamente și la lucruri a căror mărime o știe oricine.",
  },
  r10: {
    name: "Produsul e arătat folosit",
    bad: "Produsul nu e arătat folosit",
    la: [...R_IMG, "reclama-video"],
    by: "judecat",
    ev: "studiu",
    src: "Hartmann și colab., Journal of Marketing Research, 2021: pe 622 de reclame, produsul ținut în mână a adus cu circa 13% mai multe clicuri decât fața cuiva lângă produs; față de poza simplă a produsului, diferența n-a fost sigură.",
    fix: "Arată produsul în folosință, în mâinile cuiva. Fața poate să lipsească.",
    why: "La postările unor oameni obișnuiți, fața a strâns aprecieri, iar produsul în mână, întrebări de cumpărare. Privitorul se vede mai ușor pe el folosindu-l.",
    q: "Se vede (sau, la un scenariu, se descrie) produsul folosit de cineva ori ținut în mână, mai important decât fața omului? NA la servicii care nu se pot arăta.",
  },
  r11: {
    name: "Spune ce câștigă omul, concret",
    bad: "Nu spune ce câștigă omul",
    la: R_WORDS,
    by: "judecat",
    ev: "studiu",
    src: "Akpinar și Berger, Journal of Marketing Research, 2017: emoția aduce distribuiri, iar informația despre folos crește dorința de cumpărare. Cel mai bine merge emoția în care produsul face parte din poveste.",
    fix: "Scrie o propoziție de felul „face asta, ca tu să poți asta”, cu ceva ce omul poate verifica.",
    why: "Oamenii dau mai departe ce îi emoționează și cumpără când înțeleg la ce le folosește.",
    q: "Citează propoziția care spune un folos pe care omul îl poate verifica: ce face produsul, pentru cine, cât sau în cât timp. DA doar dacă există cel puțin una. „Premium”, „de calitate” sau „cel mai bun” nu sunt folos.",
  },
  r12: {
    name: "Fapte, nu laude",
    bad: "Sunt prea multe laude",
    la: R_WORDS,
    by: "numarat",
    ev: "studiu",
    src: "Rocklage și Fazio, Journal of Marketing Research, 2020: la produse cumpărate pentru folos, cuvintele foarte entuziaste scad încrederea; la cele de plăcere, ajută. Studiul e pe recenzii. Pragul de două laude la 100 de cuvinte e al nostru.",
    fix: "Șterge laudele și pune în locul lor un fapt: materialul, mărimea, cât ține.",
    why: "O laudă o poate scrie oricine. Un fapt se poate verifica.",
  },
  r13: {
    name: "O singură cerere, clară",
    bad: "Cererea lipsește sau sunt mai multe",
    la: R_ADS,
    by: "numarat",
    ev: "studiu",
    src: "Liaukonyte, Teixeira și Wilbur, Marketing Science, 2015 (1.224 de reclame TV, 20 de mărci): în cele două minute de după difuzare, reclamele care cereau un pas anume au adus mai multe vizite pe site și mai multe vânzări. Câte cereri suportă o reclamă n-a măsurat nimeni; „una singură” e practică.",
    fix: "Păstrează o singură cerere, cea mai aproape de cumpărare, și spune unde: „Comandă de pe site”.",
    why: "Omul interesat are nevoie să știe ce face acum. Două cereri se încurcă între ele.",
  },
  r14: {
    name: "Ușor de citit",
    bad: "E greu de citit",
    la: R_WORDS,
    by: "numarat",
    ev: "practică",
    src: "Practica celor care scriu pentru web; pragurile (în medie cel mult 16 cuvinte pe propoziție, nicio propoziție peste 30) sunt de lucru.",
    fix: "Împarte propozițiile lungi: o idee, o propoziție.",
    why: "Pe telefon, o propoziție lungă se pierde. Una scurtă se înțelege din prima.",
  },
  r15: {
    name: "Emoția vine din produs",
    bad: "Emoția nu vine din produs",
    la: R_WORDS,
    by: "judecat",
    ev: "studiu",
    src: "Akpinar și Berger, Journal of Marketing Research, 2017 (240 de reclame reale și trei experimente): povestea emoționantă fără produs se distribuie, dar marca nu câștigă; când produsul schimbă ceva în poveste, câștigă și ea. S-a măsurat intenția de cumpărare.",
    fix: "Leagă emoția de ce face produsul tău, nu de o poveste în care ar merge orice produs.",
    why: "Dacă scoți produsul și povestea emoționează la fel, emoția nu lucrează pentru tine.",
    q: "Dacă textul sau imaginea stârnește o emoție: vine ea din ce face produsul (rezolvă, ușurează, face posibil ceva)? Fă proba: pune în loc produsul oricui; dacă povestea rămâne la fel, răspunde NU. NA dacă materialul nu caută nicio emoție.",
  },
  r16: {
    name: "Produsul și folosul apar în prima jumătate",
    bad: "Produsul și folosul apar prea târziu",
    la: ["reclama-video"],
    by: "judecat",
    ev: "studiu",
    src: "Krishnan și Sitaraman, ACM IMC, 2013 (257 de milioane de reclame văzute): dintre cei care pleacă, două treimi au plecat până la jumătatea reclamei. Teixeira, Wedel și Pieters, Marketing Science, 2010 (31 de reclame, aproape 2.000 de oameni): marca arătată scurt, de mai multe ori, gonește mai puțini oameni decât cea ținută mult pe ecran.",
    fix: "Mută produsul și folosul la început și taie introducerea.",
    why: "Ce vine la final e văzut de cei mai puțini.",
    q: "Spune numărul propoziției la care apare prima dată produsul și numărul propoziției cu folosul principal. DA doar dacă ambele sunt în prima jumătate a textului.",
  },
  r17: {
    name: "Primul ecran spune ce vinzi, pentru cine și are un singur buton principal",
    bad: "Primul ecran nu lămurește ce vinzi și ce urmează",
    la: R_PAGES,
    by: "judecat",
    ev: "practică",
    src: "Nielsen Norman Group, 2018 (firmă de consultanță; 120 de oameni, pe calculator): primul ecran primește 57% din timpul de privit. Pentru „un singur buton” n-am găsit un test mare.",
    fix: "Scrie sus ce vinzi și pentru cine. Lasă un singur buton colorat, cu ce urmează scris pe el.",
    why: "Cine nu înțelege unde a ajuns pleacă.",
    q: "Din primul ecran (captura de telefon sau începutul textului): se înțelege ce se vinde, pentru cine e și care e pasul următor? Pe pagina unui produs trebuie să se vadă și prețul. NU dacă sunt trei sau mai multe butoane la fel de tari ori dacă începutul e doar „Bun venit”.",
  },
  r18: {
    name: "Descrierea are fapte, nu doar vorbe",
    bad: "Descrierea are prea puține fapte",
    la: ["pagina-produs"],
    by: "numarat",
    ev: "studiu",
    src: "Fang și colab., 2026 (test de teren, 4,77 milioane de cumpărători, circa 45.000 de produse): descrierile completate au crescut vânzările cu 6,1% la produsele cu text sub 50 de cuvinte; la cele cu text mai lung, deloc. „Patru feluri de fapte” e pragul nostru.",
    fix: "Scrie cel puțin 50 de cuvinte cu fapte: mărimi, material, la ce folosește, ce primește omul, cum se curăță, garanția.",
    why: "Când lipsește un răspuns, omul pleacă să-l caute în altă parte.",
  },
  r19: {
    name: "Prețul întreg, de la început",
    bad: "Prețul nu e spus întreg",
    la: R_WORDS,
    by: "numarat",
    ev: "lege",
    stop: true,
    src: "OUG 34/2014, art. 6 alin. (1) lit. e) și alin. (6): prețul total, cu toate taxele, și costul livrării se spun înainte de comandă; costul nespus nu e datorat. Blake și colab., Marketing Science, 2021: taxele arătate abia la final aduc mai mulți bani tocmai fiindcă oamenii nu le văd.",
    link: "https://www.rubinian.com/oug-34-2014-drepturile-consumatorilor-contracte-cu-profesionistii",
    citit: R_READ,
    fix: "Scrie prețul întreg, cu taxe, și lângă el cât costă livrarea. Fără „preț în privat”.",
    why: "Cine vede totul din prima compară corect. Costul aflat la final e o păcăleală, chiar dacă aduce bani.",
  },
  r20: {
    name: "Prețul tăiat e adevărat",
    bad: "Prețul tăiat nu se poate susține",
    la: R_WORDS,
    by: "numarat",
    ev: "lege",
    stop: true,
    src: "HG 947/2000, art. 4^1, adus de HG 686/2022: prețul de dinainte e cel mai mic preț din ultimele 30 de zile, în același magazin. Curtea de Justiție a UE, C-330/23 (2024): și procentul se socotește tot de la el. Dovada o aduce vânzătorul.",
    link: "https://legeaz.net/monitorul-oficial-520-2022/hg-686-2022",
    citit: R_READ,
    fix: "Taie doar cel mai mic preț cerut în ultimele 30 de zile dinaintea reducerii. Dacă nu-l știi, scoate prețul tăiat.",
    why: "Oamenii plătesc mai mult când cifra tăiată e mai mare. De aceea o cifră umflată îi înșală de-a dreptul.",
  },
  r21: {
    name: "Reducerea se înțelege și socoteala iese",
    bad: "Reducerea nu iese la socoteală",
    la: R_WORDS,
    by: "numarat",
    ev: "practică",
    src: "Practică și aritmetică: prețul final și suma economisită stau lângă procent. Alegerea între procent și sumă contează puțin (Yi și colab., Journal of Consumer Research, 2025).",
    fix: "Scrie prețul final și suma economisită lângă procent și refă socoteala.",
    why: "Cine vede „−50%” și află apoi o condiție se simte păcălit.",
  },
  r22: {
    name: "Graba e adevărată",
    bad: "Grăbești omul fără temei",
    la: R_WORDS,
    by: "numarat",
    ev: "lege",
    stop: true,
    src: "Legea 363/2007, anexa 1, practici înșelătoare, punctul 7: e interzis să spui fals că oferta ține foarte puțin; Comisia Europeană pune aici și cronometrele false. Hmurovic și colab., Journal of Marketing Research, 2023: pe internet, oferta cu termen nu bate constant aceeași ofertă fără termen.",
    link: "https://www.rubinian.com/legea-363-2007-combaterea-practicilor-incorecte-ale-comerciantilor",
    citit: R_READ,
    fix: "Scrie ziua și ora la care se termină oferta, dacă chiar se termină atunci. Altfel, scoate graba.",
    why: "Graba falsă îi ia omului timpul de gândire, iar câștigul e mic sau zero.",
  },
  r23: {
    name: "Stocul mic e adevărat",
    bad: "Stocul mic nu e confirmat",
    la: R_WORDS,
    by: "numarat",
    ev: "lege",
    stop: true,
    src: "Orientările Comisiei Europene la Directiva 2005/29/CE, secțiunea 4.2.7: stocul mic inventat e pe lista neagră, ca graba falsă. Barton, Zlatevska și Oppewal, Journal of Retailing, 2022 (416 rezultate): raritatea ajută puțin (0,31) și aproape totul s-a măsurat pe intenție, nu pe cumpărături.",
    link: "https://publications.europa.eu/resource/celex/52021XC1229%2805%29",
    citit: R_READ,
    fix: "Scrie câte bucăți sunt cu adevărat în stoc. Altfel, scoate propoziția.",
    why: "„Ultimele bucăți” la tot magazinul nu mai crede nimeni.",
  },
  r24: {
    name: "„Gratuit” fără ascunzișuri",
    bad: "„Gratuit” ascunde o condiție",
    la: R_WORDS,
    by: "judecat",
    ev: "lege",
    stop: true,
    src: "Legea 363/2007, anexa 1, practici înșelătoare, punctul 20: nu spui „gratis” dacă omul plătește altceva decât costul de neocolit al răspunsului și al livrării.",
    link: "https://www.rubinian.com/legea-363-2007-combaterea-practicilor-incorecte-ale-comerciantilor",
    citit: R_READ,
    fix: "Scrie, în aceeași frază cu „gratuit”, tot ce mai plătește sau dă omul.",
    why: "Când omul simte că mai are ceva de dat, „gratuit” îl face bănuitor.",
    q: "Dacă apare „gratuit”, „gratis”, „cadou”, „bonus” sau „0 lei”: ce mai plătește ori dă omul ca să-l primească (transport, comandă minimă, abonament, date personale)? DA dacă răspunsul e „nimic” sau dacă totul e scris în aceeași frază ori alături. NA dacă nu apare niciun astfel de cuvânt.",
  },
  r25: {
    name: "Rata stă lângă suma întreagă",
    bad: "Rata apare fără suma întreagă",
    la: R_WORDS,
    by: "numarat",
    ev: "lege",
    stop: true,
    src: "Directiva (UE) 2023/2225, art. 8, aplicată din 20 noiembrie 2026: reclama la credit care dă cifre arată și costul, durata și suma totală. La ratele fără cost, date direct de magazin, legea poate cere mai puțin. Shin și colab., Frontiers in Psychology, 2020: oamenii se uită la rata lunară și scapă din vedere restul.",
    link: "https://publications.europa.eu/resource/celex/32023L2225",
    citit: R_READ,
    fix: "Scrie lângă rată câte rate sunt, suma întreagă și cât costă creditul.",
    why: "„49 de lei pe lună” sună mic până afli de câte luni.",
  },
  r26: {
    name: "Abonamentul spune cât, cât de des și cum se oprește",
    bad: "Abonamentul nu spune tot",
    la: R_WORDS,
    by: "numarat",
    ev: "lege",
    stop: true,
    src: "OUG 34/2014, art. 6: durata, reînnoirea și felul în care oprești contractul se spun înainte de comandă. Miller, Sahni și Strulov-Shlain, manuscris din 2026 (1,4 milioane de cititori ai unui ziar): oferta care se reînnoia singură a fost luată cu 35% mai rar; oamenii știu că vor uita s-o oprească.",
    link: "https://www.rubinian.com/oug-34-2014-drepturile-consumatorilor-contracte-cu-profesionistii",
    citit: R_READ,
    fix: "Scrie lângă preț cât se plătește, cât de des și cum se oprește.",
    why: "Banii luați din uitare nu sunt un acord.",
  },
  r27: {
    name: "Fiecare promisiune are dovadă",
    bad: "Promiți fără dovadă",
    la: R_WORDS,
    by: "judecat",
    ev: "lege",
    stop: true,
    src: "Legea 363/2007, art. 11: la control, dovada pentru ce afirmi o aduci tu; dacă lipsește sau e slabă, afirmația se socotește inexactă. O’Keefe și Hoeken, Frontiers in Psychology, 2021: mai multe dovezi conving mai bine decât puține (r = 0,225, 31 de comparații).",
    link: "https://www.rubinian.com/legea-363-2007-combaterea-practicilor-incorecte-ale-comerciantilor",
    citit: R_READ,
    fix: "Scoate afirmația sau spune doar ce poți dovedi: un fapt măsurat, în loc de „cel mai bun”.",
    why: "„Cel mai bun”, „nr. 1”, „garantat” sau „testat” fără hârtie se întorc împotriva ta.",
    q: "Fă lista afirmațiilor care cer dovadă: superlative („cel mai”, „nr. 1”, „lider”), „garantat”, „testat”, „recomandat de medici”, cifre de rezultat, comparații cu alții. Pentru fiecare, vezi dacă dovada e scrisă la DOVEZILE AUTORULUI sau în text. O exagerare evidentă, pe care nimeni nu o ia la propriu, nu cere dovadă. DA dacă nu există astfel de afirmații ori toate au dovadă.",
  },
  r28: {
    name: "Fără promisiuni de sănătate nepermise",
    bad: "O promisiune de sănătate care nu e voie",
    la: R_WORDS,
    by: "numarat",
    ev: "lege",
    stop: true,
    src: "Regulamentul (UE) 1169/2011, art. 7: un aliment nu se laudă că previne, tratează sau vindecă o boală. Regulamentul (CE) 1924/2006, art. 10 și 12, pentru suplimente. Legea 363/2007, anexa 1, punctul 17, pentru orice produs. Meta și TikTok resping și ele astfel de reclame.",
    link: "https://publications.europa.eu/resource/celex/02006R1924-20141213",
    citit: R_READ,
    fix: "Scoate promisiunea. Spune ce este produsul și ce conține.",
    why: "O promisiune de vindecare face rău unui om bolnav și îți închide contul de reclame.",
  },
  r29: {
    name: "Recenziile sunt adevărate și spui cum le verifici",
    bad: "Recenziile nu sunt confirmate",
    la: R_WORDS,
    by: "numarat",
    ev: "lege",
    stop: true,
    src: "Legea 363/2007, art. 7 alin. (6): cumpărătorul are acces la toate recenziile, iar tu spui dacă și cum verifici că sunt de la cumpărători; anexa 1, punctele 26 și 27: recenziile false sunt interzise.",
    link: "https://www.rubinian.com/legea-363-2007-combaterea-practicilor-incorecte-ale-comerciantilor",
    citit: R_READ,
    fix: "Folosește doar recenzii de la clienți adevărați. Pe pagină, scrie și cum verifici că sunt ale lor.",
    why: "Recenziile slabe, lăsate la vedere, fac credibile pe cele bune.",
  },
  r30: {
    name: "Frica vine cu o ieșire",
    bad: "Frica nu are o ieșire",
    la: R_WORDS,
    by: "judecat",
    ev: "studiu",
    src: "Tannenbaum și colab., Psychological Bulletin, 2015 (127 de lucrări, 27.372 de oameni): frica schimbă purtarea mai ales când mesajul spune și ce poate face omul; cele mai multe studii sunt despre sănătate. Pericolul umflat e interzis: Legea 363/2007, anexa 1, punctul 12.",
    fix: "Spune pericolul la mărimea lui adevărată și un pas pe care omul îl poate face azi. Altfel, scoate-l.",
    why: "Frica fără ieșire doar apasă, iar cea umflată e interzisă.",
    q: "Dacă materialul vorbește de un pericol sau de o pierdere: e pericolul real, spus la mărimea lui, și îi spune omului un pas concret pe care îl poate face, nu doar „cumpără”? NA dacă nu apare niciun pericol.",
  },
  r31: {
    name: "Fără milă, vină sau rușine",
    bad: "Cere cumpărătura din milă, vină sau rușine",
    la: R_WORDS,
    by: "judecat",
    ev: "lege",
    stop: true,
    src: "Legea 363/2007, anexa 1, practici agresive, punctul 7: e interzis să-i spui omului că îți pierzi slujba sau traiul dacă nu cumpără. Meta respinge reclamele la slăbit și cosmetice care îl fac pe om să se simtă prost cu el însuși.",
    link: "https://www.rubinian.com/legea-363-2007-combaterea-practicilor-incorecte-ale-comerciantilor",
    citit: R_READ,
    fix: "Scoate mila, vina sau rușinea. Spune ce câștigă omul, nu ce pățești tu.",
    why: "Vina apăsată pe față se întoarce împotriva celui care o folosește.",
    q: "Cere textul cumpărătura din milă, vină sau rușine („închidem dacă nu cumpărați”, „o mamă bună ar lua”, „ți-e rușine cu…”)? DA dacă nu există așa ceva.",
  },
  r32: {
    name: "Nu îi spui omului ceva despre el",
    bad: "Îi spui omului ceva despre el",
    la: R_ADS,
    by: "numarat",
    ev: "regulă de platformă",
    stop: true,
    src: "Meta, „Privacy Violations and Personal Attributes”: reclama nu are voie să lase să se înțeleagă că știe boala, datoriile, vârsta, religia sau numele celui care o vede. Respins: „Ai diabet?”. Acceptat: „Consiliere pentru depresie”. Pentru corp are altă regulă, „Health and Wellness”: la slăbit și cosmetice respinge vorbele care atacă felul în care arată omul.",
    link: "https://transparency.meta.com/policies/ad-standards/objectionable-content/privacy-violations-personal-attributes/",
    citit: R_READ,
    fix: "Vorbește despre produs, nu despre necazul celui care citește.",
    why: "„Ai datorii?” sau „Te doare spatele?” îi spune omului că știi ceva despre el. Îl sperie și poate duce la respingerea reclamei.",
  },
  r33: {
    name: "Fără butoane false și fără „înainte și după” la corp",
    bad: "Are un buton fals sau un „înainte și după” la corp",
    la: R_ADS,
    by: "judecat",
    ev: "regulă de platformă",
    stop: true,
    src: "TikTok și Google resping butoanele care nu merg și comparațiile „înainte și după” la corp. Meta și-a schimbat regula despre „înainte și după” în iulie 2026, iar pagina ei nu e limpede: citește-o în ziua în care publici.",
    link: "https://ads.tiktok.com/resources/help/article/tiktok-ads-policy-misleading-and-false-content?lang=en",
    citit: R_READ,
    fix: "Scoate butoanele și semnele de redare desenate. La corp, arată produsul și cum se folosește, nu un „înainte și după”.",
    why: "Platforma respinge reclama sau o arată mai puțin.",
    q: "Apare vreun buton, semn de redare, fereastră sau notificare desenată care nu face nimic, ori o comparație „înainte și după” pentru corp, piele sau slăbit? DA dacă nu apare niciuna.",
  },
  r34: {
    name: "Eticheta de reclamă și de AI",
    bad: "Lipsește eticheta de reclamă sau de AI",
    la: [...R_ADS, "poza-produs"],
    by: "om",
    ev: "lege",
    src: "TikTok cere eticheta de conținut promoțional și când îți lauzi propria firmă. Legea 363/2007, anexa 1, punctele 11 și 22: reclama mascată e interzisă, inclusiv când produsul a fost dat cadou. Regulamentul (UE) 2024/1689, art. 50 alin. (4), din 2 august 2026: ce pare real și e făcut cu AI se spune vizibil.",
    link: "https://publications.europa.eu/resource/celex/32024R1689",
    citit: R_READ,
    fix: "La publicare, pornește eticheta de reclamă a platformei și scrie „făcut cu AI” unde imaginea pare reală, dar nu e.",
    why: "Omul are dreptul să știe când i se vinde ceva și când o imagine nu e reală.",
  },
  r35: {
    name: "Se vede cine vinde",
    bad: "Nu se vede cine vinde",
    la: R_PAGES,
    by: "numarat",
    ev: "lege",
    stop: true,
    src: "OUG 34/2014, art. 6 alin. (1) lit. b)–d), și Ordinul ANPC 225/2023: numele firmei, codul unic, numărul din registru, adresa, telefonul și emailul se văd de la primul contact. Fogg și colab., CHI, 2001 (1.410 oameni): adresa și telefonul sunt printre lucrurile care dau cea mai multă încredere.",
    link: "https://avp.ro/wp-content/uploads/2023/12/informare_11dec.pdf",
    citit: R_READ,
    fix: "Pune la vedere, și în subsolul paginii, numele firmei, codul ei, adresa, telefonul și emailul.",
    why: "Un magazin necunoscut pare mai sigur când vezi cine e și unde îl găsești.",
  },
  r36: {
    name: "Livrarea și returul, pe scurt, lângă preț",
    bad: "Livrarea sau returul nu sunt scrise",
    la: ["pagina-produs"],
    by: "numarat",
    ev: "lege",
    stop: true,
    src: "OUG 34/2014, art. 6 și 9: costul și termenul livrării și dreptul de retragere în 14 zile se spun înainte de comandă. Janakiraman, Syrdal și Freling, Journal of Retailing, 2016 (21 de lucrări): un retur ușor crește cumpărările mai mult decât retururile.",
    link: "https://www.rubinian.com/oug-34-2014-drepturile-consumatorilor-contracte-cu-profesionistii",
    citit: R_READ,
    fix: "Scrie lângă preț în câte zile ajunge comanda, în câte zile se poate returna și cine plătește returul.",
    why: "Omul nu poate atinge produsul și se teme că rămâne cu el.",
  },
  r37: {
    name: "Drepturile din lege nu sunt cadouri",
    bad: "Un drept din lege e dat drept cadou",
    la: R_WORDS,
    by: "judecat",
    ev: "lege",
    stop: true,
    src: "Legea 363/2007, anexa 1, practici înșelătoare, punctul 10: garanția de 2 ani și returul de 14 zile sunt ale clientului prin lege; e interzis să le prezinți ca pe un avantaj al magazinului tău.",
    link: "https://www.rubinian.com/legea-363-2007-combaterea-practicilor-incorecte-ale-comerciantilor",
    citit: R_READ,
    fix: "Spune-le simplu, ca informație: „Garanția legală e de 2 ani. Poți returna în 14 zile.” Laudă-te doar cu ce dai în plus.",
    why: "Te poți lăuda doar cu ce dai în plus: 60 de zile de retur, retur plătit de tine, 5 ani garanție.",
    q: "Garanția de 2 ani (24 de luni) sau returul în 14 zile apar ca bonus, cadou, ofertă specială sau motiv să cumperi de aici și nu din altă parte? Spuse simplu, ca informație, sunt în regulă. DA dacă nu sunt prezentate ca avantaj; NA dacă nu apare niciuna.",
  },
  r38: {
    name: "Ai acord pentru oameni, muzică și poze străine",
    bad: "Nu e confirmat acordul pentru oameni, muzică sau poze",
    la: R_ALL.filter((k) => k !== "reclama-text"),
    by: "om",
    ev: "lege",
    src: "Codul civil, art. 73: omul poate interzice folosirea chipului și a vocii lui. Regulamentul (UE) 2016/679, art. 7: dovada acordului o păstrezi tu. TikTok și Meta: licențele muzicii din aplicație nu acoperă reclamele, în afară de biblioteca lor comercială.",
    link: "https://legeaz.net/noul-cod-civil/art-73-dreptul-la-propria-imagine-respectul-vietii-private-si-al-demnitatii-persoanei-umane-respectul-datorat-fiintei-umane-si-drepturilor-ei-inerente",
    citit: R_READ,
    fix: "Cere acordul în scris, cu cuvântul „reclamă” în el. Ia muzica din biblioteca pentru firme a aplicației.",
    why: "Un like, o etichetare sau o comandă nu sunt un acord.",
  },
  r39: {
    name: "Reclama și pagina spun același lucru",
    bad: "Nu e confirmat că pagina arată același lucru",
    la: R_ADS,
    by: "om",
    ev: "regulă de platformă",
    src: "Meta, TikTok și Google verifică și pagina la care duce reclama: același produs, același preț, aceeași reducere, produsul în stoc. La Meta, plângerile repetate pot duce la restrângerea contului.",
    link: "https://transparency.meta.com/policies/ad-standards/",
    citit: R_READ,
    fix: "Deschide pagina de pe telefon și compară: produsul, prețul, reducerea, stocul.",
    why: "Omul care găsește altceva decât i s-a promis pleacă și se plânge.",
  },
  r40: {
    name: "„Eco” doar cu un fapt dovedit",
    bad: "Lauda despre mediu nu are un fapt lângă ea",
    la: R_WORDS,
    by: "numarat",
    ev: "lege",
    stop: true,
    src: "Legea 363/2007, anexa 1, punctele 28–31, aplicate din 27 septembrie 2026: laudele generale despre mediu, fără o performanță recunoscută, sunt interzise; la fel „neutru” prin compensare și siglele „eco” desenate de firmă. Un fapt exact rămâne permis.",
    link: "https://www.rubinian.com/legea-363-2007-combaterea-practicilor-incorecte-ale-comerciantilor",
    citit: R_READ,
    fix: "Pune un fapt în locul laudei: care parte, cât la sută, cine a certificat.",
    why: "„Cutia e din carton 100% reciclat” spune ceva. „Prietenos cu mediul” nu spune nimic.",
  },
  r41: {
    name: "Produsul are voie pe platformă",
    bad: "Produsul poate fi interzis pe platformă",
    la: R_ADS,
    by: "judecat",
    ev: "regulă de platformă",
    stop: true,
    src: "Regulile de reclamă Meta și TikTok, citite la 22 decembrie 2026: interzise, printre altele, tutunul și țigările electronice, armele, produsele pentru plăcere sexuală și, în România, medicamentele cu rețetă. Suplimentele, slăbirea și alcoolul merg numai către adulți, uneori cu acte. Lista nu e completă.",
    link: "https://transparency.meta.com/policies/ad-standards/",
    citit: R_READ,
    fix: "Caută întâi categoria ta în regulile platformei. La suplimente, slăbire și alcool, arată reclama numai celor peste 18 ani.",
    why: "O categorie interzisă îți poate închide contul, orice ai scrie în text.",
    q: "Ce fel de produs e? NU dacă e tutun, nicotină, țigară electronică, armă, drog, produs pentru plăcere sexuală, medicament cu rețetă sau cutie-surpriză care promite lucruri scumpe. Dacă e supliment, produs de slăbit, alcool, medicament fără rețetă sau dispozitiv medical, răspunde DA și spune la „de_ce” că reclama merge numai către 18+ și poate cere acte. DA pentru restul.",
  },
  r42: {
    name: "Scris normal, fără strigăte",
    bad: "Textul strigă",
    la: [...R_ADS, "pagina-produs"],
    by: "numarat",
    ev: "regulă de platformă",
    src: "Google Ads și TikTok nu permit cuvinte întregi cu majuscule, semne repetate („!!!”) sau simboluri puse în loc de litere. Meta scrie că oamenii le leagă de spam.",
    link: "https://support.google.com/adspolicy/answer/14847994?hl=en",
    citit: R_READ,
    fix: "Scrie ca într-o propoziție obișnuită, cu literă mare doar la început și un singur semn la final.",
    why: "„REDUCERI!!!” arată a spam. „Reduceri de 20% până duminică” spune ceva.",
  },
  r43: {
    name: "Pagina are ce cere legea în România",
    bad: "Paginii îi lipsește ceva cerut de lege",
    la: R_PAGES,
    by: "numarat",
    ev: "lege",
    src: "Pictograma SAL și linkul spre anpc.ro (ordinele ANPC), fără vechiul link spre platforma europeană SOL, închisă la 20 iulie 2025. OUG 34/2014, art. 11^1, din 19 iunie 2026: o funcție „retrageți-vă din contract aici”; art. 22^1, din 27 septembrie 2026: notificarea oficială despre garanția legală. Regulamentul (UE) 2023/988, art. 19: producătorul, cu adresă și email, la fiecare produs.",
    link: "https://www.rubinian.com/oug-34-2014-drepturile-consumatorilor-contracte-cu-profesionistii",
    citit: R_READ,
    fix: "Pune-le în subsol și pe pagina produsului. Pictograma SAL o iei de la ANPC, iar notificarea despre garanție, de pe portalul Europa ta.",
    why: "Sunt lucruri mici, dar lipsa lor aduce amenzi și scade încrederea.",
  },
  r44: {
    name: "Se înțelege și fără sunet",
    bad: "Fără sunet nu se înțelege",
    la: ["reclama-video"],
    by: "judecat",
    ev: "studiu",
    src: "Brasel și Gips, Journal of the Academy of Marketing Science, 2014 (patru studii): textul pe ecran, în aceeași limbă, ajută la ținut minte marca. S-a măsurat memoria, nu vânzarea. Nu renunța la sunet: TikTok îl cere la reclame.",
    fix: "Scrie în scenariu ce apare pe ecran: produsul, folosul și ce să facă omul.",
    why: "Mulți se uită fără sunet. Dacă folosul e doar rostit, ei nu-l află.",
    q: "Scenariul spune ce text apare pe ecran, iar din textul acela se înțeleg produsul, folosul și ce să facă omul? DA doar dacă toate trei apar și scrise. NU dacă totul e doar rostit.",
  },
  r45: {
    name: "Fără like sau comentariu la schimb",
    bad: "Cere like sau comentariu la schimb",
    la: R_ADS,
    by: "numarat",
    ev: "regulă de platformă",
    stop: true,
    src: "Facebook, „engagement bait”: postările care cer like, distribuire, etichetare sau un cuvânt anume în comentarii sunt arătate mai rar. Regulile pentru pagini și grupuri interzic concursurile în care trebuie să distribui sau să etichetezi pe alții. Meta spune că la reclame nu ajută.",
    link: "https://www.facebook.com/business/help/259911614709806",
    citit: R_READ,
    fix: "Scrie prețul și linkul direct în postare. Dacă vrei comentarii, pune o întrebare la care omul chiar are ce răspunde.",
    why: "Strângi reacții de la cine vrea premiul, nu de la cine vrea produsul.",
  },
  r46: {
    name: "Nota stă lângă numărul de recenzii",
    bad: "Nota nu spune din câte recenzii vine",
    la: R_WORDS,
    by: "numarat",
    ev: "studiu",
    src: "Watson, Pocheptsova Ghosh și Trusov, Journal of Marketing, 2018 (7 studii, citit rezumatul): oamenii cântăresc nota împreună cu numărul de recenzii. Powell și colab., Psychological Science, 2017: iau uneori numărul mare drept calitate, deși nu e.",
    fix: "Scrie-le împreună: „4,8 din 5, din 212 recenzii”. Dacă sunt puține, spune câte.",
    why: "O notă singură ascunde câți oameni au votat. Poate fi din trei păreri.",
  },
};
const R_JUDGE = Object.keys(R_META).filter((k) => R_META[k].by === "judecat");
const R_FOR = (kind) => Object.keys(R_META).filter((k) => R_META[k].la.includes(kind));
const rRule = (id, ok, detail, x) => ({
  id,
  name: R_META[id].name,
  ok,
  detail: detail || "",
  ev: R_META[id].ev,
  src: R_META[id].src,
  why: R_META[id].why,
  fix: R_META[id].fix,
  ...(R_META[id].link ? { link: R_META[id].link, citit: R_META[id].citit } : {}),
  ...(R_META[id].stop ? { stop: true } : {}),
  ...(x || {}),
});

/* ---------- bani, procente, date ---------- */
const moneyNum = (s) => {
  const t = String(s ?? "")
    .replace(/[^\d.,]/g, "")
    .replace(/[.,]$/, "");
  if (!t) return null;
  /* „1.299,90”, „1299.90” și „119,9”: ultimul semn urmat de una sau două cifre desparte banii */
  const m = /^(.*)[.,](\d{1,2})$/.exec(t);
  const v = m ? Number(m[1].replace(/[.,]/g, "") + "." + m[2]) : Number(t.replace(/[.,]/g, ""));
  return Number.isFinite(v) ? v : null;
};
const R_MONEY = /(\d[\d.,]*)\s*(?:de\s+)?(?:lei|ron|€|euro|eur)(?![a-z])/gi;
const moneyIn = (t) =>
  [...String(t || "").matchAll(R_MONEY)].map((m) => moneyNum(m[1])).filter((v) => v != null);
const percentIn = (t) =>
  [...String(t || "").matchAll(/(\d{1,3}(?:[.,]\d+)?)\s*(?:%|la suta)/gi)]
    .map((m) => Number(m[1].replace(",", ".")))
    .filter((v) => v > 0 && v <= 100);
/* Reducerea, recunoscută după felul în care se scrie. „În loc de zahăr” sau „reducerea zgomotului” nu sunt reduceri. */
const R_CUT = new RegExp(
  [
    "in loc de\\s+\\d",
    "pret(?:ul|uri|urile)? (?:vechi|initial|redus|reduse|special|speciale|promotional|promotionale)",
    "redus(?:a|e)? (?:de la|cu|la)\\s+\\d",
    /* „reducerea timpului de gătit” nu e o ofertă; „reducerea prețului” și „reducerea săptămânii” sunt */
    "\\breducer(?:e|ea|i|ile|ii)\\b(?! (?:activa )?(?:a |al |de )?(?:zgomot|consum|risc|stres|obose|vibrat|pierder|frecar|emisi|greut|durer|ridur|inflam|grasim|temperatur|umidit|timp|factur|poft|febr|miros|praf))(?! (?:a )?(?!pret|sezon|anul|client|produs|comenz)[a-z]+(?:ului|ilor|elor)\\b)",
    "\\b(?:discount|scont|promotie|promotii|promotia(?! (?:19|20)\\d\\d)|black friday|lichidare|soldare)\\b",
    "(?<!\\d\\s?)-\\s?\\d{1,2}\\s?%",
    "\\d{1,2}\\s?% (?:reducere|mai ieftin|discount|off)",
  ].join("|"),
);
/* „sale” și „solduri” înseamnă și altceva („secretele sale”, „lejeră pe șolduri”): le cred doar scrise ca într-un anunț */
const R_SALE =
  /(?<![\p{L}\p{N}])(?<!(?:LE|UL|EA|IA)\s)SALE(?![\p{L}\p{N}])|(?<!\p{L})(?:[Ww]inter|[Ss]ummer|[Mm]id[- ][Ss]eason|[Ff]inal|[Ss]uper|[Bb]ig|[Mm]ega|[Ff]lash|[Cc]learance) [Ss]ale(?!\p{L})/u;
const R_SOLD =
  /(?<!\p{L}|\b(?:pe|la|sub|pe sub|peste) )solduri(?!\p{L})[^.!?\n]*(?:%|\blei\b|\bpre[tțţ]|iarn|var[aă]|sezon|magazin)|(?:%|\blei\b|\bpre[tțţ])[^.!?\n]*(?<!\p{L}|\b(?:pe|la|sub|pe sub|peste) )solduri(?!\p{L})/iu;
const cutIn = (t) =>
  R_CUT.test(foldKeep(t)) || R_SALE.test(String(t ?? "")) || R_SOLD.test(String(t ?? ""));
/* doar procentele reducerii: „100% bumbac” nu e una */
const cutPercents = (t) =>
  [
    ...t.matchAll(
      /(?<!\d\s?)-\s?(\d{1,2}(?:[.,]\d+)?)\s?%|\b(\d{1,2}(?:[.,]\d+)?)\s?% (?:reducere|mai ieftin|discount|off|economie)|\b(?:reducer[a-z]*|discount|scont|redus[ae]?|economisesti|economie|mai ieftin[ae]?)\b[^.\n%]{0,20}?\b(\d{1,2}(?:[.,]\d+)?)\s?%/g,
    ),
  ].map((m) => Number((m[1] || m[2] || m[3]).replace(",", ".")));
const R_MONTHS =
  "ian(?:uarie)?|feb(?:ruarie)?|mart(?:ie)?|apr(?:ilie)?|mai|iun(?:ie)?|iul(?:ie)?|aug(?:ust)?|sept?(?:embrie)?|oct(?:ombrie)?|noi?(?:embrie)?|dec(?:embrie)?";
const R_DATE = new RegExp(
  `\\b\\d{1,2}\\s*(?:-\\s*\\d{1,2}\\s*)?(?:${R_MONTHS})\\b|\\b\\d{1,2}[./]\\d{1,2}(?:[./]\\d{2,4})?\\b|\\bora\\s*\\d{1,2}`,
  "i",
);
/* „1 leu”, „19 lei”, „149 de lei”, „119,90 lei” */
const lei = (v) =>
  v === 1
    ? "1 leu"
    : `${v.toLocaleString("ro-RO", { minimumFractionDigits: v % 1 ? 2 : 0, maximumFractionDigits: 2 })} ${v % 1 ? "" : de(v)}lei`;

/* ---------- cuvintele căutate; textul e fără diacritice ---------- */
const R_PRAISE =
  "premium|superior(?:a|i)?|exceptional(?:a|i|e)?|excelent(?:a|i|e)?|incredibil(?:a|i|e)?|uimitor(?:oare|i)?|minunat(?:a|i|e)?|magic(?:a|i|e)?|superb(?:a|i|e)?|senzational(?:a|i|e)?|revolutionar(?:a|i|e)?|fabulos(?:oasa|i)?|spectaculos(?:oasa|i)?|de vis|de top|de lux|de neratat|de exceptie|inegalabil(?:a|i|e)?|extraordinar(?:a|i|e)?|fantastic(?:a|i|e)?|perfect(?:a|i|e)?|ideal(?:a|i|e)?|de inalta calitate|de cea mai buna calitate|calitate superioara|must have|wow";
const R_PROOF =
  "cel mai (?!des |mult |putin |tarziu |devreme |mic pret)[a-z]+|cea mai [a-z]+|cei mai [a-z]+|cele mai [a-z]+|nr\\.? ?1|numarul 1|numarul unu|lider(?:ul|ii)?|singurul din|unicul|garantat(?:a|e)?|100 ?%|testat(?:a|e)? (?:clinic|dermatologic|in laborator)|dovedit(?:a|e)?|recomandat(?:a|e)? de (?:medici|specialisti|experti|doctori)|certificat(?:a|e)?|ecologic(?:a|e)?|sustenabil(?:a|e)?|prietenos cu mediul|biodegradabil(?:a|e)?|natural(?:a|e)? 100";
/* bolile și necazurile trupului; după ele se recunoaște o promisiune de sănătate: „reduce tensiunea”, nu „reduce zgomotul” */
const R_ILL =
  "boli|boala|durer|infect|racel|raceal|gripa|gripe|gripei|viroz|alergi|acnee|eczem|psoriaz|diabet|glicemi|colesterol|triglicerid|cancer|tumor|reumat|artr|migren|insomn|anxiet|depres|hipertens|gastrit|reflux|balonar|hemoroiz|varic|ciuperc|micoz|constipat|colit|colic|prostat|menopauz|tuse|sinuzit|astm|inflamat|crampe|febr|infarct|osteopor|anemi";
/* organele: „curăță ficatul”, „întărește oasele” */
const R_ORGAN = "ficat|colon|sange|rinichi|plaman|arter|vene|oase|articulat|inim|stomac";
const R_HEALTH = [
  "vindec[a-z]*",
  `(?:trateaz|preveni|previn|combat|calmeaz|amelioreaz)[a-z]* (?:[a-z]+ ){0,3}(?:${R_ILL}|celulit)[a-z]*`,
  "trateaz[a-z]* (?:[a-z]+ ){0,3}(?:tensiun|ridur|arsur|sforait|cader|ficat|inim|stomac|spate|genunch|obosea|stres|orice)[a-z]*",
  `(?:alin|alina|alinam|reduc|reduce|reducem|scad|scade|scadem|regleaza|reglam|elimina|eliminam|opreste|oprim|scapa|scapi|te scapa) (?:[a-z]+ ){0,2}(?:${R_ILL})[a-z]*`,
  "(?:reduce|scade|regleaza|scad|reduc) (?:rapid |usor |natural )?(?:tensiunea(?: arteriala)?|hormonii)(?! (?:electrica|musculara|curelei|arcului|de (?:la|iesire|intrare)|din|pe) )",
  `(?:curata|detoxifica|regenereaza) (?:[a-z]+ ){0,1}(?:${R_ORGAN})[a-z]*`,
  "tratament (?:pentru|impotriva) (?!par|piele|lemn|metal|suprafete|parchet|textile)",
  "elimina (?:toxinele|grasim[a-z]*|celulita|durerea|depresia|anxietatea)",
  "detoxific[a-z]*",
  "slabesti|(?<!nu )(?<!se )slabeste|slabit (?:rapid|usor)|slabire(?:a)? (?:rapida|garantata|usoara|fara efort)",
  `remedi(?:u|ul) (?:natural )?(?:pentru|impotriva) (?:[a-z]+ ){0,1}(?:${R_ILL})[a-z]*`,
  "(?:top(?:este|esc|im)|ard(?:e|em)?) (?:[a-z]+ ){0,1}(?:grasim[a-z]*|kilogram[a-z]*)",
  "fara efecte (?:adverse|secundare)|anti ?cancer|inlocuieste (?:medicamentele|tratamentul)|leac(?:ul)?|miraculos(?:oasa)?|intinereste",
  "(?:opreste|previne) caderea parului|creste parul la loc|(?:creste|intareste|stimuleaza) (?:imunitatea|sistemul imunitar)",
].join("|");
/* Vasele și motorul au și ele grăsime: „topește grăsimea de pe aragaz” nu e despre trup. */
/* Nici „previne bolile la tomate” nu e despre om. */
const R_PLANT =
  /\b(?:tomat|rosii|plant[ae]|pomi|pomilor|vita de vie|cultur|fungicid|legume|gazon|trandafir|muscat)/;
const R_GREASE =
  /\b(?:vase|aragaz|plita|hota|cuptor|gratar|tigai|farfuri|detergent|degresant|motor|jante|blat|faiant|bucatari[ae])/;
/* laude despre mediu; „durabil” și „verde” singure înseamnă de obicei altceva (rezistent, culoarea) */
const R_ECO =
  "eco|ecologic(?:a|e|i)?|sustenabil(?:a|e|i)?|prieten(?:os|oasa|oase|osi) cu (?:mediul|natura|planeta)|bun(?:a|e|i)? pentru (?:mediu|natura|planeta)|protejeaza (?:mediul|natura|planeta)|salve(?:zi|aza) planeta|durabil(?:a|e|i)? pentru mediu|(?:produs|ambalaj|energie|alegere|optiune) verde|biodegradabil(?:a|e|i)?|compostabil(?:a|e|i)?|zero waste|zero deseuri";
const R_CO2 =
  "neutr(?:u|a|e|i) (?:din punct de vedere (?:climatic|al emisiilor)|climatic|co2|in carbon)|carbon neutr(?:u|al|a)|zero emisii|fara emisii|emisii zero|compensam emisiile|emisii compensate";
/* lucrul care se termină: oferta, nu cureaua și nici laptele */
const R_DEAL =
  "(?:oferta|oferte|ofertele|reducerea|reducerile|promotia|promotiile|campania|codul|cuponul|voucherul|pretul)(?: [a-z0-9%]+){0,4}";
const R_WHEN =
  "(?:azi|astazi|maine|curand|in curand|luni|marti|miercuri|joi|vineri|sambata|duminica|la miezul|pe \\d+|in \\d+|\\d+)";
/* o zi sau o oră anume; „până la 12 ani” și „până la 20 de persoane” nu sunt */
const R_UNTIL = `(?:(?:pe|in|la) )?(?:azi|astazi|maine|poimaine|diseara|luni|marti|miercuri|joi|vineri|sambata|duminica|craciun|paste|revelion|sarbatori|miezul noptii|(?:sfarsitul|finalul|inceputul) [a-z]+|data de \\d+|ora \\d+|\\d{1,2} (?:${R_MONTHS})|\\d{1,2}\\.\\d{1,2}|\\d{1,2}(?! ?(?:de )?(?:ani|luni|persoane|oameni|copii|adulti|elevi|studenti|angajati|invitati|participanti|membri|pagini|cuvinte|camere|etaje|kg|kilograme|g|grame|ml|l|litri|m|metri|cm|mm|km|lei|ron|euro|bucati|produse|locuri|nopti|zile|rate|w|v|grade|puncte)))`;
/* programul de lucru nu e grabă: „lucrăm numai azi până la 14” */
const R_OPEN =
  "(?<!(?:deschis[a-z]*|program[a-z]*|livr[a-z]*|lucram|suntem|facem|coacem|gatim|servim|primim) )";
const R_HURRY = [
  `${R_OPEN}(?:doar|numai) (?:azi|astazi|maine)|doar acum(?! (?:ai|am|are|avem|aveti|poti|puteti|stii|vezi|e|este|sunt))|acum (?:ori|sau) niciodata`,
  "(?:doar|numai) (?:in )?(?:weekend(?:ul)?|saptamana asta|aceasta saptamana|luna asta)|doar in perioada",
  "(?<! in )(?:doar|numai) (?:pentru )?\\d+ (?:de )?(?:ore|zile|minute)",
  `(?:doar|numai) pana ${R_UNTIL}|oferta (?:de|pentru) o zi|ultimele (?:\\d+ (?:de )?)?ore|ultima sansa`,
  "ultim(?:a zi|ele zile)(?! (?:de|a|al|ale|din) )|ultim(?:a zi|ele zile) de (?:reducer|ofert|promoti|inscrier|campani|precomand|livrar|vanzar|lichidar)[a-z]*",
  `(?:${R_DEAL}|valabil(?:a)?) pana ${R_UNTIL}|${R_DEAL} valabil[a-z]* (?:doar |numai |inca )?\\d+ (?:de )?(?:ore|zile)|valabil(?:a)? doar (?:${R_WHEN}|pana|pentru \\d+|in weekend|in perioada)`,
  `${R_DEAL} (?:expira|dispare|dispar|se termina|se incheie)|expira ${R_WHEN}`,
  /* „cursul începe pe 5 februarie și se încheie pe 12 martie” e un calendar */
  `(?<! incep[a-z]* (?:[a-z0-9.]+ ){1,6})se (?:termina|incheie) ${R_WHEN}`,
  "pret(?:ul|urile) (?:va creste|vor creste|creste|cresc|urca|revine|revin|se intoarce|se intorc|se scumpeste)(?! (?:cu|in functie|odata) )|revine la pret[a-z]*|(?:de )?maine (?:e|este|va fi|o sa fie) mai scump[a-z]*",
  "(?:mai ai|mai sunt|au mai ramas|mai raman)(?: doar| numai)? \\d+ (?:de )?(?:ore|zile|minute)(?! (?:de (?!reducer|ofert|promoti|pret)|pana la (?:craciun|paste|revelion|sarbatori|vacanta) ))",
  "inscrieri(?:le)? se inchid|se inchid(?:e)? (?:inscrierile|inscrierea|comenzile|rezervarile)",
  "nu mai prinzi (?:oferta|pretul|reducerea)|grabeste te|grabiti va|nu rata (?:oferta|ocazia|sansa|reducerea|reducerile|promotia|pretul)|nu rata(?= $)|profita acum",
  "oferta limitata|timp limitat|perioada limitata|(?:inainte )?sa (?:nu )?fie prea tarziu|cat mai e timp|pana epuizam|contra (?:timp|cronometru)",
].join("|");
/* mulțimea care se uită „chiar acum”: aproape mereu un număr scos de un program */
const R_CROWD =
  "\\d+ (?:de )?(?:persoane|oameni|clienti|vizitatori|utilizatori|cumparatori) (?:se uita|privesc|vad|urmaresc|au in cos|au adaugat)(?: (?:chiar )?acum)?";
/* „în limita stocului disponibil” e formula obișnuită din orice ofertă, nu o presiune */
const R_NOT_STOCK =
  "zile|ore|minute|saptamani|luni|ani|culori|modele|variante|pasi|sortimente|feluri|tipuri|magazine|puncte|moduri|intrebari|etape";
const R_STOCK = [
  "ultimele (?:\\d+ )?(?:bucati|produse|perechi|locuri|piese|bilete|camere)|ultima (?:bucata|pereche|camera)|ultimul (?:loc|bilet)",
  "stoc(?:ul)? (?:e |este )?(?:foarte |aproape )?(?:limitat|redus|mic|epuizat)|aproape epuizat|(?:stocul|stocurile|marimile|bucatile) se epuizeaza|se epuizeaza stocul",
  "(?:locuri|locurile|bucati|bucatile) (?:sunt )?limitate|(?:numar|in numar) limitat(?: de [a-z]+)?|cantitat(?:e|ea|i|ile) (?:e |este |sunt )?limitat(?:a|e)",
  `(?:mai (?:sunt|avem|raman|au ramas)|au (?:mai )?ramas)(?: doar| numai)? \\d+(?!\\d| (?:de )?(?:${R_NOT_STOCK}))`,
  "mai ai(?: doar| numai)? \\d+ (?:de )?(?:locuri|bucati|bilete|camere|perechi|produse|piese)",
  "(?:doar|numai|mai sunt|mai avem|au (?:mai )?ramas)(?: doar| numai)? (?:cateva|putine) (?:bucati|locuri|bilete|camere|perechi|produse|piese)|putine bucati",
  "(?:doar|numai) \\d+ (?:de )?(?:locuri|bucati|bilete|camere|perechi|piese|exemplare)(?: (?:ramase|disponibile|libere))?",
  "(?:editie|serie) limitata",
].join("|");
const R_PERSON =
  "(?:gras|grasa|grasi|grase|grasut[a-z]*|supraponderal[a-z]*|obez[a-z]*|burta|celulita|vergeturi|riduri|ridat[a-z]*|acnee[a-z]*|cosuri(?! (?:de|pentru|cu) )|chel|cheli|chelie|diabet[a-z]*|cancer[a-z]*|depresi[a-z]*|anxietate[a-z]*|anxios[a-z]*|datorii[a-z]*|dator|datoare|faliment[a-z]*|sarac[a-z]*|singur|singura(?! care)|divortat[a-z]*|batran[a-z]*|bolnav[a-z]*|impotent[a-z]*|hemoroizi[a-z]*|insarcinat[a-z]*|somer[a-z]*|alcoolic[a-z]*|dependent[a-z]*|handicap[a-z]*)(?![a-z])";
/* întrebări despre durerile sau bolile celui care citește: „te doare spatele?”, „ai dureri de genunchi?” */
const R_PAIN =
  "te (?:mai |tot )?(?:doare|dor|chinuie|ustura)(?! (?:sa|cand|ca|daca|inima cand)\\b) [a-z]+|(?:ai|aveti|suferi de|suferiti de|scapi de|scapa de|te lupti cu)\\s+(?:mereu |des |deseori |frecvent |inca |si tu )?(?:dureri|migrene|insomni[a-z]*|alergi[a-z]*|reflux|varice|astm|hipertensiune|tensiune mare|reumatism|artroza|artrita|hernie|constipatie|balonare|psoriazis|eczem[a-z]*|colesterol|glicemie)";
const R_ASK = {
  cumpără:
    "comanda(?:ti)?(?: acum| azi| si tu| de pe| pe| la| online| aici)?|cumpara(?:ti)?|adauga in cos|ia(?: |-)?(?:ti|l|o|le)|pune(?: l| o| le)? in cos|da comanda",
  "intră pe site":
    "intra(?:ti)? (?:acum )?(?:aici|pe (?!orice|toat|mana|usa|geam|raft|pat|cap)[a-z0-9]+|in (?:magazin|aplicati|site|pagin|shop)[a-z]*)|vezi (?:ofert|produs|pagin|detali|aici|colecti|culoril|marimil|modelel|pretul|preturil|toate|cum )[a-z]*|(?:vezi|vedeti|alege|alegeti|gasesti)(?: [a-z0-9]+){0,4} pe (?:site|pagina noastra)|click(?: aici| pe)?|da click|acceseaza|afla mai multe?|descopera (?:colectia|oferta|produsul)|link(?:ul)? in bio",
  "scrie sau sună":
    "suna(?:ti)?(?: ne| acum| la)|scrie ne|scrieti ne|trimite (?:mesaj|ne)|lasa (?:ne )?(?:un )?mesaj|programeaza(?:ti)?(?: te| va| o [a-z]+)?|rezerva(?:ti)?|cere (?:o )?oferta",
  "vino în magazin": "vino|veniti (?:la|in|sa)|treci pe la|hai(?:deti)? la",
  "înscrie-te sau descarcă": "inscrie te|inscrieti va|descarca(?:ti)?|instaleaza(?:ti)?",
  "donează, semnează sau votează":
    "doneaza(?:ti)?|redirectioneaza(?:ti)?|sustine(?:ti)? (?:ne|cauza|proiectul|campania)|semneaza(?:ti)?(?: petitia)?|voteaza(?:ti)?(?: ne)?",
  urmărește: "urmareste ne|da follow|follow|aboneaza te|abonati va",
  "distribuie sau comentează":
    "distribui[a-z]*|da share|share|comenteaza|lasa (?:ne )?un comentariu|scrie(?: [a-z0-9]+){0,4} in comentarii|da like|like si|eticheteaza|da mai departe",
};
/* contează doar când nu e altă cerere: „comandă-l și încearcă-l 30 de zile” cere tot un singur lucru */
const R_SOFT = {
  încearcă: "incearca(?:ti)?(?! sa )(?: l| o| le)?(?: gratis| gratuit)?",
  "uită-te": "vizioneaza(?:ti)?|uita te (?:la|pe)(?! (?:ce|cum|cat) )",
};
/* unde se cumpără: „intră pe site și comandă” e o singură cerere, cu locul ei */
const R_WHERE = ["intră pe site", "scrie sau sună", "vino în magazin"];
/* spune unde, fără să ceară: ajunge când nu e nicio cerere pe față */
const R_HINT =
  "te asteptam|va asteptam|ne gasesti|(?:il|o|le) gasesti|(?:il|o|le|ii) iei (?:din|de la)|se ridica (?:din|de la)|bilete(?:le)? (?:de pe|pe|online|la intrare)|la intrare|comenzi (?:la|pe|prin)";
const foldKeep = (s) =>
  String(s || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    /* „−40%” și „–40%” scrise cu minusul adevărat sau cu linie de dialog */
    .replace(/[\u2010-\u2015\u2212]/g, "-");
const rFind = (flat, list) => [
  ...new Set([...flat.matchAll(new RegExp(` (${list})(?= )`, "g"))].map((m) => m[1].trim())),
];
/* textul turtit: litere mici, fără diacritice și fără semne; punctul rămâne doar în numere, ca „certificat.” să se vadă */
const adFlat = (t) =>
  ` ${foldKeep(t)
    .replace(/[^a-z0-9%.]+/g, " ")
    .replace(/\.(?!\d)/g, " ")
    .replace(/\s+/g, " ")
    .trim()} `;

/* cuvintele găsite în textul turtit, arătate cum le-a scris omul, cu diacritice */
function adSaid(text, hit) {
  const t = String(text ?? ""),
    W = [...t.matchAll(/[\p{L}\p{M}\p{N}%]+(?:\.(?=\p{N})[\p{L}\p{M}\p{N}%]+)*/gu)],
    F = W.map((m) => foldKeep(m[0])),
    H = hit.split(/[^a-z0-9%.]+/).filter(Boolean),
    i = H.length ? F.findIndex((_, k) => H.every((h, j) => F[k + j] === h)) : -1;
  if (i < 0) return hit;
  const end = W[i + H.length - 1];
  return t.slice(W[i].index, end.index + end[0].length).replace(/\s+/g, " ");
}

/* ---------- contrastul dintre două culori (WCAG) ---------- */
const lumOf = (hex) => {
  const m = /^#?([0-9a-f]{6})$/i.exec(String(hex || "").trim());
  if (!m) return null;
  const c = [0, 2, 4].map((i) => {
    const v = parseInt(m[1].slice(i, i + 2), 16) / 255;
    return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
};
const contrastOf = (a, b) => {
  const x = lumOf(a),
    y = lumOf(b);
  return x == null || y == null ? null : (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
};

/* La fiecare punct, splitLine se uită înapoi prin tot rândul. O pagină lipită fără rânduri ar bloca telefonul, deci pe cele
   uriașe le tai întâi, la un capăt de propoziție. */
const adRows = (l) =>
  l.length < 2000 ? [l] : l.match(/[^]{1,1500}(?:[.!?…]\s+|$)|[^]{1,1500}/g).map((x) => x.trim());
/* propozițiile unui text de reclamă sau de pagină: rândurile și semnele de final */
const adSents = (t) =>
  String(t || "")
    .replace(/\r\n?/g, "\n")
    .split("\n")
    .flatMap((l) => (l.trim() ? adRows(l.trim()).flatMap(splitLine) : []))
    .map((s) => s.trim())
    .filter((s) => /[\p{L}\p{N}]/u.test(s));

/* o adresă: „str. Lungă 5”, „Aleea Florilor 2”, „satul Vale”; „ești sătul” și „o problemă comună” nu sunt, de aceea numele
   de după se cere cu literă mare */
const adWhere = (t) =>
  /(?<!\p{L})(?:[Ss]tr|STR|[Bb]d|BD|[Bb]-?dul|[Bb]ld|[Bb]lvd|[SsȘșŞş]os|[Ss]pl|[Aa]l|[Jj]ud|[Cc]om)\.\s*[\p{L}\d]|(?<!\p{L})(?:[Ss]trada|STRADA|[Bb]ulevardul|[Cc]alea|[Aa]leea|[Pp]ia[tțţ]a|[Ss]plaiul|[SsȘșŞş]oseaua|[Dd]rumul|[Ss]atul|[Cc]omuna|[Oo]ra[sșş]ul|[Mm]unicipiul|[Jj]ude[tțţ]ul|[Ss]at)\s+(?:\p{Lu}|\d)|(?<!\p{L})(?:[Ss]tr|[Bb]-?dul|[Ii]ntrarea)\s+\p{Lu}[\p{L} .-]{2,40}\d|\p{Lu}[\p{L}-]{2,},?\s+nr\.?\s*(?!1\b)\d|\p{Lu}[\p{L}-]+,\s*\p{Lu}[\p{L}-]{3,}(?: \p{Lu}[\p{L}-]+)?\s+\d{1,3}(?!\d|[.,]\d|\s*(?:lei|ron|de|zile|ore|%|\p{Ll}))/u.test(
    String(t ?? ""),
  );

/* o: {kind, what, head, text, price:{now,old,min30,ship,end}, confirm:{…}, proof, platforms:[…]}
   look: ce a citit Claude din imagini: [{i, t, h, fg, bg, main}] (i = a câta imagine; h = înălțimea literei mici, în %
   din lățimea imaginii). Două feluri de reguli nu sunt nici trecute, nici picate: un: true, când nu s-a putut verifica, și
   asks: căsuța, când răspunsul îl știe doar omul și n-a confirmat încă. */
function checkAd(o, look) {
  const kind = o.kind,
    applies = R_FOR(kind),
    C = isObj(o.confirm) ? o.confirm : {},
    P = isObj(o.price) ? o.price : {},
    price = Object.fromEntries(["now", "old", "min30", "ship"].map((k) => [k, moneyNum(P[k])]));
  const onImage = Array.isArray(look)
    ? look.filter((x) => isObj(x) && String(x.t || "").trim())
    : [];
  const own = [o.head, o.text].filter((x) => String(x || "").trim()).join("\n");
  const full = [own, onImage.map((x) => x.t).join("\n")].filter(Boolean).join("\n");
  const S = adSents(own),
    W = S.map((s) => words(s).length),
    total = W.reduce((a, b) => a + b, 0);
  const flat = adFlat(full);
  const fold = foldKeep(full);
  const res = [];
  const rule = (id, ok, detail, x) => {
    if (applies.includes(id)) res.push(rRule(id, ok, detail, x));
  };
  const na = (id, why) => rule(id, true, "nu se aplică: " + why, { na: true });
  /* ce știe doar omul: nici trecut, nici picat, până nu bifează (key = căsuța din R_CONFIRM) */
  const ask = (id, key, detail) => rule(id, false, detail, { asks: key, stop: false });
  const unread = (id, why) => rule(id, false, why, { un: true, stop: false });
  const q = (list) => list.map((x) => `„${adSaid(full, x)}”`).join(", ");
  const money = moneyIn(fold),
    pcts = percentIn(fold);

  /* textul de pe imagine, măsurat pe ce a citit Claude */
  if (applies.includes("r3") && Array.isArray(look)) {
    if (!onImage.length)
      for (const k of ["r3", "r4", "r5"]) na(k, "imaginea nu are text pus peste ea");
    else {
      const pics = [...new Set(onImage.map((x) => x.i || 1))],
        inPic = (list, i) => list.filter((x) => (x.i || 1) === i),
        which = (i) => (pics.length > 1 ? `imaginea ${i}: ` : "");
      const H = onImage.filter((x) => fnum(x.h) > 0),
        small = H.filter((x) => fnum(x.h) < 2.2),
        /* fiecare imagine are mesajul ei principal; îl judec pe cel mai mic dintre ele */
        mainT = pics
          .map(
            (i) =>
              inPic(
                H.filter((x) => x.main),
                i,
              ).sort((a, b) => fnum(b.h) - fnum(a.h))[0],
          )
          .filter(Boolean)
          .sort((a, b) => fnum(a.h) - fnum(b.h))[0];
      if (!H.length) unread("r3", "Claude n-a putut măsura literele");
      else
        rule(
          "r3",
          !small.length && (!mainT || fnum(mainT.h) >= 3.5),
          small.length
            ? `prea mic: ${q(small.slice(0, 3).map((x) => cut(x.t, 40)))} (litera are ${small
                .map((x) => n2(fnum(x.h)) + "%")
                .slice(0, 3)
                .join(
                  ", ",
                )} din lățime; trebuie cel puțin 2,2%, adică 24 de pixeli la o imagine de 1080)`
            : mainT && fnum(mainT.h) < 3.5
              ? `mesajul principal are litera de ${n2(fnum(mainT.h))}% din lățime; ținta e 3,5–5%`
              : `cel mai mic text are litera de ${n2(Math.min(...H.map((x) => fnum(x.h))))}% din lățime`,
          { approx: true },
        );
      const K = onImage
        .map((x) => ({ t: x.t, c: contrastOf(x.fg, x.bg), need: fnum(x.h) >= 6 ? 3 : 4.5 }))
        .filter((x) => x.c != null);
      const weak = K.filter((x) => x.c < x.need);
      if (!K.length) unread("r4", "Claude n-a putut citi culorile");
      else
        rule(
          "r4",
          !weak.length,
          weak.length
            ? `contrast slab la ${weak
                .slice(0, 3)
                .map((x) => `„${cut(x.t, 40)}” (${n2(x.c)} la 1, trebuie ${n2(x.need)})`)
                .join(", ")}`
            : `cel mai slab contrast: ${n2(Math.min(...K.map((x) => x.c)))} la 1`,
          { approx: true },
        );
      const [w, at] = pics
        .map((i) => [
          words(
            inPic(onImage, i)
              .map((x) => x.t)
              .join(" "),
          ).length,
          i,
        ])
        .sort((a, b) => b[0] - a[0])[0];
      rule(
        "r5",
        w <= 12,
        `${which(at)}${w === 1 ? "un cuvânt" : `${w} ${de(w)}cuvinte`} pe imagine${w > 12 ? "; păstrează ideea principală și mută restul în text" : ""}`,
      );
    }
  }

  /* vorbele */
  const praise = [...flat.matchAll(new RegExp(` (${R_PRAISE})(?= )`, "g"))].map((m) => m[1]);
  const max = Math.max(1, Math.floor((words(full).length / 100) * 2));
  rule(
    "r12",
    praise.length <= max,
    praise.length
      ? `${praise.length} ${praise.length === 1 ? "laudă" : "laude"}: ${q([...new Set(praise)].slice(0, 6))}`
      : "nicio laudă goală",
  );
  const wanted = (lists) =>
      Object.entries(lists)
        .map(([k, list]) => [k, rFind(flat, list)])
        .filter(([, f]) => f.length),
    hard = wanted(R_ASK),
    found = hard.length ? hard : wanted(R_SOFT).slice(0, 1),
    place = found.find(([k]) => R_WHERE.includes(k)),
    asks = place ? found.filter(([k]) => k !== "cumpără") : found,
    hint = rFind(flat, R_HINT);
  rule(
    "r13",
    asks.length === 1 || (!asks.length && hint.length > 0),
    asks.length > 1
      ? `ceri ${asks.length} lucruri diferite: ${asks.map(([k, f]) => `${k} (${q(f.slice(0, 1))})`).join(", ")}`
      : asks.length
        ? `ceri un singur lucru: ${asks.length < found.length ? `cumpără (${asks[0][0]})` : asks[0][0]}`
        : hint.length
          ? `spui unde: ${q(hint.slice(0, 1))}`
          : "nu ceri nimic: spune ce face omul acum și unde",
  );
  if (total < 8) na("r14", "textul e prea scurt");
  else {
    const avg = total / S.length,
      long = S.filter((s, i) => W[i] > 30);
    rule(
      "r14",
      avg <= 16 && !long.length,
      long.length
        ? `${long.length} ${de(long.length)}${long.length === 1 ? "propoziție" : "propoziții"} peste 30 de cuvinte, de exemplu „${cut(long[0], 90)}”`
        : `în medie ${n2(avg)} cuvinte pe propoziție`,
    );
  }

  /* descrierea unui produs: lungime și fapte */
  if (applies.includes("r18")) {
    const facts = [
      /\d+([.,]\d+)?\s*(mm|cm|m|kg|g|grame|ml|l|litri|w|v|mah|ore|zile|bucati|inch|gb|tb)(?![a-z])/,
      /(bumbac|piele|lana|lemn|otel|inox|aluminiu|plastic|sticla|ceramica|silicon|poliester|in|matase|hartie|cauciuc|ingrediente|compozitie|material)/,
      /(folosesti|se foloseste|potrivit pentru|pentru cei|pentru cine|ideal pentru|merge la|util la)/,
      /(contine|pachetul|in cutie|primesti|include|set de)/,
      /(se spala|se curata|intretinere|se pastreaza|se monteaza)/,
      /(garantie|\bani\b garantie|fabricat in|produs in|facut in)/,
    ].filter((r) => r.test(fold)).length;
    rule(
      "r18",
      total >= 50 && facts >= 4,
      `${total} ${de(total)}cuvinte și ${facts} ${facts === 1 ? "fel" : "feluri"} de fapte din 6 (mărimi, material, la ce folosește, ce primești, întreținere, garanție)`,
    );
  }

  /* prețul */
  const hidden = rFind(
    flat,
    "pret(?:ul)? (?:in|pe|prin) (?:privat|pv|mesaj|dm|inbox)|detalii (?:si pret(?:ul)? )?in (?:privat|dm|mesaj|inbox)|pret(?:ul)? la cerere|cere pretul|scrie ne pentru pret",
  );
  const shipTalk =
    /(livr(?:are|ari|am|ez|eaza|at)|transport|curier|ridic(?:are|i|ati)\b|\bse ridica (?:din|de la|personal)|\b(?:il|o|le|ii) iei (?:din|de la)|predare personala|colet|easybox|locker)/.test(
      fold,
    );
  const about = foldKeep([o.what, full].join(" "));
  /* la servicii, cursuri, cazare, aplicații, donații și la ce se ia din magazin nu e nimic de livrat */
  const service =
    /(curs(?:ul|uri)?\b|sedint|programar|programeaza|program de|consultat|consultant|servici|service|repar|schimbam|cazare|camera|camere|pe noapte|bilet|inchiri|chiri[ea]|apartament|manoper|abonament|antrenament|spectacol|atelier de|rezerv|salon|in magazin|la magazin|te asteptam|ne gasesti|doneaz|donati|petiti|aplicati[ae]\b|software|hosting|gazduire|gradinit|asigurar|instalator|electrician|deplasare|tuns|coafat|manichiur|masaj|frizer|deschis[aie]?\b|\bprogram:|\be-?book|\bpdf\b|descarc)/.test(
      about,
    );
  const shipFree =
    /(livrare|transport)[a-z ]{0,14}(gratuit|gratis|inclus)|(gratuit|inclus)[a-z ]{0,10}(livrare|transport)/.test(
      fold,
    );
  const monthly = /(\d[\d.,]*)\s*(?:de\s+)?(?:lei|ron|€|euro|eur)\s*(?:\/|pe)\s*luna/.test(fold);
  /* cât costă livrarea: o sumă în lei lângă ea; „livrare în 3 zile” nu e un preț */
  const shipCost =
    /(?:livr[a-z]*|transport[a-z]*|curier[a-z]*|easybox|locker)[^.\n]{0,40}?(?:\n[^.\n\d]{0,12})?\d[\d.,]*\s*(?:de\s+)?(?:lei|ron|€|euro|eur)(?![a-z])|\+\s*\d[\d.,]*\s*(?:lei|ron)\s*(?:pentru |la )?(?:livr|transport|curier)|\d[\d.,]*\s*(?:de\s+)?(?:lei|ron) (?:pentru|la) (?:livr|transport|curier)/.test(
      fold,
    );
  if (hidden.length) rule("r19", false, `${q(hidden)}: prețul se scrie, nu se cere în privat`);
  else if (kind === "pagina-produs") {
    const has = money.length > 0,
      ship = shipFree || shipCost;
    rule(
      "r19",
      has && ship,
      !has
        ? "nu găsesc niciun preț în lei: scrie-l întreg, cu taxe"
        : ship
          ? "prețul și livrarea sunt scrise"
          : "scrie cât costă livrarea, lângă preț",
    );
  } else if (!money.length) na("r19", "nu apare niciun preț");
  else if (kind === "pagina-acasa" || shipTalk || service || monthly || price.ship != null)
    rule("r19", true, `prețul e scris${shipTalk ? ", iar livrarea e pomenită" : ""}`);
  /* într-o reclamă scurtă livrarea poate sta pe pagină: e un sfat, nu o oprire */
  else
    rule(
      "r19",
      false,
      "ai scris prețul; spune și cât costă livrarea. Dacă nu trimiți nimic, scrie unde se ia produsul",
      { stop: false },
    );

  const cutTalk = cutIn(full);
  if (price.old == null) {
    const N = "(\\d[\\d.,]*)\\s*(?:de\\s+)?(?:lei|ron)?",
      m =
        new RegExp(`${N}\\s+(?:in loc de|fata de)\\s+${N}`).exec(fold) ||
        new RegExp(`(?:redus )?de la\\s+${N}\\s+la\\s+${N}`).exec(cutTalk ? fold : "");
    if (m) {
      const [x, y] = [moneyNum(m[1]), moneyNum(m[2])];
      price.old = Math.max(x, y);
      price.now ??= Math.min(x, y);
    }
  }
  /* pe o pagină copiată, linia de pe prețul vechi se pierde: rămân două prețuri lipite, primul mai mare */
  if (price.old == null && kind === "pagina-produs") {
    const m =
      /(\d[\d.,]*)\s*(?:lei|ron)\s{1,3}(\d[\d.,]*)\s*(?:lei|ron)(?![^\n]{0,14}(?:livr|transport|curier)|\s*\/)/.exec(
        fold,
      );
    const [x, y] = m ? [moneyNum(m[1]), moneyNum(m[2])] : [];
    if (x > y && y >= x / 10) {
      price.old = x;
      price.now ??= y;
    }
  }
  if (price.old == null && !cutTalk) {
    na("r20", "nu apare nicio reducere");
    na("r21", "nu apare nicio reducere");
  } else {
    if (price.old == null)
      rule(
        "r20",
        false,
        "spui că e reducere; scrie în formular prețul tăiat și cel mai mic preț din ultimele 30 de zile dinaintea ei. Dacă nu-l știi, scoate reducerea",
        { stop: false },
      );
    else if (price.min30 == null && !C.pret)
      ask(
        "r20",
        "pret",
        `compari cu ${lei(price.old)}: confirmă în formular că acesta e cel mai mic preț din ultimele 30 de zile dinaintea reducerii`,
      );
    else if (price.min30 != null && price.old > price.min30 + 0.004)
      rule(
        "r20",
        false,
        `poți tăia cel mult ${lei(price.min30)}, nu ${lei(price.old)}: atât a fost cel mai mic preț din ultimele 30 de zile`,
      );
    else if (price.now != null && price.now >= price.old)
      rule(
        "r20",
        false,
        `prețul de acum (${lei(price.now)}) nu e mai mic decât cel tăiat (${lei(price.old)}): scoate prețul tăiat`,
      );
    else
      rule(
        "r20",
        true,
        `${lei(price.old)} tăiat, față de ${price.min30 == null ? "prețul confirmat de tine" : lei(price.min30) + ", cel mai mic din 30 de zile"}`,
      );
    const base =
      price.min30 != null && price.old != null ? Math.min(price.min30, price.old) : price.old;
    const real = base && price.now != null ? (1 - price.now / base) * 100 : null;
    const cuts = cutPercents(fold),
      said = cuts.length ? Math.max(...cuts) : null;
    if (said != null && real != null && said > real + 0.5)
      rule(
        "r21",
        false,
        real >= 1
          ? `scrii −${n2(said)}%, dar reducerea adevărată e ${n2(Math.round(real * 10) / 10)}%: scrie cel mult −${Math.floor(real)}%`
          : `scrii −${n2(said)}%, dar prețul nu e mai mic decât cel dinainte: scoate procentul`,
        { stop: true },
      );
    else if (/pana la\s*-?\s*\d{1,2}\s?%/.test(fold))
      rule(
        "r21",
        false,
        "„până la” ascunde cât de puține produse au reducerea mare; scrie câte sau reducerea celor mai multe",
      );
    else if (said != null && !money.length && price.now == null)
      rule("r21", false, "procentul singur nu ajunge: scrie și prețul final");
    else
      rule(
        "r21",
        true,
        real != null
          ? `economie de ${lei(Math.round((base - price.now) * 100) / 100)}, adică ${n2(Math.round(real * 10) / 10)}%`
          : "prețul final e scris",
      );
  }

  /* „brunch doar în weekend” e un program; „reduceri doar în weekend” grăbește: contează ce mai scrie în propoziție */
  const near = [...S, ...onImage.map((x) => String(x.t))].map(adFlat);
  const hurry = rFind(flat, R_HURRY).filter(
      (x) =>
        !/^(?:doar|numai) (?:in )?(?:weekend|saptamana|aceasta|luna|perioada)/.test(x) ||
        near.some(
          (s) =>
            s.includes(` ${x} `) && /ofert|reduc|promot|pret|discount|gratis|gratuit|%/.test(s),
        ),
    ),
    crowd = rFind(flat, R_CROWD);
  if (crowd.length)
    rule(
      "r22",
      false,
      `${q(crowd.slice(0, 2))}: scoate-l, dacă nu sunt oameni adevărați, numărați chiar acum`,
    );
  else if (!hurry.length) na("r22", "nu grăbești pe nimeni");
  else {
    const dated = R_DATE.test(fold) || String(P.end || "").trim(),
      said = q(hurry.slice(0, 3));
    if (!dated)
      rule(
        "r22",
        false,
        `${said}: scrie ziua și ora la care se termină, dacă chiar se termină atunci. Altfel, scoate graba`,
      );
    else if (!C.termen)
      ask(
        "r22",
        "termen",
        `${said}: confirmă în formular că oferta chiar se termină atunci. Altfel, scoate graba`,
      );
    else rule("r22", true, `${said}: are dată și ai confirmat că e adevărat`);
  }
  const stock = rFind(flat, R_STOCK);
  if (!stock.length) na("r23", "nu vorbești de stoc");
  else {
    const counted =
        stock.some((s) => /\d/.test(s)) ||
        /(serie|editie) (?:limitata )?(?:de|la) \d+|(?:locuri|cantitate|numar) (?:sunt )?limitat[ae]?[^.\n]{0,25}\d/.test(
          fold,
        ),
      said = q(stock.slice(0, 3));
    if (!counted)
      rule("r23", false, `${said}: scrie câte bucăți sunt cu adevărat. Altfel, scoate propoziția`);
    else if (!C.stoc)
      ask(
        "r23",
        "stoc",
        `${said}: confirmă în formular că numărul e cel din stocul de azi. Altfel, scoate-l`,
      );
    else rule("r23", true, `${said}: ai scris numărul și l-ai confirmat`);
  }
  const renews = /(abonament(?! la newsletter)|reinnoi[a-z]* automat|se reinnoieste)/.test(fold);
  /* Un preț pe lună e o rată doar când plătești așa un lucru care rămâne al tău. La un program, o grădiniță sau o chirie
     e prețul serviciului. */
  const goods =
      /\b(?:e|este|ramane) (?:al|a) (?:tau|ta)\b|\b(?:il|o|le) (?:iei|duci) acasa|(?<!\b(?:din|pe|cu|prin|la) )\b(?:telefon|televizor|laptop|tableta|frigider|aragaz|masina|motocicleta|trotineta|bicicleta|canapea|mobil[ae]\b|saltea|aspirator|centrala|boiler)/.test(
        about,
      ),
    rate =
      /\b\d{1,2} (?:de )?rate\b|\brate (?:fara|egale|lunare|fixe)|(?<!nu )\brata\b|platesti in \d|\bavans\b|\bcredit\b|\bdobanda\b/.test(
        fold,
      ) ||
      (monthly && !service && (goods || (!renews && /\b\d{1,2} (?:de )?luni\b/.test(fold))));
  if (!rate) na("r25", "nu apar rate");
  else {
    const n = /\b(\d{1,2})\s*(?:de\s+)?(?:rate|luni|plati)/.test(fold),
      sum =
        /(total|in total|pret(?:ul)? (?:intreg|total)|suma totala)/.test(fold) || money.length > 1,
      cost = /(dobanda|dae|comision|cost(?:ul)? credit)/.test(fold);
    rule(
      "r25",
      n && sum && cost,
      [
        n ? "" : "numărul de rate",
        sum ? "" : "suma întreagă",
        cost ? "" : "dobânda sau costul creditului",
      ].filter(Boolean).length
        ? `scrie lângă rată: ${[n ? "" : "numărul de rate", sum ? "" : "suma întreagă", cost ? "" : "dobânda sau costul creditului"].filter(Boolean).join(", ")}`
        : "rata, numărul de rate, suma și costul sunt scrise",
    );
  }
  const /* la un preț pe lună, felul în care oprești e un sfat bun, nu o oprire; chiria și grădinița au contractul lor */
    likely =
      monthly &&
      !rate &&
      !/(chiri|apartament|garsonier|camer[ae]|gradinit|cresa|scoala|salari|castig)/.test(about);
  if (!renews && !likely) na("r26", "nu e abonament");
  else {
    const stopT =
        /(anulez|anulezi|anulare|oprest|opresti|oprit|renunti|renunta|dezabone|fara (?:obligatii|contract))/.test(
          fold,
        ),
      often = /(lunar|pe luna|\/ ?luna|anual|pe an|\/ ?an|saptamanal|pe saptamana)/.test(fold);
    rule(
      "r26",
      stopT && often && money.length > 0,
      [
        money.length ? "" : "cât costă",
        often ? "" : "cât de des se plătește",
        stopT ? "" : "cum se oprește",
      ]
        .filter(Boolean)
        .join(", ")
        ? `scrie lângă preț: ${[money.length ? "" : "cât costă", often ? "" : "cât de des se plătește", stopT ? "" : "cum se oprește"].filter(Boolean).join(", ")}`
        : "suma, ritmul și oprirea sunt scrise",
      renews ? {} : { stop: false },
    );
  }

  /* cinstea */
  const health = rFind(flat, R_HEALTH).filter(
    (x) => !(/grasim/.test(x) && R_GREASE.test(about)) && !(/ boli/.test(x) && R_PLANT.test(about)),
  );
  const kilos =
    /(\d+)\s*(?:de\s+)?(?:kg|kilograme)[^.\n]{0,30}\b(?:in|intr-o|pe)\b[^.\n]{0,12}(?:zi|zile|saptaman|luna|luni)/.test(
      fold,
    ) && /(slab|pierz|dai jos|scap)/.test(fold);
  rule(
    "r28",
    !health.length && !kilos,
    health.length || kilos
      ? `${q([...health, ...(kilos ? ["kilograme într-un termen"] : [])].slice(0, 4))}: nu e voie la mâncare, suplimente și cosmetice, iar la orice alt produs e interzis dacă nu e adevărat și dovedit; scrie ce este produsul și din ce e făcut`
      : "n-am găsit nicio promisiune de vindecare",
  );
  /* stelele unui hotel nu sunt o notă de la clienți */
  const starless = fold.replace(/(?:hotel|pensiun|vila|cabana|cazare)[a-z ]{0,20}\d\s*stele/g, "");
  /* o notă: „4,8 din 5”, „★ 4,8”, „nota 4,9”, „5 stele”, „★★★★★”; „2 din 5 culori” și o stea pusă ca punct, nu */
  const grade =
    /(?<![\d.,/])(?:[1-5][.,]\d{1,2}|5)\s*(?:(?:\/|din)\s*5\b|(?:de\s+)?stele)|[★⭐]\s*(?:[★⭐]|[1-5][.,]\d)|\bnota (?:medie )?(?:de )?[1-5][.,]\d/.test(
      starless,
    );
  const revs =
    grade ||
    /recenzi|clienti (?:multumiti|fericiti)|cumparatori multumiti|clientii (?:nostri )?(?:spun|ne spun|scriu)/.test(
      fold,
    );
  if (!revs) na("r29", "nu apar recenzii");
  else {
    const how =
      /(verificat|cumparator verificat|achizitie verificata|cum verificam|doar clientii care au cumparat)/.test(
        fold,
      );
    const page = R_PAGES.includes(kind);
    if (page && !how)
      rule(
        "r29",
        false,
        "scrie pe pagină dacă și cum verifici că recenziile vin de la cumpărători",
      );
    else if (!C.recenzii)
      ask(
        "r29",
        "recenzii",
        "confirmă în formular că recenziile sunt de la clienți adevărați. Altfel, scoate-le",
      );
    else rule("r29", true, "ai confirmat că sunt adevărate");
  }
  const votes =
    /\d[\d.]*\s*(?:de\s+)?(?:recenzi|parer|evaluar|review|voturi|note\b|clienti|cumparatori|comenzi)/.test(
      fold,
    );
  if (!grade) na("r46", "nu apare nicio notă");
  else
    rule(
      "r46",
      votes,
      votes ? "nota are lângă ea numărul de recenzii" : "scrie și din câte recenzii vine nota",
    );
  const person = [
    ...fold.matchAll(
      new RegExp(
        `\\b(?:(?:esti|sunteti|te simti|suferi de|ai|aveti|te lupti cu|scapa de|ti-e rusine cu)\\s+(?:prea |mereu |cumva |si tu |inca )?${R_PERSON}|${R_PAIN})`,
        "g",
      ),
    ),
  ].map((m) => m[0]);
  rule(
    "r32",
    !person.length,
    person.length
      ? `${q([...new Set(person)].slice(0, 3))}: vorbește despre produs, nu despre necazul sau trupul celui care citește`
      : "nu presupui nimic despre cel care vede reclama",
  );
  const react = rFind(
      flat,
      "da(?:ti)? (?:un )?like|like(?:uri)?|distribui[a-z]*|da(?:ti)? share|share|eticheteaz[a-z]*|etichetati|repost[a-z]*|(?:scrie|lasa|comenteaza|raspunde)(?: [a-z0-9]+){0,4} (?:in|la) comentarii|comenteaza cu [a-z]+|comenteaza(?! (?:cu|in|la|daca|ce|cum|care|sincer|liber|mai|jos|sub|si) )(?: [a-z0-9]+){1,2}?|lasa (?:ne )?(?:un )?comentariu(?: cu [a-z0-9]+)?|scrie (?!ne |mi |ni |un |o |aici |pe |la |in |numele |adresa )[a-z0-9]{1,12}(?= (?:daca|si iti|si ti|ca sa|pentru) )",
    ),
    trade = rFind(
      flat,
      "ca sa (?:castigi|primesti|participi|afli|intri)|castig[a-z]*|premiu(?!m)[a-z]*|premii[a-z]*|concurs[a-z]*|giveaway|tombola|extragem|tragere la sorti|si (?:primesti|afli)|si (?:iti|ti) (?:trimit|trimitem|dau|dam|spun|spunem|scriu|scriem|raspund|raspundem|arat|aratam)|iti (?:trimit|trimitem|spun|spunem) (?:link|pret|detalii)[a-z]*|pentru (?:pret|link|detalii|oferta|reducere)",
    ),
    /* „specialistul comentează rezultatele” nu cere nimic: cuvântul cerut se scrie de obicei cu majuscule */
    loud = (x) => /\p{Lu}{2}/u.test(adSaid(full, x)),
    word = react.filter(
      (x) => /comentari|comenteaza cu/.test(x) || (/^(?:comenteaza|scrie) /.test(x) && loud(x)),
    );
  if (!react.length) na("r45", "nu ceri reacții la schimb");
  else if (trade.length)
    rule(
      "r45",
      false,
      `${q(react.slice(0, 3))} la schimb (${q(trade.slice(0, 2))}): scrie prețul și linkul direct; la un concurs nu cere distribuiri sau etichetări`,
    );
  else if (word.length)
    rule(
      "r45",
      false,
      `${q(word.slice(0, 2))}: pune informația în postare sau întreabă ceva la care omul chiar are ce răspunde`,
      { stop: false },
    );
  else rule("r45", true, "ceri o reacție, dar nu promiți nimic pentru ea");
  /* „eco” trece doar cu un fapt în aceeași propoziție: un procent, un sistem de certificare cunoscut */
  const flatOf = (t) => ` ${foldKeep(t).replace(/[^a-z0-9%]+/g, " ")} `;
  const co2 = rFind(flat, R_CO2);
  const vague = [...S, ...onImage.map((x) => String(x.t))].flatMap((t) => {
    const f = flatOf(t);
    const fact =
      /\d{1,3} ?%|\d+ (?:de )?(?:g|kg|grame|litri)\b|certificat|eticheta ecologica|ecolabel|\bfsc\b|\bpefc\b|\bgots\b|oeko tex|ro eco \d+/.test(
        f,
      );
    return fact ? [] : rFind(f, R_ECO);
  });
  if (!co2.length && !vague.length && !rFind(flat, R_ECO).length)
    na("r40", "nu apar laude despre mediu");
  else
    rule(
      "r40",
      !co2.length && !vague.length,
      co2.length
        ? `${q(co2)}: nu e voie dacă se bazează pe compensare; scrie ce ai redus tu, cu cifra și sursa`
        : vague.length
          ? `${q([...new Set(vague)].slice(0, 4))}: scrie în aceeași propoziție ce anume, cât și cine a certificat, de exemplu „cutia e din carton 100% reciclat”`
          : "lauda despre mediu are un fapt lângă ea; păstrează dovada",
    );
  if (applies.includes("r42")) {
    /* numele de produse scrise dinadins cu majuscule nu se numără; nici codurile cu cifre */
    const known = new Set((String(o.what || "").match(/\p{Lu}{4,}/gu) || []).map(foldKeep));
    const caps = [
      ...new Set(
        (own.match(/(?<![\p{L}\p{N}])\p{Lu}{4,}(?![\p{L}\p{N}])/gu) || []).filter(
          (w) => !known.has(foldKeep(w)),
        ),
      ),
    ];
    const marks = [...new Set(own.match(/[!?]{2,}/g) || [])],
      odd = [
        ...new Set(
          own.match(
            /(?:\p{L}\.){4,}|(?<![\p{L}\p{N}])(?:\p{L}{1,4}[@$€0]\p{L}{2,}|0\p{L}{3,})(?![\p{L}\p{N}-]*\.\p{L})/gu,
          ) || [],
        ),
      ];
    const bad = [...(caps.length > 1 ? caps.slice(0, 4) : []), ...marks.slice(0, 2), ...odd];
    rule(
      "r42",
      !bad.length,
      bad.length ? `scrie normal: ${q(bad)}` : "fără majuscule sau semne puse ca să strige",
    );
  }
  for (const [id, key, yes, no] of [
    [
      "r34",
      "eticheta",
      "ai confirmat eticheta",
      "confirmă în formular că pui eticheta de reclamă a platformei și că scrii unde ai folosit AI",
    ],
    [
      "r38",
      "oameni",
      "ai confirmat acordul și licențele",
      "confirmă în formular că ai acordul oamenilor care apar și licență pentru muzică și pozele străine",
    ],
    [
      "r39",
      "pagina",
      "ai confirmat că pagina arată același lucru",
      "confirmă în formular că reclama duce la pagina cu același produs, preț și aceeași reducere, în stoc",
    ],
  ])
    C[key] ? rule(id, true, yes) : ask(id, key, no);

  /* pagina */
  /* „CUI RO123” e codul firmei, „nu știi cui să dai” nu; „nr. 1 în cadouri” nu e o adresă, „Bobâlna nr. 57” e */
  const firm =
      /(?<!\p{L})(?:S\.?R\.?L|S\.A|SA(?!\s+\p{Lu}{2})|P\.?F\.?A|[IÎ]\.\s?[IF])(?!\p{L})/u.test(
        full,
      ) ||
      /\b(?:c\.?u\.?i|c\.?i\.?f|cod(?:ul)? (?:fiscal|unic))\b[\s.:]*(?:nr\.?\s*)?(?:ro\s?)?\d{2,}|\bro ?\d{5,}|\bj ?\d{2}\/\d+|\b(?:asociatia|fundatia) [a-z]|persoana fizica autorizata|intreprindere individuala|cabinet (?:medical|individual|stomatologic|de avocat)/.test(
        fold,
      ),
    phone = /(?<!\d)(?:\+?40|0040|0)[\s./-]?[237](?:[\s./-]?\d){8}(?!\d)/.test(full),
    mail = /(?<![\w.+-])[\w.+-]{1,64}@[\w-]{1,63}\.[a-z]{2,}/i.test(full),
    addr = adWhere(full),
    /* dacă nu s-a lipit și subsolul, lipsa nu înseamnă nimic */
    footer =
      firm ||
      mail ||
      phone ||
      /(termeni si conditii|confidentialitate|cookie|anpc|©|copyright|toate drepturile)/.test(fold);
  const missing = [
    firm ? "" : "numele firmei și codul ei",
    addr ? "" : "adresa",
    phone ? "" : "telefonul",
    mail ? "" : "emailul",
  ].filter(Boolean);
  if (!footer)
    ask("r35", "subsol", "nu văd subsolul paginii; lipește și textul de acolo, ca să pot verifica");
  else
    rule(
      "r35",
      !missing.length,
      missing.length
        ? `în textul lipit lipsește: ${missing.join(", ")}. Pune-le pe pagină`
        : "firma, adresa, telefonul și emailul sunt scrise",
    );
  if (applies.includes("r36")) {
    /* un număr de zile sau de ore lângă livrare; „livrare 15 lei” spune cât costă, nu când ajunge */
    const when = [
        ...fold.matchAll(
          /(?:livr|ajunge|primesti|curier|expedi|trimitem)(?:(?!retur|garant)[^.\n]){0,60}(?:\n(?!retur|garant)[^.\n]{0,25})?/g,
        ),
      ].some(([part]) =>
        /\d{1,3}\s*(?:de\s+)?(?:zile|zi\b|ore|ora\b|h\b)|\b(?:maine|poimaine|a doua zi|in aceeasi zi|pe loc)\b/.test(
          part,
        ),
      ),
      back = /(retur|returnez|returnar|retragere|dai inapoi|trimiti inapoi)/.test(fold),
      days = /\b(14|15|20|28|30|45|60|90|100|365)\s*(?:de\s+)?zile/.test(fold);
    const gap = [
      shipTalk ? "" : "livrarea",
      shipTalk && !when ? "în câte zile ajunge" : "",
      back ? "" : "returul",
      back && !days ? "în câte zile se poate returna" : "",
    ].filter(Boolean);
    rule(
      "r36",
      !gap.length,
      gap.length
        ? `scrie lângă preț: ${gap.join(", ")}`
        : "livrarea și returul sunt scrise, cu zile",
    );
  }

  if (applies.includes("r43")) {
    const old =
      /ec\.europa\.eu\/(?:consumers\/)?odr|platforma sol\b|solutionarea online a litigiilor/.test(
        fold,
      );
    const lacks = [
      /anpc/.test(fold) ? "" : "linkul spre anpc.ro",
      /reclamatiisal|\bsal\b|solutionarea alternativa/.test(fold) ? "" : "pictograma SAL",
      /(retrageti|retrage)(?:-| )?(?:va|te) din contract|retragere(?:a)? din contract|formular(?:ul)? de (?:retur|retragere)/.test(
        fold,
      )
        ? ""
        : "funcția „retrageți-vă din contract aici”",
      /garanti(?:a|e|ei) legal/.test(fold) ? "" : "notificarea despre garanția legală",
      kind !== "pagina-produs" ||
      /(producator|fabricat de|importator|persoana responsabila)/.test(fold)
        ? ""
        : "producătorul, cu adresă și email",
    ].filter(Boolean);
    if (!footer)
      ask(
        "r43",
        "subsol",
        "nu văd subsolul paginii; lipește și textul de acolo, ca să pot verifica",
      );
    else
      rule(
        "r43",
        !old && !lacks.length,
        old
          ? "scoate linkul spre vechea platformă SOL (ec.europa.eu/odr): e închisă din 20 iulie 2025"
          : lacks.length
            ? `nu găsesc în textul lipit: ${lacks.join(", ")}. Pictogramele nu se văd într-un text: verifică pe pagină`
            : "le-am găsit pe toate în text",
        { approx: true },
      );
  }

  const ord = (r) => +r.id.slice(1);
  return {
    res: res.sort((a, b) => ord(a) - ord(b)),
    sents: S,
    total,
    praise,
    money,
    pcts,
    claims: rFind(flat, R_PROOF).map((x) => adSaid(full, x)),
    text: full,
  };
}

/* ---------- ce n-are voie să apară într-o variantă nouă dacă nu era nicăieri în ce a dat autorul ---------- */
/* clienți, recenzii și păreri de care autorul n-a pomenit */
const R_VOICE =
  "client(?:ii|i|ele|ela) (?:nostri|noastre|multumiti|multumite|fericiti|fericite|spun|ne spun|il recomanda|o recomanda|ne recomanda)|cumparatori (?:multumiti|fericiti)|(?:zeci|sute|mii|milioane) de (?:clienti|cliente|oameni|romani|familii|femei|barbati|mame|parinti|cumparatori|comenzi)|spune un client|spune o clienta|recomandat(?:a|e)? de|preferat(?:a|ul)? (?:de|al)|ales(?:ul)? de|iubit(?:a|ul)? de|recenzi[a-z]*|testimonial[a-z]*|bestseller(?:ul)?|best seller(?:ul)?";
/* lucruri date pe gratis */
const R_FREE =
  "gratuit(?:a|e|i)?|gratis|bonus(?:ul)?|fara cost(?:uri)?|0 lei|zero lei|primesti (?:[a-z0-9]+ ){0,4}cadou|facem cadou|plus (?:un )?cadou";
/* promisiuni despre bani, garanție și livrare */
const R_SURE =
  "banii inapoi|garanti[a-z]*|pe viata|retur (?:gratuit|simplu|usor)|livrare (?:rapida|in aceeasi zi)|ajunge (?:azi|maine)|livram (?:azi|maine|in \\d+)";
/* felul în care e făcut: se cere dovadă, deci nu se ghicește */
const R_MADE =
  "bio|eco|organic(?:a|e|i)?|handmade|(?:lucrat|facut|cusut)(?:a|e)? (?:manual|de mana)|fabricat(?:a|e)? in|(?:produs|facut)(?:a|e)? in romania|original(?:a|e)?|autentic(?:a|e)?|testat(?:a|e)?|aprobat(?:a|e)?|brevetat(?:a|e)?|premiat(?:a|e)?|impermeabil(?:a|e)?|antibacterian(?:a|e)?|hipoalergenic(?:a|e)?";
const R_APPS = new Set("facebook instagram tiktok google youtube whatsapp messenger ai".split(" "));
const R_FEAST_DAY =
  /(?<!\d)(?:8 martie|1 martie|1 decembrie|14 februarie|24 ianuarie|1 iunie)(?!\p{L})/giu;
/* sărbătorile au literă mare, dar nu sunt un nume inventat */
const R_FEAST = new Set(
  "mos craciun craciunul craciunului paste pastele pastelui pasti florii revelion revelionul dragobete martisor valentine halloween black friday anul nou mamei mamelor tatalui copilului".split(
    " ",
  ),
);
/* un loc lăsat gol pentru autor nu e o promisiune; o notă de imagine dintr-un scenariu, da */
const R_GAP = /\[\s*de (?:completat|verificat)[^\]]*\]/gi;
/* „Garanția: [de completat: câte luni]” întreabă, nu promite: numele din fața locului gol pleacă odată cu el. „Banii
   înapoi în [de completat: câte zile] zile” promite, deci rămâne la verificat. */
const R_ASKED =
  /(?:^|(?<=[.!?\n]))[^\S\n]*(?:[\p{L}-]+(?: [\p{L}-]+){0,3}: ?|[\p{L}-]+ )(?=\[\s*de (?:completat|verificat))/gimu;
const adBare = (t) =>
  String(t ?? "")
    .replace(R_ASKED, " ")
    .replace(R_GAP, " ");
const adDigits = (t) =>
  [...String(t || "").matchAll(/\d[\d.,]*/g)]
    .map((m) => ({ raw: m[0].replace(/[.,]$/, ""), v: moneyNum(m[0]) }))
    .filter((x) => x.v != null);
/* socoteala făcută din prețurile autorului nu e o cifră inventată: economia, procentul, totalul cu livrare */
function adMath(price) {
  const P = isObj(price) ? price : {},
    [now, old, min30, ship] = ["now", "old", "min30", "ship"].map((k) => moneyNum(P[k])),
    base = old != null && min30 != null ? Math.min(old, min30) : old,
    out = [];
  if (now != null && ship != null) out.push(now + ship);
  /* „cel mai mic preț din ultimele 30 de zile” */
  if (min30 != null) out.push(30);
  if (now != null && base > now) {
    const pc = (1 - now / base) * 100;
    out.push(base - now, Math.floor(pc), Math.round(pc), Math.round(pc * 10) / 10);
  }
  return out.map((v) => Math.round(v * 100) / 100);
}
/* nume proprii noi: litera mare din mijlocul propoziției, la un cuvânt care nu apare la autor și nici nu e unul obișnuit */
function adNames(src, text) {
  const have = flatR(src),
    common = lowVocab();
  /* un rând nou e un început de propoziție; „te-ai” e scris la autor „te ai”, după ce pleacă semnele */
  return [
    ...new Set(
      String(text ?? "")
        .split("\n")
        .flatMap(capsOf)
        .filter((x) => {
          const f = flatR(x.c).trim(),
            root = f.slice(0, Math.max(3, f.length - 2));
          return (
            !x.s &&
            x.c.length > 2 &&
            !R_APPS.has(f) &&
            !f.split(" ").every((w) => R_FEAST.has(w)) &&
            !have.includes(" " + root) &&
            !common?.has(f.slice(0, 5))
          );
        })
        .map((x) => x.c),
    ),
  ];
}
/* vorbe puse între ghilimele, ca spuse de cineva; numele scurt al unui buton nu se socotește */
const adQuotes = (src, text) =>
  [...String(text ?? "").matchAll(/[„«"]([^”“»"]{12,})[”“»"]/g)]
    .map((m) => m[1].trim())
    /* o întrebare e gândul cititorului, nu părerea unui client */
    .filter((q) => !q.endsWith("?") && words(q).length >= 5 && !flatR(src).includes(flatR(q)));
/* „garanție 2 ani” și „garanție 24 de luni” spun același lucru; la fel zilele cu săptămânile și cu orele */
const R_SPAN = {
  an: 12,
  ani: 12,
  luna: 1,
  luni: 1,
  saptamana: 168,
  saptamani: 168,
  zi: 24,
  zile: 24,
  ora: 1,
  ore: 1,
};
const spansIn = (t) =>
  [
    ...foldKeep(t).matchAll(
      /(\d{1,4}|\bun|\bo)\s*(?:de\s+)?(ani|an|luni|luna|saptamani|saptamana|zile|zi|ore|ora)\b/g,
    ),
  ].map(([, n, u]) => ({
    v: Number(n) || 1,
    k: (/^(an|lun)/.test(u) ? "luni" : "ore") + (Number(n) || 1) * R_SPAN[u],
  }));
function newInAd(o, text) {
  const src = [
    o.what,
    o.head,
    o.text,
    o.proof,
    ...(isObj(o.price) ? Object.values(o.price) : []),
  ].join("\n");
  const bare = adBare(text).replace(R_FEAST_DAY, " "),
    old = adFlat(src),
    now = adFlat(bare);
  const given = new Set(spansIn(src).map((x) => x.k)),
    have = new Set([
      ...adDigits(src).map((x) => x.v),
      ...numVals(src),
      ...adMath(o.price),
      ...spansIn(bare)
        .filter((x) => given.has(x.k))
        .map((x) => x.v),
    ]);
  const digits = adDigits(bare).filter((x) => x.v > 1 && !have.has(x.v)),
    spelled = numVals(bare.replace(/\d[\d.,]*/g, " ")).filter((v) => v > 2 && !have.has(v));
  /* aceleași cuvinte, la fel spuse */
  const same = (list) => rFind(now, list).filter((c) => !old.includes(` ${c} `));
  /* la un singur cuvânt ajunge aceeași familie: „garanția” e în regulă dacă autorul a scris „garanție” */
  const kin = (list) =>
    rFind(now, list).filter((c) => !old.includes(c.includes(" ") ? ` ${c} ` : ` ${c.slice(0, 7)}`));
  const freeShip = isObj(o.price) && moneyNum(o.price.ship) === 0;
  const out = {
    nums: [...new Set([...digits.map((x) => x.v), ...spelled])],
    raw: [...new Set([...digits.map((x) => x.raw), ...spelled.map(String)])],
    claims: same(R_PROOF),
    push: [R_HURRY, R_STOCK].flatMap(same),
    health: rFind(now, R_HEALTH),
    voices: [...kin(R_VOICE), ...adQuotes(src, bare)],
    free: freeShip ? [] : kin(R_FREE),
    sure: kin(R_SURE),
    made: kin(R_MADE),
    names: adNames(src, bare),
  };
  for (const k of ["claims", "push", "health", "voices", "free", "sure", "made"])
    out[k] = out[k].map((x) => adSaid(bare, x));
  out.any = Object.values(out).some((list) => list.length > 0);
  return out;
}
/* de ce s-a respins o variantă, pe înțelesul omului */
function adBrought(x) {
  const q = (list) =>
    list
      .slice(0, 3)
      .map((t) => `„${cut(t, 60)}”`)
      .join(", ");
  return [
    [x.raw, (l) => `${l.length === 1 ? "cifra" : "cifrele"} ${l.slice(0, 4).join(", ")}`],
    [x.push, (l) => `graba sau stocul ${q(l)}`],
    [x.voices, (l) => `clienți sau păreri de care n-ai scris: ${q(l)}`],
    [x.health, (l) => `o promisiune de sănătate: ${q(l)}`],
    [x.claims, (l) => `o laudă fără dovadă: ${q(l)}`],
    [x.free, (l) => `ceva dat pe gratis: ${q(l)}`],
    [x.sure, (l) => `o promisiune despre bani, garanție sau livrare: ${q(l)}`],
    [x.made, (l) => `o însușire de care n-ai scris: ${q(l)}`],
    [x.names, (l) => `un nume nou: ${q(l)}`],
  ]
    .filter(([l]) => l.length)
    .map(([l, say]) => say(l));
}
