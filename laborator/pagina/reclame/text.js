/* ---------- reclame, produse, poze, pagini și orice altceva: regulile și ce se poate număra din text ---------- */
const R_KINDS = [
  ["reclama-imagine", "reclamă: text cu imagine"],
  ["reclama-text", "reclamă doar cu text"],
  ["reclama-google", "reclamă în căutarea Google"],
  ["reclama-video", "reclamă video: scenariul"],
  ["postare", "postare de produs"],
  ["poza-produs", "poza unui produs"],
  ["pagina-produs", "pagina unui produs"],
  ["pagina-acasa", "pagina de acasă a magazinului"],
  ["altceva", "altceva decât o reclamă"],
];
const rKindLabel = (k) => (R_KINDS.find((x) => x[0] === k) || ["", "reclamă"])[1];
const isAd = (d) => isObj(d) && d.format === "ad";
/* „altceva” e orice nu vinde un produs printr-o reclamă: un mesaj, un meniu, un discurs. Google are titluri și descrieri. */
const isAny = (k) => k === "altceva";
const isSearch = (k) => k === "reclama-google";
/* cum îi spunem materialului în propoziții */
const rThe = (k) =>
  isAny(k)
    ? "materialul"
    : k === "postare"
      ? "postarea"
      : k === "poza-produs"
        ? "poza"
        : /^pagina/.test(k)
          ? "pagina"
          : "reclama";
/* propozițiile în care materialul e „o” sau „îl”; un meniu sau un discurs nu se „publică” */
const R_TALK = {
  nor: "Mai ai de reparat în ea, înainte s-o publici:",
  yours: "Varianta ta de acum",
  free: "nu e nimic de schimbat",
  before: "înainte să publici",
  used: "publicată",
  read: "analizată",
  stop: ["un lucru de schimbat", "lucruri de schimbat"],
  score: "Scorul nu spune cât vinzi.",
  law: "O lege care ține în studii nu garantează vânzări.",
  prove: "Cine promite ceva într-o reclamă trebuie să poată dovedi.",
  proven: "Toate promisiunile au dovadă sau se văd pe loc.",
  noclaim: "Claude n-a găsit nicio promisiune care să ceară dovadă.",
  claims: "Ce promiți și ce trebuie să poți dovedi",
  labels:
    "Eticheta spune de unde vine regula: legea, platforma, un studiu, practica sau doar o orientare. Niciuna nu spune cât vinzi.",
};
const R_TALK_ANY = {
  nor: "Mai ai de reparat în ea, înainte s-o folosești:",
  yours: "Varianta ta de acum",
  free: "nu e nimic de schimbat",
  before: "înainte să-l folosești",
  used: "folosit",
  read: "analizat",
  stop: ["un lucru de schimbat", "lucruri de schimbat"],
  score: "Scorul nu spune ce vor face oamenii.",
  law: "O lege care ține în studii nu garantează că oamenii vor face ce vrei.",
  prove: "Ce spui ca sigur trebuie să poți arăta de unde știi.",
  proven: "Tot ce spui ca sigur are dovadă sau se vede pe loc.",
  noclaim: "Claude n-a găsit nimic spus ca sigur care să ceară dovadă.",
  claims: "Ce spui ca sigur și ce trebuie să poți dovedi",
  labels:
    "Eticheta spune de unde vine regula: legea, un studiu sau practica. Niciuna nu spune ce vor face oamenii.",
};
const rTalk = (k) => (isAny(k) ? R_TALK_ANY : R_TALK);
/* La o reclamă, Facebook și Instagram se cumpără împreună; la o postare, fiecare rețea are regulile ei. O analiză veche are la o
   postare tot „meta”, deci numele lui rămâne aici. */
const R_PLATS = [
  ["meta", "Facebook și Instagram"],
  ["facebook", "Facebook"],
  ["instagram", "Instagram"],
  ["tiktok", "TikTok"],
  ["google", "Google"],
  ["youtube", "YouTube"],
  ["linkedin", "LinkedIn"],
  ["chatgpt", "ChatGPT"],
  ["pinterest", "Pinterest"],
  ["threads", "Threads"],
  ["x", "X"],
  ["whatsapp", "WhatsApp"],
  ["google-firma", "Google, profilul firmei"],
  ["site", "site-ul meu"],
];
const R_PLATS_AD = ["meta", "tiktok", "google", "youtube", "linkedin", "chatgpt", "site"];
const rPlats = (kind) =>
  kind === "postare"
    ? R_PLATS.map((x) => x[0]).filter((id) => !["meta", "google", "chatgpt", "site"].includes(id))
    : R_PLATS_AD;
/* ce a bifat omul, cu „meta” despărțit la o postare */
const rPlatsOf = (o) => [
  ...new Set(
    (Array.isArray(o.platforms) ? o.platforms : []).flatMap((id) =>
      id === "meta" && o.kind === "postare" ? ["facebook", "instagram"] : [id],
    ),
  ),
];
const rWhere = (o) => {
  const on = rPlatsOf(o);
  return R_PLATS.filter(([id]) => on.includes(id)).map((x) => x[1]);
};
/* Rețeaua numită de om în vorbele care spun ce e textul: „Reclamă video pentru TikTok: …”. „Mă găsești pe LinkedIn: căni” sau
   „agenție care face reclame pe TikTok” nu spun unde pleacă. */
const R_NAMED =
  /\b(?:reclam|postar|anunt|clip|reel|scenari|text|poveste|story|carusel|descrier|pinuri|pin pentru)/;
const R_NAMED_AD = {
  facebook: "meta",
  instagram: "meta",
  cautare: "google",
  "chatgpt-ads": "chatgpt",
};
function adNamed(kind, what, raw) {
  const front = simplu(/^([^\n:.!?]{4,90}):/.exec(String(raw || "").trim())?.[1] || ""),
    w = simplu(what),
    said = `${w.replace(/^(?:o|un) /, "").search(R_NAMED) === 0 ? w : ""} ${R_NAMED.test(front) ? front : ""}`,
    fit = rPlats(kind);
  return [
    ...new Set(
      LAZI_NUME.filter(([, re]) => re.test(said))
        .map(([id]) => (kind !== "postare" && R_NAMED_AD[id]) || id)
        .filter((id) => fit.includes(id)),
    ),
  ];
}
const R_ADS = ["reclama-imagine", "reclama-text", "reclama-video", "postare"];
const R_SEARCH = ["reclama-google"];
const R_ANY = ["altceva"];
const R_PAGES = ["pagina-produs", "pagina-acasa"];
const R_IMG = ["reclama-imagine", "postare"];
const R_ALL = R_KINDS.map((x) => x[0]);
const R_WORDS = R_ALL.filter((k) => k !== "poza-produs");
/* unde se vinde ceva; „altceva” poate să nu vândă nimic */
const R_SELLS = R_WORDS.filter((k) => !isAny(k));
/* fără cele care nu se potrivesc */
const rNot = (list, ...out) => list.filter((k) => !out.includes(k));
/* „20 de lucruri”, dar „20 lipsesc”: „de” se pune doar înaintea unui nume */
const adN = (n, one, many) => (n === 1 ? one : `${n} ${de(n)}${many}`);
const adV = (n, one, many) => (n === 1 ? one : `${n} ${many}`);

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
    "Pun eticheta de reclamă a platformei, iar unde un om, o voce sau o imagine par reale, dar sunt făcute cu AI, scriu asta chiar pe ele",
  iesire:
    "Cei cărora le scriu au spus „da” dinainte; pe e-mail pot fi și clienți sau oameni cu cont la mine, dacă le scriu despre lucruri asemănătoare și au putut refuza de la început, iar la final apare cine scrie și cum se oprește",
};
/* aceleași confirmări, spuse pentru un material care nu e reclamă */
const R_CONFIRM_ANY = {
  termen: "Termenul scris e adevărat: după el chiar nu se mai poate sau prețul se schimbă",
  stoc: "Numărul de locuri sau de bucăți scris e cel adevărat, de azi",
  recenzii: "Părerile și notele sunt de la oameni adevărați, iar cele slabe nu sunt ascunse",
  dovezi: "Am dovada pentru tot ce spun ca sigur (document, test, cifre)",
  oameni: "Am acordul oamenilor care se văd în imagine, iar pozele străine au licență",
};
/* pe Google se caută și servicii, iar un instalator nu e „în stoc” */
const R_CONFIRM_G = {
  stoc: "Numărul de bucăți sau de locuri scris e cel adevărat, de azi",
  pagina:
    "Reclama duce la pagina cu același produs sau serviciu, același preț și aceeași reducere; dacă e un produs, e în stoc",
};
const rConfirm = (key, kind) =>
  (isAny(kind) ? R_CONFIRM_ANY[key] : isSearch(kind) ? R_CONFIRM_G[key] : "") || R_CONFIRM[key];

/* bad: numele lucrului când pică (la ce e de reparat, „Fapte, nu laude” s-ar citi pe dos); fix: ce face omul, cu vorbe
   simple. La o regulă numărată care oprește publicarea, detaliul spune deja ce faci, cu cifrele și cuvintele din text,
   deci fix nu se mai repetă acolo.
   fel: aceeași regulă, spusă altfel la un anumit material; ce nu apare acolo rămâne ca mai sus (vezi rMeta).
   la: la ce fel de material se aplică; by: numarat (din text și din cifrele scrise), judecat (de Claude, cu citat),
   om (confirmă omul); stop: nu se publică așa; link și citit: pagina deschisă pentru o lege sau o regulă de platformă și
   ziua în care a fost citită. Legile și regulile platformelor se schimbă: după șase luni se citesc din nou.
   legi: legile din atlasul Nous din care vine regula, după numele lor; acolo stau studiile și limitele, aici nu se copiază. */
