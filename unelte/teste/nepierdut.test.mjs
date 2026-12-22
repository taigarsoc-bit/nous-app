// Ce s-a pierdut, a scăpat sau s-a blocat la probele făcute de alții: fiecare caz rămâne aici, ca să nu se întoarcă.
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { describe, it } from "node:test";
import { aduceMain, altRepo, git, lacat, nesalvate, ramuraDeAcum, setare } from "../git.mjs";
import { cuvintePrivate } from "../privat.mjs";
import { dateAscunse, semneDeConflict } from "../verifica.mjs";
import { lume } from "./lume.mjs";

const salveazaDeMana = (om, mesaj) => {
  git(om.dir, ["add", "--all"]);
  git(om.dir, ["commit", "--quiet", "--message", mesaj]);
};
const doi = () => {
  const l = lume();
  const [ana, dan] = [l.om("ana"), l.om("dan")];
  ana.incepe("clipuri");
  dan.incepe("reclame");
  return { ...l, ana, dan };
};

describe("nimic nu se pierde", () => {
  it("noutățile aduse de altcineva în timpul verificării nu acoperă munca celuilalt", async () => {
    for (const cuRegula of [false, true]) {
      const { ana, dan, inMain, github, asteapta } = doi();
      ana.scrie("src/comun.txt", "unu\ndoi\ntrei\nmunca Anei\n");
      ana.scrie("src/ana.txt", "de la Ana\n");
      dan.scrie("src/comun.txt", "UNU\ndoi\ntrei\n");
      if (cuRegula) dan.scrie("REGULI-COMUNE.md", "Alte reguli.\n");
      let verificari = 0;
      const r = await dan.termina("Dan.", {
        verifica: async () => {
          if (++verificari === 1) {
            assert.equal((await ana.termina("Ana.")).cum, "in-main");
            // Un editor deschis, altă sesiune sau altă copie aduce noutățile chiar acum.
            aduceMain(dan.dir);
          }
          return true;
        },
      });
      assert.equal(r.cum, cuRegula ? "in-main-si-propunere" : "in-main");
      assert.equal(inMain("src/comun.txt").out, "UNU\ndoi\ntrei\nmunca Anei");
      assert.equal(inMain("src/ana.txt").out, "de la Ana");
      if (cuRegula)
        assert.equal(
          git(github, ["diff", "--name-status", "main", asteapta()[0]]).out,
          "M\tREGULI-COMUNE.md",
        );
    }
  });

  it("ce s-a salvat de mână pe main sau între ramuri vine pe ramura de lucru", async () => {
    const { ana, dan, inMain } = doi();
    // Dan: pe main, când are deja o ramură de lucru.
    git(dan.dir, ["switch", "--quiet", "--create", "main", "origin/main"], { poatePica: true });
    git(dan.dir, ["switch", "--quiet", "main"], { poatePica: true });
    dan.scrie("src/dan.txt", "pe main\n");
    salveazaDeMana(dan, "Direct pe main.");
    assert.match(dan.incepe("reclame"), /l-am adus pe ramura „lucru\/reclame-\d{14}”/);
    assert.equal(dan.citeste("src/dan.txt"), "pe main\n");
    assert.equal((await dan.termina()).cum, "in-main");
    assert.ok(inMain("src/dan.txt").ok);
    // Ana: între ramuri.
    git(ana.dir, ["switch", "--quiet", "--detach"]);
    ana.scrie("src/ana.txt", "între ramuri\n");
    salveazaDeMana(ana, "Între ramuri.");
    assert.match(ana.incepe("clipuri"), /ca să nu se piardă/);
    assert.equal(ana.citeste("src/ana.txt"), "între ramuri\n");
  });

  it("munca uitată pe altă ramură se spune, iar „nimic de urcat” nu o ascunde", async () => {
    const { dan } = doi();
    git(dan.dir, ["switch", "--quiet", "--create", "idee"]);
    dan.scrie("src/idee.txt", "o idee\n");
    salveazaDeMana(dan, "O idee.");
    git(dan.dir, ["switch", "--quiet", "lucru/reclame"]);
    assert.match(dan.incepe("reclame"), /ALTE RAMURI[^]*- idee, [\d-]+: „O idee\.”, 1 fișier/);
    const r = await dan.termina();
    assert.equal(r.cum, "nimic");
    assert.match(r.spus, /ce e pe ramura asta e deja în main[^]*- idee/);
    git(dan.dir, ["merge", "--quiet", "idee"]);
    assert.equal((await dan.termina("Ideea.")).cum, "in-main");
    assert.doesNotMatch(dan.incepe("reclame"), /ALTE RAMURI/);
  });

  it("o propunere ștearsă de pe GitHub se spune o dată, iar textul ei rămâne", async () => {
    const { ana, dan, asteapta, github } = doi();
    dan.scrie("REGULI-COMUNE.md", "Trei ore de muncă.\n");
    await dan.termina("Reguli noi.");
    const [ramura] = asteapta();
    git(ana.dir, ["push", "--quiet", "origin", "--delete", ramura]);
    const [, copie] = /NU S-A PRIMIT[^]*„Reguli noi\.”[^]*pe ramura (retras\/\S+):/.exec(
      dan.incepe("reclame"),
    );
    assert.equal(git(dan.dir, ["show", `${copie}:REGULI-COMUNE.md`]).out, "Trei ore de muncă.");
    assert.doesNotMatch(dan.incepe("reclame"), /NU S-A PRIMIT|ALTE RAMURI/);
    // Una primită, chiar și cu textul ales din nou, nu e luată drept refuzată.
    dan.scrie("REGULI-COMUNE.md", "Regulile lui Dan.\n");
    await dan.termina("Încă o dată.");
    const [alta] = asteapta();
    ana.incepe("clipuri");
    git(ana.dir, ["merge", "--quiet", "--no-edit", `origin/${alta}`]);
    ana.scrie("REGULI-COMUNE.md", "Regulile amândurora.\n");
    salveazaDeMana(ana, "Ales.");
    assert.equal((await ana.termina("", { accept: alta })).cum, "in-main");
    assert.doesNotMatch(dan.incepe("reclame"), /NU S-A PRIMIT/);
    assert.equal(git(dan.dir, ["branch", "--list", "propunere/*"]).out, "");
    assert.equal(git(github, ["show", "main:REGULI-COMUNE.md"]).out, "Regulile amândurora.");
  });

  it("două propuneri din aceeași secundă ajung amândouă, iar una care schimbă doar dreptul unui fișier se vede", async () => {
    const { om, ana, dan, asteapta } = doi();
    const danAcasa = om("dan-acasa");
    danAcasa.incepe("reclame");
    dan.scrie("REGULI-COMUNE.md", "De la birou.\n");
    danAcasa.scrie("REGULI-COMUNE.md", "De acasă.\n");
    await Promise.all([dan.termina("Birou."), danAcasa.termina("Acasă.")]);
    assert.equal(asteapta().length, 2);
    fs.chmodSync(path.join(dan.dir, "package.json"), 0o755);
    assert.equal((await dan.termina("Dreptul.")).cum, "cere-ok");
    assert.match(ana.incepe("clipuri"), /„Dreptul\.” schimbă package\.json/);
  });
});

