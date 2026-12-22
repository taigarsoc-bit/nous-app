import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { film, lines, page } from "./pasi-film.mjs";

// O poveste inventată: un sat de munte, un pod și un primar care n-au existat.
const text =
  "Povestea începe într-un sat de munte. În 1987, satul avea 300 de case. Toate erau din lemn. Podul s-a rupt în prima iarnă. Nimeni n-a fost pedepsit. Primarul de atunci se numea Toader Brădișor.";
const facts = lines(
  ...[
    [2, "În 1987 satul avea 300 de case"],
    [4, "Podul s-a rupt în prima iarnă"],
    [6, "Primarul se numea Toader Brădișor"],
  ].map(([p, ce]) => ({ p, ce, fel: "cifră", spus: "sigur", risc: "mare", cauta: "arhiva" })),
);
const found = ["recensamant", "pod", "primar"].map((name) => ({
  url: `https://arhiva.example/${name}`,
  title: name,
}));
const said = [
  "Recensământul din 1987 numără 512 case.",
  "Podul s-a rupt vara, după o viitură.",
  "Primar era Ilie Pietroșel.",
];
/** Căutarea răspunde la fiecare fapt cu alt lucru decât filmul; `links` = linkurile scrise de Claude. */
const search = (links, sources = found) => ({
  text: lines(
    ...said.map((spune, i) => ({
      i: i + 1,
      v: i === 1 ? "contrazis" : "difera",
      spune,
      url: links[i],
      sursa: `Arhiva ${i + 1}`,
    })),
  ),
  truncated: false,
  sources,
});
const change = (a, b, text) => ({ op: "schimba", de_la: a, pana_la: b, text, de_ce: "de probă" });
const verdict = (v, de_ce = null) => lines({ i: 1, v, de_ce });
/** Filmul cu faptele deja căutate, apoi o singură schimbare propusă și părerea celui de-al doilea Claude. */
async function rewritten(web, edit, check = verdict("la fel")) {
  const one = film(text);
  await one.run("stepFactsF", { faptele: facts, căutarea: web });
  const steps = await one.run("stepRewriteF", { textul: lines(edit), verificarea: check });
  return { ...one, steps, edits: one.A.rewrite.edits, plain: page.filmPlain(one.doc) };
}
const good = search(found.map((x) => x.url));

