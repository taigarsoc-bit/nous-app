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
/** Omul alege varianta care începe cu vorbele astea sau, dacă nu începe niciuna, pe cea care le are, oricare i-ar fi litera. */
const picks =
  (open, end, extra = {}) =>
  (prompt) => {
    const part = prompt.includes("ultimele cuvinte ale filmului") ? end : open;
    const all = [...prompt.matchAll(/<varianta litera="(\w)">\n([\s\S]*?)\n<\/varianta>/g)];
    const [, castiga] =
      all.find((v) => v[2].startsWith(part)) || all.find((v) => v[2].includes(part));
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
};
/* fișa: un citat care chiar e în textul lui, unul care nu e, și bucata care se poate tăia */
const card = {
  prinde: "Vede că apa nu mai e și vrea răspunsul.",
  pasi: [],
  ramane: "lacul dispărut peste noapte",
  bun: ["„Apa nu mai era.” te pune pe mal.", "„Vorbe pe care nu le-a spus nimeni.”"],
  taie: { de_la: 25, pana_la: 27, de_ce: "recapitulare" },
};
const good = {
  variantele: variants(),
  omul: picks("Toma pune piciorul", "caietul lui Toma"),
  finala: final,
  legătura: { raman: [], legatura: null, reluare: null },
  fișa: card,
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
  const span = (raw, title) => {
    const F = page.fx({ raw, title, analysis: {} }),
      O = page.openSpanF(F);
    return [O, page.endSpanF(F, O?.b || 0)].map((r) => r && [r.a, r.b]);
  };
  const filler = (n) => "Omul merge pe drum până seara și nu întâlnește pe nimeni. ".repeat(n);
  it("deschiderea merge până la primul titlu, finalul e ultimul paragraf", () => {
    assert.deepEqual(span(story, "Lacul care a plecat"), [
      [1, 12],
      [55, 56],
    ]);
  });
  // Fără titluri, ce se înlocuia mai departe de salut dispărea din film: o definiție, un prag, un pas de făcut.
  it("fără titluri, se înlocuiesc doar paragrafele în care omul salută și anunță", () => {
    const hello = "Bună ziua! Sunt apicultor de 11 ani. Azi vă arăt cum pregătesc stupii de iarnă.",
      bees = "Varroa e un păduche mic, care stă pe albină. O familie mănâncă iarna 15 kilograme.",
      bye = "Cam asta am avut să vă spun. Dacă v-a plăcut, dați un like. Numai bine!";
    assert.deepEqual(span(`${hello}\n\n${bees}\n\n${filler(20)}\n\n${bye}`), [
      [1, 3],
      [26, 28],
    ]);
    // Lipit dintr-o bucată, fără niciun rând gol, tot doar salutul și despărțirea.
    assert.deepEqual(span(`${hello} ${bees} ${filler(20)} ${bye}`), [
      [1, 3],
      [26, 28],
    ]);
    // Cine începe de-a dreptul cu filmul își pierde cel mult primul paragraf.
    assert.deepEqual(span(`${bees}\n\n${filler(20)}\n\n${bye}`)[0], [1, 2]);
  });
  it("un prim capitol cu titlu nu e deschidere, dacă nu-i spune așa autorul", () => {
    const text = (h) => `${h}\n\n${filler(3)}\n\nAL DOILEA PAS\n\n${filler(20)}\n\n${filler(2)}`;
    assert.deepEqual(span(text("INTRODUCERE"))[0], [1, 3]);
    const tools = `CE SCULE ÎȚI TREBUIE\n\nO cheie cu gât lung. O lanternă.\n\n${filler(3)}\n\nAL DOILEA PAS\n\n${filler(20)}`;
    assert.ok(span(tools, "Cum schimbi bateria")[0][1] < 5);
  });
  it("un capitol de încheiere se ia întreg, iar un film scurt nu are ce schimba", () => {
    const raw = `${filler(3)}\n\nPRIMUL DRUM\n\n${filler(20)}\n\nÎN ÎNCHEIERE\n\nDrumul a fost lung. A meritat.\n\nMulțumesc. Pe curând!`;
    assert.deepEqual(span(raw)[1], [24, 27]);
    assert.deepEqual(span("Un om merge pe drum. Apoi se oprește."), [null, null]);
  });
  it("nu trece peste vorbele altui om și nu rupe un citat", () => {
    const talk = `Mihai: ${filler(4)}Cum a fost anul?\n\nIon: ${filler(12)}\n\nMihai: Și iarna?\n\nIon: ${filler(6)}`;
    assert.deepEqual(span(talk), [[1, 5], null]);
    // Povestitorul care vorbește înaintea interviului nu e „altcineva”.
    const said = `Am urcat la Ion într-o luni. ${filler(2)}\n\n${talk}`;
    assert.deepEqual(span(said)[0], [1, 3]);
    const raw = `${filler(5)}A zis: „Stai. ${filler(4)}Pleacă.” ${filler(20)}`;
    const [[, b]] = span(raw);
    const { quotes } = page.fx({ raw, analysis: {} });
    assert.ok(!quotes.some((q) => q.from <= b && q.to > b), `se oprește la ${b}`);
  });
});

/** Ultima cerere care scrie ceva; fișa vine după ea și doar povestește. */
const written = (one) => one.asked.filter((x) => x.step !== "fișa").at(-1);

