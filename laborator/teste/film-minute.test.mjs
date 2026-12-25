// Filmul pe minute: începutul judecat și după cadre, clipele foarte tari, bucata lungă fără niciuna, răspunsul și finalul.
import assert from "node:assert/strict";
import fs from "node:fs";
import { describe, it } from "node:test";
import { cutJson, film, lines, page } from "./pasi-film.mjs";

const story = fs.readFileSync(new URL("./film-de-proba.txt", import.meta.url), "utf8");
const lake = (extra = {}, raw = story) => film(raw, { title: "Lacul care a plecat", ...extra });
const chapter = (c) => ({ c, nume: `Capitolul ${c}`, om: "Toma", concret: "caiet", fel: "urmare" });
const map = {
  intrebare: { text: "Unde s-a dus lacul?", p: 9 },
  raspuns: { text: "Sub sat.", p: 45 },
  miza: { text: "apa din fântână", p: 12 },
  capitole: [1, 2, 3, 4, 5, 6].map(chapter),
  fire: [],
  ghiceste: [],
  taie: [],
};
const yes = Object.fromEntries(
  ["y20", "y21", "y22", "y23", "y24", "y25", "y26", "y27"].map((id) => [
    id,
    { r: "DA", p: 1, de_ce: "m" },
  ]),
);
const rule = (one, id) => one.A.rules.find((r) => r.id === id);
/** Un film de durata cerută, cu propoziții care nu spun nimic anume. */
const long = (n) => Array.from({ length: n }, (_, i) => `Omul merge pe drum în ziua ${i + 1}.`);

const filler = (n) =>
  Array.from({ length: n }, () => "Omul merge pe drumul lung până seara.").join(" ");

describe("clipele foarte tari", () => {
  it("rămân cele cu un loc adevărat în film, în ordine, câte una pe propoziție", async () => {
    const one = lake();
    const varfuri = [
      { p: 36, ce: "plugul cade într-o gaură cât o casă" },
      { p: 9999, ce: "o scenă care nu e în film" },
      { p: 20, ce: "sub ponton e numai nămol" },
      { p: 36, ce: "aceeași, încă o dată" },
      { p: 5, ce: "" },
    ];
    await one.run("stepMapF", { harta: { ...map, varfuri } });
    assert.deepEqual(
      one.A.map.peaks.map((x) => x.p),
      [20, 36],
    );
    assert.match(one.asked[0].prompt, /„varfuri” = cel mult 6 clipe FOARTE tari/);
  });
  it("o bucată de tăiat care conține una nu se mai propune", async () => {
    const one = lake();
    const taie = [{ de_la: 18, pana_la: 21, de_ce: "se lungește" }];
    await one.run("stepMapF", { harta: { ...map, taie } });
    assert.equal(one.A.map.cuts.length, 1);
    const two = lake();
    await two.run("stepMapF", { harta: { ...map, taie, varfuri: [{ p: 20, ce: "nămol" }] } });
    assert.equal(two.A.map.cuts.length, 0);
  });
  it("fără listă nu se spune nimic; lista goală înseamnă „niciuna”; un răspuns tăiat o trece la lipsuri", async () => {
    const one = lake();
    await one.run("stepMapF", { harta: map });
    assert.equal(one.A.map.peaks, undefined);
    assert.equal(one.state("map").s, "ok");
    await one.run("stepMapF", { harta: { ...map, varfuri: [] } });
    assert.deepEqual(one.A.map.peaks, []);
    const two = lake(),
      json = JSON.stringify(map);
    await two.run("stepMapF", { harta: () => cutJson(json.slice(0, json.indexOf('"ghiceste"'))) });
    assert.ok(two.A.map.miss.includes("varfuri"));
    assert.equal(two.A.map.peaks, undefined);
  });
  it("cea mai lungă bucată fără una se socotește doar la filmele de peste cinci minute", () => {
    const F = page.fx({ title: "x", raw: long(240).join(" ") }),
      M = (p, a) => ({ peaks: p.map((x) => ({ p: x, t: "x" })), a: { p: a } });
    assert.ok(F.clock.total > 600);
    const flat = page.flatOf(M([20, 40], 230), F);
    assert.equal(flat.long, true);
    assert.equal(Math.round(flat.a), Math.round(F.clock.at(40)));
    assert.equal(Math.round(flat.b), Math.round(F.clock.at(230)));
    assert.equal(page.flatOf(M([40, 90, 140, 190], 230), F).long, false);
    for (const old of [{ a: { p: 230 } }, { peaks: [], a: {} }, null])
      assert.equal(page.flatOf(old, F), null);
    const short = page.fx({ title: "x", raw: long(40).join(" ") });
    assert.equal(page.flatOf(M([20], 30), short), null);
  });
  it("sfaturile află de ele, iar o hartă veche, fără ele, merge la fel", async () => {
    const one = lake();
    await one.run("stepMapF", { harta: { ...map, varfuri: [{ p: 20, ce: "numai nămol" }] } });
    await one.run("stepAdviceF", { sfaturile: { advice: [{ what: "x" }] } });
    assert.match(one.asked[0].prompt, /- clipe foarte tari: numai nămol \(20, \d+:\d\d\)/);
    delete one.A.map.peaks;
    await one.run("stepAdviceF", { sfaturile: { advice: [{ what: "x" }] } });
    assert.doesNotMatch(one.asked[0].prompt, /- (?:clipe|nicio clipă|cea mai lungă)|undefined/);
  });
});

