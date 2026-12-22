# Ce a învățat Nous

Aici stă tot ce aflăm lucrând: din teste, din cifre, din cărți, din clipuri, din legi. O învățătură e un fișier mic. Fiecare
are numele ei, deci doi oameni pot scrie în același timp fără să se ciocnească.

- `clipuri/`, `filme/`, `reclame/`: ce e valabil acolo
- `general/`: ce e valabil peste tot
- `decizii/`: hotărârile, atunci când două lucruri nu se potrivesc

De ce contează forma: calculatorul citește câmpurile, găsește contrazicerile și nu lasă pe nimeni să spună mai mult decât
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
  --rezultat "A 55 din 1180 | B 36 din 1200" \
  --text "Le-am arătat în aceleași zile, câte una la doi vizitatori. Repetăm pe alt produs."
```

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
data: 2026-12-22
---

Le-am arătat în aceleași zile, câte una la doi vizitatori. Repetăm pe alt produs.
```

## Câmpurile

| Câmp          | Trebuie?                          | Ce scrii                                                                                                                                                                                       |
| ------------- | --------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `titlu`       | da                                | ce ai învățat, într-o propoziție                                                                                                                                                               |
| `tema`        | da                                | despre ce e: cuvinte scurte, fără diacritice, cu liniuțe; sau numele unei reguli (`clip:g3`, `film:y15`, `reclama:r4`) ori al unei legi (`lege:ancorare`)                                      |
| `sens`        | da                                | `ajuta`, `strica` sau `nu-conteaza`                                                                                                                                                            |
| `la`          | da                                | la ce: `oprire` (din derulat), `tinere` (cât stau), `clic`, `comanda`, `incredere`, `distribuire`, `amintire`, `intelegere`                                                                    |
| `unde`        | nu                                | locurile, cu virgulă: `clip`, `film`, `reclama-text`, `reclama-imagine`, `reclama-video`, `postare`, `poza-produs`, `pagina-produs`, `pagina-acasa`, `pret-oferta`; gol înseamnă tot segmentul |
| `cand`        | nu                                | condiția în care e adevărat: „produs sub 50 de lei”                                                                                                                                            |
| `stare`       | da                                | `ipoteza`, `semn`, `regula`, `retras`                                                                                                                                                          |
| `dovada`      | da                                | `test-propriu`, `masuratori` (comparații), `studiu`, `lege`, `platforma`, `carte`, `practica`                                                                                                  |
| `statut`      | la studii                         | `tine`, `mic`, `contestat`, `mort`                                                                                                                                                             |
| `sursa`       | la studii, legi, platforme, cărți | linkul sau citarea                                                                                                                                                                             |
| `pagina`      | la cărți                          | pagina                                                                                                                                                                                         |
| `citit`       | la legi și platforme              | ziua în care ai deschis linkul                                                                                                                                                                 |
| `variante`    | la teste                          | ce era A și ce era B; A e lucrul din titlu                                                                                                                                                     |
| `rezultat`    | la teste                          | `A 55 din 1180 \| B 36 din 1200`: câți au făcut, din câți au văzut                                                                                                                             |
| `comparatii`  | nu                                | câte lucruri ai comparat deodată; cu cât sunt mai multe, cu atât pragul e mai greu                                                                                                             |
| `repeta`      | nu                                | numele testului pe care îl repeți; două teste mici, în aceeași direcție, se adună                                                                                                              |
| `inlocuieste` | nu                                | numele învățăturii vechi                                                                                                                                                                       |
| `motiv`       | la `retras`                       | de ce nu mai e bună                                                                                                                                                                            |
| `data`        | da                                | ziua, AAAA-LL-ZZ (o pune unealta)                                                                                                                                                              |

## Cum scrii o hotărâre

Când două lucruri nu se potrivesc și niciunul nu câștigă de la sine:

```md
---
titlu: Prețul în poză depinde de cât costă produsul
tema: pret-in-poza
intre: 2026-12-22-pret-in-poza-1a2b, 2026-12-23-pret-in-poza-3c4d
hotarare: se-testeaza
data: 2026-12-23
---

De ce am hotărât așa și ce facem de acum.
```

`hotarare` poate fi `raman-amandoua`, `castiga-prima`, `castiga-a-doua` sau `se-testeaza`. Cea care pierde trece la
`retras`.
