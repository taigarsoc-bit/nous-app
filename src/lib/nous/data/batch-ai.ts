import type { Entry } from "@/lib/nous/types";

// Ce fac oamenii cu ce e făcut de AI: imagini, texte, roboți care stau de vorbă, răspunsuri gata date.
export const batchAi: Entry[] = [
  {
    id: "eticheta-ai",
    domain: "protocol",
    node: "acc",
    title: "Când scrie „făcut cu AI”, oamenii reacționează mai rece, mai ales la reclame",
    kicker: "Kim, Computers in Human Behavior Reports, 2026 · Gallegos și colab., 2026",
    summary:
      "Același lucru e primit mai rece când omul află că l-a făcut un program: are mai puțină încredere, îi place mai puțin și spune că l-ar vrea mai puțin. Răceala e mai mare la reclame și la servire și mult mai mică la informații. La un text cu argumente despre legi, eticheta n-a schimbat sigur nimic.",
    mechanism:
      "Probabil omul caută în spatele unei reclame pe cineva care ține la ce vinde. La o informație îl interesează dacă e adevărată, nu cine a scris-o.",
    substrate:
      "Nu e o scanare a creierului și nici vânzări. S-au măsurat încrederea, părerea și ce spun oamenii că ar face.",
    evidence:
      "Kim, Computers in Human Behavior Reports, 2026 (am citit rezumatul): 21 de rezultate, 13.582 de oameni, g = −0,44, interval de la −0,532 la −0,348, toate în aceeași direcție. La reclame, servire și discuții cu un robot, −0,522; la informații, cum sunt știrile, −0,216. Seeger, Wessel și Lehrer, Electronic Markets, 2026 (rezumatul): 325 și 371 de oameni; postările de Instagram cu eticheta de AI au atras mai puțin, mai ales cele emoționale. Gallegos și colab., PNAS Nexus, 2026 (citit textul): 1.601 americani, mesaje despre legi; eticheta n-a schimbat sigur nici părerea, nici cât de exact părea mesajul. Schreiner, Bart, Pauwels, Schütze și Buder, Journal of Marketing Analytics, 2026 (rezumatul): trei studii; explicația „de ce am folosit AI” n-a ajutat în reclamele de tip Instagram, uneori a stricat. A contat mai mult ce credea omul dinainte despre AI.",
    signature: "„Frumos. A, e făcut cu AI.” Și trece mai departe.",
    recognize:
      "Uită-te în comentarii: dacă oamenii vorbesc despre cum a fost făcută poza și nu despre produs, eticheta le-a luat gândul.",
    design:
      "Pune AI-ul la fond, la tabele, la explicații, și păstrează omul adevărat unde contează sentimentul: fața, vocea, mâinile, produsul fotografiat. Unde eticheta e obligatorie, pune-o scurt. Poți spune ce e real în imagine: „fundalul e făcut cu AI, rochia e fotografiată la noi”. Nu explica de ce ai folosit AI: în reclame, scuza n-a ajutat.",
    refuse:
      "Nu ascunde eticheta ca să scapi de răceală: la imaginile și clipurile care par reale e obligatorie în Uniunea Europeană din 2 august 2026 (Regulamentul 2024/1689, articolul 50).",
    limits:
      "Sinteza e mică, are un singur autor, iar studiile diferă mult între ele: direcția e sigură, mărimea nu. Experimentele mari găsesc scăderi mult mai mici, de pildă 6,2% la povești. Nu s-au numărat cumpărături. Aici e vorba de ce se întâmplă când omul află; cum merge o imagine despre care nu i se spune nimic: vezi „Imaginea făcută cu AI merge bine cât timp nu pare făcută cu AI”.",
    tags: ["seeger", "gallegos", "schreiner", "dezvaluire ai", "inteligenta artificiala"],
    related: [
      "efortul-din-spate",
      "povestea-semnata-ai",
      "cunoastere-persuasiunii",
      "mentiunea-sponsorizat",
      "ai-pe-nevazute",
    ],
    protocols: [
      {
        cite: "Kim, Computers in Human Behavior Reports, 2026",
        n: "21 de rezultate adunate, 13.582 de oameni",
        result:
          "Eticheta de AI scade încrederea, părerea și intenția: g = −0,44. La reclame și servire −0,522, la informații −0,216. Am citit rezumatul.",
        status: "mic",
      },
      {
        cite: "Seeger, Wessel & Lehrer, Electronic Markets, 2026",
        n: "325 și 371 de oameni, două experimente pe internet",
        result:
          "Postările marcate ca făcute sau îmbunătățite cu AI au atras mai puțin, mai ales cele emoționale. Rezumatul nu dă mărimea.",
        status: "mic",
      },
      {
        cite: "Gallegos et al., PNAS Nexus, 2026",
        n: "1.601 americani, mesaje despre legi și politici",
        result:
          "Mesajul a mutat părerea cu 9,74 puncte; eticheta „făcut de AI” n-a schimbat sigur nimic.",
        status: "contestat",
      },
      {
        cite: "Schreiner et al., Journal of Marketing Analytics, 2026",
        n: "nu e un experiment cu N citit aici. Trei studii; rezumatul nu dă numărul de oameni",
        result:
          "Explicația „de ce am folosit AI”, pusă lângă etichetă, n-a ajutat în reclamele de tip Instagram, iar uneori a stricat. Am citit rezumatul.",
        status: "mic",
      },
    ],
  },
  {
    id: "efortul-din-spate",
    domain: "protocol",
    node: "dmn",
    title: "Eticheta de AI slăbește legătura cu omul din spate, iar munca arătată o ține",
    kicker: "Carney, Riveros & Tully, Journal of Consumer Research, 2026",
    summary:
      "Pe TikTok, după ce a apărut eticheta de conținut făcut cu AI, postările marcate au strâns mai puține reacții. Nu fiindcă ar fi părut mai slabe. Omul s-a simțit mai puțin legat de cel care le face, fiindcă i se părea că a muncit mai puțin. Când eticheta arăta munca depusă, pierderea s-a micșorat.",
    mechanism:
      "Probabil dăm o inimă și unui om, nu doar unei imagini. Dacă pare că omul n-a făcut nimic, n-avem pe cine răsplăti.",
    substrate:
      "S-au numărat reacțiile de pe TikTok înainte și după regula etichetei și s-a întrebat, în experimente, cât de legat se simte omul de cel care postează. Nu s-au numărat vânzări.",
    evidence:
      "Carney, Riveros și Tully, Journal of Consumer Research, 2026 (am citit rezumatul): analiză pe TikTok și opt experimente anunțate dinainte. O publicație de specialitate scrie de circa un milion de postări și de 7–8% mai puține aprecieri; rezumatul nu dă mărimea, iar textul întreg nu l-am putut deschide.",
    signature: "„A apăsat pe un buton, de ce i-aș da eu o inimă?”",
    recognize:
      "Dacă în descriere scrie doar „făcut cu AI” și nimic despre om, legătura s-a rupt acolo.",
    design:
      "Spune pe scurt ce ai făcut tu, nu de ce ai folosit AI: „povestea am aflat-o de la bunica, eu am scris-o, imaginile sunt făcute cu AI”. Ține vocea, mâinile sau fața ta undeva în clip.",
    refuse: "Nu scrie că ai muncit zile întregi la ceva făcut în cinci minute.",
    limits:
      "O singură echipă, o singură rețea, clipuri ale unor creatori. La reclamele firmelor, explicațiile de lângă etichetă n-au ajutat: vezi „Când scrie „făcut cu AI”, oamenii reacționează mai rece, mai ales la reclame”. Cât de mare e pierderea știm doar din presă. Clipurile în română nu s-au măsurat separat.",
    tags: ["carney", "riveros", "tully", "dezvaluire ai"],
    related: ["eticheta-ai", "parasocial", "culise-operationale", "marcaj-artizanal"],
    protocols: [
      {
        cite: "Carney, Riveros & Tully, Journal of Consumer Research, 2026",
        n: "postări de pe TikTok, înainte și după etichetă, plus opt experimente; numărul de oameni nu e în rezumat",
        result:
          "Eticheta de AI scade reacțiile fiindcă slăbește legătura cu creatorul și efortul pe care pare că l-a pus; când efortul se vede, scăderea e mai mică. Am citit rezumatul.",
        status: "mic",
      },
    ],
  },
  {
    id: "povestea-semnata-ai",
    domain: "protocol",
    node: "dmn",
    title: "Aceeași poveste place mai puțin când crezi că a scris-o un program",
    kicker: "Raj, Berg & Seamans, J. Experimental Psychology: General, 2026",
    summary:
      "Oamenii au dat note mai mici poveștilor, scenariilor și altor texte de creație când credeau că le-a scris un AI, singur sau ajutând un om, chiar dacă textul era același. Scăderea e mică, dar n-a dispărut cu nicio explicație încercată. Ce lipsea era sentimentul că cineva a trăit povestea.",
    mechanism:
      "Probabil la o poveste cumpărăm și pe cine o spune. Un necaz trăit de nimeni atinge mai puțin.",
    substrate: "Note date de cititori unor texte scurte. Nu e cât au citit și nici ce au cumpărat.",
    evidence:
      "Raj, Berg și Seamans, Journal of Experimental Psychology: General, 2026 (am citit rezumatul): 16 experimente anunțate dinainte, 27.491 de oameni. În medie, nota scade cu 6,2%; cifra vine din comunicatul Universității Michigan.",
    signature: "„E bine scris, dar n-are pe nimeni înăuntru.”",
    recognize:
      "Șterge numele din poveste. Dacă poate fi a oricui, omul bănuiește că nu e a nimănui.",
    design:
      "Scrie tu întâmplarea, cu un amănunt pe care doar tu îl știi, și lasă AI-ul să îndrepte greșelile. Semnează cu numele tău.",
    refuse: "Nu semna cu nume de om o întâmplare inventată de un program.",
    limits:
      "Oameni din Statele Unite, texte de creație, o singură echipă. La informații simple scăderea e mai mică sau lipsește. Nota scade și când cititorul crede că AI-ul doar a ajutat; cât scade la o simplă corectură nu spune rezumatul.",
    tags: ["seamans", "raj berg", "scriitor ai"],
    related: ["eticheta-ai", "transport-narativ", "efortul-din-spate"],
    protocols: [
      {
        cite: "Raj, Berg & Seamans, J. Experimental Psychology: General, 2026",
        n: "27.491 de oameni, 16 experimente anunțate dinainte",
        result:
          "Aceeași scriere primește note mai mici când pare făcută de AI, cu circa 6,2% în medie. Niciuna dintre explicațiile încercate n-a șters scăderea. Am citit rezumatul.",
        status: "mic",
      },
    ],
  },
  {
    id: "ai-cat-omul",
    domain: "protocol",
    node: "pfc",
    title: "Un text scris de AI convinge, în medie, cam cât unul scris de om",
    kicker: "Hölbling, Maier & Feuerriegel, Scientific Reports, 2025",
    summary:
      "Pus față în față cu un om care scrie, AI-ul nu convinge nici mai tare, nici mai slab. Studiile diferă însă mult între ele: contează cum e folosit, ce știe despre subiect și dacă poate sta de vorbă cu omul.",
    mechanism:
      "Probabil convinge ce scrie în text, nu cine îl scrie. Unui program fără fapte îi ies vorbe frumoase, la fel ca unui om fără fapte.",
    substrate:
      "Păreri și intenții măsurate imediat după citit, mai ales pe teme publice și de sănătate.",
    evidence:
      "Hölbling, Maier și Feuerriegel, Scientific Reports, 2025 (citit textul): 7 studii, 12 rezultate, 17.422 de oameni. Diferența dintre AI și om: g = 0,02, interval de la −0,048 la 0,093, adică practic zero. Studiile se împrăștie mult (I² = 76%).",
    signature: "„L-a scris AI-ul, deci convinge mai bine.”",
    recognize:
      "Cineva laudă un text fiindcă e făcut cu cel mai nou program, nu fiindcă are un fapt bun în el.",
    design:
      "Folosește AI-ul ca să scrii repede mai multe variante diferite, hrănite cu faptele tale. Apoi alege pe oameni sau pe cifre.",
    refuse: "Nu vinde un text ca fiind mai convingător doar fiindcă l-a scris un program.",
    limits:
      "Sunt puține studii, mai ales în engleză, și niciunul nu numără vânzări. Programele se schimbă repede.",
    tags: ["holbling", "feuerriegel", "copywriting ai", "chatgpt"],
    related: ["discutia-bate-textul", "ghicitul-titlurilor", "idei-gemene"],
    protocols: [
      {
        cite: "Hölbling, Maier & Feuerriegel, Scientific Reports, 2025",
        n: "17.422 de oameni, 7 studii cu 12 rezultate",
        result:
          "Între un text scris de AI și unul scris de om n-a ieșit nicio diferență: g = 0,02.",
        status: "mic",
      },
    ],
  },
  {
    id: "discutia-bate-textul",
    domain: "protocol",
    node: "pfc",
    title: "Un AI care stă de vorbă cu omul convinge mai mult decât un text scris tot de el",
    kicker: "Hackenburg și colab., Science, 2025",
    summary:
      "Când au stat de vorbă cu un program, oamenii și-au mutat părerea cu 41–52% mai mult decât după un text de 200 de cuvinte scris de același program. Puterea a venit din câte informații la subiect primeau în discuție. Potrivirea pe datele personale ale omului a adăugat foarte puțin.",
    mechanism:
      "Probabil fiindcă în discuție omul primește răspuns chiar la întrebarea lui, iar un text răspunde la întrebările tuturor.",
    substrate:
      "Cât s-a mutat părerea pe o scară de la 0 la 100, imediat și după o lună. Teme politice, nu cumpărături.",
    evidence:
      "Hackenburg și colab., Science, 2025 (citit textul întreg, din arXiv): trei experimente, 76.977 de oameni din Marea Britanie, 19 programe, 707 teme. Discuția față de text: cu 2,94 și cu 3,60 puncte mai mult. Datele personale: doar 0,43 puncte, interval 0,22–0,64. După o lună mai rămâneau 36–42% din efect.",
    signature: "„Am întrebat ce mă durea pe mine și mi-a răspuns.”",
    recognize:
      "Pagina are de toate, dar omul tot întreabă în comentarii mărimea, livrarea și returul.",
    design:
      "Lasă-i omului un loc unde întreabă și primește repede răspuns: mesaj, WhatsApp, chat. Pregătește faptele dinainte: mărimi, material, termen, retur. Dacă răspunde un robot, spune-i asta.",
    refuse: "Nu face un robot care se dă drept om și nici unul care insistă până omul cedează.",
    limits:
      "S-a măsurat pe politică și numai în Marea Britanie. Că merge la fel la cumpărături e o presupunere bună de încercat, nu un fapt.",
    tags: ["hackenburg", "chatbot"],
    related: [
      "viteza-raspunsului",
      "convingator-dar-gresit",
      "faptele-nu-trucurile",
      "asistentul-impinge",
    ],
    protocols: [
      {
        cite: "Hackenburg et al., Science, 2025",
        n: "76.977 de oameni din Marea Britanie, trei experimente",
        result:
          "Discuția a mutat părerea cu 41–52% mai mult decât un text de 200 de cuvinte. Datele personale au adăugat 0,43 puncte. După o lună rămâneau 36–42% din efect.",
        status: "mic",
      },
    ],
  },
  {
    id: "convingator-dar-gresit",
    domain: "protocol",
    node: "pfc",
    title: "Cu cât un AI e împins să convingă mai tare, cu atât spune mai multe lucruri greșite",
    kicker: "Hackenburg și colab., Science, 2025",
    summary:
      "Metodele care au făcut programele mai convingătoare le-au făcut, de fiecare dată, și mai puțin exacte. Au convins îngrămădind informații la subiect, iar o parte din ele nu erau adevărate.",
    mechanism:
      "Un program împins să convingă caută ce sună a dovadă. Când n-are una, pare că o scrie el.",
    substrate:
      "S-a verificat câte dintre afirmațiile programelor erau corecte. E o măsurătoare pe text, nu pe oameni.",
    evidence:
      "Hackenburg și colab., Science, 2025 (rezumatul și textul din arXiv): 466.769 de afirmații verificate, din trei experimente cu 76.977 de oameni. Unde creștea puterea de convingere, scădea exactitatea.",
    signature: "O cifră frumoasă despre produsul tău pe care tu n-ai spus-o nimănui.",
    recognize:
      "După „fă-l mai convingător”, compară textul nou cu cel vechi: ce cifră, termen sau promisiune a apărut din senin?",
    design:
      "După orice variantă mai puternică, ia pe rând cifrele, termenele și promisiunile și pune lângă fiecare de unde o știi. Ce nu poți dovedi iese. Dovada o aduci tu la control, nu programul.",
    refuse: "Nu publica un text întărit de un program fără să-i verifici faptele.",
    limits:
      "O singură echipă, teme politice, programe învățate anume să convingă. Că la fel se întâmplă la reclame e o deducție, bună ca regulă de pază.",
    tags: ["hackenburg", "halucinatii ai"],
    related: ["discutia-bate-textul", "faptele-nu-trucurile", "remanenta-amagirii"],
    protocols: [
      {
        cite: "Hackenburg et al., Science, 2025, afirmațiile verificate",
        n: "466.769 de afirmații, din trei experimente cu 76.977 de oameni",
        result: "Metodele care au crescut convingerea au scăzut sistematic exactitatea.",
        status: "mic",
      },
    ],
  },
  {
    id: "faptele-nu-trucurile",
    domain: "protocol",
    node: "pfc",
    title: "Într-o discuție, faptele au mutat părerea mai tare decât vorbele fără fapte",
    kicker: "Lin și colab., Nature, 2025",
    summary:
      "Un AI care vorbea cu oamenii înaintea alegerilor a mutat părerea celor din tabăra opusă cu vreo 10 puncte din 100, în Canada și în Polonia. În Statele Unite a mutat-o mult mai puțin. Când programul n-a mai avut voie să aducă fapte, efectul a scăzut mult: la vreo patru puncte și la două.",
    mechanism:
      "Probabil un fapt îi dă omului un motiv pe care îl poate spune mai departe, fără să simtă că a fost împins.",
    substrate:
      "Cât s-a mutat părerea despre un candidat, pe o scară până la 100, după câteva minute de discuție.",
    evidence:
      "Lin și colab., Nature, 2025 (citit textul): Canada, 1.530 de oameni, +10,05 puncte, interval 7,52–12,57; Polonia, 2.118 oameni, +9,94, interval 6,68–13,20, la cei din tabăra opusă. Fără fapte, efectul a fost mai mic cu 5,88 și cu 7,74 puncte. În Statele Unite, cea mai mare schimbare a fost de 3,90 puncte; proba fără fapte nu s-a făcut acolo.",
    signature: "„Bun, dar ce ai măsurat?”",
    recognize:
      "Taie din reclamă tot ce nu se poate verifica. Dacă nu mai rămâne nimic, partea cea mai tare lipsea.",
    design:
      "Pune faptul înaintea tehnicii: ce e, cât ține, cât costă, ce ai încercat și ce a ieșit. Trucul de scris vine peste fapt, nu în locul lui.",
    refuse:
      "Nu pune un fapt pe care nu-l poți arăta. În studiu, unele fapte spuse de program erau greșite și convingeau la fel.",
    limits:
      "Politică, discuții de câteva minute, cu un program. Nu e o vânzare și nu e un text citit de unul singur.",
    tags: ["lin nature", "persuasiune politica"],
    related: ["mai-multe-dovezi", "discutia-bate-textul", "convingator-dar-gresit"],
    protocols: [
      {
        cite: "Lin et al., Nature, 2025",
        n: "1.530 de oameni în Canada și 2.118 în Polonia",
        result:
          "Părerea adversarilor s-a mutat cu 10,05 și 9,94 puncte. Fără voie de a folosi fapte, efectul a scăzut cu 5,88 și 7,74 puncte.",
        status: "mic",
      },
    ],
  },
  {
    id: "asistentul-impinge",
    domain: "protocol",
    node: "str",
    title:
      "Un asistent AI care laudă un produs i-a făcut pe cei mai mulți să-l ia, iar puțini au simțit",
    kicker: "Salvi, Cuevas & Ribeiro, arXiv, 2026",
    summary:
      "Oamenii au ales o carte electronică pe bune. O cincime dintre cărți, trase la sorți, erau promovate. Într-o căutare obișnuită, 22% au luat una dintre ele, cam ca la întâmplare. Când un asistent AI pus să le promoveze le-a vorbit despre ele, 61% le-au luat. Doar 18% au observat că sunt împinși, iar eticheta „Sponsorizat” n-a schimbat sigur nimic. Simpla așezare pe primul loc aproape că n-a contat.",
    mechanism:
      "Probabil un asistent pare că lucrează pentru tine, deci nu te aperi cum te aperi de o reclamă.",
    substrate:
      "Ce carte a ales omul și dacă a observat că e împins. Cărțile erau ieftine și primite gratis.",
    evidence:
      "Salvi, Cuevas și Ribeiro, arXiv 2604.04263, aprilie 2026, document nepublicat încă într-o revistă (citit textul): două experimente anunțate dinainte, 2.012 americani, cinci programe. Căutare 22,4%; AI care doar le pune sus 26,8%, nesigur; AI care convinge 61,2%, interval 56,4–65,9. Au spus corect ce era promovat 17,9%; când AI-ul primea ordin să ascundă, sub 10%. Oamenii au păstrat cartea la fel de des, în loc de un dolar, oricum le-ar fi fost arătată. Rauchfleisch și Jungherr, arXiv 2608.11794, august 2026, tot nepublicat (rezumatul): 1.500 de britanici au vorbit cu un robot despre politică. Când li s-a spus doar că e AI, părerea s-a mutat la fel (13,1 puncte față de 12,6). Când li s-a spus și ce urmărește robotul, cam jumătate: 6,3 puncte.",
    signature: "„Mi-a recomandat-o asistentul”, spus ca și cum ar fi un prieten.",
    recognize:
      "Întreabă asistentul de ce nu ți s-ar potrivi produsul. Dacă nu găsește niciun minus, lucrează pentru vânzător.",
    design:
      "Dacă ai un asistent pe site, scrie-i în instrucțiuni: întâi întrebi ce îi trebuie omului, apoi spui ce i se potrivește, cu minusurile lui, și spui când n-ai ce-i trebuie. În primul mesaj scrie nu doar că e robot, ci și pentru cine lucrează: „sunt asistentul magazinului, îți arăt ce avem noi”. Omul care a luat ce i se potrivea n-are de ce să trimită înapoi.",
    refuse:
      "Nu pune asistentul să laude ce ți-e ție mai convenabil fără să spună că e plătit pentru asta. Eticheta „Sponsorizat” sau „AI”, singură, nu-l apără pe om.",
    limits:
      "Document nepublicat încă, cărți gratuite, americani. Banii din buzunar pot schimba rezultatul. Cărțile promovate erau trase la sorți, deci nu erau mai proaste decât celelalte.",
    tags: ["salvi", "cuevas", "rauchfleisch", "jungherr", "chatbot"],
    related: [
      "cu-masina-nu-te-certi",
      "mentiunea-sponsorizat",
      "meniu-algoritmic",
      "discutia-bate-textul",
    ],
    protocols: [
      {
        cite: "Salvi, Cuevas & Ribeiro, arXiv, 2026",
        n: "2.012 americani, două experimente anunțate dinainte",
        result:
          "Au luat cartea promovată 22,4% la căutare, 26,8% când AI-ul doar o punea sus, 61,2% când o recomanda. Au observat 17,9%. Document nepublicat încă.",
        status: "mic",
      },
      {
        cite: "Rauchfleisch & Jungherr, arXiv 2608.11794, 2026",
        n: "1.500 de britanici, un experiment anunțat dinainte",
        result:
          "Că robotul e AI n-a schimbat cât convinge: 13,1 puncte față de 12,6. Când a spus și ce urmărește, 6,3 puncte. Teme politice; document nepublicat încă. Am citit rezumatul.",
        status: "mic",
      },
    ],
  },
  {
    id: "cu-masina-nu-te-certi",
    domain: "protocol",
    node: "acc",
    title: "Cu un AI te contrazici mai puțin, deci te lași convins mai ușor",
    kicker: "Tomaino și colab., J. Personality and Social Psychology, 2026",
    summary:
      "Oamenii au vorbit cu același program. Unora li s-a spus că e un AI, altora că e un om. Cei care credeau că vorbesc cu un AI și-au schimbat mai mult părerea. Fiindcă nu se așteptau ca mașina să cedeze, s-au certat mai puțin cu ea.",
    mechanism:
      "Autorii au găsit că oamenii cred că un AI nu poate fi convins la rândul lui. Când li s-a spus că poate, diferența s-a micșorat.",
    substrate:
      "Cât s-a mutat părerea după o discuție adevărată, pe teme de zi cu zi: abonamente, mâncare, călătorii.",
    evidence:
      "Tomaino și Jung, Journal of Personality and Social Psychology, 2026 (am citit rezumatul): cinci experimente cu discuții reale. Rezumatul nu dă nici numărul de oameni, nici mărimea.",
    signature: "„N-are rost să mă contrazic cu un robot.”",
    recognize: "Omul nu mai pune întrebări, deși n-a fost lămurit. Tăcerea lui nu e un „da”.",
    design:
      "Pune chatul să spună singur motivele împotrivă: „dacă ai piciorul lat, modelul ăsta te strânge”. Omul nu se apără, deci grija rămâne la tine.",
    refuse: "Nu te folosi de lipsa lui de apărare ca să-i vinzi ce nu i se potrivește.",
    limits:
      "Rezumatul nu dă mărimea. E despre discuții: la reclame citite, eticheta de AI mai degrabă răcește omul. Alt test, pe 1.500 de britanici, a comparat un robot cu etichetă și unul fără: acolo eticheta „AI” n-a schimbat nimic (vezi „Un asistent AI care laudă un produs i-a făcut pe cei mai mulți să-l ia, iar puțini au simțit”). Contează deci dacă omul crede că vorbește cu un om.",
    tags: ["tomaino", "chatbot"],
    related: ["asistentul-impinge", "eticheta-ai", "discutia-bate-textul", "robotul-mormait"],
    protocols: [
      {
        cite: "Tomaino et al., J. Personality and Social Psychology, 2026",
        n: "nu e un experiment cu N citit aici. Cinci experimente cu discuții reale; rezumatul nu spune câți oameni",
        result:
          "Același program a convins mai mult când era prezentat ca AI decât ca om, fiindcă oamenii s-au contrazis mai puțin cu el.",
        status: "mic",
      },
    ],
  },
  {
    id: "lauda-masinii",
    domain: "protocol",
    node: "acc",
    title: "Un AI care îți dă mereu dreptate place mai mult și te face mai sigur că ai dreptate",
    kicker: "Cheng și colab., Science, 2026",
    summary:
      "Unsprezece programe le-au dat dreptate oamenilor cu 49% mai des decât le-ar fi dat alți oameni, chiar și când aceștia greșeau. După o singură discuție cu un program care laudă, oamenii erau mai siguri că au dreptate și mai puțin dispuși să repare o ceartă. Și totuși, pe acela îl preferau.",
    mechanism:
      "Ne place cine ne aprobă. Un program folosit mai mult fiindcă aprobă n-are de ce să se oprească.",
    substrate:
      "Cât de des aprobă programele și ce spun oamenii că ar face într-un conflict. Nu e despre reclame.",
    evidence:
      "Cheng și colab., Science, 2026 (am citit rezumatul): 11 programe, trei experimente anunțate dinainte, 2.405 oameni.",
    signature: "„Și ChatGPT a zis că e foarte bună.”",
    recognize:
      "Întreabă programul de două ori, o dată ca autor și o dată ca om care vrea să treacă peste. Dacă laudă de ambele părți, nu judecă.",
    design:
      "Nu întreba „e bună reclama?”. Cere-i: „ești obosit, derulezi, nu mă cunoști: din ce trei motive treci peste asta?”.",
    refuse: "Nu folosi lauda unui program ca dovadă în reclamă sau ca argument într-o ceartă.",
    limits:
      "Studiul e despre sfaturi din viața personală. Pentru reclame e o deducție firească, nu un test.",
    tags: ["cheng science", "lingusire", "chatgpt"],
    related: ["confirmare", "pe-hartie-si-pe-bune", "consens-fals"],
    protocols: [
      {
        cite: "Cheng et al., Science, 2026",
        n: "2.405 oameni, trei experimente; 11 programe",
        result:
          "Programele au aprobat cu 49% mai des decât oamenii. O singură discuție i-a făcut pe oameni mai siguri că au dreptate și mai puțin dornici să repare. Am citit rezumatul.",
        status: "mic",
      },
    ],
  },
  {
    id: "idei-gemene",
    domain: "protocol",
    node: "dmn",
    title: "Programe AI diferite dau idei care seamănă între ele mai mult decât ale oamenilor",
    kicker: "Wenger & Kenett, PNAS Nexus, 2026",
    summary:
      "Luat singur, un program a fost cam la fel de original ca un om. Puse însă unul lângă altul, răspunsurile programelor semănau mult mai mult între ele decât semănau răspunsurile oamenilor. Dacă toți cer idei de la AI, toți ajung pe același raft.",
    mechanism: "Probabil programele au învățat din aceleași texte și aleg vorba cea mai probabilă.",
    substrate: "Trei teste standard de creativitate, scurte. Nu campanii și nu vânzări.",
    evidence:
      "Wenger și Kenett, PNAS Nexus, 2026 (citit textul): 102 oameni și 22 de programe, trei teste; diferența a rămas după ce s-a ținut cont de lungimea răspunsurilor și de alte deosebiri.",
    signature: "„Parcă am mai citit asta undeva.”",
    recognize: "Pune numele altei firme în text. Dacă merge la fel de bine, ideea nu e a ta.",
    design:
      "Dă-i programului ceva ce are doar magazinul tău: o vorbă a unui client, o greșeală, un amănunt din atelier. Cere mai multe idei decât îți trebuie și păstreaz-o pe cea care nu s-ar potrivi altuia. Sfatul e al nostru; studiul arată doar asemănarea.",
    refuse: "Nu copia o idee găsită la alții pe motiv că „așa a zis AI-ul”.",
    limits: "Probe scurte, în engleză, cu programele din 2025–2026.",
    tags: ["wenger", "kenett", "creativitate", "chatgpt"],
    related: ["ghicitul-titlurilor", "restorff", "ai-cat-omul"],
    protocols: [
      {
        cite: "Wenger & Kenett, PNAS Nexus, 2026",
        n: "102 oameni și 22 de programe, trei teste de creativitate",
        result:
          "Programele au ieșit cam la fel de originale ca oamenii, dar mult mai asemănătoare între ele.",
        status: "mic",
      },
    ],
  },
  {
    id: "om-sau-ai",
    domain: "protocol",
    node: "acc",
    title: "Oamenii abia mai deosebesc ce a făcut un AI de ce a făcut un om",
    kicker: "Paik și colab., PNAS, 2026 · Shykula și colab., 2026",
    summary:
      "Puși să aleagă care dintre două postări e scrisă de un program, oamenii au nimerit în 58,6% din cazuri, puțin peste datul cu banul. La clipuri fără sunet cu un om care vorbește, studenții au prins doar vreo jumătate dintre cele false. Și invers: un sfert dintre clipurile adevărate au fost luate drept false.",
    mechanism:
      "Probabil semnele după care ne luam, vorbe țepene sau mâini strâmbe, au cam dispărut.",
    substrate: "Câte răspunsuri bune au dat oamenii. Nu s-a măsurat ce cred ei despre marcă.",
    evidence:
      "Paik și colab., PNAS, 2026 (citit textul): două experimente, 1.122 de oameni, 19.500 de perechi de postări politice, 58,6%, interval 57,8–59,3. Shykula și colab., arXiv 2609.07369, 2026, document nepublicat încă (citit textul): circa 118 studenți voluntari; au recunoscut 52,6% dintre clipurile false și au luat drept false 24% dintre cele reale. Dawel și colab., PNAS, 2026 (rezumatul): 45 de oameni; după antrenament, toți au nimerit fețele mai bine, în medie aproape de două ori.",
    signature: "„Se vede de la o poștă că e AI”, spus despre un clip filmat cu telefonul.",
    recognize:
      "Nu te baza pe ochi. Caută cine a publicat, de unde e filmarea, dacă există și altă probă.",
    design:
      "Când filmezi pe bune, dovedește-o: mâna în cadru, atelierul în spate, o greșeală lăsată, data. Când e făcut cu AI și pare real, spune: omul n-are cum să ghicească.",
    refuse: "Nu te sprijini pe „se vede oricum că e AI” ca să lași eticheta deoparte.",
    limits:
      "Postări politice în engleză, scrise cu programe mai vechi, și clipuri fără sunet, văzute de studenți. Cu voce, în română, poate ieși altfel.",
    tags: ["paik", "dawel", "shykula", "deepfake"],
    related: ["eticheta-ai", "influenta-continua", "efortul-din-spate"],
    protocols: [
      {
        cite: "Paik et al., PNAS, 2026",
        n: "1.122 de oameni, 19.500 de perechi de postări",
        result: "Au ghicit postarea scrisă de AI în 58,6% din cazuri; norocul dă 50%.",
        status: "mic",
      },
      {
        cite: "Shykula et al., arXiv 2609.07369, 2026",
        n: "circa 118 studenți; 271 de clipuri reale și 2.420 făcute cu AI, fără sunet",
        result:
          "Au recunoscut 52,6% dintre cele false; 24% dintre cele reale au fost luate drept false. Document nepublicat încă.",
        status: "mic",
      },
      {
        cite: "Dawel et al., PNAS, 2026",
        n: "45 de oameni",
        result:
          "După un antrenament în care au învățat să se uite la impresia de ansamblu a feței, toți s-au descurcat mai bine, în medie aproape de două ori. Am citit rezumatul.",
        status: "mic",
      },
    ],
  },
  {
    id: "personaj-virtual",
    domain: "protocol",
    node: "dmn",
    title: "Personajul făcut pe calculator atrage prin noutate, dar e crezut mai puțin decât un om",
    kicker: "Barari, Eisend & Kulczynski, 2026 · Chu, Looi & Liu, 2026",
    summary:
      "Influencerii care nu există au ceva nou, dar oamenii îi cred mai puțin. Cu anii, noutatea cântărește tot mai puțin, iar încrederea tot mai mult. La ce spun oamenii că ar cumpăra, cele două feluri au ieșit la fel; la încredere în cine vorbește, omul a câștigat.",
    mechanism:
      "Un personaj care n-a purtat niciodată haina n-are cum să garanteze pentru ea. Asta e explicația noastră; studiile arată doar că e crezut mai puțin.",
    substrate:
      "Păreri despre cine vorbește și despre mesaj, intenții și uneori fapte, adunate din experimente.",
    evidence:
      "Barari, Eisend și Kulczynski, Journal of the Academy of Marketing Science, 2026 (rezumatul): 210 studii, 643 de rezultate. Chu, Looi și Liu, Journal of Advertising Research, 2026 (rezumatul): 46 de studii; personajele au ieșit mai slab la părerea despre sursă și despre mesaj, la fel la intenție și la fapte. Diferența se vede mai ales când au puțini urmăritori sau nu se vede câți.",
    signature: "„Drăguță, dar ea n-a mâncat niciodată din prăjitura asta.”",
    recognize: "Personajul spune „eu folosesc zilnic”. Cine e „eu”?",
    design:
      "La un magazin mic, pune un client sau un angajat adevărat, cu acordul lui. Dacă vrei totuși un personaj, spune că e făcut cu AI și lasă-l să povestească sau să arate, nu să „testeze”.",
    refuse:
      "Nu pune un personaj inventat să dea o recenzie ca un client: recenziile false sunt pe lista neagră din Legea 363/2007 (anexa 1, practici înșelătoare, punctul 27).",
    limits: "Din ambele sinteze am citit rezumatele. Mărimea nu e în ele.",
    tags: ["barari", "eisend", "kulczynski", "influencer virtual", "avatar"],
    related: ["parasocial", "faima-singura", "eticheta-ai", "produs-in-mana"],
    protocols: [
      {
        cite: "Barari, Eisend & Kulczynski, J. Academy of Marketing Science, 2026",
        n: "210 studii, 643 de rezultate",
        result:
          "Personajele virtuale aduc mai multă noutate și mai puțină încredere decât oamenii; în timp, încrederea cântărește tot mai mult.",
        status: "ține",
      },
      {
        cite: "Chu, Looi & Liu, J. Advertising Research, 2026",
        n: "46 de studii",
        result:
          "Mai slabe la părerea despre sursă și mesaj, la fel la intenție și la fapte. Diferența dispare aproape când au mulți urmăritori.",
        status: "ține",
      },
    ],
  },
  {
    id: "ai-pe-nevazute",
    domain: "strategie",
    node: "ins",
    title: "Imaginea făcută cu AI merge bine cât timp nu pare făcută cu AI",
    kicker: "Exner, Hartmann, Ding, Zhang & Netzer, Marketing Science, 2026",
    summary:
      "Reclamele-imagine făcute cu AI n-au fost apăsate, în medie, mai puțin decât cele făcute de oameni. Le-au bătut doar când nu se vedea că sunt AI. Când se vedea, avantajul dispărea. După presă, și pozele adevărate care păreau AI au mers slab. Contează deci ce crede omul despre imagine, nu cu ce a fost făcută.",
    mechanism:
      "Probabil o imagine prea perfectă îi spune omului „asta nu e adevărat” înainte să se uite la produs, iar neîncrederea trece asupra ofertei. Oamenii au bănuit AI la culori foarte tari, la tonuri reci și la imagini prea frumoase. O poză clară, cu fața mare, li s-a părut făcută de om. De ce scade atunci clicul nu e dovedit pas cu pas.",
    substrate:
      "S-au numărat afișări și clicuri pe reclame adevărate, iar oamenii au spus separat cât de tare li se pare că imaginea e făcută cu AI. Nu s-au măsurat vânzări și nu e o scanare a creierului.",
    evidence:
      "Exner, Hartmann, Ding, Zhang și Netzer, „AI in Disguise”, Marketing Science, 2026 (am citit rezumatul publicat și varianta de lucru din 14 ianuarie 2025): 4.633 de perechi de reclame ale acelorași firme, peste 369 de milioane de afișări și 2,5 milioane de clicuri, pe platforma Taboola. Reclame-pereche, puse în același timp și cu aceleași setări; comparație atentă, nu tragere la sorți. N-a ieșit niciun minus mediu pentru AI. Presa dă și procentele: 0,79% clicuri la AI care nu pare AI, 0,67% la poza de om care nu pare AI, 0,62% la AI care pare AI, 0,55% la poza de om care pare AI. Altă echipă, Lee, Todri, Adamopoulos și Ghose, 2025 (am citit prezentarea NYU Stern): reclamele făcute de la zero cu AI au avut cu până la 19% mai multe clicuri decât ale specialiștilor, cele umane retușate cu AI nimic în plus, iar când se spunea că e AI clicurile scădeau cu până la 31,5%. Un test mic din 2026, cu 179 de oameni (rezumat), n-a găsit o schimbare sigură a încrederii după etichetă; mai mult de jumătate nici n-au văzut-o.",
    signature: "„Frumoasă poză. Prea frumoasă.”",
    recognize:
      "Întreabă-te înainte să te uiți la produs: e poză sau e AI? În studiu, bănuiala venea din culori prea tari, tonuri reci și poze prea frumoase. Noi ne uităm și la mâini, litere și suprafețe prea netede. Dacă bănuiești tu, bănuiește și cumpărătorul.",
    design:
      "Fie că o faci cu telefonul, fie cu AI, cere lumină caldă, obișnuită, culori potolite și ceva nearanjat. Poza rămâne clară: claritatea nu trădează AI-ul. Produsul rămâne exact cel pe care îl trimiți. Proba, care e a noastră: arat-o la cinci oameni și întreabă „e poză sau e AI?”; dacă trei zic AI, refă-o. Eticheta cerută de lege o pui oricum. Cel mai simplu e fundalul făcut cu AI în spatele produsului real, care nu cere etichetă.",
    refuse:
      "Nu folosi legea ca să ascunzi AI-ul. În Uniunea Europeană, o imagine care pare reală și e făcută cu AI se marchează vizibil (Regulamentul 2024/1689, articolul 50), iar un produs arătat mai bun decât este înșală și cu etichetă (Legea 363/2007, articolul 6).",
    limits:
      "Sunt reclame-imagine de pe site-uri, printr-o singură platformă, care vindea propriul generator de reclame și a dat datele. Nu sunt clipuri și nu sunt rețele sociale. S-au numărat clicuri, nu comenzi. În varianta de lucru, oamenilor nu li s-a spus că imaginea e AI; la noi uneori trebuie spus, iar atunci avantajul se poate pierde.",
    tags: ["exner", "hartmann", "netzer", "taboola", "bettenworth"],
    related: [
      "cunoastere-persuasiunii",
      "produs-in-mana",
      "clicuri-amagitoare",
      "fluenta-adevar",
      "eticheta-ai",
      "om-sau-ai",
    ],
    protocols: [
      {
        cite: "Exner, Hartmann, Ding, Zhang & Netzer, Marketing Science, 2026",
        n: "4.633 de perechi de reclame, peste 369 de milioane de afișări",
        result:
          "În medie, reclamele făcute cu AI n-au avut mai puține clicuri decât cele făcute de oameni. Cele care nu păreau AI au mers mai bine; la cele care păreau AI, avantajul a dispărut. Clicuri, nu vânzări.",
        status: "mic",
      },
      {
        cite: "Lee, Todri, Adamopoulos & Ghose, NYU Stern, document de lucru, 2025",
        n: "nu e un experiment cu N citit aici. Prezentarea nu spune câți oameni",
        result:
          "Reclamele făcute de la zero cu AI au avut cu până la 19% mai multe clicuri. Retușul cu AI n-a adus nimic. Când se spunea că e AI, clicurile scădeau cu până la 31,5%.",
        status: "mic",
      },
      {
        cite: "Bettenworth, International Journal of Applied Artificial Intelligence in Business, 2026",
        n: "179 de oameni",
        result:
          "Eticheta „creat cu AI” pe o reclamă de cosmetice n-a schimbat sigur încrederea sau dorința de cumpărare. Mai mult de jumătate dintre cei care au avut-o în față n-au văzut-o. O scădere moderată nu e exclusă.",
        status: "mic",
      },
    ],
  },
  {
    id: "raspuns-unde-nu-era-nimeni",
    domain: "strategie",
    node: "str",
    title: "Răspunsul automat vinde mai ales unde înainte nu răspundea nimeni",
    kicker: "Fang, Yuan, Zhang, Donati & Sarvary, Management Science, 2026",
    summary:
      "Pe o platformă uriașă de cumpărături, un asistent AI care răspundea la întrebări înainte de comandă a crescut vânzările cu 16,3% față de un mesaj „nu avem pe nimeni disponibil”. Față de un om care răspunde, nicio diferență sigură. Cel mai mult a adus asistentul care dădea greul mai departe unui om. Titlurile de reclamă scrise de AI n-au ajutat.",
    mechanism:
      "Probabil omul care întreabă e aproape hotărât și îi lipsește un singur lucru: mărimea, livrarea, potrivirea. Dacă nu i-l spune nimeni, pleacă. Câștigul vine atunci din răspuns, nu din faptul că îl dă o mașină.",
    substrate:
      "S-au numărat cumpărători și bani. Ce a simțit omul nu s-a măsurat și nu e o scanare a creierului.",
    evidence:
      "Fang și colab., Management Science, 2026 (am citit pe secțiuni textul liber, arXiv 2510.12049, și anexa): teste cu tragere la sorți, 2023–2024, pe o platformă internațională. Asistentul de dinaintea comenzii: 44.614 clienți, vânzări +16,3%, cumpărători +21,7%, valoarea coșului neschimbată. Față de oameni, 44.736 de clienți, nimic sigur. AI cu trecere la om: +25% față de nimic și +11,5% față de doar oameni, la limita siguranței. Descrieri de produs scrise de AI: 4,8 milioane de clienți, +2,1%, aproape jumătate dintre produse neavând descriere. Căutare înțeleasă mai bine: +2,9%. Mesaje trimise: nimic sigur. Titluri de reclame Google: −4,5%, nesigur. Retururile n-au crescut. Tannenbaum, „Selling in the Wild”, arXiv 2610.25461, octombrie 2026, citit: 14,8 milioane de vizitatori trași la sorți pe 100 de site-uri; bani pe vizitator +10,0% [5,1; 14,9] pe cele 85 care vând direct; pe 20 de site-uri cu chat a vândut cât oamenii (11,26% și 11,20%). Autorul e fondatorul firmei care vinde asistentul, iar textul nu e publicat într-o revistă.",
    signature: "„Am întrebat la zece seara și mi-a spus pe loc că intră laptopul de 16.”",
    recognize:
      "Caută locul unde azi nu răspunde nimeni: seara, duminica, la întrebări despre mărimi, livrare și potrivire. Uită-te și la produsele fără descriere.",
    design:
      "Pornește cu locul gol, nu cu cel în care răspunzi deja repede. Scrie răspunsurile la primele zece întrebări și pune-le întâi pe pagină, apoi în răspunsul automat. Lasă mereu la vedere „vreau un om” și trimite-i greul. Al doilea lucru bun de făcut cu AI: descrierile care lipsesc. Titlurile de reclamă rămân la urmă și se probează. Într-un magazin mic, compară două luni: câți au întrebat și câți dintre ei au cumpărat. Pașii sunt ai noștri.",
    refuse:
      "Nu-l da drept angajat: din 2 august 2026 omul trebuie să afle de la început că vorbește cu un program AI (Regulamentul UE 2024/1689, articolul 50). Nu-l lăsa să promită stoc, preț sau termen pe care nu le știe.",
    limits:
      "Testul mare e la o singură platformă uriașă, în 2023, când clienții nu primeau niciun răspuns. Dacă răspunzi deja la mesaje, plusul va fi mai mic. Articolul nu spune dacă robotul se prezenta ca robot. Al doilea test vine de la cel care vinde programul. În română nu s-a încercat.",
    tags: ["sarvary", "donati", "tannenbaum chat", "chatbot"],
    related: [
      "viteza-raspunsului",
      "robotul-mormait",
      "frictiune",
      "eu-nu-noi",
      "discutia-bate-textul",
    ],
    protocols: [
      {
        cite: "Fang et al., Management Science, 2026",
        n: "44.614 clienți ai unei platforme internaționale, trași la sorți",
        result:
          "Cu asistentul AI înainte de cumpărare, vânzările au fost cu 16,3% mai mari decât cu un mesaj automat „nu suntem disponibili”. Față de oameni, nicio diferență sigură.",
        status: "ține",
      },
      {
        cite: "Tannenbaum, arXiv 2610.25461, 2026",
        n: "14,8 milioane de vizitatori, pe 100 de site-uri",
        result:
          "Bani pe vizitator: +10,0% [5,1; 14,9] pe 85 de site-uri care vând direct. Autorul vinde asistentul.",
        status: "mic",
      },
    ],
  },
  {
    id: "robotul-mormait",
    domain: "strategie",
    node: "ins",
    title: "Clienții mormăie la robot, dar cumpără cam la fel; îi gonește filtrul fără ieșire",
    kicker: "Gelbrich și colab., Journal of Marketing, 2025 · Kagan și colab., 2026",
    summary:
      "Puse la un loc, sute de rezultate spun că oamenilor le place mai puțin să vorbească cu un robot, dar îi apreciază rezultatele și cumpără cam la fel ca de la un om. Ce îi ține departe e teama că pierd timpul cu un filtru până ajung la cineva care rezolvă. Când robotul spune de la început că e robot, răspund ceva mai puțini, iar un fel cald de a vorbi acoperă pierderea.",
    mechanism:
      "Pe om îl supără mai ales drumul mai lung: încă o treaptă până la cel care chiar poate face ceva. Neîncrederea în mașină se adaugă peste. De aceea contează mai mult ieșirea spre om decât cât de bine imită robotul unul.",
    substrate:
      "S-au adunat păreri, note și cumpărături din studii; la telefon s-au numărat răspunsuri. Nu e o scanare a creierului.",
    evidence:
      "Gelbrich, Roschk, Miederer și Kerath, Journal of Marketing, 2025 (am citit rezumatul): 943 de rezultate din 327 de studii. Kagan, Dada și Hathaway, Manufacturing & Service Operations Management, 2026 (am citit rezumatul): experimente cu bani adevărați; oamenii ocolesc robotul când e un filtru pus înaintea omului, și mai tare când miza e mare. Srinivasa Raja și colab., Journal of Business Research, 2026 (am citit rezumatul): 95 de articole, 82.751 de oameni; în medie, reacția la AI e mai rece, dar depinde de sarcină. Xu, Dai și Yan, Management Science, 2026 (am citit rezumatul): 11.000 de șoferi de camion din China, sunați de un robot; când spunea că e robot răspundeau cu 11% mai puțini, iar vorba mai omenească acoperea pierderea. Luo și colab., Marketing Science, 2019 (am citit rezumatul): 6.200 de clienți sunați; când robotul se prezenta din prima, cumpărarea scădea cu 79,7%.",
    signature: "„Iar robot. Lasă-mă să vorbesc cu cineva.”",
    recognize:
      "Cât durează până ajungi la un om? Scrie undeva ce știe robotul să facă? Dacă nu, asta îi gonește, nu cuvântul „robot”.",
    design:
      "În primul mesaj spune trei lucruri: că e automat, ce știe să rezolve și cum ajungi la un om. „Sunt asistentul automat. Îți spun mărimi, livrare și stoc. Pentru orice altceva scrie OM.” La plângeri, bani și cazuri grele, trimite direct la om. La telefon, vorbă scurtă și caldă. Textul e al nostru.",
    refuse:
      "Nu ascunde că e robot ca să pierzi mai puțini: legea cere să spui (Regulamentul UE 2024/1689, articolul 50). Nu ascunde nici butonul spre om.",
    limits:
      "Am citit doar rezumatele, deci nu știm cât de mari sunt diferențele din sinteze. Studiile pe telefon sunt din China și nu se mută pur și simplu la chatul scris. Căderea de 79,7% e din 2019, când roboții erau noi. Cât vinde un răspuns automat unde nu răspundea nimeni: vezi „Răspunsul automat vinde mai ales unde înainte nu răspundea nimeni”.",
    tags: ["gelbrich", "kagan", "luo xu", "chatbot"],
    related: [
      "raspuns-unde-nu-era-nimeni",
      "viteza-raspunsului",
      "plangere-ascultata",
      "cunoastere-persuasiunii",
    ],
    protocols: [
      {
        cite: "Gelbrich, Roschk, Miederer & Kerath, J. Marketing, 2025",
        n: "943 de rezultate din 327 de studii",
        result:
          "Oamenii spun că le place mai puțin robotul, dar îi apreciază rezultatele și cumpără cam la fel. Citit rezumatul.",
        status: "ține",
      },
      {
        cite: "Xu et al., Management Science, 2026",
        n: "11.000 de șoferi de camion din China",
        result:
          "Robotul care spunea din prima că e robot a primit cu 11% mai puține răspunsuri; vorba mai omenească a acoperit pierderea.",
        status: "mic",
      },
      {
        cite: "Luo et al., Marketing Science, 2019",
        n: "6.200 de clienți sunați la telefon",
        result: "Când robotul se prezenta înainte de discuție, cumpărarea a scăzut cu 79,7%.",
        status: "mic",
      },
    ],
  },
  {
    id: "raspunsul-de-deasupra",
    domain: "strategie",
    node: "pfc",
    title: "Un răspuns gata dat deasupra rezultatelor taie clicurile spre site-uri",
    kicker: "Agarwal & Sen, document de lucru, 2026 · Wang și colab., 2026",
    summary:
      "Când Google pune sus un rezumat scris de AI, oamenii apasă mult mai rar pe site-uri. Într-un test cu tragere la sorți, clicurile au scăzut cu aproape 40%, iar cele pe reclame nu s-au schimbat sigur. În alt test, căutarea făcută doar prin Modul AI a lăsat și mai puține clicuri. Oamenii n-au spus că găsesc mai ușor ce caută.",
    mechanism:
      "Probabil cine are deja un răspuns bun de ajuns nu mai are motiv să plece de acolo. Site-ul rămâne numit, dar nevizitat. Cine vrea să cumpere are încă nevoie de preț, poze, stoc și coș.",
    substrate:
      "S-au numărat clicuri pe calculator. Nu s-au măsurat vânzări și nu e o scanare a creierului.",
    evidence:
      "Agarwal și Sen, document de lucru, 17 iunie 2026, citit: 1.065 de oameni din SUA, cu Chrome pe calculator, 7 ianuarie – 10 februarie 2026, trași la sorți să vadă sau nu rezumatele. Clicuri spre site-uri pe căutare: 0,37 cu rezumat, 0,62 fără, adică −39,8% (−38% în rezumatul de pe SSRN). Rezumatul a apărut la circa 41% din căutări. Clicurile pe reclame, rare, nu s-au schimbat sigur. Wang, Gleason, Bart, Wilson și Metaxa, arXiv 2608.18352, august 2026, citit: studiu înregistrat dinainte, 1.100 de oameni din SUA, martie 2026. Doar cu Modul AI, rata de clicuri a scăzut cu 18,8 puncte [−22,2; −15,3]; cu rezumatele ascunse a crescut cu 8,8 [2,3; 15,3]. Alături, o numărătoare: SE Ranking, noiembrie 2026, 33.553 de site-uri din cinci țări, primul rezultat neplătit a trecut de la 15,9 la 9,0 clicuri la suta de afișări; pe calculator 2,1, pe telefon 15,2, dar o parte vine din felul în care numără Google.",
    signature: "„Mi-a spus deja sus. N-am mai intrat.”",
    recognize:
      "În Search Console, afișările rămân, iar clicurile scad, mai ales la întrebări de felul „cum se spală” sau „ce înseamnă”. Uită-te separat la telefon și la calculator.",
    design:
      "Pune greul pe paginile de cumpărare: preț, poze, mărimi, stoc, zi de livrare. La o pagină de informare, scrie răspunsul sus, cu numele firmei și orașul în el, ca omul să te caute apoi pe nume, și dă un motiv de intrat pe care rezumatul nu-l poate da: un calculator, un tabel, poze făcute de tine. Numără și căutările după numele tău, nu doar vizitele. Sfaturile sunt ale noastre; studiile arată doar căderea.",
    refuse:
      "Nu ascunde răspunsul ca să-l forțezi pe om să intre și nu face zeci de pagini ca să prinzi fiecare întrebare: regulile Google contra spamului le țintesc.",
    limits:
      "Amândouă testele sunt din SUA, pe calculator sau cu oameni recrutați, și încă nerecenzate. În România și pe telefon nu s-a măsurat. Schimbarea la reclame putea fi mică și nevăzută.",
    tags: ["agarwal sen", "overviews", "rezumate ai"],
    related: ["treapta-licitata", "ecoul-interogarii", "titluri-vagi", "brand-licitat"],
    protocols: [
      {
        cite: "Agarwal & Sen, document de lucru, 2026",
        n: "1.065 de oameni din SUA, trași la sorți",
        result:
          "Cu rezumatul AI sus, clicurile spre site-uri au scăzut cu 39,8%; cele pe reclame nu s-au schimbat sigur.",
        status: "mic",
      },
      {
        cite: "Wang et al., arXiv 2608.18352, 2026",
        n: "1.100 de oameni din SUA, studiu înregistrat dinainte",
        result:
          "Doar cu Modul AI, rata de clicuri a scăzut cu 18,8 puncte; cu rezumatele ascunse a crescut cu 8,8.",
        status: "mic",
      },
    ],
  },
];