describe("nimic nu scapă la vedere", () => {
  it("un commit făcut de mână nu trece de pază", async () => {
    const { dan, inMain, github } = doi();
    dan.scrie("src/.env.production", "PAROLA=adevarata\n");
    salveazaDeMana(dan, "Text nou.");
    assert.match((await dan.termina()).spus, /Nu urc: src\/\.env\.production nu are ce căuta/);
    fs.rmSync(path.join(dan.dir, "src/.env.production"));
    dan.scrie("clienti/lista.txt", "clienți\n");
    dan.scrie("src/bun.txt", "bun\n");
    salveazaDeMana(dan, "Lista.");
    assert.match((await dan.termina()).spus, /unde vine clienti\/lista\.txt/);
    fs.mkdirSync(path.join(dan.dir, "lucru"), { recursive: true });
    fs.renameSync(path.join(dan.dir, "clienti/lista.txt"), path.join(dan.dir, "lucru/lista.txt"));
    assert.equal((await dan.termina("Doar ce e bun.")).cum, "in-main");
    assert.ok(inMain("src/bun.txt").ok && !inMain("clienti/lista.txt").ok);
    assert.doesNotMatch(
      git(github, ["log", "--all", "--name-only", "--format="]).out,
      /env\.production|lista\.txt/,
      "nici în istorie nu rămâne nimic",
    );
  });

  it("un fișier mare scos înainte de urcare nu rămâne în istoria de pe GitHub", async () => {
    const { dan, github } = doi();
    dan.scrie("reclame/film.txt", "x".repeat(300_000));
    const sha = git(dan.dir, ["hash-object", "reclame/film.txt"]).out;
    assert.equal((await dan.termina("Film.", { verifica: async () => false })).cum, "pica");
    dan.scrie("reclame/film.txt", "un link\n");
    assert.equal((await dan.termina("Un link.")).cum, "in-main");
    assert.ok(!git(github, ["rev-list", "--objects", "--all"]).out.includes(sha));
  });

  it("o împărțire a dosarelor schimbată aici nu dă voie la partea celuilalt", async () => {
    const { dan, inMain } = doi();
    const impartire = JSON.parse(dan.citeste("invatat/segmente.json"));
    impartire.segmente.reclame.dosare.push("laborator/pagina/clipuri/");
    impartire.segmente.clipuri.dosare = [];
    dan.scrie("invatat/segmente.json", JSON.stringify(impartire));
    dan.scrie("laborator/pagina/clipuri/text.js", "// de la Dan\n");
    assert.equal((await dan.termina("Al meu.")).cum, "cere-ok");
    assert.equal(inMain("laborator/pagina/clipuri/text.js").out, "// clipuri");
  });

  it("o copie făcută cu „Fork” se spune, nu se urcă în gol", async () => {
    const { dan, github } = doi();
    const config = JSON.parse(dan.citeste("invatat/segmente.json"));
    const fork = "https://github.com/altcineva/nous-app";
    git(dan.dir, ["config", `url.file://${github}.insteadOf`, fork]);
    git(dan.dir, ["remote", "set-url", "origin", fork]);
    dan.scrie("src/dan.txt", "ceva\n");
    const r = await dan.termina();
    assert.equal(r.cum, "oprit");
    assert.match(r.spus, /Fork[^]*Munca ta e salvată aici/);
    assert.match(dan.incepe("reclame"), /REZOLVĂ ASTA ÎNTÂI[^]*Fork/);
    for (const url of [
      `https://github.com/${config.repo}.git`,
      `git@github.com:${config.repo.toUpperCase()}`,
      `http://127.0.0.1:4000/git/${config.repo}`,
      github,
    ]) {
      setare(dan.dir, "remote.origin.url", url);
      assert.equal(altRepo(dan.dir, config), null, url);
    }
  });
});

