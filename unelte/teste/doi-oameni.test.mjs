// Doi oameni pe același repo: ce învață unul ajunge la celălalt și nimic nu se pierde.
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { describe, it } from "node:test";
import { aminteste, neurcate } from "../aminteste.mjs";
import { exista, git, nesalvate, ramuraDeAcum, setare } from "../git.mjs";
import { citeste } from "../invatat.mjs";
import { lume } from "./lume.mjs";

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

  it("când învață pe dos, ajung amândouă în main, iar agentul le combină într-una singură", async () => {
    const { om, inMain } = lume();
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
    assert.equal((await dan.termina()).cum, "in-main");
    assert.ok(inMain(a.fisier).ok && inMain(b.fisier).ok, "nu dispare munca nimănui");
    const spus = dan.incepe("reclame");
    assert.match(spus, /DE COMBINAT DE TINE, AGENTULE[^]*nu-l pune pe om să aleagă/);
    assert.match(spus, /SEMNE[^\n]*\n {2}niciunul încă/);
    const [, combina] = /--combina (\S+)/.exec(spus);
    const c = dan.invata("reclame", {
      tema: "pret-in-prima-fraza",
      titlu: "Prețul spus de la început depinde de cât costă",
      sens: "depinde",
      cand: "ajută la lucruri ieftine; strică la cele scumpe",
      dovada: "combinata",
      combina,
    });
    assert.equal(dan.urca(c).cum, "urcata");
    const laAna = ana.incepe("clipuri");
    assert.doesNotMatch(laAna, /DE COMBINAT/);
    assert.match(dan.incepe("reclame"), /SEMNE[^\n]*\n[^\n]*depinde de cât costă \(depinde/);
    assert.ok(inMain(a.fisier).ok && inMain(b.fisier).ok, "cele vechi rămân scrise");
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

  it("la sfârșit află ce a urcat celălalt între timp, o singură dată", async () => {
    const { om } = lume();
    const [ana, dan] = [om("ana"), om("dan")];
    ana.incepe("clipuri");
    dan.incepe("reclame");
    ana.invata("clipuri", { titlu: "Întrebarea ține oamenii", sens: "ajuta", la: "tinere" });
    await ana.termina("Am scris ce am aflat.");
    dan.scrie("src/dan.txt", "de la Dan\n");
    const r = await dan.termina();
    assert.match(
      r.spus,
      /ÎNTRE TIMP, CELĂLALT A URCAT[\s\S]*Am scris ce am aflat[\s\S]*\[semn\] Întrebarea ține oamenii/,
    );
    assert.match(dan.incepe("reclame"), /de la ultima ta sesiune\n {2}nimic/);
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

  it("un nume scăpat într-un mesaj sau într-o variantă ștearsă nu ajunge în istoricul public", async () => {
    const { om, github, inMain } = lume();
    const dan = om("dan");
    dan.incepe("reclame");
    dan.scrie("invatat/.privat", "Numele Firmei\n");
    for (const [text, mesaj] of [
      ["Clienta de la Numele Firmei, 0722 123 456.\n", "Pentru Numele Firmei."],
      ["O clientă.\n", "Am scos numele."],
    ]) {
      dan.scrie("src/dan.txt", text);
      git(dan.dir, ["add", "src/dan.txt"]);
      git(dan.dir, ["commit", "--quiet", "--message", mesaj]);
    }
    assert.equal((await dan.termina("Despre Numele Firmei.")).cum, "oprit");
    assert.equal((await dan.termina("Am notat o cerere.")).cum, "in-main");
    assert.equal(inMain("src/dan.txt").out, "O clientă.");
    const istoric = git(github, ["log", "-p", "--format=%an %ae %cn %ce%n%B", "main"]).out;
    // Numărul întreg: doar „0722” apare uneori din întâmplare în codurile lui Git.
    assert.doesNotMatch(istoric, /Numele Firmei|0722 123/);
    assert.match(
      istoric,
      /^om 2 om2@nous\.invalid om 2 om2@nous\.invalid\nAm notat o cerere\.\n\n- Am scos numele\./m,
    );
    // A doua sesiune pornește din ce e pe GitHub, fără variantele vechi.
    assert.equal(git(dan.dir, ["log", "--format=%s", "origin/main..HEAD"]).out, "");
    dan.scrie("src/dan.txt", "Altă notă.\n");
    assert.equal((await dan.termina("Încă una.")).cum, "in-main");
    assert.doesNotMatch(git(github, ["log", "-p", "main"]).out, /Numele Firmei|0722 123/);
  });

  it("nu urcă nimic până nu se știe ce nume nu au voie în repo", async () => {
    const { om, inMain } = lume();
    const dan = om("dan");
    fs.rmSync(path.join(dan.dir, "invatat/.privat"));
    assert.match(dan.incepe("reclame"), /ÎNTREABĂ-L UN SINGUR LUCRU[\s\S]*invatat\/\.privat/);
    const nota = dan.invata("reclame", { titlu: "Prețul ajută", tema: "pret", sens: "ajuta" });
    assert.equal(dan.urca(nota).cum, "mai-tarziu");
    const r = await dan.termina();
    assert.equal(r.cum, "oprit");
    assert.match(r.spus, /Încă nu urc nimic[\s\S]*rând cu #/);
    // Windows îi pune singur .txt la sfârșit; lista se citește și așa, și nu urcă nici ea.
    dan.scrie("invatat/.privat.txt", "\uFEFFNumele Firmei\r\n");
    dan.scrie("src/dan.txt", "ceva\n");
    assert.equal((await dan.termina()).cum, "in-main");
    assert.ok(inMain("src/dan.txt").ok && inMain(nota.fisier).ok);
    assert.ok(!git(dan.dir, ["ls-files"]).out.includes("privat"));
  });

  it("nu salvează chei sau lista privată și nu urcă fără mesaj", async () => {
    const { om } = lume();
    const dan = om("dan");
    dan.incepe("reclame");
    dan.scrie("invatat/.privat", "Numele Firmei\n");
    dan.scrie("src/dan.txt", "ceva\n");
    assert.equal((await dan.termina("")).cum, "oprit");
    dan.scrie("src/cheie.pem", "CHEIE\n");
    assert.match((await dan.termina()).spus, /cheie\.pem nu are ce căuta/);
    fs.rmSync(path.join(dan.dir, "src/cheie.pem"));
    // .env e deja printre cele de sărit: nici nu se vede.
    dan.scrie(".env", "CHEIE=1\n");
    const r = await dan.termina();
    assert.equal(r.cum, "in-main");
    assert.ok(!git(dan.dir, ["ls-files"]).out.includes(".privat"));
  });

  it("munca nesalvată din data trecută nu se pierde la început", () => {
    const { om } = lume();
    const dan = om("dan");
    dan.incepe("reclame");
    dan.scrie("src/dan.txt", "neterminat\n");
    assert.match(dan.incepe("reclame"), /1 fișier schimbat și nesalvat/);
    assert.equal(dan.citeste("src/dan.txt"), "neterminat\n");
  });

  it("un „npm install” făcut pe alt calculator nu ajunge în repo și nu oprește pe nimeni", async () => {
    const { om, github, inMain, asteapta } = lume();
    const dan = om("dan");
    dan.scrie("node_modules/legat/index.js", "// pentru Mac\n");
    dan.scrie("node_modules/altul/index.js", "// nou\n");
    // Chiar dacă cineva l-a pregătit deja de salvat, cu „git add”.
    git(dan.dir, ["add", "--force", "node_modules"]);
    dan.scrie("package-lock.json", '{ "peer": true }\n');
    assert.match(dan.incepe("reclame"), /Lucrezi pe ramura „lucru\/reclame”/);
    dan.scrie("invatat/reclame/nota.txt", "ceva\n");
    assert.equal((await dan.termina()).cum, "in-main");
    assert.equal(inMain("node_modules/legat/index.js").out, "// pentru Linux");
    assert.equal(inMain("package-lock.json").out, "{}");
    assert.ok(!inMain("node_modules/altul/index.js").ok);
    // Când chiar adaugă un program, lista lor pleacă împreună cu package.json și așteaptă „da”-ul celuilalt.
    dan.scrie("package.json", '{ "dependencies": {} }\n');
    assert.equal((await dan.termina()).cum, "cere-ok");
    const [ramura] = asteapta();
    assert.equal(git(github, ["show", `${ramura}:package-lock.json`]).out, '{ "peer": true }');
    assert.equal(inMain("package.json").out, "{}");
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

  it("munca făcută direct pe main sau între ramuri ajunge pe o ramură a ei", async () => {
    const { om, inMain } = lume();
    const dan = om("dan");
    setare(dan.dir, "nous.segment", "reclame");
    dan.scrie("src/unu.txt", "pe main\n");
    git(dan.dir, ["add", "src/unu.txt"]);
    git(dan.dir, ["commit", "--quiet", "--message", "Făcut de mână, pe main."]);
    assert.equal((await dan.termina("")).cum, "in-main");
    assert.equal(ramuraDeAcum(dan.dir), "lucru/reclame");
    git(dan.dir, ["switch", "--quiet", "--detach"]);
    dan.scrie("src/doi.txt", "între ramuri\n");
    dan.scrie("REGULI-COMUNE.md", "Alte reguli.\n");
    assert.equal((await dan.termina()).cum, "in-main-si-propunere");
    assert.match(ramuraDeAcum(dan.dir), /^lucru\/reclame-\d{14}$/);
    assert.ok(inMain("src/unu.txt").ok && inMain("src/doi.txt").ok);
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
    // Urcată de mână pe altă ramură, dintr-o copie care știe doar de main: tot pe GitHub e.
    dan.invata("reclame", { titlu: "Poza de sus ajută", sens: "ajuta" });
    git(dan.dir, ["add", "--all"]);
    git(dan.dir, ["commit", "--quiet", "--message", "Încă una."]);
    assert.equal(neurcate(dan.dir).length, 1);
    git(dan.dir, ["push", "--quiet", "origin", "HEAD:refs/heads/lucru/reclame"]);
    git(dan.dir, ["update-ref", "-d", "refs/remotes/origin/lucru/reclame"]);
    assert.deepEqual(neurcate(dan.dir), []);
    // Când o parte așteaptă un „da”, învățătura a ajuns deja în main.
    dan.invata("reclame", { titlu: "Poza de aproape ajută", sens: "ajuta" });
    dan.scrie("REGULI-COMUNE.md", "Alte reguli.\n");
    assert.equal((await dan.termina()).cum, "in-main-si-propunere");
    assert.deepEqual(neurcate(dan.dir), []);
  });
});
