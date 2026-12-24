// Documente stricate: fiecare loc pe care îl citește fișa primește, pe rând, fiecare fel de gunoi. Fișa nu cade și nu devine
// HTML, nici pe ecran, nici la „Vezi tot”, nici ca text pentru chat.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { home } from "./acasa.mjs";
import { adNew, clipNew, filmNew, googleDoc, photoNew } from "./documente.mjs";

const EVIL = "<img src=x onerror=alert(1)>";
const junk = ["constructor", null, undefined, 7, EVIL, [], {}, [null, 3, "<b>"], true];
const paths = (v, at = []) =>
  v && typeof v === "object"
    ? Object.keys(v).flatMap((k) => [[...at, k], ...paths(v[k], [...at, k])])
    : [];
/* ce citește fișa; restul documentului îl păzește proba din acasa.test.mjs */
const READ =
  /^(?:sheet|analysis,(?:look|map|open|rewrite,(?:fisa|put|skip|zis|poza|cutie|shots|items|main|alts|image|omul|set|vazut|plus|strong)))(?:,|$)/;
/* cu răspunsuri deja date, ca să fie și ele de stricat */
const answered = () => {
  const doc = adNew();
  Object.assign(doc.analysis.rewrite, {
    put: [{ k: "fapt", v: "20", rand: "Încap 20 de litri.", dupa: "Laptopul are locul lui" }],
    skip: ["end"],
    zis: [{ t: "fermoar", q: "Are fermoar?", da: true }],
    omul: { win: "nou" },
    plus: [{ t: "buzunar" }],
    strong: "Comandă de pe site.",
    alts: [{ head: "Alt început", body: "Rucsac.", act: "" }],
  });
  return doc;
};

describe("un document stricat nu dărâmă fișa și nu devine HTML", () => {
  for (const make of [answered, photoNew, clipNew, filmNew, googleDoc])
    it(make.name, () => {
      const places = paths(make()).filter((p) => READ.test(p.join()));
      assert.ok(places.length > 15, `${places.length}`);
      for (const path of places)
        for (const x of junk) {
          const doc = make();
          let at = doc;
          for (const k of path.slice(0, -1)) at = at[k];
          at[path.at(-1)] = x;
          const where = `${path.join(".")} = ${JSON.stringify(x)}`;
          let seen = "";
          assert.doesNotThrow(() => {
            const card = home.hCard(doc);
            seen =
              home.hCardHtml(card, { poze: ["blob:poza"] }) +
              home.hWord(doc) +
              home.fBrainIn(doc) +
              /* textul pentru chat nu e HTML: vorbele omului rămân cum sunt */
              home.hCardText(card).replaceAll(EVIL, "");
            /* răspunsul se pune pe documentul curățat, ca la apăsarea butonului */
            for (const said of card.intreb
              ? card.intreb.da
                ? ["da", "nu"]
                : ["20", "nu știu"]
              : [])
              home.fApply(home.hTidy(structuredClone(doc)), card.intreb.k, said);
            /* varianta cu răspunsurile în ea, cum se copiază la „Vezi tot” */
            if (doc.format === "ad") home.adFilled(doc);
          }, where);
          assert.doesNotMatch(seen, /<img src=x|undefined|\[object|NaN/, where);
        }
    });
});
