# Nous, în orice sesiune Claude

Când Claude face ceva pentru oameni (o postare, o reclamă, o poză, un clip, o pagină, un mesaj, o ofertă, un discurs), Nous vine
singur la sfârșit, înainte să primești lucrul. Găsește unde l-ar pierde pe om, scrie trei variante care pornesc din locuri diferite
ale minții, lasă trei „oameni” obosiți cu telefonul în mână (tot agenți, nu oameni adevărați) să aleagă fără să știe care e a cui,
și îți dă varianta finală cu un singur rând: ce a schimbat și ce face asta cu omul care o vede. La cod, calcule și acte tace.

- `agents/nous.md` schimbă lucrul; `agents/omul.md` alege orb.
- `nous.sh treaba` face de la zero ce știe chatul din pagină: idei, un plan de postări, o campanie, mesajele magazinului, clipuri
  dintr-o vorbire lungă, socoteala unei oferte. Claude din sesiune răspunde la întrebările lui, iar cine alege nu știe cine a scris.
  Întrebările și răspunsurile stau pe calculator, în dosarul de fișiere trecătoare; cele mai vechi de o săptămână se șterg la
  următoarea treabă.
- `skills/nous/` are pașii și `nous.sh`, care aduce singur Nous la zi de pe GitHub: legile, arsenalul, filtrele.
- `hooks/` îi spune lui Claude la început că Nous e pornit și verifică o dată, la sfârșit, că a trecut pe acolo.

Nu publică, nu trimite și nu programează nimic, nu inventează fapte și nu cheltuie credite fără să întrebe. Originalul rămâne lângă
varianta nouă.

**Ca să-l ai în toate sesiunile tale**, spune-i lui Claude: „Vreau Nous în toate sesiunile mele.” Apeși o dată și rămâne în contul
tău. Merge de la următoarea sesiune pornită.

Pentru agent: pe calculatorul omului, unealta `SavePlugin` cu dosarul ăsta. Dintr-o sesiune din cloud, îl faci fișier și i-l
trimiți, iar el apasă „Save plugin” pe cardul fișierului:

```sh
cd unelte/skill-nous && zip -qr /tmp/nous.plugin . -x "*.DS_Store"
```

Ce ține doar de omul tău (pagina lui, numele care nu au voie în repo) pui înainte, într-o copie, în `skills/nous/personal.md`.
Fișierul ăla nu ajunge niciodată aici.
