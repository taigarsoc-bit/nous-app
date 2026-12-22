// Verifică tot ce contează înainte să ajungă la celălalt. Rulare:
//   npm run verifica                    tot: învățăturile, legile, datele private, testele, tipurile
//   npm run verifica -- --scurt         doar primele trei (o secundă)
//   npm run verifica -- --fata-de REF   compară legile cu versiunea REF (altfel, cu main de pe GitHub)
import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { fromPage } from "../laborator/construieste.mjs";
import { exista, git } from "./git.mjs";
import { citeste, root, verifica as verificaInvataturile } from "./invatat.mjs";
import { legileDeAcum, legileDin, verificaLegile } from "./legi.mjs";
import { cautaPrivat, cuvintePrivate } from "./privat.mjs";

// Regulile despre care se poate scrie o învățătură: legile din atlas și regulile din laborator.
export function cunoscute(legi) {
  const reguli = fromPage(["G_META", "Y_META"]);
  return Object.fromEntries([
    ...legi.map((lege) => [`lege:${lege.id}`, true]),
    ...Object.keys(reguli.G_META).map((id) => [`clip:${id}`, true]),
    ...Object.keys(reguli.Y_META).map((id) => [`film:${id}`, true]),
  ]);
}

function deComparat(cerut) {
  if (cerut) return /^0+$/.test(cerut) || !exista(root, cerut) ? null : cerut;
  if (!exista(root, "origin/main")) return exista(root, "HEAD~1") ? "HEAD~1" : null;
  const comun = git(root, ["merge-base", "HEAD", "origin/main"], { poatePica: true }).out;
  if (!comun) return "origin/main";
  const curat = !git(root, ["status", "--porcelain"]).out;
  return curat && comun === git(root, ["rev-parse", "HEAD"]).out && exista(root, "HEAD~1")
    ? "HEAD~1"
    : comun;
}

const FARA_TEXT =
  /\.(png|jpe?g|webp|gif|ico|woff2?|ttf|mp[34]|webm|pdf|zip|lock)$|^node_modules\/|^\.vercel\/|package-lock\.json$/;
// Repo-ul are aici exemple de chei și căi, ca să le poată căuta.
const CU_EXEMPLE = /^unelte\/(privat\.mjs|teste\/)|^\.grok\/|^AGENTS\.md$/;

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
      "--",
      ".",
    ]);
    for (const line of out.split("\n")) {
      if (line.startsWith("+++ ")) fisier = line === "+++ /dev/null" ? null : line.slice(6);
      else if (line.startsWith("+") && fisier)
        noi.set(fisier, [...(noi.get(fisier) ?? []), line.slice(1)]);
    }
  }
  for (const line of git(root, ["ls-files", "--others", "--exclude-standard"]).out.split("\n"))
    if (line && !FARA_TEXT.test(line))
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

export async function verificaTot({ scurt = false, fataDe = null } = {}) {
  const base = deComparat(fataDe);
  const date = citeste();
  const legi = await legileDeAcum();
  const { greseli, atentii } = verificaInvataturile(date, { cunoscute: cunoscute(legi) });
  const inainte = base ? await legileDin(base) : null;
  const private_ = cuvintePrivate();
  const ascunse = randuriNoi(base).flatMap(([name, lines]) =>
    cautaPrivat(lines.join("\n"), private_).map((ce) => `${name} are ${ce}`),
  );
  const parti = [
    ["Învățăturile și hotărârile", greseli],
    ["Legile din Nous", verificaLegile(legi, date.decizii, inainte)],
    ["Nimic privat", ascunse],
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
  return { parti, atentii, fataDe: base, invataturi: date.invataturi.length, legi: legi.length };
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
    `\n${invataturi} învățături, ${legi} legi. ${bine ? "Totul se leagă." : "Repară ce e mai sus, apoi rulează din nou."}`,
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