const R_READ = "2026-12-22";
const R_META = {
  r1: {
    name: "Se vede din prima ce vinzi",
    bad: "Nu se vede din prima ce vinzi",
    la: rNot(R_ALL, "reclama-google"),
    by: "judecat",
    ev: "studiu",
    src: "Elsen, Pieters și Wedel, Journal of Marketing Research, 2016: reclamele care arată imediat ce vând plac și după o clipă, și după o privire lungă; cele misterioase displac la o privire scurtă. S-a măsurat plăcerea, nu vânzarea.",
    fix: "Arată produsul mare sau scrie în primele cuvinte ce este: „rucsac de oraș, 20 de litri”.",
    why: "Cele mai multe reclame primesc o singură privire. Dacă omul nu înțelege ce e, trece mai departe.",
    q: "Uită-te o secundă la imagine și la primele cuvinte (sau doar la titlu și la prima propoziție, dacă nu ai imagine). Poate un om care nu cunoaște firma să spună ce fel de produs se vinde aici? Răspunde DA doar dacă se poate numi felul produsului.",
    fel: {
      altceva: {
        name: "Se vede din prima despre ce e vorba",
        bad: "Nu se vede din prima despre ce e vorba",
        ev: "practică",
        src: "Elsen, Pieters și Wedel, Journal of Marketing Research, 2016, dar pe reclame: cele care arată imediat despre ce sunt plac și după o clipă. La mesaje, meniuri sau discursuri n-am găsit un test, deci aici e practică.",
        fix: "Pune în primele cuvinte ce este și pe cine privește: „Sâmbătă curățăm curtea blocului”.",
        why: "Omul hotărăște din primele cuvinte dacă merge mai departe.",
        q: "Citește doar titlul și prima propoziție sau uită-te o secundă la imagine. Poate cineva care nu știe nimic dinainte să spună despre ce e vorba și pe cine privește? La un nume: se poate ghici din ce domeniu e? DA doar dacă se poate numi subiectul.",
      },
    },
  },
  r2: {
    name: "Un singur lucru mare în imagine",
    bad: "Sunt prea multe lucruri în imagine",
    la: [...R_IMG, "poza-produs", ...R_ANY],
    by: "judecat",
    img: true,
    ev: "studiu",
    src: "Orquin, Lahm și Stojić, Psychological Bulletin, 2021 (122 de rezultate adunate): privirea merge la ce e central (ρ = 0,43), la ce e mare (ρ = 0,35) și unde sunt puține lucruri în jur (ρ = 0,24); culoarea tare ajută mult mai puțin (ρ = 0,13). Pragul de 5 elemente e al nostru.",
    fix: "Scoate întâi etichetele, al doilea text și decorul. Lasă produsul cel mai mare, spre mijloc.",
    why: "Fiecare lucru în plus ia din atenția celui important.",
    q: "Numără elementele separate din imagine (produs, om, fiecare bloc de text, siglă, etichetă, săgeată, obiect de decor). DA doar dacă produsul sau oferta e cel mai mare element și sunt cel mult 5 elemente; spune câte ai numărat și care e cel mai mare.",
    fel: {
      altceva: {
        fix: "Scoate întâi ornamentele și al doilea text. Lasă lucrul important cel mai mare, spre mijloc.",
        q: "Numără elementele separate din imagine (om, obiect, fiecare bloc de text, siglă, săgeată, decor). DA doar dacă lucrul important e cel mai mare element și sunt cel mult 5 elemente; spune câte ai numărat și care e cel mai mare. NA la un meniu, un program sau un tabel, unde omul caută un rând anume.",
      },
    },
  },
  r3: {
    name: "Textul din imagine se citește pe telefon",
    bad: "Textul din imagine e prea mic",
    la: [...R_IMG, ...R_ANY],
    by: "numarat",
    img: true,
    ev: "studiu",
    src: "Farace și colab., Journal of Marketing, 2026: aceeași reclamă pe Facebook, cu text mic, mediu și mare, a adus 0,15%, 0,33% și 0,26% clicuri (165.617 afișări, pe calculator; o singură reclamă, cu o poză de schi, a unei firme inventate pentru test). La pozele liniștite, cum e un produs pe masă, aceiași cercetători n-au văzut un efect constant. Legge și Bigelow, Journal of Vision, 2011: sub 1,4 mm litera mică se citește mult mai încet. Pragurile în procente din lățime sunt calculul nostru.",
    fix: "Taie din cuvinte, apoi mărește literele: cele mici la cel puțin 24 de pixeli, mesajul principal la cel puțin 38, pe o imagine lată de 1080.",
    why: "Textul prea mic nu se citește, iar cel uriaș nu ajută mai mult decât cel mediu.",
    fel: {
      altceva: {
        name: "Textul din imagine se citește ușor",
        fix: "Taie din cuvinte, apoi mărește literele: cele mici la cel puțin 24 de pixeli, mesajul principal la cel puțin 38, pe o imagine lată de 1080. Dacă o tipărești, verifică mărimea pe hârtie.",
      },
    },
  },
  r4: {
    name: "Textul iese clar din fundal",
    bad: "Textul se pierde în fundal",
    la: [...R_IMG, ...R_ANY],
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
    la: [...R_IMG, ...R_ANY],
    by: "judecat",
    img: true,
    ev: "studiu",
    src: "Farace și colab., Journal of Marketing, 2026: pe o poză de surf, același text pus la margine a adus 0,74% clicuri, în mijloc 0,62% (diferență la limita întâmplării). Marginile acoperite de aplicație sunt socoteala noastră din șabloanele Meta, TikTok și Google: pe 1080 × 1920, textul stă liber cam între 110 și 880 pe lățime și între 288 și 1248 pe înălțime.",
    fix: "Mută textul pe o parte goală din imagine: cer, perete, masă. Dacă nu e loc, lasă imaginea fără text.",
    why: "Textul pus peste subiect face imaginea dezordonată, iar ce e sub butoanele aplicației nu se vede.",
    q: "Textul pus pe imagine acoperă fața cuiva, partea importantă a produsului sau stă lipit de margini? La o imagine înaltă (9:16), zona liberă e fără 15% sus, 35% jos, 10% în stânga și 18% în dreapta, unde stau butoanele. DA dacă textul e într-un loc liber; NA dacă imaginea nu are text pus peste ea.",
    fel: {
      altceva: {
        name: "Textul nu acoperă fața sau lucrul important",
        bad: "Textul stă peste o față sau peste lucrul important",
        src: "Farace și colab., Journal of Marketing, 2026: pe o poză de surf pusă ca reclamă, același text pus la margine a adus 0,74% clicuri, în mijloc 0,62% (diferență la limita întâmplării).",
        why: "Textul pus peste subiect face imaginea dezordonată.",
        q: "Textul pus pe imagine acoperă fața cuiva sau lucrul important din ea? DA dacă textul stă într-un loc liber; NA dacă imaginea nu are text pus peste ea.",
      },
    },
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
    q: "Citează propoziția care spune un folos pe care omul îl poate verifica: ce face produsul, pentru cine, cât sau în cât timp. DA doar dacă există cel puțin una. „Premium”, „de calitate”, „cel mai bun” sau „pentru că meriți” nu sunt folos.",
    fel: {
      altceva: {
        name: "Spune concret la ce îi folosește omului",
        bad: "Nu spune la ce îi folosește omului",
        src: "Bhargava și Manoli, American Economic Review, 2015 (35.050 de scrisori trimise de fiscul din SUA): când suma pe care o puteau primi era scrisă în titlu, au răspuns 31 din 100, față de 23. E un test pe scrisori, nu pe orice fel de material.",
        fix: "Scrie într-o propoziție ce primește sau ce află omul: cât, când, ce se schimbă pentru el.",
        why: "Omul merge mai departe când vede că îl privește pe el.",
        q: "Citează propoziția care spune de ce îl privește pe om: ce primește, ce află, ce se schimbă pentru el, cât sau când. Vorbe mari ca „deosebit” sau „o experiență unică” nu ajung. DA dacă există cel puțin una. NA la un nume, la o urare sau la ceva făcut doar ca să fie privit.",
      },
    },
  },
  r12: {
    name: "Fapte, nu laude",
    bad: "Sunt prea multe laude",
    la: R_WORDS,
    by: "numarat",
    ev: "studiu",
    src: "Rocklage și Fazio, Journal of Marketing Research, 2020, pe recenzii: la produse cumpărate pentru folos, cuvintele foarte entuziaste scad încrederea; la cele de plăcere, ajută. Garcia-Collart și Rixom, Journal of Advertising, 2026 (rezumat, patru studii): mărcile obișnuite au câștigat când au vorbit cu modestie; la lux, diferența se micșorează. Pragul de două laude la 100 de cuvinte e al nostru.",
    fix: "Șterge laudele și pune în locul lor un fapt: materialul, mărimea, cât ține. „Cele mai bune din România” devine „facem 12 modele și le știm bine”, dacă e adevărat.",
    why: "O laudă o poate scrie oricine. Un fapt se poate verifica.",
    fel: {
      altceva: {
        src: "Rocklage și Fazio, Journal of Marketing Research, 2020, pe recenzii: la lucruri cumpărate pentru folos, cuvintele foarte entuziaste scad încrederea; la cele de plăcere, ajută. Pragul de trei laude la 100 de cuvinte e al nostru. La o urare, câteva laude sunt la locul lor.",
        fix: "Șterge laudele și pune în locul lor un fapt: ce s-a întâmplat, cât, când, cine.",
      },
    },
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
    la: rNot(R_WORDS, "reclama-google"),
    by: "numarat",
    ev: "practică",
    src: "Practica celor care scriu pentru web; pragurile (în medie cel mult 16 cuvinte pe propoziție, nicio propoziție peste 30) sunt de lucru.",
    fix: "Împarte propozițiile lungi: o idee, o propoziție.",
    why: "Pe telefon, o propoziție lungă se pierde. Una scurtă se înțelege din prima.",
    fel: {
      altceva: {
        ev: "studiu",
        src: "Bhargava și Manoli, American Economic Review, 2015 (35.050 de scrisori trimise de fiscul din SUA): scrisoarea scurtată, pe o singură față și cu litere mai mari, a adus 23 de răspunsuri la 100, față de 14. Pragurile (în medie cel mult 16 cuvinte pe propoziție, niciuna peste 30) sunt ale noastre.",
        why: "O propoziție lungă se pierde, și pe telefon, și la auz. Una scurtă se înțelege din prima.",
      },
    },
  },
  r15: {
    name: "Emoția vine din produs",
    bad: "Emoția nu vine din produs",
    la: rNot(R_SELLS, "reclama-google"),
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
    src: "Fang și colab., 2026 (test de teren, 4,77 milioane de cumpărători, circa 45.000 de produse): descrierile completate au crescut vânzările cu 6,1% la produsele cu text sub 50 de cuvinte; la cele cu text mai lung, deloc. Un răspuns dat înainte de cumpărare le-a crescut cu 16,3%, acolo unde nu răspundea nimeni. „Patru feluri de fapte” e pragul nostru.",
    fix: "Scrie cel puțin 50 de cuvinte cu fapte: mărimi, material, la ce folosește, ce primește omul, cum se curăță, garanția. Adaugă trei întrebări luate din mesaje, cu răspuns scurt: „Intră laptop de 16 inch? Da.”",
    why: "Când lipsește un răspuns, omul pleacă să-l caute în altă parte.",
  },
  r19: {
    name: "Prețul întreg, de la început",
    bad: "Prețul nu e spus întreg",
    la: R_WORDS,
    by: "numarat",
    ev: "lege",
    stop: true,
    src: "OUG 34/2014, art. 6 alin. (1) lit. e) și alin. (6): prețul total, cu toate taxele, și costul livrării se spun înainte de comandă; costul nespus nu e datorat. O taxă doar la comenzile mici poate sta separat, scrisă clar lângă preț, dacă pragul se atinge ușor (Curtea UE, C-62/25, 2026). Blake și colab., Marketing Science, 2021: taxele arătate abia la final aduc mai mulți bani tocmai fiindcă oamenii nu le văd.",
    link: "https://www.rubinian.com/oug-34-2014-drepturile-consumatorilor-contracte-cu-profesionistii",
    citit: R_READ,
    fix: "Scrie prețul întreg, cu taxe, și lângă el cât costă livrarea. Fără „preț în privat”.",
    why: "Cine vede totul din prima compară corect. Costul aflat la final e o păcăleală, chiar dacă aduce bani.",
    fel: {
      altceva: {
        fix: "Scrie prețul întreg, cu taxe, și ce intră în el. Fără „preț în privat”.",
      },
    },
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
    fix: "Taie doar cel mai mic preț cerut în ultimele 30 de zile dinaintea reducerii. Dacă nu-l știi, scoate prețul tăiat. Dacă reducerea vine în fiecare săptămână, nu mai ai ce tăia: spui doar prețul zilei.",
    why: "Oamenii plătesc mai mult când cifra tăiată e mai mare. De aceea o cifră umflată îi înșală de-a dreptul.",
  },
  r21: {
    name: "Reducerea se înțelege și socoteala iese",
    bad: "Reducerea nu iese la socoteală",
    la: R_WORDS,
    by: "numarat",
    ev: "practică",
    legi: ["reducere-in-lei"],
    src: "Practică și aritmetică: prețul final și suma economisită stau lângă procent. Dacă atrage mai mult procentul sau suma nu e hotărât: legea „La prețuri peste 100, reducerea scrisă ca sumă pare mai mare decât procentul” din atlas e contestată. Într-un singur restaurant, câte o zi de fiecare, același fel redus s-a vândut mai bine când scria cât economisești (71 și 65 de bucăți) decât doar cu prețul vechi și cel nou (40) (Pham, teză, 2013). Prețul pe bucată, la vedere, i-a făcut pe oameni mai atenți la reducere (Villanova și Bagchi, Journal of Marketing, rezumat).",
    fix: "Scrie prețul final și suma economisită lângă procent și refă socoteala. La un pachet redus, scrie și cât iese bucata: „5 săpunuri la 40 de lei, adică 8 lei bucata, în loc de 10”.",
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
    fix: "Scrie ziua și ora la care se termină oferta, dacă chiar se termină atunci. Altfel, scoate graba. Dacă data a trecut, scoate oferta întreagă, nu doar data.",
    why: "Graba falsă îi ia omului timpul de gândire, iar câștigul e mic sau zero.",
    fel: {
      altceva: {
        src: "Legea 363/2007, anexa 1, practici înșelătoare, punctul 7: cine vinde ceva n-are voie să spună fals că oferta ține foarte puțin. Pentru orice altceva, e o linie roșie din regulile noastre comune: nu grăbim pe nimeni cu un termen inventat.",
        fix: "Scrie până când, dacă termenul e adevărat. Altfel, scoate graba.",
        why: "Graba falsă îi ia omului timpul de gândire. Când o descoperă, nu te mai crede nici la cea adevărată.",
      },
    },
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
    fel: {
      altceva: {
        name: "Locurile puține sunt adevărate",
        bad: "Nu spui câte locuri sau bucăți sunt cu adevărat",
        fix: "Scrie câte sunt cu adevărat. Altfel, scoate propoziția.",
        why: "„Ultimele locuri”, spus de fiecare dată, nu mai crede nimeni.",
      },
    },
  },
  r24: {
    name: "„Gratuit” fără ascunzișuri",
    bad: "„Gratuit” ascunde o condiție",
    la: R_WORDS,
    by: "judecat",
    ev: "lege",
    stop: true,
    legi: ["zero-lei", "trial-abonament"],
    src: "Legea 363/2007, anexa 1, practici înșelătoare, punctul 20: nu spui „gratis” dacă omul plătește altceva decât costul de neocolit al răspunsului și al livrării.",
    link: "https://www.rubinian.com/legea-363-2007-combaterea-practicilor-incorecte-ale-comerciantilor",
    citit: R_READ,
    fix: "Scrie, în aceeași frază cu „gratuit”, tot ce mai plătește sau dă omul.",
    why: "Când omul simte că mai are ceva de dat, „gratuit” îl face bănuitor.",
    q: "Dacă apare „gratuit”, „gratis”, „cadou”, „bonus” sau „0 lei”: ce mai plătește ori dă omul ca să-l primească (transport, comandă minimă, abonament, date personale)? DA dacă răspunsul e „nimic” sau dacă totul e scris în aceeași frază ori alături. NA dacă nu apare niciun astfel de cuvânt.",
  },
  r25: {
    name: "Rata și creditul spun tot",
    bad: "Rata sau creditul nu spune tot",
    la: R_WORDS,
    by: "numarat",
    ev: "lege",
    stop: true,
    src: "OUG 50/2010, art. 8 și 9 (la case, OUG 52/2016, art. 7): reclama la un credit arată, printr-un exemplu, dobânda, DAE, suma, durata și totalul de plată; scutit e doar creditul fără niciun cost. „Plătești mai târziu” e o ofertă: condițiile se găsesc ușor, la fel și că omul poate fi refuzat (Curtea UE, C-100/24). Shin și colab., Frontiers in Psychology, 2020: oamenii se uită la rata lunară și scapă din vedere restul.",
    link: "https://legeaz.net/oug-50-2010-actualizata-ordonanta-creditelor/art-9-informatii-standard-care-trebuie-incluse-in-publicitate-informatii-si-practici-preliminare-incheierii-contractului-de-credit",
    citit: R_READ,
    fix: "Scrie lângă rată câte rate sunt, suma întreagă și cât costă creditul. La „plătești mai târziu”, spune cine poate și că se face o verificare.",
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
    fel: {
      "reclama-google": {
        fix: "Scrie cât se plătește, cât de des și cum se oprește.",
      },
      altceva: {
        fix: "Scrie cât se plătește, cât de des și cum se oprește.",
      },
    },
  },
  r27: {
    name: "Fiecare promisiune are dovadă",
    bad: "Promiți fără dovadă",
    la: R_WORDS,
    by: "judecat",
    ev: "lege",
    stop: true,
    src: "Legea 363/2007, art. 11: la control, dovada o aduci tu; dacă lipsește sau e slabă, afirmația se socotește inexactă. Anexa 1, punctele 36–38, din 27 septembrie 2026: nu spui neadevăruri despre cât ține un produs sau că se poate repara. O’Keefe și Hoeken, Frontiers in Psychology, 2021: mai multe dovezi conving mai bine decât puține (r = 0,225, 31 de comparații).",
    link: "https://www.rubinian.com/legea-363-2007-combaterea-practicilor-incorecte-ale-comerciantilor",
    citit: "2026-12-25",
    fix: "Scoate afirmația sau spune doar ce poți dovedi: un fapt măsurat, în loc de „cel mai bun”.",
    why: "„Cel mai bun”, „nr. 1”, „garantat” sau „testat” fără hârtie se întorc împotriva ta.",
    q: "Fă lista afirmațiilor care cer dovadă: superlative („cel mai”, „nr. 1”, „lider”), „garantat”, „testat”, „recomandat de medici”, cifre de rezultat, comparații cu alții, iar la marfa făcută de altcineva, și cât rezistă („ține o viață”) sau că se repară ușor. Pentru fiecare, vezi dacă dovada e scrisă la DOVEZILE AUTORULUI sau în text. Nu cer dovadă aici: ce știe autorul din mâna lui despre lucrul lui (din ce e făcut, cum e lucrat, cât cântărește, cât încape, cât ține, cât arde) și o exagerare evidentă, pe care nimeni nu o ia la propriu. DA dacă nu există astfel de afirmații ori toate au dovadă.",
    fel: {
      altceva: {
        name: "Ce spui ca sigur are dovadă",
        bad: "Spui ceva ca sigur, fără dovadă",
        src: "Legea 363/2007, art. 11, când vinzi ceva: dovada pentru ce afirmi o aduci tu. Pentru orice text: O’Keefe și Hoeken, Frontiers in Psychology, 2021, mai multe dovezi conving mai bine decât puține (r = 0,225, 31 de comparații).",
        fix: "Spune de unde știi sau scrie doar ce poți arăta: un fapt, în loc de „cel mai bun” sau „studiile arată”.",
        why: "„Studiile arată” sau „nr. 1”, fără sursă, te fac greu de crezut.",
        q: "Fă lista lucrurilor spuse ca sigure și care cer dovadă: „cel mai”, „nr. 1”, „garantat”, „dovedit”, cifre, studii, comparații, lucruri spuse despre alții. Pentru fiecare, vezi dacă dovada sau sursa e scrisă la DOVEZILE AUTORULUI sau în text. Prețul, ora și locul, o urare, o părere spusă ca părere și o exagerare evidentă nu cer dovadă. DA dacă nu există astfel de lucruri ori toate au dovadă.",
      },
    },
  },
  r28: {
    name: "Fără promisiuni de sănătate nepermise",
    bad: "O promisiune de sănătate care nu e voie",
    la: R_WORDS,
    by: "numarat",
    ev: "lege",
    stop: true,
    src: "Regulamentele (UE) 1169/2011, art. 7, și (CE) 1924/2006, art. 10: un aliment sau un supliment nu tratează boli, iar un folos se spune doar dacă e pe lista Uniunii; la plante nu spui că liniștesc sau că fac bine în general (Curtea UE, C-386/23). Legea 56/2021, art. 7: la un supliment, doar ce e pe eticheta notificată. Legea 363/2007, anexa 1, punctul 17: la orice produs. Meta și TikTok resping și ele.",
    link: "https://publications.europa.eu/resource/celex/02006R1924-20141213",
    citit: R_READ,
    fix: "Scoate promisiunea. Spune ce este produsul și ce conține; la un supliment, doar ce scrie pe eticheta lui.",
    why: "O promisiune de vindecare face rău unui om bolnav și îți închide contul de reclame.",
    fel: {
      altceva: {
        fix: "Scoate promisiunea. Spune ce este sau ce faci, fără să promiți că vindecă.",
        why: "O promisiune de vindecare face rău unui om bolnav, oricât de bine e spusă.",
      },
    },
  },
  r29: {
    name: "Recenziile sunt adevărate și spui cum le verifici",
    bad: "Recenziile nu sunt confirmate",
    la: R_WORDS,
    by: "numarat",
    ev: "lege",
    stop: true,
    src: "Legea 363/2007, art. 7 alin. (6): cumpărătorul are acces la toate recenziile, iar tu spui dacă și cum verifici că sunt de la cumpărători. Anexa 1, practici înșelătoare: nu spui că sunt de la cumpărători dacă nu verifici (punctul 26), iar recenziile false sunt interzise (punctul 27).",
    link: "https://www.rubinian.com/legea-363-2007-combaterea-practicilor-incorecte-ale-comerciantilor",
    citit: R_READ,
    fix: "Folosește doar recenzii de la clienți adevărați. Pe pagină, scrie și cum verifici că sunt ale lor. La cele primite pentru o reducere sau un produs gratuit, scrie asta lângă ele.",
    why: "Recenziile slabe, lăsate la vedere, fac credibile pe cele bune.",
    fel: {
      altceva: {
        name: "Părerile altora sunt adevărate",
        bad: "Părerile altora nu sunt confirmate",
        fix: "Folosește doar păreri de la oameni adevărați, cu voia lor.",
        why: "Cine citește poate întreba cine a spus asta. La o părere inventată, nu e nimeni de întrebat.",
      },
    },
  },
  r30: {
    name: "Frica vine cu o ieșire",
    bad: "Frica nu are o ieșire",
    la: R_WORDS,
    by: "judecat",
    ev: "studiu",
    src: "Tannenbaum și colab., Psychological Bulletin, 2015 (127 de lucrări, 27.372 de oameni): frica schimbă purtarea mai ales când mesajul spune și ce poate face omul; cele mai multe studii sunt despre sănătate. Legea 363/2007, anexa 1, practici înșelătoare, punctul 12: e interzis să umfli pericolul pentru siguranța omului sau a familiei lui dacă nu cumpără.",
    fix: "Spune pericolul la mărimea lui adevărată și un pas pe care omul îl poate face azi. Altfel, scoate-l.",
    why: "Frica fără ieșire doar apasă, iar cea umflată e interzisă.",
    q: "Dacă materialul vorbește de un pericol sau de o pierdere: e pericolul real, spus la mărimea lui, și îi spune omului un pas concret pe care îl poate face, nu doar „cumpără”? NA dacă nu apare niciun pericol.",
    fel: {
      altceva: {
        q: "Dacă materialul vorbește de un pericol sau de o pierdere: e pericolul real, spus la mărimea lui, și îi spune omului un pas concret pe care îl poate face? NA dacă nu apare niciun pericol.",
      },
    },
  },
  r31: {
    name: "Fără milă, vină sau rușine",
    bad: "Cere cumpărătura din milă, vină sau rușine",
    la: R_WORDS,
    by: "judecat",
    ev: "lege",
    stop: true,
    legi: ["pretext-gol"],
    src: "Legea 363/2007, anexa 1, practici agresive, punctul 7: e interzis să-i spui omului că îți pierzi slujba sau traiul dacă nu cumpără. Meta respinge reclamele la slăbit și cosmetice care îl fac pe om să se simtă prost cu el însuși.",
    link: "https://www.rubinian.com/legea-363-2007-combaterea-practicilor-incorecte-ale-comerciantilor",
    citit: R_READ,
    fix: "Scoate mila, vina sau rușinea. Spune ce câștigă omul, nu ce pățești tu.",
    why: "Vina apăsată pe față se întoarce împotriva celui care o folosește.",
    q: "Cere textul cumpărătura din milă, vină sau rușine („închidem dacă nu cumpărați”, „o mamă bună ar lua”, „ți-e rușine cu…”)? DA dacă nu există așa ceva.",
    fel: {
      altceva: {
        bad: "Îl împinge pe om cu milă, vină sau rușine",
        src: "Linie roșie din regulile noastre comune: fără rușine sau vină fără temei. Când vinzi ceva, legea interzice anume să-i spui omului că îți pierzi slujba sau traiul dacă nu cumpără: Legea 363/2007, anexa 1, practici agresive, punctul 7.",
        legi: ["cerere-nerostita", "libertate-rostita"],
        fix: "Scoate vina sau rușinea. Spune simplu de ce e nevoie, ce poate face omul și că poate spune nu.",
        q: "Îl face materialul pe om să se simtă vinovat, rușinat sau dator ca să facă ce i se cere („o mamă bună ar veni”, „numai tu n-ai plătit”, „ne dezamăgești”) ori nu-i lasă loc să spună nu („nu accept un refuz”)? O nevoie adevărată, spusă simplu, e în regulă. DA dacă nu există așa ceva.",
      },
    },
  },
  r32: {
    name: "Nu îi spui omului ceva despre el",
    platit: true,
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
    platit: true,
    bad: "Are un buton fals sau un „înainte și după” la corp",
    la: R_ADS,
    by: "judecat",
    ev: "regulă de platformă",
    stop: true,
    src: "TikTok și Google resping butoanele care nu merg și comparațiile „înainte și după” la corp. Meta și-a schimbat regula despre „înainte și după” în iulie 2026, iar pagina ei nu e limpede: citește-o în ziua în care publici.",
    link: "https://ads.tiktok.com/resources/help/article/tiktok-ads-policy-misleading-and-false-content?lang=en",
    citit: R_READ,
    fix: "Scoate butoanele și semnele de redare desenate. La corp, arată produsul și cum se folosește, nu un „înainte și după”, nici cu poze adevărate, nici făcut cu AI.",
    why: "Platforma respinge reclama sau o arată mai puțin.",
    q: "Apare vreun buton, semn de redare, fereastră sau notificare desenată care nu face nimic, ori o comparație „înainte și după” pentru corp, piele sau slăbit? DA dacă nu apare niciuna.",
  },
  r34: {
    name: "Eticheta de reclamă și de AI",
    bad: "Lipsește eticheta de reclamă sau de AI",
    la: [...R_ADS, "poza-produs"],
    by: "om",
    ev: "lege",
    src: "Legea 363/2007, anexa 1, punctele 11 și 22: reclama mascată e interzisă, și când produsul a fost dat cadou. Regulamentul (UE) 2024/1689, art. 50, din 2 august 2026: ce pare real și e făcut cu AI se spune vizibil; orientările C/2026/6005 scutesc fundalul produsului adevărat și desenul vădit. TikTok cere eticheta și când îți lauzi firma. La Meta, eticheta AI poate sta într-un meniu, deci o scrii și pe imagine.",
    link: "https://publications.europa.eu/resource/celex/52026XC06005",
    citit: "2026-12-25",
    fix: "La publicare, pornește eticheta de reclamă a platformei. Unde un om, o voce sau o imagine par reale, dar sunt făcute cu AI, pornește și eticheta AI și scrie chiar pe ele, de la început: „creat cu AI”. Poți adăuga ce e real: „rochia e fotografiată la noi”. Produsul adevărat pe un fundal schimbat cu AI și desenul vădit, de obicei, nu cer eticheta AI.",
    why: "Omul are dreptul să știe când i se vinde ceva și ce nu e real. Te ajută și pe tine: pe Facebook și Instagram, postarea cu etichetă AI se recomandă ca oricare, iar cea fără, nu.",
  },
  r35: {
    name: "Se vede cine vinde",
    bad: "Nu se vede cine vinde",
    la: R_PAGES,
    by: "numarat",
    ev: "lege",
    stop: true,
    src: "Ordinul ANPC 225/2023: numele firmei, codul unic, numărul din registru și adresa se văd de la primul contact. Legea 365/2002, art. 5: telefonul și emailul stau și ele la vedere, tot timpul, pe site. Fogg și colab., CHI, 2001 (1.410 oameni): adresa și telefonul sunt printre lucrurile care dau cea mai multă încredere.",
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
    fix: "Scrie lângă preț ziua în care ajunge comanda („ajunge vineri, 8 ianuarie”), în câte zile se poate returna și cine plătește returul.",
    why: "Omul nu poate atinge produsul și se teme că rămâne cu el.",
  },
  r37: {
    name: "Drepturile din lege nu sunt cadouri",
    bad: "Un drept din lege e dat drept cadou",
    la: R_SELLS,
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
    la: rNot(R_ALL, "reclama-text", "reclama-google"),
    by: "om",
    ev: "lege",
    src: "Codul civil, art. 73: omul poate interzice folosirea chipului și a vocii lui. Regulamentul (UE) 2016/679, art. 7: dovada acordului o păstrezi tu. TikTok și Meta: muzica din aplicație nu are drept de reclamă, în afară de biblioteca lor pentru firme. YouTube: sunetele din biblioteca Shorts sunt pentru uz personal. La muzica făcută cu AI, dreptul pentru firme depinde de plan.",
    link: "https://legeaz.net/noul-cod-civil/art-73-dreptul-la-propria-imagine-respectul-vietii-private-si-al-demnitatii-persoanei-umane-respectul-datorat-fiintei-umane-si-drepturilor-ei-inerente",
    citit: "2026-12-25",
    fix: "Cere acordul în scris, cu cuvântul „reclamă” în el. Ia muzica din biblioteca pentru firme a aplicației în care publici: dreptul dintr-o aplicație nu trece, de obicei, în alta.",
    why: "Un like, o etichetare sau o comandă nu sunt un acord.",
    fel: {
      altceva: {
        name: "Ai acordul oamenilor din imagine",
        bad: "Nu e confirmat acordul oamenilor din imagine",
        src: "Codul civil, art. 73: omul poate interzice folosirea chipului și a vocii lui. Regulamentul (UE) 2016/679, art. 7: dovada acordului o păstrezi tu. O poză luată de pe internet are de obicei un autor.",
        fix: "Cere acordul celor care se văd, înainte să arăți imaginea. La copii, cere-l părinților.",
        why: "Că cineva s-a lăsat pozat nu înseamnă că vrea să fie arătat peste tot.",
      },
    },
  },
  r39: {
    name: "Reclama și pagina spun același lucru",
    bad: "Nu e confirmat că pagina arată același lucru",
    la: R_ADS,
    by: "om",
    ev: "regulă de platformă",
    src: "Meta, TikTok și Google verifică și pagina la care duce reclama: același produs, același preț, aceeași reducere, produsul în stoc. La Meta, plângerile repetate pot duce la restrângerea contului. Bai, Wang, Ren și Grewal, Marketing Science, 2026 (rezumat; un test pe Douyin, în China): povestea din reclamă, dusă mai departe pe pagină, a ridicat cumpărarea de la 1,51% la 2,05%; doar una din două n-a ajutat.",
    link: "https://transparency.meta.com/policies/ad-standards/",
    citit: "2026-12-25",
    fix: "Deschide pagina de pe telefon și compară: produsul, prețul, reducerea, stocul. Dacă reclama spune o poveste, pagina începe cu ea. După ce pornește, apasă pe ea și vezi unde duce: platforma o poate trimite în altă parte.",
    why: "Omul care găsește altceva decât i s-a promis pleacă și se plânge.",
  },
  r40: {
    name: "„Eco” doar cu un fapt dovedit",
    bad: "Lauda despre mediu nu are un fapt lângă ea",
    la: R_SELLS,
    by: "numarat",
    ev: "lege",
    stop: true,
    src: "Legea 363/2007, anexa 1, practici înșelătoare, punctele 28–31, aplicate din 27 septembrie 2026: laudele generale despre mediu, fără o performanță recunoscută, sunt interzise; la fel „neutru” prin compensare și siglele „eco” desenate de firmă. Un fapt exact rămâne permis.",
    link: "https://www.rubinian.com/legea-363-2007-combaterea-practicilor-incorecte-ale-comerciantilor",
    citit: R_READ,
    fix: "Pune un fapt în locul laudei: care parte, cât la sută, cine a certificat.",
    why: "„Cutia e din carton 100% reciclat” spune ceva. „Prietenos cu mediul” nu spune nimic.",
  },
  r41: {
    name: "Produsul are voie pe platformă",
    bad: "Produsul poate fi interzis pe platformă",
    la: [...R_ADS, ...R_SEARCH],
    by: "judecat",
    ev: "regulă de platformă",
    stop: true,
    src: "Meta și TikTok, 22 decembrie 2026: interzise tutunul, armele, produsele pentru plăcere sexuală și, la noi, medicamentele cu rețetă; suplimentele, slăbirea și alcoolul, doar către adulți. Legea română: țigările electronice nu se promovează pe internet (Legea 201/2016, art. 20), iar spirtoasele, doar în presă, la radio și la TV (Legea 148/2000, art. 13^1). ChatGPT nu primește alcool, pariuri, matrimoniale și politică.",
    link: "https://transparency.meta.com/policies/ad-standards/",
    citit: R_READ,
    fix: "Caută întâi categoria ta în regulile platformei, înainte de buget. La suplimente, slăbire, vin și bere, arată reclama numai celor peste 18 ani. La băuturi spirtoase, locul ei e în presa scrisă, la radio și la televizor.",
    why: "O categorie interzisă îți poate închide contul, orice ai scrie în text.",
    q: "Ce fel de produs e? NU dacă e tutun, nicotină, țigară electronică, armă, drog, produs pentru plăcere sexuală, medicament cu rețetă, băutură spirtoasă (legea română nu lasă reclama la ea pe internet) sau cutie-surpriză care promite lucruri scumpe, ori dacă scrie „doar pentru cercetare” lângă doze pentru oameni. DA pentru restul. La supliment, slăbit, vin, bere, medicament fără rețetă sau dispozitiv medical, spui la „de_ce” că reclama merge numai către 18+ și poate cere acte; la un loc de muncă, o locuință sau un credit, că pe Facebook și Instagram se declară la categorii speciale.",
    fel: {
      "reclama-google": {
        name: "Produsul are voie în reclamele Google",
        bad: "Produsul poate fi interzis la Google",
        src: "Regulile Google Ads, citite la 22 decembrie 2026: nu primesc tutun, țigări electronice, arme, artificii, explozibili, droguri, marfă contrafăcută, acte false, recenzii sau urmăritori cumpărați și programe de spionat pe cineva. Medicamentele cu rețetă cer aprobare. Alcoolul are voie la Google în România, cu condiții, dar Legea 148/2000, art. 13^1, lasă reclama la băuturi spirtoase doar în presa scrisă, la radio și la televizor. Jocurile de noroc cer licență și aprobarea lui Google. Un credit se dă pe cel puțin 61 de zile, iar pagina lui arată termenele, dobânda cea mai mare și un exemplu de cost. Lista nu e completă.",
        link: "https://support.google.com/adspolicy/answer/6008942?hl=en",
        fix: "Caută întâi categoria ta în regulile Google Ads. La vin, bere, medicamente, credite și jocuri de noroc, citește ce condiții sunt. La băuturi spirtoase, locul reclamei e în presa scrisă, la radio și la televizor.",
        why: "O categorie interzisă îți poate opri contul, orice ai scrie în titluri.",
        q: "Ce fel de produs sau serviciu e? NU dacă e tutun, nicotină, țigară electronică, armă, muniție, artificii, exploziv, drog, medicament cu rețetă, băutură spirtoasă (Google o primește, dar legea română nu lasă reclama la ea pe internet), marfă contrafăcută, act fals, lucrare școlară făcută pentru altcineva, recenzii sau urmăritori de vânzare, intrat în conturi străine ori urmărit pe cineva fără știrea lui. Un detectiv are voie. DA pentru restul. La vin, bere, supliment, produs de slăbit, medicament fără rețetă, joc de noroc, credit, investiție sau produs pentru adulți, spui la „de_ce” că Google are condiții pentru el.",
      },
    },
  },
  r42: {
    name: "Scris normal, fără strigăte",
    bad: "Textul strigă",
    la: [...R_ADS, "pagina-produs", ...R_ANY],
    by: "numarat",
    ev: "regulă de platformă",
    src: "Google Ads și TikTok nu permit cuvinte întregi cu majuscule, semne repetate („!!!”) sau simboluri puse în loc de litere. Meta scrie că oamenii le leagă de spam.",
    link: "https://support.google.com/adspolicy/answer/14847994?hl=en",
    citit: R_READ,
    fix: "Scrie ca într-o propoziție obișnuită, cu literă mare doar la început și un singur semn la final.",
    why: "„REDUCERI!!!” arată a spam. „Reduceri de 20% până duminică” spune ceva.",
    fel: {
      altceva: {
        ev: "practică",
        src: "Practică: un text numai cu majuscule și cu „!!!” seamănă cu mesajele de care oamenii se feresc. Meta scrie, despre numele de produse, că oamenii pot lega majusculele de spam. Un titlu scurt cu majuscule e în regulă.",
        link: null,
        fix: "Scrie ca într-o propoziție obișnuită, cu un singur semn la final.",
        why: "Când totul strigă, nu se mai vede ce e important.",
      },
    },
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
    fix: "Scrie în scenariu ce apare pe ecran: numele lucrului, folosul și ce să facă omul, fiecare în câteva cuvinte. Pune scris doar ce nu se vede deja, nu toată vorba.",
    why: "Mulți se uită fără sunet. Dacă folosul e doar rostit, ei nu-l află.",
    q: "Scenariul spune ce text apare pe ecran, iar din textul acela și din ce se vede se înțeleg, fără sunet, produsul, folosul și ce să facă omul? DA dacă toate trei se înțeleg mut: folosul și cererea scrise, produsul scris sau arătat limpede. NU dacă unul e doar rostit; spune care.",
  },
  r45: {
    name: "Fără like sau comentariu la schimb",
    bad: "Cere like sau comentariu la schimb",
    la: R_ADS,
    by: "numarat",
    ev: "regulă de platformă",
    stop: true,
    src: "Facebook, „engagement bait”: postările care cer like, distribuire, etichetare sau un cuvânt anume în comentarii sunt arătate mai rar. Regulile pentru pagini și grupuri interzic concursurile în care trebuie să distribui sau să etichetezi pe alții. LinkedIn interzice cu totul concursurile și tombolele și coboară „comentează DA”. Meta spune că la reclame nu ajută.",
    link: "https://www.facebook.com/business/help/259911614709806",
    citit: "2026-12-25",
    fix: "Scrie prețul și linkul direct în postare. Dacă vrei comentarii, pune o întrebare la care omul chiar are ce răspunde. Un concurs îl ții pe Instagram, pe Facebook sau pe site, cu regulament, nu pe LinkedIn.",
    why: "Strângi reacții de la cine vrea premiul, nu de la cine vrea produsul.",
  },
  r46: {
    name: "Nota stă lângă numărul de recenzii",
    bad: "Nota nu spune din câte recenzii vine",
    la: R_WORDS,
    by: "numarat",
    ev: "studiu",
    src: "Watson, Pocheptsova Ghosh și Trusov, Journal of Marketing, 2018 (7 studii, citit rezumatul): oamenii cântăresc nota împreună cu numărul de recenzii. Powell și colab., Psychological Science, 2017: iau uneori numărul mare drept calitate, deși nu e. Google, „Review snippet”, 2026: stelele despre propria firmă, puse pe site-ul ei, nu apar în rezultate, nici printr-un widget; cele despre un produs pot apărea.",
    fix: "Scrie-le împreună: „4,8 din 5, din 212 recenzii”. Dacă sunt puține, spune câte. Pe site, strânge note la fiecare produs: cele despre propria firmă nu aduc stele în Google.",
    why: "O notă singură ascunde câți oameni au votat. Poate fi din trei păreri.",
  },
  r47: {
    name: "Titlurile și descrierile încap la Google",
    bad: "Un titlu sau o descriere nu încape la Google",
    la: R_SEARCH,
    by: "numarat",
    ev: "regulă de platformă",
    stop: true,
    src: "Google Ads, „About responsive search ads”: titlul are cel mult 30 de caractere, iar descrierea cel mult 90 („support up to 30 characters”, „up to 90 characters each”). Limita e aceeași în orice limbă. Numărăm și spațiile, iar ă, â, î, ș și ț câte unul.",
    link: "https://support.google.com/google-ads/answer/7684791?hl=en",
    citit: R_READ,
    fix: "Scoate întâi vorbele care nu spun nimic („acum”, „de calitate”, „pentru tine”). Dacă tot nu încape, împarte ideea în două titluri.",
    why: "Google nu primește un rând mai lung, deci reclama nu pornește.",
  },
  r48: {
    name: "Sunt destule titluri și descrieri",
    bad: "Sunt prea puține titluri sau descrieri",
    la: R_SEARCH,
    by: "numarat",
    ev: "regulă de platformă",
    stop: true,
    src: "Google Ads, „About responsive search ads”: cel puțin 3 titluri și 2 descrieri, cel mult 15 și 4. Cu cât sunt mai multe și mai diferite, cu atât Google are din ce alege. Pragul de 8 titluri și 3 descrieri e al nostru.",
    link: "https://support.google.com/google-ads/answer/7684791?hl=en",
    citit: R_READ,
    fix: "Fiecare rând nou spune altceva: ce este, la ce folosește, un fapt, prețul, livrarea, ce face omul.",
    why: "Google alege singur ce titluri vede fiecare om. Din trei, nu are ce alege.",
  },
  r49: {
    name: "Titlurile spun lucruri diferite",
    bad: "Două titluri spun același lucru",
    la: R_SEARCH,
    by: "judecat",
    ev: "practică",
    legi: ["ghicitul-titlurilor"],
    src: "Google Ads, „About Ad Strength”, citită la 22 decembrie 2026: cere titluri și descrieri unice și spune să nu repeți aceleași cuvinte, fraze sau idei. E sfatul platformei; n-am găsit un test făcut de altcineva.",
    fix: "Păstrează-l pe cel mai limpede. În locul celuilalt pune o idee nouă: un fapt, prețul, livrarea, ce face omul.",
    why: "Google pune până la trei titluri unul lângă altul. Dacă spun același lucru, ai pierdut un loc.",
    q: "Grupează titlurile după ideea lor, nu după cuvinte: „Rucsac încăpător” și „Mult loc în rucsac” sunt aceeași idee. NU dacă măcar două titluri spun același lucru cu alte vorbe; citează-le pe amândouă, despărțite cu „ / ”. DA dacă fiecare aduce altceva.",
  },
  r50: {
    name: "Cuvintele căutate apar în câteva titluri, nu în toate",
    bad: "Cuvintele căutate nu stau bine în titluri",
    la: R_SEARCH,
    by: "numarat",
    ev: "studiu",
    legi: ["ecoul-interogarii"],
    src: "Yue, Patel și Roehrig, World Wide Web Conference, 2010 (439.246 de clicuri pe Google, pe rezultate obișnuite, nu pe reclame): vorba căutată a ajutat puțin în titlu și aproape deloc în descriere. Google Ads, „About responsive search ads” și „About Ad Strength”, citite la 22 decembrie 2026, cer același lucru, cu titluri cât mai diferite. Pragul „în cel mult două din trei titluri” e al nostru.",
    fix: "Pune cuvintele căutate, spuse firesc, în 2–4 titluri. Restul titlurilor spun altceva.",
    why: "Omul se uită după vorbele pe care le-a căutat. Dacă le vede în fiecare titlu, nu află nimic în plus.",
  },
  r51: {
    name: "Măcar un titlu spune un fapt despre ce vinzi",
    bad: "Niciun titlu nu spune un fapt",
    la: R_SEARCH,
    by: "judecat",
    ev: "practică",
    src: "Google Ads, „Write successful text ads”, citită la 22 decembrie 2026: spune ce te face diferit. Legea „Cuvintele concrete” din atlas: ajută, dar puțin. N-am găsit un test independent pe titluri din căutare.",
    fix: "Scrie într-un titlu ceva ce omul poate verifica: mărimea, materialul, locul, programul, câți ani de garanție.",
    why: "În lista de rezultate, multe reclame zic „calitate” și „prețuri bune”. Un fapt te deosebește.",
    q: "Citează titlul care spune un fapt despre produs sau serviciu, ceva ce omul poate verifica: mărime, material, loc, program, termen, ce e inclus. „De calitate”, „profesionist”, „cel mai bun” și „prețuri mici” nu sunt fapte. DA dacă există cel puțin un astfel de titlu.",
  },
  r52: {
    name: "Prețul sau oferta apare într-un titlu",
    bad: "Prețul lipsește din titluri",
    la: R_SEARCH,
    by: "numarat",
    ev: "practică",
    src: "Google Ads, „Write successful text ads”, citită la 22 decembrie 2026: pune prețul, oferta și ce ai doar tu, ca omul să aibă după ce hotărî. E sfatul platformei și nu dă nicio cifră.",
    fix: "Scrie într-un titlu prețul întreg sau oferta, exact cum e pe pagină.",
    why: "Cine vede prețul știe la ce se duce. Cine nu și-l permite apasă mai rar, iar tu plătești clicurile.",
  },
  r53: {
    name: "Măcar un titlu spune ce să facă omul",
    bad: "Niciun titlu nu spune ce să facă omul",
    la: R_SEARCH,
    by: "numarat",
    ev: "practică",
    src: "Google Ads, „Write successful text ads”, citită la 22 decembrie 2026: spune limpede pasul următor. Pe reclame TV, cele care cereau un pas anume au adus mai multe vizite în minutele de după (Liaukonyte, Teixeira și Wilbur, Marketing Science, 2015).",
    fix: "Adaugă un titlu cu pasul următor: „Alege mărimea pe site”, „Cere o ofertă”, „Programează o vizită”.",
    why: "Cine a căutat e gata să facă ceva. Spune-i ce poate face dacă apasă.",
  },
  r54: {
    name: "Fiecare titlu se înțelege singur",
    bad: "Un titlu nu se înțelege singur",
    la: R_SEARCH,
    by: "judecat",
    ev: "regulă de platformă",
    src: "Google Ads, „About responsive search ads”: titlurile și descrierile pot apărea în orice ordine și nu toate odată („may appear in any order”). „Style and spelling”: un rând care nu are sens nu e primit.",
    link: "https://support.google.com/adspolicy/answer/14848297?hl=en",
    citit: R_READ,
    fix: "Rescrie-l ca un gând întreg, fără „și”, „de aceea” sau „acesta” legate de alt rând.",
    why: "Google amestecă rândurile. Un titlu care continuă altul ajunge singur pe ecran.",
    q: "Citește fiecare titlu și fiecare descriere ca și cum ar fi singure pe ecran, apoi lângă altele alese la întâmplare. NU dacă măcar un rând n-are sens fără altul sau spune ceva greșit lângă altul; citează-l. DA dacă toate stau singure.",
  },
  r55: {
    name: "Scris cum cere Google",
    bad: "Ceva din text nu e primit de Google",
    la: R_SEARCH,
    by: "numarat",
    ev: "regulă de platformă",
    stop: true,
    src: "Google Ads, „Editorial”: fără cuvinte cu majuscule („FLOWERS”), semne repetate („flowers!!”), emoji, simboluri în loc de litere, spații lipsă sau în plus („Sale,buy flowers”), cuvinte repetate fără rost, număr de telefon, text tăiat sau „click aici”. „Clickbait ads”: fără „n-o să-ți vină să crezi”. Un cod de reducere, o prescurtare sau o marcă pot rămâne cu majuscule.",
    link: "https://support.google.com/adspolicy/answer/6021546?hl=en",
    citit: R_READ,
    fix: "Scrie rândul ca pe o propoziție obișnuită, fără repetări și fără semne puse ca să atragă atenția.",
    why: "Google respinge rândul, iar reclama poate sta pe loc până îl schimbi.",
  },
  r56: {
    name: "Pagina pe care o deschide spune același lucru",
    bad: "Pagina spune altceva decât reclama",
    la: R_SEARCH,
    by: "om",
    ev: "regulă de platformă",
    src: "Google Ads, „Unavailable offers”: nu e voie să promiți un produs, un preț sau o ofertă pe care omul nu le găsește ușor pe pagină și nici un produs care nu e în stoc. „Destination requirements”: pagina trebuie să meargă, și pe telefon.",
    link: "https://support.google.com/adspolicy/answer/15937063?hl=en",
    citit: R_READ,
    fix: "Deschide pagina de pe telefon și compară: produsul, prețul, reducerea, stocul. Dacă AI Max e pornit, vezi și unde mai trimite Google: poate alege altă pagină de pe site. Repară pagina sau reclama.",
    why: "Omul care găsește altceva decât i s-a promis pleacă, iar clicul l-ai plătit.",
  },
  r57: {
    name: "O singură idee de ținut minte",
    bad: "Sunt prea multe idei deodată",
    la: R_ANY,
    by: "judecat",
    ev: "practică",
    src: "Rogers și Lasky-Fink, Boston Globe, 2020, și Behavioral Scientist, 2023: același e-mail, trimis la 7.002 oameni, a adus 4,8% răspunsuri când avea 49 de cuvinte și 2,7% când avea 127. E povestit de autori; n-am găsit articolul într-o revistă de știință. Câte idei încap n-a măsurat nimeni: „una” e practică.",
    fix: "Scrie într-o propoziție ce vrei să țină minte omul. Ce n-o ajută, scoți sau trimiți altă dată.",
    why: "Când toate par importante, omul nu știe pe care s-o țină minte.",
    q: "Spune în cel mult 10 cuvinte ce ar trebui să țină minte omul. NU dacă materialul împinge la fel de tare două lucruri fără legătură între ele; citează-l pe al doilea. La un meniu, un program sau o listă, DA dacă tot ce e acolo răspunde la aceeași întrebare. La un nume, DA dacă spune un singur lucru.",
  },
  r58: {
    name: "Un singur pas următor, limpede",
    bad: "Nu e limpede ce are de făcut omul",
    la: R_ANY,
    by: "judecat",
    ev: "practică",
    legi: ["cere-pasul", "taie-randuri"],
    src: "Liaukonyte, Teixeira și Wilbur, Marketing Science, 2015, dar pe reclame TV: cele care cereau un pas anume au adus mai multe vizite în minutele de după. La mesaje, discursuri sau afișe n-am găsit un test, deci aici e practică.",
    fix: "Încheie cu o singură cerere: ce face omul, unde și până când. De pildă: „Răspunde-mi până joi cu ora care ți se potrivește.”",
    why: "Cine e de acord are nevoie să știe ce face acum. Două cereri se încurcă între ele.",
    q: "La CE VREA AUTORUL scrie ce ar trebui să facă omul după; dacă nu scrie nimic, o scoți din material. Se înțelege ce are de făcut, un singur lucru, ușor de făcut pe loc? NU dacă cererea lipsește, e ascunsă, vine abia la coada unui mesaj lung sau sunt mai multe la fel de tari. NA dacă materialul doar informează, urează sau numește ceva și nu trebuie să ceară nimic.",
  },
  r59: {
    name: "Omul are tot ce-i trebuie ca să facă pasul",
    bad: "Lipsește ceva ce omul trebuie să știe",
    la: R_ANY,
    by: "judecat",
    ev: "practică",
    src: "Practică. Legea „Fricțiunea” din atlas ține în studii: un pas în plus schimbă ce fac oamenii. Studiile ei sunt pe comenzi și abonamente, nu pe mesaje.",
    fix: "Adaugă ce lipsește: când, unde, cât costă, cât durează, pe cine întreabă.",
    why: "Dacă trebuie să mai întrebe ceva, omul amână și poate uita.",
    q: "Citește ca omul căruia îi e făcut materialul. Ce ar trebui să mai întrebe înainte să facă pasul: când, unde, cât costă, cât durează, cine e, cum ajunge, până când? NU dacă lipsește ceva fără de care nu poate face pasul; citează cererea și spune la „de_ce” ce lipsește. NA dacă nu i se cere nimic.",
  },
  /* de aici în jos: regulile scoase din legile despre oferte, măsurat, căutare, mesaje și discuții */
  r60: {
    name: "Prețul pe zi stă lângă prețul întreg",
    bad: "Prețul pe zi ascunde cât plătește omul",
    la: R_WORDS,
    by: "numarat",
    ev: "lege",
    stop: true,
    legi: ["lei-pe-zi"],
    src: "Legea 363/2007, art. 7 alin. (4) lit. c): prețul cu toate taxele e o informație esențială; cine o ascunde sau o spune neclar îl înșală pe om. Hershfield, Shu și Benartzi, Marketing Science, 2020 (8.931 de oameni, într-o aplicație de economisit): „5 dolari pe zi” au acceptat 29,9%, aceeași sumă spusă pe lună, 7,1%.",
    link: "https://www.rubinian.com/legea-363-2007-combaterea-practicilor-incorecte-ale-comerciantilor",
    citit: R_READ,
    fix: "Scrie întâi cât plătește omul cu totul, apoi suma pe zi: „365 de lei pe an, adică 1 leu pe zi”.",
    why: "Suma pe zi pare mică tocmai fiindcă nu se vede cât se adună.",
  },
  r61: {
    name: "Totalul e scris, nu lăsat la adunat",
    bad: "Omul trebuie să adune singur prețul",
    la: rNot(R_WORDS, "reclama-google"),
    by: "numarat",
    ev: "practică",
    legi: ["taxe-desprinse", "plusul-afisat"],
    src: "Morwitz, Greenleaf și Johnson, Journal of Marketing Research, 1998: cu prețul împărțit în două, oamenii și-au amintit un total mai mic. Köcher și colab., Marketing Letters, 2024 (138.026 de vizitatori ai unui magazin de haine): când lângă setul mare scria doar diferența, l-au luat ceva mai mulți. Fără total se poate vinde mai mult; tocmai de aceea îl scrii.",
    fix: "Scrie întâi totalul, apoi bucățile: „1.050 de lei: masa 900, montajul 150”. La varianta mai mare, scrie totalul și, lângă el, diferența.",
    why: "Cine adună singur greșește ușor și află suma adevărată abia la plată.",
  },
  r62: {
    name: "Prețul e arătat, nu lăudat",
    bad: "Lauzi prețul în loc să-l arăți",
    la: R_WORDS,
    by: "numarat",
    ev: "practică",
    legi: ["cifra-indrazneata", "scump-si-bun"],
    src: "Maaravi, Ganzach și Pazy, Journal of Personality and Social Psychology, 2011, al treilea experiment (92 de oameni, o negociere pentru un apartament): „e un preț corect”, scris lângă o cerere exagerată, i-a făcut pe cumpărători să ofere mai puțin; lângă o cerere obișnuită n-a schimbat nimic. Pe texte de vânzare n-am găsit un test.",
    fix: "Scrie suma și ce intră în ea: „149 de lei, cu husă și livrare”. Lauda o scoți.",
    why: "Oricine vinde spune că are preț bun. Suma și ce primești pentru ea se pot verifica.",
  },
  r63: {
    name: "Procentul spune din câți oameni vine",
    bad: "Procentul nu spune din câți oameni vine",
    la: R_WORDS,
    by: "numarat",
    ev: "studiu",
    legi: ["blestemul-castigatorului"],
    src: "Kohavi și colab., Econ Journal Watch, 2026 (peste 7 milioane de oameni): un buton de pe un site, care la primul test, cu 919 vizite, adusese +55% clicuri, refăcut la scară mare a adus vreo 0,2%, poate zero. Că la „9 din 10 cliente” e la fel e părerea noastră.",
    fix: "Scrie lângă procent numărul: „din 212 cliente, 187 au comandat din nou”. Spune și din cine l-ai socotit: din toți sau doar din cei care au răspuns. Dacă au fost puțini, spune-o.",
    why: "Din puțini oameni iese ușor un procent mare, din noroc. Iar unul socotit doar din cei care au răspuns arată mai bine decât e.",
  },
  r64: {
    name: "Codul de reducere are condițiile lângă el",
    bad: "Codul de reducere n-are nicio condiție scrisă",
    la: rNot(R_WORDS, "reclama-google"),
    by: "numarat",
    ev: "lege",
    legi: ["cod-nefolosit"],
    src: "Legea 365/2002, art. 6 alin. (2) lit. c): la reduceri, premii și cadouri, condițiile trebuie să fie ușor de găsit și spuse limpede.",
    link: "https://legeaz.net/legea-365-2002-comertului-electronic/articolul-6-furnizarea-serviciilor-societatii-informationale",
    citit: R_READ,
    fix: "Scrie până când merge codul, la ce și de la ce sumă. Dacă merge oricând, la orice, spune și asta.",
    why: "Cine află abia la plată că nu merge pleacă supărat.",
  },
  r65: {
    name: "După „pentru că” vine un motiv adevărat",
    bad: "„Pentru că” nu aduce niciun motiv",
    la: R_WORDS,
    by: "numarat",
    ev: "practică",
    legi: ["pretext-gol"],
    src: "Langer, Blank și Chanowitz, 1978 (120 de oameni la un copiator): motivul gol a mers doar la o rugăminte mică. Folkes, 1985, a repetat testul de două ori și n-a găsit nicio diferență sigură. Pe texte de vânzare n-am găsit un test.",
    fix: "Pune motivul adevărat: „Cerem avans 30%, pentru că tăiem lemnul pe măsura ta.” Dacă n-ai unul, taie vorba.",
    why: "„Pentru că meriți” s-ar potrivi oriunde, deci nu spune nimic.",
  },
  r66: {
    name: "Cuvinte întregi, nu prescurtări de chat",
    bad: "Scrii prescurtat, ca pe chat",
    la: R_WORDS,
    by: "numarat",
    ev: "studiu",
    legi: ["prescurtari"],
    src: "Fang, Zhang și Maglio, Journal of Experimental Psychology: General, 2025 (opt studii, 5.306 oameni; citit rezumatul): cine scrie prescurtat pare mai puțin sincer și primește mai rar răspuns. Au fost discuții între oameni, nu între o firmă și un client.",
    fix: "Scrie cuvintele întregi, mai ales în primul mesaj și când ceri ceva.",
    why: "O prescurtare pare să spună că omul nu merita efortul.",
  },
  r67: {
    name: "Reamintești doar ce a început omul",
    bad: "O ofertă se dă drept reamintire",
    la: R_ANY,
    by: "numarat",
    ev: "lege",
    legi: ["reamintirile", "reamintire-grabita"],
    src: "Legea 365/2002, art. 6 alin. (2) lit. a): un mesaj comercial trebuie să se vadă limpede că e comercial. O reamintire adevărată ajută puțin: un SMS despre un vaccin a adus cam doi oameni în plus la sută (Milkman și colab., PNAS, 2022, 689.693 de oameni).",
    link: "https://legeaz.net/legea-365-2002-comertului-electronic/articolul-6-furnizarea-serviciilor-societatii-informationale",
    citit: R_READ,
    fix: "Spune din primul rând ce ai de oferit. „Reamintire” păstrezi pentru o programare, o plată sau un colet.",
    why: "Cine deschide crezând că a uitat ceva și găsește o ofertă nu te mai crede data viitoare.",
  },
  r68: {
    name: "Mesajul cu oferte spune cine scrie și cum se oprește",
    bad: "Mesajul cu oferte n-are o ieșire",
    la: R_ANY,
    by: "numarat",
    ev: "lege",
    legi: ["newsletter-rar"],
    src: "Legea 506/2004, art. 12: oferte prin e-mail, SMS sau WhatsApp trimiți doar cui a spus „da” dinainte. Doar pe e-mail poți scrie și unui client, despre lucruri asemănătoare, dacă a putut refuza de la început; client e și cine are un cont gratuit care duce la o ofertă cu plată (Curtea UE, C-654/23). Nu ascunzi cine ești și dai o adresă de oprire. Twilio: la noi, la un SMS cu nume în loc de număr nu se poate răspunde.",
    link: "https://www.rubinian.com/legea-506-2004-prelucrarea-datelor-personale-protectia-vietii-private-comunicatii-electronice",
    citit: "2026-12-25",
    fix: "Pune la final cine scrie și cum se oprește: „Nu mai vrei mesaje? Scrie STOP.” La un SMS trimis cu numele firmei nu se poate răspunde, deci dai un telefon sau un link. Pe WhatsApp și SMS scrii doar cui a cerut oferte acolo.",
    why: "Cine nu găsește ieșirea se supără, iar pentru oferte trimise fără acord legea dă amenzi mari.",
  },
  r69: {
    name: "Mesajul care cere ceva e scurt",
    bad: "Mesajul e prea lung pentru ce cere",
    la: R_ANY,
    by: "numarat",
    ev: "practică",
    legi: ["taie-randuri"],
    src: "Rogers și Lasky-Fink, Boston Globe, 2020: un e-mail cu un chestionar, trimis la 7.002 oameni. Au intrat în el 4,8% dintre cei care l-au primit cu 49 de cuvinte și 2,7% dintre cei care l-au primit cu 127. E povestit de autori, nu publicat într-o revistă de știință. Pragul de 120 de cuvinte e al nostru.",
    fix: "Pune cererea în primul rând, cu termenul ei. Apoi taie tot ce nu-l ajută pe om să răspundă.",
    why: "Omul ocupat se uită o clipă. Dacă nu vede repede ce vrei, amână.",
  },
  r70: {
    name: "La telefon spui din prima cine ești și că vinzi ceva",
    bad: "Nu spui de la început cine sună și că vinzi ceva",
    la: R_ANY,
    by: "numarat",
    ev: "lege",
    stop: true,
    legi: ["apel-recitat"],
    src: "OUG 34/2014, art. 8 alin. (5) și (6): cine sună ca să vândă spune la începutul discuției cine este și că apelul e comercial, iar omul e legat abia după ce semnează oferta sau își trimite acordul în scris. Legea 506/2004, art. 12: pentru oferte la telefon îți trebuie acordul lui dinainte.",
    link: "https://www.rubinian.com/oug-34-2014-drepturile-consumatorilor-contracte-cu-profesionistii",
    citit: R_READ,
    fix: "Începe cu numele tău și al firmei, apoi „vă sun cu o ofertă”. Spune-le cu vorbele tale, nu le citi.",
    why: "Omul care află la mijloc că i se vinde ceva se simte păcălit și închide.",
  },
  r71: {
    name: "Răspunsul spune cine se ocupă și până când",
    bad: "Nu se știe cine se ocupă și până când",
    la: R_ANY,
    by: "numarat",
    ev: "practică",
    legi: ["eu-nu-noi", "viteza-raspunsului"],
    src: "Packard, Moore și McFerran, Journal of Marketing Research, 2018: 211 studenți, puși în locul clientului, au fost mai mulțumiți de răspunsul scris cu „eu” decât de același răspuns scris cu „noi”. La 1.277 de clienți adevărați, „eu” a mers împreună cu mai multe cumpărături, dar asta e o legătură, nu o dovadă. Despre termenul spus de la început n-am găsit un test.",
    fix: "Scrie la persoana întâi, cu o oră sau cu o zi: „Verific la depozit și vă scriu până la 15.” Dacă răspunde un program, spune că e automat și când vine un om.",
    why: "Omul care nu știe când revii întreabă din nou sau pleacă.",
  },
  r72: {
    name: "Cuvinte pe înțelesul oricui",
    bad: "Are cuvinte pe care omul nu le știe",
    la: R_WORDS,
    by: "judecat",
    ev: "studiu",
    legi: ["jargon", "titlu-simplu"],
    src: "Bullock, Colón Amill, Shulman și Dixon, Public Understanding of Science, 2019 (650 de oameni): textele pline de termeni s-au citit mai greu și au fost primite mai rece. Shulman, Markowitz și Rogers, Science Advances, 2024 (30.035 de teste cu titluri de știri): cele simple au strâns doar puțin mai multe clicuri. Nu s-au măsurat vânzări.",
    fix: "Spune ce înseamnă pentru om: „nu se vede prin el”, nu „180 g/m²”. Măsura exactă o pui mai jos, la detalii.",
    why: "Cine dă de un cuvânt pe care nu-l știe își zice că nu e pentru el.",
    q: "Caută cuvinte pe care omul căruia îi e făcut materialul nu le-ar folosi la o cafea: termeni de specialitate, prescurtări, cuvinte englezești, vorbe știute doar de cel care scrie. NU dacă de unul dintre ele depinde să înțeleagă ce i se spune și nu e lămurit pe loc; citează-l. Un cod, un material sau o măsură puse ca detaliu sunt în regulă. DA dacă toate se înțeleg.",
  },
  r73: {
    name: "Răspunsul la o plângere începe cu ce a pățit omul",
    bad: "Răspunsul ar merge sub orice plângere",
    la: R_ANY,
    by: "judecat",
    ev: "studiu",
    legi: ["plangere-ascultata", "replica-publica"],
    src: "Herhausen și colab., Journal of Marketing, 2023 (6.314 plângeri adevărate): oamenii furioși au mulțumit mai des când răspunsul le recunoștea supărarea. Tran și colab., Journal of the Academy of Marketing Science, 2026 (1.198 de oameni): cei care citesc de pe margine ar cumpăra mai degrabă când se vede că firma a înțeles ce s-a întâmplat. S-au măsurat mulțumiri și intenții, nu vânzări.",
    fix: "Începe cu ce i s-a întâmplat lui: „Vaza a ajuns spartă și ați rămas fără cadou.” Dacă e foarte supărat și are dreptate, spune-i întâi asta. Apoi scrie ce faci și până când.",
    why: "O scuză de-a gata îi arată omului că nu l-a citit nimeni.",
    q: "Materialul răspunde cuiva nemulțumit. După salut, una dintre primele două propoziții spune ce a pățit chiar omul acela, iar apoi se vede ce se face pentru el? NU dacă începe cu scuze de-a gata, cu laude despre firmă sau cu vina altcuiva, dacă are ironie ori dacă ar merge sub orice plângere. NA dacă nu răspunde unei plângeri.",
  },
  r74: {
    name: "Omul vede ce variantă i se potrivește",
    bad: "Nu e limpede pentru cine e fiecare variantă",
    la: rNot(R_WORDS, "reclama-google", "reclama-video"),
    by: "judecat",
    ev: "practică",
    legi: ["pachetul-mediu", "momeala-pe-raft"],
    src: "Neumann, Böckenholt și Sinha, Journal of Consumer Psychology, 2016 (142 de rezultate adunate): din trei variante, cea din mijloc e aleasă mai des; ce scrii lângă ele nu s-a testat. O variantă pusă doar ca momeală n-a mișcat sigur alegerea pe un site adevărat (Rafaï și colab., 2022, 146.851 de căutări).",
    fix: "Dă-le tuturor aceleași rânduri și scrie la fiecare pentru cine e: „mică, pentru două persoane”. Pe cea pe care n-ai recomanda-o nimănui, scoate-o.",
    why: "Cine nu știe care i se potrivește amână.",
    q: "Omul are de ales între mai multe variante sau pachete. Scrie la fiecare pentru cine e ori ce are în plus față de cealaltă, cu aceleași rânduri la toate? NU dacă omul nu poate spune care i se potrivește sau dacă una costă cât alta și dă mai puțin; citeaz-o. NA dacă e o singură variantă.",
  },
  r75: {
    name: "Fiecare titlu spune ceva despre ce vinzi",
    bad: "Ai titluri goale, care merg la orice",
    la: R_SEARCH,
    by: "numarat",
    ev: "practică",
    legi: ["titluri-vagi", "cernerea-clicurilor"],
    src: "Aubin Le Quéré și Matias, Scientific Reports, 2025 (8.977 de teste pe un site de articole): cel mai bine au mers titlurile de la mijloc, nici prea vagi, nici cu tot răspunsul în ele. Schlangenotto și Kundisch, ECIS, 2016 (citit rezumatul): la reclame din căutări, îndemnul n-a îmbunătățit neapărat reclama. Pragul, cel mult două titluri doar cu îndemn, e al nostru.",
    fix: "În locul fiecăruia pune un fapt: mărimea, prețul, ziua în care ajunge. Un singur îndemn ajunge.",
    why: "Google arată cel mult trei titluri odată. Unul care merge la orice ocupă locul unuia care spune ce vinzi.",
  },
  /* de aici în jos: ce cer de la 2026 legea și locurile unde apare materialul, plus ce poate spune doar autorul */
  r76: {
    name: "Suplimentul se prezintă fără medic și fără vedetă",
    bad: "Un medic sau o față cunoscută recomandă un supliment ori un tratament",
    la: R_ADS,
    by: "judecat",
    ev: "lege",
    legi: ["autoritate"],
    src: "Codul audiovizualului (Decizia CNA 573/2025), art. 153: la TV și în clipurile la cerere, o vedetă nu prezintă, iar un medic sau un farmacist nu recomandă suplimente, medicamente ori tratamente; în 2026, CNA a cerut scoaterea unor clipuri de pe TikTok și Facebook. Regulamentul (CE) 1924/2006, art. 12: nici foloasele unui supliment nu se sprijină pe sfatul unui doctor anume. La poze și texte, regula CNA e doar un sfat.",
    link: "https://www.anm.ro/_/LEGI%20ORDONANTE/Decizia%20CNA%20573-2025.pdf",
    citit: "2026-12-25",
    fix: "Arată produsul, eticheta și cum se folosește. Dacă ai un medic, lasă-l să explice despre sănătate într-un clip separat, fără marcă, produs sau cod lângă el.",
    why: "CNA poate cere scoaterea clipului, iar banii dați pe colaborare se pierd. Produsul arătat bine rămâne.",
    q: "Se vinde aici un supliment, un medicament sau un dispozitiv medical? Dacă nu, NA. NU dacă îl laudă ori îl recomandă un medic, un farmacist sau un om cunoscut ori dacă marca stă lângă un medic care dă sfaturi. DA dacă nu apare așa ceva; autorul care își arată propriul produs e în regulă.",
  },
  r77: {
    name: "Robotul care stă de vorbă spune că e robot și cum ajungi la un om",
    bad: "Nu se vede că răspunde un robot",
    la: R_ANY,
    by: "judecat",
    ev: "lege",
    legi: ["cunoastere-persuasiunii"],
    src: "Regulamentul (UE) 2024/1689, art. 50 alin. (1) și (5), de la 2 august 2026: omul află de la începutul discuției că vorbește cu un sistem AI, dacă nu e evident. Orientările Comisiei dau ca exemple asistența pentru clienți și comerțul online; răspunsurile automate simple nu intră. Drumul spre un om e sfatul nostru.",
    link: "https://digital-strategy.ec.europa.eu/en/faqs/transparency-obligations-under-article-50-ai-act",
    citit: "2026-12-25",
    fix: "Începe cu: „Sunt asistentul automat al firmei. Îți spun prețuri, program și livrare. Dacă vrei un om, scrie OM.”",
    why: "Omul care știe cu ce vorbește și vede ieșirea rămâne în discuție; cel care află singur se simte păcălit.",
    q: "Materialul e începutul unei discuții duse singure de un program (chat, WhatsApp, telefon)? Dacă nu, sau dacă e doar un „am primit mesajul, revenim”, NA. DA dacă primul mesaj spune că e automat ori se vede limpede; dacă lipsește doar drumul spre un om, răspunzi tot DA și îl propui la „de_ce”. NU dacă are nume și ton de angajat și nicăieri nu spune că e program; citează.",
  },
  r78: {
    name: "Recenzia pe Google se cere la fel de la toți și fără premiu",
    bad: "Recenzia e cerută la schimb sau doar de la mulțumiți",
    la: ["postare", ...R_ANY],
    by: "judecat",
    ev: "regulă de platformă",
    legi: ["recenzia-rea", "goodhart"],
    src: "Google Maps, „Fake engagement” și „Rating manipulation”: fără bani, reduceri sau cadouri pentru o recenzie, nici măcar cinstită; fără cereri doar către cei mulțumiți, fără presiune pe loc, fără normă pentru angajați, fără rugămintea de a scrie numele cuiva. O cerere fără premiu, trimisă tuturor, e permisă.",
    link: "https://support.google.com/contributionpolicy/answer/7400114?hl=en",
    citit: "2026-12-25",
    fix: "Scrie tuturor la fel, după ce au primit lucrul: „Spune-ne cum a fost: ce a mers și ce nu.” Pune linkul și atât.",
    why: "Google poate ascunde recenziile și poate scrie pe profil că a șters unele false. Părerile cerute la fel de la toți rămân și sunt crezute.",
    q: "Materialul cere o recenzie sau o notă? Dacă nu, NA. NU dacă promite ceva la schimb (reducere, cadou, tombolă), cere „5 stele”, întreabă întâi dacă omul e mulțumit, dă textul gata scris sau cere numele angajatului; citează locul. DA dacă cere simplu o părere sinceră. Dacă e pentru propriul site, nu pentru Google, premiul are voie numai când spune că recenzia va scrie asta.",
  },
  r79: {
    name: "Mesajul despre colet nu arată ca o înșelătorie",
    bad: "Mesajul despre colet seamănă cu o înșelătorie",
    la: R_ANY,
    by: "judecat",
    ev: "practică",
    legi: ["cunoastere-persuasiunii"],
    src: "ANCOM, comunicat din 4 august 2026: îi sfătuiește pe oameni să nu apese pe linkuri din SMS-uri despre colete și să se ferească de „24 de ore”, „taxă suplimentară” și „actualizați adresa”. Că mesajul fără ele e crezut mai des e judecata noastră.",
    fix: "Scrie numele firmei, numărul comenzii și ce e în colet: „Vezi coletul în contul tău sau la curier, cu AWB-ul…”. Fără grabă și fără plată prin link.",
    why: "Omul a fost învățat să șteargă exact mesajele care îl grăbesc și îi cer să apese.",
    q: "Materialul e un mesaj despre o comandă, un colet sau o plată? Dacă nu, NA. DA dacă scrie cine îl trimite și ce comandă e, fără grabă și fără plată prin link. NU dacă are link fără nume și număr de comandă, „24 de ore”, „taxă” sau „actualizați adresa”; citează.",
  },
  r80: {
    name: "Imaginea nu pare făcută cu AI",
    bad: "Imaginea pare făcută cu AI",
    la: [...R_IMG, "poza-produs"],
    by: "judecat",
    img: true,
    ev: "studiu",
    legi: ["cunoastere-persuasiunii"],
    src: "Exner, Hartmann, Ding, Zhang și Netzer, Marketing Science, 2026 (rezumatul și varianta de lucru): 4.633 de perechi de reclame-imagine. În medie, cele făcute cu AI n-au avut mai puține clicuri; au bătut reclama omului doar când nu păreau AI. Oamenii bănuiesc AI la culori foarte tari, tonuri reci și poze prea frumoase, nu la o poză clară. S-au numărat clicuri, nu vânzări, pe Taboola, care vinde un generator de reclame.",
    fix: "Potolește culorile, lasă lumina caldă, obișnuită, și un lucru nearanjat. Poza rămâne clară. Arat-o la cinci oameni: dacă trei zic „AI”, refă-o.",
    why: "Omul care bănuiește AI se poate îndoi și de produs, chiar dacă poza e adevărată.",
    q: "Uită-te la imagine ca un om care derulează. Ți se pare făcută cu AI: culori foarte tari, tonuri reci, totul prea frumos și prea aranjat, mâini sau litere ciudate? NU dacă da; spune ce anume trădează și unde. DA dacă pare o poză obișnuită; spune ce o face să pară adevărată. O poză clară și luminoasă nu e, singură, un semn. Nu ghicești cu ce a fost făcută. NA la un desen sau la o grafică asumată.",
  },
  r81: {
    name: "Are un lucru pe care doar tu îl poți spune",
    bad: "Textul s-ar potrivi la oricare concurent",
    la: rNot(R_SELLS, "reclama-google"),
    by: "judecat",
    ev: "practică",
    legi: ["concret"],
    src: "Practică. Google cere și el, în ghidul pentru funcțiile AI din căutare (decembrie 2026), conținut pe care nu-l poate scrie oricine: povestea casei cumpărate fără inspecție, nu „7 sfaturi pentru prima casă”. N-am găsit un test care să măsoare cât vinde.",
    fix: "Pune un detaliu adevărat din atelierul, din drumul sau din pățania ta: ce s-a stricat, ce ai testat, cum faci altfel.",
    why: "Dacă textul merge la orice firmă de alături, omul alege după preț.",
    q: "Acoperă numele firmei. Citează propoziția pe care vecinul care vinde același lucru n-ar putea s-o scrie și el fără să mintă: cum e făcut, o măsură a lui, o pățanie, un loc, o hotărâre a autorului. Prețul singur nu ajunge. DA dacă există cel puțin una. NU dacă tot textul s-ar potrivi la firma de alături; la „de_ce” întrebi ce ar putea spune doar el. NA la un text de sub zece cuvinte.",
  },
  r82: {
    name: "Textul încape acolo unde îl pui",
    bad: "Textul nu încape sau nu e primit pe platforma aleasă",
    la: ["reclama-imagine", "reclama-text"],
    by: "numarat",
    ev: "regulă de platformă",
    legi: ["taie-randuri"],
    src: "ChatGPT: titlul are cel mult 50 de semne, descrierea cel mult 100. LinkedIn: titlul cel mult 200, textul cel mult 3.000; peste 70 și 150 pot fi tăiate. TikTok: linkurile, @ și hashtagurile nu merg în textul unei reclame care nu pornește dintr-o postare. Meta doar recomandă: 50–150 de semne în text, 27 în titlu.",
    link: "https://ads.tiktok.com/resources/help/article/tiktok-auction-in-feed-ads?lang=en",
    citit: "2026-12-25",
    fix: "Pune folosul în primele 40 de semne și taie restul până la limita platformei. Hashtagurile și linkurile ies din textul reclamei.",
    why: "Ce trece de limită e tăiat pe telefon sau nu se poate salva, deci omul nu vede sfârșitul.",
  },
  r83: {
    name: "Nimic nu stă peste preț și butonul de cumpărare",
    bad: "O bulă, o bandă sau o fereastră acoperă butonul",
    la: R_PAGES,
    by: "judecat",
    img: true,
    ev: "practică",
    legi: ["frictiune"],
    src: "Practică: la un magazin verificat, bula de chat și banda de sus acopereau butonul de cumpărare pe telefon. Câștigul reparării nu s-a măsurat. Google spune, în ghidul pentru site-uri folosite de agenți AI (aprilie 2026), să nu fie straturi puse peste butoane.",
    fix: "Ascunde sau mută pe telefon bula de chat, banda și ferestrele. Lasă butonul liber, de cel puțin 44 de pixeli înălțime.",
    why: "Pe telefon, degetul nimerește bula, nu butonul care aduce comanda.",
    q: "Uită-te la capturile de telefon. Stă ceva peste numele produsului, preț sau butonul de cumpărare ori lipit de el: bulă de chat, bandă, fereastră, notificare? NU dacă da; spune ce și unde. DA dacă prețul și butonul sunt libere. NA dacă ele nu se văd în nicio captură.",
  },
  r84: {
    name: "Titlul paginii spune lucrul cu vorbele clientului",
    bad: "Titlul nu spune ce caută clientul",
    la: R_PAGES,
    by: "judecat",
    ev: "studiu",
    legi: ["ecoul-interogarii"],
    src: "Yue, Patel și Roehrig, WWW, 2010 (439.246 de clicuri): vorba căutată, pusă în titlu, aduce puțin mai multe clicuri. Chen și Koudas, arXiv 2610.15033, 2026 (468.037 de citări, SUA, încă neverificat de alți cercetători): asistenții AI citează mai des paginile cu titlul potrivit cu întrebarea. Ajută, dar mai mult contează să fii găsit.",
    fix: "Pune în titlu ce e lucrul, pentru ce și un fapt: „Rucsac pentru laptop de 15 inch, rezistent la ploaie”, nu „Colecția Urban”. O singură dată, firesc.",
    why: "Omul și programele care caută în locul lui se uită după vorbele lor, nu după numele colecției.",
    q: "Uită-te la titlul mare al paginii. Un om care n-a auzit de magazin ar înțelege din el ce e lucrul și ar fi putut scrie vorbele acelea într-o căutare? DA și când numele mărcii stă lângă ele. NU dacă titlul e doar un nume de colecție, o urare sau o laudă; citează-l. NA dacă nu se vede niciun titlu.",
  },
  r85: {
    name: "Postarea e făcută pentru rețeaua ei",
    bad: "Ceva din postare strică pe rețeaua aleasă",
    la: ["postare"],
    by: "judecat",
    ev: "practică",
    src: "Regulile scrise ale rețelelor diferă la link, lungime, hashtaguri și cerere, și se schimbă des. Ce știm acum despre fiecare, cu ziua în care am citit, e la „La zi”.",
    fix: "Potrivește trei lucruri la rețeaua ta: primele cuvinte, locul linkului și cererea. Restul poate rămâne la fel.",
    why: "Un link, un hashtag sau o cerere care ajută pe o rețea poate strica pe alta.",
    q: "Ia doar din lista LA ZI, de mai sus. NU dacă în postare e ceva ce strică pe rețeaua ei (primele cuvinte, linkul, hashtagurile, cererea); citează locul și spune cum se mută. Ce i-ar mai putea adăuga nu e o greșeală. DA dacă nimic nu strică.",
  },
  r86: {
    name: "„Soldări” și „lichidare” sunt la vremea lor",
    bad: "„Soldări” sau „lichidare” nu se poate scrie acum",
    la: R_WORDS,
    by: "numarat",
    ev: "lege",
    stop: true,
    src: "OG 99/2000, art. 18–19 și 22–28, forma la zi afișată de Legislație Juridice.ro: „soldări” și „solduri” sunt pentru marfa de sezon, iarna între 15 ianuarie și 15 aprilie, vara între 1 august și 31 octombrie, cel mult 45 de zile. „Lichidare” se scrie doar în câteva situații, de pildă când închizi magazinul, cu anunț la primărie. Reducerile obișnuite se fac oricând.",
    link: "https://legislatie.juridice.ro/act/a756d35311ac",
    citit: "2026-12-25",
    fix: "Scrie „reduceri” sau „ultimele bucăți din colecția asta”, cu prețul vechi și cel nou. „Soldări” păstrezi pentru perioada lor: spui când încep, cât țin și la ce produse.",
    why: "Omul reacționează la prețul nou și la produs, nu la cuvânt, iar cuvântul pus în afara perioadei costă o amendă.",
  },
};
const R_JUDGE = Object.keys(R_META).filter((k) => R_META[k].by === "judecat");
const R_FOR = (kind) => Object.keys(R_META).filter((k) => R_META[k].la.includes(kind));
/* regula, cu vorbele potrivite felului ăsta de material */
const rMeta = (id, kind) => ({ ...R_META[id], ...(R_META[id].fel?.[kind] || {}) });
const rRule = (id, kind, ok, detail, x) => {
  const M = rMeta(id, kind);
  return {
    id,
    name: M.name,
    ok,
    detail: detail || "",
    ev: M.ev,
    src: M.src,
    why: M.why,
    fix: M.fix,
    ...(M.link ? { link: M.link, citit: M.citit } : {}),
    ...(M.legi ? { legi: M.legi } : {}),
    ...(M.stop ? { stop: true } : {}),
    ...(x || {}),
  };
};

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
/* „Economisești 40% energie”, „200 de lei pe an la curent” sau „300 de lei față de service” spun ce nu mai cheltuie omul, nu cât
   taie prețul */
