// O învățătură abia scrisă pleacă imediat pe GitHub, singură, fără să atingă altceva din ce lucrezi. Dacă nu se poate acum
// (fără internet, partea celuilalt, o contrazicere apărută între timp), rămâne la tine și pleacă la npm run gata.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import {
  aduceMain,
  aleMele,
  alCui,
  altRepo,
  capul,
  comitDin,
  DE_CE_NU,
  git,
  lacat,
  laJumatate,
  ramuraDeAcum,
  raspunsul,
  revino,
  setare,
  urca,
} from "./git.mjs";
import { citeste, eInvatatura, root, verifica } from "./invatat.mjs";
import { identitate } from "./istoric.mjs";
import { cautaPrivat, cuvintePrivate, FARA_LISTA } from "./privat.mjs";

// Învățăturile din main, puse într-un dosar de probă împreună cu cea nouă: așa se vede dacă se bat cap în cap.
function laProba(dir, noi, main) {
  const temp = fs.mkdtempSync(path.join(os.tmpdir(), "nous-proba-"));
  const scrie = (name, text) => {
    fs.mkdirSync(path.dirname(path.join(temp, name)), { recursive: true });
    fs.writeFileSync(path.join(temp, name), text);
  };
  const nume = git(dir, ["ls-tree", "-r", "-z", "--name-only", main, "--", "invatat/"])
    .out.split("\0")
    .filter((name) => name === "invatat/segmente.json" || eInvatatura(name));
  for (const name of nume) scrie(name, `${git(dir, ["show", `${main}:${name}`]).out}\n`);
  for (const { name, text } of noi) scrie(name, text);
  return temp;
}

// Ramura de lucru primește și ea ce a intrat în main. Când are și altceva pe ea, își ține propriul commit; la npm run gata
// se unesc fără ceartă, fiindcă fișierul e același.
function siLaMine(dir, fisiere, mesaj) {
  git(dir, ["add", "--", ...fisiere], { poatePica: true });
  if (git(dir, ["merge", "--quiet", "--ff-only", "origin/main"], { poatePica: true }).ok) return;
  if (ramuraDeAcum(dir) !== "main")
    git(dir, ["commit", "--quiet", "--only", "-m", mesaj, "--", ...fisiere], { poatePica: true });
}

// `cu` = hotărârile scrise odată cu ea, când se bate cu alta la egalitate.
export function urcaAcum({ dir = root, spune = console.log, ...nota }) {
  const laSfarsit = (motiv) => {
    spune(`${motiv} Pleacă la sfârșit, cu: npm run gata -- "ce ai făcut"`);
    return "mai-tarziu";
  };
  const descuie = lacat(dir);
  if (!descuie) return laSfarsit("Altă sesiune verifică chiar acum în dosarul ăsta.");
  try {
    return urcarea({ dir, spune, laSfarsit, ...nota });
  } finally {
    descuie();
  }
}

function urcarea({ dir, fisier, cu = [], titlu, cunoscute = null, azi, spune, laSfarsit }) {
  if (laJumatate(dir, "npm run gata")) return laSfarsit("Ai o unire neterminată.");
  revino(dir);
  const segment = setare(dir, "nous.segment");
  const { config } = citeste(dir);
  const cui = alCui(fisier, config);
  if (!config.segmente[segment])
    return laSfarsit("Nu știu pe ce segment lucrezi, deci n-am urcat-o încă.");
  // O învățătură se adaugă, nu șterge nimic: are voie și în partea celuilalt.
  if (cui === "amandoi") return laSfarsit("E în partea comună, deci așteaptă „da”-ul celuilalt.");
  const strain = altRepo(dir, config);
  if (strain) return laSfarsit(strain);
  const private_ = cuvintePrivate(dir);
  if (!private_) return laSfarsit(`N-am urcat-o încă: ${FARA_LISTA}.`);
  const cine = identitate(dir, config.segmente[segment].om, private_);
  if (cine) spune(cine);
  const mesaj = `Am învățat: ${titlu}`;
  const noi = [fisier, ...cu].map((name) => ({
    name,
    text: fs.readFileSync(path.join(dir, name), "utf8"),
  }));
  const deUrcat = noi.map(({ name, text }) => `${name}\n${text}`).join("\n");
  if (cautaPrivat(`${mesaj}\n${deUrcat}`, private_).length)
    return laSfarsit("Are ceva privat în ea, deci n-am urcat-o.");
  // Trei încercări, pentru cazul în care celălalt urcă exact acum.
  for (let incercare = 1; incercare <= 3; incercare++) {
    const adus = aduceMain(dir);
    if (!adus.ok) return laSfarsit(DE_CE_NU[raspunsul(adus.err)] ?? "Nu ajung acum la GitHub.");
    const peste = capul(dir, "origin/main");
    const temp = laProba(dir, noi, peste);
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
    const schimbate = noi.map(({ name }) => ({
      name,
      mode: "100644",
      sha: git(dir, ["hash-object", "-w", "--", name]).out,
    }));
    const commit = comitDin(dir, peste, schimbate, mesaj);
    const cum = urca(dir, commit, "main");
    if (cum === "vechi") continue;
    if (cum !== "ok")
      return laSfarsit(
        (cum !== "interzis" && DE_CE_NU[cum]) || "GitHub nu lasă acum scrierea direct în main.",
      );
    aleMele(dir, commit);
    aduceMain(dir);
    siLaMine(
      dir,
      noi.map(({ name }) => name),
      mesaj,
    );
    spune("E pe GitHub. Celălalt o primește la următorul npm run inceput.");
    return "urcata";
  }
  return laSfarsit("Celălalt urcă întruna.");
}
