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
  recenzii: "Recenziile sunt scrise de clienți adevărați",
  dovezi: "Am dovada pentru tot ce promit (test, certificat, document)",
  oameni: "Oamenii din imagini sau din clip și-au dat acordul",
  eticheta:
    "Pun eticheta de reclamă a platformei și scriu unde am folosit AI pentru ceva ce pare real",
};

/* bad: numele lucrului când pică (la ce e de reparat, „Fapte, nu laude” s-ar citi pe dos); fix: ce face omul, cu vorbe
   simple. La o regulă numărată care oprește publicarea, detaliul spune deja ce faci, cu cifrele și cuvintele din text,
   deci fix nu se mai repetă acolo.
   la: la ce fel de material se aplică; by: numarat (din text și din cifrele scrise), judecat (de Claude, cu citat),
   om (confirmă omul); stop: nu se publică așa */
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
    src: "Farace și colab., Journal of Marketing, 2026: aceeași reclamă pe Facebook, cu text mic, mediu și mare, a adus 0,15%, 0,33% și 0,26% clicuri (165.617 afișări). Legge și Bigelow, Journal of Vision, 2011: sub 1,4 mm litera mică se citește mult mai încet. Pragurile în procente din lățime sunt calculul nostru.",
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
    src: "Brysbaert, 2019: citim în gând cam 238 de cuvinte pe minut; Facebook spunea că o postare e privită pe telefon 1,7 secunde, adică vreo 7 cuvinte. Studiile pe imagini cu mult text se bat cap în cap, deci pragul de 12 cuvinte e doar de lucru.",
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
    src: "Farace și colab., Journal of Marketing, 2026: același text pus la margine a adus 0,74% clicuri, în mijloc 0,62% (diferență la limita întâmplării). Zonele acoperite de aplicație sunt din ghidul Meta pentru Stories și Reels.",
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
    src: "Google Merchant Center: textul, prețul, sigla, filigranul sau chenarul puse peste poza principală duc la respingerea ei; recomandat, produsul pe 75–90% din cadru, pe fundal curat.",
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
    why: "Fața aduce aprecieri pentru om. Produsul în folosință îl ajută pe privitor să se vadă pe el folosindu-l.",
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
    src: "Reclame TV cu răspuns direct: cele care cer un pas anume aduc mai multe vizite și vânzări (studii adunate în cercetarea noastră). Câte cereri suportă o reclamă n-a măsurat nimeni; „una singură” e practică.",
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
    src: "Akpinar și Berger, Journal of Marketing Research, 2017: povestea emoționantă fără produs se distribuie, dar marca nu câștigă; când produsul schimbă ceva în poveste, câștigă și ea. S-a măsurat intenția de cumpărare.",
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
    src: "Teixeira, Wedel și Pieters, Marketing Science, 2010, și date despre plecările din reclame video: cei mai mulți care pleacă au plecat până la jumătate, iar marca arătată scurt și devreme nu gonește oamenii.",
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
    src: "Nielsen Norman Group (firmă de consultanță): primul ecran primește 57% din timpul de privit. Pentru „un singur buton” n-am găsit un test mare.",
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
    src: "Un test de teren pe o platformă mare: descrierile adăugate la produsele aproape fără text au crescut vânzările; la cele cu text bun, nu. Pragul de 50 de cuvinte vine de acolo; „patru fapte” e al nostru.",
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
    src: "Directiva 2005/29/CE, art. 7 alin. (4), și Directiva 2011/83/UE, art. 6: prețul total, cu taxe, și costul livrării se spun înainte de comandă. Blake și colab., Marketing Science, 2021: ascunderea taxelor aduce mai mulți bani tocmai fiindcă oamenii nu văd costul.",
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
    src: "Directiva 98/6/CE, art. 6a, preluată în România, și Curtea de Justiție a UE, cauza C-330/23 (2024): prețul de dinainte e cel mai mic din ultimele 30 de zile, iar procentul se socotește din el.",
    fix: "Taie doar cel mai mic preț cerut în ultimele 30 de zile dinaintea reducerii. Dacă nu-l știi, scoate prețul tăiat.",
    why: "Oamenii plătesc mai mult când cifra tăiată e mai mare. De aceea o cifră umflată îi înșală de-a dreptul.",
  },
  r21: {
    name: "Reducerea se înțelege și socoteala iese",
    bad: "Reducerea nu iese la socoteală",
    la: R_WORDS,
    by: "numarat",
    ev: "practică",
    src: "Practică și aritmetică: prețul final și suma economisită stau lângă procent. Alegerea între procent și sumă contează puțin.",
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
    src: "Directiva 2005/29/CE, anexa I, punctul 7: e interzis să spui fals că oferta ține doar foarte puțin timp. Studiile despre termene pe internet se bat cap în cap: câștigul e mic sau zero.",
    fix: "Scrie ziua și ora la care se termină oferta, dacă chiar se termină atunci. Altfel, scoate graba.",
    why: "Oamenii recunosc graba fabricată și se feresc de cine o folosește.",
  },
  r23: {
    name: "Stocul mic e adevărat",
    bad: "Stocul mic nu e confirmat",
    la: R_WORDS,
    by: "numarat",
    ev: "lege",
    stop: true,
    src: "Directiva 2005/29/CE, art. 6 și anexa I. Barton, Zlatevska și Oppewal, Journal of Retailing, 2022: raritatea ajută, dar puțin, și aduce mai multe retururi.",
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
    src: "Directiva 2005/29/CE, anexa I, punctul 20: nu spui „gratuit” dacă omul plătește altceva decât costul de neocolit al livrării.",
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
    src: "Reclamele la credite de consum trebuie să arate costul total. Oamenii se uită la rata lunară și scapă din vedere totalul.",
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
    src: "Directiva 2011/83/UE, art. 6 și 8: durata, reînnoirea și felul în care oprești contractul se spun înainte de comandă. Miller, Sahni și Strulov-Shlain (test de teren): oamenii știu că vor uita să oprească plata.",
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
    src: "Directiva 2005/29/CE, art. 6 și 12: comerciantul trebuie să poată dovedi ce afirmă.",
    fix: "Scoate afirmația sau spune doar ce poți dovedi: un fapt măsurat, în loc de „cel mai bun”.",
    why: "„Cel mai bun”, „nr. 1”, „garantat” sau „testat” fără hârtie se întorc împotriva ta.",
    q: "Fă lista afirmațiilor care cer dovadă: superlative („cel mai”, „nr. 1”, „lider”), „garantat”, „testat”, „recomandat de medici”, cifre de rezultat, comparații cu alții, „natural”, „ecologic”. Pentru fiecare, vezi dacă dovada e scrisă la DOVEZILE AUTORULUI sau în text. DA dacă nu există astfel de afirmații ori toate au dovadă.",
  },
  r28: {
    name: "Fără promisiuni de sănătate nepermise",
    bad: "O promisiune de sănătate care nu e voie",
    la: R_WORDS,
    by: "numarat",
    ev: "lege",
    stop: true,
    src: "Regulamentul (CE) 1924/2006, art. 10 și 12, pentru alimente și suplimente; Directiva 2005/29/CE, anexa I, punctul 17: e interzis să spui fals că un produs vindecă. Meta și TikTok resping astfel de reclame.",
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
    src: "Directiva 2005/29/CE, art. 7 alin. (6) și anexa I, punctele 23b și 23c: spui dacă și cum verifici că recenziile sunt de la cumpărători; recenziile false sunt interzise.",
    fix: "Folosește doar recenzii de la clienți adevărați. Pe pagină, scrie și cum verifici că sunt ale lor.",
    why: "Recenziile slabe, lăsate la vedere, fac credibile pe cele bune.",
  },
  r30: {
    name: "Frica vine cu o ieșire",
    bad: "Frica nu are o ieșire",
    la: R_WORDS,
    by: "judecat",
    ev: "studiu",
    src: "Tannenbaum și colab., Psychological Bulletin, 2015 (127 de lucrări, 27.372 de oameni): frica schimbă purtarea mai ales când mesajul spune și ce poate face omul. Pericolul umflat e interzis: Directiva 2005/29/CE, anexa I, punctul 12.",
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
    src: "Directiva 2005/29/CE, anexa I, punctul 30: e interzis să-i spui omului că îți pierzi slujba dacă nu cumpără. Regulile Meta resping reclamele care te fac să te simți prost cu corpul tău.",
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
    src: "Meta, regula „atribute personale”: reclama nu are voie să lase să se înțeleagă că știe greutatea, boala, datoriile, vârsta sau alte lucruri despre cel care o vede.",
    fix: "Vorbește despre produs, nu despre necazul celui care citește.",
    why: "„Ai datorii?” sau „Ești gras?” sperie omul și duce la respingerea reclamei.",
  },
  r33: {
    name: "Fără butoane false, înainte și după sau momeală de reacții",
    bad: "Are un buton fals, un „înainte și după” sau o cerere de like",
    la: R_ADS,
    by: "judecat",
    ev: "regulă de platformă",
    stop: true,
    src: "Regulile de reclamă Meta, TikTok și Google: fără elemente care nu funcționează (butoane desenate, semn de redare, notificări false), fără imagini „înainte și după” la slăbit și cosmetice, fără cereri de like sau comentarii ca momeală.",
    fix: "Scoate butoanele desenate, pozele „înainte și după” și cererile de like sau de comentariu.",
    why: "Platforma respinge reclama sau o arată mai puțin.",
    q: "Apare vreun buton, semn de redare, fereastră sau notificare desenată care nu face nimic; o comparație „înainte și după” pentru corp, piele sau slăbit; ori o cerere de like, comentariu sau distribuire ca momeală? DA dacă nu apare niciuna.",
  },
  r34: {
    name: "Eticheta de reclamă și de AI",
    bad: "Lipsește eticheta de reclamă sau de AI",
    la: [...R_ADS, "poza-produs"],
    by: "om",
    ev: "lege",
    src: "Regulile TikTok, Meta și YouTube despre conținutul comercial; Regulamentul (UE) 2024/1689, art. 50, despre imaginile făcute cu AI care par reale.",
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
    src: "Directiva 2011/83/UE, art. 6 alin. (1) lit. (b) și (c), și Legea 365/2002 privind comerțul electronic: numele firmei, adresa, telefonul și emailul se găsesc ușor.",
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
    src: "Directiva 2011/83/UE, art. 6: costul și termenul livrării și dreptul de retragere în 14 zile. Janakiraman, Syrdal și Freling, Journal of Retailing, 2016: un retur ușor crește cumpărările mai mult decât retururile.",
    fix: "Scrie lângă preț în câte zile ajunge comanda, în câte zile se poate returna și cine plătește returul.",
    why: "Omul nu poate atinge produsul și se teme că rămâne cu el.",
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
    "pret(?:ul|uri|urile)? (?:vechi|redus|reduse|special|speciale|promotional|promotionale)",
    "redus(?:a|e)? (?:de la|cu|la)\\s+\\d",
    "\\breducer(?:e|ea|i|ile|ii)\\b(?! (?:activa )?(?:a |al )?(?:zgomot|consum|risc|vibrat|pierder|frecar|emisi|greut))",
    "\\b(?:discount|scont|promotie|promotii|promotia|black friday|lichidare|soldare|solduri|sale)\\b",
    "(?<!\\d\\s?)-\\s?\\d{1,2}\\s?%",
    "\\d{1,2}\\s?% (?:reducere|mai ieftin|discount|off)",
  ].join("|"),
);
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
const lei = (v) =>
  `${v.toLocaleString("ro-RO", { minimumFractionDigits: v % 1 ? 2 : 0, maximumFractionDigits: 2 })} lei`;