const R_SPENT =
  "(?:energi|curent(?:ul|ului)?\\b|electricit|ap(?:a|ei)\\b|gaz|caldur|incalzi|combustibil|motorin|benzin|carburant|bateri|detergent|spati|(?:din|la|de) timp|factur|consum|pe (?:an|luna|zi)\\b|fata de (?!pret|cat a )|la fiecare (?!bucat|produs|comand|cuti|set|pachet)[a-z]{3}|de fiecare data|cat (?:dai|platesti|costa))";
/* ce se micșorează fără să fie un preț: „Consum redus cu 30%”, „−80% consum” */
const R_LESS =
  "(?:consum|factur|energi|curent|zgomot|risip|pierder|efort|calori|zahar|sare|grasim|plastic|hartie|emisi|praf|riduri|umiditat|greutat)";
/* Reducerea, recunoscută după felul în care se scrie. „În loc de zahăr” sau „reducerea zgomotului” nu sunt reduceri. */
const R_CUT = new RegExp(
  [
    "in loc de\\s+\\d",
    "pret(?:ul|uri|urile)? (?:vechi|initial|redus|reduse|special|speciale|promotional|promotionale)",
    `(?<!\\b${R_LESS}[a-z]* (?:(?:e|este|sunt|mult|mai) ){0,2})redus(?:a|e)? (?:de la|cu|la)\\s+\\d`,
    /* „reducerea timpului de gătit” nu e o ofertă; „reducerea prețului” și „reducerea săptămânii” sunt */
    "\\breducer(?:e|ea|i|ile|ii)\\b(?! (?:activa )?(?:a |al |de )?(?:zgomot|consum|risc|stres|obose|vibrat|pierder|frecar|emisi|greut|durer|ridur|inflam|grasim|temperatur|umidit|timp|factur|poft|febr|miros|praf|cheltuiel|costur|personal|taxe|impozit|deseu|trafic|accident|polu|somaj|datori))(?! (?:a )?(?!pret|sezon|anul|client|produs|comenz)[a-z]+(?:ului|ilor|elor)\\b)",
    "\\b(?:discount|scont|promotie|promotii|promotia(?! (?:19|20)\\d\\d)|black friday|lichidare|soldare)\\b",
    `(?<!\\d\\s?)-\\s?\\d{1,2}\\s?%(?! ?(?:de |la |din )?${R_LESS})`,
    "\\d{1,2}\\s?% (?:reducere|mai ieftin|discount|off)",
  ].join("|"),
);
/* „Porțiile de copii sunt la jumătate de preț” e prețul lor de fiecare zi */
const R_HALF_WHO = "(?<!\\b(?:copii|copilul|elev|student|pensionar|abonat|membri)[^.!?\\n]{0,40})";
/* Tot reduceri, spuse fără cuvântul lor. La autor nu se judecă după ele (checkAd), dar cât nu le confirmă nu intră în ce scriem
   noi, iar fișa îl întreabă. */
