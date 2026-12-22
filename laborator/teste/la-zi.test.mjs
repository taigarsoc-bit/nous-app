import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { describe, it } from "node:test";
import { fileURLToPath } from "node:url";
import { Linter } from "eslint";
import globals from "globals";
import {
  atlasFromApp,
  outputs,
  pageScript,
  pageSource,
  pieces,
  rulesDoc,
  TRACKED,
} from "../construieste.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const read = (name) => fs.readFileSync(path.join(root, name), "utf8");
const hint = "rulează: npm run laborator";

describe("pagina și fișierele făcute din ea", () => {
  it("lista de reguli e la zi", () => {
    assert.ok(read("laborator/REGULI.md") === rulesDoc(), hint);
  });
  it("fișierele făcute automat, în afară de lista de reguli, nu stau în Git", async () => {
    const tracked = execFileSync("git", ["ls-files", "public/laborator", "laborator/gata"], {
      cwd: root,
      encoding: "utf8",
    }).trim();
    assert.equal(tracked, "");
    assert.deepEqual(
      Object.keys(await outputs()).filter(
        (name) => !/^(public\/laborator|laborator\/gata)\//.test(name),
      ),
      TRACKED,
    );
  });
  it("fiecare bucată din laborator/pagina e pusă în ordine.json, o singură dată", () => {
    const dir = path.join(root, "laborator/pagina");
    const files = fs
      .readdirSync(dir, { recursive: true })
      .map((name) => name.split(path.sep).join("/"))
      .filter((name) => name.endsWith(".js"));
    assert.deepEqual(
      pieces()
        .filter((name) => !name.startsWith("@"))
        .sort(),
      files.sort(),
    );
  });
  it("bucățile paginii nu se calcă: niciun nume lipsă, dublat sau rescris", () => {
    const messages = new Linter().verify(`{\n${pageScript()}}`, {
      languageOptions: { ecmaVersion: 2024, sourceType: "script", globals: globals.browser },
      rules: {
        "no-undef": "error",
        "no-redeclare": "error",
        "no-func-assign": "error",
        "no-const-assign": "error",
        "no-dupe-keys": "error",
        "no-dupe-args": "error",
        "no-unreachable": "error",
      },
    });
    const lines = pageScript().split("\n");
    const where = (line) =>
      lines
        .slice(0, line - 1)
        .findLast((text) => text.startsWith("/* ====="))
        ?.replace(/[/*= ]/g, "");
    assert.deepEqual(
      messages.map((item) => `${where(item.line)}: ${item.message}`),
      [],
    );
  });
  it("pagina nu are scripturi sau stiluri din alte locuri decât fonturile", () => {
    const outside = [...pageSource().matchAll(/(?:src|href)="(https?:\/\/[^"/]+)/g)].map(
      (match) => match[1],
    );
    assert.deepEqual(
      [...new Set(outside)],
      ["https://fonts.googleapis.com", "https://fonts.gstatic.com"],
    );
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
    const files = ["laborator"].flatMap((dir) =>
      fs
        .readdirSync(path.join(root, dir), { recursive: true, withFileTypes: true })
        .filter((entry) => entry.isFile() && !entry.name.endsWith(".pyc"))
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
