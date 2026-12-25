import type { Entry } from "@/lib/nous/types";

export const part4: Entry[] = [
  {
    id: "arhitectura-alegerii",
    domain: "strategie",
    node: "pfc",
    title: "Arhitectura alegerii",
    kicker: "Thaler și Sunstein · ghionturi (nudge)",
    summary:
      "Nicio prezentare nu e cu totul neutră. Ordinea, varianta pusă din start și numărul de pași pot schimba ce aleg oamenii, fără să le interzică nimic. Cine face formularul face, în parte, și rezultatul. Varianta pusă din start poate muta mulți oameni. Celelalte schimbări de felul ăsta, ca un mesaj mai simplu sau o reamintire, mută puțini: în 126 de teste mari, în medie 1,4 din 100.",
    mechanism:
      "Varianta pusă din start câștigă, probabil, fiindcă pare o recomandare și fiindcă omul o simte deja a lui. În sinteza din 2019, efortul de a o schimba nu a explicat diferențele dintre studii. Un ghiont curat nu interzice și nu minte.",
    substrate:
      "Nu e o scanare a creierului. S-a măsurat ce au lăsat sau au bifat oamenii într-un test pe internet și câți donatori de organe aveau registrele din mai multe țări.",
    evidence:
      "Johnson și Goldstein, Science, 2003, 161 de oameni întrebați pe internet dacă ar dona organe: 42% au fost de acord când trebuiau să se înscrie (opt-in), 82% când erau înscriși din start (opt-out), 79% când nu era pus nimic din start. Între țări, cele două feluri nu se suprapun, le despart aproape 60 de puncte: Danemarca are 4,25%, Austria 99,98%. Țările nu sunt un experiment. Jachimowicz și colegii, Behavioural Public Policy, 2019, 58 de studii, 73.675 de oameni: varianta pusă din start e aleasă mai des, d = 0,68, interval 0,53–0,83, cam 27 de puncte la alegerile cu da sau nu. Zece studii nu au găsit nimic sigur, iar două au găsit invers. Despre ghionturi în general, cifra depinde de cine numără. Mertens și colegii, PNAS, 2022, cu corectura din același an: 447 de rezultate din 212 publicații, d = 0,43. Maier și colegii, PNAS, 2022, au ținut cont de studiile rămase nepublicate: rămâne 0,04, cu interval de la 0,00 la 0,14. La schimbările de structură, unde intră și varianta pusă din start, rămâne 0,12, de la 0,00 la 0,43, adică nehotărât. DellaVigna și Linos, Econometrica, 2022 (am citit rezumatul și, pe secțiuni, o variantă de lucru): au lăsat deoparte variantele puse din start și au numărat restul, mai ales scrisori și mesaje. În reviste, un ghiont aducea 8,7 puncte; în 126 de teste cu 23 de milioane de oameni, făcute de două echipe care lucrează cu instituții publice din SUA, 1,4 puncte.",
    signature: "Oamenii spun că au ales, iar alegerea coincide cu căsuța deja bifată.",
    recognize: "Caută ce se întâmplă dacă nu faci nimic. Acolo stă alegerea făcută în locul tău.",
    design:
      "Pune din start varianta pe care cei mai mulți ar alege-o după ce li se explică, dar numai unde nu costă bani și nu cere un acord: ordinea din listă, mărimea recomandată. Lasă ieșirea ușoară și spune că ai pus ceva din start. Dacă ghiontul nu mai merge când îl spui, era o manipulare.",
    refuse:
      "Nu ascunde costuri în varianta pusă din start și nu îngreuna ieșirea: atunci ghiontul devine capcană. O căsuță bifată dinainte nu ține loc de acord, nici la o plată în plus (OUG 34/2014, articolul 22), nici la datele omului (GDPR).",
    limits:
      "Varianta pusă din start nu face bun un lucru prost, doar face să fie ales mai des. Efectul diferă mult de la un loc la altul, deci încearcă la tine. Despre ghionturi în general, media e contestată: în reviste pare serioasă, iar corectată pentru studiile nepublicate poate fi și zero. La bani și la date, căsuța rămâne goală.",
    tags: [
      "nudge",
      "thaler",
      "implicit",
      "arhitectura",
      "alegere",
      "sunstein",
      "johnson",
      "goldstein",
    ],
    related: [
      "frictiune",
      "incadrare",
      "control-executiv",
      "pachetul-mediu",
      "protocol-optiuni",
      "blestemul-castigatorului",
    ],
    protocols: [
      {
        cite: "Johnson & Goldstein, Science, 2003",
        n: "161 de respondenți online",
        result:
          "Opt-in 42%, opt-out 82%, neutru 79%. Între țări, consimțământul explicit stă jos și cel prezumat sus, fără suprapunere, aproape 60 de puncte: Danemarca 4,25%, Austria 99,98%. Comparația între țări nu e un experiment.",
        status: "ține",
      },
      {
        cite: "Jachimowicz, Duncan, Weber & Johnson, Behavioural Public Policy, 2019",
        n: "58 de studii, 73.675 de oameni",
        result:
          "Meta-analiză. Varianta pusă din start e aleasă mai des: d = 0,68, interval 0,53–0,83, cam 27 de puncte la alegerile cu da sau nu. Merge mai bine la cumpărături și, poate, mai slab la mediu. Efectul diferă mult: zece studii nu au găsit nimic sigur, iar două au găsit invers.",
        status: "ține",
      },
      {
        cite: "DellaVigna & Linos, Econometrica, 2022",
        n: "126 de teste cu 23 de milioane de oameni, făcute pentru instituții publice din SUA",
        result:
          "Fără variantele puse din start, un ghiont a adus în medie 1,4 puncte. În reviste, media era 8,7. Cam 70% din diferență vine din faptul că se publică mai ales reușitele, adesea din teste mici.",
        status: "mic",
      },
      {
        cite: "Maier et al., PNAS, 2022",
        n: "447 de rezultate din 212 publicații, socotite din nou",
        result:
          "Fără corectură, d = 0,43. Ținând cont de studiile nepublicate, 0,04, interval 0,00–0,14. La schimbările de structură, unde intră și varianta pusă din start, 0,12, de la 0,00 la 0,43: nehotărât.",
        status: "contestat",
      },
    ],
  },
  {
    id: "angajament-prealabil",
    domain: "strategie",
    node: "pfc",
    title: "Angajamentul prealabil",
    kicker: "Ulise și catargul",
    summary:
      "La rece știi ce vei vrea la cald și că nu vei putea. Angajamentul mută decizia în momentul rece și îngreunează calea celui care vei fi, de comun acord cu el.",
    mechanism:
      "Recompensa apropiată cântărește prea mult față de cea de mai târziu. În loc să speri că viitorul tău eu va fi înțelept, îi schimbi acum costurile: o sumă pusă în joc, o opțiune închisă, o mărire promisă dinainte.",
    substrate:
      "Planul e prefrontal. Tentația e striată. Un angajament bun nu cere striatului să fie virtuos. Îi ia indiciul din mână înainte.",
    // Ariely și Wertenbroch, 2002, despre termene impuse, nu se adaugă aici ca sursă: refacerea din 2026 nu l-a regăsit.
    evidence:
      "Thaler și Benartzi, 2004, prima firmă: 315 eligibili. 162 din 207 cărora li s-a oferit planul au intrat. Rata a urcat de la 3,5% la 13,6% în patru măriri. 80% au rămas. Nu e un experiment randomizat. Alt grup a încercat în 2006, cu oferta dată la întâmplare: 710 clienți ai unei bănci din Filipine puteau deschide un cont blocat până la termen. 28,4% l-au deschis, iar după 12 luni economiile grupului cu ofertă crescuseră cu 81 de puncte procentuale mai mult decât ale celorlalți. În 2020, un alt test din Filipine, pe 913 oameni, a găsit și el, în medie, economii mult mai mari.",
    signature: "Mulțumești azi pentru o constrângere pe care mâine o vei detesta o oră.",
    recognize:
      "Dacă planul depinde de voi fi puternic vineri seara, e o speranță despre un străin.",
    design:
      "Angajamentul să fie ales de om, cu cost pe măsura scopului lui și cu o ieșire pentru urgențe reale.",
    refuse:
      "Nu lega pe cineva de un angajament neînțeles la rece și nu folosi rușinea ca frânghie. Ulise a cerut singur să fie legat.",
    limits:
      "Angajamentele prea dure sunt tăiate. O frânghie ocolită nu a fost un angajament. Nici semnătura nu ajunge singură: în testul din 2020, 55% dintre cei care au semnat nu s-au ținut de plan și au pierdut bani. La contul blocat, cei mai mulți nu l-au deschis, iar după 32 de luni câștigul la economii nu mai era sigur. La planul de economisit oamenii s-au înscris singuri, deci o parte din creștere poate ține de ei. Pe termenele puse dinainte nu te baza: refăcut de altă echipă, experimentul cunoscut cu termene n-a mai ieșit, iar schimbarea termenelor aproape n-a contat (Hyndman și Bisin, Psychological Science, 2026; am citit rezumatul).",
    tags: ["angajament", "precommitment", "ulise", "amanare", "benartzi"],
    related: ["intentii-implementare", "obicei", "aversiune-pierdere"],
  },
  {
    id: "frictiune",
    domain: "strategie",
    node: "str",
    title: "Fricțiunea",
    kicker: "Pașii dintre chef și faptă",
    summary:
      "Oamenii fac mai ușor ce cere puțin efort. Un pas scos sau adăugat poate schimba ce fac, fără niciun argument nou.",
    mechanism:
      "Probabil cheful trece repede: dacă drumul e lung, se stinge pe drum. Un pas în plus e și o ocazie de amânare. Pasul nu convinge pe nimeni, doar alege cine ajunge la capăt.",
    substrate:
      "Nu e o scanare a creierului. S-au măsurat fapte: abonamente oprite, cumpărături, plecări din magazin și căsuțe lăsate bifate.",
    evidence:
      "Einav, Klopack și Mahoney, American Economic Review, 2025: când cardul se schimbă, plata trebuie de obicei confirmată din nou, iar atunci pleacă, pe lună, de patru ori mai mulți abonați decât în rest. Unal și Park, Management Science, 2023 (am citit rezumatul și comunicatul universității): 977 de clienți care au trecut singuri la cumpărarea dintr-o apăsare au cheltuit în medie cu 28,5% mai mult; nu au fost trași la sorți. Huang și colegii, Information Systems Research, 2021, 75.914 vizitatori: o cerere de cont la intrare a gonit pe loc 12,75% dintre ei, față de circa 0,5% fără ea. Au cumpărat la fel de mulți, iar în 47 de zile ceva mai mulți. Oamenii își știu uitarea: Miller, Sahni și Strulov-Shlain, manuscris din ianuarie 2026, 1,4 milioane de cititori ai unui ziar european. Unii au văzut o probă care se reînnoia singură, alții una care se oprea singură. Cât a ținut proba, la prima s-au abonat cu 35% mai puțini oameni. Cu tot cu cele 20 de luni de după, cu 23% mai puțini; numai în acele 20 de luni, cu 7% mai puțini. La început a adus totuși mai mulți bani, dar din luna 16 diferența n-a mai fost sigură.",
    signature:
      "Aceiași oameni, aceleași păreri, fapte diferite în două locuri care diferă doar prin numărul de pași.",
    recognize:
      "Numără pașii. Dacă ce vrei e la doisprezece pași și ce regreți e la unul, nu te baza pe voință.",
    design:
      "Scoate pașii care nu folosesc omului: la comandă, la retur, la anulare. Pune un pas în plus unde omul regretă des. La abonament, lasă proba să se oprească singură sau anunță plata dinainte.",
    refuse:
      "Nu pune piedici la renunțare, la refuz sau la ajutor ca să-ți crească cifrele. La retragerea online dintr-o comandă, legea cere doi pași: declarația și „confirmați retragerea” (OUG 34/2014, articolul 11¹). Orice pas peste ei e o piedică.",
    limits:
      "Nu orice pas în plus pierde cumpărători: unii dintre cei care pleacă la el nu ar fi cumpărat oricum. Un drum scurt nu te face să vrei un lucru pe care nu îl vrei. Cifrele vin de la câteva firme din alte țări, la tine pot ieși altfel.",
    tags: ["frictiune", "efort", "design", "impuls"],
    related: [
      "obicei",
      "wanting-liking",
      "arhitectura-alegerii",
      "latenta-paginii",
      "taie-randuri",
      "fara-bancnote",
    ],
  },
  {
    id: "norme-dovada",
    domain: "strategie",
    node: "str",
    title: "Norme și dovadă socială",
    kicker: "Cialdini · ce se face, nu ce ar trebui",
    summary:
      "Oamenii se uită la ceilalți ca să afle ce e adevărat și ce e acceptat. Dar dacă le spui doar „majoritatea fac așa”, se schimbă puțin sau deloc: așa arată cea mai mare sinteză, pe 89 de teste. Ajută mai sigur o listă adevărată care îi ușurează alegerea, cum sunt cele mai cerute cinci feluri dintr-un meniu.",
    mechanism:
      "Când nu știm ce să alegem, ce fac alții e, probabil, un semn la îndemână. Un mesaj care spune că mulți fac răul îl poate face să pară normal: într-un parc american a mers mai prost decât „te rog, nu lua”. Că oamenii „ca mine” cântăresc mai mult decât cei de departe nu s-a repetat curat.",
    substrate:
      "Nu e o scanare a creierului. S-au măsurat fapte: ce au comandat oamenii, ce prosoape au refolosit, ce bucăți de lemn au luat și ce melodii au descărcat. La sănătate și la donații s-au adunat și răspunsuri la chestionare.",
    evidence:
      "Papakonstantinou și colab., Nature Human Behaviour, 2025, citit pe secțiuni: 89 de teste cu tragere la sorți, 85.759 de oameni. Mesajul „ceilalți fac așa” a mișcat puțin obiceiurile de sănătate, d = 0,14 [0,09; 0,19], iar după corecția pentru studiile nepublicate, aproape deloc: 0,01. Chapman și colab., Personality and Social Psychology Bulletin, 2025 (am citit rezumatul): la donații, 113 eșantioane, legătura e r = 0,18, dar numai în studiile publicate și neanunțate dinainte. Unde lista ajută la ales, rezultatul e mai bun. Cai, Chen și Fang, American Economic Review, 2009 (am citit rezumatul și fișa datelor): într-un lanț de restaurante din Beijing, lista adevărată a celor mai cerute cinci feluri le-a crescut comenzile cu 13–20%. Goldstein, Cialdini și Griskevicius, 2008: când au citit că majoritatea oaspeților refolosesc prosopul, au făcut-o 44,1%, față de 35,1% la apelul pentru mediu, pe 433 de ocazii. În două hoteluri din Germania, cu 724 și 204 ocazii, mesajul despre ceilalți n-a mers mai bine decât cel obișnuit (Bohner și Schlüter, PLOS ONE, 2014). Puse la un loc, șapte experimente cu prosoape dau circa 6 puncte în plus, nu 9, cu interval de la 2,5 la 9,5 (van der Linden și Chryst, 2017), iar altă echipă contestă felul în care au fost adunate și nu vede nimic sigur (Carlsson și colegii, 2017). Cialdini și colegii, Social Influence, 2006: 2.655 de vizitatori într-un parc american, 1.140 de bucăți de lemn marcate. S-au furat 7,92% la mesajul „mulți au luat lemn” și 1,67% la „te rog, nu lua”. La mesajul că cei mai mulți au lăsat lemnul s-au furat 5,00%, dar diferența față de 7,92 nu e sigură, p = 0,166. Popularitatea falsă strică întregul: când un clasament de melodii a fost răsturnat pe ascuns, multe piese slabe au urcat, dar în total s-au descărcat 2.197 și 2.160, față de 2.898 cu clasamentul adevărat (Salganik și Watts, Social Psychology Quarterly, 2008).",
    signature:
      "Omul alege altceva după ce vede ce au ales ceilalți, fără să poată spune alt motiv.",
    recognize:
      "Dacă un mesaj spune că un rău e peste tot, întreabă-te dacă nu tocmai l-a făcut să pară normal.",
    design:
      "„Toți fac asta” singur abia mișcă. Arată ce fac ceilalți când îl ajută pe om să aleagă: cele mai cerute cinci produse din comenzile de săptămâna trecută, ce au luat cei cu nevoia lui, nota cu numărul de recenzii. În reclame, spune cifra, nu „numărul 1”: TikTok nu acceptă termeni absoluți. Dacă mulți fac răul, nu spune cât de mulți sunt, spune ce rogi.",
    refuse:
      "Nu inventa o majoritate, un clasament sau recenzii: recenziile false sunt pe lista neagră din Legea 363/2007 (anexa 1, practici înșelătoare, punctul 27). Arată toate recenziile, nu doar pe cele bune, și spune dacă și cum le verifici (articolul 7 din aceeași lege).",
    limits:
      "La lucruri deja cunoscute, mulțimea pare să cântărească mai puțin: la filme știute, un loc umflat în clasament s-a corectat repede (Godinho de Matos și colegii, Management Science, 2016; am citit rezumatul). Creșterea de la restaurante vine dintr-un singur lanț. Nu miști așa un om care se simte străin de grupul pe care i-l arăți.",
    tags: ["norma", "cialdini", "dovada sociala", "descriptiv"],
    related: [
      "conformitate",
      "ignoranta-pluralista",
      "contagiune-complexa",
      "cele-mai-cerute",
      "primul-like",
    ],
  },
  {
    id: "autoritate",
    domain: "strategie",
    node: "pfc",
    title: "Îl credem mai ușor pe cel care pare priceput",
    kicker: "Uniforma nu e un argument",
    summary:
      "Un om care pare că se pricepe ne convinge, de obicei, mai ușor. De multe ori e bine așa: nu poți reface singur toată medicina. Devine periculos când doar pare sau când vorbește despre altceva decât știe.",
    mechanism:
      "Probabil e o scurtătură: când lucrul nu ne privește direct, ne luăm mai mult după cine vorbește decât după ce spune. Titlul sau halatul se văd înaintea argumentului și îl pot înlocui, chiar și pe o temă la care omul nu e expert.",
    substrate:
      "Nu e o scanare a creierului. La Milgram s-a numărat câți oameni au dus până la capăt niște șocuri pe care le credeau adevărate. La reclame s-au strâns păreri despre mesaj și despre produs.",
    evidence:
      "La convingere, o trecere în revistă a cinci decenii de studii spune că o sursă credibilă convinge de obicei mai bine, dar nu în orice condiții (Pornpitakpan, Journal of Applied Social Psychology, 2004; am citit rezumatul). Pe 145 de studenți, când lucrul nu îi privea direct, a contat mai ales expertul, nu argumentul (Petty, Cacioppo și Goldman, JPSP, 1981). La ascultare, Haslam, Loughnan și Perry, PLOS ONE, 2014, au strâns 21 de variante ale experimentului Milgram, 740 de oameni: 43,6% au ascultat până la capăt. Prestigiul locului nu a schimbat asta, iar autorii cred că rolul lui, și al titlului, a fost poate supraestimat. Faima nu e pricepere: Knoll și Matthes, Journal of the Academy of Marketing Science, 2017, pe 46 de studii și 10.357 de oameni, nu găsesc un efect mediu al vedetelor, d = 0,04, interval de la −0,09 la 0,17. La părerea despre produs, vedeta a ieșit mai slab decât un sigiliu de calitate sau un premiu, d = −0,44, interval de la −0,81 la −0,07. Între vedetă și expert nu s-a văzut o diferență sigură. Pe fapte, nu pe păreri: Hamer și colab., Personality and Social Psychology Bulletin, 2026 (am citit rezumatul), 40 de rezultate, 7.995 de oameni: o sursă de încredere schimbă puțin ce fac oamenii, d = 0,14 [0,04; 0,23], mai ales un cadru medical, față în față, pentru un gest făcut o singură dată și pe loc.",
    signature: "„A zis un profesor”, și nimeni nu mai întreabă dacă vorbește în meseria lui.",
    recognize:
      "Pune trei întrebări: se pricepe la asta, câștigă ceva din asta, pot verifica și fără el?",
    design:
      "Dacă te pricepi, arată un lucru pe care omul îl poate verifica și spune până unde știi. Un sigiliu sau un premiu adevărat a ajutat mai mult decât o vedetă. Vedeta ajută mai mult când se potrivește cu produsul.",
    refuse:
      "Nu pune un actor în halat. Nu arăta sigilii sau aprobări pe care nu le ai: sunt pe lista neagră din Legea 363/2007 (anexa 1, practici înșelătoare, punctele 2 și 4). La alimente și suplimente, un efect asupra sănătății nu se susține cu recomandarea unui singur doctor, nici dacă e adevărată (Regulamentul 1924/2006, articolul 12).",
    limits:
      "Milgram a măsurat ascultarea în laborator, nu cât convinge un halat alb într-o reclamă. La vedete s-au măsurat păreri și intenții, nu cumpărături. Nici să respingi din prima orice expert nu înseamnă că ai verificat.",
    tags: ["autoritate", "expert", "milgram", "cialdini", "deferenta"],
    related: [
      "obedienta",
      "ruta-periferica",
      "inoculare",
      "gandire-grup",
      "faima-singura",
      "insigne-sigilii",
    ],
  },
  {
    id: "scarcitate",
    domain: "strategie",
    node: "amy",
    title: "Scarcitatea",
    kicker: "Ce se închide pare mai de preț",
    summary:
      "Ce e rar sau pe terminate pare mai de preț. În studii crește mai ales dorința spusă de a cumpăra. În magazin vinde ceva în plus, dar aduce și retururi.",
    mechanism:
      "Probabil citim lipsa ca pe un semn că lucrul e bun sau căutat, iar teama de a-l pierde ne grăbește. Pe grabă comparăm mai puțin. Limita de timp și limita de stoc nu s-au despărțit sigur în cele două sinteze mari.",
    substrate:
      "Nu e o scanare a creierului. S-au măsurat mai ales note date produsului și intenția de a cumpăra. Puține studii au numărat vânzări și retururi.",
    evidence:
      "Worchel, Lee și Adewole, 1975: 146 de studente, 12 scoase, 134 analizate. Pe scala unde 1 e plăcerea maximă, la participare mare, prăjiturile rare din cerere au avut media 2,25, cele din accident 3,27, cele neschimbate 4,08. La participare mică: 3,00, 3,75 și 4,40. Barton, Zlatevska și Oppewal, Journal of Retailing, 2022, 131 de studii: raritatea crește intenția de cumpărare, efect 0,31, interval 0,25–0,37. Din 416 rezultate, doar 24 măsoară ce au făcut oamenii cu adevărat. Calvo, Cui și Wagner, Manufacturing & Service Operations Management, 2023 (am citit rezumatul): într-un magazin online, stocul adevărat, arătat la ultimele cinci bucăți, a crescut vânzările pe oră cu 13,6% și rata de retur cu 17,0%. Bertrand și colegii, Quarterly Journal of Economics, 2010 (am citit varianta de lucru), 53.194 de oferte de credit trimise prin poștă în Africa de Sud: două săptămâni în plus de termen au adus cam trei puncte peste o medie de 8,5%, poate și pentru că unii deschid plicul târziu.",
    signature: "Te grăbești înainte să socotești. După cumpărare, lucrul pare iar obișnuit.",
    recognize:
      "Dacă urgența a apărut odată cu cronometrul, întreabă dacă peste o săptămână lucrul mai există.",
    design:
      "Spune termenul adevărat o singură dată, cu ce se întâmplă dacă omul așteaptă. Spune dacă limita e de timp sau de bucăți, cât ține și câte sunt; TikTok o cere la vânzările-fulger. Ai doar trei bucăți? Nu face o promoție mare pe ele. Spune motivul adevărat și când revine: „S-au cerut mai multe decât am primit. Mai vin pe 12, ți-o păstrăm.” Încearcă și un mesaj care ajută la ales, cum e „verifică mărimea”: după retururi, mesajele de felul ăsta au vândut cât presiunea (Ghose și colegii, Journal of Marketing Research, 2024; am citit rezumatul).",
    refuse:
      "Nu inventa stocuri, nu reseta cronometre, nu simula cozi. Termenul-limită mincinos e pe lista neagră din Legea 363/2007 (anexa 1, practici înșelătoare, punctul 7).",
    limits:
      "Graba vinde ceva în plus, dar aduce și retururi: numără câștigul după ele. Când bucățile sunt mult mai puține decât se așteaptă omul la o promoție, i se pare că magazinul nu e sincer și cumpără mai rar (Jin, Xie și Zhang, Journal of Retailing, 2026; am citit rezumatul). Online, oferta cu termen nu a bătut constant aceeași ofertă fără termen (Hmurovic și colegii, Journal of Marketing Research, 2023; am citit rezumatul). Cele mai multe studii măsoară ce spun oamenii că ar cumpăra. Unele lucruri chiar sunt rare: nu orice termen e o păcăleală.",
    tags: ["scarcitate", "scaritate", "reactanta", "urgenta", "cialdini", "pierdere", "worchel"],
    related: [
      "aversiune-pierdere",
      "wanting-liking",
      "inoculare",
      "termen-limita",
      "pus-deoparte",
      "graba-parelnica",
    ],
  },
  {
    id: "consistenta",
    domain: "strategie",
    node: "acc",
    title: "Consistența",
    kicker: "Un da mic pregătește un da mare",
    summary:
      "Oamenii vor să pară consecvenți cu ce au spus deja. Un acord mic, liber și măcar simbolic public mută autopercepția. Cererea mare vine după, când refuzul ar însemna să te contrazici.",
    mechanism:
      "Piciorul în ușă, din disonanță. Primul da schimbă sunt genul de om care, doar dacă a fost voluntar. Dacă a fost cumpărat sau forțat, autopercepția nu se mută: am făcut-o pentru bani.",
    substrate:
      "Conflictul dintre un nou refuz și un vechi da se simte în cingulat. Rezolvarea ieftină e al doilea da. Sinele narativ ține continuitatea.",
    evidence:
      "Freedman și Fraser, 1966: o petiție mică crește acceptarea unui panou mare în grădină. Efectul slăbește când tehnica e vizibilă sau când a doua cerere sare în alt domeniu.",
    signature:
      "Un șir de da-uri din ce în ce mai scumpe, fiecare justificat prin cel dinainte, fără o decizie proaspătă.",
    recognize: "Înainte de al doilea angajament: dacă aș auzi cererea asta prima, aș spune da?",
    design:
      "Angajamentele publice mici sunt legitime când sunt chiar scopul, alese liber, și pasul următor e același scop.",
    refuse: "Nu cere un da inofensiv ca să deschizi o identitate pe care apoi o taxezi.",
    limits:
      "Oamenii pot spune am fost de acord cu atunci, nu cu asta. Capcana începe când refuzul e făcut rușinos.",
    tags: ["consistenta", "cialdini", "angajament", "disonanta", "foot in the door"],
    related: ["disonanta", "angajament-prealabil", "sine-narativ"],
  },
  {
    id: "transport-narativ",
    domain: "strategie",
    node: "dmn",
    title: "Transportul narativ",
    kicker: "Prins într-o poveste, verifici mai puțin",
    summary:
      "Când o poveste te prinde, cauți mai puține contraargumente, iar părerile tale se apropie de ale personajului. Nu te-a convins punct cu punct: ai stat o vreme în lumea lui. Nu bate însă mereu o cifră.",
    mechanism:
      "Green și Brock spun că atenția, imaginile și emoția se adună pe poveste, iar pentru îndoieli rămâne mai puțin loc. Un caz viu arată, probabil, cum se leagă lucrurile, pe când o cifră arată doar cât de des se întâmplă.",
    substrate:
      "Nu e o scanare a creierului. S-au măsurat răspunsuri la chestionare: cât de prins a fost omul și ce crede după. Într-un studiu s-a numărat și câți și-au lăsat adresa de e-mail.",
    evidence:
      "Green și Brock, JPSP, 2000. Experimentul 1, 97 de studenți: transportul mare a urcat estimarea violenței la 11,35, față de 10,26. Eticheta de ficțiune nu a stins efectul. Experimentele următoare au avut 69, 274 și 258 de oameni. van Laer, de Ruyter, Visconti și Wetzels, Journal of Consumer Research, 2014: meta-analiză pe 132 de mărimi de efect din 76 de articole. Transportul s-a legat de răspunsuri afective, ρ = 0,57, de gânduri narative, ρ = 0,20, de credințe, ρ = 0,26, de atitudini, ρ = 0,44, și de intenții, ρ = 0,31. Gândurile critice au scăzut, ρ = −0,20. Freling și colegii, Organizational Behavior and Human Decision Processes, 2020, 61 de articole (am citit rezumatul): cazul povestit câștigă la teme grave, de sănătate sau personale; la celelalte câștigă cifra. Rahmani și colab., Behavioural Public Policy, 2025: 77 de experimente cu filme, seriale și povești la radio, 377 de rezultate. Schimbă păreri și fapte, 0,236 [0,139; 0,332], și după săptămâni. Față de aceeași informație spusă direct, povestea n-a ieșit sigur mai bună.",
    signature:
      "Omul repetă morala, dar nu poate repeta argumentul. Își amintește chipul, nu cifra.",
    recognize:
      "După o poveste care te-a mișcat, întreabă: ce cifră lipsește, cine nu apare în ea, ce aș crede dacă ar spune-o tabăra cealaltă?",
    design:
      "Spune că e o poveste, nu un studiu, și pune cifra lângă ea. Dacă ai un fapt tare, spune-l și simplu, pe lângă poveste.",
    refuse:
      "Nu construi un personaj ca să lipești o vină pe un grup întreg. Nu ascunde un produs slab într-o poveste frumoasă.",
    limits:
      "Povestea nu bate mereu cifra: câștigă la teme grave sau personale, iar un fapt tare poate convinge mai puțin îmbrăcat în poveste decât spus simplu. Avantajul ei pare să fie că omul stă s-o vadă. S-au măsurat mai ales păreri și intenții, nu vânzări. Nu orice emoție e manipulare: linia se trece când povestea ține loc de dovadă.",
    tags: [
      "narativ",
      "transport",
      "poveste",
      "personaj",
      "propaganda",
      "green",
      "brock",
      "vanlaer",
    ],
    related: [
      "sine-narativ",
      "disponibilitate",
      "inoculare",
      "urechea-si-argumentul",
      "canvass-adanc",
      "povestea-continua",
    ],
    protocols: [
      {
        cite: "Green & Brock, JPSP, 2000",
        n: "97 de studenți în experimentul 1; apoi 69, 274 și 258",
        result:
          "Cine a fost mai prins de poveste a văzut violența mai probabilă: 11,35 față de 10,26. Eticheta „ficțiune” nu a stins efectul. În experimentul 2, cei prinși au găsit mai puține note false în poveste.",
        status: "ține",
      },
      {
        cite: "van Laer, de Ruyter, Visconti & Wetzels, JCR, 2014",
        n: "132 de mărimi de efect din 76 de articole",
        result:
          "Transportul s-a legat de afect, ρ = 0,57, de atitudini, ρ = 0,44, și de intenții, ρ = 0,31. Gândurile critice: ρ = −0,20. Intrarea în poveste s-a legat de un personaj ușor de recunoscut, ρ = 0,20, de un fir ușor de închipuit, ρ = 0,29, și de cât de adevărată pare, ρ = 0,27.",
        status: "ține",
      },
      {
        cite: "Krause & Rucker, Personality and Social Psychology Bulletin, 2020",
        n: "397 de oameni în primul experiment; trei experimente în total",
        result:
          "Un telefon cu fapte tari a primit 7,5 din 9 când faptele erau în listă și 6,82 când erau în poveste. Cu fapte slabe, povestea a ajutat. Într-un alt experiment, tot cu fapte tari, 34,3% și-au lăsat adresa de e-mail după listă și 17,6% după poveste. Cifrele sunt din prezentarea școlii autorilor; din articol am citit rezumatul.",
        status: "mic",
      },
    ],
  },
];
