// Comenzile Git de care au nevoie uneltele. Niciuna nu șterge munca cuiva și nu urcă cu forța.
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

export function git(dir, args, { poatePica = false, intrare, env } = {}) {
  // Fără quotepath, un fișier numit „reclamă.txt” ar ieși scris „reclam\304\203.txt”.
  const run = spawnSync("git", ["-c", "core.quotepath=off", ...args], {
    cwd: dir,
    encoding: "utf8",
    maxBuffer: 1 << 28,
    input: intrare,
    env: { ...process.env, ...env },
  });
  if (run.status !== 0 && !poatePica)
    throw new Error(
      `git ${args.join(" ")}: ${(run.stderr || run.stdout || run.error || "").toString().trim()}`,
    );
  return {
    ok: run.status === 0,
    out: (run.stdout ?? "").trimEnd(),
    err: (run.stderr ?? "").trim(),
  };
}
const lista = (text) => text.split("\0").filter(Boolean);

export const exista = (dir, ref) =>
  git(dir, ["rev-parse", "--verify", "--quiet", `${ref}^{commit}`], { poatePica: true }).ok;
export const ramuraDeAcum = (dir) => git(dir, ["branch", "--show-current"]).out;
export const setare = (dir, cheie, valoare) =>
  valoare === undefined
    ? git(dir, ["config", "--get", cheie], { poatePica: true }).out
    : git(dir, ["config", cheie, valoare]).out;

// Aplicația își ține în Git și programele din care e făcută. Un „npm install” pe alt calculator le schimbă cu miile;
// uneltele noastre nu se uită la ele și nu le urcă.
const PROGRAME = ["node_modules", ".vercel"];
export const FARA_PROGRAME = ["--", ".", ...PROGRAME.map((name) => `:(exclude)${name}`)];

export function nesalvate(dir) {
  const nume = lista(
    git(dir, [
      "status",
      "--porcelain",
      "-z",
      "--no-renames",
      "--untracked-files=all",
      ...FARA_PROGRAME,
    ]).out,
  ).map((item) => item.slice(3));
  return nume.includes("package.json") ? nume : nume.filter((name) => name !== "package-lock.json");
}

