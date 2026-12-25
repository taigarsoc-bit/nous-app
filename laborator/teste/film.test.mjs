import assert from "node:assert/strict";
import fs from "node:fs";
import { describe, it } from "node:test";
import {
  editGuard,
  filmClock,
  filmPlain,
  filmRules,
  numVals,
  parseDur,
  parseFilm,
  readEdits,
  spliceFilm,
  titleCheck,
  vocabOf,
} from "./incarca.mjs";

// O poveste inventată, scrisă doar pentru teste.
const film = fs.readFileSync(new URL("./film-de-proba.txt", import.meta.url), "utf8");
const lines = film.split("\n").map((line) => line.trim());
const isHead = (line) => line && line === line.toUpperCase() && /\p{L}/u.test(line);
const lower = (line) => line[0] + line.slice(1).toLowerCase();
const chapters = [
  "Deschiderea",
  "CINE A VĂZUT ULTIMUL APA?",
  "DE CE NU I-A CREZUT NIMENI?",
  "CE ERA ÎN GAURĂ?",
  "CE SCRIA ÎN CAIET?",
  "UNDE E APA ACUM?",
];
const filler = (n) =>
  Array.from(
    { length: n },
    (_, i) => `Omul merge pe drumul ${"abcdefghij"[i % 10]} până seara.`,
  ).join(" ");

describe("capitolele unui film", () => {
  it("le găsește și știe că primul rând e titlul filmului", () => {
    const parsed = parseFilm(film, { title: "Lacul care a plecat într-o noapte" });
    assert.equal(parsed.title, "LACUL CARE A PLECAT");
    assert.deepEqual(
      parsed.parts.map((part) => part.name),
      chapters,
    );
    assert.equal(parsed.parts.at(-1).to, parsed.n);
  });
  it("dacă nu știe titlul filmului, primul rând rămâne numele primului capitol", () => {
    const parsed = parseFilm(film, { title: "Un sat fără apă" });
    assert.equal(parsed.title, null);
    assert.equal(parsed.maybe, true);
    assert.deepEqual(
      parsed.parts.map((part) => part.name),
      ["LACUL CARE A PLECAT", ...chapters.slice(1)],
    );
  });
  it("merge și fără rânduri goale, cu #, cu numere sau cu timpul în față", () => {
    const count = (text) => parseFilm(text).parts.length;
    let k = 0;
    assert.equal(count(lines.filter(Boolean).join("\n")), 6);
    assert.equal(
      count(
        lines
          .map((line, i) => (isHead(line) ? `${i ? "##" : "#"} ${lower(line)}` : line))
          .join("\n"),
      ),
      6,
    );
    assert.equal(
      count(
        lines
          .map((line, i) => (isHead(line) && i ? `${++k}. ${lower(line).replace("?", "")}` : line))
          .join("\n"),
      ),
      6,
    );
    k = 0;
    assert.equal(
      count(
        lines
          .map((line, i) => (isHead(line) && i ? `[0${++k}:15] ${lower(line)}` : line))
          .join("\n"),
      ),
      6,
    );
  });
  it("recunoaște și întrebările, „Pasul 1” sau titlurile cu două puncte, singure pe rând", () => {
    const heads = chapters.slice(1).map(lower);
    const styles = [
      heads,
      heads.map((head, i) => `Pasul ${i + 1}: ${head.replace("?", "")}`),
      heads.map((head) => `${head.replace("?", "")}:`),
      heads.map((head) => `**${head}**`),
      heads.map((head, i) => `[CAPITOLUL ${i + 1} – ${head.toUpperCase()}]`),
    ];
    for (const style of styles) {
      let k = 0;
      const text = lines.map((line, i) => (isHead(line) && i ? style[k++] : line)).join("\n");
      const parsed = parseFilm(text);
      assert.equal(parsed.parts.length, 6, style[0]);
      assert.equal(parseFilm(spliceFilm(parsed, [])).parts.length, 6, style[0]);
    }
  });
  it("nu ia o întrebare retorică drept titlu de capitol", () => {
    const text = `${filler(20)}\n\nOare de ce s-a întâmplat asta?\n\n${filler(20)}`;
    assert.equal(parseFilm(text).heads, 0);
  });
  it("spune când o paranteză pătrată a rămas deschisă și nu pierde restul", () => {
    const parsed = parseFilm(`[CADRU: malul gol\nApa a plecat.\n\n${filler(30)}`);
    assert.equal(parsed.open.length, 1);
    assert.equal(parsed.sents[0], "Apa a plecat.");
    assert.equal(parsed.n, 31);
  });
  it("fără titluri de capitole, împarte singur și spune asta", () => {
    const text = lines.filter((line) => !isHead(line)).join("\n");
    assert.equal(parseFilm(text).auto, true);
    assert.equal(filmRules(`${text}\n\n${filler(60)}`).y3.ok, false);
  });
  it("păstrează numele celor care vorbesc într-un interviu", () => {
    const parsed = parseFilm(
      "Mihai: Bună. De când ții albine?\n\nIon: De treizeci de ani.\n\nMihai: Și iarna?\n\nIon: Iarna e greu.",
    );
    assert.equal(parsed.dialog, true);
    assert.deepEqual(parsed.who, ["Mihai", null, "Ion", "Mihai", "Ion"]);
  });
  it("„Baterie: ține o zi” e o etichetă, nu un om care vorbește", () => {
    const phone = "Baterie: ține cam o zi.\n\nCameră: face poze bune.";
    assert.equal(parseFilm(`${phone}\n\n${phone}`).dialog, false);
  });
  it("socotește minutele și le întinde pe durata adevărată", () => {
    const parsed = parseFilm(film);
    const clock = filmClock(parsed);
    assert.ok(clock.total > 150 && clock.total < 260, String(clock.total));
    assert.equal(filmClock(parsed, 600).total, 600);
    assert.equal(parseDur("22:15"), 1335);
    assert.equal(parseDur("1:02:10"), 3730);
    assert.ok(Number.isNaN(parseDur("abc")));
  });
});

