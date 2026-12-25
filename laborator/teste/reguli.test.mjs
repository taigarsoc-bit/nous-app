import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { checkScript, clipAsks, clipSaidOf, introFound, numbersIn, rules } from "./incarca.mjs";

const sentences = (text) => checkScript(text, {}).sents;

describe("împărțirea textului în propoziții", () => {
  it("merge și când totul e cu litere mici", () => {
    assert.equal(
      sentences("am cumpărat o mașină. după o săptămână s-a stricat. reparația costă 3000 de lei.")
        .length,
      3,
    );
  });
  it("nu taie la prescurtări și la inițiale", () => {
    assert.deepEqual(sentences("I.L. Caragiale a scris multe. El a fost dramaturg."), [
      "I.L. Caragiale a scris multe.",
      "El a fost dramaturg.",
    ]);
    assert.equal(sentences("Statul a dat 3 mil. de euro. Nimeni nu știe pe ce.").length, 2);
    assert.equal(sentences("Am luat pâine, lapte, ouă etc. Apoi am plecat acasă.").length, 2);
  });
  it("scoate numerotarea, emoji-urile și rândurile de hashtaguri", () => {
    assert.deepEqual(sentences("✅ Bei apă dimineața.\n✅ Mergi pe jos."), [
      "Bei apă dimineața.",
      "Mergi pe jos.",
    ]);
    assert.deepEqual(sentences("Asta a fost tot. Ne vedem mâine!\n#sfaturi #sănătate"), [
      "Asta a fost tot.",
      "Ne vedem mâine!",
    ]);
  });
  it("recunoaște dialogul, dar nu ia „Mit / Adevăr” drept personaje", () => {
    assert.equal(
      checkScript("ANA:\nSalut, ce faci?\nION:\nBine, tu?\nANA:\nȘi eu bine.\nION:\nMă bucur.", {})
        .dialog,
      true,
    );
    assert.equal(
      checkScript(
        "Mit: guma rămâne 7 ani în stomac.\nAdevăr: se elimină în câteva zile.\nMit: cafeaua te deshidratează.\nAdevăr: nu chiar.",
        {},
      ).dialog,
      false,
    );
  });
});

describe("regulile numărate din text", () => {
  it("prind salutul și formula de introducere, dar nu orice „hello”", () => {
    assert.ok(introFound("Salut, azi vorbim despre somn."));
    assert.ok(introFound("Înainte de a începe, vreau să știi ceva."));
    assert.equal(introFound("Hello Kitty nu are gură."), null);
    assert.equal(introFound("Înainte de a începe dieta, citește asta."), null);
  });
  it("numără corect cifrele", () => {
    assert.deepEqual(numbersIn("La ora 12:30, pe 20/12/2026 a venit cu 2 prieteni."), [
      "12:30",
      "20/12/2026",
      "2",
    ]);
    assert.equal(
      numbersIn("Inflația a fost de 2,5% în ianuarie, 3,1% în martie, 4,2% în mai și 5,6% acum.")
        .length,
      4,
    );
  });
  it("cuvântul căutat trebuie să apară în primele 15 cuvinte", () => {
    const text = "Impozitul pe PFA se plătește până pe 25 mai. Uite cum îl calculezi.";
    assert.equal(rules(text, { keyword: "impozit PFA" }).g3.ok, true);
    assert.equal(rules("Uite ceva ce nu știai. " + text, { keyword: "chirie" }).g3.ok, false);
    assert.equal(rules(text).g3.na, true);
    assert.equal(
      rules("Lacul a plecat într-o noapte. Apa nu mai era.", { keyword: "lac" }).g3.ok,
      true,
    );
  });
  it("prind momeala de reacții pe Facebook și Instagram", () => {
    const text = "Pisica asta știe să deschidă ușa. Dă like dacă ai și tu una.";
    assert.equal(rules(text, { platforms: ["facebook"] }).g10.ok, false);
    assert.equal(rules(text, { platforms: ["tiktok"] }).g10.ok, true);
  });
  it("prind semnul de final pus la mijloc, dar nu și un citat", () => {
    const tail = " Am ajuns la poartă. Am bătut. Nimeni. M-am întors.";
    assert.equal(rules("Am plecat dimineața. Era frig. Am mers. Și cam atât." + tail).g9.ok, false);
    assert.equal(
      rules("Am plecat dimineața. Era frig. Vecina mi-a zis: „Ne vedem mâine”." + tail).g9.ok,
      true,
    );
  });
  it("prind începutul care vorbește despre cont, dar nu o întâmplare cu aceleași vorbe", () => {
    for (const bad of ["M-ați întrebat des cum curăț aragazul.", "Voi mi-ați cerut asta."])
      assert.equal(rules(`${bad} Uite cum.`).g1.ok, false, bad);
    for (const good of [
      "Mi-a cerut o cană cu apă și a plecat.",
      "Mi s-a cerut o amendă la metrou.",
      "Vă aduceți aminte de guma cu surprize?",
    ])
      assert.equal(rules(`${good} Uite cum.`).g1.ok, true, good);
  });
  it("cuvântul căutat trece și dacă stă scris pe ecran", () => {
    const say = "Coada asta începe la șase dimineața. Uite de ce.",
      o = { keyword: "hala de pește" };
    assert.equal(rules(`Pe ecran: Hala de pește\n${say}`, o).g3.ok, true);
    assert.equal(rules(`Cadru: hala, dimineața\n${say}`, o).g3.ok, false);
    assert.equal(rules(say, { ...o, ecran: ["Hala de pește, la 6"] }).g3.ok, true);
    assert.match(rules(say, o).g3.detail, /nici scris pe ecran/);
  });
  const ZIUA = (x) =>
    `Am plecat dimineața la moară. Era frig. Drumul era plin de noroi. ${x} Moara mergea singură. Roata scotea apă. Nu era nimeni.`;
  it("prind anunțul gol, doar după început și în afara citatelor", () => {
    for (const bad of [
      "La final vă arăt ceva.",
      "Vă spun la sfârșit ce am găsit.",
      "Stai până la final!",
      "Și asta nu e tot.",
      "N-o să-ți vină să crezi.",
    ])
      assert.equal(rules(ZIUA(bad)).g16.ok, false, bad);
    for (const good of [
      "La final va arăta ca nouă.",
      "Vecinul mi-a zis: „Stai până la final”.",
      "O să vezi roata din drum.",
      "Asta nu e tot una cu o moară de vânt.",
      "Ține-te bine de balustradă.",
      "La final îți spun că nu mai au făină.",
    ])
      assert.equal(rules(ZIUA(good)).g16.ok, true, good);
    assert.equal(rules(`La final îți arăt moara. ${ZIUA("Atât.")}`).g16.ok, true);
    assert.equal(rules("La final îți arăt moara. Uite-o.").g16.na, true);
  });
  it("cererea stă la sfârșit; una singură se spune o singură dată", () => {
    const ask = "Urmărește pagina pentru mai multe.",
      tiktok = { platforms: ["tiktok"] };
    assert.equal(rules(ZIUA(ask), tiktok).g18.ok, false);
    assert.equal(rules(`${ZIUA("")} ${ask}`, tiktok).g18.ok, true);
    assert.equal(rules(ZIUA("Dă un like."), tiktok).g18.ok, false);
    /* pe Facebook o spune deja g10 */
    const fb = rules(ZIUA("Dă un like."), { platforms: ["facebook"] });
    assert.deepEqual([fb.g10.ok, fb.g18.ok, fb.g18.na], [false, true, true]);
    assert.equal(rules(ZIUA("Un băiat e dispărut. Distribuie clipul."), tiktok).g18.ok, true);
  });
});

