// Comenzile Git de care au nevoie uneltele. Niciuna nu șterge și nu urcă cu forța.
import { spawnSync } from "node:child_process";

export function git(dir, args, { poatePica = false } = {}) {
  const run = spawnSync("git", args, { cwd: dir, encoding: "utf8", maxBuffer: 1 << 28 });
  if (run.status !== 0 && !poatePica)
    throw new Error(`git ${args.join(" ")}: ${(run.stderr || run.stdout || "").trim()}`);
  return { ok: run.status === 0, out: run.stdout.trimEnd(), err: (run.stderr || "").trim() };
}

export const exista = (dir, ref) =>
  git(dir, ["rev-parse", "--verify", "--quiet", `${ref}^{commit}`], { poatePica: true }).ok;

export const ramuraDeAcum = (dir) => git(dir, ["branch", "--show-current"]).out;

export const nesalvate = (dir) =>
  git(dir, ["status", "--porcelain", "--untracked-files=all"])
    .out.split("\n")
    .filter(Boolean)
    .map((line) => line.slice(3).split(" -> ").at(-1).replace(/^"|"$/g, ""));

export const aduceMain = (dir) =>
  git(dir, ["fetch", "--quiet", "origin", "+refs/heads/main:refs/remotes/origin/main"], {
    poatePica: true,
  });

export const fisiereFataDeMain = (dir) =>
  git(dir, ["diff", "--name-only", "origin/main...HEAD"]).out.split("\n").filter(Boolean);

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
