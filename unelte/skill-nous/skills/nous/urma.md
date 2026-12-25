# După ce lucrul e gata

Citești fișierul ăsta doar dacă omul are `personal.md` sau îți dă ceva de ținut minte.

## Lasă urmă

Dacă `personal.md` îți dă pagina omului și ai uneltele pentru artefacte (`ArtifactData` sau `db_write`), scrie acolo un
document nou în colecția `treceri`. Omul le vede în pagină, la „Ce a trecut”, când vrea el:

```json
{
  "data": "2026-12-22T14:30:00Z",
  "fel": "postare",
  "nume": "Postarea cu rucsacul",
  "de_unde": "sesiunea de reclame",
  "inainte": "textul de dinainte sau ce se vedea în poză",
  "varianta": "varianta nouă, întreagă",
  "prinde": {
    "t": "La „Urci scările ca un jongler” se vede pe el, cu brațele pline",
    "lege": "concret"
  },
  "stiut": [
    "„Cel mai bun de pe piață”: ți se poate cere dovada și poți lua amendă. Dacă e deja pusă, schimb-o și acolo."
  ],
  "ramane": { "acum": "un rucsac redus cu 40%", "nou": "pâinea în spate, mâinile libere" },
  "cap": [
    {
      "la": "„Rucsac premium de oraș”",
      "ce": "încearcă să și-l închipuie și nu vede nimic anume",
      "fiindca": "„premium” nu spune din ce e, cât încape sau cum arată",
      "lege": "concret",
      "nou": "vede pâinea și laptele venind în spate"
    }
  ],
  "bun": ["„de pe site” îi arată unde să meargă"],
  "mai_tare": ["Câți litri are?"]
}
```

`cap` are cel mult cinci pași, în ordine. La un pas pui `"nou"` = ce i se întâmplă acolo cu varianta nouă; dacă trebuie să facă omul
ceva (o poză, o filmare), adaugi `"mana": true` și scrii un îndemn; la ce lucra deja, `"bine": true` și ce păstrează. `stiut` lipsește
dacă nu risca nimic.

## Ține minte

Când omul îți spune ce a mers, îți dă cifre, o carte, un clip sau hotărăște ceva despre cum lucrează, asta e de învățat.

- **Dacă poți scrie în repo**: iei o copie de lucru (`git clone --depth 50 https://github.com/taigarsoc-bit/nous-app ~/nous-app`,
  sau intri în ea dacă e deja acolo), apoi `npm run inceput` și `npm run invata`, după `invatat/README.md` și
  `invatat/DA-I-ORICE.md`. Ce scrii urcă singur pe GitHub și ajunge și la celălalt om.
- **Dacă nu poți**, dar ai pagina omului: un document în colecția `sesiuni`, cu `pe_scurt`, `text`, `segment`,
  `cat_de_sigur`, `hotarare: "da"` (doar dacă omul a spus da), `data`, `de_unde`. Pleacă în repo la următoarea aducere la zi.
- **Altfel**, spune-i omului ce ar fi de ținut minte, ca să-l dea mai departe.

Repo-ul e public. Nu intră în el nume de oameni sau de firme, adrese, telefoane, linkuri private, cifre pe care omul nu vrea
să le vadă lumea, texte nepublicate sau bucăți din cărți. Dacă Nous știe deja ceva despre același lucru, chiar și pe dos,
nu-l pune pe om să aleagă: le combini tu într-una singură, mai bună, după `invatat/DA-I-ORICE.md`. O lege și un studiu care
ține câștigă în fața unei păreri (`REGULI-COMUNE.md`, partea 3).
