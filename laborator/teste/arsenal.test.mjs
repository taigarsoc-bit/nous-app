// Motorul comun: arsenalul din întrebări, alegerea oarbă și ce se întâmplă în capul omului.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { fromPage } from "../construieste.mjs";

const P = fromPage([
  "ARSENAL",
  "ARS_MOM",
  "LOVESTE",
  "CAP_ASK",
  "arsFor",
  "arsenalPrompt",
  "arsScurt",
  "amesteca",
  "omulPrompt",
  "readOmul",
  "omulSaid",
  "readCap",
  "hitsOf",
]);
const om = { cine: "Ești mecanic.", scena: "Seara.", vrea: "vii", ce: "un clip" };
const variante = (rnd) =>
  P.amesteca(
    [
      "Vechea: rucsac bun, 890 de lei.",
      "40 de ore. Atât îi ia unui meșter.",
      "Luni intri la muncă.",
    ],
    rnd,
  ).map(({ lit, at, x }) => ({ lit, at, t: x }));

describe("arsenalul în întrebări", () => {
  it("dă doar loviturile locului și ale momentelor cerute", () => {
    for (const u of ["text", "clip", "poza", "pagina", "discutie"])
      assert.ok(P.arsFor([u]).length, u);
    const doar = P.arsFor(["text"], ["vrea"]);
    assert.ok(doar.length && doar.every((x) => x.moment === "vrea" && x.unde.includes("text")));
    const text = P.arsenalPrompt(["text"], ["vrea", "face"]);
    assert.match(text, /VREA\n- \[/);
    assert.doesNotMatch(text, /ÎL OPREȘTE|undefined|\[object/);
  });
  const cu = (p) => [...p.matchAll(/^- \[([\w-]+)\].* Tare: „/gm)].map((m) => m[1]),
    LOC = { text: ["text", "discutie"], clip: ["clip"], poza: ["poza"], pagina: ["pagina"] };
  it("le numește pe toate, dar doar câteva vin cu exemplul întreg, ca cererea să rămână scurtă", () => {
    for (const [nume, unde] of Object.entries(LOC)) {
      const p = P.arsenalPrompt(unde),
        L = P.arsFor(unde);
      for (const x of L) assert.ok(p.includes(`- [${x.id}] ${x.miscare}`), x.id);
      const pline = L.map((x) => `[${x.id}] ${x.miscare} Moale: „${x.moale}” Tare: „${x.tare}”`);
      if (nume !== "poza") assert.ok(p.length < pline.join("\n").length * 0.8, nume);
      assert.ok(p.length < 12_500, `${nume}: ${p.length}`);
      for (const m of Object.keys(P.ARS_MOM)) {
        const cate = cu(p).filter((id) => L.find((x) => x.id === id).moment === m).length;
        assert.ok(
          (cate <= 2 || nume === "poza") && (cate || !L.some((x) => x.moment === m)),
          `${nume}, ${m}: ${cate}`,
        );
      }
    }
    // la poză sunt puține: vin întregi toate cele care se potrivesc, nu și cele despre altceva
    const poza = cu(P.arsenalPrompt(LOC.poza, undefined, { text: "Avem burlane." }));
    for (const x of P.arsFor(LOC.poza))
      assert.equal(poza.includes(x.id), !x.cand || !!x.intai?.includes("poza"), x.id);
    // oricât de multe s-ar potrivi, cererea nu crește fără măsură
    const plin = P.ARSENAL.flatMap((x) => x.cand || []).join(" ");
    assert.ok(P.arsenalPrompt(LOC.poza, undefined, { text: plin }).length < 7_100);
    // la un singur moment e loc de mai multe
    assert.equal(cu(P.arsenalPrompt(["text"], ["vrea"])).length, 3);
  });
  it("exemplul merge întâi la ce se potrivește cu materialul, iar ce nu are legătură nu primește loc", () => {
    const de = (text) =>
        Array.from({ length: 25 }, () => cu(P.arsenalPrompt(LOC.text, undefined, { text }))),
      recenzie = de("Ce răspund la recenzia asta? «Am așteptat o oră, nota 1.»"),
      cadou = de("O postare pentru cine caută un cadou de Crăciun.");
    assert.ok(recenzie.every((L) => L.includes("raspunsul-sub-recenzie")));
    assert.ok(cadou.every((L) => L.includes("noi-doi-atunci")));
    for (const L of cadou)
      for (const id of ["raspunsul-sub-recenzie", "partea-ta-langa-ai", "dupa-pericol-gestul"])
        assert.ok(!L.includes(id), id);
    // „ai” din „ce mai ai de făcut” nu înseamnă AI.
    assert.ok(
      de("Ai o mașină și ai de făcut revizia.").every((L) => !L.includes("partea-ta-langa-ai")),
    );
    assert.ok(de("Poza e făcută cu AI.").some((L) => L.includes("partea-ta-langa-ai")));
    // Vorbele cu două înțelesuri nu aduc un exemplu despre altceva.
    for (const [cere, id] of [
      ["Biletele la concert costă 60 de lei.", "biletul-de-pe-clanta"],
      ["Avem paste făcute în casă, 38 de lei porția.", "noi-doi-atunci"],
      ["Avem program nou: luni–vineri, 9–17.", "cand-se-intampla-asta"],
      ["Mâine oprim apa curentă între 9 și 13.", "dupa-pericol-gestul"],
    ])
      assert.ok(
        de(cere).every((L) => !L.includes(id)),
        id,
      );
  });
  it("ce a câștigat des la alegerea oarbă vine mereu cu exemplul lui, la clip și la poză", () => {
    for (const loc of ["clip", "poza"]) {
      const sus = P.ARSENAL.filter((x) => x.intai?.includes(loc));
      assert.ok(sus.length, loc);
      for (let i = 0; i < 25; i++) {
        const p = P.arsenalPrompt(LOC[loc], undefined, { text: "Ceva despre un pod." });
        for (const x of sus) assert.ok(cu(p).includes(x.id), x.id);
      }
      // în alt loc intră la sorți, ca toate celelalte
      const altundeva = Array.from({ length: 40 }, () => cu(P.arsenalPrompt(LOC.pagina)));
      for (const x of sus)
        assert.ok(
          altundeva.some((L) => !L.includes(x.id)),
          x.id,
        );
    }
  });
  it("de la o cerere la alta se schimbă, iar cu aceiași sorți iese la fel", () => {
    const text = "O postare pentru un curs de tir cu arcul.",
      toate = new Set(
        Array.from({ length: 40 }, () => cu(P.arsenalPrompt(LOC.text, undefined, { text }))).flat(),
      ),
      sorti = () => {
        let k = 7;
        return () => (k = (k * 16807) % 2147483647) / 2147483647;
      };
    // orice lovitură fără „cand” ajunge pe rând în față
    for (const x of P.arsFor(LOC.text).filter((y) => !y.cand)) assert.ok(toate.has(x.id), x.id);
    assert.equal(
      P.arsenalPrompt(LOC.text, undefined, { text, rnd: sorti() }),
      P.arsenalPrompt(LOC.text, undefined, { text, rnd: sorti() }),
    );
  });
  it("numele scurt al fiecărei lovituri se înțelege singur", () => {
    for (const x of P.ARSENAL) {
      const t = P.arsScurt(x);
      assert.ok(t.length > 20 && t.length < 140 && !/[„(]$/.test(t), `${x.id}: ${t}`);
    }
  });
});

describe("omul care alege orb", () => {
  it("amestecă variantele fără să piardă vreuna și fără să spună care e a cui", () => {
    let k = 0;
    const L = variante(() => [0.9, 0.1, 0.5][k++ % 3]);
    assert.deepEqual(
      L.map((x) => x.lit),
      ["A", "B", "C"],
    );
    assert.deepEqual(L.map((x) => x.at).sort(), [0, 1, 2]);
    const cerere = P.omulPrompt({ ...om, variante: L });
    for (const x of L) assert.ok(cerere.includes(`<varianta litera="${x.lit}">\n${x.t}`));
    assert.doesNotMatch(cerere, /autorul|vechea variantă|Nous|undefined/);
  });
  it("leagă litera de varianta adevărată și scapă de ce nu e în text", () => {
    const L = variante(() => 0),
      lit = (at) => L.find((x) => x.at === at).lit;
    const o = P.readOmul(
      {
        castiga: ` ${lit(1).toLowerCase()}`,
        cat: "putin",
        oprit: "40 de ore",
        vreau: { litera: lit(2), ce: "m-am văzut la muncă" },
        fura: [
          { litera: lit(2), rand: "luni intri la munca" },
          { litera: lit(2), rand: "un rând care nu există" },
          { litera: lit(1), rand: "40 de ore." },
          { litera: "Z", rand: "x" },
        ],
        moale: "prețul",
        ai_spune: "costă 890",
        nu_cred: [{ litera: lit(0), ce: "bun" }],
      },
      L,
    );
    assert.equal(o.win, 1);
    assert.equal(o.how, "puțin");
    assert.deepEqual(o.steal, [{ at: 2, t: "luni intri la munca" }]);
    assert.equal(o.want.at, 2);
    assert.deepEqual(o.doubt, [{ at: 0, t: "bun" }]);
    const zis = P.omulSaid(o, (i) => ["cea de acum", "varianta 1", "varianta 2"][i]);
    assert.match(zis, /a câștigat varianta 1 \(puțin\)/);
    assert.match(zis, /merită furat din varianta 2/);
    for (const rau of [null, [], {}, { castiga: "Z" }, { castiga: null }])
      assert.equal(P.readOmul(rau, L), null);
  });
});

describe("ce se întâmplă în capul omului", () => {
  it("pune momentele în ordine și ia legea doar din arsenal", () => {
    const [bun] = P.ARSENAL;
    const cap = P.readCap([
      { moment: "ramane", acum: null, nou: "ține minte drumul", lovitura: `[${bun.id}]` },
      { moment: "opreste", acum: "trece peste", nou: "se oprește", lovitura: "inventata" },
      { moment: "altceva", nou: "x" },
      { moment: "vrea", acum: "nimic" },
      "stricat",
    ]);
    assert.deepEqual(cap, [
      { m: "opreste", old: "trece peste", now: "se oprește" },
      { m: "ramane", now: "ține minte drumul", hit: bun.id },
    ]);
    assert.deepEqual(P.readCap(null), []);
    assert.deepEqual(P.hitsOf([bun.id, `[${bun.id}]`, "inventata", 7]), [bun.id]);
  });
  it("nu cere vorbe despre creier pe care nu le-a măsurat nimeni", () => {
    assert.match(P.CAP_ASK, /Fără părți din creier/);
    assert.match(P.LOVESTE, /fără „poate”/);
    // „2 până la 4 zile” e un fapt, nu o ezitare de scos.
    assert.match(P.LOVESTE, /interval adevărat[^\n]*e fapt/);
  });
});
