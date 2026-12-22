import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { checkScript, introFound, numbersIn, rules } from "./incarca.mjs";

const sentences = (text) => checkScript(text, {}).sents;

describe("împărțirea textului în propoziții", () => {
  it("merge și când totul e cu litere mici", () => {
    assert.equal(
      sentences("am cumpărat o mașină. după o săptămână s-a stricat. reparația costă 3000 de lei.")
        .length,
      3,
    );
  });
  it("nu taie la prescurtări și la inițiale", () => {
    assert.deepEqual(sentences("I.L. Caragiale a scris multe. El a fost dramaturg."), [
      "I.L. Caragiale a scris multe.",
      "El a fost dramaturg.",
    ]);
    assert.equal(sentences("Statul a dat 3 mil. de euro. Nimeni nu știe pe ce.").length, 2);
    assert.equal(sentences("Am luat pâine, lapte, ouă etc. Apoi am plecat acasă.").length, 2);
  });
  it("scoate numerotarea, emoji-urile și rândurile de hashtaguri", () => {
    assert.deepEqual(sentences("✅ Bei apă dimineața.\n✅ Mergi pe jos."), [
      "Bei apă dimineața.",
      "Mergi pe jos.",
    ]);
    assert.deepEqual(sentences("Asta a fost tot. Ne vedem mâine!\n#sfaturi #sănătate"), [
      "Asta a fost tot.",
      "Ne vedem mâine!",
    ]);
  });
  it("recunoaște dialogul, dar nu ia „Mit / Adevăr” drept personaje", () => {
    assert.equal(
      checkScript("ANA:\nSalut, ce faci?\nION:\nBine, tu?\nANA:\nȘi eu bine.\nION:\nMă bucur.", {})
        .dialog,
      true,
    );
    assert.equal(
      checkScript(
        "Mit: guma rămâne 7 ani în stomac.\nAdevăr: se elimină în câteva zile.\nMit: cafeaua te deshidratează.\nAdevăr: nu chiar.",
        {},
      ).dialog,
      false,
    );
  });
});

describe("regulile numărate din text", () => {
  it("prind salutul și formula de introducere, dar nu orice „hello”", () => {
    assert.ok(introFound("Salut, azi vorbim despre somn."));
    assert.ok(introFound("Înainte de a începe, vreau să știi ceva."));
    assert.equal(introFound("Hello Kitty nu are gură."), null);
    assert.equal(introFound("Înainte de a începe dieta, citește asta."), null);
  });
  it("numără corect cifrele", () => {
    assert.deepEqual(numbersIn("La ora 12:30, pe 20/12/2026 a venit cu 2 prieteni."), [
      "12:30",
      "20/12/2026",
      "2",
    ]);
    assert.equal(
      numbersIn("Inflația a fost de 2,5% în ianuarie, 3,1% în martie, 4,2% în mai și 5,6% acum.")
        .length,
      4,
    );
  });
  it("cuvântul căutat trebuie să apară în primele 15 cuvinte", () => {
    const text = "Impozitul pe PFA se plătește până pe 25 mai. Uite cum îl calculezi.";
    assert.equal(rules(text, { keyword: "impozit PFA" }).g3.ok, true);
    assert.equal(rules("Uite ceva ce nu știai. " + text, { keyword: "chirie" }).g3.ok, false);
    assert.equal(rules(text).g3.na, true);
    assert.equal(
      rules("Lacul a plecat într-o noapte. Apa nu mai era.", { keyword: "lac" }).g3.ok,
      true,
    );
  });
  it("prind momeala de reacții pe Facebook și Instagram", () => {
    const text = "Pisica asta știe să deschidă ușa. Dă like dacă ai și tu una.";
    assert.equal(rules(text, { platforms: ["facebook"] }).g10.ok, false);
    assert.equal(rules(text, { platforms: ["tiktok"] }).g10.ok, true);
  });
  it("prind semnul de final pus la mijloc, dar nu și un citat", () => {
    const tail = " Am ajuns la poartă. Am bătut. Nimeni. M-am întors.";
    assert.equal(rules("Am plecat dimineața. Era frig. Am mers. Și cam atât." + tail).g9.ok, false);
    assert.equal(
      rules("Am plecat dimineața. Era frig. Vecina mi-a zis: „Ne vedem mâine”." + tail).g9.ok,
      true,
    );
  });
});
