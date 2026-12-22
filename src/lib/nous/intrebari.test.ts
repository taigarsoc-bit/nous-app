import assert from "node:assert/strict";
import fs from "node:fs";
import { describe, it } from "node:test";
import { readTurn } from "./agent.ts";
import { entryById } from "./catalog.ts";
import { askedInTests } from "./data/intrebari-de-proba.ts";
import { askedAbout } from "./data/intrebari.ts";
import { askedLaws, qRead } from "./intrebari.ts";

const lines = (text: string) => text.trim().split(/\s*\n\s*/);
const opened = (text: string) => readTurn(text).findings.map((item) => item.entry.id);
const probes = lines(askedInTests).map((line) => {
  const [law = "", ask = ""] = line.split(" | ");
  return { law, ask };
});

/** Câte întrebări de probă își găsesc legea când sunt scrise altfel. Cele pierdute apar în mesajul testului. */
function reach(least: number, write: (ask: string) => string) {
  const lost = probes.filter(({ law, ask }) => !opened(write(ask)).includes(law));
  const list = lost.map(({ law, ask }) => `${law}: ${write(ask)} [${opened(write(ask))}]`);
  assert.ok(probes.length - lost.length >= least, `\n${list.join("\n")}\n`);
}
const plain = (text: string) => text.normalize("NFD").replace(/\p{M}/gu, "");
/** O greșeală de tastare în cel mai lung cuvânt, adică tocmai în cel care spune mult. */
const slip = (text: string, how: (word: string) => string) => {
  const longest = plain(text)
    .split(/[^A-Za-z]+/)
    .sort((a, b) => b.length - a.length)[0]!;
  return plain(text).replace(longest, how(longest));
};

describe("de la întrebare la lege", () => {
  it("întrebările-model duc la legi care există, iar cele de probă nu sunt printre ele", () => {
    const models = Object.entries(askedAbout).flatMap(([law, text]) =>
      lines(text).map((ask) => ({ law, ask: qRead(ask) })),
    );
    for (const law of Object.keys(askedAbout)) if (law) assert.ok(entryById.has(law), law);
    const twice = models.filter(({ ask }, i) => models.findIndex((q) => q.ask === ask) !== i);
    assert.deepEqual(twice, [], "aceeași întrebare e pusă de două ori");
    for (const { law, ask } of probes) {
      assert.ok(entryById.has(law), law);
      assert.ok(!models.some((q) => q.ask === qRead(ask)), `e și printre modele: ${ask}`);
    }
  });

  it("o întrebare nemaiauzită își găsește legea între primele trei", () => {
    assert.equal(probes.length, 63);
    reach(57, (ask) => ask);
    for (const { ask } of probes) assert.ok(opened(ask).length <= 3, ask);
  });

  it("și fără diacritice, fără semnul întrebării sau cu o literă greșită", () => {
    reach(56, (ask) => plain(ask).toLowerCase());
    reach(53, (ask) => ask.replace(/[?.!]+$/, ""));
    reach(51, (ask) => slip(ask, (word) => word.slice(0, 3) + word.slice(4)));
    reach(54, (ask) => slip(ask, (word) => word.slice(0, 4) + word.slice(3)));
    reach(51, (ask) =>
      slip(ask, (word) => `${word.slice(0, 2)}${word[3]}${word[2]}${word.slice(4)}`),
    );
  });

  it("se încarcă și în pagină, unde o bucată e pusă după alta, fără importuri", () => {
    const piece = (name: string) =>
      fs.readFileSync(`src/lib/nous/${name}`, "utf8").replace(/^(?:export |import .*;\n)/gm, "");
    const inPage = new Function(
      `${piece("data/intrebari.ts")}\n${piece("intrebari.ts")}\nreturn askedLaws;`,
    )() as typeof askedLaws;
    for (const { ask } of probes) assert.deepEqual(inPage(ask), askedLaws(ask), ask);
  });
});
