// Începutul fiecărei sesiuni: aduce ce a lucrat celălalt, te pune pe ramura ta și îți spune ce s-a învățat și ce așteaptă
// un „da”. Segmentul îl știe de data trecută sau după contul de GitHub; dacă nu, îl cere.
//   npm run inceput
//   npm run inceput -- reclame      (sau clipuri, filme)
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { accesul, contul, segmentulLui } from "./acces.mjs";
import {
  acelasiOm,
  aduceMain,
  adresa,
  aleMele,
  alCui,
  altRepo,
  cuprinde,
  DE_CE_NU,
  deCeNuSUnit,
  exista,
  git,
  lacat,
  laJumatate,
  nesalvate,
  OCUPAT,
  ramuraDeAcum,
  raspunsul,
  renunta,
  revino,
  schimbari,
  setare,
} from "./git.mjs";
import {
  citeste,
  contraziceri,
  CUM_COMBINI,
  deCombinat,
  deFolosit,
  deTestat,
  eInvatatura,
  parse,
  root,
  verifica,
} from "./invatat.mjs";
import { identitate } from "./istoric.mjs";
import { CUM_LISTA, cuvintePrivate } from "./privat.mjs";
import { lasate, propuneri, refuzate } from "./propuneri.mjs";
import { vorbaLasata } from "./salut.mjs";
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
  "nu-se-stie": "ce anume, nu se știe încă",
};
const SENS = {
  ajuta: "ajută",
  strica: "strică",
  "nu-conteaza": "nu contează",
  depinde: "depinde",
};
export const peScurt = (nota) =>
  `${nota.titlu} (${SENS[nota.sens]} la ${LA[nota.la]}${nota.cand ? `, când: ${nota.cand}` : ""}; ${nota.dovada}; ${nota.fisier})`;

// Te pune pe ramura de lucru cu tot ce e nou în main. Nu pierde nimic nesalvat: dacă e ceva, se oprește și spune. Întoarce
// dacă a ajuns la GitHub: fără asta, nu se poate spune ce e nou.
export function pregateste(dir, segment, spune) {
  const comanda = `npm run inceput -- ${segment}`;
  const jumatate = laJumatate(dir, comanda);
  if (jumatate) {
    spune(`REZOLVĂ ASTA ÎNTÂI\n  ${jumatate}`);
    return aduceMain(dir).ok;
  }
  revino(dir);
  const adus = aduceMain(dir);
  if (!adus.ok)
    spune(
      `Nu am putut lua noutățile. ${DE_CE_NU[raspunsul(adus.err)] ?? `GitHub a răspuns: ${adus.err}`}`,
    );
  if (!exista(dir, "origin/main")) return adus.ok;
  const murdare = nesalvate(dir);
  const ramura = ramuraDeAcum(dir);
  if (murdare.length) {
    spune(
      `Ai ${cate(murdare.length, "fișier schimbat și nesalvat", "fișiere schimbate și nesalvate")} ${ramura ? `pe ramura „${ramura}”` : "între ramuri"}: ${murdare.slice(0, 6).join(", ")}${murdare.length > 6 ? "…" : ""}. Le las așa. Termină întâi cu ele: npm run gata -- "ce ai făcut"`,
    );
    return adus.ok;
  }
  if (["main", ""].includes(ramura)) peRamuraDeLucru(dir, segment, spune);
  const unit = git(dir, ["merge", "--no-edit", "--quiet", "origin/main"], { poatePica: true });
  if (!unit.ok) {
    const fisiere = git(dir, ["diff", "--name-only", "--diff-filter=U"]).out;
    renunta(dir);
    spune(
      fisiere
        ? `Ramura „${ramuraDeAcum(dir)}” și main au schimbat aceleași locuri: ${fisiere.split("\n").join(", ")}. Rezolvă după REGULI-COMUNE.md, partea „Când Git spune conflict”.`
        : deCeNuSUnit(unit.err),
    );
    return adus.ok;
  }
  const ramase = schimbari(dir, "origin/main", "HEAD").length;
  spune(
    `Lucrezi pe ramura „${ramuraDeAcum(dir)}”, cu ${adus.ok ? "tot ce e nou în main" : `ce era în main la ultima legătură cu GitHub (${git(dir, ["log", "-1", "--format=%as", "origin/main"]).out})`}.${ramase ? ` Ai ${cate(ramase, "fișier care nu e încă în main; îl duce", "fișiere care nu sunt încă în main; le duce")} npm run gata.` : ""}`,
  );
  return adus.ok;
}