// Rândurile adăugate dintr-un „git diff” sau „git log -p”, pe fișiere. Fiecare bucată spune câte rânduri are, deci un text
// care începe chiar cu „+++ ” nu se ia drept numele altui fișier.
export function adaugate(text) {
  const pe = new Map();
  let fisier = null;
  let [plus, minus] = [0, 0];
  for (const line of text.split("\n")) {
    if (plus > 0 || minus > 0) {
      // La o unire, primele două semne spun față de cine e nou rândul.
      if (line.startsWith("\\")) continue;
      if (/^ ?-/.test(line)) minus--;
      else {
        plus--;
        if (/^ ?\+/.test(line) && fisier)
          pe.set(fisier, [...(pe.get(fisier) ?? []), line.replace(/^(?:\+\+| \+|\+)/, "")]);
      }
      continue;
    }
    const bucata = /^@@@? .*?-\d+(?:,(\d+))?.* \+\d+(?:,(\d+))? @@/.exec(line);
    if (bucata) [minus, plus] = [Number(bucata[1] ?? 1), Number(bucata[2] ?? 1)];
    else if (line.startsWith("+++ "))
      fisier = line === "+++ /dev/null" ? null : numeleDin(line.slice(4).trimEnd());
  }
  return pe;
}
// Git pune între ghilimele numele cu semne neobișnuite.
const numeleDin = (scris) =>
  (scris.startsWith('"') ? JSON.parse(scris.replace(/\\(?!["\\nt])/g, "\\\\")) : scris).slice(2);

// Salvează exact fișierele date. Numele trec prin intrare: pot fi mii și pot avea orice semne în ele.
export function salveaza(dir, fisiere, mesaj) {
  const deoparte = [
    ...PROGRAME,
    ...(fisiere.includes("package.json") ? [] : ["package-lock.json"]),
  ];
  for (const name of deoparte) git(dir, ["reset", "--quiet", "--", name], { poatePica: true });
  git(
    dir,
    ["--literal-pathspecs", "add", "--all", "--pathspec-from-file=-", "--pathspec-file-nul"],
    { intrare: fisiere.map((name) => `${name}\0`).join("") },
  );
  git(dir, ["commit", "--quiet", "--message", mesaj]);
}

// O verificare oprită la mijloc poate lăsa repo-ul între ramuri; de aici se întoarce la ramura de lucru.
export function revino(dir) {
  const ramura = setare(dir, "nous.ramura");
  if (!ramura) return;
  if (!ramuraDeAcum(dir) && exista(dir, ramura))
    git(dir, ["switch", "--quiet", ramura], { poatePica: true });
  if (ramuraDeAcum(dir)) git(dir, ["config", "--unset", "nous.ramura"], { poatePica: true });
}

// Învățăturile urcate de aici, pe loc: la noutăți nu apar ca venite de la celălalt. Cu un commit, îl adaugă la listă.
export function aleMele(dir, commit) {
  if (commit) git(dir, ["config", "--add", "nous.alemele", commit]);
  return new Set(
    git(dir, ["config", "--get-all", "nous.alemele"], { poatePica: true })
      .out.split("\n")
      .filter(Boolean),
  );
}

export const aduceMain = (dir) =>
  git(dir, ["fetch", "--quiet", "origin", "+refs/heads/main:refs/remotes/origin/main"], {
    poatePica: true,
  });

// Ce s-a schimbat între două momente, cu tot ce trebuie ca să poată fi pus la loc. `cai` = doar în dosarele astea.
export function schimbari(dir, baza, sursa, ...cai) {
  const bucati = lista(
    git(dir, ["diff", "--raw", "-z", "--no-abbrev", "--no-renames", baza, sursa, "--", ...cai]).out,
  );
  return bucati.flatMap((item, i) => {
    if (i % 2) return [];
    const [, mode, , sha, fel] = item.split(" ");
    return [{ name: bucati[i + 1], mode, sha, sters: fel === "D" }];
  });
}

// Un commit peste `baza`, doar cu schimbările date. Nu atinge fișierele de pe disc.
export function comitDin(dir, baza, schimbate, mesaj) {
  const temp = fs.mkdtempSync(path.join(os.tmpdir(), "nous-index-"));
  const env = { GIT_INDEX_FILE: path.join(temp, "index") };
  try {
    git(dir, ["read-tree", baza], { env });
    git(dir, ["update-index", "-z", "--index-info"], {
      env,
      intrare: schimbate
        .map(({ name, mode, sha, sters }) =>
          sters ? `0 ${"0".repeat(40)}\t${name}\0` : `${mode} ${sha}\t${name}\0`,
        )
        .join(""),
    });
    const tree = git(dir, ["write-tree"], { env }).out;
    return git(dir, ["commit-tree", tree, "-p", baza, "-m", mesaj]).out;
  } finally {
    fs.rmSync(temp, { recursive: true, force: true });
  }
}

// Urcă un commit pe o ramură de pe GitHub. Întoarce „ok”, „vechi” (a urcat altcineva între timp), „pazit” (ramura cere
// aprobare), „cheie” (GitHub a văzut o cheie în ce urci), „neconectat” (agentul n-are contul omului), „interzis” (nu ai
// voie să scrii) sau ce a zis Git.
export function urca(dir, sha, ramura) {
  const { ok, err } = git(dir, ["push", "--quiet", "origin", `${sha}:refs/heads/${ramura}`], {
    poatePica: true,
  });
  return ok ? "ok" : raspunsul(err);
}
// Ce înseamnă ce a zis Git când n-a urcat.
export function raspunsul(err) {
  if (/push protection|cannot contain secrets/i.test(err)) return "cheie";
  if (/protected|GH006|GH013|rule violation|hook declined|pre-receive/i.test(err)) return "pazit";
  if (/fetch first|non-fast-forward|stale info|cannot lock ref/i.test(err)) return "vechi";
  if (
    /could not read (?:username|password)|prompts disabled|authentication failed|invalid username|\b401\b|publickey/i.test(
      err,
    )
  )
    return "neconectat";
  if (/\b403\b|denied|permission|not found/i.test(err)) return "interzis";
  return err;
}

// O copie scurtă nu ține toată istoria. Când lipsește locul de unde s-au despărțit două ramuri, se mai aduce din ea.
function despartirea(dir, ref) {
  const loc = () => git(dir, ["merge-base", "origin/main", ref], { poatePica: true }).out;
  for (const cate of [50, 200, 1000]) {
    if (loc() || git(dir, ["rev-parse", "--is-shallow-repository"]).out !== "true") break;
    git(
      dir,
      [
        "fetch",
        "--quiet",
        `--deepen=${cate}`,
        "origin",
        "+refs/heads/main:refs/remotes/origin/main",
      ],
      { poatePica: true },
    );
  }
  return loc();
}

// Dacă schimbările unei propuneri au ajuns deja în main: unite cu tot cu istorie, sau luate una câte una de pe GitHub.
function eInMain(dir, ref, baza, schimbate) {
  if (git(dir, ["merge-base", "--is-ancestor", ref, "origin/main"], { poatePica: true }).ok)
    return true;
  return schimbate.every(({ name, sha, sters }) => {
    const acum = git(dir, ["rev-parse", "--verify", "--quiet", `origin/main:${name}`], {
      poatePica: true,
    });
    if (sters) return !acum.ok;
    // Poate a fost primită și apoi schimbată din nou: se caută și în istoria fișierului.
    return (
      acum.out === sha ||
      git(
        dir,
        ["log", "-m", "--first-parent", "--format=", "--raw", "--no-abbrev", "--no-renames"].concat(
          `${baza}..origin/main`,
          "--",
          `:(literal)${name}`,
        ),
        { poatePica: true },
      ).out.includes(sha)
    );
  });
}

// Propunerile de pe GitHub care așteaptă un „da”: ramurile „propunere/SEGMENT-…” care nu au ajuns încă în main.
export function propuneri(dir) {
  git(
    dir,
    [
      "fetch",
      "--quiet",
      "--prune",
      "origin",
      "+refs/heads/propunere/*:refs/remotes/origin/propunere/*",
    ],
    { poatePica: true },
  );
  return git(dir, ["for-each-ref", "--format=%(refname:short)", "refs/remotes/origin/propunere"])
    .out.split("\n")
    .filter(Boolean)
    .flatMap((ref) => {
      const baza = despartirea(dir, ref) || (exista(dir, `${ref}~1`) && `${ref}~1`);
      if (!baza) return [];
      const schimbate = schimbari(dir, baza, ref);
      if (eInMain(dir, ref, baza, schimbate)) return [];
      const [zi, subiect] = git(dir, ["log", "-1", "--format=%as%x09%s", ref]).out.split("\t");
      const ramura = ref.replace(/^origin\//, "");
      return [
        {
          ref,
          ramura,
          zi,
          subiect,
          segment: /^propunere\/([a-z]+)-/.exec(ramura)?.[1],
          fisiere: schimbate.map(({ name }) => name),
        },
      ];
    });
}

// Adresa repo-ului pe GitHub, fără cheia care poate fi scrisă în ea.
export function adresa(dir) {
  const url = git(dir, ["remote", "get-url", "origin"], { poatePica: true }).out;
  const match = /github\.com[/:]([\w.-]+)\/([\w.-]+?)(?:\.git)?$/.exec(url);
  return match ? `https://github.com/${match[1]}/${match[2]}` : null;
}

// Cui îi aparține un fișier: un segment, „comun” (îl poate schimba oricine) sau „amandoi” (doar cu OK-ul celuilalt).
export function alCui(fisier, config) {
  const potrivit = (dosare) =>
    Math.max(
      0,
      ...dosare.map((item) =>
        (item.endsWith("/") ? fisier.startsWith(item) : fisier === item) ? item.length : 0,
      ),
    );
  const locuri = [
    ["amandoi", potrivit(config.deAmandoi)],
    ...Object.entries(config.segmente).map(([name, item]) => [name, potrivit(item.dosare)]),
  ].sort((a, b) => b[1] - a[1]);
  return locuri[0][1] ? locuri[0][0] : "comun";
}
// Doi oameni, mai multe segmente: clipurile și filmele sunt ale aceluiași om, deci între ele nu e nevoie de niciun „da”.
export const acelasiOm = (a, b, config) =>
  a === b || (config.segmente[a]?.om ?? a) === (config.segmente[b]?.om ?? b);
