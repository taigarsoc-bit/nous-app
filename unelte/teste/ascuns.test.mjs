// Ce nu are voie să ajungă la vedere, căutat în fișierele adevărate ale cuiva: în text, în nume și în ce nu se poate citi.
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { describe, it } from "node:test";
import { adaugate, git } from "../git.mjs";
import { dateAscunse } from "../verifica.mjs";
import { lume } from "./lume.mjs";

const NUME = ["Casa Lalelei", "Ștefan Brânzănescu"];

describe("datele private din fișiere", () => {
  it("se văd în text, în numele fișierului și în textele scrise pe Windows", () => {
    const dan = lume().om("dan");
    const gasite = (fisier, text) => {
      dan.scrie(fisier, text);
      const r = dateAscunse(dan.dir, "origin/main", NUME);
      fs.rmSync(path.join(dan.dir, fisier));
      return r;
    };
    assert.match(
      gasite("reclame/a.md", "Sună la 0722 123 456.").gasite.join(),
      /un număr de telefon/,
    );
    assert.match(gasite("reclame/Casa Lalelei.md", "Nimic.").gasite.join(), /numele fișierului/);
    const windows = Buffer.from("\uFEFFClienta Ștefan Brânzănescu", "utf16le");
    assert.match(gasite("reclame/note.txt", windows).gasite.join(), /Brânzănescu/);
    // În exemplele uneltelor se caută doar numele din listă.
    assert.deepEqual(gasite("unelte/teste/x.mjs", '"0722 123 456"').gasite, []);
    assert.match(gasite("unelte/teste/x.mjs", '"casalalelei.ro"').gasite.join(), /Casa Lalelei/);
    const document = "https://docs.google.com/document/d/1AbCdEfGhIjKlMnOpQrStUvWxYz";
    assert.deepEqual(gasite("reclame/cercetare/a.md", document).gasite, []);
    assert.equal(gasite("reclame/a.md", document).gasite.length, 1);
  });
  it("tabelele și PDF-urile nu urcă, pozele de lucru stau în lucru/, iar restul se spune", () => {
    const dan = lume().om("dan");
    for (const name of [
      "reclame/lista.xlsx",
      "invatat/reclame/factura.pdf",
      "reclame/poza.png",
      "src/logo.png",
    ])
      dan.scrie(name, Buffer.from([1, 0, 2, 0]));
    dan.scrie("reclame/lucru/ciorna.txt", "Sună la 0722 123 456.");
    const { gasite, necitite } = dateAscunse(dan.dir, "origin/main", NUME);
    assert.equal(gasite.length, 3);
    assert.match(gasite.join("\n"), /lista\.xlsx: nu pot citi[^]*poza\.png: pozele/);
    assert.deepEqual(necitite, ["src/logo.png"]);
  });
  it("un rând care seamănă cu antetul unui alt fișier nu ascunde ce urmează", () => {
    const dan = lume().om("dan");
    dan.scrie("reclame/a.md", "++ b/unelte/teste/x\nSună la 0722 123 456.\n");
    git(dan.dir, ["add", "--all"]);
    git(dan.dir, ["commit", "--quiet", "-m", "Notă."]);
    assert.match(
      dateAscunse(dan.dir, "origin/main", NUME).gasite.join(),
      /reclame\/a\.md are un număr/,
    );
    const text = git(dan.dir, ["diff", "--unified=0", "origin/main"]).out;
    assert.deepEqual([...adaugate(text).keys()], ["reclame/a.md"]);
  });
});
