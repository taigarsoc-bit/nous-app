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
  // Cele patru cereri, după cum încep, prescurtate la un cuvânt.
  const steps = async (tab) =>
    (await prompts(tab)).map(
      (p) =>
        [
          [/^Ești la intrarea în Nous/, "ce e"],
          [/^Nous are \d+/, "legi"],
          [/^Scrii în locul unui autor/, "variante"],
          [/^Ești omul de mai jos/, "ales orb"],
          [/^Faci varianta finală a textului cerut/, "final"],
          [/^Ești Nous:/, "răspuns"],
        ].find(([re]) => re.test(p))?.[1] ?? p.slice(0, 40),
    );
  const unfold = (tab) =>
    last(tab)
      .locator(".more1")
      .evaluateAll((all) => all.forEach((e) => (e.open = true)));

  check("acasă, un text cerut: trei variante, o alegere oarbă și varianta finală", async () => {
    const tab = await open("?ms=5#");
    await say(tab, POST);
    assert.deepEqual(await steps(tab), ["legi", "variante", "ales orb", "final"]);
    const [, , blind, final] = await prompts(tab);
    // Varianta cu clienți inventați nu ajunge la ales, iar cine alege nu află a cui e vreuna.
    assert.equal(blind.match(/<varianta litera/g).length, 2);
    assert.doesNotMatch(blind, /5\.000|autorului|varianta 1/);
    assert.match(final, /merită furat din varianta 1[^]*Iei varianta 2 și o lași să fie ea/);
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
    // La o apăsare: ce se întâmplă în capul lui, cu legea și cât e de sigură, apoi ideea care a pierdut.
    await card.locator(".more1 summary").first().click();
    const head = await card.locator(".mom").innerText();
    assert.match(head, /Îl oprește\s+Caută răspunsul în gând\.\s+Legea „[^”]+”: \S/);
    assert.match(head, /Vrea[^]*Face pasul/);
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
    assert.deepEqual(await steps(again), ["legi", "variante", "ales orb", "final"]);
    const [, draft, blind2] = await prompts(again);
    assert.match(draft, /<acum>\nUnde stă laptopul tău când plouă\?[^]*Încape și un pulover/);
    assert.doesNotMatch(blind2, /Încape și un pulover/);
    await unfold(again);
    assert.match(await last(again).innerText(), /Ce s-a schimbat față de textul de dinainte/);
    // O întrebare obișnuită face tot două cereri și știe ce s-a scris mai sus.
    await say(again, "De ce prinde o întrebare la început?");
    assert.deepEqual((await steps(again)).slice(4), ["legi", "răspuns"]);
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
    assert.deepEqual(await steps(tab), ["legi", "variante", "ales orb", "final"]);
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
      // Dacă nu voia un text, alege ce e, iar textul scris pleacă.
      await last(tab).locator("[data-h-not]").first().click();
      await tab.click("#hTalk [data-h-fel$=':postare']");
      await quiet(tab);
      assert.match(await last(tab).innerText(), /Am înțeles: postare/);
      assert.equal((await talk(tab))[0].scris, undefined);
      await done(tab);
    },
  );
  check(
    "acasă, un text cerut: rămas pe drum e bun de folosit, iar „Continuă” cere doar restul",
    async () => {
      for (const [mode, note, did, left] of [
        ["omfail", /limita[^]*n-a fost ales orb/, 3, ["ales orb", "final"]],
        ["finalfail", /neascuțit/, 4, ["final"]],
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
      assert.deepEqual((await steps(tab)).slice(before), ["legi", "variante", "ales orb", "final"]);
      assert.match((await prompts(tab)).at(-1), /cerut de autor: mesaj pe grupul blocului, pentru/);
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
    assert.deepEqual(await steps(again), ["ales orb", "final"]);
    assert.match(await last(again).innerText(), /Încape și un pulover/);
    await done(again);
  });
  check("acasă: ce se întâmplă în capul omului se spune pe clipe, în ordine", async () => {
    const tab = await open("?ms=5#");
    await say(tab, "Ce se întâmplă în capul omului când citește: Rucsac, 119 lei, livrarea 19?");
    // Textul din întrebare nu pornește un filtru, iar răspunsul face două cereri, ca oricare altul.
    assert.deepEqual(await steps(tab), ["legi", "răspuns"]);
    const text = await last(tab).innerText(),
      at = [
        "Trece mai departe după o clipă",
        "Ochiul:",
        "Ce înțelege:",
        "De ce rămâne sau pleacă:",
        "Ce schimbi:",
        "Cât de sigur:",
        "Pe ce se sprijină",
      ].map((part) => text.indexOf(part));
    assert.ok(
      at.every((x, i) => x > (at[i - 1] ?? -1)),
      at.join(),
    );
    // Lângă numărul legii scrie și cât de sigură e.
    assert.match(text, /cel mai mare lucru\s1 (?:ține în studii|ajută puțin)/);
    await tab.setInputFiles("#hFile", await picture(tab));
    await tab.waitForSelector("#hThumbs img");
    await say(tab, "ce simte omul când vede poza asta, ce se întâmplă în capul lui?");
    assert.deepEqual((await steps(tab)).slice(2), ["legi", "răspuns"]);
    assert.equal(await tab.evaluate(() => window.__CALLS.at(-1).imgs), 1);
    assert.match(await last(tab).innerText(), /Ochiul:[^]*Ce schimbi:/);
    await done(tab);
  });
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
        [
          "Faci varianta finală a textului",
          { ...one, face: x, lipsesc: [x], cap: [{ moment: "opreste", nou: x }] },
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
