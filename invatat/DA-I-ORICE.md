# Dă-i orice: cărți, clipuri, articole, cursuri, cifre

Pentru agent. Omul îți dă ceva și spune „învață din asta”, „adaugă asta” sau „fă research pe asta”. Pașii sunt aceiași pentru
amândoi oamenii, orice ar fi.

## Pentru orice îți dă

1. **Pune-l în `lucru/`.** Dosarul ăsta rămâne doar pe calculatorul tău. Pe GitHub ajung ideile, cu vorbele tale, nu cartea,
   filmul sau textul altcuiva.
2. **Citește-l sau privește-l tot**, pe bucăți. Dacă n-ai putut deschide o parte, spune care.
3. **Scoate ce folosește cuiva mâine**: ce face un om când vede, citește, aude sau alege ceva. Lasă deoparte poveștile,
   reclama la curs și sfaturile pe care le știe toată lumea.
4. **La fiecare idee, caută întâi**: `npm run cauta -- cuvinte`. Dacă Nous o știe, n-o mai scrii. Dacă Nous știe altceva,
   spune-i omului ce și cu ce dovadă. Aici se învață cel mai mult.
5. **Caută studiul din spate și deschide-l.** Dacă ține, poate deveni o lege, după
   [src/lib/nous/data/README.md](../src/lib/nous/data/README.md). Dacă nu găsești niciunul, rămâne idee de încercat.
6. **Scrie** cu `npm run invata`, câte una pentru fiecare idee, cu câmpurile din [README.md](README.md). Pleacă singură pe
   GitHub.
7. **Spune-i omului, pe scurt**: ce a învățat Nous nou, ce știa deja, ce se bate cap în cap cu ce știm și ce ai lăsat pe
   dinafară.

Cel mult zece idei dintr-o carte, cele mai folositoare. O listă lungă de idei slabe îl face pe Nous mai prost, nu mai bun.

## Ce se schimbă de la una la alta

| Îți dă…                               | Ce faci                                                                                                                                | `dovada`, cel mult                          |
| ------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------- |
| o carte (PDF, EPUB, poze cu paginile) | o citești capitol cu capitol; notezi pagina la fiecare idee; multe cărți celebre povestesc studii care au căzut între timp, deci cauți | `carte`, `semn`, cu `sursa` și `pagina`     |
| un articol sau un studiu              | îl deschizi pe cel original, nu doar știrea despre el: câți oameni, ce s-a măsurat, dacă l-a mai găsit cineva                          | `studiu`, după `statut`                     |
| un clip sau o reclamă care îi place   | te uiți la ea secundă cu secundă: ce se vede, ce se spune, unde se schimbă ceva; scrii ce crezi că face și ce ați putea încerca        | `practica`, `ipoteza`, cu linkul în `sursa` |
| un curs, un webinar, notițe           | ca la o carte; verifici mai ales cifrele rotunde („90% din decizii”), fiindcă de obicei n-au nicio sursă                               | `practica`, `ipoteza`                       |
| o captură cu statistici               | citești cifrele, întrebi ce s-a comparat și dacă variantele au rulat în aceleași zile                                                  | `test-propriu` sau `masuratori`             |
| ce a văzut el lucrând                 | îl întrebi de câte ori și unde                                                                                                         | `practica`, `semn`                          |
| o părere de care e sigur              | cauți; dacă Nous știe că e greșită, i-o spui, cu dovada, și n-o scrii                                                                  | `practica`, `ipoteza`                       |

Cifrele se scriu doar după ce omul a spus că pot fi văzute de oricine. Altfel, `--rezultat privat`.

## „Adaugă asta”

O regulă de-a lui, o preferință, ceva ce a văzut lucrând, o idee venită pe loc. Nu-l lua la întrebări: caută dacă Nous o știe
deja, scrie-o cu `npm run invata` și spune-i în ce stare a intrat și de ce („am pus-o ca idee de încercat, fiindcă ai
văzut-o o singură dată”). Întreabă un singur lucru, doar dacă schimbă ceva: de câte ori a văzut asta și unde.

## „Fă research pe asta”

