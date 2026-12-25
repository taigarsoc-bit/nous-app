// Locurile goale dintr-un text: omul le completează sub el, fără AI, iar ce n-are se scoate. Textele sunt inventate.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { home } from "./acasa.mjs";

const { golCitit, golDeosebi, golHtml, golPune, golScoate, golUmple, golVal, goluri, hReadWrote } =
  home;
const T0 = `Seara, canapeaua bate orice plan.
200 mg de magneziu pe capsulă, sub formă de [de completat: forma de magneziu].
Se iau [de completat: câte capsule pe zi].
Ajunge la tine în [de completat: câte zile].
Transportul: [de completat: cât costă].

Comandă aici: [de completat: linkul]`;

describe("locurile goale dintr-un text", () => {
  it("fiecare loc o singură dată, în ordinea din text", () => {
    assert.deepEqual(goluri(T0), [
      "forma de magneziu",
      "câte capsule pe zi",
      "câte zile",
      "cât costă",
      "linkul",
    ]);
    assert.deepEqual(goluri("Sună la [de completat: numărul]. [de completat: numărul]"), [
      "numărul",
    ]);
    assert.deepEqual(goluri("[de completat]"), ["ce lipsește"]);
    assert.deepEqual(goluri(null), []);
  });
  it("trei pachete cer trei prețuri, nu unul singur pus de trei ori", () => {
    const pachete = `Un preparat: pachetul Mic
Clipuri: [de completat: câte]
Preț: [de completat: suma]

Tot meniul: pachetul Mare
Clipuri: [de completat: câte]
Preț: [de completat: suma]
Sună la [de completat: numărul] sau scrie la [de completat: numărul].`;
    assert.deepEqual(goluri(golDeosebi(pachete)), [
      "câte (Un preparat: pachetul Mic)",
      "suma (Un preparat: pachetul Mic)",
      "câte (Tot meniul: pachetul Mare)",
      "suma (Tot meniul: pachetul Mare)",
      "numărul",
    ]);
    const meniu =
      "Cappuccino: 13 lei, [de completat: câți ml]\nLimonadă: 15 lei, [de completat: câți ml]";
    assert.deepEqual(goluri(golDeosebi(meniu)), ["câți ml (Cappuccino)", "câți ml (Limonadă)"]);
    assert.equal(
      golUmple(golDeosebi(meniu), { "câți ml (Limonadă)": "400" }).split("\n")[1],
      "Limonadă: 15 lei, 400 de ml",
    );
    assert.equal(golDeosebi(golDeosebi(pachete)), golDeosebi(pachete));
    /* același lucru, spus de două ori, rămâne un singur loc */
    for (const t of [
      T0,
      "Costă [de completat: prețul]. Deci [de completat: prețul], atât.",
      "",
      null,
    ])
      assert.equal(golDeosebi(t), t ?? "");
  });
  it("un număr singur își ia cuvântul din numele locului", () => {
    assert.equal(golVal("câte zile", "2"), "2 zile");
    assert.equal(golVal("câte capsule pe zi", "2"), "2 capsule pe zi");
    assert.equal(golVal("câte grame", "250"), "250 de grame");
    assert.equal(golVal("câte zile", "1"), "1");
    assert.equal(golVal("câte zile", "2 zile"), "2 zile");
    assert.equal(golVal("linkul", " magazin.ro/ceai \n "), "magazin.ro/ceai");
    assert.equal(golVal("linkul", "[a]"), "a");
  });
  it("ce scrie omul intră în text, restul rămâne la vedere", () => {
    const t = golUmple(T0, { "câte zile": "2", "forma de magneziu": "citrat" });
    assert.match(t, /sub formă de citrat\./);
    assert.match(t, /Ajunge la tine în 2 zile\./);
    assert.match(t, /Transportul: \[de completat: cât costă\]/);
  });
  it("ce n-are iese cu propoziția lui, iar faptele de lângă rămân", () => {
    assert.equal(
      golScoate(T0),
      "Seara, canapeaua bate orice plan.\n200 mg de magneziu pe capsulă.\n\nComandă aici",
    );
    assert.equal(
      golScoate("25 de lei borcanul de [de completat: câte grame]. Sună-mă la [de completat: nr]."),
      "25 de lei borcanul.",
    );
    assert.equal(
      golScoate("Fără locuri goale.\n\nRămâne întreg."),
      "Fără locuri goale.\n\nRămâne întreg.",
    );
    assert.doesNotMatch(golScoate(T0.repeat(40)), /de completat/);
  });
  it("completarea schimbă și răspunsul din care se copiază, și se poate întoarce", () => {
    const t = {
      n: 7,
      scris: {
        ce: "o reclamă",
        cui: "oricine",
        unde: "pe Facebook",
        main: { t: T0, idea: "", hits: [] },
        more: [],
        alts: [],
      },
    };
    golPune(t, 0, (x) => (x.pus = { "câte zile": "2" }));
    assert.match(t.spus, /Ajunge la tine în 2 zile\./);
    golPune(t, 0, (x) => (x.fara = true));
    assert.doesNotMatch(t.scris.main.t, /de completat/);
    assert.match(t.scris.main.t, /în 2 zile/);
    golPune(t, 0, (x) => (x.fara = false));
    assert.match(t.scris.main.t, /cât costă/);
    assert.equal(
      golPune(t, 3, () => {}),
      null,
    );
    assert.equal(
      golPune(null, 0, () => {}),
      null,
    );
  });
  it("din bază se citește doar ce are forma așteptată", () => {
    const x = golCitit({
      t0: T0,
      pus: { "câte zile": "2 zile", altceva: "x", linkul: 5 },
      fara: "da",
    });
    assert.deepEqual(x, { t0: T0, pus: { "câte zile": "2 zile" } });
    assert.deepEqual(golCitit({ t0: "fără locuri" }), {});
    assert.deepEqual(golCitit(null), {});
    const W = hReadWrote({
      fel: "text",
      main: {
        t: "Ajunge în 2 zile.",
        t0: "Ajunge în [de completat: câte zile].",
        pus: { "câte zile": "2" },
        hits: [],
      },
    });
    assert.equal(W.main.pus["câte zile"], "2 zile");
  });
  it("numele locului și ce scrie omul nu devin cod", () => {
    const h = golHtml({ n: 1 }, 0, {
      t: "Ia [de completat: <img src=x onerror=1>] acum",
      pus: { "<img src=x onerror=1>": '"><script>' },
    });
    assert.doesNotMatch(h, /<img|<script/);
    assert.equal(golHtml({ n: 1 }, 0, { t: "Gata." }), "");
  });
});