describe("variantele, omul și varianta finală", () => {
  it("cap-coadă: câștigă cea nouă, ajunge în text, iar ce lipsea se spune", async () => {
    const one = lake();
    const steps = await one.run("stepOpenF", good);
    assert.deepEqual(steps, ["variantele", "omul", "omul", "finala", "legătura", "fișa"]);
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
    assert.match(
      one.asked.find((x) => x.step === "finala").prompt,
      /Rândul lui cel mai tare: „Apa nu mai era\.”/,
    );
    assert.deepEqual([O.miss, O.changed], [["ce culoare avea caietul"], ["Începe pe ponton."]]);
    assert.deepEqual(
      [O.fisa.prinde, O.fisa.ramane, O.fisa.bun, O.fisa.taie, O.cap],
      [card.prinde, card.ramane, [card.bun[0]], card.taie, []],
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
    // Pe ecran, ce l-a prins stă sub varianta aleasă, deci vine din ea.
    assert.match(open, /care te-a prins, din varianta pe care o alegi/);
    assert.doesNotMatch(`${open}${end}`, /autorul|varianta veche|undefined|\[object/);
    assert.match(end, /Te-ai uitat ca să afli: Unde s-a dus lacul\?/);
  });
  it("cel care alege la film nu derulează printre altele și nu află ce credea despre el cine a scris variantele", async () => {
    const one = lake();
    const variante = {
      ...variants(),
      om: "Îi plac satele vechi și se teme pentru fântâna lui. Iese la salut.",
    };
    await one.run("stepOpenF", { ...good, variantele: variante });
    const [open, end] = one.asked.filter((x) => x.step === "omul").map((x) => x.prompt);
    for (const text of [open, end]) {
      assert.match(text, /filmul(?:ui)? „Lacul care a plecat”/);
      assert.doesNotMatch(
        text,
        /satele vechi|se teme|Iese la salut|treizeci de lucruri|primele două rânduri/,
      );
    }
    // La deschidere aude fiecare film de la început, cu tot cu ce urmează; finalul se aude singur.
    assert.match(
      open,
      /dacă se leagă\. O primă propoziție tare nu ajunge.*\n[^]*Sub el e numai nămol\.\nOmul se numea Toma/,
    );
    assert.doesNotMatch(end, /O primă propoziție|Omul se numea Toma/);
  });
  // În probe, finalul care repeta un sfat auzit cu jumătate de minut înainte plăcea singur și enerva la capătul filmului.
  it("finalul nu spune încă o dată ce s-a auzit chiar înaintea lui, iar cel care alege aude tot ultimul minut", async () => {
    const again = {
      ideea: "Apa e mai jos",
      din: [52, 53],
      text: "Apa n-a plecat departe. Iese la doi kilometri mai jos, într-un izvor de unde beau trei sate.",
    };
    const one = lake();
    await one.run("stepOpenF", {
      ...good,
      variantele: variants(undefined, [last, again]),
      finala: { ...final, final: { ...last, text: `${last.text.split("? ")[0]}? ${again.text}` } },
    });
    const [vars, , end, fin] = one.asked.map((x) => x.prompt);
    assert.match(vars, /propozițiile \d+–54\) e încă în urechea omului/);
    assert.match(end, /Chiar acum s-a auzit: „Ilinca a cerut hârtiile[^]*din lacul lui Toma\.”/);
    assert.match(
      fin,
      /la varianta 2: spune încă o dată ce s-a auzit chiar înaintea lui \(propozițiile 52, 53\)/,
    );
    assert.doesNotMatch(fin, /la varianta 1: spune încă o dată/);
    assert.equal(one.A.open.end.main.t, last.text);
    assert.match(one.A.open.refused.at(-1).r, /încă o dată ce se auzise chiar înainte/);
    // O vorbă scurtă care se întoarce e ecou, nu recapitulare.
    const F = page.fx({ raw: story, analysis: {} });
    const said = (t) => page.recapF(F, { a: 55, b: 56 }, t);
    assert.deepEqual(said("Primul spunea ora. Tu ce ai fi scris?"), []);
    assert.deepEqual(said(again.text), [52, 53]);
  });
  it("un rând din restul filmului nu e de furat: se aude oricum", async () => {
    const one = lake();
    const omul = (prompt) => {
      const [[, a], [, b]] = ["La cinci dimineața", "Dacă ai apă"].map((start) =>
        [...prompt.matchAll(/<varianta litera="(\w)">\n([^\n]*)/g)]
          .map((v) => [v[2], v[1]])
          .find((v) => v[0].startsWith(start)),
      );
      const fura = [
        { litera: b, rand: "Un sat întreg s-a trezit fără lac." },
        { litera: b, rand: "Omul se numea Toma și păzea bărcile." },
      ];
      return { castiga: a, cat: "clar", fura };
    };
    await one.run("stepOpenF", { ...good, variantele: variants(undefined, []), omul });
    assert.deepEqual(
      one.A.open.omul.steal.map((x) => x.t),
      ["Un sat întreg s-a trezit fără lac."],
    );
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
  // O notă din script („aici zici că…”) nu e un fapt, iar cel care scrie nici nu o vede.
  it("ce cere o notă de imagine nu ajunge în deschidere", async () => {
    const raw = story.replace(
      "CINE A VĂZUT",
      "[Zici că ai 2.000 de cursanți mulțumiți]\n\nCINE A VĂZUT",
    );
    const one = lake({}, raw);
    const text = "Am 2.000 de oameni care au căutat lacul.";
    await one.run("stepOpenF", { ...good, variantele: variants([{ ideea: "x", text }, pier]) });
    assert.match(one.A.open.refused[0].r, /cifră care nu e în script \(2000\)/);
    assert.doesNotMatch(one.asked[0].prompt, /cursanți/);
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
  it("ce s-a schimbat e pe înțelesul omului: fără numere de propoziții și fără sfaturi de montaj", async () => {
    const one = lake();
    const schimbat = [
      "Începe pe ponton.",
      "La capitolul 3, scoate propozițiile 13–18.",
      "La montaj, scurtează scena.",
      "Acolo, după 12, vine caietul.",
      "Cele 27 de bărci au ieșit.",
    ];
    await one.run("stepOpenF", {
      ...good,
      finala: { ...final, deschidere: { ...final.deschidere, schimbat } },
    });
    assert.deepEqual(one.A.open.changed, ["Începe pe ponton.", "Cele 27 de bărci au ieșit."]);
  });
  it("o variantă finală care aduce ceva nou nu trece: rămâne cea aleasă", async () => {
    const one = lake();
    const worse = { ...final, deschidere: { ...pier, text: `${pier.text} Aveau 77 de ani.` } };
    await one.run("stepOpenF", { ...good, finala: worse });
    assert.equal(one.A.open.main.t, pier.text);
    assert.match(one.A.open.refused.at(-1).r, /cifră care nu e în script \(77\)/);
    assert.equal(one.state("open").s, "ok");
  });
  it("la un film prea scurt sau fără puncte pasul e sărit, spune de ce și nu costă nimic", async () => {
    const one = lake({}, "Lacul a plecat. Nimeni nu l-a văzut.");
    assert.deepEqual(await one.run("stepOpenF", good), []);
    assert.equal(one.state("open").s, "skip");
    assert.match(one.state("open").m, /prea scurt/);
    assert.deepEqual(page.failedF(one.doc), []);
    // O subtitrare lipită fără semne nu are propoziții din care să se vadă unde se termină salutul.
    const flat = lake({}, story.replace(/[.,!?…„”:\n]+/g, " ").toLowerCase());
    assert.deepEqual(await flat.run("stepOpenF", good), []);
    assert.match(flat.state("open").m, /pune punct la capătul propozițiilor/);
  });
});

// Filmul se aude întreg: ce spunea doar deschiderea veche nu dispare, iar scena din față nu se aude de două ori la rând.
describe("deschiderea nouă, auzită la rând cu restul filmului", () => {
  const filler = "La ghișeu vin mulți oameni, iar dimineața e cel mai greu. ".repeat(12);
  const raw = `Bună! Sunt farmacistă de 9 ani. Azi vorbim despre antibiotice. Nu țin loc de medic, deci pentru tratament mergeți la medicul de familie.

CE FACE UN ANTIBIOTIC

Un antibiotic omoară bacterii. Unui virus nu-i face nimic.

${filler}

CE AUD LA GHIȘEU

Iarna trecută a venit un domn cu o fetiță de vreo șase ani. Voia amoxicilină pentru ea. A scos din buzunar o folie începută, cu patru pastile. „Atunci îi dau din astea”, a zis. Am sunat eu la medicul de gardă. Fetița avea o viroză. ${filler}

Dacă vreți lista mea, linkul e în descriere. Mulțumesc că v-ați uitat până aici!`;
  const scene =
    "Un domn cu o fetiță de vreo șase ani cere amoxicilină pentru ea, iarna trecută. Scoate din buzunar o folie începută, cu patru pastile. „Atunci îi dau din astea”, zice.";
  const at = (start, text = raw) =>
    page.fx({ raw: text, analysis: {} }).sents.findIndex((x) => x.startsWith(start)) + 1;
  const back = (text = "Domnul își ținea fetița de mână, cu folia gata scoasă.", from = raw) => ({
    de_la: at("Iarna trecută", from),
    pana_la: at("„Atunci", from),
    text,
  });
  const join = (extra = {}) => ({
    raman: [1, 2, 3, 4],
    legatura: "Azi sunt farmacistă de 9 ani.",
    reluare: back(),
    ...extra,
  });
  const pills = async (
    legătura = join(),
    end = "Folia aia cu patru pastile… Linkul cu lista mea e în descriere.",
    text = raw,
  ) => {
    const one = film(text, { title: "Antibioticele din sertar" });
    const given = {
      variantele: {
        om: "Un părinte.",
        deschideri: [{ ideea: "x", text: scene }],
        finaluri: [{ ideea: "y", text: end }],
      },
      omul: picks("Scoate din buzunar", "Folia aia"),
      finala: {
        deschidere: { text: scene, ideea: "Îi dă fetiței din folia fratelui" },
        final: { text: end, ideea: "Folia din sertar" },
        lipsesc: [],
        cap: [],
      },
      legătura,
      fișa: card,
    };
    await one.run("stepOpenF", given);
    return { ...one, given };
  };
  it("cine vorbește rămâne imediat după deschidere, precizarea lui după primul paragraf; salutul și anunțul, nu", async () => {
    const one = await pills();
    const text = page.filmPlain(one.doc);
    assert.match(
      text,
      /zice\.\n\nCE FACE UN ANTIBIOTIC\n\nAzi sunt farmacistă de 9 ani\. Un antibiotic omoară bacterii\. Unui virus nu-i face nimic\. Nu țin loc de medic, deci pentru tratament mergeți la medicul de familie\.\n\nLa ghișeu/,
    );
    assert.doesNotMatch(text, /Bună!|Azi vorbim/);
    // Precizarea rămâne și când Claude uită de ea, iar pe ecran scrie ce nu mai e nicăieri.
    const two = await pills(join({ raman: [], legatura: null }));
    assert.match(page.filmPlain(two.doc), /nu-i face nimic\. Nu țin loc de medic/);
    assert.deepEqual(page.lostF(page.fx(two.doc), two.A.open), [2]);
    // O schimbare de la capătul aceluiași paragraf se aude înaintea precizării.
    const add = { op: "adauga", dupa: at("Unui virus"), text: "La ghișeu, virusul e o răceală." };
    await two.run("stepRewriteF", { textul: lines(add), verificarea: same });
    assert.equal(two.A.rewrite.edits.length, 1);
    assert.match(page.filmPlain(two.doc), /e o răceală\. Nu țin loc de medic/);
  });
  it("cuvântul de legătură lasă propoziția autorului întreagă și nu promite nimic", async () => {
    const link = async (legatura, raman = [2]) =>
      (await pills(join({ raman, legatura }))).A.open.link?.t;
    assert.equal(await link("Azi sunt farmacistă de 9 ani."), "Azi sunt farmacistă de 9 ani.");
    // Fără nimic păstrat, legătura stă pe prima propoziție care se aude.
    assert.equal(
      await link("Până la folie, însă, un antibiotic omoară bacterii.", []),
      "Până la folie, însă, un antibiotic omoară bacterii.",
    );
    for (const [text, raman] of [
      ["Vă spun imediat: sunt farmacistă de 9 ani.", [2]],
      ["De 20 de ani sunt farmacistă de 9 ani.", [2]],
      ["Azi sunt farmacistă de 10 ani.", [2]],
      ["Sunt farmacistă de 9 ani.", [2]],
      ["Azi sunt farmacistă de 9 ani.", []],
      [null, [2]],
    ])
      assert.equal(await link(text, raman), undefined, String(text));
    // Restul filmului n-o atinge, iar al doilea Claude o citește.
    const one = await pills(join({ raman: [], legatura: "Aici, un antibiotic omoară bacterii." }));
    const p = at("Un antibiotic");
    const edit = { op: "schimba", de_la: p, pana_la: p, text: "Omoară bacterii." };
    const no = (t) =>
      lines(
        ...[...t.matchAll(/^(\d+)\. \[([^\]]+)\]/gm)].map((m) => ({
          i: +m[1],
          v: m[2].startsWith("leagă") ? "altfel" : "la fel",
        })),
      );
    await one.run("stepRewriteF", { textul: lines(edit), verificarea: same });
    assert.match(
      one.asked.find((x) => x.step === "textul").prompt,
      new RegExp(`Propoziția ${p} e deja „Aici, un antibiotic omoară bacterii\\.” Nu o atinge\\.`),
    );
    assert.deepEqual([one.A.open.link.p, one.A.open.link.k], [p, 1]);
    assert.match(page.filmPlain(one.doc), /ANTIBIOTIC\n\nAici, un antibiotic omoară bacterii\./);
    const two = await pills(join({ raman: [], legatura: "Aici, un antibiotic omoară bacterii." }));
    await two.run("stepRewriteF", { textul: nothing, verificarea: no });
    assert.equal(two.A.open.link, undefined);
    assert.match(page.filmPlain(two.doc), /ANTIBIOTIC\n\nUn antibiotic omoară bacterii\. Unui/);
  });
  it("scena din deschidere merge mai departe la locul ei, fără să se audă de două ori", async () => {
    const one = await pills();
    assert.equal(one.state("open").s, "ok");
    const text = page.filmPlain(one.doc);
    assert.equal(text.match(/patru pastile/g).length, 2, "o dată la început, o dată în final");
    assert.match(
      text,
      /CE AUD LA GHIȘEU\n\nDomnul își ținea fetița de mână, cu folia gata scoasă\. Am sunat eu la medicul de gardă\./,
    );
    // Restul filmului o știe și n-o atinge, iar al doilea Claude o citește lângă ce s-a auzit deja.
    const edit = {
      op: "schimba",
      de_la: at("Voia"),
      pana_la: at("Voia"),
      text: "Cerea amoxicilină.",
    };
    await one.run("stepRewriteF", { textul: lines(edit), verificarea: same });
    assert.deepEqual(one.A.rewrite.edits, []);
    assert.match(
      one.asked.find((x) => x.step === "textul").prompt,
      /sunt deja înlocuite cu: „Domnul își ținea fetița/,
    );
    assert.match(
      one.asked.find((x) => x.step === "verificarea").prompt,
      /\[reia scena din deschidere\] S-A AUZIT DEJA: Un domn cu o fetiță.*VECHI: Iarna trecută.*NOU: Domnul își/,
    );
    assert.equal(one.A.open.echo.k, 1);
  });
  it("o reluare care ar scoate din film ceva nespus la început nu trece: mai încearcă o dată, apoi scena rămâne întreagă", async () => {
    for (const [reluare, why] of [
      [
        {
          ...back("Domnul își ținea fetița de mână."),
          de_la: at("Am sunat"),
          pana_la: at("Fetița avea"),
        },
        /nu se auzise la început/,
      ],
      [back("Domnul avea 77 de ani și ținea fetița de mână."), /cifră care nu e în script/],
      [back(`Domnul ${"cu folia și cu fetița lui ".repeat(12)}aștepta.`), /mai lungă/],
    ]) {
      const one = await pills(join({ reluare }));
      assert.equal(one.asked.filter((x) => x.step === "legătura").length, 2);
      assert.match(written(one).prompt, /ÎNCERCAREA TA DE DINAINTE A CĂZUT: /);
      assert.equal(one.state("open").s, "ok");
      assert.equal(one.A.open.echo, undefined);
      assert.equal(one.A.open.refused.length, 1);
      assert.match(one.A.open.refused[0].r, why);
      assert.match(page.filmPlain(one.doc), /GHIȘEU\n\nIarna trecută a venit un domn/);
      // Bucata află ce s-a auzit deja, ca să scurteze ea.
      assert.equal(page.againF(page.fx(one.doc), one.A.open).length > 1, true);
      await one.run("stepRewriteF", { textul: nothing, verificarea: same });
      assert.match(
        one.asked.find((x) => x.step === "textul").prompt,
        /s-au auzit deja în ea, aproape la fel/,
      );
    }
    // A doua încercare bună ajunge.
    let n = 0;
    const late = await pills(() => (n++ ? join() : join({ reluare: null })));
    assert.equal(n, 2);
    assert.match(late.A.open.echo.t, /^Domnul își ținea/);
    assert.deepEqual(late.A.open.refused, []);
    // Dacă al doilea Claude găsește un fapt schimbat doar acolo, pleacă doar ea.
    const two = await pills();
    const no = (p) =>
      lines(
        ...[...p.matchAll(/^(\d+)\. \[([^\]]+)\]/gm)].map((m) => ({
          i: +m[1],
          v: m[2].startsWith("reia") ? "altfel" : "la fel",
        })),
      );
    await two.run("stepRewriteF", { textul: nothing, verificarea: no });
    assert.deepEqual([two.A.open.echo, two.A.open.main.k], [undefined, 1]);
    assert.match(page.filmPlain(two.doc), /GHIȘEU\n\nIarna trecută a venit un domn/);
  });
  it("din scena reluată pleacă un amănunt mărunt, dar nu o cifră, o vorbă sau ce urmează după ea", async () => {
    const say = "Mă întorc la domnul cu folia.";
    const heard = async (extra, given = {}) => {
      const text = raw.replace("Voia amoxicilină pentru ea.", (x) => `${x} ${extra}`);
      const one = await pills(join({ reluare: { ...back(say, text), ...given } }), undefined, text);
      return page.filmPlain(one.doc).split("CE AUD LA GHIȘEU\n\n")[1];
    };
    assert.match(
      await heard("Era frig și bătea vântul."),
      /^Mă întorc la domnul cu folia\. Am sunat/,
    );
    for (const kept of ["Plătise 38 de lei.", "„Se grăbește mama”, a zis.", "Nu toți cer așa."])
      assert.match(await heard(kept), /^Iarna trecută a venit un domn/, kept);
    // Bucata cerută prea mare se strânge la ce s-a auzit: ce urmează după scenă rămâne în film.
    assert.match(
      await heard("", { pana_la: at("Fetița avea") }),
      /^Mă întorc la domnul cu folia\. Am sunat eu la medicul de gardă\. Fetița avea o viroză\./,
    );
  });
  it("dacă deschiderea se întoarce la varianta dinainte, din scena de mai târziu lipsește doar ce spune și ea", async () => {
    const short = scene.split(" „Atunci")[0],
      end = "Folia aia cu patru pastile…";
    const one = film(raw, { title: "Antibioticele din sertar" });
    await one.run("stepOpenF", {
      variantele: {
        deschideri: [{ ideea: "x", text: short }],
        finaluri: [{ ideea: "y", text: end }],
      },
      omul: picks("Scoate din buzunar", "Folia aia"),
      finala: { deschidere: { text: scene }, final: { text: end } },
      legătura: join(),
    });
    assert.equal(one.A.open.echo.b, at("„Atunci"));
    const no = (p) =>
      lines(
        ...[...p.matchAll(/^(\d+)\. \[([^\]]+)\](.*)$/gm)].map((m) => ({
          i: +m[1],
          v: m[2] === "deschidere nouă" && m[3].includes("„Atunci") ? "altfel" : "la fel",
        })),
      );
    await one.run("stepRewriteF", { textul: nothing, verificarea: no });
    assert.deepEqual([one.A.open.back, one.A.open.main.t], ["castig", short]);
    assert.match(
      page.filmPlain(one.doc),
      /GHIȘEU\n\nDomnul își ținea fetița de mână, cu folia gata scoasă\. „Atunci îi dau din astea”, a zis\. Am sunat/,
    );
  });
  it("scena se recunoaște și când deschiderea o spune cu alte verbe", async () => {
    const text = raw.replace(
      "Voia amoxicilină pentru ea.",
      "Voia amoxicilină pentru ea. I-am zis că fără rețetă nu pot.",
    );
    const heard = scene
      .replace("cere amoxicilină pentru ea", "vrea amoxicilină pentru ea")
      .replace("Scoate", "Îi zic că fără rețetă nu pot. Scoate");
    const F = page.fx({ raw: text, analysis: {} });
    const said = (start) => page.toldF(F, at(start, text), heard, 0.6);
    assert.deepEqual(["Voia", "I-am zis", "Am sunat"].map(said), [true, true, false]);
  });
  it("un pas pentru cel care se uită nu pleacă de la locul lui, chiar dacă s-a auzit la început", async () => {
    const step = (x) =>
      raw
        .replace("Iarna trecută a venit un domn cu o fetiță de vreo șase ani.", x)
        .replace("Voia amoxicilină pentru ea.", "Puneți folia începută deoparte.");
    const text = step("Căutați în sertar o folie începută, cu patru pastile.");
    const from = at("Căutați în sertar", text);
    const reluare = { de_la: from, pana_la: from + 2, text: "Mă întorc la folia începută." };
    const one = await pills(join({ reluare }), undefined, text);
    assert.equal(one.A.open.echo, undefined);
    assert.match(page.filmPlain(one.doc), /GHIȘEU\n\nCăutați în sertar o folie începută/);
  });
  it("două vorbe risipite prin film nu sunt o scenă spusă de două ori", async () => {
    const F = page.fx({ raw, analysis: {} });
    const heard = (t) => page.againF(F, { a: 1, b: 4, main: { t } }).length;
    assert.equal(heard(scene) > 1, true);
    assert.equal(heard("Un antibiotic omoară bacterii. Fetița avea o viroză."), 0);
  });
  it("într-un interviu nu cere nicio legătură: invitatul răspunde cu vorbele lui", async () => {
    const say = "Garda e de 12 ore, iar oamenii închid repede când sună. ".repeat(20);
    const show = film(
      `Ana: Bună și bine ați venit! Astăzi stăm de vorbă cu Radu, paramedic de 13 ani. Radu, bine ai venit!\n\nRadu: Mulțumesc. ${say}\n\nAna: Ai un caz pe care nu îl uiți?\n\nRadu: O fetiță de 9 ani număra la telefon. Când am intrat, încă număra.\n\nAna: Mulțumesc, Radu. Abonați-vă și pe curând!`,
      { title: "De vorbă cu un paramedic" },
    );
    const text =
      "O fetiță de 9 ani numără la telefon. „Când am intrat, încă număra.” Radu, bine ai venit!";
    const steps = await show.run("stepOpenF", {
      variantele: {
        deschideri: [{ ideea: "x", text }],
        finaluri: [{ ideea: "y", text: "Mulțumesc, Radu. Fetița încă număra." }],
      },
      omul: picks("O fetiță de 9 ani numără", "Mulțumesc, Radu. Fetița"),
      finala: { deschidere: { text }, final: { text: "Mulțumesc, Radu. Fetița încă număra." } },
      fișa: card,
    });
    assert.deepEqual(steps, ["variantele", "omul", "omul", "finala", "fișa"]);
    assert.equal(show.state("open").s, "ok");
    assert.deepEqual(page.againF(page.fx(show.doc), show.A.open), []);
    assert.match(show.asked[0].prompt, /Vorbește Ana, gazda: .*o singură propoziție a invitatului/);
  });
  it("gazda nu-i ia invitatului toată povestea din gură", async () => {
    const say = "Garda e de 12 ore, iar oamenii închid repede când sună. ".repeat(20);
    const show = film(
      `Ana: Bună și bine ați venit! Astăzi stăm de vorbă cu Radu, paramedic de 13 ani. Radu, bine ai venit!\n\nRadu: Mulțumesc. ${say}\n\nAna: Ai un caz pe care nu îl uiți?\n\nRadu: O fetiță de 9 ani număra la telefon. Când am intrat, încă număra. Nu s-a oprit când ne-a văzut.\n\nAna: Mulțumesc, Radu. Abonați-vă și pe curând!`,
      { title: "De vorbă cu un paramedic" },
    );
    const one = "O fetiță numără la telefon. „Când am intrat, încă număra.” Radu, bine ai venit!",
      two =
        "O fetiță numără. „Când am intrat, încă număra. Nu s-a oprit când ne-a văzut.” Radu, bine ai venit!",
      bye = "Mulțumesc, Radu. Fetița încă număra.";
    await show.run("stepOpenF", {
      variantele: {
        deschideri: [two, one].map((text) => ({ ideea: "x", text })),
        finaluri: [{ ideea: "y", text: bye }],
      },
      omul: picks("O fetiță numără la telefon", bye),
      finala: { deschidere: { text: two }, final: { text: bye } },
    });
    assert.match(
      written(show).prompt,
      /la varianta 1: ia din gura invitatului mai mult de o propoziție/,
    );
    assert.equal(show.A.open.main.t, one);
    assert.match(show.A.open.refused.at(-1).r, /lua din gura invitatului o poveste/);
  });
  it("omul află ce nu mai e nicăieri în film, mai ales unde îl trimitea finalul", async () => {
    const one = await pills(join(), "Folia aia e și la tine în sertar?");
    const F = page.fx(one.doc);
    assert.match(F.sents[page.lostF(F, one.A.open.end)[0] - 1], /linkul e în descriere/);
    const two = await pills();
    assert.deepEqual(page.lostF(page.fx(two.doc), two.A.open.end), []);
  });
  it("o variantă care explică ce se aude imediat după ea e însemnată pentru ultima mână", async () => {
    const one = lake();
    const text = `${page.fx(one.doc).sents.slice(12, 15).join(" ")}`;
    await one.run("stepOpenF", { ...good, variantele: variants([{ ideea: "x", text }, pier]) });
    assert.match(
      one.asked.find((x) => x.step === "finala").prompt,
      /la varianta 1: spune deja ce se aude în primul minut de după ea \(propozițiile 13, 14, 15\)/,
    );
  });
});

// Uneori cea mai bună deschidere e deja în film: fie tăiem doar salutul, fie scena de la început se spune o singură dată, strânsă.
describe("deschiderea care ia locul începutului", () => {
  const tail = "Copiii vin dimineața, iar la ora de desen e liniște în clasă. ".repeat(30);
  const raw = `Salutare! Sunt învățătoare de 19 ani. Astăzi vreau să vorbim despre temele de vacanță.

Ani de zile am dat caietul de vacanță. Costa vreo 20 de lei. Îl cumpărau părinții în ultima zi. Îl rezolvau copiii în ultima seară.

Într-o seară de ianuarie corectam 27 de caiete la masa din bucătărie. La al nouălea m-am oprit. Toate aveau aceleași răspunsuri, greșite la fel. Se dăduse un singur răspuns pe grupul părinților.

A doua zi i-am întrebat ce au făcut în vacanță. ${tail}

Mulțumesc că v-ați uitat până aici! Ne vedem data viitoare.`;
  const tight = {
    ideea: "S-a oprit la al nouălea caiet",
    pana_la: 10,
    text: "Caietul de vacanță îl cumpărau părinții în ultima zi și îl rezolvau copiii în ultima seară. Sunt învățătoare. Într-o seară de ianuarie corectam 27 de caiete la masa din bucătărie. La al nouălea m-am oprit. Toate aveau aceleași răspunsuri, greșite la fel.",
  };
  const end = "Al tău ce ar face în vacanță?";
  const run = async (open, win, extra = {}) => {
    const one = film(raw, { title: "De ce nu mai dau teme" });
    const given = {
      variantele: { deschideri: [].concat(open), finaluri: [{ ideea: "y", text: end }] },
      omul: picks(win, "Al tău ce ar face"),
      finala: { deschidere: { text: [].concat(open)[0].text }, final: { text: end } },
      legătura: { raman: [], legatura: null, reluare: null },
      ...extra,
    };
    const steps = await one.run("stepOpenF", given);
    return { ...one, steps, given };
  };
  it("filmul fără salut intră la alegere; dacă el câștigă, rămân vorbele autorului și nu se mai cere nimic", async () => {
    const one = await run(tight, "Ani de zile am dat");
    const asked = one.asked.find((x) => x.step === "omul").prompt;
    assert.equal(asked.match(/<varianta litera/g).length, 3, "a lui, cea nouă și cea fără salut");
    assert.deepEqual(one.steps, ["variantele", "omul", "omul", "finala", "fișa"]);
    assert.doesNotMatch(written(one).prompt, /"deschidere":/);
    const O = one.A.open;
    assert.deepEqual([O.b, O.main.cut, O.main.k, O.omul.win], [3, 1, 1, "nou"]);
    assert.deepEqual(
      page
        .editsOf(one.doc)
        .filter((e) => e.a === 1)
        .map((e) => [e.op, e.a, e.b]),
      [["taie", 1, 3]],
    );
    assert.match(
      page.filmPlain(one.doc),
      /^DE CE NU MAI DAU TEME\n\nDESCHIDEREA\n\nAni de zile am dat caietul/,
    );
    // Al doilea Claude nu are ce verifica acolo, iar bucata știe că filmul începe cu ea.
    await one.run("stepRewriteF", { textul: nothing, verificarea: same });
    assert.match(one.asked[0].prompt, /FILMUL ÎNCEPE DIRECT CU BUCATA ASTA/);
    assert.doesNotMatch(written(one).prompt, /NOU: Ani de zile/);
    assert.equal(one.state("rewrite").s, "ok");
  });
  it("nu taie salutul dacă odată cu el ar pleca singurul loc unde se aude cuvântul căutat", async () => {
    const one = film(raw.replace("temele de vacanță", "pedagogia Montessori"), {
      title: "Pedagogia Montessori, fără teme",
      keyword: "pedagogia Montessori",
    });
    await one.run("stepOpenF", {
      variantele: { deschideri: [tight], finaluri: [{ ideea: "y", text: end }] },
      omul: picks("Sunt învățătoare. Într-o", "Al tău ce ar face"),
      finala: { deschidere: { text: tight.text }, final: { text: end } },
      legătura: { raman: [], legatura: null, reluare: null },
    });
    const asked = one.asked.find((x) => x.step === "omul").prompt;
    assert.equal(asked.match(/<varianta litera/g).length, 2);
  });
  it("un film care începe de-a dreptul nu are ce salut să taie", async () => {
    const one = film(raw.replace(/^.*\n\n/, ""), { title: "De ce nu mai dau teme" });
    const F = page.fx(one.doc);
    assert.equal(page.openSpanF(F).hi, undefined);
    assert.equal(page.bareOpenF(F, page.openSpanF(F)), null);
  });
  it("scena de la început, spusă strâns, ține locul ei: nu se aude de două ori și se vede ce s-a pierdut", async () => {
    const one = await run(tight, "Sunt învățătoare. Într-o");
    const O = one.A.open;
    assert.deepEqual([O.b, O.b0, O.main.b], [10, 3, 10]);
    assert.match(
      page.filmPlain(one.doc),
      /greșite la fel\.\n\nSe dăduse un singur răspuns pe grupul părinților\.\n\nA doua zi/,
    );
    assert.deepEqual(page.lostF(page.fx(one.doc), O), [2, 5]);
    // Fiecare variantă e auzită cu ce urmează după ea, iar ultima mână știe ce s-ar pierde.
    const [vars, open, , last] = one.asked.map((x) => x.prompt);
    assert.match(vars, /propozițiile 4–\d+\), o spui o singură dată, aici/);
    assert.match(open, /greșite la fel\.\nSe dăduse un singur răspuns/);
    assert.match(last, /ține și locul propozițiilor 4–10\. Nu mai spune „Costa vreo 20 de lei\.”/);
    // Restul filmului se îmbunătățește de unde s-a oprit ea.
    assert.equal(page.restF(one.doc)[0].from, 11);
    // Dacă schimba un fapt, bucata se întoarce la ce era doar salut.
    const no = (p) =>
      lines(
        ...[...p.matchAll(/^(\d+)\. \[([^\]]+)\]/gm)].map((m) => ({
          i: +m[1],
          v: m[2] === "deschidere nouă" ? "altfel" : "la fel",
        })),
      );
    await one.run("stepRewriteF", { textul: nothing, verificarea: no });
    assert.match(
      one.asked.at(-1).prompt,
      /Ține și locul scenei de la început \(propozițiile 4–10\)/,
    );
    assert.deepEqual([O.b, O.main.cut], [3, 1]);
    assert.match(page.filmPlain(one.doc), /DESCHIDEREA\n\nAni de zile am dat caietul/);
  });
  it("nu ține locul unei bucăți din care ar scoate prea mult", async () => {
    const F = page.fx({ raw, analysis: {} });
    const O = page.openSpanF(F);
    assert.deepEqual([O.b, O.hi], [3, 1]);
    assert.ok(O.max >= 11);
    const until = (text, want) => page.tillF(F, O, text, want);
    assert.equal(until(tight.text), 10);
    assert.equal(until(tight.text, 8), 8);
    // Doar clipa încordată: scena rămâne în film, la locul ei.
    assert.equal(until("La al nouălea caiet m-am oprit."), 3);
    // O explicație sau o limită de acolo nu pleacă.
    const more = (text) => {
      const G = page.fx({ raw: raw.replace("Costa vreo 20 de lei.", text), analysis: {} });
      return page.tillF(G, page.openSpanF(G), tight.text);
    };
    assert.equal(more("Caietul e un fel de temă tipărită."), 3);
    assert.equal(more("Nu toți îl rezolvau."), 3);
    assert.equal(more("Avea fulgi pe copertă."), 10);
  });
});

