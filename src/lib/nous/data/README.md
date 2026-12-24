# Cum se scrie o lege în Nous

O lege spune ce s-a aflat despre oameni, dintr-un studiu care există, și cât de sigur e. O folosesc aplicația, laboratorul și
filtrul pentru reclame. O idee dintr-o carte sau dintr-o reclamă care a mers nu e o lege: o scrii ca învățătură, în
[invatat/](../../../../invatat/README.md), până găsești și deschizi studiul din spate.

## Înainte

1. Caută dacă nu există deja: `npm run cauta -- cuvinte`. Dacă există, completeaz-o pe aceea.
2. Deschide studiul (sau măcar rezumatul lui) și notează ce ai citit cu ochii tăi: câți oameni, ce s-a măsurat, cât de mare e
   efectul, dacă l-a mai găsit cineva. Ce n-ai deschis nu scrii.
3. Pune legea într-un fișier al segmentului tău, de exemplu `batch-ads-….ts` pentru reclame, ca să nu vă ciocniți pe același
   rând. Un fișier nou se adaugă și în `../catalog.ts`.
4. Scrie în `intrebari.ts`, sub numele legii, șase-opt întrebări la care răspunde ea, cu vorbele unui om obișnuit: una lungă,
   una scurtă, una cu alte cuvinte decât cele din lege. Fără ele, legea se deschide doar cui îi știe numele. Tot acolo, la
   `askedInLife`, stau întrebări din viața de zi cu zi: dacă o lege de vânzare îi răspunde cuiva care nu vinde nimic, scrii
   întrebarea lui acolo.

## Câmpurile

Forma e în `../types.ts` (`Entry`); un exemplu bine scris e primul din `batch-social.ts`.

| Câmp                | Ce scrii                                                                                                |
| ------------------- | ------------------------------------------------------------------------------------------------------- |
| `title`             | ce s-a aflat, în câteva cuvinte simple                                                                  |
| `kicker`            | autorul, revista, anul                                                                                  |
| `summary`           | ce s-a aflat, pentru cineva care n-a citit niciodată un studiu                                          |
| `mechanism`         | de ce se întâmplă, probabil                                                                             |
| `substrate`         | ce s-a măsurat de fapt: clicuri, cumpărături, note; dacă nu e o scanare a creierului, o spui            |
| `evidence`          | cum s-a făcut studiul, câți oameni, cât de mare e efectul; „am citit rezumatul”, dacă atât ai citit     |
| `recognize`         | cum o recunoști într-o reclamă, pe o pagină, într-un clip                                               |
| `design`            | cum o folosești cinstit, concret                                                                        |
| `refuse`            | folosirea necinstită, care nu se face                                                                   |
| `limits`            | ce nu arată studiul                                                                                     |
| `tags`, `related`   | cuvinte fără diacritice; numele altor legi                                                              |
| `protocols`         | unu până la trei studii: `cite`, `n` (cu un număr de oameni, altfel apare „Fără N”), `result`, `status` |
| `node`, `signature` | tema din hartă și propoziția pe care ar spune-o cineva                                                  |

## Statutul

- `ține`: o sinteză cu efect clar, un test mare pe teren sau un rezultat găsit și de altă echipă
- `mic`: e adevărat, dar mișcă puțin, ori stă pe un singur studiu nerepetat
- `contestat`: studii bune se contrazic
- `mort`: s-a repetat și n-a mai ieșit

Statutul unei legi e cel al studiului ei cel mai bun. Dacă asta ar spune prea mult, îl cobori în `statut.ts`, fără să umbli la
studiu: când efectul se repetă, dar e mic, sau când studiul acela a încercat altceva decât spune legea.

La o lege `mic`, omul vede și de ce: „are efect mic”, „am găsit o singură cercetare”, „am găsit doar câteva cercetări” sau „s-a
măsurat doar pe ceva asemănător”. Se socotește singur din studii (`smallBecause` în `../protocol.ts`). Ce nu iese singur, de
exemplu un test pe un milion de oameni care a găsit o diferență mică, scrii în `deCeMic`, tot în `statut.ts`.

O lege care stă pe un singur studiu e o invitație: caută dacă a mai încercat-o cineva. Ce găsești, și când a ieșit, și când nu,
pui în `refaceri.ts`, sub numele legii, cel mai convingător studiu primul.

Când nu ești sigur, alegi treapta mai joasă. Același studiu are același text la `cite` și același statut peste tot. Dacă
schimbi statutul unei legi, scrii de ce în `invatat/decizii/`, cu `tema: lege:NUME` și `hotarare: statut-schimbat`; altfel
verificarea oprește.

## După

`npm run laborator`, apoi `npm run gata -- "Am adăugat legea despre …"`.
