// Deschiderea și finalul unui film lung, în browser: ce se vede, ce se copiază, ce se reia. Le rulează pagina.mjs.
import assert from "node:assert/strict";
import { filmDoc } from "./documente.mjs";
import { parseFilm } from "./incarca.mjs";

const NAME = "Lacul care a plecat";
const OLD = "Într-o dimineață, un sat întreg s-a trezit fără lac.";

export function filmCases({ check, open, done, again, failed, analyse, film }) {
  const saved = (tab) => tab.evaluate(() => Object.values(window.__DB.films)[0].analysis);
  const whole = (tab) => tab.evaluate(() => document.querySelector("#sec-open").textContent);
  /** Felul fiecărei cereri trimise de la ultima întrebare, după primele două vorbe. */
  const asked = (tab) =>
    tab.evaluate(() => window.__PROMPTS.splice(0).map((p) => p.split(" ").slice(0, 2).join(" ")));
  /** Ce s-ar fi copiat, fără să atingem memoria calculatorului. */
  const copied = async (tab, button) => {
    await tab.evaluate(() =>
      Object.defineProperty(navigator, "clipboard", {
        value: { writeText: async (text) => void (window.__COPIED = text) },
        configurable: true,
      }),
    );
    await button.click();
    return tab.evaluate(() => window.__COPIED);
  };
  const run = async (query) => {
    const tab = await open(query);
    await analyse(tab, "film", NAME, film);
    return tab;
  };

  check(
    "film lung: rezultatul întreg începe cu ce ia omul; scorul, regulile și cifrele stau strânse",
    async () => {
      const first = await open("?ms=5");
      await analyse(first, "film", NAME, film);
      const db = await first.evaluate(() => window.__DB);
      await first.close();
      const tab = await open("?ms=5", true, { db });
      await tab.waitForSelector("#resCard [data-fold=psych]");
      const seen = await tab.innerText("#resCard");
      assert.match(
        seen,
        /Deschiderea și finalul[^]*Ce face creierul[^]*Textul îmbunătățit[^]*Ce mai rămâne de văzut[^]*Psihologia/,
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
    "film lung: harta arată clipele foarte tari; una salvată înainte de ele se deschide la fel",
    async () => {
      const tab = await run("?ms=1");
      const map = await tab.textContent("#sec-map");
      assert.match(map, /Clipele foarte tari: sub ponton e numai nămol \(\d+:\d\d\); plugul cade/);
      assert.match(map, /▲ arată clipele foarte tari/);
      assert.match(await tab.textContent("#sec-yt"), /în descriere și în genericul de început/);
      const db = await tab.evaluate(() => window.__DB);
      await done(tab);
      const doc = Object.values(db.films)[0];
      delete doc.analysis.map.peaks;
      const old = await open("?ms=1", true, { db });
      await old.waitForSelector("#resCard #sec-map", { state: "attached" });
      const was = await old.textContent("#sec-map");
      assert.match(was, /Întrebarea care ține filmul/);
      assert.doesNotMatch(was, /foarte tari/);
      await done(old);
    },
  );
  check(
    "film lung: întâi deschiderea nouă, apoi cine a ales-o și ce se întâmplă în capul lui",
    async () => {
      const tab = await run("?ms=5");
      assert.deepEqual(await failed(tab, "films"), []);
      // Întâi ce ia: deschiderea nouă și textul întreg; apoi ce mai are de văzut. Scorul stă strâns, la textul de acum.
      const order = await tab.evaluate(() =>
        [...document.querySelectorAll("#resCard [id^=sec-]")].map((x) => x.id),
      );
      assert.deepEqual(order.slice(0, 3), ["sec-open", "sec-rewrite", "sec-advice"]);
      assert.ok(order.indexOf("sec-psych") < order.indexOf("sec-score"));
      const seen = await tab.innerText("#sec-open");
      assert.match(
        seen,
        /^(?:[^\n]*\n+)?Deschiderea\s+La cinci dimineața, Toma pune piciorul[^]*Unde dispare un lac într-o singură noapte\?\s+Ideea: Un om calcă pe ponton și sub el nu mai e lac\.\s+Un om închipuit de AI, care nu știa care e a ta, a ales din 3 deschideri\. A luat-o pe asta, clar\. L-a prins: vorba despre nămol\.\s+Față de a ta: Începe pe ponton, nu cu satul\.[^]*în locul primelor 12 propoziții \(0:00–[^]*Prima propoziție de după ea devine: „În satul acela, omul se numea Toma și păzea bărcile\.” Așa știe omul unde a ajuns\.\s+Scena asta revine la 0:\d\d\. Ca să nu se audă de două ori, acolo merge mai departe așa: „Așa a ajuns Toma pe pontonul acela\.”[^]*Finalul\s+Tu ce ai fi scris[^]*Din 3 finaluri, l-a luat pe ăsta, clar\.[^]*Ce face creierul, capitol cu capitol[^]*A doua zi îi rămâne: „o întrebare de la școală”\. Cu varianta nouă: „lacul dispărut peste noapte”\.[^]*Aude o întrebare, fiindcă e prima vorbă\.\s+Legea: [^\n]*\s+Ca să ajungă la el: calcă și el pe ponton, în gol\.[^]*Și mai tare, dacă e adevărat\s+ce scria pe coperta caietului <b>exact<\/b>/,
      );
      assert.equal(seen.match(/închipuit de AI/g).length, 1);
      // Varianta cu 312 oameni n-a intrat la alegere, iar pagina spune de ce.
      const all = await whole(tab);
      assert.match(all, /aducea o cifră care nu e în script \(312\)/);
      assert.match(all, /Rândul tău cel mai tare: „Dimineața, un copil a mers prin mijloc/);
      assert.match(all, /N-a crezut, la „Apa din fântâna ta[^”]*”: sună a sfat\./);
      assert.ok(await tab.locator("#sec-open a[href^='#lege-']").count());
      // Legea inventată de model nu apare nicăieri.
      assert.doesNotMatch(all, /inventat/);
      const text = await copied(tab, tab.locator("[data-copy-film=piece]").first());
      assert.match(text, /^La cinci dimineața[^]*noapte\?$/);
      const other = tab.locator("#sec-open details", { hasText: "Celelalte variante" });
      await other.evaluate((x) => (x.open = true));
      assert.match(await copied(tab, other.locator("button").first()), /^Dacă ai apă la fântână/);
      // Textul întreg începe cu deschiderea aleasă, se termină cu finalul ales și nu le mai schimbă nimeni.
      const plain = await copied(tab, tab.locator("[data-copy-film=text]"));
      assert.match(plain, /^LACUL CARE A PLECAT\s+La cinci dimineața, Toma pune piciorul/);
      assert.match(plain, /biserica pe roți\.$/);
      assert.ok(!plain.includes(OLD));
      // Scena de pe ponton se aude o singură dată: la locul ei, povestea merge mai departe.
      assert.equal(plain.match(/[Ss]ub el (?:e|era) numai nămol/g).length, 1);
      assert.match(
        plain,
        /În satul acela, omul se numea Toma[^]*Făceau un zgomot pe care nu-l mai auzise\. Așa a ajuns Toma pe pontonul acela\.\s+Toma a scris/,
      );
      await done(tab);
    },
  );
  check("film lung: câte cereri face și câte scrie că face", async () => {
    const tab = await run("?ms=5");
    const kinds = await asked(tab);
    assert.equal(
      kinds.filter((x) => /^(?:Scrii deschiderea|Ești omul|Duci la|Un film|Stai lângă)$/.test(x))
        .length,
      6,
    );
    // Filmul de probă are o singură bucată; unul de douăzeci de minute are patru, plus o verificare mai lungă.
    const [, note] = /cam (\d+) (?:de )?cereri la un film/.exec(
      await tab.evaluate(() => document.querySelector("[data-fmt=film].cx").textContent),
    );
    assert.ok(Math.abs(kinds.length + 4 - Number(note)) <= 1, `${kinds.length} față de ${note}`);
    await done(tab);
  });
  check("film lung: când câștigă textul autorului, rămâne al lui", async () => {
    const tab = await run("?ms=5&sm=omulmeu");
    const seen = await tab.innerText("#sec-open");
    assert.match(
      seen,
      /a ales din 3 deschideri\. A câștigat a ta, clar\. Am păstrat-o și am reparat doar ce l-a pierdut\./,
    );
    const R = (await saved(tab)).open;
    assert.deepEqual([R.omul.win, R.end.omul.win, R.alts.length], ["autor", "nou", 2]);
    await done(tab);
  });
  check(
    "film lung: reluarea alegerii cere doar alegerea, ce vine după ea și verificarea",
    async () => {
      const tab = await run("?ms=5&sm=omfail");
      assert.deepEqual(await failed(tab, "films"), ["open"]);
      // Prima variantă curată ține locul, iar pagina spune ce lipsește.
      const seen = await tab.innerText("#sec-open");
      assert.match(seen, /Nu e totul gata: lipsește alegerea la deschidere și la final/);
      assert.match(seen, /Ai aici prima variantă curată: alegerea n-a venit\./);
      assert.match(
        await tab.locator("[data-rerun=failed]").first().innerText(),
        /alegerea la deschidere și la final/,
      );
      await tab.evaluate(() => (window.__resume = true));
      await asked(tab);
      await again(tab, "failed");
      assert.deepEqual((await asked(tab)).sort(), [
        "Duci la",
        "Ești omul",
        "Ești omul",
        "Ești redactor",
        "Stai lângă",
        "Un film",
      ]);
      assert.deepEqual(await failed(tab, "films"), []);
      assert.match(await tab.innerText("#sec-open"), /A luat-o pe asta, clar\./);
      assert.equal((await saved(tab)).open.main.k, 1);
      await done(tab);
    },
  );
  check(
    "film lung: dacă deschiderea aleasă schimba un fapt, pagina spune ce ai în loc",
    async () => {
      const tab = await open("?ms=5");
      // Al doilea Claude respinge varianta finală și pe cea din care a pornit; pe celelalte le lasă.
      await tab.evaluate(() => {
        window.__ANSWER = (p) => {
          if (!p.startsWith("Ești redactor de fapte")) return undefined;
          const rows = [...p.matchAll(/^(\d+)\. \[([^\]]+)\]/gm)],
            bad = rows.filter((row) => row[2] === "deschidere nouă").slice(0, 2);
          return rows
            .map((row) => ({
              i: +row[1],
              v: bad.includes(row) ? "altfel" : "la fel",
              de_ce: "altă oră",
            }))
            .map((row) => JSON.stringify(row))
            .join("\n");
        };
      });
      await analyse(tab, "film", NAME, film);
      const seen = await tab.innerText("#sec-open");
      assert.match(
        seen,
        /^Deschiderea\s+Dacă ai apă la fântână[^]*A luat alta, clar\. Aceea schimba un fapt \(altă oră\), deci ai aici altă variantă, cu faptele la locul lor\./,
      );
      // Ce se spunea despre textul căzut a dispărut odată cu el.
      assert.doesNotMatch(seen, /Față de a ta/);
      /* fișa nu mai citează rândul căzut */
      assert.equal((await saved(tab)).open.fisa.prinde, undefined);
      assert.deepEqual(await failed(tab, "films"), []);
      await done(tab);
    },
  );
  check("film lung: când câștigă filmul fără salut, începe cu vorbele autorului", async () => {
    const tab = await open("?ms=5");
    await tab.evaluate(() => {
      window.__ANSWER = (p) => {
        if (!/^Ești omul de mai jos[^]*primele 45 de secunde ale filmului/.test(p))
          return undefined;
        const [, castiga] = p.match(/<varianta litera="(\w)">\nOmul se numea Toma/);
        return { castiga, cat: "clar", oprit: "barca legată" };
      };
    });
    const hello =
      "Bună ziua și bun venit pe canal! Azi vorbim despre un lac care a plecat. Sper să vă placă.";
    await analyse(tab, "film", NAME, film.replace(/^[^]*?(?=CINE A VĂZUT)/, `${hello}\n\n`));
    const seen = await tab.innerText("#sec-open");
    assert.match(
      seen,
      /Deschiderea\s+Omul se numea Toma și păzea bărcile\.[^]*Ideea: Fără salut, direct cu vorbele tale\.[^]*A luat-o pe asta, clar\. L-a prins: barca legată\.\s+Față de a ta: Salutul și anunțul au ieșit\.[^]*primele 3 propoziții au ieșit \(0:00–0:0\d\), iar filmul începe de aici\./,
    );
    const plain = await copied(tab, tab.locator("[data-copy-film=text]"));
    assert.match(plain, /^CINE A VĂZUT ULTIMUL APA\?\s+Omul se numea Toma/);
    assert.ok(!plain.includes("Bună ziua"));
    assert.deepEqual(await failed(tab, "films"), []);
    await done(tab);
  });
  check("film lung: o analiză veche, fără deschidere, arată ca înainte", async () => {
    const doc = filmDoc(),
      tab = await open("?ms=5", true, { db: { films: { [doc.slug]: doc } } });
    assert.match(await tab.innerText("#sec-rewrite"), /Bărcile zăceau pe nămol/);
    assert.equal(await tab.locator("#sec-open").count(), 0);
    assert.equal(await tab.locator("[data-rerun=failed]").count(), 0);
    await done(tab);
  });
  check(
    "film lung: fișa care n-a venit se cere singură, iar ce lipsea nu mai rămâne în bază",
    async () => {
      const tab = await open("?ms=5");
      await tab.evaluate(() => {
        window.__ANSWER = (p) => {
          if (p.startsWith("Stai lângă cineva care a făcut filmul"))
            throw { code: "upstream_error", message: "x" };
          return undefined;
        };
      });
      await analyse(tab, "film", NAME, film);
      assert.deepEqual(await failed(tab, "films"), ["open"]);
      assert.match(await tab.innerText("[data-rerun=failed]"), /: de ce prinde textul nou$/);
      const had = (await saved(tab)).open.main.t;
      await asked(tab);
      await tab.evaluate(() => (window.__ANSWER = null));
      await again(tab, "failed");
      assert.deepEqual(await asked(tab), ["Stai lângă"]);
      const A = await saved(tab);
      assert.deepEqual([A.open.main.t, A.open.lack, A.state.open.s], [had, undefined, "ok"]);
      assert.ok(A.open.fisa.prinde);
      assert.equal(await tab.locator("[data-rerun=failed]").count(), 0);
      await done(tab);
    },
  );
  check(
    "film lung: închis cât vine explicația deschiderii, se cere doar ea; cifrele scrise între timp rămân",
    async () => {
      const tab = await open("?ms=5"),
        head = "Stai lângă cineva care a făcut filmul",
        real = { ctr: 4.2 };
      await tab.evaluate(
        ([begin, r]) => {
          window.__ANSWER = (p) => {
            const [doc] = Object.values(window.__DB.films || {});
            if (p.startsWith("Ești psiholog") && doc) doc.real = r;
            return p.startsWith(begin) ? new Promise(() => {}) : undefined;
          };
        },
        [head, real],
      );
      await tab.evaluate(() => (document.querySelector("#newBox").open = true));
      await tab.locator(".seg label").nth(1).click();
      await tab.fill("#nTitle", NAME);
      if (await tab.locator("#nDay").isVisible()) await tab.fill("#nDay", "2026-01-15");
      await tab.fill("#nScript", film);
      await tab.click("#bGo");
      await tab.waitForFunction(
        (begin) => window.__PROMPTS.some((p) => p.startsWith(begin)),
        head,
        { timeout: 30000 },
      );
      await tab.waitForTimeout(150);
      const db = await tab.evaluate(() => JSON.parse(JSON.stringify(window.__DB))),
        [doc] = Object.values(db.films);
      await tab.close();
      assert.deepEqual(doc.real, real);
      assert.deepEqual(doc.analysis.open.lack, ["de ce prinde textul nou"]);
      const later = await open("?ms=5", true, { db });
      await again(later, "failed");
      const now = await later.evaluate(() => window.__PROMPTS.slice());
      assert.ok(now[0].startsWith(head), now[0].slice(0, 80));
      const A = await saved(later);
      assert.deepEqual([A.open.main.t, A.partial], [doc.analysis.open.main.t, undefined]);
      assert.ok(A.open.fisa.prinde);
      assert.deepEqual(await failed(later, "films"), []);
      await done(later);
    },
  );
  check("film lung: după „Continuă analiza”, filmul nu mai apare oprit la jumătate", async () => {
    const tab = await open("?ms=5");
    await tab.evaluate(() => {
      window.__ANSWER = (p) =>
        p.startsWith("Ești un simulator") || p.includes("simulator de public")
          ? new Promise(() => {})
          : undefined;
    });
    await tab.evaluate(() => (document.querySelector("#newBox").open = true));
    await tab.locator(".seg label").nth(1).click();
    await tab.fill("#nTitle", NAME);
    if (await tab.locator("#nDay").isVisible()) await tab.fill("#nDay", "2026-01-15");
    await tab.fill("#nScript", film);
    await tab.click("#bGo");
    await tab.waitForFunction(
      () => window.__PROMPTS.some((p) => p.includes("simulator de public")),
      null,
      { timeout: 30000 },
    );
    await tab.waitForTimeout(150);
    const db = await tab.evaluate(() => JSON.parse(JSON.stringify(window.__DB)));
    await tab.close();
    const later = await open("?ms=5", true, { db });
    assert.match(await later.innerText("[data-rerun=failed]"), /^Continuă analiza: /);
    await again(later, "failed");
    assert.equal((await saved(later)).partial, undefined);
    assert.equal(await later.locator("[data-rerun=failed]").count(), 0);
    await done(later);
  });
  check("film lung: un sfat nu trece drept rezolvat fiindcă propoziția sună altfel", async () => {
    const tab = await run("?ms=5"),
      db = await tab.evaluate(() => JSON.parse(JSON.stringify(window.__DB))),
      [doc] = Object.values(db.films);
    await done(tab);
    const gone = "Ține minte caietul.",
      at = parseFilm(film).sents.indexOf(gone) + 1;
    doc.analysis.rewrite.edits = [{ op: "taie", a: at, b: at, w: "x", k: 1 }];
    const tip = (rank, what, sentence, original) => ({
      ...{ rank, what, sentence, original },
      ...{ evidence: "practică", rewrite: null, why: "x" },
    });
    doc.analysis.advice = [
      tip(1, "Taie recapitularea.", at, gone),
      tip(2, "Spune și unde s-a întâmplat.", 1, OLD),
      tip(3, "Taie și rândul cu satul.", 1, OLD),
    ];
    const later = await open("?ms=5", true, { db }),
      seen = await later.evaluate(() => document.querySelector("#sec-advice").textContent);
    // Rândul 1 a fost înlocuit de deschidere: nu mai e la fel, dar unde s-a întâmplat tot nu se spune.
    assert.match(
      seen,
      /^1\. Spune și unde s-a întâmplat\.practicăpropoziția nu mai e la fel în textul nou, dar uită-te și la asta/,
    );
    assert.doesNotMatch(seen, /e schimbată în textul nou/);
    // Cel tăiat cu adevărat e făcut și stă strâns, cu dovada lângă el.
    assert.match(
      seen,
      /Rezolvat deja în textul nou \(\d\)Taie recapitularea\. „[^”]+” nu mai e în text\./,
    );
    await done(later);
  });
}
