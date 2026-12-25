// Ce lecții ajung la Claude când sunt sute: cele sigure, cele care schimbă mult și cele care vorbesc despre materialul de acum.
import assert from "node:assert/strict";
import { after, test } from "node:test";
import { home } from "./acasa.mjs";

const { INV_CATE, invatatAlese, invatatPrompt, punLectii } = home;
const lectie = (titlu, more = {}) => ({
  titlu,
  tema: titlu.toLowerCase().replace(/[^a-z]+/g, "-"),
  sens: "ajuta",
  la: "tinere",
  unde: ["clip"],
  stare: "semn",
  ...more,
});
const multe = Array.from({ length: 200 }, (_, i) =>
  lectie(
    `Un lucru oarecare despre ${"abcdefghij"[i % 10]}${"klmnopqrst"[(i / 10) | 0]}xyz la clip`,
    {
      tema: `oarecare-${i}`,
      importanta: 1 + (i % 3),
    },
  ),
);
after(() => punLectii([]));

test("câteva zeci, nu sute", () => {
  punLectii(multe);
  assert.equal(invatatAlese(["clip"]).length, INV_CATE);
  assert.ok(new Blob([invatatPrompt("clip")]).size < 6000);
  assert.equal(invatatPrompt("film"), "");
});

test("regula și ce schimbă mult vin înaintea celorlalte", () => {
  punLectii([
    ...multe,
    lectie("Regula mare", { stare: "regula" }),
    lectie("Schimbă tot", { importanta: 5 }),
  ]);
  const T = invatatAlese(["clip"], "", 5).map((x) => x.titlu);
  assert.equal(T[0], "Regula mare");
  assert.ok(T.includes("Schimbă tot"));
});

test("cea care vorbește despre material trece înaintea uneia la fel de bune", () => {
  punLectii([
    ...multe,
    lectie("Aluatul care crește se filmează de aproape", { importanta: 2 }),
    lectie("Motocicleta se aude înainte să se vadă", { importanta: 2 }),
  ]);
  const T = invatatAlese(["clip"], "Punem aluatul la dospit și filmăm cum crește", 10).map(
    (x) => x.titlu,
  );
  assert.ok(T.includes("Aluatul care crește se filmează de aproape"));
  assert.ok(!T.includes("Motocicleta se aude înainte să se vadă"));
});

test("cel mult două despre aceeași temă", () => {
  punLectii(Array.from({ length: 9 }, (_, i) => lectie(`Finalul ${i}`, { tema: "final" })));
  assert.equal(invatatAlese(["clip"]).length, 2);
});

test("un semn mărunt care nu pomenește nimic din material nu ocupă locul degeaba", () => {
  punLectii([
    ...multe,
    lectie("Aluatul crescut se vede de aproape", { importanta: 2 }),
    lectie("Coșul gol se vede", { importanta: 4 }),
    lectie("Regula cu pisica", { stare: "regula", importanta: 1 }),
  ]);
  const T = invatatAlese(["clip"], "Punem aluatul la dospit").map((x) => x.titlu);
  assert.deepEqual(T, [
    "Regula cu pisica",
    "Aluatul crescut se vede de aproape",
    "Coșul gol se vede",
  ]);
});

test("un material lung sau gol nu strică alegerea", () => {
  punLectii(multe);
  assert.deepEqual(invatatAlese(["clip"], "cuvânt ".repeat(60000)), []);
  assert.equal(invatatAlese(["clip"], "akxyz blxyz ".repeat(9000)).length, 2);
  assert.equal(invatatAlese(["clip"], null).length, INV_CATE);
  punLectii([]);
  assert.deepEqual(invatatAlese(["clip"], "ceva"), []);
});
