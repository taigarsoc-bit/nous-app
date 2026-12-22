// Doi oameni inventați lucrează în același timp pe copii ale aceluiași repo. „GitHub” e un dosar de pe disc.
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { after, describe, it } from "node:test";
import { aminteste, neurcate } from "../aminteste.mjs";
import { gata } from "../gata.mjs";
import { exista, git, nesalvate, ramuraDeAcum } from "../git.mjs";
import { inceput } from "../inceput.mjs";
import { invata } from "../invata.mjs";
import { citeste, root, verifica } from "../invatat.mjs";

const temp = fs.mkdtempSync(path.join(os.tmpdir(), "nous-doi-"));
after(() => fs.rmSync(temp, { recursive: true, force: true }));
let numar = 0;

function lume() {
  const dir = path.join(temp, String(++numar));
  const github = path.join(dir, "github");
  fs.mkdirSync(github, { recursive: true });
  git(github, ["init", "--quiet", "--bare", "--initial-branch=main"]);
  const om = (nume) => {
    const acasa = path.join(dir, nume);
    git(dir, ["clone", "--quiet", github, acasa]);
    for (const [key, value] of [
      ["user.name", nume],
      ["user.email", `${nume}@exemplu`],
      ["commit.gpgsign", "false"],
    ])
      git(acasa, ["config", key, value]);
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
            text: "Ce am făcut.",
            ...campuri,
          },
          { base: acasa },
        );
        assert.deepEqual(r.greseli, []);
        return r;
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
  primul.scrie(".gitignore", "invatat/.privat\n/lucru/\n");
  primul.scrie("node_modules/legat/index.js", "// pentru Linux\n");
  primul.scrie("package.json", "{}\n");
  primul.scrie("package-lock.json", "{}\n");
  git(primul.dir, ["add", "--all"]);
  git(primul.dir, ["commit", "--quiet", "--message", "Început."]);
  git(primul.dir, ["push", "--quiet", "origin", "HEAD:refs/heads/main"]);
  const inMain = (fisier) => git(github, ["show", `main:${fisier}`], { poatePica: true });
  return { github, om, inMain };
}

