import type { Entry } from "@/lib/nous/types";

export const part2: Entry[] = [
  {
    id: "obicei",
    domain: "individ",
    node: "str",
    title: "Circuitul obiceiului",
    kicker: "Indiciul pornește, scopul poate fi uitat",
    summary:
      "Un obicei nu e o decizie repetată. E o acțiune scoasă de sub deliberare. Indiciul o pornește chiar dacă scopul original a murit.",
    mechanism:
      "La început acțiunea urmărește rezultatul și se oprește dacă rezultatul nu mai e bun. Cu repetiția în același context, controlul migrează în striatul dorsal și devine insensibil la devalorizare.",
    substrate:
      "Dorsomedial pentru scop, dorsolateral pentru obicei. Prefrontalul poate relua controlul doar înainte ca rutina să pornească.",
    evidence:
      "La animale, antrenamentul lung face apăsarea levierului rezistentă la devalorizare. Ouellette și Wood, 1998: 64 de studii. La fapte zilnice sau săptămânale, în context stabil, comportamentul trecut a prezis viitorul cu beta 0,45, intenția cu 0,27. La fapte anuale, în context instabil, intenția a prezis cu 0,62, comportamentul trecut cu 0,12.",
    signature: "Te trezești la jumătatea gestului. Motivația a fost ocolită.",
    recognize:
      "Dacă schimbarea ține doar cât ești motivat, supraveghezi o rutină, nu ai schimbat un obicei.",
    design:
      "Leagă acțiunea nouă de un indiciu existent. Fă primul pas prea mic ca să ceară decizie. Ca să omori o rutină, schimbă contextul.",
    refuse: "Nu vinde voință oamenilor care trăiesc în același cuib de indicii.",
    limits:
      "Bucla indiciu-rutină-recompensă e utilă și incompletă. Nu orice repetiție devine obicei.",
    tags: ["obicei", "habit", "striatum", "indiciu", "rutina"],
    related: ["rpe", "intentii-implementare", "frictiune"],
    protocols: [
      {
        cite: "Ouellette & Wood, Psychological Bulletin, 1998",
        n: "64 de studii independente",
        result:
          "În context stabil, comportamentul trecut beta 0,45, intenția 0,27. În context instabil, intenția 0,62, comportamentul trecut 0,12.",
        status: "ține",
      },
    ],
  },
  {
    id: "prospect",
    domain: "individ",
    node: "pfc",
    title: "Teoria prospectului",
    kicker: "Kahneman și Tversky, 1979",
    summary:
      "Oamenii evaluează schimbări față de un punct de referință, nu valoarea finală. Pierderile dor mai tare decât bucură câștigurile egale. Probabilitățile mici sunt umflate.",
    mechanism:
      "Când e vorba de câștiguri, preferi de obicei sigurul. Când e vorba de pierderi, uneori riști ca să scapi de o pierdere sigură, dar partea asta iese cel mai slab la repetare. Pierderile cântăresc mai greu decât câștigurile egale. De câte ori mai greu diferă de la un studiu la altul: vezi „Aversiunea la pierdere”. De aceea există și asigurări, și loterii.",
    substrate:
      "Nu există un centru al prospectului. Referința e psihologică și se mută prin încadrare, fără să schimbi matematica. Striatul și prefrontalul medial poartă evaluarea relativă.",
    evidence:
      "Tversky și Kahneman, Science, 1981, problema bolii asiatice. Rama de vieți salvate, N = 152: 72% au ales salvarea sigură a 200. Rama de vieți pierdute, N = 155: 22% au ales moartea sigură a 400, 78% riscul. Aceleași numere, preferințe inversate. Alte echipe au încercat din nou. În 2014, pe 6.271 de oameni, problema bolii a ieșit la fel, cu un efect cam la jumătate. În 2020, pe 4.098 de oameni din 19 țări, întrebările cu bani din 1979 au dat din nou același rezultat în 94% dintre cazuri, de obicei mai slab. Trecerea la risc când e vorba de pierderi a ieșit cel mai greu, iar un studiu din 2019, cu circa 1.800 de oameni (am citit rezumatul), nu a regăsit-o complet.",
    signature:
      "Refuzi un schimb cu valoare așteptată pozitivă doar pentru că există o pierdere pe masă.",
    recognize:
      "Întreabă față de ce zero e măsurată disputa. Adesea zero-ul a fost mutat, nu faptele.",
    design:
      "Încadrează costul inacțiunii fără să minți cifrele. Spune ambele rame când decizia e a omului.",
    refuse: "Nu ascunde rama de pierdere ca să împingi un risc pe care nu ți l-ai asuma.",
    limits:
      "La probleme simple cu bani, trecerea la risc când e vorba de pierderi iese slab sau deloc în multe țări. Teoria descrie laboratorul mai bine decât viața, unde există țeluri și identitate.",
    tags: ["prospect", "kahneman", "tversky", "pierdere", "risc", "referinta"],
    related: ["incadrare", "aversiune-pierdere", "sisteme-duale"],
  },
  {
    id: "incadrare",
    domain: "individ",
    node: "pfc",
    title: "Încadrarea",
    kicker: "Aceeași matematică, altă ramă",
    summary:
      "Descrierea schimbă des alegerea între sigur și risc, chiar și când numerele rămân identice. Rama e punctul de referință pe care îl bagi în calcul fără să-l vezi.",
    mechanism:
      "Rama de câștig îndeamnă la sigur. Rama de pierdere îndeamnă la risc. Ce nu e numit cântărește aproape zero. Traducerea unei rame în alta cere control și dispare sub presiune de timp.",
    substrate:
      "Prefrontalul face traducerea. Cuvintele emoționale modulează insula și amigdala înainte de calcul.",
    evidence:
      "Tversky și Kahneman, Science, 1981. N = 152: 72% au ales programul sigur când rama era de vieți salvate. N = 155: 78% au ales riscul când rama era de vieți pierdute. Levin și colegii au separat rama de risc, rama de atribut și rama de scop. Efectele sunt mai tari când echivalența nu e vizibilă. Alte echipe au încercat din nou, în 2014, pe 6.271 de oameni: rama a schimbat iar alegerea, cu un efect cam la jumătate față de început (d = 0,60, față de 1,13). O sinteză din 2018 (am citit rezumatul) a găsit un efect apropiat, d = 0,52.",
    signature: "Două descrieri ale aceluiași obiect, alese diferit după verb.",
    recognize: "Rescrie propoziția cu semnul schimbat. Dacă preferința se răstoarnă, erai în ramă.",
    design:
      "Alege rama care face vizibil ce omul vrea să vadă la rece. Arată și cealaltă când miza e ireversibilă.",
    refuse:
      "Nu forța un da printr-o ramă de pierdere pe care întrebarea echivalentă nu l-ar primi.",
    limits:
      "Dovezile de aici sunt despre alegerea între o variantă sigură și una riscantă. La mesajele care vor să convingă, „ce câștigi” față de „ce pierzi” schimbă foarte puțin: în jur de d = 0,10. Cine vede ambele rame deodată e mai puțin captiv. Nu e o sentință asupra prostiei.",
    tags: ["incadrare", "framing", "prospect", "limbaj"],
    related: [
      "prospect",
      "sisteme-duale",
      "arhitectura-alegerii",
      "aversiune-pierdere",
      "lei-pe-zi",
      "reducere-in-lei",
    ],
  },
  {
    id: "aversiune-pierdere",
    domain: "individ",
    node: "amy",
    title: "Aversiunea la pierdere",
    kicker: "Să pierzi cântărește mai mult decât să câștigi",
    summary:
      "A renunța la ceva ce ai cântărește mai greu decât a nu obține același lucru. De aceea și o schimbare bună poate părea o amenințare. De câte ori mai greu nu se știe sigur: o sinteză mare spune că de aproape două ori, alta, mai mică, de 1,3 ori. Asta nu înseamnă că un mesaj despre ce pierzi convinge mai bine: comparat cu unul despre ce câștigi, n-a ieșit mai convingător.",
    mechanism:
      "Probabil un lucru devine repede „al meu”. În experimentul cu căni, câteva minute de posesie au ajuns ca oamenii să ceară mult mai mult decât ar fi dat alții pe aceeași cană.",
    substrate:
      "S-au măsurat prețuri, nu creiere: cu cât ar vinde oamenii cana primită și cât ar da pe ea cei care nu o au. Separat, la doi oameni cu amigdala distrusă, ferirea de pierdere la pariuri a scăzut mult (De Martino, Camerer și Adolphs, PNAS, 2010; am citit rezumatul).",
    evidence:
      "Kahneman, Knetsch și Thaler, 1990, experimentul 5: 59 de oameni, 29 de cumpărători și 30 de vânzători. Mediana de vânzare a cănii a fost 5,75 dolari, mediana de cumpărare 2,25. Mediile: 5,78 și 2,21. S-au făcut 6 schimburi din 14,5 așteptate. De câte ori cântărește o pierdere cât un câștig la fel de mare: Brown și colegii, Journal of Economic Literature, 2024, citit pe secțiuni în varianta autorilor, au adunat 607 estimări din 150 de articole. Media e 1,96, cu interval de la 1,82 la 2,10, dar jumătate dintre estimări sunt sub 1,69. Walasek și colegii, Journal of Economic Psychology, 2024 (am citit rezumatul), doar pe alegeri între pariuri și cu date puține și slabe, cum spun ei: 1,31, de la 1,10 la 1,53. La sume mici poate lipsi: în cinci studii cu 2.001 oameni, la sume mici nu s-a văzut, la 40 de dolari abia s-a văzut, iar la 100 a fost mai clară (Zeif și Yechiam, Judgment and Decision Making, 2022; am citit rezumatul). În mesaje n-a ajutat: O’Keefe și Jensen, Communication Yearbook, 2006, citit pe secțiuni, 165 de comparații cu 50.780 de oameni. Mesajele despre ce pierzi n-au convins mai bine decât cele despre ce câștigi, r = 0,016 în favoarea câștigului, diferență nesigură. La fel în cele 25 de comparații din reclame, cu 3.805 oameni: nicio diferență sigură. La sfaturi despre prevenirea bolilor, cele despre câștig au mers chiar mai bine.",
    signature: "Găsești motive să păstrezi lucrul abia după ce l-ai ținut în mână.",
    recognize:
      "Dacă singurul motiv să continui e că ai băgat deja bani sau timp, întreabă-te ce ai alege dacă ai începe azi.",
    design:
      "Spune ce câștigă omul sau ce pierde, după care e mai adevărat și mai ușor de înțeles. Dacă vrei să știi care merge la tine, le probezi pe amândouă în aceleași zile. Lasă o ieșire ușoară, cu retur simplu și spus din timp. Cine știe că poate da înapoi se teme, probabil, mai puțin să încerce.",
    refuse: "Nu spune „e deja al tău” despre ceva ce omul nu are, ca să-l doară renunțarea.",
    limits:
      "Experimentul cu căni e mic, cu obiecte de câțiva dolari. Mărimea diferă mult de la un studiu la altul, iar la sume mici ferirea de pierdere poate lipsi. Uneori refuzul de risc e precauție, nu o greșeală de judecată: ruina reală nu e o cană. Abonamentele plătite degeaba au și altă explicație: uitarea și efortul de a opri. Vezi „Fricțiunea”.",
    tags: ["pierdere", "endowment", "dotare", "status quo", "thaler", "cana"],
    related: [
      "prospect",
      "angajament-prealabil",
      "scarcitate",
      "frictiune",
      "incadrare",
      "pus-deoparte",
    ],
    protocols: [
      {
        cite: "Kahneman, Knetsch & Thaler, J. Political Economy, 1990",
        n: "experimentul 5: 29 de cumpărători și 30 de vânzători",
        result:
          "Mediana de vânzare a cănii a fost 5,75 dolari, mediana de cumpărare 2,25. Mediile: 5,78 și 2,21. S-au făcut 6 schimburi, nu cele 14,5 așteptate.",
        status: "ține",
      },
      {
        cite: "Brown, Imai, Vieider & Camerer, JEL, 2024",
        n: "607 estimări din 150 de articole",
        result:
          "În medie, pierderea cântărește de 1,96 ori cât un câștig la fel de mare, interval 1,82–2,10. Jumătate dintre estimări sunt sub 1,69. O sinteză mai mică, doar pe pariuri, dă 1,31.",
        status: "ține",
      },
      {
        cite: "O’Keefe & Jensen, Communication Yearbook, 2006",
        n: "165 de comparații, 50.780 de oameni",
        result:
          "Mesajul despre ce pierzi n-a convins mai bine decât cel despre ce câștigi: r = 0,016 în favoarea câștigului, diferență nesigură. Nici în cele 25 de comparații din reclame nu s-a văzut o diferență sigură.",
        status: "mort",
      },
    ],
  },
  {
    id: "ancorare",
    domain: "individ",
    node: "pfc",
    title: "Ancorarea",
    kicker: "Primul număr rămâne în calcul",
    summary:
      "Un număr văzut chiar înainte să estimezi ceva trage estimarea spre el, chiar dacă a ieșit la întâmplare. La bani, efectul e mai mic.",
    mechanism:
      "Probabil pornești de la numărul văzut și te oprești prea devreme. Sau numărul îți aduce în minte lucruri care i se potrivesc. În experimentul din 1974 a mers și cu un număr ieșit la ruletă.",
    substrate:
      "Nu e o scanare a creierului. S-au măsurat estimări: procente, distanțe și sume pe care omul le-ar plăti sau le-ar cere.",
    evidence:
      "Tversky și Kahneman, Science, 1974: medianele pentru procentul țărilor africane din ONU au fost 25 și 45, după ancorele 10 și 65. Textul demonstrației nu dă N. La produsul 1×2×…×8, mediana a fost 512 în ordine crescătoare și 2.250 în ordine descrescătoare. Răspunsul corect e 40.320. Nici acolo textul nu dă N. Klein și colab., Social Psychology, 2014: 36 de eșantioane, 6.344 de oameni în tot proiectul. Pe cele patru întrebări de ancorare, efectul ponderat a fost d = 2,42, 2,23, 1,79 și 1,17. Toate cele 36 de eșantioane au ieșit în direcția așteptată. La bani, efectul e mai mic: pe 53 de studii despre cât ai plăti sau cu cât ai vinde, legătura e r = 0,27, interval 0,19–0,34 (Li, Maniadis și Sedikides, Journal of Behavioral and Experimental Economics, 2021).",
    signature: "Prima sumă spusă pare, de acolo înainte, cea normală.",
    recognize:
      "Scrie-ți singur un interval înainte să vezi cifra lor. Dacă apoi îl muți spre ea, te-a tras după ea.",
    design:
      "Prima cifră pe care o arăți să fie adevărată și din aceeași măsură cu prețul tău: varianta mare, costul făcut separat sau, și mai bine, cât îl costă azi pe om problema, socotit cu cifrele lui. O cifră fără legătură nu ajută. La un preț tăiat, legea cere ca prețul vechi să fie, de regulă, cel mai mic preț al tău din ultimele 30 de zile dinaintea reducerii (HG 947/2000, articolul 4¹).",
    refuse:
      "Nu inventa prețuri vechi sau statistici de deschidere ca să muți estimarea. Un preț vechi umflat e și ilegal (HG 947/2000).",
    limits:
      "Cifrele mari vin din întrebări de cultură generală, nu din cumpărături. La bani, efectul e mai mic și diferă mult de la un studiu la altul. O singură încercare pe tine nu dovedește efectul: el se vede între grupuri.",
    tags: ["ancorare", "anchoring", "estimare", "negociere", "tversky"],
    related: [
      "sisteme-duale",
      "disponibilitate",
      "arhitectura-alegerii",
      "pret-taiat",
      "cifra-indrazneata",
      "suta-rotunda",
    ],
    protocols: [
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
      {
        cite: "Li, Maniadis & Sedikides, J. Behavioral and Experimental Economics, 2021",
        n: "53 de studii din 24 de articole",
        result:
          "Între numărul văzut întâi și cât ar plăti sau ar cere omul, legătura medie e r = 0,27, interval 0,19–0,34. E mai mică decât în primele studii și diferă mult de la un studiu la altul. Autorii spun că efectul adevărat poate fi și mai mic.",
        status: "ține",
      },
    ],
  },
  {
    id: "confirmare",
    domain: "individ",
    node: "pfc",
    title: "Biasul de confirmare",
    kicker: "Ipoteza își alege probele",
    summary:
      "O ipoteză activă își strânge dovezile. Contraexemplul devine excepție, zgomot sau atac. Când ipoteza e identitate, standardul de dovadă se dublează.",
    mechanism:
      "Întrebările care caută unde e adevărat sunt mai ușor de generat decât testele care ar putea ucide ipoteza. Pentru ai mei, puțin ajunge. Pentru ceilalți, nimic nu ajunge.",
    substrate:
      "Conflictul dintre fapt și convingere aprinde cingulatul. Respingerea faptului stinge conflictul mai ieftin decât actualizarea modelului.",
    evidence:
      "Wason: oamenii confirmă regula, nu o falsifică. Lord, Ross și Lepper, 1979: aceleași studii polarizează părerile deja formate.",
    signature:
      "Bibliografie într-o singură direcție și surpriză că există oameni informați de cealaltă parte.",
    recognize:
      "Scrie ce observație ți-ar schimba părerea. Dacă nu există, ai o identitate, nu o ipoteză.",
    design: "Dă cuiva sarcina, nu doar dreptul, să omoare ipoteza înainte de concluzie.",
    refuse: "Nu hrăni pe nimeni într-un singur sens și numi asta informare.",
    limits:
      "Perseverența e uneori corectă. Biasul începe când standardul se schimbă după direcție.",
    tags: ["confirmare", "wason", "ipoteza", "polarizare", "lord"],
    related: [
      "ratiune-identitara",
      "predictie",
      "gandire-grup",
      "castigatori-intamplatori",
      "lauda-masinii",
    ],
    protocols: [
      {
        cite: "Lord, Ross & Lepper, JPSP, 1979",
        n: "151 chestionați, 48 în experiment, câte 24",
        result:
          "După dovezi amestecate, susținătorii au raportat că sunt mai în favoarea pedepsei cu moartea, t(23) = 5,07, p < 0,001. Oponenții au raportat că sunt mai puțin, t(23) = −3,34, p < 0,01. După detalii, schimbarea combinată a fost +1,5 și −1,7.",
        status: "contestat",
      },
      {
        cite: "Guess & Coppock, British Journal of Political Science, 2020",
        n: "118 în condiția de dovezi amestecate: 50 susținători, 68 oponenți; textul publicat spune 683 în studiul 3, iar tabelul 7 însumează 686",
        result:
          "Asimilarea părtinitoare s-a reprodus: susținătorii au găsit studiul pro mai bine făcut, diferență 3,24, și mai convingător, 4,10. Fără grup de control, polarizarea nu e demonstrată. Cu doze randomizate, oamenii s-au mutat în direcția dovezii.",
        status: "contestat",
      },
    ],
  },
  {
    id: "disponibilitate",
    domain: "individ",
    node: "hip",
    title: "Euristica disponibilității",
    kicker: "Ce-ți vine ușor pare frecvent",
    summary:
      "Judecăm frecvența după cât de ușor ne vine un exemplu. Ușurința ține de emoție, imagini și recență, nu de rata de bază.",
    mechanism:
      "Memoria nu returnează o bază de date. Știrile schimbă accesibilitatea fără să schimbe frecvența. Riscurile fără imagini sunt subestimate. Emoția și disponibilitatea se hrănesc reciproc.",
    substrate:
      "Hipocampul recuperează exemplare. Amigdala le face mai ușor de chemat data viitoare.",
    evidence:
      "Tversky și Kahneman, Cognitive Psychology, 1973, studiul 3: 152 de oameni. 105 au judecat prima poziție mai probabilă pentru majoritatea literelor K, L, N, R, V. 47 au judecat a treia. Mediana raportului estimat a fost 2:1 pentru fiecare literă, deși toate cinci sunt mai frecvente pe poziția a treia. Lichtenstein și colegii, 1978, experimentul 1: 51 de bărbați și 60 de femei, plus 77 de membre ale Ligii Alegătoarelor. Frecvențele mici au fost supraestimate, cele mari subestimate. Ebersole și colegii, Many Labs 3, 2016: pe 3.088 de oameni, 1.612 au favorizat primul loc, d = 0,09. Originalul fusese d = 0,82.",
    signature: "O anecdotă recentă bate un tabel. Cunosc pe cineva e trăit ca frecvență.",
    recognize:
      "Caută numitorul. De câte ori la mia de ocazii, nu în poveștile pe care le poți spune.",
    design: "Un risc real și invizibil are nevoie de imagine corectă și de cifră, împreună.",
    refuse: "Nu selecta ororile cele mai disponibile ca să umfli un risc mic.",
    limits: "Euristica e bună când lumea, nu un filtru, a scris memoria.",
    tags: ["disponibilitate", "risc", "anecdota", "memorie", "frecventa"],
    related: ["ancorare", "memorie-context", "salienta"],
    protocols: [
      {
        cite: "Tversky & Kahneman, Cognitive Psychology, 1973, studiul 3",
        n: "152",
        result:
          "105 au judecat primul loc mai probabil pentru majoritatea literelor, 47 locul al treilea, p < 0,001. Mediana raportului estimat a fost 2:1 pentru fiecare literă, deși literele stau mai des pe locul al treilea.",
        status: "ține",
      },
      {
        cite: "Lichtenstein, Slovic, Fischhoff, Layman & Combs, JEP: Human Learning and Memory, 1978",
        n: "experimentul 1: 51 de bărbați și 60 de femei, studenți, plus 77 de membre ale Ligii Alegătoarelor",
        result:
          "Oamenii au supraestimat frecvențele mici și le-au subestimat pe cele mari. Corelația dintre raportul judecat și cel real, pe scară log, a fost 0,69 la studenți și 0,75 la ligă.",
        status: "ține",
      },
      {
        cite: "Ebersole et al., Many Labs 3, JESP, 2016",
        n: "3.088 pe judecata de poziție",
        result:
          "1.612 din 3.088 au favorizat primul loc, d = 0,09, interval 0,02–0,16. Originalul fusese d = 0,82. Pe litere, K și L au favorizat primul loc, N locul al treilea, R și V fără diferență.",
        status: "mic",
      },
    ],
  },
  {
    id: "disonanta",
    domain: "individ",
    node: "acc",
    title: "Disonanța cognitivă",
    kicker: "Festinger",
    summary:
      "Când fapta și convingerea se lovesc, convingerea se mută. E mai ieftin decât să te numești omul care a greșit.",
    mechanism:
      "După o alegere grea între opțiuni apropiate, cea aleasă urcă, cea respinsă coboară. Un efort dureros, intrat liber, trebuie să fi meritat. E o reparație a imaginii de agent rațional, nu neapărat o minciună conștientă.",
    substrate:
      "Conflictul seamănă cu semnalul din cingulat, urmat de o reevaluare care liniștește tensiunea. Harta pe creier e mai puțin solidă decât efectul comportamental.",
    evidence:
      "Festinger și Carlsmith, 1959: 71 de studenți, 11 scoși, 20 de oameni în fiecare condiție. Plăcerea sarcinii, de la −5 la +5, a fost −0,45 în control, +1,35 după un dolar și −0,05 după 20 de dolari. Brehm, 1956: 225 de studente înscrise. În celula de disonanță mare fără informație, N = 27, obiectul respins a scăzut cu 0,66. La cadou, N = 30, nota corectată a rămas 0,00; nota brută a coborât cu 0,40.",
    signature: "Entuziasmul pentru o decizie proastă crește exact după ce ieșirea s-a închis.",
    recognize:
      "Dacă lauda crește după ireversibilitate, s-a închis disonanța, nu s-a descoperit valoarea.",
    design:
      "Ține deciziile reversibile cât timp înveți. Reversibilitatea reduce nevoia de a te minți că ai ales perfect.",
    refuse:
      "Nu forța un compromis murdar mic ca să obligi omul să-și rescrie valorile în jurul lui.",
    limits: "Sub constrângere clară, am fost obligat ajunge ca explicație și disonanța scade.",
    tags: ["disonanta", "festinger", "brehm", "alegere", "justificare", "1956"],
    related: ["conflict-acc", "consistenta", "confirmare"],
  },
  {
    id: "reglare-emotie",
    domain: "individ",
    node: "pfc",
    title: "Reglarea emoției",
    kicker: "Gross · reevaluare, nu față împietrită",
    summary:
      "Emoția se schimbă mai bine la început: ce situație alegi și cum o citești. Reprimarea expresiei, la final, lasă corpul aprins.",
    mechanism:
      "Selecție, modificare, atenție, reevaluare, apoi modularea răspunsului. Reevaluarea scade experiența. Suprimarea păstrează activarea și strică memoria și relația. Emoția e o evaluare rapidă a unui scop.",
    substrate:
      "Reevaluarea recrutează prefrontalul, care modulează amigdala. Suprimarea e un efort de a nu arăta, cu cost autonom.",
    evidence:
      "Gross, 1998: 127 de studenți au început, 7 au cerut oprirea filmului, 120 analizați, câte 40. Reevaluarea a scăzut dezgustul simțit față de vizionare, t(77) = 2,2. Suprimarea nu, t(78) = 0,8, și a urcat activarea simpatică. Unde norma culturală cere față liniștită, suprimarea costă mai puțin social.",
    signature: "Față calmă, corp treaz, iritare care iese în altă parte.",
    recognize: "Dacă singura unealtă e să nu se vadă, emoția decide pe dedesubt.",
    design: "Numeste emoția și scopul ei, apoi schimbă interpretarea sau situația.",
    refuse: "Nu cere suprimarea ca profesionalism. Pierzi informația și păstrezi alarma.",
    limits:
      "Furia la o nedreptate reală e informație. A o dizolva prea devreme poate fi complicitate.",
    tags: ["emotie", "gross", "reevaluare", "suprimare", "reglare"],
    related: ["interoceptie", "salienta", "control-executiv", "plangere-ascultata"],
    protocols: [
      {
        cite: "Gross, JPSP, 1998",
        n: "120 analizați, câte 40; 127 au început, 7 excluși",
        result:
          "Reevaluarea a scăzut dezgustul simțit față de simpla vizionare, t(77) = 2,2, p < 0,05. Suprimarea nu, t(78) = 0,8. Suprimarea a urcat activarea simpatică.",
        status: "ține",
      },
      {
        cite: "Webb, Miles & Sheeran, Psychological Bulletin, 2012",
        n: "306 comparații experimentale",
        result:
          "Schimbarea cognitivă a avut d+ = 0,36. Desfășurarea atenției, d+ = 0,00. Modularea răspunsului, d+ = 0,16. Reevaluarea stimulului, d+ = 0,36. Luarea perspectivei, d+ = 0,45. Suprimarea expresiei, d+ = 0,32.",
        status: "ține",
      },
    ],
  },
  {
    id: "atasament",
    domain: "individ",
    node: "amy",
    title: "Atașamentul",
    kicker: "Bowlby · Ainsworth",
    summary:
      "Atașamentul e o predicție: când sunt în dificultate, celălalt se apropie, trebuie să mă descurc singur, sau ambele, imprevizibil.",
    mechanism:
      "Sensibilitatea repetată învață o bază sigură. Distanța învață să nu ceri. Imprevizibilul învață să ceri tare și să nu te liniștești. La adult, aceleași politici apar în cuplu și față de autoritate.",
    substrate:
      "Nu e o pată. Saliență, oxitocină, vasopresină, prefrontal, memorie relațională. Un stil e o politică învățată, nu o leziune.",
    evidence:
      "Situația stranie. Hazan și Shaver la adulți. Longitudinalele arată continuitate fără destin: o relație sigură ulterioară poate actualiza așteptarea.",
    signature: "Sub stres, unii dispar, alții urmăresc, alții cer și se potolesc.",
    recognize:
      "Retragerea nu e lipsă de iubire, iar intensitatea nu e dovada ei. Sunt strategii de proximitate.",
    design: "Siguranța vine din răspunsuri repetate și previzibile, nu din discursuri.",
    refuse: "Nu folosi frica de abandon ca instrument.",
    limits:
      "Etichetele populare sunt grosiere. Un stil nu scuză cruzimea și nu se pune dintr-o ceartă.",
    tags: ["atasament", "bowlby", "ainsworth", "relatie", "siguranta"],
    related: ["reglare-emotie", "salienta", "sine-narativ"],
    protocols: [
      {
        cite: "Madigan, Fearon, van IJzendoorn et al., Psychological Bulletin, 2023",
        n: "285 de studii, 20.720 de diade",
        result:
          "Distribuția globală a Situației stranii: 51,6% sigur, 14,7% evitant, 10,2% rezistent, 23,5% dezorganizat.",
        status: "ține",
      },
    ],
  },
  {
    id: "memorie-falsa",
    domain: "individ",
    node: "hip",
    title: "Memoria falsă",
    kicker: "Loftus",
    summary:
      "Poți fi sincer, detaliat și greșit. Încrederea nu certifică amintirea. Întrebarea, imaginea și acordul celorlalți intră în reconstrucție.",
    mechanism:
      "Informația de după eveniment se amestecă în episod. Imaginarea repetată crește familiaritatea, citită apoi ca amintire. Sursa se pierde separat de conținut.",
    substrate:
      "Hipocampul leagă, nu ștampilează adevărul. Monitorizarea sursei e prefrontală și cedează când atenția e ocupată.",
    evidence:
      "Loftus: felul în care e pusă întrebarea schimbă relatarea. O întâmplare inventată prinde la o minoritate, prin sugestie repetată, destul de mare cât să conteze: în opt studii adunate în 2017, 30,4% din 423 de relatări au ajuns amintiri false, iar în alte 23% omul a acceptat într-o măsură întâmplarea. Alt grup a încercat din nou, în 2023, pe 123 de oameni, cu povestea copilului pierdut în mall: cercetătorii au numărat 35% amintiri false, dar, întrebați direct, doar 14% dintre oameni au spus că își amintesc. Că se poate întâmpla e sigur; cât de des, depinde de cine judecă. În 10 țări, în 2018, mulți au dat la test răspunsuri pe care le auziseră doar de la cel cu care vorbiseră.",
    signature:
      "Detalii senzoriale adăugate pe parcurs și certitudine care crește după repovestire.",
    recognize: "Întreabă de sursă înainte de detalii. Ce ai aflat mai târziu.",
    design:
      "Consemnează înainte de discuția comună. Discuția aliniază amintirile și fabrică convergență.",
    refuse: "Nu sugera un vinovat și apoi cere căutarea până îl găsește.",
    limits: "Memoria reconstructivă nu face relatările inutile. Face procedura parte din probă.",
    tags: ["memorie falsa", "loftus", "sugestie", "martor"],
    related: ["memorie-context", "reconsolidare", "conformitate"],
  },
  {
    id: "intentii-implementare",
    domain: "individ",
    node: "pfc",
    title: "Intenții de implementare",
    kicker: "Gollwitzer · dacă, atunci",
    summary:
      "Vreau să mă mișc pierde în fața zilei. Dacă e marți seara, atunci pantofii sunt la ușă predă controlul unui indiciu.",
    mechanism:
      "Dacă-atunci leagă un indiciu concret de un răspuns. La apariția indiciului, răspunsul pornește cu mai puțină deliberare. Funcționează când obstacolul e uitarea sau un moment previzibil, nu lipsa de pricepere, și doar dacă scopul e chiar al omului.",
    substrate:
      "Planul e prefrontal. Execuția legată de indiciu depinde mai puțin de memoria de lucru și mai mult de asocierea striată.",
    evidence:
      "Gollwitzer și Sheeran, 2006: 94 de teste independente, 8.461 de participanți, d = 0,65, interval 0,60–0,70. Planul ajută un scop deja format. Nu creează scopul.",
    signature: "Nu m-am motivat. Am făcut-o când a venit momentul.",
    recognize: "Voi face mai mult nu are indiciu. Marți, la opt, o pagină are.",
    design: "Indiciu care chiar se întâmplă, răspuns sub două minute, obstacol scris dinainte.",
    refuse: "Nu pune dacă-atunci pe voința altuia. Devine o lesă elegantă.",
    limits: "Nu înlocuiește resursele. Un plan perfect pe patru ore de somn rămâne o glumă.",
    tags: ["implementare", "gollwitzer", "plan", "scop", "obicei"],
    related: ["obicei", "control-executiv", "angajament-prealabil", "reamintirile"],
    protocols: [
      {
        cite: "Gollwitzer & Sheeran, Adv. Exp. Soc. Psychol., 2006",
        n: "94 de teste, 8.461 de participanți",
        result: "d = 0,65, interval 0,60–0,70, pe atingerea scopului. Efect mediu spre mare.",
        status: "ține",
      },
    ],
  },
  {
    id: "atribuire",
    domain: "individ",
    node: "dmn",
    title: "Eroarea de atribuire",
    kicker: "Ross · caracterul lor, situația mea",
    summary:
      "La alții vedem personalitatea. La noi vedem contextul. Judecata morală devine rapidă și adesea nedreaptă.",
    mechanism:
      "Eticheta de caracter e fluentă. Simularea constrângerilor cere efort. În grup, ai noștri au motive, ceilalți au natură.",
    substrate:
      "Mentalizarea folosește joncțiunea temporo-parietală și rețeaua implicită. Sub amenințare, simularea se scurtează și rămâne eticheta.",
    evidence:
      "Jones și Harris, 1967: un eseu impus e tot atribuit parțial autorului. Ross, Amabile și Steinmetz, 1977: 18 perechi de bărbați și 18 de femei. În condiția experimentală, concurentul s-a notat 41,3 și l-a notat pe cel care punea întrebările 66,8. Cel care întreba s-a notat 53,5 și l-a notat pe concurent 50,6. Efectul e real, mai modest decât legenda, și variază cultural.",
    signature: "O propoziție despre caracter unde încăpea una despre presiune.",
    recognize:
      "Întreabă în ce situație ar face și un om ca mine același lucru. A explica nu înseamnă a ierta.",
    design: "Schimbă indiciile, norma, oboseala, frica. Dacă fapta se schimbă, cauza era în câmp.",
    refuse: "Nu lipi un viciu de o categorie ca să nu-i mai vezi condițiile.",
    limits: "Situația nu anulează responsabilitatea. Uneori dispoziția chiar e stabilă.",
    tags: ["atribuire", "ross", "situatie", "caracter"],
    related: ["identitate-sociala", "sine-narativ", "spectator"],
    protocols: [
      {
        cite: "Ross, Amabile & Steinmetz, JPSP, 1977, experimentul 1",
        n: "18 perechi de bărbați și 18 de femei; în condiția experimentală, 24 pe rol",
        result:
          "După joc, concurentul s-a notat 41,3 și l-a notat pe cel care întreba 66,8. Cel care întreba s-a notat 53,5 și l-a notat pe concurent 50,6. În control, concurentul l-a notat pe cel care întreba 50,3.",
        status: "ține",
      },
      {
        cite: "Jones & Harris, JESP, 1967, experimentul 1",
        n: "51: 36 bărbați și 15 femei",
        result:
          "Pe o scală de la 10 la 70, eseul pro scris la alegere a fost citit ca 59,62 (N=13). Același sens, fără alegere, a rămas la 44,10 (N=10). Eseul contra: 17,38 la alegere (N=13) și 22,87 fără alegere (N=15).",
        status: "ține",
      },
      {
        cite: "Klein et al., Many Labs 2, Advances in Methods and Practices in Psychological Science, 2018",
        n: "7.197",
        result:
          "Eseul pro atribuit a fost citit ca atitudine 10,98, eseul contra 4,45, d = 1,82, interval 1,76–1,87. Articolul publicat dă, pentru studiul țintă, d = 2,47 la americani (10,82 față de 3,30) și d = 0,74 la japonezi (9,27 față de 7,02), p = 0,069.",
        status: "ține",
      },
    ],
  },
];
