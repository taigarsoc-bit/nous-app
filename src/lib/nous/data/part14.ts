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
      "Cine a făcut deja un lucru mic spune ceva mai des da și la o cerere mai mare. În experimentul din 1966 diferența a fost foarte mare. În cele de după a fost mică, iar de multe ori a lipsit.",
    mechanism:
      "Autorii au presupus că omul începe să se vadă ca unul care ajută la lucruri de felul acesta și vrea să rămână așa. Explicația e disputată. Pare să conteze ca omul chiar să fi făcut lucrul mic, nu doar să fi spus da.",
    substrate:
      "S-a numărat câți oameni au spus da la a doua cerere. Nu s-a măsurat nici creierul, nici ce credeau oamenii despre ei înșiși.",
    evidence:
      "Journal of Personality and Social Psychology, 1966, 4:195–202. Experimentul 2, Palo Alto: întâi un semn mic, „Be a safe driver”, apoi un panou mare în curte, „Drive Carefully”. Au spus da la panou 76% dintre cei cu aceeași temă și aceeași sarcină (25 de oameni), 55,7% dintre toți cei cărora li se ceruse întâi un semn sau o semnătură (49 din 88) și 16,7% dintre cei întrebați doar de panou (24). Experimentul 1: 52,8% dintre femeile cărora li se ceruse întâi ceva mic, față de 22,2% întrebate direct, câte 36. S-a numărat acordul, nu panourile montate. Burger, Personality and Social Psychology Review, 1999, a adunat 50 de experimente în care omul chiar a făcut lucrul mic: 41,5% au acceptat cererea mare, față de 28,3% întrebați direct (8.356 de oameni, r = 0,14). Beaman și colegii, Personality and Social Psychology Bulletin, 1983, pe 120 de grupuri: aproape jumătate dintre studii nu au găsit nimic sau au găsit invers. Dillard și colegii, Human Communication Research, 1984: r = 0,17, și numai la cereri pentru o cauză bună. Gamian-Wilk și Doliński, Psychological Reports, 2019, au repetat experimentul original: în 2003 a mers în Ucraina, nu și în Polonia, iar în 2013 în niciuna. La ultimele trei am citit doar rezumatul.",
    signature: "Al doilea da pare o continuare, nu o decizie nouă.",
    recognize:
      "Întâi ți se cere ceva mic (un comentariu, un test, o înscriere gratuită), apoi ceva mare. Întreabă-te dacă ai fi spus da la cererea mare din prima.",
    design:
      "Un pas mic e cinstit când spui de la început și pasul mare, iar omul poate refuza liniștit. De exemplu: „Răspunde la trei întrebări, apoi îți arăt cremele potrivite și prețul lor.” Nu te baza pe el la vânzare: acolo efectul nu e dovedit.",
    refuse:
      "Nu ascunde o cerere mare în spatele uneia mici. Dacă vrei să vinzi, spune-o de la început: Legea 363/2007, articolul 7, consideră înșelător să ascunzi că vrei să vinzi.",
    limits:
      "De obicei diferența e mică, iar de multe ori lipsește. S-a văzut la cereri pentru o cauză bună, nu la vânzări. Experimentul original, repetat în 2003 și în 2013 în Polonia și în Ucraina, a ieșit o dată din patru. Pe Facebook, „scrie DA în comentarii” trece drept momeală, iar postarea ajunge la mai puțini oameni.",
    tags: ["freedman", "fraser", "petitie", "panou", "angajament", "compliant", "foot", "semn"],
    related: ["consistenta", "usa-in-fata", "minge-joasa", "disonanta"],
    protocols: [
      {
        cite: "Freedman & Fraser, JPSP, 1966, exp. 2",
        n: "88 de oameni întrebați de două ori, dintre care 25 cu aceeași temă și aceeași sarcină; 24 întrebați doar de panou",
        result:
          "76% au acceptat panoul mare după ce li se ceruse un semn mic pe aceeași temă, 55,7% dintre toți cei întrebați de două ori și 16,7% dintre cei întrebați o singură dată. E acordul, nu panoul montat. Studiile de după au găsit diferențe mult mai mici.",
        status: "mic",
      },
      {
        cite: "Freedman & Fraser, 1966, exp. 1",
        n: "câte 36 de femei în fiecare grup",
        result:
          "52,8% dintre cele cărora li se ceruse întâi ceva mic au acceptat cererea mare, față de 22,2% întrebate direct. Sunt numărate și cele care refuzaseră lucrul mic.",
        status: "mic",
      },
      {
        cite: "Burger, Personality and Social Psychology Review, 1999",
        n: "8.356 de oameni, din 50 de experimente în care lucrul mic chiar a fost făcut",
        result:
          "41,5% au acceptat cererea mare, față de 28,3% întrebați direct (r = 0,14). Când oamenii doar spuseseră da, fără să facă lucrul mic, diferența a fost prea mică pentru a fi sigură.",
        status: "mic",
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
      "Journal of Personality and Social Psychology, 1975, 31:206–215. Experimentul 1, 72 de oameni pe aleile universității, câte 24 pe condiție. Nimeni nu a acceptat cei doi ani de voluntariat. Apoi două ore la zoo: 50% după refuz, 25% când cererea mare fusese doar descrisă, 16,7% când zoo era singura cerere. O’Keefe și Hale, 1998: 88 de perechi de cereri, 7.780 de oameni, r mediu 0,097, interval 0,049–0,144. Refăcut la Köln de altă echipă, cu planul scris dinainte, pe 391 de oameni opriți pe aleile universității: 51,3% au acceptat drumul la zoo după ce refuzaseră cererea mare, 37,9% când era singura cerere și 29,6% după o altă cerere la fel de mică (Genschow și colegii, JPSP, 2021, citit în varianta autorilor). Al treilea experiment din 1975, cel repetat, dăduse 54,1%, 33,3% și 33,3%.",
    signature: "A doua cerere pare rezonabilă doar pentru că prima a fost imposibilă.",
    recognize:
      "Dacă prețul „redus” vine imediat după un nu, compară-l cu prețul spus de la început, nu cu absurdul.",
    design:
      "O concesie reală se spune ca atare, cu ambele cereri vizibile, și fără să depindă de rușinea refuzului.",
    refuse: "Nu urca intenționat prima cerere ca să faci a doua să pară un cadou.",
    limits:
      "50%, 25% și 16,7% sunt experimentul 1, oameni pe alee, nu o lege a oricărui preț. Pe 88 de perechi, efectul mediu e r = 0,097. Fără refuz, fără același solicitant, efectul nu e același. În experimentele de aici se cerea un favor pentru o cauză, nu o cumpărătură.",
    tags: ["cialdini", "concesie", "zoo", "refuz", "usa", "reciproc", "door", "face"],
    related: [
      "reciprocitate",
      "usa-in-usa",
      "scarcitate",
      "cifra-indrazneata",
      "jumatatea-drumului",
    ],
    protocols: [
      {
        cite: "O’Keefe & Hale, Annals of the International Communication Association, 1998",
        n: "88 de perechi de cereri, 7.780 de participanți",
        result:
          "Media ponderată cu efecte aleatoare a fost r = 0,097, interval de 95% între 0,049 și 0,144.",
        status: "ține",
      },
      {
        cite: "Cialdini, Vincent, Lewis, Catalan, Wheeler & Darby, JPSP, 1975, exp. 1",
        n: "72 de oameni, câte 24 pe condiție; nimeni nu a acceptat cererea de doi ani",
        result:
          "Zoo după refuz: 50%. Zoo după ce cererea mare fusese doar descrisă: 25%. Zoo singură: 16,7%.",
        status: "ține",
      },
      {
        cite: "Genschow et al., JPSP, 2021",
        n: "391 de oameni, la Köln, cu planul scris dinainte",
        result:
          "Zoo după refuz: 51,3%. Zoo singură: 37,9%. Zoo după o cerere la fel de mică: 29,6%. Aproape ca în 1975, pe alt continent.",
        status: "ține",
      },
    ],
  }),
  card({
    id: "minge-joasa",
    node: "pfc",
    title: "Mingea joasă",
    kicker: "Cialdini, Bassett, Cacioppo & Miller, 1978",
    summary:
      "Cine a spus da la o ofertă bună rămâne la ea mai des, chiar și după ce află costul adevărat, decât cine l-a știut de la început.",
    mechanism:
      "Probabil se adună mai multe lucruri: omul s-a legat de ce a hotărât, s-a legat de cel care i-a cerut și vrea să pară om de cuvânt. Costul nou e judecat după da, nu în locul lui.",
    substrate:
      "S-a numărat câți studenți au spus da și câți au venit la 7 dimineața, iar pe site, câți au cumpărat. Nu e o scanare a creierului.",
    evidence:
      "Cialdini, Bassett, Cacioppo și Miller, JPSP, 1978, experimentul 1: 63 de studenți. Au venit la 7 dimineața 53% (18 din 34) după mingea joasă și 24% (7 din 29) când ora fusese spusă de la început. Acordul verbal a fost 56% față de 31%. O sinteză a studiilor publicate spune că procedeul merge, mai ales când da-ul e spus în fața altora și costul în plus e mic (Burger și Caputo, Social Influence, 2015; am citit rezumatul). Pe teren, ceva asemănător: Blake și colegii, Marketing Science, 2021, câteva milioane de vizitatori ai unui site de bilete. Când taxa de circa 15% apărea abia la plată, au cumpărat cu 14,1% mai mulți oameni decât când o vedeau de la început.",
    signature: "„Am zis deja da” ține loc de recalcul.",
    recognize:
      "Dacă detaliul care doare vine după acord, oprește-te și judecă oferta întreagă ca și cum ai auzi-o prima dată.",
    design:
      "Spune costul, ora și taxa din prima propoziție. Un da pe o ofertă incompletă nu e un da cinstit.",
    refuse:
      "Nu ascunde costul până după da. Legea cere de la început prețul cu toate costurile obligatorii (Legea 363/2007, articolul 7). La vânzarea online, cumpărătorul nu datorează costurile în plus pe care nu i le-ai spus dinainte (OUG 34/2014, articolul 6).",
    limits:
      "Efectul s-a văzut la favoruri cerute unor studenți. Nu spune cât de des se întâmplă la un abonament sau la o mașină. Acolo contează și cât de greu e să ieși, care e alt lucru. Pe un site de bilete, taxa arătată abia la plată a crescut cumpărările, dar acolo omul nu spusese încă da: îi era mai greu să compare prețurile.",
    tags: ["lowball", "cialdini", "angajament", "ora", "dimineata"],
    related: ["usa-in-usa", "consistenta", "frictiune", "tipare-intunecate", "cost-ascuns"],
    protocols: [
      {
        cite: "Cialdini, Bassett, Cacioppo & Miller, JPSP, 1978",
        n: "63 de studenți; 34 în mingea joasă, 29 în control",
        result:
          "Au venit la 7 dimineața 53% (18 din 34) după ce ora a fost spusă abia după acord, și 24% (7 din 29) când ora era cunoscută de la început. Acordul verbal: 56% față de 31%.",
        status: "ține",
      },
      {
        cite: "Blake, Moshary, Sweeney & Tadelis, Marketing Science, 2021",
        n: "câteva milioane de vizitatori, împărțiți la întâmplare în două, 10 zile din august 2015",
        result:
          "Site de bilete din Statele Unite. Dintre cei care au văzut taxa abia la plată au cumpărat cu 14,1% mai mulți, iar grupul a cheltuit cu aproape 21% mai mult decât cel care a văzut-o de la început. La pasul de plată au renunțat mai mulți. Nu e același lucru cu un da dat înainte de cost.",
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
      "Frica mută puțin părerea, intenția și purtarea omului în direcția mesajului. În marea sinteză din 2015 nu s-a găsit o situație în care să se întoarcă pe dos. Efectul crește când mesajul spune și un gest care chiar ajută. Fără el, frica schimbă puțin, și nici asta sigur. Nu e o scuză să inventezi un pericol.",
    mechanism:
      "Mesajul ridică amenințarea. Dacă lângă ea stă o cale pe care omul crede că o poate urma, acțiunea are unde să se ducă. Dacă nu stă, oamenii evită uneori mesajul, dar meta-analiza nu a găsit inversarea temută: când mesajul nu spune ce ajută, efectul mediu e mai mic, nu negativ. Pe fapte, nu doar pe intenții, întrebarea rămâne deschisă.",
    substrate:
      "Nu e o scanare a creierului. S-au măsurat păreri, intenții și fapte, unele numărate, altele povestite de oameni.",
    evidence:
      "Psychological Bulletin, 2015. 127 de lucrări, 248 de eșantioane, N=27.372. d mediu 0,29, interval 0,22–0,35. Rezultatele diferă mult de la un studiu la altul, I²=85. Când mesajul spunea că gestul ajută sau că omul îl poate face, intervalul stă la 0,31–0,55. Când nu spunea, la 0,13–0,29. Doar pe fapte, fără o astfel de frază: d = 0,14, interval −0,05 la 0,33, deci poate fi și zero. Ipoteza că frica fără soluție se întoarce împotriva mesajului nu s-a confirmat. 202 din 245 de eșantioane sunt mesaje despre sănătate. Bigsby și Albarracín, Journal of Communication, 2022, 19.736 de oameni: d = 0,35 când mesajul spunea că gestul funcționează, d = 0,18 când nu spunea; să-i spui omului și că e în stare să-l facă nu a mai adăugat nimic. Peters, Ruiter și Kok, Health Psychology Review, 2013, pe șase studii despre ce au făcut oamenii, mai ales după spusele lor: pericolul a ajutat doar când soluția era puternică, d = 0,31; cu soluție slabă, d = −0,31, p = 0,061, adică nesigur.",
    signature: "Pericolul e mare, calea lipsește, iar cererea e să crezi, nu să faci un gest.",
    recognize:
      "Dacă nu poți spune ce faci mâine, concret, mesajul ți-a luat pulsul și nu ți-a dat o unealtă.",
    design:
      "O avertizare cinstită spune pericolul real, cui i se aplică, ce se poate face și cât de bine merge acel gest. Lasă-i omului loc să verifice. Dacă nu ai un gest care ajută, lasă frica deoparte.",
    refuse:
      "Nu fabric un pericol și nu îți scriu un apel care să sperie ca să cumpere sau să voteze. E interzis să umfli pericolul pentru siguranța omului sau a familiei lui, ca să cumpere (Legea 363/2007, anexa 1, practici înșelătoare, punctul 12). La alimente și suplimente nu ai voie nici să sugerezi că sănătatea suferă fără produs (Regulamentul 1924/2006, articolul 12).",
    limits:
      "Efectul mediu e mic, iar rezultatele diferă mult între ele: o campanie anume poate eșua. Cele mai multe studii sunt mesaje despre sănătate, nu reclame. Fără o ieșire, nu e sigur că frica schimbă ce face omul. Meta-analiza nu spune că frica e nevinovată. Cine vorbește și cât e crezut nu s-a măsurat aici. Google respinge reclamele care sperie cu boala, moartea sau falimentul ca să grăbească omul.",
    tags: ["frica", "apel", "tannenbaum", "eficacitate", "witte", "amenintare"],
    related: ["deturnare-amigdala", "salienta", "scarcitate", "protocol-backfire"],
    protocols: [
      {
        cite: "Tannenbaum et al., Psychological Bulletin, 2015",
        n: "127 de lucrări, 248 de eșantioane, N=27.372",
        result:
          "d=0,29 [0,22–0,35]. Când mesajul spunea că gestul ajută sau că omul îl poate face: 0,31–0,55. Când nu spunea: 0,13–0,29. Nu s-a găsit o situație în care frica să se întoarcă împotriva mesajului. I²=85.",
        status: "ține",
      },
      {
        cite: "Bigsby & Albarracín, Journal of Communication, 2022",
        n: "158 de comparații, 19.736 de oameni",
        result:
          "Pe intenții și fapte, d = 0,31 în medie. Când mesajul spunea că gestul ajută: d = 0,35. Când nu spunea: d = 0,18. Să-i spui omului și că e în stare să-l facă nu a mai adăugat nimic; singură, fraza asta a fost testată prea rar. 80% din mesaje erau despre sănătate.",
        status: "ține",
      },
      {
        cite: "Peters, Ruiter & Kok, Health Psychology Review, 2013",
        n: "6 studii, 459 de oameni adunați din tabelul lor; în 4 studii, oamenii au spus singuri ce au făcut",
        result:
          "Pericolul a mișcat faptele doar când soluția era puternică, d = 0,31, p = 0,036. Cu soluție slabă, semnul a fost invers, dar nesigur, d = −0,31, p = 0,061. Autorii cer ca frica să fie folosită doar după o probă care arată că oamenii chiar cred că pot face gestul și că el ajută.",
        status: "contestat",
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
      "Machiavelismul, narcisismul și psihopatia se suprapun mult, iar cercetătorii nu sunt de acord dacă machiavelismul și psihopatia sunt cu adevărat două lucruri. Farmecul, minciuna și folosirea celuilalt pot sta în același om fără o boală pe care s-o citești dintr-o conversație.",
    mechanism:
      "Pe hârtie, machiavelismul este strategia: cinism, manipulare ca unealtă. Narcisismul este grandiozitatea și nevoia de admirare. Psihopatia, în forma ei din viața obișnuită, este impulsul și răceala. Merg împreună poate pentru că toate trei îl tratează pe celălalt ca mijloc. În chestionarele scurte, prima și ultima se despart greu.",
    substrate:
      "Nu e un centru al răului. Sunt trăsături de personalitate măsurate prin chestionar la oameni care nu sunt în închisoare. PCL-R-ul lui Hare e alt instrument, clinic, nu acest articol.",
    evidence:
      "Paulhus și Williams, Journal of Research in Personality, 2002: 245 de studenți, 65% femei. Cea mai mare legătură dintre cele trei a fost 0,50, între psihopatie și narcisism (1 ar însemna că merg perfect împreună). Autorii le-au tratat ca suprapuse și distincte. O sinteză din 2012, cu 43.907 oameni, le găsește și ea destul de diferite ca să stea separat (am citit rezumatul). Alt grup a verificat din nou, în 2024: în chestionarele scurte, machiavelismul și psihopatia se amestecă. O sinteză din 2017, citată de ei, pune legătura dintre cele două la 0,58, față de 0,38 și 0,34 la celelalte perechi.",
    signature: "Laudă, grabă, apoi un folos pe care doar tu îl plătești. Fără jenă după.",
    recognize:
      "Uită-te la trei momente, nu la prima impresie: ce face când nu e privit, ce rămâne la tine după ajutor, dacă povestea se schimbă când apar faptele.",
    design: "Contracte, martori, timp. Farmecul nu înlocuiește un termen scris.",
    refuse: "Nu îți scriu cum să folosești triada. Nu diagnostichez pe nimeni dintr-un mesaj.",
    limits:
      "Chestionar pe populație obișnuită, nu un diagnostic. Nu e lămurit dacă machiavelismul și psihopatia sunt două trăsături sau una. Un om fermecător nu e psihopat. Un psihopat clinic nu se citește din șapte mesaje. Hare rămâne instrumentul de teren, cu limitele lui.",
    tags: ["paulhus", "machiavel", "narcis", "psihopat", "triada", "dark"],
    related: ["hare", "consistenta", "simpatie"],
    protocols: [
      {
        cite: "Paulhus & Williams, J. Research in Personality, 2002",
        n: "245 de studenți, 65% femei",
        result:
          "Cea mai mare corelație a fost 0,50, între psihopatie și narcisism. Chiar corectată de fidelitate, a rămas 0,61. Cele trei se suprapun și nu sunt același scor.",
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
      "Când își dau seama că cineva încearcă să-i convingă, oamenii cred de obicei mai puțin mesajul. Știu din viață câte ceva despre cum se face asta și folosesc ce știu.",
    mechanism:
      "Modelul spune că omul ține minte trucurile, motivele celui care vorbește și cum poate răspunde. Când vede încercarea, nu mai judecă mesajul, ci trucul. Uneori se împotrivește. Uneori doar are mai puțină încredere.",
    substrate:
      "S-a întrebat dacă oamenii recunosc reclama, cât o cred și ce părere au despre marcă. Nu e o scanare a creierului. Priceperea asta se învață, iar copiii au mai puțină.",
    evidence:
      "Journal of Consumer Research, 1994. Friestad și Wright au dat cadrul, nu un procent de imunitate. Cât pierde o tehnică atunci când e la vedere s-a măsurat cel mai bine la eticheta de reclamă. La conținut plătit de orice fel, oamenii recunosc mai des reclama, o cred mai puțin și au o părere puțin mai slabă despre marcă (Eisend și colegii, 2020). Doar la influenceri, două sinteze din 2025 nu găsesc o scădere a părerii sau a intenției de cumpărare (Pan și colegii; Liu și Zhao). Despre cumpărături adevărate nu au destule date.",
    signature:
      "În clipa în care vezi tehnica, argumentul pare mai slab, chiar dacă faptele au rămas.",
    recognize:
      "Întreabă: ce tactică e aici, cine câștigă dacă spun da, și ce aș fi răspuns înainte să o văd.",
    design:
      "Spune pe față că vrei să convingi. Un mesaj care rezistă și așa are și fapte. La o postare plătită scrie „reclamă” la vedere, de la început.",
    refuse:
      "Nu îți arăt cum să ascunzi tehnica ca să nu fie recunoscută. Reclama plătită și nemarcată e interzisă (Legea 363/2007, anexa 1, practici înșelătoare, punctul 11).",
    limits:
      "Cadrul nu e un vaccin. Oamenii pot vedea tactica și tot să spună da, din datorie, frică sau identitate. A ști nu e a putea ieși. Cifrele sunt pe eticheta de reclamă, nu pe orice tehnică, și spun cât de mult cred oamenii reclama, nu câți o văd.",
    tags: ["friestad", "wright", "tactic", "recunoastere", "agent", "tinta"],
    related: [
      "reactanta",
      "inoculare",
      "ruta-periferica",
      "mentiunea-sponsorizat",
      "personalizare-vizibila",
      "eticheta-ai",
    ],
    protocols: [
      {
        cite: "Friestad & Wright, J. Consumer Research, 1994",
        n: "cadru teoretic, nu un singur N",
        result:
          "Omul își face o idee despre trucuri și despre motivele celui care vorbește. Când vede încercarea, judecă trucul, nu mesajul. Nu e un experiment și nu dă un procent.",
        status: "ține",
      },
      {
        cite: "Eisend, van Reijmersdal, Boerman & Tarrahi, Journal of Advertising, 2020",
        n: "61 de lucrări; părerea despre marcă, măsurată pe 5.550 de oameni",
        result:
          "Eticheta de conținut plătit a crescut recunoașterea reclamei, r = 0,255, și a scăzut puțin credibilitatea, r = −0,132, și părerea despre marcă, r = −0,108. Intenția de cumpărare nu s-a schimbat sigur. Rezultatele diferă mult de la un studiu la altul.",
        status: "mic",
      },
      {
        cite: "Liu & Zhao, Marketing Letters, 2025",
        n: "37 de studii, 12.721 de oameni",
        result:
          "Doar influenceri. Cu etichetă, oamenii au recunoscut mai ușor reclama, d = 0,394, și au avut mai puțină încredere în influencer, d = −0,137. Părerea despre marcă, d = 0,014, și intenția de cumpărare, d = −0,035, nu s-au schimbat sigur.",
        status: "mic",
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
      "Când oameni care gândesc la fel discută liber, fără reguli și fără cealaltă parte în cameră, grupul alunecă des mai departe în direcția în care înclina deja. Cu reguli și păreri diferite, alunecarea poate să dispară.",
    mechanism:
      "Când grupul alunecă, îl împing două motoare. Argumentele noi vin mai ales din partea deja populară, așa că balanța se înclină. Comparația cu ceilalți împinge pe fiecare să fie puțin mai „al nostru” decât media pe care o ghicește. Riscul nu e nebunia. E amplificarea unei înclinații.",
    substrate:
      "Nu e o mulțime care își pierde sinele. Este o cameră în care argumentele și statutul au aceeași direcție. Deindividualizarea e alt dosar.",
    evidence:
      "Moscovici și Zavalloni, JPSP, 1969: 140 de liceeni din Paris, 18–19 ani, grupuri de 4. Consensul a fost mai extrem decât media individuală de dinainte, pe de Gaulle, pe americani și pe judecăți. Notele private de după au rămas lângă consens. În 2007, în 10 grupuri de oameni cu vederi asemănătoare, 26 din 30 de discuții au dus grupul mai departe. Dar pe 80 de studii, adunate în 2023, rezultatele se împart: în 29 discuția a mărit polarizarea, în 31 a micșorat-o. Iar în 21 de sondaje cu discuții în grup, în 2022, doar 45,4% din cazuri s-au dus spre extremă.",
    signature: "Ieșiți mai siguri decât ați intrat, și nimeni nu a adus un fapt nou din afară.",
    recognize:
      "Dacă după discuție toți sunt mai siguri decât înainte și nimeni nu a plecat cu o îndoială, grupul probabil a alunecat, nu a cântărit.",
    design:
      "Pune în cameră, înainte de rundă, argumentul cel mai bun al celeilalte părți, spus de cineva din grup. Adaugă câteva reguli și un om care conduce discuția: așa părerile se apropie mai des.",
    refuse: "Nu compun o cameră care să împingă un grup mai departe într-o tabără.",
    limits:
      "Nu orice discuție polarizează: cu reguli, moderator și informații din ambele părți, părerile se apropie mai des. Un grup fără înclinație inițială nu are unde să alunece. Efectul nu este radicalizarea automată a internetului. Acolo se adaugă selecția publicului.",
    tags: ["polarizare", "moscovici", "zavalloni", "grup", "discutie", "isenberg"],
    related: ["identitate-sociala", "gandire-grup", "camera-ecou"],
    protocols: [
      {
        cite: "Moscovici & Zavalloni, JPSP, 1969",
        n: "140 de liceeni, grupuri de câte 4",
        result:
          "După discuția până la consens, consensul a stat mai departe de punctul neutru decât media de dinainte. Notele private de după au urmat consensul. 10 grupuri pe de Gaulle, 5 pe americani, 20 pe judecăți.",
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
      "Davison, Public Opinion Quarterly, 1983: primul sondaj, 33 de studenți la master, la un curs de comunicare. Influența estimată asupra newyorkezilor a avut media 3,4, asupra lor 2,26, pe o scală de la 0 la 7. 48% au văzut un efect mai mare asupra altora, 6% asupra lor. Autorul le-a numit încercări mici, informale.",
    signature: "„Pe mine nu mă prinde, dar lumea o să cadă.”",
    recognize:
      "Dacă sfatul tău pentru alții e mai dur decât regula pe care ți-o impui ție, ești în a treia persoană.",
    design:
      "Măsoară efectul pe tine și pe un grup numit, cu aceeași întrebare. Nu legifera din estimarea despre „oameni”.",
    refuse:
      "Nu folosesc frica ta că alții sunt manipulați ca să-ți vând o protecție de care tu nu ai nevoie.",
    limits:
      "Uneori ceilalți chiar sunt mai mișcați. Efectul este părtinirea sistematică, nu dovada că tu ești imun. Imunitatea simțită e parte din părtinire.",
    tags: ["davison", "a treia", "cenzura", "ceilalti", "mesaj"],
    related: ["ruta-periferica", "cunoastere-persuasiunii", "ignoranta-pluralista"],
    protocols: [
      {
        cite: "Davison, Public Opinion Quarterly, 1983",
        n: "33 de studenți la master în primul sondaj; 25 de studenți la master în al doilea; 25 de adulți în al treilea; al patrulea grup fără N scris",
        result:
          "Media pentru efectul asupra altora a fost 3,4, pentru efectul asupra lor 2,26. 48% au văzut mai mult efect asupra altora, 6% asupra lor. Eșantioanele sunt mici și informale.",
        status: "mic",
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
      "Îți vezi alegerea ca pe una normală. Crezi că mai mulți ar face ca tine decât o fac de fapt. În studiul din 1977, cei care alegeau invers păreau și mai ciudați.",
    mechanism:
      "Disponibilitatea: îți vin în minte oamenii ca tine. Atribuirea: dacă eu am ales asta, trebuie să fie obiectul, nu caracterul meu, deci și alții o vor alege. De aici poate veni și impresia din studiul din 1977, că cine alege altfel e mai ciudat.",
    substrate:
      "Nu e narcisism. Este o eroare de eșantion și de atribuire, replicată pe alegeri mărunte. La identitate se îngroașă, nu se naște.",
    evidence:
      "Ross, Greene și House, 1977. În studiul 4, cu panoul purtat pe campus, cei care au acceptat au estimat că 62,2% ar accepta; cei care au refuzat au estimat 33,0%. În studiul 1 au fost 320 de studenți, pe povești ipotetice. Alte echipe au încercat din nou două dintre povești, în 2018, pe peste 7.000 de oameni la fiecare. La cea cu supermarketul, cine a ales prima variantă credea că 69,19% ar face la fel, iar ceilalți credeau că doar 43,35% ar alege-o. Efectele au fost mari la amândouă (d = 1,18 și d = 0,95).",
    signature: "„Toți oamenii normali ar face la fel.” Spus înainte de a întreba pe cineva.",
    recognize:
      "Numără. Dacă nu poți numi trei oameni apropiați care ar refuza, consensul tău e din cap, nu din cameră.",
    design:
      "Arată distribuția reală, inclusiv refuzul. Nu lăsa estimarea vorbitorului să țină loc de numărătoare.",
    refuse: "Nu îți fabric o majoritate din felul în care tu ai alege.",
    limits:
      "Uneori chiar ești în majoritate. Eroarea este încrederea fără numărătoare, nu faptul că oamenii seamănă. La decizii rare, estimarea e și mai departe de realitate. Efectul e despre oamenii din grupul tău; pe cei din afara lui îi crezi mai degrabă opusul tău.",
    tags: ["ross", "consens", "majoritate", "estimare", "fals"],
    related: ["norme-dovada", "ignoranta-pluralista", "disponibilitate", "lauda-masinii"],
    protocols: [
      {
        cite: "Ross, Greene & House, JESP, 1977",
        n: "studiul 4: 48 au purtat panoul, 32 au refuzat; studiul 1: 320",
        result:
          "Cine a purtat panoul a estimat că 62,2% ar face la fel. Cine a refuzat a estimat că doar 33,0% ar purta panoul. Ambele grupuri și-au văzut alegerea ca majoritară.",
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
      "Crezi că înțelegi cum merge un lucru până când trebuie să-l explici. Atunci scorul coboară puțin. Poate că îți era doar cunoscut, nu înțeles.",
    mechanism:
      "Familiaritatea cu piesele, adică un nume, o poză, un verb, se poate simți ca o înțelegere a mecanismului. Când încerci să explici, vezi golurile și îți cobori nota. Asta nu explică tot: nota scade și pentru lucruri pe care omul nu a încercat să le explice.",
    substrate:
      "Nu e Dunning-Kruger, care compară performanța cu estimarea pe un test. Aici obiectul este un sistem: closetul, politica, creierul. Nivelul de detaliu pe care îl ai e mai mic decât nivelul pe care îl simți.",
    evidence:
      "Rozenblit și Keil, Cognitive Science, 2002. Studiul 1: 16 absolvenți. Studiul 2: 33 de studenți. După ce au încercat să explice mecanismul, scorul de înțelegere a coborât. Articolul arată căderea în figură, nu o pun eu în puncte. Alt grup a încercat din nou, în 2023, în trei experimente cu 240, 327 și 264 de oameni. Nota a scăzut de fiecare dată, dar puțin: în primul, de la 3,99 la 3,60 pe o scală de la 1 la 7. A scăzut și la cei care doar au copiat un text, de la 3,56 la 3,37.",
    signature: "„E simplu” spus înainte de a putea înșira trei cauze.",
    recognize:
      "Cere-ți explicația cu voce tare, fără notițe. Unde te oprești, acolo se termina modelul.",
    design:
      "Învață mecanismul până la pasul la care se rupe, nu până la numele fenomenului. Că îi știi numele nu înseamnă că știi cum merge.",
    refuse: "Nu folosesc încrederea ta că „ai înțeles” ca să trec un mecanism neverificat.",
    limits:
      "Scăderea e mică, iar o parte din ea apare și fără nicio explicație. Iluzia e despre explicație, nu despre inteligență. Experții adevărați tot supraestimează pe marginea domeniului lor. Un om care chiar poate explica nu cade în același loc.",
    tags: ["rozenblit", "keil", "explicatie", "fluenta", "inteles", "simplu"],
    related: ["protocol-dunning", "sisteme-duale", "adevar-iluzoriu"],
    protocols: [
      {
        cite: "Rozenblit & Keil, Cognitive Science, 2002",
        n: "16 absolvenți în studiul 1; 33 de studenți în studiul 2",
        result:
          "După explicația scrisă, scorul de înțelegere a coborât în ambele studii. Diferența de puncte stă în figură. Nu o citesc eu din grafic.",
        status: "ține",
      },
    ],
  }),
];
