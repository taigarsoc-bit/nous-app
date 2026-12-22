// Vorba lăsată celuilalt: încuiată în repo, spusă doar celui căruia îi e scrisă și doar prima dată.
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { describe, it } from "node:test";
import { git } from "../git.mjs";
import { root } from "../invatat.mjs";
import { descuie, incuie, vorbaLasata } from "../salut.mjs";
import { lume } from "./lume.mjs";

const vorba = { pana: "2100-01-01", text: "Salut, campionule!\nAzi începem." };
const lasa = (om, cont, ce = vorba) => om.scrie("unelte/salut.txt", `${incuie(cont, ce)}\n`);

describe("vorba lăsată celuilalt", () => {
  it("se deschide doar cu contul lui; în repo nu se vede nimic din ea", () => {
    const rand = incuie("Prietenul-Meu", vorba);
    assert.deepEqual(descuie("prietenul-meu", rand), vorba);
    assert.equal(descuie("altcineva", rand), null);
    for (const stricat of ["", "abc", rand.slice(0, -8)])
      assert.equal(descuie("prietenul-meu", stricat), null);
    assert.doesNotMatch(Buffer.from(rand, "base64").toString("latin1"), /Salut|campion|Azi/);
    // Ce stă acum în repo e tot încuiat.
    const file = path.join(root, "unelte/salut.txt");
    for (const line of fs.readFileSync(file, "utf8").split("\n").filter(Boolean))
      assert.match(line, /^[A-Za-z0-9+/]{60,}={0,2}$/);
  });

  it("agentul o primește la prima pornire, înaintea noutăților, și n-o mai repetă", () => {
    const dan = lume().om("dan");
    lasa(dan, "dan");
    git(dan.dir, ["add", "--all"]);
    git(dan.dir, ["commit", "--quiet", "--message", "Vorba."]);
    const prima = dan.incepe("reclame");
    assert.match(
      prima,
      /I-A LĂSAT O VORBĂ[^]*Salut, campionule!\nAzi începem\.[^]*SEGMENTUL OMULUI/,
    );
    assert.doesNotMatch(dan.incepe("reclame"), /campionule/);
  });

  it("altcuiva nu i se spune, nici după ce a trecut vremea ei, nici celui care a lucrat deja", () => {
    const { om } = lume();
    const dan = om("dan");
    lasa(dan, "altul");
    assert.equal(vorbaLasata(dan.dir, false), null);
    lasa(dan, "dan", { ...vorba, pana: "2026-01-01" });
    assert.equal(vorbaLasata(dan.dir, false), null);
    lasa(dan, "dan");
    assert.equal(vorbaLasata(dan.dir, true), null);
    assert.equal(vorbaLasata(dan.dir, false), vorba.text);
    fs.rmSync(path.join(dan.dir, "unelte/salut.txt"));
    git(dan.dir, ["config", "--unset", "nous.salut"]);
    assert.equal(vorbaLasata(dan.dir, false), null);
  });
});
