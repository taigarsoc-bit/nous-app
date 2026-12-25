// „La zi”: lucrurile care se schimbă (lege, rețele, reclame, unelte), forma lor și cum ajung la întrebarea potrivită.
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { describe, it } from "node:test";
import { atlasFromApp, fromPage } from "../construieste.mjs";

const root = path.resolve(import.meta.dirname, "../..");
const LISTA = JSON.parse(fs.readFileSync(path.join(root, "src/lib/nous/data/lazi.json"), "utf8"));
const P = fromPage([
  "LAZI_TEME",
  "LAZI_SIGUR",
  "R_KINDS",
  "R_META",
  "G_META",
  "Y_META",
  "hAnswerPrompt",
  "hCodes",
  "hLaZi",
  "hRule",
  "hUsed",
  "laziPrompt",
  "laziPune",
  "lzLine",
  "lzTeme",
  "lzVechi",
]);
P.laziPune(LISTA);

describe("lista „La zi”", () => {
  const FELURI = new Set(["clip", "film", "pret-oferta", ...P.R_KINDS.map(([fel]) => fel)]);
  const CAND = [
    "cand-alegi",
    "cand-scrii",
    "la-publicare",
    "cand-citesti-cifrele",
    "cand-platesti",
  ];
  const eZi = (t) => /^\d{4}-\d{2}-\d{2}$/.test(t) && !Number.isNaN(Date.parse(t));
  it("fiecare lucru spune ce e, ce faci, de unde vine și de când", () => {
    for (const x of LISTA) {
      assert.match(x.id, /^[a-z0-9]+(?:-[a-z0-9]+)+$/, x.id);
      assert.ok(x.tema.length && x.tema.every((t) => t in P.LAZI_TEME), `${x.id}: tema`);
      assert.ok(x.unde.length && x.unde.every((u) => FELURI.has(u)), `${x.id}: unde`);
      assert.ok(CAND.includes(x.cand), `${x.id}: cand`);
      assert.ok(x.sigur in P.LAZI_SIGUR, `${x.id}: sigur`);
      for (const [camp, cel_mult] of [
        ["titlu", 95],
        ["ce", 380],
        ["fa", 320],
        ["sursa", 160],
        ["tara", 60],
      ])
        assert.ok(x[camp]?.trim() && x[camp].length <= cel_mult, `${x.id}: ${camp}`);
      assert.ok(eZi(x.citit) && (!x.din || eZi(x.din)), `${x.id}: zilele`);
      assert.ok(x.sigur === "semn" || /^https:\/\//.test(x.url), `${x.id}: link`);
      assert.ok(x.cuvinte.length >= 5 && x.intrebari.length >= 2, `${x.id}: cuvinte, întrebări`);
      /* un text de lege citat poate avea semnul lui */
      const spus = `${x.titlu} ${x.ce} ${x.fa}`.replace(/„[^”]*”/g, "");
      assert.doesNotMatch(spus, /undefined|\bTODO\b|!/, x.id);
    }
  });
  it("la coletele din afara Uniunii, taxele se socotesc pe felul de produs, nu pe bucată", () => {
    const { titlu, ce } = LISTA.find((x) => x.id === "colete-din-afara-ue-taxe");
    assert.match(titlu, /3 euro vamă și 2 euro taxă pe fel de produs/);
    assert.match(ce, /cinci tricouri la fel, 5 euro/);
  });
  it("numele nu se repetă și nu se încurcă cu o lege sau o regulă", async () => {
    const legi = new Set((await atlasFromApp()).map((e) => e.id));
    const id = LISTA.map((x) => x.id);
    assert.equal(new Set(id).size, id.length);
    for (const x of id)
      assert.ok(!legi.has(x) && !(x in P.R_META) && !(x in P.G_META) && !(x in P.Y_META), x);
  });
  it("fiecare se găsește după întrebările ei", () => {
    const pierdute = LISTA.flatMap((x) =>
      x.intrebari.filter((q) => !P.hLaZi(q, 6, LISTA).includes(x)).map((q) => `${x.id}: ${q}`),
    );
    // Două lucruri foarte apropiate își pot lua una alteia o întrebare; mai mult de atât înseamnă cuvinte alese prost.
    const toate = LISTA.reduce((s, x) => s + x.intrebari.length, 0);
    assert.ok(
      pierdute.length <= toate * 0.08,
      `${pierdute.length} din ${toate}:\n${pierdute.join("\n")}`,
    );
  });
});

describe("întrebarea și ce primește", () => {
  it("o rețea spusă pe nume aduce doar lucrurile ei", () => {
    assert.deepEqual(P.lzTeme("Cum postez pe Pinterest?"), ["pinterest"]);
    assert.deepEqual(P.lzTeme("Fac o reclamă pe TikTok"), ["tiktok-ads", "tiktok"]);
    for (const x of P.hLaZi("Cum postez pe Pinterest?", 6, LISTA))
      assert.ok(x.tema.includes("pinterest"), x.id);
  });
  it("viața de zi cu zi și psihologia nu primesc reguli de rețele", () => {
    for (const q of [
      "De ce cumpără oamenii?",
      "Ce fac dacă un client e supărat?",
      "Îmi place cafeaua.",
      "Cum îl conving pe fratele meu să se lase de fumat?",
      "De ce uit ce am citit?",
    ])
      assert.deepEqual(
        P.hLaZi(q, 6, LISTA).map((x) => x.id),
        [],
        q,
      );
  });
  it("un mesaj de acasă, nemaiauzit, nu primește un lucru la zi", () => {
    const { askedAtHome } = fromPage(["askedAtHome"], ["@src/lib/nous/data/intrebari-de-proba.ts"]),
      toate = askedAtHome.trim().split(/\s*\n\s*/),
      cu = toate.filter((q) => P.hLaZi(q, 6, LISTA).length);
    assert.ok(toate.length > 100 && cu.length <= 10, cu.join("\n"));
    assert.deepEqual(P.hLaZi("ce gătesc azi?", 6, LISTA), []);
    /* întrebările lor le găsesc în continuare */
    const pierdute = LISTA.filter(
      (x) => !x.intrebari.some((q) => P.hLaZi(q, 6, LISTA).some((y) => y.id === x.id)),
    );
    assert.deepEqual(
      pierdute.map((x) => x.id),
      [],
    );
  });
  it("în răspuns, codul [zi:…] ajunge la lucrul lui, iar unul inventat dispare", () => {
    const [x] = LISTA;
    assert.deepEqual(P.hUsed(`Așa e [zi:${x.id}]. Și asta [zi:nu-exista-asa-ceva].`, [x.id]), [
      x.id,
    ]);
    assert.equal(P.hRule(x.id).name, x.titlu);
    const cerere = P.hAnswerPrompt({ lazi: [x] });
    assert.ok(cerere.includes(`[zi:${x.id}]`) && cerere.includes(x.fa));
    assert.match(P.lzLine(x), /citit la \d{1,2} [a-z]+ 20\d\d/);
  });
  it("după trei luni spune că poate s-a schimbat", () => {
    const x = { ...LISTA[0], citit: "2026-01-10" };
    assert.equal(P.lzVechi(x, new Date("2026-03-01")), false);
    assert.equal(P.lzVechi(x, new Date("2026-05-01")), true);
  });
});
