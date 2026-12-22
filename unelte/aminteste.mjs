// Pentru Claude Code: când agentul termină un răspuns și a rămas o învățătură care nu e pe GitHub, îi amintește o dată s-o
// urce. Se leagă din .claude/settings.json. Ceilalți agenți au aceeași regulă scrisă în AGENTS.project.md.
import { createHash } from "node:crypto";
import fs from "node:fs";
import { pathToFileURL } from "node:url";
import { exista, git, nesalvate, ramuraDeAcum, setare, urcatDeAici } from "./git.mjs";
import { eInvatatura, root } from "./invatat.mjs";

export function neurcate(dir) {
  const ramura = ramuraDeAcum(dir);
  const salvate = (...urcate) =>
    git(
      dir,
      [
        "log",
        "--format=",
        "--name-only",
        "HEAD",
        ...urcate.filter((ref) => ref && exista(dir, ref)).map((ref) => `^${ref}`),
        "--",
        "invatat/",
      ],
      { poatePica: true },
    )
      .out.split("\n")
      .filter(eInvatatura);
  // Ultimul e ce a pus npm run gata pe GitHub, pe altă ramură decât main.
  const urcate = ["origin/main", `origin/${ramura}`, urcatDeAici(dir)];
  let ramase = exista(dir, "origin/main") ? salvate(...urcate) : [];
  // O copie cu o singură ramură nu știe ce s-a urcat pe celelalte; înainte să se plângă, întreabă GitHub.
  if (ramase.length && ramura) {
    const pornit = git(dir, ["ls-remote", "origin", `refs/heads/${ramura}`], { poatePica: true });
    const sha = pornit.out.split("\t")[0];
    if (sha) ramase = salvate(...urcate, sha);
  }
  return [...new Set([...nesalvate(dir).filter(eInvatatura), ...ramase])];
}

// Ce răspunde Claude Code: nimic sau „mai ai ceva de făcut”. Pentru aceleași fișiere, o singură dată.
export function aminteste(dir, intrare = {}) {
  if (intrare.stop_hook_active) return null;
  const ramase = neurcate(dir);
  if (!ramase.length) return null;
  const semn = createHash("sha256").update(ramase.sort().join("\n")).digest("hex").slice(0, 12);
  if (setare(dir, "nous.amintit") === semn) return null;
  setare(dir, "nous.amintit", semn);
  return {
    decision: "block",
    reason: `Au rămas învățături care nu sunt pe GitHub: ${ramase.slice(0, 5).join(", ")}. Celălalt nu le vede. Rulează npm run gata -- "ce s-a învățat" și spune-i omului, într-o propoziție, ce a ajuns pe GitHub sau de ce nu s-a putut.`,
  };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    const raspuns = aminteste(root, JSON.parse(fs.readFileSync(0, "utf8") || "{}"));
    if (raspuns) console.log(JSON.stringify(raspuns));
  } catch {
    // O amintire care nu merge nu are voie să încurce munca.
  }
}
