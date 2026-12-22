// Doi oameni inventați lucrează în același timp pe copii ale aceluiași repo. „GitHub” e un dosar de pe disc.
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { after } from "node:test";
import { gata } from "../gata.mjs";
import { git } from "../git.mjs";
import { inceput } from "../inceput.mjs";
import { invata } from "../invata.mjs";
import { citeste, parse, root, verifica } from "../invatat.mjs";
import { urcaAcum } from "../urca-acum.mjs";

const temp = fs.mkdtempSync(path.join(os.tmpdir(), "nous-doi-"));
after(() => fs.rmSync(temp, { recursive: true, force: true }));
// Setările Git ale calculatorului pe care se rulează (sfârșitul de rând de pe Windows, semnăturile) nu intră în probe.
fs.writeFileSync(path.join(temp, "gitconfig"), "");
Object.assign(process.env, {
  GIT_CONFIG_GLOBAL: path.join(temp, "gitconfig"),
  GIT_CONFIG_NOSYSTEM: "1",
});
let numar = 0;

export function lume() {
  const dir = path.join(temp, String(++numar));
  const github = path.join(dir, "github");
  fs.mkdirSync(github, { recursive: true });
  git(github, ["init", "--quiet", "--bare", "--initial-branch=main"]);
  const om = (nume, ...cum) => {
    const acasa = path.join(dir, nume);
    git(dir, ["clone", "--quiet", ...cum, `file://${github}`, acasa]);
    for (const [key, value] of [
      ["user.name", nume],
      ["user.email", `${nume}@exemplu`],
      ["commit.gpgsign", "false"],
      // În probe nu se întreabă GitHub-ul adevărat cine lucrează pe calculatorul ăsta.
      ["nous.cont", nume],
    ])
      git(acasa, ["config", key, value]);
    // Omul a răspuns deja că nu are nume de ascuns.
    fs.mkdirSync(path.join(acasa, "invatat"), { recursive: true });
    fs.writeFileSync(path.join(acasa, "invatat/.privat"), "# niciunul\n");
    return {
      dir: acasa,
      scrie(fisier, text) {
        fs.mkdirSync(path.dirname(path.join(acasa, fisier)), { recursive: true });
        fs.writeFileSync(path.join(acasa, fisier), text);
      },
      citeste: (fisier) => fs.readFileSync(path.join(acasa, fisier), "utf8"),
      invata: (dosar, campuri) => {
        const r = invata(
          {
            dosar,
            dovada: "practica",
            stare: "semn",
            la: "comanda",
            text: "Am schimbat un singur lucru. Urmează un test.",
            ...campuri,
          },
          { base: acasa },
        );
        assert.deepEqual(r.greseli, []);
        return r;
      },
      urca(r) {
        const spus = [];
        const titlu = parse(r.continut).titlu;
        const cum = urcaAcum({
          dir: acasa,
          fisier: r.fisier,
          cu: r.hotarari.map((item) => item.fisier),
          titlu,
          spune: (line) => spus.push(line),
        });
        return { cum, spus: spus.join("\n") };
      },
      async termina(mesaj = "Lucru.", altele = {}) {
        const spus = [];
        const cum = await gata({
          dir: acasa,
          mesaj,
          spune: (line) => spus.push(line),
          verifica: () => {
            const { greseli } = verifica(citeste(acasa));
            spus.push(...greseli);
            return !greseli.length;
          },
          ...altele,
        });
        return { cum, spus: spus.join("\n") };
      },
      incepe(segment) {
        const spus = [];
        inceput({ dir: acasa, segment, spune: (line) => spus.push(line) });
        return spus.join("\n");
      },
    };
  };
  const primul = om("fondator");
  primul.scrie(
    "invatat/segmente.json",
    fs.readFileSync(path.join(root, "invatat/segmente.json"), "utf8"),
  );
  primul.scrie("REGULI-COMUNE.md", "Reguli.\n");
  primul.scrie("src/comun.txt", "unu\ndoi\ntrei\n");
  primul.scrie("laborator/pagina/clipuri/text.js", "// clipuri\n");
  // Cel adevărat: programele stau în Git, deși .gitignore le trece printre cele de sărit.
  primul.scrie(".gitignore", fs.readFileSync(path.join(root, ".gitignore"), "utf8"));
  primul.scrie("node_modules/legat/index.js", "// pentru Linux\n");
  primul.scrie("package.json", "{}\n");
  primul.scrie("package-lock.json", "{}\n");
  git(primul.dir, ["add", "--all"]);
  git(primul.dir, ["add", "--force", "node_modules"]);
  git(primul.dir, ["commit", "--quiet", "--message", "Început."]);
  git(primul.dir, ["push", "--quiet", "origin", "HEAD:refs/heads/main"]);
  const inMain = (fisier) => git(github, ["show", `main:${fisier}`], { poatePica: true });
  const asteapta = () =>
    git(github, ["for-each-ref", "--format=%(refname:short)", "refs/heads/propunere"])
      .out.split("\n")
      .filter(Boolean);
  const inchideMain = () =>
    fs.writeFileSync(
      path.join(github, "hooks/update"),
      '#!/bin/sh\n[ "$1" = refs/heads/main ] && { echo "protected branch" >&2; exit 1; }\nexit 0\n',
      { mode: 0o755 },
    );
  return { github, om, inMain, asteapta, inchideMain };
}