describe("nimic nu rămâne blocat", () => {
  it("o unire lăsată la jumătate se spune, se încheie când e aleasă și nu pierde programele celuilalt", async () => {
    const { ana, dan, inMain } = doi();
    ana.scrie("src/comun.txt", "zice Ana\n");
    ana.scrie("node_modules/nou/index.js", "// program nou\n");
    ana.scrie("package.json", '{ "nou": 1 }\n');
    git(ana.dir, ["add", "--all"]);
    git(ana.dir, ["add", "--force", "node_modules/nou"]);
    git(ana.dir, ["commit", "--quiet", "--message", "Program nou."]);
    git(ana.dir, ["push", "--quiet", "origin", "HEAD:refs/heads/main"]);
    dan.scrie("src/comun.txt", "zice Dan\n");
    const prima = await dan.termina();
    assert.equal(prima.cum, "conflict");
    assert.match(prima.spus, /git merge origin\/main/);
    git(dan.dir, ["merge", "origin/main"], { poatePica: true });
    for (const spus of [dan.incepe("reclame"), (await dan.termina()).spus])
      assert.match(
        spus,
        /unire neterminată[^]*src\/comun\.txt[^]*git add src\/comun\.txt && git commit/,
      );
    // Adăugat cu tot cu semnele conflictului: verificarea le vede.
    git(dan.dir, ["add", "src/comun.txt"]);
    assert.match(semneDeConflict(dan.dir, "origin/main").join(), /src\/comun\.txt: au rămas/);
    dan.scrie("src/comun.txt", "zic amândoi\n");
    git(dan.dir, ["add", "src/comun.txt"]);
    assert.deepEqual(semneDeConflict(dan.dir, "origin/main"), []);
    assert.equal((await dan.termina("Ales.")).cum, "in-main");
    assert.equal(inMain("src/comun.txt").out, "zic amândoi");
    assert.ok(inMain("node_modules/nou/index.js").ok);
    // Un rebase nu se încheie singur, dar se spune cum.
    ana.incepe("clipuri");
    ana.scrie("src/comun.txt", "Ana, iar\n");
    salveazaDeMana(ana, "Iar.");
    dan.scrie("src/comun.txt", "Dan, iar\n");
    assert.equal((await dan.termina()).cum, "in-main");
    aduceMain(ana.dir);
    git(ana.dir, ["rebase", "origin/main"], { poatePica: true });
    assert.match(ana.incepe("clipuri"), /git rebase --continue[^]*git rebase --abort/);
    assert.match((await ana.termina()).spus, /git rebase --abort/);
  });

  it("fișierele mutate, șterse sau dispărute după „git add” se salvează", async () => {
    const { dan, inMain } = doi();
    dan.scrie("reclame/poză veche.md", "poză\n");
    dan.scrie("reclame/b.md", "b\n");
    dan.scrie("reclame/c.md", "c\n");
    assert.equal((await dan.termina()).cum, "in-main");
    git(dan.dir, ["mv", "reclame/poză veche.md", "reclame/poză nouă.md"]);
    git(dan.dir, ["rm", "--quiet", "reclame/b.md"]);
    fs.rmSync(path.join(dan.dir, "reclame/c.md"));
    git(dan.dir, ["add", "--all"]);
    assert.equal((await dan.termina("Am mutat.")).cum, "in-main");
    assert.ok(inMain("reclame/poză nouă.md").ok);
    for (const name of ["reclame/poză veche.md", "reclame/b.md", "reclame/c.md"])
      assert.ok(!inMain(name).ok, name);
    dan.scrie("reclame/d.md", "d\n");
    git(dan.dir, ["add", "reclame/d.md"]);
    fs.rmSync(path.join(dan.dir, "reclame/d.md"));
    assert.equal((await dan.termina("Nimic.")).cum, "nimic");
  });

  it("o copie a altei sesiuni, pusă în dosar, nu strică verificarea și nu urcă", async () => {
    const { dan, inMain } = doi();
    dan.scrie("invatat/.privat", "Numele Firmei\n");
    git(dan.dir, ["worktree", "add", "--quiet", "-b", "alta", ".claude/worktrees/alta"]);
    git(dan.dir, ["worktree", "add", "--quiet", "-b", "inca-una", "reclame/copie"]);
    dan.scrie("reclame/idee.md", "o idee\n");
    assert.deepEqual(nesalvate(dan.dir), ["reclame/idee.md"]);
    assert.deepEqual(dateAscunse(dan.dir, "origin/main", []), { gasite: [], necitite: [] });
    assert.equal((await dan.termina("Idee.")).cum, "in-main");
    assert.ok(!inMain("reclame/copie").ok);
    // Copia nu are lista de nume; o citește din dosarul din care a fost făcută.
    assert.deepEqual(cuvintePrivate(path.join(dan.dir, ".claude/worktrees/alta")), [
      "Numele Firmei",
    ]);
    // Pusă cu mâna printre fișiere, e oprită.
    git(dan.dir, ["add", "--force", "reclame/copie"]);
    git(dan.dir, ["commit", "--quiet", "--message", "Cu tot cu copie."]);
    assert.match((await dan.termina()).spus, /reclame\/copie: e un alt repo/);
  });

  it("două sesiuni în același dosar nu își mută ramura una alteia", async () => {
    const { dan, inMain, asteapta } = doi();
    dan.scrie("REGULI-COMUNE.md", "Alte reguli.\n");
    dan.scrie("src/dan.txt", "ceva\n");
    const vazute = [];
    const r = await dan.termina("Lucru.", {
      verifica: async () => {
        vazute.push(dan.incepe("reclame"), (await dan.termina()).cum);
        return true;
      },
    });
    assert.equal(r.cum, "in-main-si-propunere");
    assert.match(vazute[0], /Altă sesiune verifică/);
    assert.equal(vazute[1], "ocupat");
    assert.equal(inMain("REGULI-COMUNE.md").out, "Reguli.");
    assert.equal(asteapta().length, 1);
    // Dacă totuși cineva mută ramura cu mâna, nu urcă altceva decât ce s-a verificat.
    dan.scrie("REGULI-COMUNE.md", "Și mai noi.\n");
    dan.scrie("src/dan.txt", "altceva\n");
    let verificari = 0;
    const mutat = await dan.termina("Lucru.", {
      verifica: async () => {
        if (++verificari === 2) git(dan.dir, ["switch", "--quiet", "lucru/reclame"]);
        return true;
      },
    });
    assert.equal(mutat.cum, "oprit");
    assert.match(mutat.spus, /Cât am verificat/);
    assert.equal(inMain("src/dan.txt").out, "ceva");
    assert.equal((await dan.termina("Lucru.")).cum, "in-main-si-propunere");
    // Lacătul unei sesiuni închise brusc nu mai ține pe nimeni.
    fs.writeFileSync(path.join(dan.dir, ".git/nous.lock"), "999999999");
    assert.equal((await dan.termina()).cum, "nimic");
    lacat(dan.dir)();
  });

  it("o propunere care nu se mai potrivește nu încurcă munca celui care o acceptă", async () => {
    const { ana, dan, inMain, asteapta } = doi();
    dan.scrie("REGULI-COMUNE.md", "Regulile lui Dan.\n");
    await dan.termina("Dan propune.");
    const [ramura] = asteapta();
    const altul = dan;
    git(altul.dir, ["switch", "--quiet", "--detach", "origin/main"]);
    altul.scrie("REGULI-COMUNE.md", "Schimbate direct.\n");
    salveazaDeMana(altul, "Direct.");
    git(altul.dir, ["push", "--quiet", "origin", "HEAD:refs/heads/main"]);
    ana.scrie("src/ana.txt", "de la Ana\n");
    const r = await ana.termina("Lucrul Anei.", { accept: ramura });
    assert.equal(r.cum, "conflict");
    assert.match(r.spus, /Propunerea nu se mai potrivește[^]*npm run gata\./);
    assert.equal(ana.citeste("REGULI-COMUNE.md"), "Schimbate direct.\n");
    assert.equal((await ana.termina()).cum, "in-main");
    assert.equal(inMain("src/ana.txt").out, "de la Ana");
    assert.equal(asteapta().length, 1);
  });

  it("fără internet, munca se salvează aici și nimeni nu zice că e la zi", async () => {
    const { ana, dan, github, inMain } = doi();
    ana.scrie("src/ana.txt", "de la Ana\n");
    await ana.termina();
    fs.renameSync(github, `${github}-plecat`);
    const spus = dan.incepe("reclame");
    assert.match(spus, /Nu am putut lua noutățile\. Nu ajung la GitHub/);
    assert.match(spus, /ce era în main la ultima legătură/);
    assert.doesNotMatch(spus, /CE E NOU PE GITHUB|tot ce e nou/);
    dan.scrie("src/dan.txt", "ceva\n");
    const r = await dan.termina();
    assert.equal(r.cum, "oprit");
    assert.match(r.spus, /Nu ajung la GitHub[^]*Munca ta e salvată aici/);
    assert.deepEqual(nesalvate(dan.dir), []);
    fs.renameSync(`${github}-plecat`, github);
    assert.equal((await dan.termina()).cum, "in-main");
    assert.ok(inMain("src/ana.txt").ok && inMain("src/dan.txt").ok);
  });

  it("o unire notată de Git, dar nefăcută,, nu șterge ce a urcat celălalt", async () => {
    const { ana, dan, inMain } = doi();
    dan.scrie("src/dan.txt", "salvat, neurcat\n");
    salveazaDeMana(dan, "Salvat.");
    ana.scrie("src/ana.txt", "de la Ana\n");
    ana.scrie("src/comun.txt", "unu\ndoi\ntrei\nmunca Anei\n");
    assert.equal((await ana.termina()).cum, "in-main");
    aduceMain(dan.dir);
    // Git a apucat să noteze că unește, dar n-a unit nimic.
    fs.writeFileSync(
      path.join(dan.dir, ".git/MERGE_HEAD"),
      `${git(dan.dir, ["rev-parse", "origin/main"]).out}\n`,
    );
    fs.writeFileSync(path.join(dan.dir, ".git/MERGE_MSG"), "Unire.\n");
    dan.scrie("src/altul.txt", "încă ceva\n");
    assert.equal((await dan.termina("Lucru.")).cum, "in-main");
    assert.equal(inMain("src/ana.txt").out, "de la Ana");
    assert.match(inMain("src/comun.txt").out, /munca Anei/);
    assert.ok(inMain("src/dan.txt").ok && inMain("src/altul.txt").ok);
  });

  it("un commit făcut de mână cât se verifică partea ta nu rămâne al nimănui", async () => {
    const { dan } = doi();
    dan.scrie("REGULI-COMUNE.md", "Alte reguli.\n");
    dan.scrie("src/dan.txt", "ceva\n");
    let verificari = 0;
    const r = await dan.termina("Lucru.", {
      verifica: async () => {
        if (++verificari === 2) {
          dan.scrie("src/grabit.txt", "salvat chiar acum\n");
          salveazaDeMana(dan, "Grăbit.");
        }
        return true;
      },
    });
    assert.equal(r.cum, "oprit");
    assert.equal(ramuraDeAcum(dan.dir), "lucru/reclame");
    assert.match(dan.incepe("reclame"), /ALTE RAMURI[^]*„Grăbit\.”/);
  });

  it("un lacăt lăsat de o comandă Git tăiată brusc se spune, cu numele lui", async () => {
    const { dan } = doi();
    const file = path.join(dan.dir, ".git/index.lock");
    fs.writeFileSync(file, "");
    dan.scrie("src/dan.txt", "ceva\n");
    assert.match((await dan.termina()).spus, /șterge fișierul \.git\/index\.lock/);
    assert.match(dan.incepe("reclame"), /șterge fișierul \.git\/index\.lock/);
    fs.rmSync(file);
    assert.equal((await dan.termina()).cum, "in-main");
    assert.equal(ramuraDeAcum(dan.dir), "lucru/reclame");
  });
});