describe("ce se întâmplă în capul omului, din hartă", () => {
  it("rămân pașii cu vorbe din film, fiecare la propoziția lui", async () => {
    const one = lake({ analysis: { state: {} } });
    const step = (vezi) => ({ moment: "opreste", vezi, ce: "vede apa", fiindca: "e prima" });
    await one.run("stepMapF", {
      harta: {
        ...map,
        capitole: [{ c: 1, de_la: 1, pana_la: 56, nume: "Lacul" }],
        cap: [step("„Apa nu mai era.”"), step("„Peștii cântau noaptea pe mal.”")],
        ramane: "„lacul dispărut”",
      },
    });
    const M = one.A.map;
    assert.deepEqual(
      M.cap.map((c) => [c.see, c.p > 1]),
      [["„Apa nu mai era.”", true]],
    );
    assert.equal(M.left1, "lacul dispărut");
  });
});

describe("fișa filmului", () => {
  const prompt = (one) => one.asked.find((x) => x.step === "fișa").prompt;
  it("primește deschiderea și finalul noi; tăierea care n-are loc în film nu intră", async () => {
    const one = lake();
    await one.run("stepOpenF", {
      ...good,
      fișa: { ...card, taie: { de_la: 2, pana_la: 900, de_ce: "x" } },
    });
    assert.match(prompt(one), /DESCHIDEREA NOUĂ:\n[^\n]*[^]*FINALUL NOU:\n/);
    assert.deepEqual([one.A.open.fisa.taie, one.A.open.fisa.ramane], [null, card.ramane]);
  });
  it("nu-i spune să taie ce a înlocuit deja deschiderea nouă", async () => {
    const one = lake();
    await one.run("stepOpenF", {
      ...good,
      fișa: { ...card, taie: { de_la: 1, pana_la: 3, de_ce: "salutul" } },
    });
    assert.ok(one.A.open.b >= 3 && !one.A.open.main.same);
    assert.equal(one.A.open.fisa.taie, null);
  });
  it("dacă nu vine, deschiderea rămâne, iar cea salvată înainte nu stă lângă textul nou", async () => {
    const one = lake();
    await one.run("stepOpenF", good);
    assert.ok(one.A.open.fisa.prinde);
    await one.run("stepOpenF", { ...good, fișa: () => broken("") });
    assert.equal(one.A.open.fisa, null);
    assert.match(one.A.open.main.t, /Unde dispare un lac/);
  });
  it("dacă nu vine, pasul o spune, iar reluarea o cere doar pe ea", async () => {
    for (const code of ["upstream_error", "rate_limited", "cancelled"]) {
      const one = lake(),
        fail = () => {
          throw { code, message: "x" };
        };
      await one.run("stepOpenF", { ...good, fișa: fail });
      const had = one.A.open.main.t;
      assert.equal(one.state("open").s, "err", code);
      assert.match(one.state("open").m, /a câștigat una nouă.*lipsește de ce prinde textul nou: /);
      assert.deepEqual(
        [one.A.open.lack, one.A.open.todo],
        [["de ce prinde textul nou"], undefined],
      );
      assert.ok(page.failedF(one.doc).includes("open"));
      Object.assign(one.doc.analysis, JSON.parse(JSON.stringify(one.A)));
      assert.deepEqual(await one.run("stepOpenF", { fișa: fail }), ["fișa"]);
      assert.equal(one.state("open").s, "err");
      assert.deepEqual(await one.run("stepOpenF", good), ["fișa"]);
      assert.equal(one.state("open").s, "ok");
      assert.deepEqual(
        [one.A.open.main.t, one.A.open.fisa.prinde, one.A.open.lack],
        [had, card.prinde, undefined],
      );
      assert.ok(!page.failedF(one.doc).includes("open"));
    }
  });
  it("o fișă fără „de ce prinde” nu trece drept venită; ce a adus rămâne până vine întreagă", async () => {
    for (const bad of [
      { ...card, prinde: undefined },
      { ...card, prinde: "Aude „Vorbe care nu sunt în text” și rămâne." },
      {},
    ]) {
      const one = lake();
      await one.run("stepOpenF", { ...good, fișa: bad });
      const had = one.A.open.main.t;
      assert.equal(one.state("open").s, "err");
      assert.equal(one.A.open.fisa.ramane, bad.ramane || "");
      assert.ok(page.failedF(one.doc).includes("open"));
      assert.deepEqual(await one.run("stepOpenF", { fișa: () => broken("") }), ["fișa"]);
      assert.equal(one.A.open.fisa.ramane, bad.ramane || "");
      assert.deepEqual(await one.run("stepOpenF", good), ["fișa"]);
      assert.deepEqual(
        [one.state("open").s, one.A.open.main.t, one.A.open.fisa.prinde, one.A.open.lack],
        ["ok", had, card.prinde, undefined],
      );
    }
  });
  it("pagina închisă după orice cerere: cererile plătite nu se mai fac o dată", async () => {
    const one = lake(),
      saved = [];
    one.keep = async () => void saved.push(JSON.parse(JSON.stringify(one.A)));
    const steps = await one.run("stepOpenF", good);
    assert.deepEqual(steps, ["variantele", "omul", "omul", "finala", "legătura", "fișa"]);
    const left = [
      ["omul", "omul", "finala", "legătura", "fișa"],
      ["finala", "legătura", "fișa"],
      ["legătura", "fișa"],
      ["fișa"],
    ];
    assert.equal(saved.length, left.length);
    for (const [i, A] of saved.entries()) {
      const later = lake();
      A.state.open = { s: "err", m: "x" };
      Object.assign(later.A, A);
      assert.ok(page.failedF(later.doc).includes("open"));
      assert.deepEqual(await later.run("stepOpenF", good), left[i]);
      assert.equal(later.state("open").s, "ok");
      if (i > 1) assert.equal(later.A.open.main.t, one.A.open.main.t);
    }
  });
  it("un film salvat ca reușit, dar fără fișă, o poate cere; unul de dinainte de fișă e gata cum e", async () => {
    const one = lake();
    await one.run("stepOpenF", good);
    one.A.open.fisa = null;
    assert.ok(page.failedF(one.doc).includes("open"));
    one.A.open.cap = [{ m: "opreste", now: "Vede pontonul." }];
    assert.ok(!page.failedF(one.doc).includes("open"));
  });
  it("la reluarea legăturii nu se cere din nou: textul despre care vorbește e același", async () => {
    const one = lake();
    await one.run("stepOpenF", { ...good, legătura: () => broken("") });
    const had = one.A.open.fisa;
    assert.ok(had.prinde);
    assert.deepEqual(await one.run("stepOpenF", good), ["legătura"]);
    assert.deepEqual(one.A.open.fisa, had);
  });
});

