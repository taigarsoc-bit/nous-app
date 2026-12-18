import type { Entry, Protocol } from "@/lib/nous/types";

function card(
  row: Omit<Entry, "domain" | "protocols"> & { domain?: Entry["domain"]; protocols: Protocol[] },
): Entry {
  return { domain: row.domain ?? "strategie", ...row };
}

export const part14: Entry[] = [
  card({
    id: "usa-in-usa",
    node: "pfc",
    title: "Piciorul în ușă",
    kicker: "Freedman & Fraser, 1966",
    summary:
      "Un da mic, îndeplinit, face da-ul mare mai probabil. Nu pentru că a doua cerere e mai bună. Pentru că omul și-a văzut deja mâna mișcându-se în direcția aia.",
    mechanism:
      "Prima cerere e îndeajuns de mică să treacă fără presiune. A doua vine mai târziu, adesea de la altcineva. Consistența cu actul deja făcut cântărește mai greu decât mărimea noii cereri. Efectul e mai tare când tema sau sarcina seamănă, și mai slab când a doua cerere sare în alt domeniu.",
    substrate:
      "Nu e un circuit al ușii. Este o inferență despre sine: am făcut asta, deci sunt genul care face asta. Prefrontalul justifică după.",
    evidence:
      "Journal of Personality and Social Psychology, 1966, 4:195–202. Experimentul 2, Palo Alto: semnul mic „Be a safe driver”, apoi panoul mare „Drive Carefully”. Aceeași temă și aceeași sarcină: 76% (N=25). Controlul întrebat doar de panou: 16,7% (N=24). Experimentul 1: cei care îndepliniseră cererea mică, 52,8%, față de 22,2% la o singură cerere, câte N=36. Măsura este acordul, nu panoul montat în grădină.",
    signature: "Al doilea da pare o continuare, nu o decizie nouă.",
    recognize: "Dacă cererea mare vine după una mică pe aceeași temă, întreabă dacă ai fi zis da la ea prima.",
    design: "Un pas mic e cinstit când pasul mare e același scop, spus de la început, și omul poate refuza fără cost social.",
    refuse: "Nu lega un da public mărunt de o cerere mare pe care nu ai fi spus-o prima. Nu numi asta consecvență când e o scară.",
    limits:
      "76% este celula cea mai bine potrivită, 25 de gospodării, nu media tuturor condițiilor. Celelalte celule cu două contacte stau în jur de 47%. Efectul slăbește când tehnica e vizibilă.",
    tags: ["freedman", "fraser", "petitie", "panou", "angajament", "compliant", "foot", "semn"],
    related: ["consistenta", "usa-in-fata", "minge-joasa", "disonanta"],
    protocols: [
      {
        cite: "Freedman & Fraser, JPSP, 1966, exp. 2",
        n: "N=25 aceeași temă și sarcină; N=24 o singură cerere",
        result: "76% au acceptat panoul mare după semnul mic, față de 16,7%. Acord, nu instalare.",
        status: "ține",
      },
      {
        cite: "Freedman & Fraser, 1966, exp. 1",
        n: "N=36 pe condiție",
        result: "52,8% după ce au îndeplinit cererea mică, față de 22,2% la o singură cerere.",
        status: "ține",
      },
    ],
  }),
  card({
    id: "usa-in-fata",
    node: "pfc",
    title: "Ușa în față",
    kicker: "Cialdini et al., 1975",
    summary:
      "Un nu la o cerere absurd de mare face da-ul la cererea mică mai probabil. Nu e generozitate nouă. Este concesia care cere concesie.",
    mechanism:
      "Prima cerere e refuzată de aproape toată lumea. A doua, mai mică, e citită ca un pas înapoi al celuilalt. Norma de reciprocitate se aplică la concesii, nu doar la cadouri. Dacă cele două cereri vin de la oameni diferiți, sau dacă nu există un refuz real, efectul cade.",
    substrate:
      "Nu e striatul de recompensă. Este o regulă socială învățată: cine cedează, primește o cedare. Se rupe când concesia pare o tactică.",
    evidence:
      "Journal of Personality and Social Psychology, 1975, 31:206–215. Experimentul 1, 72 de oameni pe aleile universității. Doi ani de voluntariat la centrul de detenție: nimeni nu a acceptat. Apoi două ore la zoo: 50% în condiția refuz-apoi-moderare, 16,7% când zoo era singura cerere.",
    signature: "A doua cerere pare rezonabilă doar pentru că prima a fost imposibilă.",
    recognize: "Dacă prețul „redus” vine imediat după un nu, compară-l cu prețul spus de la început, nu cu absurdul.",
    design: "O concesie reală se spune ca atare, cu ambele cereri vizibile, și fără să depindă de rușinea refuzului.",
    refuse: "Nu urca intenționat prima cerere ca să faci a doua să pară un cadou.",
    limits:
      "50% și 16,7% sunt experimentul 1, studenți pe alee, nu o lege a oricărui preț. Meta-analizele găsesc un efect real și mai mic decât posterul. Fără refuz, fără același solicitant, efectul nu e același.",
    tags: ["cialdini", "concesie", "zoo", "refuz", "usa", "reciproc"],
    related: ["reciprocitate", "usa-in-usa", "scarcitate"],
    protocols: [
      {
        cite: "Cialdini, Vincent, Lewis, Catalan, Wheeler & Darby, JPSP, 1975, exp. 1",
        n: "72 de oameni; nimeni nu a acceptat cererea de doi ani",
        result: "Zoo după refuz: 50%. Zoo singură: 16,7%.",
        status: "ține",
      },
    ],
  }),
  card({
    id: "minge-joasa",
    node: "pfc",
    title: "Mingea joasă",
    kicker: "Cialdini, Cacioppo, Bassett & Miller, 1978",
    summary:
      "Da-ul se ia pe o ofertă bună. Costul adevărat apare după. Oamenii rămân mai des decât dacă li s-ar fi spus costul de la început.",
    mechanism:
      "Angajamentul se face înainte de informația care ar fi schimbat decizia. Retragerea costă: ai spus da, ți-ai organizat seara, te-ai văzut deja participant. Costul nou e evaluat față de da-ul dat, nu față de alternativa pe care nu ai mai deschis-o.",
    substrate:
      "Consistență și cost de ieșire, nu o nouă dorință. Prefrontalul recalculează prost după ce actul public a fost făcut.",
    evidence:
      "Journal of Personality and Social Psychology, 1978. Procedura: oamenii acceptă o oră de experiment, apoi află că e la 7 dimineața. Complianța rămâne mai mare decât la cei cărora li s-a spus ora de la început. Nu rescriu aici un procent pe care nu l-am recitit în tabel.",
    signature: "„Am zis deja da” ține loc de recalcul.",
    recognize: "Dacă detaliul care doare vine după acord, oprește-te și judecă oferta întreagă ca și cum ai auzi-o prima dată.",
    design: "Costul, ora, taxa și consecința stau în prima propoziție. Un da pe o ofertă incompletă nu e un contract curat.",
    refuse: "Nu ascunde costul până după da.",
    limits:
      "Efectul ține în laboratorul de complianță. Nu spune cât de des se întâmplă la un abonament sau la o mașină. Acolo se amestecă și fricțiunea de ieșire, care e alt mecanism.",
    tags: ["lowball", "cialdini", "cost", "angajament", "ora", "dimineata"],
    related: ["usa-in-usa", "consistenta", "frictiune"],
    protocols: [
      {
        cite: "Cialdini, Cacioppo, Bassett & Miller, JPSP, 1978",
        n: "da, apoi costul dezvăluit",
        result: "După acord, spunerea orei de la 7 dimineața a lăsat mai multă complianță decât cererea cu ora spusă de la început. Fără procent rescris din memorie.",
        status: "ține",
      },
    ],
  }),
  card({
    id: "apel-frica",
    node: "amy",
    title: "Apelul la frică",
    kicker: "Tannenbaum et al., Psychological Bulletin, 2015",
    summary:
      "Frica mută atitudinea, intenția și comportamentul în direcția mesajului, cu un efect mediu mic. Nu s-a găsit, în meta-analiză, o condiție în care să se întoarcă pe dos. Eficacitatea îl mărește. Nu e o licență să inventezi un pericol.",
    mechanism:
      "Mesajul ridică amenințarea. Dacă lângă ea stă o cale pe care omul crede că o poate face, acțiunea are unde să se ducă. Dacă nu stă, oamenii evită uneori mesajul, dar meta-analiza nu a găsit inversarea temută: fără enunț de eficacitate, efectul e mai mic, nu negativ.",
    substrate:
      "Saliență și stres îngustează banda. Nu sting judecata. Eficacitatea e o cogniție despre „pot face asta”, nu un hormon separat.",
    evidence:
      "Psychological Bulletin, 2015. 127 de lucrări, 248 de eșantioane, N=27.372. d mediu 0,29, interval 0,22–0,35. Eterogenitate mare, I²=85. Cu enunț de eficacitate, intervalul stă la 0,31–0,55. Fără, la 0,13–0,29. Ipoteza tare, că frica fără eficacitate produce backfire, nu s-a ținut.",
    signature: "Pericolul e mare, calea lipsește, iar cererea e să crezi, nu să faci un gest.",
    recognize: "Dacă nu poți spune ce faci mâine, concret, mesajul ți-a luat pulsul și nu ți-a dat o unealtă.",
    design: "O avertizare cinstită spune pericolul real, cui i se aplică, ce se poate face și cât de bine merge acel gest. Lasă verificarea.",
    refuse: "Nu fabric un pericol și nu îți scriu un apel care să sperie ca să cumpere sau să voteze.",
    limits:
      "d=0,29 este mic. I²=85 înseamnă că o campanie anume poate eșua. Meta-analiza nu spune că frica e inocentă. Spune că, în medie, nu se întoarce împotriva mesajului. Identitatea și încrederea sunt alte variabile.",
    tags: ["frica", "apel", "tannenbaum", "eficacitate", "witte", "amenintare"],
    related: ["deturnare-amigdala", "salienta", "scarcitate", "protocol-backfire"],
    protocols: [
      {
        cite: "Tannenbaum et al., Psychological Bulletin, 2015",
        n: "127 de lucrări, 248 de eșantioane, N=27.372",
        result: "d=0,29 [0,22–0,35]. Cu eficacitate, interval 0,31–0,55. Fără, 0,13–0,29. Nicio condiție identificată de backfire. I²=85.",
        status: "ține",
      },
    ],
  }),
  card({
    id: "triada-intunecata",
    domain: "individ",
    node: "pfc",
    title: "Triada întunecată",
    kicker: "Paulhus & Williams, 2002",
    summary:
      "Machiavelismul, narcisismul și psihopatia se suprapun și rămân distincte. Charmul, minciuna și folosirea celuilalt pot sta în același om fără o boală pe care s-o citești dintr-o conversație.",
    mechanism:
      "Machiavelismul este strategia: cinism, manipulare ca unealtă. Narcisismul este grandiozitatea și nevoia de admirare. Psihopatia, în sens subclinic, este impulsul și răceala. Corelează pentru că toate trei tratează pe celălalt ca mijloc. Nu sunt același scor.",
    substrate:
      "Nu e un centru al răului. Sunt trăsături de personalitate măsurate prin chestionar la oameni care nu sunt în închisoare. PCL-R-ul lui Hare e alt instrument, clinic, nu acest articol.",
    evidence:
      "Journal of Research in Personality, 2002. Paulhus și Williams au arătat că cele trei se suprapun moderat și tot prezic lucruri diferite. Nu pun aici un coeficient rescris din memorie.",
    signature: "Laudă, grabă, apoi un folos pe care doar tu îl plătești. Fără jenă după.",
    recognize: "Uită-te la trei momente, nu la prima impresie: ce face când nu e privit, ce rămâne la tine după ajutor, dacă povestea se schimbă când apar faptele.",
    design: "Contracte, martori, timp. Farmecul nu înlocuiește un termen scris.",
    refuse: "Nu îți scriu cum să folosești triada. Nu diagnostichez pe nimeni dintr-un mesaj.",
    limits:
      "Chestionar pe populație obișnuită, nu un diagnostic. Un om fermecător nu e psihopat. Un psihopat clinic nu se citește din șapte mesaje. Hare rămâne instrumentul de teren, cu limitele lui.",
    tags: ["paulhus", "machiavel", "narcis", "psihopat", "triada", "dark"],
    related: ["hare", "consistenta", "simpatie"],
    protocols: [
      {
        cite: "Paulhus & Williams, J. Research in Personality, 2002",
        n: "eșantion de oameni care nu sunt în închisoare",
        result: "Machiavelism, narcisism și psihopatie se suprapun și rămân distincte. Fără coeficient rescris din memorie.",
        status: "ține",
      },
    ],
  }),
  card({
    id: "cunoastere-persuasiunii",
    domain: "individ",
    node: "pfc",
    title: "Cunoașterea persuasiunii",
    kicker: "Friestad & Wright, 1994",
    summary:
      "Oamenii nu sunt ținte goale. Au o teorie despre cum încearcă alții să-i miște, și o folosesc când recunosc încercarea. Recunoașterea schimbă efectul.",
    mechanism:
      "Modelul spune că ținta ține minte tacticile, motivele agentului și felul în care ea însăși poate răspunde. Când tentativa devine vizibilă, procesarea se mută de pe mesaj pe tactică. Uneori apare reactanță. Uneori doar o reducere a încrederii.",
    substrate:
      "Este cunoaștere, nu un reflex. Se învață. Copiii o au mai subțire. Un expert într-o meserie o are mai groasă pe meseria lui, nu pe toate.",
    evidence:
      "Journal of Consumer Research, 1994. Friestad și Wright au dat cadrul, nu un procent de imunitate. Cercetarea de după arată că marcarea unei tehnici îi reduce prinderea, fără să o anuleze.",
    signature: "În clipa în care vezi tehnica, argumentul pare mai slab, chiar dacă faptele au rămas.",
    recognize: "Întreabă: ce tactică e aici, cine câștigă dacă spun da, și ce aș fi răspuns înainte să o văd.",
    design: "Spune tactica. Un mesaj care supraviețuiește după ce ai numit-o avea și fapte.",
    refuse: "Nu îți arăt cum să ascunzi tehnica ca să nu fie recunoscută.",
    limits:
      "Cadrul nu e un vaccin. Oamenii pot vedea tactica și tot să spună da, din datorie, frică sau identitate. A ști nu e a putea ieși.",
    tags: ["friestad", "wright", "tactic", "recunoastere", "agent", "tinta"],
    related: ["reactanta", "inoculare", "ruta-periferica"],
    protocols: [
      {
        cite: "Friestad & Wright, J. Consumer Research, 1994",
        n: "cadru teoretic, nu un singur N",
        result: "Ținta ține o teorie despre tactici și motive. Când tentativa e vizibilă, judecata se mută de pe mesaj pe tehnică. Fără un procent de imunitate.",
        status: "ține",
      },
    ],
  }),
  card({
    id: "polarizare-grup",
    domain: "masa",
    node: "dmn",
    title: "Polarizarea de grup",
    kicker: "Moscovici & Zavalloni, 1969",
    summary:
      "Discuția nu trage grupul spre mijloc. Îl trage mai departe în direcția în care înclina deja.",
    mechanism:
      "Două motoare, ambele măsurate. Argumentele noi vin mai ales din partea deja populară, așa că balanța se înclină. Comparația socială împinge pe fiecare să fie puțin mai „al nostru” decât media pe care o ghicește. Riscul nu e nebunia. E amplificarea unei înclinații.",
    substrate:
      "Nu e o mulțime care își pierde sinele. Este o cameră în care argumentele și statutul au aceeași direcție. Deindividualizarea e alt dosar.",
    evidence:
      "Revista de după Moscovici și Zavalloni, 1969, și sinteza lui Isenberg, 1986, găsesc polarizare pe atitudini, nu doar pe risc. Direcția ține. Mărimea depinde de cât de clară era înclinația de dinainte.",
    signature: "Ieșiți mai siguri decât ați intrat, și nimeni nu a adus un fapt nou din afară.",
    recognize: "Dacă după discuție nimeni nu e mai aproape de îndoială, camera a amplificat, nu a deliberat.",
    design: "Pune în cameră, înainte de rundă, argumentul cel mai bun al celeilalte părți, spus de cineva din grup.",
    refuse: "Nu compun o cameră care să împingă un grup mai departe într-o tabără.",
    limits:
      "Nu orice ședință polarizează. Un grup fără înclinație inițială nu are unde să alunece. Efectul nu este radicalizarea automată a internetului. Acolo se adaugă selecția publicului.",
    tags: ["polarizare", "moscovici", "grup", "discutie", "isenberg"],
    related: ["identitate-sociala", "gandire-grup", "camera-ecou"],
    protocols: [
      {
        cite: "Moscovici & Zavalloni, 1969; Isenberg, 1986",
        n: "discuții de grup cu o înclinație inițială",
        result: "Media de după stă mai departe în direcția de dinainte, nu la mijloc. Mărimea depinde de cât de clară era înclinația.",
        status: "ține",
      },
    ],
  }),
  card({
    id: "a-treia-persoana",
    domain: "masa",
    node: "dmn",
    title: "Efectul celei de-a treia persoane",
    kicker: "Davison, 1983",
    summary:
      "Oamenii cred că mesajul îi mișcă pe ceilalți mai tare decât pe ei. Din credința asta cer să fie protejați ceilalți, nu ei.",
    mechanism:
      "Davison a descris distanța: eu văd tactica, ei o înghit. Distanța crește când mesajul e nedorit și când ceilalți sunt descriși vag. Consecința politică nu e iluzia în sine. Este cererea de cenzură sau de reguli pentru „oamenii slabi”.",
    substrate:
      "Este o comparație socială despre vulnerabilitate, nu o măsură de cât de mult te-a mișcat mesajul de fapt. Cei doi lucruri se despart.",
    evidence:
      "Public Opinion Quarterly, 1983. Davison a formulat efectul. Meta-analizele de după îl găsesc stabil, mai mare pentru mesaje nedorite. Nu pun un d rescris din memorie.",
    signature: "„Pe mine nu mă prinde, dar lumea o să cadă.”",
    recognize: "Dacă sfatul tău pentru alții e mai dur decât regula pe care ți-o impui ție, ești în a treia persoană.",
    design: "Măsoară efectul pe tine și pe un grup numit, cu aceeași întrebare. Nu legifera din estimarea despre „oameni”.",
    refuse: "Nu folosesc frica ta că alții sunt manipulați ca să-ți vând o protecție de care tu nu ai nevoie.",
    limits:
      "Uneori ceilalți chiar sunt mai mișcați. Efectul este părtinirea sistematică, nu dovada că tu ești imun. Imunitatea simțită e parte din părtinire.",
    tags: ["davison", "a treia", "cenzura", "ceilalti", "mesaj"],
    related: ["ruta-periferica", "cunoastere-persuasiunii", "ignoranta-pluralista"],
    protocols: [
      {
        cite: "Davison, Public Opinion Quarterly, 1983",
        n: "cadru, apoi meta-analize",
        result: "Oamenii estimează un efect mai mare asupra altora decât asupra lor, mai ales la mesaje nedorite. Fără un d pus din memorie.",
        status: "ține",
      },
    ],
  }),
  card({
    id: "consens-fals",
    domain: "individ",
    node: "dmn",
    title: "Consensul fals",
    kicker: "Ross, Greene & House, 1977",
    summary:
      "Îți vezi alegerea ca pe una normală. Crezi că mai mulți ar face ca tine decât o fac de fapt. Cei care aleg invers ți se par ciudați, nu doar diferiți.",
    mechanism:
      "Disponibilitatea: îți vin în minte oamenii ca tine. Atribuirea: dacă eu am ales asta, trebuie să fie obiectul, nu caracterul meu, deci și alții o vor alege. Cine nu o alege pare să aibă un defect.",
    substrate:
      "Nu e narcisism. Este o eroare de eșantion și de atribuire, replicată pe alegeri mărunte. La identitate se îngroașă, nu se naște.",
    evidence:
      "Journal of Experimental Social Psychology, 1977. Ross, Greene și House au arătat supraestimarea celor care ar alege la fel și judecata mai dură despre cei care aleg altfel. Fără un procent canonic unic pe care să-l fixez aici.",
    signature: "„Toți oamenii normali ar face la fel.” Spus înainte de a întreba pe cineva.",
    recognize: "Numără. Dacă nu poți numi trei oameni apropiați care ar refuza, consensul tău e din cap, nu din cameră.",
    design: "Arată distribuția reală, inclusiv refuzul. Nu lăsa estimarea vorbitorului să țină loc de numărătoare.",
    refuse: "Nu îți fabric o majoritate din felul în care tu ai alege.",
    limits:
      "Uneori chiar ești în majoritate. Eroarea este încrederea fără numărătoare, nu faptul că oamenii seamănă. La decizii rare, estimarea e și mai departe de bază.",
    tags: ["ross", "consens", "majoritate", "estimare", "fals"],
    related: ["norme-dovada", "ignoranta-pluralista", "disponibilitate"],
    protocols: [
      {
        cite: "Ross, Greene & House, JESP, 1977",
        n: "alegeri și estimări despre ceilalți",
        result: "Oamenii supraestimează câți ar alege ca ei și judecă mai aspru alegerea opusă. Fără un procent unic fixat aici.",
        status: "ține",
      },
    ],
  }),
  card({
    id: "adancime-explicativa",
    domain: "individ",
    node: "pfc",
    title: "Iluzia adâncimii",
    kicker: "Rozenblit & Keil, 2002",
    summary:
      "Crezi că înțelegi cum merge un lucru până când trebuie să-l explici. Atunci scorul coboară. Încrederea de dinainte era fluență, nu un model.",
    mechanism:
      "Familiaritatea cu piesele — un nume, o poză, un verb — se simte ca o înțelegere a mecanismului. Explicația forțată deschide golurile. Oamenii își revizuiesc singuri scorul după ce văd că nu pot face lanțul cauzal.",
    substrate:
      "Nu e Dunning-Kruger, care compară performanța cu estimarea pe un test. Aici obiectul este un sistem: closetul, politica, creierul. Nivelul de detaliu pe care îl ai e mai mic decât nivelul pe care îl simți.",
    evidence:
      "Cognitive Science, 2002. Rozenblit și Keil au măsurat încrederea înainte și după o explicație scrisă. Încrederea cade. Nu pun aici diferența de puncte din memorie.",
    signature: "„E simplu” spus înainte de a putea înșira trei cauze.",
    recognize: "Cere-ți explicația cu voce tare, fără notițe. Unde te oprești, acolo se termina modelul.",
    design: "Învață mecanismul până la pasul la care se rupe, nu până la numele fenomenului. Numele e fluență.",
    refuse: "Nu folosesc încrederea ta că „ai înțeles” ca să trec un mecanism neverificat.",
    limits:
      "Iluzia e despre explicație, nu despre inteligență. Experții adevărați tot supraestimează pe marginea domeniului lor. Un om care chiar poate explica nu cade în același loc.",
    tags: ["rozenblit", "keil", "explicatie", "fluenta", "inteles", "simplu"],
    related: ["protocol-dunning", "sisteme-duale", "adevar-iluzoriu"],
    protocols: [
      {
        cite: "Rozenblit & Keil, Cognitive Science, 2002",
        n: "încredere înainte și după o explicație scrisă",
        result: "Scorul de înțelegere coboară după ce omul încearcă să explice mecanismul. Fără diferența de puncte rescrisă din memorie.",
        status: "ține",
      },
    ],
  }),
];
