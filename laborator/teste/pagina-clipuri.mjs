// Clipurile scurte în browser: varianta nouă, alegerea oarbă și reluarea. Le rulează pagina.mjs.
import assert from "node:assert/strict";
import { clipDoc } from "./documente.mjs";

export function clipCases({ check, open, done, again, failed, analyse, clip }) {
  const saved = (tab) => tab.evaluate(() => Object.values(window.__DB.clips)[0].analysis.rewrite);
  const asked = (tab) =>
    tab.evaluate(() => window.__PROMPTS.splice(0).map((p) => p.split(" ").slice(0, 2).join(" ")));
  // Un răspuns care pică sau e altul, pentru întrebările care încep așa.
  const answer = (tab, start, value) =>
    tab.evaluate(
      ([head, v]) => {
        window.__ANSWER = (p) => {
          if (!p.startsWith(head)) return undefined;
          if (v?.code) throw v;
          return v;
        };
      },
      [start, value],
    );
  const texts = (tab) => tab.evaluate(() => document.querySelector("#sec-rewrite").textContent);

  check(
    "clip scurt: întâi varianta, apoi cine a ales-o și ce se întâmplă în capul lui",
    async () => {
      const tab = await open("?ms=5");
      await analyse(tab, "clip", "Frunza", clip);
      assert.deepEqual(await failed(tab, "clips"), []);
      const seen = await tab.innerText("#sec-rewrite");
      assert.match(
        seen,
        /^Ideea: Pomul își lasă frunzele[^]*Știi de ce cade frunza\? Pomul își păstrează apa\.[^]*Ce se vede[^]*Început:[^]*Un om închipuit de AI, care nu știa care text e al tău, a citit 3 variante[^]*Ce se întâmplă în capul lui[^]*Îl oprește[^]*Cu textul tău: aude o întrebare[^]*Îi rămâne în cap[^]*Și mai tare, dacă e adevărat[^]*Cum îl cheamă pe pădurar\?[^]*N-ai scris asta, deci confirmă tu: „Pomul își păstrează apa”/,
      );
      assert.doesNotMatch(seen, /Un cadru fără loc|nu o publica/i);
      // Varianta cu o cifră inventată n-a intrat la alegere, iar pagina spune de ce.
      assert.match(await texts(tab), /O variantă n-a intrat la alegere: aducea cifra 4\.000/);
      // Legea se deschide din rândul ei.
      const law = tab.locator("#sec-rewrite a[href^='#lege-']").first();
      assert.ok(await law.innerText());
      const R = await saved(tab);
      assert.deepEqual([R.omul.win, R.omul.n, R.alts.length, R.cap.length], ["nou", 3, 1, 2]);
      assert.ok(R.idea && R.om && R.own.cadru && R.hits.length === 1 && R.changed.length === 1);
      // Câte cereri scrie că face, atâtea face.
      const [, note] = /cam (\d+) (?:de )?cereri pe clip/.exec(
        await tab.evaluate(() => document.querySelector("[data-fmt=clip].cx").textContent),
      );
      assert.equal(await tab.evaluate(() => window.__CALLS.length), Number(note));
      await done(tab);
    },
  );
  check("clip scurt: ce lipsește din varianta nouă se cere din nou, fără restul", async () => {
    const tab = await open("?ms=5");
    const down = { code: "upstream_error", message: "x" };
    await answer(tab, "Ești omul de mai jos", down);
    await analyse(tab, "clip", "Frunza", clip);
    assert.deepEqual(await failed(tab, "clips"), ["rewrite"]);
    // Rămâne prima variantă curată, spusă ca atare.
    assert.match(
      await tab.innerText("#sec-rewrite"),
      /Tragi de o frunză galbenă[^]*încă n-a ales nimeni/,
    );
    assert.match(await tab.innerText("[data-rerun=failed]"), /: alegerea și varianta de filmat$/);
    await asked(tab);
    await answer(tab, "Faci varianta de filmat", down);
    await again(tab, "failed");
    assert.deepEqual(await asked(tab), ["Ești omul", "Faci varianta", "Ești un"]);
    assert.match(await tab.innerText("#sec-rewrite"), /E varianta aleasă; ultima mână/);
    assert.match(await tab.innerText("[data-rerun=failed]"), /: varianta de filmat$/);
    await tab.evaluate(() => (window.__ANSWER = null));
    await again(tab, "failed");
    assert.deepEqual(await asked(tab), ["Faci varianta", "Ești un"]);
    assert.match(await tab.innerText("#sec-rewrite"), /Pomul își păstrează apa\./);
    assert.deepEqual(await failed(tab, "clips"), []);
    assert.equal(await tab.locator("[data-rerun=failed]").count(), 0);
    await done(tab);
  });
  check("clip scurt: când câștigă textul omului, pagina i-o spune și i-l lasă", async () => {
    const tab = await open("?ms=5");
    await tab.evaluate(() => {
      window.__ANSWER = (p) =>
        p.startsWith("Ești omul de mai jos")
          ? {
              castiga: /litera="(\w)">\n[^<]*Un pădurar mi-a arătat asta/.exec(p)[1],
              cat: "putin",
              oprit: "„Zicea: „Lasă frunza.” Așa zic și eu.” Exact ca bunicul.",
            }
          : undefined;
    });
    await analyse(tab, "clip", "Frunza", clip);
    const seen = await tab.innerText("#sec-rewrite");
    assert.match(
      seen,
      /L-a ales pe al tău, la mică diferență\. L-am păstrat și am schimbat doar rândurile marcate\. L-a oprit: „Zicea: „Lasă frunza\.” Așa zic și eu\.”/,
    );
    // Din ce l-a oprit rămân vorbele, nu și ce mai zice el după ele.
    assert.doesNotMatch(seen, /Exact ca bunicul/);
    // Un singur rând schimbat din două: aici semnul arată unde.
    assert.equal(await tab.locator("#sec-rewrite .newscript mark").count(), 1);
    assert.equal((await saved(tab)).omul.win, "autor");
    await done(tab);
  });
  check(
    "clip lung: la alegere intră începutul și sfârșitul, iar mijlocul nu se pierde",
    async () => {
      const tab = await open("?ms=5");
      const long = Array.from(
        { length: 24 },
        (_, i) => `Toamna a ${i + 1}-a frunză cade din pom și ajunge pe pământul ud de lângă gard.`,
      ).join(" ");
      await tab.evaluate(() => {
        window.__ANSWER = (p) => {
          if (p.startsWith("Faci varianta de filmat"))
            throw { code: "upstream_error", message: "x" };
          if (p.startsWith("Ești omul de mai jos"))
            return { castiga: /litera="(\w)">\n[^<]*Tragi de o frunză/.exec(p)[1], cat: "clar" };
          return undefined;
        };
      });
      await analyse(tab, "clip", "Frunza", long);
      const man = await tab.evaluate(() =>
        window.__PROMPTS.find((p) => p.startsWith("Ești omul de mai jos")),
      );
      assert.match(
        man,
        /SE AUDE ÎNTÂI: Toamna a 1-a[^\n]*\n[^]*?SE AUDE APOI: Toamna a 3-a[^\n]*\nSE AUDE LA SFÂRȘIT: Toamna a 22-a/,
      );
      assert.doesNotMatch(man, /a 12-a frunză/);
      const { items } = await saved(tab);
      assert.match(items[0].s, /^Tragi de o frunză/);
      assert.ok(items.some((x) => /a 12-a frunză/.test(x.s) && !x.schimbat));
      assert.equal(items.at(-1).s, "E închis.");
      await done(tab);
    },
  );
  check("clip scurt: o analiză de dinainte de alegerea oarbă se arată cum era", async () => {
    const old = clipDoc();
    const tab = await open("?ms=5", true, { db: { clips: { [old.slug]: old } } });
    const seen = await tab.innerText("#sec-rewrite");
    assert.match(seen, /^Rescris de Claude cu regulile generale[^]*Știi de ce cade frunza\?/);
    assert.match(seen, /Ce s-a schimbat\s+Am scos salutul/);
    assert.doesNotMatch(seen, /Ideea:|închipuit|în capul lui|Celelalte variante/);
    assert.equal(await tab.locator("#sec-rewrite mark").count(), 2);
    await done(tab);
  });
}
