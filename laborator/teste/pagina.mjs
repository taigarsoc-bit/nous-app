// Rulează pagina într-un browser adevărat, cu un Claude și o bază de date de probă (claude-de-proba.js).
// Are nevoie de Playwright și Chromium. Rulare: node laborator/teste/pagina.mjs
import assert from "node:assert/strict";
import fs from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import { outputs } from "../construieste.mjs";
import { homeCases } from "./pagina-acasa.mjs";
import { filmCases } from "./pagina-filme.mjs";
import { appCases } from "./pagina-aplicatie.mjs";
import { clipCases } from "./pagina-clipuri.mjs";
import { adCases } from "./pagina-reclame.mjs";
import { writeCases } from "./pagina-scris.mjs";

// Playwright poate fi instalat global, nu în proiect; de aceea îl caută ca un modul vechi.
const { chromium } = createRequire(import.meta.url)("playwright");
const at = (...parts) => path.join(import.meta.dirname, ...parts);
const files = await outputs();
const page = files["laborator/gata/index.html"];
const inNous = files["public/laborator/index.html"];
const atlas = files["laborator/gata/nous_atlas.json"];
const fake = fs.readFileSync(at("claude-de-proba.js"), "utf8");
const film = fs.readFileSync(at("film-de-proba.txt"), "utf8");
const html = (extra) =>
  `<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>[hidden]{display:none!important}</style><body>${extra}${page}</body>`;
const clip =
  "Știi de ce cade frunza? Pomul se pregătește de iarnă. Așa își păstrează apa. Un pădurar mi-a arătat asta. Tu ai văzut?";

