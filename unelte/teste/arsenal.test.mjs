// Arsenalul îl citesc agenții, pagina și aplicația înainte să rescrie ceva: fiecare lovitură stă pe o lege care ține, iar
// lista, pe scurt, încape într-o singură citire.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { LOCURI, loviturile, MOMENTE, pePagina, peScurt } from "../arsenal.mjs";
import { legileDeAcum } from "../legi.mjs";
import { cautaPrivat } from "../privat.mjs";
import { simplu } from "../simplu.mjs";

const lovituri = loviturile();
const legi = new Map((await legileDeAcum()).map((lege) => [lege.id, lege]));

describe("arsenalul", () => {
  it("are lovituri la fiecare moment, fără două cu același nume", () => {
    for (const m of Object.keys(MOMENTE))
      assert.ok(
        lovituri.some((x) => x.moment === m),
        m,
      );
    assert.equal(new Set(lovituri.map(({ id }) => id)).size, lovituri.length);
  });
  it("fiecare stă pe legi care există și țin, măcar puțin", () => {
    for (const x of lovituri) {
      assert.ok(x.legi.length, x.id);
      for (const id of x.legi) {
        assert.ok(legi.has(id), `${x.id}: nu există legea ${id}`);
        assert.ok(["ține", "mic"].includes(legi.get(id).st), `${x.id}: ${id} e ${legi.get(id).st}`);
      }
    }
  });
  it("e scrisă pentru oameni: scurt, cu exemplu, fără vorbe despre creier pe care nu le-a măsurat nimeni", () => {
    for (const x of lovituri) {
      assert.ok(MOMENTE[x.moment], x.id);
      assert.ok(x.unde.length && x.unde.every((u) => LOCURI.includes(u)), x.id);
      for (const [camp, max] of [
        ["miscare", 170],
        ["in_cap", 170],
        ["moale", 170],
        ["tare", 230],
      ])
        assert.ok(x[camp]?.trim() && x[camp].length <= max, `${x.id}: ${camp}`);
      const tot = [x.miscare, x.in_cap, x.moale, x.tare, x.grija].join(" ");
      assert.doesNotMatch(
        tot,
        /amigdal|dopamin|cortex|cortizol|oxitocin|subcon[sș]tient|neuro/i,
        x.id,
      );
      assert.doesNotMatch(x.tare, /!/, x.id);
      assert.deepEqual(cautaPrivat(tot), [], x.id);
    }
  });
  it("încape într-o singură citire", () => {
    // Claude Code arată dintr-o comandă cel mult 30.000 de semne; restul s-ar pierde pe drum.
    const scurt = peScurt(lovituri);
    assert.ok(scurt.length < 29_000);
    for (const x of lovituri) assert.ok(scurt.includes(x.miscare) && scurt.includes(x.tare), x.id);
    // Întregi, cu legea și grija, se citesc pe momente.
    for (const m of Object.keys(MOMENTE)) {
      const intreg = pePagina(lovituri, [...legi.values()], [m]);
      assert.ok(intreg.length < 29_000, m);
      for (const x of lovituri.filter((y) => y.moment === m))
        assert.ok(
          intreg.includes(x.moale) && intreg.includes(x.grija) && intreg.includes(x.legi[0]),
        );
      assert.doesNotMatch(intreg, /undefined/);
    }
  });
  it("„cand” are începuturi de cuvinte scrise simplu, destul de lungi cât să nu se potrivească la orice", () => {
    for (const x of lovituri)
      for (const w of x.cand ?? []) {
        assert.equal(simplu(w), w, `${x.id}: ${w}`);
        assert.ok(w.length > 3 || ["lei", "sms", "km", "kwh"].includes(w), `${x.id}: ${w}`);
      }
  });
});
