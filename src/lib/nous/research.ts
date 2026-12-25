import type { Protocol } from "@/lib/nous/types";

/**
 * One protocol per filter entry that did not already carry a counted study.
 * Numbers here are the ones already in the dossier or checked against the paper.
 * Where the literature has no single honest N, the protocol says so.
 */
export const researchById: Record<string, Protocol[]> = {
  "deturnare-amigdala": [
    {
      cite: "Brady et al., PNAS, 2017",
      n: "563.312",
      result:
        "Media pe trei teme: IRR 1,20, circa 20% în plus la retweet. Pe arme, studiul 1: IRR 1,19, circa 19%. Mai ales în interiorul taberei. Nu e un comutator care stinge prefrontalul.",
      status: "ține",
    },
  ],
  salienta: [
    {
      cite: "Cazul S.M. și meta-analizele de saliență",
      n: "un caz foarte studiat, nu o populație",
      result:
        "Leziunea de amigdală reduce recunoașterea fricii în fețe și condiționarea aversivă. Aceeași structură răspunde și la saliență pozitivă. Frica nu e singurul ei obiect.",
      status: "mic",
    },
  ],
  "recompensa-variabila": [
    {
      cite: "Ferster & Skinner, Schedules of Reinforcement, 1957",
      n: "nu e un experiment cu N citit aici. programe de laborator, porumbei și șobolani",
      result:
        "Raportul variabil rezistă la extincție mai bine decât recompensa de fiecare dată. Cât din timpul pe telefon e pur acest program nu e măsurat ca un singur procent.",
      status: "ține",
    },
  ],
  "wanting-liking": [
    {
      cite: "Berridge & Robinson, wanting fără liking",
      n: "nu e un experiment cu N citit aici. modele animale; la om, craving și plăcere se despart clinic",
      result:
        "Dopamina crește apăsarea, nu reacția facială de plăcere. Dorința poate urca în timp ce plăcerea scade.",
      status: "ține",
    },
  ],
  "conditionare-operanta": [
    {
      cite: "Ferster & Skinner, 1957",
      n: "programe, nu un eșantion de oameni pe telefon",
      result:
        "Recompensa variabilă crește verificarea în laborator. Pe teren, informația reală și programul se amestecă. Nu există procentul cinstit unic.",
      status: "ține",
    },
  ],
  consistenta: [
    {
      cite: "Freedman & Fraser, JPSP, 1966, exp. 2",
      n: "aceeași temă și aceeași sarcină N=25; control cu o singură cerere N=24",
      result:
        "76% au acceptat panoul mare după semnul mic de condus prudent, față de 16,7% întrebați doar de panou. E acordul, nu panoul montat. Grupul e mic, iar studiile de după au găsit diferențe mult mai mici.",
      status: "mic",
    },
  ],
  "angajament-prealabil": [
    {
      cite: "Thaler & Benartzi, Journal of Political Economy, 2004",
      n: "315 de angajați eligibili la prima firmă; 207 oferiți planul, 162 au intrat",
      result:
        "79 din 286 au luat sfatul consultantului pe loc. 162 din 207 au intrat în plan. 80% au rămas până la a patra mărire. Rata a urcat de la 3,5% la 13,6%. Rămân doar cei încă angajați: 315, apoi 229. Nu e randomizat.",
      status: "ține",
    },
  ],
  disonanta: [
    {
      cite: "Festinger & Carlsmith, J. Abnorm. Soc. Psychol., 1959",
      n: "20 de oameni în fiecare condiție, pe o scală de la −5 la +5",
      result:
        "Sarcina a fost notată −0,45 fără minciună, +1,35 după un dolar și −0,05 după 20 de dolari. Plata mare a justificat vorba. Plata mică a mutat părerea.",
      status: "ține",
    },
    {
      cite: "Brehm, J. Abnorm. Soc. Psychol., 1956",
      n: "225 de studente înscrise; în tabel, 27, 27, 33 și 30 la alegere, 30 cadou; 48 scoase",
      result:
        "După o alegere grea, fără informație nouă, obiectul respins a scăzut cu 0,66 pe scara corectată. La cadou, nota corectată nu s-a mișcat. Informația nouă nu a mărit reducerea.",
      status: "ține",
    },
  ],
  "norme-dovada": [
    {
      cite: "Goldstein, Cialdini & Griskevicius, J. Consumer Res., 2008",
      n: "exp. 1, N=433; exp. 2, N=1.595",
      result:
        "Când au citit că majoritatea oaspeților refolosesc prosopul: 44,1%, față de 35,1% la apelul pentru mediu. În al doilea experiment, mesajul despre camera aceasta: 49,3%, față de 42,8% la celelalte trei mesaje despre ce fac alții. Repetările din alte hoteluri nu au ieșit clar.",
      status: "contestat",
    },
    {
      cite: "Cai, Chen & Fang, American Economic Review, 2009",
      n: "13.302 note de plată din două săptămâni, nouă localuri din Beijing",
      result:
        "Test cu tragere la sorți pe mese. În cinci localuri, lista celor mai cerute cinci feluri, făcută după comenzile din săptămâna dinainte, le-a crescut comenzile cu 13–20%. În celelalte patru, cinci feluri arătate doar ca exemple din meniu nu s-au cerut sigur mai mult. Am citit rezumatul și fișa datelor.",
      status: "ține",
    },
    {
      cite: "Cialdini et al., Social Influence, 2006",
      n: "2.655 de vizitatori; analiza furtului pe 1.140 de bucăți marcate",
      result:
        "La mesajul „mulți au luat lemn” s-au furat 7,92% din bucățile marcate, la „te rog, nu lua”, 1,67%. La mesajul că cei mai mulți au lăsat lemnul, 5,00%, dar diferența față de 7,92 nu e sigură, p = 0,166. La „te rog, lasă lemnul”, articolul scrie o dată 5,33% și o dată 5,53%.",
      status: "ține",
    },
  ],
  "spirala-tacerii": [
    {
      cite: "Noelle-Neumann, spirala tăcerii",
      n: "sondaje pe disponibilitatea de a vorbi, nu un singur experiment",
      result:
        "Oamenii tac mai des când cred că sunt în minoritate și că abaterea se sancționează. Efectul e moderat și depinde de cât de moralizată e tema.",
      status: "mic",
    },
  ],
  conformitate: [
    {
      cite: "Asch, Groups, Leadership and Men, 1951",
      n: "50 în grup, 37 de controale; monografia din 1956, N=123",
      result:
        "68% din estimările critice au rămas corecte. Media: 3,84 greșeli din 12, față de 0,08 la control. Un sfert nu a cedat deloc. O treime a mers cu grupul la cel puțin jumătate din încercări.",
      status: "ține",
    },
  ],
  "ignoranta-pluralista": [
    {
      cite: "Prentice & Miller, JPSP, 1993, studiul 1",
      n: "N=132",
      result:
        "Confortul propriu cu băutul pe campus a fost în medie 5,33. Confortul atribuit studentului mediu, 7,04. Oamenii se credeau mai rezervați decât norma pe care o vedeau.",
      status: "ține",
    },
  ],
  autoritate: [
    {
      cite: "Milgram, J. Abnorm. Soc. Psychol., 1963",
      n: "40 în condiția devenită poster",
      result:
        "26 din 40, 65%, au mers la 450 V. Cifra e a unei camere cu un experimentator, nu a oricărui halat. Pe 21 de condiții, Haslam, Loughnan și Perry, 2014: 323 din 740, adică 43,6%.",
      status: "ține",
    },
    {
      cite: "Knoll & Matthes, J. Academy of Marketing Science, 2017",
      n: "46 de studii, 10.357 de oameni",
      result:
        "Vedetele nu au schimbat în medie răspunsul la reclamă: d = 0,04, interval de la −0,09 la 0,17. Față de nicio recomandare, părerea despre produs a urcat puțin, d = 0,24, iar intenția de cumpărare deloc, d = 0,01. Un sigiliu de calitate sau un premiu a ieșit mai bine, d = −0,44. Între vedetă și expert nu s-a văzut o diferență sigură.",
      status: "mic",
    },
  ],
  obedienta: [
    {
      cite: "Milgram, 1963; agregat Haslam, Loughnan & Perry, 2014",
      n: "40 în poster; 740 pe 21 de condiții",
      result:
        "65% până la 450 V în camera clasică. Nimeni nu s-a oprit înainte de 300 V. Cinci s-au oprit la 300. 43,6% pe toate condițiile publicate în agregatul lor. Paisprezece seniori de la Yale au prezis o medie de 1,2%. 65% nu este omul. Este o cameră.",
      status: "ține",
    },
  ],
  scarcitate: [
    {
      cite: "Worchel, Lee & Adewole, JPSP, 1975",
      n: "146 de studente recrutate, 134 analizate",
      result:
        "Pe scala de plăcere, 1 înseamnă foarte mult. La participare mare și raritate, mediile au fost 2,25 când scăderea venea din cerere, 3,27 din accident și 4,08 fără schimbare. Prețul estimat a fost 71,5, 60,9 și 45,8 cenți. Un cronometru resetat nu e același studiu.",
      status: "ține",
    },
    {
      cite: "Barton, Zlatevska & Oppewal, Journal of Retailing, 2022",
      n: "416 rezultate din 131 de studii; 193 despre intenția de cumpărare",
      result:
        "Raritatea crește intenția de cumpărare: efect 0,31, interval 0,25–0,37. Numai 24 din cele 416 rezultate sunt pe purtări reale. Producția limitată, 0,39, timpul limitat, 0,34, și cererea mare, 0,28, nu s-au despărțit sigur. Ladeira și colegii, 2023, pe 335 de rezultate, găsesc 0,28 în medie, dar pun cererea mare în față.",
      status: "ține",
    },
    {
      cite: "Calvo, Cui & Wagner, Manufacturing & Service Operations Management, 2023",
      n: "472.980 de clienți și 190.696 de produse, un magazin online, un an",
      result:
        "Magazinul arăta stocul doar la ultimele cinci bucăți. Vânzările pe oră au crescut cu 13,6%, rata de retur cu 17,0%, iar vânzările rămase după retururi cu 12,5%. Nu e un test cu tragere la sorți; am citit rezumatul. Într-un astfel de test, cu aproape 6.000 de clienți, mesajele de presiune au adus vânzări puțin mai mari și multe retururi (Ghose și colegii, 2024).",
      status: "ține",
    },
    {
      cite: "Jin, Xie & Zhang, Journal of Retailing, 2026",
      n: "nu e un experiment cu N citit aici. Patru experimente și un studiu pe teren; rezumatul nu spune câți oameni",
      result:
        "Când promoția avea mult mai puține bucăți decât se așteptau oamenii, magazinul li se părea mai puțin sincer și cumpărau mai rar. Au ajutat promisiunea că produsul revine și un motiv din afara magazinului. Am citit rezumatul.",
      status: "mic",
    },
  ],
  prospect: [
    {
      cite: "Tversky & Kahneman, Science, 1981",
      n: "152 de studenți în rama de câștig, 155 în rama de pierdere",
      result:
        "În rama de câștig, 72% au ales salvarea sigură a 200 din 600. În rama de pierdere, 78% au ales varianta riscantă echivalentă. Numerele sunt aceleași. Preferința se inversează.",
      status: "ține",
    },
  ],
  "identitate-sociala": [
    {
      cite: "Tajfel, Billig, Bundy & Flament, EJSP, 1971",
      n: "64 de băieți în experimentul 1; 48 în experimentul 2, 47 analizați",
      result:
        "În experimentul 1, 54 din 64 au favorizat propriul grup la alegerile dintre grupuri. În experimentul 2, 34 din 47 au avut majoritatea alegerilor în favoarea grupului propriu. Eticheta a fost trasă, fără istorie și fără câștig personal.",
      status: "ține",
    },
  ],
  "ratiune-identitara": [
    {
      cite: "Kahan, Peters, Dawson & Slovic, Behavioural Public Policy, 2017",
      n: "1.111 adulți în original; 3.154 în replicarea din 2021",
      result:
        "În 2017, cei mai numerici au fost mai exacți pe cremă și mai polarizați pe controlul armelor. Replicarea preregistrată pe 3.154 de oameni nu a găsit același tipar. Nu trata numeracy-ul ca pe o armă care apără mereu tabăra.",
      status: "contestat",
    },
  ],
  "fundamente-morale": [
    {
      cite: "Haidt, Koller & Dias, dumbfounding; Moral Foundations Questionnaire",
      n: "nu e un experiment cu N citit aici. demonstrații și chestionar, nu un efect cu un singur d",
      result:
        "Condamnare imediată, apoi incapacitate de a explica, pe scenarii inofensive dar dezgustătoare. Diferențele de grup pe chestionar s-au replicat parțial și au fost criticate structural.",
      status: "mic",
    },
  ],
  "gol-curiozitate": [
    {
      cite: "Kang et al., Psychological Science, 2009",
      n: "19 studenți scanați; experimentul 2: 16 studenți, 12 în analiza de memorie",
      result:
        "Curiozitatea la citirea întrebării a covariat cu caudatul stâng. În experimentul 2, 12 s-au întors la 11–16 zile. Eșantionul e mic. „Doare” nu a fost măsurat.",
      status: "mic",
    },
  ],
  zeigarnik: [
    {
      cite: "Zeigarnik, 1927; meta-analiză, Humanities and Social Sciences Communications, 2025",
      n: "32 de subiecți în primul experiment; 38 de publicații în meta-analiză",
      result:
        "În 1927, sarcinile întrerupte au fost reamintite de circa 1,9 ori mai bine. Meta-analiza pe 38 de publicații a găsit un raport de 0,99: neterminatul nu s-a ținut minte mai bine. Reluarea sarcinii întrerupte, efectul Ovsiankina, s-a ținut, circa 67%. Badge-ul nu e o lege de memorie.",
      status: "mort",
    },
  ],
  "adevar-iluzoriu": [
    {
      cite: "Hasher, Goldstein & Toppino, J. Verbal Learning, 1977",
      n: "40 de studenți analizați; 10 excluși pentru că au lipsit",
      result:
        "Pe o scală de la 1 la 7, enunțurile repetate au urcat de la 4,35 la 4,67 și 4,74 în trei ședințe. Cele nereluate au rămas pe loc, de la 4,25 la 4,16. Urcarea a apărut și la enunțurile false.",
      status: "ține",
    },
  ],
  "memorie-falsa": [
    {
      cite: "Loftus & Palmer, 1974, exp. 2",
      n: "150 de studenți, câte 50; retest la o săptămână",
      result:
        "Un film, nu cele șapte din experimentul 1. Cioburi care nu erau în film: 16/50 după smashed, 7/50 după hit, 6/50 fără întrebare de viteză. Viteza reestimată: smashed 10,46 mph, hit 8,00.",
      status: "ține",
    },
  ],
  "influenta-continua": [
    {
      cite: "Johnson & Seifert, JEP:LMC, 1994",
      n: "32 în experimentul 1A și 33 în 1B; apoi 61, 81 și 40",
      result:
        "Corectura imediată a lăsat tot atâtea inferențe din informația retrasă ca și corectura întârziată. Efectul a ținut când faptul retras era cauza din poveste, nu când era doar pomenit. O cauză alternativă a redus efectul. O negație singură nu l-a șters.",
      status: "ține",
    },
  ],
  "expunere-mera": [
    {
      cite: "Zajonc, JPSP Monograph Supplement, 1968",
      n: "72 de subiecți în experimentul I, câte 12 pe replicare",
      result:
        "Cuvintele fără sens, pronunțate, au fost notate mai bine pe scara bun-rău după 0, 1, 2, 5, 10 și 25 de expuneri: F = 5,64, df = 5/355. Toate cele 12 cuvinte au urcat. Nota era „ce înseamnă”, nu „cât îmi place”.",
      status: "ține",
    },
    {
      cite: "Zajonc, JPSP Monograph Supplement, 1968, experimentul II",
      n: "nu e un experiment cu N citit aici. textul spune că, în rest, a fost identic cu primul",
      result:
        "Caractere privite pasiv, circa 2 secunde, fără pronunție: F = 4,72, df = 5/335. Efectul a apărut la toate stimulii în afară de unul. Tot o notă de sens, nu de plăcere.",
      status: "ține",
    },
    {
      cite: "Zajonc, JPSP Monograph Supplement, 1968, fețe",
      n: "nu e un experiment cu N citit aici. același desen ca la caractere",
      result:
        "Pe fotografii, nota a fost cât de mult ar putea să le placă omul: F = 9,96, df = 5/355. Doar 9 din 12 fețe au arătat efectul. Nu e o lege pe orice față.",
      status: "ține",
    },
    {
      cite: "Montoya, Horton, Vevea, Citkowicz & Lauber, Psychological Bulletin, 2017",
      n: "268 de curbe din 81 de articole",
      result:
        "Meta-analiză (am citit rezumatul). Plăcerea crește cu numărul de expuneri, apoi scade, ca un U întors. Forma a apărut la tot ce se vede, nu și la sunete.",
      status: "ține",
    },
  ],
  incadrare: [
    {
      cite: "Tversky & Kahneman, Science, 1981",
      n: "152 și 155 de studenți, două grupuri",
      result:
        "Rama de câștig: 72% aleg salvarea sigură. Rama de pierdere: 78% aleg riscul echivalent. Levin și colegii au separat rama de risc, de atribut și de scop.",
      status: "ține",
    },
  ],
  ancorare: [
    {
      cite: "Tversky & Kahneman, Science, 1974",
      n: "nu e un experiment cu N citit aici. demonstrația din 1974 nu dă N",
      result:
        "Medianele pentru procentul țărilor africane din ONU au fost 25 și 45, după ancorele 10 și 65.",
      status: "ține",
    },
    {
      cite: "Klein et al., Many Labs, Social Psychology, 2014",
      n: "6.344 în tot proiectul; 5.609 pe întrebarea despre nașteri",
      result:
        "Efect ponderat pe cele patru întrebări: d = 2,42, 2,23, 1,79 și 1,17. Originalul lui Jacowitz și Kahneman, 1995, pe toate întrebările la un loc, fusese d = 0,93. Replicarea a dat ancora și a cerut estimarea, fără întrebarea mai mare sau mai mic.",
      status: "ține",
    },
  ],
  "meniu-algoritmic": [
    {
      cite: "Nu există un N doctoral pentru „feed-ul e o alegere deja făcută”",
      n: "cadru, nu un experiment unic",
      result:
        "Meniul e deja o selecție. Libet nu dovedește că agentul nu există. Nu confund degetul cu raftul și nu inventez un procent de opțiuni ascunse.",
      status: "mic",
    },
  ],
  streak: [
    {
      cite: "Nu există un experiment doctoral pe flacăra de pe ecran",
      n: "nu e un experiment cu N citit aici. mecanism împrumutat: aversiunea la pierdere",
      result:
        "Pierderea seriei doare prin pierdere, nu printr-o lege proprie a numărului. Cifra poate înlocui obiceiul pe care îl măsura.",
      status: "mic",
    },
  ],
  "scroll-infinit": [
    {
      cite: "Nu pun un procent de sesiune",
      n: "nu e în dosar",
      result:
        "Costul scufundat și bucla deschisă sunt ipoteze. Procentul „nu mă pot opri” pe un flux nu e măsurat aici, așa că nu îl inventez.",
      status: "mic",
    },
  ],
  reciprocitate: [
    {
      cite: "Regan, Journal of Experimental Social Psychology, 1971",
      n: "81 de studenți recrutați, 77 analizați",
      result:
        "După o cola nesolicitată, oamenii au cumpărat în medie 1,73 bilete de tombolă, față de 1,08 când cola o dăduse experimentatorul și 0,92 fără cadou. Efectul a ținut și când confederatul fusese neplăcut. Eșantionul e mic și numai bărbați.",
      status: "mic",
    },
  ],
  simpatie: [
    {
      cite: "Grant, Fabrigar & Lim, Basic and Applied Social Psychology, 2010",
      n: "două studii; rezumatul citit nu spune câți oameni",
      result:
        "În ambele studii, un compliment a crescut acordul față de grupul fără compliment. Cel care îl făcea a părut și mai plăcut, dar nu de aceea au spus oamenii da.",
      status: "mic",
    },
  ],
  reactanta: [
    {
      cite: "Li & Shi, Human Communication Research, 2025",
      n: "33 de studii, 146 de rezultate; rezumatul citit nu spune câți oameni",
      result:
        "Mesajul care amenință libertatea, față de unul blând: mai multă furie (r = 0,21), mai multe gânduri împotrivă (r = 0,17); la un loc, r = 0,20. Cu cât e mai multă furie, cu atât mesajul convinge mai slab (r = −0,23).",
      status: "ține",
    },
    {
      cite: "Chu, Liu & Gan, Journal of Advertising, 2026",
      n: "142 de eșantioane despre reclame; rezumatul citit nu spune câți oameni",
      result:
        "Tonul poruncitor a crescut senzația că ți se ia libertatea (d = 0,72) și împotrivirea (d = 0,39). Reclama a convins doar cu foarte puțin mai slab (d = −0,08). La o cauză, tonul supără mai tare decât la ceva de vânzare.",
      status: "ține",
    },
    {
      cite: "Brehm & Cole, JPSP, 1966",
      n: "77 de studenți bărbați recrutați, 60 analizați, 15 pe celulă",
      result:
        "După o cola nesolicitată, 14 din 15 au ajutat la stivuit hârtii când nota conta puțin. Când nota conta mult, doar 2 din 15 au ajutat. Fără cola, 16 din 30 au ajutat. Nu e studiul cu jucăria interzisă. E un favor care ia libertatea de a nu datora.",
      status: "ține",
    },
    {
      cite: "Brehm, Stires, Sensenig & Shaban, JESP, 1966",
      n: "62 de studenți în primul experiment, 15 scoși, 47 analizați; al doilea, 72 la prima sesiune, 42 în analiză",
      result:
        "Discul cotat al treilea a urcat cu 6,33 după eliminare și cu 0,32 în control. Diferența nu a fost semnificativă, t = 1,38. Fără libertatea de a alege, în al doilea experiment, nota a scăzut cu 5,40.",
      status: "contestat",
    },
  ],
  "ruta-periferica": [
    {
      cite: "Petty, Cacioppo & Goldman, JPSP, 1981",
      n: "145 de studenți",
      result:
        "Când examenul îi privea anul următor, a contat calitatea argumentului. Când era peste 10 ani, a contat expertul, nu argumentul. Argumentele tari au avut acord mediu 0,36, cele slabe −0,36.",
      status: "ține",
    },
  ],
  inoculare: [
    {
      cite: "McGuire, Sociometry, 1961",
      n: "168 de studenți la psihologie introductivă, Universitatea Illinois",
      result:
        "Fără atac, credința a stat la 12,44 pe o scară de 15. Atacul singur a coborât-o la 9,94. Cu apărare, media a fost 11,32. Refutația a ținut aproape de control când atacul folosea aceleași contraargumente, 12,26. Pe contraargumente noi, refutația singură nu a ținut: 9,96 și 9,62. Lucrarea nu măsoară săptămânile de după. Sunt truisme de sănătate, nu o identitate.",
      status: "ține",
    },
  ],
  spectator: [
    {
      cite: "Darley & Latané, JPSP, 1968",
      n: "72 studenți contactați, 70 analizați. Doi au fost scoși pentru că nu au crezut criza. Tabelul pe mărimea grupului: 13, 26 și 13. Restul până la 70 sunt variații de trei persoane",
      result:
        "Când credeau că sunt singuri, 85% au anunțat criza înainte să se termine. Cu încă patru martori, 31%. Timpul mediu: 52 de secunde față de 166. E un laborator cu voci înregistrate, nu o stradă.",
      status: "ține",
    },
    {
      cite: "Fischer et al., Psychological Bulletin, 2011",
      n: "53 de articole, 105 mărimi independente, peste 7.700 de oameni",
      result:
        "Efectul mediu a fost g = −0,35, model cu efecte fixe. A fost mai mic când situația era periculoasă, când agresorul era prezent și când costul intervenției era fizic.",
      status: "ține",
    },
    {
      cite: "Latané & Darley, JPSP, 1968, camera cu fum",
      n: "24 de bărbați singuri, 10 cu doi confederați pasivi, 24 în opt grupuri de câte trei",
      result:
        "Singuri, 75% au anunțat fumul. Cu confederații pasivi, 1 din 10. În grupurile de trei, 3 din 24 de oameni au anunțat, și 38% din grupuri au avut măcar un anunț.",
      status: "ține",
    },
  ],
  "intentii-implementare": [
    {
      cite: "Gollwitzer & Sheeran, 2006",
      n: "94 de teste, 8.461 de participanți",
      result:
        "Planul „dacă apare Y, fac X” a ajutat atingerea scopului, d = 0,65, interval 0,60–0,70. Nu înlocuiește un scop pe care omul nu îl are.",
      status: "ține",
    },
  ],
  "stiri-false": [
    {
      cite: "Vosoughi, Roy & Aral, Science, 2018",
      n: "circa 126.000 de cascade, circa 3 milioane de oameni, peste 4,5 milioane de distribuiri",
      result:
        "Falsul a mers mai departe, mai repede și mai adânc decât adevărul. Un tweet fals a fost cu circa 70% mai probabil să fie redistribuit. Studiul nu arată că noutatea e cauza.",
      status: "ține",
    },
  ],
  "mobilizare-fata": [
    {
      cite: "Gerber & Green, APSR, 2000",
      n: "29.380 de alegători înregistrați, New Haven, 1998",
      result:
        "La ușă, printre cei contactați: +8,7 puncte, eroare standard 2,6. Doar 27,9% au fost găsiți, așa că diferența brută între grupuri a fost 2,43 puncte. Poșta: +0,6 puncte pe plic. Telefonul: 44,5% față de 45,5%, fără efect.",
      status: "ține",
    },
  ],
  rpe: [
    {
      cite: "Schultz, Dayan & Montague, Science, 1997",
      n: "neuroni dopaminergici la maimuțe, nu un eșantion de oameni",
      result:
        "Neuronii răspund la recompensa neașteptată, tac când recompensa prezisă vine, și scad sub linie când recompensa promisă lipsește. E o sinteză de fiziologie, nu un procent de comportament uman.",
      status: "ține",
    },
  ],
  "sisteme-duale": [
    {
      cite: "Frederick, Journal of Economic Perspectives, 2005",
      n: "3.428 de oameni, 35 de studii, mai ales studenți",
      result:
        "Media a fost 1,24 din 3. 33% au avut scor 0, 17% scor 3. MIT 2,18, Toledo 0,57. „10 cenți” e răspunsul rapid greșit. Testul măsoară oprirea, nu un al doilea creier.",
      status: "ține",
    },
  ],
  "contagiune-complexa": [
    {
      cite: "Centola, Science, 2010",
      n: "1.528 de participanți, șase perechi de rețele",
      result:
        "Înscrierea la un forum de sănătate a ajuns în medie la 53,77% în rețelele grupate și la 38,26% în cele aleatorii. Comportamentul a mers mai departe acolo unde omul primea semnalul de la mai mulți.",
      status: "ține",
    },
  ],
  "dezvoltare-adolescent": [
    {
      cite: "Gardner & Steinberg, Developmental Psychology, 2005",
      n: "N=306: 106 adolescenți, 105 tineri, 95 adulți",
      result:
        "Cu doi semeni în cameră, oamenii au luat mai multe riscuri decât singuri. Diferența a fost mai mare la adolescenți și la tineri decât la adulți. E un joc de condus, nu o stradă.",
      status: "ține",
    },
  ],
  plictiseala: [
    {
      cite: "Ward, Duke, Gneezy & Bos, 2017; Ruiz Pardo & Minda, 2022",
      n: "520 în primul experiment Ward; replicarea a recrutat 453 și a analizat 383",
      result:
        "În 2017, telefonul pe birou, stins, a coborât scorul la memoria de lucru față de telefonul din altă cameră. Replicarea preregistrată din 2022 nu a găsit efectul. Hartmann și colegii, 2020: 302 oameni, fără efect general pe memoria de scurtă durată sau pe cea prospectivă. Böttger, Poschik și Zierer, 2023: 22 de studii, 43 de efecte, g = −0,14, interval −0,24 la −0,03. Doar memoria a rămas semnificativă, g = −0,23. Atenția, g = −0,07, și performanța generală, g = 0,10, nu. Nu trata prezența telefonului ca pe o lege.",
      status: "contestat",
    },
  ],
  "reziduu-atentie": [
    {
      cite: "Leroy, OBHDP, 2009",
      n: "84 în primul experiment, 78 în al doilea",
      result:
        "După o sarcină neterminată, cuvintele ei au rămas mai active în minte la trecerea pe sarcina următoare. Comutarea nu e gratis. Cât costă o notificare reală, în muncă reală, studiul nu măsoară.",
      status: "ține",
    },
  ],
  fomo: [
    {
      cite: "Przybylski, Murayama, DeHaan & Gladwell, 2013",
      n: "1.013 în studiul scalei; 2.079 adulți din Marea Britanie în studiul 2",
      result:
        "Scala de frică de a rămâne pe dinafară s-a legat de o stare mai proastă și de o satisfacție mai mică cu viața. Legătura e corelațională. Nu spune că telefonul a cauzat starea.",
      status: "ține",
    },
  ],
  "marker-somatic": [
    {
      cite: "Bechara, Damasio, Damasio & Anderson, Cognition, 1994",
      n: "6 pacienți cu leziune ventromedială, 4 bărbați și 2 femei; 44 de controale sănătoase; 9 controale cu alte leziuni",
      result:
        "Controalele au tras mai mult din pachetele care câștigă pe termen lung. Pacienții au tras mai mult din pachetele cu câștig mare și pierdere și mai mare. E un eșantion mic, de leziune, nu o regulă pentru orice decizie. Că pacienții aleg prost s-a mai văzut; că lipsa semnalului din corp e cauza e contestat.",
      status: "contestat",
    },
    {
      cite: "Simonovic, Stupple, Gale & Sheffield, Cognitive, Affective & Behavioral Neuroscience, 2019",
      n: "20 de studii, 1.364 de oameni sănătoși",
      result:
        "Reacția pielii dinaintea alegerii s-a legat slab de alegeri mai bune, r = 0,22, interval 0,17–0,27, în 15 studii. Între pachetele bune și cele proaste, diferența de reacție a fost r = 0,10, interval 0,04–0,16, în 8 studii, cu semne că lipsesc studii nepublicate. Autorii văd un sprijin pentru ipoteză, dar spun că metodele amestecate îl pun la îndoială.",
      status: "contestat",
    },
  ],
  "creier-politic": [
    {
      cite: "Westen, Blagov, Harenski, Kilts & Hamann, JOCN, 2006",
      n: "n=30: 15 democrați și 15 republicani, bărbați dreptaci",
      result:
        "Când informația lovea propriul candidat, s-au aprins zone de emoție și de conflict, nu zonele de raționament rece. E imagistică pe 30 de oameni, în 2004, nu un recensământ.",
      status: "mic",
    },
  ],
  "model-euristic": [
    {
      cite: "Chaiken, JPSP, 1980",
      n: "207 au început experimentul 1; 9 eliminați, 15 scoși, rămân 183. Experimentul 2: 80, câte 20 pe celulă",
      result:
        "La implicare înaltă, mai multe argumente au mutat opinia, iar plăcerea vorbitorului nu. La implicare joasă, plăcerea a mutat, numărul de argumente nu. După circa 10 zile, schimbarea la implicare înaltă a rămas; la implicare joasă, cu vorbitorul plăcut, a scăzut de la 2,59 la 1,65.",
      status: "ține",
    },
  ],
  "contagiune-experiment": [
    {
      cite: "Kramer, Guillory & Hancock, PNAS, 2014",
      n: "N=689.003",
      result:
        "Când postările pozitive au fost reduse, cuvintele pozitive au scăzut cu 0,1 puncte procentuale, d=0,02. Efectele încrucișate au fost și mai mici, până la d=0,001. Direcția există. Pe un om, nu se simte. Consimțământul a lipsit.",
      status: "mic",
    },
  ],
  "heuristica-afect": [
    {
      cite: "Finucane, Alhakami, Slovic & Johnson, 2000, studiul 1",
      n: "N=54",
      result:
        "Pe mediile celor 23 de activități, corelația dintre risc și beneficiu a fost −0,80 sub presiune de timp și −0,75 fără presiune. Autorii scriu că aceste corelații sunt trase de două extreme, țigările și energia solară; fără ele, −0,69 și −0,62. Media corelațiilor pe om a fost −0,45 și −0,33. Ce e plăcut pare mai puțin riscant. Eșantionul e mic, de studenți.",
      status: "ține",
    },
    {
      cite: "Efendić et al., Social Psychological and Personality Science, 2022",
      n: "1.552 de oameni, 776 din SUA și 776 din Marea Britanie",
      result:
        "Repetare anunțată dinainte a studiului 2 din Finucane, pe energie nucleară, gaz și conservanți. Când citeai că riscul e mare, folosul părea mai mic, și invers: r = −0,87 și −0,84 pe cele 12 comparații, nu pe om. În original, −0,74. Când folosul era spus mic, riscul nu s-a mișcat. Studiul nu spune dacă sentimentul e cauza.",
      status: "ține",
    },
  ],
  reconsolidare: [
    {
      cite: "Nader, Schafe & LeDoux, Nature, 2000",
      n: "șobolani, frică de un sunet, nu un eșantion de oameni",
      result:
        "După ce amintirea a fost redeschisă, blocarea sintezei de proteine în amigdală a șters frica la testul următor. Fără redeschidere, același tratament a lăsat frica intactă. Nu e un ștergător clinic.",
      status: "ține",
    },
  ],
  frictiune: [
    {
      cite: "Johnson & Goldstein, Science, 2003",
      n: "161 în experimentul online; registre din țări europene",
      result:
        "Măsoară căsuța deja bifată, nu numărul de pași. Opt-in, adică trebuie să te înscrii: 42%. Opt-out, adică ești înscris din start: 82%. Nimic pus din start: 79%. Un clic ajungea ca să schimbi. Între țări, cele două feluri nu se suprapun, le despart aproape 60 de puncte: Danemarca 4,25%, Austria 99,98%.",
      status: "ține",
    },
    {
      cite: "Einav, Klopack & Mahoney, American Economic Review, 2025",
      n: "870.358 de abonamente la zece servicii din SUA",
      result:
        "Când cardul se schimbă, plata trebuie de obicei confirmată din nou. În cele două luni din jurul schimbării au plecat, pe lună, de patru ori mai mulți abonați decât în rest, la toate serviciile. După modelele autorilor, uitarea sau efortul de a opri cam dublează, în medie, încasările vânzătorului. Datele nu pot despărți uitarea de efort.",
      status: "ține",
    },
    {
      cite: "Huang, Mojumder, Sun, Lv & Golden, Information Systems Research, 2021",
      n: "75.914 vizitatori noi ai unui magazin online din SUA, 17 zile",
      result:
        "Test cu tragere la sorți. O cerere de cont la intrare, ușor de sărit, a făcut 12,75% dintre vizitatori să plece pe loc, față de circa 0,5% fără ea. Au cumpărat la fel de mulți: 13,07% față de 13,05%. Conturile făcute au crescut cu 58%, iar în 47 de zile au cumpărat ceva mai mulți. Autorii cred că pasul i-a cernut pe cei care oricum nu cumpărau.",
      status: "ține",
    },
  ],
  sociometru: [
    {
      cite: "Williams, Cheung & Choi, JPSP, 2000, studiul 1",
      n: "1.486 de participanți din 62 de țări",
      result:
        "Într-un joc online cu doi jucători fictivi, cu cât omul primea mai rar mingea, cu atât raporta stare mai proastă, mai puțin control și mai puțină apartenență. Excluderea scurtă se simte. Studiul nu măsoară like-ul zilnic.",
      status: "ține",
    },
  ],
  "comparatie-sociala": [
    {
      cite: "Festinger, Human Relations, 1954",
      n: "nu e un experiment cu N citit aici. teorie din 1954, fără N în textul citit",
      result:
        "Fără o măsură obiectivă, omul își evaluează părerile și abilitățile prin comparație cu alții. Lucrarea spune că trei experimente au confirmat predicțiile, fără să le număr.",
      status: "ține",
    },
    {
      cite: "Orben & Przybylski, Nature Human Behaviour, 2019",
      n: "355.358 de adolescenți, trei seturi de date",
      result:
        "Legătura dintre folosirea tehnologiei și starea de bine a fost negativă și mică: cel mult 0,4% din variația stării. Comparația de pe ecran poate ustura local. Nu explică, singură, starea unei generații.",
      status: "mic",
    },
  ],
  "control-executiv": [
    {
      cite: "Stroop, 1935, experimentul 2; MacLeod, Psychological Bulletin, 1991",
      n: "100 în studiul lui Stroop; recenzia acoperă circa 400 de studii",
      result:
        "Numirea culorii cernelii a durat 110,3 secunde când cuvântul spunea altă culoare, față de 63,3 secunde pe pătrate colorate. Cuvântul se citește singur. Culoarea cere control.",
      status: "ține",
    },
  ],
  "conflict-acc": [
    {
      cite: "Stroop, 1935; MacLeod, 1991",
      n: "100 de subiecți în proba clasică",
      result:
        "Conflictul dintre cuvânt și culoare încetinește răspunsul cu zeci de secunde pe o foaie întreagă. Cingulatul e legat de detectarea conflictului. Proba nu spune că o singură zonă decide.",
      status: "ține",
    },
  ],
  "memorie-context": [
    {
      cite: "Godden & Baddeley, 1975; Murre, Royal Society Open Science, 2021",
      n: "18 scafandri testați; 2 scoși și înlocuiți; analiza pe 16. Replicarea: 16 scafandri",
      result:
        "În original, din 36 de cuvinte, reamintirea pe uscat după învățare pe uscat a fost 13,5, iar după schimbarea mediului 8,6. Analiza e pe cei 16 rămași. Replicarea nu a găsit același avantaj al contextului potrivit. Nu trata studiul cu scafandrii ca pe o lege.",
      status: "contestat",
    },
  ],
  "sine-narativ": [
    {
      cite: "Raichle et al., PNAS, 2001",
      n: "două grupuri de câte 19 adulți, PET, ochii închiși",
      result:
        "În repaus, fracția de oxigen extrasă a fost aproape uniformă. Nu s-au văzut zone activate peste linie. Câteva zone vizuale au coborât sub linie. Creierul are un regim de bază, nu stă gol până vine o sarcină.",
      status: "ține",
    },
  ],
  obicei: [
    {
      cite: "Ouellette & Wood, Psychological Bulletin, 1998",
      n: "64 de studii",
      result:
        "Comportamentul trecut a prezis comportamentul viitor cu r=0,59 când fapta era zilnică sau săptămânală, într-un context stabil. Când fapta era rară și contextul instabil, r=0,27. Intenția contează mai mult unde obiceiul nu s-a format.",
      status: "ține",
    },
  ],
  "cascada-informationala": [
    {
      cite: "Anderson & Holt, American Economic Review, 1997",
      n: "72 de studenți, sesiuni de câte 6",
      result:
        "Când primele predicții publice au creat un dezechilibru, cascada a apărut în 41 din 56 de perioade. Oamenii au urmat șirul chiar când bila lor privată spunea altceva. Uneori șirul a mers pe urna greșită.",
      status: "ține",
    },
  ],
  "verificare-siguranta": [
    {
      cite: "Salkovskis, Clark, Hackmann, Wells & Gelder, 1999",
      n: "18 pacienți cu panică și agorafobie, câte 9 pe grup",
      result:
        "Cine a lăsat comportamentele de siguranță în timpul expunerii a scăzut mai mult anxietatea și credința în catastrofă la testul de după. Eșantionul e mic. Direcția e clară: liniștirea ține frica.",
      status: "mic",
    },
  ],
  "camera-ecou": [
    {
      cite: "Bakshy, Messing & Adamic, Science, 2015",
      n: "10,1 milioane de utilizatori Facebook din SUA",
      result:
        "Din știrile tari împărțite de prieteni, 24% tăiau tabăra la liberali și 35% la conservatori. La întâmplare ar fi circa 45% și 40%. Alegerea a ceea ce citesc a limitat mai tare decât clasamentul din feed.",
      status: "ține",
    },
  ],
  phubbing: [
    {
      cite: "Przybylski & Weinstein, 2013; replicare PLOS ONE, 2021",
      n: "74 și 68 în original; 356 în replicare",
      result:
        "În 2013, telefonul prezent a coborât calitatea conversației dintre necunoscuți. Replicarea pe 356 de oameni nu a găsit efectul. Nu trata simpla prezență a telefonului ca pe o lege.",
      status: "contestat",
    },
  ],
  "tipare-intunecate": [
    {
      cite: "Mathur et al., CSCW, 2019",
      n: "circa 11.000 de magazine online, circa 53.000 de pagini de produs",
      result:
        "1.818 tipare întunecate pe 1.254 de site-uri, circa 11%. E o limită de jos: crawlerul a citit doar textul de pe pagini de produs, coș și plată. Site-urile mai populare le foloseau mai des.",
      status: "ține",
    },
    {
      cite: "Blake, Moshary, Sweeney & Tadelis, Marketing Science, 2021",
      n: "câteva milioane de vizitatori ai site-ului StubHub, 10 zile din 2015",
      result:
        "Test cu tragere la sorți pe bilete. Cine a văzut taxa de circa 15% abia la plată a cheltuit cu aproape 21% mai mult și a cumpărat cu 14,1% mai des decât cine a văzut-o de la început. Taxa târzie i-a făcut să cumpere mai des și bilete mai scumpe.",
      status: "ține",
    },
    {
      cite: "Luguri & Strahilevitz, Journal of Legal Analysis, 2021, exp. 1",
      n: "1.963 de oameni din SUA, 1.762 în calcul",
      result:
        "Au acceptat un serviciu îndoielnic 11,3% la o întrebare simplă, 25,8% cu tipare blânde și 41,9% cu tipare agresive. Cu cei plecați pe drum socotiți la refuz: 25% și 37%. Cele agresive i-au supărat pe oameni, cele blânde nu. Și alte echipe au văzut că tiparele cresc acceptarea (Utz și colegii, 2019; Zac și colegii, 2025; am citit rezumatele).",
      status: "ține",
    },
    {
      cite: "Bogliacino et al., Journal of Economic Behavior and Organization, 2026",
      n: "7.430 de oameni din șase țări ale Uniunii Europene, apoi 409 într-un experiment",
      result:
        "Tiparele i-au făcut pe oameni să aleagă cu 6–12 puncte mai des împotriva a ce voiau. Cel mai tare înșală informația ascunsă: +42 de puncte în experiment. O întrebare „confirmi?” la final n-a ajutat sigur. Citit pe secțiuni.",
      status: "ține",
    },
  ],
  interoceptie: [
    {
      cite: "Critchley, Wiens, Rotshtein, Öhman & Dolan, Nature Neuroscience, 2004",
      n: "17 adulți la scanare",
      result:
        "La judecata ritmului inimii, acuratețea a mers de la 46% la 83%, media 62%. Activitatea din insula anterioară dreaptă a urmărit cât de bine simțea omul bătăile. Pe 13 dintre ei, scorul de anxietate s-a legat de această acuratețe, R=0,64. Eșantionul e mic.",
      status: "mic",
    },
  ],
  predictie: [
    {
      cite: "Näätänen, Paavilainen, Rinne & Alho, Clinical Neurophysiology, 2007",
      n: "recenzie, nu un singur N",
      result:
        "Mismatch negativity apare la o schimbare pe care sistemul auditiv o poate deosebi, de obicei cu vârful la 150–250 ms, chiar când atenția e în altă parte. Creierul compară sunetul cu un model. Recenzia nu e un experiment cu un singur eșantion.",
      status: "ține",
    },
  ],
  "axa-stres": [
    {
      cite: "Gu, Ma, Zhao & Liu, Comprehensive Psychoneuroendocrinology, 2022",
      n: "5.171 de participanți, 76 de substudii",
      result:
        "Testul de stres social Trier a urcat cortizolul salivar cu d=0,93. Bărbații au răspuns mai tare decât femeile. Un eșantion sub 40 de oameni a dat rezultate mai nestabile. Stresul acut de laborator nu e același lucru cu stresul de luni de zile.",
      status: "ține",
    },
  ],
  atasament: [
    {
      cite: "Madigan, Fearon & van IJzendoorn, Psychological Bulletin, 2023",
      n: "285 de studii, 20.720 de diade",
      result:
        "Distribuția globală a Situației stranii: 51,6% sigur, 14,7% evitant, 10,2% rezistent, 23,5% dezorganizat. Atașamentul sigur e mai probabil unde stresul pe diadă e mai mic. Nu e un destin: clasificarea descrie o relație, nu un caracter pe viață.",
      status: "ține",
    },
  ],
  "gandire-grup": [
    {
      cite: "Park, Journal of Organizational Behavior, 2000",
      n: "64 de grupuri de câte 4",
      result:
        "Direcția s-a potrivit în 10 din 23 de predicții. Cu semnificație, doar două: coeziunea a prezis simptomele de groupthink, iar inventarul incomplet al alternativelor a prezis calitatea planului. Leadershipul închis a mers în direcția opusă lui Janis. Grupuri ad hoc, 49 de minute, fără consecințe reale.",
      status: "contestat",
    },
  ],
  praguri: [
    {
      cite: "Granovetter, 1978, model; Centola, Science, 2010, experiment",
      n: "model formal; 1.528 de oameni în experimentul de rețea",
      result:
        "Granovetter a arătat pe hârtie că două grupuri cu aceeași medie de prag pot avea destine opuse. Centola a măsurat adoptarea: 53,77% în rețele grupate, 38,26% în rețele aleatorii. Uită-te la cine a început deja, nu doar la media declarată. Partea cu rețelele vine dintr-un singur experiment, pe care nu l-am găsit repetat.",
      status: "ține",
    },
  ],
  contagiune: [
    {
      cite: "Kramer, Guillory & Hancock, PNAS, 2014",
      n: "689.003 utilizatori Facebook, o săptămână",
      result:
        "Când postările pozitive au fost rarefiate, cuvintele pozitive din statusuri au scăzut cu 0,1 puncte procentuale, d=0,02. Direcția există. Pe un om, efectul e sub ce ai simți. PNAS a publicat apoi o notă de îngrijorare despre consimțământ.",
      status: "mic",
    },
  ],
  deindividualizare: [
    {
      cite: "Postmes & Spears, Psychological Bulletin, 1998",
      n: "60 de studii; textul spune 4.714 participanți, tabelul 2 tipărește 4.715",
      result:
        "Manipulările de deindividualizare au mutat comportamentul antinormativ cu r=0,09. Efect mic. Anonimatul nu a produs o bestie. Oamenii au urmat mai degrabă norma situației. Teza clasică, pierderea sinelui, nu s-a ținut ca lege.",
      status: "mic",
    },
  ],
  "conditionare-clasica": [
    {
      cite: "Stothart, Mitchum & Yehnert, JEP:HPP, 2015",
      n: "212 recrutați, 166 analizați",
      result:
        "Un apel sau un mesaj pe telefonul propriu, fără ca omul să răspundă, a crescut erorile de atenție față de grupul fără notificare. Creșterea a fost mai mare la apel, dz=0,72, decât la mesaj, dz=0,54. Autorii scriu că, la mesaj, linia de bază era mai joasă, iar diferența din al doilea bloc a dispărut, deci nu e clar dacă mesajul a distras. Semnalul propriu distrage. Nu dovedește că sunetul te robește.",
      status: "ține",
    },
  ],
  "modelul-fogg": [
    {
      cite: "Fogg, modelul comportamentului, 2009",
      n: "cadru de design, nu un experiment unic",
      result:
        "Un comportament apare când motivația, ușurința și semnalul (în engleză, prompt) se întâlnesc. Multe produse au fost gândite așa. Nu are un N care să-l facă lege.",
      status: "mic",
    },
    {
      cite: "Liaukonyte, Teixeira & Wilbur, Marketing Science, 2015",
      n: "1.224 de reclame TV, 20 de mărci",
      result:
        "Comparație între cele două minute de dinainte și cele de după difuzare (am citit rezumatul). Reclamele care cereau o acțiune au crescut vizitele pe site și vânzările. Cele cu informație sau emoție au scăzut vizitele, dar au crescut cumpărăturile. Măsoară semnalul, nu modelul întreg.",
      status: "mic",
    },
    {
      cite: "Grant & Hofmann, Psychological Science, 2011",
      n: "experimentul 1: 66 de dozatoare; experimentul 2: 322 de ocazii înainte și 245 după",
      result:
        "Afișul despre consecințele pentru pacient a urcat folosirea produsului de la 37,25% la 54,18%. Afișul despre consecințele pentru personal a rămas la 33,98%, de la 35,49%. În observație, aderența a urcat de la 80,69% (163 din 202) la 89,20% (157 din 176) pe secțiile cu afișul pentru pacient, și nu s-a mișcat pe cele cu afișul personal, de la 80,00% la 79,71%. Un singur spital, nerepetat din câte știm.",
      status: "mic",
    },
  ],
  "incertitudine-mesaj": [
    {
      cite: "Programe variabile și comportamente de siguranță, literaturi separate",
      n: "nu e un experiment unic pe «mă iubește, nu mă iubește»",
      result:
        "Recompensa rară ar putea ține verificarea, dar nu am găsit un studiu care s-o fi măsurat pe mesaje. Liniștirea repetată ține frica. Legătura din abuz, Dutton și Painter, e o descriere clinică, nu un N pe care să-l pui pe o notificare. Nu lipi cele trei într-o singură cifră.",
      status: "mic",
    },
  ],
  "somn-deplasare": [
    {
      cite: "Chang, Aeschbach, Duffy & Czeisler, PNAS, 2015",
      n: "12 adulți, protocol încrucișat de 14 zile; melatonina pe 11",
      result:
        "Cititorul luminos, circa 4 ore seara, a suprimat melatonina cu 55,12% și a întârziat adormirea: 25,65 minute față de 15,75 la cartea tipărită. Debutul melatoninei a venit cu peste 1,5 ore mai târziu. E o doză de laborator, nu o privire de un minut.",
      status: "mic",
    },
  ],
  "dismorfie-filtru": [
    {
      cite: "Tulburarea dismorfică și filtrele sunt literaturi diferite",
      n: "nu e un experiment unic care să arate că filtrul creează tulburarea",
      result:
        "Dismorfia corporală e rară față de nemulțumirea obișnuită de aspect. Filtrul poate hrăni comparația. Nu am un N verificat care să spună că filtrul, singur, produce tulburarea. Nu inventez procentul.",
      status: "mic",
    },
  ],
  "intermitenta-sociala": [
    {
      cite: "Atașament anxios și programe de recompensă variabilă",
      n: "analogie, nu un experiment unic pe notificări",
      result:
        "Căldura care vine rar poate ține verificarea, cum ține un program variabil. Puntea dintre atașament și notificare e o analogie folositoare. Nu e o lege măsurată ca un singur procent.",
      status: "mic",
    },
  ],
  dezinhibitie: [
    {
      cite: "Suler, 2004, cadru; Postmes & Spears, 1998, meta-analiză",
      n: "cadrul lui Suler e descriptiv; meta-analiza are 60 de studii",
      result:
        "Suler a descris de ce online unii spun ce n-ar spune în față. Nu e un experiment. Meta-analiza de deindividualizare a găsit un efect mic, r=0,09, mai aproape de norma locală decât de o minte ștearsă. Nu orice comentariu dur e dezinhibiție.",
      status: "mic",
    },
  ],
  parasocial: [
    {
      cite: "Horton & Wohl, 1956, eseul de pornire",
      n: "eseu, nu un experiment cu N",
      result:
        "Relația parasocială e sentimentul de legătură cu cineva care nu te cunoaște. Eseul descrie, nu măsoară.",
      status: "mic",
    },
    {
      cite: "Tukachinsky, Walter & Saucier, Journal of Communication, 2020",
      n: "120 de studii din patru decenii",
      result:
        "Meta-analiză (am citit rezumatul). Cine se simte apropiat de un om de pe ecran e mai prins de poveste și mai ușor de convins. Legătura cu lipsa de prieteni nu a ieșit sigură. Sunt legături, nu cauze.",
      status: "ține",
    },
  ],
  grandstanding: [
    {
      cite: "Grubbs, Warmke, Tosi, James & Campbell, PLOS ONE, 2019",
      n: "șase studii; primul eșantion analizat, 361 de studenți",
      result:
        "Scala de grandstanding, prestigiu și dominanță, s-a legat de conflicte morale și politice raportate. În primul studiu, motivația a explicat încă 5,7% din variația conflictului, peste personalitate. E auto-raport, nu o filmare a certurilor.",
      status: "ține",
    },
  ],
  "dependenta-dezbatere": [
    {
      cite: "Critica inflației diagnostice, Billieux și Panova",
      n: "nu e un experiment unic care să închidă dezbaterea",
      result:
        "Un obicei puternic de telefon nu e automat o dependență clinică. Studiile de abstinență scurtă au efecte mici și amestecate. Unele persoane chiar suferă. Nu pune diagnosticul pe toată lumea și nu-l șterge pentru toată lumea.",
      status: "contestat",
    },
  ],
  goodhart: [
    {
      cite: "Goodhart, principiu de sisteme",
      n: "nu e un experiment cu N",
      result:
        "Când o cifră devine țintă, încetează să mai măsoare ce măsura. Se vede în școli, spitale și platforme. Nu are un singur studiu. Are destule cazuri ca să nu fie o vorbă goală, și tot nu e o lege de laborator.",
      status: "ține",
    },
  ],
  "aparare-feed": [
    {
      cite: "Fitz, Kushlev, Jagannathan, Lewis, Paliwal & Ariely, Computers in Human Behavior, 2019",
      n: "237 analizați, India, MTurk, medie de vârstă 30,3, 19% femei; 108, adică 31%, n-au terminat",
      result:
        "Lotul de trei ori pe zi, față de control: întreruperi 2,32 față de 2,86, control asupra telefonului 4,65 față de 3,79, neatenție 2,08 față de 2,52, dispoziție 5,83 față de 5,42, stres 5,49 față de 6,82, productivitate percepută 3,97 față de 3,45. Lotul orar nu s-a despărțit de control, în afară de senzația de întrerupere. Fără notificări: anxietate 4,57 față de 3,95, teama de a pierde notificări 3,64 față de 2,85. Rezumatul tipărit spune productivitate mai mică la lot; tabelul 2 și textul rezultatelor spun productivitate percepută mai mare. Un singur studiu, două săptămâni.",
      status: "mic",
    },
  ],
  unitate: [
    {
      cite: "Cialdini, Pre-Suasion, 2016",
      n: "nu e un experiment cu N citit aici. principiu adăugat, dovezi mai subțiri decât la reciprocitate",
      result:
        "Unitatea spune «de-al meu», nu doar «ca mine». Cialdini a adunat studii de identitate comună. Nu am un singur N de teren, verificat aici, care să stea lângă reciprocitate. Nu inventez procentul.",
      status: "mic",
    },
  ],
  presuasiune: [
    {
      cite: "Cialdini, Pre-Suasion, 2016",
      n: "culegere de studii, nu un experiment unic",
      result:
        "Ce se întâmplă înainte de mesaj poate canaliza atenția. Unele efecte de amorsare din acei ani nu s-au ținut la replicare. Nu trata fiecare studiu din carte ca pe o lege.",
      status: "contestat",
    },
  ],
  bernays: [
    {
      cite: "Bernays, Propaganda, 1928",
      n: "manual de meserie, nu un experiment",
      result:
        "Bernays scrie că dorințele sunt aburul care mișcă mașina socială. La pian, vânzarea veche spune „te rog, cumpără un pian”. Cea nouă face cumpărătorul să spună „te rog, vinde-mi un pian”. Cartea nu are N. Ce descrie se sprijină pe campanii, nu pe un laborator.",
      status: "ține",
    },
    {
      cite: "Murphree, American Journalism, 2015; The Edward Bernays Reader",
      n: "nu e un experiment cu N citit aici. relatări de presă, nu un eșantion",
      result:
        "La marșul din 1929, ziarele nu au numărat la fel: între șase și douăsprezece femei, cele mai multe spre numărul mic. New York Times, citat în The Edward Bernays Reader, a scris about a dozen. Bernays, în memorii, a vorbit de zece. Nu e o măsurătoare a efectului.",
      status: "contestat",
    },
  ],
  "psihologia-multimilor": [
    {
      cite: "Reicher, European Journal of Social Psychology, 1984",
      n: "20 de copii, vârsta medie 11 ani; circa 20 de conversații pe stradă; 6 interviuri înregistrate",
      result:
        "La revolta din St Pauls, Bristol, 2 aprilie 1980, articolul descrie limite de țintă și de loc: poliția alungată nu a fost urmărită dincolo de cartier. Autorul spune că datele nu sunt o dovadă absolută, ci sugestive, și că pot fi contestate pe reprezentativitate și acuratețe. Studiul acoperă perioada dinainte ca poliția să se retragă și dinainte de jafuri. Nu e un experiment.",
      status: "mic",
    },
    {
      cite: "Le Bon, Psychologie des foules, 1895",
      n: "anecdote și istorie, nu un experiment",
      result:
        "Le Bon a descris mulțimea ca pe un suflet unic. Istoria ulterioară a corectat o parte din exemple. Cartea rămâne o descriere de epocă. Mecanismul măsurat mai târziu e pragul și norma, nu un suflet colectiv.",
      status: "contestat",
    },
  ],
  "principii-cialdini": [
    {
      cite: "Cialdini, Influence, 1984; Pre-Suasion, 2016",
      n: "șapte principii, nu un singur N",
      result:
        "Reciprocitatea și dovada socială au cele mai multe probe de teren din atlas. Angajamentul și raritatea țin în multe studii și cad în altele. Unitatea e cea mai nouă și cea mai subțire. Nu trata lista ca pe șapte legi egale.",
      status: "ține",
    },
    {
      cite: "Goldstein, Cialdini & Griskevicius, JCR, 2008, exp. 2",
      n: "1.595 de ocazii, 53 de zile, un hotel",
      result:
        "Dovada socială, pe un prosop: norma din camera aceasta a dus la 49,3% reutilizare, față de 42,8% la celelalte trei norme descriptive luate împreună. χ²(1, N=1.318) = 4,18, p < 0,05, φ = 0,06. În două hoteluri germane, 724 și 204 ocazii, mesajele despre ce fac alții nu au mers mai bine decât cel de mediu (Bohner și Schlüter, 2014). Sintezele nu se înțeleg. Nu testează celelalte șase principii.",
      status: "contestat",
    },
    {
      cite: "Luguri & Strahilevitz, Journal of Legal Analysis, 2021, exp. 2",
      n: "3.777 de adulți din Statele Unite, eșantion ponderat după recensământ",
      result:
        "Aceeași ofertă, spusă altfel. Fără scurtătură au acceptat 14,8%. Cu «alți 1.657 au acceptat», 22,1%. Cu «mai sunt trei locuri, expiră în 60 de secunde» și cronometru, 14,3%, adică la fel. Oferta și mesajele erau făcute pentru test. Celelalte principii nu au fost comparate.",
      status: "mic",
    },
  ],
  "energie-libera": [
    {
      cite: "Friston, Nature Reviews Neuroscience, 2010, 11:127–138",
      n: "cadru matematic, nu un experiment cu N",
      result:
        "Recenzia din 2010 nu are participanți. Spune că sistemele adaptive minimizează energia liberă, o limită a surprizei, prin percepție sau prin acțiune. Explică multe și e greu de falsificat. Nu e o dovadă că o campanie «minimizează energia liberă» a cuiva.",
      status: "mic",
    },
  ],
  "emotii-construite": [
    {
      cite: "Kober, Barrett, Joseph, Bliss-Moreau, Lindquist & Wager, NeuroImage, 2008",
      n: "162 de studii: 57 PET și 105 fMRI; 437 de contraste",
      result:
        "Activările constante au stat în subregiuni, nu într-un centru pentru fiecare emoție. Grupurile de regiuni care se aprind împreună au ieșit fără să fie definite după eticheta frică sau furie. Meta-analiza acoperă 1990–2005.",
      status: "contestat",
    },
    {
      cite: "Lindquist, Wager, Kober, Bliss-Moreau & Barrett, Behavioral and Brain Sciences, 2012",
      n: "meta-analiză de neuroimagistică, nu un singur eșantion de laborator",
      result:
        "Nu s-a găsit o regiune care să se aprindă constant și doar pentru o emoție discretă, frică sau tristețe. Aceleași rețele apar la mai multe emoții. Dezbaterea cu teoriile de emoții de bază continuă. Nu e «emoțiile nu există».",
      status: "contestat",
    },
  ],
  "rationament-motivat": [
    {
      cite: "Kunda, Psychological Bulletin, 1990",
      n: "recenzie, nu un singur N",
      result:
        "Oamenii ajung mai des la concluzia pe care o vor, dar sunt opriți de ce pot justifica. Recenzia adună studii. Nu dă un procent unic. Motivația înclină căutarea. Nu o face oarbă.",
      status: "ține",
    },
  ],
  goebbels: [
    {
      cite: "Arhivele Ministerului Propagandei; istorie, nu experiment",
      n: "nu e un studiu cu N",
      result:
        "Repetiția, dușmanul comun și monopolul pe radio, presă și film sunt documentate istoric. Nu e un model de folosit. E un avertisment despre ce se întâmplă când nu există contra-voce.",
      status: "ține",
    },
    {
      cite: "Fazio, Brashier, Payne & Marsh, JEP: General, 2015, exp. 1",
      n: "40 de studenți de la Duke",
      result:
        "Nu e un studiu despre minister. E ce s-a numărat mai târziu despre repetiție. Falsurile repetate au fost notate 3,53, cele noi 3,26, pe o scală de la 1 la 6, F(1, 39) = 13,06, p = 0,001. Contradicțiile unor lucruri știute: 2,93 față de 2,59. Cunoașterea nu a oprit efectul.",
      status: "ține",
    },
  ],
  "ivy-lee": [
    {
      cite: "Practica lui Ivy Lee, comunicatul de presă",
      n: "istorie de meserie, nu un experiment",
      result:
        "Comunicatul a mutat primul mesaj după un scandal. Nu a lăsat o teorie cu N. Forma a rămas: versiunea instituției iese înaintea anchetei.",
      status: "ține",
    },
    {
      cite: "Hallahan, Journal of Public Relations Research, 2002",
      n: "istorie, nu un experiment. 19 buletine, nu un eșantion de laborator",
      result:
        "După Ludlow, 20 aprilie 1914, Lee a trimis 19 buletine către lideri de opinie. Prima serie: 15 titluri, iunie–august 1914, tiraj inițial 11.000. Broșura Facts a fost trimisă la circa 40.000 de oameni. Peste jumătate din cele 19 buletine au avut probleme care au ieșit la iveală. Hallahan nu găsește sprijin pentru teza că Lee a mințit intenționat. Găsește o ruptură între principiile declarate și practică.",
      status: "ține",
    },
  ],
  munzenberg: [
    {
      cite: "Istoria Cominternului, organizații de fațadă",
      n: "nu e un studiu cu N",
      result:
        "Mai multe organizații, același mesaj, par consens. Documentat ca tehnică de influență prin intermediari. Nu are un procent de eficiență pe care să-l citez.",
      status: "ține",
    },
    {
      cite: "Gruber, International Review of Social History, note la articolul despre Münzenberg",
      n: "istorie, nu un experiment. tiraje, nu un procent de eficiență",
      result:
        "AIZ, înainte de 1933, a avut un tiraj de aproape o jumătate de milion. Până în 1935, Braunbuch a apărut în 600.000 de exemplare, în 23 de limbi; 15.000 au fost introduse în Germania. Gruber scrie că Koestler exagerează când spune milioane. Nu e o măsurătoare a efectului.",
      status: "ține",
    },
  ],
  "cambridge-analytica": [
    {
      cite: "Kosinski, Stillwell & Graepel, PNAS, 2013",
      n: "58.466 de voluntari din Statele Unite; în medie 170 de like-uri de om",
      result:
        "Din like-uri, modelul a despărțit bărbații homosexuali de cei heterosexuali în 88% din cazuri, afro-americanii de albii americani în 95%, democrații de republicani în 85%. Vârsta: r = 0,75. Deschiderea: r = 0,43. Studiul măsoară predicția din like-uri. Nu măsoară un efect pe vot.",
      status: "ține",
    },
    {
      cite: "Investigații de presă și audieri, 2018",
      n: "nu e un experiment cu N pe vot",
      result:
        "Datele au fost luate printr-o aplicație și folosite pentru mesaje țintite. Efectul real pe vot e disputat. Ce e documentat e colectarea și țintirea. Ce nu e dovedit e că un profil a mutat alegeri.",
      status: "contestat",
    },
  ],
  lifton: [
    {
      cite: "Lifton, Thought Reform and the Psychology of Totalism, 1961",
      n: "25 de occidentali și 15 chinezi; în medie circa 15–20 de ore cu fiecare occidental",
      result:
        "Prefața mulțumește celor patruzeci de oameni, chinezi și occidentali. Sunt discuții, nu un experiment controlat. Cu unii a stat peste patruzeci de ore, cu unul sau doi o singură dată. Cele opt criterii sunt o hartă clinică. Nu orice grup cu reguli e reformă a gândirii.",
      status: "mic",
    },
  ],
  schein: [
    {
      cite: "Schein, Schneier & Barker, Coercive Persuasion, 1961",
      n: "15 oameni; autorii nu au căutat un eșantion reprezentativ de repatriați civili",
      result:
        "Au căutat oameni care trecuseră prin forța deplină a reformei, și care cedaseră sau rezistaseră. Discuțiile au fost la trei–cinci ani după. Autorii cer ca afirmațiile să fie citite ca ipoteze, nu ca răspunsuri finale. Nu e o tehnică de aplicat.",
      status: "mic",
    },
  ],
  ellul: [
    {
      cite: "Ellul, Propaganda, 1962",
      n: "analiză teoretică, nu un experiment",
      result:
        "Ellul scrie că metoda lui nu e nici abstractă, nici statistică, și că în fața propagandei totale testele sunt inutile. Propaganda nu creează din nimic: se agață de o credință deja prezentă. Propaganda eficientă nu e doar minciună. E un mit în care faptele deja crezute capătă sens. Cartea nu are N.",
      status: "ține",
    },
  ],
  hare: [
    {
      cite: "Hare, PCL-R, ediția a 2-a, 2003, prin Hare & Neumann",
      n: "5.408 bărbați deținuți, evaluare standard; 1.246 bărbați, pacienți psihiatrici judiciari; 1.218 femei deținute",
      result:
        "Media scorului total a fost 22,1 la bărbații deținuți, abatere 7,9. La pacienții psihiatrici, 21,5. La femeile deținute, 19,0. Normele sunt pe eșantioane adunate, nu pe un recensământ. PCL-R rămâne instrument clinic.",
      status: "ține",
    },
    {
      cite: "Hare, PCL-R; Babiak & Hare, Snakes in Suits, 2006",
      n: "instrument clinic, nu un test de internet",
      result:
        "PCL-R se aplică de clinicieni, pe dosar și interviu. Nu e un chestionar de pus pe un coleg. Cartea despre organizații descrie farmec, folosire, apoi lipsă de remușcare. Nu dă un procent pe care să-l lipești de un om din feed.",
      status: "ține",
    },
  ],
  "protocol-rpe": [
    {
      cite: "Pessiglione et al., Nature, 2006",
      n: "39 de adulți scanați: 13 placebo, 13 haloperidol, 13 L-DOPA",
      result:
        "L-DOPA a câștigat 66,7 lire, eroare standard 1,00. Haloperidolul a câștigat 61,0, eroare standard 2,10, P < 0,05. Pierderile nu s-au despărțit la fel: 26,7 față de 28,9. Eșantionul e mic.",
      status: "mic",
    },
  ],
  "protocol-maslow": [
    {
      cite: "Tay & Diener, JPSP, 2011",
      n: "60.865 de oameni, 123 de țări; media 494 pe țară",
      result:
        "Împlinirea nevoilor s-a legat de starea de bine în toate regiunile. Evaluarea vieții s-a legat cel mai tare de nevoile de bază. Nevoile de bază și de siguranță au fost cele mai ușor de împlinit la un nivel jos. Ordinea a avut o tendință, nu o scară rigidă: unii și-au împlinit nevoi psihologice înaintea celor de bază. Măsurile doar aproximează lista lui Maslow.",
      status: "contestat",
    },
    {
      cite: "Hagerty, Soc. Indic. Res., 1999",
      n: "88 de țări, 1960–1994; 87% din populația lumii; 28% din date lipsă",
      result:
        "Ordinea celor 12 măsuri s-a legat de ordinea prezisă de Maslow: rho = 0,69, p < 0,02. Mecanismul de creștere a fost infirmat: doar 9 din 66 de corelații au fost semnificative, iar 7 dintre ele pozitive. Sunt indicatori naționali, nu împlinirea nevoilor la un om.",
      status: "contestat",
    },
  ],
  "protocol-ledoux": [
    {
      cite: "Whalen, Rauch, Etcoff, McInerney, Lee & Jenike, J. Neurosci., 1998",
      n: "10 bărbați dreptaci, 19–32 de ani, media 23,8; analiza principală pe 8 care au spus că nu au văzut expresia",
      result:
        "Fețe de 33 ms, mascate de fețe neutre de 167 ms. La cei 8, semnalul BOLD din amigdală a fost mai mare la fețele de frică mascate decât la cele vesele mascate: 467,56 față de 464,85, prag p < 6,6 × 10⁻⁴. Eșantionul e mic și numai de bărbați. Măsoară un răspuns al amigdalei fără raportarea expresiei, nu sentimentul de frică.",
      status: "mic",
    },
  ],
  "protocol-arnsten": [
    {
      cite: "Qin, Hermans, van Marle, Luo & Fernández, Biol. Psychiatry, 2009",
      n: "27 de femei sănătoase",
      result:
        "Abstractul, citit aici, spune: sarcină N-back numerică, stres indus de film aversiv față de neutru, cu instrucțiune de auto-referință. Stresul indus a redus activitatea legată de memoria de lucru în cortexul prefrontal dorsolateral și a însoțit o dezactivare mai mică în rețeaua modului implicit. Autorii leagă efectul de catecolamine și cortizol ca explicație posibilă. Abstractul nu dă un procent de scădere a performanței.",
      status: "mic",
    },
  ],
  "cunoastere-persuasiunii": [
    {
      cite: "Campbell & Kirmani, J. Consumer Research, 2000, studiul 1",
      n: "93 de studenți; scenariu de rol, nu o vânzare reală",
      result:
        "Când motivul de vânzare era mai puțin accesibil, ținta ocupată a văzut vânzătorul mai sincer decât observatorul: 5,15 față de 4,41, F(1, 89) = 4,41, p < 0,04. Când motivul era accesibil, 4,45 față de 4,77, diferență nesemnificativă. Interacțiunea: F(1, 89) = 4,71, p < 0,03. Scala e de la 1 la 7. Nu e un procent de imunitate.",
      status: "mic",
    },
  ],
  prebunking: [
    {
      cite: "Roozenbeek & van der Linden, Palgrave Communications, 2019",
      n: "14.266 de perechi înainte-după, din 43.687 de răspunsuri",
      result:
        "Încrederea în știrile false a coborât de la 2,61 la 2,06, d = −0,52. Știrile reale aproape nu s-au mișcat. Nu a existat grup de control randomizat. Eșantionul s-a oferit singur.",
      status: "ține",
    },
  ],
};