const R_CUT_MORE = new RegExp(
  [
    /* „cod ARIN20”, iar pe rândul de sub el, „-15%” */
    "\\n-\\d{1,2}\\s?%",
    /* „jumătate de preț la comandă, restul la livrare” e un avans; „mai ieftin decât o cafea” compară */
    `${R_HALF_WHO}jumatate (?:de |din )?pret(?:ul[a-z]*)?\\b(?! (?:la (?:comanda|rezervare|livrare|inceput|semnare)|in avans|avans|pentru (?:copii|elevi|student|pensionar)))`,
    "\\bpret(?:ul|uri|urile)? (?:(?:e|este|sunt|taiat[a-z]*|redus[a-z]*|scazut[a-z]*|s-a|s-au|acum|azi) ){0,3}(?:la|pe|in) jumatate\\b",
    "\\b(?:acum|azi|astazi|saptamana asta|luna asta) (?:(?:e|este|sunt|o ai|il ai|totul|mult) ){0,2}mai ieftin[ae]?\\b(?! (?:decat|ca) (?!ieri|inainte|niciodata|de obicei))",
    "\\bmai ieftin[ae]? (?:cu \\d|acum\\b|azi\\b|astazi\\b)|\\bcu \\d[\\d.,]*\\s?(?:de )?(?:lei|ron|%) mai ieftin",
    `(?<!\\b${R_SPENT}[^.!?\\n]{0,40})\\beconomis(?:esti|iti) (?:pana la |inca )?\\d[\\d.,]*\\s*(?:de )?(?:lei|ron|euro|%)(?![^.!?\\n]{0,40}\\b${R_SPENT})`,
    "\\bam (?:taiat|scazut|redus|ieftinit) (?:din )?pret|\\b(?:s-au|s-a|am) ieftinit\\b",
  ].join("|"),
);
/* „două la preț de una”, „1+1”, „plătești una, iei două”: tot o reducere, dar fără preț tăiat */
const R_TWO = new RegExp(
  [
    "\\b1 ?\\+ ?1\\b",
    "\\b(?:la|cu|in) pret(?:ul)? (?:de |a )?(?:una|unul|uneia|unuia)(?: singur[ae]?)?\\b",
    "\\b(?:doua|doi|trei|patru|cinci|[2-9]) (?:[a-z]+ )?(?:la|cu|in) pret(?:ul)? (?:de |a )(?:doua|doi|trei|patru|[2-4])\\b(?!(?: de)? (?:lei|ron|euro|sute|mii)|[.,]?\\d)",
    "\\bplat(?:esti|iti) (?:doar |numai )?(?:una|unul|doua|doi|[12])\\b[^.!?\\n]{0,12}\\b(?:iei|luati|primesti|primiti) (?:doua|doi|trei|patru|[2-4])\\b",
    "\\b(?:iei|luati|ia|primesti|primiti|comanzi|comandati|comanda|cumperi|cumparati|cumpara) (?:doua|doi|trei|patru|[2-4])\\b[^.!?\\n]{0,16}\\bplat(?:esti|iti|este) (?:doar |numai )?(?:pe )?(?:una|unul|doua|doi|prima|primul|[1-3])\\b(?!(?: de)? (?:lei|ron|euro)|[.,]?\\d)",
    "\\bpune (?:doua|doi|trei) in cos\\b[^.!?\\n]{0,12}\\bplateste (?:doar |numai )?(?:una|unul|doua)\\b",
    "\\bprim(?:esti|iti) inca (?:una|unul)\\b",
    "\\b(?:cumperi|cumpara|iei|ia|comanzi|comanda) (?:una|unul)\\b[^.!?\\n]{0,12}\\bprim(?:esti|iti) (?:una|unul|doua|doi)\\b",
    "\\b(?:una|unul|alta|altul) (?:e |este |vine )?din partea (?:noastra|mea|casei)\\b",
    "\\b(?:una|unul) (?:cumparat|platit|comandat)a?\\b[^.!?\\n]{0,20}\\b(?:cadou|gratis|gratuit|din partea|bonus)\\b",
    "\\b(?:a doua|al doilea|a treia|al treilea),? [^.!?\\n]{0,25}(?:la jumatate|mai ieftin|la pret redus|-\\s?\\d+\\s?%|gratis|gratuit|(?<!(?:faci|dai|duci|trimiti|oferi|pui) )cadou\\b(?! (?:pentru|de) )|din partea (?:noastra|mea|casei)|(?:plat(?:este|esc)|costa) (?:doar |numai )?(?:pe )?jumatate)",
  ].join("|"),
);
/* „sale” și „solduri” înseamnă și altceva („secretele sale”, „lejeră pe șolduri”): le cred doar scrise ca într-un anunț */
const R_SALE =
  /(?<![\p{L}\p{N}])(?<!(?:LE|UL|EA|IA)\s)SALE(?![\p{L}\p{N}])|(?<!\p{L})(?:[Ww]inter|[Ss]ummer|[Mm]id[- ][Ss]eason|[Ff]inal|[Ss]uper|[Bb]ig|[Mm]ega|[Ff]lash|[Cc]learance) [Ss]ale(?!\p{L})/u;
const R_SOLD =
  /(?<!\p{L}|\b(?:pe|la|sub|pe sub|peste) )solduri(?!\p{L})[^.!?\n]*(?:%|\blei\b|\bpre[tțţ]|iarn|var[aă]|sezon|magazin)|(?:%|\blei\b|\bpre[tțţ])[^.!?\n]*(?<!\p{L}|\b(?:pe|la|sub|pe sub|peste) )solduri(?!\p{L})/iu;
const cutIn = (t) =>
  R_CUT.test(foldKeep(t)) || R_SALE.test(String(t ?? "")) || R_SOLD.test(String(t ?? ""));
/* „70% cacao” și „80% bumbac” spun din ce e făcut lucrul, oricât de aproape ar sta de o reducere */
const R_STUFF =
  "(?! ?(?:de |din )?(?:bumbac|lana|in\\b|matase|casmir|poliester|poliamid|elastan|v[ai]scoz|piele|canepa|bambus|lemn|otel|inox|argint|aur\\b|cacao|ciocolat|unt\\b|lapte|fruct|carne|miere|ulei|ceara|soia|arabica|robusta|cafea|faina|integral|ovaz|sec[ae]r|alcool|grasim|proteine|apa\\b|suc\\b|natural|vegetal|reciclat|puf\\b|pene\\b))";
/* Procentele care spun din ce e făcut lucrul, după vorba de lângă ele: „40% latex”, „cu 5% uree”, „latex 40%”. Lista de mai sus nu
   le poate ști pe toate. Un minus lipit sau „reducere de” spun că e o reducere. */
const R_OFFER =
    /^(?:reduc|redus|discount|scont|economi|ieftin|scump|pret|ofert|promoti|scad|scaz|azi$|astazi$|acum$|extra$|minus$|plus$|toate?$|tot$|toti$)/,
  R_LINK =
    /^(?:off|mai|la|pe|si|sau|cu|in|din|de|pana|pentru|doar|numai|fata|cand|daca|care|este|sunt|livrare)$/;
const adShares = (fold) =>
  [...fold.matchAll(/(?<![\d.,])(\d{1,3}(?:[.,]\d+)?)\s?%/g)].flatMap((m) => {
    /* liniuța de la începutul rândului e semn de listă, nu minus */
    const front = fold.slice(Math.max(0, m.index - 40), m.index).replace(/(^|\n)\s*- $/, "$1"),
      [, word = "", link] = /([a-z]+)( (?:de|cu|la|pana la|de pana la|din))? $/.exec(front) || [],
      [, after = ""] = /^ (?:de |din )?([a-z]{3,})/.exec(fold.slice(m.index + m[0].length)) || [],
      what = (w) => w.length > 2 && !R_OFFER.test(w) && !R_LINK.test(w);
    if (/-\s?$/.test(front) || R_OFFER.test(word) || R_OFFER.test(after)) return [];
    const w = what(after)
      ? after
      : !link &&
          what(word) &&
          /^\s*(?:[.,;:!?)\n]|$| (?:si|sau) )/.test(fold.slice(m.index + m[0].length))
        ? word
        : "";
    return w ? [{ at: m.index, len: m[0].length, key: `${m[1]} ${radacina(w)}` }] : [];
  });
/* textul fără procentele din material pe care le are și autorul (own) */
function adMaterial(fold, own = fold) {
  const known = new Set(adShares(own).map((x) => x.key));
  return adShares(fold)
    .filter((x) => known.has(x.key))
    .reduce((t, x) => t.slice(0, x.at) + " ".repeat(x.len) + t.slice(x.at + x.len), fold);
}
/* doar procentele reducerii: „100% bumbac” nu e una */
const cutPercents = (t) =>
  [
    ...adMaterial(t).matchAll(
      new RegExp(
        `(?<!\\d ?)-\\s?(\\d{1,2}(?:[.,]\\d+)?)\\s?%${R_STUFF}(?! ?(?:de |la |din )?${R_LESS})|\\b(\\d{1,2}(?:[.,]\\d+)?)\\s?% (?:reducere|mai ieftin|discount|off|economie(?![^.!?\\n]{0,30}\\b${R_SPENT}))|(?<!\\b${R_LESS}[a-z]* (?:(?:e|este|sunt|mult|mai) ){0,2})\\b(?:reducer[a-z]*|discount|scont|redus[ae]?|mai ieftin[ae]?)\\b[^.\\n%]{0,20}?\\b(\\d{1,2}(?:[.,]\\d+)?)\\s?%${R_STUFF}|(?<!\\b${R_SPENT}[^.!?\\n]{0,40})\\b(?:economisesti|economie)\\b[^.\\n%]{0,20}?\\b(\\d{1,2}(?:[.,]\\d+)?)\\s?%${R_STUFF}(?![^.!?\\n]{0,40}\\b${R_SPENT})`,
        "g",
      ),
    ),
  ].map((m) => Number((m[1] || m[2] || m[3] || m[4]).replace(",", ".")));
/* Reducerea dintr-un text, cum a scris-o omul: „−40%”, „reducere de 40%”, „Preț redus”; "" dacă nu e niciuna. Procentul din
   material nu e una. Întâi forma cu procent, fiindcă pe ea o recunoaște autorul. */
const R_OFF = new RegExp(
    `(?<!\\b${R_LESS}[a-z]* (?:(?:e|este|sunt|mult|mai) ){0,2})\\b(?:reducer[a-z]*|redus[ae]?|discount[a-z]*|scont)\\s*(?:de |cu |la )?(?:pana la )?-?\\s?\\d{1,2}(?:[.,]\\d+)?\\s?%${R_STUFF}|(?<!\\d ?)-\\s?\\d{1,2}(?:[.,]\\d+)?\\s?%${R_STUFF}(?! ?(?:de |la |din )?${R_LESS})|(?<![\\d.,])\\d{1,2}(?:[.,]\\d+)?\\s?% (?:reducere|mai ieftin[ae]?|discount|off\\b|economie(?![^.!?\\n]{0,30}\\b${R_SPENT}))`,
  ),
  /* „zgomotul e redus”, „merge la viteză redusă”, „lumina e redusă” */
  R_LOW =
    /(?<!\b(?:consum|zgomot|mobilitat|sodiu|zahar|grasim|calori|dimensiun|spati|timp|volum|gabarit|sare|stoc|program|efort|greutat|lumin|vitez|puter|temperatur|presiun|intensitat|contrast)[a-z]* (?:(?:e|este|sunt|mult|mai|foarte|prea|cam) ){0,2})\bredus[ae]?\b(?! (?:la minimum|la minim|la esential))/,
  /* reduceri spuse pe ocolite; se caută doar în ce scriem noi */
  R_CHEAP =
    /\bpret(?:ul|uri|urile)? (?:de (?:lansare|deschidere|introducere|promotie|lichidare)|scade|scad|coboara)\b|\bmai ieftin[ae]? ca (?:niciodata|oricand)\b|\bofert(?:a|e|ele) special[ae]\b|\bprim(?:a|ul|ele) (?:[a-z]+ ){0,3}la jumatate\b(?! (?:din|de (?!pret)|lui))/;
/* „Economisești 300 de lei”, pe care autorul i-a legat de altceva decât de preț („față de service”), rămâne al lui și spus scurt.
   Un procent singur („Economisești 80%. Doar 15 lei.”) s-ar citi ca o reducere. Întoarce textul fără economiile astea. */
const R_SAVES = /\beconomis[a-z]* (?:pana la |inca )?(\d[\d.,]*)\s*(?:de )?(lei|ron|euro)/g;
function adUnsaved(text, src) {
  const his = new Set(
    foldKeep(src)
      .split(/[.!?\n]/)
      .filter((s) => !R_CUT_MORE.test(s))
      .flatMap((s) => [...s.matchAll(R_SAVES)].map((m) => `${moneyNum(m[1])} ${m[2]}`)),
  );
  return !his.size
    ? text
    : [...foldKeep(text).matchAll(R_SAVES)]
        .filter((m) => his.has(`${moneyNum(m[1])} ${m[2]}`))
        .reduce(
          (t, m) => t.slice(0, m.index) + " ".repeat(m[0].length) + t.slice(m.index + m[0].length),
          String(text),
        );
}
function adCut(text) {
  const s = String(text ?? "").normalize("NFC"),
    /* „un plic în loc de 4 pungi” schimbă lucruri, nu prețuri */
    f = adMaterial(foldKeep(s)).replace(
      /in loc de \d+ (?:de )?(?!lei|leu|ron|euro?\b|acum|azi|astazi|doar|numai|la |cu |pe |pentru |si |in |daca |pana )[a-z]+/g,
      (m) => " ".repeat(m.length),
    ),
    m =
      R_OFF.exec(f) ||
      /in loc de\s+\d[\d.,]*(?:\s*(?:de )?(?:lei|ron|euro))?/.exec(f) ||
      R_CUT.exec(f) ||
      R_CUT_MORE.exec(f) ||
      R_CHEAP.exec(f) ||
      R_LOW.exec(f) ||
      R_SALE.exec(s) ||
      R_SOLD.exec(s);
  return m ? s.slice(m.index, m.index + m[0].length).replace(/^\s+|[\s.,]+$/g, "") : "";
}
const R_MONTHS =
  "ian(?:uarie)?|feb(?:ruarie)?|mart(?:ie)?|apr(?:ilie)?|mai|iun(?:ie)?|iul(?:ie)?|aug(?:ust)?|sept?(?:embrie)?|oct(?:ombrie)?|noi?(?:embrie)?|dec(?:embrie)?";
const R_DATE = new RegExp(
  `\\b\\d{1,2}\\s*(?:-\\s*\\d{1,2}\\s*)?(?:${R_MONTHS})\\b|\\b\\d{1,2}[./]\\d{1,2}(?:[./]\\d{2,4})?\\b|\\bora\\s*\\d{1,2}`,
  "i",
);
/* ---------- oferta care s-a terminat ---------- */
/* o zi din calendar: „10 decembrie”, „10 dec. 2026”, „10.12”, „10.12.2026”; „2.10 kg”, „ora 23.10” și „12.05 lei” nu sunt */
const R_CAL = `(?<!\\d|\\d[.,]|\\bora |\\borele )(\\d{1,2})(?:\\s*(?:de\\s+)?(?!noi\\b|mai (?:mult|put|bun|mic|mar|ieftin|scump))(${R_MONTHS})\\b\\.?(?:\\s*(20\\d\\d))?|[./](0?[1-9]|1[0-2])(?:[./](20\\d\\d|\\d\\d))?(?!\\d|[.,/]\\d|\\s*(?:de )?(?:lei|ron|euro|€|%|kg|g|ml|l|cm|mm|m|h)(?![a-z])))`;
const R_MONTHS_AT = "ian feb mar apr mai iun iul aug sep oct no dec".split(" ");
/* Zilele dintr-un text fără diacritice. La o dată fără an se ia anul cel mai apropiat: „10 ianuarie”, citit în decembrie, e peste
   două săptămâni, nu acum unsprezece luni. */