describe("sursele găsite pe internet", () => {
  it("fără un link dintre paginile găsite, o sursă nu schimbă nimic și nu ajunge la Claude", async () => {
    const none = [null, null, null];
    const cases = {
      "link inventat": search(["https://inventat.example/1", ...none]),
      "fără link": search(none),
      "nicio pagină găsită": search(
        found.map((x) => x.url),
        [],
      ),
      "link nesigur": search(["http://arhiva.example/recensamant", ...none]),
    };
    for (const [name, web] of Object.entries(cases)) {
      const one = await rewritten(web, change(2, 2, "În 1987, satul avea 512 case."));
      assert.deepEqual(page.factBad(one.A), [], name);
      assert.ok(
        one.A.facts.items.every((fact) => page.factV(fact) === "fara"),
        name,
      );
      assert.doesNotMatch(one.asked[0].prompt, /sursa găsită|512/, name);
      assert.equal(one.plain, text, name);
      assert.match(one.A.rewrite.refused[0].r, /cifră care nu e în script/, name);
      // Nici regula din scor nu spune că faptele au fost confirmate.
      assert.equal(one.A.rules.find((rule) => rule.id === "y28").na, true, name);
    }
  });
  it("recunoaște pagina găsită, dar nu ia o pagină drept alta", () => {
    const pages = [
      "https://www.arhiva.example/acte/",
      "https://ziar.example/articol?id=1",
      "https://muzeu.example/poza?utm_source=x",
    ].map((url) => ({ url }));
    const same = {
      "https://arhiva.example/acte": 0,
      "https://arhiva.example/acte?utm_source=y": 0,
      "https://ziar.example/articol?id=1&fbclid=z": 1,
      "https://ziar.example/articol": 1,
      "https://muzeu.example/poza": 2,
    };
    for (const [link, i] of Object.entries(same))
      assert.equal(page.foundUrl(link, pages), pages[i].url, link);
    for (const link of [
      "https://ziar.example/articol?id=2",
      "https://arhiva.example/acte?pagina=2",
      "https://arhiva.example/",
      "https://arhiva.example/acte/1987",
      "http://arhiva.example/acte",
      "arhiva.example/acte",
      "",
      null,
    ])
      assert.equal(page.foundUrl(link, pages), null, String(link));
  });
  it("nici „confirmat” fără link nu se socotește confirmat", async () => {
    const one = film(text);
    const web = { ...good, text: good.text.replace(/"difera"|"contrazis"/g, '"confirmat"') };
    await one.run("stepFactsF", { faptele: facts, căutarea: { ...web, sources: [found[0]] } });
    assert.deepEqual(one.A.facts.items.map(page.factV), ["confirmat", "fara", "fara"]);
    assert.match(one.state("facts").m, /1 confirmate, 2 fără link sigur/);
  });
  it("o sursă cu link poate corecta cifra, iar al doilea Claude află ce spune ea", async () => {
    const one = await rewritten(good, change(2, 2, "În 1987, satul avea 512 case."));
    assert.deepEqual(one.steps, ["textul", "verificarea"]);
    assert.match(
      one.asked[1].prompt,
      /1\. sursa spune: „Recensământul din 1987 numără 512 case\.”/,
    );
    assert.match(one.plain, /satul avea 512 case\./);
    assert.deepEqual(one.edits[0].s, [
      { p: 2, ss: said[0], src: "Arhiva 1", url: "https://arhiva.example/recensamant" },
    ]);
  });
  it("ce se mai schimbă pe lângă sursă e respins de al doilea Claude", async () => {
    const one = await rewritten(
      good,
      change(2, 3, "În 1987, satul avea 512 case, jumătate din lemn."),
      verdict("altfel", "jumătate, nu toate"),
    );
    assert.equal(one.plain, text);
    assert.match(one.A.rewrite.refused[0].r, /schimba faptele: jumătate, nu toate/);
    // Locul rămâne altfel decât spune sursa, iar pagina știe asta.
    assert.deepEqual(
      page.srcLeft(one.doc).map((fact) => fact.p),
      [2, 4, 6],
    );
  });
  it("știe care schimbare vine din sursă și care doar scurtează propoziția", async () => {
    const cases = [
      [change(2, 2, "În 1987, satul avea 512 case."), 1],
      [change(2, 2, "În 1987, satul avea 300 de case, dar sursele diferă."), 1],
      [change(4, 4, "Podul s-a rupt vara."), 1],
      [change(6, 6, "Primarul de atunci era Ilie Pietroșel."), 1],
      [{ op: "adauga", dupa: 2, text: "Recensământul numără 512.", de_ce: "x" }, 1],
      [change(2, 2, "Satul avea 300 de case în 1987."), 0],
      [change(2, 3, "În 1987, satul avea 300 de case, toate din lemn."), 0],
      [change(4, 4, "Podul s-a rupt iarna."), 0],
      [change(5, 5, "Nimeni n-a plătit."), 0],
      [{ op: "taie", de_la: 4, pana_la: 4, de_ce: "x" }, 0],
    ];
    for (const [edit, sources] of cases) {
      const one = await rewritten(good, edit);
      assert.equal(one.edits.length, 1, JSON.stringify(edit));
      assert.equal(page.editSrc(one.doc, one.edits[0]).length, sources, JSON.stringify(edit));
      assert.equal(one.edits[0].k, 1, "a trecut pe la al doilea Claude");
    }
  });
  it("o sursă nu dă voie la altă cifră decât a ei și nici la o schimbare în altă propoziție", async () => {
    for (const edit of [
      change(2, 2, "În 1987, satul avea 700 de case."),
      change(3, 3, "Toate cele 512 erau din lemn."),
      change(5, 5, "Ilie Pietroșel n-a fost pedepsit."),
    ])
      assert.equal((await rewritten(good, edit)).plain, text, JSON.stringify(edit));
  });
  it("la copiere spune câte locuri vin dintr-o sursă; eticheta de pe ecran nu intră în text", async () => {
    const one = await rewritten(good, change(2, 2, "În 1987, satul avea 512 case."));
    assert.equal(
      page.copyWarn(one.doc, one.plain),
      "Atenție: un loc e schimbat după o sursă de pe internet; deschide linkul ei înainte să înregistrezi.",
    );
    const screen = page.newFilmText(one.doc)[0].paras[0];
    assert.match(
      screen,
      /<mark>În 1987, satul avea 512 case\. <span [^>]*>după o sursă<\/span><\/mark>/,
    );
    assert.doesNotMatch(one.plain, /după o sursă/);
    const plain = await rewritten(good, change(5, 5, "Nimeni n-a plătit."));
    assert.equal(page.copyWarn(plain.doc, plain.plain), "");
  });
  /** O analiză salvată de versiunea dinainte: sursa e doar la fapte, iar schimbarea trece drept verificată. */
  const earlier = (url) => {
    const one = film(text);
    const at = new Date().toISOString();
    one.A.facts = {
      items: [{ p: 2, ce: "case", v: "difera", ss: said[0], src: "Un blog", url }],
      at,
    };
    one.A.rewrite = {
      edits: [
        {
          op: "schimba",
          a: 2,
          b: 2,
          t: "În 1987, satul avea 512 case.",
          k: 1,
          q: "pusă după sursa găsită pe internet; deschide linkul de la „Faptele de verificat” înainte s-o păstrezi",
        },
      ],
      at,
    };
    return one;
  };
  it("la analizele salvate mai demult, o schimbare după o sursă fără link se vede ca atare", () => {
    const { doc, A } = earlier(null);
    assert.deepEqual(page.factBad(A), []);
    assert.equal(page.editSrc(doc, A.rewrite.edits[0])[0].src, "Un blog");
    assert.match(
      page.copyWarn(doc, ""),
      /un loc e schimbat după o sursă de pe internet; verifică-l.*o schimbare n-a fost verificată/,
    );
    assert.deepEqual(page.failedF(doc), ["rewrite"]);
    // Nici când faptul de unde venea nu mai e în listă.
    A.facts.items = [];
    assert.match(page.copyWarn(doc, ""), /un loc e schimbat după o sursă de pe internet/);
  });
  it("la reluare, schimbarea aceea își ține sursa și trece pe la al doilea Claude", async () => {
    for (const url of [null, found[0].url]) {
      const { doc, A, asked, run } = earlier(url);
      page.takeSrc(A);
      A.facts = { items: [], at: A.facts.at }; // faptele de la o reanaliză pot să n-o mai pomenească
      assert.equal(page.editSrc(doc, A.rewrite.edits[0])[0].ss, said[0]);
      const steps = await run(
        "stepRewriteF",
        { verificarea: verdict(url ? "la fel" : "altfel", url ? null : "alt număr") },
        [],
      );
      assert.deepEqual(steps, ["verificarea"]);
      // Doar o sursă cu link îi dă voie cifrei să se schimbe.
      assert.equal(asked[0].prompt.includes("EXCEPȚIE"), !!url);
      assert.equal(page.filmPlain(doc) === text, !url);
      assert.deepEqual(page.failedF(doc), []);
    }
  });
});