describe("răspunsul întreg", () => {
  const at = async (share) => {
    const n = page.fx({ title: "x", raw: story }).n,
      one = lake();
    await one.run("stepMapF", {
      harta: { ...map, raspuns: { text: "Sub sat.", p: Math.round(n * share) } },
    });
    return rule(one, "y13");
  };
  it("la 55% din film e în regulă, la 40% e prea devreme, iar regula spune unde a căzut", async () => {
    assert.equal((await at(0.56)).ok, true);
    const early = await at(0.4);
    assert.equal(early.ok, false);
    assert.match(early.detail, /la (?:3|4)\d% din film/);
  });
  it("verdictul se potrivește cu procentul scris: ce se citește „50%” nu pică", async () => {
    const F = page.fx({ title: "x", raw: story });
    for (let p = 1; p <= F.n; p++) {
      const one = lake();
      await one.run("stepMapF", { harta: { ...map, raspuns: { text: "Sub sat.", p } } });
      const r = rule(one, "y13");
      assert.equal(r.ok, +r.detail.match(/la (\d+)% din film/)[1] >= 50, r.detail);
    }
  });
});

describe("începutul, judecat și după cadre", () => {
  const pack = { note: "Ai 2 imagini din film.", blobs: ["a", "b"], frames: 2 };
  it("harta vine întâi, iar descrierea cadrelor ajunge la regula despre primele 30 de secunde", async () => {
    const one = lake({ pack });
    const steps = await one.run("readFilm", {
      harta: { ...map, vazut: "Un om taie un pepene la masă." },
      regulile: yes,
    });
    assert.deepEqual(steps, ["harta", "regulile"]);
    assert.match(one.asked[1].prompt, /CE SE VEDE \(din cadre\): Un om taie un pepene/);
    assert.match(one.asked[1].prompt, /y20\. .*imaginea arată limpede alt subiect decât titlul/);
    assert.equal(rule(one, "y20").ok, true);
  });
  it("fără cadre, întrebarea e doar despre vorbe și cele două pleacă deodată", async () => {
    const one = lake();
    await one.run("readFilm", { harta: map, regulile: yes });
    assert.doesNotMatch(one.asked[1].prompt, /CE SE VEDE/);
  });
  it("dacă harta pică, regulile citite se fac oricum", async () => {
    const one = lake({ pack });
    await one.run("readFilm", { regulile: yes });
    assert.equal(one.state("map").s, "err");
    assert.equal(one.state("judge").s, "ok");
  });
});

describe("finalul", () => {
  it("nota ecranului de final ajunge la Claude, oricâte note are scriptul", async () => {
    const notes = Array.from({ length: 30 }, (_, i) => `[Imagine: cadrul ${i + 1}]\n${long(2)[1]}`);
    const one = lake({}, `${notes.join("\n")}\nVântul bate.\n[Ecran final: filmul despre pod]`);
    await one.run("stepJudgeF", { regulile: yes });
    const list = one.asked[0].prompt.match(/^NOTELE DE IMAGINE.*$/m)[0];
    assert.match(list, /filmul despre pod/);
    assert.match(list, /cadrul 1 /);
    assert.equal(list.split(" | ").length, 15);
  });
  it("întrebarea nu pedepsește un ecou și cere doar să nu fie luat totul de la capăt", async () => {
    const one = lake();
    await one.run("stepJudgeF", { regulile: yes });
    const ask = one.asked[0].prompt.match(/^y27\. .*$/m)[0];
    for (const part of [/se întoarce un obiect/, /nota ecranului de final/, /ia din nou la rând/])
      assert.match(ask, part);
  });
});

