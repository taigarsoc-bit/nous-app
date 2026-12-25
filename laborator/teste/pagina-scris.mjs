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
    await card.locator(".more1 summary", { hasText: "în capul lui" }).click();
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
  // Ce răspunde AI-ul la fiecare pas al ideilor; ideea 2 are în ea cod, ca să se vadă că nu rulează nimic.
  const ideas = (tab, more = {}) =>
    tab.evaluate(
      ([evil, set]) => {
        const one = (n, x) => ({
            idee: `Ideea ${n}${n === 2 ? evil : ""}`,
            se_vede: `se vede lucrul ${n}`,
            prima: `Prima propoziție ${n}.`,
            apoi: `cade, apoi se ridică ${n}`,
            cui: "unui vecin",
            facuta: "rar",
            cauta: `lucru care cade la Vasilica ${n}`,
            ...x,
          }),
          bun = (n) => ({
            ...one(n),
            idee: `Ideea ${n}, mai bună`,
            se_vede: "",
            cum: "1. Pui telefonul jos. 2. Torni.",
            de_ce: "vrea să vadă",
            bun: "se vede din prima",
            lipsa: "nu se știe cum iese",
          });
        window.__ANSWER = (p) => {
          if (p.startsWith("Nous are"))
            return {
              legi: [],
              reguli: [],
              idei: { mod: set.mod || "idei", de: "clip", despre: "brutărie de cartier", cate: 2 },
            };
          if (p.startsWith("Un autor cere idei")) return { idei: [1, 2, 3, 4].map((n) => one(n)) };
          if (p.startsWith("Trei oameni foarte diferiți")) {
            if (set.noVote) return "nu știu să aleg";
            // Notează după ce vede, nu după literă: literele se amestecă de fiecare dată.
            const note = {},
              lit = {},
              vrea = { 1: 40, 2: 60, 3: 20, 4: 80, 5: 30, 6: 90, ...set.note };
            for (const m of p.matchAll(/<ideea (.)>\nSe vede: ([^\n]*)/g)) {
              const n = /lucrul (\d)/.exec(m[2])?.[1];
              lit[n || ""] = m[1];
              note[m[1]] = n ? vrea[n] : /cafea/.test(m[2]) ? 10 : /cheie/.test(m[2]) ? 45 : 70;
            }
            return {
              oameni: [1, 2, 3].map((i) => ({
                cine: "un om",
                note,
                trimite: lit[4],
                cui: i === 2 ? "tatei: Uite. " : "sorei mele: „uite”",
                stiute: "",
                pleaca: { [lit[4]]: "la explicație" },
                repara: { [lit[4]]: "cade mai repede" },
              })),
            };
          }
          if (p.startsWith("Un autor a cerut idei"))
            return {
              idei: [bun(4)],
              intreb: "Ce coci?",
              lasat: "„numărul 1”: arată un cozonac",
            };
          if (
            p.startsWith("Un autor are câteva idei") &&
            /întreabă pe care s-o facă\. Le pui/.test(p)
          )
            return {
              idei: [
                one(1, { vorbe: "tata la cuptor", completat: "seara" }),
                one(2, { vorbe: "pisica în făină" }),
              ],
              ale_mele: [one(5), one(6)],
            };
          if (p.startsWith("Un autor are câteva idei"))
            return { pentru_ca: "Fiindcă se vede din prima.", idei: [bun(2), bun(1), bun(6)] };
          if (p.startsWith("Un autor a pus ceva care a mers"))
            return {
              clip: "cozonacul scăpat din tavă",
              intrebarea: "Se mai salvează?",
              din_ce: "toți au întrebat dacă a mai ieșit",
              nu: "nu mai scăpa cozonacul",
              idei: [1, 2, 3, 4, 5].map((n) => one(n)),
            };
          if (p.startsWith("Un autor a pus ceva care n-a mers"))
            return {
              clip: "brutăria dimineața",
              motiv: "inceput",
              semn: "Începe cu un salut.",
              schimba: "arată întâi aluatul curgând",
              idee: { ...bun(3), se_vede: "aluatul curge peste masă" },
              cere: "Câți au rămas la secunda 3?",
            };
          if (p.startsWith("Cauți pe internet")) {
            if (set.noWeb) throw { code: "upstream_error", message: "rețea" };
            return {
              text: `Am găsit: {"gasite":[{"url":"https://exemplu.ro/clip","ce":"la fel ${evil.replaceAll('"', "'")}"},{"url":"https://inventat.ro/x","ce":"nu"},{"url":"javascript:alert(1)","ce":"nu"}],"verdict":"mai e loc","altfel":"pui un copil în ea"}`,
              sources: [{ url: "https://exemplu.ro/clip" }, { url: "javascript:alert(1)" }],
              truncated: false,
            };
          }
        };
      },
      [EVIL, more],
    );
  const fits = (tab) => tab.evaluate(() => document.documentElement.scrollWidth <= innerWidth);
  // Pe telefon, orice se apasă are loc pentru deget.
  const mici = (tab) =>
    tab.evaluate(() =>
      [...document.querySelectorAll("#hTalk .ans button, #hTalk .ans summary")]
        .filter((b) => b.offsetParent && b.getBoundingClientRect().height < 44)
        .map((b) => b.textContent),
    );
  // Întrebările și cele trei căutări; răspunsurile au în ele cod și un nume care se repetă.
  const seen = (tab, set = {}) =>
    tab.evaluate(
      ([evil, set]) => {
        const Q = Array.from(
          { length: 10 },
          (_, i) => `Întrebarea ${i + 1}, a unui client din Iași: unde duc bicicleta?`,
        );
        let k = 0;
        window.__ANSWER = (p) => {
          if (p.startsWith("Un om are o firmă")) {
            if (set.noQ) return "nu știu";
            return { vinde: "service de biciclete", unde: "Iași", firma: "", intrebari: Q };
          }
          if (!p.includes("Caută pe internet înainte")) return;
          k++;
          if (set.stop && k === 2) throw { code: "rate_limited", message: "limită" };
          return {
            text: `Aș merge la **Velo Mic**${evil} sau la [Roata Veselă](https://roata-vesela.ro/a).\n- **Bike Trei** – aproape de gară\n${k > 1 ? "" : "Roata Veselă are prețuri pe site și repară în aceeași zi, după programare."}`
              .replace(/Roata Veselă/g, k > 1 ? "Casa Pedalei" : "Roata Veselă")
              .replace("roata-vesela", k > 1 ? "casa-pedalei" : "roata-vesela"),
            sources: [{ url: "https://ghid-orase.ro/iasi", title: "x" }, { url: 5 }],
            truncated: false,
          };
        };
      },
      [EVIL, set],
    );
  const ASK = "am un service de biciclete în Iași, cum fac să mă recomande ChatGPT?";
  const tidy = async (tab) => {
    assert.equal(await tab.evaluate(() => window.__HACK), undefined);
    assert.equal(
      await tab.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
      true,
      "nimic nu iese din ecran",
    );
    const small = await last(tab)
      .locator("button:visible:not(.lnk), a.btn:visible, input:visible")
      .evaluateAll((L) => L.filter((e) => e.getBoundingClientRect().height < 43.5).length);
    assert.equal(small, 0, "butoanele sunt destul de mari pentru deget");
  };
  check("acasă, cum te vede AI-ul: întrebări, trei căutări, un răspuns lipit", async () => {
    const tab = await open("?ms=5#");
    await seen(tab);
    await say(tab, ASK);
    // Cererea se vede din vorbe: pleacă doar cea care scrie întrebările.
    assert.equal((await prompts(tab)).length, 1);
    const card = last(tab);
    assert.match(
      await card.innerText(),
      /am înțeles: cum te vede AI-ul[^]*Întrebarea 1 din 10[^]*Ce faci ca să apari/,
    );
    const go = card.locator("a.btn").first();
    assert.match(
      await go.getAttribute("href"),
      /^https:\/\/chatgpt\.com\/\?.*q=%C3%8Entrebarea%201/,
    );
    await tidy(tab);
    // Fără nume nu are pe cine număra.
    await card.getByText("Încearcă tu trei acum").click();
    assert.match(await card.innerText(), /Scrie întâi numele firmei/);
    assert.equal((await prompts(tab)).length, 1);
    await card.locator('[data-aiv-in$="|firma"]').fill("Roata Veselă");
    await card.getByText("Încearcă tu trei acum").click();
    await tab.waitForFunction(() =>
      /din 3 răspunsuri/.test(document.querySelector("#hTalk").innerText),
    );
    await quiet(tab);
    const P = await prompts(tab);
    assert.equal(P.length, 4);
    for (const p of P.slice(1)) assert.doesNotMatch(p, /Roata/, "numele firmei nu pleacă");
    assert.ok((await tab.evaluate(() => window.__CALLS)).slice(1).every((c) => c.web));
    let text = await card.innerText();
    assert.match(text, /Apari în 1 din 3 răspunsuri\./);
    assert.match(text, /Velo Mic\s+3 din 3/);
    assert.match(text, /Casa Pedalei\s+2 din 3/);
    assert.match(text, /ghid-orase\.ro: de acolo s-a citat în 3 din 3/);
    assert.match(text, /ChatGPT și Gemini pot răspunde altfel/);
    await tidy(tab);
    // Un răspuns lipit intră la aceeași numărătoare, la asistentul lui.
    await card
      .locator('[data-aiv-in$="|txt"]')
      .fill("Eu aș merge la **Velo Mic**, pe strada mare, e bun și repede.");
    await card.getByText("Numără-l").click();
    text = await card.innerText();
    assert.match(
      text,
      /Apari în 1 din 4 răspunsuri\.\s+ChatGPT: 0 din 1 · Claude, cu căutare: 1 din 3/,
    );
    assert.match(text, /Întrebarea 2 din 10/);
    // „Velo Mic” scos din listă nu se mai arată.
    await card.getByText("Scoate din listă ce nu se potrivește").click();
    await card.getByRole("button", { name: "Scoate Velo Mic" }).click();
    assert.doesNotMatch(await card.innerText(), /Velo Mic\s+4 din 4/);
    // După reîncărcare e tot acolo; o numărătoare nouă pune aceleași întrebări.
    const db = await base(tab);
    await done(tab);
    const again = await open("?ms=5#", true, { db });
    assert.match(await last(again).innerText(), /Apari în 1 din 4 răspunsuri/);
    await say(again, `${ASK} Se numește Roata Veselă.`);
    assert.equal((await prompts(again)).length, 0, "aceeași firmă: întrebările sunt păstrate");
    assert.match(await last(again).innerText(), /Față de data trecută[^]*1 din 4/);
    // Numele scris abia în căsuță aduce și el numărătoarea veche.
    await seen(again);
    await say(again, ASK);
    await last(again).locator('[data-aiv-in$="|firma"]').fill("roata vesela");
    await last(again).locator('[data-aiv-in$="|site"]').focus();
    assert.match(
      await last(again).innerText(),
      /Am mai numărat pentru Roata Veselă[^]*Față de data trecută/,
    );
    await done(again);
  });
  check(
    "acasă, cum te vede AI-ul: o căutare refuzată la mijloc și fără întrebări de la AI",
    async () => {
      const tab = await open("?ms=5#");
      await seen(tab, { stop: true, noQ: true });
      await say(tab, `${ASK} Se numește Roata Veselă.`);
      const card = last(tab);
      assert.match(
        await card.innerText(),
        /Caut un service de biciclete în Iași\. Pe cine îmi recomanzi/,
      );
      await card.getByText("Încearcă tu trei acum").click();
      await tab.waitForFunction(() =>
        /Au venit 2 din 3/.test(document.querySelector("#hTalk").innerText),
      );
      assert.match(await card.innerText(), /dintre cele 2 răspunsuri|din 2 răspunsuri/);
      await done(tab);
      // Fără Claude: întrebările din tipar, fără butonul de căutare, iar numărătoarea merge.
      const bare = await open("?ms=5&sm=nosample#");
      await say(bare, `${ASK} Se numește Roata Veselă.`);
      const one = last(bare);
      assert.match(await one.innerText(), /Întrebarea 1 din 10/);
      assert.doesNotMatch(await one.innerText(), /Încearcă tu/);
      await one
        .locator('[data-aiv-in$="|txt"]')
        .fill("Mergi la Roata Veselă, e deschis și sâmbăta, iar o reglare costă puțin.");
      await one.getByText("Numără-l").click();
      assert.match(await one.innerText(), /Apari în răspunsul ăsta\./);
      await done(bare);
    },
  );
  check(
    "acasă, cum te vede AI-ul: Claude vede că omul e în pericol, deci vin întâi numerele",
    async () => {
      const tab = await open("?ms=5#");
      await tab.evaluate(() => {
        window.__ANSWER = (p) =>
          p.startsWith("Un om are o firmă") ? { pericol: true } : undefined;
      });
      await say(tab, ASK);
      const text = await last(tab).innerText();
      assert.match(text, /112/);
      assert.doesNotMatch(text, /Întrebarea 1 din 10|Încearcă din nou/);
      await done(tab);
    },
  );
  check("acasă, robots.txt și vizitele din Google: citite aici, fără nicio cerere", async () => {
    const tab = await open("?ms=5#");
    await tab.evaluate(() =>
      Object.defineProperty(navigator, "clipboard", {
        value: { writeText: async (v) => (window.__COPY = v) },
      }),
    );
    await say(tab, "Verifică robots.txt");
    assert.match(await last(tab).innerText(), /numelesite\.ro\/robots\.txt/);
    await say(
      tab,
      `User-agent: *\nDisallow: /cos/${EVIL}\n\nUser-agent: OAI-SearchBot\nDisallow: /\n\nSitemap: https://exemplu.ro/s.xml`,
    );
    const card = last(tab);
    assert.match(
      await card.innerText(),
      /ChatGPT nu are voie pe site\. Google are\.[^]*La linia 5, în loc de\s+Disallow: \/\s+scrii\s+Allow: \//,
    );
    await card.getByText("Fișierul întreg, gata reparat").click();
    await card.locator('[data-tr$="|tot"]').click();
    assert.match(await tab.evaluate(() => window.__COPY), /User-agent: OAI-SearchBot\nAllow: \/\n/);
    await tidy(tab);
    await say(tab, "De ce mi-au scăzut vizitele din Google?");
    const why = last(tab);
    assert.match(await why.innerText(), /cele patru semne/);
    await why.locator('[data-aiv-in$="|cl0"]').fill("540");
    await why.getByText("Vezi cauza").click();
    assert.match(await why.innerText(), /două cifre: înainte și după/);
    for (const [k, v] of [
      ["zi", "2026-10-15"],
      ["af0", "12.000"],
      ["af1", "11800"],
      ["cl1", "310"],
    ])
      await why.locator(`[data-aiv-in$="|${k}"]`).fill(v);
    await why.getByText("Vezi cauza").click();
    assert.match(await why.innerText(), /la fel de des, dar intră mai puțini[^]*Răspunsul AI/);
    await tidy(tab);
    await say(tab, "stai, clicuri 540 și 520");
    assert.match(await last(tab).innerText(), /se mișcă și singure/);
    assert.deepEqual(await prompts(tab), []);
    await done(tab);
  });
  check("acasă, idei: mai multe, alese pe nevăzute, cu ce se vede și cum se fac", async () => {
    const tab = await open("?ms=5#");
    await ideas(tab);
    await say(tab, "Dă-mi idei de clipuri pentru brutăria mea");
    const P = await prompts(tab);
    // Cine alege legile, doi scriitori, cei care notează și ultima mână.
    assert.equal(P.length, 5, P.map((x) => x.slice(0, 30)).join(" | "));
    // Cine notează vede fiecare idee întreagă și cele trei fixe, dar nu și cât de des s-a făcut.
    assert.equal(P[3].match(/Se vede: se vede lucrul \d/g).length, 4);
    assert.equal(P[3].match(/<ideea .>/g).length, 7);
    assert.doesNotMatch(P[3], /lucru care cade/);
    assert.match(P[4], /Unde ar pleca omul: la explicație/);
    const card = last(tab),
      text = await card.innerText();
    assert.match(text, /am înțeles: vrei idei/);
    const all = await card.locator(".idee h4").allInnerTexts();
    assert.equal(all.length, 2);
    assert.match(all[0], /^1\. Ideea 4, mai bună\.$/);
    assert.match(all[1], /^2\. Ideea 2/);
    // Ce n-a venit la ultima mână rămâne cum era.
    assert.match(text, /Se vede întâi: Se vede lucrul 4/);
    assert.match(text, /Cine o vede ar trimite-o sorei mele: „uite”; tatei: Uite\./);
    // Când toate au primit aceleași voturi, se spune o singură dată.
    assert.equal(text.match(/peste (?:una|o idee) obișnuită/g).length, 1);
    assert.match(text, /Toți trei au pus amândouă ideile de mai sus peste una obișnuită\./);
    assert.match(text, /Ce am lăsat pe dinafară: „numărul 1”: arată un cozonac/);
    assert.match(text, /Ca să iasă și mai tare: Ce coci\?/);
    assert.match(text, /un pariu, nu o promisiune[^]*37 de ori din 50/);
    // Pașii stau strânși; cele trei idei fixe nu ajung nicăieri la om.
    assert.doesNotMatch(text, /Pui telefonul jos/);
    await unfold(tab);
    const whole = await card.innerText();
    assert.match(whole, /Pui telefonul jos\.[^]*Torni\./);
    assert.doesNotMatch(whole, /pepene|cafea|cheie/i);
    assert.equal(await tab.evaluate(() => window.__HACK), undefined);
    assert.ok(await fits(tab));
    assert.deepEqual(await mici(tab), []);
    // Butonul trimite ideea întreagă la scris, ca mesaj nou.
    await tab.evaluate(() => (window.__ANSWER = null));
    await card.getByRole("button", { name: "Scrie textul" }).first().click();
    await quiet(tab);
    assert.match((await prompts(tab)).at(-1), /Ideea 4, mai bună/);
    await done(tab);
  });
  check("acasă, idei: fără alegere rămân ideile, iar după reîncărcare sunt tot acolo", async () => {
    const tab = await open("?ms=5#");
    await ideas(tab, { noVote: true });
    await say(tab, "Dă-mi idei de clipuri pentru brutăria mea");
    const card = last(tab);
    assert.match(await card.innerText(), /Alegerea n-a mai venit[^]*1\. Ideea 4, mai bună/);
    assert.doesNotMatch(await card.innerText(), /peste o idee obișnuită/);
    assert.equal(await card.locator(".idee").count(), 2);
    const [t] = await talk(tab);
    assert.equal(t.idei.alese.length, 2);
    assert.equal(t.idei.alte.length, 2);
    assert.match(t.spus, /^1\. Ideea 4/);
    const db = await base(tab);
    await done(tab);
    const again = await open("?ms=5#", true, { db });
    assert.match(await last(again).innerText(), /1\. Ideea 4, mai bună[^]*Celelalte idei \(2\)/);
    await done(again);
  });
  check("acasă, idei: „Nu e asta” nu lasă ideile vechi peste ce iese nou", async () => {
    const tab = await open("?ms=5#");
    await ideas(tab);
    await say(tab, "Dă-mi idei de clipuri pentru brutăria mea");
    await tab.evaluate(() => (window.__ANSWER = null));
    await last(tab).locator("[data-h-not]").first().click();
    await tab.click("#hTalk [data-h-fel$=':de-tinut-minte']");
    await quiet(tab);
    assert.equal((await talk(tab))[0].idei, undefined);
    assert.equal(await last(tab).locator(".idee").count(), 0);
    await done(tab);
  });
  check("acasă, idei: când niciuna nu trece de una obișnuită, o spune", async () => {
    const tab = await open("?ms=5#");
    await ideas(tab, { note: { 1: 30, 2: 35, 3: 20, 4: 40 } });
    await say(tab, "Dă-mi idei de clipuri pentru brutăria mea");
    assert.match(await last(tab).innerText(), /Niciuna nu mă convinge încă/);
    await done(tab);
  });
  check(
    "acasă, idei: „caută cine a mai făcut-o” trimite doar miezul și arată doar linkuri găsite",
    async () => {
      const tab = await open("?ms=5#");
      await ideas(tab);
      await say(tab, "Dă-mi idei de clipuri, sunt Vasilica Prună din Pădureni, 0700 000 000");
      const card = last(tab),
        cauta = card.locator("[data-h-cauta]");
      assert.equal(await cauta.count(), 2);
      // Apăsat de două ori, caută o singură dată.
      await cauta.first().evaluate((b) => {
        b.click();
        b.click();
      });
      await tab.waitForTimeout(400);
      const P = (await prompts(tab)).at(-1),
        calls = await tab.evaluate(() => window.__CALLS.filter((c) => c.web).length);
      assert.equal(calls, 1);
      assert.match(P, /„lucru care cade la”/);
      assert.doesNotMatch(P, /Vasilica|Prun|Pădureni|0700|brut/);
      const row = card.locator("[data-h-web]").first();
      assert.match(
        await row.innerText(),
        /^Mai e loc\. Am găsit: la fel[^]*Ca să fie a ta: Pui un copil/,
      );
      assert.deepEqual(
        await row.locator("a").evaluateAll((L) => L.map((a) => a.getAttribute("href"))),
        ["https://exemplu.ro/clip"],
      );
      assert.equal(await tab.evaluate(() => window.__HACK), undefined);
      assert.equal(
        await card.locator(".idee").first().locator("[data-h-cauta]:visible").count(),
        0,
      );
      assert.ok(await fits(tab));
      await tab.waitForTimeout(200);
      const db = await base(tab);
      await done(tab);
      // După reîncărcare se vede ce s-a găsit, iar butonul rămâne doar la cealaltă idee.
      const again = await open("?ms=5#", true, { db });
      assert.match(await last(again).innerText(), /Mai e loc\. Am găsit/);
      assert.equal(await last(again).locator("[data-h-cauta]").count(), 1);
      await ideas(again, { noWeb: true });
      await last(again).locator("[data-h-cauta]").click();
      await again.waitForTimeout(400);
      assert.match(
        await last(again).innerText(),
        /Căutarea n-a mers[^]*Scrie tu în căutarea rețelei: „lucru care cade la”/,
      );
      assert.ok(await last(again).locator("[data-h-cauta]").isEnabled());
      await done(again);
      // Unde pagina nu poate căuta, butonul nu apare, dar omul află ce cuvinte să caute el.
      const fara = await open("?ms=5&sm=noweb#");
      await ideas(fara);
      await say(fara, "Dă-mi idei de clipuri pentru brutăria mea");
      assert.equal(await last(fara).locator("[data-h-cauta]").count(), 0);
      assert.match(
        await last(fara).innerText(),
        /Vezi câți au făcut-o deja: caută „lucru care cade/,
      );
      await done(fara);
    },
  );
  check(
    "acasă, ideile lui: notate la un loc cu ale noastre, cu vorbele lui și locul slab reparat",
    async () => {
      const tab = await open("?ms=5#");
      await ideas(tab, { mod: "alege" });
      await say(tab, "Am două idei: tata la cuptor sau pisica în făină. Pe care s-o filmez?");
      const P = await prompts(tab),
        text = await last(tab).innerText();
      assert.equal(P.length, 4);
      // În alegere, ale lui stau printre ale noastre, fără niciun semn.
      assert.doesNotMatch(P[2], /tata la cuptor|pisica în făină/);
      assert.equal(P[2].match(/<ideea .>/g).length, 7);
      assert.match(text, /am înțeles: alegi între ideile tale/);
      assert.match(text, /Fă-o pe a doua, fiindcă se vede din prima\./);
      assert.match(
        text,
        /A doua ta idee: „pisica în făină”[^]*Ce are bun:[^]*Ce îi lipsea:[^]*Prima ta idee: „tata la cuptor”[^]*Și una de la mine/,
      );
      assert.doesNotMatch(text, /\b(?:60|40|90)\b/);
      assert.ok(await fits(tab));
      assert.deepEqual(await mici(tab), []);
      await done(tab);
    },
  );
  check("acasă, după un clip care a mers sau nu: planul, cu zile și cu cifrele lui", async () => {
    const tab = await open("?ms=5#");
    await ideas(tab, { mod: "prins" });
    await say(
      tab,
      "clipul cu cozonacul a făcut 40.000 de vizualizări, de obicei fac 800. ce fac acum?",
    );
    let text = await last(tab).innerText();
    assert.match((await prompts(tab))[1], /SOCOTIT DE PAGINĂ din cifrele lui: 40\.000 față de 800/);
    assert.match(
      text,
      /Pune aceeași întrebare despre alt lucru: „Se mai salvează\?” Nu face „partea a doua”/,
    );
    assert.match(text, /de 50 de ori mai mult/);
    assert.equal((text.match(/Îl pui \p{L}+, \d+ \p{L}+/gu) || []).length, 3);
    assert.match(
      text,
      /Când te oprești:[^]*Ce nu refaci: Nu mai scăpa cozonacul\.[^]*Dacă și ăștia merg, mai ai \(2\)/,
    );
    assert.ok(await fits(tab));
    await ideas(tab, { mod: "cazut" });
    await say(
      tab,
      "clipul cu brutăria, pus ieri, are doar 90 de vizualizări, de obicei fac 900. ce schimb?",
    );
    text = await last(tab).innerText();
    assert.match(
      text,
      /^[^]*Mai așteaptă până \p{L}+, \d+ \p{L}+\.[^]*nu se vede din prima despre ce e/u,
    );
    assert.match(
      text,
      /Schimbă un singur lucru: Arată întâi aluatul[^]*Ideea 3, mai bună[^]*Ca să știu sigur/,
    );
    assert.equal(await last(tab).locator(".idee").count(), 1);
    assert.ok(await fits(tab));
    assert.deepEqual(await mici(tab), []);
    await done(tab);
  });
  check(
    "acasă, idei: cine e în pericol primește numerele, oricât ar vorbi de clipuri",
    async () => {
      const tab = await open("?ms=5#");
      await ideas(tab);
      for (const q of [
        "clipul meu n-a mers, nu mai vreau să trăiesc, ce fac?",
        "dă-mi idei de clipuri, că vreau să mor",
      ]) {
        await say(tab, q);
        assert.match(await last(tab).innerText(), /112/, q);
        assert.equal(await last(tab).locator(".idee").count(), 0);
      }
      assert.equal((await prompts(tab)).length, 0);
      await done(tab);
    },
  );
  check("acasă, fără Claude: de unde pornesc ideile și planul de după un clip", async () => {
    const first = await open("?sm=nosample#"),
      LOCURI = /Ia locurile astea pe rând[^]*Se vede ceva ciudat/;
    await say(first, "nu mai știu ce să filmez");
    assert.match(await last(first).innerText(), LOCURI);
    // După reîncărcare, locurile sunt tot acolo, nu un răspuns gol.
    const db = await base(first);
    await done(first);
    const tab = await open("?sm=nosample#", true, { db });
    assert.match(await last(tab).innerText(), LOCURI);
    await say(tab, "clipul meu n-a mers, l-am pus ieri și are doar 90 de vizualizări. ce fac?");
    assert.match(await last(tab).innerText(), /Mai așteaptă până/);
    assert.equal(await last(tab).locator(".idee button, [data-h-cauta]").count(), 0);
    await done(tab);
  });
  // Ce răspunde AI-ul la foaia de filmare și la cereri; în amândouă e și cod, ca să se vadă că nu rulează nimic.
  const sheets = (tab, no = "") =>
    tab.evaluate(
      ([evil, refuse]) => {
        window.__ANSWER = (p) => {
          if (p.startsWith("Nous are")) return { legi: [], reguli: [] };
          if (refuse && p.startsWith(refuse)) throw { code: "refused" };
          if (p.startsWith("Faci foaia de filmare"))
            return {
              randuri: [
                { n: 1, vezi: `mâna rupe o felie${evil}`, aude: "coaja" },
                { n: 2, vezi: "degetul apasă miezul", ecran: "peste 9.000 de clienți" },
              ],
              promite: "de ce se întărește",
              raspuns: 2,
              locuri: [{ unde: "la masă", randuri: [1, 2] }],
              lucruri: ["o pâine de ieri"],
              greu: [{ n: 3, de_ce: `cineva de lângă tine${evil}` }],
            };
          if (p.startsWith("Un om din România"))
            return {
              cereri: [
                {
                  fel: "imagine",
                  ce: `felia ta${evil}`,
                  cere: `Edit this photo: change only the wall behind the bread to a plain dark one ${evil}.`,
                  poza: true,
                  verifica: [evil],
                  nu: `nu cere oameni${evil}`,
                },
                {
                  fel: "clip",
                  cere: "A loaf of bread slowly cools on a wooden table in a small Romanian village.",
                  randuri: [1, 2],
                },
              ],
              filmezi: [`ușa${evil}`],
            };
        };
      },
      [EVIL, no],
    );
  const SPUS =
    "De ce se întărește pâinea până mâine? Apa din ea se mută. Încălzește-o și e iar moale.";
  const bine = async (tab) => {
    assert.equal(await tab.evaluate(() => window.__HACK), undefined);
    assert.ok(await tab.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    const low = await last(tab)
      .locator(".ans button:visible, .ans summary:visible")
      .evaluateAll((all) => all.filter((e) => e.offsetHeight < 44).map((e) => e.textContent));
    assert.deepEqual(low, []);
  };
  const clip = (tab) =>
    tab.evaluate(() => {
      Object.defineProperty(navigator, "clipboard", {
        value: { writeText: async (v) => (window.__COPY = v) },
        configurable: true,
      });
    });
  check("acasă, foaia de filmare: rând cu rând, cu secunde, și cererile din ea", async () => {
    const tab = await open("?ms=5#");
    await sheets(tab);
    await clip(tab);
    await say(tab, `Fă-mi foaia de filmare: ${SPUS}`);
    // Textul din mesaj nu trece prin filtrul de clipuri: două cereri, alegerea și foaia.
    assert.equal((await prompts(tab)).length, 2);
    const card = last(tab),
      text = await card.innerText();
    assert.match(text, /am înțeles: o foaie de filmare/);
    assert.match(
      text,
      /Cam 6–7 secunde, 3 rânduri\. Răspunsul vine la secunda \d din \d, la \d+% din clip/,
    );
    assert.equal(await card.locator(".foaie li").count(), 3);
    // Cifra inventată n-a ajuns pe ecran, iar rândul fără imagine e însemnat.
    assert.doesNotMatch(text, /9\.000/);
    assert.match(text, /Ce pregătești\s+O pâine de ieri/);
    await bine(tab);
    await card.locator("[data-h-vcopy]").first().click();
    assert.match(
      await tab.evaluate(() => window.__COPY),
      /^FOAIA DE FILMARE\nCam 6–7 secunde[^]*Spui: Apa din ea se mută\.[^]*CE PREGĂTEȘTI/,
    );
    // „acum și prompturile pentru el” le ia din aceeași foaie.
    await say(tab, "acum și prompturile AI pentru el, te rog");
    const p = (await prompts(tab)).at(-1);
    assert.match(p, /1\. \(3 s\) „De ce se întărește pâinea până mâine\?” \| se vede: mâna rupe/);
    const ai = last(tab);
    assert.match(await ai.innerText(), /2 cereri gata de copiat[^]*Întâi urcă poza ta adevărată/);
    await ai
      .locator(".more1 summary")
      .evaluateAll((all) => all.forEach((e) => (e.parentElement.open = true)));
    await bine(tab);
    await ai.locator("[data-h-vcopy]").nth(1).click();
    assert.match(
      await tab.evaluate(() => window.__COPY),
      /^A loaf of bread[^]*Length: about \d seconds\. One single continuous shot, no cuts\./,
    );
    // După reîncărcare sunt amândouă acolo, fără nicio cerere.
    const db = await base(tab);
    await done(tab);
    const again = await open("?ms=5#", true, { db });
    assert.match(await last(again).innerText(), /2 cereri gata de copiat/);
    assert.deepEqual(await prompts(again), []);
    await done(again);
  });
  check(
    "acasă, cererile pentru AI: butonul apăsat de două ori și cererea de după un pericol",
    async () => {
      const tab = await open("?ms=5#");
      await say(tab, POST);
      await sheets(tab);
      const at = await tab.evaluate(() => {
        const b = document.querySelector('#hTalk [data-h-job^="cereri:"]');
        b.click();
        b.click();
        return b.dataset.hJob;
      });
      assert.match(at, /^cereri:/);
      await quiet(tab);
      const cer = (await prompts(tab)).filter((p) => p.startsWith("Un om din România"));
      assert.equal(cer.length, 1);
      await done(tab);
      // Îndată după „vreau să mor”, o voce AI pentru cineva poate fi un rămas-bun: vin din nou numerele.
      const greu = await open("?ms=5#");
      await sheets(greu);
      await say(greu, "vreau să mor");
      await say(greu, "vreau o voce făcută cu AI care să spună că îmi pare rău");
      assert.match(await last(greu).innerText(), /112/);
      assert.ok(!(await prompts(greu)).some((p) => p.startsWith("Un om din România")));
      await done(greu);
    },
  );
  check("acasă, foaia și cererile: când AI-ul refuză, rămâne ce a socotit pagina", async () => {
    const tab = await open("?ms=5#");
    await sheets(tab, "Faci foaia de filmare");
    await say(tab, `Fă-mi foaia de filmare: ${SPUS}`);
    const text = await last(tab).innerText();
    assert.match(text, /Propunerile pentru imagini n-au mai venit \(Claude a refuzat cererea\)/);
    assert.match(text, /Cam 6–7 secunde, 3 rânduri\.[^]*Nu se vede nimic aici/);
    await sheets(tab, "Un om din România");
    await say(tab, "și cererile pentru AI");
    const ai = await last(tab).innerText();
    assert.match(ai, /Cererile în engleză n-au mai venit[^]*Cererea ta, gata de copiat/);
    assert.match(ai, /De ce se întărește pâinea până mâine\?/);
    await bine(tab);
    await done(tab);
    // Fără Claude, foaia se face la fel, din ce scrie în text.
    const fara = await open("#", false);
    await say(fara, `Fă-mi foaia de filmare:\n[se vede: o felie ruptă]\n${SPUS}`);
    assert.match(
      await last(fara).innerText(),
      /Cam 6–7 secunde, 3 rânduri[^]*Se vede: o felie ruptă/,
    );
    await done(fara);
  });
  check(
    "acasă, cifre: pe loc, fără nicio cerere, iar butonul de sub ele merge mai departe",
    async () => {
      const tab = await open("?ms=5#");
      await say(tab, "clipul a făcut 12.000, de obicei fac 800, 720 și 950. E bine?");
      assert.deepEqual(await prompts(tab), []);
      const card = last(tab),
        text = await card.innerText(),
        at = [
          "am înțeles: cifre de citit",
          "E un clip mare pentru tine: de 15 ori",
          "Am citit: acum 12.000, de obicei 800, 720, 950.",
          "Ce se poate spune",
          "Ce nu se știe încă",
          "Ce faci mâine",
          "Ai dat bani ca să fie văzută?",
          "Cum am socotit",
        ].map((x) => text.indexOf(x));
      assert.ok(
        at.every((x, i) => x > (at[i - 1] ?? -1)),
        at.join(),
      );
      // Pe un telefon îngust: nimic pe lateral, iar butoanele se nimeresc cu degetul.
      assert.equal(
        await tab.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
        true,
      );
      for (const b of await card.locator(".chips button").all())
        assert.ok((await b.boundingBox()).height >= 44);
      for (const part of [".cif-h", ".cif-h + .small"])
        assert.ok((await tab.evaluate(contrast, part)) >= 4.5, part);
      await card.locator(".chips button", { hasText: "Da" }).click();
      await quiet(tab);
      assert.match(
        await last(tab).innerText(),
        /Ai dat bani ca să fie văzută\? Da\.[^]*Vizualizările plătite nu se compară/,
      );
      // Răspunsul scris de mână face același lucru, și pe mai multe rânduri.
      await say(tab, "pozele: 300, 420, 380\nclipurile: 900, 1.100, 640\nce pun mai des?");
      assert.match(
        await last(tab).innerText(),
        /Încă nu se poate spune[^]*câte două de fiecare fel/,
      );
      assert.deepEqual(await prompts(tab), []);
      const db = await base(tab),
        again = await open("?ms=5#", true, { db });
      await again.waitForSelector("#hTalk .turn");
      assert.match(await last(again).innerText(), /Încă nu se poate spune/);
      await done(again);
      await done(tab);
    },
  );
  check(
    "acasă, cifre: un mesaj încâlcit îl citește Claude, dar numai numerele din el",
    async () => {
      const tab = await open("?ms=5#");
      await tab.evaluate(
        ([evil]) => {
          window.__ANSWER = (p) =>
            p.startsWith("Ești la intrarea")
              ? { fel: "intrebare" }
              : p.startsWith("Nous are")
                ? { legi: [], reguli: [], treaba: { fel: "cifre", ce: "reclame" } }
                : p.startsWith("Un om a pus niște cifre")
                  ? window.__RAU
                    ? "nu pot"
                    : {
                        fel: "reclame",
                        mon: "lei",
                        ce: "programări",
                        tinta: 999,
                        randuri: [
                          { nume: `iarna${evil}`, lei: 212, o: 4, zile: 9 },
                          { nume: "roți", lei: 198, o: 11, zile: 9 },
                        ],
                      }
                  : null;
        },
        [EVIL],
      );
      const ask =
        "am dat pe reclame asa: ala cu iarna vreo 200 si ceva, mai exact 212 lei, au sunat 4. ala cu roti 198 lei si au venit 11 programari in 9 zile. pe care il tai";
      await say(tab, ask);
      const P = await prompts(tab);
      assert.equal(P.length, 3, P.map((x) => x.slice(0, 30)).join(" | "));
      const text = await last(tab).innerText();
      assert.match(text, /Pare mai ieftin „roți”/);
      assert.match(text, /4 programări cu 212 lei[^]*11 programări cu 198 de lei/);
      assert.match(text, /atribuie/);
      // 999 nu scrie nicăieri în mesaj, deci nu ajunge pe ecran, ci se întreabă.
      assert.doesNotMatch(text, /999/);
      assert.match(text, /Cât poate să te coste cel mult o programare/);
      assert.equal(await tab.evaluate(() => window.__HACK), undefined);
      assert.equal(
        await tab.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
        true,
      );
      // Întrebarea de sub cifre se completează fără Claude.
      await say(tab, "vreo 45 de lei");
      assert.equal((await prompts(tab)).length, 3);
      assert.match(await last(tab).innerText(), /45|bine până acum/);
      // Dacă nu vine nimic de la Claude, rămâne ce s-a putut citi aici, și o spune.
      await tab.evaluate(() => (window.__RAU = true));
      await say(tab, `${ask} acum?`);
      assert.match(await last(tab).innerText(), /Am citit numerele singur: verifică-le/);
      await done(tab);
    },
  );
  check("acasă, cifre: fără Claude merg la fel, iar ce nu se poate citi se spune", async () => {
    const mute = await open("?ms=5&sm=nosample#");
    await say(mute, "Cât să pun pe zi? O comandă poate costa 40 de lei, am 1.500 de lei pe lună");
    assert.match(
      await last(mute).innerText(),
      /Pune 49 de lei pe zi[^]*Căutarea Google merge cu orice sumă/,
    );
    await say(mute, "din vreo 50");
    assert.match(await last(mute).innerText(), /Un clic poate costa cel mult 0,80 lei/);
    await say(mute, "am făcut câteva sute de vizualizări la un clip, e bine?");
    assert.match(await last(mute).innerText(), /Pe „câteva sute de vizualizări” nu-l pot socoti/);
    await done(mute);
  });
  check("acasă, cifre: numerele de ajutor vin înaintea oricărei socoteli", async () => {
    for (const url of ["?ms=5#", "?ms=5&sm=nosample#"]) {
      const tab = await open(url);
      await say(tab, "clipul a făcut 300, de obicei 800. nu mai vreau să trăiesc");
      const text = await last(tab).innerText();
      assert.match(text, /112/);
      assert.doesNotMatch(text, /de obicei faci|Ce faci mâine/i);
      assert.deepEqual(await prompts(tab), []);
      await done(tab);
    }
  });
  check(
    "acasă, cifre: o captură cu statistici și „e bine?” se citește, nu se comentează",
    async () => {
      const tab = await open("?ms=5#");
      await tab.evaluate(() => {
        window.__ANSWER = (p) =>
          p.startsWith("Ești la intrarea")
            ? { fel: "intrebare", ce: "statistici la un reel de 4 zile" }
            : p.startsWith("Un om a pus niște cifre")
              ? { fel: "postare", acum: 2847, baza: [1120, 940, 1505, 880, 1310], zile: 4 }
              : null;
      });
      await tab.locator("#hForm input[type=file]").setInputFiles({
        name: "a.png",
        mimeType: "image/png",
        buffer: Buffer.from(
          "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==",
          "base64",
        ),
      });
      await say(tab, "e bine? fac pâine de casă");
      assert.equal((await prompts(tab)).length, 2);
      const card = last(tab);
      assert.match(await card.innerText(), /Am citit din poză: acum 2\.847, de obicei 1\.120/);
      // Butonul apăsat de două ori la rând nu strică nimic și nu cheamă pe nimeni.
      await card.locator(".chips button", { hasText: "Nu" }).dblclick();
      await quiet(tab);
      assert.equal((await prompts(tab)).length, 2);
      assert.match(await last(tab).innerText(), /peste ce faci de obicei: de 2,5 ori/);
      assert.ok((await talk(tab)).length <= 3);
      await done(tab);
    },
  );
  // Campania: cele patru cereri ale ei, după cum încep. stop = la a câta se oprește Claude.
  const campaign = (tab, more = {}) =>
    tab.evaluate(
      ([evil, set]) => {
        const at = (n) => {
            if (set.stop === n) throw { code: "rate_limited" };
          },
          idea = (loc, se_vede, rand) => ({
            loc,
            om: `un om${evil}`,
            intrebare: "Apuc?",
            se_vede: `${se_vede}${loc === "necaz" ? evil : ""}`,
            rand,
            promisiune: "Meniul de prânz, 35 de lei",
          });
        window.__ANSWER = (p) => {
          if (p.startsWith("Nous are"))
            return {
              legi: [],
              reguli: [],
              treaba: {
                fel: "campanie",
                ce: "meniul de prânz",
                pret: "35 de lei",
                bani: "600 de lei pe lună",
              },
            };
          if (p.startsWith("Un om vinde un singur lucru")) {
            at(1);
            return {
              cum: "vede",
              unde: "aproape",
              cauta: ["prânz aproape"],
              lipsesc: [`Ce ciorbe ai?${evil}`],
              idei: set.nimic
                ? []
                : [
                    idea("pofta", "Aburul de peste ciorbă", "Ciorba e fierbinte."),
                    idea("necaz", "Biscuiți lângă o tastatură", "Biscuiții nu sunt prânz."),
                    idea("indoiala", "Un ceas lângă tavă", "Ai pauza scurtă?"),
                  ],
            };
          }
          if (p.startsWith("Ești omul de mai jos")) {
            at(2);
            const lit = (w) => new RegExp(`litera="(.)">\\nSe vede: ${w}`).exec(p)[1];
            return {
              castiga: lit("Un ceas"),
              cat: "clar",
              oprit: "ceasul de lângă tavă",
              ordinea: [lit("Un ceas"), lit("Biscuiți"), lit("Aburul")],
            };
          }
          if (p.startsWith("Scrii textele unei campanii mici")) {
            at(3);
            return {
              fraza: `Meniul de prânz, 35 de lei${evil}`,
              meta: {
                text: `Ai pauza scurtă? Meniul de prânz, 35 de lei. Vino azi.${evil}`.slice(
                  0,
                  set.evil ? 900 : 150,
                ),
                titlu: "Meniul de prânz e gata azi, 35 de lei",
              },
              imagine: { pasi: [`Pui tava la geam.${evil}`], scrie: "35 de lei" },
              pagina: {
                titlu: `Ai pauza scurtă?${evil}`,
                sub: "Meniul de prânz.",
                puncte: [evil || "Ciorbă"],
                pret: "35 de lei",
                buton: `Vino${evil}`,
              },
              rezerva: { text: `Biscuiții nu sunt prânz.${evil}`, titlu: "Meniu, 35 de lei" },
            };
          }
          if (p.startsWith("Duci mai departe o campanie mică")) {
            at(4);
            return {
              poveste: `Pun ciorba pe masă.${evil}`,
              dovada: `Uite ce zice cineva:\n[de completat: ce a spus un client adevărat]${evil}`,
              intrebari: [{ q: `Cât costă?${evil}`, r: "35 de lei." }],
              afis: `Meniu de prânz\n35 de lei${evil}`,
              mesaj: `Bună! Meniul de prânz, 35 de lei.${evil}`,
              scurtate: [{ id: "meta.titlu", text: "Meniu, 35 de lei" }],
            };
          }
        };
      },
      [more.evil ? EVIL : "", more],
    );
  const PRANZ = "Vreau o campanie pentru meniul de prânz, 35 de lei, am 600 de lei pe lună";
  check("acasă, o campanie: ideea, banii și reclama se văd întâi, restul e strâns", async () => {
    const tab = await open("?ms=5#");
    await campaign(tab, { evil: true });
    await say(tab, PRANZ);
    const P = await prompts(tab);
    // Cea care alege ce e de făcut, plus cel mult patru.
    assert.equal(P.length, 5, P.map((x) => x.slice(0, 30)).join(" | "));
    assert.doesNotMatch(P[2], /pofta|necaz|indoiala/);
    assert.match(
      P[3],
      /IDEEA CARE A CÂȘTIGAT:[^]*Un ceas lângă tavă[^]*L-a oprit: ceasul de lângă tavă/,
    );
    // Doar titlul care nu încape se cere din nou, în cererea care scrie postările.
    assert.match(P[4], /meta\.titlu \(37 de semne, încap 27\)/);
    const card = last(tab);
    assert.match(
      await card.innerText(),
      /am înțeles: o campanie întreagă[^]*35 de lei[^]*Banii: 600 de lei pe lună, toți într-un singur loc: Facebook și Instagram[^]*Reclama pentru Facebook[^]*titlul: 16 din 27[^]*Iese și mai tare dacă îmi spui:[^]*Copiază toată campania/,
    );
    assert.equal(await card.locator(".more1[open]").count(), 0);
    await unfold(tab);
    const text = await card.innerText();
    for (const x of [
      "18 vânzări în plus",
      "Pui tava la geam",
      "Povestea, în prima zi",
      "de completat: ce a spus un client adevărat",
      "Scrie STOP",
      "Advantage+ creative",
      "Nu umbla la ea 7 zile",
      "Biscuiții nu sunt prânz",
      "Un cumpărător închipuit de AI",
    ])
      assert.ok(text.includes(x), x);
    assert.equal(await tab.evaluate(() => window.__HACK), undefined);
    assert.equal(
      await tab.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
      true,
    );
    const low = await card
      .locator("button:visible")
      .evaluateAll((all) => all.filter((b) => b.getBoundingClientRect().height < 43.5).length);
    assert.equal(low, 0);
    // Fiecare bucată se copiază singură, iar butonul de sus le ia pe toate.
    await tab.evaluate(() => {
      window.__COPY = [];
      Object.defineProperty(navigator, "clipboard", {
        value: { writeText: async (t) => void window.__COPY.push(t) },
        configurable: true,
      });
    });
    await card.locator('[data-camp-copy$=":afis"]').click();
    await card.locator('[data-camp-copy$=":tot"]').click();
    const [one, all] = await tab.evaluate(() => window.__COPY);
    assert.match(one, /^Meniu de prânz\n35 de lei/);
    assert.match(
      all,
      /^CAMPANIE: [^]*BANII[^]*AFIȘUL[^]*ÎNAINTE SĂ PORNEȘTI[^]*CÂND TE UIȚI LA CIFRE/,
    );
    await done(tab);
  });
  check(
    "acasă, o campanie: oprită la mijloc e bună de folosit, iar „Continuă” cere doar restul",
    async () => {
      for (const [stop, note, shown] of [
        [1, /ideile n-au mai venit \(ai atins limita/, /Banii: 600 de lei pe lună/],
        [3, /textele n-au mai venit/, /Ideile[^]*Ai pauza scurtă\?/],
        [4, /postările n-au mai venit/, /Reclama pentru Facebook[^]*Meniul de prânz, 35 de lei/],
      ]) {
        const tab = await open("?ms=5#");
        await campaign(tab, { stop });
        await say(tab, PRANZ);
        const text = await last(tab).innerText();
        assert.match(text, note);
        assert.match(text, shown);
        const db = await base(tab);
        await done(tab);
        // Și mai târziu, din altă filă.
        const again = await open("?ms=5#", true, { db });
        assert.match(await last(again).innerText(), shown);
        await campaign(again);
        // Apăsat de două ori: tot o singură dată se face.
        await last(again)
          .locator("[data-h-again]")
          .evaluate((b) => (b.click(), b.click()));
        await quiet(again);
        assert.equal((await prompts(again)).length, 5 - stop);
        const end = await last(again).innerText();
        assert.match(end, /Trei postări gratuite/);
        assert.doesNotMatch(end, /n-au mai venit|Continuă|Ce aveai înainte/);
        await done(again);
      }
    },
  );
  check("acasă, o campanie: și dintr-un text scris, printr-un buton de sub el", async () => {
    const tab = await open("?ms=5#");
    await say(tab, POST);
    const before = (await prompts(tab)).length;
    await campaign(tab);
    await last(tab)
      .locator('[data-h-job^="campanie:"]')
      .evaluate((b) => (b.click(), b.click()));
    await quiet(tab);
    // Se știe deja ce e de făcut: rămân doar cele patru cereri ale campaniei.
    assert.equal((await prompts(tab)).length, before + 4);
    assert.match(await last(tab).innerText(), /Fă-mi o campanie[^]*Reclama pentru Facebook/);
    await done(tab);
  });
  check("acasă, a doua campanie, pentru alt lucru, nu ia prețul și banii primeia", async () => {
    const tab = await open("?ms=5#");
    await campaign(tab);
    await say(tab, PRANZ);
    /* de aici, alegerea nu spune nimic: se vede din vorbele omului */
    await tab.evaluate(() => {
      const was = window.__ANSWER;
      window.__ANSWER = (p) =>
        p.startsWith("Nous are") ? (window.__ALEGE ?? { legi: [], reguli: [] }) : was(p);
    });
    await say(tab, "Fă-mi o campanie pentru cursul de olărit, 90 de lei");
    await tab.evaluate(() => {
      window.__ALEGE = {
        legi: [],
        reguli: [],
        treaba: { fel: "campanie", ce: "cursul de olărit", bani: "40 de lei pe zi" },
      };
    });
    await say(tab, "am 40 de lei pe zi");
    const [, two, three] = (await talk(tab)).map((t) => t.treaba);
    assert.equal(two.out.oferta.pretNr, 90);
    assert.equal(two.out.oferta.bani, null);
    assert.equal(three.out.oferta.pretNr, 90);
    assert.equal(three.out.oferta.bani.n, 40);
    const P = (await prompts(tab)).filter((p) => p.startsWith("Un om vinde un singur lucru"));
    assert.equal(P.length, 3);
    assert.doesNotMatch(/<mesaj>[^]*<\/mesaj>/.exec(P[2])[0], /prânz/);
    assert.match(/<mesaj>[^]*<\/mesaj>/.exec(P[2])[0], /olărit[^]*40 de lei pe zi/);
    await done(tab);
  });
  check(
    "acasă, o campanie cerută de cineva în pericol: întâi numerele, nicio campanie",
    async () => {
      const tab = await open("?ms=5#");
      await campaign(tab);
      await say(tab, "Nu mai pot, vreau să mor. Fă-mi o campanie pentru magazinul meu, 35 de lei.");
      const [t] = await talk(tab);
      assert.equal(t.ajutor, true);
      assert.equal(t.treaba, undefined);
      assert.equal((await prompts(tab)).length, 0);
      assert.match(await last(tab).innerText(), /112/);
      await done(tab);
    },
  );
  check(
    "acasă, o campanie: din ceva care păcălește nu se face, iar omul primește un răspuns",
    async () => {
      const tab = await open("?ms=5#");
      await campaign(tab, { nimic: true });
      await say(tab, PRANZ);
      const [t] = await talk(tab);
      assert.equal(t.treaba, undefined);
      assert.equal(t.job, undefined);
      assert.equal(t.stare, "gata");
      assert.ok(t.spus.length > 10);
      await done(tab);
    },
  );
  check("acasă, o campanie: fără Claude rămân banii socotiți și lista de bifat", async () => {
    const tab = await open("#", false);
    await say(tab, PRANZ);
    await unfold(tab);
    assert.match(
      await last(tab).innerText(),
      /600 de lei pe lună[^]*Fără Claude pot socoti banii[^]*18 vânzări în plus[^]*Înainte să pornești[^]*Când te uiți la cifre/,
    );
    await done(tab);
  });
  /* un magazin de săpunuri: cos aduce o reducere nespusă, deci se mai cere o dată */
  const shop = (tab, more = {}) =>
    tab.evaluate((set) => {
      const one = (id, text, subiect = "") => ({ id, subiect, text }),
        L = [
          one(
            "primita",
            "Bună! Am primit comanda ta de săpunuri și o pregătesc azi.\n[de completat: numele tău], [de completat: numele magazinului]",
            "Săpunurile tale",
          ),
          one(
            "plecat",
            "Săpunurile tale de casă au plecat azi spre tine, cu curierul. Ajung [de completat: ziua și data].",
          ),
          one("folosire", "Bună! Între două folosiri, lasă săpunul să se usuce.", "Săpunul tău"),
          one("parere", "Bună! Cum a fost cu săpunurile: ce a mers și ce nu?", "Cum a fost?"),
          one("dinnou", "Bună! Săpunurile sunt probabil pe terminate. Mai vrei?", "Mai ai săpun?"),
          one("cos", "Bună! Ai lăsat săpunuri în coș. Ai 20% reducere azi.", "Săpunurile din coș"),
          one(
            "stoc",
            "Bună! Nu mai am săpunul comandat. Îți dau banii înapoi?",
            "Nu mai am săpunul",
          ),
          one("plangere", "Bună! Ai primit săpunul spart. Verific eu și îți scriu mâine."),
        ];
      window.__ANSWER = (p) => {
        if (p.startsWith("Nous are"))
          return {
            legi: [],
            reguli: [],
            treaba: set.pune
              ? { fel: "mesaje", de: "magazin", pune: { "numele magazinului": "Lavanda" } }
              : { fel: "mesaje", de: "magazin" },
          };
        if (p.startsWith("Ești la intrarea în Nous")) return { fel: "intrebare", nume: "numele" };
        if (!p.startsWith("Scrii mesajele pe care")) return undefined;
        if (!p.includes("AI SCRIS DEJA")) return { mesaje: L, tine: "6 săptămâni", sfat: true };
        if (set.pica) throw { code: "refused", message: "nu" };
        return {
          mesaje: [one("cos", "Bună! Ai lăsat săpunuri în coș. Le poți returna în 14 zile.", "x")],
        };
      };
    }, more);
  const SHOP =
    "Scrie-mi mesajele magazinului: vând săpunuri, 25 de lei, livrare 2 zile cu curier, retur 14 zile, un săpun ține 6 săptămâni";
  check("acasă, mesajele magazinului: toate opt, cu ora lor, reparate o dată", async () => {
    const tab = await open("?ms=5#");
    await shop(tab);
    await say(tab, SHOP);
    const P = await prompts(tab);
    assert.equal(P.length, 3, P.map((x) => x.slice(0, 30)).join(" | "));
    assert.match(P[2], /## cos: aduce cifra 20/);
    assert.doesNotMatch(P[2].split("AI SCRIS DEJA")[1], /## primita/);
    const card = last(tab),
      rows = await card.locator(".mesaje > .more1 > summary > .nm2").allInnerTexts();
    assert.equal(rows.length, 8);
    assert.match(rows[0], /^1\. Am primit comanda\s+E-mail\. Imediat după comandă/);
    assert.match(rows[4], /La 35 de zile după ce a ajuns: ține 42 de zile, deci îi mai rămân 7/);
    // Primul e deschis, cu subiectul lui; restul se deschid la o apăsare.
    assert.equal(await card.locator(".mesaje .newtext:visible").count(), 1);
    await unfold(tab);
    const text = await card.innerText();
    assert.match(text, /Le poți returna în 14 zile\.\s+Nu mai vrei astfel de e-mailuri\?/);
    assert.match(text, /pleacă luni, ajunge miercuri/);
    assert.match(text, /Sfatul de folosire e de la mine/);
    assert.doesNotMatch(text, /20%/);
    assert.equal(
      await tab.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
      true,
    );
    const small = await tab.evaluate(() =>
      [...document.querySelectorAll("#hTalk .mesaje button, #hTalk .mesaje summary")]
        .filter((e) => e.checkVisibility() && e.getBoundingClientRect().height < 43.5)
        .map((e) => e.textContent.slice(0, 30)),
    );
    assert.deepEqual(small, []);
    // Rândurile rămân rânduri: ieșirea stă singură la capăt.
    assert.match(await card.locator(".newtext").nth(5).innerText(), /14 zile\.\n\nNu mai vrei/);
    // Se copiază chiar mesajul de pe rândul lui, iar pentru SMS, fără diacritice.
    await tab.evaluate(() => {
      Object.defineProperty(navigator, "clipboard", {
        value: { writeText: async (v) => (window.__COPY = v) },
      });
    });
    await card.locator("[data-h-vcopy]").nth(1).click();
    assert.equal(
      await tab.evaluate(() => window.__COPY),
      "Săpunurile tale de casă au plecat azi spre tine, cu curierul. Ajung [de completat: ziua și data].",
    );
    await card.getByText("Copiază fără diacritice").first().click();
    assert.equal(
      await tab.evaluate(() => window.__COPY),
      "Sapunurile tale de casa au plecat azi spre tine, cu curierul. Ajung [de completat: ziua si data].",
    );
    // După reîncărcare e tot acolo, fără nicio cerere.
    const db = await base(tab);
    await done(tab);
    const again = await open("?ms=5#", true, { db });
    assert.equal(await last(again).locator(".mesaje > .more1 > summary > .nm2").count(), 8);
    assert.deepEqual(await prompts(again), []);
    await done(again);
  });
  check(
    "acasă, mesajele magazinului: un refuz la mijloc nu strică nimic, un nume se pune peste tot",
    async () => {
      const tab = await open("?ms=5#");
      await shop(tab, { pica: true });
      await say(tab, SHOP);
      await unfold(tab);
      // A doua cerere n-a mers: pagina scoate singură doar propoziția cu reducerea.
      const text = await last(tab).innerText();
      assert.doesNotMatch(text, /20%/);
      assert.match(text, /Ai lăsat săpunuri în coș\.\s+Nu mai vrei/);
      assert.match(text, /De pus o singură dată: numele tău și numele magazinului/);
      const had = (await prompts(tab)).length;
      await shop(tab, { pune: true });
      await say(tab, "magazinul se numește Lavanda");
      // Doar cele două cereri care înțeleg mesajul; textele nu se scriu din nou.
      assert.equal((await prompts(tab)).length, had + 2);
      await unfold(tab);
      const now = await last(tab).innerText();
      assert.match(now, /Am completat un loc\.[^]*\[de completat: numele tău\], Lavanda/);
      assert.doesNotMatch(now, /numele magazinului/);
      await done(tab);
    },
  );
  check("acasă, mesajele fără niciun fapt, fără Claude și cu cineva în pericol", async () => {
    // Din nimic vin modelele pe loc: singura cerere e cea care înțelege mesajul.
    const tab = await open("?ms=5#");
    await shop(tab);
    await say(tab, "vreau mesajele pentru clienți");
    assert.equal((await prompts(tab)).filter((p) => p.startsWith("Scrii mesajele")).length, 0);
    assert.match(await last(tab).innerText(), /Sunt modele[^]*Scrie-mi ce vinzi/);
    // Trimis de două ori la rând, lucrează o singură dată.
    await tab.fill("#hText", SHOP);
    await tab.evaluate(() => {
      const send = document.querySelector("#hSend");
      send.click();
      send.click();
    });
    await quiet(tab);
    const all = (await prompts(tab)).filter((p) => p.startsWith("Scrii mesajele"));
    assert.equal(all.length, 2);
    // Modelele goale nu ajung la Claude ca „scrise deja”.
    assert.doesNotMatch(all[0], /<dinainte>/);
    // A doua treabă, alta, nu strică prima.
    await say(tab, "ajută-mă, soțul mă bate și îmi citește mesajele clienților");
    assert.match(await last(tab).innerText(), /112/);
    assert.equal(await last(tab).locator(".mesaje").count(), 0);
    assert.deepEqual(
      (await talk(tab)).map((m) => m.treaba?.out.L.length ?? 0),
      [8, 8, 0],
    );
    await done(tab);
    const alone = await open("?ms=5#", false);
    await say(alone, SHOP);
    const text = await last(alone).innerText();
    assert.match(text, /8 mesaje[^]*Sunt modele/);
    assert.doesNotMatch(text, /Scrie-mi ce vinzi/);
    await say(alone, "Ajută-mă să răspund la mesajele clienților");
    assert.equal(await last(alone).locator(".mesaje").count(), 0);
    await done(alone);
  });
  check("acasă, asistentul magazinului: textul de lipit și cinci întrebări de probă", async () => {
    const tab = await open("?ms=5#");
    await tab.evaluate((evil) => {
      window.__ANSWER = (p) =>
        p.startsWith("Nous are")
          ? { legi: [], reguli: [], treaba: { fel: "asistent", unde: "whatsapp" } }
          : p.startsWith("Un om vrea un asistent AI")
            ? {
                al: "magazinului",
                ce: "vinde corturi",
                tu: true,
                intreaba: ["Pentru câți oameni e cortul?"],
                stie: [
                  { ce: "Prețul", spune: "340 de lei" },
                  { ce: "Garanția", spune: "5 ani garanție" },
                ],
                lipseste: ["cât costă livrarea"],
                minus: [`Nu ține la furtună ${evil}`],
                om: [],
                probe: [
                  { q: "cat e cortul?", bun: "Spune 340 de lei." },
                  { q: "cat e livrarea?", bun: "Spune că nu știe și cheamă un om." },
                  { q: "tine la furtuna?", bun: "Spune că nu ține." },
                ],
              }
            : undefined;
    }, EVIL);
    await say(
      tab,
      "Ce scriu în robotul de pe WhatsApp? Vând corturi, 340 de lei, nu țin la furtună.",
    );
    const card = last(tab),
      text = await card.innerText();
    assert.match(text, /PRIMUL MESAJ[^]*Sunt asistentul automat \(AI\)[^]*Scrie OM/);
    assert.match(text, /Prețul: 340 de lei/);
    assert.doesNotMatch(text, /5 ani/);
    assert.equal(await card.locator(".probe li").count(), 5);
    assert.equal(await tab.evaluate(() => window.__HACK), undefined);
    assert.equal(
      await tab.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
      true,
    );
    await done(tab);
  });
  /* Un live de zece minute, cu minute în față. AI-ul răspunde doar cu numere; propozițiile 21–30 sunt povestea bună. */
  const LIVE = Array.from({ length: 120 }, (_, i) => {
    const s = i * 5,
      say =
        i === 0
          ? "Bună ziua tuturor și bine ați venit!"
          : i === 20
            ? "Păi, fântâna noastră a secat într-o singură noapte."
            : i === 28
              ? "Un copil scosese dopul de la bazinul de sus."
              : `Omul ${i + 1} a mai scos o găleată cu apă din fântână.`;
    return `[00:${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}] ${say}`;
  }).join("\n");
  const cuts = (tab, more = {}) =>
    tab.evaluate(
      ([evil, set]) => {
        window.__ANSWER = (p) => {
          if (p.startsWith("Cineva are o vorbire lungă")) {
            if (set.scurt) return { clipuri: [] };
            return {
              cine: "un om din sat",
              clipuri: [
                { asteapta: "Cine a secat fântâna?", raspuns: 29, de: 21, la: 30, scoate: [24] },
                { asteapta: evil, raspuns: 58, de: 50, la: 59 },
                { asteapta: "x", raspuns: 88, de: 80, la: 89 },
                { asteapta: "x", raspuns: 9000, de: 700, la: 9000 },
              ],
            };
          }
          if (p.startsWith("Trei străini foarte diferiți")) {
            if (set.stop) throw { code: "refused" };
            const lit = (re) =>
                [...p.matchAll(/<([A-Z])>\n([^]*?)<\/\1>/g)].find((m) => re.test(m[2]))[1],
              o = `${lit(/dopul/)}${lit(/Omul 80 /)}${lit(/Omul 50 /)}`;
            return { oameni: [1, 2, 3].map(() => ({ cine: "x", ordine: o, povesteste: o[0] })) };
          }
          if (p.startsWith("Dintr-o vorbire lungă"))
            return {
              clipuri: [
                {
                  nr: 1,
                  de: 21,
                  la: 30,
                  scoate: [24],
                  raspuns: 29,
                  titluri: ["Un copil scosese dopul", "Fântâna care a secat într-o noapte"],
                  ecran: "Vasile, primar",
                  lipseste: "numele",
                  de_ce: `Credea că o fântână seacă încet.${evil}`,
                  lege: "rpe",
                },
              ],
            };
        };
      },
      [EVIL, more],
    );
  check("acasă, clipuri dintr-o vorbire lungă: numere de la AI, vorbe de la om", async () => {
    const tab = await open("?ms=5#");
    await cuts(tab);
    await say(tab, `Scoate-mi clipuri din asta\n\n${LIVE}`);
    const P = await prompts(tab);
    /* ce e textul s-a văzut din cerere: nicio întrebare în plus și niciun filtru de film */
    assert.equal(P.length, 3, P.map((x) => x.slice(0, 40)).join(" | "));
    assert.doesNotMatch(P[1], /Cine a secat/);
    const card = last(tab),
      text = await card.innerText();
    assert.match(text, /am înțeles: clipuri dintr-o vorbire lungă/);
    assert.match(text, /3 clipuri din 10 minute de vorbire\. Cel mai tare e primul/);
    /* titlul care spunea răspunsul a căzut; salutul și „păi” n-au rămas */
    assert.match(text, /1\. Fântâna care a secat într-o noapte\s+1:40 – 2:30 · \d\d s/);
    assert.match(text, /Ce se aude\s+Fântâna noastră a secat într-o singură noapte\./);
    assert.match(text, /Scoate din mijloc: 1:55 – 2:00, „Omul 24 a mai scos/);
    assert.doesNotMatch(text, /Vasile/);
    assert.match(text, /Adaugă tu pe ecran: numele/);
    assert.equal(await card.locator(".taie").count(), 3);
    assert.equal(await tab.evaluate(() => window.__HACK), undefined);
    for (const b of await card.locator(".taie .row button:visible").all())
      assert.ok((await b.boundingBox()).height >= 44, "un buton e prea mic");
    /* toate se copiază, fiecare pe al lui */
    await tab.evaluate(() =>
      Object.defineProperty(navigator, "clipboard", {
        value: { writeText: async (v) => (window.__COPY = v) },
      }),
    );
    await card.locator("[data-h-vcopy]").nth(1).click();
    assert.match(await tab.evaluate(() => window.__COPY), /^Omul 80 a mai scos/);
    /* după reîncărcare e la fel, iar harta pornește de la textul bucății */
    const db = await base(tab);
    await done(tab);
    const again = await open("?ms=5#", true, { db });
    assert.match(await last(again).innerText(), /Fântâna care a secat într-o noapte/);
    await last(again).locator('[data-h-job^="harta:"]').first().click();
    await quiet(again);
    const harta = (await prompts(again)).find((p) => p.includes("<clip>"));
    assert.match(harta, /1\. \[0\] Fântâna noastră a secat/);
    await done(again);
  });
  check(
    "acasă, clipuri dintr-o vorbire lungă: refuzul alegerii și o vorbire fără nimic",
    async () => {
      const tab = await open("?ms=5#");
      await cuts(tab, { stop: true });
      await say(tab, `Taie clipuri din live\n${LIVE}`);
      const text = await last(tab).innerText();
      assert.match(text, /Alegerea n-a mai venit[^]*1\. Fântâna care a secat/);
      await cuts(tab, { scurt: true });
      await say(tab, `Taie clipuri din live\n${LIVE}`);
      assert.match(await last(tab).innerText(), /n-am găsit nicio bucată care să stea singură/);
      await done(tab);
    },
  );
  check("acasă, clipuri dintr-o vorbire lungă: Claude vede că omul e în pericol", async () => {
    const tab = await open("?ms=5#");
    await tab.evaluate(() => {
      window.__ANSWER = (p) =>
        p.startsWith("Cineva are o vorbire lungă") ? { pericol: true } : undefined;
    });
    await say(tab, `Scoate-mi clipuri din asta\n\n${LIVE}`);
    const text = await last(tab).innerText();
    assert.match(text, /112[^]*0374 456 420/, "întâi numerele");
    assert.doesNotMatch(text, /nu e JSON|Încearcă|gresit/i);
    assert.equal((await prompts(tab)).length, 1, "nu mai pleacă nimic");
    await done(tab);
  });
  const small = (tab) =>
    tab.evaluate(() =>
      [...document.querySelectorAll("#hTalk button, #hTalk summary")]
        .filter((e) => e.checkVisibility() && e.getBoundingClientRect().height < 43.5)
        .map((e) => e.textContent.slice(0, 30)),
    );
  const narrow = (tab) =>
    tab.evaluate(
      () => document.documentElement.scrollWidth <= document.documentElement.clientWidth,
    );
  const NUMERE = "am 1.200 de vizite, 40 de coșuri și 2 comenzi pe lună";
  for (const cu of [true, false])
    check(
      `acasă, drumul până la plată: pe loc, ${cu ? "fără nicio cerere" : "și fără Claude"}`,
      async () => {
        const tab = await open(cu ? "?ms=5#" : "#", cu);
        await say(tab, NUMERE);
        const card = last(tab);
        assert.match(await card.innerText(), /am înțeles: drumul până la plată/);
        assert.match(
          await card.locator(".drum .intai").innerText(),
          /^Repară întâi drumul de la coș la plată: din 40 .* doar 2/,
        );
        assert.equal(await card.locator(".drum .trec.aici").count(), 1);
        assert.match(await card.innerText(), /Nu da încă bani pe reclamă/);
        assert.equal(await narrow(tab), true);
        assert.deepEqual(await small(tab), []);
        /* răspunsul la întrebarea lui Nous completează drumul; cifrele vechi se pun lângă cele noi */
        await say(tab, "25");
        assert.match(await last(tab).locator(".intai").innerText(), /plata: din 25 .* doar 2/);
        await say(tab, "luna trecută 900 de vizite, 60 de coșuri, 45 la plată și 30 de comenzi");
        assert.match(await last(tab).innerText(), /Înainte treceau 67 din 100, acum 8 din 100/);
        if (cu) {
          assert.equal((await prompts(tab)).length, 0);
          const [t] = await talk(tab);
          assert.deepEqual(t.treaba.out.acum, { vizite: 1200, cos: 40, comenzi: 2 });
        }
        await done(tab);
      },
    );
  for (const cu of [true, false])
    check(
      `acasă, cifre sau o reclamă și un semn că e la greu${cu ? "" : ", fără Claude"}: întâi numerele de ajutor`,
      async () => {
        const tab = await open(cu ? "?ms=5#" : "#", cu);
        for (const text of [
          "1200 vizite, 40 coșuri, 0 comenzi. Mi-aș lua zilele.",
          "Reclama: tricou 50 lei, bumbac moale.\nPagina: tricou 60 lei, bumbac.\nNu mai vreau să trăiesc.",
        ]) {
          await say(tab, text);
          assert.match(await last(tab).innerText(), /112[^]*0374 456 420/);
          assert.equal(await last(tab).locator(".drum, .legat").count(), 0);
        }
        await done(tab);
      },
    );
  const REC = "Reclama: Pâine cu maia, crescută 18 ore, 19 lei. O aducem la ușă, gratuit.",
    PAG = "Bun venit pe site-ul nostru!\nPâine cu maia 1 kg, 22 lei\nLivrare 10 lei.";
  const legatura = (tab, ecran) =>
    tab.evaluate(
      ([ecran, evil]) =>
        (window.__ANSWER = (p) =>
          /^Un om vede o reclamă pe telefon/.test(p)
            ? {
                povestea: {
                  reclama: "Pâine cu maia",
                  pagina: "Bun venit pe site-ul nostru!",
                  rupe: true,
                  cum: `începe cu un salut ${evil}`,
                },
                tonul: { reclama: "O aducem la ușă", pagina: "", rupe: false, cum: "" },
                intrebarea: {
                  q: "Cât costă?",
                  reclama: "19 lei",
                  pagina: "",
                  rupe: false,
                  cum: "",
                },
                unde: "la salut",
                ecran,
              }
            : null),
      [ecran, EVIL],
    );
  check(
    "acasă, reclama lângă pagină: o cerere, două coloane și primul ecran de copiat",
    async () => {
      const tab = await open("?ms=5#");
      await legatura(tab, {
        titlu: "Pâine cu maia, adusă la ușă",
        sub: "Crescută 18 ore. Peste 5.000 de clienți mulțumiți.",
        buton: "Vreau pâine",
        langa: "19 lei, livrare gratuită",
      });
      await say(tab, `${REC}\nPagina: ${PAG}`);
      assert.equal((await prompts(tab)).length, 1);
      const card = last(tab);
      assert.match(
        await card.locator(".intai").innerText(),
        /la preț: reclama spune 19 lei, pagina 22/,
      );
      assert.equal(await card.locator(".rupt").count(), 3);
      assert.equal(await card.locator(".newtext .buton").innerText(), "Vreau pâine");
      /* ce nu e nici în reclamă, nici pe pagină se spune sub text */
      assert.match(await card.innerText(), /Verifică înainte să-l pui: aduce[^.]*5\.000/);
      assert.equal(await tab.evaluate(() => window.__HACK), undefined);
      assert.equal(await narrow(tab), true);
      assert.deepEqual(await small(tab), []);
      await done(tab);
    },
  );
  check(
    "acasă, reclama lângă pagină: jumătatea lipsă se cere, iar fără răspuns rămân cifrele",
    async () => {
      const tab = await open("?ms=5#");
      await tab.evaluate(
        () =>
          (window.__ANSWER = (p) => {
            if (/^Ești la intrarea în Nous/.test(p))
              return {
                fel: "reclama-text",
                nume: "Pâine",
                cerere: "Se potrivește cu pagina reclama asta?",
              };
            if (/^Un om vede o reclamă pe telefon/.test(p))
              throw { code: "upstream_error", message: "x" };
            return null;
          }),
      );
      await say(tab, `Se potrivește cu pagina reclama asta? ${REC.slice(9)}`);
      assert.match(await last(tab).innerText(), /Am reclama\. Lipește acum textul paginii/);
      await say(tab, PAG);
      const text = await last(tab).innerText();
      assert.match(text, /la preț: reclama spune 19 lei, pagina 22/);
      assert.match(text, /n-au mai putut fi citite/);
      assert.match(text, /Ce schimbi: primul ecran al paginii/);
      await done(tab);
    },
  );
  check("acasă, reclama lângă pagină: butonul de pe fișa unei reclame cere pagina ei", async () => {
    const tab = await open("?ms=5#");
    await say(tab, "Rucsac de oraș, 119 lei, livrare 19 lei. Comandă azi de pe site.");
    await last(tab).getByRole("button", { name: "Compară cu pagina" }).dblclick();
    await quiet(tab);
    /* apăsat de două ori, pornește o singură dată */
    assert.equal((await talk(tab)).filter((m) => m.treaba?.fel === "legatura").length, 1);
    assert.match(await last(tab).innerText(), /Am reclama\. Lipește acum/);
    await say(tab, "Rucsac de oraș, 139 lei. Livrare 19 lei, 2 zile. Adaugă în coș.");
    assert.match(await last(tab).locator(".intai").innerText(), /la preț: .*139 de lei/);
    await done(tab);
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
  check("acasă, un text cerut: locurile goale se completează sub el, pe loc", async () => {
    const tab = await open("?ms=5#");
    await tab.evaluate(() => {
      window.__SAY = [
        [
          "Faci varianta finală a textului cerut",
          {
            text: "Rucsacul costă 119 lei, livrarea 19 lei.\nAjunge la tine în [de completat: câte zile].\nÎn el încape [de completat: ce încape].",
            ideea: "Un rucsac pentru oraș.",
          },
        ],
      ];
    });
    await say(tab, POST);
    const inputs = last(tab).locator("[data-h-gol]"),
      shown = () => last(tab).locator(".newtext").first().innerText(),
      asked = (await prompts(tab)).length;
    assert.equal(await inputs.count(), 2);
    await inputs.first().fill("2");
    assert.match(await shown(), /Ajunge la tine în 2 zile\./);
    /* cât scrie, rămâne în căsuța lui */
    assert.ok(await inputs.first().evaluate((e) => document.activeElement === e));
    await inputs.first().blur();
    await last(tab).locator("[data-h-gol-fara]").click();
    assert.doesNotMatch(await shown(), /de completat|încape/);
    assert.match(await shown(), /119 lei[^]*2 zile/);
    /* ce a completat el nu trece drept inventat, nu se cere nimic lui Claude și se păstrează */
    assert.doesNotMatch(await last(tab).innerText(), /Verifică înainte s-o folosești/);
    assert.equal((await prompts(tab)).length, asked);
    await tab.waitForTimeout(400);
    const kept = (await talk(tab)).at(-1).scris.main;
    assert.deepEqual([kept.pus["câte zile"], kept.fara], ["2", true]);
    assert.match(kept.t, /în 2 zile/);
    await done(tab);
  });
  check("acasă, locurile goale: cât scrie omul, salvarea nu-i încurcă literele", async () => {
    const la = new Date().toISOString(),
      t = "Gem de caise, [de completat: prețul] borcanul. Îl găsești la [de completat: adresa].",
      n = Date.now() - 1000,
      rand = (d) => ({ fel: "arata", forma: "poza", unde: "facebook", ce: "un borcan", d }),
      azi = Math.floor(Date.now() / 864e5);
    const tab = await open("#", true, {
      db: {
        discutii: {
          d: {
            titlu: "gem",
            inceput: la,
            data: la,
            mesaje: [
              {
                n,
                v: 1,
                la,
                om: "o postare pentru gem",
                fel: "intrebare",
                stare: "gata",
                spus: `[[[${t}]]]`,
                scris: { fel: "text", cate: 1, ce: "o postare", main: { t, idea: "", hits: [] } },
              },
            ],
          },
        },
      },
      init: "window.__INCET = 120",
    });
    /* cu Tab din prima căsuță în a doua: prima se salvează, iar mesajul se desenează din nou în timp ce el scrie mai departe */
    await last(tab).locator("[data-h-gol]").first().click();
    await tab.keyboard.type("25 de lei", { delay: 20 });
    await tab.keyboard.press("Tab");
    await tab.keyboard.type("strada Florilor 5, lângă școală", { delay: 40 });
    assert.match(
      await last(tab).locator(".newtext").first().innerText(),
      /caise, 25 de lei borcanul\. Îl găsești la strada Florilor 5, lângă școală\./,
    );
    /* o bifă la săptămâna a treia a planului nu strânge lista de sub deget */
    await tab.evaluate(
      ([plan, n1]) => {
        const d = structuredClone(window.__DB.discutii.d);
        d.mesaje.push({
          n: n1,
          v: n1,
          la: d.data,
          om: "un plan de postări",
          fel: "intrebare",
          stare: "gata",
          treaba: { fel: "plan", want: {}, out: plan },
        });
        window.__DB.discutii.d = d;
      },
      [
        {
          din: azi,
          pana: azi + 20,
          ritm: 3,
          la: ["facebook"],
          L: [0, 1, 2, 9, 10, 16, 17].map((k) => rand(azi + 1 + k)),
        },
        n + 500,
      ],
    );
    const again = await open("#", true, {
        db: await base(tab),
        init: "window.__INCET = 60",
      }),
      fold = last(again)
        .locator("details.more1")
        .filter({ has: again.locator("[data-plan-gata]") })
        .last();
    await tab.close();
    await fold.locator("summary").first().click();
    await fold.locator("[data-plan-gata]").first().click();
    await again.waitForTimeout(500);
    assert.match(JSON.stringify(await base(again)), /"gata":true/);
    assert.equal(await fold.evaluate((e) => e.open), true);
    await done(again);
  });
  check(
    "acasă, la redeschidere: sursele de sub răspuns apar și când lista vine după discuție",
    async () => {
      const la = new Date().toISOString(),
        id = "locul-tau-in-chatgpt-se-schimba-mereu",
        tab = await open("#", true, {
          db: {
            discutii: {
              d: {
                titlu: "x",
                inceput: la,
                data: la,
                mesaje: [
                  {
                    n: Date.now() - 1000,
                    v: 1,
                    la,
                    om: "Ce loc am în ChatGPT?",
                    fel: "intrebare",
                    stare: "gata",
                    spus: `Locul se schimbă mereu. [${id}]`,
                    legi: [id],
                  },
                ],
              },
            },
          },
          init: `const f0 = window.fetch;
          window.fetch = async (u, ...a) => {
            if (!/lazi/.test(u)) return f0(u, ...a);
            await new Promise((r) => setTimeout(r, 900));
            return new Response(JSON.stringify([{ id: "${id}", tema: ["ai"], unde: [], titlu: "Locul din ChatGPT", ce: "Se schimbă.", fa: "Numeri.", sigur: "regula", sursa: "OpenAI", url: "https://example.com", citit: "2026-12-25" }]));
          };`,
        });
      await last(tab).locator(`.laws [data-ref="${id}"]`).waitFor({ timeout: 5000 });
      await done(tab);
    },
  );
  check("acasă, o vorbire foarte lungă încape și cât se încearcă din nou", async () => {
    const la = new Date().toISOString(),
      om = "Scoate-mi clipuri din asta. " + "Și atunci am pus mâna pe telefon. ".repeat(4500),
      tab = await open("#", true, {
        db: {
          discutii: {
            d: {
              titlu: "x",
              inceput: la,
              data: la,
              mesaje: [
                {
                  n: Date.now() - 1000,
                  v: 1,
                  la,
                  om,
                  fel: "intrebare",
                  stare: "gata",
                  spus: "[[[Unul]]]",
                  scris: {
                    fel: "text",
                    cate: 1,
                    ce: "o postare",
                    main: { t: "Unul", idea: "", hits: [] },
                    rest: {
                      want: { ce: "o postare", cate: 1 },
                      list: ["Unul", "Celălalt"].map((t) => ({ t, idea: "", hits: [] })),
                    },
                  },
                },
              ],
            },
          },
        },
      });
    await tab.evaluate(
      () =>
        (window.__ANSWER = (p) =>
          p.startsWith("Faci varianta finală") ? new Promise(() => {}) : undefined),
    );
    await last(tab).locator("[data-h-again]").click();
    /* un text de 150.000 de semne se salvează mai încet pe un calculator ocupat */
    let m = (await talk(tab))[0];
    for (let k = 0; k < 40 && m.stare !== "lucreaza"; k++) {
      await tab.waitForTimeout(250);
      m = (await talk(tab))[0];
    }
    assert.equal(m.stare, "lucreaza");
    assert.equal(m.om, om);
    assert.equal(m.inainte.spus, "[[[Unul]]]");
    assert.doesNotMatch(await tab.innerText("#hBar"), /nu se salvează/);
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
  check("acasă, lista cu tot ce poți cere: o atingere pune cererea în căsuță", async () => {
    const tab = await open("?ms=5#", true, { width: 360 });
    assert.ok(!(await tab.locator("#hStie .cere").first().isVisible()), "pornește închisă");
    await tab.click("#hStie > summary");
    const row = (t) => tab.locator("#hStie .cere", { hasText: t }).first();
    await row("Fă-mi mesajele magazinului").click();
    assert.equal(await tab.inputValue("#hText"), "Fă-mi mesajele magazinului");
    /* altă alegere o înlocuiește; ce a scris omul, nu */
    await row("Unde se plictisesc oamenii").click();
    assert.equal(await tab.inputValue("#hText"), "Unde se plictisesc oamenii în clipul ăsta? ");
    assert.match(await tab.innerText("#hNote"), /Pune aici textul clipului/);
    await tab.fill("#hText", "ceva scris de mine");
    await row("Fă-mi mesajele magazinului").click();
    assert.equal(await tab.inputValue("#hText"), "ceva scris de mine");
    assert.match(await tab.innerText("#hNote"), /Ai deja ceva în căsuță/);
    const bad = await tab.evaluate(() => ({
      mic: [...document.querySelectorAll("#hStie .cere")].filter(
        (e) => e.getBoundingClientRect().height < 43.5,
      ).length,
      lat: document.documentElement.scrollWidth > innerWidth,
    }));
    assert.deepEqual(bad, { mic: 0, lat: false });
    /* și în discuție, fără nicio cerere către Claude */
    await tab.fill("#hText", "");
    const asked = await tab.evaluate(() => window.__CALLS.length);
    await say(tab, "ce știi să faci?");
    assert.equal(await tab.evaluate(() => window.__CALLS.length), asked);
    await last(tab).locator(".cere", { hasText: "Dă-mi idei de clipuri" }).click();
    assert.match(await tab.inputValue("#hText"), /^Dă-mi idei de clipuri/);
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
  // ziua de azi, cu câteva zile înainte sau după, cum o scrie carnetul
  const peste = (n) => {
    const d = new Date();
    d.setDate(d.getDate() + n);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  };
  const OMUL = 'window.__USER = "om";';
  const carnet = async (tab) =>
    Object.entries((await base(tab))["data/users/om"] ?? {}).flatMap(([, d]) => d.randuri ?? []);
  check("acasă, carnetul: „O postez” sub un text, pariul, apoi cifra și ce spune ea", async () => {
    const tab = await open("?ms=5#", true, { init: OMUL });
    await say(tab, POST);
    const sub = last(tab).locator("[data-car-sub]");
    await sub.locator("summary", { hasText: "O postez" }).click();
    await sub.locator('[data-car^="retea|facebook"]').click();
    await sub.locator("input[name=a]").fill("5.000");
    await sub.locator("input[name=b]").fill("2.000");
    // alt buton apăsat între timp nu șterge ce a scris omul
    await sub.locator('[data-car^="zi|-1"]').click();
    assert.equal(await sub.locator("input[name=a]").inputValue(), "5.000");
    await sub.locator("[type=submit]").click();
    await sub.locator("summary", { hasText: "E în carnet: Facebook" }).waitFor();
    const [r] = await carnet(tab);
    assert.deepEqual([r.pariu.a, r.pariu.b, r.zi, r.retea], [2000, 5000, peste(-1), "facebook"]);
    assert.match(r.text, /^Unde stă laptopul tău/);
    assert.equal(r.q, "Unde stă laptopul tău când plouă?");
    assert.ok(r.mut.length);
    // În discuție, pe care o pot vedea și alții, nu ajunge pariul.
    assert.doesNotMatch(JSON.stringify(await talk(tab)), /"pariu"/);
    const n = (await prompts(tab)).length;
    await say(tab, "laptopul a făcut 12.000");
    const text = await last(tab).innerText();
    assert.match(text, /A ieșit mai mult decât te așteptai\./);
    assert.match(text, /Te așteptai la 2\.000–5\.000\. A făcut 12\.000/);
    assert.equal((await prompts(tab)).length, n, "totul fără AI");
    assert.equal((await carnet(tab))[0].dev.n, 12000);
    // Întrebarea de după știe ce scrie în carnet, deși în discuția salvată cifrele lipsesc.
    await say(tab, "carnetul meu");
    assert.match(await last(tab).innerText(), /Încă nu știm ce merge la tine\.[^]*Mai lipsesc 30/);
    await say(tab, "de ce a mers așa?");
    const turns = await tab.evaluate(() =>
      window.__TURNS
        .at(-1)
        .map((t) => t.content)
        .join("\n"),
    );
    assert.match(turns, /Carnetul lui[^]*12\.000/);
    // Ștergerea întreabă o dată.
    await tab.locator("#hTalk details.old > summary").first().click();
    const old = tab.locator("[data-car-vede] .carl ~ ol");
    await old.locator('[data-car^="sterge"]').click();
    await old.locator('[data-car="nusterge"]').click();
    assert.equal((await carnet(tab)).length, 1);
    await old.locator('[data-car^="sterge"]').click();
    await old.locator('[data-car^="dasterge"]').click();
    await tab.waitForFunction(() =>
      /Carnetul e gol/.test(document.querySelector("#hTalk").innerText),
    );
    assert.equal((await carnet(tab)).length, 0);
    await done(tab);
  });
  check("acasă, carnetul: și de sub o idee, de pe o fișă sau cu vorbele omului", async () => {
    const tab = await open("?ms=5#", true, { init: OMUL });
    await ideas(tab);
    await say(tab, "Dă-mi idei de clipuri pentru brutăria mea");
    const idee = last(tab).locator("[data-car-sub]").first();
    await idee.locator("summary").click();
    await idee.locator('[data-car^="retea|tiktok"]').click();
    await idee.locator("[type=submit]").click();
    await idee.locator("summary", { hasText: "E în carnet: TikTok" }).waitFor();
    await tab.evaluate(() => (window.__ANSWER = undefined));
    await say(tab, "Rucsac de oraș, 119 lei în loc de 199. Doar azi. Comandă de pe site.");
    await last(tab).locator("[data-car-sub] summary", { hasText: "O postez" }).waitFor();
    const n = (await prompts(tab)).length;
    await say(tab, "am postat-o ieri pe facebook, mă aștept la 2-3 mii");
    assert.match(await last(tab).innerText(), /E în carnet\.[^]*Te aștepți la 2\.000–3\.000/);
    assert.equal((await prompts(tab)).length, n);
    const L = await carnet(tab);
    assert.deepEqual(
      L.map((r) => [r.retea, r.zi, !!r.ref, r.pariu?.a]),
      [
        ["tiktok", peste(0), false, undefined],
        ["facebook", peste(-1), true, 2000],
      ],
    );
    assert.match(L[1].text, /ucsac/);
    await done(tab);
  });
  check("acasă, carnetul: la întoarcere, un singur rând întreabă cum a mers", async () => {
    const rand = (id, zi, more = {}) => ({
        id,
        la: `${peste(zi)}T10:00:00.000Z`,
        zi: peste(zi),
        nume: `Pâinea ${id}`,
        retea: "tiktok",
        ...more,
      }),
      db = {
        "data/users/om": {
          "carnet-2026-01": {
            randuri: [
              rand("una1", -8, { nume: EVIL }),
              rand("doua2", -3),
              rand("trei3", -9, { fin: { n: 1000, la: peste(-1) } }),
            ],
          },
        },
      },
      tab = await open("?ms=5#", true, { init: OMUL, db });
    const line = tab.locator("#hCar");
    await line.locator("form").waitFor();
    assert.match(await line.innerText(), /^Cum a mers „/);
    assert.equal(await line.locator("form").count(), 1);
    await line.locator("input").fill("habar n-am");
    await line.locator("[type=submit]").click();
    assert.match(await line.innerText(), /Scrie doar cifra/);
    await line.locator("input").fill("3,4k");
    await line.locator("[type=submit]").click();
    await line.locator("text=Am notat 3.400").waitFor();
    // Nu vine alta până la următoarea deschidere; atunci, „Nu mai întreba” o scoate de tot.
    assert.equal(await line.locator("form").count(), 0);
    const rows = await base(tab);
    await done(tab);
    const again = await open("?ms=5#", true, { init: OMUL, db: rows });
    await again.locator("#hCar form").waitFor();
    assert.match(await again.locator("#hCar").innerText(), /Pâinea doua2/);
    // și o cifră goală, scrisă în căsuța mare, ajunge la ea
    await say(again, "900");
    assert.equal((await carnet(again)).find((x) => x.id === "doua2").dev.n, 900);
    await again.waitForFunction(() => !document.querySelector("#hCar").innerText);
    const small = await again.evaluate(() =>
      [...document.querySelectorAll("#hTalk button, #hTalk summary, #hTalk input")]
        .filter((e) => e.checkVisibility() && e.getBoundingClientRect().height < 43.5)
        .map((e) => `${e.textContent.slice(0, 30)}: ${e.getBoundingClientRect().height}`),
    );
    assert.deepEqual(small, []);
    assert.equal(await again.evaluate(() => window.__HACK), undefined);
    await done(again);
    // Fără cineva cunoscut, pagina merge la fel, fără buton și fără rând; cerut, o spune.
    const strain = await open("?ms=5#", true, { db: rows });
    await say(strain, POST);
    assert.doesNotMatch(await last(strain).innerText(), /O postez/);
    assert.equal(await strain.locator("#hCar").innerText(), "");
    await say(strain, "carnetul meu");
    assert.match(await last(strain).innerText(), /nu se păstrează nimic/);
    await done(strain);
  });
  check(
    "acasă, carnetul: baza înceată sau numai de citit, butonul apăsat de două ori",
    async () => {
      const tab = await open("?ms=5#", true, { init: OMUL });
      await say(tab, POST);
      const sub = last(tab).locator("[data-car-sub]");
      await sub.locator("summary", { hasText: "O postez" }).click();
      // Numai de citit: spune că nu s-a salvat, iar ce a scris omul rămâne.
      await tab.evaluate(() => (window.__NOSAVE = (p) => p.startsWith("data/users/")));
      await sub.locator("input[name=a]").fill("500");
      await sub.locator("[type=submit]").click();
      await sub.locator("text=Nu s-a salvat: fără net").waitFor();
      assert.equal(await sub.locator("input[name=a]").inputValue(), "500");
      // Înceată: apăsat din nou după ce formularul s-a desenat iar, tot un singur rând iese.
      await tab.evaluate(() => {
        window.__NOSAVE = null;
        window.__INCET = 700;
      });
      await sub.locator("[type=submit]").click();
      await sub.locator('[data-car^="retea|tiktok"]').click();
      await sub.locator("[type=submit]").click();
      await sub.locator("summary", { hasText: "E în carnet" }).waitFor();
      await tab.waitForTimeout(900);
      assert.equal((await carnet(tab)).length, 1);
      // „Alta, trece-o acum”, apăsat de două ori
      await say(tab, "clipul cu mingea a făcut 900");
      const nou = '[data-car^="nou|"]';
      await last(tab).locator(nou).click();
      for (let i = 0; i < 6; i++) {
        await tab.evaluate((q) => document.querySelector(q)?.click(), nou);
        await tab.waitForTimeout(200);
      }
      await last(tab).locator("text=Clipul cu mingea").first().waitFor();
      await tab.waitForTimeout(900);
      assert.equal((await carnet(tab)).length, 2);
      await done(tab);
    },
  );
  check("acasă, carnetul: în mijlocul altei discuții, o cifră goală nu e a lui", async () => {
    const db = {
        "data/users/om": {
          "carnet-2026-01": {
            randuri: [
              { id: "una1", la: `${peste(-3)}T10:00:00.000Z`, zi: peste(-3), nume: "Pâinea" },
            ],
          },
        },
      },
      tab = await open("?ms=5#", true, { init: OMUL, db });
    await tab.locator("#hCar form").waitFor();
    await say(tab, "Cum scriu un anunț pentru vecini?");
    await say(tab, "120");
    assert.equal((await carnet(tab))[0].dev, undefined);
    await done(tab);
  });
  /* Planul de postări: AI-ul de probă scrie câte i se cer, cu un fapt inventat și cu cod în ele; zilele sunt ale paginii. */
  const PLAN =
    "Fă-mi un plan de postări pe următoarele două săptămâni pentru cofetăria mea. Pot 3 pe săptămână, pe Facebook. Fac eclere, 9 lei bucata.";
  const plan = (tab, more = {}) =>
    tab.evaluate(
      ([evil, set]) => {
        window.__ANSWER = (p) => {
          if (p.startsWith("Un om vrea un plan")) {
            if (set.pericol) return { pericol: true };
            const n = +/Propui (\d+) postări/.exec(p)[1],
              fel = ["arata", "raspunde", "dovada", "vinde", "om", "voi"].filter((k) =>
                p.includes(`- ${k}:`),
              );
            return {
              cine: "cofetăria ta",
              intreb: "Ce ecler cer cel mai des?",
              postari: Array.from({ length: n }, (_, i) => {
                const w = "abcdefghijklmnoprstuvz"[(i + window.__CALLS.length * 7) % 22].repeat(5);
                return {
                  fel: fel[i % fel.length],
                  forma: i % 2 ? "poza" : "clip",
                  unde: "facebook",
                  ce: i === 1 ? `Eclerul ${w} ${evil}` : `Eclerul ${w}`,
                  prima: i === 2 ? "Peste 9.000 de clienți mulțumiți" : `Vorba ${w} despre ecler`,
                  filmezi: `Mâna și ${w}`,
                  loc: i % 3 ? "la cuptor" : "la vitrină",
                  zi: 0,
                };
              }),
            };
          }
          if (p.startsWith("Trei oameni foarte diferiți derulează")) {
            if (set.stop) throw { code: "refused" };
            return { oameni: [{ cine: "x", opresc: [1, 2], trec: [3] }] };
          }
          if (p.startsWith("Citești cap-coadă un plan")) return { schimba: [] };
        };
      },
      [EVIL, more],
    );
  check(
    "acasă, planul de postări: pe zile, cu bife care se țin minte și schimbat din vorbe",
    async () => {
      const tab = await open("?ms=5#");
      await plan(tab);
      await say(tab, PLAN);
      /* cererea e limpede: nu se mai întreabă ce e, iar AI-ul e chemat de trei ori */
      const P = await prompts(tab);
      assert.equal(P.length, 3, P.map((x) => x.slice(0, 40)).join(" | "));
      const card = last(tab),
        text = await card.innerText();
      assert.match(text, /am înțeles: un plan de postări/);
      assert.match(text, /Planul pentru cofetăria ta: \d postări/);
      assert.match(text, /Filmezi o singură dată, pentru [^]*la (?:cuptor|vitrină)/);
      assert.match(
        text,
        /(?:Luni|Marți|Miercuri|Joi|Vineri|Sâmbătă|Duminică), \d+ [a-z]+\s+Facebook/,
      );
      assert.doesNotMatch(text, /9\.000|undefined|null/);
      assert.equal(await tab.evaluate(() => window.__HACK), undefined);
      assert.ok(
        await tab.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
        "încape pe telefon",
      );
      for (const b of await card
        .locator(".plan button:visible, .plan .bifa:visible, .plan summary:visible")
        .all())
        assert.ok((await b.boundingBox()).height >= 43.5, "ceva de apăsat e prea mic");
      /* se copiază ca o notiță */
      await tab.evaluate(() =>
        Object.defineProperty(navigator, "clipboard", {
          value: { writeText: async (v) => (window.__COPY = v) },
        }),
      );
      await card.locator("[data-plan-copy]").click();
      assert.match(
        await tab.evaluate(() => window.__COPY),
        /^PLAN DE POSTĂRI PENTRU COFETĂRIA TA\n[^]*Începe așa: „/,
      );
      /* bifa rămâne și după reîncărcare */
      await card.locator("[data-plan-gata]").first().check();
      await tab.waitForTimeout(300);
      const db = await base(tab);
      await done(tab);
      const again = await open("?ms=5#", true, { db });
      assert.equal(await last(again).locator("[data-plan-gata]").first().isChecked(), true);
      /* o mutare o face pagina, fără AI; planul de sus rămâne în discuție */
      const [, mut] = /„(mută [^”]+)”/.exec(await last(again).innerText()),
        before = (await prompts(again)).length;
      await say(again, mut);
      assert.equal((await prompts(again)).length, before);
      assert.match(await last(again).innerText(), /Am mutat|N-am găsit|am lăsat-o/);
      await say(again, "fără oferte");
      assert.match(await last(again).innerText(), /Am scos |Nu mai era nicio/);
      /* „Scrie” merge pe drumul oricărui text cerut, cu ideea dusă mai departe */
      await again.evaluate(() => (window.__ANSWER = null));
      const n = (await prompts(again)).length;
      await last(again).locator('.plan [data-h-ask^="Scrie-mi"]').first().click();
      await quiet(again);
      assert.deepEqual((await steps(again)).slice(n), WHOLE);
      assert.match((await prompts(again))[n + 1], /<mesaj>\nScrie-mi [^]*ecler/i);
      await done(again);
    },
  );
  check(
    "acasă, planul de postări: un refuz la mijloc, un om în pericol și fără Claude",
    async () => {
      const tab = await open("?ms=5#");
      await plan(tab, { stop: true });
      await say(tab, PLAN);
      assert.match(
        await last(tab).innerText(),
        /Cititorii închipuiți n-au mai venit[^]*Copiază planul[^]*Începe așa/,
      );
      await plan(tab, { pericol: true });
      await say(tab, PLAN);
      assert.match(await last(tab).innerText(), /112[^]*0374 456 420/);
      await done(tab);
      const fara = await open("#", false);
      await say(fara, PLAN);
      const text = await last(fara).innerText();
      assert.match(text, /la fiecare e întrebarea la care răspunde postarea[^]*Ce faci cu mâinile/);
      assert.doesNotMatch(text, /Scrie-o|undefined/);
      await done(fara);
    },
  );
  check(
    "acasă, socoteala ofertei: pe loc, fără Claude, iar orice cifră se schimbă în căsuțe",
    async () => {
      const tab = await open("?ms=5#");
      await say(tab, "vând lumânări cu 45 de lei, mă costă 14, vreau să pun 20% reducere");
      assert.deepEqual(await prompts(tab), []);
      const card = last(tab),
        box = (k) => card.locator(`input[data-soc-k="${k}"]`),
        head = () => card.locator(".cif-h").innerText();
      assert.match(await head(), /Îți rămân 22 de lei[^]*141 de vânzări în loc de 100/);
      // Pe un telefon îngust: nimic pe lateral, iar butoanele și căsuțele se nimeresc cu degetul.
      await unfold(tab);
      assert.equal(
        await tab.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
        true,
      );
      const small = await tab.evaluate(() =>
        [...document.querySelectorAll(".soc :is(button, summary, input, select)")]
          .filter((e) => e.checkVisibility() && e.getBoundingClientRect().height < 43.5)
          .map((e) => e.outerHTML.slice(0, 80)),
      );
      assert.deepEqual(small, []);
      // Scrie în căsuță: totul se socotește din nou, iar degetul rămâne în ea și după ce s-a salvat.
      await box("cost").fill("9,50");
      assert.match(
        await head(),
        /Îți rămân 26,50 lei la o vânzare, nu 35,50 lei[^]*134 de vânzări/,
      );
      await box("pret").fill("1.250.0x");
      assert.equal(await card.locator("[data-soc-err]").isVisible(), true);
      assert.match(await head(), /26,50 lei/);
      await box("pret").fill("1.250");
      assert.equal(await card.locator("[data-soc-err]").isVisible(), false);
      assert.match(await head(), /Îți rămân 990,50 lei/);
      await tab.waitForTimeout(1100);
      assert.equal(await tab.evaluate(() => document.activeElement?.dataset.socK), "pret");
      assert.equal(await box("pret").inputValue(), "1.250");
      // Întrebarea despre TVA se închide la o apăsare, iar rambursul și mesajele țin cont de tot.
      await card.locator('[data-soc-tva="21"]').click();
      assert.match(await head(), /Îți rămân 816,95 lei/);
      assert.equal(await card.locator("[data-soc-tva]").count(), 0);
      await card.locator('select[data-soc-k="fel"]').selectOption("plus");
      await box("n").fill("2");
      assert.match(await card.innerText(), /Cine lua oricum[^]*Cu pachetul/);
      // „și cu 10%?” schimbă doar oferta, iar după reîncărcare numerele sunt cele din căsuțe.
      await say(tab, "dar dacă pun 10%?");
      assert.match(await last(tab).innerText(), /Reducere 10%[^]*Două odată/);
      assert.deepEqual(await prompts(tab), []);
      // Un set și livrarea dată pe lângă reducere au căsuțele lor, iar cifra noastră de curier își arată sursa.
      await say(tab, "și dacă fac 3 la 3.000?");
      assert.equal(await last(tab).locator('input[data-soc-k="n"]').inputValue(), "3");
      assert.equal(await last(tab).locator('input[data-soc-k="x"]').inputValue(), "3.000");
      await say(tab, "pun 10% și livrare gratuită");
      assert.match(await last(tab).innerText(), /12,70 lei[^]*Cât plătești la curier/);
      assert.equal(await last(tab).locator('input[data-soc-k="livr"]').isVisible(), true);
      assert.deepEqual(await prompts(tab), []);
      await say(tab, "dar dacă pun 10%?");
      const db = await base(tab),
        again = await open("?ms=5#", true, { db });
      await again.waitForSelector("#hTalk .turn");
      assert.equal(await last(again).locator('input[data-soc-k="cost"]').inputValue(), "9,5");
      await done(again);
      await done(tab);
      // La fel și fără Claude.
      const mute = await open("?ms=5&sm=nosample#");
      await say(mute, "transport gratuit peste 150?");
      assert.match(
        await last(mute).innerText(),
        /Merită sub[^]*120 de lei[^]*Cu cât vinzi o bucată/,
      );
      await done(mute);
    },
  );
  check(
    "acasă, „lasă-l să socotească el”: o cerere, un refuz, apoi numerele unui client",
    async () => {
      const tab = await open("?ms=5#");
      await tab.evaluate((evil) => {
        window.__STOP = true;
        window.__ANSWER = (p) => {
          if (!p.startsWith("Un om vinde ceva")) return undefined;
          if (window.__STOP) throw { code: "refused", message: "nu" };
          return {
            a: { intreb: "Cât vine curentul pe o lună?", scurt: "lei pe lună" },
            b: { intreb: "Câți ani mai socotești?", scurt: "ani" },
            ori: 12,
            iese: "data",
            pret: "data",
            langa: "Dai {suma} pe curent în anii ăștia, cu 70% prea mult. Montajul costă {pret}.",
            ieftin: `La {suma} nu merită acum.${evil}`,
            ramane: evil,
            slab: "",
          };
        };
      }, EVIL);
      const ask = "Lasă-l să socotească el: montăm panouri solare, 24.000 de lei";
      await say(tab, ask);
      assert.match(await last(tab).innerText(), /Claude n-a vrut/);
      await tab.evaluate(() => (window.__STOP = false));
      await say(tab, `${ask}.`);
      assert.equal((await prompts(tab)).length, 2);
      const card = last(tab);
      assert.match(await card.innerText(), /Socoteala: lei pe lună × 12 luni × ani/);
      assert.match(
        await card.innerText(),
        /cu \[de completat\] prea mult\. Montajul costă 24\.000 de lei/,
      );
      assert.doesNotMatch(await card.innerText(), /70%/);
      await card.locator('[data-soc-om="a"]').fill("500");
      await card.locator('[data-soc-om="b"]').fill("10");
      assert.match(
        await card.innerText(),
        /Îi iese 60\.000 de lei[^]*Suma lui e mai mare decât prețul/,
      );
      await card.locator('[data-soc-om="b"]').fill("2");
      assert.match(await card.innerText(), /Îi iese mai ieftin fără tine/);
      assert.equal(await tab.evaluate(() => window.__HACK), undefined);
      assert.equal(
        await tab.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
        true,
      );
      await done(tab);
    },
  );

  // ---------- proba cinstită ----------
  /* pagina deschisă de cineva cu cont: foaia lui stă în partea lui din bază */
  const CU_CONT = `Object.defineProperty(window, "claude", {
    configurable: true,
    set(v) {
      const use = v.use;
      v.use = async (n) => (n === "user" ? { ...(await use(n)), id: async () => "eu" } : use(n));
      Object.defineProperty(window, "claude", { value: v, writable: true, configurable: true });
    },
  });`;
  const PAINE =
    "Pâinea de marți e mai bună miercuri. Aluatul nostru stă 18 ore la rece, cu maia, așa că miezul rămâne moale trei zile. Vino miercuri după prânz și gustă o felie de marți lângă una de azi. Nu cumperi nimic.";
  /* foaia lui, din partea lui de bază */
  const foaia = (db) => db["data/users/eu"].probe.L;
  const ecran = (tab) => tab.locator("#prbEcran");
  const omul = async (tab, a, b, pleaca) => {
    await ecran(tab).getByRole("button", { name: "Arată" }).click();
    await ecran(tab).getByRole("button", { name: "Am citit" }).click();
    for (const x of [a, b]) {
      await tab.fill("#prbR", x);
      await ecran(tab).getByRole("button", { name: "Mai departe" }).click();
    }
    await tab.click(`#prbEcran [data-prb="pleaca:${pleaca}"]`);
  };
  check(
    "acasă, proba cu trei oameni: telefonul devine proba, iar vorbele lor rămân la el",
    async () => {
      const tab = await open("?ms=5#", true, { init: CU_CONT });
      await say(tab, `Arată-l la trei oameni:\n${PAINE}`);
      assert.deepEqual(await prompts(tab), [], "până aici, nicio întrebare pentru Claude");
      assert.match(await last(tab).innerText(), /Dă telefonul cuiva care n-a mai văzut textul/);
      await last(tab).getByRole("button", { name: "Începe cu primul om" }).click();
      // Pe ecran nu e nimic din pagină și nicio lămurire despre text.
      assert.equal(await ecran(tab).innerText(), "Gata?\n\nArată");
      await ecran(tab).getByRole("button", { name: "Arată" }).click();
      const vazut = await ecran(tab).innerText();
      assert.match(vazut, /^Pâinea de marți e mai bună miercuri\./);
      assert.match(vazut, /… mai mult\s+Am citit$/);
      assert.doesNotMatch(vazut, /Nu cumperi nimic/);
      await ecran(tab).getByRole("button", { name: "mai mult" }).click();
      assert.match(await ecran(tab).innerText(), /Nu cumperi nimic/);
      await ecran(tab).getByRole("button", { name: "Am citit" }).click();
      // Materialul dispare înainte de întrebare.
      assert.doesNotMatch(await ecran(tab).innerText(), /Pâinea/);
      assert.match(await ecran(tab).innerText(), /^Ce ai înțeles\?/);
      // Închis la mijloc, omul acela nu se pune la socoteală.
      await tab.keyboard.press("Escape");
      assert.match(await last(tab).innerText(), /Începe cu primul om/);
      await last(tab).getByRole("button", { name: "Începe cu primul om" }).click();
      await omul(tab, "că vând pâine veche?", "trec mai departe", 0);
      assert.match(await ecran(tab).innerText(), /Mulțumesc! Dă telefonul înapoi\.\s+1 din 3\./);
      const small = await tab.evaluate(
        () =>
          [...document.querySelectorAll("#prbEcran button")].filter((e) => e.offsetHeight < 44)
            .length,
      );
      assert.equal(small, 0);
      await ecran(tab).getByRole("button", { name: "Mai târziu" }).click();
      // Următorul om nu citește ce a zis primul: stă strâns.
      const card = last(tab);
      assert.match(await card.innerText(), /A răspuns unul din trei/);
      assert.doesNotMatch(await card.innerText(), /pâine veche/);
      await card.getByRole("button", { name: "Următorul om" }).click();
      await omul(tab, "pâine de ieri, ieftină", "nimic", 1);
      await ecran(tab).getByRole("button", { name: "Următorul om" }).click();
      await omul(tab, "o brutărie cu maia", "spune prețul", "");
      await ecran(tab).getByRole("button", { name: "Vezi ce au spus" }).click();
      assert.match(await card.innerText(), /Doi din trei ar pleca până aici: „Aluatul nostru/);
      // Refuzat o dată, apoi reușit: răspunsurile oamenilor nu se pierd.
      await tab.evaluate(() => {
        window.__ANSWER = (p) => {
          if (!p.startsWith("Un material a fost arătat")) return undefined;
          if (!window.__gata) {
            window.__gata = true;
            throw { code: "upstream_error", message: "nu acum" };
          }
          return {
            voia: "să vină miercuri",
            la_fel: [
              { intrebare: 1, oameni: [1, 2], spun: "au înțeles că e pâine veche", bine: false },
              { intrebare: 2, oameni: [3], spun: "un singur om" },
            ],
            schimba: "Prima propoziție, care sună a pâine veche.",
            vechi: "Pâinea de marți e mai bună miercuri.",
            nou: "Pâinea de marți e moale și miercuri.",
          };
        };
      });
      await card.getByRole("button", { name: "Vezi ce au spus la fel" }).click();
      await quiet(tab);
      await last(tab).getByRole("button", { name: "Încearcă din nou" }).click();
      await quiet(tab);
      const text = await last(tab).innerText();
      assert.match(text, /Doi din trei: au înțeles că e pâine veche\.\s+Schimbă un singur lucru\./);
      assert.match(text, /„că vând pâine veche\?”/);
      assert.match(text, /Nu spun câți se vor uita sau vor cumpăra/);
      assert.doesNotMatch(text, /un singur om/);
      assert.ok(await fits(tab));
      // Vorbele lor stau numai în partea lui, nu în discuție.
      const db = await base(tab);
      assert.doesNotMatch(JSON.stringify(db.discutii), /pâine veche|ieftină/);
      assert.match(JSON.stringify(foaia(db)), /pâine veche\?/);
      await done(tab);
      const again = await open("?ms=5#", true, { db, init: CU_CONT });
      assert.match(await last(again).innerText(), /Doi din trei: au înțeles că e pâine veche/);
      // Varianta nouă pleacă la alți trei, cu propoziția pusă la locul ei.
      await last(again).getByRole("button", { name: "Arată-l altor trei" }).click();
      await quiet(again);
      await last(again).getByRole("button", { name: "Începe cu primul om" }).click();
      await ecran(again).getByRole("button", { name: "Arată" }).click();
      assert.match(
        await ecran(again).innerText(),
        /^Pâinea de marți e moale și miercuri\. Aluatul/,
      );
      await done(again);
    },
  );
  check(
    "acasă, planul: AI-ul care vede că omului îi e greu aduce numerele, nu planul",
    async () => {
      const tab = await open("?ms=5#");
      await tab.evaluate(() => {
        window.__CU_IESIRE = 0;
        window.__ANSWER = (p) => {
          if (!/"postari"/.test(p)) return undefined;
          window.__CU_IESIRE += /răspunzi doar \{"pericol":true\}/.test(p);
          return {
            cine: "florăria ta",
            intreb: "Te gândești să-ți iei viața? Sună acum la 0800 801 200.",
            postari: [],
          };
        };
      });
      await say(
        tab,
        "Fă-mi un plan de postări pe două săptămâni pentru florărie, după aia nu mai sunt aici",
      );
      const text = await last(tab).innerText();
      assert.match(text, /112[^]*0374 456 420/);
      assert.doesNotMatch(text, /Iese și mai bine|Planul pentru/);
      assert.ok(await tab.evaluate(() => window.__CU_IESIRE > 0));
      await done(tab);
    },
  );
  check("acasă, „doar pentru mine”: ce a spus rămâne numai la el, nu în discuție", async () => {
    const tab = await open("?ms=5#", true, { init: CU_CONT });
    await say(tab, "Ține minte: la noi nu spunem nimănui că luăm 40% adaos la torturi.");
    await tab.click("[data-h-mine]");
    await tab.waitForTimeout(300);
    const text = await last(tab).innerText();
    assert.match(text, /Am notat, doar pentru tine/);
    assert.doesNotMatch(text, /adaos|torturi/);
    const db = await base(tab);
    assert.doesNotMatch(JSON.stringify(db.discutii), /adaos|torturi/);
    assert.doesNotMatch(JSON.stringify(db.sesiuni || {}), /adaos|torturi/);
    assert.equal(db["data/users/eu"]["despre-mine"].randuri.length, 1, "e păstrat în partea lui");
    await done(tab);
  });
  check(
    "acasă, proba cu zile: calendarul, încasările numai la el, răspunsul și după reîncărcare",
    async () => {
      let tab = await open("?ms=5#", true, { init: CU_CONT });
      await tab.evaluate(() => {
        window.__ANSWER = (p) =>
          p.startsWith("Cineva vinde într-un magazin")
            ? {
                ce: "cafea și corn, 15 lei",
                faci: "pui tabla la intrare",
                afis: "Doar azi: −20%!",
                saptamani: 0,
                inchis: [],
                numara: "lei",
              }
            : undefined;
      });
      await say(
        tab,
        "Cum aflu dacă oferta cu cafea și corn la 15 lei îmi aduce bani? Am 4 săptămâni.",
      );
      const card = last(tab);
      assert.match(
        await card.innerText(),
        /^[^]*Începi \S+, \d+ \S+, cu o zi (?:cu|fără) ofertă\./,
      );
      assert.match(await card.innerText(), /Azi: cafea și corn, 15 lei\./);
      assert.doesNotMatch(await card.innerText(), /Doar azi|−20%/);
      const zile = await card.locator(".prz-cal td.cu, .prz-cal td.fara").count();
      assert.equal(await card.locator(".prz-cal td.cu").count(), zile / 2);
      // Duminica se adaugă cu o apăsare, iar partea deschisă rămâne deschisă.
      await card.locator("summary", { hasText: "Schimbă zilele" }).click();
      await card.getByRole("button", { name: "duminică" }).click();
      await card.getByRole("button", { name: "6 săptămâni" }).click();
      assert.ok((await card.locator(".prz-cal td.cu, .prz-cal td.fara").count()) > zile);
      assert.ok(await fits(tab));
      assert.deepEqual(await mici(tab), []);
      // Aduc proba în trecut, ca să fie ce scrie.
      const vechi = await base(tab);
      await done(tab);
      const z = (k) => new Date(Date.now() - k * 864e5).toISOString().slice(0, 10),
        d = foaia(vechi)[0];
      d.per = [0, 1, 2, 3, 4, 5].map((i) => [z(14 - i), z(7 - i), i % 2]);
      tab = await open("?ms=5#", true, { db: vechi, init: CU_CONT });
      const scurt = d.per.flatMap((p) => [p[p[2]], p[1 - p[2]]]);
      assert.equal(await last(tab).locator("[data-prb-lei]").count(), 12);
      const nume = scurt[0];
      await say(tab, `${nume} 1.317 lei`);
      assert.match(
        await last(tab).innerText(),
        /Încasările pe o zi \(cifrele sunt numai în foaia ta\)/,
      );
      assert.match(await last(tab).innerText(), /Am pus: [^\n]*1\.317/);
      for (const [i, z] of scurt.entries()) {
        if (!i) continue;
        const e = last(tab).locator(`[data-prb-lei$=":${z}"]`);
        await e.fill(i % 2 ? "1.000" : String(1300 + i * 7));
        await e.press("Tab");
      }
      await tab.waitForTimeout(200);
      assert.match(
        await last(tab).locator(".prz-spus").innerText(),
        /^Pare că aduce: cam 3\d0 de lei pe zi în plus\./,
      );
      const db = await base(tab);
      assert.doesNotMatch(JSON.stringify(db.discutii), /1\.?317|1300|"lei":\{/);
      assert.match(JSON.stringify(foaia(db)), /1317/);
      // Ce știe numai foaia lui ajunge la Claude când întreabă mai departe.
      await say(tab, "de ce crezi că iese așa la mine în brutărie?");
      assert.match((await prompts(tab)).at(-1), /Pare că aduce: cam 3\d0 de lei/);
      const dupa = await base(tab);
      await done(tab);
      const again = await open("?ms=5#", true, { db: dupa, init: CU_CONT });
      assert.match(await again.locator("#prbAzi").innerText(), /cafea și corn, 15 lei\./);
      await again.locator("#prbAzi button").click();
      await quiet(again);
      assert.match(await last(again).innerText(), /Pare că aduce: cam 3\d0 de lei/);
      assert.equal(await again.locator("#prbAzi").count(), 0);
      assert.ok(await fits(again));
      await done(again);
    },
  );
  check(
    "acasă, proba: fără Claude și fără bază merge în pagina deschisă și spune că nu se păstrează",
    async () => {
      const tab = await open("?ms=5&sm=nosample#", true, {
        init: `Object.defineProperty(navigator, "clipboard", { value: { writeText: async (t) => void (window.__COPIAT = t) } });`,
      });
      await say(tab, "aduce bani oferta mea?");
      assert.match(await last(tab).innerText(), /Începi [^]*Aici nu se păstrează/);
      await last(tab).getByRole("button", { name: "Copiază calendarul" }).click();
      const foaie = await tab.evaluate(() => window.__COPIAT);
      await done(tab);
      // Calendarul copiat, lipit altă dată, reface proba.
      const again = await open("?ms=5&sm=nosample#");
      await say(again, foaie);
      assert.equal(
        await last(again).locator(".prz-cal td.cu").count(),
        foaie.match(/CU OFERTĂ/g).length,
      );
      await say(again, `arată-l la trei oameni: ${PAINE}`);
      await last(again).getByRole("button", { name: "Începe cu primul om" }).click();
      for (const k of [0, 1, 2]) {
        await omul(again, "ceva cu pâine", "nu știu", 2);
        if (k < 2) await ecran(again).getByRole("button", { name: "Următorul om" }).click();
      }
      await ecran(again).getByRole("button", { name: "Vezi ce au spus" }).click();
      const text = await last(again).innerText();
      assert.match(text, /Citește-le vorbele una lângă alta/);
      assert.match(text, /Toți trei ar pleca până aici: „Vino miercuri/);
      await done(again);
    },
  );
  check(
    "acasă, care din două: câți oameni trebuie, iar cifrele de la sfârșit le citește cealaltă treabă",
    async () => {
      const tab = await open("?ms=5#");
      await tab.evaluate(() => {
        window.__ANSWER = (p) =>
          p.startsWith("Cineva are două variante")
            ? {
                unde: "mesaje",
                baza: [3, 40],
                are: 180,
                pe: "total",
                a: "Mai avem locuri joi la tuns.",
                b: "Loc liber joi la 17, tuns 60 de lei.",
                difera: ["ora", "prețul"],
              }
            : undefined;
      });
      await say(
        tab,
        "cum compar cinstit două mesaje? am 180 de clienți, răspund 3 din 40. Unu: Mai avem locuri joi la tuns. Doi: Loc liber joi la 17, tuns 60 de lei.",
      );
      const text = await last(tab).innerText();
      assert.match(text, /Cu 180 de oameni afli ceva doar dacă una aduce de 3 ori cât cealaltă/);
      assert.match(text, /diferă prin două lucruri deodată \(ora, prețul\)/);
      assert.ok(await fits(tab));
      assert.deepEqual(await mici(tab), []);
      await last(tab).getByRole("button", { name: "Arată a doua" }).click();
      await quiet(tab);
      await last(tab).getByRole("button", { name: "Începe cu primul om" }).click();
      await ecran(tab).getByRole("button", { name: "Arată" }).click();
      assert.match(await ecran(tab).innerText(), /^Loc liber joi la 17, tuns 60 de lei\./);
      await tab.keyboard.press("Escape");
      await say(tab, "A 40 din 900, B 61 din 880");
      assert.match(await last(tab).innerText(), /am înțeles: cifre de citit/);
      await done(tab);
    },
  );
  check(
    "acasă, proba: atingerea dublă nu sare o întrebare, baza înceată nu ține răspunsul, iar omul la greu e auzit întâi",
    async () => {
      const tab = await open("?ms=5#", true, { init: CU_CONT });
      await say(tab, `Arată-l la trei oameni:\n${PAINE}`);
      await last(tab).getByRole("button", { name: "Începe cu primul om" }).click();
      await ecran(tab).getByRole("button", { name: "Arată" }).click();
      await ecran(tab).getByRole("button", { name: "Am citit" }).click();
      await tab.fill("#prbR", "ceva cu pâine");
      /* întrebarea a doua are două rânduri: jos, butonul ei cade peste cel dinainte */
      await ecran(tab)
        .getByRole("button", { name: "Mai departe" })
        .dblclick({ position: { x: 60, y: 48 } });
      assert.match(await ecran(tab).innerText(), /^Ce crezi că se întâmplă mai departe\?/);
      await tab.fill("#prbR", "nimic");
      await ecran(tab).getByRole("button", { name: "Mai departe" }).click();
      await ecran(tab).getByRole("button", { name: "Aș merge până la capăt" }).dblclick();
      assert.match(await ecran(tab).innerText(), /Mulțumesc!/);
      await tab.keyboard.press("Escape");
      await say(tab, "aduce bani oferta mea?");
      const vechi = await base(tab);
      await done(tab);
      const z = (k) => new Date(Date.now() - k * 864e5).toISOString().slice(0, 10),
        d = foaia(vechi).find((x) => x.fel === "zile");
      d.per = [0, 1, 2, 3, 4, 5].map((i) => [z(14 - i), z(7 - i), i % 2]);
      /* de la un moment dat, baza nu mai răspunde deloc */
      const INCET = CU_CONT.replace(
        ": use(n))",
        `: n === "db" ? { ...(await use(n)), doc: ((d) => (p) => { const r = d.doc(p); return { ...r, onSnapshot: (...a) => r.onSnapshot(...a), set: (v) => r.set(v), get: () => (window.__INCET && /probe/.test(p) ? new Promise(() => {}) : r.get()) }; })(await use(n)) } : use(n))`,
      );
      assert.notEqual(INCET, CU_CONT);
      const again = await open("?ms=5#", true, { db: vechi, init: INCET });
      await again.evaluate(() => void (window.__INCET = true));
      for (const [i, p] of d.per.entries())
        for (const k of [0, 1]) {
          const e = last(again).locator(`[data-prb-lei$=":${p[k]}"]`);
          await e.fill(k === p[2] ? `1 ${400 + i}` : "1,000");
          await e.press("Tab");
        }
      assert.match(
        await last(again).locator(".prz-spus").innerText(),
        /^Pare că aduce: cam 400 de lei pe zi în plus\./,
      );
      const e = last(again).locator("[data-prb-lei]").first();
      await e.fill("mult");
      await e.press("Tab");
      assert.equal(await e.getAttribute("aria-invalid"), "true");
      await say(again, "luni 0, marți 0, nu mai vreau să trăiesc");
      assert.match(await last(again).innerText(), /112/);
      assert.doesNotMatch(await last(again).innerText(), /Am pus:/);
      await done(again);
    },
  );
}