describe("regulile citite de Claude", () => {
  const LUNG = Array.from({ length: 14 }, () => "Roata morii se învârte încet și scoate apă.").join(
      " ",
    ),
    ask = (raw, more = {}) => {
      const chk = checkScript(raw, {});
      return clipAsks({ chk, raw, kind: "educativ", ...more });
    };
  it("despre ce se vede la început se întreabă doar când se știe ce se vede", () => {
    const has = (raw, more) => ask(raw, more).ask.includes("g15");
    assert.equal(has(LUNG), false);
    assert.equal(has(LUNG, { seen: "Primele 3 secunde: o roată de moară." }), true);
    assert.equal(has(`[Cadru: roata morii, ruptă]\n${LUNG}`), true);
    assert.equal(has(`0:00 Vizual: roata morii, ruptă\n${LUNG}`), true);
    /* scriptul pe cadre, cum îl dă un AI: eticheta nu se rostește */
    for (const tag of ["Cadrul 1", "Cadru 2", "Scena 1"]) {
      const chk = checkScript(`${tag}: roata morii, ruptă\n${LUNG}`);
      assert.equal(has(`${tag}: roata morii, ruptă\n${LUNG}`), true, tag);
      assert.ok(chk.sents.every((s) => !s.includes(tag)) && chk.notes.length === 1, tag);
    }
    assert.equal(checkScript("Nota 10: ai învățat. Uite de ce.").notes.length, 0);
    /* scrisul, sunetul și o notă pusă mai încolo nu spun ce se vede întâi */
    assert.equal(has(`[Pe ecran: Moara care merge singură]\n${LUNG}`), false);
    assert.equal(has(`[SFX: apă care curge tare]\n${LUNG}`), false);
    assert.equal(has(`${LUNG}\n[Cadru: roata morii, ruptă]`), false);
  });
  it("mijlocul și superlativele se întreabă doar unde au sens, iar restul spune de ce nu", () => {
    const long = ask(LUNG);
    assert.ok(long.ask.includes("g17") && !long.ask.includes("g19"));
    assert.match(long.na.g19, /^nu se aplică/);
    assert.ok(ask(`${LUNG} E cea mai veche moară din țară.`).ask.includes("g19"));
    assert.ok(ask("Din toate morile, a noastră e prima.").ask.includes("g19"));
    assert.ok(ask("E singura moară din sat.").ask.includes("g19"));
    assert.ok(ask("Are o singură roată. S-a oprit singură.").na.g19);
    assert.ok(ask("[Cadru: roata din primul cadru, reparată]\nS-a pornit.").na.g19);
    assert.ok(ask("Pe ecran: Cea mai veche moară\nS-a pornit.").ask.includes("g19"));
    for (const kind of ["stire", "umor"]) assert.ok(ask(LUNG, { kind }).na.g17, kind);
    assert.ok(ask("Roata se învârte. Uite de ce.").na.g17);
  });
  it("„nu se aplică” e un răspuns, oricum ar fi scris", () => {
    for (const r of ["NU SE APLICĂ", "Nu se aplică.", "N/A", "na"])
      assert.equal(clipSaidOf({ r }), "NA");
    assert.equal(clipSaidOf({ r: "DA", de_ce: "nu se aplică: e o glumă" }), "NA");
    assert.equal(clipSaidOf({ r: " da " }), "DA");
    assert.equal(clipSaidOf({ r: "Nu." }), "NU");
    assert.equal(clipSaidOf({ r: "poate" }), null);
    assert.equal(clipSaidOf(null), null);
  });
});
