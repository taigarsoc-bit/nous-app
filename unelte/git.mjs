// Comenzile Git de care au nevoie uneltele. Niciuna nu șterge munca cuiva și nu urcă cu forța.
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

export function git(dir, args, { poatePica = false, intrare, env } = {}) {
  // Fără quotepath, un fișier numit „reclamă.txt” ar ieși scris „reclam\304\203.txt”. Git vorbește mereu în engleză, ca să
  // se înțeleagă ce a pățit, și nu se oprește să ceară o parolă pe care agentul n-o are.
  const run = spawnSync("git", ["-c", "core.quotepath=off", ...args], {
    cwd: dir,
    encoding: "utf8",
    maxBuffer: 1 << 28,
    input: intrare,
    env: { ...process.env, LC_ALL: "C", GIT_TERMINAL_PROMPT: "0", ...env },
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
export const capul = (dir, ref = "HEAD") => git(dir, ["rev-parse", ref]).out;
export const cuprinde = (dir, vechi, nou) =>
  git(dir, ["merge-base", "--is-ancestor", vechi, nou], { poatePica: true }).ok;
export const setare = (dir, cheie, valoare) =>
  valoare === undefined
    ? git(dir, ["config", "--get", cheie], { poatePica: true }).out
    : git(dir, ["config", cheie, valoare]).out;

// Ce ține doar de dosarul ăsta. O copie deschisă cu „git worktree” își are locul ei în .git, deci nu se amestecă.
const inGit = (dir, name) =>
  path.resolve(dir, git(dir, ["rev-parse", "--git-path", name], { poatePica: true }).out || name);
// Ce a urcat ultima oară ramura de acum, când nu putea intra direct în main.
export function urcatDeAici(dir, sha) {
  const ramura = ramuraDeAcum(dir);
  return ramura ? setare(dir, `branch.${ramura}.nousurcat`, sha) : "";
}

// O singură unealtă lucrează odată într-un dosar: două sesiuni deschise în același loc și-ar muta ramura una alteia în
// mijlocul verificării. Întoarce cheia sau null, dacă lucrează alta. Un lacăt rămas de la ceva oprit nu mai ține.
const PREA_VECHI = 15 * 60_000;
export const OCUPAT =
  "Altă sesiune verifică sau urcă chiar acum din același dosar, deci nu ating nimic. Așteaptă să termine (un minut sau două), apoi rulează din nou. Dacă lucrezi des în două sesiuni deodată, dă-i fiecăreia copia ei: git worktree add ../nous-2";
const traieste = (pid) => {
  try {
    process.kill(pid, 0);
    return true;
  } catch (error) {
    return error.code === "EPERM";
  }
};
export function lacat(dir) {
  const file = inGit(dir, "nous.lock");
  for (let incercare = 1; incercare <= 2; incercare++) {
    try {
      fs.writeFileSync(file, String(process.pid), { flag: "wx" });
      return () => fs.rmSync(file, { force: true });
    } catch (error) {
      if (error.code !== "EEXIST") throw error;
      const stat = fs.statSync(file, { throwIfNoEntry: false });
      if (stat && Date.now() - stat.mtimeMs < PREA_VECHI) {
        const pid = Number(fs.readFileSync(file, "utf8"));
        // Gol = celălalt tocmai îl scrie.
        if (!pid || traieste(pid)) return null;
      }
      fs.rmSync(file, { force: true });
    }
  }
  return null;
}

// Renunță la o unire care n-a mers. Dacă nici asta nu se poate (un lacăt rămas de la ceva tăiat brusc), măcar Git uită de ea:
// altfel ar încheia-o mai târziu fără munca celuilalt, ca și cum ar fi fost ștearsă.
export const renunta = (dir) =>
  git(dir, ["merge", "--abort"], { poatePica: true }).ok ||
  git(dir, ["merge", "--quit"], { poatePica: true }).ok;

// Lacătul lui Git: dacă e al unei comenzi care chiar rulează, dispare în câteva clipe.
function incuiatDeGit(dir) {
  const file = inGit(dir, "index.lock");
  for (let i = 0; i < 6 && fs.existsSync(file); i++)
    Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 500);
  return fs.existsSync(file) ? path.relative(dir, file) : null;
}

// Ceva oprit la jumătate, de care uneltele nu trec: o unire, un rebase sau un lacăt lăsat de o comandă Git tăiată brusc.
// Dacă omul a ales deja tot, unirea se încheie aici. Întoarce ce e de făcut sau null.
export function laJumatate(dir, comanda) {
  const are = (name) => fs.existsSync(inGit(dir, name));
  const incuiat = incuiatDeGit(dir);
  if (incuiat)
    return `O comandă Git s-a oprit brusc și a lăsat un lacăt; până nu dispare, nu se poate salva nimic. Dacă nu rulează altceva în dosarul ăsta, șterge fișierul ${incuiat}, apoi rulează din nou ${comanda}.`;
  if (are("rebase-merge") || are("rebase-apply"))
    return `A rămas un „git rebase” neterminat. Alege în fișierele cu conflict, apoi git add FIȘIER și git rebase --continue; sau întoarce-te unde erai cu git rebase --abort. Apoi rulează din nou ${comanda}.`;
  const fel = [
    ["MERGE_HEAD", "merge"],
    ["CHERRY_PICK_HEAD", "cherry-pick"],
    ["REVERT_HEAD", "revert"],
  ].find(([name]) => are(name))?.[1];
  if (!fel) return null;
  const nealese = lista(git(dir, ["diff", "--name-only", "-z", "--diff-filter=U"]).out);
  if (nealese.length)
    return `A rămas o unire neterminată (git ${fel}), iar aici nu s-a ales încă: ${nealese.join(", ")}. Deschide-le, alege după REGULI-COMUNE.md, partea „Când Git spune conflict”, apoi: git add ${nealese.map((name) => (/[^\w./-]/.test(name) ? `"${name}"` : name)).join(" ")} && git commit --no-edit, și din nou ${comanda}. Dacă renunți la unire: git ${fel} --abort.`;
  // Nimic pregătit înseamnă că unirea nu s-a făcut de fapt. Încheiată așa, ar șterge ce a adus celălalt; se ia de la capăt.
  if (fel === "merge" && git(dir, ["diff", "--cached", "--quiet"], { poatePica: true }).ok)
    renunta(dir);
  else git(dir, ["commit", "--quiet", "--no-edit"]);
  return null;
}

// O unire poate să nu pornească și din altă pricină decât un conflict; atunci omul află pricina adevărată.
export function deCeNuSUnit(err) {
  const nume = err
    .split("\n")
    .filter((line) => line.startsWith("\t"))
    .map((line) => line.trim());
  if (!/would be overwritten/.test(err)) return `Unirea cu ce e nou nu a pornit. Git spune: ${err}`;
  return nume.every((name) => ePrograma(name))
    ? "Un „npm install” a schimbat programele aplicației, iar pe GitHub sunt altele. Rulează git checkout -- node_modules .vercel package-lock.json, apoi din nou aceeași comandă. Munca ta e salvată."
    : `Pe calculatorul ăsta sunt fișiere nesalvate care ar fi acoperite de ce e nou în main: ${nume.join(", ")}. Mută-le în lucru/ sau salvează-le, apoi rulează din nou aceeași comandă.`;
}

// Aplicația își ține în Git și programele din care e făcută. Un „npm install” pe alt calculator le schimbă cu miile;
// uneltele noastre nu se uită la ele și nu le urcă.
const PROGRAME = ["node_modules", ".vercel"];
const ePrograma = (name) =>
  name === "package-lock.json" || PROGRAME.some((dosar) => name.startsWith(`${dosar}/`));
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
  )
    .map((item) => item.slice(3))
    // Un dosar cu alt repo în el, de pildă copia unei alte sesiuni, nu e munca de aici.
    .filter((name) => !name.endsWith("/"));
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
  // Ce e deja pregătit ca șters („git mv”, „git rm”) nu mai e nici pe disc, nici în Git: n-are ce să se adauge.
  const sterse = new Set(
    lista(
      git(dir, ["diff", "--cached", "--name-only", "-z", "--no-renames", "--diff-filter=D"]).out,
    ),
  );
  const deAdaugat = fisiere.filter(
    (name) =>
      !sterse.has(name) || fs.lstatSync(path.join(dir, name), { throwIfNoEntry: false }) != null,
  );
  if (deAdaugat.length)
    git(
      dir,
      ["--literal-pathspecs", "add", "--all", "--pathspec-from-file=-", "--pathspec-file-nul"],
      { intrare: deAdaugat.map((name) => `${name}\0`).join("") },
    );
  // Un fișier adăugat și apoi șters de pe disc nu lasă nimic de salvat.
  if (!git(dir, ["diff", "--cached", "--quiet"], { poatePica: true }).ok)
    git(dir, ["commit", "--quiet", "--message", mesaj]);
}

