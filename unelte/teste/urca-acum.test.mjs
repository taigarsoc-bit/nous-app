// O învățătură pleacă pe GitHub în clipa în care e scrisă, singură, și nu strică nimic din ce mai e de lucru.
import assert from "node:assert/strict";
import fs from "node:fs";
import { describe, it } from "node:test";
import { git, raspunsul } from "../git.mjs";
import { lume } from "./lume.mjs";

const pret = { titlu: "Prețul cu livrarea ajută", tema: "pret-cu-livrare", sens: "ajuta" };

describe("învățăturile care urcă singure", () => {
  it("ajung în main imediat, fără restul lucrului, iar celălalt le vede", async () => {
    const { om, inMain } = lume();
    const maria = om("maria");
    const dan = om("dan");
    maria.incepe("reclame");
    dan.incepe("clipuri");
    maria.scrie("src/comun.txt", "unu\ndoi\ntrei\npatru, neterminat\n");
    const nota = maria.invata("reclame", pret);
    const { cum, spus } = maria.urca(nota);
    assert.equal(cum, "urcata");
    assert.match(spus, /E pe GitHub/);
    assert.match(inMain(nota.fisier).out, /Prețul cu livrarea ajută/);
    assert.doesNotMatch(inMain("src/comun.txt").out, /neterminat/);
    assert.match(maria.citeste("src/comun.txt"), /neterminat/);
    assert.match(dan.incepe("clipuri"), /Am învățat: Prețul cu livrarea ajută/);
    // La ea nu apare ca noutate de la celălalt, iar la sfârșit pleacă doar ce mai era.
    assert.doesNotMatch(maria.incepe("reclame"), /Am învățat: Prețul/);
    assert.equal((await maria.termina("Al patrulea rând.")).cum, "in-main");
    assert.match(inMain("src/comun.txt").out, /neterminat/);
  });

  it("dacă nu mai e altceva, la sfârșit nu e nimic de urcat", async () => {
    const { om } = lume();
    const maria = om("maria");
    maria.incepe("reclame");
    assert.equal(maria.urca(maria.invata("reclame", pret)).cum, "urcata");
    assert.equal(git(maria.dir, ["status", "--porcelain"]).out, "");
    assert.equal((await maria.termina("")).cum, "nimic");
  });

  it("merg și când ai deja muncă salvată pe ramura ta", async () => {
    const { om, inMain } = lume();
    const maria = om("maria");
    maria.incepe("reclame");
    maria.scrie("src/comun.txt", "unu\ndoi\ntrei\nsalvat\n");
    git(maria.dir, ["commit", "--quiet", "--all", "-m", "Salvat, dar neurcat."]);
    const nota = maria.invata("reclame", pret);
    assert.equal(maria.urca(nota).cum, "urcata");
    assert.doesNotMatch(inMain("src/comun.txt").out, /salvat/);
    assert.equal(git(maria.dir, ["status", "--porcelain"]).out, "");
    assert.equal((await maria.termina("Gata.")).cum, "in-main");
    assert.match(inMain("src/comun.txt").out, /salvat/);
    assert.match(inMain(nota.fisier).out, /livrarea ajută/);
  });

  it("scrise în același timp de amândoi, ajung amândouă", () => {
    const { om, inMain } = lume();
    const maria = om("maria");
    const dan = om("dan");
    maria.incepe("reclame");
    dan.incepe("clipuri");
    const a = maria.invata("reclame", pret);
    const b = dan.invata("clipuri", {
      titlu: "Întrebarea ține lumea",
      tema: "intrebare",
      sens: "ajuta",
      la: "tinere",
    });
    assert.equal(maria.urca(a).cum, "urcata");
    assert.equal(dan.urca(b).cum, "urcata");
    assert.ok(inMain(a.fisier).ok && inMain(b.fisier).ok);
  });

  it("urcă și când celălalt a scris între timp pe dos: nimic nu se oprește, se combină după", async () => {
    const { om, inMain } = lume();
    const maria = om("maria");
    const ana = om("ana");
    maria.incepe("reclame");
    ana.incepe("reclame");
    const una = maria.invata("reclame", pret);
    assert.equal(maria.urca(una).cum, "urcata");
    const pe_dos = ana.invata("reclame", {
      ...pret,
      titlu: "Prețul cu livrarea strică",
      sens: "strica",
    });
    assert.equal(ana.urca(pe_dos).cum, "urcata");
    assert.ok(inMain(una.fisier).ok && inMain(pe_dos.fisier).ok);
    assert.match(maria.incepe("reclame"), /DE COMBINAT[^]*livrarea ajută[^]*livrarea strică/);
    // Ce se bate cu legea rămâne oprit.
    maria.invata("reclame", {
      titlu: "Prețul întreg se arată",
      tema: "pret-intreg",
      sens: "ajuta",
      stare: "regula",
      dovada: "lege",
      sursa: "https://legislatie.just.ro",
      citit: new Date().toISOString().slice(0, 10),
    });
    assert.equal((await maria.termina("O lege.")).cum, "in-main");
    const contra = ana.invata("reclame", {
      titlu: "Prețul întreg strică",
      tema: "pret-intreg",
      sens: "strica",
    });
    const { cum, spus } = ana.urca(contra);
    assert.equal(cum, "mai-tarziu");
    assert.match(spus, /SE BATE CU O LEGE/);
  });

  it("cu o hotărâre luată pe loc, urcă și ea, iar amândouă rămân de testat la amândoi", () => {
    const { om, inMain } = lume();
    const maria = om("maria");
    const ana = om("ana");
    maria.incepe("reclame");
    ana.incepe("reclame");
    assert.equal(maria.urca(maria.invata("reclame", pret)).cum, "urcata");
    assert.match(
      ana.incepe("reclame"),
      /SEMNE[^]*Prețul cu livrarea ajută[^]*DE TESTAT\n {2}nimic/,
    );
    const pe_dos = ana.invata("reclame", {
      ...pret,
      titlu: "Prețul cu livrarea strică",
      sens: "strica",
      hotarare: "se-testeaza",
      motiv: "Nu știm încă. Le punem față în față.",
    });
    assert.equal(ana.urca(pe_dos).cum, "urcata");
    assert.ok(inMain(pe_dos.fisier).ok && inMain(pe_dos.hotarari[0].fisier).ok);
    // Care stă prima ține de numele fișierului, iar numele de data zilei: contează doar că sunt amândouă acolo.
    const [, deTestat] = maria
      .incepe("reclame")
      .match(/SEMNE[^\n]*\n {2}niciunul încă[^]*DE TESTAT([^]*)/);
    assert.match(deTestat, /livrarea ajută/);
    assert.match(deTestat, /livrarea strică/);
  });

  it("spune dacă agentul nu e conectat sau dacă nu are voie", () => {
    const zice = {
      "fatal: could not read Username for 'https://github.com': terminal prompts disabled":
        "neconectat",
      "remote: Invalid username or token.\nfatal: Authentication failed": "neconectat",
      "git@github.com: Permission denied (publickey).": "neconectat",
      "remote: Permission to x/y.git denied to z.\nThe requested URL returned error: 403":
        "interzis",
      "remote: Repository not found.": "interzis",
      "error: RPC failed; HTTP 403\nfatal: the remote end hung up unexpectedly": "interzis",
      "fatal: unable to access 'https://github.com/x/y/': Could not resolve host: github.com":
        "fara-net",
      "fatal: unable to access 'https://github.com/x/y/': Couldn't connect to server": "fara-net",
      "ssh: connect to host github.com port 22: Operation timed out\nfatal: Could not read from remote repository.\n\nPlease make sure you have the correct access rights":
        "fara-net",
      "remote: error: GH001: Large files detected.\nremote: error: File a.mp4 is 120.00 MB; this exceeds GitHub's file size limit of 100.00 MB\n ! [remote rejected] main -> main (pre-receive hook declined)":
        "mare",
      "remote: - GITHUB PUSH PROTECTION\nremote:   - Push cannot contain secrets\n(push declined due to repository rule violations)":
        "cheie",
      "! [rejected] main -> main (fetch first)": "vechi",
      "remote: error: GH006: Protected branch update failed": "pazit",
    };
    for (const [err, cum] of Object.entries(zice)) assert.equal(raspunsul(err), cum, err);
  });

  it("ce învață cineva pentru partea celuilalt urcă direct; ce nu poate pleca acum rămâne pentru sfârșit", () => {
    const { github, om, inMain, inchideMain } = lume();
    const dan = om("dan");
    dan.incepe("clipuri");
    const straina = dan.invata("reclame", pret);
    assert.equal(dan.urca(straina).cum, "urcata");
    assert.ok(inMain(straina.fisier).ok);
    const a_lui = dan.invata("clipuri", { ...pret, tema: "alta" });
    inchideMain();
    assert.match(dan.urca(a_lui).spus, /nu lasă acum scrierea/);
    fs.renameSync(github, `${github}-plecat`);
    assert.match(dan.urca(a_lui).spus, /Nu ajung la GitHub/);
  });
});
