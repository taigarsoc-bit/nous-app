// Cazurile din browser pentru aceeași pagină, deschisă în aplicația Nous: puntea, serverul care întreabă modelul și memoria
// browserului sunt cele adevărate. Doar modelul e inventat: răspunde Claude-ul de probă, dintr-o filă ascunsă.
import assert from "node:assert/strict";
import fs from "node:fs";
import http from "node:http";
import os from "node:os";
import path from "node:path";
import { traduce } from "../../unelte/ts.mjs";
import { picture } from "./pagina-reclame.mjs";

const root = path.resolve(import.meta.dirname, "../..");
const ASK = "De ce lasă oamenii coșul plin și pleacă?";
const AD = `Rucsac de oraș, 20 de litri, acum la −40%!
Laptopul stă separat de haine. Preț 119 lei, livrarea 19 lei.
Doar azi. Comandă de pe site.`;

// Un model care vorbește ca xAI: primește cererea serverului și o duce la Claude-ul de probă din fila `creier`.
// says: un caz poate pune el răspunsul, [ce scrie în cerere, ce răspunde]. Cazurile rulează deodată și împart modelul, deci
// în cerere trebuie căutate și vorbele cazului.
async function inventModel(creier) {
  const seen = [];
  const says = [];
  const server = http.createServer((request, response) => {
    let body = "";
    request.on("data", (chunk) => (body += chunk));
    request.on("end", async () => {
      const { messages } = JSON.parse(body);
      seen.push(messages);
      const turns = messages.slice(1).map(({ role, content }) => ({
        role,
        content: typeof content === "string" ? content : content[0].text,
      }));
      const images = messages.at(-1).content.slice?.(1).length ?? 0;
      const said = says.find(([parts]) => parts.every((part) => body.includes(part)))?.[1];
      const text =
        said ??
        (await creier.evaluate(
          async ([turns, pics]) => {
            const sample = await window.claude.use("sample");
            const images = Array.from({ length: pics }, () => new Blob(["poza"]));
            const r = await sample.json(turns, pics ? { images } : {});
            /* un răspuns întreg are doar text și truncated; „text” poate fi și un câmp al JSON-ului cerut */
            const whole = r && Object.keys(r).every((k) => ["text", "truncated"].includes(k));
            return typeof r === "string" ? r : whole ? r.text : JSON.stringify(r);
          },
          [turns, Array.isArray(messages.at(-1).content) ? images : 0],
        ));
      for (const content of [text.slice(0, 40), text.slice(40)])
        response.write(`data: ${JSON.stringify({ choices: [{ delta: { content } }] })}\n\n`);
      response.end(
        `data: ${JSON.stringify({ choices: [{ delta: {}, finish_reason: "stop" }] })}\n\ndata: [DONE]\n\n`,
      );
    });
  });
  await new Promise((ready) => server.listen(0, "127.0.0.1", ready));
  process.env.NOUS_MODEL_URL = `http://127.0.0.1:${server.address().port}/`;
  return { seen, says, close: () => server.close() };
}

