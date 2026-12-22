// Skill-ul pleacă din repo în conturile oamenilor: ce promite trebuie să existe aici, iar nimic privat nu are voie în el.
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { describe, it } from "node:test";
import { peScurt, intreaga } from "../arata-legi.mjs";
import { FELURI } from "../filtru.mjs";
import { root } from "../invatat.mjs";
import { legileDeAcum } from "../legi.mjs";
import { cautaPrivat } from "../privat.mjs";

const citeste = (name) => fs.readFileSync(path.join(root, name), "utf8");
const skill = citeste("unelte/skill-nous/skills/nous/SKILL.md");

describe("skill-ul Nous", () => {
  it("cere doar comenzi și fișiere care există", () => {
    const { scripts } = JSON.parse(citeste("package.json"));
    const comenzi = [...skill.matchAll(/npm run ([a-z]+)/g)].map((match) => match[1]);
    assert.ok(comenzi.length > 4);
    for (const nume of comenzi) assert.ok(scripts[nume], nume);
    for (const [, name] of skill.matchAll(/`([\w-]+\/[\w./-]+\.md|[A-Z-]+\.md)`/g))
      assert.ok(fs.existsSync(path.join(root, name)), name);
    assert.ok(FELURI.includes("postare"));
  });
  it("nu are nimic privat și spune când să fie folosit", () => {
    assert.deepEqual(cautaPrivat(skill), []);
    assert.match(skill, /^---\nname: nous\ndescription: /);
    assert.ok(/description: >-\n([\s\S]*?)\n---/.exec(skill)[1].length < 1024);
  });
  it("magazinul de plugin-uri trimite la el", () => {
    const { plugins } = JSON.parse(citeste(".claude-plugin/marketplace.json"));
    const { name } = JSON.parse(citeste("unelte/skill-nous/.claude-plugin/plugin.json"));
    assert.equal(plugins[0].name, name);
    assert.ok(fs.existsSync(path.join(root, plugins[0].source, "skills/nous/SKILL.md")));
  });
  it("legile se văd toate, cu statutul lor, și încap într-o singură citire", async () => {
    const legi = await legileDeAcum();
    const lista = legi.map(peScurt);
    assert.ok(lista.join("\n").length < 300 * legi.length);
    for (const line of lista) assert.doesNotMatch(line, /undefined|\[\]/);
    const ancorare = intreaga(legi.find(({ id }) => id === "ancorare"));
    for (const ce of ["Cum o folosești:", "Nu face:", "Cât de sigur:", "Studii:"])
      assert.ok(ancorare.includes(ce), ce);
    assert.doesNotMatch(ancorare, /undefined/);
  });
});