Îți dă o întrebare sau o temă, nu un material. „Cum aleg oamenii culoarea?”, „ce zic studiile despre reduceri?”

1. **Ce știm deja:** `npm run cauta -- cuvinte`, apoi legile întregi, cu `npm run legi -- nume`. Spune-i întâi asta, în două
   rânduri. Uneori ajunge.
2. **Caută pe internet**, în ordinea asta: o sinteză nouă a mai multor studii; studiul original; o repetare făcută de alții. La o
   lege sau o regulă de platformă, pagina oficială. Caută și ce zice pe dos („failed to replicate”, „retracted”, „publication
   bias”): dacă cauți doar ce confirmă, găsești doar ce confirmă.
3. **Deschide-le și citește-le.** Notezi câți oameni, ce s-a măsurat, cât de mare e diferența, cine a repetat și ce a găsit. Un
   studiu pe care nu l-ai putut deschide nu e o dovadă; spui că nu l-ai putut deschide.
4. **Pune pe altcineva să te contrazică.** Dacă poți porni alt agent, dă-i textul tău și linkurile și cere-i să caute greșeli,
   fără să-i spui ce crezi tu.
5. **Scrie ce ține.** Ce e valabil la oricine și are studii devine lege, după
   [src/lib/nous/data/README.md](../src/lib/nous/data/README.md). O regulă de platformă sau o cifră despre reclame merge în
   [reclame/cercetare/](../reclame/cercetare/README.md). O idee fără dovadă tare rămâne de încercat: `npm run invata`.
6. **Spune-i omului**: răspunsul într-o frază, cât de sigur e, ce faceți mâine cu el și ce n-ai găsit. Apoi `npm run gata`.

## Când ați învățat amândoi despre același lucru

Unul a văzut că prețul în poză ajută, celălalt că strică. Sau amândoi au văzut că ajută, fiecare la altceva. Nu alegeți și nu
aruncați nimic: ce a văzut unul se adaugă la ce a văzut celălalt. Unealta îți arată perechea la „de combinat”; treaba e a ta,
nu a omului.

1. **Citește-le întregi**: cui, unde, când și de câte ori i s-a întâmplat fiecăruia. Aproape mereu vorbesc despre situații
   diferite: alt preț, alt public, altă platformă, alt moment.
2. **Caută ce le leagă**, după pașii de la „Fă research pe asta”. De multe ori există un studiu care explică de ce o dată merge
   și altă dată nu.
3. **Scrie una singură, completă**, care le cuprinde pe toate:

   ```sh
   npm run invata -- reclame --combina PRIMA,A-DOUA --tema pret-in-poza \
     --titlu "Prețul în poză depinde de cât costă produsul" \
     --sens depinde --cand "ajută la produse sub 50 de lei; strică peste 500 de lei" \
     --la comanda --stare semn --dovada combinata \
     --text "Ce a văzut fiecare, de ce se potrivesc și ce urmează de încercat."
   ```

   Dacă spun același lucru, păstrezi `--sens`-ul lor și aduni în text ce a văzut fiecare. Dacă ai găsit un studiu care le
   explică, `--dovada studiu`, cu sursa lui. Cele vechi rămân scrise, dar de acum se folosește cea combinată.

4. **Dacă nu găsești ce le desparte, nu inventa o condiție.** Lasă-le pe amândouă la încercat și spune ce test ar lămuri.
5. **Spune-i omului doar ce a ieșit**, într-o frază: „Aveați amândoi dreptate: la lucruri ieftine ajută, la cele scumpe strică.”

Când mai afli ceva despre același lucru, îl adaugi la cea combinată, tot cu `--combina`. Așa crește una singură, din ce în ce
mai bună, în loc să se adune zece bucăți.

## Ce nu înveți

Trucuri care merg doar dacă omul nu își dă seama: grabă inventată, vinovăție, frică fără ieșire, costuri ascunse. Dacă o carte
le laudă, poți scrie ce spune cercetarea despre ele și de ce le refuzăm. Vezi partea 5 din
[REGULI-COMUNE.md](../REGULI-COMUNE.md).