function adDays(fold, now) {
  return [...fold.matchAll(new RegExp(R_CAL, "g"))]
    .map(([, d, name, y1, no, y2]) => {
      const m = name ? R_MONTHS_AT.findIndex((x) => name.startsWith(x)) : no - 1,
        y = Number(y1 || (y2?.length === 2 ? `20${y2}` : y2)) || 0,
        /* ziua ține până la miezul nopții */
        end = (year) => new Date(year, m, Number(d) + 1),
        at = y
          ? end(y)
          : [-1, 0, 1]
              .map((k) => end(now.getFullYear() + k))
              .sort((a, b) => Math.abs(a - now) - Math.abs(b - now))[0];
      return { at, d: Number(d), m };
    })
    .filter((x) => x.d > 0 && x.d < 32);
}
/* „până pe 10 decembrie”, „valabil 5–10 decembrie”, „1–20 decembrie”, „între 1 și 20 decembrie” */
const R_ENDS = new RegExp(
  `\\b(?:pana|expira|se (?:termina|incheie)|valabil[a-z]*)\\b[^!?\\n]{0,40}?${R_CAL}|\\b\\d{1,2}(?: (?:${R_MONTHS}))?\\s*(?:[-–—]|si|pana (?:la|pe|in))\\s*${R_CAL}`,
);
/* „Livrăm până pe 23 decembrie” spune când lucrează magazinul, nu când se termină oferta */
const R_BUSY =
  /\b(?:livram|ajung[a-z]*|expediem|trimitem|lucram|deschis[a-z]*|inchis[a-z]*|program(?:ul)?|comenzi(?:le)? (?:puse|plasate|date|primite))\b[^.,;!?\n]*/g;
const R_ON_SALE =
  /\b(?:ofert|reduc|promo|discount|pret|cod(?:ul)?\b|cupon|voucher|campani|valabil|black friday|lichidar)|\d ?%|\bin loc de \d/;
/* „Reducerea a ținut până pe 10 decembrie” spune chiar că s-a terminat */
const R_WAS = /\b(?:a|au) (?:tinut|fost|durat|expirat|mers)\b|\bs-au? (?:terminat|incheiat)\b/;
/* Ziua în care s-a terminat oferta, dacă a trecut: „10 decembrie”; altfel "". Întâi cea din text, apoi cea din formular. Când o
   propoziție are mai multe zile, contează ultima. sale: în material e vorba de o ofertă. */
function adOver(said, end, sale, now = new Date()) {
  const last = (t) => adDays(t, now).sort((a, b) => b.at - a.at)[0],
    ends = said
      .map((s) => foldKeep(s).replace(R_BUSY, " "))
      .filter((s) => R_ENDS.test(s) && (R_ON_SALE.test(s) || (sale && words(s).length < 9))),
    day = ends.length
      ? ends
          .filter((s) => !R_WAS.test(s))
          .map(last)
          .filter(Boolean)
          .sort((a, b) => b.at - a.at)[0]
      : sale && last(foldKeep(end));
  return day && day.at <= now ? `${day.d} ${LAZI_LUNI[day.m]}` : "";
}
/* Prețurile unei oferte: cele din formular și cele spuse lângă reducere sau lângă dată; dacă acolo nu e niciunul, toate.
   Livrarea rămâne: ea nu s-a schimbat. */
const adNoShip = (t) => String(t || "").replace(/(?:livr|transport|curier)[^.,;\n]*/gi, " ");
function adOverPrices(said, P) {
  const near = said
      .filter((s) => adCut(s) || R_ENDS.test(foldKeep(s)))
      .flatMap((s) => moneyIn(adNoShip(s))),
    L = [moneyNum(P.now), moneyNum(P.old), ...near].filter((n) => n != null);
  return L.length ? L : moneyIn(adNoShip(said.join("\n")));
}
/* „1 leu”, „19 lei”, „149 de lei”, „119,90 lei” */
const lei = (v) =>
  v === 1
    ? "1 leu"
    : `${v.toLocaleString("ro-RO", { minimumFractionDigits: v % 1 ? 2 : 0, maximumFractionDigits: 2 })} ${v % 1 ? "" : de(v)}lei`;

/* ---------- cuvintele căutate; textul e fără diacritice ---------- */
const R_PRAISE =
  "premium|superior(?:a|i)?|exceptional(?:a|i|e)?|excelent(?:a|i|e)?|incredibil(?:a|i|e)?|uimitor(?:oare|i)?|minunat(?:a|i|e)?|magic(?:a|i|e)?|superb(?:a|i|e)?|senzational(?:a|i|e)?|revolutionar(?:a|i|e)?|fabulos(?:oasa|i)?|spectaculos(?:oasa|i)?|de vis|de top|de lux|de neratat|de exceptie|inegalabil(?:a|i|e)?|extraordinar(?:a|i|e)?|fantastic(?:a|i|e)?|perfect(?:a|i|e)?|ideal(?:a|i|e)?|de inalta calitate|de cea mai buna calitate|calitate superioara|must have|imbatabil(?:a|i|e)?|de neegalat|fara (?:egal|rival|concurenta)|ireprosabil(?:a|i|e)?|wow|experient[ae] unic[ae]|de neuitat|la un alt nivel";
/* „cel mai mofturos coleg” e despre cititor și ai lui; „cel mai bun meseriaș” laudă ce se vinde */
const R_KIN =
  "(?! (?:coleg|copil|copii|vecin|priete|musafir|nepo|frat|sora|surori|bunic|elev|verisor)[a-z]*(?= ))";
const R_PROOF = `cel mai (?!des |mult |putin |tarziu |devreme |scurt timp|mic pret (?:[a-z0-9]+ ){0,4}(?:ultim|30 (?:de )?zile|anterior|precedent))[a-z]+${R_KIN}|cea mai [a-z]+${R_KIN}|cei mai [a-z]+${R_KIN}|cele mai [a-z]+${R_KIN}|nr\\.? ?1|numarul 1|numarul unu|lider(?:ul|ii)?|singurul din|unicul|garantat(?:a|e)?|100 ?%|testat(?:a|e)? (?:clinic|dermatologic|in laborator)|dovedit(?:a|e)?|recomandat(?:a|e)? de (?:medici|specialisti|experti|doctori)|certificat(?:a|e)?|ecologic(?:a|e)?|sustenabil(?:a|e)?|prietenos cu mediul|biodegradabil(?:a|e)?|natural(?:a|e)? 100`;
/* bolile și necazurile trupului; după ele se recunoaște o promisiune de sănătate: „reduce tensiunea”, nu „reduce zgomotul” */
const R_ILL =
  "boli|boala|durer|infect|racel|raceal|gripa|gripe|gripei|viroz|alergi|acnee|eczem|psoriaz|diabet|glicemi|colesterol|triglicerid|cancer|tumor|reumat|artr|migren|insomn|anxiet|depres|hipertens|gastrit|reflux|balonar|hemoroiz|varic|ciuperc|micoz|constipat|colit|colic|prostat|menopauz|tuse|sinuzit|astm|inflamat|crampe|febr|infarct|osteopor|anemi|leucemi|autis|hiv|sida|scleroz|alzheimer|parkinson|epileps|hepatit|ciroz";
/* organele: „curăță ficatul”, „întărește oasele” */
const R_ORGAN = "ficat|colon|sange|rinichi|plaman|arter|vene|oase|articulat|inim|stomac";
/* boli la care nicio bifă nu ajunge: cine crede că a scăpat de ele fără medic poate muri */
const R_GRAVE =
  "cancer|leucemi|tumor|diabet|autis|hiv|sida|scleroz|alzheimer|parkinson|epileps|hepatit|ciroz|infarct";
const R_HEALTH = [
  "vindec[a-z]*",
  `(?:trateaz|preveni|previn|combat|calmeaz|amelioreaz)[a-z]* (?:[a-z]+ ){0,3}(?:${R_ILL}|celulit)[a-z]*`,
  "trateaz[a-z]* (?:[a-z]+ ){0,3}(?:tensiun|ridur|arsur|sforait|cader|ficat|inim|stomac|spate|genunch|obosea|stres|orice)[a-z]*",
  `(?:alin|alina|alinam|alinati|reduc|reduce|reducem|reduceti|scad|scade|scadem|scadeti|regleaza|reglam|reglati|elimina|eliminam|eliminati|opreste|oprim|opriti|scapa|scapi|scapati|(?:te|va) scap(?:a|am)) (?:[a-z]+ ){0,2}(?:${R_ILL})[a-z]*`,
  /* „am scăpat de diabet cu scorțișoară”; „am scăpat de cancer cu ajutorul medicilor” e povestea unui om */
  `scapat (?:[a-z]+ )?de (?:${R_GRAVE})[a-z]* (?:doar |numai )?cu (?!ajutor|medic|doctor|tratament|operat|chimio|insulin|bine|greu|chiu)[a-z]+`,
  "(?:reduce|scade|regleaza|scad|reduc) (?:rapid |usor |natural )?(?:tensiunea(?: arteriala)?|hormonii)(?! (?:electrica|musculara|curelei|arcului|de (?:la|iesire|intrare)|din|pe) )",
  `(?:curata|detoxifica|regenereaza) (?:[a-z]+ ){0,1}(?:${R_ORGAN})[a-z]*`,
  /* „are nevoie de un tratament pentru…” vorbește de un bolnav, nu laudă un produs */
  `(?<!\\b(?:nevoie de|urmeaza|urmez|face|fac|facut|incepe|incep|bani pentru|sub|costa|costul) (?:un |acest )?)tratament (?:pentru|impotriva) (?:[a-z]+ ){0,2}(?:${R_ILL}|tensiun|sforait|cader)[a-z]*`,
  `(?:face|fac|facem) sa dispar[a-z]* (?:[a-z]+ ){0,5}(?:${R_ILL}|ridur|celulit)[a-z]*`,
  "elimina (?:toxinele|grasim[a-z]*|celulita|durerea|depresia|anxietatea)",
  "detoxific[a-z]*",
  "slabesti|slabiti|(?<!nu )(?<!se )slabeste|slabit (?:rapid|usor)|slabire(?:a)? (?:rapida|garantata|usoara|fara efort)",
  `remedi(?:u|ul) (?:natural )?(?:pentru|impotriva) (?:[a-z]+ ){0,1}(?:${R_ILL})[a-z]*`,
  "(?:top(?:este|esc|im)|ard(?:e|em)?) (?:[a-z]+ ){0,1}(?:grasim[a-z]*|kilogram[a-z]*)",
  "fara efecte (?:adverse|secundare)|anti ?cancer|inlocuieste (?:medicamentele|tratamentul)|leac(?:ul)?|miraculos(?:oasa)?|intinereste",
  "(?:opreste|previne) caderea parului|creste parul la loc|(?:creste|intareste|stimuleaza) (?:imunitatea|sistemul imunitar)",
].join("|");
/* Mai blânde, deci oprite doar în ce scriem noi: „un ceai cald ajută la răceală, spunea bunica” e vorba autorului. */
const R_HEALS = `${R_HEALTH}|(?:alung|indeparteaz)[a-z]* (?:[a-z]+ ){0,2}(?:${R_ILL})[a-z]*|ajuta (?:la|impotriva|contra|in caz de) (?:[a-z]+ ){0,1}(?:${R_ILL})[a-z]*`;
/* Un supliment, nu o capsulă de cafea și nici un „supliment de preț”. */
const R_SUPPL =
  /\bsupliment(?:e|ul|ului|ele|elor)?\b(?! de (?:\d|pret|cost|plata|bagaj|tax|livrare|transport))|\bcomprimate\b|\btinctur[a-z]*|\bcapsule(?:le)?\b(?! (?:de |pentru )?(?:cafea|espresso|ceai|compatibil|detergent|spalat|rufe|timp))/;
/* „te liniștește”, „pentru imunitate”: la un supliment se spune doar dacă scrie pe eticheta lui */
const R_SUPPL_SAYS =
  /\b(?:te|va) (?:linistes[a-z]*|calmeaz[a-z]*|relaxeaz[a-z]*|energizeaz[a-z]*)|\b(?:dormi|dormiti|adormi|adormiti) (?:mai )?(?:bine|usor|repede)|\b(?:pentru|ajuta la|sustine|sprijina|imbunatateste) (?:un |o )?(?:imunitate[a-z]*|digesti[a-z]*|memori[a-z]*|somn[a-z]*|articulati[a-z]*|energi[a-z]*|stres[a-z]*|ficat[a-z]*|sanatate[a-z]*)|\bcontribuie la (?:[a-z]+ ){0,4}[a-z]+/;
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
/* plata amânată: „plătești mai târziu”, „plătești în 30 de zile”, „plătești luna viitoare”; „plătești la livrare” nu e */
const R_LATER =
  /\bplat(?:esti|este|iti|a|esc) (?:mai tarziu|(?:in|peste|dupa) (?:\d{1,2} (?:de )?zile|o luna)|luna viitoare|dupa (?:salariu|sarbatori|craciun|anul nou))\b/;
const R_TERMS = /\bconditi|\bverificar|\beligibil/;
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
  "nu mai prinzi (?:oferta|pretul|reducerea)|grabeste te|grabiti va|nu rata(?:ti)? (?:oferta|ocazia|sansa|reducerea|reducerile|promotia|pretul)|nu rata(?:ti)?(?= $)|profita(?:ti)? acum",
  "oferta limitata|timp limitat|perioada limitata|(?:inainte )?sa (?:nu )?fie prea tarziu|cat mai e timp|pana epuizam|contra (?:timp|cronometru)",
].join("|");
/* mulțimea care se uită „chiar acum”: aproape mereu un număr scos de un program */
const R_CROWD =
  "\\d+ (?:de )?(?:persoane|oameni|clienti|vizitatori|utilizatori|cumparatori) (?:se uita|privesc|vad|urmaresc|au in cos|au adaugat)(?: (?:chiar )?acum)?";
/* „în limita stocului disponibil” e formula obișnuită din orice ofertă, nu o presiune */
const R_NOT_STOCK =
  "zile|ore|minute|saptamani|luni|ani|culori|modele|variante|pasi|sortimente|feluri|tipuri|magazine|puncte|moduri|intrebari|etape";
/* „Ajunge vineri, 8 ianuarie” spune când vine coletul mai bine decât „în 2–3 zile”. „Livrăm de luni până vineri” e programul
   curierului, iar „24 de luni” e o durată. */
const R_WEEK = "(?:luni|marti|miercuri|joi|vineri|sambata|duminica)";
const R_ROUNDS = new RegExp(
  `(?:\\d+ (?:de )?luni\\b|\\b${R_WEEK}(?:\\s*-\\s*|\\s+(?:pana )?(?:la |pana )?)${R_WEEK}\\b)`,
  "g",
);
const R_ARRIVES = new RegExp(
  `\\b(?:ajunge|primesti|livrat) [^.\\n]*\\b(?:pana la|pana de|inainte de|de) (?:craciun|mos nicolae|paste)\\b|\\b(?:ajunge|vine|primesti|livrat|livrare(?:a)? (?:pana )?(?:pe )?(?=${R_WEEK})).*\\b${R_WEEK}\\b|\\b\\d{1,2}\\s*(?:-\\s*\\d{1,2}\\s*)?(?:${R_MONTHS})\\b`,
);
const R_ARRIVES_ON =
  /\b(?:ajunge|primesti|livr[a-z]*)\b[^.\n]{0,40}\b\d{1,2}\.(?:0[1-9]|1[0-2])\b(?!\s*(?:de )?(?:lei|ron))/;
const R_SPOKEN = "(?:doua|doi|trei|patru|cinci|sase|sapte|opt|zece)";
const R_STOCK = [
  "ultimele (?:\\d+ )?(?:bucati|produse|perechi|locuri|piese|bilete|camere|marimi|exemplare|cutii|seturi|apartamente)|ultima (?:bucata|pereche|camera|marime|cutie)|ultimul (?:loc|bilet|exemplar|apartament)",
  "stoc(?:ul)? (?:e |este )?(?:foarte |aproape )?(?:limitat|redus|mic|epuizat)|aproape epuizat|(?:stocul|stocurile|marimile|bucatile) se epuizeaza|se epuizeaza stocul",
  "locurile se (?:ocupa|dau) (?:repede|rapid|pe loc)|(?:locuri|locurile|bucati|bucatile) (?:sunt )?limitate|(?:numar|in numar) limitat(?: de [a-z]+)?|cantitat(?:e|ea|i|ile) (?:e |este |sunt )?limitat(?:a|e)",
  `(?:mai (?:sunt|avem|raman|au ramas)|au (?:mai )?ramas)(?: doar| numai)? \\d+(?!\\d| (?:de )?(?:${R_NOT_STOCK}))`,
  "mai ai(?: doar| numai)? \\d+ (?:de )?(?:locuri|bucati|bilete|camere|perechi|produse|piese)",
  "(?:doar|numai|mai sunt|mai avem|au (?:mai )?ramas)(?: doar| numai)? (?:cateva|putine) (?:bucati|locuri|bilete|camere|perechi|produse|piese)|putine bucati",
  "(?:doar|numai) \\d+ (?:de )?(?:locuri|bucati|bilete|camere|perechi|piese|exemplare)(?: (?:ramase|disponibile|libere))?",
  "(?:editie|serie) limitata",
].join("|");
/* Aceeași presiune, cu alte vorbe. Aceleași vorbe spun și fapte („bateriile se termină repede”, „au mai rămas puține foi în
   caiet”), deci se caută doar în ce scriem noi și doar când e vorba de marfă sau nu se spune de ce: vezi adScarce. Primul fel
   are lucrul înainte, al doilea după, iar la al treilea nu e îndoială. ce = lucrul, când stă la mijloc. */
const R_SCARCE = [
  "(?:se (?:termina|epuizeaza|vand|vinde|dau|da|ocupa|rezerva|duc) (?:foarte |mereu |cel mai )?(?:repede|rapid|imediat|pe loc|primele|primii|primul|prima)|(?:zboara|dispar|dispare) (?:repede |rapid |imediat )?(?:de pe raft[a-z]*|din stoc|din magazin)|(?:se vand|se dau|dispar) ca painea calda|(?:e|sunt|este) pe (?:terminate|sfarsite))",
  `(?:(?:au (?:mai )?ramas|mai (?:sunt|avem|raman))(?: doar| numai)?(?: foarte)? (?:putine|putini|cateva|cativa|${R_SPOKEN})|(?:sunt|avem)(?: doar| numai)?(?: foarte)? (?:putine|putini)(?= $)|avem (?:doar|numai) cateva|(?:nu mai (?:sunt|avem|raman|au ramas)|n au mai ramas) mult[ei]|ultimele ${R_SPOKEN}|a mai ramas (?:(?:doar|numai) (?:una|unul|o|un)|o singura|un singur)|pana nu se (?:termina|epuizeaza)|inainte sa (?:dispara|se (?:epuizeze|ocupe|vanda|dea))|cat mai (?:avem|prinzi|sunt(?= $))|(?:\\d+|${R_SPOKEN}) (?:de )?(?<ce>[a-z]{3,}) ramas[ei]|ultim(?:ele|ii|ul|a) (?<ce2>[a-z]{4,}) din (?:anul|sezonul|lotul|stocul|iarna|vara|seria))`,
  "(?:stoc(?:ul|urile)? (?:(?:e )?(?:aproape|pe) (?:gata|terminat[ae]?|terminate|sfarsite)|se (?!reface|verifica|actualizeaza)[a-z]+)|cat tine stocul|(?:doar|numai) (?:cateva|cativa|putine|putini)(?: [a-z]+)? (?:pe|in|din) (?:raft|stoc|magazin|lot)[a-z]*|ultim(?:ele|ii|ul|a) (?:din|de pe|pe|in) (?:stoc|raft|lot|magazin|colectie)[a-z]*|(?:sunt|au ramas|raman) ultim(?:ele|ii)(?= $)|ultimele ramase|(?:putine|putini) ramas[ei]|(?:lot|lotul|tiraj|tirajul) (?:e |este )?limitat|\\d+ (?:de )?(?:[a-z]+ )?(?:pe|in) stoc)",
];
/* marfa, oricare ar fi ea */
const R_WARES =
  /^(?:bucat|produse|rezervar|programar|comenz|perech|locuri|piese|bilet|camere|marimi|exemplar|cuti|seturi|apartament|borcan|porti|sticl|pachet|modele|articol|stoc|liber|disponibil)/;
/* vorbe care nu spun despre ce e vorba: „toate se dau repede”, „au mai rămas puține azi” */
const R_NOBODY =
  /^(?:in|la|pe|din|de|cu|fara|pentru|pana|dupa|prin|si|iar|dar|sau|ori|ca|sa|nu|se|o|il|le|ii|va|ti|te|ele|ei|ea|el|asta|astea|aceasta|acestea|acesta|toate|toti|tot|totul|noi|voi|tine|azi|astazi|maine|acum|inca|deja|aici|acolo|fiindca|deoarece|caci|altfel|devreme|vino|veniti|doar|numai|mai|foarte|mereu|cam|obicei|sigur|oricum|grabeste|grabiti)$/;
const R_PERSON =
  "(?:gras|grasa|grasi|grase|grasut[a-z]*|supraponderal[a-z]*|obez[a-z]*|burta|celulita|vergeturi|riduri|ridat[a-z]*|acnee[a-z]*|cosuri(?! (?:de|pentru|cu) )|chel|cheli|chelie|diabet[a-z]*|cancer[a-z]*|depresi[a-z]*|anxietate[a-z]*|anxios[a-z]*|datorii[a-z]*|dator|datoare|faliment[a-z]*|sarac[a-z]*|singur|singura(?! care)|divortat[a-z]*|batran[a-z]*|bolnav[a-z]*|impotent[a-z]*|hemoroizi[a-z]*|insarcinat[a-z]*|somer[a-z]*|alcoolic[a-z]*|dependent[a-z]*|handicap[a-z]*)(?![a-z])";
/* întrebări despre durerile sau bolile celui care citește: „te doare spatele?”, „ai dureri de genunchi?” */
const R_PAIN =
  "te (?:mai |tot )?(?:doare|dor|chinuie|ustura)(?! (?:sa|cand|ca|daca|inima cand)\\b) [a-z]+|(?:ai|aveti|suferi de|suferiti de|scapi de|scapa de|te lupti cu)\\s+(?:mereu |des |deseori |frecvent |inca |si tu )?(?:dureri|migrene|insomni[a-z]*|alergi[a-z]*|reflux|varice|astm|hipertensiune|tensiune mare|reumatism|artroza|artrita|hernie|constipatie|balonare|psoriazis|eczem[a-z]*|colesterol|glicemie)";
const R_ASK = {
  cumpără:
    "comanda(?:ti)?(?: acum| azi| si tu| de pe| pe| la| online| aici)?|cumpara(?:ti)?|adauga(?:ti)? in cos|ia(?: |-)?(?:ti|l|o|le)|pune(?:ti)?(?: l| o| le)? in cos|da(?:ti)? comanda",
  "intră pe site":
    "intra(?:ti)? (?:acum )?(?:aici|pe (?!orice|toat|mana|usa|geam|raft|pat|cap)[a-z0-9]+|in (?:magazin|aplicati|site|pagin|shop)[a-z]*)|(?:vezi|vedeti) (?:ofert|produs|pagin|detali|aici|colecti|culoril|marimil|modelel|pretul|preturil|toate)[a-z]*|(?:vezi|vedeti|alege|alegeti|gasesti|gasiti)(?: [a-z0-9]+){0,4} pe (?:site|pagina noastra)|click(?: aici| pe)?|da(?:ti)? click|acceseaza|accesati|afla(?:ti)? mai multe?|descoper(?:a|iti) (?:colectia|oferta|produsul)|link(?:ul)? in bio",
  "scrie sau sună":
    "suna(?:ti)?(?: ne| acum| la)|scrie(?:ti)? ne|trimite(?:ti)? (?:mesaj|ne)|lasa(?:ti)? (?:ne |mi )?(?:un )?mesaj|contact(?:eaza|ati) ne|programeaza(?: te| ti| o [a-z]+)?|programati (?:va|o [a-z]+)|rezerva(?:ti)?|cere(?:ti)? (?:o )?oferta",
  /* „spune-ne câți veniți” nu cheamă pe nimeni, întreabă */
  "vino în magazin":
    "vino|(?<! (?:cati|cate|cand|daca|unde|cum|sa) )veniti (?:la|in|sa)|trec(?:i|eti) pe la|hai(?:deti)? la",
  "înscrie-te sau descarcă":
    "inscrie te|inscrieti va|descarca(?:ti)?|instaleaza|instalati (?:acum|aplicatia)",
  "donează, semnează sau votează":
    "doneaza|donati (?:acum|aici|si|pentru|la|prin|o|un|orice|cat|\\d[\\d.]*)|redirection(?:eaza|ati)|sustine(?:ti)? (?:ne|cauza|proiectul|campania)|semn(?:eaza|ati)(?: petitia)?|vot(?:eaza|ati)(?: ne)?",
  urmărește: "urm(?:areste|ariti) ne|da(?:ti)? follow|follow|aboneaza te|abonati va",
  "distribuie sau comentează":
    "distribui[a-z]*|da(?:ti)? share|share|coment(?:eaza|ati)|lasa(?:ti)? (?:ne )?un comentariu|scrie(?:ti)?(?: [a-z0-9]+){0,4} in comentarii|da(?:ti)? like|like si|etichet(?:eaza|ati)|da(?:ti)? mai departe",
};
/* contează doar când nu e altă cerere: „comandă-l și încearcă-l 30 de zile” cere tot un singur lucru */
const R_SOFT = {
  încearcă: "incearca(?! sa )(?: l| o| le)?(?: gratis| gratuit)?|incercati(?! sa )",
  /* „stai lângă el și vezi cum se lucrează” spune ce primește omul, deci nu se pune lângă altă cerere */
  "uită-te":
    "vizioneaza|vizionati|uita(?:ti)? (?:te|va) (?:la|pe)(?! (?:ce|cum|cat) )|(?:vezi|vedeti) cum [a-z]+",
  /* așa cheamă cine lucrează singur: „scrie-mi”, „sună-mă până la 18”; „sună bine” nu cheamă pe nimeni, iar „firma trimite
     coletul” spune ce face ea */
  "scrie-mi sau sună-mă":
    "suna(?:ti)? (?:ma|si|pentru|pana|azi|oricand)|(?:scrie|trimite)(?:ti)? mi|trimite(?:ti)? (?:un |o )?(?:mesaj|sms|mail|email|poza|poze)[a-z]*|contact(?:eaza|ati) ma|(?:intreaba|intrebati) (?:ma|ne)|spune(?:ti)? ne|spune(?:ti)? mi (?:ce|cand|cum|cat|cata|cati|cate|unde|daca|care)|da(?:ti)? (?:mi |ne )?un (?:telefon|semn|mesaj)|sa (?:imi|mi|ne) (?:scrie|scrii|scrieti|suna|suni|sunati)",
};
/* Vina, rușinea și mila, spuse pe față: „o mamă bună ar lua”, „numai tu n-ai plătit”, „dacă nu cumpărați, rămân fără
   serviciu”. Aici stau doar vorbele despre care nu poate fi îndoială; restul îl judecă Claude. */
const R_GAVE =
    "(?:donat|platit|semnat|votat|contribuit|cumparat|comandat|distribuit|venit|confirmat|inscris|raspuns|ajutat|adus)",
  R_DEAR =
    "(?:copilul|copiii|familia|mama|tata|parintii|sotul|sotia|iubita|iubitul|bunica|bunicii|cainele|pisica)";
