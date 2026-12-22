// Rulează pagina într-un browser adevărat, cu un Claude și o bază de date de probă (claude-de-proba.js).
// Are nevoie de Playwright și Chromium. Rulare: node laborator/teste/pagina.mjs
import assert from "node:assert/strict";
import fs from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import { outputs } from "../construieste.mjs";
import { adCases } from "./pagina-reclame.mjs";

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
  const open = async (query = "", withClaude = true, { db = null, dark = false } = {}) => {
    const tab = await browser.newPage({
      viewport: { width: 360, height: 800 },
      colorScheme: dark ? "dark" : "light",
    });
    if (db) await tab.addInitScript((data) => (window.__DB = data), db);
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
    await tab.goto(`http://laborator.test/${query}`);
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
  };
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
  const done = async (tab) => {
    assert.ok(await fits(tab), "pagina e mai lată decât ecranul");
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
  check("deschisă din Nous, fără Claude și fără bază de date", async () => {
    const tab = await open("laborator/index.html", false);
    assert.equal(await tab.getAttribute("nav a", "href"), "../?view=lab");
    // Se văd doar părțile care merg aici.
    assert.deepEqual(await tab.locator("#tabs a:visible").allInnerTexts(), [
      "Analizează",
      "Atlasul Nous",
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
    assert.match(await tab.innerText("#aCount"), /din \d{3} intrări/);
    await done(tab);
  });
  check("la /laborator, fără bară la sfârșit, atlasul tot se încarcă", async () => {
    const tab = await open("laborator#atlas", false);
    assert.match(await tab.innerText("#aCount"), /din \d{3} intrări/);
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
      "reclame și produse",
    ]);
    await analyse(tab, "clip", "Frunza", clip);
    assert.match(await tab.innerText("#sec-rules"), /Textul să fie scurt · verificat automat/);
    await done(tab);
  });

  adCases({ check, open, idle, done, again, failed, analyse, clip });

  // Trei pagini deodată, ca să nu dureze mult și nici să încarce mașina.
  const only = process.argv[2];
  const queue = cases.filter((one) => !only || one.name.includes(only));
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
  await browser.close();
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
