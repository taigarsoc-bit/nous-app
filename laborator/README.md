# Laboratorul clipurilor

Pagina care verifică un clip scurt (sau un text vorbit) înainte să-l postezi și îl compară, după postare, cu cifrele
lui reale. A pornit din Nous și folosește atlasul lui: aceleași legi psihologice, cu aceleași studii și același statut
(ține, efect mic, contestat, mort la replicare).

## Ce face

1. Se uită la cadrele clipului și citește textul.
2. Verifică regulile generale: unele numărate din text, altele citite de Claude. Fiecare are eticheta dovezii și sursa
   (vezi [REGULI.md](REGULI.md)).
3. Trece textul prin toate legile din atlasul Nous, una câte una, și spune care lucrează, care lipsește și care e folosită
   într-un fel de evitat.
4. Dă sfaturi în ordinea dovezii și rescrie textul, cu schimbările marcate.
5. Simulează 100 de spectatori. Sunt personaje inventate, nu oameni reali, și nu intră în nicio decizie până nu trec
   verificarea pe clipurile vechi.
6. După ce vin cifrele reale, își verifică singur propriile predicții și schimbă ponderile doar când dovada trece pragul.

Nicio unealtă nu ghicește vizualizările, iar laboratorul o spune peste tot.

## Ce e în dosar

| Fișier | Ce e |
| --- | --- |
| `laborator.html` | pagina întreagă (HTML, CSS și JavaScript, fără pași de compilare) |
| `verificare.py` | verificarea zilnică: pune cifrele reale lângă predicții și pregătește schimbările de ponderi |
| `SARCINA-ZILNICA.md` | instrucțiunile sesiunii programate care rulează `verificare.py` |
| `construieste.mjs` | scoate atlasul din `src/lib/nous` și face `public/laborator/` și `REGULI.md` |
| `REGULI.md` | toate regulile, cu dovada și sursa lor (făcut automat) |
| `teste/` | testele regulilor numărate din text și ale fișierelor făcute automat |

## Comenzi

```sh
npm run laborator             # reface atlasul, pagina publică și lista de reguli
npm run laborator -- --check  # doar spune dacă ceva nu mai e la zi
npm run test:laborator        # testele
```

După orice schimbare în `src/lib/nous` sau în `laborator.html`, rulează `npm run laborator`. Testele pică dacă uiți.

## Unde merge

- **Din aplicația Nous**, la `/laborator/index.html`: regulile numărate din text și atlasul. Aici nu există Claude, nici
  bază de date, deci restul pașilor sunt săriți și pagina o spune.
- **Ca artefact în claude.ai**: totul. Pagina folosește acolo capabilitățile `db`, `sample` (cu imagini), `assets`,
  `user`, `ui` și, opțional, conectorul vidIQ. Se publică `laborator.html` ca `index.html`, împreună cu
  `nous_atlas.json` și `verificare.py`.

Baza de date din artefact are colecțiile `clips`, `analyses`, `weights`, `meta`, `calibration`, `reviews`,
`proposals`, `loop`, `tests`, `changelog` și `selfchecks`. Un laborator gol își face singur ponderile de început.

## Ce nu e aici

Repo-ul e public, deci nu pune aici cifrele clipurilor, scripturi nepublicate, linkul artefactului sau chei. Datele stau
doar în baza de date a artefactului.

## Reguli de cinste

- Nu se inventează cifre, studii, oameni sau rezultate.
- Un clip e un semn, nu o dovadă; pragurile sunt corectate pentru câte comparații se fac.
- Statisticile din pagină și din `verificare.py` trebuie să dea exact același rezultat. Dacă schimbi una, schimbi și pe
  cealaltă.
- Nicio schimbare de ponderi nu se șterge: fiecare are etichetă, dată, dovadă și poate fi anulată.