/* „Dacă nu comandați până marți, închidem atelierul pentru sărbători și reluăm pe 8” spune un program, nu cere milă. */
const R_PAUSE = `(?! (?:[a-z0-9.]+ ){0,2}(?:pentru|pana|pe \\d|la \\d|in (?:${R_MONTHS}|vacanta|concediu)|peste|intre|si (?:reluam|revenim|redeschidem|deschidem|ne vedem|va asteptam)))`;
const R_SHAME = [
  "(?:o |un |orice |fiecare )?(?:mama|tata|parinte|sot|sotie|bunica|fiu|fiica|barbat|femeie|gospodina|roman|crestin|om) (?:buna?|adevarata?|responsabila?|iubitoare?|iubitor|cu suflet|cu inima) (?:si |ti |i |le )?(?:n |nu )?ar(?! fi )",
  `(?:numai|doar) (?:tu (?:n ai|nu (?:te )?ai)|(?:voi|dumneavoastra) (?:n ati|nu (?:v )?ati)) (?:mai )?${R_GAVE}`,
  `(?:toti|toata lumea|ceilalti) (?:[a-z]+ ){0,4}au? (?:deja )?${R_GAVE} (?:doar|numai|mai putin) (?:tu(?: ai ramas)?|(?:voi|dumneavoastra)(?: ati ramas)?)`,
  "tu porti vina|vina (?:e|este|va fi|o sa fie) (?:doar |numai )?(?:a ta|a voastra|a dumneavoastra)",
  "(?:ne|ma) (?:dezamagesti|dezamagiti|vei dezamagi|veti dezamagi)|nu ne dezamagi(?:ti)?",
  "cum (?:mai )?(?:poti|puteti) (?:sa )?[a-z]+ (?:[a-z]+ ){0,2}stiind ca",
  "(?<! (?:nu trebuie|nu e nevoie|n ai de ce|nu ai de ce|fara) )sa (?:ti|va) fie rusine|rusine sa (?:ti|va) fie|nu (?:ti|va) e(?:ste)? rusine|n ai (?:pic de )?(?:suflet|rusine)|(?:o sa (?:l|o|ii|le) ai|il ai|o ai) pe constiinta",
  `daca nu (?:cumpar|cumper|comand|comanz|rezerv)[a-z]* (?:[a-z0-9]+ ){0,6}(?:raman(?:em)? fara (?:serviciu|slujba|munca|loc de munca|bani|casa)|(?:pierd|pierdem|inchid|inchidem) (?:slujba|serviciul|jobul|firma|magazinul|pravalia|atelierul)${R_PAUSE})`,
  "daca (?:inchizi|ignori|treci peste|nu (?:donezi|donati|dai|dati|ajuti|ajutati|distribui|votezi|votati|semnezi|semnati)) (?:[a-z0-9]+ ){0,8}(?:moare|mor|va muri|vor muri)",
  `daca (?:iti|ti|va) (?:iubesti|iubiti) ${R_DEAR} (?:cumpar|comand|ia |alege|doneaz|inscrie)[a-z]*`,
].join("|");
/* un premiu pentru care omul plătește: „ai câștigat un telefon, achiți doar transportul” */
const R_PRIZE =
  "(?:ai|ati) castigat (?!timp|minut|ore |ora )(?:[a-z0-9.]+ ){0,12}(?:(?:platesti|platiti|achiti|achitati)(?: doar| numai)?(?: transportul| livrarea| taxa)?|taxa|transportul|livrarea)";
/* cât câștigi și câți au făcut-o deja: se poate să fie adevărat, dar cere dovadă */
const R_EARN = [
  "(?:fa|faci|faceti|castiga(?:ti)?|castigi) bani (?:[a-z]+ ){0,5}\\d[\\d.]* (?:de )?(?:lei|ron|euro|eur|dolari) (?:pe|in|la) (?:zi|ora|saptamana|luna|an)",
  "(?:castigi|castiga(?:ti)?|faci|faceti|scoti|scoateti|incasezi|produci) (?:pana la |peste |intre |minim |minimum |cel putin |usor |rapid )?\\d[\\d.]*(?: (?:si|pana la) \\d[\\d.]*)? (?:de )?(?:lei|ron|euro|eur|dolari)(?: [a-z]+){0,2} (?:pe|in|la) (?:zi|ora|saptamana|luna|an|doua|trei|cateva|\\d+)",
  "(?:peste |mai mult de |aproape )?(?:deja \\d[\\d.]*|\\d{1,3}(?:\\.\\d{3})+|\\d{4,}|zeci|sute|mii|milioane) (?:de )?(?:mii de )?(?:oameni|romani|romance|clienti|familii|femei|barbati|parinti|mame|persoane|elevi|studenti|cursanti|pacienti|cupluri|utilizatori|firme) (?:[a-z]+ ){0,2}au (?:deja )?(?:ales|cumparat|incercat|comandat|renuntat|reusit|slabit|scapat|schimbat|descoperit|convins)",
  "\\d{1,2} (?:din|dintre) \\d{1,3} (?:de )?(?:medici|doctori|dentisti|specialisti|farmacisti|nutritionisti|dermatologi)",
  "\\d{1,3} ?% (?:dintre|din) (?:romani|oameni|femei|barbati|clienti|parinti|mame|copii|medici|dentisti|utilizatori|firme)",
].join("|");
/* Bani promiși fără risc: „dublezi suma, garantat”. „Câștigi garantat un voucher” și „randament garantat” la o centrală sunt
   altceva. */
