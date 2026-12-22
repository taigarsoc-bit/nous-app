import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { after, describe, it } from "node:test";
import { catiTrebuie, douaProportii, impreuna } from "../cifre.mjs";
import { acelasiOm, alCui } from "../git.mjs";
import { fromPage } from "../../laborator/construieste.mjs";
import { peScurt } from "../inceput.mjs";
import { dinArgumente, invata } from "../invata.mjs";
import {
  VALORI,
  citeste,
  contraziceri,
  deCombinat,
  deFolosit,
  deTestat,
  parPeDos,
  parse,
  plafon,
  rezultat,
  temeApropiate,
  verifica,
} from "../invatat.mjs";
import { verificaLegile } from "../legi.mjs";
import { cautaPrivat, cuvintePrivate, listaPrivata } from "../privat.mjs";
import { cate } from "../simplu.mjs";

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
  text: "Ce am făcut și ce a ieșit.",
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
    assert.equal(max({ la: "nu-se-stie" }), "ipoteza", "omul n-a spus la ce a mers mai bine");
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
    // Cifrele ținute ascunse nu pot fi verificate de celălalt.
    assert.equal(test("privat").max, "semn");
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
    assert.match(greseli(nota({ text: "De ce." })), /două-trei propoziții/);
    assert.match(greseli(nota({ dovada: "test-propriu", stare: "ipoteza" })), /trebuie „rezultat”/);
    assert.match(
      greseli(
        nota({ dovada: "test-propriu", la: "vizualizari", rezultat: "A 9 din 90 | B 5 din 90" }),
      ),
      /câți din câți/,
    );
    assert.equal(greseli(nota({ dovada: "masuratori", la: "vizualizari", stare: "semn" })), "");
    assert.equal(greseli(nota({ dovada: "test-propriu", rezultat: "privat" })), "");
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
  it("mai precis bate mai general, dacă dovada e cel puțin la fel de bună", () => {
    const ieftin = { sens: "strica", cand: "produs sub 50 de lei" };
    assert.equal(cert({}, ieftin)[0].exceptie.id, "b");
    assert.equal(cert(ieftin, {})[0].exceptie.id, "a");
    assert.equal(cert({}, { ...ieftin, stare: "regula" })[0].exceptie.id, "b");
    // Un semn cu condiție nu răstoarnă o regulă.
    const [slaba] = cert({ stare: "regula" }, ieftin);
    assert.equal(slaba.exceptie, null);
    assert.equal(slaba.castiga.id, "a");
    assert.equal(cert({ cand: "produs scump" }, ieftin).length, 0);
  });
  it("legea și regula platformei nu au excepții, orice cifre ar ieși", () => {
    const lege = {
      sens: "strica",
      stare: "regula",
      dovada: "lege",
      sursa: "https://exemplu.ro/lege",
      citit: "2026-12-20",
    };
    const test = {
      stare: "regula",
      dovada: "test-propriu",
      rezultat: "A 120 din 2000 | B 70 din 2000",
      cifre: "publice",
      cand: "produs sub 50 de lei",
    };
    const [unul] = cert(lege, test);
    assert.equal(unul.castiga.id, "a");
    assert.equal(unul.exceptie, null);
    const cuDecizie = [{ intre: "a, b", hotarare: "raman-amandoua" }];
    assert.equal(cert(lege, test, cuDecizie).length, 1, "nici o hotărâre nu trece peste lege");
    assert.match(
      greseli(nota({ id: "a", ...lege }), nota({ id: "b", ...test })),
      /b\.md: SE BATE CU O LEGE/,
    );
    assert.equal(
      greseli(
        nota({ id: "a", ...lege }),
        nota({ id: "b", ...test, stare: "retras", motiv: "e interzis" }),
      ),
      "",
    );
  });
  it("un truc interzis nu se scrie ca ajutor, iar o regulă din lege nu se scrie ca piedică", () => {
    const cu = (campuri) =>
      verifica(
        { config, segmente, invataturi: [nota(campuri)], decizii: [] },
        {
          azi: "2026-12-22",
          cunoscute: {
            "lege:cost-ascuns": "interzis",
            "reclama:r19": "obligatoriu",
            "reclama:r4": true,
          },
        },
      ).greseli.join();
    assert.match(cu({ tema: "lege:cost-ascuns" }), /truc interzis/);
    assert.equal(cu({ tema: "lege:cost-ascuns", sens: "strica" }), "");
    assert.match(cu({ tema: "reclama:r19", sens: "strica" }), /vine din lege/);
    assert.equal(cu({ tema: "reclama:r19" }), "");
    assert.equal(cu({ tema: "reclama:r4", sens: "strica" }), "");
  });
  it("ce a fost înlocuit nu se mai folosește, iar o dovadă slabă nu înlocuiește una bună", () => {
    const date = (...note) => ({ config, segmente, invataturi: note, decizii: [] });
    const [veche, noua] = [nota({ id: "a" }), nota({ id: "b", sens: "strica", inlocuieste: "a" })];
    assert.deepEqual(
      deFolosit(date(veche, noua), "reclame").map(({ id }) => id),
      ["b"],
    );
    assert.match(
      greseli(
        { ...veche, stare: "regula", dovada: "studiu", statut: "tine", sursa: "Popa, 2001" },
        noua,
      ),
      /dovadă mai bună/,
    );
  });
  it("până vin cifrele, cele două părți ale unui test nu sunt nici regulă, nici semn", () => {
    const date = {
      config,
      segmente,
      invataturi: [
        nota({ id: "a" }),
        nota({ id: "b", sens: "strica" }),
        nota({ id: "c", tema: "alta" }),
      ],
      decizii: [{ intre: "a, b", hotarare: "se-testeaza" }],
    };
    assert.deepEqual(
      deFolosit(date, "reclame").map(({ id }) => id),
      ["c"],
    );
    assert.deepEqual(
      deTestat(date, "reclame").map(({ id }) => id),
      ["a", "b"],
    );
  });
  it("cele la fel de sigure nu opresc nimic și nu cer nimănui să aleagă: se combină", () => {
    const date = (...note) => ({ config, segmente, invataturi: note, decizii: [] });
    const [a, b] = [nota({ id: "a" }), nota({ id: "b", sens: "strica" })];
    assert.equal(greseli(a, b), "");
    const [grupa, ...altele] = deCombinat(date(a, b));
    assert.deepEqual([grupa.note.map(({ id }) => id), grupa.peDos, altele], [["a", "b"], true, []]);
    assert.match(
      verifica(date(a, b), { azi: "2026-12-22" }).atentii.join(),
      /DE COMBINAT[^]*nu-l pune pe om să aleagă/,
    );
    // Până sunt combinate, niciuna nu e folosită ca adevărată.
    assert.deepEqual(deFolosit(date(a, b), "reclame"), []);
    assert.equal(deTestat(date(a, b), "reclame").length, 2);
    // Dacă o condiție le desparte deja sau una are dovada mai bună, nu e nimic de combinat.
    assert.deepEqual(deCombinat(date(a, { ...b, cand: "iarna" })), []);
    assert.deepEqual(deCombinat(date(nota({ ...a, stare: "regula" }), b)), []);
  });
  it("una combinată le cuprinde pe amândouă, le ia locul și crește cu ce se mai învață", () => {
    const [a, b] = [nota({ id: "a" }), nota({ id: "b", sens: "strica" })];
    const c = nota({
      id: "c",
      sens: "depinde",
      cand: "ajută la produse sub 50 de lei; strică peste 500 de lei",
      dovada: "combinata",
      combina: "a, b",
    });
    const date = (...note) => ({ config, segmente, invataturi: note, decizii: [] });
    assert.equal(greseli(a, b, c), "");
    assert.deepEqual(deCombinat(date(a, b, c)), []);
    assert.deepEqual(
      deFolosit(date(a, b, c), "reclame").map(({ id }) => id),
      ["c"],
    );
    assert.deepEqual(deTestat(date(a, b, c), "reclame"), []);
    // Ce mai învață cineva despre același lucru se adaugă la ea, nu stă alături.
    const d = nota({ id: "d", titlu: "Merge și la cadouri" });
    assert.deepEqual(
      deCombinat(date(a, b, c, d))[0].note.map(({ id }) => id),
      ["c", "d"],
    );
    // Nu poate fi mai sigură decât cele din care vine și nu poate amesteca legea cu excepții.
    assert.match(greseli(a, b, { ...c, stare: "regula" }), /cel mult „semn”: vine din celelalte/);
    assert.match(greseli(a, b, { ...c, cand: "iarna" }), /scrie în „cand” amândouă părțile/);
    assert.match(greseli(a, { ...c, combina: "a" }), /cel puțin două învățături/);
    assert.match(greseli(a, { ...b, la: "clic" }, c), /nu e despre „comanda”/);
    const lege = nota({
      id: "b",
      dovada: "lege",
      stare: "regula",
      sursa: "https://legislatie.just.ro",
      citit: "2026-12-20",
      sens: "strica",
    });
    assert.match(greseli(a, lege, c), /nu se combină cu o excepție/);
  });
  it("două care spun același lucru se combină și ele, dacă nu sunt un test și repetarea lui", () => {
    const date = (...note) => ({ config, segmente, invataturi: note, decizii: [] });
    const [a, b] = [nota({ id: "a" }), nota({ id: "b", titlu: "Altfel spus" })];
    assert.equal(deCombinat(date(a, b))[0].peDos, false);
    assert.equal(deFolosit(date(a, b), "reclame").length, 2, "până atunci se folosesc amândouă");
    assert.deepEqual(deCombinat(date(a, { ...b, repeta: "a" })), []);
    assert.deepEqual(deCombinat(date(a, { ...b, la: "clic" })), []);
  });
  it("teme scrise altfel, dar care spun același lucru", () => {
    assert.deepEqual(
      temeApropiate("pret-cu-livrare", ["transport-in-pret", "poza-mare", "lege:ancorare"]),
      ["transport-in-pret"],
    );
    const note = (b) => ({
      segmente,
      invataturi: [
        nota({ id: "a", tema: "reducere-in-titlu", titlu: "Reducerea în titlu aduce comenzi" }),
        nota({ id: "b", tema: "promotie-anuntata-sus", sens: "strica", titlu: "Alt titlu", ...b }),
      ],
    });
    assert.equal(parPeDos(note({ tema: "titlu-cu-promotie" })).length, 1);
    assert.equal(parPeDos(note({ titlu: "Promoția pusă în titlu strică comenzile" })).length, 1);
    assert.equal(parPeDos(note()).length, 0);
    assert.equal(parPeDos(note({ tema: "titlu-cu-promotie", sens: "ajuta" })).length, 0);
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

describe("scrierea unei învățături", () => {
  const base = fs.mkdtempSync(path.join(os.tmpdir(), "nous-invata-"));
  after(() => fs.rmSync(base, { recursive: true, force: true }));
  fs.mkdirSync(path.join(base, "invatat"));
  fs.writeFileSync(path.join(base, "invatat/segmente.json"), JSON.stringify(config));
  const test = {
    dosar: "reclame",
    tema: "titlu-cu-problema",
    titlu: "Titlul care spune problema aduce comenzi",
    sens: "ajuta",
    la: "comanda",
    stare: "semn",
    dovada: "test-propriu",
    rezultat: "A 41 din 2100 | B 25 din 2080",
    text: "Au rulat în aceleași 14 zile. Repetăm.",
  };
  it("cifrele unui test se scriu doar după ce omul a spus că pot fi publice", () => {
    const oprit = invata(test, { base });
    assert.match(oprit.greseli.join(), /--cifre-publice[\s\S]*--rezultat privat și --stare semn/);
    assert.ok(!oprit.scris);
    const slab = invata(
      { ...test, rezultat: "A 5 din 100 | B 4 din 100", stare: "ipoteza" },
      { base },
    );
    assert.match(slab.greseli.join(), /--stare ipoteza/);
    const ascuns = invata({ ...test, rezultat: "privat" }, { base });
    assert.ok(ascuns.scris);
    assert.doesNotMatch(fs.readFileSync(path.join(base, ascuns.fisier), "utf8"), /\d din \d/);
  });
  it("cifrele nu scapă nici prin vorbe, iar acordul rămâne scris în fișier", () => {
    const vorbe = {
      ...test,
      rezultat: "privat",
      text: "A a adus 41 de comenzi din 2.100 de oameni.",
    };
    assert.match(invata(vorbe, { base }).greseli.join(), /„41 de comenzi”[^]*doar direcția/);
    const mici = {
      dovada: "masuratori",
      rezultat: undefined,
      text: "Clipul a făcut 48.300 de vizualizări.",
    };
    assert.match(invata({ ...test, ...mici }, { base }).greseli.join(), /48\.300 de vizualizari/);
    const bun = invata({ ...test, cifrePublice: true, proba: true }, { base });
    assert.deepEqual(bun.greseli, []);
    assert.match(bun.continut, /\ncifre: publice\n/);
  });
  it("când spune pe dos, se scrie oricum și spune cu ce se combină", () => {
    const acasa = fs.mkdtempSync(path.join(os.tmpdir(), "nous-hotarare-"));
    try {
      fs.mkdirSync(path.join(acasa, "invatat"));
      fs.writeFileSync(path.join(acasa, "invatat/segmente.json"), JSON.stringify(config));
      const una = {
        dosar: "reclame",
        tema: "pret-in-poza",
        titlu: "Prețul în poză ajută",
        sens: "ajuta",
        la: "comanda",
        stare: "semn",
        dovada: "practica",
        text: "Am văzut de trei ori că merge.",
      };
      const alta = { ...una, titlu: "Prețul în poză strică", sens: "strica" };
      const veche = invata(una, { base: acasa });
      const aDoua = invata(alta, { base: acasa });
      assert.deepEqual(aDoua.greseli, []);
      assert.deepEqual(
        aDoua.combinat.note.map(({ fisier }) => fisier).sort(),
        [veche.fisier, aDoua.fisier].sort(),
      );
      assert.equal(
        invata(alta, { base: acasa }).fisier,
        aDoua.fisier,
        "același nume la a doua încercare",
      );
      const una_ = invata(
        {
          ...una,
          titlu: "Prețul în poză depinde de cât costă produsul",
          sens: "depinde",
          cand: "ajută sub 50 de lei; strică peste 500 de lei",
          dovada: "combinata",
          combina: `${veche.fisier}, ${aDoua.fisier}`,
        },
        { base: acasa },
      );
      assert.deepEqual([una_.greseli, una_.combinat], [[], undefined]);
      assert.deepEqual(
        deFolosit(citeste(acasa), "reclame").map(({ sens }) => sens),
        ["depinde"],
      );
      fs.rmSync(path.join(acasa, una_.fisier));
      // O hotărâre se poate lua în continuare, dacă omul chiar vrea.
      assert.match(
        invata({ ...alta, hotarare: "se-testeaza" }, { base: acasa }).greseli.join(),
        /--motiv/,
      );
      const r = invata(
        { ...alta, hotarare: "se-testeaza", motiv: "Nu știm încă. Le punem față în față." },
        { base: acasa },
      );
      assert.deepEqual(r.greseli, []);
      assert.equal(r.hotarari.length, 1);
      const date = citeste(acasa);
      assert.equal(date.decizii[0].hotarare, "se-testeaza");
      assert.deepEqual(verifica(date).greseli, []);
      assert.deepEqual(deFolosit(date, "reclame"), []);
      assert.equal(deTestat(date, "reclame").length, 2);
      // Numele merge scris și cu drumul lui, cum îl arată uneltele.
      const noua = invata(
        {
          ...alta,
          titlu: "Prețul în poză strică la mobilă",
          inlocuieste: veche.fisier,
          proba: true,
        },
        { base: acasa },
      );
      assert.match(
        noua.continut,
        new RegExp(`inlocuieste: ${path.basename(veche.fisier, ".md")}\\n`),
      );
    } finally {
      fs.rmSync(acasa, { recursive: true, force: true });
    }
  });
  it("spune când o diferență mare vine din prea puține comenzi și arată ce seamănă", () => {
    const { cifrePublice, ...restul } = dinArgumente(["reclame", "--cifre-publice", "--proba"]);
    assert.ok(cifrePublice && restul.proba);
    const r = invata({ ...test, tema: "problema-in-titlu", cifrePublice, proba: true }, { base });
    assert.deepEqual(r.greseli, []);
    assert.match(r.atentii.join(), /62% scoasă din numai 66 de rezultate/);
    assert.equal(r.asemanatoare.length, 1);
    assert.ok(!r.scris);
  });
});

describe("restul", () => {
  it("numără pe românește", () => {
    const n = (x) => cate(x, "fișier", "fișiere");
    assert.deepEqual(
      [0, 1, 2, 19, 20, 100, 101, 119, 120].map(n),
      "0 fișiere|1 fișier|2 fișiere|19 fișiere|20 de fișiere|100 de fișiere|101 fișiere|119 fișiere|120 de fișiere".split(
        "|",
      ),
    );
  });
  it("fiecare scop are un nume pe înțeles, și în unelte, și în pagină", () => {
    const { INV_LA } = fromPage(["INV_LA"]);
    assert.deepEqual(Object.keys(INV_LA).sort(), [...VALORI.la].sort());
    for (const la of VALORI.la) assert.doesNotMatch(peScurt(nota({ la })), /undefined/, la);
  });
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
    assert.ok(acelasiOm("clipuri", "filme", config));
    assert.ok(!acelasiOm("clipuri", "reclame", config));
  });
  it("vede ce e privat, dar nu se sperie de texte obișnuite", () => {
    for (const rau of [
      "scrie-mi la ion.popa@exemplu.ro",
      "ion.popa (at) gmail.com",
      "ana.client at gmail.com",
      "noreply@magazinulmeu.ro",
      "https://claude.ai/artifact/AbCdEf123456",
      "https://docs.google.com/document/d/1AbCdEfGhIjKlMnOpQrStUvWxYz/edit",
      "https://www.canva.com/design/DAFabcdefgh/view",
      "sk-ant-api03-nu-e-o-cheie",
      // Scrise pe bucăți: întregi, GitHub le-ar lua drept chei adevărate și ar opri urcarea.
      ["shpat", "0123456789abcdef".repeat(2)].join("_"),
      ["sk", "live", "abcdefghijklmnop"].join("_"),
      "parola: Magazin2026!",
      "sună la 0722 123 456",
      "Sună la 0722 123 456.",
      "+40.722.123.456",
      "(0722) 123 456",
      "0249 123 456",
      "+39 333 123 4567",
      "RO49 AAAA 1B31 0075 9384 0000",
      "CNP 1960512450010",
      "/home/ion/clipuri",
      "C:\\Users\\Ion\\Desktop",
      "sesiunea 5398281b-0a1b-4c2d-8e3f-0123456789ab",
    ])
      assert.equal(cautaPrivat(rau).length, 1, rau);
    for (const bun of [
      "Legea 363/2007, art. 6",
      "A 1200 din 40000",
      "vezi https://claude.ai/code/session_1",
      "https://claude.ai/settings/connectors",
      "prețul de 0,79 lei",
      "doi oameni din 07 martie 2026",
      "[ghidul](https://exemplu.ro/document/5398281b-0a1b-4c2d-8e3f-0123456789ab)",
      "Co-Authored-By: Un agent <noreply@anthropic.com>",
      "12345+ion@users.noreply.github.com",
      "om 2 <om2@nous.invalid>",
      "James Clear, ISBN 0735211299",
      "logo@2x.png",
      "git@github.com:taigarsoc-bit/nous-app.git",
      '<a href="/home/deco/">',
      "tel. 0722 000 000, pus ca exemplu",
      "p = 0.234567891",
      "doi 10.1177/0022243719845000",
      "parola: [de completat]",
    ])
      assert.deepEqual(cautaPrivat(bun), [], bun);
    assert.equal(cautaPrivat("Reclama pentru Casa Verde e gata", ["casa verde"]).length, 1);
    assert.equal(cautaPrivat("O casă are ușa verde", ["casa verde"]).length, 0);
  });
  it("numele se văd la orice caz, în orice ordine, lipite într-un site sau într-un cont", () => {
    const lista = ["Casa Lalelei", "Maria Pop", "Ștefan Brânzănescu"];
    for (const rau of [
      "Pagina casalalelei.ro merge bine.",
      "@casalalelei",
      "#CasaLalelei",
      "clienta Casei Lalelei",
      "Mariei Pop i-a plăcut",
      "Brânzănescu Ștefan",
      "BRÂNZĂNESCU a scris",
    ])
      assert.equal(cautaPrivat(rau, lista).length, 1, rau);
    for (const bun of ["O casă plină de lalele", "Marii maeștri pop", "Ștefan cel Mare"])
      assert.deepEqual(cautaPrivat(bun, lista), [], bun);
  });
  it("lista de nume se citește oricum ar fi salvată, iar un prenume singur nu se caută", () => {
    const acasa = fs.mkdtempSync(path.join(os.tmpdir(), "nous-lista-"));
    try {
      fs.mkdirSync(path.join(acasa, "invatat"));
      assert.equal(cuvintePrivate(acasa), null);
      const scrie = (nume, continut) =>
        fs.writeFileSync(path.join(acasa, "invatat", nume), continut);
      scrie(".privat.txt", Buffer.from("\uFEFFclient: Ștefan Brânzănescu\r\nDan\r\n", "utf16le"));
      assert.deepEqual(cuvintePrivate(acasa), ["Ștefan Brânzănescu"]);
      assert.deepEqual(listaPrivata(acasa).preaScurte, ["Dan"]);
      fs.rmSync(path.join(acasa, "invatat/.privat.txt"));
      scrie(".privat", "# niciunul, nici mâine\n");
      assert.deepEqual(cuvintePrivate(acasa), []);
    } finally {
      fs.rmSync(acasa, { recursive: true, force: true });
    }
  });
});
