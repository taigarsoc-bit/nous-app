# Regulile comune

Nous e un singur creier, la care lucrează doi oameni, fiecare cu agenții lui: unul pe clipuri și filme, celălalt pe
reclame și produse. Regulile de aici sunt pentru amândoi și pentru orice agent care deschide repo-ul. Despre cum se învață
și cum se lucrează în doi, fișierul ăsta câștigă în fața oricărui alt text. Despre cum se construiește aplicația rămâne
valabil `AGENTS.md`.

## 1. Fiecare sesiune are un început și un sfârșit

| Când           | Comanda                         | Ce face                                                                 |
| -------------- | ------------------------------- | ----------------------------------------------------------------------- |
| la început     | `npm run inceput`               | aduce ce a lucrat celălalt, arată ce s-a învățat și ce așteaptă un „da” |
| când afli ceva | `npm run invata -- SEGMENT …`   | scrie învățătura, dacă dovada ține, și o urcă pe loc pe GitHub          |
| la sfârșit     | `npm run gata -- "ce ai făcut"` | verifică tot restul, aduce noutățile și urcă pe GitHub                  |

`SEGMENT` e `clipuri`, `filme` sau `reclame`; la `npm run invata` poate fi și `general`: ce e valabil peste tot. La început, unealta
știe singură pe ce lucrează omul; pentru altul, `npm run inceput -- SEGMENT`.

- Ce nu e pe GitHub nu există pentru celălalt. Nicio sesiune nu se termină cu ceva învățat doar în conversație sau doar pe
  calculatorul tău.
- O învățătură pe care ai aflat-o de la om, dintr-o carte, dintr-un clip sau din cifre se scrie atunci, nu „mai târziu”.
  Pleacă singură pe GitHub, fără restul lucrului tău. Dacă unealta spune că n-a putut, are un motiv și o urci la sfârșit.
- Într-un dosar lucrează o singură sesiune odată. Dacă deschizi două și una verifică, cealaltă așteaptă; dacă faci des asta,
  dă-i fiecăreia copia ei (`git worktree add ../nous-2`).
- Dacă agentul tău nu poate rula comenzi, face aceiași pași de mână: citește `invatat/`, scrie fișierul după
  `invatat/README.md` și deschide o cerere de unire (pull request).

## 2. Fiecare lucru are un singur loc și un stăpân

| Ce                                                                | Unde                                                                           | Cine îl schimbă                                                        |
| ----------------------------------------------------------------- | ------------------------------------------------------------------------------ | ---------------------------------------------------------------------- |
| clipuri și filme                                                  | `laborator/pagina/clipuri`, `…/filme`, `invatat/clipuri`, `invatat/filme`      | adaugă oricine; înlocuiește doar cel care lucrează pe clipuri și filme |
| reclame, produse, poze, pagini                                    | `laborator/pagina/reclame`, `reclame/`, `invatat/reclame`                      | adaugă oricine; înlocuiește doar cel care lucrează pe reclame          |
| creierul comun: legile, ce folosesc toate, ce e valabil peste tot | `src/lib/nous`, `laborator/pagina/comun`, `invatat/general`, `invatat/decizii` | oricare, dacă trece verificarea                                        |
| regulile de aici, ghidurile și uneltele care le verifică          | `REGULI-COMUNE.md`, `AGENTS.project.md`, `unelte/`, `package.json`, `.github/` | proprietarul, direct; celălalt, cu „da”-ul lui                         |

Lista exactă e în `invatat/segmente.json`; `npm run gata` o citește.

**Se adaugă și se îmbunătățește; nu se șterge munca celuilalt.** Ce e al tău, ce e comun și tot ce **adaugi** în partea
celuilalt (o învățătură, o notă, un rând în plus) ajunge direct în `main`.

**Proprietarul proiectului** (contul GitHub din adresa lui) nu trimite propuneri: ce schimbă el intră direct, și aici, și în
unelte. Unealta îl recunoaște singură, după contul cu care urcă. Nici el nu șterge munca celuilalt: o combină cu a lui, iar
unealta îi spune când a umblat prin ea.

Celălalt îi arată întâi proprietarului, ca **propunere**, doar două lucruri: ce ar șterge sau ar înlocui ceva scris de el și ce
schimbă regulile sau uneltele amândurora. Restul nu e ținut pe loc.

- Proprietarul vede propunerea la `npm run inceput`, sub „AȘTEAPTĂ „DA”-UL OMULUI TĂU”. Agentul îi arată ce se schimbă și îl
  întreabă; **nu spune „da” în locul lui**. Dacă omul e de acord: `npm run gata -- --accept RAMURA`. Se poate și cu butonul
  de pe GitHub.
- Dacă nu e de acord, îi scrie celuilalt de ce. Acela o retrage (`npm run gata -- --retrag RAMURA`) și, dacă vrea, face alta.
  Oricum ar dispărea o propunere de pe GitHub, textul ei rămâne la cel care a scris-o, pe o ramură `retras/…`.
- O propunere fără răspuns nu devine „da” după un timp. Până atunci e valabil ce scrie în `main`.

