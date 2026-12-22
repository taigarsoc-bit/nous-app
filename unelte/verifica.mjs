// Verifică tot ce contează înainte să ajungă la celălalt. Rulare:
//   npm run verifica                    tot: învățăturile, legile, datele private, testele, tipurile
//   npm run verifica -- --scurt         doar primele trei (o secundă)
//   npm run verifica -- --fata-de REF   compară legile cu versiunea REF (altfel, cu main de pe GitHub)
import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { fromPage } from "../laborator/construieste.mjs";
import { exista, FARA_PROGRAME, git, nesalvate } from "./git.mjs";
import { citeste, root, verifica as verificaInvataturile, zileDeLa } from "./invatat.mjs";
import { legileDeAcum, legileDin, verificaLegile } from "./legi.mjs";
import { cautaPrivat, cuvintePrivate } from "./privat.mjs";
import { cate } from "./simplu.mjs";

// Regulile despre care se poate scrie o învățătură: legile din atlas și regulile din laborator.
export function cunoscute(legi) {
  const { G_META, Y_META, R_META } = fromPage(["G_META", "Y_META", "R_META"]);
  const toate = {
    lege: legi.map((lege) => lege.id),
    clip: Object.keys(G_META),
    film: Object.keys(Y_META),
    reclama: Object.keys(R_META),
  };
  return Object.fromEntries(
    Object.entries(toate).flatMap(([fel, ids]) => ids.map((id) => [`${fel}:${id}`, true])),
  );
}

// Legile și regulile platformelor se schimbă; după șase luni se deschid din nou.
function citiriVechi(azi = new Date().toISOString().slice(0, 10)) {
  const { R_META } = fromPage(["R_META"]);
  const vechi = Object.entries(R_META).filter(
    ([, rule]) => rule.citit && zileDeLa(rule.citit, azi) > 180,
  );
  return vechi.length
    ? [
        `regulile ${vechi.map(([id]) => id).join(", ")} din filtrul de reclame au fost citite acum peste șase luni: deschide din nou linkurile și schimbă ziua din „citit”`,
      ]
    : [];
}

function deComparat(cerut) {
  // La o ramură nouă, GitHub dă numai zerouri: atunci se compară tot cu main.
  if (cerut && !/^0+$/.test(cerut) && exista(root, cerut)) return cerut;
  if (!exista(root, "origin/main")) return exista(root, "HEAD~1") ? "HEAD~1" : null;
  const comun = git(root, ["merge-base", "HEAD", "origin/main"], { poatePica: true }).out;
  if (!comun) return "origin/main";
  const curat = !nesalvate(root).length;
  return curat && comun === git(root, ["rev-parse", "HEAD"]).out && exista(root, "HEAD~1")
    ? "HEAD~1"
    : comun;
}

const FARA_TEXT =
  /\.(png|jpe?g|webp|gif|ico|avif|heic|psd|woff2?|ttf|mp[34]|mov|webm|wav|pdf|zip|docx|xlsx|pptx|lock)$|package-lock\.json$/i;
const MARE = 5e6;
// Repo-ul are aici exemple de chei și căi, ca să le poată căuta.
const CU_EXEMPLE = /^unelte\/(privat\.mjs|teste\/)|^\.grok\/|^AGENTS\.md$/;

const necunoscute = () =>
  git(root, ["ls-files", "--others", "--exclude-standard", ...FARA_PROGRAME])
    .out.split("\n")
    .filter(Boolean);
const marime = (name) => fs.statSync(path.join(root, name), { throwIfNoEntry: false })?.size ?? 0;

// Repo-ul se descarcă întreg de fiecare: filmele și pozele mari îl îngreunează pentru totdeauna.
function preaMari(fataDe) {
  const schimbate = fataDe
    ? git(root, ["diff", "--name-only", "--diff-filter=AM", fataDe, ...FARA_PROGRAME]).out
    : "";
  return [...new Set([...schimbate.split("\n").filter(Boolean), ...necunoscute()])]
    .filter((name) => marime(name) >= MARE)
    .map(
      (name) => `${name} are ${Math.round(marime(name) / 1e6)} MB: micșoreaz-o sau pune un link`,
    );
}

// Rândurile adăugate față de versiunea de comparat, pe fișiere, plus fișierele noi încă nesalvate.
function randuriNoi(fataDe) {
  const noi = new Map();
  if (fataDe) {
    let fisier = null;
    const { out } = git(root, [
      "diff",
      "--unified=0",
      "--no-color",
      "--no-ext-diff",
      fataDe,
      ...FARA_PROGRAME,
    ]);
    for (const line of out.split("\n")) {
      if (line.startsWith("+++ "))
        fisier = line === "+++ /dev/null" ? null : line.slice(6).trimEnd();
      else if (line.startsWith("+") && fisier)
        noi.set(fisier, [...(noi.get(fisier) ?? []), line.slice(1)]);
    }
  }
  for (const line of necunoscute())
    if (!FARA_TEXT.test(line) && marime(line) < MARE)
      noi.set(line, [fs.readFileSync(path.join(root, line), "utf8")]);
  return [...noi].filter(([name]) => !FARA_TEXT.test(name) && !CU_EXEMPLE.test(name));
}