describe("regulile numărate din textul unui film", () => {
  it("trec pe povestea de probă", () => {
    const failed = Object.values(
      filmRules(film, { title: "Lacul care a plecat într-o noapte", keyword: "lac" }),
    ).filter((rule) => !rule.ok);
    assert.deepEqual(
      failed.map((rule) => rule.id),
      [],
    );
  });
  it("prind o legătură repetată", () => {
    assert.equal(
      filmRules(`${filler(20)} ${"Numai că n-a mers. ".repeat(6)} ${filler(20)}`).y5.ok,
      false,
    );
  });
  it("prind suspansul gol, dar nu orice „nu e tot”", () => {
    assert.equal(
      filmRules(
        `${filler(20)} Și asta nu e tot. ${filler(5)} O să te șocheze ce urmează. ${filler(20)}`,
      ).y6.ok,
      false,
    );
    assert.equal(
      filmRules(
        `${filler(20)} Nu e totul pierdut. ${filler(5)} Nu e toată apa acolo. ${filler(20)}`,
      ).y6.ok,
      true,
    );
  });
  it("nu ia „abonați” (oamenii) drept o cerere", () => {
    assert.equal(filmRules(`Ziarul avea 3.000 de abonați. ${filler(60)}`).y9.ok, true);
    assert.equal(filmRules(`Lacul a dispărut. Abonează-te la canal! ${filler(60)}`).y9.ok, false);
  });
  it("prind și salutul care începe cu „bine”, dar nu o propoziție care doar începe așa", () => {
    for (const hello of ["Bună și bine v-am găsit pe canal.", "Bine v-am regăsit!"])
      assert.equal(filmRules(`${hello} ${filler(30)}`).y1.ok, false, hello);
    for (const tale of [
      "Bună era pâinea aceea.",
      "Bine că a venit barca.",
      "Bună și bine crescută, Ana n-a furat nimic până marți.",
    ])
      assert.equal(filmRules(`${tale} ${filler(30)}`).y1.ok, true, tale);
  });
  it("prind semnul de final doar când nu e la final", () => {
    assert.equal(filmRules(`${filler(15)} Și cam asta a fost. ${filler(30)}`).y8.ok, false);
    assert.equal(filmRules(`${filler(45)} Și cam asta a fost.`).y8.ok, true);
  });
  it("verifică titlul după ghidul YouTube", () => {
    assert.equal(titleCheck("De ce a dispărut lacul").ok, true);
    assert.equal(titleCheck("LACUL CARE A DISPĂRUT ÎNTR-O NOAPTE!!!").ok, false);
    assert.equal(titleCheck("a".repeat(101)).ok, false);
  });
});