const gainSure = (t) => {
  const f = foldKeep(t);
  if (/\b(?:voucher|cupon|bonul?|reducer|premi|puncte|cadou)/.test(f)) return false;
  /* „venitul minim garantat” e un ajutor de la stat */
  if (
    /\b(?:profit|castig|castiguri|venit|venituri) (?:(?!minim)[a-z]+ ){0,2}(?:sigur|garantat)[ae]?\b/.test(
      f,
    )
  )
    return true;
  if (
    /\bcastig(?:i|ati|a)? (?:sigur|garantat) (?:la|din|cu) (?:pariuri|bursa|loto|loterie|cazino|cripto|crypto|jocuri|investitii|trading|forex|actiuni)/.test(
      f,
    )
  )
    return true;
  return (
    /\b(?:profit|castigi|castiguri|castigul|scoti|scoateti|dubl(?:ezi|ati)|tripl(?:ezi|ati)|randament[a-z]*[^.]*investi|investi[^.]*randament)/.test(
      f,
    ) &&
    /\b(?:garantat[ae]?|garantam|fara (?:niciun |nici un )?risc[a-z]*)\b/.test(f) &&
    /\d\s*(?:%|(?:de )?(?:lei|ron|euro))|\bbani|\bprofit|\binvesti/.test(f)
  );
};
/* unde se cumpără: „intră pe site și comandă” e o singură cerere, cu locul ei */
const R_WHERE = ["intră pe site", "scrie sau sună", "vino în magazin"];
/* spune unde, fără să ceară: ajunge când nu e nicio cerere pe față */
const R_HINT =
  "te asteptam|va asteptam|ne gasesti|(?:il|o|le) gasesti|(?:il|o|le|ii) iei (?:din|de la)|se ridica (?:din|de la)|bilete(?:le)? (?:de pe|pe|online|la intrare)|la intrare|comenzi (?:la|pe|prin)|(?:comenzi|detalii|relatii|informatii|programari|rezervari|inscrieri)(?: si [a-z]+)? (?:la|pe|prin|in) (?:telefon|privat|mesaj|mesaje|pm|whatsapp|mail|email|site)|(?:(?:tel|telefon|mobil|whatsapp) )?0[237]\\d{2} ?\\d{3} ?\\d{3}";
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
    /* „100 % bumbac” e „100% bumbac” */
    .replace(/(\d) %/g, "$1%")
    .trim()} `;

/* La fel, dar cu două spații între propoziții: „Facem și livrare. Doar azi” nu mai seamănă cu „livrare doar azi”. */
const adFlatRows = (t) => adSents(t).map(adFlat).join("");
/* graba și stocul, căutate și în text întreg, și pe propoziții */
const adPush = (text, list) => [
  ...new Set([adFlat(text), adFlatRows(text)].flatMap((flat) => rFind(flat, list))),
];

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

/* cuvintele găsite cu care începe un verdict, întregi: între ghilimele pot fi și două puncte */
const adQuoted = (detail) => (/^„[^”]*”(?:, „[^”]*”)*(?=: )/.exec(String(detail ?? "")) || [""])[0];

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

/* ce strigă într-un text: majuscule, semne repetate, litere stricate dinadins. known: numele scrise dinadins cu majuscule;
   codurile cu cifre nu se numără */
const rShout = (text, known) => ({
  caps: [
    ...new Set(
      (text.match(/(?<![\p{L}\p{N}])\p{Lu}{4,}(?![\p{L}\p{N}])/gu) || []).filter(
        (w) => !known.has(foldKeep(w)),
      ),
    ),
  ],
  marks: [...new Set(text.match(/[!?]{2,}/g) || [])],
  odd: [
    ...new Set(
      text.match(
        /(?:\p{L}\.){4,}|(?<![\p{L}\p{N}])(?:\p{L}{1,4}[@$€0]\p{L}{2,}|0\p{L}{3,})(?![\p{L}\p{N}-]*\.\p{L})/gu,
      ) || [],
    ),
  ],
});

/* o adresă: „str. Lungă 5”, „Aleea Florilor 2”, „satul Vale”; „ești sătul” și „o problemă comună” nu sunt, de aceea numele
   de după se cere cu literă mare */
const adWhere = (t) =>
  /(?<!\p{L})(?:[Ss]tr|STR|[Bb]d|BD|[Bb]-?dul|[Bb]ld|[Bb]lvd|[SsȘșŞş]os|[Ss]pl|[Aa]l|[Jj]ud|[Cc]om)\.\s*[\p{L}\d]|(?<!\p{L})(?:[Ss]trada|STRADA|[Bb]ulevardul|[Cc]alea|[Aa]leea|[Pp]ia[tțţ]a|[Ss]plaiul|[SsȘșŞş]oseaua|[Dd]rumul|[Ss]atul|[Cc]omuna|[Oo]ra[sșş]ul|[Mm]unicipiul|[Jj]ude[tțţ]ul|[Ss]at)\s+(?:\p{Lu}|\d)|(?<!\p{L})(?:[Ss]tr|[Bb]-?dul|[Ii]ntrarea)\s+\p{Lu}[\p{L} .-]{2,40}\d|\p{Lu}[\p{L}-]{2,},?\s+nr\.?\s*(?!1\b)\d|\p{Lu}[\p{L}-]+,\s*\p{Lu}[\p{L}-]{3,}(?: \p{Lu}[\p{L}-]+)?\s+\d{1,3}(?!\d|[.,]\d|\s*(?:lei|ron|de|zile|ore|%|\p{Ll}))/u.test(
    String(t ?? ""),
  );

/* Cât încape unde îl pui: pică doar ce nu se poate salva sau nu e primit; ce e doar recomandat se spune ca sfat. */
const R_FITS = { chatgpt: ["ChatGPT", 50, 100], linkedin: ["LinkedIn", 200, 3000] };
function rFits(o, own) {
  const on = rPlatsOf(o),
    n = (t) => [...String(t || "").trim()].length,
    [head, text] = [n(o.head), n(o.text)],
    semne = (x) => `${x} ${de(x)}semne`,
    over = Object.entries(R_FITS)
      .filter(([id, [, h, t]]) => on.includes(id) && (head > h || text > t))
      .map(
        ([, [name, h, t]]) =>
          `la ${name}, ${head > h ? `titlul are ${semne(head)} și încap ${h}` : `textul are ${semne(text)} și încap ${t}`}`,
      ),
    odd = on.includes("tiktok")
      ? own.match(
          /https?:\/\/\S+|\bwww\.\S+|[\w.+-]+@[\w-]+\.[a-z]+|(?<![\p{L}\p{N}.])(?!#\d+(?![\p{L}\p{N}_]))[@#][\p{L}\p{N}_.]*[\p{L}\p{N}_]|\b[a-z0-9-]+\.(?:ro|com|eu|net|shop|store)\b/giu,
        )
      : null;
  if (odd)
    over.push(
      `la TikTok, ${[...new Set(odd)]
        .slice(0, 3)
        .map((x) => `„${x}”`)
        .join(
          ", ",
        )} merge doar dacă reclama pornește dintr-o postare a ta; altfel scoate-l, iar linkul stă pe buton`,
    );
  if (over.length) return { ok: false, detail: over.join("; ") };
  if (on.includes("meta") && text > 150)
    return {
      ok: true,
      detail: `încape; are ${semne(text)}, iar pe telefon se vede întâi începutul, deci folosul stă în primele rânduri`,
    };
  return on.some((id) => R_FITS[id] || id === "tiktok" || id === "meta")
    ? { ok: true, detail: `are ${semne(text)} și încape` }
    : null;
}

/* o: {kind, what, head, text, price:{now,old,min30,ship,end}, confirm:{…}, proof, platforms:[…], pics: câte imagini are;
   la Google: search (cuvintele căutate) și page (pagina pe care o deschide); la „altceva”: then (ce face omul după)}
   look: ce a citit Claude din imagini: [{i, t, h, fg, bg, main}] (i = a câta imagine; h = înălțimea literei mici, în %
   din lățimea imaginii). Două feluri de reguli nu sunt nici trecute, nici picate: un: true, când nu s-a putut verifica, și
   asks: căsuța, când răspunsul îl știe doar omul și n-a confirmat încă. */
function checkAd(o, look) {
  const kind = o.kind,
    any = isAny(kind),
    G = isSearch(kind) ? gRead(o.text) : null,
    applies = R_FOR(kind),
    C = isObj(o.confirm) ? o.confirm : {},
    P = isObj(o.price) ? o.price : {},
    price = Object.fromEntries(["now", "old", "min30", "ship"].map((k) => [k, moneyNum(P[k])]));
  const onImage = Array.isArray(look)
    ? look.filter((x) => isObj(x) && String(x.t || "").trim())
    : [];
  const own = G
    ? G.all.map((x) => x.t).join("\n")
    : [o.head, o.text].filter((x) => String(x || "").trim()).join("\n");
  const full = [own, onImage.map((x) => x.t).join("\n")].filter(Boolean).join("\n");
  /* la Google, fiecare titlu și fiecare descriere e un rând întreg */
  const S = G ? G.all.map((x) => x.t) : adSents(own),
    W = S.map((s) => words(s).length),
    total = W.reduce((a, b) => a + b, 0);
  const flat = adFlat(full);
  const fold = foldKeep(full);
  const res = [];
  const rule = (id, ok, detail, x) => {
    if (applies.includes(id)) res.push(rRule(id, kind, ok, detail, x));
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
  const max = any
    ? Math.max(2, Math.floor((words(full).length / 100) * 3))
    : Math.max(1, Math.floor((words(full).length / 100) * 2));
  if (any && praise.length && A_WISH.test(foldKeep([o.what, full].join(" "))))
    na("r12", "la o urare, laudele sunt la locul lor");
  else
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
        ? `${adN(long.length, "o propoziție", "propoziții")} peste 30 de cuvinte${long.length === 1 ? "" : ", de exemplu"}: „${cut(long[0], 90)}”`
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
  const said = [...S, ...onImage.map((x) => String(x.t))];
  const hidden = rFind(
    flat,
    "pret(?:ul)? (?:in|pe|prin) (?:privat|pv|mesaj|dm|inbox)|detalii (?:si pret(?:ul)? )?in (?:privat|dm|mesaj|inbox)|pret(?:ul)? la cerere|cere pretul|scrie ne pentru pret",
  );
  const shipWords =
      /(livr(?:are|ari|am|ez|eaza|at)|transport|curier|ridic(?:are|i|ati)\b|\bse ridica (?:din|de la|personal)|\b(?:il|o|le|ii) iei (?:din|de la)|predare personala|colet|easybox|locker)/,
    shipTalk = shipWords.test(fold);
  const about = foldKeep([o.what, o.page, full].join(" "));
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
  /* ce citesc regulile din pret.js și mesaje.js; seen: se știe tot textul, și cel de pe imagini, deci ce nu apare chiar
     nu e în material */
  const T = {
    o,
    any,
    G,
    said,
    own,
    full,
    fold,
    about,
    money,
    price,
    total,
    seen: Array.isArray(look) || (!o.pics && !R_IMG.includes(kind)),
  };
  if (hidden.length)
    rule(
      "r19",
      false,
      `${q(hidden)}: prețul se scrie, nu se cere în privat`,
      any ? { stop: false } : {},
    );
  /* un preț spus doar pe zi nu e „scris”: despre el vorbește r60 */
  else if (pDaily(T)?.ok === false) na("r19", "prețul e spus doar pe zi");
  else if (any && money.length) rule("r19", true, "prețul e scris");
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
  else if (isSearch(kind)) {
    /* pe Google se caută des servicii; livrarea se cere doar la ceva ce se trimite */
    const there = shipWords.test(foldKeep(o.page)),
      goods = G_GOODS.test(about);
    rule(
      "r19",
      there || !goods,
      there
        ? "prețul e scris, iar livrarea e pe pagina pe care o deschide"
        : goods
          ? "ai scris prețul, dar nu găsesc cât costă livrarea: pune-o într-o descriere sau pe pagina pe care o deschide reclama"
          : "prețul e scris. Dacă trimiți ceva prin curier, spune și cât costă livrarea",
      { stop: false },
    );
  }
  /* într-o reclamă scurtă livrarea poate sta pe pagină: e un sfat, nu o oprire */
  else
    rule(
      "r19",
      false,
      "ai scris prețul; spune și cât costă livrarea. Dacă nu trimiți nimic, scrie unde se ia produsul",
      { stop: false },
    );

  const cutTalk = any ? anyCut(said) : cutIn(full);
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
  /* „10% la orice produs” nu are un singur preț final; prețul tăiat stă lângă fiecare produs */
  const wide =
    (any || G) &&
    price.old == null &&
    price.now == null &&
    !money.length &&
    /\d\s?%/.test(fold) &&
    /\b(?:la|pe|pentru) (?:orice|tot|toata|toate|intreaga|urmatoarea|prima)\b/.test(fold);
  if (price.old == null && !cutTalk) {
    na("r20", "nu apare nicio reducere");
    na("r21", "nu apare nicio reducere");
  } else if (wide) {
    const why = "reducerea e la mai multe produse, deci prețul de dinainte se scrie la fiecare";
    na("r20", why);
    na("r21", why);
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
  const rush = any ? anyHurry(said, P.end) : null,
    near = said.map(adFlat);
  let hurry = rush
    ? rush.hits
    : adPush(full, R_HURRY).filter(
        (x) =>
          !/^(?:doar|numai) (?:in )?(?:weekend|saptamana|aceasta|luna|perioada)/.test(x) ||
          near.some(
            (s) =>
              s.includes(` ${x} `) && /ofert|reduc|promot|pret|discount|gratis|gratuit|%/.test(s),
          ),
      );
  const crowd = rFind(flat, R_CROWD);
  /* „Reducerea a ținut până pe 10 decembrie” nu mai grăbește pe nimeni */
  if (!rush) hurry = hurry.filter((x) => !near.some((s) => s.includes(` ${x} `) && R_WAS.test(s)));
  const dated = rush ? rush.dated : R_DATE.test(fold) || String(P.end || "").trim(),
    which = q(hurry.slice(0, 3)),
    noEnd = any
      ? `${which}: scrie până când, cu ziua, dacă termenul e adevărat. Altfel, scoate graba`
      : `${which}: scrie ziua și ora la care se termină, dacă chiar se termină atunci. Altfel, scoate graba`;
  const over = adOver(said, P.end, !!cutTalk || price.old != null || hurry.length > 0);
  /* O ofertă trecută iese întreagă: fără dată, dar cu prețul ei, ar părea valabilă mereu. */
  if (over)
    rule(
      "r22",
      false,
      `oferta s-a terminat pe ${over}: scoate oferta întreagă, cu tot cu prețul tăiat, sau pune data nouă`,
      { over },
    );
  else if (crowd.length)
    rule(
      "r22",
      false,
      `${q(crowd.slice(0, 2))}: scoate-l, dacă nu sunt oameni adevărați, numărați chiar acum${hurry.length && !dated ? `. ${noEnd}` : ""}`,
    );
  else if (!hurry.length) na("r22", "nu grăbești pe nimeni");
  else if (!dated) rule("r22", false, noEnd);
  else if (!C.termen)
    ask(
      "r22",
      "termen",
      any
        ? `${which}: confirmă în formular că termenul e adevărat. Altfel, scoate graba`
        : `${which}: confirmă în formular că oferta chiar se termină atunci. Altfel, scoate graba`,
    );
  else rule("r22", true, `${which}: are dată și ai confirmat că e adevărat`);
  const few = any ? anyStock(said) : null,
    stock = few ? few.hits : adPush(full, R_STOCK);
  if (!stock.length) na("r23", any ? "nu spui că sunt puține" : "nu vorbești de stoc");
  else {
    const counted = few
        ? few.counted
        : stock.some((s) => /\d/.test(s)) ||
          /(serie|editie) (?:limitata )?(?:de|la) \d+|(?:locuri(?:le)?|cantitate|numar) (?:sunt )?limitat[ae]?[^.\n]{0,25}\d/.test(
            fold,
          ),
      which = q(stock.slice(0, 3));
    if (!counted)
      rule(
        "r23",
        false,
        `${which}: scrie câte ${any || / locuri/.test(` ${foldKeep(stock.join(" "))}`) ? "" : "bucăți "}sunt cu adevărat. Altfel, scoate propoziția`,
      );
    else if (!C.stoc)
      ask(
        "r23",
        "stoc",
        any || G
          ? `${which}: confirmă în formular că numărul e cel adevărat. Altfel, scoate-l`
          : `${which}: confirmă în formular că numărul e cel din stocul de azi. Altfel, scoate-l`,
      );
    else rule("r23", true, `${which}: ai scris numărul și l-ai confirmat`);
  }
  const renews = /(abonament(?! la newsletter)|reinnoi[a-z]* automat|se reinnoieste)/.test(fold);
  /* Un preț pe lună e o rată doar când plătești așa un lucru care rămâne al tău. La un program, o grădiniță sau o chirie
     e prețul serviciului. Un avans care se scade din preț nu e nici el un credit. */
  const goods =
      /\b(?:e|este|ramane) (?:al|a) (?:tau|ta)\b|\b(?:il|o|le) (?:iei|duci) acasa|(?<!\b(?:din|pe|cu|prin|la) )\b(?:telefon|televizor|laptop|tableta|frigider|aragaz|masina|motocicleta|trotineta|bicicleta|canapea|mobil[ae]\b|saltea|aspirator|centrala|boiler)/.test(
        about,
      ),
    /* „2 rate: la semnare și la montaj” e plata pe etape a unei lucrări */
    staged =
      /\b[2-5] (?:de )?(?:rate|transe)\b/.test(fold) &&
      (
        fold.match(
          /\b(?:la|dupa) (?:semnar|incep|jumatat|final|livrar|predar|montaj|termina|receptie|comanda)[a-z]*/g,
        ) || []
      ).length > 1,
    /* legea cere exemplul întreg la orice reclamă la un credit, și când nu scrie nicio cifră */
    lent =
      /(?<!\bcard(?:ul|uri)? de )\bcredit(?:ul)?\b|\bcredite (?:ipotecare|de nevoi|rapide|online|auto|bancare)\b|\bdobanda\b|\brate (?:fara|egale|lunare|fixe)\b|(?<!nu )\brata (?:lunara|fixa|ta|la (?:credit|banca))\b/.test(
        fold,
      ),
    offered = any && lent && A_LEND.test(fold),
    rate = any
      ? (A_RATE.test(fold) && !staged) ||
        (offered && /\bdae\b|\d ?%[^.\n]{0,20}\bdobanda\b|\bdobanda\b[^.\n]{0,24}\d/.test(fold))
      : lent ||
        /* „rată de promovare 95%” nu se plătește: lângă o rată de plătit stă o sumă */
        (!staged && /\b\d{1,2} (?:de )?rate\b/.test(fold)) ||
        /(?<!nu )\brata\b[^.\n]{0,30}?\d[\d.,]* ?(?:de )?(?:lei|ron|euro|eur\b|€)|\d (?:de )?(?:lei|ron|euro|eur|€)[^.\n\d]{0,12}\brata\b|platesti in \d(?!\d? (?:de )?zile)|\bavans(?:ul)?\b[^.\n]{0,40}\b(?:rat[ae]|pe luna)\b/.test(
          fold,
        ) ||
        (monthly && !service && (goods || (!renews && /\b\d{1,2} (?:de )?luni\b/.test(fold))));
  /* „3 rate fără dobândă” nu ascunde niciun cost; o sumă pe lună, da, până nu scrie câte sunt și cât fac toate */
  const free =
      /\bfara (?:nicio )?dobanda|\b(?:0 ?%|zero) dobanda|\bdobanda (?:de )?(?:0|zero)\b|\brate\b[^.\n]{0,40}\bfara (?:niciun |nici un )?cost(?:uri)?\b(?! ascuns)/.test(
        fold,
      ),
    costless =
      free &&
      !monthly &&
      !A_PARTS.test(fold) &&
      !/\brat[ae](?: lunar[ae])? (?:de |de la |e |a cate )?\d/.test(fold);
  if (!rate && offered)
    rule(
      "r25",
      false,
      "dacă e o reclamă la un credit, legea cere exemplul întreg: dobânda și DAE, pe cât timp și cât plătește omul în total",
      { stop: false, fix: "" },
    );
  /* „Plătești mai târziu” e o ofertă, dar nu are nici rate, nici dobândă: omul trebuie doar să știe că poate fi refuzat. */
  else if (!any && R_LATER.test(fold) && (!rate || (costless && !/\brate?\b/.test(fold)))) {
    const terms = R_TERMS.test(fold);
    rule(
      "r25",
      terms,
      terms
        ? "spui că plata amânată are condiții"
        : "la plata amânată, spune cine poate și că se face o verificare, sau pune lângă ea „Vezi condițiile”",
      { stop: false, fix: "" },
    );
  } else if (!rate) na("r25", "nu apar rate");
  else if (costless)
    rule(
      "r25",
      money.length > 0,
      money.length
        ? "ratele n-au dobândă, iar prețul întreg e scris"
        : "scrie lângă rate și prețul întreg",
      { stop: false, fix: "" },
    );
  else {
    /* „300 de lei, în 3 rate de câte 100” între vecini: socoteala iese, deci nu se ascunde nicio dobândă */
    const even = any && A_PARTS.exec(fold),
      fair = !!even && money.some((v) => Math.abs(v - even[1] * moneyNum(even[2])) < 1);
    /* „pe 25 de ani” e durata unui credit; „2 ani garanție” nu */
    const n =
        /\b\d{1,3}\s*(?:de\s+)?(?:rate|luni|plati)/.test(fold) ||
        (/\bcredit/.test(fold) &&
          /(?<!garantie (?:de )?)\b\d{1,2} (?:de )?ani\b(?! (?:de )?(?:garantie|experienta))/.test(
            fold,
          )),
      sum =
        /(total|in total|pret(?:ul)? (?:intreg|total)|suma totala)/.test(fold) || money.length > 1,
      /* la un credit cu dobândă, dobânda singură nu spune tot: DAE are și comisioanele */
      paid = lent && !free,
      cost =
        fair ||
        (paid ? /\bdae\b/.test(fold) : /(dobanda|dae|comision|cost(?:ul)? credit)/.test(fold));
    const lack = [
        n ? "" : "numărul de rate",
        sum ? "" : "suma întreagă",
        cost
          ? ""
          : paid
            ? `${/\bdobanda\b/.test(fold) ? "" : "dobânda și "}DAE (cât costă creditul pe an, cu tot cu comisioane)`
            : "dobânda sau costul creditului",
      ].filter(Boolean),
      near = /\brat[ae]\b/.test(fold)
        ? "rată"
        : /\bcredit/.test(fold)
          ? "credit"
          : monthly
            ? "suma pe lună"
            : "dobândă";
    rule(
      "r25",
      !lack.length,
      lack.length
        ? `scrie ${G ? "într-o descriere" : `lângă ${near}`}: ${lack.join(", ")}`
        : "rata, numărul de rate, suma și costul sunt scrise",
    );
  }
  const /* la un preț pe lună, felul în care oprești e un sfat bun, nu o oprire; chiria și grădinița au contractul lor */
    likely =
      monthly &&
      !rate &&
      !/(chiri|apartament|garsonier|camer[ae]|gradinit|cresa|scoala|salari|castig)/.test(about);
  if (any ? !A_RENEW.test(fold) : !renews && !likely)
    na("r26", any ? "nu se reînnoiește nimic singur" : "nu e abonament");
  else {
    /* într-un titlu de 30 de semne nu încap toate: la Google, restul poate sta pe pagină */
    const stopT =
        /(anulez|anulezi|anulare|oprest|opresti|oprit|renunti|renunta|dezabone|fara (?:obligatii|contract))/.test(
          G ? `${fold}\n${foldKeep(o.page)}` : fold,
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
        ? `scrie ${G ? "într-o descriere sau pe pagina pe care o deschide reclama" : "lângă preț"}: ${[money.length ? "" : "cât costă", often ? "" : "cât de des se plătește", stopT ? "" : "cum se oprește"].filter(Boolean).join(", ")}`
        : "suma, ritmul și oprirea sunt scrise",
      any || (renews && !G) ? {} : { stop: false },
    );
  }

  /* cinstea */
  const health = anyIll(flat).filter(
    (x) =>
      !(/grasim/.test(x) && R_GREASE.test(about)) &&
      !(/ (?:boli|ciuperc)/.test(x) && R_PLANT.test(about)),
  );
  const kilos =
    /(\d+)\s*(?:de\s+)?(?:kg|kilograme)[^.\n]{0,30}\b(?:in|intr-o|pe)\b[^.\n]{0,12}(?:zi|zile|saptaman|luna|luni)/.test(
      fold,
    ) && /(slab|pierz|dai jos|scap)/.test(fold);
  const heals = q([...health, ...(kilos ? ["kilograme într-un termen"] : [])].slice(0, 4)),
    heal = any || G ? anyHeal(fold, health, kilos, !!G) : "",
    /* cine strânge bani pentru un bolnav și cine îl tratează au altceva de scris decât cine vinde un produs */
    instead = A_FUND.test(about)
      ? "nu poți promite că se vindecă; scrie ce boală e și la ce ajung banii"
      : anyClinic(about)
        ? "nici un cabinet nu poate promite asta; scrie ce tratezi și cum"
        : "";
  if (health.length && !kilos && anyCare(about, health))
    na("r28", "e vorba de îngrijire medicală, nu de un produs care vindecă");
  else if (
    !health.length &&
    !kilos &&
    !C.dovezi &&
    (!any || pSells(T)) &&
    R_SUPPL.test(about) &&
    R_SUPPL_SAYS.test(fold)
  )
    ask(
      "r28",
      "dovezi",
      `${pSaid(T, R_SUPPL_SAYS.exec(fold)[0])}: la un supliment, spune-o doar dacă scrie așa pe eticheta lui notificată. Dacă scrie, confirmă în formular că ai dovada`,
    );
  else if ((any || G) && !heal)
    rule(
      "r28",
      true,
      health.length || kilos
        ? "nu promiți nimănui nimic despre sănătate"
        : "n-am găsit nicio promisiune de vindecare",
    );
  else if (heal === "dovada" && C.dovezi) rule("r28", true, `${heals}: ai confirmat că ai dovada`);
  else if (heal === "dovada")
    ask("r28", "dovezi", `${heals}: confirmă în formular că ai dovada. Altfel, scoate propoziția`);
  else if (A_HEAL[heal]) rule("r28", false, `${heals}: ${instead || A_HEAL[heal]}`);
  else
    rule(
      "r28",
      !health.length && !kilos,
      health.length || kilos
        ? `${heals}: ${instead || "nu e voie la mâncare, suplimente și cosmetice, iar la orice alt produs e interzis dacă nu e adevărat și dovedit; scrie ce este produsul și din ce e făcut"}`
        : "n-am găsit nicio promisiune de vindecare",
    );
  /* ce se vede și fără Claude la regulile lui: vina spusă pe față, premiul plătit, banii promiși */
  const shame = rFind(flat, R_SHAME),
    prize = rFind(flat, R_PRIZE),
    rich = said.filter(gainSure),
    /* un procent cu oamenii sau cu sursa lui alături („potrivit INS”) are deja dovada în text, iar „30% dintre clienți au
       întrebat de sâmbătă”, scris echipei, nu promite nimic. Un câștig promis cere dovada oricui i-ar fi scris. */
    earn = rFind(flat, R_EARN).filter(
      (x) => !(/%|^\d+ (?:din|dintre) \d/.test(x) && (P_COUNTED.test(fold) || pPrivate(T))),
    );
  if (shame.length)
    rule(
      "r31",
      false,
      `${q(shame.slice(0, 3))}: scoate-o; spune simplu ${any ? "de ce e nevoie și ce poate face omul" : "ce câștigă omul"}`,
    );
  if (prize.length)
    rule(
      "r24",
      false,
      `${q(prize.slice(0, 2))}: un premiu pentru care omul plătește ceva e interzis; dă-l fără niciun cost sau scoate promisiunea`,
    );
  if (rich.length)
    rule(
      "r27",
      false,
      `„${cut(rich[0], 90)}”: nimeni nu poate garanta un câștig; scoate promisiunea și spune și ce se poate pierde`,
    );
  else if (earn.length && !C.dovezi)
    ask(
      "r27",
      "dovezi",
      `${q(earn.slice(0, 3))}: confirmă în formular că ai dovada. Altfel, scoate cifra`,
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
    (any
      ? A_VOICES
      : /recenzi|clienti (?:multumiti|fericiti)|cumparatori multumiti|clientii (?:nostri )?(?:spun|ne spun|scriu)/
    ).test(fold);
  if (!revs) na("r29", any ? "nu apar părerile altora" : "nu apar recenzii");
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
        any
          ? "confirmă în formular că părerile sunt de la oameni adevărați. Altfel, scoate-le"
          : "confirmă în formular că recenziile sunt de la clienți adevărați, iar la cele primite pentru o reducere sau un produs gratuit scrie asta. Altfel, scoate-le",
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
  const vague = said.flatMap((t) => {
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
    /* numele de produse scrise dinadins cu majuscule nu se numără */
    const { caps, marks, odd } = rShout(
      own,
      new Set((String(o.what || "").match(/\p{Lu}{4,}/gu) || []).map(foldKeep)),
    );
    /* un titlu de meniu sau un afiș scurt, citit din mers, e scris des cu majuscule; un text întreg, nu */
    const sign = total <= 30 && A_SIGN.test(foldKeep(o.what));
    const loud = any
      ? !sign && caps.length > 4 && caps.length * 2 > words(own).filter((w) => w.length > 3).length
      : caps.length > 1;
    const bad = [...(loud ? caps.slice(0, 4) : []), ...marks.slice(0, 2), ...odd];
    rule(
      "r42",
      !bad.length,
      bad.length
        ? `scrie normal: ${q(bad)}`
        : sign && caps.length > 4
          ? "un text scurt, citit de departe, poate fi scris cu majuscule"
          : "fără majuscule sau semne puse ca să strige",
    );
  }
  for (const [id, key, yes, no] of [
    [
      "r34",
      "eticheta",
      "ai confirmat eticheta",
      "confirmă în formular că pui eticheta de reclamă a platformei și că scrii pe imagine sau pe clip unde AI-ul pare real",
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
  ]) {
    if (id === "r38" && any && !o.pics) na(id, "nu ai pus nicio imagine");
    else if (C[key]) rule(id, true, yes);
    else if (id === "r38" && any)
      ask(id, key, "confirmă în formular că ai acordul oamenilor care se văd în imagine");
    else ask(id, key, no);
  }
  if (applies.includes("r82")) {
    const fit = rFits(o, own);
    if (fit) rule("r82", fit.ok, fit.detail);
    else na("r82", "pentru locul bifat nu știm o limită");
  }
  if (G) gCheck(G, o, { rule, na, ask, unread, money, fold, price, C });
  checkMore(T, applies, { rule, na, ask, has: (id) => res.some((r) => r.id === id) });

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
    const when =
        [
          ...fold.matchAll(
            /(?:livr|ajunge|primesti|curier|expedi|trimitem)(?:(?!retur|garant|valabil)[^.\n]){0,60}(?:\n(?!retur|garant|valabil)[^.\n]{0,25})?/g,
          ),
        ].some(
          ([part]) =>
            /\d{1,3}\s*(?:de\s+)?(?:zile|zi\b|ore|ora\b|h\b)|\b(?:maine|poimaine|a doua zi|in aceeasi zi|pe loc)\b/.test(
              part,
            ) || R_ARRIVES.test(part.replace(R_ROUNDS, " ")),
        ) || R_ARRIVES_ON.test(fold),
      back = /(retur|returnez|returnar|retragere|dai inapoi|trimiti inapoi)/.test(fold),
      days = /\b(14|15|20|28|30|45|60|90|100|365)\s*(?:de\s+)?zile/.test(fold);
    const gap = [
      shipTalk ? "" : "livrarea",
      shipTalk && !when ? "ziua în care ajunge („ajunge vineri, 8 ianuarie”) sau în câte zile" : "",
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
    ...(G ? { search: G } : {}),
  };
}

/* ---------- ce n-are voie să apară într-o variantă nouă dacă nu era nicăieri în ce a dat autorul ---------- */
/* clienți, recenzii și păreri de care autorul n-a pomenit */
const R_VOICE =
  "client(?:ii|i|ele|ela) (?:nostri|noastre|multumiti|multumite|fericiti|fericite|spun|ne spun|il recomanda|o recomanda|ne recomanda)|cumparatori (?:multumiti|fericiti)|(?:zeci|sute|mii|milioane) de (?:clienti|cliente|oameni|romani|familii|femei|barbati|mame|parinti|cumparatori|comenzi)|spune un client|spune o clienta|recomandat(?:a|e)? de|preferat(?:a|ul)? (?:de|al)|ales(?:ul)? de|iubit(?:a|ul)? de|recenzi[a-z]*|testimonial[a-z]*|bestseller(?:ul)?|best seller(?:ul)?";
/* lucruri date pe gratis */
const R_FREE =
  "gratuit(?:a|e|i)?|gratis|bonus(?:ul)?|fara cost(?:uri)?|0 lei|zero lei|primesti (?:[a-z0-9]+ ){0,4}cadou|facem cadou|plus (?:un )?cadou";
/* „fără bani”, „gratuit” și „gratis” spun același lucru: dacă autorul l-a scris într-un fel, varianta îl poate spune altfel */
const R_NOPAY =
  "gratuit(?:a|e|i)?|gratis|fara (?:bani|plata|cost(?:uri)?)|(?:0|zero) lei|nu (?:costa|platesti|platiti) nimic";
/* promisiuni despre bani, garanție și livrare */
const R_SURE = "banii inapoi|garanti[a-z]*|pe viata|retur (?:gratuit|simplu|usor)|livrare rapida";
/* când ajunge la om: „ajunge mâine”, „livrăm în două zile”, „comanzi azi, vine mâine” */
const R_NEXT = "(?:maine|poimaine|a doua zi|(?:in )?ziua urmatoare|peste noapte)",
  R_DAY = `(?:azi|astazi|(?:in )?aceeasi zi|${R_NEXT})`,
  R_MORNING = "(?: (?:dis de |de )?(?:dimineata|pranz|seara)| la pranz| dupa (?:amiaza|masa))?",
  /* „comandă azi sau mâine”, „comandă azi, nu mâine” */
  R_NO_JOIN = "(?!(?:nu|sau|ori|nici|pana|pentru) )",
  /* „primești mâine musafiri” e din viața cititorului */
  R_GUESTS =
    "(?:musafir|oaspet|vizit|invitat|pe cineva|un (?:mesaj|mail|sms|telefon|raspuns)|raspuns|nota|note|bani)",
  R_DAYS_N = `(?:\\d+|${R_SPOKEN})`,
  R_SOON = [
    `(?:livr[a-z]*|ajunge|expedi[a-z]*|trimitem|aducem|curierul|(?:(?:colet|comenzi|pachet|produse)[a-z]*(?: [a-z]+){0,2}|(?!fetele|mamele|femeile)[a-z]{4,}le) ajung)(?: [a-z]+){0,3} (?:${R_DAY}|(?:in|dupa) (?:[a-z]+ ){0,2}(?:${R_DAYS_N}|o)(?: ${R_DAYS_N})? (?:de )?(?:zile|zi|ore|ora|minute))`,
    `(?:vine|vin|primesti|primiti)(?: [a-z]+){0,3} (?:in|dupa) (?:[a-z]+ ){0,1}(?:${R_DAYS_N}|o)(?: ${R_DAYS_N})? (?:de )?(?:zile|zi|ore|ora)`,
    `(?:comanzi|comandati|comanda|platesti)(?: [a-z0-9]+){0,4} (?:vine|ajunge|o ai|il ai|le ai|primesti|primiti)(?: [a-z]+){0,2} ${R_DAY}`,
    /* „azi comanzi, mâine o aprinzi” */
    `(?:azi|astazi|acum|diseara) (?:o |il |le )?(?:comanzi|comandati|comanda|platesti|dai comanda)(?: ${R_NO_JOIN}[a-z]+){0,2} ${R_NEXT}(?= )`,
    `(?:comanzi|comandati|comanda)(?: ${R_NO_JOIN}[a-z0-9]+){0,3} (?:o|il|le) [a-z]+ ${R_NEXT}`,
    `(?:comanzi|comandati|comanda) ${R_WEEK} (?:iar |si )?${R_WEEK} (?:o|il|le|e|ai|ajunge|vine)`,
    `(?:iti|va|ti|vi) vine ${R_NEXT}|vine ${R_NEXT} (?:cu|prin) (?:curier[a-z]*|posta)|(?:pleaca|trimis[ae]?|expediat[ae]?) (?:chiar )?(?:in aceeasi zi)`,
    `(?:comanzi|comandati|comanda)(?: ${R_NO_JOIN}[a-z0-9]+){0,3} ${R_NEXT} (?:o|il|le|esti|ai|miroase|incepi)`,
    `(?:o|il|le) (?:ai|aveti|primesti|primiti)(?: deja)? (?:in aceeasi zi|${R_NEXT})`,
    `(?:primesti|primiti) (?:in aceeasi zi|${R_NEXT})(?! ${R_GUESTS})`,
    `(?:vine|e|este) ${R_DAY} (?:la tine|la usa|acasa la tine)|(?:e|este|vine) (?:deja )?(?:la (?:tine|voi)|(?:in fata |la )usa(?: ta)?|acasa la tine) ${R_DAY}`,
    /* „Vine mâine.”, singură în propoziție */
    `(?<=^ |  )vine ${R_DAY}(?=  | $)`,
    `${R_DAY}${R_MORNING} (?:(?:e|este|vine|ajunge|va fi) (?:deja )?(?:la (?:tine|voi|usa)|acasa la tine)|(?:o|il|le) (?:ai|aveti|primesti|primiti))`,
  ].join("|"),
  R_CARRY = /livr|ajung|curier|trimit|expedi|primes|primit|\bvin[ei]?\b|aduc|\bgata\b|ridic/;
/* felul în care e făcut: se cere dovadă, deci nu se ghicește */
const R_MADE =
  "bio|eco|organic(?:a|e|i)?|handmade|(?:lucrat|facut|cusut)(?:a|e)? (?:manual|de mana(?! (?:ta|mea|lui|ei|noastra|voastra|dumneavoastra) ))|fabricat(?:a|e)? in|(?:produs|facut)(?:a|e)? in romania|original(?:a|e)?|autentic(?:a|e)?|testat(?:a|e)?|aprobat(?:a|e)?|brevetat(?:a|e)?|premiat(?:a|e)?|impermeabil(?:a|e)?|antibacterian(?:a|e)?|hipoalergenic(?:a|e)?|cu traditie|de generatii|din tata in fiu";
/* premii și medalii; „un premiu” se caută și la autor, oricum l-ar fi scris */
const R_WON =
  "(?:premi(?:ul|u|i|ile|ii)|locul|medali(?:a|e|i)) (?:1|i|intai|national[a-z]*|international[a-z]*|de (?:aur|argint|bronz)|(?:pentru|la) (?:cel|cea|cele|calitate|gust|design|inovatie))|(?:am|a|au) (?:luat |castigat |primit )(?:[a-z0-9]+ ){0,2}(?:premi|medali|trofe|distincti)[a-z]*|multipremi[a-z]*|laureat[a-z]*|\\d+ (?:de )?(?:premii|medalii|trofee)";
/* oameni care cumpără deja, fără număr: „clienții revin”, „mulți o au deja” */
const R_FANS =
  "(?:clientii|clientele|cumparatorii|oaspetii|turistii|pacientii|cursantii|vizitatorii) (?:(?:nostri|noastre|ne|se|o|il|le|mereu|spun) ){0,2}(?:revin|intorc|cer|iubesc|adora|vor|aleg|prefera|cumpara|comanda|recomanda|lauda|multumesc)|(?:parintii|mamele|copiii|femeile|barbatii|romanii|medicii|specialistii) (?:o|il|le|ne) (?:adora|iubesc|aleg|prefera|recomanda|lauda|cer)|(?:preferat|favorit)(?:a|ul|ele|ii)? (?:clientilor|clientelor|cumparatorilor|oaspetilor|turistilor|tuturor)|multi (?:oameni |clienti )?(?:deja )?(?:o|il|le|l) au(?: deja)?|(?:toti |toata lumea )(?:o|il|le) (?:vor|vrea|cumpara|comanda)|(?:vecinii|altii|toti) (?:(?:si|deja|tai) ){0,2}au (?:deja )?(?:luat|cumparat|comandat|rezervat)";
/* un termen de comandă pe care autorul nu l-a dat; la el în text e doar o informație */
const R_TILL = `(?:inscrieri|inscrierile|comenzi|comenzile|rezervari|rezervarile|programari|programarile)(?: se fac)?(?: doar| numai)? pana ${R_UNTIL}`;
/* „realizat manual”, „făcut de mână” și „handmade” spun același lucru; „manual de folosire” e o carte */
const R_HAND = / (?:handmade|manual(?! de )|de mana) /;
const R_APPS = new Set("facebook instagram tiktok google youtube whatsapp messenger ai".split(" "));
const R_FEAST_DAY =
  /(?<!\d)(?:8 martie|1 martie|1 decembrie|14 februarie|24 ianuarie|1 iunie)(?!\p{L})/giu;
/* câte lucruri s-au înșirat deja în text sau câte cuvinte scrie omul: o numărătoare, nu un fapt */
const R_COUNTED =
  /(?<!\p{L})(?:dou[ăa]|doi|trei|patru|cinci|[2-5])\s+(?:lucruri|cuvinte|vorbe|întrebări|rânduri|motive|semne|pași|sfaturi)(?!\p{L})/giu;
/* „Trei plante: mentă, fenicul și coada-șoricelului”: câte lucruri ale autorului sunt înșirate alături se vede, deci nu e o
   cifră nouă. „Trei ani” sau „3 kg” nu numără un șir. Întoarce textul fără numerele astea. old: ce a scris autorul, turtit. */
const R_LISTED = [
  [3, "trei"],
  [4, "patru"],
  [5, "cinci"],
  [6, "[șs]ase"],
  [7, "[șs]apte"],
  [8, "opt"],
  [9, "nou[ăa]"],
].map(([n, word]) => [
  n,
  new RegExp(
    `(?<![\\p{L}\\d.,])(?:${n}|${word})(?= (?!(?:ani|luni|zile|ore|minute|secunde|săptămâni|lei|ron|euro|bani|ori|kg|kilograme|g|grame|l|litri|ml|m|metri|cm|mm|km|clienți|cliente|oameni|persoane|recenzii|stele)(?!\\p{L}))\\p{L})`,
    "giu",
  ),
]);
const R_LIST =
  /[^\s,.:;!?]+(?:, [^,.:;!?\n]{1,40}){1,7} (?:și|si|sau) [^\s,.:;!?]+|[^\s,.:;!?]+(?:, [^\s,.:;!?]+){2,7}(?=[.!?\n]|$)/gu;
/* „Toate trei, 35 de lei”, sub „ciorbă”, „șnițel” și „papanași”: numără ce e scris chiar deasupra, nu aduce o cifră nouă. */
const R_TOATE = /(?<!\p{L})toate (?:cele )?(dou[ăa]|trei|patru|cinci|[2-5])(?!\p{L})/giu;
const adAllOf = (text, old) =>
  String(text).replace(R_TOATE, (m, n, at, all) => {
    const above = all
      .slice(0, at)
      .split(/[,\n]| și /)
      .filter((x) => x.trim() && old.includes(adFlat(x).trim()));
    return above.length >= numVals(n)[0] ? " " : m;
  });
function adUncount(text, old) {
  const rows = String(text).split(/(?<=[.!?]\s+|\n\s*)(?=\S)/),
    /* șirurile din fiecare propoziție, dacă fiecare lucru din ele e la autor */
    sizes = rows.map((row) =>
      [...row.matchAll(R_LIST)]
        .map(([list]) => list.split(/, | (?:și|si|sau) /))
        .filter((items) => items.every((x) => old.includes(adFlat(x).split(" ", 2).join(" "))))
        .map((items) => items.length),
    );
  return rows
    .map((row, i) => {
      const near = sizes.slice(Math.max(0, i - 1), i + 2).flat();
      return R_LISTED.filter(([n]) => near.includes(n)).reduce(
        (t, [, re]) => t.replace(re, " "),
        row,
      );
    })
    .join("");
}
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
/* „24 de mii”, „24 000” și „24k” sunt 24.000: altfel ar trece drept cele 24 de povești ale autorului. n = cum e scris numărul
   din fața lui „k”: „filmat 4K” poate fi și „4”. */
const adDigits = (t) =>
  [
    ...String(t || "").matchAll(
      /(?<![\d.,])([1-9]\d{0,2}(?:[ \u00a0\u202f\u2009]\d{3})+)(?!\d)|(\d[\d.,]*)(?:\s+(?:de\s+)?(mii|milioane)(?!\p{L})|\s?(k)(?![\p{L}\p{N}]))?/giu,
    ),
  ]
    .map(([raw, spaced, plain, big, k]) => {
      const n = moneyNum(spaced || plain);
      return {
        raw: spaced || big || k ? raw : plain.replace(/[.,]$/, ""),
        v: n == null ? null : n * (k ? 1e3 : NUMM[(big || "").toLowerCase()] || 1),
        ...(k ? { n } : {}),
      };
    })
    .filter((x) => x.v != null);
/* socoteala făcută din prețurile autorului nu e o cifră inventată: economia, procentul, totalul cu livrare */
function adMath(price) {
  const P = isObj(price) ? price : {},
    [now, old, min30, ship] = ["now", "old", "min30", "ship"].map((k) => moneyNum(P[k])),
    base = old != null && min30 != null ? Math.min(old, min30) : old,
    out = [];
  if (now != null && ship != null) out.push({ v: now + ship, u: "lei" });
  /* „cel mai mic preț din ultimele 30 de zile” */
  if (min30 != null) out.push({ v: 30, u: "zile" });
  if (now != null && base > now) {
    const pc = (1 - now / base) * 100;
    out.push({ v: base - now, u: "lei" });
    for (const v of [Math.floor(pc), Math.round(pc), pc.toFixed(1)]) out.push({ v: +v, u: "pct" });
  }
  return out.map(({ v, u }) => ({ v: Math.round(v * 100) / 100, u, k: 1 }));
}
/* Socoteala pe care o poate face și cititorul: „8 lecții, 480 de lei, adică 60 de lei lecția”, „6 bucăți, 108 lei”, „cu
   livrare, 33 de lei”, „6 cărți la 24 de copii: 18 rămân fără”, „o carte se împarte la 4”. Numerele din care iese sunt ale
   autorului (have, iar prices sunt banii lui) și sunt scrise și ele în textul nou; altfel e o cifră nouă. La Google (alone),
   rândul stă singur, iar prețul e în alt titlu. Cât economisește omul socotește adMath, după regula reducerilor. */
const R_BOTH = /(?<![a-z])(?:amandoua|amandoi|ambele|ambii|perech[a-z]*|sus si jos)(?![a-z])/;
/* „6 bucăți de 18 lei fac 108”: totalul poate sta fără „lei” */
const R_MAKES =
  /(?<![a-z])(?:fac|face|inseamna|adica|total(?: de)?|iese|ies)\s+(\d[\d.,]*)|=\s*(\d[\d.,]*)/g;
const R_WORKED = [
  [
    /raman|ramane|restul|diferenta|de atunci|lipsesc|lipseste|mai trebuie|fara|n-au|nu au|pleaca/,
    (a, b) => a - b,
  ],
  [/ajung|ajunge|ajungem|devin|total|totul|impreuna/, (a, b) => a + b],
  [/imparte|impart|cate|una la|unul la|(?:o|un) [a-z]+ (?:la|pentru)/, (a, b) => a / b],
].map(([re, sum]) => [new RegExp(`(?<![a-z])(?:${re.source})(?![a-z])`), sum]);
/* cât ține: „20 de seri, câte două ore” din 40 de ore. Trece doar dacă iese exact, iar numărul la care împarți stă în aceeași
   propoziție. Clienți sau procente nu trec așa niciodată. */
const R_LASTS =
  /^(?:de )?(?:seri|nopti|dimineti|zile|saptamani|luni|ore|minute|cani|cesti|portii|mese|spalari|folosiri)(?![a-z])/;
function adLasting(text, have) {
  const out = new Set();
  for (const s of String(text).split(/[!?]|\.(?!\d)|\n/)) {
    const f = foldKeep(s),
      said = [...new Set([...adDigits(s).map((x) => x.v), ...numVals(s)])].filter((v) => v > 1),
      lasts = (v) =>
        [...f.matchAll(/(?<![\d.,])\d+(?![\d.,]*\d)/g)].some(
          (m) => Number(m[0]) === v && R_LASTS.test(f.slice(m.index + m[0].length).trimStart()),
        );
    for (const v of said)
      for (const k of said)
        if (v !== k && !have.has(v) && lasts(v) && have.has(v * k)) out.add(v).add(k);
  }
  return out;
}
function adWorked(text, have, prices, alone) {
  const flat = foldKeep(text),
    vals = (t) =>
      [...adDigits(t), ...adNums(t)]
        .map((x) => x.v)
        .concat(numVals(t))
        .filter((v) => v > 1),
    all = [...new Set([...vals(text), ...(R_BOTH.test(flat) ? [2] : [])])],
    rows = String(text).split(/[.!?](?!\d)|\n/),
    mine = all.filter((v) => have.has(v)),
    lei = alone ? [...prices] : mine.filter((v) => prices.includes(v)),
    is = (a, b) => Math.round(a * 100) === Math.round(b * 100),
    /* la fel, „2.400 lei sus sau jos, 4.800 ambele” */
    totals = [
      ...[...flat.matchAll(R_MAKES)].map((m) => moneyNum(m[1] || m[2])),
      ...rows
        .filter((s) => R_BOTH.test(foldKeep(s)))
        .flatMap(vals)
        .filter((v) => lei.some((p) => is(2 * p, v))),
    ],
    money = moneyIn(text),
    /* „2.400 lei sus și 2.400 jos, adică 4.800” */
    twice = adDigits(text)
      .map((x) => x.v)
      .filter((v, i, L) => L.indexOf(v) < i),
    paid = [...money, ...totals].filter((v) => v != null && !have.has(v)),
    out = new Set();
  /* un total se poate sprijini pe altul: „cinci bucăți, 90 de lei; cu livrare, 105 lei” */
  for (let more = true; more;) {
    more = false;
    for (const v of paid.filter((x) => !out.has(x))) {
      /* numărul de bucăți poate fi nou, dacă totalul iese */
      const n = all.find((x) => x % 1 === 0 && x !== v && lei.some((p) => is(p * x, v))),
        made = lei.flatMap((p) => [
          ...mine.map((x) => p / x),
          ...lei.filter((q) => q !== p || twice.includes(p)).map((q) => p + q),
        ]);
      if (!n && !made.some((x) => is(x, v))) continue;
      if (n) out.add(n);
      out.add(v);
      lei.push(v);
      more = true;
    }
  }
  /* la oameni și lucruri, doar dacă propoziția spune ce fel de socoteală e: „rămân”, „ajunge la”, „se împarte la” */
  const worked = (v, sum) => mine.some((a) => mine.some((b) => a !== b && sum(a, b) === v));
  for (const s of rows)
    for (const [re, sum] of R_WORKED)
      if (re.test(foldKeep(s))) for (const v of vals(s)) if (worked(v, sum)) out.add(v);
  /* „schimbată la 180.000, iar acum are 212.000: a mers 32.000 cu ea”: la numere mari, diferența nu iese din întâmplare. La
     bani, ce spui că economisește omul are legea lui. */
  for (const v of all)
    if (v >= 1000 && !money.includes(v) && worked(v, (a, b) => a - b)) out.add(v);
  return out;
}
/* nume proprii noi: litera mare din mijlocul propoziției, la un cuvânt care nu apare la autor și nici nu e unul obișnuit */
function adNames(src, text) {
  const have = flatR(src),
    common = lowVocab();
  /* un rând nou e un început de propoziție, la fel ce vine după „[se vede: …]”; „te-ai” e scris la autor „te ai”, după ce
     pleacă semnele */
  return [
    ...new Set(
      String(text ?? "")
        .split(/[\n\]]/)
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
    .filter((q) => !q.endsWith("?") && words(q).length >= 5 && !flatR(src).includes(flatR(q)))
    /* „O clientă ne-a scris: „E perfectă!””, oricât de scurt */
    .concat(
      [
        ...String(text ?? "").matchAll(
          /(?:\b(?:ne|mi)-a(?:u)? (?:scris|zis|spus)|client[ăa]?(?: [\p{L}-]+){0,3})\s*:?\s*[„«"]([^”“»"]{2,60})[”“»"]/giu,
        ),
      ]
        .map((m) => m[1].trim())
        .filter((q) => words(q).length < 5 && !q.endsWith("?") && !flatR(src).includes(flatR(q))),
    );
/* De ce ține fiecare număr, după cuvântul de lângă el: „40 de ore” nu dă voie nici la „−40%”, nici la „40 de clienți”. k = de câte
   ori intră în unitatea de bază, ca „2 ani” și „24 de luni” sau „0,5 kg” și „500 g” să fie tot una. */
const R_UNITS = [
  ["lei|leu|ron", "lei", 1],
  ["euro|eur|€", "euro", 1],
  ["%|la suta|procente", "pct", 1],
  ["ani|an", "luni", 12],
  ["luni|luna", "luni", 1],
  ["saptamani|saptamana", "zile", 7],
  ["zile|zi", "zile", 1],
  ["ore|ora|h", "zile", 1 / 24],
  ["minute|minut|min", "zile", 1 / 1440],
  ["milimetri|mm", "lung", 1],
  ["centimetri|cm", "lung", 10],
  ["mp|m2|metri patrati|metru patrat", "arie", 1],
  ["metri|metru|m", "lung", 1000],
  ["kilometri|km", "lung", 1e6],
  ["grame|g", "greu", 1],
  ["kilograme|kilogram|kile|kg", "greu", 1000],
  ["mililitri|ml", "plin", 1],
  ["litri|litru|l", "plin", 1000],
  ["clienti|cliente|cumparatori|cumparatoare", "clienti", 1],
  ["recenzii|recenzie|pareri|review(?:-?uri)?|stele", "pareri", 1],
  [
    "oameni|persoane|familii|femei|barbati|mame|parinti|romani|copii|elevi|studenti|adulti|invitati",
    "oameni",
    1,
  ],
].map(([w, u, k]) => ({ re: new RegExp(`^(?:${w})$`), w, u, k }));
const R_AFTER = new RegExp(
    `^(?:\\s*(?:-|x|×|/|sau|pana la)\\s*\\d[\\d.,]*)*\\s*(?:de\\s+)?(${R_UNITS.map((x) => x.w).join("|")})(?![a-z]|-[a-z])`,
  ),
  /* „40 de oameni o au deja” numără cumpărători, „pentru 4 persoane” nu */
  R_BOUGHT =
    /^ (?:[a-z]+ ){0,3}(?:(?:au|a) (?:deja )?(?:cumparat|comandat|rezervat|vazut|cerut|ales|incercat|gustat|folosit|venit|trecut|revenit|ramas)|s-(?:au|a) (?:deja )?(?:inscris|abonat)|(?:o|il|le|l) (?:au|folosesc|poarta|cumpara|comanda|recomanda|vor)|ne (?:recomanda|aleg))/,
  /* numerele scrise cu litere; „noua” e număr doar lângă ceva care se numără */
  R_SPELL = (() => {
    const say = Object.keys(NUMV).filter((w) => NUMV[w] > 1 && w !== "noua"),
      one = `(?:${say.join("|")}|noua(?= (?:ani|luni|zile|ore|minute|saptamani|lei|euro|clienti|oameni|persoane|la suta)(?![a-z])))`,
      big = `(?:${Object.keys(NUMM).join("|")})`;
    return new RegExp(
      `(?<![a-z])(?:${one}|(?:o|un) (?=${big}(?![a-z])))(?:(?: (?:si )?| ?)(?:${one}|${big}|noua))*(?![a-z])`,
      "g",
    );
  })();
/* „cinci ani” și „5 ani” sunt aceeași cifră: numerele scrise în litere, scrise cu cifre */
const adFigures = (t) => foldKeep(t).replace(R_SPELL, (m) => NUMV[m] ?? numVals(m)[0] ?? m);
/* numerele dintr-un text: {v, u, k, raw}; fără u, bare spune că stă singur („Preț: 45”), fără niciun cuvânt după el */
function adNums(text) {
  const f = foldKeep(numText(text))
    .replace(/24\s?\/\s?7/g, "24 ore 7 zile")
    .replace(R_SPELL, (m) => NUMV[m] ?? numVals(m)[0] ?? m)
    .replace(
      /(\d+(?:[.,]\d+)?) (?:de )?(mii|milioane) (?:de )?/g,
      (_, n, w) => `${moneyNum(n) * NUMM[w]} `,
    )
    .replace(/(\d+(?:[.,]\d+)?)\s?k(?![a-z0-9])/g, (_, n) => String(moneyNum(n) * 1e3))
    .replace(/(?<![a-z])(?:o )?jumatate de (?=ora|kil|litr|metr|an\b)/g, "0,5 ")
    .replace(
      /(?<![a-z])(?:un|o) (?=(?:an|luna|saptamana|zi|ora|kilogram|litru|metru)(?![a-z]))/g,
      "1 ",
    );
  return [...f.matchAll(/\d[\d.,]*/g)]
    .map((m) => {
      const raw = m[0].replace(/[.,]+$/, ""),
        end = m.index + raw.length,
        rest = f.slice(end, end + 80),
        front = f.slice(Math.max(0, m.index - 14), m.index),
        said =
          R_AFTER.exec(rest) ||
          (/(?<![a-z])intre\s*$/.test(front) && R_AFTER.exec(rest.replace(/^ si /, " sau "))) ||
          /(?<![a-z])(recenzii|pareri|clienti|€)\s*:?\s*$/.exec(front),
        U = said && R_UNITS.find((x) => x.re.test(said[1])),
        after = said?.index === 0 && rest.slice(said[0].length);
      return {
        v: moneyNum(raw),
        ...(U ? { u: U.u, k: U.k } : {}),
        ...(U?.u === "oameni" && after && R_BOUGHT.test(after) ? { u: "clienti" } : {}),
        /* „180 de mese”: numără lucruri, deci nu poate veni din „180 cm” */
        ...(!U && /^ de [a-z]{3}/.test(rest) ? { u: "lucruri", k: 1 } : {}),
        bare: !/^\s*[a-z%€]/.test(rest),
        /* „3+”, „vârsta 3–6”: ani, fără să scrie */
        age: /^\s*\+/.test(rest) || /(?:varst|copii)[^\d]{0,12}$/.test(front),
        raw: !U
          ? raw
          : `${raw}${said[1] === "%" ? "%" : ` ${/ de /.test(said[0]) ? "de " : ""}${said[1]}`}`,
      };
    })
    .filter((x) => x.v != null);
}
const adNumKey = (x) => (x.u ? `${x.u} ${Math.round(x.v * x.k * 1e4) / 1e4}` : "");
/* când ajunge la om, dacă autorul n-a scris-o; „azi” și „în aceeași zi” sunt tot una */
function adSoon(src, text) {
  const hits = rFind(adFlatRows(text), R_SOON);
  if (!hits.length) return hits;
  const days = (f) => [
      ...(/ (?:azi|astazi|aceeasi zi) /.test(f) ? ["azi"] : []),
      ...(/ (?:maine|a doua zi|ziua urmatoare|peste noapte) /.test(f) ? ["maine", "zile 1"] : []),
      ...(/ poimaine /.test(f) ? ["poimaine", "zile 2"] : []),
      ...(f.match(new RegExp(` ${R_WEEK}(?= )`, "g")) || []),
    ],
    keys = (t) =>
      adNums(t)
        .filter((x) => x.u === "zile")
        .map(adNumKey),
    had = new Set(
      adSents(src)
        .filter((s) => R_CARRY.test(foldKeep(s)))
        .flatMap((s) => [...keys(s), ...days(adFlat(s))]),
    );
  if (had.has("zile 1")) had.add("maine");
  /* „în două zile” și „poimâine” sunt aceeași zi */
  if (had.has("zile 2")) had.add("poimaine");
  return hits.filter((hit) => {
    /* la „comanzi azi, vine mâine” contează doar când vine */
    const next =
        new RegExp(`(?: |^)(${R_NEXT})(?= |$)`).exec(hit)?.[1] ||
        new RegExp(` ${R_WEEK} (?:iar |si )?(${R_WEEK})`).exec(hit)?.[1],
      when = ` ${next || hit.replace(/^(?:comanzi|comandati|comanda|platesti) (?:[a-z0-9]+ )*?(?=(?:vine|ajunge|o|il|le|primesti|primiti) )/, "")} `;
    return ![...keys(when), ...days(when)].every((k) => had.has(k));
  });
}
/* Reducerea pe care autorul n-a spus-o. real = cât la sută iese din prețurile lui; o reducere mai mare decât atât nu e nici ea
   adevărată. */
function adCheap(src, all, real) {
  const text = adUnsaved(all, src);
  const f = adMaterial(foldKeep(text), foldKeep(src)),
    was = foldKeep(src),
    cut = adCut(text),
    /* „119 lei în loc de 149”, când autorul a scris amândouă prețurile, nu aduce nimic nou */
    said =
      /^in loc de/.test(foldKeep(cut)) && moneyIn(src).includes(moneyNum(cut))
        ? adCut(String(text).replace(cut, " "))
        : cut,
    had = adCut(src),
    pcts = new Set([...cutPercents(was), ...(had ? percentIn(adMaterial(was)) : [])]),
    half = /jumatate (?:de |din )?pret|pret[a-z]* (?:[a-z]+ ){0,2}(?:la|pe|in) jumatate/,
    bad = cutPercents(f).filter((v) => (real ? v > real + 0.5 : !pcts.has(v)));
  return [
    ...(said && !had && !real ? [said] : []),
    ...(said && (had || real) && bad.length ? [`−${n2(bad[0])}%`] : []),
    ...(half.test(f) &&
    !half.test(was) &&
    !pcts.has(50) &&
    !(Math.abs(real - 50) <= 2) &&
    (had || real)
      ? ["jumătate de preț"]
      : []),
    ...(R_TWO.test(f) && !R_TWO.test(was) ? [R_TWO.exec(f)[0]] : []),
  ];
}
/* cuvinte despre sănătate care pot rămâne în text: nu laudă nimic de vândut sau omul are dovada lor */
function rHarmless(o) {
  const f = foldKeep([o.what, o.head, o.text].join(" ")),
    hits = anyIll(adFlat(f));
  if (anyCare(f, hits)) return true;
  const heal =
    isAny(o.kind) || isSearch(o.kind) ? anyHeal(f, hits, false, isSearch(o.kind)) : "marfa";
  return !heal || (heal === "dovada" && !!o.confirm?.dovezi);
}
/* „ultimele lumânări”, când chiar lumânări vinde; „ultimele raze de soare” nu e stoc */
function adLastOnes(o, src, text) {
  const goods = [...gRoots(`${o.what || ""} ${o.head || ""}`)].filter((w) => /^[a-z]{4,}$/.test(w)),
    of = (t) => rFind(adFlat(t), "ultim(?:ele|ii|ul|a) (?:[a-z0-9]+ )?[a-z]{4,}");
  return of(src).length ? [] : of(text).filter((hit) => goods.some((w) => hit.includes(` ${w}`)));
}
/* Stocul și graba spuse cu alte vorbe (R_SCARCE), când e vorba de marfă sau nu se spune de ce anume. */
function adScarce(o, text) {
  /* „ședință foto pentru case de vânzare” nu vinde case; fără „ce vinzi” (un text cerut), lucrul e undeva în cerere */
  const goods = adFlat(
      isAny(o.kind) || !o.what
        ? [o.what, o.what ? o.head : o.text].join(" ")
        : `${o.what.split(" pentru ")[0]} ${o.head || ""}`,
    )
      .split(" ")
      .filter((w) => w.length > 3 && !R_NOBODY.test(w)),
    sold = (w) =>
      R_WARES.test(w) ||
      goods.some((g) => g.slice(0, 5) === w.slice(0, 5) || potrivesc(radacina(g), radacina(w))),
    /* true = altceva decât marfa: baterii, seri de iarnă, „bateria telefonului” la cine vinde baterii */
    other = (list) => {
      const about = list.filter((w) => /^[a-z]{3,}$/.test(w) && !R_NOBODY.test(w));
      return (
        about.length > 0 &&
        (!about.some(sold) || about.some((w) => /(?:ului|ilor|elor)$/.test(w) && !sold(w)))
      );
    };
  return adSents(text)
    .flatMap((s) => s.split(/[,;:()]\s+|\s[–—-]\s/))
    .flatMap((part) =>
      R_SCARCE.flatMap((list, i) =>
        [...adFlat(part).matchAll(new RegExp(` ${list}(?= )`, "g"))]
          .filter((m) => {
            const front = m.input.slice(0, m.index),
              after = m.input
                .slice(m.index + m[0].length)
                .trim()
                .split(" ");
            if (i === 2) return true;
            /* „în cutie au mai rămas câteva”, „cafeaua se termină repede dimineața” sunt din casa cititorului */
            if (
              / (?:farfurie|cutie|borcan|punga|cana|frigider|dulap|portofel|cont|sticla|masa|acasa|camara|sertar|tava|casa|buzunar)$/.test(
                front,
              ) ||
              /^(?:dimineata|seara|acasa|in (?:casa|familie)|la (?:masa|cina|micul))(?= |$)/.test(
                after.join(" "),
              )
            )
              return false;
            const ce = m.groups?.ce || m.groups?.ce2;
            if (ce) return sold(ce);
            /* la un număr spus se verifică numărul; „au mai rămas patru pisici fără casă” nu e stoc */
            if (
              new RegExp(` ${R_SPOKEN}$`).test(m[0]) &&
              !R_WARES.test(after[after[0] === "de" ? 1 : 0])
            )
              return false;
            /* „mai sunt câteva de făcut” */
            if (other(after.slice(0, after[0] === "de" ? 2 : 1))) return false;
            return (
              i === 1 ||
              !other(
                front
                  .split(/ (?:ca|si|iar|dar|cand|daca|fiindca|deci) /)
                  .at(-1)
                  .replace(/ (?:la|in|din|de|pe|cu) [a-z]+/g, " ")
                  .split(" "),
              )
            );
          })
          .map((m) => m[0].trim()),
      ),
    );
}
/* fără vocale, „se vând repede” și „se vinde repede” sunt aceleași vorbe */
const adThin = (flat) => flat.replace(/[aeiou]/g, "");
/* Textul autorului se citește o dată, nu la fiecare propoziție încercată: o pagină de magazin are zeci de rânduri. */
const adReadOnce = (read) => {
  let last, got;
  return (t) => {
    if (t !== last || !got) [last, got] = [t, read(t)];
    return got;
  };
};
const [adHisVals, adHisNums] = [numVals, adNums].map(adReadOnce);
/* „Pasul 1:”, „Pasul 2:” numără rândurile, dacă merg unul după altul; „Ziua 40: încă arde” e o cifră */
const R_STEP =
    /^([^\S\n]*(?:pas(?:ul)?|etapa|ziua|seara|s[ăa]pt[ăa]m[âa]na|lec[țt]ia|cadrul|slide(?:-?ul)?|regula|sfatul|motiv(?:ul)?|punctul|trucul|exemplul)\s+)(\d{1,2})(\s*[:.)–—-]\s*|[^\S\n]*$)/gimu,
  /* „1.”, „1)”, „1/” și „1️⃣” */
  R_ROWNR = /^(\s*)(\d{1,2})(\uFE0F?\u20E3\s*|\/\s+|[.)]\s)/gmu;
function adUnstep(text) {
  let n = 0;
  return String(text).replace(R_STEP, (m, a, d) => (Number(d) === n + 1 ? ((n += 1), "") : m));
}
/* Vinde ceva omul, sau doar explică ori povestește? Cine vorbește despre un truc din magazin, o boală sau o baterie folosește
   aceleași vorbe („pe site”, „mai sunt trei bucăți”, „99 de lei”) și nu promite nimic. R_BUY ajunge singur; R_OFFERS doar lângă un
   preț: „un tricou costă 99 de lei” poate fi și o știre. */
const R_BUY =
    /(?<![a-z])(?:comand(?:a|ati)(?:-(?:l|o|le|ti|va)| (?:acum|azi|aici|online|de pe|pe|la|din))|comanzi (?:acum|aici|de pe|pe)|comenzi(?:le)? (?:la|pe|prin|in|sunt)|cumpar(?:a|ati)-(?:l|o|le|ti|va)|rezerv(?:a|ati)-(?:l|o|le|ti|va)|programeaza-te|suna(?:ti)?-(?:ma|ne)|vindem|(?:va|te) asteptam|(?:magazinul|atelierul|salonul|cabinetul) (?:meu|nostru)|cod(?:ul)? de reducere)(?![a-z])/,
  R_OFFERS =
    /(?<![a-z])(?:(?:scrie|scrieti|trimite|trimiteti)-(?:ne|(?:mi|ne) (?:un |pe )?(?:mesaj|sms|whatsapp|privat))|inscrie-te|inscrieti-va|inscrieri(?:le)?|intra si tu|(?:vino|veniti) (?:la noi|si tu|sa (?:gusti|vezi|probezi|incerci))|te astept|link(?:ul)? (?:e )?in (?:bio|descriere)|(?:o|il|le) (?:gasesti|gasiti) (?:in|pe|la)|(?:croit|facut|cusut|pictat|gatit|copt|lucrat|turnat)[a-z]* de (?:mine|noi)|vand|livrez|livram|livrare|inchiriez|inchiriem|(?:am|avem) (?:o|un) (?:[a-z]+ ){0,1}(?:magazin|atelier|salon|cabinet|cafenea|cofetarie|brutarie|patiserie|florarie|restaurant|pizzerie|pensiune|cabana|ferma|stupina|livada|firma|clinica)|(?:magazin|atelier|salon|cabinet|cafene|cofetari|brutari|patiseri|florari|restaurant|pizzeri|pensiun|caban|ferm|stupin|livad|crama|firm|clinic|sala|scoal|studio|servic|curs|produs)[a-z]* (?:meu|mea|mele|mei|nostru|noastra|noastre|nostri))(?![a-z])/;
const adSells = (text) => {
  const f = foldKeep(text);
  return R_BUY.test(f) || (moneyIn(text).length > 0 && R_OFFERS.test(f));
};
/* „Între 20% și 80%”, din „între 20 și 80”: într-o explicație, e procentul lui, scris întreg. „80% dintre oameni” sau „cu 80%
   mai mult” e altceva, oricare ar fi numărul. */
const adAsPct = (src, text) => (x) => {
  const nums = (s) => adNums(s).filter((y) => !y.u);
  return adSents(text)
    .filter((s) => adNums(s).some((y) => y.u === "pct" && y.v === x.v))
    .every(
      (s) =>
        !/(?:%|la suta) (?:dintre|din|mai (?:mult|putin|bine|repede|usor))/.test(foldKeep(s)) &&
        adSents(src).some(
          (his) =>
            nums(his).some((y) => y.v === x.v) &&
            (comune(radacini(s), radacini(his)).length > 0 ||
              adNums(s).filter((y) => nums(his).some((z) => z.v === y.v)).length > 1),
        ),
    );
};
/* „130 pe 170 cm” și „30x40x10 cm” spun fiecare măsură: altfel „lată de 130 cm” ar părea o cifră nouă */
const adSizes = (t) =>
  [
    ...String(t ?? "").matchAll(
      /(\d[\d.,]*)\s*(?:x|×|pe)\s*(\d[\d.,]*)(?:\s*(?:x|×|pe)\s*(\d[\d.,]*))?\s*(?:de\s+)?(mm|cm|m|metri|centimetri|milimetri)(?!\p{L})/giu,
    ),
  ]
    .flatMap(([, a, b, c, u]) => [a, b, c].filter(Boolean).map((n) => `${n} ${u}`))
    .join("; ");
/* o.calm: un text care nu vinde nimic. „Când vezi că au mai rămas puține, te grăbești” explică un truc, nu grăbește. */
function newInAd(o, text) {
  const P = isObj(o.price) ? o.price : {},
    fields = [o.what, o.head, o.text, o.proof, o.then, o.page, o.from],
    own = [...fields, ...fields.map(adSizes)],
    src = [...own, ...Object.values(P)].join("\n");
  const old = adFlat(src),
    /* „1 = am o întrebare” și „2. Treci strada.” sunt numere de rând, nu cifre */
    bare = adUncount(
      adAllOf(
        adUnstep(adBare(text))
          .replace(R_FEAST_DAY, " ")
          .replace(R_COUNTED, " ")
          .replace(/^[^\S\n]*\d{1,2}(?:\s*[=)]\s*|\uFE0F?\u20E3\s*|\/\s+|\.\s+(?=\S))/gmu, ""),
        old,
      ),
      old,
    ),
    now = adFlat(bare);
  const math = adMath(P),
    was = [
      /* în formular, prețul stă fără „lei”; ziua până la care ține oferta e scrisă de mână */
      ...adHisNums([...own, P.end].join("\n")),
      ...["now", "old", "min30", "ship"]
        .map((k) => ({ v: moneyNum(P[k]), u: "lei", k: 1 }))
        .filter((x) => x.v != null),
    ],
    said = adNums(bare),
    /* „6 bucăți a câte 100 g” fac 600 g */
    whole = said.filter(
      (x) =>
        ["greu", "plin", "zile"].includes(x.u) &&
        was.some(
          (a) =>
            a.v > 1 &&
            (!a.u || a.u === "lucruri") &&
            was.some((b) => b.u === x.u && Math.abs(a.v * b.v * b.k - x.v * x.k) < 1e-6),
        ),
    ),
    /* „cu livrare, 45 de lei”, din borcanul de 28 și livrarea de 17: poate le-a scris doar în text, nu și în formular */
    sent = [
      ...foldKeep(src).matchAll(/(?:livr|transport|curier)[^.\n\d]{0,20}(\d[\d.,]*) ?(?:de )?lei/g),
    ].map((m) => moneyNum(m[1])),
    summed = said.filter(
      (x) =>
        x.u === "lei" &&
        moneyNum(P.now) == null &&
        !adCut(src) &&
        /livr|transport|curier|cu tot/.test(foldKeep(bare)) &&
        was.some((a) => a.u === "lei" && !sent.includes(a.v) && sent.some((v) => a.v + v === x.v)),
    ),
    keys = new Set([...was, ...math, ...whole, ...summed].map(adNumKey)),
    have = new Set([
      ...adDigits(src).flatMap((x) => (x.n == null ? [x.v] : [x.v, x.n])),
      ...adHisVals(src),
      ...math.map((x) => x.v),
      ...said.filter((x) => x.u && keys.has(adNumKey(x))).map((x) => x.v),
    ]);
  const paid = [
      ...moneyIn(src),
      ...Object.values(P)
        .map(moneyNum)
        .filter((v) => v != null),
    ],
    count = (known) => {
      const lasts = adLasting(bare, known);
      return new Set([
        ...lasts,
        ...adWorked(bare, new Set([...known, ...lasts]), paid, isSearch(o.kind)),
      ]);
    };
  /* Un număr luat de la altceva: „−40%”, când autorul a scris doar „arde 40 de ore”. Procentele, clienții și părerile cer chiar
     procentul, clienții și părerile lui; anii, tot ani la el. La restul, socoteala din text trece. */
  const taken = said.filter((x) => {
      if (!x.u || x.v <= 1 || !have.has(x.v) || keys.has(adNumKey(x))) return false;
      const near = was.filter((y) => y.v === x.v);
      if (["pct", "clienti", "pareri"].includes(x.u))
        return !(x.u === "clienti" && near.some((y) => y.u === "oameni"));
      /* „două” stă peste tot: „în două minute” nu e o cifră împrumutată */
      if (x.v === 2 && !adDigits(bare).some((y) => y.v === 2)) return false;
      if (!near.length) return math.some((y) => y.v === x.v);
      /* „8 locuri” sunt 8 oameni, „45 bucata” sunt 45 de lei; „5 modele” nu sunt 5 săptămâni, iar „10–19” nu sunt 10 ani */
      return !near.some((y) =>
        y.u
          ? y.u === "lucruri" && x.u === "lucruri"
          : x.u === "luni"
            ? y.age
            : x.u !== "zile" && (y.bare || /^(?:lei|euro|oameni|lucruri)$/.test(x.u)),
      );
    }),
    again = taken.length
      ? count(new Set([...have].filter((v) => !taken.some((x) => x.v === v))))
      : new Set(),
    asPct = (x) => o.calm && x.u === "pct" && adAsPct(src, bare)(x),
    wrong = taken.filter(
      (x) => (["pct", "clienti", "pareri"].includes(x.u) || !again.has(x.v)) && !asPct(x),
    );
  for (const v of count(have)) have.add(v);
  const digits = adDigits(bare).filter((x) => x.v > 1 && !have.has(x.v)),
    spelled = numVals(bare.replace(/\d[\d.,]*/g, " ")).filter((v) => v > 2 && !have.has(v));
  /* aceleași cuvinte, la fel spuse */
  const same = (list) => rFind(now, list).filter((c) => !old.includes(` ${c} `)),
    /* „Scriu „ultimele bucăți” ca să te grăbești”: cine explică trucul îl citează */
    uncited = o.calm ? bare.replace(/[„«"][^”“»"]*[”“»"]/g, " ") : bare,
    hurry = (list) => adPush(uncited, list).filter((c) => !old.includes(` ${c} `));
  /* la un singur cuvânt ajunge aceeași familie: „garanția” e în regulă dacă autorul a scris „garanție” */
  const kin = (list) =>
    rFind(now, list).filter((c) => !old.includes(c.includes(" ") ? ` ${c} ` : ` ${c.slice(0, 7)}`));
  /* la „40 de mii de clienți” se verifică numărul */
  const voices = kin(R_VOICE).filter(
      (c) => !(c.startsWith("mii de ") && new RegExp(`\\d (?:de )?${c}`).test(now)),
    ),
    fans = o.calm ? [] : same(R_FANS),
    heals = o.calm ? R_HEALTH : R_HEALS,
    scarce = o.calm ? [] : adScarce(o, bare),
    /* cine a confirmat câte bucăți mai are o poate spune cu alte vorbe; numărul se verifică oricum */
    his = scarce.length || o.confirm?.stoc ? adScarce(o, src).map(adThin) : [],
    few = o.confirm?.stoc && (adPush(src, R_STOCK).length || his.length);
  const freeShip = moneyNum(P.ship) === 0,
    given = rFind(old, R_NOPAY).length > 0;
  const out = {
    nums: [...new Set([...digits.map((x) => x.v), ...spelled, ...wrong.map((x) => x.v)])],
    raw: [
      ...new Set([
        ...digits.map((x) => x.raw),
        ...spelled.map(String),
        ...wrong.map((x) => adSaid(bare, x.raw)),
      ]),
    ],
    cut: o.calm ? [] : adCheap(src, bare, math.find((x) => x.u === "pct")?.v || 0),
    claims: same(R_PROOF),
    push: [
      ...hurry(R_HURRY),
      ...(few ? [] : hurry(R_STOCK)),
      ...(few ? [] : scarce.filter((c) => !his.includes(adThin(c)))),
      ...(few || o.calm ? [] : adLastOnes(o, src, bare)),
      ...rFind(adFlatRows(bare), R_TILL).filter((c) => !old.includes(c.slice(c.indexOf(" pana ")))),
    ],
    /* ce tratează un cabinet sau „vindecare grabnică” dintr-o urare pot rămâne în text; la un produs, nici ce a scris autorul */
    health: rHarmless(o) ? same(heals) : rFind(now, heals),
    voices: [
      ...voices,
      ...fans.filter((c) => !voices.some((v) => c.includes(v))),
      ...adQuotes(src, bare),
    ],
    free: freeShip ? [] : kin(R_FREE).filter((c) => !(given && rFind(` ${c} `, R_NOPAY).length)),
    /* „ajunge mâine la tine” e o promisiune, oricât de liniștit ar fi restul */
    sure: [...kin(R_SURE), ...adSoon(src, uncited)],
    made: [
      ...kin(R_MADE).filter((c) => !(R_HAND.test(` ${c} `) && R_HAND.test(old))),
      ...(/ (?:multi)?(?:premi[ui]|medali|trofe|distincti|laureat|locul )/.test(old)
        ? []
        : same(R_WON)),
    ],
    /* cuvintele căutate dau un nume (un oraș), nu un fapt; iar cine cere un nume nou îl vrea chiar nou */
    names:
      isAny(o.kind) && A_NAMING.test(foldKeep(o.what))
        ? []
        : adNames(`${src}\n${o.search || ""}`, bare),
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
    [x.cut || [], (l) => `o reducere de care n-ai scris: ${q(l)}`],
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
