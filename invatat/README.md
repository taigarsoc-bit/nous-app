# Ce a învățat Nous

Aici stă tot ce aflăm lucrând: din teste, din cifre, din cărți, din clipuri, din legi. O învățătură e un fișier mic. Fiecare
are numele ei, deci doi oameni pot scrie în același timp fără să se ciocnească.

- `clipuri/`, `filme/`, `reclame/`: ce e valabil acolo
- `general/`: ce e valabil peste tot
- `decizii/`: hotărârile, atunci când două lucruri nu se potrivesc

Cum înveți dintr-o carte, un clip, un articol sau niște cifre: [DA-I-ORICE.md](DA-I-ORICE.md).

De ce contează forma: calculatorul citește câmpurile, găsește ce e de combinat și nu lasă pe nimeni să spună mai mult decât
arată dovada. Regulile întregi sunt în [REGULI-COMUNE.md](../REGULI-COMUNE.md).

## Cum scrii una

Caută întâi dacă nu știm deja: `npm run cauta -- pret livrare` se uită în legi, în reguli, în ce s-a învățat și în
cercetare. Apoi scrie, cel mai simplu, cu unealta. Ea arată ce știm deja despre aceeași temă și refuză ce nu se leagă:

```sh
npm run invata -- reclame \
  --tema pret-cu-livrare \
  --titlu "Prețul cu livrarea inclusă aduce mai multe comenzi decât livrarea spusă la final" \
  --sens ajuta --la comanda --unde pagina-produs \
  --stare semn --dovada test-propriu \
  --variante "A = livrarea inclusă în preț | B = livrarea scrisă la final" \
  --rezultat "A 55 din 1180 | B 36 din 1200" --cifre-publice \
  --text "Le-am arătat în aceleași zile, câte una la doi vizitatori. Repetăm pe alt produs."
```

Ce s-a scris pleacă pe loc pe GitHub, singur, fără restul lucrului tău.

- `--proba` arată fișierul, dar nu îl scrie. `--local` îl scrie, dar îl urcă abia la `npm run gata`.
- `--cifre-publice` spune că omul e de acord ca cifrele voastre să fie văzute de oricine; în fișier rămâne `cifre: publice`.
  Dacă nu e, scrii `--rezultat privat` și, în text, doar direcția. Învățătura rămâne cel mult `semn`.
- `--combina PRIMA,A-DOUA`: o scrie pe cea completă, din ce ați învățat amândoi despre același lucru. Pașii:
  [DA-I-ORICE.md](DA-I-ORICE.md), „Când ați învățat amândoi despre același lucru”.

Fișierul arată așa (cifrele de aici sunt inventate, ca exemplu):

```md
---
titlu: Prețul cu livrarea inclusă aduce mai multe comenzi decât livrarea spusă la final
tema: pret-cu-livrare
sens: ajuta
la: comanda
unde: pagina-produs
stare: semn
dovada: test-propriu
variante: A = livrarea inclusă în preț | B = livrarea scrisă la final
rezultat: A 55 din 1180 | B 36 din 1200
cifre: publice
data: 2026-12-22
---

Le-am arătat în aceleași zile, câte una la doi vizitatori. Repetăm pe alt produs.
```

## Ce scrii, după cum ai aflat

| Ai aflat așa                                           | `dovada`            | `stare`, cel mult                                       | Mai trebuie                           |
| ------------------------------------------------------ | ------------------- | ------------------------------------------------------- | ------------------------------------- |
| omul crede ceva sau a văzut o dată că merge            | `practica`          | `ipoteza`                                               |                                       |
| omul a văzut de câteva ori că merge                    | `practica`          | `semn`                                                  | în text: de câte ori și unde          |
| ai comparat ce a fost deja publicat                    | `masuratori`        | `semn`                                                  | în text: ce ai comparat               |
| ați arătat două variante în același timp               | `test-propriu`      | cât lasă cifrele                                        | `variante`, `rezultat`                |
| dintr-o carte                                          | `carte`             | `semn`                                                  | `sursa`, `pagina`; caută și studiul   |
| dintr-un studiu pe care l-ai deschis                   | `studiu`            | `regula` dacă ține, `semn` dacă e mic, altfel `ipoteza` | `sursa`, `statut`                     |
| din pagina de reguli a unei platforme sau dintr-o lege | `platforma`, `lege` | `regula`                                                | linkul în `sursa`, ziua în `citit`    |
| dintr-un clip sau o reclamă care ți-a plăcut           | `practica`          | `ipoteza`                                               | linkul în `sursa`, ce se vede în text |

O părere rămâne `ipoteza` oricât de sigur ar fi omul. Dacă Nous știe deja că e greșită, nu o scrie: spune-i omului, cu
dovada.

## Câmpurile