function ruleaza(command, args) {
  return new Promise((resolve) => {
    const child = spawn(command, args, { cwd: root });
    let out = "";
    child.stdout.on("data", (chunk) => (out += chunk));
    child.stderr.on("data", (chunk) => (out += chunk));
    child.on("error", (error) => resolve({ ok: false, out: error.message }));
    child.on("close", (code) => resolve({ ok: code === 0, out }));
  });
}
const testePicate = (out) => {
  const lines = out
    .split("\n")
    .filter((line) => /^\s*not ok|error:|'.*' !== |^\s+\+ |^\s+- /.test(line));
  return (lines.length ? lines : out.split("\n").slice(-15))
    .slice(0, 20)
    .map((line) => line.trim());
};
const teste = async (...files) => {
  const run = await ruleaza(process.execPath, ["--test", ...files]);
  return run.ok ? [] : testePicate(run.out);
};

// Dacă legile sau pagina nici măcar nu se pot citi, nu are rost să se verifice restul.
async function deCitit() {
  try {
    const legi = await legileDeAcum();
    return { legi, stiute: cunoscute(legi) };
  } catch (error) {
    return { stricat: `nu se poate citi: ${error.message}` };
  }
}

export async function verificaTot({ scurt = false, fataDe = null } = {}) {
  const base = deComparat(fataDe);
  const date = citeste();
  const { legi, stiute, stricat } = await deCitit();
  if (stricat)
    return {
      parti: [["Legile din Nous sau regulile din pagină", [stricat]]],
      atentii: [],
      invataturi: date.invataturi.length,
      legi: 0,
    };
  const { greseli, atentii } = verificaInvataturile(date, { cunoscute: stiute });
  const inainte = base ? await legileDin(base) : null;
  const private_ = cuvintePrivate();
  if (!private_ && !process.env.CI)
    atentii.push(
      "lipsește invatat/.privat, deci nu pot căuta numele care nu au voie în repo; întreabă-l pe om care sunt",
    );
  const ascunse = randuriNoi(base).flatMap(([name, lines]) =>
    cautaPrivat(lines.join("\n"), private_).map((ce) => `${name} are ${ce}`),
  );
  const parti = [
    ["Învățăturile și hotărârile", greseli],
    ["Legile din Nous", verificaLegile(legi, date.decizii, inainte)],
    ["Nimic privat", ascunse],
    ["Nimic prea mare", preaMari(base)],
  ];
  if (!scurt)
    parti.push(
      ...(await Promise.all([
        teste("laborator/teste/*.test.mjs").then((bad) => ["Laboratorul", bad]),
        teste("unelte/teste/*.test.mjs").then((bad) => ["Uneltele", bad]),
        ruleaza(process.execPath, ["unelte/teste-nous.mjs"]).then((run) => [
          "Agentul Nous",
          run.ok ? [] : testePicate(run.out),
        ]),
        ruleaza(process.execPath, ["node_modules/typescript/bin/tsc", "--noEmit"]).then((run) => [
          "Codul aplicației",
          run.ok ? [] : run.out.split("\n").filter(Boolean).slice(0, 15),
        ]),
      ])),
    );
  return {
    parti,
    atentii: [...atentii, ...citiriVechi()],
    fataDe: base,
    invataturi: date.invataturi.length,
    legi: legi.length,
  };
}

export function spune({ parti, atentii, invataturi, legi }, log = console.log) {
  for (const [nume, rele] of parti) {
    log(`${rele.length ? "DE REPARAT" : "bine      "}  ${nume}`);
    for (const line of rele) log(`              - ${line}`);
  }
  if (atentii.length) {
    log("\nDe citit (nu opresc nimic):");
    for (const line of atentii) log(`  - ${line}`);
  }
  const bine = parti.every(([, rele]) => !rele.length);
  log(
    `\n${cate(invataturi, "învățătură", "învățături")}, ${cate(legi, "lege", "legi")}. ${bine ? "Totul se leagă." : "Repară ce e mai sus, apoi rulează din nou."}`,
  );
  return bine;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const args = process.argv.slice(2);
  const i = args.indexOf("--fata-de");
  const result = await verificaTot({
    scurt: args.includes("--scurt"),
    fataDe: i >= 0 ? args[i + 1] : null,
  });
  if (!spune(result)) process.exitCode = 1;
}
