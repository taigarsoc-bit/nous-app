// O învățătură pleacă pe GitHub în clipa în care e scrisă, singură, și nu strică nimic din ce mai e de lucru.
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { describe, it } from "node:test";
import { git } from "../git.mjs";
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

  it("nu urcă ce se bate cap în cap cu ce a urcat celălalt între timp", async () => {
    const { om, inMain } = lume();
    const maria = om("maria");
    const ana = om("ana");
    maria.incepe("reclame");
    ana.incepe("reclame");
    assert.equal(maria.urca(maria.invata("reclame", pret)).cum, "urcata");
    const pe_dos = ana.invata("reclame", {
      ...pret,
      titlu: "Prețul cu livrarea strică",
      sens: "strica",
    });
    const { cum, spus } = ana.urca(pe_dos);
    assert.equal(cum, "mai-tarziu");
    assert.match(spus, /nu se potrivește cu asta/);
    assert.match(spus, /SE BAT CAP ÎN CAP/);
    assert.equal(inMain(pe_dos.fisier).ok, false);
    assert.ok(fs.existsSync(path.join(ana.dir, pe_dos.fisier)));
    assert.equal((await ana.termina("Încerc.")).cum, "pica");
  });

  it("ce e în partea celuilalt și ce nu poate pleca acum rămâne pentru sfârșit", () => {
    const { github, om, inMain, inchideMain } = lume();
    const dan = om("dan");
    dan.incepe("clipuri");
    const straina = dan.invata("reclame", pret);
    assert.match(dan.urca(straina).spus, /partea celuilalt/);
    assert.equal(inMain(straina.fisier).ok, false);
    const a_lui = dan.invata("clipuri", { ...pret, tema: "alta" });
    inchideMain();
    assert.match(dan.urca(a_lui).spus, /nu lasă acum scrierea/);
    fs.renameSync(github, `${github}-plecat`);
    assert.match(dan.urca(a_lui).spus, /Nu ajung acum la GitHub/);
  });
});
