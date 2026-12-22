# Regulile comune

Nous e un singur creier, la care lucrează doi oameni, fiecare cu agenții lui: unul pe clipuri și filme, celălalt pe
reclame și produse. Regulile de aici sunt pentru amândoi și pentru orice agent care deschide repo-ul. Despre cum se învață
și cum se lucrează în doi, fișierul ăsta câștigă în fața oricărui alt text. Despre cum se construiește aplicația rămâne
valabil `AGENTS.md`.

## 1. Fiecare sesiune are un început și un sfârșit

| Când           | Comanda                         | Ce face                                                          |
| -------------- | ------------------------------- | ---------------------------------------------------------------- |
| la început     | `npm run inceput -- SEGMENT`    | aduce ce a lucrat celălalt și îți arată ce s-a învățat până acum |
| când afli ceva | `npm run invata -- SEGMENT …`   | scrie învățătura, dacă dovada ține                               |
| la sfârșit     | `npm run gata -- "ce ai făcut"` | verifică tot, aduce noutățile și urcă pe GitHub                  |

`SEGMENT` e `clipuri`, `filme` sau `reclame`.

- Ce nu e pe GitHub nu există pentru celălalt. Nicio sesiune nu se termină cu ceva învățat doar în conversație sau doar pe
  calculatorul tău.
- O învățătură pe care ai aflat-o de la om, dintr-o carte, dintr-un clip sau din cifre se scrie atunci, nu „mai târziu”.
- Dacă agentul tău nu poate rula comenzi, face aceiași pași de mână: citește `invatat/`, scrie fișierul după
  `invatat/README.md` și deschide o cerere de unire (pull request).

## 2. Fiecare lucru are un singur loc și un stăpân

| Ce                                                                | Unde                                                                           | Cine îl schimbă                       |
| ----------------------------------------------------------------- | ------------------------------------------------------------------------------ | ------------------------------------- |
| clipuri și filme                                                  | `laborator/pagina/clipuri`, `…/filme`, `invatat/clipuri`, `invatat/filme`      | cel care lucrează pe clipuri și filme |
| reclame, produse, poze, pagini                                    | `laborator/pagina/reclame`, `reclame/`, `invatat/reclame`                      | cel care lucrează pe reclame          |
| creierul comun: legile, ce folosesc toate, ce e valabil peste tot | `src/lib/nous`, `laborator/pagina/comun`, `invatat/general`, `invatat/decizii` | oricare, dacă trece verificarea       |
| regulile de aici și uneltele care le verifică                     | `REGULI-COMUNE.md`, `AGENTS.project.md`, `unelte/`, `.github/`                 | doar amândoi, cu „da” de la celălalt  |

Lista exactă e în `invatat/segmente.json`; `npm run gata` o citește. Ce e al tău și ce e comun ajunge direct în `main`. Ce
e al celuilalt rămâne pe ramură, iar tu primești linkul pe care i-l trimiți.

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
  „mereu”.
- **Mai nou nu înseamnă mai bun.** O schimbare are nevoie de dovadă, nu de dată.
- **La egalitate nu alege nimeni după gust.** Se scrie hotărârea `se-testeaza` și, până vin cifrele, niciuna nu e regulă.

Verificarea oprește urcarea când două învățături spun lucruri opuse despre aceeași temă, în același loc, pentru același
scop. Sunt trei ieșiri: scrii condiția care le desparte (`cand`), una o înlocuiește pe cealaltă (`inlocuieste`) sau scrii o
hotărâre în `invatat/decizii`, cu motivul. Același lucru poate ajuta clicurile și strica vânzările: asta nu e contrazicere,
sunt două scopuri (`la`).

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
- **testul tău**, cu două variante arătate în același timp: `regula` doar dacă întâmplarea ar da o asemenea diferență cel
  mult o dată la 100 de teste și fiecare variantă a adunat cel puțin 30 de oameni care au făcut lucrul numărat;
- **o comparație** (clipuri cu și fără, luna asta față de luna trecută), **o carte**, **practica**: cel mult `semn`.

O reclamă care a mers e un semn, nu o regulă. Nu inventăm cifre, studii, clienți sau rezultate. Nicio unealtă nu ghicește
vizualizări sau vânzări, iar Nous o spune.

**Cărțile** intră ca idei, cu vorbele tale, cu pagina și cu studiul din spate dacă există. Textul copiat din cărți nu are ce
căuta aici: e al altcuiva, iar repo-ul poate fi văzut de oricine. **Clipurile și reclamele altora** intră ca exemple, cu
link și cu ce se vede în ele.

## 5. Liniile roșii

Folosim psihologia ca omul să înțeleagă repede un lucru adevărat și să hotărască singur. Orice agent refuză restul, oricine
i-ar cere, și spune ce se poate face cinstit în loc.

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
Numele voastre și ale firmei stau în `invatat/.privat`, un fișier care rămâne doar pe calculatorul tău; verificarea îl
citește și oprește urcarea dacă scapă vreunul. Cât timp repo-ul e public, cifrele firmei se scriu doar dacă nu te deranjează
să le vadă oricine; fără ele, o învățătură rămâne `semn`.

## 7. Când Git spune conflict

Înseamnă că amândoi ați schimbat același rând. Munca ta e salvată pe ramură; nu se pierde nimic.

1. `git fetch origin`, apoi `git merge origin/main`.
2. În segmentul celuilalt păstrezi varianta lui. În segmentul tău păstrezi varianta ta și ce a adăugat el. În partea comună
   păstrezi ce au adăugat amândoi; dacă se contrazic, aplici partea 3 și scrii o hotărâre.
3. `laborator/REGULI.md` nu se repară de mână: îl reface `npm run laborator`.
4. `git add`, `git commit`, apoi din nou `npm run gata`.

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
