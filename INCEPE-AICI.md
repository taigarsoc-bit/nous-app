# Începe aici

Nous e un AI care știe psihologie cu dovezi: peste 200 de legi despre cum hotărăsc oamenii, fiecare cu studiul din spate și
cu cât de sigură e. Îl folosim ca pe un filtru. Orice reclamă, postare, poză, pagină, clip sau film trece prin el înainte să
fie publicată, iar el spune ce pică, de ce și cum se repară.

La el lucrăm doi oameni. Unul îl învață pe clipuri și filme, celălalt pe reclame și produse. Ce află unul ajunge și la
celălalt, prin GitHub.

## Ce îți trebuie, o singură dată

1. **Un cont pe GitHub**, gratuit. Trimite-i numele tău de utilizator celui care ți-a dat linkul. Primești o invitație pe
   email; accept-o, ca să poți și scrie, nu doar citi.
2. **Un agent AI care poate lucra cu un repo de pe GitHub**: Claude Code, Codex, Cursor sau altul de felul ăsta. Un chat
   simplu poate citi, dar nu poate urca.

Nu trebuie să instalezi nimic și nu trebuie să știi programare. Tu vorbești, agentul face.

## Primul mesaj pentru agentul tău

Copiază-l așa cum e:

```text
Lucrează în repo-ul ăsta: https://github.com/taigarsoc-bit/nous-app (e mare, ajunge o copie cu --depth 50; ai nevoie de Node 22 sau mai nou).
Citește AGENTS.project.md și REGULI-COMUNE.md și respectă-le tot timpul.
Eu lucrez pe segmentul „reclame”. Rulează: npm run inceput -- reclame
Apoi spune-mi pe scurt, fără cuvinte tehnice: ce știe deja Nous despre reclame și cu ce începem.
```

De acum, la fiecare sesiune nouă ajunge: „Începem. Sunt pe reclame.”

## Ce îi poți cere

- „Trece reclama asta prin filtru”, apoi lipești textul, pui poza sau linkul.
- „Uite pagina produsului. Ce oprește omul să cumpere?”
- „Ce știm despre mărimea textului pe o reclamă? Dar despre emoție?”
- „Fă-mi trei variante cinstite pentru reclama asta și spune-mi pe care o testăm întâi.”
- „Am rulat două variante. A: 41 de comenzi din 2.100 de oameni. B: 25 din 2.080. Ce am învățat?”
- „Am citit asta într-o carte, la pagina 84. Pune ideea în Nous.”
- „Uite o reclamă care mi-a plăcut. Ce face și merită încercat la noi?”
- La sfârșit: „Gata pe azi, urcă tot.”

## Cum îl antrenezi

„Antrenat” înseamnă aici notițe verificate, pe care agenții le citesc la fiecare pornire. Nu se schimbă modelul AI din spate,
ci ce știe despre munca voastră. De aceea contează două lucruri:

- **să-i dai rezultate**, nu doar idei. O reclamă care a mers bine o dată e un semn. Două variante arătate în aceleași zile,
  cu cifre, pot deveni regulă;
- **să-i dai cărți și clipuri cu cap.** Agentul scrie ideea cu vorbele lui, pagina și studiul din spate. Multe cărți celebre
  povestesc studii care au căzut între timp; Nous le știe pe unele și îți spune.

Dacă ce ai aflat tu se bate cap în cap cu ce știm deja, calculatorul oprește urcarea și îți cere să alegeți: depinde de
situație, câștigă una sau faceți un test.

## Cum rămâne ordine între voi

Regulile întregi sunt în [REGULI-COMUNE.md](REGULI-COMUNE.md). Pe scurt:

- fiecare schimbă segmentul lui; ce e comun poate schimba oricare, dacă trece verificarea; regulile, doar împreună;
- când două lucruri nu se potrivesc, câștigă cel cu dovadă mai bună, nu cel mai nou și nu cel mai sigur pe el;
- tot ce se învață ajunge pe GitHub la sfârșitul sesiunii;
- convingem cu lucruri adevărate. Nous refuză graba inventată, recenziile false, costurile ascunse și promisiunile de
  sănătate, oricine i-ar cere;
- repo-ul poate fi văzut de oricine: fără nume de clienți, parole sau cifre pe care nu vrei să le vadă lumea.

Dacă primești un email de la GitHub care spune că verificarea a picat, scrie-i agentului: „Repară verificarea de pe GitHub.”

## Vrei și pagina în care pui orice?

Pagina „Nous” face aceiași pași pe ecran. Are o singură căsuță: pui un text, o poză, un link sau o întrebare, iar ea își dă
seama ce e, îl trece prin filtre și îți răspunde. Dacă ai cont în claude.ai, cere-i agentului tău Claude: „Fă-mi pagina mea din
repo-ul Nous”. O face după [laborator/PUBLICARE.md](laborator/PUBLICARE.md), cu baza ta de date, pe care o vezi doar tu.

## Ce nu face

Nu ghicește vânzări sau vizualizări. Nimeni nu poate. Îți spune ce strică sigur, ce ajută de obicei și cum afli la tine.