/* ---------- cuvintele căutate; textul e fără diacritice ---------- */
const R_PRAISE =
  "premium|superior(?:a|i)?|exceptional(?:a|i|e)?|excelent(?:a|i|e)?|incredibil(?:a|i|e)?|uimitor(?:oare|i)?|minunat(?:a|i|e)?|magic(?:a|i|e)?|superb(?:a|i|e)?|senzational(?:a|i|e)?|revolutionar(?:a|i|e)?|fabulos(?:oasa|i)?|spectaculos(?:oasa|i)?|de vis|de top|de lux|de neratat|de exceptie|inegalabil(?:a|i|e)?|extraordinar(?:a|i|e)?|fantastic(?:a|i|e)?|perfect(?:a|i|e)?|ideal(?:a|i|e)?|de inalta calitate|de cea mai buna calitate|calitate superioara|must have|wow";
const R_PROOF =
  "cel mai (?!des |mult |putin |tarziu |devreme |mic pret)[a-z]+|cea mai [a-z]+|cei mai [a-z]+|cele mai [a-z]+|nr\\.? ?1|numarul 1|numarul unu|lider(?:ul|ii)?|singurul din|unicul|garantat(?:a|e)?|100 ?%|testat(?:a|e)? (?:clinic|dermatologic|in laborator)|dovedit(?:a|e)?|recomandat(?:a|e)? de (?:medici|specialisti|experti|doctori)|certificat(?:a|e)?|ecologic(?:a|e)?|sustenabil(?:a|e)?|prietenos cu mediul|biodegradabil(?:a|e)?|natural(?:a|e)? 100";
