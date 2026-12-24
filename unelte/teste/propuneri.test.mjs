// Ce ține de amândoi sau de celălalt: cum se propune, cum se spune „da” și cum se retrage.
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { describe, it } from "node:test";
import { neurcate } from "../aminteste.mjs";
import { exista, git, nesalvate, plec, ramuraDeAcum } from "../git.mjs";
import { propuneri } from "../propuneri.mjs";
import { lume } from "./lume.mjs";

describe("propunerile", () => {
  it("ce e de amândoi pleacă singur, ca propunere, iar restul ajunge în main", async () => {
    const { om, inMain, asteapta, github } = lume();
    const dan = om("dan");
    dan.incepe("reclame");
    dan.scrie("REGULI-COMUNE.md", "Alte reguli.\n");
    dan.scrie("src/dan.txt", "de la Dan\n");
    const vazute = [];
    const r = await dan.termina("Reguli mai clare.", {
      verifica: async () => {
        vazute.push(dan.citeste("REGULI-COMUNE.md").trim());
        return true;
      },
    });
    assert.equal(r.cum, "in-main-si-propunere");
    assert.deepEqual(vazute, ["Alte reguli.", "Reguli."], "partea lui e verificată și singură");
    assert.equal(inMain("src/dan.txt").out, "de la Dan");
    assert.equal(inMain("REGULI-COMUNE.md").out, "Reguli.");
    assert.match(r.spus, /1 fișier e în main[\s\S]*REGULI-COMUNE\.md \(de amândoi\)/);
    const [ramura, ...altele] = asteapta();
    assert.match(ramura, /^propunere\/reclame-\d{14}-[0-9a-f]{4}$/);
    assert.deepEqual(altele, []);
    assert.equal(
      git(github, ["diff", "--name-only", "main", ramura]).out,
      "REGULI-COMUNE.md",
      "propunerea are doar ce trebuie hotărât",
    );
    // La el rămâne varianta comună, pe aceeași ramură de lucru, și nu se propune a doua oară.
    assert.equal(ramuraDeAcum(dan.dir), "lucru/reclame");
    assert.equal(dan.citeste("REGULI-COMUNE.md"), "Reguli.\n");
    assert.deepEqual(nesalvate(dan.dir), []);
    assert.equal((await dan.termina()).cum, "nimic");
    assert.match(dan.incepe("reclame"), /AȘTEAPTĂ „DA”-UL CELUILALT\n.*Reguli mai clare/);
  });

  it("celălalt vede propunerea, o acceptă, și ea intră în main", async () => {
    const { om, inMain, asteapta } = lume();
    const [ana, dan] = [om("ana"), om("dan")];
    ana.incepe("clipuri");
    dan.incepe("reclame");
    dan.scrie("REGULI-COMUNE.md", "Alte reguli.\n");
    dan.scrie("unelte/veche.mjs", "// de la Dan\n");
    assert.equal((await dan.termina("Reguli mai clare.")).cum, "cere-ok");
    const [ramura] = asteapta();
    const lista = ana.incepe("clipuri");
    assert.match(lista, /AȘTEAPTĂ „DA”-UL OMULUI TĂU[\s\S]*Reguli mai clare/);
    assert.ok(lista.includes(`npm run gata -- --accept ${ramura}`));
    const alLui = await dan.termina("", { accept: ramura });
    assert.match(alLui.spus, /E propunerea ta/);
    assert.equal(alLui.cum, "oprit");
    ana.scrie("src/ana.txt", "de la Ana\n");
    assert.equal((await ana.termina("", { accept: ramura })).cum, "oprit", "are ceva nesalvat");
    assert.equal((await ana.termina("Lucru.", { accept: ramura })).cum, "in-main");
    assert.equal(inMain("REGULI-COMUNE.md").out, "Alte reguli.");
    assert.ok(inMain("unelte/veche.mjs").ok);
    assert.equal(inMain("src/ana.txt").out, "de la Ana");
    assert.deepEqual(asteapta(), []);
    assert.doesNotMatch(ana.incepe("clipuri"), /AȘTEAPTĂ/);
    assert.match(
      dan.incepe("reclame"),
      /CE E NOU[\s\S]*Acceptat: Reguli mai clare\. {2}\[de amândoi, comun\]/,
    );
    assert.equal(dan.citeste("REGULI-COMUNE.md"), "Alte reguli.\n");
  });

  it("o propunere pe același rând cu o schimbare din main se hotărăște de mână, apoi intră", async () => {
    const { om, inMain, asteapta } = lume();
    const [ana, dan] = [om("ana"), om("dan")];
    ana.incepe("clipuri");
    dan.incepe("reclame");
    dan.scrie("REGULI-COMUNE.md", "Regulile lui Dan.\n");
    ana.scrie("REGULI-COMUNE.md", "Regulile Anei.\n");
    await dan.termina("Dan.");
    dan.incepe("reclame");
    await ana.termina("Ana.");
    const aleAnei = asteapta().find((name) => name.includes("clipuri"));
    const aleLuiDan = asteapta().find((name) => name.includes("reclame"));
    assert.equal((await dan.termina("", { accept: aleAnei })).cum, "in-main");
    ana.incepe("clipuri");
    const r = await ana.termina("", { accept: aleLuiDan });
    assert.equal(r.cum, "conflict");
    assert.ok(r.spus.includes(`git merge origin/${aleLuiDan}`));
    assert.ok(r.spus.includes(`--accept ${aleLuiDan}`));
    git(ana.dir, ["merge", `origin/${aleLuiDan}`], { poatePica: true });
    ana.scrie("REGULI-COMUNE.md", "Regulile amândurora.\n");
    git(ana.dir, ["commit", "--quiet", "--all", "--message", "Ales împreună."]);
    assert.equal((await ana.termina("", { accept: aleLuiDan })).cum, "in-main");
    assert.equal(inMain("REGULI-COMUNE.md").out, "Regulile amândurora.");
    assert.deepEqual(asteapta(), []);
  });

  it("dacă o propunere nu trece verificarea, spune cum o repari și cum renunți", async () => {
    const { om, asteapta } = lume();
    const [ana, dan] = [om("ana"), om("dan")];
    ana.incepe("clipuri");
    dan.incepe("reclame");
    dan.scrie("REGULI-COMUNE.md", "Alte reguli.\n");
    await dan.termina("Reguli mai clare.");
    const r = await ana.termina("", { accept: asteapta()[0], verifica: async () => false });
    assert.equal(r.cum, "pica");
    const [, inapoi] = /git (reset --keep [0-9a-f]{12})/.exec(r.spus);
    git(ana.dir, inapoi.split(" "));
    assert.equal(ana.citeste("REGULI-COMUNE.md"), "Reguli.\n");
    assert.equal((await ana.termina("")).cum, "nimic");
    assert.equal(asteapta().length, 1);
  });

  it("o propunere retrasă dispare de la celălalt, dar nu se pierde", async () => {
    const { om, asteapta } = lume();
    const [ana, dan] = [om("ana"), om("dan")];
    ana.incepe("clipuri");
    dan.incepe("reclame");
    dan.scrie("REGULI-COMUNE.md", "Alte reguli.\n");
    await dan.termina("Reguli mai clare.");
    const [ramura] = asteapta();
    assert.match((await ana.termina("", { retrag: ramura })).spus, /e propunerea celuilalt/);
    assert.equal(asteapta().length, 1);
    assert.equal((await dan.termina("", { retrag: ramura })).cum, "retrasa");
    assert.deepEqual(asteapta(), []);
    assert.doesNotMatch(ana.incepe("clipuri"), /AȘTEAPTĂ/);
    const copie = ramura.replace("propunere", "retras");
    assert.equal(git(dan.dir, ["show", `${copie}:REGULI-COMUNE.md`]).out, "Alte reguli.");
  });

  it("o propunere primită cu butonul de pe GitHub nu mai e cerută, nici după alte schimbări", async () => {
    const { om, asteapta } = lume();
    const [ana, dan] = [om("ana"), om("dan")];
    dan.incepe("reclame");
    dan.scrie("REGULI-COMUNE.md", "Alte reguli.\n");
    await dan.termina("Reguli mai clare.");
    const [ramura] = asteapta();
    // „Squash and merge”: alt commit, același conținut. Apoi cineva mai schimbă o dată fișierul.
    git(ana.dir, ["fetch", "--quiet", "origin"]);
    git(ana.dir, ["checkout", "--quiet", `origin/${ramura}`, "--", "."]);
    git(ana.dir, ["commit", "--quiet", "--message", "Unit de pe GitHub."]);
    ana.scrie("REGULI-COMUNE.md", "Reguli și mai noi.\n");
    git(ana.dir, ["commit", "--quiet", "--all", "--message", "Încă o schimbare."]);
    git(ana.dir, ["push", "--quiet", "origin", "HEAD:refs/heads/main"]);
    assert.equal(asteapta().length, 1, "ramura a rămas pe GitHub");
    assert.doesNotMatch(ana.incepe("clipuri"), /AȘTEAPTĂ/);
    assert.doesNotMatch(dan.incepe("reclame"), /AȘTEAPTĂ/);
  });

  it("ce e în segmentul celuilalt cere „da”-ul lui, iar ce ștergi de acolo la fel", async () => {
    const { om, inMain, asteapta, github } = lume();
    const dan = om("dan");
    dan.incepe("reclame");
    fs.rmSync(path.join(dan.dir, "laborator/pagina/clipuri/text.js"));
    dan.scrie("src/dan.txt", "de la Dan\n");
    const r = await dan.termina();
    assert.match(r.spus, /clipuri\/text\.js \(segmentul clipuri\)/);
    assert.ok(inMain("laborator/pagina/clipuri/text.js").ok);
    assert.equal(
      git(github, ["diff", "--name-status", "main", asteapta()[0]]).out,
      "D\tlaborator/pagina/clipuri/text.js",
    );
    assert.equal(propuneri(dan.dir).length, 1);
  });

  it("ce doar adaugă în partea celuilalt intră direct; ce ar înlocui din ea i se arată întâi", async () => {
    const { om, inMain, asteapta } = lume();
    const dan = om("dan");
    dan.incepe("reclame");
    dan.scrie("laborator/pagina/clipuri/text.js", "// clipuri\n// de la Dan: încă o regulă\n");
    dan.scrie("invatat/clipuri/idee.txt", "o idee pentru clipuri\n");
    assert.equal((await dan.termina("Am adăugat.")).cum, "in-main");
    assert.match(inMain("laborator/pagina/clipuri/text.js").out, /încă o regulă/);
    dan.scrie(
      "laborator/pagina/clipuri/text.js",
      "// clipuri, altfel\n// de la Dan: încă o regulă\n",
    );
    assert.equal((await dan.termina("Am schimbat.")).cum, "cere-ok");
    assert.match(inMain("laborator/pagina/clipuri/text.js").out, /^\/\/ clipuri\n/);
    assert.equal(asteapta().length, 1);
  });

  it("stăpânul repo-ului nu cere „da”-ul nimănui, dar află dacă a umblat prin munca celuilalt", async () => {
    const { om, inMain, asteapta } = lume();
    const [ana, dan] = [om("ana"), om("dan")];
    const { repo } = JSON.parse(ana.citeste("invatat/segmente.json"));
    git(ana.dir, ["config", "nous.cont", repo.split("/")[0].toUpperCase()]);
    dan.incepe("reclame");
    dan.scrie("laborator/pagina/reclame/text.js", "// de la Dan\n// încă un rând\n");
    assert.equal((await dan.termina("O regulă.")).cum, "in-main");
    ana.incepe("clipuri");
    ana.scrie("REGULI-COMUNE.md", "Reguli mai scurte.\n");
    ana.scrie("laborator/pagina/reclame/nou.js", "// de la Ana\n");
    const doarAdauga = await ana.termina("Reguli mai scurte.");
    assert.equal(doarAdauga.cum, "in-main");
    assert.equal(inMain("REGULI-COMUNE.md").out, "Reguli mai scurte.");
    assert.doesNotMatch(doarAdauga.spus, /partea celuilalt/);
    // Intră și asta, însă agentul ei e trimis să pună la loc ce era scris de el.
    ana.scrie("laborator/pagina/reclame/text.js", "// de la Dan\n");
    assert.match((await ana.termina("x", { proba: true })).spus, /Ar ajunge direct[^]*text\.js/);
    const umblat = await ana.termina("Mai scurt.");
    assert.equal(umblat.cum, "in-main");
    assert.match(umblat.spus, /partea celuilalt:[^]*reclame\/text\.js[^]*Munca lui nu se șterge/);
    assert.equal(asteapta().length, 0);
    // La celălalt rămâne cum era: regulile comune așteaptă „da”-ul ei.
    dan.incepe("reclame");
    dan.scrie("REGULI-COMUNE.md", "Regulile lui Dan.\n");
    assert.equal((await dan.termina("Alte reguli.")).cum, "cere-ok");
    assert.equal(inMain("REGULI-COMUNE.md").out, "Reguli mai scurte.");
    assert.match(ana.incepe("clipuri"), /AȘTEAPTĂ „DA”-UL OMULUI TĂU/);
  });

  it("clipurile și filmele sunt ale aceluiași om: între ele nu cere nimeni voie", async () => {
    const { om, inMain } = lume();
    const ana = om("ana");
    ana.incepe("clipuri");
    ana.scrie("laborator/pagina/filme/text.js", "// filme\n");
    assert.equal((await ana.termina()).cum, "in-main");
    assert.ok(inMain("laborator/pagina/filme/text.js").ok);
  });

  it("dacă partea lui nu se leagă fără ce așteaptă un „da”, pleacă împreună", async () => {
    const { om, inMain, asteapta, github } = lume();
    const dan = om("dan");
    dan.incepe("reclame");
    dan.scrie("REGULI-COMUNE.md", "Alte reguli.\n");
    dan.scrie("src/dan.txt", "merge doar cu regulile noi\n");
    const r = await dan.termina("Lucru.", {
      verifica: async () => dan.citeste("REGULI-COMUNE.md") === "Alte reguli.\n",
    });
    assert.equal(r.cum, "cere-ok");
    assert.ok(!inMain("src/dan.txt").ok);
    assert.equal(
      git(github, ["diff", "--name-only", "main", asteapta()[0]]).out,
      "REGULI-COMUNE.md\nsrc/dan.txt",
    );
    assert.equal(ramuraDeAcum(dan.dir), "lucru/reclame");
  });

  it("o verificare oprită la mijloc nu-l lasă între ramuri", async () => {
    const { om } = lume();
    const dan = om("dan");
    dan.incepe("reclame");
    dan.scrie("REGULI-COMUNE.md", "Alte reguli.\n");
    dan.scrie("src/dan.txt", "ceva\n");
    let verificari = 0;
    await assert.rejects(
      dan.termina("Lucru.", {
        verifica: async () => {
          if (++verificari === 2) throw new Error("s-a închis laptopul");
          return true;
        },
      }),
    );
    assert.equal(ramuraDeAcum(dan.dir), "lucru/reclame");
    assert.equal(dan.citeste("REGULI-COMUNE.md"), "Alte reguli.\n");
    // Oprit de tot, fără să apuce să se întoarcă singur.
    plec(dan.dir);
    git(dan.dir, ["switch", "--quiet", "--detach", "origin/main"]);
    dan.incepe("reclame");
    assert.equal(ramuraDeAcum(dan.dir), "lucru/reclame");
    assert.ok(!fs.existsSync(path.join(dan.dir, ".git/nous.ramura")));
    assert.equal((await dan.termina()).cum, "in-main-si-propunere");
  });

  it("listele făcute de calculator nu dau niciodată conflict", async () => {
    const { om, inMain } = lume();
    const [ana, dan] = [om("ana"), om("dan")];
    const lista = "laborator/REGULI.md";
    const refa = (cine) => async () => {
      const bucati = ["clipuri", "reclame"].map((name) => {
        const file = path.join(cine.dir, `laborator/pagina/${name}/text.js`);
        return fs.existsSync(file) ? fs.readFileSync(file, "utf8") : "";
      });
      cine.scrie(lista, bucati.join(""));
    };
    for (const [cine, segment] of [
      [ana, "clipuri"],
      [dan, "reclame"],
    ]) {
      cine.incepe(segment);
      cine.scrie(`laborator/pagina/${segment}/text.js`, `// nou la ${segment}\n`);
      await refa(cine)();
    }
    assert.equal((await ana.termina("Lucru.", { refa: refa(ana) })).cum, "in-main");
    assert.equal((await dan.termina("Lucru.", { refa: refa(dan) })).cum, "in-main");
    assert.equal(inMain(lista).out, "// nou la clipuri\n// nou la reclame");
    // Dacă schimbă și în segmentul celuilalt, lista din main o arată doar pe cea primită.
    dan.scrie("laborator/pagina/clipuri/text.js", "// altfel\n");
    dan.scrie("laborator/pagina/reclame/text.js", "// și mai nou\n");
    await refa(dan)();
    const r = await dan.termina("Lucru.", { refa: refa(dan) });
    assert.equal(r.cum, "in-main-si-propunere");
    assert.equal(inMain(lista).out, "// nou la clipuri\n// și mai nou");
    assert.deepEqual(nesalvate(dan.dir), []);
  });

  it("merge și pe o copie scurtă, făcută cât timp așteaptă o propunere", async () => {
    const { om, inMain, asteapta } = lume();
    const dan = om("dan");
    dan.incepe("reclame");
    dan.scrie("REGULI-COMUNE.md", "Alte reguli.\n");
    dan.scrie("src/dan.txt", "de la Dan\n");
    await dan.termina("Reguli mai clare.");
    dan.scrie("src/dan.txt", "de la Dan, din nou\n");
    await dan.termina();
    const ana = om("ana", "--depth", "1");
    assert.match(ana.incepe("clipuri"), /PRIMA TA SESIUNE[\s\S]*AȘTEAPTĂ „DA”-UL OMULUI TĂU/);
    assert.equal((await ana.termina("", { accept: asteapta()[0] })).cum, "in-main");
    assert.equal(inMain("REGULI-COMUNE.md").out, "Alte reguli.");
    assert.equal(inMain("src/dan.txt").out, "de la Dan, din nou");
  });

  it("fără drept de scriere în main, munca se adună pe ramură și se cere unirea", async () => {
    const { om, github, inMain, asteapta, inchideMain } = lume();
    const dan = om("dan");
    dan.incepe("reclame");
    inchideMain();
    dan.scrie("src/dan.txt", "de la Dan\n");
    const r = await dan.termina();
    assert.equal(r.cum, "cere-ok");
    assert.match(r.spus, /nu lasă scrierea direct în main/);
    assert.ok(exista(github, "lucru/reclame"));
    assert.ok(!inMain("src/dan.txt").ok);
    dan.scrie("REGULI-COMUNE.md", "Alte reguli.\n");
    assert.match((await dan.termina()).spus, /„da”-ul celuilalt pentru:\n {2}- REGULI-COMUNE/);
    assert.equal(git(github, ["show", "lucru/reclame:src/dan.txt"]).out, "de la Dan");
    assert.equal(git(github, ["show", "lucru/reclame:REGULI-COMUNE.md"]).out, "Alte reguli.");
    assert.deepEqual(asteapta(), []);
    assert.equal(dan.citeste("REGULI-COMUNE.md"), "Alte reguli.\n", "munca lui rămâne la el");
    assert.deepEqual(neurcate(dan.dir), []);
  });
});
