// Începutul fiecărei sesiuni: aduce ce a lucrat celălalt, te pune pe ramura ta și îți spune ce s-a învățat.
//   npm run inceput -- reclame      (sau clipuri, filme)
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import {
  aduceMain,
  alCui,
  exista,
  fisiereFataDeMain,
  git,
  nesalvate,
  ramuraDeAcum,
} from "./git.mjs";
import { citeste, contraziceri, deFolosit, root, verifica } from "./invatat.mjs";

const LA = {
  oprire: "oprirea din derulat",
  tinere: "cât stau",
  clic: "clicuri",
  comanda: "comenzi",
  incredere: "încredere",
  distribuire: "distribuiri",
  amintire: "ce țin minte",
  intelegere: "cât se înțelege",
};
const SENS = { ajuta: "ajută", strica: "strică", "nu-conteaza": "nu contează" };
export const peScurt = (nota) =>
  `${nota.titlu} (${SENS[nota.sens]} la ${LA[nota.la]}${nota.cand ? `, când: ${nota.cand}` : ""}; ${nota.dovada}; ${nota.fisier})`;

// Te pune pe ramura de lucru cu tot ce e nou în main. Nu pierde nimic nesalvat: dacă e ceva, se oprește și spune.
export function pregateste(dir, segment, spune) {
  const adus = aduceMain(dir);
  if (!adus.ok) spune(`Nu am putut lua noutățile de pe GitHub: ${adus.err}`);
  if (!exista(dir, "origin/main")) return;
  const murdare = nesalvate(dir);
  const ramura = ramuraDeAcum(dir);
  if (murdare.length) {
    spune(
      `Ai ${murdare.length} fișiere schimbate și nesalvate pe ramura „${ramura}”: ${murdare.slice(0, 6).join(", ")}${murdare.length > 6 ? "…" : ""}. Le las așa. Termină întâi cu ele: npm run gata -- "ce ai făcut"`,
    );
    return;
  }
  const lucru = `lucru/${segment}`;
  if (ramura === "main" || !ramura) {
    if (exista(dir, lucru)) git(dir, ["switch", "--quiet", lucru]);
    else git(dir, ["switch", "--quiet", "--no-track", "--create", lucru, "origin/main"]);
  }
  const unit = git(dir, ["merge", "--no-edit", "--quiet", "origin/main"], { poatePica: true });
  if (!unit.ok) {
    const fisiere = git(dir, ["diff", "--name-only", "--diff-filter=U"]).out;
    git(dir, ["merge", "--abort"], { poatePica: true });
    spune(
      `Ramura „${ramuraDeAcum(dir)}” și main au schimbat aceleași locuri${fisiere ? `: ${fisiere.split("\n").join(", ")}` : ""}. Rezolvă după REGULI-COMUNE.md, partea „Când Git spune conflict”.`,
    );
    return;
  }
  const neurcate = git(dir, ["rev-list", "--count", "origin/main..HEAD"]).out;
  spune(
    `Lucrezi pe ramura „${ramuraDeAcum(dir)}”, cu tot ce e nou în main.${neurcate !== "0" ? ` Ai ${neurcate} schimbări care nu sunt încă în main; le duce npm run gata.` : ""}`,
  );
}

function noutati(dir, segment, config, spune) {
  if (!exista(dir, "origin/main")) return;
  const cheie = "nous.vazut";
  const vazut = git(dir, ["config", "--get", cheie], { poatePica: true }).out;
  const deCand =
    vazut && exista(dir, vazut) ? [`${vazut}..origin/main`] : ["--since=7.days", "origin/main"];
  const log = git(
    dir,
    ["log", "--no-merges", "--max-count=15", "--format=%h%x09%as%x09%s", ...deCand],
    {
      poatePica: true,
    },
  ).out;
  const lines = log.split("\n").filter(Boolean);
  spune(`\nCE E NOU PE GITHUB ${vazut ? "de la ultima ta sesiune" : "în ultimele 7 zile"}`);
  if (!lines.length) spune("  nimic");
  for (const line of lines) {
    const [sha, zi, subiect] = line.split("\t");
    const fisiere = git(dir, ["show", "--name-only", "--format=", sha])
      .out.split("\n")
      .filter(Boolean);
    const cui = [...new Set(fisiere.map((name) => alCui(name, config)))].slice(0, 4).join(", ");
    spune(`  ${zi}  ${subiect}  [${cui || "—"}]`);
  }
  git(dir, ["config", cheie, git(dir, ["rev-parse", "origin/main"]).out]);
}

export function raport(date, segment, spune) {
  const active = deFolosit(date, segment);
  const parte = (titlu, notele, gol) => {
    spune(`\n${titlu}`);
    if (!notele.length) spune(`  ${gol}`);
    for (const nota of notele.slice(0, 40)) spune(`  - ${peScurt(nota)}`);
    if (notele.length > 40) spune(`  … și încă ${notele.length - 40}, în invatat/`);
  };
  parte(
    "REGULI ÎNVĂȚATE (le respecți)",
    active.filter((nota) => nota.stare === "regula"),
    "niciuna încă",
  );
  parte(
    "SEMNE (le încerci, nu le crezi)",
    active.filter((nota) => nota.stare === "semn"),
    "niciunul încă",
  );
  parte(
    "DE TESTAT",
    date.invataturi.filter(
      (nota) =>
        nota.stare === "ipoteza" && (nota.segment === segment || nota.segment === "general"),
    ),
    "nimic",
  );
  const certuri = contraziceri(date);
  if (certuri.length) {
    spune("\nSE BAT CAP ÎN CAP");
    for (const { a, b, castiga } of certuri)
      spune(
        `  - ${a.fisier} și ${b.fisier}, despre ${a.tema}${castiga ? `; câștigă ${castiga.fisier}` : ": trebuie hotărât"}`,
      );
  }
}

export function inceput({ dir = root, segment, spune = console.log }) {
  const date = citeste(dir);
  const nume = Object.keys(date.segmente);
  if (!nume.includes(segment)) {
    spune(
      `Spune pe ce lucrezi: ${nume.map((name) => `npm run inceput -- ${name}`).join("  sau  ")}`,
    );
    return false;
  }
  git(dir, ["config", "nous.segment", segment]);
  pregateste(dir, segment, spune);
  const acum = citeste(dir);
  noutati(dir, segment, acum.config, spune);
  raport(acum, segment, spune);
  const { atentii } = verifica(acum);
  if (atentii.length) {
    spune("\nDE CITIT");
    for (const line of atentii.slice(0, 5)) spune(`  - ${line}`);
  }
  const mele = fisiereFataDeMain(dir);
  if (mele.length) spune(`\nPe ramura ta, față de main: ${mele.length} fișiere schimbate.`);
  if (!fs.existsSync(path.join(dir, "invatat/.privat")))
    spune(
      "\nFă fișierul invatat/.privat, cu numele și firmele care nu au voie în repo, câte unul pe rând. Rămâne doar pe calculatorul tău.",
    );
  spune(
    `\nSEGMENTUL TĂU: ${acum.segmente[segment].nume}. Regulile: REGULI-COMUNE.md. Ce înveți scrii cu npm run invata; la sfârșit, npm run gata -- "ce ai făcut".`,
  );
  return true;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href)
  if (!inceput({ segment: process.argv[2] })) process.exitCode = 1;
