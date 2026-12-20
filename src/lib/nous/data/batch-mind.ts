import type { Entry, NodeId, Protocol } from "@/lib/nous/types";

function study(row: {
  id: string;
  node: NodeId;
  title: string;
  kicker: string;
  summary: string;
  mechanism: string;
  substrate: string;
  evidence: string;
  signature: string;
  recognize: string;
  design: string;
  refuse: string;
  limits: string;
  tags: string[];
  related: string[];
  protocols: Protocol[];
}): Entry {
  return { domain: "protocol", ...row };
}

export const batchMind: Entry[] = [
  study({
    id: "protocol-flow",
    node: "pfc",
    title: "Calitatea trăirii a ținut de flow, nu de eticheta muncă sau timp liber",
    kicker: "Csikszentmihalyi & LeFevre, JPSP, 1989",
    summary:
      "78 de adulți care munceau au fost urmăriți o săptămână prin eșantionare a experienței. Întrebarea a fost dacă trăirea depinde mai mult de faptul că ești la muncă sau în timp liber, ori de faptul că ești în flow, adică provocări și abilități ridicate. Toate variabilele de calitate a experienței, în afară de relaxare și motivație, au fost mai afectate de flow decât de context. Majoritatea episoadelor de flow au fost raportate la muncă. Motivația a fost totuși mai mare în timpul liber.",
    mechanism:
      "Flow, în abstractul citit aici, este o condiție de provocări și abilități ridicate, nu o recompensă și nu o oră liberă. Calitatea raportată a urmat această condiție. Dorința de a face altceva a rămas mai mare în timpul liber, chiar când trăirea de la muncă era mai bună. Cine era mai motivat în flow decât în apatie a raportat experiențe mai pozitive la muncă.",
    substrate:
      "Nu e un scaner. Este un raport de moment, cerut la întâmplare pe parcursul zilei, timp de o săptămână. Abstractul nu dă un circuit și nu dă un procent.",
    evidence:
      "Journal of Personality and Social Psychology, 1989, 56:815–822. Abstractul, citit aici, spune: 78 de adulți care munceau, o săptămână, experience sampling. Flow este definit ca provocări și abilități ridicate. Toate variabilele de calitate, exceptând relaxarea și motivația, sunt mai afectate de flow decât de muncă sau timp liber. Majoritatea experiențelor de flow apar la muncă. Respondenții sunt mai motivați în timpul liber. Cine e mai motivat în flow decât în apatie raportează experiențe mai pozitive la muncă. Nu pun aici procente, medii sau valori p: tabelele articolului nu au fost citite în această sarcină.",
    signature: "„La muncă nu poți avea flow, doar în weekend.” Abstractul spune că majoritatea episoadelor de flow au fost raportate la muncă.",
    recognize: "Dacă omul e absorbit, întreabă dacă provocarea și abilitatea sunt amândouă ridicate. Eticheta muncă sau timp liber nu a fost, în acest abstract, predictorul principal al calității.",
    design: "Potrivește dificultatea cu priceperea, și cere un scop clar. Nu vinde timpul liber ca pe singurul loc al trăirii bune.",
    refuse: "Nu folosi cuvântul flow ca să ții pe cineva la o sarcină fără ieșire, și nu numi orice concentrare o stare optimă.",
    limits:
      "Am citit abstractul, nu tabelele. 78 de oameni, o săptămână, auto-raport. Abstractul nu dă N pe răspunsuri, nu dă procente de flow și nu dă mărimi de efect. Nu exporta rezultatul pe un feed sau pe o oră de scroll.",
    tags: ["flow", "csikszentmihalyi", "lefevre", "esm", "munca", "timp liber", "1989"],
    related: ["control-executiv", "plictiseala", "reziduu-atentie"],
    protocols: [
      {
        cite: "Csikszentmihalyi & LeFevre, JPSP, 1989, abstract",
        n: "78 de adulți care munceau, o săptămână",
        result:
          "Calitatea experienței, în afară de relaxare și motivație, a fost mai afectată de flow decât de muncă sau timp liber. Majoritatea episoadelor de flow au fost raportate la muncă. Motivația a fost mai mare în timpul liber. Abstractul nu dă procente.",
        status: "mic",
      },
    ],
  }),
  study({
    id: "protocol-grit",
    node: "pfc",
    title: "Grit a explicat, în medie, 4% din rezultat",
    kicker: "Duckworth et al., 2007 · Credé, Tynan & Harms, 2016",
    summary:
      "Duckworth și colegii au definit grit ca perseverență și pasiune pentru scopuri pe termen lung. În abstract, grit a explicat în medie 4% din varianța rezultatelor. Meta-analiza din 2016, pe 88 de eșantioane și 66.807 oameni, a găsit o corelație moderată cu performanța academică, ρ = 0,18, și o corelație foarte mare cu conștiinciozitatea, ρ = 0,84. După controlul conștiinciozității, grit-ul total nu a mai explicat varianță în performanța academică de ansamblu.",
    mechanism:
      "Scala cere omului să spună dacă își ține efortul și interesele. Asta se suprapune cu conștiinciozitatea. În sinteza din 2016, fațeta de perseverență a efortului a prezis mai bine decât consistența interesului. Intervențiile care ar crește grit-ul, spun autorii sintezei, pot avea doar efecte slabe pe performanță.",
    substrate:
      "Nu e un circuit. Este un chestionar de auto-raport, apoi note, retenție sau rundă la un concurs de spelling. Corelația nu e o dovadă că scala a produs rezultatul.",
    evidence:
      "Duckworth, Peterson, Matthews și Kelly, Journal of Personality and Social Psychology, 2007, 92:1087–1101. Abstract: medie 4% din varianță. Studiul 1: 1.545 de adulți de 25 de ani sau mai mult, media de vârstă 45, 73% femei; grit și educație, F(5, 1535) = 15,48, p < 0,001, ηp² = 0,05. Studiul 2: 690 după excluderi; grit cu conștiinciozitatea, r = 0,77. Studiul 3: tabelul 2 dă N = 138; metoda spune 139 de studenți; grit și GPA, r = 0,25; cu SAT ținut constant, r = 0,34; grit și SAT, r = −0,20. Studiul 4: 1.218 cadeți din 1.223; 94,2% au terminat vara; grit, OR = 1,62. Studiul 5: 1.308 din 1.310; retenție 95,3%; grit, OR = 1,36. Studiul 6: 175 de finaliști; grit și runda finală, OR = 1,41; cu IQ verbal în model, grit nu a mai fost semnificativ. Tabelul 3: varianță 4,8%, 4,8%, 6,3%, 3,9%, 1,4% și 3,8%. Credé, Tynan și Harms, JPSP, 2016, doi 10.1037/pspp0000102: 584 de mărimi de efect, 88 de eșantioane, 66.807 oameni. Performanță academică ρ = 0,18 (k = 39, N = 13.141). Perseverență ρ = 0,26, consistență ρ = 0,10, ambele pe N = 5.221. Conștiinciozitate ρ = 0,84 (k = 22, N = 18.826). Abilitate cognitivă ρ = 0,05 (k = 21, N = 11.513). După conștiinciozitate, grit total: ΔR = 0,000 pe performanța academică de ansamblu și ΔR = 0,004 pe GPA-ul de facultate.",
    signature: "„Antrenează grit-ul și succesul vine”, spus fără mărimea medie și fără conștiinciozitate pe masă.",
    recognize: "Dacă ți se vinde grit ca trăsătură nouă, cere corelația cu conștiinciozitatea și efectul după acest control.",
    design: "Uită-te la perseverența efortului pe o sarcină anume. Nu promite o schimbare mare de note dintr-un chestionar.",
    refuse: "Nu eticheta un elev ca lipsit de grit și nu vinde scala ca tratament pentru eșec.",
    limits:
      "Studiile din 2007 sunt auto-raport, iar unele eșantioane sunt selectate: West Point, o facultate de elită, finaliști la spelling. 4% este media din abstract, nu o lege. Sinteza din 2016 spune că structura de ordin superior nu e confirmată și că grit-ul total adaugă puțin după conștiinciozitate. Perseverența rămâne fațeta cu urmă mai clară.",
    tags: ["grit", "duckworth", "crede", "perseverenta", "constiinciozitate", "2007", "2016"],
    related: ["protocol-mindset", "protocol-lally", "protocol-marshmallow"],
    protocols: [
      {
        cite: "Duckworth, Peterson, Matthews & Kelly, JPSP, 2007",
        n: "1.545; 690; 138 în tabel; 1.218; 1.308; 175",
        result:
          "Abstract: grit a explicat în medie 4% din varianță. Studiul 2: r = 0,77 cu conștiinciozitatea. Studiul 4: OR = 1,62 pentru retenția de vară. Studiul 6: OR = 1,41 pentru runda finală; cu IQ verbal, grit nu a mai fost semnificativ.",
        status: "mic",
      },
      {
        cite: "Credé, Tynan & Harms, JPSP, 2016",
        n: "88 de eșantioane, 66.807 oameni, 584 de mărimi de efect",
        result:
          "Performanță academică ρ = 0,18. Conștiinciozitate ρ = 0,84. Perseverență ρ = 0,26, consistență ρ = 0,10. După conștiinciozitate, grit total: ΔR = 0,000 pe performanța academică de ansamblu.",
        status: "contestat",
      },
    ],
  }),
  study({
    id: "protocol-harlow",
    node: "amy",
    title: "Puiul de macac a stat pe mama de pânză, nu pe lapte",
    kicker: "Harlow, American Psychologist, 1958",
    summary:
      "Harlow a crescut pui de macac cu mame surogat. În condiția cu două mame, opt pui nou-născuți au avut o mamă de pânză și una de sârmă. Contactul moale a contat, lactația aproape deloc. Puii hrăniți de mama de sârmă au trecut, cu timpul, la mama de pânză care nu îi hrănea. Acesta este un eșantion de maimuțe, nu de oameni.",
    mechanism:
      "În text, confortul de contact a fost variabila grea a răspunsului afectiv, iar alăptarea o variabilă neglijabilă. Când a apărut un stimul de frică, puii au căutat mama de pânză, indiferent cine îi hrănise. Într-o cameră străină, scorul de emoționalitate a fost tăiat la jumătate când mama de pânză era prezentă. Harlow spune că rezultatul contrazice ideea că mama devine iubită doar pentru că reduce foamea.",
    substrate:
      "Pui de macac, mame din lemn, burete, pânză sau sârmă, timp de contact înregistrat automat. Nu e un studiu pe copii. Specia trebuie spusă de fiecare dată.",
    evidence:
      "American Psychologist, 1958, discurs prezidențial APA. Specia: macac, numit în text și rhesus. Înainte de studiile de afecțiune, laboratorul separase mai mult de 60 de pui de mame, la 6–12 ore după naștere. Experimentul cu două mame: patru pui hrăniți de mama de pânză și patru de mama de sârmă. Diferența de contact a ținut 165 de zile consecutive. Camera străină: patru din cei opt pui, cameră de șase picioare pe fiecare latură, trei minute, de două ori pe săptămână, opt săptămâni. Scorul total de emoționalitate a fost tăiat la jumătate când mama era prezentă. Patru pui de control, fără mamă surogat, au primit mamele la 250 de zile. În 10 zile, timpul mediu de contact a fost de aproximativ nouă ore. Cu mama de sârmă, sub o oră și jumătate pe zi. Primii patru pui din grupul cu două mame au fost separați între 165 și 170 de zile; retenția a fost urmărită 185 de zile. Nu folosesc orele citite doar din figuri.",
    signature: "„Harlow a dovedit pe copii că iubirea e blană.” Articolul a lucrat pe pui de macac.",
    recognize: "Dacă cineva mută rezultatul pe un copil, cere specia și N-ul. Opt pui într-o condiție nu sunt un eșantion uman.",
    design: "Pentru un pui speriat, contează un contact previzibil, nu doar hrana. Nu traduce direct protocolul de laborator într-o rețetă de parenting.",
    refuse: "Nu separa un pui de mamă ca demonstrație și nu numi un om „mamă de sârmă” după o glumă din discurs.",
    limits:
      "Sunt maimuțe, mame artificiale și un laborator. Unele grupuri de control nu au N scris în textul citit aici. Harlow însuși spune că generalizarea pe om rămâne de testat. Nu e situația stranie a lui Ainsworth și nu e un procent de atașament la copii.",
    tags: ["harlow", "macac", "maimuta", "surogat", "contact", "1958", "atasament"],
    related: ["atasament", "reglare-emotie", "protocol-neajutorare"],
    protocols: [
      {
        cite: "Harlow, Am. Psychol., 1958, două mame surogat",
        n: "8 pui de macac nou-născuți, câte 4 pe condiția de hrănire; nu e un eșantion uman",
        result:
          "Puii au stat pe mama de pânză, inclusiv când laptele venea de la mama de sârmă. Diferența a ținut 165 de zile. Specia este macac.",
        status: "ține",
      },
      {
        cite: "Același discurs, camera străină și adopția târzie",
        n: "4 din cei 8 pui de macac în camera străină; 4 pui de macac de control, mame la 250 de zile; nu e un eșantion uman",
        result:
          "Emoționalitatea a fost tăiată la jumătate când mama de pânză era prezentă. La grupul de 250 de zile, contactul mediu a ajuns la aproximativ nouă ore în 10 zile; pe mama de sârmă, sub o oră și jumătate pe zi.",
        status: "ține",
      },
    ],
  }),
  study({
    id: "protocol-albert",
    node: "amy",
    title: "Un copil, un șobolan alb, șapte asocieri cu zgomotul",
    kicker: "Watson & Rayner, JEP, 1920",
    summary:
      "Articolul raportează un singur copil, Albert B. Înainte de condiționare, autorii spun că nu arătase frică la șobolan, iepure, câine, maimuță, măști sau vată. La 11 luni și 3 zile, șobolanul alb a fost asociat cu lovirea unei bare de oțel. După șapte asocieri, copilul a plâns și s-a îndepărtat de șobolanul prezentat singur. Frica s-a mutat și la alte obiecte cu blană. Albert a fost luat din spital în ziua ultimului test, iar autorii nu au putut încerca scoaterea fricii.",
    mechanism:
      "Un stimul care nu speria a fost pus împreună cu un sunet care, la 8 luni și 26 de zile, produsese tresărire și apoi plâns. După asocieri, șobolanul singur a chemat retragerea. Transferul a apărut la iepure, câine, haină de blană, vată, părul lui Watson și masca de Moș Crăciun. Cuburile au rămas jucării. După 31 de zile, reacțiile erau încă prezente, cu intensitate mai mică. Autorii spun că persistă mai mult de o lună. Nu au măsurat o viață întreagă.",
    substrate:
      "Un copil, o cameră de spital, o bară de oțel de patru picioare și trei sferturi de inch, lovită cu ciocanul. Nu e un eșantion. Nu e un procent.",
    evidence:
      "Journal of Experimental Psychology, 1920, 3:1–14. Un singur subiect, Albert B., crescut aproape de la naștere în Harriet Lane Home. La nouă luni cântărea 21 de livre. Testul cu sunet: 8 luni și 26 de zile; la a treia lovitură a plâns. Condiționarea a început la 11 luni și 3 zile. Două asocieri în prima zi, apoi o săptămână fără teste. În a doua zi de condiționare, alte asocieri; autorii numără în total șapte asocieri până la reacția completă. După cinci zile, frica de șobolan ținuse, iar transferul a fost testat. Apoi 31 de zile fără teste emoționale. La 1 an și 21 de zile, masca, haina, șobolanul, iepurele și câinele încă produceau retragere sau plâns. Albert a plecat din spital în aceeași zi. Metodele de „detașare” sunt doar enumerate, nu aplicate.",
    signature: "„L-au vindecat după aceea” sau „au folosit zeci de copii”. Articolul spune un copil și nicio procedură de scoatere a fricii.",
    recognize: "Dacă ți se povestește cazul, cere ce scrie hârtia: un copil, șapte asocieri, transfer, o lună, apoi plecarea din spital.",
    design: "Un semnal poate căpăta alarmă dacă e pus lângă ceva care deja sperie. Nu trata un singur caz ca pe o lege a tuturor fricilor.",
    refuse: "Nu speria un copil ca demonstrație și nu spune că frica a fost ștearsă, când autorii nu au putut încerca asta.",
    limits:
      "N = 1. Observațiile sunt note de laborator, nu un scor pe un grup. Autorii cred că răspunsurile pot modifica personalitatea toată viața, dar urmărirea raportată se oprește la puțin peste o lună. Nu există în articol o rată de vindecare și nu există un grup de control.",
    tags: ["albert", "watson", "rayner", "little albert", "conditionare", "frica", "1920"],
    related: ["conditionare-clasica", "protocol-schiller", "salienta"],
    protocols: [
      {
        cite: "Watson & Rayner, J. Exp. Psychol., 1920",
        n: "un singur copil, Albert B.; nu e un eșantion cu N mai mare",
        result:
          "Șapte asocieri între șobolanul alb și lovirea barei. Apoi frică la șobolanul singur și transfer la alte obiecte. După 31 de zile, reacțiile erau încă prezente, mai slabe. Scoaterea fricii nu a fost făcută.",
        status: "mic",
      },
    ],
  }),
  study({
    id: "protocol-maslow",
    node: "hpa",
    title: "Ierarhia din 1943 nu este un experiment numărat",
    kicker: "Maslow, Psychological Review, 1943",
    summary:
      "Maslow a propus cinci seturi de nevoi: fiziologice, de siguranță, de iubire, de stimă și de autoactualizare. Le-a așezat într-o ierarhie de prepotență: nevoia mai de jos tinde să ocupe omul până e destul de împlinită. Articolul spune că teoria stă sau cade pe cercetări care urmează să fie făcute, nu pe fapte deja prezentate. Piramida de manual nu este, aici, un experiment cu N.",
    mechanism:
      "Când o nevoie prepotentă e neîmplinită, celelalte pot trece în fundal. Când e împlinită, următoarea poate apărea. Maslow însuși spune că ordinea nu e atât de rigidă pe cât ar părea, că oamenii sunt de obicei parțial împliniți la toate nivelurile, și că există inversări. Procentele 85, 70, 50, 40 și 10 sunt date de el ca cifre arbitrare, pentru ilustrare, nu ca rezultat măsurat.",
    substrate:
      "Nu e un laborator și nu e un eșantion. Textul se sprijină pe experiență clinică, observație și ipoteze. Nu e o numărătoare de oameni pe trepte.",
    evidence:
      "Psychological Review, 1943, 50:370–396. Introducerea: teoria derivă cel mai direct din experiență clinică. Maslow scrie că lipsa de date solide e gravă și că lucrarea trebuie considerată un program pentru cercetări viitoare, care să stea sau să cadă pe cercetările de făcut, nu pe faptele disponibile. Rezumatul enumeră cele cinci seturi de scopuri și ierarhia de prepotență. Secțiunea despre fixitate spune că ierarhia nu e aproape atât de rigidă și listează excepții: stima înaintea iubirii, creativitatea fără împlinire de bază, aspirația coborâtă, pierderea nevoii de iubire, subevaluarea unei nevoi mult timp împlinite, diferența dintre dorință și faptă, martiriul pentru un ideal. Nu e un experiment cu N citit aici.",
    signature: "Piramida desenată ca lege, cu un procent pe fiecare treaptă, ca și cum Maslow ar fi numărat oamenii.",
    recognize: "Dacă ți se arată piramida ca rezultat, cere eșantionul. În articolul din 1943 nu există un N de experiment.",
    design: "Folosește ierarhia ca ipoteză de lucru: o nevoie de bază neîmplinită poate acoperi restul. Nu o folosi ca scară obligatorie pentru orice om.",
    refuse: "Nu amâna iubirea, demnitatea sau munca unui om pe motiv că o treaptă de jos nu e bifată 100%. Maslow însuși a respins pragul de 100%.",
    limits:
      "Nu e un experiment cu N citit aici. Cifrele de ilustrare nu sunt date. Articolul nu desenează o piramidă și nu raportează un test al ordinii pe un eșantion. Ce rămâne este o teorie clinică, cu excepții scrise chiar de autor.",
    tags: ["maslow", "nevoi", "ierarhie", "piramida", "1943", "motivatie"],
    related: ["axa-stres", "protocol-mituri", "sine-narativ"],
    protocols: [
      {
        cite: "Maslow, Psychol. Rev., 1943",
        n: "nu e un experiment cu N citit aici",
        result:
          "Cinci seturi de nevoi, așezate ca ierarhie de prepotență. Autorul spune că teoria trebuie să stea pe cercetări viitoare. Procentele 85, 70, 50, 40 și 10 sunt ilustrări arbitrare, nu măsurători. Piramida nu e un experiment numărat în acest text.",
        status: "contestat",
      },
    ],
  }),
];