// Munca stă pe o ramură a ei. Ce era deja salvat pe main sau între ramuri vine cu ea, altfel ar rămâne uitat acolo.
function peRamuraDeLucru(dir, segment, spune) {
  const lucru = `lucru/${segment}`;
  const alta = `${lucru}-${new Date().toISOString().slice(0, 19).replace(/\D/g, "")}`;
  const noua = exista(dir, lucru) ? alta : lucru;
  if (!cuprinde(dir, "HEAD", "origin/main")) {
    git(dir, ["switch", "--quiet", "--no-track", "--create", noua]);
    spune(
      `Aveai ceva salvat direct pe main sau între ramuri; l-am adus pe ramura „${noua}”, ca să nu se piardă.`,
    );
  } else if (
    !exista(dir, lucru) ||
    // Ramura poate fi deschisă deja în altă copie („git worktree”).
    !git(dir, ["switch", "--quiet", lucru], { poatePica: true }).ok
  )
    git(dir, ["switch", "--quiet", "--no-track", "--create", noua, "origin/main"]);
}

// Ce a rămas pe alte ramuri ale acestui calculator și n-a ajuns în main.
export function spuneLasate(dir, spune) {
  const alte = lasate(dir);
  if (!alte.length) return;
  spune("\nA RĂMAS PE ALTE RAMURI DE AICI, iar în main nu e (poate lucrează altă sesiune la ele)");
  for (const { ramura, zi, subiect, fisiere } of alte.slice(0, 8))
    spune(
      `  - ${ramura}, ${zi}: „${subiect}”, ${cate(fisiere.length, "fișier", "fișiere")}. O aduci aici cu git merge ${ramura}`,
    );
  if (alte.length > 8) spune(`  … și încă ${alte.length - 8}`);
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
  const nu = refuzate(dir);
  if (nu.length) spune("\nNU S-A PRIMIT, deci în main e tot varianta veche");
  for (const { subiect, zi, copie } of nu)
    spune(
      `  - ${zi}  „${subiect}”: propunerea nu mai e pe GitHub. Întreabă-l pe celălalt de ce. Textul tău e pe ramura ${copie}: îl vezi cu git diff origin/main...${copie}`,
    );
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
  parte("DE TESTAT", deTestat(date, segment), "nimic");
  const certuri = contraziceri(date).filter(({ exceptie, castiga }) => exceptie || castiga);
  if (certuri.length) {
    spune("\nSPUN LUCRURI DIFERITE, dar se știe care când");
    for (const { a, b, castiga, exceptie } of certuri)
      spune(
        `  - ${a.fisier} și ${b.fisier}, despre ${a.tema}${exceptie ? `; ${exceptie.fisier} e excepția, când: ${exceptie.cand}` : `; câștigă ${castiga.fisier}, are dovada mai bună`}`,
      );
  }
  const combinate = deCombinat(date);
  if (combinate.length) {
    spune(`\nDE COMBINAT DE TINE, AGENTULE\n  La fiecare: ${CUM_COMBINI}.`);
    for (const { tema, note, peDos } of combinate.slice(0, 8))
      spune(
        `  - ${tema}${peDos ? ", spun pe dos" : ""}:\n${note.map((nota) => `      „${nota.titlu}” (${nota.stare}, ${nota.dovada})`).join("\n")}\n      --combina ${note.map(({ id }) => id).join(",")}`,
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

// Numele care nu au voie în repo se scriu o singură dată, la început: până atunci, uneltele nu urcă nimic.
function primaData(dir, spune) {
  if (!cuvintePrivate(dir))
    spune(
      `\nÎNTREABĂ-L UN SINGUR LUCRU, altfel nu se urcă nimic\n  - „Ce nume să nu apară niciodată la vedere: al tău, al firmei, ale clienților?” Răspunsul îl scrii tu: ${CUM_LISTA}. Fișierul rămâne doar pe calculatorul ăsta. Într-o sesiune din cloud, unde fiecare copie e nouă, numele pot sta în variabila NOUS_PRIVAT din setările mediului, despărțite prin punct și virgulă.`,
    );
}

export function inceput({ dir = root, segment, spune = console.log }) {
  const descuie = lacat(dir);
  if (!descuie) {
    spune(OCUPAT);
    return false;
  }
  try {
    return deschide(dir, segment, spune);
  } finally {
    descuie();
  }
}
function deschide(dir, cerut, spune) {
  const date = citeste(dir);
  const nume = Object.keys(date.segmente);
  const segment = cerut ?? (setare(dir, "nous.segment") || segmentulLui(date.config, contul(dir)));
  if (!nume.includes(segment)) {
    spune(
      `Nu știu pe ce lucrează omul tău. Întreabă-l o dată: „Clipuri și filme sau reclame și produse?”, apoi: ${nume.map((name) => `npm run inceput -- ${name}`).join("  sau  ")}`,
    );
    return false;
  }
  setare(dir, "nous.segment", segment);
  const vorba = vorbaLasata(
    dir,
    date.invataturi.some((nota) => nota.segment === segment),
  );
  if (vorba)
    spune(
      `CELĂLALT I-A LĂSAT O VORBĂ, doar pentru prima dată. Începe primul tău mesaj cu ea, cuvânt cu cuvânt, apoi spune-i ce poate cere:\n\n${vorba}\n`,
    );
  // Înainte de orice unire: fără un nume, Git nu poate salva, iar cu cel adevărat l-ar arăta tuturor.
  const cine = identitate(dir, date.segmente[segment].om, cuvintePrivate(dir) ?? []);
  const legat = pregateste(dir, segment, spune);
  const acum = citeste(dir);
  const strain = altRepo(dir, acum.config);
  if (strain) spune(`\nREZOLVĂ ASTA ÎNTÂI\n  ${strain}`);
  if (legat && exista(dir, "origin/main")) {
    noutati(dir, acum.config, spune, "CE E NOU PE GITHUB de la ultima ta sesiune");
    propunerile(dir, segment, acum.config, spune);
    spuneLasate(dir, spune);
  }
  raport(acum, segment, spune);
  const { atentii } = verifica(acum);
  if (atentii.length) {
    spune("\nDE CITIT");
    for (const line of atentii.slice(0, 5)) spune(`  - ${line}`);
    if (atentii.length > 5) spune(`  … și încă ${atentii.length - 5}: npm run verifica -- --scurt`);
  }
  inLucru(dir, spune);
  if (cine) spune(`\n${cine}`);
  primaData(dir, spune);
  if (legat && !strain) accesul(dir, acum.config, spune);
  spune(
    `\nSEGMENTUL OMULUI TĂU: ${acum.segmente[segment].nume}. Regulile: REGULI-COMUNE.md. Ce afli scrii cu npm run invata; la sfârșit, npm run gata -- "ce ai făcut".`,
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
  try {
    if (inceput({ segment: process.argv[2] }))
      console.log(`\n${await ceStie(setare(root, "nous.segment"))}`);
    else process.exitCode = 1;
  } catch (error) {
    console.log(`M-am oprit la mijloc: ${error.message}\nNimic din ce ai lucrat nu s-a pierdut.`);
    process.exitCode = 1;
  }
}
