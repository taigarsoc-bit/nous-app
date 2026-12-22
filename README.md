# Nous

AI-ul nostru pe psihologie. Trece prin el orice faci: o reclamă, o postare, o poză, o pagină, un clip, un film, un mesaj, o
ofertă. El îți spune ce nu e bine și de ce, ce merge, cum o scrii mai bine și cât de sigur e, cu studiul din spate. Nu
ghicește vânzări sau vizualizări; nimeni nu poate.

**Ești om? Nu ai nimic de citit aici.** Dă-i linkul ăsta lui Claude și spune-i ce vrei să faceți.

## Pentru Claude, sau alt agent, căruia omul i-a dat doar linkul ăsta

Omul tău vrea să lucreze cu tine la Nous. Pregătește tu totul. Nu-l trimite să citească ghiduri și nu-i da comenzi de rulat.

1. **Ia repo-ul, mereu în același loc:** `git clone --depth 50 https://github.com/taigarsoc-bit/nous-app ~/nous-app`. Dacă
   dosarul e deja acolo, intri în el și nu mai iei altă copie: poate are lucruri care n-au urcat încă. Într-o sesiune din cloud,
   leagă-l întâi de sesiune, cu drept de scriere, dacă ai o unealtă pentru asta. Îți trebuie Git și Node 22; dacă lipsesc, le
   pui tu.
2. **Rulează `npm run inceput`** în dosarul lui. Află singur cine e omul, pe ce lucrează și dacă ce învață poate ajunge pe
   GitHub. Dacă lipsește ceva, îți spune exact ce faci tu și ce mesaj îi dai lui.
3. **Citește `AGENTS.project.md` și `REGULI-COMUNE.md`** și lucrează după ele de acum încolo.
4. **Spune-i în două-trei fraze simple că ești gata** și ce îți poate cere: „trece reclama asta prin filtru”, „adaugă asta”, „fă
   research pe asta”, „învață din cartea asta”, „de ce nu merge postarea mea?”. Dacă `inceput` ți-a dat o vorbă de la celălalt,
   începi cu ea. Dacă omul ți-a dat deja ceva de făcut, odată cu linkul, fă întâi aia.

Nu ai terminal, ești într-un chat obișnuit? Atunci nu poți face pașii de mai sus. Spune-i omului doar atât: „Deschide în Claude
partea Code și lipește acolo același link.”

## Ce e pe aici

La Nous lucrăm doi oameni, fiecare cu Claude al lui. Ce învață unul ajunge singur și la celălalt.

- [Ce a învățat până acum](invatat/README.md) și [cum învață din orice îi dai](invatat/DA-I-ORICE.md)
- [Filtrul prin care trece orice](reclame/FILTRU.md), cu [cercetarea din spate](reclame/cercetare/README.md)
- [Regulile după care lucrăm amândoi](REGULI-COMUNE.md)
- [Laboratorul cu butoane](laborator/README.md)
- Skill-ul, ca să treacă prin Nous și ce faci în alte sesiuni: `/plugin install nous --marketplace taigarsoc-bit/nous-app`

Pentru construirea aplicației, agenții au `AGENTS.md`.