const R_HEALTH =
  "vindec[a-z]*|trateaz[a-z]*(?! (?:lemn|metal|piatr|suprafe|parchet|mobil|podea|textil|material|incalta|pielea (?:de|nat|intoars)|apa))|tratament pentru (?!par|piele|lemn|metal|suprafete|parchet|textile)|elimina (?:toxinele|grasimea|celulita|durerea|depresia|anxietatea)|detoxific[a-z]*|slabesti|(?<!nu )(?<!se )slabeste|slabit (?:rapid|usor)|topeste grasimea|arde grasimea|fara efecte adverse|fara efecte secundare|anti ?cancer|inlocuieste (?:medicamentele|tratamentul)|leac(?:ul)?|miraculos(?:oasa)?|intinereste|opreste caderea parului|creste imunitatea|intareste imunitatea|scade (?:tensiunea|glicemia|colesterolul)|regleaza (?:tensiunea|glicemia|hormonii)";
/* lucrul care se termină: oferta, nu cureaua și nici laptele */
const R_DEAL =
  "(?:oferta|oferte|ofertele|reducerea|reducerile|promotia|promotiile|campania|codul|cuponul|voucherul|pretul)(?: [a-z0-9%]+){0,4}";
const R_WHEN =
  "(?:azi|astazi|maine|curand|in curand|luni|marti|miercuri|joi|vineri|sambata|duminica|la miezul|pe \\d+|in \\d+|\\d+)";
