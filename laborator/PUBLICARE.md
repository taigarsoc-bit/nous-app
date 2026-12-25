# Pagina ta „Nous”, în claude.ai

Pentru agentul Claude care îi face omului lui pagina: o căsuță în care pune orice și din care primește un răspuns. Fiecare om
are pagina lui, cu baza lui de date. Nimeni nu vede ce e în a celuilalt; comune sunt doar regulile și învățăturile din repo.

Ai nevoie de un cont în claude.ai și de uneltele pentru artefacte: `Artifact` în Claude Code sau conectorul de artefacte.
Alți agenți (Codex, Cursor) nu pot face pasul ăsta, dar pot face tot restul din repo.

## Prima dată

1. `npm run laborator`. În `laborator/gata/` apar cinci fișiere: `index.html`, `nous_atlas.json` (legile), `invatat.json`
   (învățăturile), `lazi.json` (ce e la zi: legea, rețelele, reclamele, uneltele) și `verificare.py`.
2. Fă un artefact nou din toate cinci, cu numele lor neschimbate (pagina le caută după nume). Titlul: „Nous”. Rămâne
   privat.
3. Declară ce are voie pagina să folosească:

   ```json
   {
     "db": {
       "rules": [{ "path": "discutii", "read": "owner", "write": "owner" }]
     },
     "sample": { "images": true, "webSearch": true },
     "assets": {},
     "user": {},
     "ui": { "claims": "all" }
   }
   ```

   Regula de la `db` ține discuțiile numai la el: în ele scrie ce a tastat, cu prețuri, costuri și încasări. Fără ea, oricine are
   linkul și cont le poate citi. O pagină mai veche are nevoie de aceeași regulă, declarată o dată.

   Dacă omul are conectorul vidIQ și vrea să analizeze clipuri după link, adaugă
   `"mcp": { "servers": [{ "server": "vidIQ", "tools": ["vidiq_watch_shortform_content", "vidiq_job_poll"] }] }`. Fără el,
   merge tot restul.

4. Dă-i omului linkul, doar lui. Nu-l scrie în repo.
5. Roagă-l să pună ceva scurt în căsuță și să apese „Trimite”. La prima apăsare claude.ai îi cere voie să folosească limitele
   lui de Claude. Apoi citește baza: trebuie să fi apărut documentul analizei și cel al discuției. Dacă nu poți vedea pagina,
   spune ce nu ai verificat.

Baza pornește goală și pagina își face singură ponderile de început. Setările care țin de un singur creator sunt explicate
în [README.md](README.md), la „Setările unui laborator”; nu sunt obligatorii.

## Când apare ceva nou în repo

1. `npm run inceput -- SEGMENT`, apoi `npm run laborator`.
2. Citește întâi ce versiune e în claude.ai. Dacă a schimbat cineva pagina direct acolo, adu întâi schimbarea în
   `laborator/pagina/`, altfel se pierde.
3. Urcă din nou cele cinci fișiere, peste cele vechi, cu versiunea citită. Ce ai declarat rămâne cum era. Titlul
   e „Nous”; dacă pagina lui se numește încă „Laboratorul clipurilor”, schimbă-l acum.
4. Datele nu se ating: analizele, cifrele, discuțiile și istoricul rămân.
5. Spune-i omului ce s-a schimbat, pe înțelesul lui.

## Verificarea zilnică

E doar pentru clipuri și filme deja publicate, cu cifre în bază. Instrucțiunile sunt în
[SARCINA-ZILNICA.md](SARCINA-ZILNICA.md).

## Ce nu faci

- Nu faci pagina publică fără să-i spui omului ce înseamnă: ce e comun în bază (analizele, cifrele clipurilor, ce așteaptă să
  fie învățat) poate fi citit de oricine are linkul și cont. Numai la el rămân discuțiile, dacă ai pus regula de mai sus, și ce e
  în `data/users/<el>/`: carnetul, probele, „Doar pentru mine”.
- Nu copiezi baza unuia în laboratorul celuilalt și nu pui în repo ce e în ea.
- Nu scrii chei sau parole în pagină.