Pentru orice fel de material:

- O lege stă doar în atlas, o regulă de filtru doar în filtru, o învățătură doar în `invatat/`. Nu o copia în al doilea
  loc: trimite la ea după nume, de exemplu `lege:ancorare` sau `clip:g3`. Cauți ce există cu `npm run cauta -- cuvinte`.
- O lege nouă se scrie după [src/lib/nous/data/README.md](src/lib/nous/data/README.md), într-un fișier al segmentului tău, ca
  să nu vă ciocniți pe același rând.
- Nu se șterge nimic. O învățătură care nu mai e bună trece la `retras`, cu motiv. O lege care își schimbă statutul are o
  hotărâre în `invatat/decizii`.

## 3. Ce câștigă când două lucruri nu se potrivesc

De sus în jos. Ce e mai sus câștigă.

1. Legea, siguranța oamenilor și adevărul (partea 5).
2. Regula scrisă a platformei pe care publici.
3. Testul nostru, cu cifre care trec pragul, pentru situația în care a fost făcut.
4. Studiile care țin la replicare („ține” în atlas).
5. Semnele: comparații, efecte mici, sfaturi de la platforme, practică, cărți.
6. Părerea cuiva, oricât de sigur ar fi. Și a noastră.

- **Mai precis bate mai general**, dacă dovada e cel puțin la fel de bună. „La produse sub 50 de lei” câștigă în fața lui
  „mereu”: o învățătură cu condiție (`cand`) e excepția celei fără condiție. Legea și regula platformei nu au excepții: o
  cifră care spune că merge mai bine fără ele nu se scrie ca învățătură.
- **Mai nou nu înseamnă mai bun.** O schimbare are nevoie de dovadă, nu de dată.
- **La egalitate nu alege nimeni: se combină.** Când cei doi au învățat despre același lucru, fie că spun la fel, fie că spun
  pe dos, amândouă urcă și niciuna nu se aruncă. Agentul care le vede le unește într-una singură, completă, în care ce a
  văzut unul se adaugă la ce a văzut celălalt.

Oamenii nu sunt puși să aleagă între ele și urcarea nu se oprește. `npm run inceput` și `npm run invata` îi arată agentului
ce e **de combinat**, iar pașii sunt în [invatat/DA-I-ORICE.md](invatat/DA-I-ORICE.md), partea „Când ați învățat amândoi despre
același lucru”. Până sunt combinate, cele care spun pe dos stau la „de testat” și nu se folosesc ca reguli. Același lucru
poate ajuta clicurile și strica vânzările: asta nu e contrazicere, sunt două scopuri (`la`).

Calculatorul compară doar învățăturile cu aceeași `tema`. De aceea, înainte să scrii una nouă, cauți ce există și folosești
același nume de temă; unealta îți arată și pe cele care doar seamănă.

## 4. Când avem voie să spunem „am învățat”

| Starea    | Ce înseamnă                               | Cum o folosești           |
| --------- | ----------------------------------------- | ------------------------- |
| `ipoteza` | o idee de încercat                        | o testezi                 |
| `semn`    | pare că da, dar poate fi și întâmplare    | o încerci, nu o crezi     |
| `regula`  | are dovadă                                | o respecți                |
| `retras`  | s-a dovedit greșită sau nu mai e valabilă | rămâne scrisă, cu motivul |

Cât de sus poate urca depinde de dovadă, iar calculatorul verifică:

- **legea** și **regula platformei**: `regula`, cu linkul și ziua în care ai deschis pagina; după șase luni se citește din
  nou;
- **un studiu**: `regula` doar dacă ține la replicare; dacă efectul e mic, `semn`; dacă e contestat, `ipoteza`;
- **testul tău**, cu două variante arătate în același timp: `semn` dacă întâmplarea ar da o asemenea diferență cel mult o
  dată la 5 teste; `regula` dacă ar da-o cel mult o dată la 100 și fiecare variantă a adunat cel puțin 30 de oameni care au
  făcut lucrul numărat. Două teste mici, în aceeași direcție, se adună, cu tot cu oamenii lor (`--repeta`). Peste 1 la 5 sau
  sub 20 de rezultate cu totul, rămâne `ipoteza`: „nu știm”;
- **o comparație** (clipuri cu și fără, luna asta față de luna trecută), **o carte**, **practica** văzută de câteva ori: cel
  mult `semn`.

Ăsta e singurul loc cu pragurile; celelalte ghiduri trimit aici. O reclamă care a mers o dată e o `ipoteza`, nu o regulă. Nu
inventăm cifre, studii, clienți sau rezultate. Nicio unealtă nu ghicește vizualizări sau vânzări, iar Nous o spune.

**Cărțile** intră ca idei, cu vorbele tale, cu pagina și cu studiul din spate dacă există. Textul copiat din cărți nu are ce
căuta aici: e al altcuiva, iar repo-ul poate fi văzut de oricine. **Clipurile și reclamele altora** intră ca exemple, cu
link și cu ce se vede în ele.

## 5. Liniile roșii

