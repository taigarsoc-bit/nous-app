// Pentru Claude Code: când agentul termină un răspuns și a rămas o învățătură care nu e pe GitHub, îi amintește o dată s-o
// urce. Se leagă din .claude/settings.json. Ceilalți agenți au aceeași regulă scrisă în AGENTS.project.md.
import { createHash } from "node:crypto";
import fs from "node:fs";
import { pathToFileURL } from "node:url";
import { exista, git, nesalvate, ramuraDeAcum } from "./git.mjs";
import { root } from "./invatat.mjs";

const invatatura = (name) => /^invatat\/.+\/.+\.md$/.test(name);

export function neurcate(dir) {
  // „nous.urcat” e ce a pus npm run gata pe ramura de pe GitHub; o copie cu o singură ramură nu știe altfel de ea.
  const pusDeGata = git(dir, ["config", "--get", "nous.urcat"], { poatePica: true }).out;
  const urcat = ["origin/main", `origin/${ramuraDeAcum(dir)}`, pusDeGata]
    .filter((ref) => ref && exista(dir, ref))
    .map((ref) => `^${ref}`);
  const salvate = git(
    dir,
    ["log", "--format=", "--name-only", "HEAD", ...urcat, "--", "invatat/"],
    { poatePica: true },
  ).out.split("\n");
  return [...new Set([...nesalvate(dir), ...(urcat.length ? salvate : [])])].filter(invatatura);
}

// Ce răspunde Claude Code: nimic sau „mai ai ceva de făcut”. Pentru aceleași fișiere, o singură dată.
export function aminteste(dir, intrare = {}) {
  if (intrare.stop_hook_active) return null;
  const ramase = neurcate(dir);
  if (!ramase.length) return null;
  const semn = createHash("sha256").update(ramase.sort().join("\n")).digest("hex").slice(0, 12);
  if (git(dir, ["config", "--get", "nous.amintit"], { poatePica: true }).out === semn) return null;
  git(dir, ["config", "nous.amintit", semn]);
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
