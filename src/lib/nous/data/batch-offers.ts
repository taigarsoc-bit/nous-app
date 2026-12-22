import type { Entry } from "@/lib/nous/types";

// Cum aleg oamenii între oferte, pachete și prețuri.
export const batchOffers: Entry[] = [
  {
    id: "momeala-pe-raft",
    domain: "strategie",
    node: "pfc",
    title: "Varianta-momeală ajută pe hârtie, la cumpărături e nesigură",
    kicker: "Frederick, Lee & Baskin, Journal of Marketing Research, 2014 · Rafaï et al., 2022",
    summary:
      "O variantă pusă anume ca să pară mai proastă decât cea pe care vrei s-o vinzi ajută în teste cu cifre. La cumpărături adevărate, uneori mișcă ceva, alteori nimic: un magazin online de diamante pare să fi câștigat din ea, un site de zboruri nu, iar la milioane de sticle de vin alegerea s-a mutat cu cam un procent. Cu produse gustate, atinse sau văzute în poze, n-a mers în niciuna din 27 de încercări. Nici exemplul celebru cu abonamentul la revistă n-a mai ieșit.",
    mechanism:
      "Când o variantă e mai ieftină și alta mai bună, alegerea e grea. O a treia, clar mai slabă decât una dintre ele, îi dă omului un motiv ușor: „asta o bate pe aia”. Probabil de aceea merge când totul e scris în cifre. La cumpărături, probabil puțini observă că o variantă o bate pe alta, iar gustul, poza și ce știu deja cântăresc mai mult.",
    substrate:
      "Nu e o scanare a creierului. S-au numărat alegeri în chestionare, treceri de pe un site de zboruri spre vânzătorul biletului, sticle de vin și diamante vândute.",
    evidence:
      "Frederick, Lee și Baskin, Journal of Marketing Research, 2014, 51:487–507, citit: 38 de studii. Cu variantele descrise numai în cifre, momeala a mers în 4 din 5; cu o poză sau o descriere pe lângă cifre, în 2 din 5; când ceva se putea gusta, atinge sau vedea în poză, în niciunul din 27. Abonamentul la revistă, cu varianta „doar tipărit” la același preț ca „tipărit și pe internet”, l-au refăcut cu 515 oameni, apoi cu 2.003, fără efect; în al doilea test mulți au ales chiar momeala, deci el spune mai puțin. Yang și Lynn, aceeași revistă, 2014, 51:508–513 (am citit rezumatul): 91 de încercări, 11 reușite. Xiao, Zeng și Feldman, Comprehensive Results in Social Psychology, 2020, 4:164–198 (am citit rezumatul): două experimente vechi, refăcute cu 1.001 oameni; unul n-a mai ieșit, celălalt a ieșit mult mai slab. Rafaï și colab., Decision Support Systems, 2022, 153:113672, citit în varianta autorilor: 146.851 de căutări pe un site de zboruri. Cu sau fără o a treia recomandare, clar mai slabă, cam 17% dintre oameni au mers mai departe spre cumpărare: 17,26% și 16,92%, p = 0,33; un tabel din articol le pune invers. Zborul ajutat de momeală a fost ales la fel de des ca celălalt, cam 2%. Devine și colab., npj Science of Learning, 2025, citit: 3,6 milioane de sticle de vin, 755.158 de clienți ai unui lanț britanic; alegerea s-a mutat cu cam 1%, iar la cei care cumpără des, mai puțin sau deloc. Wu și Cosguner, Marketing Science, 2020, 39:974–995 (am citit rezumatul de pe pagina autorului): la diamante, momeala e observată în 11–25% din cazuri. Atunci șansa ca diamantul bun să se vândă crește de 1,8–3,2 ori, iar autorii socotesc un profit brut cu 14,3% mai mare. Doyle și colab., Psychology & Marketing, 1999, 16:225–243 (am citit rezumatul): efectul a apărut și la cumpărături făcute într-un magazin. Kato, Hashimoto și Hoshino, 2024, text de lucru, citit: 8.578 de creatori japonezi plătiți lunar de fani, îndemnați sau nu, la întâmplare, să adauge un plan mai scump care nu dă nimic în plus. Doar 4,4% dintre cei îndemnați l-au adăugat, iar creșterea vânzărilor, socotită pe 3.952 de creatori, e la limită (p = 0,054).",
    signature: "„Cine ar lua-o pe asta? E pusă aici doar ca s-o iau pe cealaltă.”",
    recognize:
      "Caută o variantă pe care n-ar alege-o nimeni: costă cât alta și dă mai puțin. Acoper-o cu mâna și întreabă-te dacă ai alege la fel.",
    design:
      "Nu-ți face planul pe trucul ăsta. Pe pagina de prețuri și în oferta trimisă pe mesaj, pune doar variante pe care le-ai recomanda cuiva și scrie pentru cine e fiecare. Dă-le aceleași rânduri, în aceeași ordine, ca diferența să se vadă dintr-o privire. O probă gândită de noi: scoate două săptămâni varianta pe care n-o cumpără nimeni, pune-o înapoi alte două și numără ce se vinde din celelalte. O mișcare de un procent, ca la vin, nu se vede într-un magazin mic; dacă nu observi nimic, las-o scoasă.",
    refuse:
      "Nu pune la vedere o variantă pe care refuzi apoi s-o arăți sau s-o vinzi, doar ca să împingi altceva. E pe lista neagră: Legea 363/2007, anexa 1, practici înșelătoare, punctul 6.",
    limits:
      "E contestat. În testele cu trageri la sorți făcute pe site-uri adevărate, câștigul nu e sigur. La vin și la diamante sunt doar legături din date de vânzare, iar ce vinuri erau la raft s-a dedus din vânzările zilei. Pe site-ul de zboruri s-a numărat trecerea spre vânzător, nu biletul plătit, iar varianta slabă era oricum în listă, doar că nu în față. Cei care au descris primii efectul spun că el rămâne dacă refaci condițiile lor (Huber, Payne și Puto, 2014, am citit rezumatul). Altă echipă l-a găsit și în imagini când diferența se vede ca mărime, iar pe dos când e de culoare (Brendl și colab., 2022, am citit rezumatul). Niciun test citit nu e din România.",
    tags: ["momeala", "decoy", "frederick", "rafai", "cosguner"],
    related: ["pachetul-mediu", "protocol-optiuni", "arhitectura-alegerii", "ancorare"],
    protocols: [
      {
        cite: "Frederick, Lee & Baskin, J. Marketing Research, 2014",
        n: "38 de studii; abonamentul la revistă, refăcut cu 515 și cu 2.003 oameni",
        result:
          "Cu variantele descrise numai în cifre, momeala a mers în 4 din 5 studii. Când ceva se putea gusta, atinge sau vedea în poză, în niciunul din 27.",
        status: "contestat",
      },
      {
        cite: "Rafaï, Babutsidze, Delahaye, Hanaki & Acuna-Agost, Decision Support Systems, 2022",
        n: "146.851 de căutări pe un site de zboruri, la întâmplare cu sau fără momeală",
        result:
          "Cu sau fără momeală, cam 17% dintre oameni au mers mai departe spre cumpărare (p = 0,33). Zborul ajutat de ea n-a fost ales mai des.",
        status: "contestat",
      },
      {
        cite: "Wu & Cosguner, Marketing Science, 2020",
        n: "vânzările unui mare magazin online de diamante; numărul de clienți nu e în rezumat",
        result:
          "Când omul observa momeala, în 11–25% din cazuri, diamantul bun se vindea de 1,8–3,2 ori mai ușor. E un calcul din date de vânzare, nu o tragere la sorți.",
        status: "contestat",
      },
    ],
  },
  {
    id: "pachetul-mediu",
    domain: "strategie",
    node: "acc",
    title: "Din trei variante, cea din mijloc e aleasă mai des",
    kicker: "Neumann, Böckenholt & Sinha, Journal of Consumer Psychology, 2016",
    summary:
      "Când au de ales între mic, mijlociu și mare, oamenii iau mai des varianta din mijloc. Se vede în 142 de rezultate puse la un loc, în meniul unui restaurant și pe talonul prin care un spital cerea donații: suma de 100 de dolari a fost dată de trei ori mai des după ce deasupra ei au apărut 250 și 500. Efectul e mai slab când oamenii chiar plătesc și la cei care caută prețul mic.",
    mechanism:
      "Cine nu știe exact cât îi trebuie probabil se ferește de margini: una pare prea puțin, alta prea mult. Mijlocul e și ușor de apărat în fața altora; în primele teste, efectul a fost mai puternic la cei care știau că își vor explica alegerea.",
    substrate:
      "Nu e o scanare a creierului. S-a numărat ce au ales oamenii: în experimente, la comandă într-un restaurant și pe talonul unei donații.",
    evidence:
      "Neumann, Böckenholt și Sinha, Journal of Consumer Psychology, 2016, 26:193–212 (am citit rezumatul, care nu dă mărimea medie): 142 de rezultate din experimente. Mijlocul e ales sigur mai des, dar, după cum e făcut testul, efectul poate fi și de trei ori mai mare decât media. E mai slab când alegi între preț și calitate, mai puternic la produse utile. Ekström, Journal of Behavioral and Experimental Economics, 2021, 90:101639, citit în varianta de lucru: un spital din Chicago a trimis 63.494 de scrisori, cele mai multe pe e-mail, cu sumele trase la sorți. Cu 10, 50 și 100 de dolari pe talon, 0,04% au dat 100; cu 250 și 500 adăugate deasupra, 0,12% (p < 0,01), adică vreo 8 oameni față de 26, socoteala noastră. Au donat și mai mulți oameni, 0,44% față de 0,23%, iar cei darnici n-au dat mai puțin. Când pe talon scriau doar 10 și 500, la fel de mulți au trecut singuri 100: a contat capătul de sus, nu căsuța din mijloc. Pinger, Ruhmer-Krell și Schumacher, Journal of Economic Behavior & Organization, 2016, 128:14–34, citit în varianta de lucru: 88.113 feluri principale comandate într-un restaurant german, în șapte ani. Când un fel n-a mai fost la marginea listei, pentru că meniul a primit altul mai scump sau mai ieftin, partea lui din comenzi a crescut în medie cu cam cinci puncte, de pildă de la 20% la 25%. În nouă schimbări curate de meniu, partea lui a crescut de opt ori, dar sigur doar de două ori. Oamenii s-au ferit mai ales de felul cel mai scump, iar la clienții singuri n-a ieșit nimic sigur. Müller, Vogt și Kroll, Psychology & Marketing, 2012, 29:107–116 (am citit rezumatul): cu mărci adevărate și bani plătiți, efectul e puternic la cei care caută calitate și nesigur la cei atenți la preț. Aceeași echipă, Journal of Retailing and Consumer Services, 2010, 17:441–448 (am citit rezumatul): când oamenii chiar plăteau, efectul a rămas, dar mai mic. Simonson, Journal of Consumer Research, 1989, 16:158–174 (am citit rezumatul), cel care a descris efectul.",
    signature: "„Nici cea mai ieftină, nici cea mai scumpă. Pe asta.”",
    recognize:
      "Uită-te la o listă cu trei prețuri și vezi spre care te duci înainte să citești. Apoi acoperă-l pe cel mai scump: tot la fel alegi?",
    design:
      "Pune la mijloc varianta potrivită celor mai mulți dintre clienții tăi și scrie lângă fiecare pentru cine e. Dacă cea pe care o recomanzi e acum cea mai scumpă, o variantă adevărată deasupra ei o poate ajuta: la spital, capătul de sus a contat. Se potrivește pe o pagină de prețuri, într-un meniu și într-o ofertă trimisă pe mesaj: „mică, pentru două persoane; medie, pentru patru; mare, pentru o petrecere”. Proba, gândită de noi: numără o lună ce se ia din fiecare, adaugă varianta de sus, numără încă o lună.",
    refuse:
      "Nu pune sus o variantă pe care știi că nu o poți da la prețul scris, doar ca mijlocul să pară cuminte. Dacă taci despre asta, e pe lista neagră: Legea 363/2007, anexa 1, practici înșelătoare, punctul 5. Iar dacă cea mică îi ajunge omului, spune-i.",
    limits:
      "Sinteza adună experimente, nu vânzări, iar rezumatul nu spune cât de mare e efectul mediu. La spital au donat doar 241 de oameni, deci cifrele stau pe puțini. Când răspunsul bun se putea calcula, mijlocul a fost ales mai rar, nu mai des (Crosetto și Gaudeul, 2024, am citit rezumatul). N-am găsit un test pe pagina unui magazin. Ales mai des nu înseamnă câștig mai mare: depinde cât îți rămâne din fiecare variantă.",
    tags: ["neumann", "ekstrom", "simonson", "pinger"],
    related: ["momeala-pe-raft", "ancorare", "arhitectura-alegerii", "plusul-afisat"],
    protocols: [
      {
        cite: "Neumann, Böckenholt & Sinha, J. Consumer Psychology, 2016",
        n: "142 de rezultate din experimente; numărul de oameni nu e în rezumat",
        result:
          "Varianta din mijloc e aleasă sigur mai des decât celelalte. Efectul se schimbă mult după cum e făcut testul și e mai slab când se alege între preț și calitate.",
        status: "ține",
      },
      {
        cite: "Ekström, J. Behavioral and Experimental Economics, 2021",
        n: "63.494 de scrisori ale unui spital din Chicago, 241 de donatori",
        result:
          "Cu 250 și 500 de dolari adăugate deasupra, suma de 100 a fost dată de 0,12% dintre oameni în loc de 0,04%. Cei darnici n-au dat mai puțin.",
        status: "mic",
      },
      {
        cite: "Pinger, Ruhmer-Krell & Schumacher, J. Economic Behavior & Organization, 2016",
        n: "88.113 feluri principale comandate într-un restaurant german, în șapte ani",
        result:
          "Când un fel n-a mai fost la marginea listei, partea lui din comenzi a crescut în medie cu cam cinci puncte. În nouă schimbări curate de meniu, a crescut de opt ori, dar sigur doar de două ori. La clienții singuri, nimic sigur.",
        status: "mic",
      },
    ],
  },
  {
    id: "plusul-afisat",
    domain: "strategie",
    node: "pfc",
    title: "„+19 euro” îi trece pe unii la pachetul mai mare",
    kicker:
      "Köcher et al., Marketing Letters, 2024 · Allard, Hardisty & Griffin, Journal of Marketing Research, 2019",
    summary:
      "Dacă la varianta mai mare scrie cât costă în plus, nu cât costă cu totul, ceva mai mulți oameni o aleg. Un magazin german de haine a încercat asta pe 138.026 de vizitatori: seturile mai mari au urcat de la 14,5% la 16,9% din cumpărături. N-au cumpărat mai mulți oameni, doar seturi mai mari. În coș diferența păruse mult mai mare decât la plată, deci numără banii, nu coșurile.",
    mechanism:
      "Diferența e un număr mai mic decât totalul, iar omul se uită probabil la numărul din fața lui. Varianta mare pare atunci mai puțin scumpă. În teste, la cei puși să aleagă încet efectul a slăbit, deci pare o primă privire, nu o socoteală. Bănuiala noastră: de aceea s-a și micșorat până la plată.",
    substrate:
      "Nu e o scanare a creierului. S-au numărat seturi puse în coș, seturi plătite și bani. În studiile dinainte, oamenii au ales mai ales fără să plătească.",
    evidence:
      "Köcher și colab., Marketing Letters, 2024, 35:159–170, citit: 43 de produse de zi cu zi (tricouri, șosete, lenjerie), fiecare în trei mărimi de set, între 27 mai și 10 iunie 2022. 68.694 de vizitatori au văzut prețul întreg al fiecărui set, de pildă 24,99, 43,99 și 61,99 euro. Alți 69.332 au văzut 24,99, apoi „+19” și „+37”; după ce alegeau, apărea și totalul. Toți vedeau și prețul pe bucată. Seturile medii și mari au urcat în coș de la 18,3% la 28,9%, iar la cumpărare de la 14,5% la 16,9%. Au comandat ceva 11,8% și 11,7% dintre oameni, adică la fel (p = 0,53). Comanda medie a crescut de la 50,98 la 52,50 euro, iar banii pe vizitator de la 6,22 la 6,38. Magazinul spune că la seturile mari îi și rămâne mai mult. Allard, Hardisty și Griffin, Journal of Marketing Research, 2019, 56:826–841 (am citit rezumatul; cifrele sunt din articolul lui Köcher): zece studii, 4.379 de oameni. În primul, varianta scumpă a urcat de la 42% la 58% când scria diferența și la 53% când scriau și diferența, și totalul.",
    signature: "„E doar cu douăzeci mai mult. O iau pe aia mare.”",
    recognize:
      "Caută semnul plus sau „în plus” lângă varianta mai mare. Vezi și totalul? Dacă nu, adună tu înainte să alegi.",
    design:
      "Pe pagina produsului, la setul mai mare, scrie totalul și lângă el diferența: „6 tricouri, 159 de lei, cu 60 mai mult decât 3”. La fel într-un mesaj: „cel mare e 159, cu 60 peste cel mic, și ai de două ori mai multe”. Adaugă prețul pe bucată, ca omul să vadă dacă merită. Într-un experiment, cu totalul la vedere efectul a rămas, dar mai mic. Proba: împarte vizitatorii la întâmplare, două săptămâni, și numără comenzile plătite. În coș, câștigul a părut de peste patru ori mai mare decât la plată.",
    refuse:
      "Nu scrie doar diferența, cu totalul ascuns: prețul cu toate taxele e informație esențială (Legea 363/2007, articolul 7, alineatul 4). Nu striga „doar +60” la un set care costă pe bucată cât cel mic.",
    limits:
      "Testul mare e la un singur magazin, din Germania, două săptămâni, pe seturi din același produs. Câștigul e mic: 16 cenți pe vizitator. Unii autori lucrează la o agenție, nu la universitate. Articolul nu spune câte seturi mari s-au întors ca retur. La variante de alt fel, ca un zbor direct sau un disc mai încăpător, avem doar experimente.",
    tags: ["kocher", "allard", "hardisty", "upgrade"],
    related: ["pachetul-mediu", "cifra-din-stanga", "lei-pe-zi", "ancorare"],
    protocols: [
      {
        cite: "Köcher et al., Marketing Letters, 2024",
        n: "138.026 de vizitatori ai unui magazin german de haine, 30.426 de seturi cumpărate",
        result:
          "Cu diferența afișată, seturile mai mari au urcat de la 14,5% la 16,9% din cumpărături, iar în coș de la 18,3% la 28,9%. Numărul de cumpărători nu s-a schimbat.",
        status: "mic",
      },
      {
        cite: "Allard, Hardisty & Griffin, J. Marketing Research, 2019",
        n: "4.379 de oameni, zece studii, cele mai multe fără plată",
        result:
          "Varianta mai scumpă a fost aleasă mai des când scria cât costă în plus. Efectul a rămas și cu totalul scris, dar a slăbit la cei care alegeau încet.",
        status: "mic",
      },
    ],
  },
  {
    id: "lei-pe-zi",
    domain: "strategie",
    node: "acc",
    title: "La economisit, „5 pe zi” a convins mai mulți decât „150 pe lună”",
    kicker:
      "Hershfield, Shu & Benartzi, Marketing Science, 2020 · Gourville, Journal of Consumer Research, 1998",
    summary:
      "Aceeași sumă, cerută câte puțin în fiecare zi în loc de o dată pe lună, a făcut de patru ori mai mulți oameni să accepte. Era o aplicație de economisit: „5 dolari pe zi” au acceptat 29,9%, „150 pe lună” 7,1%. La o firmă de mâncare gătită, „16 pe zi” a adus mai mulți cumpărători noi decât „99 pe săptămână”, deși ieșea mai scump. La sume mari, studiile nu se înțeleg. Fără total alături, prețul pe zi ascunde cât plătești.",
    mechanism:
      "Suma mică trimite gândul la alte cheltuieli mici, de zi cu zi, iar cea mare la cheltuieli mari și rare. Altă echipă spune că ne gândim și la plăcerea din fiecare zi, nu o dată pe an. Sunt explicații probabile, din experimente.",
    substrate:
      "Nu e o scanare a creierului. La economisit s-a numărat cine a pornit depunerea și cine a oprit-o în trei luni. La firma de mâncare s-au numărat comenzile. În rest, oamenii au spus mai ales cât de dornici ar fi să cumpere.",
    evidence:
      "Hershfield, Shu și Benartzi, Marketing Science, 2020, 39:1039–1051, citit în varianta autorilor: 8.931 de utilizatori noi ai aplicației Acorns, SUA, ianuarie 2017, trași la sorți între cinci variante. Banii se luau în ritmul din ofertă: 5 dolari pe zi au acceptat 29,9%, 35 pe săptămână 10,3%, 150 pe lună 7,1%. După o lună renunțaseră un sfert dintre cei cu suma pe zi și cam 15% dintre ceilalți; din toți cei întrebați rămăseseră 22%, 9% și 6%. La o sumă mai mică, 7 pe săptămână au acceptat 39,9%, iar 30 pe lună 21,8%. Atlas și Bartels, Journal of Consumer Research, 2018, 45:350–364, citit: opt experimente și un test pe teren. O firmă de mâncare livrată acasă, din SUA, a arătat celor 15.127 de vizitatori fie „16 dolari pe zi”, fie „99 pe săptămână”. Dintre cei veniți prima dată au cumpărat 1,3% față de 0,7% (81 și 47 de comenzi, p < 0,01); cu tot cu clienții vechi, 2,5% față de 2,1%, la limită (p < 0,10). Într-un experiment din aceeași lucrare, 136 de studenți puteau primi pe bune abonamentele alese (ziare, filme, muzică): au ales 24,5% dintre ele cu prețul pe zi și 9,9% cu prețul pe an (p < 0,001). Gourville, Journal of Consumer Research, 1998, 24:395–403 (am citit rezumatul): în laborator, prețul spus pe zi a ajutat la mai multe feluri de produse. La sume mari, rezultatele se bat cap în cap. Gourville, 2003, așa cum îl citează ceilalți: un impozit pe casă de 11,50 pe zi a plăcut mai puțin decât suma mare. La Atlas și Bartels, o mașină de lux închiriată cu 20 de dolari pe zi a atras mai mult decât una cu 7.250 pe an (60 de oameni, p = 0,03; apoi 321, p = 0,07).",
    signature: "„Cinci pe zi? Atât dau pe cafea.”",
    recognize:
      "Caută „pe zi”, „cât o cafea”, „mai puțin de un leu pe oră”. Înmulțește cu 30, apoi cu 365. Dacă totalul nu e scris lângă, tocmai pe el ar fi trebuit să-l vezi.",
    design:
      "Pune suma pe zi doar lângă totalul întreg, scris la fel de mare: „365 de lei pe an, adică 1 leu pe zi”. Se potrivește la ceva folosit sau savurat zilnic: pe pagina unui abonament, într-o reclamă la mâncare gătită sau într-un mesaj către cine întreabă cât costă. La o plată mare și neplăcută lasă totalul singur. Cel mai aproape de testul mare e un țel al omului: „pune deoparte 5 lei pe zi”. Cu totalul lângă suma pe zi n-am găsit niciun test, deci probează: jumătate dintre vizitatori cu, jumătate fără, și numără comenzile.",
    refuse:
      "Nu da suma pe zi sau rata fără prețul întreg, numărul de plăți și totalul de plată: prețul cu toate taxele e informație esențială (Legea 363/2007, articolul 7, alineatul 4). La o reclamă la credit, regulile europene cer și un avertisment ca „Atenție! Banii împrumutați costă bani”, iar lângă orice cifră despre cost, dobânda, DAE, durata, totalul de plată și mărimea ratelor: Directiva (UE) 2023/2225, articolul 8, de aplicat din 20 noiembrie 2026.",
    limits:
      "Testul mare e despre bani puși deoparte pentru tine, nu dați unui magazin, și n-a schimbat doar cuvintele: și banii se luau zilnic, nu o dată pe lună. A fost pe oameni care tocmai depuseseră ceva, deci mai dornici decât restul; o spun și autorii. După trei luni nu mai știm. Firma de mâncare și-a oprit testul după cinci săptămâni în loc de trei luni, în parte pentru că rezultatul îi plăcea, iar asta poate umfla diferența. Nu se știe câți au rămas clienți. N-am găsit un test în lei.",
    tags: ["gourville", "hershfield", "acorns", "benartzi"],
    related: ["incadrare", "taxe-desprinse", "plusul-afisat", "tipare-intunecate"],
    protocols: [
      {
        cite: "Hershfield, Shu & Benartzi, Marketing Science, 2020",
        n: "8.931 de utilizatori noi ai unei aplicații de economisit din SUA",
        result:
          "Aceeași depunere a fost acceptată de 29,9% ca „5 dolari pe zi”, 10,3% ca „35 pe săptămână” și 7,1% ca „150 pe lună”. Cei cu suma pe zi au renunțat mai des, dar tot au rămas mai mulți.",
        status: "mic",
      },
    ],
  },
  {
    id: "taxe-desprinse",
    domain: "strategie",
    node: "pfc",
    title: "Prețul rupt în bucăți place mai mult când lipsește totalul",
    kicker: "Abraham & Hamilton, Journal of Marketing Research, 2018",
    summary:
      "Un preț rupt în bucăți, de exemplu produsul plus transportul, e primit mai bine decât același preț întreg mai ales când nimeni nu scrie totalul. Așa arată 27 de articole puse la un loc. Ajută și când costul desprins e unul obișnuit și aduce un folos mare. Altfel, o taxă pusă separat îl poate supăra pe om mai tare decât prețul întreg. Cum totalul trebuie scris oricum, rămâne partea cinstită: arată-i omului pe ce dă banii.",
    mechanism:
      "Omul reține probabil prețul de bază și pierde din vedere restul, așa că își amintește un total mai mic. Dar fiecare taxă desprinsă îl face și să se întrebe dacă o merită. Una trage în sus, alta în jos, iar autorii cred că de aceea studiile ies amestecate.",
    substrate:
      "Nu e o scanare a creierului. S-a adunat cât de bine primesc oamenii un preț; rezumatul nu desparte părerile de cumpărături. Într-un studiu din 1998 s-a întrebat și ce total țin minte.",
    evidence:
      "Abraham și Hamilton, Journal of Marketing Research, 2018, 55:686–703 (am citit rezumatul, care nu dă mărimea efectului): 17 ani de studii, 27 de articole, 149 de rezultate, 12.878 de oameni. Prețul în bucăți e primit mai bine decât cel întreg când totalul lipsește, când prețul e mare, când taxa e obișnuită la acel produs, când pare să aducă un folos mare și la produsele utile. Morwitz, Greenleaf și Johnson, aceeași revistă, 1998, 35:453–463 (am citit rezumatul): cu prețul în două bucăți, oamenii și-au amintit un total mai mic, iar cererea a crescut. Între 12% și 36% au uitat cu totul de taxă; cifrele sunt din trecerea în revistă făcută de aceeași echipă, Greenleaf și colab., Journal of Consumer Psychology, 2016, 26:105–124, citită în varianta autorilor. Tot acolo: când taxa e mare, efectul scade sau se întoarce, iar la un vânzător în care oamenii n-au încredere, taxele multe scad dorința de a cumpăra. Huber, Gatzert și Schmeiser, Journal of Risk and Insurance, 2015, 82:401–432 (am citit rezumatul): la asigurări de viață, niciun efect clar. Ce se întâmplă pe un site când taxa apare abia la plată e în legea despre costul arătat la final.",
    signature: "„Masa e 900. A, montajul e separat? Încă 150.”",
    recognize:
      "Numără câte prețuri are un singur lucru și caută totalul. Dacă trebuie să aduni tu, oferta pare mai mică decât e.",
    design:
      "Scrie întâi totalul, apoi bucățile: „1.050 de lei: masa 900, montajul 150”. Desprinde doar un cost care îi aduce ceva omului și spune ce: „montajul: vin doi oameni și iau ambalajele”. Ce nu-i aduce nimic, ca „procesarea comenzii”, pune în preț. Nu face prea multe bucăți, mai ales dacă omul nu te cunoaște. Fă la fel pe pagina produsului și în devizul trimis pe mesaj. Cu totalul la vedere, nu te aștepta la vânzări în plus din felul cum împarți prețul; o faci ca omul să înțeleagă.",
    refuse:
      "Nu lăsa omul să adune singur și nu trece o taxă obligatorie la asterisc. Prețul cu toate taxele și costurile de livrare sunt informații esențiale: Legea 363/2007, articolul 7, alineatul 4, litera c.",
    limits:
      "Am citit doar rezumate, deci nu știm cât de mare e efectul mediu, câte rezultate sunt cumpărături și nici cum s-a ținut seama de studiile rămase nepublicate. Condițiile de mai sus vin din compararea unor studii între ele, nu dintr-un singur experiment. N-am găsit un test în lei.",
    tags: ["morwitz", "greenleaf", "partitionat"],
    related: ["cost-ascuns", "lei-pe-zi", "incadrare"],
    protocols: [
      {
        cite: "Abraham & Hamilton, J. Marketing Research, 2018",
        n: "12.878 de oameni, 27 de articole, 149 de rezultate",
        result:
          "Prețul în bucăți e primit mai bine decât cel întreg când totalul lipsește, când taxa e obișnuită sau pare folositoare și la produsele utile. În alte condiții poate ieși invers.",
        status: "contestat",
      },
      {
        cite: "Morwitz, Greenleaf & Johnson, J. Marketing Research, 1998",
        n: "experimente; numărul de oameni nu e în rezumat",
        result:
          "Cu prețul împărțit în două, oamenii și-au amintit un total mai mic, iar cererea a crescut.",
        status: "contestat",
      },
    ],
  },
  {
    id: "cifra-rotunda",
    domain: "strategie",
    node: "acc",
    title: "La negociere, prețul rotund vinde mai ușor, dar primește oferte mai mici",
    kicker: "Backus, Blake & Tadelis, Journal of Political Economy, 2019",
    summary:
      "Pe eBay, lucrurile puse la un preț rotund, ca 200 sau 300 de dolari, au primit oferte mai mici, dar s-au vândut mai des și mai repede. Cifra rotundă pare să spună „mai las din preț”; una exactă, ca 213, pare socotită, iar oamenii oferă mai aproape de ea. E pe dos când cumpărătorii oferă peste preț: la Amsterdam, casele cu preț rotund s-au vândut mai scump. Iar la cei care se pricep, un preț prea exact poate strica.",
    mechanism:
      "Vânzătorii grăbiți par să folosească cifre rotunde, iar cumpărătorii înțeleg semnalul; cei cu preț rotund chiar au acceptat mai ușor oferte asemănătoare. Apoi, la un preț exact omul negociază cu pași mai mici, deci rămâne mai aproape de el. Sunt explicații probabile.",
    substrate:
      "Nu e o scanare a creierului. S-au numărat oferte și vânzări pe eBay, prețuri la care s-au vândut case și oferte făcute în experimente.",
    evidence:
      "Backus, Blake și Tadelis, Journal of Political Economy, 2019, 127:1599–1628, citit: 10,5 milioane de anunțuri cu obiecte de colecție (monede, jucării, timbre, antichități), între 50 și 550 de dolari, la care cumpărătorul putea face o ofertă. La multipli de 100, ofertele au fost cu 8–12% mai mici, dar prima a venit cu 6–11 zile mai repede, față de o medie de 28. Șansa de vânzare a fost cu 3–6 puncte mai mare, la o medie de 20%, adică cu 15–25% mai mult. Prețurile ca 99 sau 199 s-au purtat ca cele rotunde. Lee și colab., Organizational Behavior and Human Decision Processes, 2018, 148:87–100 (am citit rezumatul): în șase experimente, cu 1.580 de oameni, un preț foarte exact i-a făcut pe mai mulți să nici nu înceapă negocierea, pentru că vânzătorul părea neînduplecat. Leib și colab., Management Science, 2021, 67:1048–1055, citit: într-un experiment cu 1.809 oameni, când cumpărătorii ofereau sub preț, cel exact a ținut ofertele mai sus; când ofereau peste, cel rotund. La cele 5.713 case vândute la Amsterdam în 2017 peste prețul cerut, fiecare zero în plus la coada prețului a mers împreună cu un preț final cu 0,6% mai mare, cam 2.099 de euro. Thomas, Simon și Kadiyali, Marketing Science, 2010, 29:175–190 (am citit rezumatul): în alte două piețe, casele cu preț mai exact s-au vândut mai scump. Loschelder și colab., Psychological Science, 2016, 27:1573–1587 (am citit rezumatul), 1.320 de oameni: pe nepricepuți, un preț tot mai exact i-a ținut tot mai aproape de el; pe experți, de la un punct i-a îndepărtat, pentru că vânzătorul părea nepriceput. Un motiv bun repara asta.",
    signature: "„Cere 500? Îi dau 400 și-l iau azi.”",
    recognize:
      "Uită-te la ultimele cifre din anunț. 500 sau 1.000 sună a „mai vorbim”. 485 sau 1.120 sună a preț socotit.",
    design:
      "Vrei să scapi repede de un lucru? Pune în anunț un preț rotund și așteaptă-te la oferte cu vreo zecime mai mici. Ai timp și vrei mai mult? Pune un preț exact și spune de unde vine: „1.120: aparatul 1.000, geanta și bateria noi 120”. Nu 499: pe eBay, prețurile de felul ăsta s-au purtat ca cele rotunde. Și nu 1.119,37: la un preț prea exact, experții au oferit mai departe de el. La o lucrare, într-un mesaj, încearcă la fel: „1.840 de lei: 23 de ore a câte 80”; asta e ideea noastră, netestată.",
    refuse:
      "Nu inventa un calcul ca prețul să pară socotit. Dacă vinzi ca firmă, o informație falsă despre cum ai calculat prețul e acțiune înșelătoare: Legea 363/2007, articolul 6.",
    limits:
      "Datele de pe eBay și de la case arată ce merge împreună, nu o tragere la sorți: cine pune preț rotund poate fi alt fel de vânzător. Pe eBay au fost doar obiecte de colecție. Nu știm cum e pe site-urile de anunțuri din România, în lei. La un magazin cu preț fix, legea asta nu spune nimic; acolo vezi „99 în loc de 100”. Ideea vecină, că prețul rotund se potrivește la plăceri și cel exact la lucruri utile, n-a mai ieșit la o refacere cu 588 de oameni (Harms și colab., 2018, am citit rezumatul).",
    tags: ["ebay", "backus", "leib", "rotunjit"],
    related: ["cifra-din-stanga", "ancorare"],
    protocols: [
      {
        cite: "Backus, Blake & Tadelis, J. Political Economy, 2019",
        n: "10,5 milioane de anunțuri pe eBay, 2,8 milioane cu cel puțin o ofertă",
        result:
          "La multipli de 100 de dolari, ofertele au fost cu 8–12% mai mici, dar lucrurile au avut cu 15–25% mai multe șanse să se vândă. E o legătură din date, nu o tragere la sorți.",
        status: "mic",
      },
      {
        cite: "Leib, Köbis, Francke, Shalvi & Roskes, Management Science, 2021",
        n: "1.809 oameni într-un experiment și 5.713 case vândute la Amsterdam peste prețul cerut",
        result:
          "Când se oferă sub prețul cerut, cel exact ține ofertele mai sus. Când se oferă peste el, cel rotund aduce mai mult.",
        status: "mic",
      },
      {
        cite: "Loschelder, Friese, Schaerer & Galinsky, Psychological Science, 2016",
        n: "1.320 de experți și nepricepuți, cinci experimente",
        result:
          "Pe nepricepuți, prețul mai exact i-a ținut mai aproape de el. Pe experți, prea multă exactitate i-a îndepărtat, dacă nu era explicată.",
        status: "mic",
      },
    ],
  },
  {
    id: "scump-si-bun",
    domain: "strategie",
    node: "str",
    title: "Prețul mare ridică așteptarea, dar nu mereu și plăcerea",
    kicker: "Kurz, Efendić & Goukens, Psychology & Marketing, 2023 · Shiv, Carmon & Ariely, 2005",
    summary:
      "Un preț mai mare îi face pe oameni să se aștepte la ceva mai bun, dar după ce încearcă produsul, efectul nu mai e sigur. Ideea celebră e că prețul lucrează ca un placebo: cine a luat la reducere o băutură „pentru minte” a rezolvat apoi mai puține probleme. Șase studii noi au găsit mereu așteptări mai mari, nu și o plăcere mai mare de fiecare dată. La o degustare, cu prețul adevărat scris, vinurile de 10 și de 65 de franci au plăcut la fel.",
    mechanism:
      "Mulți au învățat că ce e scump e mai bun, așa că prețul umple golul când nu știu altceva. După ce gustă sau folosesc, au o dovadă mai bună decât prețul. Se potrivește cu faptul că legătura e mai slabă la cei care cunosc produsul. E o explicație probabilă.",
    substrate:
      "Nu e o scanare a creierului. S-au măsurat note, date înainte și după ce oamenii au încercat produsul, iar într-un studiu, câte probleme au rezolvat. Nu s-au numărat vânzări.",
    evidence:
      "Kurz, Efendić și Goukens, Psychology & Marketing, 2023, 40:1115–1129 (am citit rezumatul): șase studii, 2.842 de oameni, studenți ai unei universități olandeze și oameni din SUA. Prețul mai mare a ridicat mereu așteptarea. După ce au încercat produsul, efectul asupra calității și plăcerii n-a mai fost constant. Werner și colab., Food Quality and Preference, 2021, 92:104223, citit: 140 de oameni la o degustare din Basel, vinuri de 10, 32 și 65 de franci. Cu prețul adevărat scris, au plăcut la fel (p = 0,44). Vinul de 10, anunțat la 40, a primit nota 3,04 în loc de 2,53, de la 1 la 6; e abia sigur (p = 0,02, socotit într-o singură direcție). Cel de 65, anunțat la 16, n-a plăcut mai puțin. Shiv, Carmon și Ariely, Journal of Marketing Research, 2005, 42:383–393 (am citit rezumatul): trei experimente; cine a plătit preț redus pentru o băutură care ar ajuta mintea a rezolvat mai puține probleme decât cine a plătit prețul întreg. Völckner și Hofmann, Marketing Letters, 2007, 18:181–196 (am citit rezumatul): sinteză a studiilor din 1989–2006. Legătura dintre preț și calitatea bănuită slăbise; e mai puternică la produse scumpe și în Europa, mai slabă la servicii, la lucruri care țin mult și la cei care cunosc produsul.",
    signature: "„La banii ăștia, trebuie să fie bun.”",
    recognize:
      "Întreabă un client de ce crede că produsul e bun. Dacă răspunde doar „e scump”, îi lipsește o dovadă.",
    design:
      "Nu lăsa prețul să vorbească singur. Dacă ceri mai mult decât alții, spune de ce chiar lângă preț: materialul, orele de lucru, garanția, nota clienților. Spune același lucru pe pagină și în mesajul către cine întreabă „de ce e mai scump?”. Dacă faci o reducere, scrie motivul: „ultima serie, același material”. Dacă produsul convinge la încercare, lasă omul să-l încerce: după aceea prețul pare să cântărească mai puțin. Sunt sfaturile noastre, scoase din rezultatele de aici, nu teste pe vânzări.",
    refuse:
      "Nu umfla prețul doar ca lucrul să pară mai bun și nu lăsa prețul să spună ce nu poți dovedi. O informație falsă despre calitățile sau rezultatele unui produs e acțiune înșelătoare: Legea 363/2007, articolul 6.",
    limits:
      "E contestat: unii găsesc efectul și după încercare, alții nu. Testele sunt cu note date pe loc, multe de la studenți sau de pe internet, iar la vin de la oameni veniți la un eveniment al universității. Nu spun ce preț să pui și nici dacă un preț mare vinde mai mult.",
    tags: ["shiv", "kurz", "werner", "volckner"],
    related: ["protocol-placebo", "nota-si-numarul", "pret-taiat", "heuristica-afect"],
    protocols: [
      {
        cite: "Kurz, Efendić & Goukens, Psychology & Marketing, 2023",
        n: "2.842 de oameni, șase studii",
        result:
          "Prețul mai mare a ridicat mereu așteptările. După ce oamenii au încercat produsul, calitatea simțită și plăcerea n-au mai crescut constant.",
        status: "contestat",
      },
      {
        cite: "Werner et al., Food Quality and Preference, 2021",
        n: "140 de oameni la o degustare din Basel",
        result:
          "Cu prețul adevărat, vinurile de 10, 32 și 65 de franci au plăcut la fel. Cel de 10, anunțat la 40, a plăcut mai mult; cel de 65, anunțat la 16, n-a pierdut nimic.",
        status: "contestat",
      },
      {
        cite: "Shiv, Carmon & Ariely, J. Marketing Research, 2005",
        n: "trei experimente; numărul de oameni nu e în rezumat",
        result:
          "Cine a plătit preț redus pentru o băutură energizantă a rezolvat apoi mai puține probleme decât cine a plătit prețul întreg.",
        status: "contestat",
      },
    ],
  },
  {
    id: "fara-bancnote",
    domain: "strategie",
    node: "ins",
    title: "Cu cardul cheltuim puțin mai mult decât în numerar",
    kicker: "Schomburgk, Belli & Hoffmann, Journal of Retailing, 2024",
    summary:
      "Când plătesc fără bani gheață, oamenii cheltuie puțin mai mult. Așa arată 71 de lucrări puse la un loc. Diferența e mică, se schimbă mult de la un studiu la altul și a slăbit cu anii, poate pentru că ne-am obișnuit cu cardul. E mai mare la lucruri cumpărate ca să fie văzute și nu se vede la donații.",
    mechanism:
      "Banii gheață îi numeri și îi dai din mână, așa că plata se simte. La card se simte mai puțin. E explicația obișnuită, dar sinteza n-a găsit diferențe clare între felurile de plată fără numerar, deși la unele se vede mai bine decât la altele cât dai. Deci cauza rămâne o presupunere.",
    substrate:
      "Nu e o scanare a creierului. S-a numărat cât au cheltuit oamenii, câte lucruri au luat sau cât ar fi dat pe ele.",
    evidence:
      "Schomburgk, Belli și Hoffmann, Journal of Retailing, 2024, 100:382–403, citit: 392 de rezultate din 71 de lucrări, 11.257 de oameni și 338.513 plăți, din 17 țări. Efectul mediu e g = 0,135 [0,068; 0,203], adică mic, iar rezultatele merg de la −1,51 la +1,85. Autorii au căutat semne că lipsesc studii nepublicate și cred că e puțin probabil. Efectul e mai puternic la cumpărături făcute ca să fie văzute și în ani buni pentru economie; la donații și bacșiș nu se mai vede. Bounie și Camara, Journal of Banking & Finance, 2020, 119:105938 (am citit rezumatul variantei de lucru): 275.580 de comercianți din Franța, 2018. Cei care primeau plata fără atingere au avut încasări pe card cu 15,3% mai mari decât alții asemănători. E o comparație, nu o tragere la sorți, și nu știm câți dintre bani ar fi venit oricum în numerar.",
    signature: "„Am dat cu cardul, nici n-am simțit.”",
    recognize:
      "Fără să te uiți în aplicație, spune cât ai cheltuit ieri cu cardul. Apoi verifică. Diferența e ce nu s-a simțit.",
    design:
      "Ca vânzător, primește cardul și plata fără atingere, la tejghea și la livrare, dar pune în plan un câștig mic. Arată suma mare, înainte ca omul să apropie cardul, și trimite-i bonul. La o strângere de bani lasă și cutia: acolo cardul n-a adus mai mult. Într-un mesaj sau un clip despre economii poți da sfatul autorilor pentru cei cărora le e greu să se oprească: plătește cu bani gheață, când se poate.",
    refuse:
      "Nu ascunde suma la plată și nu păstra cardul cuiva ca să iei bani fără ca el să confirme. Nu folosi plata fără numerar ca să vinzi mai mult tocmai celor care se luptă cu datoriile.",
    limits:
      "Media e mică, iar la tine poate fi zero: rezultatele merg în ambele direcții. Unele studii sunt cu situații închipuite, dar acolo efectul n-a ieșit altfel decât la cumpărături adevărate. Pentru că a slăbit cu anii, azi e probabil mai mic decât media. Nu știm câte studii sunt din România. Sinteza spune cât se cheltuie, nu dacă omul a fost mai mulțumit sau a luat ce îi trebuia.",
    tags: ["schomburgk", "contactless", "bounie", "cashless"],
    related: ["frictiune", "cost-ascuns", "tipare-intunecate"],
    protocols: [
      {
        cite: "Schomburgk, Belli & Hoffmann, J. Retailing, 2024",
        n: "11.257 de oameni și 338.513 plăți, 71 de lucrări, 17 țări",
        result:
          "Fără bani gheață se cheltuie puțin mai mult (g = 0,135 [0,068; 0,203]). Efectul a slăbit cu anii și nu se vede la donații.",
        status: "mic",
      },
    ],
  },
  {
    id: "brelocul-din-pachet",
    domain: "strategie",
    node: "pfc",
    title: "Un adaos slab poate face tot pachetul să pară mai ieftin",
    kicker: "List, American Economic Review, 2002 · Vonasch et al., Collabra: Psychology, 2023",
    summary:
      "Un lucru slab pus lângă unul bun poate scădea valoarea pachetului în ochii oamenilor, deși primesc mai mult. La un târg de cartonașe de colecție, zece bucăți bune au primit oferte de 4,86 dolari în medie, iar aceleași zece plus trei uzate, de 3,06. Puse unul lângă altul, setul mai mare a luat mai mult; contează deci dacă omul are cu ce compara. Un test asemănător, cu farfurii, a ieșit din nou la o echipă și nesigur la alta.",
    mechanism:
      "Când vezi un singur pachet, probabil nu aduni valorile, ci îți faci o părere de ansamblu, ca o medie, iar lucrul slab o trage în jos. Când vezi două pachete alături, observi că unul îl cuprinde pe celălalt și aduni corect. O altă echipă a arătat că felul comparației explică o bună parte din rezultat.",
    substrate:
      "Nu e o scanare a creierului. La târg s-au numărat oferte la o licitație cu bani adevărați. În celelalte studii, oamenii au spus cât ar da sau cât de darnic li se pare un cadou.",
    evidence:
      "List, American Economic Review, 2002, 92:1636–1643, citit: 241 de oameni la un târg de cartonașe sportive. Văzute separat, 10 cartonașe bune au primit în medie 4,86 dolari, iar aceleași 10 plus 3 uzate, 3,06 (35 și 37 de oameni, p < 0,05). Văzute împreună, 3,72 și 4,52. La negustori diferența a fost mai mică și nesigură: 3,20 și 2,70. Vonasch și colab., Collabra: Psychology, 2023, 9:77859 (am citit rezumatul): trei studii vechi, refăcute cu 403 oameni, cu planul scris dinainte. Un serviciu de masă întreg, văzut separat, a fost prețuit iar mai mult decât unul cu piese în plus, dintre care câteva sparte (d = 0,76 [0,50; 1,02]); văzute împreună, nimic sigur. Sobków și colab., Polish Psychological Bulletin, 2022, 53:138–151, citit: același serviciu, văzut separat, 294 de zloți cu piesele sparte și 300 fără ele (135 de oameni, p = 0,57). Weaver, Garcia și Schwarz, Journal of Consumer Research, 2012, 39:445–460, citit: un iPod cu husă, prețuit la 242 de dolari; cu încă o melodie gratuită, la 177 (42 de oameni, p < 0,05). Brough și Chernev, aceeași revistă, 2012, 39:399–414 (am citit rezumatul): cinci studii în care oamenii ar fi dat mai puțin pe un lucru scump plus unul ieftin decât pe cel scump singur. Krüger, Mata și Ihmels, aceeași revistă, 2014, 41:1127–1136 (am citit rezumatul): puși să compare, oamenii au preferat pachetul cu adaos; văzute separat, cele două le-au fost cam la fel. Klein și colab., Many Labs 2, 2018, citit la acest efect, o idee vecină: o eșarfă scumpă pentru o eșarfă a părut un dar mai generos decât o haină mai scumpă decât ea, dar ieftină pentru o haină (7.646 de oameni, d = 0,78 [0,74; 0,83]).",
    signature: "„Mi-au pus și un breloc ieftin. Parcă nici restul nu mai e așa bun.”",
    recognize:
      "Acoperă cu mâna lucrul cel mai slab din pachet. Dacă oferta arată mai bine fără el, acela e în plus.",
    design:
      "Într-o reclamă, unde pachetul stă singur, arată doar lucrurile bune din el. Mărunțișul îl pui în colet, ca surpriză, nu în titlu. Dacă vrei să se vadă că setul mare e mai avantajos, pune-l pe pagină chiar lângă cel mic: la târg, puse alături, setul mai mare a fost prețuit mai mult. Într-un mesaj cu oferta, scrie întâi ce contează. Surpriza din colet și proba asta sunt ideile noastre: arată pachetul cu adaos la 30 de oameni, fără el la alți 30, și întreabă-i cât ar da.",
    refuse:
      "Nu ascunde că un lucru din pachet e uzat sau mai slab, doar ca să nu strice impresia. O informație esențială tăinuită e omisiune înșelătoare: Legea 363/2007, articolul 7. Și nu umple un pachet cu ce nu se vinde, ca să pară mare.",
    limits:
      "La târg au fost cam 35 de oameni pe grup și sume de câțiva dolari. Restul sunt păreri, iar unii n-au găsit nicio scădere. Nici câștigul setului mare, văzut alături, n-a ieșit la fiecare refacere. N-am găsit un test într-un magazin online. E vorba de lucruri dintr-un pachet, nu de argumente: acolo mai multe ajută puțin, vezi legea „Mai multe dovezi”. Nici dacă un cadou vinde mai bine decât o reducere de aceeași valoare nu știm: o echipă spune că produsul dat gratis pare apoi mai ieftin (Raghubir, 2004), alta că nu (Palmeira și Srivastava, 2013); am citit rezumatele.",
    tags: ["weaver", "hsee", "bundle", "brough", "raghubir"],
    related: ["mai-multe-dovezi", "zero-lei", "plusul-afisat"],
    protocols: [
      {
        cite: "List, American Economic Review, 2002",
        n: "241 de oameni la un târg de cartonașe, dintre care 130 de cumpărători obișnuiți",
        result:
          "Văzute separat, 10 cartonașe bune au primit 4,86 dolari, iar aceleași 10 plus 3 uzate, 3,06. Văzute împreună, setul mai mare a primit mai mult.",
        status: "mic",
      },
      {
        cite: "Vonasch et al., Collabra: Psychology, 2023",
        n: "403 oameni, trei studii vechi refăcute, cu planul scris dinainte",
        result:
          "Un serviciu de masă întreg, văzut separat, a fost prețuit mai mult decât unul cu piese în plus, dintre care câteva sparte (d = 0,76 [0,50; 1,02]). Văzute împreună, nimic sigur.",
        status: "contestat",
      },
      {
        cite: "Sobków et al., Polish Psychological Bulletin, 2022",
        n: "202 oameni din Polonia, 135 la varianta văzută separat",
        result:
          "Același serviciu cu piese sparte în plus, văzut separat, a fost prețuit la 294 de zloți față de 300. Diferența nu e sigură (p = 0,57).",
        status: "contestat",
      },
    ],
  },
  {
    id: "reducere-in-lei",
    domain: "strategie",
    node: "pfc",
    title: "La prețuri peste 100, reducerea scrisă ca sumă pare mai mare decât procentul",
    kicker: "González et al., Journal of Business Research, 2016 · Gendall et al., 2006",
    summary:
      "În teste făcute mai ales cu studenți, aceeași reducere la un preț de peste 100 a plăcut mai mult scrisă ca sumă decât ca procent. La produse ieftine, n-a contat sigur. „Regula lui 100” e spusă peste tot de parcă ar fi dovedită la vânzări, dar s-au măsurat mai ales păreri. Într-un restaurant adevărat, procentul și suma au vândut cam la fel. A mers mai bine altceva: să scrie cât economisești, nu doar prețul vechi și cel nou.",
    mechanism:
      "Ne uităm la numărul mai mare. La 500 de lei, 30% înseamnă 150, iar 150 arată mai mult decât 30. La 50 de lei, 30% înseamnă 15, deci procentul arată mai bine. Așa explică autorii; la produse ieftine însă nu s-a văzut sigur.",
    substrate:
      "Nu e o scanare a creierului. S-a întrebat cât de bună pare oferta și dacă omul ar cumpăra. Doar în restaurant s-au numărat porții vândute.",
    evidence:
      "González, Esteva, Roggeveen și Grewal, Journal of Business Research, 2016, 69:1022–1027, citit în varianta autorilor: trei experimente, cu 151 de studenți, 163 de oameni și 232 de studenți. La prețuri peste 100, oferta scrisă ca sumă a părut mai bună în toate trei, iar dorința de a cumpăra a crescut sigur în două; sub 100, diferența n-a fost sigură. Primul experiment a fost în pesos, cu o geacă de 480, adică mult sub 100 de dolari. Deci pare să conteze numărul scris, nu moneda; concluzia e a noastră. La un preț de exact 100, „20 de pesos” și „20%” au părut la fel. Autorii trec în revistă și studii mai vechi care n-au găsit nicio diferență la dorința de a cumpăra. Gendall și colab., Journal of Product & Brand Management, 2006, 15:458–465 (am citit rezumatul): la combine muzicale și calculatoare suma a mers mai bine; la chipsuri și cola, puțin sau deloc. Pham, teză de doctorat, University of Western Australia, 2013, citită pe secțiuni: un burrito de 7,95 dolari, redus cu un sfert. Cu „25% reducere” s-au vândut 71, cu „2 dolari reducere” 65 (p = 0,55), cu „7,95, azi 5,95” doar 40, fără reducere 24. Fiecare variantă a stat o singură zi de luni. Într-o cafenea, la brioșe de 4 dolari, aceeași teză n-a găsit nicio diferență între procent și sumă (213 clienți întrebați).",
    signature: "„Minus 150 de lei! Cât vine asta... treizeci la sută?”",
    recognize:
      "Fă socoteala invers: din procent în lei, din lei în procent. Dacă unul dintre numere te bucură mai tare, deși reducerea e aceeași, ai prins efectul.",
    design:
      "Scrie-le pe amândouă, lângă prețul final: „350 de lei în loc de 500, economisești 150 (30%)”. Omul nu mai are de calculat, iar în restaurant economia scrisă a vândut mai mult decât cele două prețuri singure. Dacă ai loc pentru un singur număr, într-o poză sau în titlul unui mesaj, la peste 100 de lei pune suma, iar sub 100 procentul; nu te aștepta la mult. Pragul vine din aritmetică: la 100, cele două numere sunt egale, în orice monedă. În lei nu l-a încercat nimeni, din câte am găsit.",
    refuse:
      "Nu alege numărul mai mare ca să ascunzi prețul final și nu socoti procentul de la un preț inventat: vezi legea despre prețul tăiat. O informație falsă despre un avantaj de preț e acțiune înșelătoare: Legea 363/2007, articolul 6.",
    limits:
      "E contestat: studiile nu spun toate același lucru, iar cele mai multe măsoară păreri și intenții, nu vânzări. În restaurant a fost un singur fel de mâncare, câte o zi pentru fiecare variantă, deci ziua poate explica o parte. N-am găsit un test mare cu vânzări și niciunul în lei.",
    tags: ["gonzalez", "gendall", "pham"],
    related: ["pret-taiat", "cifra-din-stanga", "cel-mult-cateva-reduceri", "incadrare"],
    protocols: [
      {
        cite: "González, Esteva, Roggeveen & Grewal, J. Business Research, 2016",
        n: "546 de oameni în trei experimente, cei mai mulți studenți",
        result:
          "La prețuri peste 100, suma economisită a plăcut mai mult decât procentul. Sub 100, diferența n-a fost sigură. S-au măsurat păreri și intenții.",
        status: "contestat",
      },
      {
        cite: "Gendall, Hoek, Pope & Young, JPBM, 2006",
        n: "două experimente de alegere; numărul de oameni nu e în rezumat",
        result:
          "La combine muzicale și calculatoare, suma a fost mai bună decât procentul. La chipsuri și cola, puțin sau deloc.",
        status: "contestat",
      },
      {
        cite: "Pham, teză de doctorat, UWA, 2013",
        n: "816 produse vândute în patru zile de luni, într-un restaurant",
        result:
          "Același burrito redus: 71 vândute cu procentul, 65 cu suma (p = 0,55), 40 doar cu prețul vechi și cel nou. Câte o zi de fiecare.",
        status: "contestat",
      },
    ],
  },
  {
    id: "trial-abonament",
    domain: "strategie",
    node: "str",
    title: "O probă gratuită mai lungă nu aduce sigur mai mulți clienți",
    kicker: "Yoganarasimhan, Barzegary & Pani, Management Science, 2023",
    summary:
      "La un program pentru calculator, proba gratuită de 7 zile a adus puțin mai mulți clienți plătitori decât cea de 30. Au fost 337.724 de oameni, cu durata trasă la sorți. O pauză lungă la sfârșitul probei a mers împreună cu mai puține abonări. Alt test uriaș a arătat că nici prea scurt nu e bine: 7 zile au fost ceva mai bune decât 3. Probabil contează ca omul să apuce să folosească lucrul cât încă îl interesează.",
    mechanism:
      "În câteva zile, omul învață produsul cât încă îl interesează. Într-o lună îl poate uita. Când proba e prea scurtă, unii nici n-o pornesc. Autorii sprijină asta pe cum au folosit oamenii programul, dar rămâne o explicație probabilă.",
    substrate:
      "Nu e o scanare a creierului. S-au numărat probe pornite, abonamente plătite și bani, timp de doi ani.",
    evidence:
      "Yoganarasimhan, Barzegary și Pani, Management Science, 2023, 69:3220–3240 (am citit rezumatul și varianta de lucru din 2020): o firmă mare de programe, șase piețe, 337.724 de oameni cu probă de 7, 14 sau 30 de zile. S-au abonat 15,36%, 14,96% și 14,67%. Șapte zile au adus cu 4–6% mai multe abonamente decât treizeci; paisprezece nu s-au deosebit sigur. Cei pricepuți au avut de câștigat mai degrabă din proba lungă, începătorii din cea scurtă. Zhang și Duan, Frontiers in Psychology, 2025, 16:1568868, citit: alt program, care rămâne gratuit cu funcții mai puține, 680.588 de oameni din 190 de țări, probă de 3 sau de 7 zile. Cu 7 zile au pornit-o 0,95%, cu 3 zile 0,86%. Imediat după ea au plătit cam la fel (0,24% și 0,22%, diferență nesigură). În doi ani au ajuns să plătească 0,45% și 0,37%.",
    signature: "„Am o lună întreagă, mă uit eu mâine.”",
    recognize:
      "Întreabă câți dintre cei care au început proba au folosit produsul și în ultima săptămână. Dacă aproape nimeni, proba e mai lungă decât interesul.",
    design:
      "Fă proba cât îi trebuie unui om ca să ajungă o dată la rezultat, nu cât fac alții. La o aplicație sau un curs, încearcă 7 zile față de 30, pe oameni împărțiți la întâmplare, și numără câți plătesc și câți mai sunt după trei luni. În mesajul din prima zi cere un singur pas: „deschide lecția 1, durează 5 minute”; asta e ideea noastră. Pe pagină scrie de la început când se termină proba, cât costă apoi și cum se oprește.",
    refuse:
      "Nu lăsa proba să devină abonament plătit fără să spui la vedere prețul și data și nu te baza pe uitare. „Gratis” pentru ceva la care omul plătește altceva e pe lista neagră: Legea 363/2007, anexa 1, practici înșelătoare, punctul 20.",
    limits:
      "Sunt două programe pentru calculator, ale unor firme mari; prima aproape că nu avea concurență, iar testul ei e din 2015–2016. Nu știm cum e la un produs pe care îl ții în mână, la o sală sau la o cremă. Diferența e mică: mai puțin de un om în plus la o sută. Duratele comparate sunt altele, 7 cu 30 și 7 cu 3, deci testele nu se bat cap în cap. În al doilea, omul dădea cardul la început și plata pornea singură dacă nu oprea proba, deci o parte din abonați poate doar au uitat.",
    tags: ["freemium", "yoganarasimhan", "saas"],
    related: ["zero-lei", "retur-usor", "frictiune"],
    protocols: [
      {
        cite: "Yoganarasimhan, Barzegary & Pani, Management Science, 2023",
        n: "337.724 de oameni din șase piețe, cu durata probei trasă la sorți",
        result:
          "S-au abonat 15,36% după 7 zile de probă, 14,96% după 14 și 14,67% după 30. Șapte bat treizeci cu puțin; paisprezece nu se deosebesc sigur.",
        status: "mic",
      },
      {
        cite: "Zhang & Duan, Frontiers in Psychology, 2025",
        n: "680.588 de oameni din 190 de țări, urmăriți doi ani",
        result:
          "Față de 3 zile, 7 zile au crescut puțin pornirea probei și abonarea de mai târziu (0,45% față de 0,37% în doi ani), nu și pe cea de imediat după probă.",
        status: "mic",
      },
    ],
  },
  {
    id: "cod-pentru-cos",
    domain: "strategie",
    node: "str",
    title: "O reducere la coșul lăsat vinde azi și schimbă puțin luna de după",
    kicker: "Zhang et al., Management Science, 2020 · Li et al., Journal of Marketing, 2021",
    summary:
      "O reducere pentru produsele lăsate în coș le-a dublat vânzarea în ziua aceea, la peste 100 de milioane de clienți ai unei platforme din China. În luna de după, oamenii au plătit cu doar 0,02% mai puțin. Uneori ajunge o amintire fără reducere, dar contează când o trimiți: la două magazine, după o zi a adus cumpărători, iar în prima oră i-a pierdut. La un catalog, reducerile mari i-au ținut pe clienții noi, iar pe cei vechi i-au făcut să cumpere mai puțin.",
    mechanism:
      "Cine tocmai a plecat ține minte produsul, iar un mesaj imediat probabil îl sâcâie. După o zi, amintirea îi e de folos. La reducere, omul poate învăța jocul: lași produsul în coș, vine o ofertă. Autorii spun ambele lucruri ca pe o bănuială. La clienții vechi, o parte din vânzările de azi sunt și cumpărături făcute doar mai devreme.",
    substrate:
      "Nu e o scanare a creierului. S-au numărat produse văzute, puse în coș și cumpărate, și prețul plătit.",
    evidence:
      "Zhang și colab., Management Science, 2020, 66:2589–2609 (am citit rezumatul): peste 100 de milioane de clienți și 11.000 de magazine de pe platforma Alibaba, cu reducerea trasă la sorți. Vânzarea produselor cu reducere s-a dublat în ziua ofertei. În luna de după, cei care o primiseră au văzut mai multe produse, au cumpărat mai des, au pus în coș o parte mai mare din ce vedeau și au plătit mai puțin pe produs. Cât de mult spune un articol al universității UCLA, unde lucrează o autoare, după o variantă mai veche a lucrării: la o reducere obișnuită de 13%, luna de după a adus cu 0,53% mai multe produse văzute, cu 0,41% mai multe puse în coș din ce vedeau și un preț cu 0,02% mai mic. Li, Luo, Lu și Moriguchi, Journal of Marketing, 2021, 85:123–140, citit: amintiri fără nicio reducere, cu trimiterea trasă la sorți. La un magazin japonez de haine, pe e-mail, 33.234 de clienți. După o oră, 13,4% dintre cei cu mesaj au cumpărat în luna următoare, față de 16,7% dintre cei lăsați în pace (p < 0,01). După o zi, 8,3% față de 6,0% (p < 0,01); după trei zile, 4,8% față de 1,8%; între 3 și 9 ore, nimic sigur. Prin SMS, la un magazin chinez de produse pentru copii (23.914 clienți), la fel. Pe o aplicație de mesaje (7.314 clienți), tot așa, dar paguba din prima oră e la limită. Gopalakrishnan și Park, Marketing Science Institute, 2021, text de lucru, citit: 14.506 clienți care lăsaseră coșul de 4 până la 28 de zile. Cu o simplă amintire au cumpărat 1,21%, fără mesaj 1,41%, deci nimic sigur; cu o reducere 1,89%, cu una mai bună 3,09%. În cele două săptămâni de după, toți au cumpărat la fel de des. Anderson și Simester, Marketing Science, 2004, 23:4–20 (am citit rezumatul): trei teste mari pe teren, la un catalog cu produse de folosință îndelungată. Reducerile mai mari au crescut cumpărăturile de mai târziu ale clienților noi și le-au scăzut pe ale celor vechi.",
    signature: "„Îl las în coș. Sigur îmi trimit un cod.”",
    recognize:
      "Uită-te la cât timp pleacă mesajul tău automat despre coș: în prima oră pare prea devreme. Apoi la cine se întoarce exact când vine codul. Dacă sunt mereu aceiași oameni, au învățat regula.",
    design:
      "Trimite amintirea a doua zi, pe e-mail sau SMS, celor care au acceptat să le scrii, întâi fără reducere: produsul, prețul, cât costă livrarea, cum e returul. Codul păstrează-l pentru cine n-a mai cumpărat de la tine. Fă înainte socoteala: dacă o reducere de 13% dublează vânzarea, ziua aceea iese pe plus doar când îți rămân peste 26 de lei din 100. În reclama arătată celor care au văzut produsul încearcă la fel; acolo n-am găsit un test. Proba, gândită de noi: împarte coșurile la întâmplare, fără mesaj, cu amintire sau cu reducere, și compară banii rămași după două luni.",
    refuse:
      "Nu scrie „doar azi, doar pentru tine” la un cod pe care îl primește oricine, oricând. Termenul fals e pe lista neagră: Legea 363/2007, anexa 1, practici înșelătoare, punctul 7.",
    limits:
      "Testul uriaș e pe o platformă unde omul cumpără de la mii de vânzători; la un magazin mic nu știm cât se schimbă obiceiurile. Cifrele lunii de după vin dintr-o variantă mai veche a lucrării. Simpla amintire a ajutat la o singură echipă de cercetători, la două magazine; în alte două teste n-a adus nimic sigur (vezi și legea despre retur). Catalogul e de dinainte de 2004. N-am găsit un test din România.",
    tags: ["alibaba", "simester", "cupon", "retargeting"],
    related: ["retur-usor", "pret-taiat", "cel-mult-cateva-reduceri", "termen-limita"],
    protocols: [
      {
        cite: "Zhang et al., Management Science, 2020",
        n: "peste 100 de milioane de clienți și 11.000 de magazine de pe Alibaba",
        result:
          "Reducerea pentru produsele din coș le-a dublat vânzarea în ziua ofertei. În luna următoare, oamenii au cumpărat mai des și au plătit puțin mai puțin pe produs.",
        status: "ține",
      },
      {
        cite: "Li, Luo, Lu & Moriguchi, J. Marketing, 2021",
        n: "64.462 de clienți ai unui magazin japonez și ai unuia chinez",
        result:
          "Amintirea fără reducere, trimisă pe e-mail după o zi, a adus cumpărători: 8,3% față de 6,0% fără mesaj. Trimisă după o oră, a pierdut: 13,4% față de 16,7%.",
        status: "mic",
      },
      {
        cite: "Anderson & Simester, Marketing Science, 2004",
        n: "trei teste mari pe teren, la un catalog; numărul de clienți nu e în rezumat",
        result:
          "Reducerile mai mari au crescut cumpărăturile de mai târziu ale clienților noi și le-au scăzut pe ale celor vechi.",
        status: "ține",
      },
    ],
  },
];
