// Regulile numărate pentru reclame, produse și pagini. Toate textele sunt inventate.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { fromPage } from "../construieste.mjs";

const { checkAd, R_META, R_KINDS, R_JUDGE, R_FOR, R_CONFIRM, contrastOf, moneyNum, newInAd } =
  fromPage([
    "checkAd",
    "R_META",
    "R_KINDS",
    "R_JUDGE",
    "R_FOR",
    "R_CONFIRM",
    "contrastOf",
    "moneyNum",
    "newInAd",
  ]);
const run = (o, look) =>
  Object.fromEntries(checkAd({ kind: "postare", ...o }, look).res.map((rule) => [rule.id, rule]));
const text = (value, more = {}) => run({ text: value, ...more });
const passes = (id, value, more) => {
  const rule = text(value, more)[id];
  assert.ok(rule.ok && !rule.na, `${id} trebuia să treacă la „${value}”: ${rule.detail}`);
};
const fails = (id, value, more) => {
  const rule = text(value, more)[id];
  assert.ok(!rule.ok, `${id} trebuia să pice la „${value}”: ${rule.detail}`);
};
const skips = (id, value, more) => {
  const rule = text(value, more)[id];
  assert.ok(rule.na, `${id} nu trebuia să se aplice la „${value}”: ${rule.detail}`);
};
const DA = {
  pret: true,
  termen: true,
  stoc: true,
  recenzii: true,
  dovezi: true,
  oameni: true,
  pagina: true,
  eticheta: true,
};