// O verificare oprită la mijloc poate lăsa repo-ul între ramuri; de aici se întoarce la ramura de lucru.
export const plec = (dir) => fs.writeFileSync(inGit(dir, "nous.ramura"), ramuraDeAcum(dir));
export function revino(dir) {
  const file = inGit(dir, "nous.ramura");
  if (!fs.existsSync(file)) return;
  const ramura = fs.readFileSync(file, "utf8").trim();
  if (!ramuraDeAcum(dir) && ramura && exista(dir, ramura))
    git(dir, ["switch", "--quiet", ramura], { poatePica: true });
  if (ramuraDeAcum(dir) || !ramura) fs.rmSync(file, { force: true });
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
// Dintre ele, fișierele în care doar s-a adăugat: noi sau cu rânduri în plus, fără niciun rând șters sau schimbat.
export function doarAdaugate(dir, baza, sursa) {
  const { out } = git(dir, ["diff", "--numstat", "-z", "--no-renames", baza, sursa]);
  const curate = new Set(
    lista(out)
      .map((item) => item.split("\t"))
      .filter(([, minus]) => minus === "0")
      .map(([, , name]) => name),
  );
  for (const { name, sters } of schimbari(dir, baza, sursa, ".")) if (sters) curate.delete(name);
  return curate;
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
// aprobare), una din pricinile de la DE_CE_NU sau ce a zis Git.
export function urca(dir, sha, ramura) {
  const { ok, err } = git(dir, ["push", "--quiet", "origin", `${sha}:refs/heads/${ramura}`], {
    poatePica: true,
  });
  return ok ? "ok" : raspunsul(err);
}
// Ce înseamnă ce a zis Git când n-a mers.
export function raspunsul(err) {
  if (/git proxy|authorized repository set/i.test(err)) return "nelegat";
  if (/push protection|cannot contain secrets/i.test(err)) return "cheie";
  if (/GH001|file size limit|exceeds .*limit/i.test(err)) return "mare";
  if (/protected|GH006|GH013|rule violation|hook declined|pre-receive/i.test(err)) return "pazit";
  if (/fetch first|non-fast-forward|stale info|cannot lock ref/i.test(err)) return "vechi";
  if (
    /could not read (?:username|password)|prompts disabled|authentication failed|invalid username|\b401\b|publickey/i.test(
      err,
    )
  )
    return "neconectat";
  if (/\b403\b|denied|permission|not found/i.test(err)) return "interzis";
  if (
    /could not resolve|couldn't connect|failed to connect|connection (?:was )?(?:reset|refused|closed|timed out)|timed out|unreachable|no route|early eof|hung up|returned error: 5\d\d|does not appear to be a git repository/i.test(
      err,
    )
  )
    return "fara-net";
  return err;
}
// Ce îi spun omului. Când ajung aici, munca lui e deja salvată pe calculator.
export const DE_CE_NU = {
  "fara-net":
    "Nu ajung la GitHub: poate nu e internet sau GitHub nu răspunde acum. Încearcă din nou mai târziu.",
  neconectat:
    "Agentul nu e conectat la contul de GitHub al omului, deci poate citi, dar nu poate urca. Rulează npm run inceput: îți spune cum îl conectezi.",
  nelegat:
    "Repo-ul nu e legat de sesiunea asta cu drept de scriere. Rulează npm run inceput: îți spune cum îl legi.",
  interzis:
    "GitHub nu-l lasă încă pe omul tău să scrie în repo. Rulează npm run inceput: îți spune ce mesaj are de trimis, o singură dată.",
  cheie:
    "GitHub a oprit urcarea: vede o cheie sau o parolă în ce urci. Nu a ajuns nimic acolo. Scoate-o din fișier, apoi rulează din nou aceeași comandă. Dacă era adevărată și a mai fost văzută de cineva, schimb-o din contul de unde e.",
  mare: "GitHub nu primește un fișier atât de mare. Mută-l în lucru/ sau pune un link în locul lui, apoi rulează din nou.",
};

// Adresa repo-ului pe GitHub, fără cheia care poate fi scrisă în ea.
export function adresa(dir) {
  const url = setare(dir, "remote.origin.url");
  // Într-o sesiune din cloud, repo-ul vine printr-un intermediar: http://…/git/CINE/REPO.
  const match = /(?:github\.com[/:]|\/git\/)([\w.-]+)\/([\w.-]+?)(?:\.git)?\/?$/.exec(url);
  return match ? `https://github.com/${match[1]}/${match[2]}` : null;
}
// Butonul „Fork” face un repo al tău, separat: ce urci acolo nu ajunge niciodată la celălalt. Întoarce ce e de spus sau null.
export function altRepo(dir, config) {
  const acum = adresa(dir);
  if (!acum || !config.repo || acum.toLowerCase().endsWith(`/${config.repo.toLowerCase()}`))
    return null;
  return `Copia asta e legată de alt repo (${acum}), probabil făcut cu butonul „Fork”: ce urci acolo nu vede nimeni altcineva. Leag-o de cel comun: git remote set-url origin https://github.com/${config.repo}.git, apoi rulează din nou aceeași comandă. Dacă repo-ul comun și-a schimbat numele, noul nume se scrie la „repo” în invatat/segmente.json.`;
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