describe("la titlu și copertă, ce e la zi la YouTube", () => {
  const item = (id, o) => ({ id, titlu: id, ce: "x", fa: `fă ${id}`, sigur: "regula", ...o });
  const pack = { titluri: [{ t: "Titlul" }], coperti: [], descriere: "x" };
  it("intră doar ce ține de scris, la filme și pe YouTube; fără listă, cererea rămâne întreagă", async () => {
    const one = lake();
    page.laziPune([
      item("de-scris", { tema: ["youtube"], unde: ["film"], cand: "cand-scrii" }),
      item("la-urcare", { tema: ["youtube"], unde: ["film"], cand: "la-publicare" }),
      item("de-tiktok", { tema: ["tiktok"], unde: ["film"], cand: "cand-scrii" }),
      item("de-clip", { tema: ["youtube"], unde: ["clip"], cand: "cand-scrii" }),
    ]);
    await one.run("stepPackF", { titlurile: pack });
    const text = one.asked[0].prompt;
    assert.match(text, /LA ZI[^\n]*\n- de-scris\. fă de-scris\nLINIILE ROȘII/);
    assert.doesNotMatch(text, /la-urcare|de-tiktok|de-clip/);
    page.laziPune([]);
    await one.run("stepPackF", { titlurile: pack });
    assert.doesNotMatch(one.asked[0].prompt, /LA ZI|undefined/);
  });
});

describe("bucata care se lungește", () => {
  it("dacă are o cifră spusă o singură dată, Claude află dinainte ce rămâne și taie în jur", async () => {
    const say = async (raw, a, b) => {
      const one = lake({}, raw);
      await one.run("stepMapF", {
        harta: { ...map, taie: [{ de_la: a, pana_la: b, de_ce: "se lungește" }] },
      });
      await one.run("stepRewriteF", { textul: '{"op":"nimic"}' });
      return one.asked[0].prompt.match(/^- propozițiile \d+–\d+ se pot tăia.*$/m)[0];
    };
    const with14 = `${filler(16)} Fereastra avea 14 geamuri. ${filler(60)}`;
    assert.match(
      await say(with14, 14, 19),
      /Propoziția 17 rămâne: are o cifră care nu se mai aude/,
    );
    /* cifra se aude și în altă parte sau nu e nicio cifră: nimic în plus */
    assert.doesNotMatch(await say(`${with14} Au rămas 14 geamuri.`, 14, 19), /rămâne/);
    assert.doesNotMatch(await say(`${filler(80)}`, 14, 19), /rămâne/);
  });
  it("dacă textul pus în locul ei e respins, bucata tot se taie; o propoziție de păstrat, nu", async () => {
    const one = lake({}, filler(80));
    const cut = async (taie, a, b) => {
      await one.run("stepMapF", { harta: { ...map, taie } });
      await one.run("stepRewriteF", {
        textul: lines({ op: "schimba", de_la: a, pana_la: b, text: "Maria a plecat la Paris." }),
        verificarea: lines({ i: 1, v: "la fel" }),
      });
      return one.A.rewrite.edits.filter((e) => e.op === "taie").map((e) => [e.a, e.b]);
    };
    const taie = [{ de_la: 14, pana_la: 24, de_ce: "se lungește" }];
    assert.deepEqual(await cut(taie, 14, 24), [[14, 24]]);
    assert.equal(one.A.rewrite.refused.length, 1);
    assert.match(one.asked[0].prompt, /le tai cu "taie"\. .*separat, cu "adauga"/);
    assert.deepEqual(await cut(taie, 20, 30), [[20, 24]]);
    assert.deepEqual(await cut([], 14, 24), []);
    assert.doesNotMatch(one.asked[0].prompt, /le tai cu "taie"/);
    /* 12 e propoziția cu miza */
    assert.deepEqual(await cut([{ de_la: 12, pana_la: 24, de_ce: "x" }], 12, 24), []);
  });
});

describe("un capitol care începe cu „ea”", () => {
  it("cine verifică schimbarea vede tot capitolul dinainte, ca să știe cine e; altundeva, doar două propoziții", async () => {
    const raw = `Trenul trece rar.\n\nCINE E LA FAR\n\nIlinca păzea farul de când era mică. ${filler(12)}\n\nPRIMA NOAPTE\n\nEa a urcat singură scara. ${filler(12)}\n\nA DOUA ZI\n\nVântul a stat. ${filler(12)}`;
    const one = lake({}, raw),
      at = (t) => page.fx(one.doc).sents.findIndex((s) => s.startsWith(t)) + 1,
      [a, b] = [at("Ea a urcat"), at("Vântul a stat")];
    await one.run("stepMapF", { harta: map });
    await one.run("stepRewriteF", {
      textul: (p) =>
        p.includes(`${a}. `) || p.includes("Ea a urcat")
          ? lines(
              { op: "schimba", de_la: a, pana_la: a, text: "Ilinca a urcat singură scara." },
              { op: "schimba", de_la: b, pana_la: b, text: "Vântul s-a oprit." },
            )
          : '{"op":"nimic"}',
      verificarea: lines({ i: 1, v: "la fel" }, { i: 2, v: "la fel" }),
    });
    const ask = one.asked.find((x) => x.step === "verificarea").prompt,
      before = (t) => ask.match(new RegExp(`ÎNAINTE: ([^|]*)\\| VECHI: ${t}`))[1];
    assert.match(before("Ea a urcat"), /^Ilinca păzea farul/);
    assert.equal(before("Vântul a stat").match(/Omul merge/g).length, 2);
  });
});
