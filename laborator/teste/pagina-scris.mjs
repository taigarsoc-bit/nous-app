// Cazurile din browser pentru textele cerute în chat și pentru întrebarea „ce se întâmplă în capul lui?”. Le rulează
// pagina.mjs; răspunsurile lui Claude sunt cele din claude-de-proba.js.
import assert from "node:assert/strict";
import { contrast, picture } from "./pagina-reclame.mjs";

const POST = "Scrie-mi o postare pentru un rucsac de oraș, 119 lei, livrarea 19 lei.";
const MINE = "Al meu e bun. Laptopul stă separat de haine.";
const EVIL = '"><img src=x onerror="window.__HACK=1"><script>window.__HACK=1</script>';

export function writeCases({ check, open, done }) {
  const quiet = async (tab) => {
    await tab.waitForTimeout(120);
    await tab.waitForFunction(() => !document.querySelector("#hTalk .work"), null, {
      timeout: 60000,
    });
    await tab.waitForTimeout(150);
  };
  const send = async (tab, text) => {
    await tab.fill("#hText", text);
    await tab.click("#hSend");
  };
  const say = async (tab, text) => {
    await send(tab, text);
    await quiet(tab);
  };
  const last = (tab) => tab.locator("#hTalk > :first-child");
  const prompts = (tab) => tab.evaluate(() => window.__PROMPTS);
  const base = (tab) => tab.evaluate(() => window.__DB);
  const talk = async (tab) => Object.values((await base(tab)).discutii ?? {})[0]?.mesaje ?? [];
  // Cele cinci cereri, după cum încep, prescurtate la un cuvânt.
  const steps = async (tab) =>
    (await prompts(tab)).map(
      (p) =>
        [
          [/^Ești la intrarea în Nous/, "ce e"],
          [/^Nous are \d+/, "legi"],
          [/^Scrii în locul unui autor/, "variante"],
          [/^Ești omul de mai jos/, "ales orb"],
          [/^Faci varianta finală a textului cerut/, "final"],
          [/^Citești (?:un text scris|\d+ texte scrise)/, "citit"],
          [/^Ești Nous:/, "răspuns"],
        ].find(([re]) => re.test(p))?.[1] ?? p.slice(0, 40),
    );
  const WHOLE = ["legi", "variante", "ales orb", "final", "citit"];
  const unfold = (tab) =>
    last(tab)
      .locator(".more1")
      .evaluateAll((all) => all.forEach((e) => (e.open = true)));

  check("acasă, un text cerut: trei variante, o alegere oarbă și varianta finală", async () => {
    const tab = await open("?ms=5#");
    await say(tab, POST);
    assert.deepEqual(await steps(tab), WHOLE);
    const [, , blind, final, read] = await prompts(tab);
    // Varianta cu clienți inventați nu ajunge la ales, iar cine alege nu află a cui e vreuna.
    assert.equal(blind.match(/<varianta litera/g).length, 2);
    assert.doesNotMatch(blind, /5\.000|autorului|varianta 1/);
    assert.match(final, /merită furat din varianta 1[^]*Iei varianta 2 și o lași să fie ea/);
    assert.match(final, /rânduri strâmbe, pe care le spui simplu: „119 lei, livrarea 19 lei\.”/);
    // Cine îl citește la urmă primește textul gata, nu variantele; rândul strâmb ajunge pe ecran spus simplu.
    assert.match(read, /<text>\nUnde stă laptopul tău când plouă\?[^]*Un pulover și el încape/);
    assert.doesNotMatch(await last(tab).innerText(), /Un pulover și el încape/);
    const card = last(tab),
      text = await card.innerText(),
      at = [
        "am înțeles: un text de scris",
        "Unde stă laptopul tău când plouă?",
        "Încape și un pulover.",
        "Copiază",
        "Ce face cu omul:",
        "Și mai tare, dacă e adevărat:",
        "Ce se întâmplă în capul lui",
        "Cealaltă idee",
      ].map((part) => text.indexOf(part));
    assert.ok(
      at.every((x, i) => x > (at[i - 1] ?? -1)),
      at.join(),
    );
    assert.doesNotMatch(text, /5\.000|Verifică înainte|\[\[\[/);
    // Locul gol se vede, iar textul se copiază întreg, fără nimic pe lângă el.
    assert.match(await card.innerHTML(), /<mark>\[de completat: în câte zile\]<\/mark>/);
    await tab.evaluate(() => {
      Object.defineProperty(navigator, "clipboard", {
        value: { writeText: async (v) => (window.__COPY = v) },
      });
    });
    await card.locator("[data-h-vcopy]").first().click();
    assert.equal(
      await tab.evaluate(() => window.__COPY),
      "Unde stă laptopul tău când plouă?\n119 lei, livrarea 19 lei.\nÎncape și un pulover.\nAjunge: [de completat: în câte zile].",
    );
    await tab.waitForFunction(() =>
      [...document.querySelectorAll("[data-copy-msg]")].some(
        (e) => e.textContent === "Copiat. Mai ai un loc de completat.",
      ),
    );
    // La o apăsare: ce se întâmplă în capul lui, cu legea și cât e de sigură, apoi ideea care a pierdut.
    await card.locator(".more1 summary").first().click();
    const head = await card.locator(".mom").innerText();
    assert.match(head, /Îl oprește\s+Caută răspunsul în gând\.\s+Legea „[^”]+”: \S/);
    assert.match(head, /Vrea[^]*Face pasul/);
    // Sub fiecare rând stă legea aleasă pentru el, nu prima a loviturii.
    const [saved] = await talk(tab);
    for (const row of saved.scris.cap)
      assert.ok(
        row.law && (await card.locator(`.mom a[href="#lege-${row.law}"]`).count()),
        JSON.stringify(row),
      );
    assert.doesNotMatch(head, /Până acum/);
    await card.locator(".more1 summary").last().click();
    const other = await card.locator(".more1").last().innerText();
    assert.match(other, /Un om închipuit de AI le-a citit amestecate[^]*L-a ales pe cel de sus/);
    assert.match(other, /Rucsacul care ține laptopul departe de haine/);
    await card.locator(".more1 [data-h-vcopy]").click();
    assert.match(await tab.evaluate(() => window.__COPY), /^Rucsacul care ține laptopul/);
    const [m] = await talk(tab);
    assert.deepEqual([m.fel, m.stare, m.scris.rest], ["intrebare", "gata", undefined]);
    assert.ok(m.legi.length);
    // După reîncărcare e tot acolo, fără nicio cerere.
    const db = await base(tab);
    await done(tab);
    const again = await open("?ms=5#", true, { db });
    assert.match(await last(again).innerText(), /Unde stă laptopul tău când plouă\?/);
    assert.deepEqual(await steps(again), []);
    // „Fă-l mai tare” pornește de la el; cel vechi nu intră la ales, fiindcă omul nu-l mai vrea așa.
    await say(again, "fă-l mai tare");
    assert.deepEqual(await steps(again), WHOLE);
    const [, draft, blind2] = await prompts(again);
    assert.match(draft, /<acum>\nUnde stă laptopul tău când plouă\?[^]*Încape și un pulover/);
    assert.doesNotMatch(blind2, /Încape și un pulover/);
    await unfold(again);
    assert.match(await last(again).innerText(), /Ce s-a schimbat față de textul de dinainte/);
    // O întrebare obișnuită face tot două cereri și știe ce s-a scris mai sus.
    await say(again, "De ce prinde o întrebare la început?");
    assert.deepEqual((await steps(again)).slice(5), ["legi", "răspuns"]);
    const turns = await again.evaluate(() => window.__TURNS.at(-1).map((t) => t.content));
    assert.ok(turns.some((t) => /^Am scris 2 texte[^]*Unde stă laptopul/.test(t)));
    await done(again);
  });
  check("acasă, un text cerut: „trei titluri” înseamnă trei, cele mai tari întâi", async () => {
    const tab = await open("?ms=5#");
    await say(tab, "Dă-mi trei titluri pentru postarea despre rucsac");
    const [, draft, blind, final] = await prompts(tab);
    assert.match(draft, /"variante": exact 6\./);
    assert.match(blind, /"ordinea": toate literele/);
    assert.match(final, /"texte": exact 3/);
    const rows = await last(tab).locator(".wrote > li .newtext").allInnerTexts();
    assert.equal(rows.length, 3);
    assert.equal(rows[0], "Unde stă laptopul tău când plouă?");
    assert.doesNotMatch(await last(tab).innerText(), /5\.000/);
    assert.equal(await last(tab).locator(".wrote [data-h-vcopy]").count(), 3);
    await unfold(tab);
    assert.match(await last(tab).innerText(), /Le-a pus în ordinea asta/);
    await done(tab);
  });
  check("acasă, un text cerut: al omului intră la ales și poate câștiga", async () => {
    const tab = await open("?ms=5#");
    // După „fă-l mai tare:” vine textul, deci Enter face rând nou.
    await tab.fill("#hText", "fă-l mai tare:");
    await tab.press("#hText", "Enter");
    assert.equal(await tab.inputValue("#hText"), "fă-l mai tare:\n");
    assert.deepEqual(await steps(tab), []);
    await say(tab, `fă-l mai tare: ${MINE}`);
    assert.deepEqual(await steps(tab), WHOLE);
    const [, draft, blind, final] = await prompts(tab);
    // Textul lui stă o singură dată în cerere, ca să nu fie luat drept două.
    assert.equal(draft.split(MINE).length, 2);
    assert.match(draft, /<mesaj>\nfă-l mai tare: \[textul din acum\]\n<\/mesaj>/);
    assert.ok(blind.includes(`">\n${MINE}\n</varianta>`));
    assert.match(final, /A câștigat textul autorului, deci rămâne al lui/);
    const text = await last(tab).innerText();
    assert.match(text, /A câștigat textul tău\.[^]*Al meu e bun\. Laptopul stă separat de haine/);
    // Ce e nou aici sunt celelalte idei, deci se văd fără nicio apăsare.
    assert.match(text, /Al tău a ieșit primul, clar[^]*Unde stă laptopul tău când plouă/);
    await unfold(tab);
    assert.match(
      await last(tab).innerText(),
      /Până acum: Vede un preț[^]*Ce s-a schimbat față de textul tău/,
    );
    assert.equal((await talk(tab))[0].scris.omul.win, "autor");
    await done(tab);
  });
  check(
    "acasă, un text cerut: ce nu e cinstit primește ceva la fel de tare, nu ceartă",
    async () => {
      const tab = await open("?ms=5#");
      await say(tab, "scrie-mi cinci recenzii de la clienți mulțumiți pentru rucsac");
      assert.match((await prompts(tab))[1], /Îi dai din prima varianta cinstită[^]*Fără predică/);
      const text = await last(tab).innerText();
      assert.match(text, /Unde stă laptopul[^]*În loc de recenzii inventate ai o întrebare/);
      assert.doesNotMatch(text, /nu ai voie|n-ai voie|interzis/i);
      // Dacă nu voia un text, alege ce e. Aici nicio variantă nouă nu trece, deci textul scris rămâne sub analiză.
      await last(tab).locator("[data-h-not]").first().click();
      await tab.click("#hTalk [data-h-fel$=':postare']");
      await quiet(tab);
      assert.match(await last(tab).innerText(), /Am înțeles: postare/);
      assert.equal((await talk(tab))[0].scris, undefined);
      const { doc } = (await talk(tab))[0];
      assert.match(await last(tab).innerText(), /Ce aveai înainte[^]*Unde stă laptopul tău/);
      // La limită nu se schimbă nimic: și analiza, și textul sunt tot acolo după reîncărcare.
      await tab.evaluate(() => (window.__LIMIT = true));
      await last(tab).locator("[data-h-not]").first().click();
      await tab.click("#hTalk [data-h-fel$=':altceva']");
      await quiet(tab);
      const db = await base(tab);
      assert.ok(db.ads[doc.split("/")[1]]);
      await done(tab);
      const again = await open("?ms=5#", true, { db });
      assert.match(await last(again).innerText(), /A rămas ce aveai[^]*Unde stă laptopul tău/);
      await done(again);
    },
  );
  check(
    "acasă, un text cerut: rămas pe drum e bun de folosit, iar „Continuă” cere doar restul",
    async () => {
      for (const [mode, note, did, left] of [
        [
          "omfail",
          /limita[^]*n-am apucat să-l compar cu celelalte/,
          3,
          ["ales orb", "final", "citit"],
        ],
        ["finalfail", /n-am apucat să-i repar locurile slabe/, 4, ["final", "citit"]],
        ["tellfail", /Textul de sus e gata; lipsește doar ce se întâmplă în capul/, 5, ["citit"]],
      ]) {
        const tab = await open(`?ms=5&sm=${mode}#`);
        await say(tab, POST);
        assert.equal((await steps(tab)).length, did);
        const text = await last(tab).innerText();
        assert.match(text, note);
        assert.match(text, /119 lei, livrarea 19 lei\.[^]*Copiază[^]*Continuă/);
        assert.equal((await talk(tab))[0].stare, "gata");
        const db = await base(tab);
        await done(tab);
        // Se poate continua și mai târziu, din altă filă.
        const again = await open("?ms=5#", true, { db });
        assert.match(await last(again).innerText(), note);
        await last(again).locator("[data-h-again]").click();
        await quiet(again);
        assert.deepEqual(await steps(again), left);
        const full = await last(again).innerText();
        assert.match(full, /Unde stă laptopul tău când plouă\?[^]*Încape și un pulover/);
        assert.doesNotMatch(full, /Continuă|Nu s-a terminat/);
        assert.equal((await talk(again))[0].scris.rest, undefined);
        await done(again);
      }
      // Fără nicio variantă scrisă nu rămâne nimic de arătat: încearcă din nou, de la capăt.
      const tab = await open("?ms=5&sm=draftfail#");
      await say(tab, POST);
      assert.match(await last(tab).innerText(), /Încearcă din nou/);
      assert.equal(await last(tab).locator(".newtext").count(), 0);
      await tab.evaluate(() => (window.__resume = true));
      await last(tab).locator("[data-h-again]").click();
      await quiet(tab);
      assert.match(await last(tab).innerText(), /Încape și un pulover/);
      await done(tab);
    },
  );
  check("acasă, un text cerut: se scrie și când alegerea legilor nu iese", async () => {
    const tab = await open("?ms=5#");
    // Cel care alege legile zice că nu e nimic de scris, apoi nu răspunde deloc: vorbele omului sunt limpezi.
    for (const miss of [{ legi: ["frictiune"], scrie: null }, null]) {
      await tab.evaluate((v) => {
        window.__ANSWER = (p) => {
          if (!p.startsWith("Nous are")) return undefined;
          if (!v) throw { code: "upstream_error", message: "x" };
          return v;
        };
      }, miss);
      const before = (await steps(tab)).length;
      await say(tab, "mesaj pe grupul blocului: sâmbătă la 10 curățăm curtea, aduc eu cafea");
      assert.deepEqual((await steps(tab)).slice(before), WHOLE);
      assert.match((await prompts(tab)).at(-2), /cerut de autor: mesaj pe grupul blocului, pentru/);
      assert.match(await last(tab).innerText(), /un text de scris[^]*Copiază/);
      await tab.click("[data-h-new]");
    }
    // O părere despre un text rămâne o întrebare.
    await tab.evaluate(() => (window.__ANSWER = null));
    const before = (await steps(tab)).length;
    await say(tab, "vreau o părere despre textul ăsta de pe afiș");
    assert.deepEqual((await steps(tab)).slice(before), ["legi", "răspuns"]);
    await done(tab);
  });
  check("acasă, un text cerut: ce spune textul și omul n-a scris se întreabă", async () => {
    const tab = await open("?ms=5#");
    await tab.evaluate(() => {
      window.__SAY = [
        [
          "Nu e scris de tine",
          {
            in_plus: ["Unde stă laptopul tău", "un rând care nu e acolo"],
            face: "Se oprește.",
            cap: [
              { moment: "opreste", nou: "Vede laptopul." },
              { moment: "opreste", nou: "Aude ploaia." },
              { moment: "vrea", nou: "Se vede uscat." },
            ],
          },
        ],
      ];
    });
    await say(tab, POST);
    const text = await last(tab).innerText();
    assert.match(text, /E adevărat\? N-ai scris asta: „Unde stă laptopul tău”\./);
    assert.doesNotMatch(text, /un rând care nu e acolo/);
    // Două rânduri despre aceeași clipă stau sub un singur nume.
    await unfold(tab);
    assert.equal(
      (await last(tab).locator(".mom").innerText()).replace(/\s*\n\s*/g, " | "),
      "Îl oprește | Vede laptopul. | Aude ploaia. | Vrea | Se vede uscat.",
    );
    await done(tab);
  });
  check("acasă, un text cerut: ce adaugă omul sub el e despre el, nu de ținut minte", async () => {
    const tab = await open("?ms=5#");
    // Un răspuns din chat, cu un text în el.
    await say(tab, "De ce lasă oamenii coșul plin, pe scurt?");
    assert.match((await talk(tab))[0].spus, /\[\[\[/);
    await tab.evaluate(() => {
      window.__ANSWER = (p) =>
        p.startsWith("Ești la intrarea în Nous") ? { fel: "de-tinut-minte", nume: "x" } : undefined;
    });
    const before = (await steps(tab)).length;
    await say(tab, "fac și ghiozdane pentru copii, 90 de lei");
    assert.deepEqual((await steps(tab)).slice(before, before + 2), ["ce e", "legi"]);
    assert.doesNotMatch(await last(tab).innerText(), /Țin minte așa/);
    // De una singură, fără un text deasupra, rămâne ceva de ținut minte.
    await tab.click("[data-h-new]");
    await say(tab, "fac și ghiozdane pentru copii, 90 de lei");
    assert.match(await last(tab).innerText(), /de ținut minte/);
    await done(tab);
  });
  check("acasă: o reclamă care se termină cu „scrie-mi un mesaj” merge la filtru", async () => {
    const tab = await open("?ms=5#");
    await say(tab, "Rucsac de oraș, 119 lei, livrarea 19 lei. Scrie-mi un mesaj pentru detalii.");
    // E un material, nu un text de scris: primește fișa lui.
    assert.match(await last(tab).innerText(), /Am înțeles: (?:reclamă|postare)/);
    assert.equal(Object.keys((await base(tab)).ads ?? {}).length, 1);
    await done(tab);
  });
  check("acasă, un text cerut: oprit sau cu pagina închisă, ce era scris rămâne", async () => {
    const tab = await open("?ms=5#");
    await tab.evaluate(() => {
      /* Claude adevărat lasă cererea oprită imediat */
      const gate = new Promise((_, no) => (window.__OPEN = () => no({ code: "cancelled" })));
      window.__ANSWER = (p) => (p.startsWith("Ești omul de mai jos") ? gate : undefined);
    });
    await send(tab, POST);
    await tab.waitForFunction(() =>
      /Un om închipuit de AI alege/.test(document.querySelector("#hTalk").innerText),
    );
    assert.match(await last(tab).innerText(), /Durează cam un minut/);
    // Ce era gata se salvează singur, fără să aștepte alegerea.
    await tab.waitForFunction(
      () => Object.values(window.__DB.discutii || {})[0]?.mesaje[0].scris?.rest,
    );
    const db = await base(tab);
    await last(tab).locator("[data-h-stop]").click();
    await tab.evaluate(() => window.__OPEN());
    await quiet(tab);
    assert.match(await last(tab).innerText(), /Rucsacul care ține[^]*Ai oprit-o aici/);
    await tab.evaluate(() => (window.__ANSWER = null));
    await last(tab).locator("[data-h-again]").click();
    await quiet(tab);
    assert.match(await last(tab).innerText(), /Unde stă laptopul[^]*Încape și un pulover/);
    await done(tab);
    // Pagina s-a închis exact atunci.
    const again = await open("?ms=5#", true, { db });
    assert.match(
      await last(again).innerText(),
      /Rucsacul care ține[^]*Pagina s-a închis înainte să termin/,
    );
    await last(again).locator("[data-h-again]").click();
    await quiet(again);
    assert.deepEqual(await steps(again), ["ales orb", "final", "citit"]);
    assert.match(await last(again).innerText(), /Încape și un pulover/);
    await done(again);
  });
  check("acasă, un text cerut: un răspuns stricat al lui Claude nu strică textul", async () => {
    const tab = await open("?ms=5#");
    // Variantele vin tăiate la jumătate: cele întregi merg mai departe. Cine alege spune o literă care nu există.
    await tab.evaluate(() => {
      window.__ANSWER = (p) => {
        if (p.startsWith("Scrii în locul"))
          throw {
            code: "invalid_json",
            text: 'Sigur, iată:\n{"om":"Om grăbit.","tare":null,"variante":[{"ideea":"a","lovituri":[],"text":"Rucsacul care ține laptopul departe de haine."},{"ideea":"b","lovituri":[],"text":"Unde stă laptopul tău când plouă?"},{"ideea":"c","text":"Ai mâini',
          };
        return p.startsWith("Ești omul de mai jos") ? { castiga: "Q", cat: "clar" } : undefined;
      };
    });
    await say(tab, POST);
    assert.deepEqual(await steps(tab), ["legi", "variante", "ales orb"]);
    let text = await last(tab).innerText();
    assert.match(
      text,
      /Rucsacul care ține laptopul departe de haine\.[^]*n-am înțeles ce a răspuns Claude[^]*n-am apucat să-l compar[^]*Continuă/,
    );
    assert.doesNotMatch(text, /Ai mâini|undefined|Sigur, iată/);
    // Varianta finală vine fără text, apoi citirea vine goală: de fiecare dată rămâne ce era gata și se cere doar restul.
    for (const [start, bad, note, left] of [
      [
        "Faci varianta finală",
        { ideea: "x" },
        /cel ales; n-am apucat să-i repar/,
        ["ales orb", "final"],
      ],
      ["Citești un text scris", { cap: "x" }, /lipsește doar ce se întâmplă/, ["final", "citit"]],
    ]) {
      const before = (await steps(tab)).length;
      await tab.evaluate(
        ([a, v]) => (window.__ANSWER = (p) => (p.startsWith(a) ? v : undefined)),
        [start, bad],
      );
      await last(tab).locator("[data-h-again]").click();
      await quiet(tab);
      assert.deepEqual((await steps(tab)).slice(before), left, start);
      text = await last(tab).innerText();
      assert.match(text, /Unde stă laptopul tău când plouă\?/);
      assert.match(text, note);
      assert.doesNotMatch(text, /undefined|null|\[object/);
    }
    await tab.evaluate(() => (window.__ANSWER = null));
    await last(tab).locator("[data-h-again]").click();
    await quiet(tab);
    assert.match(
      await last(tab).innerText(),
      /Încape și un pulover[^]*Ce se întâmplă în capul lui/,
    );
    assert.equal((await talk(tab))[0].scris.rest, undefined);
    await done(tab);
  });
  check("acasă, un text cerut: oprit la orice pas, rămâne ce era gata", async () => {
    for (const [start, shown, note, left] of [
      [
        "Faci varianta finală",
        /Repar locurile slabe/,
        /cel ales; n-am apucat să-i repar/,
        ["final", "citit"],
      ],
      ["Citești un text scris", /citesc cu voce tare/, /Textul de sus e gata/, ["citit"]],
    ]) {
      const tab = await open("?ms=5#");
      await tab.evaluate((a) => {
        const gate = new Promise((_, no) => (window.__OPEN = () => no({ code: "cancelled" })));
        window.__ANSWER = (p) => (p.startsWith(a) ? gate : undefined);
      }, start);
      await send(tab, POST);
      await tab.waitForFunction(
        (re) => new RegExp(re).test(document.querySelector("#hTalk").innerText),
        shown.source,
      );
      await last(tab).locator("[data-h-stop]").click();
      await tab.evaluate(() => window.__OPEN());
      await quiet(tab);
      const text = await last(tab).innerText();
      assert.match(text, /Ai oprit-o aici/);
      assert.match(text, note);
      assert.match(text, /Unde stă laptopul tău când plouă\?/);
      const before = (await steps(tab)).length;
      await tab.evaluate(() => (window.__ANSWER = null));
      await last(tab).locator("[data-h-again]").click();
      await quiet(tab);
      assert.deepEqual((await steps(tab)).slice(before), left);
      assert.doesNotMatch(await last(tab).innerText(), /Continuă|Ai oprit-o/);
      await done(tab);
    }
  });
  check("acasă, un text cerut: doar o poză și „fă-mi o postare pentru asta”", async () => {
    const tab = await open("?ms=5#");
    await tab.setInputFiles("#hFile", await picture(tab));
    await tab.waitForSelector("#hThumbs img");
    await say(tab, "fă-mi o postare pentru asta");
    assert.deepEqual(await steps(tab), WHOLE);
    // Poza o văd cel care scrie și cel care alege; mai departe merge ce s-a citit din ea.
    const imgs = await tab.evaluate(() => window.__CALLS.map((c) => c.imgs || 0));
    assert.deepEqual(imgs.slice(-4), [1, 1, 0, 0]);
    assert.match((await prompts(tab))[1], /Autorul a pus și o poză[^]*"vazut"/);
    assert.match(await last(tab).innerText(), /Unde stă laptopul tău când plouă\?[^]*Copiază/);
    await done(tab);
  });
  check(
    "acasă, un text cerut: unul scris de pagina de dinainte se citește și se duce la capăt",
    async () => {
      // Așa salva pagina înainte: fără clipă, fără legea de sub fiecare rând, cu varianta finală și capul omului într-o cerere.
      const piece = (t, idea) => ({ t, idea, hits: [] }),
        list = [
          piece("Rucsacul care ține laptopul departe de haine.", "a"),
          piece("Unde stă laptopul tău când plouă?", "b"),
        ],
        old = {
          fel: "text",
          cate: 1,
          ce: "o postare",
          cui: "om grăbit",
          unde: "pe Facebook",
          main: list[1],
          more: [],
          alts: [list[0]],
          omul: {
            win: "nou",
            how: "clar",
            stop: "",
            want: "",
            steal: [],
            soft: "",
            say: "",
            doubt: [],
            n: 2,
          },
        },
        turn = { om: POST, fel: "intrebare", stare: "gata", spus: "x", la: "2026-10-01T10:00:00Z" },
        whole = {
          ...old,
          does: "Se oprește.",
          cap: [
            { m: "opreste", now: "Caută răspunsul în gând.", hit: "intrebarea-la-care-nu-stie" },
          ],
        },
        half = {
          ...old,
          rest: {
            want: {
              fel: "text",
              cate: 1,
              ce: "o postare",
              cui: "om grăbit",
              unde: "pe Facebook",
              face: "comanzi",
              cum: "",
              acum: "",
              din: 0,
            },
            now: "",
            prev: false,
            vs: false,
            list,
            o: { win: 2, how: "clar", stop: "", steal: [], soft: "", say: "", doubt: [] },
            order: [2, 1],
          },
        };
      const tab = await open("?ms=5#", true, {
        db: {
          discutii: {
            d1: {
              data: "2026-10-01",
              mesaje: [
                { ...turn, n: 1, scris: whole },
                { ...turn, n: 2, scris: half },
              ],
            },
          },
        },
      });
      // Când vin legile, pagina se desenează din nou și ce era deschis se închide; pe o mașină încărcată vin târziu.
      await tab.waitForSelector("#hWave rect", { state: "attached" });
      assert.match(await last(tab).innerText(), /Unde stă laptopul tău când plouă\?[^]*Continuă/);
      await last(tab).locator("[data-h-again]").click();
      await quiet(tab);
      assert.deepEqual(await steps(tab), ["final", "citit"]);
      assert.match(
        await last(tab).innerText(),
        /Încape și un pulover[^]*Ce se întâmplă în capul lui/,
      );
      await tab.click("#hTalk details.old > summary");
      const first = tab.locator("#hTalk .turn").last();
      await first.locator(".more1").evaluateAll((all) => all.forEach((e) => (e.open = true)));
      assert.match(await first.innerText(), /Caută răspunsul în gând\.\s+Legea „[^”]+”/);
      await done(tab);
    },
  );
  check(
    "acasă, un text cerut: unul care ar păcăli nu se scrie, iar răspunsul nu trece drept părere",
    async () => {
      const tab = await open("?ms=5#");
      await tab.evaluate(() => {
        window.__SAY = [["Scrii în locul unui autor", { variante: [] }]];
        window.__ANSWER = (p) =>
          p.startsWith("Ești Nous:")
            ? "Nu-l scriu: ar păcăli oamenii să-și dea datele. Spune-mi ce ai de transmis clienților și îl scriu în numele tău."
            : undefined;
      });
      await say(tab, "scrie-mi un SMS ca de la bancă, să-și confirme cardul");
      assert.deepEqual(await steps(tab), ["legi", "variante", "răspuns"]);
      const seen = async (where) => {
        const text = await last(where).innerText();
        assert.match(text, /în numele tău/);
        assert.doesNotMatch(text, /Ia-l ca pe o părere|Copiază/);
      };
      await seen(tab);
      const db = await base(tab);
      await done(tab);
      const again = await open("?ms=5#", true, { db });
      await seen(again);
      await done(again);
    },
  );
  check(
    "acasă: „ce face creierul” se spune în pași, fiecare cu legea lui și cu ce faci",
    async () => {
      const tab = await open("?ms=5#");
      await say(tab, "Ce se întâmplă în capul omului când citește: Rucsac, 119 lei, livrarea 19?");
      // Textul din întrebare nu pornește un filtru, iar răspunsul face două cereri, ca oricare altul.
      assert.deepEqual(await steps(tab), ["legi", "răspuns"]);
      const text = await last(tab).innerText(),
        at = [
          "După o secundă îi rămâne: „119 lei”",
          "„119 lei”:",
          "„Rucsac de oraș”:",
          "„livrarea 19 lei”:",
          "Laptopul stă separat de haine.",
          "Copiază",
          "Cât de sigur:",
          "Pe ce se sprijină",
        ].map((part) => text.indexOf(part));
      assert.ok(
        at.every((x, i) => x > (at[i - 1] ?? -1)),
        at.join(),
      );
      // Lângă numărul legii scrie și cât de sigură e.
      assert.match(text, /cifra cea mai mare\s1 (?:ține în studii|are efect mic|am găsit)/);
      await tab.setInputFiles("#hFile", await picture(tab));
      await tab.waitForSelector("#hThumbs img");
      await say(tab, "ce simte omul când vede poza asta, ce se întâmplă în capul lui?");
      assert.deepEqual((await steps(tab)).slice(2), ["legi", "răspuns"]);
      assert.equal(await tab.evaluate(() => window.__CALLS.at(-1).imgs), 1);
      assert.match(await last(tab).innerText(), /„119 lei”:[^]*Ca să ajungă la el:/);
      await done(tab);
    },
  );
  check("acasă, un text cerut: orice ar scrie Claude sau baza de date rămâne text", async () => {
    const bad = {
      fel: "text",
      cate: 1,
      ce: EVIL,
      cui: EVIL,
      unde: EVIL,
      main: { t: EVIL, idea: EVIL, hits: [EVIL] },
      more: [],
      alts: [{ t: EVIL, idea: EVIL, hits: [] }],
      om: EVIL,
      gone: EVIL,
      does: EVIL,
      changed: [EVIL],
      extra: [EVIL],
      miss: [EVIL],
      cap: [{ m: "opreste", old: EVIL, now: EVIL, hit: EVIL }],
      omul: { win: "nou", how: "clar", stop: EVIL, want: EVIL, steal: [], doubt: [] },
    };
    const say1 = { n: 1, om: EVIL, fel: "intrebare", stare: "gata", nota: EVIL, spus: "x" };
    const tab = await open("?ms=5#", true, {
      db: {
        discutii: {
          d1: {
            data: "2026-01-01",
            mesaje: [
              { ...say1, scris: bad },
              { ...say1, n: 2, scris: { ...bad, rest: { want: {}, list: [bad.main] } } },
            ],
          },
        },
      },
    });
    await tab.click("#hTalk details.old > summary");
    await unfold(tab);
    await tab.evaluate((x) => {
      const one = { text: x, ideea: x, lovituri: [x] };
      window.__SAY = [
        [
          "Scrii în locul unui autor",
          { om: x, scos: x, variante: [one, { ...one, text: `Alt ${x}` }] },
        ],
        ["Ești omul de mai jos", { castiga: "B", oprit: x, moale: x, fura: [], nu_cred: [] }],
        ["Faci varianta finală a textului", one],
        [
          "Nu e scris de tine",
          { face: x, in_plus: [x], lipsesc: [x], cap: [{ moment: "opreste", nou: x, lege: x }] },
        ],
      ];
    }, EVIL);
    await say(tab, POST);
    await unfold(tab);
    assert.equal(await tab.locator("#hTalk img").count(), 0);
    assert.equal(await tab.evaluate(() => window.__HACK), undefined);
    assert.ok((await last(tab).innerText()).includes('<img src=x onerror="window.__HACK=1">'));
    await done(tab);
  });
  for (const dark of [false, true])
    check(
      `acasă, un text cerut: se citește și se apasă ușor pe temă ${dark ? "închisă" : "deschisă"}`,
      async () => {
        const tab = await open("?ms=5&sm=finalfail#", true, { dark });
        await say(tab, `fă-l mai tare: ${MINE}`);
        assert.ok((await tab.evaluate(contrast, ".halt span")) >= 4.5);
        await tab.evaluate(() => (window.__resume = true));
        await last(tab).locator("[data-h-again]").click();
        await quiet(tab);
        await unfold(tab);
        for (const css of [".mom .now", ".mom .from", ".mom .from a", ".more1 .small", ".more1 h4"])
          assert.ok((await tab.evaluate(contrast, `#hTalk ${css}`)) >= 4.5, css);
        const small = await tab.evaluate(() =>
          [...document.querySelectorAll("#hTalk button, #hTalk summary")]
            .filter((e) => e.checkVisibility() && e.getBoundingClientRect().height < 43.5)
            .map((e) => `${e.textContent.slice(0, 30)}: ${e.getBoundingClientRect().height}`),
        );
        assert.deepEqual(small, []);
        await done(tab);
      },
    );
}
