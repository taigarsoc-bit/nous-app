# Începe aici

Nous e un AI care știe psihologie cu dovezi: peste 200 de legi despre cum hotărăsc oamenii, aproape fiecare cu studiul
din spate și toate cu cât de sigure sunt. Îl folosim ca pe un filtru. Orice reclamă, postare, poză, pagină, clip sau
film trece prin el înainte să fie publicată, iar el spune ce pică, de ce și cum se repară.

La el lucrăm doi oameni. Unul îl învață pe clipuri și filme, celălalt pe reclame și produse. Ce află unul ajunge și la
celălalt, prin GitHub: locul unde stă dosarul comun al lui Nous. Dosarul se numește „repo”, iar varianta lui bună, cea pe
care o primesc amândoi, se numește „main”.

## Ce îți trebuie, o singură dată

1. **Un cont pe GitHub**, gratuit. Trimite-i numele tău de utilizator celui care ți-a dat linkul. Primești o invitație pe
   email; accept-o, ca să poți și scrie, nu doar citi. Nu apăsa „Fork” pe pagina repo-ului: ți-ar face un dosar separat, pe
   care celălalt nu-l vede.
2. **Un agent AI care poate lucra cu un repo de pe GitHub**: Claude Code, Codex, Cursor sau altul de felul ăsta. Un chat
   simplu poate citi, dar nu poate urca.
3. **Agentul conectat la contul tău de GitHub.** Fără asta învață, dar nu poate urca nimic. În aplicația lui, caută GitHub la
   setări și apasă „conectează”. Dacă lucrezi pe calculatorul tău, cere-i: „Conectează-te la contul meu de GitHub” și urmezi
   ce îți arată.

Nu trebuie să știi programare. Tu vorbești, agentul face. Pe calculatorul tău are nevoie de două programe gratuite, Git și
Node 22; dacă lipsesc, îi spui să le instaleze. În varianta din browser sunt deja acolo.

## Primul mesaj pentru agentul tău

Copiază-l așa cum e:

```text
Lucrează în repo-ul ăsta: https://github.com/taigarsoc-bit/nous-app (e mare, ajunge o copie cu --depth 50; ai nevoie de Node 22 sau mai nou).
Citește AGENTS.project.md și REGULI-COMUNE.md și respectă-le tot timpul.
Verifică întâi că ești conectat la contul meu de GitHub și că poți urca în repo; dacă nu, spune-mi ce să apăs.
Eu lucrez pe segmentul „reclame”. Rulează: npm run inceput -- reclame
Întreabă-mă ce nume nu au voie să apară în repo (al meu, al firmei, ale clienților) și pune-le unde îți spune unealta.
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

- **să-i dai rezultate**, nu doar idei. O reclamă care a mers bine o dată e o idee de încercat. De câteva ori, e un semn.
  Două variante arătate în aceleași zile, cu destule comenzi, pot deveni regulă;
- **să-i dai orice crezi că îl face mai bun**: cărți, clipuri, articole, notițe de la cursuri, capturi cu cifre. Îi spui
  „Învață din asta”. Agentul scrie ideile cu vorbele lui, cu pagina și studiul din spate. Multe cărți celebre povestesc
  studii care au căzut între timp; Nous le știe pe unele și îți spune.

Dacă ce ai aflat tu spune pe dos decât ce a scris celălalt despre aceeași temă, calculatorul oprește urcarea și îți cere să
alegeți: depinde de situație, câștigă una sau faceți un test. Când doar seamănă, ți le arată una lângă alta, iar agentul îți
spune. Legea și regulile platformelor câștigă mereu, orice cifre ar ieși.

## Cum rămâne ordine între voi

Regulile întregi sunt în [REGULI-COMUNE.md](REGULI-COMUNE.md). Pe scurt:

- fiecare schimbă segmentul lui; ce e comun poate schimba oricare, dacă trece verificarea; regulile, doar împreună;
- când două lucruri nu se potrivesc, câștigă cel cu dovadă mai bună, nu cel mai nou și nu cel mai sigur pe el;
- ce se învață urcă pe GitHub pe loc, iar celălalt îl primește la următoarea lui sesiune;
- convingem cu lucruri adevărate. Nous refuză graba inventată, recenziile false, costurile ascunse și promisiunile de
  sănătate, oricine i-ar cere;
- repo-ul poate fi văzut de oricine: fără nume de clienți, parole sau cifre pe care nu vrei să le vadă lumea. Nici tu nu
  apari cu numele: în istoric scrie „om 1” sau „om 2”.

Dacă primești un email de la GitHub care spune că verificarea a picat, scrie-i agentului: „Repară verificarea de pe GitHub.”

## Dacă nu merge ceva

- **„Agentul tău nu e conectat la contul tău de GitHub”**: pasul 3 de mai sus.
- **„GitHub nu te lasă să scrii în repo”**: n-ai acceptat încă invitația sau agentul e conectat cu alt cont.
- **„Copia asta e legată de alt repo”**: s-a făcut un „Fork”. Agentul o leagă de repo-ul comun cu comanda din mesaj.
- **„Încă nu urc nimic: nu știu ce nume nu au voie în repo”**: spune-i agentului numele tău, al firmei și al clienților de
  care vorbiți, sau „niciunul”.
- **Orice altceva**: spune-i agentului „Nu pierde nimic și spune-mi pe înțelesul meu ce s-a întâmplat”. Ce ai lucrat e salvat
  la tine; uneltele nu șterg munca nimănui.

## Skill-ul: Nous în orice sesiune

Ca să treacă prin Nous tot ce faci, nu doar ce lucrezi în repo-ul ăsta, îl pui o singură dată în contul tău de Claude. Îi
scrii agentului, din repo:

```text
Salvează în contul meu de Claude plugin-ul din unelte/skill-nous.
```

În Claude Code merge și direct: `/plugin install nous --marketplace taigarsoc-bit/nous-app`.

De atunci, în sesiunile noi, un text, o poză, o reclamă sau o pagină trece singură prin legi înainte să ajungă la tine. Poți
și să-i spui: „Trece asta prin Nous”, „Ce știe Nous despre prețuri?”, „Ține minte asta în Nous”.

## Vrei și pagina cu butoane?

„Laboratorul clipurilor” face aceiași pași pe ecran, cu un singur buton: clip, film, reclamă, produs sau pagină. Dacă ai cont
în claude.ai, cere-i agentului tău Claude: „Fă-mi laboratorul meu din repo-ul Nous”. Îl face după
[laborator/PUBLICARE.md](laborator/PUBLICARE.md), cu baza ta de date, pe care o vezi doar tu.

## Ce nu face

Nu ghicește vânzări sau vizualizări. Nimeni nu poate. Îți spune ce strică sigur, ce ajută de obicei și cum afli la tine.