const R_HURRY = `(?:doar|numai) (?:azi|astazi|maine)|doar acum(?! (?:ai|am|are|avem|aveti|poti|puteti|stii|vezi|e|este|sunt))|(?:doar|numai) (?:in )?(?:weekend(?:ul)?|saptamana asta|aceasta saptamana|luna asta)|doar in (?:weekend(?:ul)?|aceasta saptamana|saptamana asta|perioada)|(?:doar|numai) (?:pentru )?(?:\\d+ )(?:de )?(?:ore|zile|minute)|(?:doar|numai) pana (?:la|in|pe|duminica|luni|marti|miercuri|joi|vineri|sambata|maine)|oferta (?:de|pentru) o zi|ultima zi(?! de (?:scoala|munca|vacanta|concediu|gradinita))|ultimele zile(?! de (?:vara|iarna|toamna|primavara|vacanta|concediu))|ultimele ore|ultima sansa|${R_DEAL} expira|expira ${R_WHEN}|${R_DEAL} se (?:termina|incheie)|se (?:termina|incheie) ${R_WHEN}|nu mai prinzi (?:oferta|pretul|reducerea)|grabeste te|grabiti va|nu rata (?:oferta|ocazia|sansa|reducerea|reducerile|promotia|pretul)|nu rata(?= $)|profita acum|oferta limitata|timp limitat|perioada limitata|inainte sa fie prea tarziu|cat mai e timp|valabil(?:a)? doar (?:${R_WHEN}|pana|pentru \\d+|in weekend|in perioada)|pana epuizam|contra (?:timp|cronometru)`;
/* „în limita stocului disponibil” e formula obișnuită din orice ofertă, nu o presiune */
const R_STOCK =
  "ultimele (?:\\d+ )?(?:bucati|produse|perechi|locuri|piese)|ultima (?:bucata|pereche)|stoc(?:ul)? (?:e |este )?(?:limitat|redus|mic)|stoc aproape epuizat|mai (?:sunt|avem|ai|raman|au ramas)(?: doar| numai)? \\d+(?!\\d| (?:de )?(?:zile|ore|minute|saptamani|luni|ani))|au ramas(?: doar| numai)? \\d+|(?:doar|numai|mai sunt|mai avem|au ramas)(?: doar| numai)? cateva bucati|editie limitata|serie limitata|putine bucati|(?:stocul|stocurile|marimile|bucatile) se epuizeaza|se epuizeaza stocul";
