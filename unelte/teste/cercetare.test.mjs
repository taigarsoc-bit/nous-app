// Notele de cercetare: numerele scrise se potrivesc cu ce e în pagini, iar căutarea duce la nota care răspunde.
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { before, describe, it } from "node:test";
import { potrivite, toate } from "../cauta.mjs";
import { root } from "../invatat.mjs";
import { legileDeAcum } from "../legi.mjs";

const DOSAR = path.join(root, "reclame/cercetare");
const citit = (nume) => fs.readFileSync(path.join(DOSAR, nume), "utf8");
const PAGINI = fs.readdirSync(DOSAR).filter((nume) => nume.endsWith(".md") && nume !== "README.md");
const numara = (text) => {
  const [reguli, mituri] = text.split(/^## Mituri$/m);
  return {
    reguli: (reguli.match(/^### /gm) ?? []).length,
    mituri: (mituri.match(/^\*\*Se spune:\*\*/gm) ?? []).length,
  };
};

describe("notele de cercetare", () => {
  let note;
  before(async () => {
    note = (await toate()).filter((item) => item.id.startsWith("reclame/cercetare/"));
  });

  it("numărul de reguli și de mituri e același în pagină, în capul ei și în tabel", () => {
    const tabel = citit("README.md");
    for (const nume of PAGINI) {
      const { reguli, mituri } = numara(citit(nume));
      const cap = citit(nume).match(/(\d+)(?: de)? reguli și (\d+)(?: de)? mituri/);
      assert.deepEqual([+cap[1], +cap[2]], [reguli, mituri], nume);
      const rand = tabel.split("\n").find((linie) => linie.includes(`](${nume})`));
      const [r, m] = rand.split("|").slice(3, 5).map(Number);
      assert.deepEqual([r, m], [reguli, mituri], `README, ${nume}`);
    }
  });

  it("căutarea vede fiecare regulă și fiecare mit", () => {
    for (const nume of PAGINI) {
      const { reguli, mituri } = numara(citit(nume));
      const gasite = note.filter((item) => item.id.endsWith(`/${nume}`));
      assert.equal(gasite.filter((item) => item.cat !== "mit").length, reguli, nume);
      assert.equal(gasite.filter((item) => item.cat === "mit").length, mituri, nume);
      assert.ok(
        gasite.every((item) => item.cat && item.scurt),
        `${nume}: o notă fără motiv`,
      );
    }
  });

  it("ultima regulă dintr-o pagină nu ia cu ea miturile", () => {
    for (const item of note.filter((it) => it.cat !== "mit"))
      assert.doesNotMatch(item.tot.text, /\*\*Se spune:\*\*|## Cum s-a citit/, item.titlu);
  });

  it("legile numite în note există în Nous", async () => {
    const legi = new Set((await legileDeAcum()).map((lege) => lege.id));
    for (const nume of PAGINI)
      for (const rand of citit(nume).match(/^- \*\*Legi din Nous:\*\*.*$/gm) ?? [])
        for (const [, id] of rand.matchAll(/`([^`]+)`/g)) assert.ok(legi.has(id), `${nume}: ${id}`);
  });

  it("la întrebările oamenilor, prima notă găsită e cea care răspunde", () => {
    for (const [intrebare, raspuns] of [
      ["ce buget îmi trebuie ca să iasă reclama din învățare?", /50 de rezultate pe săptămână/],
      ["cum etichetez o voce clonată pe TikTok?", /Pe TikTok o etichetezi/],
      ["pot da reducere pentru o recenzie pe Google?", /nu lasă nicio răsplată/],
      ["am voie reclamă la țuică pe Facebook?", /după legea română, nu/],
      ["pun linkul în primul comentariu pe Facebook?", /linkul din comentariu se numără/],
      ["linkul îngroapă postarea?", /pe LinkedIn și pe paginile de Facebook, postările cu link/],
    ]) {
      const [prima] = potrivite(intrebare, note);
      assert.match(`${prima?.titlu} ${prima?.scurt}`, raspuns, intrebare);
    }
  });

  it("FILTRU.md numește regulile exact ca REGULI.md, iar DA înseamnă că e bine", () => {
    const filtru = fs.readFileSync(path.join(root, "reclame/FILTRU.md"), "utf8");
    const reguli = fs.readFileSync(path.join(root, "laborator/REGULI.md"), "utf8");
    const nume = new Map(
      [...reguli.matchAll(/^### ([rgy]\d+)\. (.+)$/gm)].map(([, id, titlu]) => [id, titlu]),
    );
    const simplu = (text) => text.toLowerCase().replace(/[.:]$/, "").trim();
    const numite = [
      ...filtru.matchAll(/^\| (r\d+), (.+?)\s*\|/gm),
      ...filtru.matchAll(/^- \*\*(g\d+), (.+?):\*\*/gm),
    ];
    assert.equal(numite.length, 16);
    // Regulile noi se scriu pe alte ramuri; aici se compară cele care au ajuns deja.
    for (const [, id, titlu] of numite)
      if (nume.has(id)) assert.equal(simplu(titlu), simplu(nume.get(id)), id);
    for (const rau of [/Îl laudă un medic/, /s-ar potrivi textul la vecin/, /le acoperă o bulă/])
      assert.doesNotMatch(filtru, rau);
  });
});
