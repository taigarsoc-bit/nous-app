# Nous pe calculatorul tău

Aceeași pagină, aceleași legi, același chat. Răspunsurile le scrie un AI instalat la tine, deci nimic din ce scrii nu pleacă
de pe calculator, nu plătești nimic pe întrebare și merge și fără internet.

## Pornirea, prima dată

**Întâi dezarhivează.** Dacă ai primit Nous într-o arhivă (un fișier cu fermoar pe el), apasă pe ea cu butonul din dreapta, alege
„Extract All” (sau „Extrageți tot”) și lucrează din dosarul care apare. Pune-l unde vrei: pe Desktop, în Documente, pe alt disc.

**1. Instalează Node** (programul care ține pagina). Intră pe [nodejs.org](https://nodejs.org), apasă butonul **LTS**,
deschide fișierul descărcat și apasă „Next” până la capăt.

**2. Instalează AI-ul.** Intră pe [ollama.com](https://ollama.com/download), descarcă-l și instalează-l. Apoi vezi câtă
memorie are placa video: apasă Ctrl + Shift + Esc, intră la „Performance”, apoi „GPU”, și citește „Dedicated GPU memory”.
Deschide meniul Start, scrie `cmd`, apasă Enter. În fereastra neagră care apare scrie comanda de pe rândul tău și apasă Enter:

| Memoria plăcii video    | Comanda                  | Cât descarcă | Cum merge                                  |
| ----------------------- | ------------------------ | ------------ | ------------------------------------------ |
| 24 GB sau mai mult      | `ollama pull gemma4:31b` | 20 GB        | cel mai bine la română                     |
| 12 sau 16 GB            | `ollama pull gemma4:12b` | 8 GB         | bine; alegerea bună pentru cei mai mulți   |
| 8 GB                    | `ollama pull gemma4:e4b` | 7 GB         | bine la întrebări scurte și texte mici     |
| sub 8 GB sau fără placă | `ollama pull gemma4:e4b` | 7 GB         | merge, dar foarte încet: minute la răspuns |

Se descarcă o singură dată. Când se termină, poți închide fereastra. Lasă Ollama să se actualizeze când te întreabă. Alege doar nume fără „cloud”: acelea trimit textul pe
internet.

**3. Pornește Nous.** Dublu clic pe **`porneste.cmd`** (pe Mac sau Linux: `porneste.sh`). Windows ascunde de obicei sfârșitul
numelor: atunci îl vezi scris doar „porneste”, cu o rotiță pe el. Dacă apare un ecran albastru, „Windows v-a protejat PC-ul”, apasă
„Mai multe informații”, apoi „Rulează oricum”; la fel dacă te întreabă „Run?”. Se deschide singur în browser. Cât lucrezi, lasă
deschisă și fereastra neagră; când o închizi, se oprește și Nous.

Data viitoare faci doar pasul 3.

## Cât de bun e AI-ul pe care l-ai ales

Dublu clic pe **`proba.cmd`**. Îi pune șase întrebări la care Nous știe deja răspunsul bun, apoi spune câte a nimerit, dacă a
inventat vreo lege și cât a durat fiecare. Fă-o o dată după ce instalezi un model și ori de câte ori vrei să-l schimbi: așa
alegi după ce poate la tine, nu după reclama lui.

## Ce e diferit față de varianta din claude.ai

- Un AI de pe calculator e mai mic. Scrie bine lucruri scurte și întrebări obișnuite; la o campanie întreagă sau la un film
  lung se vede că nu e Claude. Când îți pare slab un răspuns, cere-l încă o dată sau pune textul în Nous-ul din claude.ai.
- E mai încet. Primul răspuns ține cel mai mult, fiindcă AI-ul se încarcă în memorie. Fără o placă video bună, o întrebare ține
  câteva minute, iar un text sau un plan, care se fac din trei-patru cereri, poate ține și un sfert de oră. Lasă pagina deschisă și
  întoarce-te; ce e gata se păstrează.
- Un film lung are nevoie de o placă video bună sau de Nous-ul din claude.ai: cererile lui sunt mari.
- Legile, ce e la zi, socotelile, verificarea cifrelor și „Pregătit de publicare” merg la fel, fiindcă nu le face AI-ul.
- Fără niciun AI instalat, pagina tot merge: găsește legile și lucrurile la zi, numără și socotește.
- Căutarea pe internet nu există aici.

## Unde stă ce faci

În dosarul **`date`**, lângă Nous: discuțiile, analizele, pozele, ce ține minte despre tine. Copiază dosarul acela undeva din când
în când și ai o copie de rezervă. Nimeni altcineva nu îl vede.

## Când vine o variantă nouă

Dezarhivezi noul Nous peste cel vechi. Dosarul `date` și fișierul `setari.json` rămân ale tale.

## Setări, dacă vrei

Copiază `setari.exemplu.json` cu numele `setari.json` și schimbă ce ai nevoie:

| Rândul        | Ce face                                                                                                  |
| ------------- | -------------------------------------------------------------------------------------------------------- |
| `model`       | numele modelului, cum îl arată comanda `ollama list`; gol = îl alege Nous pe cel mai bun dintre ale tale |
| `loc`         | câte „cuvinte” ține minte deodată (16384 e bine); mai mic, dacă se umple memoria                         |
| `gandeste`    | `true` = se gândește mai mult înainte să răspundă; e mai bun și mult mai încet                           |
| `temperatura` | 0,3 e așezat; 0,7 e mai jucăuș                                                                           |
| `scurt`       | `true` = AI-ul primește doar legile potrivite, ca să răspundă repede; `false` = le primește pe toate     |
| `port`        | adresa din browser: `http://127.0.0.1:8123`                                                              |
| `adresa`      | alt program de AI decât Ollama: LM Studio (`http://127.0.0.1:1234`), Jan, llama.cpp                      |

## Dacă nu merge

- **„Lipsește Node”**: fă pasul 1, apoi pornește din nou.
- **Pagina spune că nu are AI**: Ollama nu e pornit sau nu are niciun model. Fă pasul 2 și reîncarcă pagina.
- **Fereastra neagră se deschide și se închide la loc**: dosarul nu e dezarhivat sau Node nu e instalat. Vezi începutul paginii.
- **E foarte încet sau se blochează**: modelul nu mai încape pe placa video. Ia-l pe cel mai mic din tabel și închide
  celelalte programe. În fereastra neagră, `ollama ps` trebuie să arate „100% GPU”. Pe un calculator fără placă video bună arată și
  „CPU”: atunci e normal să fie încet.
- **Portul e ocupat**: Nous ia singur următorul; adresa bună e cea scrisă în fereastra neagră.

## Pentru alte programe cu AI

În dosarul `cunostinte` sunt aceleași lucruri, ca documente: legile, cu întrebările la care răspunde fiecare, ce e la zi, regulile,
lecțiile, loviturile de scris și ce poți cere (`ce-poti-cere.md`). Le poți încărca
în orice program care știe să citească documente (Open WebUI, AnythingLLM, LM Studio). `prompt-de-sistem.md` îi spune cum să
vorbească, `Modelfile` face din el un model Ollama cu numele „nous”, iar `date/*.json` sunt pentru programe.

Cât e pornit Nous, orice alt program de pe calculator îi poate cere ce i-ai cere tu în căsuță: un plan de postări, o campanie, mesajele
magazinului, socoteala unei oferte, un text. Trimite `{"mesaj":"…"}` la `POST /api/chat` și primește răspunsul întreg, cu textele gata de
copiat puse separat și cu lista a ce mai e de completat. Ține cont și de ce ai scris la „Despre tine”. Ce se poate trimite și ce vine
înapoi scrie la începutul fișierului `chat.mjs`. Pentru un text care doar trebuie trecut prin filtre e `POST /api/trece`, în `trece.mjs`.
Amândouă răspund numai de pe calculatorul tău și fac pe rând ce li se cere.
