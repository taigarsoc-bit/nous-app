import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { describe, it } from "node:test";
import { fileURLToPath } from "node:url";
import { atlasFromApp, atlasJson, pageSource, rulesDoc, standalone } from "../construieste.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const read = (name) => fs.readFileSync(path.join(root, name), "utf8");
const hint = "rulează: npm run laborator";

describe("fișierele făcute din pagină și din atlas", () => {
  it("laboratorul are aceleași legi ca aplicația", async () => {
    assert.ok(read("public/laborator/nous_atlas.json") === atlasJson(await atlasFromApp()), hint);
  });
  it("pagina publicată și lista de reguli sunt la zi", () => {
    assert.ok(read("public/laborator/index.html") === standalone(pageSource()), hint);
    assert.ok(read("laborator/REGULI.md") === rulesDoc(pageSource()), hint);
  });
  it("nu conține date personale sau chei", () => {
    for (const name of [
      "laborator/laborator.html",
      "laborator/verificare.py",
      "laborator/README.md",
    ])
      assert.doesNotMatch(
        read(name),
        /@gmail\.|sk-[A-Za-z0-9]{12}|claude\.ai\/artifact\/[A-Za-z0-9]{12}/,
        name,
      );
  });
});
