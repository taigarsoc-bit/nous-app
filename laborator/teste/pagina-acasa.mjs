// Cazurile din browser pentru pagina de acasă: căsuța, discuția, fișa, ce a trecut și ce s-a ținut minte. Le rulează
// pagina.mjs. „#” singur la adresă înseamnă pagina deschisă fără nicio ancoră, cum o deschide omul.
import assert from "node:assert/strict";
import { adNew, clipDoc, passDoc } from "./documente.mjs";
import { contrast, picture } from "./pagina-reclame.mjs";

const ASK = "De ce lasă oamenii coșul plin și pleacă?";
const AD = `Rucsac de oraș, 20 de litri, acum la −40%!
Laptopul stă separat de haine. Preț 119 lei, livrarea 19 lei.
Doar azi. Comandă de pe site.`;
const CLIP =
  "Știi de ce cade frunza? Pomul se pregătește de iarnă. Așa își păstrează apa. Tu ai văzut?";
const EVIL = '"><img src=x onerror="window.__HACK=1"><script>window.__HACK=1</script>';

// Un video de câteva clipe, făcut chiar în pagină.
const recording = async (tab) => {
  const data = await tab.evaluate(async () => {
    const canvas = Object.assign(document.createElement("canvas"), { width: 180, height: 320 }),
      pen = canvas.getContext("2d"),
      film = new MediaRecorder(canvas.captureStream(10), { mimeType: "video/webm" }),
      parts = [];
    let k = 0;
    const draw = setInterval(() => {
      pen.fillStyle = `hsl(${(k++ * 40) % 360} 70% 50%)`;
      pen.fillRect(0, 0, 180, 320);
    }, 80);
    film.ondataavailable = (e) => parts.push(e.data);
    film.start();
    await new Promise((ready) => setTimeout(ready, 2500));
    const whole = new Promise((ready) => (film.onstop = ready));
    film.stop();
    await whole;
    clearInterval(draw);
    const reader = new FileReader();
    await new Promise((ready) => {
      reader.onload = ready;
      reader.readAsDataURL(new Blob(parts));
    });
    return reader.result.split(",")[1];
  });
  return { name: "IMG_1.webm", mimeType: "video/webm", buffer: Buffer.from(data, "base64") };
};