const R_PERSON =
  "(?:gras|grasa|grasi|grase|grasut[a-z]*|supraponderal[a-z]*|obez[a-z]*|burta|celulita|vergeturi|riduri|ridat[a-z]*|acnee[a-z]*|cosuri(?! (?:de|pentru|cu) )|chel|cheli|chelie|diabet[a-z]*|cancer[a-z]*|depresi[a-z]*|anxietate[a-z]*|anxios[a-z]*|datorii[a-z]*|dator|datoare|faliment[a-z]*|sarac[a-z]*|singur|singura(?! care)|divortat[a-z]*|batran[a-z]*|bolnav[a-z]*|impotent[a-z]*|hemoroizi[a-z]*|insarcinat[a-z]*|somer[a-z]*|alcoolic[a-z]*|dependent[a-z]*|handicap[a-z]*)(?![a-z])";
const R_ASK = {
  cumpără:
    "comanda(?:ti)?(?: acum| azi| si tu| de pe| pe| la| online| aici)?|cumpara(?:ti)?|adauga in cos|ia(?: |-)?(?:ti|l|o|le)|pune(?: l| o| le)? in cos|da comanda",
  "intră pe site":
    "intra(?:ti)? (?:pe|in|aici)|vezi (?:oferta|produsul|pagina|detalii|aici|colectia)|(?:vezi|vedeti|alege|alegeti)(?: [a-z0-9]+){0,4} pe (?:site|pagina noastra)|click(?: aici| pe)?|da click|acceseaza|afla mai multe?|descopera (?:colectia|oferta|produsul)|link(?:ul)? in bio",
  "scrie sau sună":
    "suna(?:ti)?(?: ne| acum| la)|scrie ne|scrieti ne|trimite (?:mesaj|ne)|lasa (?:ne )?(?:un )?mesaj|programeaza te|rezerva(?:ti)?|cere (?:o )?oferta",
  "vino în magazin": "vino|veniti (?:la|in|sa)|treci pe la",
  "înscrie-te sau descarcă": "inscrie te|inscrieti va|descarca(?:ti)?",
  urmărește: "urmareste ne|da follow|follow|aboneaza te|abonati va",
  "distribuie sau comentează":
    "distribui[a-z]*|da share|share|comenteaza|lasa (?:ne )?un comentariu|scrie(?: [a-z0-9]+){0,4} in comentarii|da like|like si|eticheteaza|da mai departe",
};
/* unde se cumpără: „intră pe site și comandă” e o singură cerere, cu locul ei */
const R_WHERE = ["intră pe site", "scrie sau sună", "vino în magazin"];
/* spune unde, fără să ceară: ajunge când nu e nicio cerere pe față */
const R_HINT = "te asteptam|va asteptam|ne gasesti|(?:il|o|le) gasesti|comenzi (?:la|pe|prin)";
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

