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
  /* o variantă cu două idei curate, fără alte întrebări de pus */
  const claim = (main, alts = []) => {
    const doc = bare();
    doc.price = { now: "119" };
    doc.confirm = { pret: true, termen: true };
    doc.raw = "Rucsac de oraș, 119 lei.";
    Object.assign(doc.analysis.rewrite, {
      main: { head: "Pe umăr", act: "", ...main },
      alts: alts.map((x) => ({ act: "", plus: [], ...x })),
    });
    return doc;
  };
  it("„Nu, scoate” scoate tot ce spune asta, oricum ar fi scris, sau nu spune că a scos", () => {
    const said = { t: "Stofa nu lasă apa. / Laptopul rămâne uscat.", q: "Ține la ploaie?" };
    for (const body of [
      "Rucsac de oraș. Stofa nu lasă apa. Laptopul rămâne uscat. 119 lei.",
      "Rucsac de oraș.\nStofa nu lasă apa.\nLaptopul rămâne uscat. 119 lei.",
    ]) {
      const doc = claim({ body, plus: [said] });
      assert.equal(home.fApply(doc, "plus", "nu").spune, "Am scos-o.");
      assert.equal(text(doc).replace(/\n/g, " "), "Pe umăr Rucsac de oraș. 119 lei.");
    }
    // Spusă de mai multe ori, cu alte terminații și în celelalte idei.
    const doc = claim(
      {
        body: "Cheile stau în buzunar ascuns. 119 lei. Din buzunarul ascuns nu cad.",
        plus: [
          { t: "buzunar ascuns", q: "Are buzunar ascuns?" },
          { t: "nu cad", q: "Se închide?" },
        ],
      },
      [{ head: "Unde ți-s cheile?", body: "În buzunar ascuns. 119 lei." }],
    );
    doc.analysis.rewrite.fisa = { prinde: "La „buzunar ascuns” răsuflă ușurat.", pasi: [] };
    assert.ok(home.fApply(doc, "plus", "nu").ok);
    assert.equal(text(doc), "Pe umăr\n119 lei.");
    assert.deepEqual(
      home.hCard(doc).noua.alte.map((x) => x.copie),
      ["Unde ți-s cheile?\n119 lei."],
    );
    // Nici explicația nu mai vorbește de ce a plecat, nici întrebarea despre o vorbă care nu mai e.
    assert.equal(home.hCard(doc).prinde, null);
    assert.notEqual(home.fAsk(doc)?.k, "plus");
    // Când n-ar mai rămâne nimic, o spune și întrebarea rămâne.
    const only = claim({ body: "", plus: [{ t: "Pe umăr", q: "Se poartă pe umăr?" }] });
    assert.match(home.fApply(only, "plus", "nu").no, /nu mai rămâne nimic/);
    assert.equal(text(only), "Pe umăr");
  });
  it("fără primul rând, îi ia locul o idee curată; cea stricată nu se mai oferă", () => {
    const wool = { t: "Căptușit cu lână", q: "Are căptușeală de lână?" },
      doc = claim({ head: "Căptușit cu lână", body: "119 lei.", plus: [wool] }, [
        { head: "Căptușit cu lână, pentru oraș", body: "119 lei.", plus: [wool] },
        { head: "Pleci la birou?", body: "Rucsac de oraș, 119 lei." },
      ]);
    assert.ok(home.fApply(doc, "plus", "nu").ok);
    const { noua, intreb } = home.hCard(doc);
    assert.equal(noua.copie, "Pleci la birou?\nRucsac de oraș, 119 lei.");
    assert.deepEqual([noua.alte, intreb?.k === "plus"], [[], false]);
  });
  it("„Altă idee” vine fără ce a găsit a doua citire în plus; dacă nu mai e întreagă, nu vine", () => {
    const plus = [{ t: "Căptușit cu lână de merinos", w: "nu scrie" }],
      alte = (x) =>
        home
          .hCard(claim({ body: "119 lei.", plus: [] }, [{ ...x, plus }]))
          .noua.alte.map((y) => y.copie);
    assert.deepEqual(alte({ head: "Căptușit cu lână de merinos", body: "119 lei." }), []);
    assert.deepEqual(alte({ head: "La drum", body: "Căptușit cu lână de merinos. 119 lei." }), [
      "La drum\n119 lei.",
    ]);
  });
  it("la Google, rândurile fixate rămân lângă ale lor după ce pleacă unul", () => {
    const doc = googleDoc(),
      { main } = doc.analysis.rewrite;
    main.plus = [{ t: "Livrare 19 lei", q: "Atât costă livrarea?" }];
    main.pins = [
      { k: "t", i: 2, at: 1 },
      { k: "t", i: 3, at: 2 },
    ];
    assert.ok(home.fApply(doc, "plus", "nu").ok);
    assert.deepEqual(main.pins, [{ k: "t", i: 2, at: 2 }]);
    assert.equal(main.set.t[1].t, "Loc separat de haine");
    assert.doesNotMatch(main.body, /Livrare/);
  });
  it("la Google, răspunsul intră în set", () => {
    const doc = googleDoc();
    doc.price = {};
    doc.analysis.rewrite.main.set.t.splice(1, 1);
    assert.ok(home.fApply(doc, "now", "119").ok);
    assert.match(home.hCard(doc).noua.copie, /^Titluri:\n119 lei\n/);
  });
});
