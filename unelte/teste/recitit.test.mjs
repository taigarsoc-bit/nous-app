// Ce e de recitit din lucrurile „la zi” și cum se ține minte ziua citirii.
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { describe, it } from "node:test";
import { root } from "../invatat.mjs";
import { deRecitit, scrieCitit } from "../la-zi.mjs";

const text = fs.readFileSync(path.join(root, "src/lib/nous/data/lazi.json"), "utf8");
const lista = JSON.parse(text);

describe("ce e la zi se recitește", () => {
  it("întâi ce urma să se schimbe și i-a venit ziua, apoi ce e citit de mult", () => {
    const x = (id, o) => ({ id, titlu: id, sigur: "regula", citit: "2026-12-25", ...o });
    const L = deRecitit(
      [
        x("proaspat", { citit: "2027-01-20" }),
        x("vechi", { citit: "2026-10-01" }),
        x("anuntat", { din: "2027-01-14" }),
        x("departe", { din: "2027-08-02", citit: "2027-01-10" }),
        x("masurat", { sigur: "masurat", citit: "2026-10-01" }),
      ],
      "2027-01-31",
    );
    assert.deepEqual(
      L.map((o) => o.id),
      ["anuntat", "vechi"],
    );
    assert.match(L[0].de_ce, /2027-01-14: s-a întâmplat\?/);
  });
  it("lista de acum e citită de curând, iar peste un an e toată de recitit", () => {
    const ultima = lista
      .map((o) => o.citit)
      .sort()
      .at(-1);
    assert.ok(deRecitit(lista, ultima).length < lista.length / 10);
    assert.ok(deRecitit(lista, "2099-01-01").length === lista.length);
  });
  it("se schimbă numai ziua citirii, doar la rândul cerut", () => {
    const { id } = lista[5],
      nou = JSON.parse(scrieCitit(text, id, "2030-02-03"));
    assert.equal(nou[5].citit, "2030-02-03");
    assert.deepEqual(
      nou.map(({ citit: _, ...rest }) => rest),
      lista.map(({ citit: _, ...rest }) => rest),
    );
    assert.deepEqual(
      nou.filter((o, i) => o.citit !== lista[i].citit).map((o) => o.id),
      [id],
    );
    assert.throws(() => scrieCitit(text, "nu-exista"), /Nu există/);
  });
});