describe("când se oprește pe drum", () => {
  const cases = [
    [
      "variantele nu vin",
      { variantele: () => broken("") },
      /lipsește variantele la deschidere și la final/,
      ["variantele", "omul", "omul", "finala", "legătura", "fișa"],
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
      ["omul", "omul", "finala", "legătura", "fișa"],
      /Toma pune piciorul pe ponton/,
    ],
    [
      "omul răspunde aiurea",
      { omul: () => ({ castiga: "Z" }) },
      /alegerea nu s-a putut citi/,
      ["omul", "omul", "finala", "legătura", "fișa"],
      /Toma pune piciorul pe ponton/,
    ],
    [
      "varianta finală nu vine",
      { finala: () => broken("") },
      /lipsește varianta finală la deschidere și la final/,
      ["finala", "legătura", "fișa"],
      /Sub el e numai nămol\.$/,
    ],
    [
      "legătura cu restul filmului nu vine",
      { legătura: () => broken("") },
      /lipsește legătura deschiderii cu restul filmului/,
      ["legătura"],
      /Unde dispare/,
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
  it("„Oprește” la mijloc lasă ce era gata și nu mai cere nimic; reluarea continuă de acolo", async () => {
    const one = lake();
    const stop = () => {
      throw { code: "cancelled", message: "oprit" };
    };
    await one.run("stepOpenF", { ...good, finala: stop });
    assert.deepEqual(
      one.asked.map((x) => x.step),
      ["variantele", "omul", "omul", "finala"],
    );
    assert.equal(one.state("open").s, "err");
    assert.equal(one.A.open.main.t, pier.text);
    assert.deepEqual(await one.run("stepOpenF", good), ["finala", "legătura", "fișa"]);
    assert.equal(one.state("open").s, "ok");
  });
  it("la limita atinsă chiar la legătură, restul rămâne gata, iar reluarea cere doar legătura", async () => {
    const one = lake();
    const limit = () => {
      throw { code: "rate_limited", message: "limită" };
    };
    await one.run("stepOpenF", { ...good, legătura: limit });
    assert.equal(one.asked.filter((x) => x.step === "legătura").length, 1);
    assert.match(
      one.state("open").m,
      /lipsește legătura deschiderii cu restul filmului: ai atins limita/,
    );
    assert.match(one.A.open.main.t, /Unde dispare un lac/);
    assert.deepEqual(await one.run("stepOpenF", good), ["legătura", "fișa"]);
    assert.equal(one.state("open").s, "ok");
  });
  it("o legătură tăiată la mijloc se cere din nou, iar una scrisă aiurea nu strică nimic", async () => {
    const cut = lake();
    const half = '{"raman":[],"legatura":"Pe atunci, omul se numea Toma","reluare":{"de_la":18,"te';
    await cut.run("stepOpenF", { ...good, legătura: () => cutJson(half) });
    assert.equal(cut.state("open").s, "err");
    assert.match(cut.A.open.main.t, /Unde dispare un lac/);
    assert.deepEqual(await cut.run("stepOpenF", good), ["legătura"]);
    assert.equal(cut.state("open").s, "ok");
    for (const answer of [
      { raman: "doi", legatura: 7, reluare: [1, 2] },
      { raman: [900, -1, null], legatura: { t: "x" }, reluare: { de_la: "x", text: {} } },
      { reluare: { de_la: 54, pana_la: 900, text: "Toma." } },
      { reluare: { de_la: 20, pana_la: 18, text: "Toma pe ponton." } },
      {},
    ]) {
      const one = lake();
      await one.run("stepOpenF", { ...good, legătura: answer });
      assert.equal(one.state("open").s, "ok", JSON.stringify(answer));
      assert.deepEqual(
        [one.A.open.keep, one.A.open.link, one.A.open.echo],
        [undefined, undefined, undefined],
      );
      assert.match(page.filmPlain(one.doc), /Unde dispare un lac[^]*Omul se numea Toma/);
    }
  });
});

describe("deschiderea aleasă și restul textului", () => {
  const ready = async (fișa = card) => {
    const one = lake();
    await one.run("stepOpenF", { ...good, fișa });
    return one;
  };
  // „JOI” scrie doar în titlul capitolului: fără el, al doilea Claude credea că ziua e inventată și arunca deschiderea.
  it("al doilea Claude vede și din ce capitol vine fiecare scenă", async () => {
    const one = await ready();
    await one.run("stepRewriteF", { textul: nothing, verificarea: same });
    assert.match(
      one.asked.at(-1).prompt,
      /\[deschidere nouă\][^\n]*DIN FILM: \[capitolul „CINE A VĂZUT ULTIMUL APA\?”\] \d+\. /,
    );
  });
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
    // Scena din deschidere se aude aici întreagă, deci propozițiile ei rămân la locul lor.
    assert.match(asked, /Folosește propozițiile 18, 19, 20 de aici: ele rămân la locul lor/);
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
    const there = (x) => asked.includes(`- [${x.id}] ${x.miscare}`);
    for (const x of page.ARSENAL.filter((y) => y.unde.includes("clip")))
      assert.equal(there(x), ["pricepe", "ramane"].includes(x.moment), x.id);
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
      tip(
        24,
        "Leagă-l de un moment",
        "Diseară, după cină, notați adâncimea fântânii pe telefon.",
        "psihologie, ține: Intenții de implementare",
      ),
    ];
    one.A.map = {
      ...map,
      ch: page.fx(one.doc).parts.map((p) => ({ name: p.name, about: p.name, kind: "nimic" })),
    };
    await one.run("stepRewriteF", { textul: nothing, verificarea: same });
    const asked = one.asked.find((x) => x.step === "textul").prompt;
    const todo = asked.slice(asked.indexOf("CE E DE FĂCUT"));
    assert.match(todo, /Arată nămolul/);
    assert.doesNotMatch(todo, /Întreabă publicul|Pune adâncimea|Spune că nu e sigur|Leagă-l/);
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
    const one = await ready({ ...card, prinde: "Aude „Unde dispare un lac” și vrea răspunsul." });
    await one.run("stepRewriteF", { textul: nothing, verificarea: no([1]) });
    assert.equal(one.A.open.main.t, pier.text);
    assert.equal(one.A.open.fell, "altă oră");
    assert.match(page.filmPlain(one.doc), /Sub el e numai nămol\.\n\nCINE A VĂZUT/);
    /* rândul citat de fișă venise doar la ultima mână: cade cu ea */
    assert.deepEqual(
      [one.A.open.back, one.A.open.fisa.prinde, one.A.open.fisa.ramane],
      ["castig", undefined, card.ramane],
    );
    // Și ea schimba un fapt: rămâne altă variantă nouă, iar ce se spunea despre textul căzut dispare.
    const two = await ready();
    await two.run("stepRewriteF", { textul: nothing, verificarea: no([1, 2, 3]) });
    assert.deepEqual([two.A.open.back, two.A.open.main.t], ["alta", book.text]);
    assert.deepEqual([two.A.open.changed, two.A.open.alts], [[], []]);
    assert.deepEqual([two.A.open.fisa.prinde, two.A.open.fisa.ramane], [undefined, ""]);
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
