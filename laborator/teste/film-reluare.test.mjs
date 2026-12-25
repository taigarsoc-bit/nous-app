import assert from "node:assert/strict";
import fs from "node:fs";
import { describe, it } from "node:test";
import { broken, cutJson, cutText, film, lines, page } from "./pasi-film.mjs";

const story = fs.readFileSync(new URL("./film-de-proba.txt", import.meta.url), "utf8");
const lake = (raw = story) => film(raw, { title: "Lacul care a plecat" });
const text =
  "Povestea începe într-un sat de munte. În 1987, satul avea 300 de case. Podul costase 5 milioane de lei. Lucrarea ținuse 90 de zile. Apa a urcat 4 metri. Au plecat 40 de familii.";
const fact = (p, ce, risc = "mare") => ({ p, ce, fel: "cifră", spus: "sigur", risc, cauta: "x" });
const facts = [
  fact(2, "În 1987 satul avea 300 de case"),
  fact(3, "Podul a costat 5 milioane de lei"),
  fact(4, "Lucrarea a ținut 90 de zile"),
  fact(5, "Apa a urcat 4 metri", "mediu"),
  fact(6, "Au plecat 40 de familii", "mic"),
];
const sources = [1, 2, 3, 4].map((i) => ({ url: `https://arhiva.example/${i}`, title: `P${i}` }));
const listed = (prompt) => [...prompt.matchAll(/^\d+\. (.*?) \(în film/gm)].map((m) => m[1]);
/** Căutarea răspunde la primele `n` fapte cerute (toate, dacă nu spui câte). */
const search =
  (n = 99, extra = {}) =>
  (prompt) => ({
    text: lines(
      ...listed(prompt)
        .slice(0, n)
        .map((_, i) => ({
          i: i + 1,
          v: "confirmat",
          spune: "la fel",
          url: sources[i].url,
          sursa: "Arhiva",
        })),
    ),
    truncated: false,
    sources,
    ...extra,
  });
const known = (one) => one.A.facts.items.map((x) => [x.ce, x.v]);

describe("lista faptelor care nu vine întreagă", () => {
  const start = lines(facts[0], facts[1]);
  const cases = {
    "răspuns tăiat": cutText(`${start}\n{"p":4,"ce":"Lucrarea a ți`),
    "legătura cade la mijloc": () => broken(start),
    "ultimul rând neterminat, fără niciun semn": `${start}\n{"p":4,`,
    "un rând de necitit": `${start}\n{"p":4,"ce":"Lucrarea „mare" a ținut 90 de zile","fel":"cifră"}`,
  };
  for (const [name, answer] of Object.entries(cases))
    it(`${name}: păstrează ce a venit și cere doar restul`, async () => {
      const one = lake(text);
      await one.run("stepFactsF", { faptele: answer, căutarea: search() });
      assert.equal(one.state("facts").s, "err");
      assert.match(one.state("facts").m, /2 afirmații de verificat; lista e incompletă/);
      assert.deepEqual(page.failedF(one.doc), ["facts"]);
      const before = known(one);
      assert.deepEqual(before, [
        [facts[0].ce, "confirmat"],
        [facts[1].ce, "confirmat"],
      ]);
      const steps = await one.run("stepFactsF", {
        // Claude repetă o afirmație, spusă altfel: nu apare de două ori.
        faptele: lines({ ...facts[1], ce: "Podul costase 5 milioane lei" }, ...facts.slice(2)),
        căutarea: search(),
      });
      assert.deepEqual(steps, ["faptele", "căutarea"]);
      assert.match(one.asked[0].prompt, /nu le repeta[\s\S]*- propoziția 3: Podul a costat/);
      assert.deepEqual(listed(one.asked[1].prompt), [facts[2].ce, facts[3].ce]);
      assert.equal(one.state("facts").s, "ok");
      assert.deepEqual(page.failedF(one.doc), []);
      assert.deepEqual(known(one).slice(0, 2), before);
      assert.equal(one.A.facts.items.length, 5);
    });
  it("în proză, pasul e picat și nu rămâne o listă goală", async () => {
    const one = lake(text);
    await one.run("stepFactsF", { faptele: "Filmul are câteva cifre de verificat." });
    assert.equal(one.state("facts").s, "err");
    assert.equal(one.A.facts, undefined);
  });
  it("întreagă, chiar cu vorbe în jur, sau fără nimic de verificat, e reușită", async () => {
    const one = lake(text);
    const answer = `Iată lista:\n\`\`\`\n${lines(...facts)}\n\`\`\``;
    await one.run("stepFactsF", { faptele: answer, căutarea: search() });
    assert.equal(one.state("facts").s, "ok");
    const none = lake(text);
    await none.run("stepFactsF", { faptele: '{"fel":"nimic"}' });
    assert.equal(none.state("facts").s, "ok");
  });
  it("dacă doar căutarea a rămas neterminată, lista nu se mai cere", async () => {
    for (const answer of [search(1), search(1, { truncated: true }), { text: "Pare în regulă." }]) {
      const one = lake(text);
      await one.run("stepFactsF", { faptele: lines(...facts), căutarea: answer });
      assert.equal(one.state("facts").s, "err");
      const done = one.A.facts.items.filter((x) => x.v).length;
      assert.deepEqual(await one.run("stepFactsF", { căutarea: search() }), ["căutarea"]);
      assert.equal(listed(one.asked[0].prompt).length, 4 - done);
      assert.equal(one.state("facts").s, "ok");
    }
  });
  it("la analizele salvate mai demult, o listă tăiată se poate și ea relua", () => {
    const m = "2 afirmații de verificat (răspunsul s-a oprit la mijloc); 2 căutate pe internet";
    const analysis = { facts: { items: [facts[0]] }, state: { facts: { s: "ok", m } } };
    assert.deepEqual(page.failedF({ raw: text, analysis }), ["facts"]);
  });
});

const edits = [
  { op: "schimba", de_la: 2, pana_la: 2, text: "Bărcile stau pe nămol.", de_ce: "mai scurt" },
  { op: "schimba", de_la: 6, pana_la: 6, text: "Nu se rupsese un baraj.", de_ce: "mai scurt" },
  { op: "adauga", dupa: 12, text: "Dar cine a văzut ultimul apa?", de_ce: "o întrebare" },
  { op: "schimba", de_la: 19, pana_la: 19, text: "Pontonul s-a lăsat.", de_ce: "mai scurt" },
];
const count = (prompt) => (prompt.match(/^\d+\. \[/gm) || []).length;
const same = (prompt) =>
  lines(...Array.from({ length: count(prompt) }, (_, i) => ({ i: i + 1, v: "la fel" })));
const shown = (one) => one.A.rewrite.edits.map((e) => `${e.op} ${e.a}${e.k ? "" : "?"}`);

describe("a doua verificare care nu vine întreagă", () => {
  const cases = [
    ["tăiată", cutText('{"i":1,"v":"la fel"}\n{"i":2,"v":"alt'), 3, /s-a oprit la mijloc/],
    ["doar la două", lines({ i: 1, v: "la fel" }, { i: 3, v: "la fel" }), 2, /doar la 2 din 4/],
    ["în proză", "Totul e în regulă.", 4, /nu s-a putut citi/],
    ["ruptă", () => broken('{"i":1,"v":"la fel"}'), 3, /s-a întrerupt/],
  ];
  for (const [name, answer, left, why] of cases)
    it(`${name}: pasul se poate relua, fără să ceară textul din nou`, async () => {
      const one = lake();
      await one.run("stepRewriteF", { textul: lines(...edits), verificarea: answer });
      assert.equal(one.state("rewrite").s, "err");
      assert.match(one.A.rewrite.unckWhy, why);
      assert.equal(shown(one).filter((x) => x.endsWith("?")).length, left);
      assert.deepEqual(page.failedF(one.doc), ["rewrite"]);
      const plain = page.filmPlain(one.doc);
      assert.match(page.copyWarn(one.doc, plain), /n-au fost verificate de al doilea Claude/);
      const steps = await one.run("stepRewriteF", { verificarea: same }, []);
      assert.deepEqual(steps, ["verificarea"]);
      assert.equal(count(one.asked[0].prompt), left);
      assert.equal(one.state("rewrite").s, "ok");
      assert.equal(page.filmPlain(one.doc), plain);
      assert.equal(page.copyWarn(one.doc, plain), "");
    });
  it("întreagă, e reușită, chiar dacă răspunsul e însemnat ca tăiat", async () => {
    const one = lake();
    const answer = (prompt) => cutText(same(prompt));
    await one.run("stepRewriteF", { textul: lines(...edits), verificarea: answer });
    assert.equal(one.state("rewrite").s, "ok");
  });
  it("dacă vin două păreri despre aceeași schimbare, contează cea mai aspră", async () => {
    const one = lake();
    const answer = (prompt) => `${same(prompt)}\n${lines({ i: 1, v: "altfel", de_ce: "alt loc" })}`;
    await one.run("stepRewriteF", { textul: lines(...edits), verificarea: answer });
    assert.deepEqual(shown(one), ["schimba 6", "adauga 12", "schimba 19"]);
    assert.equal(one.A.rewrite.refused.length, 1);
  });
  // „Am vorbit cu ai lui.”, tăiat „la nesigur”: propoziția lipsea din text, deci omul nu mai avea ce verifica.
  it("la o tăietură de care nu e sigur, propoziția rămâne; o schimbare nesigură rămâne însemnată", async () => {
    const one = lake();
    const cut = { op: "taie", de_la: 24, pana_la: 24, de_ce: "se înțelege" };
    const answer = lines(
      { i: 1, v: "nesigur", de_ce: "alt cuvânt" },
      { i: 2, v: "nesigur", de_ce: "pleacă pasul făcut" },
    );
    const was = page.filmPlain(one.doc);
    await one.run("stepRewriteF", { textul: lines(edits[0], cut), verificarea: answer });
    assert.deepEqual(
      one.A.rewrite.edits.map((e) => [e.op, e.q]),
      [["schimba", "alt cuvânt"]],
    );
    assert.match(one.A.rewrite.refused[0].r, /de care e nevoie: pleacă pasul făcut/);
    assert.equal(
      page.filmPlain(one.doc).length,
      was.length - "Bărcile stăteau pe nămol.".length + edits[0].text.length,
    );
  });
  it("la analizele salvate mai demult, schimbările neverificate se pot verifica", () => {
    const rewrite = { edits: [{ op: "taie", a: 2, b: 2 }], failed: [] };
    const doc = { raw: story, analysis: { rewrite, state: { rewrite: { s: "ok", m: "x" } } } };
    assert.deepEqual(page.failedF(doc), ["rewrite"]);
  });
});

describe("textul nou, când o bucată se oprește la mijloc", () => {
  it("schimbările acceptate rămân și la reluare; Claude află de ele", async () => {
    const one = lake();
    const half = cutText(`${lines(edits[0], edits[1])}\n{"op":"adauga","dup`);
    await one.run("stepRewriteF", { textul: half, verificarea: same });
    assert.equal(one.state("rewrite").s, "err");
    assert.doesNotMatch(one.state("rewrite").m, /textul nou n-a venit/);
    assert.deepEqual(shown(one), ["schimba 2", "schimba 6"]);
    const again = lines({ ...edits[0], text: "Bărcile stăteau în noroi." }, edits[2], edits[3]);
    await one.run("stepRewriteF", { textul: again, verificarea: same }, one.A.rewrite.failed);
    assert.match(
      one.asked[0].prompt,
      /DEJA ACCEPTATE[\s\S]*- 2, schimbat: „Bărcile stau pe nămol\.”/,
    );
    // Doar cele două noi trec pe la al doilea Claude.
    assert.equal(count(one.asked[1].prompt), 2);
    assert.deepEqual(shown(one), ["schimba 2", "schimba 6", "adauga 12", "schimba 19"]);
    assert.match(page.filmPlain(one.doc), /Bărcile stau pe nămol\./);
    assert.equal(one.state("rewrite").s, "ok");
  });
  it("la o reanaliză, ce a rămas din analiza dinainte e înlocuit când bucata vine", async () => {
    const one = lake();
    await one.run("stepRewriteF", { textul: lines(edits[0], edits[1]), verificarea: same });
    Object.assign(one.A, { rerunOf: one.A.atISO, atISO: new Date(Date.now() + 5).toISOString() });
    one.A.state = {};
    await new Promise((done) => setTimeout(done, 20));
    assert.equal(page.gotF(one.A, "rewrite"), false);
    await one.run("stepRewriteF", { textul: cutText(lines(edits[3])), verificarea: same });
    assert.match(one.state("rewrite").m, /acolo a rămas textul dinainte/);
    assert.deepEqual(shown(one), ["schimba 2", "schimba 6"]);
    const steps = { textul: lines(edits[2], edits[3]), verificarea: same };
    await one.run("stepRewriteF", steps, one.A.rewrite.failed);
    assert.deepEqual(shown(one), ["adauga 12", "schimba 19"]);
  });
  it("o hartă venită mai târziu completează textul și scoate doar tăietura care strică filmul", async () => {
    const one = lake();
    const cut = { op: "taie", de_la: 45, pana_la: 46, de_ce: "x" };
    await one.run("stepRewriteF", { textul: lines(edits[0], cut), verificarea: same });
    const parts = { ch: [], fire: [], cuts: [], guess: [] };
    one.A.map = { at: new Date().toISOString(), q: { p: 9 }, a: { p: 45 }, miza: {}, ...parts };
    await one.run("stepRewriteF", { textul: lines(edits[3]), verificarea: same }, null, true);
    assert.deepEqual(shown(one), ["schimba 2", "schimba 19"]);
    assert.match(one.A.rewrite.refused[0].r, /întrebarea mare, răspunsul/);
  });
});

describe("ceilalți pași, când răspunsul se oprește la mijloc", () => {
  const chapter = (c) => ({
    c,
    nume: `Capitolul ${c}`,
    om: "Toma",
    concret: "un caiet",
    fel: "urmare",
  });
  const map = {
    intrebare: { text: "Unde s-a dus lacul?", p: 9 },
    raspuns: { text: "Sub sat.", p: 45 },
    miza: { text: "apa din fântână", p: 12 },
    capitole: [1, 2, 3, 4, 5, 6].map((c) => ({ ...chapter(c), ramane: "cine a văzut apa" })),
    fire: [{ ce: "caietul", p: 23, platit: 55 }],
    ghiceste: [],
    taie: [],
  };
  const upTo = (value, mark) => {
    const json = JSON.stringify(value);
    return () => cutJson(json.slice(0, json.indexOf(mark)));
  };
  const rules = (one) => one.A.rules.filter((rule) => rule.by === "map").map((rule) => rule.id);

  it("harta: despre ce n-a venit nu spune nici da, nici nu, și nu ia locul uneia mai întregi", async () => {
    const one = lake();
    await one.run("stepMapF", { harta: upTo(map, '"c":5') });
    assert.equal(one.state("map").s, "err");
    assert.deepEqual(one.A.map.miss, ["capitole", "fire", "varfuri", "ghiceste", "taie"]);
    assert.deepEqual(rules(one), ["y12", "y13", "y17"]);
    await one.run("stepMapF", { harta: upTo(map, '"c":3') });
    assert.match(one.state("map").m, /a rămas cea dinainte/);
    assert.equal(one.A.map.ch.filter(Boolean).length, 4);
    await one.run("stepMapF", { harta: map });
    assert.equal(one.state("map").s, "ok");
    assert.equal(one.A.map.miss, undefined);
    assert.equal(rules(one).length, 8);
  });
  it("harta unui film fără titluri: capitolul neînceput nu e lipit de cel dinainte", async () => {
    const one = lake(story.replace(/^\p{Lu}[\p{Lu}\d ?-]+$/gmu, ""));
    const n = page.fx(one.doc).n;
    const span = (c, de_la, pana_la) => ({ ...chapter(c), de_la, pana_la });
    const auto = { ...map, capitole: [span(1, 1, 15), span(2, 16, 30), span(3, 31, n)] };
    await one.run("stepMapF", { harta: upTo(auto, '"nume":"Capitolul 3"') });
    assert.deepEqual(
      one.A.map.parts.map((part) => [part.name, part.from, part.to]),
      [
        ["Capitolul 1", 1, 15],
        ["Capitolul 2", 16, 30],
        ["Restul filmului", 31, n],
      ],
    );
  });
  it("regulile citite: se cer doar cele fără răspuns", async () => {
    const all = ["y20", "y21", "y22", "y23", "y24", "y25", "y26", "y27"];
    const say = (ids) => Object.fromEntries(ids.map((id) => [id, { r: "DA", p: 1, de_ce: "m" }]));
    const one = lake();
    await one.run("stepJudgeF", { regulile: say(all.slice(0, 6)) });
    assert.match(one.state("judge").m, /au venit 6 din 8/);
    await one.run("stepJudgeF", { regulile: say(all) });
    assert.deepEqual(one.asked[0].prompt.match(/^y\d+(?=\. )/gm), ["y26", "y27"]);
    assert.equal(one.state("judge").s, "ok");
  });
  it("sfaturile: lista tăiată se păstrează, dar nu trece drept întreagă", async () => {
    const list = (n) => ({
      advice: Array.from({ length: n }, (_, i) => ({ what: `Sfatul ${i}` })),
    });
    const one = lake();
    await one.run("stepAdviceF", { sfaturile: upTo(list(5), '{"what":"Sfatul 4"') });
    assert.equal(one.state("advice").s, "err");
    assert.equal(one.A.advice.length, 4);
    await one.run("stepAdviceF", { sfaturile: upTo(list(5), '{"what":"Sfatul 2"') });
    assert.equal(one.A.advice.length, 4);
    await one.run("stepAdviceF", { sfaturile: list(3) });
    assert.equal(one.state("advice").s, "ok");
    assert.deepEqual([one.A.advice.length, one.A.adviceCut], [3, undefined]);
  });
  it("titlurile și copertele: la fel", async () => {
    const pack = {
      titluri: [1, 2, 3].map((i) => ({ t: `Titlul ${i}` })),
      coperti: [1, 2, 3].map((i) => ({ cu: i, imagine: `un lac ${i}` })),
      titlul_tau: { ok: true, de_ce: "e exact" },
      descriere: "Un lac a plecat.",
    };
    const one = lake();
    await one.run("stepPackF", { titlurile: upTo(pack, '{"cu":3') });
    assert.match(one.state("pack").m, /3 titluri și 2 coperte; lipsește restul/);
    assert.equal(one.state("pack").s, "err");
    await one.run("stepPackF", { titlurile: upTo(pack, '{"t":"Titlul 3"') });
    assert.equal(one.A.pack.titles.length, 3);
    await one.run("stepPackF", { titlurile: pack });
    assert.equal(one.state("pack").s, "ok");
  });
  it("spectatorii: sunt întrebați din nou doar cei fără răspuns", async () => {
    const people = (prompt) => [...prompt.matchAll(/^(p\d+):/gm)].map((m) => m[1]);
    const say = (ids) => ({ p: ids.map((id) => ({ id, click: false, leave: null, why: "x" })) });
    const one = lake();
    await one.run("stepPanelF", {
      spectatorii: (prompt) =>
        prompt.includes("p41:") ? upTo(say(people(prompt)), '{"id":"p58"')() : say(people(prompt)),
    });
    assert.equal(one.state("panel").s, "err");
    assert.deepEqual(one.A.panel.missing, [2]);
    const answer = { spectatorii: (prompt) => say(people(prompt)) };
    await one.run("stepPanelF", answer, one.A.panel.missing);
    assert.deepEqual(people(one.asked[0].prompt), ["p58", "p59", "p60"]);
    assert.equal(one.A.panel.personas.length, 100);
    assert.equal(one.state("panel").s, "ok");
  });
});

describe("numele sub care se salvează un film", () => {
  it("rămâne cel de până acum la un titlu obișnuit", () => {
    assert.equal(
      page.filmSlug("De ce a dispărut lacul?", "2026-01-15"),
      "film-de-ce-a-disparut-lacul-20260115",
    );
    assert.equal(page.filmSlug("…", "2026-01-15"), "film-fara-titlu-20260115");
  });
  it("două părți cu titlu lung din aceeași zi nu se scriu una peste alta", () => {
    const long = "Povestea satului care și-a pierdut lacul într-o singură noapte de toamnă, demult";
    const names = [1, 2].map((part) => page.filmSlug(`${long}, partea ${part}`, "2026-01-15"));
    assert.notEqual(names[0], names[1]);
    assert.equal(names[0], page.filmSlug(`${long}, partea 1`, "2026-01-15"));
    assert.ok(names.every((name) => name.length <= 94));
  });
});
