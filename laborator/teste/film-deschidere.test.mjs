// Deschiderea și finalul unui film: ce bucată se înlocuiește, ce variante intră la alegere, cine câștigă și ce ajunge în text.
import assert from "node:assert/strict";
import fs from "node:fs";
import { describe, it } from "node:test";
import { broken, cutJson, film, lines, page } from "./pasi-film.mjs";

const story = fs.readFileSync(new URL("./film-de-proba.txt", import.meta.url), "utf8");
const [hit] = page.ARSENAL.map((x) => x.id);
const map = {
  at: new Date().toISOString(),
  q: { t: "Unde s-a dus lacul?", p: 9 },
  a: { t: "Tavanul peșterii s-a crăpat, iar apa a coborât sub sat.", p: 42 },
  miza: { t: "apa din fântâna ta", p: 12 },
  ch: [],
  fire: [],
  cuts: [],
  guess: [],
};
const lake = (extra = {}, raw = story) => {
  const one = film(raw, { title: "Lacul care a plecat", ...extra });
  one.A.map = { ...map };
  return one;
};
const pier = {
  ideea: "Un om pune piciorul pe ponton și sub el e numai nămol",
  lovituri: [hit, "inventata"],
  din: [18, 19, 20, 900],
  text: "La cinci dimineața, Toma pune piciorul pe ponton. Pontonul se lasă într-o parte. Sub el e numai nămol.",
};
const well = {
  ideea: "Apa ta poate veni dintr-un lac plecat",
  lovituri: [],
  din: [12],
  text: "Dacă ai apă la fântână, povestea asta te privește. Un sat întreg s-a trezit fără lac.",
};
const book = {
  ideea: "Trei rânduri stau ani întregi într-un dulap",
  lovituri: [],
  din: [22, 23],
  text: "Toma scrie trei rânduri într-un caiet. Învățătorul pune caietul în dulap. Peste ani, acolo stă tot ce caută un sat întreg.",
};
const last = {
  ideea: "Ai fi scris și tu în caiet?",
  din: [55, 56],
  text: "Tu ce ai fi scris în caietul lui Toma? Data viitoare, un sat care și-a mutat biserica pe roți.",
};
const bucket = {
  ideea: "Mâine te uiți altfel în fântână",
  din: [54],
  text: "Mâine, când ridici găleata din fântână, gândește-te de unde vine.",
};
const variants = (open = [pier, well, book], end = [last, bucket]) => ({
  om: "Cineva căruia îi plac poveștile cu sate.",
  tare: "Apa nu mai era.",
  tare_final: "un rând care nu e la autor",
  deschideri: open,
  finaluri: end,
  scos: ["Salutul: în loc, pontonul."],
});
/** Omul alege varianta care are vorbele astea, oricare i-ar fi litera. */
const picks =
  (open, end, extra = {}) =>
  (prompt) => {
    const part = prompt.includes("ultimele cuvinte ale filmului") ? end : open;
    const all = [...prompt.matchAll(/<varianta litera="(\w)">\n([\s\S]*?)\n<\/varianta>/g)];
    const [, castiga] = all.find((v) => v[2].includes(part));
    return {
      castiga,
      cat: "clar",
      oprit: "nămolul",
      vreau: { litera: castiga, ce: "să aflu" },
      ...extra,
    };
  };
