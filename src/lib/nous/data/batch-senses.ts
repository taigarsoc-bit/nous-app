import type { Entry } from "@/lib/nous/types";

// Culoare, muzică, voce, privire și formă.
export const batchSenses: Entry[] = [
  {
    id: "paleta-de-culori",
    domain: "strategie",
    node: "amy",
    title:
      "Culorile au cam același înțeles în multe țări, dar schimbarea lor n-a mișcat încasările",
    kicker: "Jonauskaite et al., Psychological Science, 2020 · Jonauskaite & Mohr, 2025",
    summary:
      "Oamenii din zeci de țări leagă culorile de emoții cam la fel: galbenul de bucurie, negrul de tristețe. Nu s-a arătat însă că simt emoția aceea când văd un buton sau o reclamă. Iar în 81 de teste pe site-uri de vânzări, schimbarea culorilor a lăsat încasările, în medie, la fel. Alege culori care se văd și arată produsul cum e, apoi treci la altceva.",
    mechanism:
      "Culoarea e probabil un semn pe care îl învățăm cu toții: îl folosim ca să vorbim despre stări, de aceea ne înțelegem. Când vrei să cumperi, te uiți însă la produs, la preț și la încredere, iar un semn atât de vag nu are ce să schimbe. Partea despre cumpărat e presupunerea noastră; testele au numărat banii, nu gândurile.",
    substrate:
      "Nu e un scaner. În studiul cu 30 de țări, oamenii au spus ce emoții se potrivesc cu nume de culori. În testele de pe site-uri s-au numărat încasările pe vizitator.",
    evidence:
      "Jonauskaite și colab., Psychological Science, 2020, 31:1245–1260 (am citit rezumatul): 4.598 de oameni din 30 de țări, vorbitori a 22 de limbi, au legat 12 nume de culori de 20 de emoții. Răspunsurile seamănă mult de la o țară la alta (r = 0,88), și mai mult între vecini sau limbi apropiate. Jonauskaite și Mohr, Psychonomic Bulletin & Review, 2025, 32:1457–1486, citit pe secțiuni: 132 de articole, 42.266 de oameni din 64 de țări. Galbenul și portocaliul merg cu emoții plăcute și vii; albastrul, verdele și albul, cu unele plăcute și liniștite; griul și negrul, cu unele neplăcute; roșul, cu unele puternice, și bune, și rele. Autoarele scriu că rămâne de văzut dacă legătura ajunge să fie și simțită, în situații anume. Browne și Swarbrick Jones, Qubit, 2017, citit: din peste 6.700 de teste pe site-uri de cumpărături și călătorii, 81 au schimbat culori. Venitul pe vizitator: 0,0% în medie (de la −0,5% la +0,6%). Qubit vindea astfel de teste; metoda a fost verificată de PwC. Ce face culoarea destul de sigur: pozele color de peisaje s-au recunoscut cu 5–10% mai bine decât cele alb-negru, dar nu și când culorile erau false (Wichmann, Sharpe și Gegenfurtner, JEP: LMC, 2002, am citit rezumatul).",
    signature: "„Fă butonul roșu. Roșul vinde.”",
    recognize:
      "Cineva alege culorile după un tabel: albastru pentru încredere, verde pentru liniște. Întreabă-l ce s-a numărat acolo: ce spun oamenii despre un cuvânt sau ce au cumpărat.",
    design:
      "Pe pagina produsului, butonul să iasă din fundal, oricare i-ar fi culoarea. Proba noastră: fă o captură, treci-o în alb-negru și vezi dacă butonul și produsul se mai despart de fundal. Dacă nu, schimbă fundalul. În reclamă și în clip, arată produsul în culorile lui firești, la lumina zilei, fără filtre care le schimbă. De înțelesul culorii ține cont doar ca să nu se bată cu mesajul. Apoi alege un aspect și rămâi la el, cum recomandă și autorii testelor, iar timpul pune-l în ofertă.",
    refuse:
      "Nu face produsul să pară altfel colorat decât e. O imagine care induce în eroare despre caracteristicile lui e acțiune înșelătoare: Legea 363/2007, articolul 6.",
    limits:
      "Zero în medie nu înseamnă că nicio culoare n-a contat vreodată: un buton pe care nu-l vezi e o greșeală și merită reparat. Testele vin de la o firmă care le vindea, iar raportul nu spune ce culori s-au încercat. Întrebările au fost despre nume de culori, nu despre reclame; n-am putut verifica dacă România era printre cele 30 de țări. N-am căutat cum schimbă culoarea părerea despre o marcă.",
    tags: ["paleta", "cromatica", "jonauskaite", "mohr"],
    related: [
      "cincizeci-de-milisecunde",
      "marime-si-centru",
      "experimente-nereusite",
      "procente-din-neant",
    ],
    protocols: [
      {
        cite: "Jonauskaite et al., Psychological Science, 2020",
        n: "4.598 de oameni din 30 de țări",
        result:
          "Legăturile dintre culori și emoții seamănă mult de la o țară la alta: 0,88, unde 1 înseamnă la fel. S-au judecat nume de culori, nu reclame.",
        status: "ține",
      },
      {
        cite: "Browne & Swarbrick Jones, Qubit, 2017, testele cu schimbări de aspect",
        n: "81 de teste cu culori, pe site-uri de vânzări",
        result:
          "Venitul pe vizitator nu s-a mișcat: 0,0% în medie, între −0,5% și +0,6%. Raportul e al unei firme care vinde astfel de teste.",
        status: "mic",
      },
    ],
  },
  {
    id: "procente-din-neant",
    domain: "strategie",
    node: "pfc",
    title: "„90% din decizie e culoarea”: n-am găsit pe nimeni care să fi măsurat asta",
    kicker: "Hagen, insights4print, 2019 · Levine, CogDogBlog, 2022",
    summary:
      "Cifrele celebre despre culori și poze n-au, din câte am găsit, un studiu în spate. „62–90% din prima judecată vine din culoare” duce la un institut al cărui studiu nu l-am găsit. „Culoarea crește recunoașterea mărcii cu 80%” nu e în lucrările invocate. „Pozele se văd de 60.000 de ori mai repede decât textul” duce la o reclamă din 1982. Ce s-a măsurat cu adevărat e mult mai modest.",
    mechanism:
      "O cifră exactă arată a dovadă. Cine o repetă trimite la cel dinaintea lui, nu la măsurătoare, iar după câteva copieri nu mai întreabă nimeni. Așa pare să se fi întâmplat aici; drumul l-au refăcut doi oameni care au căutat îndelung sursa.",
    substrate:
      "Nu e un studiu pe oameni. E o căutare prin surse: cine spune cifra, la ce trimite și ce scrie acolo.",
    evidence:
      "„Circa 62–90% din evaluare se bazează doar pe culori” stă scris ca un fapt în rezumatul unui articol de sinteză: Singh, Management Decision, 2006, 44:783–789 (am citit rezumatul). Colorcom, o firmă de consultanță în culori, dă aceeași cifră pe seama unui „Institute for Color Research”, fără lucrare. Tot pe pagina ei, „84,7%” e altceva: atâția oameni întrebați de un târg de culoare din Seul au spus că, la cumpărare, culoarea cântărește peste jumătate. E o părere, nu o măsurătoare. Cei 80%: Hagen, insights4print, 2019, actualizat în 2026, citit. A cerut lucrările cercetătoarei căreia i se pun în seamă, iar cifra nu era în niciuna. Cea mai veche urmă pe care a găsit-o e un pliant de reclamă Xerox. O firmă care repeta cifra i-a scris că ar veni de la Carlton Wagner, directorul unui institut pentru cercetarea culorii, dar că încă nu găsise studiul. Într-un raport al lui Wagner din 1988, procentul era altul: 60. Cele 60.000 de ori: Levine, CogDogBlog, 2022, citit. Urma trece printr-o broșură 3M despre prezentări, fără dovadă, și se oprește la un material publicitar din Business Week, 1982. Un cercetător de la Minnesota, invocat uneori drept sursă, a răspuns că studiul lui n-avea legătură cu viteza vederii (citat la PolicyViz). Nici tabelul cu „atât la sută ținem minte din ce citim, atât din ce facem” nu stă mai bine: e criticat din 1971 încoace (Subramony și colab., Educational Technology, 2014, am citit rezumatul). Ce s-a măsurat: pozele color s-au recunoscut cu 5–10% mai bine decât cele alb-negru (Wichmann și colab., 2002, am citit rezumatul).",
    signature: "„E dovedit științific: 90% e culoarea.”",
    recognize:
      "O cifră mare despre culori, poze sau creier, cu „studiile arată” în loc de un nume. Întreabă cine a măsurat, pe câți oameni și unde se citește.",
    design:
      "În reclamă, în clip sau în prezentarea pentru un client, pune doar cifre la care poți arăta sursa. Înainte să repeți una, caut-o împreună cu numele autorului; dacă după zece minute dai numai de bloguri care se citează între ele, las-o. Spune în loc ce ai numărat tu: ce variantă a adus mai multe comenzi, în aceleași zile. Vrei să știi cât contează o poză sau o culoare la tine? Arată două variante deodată. Regula celor zece minute e a noastră.",
    refuse:
      "Nu pune o cifră fără sursă ca să vinzi un produs sau un serviciu. Dacă laudă rezultatele lui și e falsă, e acțiune înșelătoare: Legea 363/2007, articolul 6.",
    limits:
      "N-am găsit nu înseamnă că nu există: poate un raport vechi zace undeva. Căutările sunt ale unor autori de blog; am deschis paginile lor, nu și toate lucrările despre care vorbesc. Că aceste cifre cad nu înseamnă că imaginea și culoarea nu contează: pozele chiar se țin minte mai bine decât cuvintele.",
    tags: ["infografic", "statistici", "hagen", "singh"],
    related: ["fara-buton-de-cumparare", "paleta-de-culori", "poza-memorabila", "protocol-mituri"],
    protocols: [
      {
        cite: "Hagen, insights4print, 2019",
        n: "cele două lucrări invocate, din 1990 și 2000",
        result:
          "„Culoarea crește recunoașterea mărcii cu 80%” nu e în niciuna. Erau despre culoarea din texte și grafice. Urma cea mai veche e un pliant de reclamă.",
        status: "mort",
      },
      {
        cite: "Singh, Management Decision, 2006",
        n: "nu e un experiment cu N citit aici. Articol de sinteză; am citit rezumatul",
        result:
          "„Circa 62–90% din evaluare se bazează doar pe culori” stă scris ca un fapt. O firmă dă aceeași cifră pe seama unui institut, fără lucrare.",
        status: "mort",
      },
      {
        cite: "Levine, CogDogBlog, 2022",
        n: "nu e un experiment cu N citit aici. Zece ani de căutat sursa unei cifre",
        result:
          "„De 60.000 de ori mai repede decât textul” duce la o broșură și la un material publicitar din 1982, nu la o măsurătoare.",
        status: "mort",
      },
    ],
  },
  {
    id: "mitul-stacojiu",
    domain: "strategie",
    node: "str",
    title:
      "Roșul nu te face sigur mai atrăgător: în testele cu planul scris dinainte, efectul aproape dispare",
    kicker: "Lehmann, Elliot & Calin-Jageman, Evolutionary Psychology, 2018",
    summary:
      "Adunate, studiile arată că oamenii în roșu sau pe fundal roșu par doar cu foarte puțin mai atrăgători. În cele cu planul depus dinainte, aproape nimic nu mai rămâne. Sinteza e semnată și de unul dintre cei care au propus ideea. Nici nouă refaceri ale unor studenți, cu 640 de oameni, n-au văzut vreo diferență. O rochie sau un chenar roșu nu ține loc de o poză bună.",
    mechanism:
      "Ideea era că roșul duce cu gândul la dragoste și apropie. Poate există un sâmbure adevărat în unele condiții. La femeile care notau bărbați, datele arată însă semnul obișnuit al studiilor nereușite rămase în sertar. Probabil primele rezultate au fost umflate de grupurile mici.",
    substrate:
      "Nu e un scaner. Oamenii au văzut poza cuiva, cu roșu sau cu altă culoare pe haină ori pe fundal, și au dat o notă. Nu s-au numărat apăsări, mesaje sau cumpărături.",
    evidence:
      "Lehmann, Elliot și Calin-Jageman, Evolutionary Psychology, 2018, 16(4), citit pe secțiuni. Bărbați care notează femei: d = 0,26 [0,12; 0,40], 45 de comparații, 2.961 de oameni; fără un studiu cu efect neobișnuit de mare, 0,19 [0,09; 0,29]. Femei care notează bărbați: d = 0,13 [0,01; 0,25], 36 de comparații, 2.739 de oameni, cu semne că lipsesc studii nereușite. În studiile cu planul scris dinainte: 0,10 la bărbați și −0,10 la femei. Cu anii, efectele găsite au scăzut. Autorii n-au căzut de acord ce înseamnă asta. Doi scriu că efectul adevărat e foarte mic, poate inexistent. Elliot, care propusese ideea, vede la bărbați un efect mic, dar sigur, și cere studii mai grijulii cu redarea culorii. Wagge și colab., Collabra: Psychology, 2019, 5:5 (am citit rezumatul): nouă refaceri făcute de studenți, cu planul depus dinainte, 640 de oameni; o parte par să fie și în sinteză. Cât de atrăgător pare un bărbat într-o poză cu chenar roșu: diferență de −0,07 puncte [−0,31; 0,16].",
    signature: "„Pune-ți ceva roșu, roșul atrage.”",
    recognize:
      "Un sfat despre roșu care se oprește la „e știință”. Sau o copertă de clip unde fundalul, haina și săgeata sunt toate roșii.",
    design:
      "Alege culoarea hainei și a fundalului după cât de bine se vede omul, nu după faima roșului. La coperta unui clip, la o poză de profil și la o reclamă cu un om, fă două variante care diferă numai prin culoare și arată-le în aceleași zile. Dacă diferența e mică, păstreaz-o pe cea care ți se potrivește. Roșul folosește-l pentru un singur lucru, cel care trebuie văzut întâi. Sunt sfaturile noastre; studiile au cerut doar note.",
    refuse:
      "Nu vinde o haină, un ruj sau o ședință foto cu „roșul te face irezistibil, e dovedit”. O promisiune falsă despre ce face produsul e acțiune înșelătoare: Legea 363/2007, articolul 6.",
    limits:
      "Sunt note date unor poze, nu întâlniri și nici apăsări pe o copertă. Rezultatele diferă mult între ele, așa că în unele condiții roșul ar putea conta. Cele mai multe grupuri erau formate mai ales din oameni albi. N-am găsit un test cu roșu la coperta unui clip.",
    tags: ["red-romance", "lehmann", "wagge", "stacojiu"],
    related: ["paleta-de-culori", "protocol-replicare", "momeala-sexuala"],
    protocols: [
      {
        cite: "Lehmann, Elliot & Calin-Jageman, Evolutionary Psychology, 2018",
        n: "81 de comparații, 5.700 de oameni",
        result:
          "Efect mic la bărbați (0,26) și foarte mic la femei (0,13). În studiile cu planul scris dinainte: 0,10 și −0,10.",
        status: "contestat",
      },
      {
        cite: "Wagge et al., Collabra: Psychology, 2019",
        n: "640 de oameni, nouă refaceri",
        result:
          "Chenarul roșu n-a schimbat nota dată bărbaților din poze: −0,07 puncte, interval de la −0,31 la 0,16.",
        status: "contestat",
      },
    ],
  },
  {
    id: "trucuri-retestate",
    domain: "strategie",
    node: "pfc",
    title: "Trucuri celebre cu formă, culoare și greutate n-au mai ieșit la refacere",
    kicker: "Motoki & Iseki, Frontiers in Communication, 2022 · Ebersole et al., 2016",
    summary:
      "Produsul întors spre mâna cu care îl iei, culoarea tare care îl face să pară mai mare, sigla rotundă care promite confort: refăcute pe 823 de oameni din Japonia, n-au mai avut efectul promis. Nici foaia pusă pe un suport greu n-a făcut întrebarea să pară mai importantă, la peste 2.000 de studenți. Din zece idei încercate în Japonia au ținut două, despre sunetul numelor.",
    mechanism:
      "Cinci dintre cele șapte experimente despre imagini avuseseră sub o sută de oameni. Cu atât de puțini, un câștig iese ușor din întâmplare, iar cel care se publică e tocmai acela. Se poate și ca unele să meargă doar la publicul sau în condițiile de atunci. Pentru fiecare în parte, nu știm.",
    substrate:
      "Nu e un scaner. Oamenii au văzut imagini de produse și de sigle și au dat note: cât de mare pare, cât le place, dacă l-ar cumpăra. Nu s-au numărat vânzări.",
    evidence:
      "Motoki și Iseki, Frontiers in Communication, 2022, 7:1048896, citit pe secțiuni: zece experimente cunoscute despre simțuri, refăcute cu planul scris dinainte, pe internet, cu 823 de japonezi. Au ieșit două, despre sunetul numelor, cu efecte cam pe jumătate. Din cele șapte despre imagini, niciunul; originalele avuseseră între 37 și 194 de oameni. Produsul întors spre mâna dominantă (Elder și Krishna, 2012): dorința de cumpărare 3,39 față de 3,36, p = 0,79. Culoarea tare (Hagtvedt și Brasel, 2017): mărimea ghicită 15,46 față de 15,42, p = 0,76, deși oamenii au spus că le atrage mai mult atenția, 5,30 față de 4,75. Sigla rotundă sau colțuroasă: confort 5,33 și 5,34. N-au ieșit nici mâncarea sănătoasă pusă în stânga, nici vechiul în stânga și noul în dreapta, nici sigla care pare în mișcare, nici mai multe bucăți desenate pe pachet. Greutatea: Many Labs 3 (Ebersole și colab., 2016; am citit fișa FORRT), 2.285 de oameni: importanța, 6,16 cu suportul greu și 6,14 cu cel ușor, d = 0,03 [−0,06; 0,11]. Altă refacere, din 2015, dăduse rezultate amestecate. Rabelo și colab., PLOS ONE, 2015, citit pe secțiuni: trei încercări în Brazilia, cu 56, 96 și 100 de oameni, nimic, plus semne că studiile nereușite n-au fost publicate.",
    signature: "„Întoarce cana cu toarta spre dreapta și vinzi mai mult.”",
    recognize:
      "Un sfat foarte precis, cum e „toarta la dreapta” sau „sigla rotundă”, cu un singur studiu în spate. Întreabă dacă l-a mai refăcut cineva.",
    design:
      "Nu-ți muta pozele după trucuri de felul ăsta. În reclamă, întoarce produsul așa cum se vede mai bine ce e, iar în clip arată-l folosit. Dacă vrei totuși să încerci unul, fă-l ieftin: aceeași reclamă, două poze, aceleași zile, și notează și rezultatul zero. Culoarea tare păstreaz-o pentru locul unde vrei privirea; partea asta a ieșit și la refacere. Nu plăti un dosar sau o carte de vizită mai grea ca să pari mai important. Sfaturile sunt ale noastre; din studii vine doar că trucurile n-au mai ieșit.",
    refuse:
      "Nu vinde unui client „psihologia siglei” ca pe un fapt dovedit. Și nu folosi o poză care face produsul să pară mai mare decât e: Legea 363/2007, articolul 6.",
    limits:
      "Pentru trucurile din imagini e o singură refacere, pe alt public și în alte condiții decât originalele; autorii spun și ei că n-au făcut copii exacte. Un truc poate ține în altă parte. La mâncare, alte experimente au găsit că ambalajul mai greu face produsul mai dorit (Kampfer și colab., PLOS ONE, 2017, am citit rezumatul). Nu înseamnă că forma sau culoarea nu contează deloc, ci că nu te poți baza pe un singur studiu mic.",
    tags: ["motoki", "iseki", "hagtvedt", "jostmann", "rabelo"],
    related: ["protocol-replicare", "produs-in-mana", "paleta-de-culori", "muchii-curbe"],
    protocols: [
      {
        cite: "Motoki & Iseki, Frontiers in Communication, 2022",
        n: "823 de oameni din Japonia, zece experimente refăcute",
        result:
          "Au ieșit două din zece, amândouă despre sunetul numelor. Niciunul despre formă, culoare, poziție sau mișcare în imagine.",
        status: "contestat",
      },
      {
        cite: "Ebersole et al., Many Labs 3, JESP, 2016, suportul greu",
        n: "2.285 de oameni, în mai multe laboratoare",
        result:
          "Întrebarea a părut la fel de importantă cu suportul greu și cu cel ușor: 6,16 și 6,14. Am citit fișa din atlasul FORRT.",
        status: "mort",
      },
      {
        cite: "Rabelo et al., PLOS ONE, 2015",
        n: "56, 96 și 100 de oameni, trei încercări",
        result:
          "Greutatea ținută în mână n-a schimbat judecata. Studiile publicate înainte arată semne că lipsesc cele nereușite.",
        status: "mort",
      },
    ],
  },
  {
    id: "font-chinuit",
    domain: "strategie",
    node: "pfc",
    title: "Un font greu de citit nu te face să gândești mai bine și nici să ții minte mai mult",
    kicker: "Meyer et al., J. Experimental Psychology: General, 2015 · Taylor et al., Memory, 2020",
    summary:
      "Ideea că literele greu de citit îl fac pe om mai atent a căzut: pus la un loc cu 16 încercări de a-l repeta, studiul celebru n-a mai arătat niciun efect. Nici fontul Sans Forgetica, făcut anume ca să ții minte, n-a ajutat, iar uneori a încurcat. Ce rămâne sigur e că oamenii răspund puțin mai încet. Dacă vrei atenție, cere-o în cuvinte.",
    mechanism:
      "Părea logic: dacă e greu de citit, încetinești și te gândești mai bine. Probabil însă efortul se duce pe descifrat literele, nu pe înțeles. E o presupunere; ce s-a văzut e că răspunsurile nu s-au îmbunătățit.",
    substrate:
      "Nu e un scaner. S-au numărat răspunsurile corecte la probleme cu capcană, timpul de răspuns și ce au ținut minte oamenii.",
    evidence:
      "Meyer, Frederick și colab., Journal of Experimental Psychology: General, 2015, 144:e16–e30 (am citit rezumatul): experimentul celebru plus 16 încercări de a-l repeta. Niciun efect asupra problemelor rezolvate, oricât de pricepuți erau oamenii și oriunde s-a dat testul. Fontul greu a lungit doar puțin timpul de răspuns. Sirota, Theodoropoulou și Juanchich, Thinking & Reasoning, 2020, 27:142–159 (am citit rezumatul): 310 oameni, niciun ajutor; sinteza adusă la zi, 18 studii, g = −0,01 [−0,05; 0,03]. În schimb, rugămintea de a citi atent și de a te gândi bine a crescut mult răspunsurile corecte la problemele din cuvinte (311 oameni). Taylor și colab., Memory, 2020, 28:850–857 (am citit rezumatul): patru experimente cu Sans Forgetica față de Arial. A părut mai greu de citit, dar s-a ținut minte la fel sau mai prost.",
    signature: "„L-am scris cu un font ciudat, ca să fie atenți.”",
    recognize:
      "Un titlu cu litere tremurate, foarte subțiri sau încâlcite și explicația „așa iese în evidență”. Dă-l cuiva să-l citească la un braț distanță.",
    design:
      "Folosește un font simplu în reclamă, la subtitrarea clipului și pe pagina produsului. Vrei ca omul să se gândească la ceva? Spune-i: „Uită-te la mărimi înainte să comanzi.” O rugăminte simplă a mers în experiment, fontul nu. Vrei să țină minte un cuvânt? Fă-l mai mare sau dă-i altă culoare, dar lasă literele ușor de citit. La coperta unui clip, proba noastră: micșoreaz-o la 120 de pixeli lățime; ce nu se mai citește, se rescrie.",
    refuse:
      "Nu scrie condițiile cu litere greu de citit pe motiv că „așa se citesc cu atenție”. O informație esențială dată neclar e omisiune înșelătoare: Legea 363/2007, articolul 7.",
    limits:
      "Sunt probleme de logică și texte de ținut minte, nu reclame. S-au încercat litere greu de descifrat, nu litere cu personalitate: un font diferit, dar clar, e altă poveste. Toate trei le-am citit doar în rezumat.",
    tags: ["sans-forgetica", "font", "sirota", "tipografie", "disfluenta"],
    related: ["fluenta-adevar", "text-mediu", "restorff", "jargon"],
    protocols: [
      {
        cite: "Meyer et al., JEP: General, 2015",
        n: "17 studii: cel celebru și 16 refaceri",
        result:
          "Fontul greu de citit n-a ajutat la rezolvat probleme în nicio condiție. A lungit puțin timpul de răspuns.",
        status: "mort",
      },
      {
        cite: "Sirota, Theodoropoulou & Juanchich, Thinking & Reasoning, 2020",
        n: "310 oameni, plus o sinteză de 18 studii",
        result:
          "Efectul e cât se poate de aproape de zero: −0,01, interval de la −0,05 la 0,03. Rugămintea de a te gândi bine a ajutat mult.",
        status: "mort",
      },
      {
        cite: "Taylor, Sanson, Burnell, Wade & Garry, Memory, 2020",
        n: "nu e un experiment cu N citit aici. Patru experimente; rezumatul nu spune câți oameni",
        result:
          "Textul scris cu Sans Forgetica s-a ținut minte la fel ca în Arial, uneori mai prost.",
        status: "mort",
      },
    ],
  },
  {
    id: "muchii-curbe",
    domain: "strategie",
    node: "str",
    title: "Formele curbe plac puțin mai mult decât cele colțuroase, mai ales la o privire scurtă",
    kicker: "Chuquichambi et al., Annals of the New York Academy of Sciences, 2022",
    summary:
      "Oamenii preferă puțin formele curbe celor colțuroase, arată 61 de studii puse la un loc. Preferința e mai tare la o privire scurtă și se vede la obiecte; la sigle nu e sigură, iar la încăperi n-a apărut. N-au avut-o nici specialiștii în design. Și nu înseamnă clicuri: butoanele rotunjite n-au adus sigur nimic în plus la șapte milioane de oameni.",
    mechanism:
      "S-a bănuit că muchiile ascuțite amintesc puțin de pericol, iar curbele liniștesc, dar nu e lămurit. Că preferința slăbește când ai timp se potrivește cu o primă impresie peste care vin apoi gustul și rostul lucrului. Asta e citirea noastră.",
    substrate:
      "Nu e un scaner. Oamenii au văzut forme simple, obiecte, sigle și încăperi, unele curbe, altele colțuroase, și au dat note sau au ales. Nu s-au numărat vânzări.",
    evidence:
      "Chuquichambi și colab., Annals of the New York Academy of Sciences, 2022, 1518:151–165, citit pe secțiuni: 61 de studii, 309 rezultate, 11.023 de oameni; preferința pentru curbe g = 0,39 [0,25; 0,52]. La forme fără înțeles 0,56, la obiecte 0,42, la sigle și litere 0,30, nesigur (p = 0,09), la încăperi și clădiri −0,04, adică deloc. Văzute cel mult șapte secunde: 0,75; cu timp cât vrei: 0,32. La specialiștii în arhitectură, design și artă: −0,03, față de 0,41 la ceilalți. N-au găsit semne că lipsesc studii nereușite. Despre butoane: Kohavi și colab., Econ Journal Watch, 2026, citit, colțuri rotunjite față de drepte, trei teste pe peste 7,1 milioane de oameni: +0,21% apăsări, p = 0,08. Povestea lor întreagă e în legea despre câștigul uriaș dintr-un test mic. Nici sigla rotundă care promitea confort n-a ieșit la refacere (Motoki și Iseki, 2022).",
    signature: "„Nu știu de ce, dar asta rotundă îmi place mai mult.”",
    recognize:
      "Designerului îi e totuna sau ține la varianta colțuroasă, iar oamenii o aleg pe cea rotundă. Sau cineva promite că niște colțuri rotunjite cresc vânzările: întreabă-l pe câți oameni s-a numărat.",
    design:
      "Când două variante ale unui obiect sunt la fel de clare, începe cu cea cu linii curbe: un ambalaj, un recipient, un produs desenat de tine. Folosește-le unde omul se uită o clipă, la coperta unui clip sau într-o reclamă care trece repede. Nu întreba doar designerul: arată amândouă variantele la zece cumpărători, câte o secundă. Nu-ți schimba sigla și nu-ți rotunji butoanele pentru asta. Mutarea la reclame și proba cu zece oameni sunt ale noastre; în studii s-au dat note.",
    refuse:
      "Nu vinde unui client o refacere cu promisiunea că formele rotunde aduc clicuri sau vânzări.",
    limits:
      "E o preferință, nu o cumpărătură, și e o medie peste lucruri foarte diferite: unora le plac colțurile, iar la unele obiecte forma curbă ar fi ciudată. Participanții aveau în medie 28 de ani. Despre specialiști sunt puține rezultate, numai 18.",
    tags: ["chuquichambi", "curbura", "border-radius"],
    related: ["blestemul-castigatorului", "trucuri-retestate", "cincizeci-de-milisecunde"],
    protocols: [
      {
        cite: "Chuquichambi et al., Annals of the New York Academy of Sciences, 2022",
        n: "61 de studii, 11.023 de oameni",
        result:
          "Formele curbe plac mai mult decât cele colțuroase: 0,39. La o privire scurtă, 0,75. La specialiștii în design, deloc.",
        status: "ține",
      },
      {
        cite: "Kohavi, Linowski, Vermeer et al., EJW, 2026, butoanele rotunjite",
        n: "peste 7,1 milioane de oameni, trei teste",
        result: "Clicuri: +0,16%, +0,29% și +0,73%, niciunul sigur; adunate, +0,21%.",
        status: "ține",
      },
    ],
  },
  {
    id: "bannere-zvacnite",
    domain: "strategie",
    node: "acc",
    title: "Reclama care se mișcă lângă text enervează mai mult și îl poate face pe om să plece",
    kicker: "Goldstein et al., Journal of Marketing Research, 2014",
    summary:
      "Aceleași 72 de reclame au enervat mai mult când se mișcau decât când stăteau pe loc. Cele mai enervante, toate mișcătoare, au atras mai mult atenția, dar oamenii plătiți să lucreze lângă ele s-au oprit mai repede. Socotit în bani, paguba a trecut de ce se plătea de obicei pentru astfel de reclame. Mișcarea cumpără o privire și o plătește din răbdarea omului.",
    mechanism:
      "Ochiul se întoarce singur spre ce se mișcă. Când ai altceva de făcut, întoarcerea asta repetată devine probabil sâcâitoare. Autorii n-au găsit că oamenii ar citi altfel, deci se poate să plece fiindcă îi supără site-ul, nu fiindcă nu pot citi.",
    substrate:
      "Nu e un scaner. S-au numărat paginile lucrate până la renunțare, mișcările mouse-ului, răspunsurile corecte și notele de enervare.",
    evidence:
      "Goldstein și colab., Journal of Marketing Research, 2014, 51:742–752, citit pe secțiuni. Întâi, 141 de oameni au notat 72 de reclame, fiecare mișcătoare sau oprită pe ultimul cadru: enervare 3,6 față de 2,4 din 5. Apoi 1.223 de oameni plătiți au sortat e-mailuri lângă cele mai enervante reclame (toate mișcătoare), lângă cele mai cuminți (toate fixe) sau fără reclame. Cu cele enervante au făcut mai puține pagini decât fără; față de cele cuminți, diferența e la limită. Au și nimerit cu 2–3 puncte mai prost. Ca să rămână la fel de mult, ar fi trebuit plătiți în plus cu 1,53 dolari la mia de pagini față de cei fără reclame și cu 1,15 față de cei cu reclame cuminți; asemenea reclame aduceau de obicei cel mult 0,50. La urmă, 2.840 de oameni au citit un articol. Pe reclama enervantă au stat cu mouse-ul cu 70% mai mult, iar la întrebarea grea au răspuns corect 64,9%, față de 67,8% cu reclama cuminte și 71,1% fără. Palcu, Sudkamp și Florack, Frontiers in Psychology, 2017, citit pe secțiuni: la un banner cu un parfum și o față, dorința de cumpărare a fost 2,14 din 7 când fața se mișca și 3,34 când stătea, diferență la limită. Burke și colab., ACM TOCHI, 2005 (am citit rezumatul): bannerele, mișcătoare sau nu, încetinesc căutarea pe pagină, deși oamenii se uită rar drept la ele; cele mișcătoare s-au ținut minte mai prost. Simola și colab., JEP: Applied, 2011 (am citit rezumatul): reclamele care se mișcă sau apar brusc lângă text atrag ochii și tulbură cititul.",
    signature: "„Unde se închide chestia asta care clipește?”",
    recognize:
      "Deschide pagina ta și numără ce se mișcă singur: bannere care se rotesc, etichete care pulsează, ferestre care sar. Apoi încearcă să citești descrierea până la capăt.",
    design:
      "Pe pagina produsului, lasă să se miște un singur lucru, și doar când apasă omul: clipul cu produsul folosit. Scoate bannerul care se rotește singur și eticheta care pulsează lângă preț. La o reclamă pusă pe site-ul altuia, o mișcare scurtă la început, apoi stai pe loc, cu produsul și numele la vedere. În clip, nu anima textul cât timp omul trebuie să-l citească. Sunt sfaturile noastre; studiul a comparat reclame întregi. Proba: jumătate dintre vizitatori văd pagina cu tot ce clipește, jumătate fără, în aceleași zile, și numeri câți pun ceva în coș.",
    refuse:
      "Nu face o reclamă care arată ca o fereastră de eroare sau ca un mesaj al telefonului, ca să fie apăsată din greșeală. Intenția de a vinde trebuie să se vadă: Legea 363/2007, articolul 7.",
    limits:
      "Reclamele enervante nu erau doar mișcătoare, ci și mai urâte sau mai dubioase, deci nu toată paguba vine din mișcare. Doar enervarea s-a măsurat pe aceeași reclamă, cu și fără mișcare. Oamenii lucrau plătiți, pe calculator, acum peste zece ani; nu cumpărau și nu dădeau cu degetul pe telefon. Legea e despre ce se mișcă lângă un text, nu despre clipul pe care l-ai ales tu.",
    tags: ["banner", "pop-up", "gif", "simola"],
    related: [
      "manechinul-priveste",
      "saturatia-reclamei",
      "incarcare-cognitiva",
      "latenta-paginii",
    ],
    protocols: [
      {
        cite: "Goldstein et al., J. Marketing Research, 2014",
        n: "141, 1.223 și 2.840 de oameni, trei studii",
        result:
          "Aceeași reclamă, mișcătoare: 3,6 din 5 la enervare, față de 2,4. Lângă reclamele enervante oamenii au plecat mai repede și au înțeles puțin mai prost textul.",
        status: "mic",
      },
      {
        cite: "Palcu, Sudkamp & Florack, Frontiers in Psychology, 2017",
        n: "137 de oameni, un singur banner",
        result:
          "Dorința de cumpărare, din 7: 2,14 când fața din banner se mișca, 3,34 când stătea pe loc. Diferența e la limită.",
        status: "mic",
      },
      {
        cite: "Burke, Hornof, Nilsen & Gorman, ACM TOCHI, 2005",
        n: "nu e un experiment cu N citit aici. Două experimente; rezumatul nu spune câți oameni",
        result:
          "Bannerele, mișcătoare sau nu, au încetinit căutarea pe pagină. Cele mișcătoare s-au ținut minte mai prost decât cele fixe.",
        status: "mic",
      },
    ],
  },
  {
    id: "vitrina-aerisita",
    domain: "strategie",
    node: "ins",
    title: "Spațiul gol din jur ridică produsul, dar pare să slăbească mesajul scris",
    kicker:
      "Sevilla & Townsend, Journal of Marketing Research, 2016 · Kwan, Dai & Wyer, J. Consumer Research, 2017",
    summary:
      "Un vânzător de bijuterii a întins același număr de obiecte pe un loc de două ori mai mare, iar cumpărătorii s-au dublat. La vorbe a ieșit pe dos: același îndemn a convins mai puțini studenți pe o foaie cu mult alb decât pe una plină. Golul din jur pare să spună despre un lucru că e prețios, iar despre o părere că e spusă cu jumătate de gură.",
    mechanism:
      "Într-un magazin, locul liber aduce probabil a lux. La un text, omul judecă probabil și cât de hotărât e cel care vorbește, iar puține cuvinte pierdute pe o pagină goală par o părere slabă. Când credeau că un calculator așezase mesajul la întâmplare, golul n-a mai contat, ceea ce se potrivește cu explicația.",
    substrate:
      "Nu e un scaner. S-au numărat cumpărători și încasări la un vânzător, hârtii luate de pe o masă și aprecieri la imagini cu text. Restul sunt note date de oameni.",
    evidence:
      "Sevilla și Townsend, Journal of Marketing Research, 2016, 53:665–681 (am citit rezumatul și comunicatul Universității din Miami): experimente în laborator și pe teren, cu același număr de produse și alt spațiu între ele. La vânzătorul de bijuterii, cu loc de două ori mai mare: de două ori mai mulți cumpărători și încasări cu 50% mai mari pe om. Produsele au părut mai frumoase, iar magazinul mai de soi; până și gustul a părut mai bun. Comunicatul spune că efectul apare probabil și pe ecran. Kwan, Dai și Wyer, Journal of Consumer Research, 2017, 44:448–464 (am citit rezumatul și prezentarea școlii de afaceri UNSW): șapte studii. La 115 imagini cu citate de pe o pagină de Facebook, cu cât era mai mult gol în jurul textului, cu atât au plăcut mai puțin. Dintre 126 de studenți din Hong Kong, 59,6% au luat o hârtie când îndemnul „Ia-mă!” umplea o foaie A5 și 37,7% când stătea pe una A4, cu mult alb. Când mesajul era împotriva părerii omului, golul a ajutat, fiindcă a stârnit mai puține contraargumente; cu mintea ocupată însă, oamenii s-au lăsat convinși mai greu și atunci.",
    signature: "„Ce frumos stă singur acolo. Cât o fi?”",
    recognize:
      "Acoperă cu palmele vecinii produsului din poză: dacă pare dintr-odată mai de soi, îi lipsea locul. La un text scurt în mijlocul unei pagini goale, întreabă cât de sigur pare cel care l-a scris.",
    design:
      "În poza produsului și în lista de produse, lasă loc în jurul fiecăruia: mai puține pe rând și nicio etichetă lipită de ele. La o copertă de clip sau o postare cu o singură propoziție, fă invers: mărește textul până umple locul. Când spui ceva cu care omul nu e de acord, golul ajută doar dacă are timp să citească. Proba, gândită de noi: două săptămâni, aceeași pagină cu trei și cu patru produse pe rând, fiecare arătată la jumătate dintre vizitatori; numeri comenzile, nu părerile.",
    refuse:
      "Nu folosi golul ca să pari scump când produsul e de duzină și nu lăsa să se creadă că e mai mare decât e: scrie mărimea lângă poză.",
    limits:
      "Cifra cu bijuteriile vine dintr-un comunicat, de la un singur vânzător, și nu spune câți clienți au fost. Fiecare parte stă pe câte o echipă și n-am găsit o repetare. Pe un magazin online n-am găsit un test cu vânzări numărate. Unde se termină „aerisit” și începe „gol” nu știe nimeni sigur.",
    tags: ["minimalism", "townsend", "kwan", "whitespace"],
    related: ["marime-si-centru", "text-mediu", "scump-si-bun", "incarcare-cognitiva"],
    protocols: [
      {
        cite: "Sevilla & Townsend, J. Marketing Research, 2016",
        n: "nu e un experiment cu N citit aici. Un vânzător de bijuterii și experimente; rezumatul nu spune câți oameni",
        result:
          "Același număr de bijuterii pe un loc de două ori mai mare: de două ori mai mulți cumpărători, încasări cu 50% mai mari pe om.",
        status: "mic",
      },
      {
        cite: "Kwan, Dai & Wyer, J. Consumer Research, 2017",
        n: "126 de studenți; 115 imagini de pe Facebook",
        result:
          "Același îndemn a convins 59,6% pe o foaie plină și 37,7% pe una cu mult alb. Citatele cu mult gol în jur au plăcut mai puțin.",
        status: "mic",
      },
    ],
  },
  {
    id: "manechinul-priveste",
    domain: "strategie",
    node: "amy",
    title: "Ochii care se uită la produs duc privirea spre el; că aduc și vânzări nu e dovedit",
    kicker: "McKay et al., Psychological Bulletin, 2021 · Palcu, Sudkamp & Florack, 2017",
    summary:
      "Când cineva dintr-o poză se uită undeva, ne uităm și noi acolo: s-a văzut în peste 400 de rezultate puse la un loc. În reclame, omul care privește produsul trimite ochii spre el, iar cel care privește în cameră îi ține pe fața lui. Dorința de a cumpăra a crescut puțin, într-un singur studiu mic. Acolo, reclama fără nicio față a ieșit cel puțin la fel de bine.",
    mechanism:
      "Privirea altuia arată de obicei ceva important, iar noi o urmăm repede, aproape fără să vrem. Așa ajunge ochiul la produs. De aici până la cumpărat mai e drum, și probabil contează mai mult ce găsește omul acolo.",
    substrate:
      "Nu e un scaner. S-a măsurat cu un aparat unde se opresc ochii și cât de repede răspunde omul la ce apare pe ecran. Dorința de cumpărare e un răspuns la o întrebare.",
    evidence:
      "McKay și colab., Psychological Bulletin, 2021, 147:1269–1289 (am citit rezumatul): 423 de rezultate; oamenii răspund mai repede la ce apare în locul spre care se uită o față, în toate condițiile încercate. Hutton și Nolte, Applied Cognitive Psychology, 2011, 25:887–892 (am citit rezumatul): când modelul privea produsul, cititorii s-au uitat mai mult la produs, la siglă și la restul reclamei. Sajjacholapunt și Ball, Frontiers in Psychology, 2014, 5:166, citit pe secțiuni: 72 de studenți, bannere cu mărci inventate. Cu privirea spre text și produs, marca și cuvintele s-au ținut minte mai bine: 64% fragmente de cuvinte completate corect, față de 48% cu privirea în cameră și 42% fără față. Palcu, Sudkamp și Florack, Frontiers in Psychology, 2017, 8:881, citit pe secțiuni: 137 de oameni, un parfum inventat. Șansa ca ochiul să ajungă pe produs a fost de patru ori mai mare, dar nu și timpul petrecut pe el. Dorința de cumpărare, din 7: 2,79 cu privirea spre produs, 2,09 cu privirea în altă parte, 3,50 fără nicio față. To și Patrick, Journal of Consumer Research, 2021, 48:123–146 (am citit rezumatul): privirea întoarsă ajută reclamele emoționale, cea în cameră pe cele care explică.",
    signature: "„M-am uitat unde se uita ea.”",
    recognize:
      "Uită-te la o reclamă cu un om și observă unde ți se duc ochii după fața lui. Dacă se întorc la ochii lui, produsul a pierdut o privire.",
    design:
      "La poza de reclamă și la coperta clipului, pune omul să se uite la produs sau la titlu, nu în afara cadrului. În clip, când arăți ceva important, uită-te și tu la el o clipă, apoi înapoi la cameră. Când explici sau garantezi ceva, vorbește cu ochii în cameră. Dacă fața n-are nicio treabă, scoate-o și lasă produsul singur. Proba: aceeași poză, cu ochii spre produs, cu ochii în cameră și fără om, în aceleași zile. Partea cu clipul e prelungirea noastră; s-au încercat poze și bannere.",
    refuse:
      "Nu da drept client un actor, un angajat sau un om făcut cu AI care se uită încântat la produs. Prezentarea falsă drept consumator e pe lista neagră: Legea 363/2007, anexa 1, practici înșelătoare, punctul 22.",
    limits:
      "N-am găsit pe nimeni care să fi numărat vânzări. În reclame sunt studii mici, mai ales cu tineri, pe calculator. Diferența la dorința de cumpărare abia trece pragul și vine dintr-un singur banner, cu o singură femeie. Sinteza mare e despre viteza cu care se mută atenția în laborator, nu despre reclame.",
    tags: ["eye-tracking", "mckay", "hutton", "sajjacholapunt", "palcu"],
    related: ["produs-in-mana", "marime-si-centru", "o-privire", "afisul-vegheaza"],
    protocols: [
      {
        cite: "McKay et al., Psychological Bulletin, 2021",
        n: "423 de rezultate din experimente",
        result:
          "Oamenii răspund mai repede la ce apare acolo unde se uită o față. A ieșit în toate condițiile încercate.",
        status: "ține",
      },
      {
        cite: "Sajjacholapunt & Ball, Frontiers in Psychology, 2014",
        n: "72 de studenți",
        result:
          "Fața care privea spre text și produs a crescut atenția la ele și ținerea de minte. Fața cu ochii în cameră a ținut privirea pe ea.",
        status: "mic",
      },
      {
        cite: "Palcu, Sudkamp & Florack, Frontiers in Psychology, 2017",
        n: "137 de oameni, un singur banner",
        result:
          "Dorința de cumpărare, din 7: 2,79 cu privirea spre produs, 2,09 cu privirea în altă parte. Fără nicio față, 3,50.",
        status: "mic",
      },
    ],
  },
  {
    id: "afisul-vegheaza",
    domain: "strategie",
    node: "dmn",
    title: "Un afiș cu ochi nu ne face mai darnici; la gunoi și furt, studiile se bat cap în cap",
    kicker: "Northover et al., Evolution and Human Behavior, 2017 · Dear, Dutton & Fox, 2019",
    summary:
      "O poză cu ochi care te privesc nu-i face pe oameni să dea nici mai mult, nici mai des, arată două sinteze cu mii de participanți. La purtări urâte, ca gunoiul aruncat, altă sinteză a găsit cu o treime mai puține. Dar rezultatele diferă mult, iar un test mare, despre mizeria câinilor, n-a văzut niciun folos. Pentru o strângere de fonduri, ochii nu sunt un plan.",
    mechanism:
      "Ideea era că ochii, chiar desenați, ne fac să ne simțim văzuți și să ne purtăm mai frumos. Într-un experiment cu ochi pe ecran, oamenii nici nu s-au simțit mai priviți. Poate că frica de a fi prins cântărește mai mult decât dorința de a părea bun; e doar o presupunere.",
    substrate:
      "Nu e un scaner. S-au numărat bani dați, oameni care au dat ceva, gunoaie aruncate, biciclete furate și minciuni spuse în jocuri de laborator.",
    evidence:
      "Northover și colab., Evolution and Human Behavior, 2017, 38:144–153 (am citit rezumatul, prezentarea autoarei la SPSP și pe cea a Societății Britanice de Psihologie): suma dată, 26 de experimente, 2.732 de oameni; câți dau ceva, 27 de experimente, 19.512 oameni. Nicio diferență sigură; efectele, 0,03 și 0,13. Rotella și colab., PLOS ONE, 2021, citit pe secțiuni: 355 de studenți din Canada, plan scris dinainte, zece dolari de împărțit. N-au dat mai mult nici cu ochi pe ecran, nici când alegerea era făcută în văzul altora. Dear, Dutton și Fox, Evolution and Human Behavior, 2019, 40:269–280, citit pe secțiuni: 15 experimente, 2.035 de oameni, mai ales despre gunoi aruncat și necinste. Purtări urâte cu 35% mai rare (raportul șanselor 0,65), dar rezultatele diferă mult. Când intră și testul mare despre mizeria câinilor, una dintre socoteli dă numai 12%. La furtul de biciclete, afișul avea și textul „Hoți de biciclete, suntem cu ochii pe voi”, plus sigla poliției, deci nu se știe ce a lucrat.",
    signature: "„Parcă se uită cineva la mine. Și?”",
    recognize:
      "O cutie de donații, un formular sau o ușă cu o pereche de ochi lipită deasupra și vorba „psihologia spune că merge”.",
    design:
      "Dacă strângi donații, pe un afiș sau într-o postare, nu te baza pe ochi: spune concret ce se face cu banii și cui ajung. Dacă ai o problemă cu gunoiul sau cu lucrurile luate din magazin, un afiș cu ochi și un îndemn clar costă puțin și poate ajuta. Numără o lună înainte și o lună după, într-un loc cu afiș și în altul fără. Lângă coșul de pe site sau lângă un formular n-am găsit niciun motiv să pui ochi. Sfaturile și proba sunt ale noastre.",
    refuse:
      "Nu scrie „zonă supravegheată video” când nu e nicio cameră și nu speria oamenii că sunt urmăriți.",
    limits:
      "Sinteza despre purtări urâte are puține studii și amestecă lucruri foarte diferite, de la gunoi la minciuni în laborator. Multe afișe aveau și text. Cea despre donații n-a verificat dacă ochii ajută în condiții anume. N-am găsit un test pe internet, la un magazin.",
    tags: ["northover", "rotella", "eyespots"],
    related: ["norme-dovada", "protocol-replicare", "manechinul-priveste"],
    protocols: [
      {
        cite: "Northover, Pedersen, Cohen & Andrews, Evolution and Human Behavior, 2017",
        n: "2.732 de oameni la suma dată, 19.512 la câți dau ceva",
        result: "Pozele cu ochi n-au crescut sigur nici suma dată, nici numărul celor care dau.",
        status: "mort",
      },
      {
        cite: "Rotella, Sparks, Mishra & Barclay, PLOS ONE, 2021",
        n: "355 de studenți din Canada",
        result:
          "Cu ochi pe ecran n-au dat mai mulți bani și nici nu s-au simțit mai priviți. Planul era scris dinainte.",
        status: "mort",
      },
      {
        cite: "Dear, Dutton & Fox, Evolution and Human Behavior, 2019",
        n: "15 experimente, 2.035 de oameni",
        result:
          "Purtări urâte cu 35% mai rare, mai ales gunoi aruncat. Studiile diferă mult, iar unul mare n-a găsit niciun folos.",
        status: "contestat",
      },
    ],
  },
  {
    id: "coloana-sonora",
    domain: "strategie",
    node: "amy",
    title: "Muzica amenințătoare face să pară mai rău ce se vede pe ecran",
    kicker: "Nosal, Keenan, Hastings & Gneezy, PLOS ONE, 2016",
    summary:
      "Aceiași rechini, înotând liniștiți un minut, au părut mai periculoși și mai răi când pe fundal era muzică amenințătoare decât cu muzică înălțătoare sau fără. Muzica ascultată fără imagini n-a făcut asta. La un om dintr-un film s-a văzut ceva asemănător: melodia a schimbat ce fel de om pare și ce crede lumea că va face. Faptele erau aceleași.",
    mechanism:
      "Muzica spune probabil cum să citești imaginea înainte să te gândești: pericol, tristețe, bucurie. Imaginea lasă loc de interpretat, iar sunetul îl umple. Fiindcă muzica singură aproape că n-a schimbat părerea, nu pare să fie doar o proastă dispoziție. Restul e presupunere.",
    substrate:
      "Nu e un scaner. Oamenii au văzut un clip și au dat note. Într-un singur experiment au hotărât unde merg o sută de dolari.",
    evidence:
      "Nosal, Keenan, Hastings și Gneezy, PLOS ONE, 2016, 11(8):e0159279, citit: trei experimente pe internet, 2.181 de americani, un minut din „Blue Planet”. Cât de înfricoșători, periculoși și răi par rechinii, de la 1 la 7: în experimentul 1 (616 oameni), 5,07 cu muzică amenințătoare, 4,33 cu una înălțătoare, 4,43 fără; în experimentul 3 (759), 5,04, 3,88 și 4,41. Între muzica înălțătoare și liniște n-a fost o diferență sigură. Fără imagini, muzica n-a schimbat notele rele; într-un experiment a scăzut totuși notele bune. În experimentul 2 (806), unde întrebarea a venit după alta, diferențele au slăbit. Sprijinul pentru protejarea rechinilor și suma pe care oamenii spuneau că ar dona nu s-au schimbat. Când au ales unde merge o donație de 100 de dolari, 28% au ales rechinii după muzica înălțătoare, 22% după cea amenințătoare și 17% fără muzică; sigură e doar diferența dintre prima și ultima. Ansani și colab., Frontiers in Psychology, 2020, 11:2242 (am citit rezumatul): 118 și 92 de oameni, aceeași scenă de film. Cu o melodie melancolică, personajul a stârnit milă și a părut mai blând; cu una neliniștită, aproape invers.",
    signature: "„Nu știu ce-a făcut, dar sigur e vinovat.”",
    recognize:
      "Oprește sunetul și uită-te din nou la secvență. Dacă omul sau lucrul din imagine pare dintr-odată nevinovat, verdictul îl dăduse muzica.",
    design:
      "Înainte să publici un clip sau un film, vezi-l o dată fără muzică și scrie ce crezi despre cel din imagine, apoi cu muzică. Dacă părerea se schimbă, iar faptele nu, schimbă muzica. Când povestești despre un om real, un concurent sau o problemă nelămurită, folosește sunetul locului sau muzică neutră. La reclama ta, alege o melodie care spune același lucru cu produsul. Cele două vizionări sunt proba noastră.",
    refuse:
      "Nu pune muzică de groază peste un om, o firmă sau un produs rival, ca să pară vinovat fără să spui de ce.",
    limits:
      "Cel mai limpede s-a văzut la rechini, de care lumea se teme deja. Părerea s-a mișcat cu jumătate de punct până la un punct din șapte și pare să se stingă repede; ce fac oamenii s-a schimbat puțin sau deloc. Au răspuns americani plătiți pe internet. Nu știm cum e cu o melodie pe care omul o cunoaște.",
    tags: ["soundtrack", "nosal", "ansani", "rechini"],
    related: ["kuleshov", "amplificare-vizuala", "heuristica-afect", "versuri-sub-text"],
    protocols: [
      {
        cite: "Nosal, Keenan, Hastings & Gneezy, PLOS ONE, 2016",
        n: "2.181 de oameni din SUA, trei experimente",
        result:
          "Aceleași imagini cu rechini: 5,07 din 7 la „înfricoșători, periculoși, răi” cu muzică amenințătoare, 4,33 cu una înălțătoare, 4,43 fără.",
        status: "mic",
      },
      {
        cite: "Ansani, Marini, D'Errico & Poggi, Frontiers in Psychology, 2020",
        n: "118 și 92 de oameni",
        result:
          "Aceeași scenă de film, altă muzică: s-au schimbat mila pentru personaj, cum pare el și ce crede lumea că urmează.",
        status: "mic",
      },
    ],
  },
  {
    id: "versuri-sub-text",
    domain: "strategie",
    node: "acc",
    title:
      "Muzica cu versuri încurcă puțin cititul; la clipurile cu explicații, muzica n-a ajutat sigur",
    kicker:
      "Vasilev, Kirkby & Angele, Perspectives on Psychological Science, 2018 · Djavaherpour et al., CHI, 2026",
    summary:
      "Cine citește cu muzică pe fundal înțelege puțin mai prost, iar cu versuri, ceva mai prost: așa arată 65 de studii puse la un loc. La clipurile cu cifre și explicații, muzica n-a ajutat sigur. Într-un test cu 477 de oameni n-a schimbat nici părerea, nici interesul, nici ce au ținut minte. Un test mai mic, cu câțiva autori comuni, a găsit totuși un mic câștig la convins.",
    mechanism:
      "Mintea prinde cuvintele chiar și când nu vrea. Versurile și textul de pe ecran cer probabil aceeași treabă și se calcă între ele; muzica fără cuvinte încurcă mai puțin. La convins, poate contează mai mult ce spune clipul decât ce cântă sub el.",
    substrate:
      "Nu e un scaner. S-au numărat răspunsuri corecte despre un text citit. La clipuri s-au dat note și s-au pus întrebări despre ce s-a văzut.",
    evidence:
      "Vasilev, Kirkby și Angele, Perspectives on Psychological Science, 2018, 13:567–597, citit pe secțiuni: 65 de studii. Înțelegerea textului scade puțin cu muzică (g = −0,19 [−0,34; −0,05]) și mai mult cu muzică cu versuri (−0,35) sau cu oameni care vorbesc pe limba ta (−0,34). Muzica fără versuri, scriu ei, nu pare să strice înțelegerea. Djavaherpour și colab., CHI, 2026, citit pe secțiuni: plan scris dinainte, 477 de oameni, șase clipuri cunoscute cu grafice, cu muzica lor sau fără. Diferențele la părere, interes și ținut minte au fost aproape de zero. Gomasta și colab., arXiv 2601.17893, citit pe secțiuni: 257 de oameni, un clip fără voce. Muzica lui obișnuită a mișcat părerea puțin mai mult decât liniștea (cu 0,02 până la 0,14 pe o scară de la −1 la 1, p = 0,013); cea compusă special, nu sigur, iar interesul n-a crescut. Cât de tare: Torcoli și colab., Journal of the Audio Engineering Society, 2019, 67:1003–1011 (am citit rezumatul), 22 de oameni care aud bine. Recomandă vocea cu cel puțin 10 LU peste muzică și 15 peste zgomotul locului; ascultătorii obișnuiți voiau cu 4 mai mult decât specialiștii.",
    signature: "„Dă muzica mai încet, nu înțeleg ce scrie.”",
    recognize:
      "Pornește clipul și citește textul de pe ecran cu muzica pornită. Dacă trebuie să-l iei de la capăt, îl calcă versurile sau tăria.",
    design:
      "În clip, cât timp e ceva de citit sau cineva explică, pune muzică fără versuri. În programul de montaj, ține vocea cu cel puțin 10 LU peste muzică; LU e unitatea de tărie pe care o arată programul. Pe pagina produsului și în prezentări, nu porni muzică singură peste text. Nu plăti o melodie scumpă sperând că explicația va convinge mai bine: alege muzica fiindcă place și se potrivește. Proba noastră: dă clipul cu muzică la cinci oameni și fără la alți cinci și pune-le aceleași trei întrebări. Arată doar greșelile mari.",
    refuse:
      "Nu acoperi cu muzică o condiție pe care trebuie s-o spui. O informație esențială dată neclar e omisiune înșelătoare: Legea 363/2007, articolul 7.",
    limits:
      "Sinteza e despre citit în liniște sau cu zgomot, nu despre reclame, iar efectul e mic. Clipurile erau filmulețe cu grafice, în engleză; la o poveste sau la o reclamă de parfum muzica poate conta altfel. Întrebările s-au pus imediat după, nu peste o săptămână. Nu s-au numărat vânzări.",
    tags: ["vasilev", "djavaherpour", "gomasta", "torcoli", "ducking", "lufs"],
    related: ["incarcare-cognitiva", "coloana-sonora", "text-mediu", "viteza-naratiei"],
    protocols: [
      {
        cite: "Vasilev, Kirkby & Angele, Perspectives on Psychological Science, 2018",
        n: "65 de studii",
        result:
          "Muzica pe fundal scade puțin înțelegerea textului: −0,19. Cu versuri, −0,35, cât vorbăria din jur.",
        status: "ține",
      },
      {
        cite: "Djavaherpour et al., CHI, 2026",
        n: "477 de oameni, șase clipuri cu grafice",
        result:
          "Cu muzică sau fără, la fel: părerea, interesul și ce au ținut minte nu s-au deosebit.",
        status: "contestat",
      },
      {
        cite: "Gomasta et al., arXiv, 2026",
        n: "257 de oameni, un singur clip",
        result:
          "Muzica obișnuită a clipului a convins puțin mai mult decât liniștea (p = 0,013). Cea compusă special, nu sigur.",
        status: "contestat",
      },
    ],
  },
  {
    id: "muzak-la-raft",
    domain: "strategie",
    node: "ins",
    title:
      "În magazin, muzica plăcută a ajutat în zilele de lucru; ritmul ei n-a schimbat vânzările",
    kicker:
      "Ahlbom et al., Journal of Marketing Research, 2023 · Krywuczky, Verlegh & Kocaman, EMAC, 2025",
    summary:
      "La un lanț de supermarketuri din Stockholm, coșurile au fost cu peste 10% mai mari când se auzea muzică plăcută, dar numai de luni până joi. Sfatul celebru „pune muzică lentă și vinzi mai mult” stătea pe câteva magazine; încercat în 140, n-a mișcat vânzările totale. Nici muzica franțuzească n-a mai vândut vin franțuzesc când testul a fost refăcut.",
    mechanism:
      "În zilele de lucru, omul vine cu mintea obosită, iar muzica îi ridică probabil puțin dispoziția. În weekend e deja mai relaxat, deci ea nu mai adaugă mare lucru. Așa cred autorii, iar un experiment al lor merge în direcția asta.",
    substrate:
      "Nu e un scaner. S-au numărat bonuri, încasări și sticle de vin cumpărate. Restul sunt răspunsuri la întrebări.",
    evidence:
      "Ahlbom și colab., Journal of Marketing Research, 2023, 60:987–1007 (am citit rezumatul și comunicatul Universității din Bath): o sinteză, două studii pe teren și două experimente; circa 150.000 de cumpărături. Cu muzică plăcută, față de liniște, peste 10% în plus de luni până joi și nimic în weekend. Melodiile cunoscute, cu voce, și cele de fundal, fără voce, au mers la fel. Roschk, Loureiro și Breitsohl, Journal of Retailing, 2017, 93:228–240, citit pe secțiuni: 66 de studii; muzica se leagă slab de ce spun oamenii că vor face (r = 0,13), ceva mai mult de mulțumire (0,23). Ritmul lent avea de partea lui un supermarket (Milliman, Journal of Marketing, 1982, am citit rezumatul) și trei magazine mari. Krywuczky, Verlegh și Kocaman, conferința EMAC, 2025, citit: 140 de magazine de cosmetice din Olanda, șase săptămâni, muzică lentă sau rapidă, împărțite la sorți. Vânzările totale n-au diferit (p = 0,67); au crescut puțin, cu muzică lentă, doar cele către clienții cu card. Vinul: North, Hargreaves și McKendrick, Journal of Applied Psychology, 1999 (am citit rezumatul), două săptămâni într-un supermarket: cu muzică franțuzească s-a vândut mai mult vinul franțuzesc, cu muzică germană, invers. Hume, Dodd și Grigg, Perceptual and Motor Skills, 2003 (am citit rezumatul): refăcut cu 435 de vizitatori, niciun efect sigur. Cine alege: la opt magazine de haine din Stockholm, vânzările au scăzut cu 6% când angajații puteau schimba muzica, din aplicația unei firme care vinde muzică pentru magazine (Daunfeldt și colab., 2020, citit pe secțiuni).",
    signature: "„Pune ceva lent, să stea mai mult la raft.”",
    recognize:
      "Cineva îți vinde o listă de melodii cu un procent în dreptul ei. Întreabă în câte magazine, câte săptămâni și față de ce: liniște sau altă muzică.",
    design:
      "Dacă ai un magazin, un salon sau o cafenea, pune o muzică plăcută în zilele de lucru și nu te teme de liniște sâmbăta. Nu plăti pentru liste „lente, care vând”. Fă o singură listă și lasă-i pe angajați s-o schimbe rar. La un stand sau la o vânzare în direct, muzica e pentru chef; un câștig nu e dovedit. Pentru un magazin online n-am găsit un test bun: clipul de pe pagină să pornească cu sunet doar la apăsare. Proba, a noastră: zile cu și zile fără, trase la sorți, timp de patru săptămâni.",
    refuse:
      "Nu-i promite unui comerciant procente din „muzica lentă” știind că la 140 de magazine n-au mai apărut.",
    limits:
      "Cifra de „peste 10%” vine dintr-un comunicat, fără interval, și e despre un lanț suedez. Lucrarea cu 140 de magazine e de la o conferință; n-avea magazine fără muzică, deci spune doar că ritmul n-a contat. Testele cu vin au peste 20 de ani. Cum e la prețuri mari sau pe internet nu știm.",
    tags: ["muzak", "ahlbom", "milliman", "krywuczky", "roschk"],
    related: ["versuri-sub-text", "coloana-sonora", "protocol-replicare", "experimente-nereusite"],
    protocols: [
      {
        cite: "Ahlbom, Roggeveen, Grewal & Nordfält, J. Marketing Research, 2023",
        n: "circa 150.000 de cumpărături la un lanț din Stockholm",
        result:
          "Cu muzică plăcută, cheltuieli cu peste 10% mai mari de luni până joi. În weekend, nicio diferență. Cifra e din comunicat.",
        status: "mic",
      },
      {
        cite: "Krywuczky, Verlegh & Kocaman, EMAC, 2025",
        n: "140 de magazine, șase săptămâni",
        result:
          "Muzica lentă sau rapidă n-a schimbat vânzările totale (p = 0,67). La clienții cu card, cea lentă a ajutat puțin.",
        status: "mic",
      },
      {
        cite: "Hume, Dodd & Grigg, Perceptual and Motor Skills, 2003",
        n: "435 de vizitatori ai unui magazin de vinuri",
        result:
          "Muzica dintr-o țară n-a vândut sigur mai mult vin din țara aceea. Studiul celebru, mult mai mic, găsise că da.",
        status: "contestat",
      },
    ],
  },
  {
    id: "viteza-naratiei",
    domain: "strategie",
    node: "pfc",
    title:
      "Explicația ceva mai grăbită se înțelege aproape la fel; la viteză dublă, adesea mai prost",
    kicker: "Tharumalingam, Roberts, Fawcett & Risko, Educational Psychology Review, 2025",
    summary:
      "Lecțiile filmate, ascultate de o dată și jumătate mai repede, s-au înțeles aproape la fel de bine, arată 24 de studii puse la un loc. De la viteza dublă în sus s-a pierdut vizibil mai mult. Pragul nu e bătut în cuie: o echipă nu vede pagubă nici la dublu, alta vede și sub el. Într-un clip poți vorbi deci ceva mai repede, dar nu oricât.",
    mechanism:
      "Vorbim probabil mai încet decât putem asculta, deci rămâne o rezervă. Când vorba o depășește, mintea n-are când să lege o idee de următoarea. Studiile au măsurat rezultatul la test, nu explicația.",
    substrate:
      "Nu e un scaner. S-au numărat răspunsuri corecte la teste date după o lecție filmată.",
    evidence:
      "Tharumalingam, Roberts, Fawcett și Risko, Educational Psychology Review, 2025, 37:35 (n-am putut deschide lucrarea; am citit prezentarea unui profesor, Marcus Pearce, în The Conversation, reluată de ScienceAlert): 24 de studii cu lecții la viteză normală și mărită de 1,25, 1,5, 2 și 2,5 ori. Până la 1,5, pierderea e foarte mică: cam 2 puncte la o medie de 75 din 100. La 2,5, cam 17 puncte. Huang, Du și Yang, Frontiers in Psychology, 2025, 16:1427609, citit pe secțiuni: 12 lucrări, viteze de la 1,1 la 2,5, aproape numai studenți. Ce ții minte scade (g = −0,41 [−0,58; −0,24], 37 de comparații) și efortul crește (0,59 [0,17; 1,01]); la plăcere, diferența nu e sigură (−0,24 [−0,85; 0,37]). La 1,5, studiile lor mici merg de la nicio pierdere până la una mare. Sunt semne că lipsesc studii nereușite, deci cifrele pot fi umflate. Pe de altă parte, Murphy și colab., Applied Cognitive Psychology, 2022, 36:69–82 (am citit rezumatul): pierderi foarte mici până la viteza dublă. Chen și colab., Educational Psychology Review, 2024, 36:79 (am citit rezumatul), patru experimente din același laborator: nicio pierdere nici la 2,5; imaginea de lângă voce ajută mai ales la viteză mare. Tot de acolo, Memory, 2023, 31:802–817 (am citit rezumatul): la viteză mărită, tinerii au pierdut puțin, iar mintea le-a fugit mai rar; oamenii în vârstă au înțeles mai prost.",
    signature: "„Dă-l mai repede, înțeleg.”",
    recognize:
      "Pune clipul tău la viteza 1,5 din aplicație. Dacă nu se mai înțelege, vorbeai deja repede sau spuneai prea multe deodată.",
    design:
      "Taie întâi pauzele, bâlbele și introducerea; abia apoi, dacă mai trebuie, grăbește vocea cu 10–25%. Nu trece de o dată și jumătate față de vorba ta obișnuită. Ideea grea, prețul și pasul de făcut spune-le la viteza normală, cu o clipă de liniște după. La un film lung sau la o prezentare, pune pe ecran imaginea despre care vorbești. Pentru oameni în vârstă, lasă ritmul firesc. Cei 10–25% și clipa de liniște sunt alegerea noastră; pragul de o dată și jumătate e din studii.",
    refuse:
      "Nu citi condițiile ofertei în galop la sfârșitul reclamei. O informație esențială dată neclar e omisiune înșelătoare: Legea 363/2007, articolul 7.",
    limits:
      "Sunt lecții urmate de un test, mai ales cu studenți, nu reclame privite cu un ochi. Viteza a fost mărită din program, nu vorbind omul mai repede. Cine pornește deja repede are mai puțină rezervă. Că se înțelege nu înseamnă că și place la fel; la asta datele sunt nesigure. Sinteza mare n-am citit-o direct.",
    tags: ["tharumalingam", "risko", "playback", "voiceover"],
    related: ["incarcare-cognitiva", "versuri-sub-text", "apel-recitat", "jargon"],
    protocols: [
      {
        cite: "Tharumalingam et al., Educational Psychology Review, 2025",
        n: "24 de studii despre lecții filmate",
        result:
          "Până la viteza 1,5, pierdere foarte mică. De la 2 în sus, medie spre mare. Citit dintr-o prezentare, nu din lucrare.",
        status: "mic",
      },
      {
        cite: "Huang, Du & Yang, Frontiers in Psychology, 2025",
        n: "12 lucrări, 37 de comparații, aproape numai studenți",
        result:
          "Viteza mărită scade ce ții minte: −0,41, între −0,58 și −0,24. La plăcere, nesigur. Sunt semne că lipsesc studii nereușite.",
        status: "mic",
      },
      {
        cite: "Chen et al., Educational Psychology Review, 2024",
        n: "nu e un experiment cu N citit aici. Patru experimente; rezumatul nu spune câți oameni",
        result: "Nicio pierdere nici la viteza 2,5. Autorii tot nu recomandă să treci de 2.",
        status: "contestat",
      },
    ],
  },
  {
    id: "reluarea-incetinita",
    domain: "strategie",
    node: "dmn",
    title: "În reluare încetinită, fapta pare mai intenționată",
    kicker: "Caruso, Burns & Converse, PNAS, 2016",
    summary:
      "Cine vede o faptă filmată cu încetinitorul crede mai des că a fost cu intenție. Omul din imagine pare că a avut mai mult timp să se hotărască. La filmarea reală a unui jaf, „a tras ca să omoare” au spus 86 din 100 la încetinitor și 77 la viteza normală. Dacă vezi ambele viteze, diferența scade, dar nu dispare. La arbitrii de fotbal, studiile nu spun același lucru.",
    mechanism:
      "Filmul întins lasă impresia că omul a avut mai mult timp de gândit. Oamenii au simțit asta chiar și când ceasul din colț arăta secundele adevărate. Datele autorilor se potrivesc cu explicația: cu cât părea mai mult timp, cu atât fapta părea mai voită.",
    substrate:
      "Nu e un scaner. Oamenii s-au închipuit jurați, au văzut un clip și au răspuns dacă fapta a fost voită. La arbitri s-au strâns deciziile lor despre faze filmate.",
    evidence:
      "Caruso, Burns și Converse, PNAS, 2016, 113:9250–9255, citit: opt experimente, 4.347 de oameni. Studiul 1, 489 de oameni, cinci secunde dintr-un jaf real, încetinite de 2,25 ori: „a vrut să omoare”, 86,2% față de 77,3% (p = 0,01). Studiul 4, 905 oameni: omor premeditat, 70,7% la viteza normală, 71,9% după ambele viteze, 76,5% doar la încetinitor. Au găsit la fel și alții. Hüttner, Sperl și Schroeger, Perception, 2022, 52:77–96, citit pe secțiuni: 102 oameni, faulturi la baschet; nici când scria de câte ori e încetinit, efectul n-a dispărut. Schütz, Betsch și Plessner, Psychology of Sport and Exercise, 2026 (am citit rezumatul): patru experimente, 380 de oameni; cu cât mai încet, cu atât mai intenționat. La arbitri e altfel. Spitz și colab., Cognitive Research, 2018 (am citit rezumatul): 88 de arbitri de elită au dat pedepse mai aspre la încetinitor. Mather și Breivik, Royal Society Open Science, 2020, 7:192026, citit pe secțiuni: 80 de arbitri englezi, 60 de faze; „intenționat”, 53,8% la încetinitor și 56,3% la viteza normală, diferență nesigură.",
    signature: "„A avut timp să se oprească. Uită-te la reluare!”",
    recognize:
      "Mișcarea plutește, iar sunetul lipsește sau e gros. Cere filmarea la viteza reală și numără secundele cu voce tare: câte a avut omul de fapt?",
    design:
      "Când pui într-un clip sau într-un film o filmare ca dovadă, arat-o întâi la viteza reală, apoi încetinit, și scrie pe ecran de câte ori e încetinită. Numai cifra nu ajunge: în alt studiu, efectul a rămas. Încetinește doar ca să se vadă un detaliu: unde s-a lovit, ce scria pe ambalaj. La o reclamație cu filmare, de la un client sau de la curier, judecă după viteza normală. Sfaturile sunt ale noastre; din studiu vine că vederea ambelor viteze micșorează diferența.",
    refuse:
      "Nu încetini o ciocnire, un gest sau o privire ca să faci pe cineva să pară vinovat și nu ascunde că ai încetinit filmarea.",
    limits:
      "Oamenii doar își închipuiau că sunt jurați; nimeni n-a fost condamnat. Au judecat filmări cu violență și sport, plătiți pe internet. Diferența e moderată, între 6 și 11 oameni din 100, după experiment. La arbitri de elită nu apare mereu. Nu știm cât ține la un clip văzut în fugă pe telefon.",
    tags: ["slow-motion", "mather", "breivik"],
    related: ["lux-incetinit", "atribuire", "kuleshov", "coloana-sonora"],
    protocols: [
      {
        cite: "Caruso, Burns & Converse, PNAS, 2016",
        n: "4.347 de oameni, opt experimente",
        result:
          "„A vrut să omoare”: 86,2% la încetinitor, 77,3% la viteza normală. Vederea ambelor viteze micșorează diferența.",
        status: "ține",
      },
      {
        cite: "Schütz, Betsch & Plessner, Psychology of Sport and Exercise, 2026",
        n: "380 de oameni, patru experimente",
        result:
          "Cu cât filmul e mai încet, cu atât fapta pare mai intenționată. Personaje desenate și sport real.",
        status: "mic",
      },
      {
        cite: "Mather & Breivik, Royal Society Open Science, 2020",
        n: "80 de arbitri, 60 de faze",
        result:
          "La arbitri de elită, încetinitorul n-a făcut faultul să pară mai intenționat: 53,8% față de 56,3%.",
        status: "contestat",
      },
    ],
  },
  {
    id: "lux-incetinit",
    domain: "strategie",
    node: "str",
    title:
      "Încetinit, produsul pare mai de lux, dar omul care se bucură de el poate părea prefăcut",
    kicker: "Dubois & coautor, Journal of Marketing Research, 2023 · Yin, Jia & Zheng, 2021",
    summary:
      "Același clip cu un produs, filmat încetinit, l-a făcut să pară mai de lux decât la viteza normală, în 12 experimente cu peste 27.000 de oameni. Au crescut și prețul acceptat, și apăsările pe reclamă. Cu oameni în cadru a ieșit și pe dos: gestul de a gusta sau de a se bucura a părut făcut pentru reclamă, iar produsul a atras mai puțin. Încetinește lucrul, nu bucuria.",
    mechanism:
      "Încetinitorul îi lasă probabil omului timp să se piardă în imagine, iar de acolo vine ideea de plăcere și de lux. La un om, timpul în plus îi face gestul să pară calculat. E aceeași impresie care face fapta din reluare să pară intenționată.",
    substrate:
      "Nu e un scaner. S-au cerut note, prețul maxim și alegeri, iar pe teren s-au numărat apăsări, vizionări și aprecieri. Din rezumate nu reiese că s-ar fi numărat vânzări.",
    evidence:
      "Jung și Dubois, „When and How Slow Motion Makes Products More Luxurious”, Journal of Marketing Research, 2023, 60:1177–1196 (am citit rezumatul): 12 experimente, 27.227 de oameni din SUA, Marea Britanie și Franța, cinci cu planul scris dinainte. Ciocolata, șamponul, apa minerală și vinul filmate încetinit au părut mai de lux; au crescut prețul acceptat, dorința de cumpărare și apăsările pe reclamă, mai ales la cine căuta lux. Când imaginea era neclară sau se bloca, efectul slăbea. Stuppy, Landwehr și McGraw, Journal of Marketing Research, 2023, 61:185–203 (am citit rezumatul): o bază mare de clipuri scurte și șase experimente. Clipurile încetinite au strâns mai multe vizionări și aprecieri, iar marca a plăcut mai mult, mai ales la lucruri plăcute și mișcări greu de prins cu ochiul. Unde lumea voia energie, clipul grăbit a mers mai bine. Yin, Jia și Zheng, Journal of Marketing Research, 2021, 58:1007–1024 (am citit rezumatul): șapte studii, unul cu reclame pe Facebook. Cu oameni care folosesc și savurează produsul, încetinitorul a scăzut atracția, fiindcă purtarea lor a părut voită și făcută din interes; cu personaje care nu sunt oameni, a ajutat.",
    signature: "„Uite cum curge. Vreau și eu.”",
    recognize:
      "Uită-te ce e încetinit: lucrul sau omul? Dacă cineva mușcă și închide ochii cu încetinitorul, întreabă-te dacă l-ai crede la viteza normală.",
    design:
      "Filmează încetinit, de aproape, o singură mișcare a produsului: spuma, cusătura care se întinde, uleiul care curge. O secundă sau două ajung. Restul clipului lasă-l la viteza vieții, mai ales când un om gustă, probează sau vorbește. Dacă produsul e despre viteză și distracție, grăbește filmarea. În reclamă și pe pagina produsului, la fel: materialul încetinit, nu modelul care zâmbește. Proba: același clip, cu și fără încetinire, în aceleași zile; numeri comenzile, nu aprecierile. Durata și proba sunt ale noastre.",
    refuse:
      "Nu ascunde cu încetinitorul cum merge de fapt produsul: dacă tremură sau curge greu, arată-l și la viteza reală. Prezentarea care induce în eroare e acțiune înșelătoare: Legea 363/2007, articolul 6.",
    limits:
      "Am citit doar rezumatele; ele nu spun cât de mare e câștigul. Partea despre lux vine de la o singură echipă, pe lucruri de mâncat, de băut și de spălat. La haine, unelte sau servicii nu știm. Regula „lucrul da, omul nu” e citirea noastră din trei studii care au filmat lucruri diferite, nu un rezultat testat.",
    tags: ["slow-motion", "dubois", "stuppy", "landwehr"],
    related: ["reluarea-incetinita", "produs-in-mana", "scump-si-bun", "emotie-din-produs"],
    protocols: [
      {
        cite: "Dubois & coautor, J. Marketing Research, 2023, produsul filmat încetinit",
        n: "27.227 de oameni, 12 experimente",
        result:
          "Produsul filmat încetinit a părut mai de lux. Au crescut prețul acceptat, dorința de cumpărare și apăsările pe reclamă.",
        status: "mic",
      },
      {
        cite: "Stuppy, Landwehr & McGraw, J. Marketing Research, 2023",
        n: "nu e un experiment cu N citit aici. O bază mare de clipuri și șase experimente; rezumatul nu spune câți oameni",
        result:
          "Clipurile scurte încetinite au plăcut mai mult și au strâns mai multe vizionări, mai ales la mișcări plăcute și complicate.",
        status: "mic",
      },
      {
        cite: "Yin, Jia & Zheng, J. Marketing Research, 2021",
        n: "nu e un experiment cu N citit aici. Șapte studii; rezumatul nu spune câți oameni",
        result:
          "Când un om savurează produsul cu încetinitorul, pare că o face din interes, iar produsul atrage mai puțin.",
        status: "mic",
      },
    ],
  },
  {
    id: "cadru-vertical",
    domain: "strategie",
    node: "acc",
    title: "Pe telefon, o reclamă filmată pe verticală a fost văzută până la capăt mai des",
    kicker: "Mulier, Slabbinck & Vermeir, Journal of Interactive Marketing, 2021",
    summary:
      "O reclamă video a fost pusă pe Facebook pe verticală și pe orizontală: pe telefon, varianta verticală a fost dusă până la capăt în 62 de cazuri din 100, cea orizontală în 49. A strâns și mai multe reacții. În laborator, tinerii au spus că se uită mai ușor când nu trebuie să întoarcă telefonul. Vânzări nu s-au numărat.",
    mechanism:
      "Clipul vertical umple ecranul fără să miști telefonul. Cel orizontal rămâne o fâșie sau cere să-l întorci. În laborator, efortul mai mic a mers împreună cu un clip mai ușor de urmărit, dar numai la cei tineri. Pentru Facebook, explicația e o presupunere.",
    substrate:
      "Nu e un scaner. S-au numărat pe Facebook redările duse până la capăt și reacțiile. În laborator, oamenii au dat note.",
    evidence:
      "Mulier, Slabbinck și Vermeir, Journal of Interactive Marketing, 2021, 55:1–15 (am citit rezumatul și varianta scurtă a autorilor). Pe teren: 2.377 de oameni cu Facebook pe telefon au primit la întâmplare o reclamă inventată, verticală (1.266) sau orizontală (1.111). Dusă până la capăt: 61,90% față de 49,01% (p < 0,001). Văzută cel puțin trei secunde: 68,19% față de 58,69%. Aprecieri, apăsări, comentarii și distribuiri la un loc: 68,54% față de 58,97%. În laborator, 110 tineri și o reclamă Nike: efort 1,75 față de 2,47 din 7, ușor de urmărit 5,66 față de 4,99. În al doilea test, 109 oameni între 18 și 65 de ani, în medie de 23: diferențele n-au mai fost sigure; celor foarte tineri le era mai ușor pe verticală, celor mai în vârstă nu.",
    signature: "„Nu întorc eu telefonul pentru o reclamă.”",
    recognize:
      "Deschide clipul pe telefon, ținut normal. Dacă vezi două benzi negre și o fâșie la mijloc, îi ceri omului un gest în plus.",
    design:
      "Pentru Reels, TikTok, Shorts și reclame pe telefon, filmează pe verticală de la început, cu produsul spre mijloc, nu tăia mai târziu dintr-un clip lat. Pentru un film lung, privit și pe calculator sau pe televizor, rămâi pe lat. Un clip vechi, lat, îl poți salva: mărește partea cu produsul până umple ecranul și pune textul în locul rămas. Proba: aceleași secunde, două forme, aceleași zile; numeri comenzile, nu doar redările. Împărțirea pe locuri e a noastră, nu din studiu.",
    refuse:
      "Când tai un clip lat pe verticală, nu lăsa afară condiția scrisă pe margine. O informație esențială ascunsă e omisiune înșelătoare: Legea 363/2007, articolul 7.",
    limits:
      "Un singur test pe teren, pe Facebook, cu o reclamă inventată, acum câțiva ani; între timp lumea s-a obișnuit și mai mult cu verticala. S-au numărat redări și reacții, nu comenzi. Platforma alege cui arată fiecare variantă, deci grupurile pot să nu fie la fel. Cei mai în vârstă au fost puțini în test, iar la ei avantajul n-a apărut.",
    tags: ["mulier", "slabbinck", "reels"],
    related: ["sortare-algoritmica", "vizualizari-nu-vanzari", "text-mediu"],
    protocols: [
      {
        cite: "Mulier, Slabbinck & Vermeir, J. Interactive Marketing, 2021",
        n: "2.377 de oameni pe Facebook; 110 și 109 în laborator",
        result:
          "Reclama verticală a fost dusă până la capăt în 61,9% din cazuri, cea orizontală în 49%. Reacții: 68,5% față de 59%.",
        status: "mic",
      },
    ],
  },
  {
    id: "poza-memorabila",
    domain: "strategie",
    node: "hip",
    title:
      "Pozele se țin minte mai bine decât cuvintele, mai ales când cuvintele arată toate la fel",
    kicker: "Ensor, Surprenant & Neath, Memory & Cognition, 2019 · Baadte & Meinhardt-Injac, 2019",
    summary:
      "Ținem minte mai bine pozele decât cuvintele, iar asta s-a văzut de multe ori, la copii, la adulți și la oameni în vârstă. Avantajul nu pare să vină dintr-o putere specială a imaginii. Când cuvintele au fost scrise fiecare altfel, iar pozele au fost alb-negru și asemănătoare, el a dispărut. Contează deci mult cât de diferit arată un lucru de cele din jur.",
    mechanism:
      "Două poze seamănă rar între ele, două cuvinte negre pe alb seamănă mereu. Probabil ce arată diferit se regăsește mai ușor în minte. Explicația veche, că poza se păstrează și ca imagine, și ca vorbă, se potrivește mai prost cu testele acestea, spun autorii.",
    substrate:
      "Nu e un scaner. Oamenii au văzut șiruri de poze și de cuvinte, apoi au spus pe care le mai văzuseră sau le-au reamintit.",
    evidence:
      "Standing, Quarterly Journal of Experimental Psychology, 1973, 25:207–222 (am citit rezumatul): patru experimente; pozele se recunosc și se reamintesc mai bine decât cuvintele. Baadte și Meinhardt-Injac, British Journal of Developmental Psychology, 2019, 37:382–395 (am citit rezumatul): 59 de copii de 11–13 ani și 40 de tineri; perechile de poze s-au ținut minte mai bine decât cele de cuvinte, cam la fel la ambele vârste. Adams, Sherman și Williams, Behavior Research Methods, 2024, 56:3861–3872, citit pe secțiuni, numesc avantajul foarte robust, de la copii la vârstnici. Cât de bine: după 2.500 de obiecte văzute în cinci ore și jumătate, oamenii le recunoșteau în 92% din cazuri lângă unul de alt fel (Brady și colab., PNAS, 2008, am citit rezumatul). De unde vine: Ensor, Surprenant și Neath, Memory & Cognition, 2019, 47:182–193 (am citit rezumatul), patru experimente în care cuvintele au primit fonturi, mărimi și culori diferite, iar într-unul pozele au fost alb-negru și așezate la fel. Între pozele alb-negru și cuvintele scrise fiecare altfel n-a mai fost nicio diferență. Higdon și colab., Quarterly Journal of Experimental Psychology, 2024, 78:180–191 (am citit rezumatul), aceeași echipă: la fel și la perechi, și la reamintit din memorie.",
    signature: "„Nu mai știu cum îi zice, dar știu cum arăta.”",
    recognize:
      "Închide reclama și întreabă pe cineva după o oră ce era în ea. Dacă povestește poza și nu știe numele, numele era scris ca toate celelalte cuvinte.",
    design:
      "Ce vrei să rămână în minte arată-l: produsul folosit, nu numele lui pe un fundal gol. Dacă trebuie ținut minte un cuvânt, marca sau prețul, fă-l să arate altfel decât restul: altă mărime, altă culoare, dar ușor de citit. În clip, pune pe ecran un obiect sau un loc nou la fiecare idee, nu aceeași față pe același fundal. Într-o listă de produse, alege o poză care nu seamănă cu ale vecinilor. Proba, a noastră: după o oră, întreabă cinci oameni ce țin minte și ce se vindea.",
    refuse:
      "Nu pune o poză puternică fără legătură cu produsul doar ca să fie ținută minte, și nu arăta ceva ce omul nu primește.",
    limits:
      "Sunt liste de obiecte și de cuvinte, în laborator, nu reclame văzute în fugă. A ține minte poza nu înseamnă a ține minte marca: la reclamele cu momeală sexuală, reclama s-a ținut minte, marca nu. Testele cu cuvinte scrise diferit vin toate de la aceeași echipă, iar rezumatele nu spun câți oameni au fost. Procentele de felul „ținem minte atât din ce vedem” nu vin de aici.",
    tags: ["ensor", "higdon", "baadte", "picture-superiority"],
    related: ["restorff", "concret", "momeala-sexuala", "procente-din-neant"],
    protocols: [
      {
        cite: "Baadte & Meinhardt-Injac, British J. Developmental Psychology, 2019",
        n: "59 de copii și 40 de tineri",
        result:
          "Perechile de poze s-au ținut minte mai bine decât cele de cuvinte, cam la fel la copii și la tineri.",
        status: "ține",
      },
      {
        cite: "Ensor, Surprenant & Neath, Memory & Cognition, 2019",
        n: "nu e un experiment cu N citit aici. Patru experimente; rezumatul nu spune câți oameni",
        result:
          "Cu fiecare cuvânt scris altfel, avantajul pozelor scade sau dispare. Contează cât de diferit arată fiecare.",
        status: "mic",
      },
    ],
  },
];