describe("doi oameni pe același repo", () => {
  it("învață în aceeași zi despre aceeași temă, fără să se ciocnească, și fiecare vede ce a scris celălalt", async () => {
    const { om } = lume();
    const [ana, dan] = [om("ana"), om("dan")];
    ana.incepe("clipuri");
    dan.incepe("reclame");
    assert.equal(ramuraDeAcum(ana.dir), "lucru/clipuri");
    ana.invata("clipuri", {
      tema: "intrebare-la-inceput",
      titlu: "Întrebarea ține oamenii",
      sens: "ajuta",
      la: "tinere",
    });
    dan.invata("reclame", {
      tema: "intrebare-la-inceput",
      titlu: "Întrebarea aduce clicuri",
      sens: "ajuta",
      la: "clic",
    });
    assert.equal((await ana.termina()).cum, "in-main");
    assert.equal((await dan.termina()).cum, "in-main");
    assert.match(ana.incepe("clipuri"), /CE E NOU PE GITHUB de la ultima ta sesiune\n.*Lucru\./);
    assert.equal(citeste(ana.dir).invataturi.length, 2);
    assert.match(dan.incepe("reclame"), /SEMNE[\s\S]*Întrebarea aduce clicuri[\s\S]*DE TESTAT/);
  });

  it("când se contrazic, a doua învățătură nu ajunge în main până nu se hotărăște", async () => {
    const { om } = lume();
    const [ana, dan] = [om("ana"), om("dan")];
    ana.incepe("clipuri");
    dan.incepe("reclame");
    const a = ana.invata("general", {
      tema: "pret-in-prima-fraza",
      titlu: "Prețul spus de la început ajută",
      sens: "ajuta",
    });
    const b = dan.invata("reclame", {
      tema: "pret-in-prima-fraza",
      titlu: "Prețul spus de la început strică",
      sens: "strica",
    });
    assert.equal((await ana.termina()).cum, "in-main");
    const prima = await dan.termina();
    assert.equal(prima.cum, "pica");
    assert.match(prima.spus, /SE BAT CAP ÎN CAP/);
    // Munca lui Dan e salvată, dar nu în main.
    assert.deepEqual(nesalvate(dan.dir), []);
    const nume = (r) => path.basename(r.fisier, ".md");
    dan.scrie(
      "invatat/decizii/2026-12-22-pret.md",
      `---\ntitlu: Depinde de cât costă\ntema: pret-in-prima-fraza\nintre: ${nume(a)}, ${nume(b)}\nhotarare: se-testeaza\ndata: 2026-12-22\n---\n\nPornim un test pe un produs ieftin și pe unul scump.\n`,
    );
    assert.equal((await dan.termina("Hotărâre.")).cum, "in-main");
  });

  it("condiții diferite despart două învățături opuse", async () => {
    const { om } = lume();
    const dan = om("dan");
    dan.incepe("reclame");
    dan.invata("reclame", {
      tema: "pret-in-poza",
      titlu: "Prețul în poză ajută",
      sens: "ajuta",
      cand: "produs sub 50 de lei",
    });
    dan.invata("reclame", {
      tema: "pret-in-poza",
      titlu: "Prețul în poză strică",
      sens: "strica",
      cand: "produs peste 500 de lei",
    });
    assert.equal((await dan.termina()).cum, "in-main");
  });

  it("ce e de amândoi sau al celuilalt rămâne pe ramură", async () => {
    const { om, inMain, github } = lume();
    const dan = om("dan");
    dan.incepe("reclame");
    dan.scrie("REGULI-COMUNE.md", "Alte reguli.\n");
    const reguli = await dan.termina();
    assert.equal(reguli.cum, "cere-ok");
    assert.match(reguli.spus, /REGULI-COMUNE\.md \(de amândoi\)/);
    assert.equal(inMain("REGULI-COMUNE.md").out, "Reguli.");
    assert.ok(exista(github, "lucru/reclame"));
    const alta = lume().om("dan");
    alta.incepe("reclame");
    alta.scrie("laborator/pagina/clipuri/text.js", "// schimbat de altcineva\n");
    assert.match((await alta.termina()).spus, /clipuri\/text\.js \(clipuri\)/);
  });

  it("dacă au schimbat același rând, spune unde și nu strică nimic", async () => {
    const { om, inMain } = lume();
    const [ana, dan] = [om("ana"), om("dan")];
    ana.incepe("clipuri");
    dan.incepe("reclame");
    ana.scrie("src/comun.txt", "unu\nDOI, zice Ana\ntrei\n");
    dan.scrie("src/comun.txt", "unu\nDOI, zice Dan\ntrei\n");
    assert.equal((await ana.termina()).cum, "in-main");
    const r = await dan.termina();
    assert.equal(r.cum, "conflict");
    assert.match(r.spus, /src\/comun\.txt/);
    assert.match(dan.citeste("src/comun.txt"), /zice Dan/);
    assert.deepEqual(nesalvate(dan.dir), []);
    assert.match(inMain("src/comun.txt").out, /zice Ana/);
    assert.match(dan.incepe("reclame"), /au schimbat aceleași locuri: src\/comun\.txt/);
  });

  it("dacă celălalt urcă exact atunci, ia noutățile, verifică din nou și urcă", async () => {
    const { om, inMain } = lume();
    const [ana, dan] = [om("ana"), om("dan")];
    ana.incepe("clipuri");
    dan.incepe("reclame");
    ana.scrie("src/ana.txt", "de la Ana\n");
    dan.scrie("src/dan.txt", "de la Dan\n");
    let verificari = 0;
    const r = await dan.termina("Lucru.", {
      verifica: async () => {
        if (++verificari === 1) assert.equal((await ana.termina()).cum, "in-main");
        return true;
      },
    });
    assert.equal(r.cum, "in-main");
    assert.equal(verificari, 2);
    assert.equal(inMain("src/ana.txt").out, "de la Ana");
    assert.equal(inMain("src/dan.txt").out, "de la Dan");
  });

  it("fără drept de scriere în main, munca ajunge pe ramură și se cere unirea", async () => {
    const { om, github, inMain } = lume();
    const dan = om("dan");
    dan.incepe("reclame");
    fs.writeFileSync(
      path.join(github, "hooks/update"),
      '#!/bin/sh\n[ "$1" = refs/heads/main ] && { echo "protected branch" >&2; exit 1; }\nexit 0\n',
      { mode: 0o755 },
    );
    dan.scrie("src/dan.txt", "de la Dan\n");
    assert.equal((await dan.termina()).cum, "cere-ok");
    assert.ok(exista(github, "lucru/reclame"));
    assert.ok(!inMain("src/dan.txt").ok);
  });

  it("nu salvează chei sau lista privată și nu urcă fără mesaj", async () => {
    const { om } = lume();
    const dan = om("dan");
    dan.incepe("reclame");
    dan.scrie("invatat/.privat", "Numele Firmei\n");
    dan.scrie("src/dan.txt", "ceva\n");
    assert.equal((await dan.termina("")).cum, "oprit");
    assert.match((await dan.termina("Pentru Numele Firmei.")).spus, /lista ta privată/);
    dan.scrie(".env", "CHEIE=1\n");
    assert.match((await dan.termina()).spus, /\.env nu are ce căuta/);
    fs.rmSync(path.join(dan.dir, ".env"));
    const r = await dan.termina();
    assert.equal(r.cum, "in-main");
    assert.ok(!git(dan.dir, ["ls-files"]).out.includes(".privat"));
  });

  it("munca nesalvată din data trecută nu se pierde la început", () => {
    const { om } = lume();
    const dan = om("dan");
    dan.incepe("reclame");
    dan.scrie("src/dan.txt", "neterminat\n");
    assert.match(dan.incepe("reclame"), /1 fișiere schimbate și nesalvate/);
    assert.equal(dan.citeste("src/dan.txt"), "neterminat\n");
  });

  it("un „npm install” făcut pe alt calculator nu ajunge în repo și nu oprește pe nimeni", async () => {
    const { om, inMain } = lume();
    const dan = om("dan");
    dan.scrie("node_modules/legat/index.js", "// pentru Mac\n");
    dan.scrie("node_modules/altul/index.js", "// nou\n");
    dan.scrie("package-lock.json", '{ "peer": true }\n');
    assert.match(dan.incepe("reclame"), /Lucrezi pe ramura „lucru\/reclame”/);
    dan.scrie("invatat/reclame/nota.txt", "ceva\n");
    assert.equal((await dan.termina()).cum, "in-main");
    assert.equal(inMain("node_modules/legat/index.js").out, "// pentru Linux");
    assert.equal(inMain("package-lock.json").out, "{}");
    assert.ok(!inMain("node_modules/altul/index.js").ok);
    // Când chiar adaugă un program, lista lor urcă împreună cu package.json.
    dan.scrie("package.json", '{ "dependencies": {} }\n');
    assert.equal((await dan.termina()).cum, "in-main");
    assert.equal(inMain("package-lock.json").out, '{ "peer": true }');
  });

  it("textele de lucru nu ajung la vedere din greșeală", async () => {
    const { om, github, inMain } = lume();
    const dan = om("dan");
    dan.incepe("reclame");
    dan.scrie("lucru/reclama.txt", "Ofertă nepublicată.\n");
    dan.scrie("ofertă nouă.txt", "Altă ofertă nepublicată.\n");
    dan.scrie("src/dan.txt", "ceva\n");
    const r = await dan.termina();
    assert.equal(r.cum, "oprit");
    assert.match(r.spus, /unde vine ofertă nouă\.txt[\s\S]*lucru\//);
    assert.ok(!exista(github, "lucru/reclame"));
    fs.renameSync(path.join(dan.dir, "ofertă nouă.txt"), path.join(dan.dir, "lucru/oferta.txt"));
    assert.equal((await dan.termina()).cum, "in-main");
    assert.equal(git(dan.dir, ["ls-files", "lucru"]).out, "");
    assert.ok(inMain("src/dan.txt").ok);
  });

  it("numele cu diacritice și spații se văd întregi", async () => {
    const { om, inMain } = lume();
    const dan = om("dan");
    dan.incepe("reclame");
    dan.scrie("invatat/reclame/poză bună.txt", "ceva\n");
    assert.deepEqual(nesalvate(dan.dir), ["invatat/reclame/poză bună.txt"]);
    assert.equal((await dan.termina()).cum, "in-main");
    assert.ok(inMain("invatat/reclame/poză bună.txt").ok);
  });

  it("îi amintește agentului o singură dată să urce ce a învățat", async () => {
    const { om } = lume();
    const dan = om("dan");
    dan.incepe("reclame");
    assert.equal(aminteste(dan.dir), null);
    const nota = dan.invata("reclame", { titlu: "Poza cu mâna ajută", sens: "ajuta" });
    assert.deepEqual(neurcate(dan.dir), [nota.fisier]);
    assert.equal(aminteste(dan.dir, { stop_hook_active: true }), null);
    assert.equal(aminteste(dan.dir).decision, "block");
    assert.equal(aminteste(dan.dir), null, "a doua oară tace");
    git(dan.dir, ["add", "--all"]);
    git(dan.dir, ["commit", "--quiet", "--message", "Salvat, dar neurcat."]);
    assert.deepEqual(neurcate(dan.dir), [nota.fisier]);
    assert.equal((await dan.termina()).cum, "in-main");
    assert.deepEqual(neurcate(dan.dir), []);
    // Rămasă pe ramură, pentru OK-ul celuilalt, tot e pe GitHub, chiar dacă o copie cu o singură ramură nu o vede.
    dan.invata("reclame", { titlu: "Poza de aproape ajută", sens: "ajuta" });
    dan.scrie("REGULI-COMUNE.md", "Alte reguli.\n");
    assert.equal((await dan.termina()).cum, "cere-ok");
    git(dan.dir, ["update-ref", "-d", "refs/remotes/origin/lucru/reclame"]);
    assert.deepEqual(neurcate(dan.dir), []);
  });
});