async function main() {
  // Dacă Playwright n-are browserul lui, îl folosește pe cel instalat pe mașină (CHROMIUM=cale).
  const browser = await chromium
    .launch()
    .catch(() =>
      chromium.launch({ executablePath: process.env.CHROMIUM || "/opt/pw-browsers/chromium" }),
    );
  // db: ce găsește pagina deja salvat, ca atunci când o deschizi din nou.
  const open = async (
    query = "",
    withClaude = true,
    { db = null, dark = false, init = "" } = {},
  ) => {
    const tab = await browser.newPage({
      viewport: { width: 360, height: 800 },
      colorScheme: dark ? "dark" : "light",
    });
    if (db) await tab.addInitScript((data) => (window.__DB = data), db);
    if (init) await tab.addInitScript(init);
    tab.errors = [];
    tab.on("pageerror", (error) => tab.errors.push(error.message));
    await tab.route("**/*", (route) => {
      const url = new URL(route.request().url());
      if (url.hostname !== "laborator.test") return route.abort();
      if (url.pathname === "/")
        return route.fulfill({
          contentType: "text/html",
          body: html(withClaude ? `<script>${fake}</script>` : ""),
        });
      if (["/laborator/index.html", "/laborator"].includes(url.pathname))
        return route.fulfill({ contentType: "text/html", body: inNous });
      if (["/nous_atlas.json", "/laborator/nous_atlas.json"].includes(url.pathname) && !tab.noAtlas)
        return url.pathname === "/nous_atlas.json" && tab.url().includes("/laborator")
          ? route.fulfill({ status: 404, body: "" })
          : route.fulfill({ contentType: "application/json", body: atlas });
      return route.fulfill({ status: 404, body: "" });
    });
    // Pagina pornește acasă; cazurile vechi lucrează cu formularul „Pas cu pas”, deci merg direct la el.
    await tab.goto(`http://laborator.test/${query}${query.includes("#") ? "" : "#analiza"}`);
    await tab.waitForTimeout(600);
    return tab;
  };
  const idle = async (tab) => {
    await tab.waitForTimeout(200);
    await tab.waitForFunction(
      () => !document.querySelector("#steps[data-live], #bGo:disabled"),
      null,
      { timeout: 60000 },
    );
    await tab.waitForTimeout(150);
  };
  const analyse = async (tab, kind, title, text) => {
    await tab.evaluate(() => (document.querySelector("#newBox").open = true));
    await tab
      .locator(".seg label")
      .nth(kind === "film" ? 1 : 0)
      .click();
    await tab.fill("#nTitle", title);
    if (await tab.locator("#nDay").isVisible()) await tab.fill("#nDay", "2026-01-15");
    await tab.fill("#nScript", text);
    await tab.click("#bGo");
    await idle(tab);
    await unroll(tab);
  };
  // Sub varianta nouă, secțiunile stau strânse. Probele le desfac, ca să poată citi tot; că stau strânse se verifică separat.
  const unroll = (tab) =>
    tab.evaluate(() => {
      for (const part of document.querySelectorAll("#resCard details.fold")) part.open = true;
    });
  const failed = (tab, collection) =>
    tab.evaluate((name) => {
      const doc = Object.values(window.__DB[name]).at(-1);
      return Object.entries(doc.analysis.state)
        .filter(([, step]) => step.s === "err")
        .map(([id]) => id);
    }, collection);
  const fits = (tab) => tab.evaluate(() => document.documentElement.scrollWidth <= innerWidth);
  const cases = [];
  const check = (name, run) => cases.push({ name, run });
  // Omul vede text, niciodată cod: un șablon cu ghilimelele greșite arăta pe ecran chiar „${…}”, în loc de propoziție.
  const words = (tab) =>
    tab.evaluate(() => {
      const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT),
        seen = [];
      while (walk.nextNode())
        if (!walk.currentNode.parentElement.closest("script, style, template"))
          seen.push(walk.currentNode.data);
      return seen.join("\n");
    });
  const done = async (tab) => {
    assert.ok(await fits(tab), "pagina e mai lată decât ecranul");
    assert.doesNotMatch(await words(tab), /.{0,60}(?:\$\{|\[object |\bundefined\b|\bNaN\b).{0,60}/);
    assert.deepEqual(tab.errors, []);
    await tab.close();
  };
  const again = async (tab, mode) => {
    await tab.click(`[data-rerun=${mode}]`);
    await idle(tab);
  };

  check("clip scurt, cap-coadă", async () => {
    const tab = await open("?ms=5");
    await analyse(tab, "clip", "Frunza", clip);
    assert.deepEqual(await failed(tab, "clips"), []);
    assert.match(await tab.innerText("#sec-rewrite"), /Pomul își păstrează apa/);
    await done(tab);
  });
  check("clip scurt: ce aduce textul nou și nu era în al omului se spune", async () => {
    const first = await open("?ms=5");
    await analyse(first, "clip", "Frunza", clip);
    assert.doesNotMatch(await first.innerText("#sec-rewrite"), /nu era în textul tău/);
    const db = await saved(first);
    await first.close();
    Object.values(db.clips)[0].analysis.rewrite.items.push({
      s: "Pădurarul Ion Popescu a numărat 312 frunze.",
      din: [],
      schimbat: true,
      de_ce: "",
    });
    const tab = await open("?ms=5", true, { db });
    const seen = await tab.evaluate(() => document.querySelector("#sec-rewrite").textContent);
    assert.match(seen, /O propoziție aduce ceva ce nu era în textul tău/);
    assert.match(seen, /De verificat: aduce cifra 312; un nume nou: „Ion”, „Popescu”/);
    await done(tab);
  });
  check("film lung, cap-coadă", async () => {
    const tab = await open("?ms=5");
    await analyse(tab, "film", "Lacul care a plecat", film);
    assert.deepEqual(await failed(tab, "films"), []);
    assert.equal(await tab.locator(".tl i").count(), 6);
    assert.match(await tab.innerText("#ytText"), /^Un lac[\s\S]*00:00 /);
    assert.match(await tab.innerText("#sec-rewrite"), /Propuneri respinse de laborator/);
    assert.match(
      await tab.evaluate(() => document.querySelector("#sec-rewrite").textContent),
      /schimba faptele: spune alt loc/,
    );
    await done(tab);
  });
  for (const mode of [
    "mapfail",
    "judgefail",
    "psyfail",
    "factsfail",
    "advfail",
    "openfail",
    "omfail",
    "lastfail",
    "seamfail",
    "rewfail",
    "checkfail",
    "packfail",
    "panelfail",
    "rate",
  ])
    check(`film lung, reluare după ${mode}`, async () => {
      const tab = await open(`?ms=5&sm=${mode}`);
      await analyse(tab, "film", "Lacul care a plecat", film);
      assert.notDeepEqual(await failed(tab, "films"), []);
      await tab.evaluate(() => (window.__resume = true));
      await again(tab, "failed");
      assert.deepEqual(await failed(tab, "films"), []);
      await done(tab);
    });
  check("la limita lui Claude, analiza bună rămâne; cea veche se poate deschide", async () => {
    const tab = await open("?ms=5");
    await analyse(tab, "film", "Lacul care a plecat", film);
    const before = await tab.innerText("#sec-rewrite");
    await tab.evaluate(() => (window.__LIMIT = true));
    await again(tab, "all");
    assert.match(await tab.innerText("#resCard [role=alert]"), /a rămas analiza dinainte/);
    assert.equal(await tab.innerText("#sec-rewrite"), before);
    await tab.evaluate(() => (window.__LIMIT = false));
    await again(tab, "all");
    await tab.evaluate(() => (document.querySelector("details[data-old]").open = true));
    await tab.click("[data-old-open]");
    assert.equal(await tab.locator("#resCard [data-rerun]").count(), 0);
    await tab.click("[data-old-close]");
    assert.equal(await tab.locator("[data-old-close]").count(), 0);
    await done(tab);
  });
  check("notele de imagine rămân în textul nou", async () => {
    const tab = await open("?ms=5");
    const text = film.replace("CE ERA ÎN GAURĂ?", "[CADRU: gaura, de sus]\n\nCE ERA ÎN GAURĂ?");
    await analyse(tab, "film", "Lacul care a plecat", text);
    await tab.click("[data-use-film]");
    assert.match(await tab.inputValue("#nScript"), /\[CADRU: gaura, de sus\]/);
    await done(tab);
  });
  check("spune ce a luat drept notă de imagine, iar restul e rostit", async () => {
    const tab = await open("?ms=5");
    await analyse(
      tab,
      "film",
      "Telefonul meu, după o lună",
      "Telefonul costă 2.300 de lei.\n\nEcran: are 6,7 inci și se vede bine la soare.\n\nBaterie: ține o zi și jumătate.\n\n[CADRU: telefonul pe masă]\n\nVideo: cadru larg cu lacul\n\n(râde) Nota: 8 din 10.",
    );
    const list = (what) => tab.locator(`#resCard details[data-${what}] li`).allTextContents();
    assert.match(await tab.innerText("details[data-skip] summary"), /^3 rânduri sau paranteze/);
    assert.deepEqual(await list("skip"), [
      "[CADRU: telefonul pe masă]",
      "Video: cadru larg cu lacul",
      "(râde)",
    ]);
    assert.deepEqual(await list("loud"), [
      "Ecran: are 6,7 inci și se vede bine la soare.",
      "Nota: 8 din 10.",
    ]);
    const doc = await tab.evaluate(() => Object.values(window.__DB.films)[0]);
    assert.deepEqual([doc.sentences, doc.words], [4, 25]);
    await done(tab);
  });
  check("citatele, numele și marcajele rămân ale lor în textul nou", async () => {
    const tab = await open("?ms=5");
    const lines = (...list) => list.map((one) => JSON.stringify(one)).join("\n");
    await tab.evaluate(
      (say) => (window.__SAY = say),
      [
        [
          "ÎMBUNĂTĂȚEȘTI bucata",
          lines(
            { op: "schimba", de_la: 4, pana_la: 4, text: "Nu mai merită." },
            { op: "adauga", dupa: 6, text: "[Mihai] Și i-ai ascultat sfatul?" },
            { op: "taie", de_la: 8, pana_la: 8 },
            { op: "schimba", de_la: 10, pana_la: 10, text: "Avea în spate 3 saci." },
            { op: "schimba", de_la: 11, pana_la: 11, text: "[Vecina] N-am știut nimic." },
          ),
        ],
        [
          "Ești redactor de fapte",
          lines({ i: 1, v: "la fel" }, { i: 2, v: "la fel" }, { i: 3, v: "la fel" }),
        ],
      ],
    );
    const talk = [
      "Mihai: Cum a fost anul pentru albine?",
      "Ion: Seceta a venit devreme. Vecinul mi-a zis: “Vinde tot. Nu mai are rost. Albinele mor oricum.” N-am vândut.",
      "Mihai: Și cu stupii furați?",
      "**Vecina:** Eu am văzut tot. Era ora zece și a venit o mașină albă. Avea 3 [de verificat] saci în spate.",
      "Ion: Eu n-am știut nimic.",
    ].join("\n\n");
    await analyse(tab, "film", "Anul albinelor", talk);
    const seen = await tab.evaluate(() => document.querySelector("#sec-rewrite").textContent);
    assert.match(seen, /Propuneri respinse de laborator \(3\)/);
    assert.match(seen, /schimba un citat/);
    assert.match(seen, /era scrisă pentru „Vecina”, dar acolo vorbește „Ion”/);
    // Ce spune cel invitat se poate tăia, nu și rescrie.
    assert.match(seen, /punea vorbe noi în gura altcuiva \(Vecina\)/);
    const asked = await tab.evaluate(() => window.__PROMPTS.find((p) => p.includes("redactor de")));
    assert.match(asked, /NOU \(spune Mihai\): Și i-ai ascultat sfatul\?/);
    assert.match(asked, /VECHI: \[Vecina\] Eu am văzut tot\./);
    await tab.click("[data-use-film]");
    assert.equal(
      await tab.inputValue("#nScript"),
      talk
        .replace("Mihai: Și cu", "Mihai: Și i-ai ascultat sfatul? Și cu")
        .replace("Eu am văzut tot. ", ""),
    );
    await done(tab);
  });
  check("o analiză cu altă împărțire a textului nu-și pune schimbările la întâmplare", async () => {
    const tab = await open("?ms=5");
    await analyse(tab, "film", "Lacul care a plecat", film);
    await tab.evaluate(async () => {
      const [id, doc] = Object.entries(window.__DB.films)[0];
      const db = await window.claude.use("db");
      doc.analysis.version = "film-1";
      await db.doc(`films/${id}`).set({ ...doc, sentences: doc.sentences - 3 });
    });
    await tab.waitForTimeout(300);
    assert.match(await tab.innerText("#sec-rewrite"), /variantă mai veche a laboratorului/);
    assert.equal(await tab.locator("[data-use-film], [data-rerun=failed]").count(), 0);
    await again(tab, "all");
    assert.doesNotMatch(await tab.innerText("#resCard"), /variantă mai veche a laboratorului/);
    assert.equal(await tab.locator("[data-use-film]").count(), 1);
    // Și analiza veche, deschisă din listă, spune același lucru.
    await tab.evaluate(() => (document.querySelector("details[data-old]").open = true));
    await tab.click("[data-old-open]");
    assert.match(await tab.innerText("#sec-rewrite"), /variantă mai veche a laboratorului/);
    await done(tab);
  });
  check("cifrele de la YouTube se citesc corect", async () => {
    const tab = await open("?ms=5");
    await analyse(tab, "film", "Lacul care a plecat", film);
    await tab.evaluate(() => {
      for (const box of document.querySelectorAll("#sec-real details")) box.open = true;
    });
    await tab.fill("form.ff [name=views]", "12,400");
    await tab.fill("form.ff [name=curve]", "0:30 68,1:00 60,2:00 40,3:00 38");
    await tab.click("form.ff button");
    await tab.waitForTimeout(300);
    const real = await tab.evaluate(() => Object.values(window.__DB.films)[0].real);
    assert.equal(real.views, 12400);
    assert.match(await tab.innerText("#sec-real"), /1:00–2:00: pierzi 20 puncte/);
    await done(tab);
  });
  // ---------- filmul lung: surse, salvare, reluare și ce e pe ecran ----------
  const village =
    "Povestea începe într-un sat de munte. În 1987, satul avea 300 de case. Toate erau din lemn. Podul s-a rupt în prima iarnă. Nimeni n-a fost pedepsit.";
  const saved = (tab) => tab.evaluate(() => JSON.parse(JSON.stringify(window.__DB)));
  const asked = (tab) =>
    tab.evaluate(() => window.__PROMPTS.splice(0).map((prompt) => prompt.slice(0, 60)));
  const unfold = (tab, where) =>
    tab.evaluate((selector) => {
      for (const box of document.querySelectorAll(`${selector} details`)) box.open = true;
    }, where);
  const older = async (tab) => {
    await tab.evaluate(() => (document.querySelector("details[data-old]").open = true));
    await tab.waitForTimeout(150);
    return tab.innerText("[data-old-list]");
  };
  const newText = async (tab) => {
    await tab.click("[data-use-film]");
    return tab.inputValue("#nScript");
  };
  check(
    "o sursă fără link nu schimbă textul; una cu link se vede fără să deschizi nimic",
    async () => {
      for (const [url, linked] of [
        ["https://inventat.example/case", false],
        ["https://arhiva.example/case", true],
      ]) {
        const tab = await open("?ms=5");
        await tab.evaluate((link) => {
          const say = (x) => ({ text: JSON.stringify(x), truncated: false });
          window.__ANSWER = (prompt) =>
            prompt.startsWith("Ești documentarist")
              ? say({
                  p: 2,
                  ce: "satul avea 300 de case",
                  fel: "cifră",
                  spus: "sigur",
                  risc: "mare",
                })
              : prompt.startsWith("Verifică pe internet")
                ? {
                    ...say({
                      i: 1,
                      v: "difera",
                      spune: "Erau 512 case.",
                      url: link,
                      sursa: "Arhiva",
                    }),
                    sources: [{ url: "https://arhiva.example/case", title: "Case" }],
                  }
                : prompt.includes("ÎMBUNĂTĂȚEȘTI bucata")
                  ? say({
                      op: "schimba",
                      de_la: 2,
                      pana_la: 2,
                      text: "În 1987, satul avea 512 case.",
                    })
                  : prompt.includes("Spune ce să îmbunătățească autorul")
                    ? {
                        advice: [{ what: "Repară cifra", evidence: "fapt contrazis", sentence: 2 }],
                      }
                    : undefined;
        }, url);
        await analyse(tab, "film", "Satul de munte", village);
        const visible = await tab.innerText("#sec-rewrite"),
          advice = await tab.innerText("#sec-advice");
        await tab.click("[data-copy-film=text]");
        await tab.waitForTimeout(50);
        const copied = await tab.innerText("#sec-rewrite [data-copy-msg]");
        if (linked) {
          assert.match(visible, /Un loc din textul nou e schimbat după o sursă de pe internet/);
          assert.equal(await tab.getAttribute("#sec-rewrite a:visible", "href"), url);
          assert.equal(await tab.getAttribute("#sec-advice a", "href"), url);
          assert.match(advice, /Sursa: „Erau 512 case.” Arhiva$/);
          assert.match(copied, /un loc e schimbat după o sursă de pe internet; deschide linkul/);
          assert.match(await newText(tab), /satul avea 512 case/);
          assert.match(
            await tab.innerText("#goNote"),
            /deschide linkul ei înainte să înregistrezi/,
          );
        } else {
          assert.doesNotMatch(`${visible}${copied}`, /după o sursă de pe internet/);
          assert.match(advice, /Arhiva, fără link sigur: nu te lua după ea/);
          assert.match(await tab.innerText("#sec-facts"), /de verificat[\s\S]*Nu te lua după asta/);
          assert.equal(await tab.locator("#sec-facts .tag.bad").count(), 0);
          assert.equal(await newText(tab), village);
        }
        await done(tab);
      }
    },
  );
  check(
    "o schimbare după o sursă, salvată de versiunea dinainte, rămâne la vedere până e verificată",
    async () => {
      const first = await open("?ms=5");
      await analyse(first, "film", "Satul de munte", village);
      const db = await saved(first);
      await first.close();
      // Așa salva versiunea dinainte: sursa doar la fapte, iar schimbarea trecută drept verificată.
      const { analysis } = Object.values(db.films)[0];
      analysis.facts.items = [
        { p: 2, ce: "300 de case", v: "difera", ss: "Erau 512 case.", src: "Un blog", url: null },
      ];
      analysis.rewrite.edits = [
        {
          op: "schimba",
          a: 2,
          b: 2,
          t: "În 1987, satul avea 512 case.",
          k: 1,
          q: "pusă după sursa găsită pe internet; deschide linkul de la „Faptele de verificat” înainte s-o păstrezi",
        },
      ];
      const tab = await open("?ms=5", true, { db });
      const inSight = async () => {
        assert.match(
          await tab.innerText("#sec-rewrite"),
          /Schimbarea n-a fost verificată[\s\S]*după o sursă de pe internet[\s\S]*Un blog, fără link sigur/,
        );
        await tab.click("[data-copy-film=text]");
        await tab.waitForTimeout(50);
        assert.match(
          await tab.innerText("#sec-rewrite [data-copy-msg]"),
          /după o sursă de pe internet; verifică-l înainte/,
        );
      };
      await inSight();
      // Reanaliza găsește alte fapte, dar se oprește la textul nou: rămâne cel vechi, cu semnele lui.
      await tab.evaluate(() => {
        window.__ANSWER = (prompt) => {
          if (prompt.startsWith("Ești documentarist"))
            return { text: '{"fel":"nimic"}', truncated: false };
          if (prompt.includes("ÎMBUNĂTĂȚEȘTI bucata"))
            throw { code: "rate_limited", message: "limită" };
        };
      });
      await again(tab, "all");
      await inSight();
      await tab.evaluate(() => {
        window.__ANSWER = (prompt) =>
          prompt.includes("ÎMBUNĂTĂȚEȘTI bucata")
            ? { text: '{"op":"nimic"}', truncated: false }
            : undefined;
      });
      await again(tab, "failed");
      assert.equal(await newText(tab), village);
      await done(tab);
    },
  );
  check(
    "o analiză oprită la ultimul pas rămâne la „Analize mai vechi”, cu scriptul ei",
    async () => {
      const first = await open("?ms=5");
      await first.evaluate(() => {
        window.__ANSWER = (prompt) =>
          prompt.includes("simulator de public") ? new Promise(() => {}) : undefined;
        document.querySelector("#newBox").open = true;
      });
      await first.locator(".seg label").nth(1).click();
      await first.fill("#nTitle", "Lacul care a plecat");
      await first.fill("#nScript", film);
      await first.click("#bGo");
      await first.waitForFunction(
        () => Object.values(window.__DB.films || {})[0]?.analysis.pack,
        null,
        { timeout: 30000 },
      );
      const db = await saved(first);
      await first.close();
      // Același titlu, aceeași zi: noua analiză scrie peste film.
      const tab = await open("?ms=5", true, { db });
      assert.match(
        await tab.innerText("[data-rerun=failed]"),
        /Continuă analiza: 100 de spectatori/,
      );
      assert.match(await newText(tab), /Barca pleacă noaptea/);
      await tab.click("#bGo");
      await idle(tab);
      await unfold(tab, "#resCard");
      assert.match(
        await tab.innerText("#st-save"),
        /cea dinainte e la „Analize mai vechi”|analiza dinainte e la/,
      );
      assert.match(await older(tab), /oprită la jumătate/);
      await tab.click("[data-old-open]");
      assert.match(
        await tab.innerText("#resCard .honest"),
        /oprit la jumătate; n-a apucat: 100 de spectatori/,
      );
      const kept = Object.values((await saved(tab)).analyses);
      assert.deepEqual(
        kept.map((one) => one.raw),
        [film.trim()],
      );
      assert.ok(kept[0].analysis.advice.length && kept[0].analysis.rewrite.edits.length);
      await done(tab);
    },
  );
  check("„Analizează din nou” spune adevărul despre analiza dinainte", async () => {
    const tab = await open("?ms=5");
    const step = async () => {
      await unfold(tab, "#resCard");
      return tab.innerText("#st-save");
    };
    // Fără niciun răspuns de la Claude nu e nimic de păstrat.
    await tab.evaluate(() => (window.__LIMIT = true));
    await analyse(tab, "film", "Lacul care a plecat", film);
    await tab.evaluate(() => (window.__LIMIT = false));
    await again(tab, "all");
    assert.match(await step(), /analiza nouă e salvată$/);
    assert.match(await older(tab), /Nu există o analiză mai veche/);
    // Dacă analiza bună nu se poate păstra, cea nouă nu pornește.
    await tab.evaluate(() => (window.__NOSAVE = (path) => path.startsWith("analyses/")));
    await asked(tab);
    await again(tab, "all");
    assert.match(
      await tab.innerText("#resCard [role=alert]"),
      /Analiza n-a pornit.*A rămas cum era/,
    );
    assert.deepEqual(await asked(tab), []);
    // O salvare picată la capăt spune ce e doar pe ecran și ce s-a salvat totuși.
    await tab.evaluate(() => {
      window.__NOSAVE = (path, data) => path.startsWith("films/") && !data.analysis?.partial;
    });
    await again(tab, "all");
    assert.match(
      await tab.innerText("#resCard [role=alert]"),
      /Nu s-a salvat.*rămâne doar pe ecran.*Ce era gata înainte de ultimul pas e salvat/,
    );
    const now = await saved(tab);
    assert.equal(Object.values(now.films)[0].analysis.partial, true);
    assert.equal(Object.keys(now.analyses).length, 1);
    // Dacă netul cade după prima salvare, nu spune că e salvat tot ce era gata.
    await tab.evaluate(() => {
      let writes = 0;
      window.__NOSAVE = (path) => path.startsWith("films/") && writes++ > 0;
    });
    await analyse(tab, "film", "Satul de munte", village);
    assert.match(
      await tab.innerText("#resCard [role=alert]"),
      /rămâne doar pe ecran.*E salvată doar partea de la început/,
    );
    await done(tab);
  });
  check("după o reanaliză oprită pe drum se vede ce a rămas din cea dinainte", async () => {
    const tab = await open("?ms=5");
    const left = () =>
      tab.evaluate(() =>
        [...document.querySelectorAll("#resCard [id^=sec-]")]
          .filter((part) => /din analiza dinainte/.test(part.previousElementSibling?.textContent))
          .map((part) => part.id),
      );
    await analyse(tab, "film", "Lacul care a plecat", film);
    assert.deepEqual(await left(), []);
    await tab.evaluate(() => {
      window.__ANSWER = (prompt) => {
        if (prompt.includes("cititor atent de scripturi"))
          throw { code: "upstream_error", message: "x" };
        if (prompt.includes("Spune ce să îmbunătățească autorul"))
          throw { code: "rate_limited", message: "limită" };
      };
    });
    await again(tab, "all");
    assert.deepEqual(await left(), [
      "sec-open",
      "sec-rewrite",
      "sec-advice",
      "sec-pack",
      "sec-panel",
      "sec-rules",
    ]);
    await tab.evaluate(() => (window.__ANSWER = null));
    await again(tab, "failed");
    assert.deepEqual(await left(), []);
    assert.deepEqual(await failed(tab, "films"), []);
    await done(tab);
  });
  check(
    "schimbările vechi nu țin locul celor noi dacă textul se împarte altfel în propoziții",
    async () => {
      const stopAtText = (tab) =>
        tab.evaluate(() => {
          window.__ANSWER = (prompt) => {
            if (prompt.includes("ÎMBUNĂTĂȚEȘTI bucata"))
              throw { code: "rate_limited", message: "limită" };
          };
        });
      const first = await open("?ms=5");
      await analyse(first, "film", "Lacul care a plecat", film);
      await stopAtText(first);
      await again(first, "all");
      assert.match(await newText(first), /Barca pleacă noaptea/);
      // Ca și cum filmul ar fi fost salvat de o versiune care număra altfel propozițiile.
      const db = await saved(first);
      await first.close();
      const [record] = Object.values(db.films),
        count = record.sentences;
      record.sentences += 3;
      const tab = await open("?ms=5", true, { db });
      await stopAtText(tab);
      await again(tab, "all");
      assert.match(await tab.innerText("#sec-rewrite"), /^textul nou n-a venit/);
      const now = await saved(tab);
      assert.equal(Object.values(now.films)[0].sentences, count);
      // Analiza dinainte rămâne la „Analize mai vechi”, cu numărătoarea ei.
      const kept = Object.values(now.analyses).find((old) => old.input.sentences === count + 3);
      assert.ok(kept.analysis.rewrite.edits.length);
      await done(tab);
    },
  );
  check("o listă de analize vechi venită târziu nu ia locul celei de pe ecran", async () => {
    const tab = await open("?ms=5");
    for (const [title, text] of [
      ["Satul de munte", village],
      ["Lacul care a plecat", film],
    ]) {
      await analyse(tab, "film", title, text);
      await again(tab, "all");
    }
    // Doar prima listă cerută vine târziu, după ce omul a trecut la alt film.
    await tab.evaluate(async () => {
      const db = await window.claude.use("db"),
        read = db.collection;
      let wait = 600;
      db.collection = (name) => {
        const list = read(name),
          late = wait;
        wait = 0;
        return {
          ...list,
          get: () => new Promise((done) => setTimeout(() => done(list.get()), late)),
        };
      };
    });
    const show = (name) =>
      tab.evaluate((part) => document.querySelector(`[data-open*=${part}]`).click(), name);
    await show("satul");
    await older(tab);
    await show("lacul");
    await older(tab);
    await tab.waitForTimeout(600);
    await tab.click("[data-old-open]");
    assert.equal(await tab.innerText("#resCard h2"), "Lacul care a plecat");
    assert.equal(await tab.locator("[data-old-close]").count(), 1);
    await done(tab);
  });
  check("un film nesalvat se poate regăsi după ce deschizi altul", async () => {
    const tab = await open("?ms=5");
    await analyse(tab, "film", "Satul de munte", village);
    await tab.evaluate(() => (window.__NOSAVE = (path) => path.startsWith("films/")));
    await analyse(tab, "film", "Lacul care a plecat", film);
    assert.match(await tab.innerText("#resCard [role=alert]"), /rămâne doar pe ecran/);
    await tab.evaluate(() => document.querySelector("[data-open*=satul]").click());
    assert.equal(await tab.innerText("#resCard h2"), "Satul de munte");
    await tab.click("text=Înapoi la filmul nesalvat");
    assert.match(await newText(tab), /Barca pleacă noaptea/);
    await done(tab);
  });
  check("o listă de fapte oprită la mijloc se vede și se reia singură", async () => {
    const tab = await open("?ms=5");
    await tab.evaluate(() => {
      window.__ANSWER = (prompt) =>
        prompt.startsWith("Ești documentarist")
          ? {
              text: '{"p":7,"ce":"Oamenii au căutat 40 de ani","fel":"cifră","risc":"mare"}\n{"p":45,"ce":"La opt',
              truncated: true,
            }
          : undefined;
    });
    await analyse(tab, "film", "Lacul care a plecat", film);
    assert.match(await tab.innerText("#sec-facts"), /^Lista e incompletă.*Reia ce a picat/);
    assert.match(await tab.innerText("#sec-score"), /lista e incompletă/);
    assert.match(await tab.innerText("[data-rerun=failed]"), /: restul faptelor de verificat$/);
    const before = Object.values((await saved(tab)).films)[0].analysis;
    await asked(tab);
    await tab.evaluate(() => (window.__ANSWER = null));
    await again(tab, "failed");
    // Sfaturile și textul acceptat nu se refac.
    assert.deepEqual(
      (await asked(tab)).map((prompt) => prompt.split(" ")[1]),
      ["documentarist", "pe"],
    );
    const after = Object.values((await saved(tab)).films)[0].analysis;
    assert.deepEqual([after.rewrite, after.advice], [before.rewrite, before.advice]);
    assert.ok(after.facts.items.length > before.facts.items.length);
    assert.deepEqual(await failed(tab, "films"), []);
    await done(tab);
  });
  check("schimbările neverificate sunt însemnate, iar reluarea cere doar verificarea", async () => {
    const tab = await open("?ms=5");
    await tab.evaluate(() => {
      window.__ANSWER = (prompt) =>
        prompt.startsWith("Ești redactor de fapte")
          ? { text: '{"i":1,"v":"la fel"}\n{"i":2,"v":"alt', truncated: true }
          : undefined;
    });
    await analyse(tab, "film", "Lacul care a plecat", film);
    // Una din restul filmului, plus deschiderea, propoziția legată de ea, scena reluată și finalul.
    assert.match(await tab.innerText("#sec-rewrite"), /5 schimbări n-au fost verificate/);
    await unfold(tab, "#sec-rewrite");
    const marks = (await tab.innerText("#sec-rewrite")).match(/\bneverificată al doilea/g);
    assert.equal(marks.length, 5);
    assert.match(await tab.innerText("[data-rerun=failed]"), /: verificarea schimbărilor$/);
    await asked(tab);
    await tab.evaluate(() => (window.__ANSWER = null));
    await again(tab, "failed");
    assert.deepEqual(
      (await asked(tab)).map((prompt) => prompt.split(" ")[1]),
      ["redactor"],
    );
    assert.deepEqual(await failed(tab, "films"), []);
    await done(tab);
  });
  check(
    "cu cifre nesalvate, analiza veche se deschide, iar butoanele lucrează cu ce e pe ecran",
    async () => {
      const tab = await open("?ms=5");
      await analyse(tab, "film", "Lacul care a plecat", film);
      await again(tab, "all");
      await tab.evaluate(() => {
        const old = Object.values(window.__DB.analyses)[0].analysis;
        old.rewrite.edits.find((edit) => edit.op === "schimba").t = "Textul din analiza veche.";
        old.rulesPass = 3;
      });
      await unfold(tab, "#sec-real");
      await tab.fill("form.ff [name=views]", "12.400");
      await older(tab);
      await tab.click("[data-old-open]");
      assert.match(
        await tab.innerText("#resCard .honest"),
        /analiză mai veche.*nesalvate te așteaptă/,
      );
      await unfold(tab, "#sec-rewrite");
      assert.match(await tab.innerText("#sec-rewrite"), /Textul din analiza veche/);
      assert.match(await newText(tab), /Textul din analiza veche/);
      // O schimbare din bază nu pune scorul analizei noi peste cea veche.
      await tab.evaluate(() =>
        window.claude.use("db").then((db) => db.doc("meta/current").update({ probe: 1 })),
      );
      await tab.waitForTimeout(100);
      assert.match(await tab.innerText("#sec-score .big >> nth=0"), /^3 din/);
      await tab.click("[data-old-close]");
      assert.match(await newText(tab), /Barca pleacă noaptea/);
      assert.equal(await tab.inputValue("form.ff [name=views]"), "12.400");
      assert.match(await tab.innerText("form.ff [data-msg]"), /nu sunt salvate încă/);
      await tab.click("form.ff button");
      await tab.waitForTimeout(200);
      assert.equal(Object.values((await saved(tab)).films)[0].real.views, 12400);
      assert.equal(await tab.locator("[data-old-close]").count(), 0);
      await done(tab);
    },
  );
  check("în afara claude.ai, fără Claude și fără bază de date", async () => {
    const tab = await open("", false);
    // Se văd doar părțile care merg aici.
    assert.deepEqual(await tab.locator("#tabs a:visible").allInnerTexts(), [
      "Acasă",
      "Ce știe",
      "Ce a învățat",
      "Pas cu pas",
    ]);
    for (const id of ["#timeline", "#nDay", "#nLinks"]) assert.ok(!(await tab.isVisible(id)), id);
    for (const [kind, title, text] of [
      ["clip", "Frunza", clip],
      ["film", "Lacul care a plecat", film],
    ]) {
      await analyse(tab, kind, title, text);
      assert.match(await tab.innerText("#sec-rules"), /din \d+ reguli trecute/);
      const seen = await tab.innerText("#resCard");
      assert.equal(await tab.evaluate(() => document.activeElement.id), "resCard");
      assert.equal(await tab.locator("#resCard .meter:visible").count(), 1);
      assert.match(seen, /Atât se poate fără Claude/);
      assert.doesNotMatch(seen, /nu e disponibil aici|Se încarcă|spectatori simulați, nu oameni/);
      assert.ok(await fits(tab), `${kind}: pagina e mai lată decât ecranul`);
    }
    await tab.click("#tabs a[href='#atlas']");
    assert.match(await tab.innerText("#aCount"), /din \d{3} (?:de )?legi/);
    await done(tab);
  });
  check("la /laborator, fără bară la sfârșit, atlasul tot se încarcă", async () => {
    const tab = await open("laborator#atlas", false);
    assert.match(await tab.innerText("#aCount"), /din \d{3} (?:de )?legi/);
    await done(tab);
  });
  check("o ciornă primește singură data de azi; un clip postat, nu", async () => {
    const tab = await open("?ms=5");
    assert.equal(await tab.inputValue("#nDay"), "");
    await tab.uncheck("#nPosted");
    const today = await tab.evaluate(() => new Date().toLocaleDateString("sv-SE"));
    assert.equal(await tab.inputValue("#nDay"), today);
    await tab.check("#nPosted");
    assert.equal(await tab.inputValue("#nDay"), "");
    await done(tab);
  });
  check("setările unui laborator vin din baza lui, nu din pagină", async () => {
    const tab = await open("?ms=5");
    await tab.evaluate(() => {
      const put = (path, data) => window.claude.use("db").then((db) => db.doc(path).set(data));
      return Promise.all([
        put("clips/vechi-1", {
          slug: "vechi-1",
          source: "seria-mea",
          day: "2026-01-02",
          kind: "poveste",
          name: "Vechi",
        }),
        put("loop/a", {
          order: 1,
          status: "de aplicat",
          text: "Textul să fie scurt",
          check: { what: "cuvinte", max: 5, label: "cel mult 5 cuvinte" },
        }),
        put("meta/current", {
          weights: "w1",
          lab: { series: [{ source: "seria-mea", name: "Seria mea", note: "adusă de mână" }] },
        }),
      ]);
    });
    await tab.waitForTimeout(300);
    assert.deepEqual(await tab.locator("#hFilter option").allTextContents(), [
      "toate",
      "analizate aici",
      "Seria mea",
      "filme lungi",
      "reclame, produse și altele",
    ]);
    await analyse(tab, "clip", "Frunza", clip);
    assert.match(await tab.innerText("#sec-rules"), /Textul să fie scurt · verificat automat/);
    await done(tab);
  });

  clipCases({ check, open, done, again, failed, analyse, clip });
  adCases({ check, open, idle, done, again, failed, analyse, clip });
  filmCases({ check, open, done, again, failed, analyse, film });
  const laws = JSON.parse(atlas).length;
  homeCases({ check, open, done, film, laws });
  writeCases({ check, open, done });
  const closeApp = appCases({ check, open, browser, page: inNous, atlas, laws });

  // Trei pagini deodată, ca să nu dureze mult și nici să încarce mașina. Cazurile se pot alege după nume sau pe părți:
  //   node laborator/teste/pagina.mjs "reclamă"      node laborator/teste/pagina.mjs 1/4
  const only = process.argv[2] ?? "";
  const [, part, parts] = /^(\d+)\/(\d+)$/.exec(only) ?? [];
  const queue = cases.filter((one, i) =>
    parts ? i % parts === part - 1 : one.name.includes(only),
  );
  let bad = 0;
  await Promise.all(
    [0, 1, 2].map(async () => {
      for (let one = queue.shift(); one; one = queue.shift()) {
        try {
          await one.run();
          console.log(`ok   ${one.name}`);
        } catch (error) {
          bad++;
          console.log(`PICĂ ${one.name}\n${error.message}`);
        }
      }
    }),
  );
  if (bad) process.exitCode = 1;
  await closeApp();
  await browser.close();
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
