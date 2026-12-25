import type { Entry } from "@/lib/nous/types";

// Prețuri, recenzii, pagini și mărci: ce s-a aflat mai nou despre cum cumpără oamenii.
export const batchBuying: Entry[] = [
  {
    id: "graba-parelnica",
    domain: "protocol",
    node: "acc",
    title: "Alegem ce pare că expiră, chiar când altceva ne aduce mai mult",
    kicker: "Zhu, Yang & Hsee, 2018 · Mills, Cubitt & Starmer, 2026",
    summary:
      "Între două treburi, oamenii o aleg des pe cea cu termen scurt, chiar dacă cealaltă îi plătește mai bine, iar graba e doar părere. O altă echipă a refăcut încercarea în mai multe feluri și a găsit-o de fiecare dată, dar mai mică atunci când scotea explicațiile de prisos.",
    mechanism: "Un termen ne ia privirea de la cât câștigăm la cât timp mai avem.",
    substrate: "Ce treabă mică, plătită, alege omul. Nu e o cumpărătură.",
    evidence:
      "Mills, Cubitt și Starmer, Journal of Consumer Research, 2026 (am citit rezumatul): refacere făcută de altă echipă, 2.374 de oameni; efectul s-a văzut în toate variantele, mai slab în cele controlate. Pornise de la Zhu, Yang și Hsee, Journal of Consumer Research, 2018, cinci experimente (rezumatul).",
    signature: "„Întâi asta, că expiră”, deși cealaltă era mai importantă.",
    recognize: "Când te grăbește ceva, întreabă: dacă n-avea termen, tot asta alegeam?",
    design:
      "Un termen adevărat îl ajută pe cel care tot amână: scrie ziua și motivul. „Comandă până miercuri, ca să ajungă de Paște.”",
    refuse:
      "Un cronometru inventat folosește exact slăbiciunea asta și e pe lista neagră din Legea 363/2007 (anexa 1, practici înșelătoare, punctul 7).",
    limits:
      "Treburi mici, plătite, în laborator sau pe internet. La oferte din magazine online, termenul ajută puțin sau deloc: vezi „Pe internet, oferta cu termen ajută puțin sau deloc”.",
    tags: ["zhu hsee", "mills cubitt", "starmer", "urgency effect"],
    related: ["termen-limita", "scarcitate", "fomo", "tipare-intunecate"],
    protocols: [
      {
        cite: "Mills, Cubitt & Starmer, Journal of Consumer Research, 2026",
        n: "2.374 de oameni, refacere făcută de altă echipă",
        result:
          "Oamenii aleg des sarcina care pare urgentă, chiar mai prost plătită. Efectul s-a văzut în toate variantele, mai mic în cele controlate.",
        status: "ține",
      },
      {
        cite: "Zhu, Yang & Hsee, Journal of Consumer Research, 2018",
        n: "nu e un experiment cu N citit aici. Cinci experimente; rezumatul nu spune câți oameni",
        result:
          "Au pus urgentul înaintea importantului și când motivele firești erau scoase din calcul.",
        status: "ține",
      },
    ],
  },
  {
    id: "pe-hartie-si-pe-bune",
    domain: "protocol",
    node: "pfc",
    title: "Ce spun oamenii că ar face arată direcția, nu mărimea",
    kicker: "Gandhi, Kiyawat, Camerer & Watts, Communications Psychology, 2025",
    summary:
      "Cinci teste din viața adevărată au fost refăcute cu întrebări de felul „ce ai face dacă…”. Direcția a ieșit aproape mereu bună. Cât de mare e efectul, nu: când mult prea mare, când prea mic.",
    mechanism: "Să spui „aș cumpăra” nu costă nimic. În viață intră banii, graba și lenea.",
    substrate: "Ce au răspuns oamenii față de ce făcuseră alții pe bune în cinci teste.",
    evidence:
      "Gandhi, Kiyawat, Camerer și Watts, Communications Psychology, 2025 (citit textul): 20 de experimente, 16.114 oameni, patru feluri de întrebări.",
    signature: "„Toți prietenii au zis că ar cumpăra.”",
    recognize: "Lângă fiecare „aș lua”, întreabă câți au scos banii.",
    design:
      "Întreabă oameni ca să arunci ideile slabe. Suma o afli doar cu un test cu bani adevărați, fie și mic.",
    refuse: "Nu scrie „8 din 10 ar cumpăra” ca și cum ar fi cumpărat.",
    limits:
      "Mici ghionturi din viața de zi cu zi, nu produse noi. Pentru un om închipuit de un program, grija e și mai mare.",
    tags: ["gandhi", "kiyawat", "camerer", "watts"],
    related: [
      "vizualizari-nu-vanzari",
      "ghicitul-titlurilor",
      "sondarea-clientelei",
      "experimente-nereusite",
    ],
    protocols: [
      {
        cite: "Gandhi et al., Communications Psychology, 2025",
        n: "16.114 oameni, 20 de experimente",
        result:
          "Întrebările închipuite au ghicit aproape mereu direcția efectului real, dar mărimea varia mult.",
        status: "mic",
      },
    ],
  },
  {
    id: "nu-stim-sigur",
    domain: "protocol",
    node: "pfc",
    title: "Să spui cât de sigură e o cifră nu-ți scade încrederea",
    kicker: "Dries și colab., Royal Society Open Science, 2026",
    summary:
      "Mulți se tem că „între 2 și 4 zile” sau „nu știm sigur” îi face să pară nepricepuți. Pe 28 de studii adunate, sinceritatea despre cât de sigură e o cifră nici n-a stricat, nici n-a ajutat încrederea în cine vorbește.",
    mechanism: "Probabil omul știe din viață că lucrurile au o marjă.",
    substrate: "Cât de multă încredere spun oamenii că au în sursă, după ce citesc un text.",
    evidence:
      "Dries și colab., Royal Society Open Science, 2026 (am citit rezumatul): 28 de studii, dintre care 23 fără nicio diferență; la fel în cele mai curate 7.",
    signature: "„De obicei în două zile, iarna și în patru.”",
    recognize:
      "Caută promisiunile rotunde: „mereu”, „în 24 de ore”, „100%”. Acolo se naște supărarea, nu la interval.",
    design:
      "Scrie intervalul adevărat, liniștit: „2–4 zile”, „la 8 clienți din 10”. E un fapt, nu o scuză.",
    refuse: "Nu te ascunde după „nu știm” când știi, de pildă că produsul se strică repede.",
    limits:
      "Mai ales știință, sănătate și știri, cu surse inventate pentru experiment. Nu e un test de vânzare.",
    tags: ["dries", "incertitudine"],
    related: ["minus-recunoscut", "remanenta-amagirii", "asimetria-sosirii"],
    protocols: [
      {
        cite: "Dries et al., Royal Society Open Science, 2026",
        n: "28 de studii adunate",
        result:
          "Să comunici nesiguranța n-a scăzut și n-a crescut încrederea: 23 de studii din 28 fără diferență.",
        status: "ține",
      },
    ],
  },
  {
    id: "armonia-produsului",
    domain: "protocol",
    node: "ins",
    title:
      "Produsul frumos place mai mult și ajută cumpărarea, iar cel mai mult contează să se potrivească părțile",
    kicker: "Peng, Eisend & Chen, Journal of Marketing, 2025",
    summary:
      "Frumosul ajută și părerea, și cumpărarea. Din tot ce face un lucru să pară frumos, armonia a ieșit pe primul loc: părțile să meargă împreună. Dar un ambalaj arătos pe un lucru obișnuit, care se termină repede, se folosește doar acasă și e slab poate strica părerea.",
    mechanism:
      "Probabil ce se potrivește se pricepe ușor. Iar la un lucru banal, cutia prea frumoasă pare plătită din calitate.",
    substrate: "Păreri și purtări adunate din experimente și din date de piață.",
    evidence:
      "Peng, Eisend și Chen, Journal of Marketing, 2025 (am citit rezumatul): 727 de rezultate din 263 de eșantioane, 1993–2024. Rezumatul nu dă mărimea.",
    signature: "Trei fonturi, cinci culori și un săpun bun pe care nu-l mai vezi.",
    recognize: "Închide ochii pe jumătate: ce sare din poză fără motiv?",
    design:
      "Strânge la două-trei culori care merg împreună și un singur font. La un lucru util, de folosit acasă, arată că își face treaba, nu cutia.",
    refuse: "Nu acoperi un produs slab cu un ambalaj scump.",
    limits:
      "Cât ajută depinde de țară, de produs și de marcă, iar ce schimbă părerea nu schimbă mereu la fel și cumpărarea.",
    tags: ["peng eisend", "armonie"],
    related: ["muchii-curbe", "paleta-de-culori", "vitrina-aerisita", "cincizeci-de-milisecunde"],
    protocols: [
      {
        cite: "Peng, Eisend & Chen, Journal of Marketing, 2025",
        n: "727 de rezultate din 263 de eșantioane",
        result:
          "Frumusețea produsului ajută părerea și purtarea; armonia e trăsătura cea mai tare. La produse banale, private și slabe, ambalajul frumos poate strica părerea.",
        status: "ține",
      },
    ],
  },
  {
    id: "departe-si-abstract",
    domain: "protocol",
    node: "dmn",
    title:
      "„La ce e departe vinde visul, la ce e aproape detaliile” nu s-a văzut la cea mai mare refacere",
    kicker: "Calderon și colab., AMPPS, 2026 · Liberman & Levit-Mor, AMPPS, 2026",
    summary:
      "Teoria spune că la ce e departe, în timp sau în spațiu, ne gândim mai abstract. De aici sfatul din cărțile de vânzări: vis pentru mai târziu, detalii pentru mâine. Refăcută pe oameni din 27 de țări, ideea abia s-a mai văzut. O autoare a teoriei răspunde că refacerea a avut greșeli și că ea o găsește în continuare la timp.",
    mechanism:
      "Teoria spune că de departe vedem doar esențialul. Dacă se întâmplă sau nu, cercetătorii se ceartă acum.",
    substrate:
      "Ce descriere a unei fapte alege omul, una largă sau una amănunțită. Nu cumpărături.",
    evidence:
      "Calderon și colab., Advances in Methods and Practices in Psychological Science, 2026 (am citit rezumatul): 11.775 de oameni din 27 de țări, patru probe. Pentru timp, d = 0,08, interval 0,003–0,16, față de 0,92 în primul studiu; pentru loc, 0,04, față de 0,55; pentru cât de probabil e, 0,03. La apropierea dintre oameni a ieșit pe dos, −0,27, dar s-a dus la 0,006 după ce s-a ținut cont de cât de frumos sunau răspunsurile. Liberman și Levit-Mor, aceeași revistă, 2026 (rezumatul): mulți participanți neatenți, traduceri care au schimbat sensul; cu datele refăcute și într-un studiu nou, efectul timpului apare.",
    signature: "„E abia la vară, deci le vorbim despre vis.”",
    recognize: "Întreabă de unde vine sfatul. Dacă răspunsul e „din psihologie”, asta e.",
    design:
      "Spune limpede ce primește omul, fie că vine mâine, fie la vară. Dacă vrei să alegi între vis și detalii, pune-le pe amândouă la probă.",
    refuse: "Nu vinde un curs sau o strategie pe teoria asta ca pe o lege.",
    limits:
      "O singură refacere, mare, și răspunsul unei autoare a teoriei, care are și ea ceva de apărat. Nimeni n-a măsurat aici reclame sau vânzări. Până se lămuresc, sfatul rămâne o idee de probat, nu o lege.",
    tags: ["calderon", "liberman", "trope", "construal"],
    related: ["trucuri-retestate", "concret", "protocol-replicare"],
    protocols: [
      {
        cite: "Calderon et al., AMPPS, 2026",
        n: "11.775 de oameni din 27 de țări",
        result:
          "Efecte aproape de zero: timp d = 0,08, loc 0,04, probabilitate 0,03. Primele studii găsiseră 0,92 la timp și 0,55 la loc.",
        status: "contestat",
      },
      {
        cite: "Liberman & Levit-Mor, AMPPS, 2026",
        n: "nu e un experiment cu N citit aici. Răspuns la refacere; rezumatul nu dă numărul de oameni",
        result:
          "Spun că refacerea a avut mulți participanți neatenți și traduceri nepotrivite. Cu datele refăcute și într-un studiu nou, găsesc efectul la timp. Am citit rezumatul.",
        status: "contestat",
      },
    ],
  },
  {
    id: "recenzia-de-weekend",
    domain: "protocol",
    node: "str",
    title: "Recenziile scrise în weekend sunt ceva mai aspre, fiindcă scriu alți oameni",
    kicker: "Bayerl și colab., J. Marketing Research, 2026",
    summary:
      "Pe 33 de platforme, recenziile de sâmbătă și duminică au avut cu 3% mai puține note de 5 stele și cu 6% mai multe note de 1–3 stele. Nu produsul e mai slab. În weekend scriu mai des cei porniți pe critică. Și cererile de recenzie trimise atunci au adus mai multe păreri proaste.",
    mechanism:
      "Autorii au căutat mai multe explicații; cea mai bună e că se schimbă cine scrie, nu cum se simte lumea.",
    substrate: "Note lăsate pe site-uri. Nu vânzări.",
    evidence:
      "Bayerl, Schoenmueller, Goldenberg și Stahl, Journal of Marketing Research, 2026 (am citit rezumatul): 400 de milioane de recenzii, pe 33 de platforme de magazine, hoteluri, filme și angajatori. Procentele sunt diferențe relative.",
    signature: "Luni dimineață, media a scăzut și n-ai schimbat nimic.",
    recognize: "Înainte să te sperii de o notă, uită-te în ce zi s-a scris.",
    design:
      "Trimite cererea de recenzie într-o zi de lucru, tuturor cumpărătorilor la fel, după ce au avut timp să folosească produsul.",
    refuse: "Nu alege ziua sau oamenii în așa fel încât să ceri părerea doar celor mulțumiți.",
    limits: "Diferența e mică și abia se vede la un magazin cu puține recenzii.",
    tags: ["bayerl", "schoenmueller", "goldenberg"],
    related: ["primele-recenzii", "recenzia-rea", "nota-si-numarul", "ora-trimiterii"],
    protocols: [
      {
        cite: "Bayerl, Schoenmueller, Goldenberg & Stahl, J. Marketing Research, 2026",
        n: "400 de milioane de recenzii de pe 33 de platforme",
        result:
          "În weekend: cu 3% mai puține note de 5 stele, cu 6% mai multe note de 1–3 stele. Cauza cea mai probabilă: scriu alți oameni.",
        status: "mic",
      },
    ],
  },
  {
    id: "lauda-micsorata",
    domain: "protocol",
    node: "dmn",
    title: "La o recenzie bună, răspunsul modest place mai mult decât cel încântat",
    kicker: "Lafreniere, Moore & Soltani, Journal of Marketing, 2026",
    summary:
      "„Cina a fost fantastică!” Patronul care răspunde „ne bucurăm că a fost bună” sau „meritul e al bucătarului” pare mai simpatic decât cel care nu răspunde și decât cel care răspunde ca la carte: „Mulțumim! Vă așteptăm!”. Așa au reacționat cei care citeau de pe margine.",
    mechanism: "Autorii spun că se vede modestia. Așa răspundem și în viață la un compliment.",
    substrate: "Părerea celor care citesc recenziile și reacțiile lor pe platformă. Nu vânzări.",
    evidence:
      "Lafreniere, Moore și Soltani, Journal of Marketing, 2026 (am citit rezumatul): date din Google Local, un experiment despre ce așteaptă oamenii și șase experimente cu feluri de răspuns. Rezumatul nu dă mărimea.",
    signature: "„A, nu, meritul e al Anei, ea a cusut-o.”",
    recognize:
      "Numără semnele de exclamare din răspunsurile tale. Cu cât sunt mai multe, cu atât seamănă toate.",
    design:
      "Spune-i lucrului pe nume, cu o vorbă mai mică decât a lui, și dă meritul altcuiva adevărat: „Ne bucurăm că ți se potrivește. Ana a lucrat la ea, îi spun și ei.”",
    refuse: "Nu inventa o Ana.",
    limits:
      "Ce cred cei care citesc, nu ce cumpără. La recenziile proaste e altă poveste: vezi „Răspunsul la recenzii a adus hotelurilor mai multe recenzii, nu sigur note mai bune”.",
    tags: ["lafreniere", "soltani", "modestie"],
    related: ["replica-publica", "plangere-ascultata", "eu-nu-noi", "simpatie"],
    protocols: [
      {
        cite: "Lafreniere, Moore & Soltani, Journal of Marketing, 2026",
        n: "nu e un experiment cu N citit aici. Șapte experimente și date din Google Local; rezumatul nu dă numărul de oameni",
        result:
          "Răspunsul care micșorează lauda sau o dă altcuiva a fost primit mai bine decât lipsa răspunsului și decât răspunsul recomandat de obicei.",
        status: "mic",
      },
    ],
  },
  {
    id: "corpul-ca-tema",
    domain: "protocol",
    node: "amy",
    title:
      "Reclama „iubește-ți corpul” aduce reacții, dar nu și dorința de a cumpăra, iar în medie nu-i împacă pe oameni cu ei",
    kicker: "Schuchert & Eisend, Journal of Advertising, 2026",
    summary:
      "Reclamele care își fac temă din corpul omului au strâns mai multe reacții, dar părerea despre marcă și dorința de a cumpăra au rămas la fel. Mai rău: în medie, oamenii au rămas mai nemulțumiți de corpul lor, nu mai puțin.",
    mechanism:
      "Autorii cred că mesajul îi pune pe oameni să se uite la ei înșiși, iar asta rareori liniștește.",
    substrate: "Păreri, intenții, reacții și mulțumirea față de propriul corp, adunate din studii.",
    evidence:
      "Schuchert și Eisend, Journal of Advertising, 2026 (am citit rezumatul): 421 de rezultate din 48 de studii. Efect neglijabil asupra părerii și intenției de cumpărare, plus la reacții, mai multă nemulțumire față de corp. Rezumatul nu dă mărimea.",
    signature: "„Toate corpurile sunt frumoase”, și dedesubt, un preț.",
    recognize:
      "Despre ce vorbește reclama, despre haină sau despre cum ar trebui să se simtă omul în pielea lui?",
    design:
      "Arată haina pe mai multe mărimi, ca omul să vadă cum îi stă, și scrie mărimea și înălțimea modelului. Vorbește despre haină.",
    refuse: "Nu promite că un produs repară stima de sine.",
    limits:
      "Intenții, nu vânzări numărate. Diferă după vârstă și după cât se potrivesc modelul și publicul ca sex; în studiile noi, reclamele acestea merg ceva mai bine decât în cele vechi. Că pozele pe mai multe mărimi ajută la ales nu s-a testat aici.",
    tags: ["schuchert", "body positivity"],
    related: ["comparatie-sociala", "dismorfie-filtru", "momeala-sexuala"],
    protocols: [
      {
        cite: "Schuchert & Eisend, Journal of Advertising, 2026",
        n: "421 de rezultate din 48 de studii",
        result:
          "Efect neglijabil asupra părerii și intenției de a cumpăra, plus la reacții, mai multă nemulțumire față de corp. Am citit rezumatul.",
        status: "ține",
      },
    ],
  },
  {
    id: "pretul-pe-bucata",
    domain: "protocol",
    node: "pfc",
    title: "„8 lei bucata” scoate prețul în față și face reducerea mai vizibilă",
    kicker: "Villanova & Bagchi, Journal of Marketing, 2025",
    summary:
      "Când la un pachet omul vede cât costă o bucată, simte mai tare prețul și reacționează mai mult la reducere. Când vede câte bucăți ia la un leu, prețul îl atinge mai puțin.",
    mechanism:
      "Autorii spun că „lei pe bucată” ține ochiul pe bani, iar „bucăți pe leu” îl ține pe cantitate.",
    substrate: "Alegeri și păreri în experimente, nu vânzări dintr-un magazin.",
    evidence:
      "Villanova și Bagchi, Journal of Marketing, 2025 (am citit rezumatul): mai multe studii ale acelorași autori. Rezumatul nu dă nici numărul de oameni, nici mărimea.",
    signature: "„Stai, deci iese 8 lei unul?”",
    recognize: "Dacă omul scoate telefonul ca să împartă, îi lipsește o cifră de pe etichetă.",
    design:
      "La reducere, scrie prețul pe bucată lângă pachet: „5 săpunuri la 40 de lei, adică 8 lei bucata, în loc de 10”.",
    refuse:
      "Nu lăsa afară prețul pe kilogram sau pe litru acolo unde legea îl cere, chiar dacă iese prost.",
    limits:
      "O singură echipă. Fără reducere, prețul pe bucată poate și să sperie. Nu contrazice „1 leu pe zi”: acolo o plată mare se împarte în sume mici, ca să pară ușoară; aici omul compară prețuri și vede mai bine reducerea (vezi „La economisit, „5 pe zi” a convins mai mulți decât „150 pe lună””).",
    tags: ["villanova", "bagchi"],
    related: ["lei-pe-zi", "reducere-in-lei", "ancorare", "pachetul-mediu"],
    protocols: [
      {
        cite: "Villanova & Bagchi, Journal of Marketing, 2025",
        n: "nu e un experiment cu N citit aici. Mai multe studii; rezumatul nu dă numărul de oameni",
        result:
          "Cu prețul pe bucată, oamenii au fost mai sensibili la preț și la reducere decât cu numărul de bucăți la un dolar.",
        status: "mic",
      },
    ],
  },
  {
    id: "pachet-din-cosuri",
    domain: "protocol",
    node: "str",
    title: "Pachetul bun se face din ce iau oamenii împreună",
    kicker: "Kumar, Eckles & Aral, Management Science, 2026",
    summary:
      "Un comerciant mare a încercat mii de pachete făcute după ce cumpără și privesc oamenii împreună. După test, cel mai bun fel de a le alege promitea cu 35% mai mulți bani din pachete decât regula obișnuită a magazinului.",
    mechanism: "Probabil două lucruri care se cer unul pe altul nu mai trebuie explicate.",
    substrate:
      "Bani din recomandările de pachete, într-un test pe teren. Cei 35% sunt plusul așteptat după calcul, nu cel numărat la final.",
    evidence:
      "Kumar, Eckles și Aral, Management Science, 2026 (am citit rezumatul): 4.500 de produse, câte mai multe pachete pentru fiecare, test cu un mare comerciant.",
    signature: "„Și ceva să șterg geanta cu asta aveți?”",
    recognize: "Uită-te în comenzi: ce două lucruri apar des pe aceeași factură?",
    design:
      "Fă un pachet din perechea care iese cel mai des și arată-l pe pagina celui mai căutat dintre ele. Lasă-le și separat, apoi compară două perioade la fel.",
    refuse: "Nu lipi un produs care nu se vinde de unul bun, fără să se poată lua separat.",
    limits:
      "Magazin mare, cu multe date. La unul mic, socoteala din ochi pe comenzi e o adaptare a noastră.",
    tags: ["kumar eckles", "aral"],
    related: ["pachetul-mediu", "brelocul-din-pachet", "cele-mai-cerute"],
    protocols: [
      {
        cite: "Kumar, Eckles & Aral, Management Science, 2026",
        n: "4.500 de produse la un mare comerciant; rezumatul nu dă numărul de oameni",
        result:
          "Pachetele alese după ce iau oamenii împreună: +35% venit așteptat din pachete față de regula obișnuită.",
        status: "mic",
      },
    ],
  },
  {
    id: "personalitatea-ghicita",
    domain: "protocol",
    node: "pfc",
    title: "Reclama potrivită pe personalitatea ghicită de pe internet aproape că nu schimbă nimic",
    kicker: "Perla și colab., Psychology & Marketing, 2025",
    summary:
      "Din urmele lăsate pe internet se ghicește doar vreo 5% din personalitate. Mesajele scrise apoi pentru „un introvertit” sau „un curajos” abia au mișcat ce face omul. Când studiile sunt făcute corect, câștigul se duce spre zero.",
    mechanism:
      "Două lucruri slabe puse unul după altul dau unul și mai slab: întâi ghicești prost omul, apoi îi scrii după ce ai ghicit.",
    substrate:
      "Cât de bine se ghicește personalitatea și ce fac oamenii după un mesaj potrivit pe ea.",
    evidence:
      "Perla, Maran, Bagci, Kraus, Kanbach și Bouncken, Psychology & Marketing, 2025 (am citit rezumatul): 41 de studii din marketing, psihologie și informatică; circa 5% din personalitate se poate ghici; efectul întregului lanț se apropie de zero când greșelile de metodă sunt scoase.",
    signature: "„Algoritmul știe că ești genul aventurier.”",
    recognize: "Cineva îți vinde „țintire psihologică”. Cere comenzile, nu profilurile.",
    design: "Potrivește reclama după ce caută omul acum: produsul, orașul, ocazia, mărimea.",
    refuse: "Nu strânge date pe ascuns ca să ghicești cum e omul.",
    limits:
      "E despre personalitate ghicită. Reclama potrivită cu ce îl interesează pe om acum are dovezi bune: vezi „Reclama pe măsura omului ajută în medie, uneori îl deranjează”.",
    tags: ["perla maran", "bouncken", "microtargeting"],
    related: ["personalizare-vizibila", "cambridge-analytica", "protocol-mbti"],
    protocols: [
      {
        cite: "Perla et al., Psychology & Marketing, 2025",
        n: "41 de studii",
        result:
          "Urmele de pe internet explică circa 5% din personalitate, iar mesajele potrivite pe ea au efecte neglijabile. Fără greșelile de metodă, efectul se apropie de zero.",
        status: "ține",
      },
    ],
  },
  {
    id: "povestea-continua",
    domain: "strategie",
    node: "dmn",
    title: "Povestea din reclamă vinde când pagina o continuă",
    kicker: "Bai, Wang, Ren & Grewal, Marketing Science, 2026",
    summary:
      "Un vânzător de asigurări a pus reclame cu povestea unui client. Când și pagina de după clic arăta experiența unui client, cumpărarea a urcat de la 1,51% la 2,05%. Doar reclama cu poveste sau doar pagina cu poveste n-a ajutat.",
    mechanism:
      "Omul apasă, probabil, ca să afle ce s-a întâmplat mai departe. Dacă dă de un tabel, povestea s-a rupt și judecă rece. Dacă pagina o duce mai departe, rămâne pe ea; autorii pun pe seama timpului petrecut acolo cea mai mare parte din câștig.",
    substrate: "S-au numărat cumpărări adevărate după clic. Nu e o scanare a creierului.",
    evidence:
      "Bai, Wang, Ren și Grewal, „The Digital Journey of Health Insurance Marketing”, Marketing Science, 2026 (am citit rezumatul): 335 de reclame pe Douyin, circa 17 milioane de afișări, 777.412 clicuri. Omul care apăsa ajungea, la sorți, pe o pagină cu fapte sau pe una cu experiența unui client. Ce reclamă vedea a ales platforma, iar autorii au corectat asta prin calcul. Împreună, povestea din reclamă și cea din pagină au ridicat cumpărarea de la 1,51% la 2,05%. Niciuna nu lucrează singură. După calculul lor, peste 80% din câștig vine din faptul că omul stă mai mult pe pagină.",
    signature: "„Am apăsat să văd ce a pățit Maria și am dat de un tabel cu pachete.”",
    recognize:
      "Pune alături ultima imagine din reclamă și primul ecran al paginii. Sunt din aceeași poveste, cu același om? Sau pagina o ia de la capăt cu „Bun venit”?",
    design:
      "Dacă reclama începe cu Maria, pagina începe tot cu Maria, reală și cu acordul ei: ce a pățit, ce a ales, ce s-a schimbat. Apoi prețul și pașii. Dacă reclama arată doar produsul și prețul, pagina începe cu produsul și prețul. Proba: aceeași reclamă, jumătate din oameni pe pagina care continuă, jumătate pe cea de acum, și numeri comenzile.",
    refuse:
      "Nu inventa un client și nu pune povestea altcuiva fără acord. O părere falsă dată drept a unui cumpărător e pe lista neagră: Legea 363/2007, anexa 1, practici înșelătoare, punctul 27.",
    limits:
      "Un singur vânzător, asigurări, China, unde omul nu putea cumpăra direct în aplicație și era trimis oricum pe altă pagină. La un produs simplu poate fi mai puțin. Doar pagina a fost trasă la sorți, nu și reclama. Am citit rezumatul, nu lucrarea întreagă.",
    tags: ["grewal", "douyin"],
    related: ["transport-narativ", "emotie-din-produs", "frictiune", "vizualizari-nu-vanzari"],
    protocols: [
      {
        cite: "Bai, Wang, Ren & Grewal, Marketing Science, 2026",
        n: "777.412 clicuri de la 335 de reclame, circa 17 milioane de afișări",
        result:
          "Reclama cu povestea unui client și pagina cu experiența unui client au ridicat împreună cumpărarea de la 1,51% la 2,05%. Doar una din două n-a ajutat.",
        status: "mic",
      },
    ],
  },
  {
    id: "motivul-cerut",
    domain: "individ",
    node: "acc",
    title: "Cine trebuie să-și scrie motivul rămâne mai des la ce i s-a pus din start",
    kicker: "Banki & Navarro-Martinez, Organizational Behavior and Human Decision Processes, 2026",
    summary:
      "Când schimbarea variantei puse din start cerea o explicație, cu 22–58% mai mulți oameni au rămas la ea. Comparația s-a făcut cu cereri asemănătoare, dar fără explicație. Cel mai probabil, le era jenă să se explice, nu o voiau mai mult. S-a văzut în șase studii.",
    mechanism:
      "A-ți spune motivul înseamnă să te arăți cuiva și să fii judecat. Ca să scape de jena aceea, omul lasă lucrurile cum sunt. Asta se vede când schimbarea ar părea nefrumoasă față de ceilalți; când schimbarea arată bine, jena nu pare să-l oprească.",
    substrate:
      "S-a numărat câți oameni schimbă varianta pusă din start, cu și fără motiv cerut. Nu e o scanare a creierului.",
    evidence:
      "Banki și Navarro-Martinez, „Justification aversion”, Organizational Behavior and Human Decision Processes, 2026 (am citit rezumatul): șase studii anunțate dinainte. Când trebuia dat un motiv ca să schimbi varianta pusă din start, cu 22–58% mai mulți oameni au rămas la ea decât când se cerea ceva asemănător, dar fără motiv. E o creștere relativă, nu puncte procentuale. Rezumatul nu spune câți oameni au participat.",
    signature: "„Voiam să renunț, dar cerea motivul. Am lăsat-o așa.”",
    recognize:
      "Caută steluța de la „Motivul” într-un formular de dezabonare, de retur sau de renunțare. Dacă nu poți trece mai departe fără el, acolo lucrează.",
    design:
      "Nu cere motiv ca să lași omul să plece. Întreabă-l după ce a renunțat, cu „sari peste” la vedere: răspunsurile vor fi mai cinstite. Dacă vrei să ajuți un grup să schimbe ceva, scoate întrebarea „de ce?”. Pe tine te ajută să știi: când rămâi la ceva doar fiindcă ți-e jenă să explici, nu e o alegere.",
    refuse:
      "Nu pune motiv obligatoriu la retur: în 14 zile, omul se retrage fără să spună de ce (OUG 34/2014, articolul 9). Nu folosi rușinea ca să ții un abonament.",
    limits:
      "Am citit doar rezumatul; nu știm câți oameni și ce fel de alegeri. Efectul apare când schimbarea pare nefrumoasă față de ceilalți, deci la un retur obișnuit poate fi mai mic.",
    tags: ["banki", "navarro", "justificare"],
    related: ["arhitectura-alegerii", "tipare-intunecate", "frictiune", "letargia-abonatului"],
    protocols: [
      {
        cite: "Banki & Navarro-Martinez, Organizational Behavior and Human Decision Processes, 2026",
        n: "nu e un experiment cu N citit aici. Șase studii; rezumatul nu spune câți oameni",
        result:
          "Când trebuia dat un motiv ca să schimbe varianta pusă din start, cu 22–58% mai mulți oameni au rămas la ea, față de o cerere asemănătoare fără motiv.",
        status: "mic",
      },
    ],
  },
  {
    id: "modestia-marcii",
    domain: "strategie",
    node: "ins",
    title: "O marcă obișnuită câștigă mai mult din modestie decât din laudă",
    kicker: "Garcia-Collart & Rixom, Journal of Advertising, 2026",
    summary:
      "Mărcile care nu sunt de lux au plăcut mai mult și au fost alese mai des când au vorbit cu modestie decât când s-au lăudat. La cele de lux diferența s-a micșorat: acolo lauda se potrivește și nu mai strică.",
    mechanism:
      "Autorii au găsit că lauda de sine trezește bănuiala, iar tonul modest aduce încredere, când se potrivește cu marca. La lux, siguranța de sine face parte din ce cumperi, deci lauda supără mai puțin.",
    substrate:
      "S-au măsurat părerea despre marcă și alegerile de cumpărare din studii, nu vânzările unui magazin. Nu e o scanare a creierului.",
    evidence:
      "Garcia-Collart și Rixom, „The Power of Brand Modesty”, Journal of Advertising, 2026 (am citit rezumatul): patru studii, unele cu alegeri în care se punea la mijloc și banul. Tonul modest a adus o părere mai bună și mai multe cumpărări decât lauda. La mărcile de lux diferența a fost mai mică, nu întoarsă. Rezumatul nu dă mărimea efectului și nici câți oameni au fost.",
    signature: "„Nu zic că-s cei mai buni. Facem 12 modele și le știm.”",
    recognize:
      "Caută superlativele: „cei mai buni”, „nr. 1”, „de neegalat”. Apoi întreabă ce rămâne în text dacă le scoți.",
    design:
      "Schimbă „cele mai bune din România” în „facem 12 modele și le știm bine”. Modestia trebuie să fie adevărată și să nu ascundă ce știi să faci: faptul tare rămâne, doar lauda iese.",
    refuse:
      "Nu te preface modest ca să ascunzi o lipsă. Limita care îl privește pe om se spune limpede: informația esențială ascunsă e omisiune înșelătoare (Legea 363/2007, articolul 7).",
    limits:
      "Am citit doar rezumatul, care nu spune cât de mare e efectul. Contează și cât se potrivește tonul cu marca. La lux nu te aștepta la același câștig.",
    tags: ["garcia collart", "rixom", "modestie"],
    related: ["minus-recunoscut", "cunoastere-persuasiunii", "concret", "mai-multe-dovezi"],
    protocols: [
      {
        cite: "Garcia-Collart & Rixom, Journal of Advertising, 2026",
        n: "nu e un experiment cu N citit aici. Patru studii; rezumatul nu spune câți oameni",
        result:
          "La mărcile care nu sunt de lux, tonul modest a adus o părere mai bună și mai multe cumpărări decât lauda. La lux diferența s-a micșorat.",
        status: "mic",
      },
    ],
  },
  {
    id: "reducerea-luata-cu-mana",
    domain: "strategie",
    node: "str",
    title: "Reducerea luată cu un efort foarte mic se folosește mai des decât cea aplicată singură",
    kicker: "Zhang, Allard, Agrawal & Bagchi, Journal of Marketing Research, 2025",
    summary:
      "Când omul scrie un cod scurt sau apasă ceva ca să primească reducerea, folosește oferta mai des decât atunci când ea se aplică singură. Ține doar cât efortul e foarte mic. Dacă e mare, efectul dispare.",
    mechanism:
      "Autorii spun că omul simte că a primit mult pentru aproape nimic: un cod scris în două secunde, 15% înapoi. Când treaba e grea, socoteala nu mai iese și efectul dispare.",
    substrate: "S-a numărat cine a folosit oferta. Nu e o scanare a creierului.",
    evidence:
      "Zhang, Allard, Agrawal și Bagchi, Journal of Marketing Research, 2025 (am citit rezumatul): opt studii, dintre care două pe teren, plus trei în anexă. Oamenii scriau un cod sau dovedeau printr-o casetă că nu sunt roboți, iar ceilalți primeau aceeași reducere fără să facă nimic. Rezumatul spune că merge numai la un efort foarte mic. Nu dă nici mărimea, nici numărul de oameni.",
    signature: "„Am scris VARA și mi-a tăiat 15%. L-am prins.”",
    recognize:
      "Un cod scurt la vedere, lângă preț, sau o căsuță de bifat. Altceva e codul ascuns, contul obligatoriu sau formularul.",
    design:
      "Pune codul la vedere, lângă preț: „Scrie VARA la plată și ai −15%, până duminică”. Un singur cuvânt, fără cont, fără formular. Arată și prețul după reducere. Proba: jumătate din vizitatori cu codul, jumătate cu reducerea aplicată singură, aceleași zile; numără comenzile plătite și banii rămași.",
    refuse:
      "Nu ascunde codul ca unii să plătească mai mult din neatenție și nu cere date la schimb pe ascuns. Condițiile codului stau lângă el (Legea 365/2002, articolul 6).",
    limits:
      "O singură echipă; am citit doar rezumatul, fără cifre. S-a numărat cine a folosit reducerea, nu câți bani au rămas. La oameni grăbiți sau în vârstă, orice pas în plus poate pierde comanda, cum arată legea despre fricțiune.",
    tags: ["allard", "agrawal", "bagchi", "token effort"],
    related: ["frictiune", "cod-pentru-cos", "protocol-ikea", "cod-nefolosit"],
    protocols: [
      {
        cite: "Zhang, Allard, Agrawal & Bagchi, J. Marketing Research, 2025",
        n: "opt studii, două pe teren; numărul de oameni nu e în rezumat",
        result:
          "Un efort foarte mic a crescut folosirea ofertei față de aplicarea automată. La efort mare, efectul dispare. Citit rezumatul.",
        status: "mic",
      },
    ],
  },
  {
    id: "scumpirea-explicata",
    domain: "strategie",
    node: "amy",
    title: "La scumpire, „așa e piața acum” a ținut mai mulți clienți decât „au crescut costurile”",
    kicker: "Damavandi, Antia & Kopalle, Journal of Marketing, 2026",
    summary:
      "O firmă de depozitare le-a scris clienților de ce scumpește. Când motivul a fost prețul din piață, au plecat mai puțini decât atunci când motivul a fost creșterea costurilor sau calitatea mai bună. E invers față de sfatul obișnuit.",
    mechanism:
      "Autorii spun că îl oprește costul mutării: dacă peste tot e la fel, n-are de ce să se mute. Creșterea costurilor e problema ta; prețul din piață răspunde și la „unde să mă duc?”. Ultima parte e deducția noastră.",
    substrate:
      "S-a numărat cine a rămas client. În experimente, oamenii au judecat situații închipuite. Nu e o scanare a creierului.",
    evidence:
      "Damavandi, Antia și Kopalle, Journal of Marketing, 2026 (am citit rezumatul): test cu tragere la sorți pe 1.626 de clienți ai unei firme canadiene de depozitare, plus două experimente cu situații închipuite. Explicația autorilor: motivul „piața” îi amintește omului cât l-ar costa să se mute. Rezumatul nu dă mărimea.",
    signature: "„Peste tot s-a scumpit. Măcar aici îi știu.”",
    recognize:
      "Mesajul de scumpire are un motiv? Motivul e despre firmă sau despre ce găsește omul în altă parte?",
    design:
      "Scrie din timp suma nouă, suma veche, data și motivul adevărat. Dacă și ceilalți au scumpit, spune-o cu un exemplu pe care omul îl poate verifica. „De la 1 martie, abonamentul trece de la 90 la 105 lei. E prețul la care au ajuns sălile din zonă; la noi rămân incluse prosopul și parcarea.” Lasă-i și o cale de ieșire simplă.",
    refuse:
      "Nu inventa un preț de piață și nu ascunde scumpirea în josul mesajului. Dacă motivul adevărat sunt costurile, acela îl spui.",
    limits:
      "O singură firmă, cu contracte și cu oameni cărora le e greu să se mute. La o cumpărătură de o dată poate ieși altfel. Am citit doar rezumatul.",
    tags: ["damavandi", "antia", "kopalle", "scumpire"],
    related: ["aversiune-pierdere", "pretext-gol", "taxe-desprinse", "remanenta-amagirii"],
    protocols: [
      {
        cite: "Damavandi, Antia & Kopalle, J. Marketing, 2026",
        n: "1.626 de clienți ai unei firme canadiene de depozitare",
        result:
          "Motivul „așa e piața” a ținut mai mulți clienți decât costurile sau calitatea. Citit rezumatul.",
        status: "mic",
      },
    ],
  },
  {
    id: "calitatea-taiata-pe-ascuns",
    domain: "strategie",
    node: "ins",
    title: "Calitatea scăzută pe ascuns supără mai tare decât un produs mai mic sau mai scump",
    kicker: "Evangelidis, Journal of Consumer Research, 2026",
    summary:
      "Când un produs e făcut mai slab la același preț, oamenii judecă firma mai aspru decât atunci când îl face mai mic sau îl scumpește. Dacă le spune deschis, supărarea scade mult.",
    mechanism:
      "Mărimea și prețul se văd. Calitatea tăiată se află abia acasă și pare o păcăleală. Autorul găsește la fel: scăderea calității pare mai ascunsă și atinge chiar ce contează la produs.",
    substrate:
      "S-a măsurat cât de corectă li s-a părut oamenilor firma. Nu e o scanare a creierului și nu s-au numărat vânzări.",
    evidence:
      "Evangelidis, Journal of Consumer Research, 2026 (am citit rezumatul): mai multe experimente anunțate dinainte. Calitatea tăiată a părut mai necinstită decât mărimea mai mică sau prețul mai mare, iar oamenii voiau mai puțin să cumpere așa ceva. Spusul deschis a micșorat mult supărarea. Când s-a tăiat din ceva mărunt, nu din ce contează, supărarea în plus a dispărut. Rezumatul nu dă mărimea.",
    signature: "„Nu mai e ce era. Și n-au zis nimic.”",
    recognize:
      "Clienți vechi care scriu „parcă era mai gros” sau „nu mai are același gust”, deși prețul e neschimbat.",
    design:
      "Dacă trebuie să tai din ceva, urcă prețul sau taie din ce nu contează, de pildă cutia, nu materialul. Spune-o pe pagină și în mesajul către clienții vechi înainte să afle singuri: ce s-a schimbat, de când și de ce.",
    refuse:
      "Nu schimba rețeta sau materialul pe tăcute și nu lăsa pe pagină descrierea veche: devine o informație falsă (Legea 363/2007, articolul 6).",
    limits:
      "Experimente, nu cumpărături; am citit doar rezumatul. E vorba de lucruri cumpărate des, pe care omul le compară cu cum erau.",
    tags: ["evangelidis", "skimpflation", "shrinkflation"],
    related: [
      "remanenta-amagirii",
      "minus-recunoscut",
      "scumpirea-explicata",
      "aversiune-pierdere",
    ],
    protocols: [
      {
        cite: "Evangelidis, J. Consumer Research, 2026",
        n: "mai multe experimente anunțate dinainte; numărul de oameni nu e în rezumat",
        result:
          "Calitatea scăzută a părut mai necinstită decât mărimea sau prețul schimbat. Spusă deschis, supărarea scade mult. Citit rezumatul.",
        status: "mic",
      },
    ],
  },
  {
    id: "mai-intreb-o-data",
    domain: "strategie",
    node: "acc",
    title: "„Rămâi la alegerea ta sau treci la varianta anuală?” mută oameni, dar îi și irită",
    kicker: "Mrkva, Duncan, Sharif & Zuo, Journal of Consumer Research, 2025",
    summary:
      "Întrebați încă o dată, după ce aleseseră, oamenii au trecut mai des la varianta mai mare: peste 8 puncte în plus la planul anual al unei aplicații. La un magazin de bijuterii, aceeași întrebare a vândut servicii în plus, dar a pierdut din bijuterii. Oamenii au simțit-o mai manipulatoare decât alte variante.",
    mechanism:
      "Întrebarea îl oprește pe om chiar când credea că a terminat și îl pune să compare încă o dată. Dacă varianta mare îi vine bine, o vede acum. Dacă nu, simte că e împins.",
    substrate:
      "S-au numărat alegeri și cumpărături; în experimente s-a întrebat și cât de împins s-a simțit omul. Nu e o scanare a creierului.",
    evidence:
      "Mrkva, Duncan, Sharif și Zuo, Journal of Consumer Research, 2025 (am citit rezumatul): două teste pe teren, la un abonament și la un magazin de bijuterii, și mai multe experimente. La abonament, cu peste 8 puncte mai mulți pe planul anual. La bijuterii, mai multe servicii și mai puține bijuterii vândute, probabil fiindcă era un pas în plus. A lucrat mai tare la cei cărora varianta mare chiar le venea bine.",
    signature: "„Tocmai alesesem. De ce mă mai întrebi?”",
    recognize:
      "O fereastră după alegere, cu două butoane: „rămân așa” și „trec la…”. Sunt la fel de mari?",
    design:
      "Folosește-o doar la un abonament, unde varianta mare chiar iese mai bine pentru om. Scrie amândouă sumele întregi: „Lunar, 30 de lei. Anual, 300, adică 60 mai puțin.” Fă „rămân așa” la fel de mare. Înainte de coșul cu produse nu pune niciun pas în plus. Numără și banii rămași, și câți s-au răzgândit după.",
    refuse:
      "Nu scrie refuzul rușinos („nu vreau să economisesc”) și nu întreba a doua oară: e un truc cunoscut și oamenii îl simt.",
    limits:
      "O singură echipă, două firme; am citit doar rezumatul. Nu știm dacă oamenii mutați au rămas mulțumiți.",
    tags: ["mrkva", "sharif", "confirmation nudge"],
    related: ["plusul-afisat", "frictiune", "tipare-intunecate", "arhitectura-alegerii"],
    protocols: [
      {
        cite: "Mrkva, Duncan, Sharif & Zuo, J. Consumer Research, 2025",
        n: "două teste pe teren și mai multe experimente; numărul de oameni nu e în rezumat",
        result:
          "La abonament, peste 8 puncte mai mulți pe planul anual; la bijuterii, servicii în plus și bijuterii în minus. Citit rezumatul.",
        status: "mic",
      },
    ],
  },
  {
    id: "o-parte-din-bani-fara-retur",
    domain: "strategie",
    node: "str",
    title:
      "„Păstrezi produsul și primești o parte din bani” poate bate returul clasic, dar îi și învață pe clienți",
    kicker: "Fang, Wu, Yuan & Zhang, Marketing Science, 2026",
    summary:
      "Clienții care puteau păstra produsul și primi o parte din bani au adus, în 30 și în 90 de zile, puțin mai mult decât cei cu retur obișnuit. Pe loc însă, magazinul a pierdut puțin pe total, iar după aceea cererile de retur au crescut cu 15,5%.",
    mechanism:
      "Omul scapă de drumul la curier și rămâne cu ceva în mână; magazinul scapă de transportul înapoi. Dar cine a primit o dată bani înapoi știe că se poate cere.",
    substrate: "S-au numărat bani și cereri de retur, nu păreri. Nu e o scanare a creierului.",
    evidence:
      "Marketing Science, 2026, doi:10.1287/mksc.2025.0618 (am citit comunicatul INFORMS; rezumatul, doar în rezultatele căutării): 853.521 de clienți ai unei platforme internaționale, trași la sorți. +1,44 dolari pe client în 30 de zile, +4,41 în 90, cereri de retur +15,5%. Pe loc, valoarea a scăzut cu 3,2% pe total; la 30% bani înapoi a crescut cu 1,3%, iar autorii socotesc cel mai bun prag pe la 41%. Un autor lucrează la platformă.",
    signature: "„Mi-au dat 40% înapoi și am păstrat-o. E bună pentru bucătărie.”",
    recognize: "Produse ieftine, la care transportul înapoi costă aproape cât marfa.",
    design:
      "Socotește costul unui colet întors. Unde e aproape cât produsul, propune și varianta: „Îl păstrezi și îți dăm 35% înapoi, sau ni-l trimiți și primești toți banii.” Clientul alege. Notează pe trei luni câți cer din nou și oprește varianta la produsele la care cererile cresc.",
    refuse:
      "Nu o pune în locul dreptului de retragere: în 14 zile omul poate da produsul înapoi și primi toți banii (OUG 34/2014). Nu-l împinge spre bani puțini la un produs stricat, unde are garanție.",
    limits:
      "O platformă uriașă; la un magazin mic nu s-a încercat. Am citit comunicatul, nu articolul. Câștigul e de câțiva dolari pe client, iar o parte dintre variante a pierdut pe loc.",
    tags: ["fang wu", "returnless"],
    related: ["retur-usor", "zero-lei", "cupon-reparator", "goodhart"],
    protocols: [
      {
        cite: "Fang, Wu, Yuan & Zhang, Marketing Science, 2026",
        n: "853.521 de clienți trași la sorți",
        result:
          "+1,44 dolari pe client în 30 de zile și +4,41 în 90, dar cererile de retur au crescut cu 15,5%. Citit comunicatul.",
        status: "mic",
      },
    ],
  },
];
