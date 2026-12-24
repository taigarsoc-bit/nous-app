// Răspunsurile omului la întrebarea de pe fișă: ce intră în text, ce nu intră și ce i se spune.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { home } from "./acasa.mjs";
import { adNew, googleDoc } from "./documente.mjs";

/* o reclamă fără preț, cu reducere și grabă neconfirmate */
const bare = () => {
  const doc = adNew();
  doc.price = {};
  doc.raw = "Rucsac premium de oraș, acum la −40%! Doar azi. Comandă de pe site.";
  doc.analysis.claims.items = [];
  doc.analysis.rewrite.main = {
    head: "Laptopul are locul lui",
    body: "Rucsac de oraș, cu buzunar separat pentru laptop.",
    act: "Comandă de pe site.",
    plus: [],
  };
  return doc;
};
const say = (doc, answer) => home.fApply(doc, home.fAsk(doc).k, answer);
const text = (doc) => home.hCard(doc).noua.copie;

describe("răspunsul la întrebarea de pe fișă", () => {
  it("prețul, prețul dinainte, termenul și faptul intră în text, pe rând", () => {
    const doc = bare();
    assert.equal(home.fAsk(doc).k, "now");
    assert.ok(say(doc, "0").no);
    assert.ok(say(doc, "119").ok);
    assert.match(text(doc), /\n119 lei\.\nComandă de pe site\.$/);
    assert.equal(home.fAsk(doc).k, "old");
    assert.match(say(doc, "99").no, /mai mare decât prețul de acum, 119 lei/);
    assert.ok(say(doc, "199").ok);
    assert.match(text(doc), /Acum 119 lei, înainte 199 de lei: −40%\./);
    assert.doesNotMatch(text(doc), /\n119 lei\./);
    assert.equal(home.fAsk(doc).k, "end");
    assert.match(say(doc, "marți").no, /ziua, și ora/);
    assert.ok(say(doc, "marți, ora 20").ok);
    assert.match(text(doc), /Prețul ăsta ține până marți, ora 20\./);
    assert.deepEqual(doc.confirm, { pret: true, termen: true });
    assert.equal(home.fAsk(doc).k, "fapt");
    assert.ok(say(doc, "20").ok);
    assert.match(text(doc), /^Laptopul are locul lui\nÎncap 20 de litri\./);
    assert.equal(home.fAsk(doc), null);
  });
  it("vorbe în loc de număr nu trec: mai ales nu devin „Livrarea e gratuită.”", () => {
    for (const k of ["now", "old", "ship", "stoc"])
      for (const said of ["nu știu", "gratis", "habar n-am", "-"])
        assert.match(home.fAnswer(adNew(), k, said).no, /doar un număr/, `${k}: ${said}`);
    assert.match(home.fAnswer(adNew(), "now", "  ").no, /Nu știu/);
  });
  it("livrarea, zilele și stocul", () => {
    const row = (k, v) => home.fAnswer(adNew(), k, v);
    assert.equal(row("ship", "0").rand, "Livrarea e gratuită.");
    assert.equal(row("ship", "18").rand, "Livrarea costă 18 lei.");
    assert.equal(row("zile", "2-3").rand, "Ajunge în 2–3 zile.");
    assert.equal(row("zile", "1").rand, "Ajunge în 1 zi.");
    assert.ok(row("zile", "multe").no);
    assert.equal(row("stoc", "12").rand, "Mai sunt 12 bucăți.");
    assert.equal(row("stoc", "1").rand, "Mai e o singură bucată.");
    assert.ok(row("stoc", "0").no);
    assert.match(row("stoc", "200").spune, /graba nu se mai crede/);
  });
  it("„E adevărat?”: da o lasă, nu scoate propoziția", () => {
    for (const [said, kept] of [
      ["da", true],
      ["nu", false],
    ]) {
      const doc = bare();
      doc.price = { now: "119" };
      doc.confirm = { pret: true, termen: true };
      doc.raw = "Rucsac de oraș, 119 lei.";
      doc.analysis.rewrite.main.body = "Rucsac de oraș. Are fermoar ascuns.";
      doc.analysis.rewrite.main.plus = [{ t: "Are fermoar ascuns.", q: "Are fermoar ascuns?" }];
      assert.equal(home.fAsk(doc).k, "plus");
      assert.ok(home.fApply(doc, "plus", said).ok);
      assert.equal(text(doc).includes("fermoar"), kept, said);
      assert.notEqual(home.fAsk(doc)?.k, "plus");
    }
  });
  it("la Google, răspunsul intră în set", () => {
    const doc = googleDoc();
    doc.price = {};
    doc.analysis.rewrite.main.set.t.splice(1, 1);
    assert.ok(home.fApply(doc, "now", "119").ok);
    assert.match(home.hCard(doc).noua.copie, /^Titluri:\n119 lei\n/);
  });
});
