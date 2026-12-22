import type { Entry } from "@/lib/nous/types";

export const part4: Entry[] = [
  {
    id: "arhitectura-alegerii",
    domain: "strategie",
    node: "pfc",
    title: "Arhitectura alegerii",
    kicker: "Thaler și Sunstein · nudges",
    summary:
      "Nu există o prezentare neutră. Ordinea, implicitul și efortul schimbă ce aleg oamenii fără să le interzică nimic. Cine proiectează formularul proiectează, parțial, rezultatul.",
    mechanism:
      "Implicitul câștigă pentru că schimbarea cere efort, pentru că pare o recomandare și pentru că e citit ca normă. Un nudge curat nu interzice și nu minte. Face drumul ușor să fie drumul pe care omul, la rece, spune că îl vrea.",
    substrate:
      "Ocolește momentul în care prefrontalul ar fi trebuit să muncească. Funcționează mai bine pe decizii rare și confuze decât pe pasiunile identitare.",
    evidence:
      "Johnson și Goldstein, Science, 2003: 161 de respondenți. Opt-in 42%, opt-out 82%, neutru 79%. Între țări, explicitul și prezumatul nu se suprapun, aproape 60 de puncte, de la Danemarca 4,25% la Austria 99,98%. Țările nu sunt un experiment. Meta-analizele de nudge găsesc efecte reale, adesea mici.",
    signature: "Oamenii spun că au ales, iar alegerea coincide cu căsuța deja bifată.",
    recognize: "Caută ce se întâmplă dacă nu faci nimic. Acolo stă arhitectura, nu în slogan.",
    design: "Pune implicit opțiunea pe care majoritatea o vrea când i se explică încet, dar numai unde nu costă și nu cere un acord: ordinea din listă, mărimea recomandată. Lasă ieșirea ușoară și spune că există un implicit. Un nudge care moare dacă e mărturisit era o manipulare.",
    refuse: "Nu ascunde costuri în implicit și nu îngreuna ieșirea. Dark patterns nu sunt nudges. Sunt capcane. O căsuță bifată dinainte nu ține loc de acord, nici la o plată în plus (OUG 34/2014, articolul 22), nici la datele omului (GDPR).",
    limits: "Un implicit nu face o opțiune proastă să fie bună. O face doar mai frecventă.",
    tags: ["nudge", "thaler", "implicit", "arhitectura", "alegere", "sunstein", "johnson", "goldstein"],
    related: ["frictiune", "incadrare", "control-executiv"],
  },
  {
    id: "angajament-prealabil",
    domain: "strategie",
    node: "pfc",
    title: "Angajamentul prealabil",
    kicker: "Ulise și catargul",
    summary:
      "La rece știi ce vei vrea la cald și că nu vei putea. Angajamentul mută decizia în momentul rece și închide calea celui care vei fi, de comun acord cu el.",
    mechanism:
      "Recompensa apropiată e supra-ponderată, discounting hiperbolic. În loc să speri că viitorul tău eu va fi înțelept, îi schimbi acum costurile: un termen, o sumă pusă în joc, o opțiune închisă.",
    substrate:
      "Planul e prefrontal. Tentația e striată. Un angajament bun nu cere striatului să fie virtuos. Îi ia indiciul din mână înainte.",
    evidence:
      "Thaler și Benartzi, 2004, prima firmă: 315 eligibili. 162 din 207 cărora li s-a oferit planul au intrat. Rata a urcat de la 3,5% la 13,6% în patru măriri. 80% au rămas. Nu e un experiment randomizat.",
    signature: "Mulțumești azi pentru o constrângere pe care mâine o vei detesta o oră.",
    recognize: "Dacă planul depinde de voi fi puternic vineri seara, e o speranță despre un străin.",
    design: "Angajamentul să fie ales de om, cu cost pe măsura scopului lui și cu o ieșire pentru urgențe reale.",
    refuse: "Nu lega pe cineva de un angajament neînțeles la rece și nu folosi rușinea ca frânghie. Ulise a cerut singur să fie legat.",
    limits: "Angajamentele prea dure sunt tăiate. O frânghie ocolită nu a fost un angajament.",
    tags: ["angajament", "precommitment", "ulise", "amanare", "benartzi"],
    related: ["intentii-implementare", "obicei", "aversiune-pierdere"],
  },
  {
    id: "frictiune",
    domain: "strategie",
    node: "str",
    title: "Fricțiunea",
    kicker: "Secundele dintre impuls și act",
    summary:
      "Comportamentul urmărește efortul mai fidel decât discursul. Doi pași în plus la un impuls rău și doi pași în minus la un act bun bat o campanie de convingere.",
    mechanism:
      "Wanting-ul are o fereastră scurtă. Dacă indiciul nu duce direct la act, vârful se stinge înainte să recruteze controlul. Orice pas inutil într-un bine dorit dă ocazia amânării. Fricțiunea selectează. Nu convinge.",
    substrate:
      "Striatul execută calea cu rezistența cea mai mică. Fricțiunea sculptează lumea astfel încât calea ușoară și calea dorită la rece să coincidă.",
    evidence:
      "Distanța până la mâncare, un sertar în plus, dezabonarea într-un pas sau în cinci. Efectele de efort apar des, tocmai pentru că nu cer o personalitate nouă. Când cardul se schimbă și plata trebuie confirmată din nou, renunțările la abonamente cresc brusc (Einav, Klopack și Mahoney, American Economic Review, 2025). La 977 de clienți trecuți la cumpărarea dintr-o apăsare, cheltuiala a crescut în medie cu 28,5% (Unal și Park, Management Science, 2023; am citit rezumatul și comunicatul universității). O cerere de cont la intrare a gonit pe loc 12,75% dintre vizitatorii unui magazin online, dar au cumpărat la fel de mulți (Huang și colegii, Information Systems Research, 2021). Oamenii își știu uitarea: la un ziar european, oferta care se reînnoia singură a adus cu 24% mai puține abonări decât cea care se oprea singură (Miller, Sahni și Strulov-Shlain, 2023; am citit rezumatul).",
    signature: "Aceiași oameni, aceleași valori, comportamente diferite în două camere care diferă doar prin numărul de pași.",
    recognize: "Numără pașii. Dacă răul e la un gest și binele la doisprezece, valorile declarate vor pierde.",
    design: "Scoate pași din binele dorit la rece. Pune pași în impulsul regretat. Spune ce ai făcut. La abonament, lasă proba să se oprească singură sau anunță plata dinainte.",
    refuse: "Nu adăuga fricțiune pe renunțare, pe consimțământ sau pe ajutor ca să crești o metrică. La retragerea online, legea cere doi pași, declarația și „confirmați retragerea” (OUG 34/2014, articolul 11¹); orice pas peste ei e piedică.",
    limits: "Fricțiunea nu creează un scop unde nu există. Pentru restul îți trebuie preț, grijă sau dreptate, nu un sertar. Nu orice pas în plus pierde cumpărători: unii dintre cei care pleacă la el nu ar fi cumpărat oricum.",
    tags: ["frictiune", "efort", "design", "impuls"],
    related: ["obicei", "wanting-liking", "arhitectura-alegerii"],
  },
  {
    id: "norme-dovada",
    domain: "strategie",
    node: "str",
    title: "Norme și dovadă socială",
    kicker: "Cialdini · ce se face, nu ce ar trebui",
    summary:
      "Oamenii se uită lateral ca să afle ce e adevărat și ce e acceptat. Norma descriptivă, ce se face, poate învinge norma injonctivă, ce e bine, dacă le pui una contra alteia.",
    mechanism:
      "Mesajul mulți oameni fac răul crește răul. Dezaprobarea în momentul faptei îl scade. Normele locale, despre oameni ca mine, par să cântărească mai mult decât statisticile de departe, dar asta nu s-a repetat curat.",
    substrate:
      "În incertitudine, comportamentul celor similari e un semnal ieftin. E conformitate informațională, nu un defect de caracter. Sub identitate amenințată, norma grupului propriu bate expertul.",
    evidence:
      "Într-un lanț de restaurante din Beijing, lista adevărată a celor mai cerute cinci feluri le-a crescut comenzile cu 13–20% (Cai, Chen și Fang, American Economic Review, 2009; am citit rezumatul și fișa datelor). Goldstein, Cialdini și Griskevicius, 2008: norma descriptivă a dus reutilizarea prosopului la 44,1%, față de 35,1% la apelul de mediu, pe 433 de ocazii, dar repetările din alte hoteluri nu au ieșit clar. Cialdini și colegii, Social Influence, 2006: 2.655 de vizitatori în Petrified Forest. Din bucățile marcate, furtul a fost 7,92% la mesajul „mulți au luat lemn” și 1,67% la „te rog, nu lua”. Testul e pe 1.140 de bucăți. Injonctivul pozitiv e tipărit 5,33% într-un loc și 5,53% în altul. Descriptivul pozitiv: 5,00%. Diferența 7,92 față de 5,00 nu a fost semnificativă, p = 0,166. Efectul se poate inversa dacă arăți că nedoritul e popular. Popularitatea falsă strică: când un clasament de melodii a fost răsturnat pe ascuns, s-au descărcat 2.197 și 2.160, față de 2.898 cu clasamentul adevărat (Salganik și Watts, Social Psychology Quarterly, 2008).",
    signature: "Comportamentul se schimbă fără discurs, imediat ce omul află ce fac vecinii lui reali.",
    recognize: "Dacă un mesaj spune că un rău e epidemic, verifică dacă nu tocmai l-a făcut normal.",
    design: "Spune norma descriptivă doar când binele e deja majoritar sau în creștere. Altfel arată dezaprobarea și pe cei care deja fac binele. În reclame, spune cifra adevărată, nu „numărul 1”: TikTok nu acceptă termeni absoluți.",
    refuse: "Nu inventa o majoritate. O dovadă socială falsă e o cascadă pornită cu bună știință. La recenzii, arată-le pe toate, nu doar pe cele bune, și spune cum le verifici: o cere Legea 363/2007, articolul 7.",
    limits: "Normele nu mișcă pe cineva a cărui identitate e construită împotriva grupului pe care i-l arăți. La lucruri deja știute, mulțimea pare să cântărească mai puțin: la filme cunoscute, un loc umflat în clasament s-a corectat repede (Godinho de Matos și colegii, 2016).",
    tags: ["norma", "cialdini", "dovada sociala", "descriptiv"],
    related: ["conformitate", "ignoranta-pluralista", "contagiune-complexa"],
  },
  {
    id: "autoritate",
    domain: "strategie",
    node: "pfc",
    title: "Euristica autorității",
    kicker: "Uniforma nu e un argument",
    summary:
      "Titlul, halatul și siguranța în voce scurtează verificarea. Euristica e adesea bună: nu poți reface singur toată medicina. Devine periculoasă când semnele sunt separate de competența pe tema respectivă.",
    mechanism:
      "Oamenii urmează un titlu și pe teme adiacente, unde expertul nu mai e expert. Semnele sunt procesate înaintea argumentului. Deferența scade conflictul: cineva competent a decis deja. Gândirea revine când autoritățile se contrazic sau când una spune verifică-mă.",
    substrate:
      "Un titlu concordant nu generează eroare de predicție, deci prefrontalul nu e chemat pe conținut. Disconfortul apare când titlul cere ceva contra a ce vezi, și tot poate pierde dacă nu există un model de refuz.",
    evidence:
      "Variantele Milgram pe uniformă și instituție. Același sfat medical e urmat diferit după semne, inclusiv după unele irelevante. Faima nu e autoritate: Knoll și Matthes, Journal of the Academy of Marketing Science, 2017, pe 46 de studii și 10.357 de oameni, nu găsesc un efect mediu al vedetelor, d = 0,04, interval de la −0,09 la 0,17. La părerea despre produs, un sigiliu de calitate sau un premiu a ieșit mai bine decât vedeta, d = −0,44, interval de la −0,81 la −0,07.",
    signature: "A zis un profesor. Capăt de investigație. Nicio întrebare dacă vorbește în meseria lui.",
    recognize: "Separă trei lucruri: știe domeniul ăsta, are interes, pot verifica propoziția fără el.",
    design: "Dacă ești expert, arată propoziția verificabilă și limita. Autoritatea care își arată marginea produce mai puțină obediență oarbă. În reclame, faima nu ține loc de pricepere; ajută mai mult când omul se potrivește cu produsul.",
    refuse: "Nu împrumuta un titlu ca să închizi o întrebare care nu ține de titlu. Nu construi decor în loc de argument. În reclamele la alimente și suplimente, recomandarea unui singur doctor e interzisă, chiar și adevărată (Regulamentul 1924/2006, articolul 12).",
    limits: "Respingerea automată a oricărei autorități e o euristică la fel de oarbă. Milgram a măsurat ascultarea în laborator, nu cât convinge un halat alb într-o reclamă.",
    tags: ["autoritate", "expert", "milgram", "cialdini", "deferenta"],
    related: ["obedienta", "inoculare", "gandire-grup"],
  },
  {
    id: "scarcitate",
    domain: "strategie",
    node: "amy",
    title: "Scarcitatea",
    kicker: "Ce se închide pare mai de preț",
    summary:
      "Oportunitățile par mai valoroase când devin mai greu de atins. Pierderea unei libertăți aprinde reactanță: vrem exact ce ni se ia, uneori doar pentru că ni se ia.",
    mechanism:
      "Raritatea semnalează, în lumea naturală, calitate sau risc de ratare. Combinată cu aversiunea la pierdere, mută evaluarea de pe obiect pe dispariția lui. Timpul limitat și stocul limitat cad, probabil, pe aceeași alarmă. Fereastra scurtă împiedică comparația cu rata de bază.",
    substrate:
      "Alarma de rată e saliență: amigdală, insulă, wanting striat. Sub presiune de timp se adaugă ancora și dovada socială.",
    evidence:
      "Worchel, Lee și Adewole, 1975: 146 de studente, 12 scoase, 134 analizate. Pe scala unde 1 e plăcerea maximă, la participare mare, prăjiturile rare din cerere au avut media 2,25, cele din accident 3,27, cele neschimbate 4,08. La participare mică: 3,00, 3,75 și 4,40. Interdicțiile și cronometrul sunt alte dosare. Barton, Zlatevska și Oppewal, Journal of Retailing, 2022, 131 de studii: raritatea crește intenția de cumpărare, efect 0,31, interval 0,25–0,37. Din 416 rezultate, doar 24 măsoară ce au făcut oamenii cu adevărat. Calvo, Cui și Wagner, Manufacturing & Service Operations Management, 2023 (am citit rezumatul): într-un magazin online, stocul adevărat, arătat la ultimele cinci bucăți, a crescut vânzările pe oră cu 13,6% și rata de retur cu 17,0%. Bertrand și colegii, Quarterly Journal of Economics, 2010, 53.194 de oferte de credit trimise prin poștă: cu cât termenul a fost mai lung, cu atât au răspuns mai mulți, poate și pentru că unii deschid plicul târziu.",
    signature: "Grabă în corp înainte de calcul. După cumpărare, obiectul redevine banal.",
    recognize: "Dacă urgența a apărut odată cu cronometrul, întreabă dacă peste o săptămână lucrul mai există.",
    design: "Termenele reale se spun o dată, cinstit, împreună cu ce se întâmplă dacă omul așteaptă. Spune dacă limita e de timp sau de bucăți, cât ține și câte sunt; TikTok o cere la vânzările-fulger. Numără câștigul după retururi.",
    refuse: "Nu inventa stocuri, nu reseta cronometre, nu simula cozi. Termenul-limită mincinos e pe lista neagră din Legea 363/2007 (anexa 1, punctul 7).",
    limits: "Unele lucruri chiar sunt rare. A trata orice termen ca înșelăciune te lasă fără acțiune când fereastra se închide. Graba vinde ceva în plus, dar aduce și retururi, iar online oferta cu termen nu a bătut constant aceeași ofertă fără termen (Hmurovic și colegii, 2023).",
    tags: ["scarcitate", "scaritate", "reactanta", "urgenta", "cialdini", "pierdere", "worchel"],
    related: ["aversiune-pierdere", "wanting-liking", "inoculare"],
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
    signature: "Un șir de da-uri din ce în ce mai scumpe, fiecare justificat prin cel dinainte, fără o decizie proaspătă.",
    recognize: "Înainte de al doilea angajament: dacă aș auzi cererea asta prima, aș spune da?",
    design: "Angajamentele publice mici sunt legitime când sunt chiar scopul, alese liber, și pasul următor e același scop.",
    refuse: "Nu cere un da inofensiv ca să deschizi o identitate pe care apoi o taxezi.",
    limits: "Oamenii pot spune am fost de acord cu atunci, nu cu asta. Capcana începe când refuzul e făcut rușinos.",
    tags: ["consistenta", "cialdini", "angajament", "disonanta", "foot in the door"],
    related: ["disonanta", "angajament-prealabil", "sine-narativ"],
  },
  {
    id: "transport-narativ",
    domain: "strategie",
    node: "dmn",
    title: "Transportul narativ",
    kicker: "O poveste bună suspendă verificarea",
    summary:
      "Când o narațiune te transportă, contra-argumentele scad și atitudinile se mută spre personaj. Nu ai fost convins punct cu punct. Ai locuit o vreme în altă cauzalitate.",
    mechanism:
      "Green și Brock: atenție, imagini, emoție. În starea asta, un caz viu poate bate o statistică, pentru că dă un model de cauză, nu o frecvență. Identificarea mută, pentru o oră, scopurile personajului în sinele tău.",
    substrate:
      "Rețeaua implicită construiește scena și mintea personajului. Conflictul critic rămâne mai liniștit cât timp forma e poveste, nu dezbatere. De aceea un roman convinge unde un editorial cu aceleași teze enervează.",
    evidence:
      "Green și Brock, JPSP, 2000. Experimentul 1, 97 de studenți: transportul mare a urcat estimarea violenței la 11,35, față de 10,26. Eticheta de ficțiune nu a stins efectul. Experimentele următoare au avut 69, 274 și 258 de oameni. van Laer, de Ruyter, Visconti și Wetzels, Journal of Consumer Research, 2014: meta-analiză pe 132 de mărimi de efect din 76 de articole. Transportul s-a legat de răspunsuri afective, ρ = 0,57, de gânduri narative, ρ = 0,20, de credințe, ρ = 0,26, de atitudini, ρ = 0,44, și de intenții, ρ = 0,31. Gândurile critice au scăzut, ρ = −0,20. Freling și colegii, Organizational Behavior and Human Decision Processes, 2020, 61 de articole (am citit rezumatul): cazul povestit câștigă la teme grave, de sănătate sau personale; la celelalte câștigă cifra.",
    signature: "Omul repetă morala și nu poate repeta argumentul. Își amintește chipul, nu tabela.",
    recognize: "După o poveste care te-a mișcat: ce rată lipsește, cine nu a încăput în scenă, ce aș crede dacă arcul l-ar avea tabăra cealaltă.",
    design: "Spune că e o poveste, nu un eșantion. Pune numărul lângă chip. Un caz plus o rată e informare. Un caz în locul ratei e transport. Dacă ai un fapt tare, spune-l simplu, pe lângă poveste.",
    refuse: "Nu construi un personaj-țintă ca să lipești o clasă întreagă de o crimă sau o trădare.",
    limits: "Nu orice emoție narativă e manipulare. Linia se trece când povestea e construită să înlocuiască proba. Povestea nu bate mereu cifra: câștigă la teme grave sau personale, iar un fapt tare poate convinge mai puțin îmbrăcat în poveste decât spus simplu.",
    tags: ["narativ", "transport", "poveste", "personaj", "propaganda", "green", "brock", "vanlaer"],
    related: ["sine-narativ", "disponibilitate", "inoculare"],
    protocols: [
      {
        cite: "Green & Brock, JPSP, 2000, exp. 1",
        n: "97 de studenți",
        result: "Transportul mare a urcat estimarea violenței la 11,35, față de 10,26. Eticheta de ficțiune nu a stins efectul.",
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
