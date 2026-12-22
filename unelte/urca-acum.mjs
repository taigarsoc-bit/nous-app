// O învățătură abia scrisă pleacă imediat pe GitHub, singură, fără să atingă altceva din ce lucrezi. Dacă nu se poate acum
// (fără internet, partea celuilalt, o contrazicere apărută între timp), rămâne la tine și pleacă la npm run gata.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import {
  acelasiOm,
  aduceMain,
  aleMele,
  alCui,
  comitDin,
  git,
  ramuraDeAcum,
  revino,
  setare,
  urca,
} from "./git.mjs";
import { citeste, eInvatatura, root, verifica } from "./invatat.mjs";
import { cautaPrivat, cuvintePrivate } from "./privat.mjs";

// Învățăturile din main, puse într-un dosar de probă împreună cu cea nouă: așa se vede dacă se bat cap în cap.
function laProba(dir, fisier, continut) {
  const temp = fs.mkdtempSync(path.join(os.tmpdir(), "nous-proba-"));
  const scrie = (name, text) => {
    fs.mkdirSync(path.dirname(path.join(temp, name)), { recursive: true });
    fs.writeFileSync(path.join(temp, name), text);
  };
  const nume = git(dir, ["ls-tree", "-r", "-z", "--name-only", "origin/main", "--", "invatat/"])
    .out.split("\0")
    .filter((name) => name === "invatat/segmente.json" || eInvatatura(name));
  for (const name of nume) scrie(name, `${git(dir, ["show", `origin/main:${name}`]).out}\n`);
  scrie(fisier, continut);
  return temp;
}

// Ramura de lucru primește și ea ce a intrat în main. Când are și altceva pe ea, își ține propriul commit; la npm run gata
// se unesc fără ceartă, fiindcă fișierul e același.
function siLaMine(dir, fisier, mesaj) {
  git(dir, ["add", "--", fisier], { poatePica: true });
  if (git(dir, ["merge", "--quiet", "--ff-only", "origin/main"], { poatePica: true }).ok) return;
  if (ramuraDeAcum(dir) !== "main")
    git(dir, ["commit", "--quiet", "--only", "-m", mesaj, "--", fisier], { poatePica: true });
}

export function urcaAcum({
  dir = root,
  fisier,
  titlu,
  cunoscute = null,
  azi,
  spune = console.log,
}) {
  revino(dir);
  const segment = setare(dir, "nous.segment");
  const { config } = citeste(dir);
  const cui = alCui(fisier, config);
  const laSfarsit = (motiv) => {
    spune(`${motiv} Pleacă la sfârșit, cu: npm run gata -- "ce ai făcut"`);
    return "mai-tarziu";
  };
  if (!config.segmente[segment])
    return laSfarsit("Nu știu pe ce segment lucrezi, deci n-am urcat-o încă.");
  if (cui === "amandoi" || (config.segmente[cui] && !acelasiOm(cui, segment, config)))
    return laSfarsit("E în partea celuilalt, deci așteaptă „da”-ul lui.");
  if (!git(dir, ["var", "GIT_AUTHOR_IDENT"], { poatePica: true }).ok)
    return laSfarsit("Git nu știe încă cine ești, deci n-am urcat-o.");
  const mesaj = `Am învățat: ${titlu}`;
  if (cautaPrivat(mesaj, cuvintePrivate(dir)).length)
    return laSfarsit("Titlul are ceva privat, deci n-am urcat-o.");
  const continut = fs.readFileSync(path.join(dir, fisier), "utf8");
  // Trei încercări, pentru cazul în care celălalt urcă exact acum.
  for (let incercare = 1; incercare <= 3; incercare++) {
    if (!aduceMain(dir).ok) return laSfarsit("Nu ajung acum la GitHub.");
    const temp = laProba(dir, fisier, continut);
    try {
      const nume = path.basename(fisier, ".md");
      const { greseli } = verifica(citeste(temp), { cunoscute, azi });
      const aleEi = greseli.filter((line) => line.includes(nume));
      if (aleEi.length) {
        spune("Celălalt a scris între timp ceva care nu se potrivește cu asta:");
        for (const line of aleEi.slice(0, 4)) spune(`  - ${line}`);
        return laSfarsit("N-am urcat-o. Rezolvă după REGULI-COMUNE.md, partea 3.");
      }
    } finally {
      fs.rmSync(temp, { recursive: true, force: true });
    }
    const sha = git(dir, ["hash-object", "-w", "--", fisier]).out;
    const commit = comitDin(dir, "origin/main", [{ name: fisier, mode: "100644", sha }], mesaj);
    const cum = urca(dir, commit, "main");
    if (cum === "vechi") continue;
    if (cum !== "ok") return laSfarsit("GitHub nu lasă acum scrierea direct în main.");
    aleMele(dir, commit);
    aduceMain(dir);
    siLaMine(dir, fisier, mesaj);
    spune("E pe GitHub. Celălalt o primește la următorul npm run inceput.");
    return "urcata";
  }
  return laSfarsit("Celălalt urcă întruna.");
}
