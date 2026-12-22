// Începutul fiecărei sesiuni: aduce ce a lucrat celălalt, te pune pe ramura ta și îți spune ce s-a învățat și ce așteaptă
// un „da”.
//   npm run inceput -- reclame      (sau clipuri, filme)
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import {
  acelasiOm,
  aduceMain,
  adresa,
  aleMele,
  alCui,
  exista,
  git,
  nesalvate,
  propuneri,
  ramuraDeAcum,
  revino,
  schimbari,
  setare,
} from "./git.mjs";
import {
  citeste,
  contraziceri,
  deFolosit,
  eInvatatura,
  parse,
  root,
  verifica,
} from "./invatat.mjs";
import { cate } from "./simplu.mjs";

const LA = {
  oprire: "oprirea din derulat",
  tinere: "cât stau",
  vizualizari: "la câți ajunge",
  clic: "clicuri",
  comanda: "comenzi",
  raspuns: "răspunsuri",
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
  revino(dir);
  const adus = aduceMain(dir);
  if (!adus.ok) spune(`Nu am putut lua noutățile de pe GitHub: ${adus.err}`);
  if (!exista(dir, "origin/main")) return;
  const murdare = nesalvate(dir);
  const ramura = ramuraDeAcum(dir);
  if (murdare.length) {
    spune(
      `Ai ${cate(murdare.length, "fișier schimbat și nesalvat", "fișiere schimbate și nesalvate")} pe ramura „${ramura}”: ${murdare.slice(0, 6).join(", ")}${murdare.length > 6 ? "…" : ""}. Le las așa. Termină întâi cu ele: npm run gata -- "ce ai făcut"`,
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
  const ramase = schimbari(dir, "origin/main", "HEAD").length;
  spune(
    `Lucrezi pe ramura „${ramuraDeAcum(dir)}”, cu tot ce e nou în main.${ramase ? ` Ai ${cate(ramase, "fișier care nu e încă în main; îl duce", "fișiere care nu sunt încă în main; le duce")} npm run gata.` : ""}`,
  );
}

// Ce a ajuns în main de când te-ai uitat ultima oară: ce s-a lucrat și ce învățături au apărut. Ce s-a arătat nu se mai
// arată a doua oară. `titlu` lipsește la sfârșitul sesiunii: acolo se vorbește doar dacă e ceva nou.
export function noutati(dir, config, spune, titlu) {
  if (!exista(dir, "origin/main")) return;
  const vazut = setare(dir, "nous.vazut");
  const acum = git(dir, ["rev-parse", "origin/main"]).out;
  setare(dir, "nous.vazut", acum);
  if (!vazut || !exista(dir, vazut)) {
    const { out } = git(dir, ["rev-list", "--count", "--no-merges", "--since=7.days", acum]);
    if (titlu)
      spune(
        `\nPRIMA TA SESIUNE AICI. În ultimele 7 zile au intrat în main ${cate(Number(out), "schimbare", "schimbări")}; de acum îți spun la fiecare început ce a apărut.`,
      );
    return;
  }
  // Unirile făcute de unelte nu spun nimic; un „Acceptat: …” spune că celălalt a zis da.
  const mele = aleMele(dir);
  const lines = git(dir, ["log", "--format=%H%x09%as%x09%s", `${vazut}..${acum}`])
    .out.split("\n")
    .filter((line) => line && !/\tMerge (?:remote-tracking )?branch /.test(line))
    .filter((line) => !mele.has(line.split("\t")[0]));
  if (!titlu && !lines.length) return;
  spune(`\n${titlu ?? "ÎNTRE TIMP, CELĂLALT A URCAT PE GITHUB"}`);
  if (!lines.length) spune("  nimic");
  for (const line of lines.slice(0, 15)) {
    const [sha, zi, subiect] = line.split("\t");
    const fisiere = git(dir, ["show", "-m", "--first-parent", "--name-only", "--format=", sha])
      .out.split("\n")
      .filter(Boolean);
    const cui = [...new Set(fisiere.map((name) => alCui(name, config)))].slice(0, 4).join(", ");
    spune(`  ${zi}  ${subiect}  [${cui.replace("amandoi", "de amândoi") || "—"}]`);
  }
  if (lines.length > 15) spune(`  … și încă ${lines.length - 15}`);
  const scriseAici = new Set(
    [...mele].flatMap((sha) =>
      git(dir, ["show", "--name-only", "--format=", sha], { poatePica: true }).out.split("\n"),
    ),
  );
  const note = schimbari(dir, vazut, acum, "invatat/")
    .filter(({ name, sters }) => !sters && eInvatatura(name) && !scriseAici.has(name))
    .map(({ sha }) => parse(git(dir, ["cat-file", "blob", sha]).out))
    .filter((nota) => nota.titlu);
  if (note.length) spune("  Ce s-a învățat:");
  for (const nota of note.slice(0, 15)) spune(`    - [${nota.stare}] ${nota.titlu}`);
}

// Ce a propus fiecare în partea comună sau în partea celuilalt și așteaptă răspuns.
export function propunerile(dir, segment, config, spune) {
  const toate = propuneri(dir);
  const deLaCelalalt = toate.filter((item) => !acelasiOm(item.segment, segment, config));
  const aleMele = toate.filter((item) => !deLaCelalalt.includes(item));
  const unde = (item) =>
    `  - ${item.zi}  „${item.subiect}” schimbă ${item.fisiere.slice(0, 6).join(", ")}${item.fisiere.length > 6 ? "…" : ""}`;
  if (deLaCelalalt.length) {
    spune(
      "\nAȘTEAPTĂ „DA”-UL OMULUI TĂU\n  Arată-i ce se schimbă și întreabă-l; nu hotărî tu în locul lui.",
    );
    for (const item of deLaCelalalt) {
      const link = adresa(dir) && `${adresa(dir)}/compare/main...${item.ramura}`;
      spune(
        `${unde(item)}\n      vezi: git diff origin/main...${item.ref}${link ? `   sau   ${link}` : ""}\n      dacă zice da: npm run gata -- --accept ${item.ramura}\n      dacă zice nu: îi scrie celuilalt de ce; o retrage el`,
      );
    }
  }
  if (aleMele.length) {
    spune("\nAȘTEAPTĂ „DA”-UL CELUILALT");
    for (const item of aleMele)
      spune(`${unde(item)}\n      te-ai răzgândit: npm run gata -- --retrag ${item.ramura}`);
  }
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
    spune("\nSPUN LUCRURI DIFERITE");
    for (const { a, b, castiga, exceptie } of certuri)
      spune(
        `  - ${a.fisier} și ${b.fisier}, despre ${a.tema}${exceptie ? `; ${exceptie.fisier} e excepția, când: ${exceptie.cand}` : castiga ? `; câștigă ${castiga.fisier}` : ": trebuie hotărât"}`,
      );
  }
}

// Ce a rămas în dosarul de lucru de data trecută. Nu e pe GitHub, deci nimeni altcineva nu știe de el.
function inLucru(dir, spune) {
  const lucru = path.join(dir, "lucru");
  if (!fs.existsSync(lucru)) return;
  const fisiere = fs
    .readdirSync(lucru, { recursive: true, withFileTypes: true })
    .filter((item) => item.isFile() && !item.name.startsWith("."))
    .map((item) => path.join(item.parentPath ?? item.path, item.name))
    .map((file) => ({ name: path.relative(dir, file), cand: fs.statSync(file).mtime }))
    .sort((a, b) => b.cand - a.cand);
  if (!fisiere.length) return;
  spune("\nÎN LUCRU, doar pe calculatorul ăsta:");
  for (const { name, cand } of fisiere.slice(0, 8))
    spune(`  - ${name} (${cand.toISOString().slice(0, 10)})`);
  if (fisiere.length > 8) spune(`  … și încă ${fisiere.length - 8}`);
}

function primaData(dir, spune) {
  if (fs.existsSync(path.join(dir, "invatat/.privat"))) return;
  const email = setare(dir, "user.email");
  spune(
    "\nO SINGURĂ DATĂ\n  - Întreabă-ți omul ce nume nu au voie să apară în repo (al lui, al firmei, al magazinului, ale clienților) și scrie-le în invatat/.privat, câte unul pe rând. Fișierul rămâne doar pe calculatorul lui. Dacă nu vrea să spună, lucrează mai departe, dar fii tu atent: verificarea nu poate căuta ce nu știe.",
  );
  if (email && !/noreply/.test(email))
    spune(
      `  - Adresa ${email} se va vedea în istoricul public al repo-ului. Dacă omul nu vrea asta, GitHub îi dă una ascunsă la Settings, Emails; o pui cu git config user.email "adresa ascunsă".`,
    );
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
  setare(dir, "nous.segment", segment);
  pregateste(dir, segment, spune);
  const acum = citeste(dir);
  noutati(dir, acum.config, spune, "CE E NOU PE GITHUB de la ultima ta sesiune");
  if (exista(dir, "origin/main")) propunerile(dir, segment, acum.config, spune);
  raport(acum, segment, spune);
  const { atentii } = verifica(acum);
  if (atentii.length) {
    spune("\nDE CITIT");
    for (const line of atentii.slice(0, 5)) spune(`  - ${line}`);
    if (atentii.length > 5) spune(`  … și încă ${atentii.length - 5}: npm run verifica -- --scurt`);
  }
  inLucru(dir, spune);
  primaData(dir, spune);
  spune(
    `\nSEGMENTUL TĂU: ${acum.segmente[segment].nume}. Regulile: REGULI-COMUNE.md. Ce afli scrii cu npm run invata; la sfârșit, npm run gata -- "ce ai făcut".`,
  );
  return true;
}

// Ce poate folosi din prima zi cineva care abia vine: câte știe Nous și cum se caută.
async function ceStie(segment) {
  const { fromPage, refa } = await import("../laborator/construieste.mjs");
  const { legileDeAcum } = await import("./legi.mjs");
  // Paginile și atlasul de pe disc țin pasul cu ce s-a adus acum de pe GitHub.
  await refa({ spune: () => {} });
  const [meta, fel, pentru] = {
    clipuri: ["G_META", "clip", "clipuri"],
    filme: ["Y_META", "film", "filme"],
    reclame: ["R_META", "reclama-imagine", "reclame, produse și pagini"],
  }[segment];
  const reguli = Object.keys(fromPage([meta])[meta]).length;
  const legi = (await legileDeAcum()).length;
  const cercetare = fs
    .readdirSync(path.join(root, "reclame/cercetare"))
    .filter((name) => name.endsWith(".md") && name !== "README.md").length;
  return `CE ȘTIE NOUS DEJA: ${cate(reguli, "regulă", "reguli")} în filtrul pentru ${pentru}, ${cate(legi, "lege", "legi")} de psihologie și ${cate(cercetare, "pagină", "pagini")} de cercetare despre reclame, fiecare cu dovada ei.
  Cauți: npm run cauta -- cuvinte
  Treci ceva prin filtru: npm run filtru -- ${fel} lucru/text.txt   (pașii: reclame/FILTRU.md)`;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const segment = process.argv[2];
  try {
    if (inceput({ segment })) console.log(`\n${await ceStie(segment)}`);
    else process.exitCode = 1;
  } catch (error) {
    console.log(`M-am oprit la mijloc: ${error.message}\nNimic din ce ai lucrat nu s-a pierdut.`);
    process.exitCode = 1;
  }
}