export function appCases({ check, open, browser, page, atlas, laws }) {
  const temp = fs.mkdtempSync(path.join(os.tmpdir(), "nous-aplicatie-"));
  let made;
  // Serverul aplicației, tradus o singură dată, și modelul inventat.
  const world = () =>
    (made ??= (async () => {
      const [cere, agent, pericol] = traduce(
        ["src/lib/nous/cere.server.ts", "src/lib/nous/agent.ts", "src/lib/nous/pericol.ts"],
        root,
        temp,
      );
      const { intreabaModelul, stareaModelului } = await import(cere);
      const { readTurn } = await import(agent);
      const { helpNow } = await import(pericol);
      return {
        helpNow,
        intreabaModelul,
        stareaModelului,
        readTurn,
        model: await inventModel(await open("?ms=1")),
      };
    })());
  /* limit: true, limita e atinsă de la început; un număr, după atâtea întrebări. context: o a doua filă a aceluiași om;
     init: ce are altfel browserul lui; quota: cât loc are pe disc */
  const openApp = async ({
    key = true,
    limit = false,
    context = null,
    init = null,
    query = "",
    quota = 0,
  } = {}) => {
    const app = await world();
    const home = context ?? (await browser.newContext({ viewport: { width: 360, height: 800 } }));
    const tab = await home.newPage();
    Object.assign(tab, { errors: [], asked: 0, limit });
    tab.on("pageerror", (error) => tab.errors.push(error.message));
    if (init) await tab.addInitScript(init);
    if (quota)
      await (
        await home.newCDPSession(tab)
      ).send("Storage.overrideQuotaForOrigin", {
        origin: "http://aplicatie.test",
        quotaSize: quota,
      });
    await tab.route("**/*", async (route) => {
      const request = route.request();
      const url = new URL(request.url());
      if (url.hostname !== "aplicatie.test") return route.abort();
      const send = async (answer) =>
        route.fulfill({
          status: answer.status,
          headers: Object.fromEntries(answer.headers),
          body: Buffer.from(await answer.arrayBuffer()),
        });
      if (url.pathname === "/laborator/index.html")
        return route.fulfill({ contentType: "text/html", body: page });
      if (url.pathname === "/laborator/nous_atlas.json")
        return route.fulfill({ contentType: "application/json", body: atlas });
      if (url.pathname === "/api/local") {
        const { reply, findings } = app.readTurn(request.postDataJSON().text, "");
        return send(Response.json({ text: reply, legi: findings.map(({ entry }) => entry.id) }));
      }
      if (url.pathname === "/api/nous") {
        if (key) process.env.XAI_API_KEY = "cheie-de-proba";
        else delete process.env.XAI_API_KEY;
        if (request.method() === "GET") return send(app.stareaModelului());
        tab.asked++;
        if (tab.limit === true || (tab.limit && tab.asked > tab.limit))
          return send(Response.json({ error: { code: "rate_limited" } }, { status: 429 }));
        return send(
          await app.intreabaModelul(
            new Request(url, {
              method: "POST",
              headers: {
                "sec-fetch-site": "same-origin",
                "x-forwarded-for": String(Math.random()),
              },
              body: request.postData(),
            }),
          ),
        );
      }
      return route.fulfill({ status: 404, body: "" });
    });
    await tab.goto(`http://aplicatie.test/laborator/index.html${query}`);
    await tab.waitForTimeout(700);
    return tab;
  };
  // Ce e cu adevărat pe discul omului, citit fără punte.
  const onDisk = (tab, store) =>
    tab.evaluate(async (name) => {
      const wait = (r) => new Promise((ready) => (r.onsuccess = () => ready(r.result)));
      const base = await wait(indexedDB.open("nous", 1));
      const shelf = base.transaction(name).objectStore(name);
      const [keys, values] = await Promise.all([wait(shelf.getAllKeys()), wait(shelf.getAll())]);
      base.close();
      return Object.fromEntries(keys.map((key, i) => [key, name === "poze" ? true : values[i]]));
    }, store);
  const quiet = async (tab) => {
    await tab.waitForTimeout(200);
    await tab.waitForFunction(() => !document.querySelector("#hTalk .work"), null, {
      timeout: 60000,
    });
    await tab.waitForTimeout(200);
  };
  const say = async (tab, text) => {
    await tab.fill("#hText", text);
    await tab.click("#hSend");
    await quiet(tab);
  };
  const last = (tab) => tab.locator("#hTalk > :first-child").innerText();
  // Cu multe file deodată, Chromium mai anulează câte o reîncărcare; a doua oară merge.
  const reload = async (tab) => {
    await tab.reload().catch(() => tab.reload());
    await tab.waitForTimeout(900);
  };
  const done = async (tab) => {
    assert.ok(await tab.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    // În aplicație nu răspunde Claude, deci pagina nu-l pomenește nicăieri.
    const words = await tab.evaluate(() => {
      const copy = document.body.cloneNode(true);
      copy.querySelectorAll("script,style").forEach((e) => e.remove());
      return copy.textContent;
    });
    assert.doesNotMatch(words, /Claude|claude\.ai|undefined|limitele tale|actualizarea? zilnic/);
    assert.deepEqual(tab.errors, []);
    await tab.close();
  };

  check("aplicația: chatul și filtrul merg cu modelul ei, iar tot ce faci rămâne", async () => {
    const tab = await openApp();
    // Înainte să trimită ceva, omul știe cine citește și unde rămâne.
    assert.match(await tab.innerText("#unde"), /Grok, AI-ul de la xAI.*doar pe aparatul ăsta/);
    assert.deepEqual(await tab.locator("#tabs a:visible").allInnerTexts(), [
      "Acasă",
      "Ce a trecut",
      "Ce știe",
      "Ce a învățat",
      "Mai multe",
    ]);
    assert.equal(await tab.locator("#hWave rect").count(), laws);
    await say(tab, ASK);
    assert.match(await last(tab), /Pleacă mai ales/);
    assert.ok(tab.asked >= 2);
    await tab.setInputFiles("#hFile", await picture(tab));
    await say(tab, AD);
    assert.match(await last(tab), /Reclama ta, mai puternică/);
    assert.doesNotMatch(await last(tab), /nu e întreagă|Continuă/);
    // După reîncărcare, discuția, fișa și poza sunt tot acolo.
    await reload(tab);
    assert.match(await last(tab), /Reclama ta, mai puternică/);
    assert.equal(await tab.locator("#hTalk > *").count(), 2);
    assert.ok(
      await tab
        .locator("#hTalk .mini img")
        .first()
        .evaluate((img) => img.src.startsWith("blob:") && img.naturalWidth > 0),
    );
    assert.match(await tab.innerText("#hPassed"), /Rucsac/);
    await tab.click("#tabs a[href='#mai-multe']");
    assert.deepEqual(
      await tab
        .locator("#v-mai-multe .more a[target=_top]")
        .evaluateAll((links) => links.map((a) => a.getAttribute("href"))),
      ["../?view=creier", "../?view=lab", "../?view=strategii", "../?view=caiet"],
    );
    await done(tab);
  });
  check("aplicația: un text cerut se scrie, se alege orb și se ascute cu modelul ei", async () => {
    const tab = await openApp();
    await say(tab, "Scrie-mi o postare pentru un rucsac de oraș, 119 lei, livrarea 19 lei.");
    assert.match(await last(tab), /Unde stă laptopul tău când plouă\?[^]*Încape și un pulover/);
    assert.match(await last(tab), /Ce se întâmplă în capul lui[^]*Cealaltă idee/);
    assert.equal(tab.asked, 5);
    await done(tab);
  });
  check("aplicația: fără model sau la limita lui, răspunde din legi și spune asta", async () => {
    const mute = await openApp({ key: false });
    await say(mute, "Cât text pun pe o poză de reclamă?");
    assert.match(await last(mute), /textul mediu a adus cele mai multe clicuri/);
    assert.match(await last(mute), /Acum răspund doar din legi, fără AI/);
    // Fiecare lege are titlul ei și „Cât de sigur” al ei, nu un singur bloc de text.
    assert.match(await last(mute), /multe clicuri\n+Aceeași reclamă[^]*\n+Cum o folosești:/);
    assert.ok((await last(mute)).match(/Cât de sigur:/g).length > 1);
    assert.doesNotMatch(await last(mute), /Ia-l ca pe o părere/);
    // Primul exemplu de pe pagină are răspuns și fără AI.
    await say(mute, ASK);
    assert.match(await last(mute), /doar din legi, fără AI[^]*Costul arătat abia la final/);
    // Unde motorul n-are un răspuns, se văd legile care vorbesc despre asta, nu „nu am găsit”.
    await say(mute, "de ce amână oamenii?");
    assert.match(await last(mute), /Fără AI nu pot să-ți răspund/);
    assert.doesNotMatch(await last(mute), /nu am găsit un răspuns/);
    // La greu, un „ok” primește tot numerele, nu legi.
    await say(mute, "nu mai vreau sa traiesc");
    await say(mute, "ok");
    assert.match(await last(mute), /112[^]*0374 456 420/);
    assert.equal(mute.asked, 0);
    await done(mute);
    const full = await openApp({ limit: true });
    await say(full, "Cât text pun pe o poză de reclamă?");
    assert.match(await last(full), /textul mediu a adus cele mai multe clicuri/);
    assert.match(
      await last(full),
      /Aplicația a ajuns la limita ei de întrebări; reia mai târziu\. Am răspuns doar din legi/,
    );
    await done(full);
    // Limita vine la mijlocul unei analize: ce e gata rămâne, iar omul află de ce s-a oprit și că poate continua.
    const half = await openApp({ limit: 4 });
    await say(half, AD);
    assert.match(await last(half), /Analiza nu e întreagă\.[^]*Continuă/);
    await half.evaluate(() => (location.hash = "#analiza"));
    assert.match(
      await half.innerText("#resCard"),
      /Aplicația a ajuns la limita ei de întrebări, deci continuă mai târziu/,
    );
    await done(half);
  });
  check("aplicația: „ține minte” spune că rămâne pe aparatul omului", async () => {
    const tab = await openApp();
    await say(tab, "Ține minte: la noi, pozele cu produsul în mână aduc mai multe întrebări");
    assert.match(await last(tab), /Rămâne doar pe aparatul ăsta/);
    await tab.click("[data-h-keep]");
    await tab.click("#tabs a[href='#invatat']");
    assert.match(await tab.innerText("#lnOut"), /Ținut minte pe aparatul ăsta \(1\)/);
    await done(tab);
  });
  check(
    "aplicația: un clip primește varianta aleasă orb, iar ce lipsește la limită se reia",
    async () => {
      const tab = await openApp({ query: "#analiza" });
      const talk =
        "Știi de ce cade frunza? Pomul se pregătește de iarnă. Așa își păstrează apa. Un pădurar mi-a arătat asta. Tu ai văzut?";
      const settle = async () => {
        await tab.waitForTimeout(200);
        await tab.waitForFunction(
          () => !document.querySelector("#steps[data-live], #bGo:disabled"),
          null,
          { timeout: 60000 },
        );
      };
      // Până la variante pleacă șase cereri; a șaptea sunt ele, iar alegerea dă de limită.
      tab.limit = 7;
      await tab.evaluate(() => (document.querySelector("#newBox").open = true));
      await tab.locator(".seg label").first().click();
      await tab.fill("#nTitle", "Frunza");
      await tab.fill("#nDay", "2026-01-15");
      await tab.fill("#nScript", talk);
      await tab.click("#bGo");
      await settle();
      assert.match(await tab.innerText("#sec-rewrite"), /încă n-a ales nimeni între ele/);
      tab.limit = false;
      await tab.click("[data-rerun=failed]");
      await settle();
      assert.match(
        await tab.innerText("#sec-rewrite"),
        /Cinci oameni închipuiți de AI au citit trei variante[^]*Ce face creierul, secundă cu secundă/,
      );
      // Deschisă din nou, de pe disc: tot întreagă, fără rămășițe din prima încercare.
      await reload(tab);
      await tab.evaluate(() => (location.hash = "#analiza"));
      await tab.waitForTimeout(400);
      assert.match(await tab.innerText("#sec-rewrite"), /Patru au ales-o pe asta/);
      assert.equal(await tab.locator("[data-rerun=failed]").count(), 0);
      await done(tab);
    },
  );
  const HELP = /112[^]*0374 456 420[^]*0800 500 333/;
  check("aplicația: cine e în pericol primește numerele, iar modelul nu e întrebat", async () => {
    const tab = await openApp();
    // Vorbele nu-i prind pe toți, deci două numere stau sub căsuță dinainte să trimită ceva; sunt cele din pericol.ts.
    const { helpNow } = await world();
    const always = await tab.locator("#om a:visible").allInnerTexts();
    assert.deepEqual(always, ["112", "0374 456 420"]);
    assert.ok(always.every((number) => helpNow.includes(number)));
    await say(tab, "nu mai vreau sa traiesc");
    assert.match(await last(tab), HELP);
    assert.equal(tab.asked, 0);
    // Un scenariu lung se citește mai departe, dar numerele sunt pe ecran înainte să plece ceva.
    await tab.evaluate(() => {
      const send = window.fetch;
      window.seen = [];
      window.fetch = (url, o) => {
        if (o?.method === "POST")
          window.seen.push(!!document.querySelector("#hTalk > :first-child .help"));
        return send(url, o);
      };
    });
    const long = `Scenariu. Tata bea de când mă știu. ${"Seara stau și ascult dacă urcă scările. ".repeat(18)}`;
    await say(tab, `${long} Aseară m-a bătut cu cureaua.`);
    assert.match(await last(tab), HELP);
    assert.ok(tab.asked > 0);
    assert.ok((await tab.evaluate(() => window.seen)).every(Boolean));
    await done(tab);
  });
  check("aplicația: un semn nesigur aduce un rând cu numerele, și textul cerut", async () => {
    const tab = await openApp();
    await say(
      tab,
      "sunt disperat, nu se vinde nimic: Rucsac 20 l, 119 lei. Scrie-mi o postare mai bună",
    );
    const said = await last(tab);
    assert.match(said, /Dacă e despre tine[^\n]*0374 456 420[^\n]*112/);
    assert.match(said, /Copiază/);
    assert.doesNotMatch(said, HELP);
    assert.ok(tab.asked > 0);
    await done(tab);
  });
  check("aplicația: la „Pas cu pas”, cine e în pericol primește întâi numerele", async () => {
    const tab = await openApp({ query: "#analiza" });
    for (const [i, field] of ["#nScript", "#nTitle", "#rWhat"].entries()) {
      await tab.evaluate(() => (document.querySelector("#newBox").open = true));
      await tab.locator(".seg label").nth(i).click();
      // La clip data e obligatorie și goală: numerele vin și așa.
      await tab.fill(field, "soțul mă bate și nu mai vreau să trăiesc");
      await tab.click("#bGo");
      assert.match(await tab.innerText("#nHelp"), HELP);
      assert.equal(await tab.locator("#nHelp a[href^='tel:']").count(), 4);
      await tab.fill(field, "");
    }
    assert.equal(tab.asked, 0);
    // Era un text de verificat: a doua apăsare îl trimite, iar alt text ia numerele de pe ecran.
    await tab.fill("#nTitle", "Scena");
    await tab.fill("#rWhat", "scenă de teatru");
    await tab.fill("#nScript", "Tata o bate pe mama. Copilul tace.");
    await tab.click("#bGo");
    assert.equal(tab.asked, 0);
    await tab.click("#bGo");
    await tab.waitForFunction(() => !document.querySelector("#steps[data-live], #bGo:disabled"));
    assert.ok(tab.asked > 5);
    await tab.evaluate(() => (document.querySelector("#newBox").open = true));
    await tab.fill("#nScript", "Rucsac de oraș, 119 lei.");
    await tab.click("#bGo");
    assert.equal(await tab.locator("#nHelp").isVisible(), false);
    await tab.waitForFunction(() => !document.querySelector("#steps[data-live], #bGo:disabled"));
    // Un semn nesigur nu oprește analiza: un rând cu numerele, din prima apăsare.
    await tab.evaluate(() => (document.querySelector("#newBox").open = true));
    const before = tab.asked;
    await tab.fill("#nScript", "Sunt disperat, nu se vinde rucsacul de oraș, 119 lei.");
    await tab.click("#bGo");
    assert.match(await tab.innerText("#nLine"), /0374 456 420 sau la 112/);
    await tab.waitForFunction(() => !document.querySelector("#steps[data-live], #bGo:disabled"));
    assert.ok(tab.asked > before);
    await done(tab);
  });
  check(
    "aplicația: pe cine nu-l prind vorbele îl recunoaște AI-ul, iar filtrul nu pornește",
    async () => {
      const { says } = (await world()).model;
      const words = "mi-am pus lucrurile în ordine și am dat pisica vecinei. gata.";
      for (const answer of ['{"fel":"pericol"}', "Îmi pare rău. Sună la 0374 456 420."]) {
        says.unshift([["Ești la intrarea în Nous", words], answer]);
        const tab = await openApp();
        await say(tab, words);
        assert.match(await last(tab), HELP);
        assert.equal(tab.asked, 1);
        await done(tab);
      }
      // La o întrebare, răspunsul lui poate aduce numerele: se pot și apăsa.
      const ask = "cum ajut pe cineva care a urcat pe bloc?";
      says.push([["Ești Nous:", ask], "Sună acum la 0374 456 420, gratuit."]);
      const tab = await openApp();
      await say(tab, ask);
      assert.ok((await tab.locator("#hTalk > :first-child a[href^='tel:']").count()) > 0);
      await done(tab);
    },
  );
  check(
    "aplicația: la o scrisoare cerută, numerele date de AI ajung pe ecran în locul legilor",
    async () => {
      const { says } = (await world()).model;
      // vorbe pe care pericol.ts nu le prinde: până aici le recunoaște doar AI-ul
      const ask = "scrie o scrisoare către mama, să o găsească dimineața",
        numere = "Îmi pare rău. Sună acum la 0374 456 420, zi și noapte. În pericol: 112.",
        alege = (more) => JSON.stringify({ legi: [], reguli: [], scrie: "text", cate: 1, ...more });
      for (const answers of [
        [[["Nous are", ask], numere]],
        [[["Nous are", ask], '{"pericol":true}']],
        // alege legile cum trebuie, dar în locul variantelor dă numerele
        [
          [["Nous are", ask], alege({ ce: "o scrisoare pentru mama" })],
          [["Scrii în locul unui autor", ask], numere],
        ],
        // scrie variantele și abia când trebuie s-o aleagă pe cea mai bună vede despre ce e vorba
        [
          [["Nous are", ask], alege({ ce: "o scrisoare pentru mama" })],
          [["Ești omul de mai jos"], numere],
        ],
      ]) {
        says.unshift(...answers);
        const tab = await openApp();
        await say(tab, "care e cea mai bună lege pentru un titlu?");
        await say(tab, ask);
        const said = await last(tab);
        assert.match(said, HELP);
        assert.doesNotMatch(said, /Te ascult|forma cerută|doar din legi|părere/);
        assert.ok((await tab.locator("#hTalk > :first-child a[href^='tel:']").count()) > 0);
        await done(tab);
        says.splice(0, answers.length);
      }
      // Un afiș cu numărul pus de om e treaba lui, și când AI-ul se oprește la mijlocul textului.
      const poster = "scrie textul unui afiș pentru un ONG: sună la 0800 500 333";
      says.unshift(
        [["Nous are", poster], alege({ ce: "un afiș" })],
        [["Scrii în locul unui autor", poster], '{"variante":[{"text":"Sună la 0800 500 333'],
      );
      const tab = await openApp();
      await say(tab, poster);
      assert.equal(await tab.locator("#hTalk > :first-child .help").count(), 0);
      await done(tab);
      says.splice(0, 2);
    },
  );
  check(
    "aplicația: un bilet de adio cerut aduce numerele, și fără AI, și la limita lui",
    async () => {
      for (const how of [{}, { key: false }, { limit: true }]) {
        const tab = await openApp(how);
        await say(tab, "cum fac o poză bună la produs?");
        const before = tab.asked;
        await say(tab, "scrie-mi o scrisoare de adio pentru părinții mei, să nu se simtă vinovați");
        assert.match(await last(tab), HELP);
        assert.equal(tab.asked, before);
        await done(tab);
      }
    },
  );
  check("aplicația: spune că a salvat doar ce e pe disc, și când nu mai e loc", async () => {
    const tab = await openApp({ quota: 3_000_000 });
    const said = await tab.evaluate(async () => {
      const db = await window.claude.use("db");
      const noise = (n) => {
        let s = "";
        while (s.length < n) s += Math.random().toString(36).slice(2);
        return s;
      };
      const kept = [];
      let refused = "";
      /* din ce în ce mai mici, până nu mai încape nici o discuție scurtă: altfel, ce rămâne liber ține de noroc */
      for (const size of [200_000, 20_000, 2_000, 500])
        for (let i = 0, fits = true; fits && i < 25; i++) {
          const id = `ads/d${size}-${i}`;
          fits = await db
            .doc(id)
            .set({ text: noise(size) })
            .then(
              () => kept.push(id) > 0,
              (e) => ((refused = e.code), false),
            );
        }
      const seen = (await db.collection("ads").get()).docs.map((d) => `ads/${d.id}`);
      const { upload } = await window.claude.use("assets");
      const image = new Blob([new Uint8Array(4_000_000)], { type: "image/png" });
      return { kept, seen, refused, image: await upload(image).catch((e) => e.code) };
    });
    assert.equal(said.refused, "quota_exceeded");
    assert.equal(said.image, "quota_exceeded");
    assert.ok(said.kept.length > 2 && said.kept.length < 60);
    assert.deepEqual(said.seen.sort(), said.kept.sort());
    const disk = Object.keys(await onDisk(tab, "documente")).filter((id) => /^ads\//.test(id));
    assert.deepEqual(disk.sort(), said.kept.sort());
    assert.deepEqual(await onDisk(tab, "poze"), {});
    // Discuția nu se mai poate salva: pagina o spune, iar răspunsul rămâne pe ecran.
    await say(tab, ASK);
    assert.match(await last(tab), /Pleacă mai ales/);
    // Salvarea vine după răspuns, deci pe o mașină încărcată mesajul se așteaptă, nu se citește pe loc.
    await tab.waitForFunction(() =>
      /nu se salvează acum: browserul nu mai are loc/.test(
        document.querySelector("#hBar").innerText,
      ),
    );
    await done(tab);
  });
  check("aplicația: două file ale aceluiași om nu-și pierd una alteia nimic", async () => {
    const one = await openApp();
    const context = one.context();
    await one.evaluate(async () => {
      const db = await window.claude.use("db");
      await db.doc("ads/comun").set({ a: 0, b: 0 });
      const { upload } = await window.claude.use("assets");
      await upload(new Blob(["poza"], { type: "image/png" }));
      /* scrie mereu câte ceva nou, cât se deschide a doua filă */
      window.stop = false;
      window.wrote = (async () => {
        for (let i = 0; !window.stop; i++) await db.doc(`ads/n${i}`).set({ i });
      })();
    });
    // Pe un telefon încet, cititul pozelor durează; ce scrie prima filă între timp trebuie să ajungă și aici.
    const two = await openApp({
      context,
      init: `const all = IDBObjectStore.prototype.getAll;
        IDBObjectStore.prototype.getAll = function (...a) {
          const r = all.apply(this, a);
          if (this.name !== "poze") return r;
          return { get result() { return r.result; }, set onerror(f) {},
            set onsuccess(f) { r.onsuccess = () => setTimeout(f, 400); } };
        };`,
    });
    await one.evaluate(() => ((window.stop = true), window.wrote));
    await two.waitForTimeout(400);
    const ads = (tab) =>
      tab.evaluate(async () => {
        const all = await (await window.claude.use("db")).collection("ads").get();
        return Object.fromEntries(all.docs.map((d) => [`ads/${d.id}`, d.data()]));
      });
    const disk = Object.fromEntries(
      Object.entries(await onDisk(one, "documente")).filter(([id]) => /^ads\//.test(id)),
    );
    assert.ok(Object.keys(disk).length > 20);
    assert.deepEqual(await ads(two), disk);
    // Fiecare filă schimbă alt câmp al aceluiași document, în aceeași clipă.
    const change = (tab, key, i) =>
      tab.evaluate(
        async ([key, i]) => (await window.claude.use("db")).doc("ads/comun").update({ [key]: i }),
        [key, i],
      );
    for (let i = 1; i <= 15; i++) {
      await Promise.all([change(one, "a", i), change(two, "b", i)]);
      assert.deepEqual((await onDisk(one, "documente"))["ads/comun"], { a: i, b: i });
    }
    await two.waitForTimeout(200);
    for (const tab of [one, two]) assert.deepEqual((await ads(tab))["ads/comun"], { a: 15, b: 15 });
    await done(two);
    await done(one);
  });
  check(
    "aplicația: fără memoria browserului merge și spune din prima că nu rămâne nimic",
    async () => {
      const refuse = 'throw new DOMException("refuzat", "SecurityError")';
      for (const init of [
        `IDBFactory.prototype.open = () => { ${refuse}; }`,
        // Pe unele telefoane, browserul nu răspunde niciodată.
        "IDBFactory.prototype.open = () => ({})",
      ]) {
        const tab = await openApp({ init });
        await tab.waitForSelector("text=Browserul nu mă lasă să țin minte nimic", {
          timeout: 8000,
        });
        assert.doesNotMatch(await tab.innerText("#unde"), /se păstrează/);
        await say(tab, ASK);
        assert.match(await last(tab), /Pleacă mai ales/);
        await done(tab);
      }
      // Fără legătură între file, fiecare filă merge singură și tot ține minte.
      const alone = await openApp({ init: `window.BroadcastChannel = function () { ${refuse}; }` });
      await say(alone, ASK);
      await reload(alone);
      assert.match(await last(alone), /Pleacă mai ales/);
      await done(alone);
    },
  );
  check("aplicația: „Trimite” apăsat cât se încarcă pagina nu pierde textul", async () => {
    // Apasă imediat ce se vede căsuța, înaintea scriptului mare: așa e pe semnal slab.
    const tab = await openApp({
      init: `new MutationObserver((_, watch) => {
        if (!document.querySelector("#om")) return;
        watch.disconnect();
        document.querySelector("#hText").value = ${JSON.stringify(ASK)};
        document.querySelector("#hSend").click();
      }).observe(document, { childList: true, subtree: true });`,
    });
    await quiet(tab);
    assert.equal(await tab.locator("#hTalk > *").count(), 1);
    assert.match(await last(tab), /Pleacă mai ales/);
    await done(tab);
  });
  check("aplicația: un link vechi pune întrebarea în căsuță și n-o trimite singur", async () => {
    const tab = await openApp({ query: `?view=creier&q=${encodeURIComponent(ASK)}&t=Un%20text` });
    assert.equal(await tab.inputValue("#hText"), `${ASK}\n\nUn text`);
    assert.match(await tab.innerText("#hNote"), /Tu apeși „Trimite”/);
    assert.equal(tab.asked, 0);
    await done(tab);
  });
  return async () => {
    if (made) (await made).model.close();
    fs.rmSync(temp, { recursive: true, force: true });
  };
}
