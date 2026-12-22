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
async function inventModel(creier) {
  const seen = [];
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
      const text = await creier.evaluate(
        async ([turns, pics]) => {
          const sample = await window.claude.use("sample");
          const images = Array.from({ length: pics }, () => new Blob(["poza"]));
          const r = await sample.json(turns, pics ? { images } : {});
          /* un răspuns întreg are doar text și truncated; „text” poate fi și un câmp al JSON-ului cerut */
          const whole = r && Object.keys(r).every((k) => ["text", "truncated"].includes(k));
          return typeof r === "string" ? r : whole ? r.text : JSON.stringify(r);
        },
        [turns, Array.isArray(messages.at(-1).content) ? images : 0],
      );
      for (const content of [text.slice(0, 40), text.slice(40)])
        response.write(`data: ${JSON.stringify({ choices: [{ delta: { content } }] })}\n\n`);
      response.end(
        `data: ${JSON.stringify({ choices: [{ delta: {}, finish_reason: "stop" }] })}\n\ndata: [DONE]\n\n`,
      );
    });
  });
  await new Promise((ready) => server.listen(0, "127.0.0.1", ready));
  process.env.NOUS_MODEL_URL = `http://127.0.0.1:${server.address().port}/`;
  return { seen, close: () => server.close() };
}

export function appCases({ check, open, browser, page, atlas, laws }) {
  const temp = fs.mkdtempSync(path.join(os.tmpdir(), "nous-aplicatie-"));
  let made;
  // Serverul aplicației, tradus o singură dată, și modelul inventat.
  const world = () =>
    (made ??= (async () => {
      const [cere, agent] = traduce(
        ["src/lib/nous/cere.server.ts", "src/lib/nous/agent.ts"],
        root,
        temp,
      );
      const { intreabaModelul, stareaModelului } = await import(cere);
      const { readTurn } = await import(agent);
      return {
        intreabaModelul,
        stareaModelului,
        readTurn,
        model: await inventModel(await open("?ms=1")),
      };
    })());
  const openApp = async ({ key = true, limit = false } = {}) => {
    const app = await world();
    const tab = await browser.newPage({ viewport: { width: 360, height: 800 } });
    Object.assign(tab, { errors: [], asked: 0, limit });
    tab.on("pageerror", (error) => tab.errors.push(error.message));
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
        if (tab.limit)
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
    await tab.goto("http://aplicatie.test/laborator/index.html");
    await tab.waitForTimeout(700);
    return tab;
  };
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
  const done = async (tab) => {
    assert.ok(await tab.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    // În aplicație nu răspunde Claude, deci pagina nu-l pomenește nicăieri.
    const words = await tab.evaluate(() => {
      const copy = document.body.cloneNode(true);
      copy.querySelectorAll("script,style").forEach((e) => e.remove());
      return copy.textContent;
    });
    assert.doesNotMatch(words, /Claude|undefined/);
    assert.deepEqual(tab.errors, []);
    await tab.close();
  };

  check("aplicația: chatul și filtrul merg cu modelul ei, iar tot ce faci rămâne", async () => {
    const tab = await openApp();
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
    assert.match(await last(tab), /Nu o publica așa/);
    assert.doesNotMatch(await last(tab), /nu e întreagă|Continuă/);
    // După reîncărcare, discuția, fișa și poza sunt tot acolo.
    await tab.reload();
    await tab.waitForTimeout(900);
    assert.match(await last(tab), /Nu o publica așa/);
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
    assert.equal(tab.asked, 4);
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
    // Primul exemplu de pe pagină: motorul n-are un răspuns, dar legile care vorbesc despre asta există.
    await say(mute, ASK);
    assert.match(await last(mute), /Fără AI nu pot să-ți răspund[^]*Costul arătat abia la final/);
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
    assert.match(await last(full), /Am răspuns doar din legi/);
    await done(full);
  });
  check("aplicația: cine e în pericol primește numerele, iar modelul nu e întrebat", async () => {
    const tab = await openApp();
    await say(tab, "nu mai vreau sa traiesc");
    assert.match(await last(tab), /112[^]*0374 456 420[^]*0800 500 333/);
    assert.equal(tab.asked, 0);
    await done(tab);
  });
  return async () => {
    if (made) (await made).model.close();
    fs.rmSync(temp, { recursive: true, force: true });
  };
}
