// Motorul comun: arsenalul din întrebări, alegerea oarbă și ce se întâmplă în capul omului.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { fromPage } from "../construieste.mjs";

const P = fromPage([
  "ARSENAL",
  "ARS_MOM",
  "LOVESTE",
  "CAP_ASK",
  "arsFor",
  "arsenalPrompt",
  "amesteca",
  "omulPrompt",
  "readOmul",
  "omulSaid",
  "readCap",
  "hitsOf",
]);
const om = { cine: "Ești mecanic.", scena: "Seara.", vrea: "vii", ce: "un clip" };
const variante = (rnd) =>
  P.amesteca(
    [
      "Vechea: rucsac bun, 890 de lei.",
      "40 de ore. Atât îi ia unui meșter.",
      "Luni intri la muncă.",
    ],
    rnd,
  ).map(({ lit, at, x }) => ({ lit, at, t: x }));

describe("arsenalul în întrebări", () => {
  it("dă doar loviturile locului și ale momentelor cerute", () => {
    for (const u of ["text", "clip", "poza", "pagina", "discutie"])
      assert.ok(P.arsFor([u]).length, u);
    const doar = P.arsFor(["text"], ["vrea"]);
    assert.ok(doar.length && doar.every((x) => x.moment === "vrea" && x.unde.includes("text")));
    const text = P.arsenalPrompt(["text"], ["vrea", "face"]);
    assert.match(text, /VREA\n- \[/);
    assert.doesNotMatch(text, /ÎL OPREȘTE|undefined|\[object/);
  });
});

describe("omul care alege orb", () => {
  it("amestecă variantele fără să piardă vreuna și fără să spună care e a cui", () => {
    let k = 0;
    const L = variante(() => [0.9, 0.1, 0.5][k++ % 3]);
    assert.deepEqual(
      L.map((x) => x.lit),
      ["A", "B", "C"],
    );
    assert.deepEqual(L.map((x) => x.at).sort(), [0, 1, 2]);
    const cerere = P.omulPrompt({ ...om, variante: L });
    for (const x of L) assert.ok(cerere.includes(`<varianta litera="${x.lit}">\n${x.t}`));
    assert.doesNotMatch(cerere, /autorul|vechea variantă|Nous|undefined/);
  });
  it("leagă litera de varianta adevărată și scapă de ce nu e în text", () => {
    const L = variante(() => 0),
      lit = (at) => L.find((x) => x.at === at).lit;
    const o = P.readOmul(
      {
        castiga: ` ${lit(1).toLowerCase()}`,
        cat: "putin",
        oprit: "40 de ore",
        vreau: { litera: lit(2), ce: "m-am văzut la muncă" },
        fura: [
          { litera: lit(2), rand: "luni intri la munca" },
          { litera: lit(2), rand: "un rând care nu există" },
          { litera: lit(1), rand: "40 de ore." },
          { litera: "Z", rand: "x" },
        ],
        moale: "prețul",
        ai_spune: "costă 890",
        nu_cred: [{ litera: lit(0), ce: "bun" }],
      },
      L,
    );
    assert.equal(o.win, 1);
    assert.equal(o.how, "puțin");
    assert.deepEqual(o.steal, [{ at: 2, t: "luni intri la munca" }]);
    assert.equal(o.want.at, 2);
    assert.deepEqual(o.doubt, [{ at: 0, t: "bun" }]);
    const zis = P.omulSaid(o, (i) => ["cea de acum", "varianta 1", "varianta 2"][i]);
    assert.match(zis, /a câștigat varianta 1 \(puțin\)/);
    assert.match(zis, /merită furat din varianta 2/);
    for (const rau of [null, [], {}, { castiga: "Z" }, { castiga: null }])
      assert.equal(P.readOmul(rau, L), null);
  });
});

describe("ce se întâmplă în capul omului", () => {
  it("pune momentele în ordine și ia legea doar din arsenal", () => {
    const [bun] = P.ARSENAL;
    const cap = P.readCap([
      { moment: "ramane", acum: null, nou: "ține minte drumul", lovitura: `[${bun.id}]` },
      { moment: "opreste", acum: "trece peste", nou: "se oprește", lovitura: "inventata" },
      { moment: "altceva", nou: "x" },
      { moment: "vrea", acum: "nimic" },
      "stricat",
    ]);
    assert.deepEqual(cap, [
      { m: "opreste", old: "trece peste", now: "se oprește" },
      { m: "ramane", now: "ține minte drumul", hit: bun.id },
    ]);
    assert.deepEqual(P.readCap(null), []);
    assert.deepEqual(P.hitsOf([bun.id, `[${bun.id}]`, "inventata", 7]), [bun.id]);
  });
  it("nu cere vorbe despre creier pe care nu le-a măsurat nimeni", () => {
    assert.match(P.CAP_ASK, /Fără părți din creier/);
    assert.match(P.LOVESTE, /fără „poate”/);
  });
});