describe("textul îmbunătățit", () => {
  const parsed = parseFilm(film);
  const all = { from: 1, to: parsed.n };
  const guard = editGuard(parsed, null, vocabOf(["nimeni", "peste", "atunci"]));
  const read = (...edits) =>
    readEdits(edits.map((edit) => JSON.stringify(edit)).join("\n"), parsed, all, guard);
  const notes = [
    "LACUL CARE A PLECAT",
    "[CADRU: lacul gol, dimineața]\nSeara, pescarii au legat bărcile. (pauză lungă) Dimineața, bărcile stăteau pe nămol.",
    "… Nimic. Niciun zgomot.",
    "VIZUAL: hartă cu gaura\nAu adus o sondă (una veche) și câteva corzi.\n1. Apă.\n2. Pietre.",
    "Gaura avea [de verificat: câți] metri.",
  ].join("\n\n");

  it("fără schimbări, rămâne textul autorului, literă cu literă", () => {
    for (const text of [film, notes]) assert.equal(spliceFilm(parseFilm(text), []), text.trim());
  });
  it("schimbă, taie și adaugă doar unde i se spune; notele de imagine rămân", () => {
    const text = parseFilm(notes);
    const p = (start) => text.sents.findIndex((sentence) => sentence.startsWith(start)) + 1;
    const result = spliceFilm(text, [
      { op: "adauga", a: 0, t: "Un lac dispare." },
      { op: "schimba", a: p("Dimineața"), b: p("Dimineața"), t: "Dimineața, apa nu mai era." },
      { op: "taie", a: p("Niciun"), b: p("Niciun") },
      { op: "taie", a: p("Apă"), b: p("Apă") },
    ]);
    assert.equal(
      result,
      notes
        .replace("Seara,", "Un lac dispare. Seara,")
        .replace("Dimineața, bărcile stăteau pe nămol.", "Dimineața, apa nu mai era.")
        .replace(" Niciun zgomot.", "")
        .replace("1. Apă.\n", "\n"),
    );
  });
  it("tăierile nu mută vorbele de la un om la altul", () => {
    const text = parseFilm(
      "Mihai: Cum a fost anul?\n\nIon (râde): Greu. Seceta a venit devreme.\n\nMihai: Și iarna?\n\nIon: Iarna a fost blândă.",
    );
    assert.match(spliceFilm(text, [{ op: "taie", a: 2, b: 2 }]), /Ion \(râde\): Seceta/);
    assert.equal((spliceFilm(text, [{ op: "taie", a: 2, b: 3 }]).match(/Ion/g) || []).length, 1);
    assert.match(
      editGuard(text, null)({ op: "schimba", a: 3, b: 4, t: "Și iarna?" }),
      /doi oameni/,
    );
  });
  it("textul nou, analizat din nou, are aceleași capitole și propoziții", () => {
    const doc = { raw: film, title: "Lacul care a plecat", analysis: { rewrite: { edits: [] } } };
    const again = parseFilm(filmPlain(doc), { title: doc.title });
    assert.equal(again.n, parsed.n);
    assert.deepEqual(
      again.parts.map((part) => part.name),
      chapters,
    );
  });
  it("citește numerele la fel, cu cifre sau cu litere", () => {
    assert.deepEqual(numVals("douăzeci și trei de bărci și 23 de bărci"), [23, 23]);
    assert.deepEqual(numVals("1.200 de lei, 1200 de lei, o mie două sute"), [1200, 1200, 1200]);
  });
  it("respinge cifrele, numele și citatele inventate sau stricate", () => {
    const quote = parsed.sents.findIndex((sentence) => sentence.includes("tunet,")) + 1;
    const edit = (text, p = 2) => ({ op: "schimba", de_la: p, pana_la: p, text });
    const bad = [
      edit("În 1987, un sat s-a trezit fără lac."),
      edit("Au murit două sute patruzeci de oameni."),
      edit("Atunci vine Gheorghiescu cu barca."),
      edit("Gheorghiescu vine cu barca."),
      edit("Au venit și cei de la KGB."),
      edit("Primarul a zis: „Nu mai vedem lacul niciodată.”"),
      edit("Al treilea vorbea despre un zgomot.", quote),
      { op: "adauga", text: "Fără loc." },
    ];
    for (const one of bad) {
      const { got, no } = read(one);
      assert.deepEqual([got.length, no.length], [0, 1], JSON.stringify(one));
    }
  });
  it("nu lasă un fapt să fie întors pe dos", () => {
    const text = parseFilm(
      "Povestea lui Toma. În martie 1987, Toma avea 40 de euro. Nu a vrut să plece. Se povestește că a dormit în barcă. Ana i-a dat 5 din 8 mere. … Atât. Documentele nu spun mai mult. Așa a rămas până în 1988.",
    );
    const check = editGuard(text, null, vocabOf(["atunci", "poate"]));
    const change = (a, t, b = a) => check({ op: "schimba", a, b, t });
    assert.match(change(2, "În martie 1988, Toma avea 40 de euro."), /altă cifră în loc/);
    assert.match(change(2, "În martie 1987, Toma avea 40 de lei."), /unitatea/);
    assert.match(change(2, "În martie 1987, Ana avea 40 de euro."), /alt nume în loc/);
    assert.match(change(3, "A vrut să plece."), /scotea un „nu”/);
    assert.match(change(4, "A dormit în barcă."), /sursa sau un „poate”/);
    assert.match(change(5, "Ana i-a dat 8 din 8 mere."), /altă cifră în loc/);
    assert.match(change(5, "Ana i-a dat 5 din 8 mere și atât.", 6), /pauză/);
    assert.match(check({ op: "taie", a: 7, b: 7 }), /sursa sau rezerva/);
    assert.equal(change(2, "În martie 1987, Toma avea doar 40 de euro."), null);
    assert.equal(change(5, "Ana i-a dat 5 din 8 mere. … Atât.", 6), null);
  });
  it("o corectură cerută de o sursă găsită are voie să aducă cifra din sursă", () => {
    const text = parseFilm("Satul avea 300 de case. Apoi a venit apa.");
    const edit = { op: "schimba", a: 1, b: 1, t: "Satul avea 412 case." };
    assert.match(editGuard(text, null)(edit), /cifră care nu e în script/);
    const source = [{ p: 1, ss: "Recensământul numără 412 case." }];
    assert.equal(editGuard(text, null, null, source)(edit), null);
  });
  it("lasă să treacă schimbările cinstite", () => {
    for (const text of ["Bărcile stau pe nămol.", "Peste noapte, bărcile au ajuns pe nămol."]) {
      assert.equal(read({ op: "schimba", de_la: 2, pana_la: 2, text }).got.length, 1, text);
    }
  });
  it("nu taie și nu rescrie întrebarea mare până nu se mai recunoaște", () => {
    const strict = editGuard(parsed, { q: { p: 4 }, a: {}, miza: {}, fire: [] });
    assert.ok(strict({ op: "taie", a: 3, b: 5 }));
    assert.ok(strict({ op: "schimba", a: 3, b: 5, t: "Era seară." }));
    assert.equal(strict({ op: "schimba", a: 4, b: 4, t: parsed.sents[3] }), null);
  });
  it("sare peste schimbările care se suprapun sau ies din film", () => {
    const { got } = read(
      { op: "taie", de_la: 3, pana_la: 4 },
      { op: "schimba", de_la: 4, pana_la: 5, text: "Altceva." },
      { op: "taie", de_la: parsed.n, pana_la: parsed.n + 9 },
    );
    assert.equal(got.length, 1);
  });
});
