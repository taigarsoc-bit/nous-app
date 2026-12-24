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
    "clip scurt: rezultatul întreg începe cu ce ia omul; scorul, regulile și cifrele stau strânse",
    async () => {
      const first = await open("?ms=5");
      await analyse(first, "clip", "Frunza", clip);
      const db = await first.evaluate(() => window.__DB);
      await first.close();
      const tab = await open("?ms=5", true, { db });
      await tab.waitForSelector("#resCard [data-fold=psych]");
      const seen = await tab.innerText("#resCard");
      assert.match(
        seen,
        /Varianta nouă[^]*Ce face creierul[^]*Ce mai rămâne de văzut[^]*Psihologia/,
      );
      assert.match(seen, /Psihologia, lege cu lege\s+\d+ lucrează/);
      assert.doesNotMatch(seen, /din \d+ reguli|\brho\b|[Pp]onderi|[Pp]anel/);
      assert.equal(await tab.locator("#resCard details.fold[open]").count(), 0);
      // Ce ține doar de textul vechi stă într-un singur loc, cu scorul și regulile lui.
      await tab.click("#resCard [data-fold=acum] > summary");
      assert.match(
        await tab.innerText("#resCard [data-fold=acum]"),
        /Dacă păstrezi [^]*reguli trecute/,
      );
      await done(tab);
    },
  );
  check(
    "clip scurt: întâi varianta, apoi cine a ales-o și ce se întâmplă în capul lui",
    async () => {
      const tab = await open("?ms=5");
      await analyse(tab, "clip", "Frunza", clip);
      assert.deepEqual(await failed(tab, "clips"), []);
      const seen = await tab.innerText("#sec-rewrite");
      assert.match(
        seen,
        /^Ideea: Pomul își lasă frunzele[^]*Tragi de o frunză galbenă și îți rămâne în mână\. Zici că e vântul\. Pomul își păstrează apa\.\n[^]*N-ai scris asta, deci confirmă tu: „Pomul își păstrează apa”\. E marcat și în text\.[^]*De lămurit înainte să filmezi\s+Spui „se pregătește de iarnă”[^]*Ce se vede\s+Început:[^\n]*Pe ecran: „Toamna, în parc”\n[^]*Cinci oameni închipuiți de AI au citit trei variante, fără să știe care e a ta\. Patru au ales-o pe asta\. I-a oprit: „mâna care trage de frunză”\. Doi dintre ei au zis: [^\n]*Apoi am schimbat doar câteva locuri\.[^]*Ce face creierul, secundă cu secundă[^]*După ce trece mai departe îi rămâne: „o întrebare de la școală”\. Cu varianta nouă: „pomul care strânge apă”\.[^]*„Știi de ce cade frunza\?”, secunda 1\s+Aude o întrebare, fiindcă e prima vorbă\.\s+Legea: [^\n]*\s+Ca să ajungă la el: se uită după frunza lui\.[^]*Și mai tare, dacă e adevărat[^]*Cum îl cheamă pe pădurar\?/,
      );
      assert.doesNotMatch(seen, /Un cadru fără loc|nu o publica/i);
      // O cifră inventată nu trece nici pe ecran, nici la ultima mână.
      assert.doesNotMatch(await texts(tab), /700 de lei|9\.000/);
      // În text e marcat doar rândul pe care îl confirmă el.
      assert.deepEqual(await tab.locator("#sec-rewrite .newscript mark").allInnerTexts(), [
        "Pomul își păstrează apa.",
      ]);
      // Varianta cu o cifră inventată n-a intrat la alegere, iar pagina spune de ce.
      assert.match(await texts(tab), /O variantă n-a intrat la alegere: aducea cifra 4\.000/);
      // Cea aleasă se vede și cum era înainte de ultima mână.
      assert.match(
        await texts(tab),
        /Celelalte variante \(2\)[^]*Cea aleasă, cum era înainte de ultima mână\.[^]*ca să-și păstreze apa\./,
      );
      // Legea se deschide din rândul ei.
      const law = tab.locator("#sec-rewrite a[href^='#lege-']").first();
      assert.ok(await law.innerText());
      const R = await saved(tab);
      assert.deepEqual([R.omul.win, R.omul.n, R.alts.length, R.cap], ["nou", 3, 1, null]);
      assert.deepEqual(
        [R.fisa.lege, R.fisa.pasi.filter(Boolean).length, R.fisa.bun.length],
        ["gol-curiozitate", 1, 1],
      );
      assert.deepEqual([R.omul.first, R.omul.of, R.omul.zis.length, R.due], [4, 5, 4, ""]);
      assert.ok(R.idea && R.om && R.own.cadru && R.hits.length === 1 && R.changed.length === 1);
      // Câte cereri scrie că face, atâtea face; la o poveste, variantele se cer o singură dată, deci una mai puțin.
      const [, note] = /cam (\d+) (?:de )?cereri pe clip/.exec(
        await tab.evaluate(() => document.querySelector("[data-fmt=clip].cx").textContent),
      );
      assert.equal(await tab.evaluate(() => window.__CALLS.length), Number(note) - 1);
      await done(tab);
    },
  );
  check("clip scurt: la un „cum se face”, variantele vin din două cereri", async () => {
    const tab = await open("?ms=5");
    await tab.evaluate(() => (document.querySelector("#newBox").open = true));
    await tab.selectOption("#nKind", "educativ");
    await analyse(tab, "clip", "Frunza", clip);
    assert.deepEqual(await failed(tab, "clips"), []);
    assert.match(await texts(tab), /au citit cinci variante[^]*Celelalte variante \(4\)/);
    const [, note] = /cam (\d+) (?:de )?cereri pe clip/.exec(
      await tab.evaluate(() => document.querySelector("[data-fmt=clip].cx").textContent),
    );
    assert.equal(await tab.evaluate(() => window.__CALLS.length), Number(note));
    await done(tab);
  });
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
    // Fișa explică varianta de filmat, deci nu se cere cât ea lipsește.
    assert.deepEqual(await asked(tab), ["Ești omul", "Faci varianta", "Ești un"]);
    assert.match(await tab.innerText("#sec-rewrite"), /E varianta aleasă; ultima mână/);
    assert.match(await tab.innerText("[data-rerun=failed]"), /: varianta de filmat$/);
    await tab.evaluate(() => (window.__ANSWER = null));
    await again(tab, "failed");
    assert.deepEqual(await asked(tab), ["Faci varianta", "Ești un", "Stai lângă"]);
    assert.match(await tab.innerText("#sec-rewrite"), /Pomul își păstrează apa\./);
    assert.deepEqual(await failed(tab, "clips"), []);
    assert.equal(await tab.locator("[data-rerun=failed]").count(), 0);
    // Deschisă din nou, din ce s-a salvat peste încercările dinainte, tot întreagă e.
    const db = await tab.evaluate(() => window.__DB);
    await done(tab);
    const later = await open("?ms=5", true, { db });
    assert.doesNotMatch(await later.innerText("#sec-rewrite"), /ultima mână n-a|încă n-a ales/);
    assert.equal(await later.locator("[data-rerun=failed]").count(), 0);
    await done(later);
  });
  check(
    "clip scurt: la limita lui Claude rămâne ce e bun, iar restul se cere mai târziu",
    async () => {
      const tab = await open("?ms=5");
      await answer(tab, "Ești omul de mai jos", { code: "rate_limited" });
      await analyse(tab, "clip", "Frunza", clip);
      assert.match(
        await tab.innerText("#sec-rewrite"),
        /Tragi de o frunză galbenă[^]*E prima dintre variantele noi; încă n-a ales nimeni/,
      );
      // După limită nu mai pleacă nimic, nici pentru oamenii simulați.
      const heads = await asked(tab);
      assert.deepEqual(heads.slice(-2), ["Ești omul", "Ești omul"]);
      await tab.evaluate(() => (window.__ANSWER = null));
      await again(tab, "failed");
      assert.deepEqual(await failed(tab, "clips"), []);
      assert.deepEqual((await asked(tab)).slice(0, 3), ["Ești omul", "Faci varianta", "Ești un"]);
      assert.match(await tab.innerText("#sec-rewrite"), /Patru au ales-o pe asta/);
      await done(tab);
    },
  );
  check("clip scurt: când câștigă textul omului, pagina i-o spune și i-l lasă", async () => {
    const tab = await open("?ms=5");
    await tab.evaluate(() => {
      window.__ANSWER = (p) => {
        if (!p.startsWith("Ești omul de mai jos")) return undefined;
        const mine = /litera="(\w)">\n[^<]*Un pădurar mi-a arătat asta/.exec(p)[1],
          rest = "ABC".replace(mine, "");
        return {
          cinci: [1, 2, 3, 4, 5].map((om) => ({
            om,
            ordine: om < 4 ? mine + rest : rest + mine,
            fiindca: om === 1 ? "Așa zicea și bunicul." : "",
          })),
          castiga: mine,
          cat: "putin",
          oprit: "„Zicea: „Lasă frunza.” Așa zic și eu.” Exact ca bunicul.",
        };
      };
    });
    await analyse(tab, "clip", "Frunza", clip);
    const seen = await tab.innerText("#sec-rewrite");
    assert.match(
      seen,
      /Trei au ales-o pe a ta\. I-a oprit: „Zicea: „Lasă frunza\.” Așa zic și eu\.” Unul a zis: „Așa zicea și bunicul”\. Am schimbat ce e marcat; restul a rămas cuvânt cu cuvânt\./,
    );
    // Din ce l-a oprit rămân vorbele, nu și ce mai zice el după ele.
    assert.doesNotMatch(seen, /Exact ca bunicul/);
    // Textul e al lui, deci nu se compară cu el însuși.
    assert.doesNotMatch(seen, /Cu textul tău:/);
    // Un singur rând schimbat din cinci: aici semnul arată unde.
    assert.deepEqual(await tab.locator("#sec-rewrite .newscript mark").allInnerTexts(), [
      "Pomul își păstrează apa.",
    ]);
    assert.match(
      await tab.innerText("#sec-rewrite .newscript"),
      /^Știi de ce cade frunza\? Pomul se pregătește de iarnă\. Pomul își păstrează apa\. Un pădurar mi-a arătat asta\. Tu ai văzut\?$/,
    );
    assert.equal((await saved(tab)).omul.win, "autor");
    await done(tab);
  });
  check("clip lung: varianta e întreagă, iar ce a rămas pe dinafară se vede", async () => {
    const tab = await open("?ms=5");
    const long = Array.from(
      { length: 24 },
      (_, i) => `Toamna a ${i + 1}-a frunză cade din pom și ajunge pe pământul ud de lângă gard.`,
    ).join(" ");
    await tab.evaluate(() => {
      window.__ANSWER = (p) => {
        if (!p.startsWith("Ești omul de mai jos")) return undefined;
        const L = [...p.matchAll(/litera="(\w)">\n([^<]*)/g)].map((x) => ({ l: x[1], t: x[2] })),
          best = L.find((x) => /Tragi de o frunză/.test(x.t)).l,
          rest = L.map((x) => x.l).filter((l) => l !== best);
        return {
          cinci: [1, 2, 3, 4, 5].map((om) => ({ om, ordine: [best, ...rest].join("") })),
          castiga: best,
        };
      };
    });
    await analyse(tab, "clip", "Frunza", long);
    const man = await tab.evaluate(() =>
      window.__PROMPTS.find((p) => p.startsWith("Ești omul de mai jos")),
    );
    // Cei cinci aud tot textul autorului, nu doar marginile lui.
    assert.match(
      man,
      /SE AUDE ÎNTÂI: Toamna a 1-a[^\n]*\n[^]*?SE AUDE APOI: Toamna a 3-a[^\n]*a 24-a/,
    );
    const { items } = await saved(tab);
    assert.equal(items.length, 3);
    const all = await texts(tab);
    assert.match(all, /Toți au ales-o pe asta/);
    assert.match(all, /Ce a rămas pe dinafară din textul tău \(\d+\)[^]*Toamna a 12-a frunză/);
    assert.match(all, /Un clip ține o singură idee\. Cu astea poți face altul\./);
    await done(tab);
  });
  check("clip scurt: când toate variantele aduc ceva străin, rămâne textul omului", async () => {
    const tab = await open("?ms=5");
    const bad = (text) => ({ ideea: "x", lovituri: [], cadru: "x", proba: null, text });
    await answer(tab, "Scrii clipuri scurte", {
      variante: [bad("Cad 300 de frunze."), bad("Costă 90 de lei."), bad("Cad 300 de frunze azi.")],
    });
    await analyse(tab, "clip", "Frunza", clip);
    assert.deepEqual(await failed(tab, "clips"), []);
    assert.match(
      await tab.innerText("#sec-rewrite"),
      /Variantele scrise de la zero spuneau lucruri care nu sunt la tine \([^)]*300[^)]*\), deci n-au intrat\. Am lucrat direct pe textul tău\. Am schimbat ce e marcat; restul/,
    );
    await done(tab);
  });
  check("clip scurt: replicile unei scenete stau pe rânduri", async () => {
    const tab = await open("?ms=5");
    await tab.evaluate(() => {
      window.__ANSWER = (p) => {
        const hit = /^- (?:\[([a-z0-9-]+)\]|([a-z0-9-]+):) /m.exec(p)?.slice(1).find(Boolean),
          one = (text) => ({
            ideea: "Pomul nu știe glume.",
            lovituri: [hit],
            cadru: "Un pom.",
            text,
          });
        if (p.startsWith("Scrii clipuri scurte"))
          return {
            variante: [
              one(
                "— De ce cade frunza asta, bunicule? — I-a dat drumul pomul, ca să-și țină apa peste iarnă. — Și n-o doare? — Întreab-o tu, că e la picioarele tale.",
              ),
              one("— Pică frunza. — Las-o."),
            ],
          };
        if (p.startsWith("Faci varianta de filmat"))
          return { locuri: [], ideea: "Pomul nu știe glume." };
        return undefined;
      };
    });
    await analyse(tab, "clip", "Frunza", clip);
    assert.match(
      await tab.innerText("#sec-rewrite .newscript"),
      /^— De ce cade frunza asta, bunicule\?\n— I-a dat drumul[^\n]*\n— Și n-o doare\?\n— Întreab-o[^\n]*$/,
    );
    assert.match(
      await tab.evaluate(() => document.querySelector("#sec-rewrite").innerHTML),
      /<p>— Pică frunza\.<br>— Las-o\.<\/p>/,
    );
    await done(tab);
  });
  check("clip scurt: la o analiză cu pași vechi, o lege se spune o dată", async () => {
    const old = clipDoc();
    old.analysis.rewrite.cap = ["opreste", "ramane", "ramane"].map((m) => ({
      m,
      now: "Râde.",
      hit: "in-mijlocul-incurcaturii",
    }));
    const later = await open("?ms=5", true, { db: { clips: { [old.slug]: old } } });
    const seen = await texts(later);
    assert.equal(seen.match(/Cu varianta nouă: râde\./g).length, 3);
    assert.equal(seen.match(/Îi rămâne în cap/g).length, 1);
    assert.equal(seen.match(/Legea „/g).length, 1);
    await done(later);
  });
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
  // Pagina se închide cât un pas încă lucrează: se deschide alta, cu ce a apucat să ajungă în bază.
  const base = (tab) => tab.evaluate(() => JSON.parse(JSON.stringify(window.__DB)));
  const states = (doc) =>
    Object.entries(doc.analysis.state)
      .filter(([, x]) => x.s === "err")
      .map(([k]) => k);
  const start = async (tab, text = clip) => {
    await tab.evaluate(() => (document.querySelector("#newBox").open = true));
    await tab.fill("#nTitle", "Frunza");
    if (await tab.locator("#nDay").isVisible()) await tab.fill("#nDay", "2026-01-15");
    await tab.fill("#nScript", text);
    await tab.click("#bGo");
  };
  const stuck = (tab, head) =>
    tab.evaluate((begin) => {
      window.__ANSWER = (p) => (p.startsWith(begin) ? new Promise(() => {}) : undefined);
    }, head);
  check("clip scurt: închis pe drum, se reia de unde a rămas", async () => {
    for (const [head, due, first, seen] of [
      ["Ești un simulator de public", "", "Ești un", /Pomul își păstrează apa/],
      ["Ești omul de mai jos", "omul", "Ești omul", /încă n-a ales nimeni[^]*„Continuă analiza”/],
      ["Completezi fișa", null, "Completezi fișa", null],
    ]) {
      const tab = await open("?ms=5");
      await stuck(tab, head);
      await start(tab);
      await tab.waitForFunction(
        (begin) => window.__PROMPTS.some((p) => p.startsWith(begin)),
        head,
        { timeout: 20000 },
      );
      await tab.waitForTimeout(150);
      const db = await base(tab),
        [doc] = Object.values(db.clips);
      assert.equal(doc.analysis.partial, true, head);
      assert.equal(doc.raw, clip);
      if (due != null) assert.equal(doc.analysis.rewrite.due, due);
      await done(tab);
      const later = await open("?ms=5", true, { db });
      assert.match(await later.innerText("[data-rerun=failed]"), /^Continuă analiza: /);
      if (seen) assert.match(await later.innerText("#sec-rewrite"), seen);
      await again(later, "failed");
      assert.equal((await asked(later))[0], first);
      const [after] = Object.values((await base(later)).clips);
      assert.deepEqual([states(after), after.analysis.partial], [[], undefined], head);
      assert.equal(await later.locator("[data-rerun=failed]").count(), 0);
      await done(later);
    }
  });
  check(
    "clip scurt: închis în mijlocul unui pas, cererile deja plătite nu se mai fac",
    async () => {
      // [ce cerere nu mai vine, a câta de felul ei, câte de felul ei se cer la reluare]
      for (const [head, nth, left] of [
        ["Ești psiholog", 3, 1],
        ["Ești un simulator de public", 4, 2],
        ["Stai lângă", 1, 1],
      ]) {
        const tab = await open("?ms=5");
        await tab.evaluate(
          ([begin, n]) => {
            let k = 0;
            window.__ANSWER = (p) =>
              p.startsWith(begin) && ++k >= n ? new Promise(() => {}) : undefined;
          },
          [head, nth],
        );
        await start(tab);
        await tab.waitForFunction(
          ([begin, n]) => window.__PROMPTS.filter((p) => p.startsWith(begin)).length >= n,
          [head, nth],
          { timeout: 20000 },
        );
        await tab.waitForTimeout(250);
        const db = await base(tab),
          had = Object.values(db.clips)[0].analysis.rewrite?.items;
        await done(tab);
        const later = await open("?ms=5", true, { db });
        await again(later, "failed");
        const now = await later.evaluate(() => window.__PROMPTS.slice());
        assert.equal(now.filter((p) => p.startsWith(head)).length, left, head);
        if (had) {
          assert.ok(!now.some((p) => /^(?:Scrii clipuri|Faci varianta)/.test(p)), head);
          assert.deepEqual((await saved(later)).items, had);
        }
        const [after] = Object.values((await base(later)).clips);
        assert.deepEqual([states(after), after.analysis.partial], [[], undefined], head);
        await done(later);
      }
    },
  );
  check("clip scurt: titlul de deasupra textului spune de unde vine", async () => {
    const tab = await open("?ms=5");
    await analyse(tab, "clip", "Frunza", clip);
    const db = await base(tab);
    assert.match(await tab.innerText("[data-raw] summary"), /^Textul tău, așa cum l-ai pus$/);
    await done(tab);
    for (const [more, title] of [
      [{ scriptFrom: "vidIQ" }, /^Scriptul scos de Claude din descrierea vidIQ$/],
      [{ raw: undefined }, /^Textul tău, pe propoziții$/],
    ]) {
      const old = structuredClone(db);
      Object.assign(Object.values(old.clips)[0], more);
      const later = await open("?ms=5", true, { db: old });
      await later.evaluate(() => (document.querySelector("[data-raw]").open = true));
      assert.match(
        await later.evaluate(() => document.querySelector("[data-raw] summary").textContent),
        title,
      );
      await done(later);
    }
  });
  check("clip scurt: cifrele scrise de altcineva cât se lucrează rămân", async () => {
    const tab = await open("?ms=5");
    await tab.evaluate(() => {
      window.__ANSWER = (p) => {
        const [doc] = Object.values(window.__DB.clips || {});
        if (p.startsWith("Ești un simulator") && doc)
          Object.assign(doc, { real: { h48: { fy: 900 } }, lessons: { a: "b" } });
        return undefined;
      };
    });
    await analyse(tab, "clip", "Frunza", clip);
    const [doc] = Object.values((await base(tab)).clips);
    assert.deepEqual([doc.real, doc.lessons], [{ h48: { fy: 900 } }, { a: "b" }]);
    assert.deepEqual([states(doc), doc.analysis.partial], [[], undefined]);
    // Aceeași zi, același nume: cifrele și lecțiile trec la analiza nouă, iar cea dinainte se păstrează. Și cele scrise chiar cât
    // vine primul răspuns, înainte de prima salvare.
    const link = { url: "https://www.facebook.com/reel/1", platform: "facebook" };
    await tab.evaluate((l) => {
      window.__ANSWER = (p) => {
        if (p.startsWith("Completezi fișa"))
          Object.assign(Object.values(window.__DB.clips)[0], {
            real: { h48: { fy: 900 }, d7: { fy: 5000 } },
            links: [l],
          });
        return undefined;
      };
    }, link);
    await analyse(tab, "clip", "Frunza", clip);
    const db = await base(tab),
      [next] = Object.values(db.clips);
    assert.deepEqual(next.real, { h48: { fy: 900 }, d7: { fy: 5000 } });
    assert.deepEqual([next.lessons, next.links], [{ a: "b" }, [link]]);
    assert.equal(Object.values(db.analyses)[0].raw, clip);
    await done(tab);
  });
  check(
    "clip scurt: o salvare picată pe drum se spune, iar la sfârșit se mai încearcă",
    async () => {
      const tab = await open("?ms=5");
      await tab.evaluate(() => (window.__NOSAVE = (path) => path.startsWith("clips/")));
      await analyse(tab, "clip", "Frunza", clip);
      assert.match(await tab.innerText("#resCard [role=alert]"), /Nu s-a salvat: fără net/);
      await done(tab);
    },
  );
  check(
    "clip scurt: „Reia” cere doar ce lipsește; varianta gata rămâne cuvânt cu cuvânt",
    async () => {
      const tab = await open("?ms=5&sm=psyfail");
      await analyse(tab, "clip", "Frunza", clip);
      assert.deepEqual(await failed(tab, "clips"), ["psych"]);
      const had = (await saved(tab)).items;
      await asked(tab);
      await tab.evaluate(() => (window.__resume = true));
      await again(tab, "failed");
      assert.deepEqual(await asked(tab), ["Ești psiholog"]);
      assert.deepEqual(await failed(tab, "clips"), []);
      assert.deepEqual((await saved(tab)).items, had);
      await done(tab);
    },
  );
  check(
    "clip scurt: o problemă aflată abia acum, pe care o are și varianta nouă, o rescrie; cea dinainte rămâne",
    async () => {
      const tab = await open("?ms=5");
      const judge = (mine, fresh) =>
        tab.evaluate(
          ([a, b]) => {
            const all = (r) =>
              Object.fromEntries(
                ["g2", "g5", "g6", "g7", "g8", "g11", "g12", "g13"].map((k) => [
                  k,
                  { r: k === "g5" ? r : "DA", p: 1, de_ce: "x" },
                ]),
              );
            window.__ANSWER = (p) => {
              if (!p.startsWith("Ești un cititor atent de scripturi pentru clipuri"))
                return undefined;
              if (p.includes("TEXTUL AUTORULUI")) return { ...all(b), plus: [] };
              if (!a) throw { code: "upstream_error", message: "x" };
              return all(a);
            };
          },
          [mine, fresh],
        );
      await judge(null, "NU");
      await analyse(tab, "clip", "Frunza", clip);
      assert.deepEqual(await failed(tab, "clips"), ["judge"]);
      const had = (await saved(tab)).items.map((x) => x.s).join("\n");
      await asked(tab);
      await judge("NU", "DA");
      await again(tab, "failed");
      assert.deepEqual((await asked(tab)).slice(0, 2), ["Ești un", "Scrii clipuri"]);
      const R = await saved(tab);
      assert.deepEqual([R.earlier.length, R.earlier[0].t], [1, had]);
      assert.match(await texts(tab), /Varianta pe care o aveai înainte de asta\./);
      // Aceeași problemă, dar numai la textul vechi: nimic de rescris.
      await done(tab);
      const other = await open("?ms=5");
      await other.evaluate(() => {
        window.__ANSWER = (p) => {
          if (p.startsWith("Ești un cititor atent") && !p.includes("TEXTUL AUTORULUI"))
            throw { code: "upstream_error", message: "x" };
          return undefined;
        };
      });
      await analyse(other, "clip", "Frunza", clip);
      await asked(other);
      await other.evaluate(() => (window.__ANSWER = null));
      await again(other, "failed");
      assert.deepEqual(await asked(other), ["Ești un"]);
      await done(other);
    },
  );
  check(
    "clip scurt: ce n-a fost citit a doua oară se spune, iar „Reia” cere doar atât",
    async () => {
      const tab = await open("?ms=5");
      await tab.evaluate(() => {
        window.__ANSWER = (p) => {
          if (p.includes("TEXTUL AUTORULUI") || p.startsWith("Stai lângă"))
            throw { code: "upstream_error", message: "x" };
          return undefined;
        };
      });
      await analyse(tab, "clip", "Frunza", clip);
      assert.match(await tab.innerText("#sec-rewrite"), /N-am apucat să caut ce am pus în plus/);
      assert.match(
        await tab.innerText("[data-rerun=failed]"),
        /: a doua citire a variantei noi, de ce prinde varianta nouă$/,
      );
      await asked(tab);
      await tab.evaluate(() => (window.__ANSWER = null));
      await again(tab, "failed");
      assert.deepEqual((await asked(tab)).sort(), ["Ești un", "Stai lângă"].sort());
      assert.doesNotMatch(await tab.innerText("#sec-rewrite"), /N-am apucat/);
      assert.equal(await tab.locator("[data-rerun=failed]").count(), 0);
      // Și în bază lista de lipsuri e goală: deschisă din nou, nu mai cere nimic.
      const db = await base(tab);
      await done(tab);
      const later = await open("?ms=5", true, { db });
      assert.equal(await later.locator("[data-rerun=failed]").count(), 0);
      await done(later);
    },
  );
  check("clip scurt: numele, notele și textul întreg rămân ale omului", async () => {
    const tab = await open("?ms=5");
    const text =
      "Mama: De ce cade frunza?\nIon: Pomul se pregătește de iarnă.\n[pe ecran: Aleea 8, 45 lei]\nMama: Și nu-l doare?\nIon: Un pădurar mi-a arătat asta.";
    await tab.evaluate(() => {
      window.__ANSWER = (p) => {
        if (p.startsWith("Ești omul de mai jos")) {
          const L = [...p.matchAll(/litera="(\w)">\n([^<]*)/g)].map((x) => ({ l: x[1], t: x[2] })),
            best = L.find((x) => /Aleea 8, 45 lei/.test(x.t) && /Un pădurar/.test(x.t)).l,
            rest = L.map((x) => x.l).filter((l) => l !== best);
          return {
            cinci: [1, 2, 3, 4, 5].map((om) => ({ om, ordine: [best, ...rest].join("") })),
            castiga: best,
          };
        }
        if (p.startsWith("Faci varianta de filmat")) return { locuri: [], ideea: "x" };
        return undefined;
      };
    });
    await analyse(tab, "clip", "Frunza", text);
    const doc = await tab.evaluate(() => Object.values(window.__DB.clips)[0]);
    assert.deepEqual([doc.raw, doc.by], [text, ["Mama", "Ion", "Mama", "Ion"]]);
    assert.match(
      await tab.innerText("#sec-rewrite .newscript"),
      /^Mama: De ce cade frunza\?\nIon: Pomul se pregătește de iarnă\.\nMama: Și nu-l doare\?\nIon: Un pădurar/,
    );
    assert.equal(
      await tab.evaluate(() => document.querySelector("[data-raw] .newscript").textContent),
      text,
    );
    await tab.click("[data-use-rewrite]");
    assert.match(await tab.inputValue("#nScript"), /^Mama: De ce cade frunza\?\nIon: Pomul/);
    await done(tab);
  });
  check("clip scurt: sfaturile făcute deja în varianta nouă nu mai stau ca treabă", async () => {
    const tab = await open("?ms=5");
    const text = `Salut prieteni, bine ați revenit! ${clip}`;
    await answer(tab, "Ești editor de scripturi", {
      advice: [
        {
          rank: 1,
          what: "Taie salutul.",
          evidence: "practică",
          sentence: 1,
          original: "Salut prieteni, bine ați revenit!",
          why: "x",
        },
        {
          rank: 2,
          what: "Spune în ce lună cade.",
          evidence: "practică",
          sentence: 2,
          original: "Știi de ce cade frunza?",
          why: "x",
        },
      ],
    });
    await analyse(tab, "clip", "Frunza", text);
    const box = await tab.evaluate(() => {
      const e = document.querySelector("#sec-advice");
      return {
        head: e.previousElementSibling.textContent,
        open: [...e.children].map((x) => x.textContent),
      };
    });
    assert.equal(box.head, "Ce mai rămâne de văzut");
    assert.equal(box.open.length, 2);
    assert.match(
      box.open[0],
      /^1\. Spune în ce lună cade\.[^]*nu mai e la fel, dar uită-te și la asta/,
    );
    assert.match(
      box.open[1],
      /^Rezolvat deja în varianta nouă \(1\)Taie salutul\. „Salut prieteni, bine ați revenit!” nu mai e în text\./,
    );
    await done(tab);
  });
}