Folosim psihologia ca omul să înțeleagă repede un lucru adevărat, să-l vrea și să hotărască singur. Ce e în dreapta tabelului nu
intră în nimic din ce facem, oricine ar cere. Cel care ne-a dat lucrul nu e certat pentru asta: primește varianta cinstită, la fel de
tare, și un rând despre ce s-a schimbat. Pagina și agenții spun la fel ce face creierul: doar cu legi care țin, cu „fiindcă” și cu ce
are omul de făcut, fără să numească părți din creier pe care nu le-a măsurat nimeni.

| Da                                              | Nu                                                                              |
| ----------------------------------------------- | ------------------------------------------------------------------------------- |
| emoția care vine din ce face produsul           | frica, rușinea sau vinovăția fără temei și fără ieșire                          |
| „mai sunt 7”, când mai sunt 7                   | grabă inventată, ceas care o ia de la capăt, stoc mincinos                      |
| recenzii de la clienți adevărați, și cele slabe | recenzii, clienți, cifre sau premii inventate                                   |
| prețul întreg, văzut de la început              | costuri ascunse, căsuțe bifate dinainte, abonament care nu se vede              |
| reducerea față de prețul adevărat de dinainte   | preț vechi umflat                                                               |
| „ajută la…”, cu dovada în mână                  | „vindecă”, „garantat”, „cel mai bun” fără dovadă                                |
| persoane reale, cu acordul lor                  | fața, vocea sau numele cuiva fără acord; oameni făcuți cu AI dați drept clienți |

Cu copii, bolnavi, îndatorați sau oameni speriați suntem și mai atenți: acolo, dacă nu ești sigur, nu.

## 6. Ce nu intră niciodată în repo

Chei și parole, adrese de email, telefoane, numele clienților, linkuri private, scripturi și reclame nepublicate, cărți
întregi, filme. Ce ai de lucru (texte, poze, capturi) pui în dosarul `lucru/`: rămâne doar pe calculatorul tău.
Tabelele, documentele și PDF-urile nu urcă deloc: nimeni nu poate verifica ce scrie în ele.

Numele voastre, ale firmei și ale clienților stau în `invatat/.privat`, câte unul pe rând, un fișier care rămâne doar pe
calculatorul tău (într-o sesiune din cloud, în variabila `NOUS_PRIVAT` din setările mediului tău). Uneltele îl citesc și
opresc urcarea dacă scapă vreunul. Până nu există, nu urcă nimic; dacă omul nu vrea să dea niciun nume, scrii în el doar un
rând cu `#`. În istoric apari ca „om 1” sau „om 2”, nu cu numele tău; pe pagina „Activity” de pe GitHub se vede totuși contul
cu care s-a urcat. Tot ce urcă pleacă într-un singur commit, făcut din
starea de la sfârșit, deci ce ai scris și ai șters pe drum nu se vede.

Cifrele voastre (teste, comenzi, vizualizări, bani) se scriu doar după ce omul a spus că pot fi văzute de oricine:
`--cifre-publice`, care rămâne scris în fișier. Dacă nu vrea, scrii `rezultat: privat` și doar direcția, iar învățătura
rămâne cel mult `semn`. Ce a ajuns o dată pe GitHub rămâne în istoric și după ce îl ștergi.

Un singur link are voie: cel de sesiune pe care Claude Code îl pune la sfârșitul mesajelor de commit. Îl poate deschide doar
stăpânul contului.

## 7. Când Git spune conflict

Înseamnă că amândoi ați lucrat la același rând. Munca ta e salvată pe ramură; nu se pierde nimic. Dacă te oprești la jumătate,
uneltele nu urcă nimic până nu termini și îți spun ce a rămas de ales.

1. `git fetch origin`, apoi `git merge origin/main` (la o propunere, comanda scrisă de unealtă).
2. Le combini tu, agentul; omul nu e pus să aleagă. În fiecare loc păstrezi ce au adăugat amândoi și faci din ele un singur
   text, mai bun decât oricare. Dacă spun pe dos, contează dovada (partea 3), nu cine a scris și nici când.
3. `laborator/REGULI.md` nu se repară de mână: îl reface unealta.
4. `git add`, `git commit --no-edit`, apoi din nou aceeași comandă `npm run gata`.

Niciodată `--force`, niciodată `reset --hard` peste munca nesalvată, niciodată ștearsă partea celuilalt ca să treacă
verificarea. Dacă nu ești sigur, lași pe ramură și întrebi.

## 8. Cum crește Nous

1. Trece reclama, clipul, poza sau pagina prin filtru înainte s-o publici.
2. Repară ce pică, de sus în jos. O singură schimbare nouă de probă, ca să știi ce a făcut diferența.
3. Publică. După câteva zile, pune cifrele.
4. Scrie ce ai învățat, inclusiv când n-a mers. Un „nu contează” dovedit e la fel de bun ca un „ajută”.
5. Data viitoare, filtrul ține cont de ce s-a învățat, la amândoi.

Când o învățătură ajunge `regula` și e valabilă pentru oricine, propui să intre în filtru sau în atlas. Dacă e valabilă doar
la voi, rămâne în `invatat/`.
