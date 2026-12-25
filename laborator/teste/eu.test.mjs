// Ce știe Nous numai despre omul lui: gustul, hotărârile, cifrele. Stă în partea lui din bază, ajunge doar în întrebările puse
// pentru el și se poate scoate oricând.
import assert from "node:assert/strict";
import { afterEach, test } from "node:test";
import { home } from "./acasa.mjs";

const { S, euAdauga, euFor, euHtml, euPrompt, euPune, euScoate, hAnswerPrompt } = home;
const rand = (t, more = {}) => ({ t, tema: "gust", unde: [], ...more });
afterEach(() => {
  euPune(null);
  S.eu.cale = "";
  S.db = null;
});

test("hotărârile vin la materialul lor, restul doar când se potrivesc cu întrebarea", () => {
  euPune({
    randuri: [
      rand("Răspunsuri scurte.", { mereu: true }),
      rand("În clipuri nu cere nimic la sfârșit.", { mereu: true, unde: ["clip"] }),
      rand("Pe Pinterest pune numai poze cu mâini.", { unde: ["postare"] }),
      rand("La YouTube, mijlocul e 400 de vizualizări.", {
        tema: "cifre: YouTube",
        unde: ["clip"],
      }),
    ],
  });
  const of = (ask, unde) => euFor(ask, unde).map((x) => x.t);
  assert.deepEqual(of("fă-mi un clip despre pâine", ["clip"]), [
    "Răspunsuri scurte.",
    "În clipuri nu cere nimic la sfârșit.",
  ]);
  assert.deepEqual(of("fă-mi o postare despre pâine", ["postare"]), ["Răspunsuri scurte."]);
  assert.deepEqual(of("ce e normal la mine pe youtube?"), [
    "Răspunsuri scurte.",
    "La YouTube, mijlocul e 400 de vizualizări.",
  ]);
  assert.ok(!of("ce pun pe youtube?", ["postare"]).some((t) => /400/.test(t)));
});

test("ajunge la cine răspunde, cu rugămintea să nu iasă în texte pentru alții", () => {
  assert.equal(euPrompt("orice"), "");
  euPune({ randuri: [rand("Vrea totul în română.", { mereu: true })] });
  const p = euPrompt("scrie-mi o postare");
  assert.match(p, /Vrea totul în română\./);
  assert.match(p, /niciodată într-un text pe care îl citesc alții/);
  assert.ok(hAnswerPrompt({ despre: p }).includes(p.trim()));
  assert.ok(!hAnswerPrompt({}).includes("DESPRE OMUL ĂSTA"));
});

test("din bază nu trece decât ce are formă de rând, iar pe ecran nimic nu devine cod", () => {
  euPune({
    randuri: [
      null,
      "x",
      { t: 7 },
      { t: "  " },
      { t: "<img src=x onerror=alert(1)>", unde: "clip", tema: 4 },
      { t: "a".repeat(5000) },
    ],
  });
  assert.equal(S.eu.L.length, 3);
  assert.ok(S.eu.L.every((x) => x.t.length <= 601 && Array.isArray(x.unde)));
  S.eu.cale = "data/users/eu/despre-mine";
  assert.doesNotMatch(euHtml(), /<img/);
  euPune({ randuri: 5 });
  assert.deepEqual(S.eu.L, []);
});

test("un rând pus de două ori rămâne unul, iar altul pus de pe alt ecran nu se pierde", async () => {
  let doc = { randuri: [rand("Pus de pe telefon.")] };
  S.db = {
    doc: (p) => ({
      get: async () => ({ exists: !!doc, data: () => doc, p }),
      set: async (v) => (doc = structuredClone(v)),
    }),
  };
  S.eu.cale = "data/users/eu/despre-mine";
  await euAdauga("Fără emoji.");
  await euAdauga("fara emoji");
  assert.deepEqual(
    doc.randuri.map((x) => x.t),
    ["Pus de pe telefon.", "fara emoji"],
  );
  await euScoate("Pus de pe telefon.");
  assert.deepEqual(
    doc.randuri.map((x) => x.t),
    ["fara emoji"],
  );
});

test("două lucruri ținute minte deodată se scriu amândouă", async () => {
  let doc = null;
  const pauza = () => new Promise((r) => setTimeout(r, 10));
  S.db = {
    doc: () => ({
      get: async () => (await pauza(), { exists: !!doc, data: () => doc }),
      set: async (v) => (await pauza(), (doc = structuredClone(v))),
    }),
  };
  S.eu.cale = "data/users/eu/despre-mine";
  await Promise.all([euAdauga("Fără emoji."), euAdauga("Răspunsuri scurte.")]);
  assert.deepEqual(
    doc.randuri.map((x) => x.t),
    ["Fără emoji.", "Răspunsuri scurte."],
  );
});

test("unde nu se poate păstra, spune", async () => {
  await assert.rejects(euAdauga("ceva"), (e) => /nu am unde/.test(e.message));
  assert.equal(euHtml(), "");
});