const final = {
  deschidere: {
    ...pier,
    text: `${pier.text} Unde dispare un lac într-o singură noapte?`,
    schimbat: ["Începe pe ponton."],
  },
  final: { ...last, schimbat: ["Întrebarea stă prima."] },
  lipsesc: ["ce culoare avea caietul"],
  cap: [
    { moment: "opreste", acum: "așteaptă", nou: "calcă în gol", lovitura: hit },
    { moment: "vrea", nou: "vrea să afle unde e apa", lovitura: "inventata" },
  ],
};
const good = {
  variantele: variants(),
  omul: picks("Toma pune piciorul", "caietul lui Toma"),
  finala: final,
};
const same = (prompt) =>
  lines(
    ...Array.from({ length: (prompt.match(/^\d+\. \[/gm) || []).length }, (_, i) => ({
      i: i + 1,
      v: "la fel",
    })),
  );
const nothing = '{"op":"nimic"}';

describe("ce bucată se înlocuiește", () => {
  const span = (raw, M) => {
    const F = page.fx({ raw, analysis: {} }),
      O = page.openSpanF(F, M);
    return [O, page.endSpanF(F, O?.b || 0)].map((r) => r && [r.a, r.b]);
  };
  const filler = (n) => "Omul merge pe drum până seara și nu întâlnește pe nimeni. ".repeat(n);
  it("deschiderea merge până la primul titlu, finalul e ultimul paragraf", () => {
    assert.deepEqual(span(story), [
      [1, 12],
      [55, 56],
    ]);
  });
  it("un capitol de încheiere se ia întreg, iar un film scurt nu are ce schimba", () => {
    const raw = `${filler(3)}\n\nPRIMUL DRUM\n\n${filler(20)}\n\nÎN ÎNCHEIERE\n\nDrumul a fost lung. A meritat.\n\nMulțumesc. Pe curând!`;
    assert.deepEqual(span(raw)[1], [24, 27]);
    assert.deepEqual(span("Un om merge pe drum. Apoi se oprește."), [null, null]);
  });
  it("nu trece peste vorbele altui om și nu rupe un citat", () => {
    const talk = `Mihai: ${filler(4)}Cum a fost anul?\n\nIon: ${filler(12)}\n\nMihai: Și iarna?\n\nIon: ${filler(6)}`;
    assert.deepEqual(span(talk), [[1, 5], null]);
    const raw = `${filler(5)}A zis: „Stai. ${filler(4)}Pleacă.” ${filler(20)}`;
    const [[, b]] = span(raw);
    const { quotes } = page.fx({ raw, analysis: {} });
    assert.ok(!quotes.some((q) => q.from <= b && q.to > b), `se oprește la ${b}`);
  });
});

describe("variantele, omul și varianta finală", () => {
  it("cap-coadă: câștigă cea nouă, ajunge în text, iar ce lipsea se spune", async () => {
    const one = lake();
    const steps = await one.run("stepOpenF", good);
    assert.deepEqual(steps, ["variantele", "omul", "omul", "finala"]);
    assert.equal(one.state("open").s, "ok");
    const O = one.A.open;
    assert.deepEqual([O.a, O.b, O.end.a, O.end.b], [1, 12, 55, 56]);
    assert.match(O.old, /^Într-o dimineață, un sat întreg/);
    assert.match(O.main.t, /Unde dispare un lac/);
    assert.deepEqual([O.main.hits, O.main.from], [[hit], [18, 19, 20]]);
    assert.deepEqual(
      O.alts.map((v) => v.idea),
      [well.ideea, book.ideea],
    );
    assert.equal(O.won.t, pier.text);
    assert.deepEqual(
      [O.omul.win, O.omul.how, O.omul.n, O.omul.want],
      ["nou", "clar", 4, "să aflu"],
    );
    assert.deepEqual([O.strong, O.end.strong], ["Apa nu mai era.", undefined]);
    assert.match(one.asked.at(-1).prompt, /Rândul lui cel mai tare: „Apa nu mai era\.”/);
    assert.deepEqual([O.miss, O.changed], [["ce culoare avea caietul"], ["Începe pe ponton."]]);
    assert.deepEqual(
      O.cap.map((c) => [c.m, c.hit]),
      [
        ["opreste", hit],
        ["vrea", undefined],
      ],
    );
    assert.equal(O.todo, undefined);
    const text = page.filmPlain(one.doc);
    assert.match(text, /^LACUL CARE A PLECAT\n\nLa cinci dimineața, Toma pune piciorul/);
    assert.doesNotMatch(text, /Bărcile stăteau pe nămol/);
    assert.match(text, /lui Toma\.\n\nTu ce ai fi scris în caietul lui Toma\?/);
  });
  it("cel care alege vede patru texte fără să știe care e al autorului", async () => {
    const one = lake();
    await one.run("stepOpenF", good);
    const [open, end] = one.asked.filter((x) => x.step === "omul").map((x) => x.prompt);
    assert.equal(open.match(/<varianta litera/g).length, 4);
    assert.equal(end.match(/<varianta litera/g).length, 3);
    assert.match(open, /Bărcile stăteau pe nămol/);
    assert.doesNotMatch(`${open}${end}`, /autorul|varianta veche|undefined|\[object/);
    assert.match(end, /Te-ai uitat ca să afli: Unde s-a dus lacul\?/);
  });
  it("o variantă care aduce ceva ce nu e în film nu ajunge la alegere", async () => {
    const bad = [
      ["Au dispărut 312 oameni într-o noapte.", /cifră care nu e în script/],
      ["Gheorghe Marinescu a văzut ultimul apa.", /nume care nu e în script/],
      ["Primarul a zis: „Nu mai vedem lacul niciodată.”", /ghilimele/],
      ["Un studiu arată că lacurile pleacă noaptea.", /sursă care nu e în script/],
      ["Lacul nu stătuse deasupra ei ca o farfurie pe o masă crăpată.", /„nu” pe dos/],
      ["Un caiet uitat 40 de [de verificat: ce] ani.", /loc gol/],
      ["Tavanul peșterii s-a crăpat, iar apa a coborât sub sat.", /răspunsul din primele secunde/],
    ];
    for (const [text, why] of bad) {
      const one = lake();
      await one.run("stepOpenF", { ...good, variantele: variants([{ ideea: "x", text }, pier]) });
      assert.equal(one.A.open.omul.n, 2, text);
      assert.match(one.A.open.refused[0]?.r || "a trecut", why, text);
    }
  });
  it("„cam” și „se povestește” nu se pierd când o scenă e mutată în față", async () => {
    const raw = `${story}\n\nSe povestește că lacul avea cam 90 de bărci albastre.`;
    const say = async (text) => {
      const one = lake({}, raw);
      await one.run("stepOpenF", { ...good, variantele: variants([{ ideea: "x", text }, pier]) });
      return one.A.open.refused[0]?.r ?? null;
    };
    assert.match(
      await say("Lacul avea 90 de bărci albastre. Dimineața, niciuna nu plutea."),
      /„cam”/,
    );
    assert.match(await say("Lacul avea cam 90 de bărci albastre."), /sursa sau un „poate”/);
    assert.equal(
      await say("Lacul avea bărci albastre. Cam 90, se povestește. Dimineața, niciuna nu plutea."),
      null,
    );
  });
  it("anul scris scurt și o literă străină strecurată de model nu strică varianta", async () => {
    const one = lake({}, `${story}\n\nToma a murit în 1965, cu caietul în mână.`);
    const text = "În ’65, Toma ținea în mână un caieт. În el erau trei rânduri despre lac.";
    await one.run("stepOpenF", { ...good, variantele: variants([{ ideea: "x", text }, pier]) });
    assert.deepEqual(one.A.open.refused, []);
    assert.ok(one.A.open.alts.some((v) => v.t === text.replace("caieт", "caiet")));
    assert.equal(page.latinF("El zice „привет” și râde."), "El zice „привет” și râde.");
  });
  it("dacă a câștigat textul autorului, rămâne al lui, cu tot cu ce s-a reparat", async () => {
    const one = lake();
    const old = "Într-o dimineață, un sat întreg";
    const keep = {
      ...final,
      deschidere: { text: "Într-o dimineață, un sat întreg s-a trezit fără lac." },
    };
    await one.run("stepOpenF", { ...good, omul: picks(old, "caietul lui Toma"), finala: keep });
    assert.equal(one.A.open.omul.win, "autor");
    assert.equal(one.A.open.main.t, "Într-o dimineață, un sat întreg s-a trezit fără lac.");
    assert.equal(one.A.open.alts.length, 3);
    assert.match(one.state("open").m, /deschiderea: a câștigat varianta ta/);
    // Neschimbat, nu devine o „schimbare”, dar nici restul textului nu-l mai atinge.
    const two = lake();
    await two.run("stepOpenF", { ...good, omul: picks(old, "caietul lui Toma") });
    two.A.open.main = { t: two.A.open.old, same: 1 };
    assert.deepEqual(
      page.editsOf(two.doc).map((e) => e.a),
      [55],
    );
    assert.equal(page.restF(two.doc)[0].from, 13);
  });
  it("o variantă finală care aduce ceva nou nu trece: rămâne cea aleasă", async () => {
    const one = lake();
    const worse = { ...final, deschidere: { ...pier, text: `${pier.text} Aveau 77 de ani.` } };
    await one.run("stepOpenF", { ...good, finala: worse });
    assert.equal(one.A.open.main.t, pier.text);
    assert.match(one.A.open.refused.at(-1).r, /cifră care nu e în script \(77\)/);
    assert.equal(one.state("open").s, "ok");
  });
  it("la un film prea scurt pasul e sărit și nu costă nimic", async () => {
    const one = lake({}, "Lacul a plecat. Nimeni nu l-a văzut.");
    assert.deepEqual(await one.run("stepOpenF", good), []);
    assert.equal(one.state("open").s, "skip");
    assert.deepEqual(page.failedF(one.doc), []);
  });
});

describe("când se oprește pe drum", () => {
  const cases = [
    [
      "variantele nu vin",
      { variantele: () => broken("") },
      /lipsește variantele la deschidere și la final/,
      ["variantele", "omul", "omul", "finala"],
      null,
    ],
    [
      "finalurile rămân tăiate",
      { variantele: () => cutJson(JSON.stringify(variants()).split(',{"ideea":"Mâine')[0]) },
      /^deschiderea: a câștigat una nouă/,
      null,
      /Unde dispare/,
    ],
    [
      "omul nu răspunde",
      { omul: () => broken("") },
      /lipsește alegerea la deschidere și la final/,
      ["omul", "omul", "finala"],
      /Toma pune piciorul pe ponton/,
    ],
    [
      "omul răspunde aiurea",
      { omul: () => ({ castiga: "Z" }) },
      /alegerea nu s-a putut citi/,
      ["omul", "omul", "finala"],
      /Toma pune piciorul pe ponton/,
    ],
    [
      "varianta finală nu vine",
      { finala: () => broken("") },
      /lipsește varianta finală la deschidere și la final/,
      ["finala"],
      /Sub el e numai nămol\.$/,
    ],
  ];
  for (const [name, answer, message, again, kept] of cases)
    it(`${name}: rămâne ce e bun și se cere doar restul`, async () => {
      const one = lake();
      await one.run("stepOpenF", { ...good, ...answer });
      assert.match(one.state("open").m, message);
      if (kept) assert.match(one.A.open.main.t, kept);
      if (!again) return;
      assert.equal(one.state("open").s, "err");
      assert.ok(page.failedF(one.doc).includes("open"));
      if (!kept) assert.equal(one.A.open, undefined);
      // Reluarea merge și după ce analiza a fost salvată și deschisă din nou.
      Object.assign(one.doc.analysis, JSON.parse(JSON.stringify(one.A)));
      assert.deepEqual(await one.run("stepOpenF", good), again);
      assert.equal(one.state("open").s, "ok");
      assert.match(one.A.open.main.t, /Unde dispare un lac/);
      assert.equal(one.A.open.todo, undefined);
    });
  it("la limita lui Claude nu mai pleacă nimic, iar prima variantă curată ține locul", async () => {
    const one = lake();
    const limit = () => {
      throw { code: "rate_limited", message: "limită" };
    };
    assert.deepEqual(await one.run("stepOpenF", { ...good, omul: limit }), [
      "variantele",
      "omul",
      "omul",
    ]);
    assert.equal(one.A.open.main.t, pier.text);
    assert.match(one.state("open").m, /ai atins limita/);
  });
});

describe("deschiderea aleasă și restul textului", () => {
  const ready = async () => {
    const one = lake();
    await one.run("stepOpenF", good);
    return one;
  };
  it("bucățile n-o ating: Claude o știe, iar o schimbare trimisă acolo e lăsată deoparte", async () => {
    const one = await ready();
    const edits = lines(
      { op: "schimba", de_la: 2, pana_la: 2, text: "Bărcile stau în noroi." },
      { op: "adauga", dupa: 12, text: "Cine a văzut apa?" },
      { op: "schimba", de_la: 19, pana_la: 19, text: "Pontonul s-a lăsat." },
      { op: "taie", de_la: 56, pana_la: 56 },
    );
    await one.run("stepRewriteF", { textul: edits, verificarea: same });
    const asked = one.asked.find((x) => x.step === "textul").prompt;
    assert.match(asked, /DESCHIDEREA FILMULUI e deja aleasă și se aude chiar înaintea/);
    assert.match(asked, /FINALUL FILMULUI e deja ales și se aude chiar după/);
    assert.match(asked, /BUCATA, propozițiile 13–54:/);
    assert.match(asked, /Folosește propozițiile 18, 19, 20 de aici/);
    assert.deepEqual(
      one.A.rewrite.edits.map((e) => e.a),
      [19],
    );
    assert.equal(one.state("rewrite").s, "ok");
    assert.deepEqual(page.failedF(one.doc), []);
  });
  it("arsenalul ajunge la bucăți doar cu ce ajută la înțeles și la ținut minte", async () => {
    const one = await ready();
    await one.run("stepRewriteF", { textul: nothing, verificarea: same });
    const asked = one.asked.find((x) => x.step === "textul").prompt;
    assert.ok(asked.includes(page.arsenalPrompt(["clip", "text"], ["pricepe", "ramane"])));
    assert.doesNotMatch(asked, /ÎL OPREȘTE|FACE PASUL/);
  });
  it("bucățile primesc doar ce se poate face din film: fără goluri, fără întrebări puse publicului", async () => {
    const one = await ready();
    const tip = (sentence, what, rewrite, evidence = "practică") => ({
      sentence,
      what,
      rewrite,
      evidence,
    });
    one.A.advice = [
      tip(20, "Arată nămolul", "Pontonul s-a lăsat. Sub el era numai nămol."),
      tip(21, "Întreabă publicul", "Voi ce ați fi crezut?"),
      tip(22, "Pune adâncimea", "Avea [de verificat: câți] metri."),
      tip(23, "Spune că nu e sigur", "Din câte știu, l-a pus în dulap.", "fapt neverificat"),
    ];
    one.A.map = {
      ...map,
      ch: page.fx(one.doc).parts.map((p) => ({ name: p.name, about: p.name, kind: "nimic" })),
    };
    await one.run("stepRewriteF", { textul: nothing, verificarea: same });
    const asked = one.asked.find((x) => x.step === "textul").prompt;
    const todo = asked.slice(asked.indexOf("CE E DE FĂCUT"));
    assert.match(todo, /Arată nămolul/);
    assert.doesNotMatch(todo, /Întreabă publicul|Pune adâncimea|Spune că nu e sigur/);
    // Toate capitolele închise stau pe un singur rând, cu voie pentru cel mult două legături.
    assert.equal(todo.match(/se închid fără nimic deschis/g).length, 1);
    assert.match(todo, /Alege cel mult două/);
  });
  it("al doilea Claude citește varianta aleasă și pe celelalte, cu scenele din care sunt făcute", async () => {
    const one = await ready();
    await one.run("stepRewriteF", { textul: nothing, verificarea: same });
    const check = one.asked.find((x) => x.step === "verificarea").prompt;
    assert.match(
      check,
      /^1\. \[deschidere nouă\] VECHI: Într-o dimineață.*DIN FILM: .*18\. .*NOU: La cinci/m,
    );
    // aleasă, câștigătoarea dinaintea ultimei mâini, celelalte două; la final, ales și celălalt
    assert.equal(check.match(/^\d+\. \[(?:deschidere nouă|final nou)\]/gm).length, 6);
    // Numele din text se găsește și în ce i se dă de comparat, chiar dacă cel care a scris a uitat să spună de unde e.
    assert.match(
      check,
      /\[final nou\] VECHI: .*DIN FILM: .*Toma.*NOU: Tu ce ai fi scris în caietul lui Toma/,
    );
    assert.deepEqual([one.A.open.main.k, one.A.open.end.main.k], [1, 1]);
    assert.deepEqual(page.openChecksF(one.A), []);
  });
  it("dacă varianta aleasă schimba un fapt, îi ia locul cea dinainte, apoi alta curată, apoi textul autorului", async () => {
    const no = (from) => (prompt) =>
      `${same(prompt)}\n${lines(...from.map((i) => ({ i, v: "altfel", de_ce: "altă oră" })))}`;
    const one = await ready();
    await one.run("stepRewriteF", { textul: nothing, verificarea: no([1]) });
    assert.equal(one.A.open.main.t, pier.text);
    assert.equal(one.A.open.fell, "altă oră");
    assert.match(page.filmPlain(one.doc), /Sub el e numai nămol\.\n\nCINE A VĂZUT/);
    assert.deepEqual([one.A.open.back, one.A.open.cap.length], ["castig", 2]);
    // Și ea schimba un fapt: rămâne altă variantă nouă, iar ce se spunea despre textul căzut dispare.
    const two = await ready();
    await two.run("stepRewriteF", { textul: nothing, verificarea: no([1, 2, 3]) });
    assert.deepEqual([two.A.open.back, two.A.open.main.t], ["alta", book.text]);
    assert.deepEqual([two.A.open.cap, two.A.open.changed, two.A.open.alts], [[], [], []]);
    const three = await ready();
    await three.run("stepRewriteF", { textul: nothing, verificarea: no([1, 2, 3, 4]) });
    assert.deepEqual([three.A.open.back, three.A.open.main.same], ["autor", 1]);
    assert.match(page.filmPlain(three.doc), /Bărcile stăteau pe nămol/);
    // Dacă autorul câștigase, nu-i ia locul nicio variantă pe care omul n-a ales-o.
    const four = lake();
    await four.run("stepOpenF", {
      ...good,
      omul: picks("Într-o dimineață, un sat întreg", "caietul lui Toma"),
    });
    await four.run("stepRewriteF", { textul: nothing, verificarea: no([1]) });
    assert.deepEqual([four.A.open.back, four.A.open.main.same], ["autor", 1]);
  });
  it("o verificare neterminată se vede și se reia fără să ceară textul din nou", async () => {
    const one = await ready();
    await one.run("stepRewriteF", { textul: nothing, verificarea: () => broken("") });
    assert.deepEqual(page.failedF(one.doc), ["rewrite"]);
    assert.match(page.copyWarn(one.doc, ""), /n-au fost verificate de al doilea Claude/);
    assert.deepEqual(await one.run("stepRewriteF", { verificarea: same }, []), ["verificarea"]);
    assert.deepEqual(page.failedF(one.doc), []);
    assert.equal(one.state("rewrite").s, "ok");
  });
  it("un document vechi, fără pasul ăsta, rămâne cum era", () => {
    const edits = [{ op: "schimba", a: 2, b: 2, t: "Bărcile stau pe nămol.", k: 1 }];
    const doc = {
      raw: story,
      analysis: { rewrite: { edits, failed: [] }, state: { rewrite: { s: "ok", m: "" } } },
    };
    assert.deepEqual(page.failedF(doc), []);
    assert.deepEqual(page.editsOf(doc), edits);
    assert.match(page.filmPlain(doc), /Bărcile stau pe nămol\. Peștii/);
    for (const open of [null, 7, [], { main: 3 }, { main: { t: 5 }, a: 1, b: 2 }, { end: "x" }])
      assert.deepEqual(page.editsOf({ ...doc, analysis: { ...doc.analysis, open } }), edits);
  });
});
