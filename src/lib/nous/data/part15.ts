import type { Entry, Protocol } from "@/lib/nous/types";

function card(
  row: Omit<Entry, "domain" | "protocols"> & { domain?: Entry["domain"]; protocols: Protocol[] },
): Entry {
  return { domain: row.domain ?? "individ", ...row };
}

export const part15: Entry[] = [
  card({
    id: "auto-referinta",
    node: "dmn",
    title: "Auto-referința",
    kicker: "Rogers, Kuiper & Kirker, JPSP, 1977",
    summary:
      "Un adjectiv judecat după „mă descrie?” a fost reamintit mai bine decât același fel de adjectiv judecat după sens. Nu e o lege că orice mesaj cu „tu” convinge. E o urmă de memorie mai tare când omul se folosește pe sine ca reper.",
    mechanism:
      "Sarcina de auto-referință cere să compari cuvântul cu ce știi despre tine. Urma rămâne mai specifică decât la o judecată de sinonim sau de sens. La reamintire, urma asta iese mai ușor. Un clip care spune „satul tău” poate folosi același reper. Studiul nu a măsurat clipuri.",
    substrate:
      "Nu e o scanare. Este reamintire incidentală de adjective. Legătura cu rețeaua sinelui e o inferență, nu un rezultat al acestui protocol.",
    evidence:
      "Journal of Personality and Social Psychology, 1977, 35:677–688. Experimentul 1: 32 de studenți, 16 femei și 16 bărbați, vârsta medie 20,2 ani. 40 de adjective, câte un sfert pe sarcină. Media cuvintelor reamintite: structural 0,34, fonemic 0,68, semantic 1,33, auto-referință 2,84. Efectul sarcinii F(3,93) = 29,01, p < 0,001. Experimentul 2: 27 de studenți, vârsta medie 27,7 ani, testare în grup. Reamintirea ajustată: structural 0,20, fonemic 0,19, semantic 0,23, auto-referință 0,32. F(3,78) = 4,20, p < 0,01. Diferența semantic față de auto-referință, p < 0,05.",
    signature: "După un text, ții minte fraza care te-a numit și uiți fraza care a numit instituția.",
    recognize: "Dacă reții doar ce te-a atins pe tine, memoria a lucrat pe reperul sinelui, nu pe importanța faptului.",
    design: "Leagă faptul de omul care ascultă, fără să inventezi că faptul e despre el.",
    refuse: "Nu lipi „tu” pe o cifră ca să pară că cifra e a omului, dacă nu e.",
    limits:
      "Sunt adjective de personalitate, nu știri și nu clipuri. Experimentul 1 are 32 de oameni, al doilea 27. Reamintirea mai bună nu spune că omul a crezut adjectivul. În reclame, „tu” stă lângă o acțiune sau un folos, nu lângă o însușire: Meta respinge reclama care pare să știe boala, vârsta, datoriile, religia sau numele omului.",
    tags: ["rogers", "auto-referinta", "sine", "reamintire", "kuiper", "kirker"],
    related: ["sine-narativ", "transport-narativ", "protocol-testare"],
    protocols: [
      {
        cite: "Rogers, Kuiper & Kirker, JPSP, 1977, exp. 1",
        n: "32 de studenți",
        result:
          "Media reamintită: auto-referință 2,84, semantic 1,33, fonemic 0,68, structural 0,34. F(3,93) = 29,01.",
        status: "ține",
      },
      {
        cite: "Rogers, Kuiper & Kirker, JPSP, 1977, exp. 2",
        n: "27 de studenți",
        result: "Reamintire ajustată: auto-referință 0,32, semantic 0,23. F(3,78) = 4,20, p < 0,01.",
        status: "mic",
      },
    ],
  }),
  card({
    id: "concret",
    node: "hip",
    title: "Cuvintele concrete",
    kicker: "Paivio, Walsh & Bons, 1994 · Packard & Berger, 2021",
    summary:
      "Cuvintele pe care le poți vedea cu ochii minții se țin minte, în general, mai bine decât cele abstracte. Iar clienții cărora angajații le-au vorbit concret au fost mai mulțumiți și au cumpărat mai mult.",
    mechanism:
      "Teoria dublei codări: un cuvânt concret poate lăsa și o urmă verbală, și o imagine. Un cuvânt abstract rămâne mai ales verbal. De aceea „vadul” se ține mai ușor decât „procedura”. Saltul de la liste de cuvinte la un clip nu e măsurat în textul citit. La clienți, vorba concretă pare să arate că cineva îi ascultă.",
    substrate:
      "Nu e o scanare. La cuvinte s-a măsurat ce țin minte oamenii. La clienți, nota dată după apel, banii cheltuiți în următoarele 90 de zile și, în experimente, dorința de a cumpăra.",
    evidence:
      "Paivio, Walsh și Bons, Journal of Experimental Psychology: Learning, Memory, and Cognition, 1994, 20:1196–1204. Am citit rezumatul. Două experimente pe perechi de substantive, reamintire liberă, reamintire cu indiciu și integrare. La reamintirea cu indiciu și la integrare, concretețea și relația au fost independente în ambele studii. La reamintirea liberă, efectele au fost independente în experimentul 1 și interactive pe subiecți, nu pe itemi, în experimentul 2. Rezumatul nu dă numărul de oameni și nici mediile. Packard și Berger, Journal of Consumer Research, 2021: 185 de apeluri la un magazin online de haine din Statele Unite și 941 de mesaje la un magazin online din Canada. O vorbire mai concretă cu o abatere standard a mers cu +9% mulțumire și cu cel puțin +13% cheltuială în următoarele 90 de zile. În firme e o legătură, nu o cauză. În trei experimente, cu 206, 481 și 415 oameni care citeau răspunsul unui angajat, vorba concretă a crescut mulțumirea și dorința de a cumpăra.",
    signature: "După o explicație, rămâne obiectul pe care îl poți vedea și cade cuvântul general.",
    recognize: "Dacă poți desena ce s-a spus, fraza era concretă. Dacă rămâne doar eticheta, era abstractă.",
    design: "Pune lucrul care se vede înaintea categoriei. Categoria poate veni după. „Tricoul gri”, nu „produsul”.",
    refuse: "Nu înlocui un fapt abstract adevărat cu o imagine inventată doar ca să se țină minte.",
    limits:
      "Din articolul din 1994 am citit rezumatul, nu tabelele, deci nu spun cât de mare e avantajul la memorie. Listele de cuvinte nu sunt un clip. Studiul cu clienți e al unei singure echipe și măsoară cum răspunde un angajat, nu un text de reclamă. Când angajatul încurca ce voia omul, vorba concretă nu a mai ajutat.",
    tags: ["paivio", "concret", "abstract", "imagine", "dubla-codare"],
    related: ["protocol-fluenta", "auto-referinta", "transport-narativ"],
    protocols: [
      {
        cite: "Paivio, Walsh & Bons, JEP:LMC, 1994",
        n: "nu e un experiment cu N citit aici. Rezumatul nu dă N",
        result:
          "Rezumatul spune că, la reamintirea cu indiciu și la integrare, concretețea și relația au fost independente. Nu tipărește N și nici mediile.",
        status: "mic",
      },
      {
        cite: "Packard & Berger, Journal of Consumer Research, 2021",
        n: "185 de apeluri și 941 de mesaje reale, la două firme; 1.102 oameni în trei experimente",
        result:
          "Când angajații au vorbit mai concret, clienții au fost mai mulțumiți și au cheltuit mai mult: +9% mulțumire și cel puțin +13% cheltuială la o abatere standard, o legătură. În experimente au crescut mulțumirea și dorința de a cumpăra. Autorii spun că vorba concretă arată că ești ascultat.",
        status: "mic",
      },
    ],
  }),
  card({
    id: "restorff",
    node: "hip",
    title: "Efectul von Restorff",
    kicker: "von Restorff, 1933, citită prin Hunt, 1995",
    summary:
      "Într-o listă în care aproape totul seamănă, elementul diferit se reamintește mai bine. Izolarea nu cere ca elementul să sară în ochi din prima clipă. Originalul din 1933 nu l-am citit în germană. Cifrele de mai jos sunt cele pe care Hunt le tipărește din acel studiu și din replica lui.",
    mechanism:
      "Celelalte elemente se lipesc între ele prin asemănare. Izolatul rămâne distinct. Hunt arată că von Restorff a pus izolatul pe poziția a doua sau a treia, înainte ca lista să aibă un context, și efectul tot a apărut. Saliența vizuală poate ajuta. Nu e condiția necesară în aceste date.",
    substrate:
      "Nu e o măsurătoare de hipocamp. Este reamintire liberă după o pauză de zece minute.",
    evidence:
      "Hunt, Psychonomic Bulletin & Review, 1995, 2:105–112. Hunt scrie că studiul din 1933 a avut 15 subiecți, liste de 10 elemente, prezentare 1,5 secunde, apoi 10 minute de citit un text. Reamintirea medie a izolatului: 0,70 pe lista de izolare, 0,40 pe lista de control. Replica lui Hunt: 40 de studenți, câte 20 pe condiție, izolatul doar pe poziția a doua. Silaba izolată 0,70, cifra izolată 0,80. Pe listele fără izolare: silaba 0,40, cifra 0,30. Hunt notează că von Restorff nu spune de câte ori izolatul a stat pe poziția a doua sau a treia. Ce atrage privirea e altă întrebare: în 122 de rezultate adunate despre privire și alegere, locul din mijloc, ρ = 0,43, și mărimea, ρ = 0,35, au contat mai mult decât contrastul și culoarea, ρ = 0,13 (Orquin, Lahm și Stojić, Psychological Bulletin, 2021; am citit rezumatul). Și ce se vinde e alta: în magazine online, 81 de variante cu alte culori au dat în medie 0,0% venit pe vizitator, iar 197 de variante cu butoane, −0,2% (Browne și Swarbrick Jones, 2017, de la Qubit, firmă care vindea astfel de teste).",
    signature: "Dintr-un șir de lucruri la fel, rămâne cel care nu semăna.",
    recognize: "Dacă ții minte doar elementul care a rupt șirul, izolarea a lucrat, nu neapărat importanța lui.",
    design: "Un singur element diferit, dacă diferența e adevărată. Un șir în care totul strigă nu mai izolează nimic. Fă diferența prin conținut sau imagine, nu prin multe majuscule, „!!!” sau litere stricate: Google și TikTok le resping în reclame.",
    refuse: "Nu face un fapt fals să iasă în evidență doar ca să fie ținut minte.",
    limits:
      "15 și 40 de oameni, liste de silabe și cifre, nu imagini de clip. Legea spune ce rămâne în minte, nu ce atrage privirea și nici ce se cumpără: în magazine online, un buton schimbat sau o altă culoare nu a adus, în medie, venit în plus. Nu am citit articolul german din 1933. Cifrele sunt cele tipărite de Hunt.",
    tags: ["restorff", "izolare", "distinct", "hunt", "memorie"],
    related: ["pozitie-seriala", "amplificare-vizuala", "concret"],
    protocols: [
      {
        cite: "von Restorff, 1933, cifre tipărite de Hunt, 1995",
        n: "15 subiecți, după Hunt",
        result: "Reamintirea izolatului: 0,70 pe lista de izolare, 0,40 pe control. Articolul german nu l-am citit.",
        status: "mic",
      },
      {
        cite: "Hunt, Psychonomic Bulletin & Review, 1995",
        n: "40 de studenți, câte 20 pe condiție",
        result: "Silabă izolată 0,70 față de 0,40. Cifră izolată 0,80 față de 0,30. Izolatul a stat pe poziția a doua.",
        status: "mic",
      },
    ],
  }),
  card({
    id: "incarcare-cognitiva",
    node: "pfc",
    title: "Încărcarea cognitivă",
    kicker: "Sweller, Cognitive Science, 1988",
    summary:
      "Unor elevi li s-a cerut un răspuns anume, altora să afle tot ce pot. Au terminat la fel de repede, dar primii au ținut minte mai prost cum era făcută problema. Când mintea duce prea multe deodată, pare să rămână mai puțin loc pentru ce ar trebui ținut minte.",
    mechanism:
      "Analiza mijloace-scop ține simultan starea de acum, ținta, diferența și operatorii. Capacitatea folosită acolo nu mai e liberă pentru schema problemei. O țintă nespecifică, „află cât mai multe laturi”, a lăsat mai puține erori la reproducerea de după.",
    substrate:
      "Nu e o scanare. Este timp, erori de calcul și erori de reproducere a diagramei.",
    evidence:
      "Sweller, Cognitive Science, 1988, 12:257–285. 24 de elevi de 15–16 ani dintr-o clasă din Sydney, câte 12 pe condiție, șase probleme de trigonometrie. Timpul total de rezolvare nu a diferit, F(1,22) = 0,17. Erorile de calcul nu au diferit, F(1,22) = 0. La reproducere, grupul cu țintă nespecifică a făcut mai puține erori de poziție a unghiului, U(12,12) = 29, de valoare a laturii, U = 27, de poziție a laturii, U = 41, și de soluție, U = 17,5. Mediile de eroare la soluție: 3,4 la ținta convențională, 1,5 la ținta nespecifică. Etichetele de segment și valoarea unghiului nu s-au despărțit semnificativ, U = 55 și U = 63. La imagini sunt alte studii, din care am citit doar rezumatele. Pieters, Wedel și Batra, Journal of Marketing, 2010, 249 de reclame: detaliile dese au mers cu mai puțină atenție la marcă, compoziția lucrată cu mai multă atenție la reclamă. Orquin, Lahm și Stojić, 2021: mai puține lucruri în jur s-au legat de mai multă privire, ρ = 0,24. Overgoor și colegii, International Journal of Research in Marketing, 2022, 147.963 de imagini de firmă pe Instagram (numărul e din comunicatul universității): mai multe aprecieri au strâns cele cu varietate medie de culoare și lumină, iar la numărul și așezarea obiectelor, cele foarte simple sau foarte bogate.",
    signature: "Ai rezolvat și nu mai poți desena problema pe care tocmai ai rezolvat-o.",
    recognize: "Dacă după un ecran plin nu poți spune structura, încărcarea a mâncat urma, chiar dacă răspunsul a ieșit.",
    design: "O idee pe cadru. Nu cere omului să țină ținta, metoda și cifra în același moment.",
    refuse: "Nu umple cadrul ca să pară dens, dacă densitatea șterge ce trebuia ținut.",
    limits:
      "24 de elevi, trigonometrie, o clasă. Timpul de rezolvare nu a confirmat încărcarea. Diferența a apărut la reproducere. Nu e un studiu pe clipuri. La reclame, puțin nu înseamnă gol: cu atenție mai slabă au mers detaliile îngrămădite, nu compoziția lucrată. Pe Instagram au strâns mai puține aprecieri și imaginile prea sărace în culoare și lumină, și cele prea încărcate.",
    tags: ["sweller", "incarcare", "schema", "trigonometrie", "memorie"],
    related: ["control-executiv", "concret", "protocol-fluenta"],
    protocols: [
      {
        cite: "Sweller, Cognitive Science, 1988",
        n: "24 de elevi, câte 12 pe condiție",
        result:
          "Timpul de rezolvare nu a diferit, F(1,22) = 0,17. Erorile de reproducere a soluției: 3,4 față de 1,5. U(12,12) = 17,5.",
        status: "mic",
      },
      {
        cite: "Pieters, Wedel & Batra, Journal of Marketing, 2010",
        n: "249 de reclame, testate cu urmărirea privirii",
        result:
          "Detaliile dese au mers cu mai puțină atenție la marcă și mai puțină plăcere față de reclamă. Compoziția lucrată a mers cu mai multă atenție la imagine și la reclama întreagă, cu înțelegere mai bună și mai multă plăcere. E o comparație între reclame, nu o cauză dovedită. Am citit rezumatul, care nu dă numărul de oameni.",
        status: "mic",
      },
    ],
  }),
  card({
    id: "varf-final",
    node: "hip",
    title: "Vârful și capătul durerii",
    kicker: "Redelmeier & Kahneman, Pain, 1996",
    summary:
      "Durerea ținută minte după o procedură s-a legat de momentul cel mai rău și de ultimele minute, nu de cât a durat procedura. Nu e o măsurătoare pe finalul unui clip.",
    mechanism:
      "Judecata de după nu adună fiecare minut. Se uită la vârf și la capăt. Durata, în aceste date, aproape nu a intrat în nota de după. Un final mai blând poate schimba amintirea fără să șteargă vârful.",
    substrate:
      "Nu e o scanare. Pacienții au mutat un cursor pe o scală de la 0 la 10, o dată pe minut, apoi au notat procedura după.",
    evidence:
      "Pain, 1996, 66:3–8. Colonoscopie, n = 154. Litotripsie, n = 133. Nota imediată de după, corelată cu vârful: 0,64 la colonoscopie și 0,63 la litotripsie. Cu durerea de la final: 0,43 și 0,56. Cu durata: 0,03 și 0,11, nesemnificativ. Durata a mers de la 4 la 67 de minute la colonoscopie și de la 18 la 51 la litotripsie. 38% dintre pacienții de colonoscopie și 22% dintre cei de litotripsie au dat cel puțin o dată nota 10. Modelul doar cu vârf și final a lăsat puțin de câștigat când s-au adăugat totalul, media, începutul și durata.",
    signature: "După o oră grea, povestești momentul cel mai rău și cum s-a terminat, nu minutele.",
    recognize: "Dacă judeci o experiență doar după final, verifică vârful și durata înainte să spui că a fost ușoară.",
    design: "Un final liniștit poate fi cinstit. Nu lungi o procedură dureroasă doar ca finalul să arate mai bine.",
    refuse: "Nu construi un final plăcut ca să acoperi un vârf pe care omul l-a trăit.",
    limits:
      "Sunt proceduri medicale, nu clipuri. Corelația nu e o rețetă de montaj. Durata a variat, și tot n-a prezis nota de după.",
    tags: ["kahneman", "redelmeier", "varf", "durere", "amintire"],
    related: ["pozitie-seriala", "negativitate", "apel-frica"],
    protocols: [
      {
        cite: "Redelmeier & Kahneman, Pain, 1996",
        n: "154 de colonoscopii și 133 de litotripsii",
        result:
          "Nota imediată cu vârful: r = 0,64 și 0,63. Cu finalul: 0,43 și 0,56. Cu durata: 0,03 și 0,11.",
        status: "ține",
      },
    ],
  }),
  card({
    id: "pozitie-seriala",
    node: "hip",
    title: "Poziția serială",
    kicker: "Murdock, Journal of Experimental Psychology, 1962",
    summary:
      "Dintr-o listă de cuvinte auzite pe rând, cele de la început și cele de la sfârșit se țin minte mai bine decât cele din mijloc. Studiul descrie curba. Nu dă un singur procent pentru toate listele.",
    mechanism:
      "Primatul ține de primele trei sau patru cuvinte. Recența ține de coadă și e mai lată decât primatul. Murdock a schimbat lungimea listei și ritmul. Forma curbei a rămas. Explicația lui e interferența din interiorul listei, nu o lege despre clipuri.",
    substrate:
      "Nu e o scanare. Studenții au scris cuvintele reamintite, în orice ordine, timp de un minut și jumătate după fiecare listă.",
    evidence:
      "Journal of Experimental Psychology, 1962, 64:482–488. 103 studenți. Șase grupe, fiecare cu altă lungime și alt ritm: 10-2, 20-1, 15-2, 30-1, 20-2, 40-1. Textul spune că fiecare grupă a avut între 15 și 19 oameni. Fiecare om a auzit 80 de liste. Curba are primat pe primele trei-patru cuvinte și recență la capăt. Articolul nu tipărește un singur procent de reamintire pentru toate condițiile. La o imagine e altfel: când apare o scenă pe ecran, privirea merge întâi spre mijloc (Tatler, Journal of Vision, 2007; am citit rezumatul), iar în 122 de rezultate adunate despre privire și alegere, așezarea în mijloc a contat cel mai mult dintre trăsăturile vizuale, ρ = 0,43 (Orquin, Lahm și Stojić, Psychological Bulletin, 2021; am citit rezumatul).",
    signature: "Dintr-o listă lungă, rămân primul lucru și ultimul, iar mijlocul se subțiază.",
    recognize: "Dacă ții minte deschiderea și încheierea și nu mijlocul, poziția a lucrat, nu doar interesul. Doar la ce se citește sau se aude pe rând, nu la o poză.",
    design: "Pune la mijloc doar ce poate fi pierdut. Ce trebuie ținut minte stă la început sau la sfârșit.",
    refuse: "Nu ascunde un fapt în mijlocul listei ca să nu fie reținut.",
    limits:
      "103 studenți, cuvinte comune, reamintire liberă. Nu e un clip și nu e o poveste. Nu e nici o poză: acolo mijlocul e cel mai privit, deci legea nu i se potrivește. Nu transform curba într-un procent unic.",
    tags: ["murdock", "primat", "recenta", "serial"],
    related: ["varf-final", "restorff", "protocol-ebbinghaus"],
    protocols: [
      {
        cite: "Murdock, JEP, 1962",
        n: "103 studenți, grupe de 15 până la 19",
        result:
          "Curba de reamintire liberă are primat pe primele trei-patru cuvinte și recență la capăt. Nu e un singur procent pentru toate lungimile.",
        status: "ține",
      },
    ],
  }),
  card({
    id: "ovsiankina",
    node: "acc",
    title: "Sarcina întreruptă se reia",
    kicker: "Ovsiankina, 1928; meta-analiză Ghibellini & Meier, 2025",
    summary:
      "Când o sarcină e tăiată și omul poate reveni, o reia des. Asta nu e același lucru cu a o ține minte mai bine. Memoria neterminatului nu s-a ținut. Reluarea da.",
    mechanism:
      "Ovsiankina a măsurat dacă omul se întoarce la sarcina întreruptă, nu dacă o reamintește. Meta-analiza din 2025 a unit reluările. Rata stă peste o reluare la întâmplare de 50%. Un clip tăiat la mijloc poate folosi aceeași tensiune. Studiile sunt pe sarcini, nu pe derulare.",
    substrate:
      "Nu e o scanare. Este dacă omul reia sarcina când i se dă voie, după ce a fost oprit.",
    evidence:
      "Ghibellini și Meier, Humanities and Social Sciences Communications, 2025. Din 59 de publicații, 20 au măsurat doar reluarea și una a măsurat și reamintirea, și reluarea. Cu studiul Ovsiankina din 1928, rata ponderată de reluare e 67,00%, pe 21 de publicații. Fără acel studiu, 66,79%, pe 20 de publicații. Autorii spun că e peste 50%. Aceeași meta-analiză, pe 38 de publicații, a găsit raport 0,99 pentru reamintire: neterminatul nu s-a ținut minte mai bine.",
    signature: "Te întorci la ce ai lăsat neterminat, chiar dacă nu ți se cere.",
    recognize: "Dacă revii ca să închizi, nu ca să afli ceva nou, e reluare, nu curiozitate plătită.",
    design: "Închide ce ai deschis. Nu tăia o sarcină doar ca omul să se întoarcă.",
    refuse: "Nu lăsa o treabă neterminată ca să ții omul legat de ecran.",
    limits:
      "67% e o medie pe publicații, nu pe un singur laborator. Sarcinile din paradigmă nu sunt clipuri. Reluarea nu dovedește că neterminatul se ține minte mai bine.",
    tags: ["ovsiankina", "reluare", "intrerupt", "ghibellini", "meier"],
    related: ["zeigarnik", "gol-curiozitate", "reziduu-atentie"],
    protocols: [
      {
        cite: "Ghibellini & Meier, Humanities and Social Sciences Communications, 2025",
        n: "21 de publicații pentru reluare; 38 pentru reamintire",
        result:
          "Reluarea ponderată: 67,00% cu Ovsiankina 1928, 66,79% fără. Reamintirea neterminatului: raport 0,99.",
        status: "ține",
      },
    ],
  }),
  card({
    id: "pratfall",
    node: "dmn",
    title: "Greșeala mică a omului competent",
    kicker: "Aronson, Willerman & Floyd, 1966",
    summary:
      "O cafea vărsată a urcat nota omului care răspunsese aproape la toate întrebările și a coborât nota omului care răspunsese la puține. Comparația doar pe omul competent nu a fost semnificativă.",
    mechanism:
      "Autorii au presupus că omul foarte competent pare prea departe, iar o stângăcie îl face mai apropiat. Aceeași stângăcie, la un om mediocru, îl face să pară și mai mediocru. Interacțiunea a ținut. Creșterea la omul competent, luată singură, nu a trecut pragul.",
    substrate:
      "Nu e o scanare. 48 de studenți au ascultat o bandă și au notat atracția pe opt întrebări, de la −7 la +7.",
    evidence:
      "Psychonomic Science, 1966, 4:227–228. 48 de studenți bărbați din anul doi, Universitatea Minnesota. Patru benzi: competent cu și fără cafea vărsată, mediu cu și fără aceeași cafea. Competentul a răspuns corect la 92% din 50 de întrebări, mediocrul la 30%. Nota de inteligență: 5,73 față de 0,83, t = 6,89. Atracția medie: competent cu greșeală 30,2, competent fără 20,8, mediu fără 17,8, mediu cu greșeală −2,5. Efectul abilității F = 14,90, df = 1/40. Interacțiunea F = 10,33, df = 1/40, p < 0,01. Competent cu greșeală față de competent fără: t = 1,45, p < 0,18, nesemnificativ. Mediu fără față de mediu cu greșeală: t = 3,15, p < 0,01. Textul recrutează 48 și raportează df = 1/40. Nu explică diferența. La reclame nu greșește un om, ci mesajul recunoaște un minus. O’Keefe, 1999 (am citit rezumatul): reclama care spune un minus, fără să-l combată, pare mai de încredere, dar nu convinge mai mult. Hornik și Miniero, 2010 (document de lucru, Universitatea din Tel Aviv), pe 37 de studii doar despre reclame, găsesc totuși un plus mic la convingere, r = 0,11, interval 0,07–0,15. Pe 107 comparații de mesaje de tot felul, 20.111 oameni, diferența de convingere e r = −0,002, interval −0,035 la 0,030 (O’Keefe și Hoeken, Frontiers in Psychology, 2021).",
    signature: "Îl placi mai mult după o stângăcie, dar numai dacă îl credeai deja foarte bun.",
    recognize: "Dacă o greșeală mică îl face mai simpatic pe un om deja competent, e pratfall. Dacă îl face mai slab pe un om mediocru, e aceeași greșeală, alt efect.",
    design: "Dacă ai greșit, spune și îndreaptă. Nu juca o stângăcie ca să cumperi simpatie.",
    refuse: "Nu inventa o greșeală ca să pari mai uman.",
    limits:
      "48 de bărbați, o bandă, o cafea. Creșterea la omul competent nu a fost semnificativă singură. Nu se mută pe orice prezentator și nici pe produse: în reclame, un minus recunoscut crește încrederea. Dacă și convinge mai bine, sintezele nu se înțeleg, iar vânzarea nu au măsurat-o.",
    tags: ["pratfall", "aronson", "willerman", "floyd", "gresala", "cafea"],
    related: ["protocol-aronson", "simpatie", "parasocial"],
    protocols: [
      {
        cite: "Aronson, Willerman & Floyd, Psychonomic Science, 1966",
        n: "48 de studenți; analiza tipărită cu df = 1/40",
        result:
          "Atracție: 30,2, 20,8, 17,8 și −2,5. Interacțiunea p < 0,01. Contrastul competent cu greșeală față de fără: t = 1,45, p < 0,18.",
        status: "contestat",
      },
    ],
  }),
  card({
    id: "fluenta-adevar",
    node: "hip",
    title: "Fluența perceptuală",
    kicker: "Reber & Schwarz, Consciousness and Cognition, 1999",
    summary:
      "Aceeași propoziție, văzută o singură dată, a fost acceptată ca adevărată puțin mai des când culoarea o făcea ușor de citit. Diferența e mică. Culoarea grea a rămas la nivelul întâmplării.",
    mechanism:
      "Fluența perceptuală e citită ca familiaritate, iar familiaritatea e citită ca adevăr. Aici fluența a fost schimbată din contrast, nu din repetare. De aceea efectul nu se poate pune doar pe faptul că omul a mai văzut fraza.",
    substrate:
      "Nu e o scanare. Studenții au apăsat adevărat sau fals după o propoziție de forma „Osorno e în Chile”.",
    evidence:
      "Consciousness and Cognition, 1999, 8:338–342. 235 de studenți au participat. Au fost scoși 6, trei sub medie și trei peste, și au rămas 229. Din 16 propoziții ușor vizibile, media acceptată a fost 8,36, peste întâmplare, t(228) = 2,43, p < 0,01, unilateral. Din 16 propoziții mediu vizibile, media a fost 8,09, la nivelul întâmplării, t(228) = 0,65. Diferența: t(228) = 1,65, p < 0,05, unilateral. Controlul de lizibilitate a avut 8 oameni. Pragurile de citit vin din altă parte: contrastul de 4,5 la 1 e din standardul W3C de accesibilitate, iar litera x de 1,4 mm, citită de la 40 cm, e din Legge și Bigelow, Journal of Vision, 2011. Buchner și Baumgartner, Ergonomics, 2007 (am citit rezumatul): la text roșu pe verde, diferența de culoare nu a ținut locul diferenței de lumină.",
    signature: "O frază clară ți se pare mai adevărată decât aceeași frază ștearsă, fără să fi verificat.",
    recognize: "Dacă încrederea urcă pentru că textul e curat, e fluență, nu o sursă.",
    design: "Fă textul lizibil pentru că omul trebuie să-l poată citi: contrast de cel puțin 4,5 la 1 față de fundal și litera x înaltă de cel puțin 1,4 mm, măsurată cu rigla pe telefon. Contează diferența de lumină, nu cea de culoare. Nu confunda lizibilitatea cu dovada.",
    refuse: "Nu face o minciună ușor de citit ca să pară mai adevărată.",
    limits:
      "Diferența e 8,36 față de 8,09 din 16. Testul diferenței e unilateral. 229 de studenți, propoziții despre orașe, nu titluri de clip.",
    tags: ["reber", "schwarz", "fluenta-adevar", "contrast", "lizibil"],
    related: ["protocol-fluenta", "adevar-iluzoriu", "expunere-mera"],
    protocols: [
      {
        cite: "Reber & Schwarz, Consciousness and Cognition, 1999",
        n: "235 au participat; 229 în analiză",
        result: "Acceptate ca adevărate: 8,36 din 16 la vizibilitate mare, 8,09 la vizibilitate medie. Diferența unilaterală, p < 0,05.",
        status: "mic",
      },
    ],
  }),
  card({
    id: "emotie-raspandire",
    domain: "masa",
    node: "amy",
    title: "Activarea și trimiterea",
    kicker: "Berger & Milkman, Journal of Marketing Research, 2012",
    summary:
      "Pe articolele New York Times, furia, uimirea și utilitatea au urcat șansa de a intra pe lista celor mai trimise. Tristețea a coborât-o. E o corelație pe articole, plus două experimente mici.",
    mechanism:
      "Autorii despart valența de activare. Furia și anxietatea sunt negative și active. Tristețea e negativă și dezactivează. Uimirea e pozitivă și activează. Conținutul pozitiv a fost, în medie, mai trimis. Activarea a contat peste valență.",
    substrate:
      "Nu e o scanare. Codori au notat cât de mult un articol evocă furie, anxietate, uimire sau tristețe. Lista celor mai trimise a fost citită la fiecare 15 minute.",
    evidence:
      "Journal of Marketing Research, 2012, 49:192–205. 6.956 de articole de pe pagina principală, 30 august–30 noiembrie 2008. 20% au ajuns pe lista celor mai trimise. O creștere de o abatere standard a schimbat probabilitatea ajustată de a intra pe listă: furie +34%, uimire +30%, utilitate practică +30%, interes +25%, anxietate +21%, emoționalitate +18%, surpriză +14%, pozitivitate +13%, timp în capul paginii +20%, tristețe −16%. Studiul 2a: 49 de participanți. Studiul 2b: 45. Pe reclame video, Tellis și colegii, Journal of Marketing, 2019 (am citit rezumatul): amuzamentul, entuziasmul, inspirația și căldura au mers cu mai multe distribuiri, informația cu mai puține, în afară de cumpărăturile riscante. Trimis nu înseamnă deschis: în 22.743 de experimente cu titluri Upworthy, tristețea a crescut puțin clicurile, bucuria și teama le-au scăzut, iar la furie nu s-a văzut un efect sigur (Robertson și colegii, Nature Human Behaviour, 2023). Și nici cumpărat. În 86 de studii despre postările firmelor, emoția a mers cu mai multe reacții (aprecieri, comentarii, distribuiri), iar foloasele produsului cu mai multe vânzări (Liadeli și colegii, Journal of Marketing, 2023; am citit rezumatul și prezentarea autorilor). La 131 de studenți, reclama emoționantă fără legătură cu produsul a fost mai dorită la trimis decât cea informativă, dar dorința de cumpărare a fost 2,53 din 7, față de 3,37. Când produsul făcea parte din poveste, reclama emoționantă a mers la amândouă: 3,53 la cumpărare (Akpinar și Berger, Journal of Marketing Research, 2017).",
    signature: "Un text care ridică furia sau uimirea pleacă mai departe decât unul care doar întristează.",
    recognize: "Dacă un articol e trimis pentru că arde, nu pentru că e verificat, activarea a făcut drumul.",
    design: "Un moment trist poate exista. Studiul nu spune să-l pui ca să fie trimis, pentru că tristețea a coborât trimiterea. Într-o reclamă, leagă emoția de produs, nu de altceva.",
    refuse: "Nu fabrica furie ca să urci o listă de trimiteri.",
    limits:
      "O publicație, trei luni din 2008, lista celor mai trimise, nu un clip. Experimentele au 49 și 45 de oameni. Procentele sunt pe o abatere standard, nu pe un cuvânt. La reclame video, cu trimiterea au mers emoțiile plăcute: amuzament, entuziasm, inspirație, căldură. Legea spune ce se trimite, nu ce se deschide și nici ce se cumpără.",
    tags: ["berger", "milkman", "furie", "uimire", "tristete", "viral"],
    related: ["protocol-brady", "negativitate", "tabara-cealalta"],
    protocols: [
      {
        cite: "Berger & Milkman, JMR, 2012",
        n: "6.956 de articole; studiul 2a: 49; studiul 2b: 45",
        result:
          "O abatere standard: furie +34%, uimire +30%, utilitate +30%, surpriză +14%, tristețe −16%.",
        status: "ține",
      },
    ],
  }),
  card({
    id: "tabara-cealalta",
    domain: "masa",
    node: "amy",
    title: "Cuvântul despre tabăra cealaltă",
    kicker: "Rathje, Van Bavel & van der Linden, PNAS, 2021",
    summary:
      "În postări politice din Statele Unite, fiecare cuvânt despre tabăra cealaltă a urcat șansa de distribuire cu circa 67%. Autorii spun că rezultatul e corelațional.",
    mechanism:
      "Limbajul despre grupul din afară a prezis distribuiri și reacții „furios” mai tare decât limbajul emoțional sau moral-emoțional. Limbajul despre propriul grup nu a prezis distribuirea. Nu e o dovadă că algoritmul a cauzat efectul. Autorii nu au putut vedea algoritmul.",
    substrate:
      "Nu e o scanare. Sunt dicționare de cuvinte pe postări de presă și de membri ai Congresului.",
    evidence:
      "PNAS, 2021, 118:e2024292118. n = 2.730.215 postări. Meta-analiza internă pe opt seturi: fiecare cuvânt despre tabăra cealaltă, exp(b) = 1,67, interval 1,43–1,69, circa 67%. Tabăra proprie: exp(b) = 1,05, interval 0,90–1,22, p = 0,563. Afectul negativ: circa 14% pe cuvânt. Moral-emoțional: circa 10% pe cuvânt. Reacția „furios” la limbajul despre tabăra cealaltă: exp(b) = 2,19, interval 1,68–2,84. Textul spune și 4,8, și 4,7 pentru raportul față de afectul negativ. Țin ambele formulări.",
    signature: "Postarea care numește tabăra cealaltă strânge mai multe distribuiri decât cea care își laudă tabăra.",
    recognize: "Dacă un text crește doar când numește adversarul, distribuirea măsoară tabăra, nu faptul.",
    design: "Numește un adversar doar dacă faptul cere numele. Nu-l pune ca să urce distribuirea.",
    refuse: "Nu scriu un text care cumpără distribuiri din furia împotriva unei tabere.",
    limits:
      "Corelație, politică americană, anii dinaintea alegerii din 2020. Nu e un experiment. Nu se mută automat pe alt subiect sau pe altă țară.",
    tags: ["rathje", "tabara", "outgroup", "distribuire", "furios"],
    related: ["protocol-brady", "identitate-sociala", "emotie-raspandire"],
    protocols: [
      {
        cite: "Rathje, Van Bavel & van der Linden, PNAS, 2021",
        n: "2.730.215 postări",
        result:
          "Fiecare cuvânt despre tabăra cealaltă: circa 67%, exp(b) = 1,67, interval 1,43–1,69. Autorii spun că e corelație.",
        status: "ține",
      },
    ],
  }),
  card({
    id: "valoare-impartire",
    domain: "masa",
    node: "dmn",
    title: "Valoarea trimiterii",
    kicker: "Scholz et al., PNAS, 2017",
    summary:
      "În două grupuri mici scanate, activitatea din sistemul de valoare a prezis cât de des au fost trimise 80 de articole de sănătate. Semnalul despre sine a trecut prin acea valoare. Nu e o rețetă de titlu.",
    mechanism:
      "Autorii spun că omul cântărește ce spune trimiterea despre el și ce face pentru ceilalți. Cele două intră într-o valoare comună. Valoarea, nu intenția declarată singură, s-a legat de trimiterile populației.",
    substrate:
      "Scanare fMRI. Regiuni de valoare: striat ventral și cortex prefrontal ventromedial. Regiuni de sine: cortex prefrontal medial și precuneus.",
    evidence:
      "PNAS, 2017, 114:2881–2886. Studiul 1: 43 selectați, 2 scoși, 41 în analiză, 29 femei, vârsta 18–24. Studiul 2: 40 selectați, 1 scos, 39 în analiză. Aceleași 80 de articole, alese din 760. Articolele au fost trimise de 117.611 ori în 30 de zile. Activitatea neurală singură a explicat 17,5% și 9,6% din variația trimiterilor. Intenția declarată a explicat 11,3% și 13,8%. Împreună, 19,2% și 19,1%.",
    signature: "Trimiți un text pentru că spune ceva despre tine, nu doar pentru că e util altcuiva.",
    recognize: "Dacă apeși trimite ca să arăți cine ești, valoarea de sine a intrat în gest.",
    design: "Un text poate fi util fără să ceară omului să se vândă pe sine când îl trimite.",
    refuse: "Nu construi un text a cărui singură treabă e să-l facă pe om să pară mai bun când îl distribuie.",
    limits:
      "41 și 39 de oameni tineri, 80 de articole de sănătate, o publicație. Predicția neurală nu e o cauză măsurată pe fiecare cititor.",
    tags: ["scholz", "impartire", "valoare", "sine", "fmri"],
    related: ["auto-referinta", "emotie-raspandire", "sine-narativ"],
    protocols: [
      {
        cite: "Scholz et al., PNAS, 2017",
        n: "41 și 39 de participanți scanați; 80 de articole; 117.611 distribuiri",
        result: "Activitatea neurală a explicat 17,5% și 9,6% din variația trimiterilor. Intenția declarată: 11,3% și 13,8%.",
        status: "mic",
      },
    ],
  }),
  card({
    id: "aproape-de-casa",
    domain: "masa",
    node: "dmn",
    title: "Proximitatea știrii",
    kicker: "Trilling, Tolochko & Burscher, 2017",
    summary:
      "Pe șase site-uri de știri din Olanda, un subiect intern a fost trimis de 1,29 ori mai des pe Twitter și de 1,80 ori mai des pe Facebook decât un subiect care nu era intern. Manualul rotunjește la 1,3–1,8. Articolul tipărește 1,29 și 1,80.",
    mechanism:
      "Apropierea de casă, geografică sau culturală, a prezis trimiterile mai tare decât conflictul. Interesul uman a contat pe Facebook, nu pe Twitter. E un model pe articole, nu un experiment.",
    substrate:
      "Nu e o scanare. Sunt caracteristici de articol și numărul de trimiteri.",
    evidence:
      "Journalism & Mass Communication Quarterly, 2017, 94:38–60. Din 139.132 de articole strânse au rămas 132.682 în model. Subiect intern: IRR 1,286 pe Twitter, interval 1,269–1,302, și 1,797 pe Facebook, interval 1,741–1,854. Textul spune 1,29 și 1,80. Conflict: 1,11 pe Twitter și 1,09 pe Facebook. Interes uman: 1,003 pe Twitter, nesemnificativ, și 1,333 pe Facebook. Țară neoccidentală: 0,83 și 0,69 față de țările occidentale.",
    signature: "O știre din locul tău pleacă mai departe decât aceeași greutate de știre din altă parte.",
    recognize: "Dacă un text e trimis pentru că e de acasă, apropierea a lucrat, nu neapărat noutatea.",
    design: "Numește locul omului când locul e adevărat. Nu inventa o legătură locală.",
    refuse: "Nu lipi un sat de o știre care nu e a lui, doar ca să fie trimisă.",
    limits:
      "Șase site-uri olandeze, ianuarie–august 2014, Twitter și Facebook. Nu e România și nu e un clip. Cifrele sunt rapoarte de rată, nu procente de oameni.",
    tags: ["trilling", "acasa", "olanda", "proximitate", "distribuire"],
    related: ["auto-referinta", "valoare-impartire", "emotie-raspandire"],
    protocols: [
      {
        cite: "Trilling, Tolochko & Burscher, JMCQ, 2017",
        n: "132.682 de articole",
        result: "Subiect intern: de 1,29 ori pe Twitter și de 1,80 ori pe Facebook. Manualul spune 1,3–1,8.",
        status: "ține",
      },
    ],
  }),
  card({
    id: "viteza-bucuriei",
    domain: "individ",
    node: "str",
    title: "Viteza bucuriei ține privirea",
    kicker: "Teixeira, Wedel & Pieters, JMR, 2012",
    summary:
      "La reclame video, schimbarea bucuriei a ținut omul mai mult decât nivelul bucuriei. Nivelul surprizei a strâns atenția mai tare decât schimbarea ei. E un experiment pe reclame, nu pe clipuri de știri.",
    mechanism:
      "Fața a fost citită automat, la fiecare 250 de milisecunde. Privirea a fost urmărită. Omul putea opri reclama. Bucuria care urcă a redus oprirea. Surpriza ca nivel a concentrat privirea.",
    substrate:
      "Expresie facială automată și eye-tracking. Nu e o scanare de dopamină.",
    evidence:
      "Journal of Marketing Research, 2012, 49:144–159. 58 de studenți și angajați plătiți au participat, vârsta medie 22 de ani, interval 18–49, 53% bărbați. Analiza tipărită e pe 50 de privitori și 28 de reclame, 14 emoționale și 14 neutre, circa 145.000 de cadre. Textul citit nu spune de ce analiza e pe 50, nu pe 58. Măsurile de emoție au explicat 72% din variația relativă a opririlor, iar schimbările de bucurie 58%. Nivelul surprizei a fost cel mai mare predictor al concentrării atenției, cu 29% din cele 14 variabile. Despre cumpărat vorbește studiul următor al aceluiași prim autor: Teixeira, Picard și el Kaliouby, Marketing Science, 2014. Zâmbetele de după apariția mărcii s-au legat de o intenție de cumpărare mai mare, cele de dinainte nu. Peste un punct, mai multă distracție a mers cu mai puțină intenție.",
    signature: "Rămâi cât timp bucuria urcă. Un nivel constant de surpriză ține ochii, nu neapărat degetul.",
    recognize: "Dacă pleci când emoția stă pe loc, viteza a contat, nu doar cât de tare a fost.",
    design: "O bucurie care urcă din fapt e altceva decât o tresărire pusă ca să nu plece omul. Dacă vinzi ceva, arată produsul înainte de momentul amuzant, nu după.",
    refuse: "Nu urc emoția pe minut doar ca omul să nu oprească.",
    limits:
      "A ține privirea nu înseamnă a vinde: intenția de cumpărare a mers cu bucuria de după apariția mărcii, nu cu cea de dinainte, și a scăzut la prea multă distracție. Autorii studiului din 2014 amintesc și că marca arătată devreme îi face pe unii să sară peste reclamă. Reclame, un laborator, 50 de privitori în analiză. Nu e un clip de știre. Diferența dintre 58 și 50 nu e explicată în textul citit.",
    tags: ["teixeira", "bucurie", "surpriza", "zap", "reclama"],
    related: ["rpe", "emotie-raspandire", "plictiseala"],
    protocols: [
      {
        cite: "Teixeira, Wedel & Pieters, JMR, 2012",
        n: "58 de participanți; analiza pe 50 de privitori",
        result:
          "Emoțiile au explicat 72% din variația relativă a opririlor, schimbările de bucurie 58%. Nivelul surprizei: 29% la concentrarea atenției.",
        status: "mic",
      },
      {
        cite: "Teixeira, Picard & el Kaliouby, Marketing Science, 2014",
        n: "82 de reclame, 178 de oameni, cei mai mulți acasă",
        result:
          "Intenția de cumpărare a urcat odată cu distracția până la un punct, apoi a coborât. Distracția de după apariția mărcii s-a legat de mai multă intenție; cea de dinainte nu a ajutat. Marca apărută abia în ultima treime a mers cu cea mai mică intenție. Băuturi și dulciuri; s-a măsurat intenția, nu cumpărarea.",
        status: "mic",
      },
    ],
  }),
  card({
    id: "dar-asa-ca",
    node: "pfc",
    title: "Conectivele dar și așa că",
    kicker: "Kleijn, Pander Maat & Sanders, Discourse Processes, 2019",
    summary:
      "Între două propoziții, „dar” și „așa că” nu sunt același semn. În studiul citit, conectivul de contrast a urcat înțelegerea locală. Conectivul de cauză a urcat-o doar ca tendință. Pe textul întreg, conectivele nu au mutat scorul. Manualul nu numește acest articol. L-am citit eu, ca să nu las regula fără sursă.",
    mechanism:
      "Un conectiv spune ce fel de legătură urmează. Contrastul rupe așteptarea, de aceea semnul lui ajută mai mult. Cauza e adesea ghicită și fără semn, de aceea „așa că” adaugă mai puțin. Un „și” pus pe o listă a coborât scorul. Efectul a stat în propoziția unde s-a pus sau s-a scos conectivul, nu în tot textul.",
    substrate:
      "Nu e o scanare. Elevii au completat goluri într-un test cloze, pe texte olandeze de 300–410 cuvinte.",
    evidence:
      "Discourse Processes, 2019, 56:447–464. 794 de elevi din clasele 8, 9 și 10, vârsta 13–16 ani, din 35 de școli. 20 de texte autentice. S-au manipulat 193 de relații, o treime din relațiile textului. După curățare au rămas 99.735 de răspunsuri în 2.861 de teste cloze. Pe textul întreg, marcarea nu a avut efect. Pe propozițiile manipulate: 183 de itemi, 38.214 observații. Scoaterea conectivului a coborât șansa de răspuns corect: contrast −0,207, cauză −0,060, timp −0,078. La relațiile aditive, textul fără conectiv a fost mai ușor, +0,105. Contrastul și aditivul au fost semnificative. Cauza a fost doar marginală. Timpul nu a fost semnificativ. Efectul local a stat mai ales în textele grele. Nu e un studiu pe clipuri.",
    signature: "Înțelegi întorsătura când auzi „dar”. Fără el, aceeași întorsătură poate trece pe lângă tine.",
    recognize: "Dacă o frază schimbă direcția și nu are semn, verifică dacă omul a prins schimbarea.",
    design: "Pune „dar” sau „așa că” când legătura e adevărată. Nu pune „și” pe o listă doar ca să pară legată.",
    refuse: "Nu lega două fapte cu „așa că” dacă unul nu îl produce pe celălalt.",
    limits:
      "Elevi olandezi, texte scrise, goluri de cloze. Cauza nu a trecut pragul obișnuit. Pe textul întreg, efectul a lipsit. Manualul cere „dar / așa că” între scene și nu dă studiul. Clipul vorbit nu a fost măsurat aici.",
    tags: ["kleijn", "conectiv", "conective", "pander", "contrastiv"],
    related: ["transport-narativ", "fluenta-adevar", "protocol-fluenta"],
    protocols: [
      {
        cite: "Kleijn, Pander Maat & Sanders, Discourse Processes, 2019",
        n: "794 de elevi; 20 de texte; analiza locală pe 38.214 răspunsuri",
        result:
          "Pe propoziția manipulată, scoaterea conectivului: contrast −0,207, cauză −0,060, aditiv +0,105. Cauza a fost doar marginală. Pe textul întreg, marcarea nu a mutat scorul.",
        status: "mic",
      },
    ],
  }),
];