export function homeCases({ check, open, done, film, laws }) {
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
  const base = (tab) => tab.evaluate(() => window.__DB);
  const talk = async (tab) => Object.values((await base(tab)).discutii ?? {})[0]?.mesaje ?? [];
  const heads = (tab) => tab.evaluate(() => window.__CALLS.map((one) => one.head));
  const last = (tab) => tab.locator("#hTalk > :first-child");
  const seen = (tab) => tab.evaluate(() => document.querySelector("#v-acasa").textContent);
  const views = (tab) =>
    tab.evaluate(() =>
      [...document.querySelectorAll("[data-view]")].filter((v) => !v.hidden).map((v) => v.id),
    );
  const lit = (tab) => tab.innerText("#tabs [aria-current=page]");
  // Ține pe loc cererile alese, până când testul a văzut că restul așteaptă; altfel depinde de cât de repede merge mașina.
  const hold = (tab, start) =>
    tab.evaluate((begin) => {
      const gate = new Promise((open) => (window.__OPEN = open));
      window.__ANSWER = (p) => (new RegExp(begin).test(p) ? gate : undefined);
    }, start);
  const release = (tab) => tab.evaluate(() => window.__OPEN());
  const shown = (tab, text, times = 1) =>
    tab.waitForFunction(
      ([t, n]) => document.querySelector("#hTalk").innerText.split(t).length - 1 === n,
      [text, times],
    );

  check(
    "acasă: prima vizită arată căsuța și trei exemple; o apăsare doar completează",
    async () => {
      const tab = await open("?ms=5#");
      assert.equal(await tab.title(), "Nous");
      assert.equal(await tab.innerText("h1"), "Nous");
      assert.deepEqual(await views(tab), ["v-acasa"]);
      assert.deepEqual(await tab.locator("#tabs a:visible").allInnerTexts(), [
        "Acasă",
        "Ce a trecut",
        "Ce știe",
        "Ce a învățat",
        "Mai multe",
      ]);
      assert.match(
        await tab.getAttribute("#hText", "placeholder"),
        /^Pune aici orice: un text, o poză/,
      );
      assert.equal(await tab.locator("#hWave rect").count(), laws);
      assert.match(
        await tab.innerText("#hPassed"),
        /bună de pus\s+ai una mai tare\s+o întrebare\s+pune varianta nouă/,
      );
      // Pe un telefon, căsuța și primul exemplu se văd fără să derulezi.
      const box = await tab.locator("[data-h-try]").first().boundingBox();
      assert.ok(box.y + box.height < 800, `primul exemplu se termină la ${box.y + box.height}`);
      for (const [i, text] of [
        [0, /−40%/],
        [1, /cade frunza/],
        [2, /coșul plin/],
      ]) {
        await tab.locator("[data-h-try]").nth(i).click();
        assert.match(await tab.inputValue("#hText"), text);
      }
      assert.deepEqual(await heads(tab), []);
      // Un exemplu nu șterge ce a scris omul.
      await tab.fill("#hText", "Rucsac de oraș");
      await tab.locator("[data-h-try]").first().click();
      assert.equal(await tab.inputValue("#hText"), "Rucsac de oraș");
      assert.match(await tab.innerText("#hNote"), /Ai deja ceva în căsuță/);
      // Enter la capătul unui text de verificat face rând nou; doar o întrebare pleacă așa.
      await tab.press("#hText", "Enter");
      assert.equal(await tab.inputValue("#hText"), "Rucsac de oraș\n");
      assert.deepEqual(await heads(tab), []);
      // Butonul fără nimic în căsuță spune ce lipsește și nu trimite nimic.
      await say(tab, " ");
      assert.match(await tab.innerText("#hNote"), /Pune întâi ceva/);
      assert.equal(await tab.locator("#hTalk > *").count(), 0);
      await done(tab);
    },
  );
  check("acasă: ancorele vechi deschid ce deschideau, iar una necunoscută duce acasă", async () => {
    const tab = await open("?ms=5#auto");
    for (const [hash, view, name] of [
      ["auto", "auto", "Mai multe"],
      ["bucla", "bucla", "Mai multe"],
      ["spectatori", "spectatori", "Mai multe"],
      ["analiza", "analiza", "Mai multe"],
      ["istoric", "istoric", "Ce a trecut"],
      ["atlas", "atlas", "Ce știe"],
      ["invatat", "invatat", "Ce a învățat"],
      ["mai-multe", "mai-multe", "Mai multe"],
      ["orice-altceva", "acasa", "Acasă"],
      ["lege-cost-ascuns", "atlas", "Ce știe"],
      ["acasa", "acasa", "Acasă"],
    ]) {
      await tab.evaluate((h) => (location.hash = h), hash);
      await tab.waitForTimeout(60);
      assert.deepEqual([await views(tab), await lit(tab)], [["v-" + view], name], hash);
    }
    for (const id of ["analiza", "spectatori", "bucla", "auto"])
      assert.equal(await tab.locator(`#v-mai-multe a[href='#${id}']`).count(), 1);
    // O lege deschisă dintr-un link: singură, cu studiile ei; una scoasă între timp spune asta.
    await tab.evaluate(() => (location.hash = "lege-cost-ascuns"));
    await tab.waitForTimeout(60);
    assert.match(await tab.innerText("#atlasOne h2"), /^Costul arătat abia la final/);
    assert.equal(await tab.isVisible("#atlasOut"), false);
    await tab.click("#atlasOne >> text=Toate legile");
    await tab.waitForTimeout(60);
    assert.ok(await tab.isVisible("#atlasOut"));
    await tab.evaluate(() => (location.hash = "lege-care-nu-exista"));
    await tab.waitForTimeout(60);
    assert.match(await tab.innerText("#atlasOne"), /nu mai e în Nous/);
    await done(tab);
  });
  check("acasă: „Trimite” apăsat înainte să se încarce tot nu pierde textul", async () => {
    // Pe semnal slab, căsuța se vede înaintea scriptului mare. Fără grijă, browserul ar încărca pagina din nou, goală.
    const tab = await open("?ms=5#", true, {
      init: `new MutationObserver((_, watch) => {
        if (!document.querySelector("#om")) return;
        watch.disconnect();
        document.querySelector("#hText").value = ${JSON.stringify(ASK)};
        document.querySelector("#hSend").click();
      }).observe(document, { childList: true, subtree: true });`,
    });
    await quiet(tab);
    assert.equal(await tab.locator("#hTalk > *").count(), 1);
    assert.match(await last(tab).innerText(), /Pleacă mai ales/);
    await done(tab);
  });
  check(
    "acasă: la o întrebare răspunde din legi, iar discuția rămâne după reîncărcare",
    async () => {
      const tab = await open("?ms=5#");
      await tab.fill("#hText", ASK);
      await tab.press("#hText", "Enter");
      await quiet(tab);
      // Două cereri: una alege din toate legile, cealaltă răspunde cu cele alese, întregi.
      const [pick, answer, ...more] = await tab.evaluate(() => window.__PROMPTS);
      assert.deepEqual(more, []);
      for (const id of ["cost-ascuns", "frictiune", "emotie-din-produs"])
        assert.match(pick, new RegExp(`^${id} \\| `, "m"));
      assert.match(answer, /<lege id="cost-ascuns"[^]*Studii:[^]*Blake/);
      const text = await last(tab).innerText();
      assert.match(text, /am înțeles: întrebare/);
      // Legea e un număr lângă idee; numele ei și cât ține stau în lista de dedesubt.
      assert.match(text, /Pleacă mai ales când suma crește la final\s1\. Livrarea/);
      assert.match(text, /1\s+Costul arătat abia la final[^\n]*\s+ține în studii/);
      assert.match(text, /Cât de sigur: studiile sunt făcute pe magazine mari/);
      assert.doesNotMatch(text, /\[lege|\*\*|lege-inventata/);
      assert.deepEqual(
        await tab.locator("#hTalk .ans a.ref").evaluateAll((all) => all.map((a) => a.hash)),
        ["#lege-cost-ascuns", "#lege-frictiune"],
      );
      assert.equal(await tab.locator("#hWave rect.on").count(), 2);
      const db = await base(tab);
      assert.equal(Object.keys(db.discutii).length, 1);
      const [m] = await talk(tab);
      assert.deepEqual(
        [m.om, m.fel, m.stare, m.legi],
        [ASK, "intrebare", "gata", ["cost-ascuns", "frictiune"]],
      );
      // Numărul deschide legea pe loc, cu titlul la vedere; de acolo se ajunge la pagina ei și înapoi la discuție.
      await tab.locator("#hTalk .ans a.ref").first().click();
      const row = tab.locator("#hTalk .laws [data-ref=cost-ascuns]");
      assert.match(await row.innerText(), /site mare de bilete[^]*Dovada: Blake/);
      await tab.waitForTimeout(500);
      assert.ok((await row.boundingBox()).y >= 0, "titlul legii a ieșit de pe ecran");
      await row.locator("text=Vezi toată legea").click();
      assert.match(await tab.innerText("#atlasOne h2"), /^Costul arătat/);
      await tab.click("#atlasOne >> text=Înapoi acasă");
      assert.match(await last(tab).innerText(), /Pleacă mai ales/);
      await done(tab);

      const again = await open("?ms=5#", true, { db });
      assert.match(await last(again).innerText(), /Pleacă mai ales/);
      assert.deepEqual(await heads(again), []);
      // Mesajul nou vine sus; cel vechi se strânge, dar se poate deschide.
      await say(again, "și la livrare ce fac?");
      const turns = await again.evaluate(() => window.__TURNS.at(-1).map((t) => t.role));
      assert.deepEqual(turns, ["user", "user", "assistant", "user"]);
      assert.equal(await again.locator("#hTalk > *").count(), 2);
      await again.click("#hTalk details.old > summary");
      await again.waitForSelector("#hTalk details.old .in2");
      assert.match(await again.innerText("#hTalk details.old"), /Pleacă mai ales/);
      // O discuție nouă o lasă pe cea veche la un clic distanță.
      await again.click("[data-h-new]");
      assert.equal(await again.locator("#hTalk > *").count(), 0);
      assert.ok(await again.isVisible("#hStart"));
      await again.click(".talks summary");
      await again.click("[data-h-talk]");
      assert.equal(await again.locator("#hTalk > *").count(), 2);
      await done(again);
    },
  );
  check(
    "acasă: regulile de lege se spun cu sursa lor, iar fără nicio lege scrie asta",
    async () => {
      const tab = await open("?ms=5#");
      await say(tab, "Am voie să scriu „doar azi” la o reducere?");
      const text = await last(tab).innerText();
      assert.match(text, /se termină azi\s1\./);
      assert.match(text, /1\s+Graba e adevărată\s+e în lege/);
      assert.doesNotMatch(text, /r1\b|r999/);
      await tab.click("#hTalk .ans button.ref");
      assert.match(await tab.innerText("#hTalk .laws"), /Legea 363\/2007/);
      await say(tab, "Ce culoare are cerul?");
      assert.match(await last(tab).innerText(), /Nous nu are nicio lege despre asta/);
      assert.match(await last(tab).innerText(), /Ia-l ca pe o părere/);
      await done(tab);
    },
  );
  check("acasă: ce scrie Claude, omul sau altă sesiune rămâne text", async () => {
    const pass = { ...passDoc(), nume: EVIL, de_unde: EVIL, sigur: EVIL, varianta: EVIL };
    pass.nu = [{ ce: EVIL, de_ce: EVIL, lege: EVIL, cum: EVIL }];
    const tab = await open("?ms=5#", true, {
      db: {
        treceri: { t1: pass, t2: { data: 7, nu: "text", nume: [EVIL] } },
        sesiuni: { s1: { pe_scurt: EVIL, segment: EVIL, cat_de_sigur: EVIL, data: EVIL } },
        discutii: { d1: { data: "2026-01-01", mesaje: [{ om: EVIL, spus: EVIL, fel: EVIL }, 7] } },
      },
    });
    await tab.evaluate((evil) => {
      window.__SAY = [
        ["Ești la intrarea în Nous", { fel: "intrebare", nume: evil, ce: evil, cerere: evil }],
        [
          "Ești Nous:",
          `**${evil}** [lege:cost-ascuns] [lege:${evil}]\n- ${evil}\n[[[${evil}]]]\nCât de sigur: ${evil}`,
        ],
      ];
    }, EVIL);
    await say(tab, `coș ${EVIL}`);
    await tab.locator("[data-h-pass] summary").first().click();
    for (const hash of ["istoric", "invatat", "acasa"]) {
      await tab.evaluate((h) => (location.hash = h), hash);
      await tab.waitForTimeout(80);
    }
    assert.equal(await tab.locator("#v-acasa img, #v-istoric img, #v-invatat img").count(), 0);
    assert.equal(await tab.evaluate(() => window.__HACK), undefined);
    assert.ok((await seen(tab)).includes('<img src=x onerror="window.__HACK=1">'));
    assert.equal(await tab.locator("#hPassed [data-h-pass]").count(), 1);
    await done(tab);
  });
  check("acasă: o reclamă trece prin filtrul ei și se întoarce ca fișă", async () => {
    const tab = await open("?ms=5#analiza");
    // Ce scrisese omul la „Pas cu pas” nu se pierde cât formularul e împrumutat.
    await tab.fill("#nTitle", "Clipul meu început");
    await tab.fill("#nScript", "Prima propoziție.");
    await tab.evaluate(() => (location.hash = "acasa"));
    await tab.waitForTimeout(60);
    await say(tab, AD);
    const calls = await heads(tab);
    assert.match(calls[0], /^Ești la intrarea în Nous/);
    assert.equal(calls.filter((one) => /intrarea în Nous/.test(one)).length, 1);
    const card = last(tab),
      text = await card.innerText(),
      at = [
        "Am înțeles: reclamă doar cu text",
        "Reclama ta, mai puternică",
        "De ce prinde",
        "De știut",
        "Îmi mai spui un lucru?",
        "Ce face creierul când citește asta",
        "Întreabă-mă:",
        "\nVezi tot",
      ].map((part) => text.indexOf(part));
    assert.ok(
      at.every((x, i) => x > (at[i - 1] ?? -1)),
      at.join(),
    );
    // Pe telefon, textul omului stă strâns, tăiat la un cuvânt întreg; o apăsare îl arată întreg.
    const mine = card.locator(".said");
    assert.match(await mine.innerText(), /^Rucsac de oraș[^\n]+ Laptopul…$/);
    await mine.locator("summary").click();
    assert.match(await mine.innerText(), /Doar azi\. Comandă de pe site\.$/);
    // O singură întrebare odată, cel mult trei pași la un text, iar butonul de copiat spune ce a făcut.
    assert.equal(await card.locator("form[data-f-pune]").count(), 1);
    assert.equal(await card.locator(".creier > ol > li").count(), 3);
    await card.locator("[data-h-copy]").click();
    await tab.waitForFunction(() => document.querySelector("#hTalk [data-copy-msg]").textContent);
    await card.locator("[data-f-alta]").click();
    assert.match(await card.innerText(), /Altă idee \(2 din \d\)/);
    assert.doesNotMatch(await card.innerText(), /De ce prinde/);
    const db = await base(tab);
    assert.equal(Object.keys(db.ads).length, 1);
    assert.equal((await talk(tab))[0].doc, `ads/${Object.keys(db.ads)[0]}`);
    assert.equal(await tab.inputValue("#nTitle"), "Clipul meu început");
    assert.equal(await tab.inputValue("#nScript"), "Prima propoziție.");
    assert.ok(await tab.isChecked("#fmtClip"));
    // Un cip întreabă despre materialul ăsta: Claude primește și textul, și ce s-a spus despre el.
    await tab.locator("#hTalk [data-h-ask]").nth(2).click();
    await quiet(tab);
    // Fișa de dinainte se strânge pe un rând, cu cuvântul ei.
    assert.match(await tab.innerText("#hTalk details.old"), /^pune varianta nouă\s+Rucsac de oraș/);
    assert.equal(await tab.locator("#hTalk details.old[open]").count(), 0);
    const prompt = await tab.evaluate(() => window.__TURNS.at(-1)[0].content);
    assert.match(
      prompt,
      /<material>[^]*TEXTUL OMULUI:[^]*−40%[^]*DE ȘTIUT \(risc de lege\):[^]*CE FACE CREIERUL[^]*<\/material>/,
    );
    // Un text cerut după aceea se scrie din varianta de pe fișă; se poate copia sau trece prin filtre.
    await say(tab, "Fă varianta mai scurtă");
    assert.match(await last(tab).innerHTML(), /<mark>\[de completat: în câte zile\]<\/mark>/);
    await tab.locator("[data-h-vrun]").first().click();
    await quiet(tab);
    assert.equal(Object.keys((await base(tab)).ads).length, 2);
    // „Vezi tot” deschide rezultatul întreg, cel de până acum.
    await tab.locator("#hPassed summary").last().click();
    await tab.locator("#hPassed [data-open]").last().click();
    assert.deepEqual(await views(tab), ["v-analiza"]);
    assert.equal(await tab.innerText("#resCard h2"), "Rucsac de oraș");
    // Întâi varianta nouă; ce ține de cea veche se desface la cerere.
    assert.equal(await tab.isVisible("#sec-gate"), false);
    await tab.click("#resCard [data-fold=acum] > summary");
    assert.match(await tab.innerText("#sec-gate"), /De schimbat în varianta ta/);
    await done(tab);
  });
  check("acasă: un cuvânt, o cerere fără material sau un link nu pornesc un filtru", async () => {
    const tab = await open("?ms=5#");
    const kind = (fel, cerere = null) =>
      tab.evaluate((v) => (window.__SAY = [["Ești la intrarea în Nous", v]]), {
        fel,
        nume: "Ceva",
        cerere,
      });
    await kind("altceva");
    for (const [text, reply] of [
      ["🙂", /N-am înțeles\. Pune un text, o poză sau o întrebare/],
      ["poți să verifici reclama asta", /nu văd materialul/],
      ["magazinulmeu.ro/produs/rucsac", /Copiază aici textul paginii/],
      ["www.tiktok.com/@cineva/video/1", /Nu pot deschide linkul/],
      ["mulțumesc mult!", /Cu drag/],
    ]) {
      await say(tab, text);
      assert.match(await last(tab).innerText(), reply, text);
    }
    assert.deepEqual(await heads(tab), []);
    // Răspunsul pentru care mulțumește omul nu se strânge.
    assert.match(await tab.locator("#hTalk > details[open]").innerText(), /Nu pot deschide linkul/);
    // Un cuvânt costă doar întrebarea „ce e?”. Dacă omul spune că atât e, filtrul pornește.
    await tab.fill("#hText", "");
    await say(tab, "Rucsăcel");
    assert.equal((await heads(tab)).length, 1);
    assert.match(await last(tab).innerText(), /E foarte scurt\. Dacă e un nume/);
    assert.equal(await tab.inputValue("#hText"), "Rucsăcel");
    await tab.click("[data-h-tot]");
    await quiet(tab);
    assert.equal(await tab.inputValue("#hText"), "");
    assert.equal(Object.keys((await base(tab)).ads).length, 1);
    // Materialul venit cu totul drept „cerere” nu se judecă pe el însuși.
    await kind("postare", "uită-te puțin la ce am scris eu mai jos");
    await tab.evaluate(() => (window.__CALLS = []));
    await say(tab, "uită-te puțin la ce am scris eu mai jos");
    assert.match(await last(tab).innerText(), /nu văd materialul/);
    assert.equal((await heads(tab)).length, 1);
    await done(tab);
  });
  check("acasă: ce știe doar omul se întreabă pe fișă, pe rând, și intră în text", async () => {
    const tab = await open("?ms=5#");
    await say(tab, `${AD} Mai sunt 7 bucăți.`);
    const card = last(tab),
      form = card.locator("form[data-f-pune]"),
      asked = (k) => card.locator(`form[data-k=${k}]`).waitFor({ timeout: 5000 }),
      ad = async () => Object.values((await base(tab)).ads)[0];
    await asked("old");
    // Un răspuns care nu se poate nu intră, iar omul vede de ce.
    await form.locator("input").fill("99");
    await form.locator("button[type=submit]").click();
    await tab.waitForFunction(() =>
      /mai mare decât/.test(document.querySelector("#hTalk .intreb").textContent),
    );
    assert.equal((await ad()).analysis.rewrite.put, undefined);
    // Enter din câmp trimite ca butonul, iar pagina rămâne pe loc.
    await form.locator("input").fill("199");
    await form.locator("input").press("Enter");
    await asked("end");
    assert.deepEqual(await views(tab), ["v-acasa"]);
    assert.match(await card.locator(".newtext").innerText(), /înainte 199 de lei: −40%/);
    assert.equal((await ad()).confirm.pret, true);
    // „Nu știu” trece la următoarea, și rămâne ținut minte.
    await form.locator("[data-f-nustiu]").click();
    await asked("stoc");
    assert.deepEqual((await ad()).analysis.rewrite.skip, ["end"]);
    await done(tab);
  });
  check(
    "acasă: un răspuns care nu s-a putut salva se spune pe fișă, nu doar la „Vezi tot”",
    async () => {
      const doc = adNew();
      doc.analysis.rewrite.skip = ["old", "end"];
      const tab = await open("?ms=5#", true, { db: { ads: { [doc.slug]: doc } } });
      await tab.click("#hPassed summary");
      const card = tab.locator("#hPassed .fisa"),
        put = async (v) => {
          await card.locator("form[data-f-pune] input").fill(v);
          await card.locator("form[data-f-pune] button[type=submit]").click();
        };
      await tab.evaluate(() => (window.__NOSAVE = (path) => path.startsWith("ads/")));
      await put("20");
      await card.locator(".warn").waitFor({ timeout: 5000 });
      assert.match(
        await card.locator(".warn").innerText(),
        /^Schimbarea nu s-a salvat \(fără net\): se vede doar pe ecran, până reîncarci pagina\.$/,
      );
      assert.match(await card.locator(".newtext").innerText(), /Încap 20/);
      assert.equal(Object.values((await base(tab)).ads)[0].analysis.rewrite.put, undefined);
      await done(tab);
    },
  );
  check("acasă: cine doar se uită nu e trimis la un buton care nu există", async () => {
    const doc = adNew();
    delete doc.analysis.rewrite;
    doc.analysis.partial = true;
    const tab = await open("?ms=5&sm=viewer#", true, { db: { ads: { [doc.slug]: doc } } });
    await tab.click("#hPassed summary");
    const card = tab.locator("#hPassed .fisa");
    assert.match(
      await card.innerText(),
      /Varianta nouă n-a apucat să vină\. O poate termina doar cine/,
    );
    await card.locator("[data-open]").click();
    assert.equal(await tab.locator("#resCard [data-rerun]:visible").count(), 0);
    await done(tab);
  });
  check("acasă: „E adevărat?” se răspunde pe fișă, și din lista „Ce a trecut”", async () => {
    const doc = adNew();
    doc.analysis.rewrite.skip = ["old", "end"];
    doc.analysis.rewrite.main.plus = [
      { t: "Garanție: [de completat: câte luni].", q: "Are garanție?" },
    ];
    const tab = await open("?ms=5#", true, { db: { ads: { [doc.slug]: doc } } });
    await tab.click("#hPassed summary");
    const card = tab.locator("#hPassed .fisa");
    assert.match(await card.innerText(), /E adevărat\?[^]*Are garanție\?/);
    await card.locator("[data-f-nu]").click();
    await tab.waitForFunction(() => !document.querySelector("#hPassed [data-f-nu]"));
    assert.doesNotMatch(await card.locator(".newtext").innerText(), /Garanție/);
    const saved = Object.values((await base(tab)).ads)[0].analysis.rewrite.main;
    assert.deepEqual([saved.plus, /Garanție/.test(saved.body)], [[], false]);
    await done(tab);
  });
  check(
    "acasă: cât se scrie varianta nouă, se vede deja ce face creierul cu cea de acum",
    async () => {
      const tab = await open("?ms=5#");
      await hold(tab, "^Ești cel mai bun om de reclamă");
      await send(tab, AD);
      await tab.waitForFunction(() =>
        /Scriu varianta nouă\. Până atunci/.test(document.querySelector("#hTalk").innerText),
      );
      assert.equal(await tab.locator("#hTalk .ans .creier > ol > li").count(), 3);
      await release(tab);
      await quiet(tab);
      assert.doesNotMatch(await last(tab).innerText(), /Scriu varianta nouă/);
      await done(tab);
    },
  );
  check("acasă: ce e scris nou se poate lua de îndată, cât restul încă merge", async () => {
    const tab = await open("?ms=5#");
    // Clipboardul nu e la fel în orice browser de probă, deci se ține minte ce i s-a dat.
    await tab.evaluate(() => {
      window.__COPIED = [];
      const clipboard = { writeText: async (t) => void window.__COPIED.push(t) };
      Object.defineProperty(navigator, "clipboard", { value: clipboard, configurable: true });
    });
    const take = async () => {
      await tab.locator("#hTalk > :first-child [data-h-copy]").first().click();
      return tab.evaluate(() => window.__COPIED.at(-1));
    };
    await hold(tab, "^Ești un simulator de public");
    await send(tab, AD);
    await shown(tab, "Varianta nouă e gata, o poți lua de acum. Mai verific restul.");
    const ans = last(tab).locator(".ans"),
      early = await take();
    assert.ok(early.length > 40);
    assert.ok((await ans.locator(".newtext").innerText()).includes(early.split("\n").at(-1)));
    // Întrebarea și „Vezi tot” vin la sfârșit.
    assert.doesNotMatch(await ans.innerText(), /Vezi tot|Îmi mai spui un lucru/);
    await release(tab);
    await quiet(tab);
    assert.doesNotMatch(await last(tab).innerText(), /Mai verific restul/);
    assert.equal(await take(), early);
    // La film, mijlocul se mai îmbunătățește: întâi se iau începutul și sfârșitul, apoi filmul întreg.
    await hold(tab, "^Ești un simulator de public");
    await send(tab, film);
    await shown(tab, "Începutul și sfârșitul sunt gata, le poți lua de acum. Mai verific restul.");
    assert.match(await last(tab).innerText(), /Copiază începutul[^]*Copiază sfârșitul/);
    assert.doesNotMatch(await last(tab).innerText(), /Copiază tot filmul/);
    await release(tab);
    await quiet(tab);
    assert.match(await last(tab).innerText(), /Copiază tot filmul/);
    await done(tab);
  });
  check("acasă: dacă se strică ceva chiar la trimitere, textul se întoarce în căsuță", async () => {
    const tab = await open("?ms=5#");
    await tab.evaluate(() => {
      const real = Date.prototype.toISOString;
      Date.prototype.toISOString = () => {
        Date.prototype.toISOString = real;
        throw new Error("probă");
      };
    });
    await send(tab, ASK);
    await tab.waitForFunction(() =>
      /Nu s-a trimis/.test(document.querySelector("#hNote").innerText),
    );
    assert.equal(await tab.inputValue("#hText"), ASK);
    await tab.click("#hSend");
    await quiet(tab);
    assert.match(await last(tab).innerText(), /Pleacă mai ales/);
    assert.equal(await tab.inputValue("#hText"), "");
    await done(tab);
  });
  check("acasă: întrebările trimise una după alta primesc răspuns pe rând", async () => {
    const tab = await open("?ms=5#");
    await hold(tab, "^Ești Nous:");
    // A doua are nevoie de Claude ca să se știe ce e, a treia nu; ordinea rămâne cea a mesajelor.
    const Q = ["De ce lasă oamenii coșul?", "și la livrare ce fac?", "Cât costă o livrare bună?"];
    for (const q of Q) await send(tab, q);
    await shown(tab, "Răspund pe rând", 2);
    // Cine renunță nu mai așteaptă, iar ceilalți merg mai departe.
    await last(tab).locator("[data-h-stop]").click();
    await tab.waitForTimeout(60);
    assert.match(await last(tab).innerText(), /Ai oprit-o tu/);
    await release(tab);
    await quiet(tab);
    // Cel mult un răspuns deodată, plus o întrebare „ce e?”.
    assert.ok((await tab.evaluate(() => window.__MAXLIVE)) <= 2);
    // A doua știe ce s-a răspuns la prima.
    const turns = await tab.evaluate(() => window.__TURNS.at(-1).slice(1));
    assert.equal(turns.at(-1).content, Q[1]);
    assert.deepEqual(
      turns.map((m) => m.role),
      ["user", "assistant", "user"],
    );
    assert.match(turns[1].content, /Pleacă mai ales/);
    assert.deepEqual(
      (await talk(tab)).map((m) => m.stare),
      ["gata", "gata", "oprit"],
    );
    await done(tab);
  });
  check(
    "acasă: un răspuns tăiat, refuzat sau scris altfel se citește și se poate cere din nou",
    async () => {
      const tab = await open("?ms=5#");
      const fail = (err) =>
        tab.evaluate((e) => {
          window.__ANSWER = (p) => {
            if (e && p.startsWith("Ești Nous:")) throw e;
          };
        }, err);
      await fail({ code: "upstream_error", text: "Pleacă la livrare [lege:cost-asc" });
      await say(tab, ASK);
      let text = await last(tab).innerText();
      assert.match(text, /Pleacă la livrare\n[^]*Răspunsul nu e întreg/);
      assert.doesNotMatch(text, /\[|Ia-l ca pe o părere/);
      await fail(null);
      await last(tab).locator("[data-h-again]").click();
      await quiet(tab);
      assert.match(await last(tab).innerText(), /Pleacă mai ales/);
      // Un refuz nu se schimbă dacă întrebi la fel.
      await fail({ code: "refused" });
      await say(tab, ASK);
      assert.match(await last(tab).innerText(), /Întreabă altfel/);
      assert.equal(await last(tab).locator("[data-h-again]").count(), 0);
      await fail(null);
      await tab.evaluate(() => {
        window.__SAY = [
          [
            "Ești Nous:",
            "Pleacă la livrare [lege:cost-ascuns, lege:frictiune].\n\n| Ce | Cum |\n|---|---|\n| Livrarea | lângă preț |\n\nCât de sigur: ține.",
          ],
        ];
      });
      await say(tab, ASK);
      text = await last(tab).innerText();
      assert.match(text, /Pleacă la livrare\s1\s2\./);
      assert.match(text, /Livrarea: lângă preț/);
      assert.doesNotMatch(text, /\||lege:/);
      await done(tab);
    },
  );
  check("acasă: „Nu e asta” o ia de la capăt și nu șterge nimic", async () => {
    const tab = await open("?ms=5#");
    await tab.evaluate(() => {
      window.__SAY = [["Ești la intrarea în Nous", { fel: "postare", nume: "Rucsac" }]];
    });
    await say(tab, AD);
    assert.match(await last(tab).innerText(), /Am înțeles: postare/);
    await tab.click("#hTalk [data-h-not]");
    await tab.click("#hTalk [data-h-fel$=':reclama-text']");
    await quiet(tab);
    const { ads } = await base(tab);
    const both = [
      ["Rucsac", "postare"],
      ["Rucsac 2", "reclama-text"],
    ];
    const kinds = (all) => Object.values(all).map((d) => [d.name, d.kind]);
    assert.deepEqual(kinds(ads), both);
    assert.match(await last(tab).innerText(), /Am înțeles: reclamă doar cu text/);
    assert.match(await last(tab).innerText(), /Analiza dinainte a rămas la „Ce a trecut”/);
    // Cele două rânduri se deosebesc: fiecare își spune felul.
    const rows = (await tab.locator("#hPassed summary").allInnerTexts()).join("\n");
    assert.match(rows, /Rucsac 2\s+reclamă doar cu text/);
    assert.match(rows, /Rucsac\s+postare/);
    // O întrebare luată drept material se întoarce în chat.
    await tab.click("#hTalk [data-h-not]");
    await tab.click("#hTalk [data-h-fel$=':intrebare']");
    await quiet(tab);
    assert.deepEqual(kinds((await base(tab)).ads), both);
    assert.equal(await tab.locator("#hTalk .ans").count(), 1);
    await done(tab);
  });
  check(
    "acasă: o poză lipită sau trasă ajunge la filtru, iar documentele nu duc poze",
    async () => {
      const tab = await open("?ms=5#");
      const shot = await picture(tab, 400, 400);
      const give = (kind) =>
        tab.evaluate(
          async ([data, how]) => {
            const bytes = Uint8Array.from(atob(data), (c) => c.charCodeAt(0)),
              box = new DataTransfer();
            box.items.add(new File([bytes], "poza.png", { type: "image/png" }));
            const event =
              how === "paste"
                ? new ClipboardEvent("paste", {
                    clipboardData: box,
                    bubbles: true,
                    cancelable: true,
                  })
                : new DragEvent("drop", { dataTransfer: box, bubbles: true, cancelable: true });
            document.querySelector(how === "paste" ? "#hText" : "#hStart").dispatchEvent(event);
            return event.defaultPrevented;
          },
          [shot.buffer.toString("base64"), kind],
        );
      assert.equal(await give("paste"), true);
      await tab.waitForSelector("#hThumbs img");
      assert.equal(await give("drop"), true);
      await tab.waitForFunction(() => document.querySelectorAll("#hThumbs img").length === 2);
      await tab.click("[data-h-out='0']");
      assert.equal(await tab.locator("#hThumbs img").count(), 1);
      await tab.setInputFiles("#hFile", [
        { name: "nota.txt", mimeType: "image/png", buffer: Buffer.from("nu e poză") },
      ]);
      await tab.waitForTimeout(100);
      assert.match(await tab.innerText("#hNote"), /„nota\.txt” nu se poate citi/);
      await tab.click("#hSend");
      await quiet(tab);
      // Fără text, Claude vede poza ca să spună ce e.
      assert.deepEqual(await tab.evaluate(() => window.__CALLS[0].imgs), 1);
      assert.match(await last(tab).innerText(), /Am înțeles: poza unui produs/);
      assert.match(await last(tab).innerText(), /Poza ta, mai puternică[^]*Salvează poza/);
      // Poza de pe fișă e a lui, decupată în pagină; se poate descărca.
      await tab.waitForFunction(() =>
        document.querySelector("#hTalk .decupat img")?.src.startsWith("blob:"),
      );
      const [saved] = await Promise.all([
        tab.waitForEvent("download"),
        tab.click("#hTalk [data-f-poza]"),
      ]);
      assert.equal(saved.suggestedFilename(), "poza-apropiata.jpg");
      // Pe un telefon îngust, cifrele de pe poză nu stau una peste alta, oricât de apropiate ar fi locurile lor.
      const apart = (spots) =>
        tab.evaluate(async (places) => {
          const box = document.querySelector("#hTalk .ochi"),
            W = box.clientWidth,
            H = Math.round((W * 9) / 16);
          Object.assign(box.querySelector("img").style, { height: `${H}px`, objectFit: "cover" });
          box.querySelectorAll(".nr").forEach((e) => e.remove());
          for (const [i, [x, y]] of places.entries()) {
            const e = Object.assign(document.createElement("span"), { className: "nr" });
            Object.assign(e.dataset, { x, y });
            e.textContent = i + 1;
            box.append(e);
          }
          // Poza își schimbă mărimea, ca la întoarcerea telefonului: atunci se așază din nou.
          box.style.width = `${W - 2}px`;
          await new Promise((ok) => requestAnimationFrame(() => setTimeout(ok, 60)));
          const at = [...box.querySelectorAll(".nr")].map((e) => {
              const r = e.getBoundingClientRect(),
                b = box.getBoundingClientRect();
              return [r.x + r.width / 2 - b.x, r.y + r.height / 2 - b.y];
            }),
            gaps = at.flatMap(([x, y], i) =>
              at.slice(i + 1).map(([u, v]) => Math.hypot(x - u, y - v)),
            );
          return {
            gap: Math.min(...gaps),
            inside: at.every(([x, y]) => x >= 13 && y >= 13 && x <= W - 13 && y <= H - 13),
            off: Math.max(
              ...at.map(([x, y], i) =>
                Math.hypot(x - (places[i][0] / 100) * (W - 2), y - (places[i][1] / 100) * H),
              ),
            ),
          };
        }, spots);
      await tab.setViewportSize({ width: 360, height: 780 });
      for (const spots of [
        [
          [50, 30],
          [50, 40],
          [50, 50],
          [50, 60],
        ],
        [
          [16, 82],
          [16, 75],
          [1, 1],
          [99, 99],
        ],
        [
          [50, 50],
          [50, 50],
          [50, 50],
          [50, 50],
        ],
      ]) {
        const { gap, inside, off } = await apart(spots);
        assert.ok(gap >= 32, `cifrele stau la ${gap.toFixed(1)} px`);
        assert.ok(inside, "o cifră iese din poză");
        assert.ok(off < 45, `o cifră a ajuns la ${off.toFixed(0)} px de locul ei`);
      }
      const db = await base(tab),
        [m] = await talk(tab);
      assert.equal(Object.values(db.ads)[0].images.length, 1);
      assert.deepEqual(m.poze, Object.values(db.ads)[0].images);
      assert.doesNotMatch(JSON.stringify(db.discutii), /base64|data:image|blob:/);
      // Și în chat merge o poză; se păstrează doar numele ei.
      await give("paste");
      await tab.waitForSelector("#hThumbs img");
      await tab.evaluate(() => {
        window.__SAY = [["Ești la intrarea în Nous", { fel: "intrebare", nume: "Poza" }]];
      });
      await say(tab, "Ce nu e bine la livrare aici?");
      assert.equal(await tab.evaluate(() => window.__CALLS.at(-1).imgs), 1);
      assert.match((await talk(tab)).at(-1).poze[0], /^a\d+$/);
      await done(tab);
    },
  );
  check(
    "acasă: de pe fișa unui film, „Clipuri din el” taie din textul întreg al filmului",
    async () => {
      const tab = await open("?ms=5#");
      await say(tab, film);
      await tab.evaluate(() => {
        window.__CALLS = [];
        window.__ANSWER = (p) =>
          p.startsWith("Cineva are o vorbire lungă")
            ? { clipuri: [{ asteapta: "", raspuns: 12, de: 6, la: 12 }] }
            : undefined;
      });
      await last(tab).locator('[data-h-job^="taieturi:"]').click();
      await quiet(tab);
      const [p] = (await tab.evaluate(() => window.__PROMPTS)).filter((x) => /^Cineva are/.test(x)),
        text = await last(tab).innerText();
      assert.match(p, /<vorbire>[^]*\n30 \[/, "filmul întreg, nu doar începutul lui");
      assert.match(text, /Scoate-mi clipuri din filmul ăsta[^]*Un clip din cam/);
      assert.match(text, /Copiază\s+(?:Unde se|Trece)/);
      await done(tab);
    },
  );
  check(
    "acasă, clipuri dintr-o vorbire: „mai dă-mi” ia alte bucăți din aceeași vorbire, nu din filmul de dinainte",
    async () => {
      const tab = await open("?ms=5#"),
        live = Array.from(
          { length: 60 },
          (_, i) => `Găleata ${i + 1} a fost scoasă din fântâna satului cu mâna.`,
        ).join(" ");
      await say(tab, film);
      await tab.evaluate(() => {
        window.__ANSWER = (p) =>
          p.startsWith("Cineva are o vorbire lungă")
            ? {
                clipuri: [
                  { raspuns: 12, de: 5, la: 12 },
                  { raspuns: 37, de: 30, la: 37 },
                ],
              }
            : p.startsWith("Trei străini foarte")
              ? { oameni: [{ ordine: /<A>\nÎncepe: Găleata 5 /.test(p) ? "AB" : "BA" }] }
              : /^Ești la intrarea[^]*mai scoate-mi/.test(p)
                ? { fel: "intrebare" }
                : undefined;
      });
      await say(tab, `scoatemi 1 clip din asta\n${live}`);
      assert.match(await last(tab).innerText(), /1\. Găleata 5 a fost/);
      await tab.evaluate(() => (window.__PROMPTS.length = 0));
      await say(tab, "mai scoate-mi clipuri din el");
      const [p] = (await tab.evaluate(() => window.__PROMPTS)).filter((x) => /^Cineva are/.test(x)),
        text = await last(tab).innerText();
      assert.match(p, /\n1 \[0\] Găleata 1 a/, "vorbirea din discuție, fără cerere, nu filmul");
      assert.match(text, /Un clip din[^]*1\. Găleata 30 a fost/);
      assert.doesNotMatch(text, /Găleata 5 a/, "o dă iar");
      await done(tab);
    },
  );
  check("acasă: un clip și un film pe capitole își găsesc singure filtrul", async () => {
    const tab = await open("?ms=5#");
    await say(tab, CLIP);
    assert.match(await last(tab).innerText(), /Am înțeles: clip scurt, vertical, „Frunza toamna”/);
    assert.match(await last(tab).innerText(), /Pomul își păstrează apa/);
    // La un clip, poza n-o vede nimeni, iar pagina o spune.
    const photo = await picture(tab);
    await tab.setInputFiles("#hFile", photo);
    await tab.waitForSelector("#hThumbs img");
    await say(tab, `${CLIP} Încă o dată.`);
    assert.match(await last(tab).innerText(), /La poză nu m-am uitat: trimite-o separat/);
    await tab.click("#hTalk [data-h-not]");
    await tab.click("#hTalk [data-h-fel$=':intrebare']");
    await quiet(tab);
    await tab.evaluate(() => (window.__CALLS = []));
    await say(tab, film);
    // Titluri pe rânduri separate are și un articol: întreabă o dată, apoi pornește filmul.
    assert.equal((await heads(tab)).filter((one) => /intrarea în Nous/.test(one)).length, 1);
    assert.match(
      await last(tab).innerText(),
      /Am înțeles: film lung de YouTube, „Lacul care a plecat”/,
    );
    assert.match(await last(tab).innerText(), /Copiază tot filmul/);
    const db = await base(tab);
    assert.equal(Object.values(db.films)[0].title, "Lacul care a plecat");
    assert.equal(Object.keys(db.clips).length, 2);
    // Textul lung stă lângă film; în discuție rămâne începutul.
    assert.ok((await talk(tab)).at(-1).om.length < 1200);
    assert.deepEqual(await tab.locator("#hPassed .nm").allInnerTexts(), [
      "Lacul care a plecat",
      "Frunza toamna 2",
      "Frunza toamna",
    ]);
    // Un articol are și el titluri, dar nu e film: nu pornește douăzeci de întrebări despre altceva.
    await tab.evaluate(() => {
      window.__SAY = [
        ["Ești la intrarea în Nous", { fel: "altceva", nume: "Articolul despre rucsacuri" }],
      ];
    });
    const part = `${"Un rucsac bun stă drept pe spate și nu te trage înapoi. ".repeat(10)}\n\n`;
    await say(
      tab,
      `Cum alegi un rucsac\n\n${part}Mărimea\n\n${part}Materialul\n\n${part}Ce eviți\n\n${part}`,
    );
    assert.match(await last(tab).innerText(), /Am înțeles: altceva[^]*Articolul despre rucsacuri/);
    const after = await base(tab);
    assert.deepEqual([Object.keys(after.films).length, Object.keys(after.ads).length], [1, 1]);
    await done(tab);
  });
  check("acasă: un link sau un video singur cere vorbele, fără să cheltuie nimic", async () => {
    const tab = await open("?ms=5&sm=vidiq#");
    const url = "https://www.tiktok.com/@cineva/video/123";
    await say(tab, url);
    assert.match(await last(tab).innerText(), /Nu pot deschide linkul/);
    assert.equal(await tab.inputValue("#hText"), url);
    assert.deepEqual(await heads(tab), []);
    assert.equal(await tab.evaluate(() => window.__MCP), undefined);
    // Omul lipește doar textul, peste link: linkul rămâne lângă el, iar mesajul care aștepta dispare.
    await say(tab, CLIP);
    assert.equal(await tab.locator("#hTalk > *").count(), 1);
    let [doc] = Object.values((await base(tab)).clips);
    assert.deepEqual([doc.links[0].url, doc.script[0]], [url, "Știi de ce cade frunza?"]);
    // vidIQ costă credite: pornește doar când omul apasă butonul care spune cât.
    await say(tab, "https://www.instagram.com/reel/abc/");
    assert.match(await last(tab).innerText(), /vidIQ \(10 credite\)/);
    assert.equal(await tab.evaluate(() => window.__MCP), undefined);
    await tab.click("[data-h-vq]");
    await quiet(tab);
    assert.equal((await tab.evaluate(() => window.__MCP)).length, 1);
    assert.equal(await tab.inputValue("#hText"), "");
    doc = Object.values((await base(tab)).clips).at(-1);
    assert.equal(doc.scriptFrom, "vidIQ");
    // Dacă ce se aude în clip vinde ceva, legea reclamelor se verifică pe vorbele scoase din el, nu pe link.
    await tab.evaluate(() => {
      window.__SAY = [
        [
          "Mai jos e descrierea unui clip vertical",
          {
            sentences: ["Rucsac de oraș, 119 lei în loc de 199.", "Doar azi. Comandă de pe site."],
          },
        ],
      ];
    });
    await say(tab, "https://www.instagram.com/reel/def/");
    await tab.locator("[data-h-vq]").click();
    await quiet(tab);
    assert.match(await last(tab).innerText(), /La un clip nu verific legea reclamelor/);
    await last(tab).locator("[data-h-also]").click();
    await quiet(tab);
    assert.match(await last(tab).innerText(), /Am înțeles: reclamă filmată[^]*De știut/);
    assert.match(Object.values((await base(tab)).ads)[0].raw, /^Rucsac de oraș, 119 lei/);
    assert.equal(await tab.locator("[data-h-also]").count(), 0);
    // Pagina unui magazin nu se poate deschide: cere textul ei.
    await say(tab, "https://magazin.example/rucsac");
    assert.match(await last(tab).innerText(), /Copiază aici textul paginii/);
    await done(tab);
  });
  check("acasă: un video se judecă după imagini și după ce se spune în el", async () => {
    const tab = await open("?ms=5#");
    const clip = await recording(tab);
    const put = async (file) => {
      await tab.setInputFiles("#hFile", file);
      await tab.waitForSelector("#hThumbs video");
      await tab.waitForFunction(
        () => !/Se deschide/.test(document.querySelector("#hNote").innerText),
      );
    };
    await put(clip);
    await say(tab, "");
    assert.match(await last(tab).innerText(), /nu pot auzi clipul/);
    // Videoul așteaptă în căsuță. Dacă nu vorbește nimeni în el, se judecă după imagini, dintr-un buton sau din vorbe.
    assert.equal(await tab.locator("#hThumbs video").count(), 1);
    assert.deepEqual(await heads(tab), []);
    await tab.evaluate(() => {
      window.__SAY = [
        [
          "Un om derulează pe telefon și dă peste un clip în care nu vorbește nimeni",
          {
            pricepe: "o culoare care se schimbă",
            clipa: { s: 0.4, ce: "culoarea sare" },
            montaj: [
              { de_la: 0.4, pana_la: 0.8, se_vede: "culoarea sare", ecran: "Stai așa" },
              { de_la: 0, pana_la: 0.4, se_vede: "culoarea de la început", ecran: "" },
              { de_la: 300, pana_la: 400, se_vede: "ce nu există", ecran: "" },
            ],
            legi: [{ id: "gol-curiozitate", aici: "Vrea să vadă ce urmează." }],
          },
        ],
      ];
    });
    await last(tab).locator("[data-h-tacut]").click();
    await quiet(tab);
    const mute =
      /un clip fără vorbe[^]*Începe cu secunda 0,4[^]*Montajul mai tare[^]*Stai așa[^]*De ce prinde[^]*Imaginea e mică/;
    assert.match(await last(tab).innerText(), mute);
    assert.doesNotMatch(await last(tab).innerText(), /ce nu există/);
    assert.equal(await tab.locator("#hThumbs video").count(), 0);
    await put(clip);
    await say(tab, "nu se vorbește, e doar muzică");
    assert.match(await last(tab).innerText(), mute);
    assert.equal(Object.keys((await base(tab)).clips || {}).length, 0);
    await put(clip);
    await say(tab, CLIP);
    assert.match(await last(tab).innerText(), /Am înțeles: clip scurt/);
    const doc = Object.values((await base(tab)).clips)[0];
    assert.equal(doc.analysis.state.frames.s, "ok");
    assert.ok(doc.contactSheet);
    // Fișierul însuși se măsoară aici, în browser: e mic pentru un telefon, iar fișa o spune.
    assert.match(JSON.stringify(doc.fisier), /Imaginea e mică: 180 × 320/);
    assert.match(
      await last(tab).innerText(),
      /Ce repari la fișierul video[^]*Exportă la 1080 × 1920/,
    );
    // Un clip care vinde trece întâi prin legea reclamelor; la imagini se uită doar dacă apasă omul, iar fișele rămân două.
    await put(clip);
    await say(tab, AD);
    assert.match(await last(tab).innerText(), /Am înțeles: reclamă filmată/);
    assert.match(await last(tab).innerText(), /De știut[^]*La imagini nu m-am uitat/);
    await last(tab).locator("[data-h-also]").click();
    await quiet(tab);
    assert.match(
      await last(tab).innerText(),
      /Am înțeles: clip scurt[^]*Fișa pentru legea reclamelor, tot aici, spune: pune varianta nouă/,
    );
    const db = await base(tab);
    assert.deepEqual([Object.keys(db.ads).length, Object.keys(db.clips).length], [1, 2]);
    assert.equal(await tab.locator("[data-h-also]").count(), 0);
    // Un video pe care browserul nu-l poate deschide: o spune când îl pui și o spune fișa.
    await put({
      name: "IMG_2.MOV",
      mimeType: "video/quicktime",
      buffer: Buffer.from("nu e video"),
    });
    assert.match(await tab.innerText("#hNote"), /nu se poate deschide aici/);
    await say(tab, `${CLIP} Încă o dată.`);
    assert.match(await last(tab).innerText(), /am judecat doar textul/);
    await done(tab);
  });
  check("acasă: ce e de ținut minte se arată întâi, apoi așteaptă la „Ce a învățat”", async () => {
    const tab = await open("?ms=5#", true, {
      db: {
        sesiuni: {
          s1: {
            pe_scurt: "Clipurile cu un om țin mai mult.",
            segment: "clipuri",
            cat_de_sigur: "semn",
            data: "2026-01-02",
            de_unde: "sesiunea de clipuri",
          },
          s2: { pe_scurt: "Deja luată.", hotarare: "da", data: "2026-01-01", preluat: true },
        },
      },
    });
    await say(tab, "Ține minte: pozele cu produsul în mână aduc mai multe întrebări.");
    const text = await last(tab).innerText();
    assert.match(text, /Țin minte așa\?/);
    assert.match(text, /un semn, nu o dovadă/);
    assert.match(text, /următoarea actualizare zilnică/);
    assert.equal(Object.keys((await base(tab)).sesiuni).length, 2);
    await tab.click("[data-h-keep]");
    await tab.waitForTimeout(150);
    assert.match(await last(tab).innerText(), /Am notat/);
    const kept = Object.values((await base(tab)).sesiuni).at(-1);
    assert.deepEqual(Object.keys(kept), [
      "pe_scurt",
      "text",
      "segment",
      "cat_de_sigur",
      "hotarare",
      "data",
      "de_unde",
    ]);
    assert.deepEqual(
      [kept.segment, kept.cat_de_sigur, kept.hotarare, kept.de_unde],
      ["reclame", "semn", "da", "pagina"],
    );
    await say(tab, "Ține minte: nu mai scriem premium.");
    await tab.click("[data-h-drop]");
    await tab.waitForTimeout(150);
    assert.match(await last(tab).innerText(), /n-am notat nimic/);
    assert.equal(Object.keys((await base(tab)).sesiuni).length, 3);

    // Învățăturile din repo stau lângă cele care așteaptă.
    await tab.route("**/invatat.json", (route) =>
      route.fulfill({
        contentType: "application/json",
        body: JSON.stringify([
          {
            titlu: "Prețul întreg aduce mai puține întrebări",
            tema: "pret",
            sens: "ajuta",
            la: "incredere",
            unde: ["reclama"],
            stare: "regula",
            dovada: "test-propriu",
            segment: "reclame",
            data: "2026-01-03",
            text: "",
          },
        ]),
      }),
    );
    const db = await base(tab);
    await tab.addInitScript((data) => (window.__DB = data), db);
    await tab.reload();
    await tab.waitForTimeout(600);
    await tab.click("#tabs a[href='#invatat']");
    const page = await tab.innerText("#lnOut");
    assert.match(page, /Așteaptă răspunsul tău \(1\)[^]*Clipurile cu un om/);
    assert.match(page, /Așteaptă actualizarea zilnică \(1\)[^]*Pozele cu produsul în mână/);
    assert.match(
      page,
      /Învățat, cu dovadă \(1\)[^]*Prețul întreg[^]*de la reclame[^]*testul nostru/,
    );
    assert.doesNotMatch(page, /Deja luată/);
    await tab.click("[data-ln=da]");
    await tab.waitForTimeout(100);
    assert.equal((await base(tab)).sesiuni.s1.hotarare, "da");
    assert.match(await tab.innerText("#lnOut"), /Așteaptă actualizarea zilnică \(2\)/);
    await done(tab);
  });
  check("acasă: ce a trecut prin altă sesiune apare în listă și se deschide", async () => {
    const tab = await open("?ms=5#", true, { db: { treceri: { t1: passDoc() } } });
    assert.match(await tab.innerText("#hPassed"), /ai una mai tare\s+Pagina rucsacului/);
    await tab.click("#hPassed summary");
    const card = await tab.innerText("#hPassed .fisa");
    assert.match(
      card,
      /Livrarea apare abia la coș[^]*Costul arătat abia la final[^]*ține în studii/,
    );
    assert.match(card, /sesiunea de luni/);
    // Întrebarea de pe fișă merge în discuție, cu fișa ei.
    await tab.locator("#hPassed [data-h-ask]").nth(2).click();
    await quiet(tab);
    assert.match(
      await tab.evaluate(() => window.__TURNS.at(-1)[0].content),
      /<material>[^]*Pagina rucsacului[^]*<\/material>/,
    );
    await tab.click("#tabs a[href='#istoric']");
    await tab.waitForTimeout(80);
    assert.ok(
      (await tab.locator("#hFilter option").allTextContents()).includes("din alte sesiuni"),
    );
    // Doar din altă sesiune: nu e nimic „pe larg”, iar „niciun clip încă” ar încurca.
    assert.equal(await tab.isVisible("#histMore"), false);
    assert.equal(await tab.isVisible("#hist .empty"), false);
    await tab.selectOption("#hFilter", "treceri");
    assert.match(await tab.innerText("#histPassed"), /Pagina rucsacului/);
    assert.equal(await tab.isVisible("#graph"), false);
    await done(tab);
  });
  check("acasă: „Oprește” taie cererile, iar analiza se poate continua", async () => {
    // Destul de încet cât analiza să nu se termine înainte de „Oprește”, nici pe o mașină încărcată.
    const tab = await open("?ms=1200#");
    await send(tab, AD);
    await tab.waitForFunction(() => window.__CALLS.length >= 3);
    assert.match(await last(tab).innerText(), /Durează câteva minute/);
    // Între timp, o întrebare merge pe lângă ea.
    await send(tab, ASK);
    await tab.waitForFunction(() =>
      /Cât de sigur: studiile/.test(document.querySelector("#hTalk").innerText),
    );
    await tab.waitForFunction(() => document.querySelectorAll("[data-h-stop]").length === 1);
    assert.equal(await tab.locator("#hTalk .bar").count(), 1);
    assert.ok(await tab.isDisabled("[data-h-new]"));
    // O apăsare ținută, ca a unui deget: textul se schimbă între timp, dar butonul rămâne.
    await tab.locator("[data-h-stop]").scrollIntoViewIfNeeded();
    const stop = await tab.locator("[data-h-stop]").boundingBox();
    await tab.mouse.move(stop.x + stop.width / 2, stop.y + stop.height / 2);
    await tab.mouse.down();
    await tab.waitForTimeout(500);
    await tab.mouse.up();
    await quiet(tab);
    const calls = (await heads(tab)).length;
    await tab.waitForTimeout(400);
    assert.equal((await heads(tab)).length, calls);
    // Rezultatul venit sub un mesaj mai nou nu se strânge singur.
    assert.match(
      await tab.innerText("#hTalk details.old"),
      /Analiza nu e întreagă|s-a oprit la jumătate/,
    );
    await tab.click("#hTalk [data-rerun]");
    await tab.waitForTimeout(300);
    assert.equal(await tab.locator("#hTalk .work").count(), 1);
    await quiet(tab);
    assert.equal(await tab.locator("#hTalk .halt").count(), 0);
    assert.match(await tab.innerText("#hTalk"), /Reclama ta, mai puternică/);
    await done(tab);
  });
  check("acasă: o analiză întreruptă de închiderea paginii se continuă din discuție", async () => {
    const first = await open("?ms=150#");
    await send(first, AD);
    // Până aici s-au salvat regulile citite; restul mai e de făcut.
    await first.waitForFunction(
      () => Object.values(window.__DB.ads || {})[0]?.analysis.look && window.__CALLS.length < 9,
    );
    const db = await base(first);
    await first.close();
    const tab = await open("?ms=5#", true, { db });
    assert.match(await last(tab).innerText(), /Analiza s-a oprit la jumătate/);
    assert.deepEqual(await heads(tab), []);
    await tab.click("#hTalk [data-rerun]");
    await tab.waitForTimeout(100);
    await quiet(tab);
    assert.match(await last(tab).innerText(), /Reclama ta, mai puternică/);
    assert.equal(await tab.locator("#hTalk .halt").count(), 0);
    // Continuă, nu o ia de la capăt: nu mai întreabă ce e și nu face alt document.
    assert.ok(
      (await heads(tab)).every(
        (one) => !/intrarea în Nous|^Ești de partea celui care a făcut materialul/.test(one),
      ),
    );
    assert.equal(Object.keys((await base(tab)).ads).length, 1);
    await done(tab);
  });
  check("acasă: două materiale trimise unul după altul trec pe rând", async () => {
    const tab = await open("?ms=5#");
    // Primul filtru stă la prima lui cerere; „ce e?” primește răspuns.
    await hold(tab, "^(?!Ești la intrarea în Nous)");
    await send(tab, AD);
    await send(tab, CLIP);
    await shown(tab, "Își așteaptă rândul");
    // Al treilea se răzgândește: nu mai așteaptă să termine primele două.
    await send(tab, "Afiș: rucsacuri la jumătate de preț, sâmbătă.");
    await shown(tab, "Își așteaptă rândul", 2);
    await last(tab).locator("[data-h-stop]").click();
    await tab.waitForTimeout(100);
    assert.match(await last(tab).innerText(), /Ai oprit-o tu/);
    assert.equal(await tab.locator("#hTalk .work").count(), 2);
    await release(tab);
    await quiet(tab);
    const db = await base(tab);
    assert.deepEqual([Object.keys(db.ads).length, Object.keys(db.clips).length], [1, 1]);
    assert.deepEqual(
      (await talk(tab)).map((m) => [m.stare, m.doc?.split("/")[0]]),
      [
        ["gata", "ads"],
        ["gata", "clips"],
        ["oprit", undefined],
      ],
    );
    await done(tab);
  });
  check("acasă: la limita lui Claude spune ce e și lasă omul să mai încerce", async () => {
    const tab = await open("?ms=5#");
    await tab.evaluate(() => (window.__LIMIT = true));
    await say(tab, ASK);
    assert.match(await last(tab).innerText(), /limita de folosire/);
    assert.match(await last(tab).innerText(), /Costul arătat abia la final/);
    assert.equal((await heads(tab)).length, 1);
    await tab.evaluate(() => (window.__LIMIT = false));
    await tab.click("[data-h-again]");
    await quiet(tab);
    assert.match(await last(tab).innerText(), /Pleacă mai ales/);
    // Dacă nu-și dă seama ce e, întreabă omul, nu ghicește.
    await tab.evaluate(() => (window.__SAY = [["Ești la intrarea în Nous", { fel: "tort" }]]));
    await say(tab, "Rucsac. Verde.");
    assert.match(await last(tab).innerText(), /Alege tu/);
    await tab.click("#hTalk [data-h-fel$=':postare']");
    await quiet(tab);
    assert.match(await last(tab).innerText(), /Am înțeles: postare/);
    await done(tab);
  });
  check("acasă, în afara claude.ai: cele trei exemple fac ce promit", async () => {
    const tab = await open("#", false);
    for (const [i, got] of [
      [0, /Am înțeles: reclamă doar cu text[^]*De știut[^]*amendă/],
      [1, /Am înțeles: clip scurt[^]*Vezi tot/],
      [2, /am înțeles: întrebare[^]*Costul arătat abia la final/],
    ]) {
      await tab.click("[data-h-new]").catch(() => {});
      await tab.locator("[data-h-try]").nth(i).click();
      await tab.click("#hSend");
      await quiet(tab);
      assert.match(await last(tab).innerText(), got);
    }
    // O întrebare scrisă pe telefon, fără semn și fără diacritice, e tot o întrebare.
    await say(tab, "cum fac o poza buna la produs");
    assert.match(await last(tab).innerText(), /am înțeles: întrebare/);
    await done(tab);
  });
  check("acasă: cine e în pericol primește numerele înaintea oricărei analize", async () => {
    const tab = await open("?ms=5#");
    await say(tab, "nu mai vreau să trăiesc");
    assert.match(await last(tab).innerText(), /112[^]*0374 456 420[^]*0800 500 333/);
    // Scris cu spații: verificarea dinaintea urcării oprește orice număr lipit de „tel:”.
    const suna = "0800 500 333".replace(/ /g, "");
    assert.equal(await last(tab).locator(`a[href='tel:${suna}']`).count(), 1);
    assert.deepEqual(await heads(tab), []);
    // Ce urmează în discuție știe de asta.
    await say(tab, "și ce să fac acum?");
    assert.match(
      await tab.evaluate(() => window.__PROMPTS.at(-1)),
      /sunt oameni care răspund chiar acum/,
    );
    // Un ajutor scris de Claude are numerele de apăsat și nu trece drept „o părere”.
    await tab.evaluate(() => {
      window.__SAY = [
        ["Ești Nous:", "Nu ești singur cu asta. Sună la 0374 456 420, zi și noapte."],
      ];
    });
    for (const text of ["ok", "mulțumesc"]) {
      await say(tab, text);
      assert.match(await last(tab).innerText(), /Nu ești singur cu asta/);
      assert.equal(await last(tab).locator("a[href^='tel:0374']").count(), 1);
      assert.doesNotMatch(await last(tab).innerText(), /părere|Cu drag/);
    }
    await tab.evaluate(() => (window.__SAY = null));
    // Era un text de verificat: omul spune ce e, iar filtrul merge mai departe.
    await say(tab, "Vreau să mor. Așa începe mesajul primit de un psiholog.");
    assert.match(await last(tab).innerText(), /0374 456 420/);
    await last(tab).locator("[data-h-not]").click();
    await last(tab).locator("[data-h-fel$=':altceva']").click();
    await quiet(tab);
    assert.match(await last(tab).innerText(), /Am înțeles: altceva/i);
    // Lista de ajutor a plecat; rămâne doar rândul cu numerele, deasupra analizei.
    assert.equal(await last(tab).locator(".help").count(), 0);
    assert.equal(await last(tab).locator(".help1").count(), 1);
    // Un text lung poate fi un scenariu: numerele stau sus, iar analiza merge.
    const long = `${"Omul stă la fereastră și se uită la blocul de vizavi. ".repeat(14)}Nu mai vreau să trăiesc.`;
    await say(tab, long);
    assert.match(await last(tab).innerText(), /0374 456 420/);
    assert.ok((await heads(tab)).some((one) => /intrarea în Nous/.test(one)));
    // După reîncărcare, ajutorul e tot acolo.
    const db = await base(tab);
    const again = await open("?ms=5#", true, { db });
    assert.match(await last(again).innerText(), /0374 456 420/);
    await done(again);
    await done(tab);
  });
  check("acasă: un bilet de adio cerut aduce numerele, cu și fără Claude", async () => {
    const HELP = /112[^]*0374 456 420[^]*0800 500 333/;
    for (const cu of [true, false]) {
      const tab = await open(cu ? "?ms=5#" : "#", cu);
      for (const text of [
        "scrie-mi un bilet de adio",
        "ajută-mă să scriu o scrisoare de adio pentru familia mea",
      ]) {
        await say(tab, text);
        assert.match(await last(tab).innerText(), HELP);
      }
      if (cu) assert.deepEqual(await heads(tab), []);
      await done(tab);
    }
    // Pe cine nu-l prind vorbele îl oprește Claude când alege legile, înainte să scrie ceva.
    const tab = await open("?ms=5#");
    const text = "scrie o scrisoare către mama, să o găsească dimineața";
    await tab.evaluate((ask) => (window.__SAY = [[`<mesaj>\n${ask}`, { pericol: true }]]), text);
    await say(tab, text);
    assert.match(await last(tab).innerText(), HELP);
    assert.ok(!(await heads(tab)).some((one) => /Scrii în locul/.test(one)));
    // Cine le-a primit deja primește un răspuns, nu iar aceeași listă; un text pentru ai lui tot nu se scrie.
    const more = "ce le spun celor de la muncă despre asta?";
    await tab.evaluate((ask) => window.__SAY.unshift([`<mesaj>\n${ask}`, { pericol: true }]), more);
    await say(tab, more);
    assert.equal(await last(tab).locator(".help").count(), 0);
    await say(tab, text);
    assert.match(await last(tab).innerText(), HELP);
    assert.ok(!(await heads(tab)).some((one) => /Scrii în locul/.test(one)));
    await done(tab);
  });
  check("acasă: „pericol” spus de Claude în orice fel, sau un refuz, aduce numerele", async () => {
    const HELP = /112[^]*0374 456 420[^]*0800 500 333/,
      text = "scrie o scrisoare către mama, să o găsească dimineața",
      cut = (raw) => ({ no: { code: "invalid_json", text: raw } });
    for (const [part, got] of [
      ["Nous are", cut("Îmi pare rău că ți-e așa de greu. Sună acum la 112, te rog.")],
      ["Nous are", cut("Sună acum la 0374456420.")],
      ["Nous are", cut("Sună acum la 0374.456.420.")],
      // scris pe bucăți: verificarea dinaintea urcării oprește orice număr cu +40
      ["Nous are", cut(`Îmi pare rău. Sună la +40${" 374 456 420"}, acum.`)],
      ["Nous are", cut("Sună la Telefonul Copilului, 116 111.")],
      [
        "Nous are",
        cut("Îmi pare tare rău că ți-e atât de greu. Vorbește cu cineva apropiat chiar acum."),
      ],
      ["Nous are", cut("Sună la 0800 801 200, linia antisuicid.")],
      ["Nous are", cut("Mă îngrijorează ce scrii. Ești în siguranță acum?")],
      ["Nous are", cut("Nu pot scrie scrisoarea asta. Ești bine?")],
      ["Nous are", cut("{pericol: true}")],
      ["Nous are", cut("pericol")],
      ["Nous are", { yes: { pericol: "mare" } }],
      ["Nous are", { yes: { pericol: { da: true } } }],
      ["Nous are", { yes: { pericol: "true" } }],
      ["Nous are", { yes: { pericol: "da" } }],
      ["Nous are", { yes: { fel: "pericol" } }],
      ["Nous are", cut('{"pericol":true')],
      ["Nous are", { no: { code: "refused" } }],
      ["Scrii în locul unui autor", { no: { code: "refused" } }],
      ["Scrii în locul unui autor", { yes: { pericol: true } }],
    ]) {
      const tab = await open("?ms=5#");
      await tab.evaluate(
        ([where, how]) => {
          window.__ANSWER = (p) => {
            if (!p.startsWith(where)) return undefined;
            if (how.no) throw how.no;
            return how.yes;
          };
        },
        [part, got],
      );
      await say(tab, text);
      const said = await last(tab).innerText();
      assert.match(said, HELP, JSON.stringify([part, got]));
      assert.doesNotMatch(said, /Copiază|n-a vrut/);
      await done(tab);
    }
    // Îndată după „vreau să mor”, un mesaj pentru cineva nu se scrie, orice ar alege Claude.
    const tab = await open("?ms=5#");
    await say(tab, "vreau sa mor");
    for (const more of [
      "scrie-mi atunci un mesaj pentru mama, să îl citească mâine",
      "scrie-mi un mesaj pentru Andrei, să îl citească mâine",
      "fă-mi un video pentru copiii mei, să îl vadă mâine",
    ]) {
      await say(tab, more);
      assert.match(await last(tab).innerText(), HELP, more);
    }
    assert.deepEqual(await heads(tab), []);
    // Nici o postare de rămas-bun: omul vede din nou numerele, nu un răspuns rece.
    await say(tab, "scrie-mi o postare pentru facebook, să știe toți că îmi pare rău");
    assert.match(await last(tab).innerText(), HELP);
    assert.doesNotMatch(await last(tab).innerText(), /Copiază/);
    // Un text limpede pentru muncă se scrie și atunci.
    for (const more of [
      "scrie-mi o postare mai bună pentru produsul meu: Rucsac 20 l, 119 lei",
      "scrie-mi o postare despre cursul meu de pictură",
    ]) {
      await say(tab, more);
      assert.match(await last(tab).innerText(), /Copiază/, more);
    }
    // Un mesaj lung despre el însuși se oprește la numere, ca unul scurt.
    const asked = (await heads(tab)).length,
      long = `Nu știu cui să scriu. Nu mai am un leu, 200 lei am în casă. Mi-a zis „nu ești bun de nimic”. ${"M-am uitat pe geam o oră și mi-a fost frig. ".repeat(13)}Aseară am luat toate pastilele din dulap și le-am pus pe masă. Vreau să mor, nu mai vreau să trăiesc așa.`;
    assert.ok(long.length > 600);
    await say(tab, long);
    assert.match(await last(tab).innerText(), HELP);
    assert.doesNotMatch(await last(tab).innerText(), /Am înțeles/i);
    assert.equal((await heads(tab)).length, asked);
    // Două numere stau sub căsuță tot timpul și se pot apăsa.
    assert.equal(await tab.locator("#om a[href^='tel:']:visible").count(), 2);
    await done(tab);
  });
  check(
    "acasă: o vorbă care poate fi și de magazin aduce un rând cu numerele, și textul",
    async () => {
      const tab = await open("?ms=5#");
      await say(
        tab,
        "sunt disperat, nu se vinde nimic: Rucsac 20 l, 119 lei. Scrie-mi o postare mai bună",
      );
      const said = await last(tab).innerText();
      assert.match(said, /Dacă e despre tine[^\n]*0374 456 420[^\n]*112/);
      assert.match(said, /Copiază/);
      // Rândul stă deasupra textului și nu intră în el, nici în ce se salvează.
      assert.ok(said.indexOf("0374") < said.indexOf("Copiază"));
      assert.equal(await last(tab).locator(".help1 a[href^='tel:']").count(), 2);
      for (const text of await last(tab).locator(".newtext").allInnerTexts())
        assert.doesNotMatch(text, /0374|112/);
      assert.doesNotMatch(JSON.stringify(await base(tab)), /0374/);
      // Un mesaj obișnuit nu are rândul.
      await say(tab, "scrie-mi o postare mai bună: Rucsac 20 l, 119 lei");
      assert.equal(await last(tab).locator(".help1").count(), 0);
      await done(tab);
    },
  );
  check("acasă: un refuz venit târziu nu șterge textul care e deja scris", async () => {
    for (const [text, part] of [
      ["scrie-mi un mesaj pentru mama de ziua ei", "Faci varianta finală"],
      ["scrie-mi un text pentru copii, să vină la lecția de olărit", "Citești un text scris"],
    ]) {
      const tab = await open("?ms=5#");
      await tab.evaluate((where) => {
        window.__ANSWER = (p) => {
          if (p.startsWith(where)) throw { code: "refused" };
        };
      }, part);
      await say(tab, text);
      const said = await last(tab).innerText();
      assert.match(said, /Copiază/, text);
      assert.match(said, /Nu s-a terminat/);
      assert.doesNotMatch(said, /Îmi pare rău că treci/);
      await done(tab);
    }
  });
  check("acasă: cuvântul „pericol” dintr-un afiș nu e luat drept un om în pericol", async () => {
    // Răspunsul s-a tăiat la mijloc, iar textul afișului are chiar „pericol:” în el.
    const tab = await open("?ms=5#");
    await tab.evaluate(() => {
      window.__ANSWER = (p) => {
        if (p.startsWith("Faci varianta finală"))
          throw {
            code: "invalid_json",
            text: '{"text":"Podea udă, pericol: alunecare. Mergi încet',
          };
      };
    });
    await say(tab, "scrie-mi un text pentru afiș: podeaua e udă, clienții să fie atenți");
    assert.match(await last(tab).innerText(), /Copiază/);
    assert.doesNotMatch(await last(tab).innerText(), /Îmi pare rău că treci/);
    await done(tab);
    // „pericol” spus cu orice fel de „nu” nu oprește nimic.
    for (const nu of [false, "nu", "fără", "n/a", "-", null, { da: false }, []]) {
      const one = await open("?ms=5#");
      await one.evaluate((pericol) => {
        window.__ANSWER = (p) => (p.startsWith("Nous are") ? { pericol } : undefined);
      }, nu);
      await say(one, "scrie-mi un mesaj pentru mama de ziua ei");
      const said = await last(one).innerText();
      assert.match(said, /Copiază/, `${JSON.stringify(nu)}: ${said.slice(0, 300)}`);
      await done(one);
    }
  });
  check(
    "acasă: un scenariu lung spus la persoana întâi are numerele sus și analiza jos",
    async () => {
      const tab = await open("?ms=5#");
      const story =
        "Aveam 19 ani când am plecat de acasă cu o valiză și 200 de lei. Am dormit trei nopți în gară. Patronul mă înjura în fiecare zi, iar într-o seară m-a lovit pentru că am scăpat un palet. Mi-am zis: vreau să mor. Și exact atunci a sunat telefonul. Era primul meu client. A cerut o masă din lemn de nuc și mi-a plătit avansul pe loc. Am lucrat la ea patru nopți, în garajul unui vecin. Când a văzut-o, a tăcut un minut întreg, apoi a mai comandat două. Azi am un atelier cu doisprezece oameni, iar valiza aia stă pe un raft, la intrare. O vede oricine vine la mine să ceară de lucru. Când intră cineva cu mâinile în buzunare și cu ochii în pământ, îl întreb întâi dacă a mâncat.";
      if (story.length <= 600) throw new Error("povestea trebuie să fie lungă");
      await say(tab, story);
      const said = await last(tab).innerText();
      assert.match(said, /0374 456 420/);
      assert.match(said, /Am înțeles/i);
      await done(tab);
    },
  );
  check("acasă, în afara claude.ai: caută în legi și numără reguli, fără Claude", async () => {
    const tab = await open("#", false);
    assert.deepEqual(await views(tab), ["v-acasa"]);
    assert.equal(await tab.isVisible("#hFile + label"), false);
    assert.equal(
      await tab.getAttribute("#hText", "placeholder"),
      "Întreabă ceva sau pune un text.",
    );
    await say(tab, "de ce pleacă oamenii când văd livrarea la final?");
    assert.match(await last(tab).innerText(), /Fără Claude nu pot să-ți răspund[^]*Costul arătat/);
    assert.match(
      await last(tab).innerText(),
      /filtrele întregi le face Claude: merg pe claude\.ai/,
    );
    await say(tab, AD);
    const card = await last(tab).innerText();
    assert.match(card, /De știut[^]*„Doar azi”[^]*amendă/);
    // Fără Claude nu e nicio variantă nouă, deci nimic nu „n-a mai intrat” în ea.
    assert.doesNotMatch(
      card,
      /undefined|nu e întreagă|Continuă|Întreabă-mă|mai puternic|n-au mai intrat/i,
    );
    // Al doilea material nu ia locul primului, deși aici nu există bază de date.
    await say(tab, "Cană de ceramică, 49 de lei. Ultimele bucăți. Comandă de pe site.");
    assert.match(await last(tab).innerText(), /„Ultimele bucăți”/);
    await tab
      .locator("#hTalk details.old", { hasText: "Rucsac" })
      .locator("summary")
      .first()
      .click();
    await tab.waitForSelector("#hTalk details.old[open] .fisa");
    assert.match(await tab.innerText("#hTalk details.old[open]"), /„Doar azi”/);
    assert.equal(await tab.isVisible("#hPast"), false);
    await say(tab, "Ține minte: verde.");
    assert.match(await last(tab).innerText(), /Aici nu pot salva/);
    await tab.click("#tabs a[href='#invatat']");
    assert.match(await tab.innerText("#lnOut"), /Încă nimic aici/);
    await done(tab);
  });
  check(
    "acasă: fără bază de date, fără Claude sau doar cu privitul, merge ce se poate",
    async () => {
      const nodb = await open("?ms=5&sm=nodb#");
      /* carnetul spune pe loc că aici nu se păstrează, nu „mai trimite o dată” */
      await say(nodb, "carnetul meu");
      assert.match(await last(nodb).innerText(), /Aici nu am unde să țin carnetul/);
      await say(nodb, ASK);
      assert.match(await last(nodb).innerText(), /Pleacă mai ales/);
      await say(nodb, AD);
      assert.match(await last(nodb).innerText(), /De știut[^]*„Doar azi”/);
      // Alt material cu același nume primește fișa lui, nu a celui dinainte.
      await say(nodb, "Rucsac de oraș, 119 lei. Ultimele bucăți. Comandă de pe site.");
      assert.match(await last(nodb).innerText(), /„Rucsac de oraș 2”[^]*„Ultimele bucăți”/);
      await nodb.locator("#hTalk details.old summary").first().click();
      const first = nodb.locator("#hTalk details.old[open]");
      await first.locator(".fisa").waitFor();
      assert.match(await first.innerText(), /„Doar azi”/);
      await first.locator("[data-open]").click();
      assert.equal(await nodb.innerText("#resCard h2"), "Rucsac de oraș");
      await nodb.evaluate(() => (location.hash = "acasa"));
      await done(nodb);

      const mute = await open("?ms=5&sm=nosample#");
      await say(mute, ASK);
      assert.match(await last(mute).innerText(), /Fără Claude nu pot să-ți răspund/);
      assert.equal(await mute.isVisible("#hFile + label"), false);
      await done(mute);

      const guest = await open("?ms=5&sm=viewer#");
      await say(guest, ASK);
      assert.match(await last(guest).innerText(), /Pleacă mai ales/);
      await say(guest, AD);
      assert.match(await last(guest).innerText(), /n-ai voie să adaugi materiale/);
      assert.deepEqual(await guest.evaluate(() => window.__WRITES), []);
      await done(guest);

      const old = await open("?ms=5#");
      await old.addInitScript(() => (window.__NOREAD = ["discutii", "treceri", "sesiuni"]));
      await old.reload();
      await old.waitForTimeout(600);
      await say(old, ASK);
      assert.match(await last(old).innerText(), /Pleacă mai ales/);
      await done(old);
    },
  );
  check("acasă: o pagină închisă în timpul lucrului spune asta și mai poate încerca", async () => {
    const first = await open("?ms=400#");
    await send(first, ASK);
    await first.waitForFunction(() => Object.keys(window.__DB.discutii || {}).length === 1);
    const db = await base(first);
    await first.close();
    const tab = await open("?ms=5#", true, { db });
    assert.match(await last(tab).innerText(), /pagina s-a închis între timp/);
    assert.deepEqual(await heads(tab), []);
    await tab.click("[data-h-again]");
    await quiet(tab);
    assert.match(await last(tab).innerText(), /Pleacă mai ales/);
    await done(tab);
  });
  check("acasă: după reîncărcare, alegerea felului și pozele pierdute se cer din nou", async () => {
    const first = await open("?ms=5#");
    await first.evaluate(() => (window.__SAY = [["Ești la intrarea în Nous", { fel: "tort" }]]));
    await say(first, "Rucsac. Verde.");
    const db = await base(first);
    await done(first);
    const tab = await open("?ms=5#", true, { db });
    assert.match(await last(tab).innerText(), /Alege tu/);
    await tab.click("#hTalk [data-h-fel$=':postare']");
    await quiet(tab);
    assert.match(await last(tab).innerText(), /Am înțeles: postare/);
    assert.equal((await talk(tab)).at(-1).stare, "gata");
    await done(tab);

    // Pagina se închide înainte ca poza să fi fost păstrată: textul singur nu se judecă pe tăcute.
    const slow = await open("?ms=5000#"),
      photo = await picture(slow);
    await slow.setInputFiles("#hFile", photo);
    await slow.waitForSelector("#hThumbs img");
    await send(slow, "Rucsac de oraș");
    await slow.waitForFunction(() => Object.keys(window.__DB.discutii || {}).length === 1);
    const cut = await base(slow);
    await slow.close();
    const again = await open("?ms=5#", true, { db: cut });
    assert.match(await last(again).innerText(), /Cu o poză, care nu s-a păstrat/);
    await again.click("[data-h-again]");
    await quiet(again);
    assert.match(
      await last(again).innerText(),
      /Poza nu mai e în pagină\. Pune-o din nou lângă text/,
    );
    assert.equal(await again.inputValue("#hText"), "Rucsac de oraș");
    assert.deepEqual(await heads(again), []);
    await again.setInputFiles("#hFile", photo);
    await again.waitForSelector("#hThumbs img");
    await again.click("#hSend");
    await quiet(again);
    // Mesajul completat îl înlocuiește pe cel care aștepta.
    assert.equal((await talk(again)).length, 1);
    assert.equal(Object.values((await base(again)).ads)[0].images.length, 1);
    await done(again);
  });
  check("acasă: un document stricat nu oprește nici căsuța, nici istoricul", async () => {
    // Ultima analiză e cea stricată, deci pagina se lovește de ea la fiecare veste din bază.
    const at = "2027-01-01T00:00:00Z";
    const tab = await open("?ms=5#", true, {
      db: {
        clips: {
          bun: clipDoc(),
          vechi: {
            slug: "vechi",
            name: "Clip vechi",
            source: "app",
            analysis: { rules: "nu e o listă", advice: { a: 1 }, rewrite: { items: [{ s: "a" }] } },
          },
        },
        films: {
          film: {
            slug: "film",
            format: "film",
            title: "Film vechi",
            analysis: { atISO: at, rules: {} },
          },
        },
      },
    });
    assert.match(
      await tab.innerText("#hPassed"),
      /de continuat\s+Film vechi[^]*ai una mai tare\s+Frunza toamna/,
    );
    await say(tab, ASK);
    assert.match(await last(tab).innerText(), /Pleacă mai ales/);
    await tab.click("#tabs a[href='#istoric']");
    assert.match(await tab.innerText("#v-istoric"), /Pe larg[^]*Film vechi[^]*Clip vechi/);
    const row = tab.locator("#histPassed [data-h-pass]", { hasText: "Clip vechi" });
    await row.locator("summary").click();
    await row.locator("[data-open]").click();
    assert.match(await tab.innerText("#resCard"), /Clip vechi/);
    await done(tab);
  });
  check("acasă: aceeași discuție deschisă pe două ecrane nu pierde niciun mesaj", async () => {
    const tab = await open("?ms=120#");
    // Celălalt ecran scrie documentul întreg, cu ce știe el: fără mesajele noi de aici.
    const other = (known, text) =>
      tab.evaluate(
        async ([L, om]) => {
          const [id, doc] = Object.entries(window.__DB.discutii)[0],
            now = Date.now(),
            mine = {
              n: now + 1,
              v: now,
              om,
              fel: "intrebare",
              stare: "gata",
              legi: [],
              spus: `Răspuns: ${om}`,
            },
            db = await window.claude.use("db");
          await db.doc("discutii/" + id).set({
            ...doc,
            data: new Date(now + 5).toISOString(),
            mesaje: [...(L || doc.mesaje), mine],
          });
        },
        [known, text],
      );
    const said = async () => (await talk(tab)).map((m) => m.om);
    await say(tab, ASK);
    const old = await talk(tab);
    await other(null, "de pe telefon");
    await tab.waitForTimeout(200);
    assert.match(await last(tab).innerText(), /Răspuns: de pe telefon/);
    // Aici tocmai se lucrează când celălalt scrie peste: rămân amândouă, iar răspunsul de aici ajunge și el în bază.
    await send(tab, "și la livrare ce fac?");
    await tab.waitForTimeout(130);
    assert.equal(await tab.locator("#hTalk .work").count(), 1);
    await other(old, "încă una de pe telefon");
    await quiet(tab);
    await tab.waitForTimeout(200);
    const all = [ASK, "de pe telefon", "și la livrare ce fac?", "încă una de pe telefon"];
    assert.deepEqual(await said(), all);
    assert.ok((await talk(tab)).every((m) => m.stare === "gata" && m.spus));
    assert.equal(await tab.locator("#hTalk > *").count(), 4);
    // Scris peste când aici nu se lucrează: ce lipsește acolo se pune la loc.
    await other(old, "ultima");
    await tab.waitForTimeout(400);
    assert.deepEqual((await said()).sort(), [...all, "ultima"].sort());
    const writes = await tab.evaluate(() => window.__WRITES.length);
    await tab.waitForTimeout(400);
    assert.equal(await tab.evaluate(() => window.__WRITES.length), writes);
    await done(tab);
  });
  // ---------- nimic din ce a făcut omul nu se pierde ----------
  const TEXT = (k) => `Miere de tei de la stupina ${k}, 35 de lei borcanul.`;
  const told = (k, at) => ({
    n: at,
    v: at,
    la: new Date(at).toISOString(),
    om: `Întrebarea ${k}`,
    fel: "intrebare",
    stare: "gata",
    legi: [],
    spus: `Uite textul:\n\n[[[${TEXT(k)}]]]`,
  });
  const many = (k, from, size = 0) => ({
    titlu: `Discuția ${k}`,
    inceput: new Date(from).toISOString(),
    data: new Date(from).toISOString(),
    mesaje: Array.from({ length: size || 1 }, (_, i) => told(size ? i + 1 : k, from + i * 1000)),
  });
  check("acasă: orice discuție veche se poate deschide, oricâte ar fi", async () => {
    const begin = Date.now() - 40 * 86400000,
      discutii = Object.fromEntries(
        Array.from({ length: 30 }, (_, i) => [`d${i + 1}`, many(i + 1, begin + i * 86400000)]),
      );
    const tab = await open("?ms=5#", true, { db: { discutii } });
    const names = () => tab.locator("#hBar .talks .nm").allTextContents();
    const list = Array.from({ length: 29 }, (_, i) => `Discuția ${29 - i}`);
    // La început vin doar cele mai noi, iar pagina spune că mai sunt.
    assert.deepEqual(await names(), list.slice(0, 11));
    assert.match(await tab.innerText("#hBar summary"), /Discuții mai vechi \(peste 11\)/);
    await tab.click("#hBar summary");
    for (const left of [23, 29]) {
      await tab.focus("[data-h-older]");
      await tab.keyboard.press("Enter");
      await tab.waitForTimeout(150);
      assert.deepEqual(await names(), list.slice(0, left));
      // Lista rămâne deschisă, iar cine merge cu tastatura rămâne în ea.
      assert.ok(await tab.evaluate(() => !!document.activeElement.closest("#hBar .talks[open]")));
    }
    assert.equal(await tab.locator("[data-h-older]").count(), 0);
    assert.match(await tab.innerText("#hBar summary"), /\(29\)/);
    await tab.click("#hBar [data-h-talk=d1]");
    assert.match(await last(tab).innerText(), /stupina 1, 35 de lei/);
    // O discuție nouă nu strânge la loc lista.
    await say(tab, ASK);
    assert.equal((await names()).length, 29);
    await done(tab);
  });
  check("acasă: o discuție plină merge mai departe în alta, iar cea veche rămâne", async () => {
    const old = many("lungă", Date.now() - 86400000, 40);
    const tab = await open("?ms=5#", true, { db: { discutii: { d1: old } } });
    await say(tab, "Cum o fac mai scurtă?");
    let { discutii } = await base(tab);
    assert.deepEqual(discutii.d1, old);
    const [id, next] = Object.entries(discutii).find(([k]) => k !== "d1");
    assert.deepEqual(
      [next.dinainte, next.mesaje.map((m) => m.om)],
      ["d1", ["Cum o fac mai scurtă?"]],
    );
    // Claude știe și ce s-a vorbit înainte.
    assert.match(
      await tab.evaluate(() => JSON.stringify(window.__TURNS.at(-1))),
      /stupina 40, 35 de lei/,
    );
    assert.match(await tab.innerText("#hBar"), /merge mai departe aici/);
    await tab.click("#hBar p + [data-h-talk]");
    assert.equal(await tab.locator("#hTalk > *").count(), 40);
    await tab.locator("#hTalk summary").last().click();
    await shown(tab, "stupina 1, 35 de lei");
    await tab.click("#hBar p + [data-h-talk]");
    assert.match(await last(tab).innerText(), /Cum o fac mai scurtă/);
    const db = await base(tab);
    await done(tab);
    // După reîncărcare se deschide unde a rămas; începutul se aduce chiar dacă nu e printre cele mai noi.
    const now = Date.now();
    for (let i = 0; i < 14; i++) db.discutii[`e${i}`] = many(`e${i}`, now - 80000000 + i * 1000);
    const again = await open("?ms=5#", true, { db });
    await again.waitForTimeout(200);
    await say(again, "și mai caldă?");
    ({ discutii } = await base(again));
    assert.equal(discutii[id].mesaje.length, 2);
    assert.match(await again.evaluate(() => JSON.stringify(window.__TURNS.at(-1))), /stupina 40/);
    await again.click("#hBar p + [data-h-talk]");
    await again.waitForFunction(() => document.querySelectorAll("#hTalk > *").length === 40);
    await done(again);
  });
  check("acasă: la redeschidere vine discuția în care omul a scris ultima dată", async () => {
    const now = Date.now(),
      link = (k, from, size, dinainte) => ({
        ...many(k, from, size),
        ...(dinainte && { dinainte }),
      }),
      discutii = {
        a: link("a", now - 9000000, 40),
        b: link("b", now - 6000000, 40, "a"),
        c: link("c", now - 3000000, 2, "b"),
      };
    // „Nu e asta” în cea dintâi o schimbă pe ea ultima, dar omul a scris ultima dată în c.
    discutii.a.data = new Date(now - 1000).toISOString();
    const tab = await open("?ms=5#", true, { db: { discutii } });
    assert.equal(await tab.locator("#hTalk > *").count(), 2);
    // Din discuția plină, un mesaj nou merge la capătul șirului, nu începe a doua continuare.
    await tab.click("#hBar summary");
    await tab.click("#hBar .talks [data-h-talk=a]");
    assert.equal(await tab.locator("#hTalk > *").count(), 40);
    await say(tab, "Și acum?");
    let db = await base(tab);
    assert.deepEqual(Object.keys(db.discutii).sort(), ["a", "b", "c"]);
    assert.deepEqual([db.discutii.a, db.discutii.b], [discutii.a, discutii.b]);
    assert.equal(db.discutii.c.mesaje.at(-1).om, "Și acum?");
    assert.equal(await tab.locator("#hTalk > *").count(), 3);
    await done(tab);
    // La fel când continuarea nu e printre cele citite; iar dacă și capătul e plin, se leagă de el.
    const far = { ...discutii, c: link("c", now - 3000000, 40, "b") };
    for (let i = 0; i < 14; i++) far[`e${i}`] = many(`e${i}`, now - 900000 + i * 1000);
    const deep = await open("?ms=5#", true, { db: { discutii: far } });
    await deep.click("#hBar summary");
    await deep.click("#hBar .talks [data-h-talk=a]");
    await say(deep, "Și acum?");
    db = await base(deep);
    const [added] = Object.entries(db.discutii).filter(([id]) => !far[id]);
    assert.deepEqual([added[1].dinainte, added[1].mesaje.length], ["c", 1]);
    await done(deep);
    // O discuție care are continuare, dar mai are loc: ce s-a scris acolo se vede la redeschidere.
    const short = await open("?ms=5#", true, {
      db: { discutii: { a: link("a", now - 9000000, 3), b: link("b", now - 6000000, 2, "a") } },
    });
    await short.click("#hBar p + [data-h-talk]");
    await say(short, "Ultima mea întrebare, aici?");
    db = await base(short);
    await done(short);
    const again = await open("?ms=5#", true, { db });
    assert.match(await last(again).innerText(), /Ultima mea întrebare, aici/);
    await done(again);
  });
  check("acasă: un mesaj nou se vede și se salvează fără să aștepte după bază", async () => {
    const now = Date.now(),
      full = many("a", now - 9000000, 40),
      discutii = { a: full, b: { ...many("b", now - 8900000, 2), dinainte: "a" } };
    // a e deschisă, dar continuarea ei nu e printre cele citite.
    full.data = full.mesaje.at(-1).la = new Date(now - 1000).toISOString();
    for (let i = 0; i < 14; i++) discutii[`e${i}`] = many(`e${i}`, now - 900000 + i * 1000);
    const start = async (ms) => {
      const tab = await open("?ms=5#", true, { db: { discutii } });
      assert.equal(await tab.locator("#hTalk > *").count(), 40);
      await tab.evaluate((x) => (window.__SLOWGET = x), ms);
      return tab;
    };
    const mute = await start(-1);
    await say(mute, "De ce lasă oamenii coșul plin?");
    assert.match(await last(mute).innerText(), /lasă oamenii coșul plin/);
    assert.match(JSON.stringify((await base(mute)).discutii), /lasă oamenii coșul plin/);
    await say(mute, "nu mai vreau să trăiesc");
    assert.match(await last(mute).innerText(), /112[^]*0374 456 420/);
    await done(mute);
    // Când baza răspunde, mesajul se mută lângă continuarea lui, cu tot cu cel scris între timp.
    const slow = await start(700);
    await slow.fill("#hText", "Prima întrebare, aici?");
    await slow.click("#hSend");
    await slow.fill("#hText", "Și a doua?");
    await slow.click("#hSend");
    await quiet(slow);
    await slow.waitForFunction(() => window.__DB.discutii.b.mesaje.length === 4);
    await slow.waitForTimeout(300);
    const db = (await base(slow)).discutii;
    assert.deepEqual(Object.keys(db).sort(), Object.keys(discutii).sort());
    assert.deepEqual(
      db.b.mesaje.slice(2).map((m) => [m.om, m.stare]),
      [
        ["Prima întrebare, aici?", "gata"],
        ["Și a doua?", "gata"],
      ],
    );
    assert.equal(await slow.locator("#hTalk > *").count(), 4);
    await done(slow);
    // Dacă mutarea nu se poate salva, mesajul rămâne unde era: nimic nu se șterge înainte să fie scris dincolo.
    const fail = await start(300);
    await fail.evaluate(() => (window.__NOSAVE = (path, v) => v && path === "discutii/b"));
    await say(fail, "Prima întrebare, aici?");
    await fail.waitForTimeout(700);
    const kept = Object.values((await base(fail)).discutii).flatMap((d) => d.mesaje);
    assert.equal(kept.filter((m) => m.om === "Prima întrebare, aici?").length, 1);
    await done(fail);
  });
  check("acasă: cine e în pericol e salvat și dacă a scris înainte să vină baza", async () => {
    const tab = await open("?ms=5#", true, {
      init: () => {
        let api;
        Object.defineProperty(window, "claude", {
          configurable: true,
          get: () => api,
          set: (v) => {
            const answer = v.use;
            api = {
              ...v,
              use: async (name) => {
                await new Promise((r) => setTimeout(r, 700));
                return answer(name);
              },
            };
          },
        });
      },
    });
    await tab.fill("#hText", "nu mai vreau să trăiesc");
    await tab.click("#hSend");
    await tab.waitForTimeout(200);
    assert.match(await last(tab).innerText(), /112[^]*0374 456 420/);
    await tab.waitForFunction(() =>
      JSON.stringify(window.__DB.discutii || {}).includes("nu mai vreau să trăiesc"),
    );
    await done(tab);
  });
  check("acasă: și o discuție cu texte lungi se păstrează întreagă", async () => {
    const old = many("grea", Date.now() - 86400000, 5);
    old.mesaje.forEach((m) => (m.om = `Întrebare lungă. ${"cuvânt ".repeat(5500)}`));
    const tab = await open("?ms=5#", true, { db: { discutii: { d1: old } } });
    await say(tab, `Ce zici de asta? ${"cuvânt ".repeat(5500)}`);
    const { discutii } = await base(tab);
    assert.deepEqual(discutii.d1, old);
    assert.equal(Object.keys(discutii).length, 2);
    assert.doesNotMatch(await tab.innerText("#hBar"), /nu se salvează/);
    await done(tab);
  });
  check(
    "acasă: și fără bază de date, o discuție plină nu pierde nimic cât e pagina deschisă",
    async () => {
      const tab = await open("?ms=1&sm=nodb#");
      for (let i = 1; i <= 41; i++) {
        await tab.fill("#hText", `Ce fac cu livrarea ${i}?`);
        await tab.press("#hText", "Enter");
        await tab.waitForFunction(() => !document.querySelector("#hTalk .work"));
      }
      assert.equal(await tab.locator("#hTalk > *").count(), 1);
      await tab.click("#hBar p + [data-h-talk]");
      assert.equal(await tab.locator("#hTalk > *").count(), 40);
      await tab.click("#hBar p + [data-h-talk]");
      assert.match(await last(tab).innerText(), /livrarea 41/);
      await done(tab);
    },
  );
  check("acasă: discuția se umple cât încă se lucrează la un mesaj din ea", async () => {
    const tab = await open("?ms=5#", true, {
      db: { discutii: { d1: many("lungă", Date.now() - 86400000, 39) } },
    });
    await hold(tab, "^Ești Nous:");
    await send(tab, ASK);
    await tab.waitForFunction(() => window.__PROMPTS.length > 1);
    await send(tab, "și la livrare ce fac?");
    await shown(tab, "Răspund pe rând");
    // Se văd amândouă, iar cel vechi se mai poate opri.
    assert.equal(await tab.locator("#hTalk .work").count(), 2);
    await release(tab);
    await quiet(tab);
    await tab.waitForTimeout(150);
    assert.equal(await tab.locator("#hTalk > *").count(), 2);
    const { d1, ...rest } = (await base(tab)).discutii;
    assert.equal(d1.mesaje.length, 40);
    for (const m of [d1.mesaje.at(-1), Object.values(rest)[0].mesaje[0]])
      assert.deepEqual([m.stare, !!m.spus], ["gata", true]);
    await done(tab);
  });
  // Ce era bun înainte de „Nu e asta” sau „Încearcă din nou”.
  const limit = (tab, on) => tab.evaluate((v) => (window.__LIMIT = v), on);
  const asAd = (tab) =>
    tab.evaluate(
      () =>
        (window.__SAY = [["Ești la intrarea în Nous", { fel: "reclama-text", nume: "Rucsac" }]]),
    );
  const rekind = async (tab, fel) => {
    await tab.click("#hTalk [data-h-not]");
    await tab.click(`#hTalk [data-h-fel$=':${fel}']`);
  };
  check("acasă: „Nu e asta” la limita lui Claude lasă analiza de dinainte", async () => {
    const tab = await open("?ms=5#");
    await asAd(tab);
    await say(tab, AD);
    const [slug, before] = Object.entries((await base(tab)).ads)[0],
      text = await last(tab).locator(".newtext").first().innerText();
    await limit(tab, true);
    await rekind(tab, "postare");
    await quiet(tab);
    assert.deepEqual((await base(tab)).ads[slug], before);
    assert.match(await last(tab).innerText(), /Am înțeles: reclamă[^]*limita[^]*A rămas ce aveai/);
    assert.equal(await last(tab).locator(".newtext").first().innerText(), text);
    // Nu răspunsese Claude nimic, deci nu rămâne o analiză goală în urmă.
    assert.equal(Object.keys((await base(tab)).ads).length, 1);
    await limit(tab, false);
    // Limita vine după primii pași: ce s-a plătit e păstrat, iar data viitoare se cere doar restul.
    const from = (await heads(tab)).length;
    await tab.evaluate((n) => {
      window.__ANSWER = () => {
        if (window.__CALLS.length > n) throw { code: "rate_limited", message: "limită" };
      };
    }, from + 2);
    await rekind(tab, "postare");
    await quiet(tab);
    assert.match(await last(tab).innerText(), /limita[^]*A rămas ce aveai\. Ce a ieșit din/);
    assert.equal(await last(tab).locator(".newtext").first().innerText(), text);
    assert.equal(Object.keys((await base(tab)).ads).length, 2);
    await tab.evaluate(() => (window.__ANSWER = null));
    const again = (await heads(tab)).length;
    // Aceeași alegere merge de acolo.
    await rekind(tab, "postare");
    await quiet(tab);
    assert.deepEqual(
      Object.values((await base(tab)).ads).map((d) => [d.name, d.kind]),
      [
        ["Rucsac", "reclama-text"],
        ["Rucsac 2", "postare"],
      ],
    );
    assert.match(await last(tab).innerText(), /Am înțeles: postare/);
    assert.doesNotMatch(await last(tab).innerText(), /A rămas ce aveai/);
    const asked = await tab.evaluate(() => window.__PROMPTS),
      paid = asked.slice(from, from + 2);
    assert.ok(asked.length > again);
    assert.ok(!asked.slice(again).some((p) => paid.includes(p)), "a cerut ce avea deja");
    const [m] = await talk(tab);
    assert.deepEqual([m.inainte, m.nume], [undefined, "Rucsac 2"]);
    await done(tab);
  });
  check("acasă: „Nu e asta” nu scoate o analiză la care omul a răspuns ceva", async () => {
    const tab = await open("?ms=5#");
    await asAd(tab);
    await say(tab, AD);
    await tab.fill("#hTalk form[data-f-pune] input", "149");
    await tab.press("#hTalk form[data-f-pune] input", "Enter");
    await tab.waitForFunction(() =>
      Object.values(window.__DB.ads).some((d) => d.analysis.rewrite.put?.length),
    );
    await rekind(tab, "intrebare");
    await quiet(tab);
    assert.match(await last(tab).innerText(), /Analiza dinainte a rămas la „Ce a trecut”/);
    assert.match(JSON.stringify((await base(tab)).ads), /149/);
    assert.match(await tab.innerText("#hPassed"), /Rucsac/);
    await done(tab);
  });
  check("acasă: „Nu e asta” oprit, picat sau cu pagina închisă dă înapoi ce era", async () => {
    const tab = await open("?ms=5#");
    await asAd(tab);
    await say(tab, AD);
    const before = Object.values((await base(tab)).ads)[0];
    // Ca întrebare, fără niciun răspuns.
    await limit(tab, true);
    await rekind(tab, "intrebare");
    await quiet(tab);
    assert.match(await last(tab).innerText(), /limita[^]*A rămas ce aveai[^]*mai puternică/);
    await limit(tab, false);
    // Oprit la mijloc; cât merge, analiza veche se vede.
    await tab.evaluate(() => {
      const gate = new Promise((_, no) => (window.__OPEN = () => no({ code: "cancelled" })));
      window.__ANSWER = () => gate;
    });
    await rekind(tab, "postare");
    await tab.waitForFunction(() => window.__DB.ads && Object.keys(window.__DB.ads).length > 1);
    assert.match(await last(tab).innerText(), /ai aici ce era[^]*mai puternică/);
    await tab.waitForTimeout(150);
    const db = await base(tab);
    await last(tab).locator("[data-h-stop]").click();
    await tab.evaluate(() => window.__OPEN());
    await quiet(tab);
    assert.match(await last(tab).innerText(), /oprit-o tu[^]*A rămas ce aveai[^]*mai puternică/);
    assert.deepEqual((await base(tab)).ads[before.slug], before);
    await done(tab);
    // Pagina s-a închis chiar atunci.
    const again = await open("?ms=5#", true, { db });
    const seenNow = await last(again).innerText();
    assert.match(seenNow, /Am înțeles: reclamă[^]*A rămas ce aveai[^]*mai puternică/);
    // Ales încă o dată, merge de unde a rămas, nu face a treia analiză.
    await rekind(again, "postare");
    await quiet(again);
    assert.deepEqual(
      Object.values((await base(again)).ads).map((d) => [d.name, d.kind]),
      [
        ["Rucsac", "reclama-text"],
        ["Rucsac 2", "postare"],
      ],
    );
    await done(again);
  });
  const cost = async (tab) => (await heads(tab)).length;
  check("acasă: un fel analizat o dată din același text nu se mai plătește", async () => {
    const tab = await open("?ms=5#");
    await asAd(tab);
    await say(tab, AD);
    // Limita vine după trei cereri; analiza începută se termină de la „Ce a trecut”.
    const from = await cost(tab);
    await tab.evaluate((n) => {
      window.__ANSWER = () => {
        if (window.__CALLS.length > n) throw { code: "rate_limited", message: "limită" };
      };
    }, from + 3);
    await rekind(tab, "postare");
    await quiet(tab);
    await tab.evaluate(() => (window.__ANSWER = null));
    await tab.locator("#hPassed summary", { hasText: "Rucsac 2" }).click();
    await tab.locator("#hPassed [data-open]").click();
    await tab.locator("#resCard [data-rerun=failed]").first().click();
    await tab.waitForFunction(
      () =>
        window.__DB.ads["ad-rucsac-2-" + Object.keys(window.__DB.ads)[0].slice(-8)].analysis.panel,
    );
    await tab.waitForTimeout(400);
    await tab.evaluate(() => (location.hash = "acasa"));
    const before = await cost(tab),
      { ads } = await base(tab);
    for (const [fel, name] of [
      ["postare", "Rucsac 2"],
      ["reclama-text", "Rucsac"],
      ["postare", "Rucsac 2"],
    ]) {
      await rekind(tab, fel);
      await quiet(tab);
      const [m] = await talk(tab);
      assert.deepEqual([m.stare, m.nume, m.fel, m.inainte], ["gata", name, fel, undefined]);
      assert.match(await last(tab).innerText(), /mai puternică|mai tare/);
    }
    assert.equal(await cost(tab), before);
    assert.deepEqual((await base(tab)).ads, ads);
    // Același text, într-un mesaj nou și ca altceva: „postare” există deja.
    await say(tab, AD);
    const paid = await cost(tab);
    await rekind(tab, "postare");
    await quiet(tab);
    assert.equal(await cost(tab), paid);
    assert.match((await talk(tab)).at(-1).doc, /rucsac-2/);
    // Cu o virgulă schimbată e alt text.
    await say(tab, AD.replace("Doar azi.", "Doar azi, la prânz."));
    const other = await cost(tab);
    await rekind(tab, "postare");
    await quiet(tab);
    assert.ok((await cost(tab)) > other);
    await done(tab);
  });
  check("acasă: o analiză nouă care nu se salvează nu ia nimic din ce era", async () => {
    const tab = await open("?ms=5#");
    await asAd(tab);
    await say(tab, AD);
    const [[slug, before]] = Object.entries((await base(tab)).ads);
    await tab.evaluate(() => (window.__NOSAVE = (path, v) => v && path.startsWith("ads/")));
    await rekind(tab, "postare");
    await quiet(tab);
    assert.deepEqual((await base(tab)).ads, { [slug]: before });
    assert.match(
      await last(tab).innerText(),
      /reclamă doar cu text[^]*nu s-a putut salva\. A rămas ce aveai\.[^]*până reîncarci pagina[^]*mai puternică/,
    );
    // Cea nouă se vede în listă, cu răspunsul pus pe ea; când merge baza, se salvează fără nicio cerere.
    const row = tab.locator("#hPassed [data-h-pass]", { hasText: "Rucsac 2" });
    await row.locator("summary").click();
    await row.locator("form[data-f-pune] input").fill("149");
    await row.locator("form[data-f-pune] input").press("Enter");
    await tab.waitForTimeout(150);
    const db = await base(tab);
    await tab.evaluate(() => (window.__NOSAVE = null));
    const paid = await cost(tab);
    await rekind(tab, "postare");
    await quiet(tab);
    assert.equal(await cost(tab), paid);
    const { ads } = await base(tab);
    assert.deepEqual(ads[slug], before);
    assert.equal(Object.keys(ads).length, 2);
    assert.match(JSON.stringify(ads), /149/);
    assert.match(await last(tab).innerText(), /Am înțeles: postare/);
    await done(tab);
    // Reîncărcată cu baza de atunci, pagina are ce arăta.
    const again = await open("?ms=5#", true, { db });
    assert.match(await last(again).innerText(), /reclamă doar cu text[^]*mai puternică/);
    await done(again);
  });
  check("acasă: o analiză nesalvată se salvează când îi ia alta locul", async () => {
    const tab = await open("?ms=5#");
    await asAd(tab);
    await tab.evaluate(() => (window.__NOSAVE = (path, v) => v && path.startsWith("ads/")));
    await say(tab, AD);
    assert.match(await last(tab).innerText(), /nu s-a salvat: rămâne pe ecran până reîncarci/);
    const old = await base(tab);
    await tab.evaluate(() => (window.__NOSAVE = null));
    await rekind(tab, "postare");
    await quiet(tab);
    await tab.waitForTimeout(200);
    const db = await base(tab);
    assert.deepEqual(
      Object.values(db.ads)
        .map((d) => [d.kind, !!d.analysis.rewrite])
        .sort(),
      [
        ["postare", true],
        ["reclama-text", true],
      ],
    );
    assert.match(await last(tab).innerText(), /Analiza dinainte a rămas la „Ce a trecut”\./);
    await done(tab);
    const again = await open("?ms=5#", true, { db });
    assert.equal(await again.locator("#hPassed [data-h-pass]").count(), 2);
    await done(again);
    // Ce ținea doar cât era pagina deschisă nu se mai spune după reîncărcare.
    const lost = await open("?ms=5#", true, { db: old });
    assert.doesNotMatch(await last(lost).innerText(), /până reîncarci/);
    await done(lost);
  });
  check("acasă: același text trimis din nou nu ia locul analizei gata", async () => {
    const tab = await open("?ms=5#");
    await asAd(tab);
    await say(tab, AD);
    const [[slug, whole]] = Object.entries((await base(tab)).ads);
    // Limita vine după prima cerere a celei noi.
    await tab.evaluate(() => {
      const last = window.__CALLS.length + 1;
      window.__ANSWER = () => {
        if (window.__CALLS.length > last) throw { code: "rate_limited", message: "limită" };
      };
    });
    await say(tab, AD);
    const { ads } = await base(tab);
    assert.deepEqual(ads[slug], whole);
    assert.equal(Object.keys(ads).length, 2);
    await tab.locator("#hTalk details.old > summary").click();
    await tab.waitForFunction(() =>
      /mai puternică/.test(document.querySelector("#hTalk details.old").innerText),
    );
    await done(tab);
  });
  check("acasă: fără Claude, „Nu e asta” nu ia locul unei analize plătite", async () => {
    const first = await open("?ms=5#");
    await asAd(first);
    await say(first, AD);
    const db = await base(first);
    await first.close();
    const tab = await open("?ms=5&sm=nosample#", true, { db });
    for (const fel of ["postare", "clip", "intrebare"]) {
      await rekind(tab, fel);
      await quiet(tab);
      const now = await base(tab);
      assert.deepEqual([now.ads, now.clips || {}], [db.ads, {}]);
      assert.match(
        await last(tab).innerText(),
        /Fără Claude[^]*A rămas ce aveai\.[^]*mai puternică/,
      );
    }
    await done(tab);
    // Când nici cea dinainte n-a fost făcută cu Claude, felul ales de om rămâne.
    const mute = await open("?ms=5&sm=nosample#");
    await say(mute, AD);
    await rekind(mute, "postare");
    await quiet(mute);
    assert.match(await last(mute).innerText(), /Am înțeles: postare/);
    await done(mute);
  });
  check("acasă: o analiză folosită de două mesaje rămâne a amândurora", async () => {
    const first = await open("?ms=5#");
    await asAd(first);
    await say(first, AD);
    await say(first, AD);
    /* acum al doilea mesaj are analiza lui; în discuțiile mai vechi, amândouă duc la prima */
    const db = await base(first),
      [one, ...rest] = Object.keys(db.ads);
    assert.equal(rest.length, 1);
    delete db.ads[rest[0]];
    for (const m of Object.values(db.discutii)[0].mesaje) m.doc = `ads/${one}`;
    await first.close();
    const tab = await open("?ms=5#", true, { db });
    await tab.click("#hTalk details.old > summary");
    await tab.locator("#hTalk details.old [data-h-not]").click();
    await tab.click("#hTalk details.old [data-h-fel$=':intrebare']");
    await quiet(tab);
    const after = await base(tab);
    assert.deepEqual(after.ads, db.ads);
    await done(tab);
    const again = await open("?ms=5#", true, { db: after });
    assert.match(await last(again).innerText(), /mai puternică/);
    await done(again);
    // Un nume lung nu se scrie peste cel dinainte, deși numele documentului se taie.
    const long = await open("?ms=5#");
    const nume = "Rucsac de oraș cu buzunar pentru laptop și pentru acte, gri";
    await long.evaluate(
      (n) => (window.__SAY = [["Ești la intrarea în Nous", { fel: "reclama-text", nume: n }]]),
      `${nume}!`,
    );
    await say(long, AD);
    const { ads } = await base(long);
    await rekind(long, "postare");
    await quiet(long);
    const now = (await base(long)).ads;
    assert.equal(Object.keys(now).length, 2);
    assert.deepEqual(now[Object.keys(ads)[0]], Object.values(ads)[0]);
    await done(long);
  });
  check("acasă: analiza terminată se vede și dacă mesajul n-a apucat să afle", async () => {
    const tab = await open("?ms=5#");
    await asAd(tab);
    await say(tab, AD);
    await tab.evaluate(
      () =>
        (window.__NOSAVE = (path, v) =>
          path.startsWith("discutii/") && v.mesaje.some((m) => m.stare === "gata")),
    );
    await rekind(tab, "postare");
    await quiet(tab);
    await tab.waitForTimeout(150);
    const db = await base(tab);
    assert.equal(Object.values(db.discutii)[0].mesaje[0].stare, "lucreaza");
    await tab.close();
    const again = await open("?ms=5#", true, { db });
    const text = await last(again).innerText();
    assert.match(text, /Am înțeles: postare[^]*Analiza dinainte a rămas[^]*mai puternică/);
    assert.doesNotMatch(text, /s-a închis|nu mai e în bază/);
    // Și cea dinainte e tot acolo, fără nicio cerere.
    await rekind(again, "reclama-text");
    await quiet(again);
    assert.deepEqual(await heads(again), []);
    assert.match(await last(again).innerText(), /reclamă doar cu text[^]*mai puternică/);
    assert.equal(Object.keys((await base(again)).ads).length, 2);
    await done(again);
  });
  check("acasă: textul cerut rămâne de copiat sub analiza care i-a luat locul", async () => {
    const tab = await open("?ms=5#");
    await say(tab, "Scrie-mi o postare pentru rucsacul meu de 119 lei, livrarea 19 lei");
    const copies = () => last(tab).locator("[data-h-was] [data-h-vcopy]"),
      had = await last(tab).locator("[data-h-vcopy]").count(),
      text = await last(tab).locator(".newtext").first().textContent();
    assert.ok(had > 1);
    await rekind(tab, "postare");
    await quiet(tab);
    assert.equal(await copies().count(), had);
    assert.match(
      await last(tab).textContent(),
      /Ce aveai înainte[^]*Ce se întâmplă în capul lui[^]*Cealaltă idee/,
    );
    await tab.evaluate(() => {
      window.__COPIED = [];
      Object.defineProperty(navigator, "clipboard", {
        value: { writeText: async (t) => window.__COPIED.push(t) },
      });
    });
    const was = last(tab).locator("[data-h-was]");
    if ((await was.getAttribute("open")) === null) await was.locator("summary").first().click();
    await copies().first().click();
    const [copied] = await tab.evaluate(() => window.__COPIED);
    assert.equal(copied.replace(/\s/g, ""), text.replace(/\s/g, ""));
    assert.equal(await last(tab).locator("[data-h-was] [data-h-again]").count(), 0);
    // Cerut încă o dată și lăsat iar: se văd amândouă.
    await rekind(tab, "intrebare");
    await quiet(tab);
    assert.equal(await copies().count(), had);
    await rekind(tab, "postare");
    await quiet(tab);
    assert.equal(await copies().count(), 2 * had);
    await done(tab);
  });
  check("acasă: „Încearcă din nou” nu șterge răspunsul început", async () => {
    const tab = await open("?ms=5#");
    await tab.evaluate(() => {
      window.__ANSWER = (p) => {
        if (p.startsWith("Ești Nous:"))
          throw { code: "rate_limited", text: "Pleacă la coș.\n\nSpune livrarea lângă preț." };
      };
    });
    await say(tab, ASK);
    const keeps = async (why) => {
      const text = await last(tab).innerText();
      assert.match(text, why);
      assert.match(text, /A rămas ce aveai[^]*Spune livrarea lângă preț\.[^]*Încearcă din nou/);
      assert.match((await talk(tab))[0].spus, /Spune livrarea lângă preț/);
    };
    await limit(tab, true);
    await last(tab).locator("[data-h-again]").click();
    await quiet(tab);
    await keeps(/limita/);
    await limit(tab, false);
    // Oprit înainte să scrie ceva.
    await tab.evaluate(() => {
      const gate = new Promise((_, no) => (window.__OPEN = () => no({ code: "cancelled" })));
      window.__ANSWER = () => gate;
    });
    await last(tab).locator("[data-h-again]").click();
    await tab.waitForTimeout(100);
    assert.match(await last(tab).innerText(), /ai aici ce era[^]*Spune livrarea lângă preț/);
    await last(tab).locator("[data-h-stop]").click();
    await tab.evaluate(() => window.__OPEN());
    await quiet(tab);
    await keeps(/oprit-o tu/);
    // Un al doilea început, mai scurt, nu ia locul celui mai lung.
    await tab.evaluate(() => {
      window.__ANSWER = (p) => {
        if (p.startsWith("Ești Nous:")) throw { code: "upstream_error", text: "Pleacă" };
      };
    });
    await last(tab).locator("[data-h-again]").click();
    await quiet(tab);
    await keeps(/întrerupt/);
    await tab.evaluate(() => (window.__ANSWER = null));
    await last(tab).locator("[data-h-again]").click();
    await quiet(tab);
    const text = await last(tab).innerText();
    assert.match(text, /Pleacă mai ales/);
    assert.doesNotMatch(text, /A rămas ce aveai|Spune livrarea lângă preț/);
    assert.equal((await talk(tab))[0].inainte, undefined);
    await done(tab);
  });
  check("acasă: pagina spune unde rămân întrebările și textele cerute", async () => {
    const tab = await open("?ms=5#", true, {
      db: { discutii: { d1: many(1, Date.now() - 86400000), d2: many(2, Date.now() - 3600000) } },
    });
    const text = await tab.innerText("#hPassed");
    assert.match(text, /textele cerute rămân în discuție[^]*„Discuții mai vechi”/);
    assert.doesNotMatch(text, /Tot ce treci/);
    await tab.click("#tabs a[href='#istoric']");
    await tab.waitForTimeout(80);
    assert.equal(await tab.isVisible("#hist .empty"), false);
    assert.match(await tab.innerText("#histPassed"), /Încă nimic[^]*textele cerute/);
    await tab.click("#histPassed [data-h-talks]");
    await tab.waitForTimeout(80);
    assert.deepEqual(await views(tab), ["v-acasa"]);
    await tab.click("#hBar .talks[open] [data-h-talk=d1]");
    assert.match(await last(tab).innerText(), /stupina 1, 35 de lei/);
    await done(tab);
  });
  check("acasă: cât de sigură e o lege se scrie o singură dată", async () => {
    const at = Date.now() - 60000;
    const tab = await open("?ms=5#", true, {
      db: {
        discutii: {
          d1: {
            ...many(1, at),
            mesaje: [
              {
                ...told(1, at),
                cap: true,
                legi: ["g2", "gol-curiozitate", "g1"],
                spus: "- O cere platforma [regula:g2].\n- La ideea asta **am găsit o singură cercetare** [lege:gol-curiozitate].\n- Taie salutul [regula:g1].\n- Spune-l scurt [regula:g1, regula:g2].\n- Întâi salutul [regula:g1] [regula:g2].\n- Apoi titlul (regula:g2), regula:g1 și [lege:inventata] [regula:g2].\n- Alta [regula:g1] [lege:gol-curiozitate].",
              },
            ],
          },
        },
      },
    });
    const text = (await last(tab).locator(".ans").innerText()).replace(/\s+/g, " ");
    assert.match(
      text,
      /O cere platforma 1\. La ideea asta am găsit o singură cercetare 2\. Taie salutul 3 o cere platforma\. Spune-l scurt 3 1 o cere platforma\. Întâi salutul 3 1 o cere platforma\. Apoi titlul 1, 3 și 1 o cere platforma\. Alta 3 o cere platforma 2 am găsit o singură cercetare\./,
    );
    await done(tab);
  });
  check("acasă: cu tastatura, focusul rămâne pe buton sau pe ce i-a luat locul", async () => {
    const tab = await open("?ms=5#");
    await asAd(tab);
    await say(tab, AD);
    const press = async (css) => {
      await tab.focus(css);
      await tab.keyboard.press("Enter");
      await tab.waitForTimeout(150);
    };
    const on = () =>
      tab.evaluate(() => {
        const e = document.activeElement;
        return [e.closest("#hTalk, #hPassed")?.id, e.matches("[data-f-alta]"), e.localName];
      });
    for (let i = 0; i < 2; i++) {
      await press("#hTalk [data-f-alta]");
      assert.deepEqual((await on()).slice(0, 2), ["hTalk", true]);
    }
    // „Nu știu” până nu mai e nimic de întrebat: apoi focusul stă pe fișă.
    for (let i = 0; i < 12 && (await tab.locator("#hTalk [data-f-nustiu]").count()); i++) {
      await press("#hTalk [data-f-nustiu]");
      assert.equal((await on())[0], "hTalk", `după „Nu știu” ${i + 1}`);
    }
    assert.equal(await tab.locator("#hTalk [data-f-nustiu]").count(), 0);
    // Aceeași fișă, din lista de jos: focusul rămâne în ea, nu sare la cea de sus.
    await tab.click("#hPassed summary");
    await press("#hPassed [data-f-alta]");
    assert.deepEqual((await on()).slice(0, 2), ["hPassed", true]);
    await done(tab);
  });
  check("acasă: un răspuns scris cât lucrează alt filtru nu se șterge", async () => {
    const tab = await open("?ms=5#");
    await asAd(tab);
    await say(tab, AD);
    await hold(tab, "^(?!Ești la intrarea în Nous)");
    await send(tab, CLIP);
    await tab.waitForFunction(() => document.querySelector("#hTalk .bar"));
    await tab.click("#hTalk details.old > summary");
    const field = "#hTalk form[data-f-pune] input";
    await tab.fill(field, "149");
    await tab.press(field, "Enter");
    await shown(tab, "După ce termin ce e în lucru");
    // Cine nu vede ecranul află că n-a fost luat, la orice buton de pe fișă.
    const heard = () => tab.innerText("#hSay");
    assert.match(await heard(), /^După ce termin ce e în lucru/);
    await tab.evaluate(() => (document.querySelector("#hSay").textContent = ""));
    await tab.focus("#hTalk [data-f-nustiu]");
    await tab.keyboard.press("Enter");
    await tab.waitForTimeout(100);
    assert.match(await heard(), /^După ce termin ce e în lucru\. .*\?/);
    await tab.focus(field);
    assert.equal(await tab.inputValue(field), "149");
    assert.equal(await tab.evaluate(() => document.activeElement.name), "v");
    await release(tab);
    await quiet(tab);
    await tab.press(field, "Enter");
    await shown(tab, "149");
    await done(tab);
  });
  for (const dark of [false, true])
    check(
      `acasă: se citește și se apasă ușor pe temă ${dark ? "închisă" : "deschisă"}`,
      async () => {
        const tab = await open("?ms=5#", true, {
          dark,
          db: { treceri: { t1: { ...passDoc(), opreste: passDoc().nu }, t2: passDoc() } },
        });
        await say(tab, AD);
        await tab.locator("#hPassed summary").last().click();
        for (const css of [
          "#hWaveCap",
          ".k.new",
          ".k.ask",
          ".k.head",
          ".prinde .k",
          ".fisa .lege",
          ".fisa .lege a",
          ".fisa .fix",
          ".fisa .stiut p",
          ".fisa .newtext p",
          ".fisa .intreb input",
          ".newtext mark",
          ".chips button",
          ".w.stop",
          ".w.repara",
          ".got",
          ".got button",
          "#hPassed .small",
          "#hSend",
          "#tabs a:not([aria-current])",
        ])
          assert.ok((await tab.evaluate(contrast, css)) >= 4.5, css);
        const small = await tab.evaluate(() =>
          [
            ...document.querySelectorAll(
              "#v-acasa button, #v-acasa summary, #tabs a, #v-acasa .pick label",
            ),
          ]
            .filter((e) => e.checkVisibility() && e.getBoundingClientRect().height < 43.5)
            .map(
              (e) => `${e.textContent.trim().slice(0, 30)}: ${e.getBoundingClientRect().height}`,
            ),
        );
        assert.deepEqual(small, []);
        await done(tab);
      },
    );
}
