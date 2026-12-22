import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { catiTrebuie, douaProportii, impreuna } from "../cifre.mjs";
import { alCui } from "../git.mjs";
import {
  citeste,
  contraziceri,
  parse,
  plafon,
  rezultat,
  temeApropiate,
  verifica,
} from "../invatat.mjs";
import { verificaLegile } from "../legi.mjs";
import { cautaPrivat } from "../privat.mjs";

const { config, segmente } = citeste();
const nota = (campuri = {}) => ({
  id: campuri.id ?? "a",
  fisier: `invatat/reclame/${campuri.id ?? "a"}.md`,
  segment: "reclame",
  titlu: "Ceva",
  tema: "ceva",
  sens: "ajuta",
  la: "comanda",
  stare: "semn",
  dovada: "practica",
  data: "2026-12-01",
  text: "De ce.",
  ...campuri,
});
const greseli = (...note) =>
  verifica({ config, segmente, invataturi: note, decizii: [] }, { azi: "2026-12-22" }).greseli.join(
    "\n",
  );

describe("cât de sus poate sta o învățătură", () => {
  const max = (campuri) => plafon(nota(campuri)).max;
  it("legea, platforma și studiile care țin pot fi reguli; cartea, practica și comparațiile, nu", () => {
    assert.equal(max({ dovada: "lege" }), "regula");
    assert.equal(max({ dovada: "platforma" }), "regula");
    assert.equal(max({ dovada: "studiu", statut: "tine" }), "regula");
    assert.equal(max({ dovada: "studiu", statut: "mic" }), "semn");
    assert.equal(max({ dovada: "studiu", statut: "contestat" }), "ipoteza");
    assert.equal(max({ dovada: "studiu", statut: "mort" }), "ipoteza");
    assert.equal(max({ dovada: "studiu", statut: "mort", sens: "nu-conteaza" }), "regula");
    for (const dovada of ["carte", "practica", "masuratori"]) assert.equal(max({ dovada }), "semn");
  });
  it("un test propriu urcă doar cât îl lasă cifrele", () => {
    const test = (rezultat, altele) =>
      plafon(nota({ dovada: "test-propriu", rezultat, ...altele }));
    assert.equal(test("A 90 din 1500 | B 45 din 1500").max, "regula");
    assert.equal(test("A 55 din 1180 | B 36 din 1200").max, "semn");
    assert.equal(test("A 5 din 100 | B 4 din 100").max, "ipoteza");
    // Puțini oameni care au cumpărat: diferența pare mare, dar tot semn rămâne.
    assert.equal(test("A 20 din 200 | B 5 din 200").max, "semn");
    assert.equal(test("A 36 din 1200 | B 55 din 1180").max, null);
    assert.match(test("A 36 din 1200 | B 55 din 1180").de, /pe dos/);
    assert.equal(test("ceva fără cifre").max, "ipoteza");
    // Cine compară zece lucruri deodată găsește și din întâmplare unul „mare”.
    assert.equal(test("A 90 din 1500 | B 45 din 1500", { comparatii: "500" }).max, "semn");
  });
  it("„nu contează” cere un test mare", () => {
    const test = (rezultat) =>
      plafon(nota({ dovada: "test-propriu", sens: "nu-conteaza", rezultat })).max;
    assert.equal(test("A 50 din 1000 | B 51 din 1000"), "ipoteza");
    assert.equal(test("A 5000 din 100000 | B 5010 din 100000"), "regula");
  });
  it("două teste mici, în aceeași direcție, se adună", () => {
    const prima = nota({
      id: "p",
      dovada: "test-propriu",
      rezultat: "A 55 din 1180 | B 36 din 1200",
    });
    const aDoua = nota({
      id: "d",
      dovada: "test-propriu",
      rezultat: "A 60 din 1200 | B 38 din 1200",
      repeta: "p",
    });
    assert.equal(plafon(aDoua, [prima, aDoua]).max, "regula");
    assert.equal(plafon({ ...aDoua, repeta: "" }, [prima, aDoua]).max, "semn");
    assert.equal(plafon({ ...aDoua, la: "clic" }, [prima, aDoua]).max, "semn");
  });
});

