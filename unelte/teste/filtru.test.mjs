// Filtrul din linia de comandă, pe texte inventate.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { arata, argumente, FELURI, filtreaza } from "../filtru.mjs";

const RELE = `RUCSAC PREMIUM incredibil!!! Doar azi -50%
Rucsacul ecologic e cel mai bun și tratează durerile de spate. Scrie INFO pentru preț în privat.`;
const BUNE = `Laptopul stă separat de haine.
Rucsac de oraș, 20 de litri, cu buzunar căptușit pentru laptop de 15 inch. 149 lei, livrare prin curier 19 lei.
Vezi culorile pe site.`;
const ids = (list) => list.map((item) => item.id);

describe("filtrul pentru agenți", () => {
  it("spune întâi ce oprește publicarea, apoi ce pică, și întreabă ce nu poate ști", () => {
    const r = filtreaza("postare", RELE);
    for (const id of ["r19", "r22", "r28", "r40"]) assert.ok(ids(r.opresc).includes(id), id);
    assert.ok(ids(r.pica).includes("r42"));
    assert.deepEqual(ids(r.deIntrebat), ["r34", "r38", "r39"]);
    assert.equal(r.trec + r.opresc.length + r.pica.length, r.din);
    const spus = [];
    arata(r, (line) => spus.push(line));
    const text = spus.join("\n");
    assert.match(text, /NU PUBLICA AȘA[\s\S]*PICĂ[\s\S]*DE ÎNTREBAT OMUL[\s\S]*DE JUDECAT DE TINE/);
    assert.match(text, /citit la \d{4}-\d{2}-\d{2}: https:/);
    assert.doesNotMatch(text, /formular/);
  });
  it("un text cinstit și confirmat nu e oprit de nimic", () => {
    const r = filtreaza("postare", BUNE, { adevarat: "eticheta, oameni, pagina" });
    assert.deepEqual([...ids(r.opresc), ...ids(r.pica), ...ids(r.deIntrebat)], []);
  });
  it("merge pentru fiecare fel de material și nu acceptă opțiuni necunoscute", () => {
    for (const fel of FELURI) {
      const r = filtreaza(fel, BUNE, { titlu: "Rucsac de oraș" });
      assert.ok(r.din + r.deIntrebat.length + r.intrebari.length > 3, fel);
      assert.ok(
        r.intrebari.every((item) => item.intrebare?.length > 20 && item.nume),
        fel,
      );
    }
    assert.throws(() => argumente(["postare", "x.txt", "--pret", "5"]), /nu cunosc/);
    assert.throws(() => filtreaza("postare", BUNE, { adevarat: "tot" }), /nu cunosc/);
  });
  it("cu imaginea citită, măsoară literele; fără ea, cere să fie citită", () => {
    const fara = filtreaza("reclama-imagine", BUNE);
    assert.ok(ids(fara.intrebari).includes("r3"));
    const cu = filtreaza("reclama-imagine", BUNE, {}, [
      { t: "Laptopul stă separat", h: 1.1, fg: "#000000", bg: "#ffffff", main: true },
    ]);
    assert.ok(ids(cu.pica).includes("r3"));
    assert.ok(!ids(cu.intrebari).includes("r3"));
  });
});
