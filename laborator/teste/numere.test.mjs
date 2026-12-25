// Cifrele dintr-un mesaj: ce se numără aici, ca AI-ul să nu socotească și să nu spună mai mult decât arată ele.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { fromPage } from "../construieste.mjs";

const { hSocotit, hnPerechi, hnSir, hAnswerPrompt, hTitle, hSiCe } = fromPage([
  "hSocotit",
  "hnPerechi",
  "hnSir",
  "hAnswerPrompt",
  "hTitle",
  "hSiCe",
]);

describe("două variante", () => {
  it("se citesc oricum le-ar scrie omul", () => {
    const vrea = [
      { f: 36, v: 1200 },
      { f: 55, v: 1180 },
    ];
    for (const q of [
      "A: 36 comenzi din 1200 de oameni, B: 55 din 1180. Care e mai bună?",
      "prima a avut 1.200 de afișări și 36 de clicuri, a doua 1.180 de afișări și 55 de clicuri",
      "36 din 1.2 mii? nu, 36 din 1200 și 55 din 1180".replace("36 din 1.2 mii? nu, ", ""),
    ])
      assert.deepEqual(hnPerechi(q), vrea, q);
  });
  it("„1,2 mii” și „1.2k” sunt 1.200, nu 1 și 2.000", () => {
    assert.deepEqual(hnPerechi("36 din 1,2 mii sau 55 din 1.18k"), [
      { f: 36, v: 1200 },
      { f: 55, v: 1180 },
    ]);
    assert.deepEqual(hnSir("am avut 1,2 mii, 800 și 3.4k vizualizări"), [1200, 800, 3400]);
  });
  it("spun semn, noroc sau destul de sigur după aceleași praguri ca testele din pagină", () => {
    assert.match(
      hSocotit("36 din 1200 sau 55 din 1180"),
      /un semn că a doua e mai bună, nu o dovadă/,
    );
    assert.match(hSocotit("12 din 300 și 14 din 310"), /nu se poate spune care e mai bună/);
    assert.match(hSocotit("60 din 2000 și 110 din 2000"), /a doua e mai bună, destul de sigur/);
    assert.match(hSocotit("5000 din 100000 și 5010 din 100000"), /practic la fel/);
  });
  it("spun câți oameni mai trebuie doar când chiar mai trebuie", () => {
    assert.match(hSocotit("36 din 1200 sau 55 din 1180"), /cam 2\.\d00 de oameni/);
    assert.match(
      hSocotit("1.200 de afișări și 12 clicuri, apoi 1.150 de afișări și 31 de clicuri"),
      /mai aștepți până fac pasul măcar 30/,
    );
  });
});

describe("un șir de vizualizări", () => {
  it("se judecă după mijloc, nu după medie", () => {
    assert.deepEqual(
      hnSir("vizualizări: 1200, 800, 15.000, 900 și 700"),
      [1200, 800, 15000, 900, 700],
    );
    const s = hSocotit("pe youtube am 1200, 800, 15.000, 900 și 700 de vizualizări");
    assert.match(s, /mijlocul e 900, cel mai bun 15\.000, adică de 16,7 ori/);
    assert.match(s, /merită să continui cu același fel/);
  });
  it("regula celor cinci clipuri e doar pentru YouTube și doar de la cinci în sus", () => {
    assert.match(
      hSocotit("shorts: 300, 280, 450, 900, 120 vizualizări"),
      /Schimbi felul, nu te lași/,
    );
    assert.doesNotMatch(hSocotit("tiktok: 300, 280, 450, 900, 120 vizualizări"), /YouTube/);
    assert.match(hSocotit("vizualizări pe youtube 300, 280, 450"), /Sunt prea puține/);
  });
});

it("un mesaj fără cifre de comparat nu primește nicio socoteală", () => {
  for (const q of [
    "Rucsac 20 de litri, 119 lei în loc de 149",
    "9 din 10 clienți ne recomandă",
    "Am 3 idei, 5 poze și 2 texte",
    "Ne vedem pe 12, 13 sau 14 ianuarie?",
    "De ce cumpără oamenii?",
    "",
  ])
    assert.equal(hSocotit(q), "", q);
});

it("concluzia ajunge la cine răspunde, cu rugămintea să n-o întindă", () => {
  const p = hAnswerPrompt({ socotit: hSocotit("36 din 1200 sau 55 din 1180") });
  assert.match(
    p,
    /SOCOTIT DE CALCULATOR[^]*nu spui mai mult decât spune ea:\n- Prima: 36 din 1\.200/,
  );
  assert.doesNotMatch(hAnswerPrompt({}), /SOCOTIT/);
});

it("un mesaj plin de cifre sau de spații nu îngheață pagina", () => {
  const la = performance.now();
  for (const q of ["1".repeat(60000), `x${" ".repeat(60000)}x`, "1.000 ".repeat(10000)])
    hSocotit(q);
  hTitle(`x${" ".repeat(60000)}x`);
  hSiCe(`x${" ".repeat(60000)}x`);
  assert.ok(performance.now() - la < 1500, `a durat ${Math.round(performance.now() - la)} ms`);
  assert.equal(hTitle("  „Gem\n\nde   caise”. "), "Gem de caise");
});