describe("verificarea învățăturilor", () => {
  it("prinde câmpuri lipsă, valori greșite, date din viitor și stări prea sus", () => {
    assert.equal(greseli(nota()), "");
    assert.match(greseli(nota({ sens: "" })), /lipsește „sens”/);
    assert.match(greseli(nota({ la: "vânzări" })), /nu se poate; alege din/);
    assert.match(greseli(nota({ data: "2027-01-01" })), /viitor/);
    assert.match(greseli(nota({ stare: "regula" })), /cel mult „semn”/);
    assert.match(greseli(nota({ tema: "Prețul mare" })), /litere mici/);
    assert.match(greseli(nota({ culoare: "roșu" })), /nu cunosc câmpul/);
    assert.match(greseli(nota({ dovada: "lege", sursa: "legea aia" })), /link https/);
    assert.match(greseli(nota({ dovada: "carte", sursa: "O carte" })), /pagina/);
    assert.match(greseli(nota({ stare: "retras" })), /motiv/);
    assert.match(greseli(nota({ text: "x".repeat(3001) })), /bucăți din cărți/);
    assert.match(greseli(nota(), nota()), /același nume/);
  });
  it("o lege citită demult se citește din nou", () => {
    const veche = nota({ dovada: "lege", sursa: "https://exemplu.ro/lege", citit: "2026-01-01" });
    const { greseli: rele, atentii } = verifica(
      { config, segmente, invataturi: [veche], decizii: [] },
      { azi: "2026-12-22" },
    );
    assert.deepEqual(rele, []);
    assert.match(atentii.join(), /deschide din nou pagina/);
  });
  it("cunoaște legile și regulile după nume", () => {
    const cu = (tema) =>
      verifica(
        { config, segmente, invataturi: [nota({ tema })], decizii: [] },
        { azi: "2026-12-22", cunoscute: { "lege:ancorare": true } },
      ).greseli.join();
    assert.equal(cu("lege:ancorare"), "");
    assert.match(cu("lege:inventata"), /nu există/);
  });
  it("fișierul se citește strict", () => {
    assert.match(parse("fără câmpuri").gresit, /între două rânduri/);
    assert.match(parse("---\ntitlu: a\ntitlu: b\n---\n").gresit, /de două ori/);
    assert.deepEqual(
      rezultat("A 1.200 din 30.000 | B 7 din 9").map((x) => x.facut),
      [1200, 7],
    );
  });
});

describe("contrazicerile", () => {
  const cert = (a, b, decizii = []) =>
    contraziceri({
      segmente,
      decizii,
      invataturi: [nota({ id: "a", ...a }), nota({ id: "b", ...b })],
    });
  it("aceeași temă, același scop, același loc, sensuri diferite", () => {
    assert.equal(cert({}, { sens: "strica" }).length, 1);
    assert.equal(cert({}, { sens: "strica", la: "clic" }).length, 0);
    assert.equal(cert({ unde: "poza-produs" }, { sens: "strica", unde: "pagina-acasa" }).length, 0);
    assert.equal(cert({ segment: "clipuri" }, { sens: "strica" }).length, 0);
    assert.equal(cert({ segment: "general" }, { sens: "strica" }).length, 1);
    assert.equal(cert({}, { sens: "strica", stare: "ipoteza" }).length, 0);
    assert.equal(cert({}, { sens: "strica", inlocuieste: "a" }).length, 0);
  });
  it("regula câștigă în fața semnului", () => {
    const [unul] = cert({ stare: "regula" }, { sens: "strica" });
    assert.equal(unul.castiga.id, "a");
  });
  it("teme scrise altfel, dar care spun același lucru", () => {
    assert.deepEqual(temeApropiate("pret-cu-livrare", ["livrare-in-pret", "poza-mare"]), [
      "livrare-in-pret",
    ]);
  });
});

