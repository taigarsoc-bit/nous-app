# Laboratorul clipurilor

Pagina care verifică un clip scurt, un film lung de YouTube sau un text vorbit înainte să-l publici și îl compară, după
publicare, cu cifrele lui reale. A pornit din Nous și folosește atlasul lui: aceleași legi psihologice, cu aceleași
studii și același statut (ține, efect mic, contestat, mort la replicare). Statutul nu e copiat, ci socotit cu regula din
`src/lib/nous/protocol.ts`; studiile fără un număr de oameni citit au eticheta „fără N”, ca în aplicație.

## Ce face la un clip scurt

1. Se uită la cadrele clipului și citește textul.
2. Verifică regulile generale: unele numărate din text, altele citite de Claude. Fiecare are eticheta dovezii și sursa
   (vezi [REGULI.md](REGULI.md)).
3. Trece textul prin toate legile din atlasul Nous, una câte una, și spune care lucrează, care lipsește și care e folosită
   într-un fel de evitat.
4. Dă sfaturi în ordinea dovezii și rescrie textul, cu schimbările marcate.
5. Simulează 100 de spectatori. Sunt personaje inventate, nu oameni reali, și nu intră în nicio decizie până nu trec
   verificarea pe clipurile vechi.
6. După ce vin cifrele reale, își verifică singur propriile predicții și schimbă ponderile doar când dovada trece pragul.

## Ce face la un film lung

Primește scriptul cu titlurile capitolelor pe rânduri separate (merge și înainte de filmare) și, dacă le ai, filmul gata
și coperta.

1. Împarte filmul în capitole, socotește minutele și verifică regulile numărate din text.
2. Face harta filmului: întrebarea care îl ține, unde vine răspunsul, ce rămâne deschis după fiecare capitol, ce detalii
   sunt puse și plătite, ce se poate tăia.
3. Trece filmul prin aceleași legi din atlas.
4. Scoate lista faptelor de verificat și cifrele din script care nu se leagă între ele. Unde e disponibilă căutarea pe
   internet, le caută pe cele riscante și pune linkurile găsite. O sursă se socotește doar dacă linkul ei e dintre paginile
   găsite la căutare; altfel faptul rămâne de verificat. Doar o astfel de sursă poate pune în textul nou o cifră sau un nume
   care nu erau în script, iar locul se vede deasupra textului, cu linkul de deschis înainte de înregistrare.
5. Îmbunătățește textul prin schimbări, tăieturi și adăugiri. Ce nu atinge rămâne literă cu literă, cu tot cu notele de
   imagine și numele celor care vorbesc. O schimbare care aduce cifre, nume sau citate care nu erau în script, amestecă
   vorbele a doi oameni sau scoate întrebarea mare e respinsă de pagină.
6. Propune trei titluri cu coperta lor, se uită la coperta ta la mărimea de pe telefon și pregătește capitolele pentru
   descriere.
7. După publicare primește cifrele de la YouTube și arată unde cade linia de retenție și ce se aude acolo.
8. Spune ce n-a ieșit. Un răspuns al lui Claude oprit la mijloc se păstrează, dar pagina scrie că e incomplet, iar
   reluarea cere doar pașii neterminați; la fapte și la verificarea schimbărilor, doar restul lor. Sfaturile se refac numai
   dacă fuseseră făcute fără hartă, fără regulile citite sau fără psihologie. Schimbările deja acceptate rămân.
9. Nu pierde ce era. Înainte ca un film să fie scris peste, analiza lui, chiar oprită la jumătate, se păstrează cu scriptul
   ei. Dacă o reanaliză se oprește pe drum, rezultatele dinainte țin locul celor care n-au venit și sunt însemnate, dar
   numai dacă laboratorul împarte textul în propoziții la fel ca atunci: altfel o schimbare veche ar cădea în altă parte.

Analiza se salvează pe parcurs: dacă pagina se închide, se continuă de unde a rămas. O reanalizare care nu merge până la
capăt nu șterge ce era, iar analizele mai vechi se pot deschide din pagină.

Filmele stau separat de clipuri și nu intră în statisticile lor. Regulile pentru filme sunt, cele mai multe, practică:
care contează se vede abia din cifrele filmelor publicate (de la 6 în sus).

Nicio unealtă nu ghicește vizualizările, iar laboratorul o spune peste tot.

## Ce e în dosar