describe("regulile pentru reclame, ca listă", () => {
  it("fiecare are nume, dovadă, sursă și explicație, iar cele judecate au întrebare", () => {
    for (const [id, rule] of Object.entries(R_META)) {
      for (const field of ["name", "ev", "src", "why", "fix"])
        assert.ok(rule[field]?.length > 3, `${id}.${field}`);
      assert.match(rule.ev, /^(lege|regulă de platformă|studiu|practică|orientare)$/, id);
      assert.equal(!!rule.q, rule.by === "judecat", `${id}: întrebarea`);
      assert.ok(
        rule.la.every((kind) => R_KINDS.some(([name]) => name === kind)),
        id,
      );
    }
    assert.ok(R_JUDGE.length > 10);
  });
  it("legile și regulile platformelor au linkul deschis și ziua în care au fost citite", () => {
    for (const [id, rule] of Object.entries(R_META)) {
      const scrisa = /^(lege|regulă de platformă)$/.test(rule.ev);
      assert.equal(/^https:\/\//.test(rule.link ?? ""), scrisa, `${id}: linkul`);
      assert.equal(/^\d{4}-\d{2}-\d{2}$/.test(rule.citit ?? ""), scrisa, `${id}: ziua`);
      if (rule.stop) assert.ok(scrisa, `${id} oprește publicarea fără o lege sau o platformă`);
    }
  });
  it("fiecare fel de material are destule reguli, și niciuna care nu i se potrivește", () => {
    for (const [kind] of R_KINDS) assert.ok(R_FOR(kind).length >= 6, kind);
    assert.ok(!R_FOR("poza-produs").includes("r13"));
    assert.ok(!R_FOR("reclama-text").includes("r3"));
    assert.deepEqual(run({ kind: "poza-produs", confirm: DA }).r34?.ok, true);
    assert.ok(Object.values(R_CONFIRM).every((line) => line.length > 20));
  });
});

describe("prețul și oferta", () => {
  it("prețul nu se cere în privat", () => {
    fails("r19", "Rucsac de oraș, 20 de litri. Preț în privat.");
    fails("r19", "Detalii și preț în mesaj.");
    passes("r19", "Rucsac de oraș, 20 de litri. 149 de lei, livrare 19 lei.");
    fails("r19", "Rucsac de oraș, 20 de litri. 149 lei.");
    skips("r19", "Rucsac de oraș, 20 de litri, cu buzunar pentru laptop.");
  });
  it("prețul tăiat nu poate fi mai mare decât cel mai mic din ultimele 30 de zile", () => {
    const cutPrice = (price, confirm) => ({ price, confirm });
    fails("r20", "Reducere la rucsacuri.");
    fails(
      "r20",
      "Acum 119 lei în loc de 199 lei.",
      cutPrice({ now: "119", old: "199", min30: "149" }),
    );
    passes(
      "r20",
      "Acum 119 lei în loc de 149 lei.",
      cutPrice({ now: "119", old: "149", min30: "149" }),
    );
    fails("r20", "Acum 119 lei în loc de 149 lei.", cutPrice({ now: "119", old: "149" }));
    passes(
      "r20",
      "Acum 119 lei în loc de 149 lei.",
      cutPrice({ now: "119", old: "149" }, { pret: true }),
    );
    skips("r20", "Rucsac de oraș, 149 lei.");
  });
  it("procentul scris se verifică", () => {
    const price = { now: "119", old: "149", min30: "149" };
    fails("r21", "−40% la rucsac. Acum 119 lei în loc de 149 lei.", { price });
    passes("r21", "−20% la rucsac. Acum 119 lei în loc de 149 lei.", { price });
    fails("r21", "Reduceri de până la 70% la tot magazinul.", { price });
    fails("r21", "Reducere 30% la rucsacuri.");
  });
  it("graba și stocul cer dată, număr și confirmare", () => {
    fails("r22", "Doar azi, 119 lei!");
    fails("r22", "Oferta se termină duminică, 28 decembrie, ora 23.");
    passes("r22", "Oferta se termină duminică, 28 decembrie, ora 23.", { confirm: DA });
    skips("r22", "Rucsac de oraș, 149 lei.");
    fails("r23", "Ultimele bucăți!", { confirm: DA });
    fails("r23", "Mai sunt 7 bucăți.");
    passes("r23", "Mai sunt 7 bucăți.", { confirm: DA });
    skips("r23", "Rucsac de oraș, în trei culori.");
  });
  it("rata și abonamentul spun tot", () => {
    fails("r25", "Telefonul e al tău cu doar 49 lei/lună.");
    passes("r25", "49 lei/lună, 24 de rate, dobândă 0. În total 1.176 lei.");
    skips("r25", "Rucsac de oraș, 149 lei.");
    fails("r26", "Abonament la cafea, 59 lei.");
    passes("r26", "Abonament la cafea, 59 lei pe lună. Îl oprești oricând din cont.");
    skips("r26", "Cafea boabe, 59 lei.");
  });
  it("citește sumele scrise în feluri diferite", () => {
    assert.equal(moneyNum("1.299,90"), 1299.9);
    assert.equal(moneyNum("1299.90"), 1299.9);
    assert.equal(moneyNum("1.299"), 1299);
    assert.equal(moneyNum("49"), 49);
    assert.equal(moneyNum(""), null);
  });
});

describe("nu strigă degeaba", () => {
  /* texte cinstite care au fost oprite pe nedrept de o variantă mai veche a regulilor */
  const curate = {
    "livrare spusă altfel":
      "Pâine cu maia, 800 de grame, 18 lei. Livrăm în oraș cu 10 lei. Comandă până la ora 18.",
    "curs, fără livrare":
      "Curs de înot, 10 ședințe, 650 de lei. Începem pe 12 ianuarie. Scrie-ne pentru un loc.",
    "reducerea oboselii":
      "Magneziul contribuie la reducerea oboselii. 60 de capsule, 49 de lei, livrare 15 lei. Vezi ingredientele pe site.",
    zgomot: "Căști cu reducere de zgomot, 299 lei, livrare inclusă. Comandă de pe site.",
    "ulei pentru lemn":
      "Ulei de in: tratează masa o dată pe an și apa nu mai intră. 45 lei, livrare 19 lei. Comandă de pe site.",
    "termen de valabilitate":
      "Iaurt de casă, expiră la 10 zile de la preparare. 12 lei. Vino la magazin.",
    "stele de hotel": "Hotel de 3 stele la munte, 320 lei pe noapte. Rezervă pe site.",
    "plată lunară la un serviciu":
      "Îți facem contabilitatea. 250 de lei pe lună, oprești când vrei. Programează o discuție.",
    "nu rata nu e o rată":
      "Nu rata filmul de diseară, la ora 20. Intrarea 25 lei. Rezervă pe site.",
    "culoarea verde": "Canapea verde, durabilă, 1.899 lei, livrare inclusă. Vezi culorile pe site.",
  };
  for (const [nume, value] of Object.entries(curate))
    it(nume, () => {
      const stop = Object.values(text(value)).filter((rule) => !rule.ok && !rule.asks);
      assert.deepEqual(
        stop.map((rule) => `${rule.id}: ${rule.detail}`),
        [],
      );
    });
  it("ce nu poate ști se întreabă, nu se socotește greșit", () => {
    const redus = text("Cizme la 199 lei în loc de 249 lei, livrare 20 lei. Comandă de pe site.");
    assert.equal(redus.r20.asks, "pret");
    assert.match(redus.r20.detail, /249 lei/);
    assert.match(redus.r21.detail, /economie de 50 lei/);
    const grabit = text("Doar până pe 28 decembrie. Mai sunt 7 bucăți. Comandă de pe site.");
    assert.equal(grabit.r23.asks, "stoc");
    assert.equal(text("Oferta expiră pe 28 decembrie, ora 23.").r22.asks, "termen");
    for (const rule of Object.values(redus)) assert.ok(!rule.asks || !rule.stop);
  });
});

describe("momeala de reacții", () => {
  it("premiul sau prețul pentru o reacție oprește; o întrebare adevărată trece", () => {
    fails("r45", "Dă like, distribuie și etichetează 3 prieteni ca să câștigi un rucsac!");
    assert.ok(text("Distribuie și câștigi un rucsac.").r45.stop);
    fails("r45", "Scrie INFO în comentarii.");
    assert.ok(!text("Scrie INFO în comentarii.").r45.stop);
    skips("r45", "Ce culoare v-ar folosi mai mult?");
    // „premium” nu e un premiu.
    assert.ok(!text("Rucsac premium. Lasă o părere în comentarii.").r45.stop);
  });
});

describe("vorbele", () => {
  it("laudele goale se numără, faptele nu", () => {
    fails("r12", "Un rucsac premium, incredibil, de vis și absolut superb.");
    passes(
      "r12",
      "Un rucsac din poliester de 600D, 20 de litri, cu buzunar pentru laptop de 15 inch.",
    );
  });
  it("o singură cerere", () => {
    passes("r13", "Rucsac de 20 de litri, 149 lei. Comandă de pe site.");
    passes(
      "r13",
      "Intră în el un laptop de 15 inch și intră pe mână ca o mănușă. Comandă de pe site.",
    );
    passes("r13", "Intră pe casaverde.ro și alege culoarea.");
    fails("r13", "Comandă acum, dă follow și scrie în comentarii ce culoare vrei.");
    fails("r13", "Rucsac de 20 de litri, 149 lei.");
  });
  it("propozițiile lungi pică", () => {
    fails(
      "r14",
      "Acest rucsac a fost gândit pentru oamenii care merg în fiecare zi la birou și au nevoie de un loc pentru laptop, pentru haine de schimb, pentru mâncare și pentru toate lucrurile mici care altfel se pierd prin geantă atunci când te grăbești.",
    );
    passes("r14", "Laptopul are locul lui. Hainele de sală, pe al lor. Nu se mai amestecă nimic.");
  });
  it("sănătate: ce nu e voie la suplimente și cosmetice", () => {
    for (const bad of [
      "Ceaiul care vindecă gastrita.",
      "Tratează durerile de genunchi.",
      "Slăbești 7 kg în 10 zile.",
      "Elimină toxinele din corp.",
      "Fără efecte secundare.",
    ])
      fails("r28", bad);
    for (const good of [
      "Ceai de mentă, 20 de plicuri.",
      "Cremă de mâini cu glicerină, 75 ml.",
      "Tratament pentru lemn, exterior.",
    ])
      passes("r28", good);
  });
  it("nu presupune nimic despre om", () => {
    for (const bad of [
      "Ești gras? Avem soluția.",
      "Ai datorii?",
      "Te lupți cu acneea?",
      "Suferi de diabet?",
      "Te doare spatele? Avem scaunul potrivit.",
      "Te dor genunchii când urci scările?",
      "Ai mereu dureri de cap?",
      "Suferi de insomnie?",
    ])
      fails("r32", bad);
    for (const good of [
      "Ai o cameră mică? Masa se pliază.",
      "Cremă pentru pielea uscată.",
      "Ai drum lung de făcut?",
      "Te doare să arunci pâinea? Cutia o ține proaspătă trei zile.",
      "Scaun cu suport pentru spate, reglabil.",
    ])
      passes("r32", good);
  });
  it("nota spune din câte recenzii vine", () => {
    for (const bad of ["Notă 4,9 din 5!", "★ 4,8", "Rucsac de 5 stele", "Nota medie 4,7"])
      fails("r46", bad);
    for (const good of ["4,8 din 5, din 212 recenzii", "★ 4,8 (1.204 păreri)"]) passes("r46", good);
    for (const other of [
      "Hotel de 3 stele la munte.",
      "2 din 5 clienți revin.",
      "Rucsac de 20 de litri.",
    ])
      skips("r46", other);
    skips("r29", "Hotel de 3 stele la munte.");
  });
  it("recenziile cer confirmare, iar pe pagină și felul în care se verifică", () => {
    fails("r29", "4,8 din 5 stele, după 312 recenzii.");
    passes("r29", "4,8 din 5 stele, după 312 recenzii.", { confirm: DA });
    fails("r29", "4,8 din 5 stele, după 312 recenzii.", { kind: "pagina-produs", confirm: DA });
    passes("r29", "4,8 din 5 stele, după 312 recenzii. Doar clienții care au cumpărat pot scrie.", {
      kind: "pagina-produs",
      confirm: DA,
    });
  });
});

describe("ce s-a schimbat în lege și pe platforme", () => {
  it("„eco” trece doar cu un fapt lângă el", () => {
    fails("r40", "Rucsac ecologic, prietenos cu mediul.");
    fails("r40", "Livrare neutră climatic, compensăm emisiile.");
    passes("r40", "Ambalaj biodegradabil, certificat FSC.");
    passes("r40", "Rucsac sustenabil: pânza e 100% din sticle reciclate.");
    skips("r40", "Rucsac verde, durabil, pentru munte.");
    skips("r40", "Economisești timp dimineața.");
  });
  it("majusculele și semnele puse ca să strige", () => {
    fails("r42", "REDUCERI MARI la rucsacuri. Comandă de pe site.");
    fails("r42", "Avem rucsacuri noi!!!");
    fails("r42", "0fertă nouă la rucsacuri");
    passes("r42", "Rucsacul LUMO are 20 de litri. Scrie la info@example.com. Cod VARA20.");
    passes("r42", "Rucsac CASA VERDE, 20 de litri.", { what: "rucsacuri CASA VERDE" });
  });
  it("ce știe doar omul se confirmă, nu se presupune", () => {
    for (const [id, key] of [
      ["r34", "eticheta"],
      ["r38", "oameni"],
      ["r39", "pagina"],
    ]) {
      fails(id, "Rucsac de oraș.");
      assert.equal(text("Rucsac de oraș.")[id].asks, key);
      passes(id, "Rucsac de oraș.", { confirm: DA });
      assert.ok(R_CONFIRM[key]);
    }
    assert.equal(text("Rucsac.", { kind: "reclama-text" }).r38, undefined);
  });
});

describe("textul de pe imagine, după ce l-a citit Claude", () => {
  const look = (items) => run({ kind: "reclama-imagine", text: "Rucsac." }, items);
  it("mărimea, contrastul și câte cuvinte sunt", () => {
    const good = look([
      { t: "Laptopul are locul lui", h: 4.5, fg: "#111111", bg: "#ffffff", main: true },
    ]);
    for (const id of ["r3", "r4", "r5"])
      assert.ok(good[id].ok && !good[id].na, `${id}: ${good[id].detail}`);
    const bad = look([
      { t: "Laptopul are locul lui", h: 2.8, fg: "#ffffff", bg: "#ffcc00", main: true },
      {
        t: "ofertă valabilă la comenzi de peste 300 de lei, doar online",
        h: 1.2,
        fg: "#999999",
        bg: "#aaaaaa",
      },
    ]);
    for (const id of ["r3", "r4", "r5"]) assert.ok(!bad[id].ok, `${id}: ${bad[id].detail}`);
    assert.match(bad.r3.detail, /1,2%/);
  });
  it("fără text pe imagine nu se aplică; necitit înseamnă necunoscut, nu trecut", () => {
    assert.ok(look([]).r3.na);
    assert.equal(run({ kind: "reclama-imagine", text: "Rucsac." }).r3, undefined);
  });
  it("contrastul e cel din standardul WCAG", () => {
    assert.equal(Math.round(contrastOf("#000000", "#ffffff")), 21);
    assert.ok(Math.abs(contrastOf("#777777", "#ffffff") - 4.48) < 0.01);
    assert.equal(contrastOf("roșu", "#ffffff"), null);
  });
});

describe("paginile", () => {
  const page = `Rucsac de oraș, 20 de litri
149 lei. Livrare prin curier 19 lei, ajunge în 2-3 zile.
Din poliester de 600D, impermeabil. Măsoară 45 x 30 x 15 cm și cântărește 700 g.
Potrivit pentru cei care merg la birou cu laptop de 15 inch.
Pachetul conține rucsacul și husa de ploaie.
Se spală cu mâna, la 30 de grade. Garanție 24 de luni.
Retur în 14 zile, transportul îl plătești tu, banii vin în cel mult 14 zile.
Exemplu Magazin S.R.L., CUI RO12345678, Strada Lalelelor nr. 4. Telefon 0212 345 678, email contact@example.com`;
  it("o pagină de produs întreagă trece", () => {
    const rules = run({ kind: "pagina-produs", text: page, confirm: DA });
    for (const id of ["r18", "r19", "r35", "r36"])
      assert.ok(rules[id].ok, `${id}: ${rules[id].detail}`);
  });
  it("fără livrare, retur, fapte și firmă, pică și spune ce lipsește", () => {
    const rules = run({
      kind: "pagina-produs",
      text: "Rucsac premium de cea mai bună calitate. 149 lei.\nTermeni și condiții",
    });
    for (const id of ["r18", "r19", "r35", "r36"]) assert.ok(!rules[id].ok, id);
    assert.match(rules.r36.detail, /livrarea, returul/);
    assert.match(rules.r35.detail, /telefonul, emailul/);
    /* fără subsol nu se poate spune că lipsesc: se cere textul, nu se oprește publicarea */
    const fara = run({ kind: "pagina-produs", text: "Rucsac de oraș. 149 lei." }).r35;
    assert.equal(fara.asks, "subsol");
    assert.ok(!fara.stop);
  });
});

describe("ce cere legea pe o pagină", () => {
  const subsol =
    "Retrageți-vă din contract aici. Garanția legală e de 2 ani. SAL. Protecția consumatorilor: anpc.ro. Producător: Atelier Exemplu, Strada Morii 3, atelier@example.com.";
  it("vede ce lipsește, ce e vechi și spune că pictogramele nu se citesc din text", () => {
    passes("r43", subsol, { kind: "pagina-produs" });
    const gol = text("Rucsac de oraș. Termeni și condiții.", { kind: "pagina-produs" }).r43;
    assert.match(gol.detail, /anpc\.ro.*pictograma SAL.*producătorul.*verifică pe pagină/);
    assert.ok(!gol.stop, "textul lipit poate fi incomplet, deci nu oprește publicarea");
    assert.equal(text("Rucsac de oraș.", { kind: "pagina-produs" }).r43.asks, "subsol");
    const acasa = text("Bun venit. Termeni și condiții.", { kind: "pagina-acasa" }).r43;
    assert.doesNotMatch(acasa.detail, /producător/);
    const vechi = text(`${subsol} https://ec.europa.eu/consumers/odr`, { kind: "pagina-acasa" });
    assert.match(vechi.r43.detail, /scoate linkul/);
  });
});

describe("textul rescris nu are voie să inventeze", () => {
  const given = { what: "Rucsac de oraș, 20 de litri", text: "Rucsac de 149 lei. Livrare 19 lei." };
  it("vede cifre, superlative, grabă și sănătate care nu erau", () => {
    assert.equal(
      newInAd(given, "Rucsac de 20 de litri, la 149 lei, cu livrare de 19 lei.").any,
      false,
    );
    assert.deepEqual(newInAd(given, "Peste 5.000 de clienți îl poartă.").nums, [5000]);
    assert.ok(newInAd(given, "Cel mai bun rucsac din oraș.").claims.length);
    assert.ok(newInAd(given, "Doar azi, la 149 lei.").push.length);
    assert.ok(newInAd(given, "Tratează durerile de spate.").health.length);
  });
});