describe("legile din atlas", () => {
  const lege = (id, altele = {}) => ({
    id,
    title: id,
    kicker: "k",
    summary: "s",
    mechanism: "m",
    evidence: "e",
    recognize: "r",
    design: "d",
    refuse: "f",
    limits: "l",
    protocols: [{ cite: "Popa, 2001", status: "ține" }],
    st: "ține",
    ...altele,
  });
  it("nu dispar și nu-și schimbă statutul fără explicație", () => {
    const inainte = [lege("una"), lege("doua")];
    assert.deepEqual(verificaLegile(inainte, [], inainte), []);
    assert.match(verificaLegile([lege("una")], [], inainte).join(), /doua a dispărut/);
    const mort = lege("una", { st: "mort" });
    assert.match(
      verificaLegile([mort, lege("doua")], [], inainte).join(),
      /de la „ține” la „mort”/,
    );
    assert.deepEqual(
      verificaLegile([mort, lege("doua")], [{ tema: "lege:una", text: "De ce." }], inainte),
      [],
    );
  });
  it("același studiu cu statute diferite cere o hotărâre", () => {
    const legi = [
      lege("una"),
      lege("doua", { protocols: [{ cite: "Popa, 2001", status: "mic" }] }),
    ];
    assert.match(verificaLegile(legi, []).join(), /SE BAT CAP ÎN CAP/);
    assert.deepEqual(
      verificaLegile(legi, [{ tema: "studiu:popa-2001", intre: "lege:una, lege:doua" }]),
      [],
    );
  });
});

describe("restul", () => {
  it("cifrele se potrivesc cu tabelele cunoscute", () => {
    const test = douaProportii({ facut: 36, vazut: 1200 }, { facut: 55, vazut: 1180 });
    assert.ok(Math.abs(test.p - 0.034621) < 1e-4);
    assert.ok(Math.abs(impreuna([{ z: 1.96 }, { z: 1.96 }]).p - 0.005575) < 1e-4);
    assert.equal(catiTrebuie(0.02, 0.5), 3826);
  });
  it("știe al cui e un fișier", () => {
    assert.equal(alCui("laborator/pagina/reclame/text.js", config), "reclame");
    assert.equal(alCui("laborator/pagina/comun/baza.js", config), "comun");
    assert.equal(alCui("invatat/general/x.md", config), "comun");
    assert.equal(alCui("unelte/gata.mjs", config), "amandoi");
    assert.equal(alCui("src/lib/nous/data/part1.ts", config), "comun");
  });
  it("vede ce e privat, dar nu se sperie de texte obișnuite", () => {
    for (const rau of [
      "scrie-mi la ion.popa@exemplu.ro",
      "https://claude.ai/artifact/AbCdEf123456",
      "sk-ant-api03-nu-e-o-cheie",
      "sună la 0722 123 456",
      "/home/ion/clipuri",
      "sesiunea 5398281b-0a1b-4c2d-8e3f-0123456789ab",
    ])
      assert.equal(cautaPrivat(rau).length, 1, rau);
    for (const bun of [
      "Legea 363/2007, art. 6",
      "A 1200 din 40000",
      "vezi https://claude.ai/code/session_1",
      "prețul de 0,79 lei",
      "doi oameni din 07 martie 2026",
      "[ghidul](https://exemplu.ro/document/5398281b-0a1b-4c2d-8e3f-0123456789ab)",
    ])
      assert.deepEqual(cautaPrivat(bun), [], bun);
    assert.equal(cautaPrivat("Reclama pentru Casa Verde e gata", ["casa verde"]).length, 1);
    assert.equal(cautaPrivat("O casă are ușa verde", ["casa verde"]).length, 0);
  });
});
