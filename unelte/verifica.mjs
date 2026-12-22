// Verifică tot ce contează înainte să ajungă la celălalt. Rulare:
//   npm run verifica                    tot: învățăturile, legile, datele private, testele, tipurile
//   npm run verifica -- --scurt         doar primele trei (o secundă)
//   npm run verifica -- --fata-de REF   compară legile cu versiunea REF (altfel, cu main de pe GitHub)
import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { fromPage } from "../laborator/construieste.mjs";
import { adaugate, exista, FARA_PROGRAME, git, nesalvate } from "./git.mjs";
import { citeste, root, verifica as verificaInvataturile, zileDeLa } from "./invatat.mjs";
import { legileDeAcum, legileDin, verificaLegile } from "./legi.mjs";
import { ascunsIn, cautaPrivat, FARA_LISTA, inText, listaPrivata } from "./privat.mjs";
import { cate } from "./simplu.mjs";

// Regulile despre care se poate scrie o învățătură: legile din atlas și regulile din laborator.
// Legile despre trucuri care nu se folosesc: despre ele nu se poate scrie că „ajută”.
const TRUCURI = ["cost-ascuns", "minge-joasa", "munzenberg", "schein"];
export function cunoscute(legi) {
  const { G_META, Y_META, R_META } = fromPage(["G_META", "Y_META", "R_META"]);
  const toate = {
    lege: legi.map(({ id }) => [id, TRUCURI.includes(id) ? "interzis" : true]),
    clip: Object.keys(G_META).map((id) => [id, true]),
    film: Object.keys(Y_META).map((id) => [id, true]),
    reclama: Object.entries(R_META).map(([id, { stop }]) => [id, stop ? "obligatoriu" : true]),
  };
  return Object.fromEntries(
    Object.entries(toate).flatMap(([fel, ids]) => ids.map(([id, cum]) => [`${fel}:${id}`, cum])),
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

const MARE = 5e6;
// Tabele, documente și arhive: nimeni nu poate verifica de aici ce scrie în ele.
const DOCUMENT =
  /\.(xlsx?|xlsm|ods|numbers|csv|docx?|odt|pages|pptx?|key|pdf|zip|rar|7z|eml|msg)$/i;
const POZA = /\.(png|jpe?g|webp|gif|avif|heic|psd|mp[34]|mov|webm|wav|m4a)$/i;
const NECITIT = /\.(ico|woff2?|ttf|lock)$|package-lock\.json$/i;

// Fișierele noi. Un nume care se termină în „/” e un alt repo pus în ăsta: nu se poate citi și nu se urcă.
const necunoscute = (dir) =>
  git(dir, ["ls-files", "--others", "--exclude-standard", "-z", ...FARA_PROGRAME])
    .out.split("\0")
    .filter((name) => name && !name.endsWith("/"));
const marime = (dir, name) =>
  fs.statSync(path.join(dir, name), { throwIfNoEntry: false })?.size ?? 0;

// Fișierele noi sau schimbate față de versiunea de comparat, plus cele încă nesalvate.
function schimbate(dir, fataDe, fel = "ACMRT") {
  const nume = fataDe
    ? git(dir, [
        "diff",
        "--name-only",
        "-z",
        "--no-renames",
        `--diff-filter=${fel}`,
        fataDe,
        ...FARA_PROGRAME,
      ]).out.split("\0")
    : [];
  return [...new Set([...nume.filter(Boolean), ...necunoscute(dir)])];
}

// Repo-ul se descarcă întreg de fiecare: filmele și pozele mari îl îngreunează pentru totdeauna.
const preaMari = (dir, fataDe) =>
  schimbate(dir, fataDe)
    .filter((name) => marime(dir, name) >= MARE)
    .map(
      (name) =>
        `${name} are ${Math.round(marime(dir, name) / 1e6)} MB: micșoreaz-o sau pune un link`,
    );

// Ce s-a scris nou în fiecare fișier: rândurile adăugate, iar la cele noi, tot. `text` e null dacă nu se poate citi de aici.
function scriseNou(dir, fataDe) {
  const randuri = new Map(
    fataDe
      ? adaugate(
          git(dir, [
            "diff",
            "--unified=0",
            "--no-color",
            "--no-ext-diff",
            "--no-renames",
            fataDe,
            ...FARA_PROGRAME,
          ]).out,
        )
      : [],
  );
  const noi = new Set(schimbate(dir, fataDe, "A"));
  return schimbate(dir, fataDe).map((name) => {
    const file = path.join(dir, name);
    const greu = NECITIT.test(name) || DOCUMENT.test(name) || POZA.test(name);
    return {
      name,
      nou: noi.has(name),
      // Un fișier pe care Git îl crede binar (UTF-16, de pe Windows) se citește întreg.
      text: greu
        ? null
        : (randuri.get(name)?.join("\n") ??
          (marime(dir, name) < MARE && fs.existsSync(file) ? inText(fs.readFileSync(file)) : "")),
    };
  });
}

// O unire salvată la jumătate lasă în text ambele variante, cu semnele lui Git între ele.
export const semneDeConflict = (dir, fataDe) =>
  scriseNou(dir, fataDe)
    .filter(({ text }) => text && /^(?:<{7}|>{7}) /m.test(text))
    .map(
      ({ name }) =>
        `${name}: au rămas semnele unui conflict (<<<<<<< și >>>>>>>). Alege varianta bună și șterge semnele`,
    );

// Date private în rândurile adăugate, în numele fișierelor și în fișierele noi, inclusiv cele scrise pe Windows. Ce nu se
// poate citi de aici se spune, nu se dă drept bun.
export function dateAscunse(dir, fataDe, private_) {
  const gasite = [];
  const necitite = [];
  for (const { name, nou, text } of scriseNou(dir, fataDe)) {
    if (NECITIT.test(name)) continue;
    for (const ce of cautaPrivat(nou ? name : "", private_))
      gasite.push(`numele fișierului ${name} are ${ce}`);
    if (DOCUMENT.test(name)) {
      if (nou)
        gasite.push(
          `${name}: nu pot citi ce scrie într-un astfel de fișier, deci nu-l urc. Mută-l în lucru/ și scrie ideile într-un text`,
        );
      continue;
    }
    if (POZA.test(name)) {
      if (nou && /^(reclame|invatat)\//.test(name))
        gasite.push(`${name}: pozele și filmele de lucru stau în lucru/, nu pe GitHub`);
      else if (nou) necitite.push(name);
      continue;
    }
    if (text === null) necitite.push(name);
    else for (const ce of ascunsIn(name, text, private_)) gasite.push(`${name} are ${ce}`);
  }
  return { gasite, necitite };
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
  const lista = listaPrivata();
  const faraLista = !lista.are && !process.env.CI;
  const { gasite, necitite } = dateAscunse(root, base, lista.cuvinte);
  if (necitite.length)
    atentii.push(
      `nu pot citi ce scrie în ${necitite.slice(0, 6).join(", ")}: uită-te tu să nu fie nume, telefoane sau cifre private`,
    );
  if (lista.preaScurte.length)
    atentii.push(
      `în lista ta privată, „${lista.preaScurte.join("”, „")}” e un prenume ca al multor autori, deci nu-l caut singur: scrie numele întreg`,
    );
  if (lista.necitite.length)
    atentii.push(`în lista ta privată n-am înțeles: ${lista.necitite.slice(0, 5).join(", ")}`);
  const parti = [
    ["Învățăturile și hotărârile", greseli],
    ["Legile din Nous", verificaLegile(legi, date.decizii, inainte)],
    ["Nimic privat", gasite, faraLista ? FARA_LISTA : ""],
    ["Nimic prea mare", preaMari(root, base)],
    ["Nicio unire la jumătate", semneDeConflict(root, base)],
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
  for (const [nume, rele, neverificat] of parti) {
    log(`${rele.length ? "DE REPARAT " : neverificat ? "NEVERIFICAT" : "bine       "} ${nume}`);
    for (const line of [...rele, ...(neverificat ? [neverificat] : [])])
      log(`              - ${line}`);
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
