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
  it("statutul fiecărei legi e cel socotit de aplicație", async () => {
    const atlas = await atlasFromApp();
    assert.ok(atlas.every((law) => law.st === null || /^(ține|mic|contestat|mort)$/.test(law.st)));
    assert.ok(atlas.some((law) => law.protocols?.some((study) => study.faraN)));
  });
  it("nu conține date personale, chei sau linkuri private", () => {
    // Repo-ul e public: niciun fișier al laboratorului nu are voie să ducă la un om, la un cont sau la un laborator anume.
    const forbidden = [
      [/[\w.+-]+@[\w-]+\.[a-z]{2,}/i, "o adresă de email"],
      [/claude\.ai\/(?!code\b)[a-z]+\/[\w-]{8,}/i, "un link privat din claude.ai"],
      [/\b[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\b/i, "un id lung"],
      [
        /\bsk-[\w-]{16,}|\bgh[pousr]_\w{20,}|\bgithub_pat_\w{20,}|\bAKIA[A-Z0-9]{12,}|\bAIza[\w-]{30,}|\bxox[abps]-[\w-]{10,}/,
        "o cheie",
      ],
      [/(^|[\s"'`(])\/(home|Users|tmp|root)\/[\w.-]+/m, "o cale de pe calculatorul cuiva"],
      [
        /\+?40\s?7\d{2}[\s.-]?\d{3}[\s.-]?\d{3}\b|\b07\d{2}[\s.-]?\d{3}[\s.-]?\d{3}\b/,
        "un număr de telefon",
      ],
    ];
    const files = ["laborator", "public/laborator"].flatMap((dir) =>
      fs
        .readdirSync(path.join(root, dir), { recursive: true, withFileTypes: true })
        .filter((entry) => entry.isFile())
        .map((entry) => path.relative(root, path.join(entry.parentPath, entry.name))),
    );
    assert.ok(files.length > 10);
    for (const name of files) {
      const text = read(name);
      for (const [pattern, what] of forbidden) {
        const hit = text.match(pattern);
        assert.ok(!hit, `${name} conține ${what}: ${hit?.[0]}`);
      }
    }
  });
});