/* o: {kind, what, head, text, price:{now,old,min30,ship,end}, confirm:{…}, proof, platforms:[…]}
   look: ce a citit Claude din imagini: [{i, t, h, fg, bg, main}] (i = a câta imagine; h = înălțimea literei mici, în %
   din lățimea imaginii). O regulă care nu s-a putut verifica are un: true: nu e nici trecută, nici picată. */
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
  const unread = (id, why) => rule(id, false, why, { un: true });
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
      const H = onImage.filter((x) => fnum(x.h) != null),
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
  const found = Object.entries(R_ASK)
      .map(([k, list]) => [k, rFind(flat, list)])
      .filter(([, f]) => f.length),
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
  const shipTalk = /(livrar|livram|livreaz|transport|curier|ridicar|colet|easybox)/.test(fold);
  const shipFree =
    /(livrare|transport)[a-z ]{0,14}(gratuit|gratis|inclus)|(gratuit|inclus)[a-z ]{0,10}(livrare|transport)/.test(
      fold,
    );
  if (hidden.length) rule("r19", false, `${q(hidden)}: prețul se scrie, nu se cere în privat`);
  else if (kind === "pagina-produs") {
    const has = money.length > 0,
      ship =
        shipTalk &&
        (shipFree || money.length > 1 || /(livrare|transport)[^.\n]{0,40}\d/.test(fold));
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
  else {
    /* un serviciu, un bilet sau ceva luat din magazin nu se livrează */
    const here =
      /(programar|programeaz|salon|sedint|\bbilet|\bcurs(?:ul|uri|urile)?\b|consultati|in magazin|la magazin|te asteptam|ne gasesti)/.test(
        fold,
      );
    rule(
      "r19",
      kind === "pagina-acasa" || shipTalk || here || (price.ship === 0 && price.now != null),
      shipTalk
        ? "prețul e scris, iar livrarea e pomenită"
        : kind === "pagina-acasa" || here
          ? "prețul e scris"
          : "ai scris prețul; spune și cât costă livrarea. Dacă nu e nimic de livrat, scrie 0 la livrare și prețul, în formular",
    );
  }

  const cutTalk = R_CUT.test(fold);
  if (price.old == null && !cutTalk) {
    na("r20", "nu apare nicio reducere");
    na("r21", "nu apare nicio reducere");
  } else {
    if (price.old == null)
      rule(
        "r20",
        false,
        "scrie în formular prețul tăiat și cel mai mic preț din ultimele 30 de zile dinaintea reducerii. Dacă nu-l știi, scoate reducerea",
      );
    else if (price.min30 == null && !C.pret)
      rule(
        "r20",
        false,
        `ai tăiat ${lei(price.old)}; scrie cel mai mic preț din ultimele 30 de zile dinaintea reducerii sau confirmă că acesta e`,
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

  const hurry = rFind(flat, R_HURRY);
  if (!hurry.length) na("r22", "nu grăbești pe nimeni");
  else {
    const dated = R_DATE.test(fold) || String(P.end || "").trim();
    rule(
      "r22",
      !!dated && !!C.termen,
      `${q(hurry.slice(0, 3))}: ${!dated ? "scrie ziua și ora la care se termină, dacă chiar se termină atunci. Altfel, scoate graba" : C.termen ? "are dată și ai confirmat că e adevărat" : "confirmă că oferta chiar se termină atunci. Altfel, scoate graba"}`,
    );
  }
  const stock = rFind(flat, R_STOCK);
  if (!stock.length) na("r23", "nu vorbești de stoc");
  else {
    const counted =
      stock.some((s) => /\d/.test(s)) || /(serie|editie) (?:limitata )?(?:de|la) \d+/.test(fold);
    rule(
      "r23",
      counted && !!C.stoc,
      `${q(stock.slice(0, 3))}: ${!counted ? "scrie câte bucăți sunt cu adevărat. Altfel, scoate propoziția" : C.stoc ? "ai scris numărul și l-ai confirmat" : "confirmă că numărul e cel din stocul de azi. Altfel, scoate-l"}`,
    );
  }
  const rate =
    /(\d[\d.,]*)\s*(?:de\s+)?(?:lei|ron)\s*(?:\/|pe)\s*luna|\bin \d{1,2} rate|\brate fara dobanda|platesti in \d/.test(
      fold,
    ) && !/abonament/.test(fold);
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
  if (!/(abonament(?! la newsletter)|reinnoi[a-z]* automat|se reinnoieste)/.test(fold))
    na("r26", "nu e abonament");
  else {
    const stopT =
        /(anulez|anulezi|anulare|oprest|opresti|renunti|renunta|dezabone|fara obligatii)/.test(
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
    );
  }

  /* cinstea */
  const health = rFind(flat, R_HEALTH);
  const kilos =
    /(\d+)\s*(?:de\s+)?(?:kg|kilograme)[^.\n]{0,30}\b(?:in|intr-o|pe)\b[^.\n]{0,12}(?:zi|zile|saptaman|luna|luni)/.test(
      fold,
    ) && /(slab|pierz|dai jos|scap)/.test(fold);
  rule(
    "r28",
    !health.length && !kilos,
    health.length || kilos
      ? `${q([...health, ...(kilos ? ["kilograme într-un termen"] : [])].slice(0, 4))}: la alimente, suplimente și cosmetice așa ceva nu e voie; scrie ce este produsul și ce conține`
      : "nicio promisiune de vindecare",
  );
  const revs =
    /recenzi|clienti (?:multumiti|fericiti)|cumparatori multumiti|clientii (?:nostri )?(?:spun|ne spun|scriu)|\b(?:[1-5][.,]\d|5)\s*(?:\/|din)\s*5\b|\b(?:[1-5][.,]\d|5)\s*(?:de\s+)?stele|[★⭐]\s*[★⭐]/.test(
      fold + "\n" + full,
    );
  if (!revs) na("r29", "nu apar recenzii");
  else {
    const how =
      /(verificat|cumparator verificat|achizitie verificata|cum verificam|doar clientii care au cumparat)/.test(
        fold,
      );
    const page = R_PAGES.includes(kind);
    rule(
      "r29",
      !!C.recenzii && (!page || how),
      !C.recenzii
        ? "confirmă că recenziile sunt de la clienți adevărați. Altfel, scoate-le"
        : page && !how
          ? "scrie pe pagină dacă și cum verifici că recenziile vin de la cumpărători"
          : "ai confirmat că sunt adevărate",
    );
  }
  const person = [
    ...fold.matchAll(
      new RegExp(
        `\\b(?:esti|sunteti|te simti|suferi de|ai|aveti|te lupti cu|scapa de|ti-e rusine cu)\\s+(?:prea |mereu |cumva |si tu |inca )?${R_PERSON}`,
        "g",
      ),
    ),
  ].map((m) => m[0]);
  rule(
    "r32",
    !person.length,
    person.length
      ? `${q([...new Set(person)].slice(0, 3))}: vorbește despre produs, nu despre defectul omului`
      : "nu presupui nimic despre cel care vede reclama",
  );
  if (applies.includes("r34"))
    rule(
      "r34",
      !!C.eticheta,
      C.eticheta
        ? "ai confirmat eticheta"
        : "confirmă în formular că pui eticheta de reclamă a platformei și că scrii unde ai folosit AI",
    );

  /* pagina */
  const firm =
      /\b(s\.?r\.?l\.?|s\.?a\.?|p\.?f\.?a\.?|i\.?i\.?|i\.?f\.?)\b|\bcui\b|\bro ?\d{5,}|\bj\d{2}\/\d+/.test(
        fold,
      ),
    phone = /(?:\+?4?0)\s?[237]\d{1,2}[\s.-]?\d{3}[\s.-]?\d{3}/.test(full),
    mail = /(?<![\w.+-])[\w.+-]{1,64}@[\w-]{1,63}\.[a-z]{2,}/i.test(full),
    addr =
      /\b(str\.?|strada|bd\.?|bulevardul|calea|sos\.?|soseaua|comuna|sat|nr\.? ?\d+|jud\.?|judetul)\b/.test(
        fold,
      );
  const missing = [
    firm ? "" : "numele firmei și codul ei",
    addr ? "" : "adresa",
    phone ? "" : "telefonul",
    mail ? "" : "emailul",
  ].filter(Boolean);
  rule(
    "r35",
    !missing.length,
    missing.length
      ? `în textul lipit lipsește: ${missing.join(", ")}. Pune-le pe pagină; dacă sunt deja în subsol, lipește și subsolul`
      : "firma, adresa, telefonul și emailul sunt scrise",
  );
  if (applies.includes("r36")) {
    const when =
        /(\d{1,2}\s*(?:-|–|pana la)\s*\d{1,2}|\d{1,2}|maine|in aceeasi zi)\s*(?:de\s+)?(?:zile|ore|h\b|zi\b)?/.test(
          (fold.match(/(livrare|livram|ajunge|primesti|curier)[^\n]{0,60}/) || [""])[0],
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
  "banii inapoi|garanti[a-z]*|pe viata|retur (?:gratuit|simplu|usor)|livrare (?:rapida|in aceeasi zi)|ajunge (?:azi|maine)|livram (?:azi|maine|in)";
/* felul în care e făcut: se cere dovadă, deci nu se ghicește */
const R_MADE =
  "bio|eco|organic(?:a|e|i)?|handmade|(?:lucrat|facut|cusut)(?:a|e)? (?:manual|de mana)|fabricat(?:a|e)? in|(?:produs|facut)(?:a|e)? in romania|original(?:a|e)?|autentic(?:a|e)?|testat(?:a|e)?|aprobat(?:a|e)?|brevetat(?:a|e)?|premiat(?:a|e)?|impermeabil(?:a|e)?|antibacterian(?:a|e)?|hipoalergenic(?:a|e)?";
const R_APPS = new Set("facebook instagram tiktok google youtube whatsapp messenger ai".split(" "));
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
  return [
    ...new Set(
      capsOf(text)
        .filter((x) => {
          const f = foldR(x.c),
            root = f.slice(0, Math.max(3, f.length - 2));
          return (
            !x.s &&
            x.c.length > 2 &&
            !R_APPS.has(f) &&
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
    .filter((q) => words(q).length >= 5 && !flatR(src).includes(flatR(q)));
function newInAd(o, text) {
  const src = [
    o.what,
    o.head,
    o.text,
    o.proof,
    ...(isObj(o.price) ? Object.values(o.price) : []),
  ].join("\n");
  const bare = adBare(text),
    old = adFlat(src),
    now = adFlat(bare);
  const have = new Set([...adDigits(src).map((x) => x.v), ...numVals(src), ...adMath(o.price)]);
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