| Câmp          | Trebuie?                          | Ce scrii                                                                                                                                                                                                                                                                       |
| ------------- | --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `titlu`       | da                                | ce ai învățat, într-o propoziție                                                                                                                                                                                                                                               |
| `tema`        | da                                | despre ce e: cuvinte scurte, fără diacritice, cu liniuțe; sau numele unei reguli (`clip:g3`, `film:y15`, `reclama:r4`) ori al unei legi (`lege:ancorare`)                                                                                                                      |
| `sens`        | da                                | `ajuta`, `strica`, `nu-conteaza` sau `depinde` (cu amândouă părțile în `cand`)                                                                                                                                                                                                 |
| `la`          | da                                | la ce: `oprire` (din derulat), `tinere` (cât stau), `vizualizari` (la câți ajunge), `clic`, `comanda`, `raspuns` (câți au răspuns sau s-au înscris), `incredere`, `distribuire`, `amintire`, `intelegere`; `nu-se-stie`, dacă omul n-a spus la ce (rămâne `ipoteza` până afli) |
| `unde`        | nu                                | locurile, cu virgulă: `clip`, `film`, `reclama-text`, `reclama-imagine`, `reclama-google`, `reclama-video`, `postare`, `poza-produs`, `pagina-produs`, `pagina-acasa`, `altceva` (orice material care nu e reclamă), `pret-oferta`; gol înseamnă tot segmentul                 |
| `cand`        | nu                                | condiția în care e adevărat: „produs sub 50 de lei”; o învățătură cu condiție e excepția celei fără, dacă dovada ei e cel puțin la fel de bună                                                                                                                                 |
| `stare`       | da                                | `ipoteza`, `semn`, `regula`, `retras`                                                                                                                                                                                                                                          |
| `importanta`  | nu                                | de la `1` la `5`: cât schimbă rezultatul când ții cont de ea; fără ea, `3`. Filtrele le citesc întâi pe cele mari                                                                                                                                                              |
| `dovada`      | da                                | `test-propriu`, `masuratori` (comparații), `studiu`, `lege`, `platforma`, `carte`, `practica`, `combinata` (vine din cele de la `combina`, deci nu e mai sigură decât ele)                                                                                                     |
| `statut`      | la studii                         | `tine`, `mic`, `contestat`, `mort`                                                                                                                                                                                                                                             |
| `sursa`       | la studii, legi, platforme, cărți | linkul sau citarea                                                                                                                                                                                                                                                             |
| `pagina`      | la cărți                          | pagina                                                                                                                                                                                                                                                                         |
| `citit`       | la legi și platforme              | ziua în care ai deschis linkul                                                                                                                                                                                                                                                 |
| `variante`    | la teste                          | ce era A și ce era B; A e lucrul din titlu                                                                                                                                                                                                                                     |
| `rezultat`    | la teste                          | `A 55 din 1180 \| B 36 din 1200`: câți au făcut, din câți au văzut; sau `privat`, dacă omul nu vrea să se vadă cifrele                                                                                                                                                         |
| `cifre`       | când scrii cifrele voastre        | `publice`: omul a spus că le poate vedea oricine                                                                                                                                                                                                                               |
| `comparatii`  | nu                                | câte lucruri ai comparat deodată; cu cât sunt mai multe, cu atât pragul e mai greu                                                                                                                                                                                             |
| `repeta`      | nu                                | numele testului pe care îl repeți (merge și cu drumul lui); două teste mici, în aceeași direcție, se adună, cu tot cu oamenii lor                                                                                                                                              |
| `combina`     | la cele combinate                 | numele celor din care vine, cu virgulă; de acum se folosește ea, iar ele rămân scrise                                                                                                                                                                                          |
| `inlocuieste` | nu                                | numele învățăturii vechi, care nu se mai folosește; a ta are nevoie de o dovadă cel puțin la fel de bună                                                                                                                                                                       |
| `motiv`       | la `retras`                       | de ce nu mai e bună                                                                                                                                                                                                                                                            |
| `data`        | da                                | ziua, AAAA-LL-ZZ (o pune unealta)                                                                                                                                                                                                                                              |

Sub câmpuri vine textul: în două-trei propoziții, ce s-a făcut, ce a ieșit și ce urmează.

## Hotărârile

Când două învățături nu se potrivesc, nu alege nimeni: se combină. O hotărâre în `decizii/` se scrie doar când o lege din atlas
își schimbă statutul (`hotarare: statut-schimbat`, tema `lege:NUME`) sau când oamenii chiar au hotărât ceva împreună:

```md
---
titlu: Prețul în poză se testează la primăvară
tema: pret-in-poza
intre: 2026-12-22-pret-in-poza-1a2b, 2026-12-23-pret-in-poza-3c4d
hotarare: se-testeaza
data: 2026-12-23
---

De ce am hotărât așa și ce facem de acum.
```

`hotarare` mai poate fi `raman-amandoua`, `castiga-prima` sau `castiga-a-doua`; cea care pierde trece la `retras`. Cu unealta,
odată cu învățătura: `npm run invata -- … --hotarare se-testeaza --motiv "De ce."`.