| Fișier               | Ce e                                                                                                  |
| -------------------- | ----------------------------------------------------------------------------------------------------- |
| `pagina/`            | pagina, pe bucăți: `comun/` (ce folosesc toate), `clipuri/`, `filme/`; ordinea lor e în `ordine.json` |
| `verificare.py`      | verificarea zilnică: pune cifrele reale lângă predicții și pregătește schimbările de ponderi          |
| `SARCINA-ZILNICA.md` | instrucțiunile sesiunii programate care rulează `verificare.py`                                       |
| `construieste.mjs`   | leagă pagina la un loc, scoate atlasul din `src/lib/nous` și scrie `REGULI.md`                        |
| `REGULI.md`          | toate regulile, cu dovada și sursa lor (făcut automat)                                                |
| `teste/`             | testele; `pagina.mjs` rulează pagina în browser cu un Claude de probă                                 |
| `gata/`              | fișierele de pus în claude.ai, făcute de `npm run laborator` (nu stau în Git)                         |

Pagina din aplicație (`public/laborator/`) se face și ea singură la `npm run dev` și `npm run build` și nu stă în Git. Așa,
doi oameni care schimbă pagina în același timp nu se ciocnesc în fișiere făcute automat.

## Comenzi

```sh
npm run laborator                 # leagă pagina, atlasul și lista de reguli
npm run laborator -- --check      # doar spune dacă lista de reguli nu mai e la zi
npm run test:laborator            # testele fără browser
node laborator/teste/pagina.mjs   # pagina în browser, cap-coadă (are nevoie de Playwright și Chromium)
```

Bucățile paginii se lipesc într-un singur script, deci se văd una pe alta: un nume nu poate fi folosit de două ori. Un
test găsește numele lipsă sau dublate și spune în ce bucată sunt.

## Unde merge

- **Din aplicația Nous**, la `/laborator/index.html`: regulile numărate din text, cadrele din video și atlasul. Aici nu
  există Claude, nici bază de date, deci pagina ascunde tot ce are nevoie de ele și spune că nimic nu se salvează.
- **Ca artefact în claude.ai**: totul. Pagina folosește acolo capabilitățile `db`, `sample` (cu imagini și căutare pe
  internet), `assets`, `user`, `ui` și, opțional, conectorul vidIQ. Se pun toate fișierele din `gata/`, cu numele lor.

Baza de date din artefact are colecțiile `clips`, `films`, `analyses`, `weights`, `meta`, `calibration`, `reviews`,
`proposals`, `loop`, `tests`, `changelog` și `selfchecks`. Un laborator gol își face singur ponderile de început.

### Setările unui laborator

Pagina e aceeași pentru oricine. Ce ține de un singur creator stă în baza lui, iar un laborator gol merge fără ele:

- `meta/current.lab.series`: seriile de clipuri aduse din afară, `[{ source, name, note }]`; apar ca filtre la Istoric.
- `meta/current.lab.signature`: fraze repetate dinadins în fiecare clip. Oricum, o frază care apare în cel puțin trei
  clipuri vechi e socotită semnătură, nu copiere.
- `meta/current.lab.checkFrom`: de la ce zi verifică `verificare.py` clipurile. Fără ea, verifică doar clipurile analizate
  în laborator.
- `meta/current.lab.testSource`: pe ce serie se citesc probele deschise. Fără ea, pe clipurile analizate în laborator.
- `loop/<id>.check`: cum se verifică singur un punct din buclă, de exemplu
  `{ what: "cuvinte", min: 170, max: 250, label: "170–250 de cuvinte" }`. `what` poate fi `cuvinte`, `adresare`,
  `fara-bara` sau `fata`.
- `clips/<id>.noStats: true`: scoate un clip din toate calculele.

## Ce nu e aici

Repo-ul e public, deci nu pune aici cifrele clipurilor, scripturi nepublicate, linkul artefactului sau chei. Datele stau
doar în baza de date a artefactului.

## Reguli de cinste

- Nu se inventează cifre, studii, oameni sau rezultate.
- Un clip e un semn, nu o dovadă; pragurile sunt corectate pentru câte comparații se fac.
- Statisticile din pagină și din `verificare.py` trebuie să dea exact același rezultat. Dacă schimbi una, schimbi și pe
  cealaltă; un test le compară.
- Nicio schimbare de ponderi nu se șterge: fiecare are etichetă, dată, dovadă și poate fi anulată.
