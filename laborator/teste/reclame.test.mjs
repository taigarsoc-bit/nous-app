// Regulile numărate pentru reclame, produse și pagini. Toate textele sunt inventate.
import "./ziua.mjs";
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { fromPage } from "../construieste.mjs";

const {
  checkAd,
  R_META,
  R_KINDS,
  R_JUDGE,
  R_FOR,
  R_CONFIRM,
  contrastOf,
  moneyNum,
  newInAd,
  adBrought,
} = fromPage([
  "checkAd",
  "R_META",
  "R_KINDS",
  "R_JUDGE",
  "R_FOR",
  "R_CONFIRM",
  "contrastOf",
  "moneyNum",
  "newInAd",
  "adBrought",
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
      // bad: la ce e de reparat, regula apare cu numele greșelii, nu cu numele ei bun.
      for (const field of ["name", "bad", "ev", "src", "why", "fix"])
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
  it("oferta a cărei dată a trecut iese întreagă, chiar dacă omul confirmase termenul", () => {
    /* azi e 22 decembrie 2026: vezi ziua.mjs */
    for (const value of [
      "Reducere 20% la genți până pe 10 decembrie.",
      "−20% la genți.\nPână pe 10 decembrie.",
      "Oferta e valabilă 5–10 decembrie. Comandă de pe site.",
      "Cod VARA10, expiră pe 31.08. Comandă de pe site.",
      "Black Friday: −30%, valabil 27–29 noiembrie.",
      "Preț redus până pe 21.12.2026.",
      "Promoția de iarnă, 1–20 decembrie: cizme 149 lei.",
      "Reduceri intre 1 si 20 decembrie la cizme",
    ]) {
      fails("r22", value, { confirm: DA });
      assert.match(text(value).r22.detail, /^oferta s-a terminat pe \d+ \p{L}+: .*sau pune data/u);
    }
    /* data poate sta doar în formular */
    fails("r22", "Geantă, 119 lei în loc de 149 lei.", { price: { end: "10 dec., ora 23" } });
    for (const value of [
      "Reducere 20% la genți până pe 10 ianuarie.",
      "Reducere 20% până pe 22 decembrie.",
      "Reducere din 5 decembrie până pe 5 ianuarie.",
      "Prețul 12.05 lei e valabil până pe 24.12.",
      "Reducerea a ținut până pe 10 decembrie. Acum costă 149 de lei.",
      "Reducere la haine, până la 10 noi modele pe zi.",
      "Comenzile puse până pe 20 decembrie ajung înainte de Crăciun.",
      "Cu reducere. Lucrăm până la ora 20.10.",
      /* aici se termină livrarea sau programul, nu oferta */
      "Livrăm până pe 20 decembrie. Reducere 10% la globuri.",
      "Reducere 10% la globuri. Comenzile puse până pe 20 decembrie au ajuns.",
      "Promoție 20 decembrie – 10 ianuarie: cizme 149 lei.",
    ])
      assert.doesNotMatch(text(value).r22.detail, /s-a terminat/, value);
    skips("r22", "Geantă, 149 lei.", { price: { end: "10 dec." } });
    skips("r22", "Reducerea a ținut până pe 10 decembrie. Acum costă 149 de lei.");
  });
  it("la „130 pe 170 cm”, fiecare măsură e a lui; alta e o cifră nouă", () => {
    const o = { kind: "reclama-text", text: "Pătură din lână, 130 pe 170 cm. 189 lei." };
    assert.deepEqual(newInAd(o, "Lată de 130 cm, 130 × 170 cm în total.").nums, []);
    assert.deepEqual(newInAd(o, "Lată de 150 cm.").nums, [150]);
  });
  it("plata amânată nu e o rată: se cere doar să știe omul că are condiții", () => {
    for (const value of [
      "Rucsac, 149 lei. Plătești în 30 de zile.",
      "Îl plătești mai târziu.",
      "Plătești în 30 de zile, fără dobândă.",
      "Cumperi acum, plătești luna viitoare.",
      "Plateste in 30 de zile.",
    ]) {
      const { r25 } = text(value);
      assert.ok(!r25.ok && !r25.stop, value);
      assert.match(r25.detail, /se face o verificare/);
      assert.doesNotMatch(r25.detail, /dobând|rate/);
    }
    passes("r25", "Rucsac, 149 lei. Plătești mai târziu. Vezi condițiile.");
    skips("r25", "Rucsac, 149 lei. Plătești la livrare.");
    fails("r25", "Rucsac, 149 lei. Plătești în 3 rate.");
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
    assert.equal(moneyNum("119,9"), 119.9);
    assert.equal(moneyNum("4,8"), 4.8);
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
    assert.match(redus.r20.detail, /249 de lei/);
    assert.match(redus.r21.detail, /economie de 50 de lei/);
    const grabit = text("Doar până pe 28 decembrie. Mai sunt 7 bucăți. Comandă de pe site.");
    assert.equal(grabit.r23.asks, "stoc");
    for (const limita of ["Oferta expiră", "Oferta ține până", "Preț valabil până"])
      assert.equal(text(`${limita} pe 28 decembrie, ora 23.`).r22.asks, "termen", limita);
    for (const alta of [
      "Reduceri de până la 30% la rucsacuri.",
      "Ofertă nouă. Vezi până în ce zi ține.",
    ])
      assert.ok(text(alta).r22.na, alta);
    for (const rule of Object.values(redus)) assert.ok(!rule.asks || !rule.stop);
  });
});

describe("greșeli găsite pe texte adevărate", () => {
  const page = (value, more) => run({ kind: "pagina-produs", text: value, ...more });
  it("sănătatea: boala și trupul, la orice formă a cuvântului; vasele nu sunt trup", () => {
    for (const bad of [
      "Ceaiul previne gripa.",
      "Previne răceala.",
      "Reduce colesterolul.",
      "Capsulele topesc grăsimea.",
      "Calmează durerile de spate.",
      "Reduce tensiunea.",
      "Combate insomnia.",
      "Curăță ficatul.",
      "Te scapă de migrene.",
    ])
      assert.ok(text(bad).r28.stop && !text(bad).r28.ok, bad);
    for (const good of [
      "Transformator care reduce tensiunea de la 220 la 12 volți.",
      "Detergentul topește grăsimea de pe aragaz.",
      "Covorul previne alunecarea.",
      "Căștile reduc zgomotul din birou.",
      "Filtrul reduce praful și alergenii din aer.",
      "Crema reduce aspectul ridurilor.",
    ])
      passes("r28", good);
  });
  it("graba: și cea spusă altfel, dar nu programul, vârsta sau numărul de oameni", () => {
    for (const bad of [
      "Prețul crește de mâine.",
      "De mâine revine la preț întreg.",
      "Mai ai 3 ore să prinzi reducerea.",
      "Oferta dispare la miezul nopții.",
      "Înscrierile se închid mâine.",
      "Ofertă valabilă 24 de ore.",
      "Acum ori niciodată.",
      "Ultima zi de reduceri!",
      "Ultimele 24 de ore!",
      "Reduceri doar în weekend.",
    ])
      assert.ok(text(bad).r22.stop && !text(bad).r22.ok, bad);
    for (const good of [
      "Deschis doar în weekend, între 10 și 18.",
      "Brunch doar în weekend.",
      "Lucrăm numai azi până la 14.",
      "Prețul pentru copii până la 12 ani e 50 lei.",
      "Oferte pentru grupuri de până la 20 de persoane.",
      "În ultima zi de festival, concertul e gratuit.",
      "Cursul începe pe 5 februarie și se încheie pe 12 martie.",
      "Prețul crește cu mărimea ramei.",
      "Mai sunt 3 zile până la Crăciun.",
    ])
      skips("r22", good);
  });
  it("stocul: locuri și cantități, dar nu culori sau pași", () => {
    for (const bad of ["Locuri limitate!", "Cantitate limitată.", "Mai sunt puține locuri."])
      fails("r23", bad, { confirm: DA });
    for (const one of ["Au mai rămas 3 locuri.", "Doar 2 camere rămase.", "Locuri limitate: 12."])
      passes("r23", one, { confirm: DA });
    for (const good of ["Mai avem 2 culori: verde și bej.", "Mai ai 2 pași până la rezervare."])
      skips("r23", good);
  });
  it("prețul pe lună e o rată doar la un lucru care rămâne al tău", () => {
    for (const good of [
      "Program de facturare, 29 lei pe lună, renunți oricând.",
      "Grădiniță, 1.900 lei pe lună, masă inclusă.",
      "Hosting pentru site, 15 lei pe lună.",
      "Chirie 1.200 lei pe lună, apartament cu 2 camere.",
    ])
      skips("r25", good);
    fails("r25", "24 de rate de 49 lei pe lună.");
    fails("r25", "Frigiderul, la 89 lei pe lună.");
    skips("r26", "Grădiniță, 1.900 lei pe lună, masă inclusă.");
    // Cum se oprește un program e un sfat, nu o oprire; la un abonament numit așa, oprește.
    const program = text("Hosting pentru site, 15 lei pe lună.").r26;
    assert.ok(!program.ok && !program.stop);
    assert.ok(text("Abonament la cafea, 59 lei pe lună.").r26.stop);
  });
  it("reducerea: nu „pe șolduri”, nu „secretele sale”, nu „reducerea timpului de gătit”", () => {
    for (const good of [
      "Rochie lejeră pe șolduri. 189 lei, livrare 19 lei.",
      "Rochie lejera pe solduri, 189 lei, livrare 19 lei.",
      "Rețetele bunicii și secretele sale, 45 lei, livrare 15 lei.",
      "Oală sub presiune: reducerea timpului de gătit la jumătate.",
    ])
      skips("r20", good);
    for (const bad of [
      "SALE la rochii!",
      "Solduri de iarnă, până la 50%.",
      "Reducerea săptămânii: rucsacul.",
      "Reducerea prețurilor la tot magazinul.",
    ])
      assert.ok(!text(bad).r20.na, bad);
  });
  it("pagina de produs: prețul livrării și ziua în care ajunge sunt două lucruri", () => {
    const fara = "Covor\n1.290 lei\nLivrare în 3 zile. Retur în 14 zile.";
    assert.match(page(fara).r19.detail, /cât costă livrarea/);
    assert.ok(page(fara).r36.ok);
    const cana = page("Cană\n49 lei\nLivrare 15 lei. Retur în 14 zile.");
    assert.ok(cana.r19.ok);
    assert.match(cana.r36.detail, /ziua în care ajunge.*câte zile/);
    const bun =
      "Covor\n1.290 lei\nPrimești covorul și un suport.\nLivrare 30 lei, ajunge în 3 zile. Retur în 14 zile.";
    for (const id of ["r19", "r36"]) assert.ok(page(bun)[id].ok, id);
    const randuri = page("Lampă\n199 lei\nLivrare\n19 lei\nAjunge în\n2 zile\nRetur în 14 zile");
    for (const id of ["r19", "r36"]) assert.ok(randuri[id].ok, `pe rânduri: ${id}`);
    assert.ok(page("Lampă\n199 lei + 19 lei livrare\nAjunge mâine. Retur în 14 zile.").r19.ok);
  });
  it("ziua în care ajunge comanda e chiar mai bună decât „în 2–3 zile”; programul curierului nu ajunge", () => {
    const r36 = (livrarea) => page(`Geantă\n149 lei\n${livrarea}\nRetur în 14 zile.`).r36;
    for (const da of [
      "Livrare 15 lei, ajunge vineri, 8 ianuarie.",
      "Livrare 15 lei, ajunge vineri.",
      "Livrare 15 lei. Ajunge pe 08.01.",
      "Livrarea costă 15 lei și primești coletul luni.",
      "Livrare 15 lei. Curierul vine joi.",
      "Livrare 15 lei, ajunge înainte de Crăciun.",
    ])
      assert.ok(r36(da).ok, da);
    for (const nu of [
      "Livrare 15 lei.",
      "Livrare 15.10 lei.",
      "Livrăm de luni până vineri, 15 lei.",
      "Curier luni–vineri, 15 lei.",
      "Livrare 15 lei. Garanție 24 de luni.",
      "Livrare 15 lei, preț valabil până pe 8 ianuarie.",
    ])
      assert.ok(!r36(nu).ok, nu);
  });
  it("două prețuri lipite pe pagină sunt un preț tăiat, deci se întreabă de cele 30 de zile", () => {
    const geaca = page("Geacă\n199,00 lei 149,00 lei\nAdaugă în coș");
    assert.equal(geaca.r20.asks, "pret");
    assert.match(geaca.r21.detail, /economie de 50 de lei/);
    assert.ok(page("Geacă\n149 lei 19 lei livrare").r20.na);
    assert.ok(page("Geacă\n149 lei\nLivrare 19 lei").r20.na);
  });
  it("cine vinde: firmă și adresă adevărate, scrise și pe scurt", () => {
    const home = (value) => run({ kind: "pagina-acasa", text: value }).r35;
    const cine = (adresa) =>
      `Lumânări din ceară.\nAlbina SRL, CUI RO12345678, ${adresa}, tel. 0722 000 000, contact@example.com`;
    for (const adresa of [
      "str. Lungă 5, Bistrița",
      "Aleea Florilor 2",
      "Piața Unirii 3",
      "bd. Eroilor 10",
      "satul Vale, comuna Deal",
      "Bobâlna nr. 57",
      "Cluj-Napoca, Memorandumului 21",
      "Bdul Unirii 45",
      "sat Runcu, com. Săliște",
    ])
      assert.ok(home(cine(adresa)).ok, adresa);
    const lipsa = home(
      "Suntem nr. 1 în cadouri. Nu știi cui să dai un cadou?\nContact: 0722 000 000, comenzi@example.com",
    );
    assert.match(lipsa.detail, /numele firmei și codul ei, adresa/);
    for (const vorba of ["Ești sătul de saltele tari?", "E o problemă comună."])
      assert.match(home(`${vorba}\nAlbina SRL, contact@example.com`).detail, /adresa/, vorba);
  });
  it("donația, proba și ridicarea personală sunt și ele o cerere sau un loc", () => {
    for (const one of [
      "Donează o masă pentru copiii din oraș. O masă costă 20 lei.",
      "Încearcă-l gratis 14 zile.",
      "Semnează petiția.",
      "Comandă-l de pe site și încearcă-l 30 de zile.",
      "O iei din strada Lungă 5, între 8 și 18.",
    ])
      passes("r13", one);
    passes("r19", "Donează o masă pentru copiii din oraș. O masă costă 20 lei.");
    passes("r19", "Bicicletă folosită 2 ani, 450 lei. Se ridică din centru.");
  });
  it("sumele se scriu ca în vorbire: „1 leu”, „19 lei”, „149 de lei”", () => {
    const said = (now, old) =>
      text(`Geacă, ${now} lei în loc de ${old} lei.`, { price: { now, old, min30: old } }).r21
        .detail;
    assert.match(said("49", "50"), /economie de 1 leu,/);
    assert.match(said("131", "150"), /economie de 19 lei,/);
    assert.match(said("100", "249"), /economie de 149 de lei,/);
    assert.match(said("100", "219,90"), /economie de 119,90 lei,/);
  });
});

describe("momeala de reacții", () => {
  it("un cuvânt scris la comentarii în schimbul prețului e tot momeală", () => {
    for (const tare of [
      "Lustră din sticlă. Comentează PREȚ și îți scriu.",
      "Comentează INFO și primești oferta.",
    ])
      assert.ok(text(tare).r45.stop, tare);
    for (const slab of ["Lasă un comentariu cu DA.", "Scrie DA dacă vrei și tu."]) {
      fails("r45", slab);
      assert.ok(!text(slab).r45.stop, slab);
    }
    for (const bun of [
      "Scrie-ne dacă ai întrebări.",
      "Comentează ce culoare îți place.",
      "Pixul scrie frumos dacă îl ții drept.",
      "Un specialist comentează rezultatele.",
    ])
      assert.ok(text(bun).r45.ok, bun);
  });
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
  it("o cerere spusă politicos, cu „-mi” sau ca un număr de telefon e tot o cerere", () => {
    for (const one of [
      "Trimiteți-ne în privat o poză cu scaunul.",
      "Trimite-mi un mesaj aici și vorbim când o iei.",
      "Faceți o poză scaunului și trimiteți-ne-o în privat.",
      "Trimiteți poza fotoliului în privat și întrebați cât costă.",
      "Trimite un mesaj cu satul tău.",
      "Lasă-mi un mesaj aici cu ce s-a stricat.",
      "Lăsați-ne un mesaj cu numărul dumneavoastră.",
      "Dați-ne un telefon până la 18.",
      "Întrebați-ne orice despre fotoliu.",
      "Spune-mi ce culoare vrei.",
      "Contactați-ne la 0700 000 000.",
      "Programați-vă din aplicație.",
      "Cereți o ofertă de preț.",
      "Accesați site-ul nostru.",
      "Aflați mai multe pe pagina noastră.",
      "Vedeți oferta completă aici.",
      "Descoperiți colecția de toamnă.",
      "Adăugați în coș.",
      "Treceți pe la atelier sâmbătă.",
      "Donați o masă pentru copiii din oraș.",
      "Încercați-l gratis 14 zile.",
      "Tel. 0700 000 000.",
      "Relații la telefon.",
      "Detalii în privat.",
    ])
      passes("r13", one);
    for (const none of [
      "Firma trimite coletul în două zile.",
      "Vă trimitem coletul în două zile.",
      "Dacă trimiteți coletul înapoi în 14 zile, primiți banii.",
      "Clienții ne trimit poze cu fotoliile lor.",
      "Când veniți la noi, primiți o cafea.",
      "Banii donați ajung la spital.",
      "Fotolii instalați gratuit, 450 lei.",
    ])
      fails("r13", none);
  });
  it("„vezi cum se lucrează” și „câți veniți” nu sunt a doua cerere, iar „urmăriți-ne” este", () => {
    for (const one of [
      "La cabinet stai lângă el și vezi cum se lucrează. Trimite-ne un mesaj privat.",
      "Scrieți-ne în privat ziua și câți veniți, să socotim camerele.",
      "Vezi cum funcționează.",
      "Comandați de pe site. Pentru întrebări, trimiteți-ne un mesaj.",
      "Comandă pe site. Ai întrebări? Trimite-mi un mesaj.",
    ])
      passes("r13", one);
    for (const two of ["Comandați acum și urmăriți-ne.", "Trimiteți-ne un mesaj și dați share."])
      fails("r13", two);
  });
  it("cumpărarea și locul ei sunt o singură cerere; un „urmărește-ne” pe lângă ea, nu", () => {
    for (const one of [
      "Intră pe site și comandă.",
      "Vezi rucsacul pe site.",
      "Alege-ți mărimea pe site.",
      "Comandă acum, scrie-ne pe WhatsApp.",
      "Vino să-l probezi în magazin.",
      "Te așteptăm în magazin.",
      "Pune-l în coș.",
    ])
      passes("r13", one);
    for (const two of [
      "Comandă acum și urmărește-ne.",
      "Dă share și comandă.",
      "Intră pe site, sună-ne sau vino la noi.",
    ])
      fails("r13", two);
  });
  it("cuvintele găsite se arată cum le-a scris omul, cu diacritice", () => {
    assert.match(text("Ultimele bucăți la Rucsacul de oraș!").r23.detail, /^„Ultimele bucăți”: /);
    assert.match(text("Rucsac excepțional, de cea mai bună calitate.").r12.detail, /„excepțional”/);
    assert.deepEqual(newInAd({ text: "Rucsac." }, "Clienții noștri îl recomandă.").voices, [
      "Clienții noștri",
    ]);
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

describe("„De schimbat în varianta ta” se spune doar când e cazul", () => {
  // O propoziție nevinovată care primește avertisment roșu strică încrederea în toate celelalte.
  const price = { now: "119", old: "149", min30: "149", ship: "19" };
  // Orice regulă din lege sau de pe platforme care are ceva de spus: oprește, cere un preț sau întreabă omul.
  const MEREU = ["r34", "r38", "r39"];
  const stops = (value) =>
    checkAd({ kind: "postare", text: value, ...(/119 lei/.test(value) ? { price } : {}) })
      .res.filter((rule) => !rule.ok && !rule.na && !MEREU.includes(rule.id))
      .filter((rule) => rule.stop || rule.asks || (R_META[rule.id].stop && rule.id !== "r19"))
      .map((rule) => `${rule.id}: ${rule.detail}`);
  it("tace la propoziții obișnuite dintr-un magazin", () => {
    for (const value of [
      "Ceai cu miere în loc de zahăr.",
      "Nu rata apusul: lampa se încarcă la soare.",
      "Cureaua se termină cu o cataramă de metal.",
      "Laptele expiră repede; cutia îl ține la rece.",
      "Merge și când se epuizează bateria: are și cablu.",
      "Făcută din câteva bucăți de lemn de nuc.",
      "Cureaua nu slăbește în timp.",
      "Uleiul tratează lemnul și îl ferește de apă.",
      "Alege 2 din 5 culori.",
      "⭐ Poliester de 600D\n⭐ 20 de litri",
      "Ai coșuri de rufe pline? Uscătorul ține 18 kg.",
      "Ai cheltuieli mari cu lumina? Becul consumă 9 W.",
      "Ai grăsime pe aragaz? Soluția o înmoaie în 5 minute.",
      "Ofertă valabilă în limita stocului disponibil.",
      "Tuns și spălat, 50 de lei. Te așteptăm la salon.",
      "Doar acum ai un loc pentru laptop.",
      "Mai ai o mână liberă.",
      "Ghiozdan pentru clasa a 5-a. Rezistă 10/10.",
      "Cafea proaspăt prăjită în fiecare luni.",
      "Un singur buton.",
      "Ești singurul care o folosește? Are 300 ml.",
      "Cremă pentru tenul uscat, 50 ml.",
      "Husa se vinde separat.",
      "Scade zgomotul cu 20 dB.",
      "Peria elimină scamele de pe haine.",
      "Ușor de montat: 4 șuruburi.",
      "Sapun natural, cu ulei de măsline.",
      "Lumânarea arde 40 de ore.",
      "Te lupți cu praful? Laveta îl adună.",
      "Ai o vârstă la care vrei liniște? Ceasul nu ticăie.",
      "Căști cu reducerea zgomotului, 30 de ore de muzică.",
      "Acum 119 lei în loc de 149 lei. Livrare 19 lei. 100% bumbac.",
      "Conține 70% cacao.",
      "Borcan de 300 g, fără zahăr adăugat.",
      "Se încarcă în 2 ore și ține 3 zile.",
      "Merge doar pe Android.",
      "Se livrează doar în România, 15 lei.",
      "Mai ai nevoie doar de un șurub.",
      "Ultima ta geantă de laptop.",
      "Doar 700 g.",
      "Doar 3 pași: scoți, pui, închizi.",
      "Ține până la 12 ore.",
      "Are doar două butoane.",
      "Se spală la 30 de grade.",
      "Pentru copii de 3-5 ani.",
      "Perne pentru cei care dorm pe o parte.",
      "Pahar de 250 ml, se vinde la bucată.",
      "Rezistă la -20 de grade.",
      "Set de 6 piese.",
      "Fermoarul nu se blochează.",
      "Îl pui în priză și gata.",
      "Recuperezi 20% din energie la frânare.",
      "Ambalaj din carton reciclat 100%.",
      "Garanție 24 de luni.",
      "Îl returnezi în 30 de zile, plătim noi transportul.",
      "Luni și marți suntem închiși.",
      "Cutia are 5 din 6 fețe transparente.",
      "Ai un copil mic? Colțurile sunt rotunjite.",
      "Ai drum lung? Scaunul se lasă pe spate.",
      "Ești la prima cafetieră? Are un singur buton.",
      "Lampa se stinge singură după 15 minute.",
      "Se usucă în doar 3 ore.",
      "Produs în serie mică, la Sibiu.",
      "Rama se prinde în 4 puncte.",
      "Uleiul hrănește pielea genții.",
      "Balsam pentru buze, 5 ml.",
    ])
      assert.deepEqual(stops(value), [], value);
  });
  it("vorbește la reduceri, grabă, stoc, recenzii, sănătate și preț ascuns, oricum ar fi scrise", () => {
    for (const value of [
      "Rucsac la −40%!",
      "Rucsac la –40%!",
      "Discount 30% la rucsacuri.",
      "Prețuri reduse la tot magazinul.",
      "Oferta expiră în 2 ore!",
      "Se termină azi!",
      "Reducerea se încheie duminică.",
      "Nu rata oferta!",
      "Ultimele bucăți!",
      "Au rămas doar câteva bucăți.",
      "Stocul se epuizează repede.",
      "Rating 4,8/5.",
      "★★★★★ Recomand!",
      "Slăbește 5 kg pe lună.",
      "Tratează acneea.",
      "Ești chel?",
      "Ești grasă?",
      "Doar pentru 24 de ore.",
      "Numai până la miezul nopții!",
      "50% OFF doar online.",
      "Ofertă de o zi.",
      "Preț special doar în această săptămână.",
      "Clienții spun că e cel mai bun.",
      "Vindecă tusea.",
      "Redus de la 199 la 149 lei, livrare 19 lei.",
      "-25% la toate rochiile",
      "Reduceri de până la 70%!",
      "Ofertă valabilă doar astăzi.",
      "Mai avem 3 bucăți.",
      "Oferta se încheie în curând!",
      "Grăbește-te, se dau repede!",
      "Preț în privat.",
      "Detalii și preț în mesaj privat",
      "Ai kilograme în plus? Ești obez?",
      "Suferi de anxietate?",
      "Pastila care topește grăsimea.",
      "Întărește imunitatea copilului.",
      "Fără efecte secundare.",
      "24 de rate de 49 lei pe lună.",
      "Doar 49 lei/lună!",
      "Abonament la cafea, 59 lei.",
      "Peste 1.000 de recenzii, 4,9 din 5.",
      "Clienți mulțumiți în toată țara.",
      "Ultima șansă să-l iei.",
      "Black Friday: prețuri mici.",
      "Pierzi 7 kilograme în 10 zile.",
      "Doar până duminică!",
      "Ultimele 5 perechi.",
      "17 persoane se uită acum la acest produs.",
      "Doar 24 de ore: preț mic.",
      "Stoc limitat.",
      "Te simți gras?",
      "Scapă de burtă în două săptămâni.",
    ])
      assert.ok(stops(value).length, value);
  });
  it("procentul din material nu e o reducere, dar cel umflat e", () => {
    const said = (value) => run({ text: value, price }).r21;
    assert.ok(said("Acum 119 lei în loc de 149 lei. 100% bumbac.").ok);
    assert.match(said("−35% la rucsac, acum 119 lei.").detail, /scrii −35%.*20,1%/);
    assert.match(said("Reducere de 35%, acum 119 lei.").detail, /scrii −35%/);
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
  it("la mai multe imagini, fiecare se judecă singură", () => {
    const two = look([
      { i: 1, t: "Laptopul are locul lui", h: 4.5, fg: "#111111", bg: "#ffffff", main: true },
      { i: 2, t: "Hainele de sală, pe al lor", h: 2.6, fg: "#111111", bg: "#ffffff", main: true },
      { i: 2, t: "Comandă de pe site", h: 2.4, fg: "#111111", bg: "#ffffff" },
    ]);
    // Câte 12 cuvinte încap pe fiecare, nu pe toate la un loc; mesajul prea mic de pe a doua imagine se vede.
    assert.ok(two.r5.ok, two.r5.detail);
    assert.match(two.r3.detail, /2,6%/);
    assert.ok(!two.r3.ok);
  });
  it("ce n-a putut măsura Claude rămâne neverificat, nu trecut", () => {
    const blind = look([{ t: "Laptopul are locul lui", fg: "alb", bg: "albastru", main: true }]);
    for (const id of ["r3", "r4"]) assert.ok(blind[id].un && !blind[id].ok && !blind[id].na, id);
  });
  it("contrastul e cel din standardul WCAG", () => {
    assert.equal(Math.round(contrastOf("#000000", "#ffffff")), 21);
    assert.ok(Math.abs(contrastOf("#777777", "#ffffff") - 4.48) < 0.01);
    assert.equal(contrastOf("roșu", "#ffffff"), null);
  });
});

describe("textele lungi", () => {
  // Timp de procesor, nu de ceas: pe o mașină ocupată, ceasul minte. Pragul stă departe de amândouă: acum ies câteva
  // zecimi de secundă, iar o căutare care se uită înapoi prin tot textul ține peste cinci.
  const effort = (value) => {
    const start = process.cpuUsage();
    checkAd({ kind: "pagina-produs", text: value });
    const { user, system } = process.cpuUsage(start);
    return (user + system) / 1e6;
  };
  it("o pagină mare, fără rânduri, nu blochează telefonul", () => {
    const line = "Rucsac de oraș, 20 de litri, din poliester de 600D. Laptopul stă separat. ";
    assert.ok(effort(line.repeat(1500)) < 2.5);
  });
  it("nici o imagine lipită ca text, adică un singur cuvânt nesfârșit", () => {
    assert.ok(effort("aZ09".repeat(30000)) < 2.5);
  });
  it("un rând uriaș se împarte la fel ca unul obișnuit", () => {
    const line = "Rucsac de oraș, 20 de litri. Laptopul stă separat de haine! Are 3 culori. ";
    const { sents } = checkAd({ kind: "postare", text: line.repeat(100) });
    assert.equal(sents.length, 300);
    assert.equal(new Set(sents).size, 3);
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
Exemplu Magazin S.R.L., CUI RO12345678, Strada Lalelelor nr. 4. Telefon 0212 000 000, email contact@example.com`;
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
  const given = {
    what: "Rucsac de oraș, 20 de litri, trei culori",
    text: "Rucsac din poliester de 600D. Livrare 19 lei. Garanție 24 de luni.",
    price: { now: "119", old: "149", min30: "149", ship: "19" },
  };
  const clean = (value, more) => {
    const found = newInAd({ ...given, ...more }, value);
    assert.equal(found.any, false, `„${value}”: ${adBrought(found).join("; ")}`);
  };
  const brings = (field, value, more) => {
    const found = newInAd({ ...given, ...more }, value);
    assert.ok(found[field].length, `„${value}” trebuia prins la ${field}`);
    assert.ok(adBrought(found).length);
  };
  it("lasă în pace ce a dat autorul, oricum ar fi scris", () => {
    clean("Rucsac de 20 de litri, în 3 culori, la 119 lei, cu livrare de 19 lei.");
    clean("Garanția ține 24 de luni.");
    clean("Vezi rucsacul pe Instagram.");
  });
  it("socoteala din prețurile autorului nu e o cifră nouă, dar una greșită e", () => {
    clean("Economisești 30 de lei, adică 20%. Cu livrare, 138 de lei.");
    brings("nums", "Cu livrare, 168 de lei.");
    // Reducerea se socotește din cel mai mic preț din 30 de zile, nu din cel tăiat mai mare.
    brings("nums", "Economisești 80 de lei.", {
      price: { now: "119", old: "199", min30: "149", ship: "19" },
    });
  });
  it("socoteala pe care o poate face și cititorul din text nu e o cifră nouă", () => {
    const curs = { text: "8 lecții de câte 50 de minute. 480 lei cursul.", price: { now: "480" } };
    clean("8 lecții, 480 de lei, adică 60 de lei lecția.", curs);
    // Fără cursul întreg lângă ea, omul nu știe cât plătește; iar socoteala greșită e tot o cifră nouă.
    brings("nums", "8 lecții, 60 de lei lecția.", curs);
    brings("nums", "8 lecții, 480 de lei, adică 50 de lei lecția.", { ...curs, text: "8 lecții." });
    const sapun = { text: "Preț: 18 lei. Livrare 15 lei, gratuită de la 100 lei.", price: {} };
    clean("Costă 18 lei. Cu livrare de 15 lei, 33 de lei.", sapun);
    clean("Una costă 18 lei, iar șase costă 108 lei și vin cu livrare gratuită.", sapun);
    clean("Șase bucăți de 18 lei fac 108, cu livrare gratuită.", sapun);
    clean("Una ție, una colegei: 18 lei bucata, adică 36 de lei amândouă.", sapun);
    brings("nums", "Una ție, una colegei: 18 lei bucata, adică 40 de lei amândouă.", sapun);
    clean("Una e 18 lei. Cinci bucăți: 90 de lei, plus 15 lei livrarea, adică 105 lei.", sapun);
    brings("nums", "Una e 18 lei. Cinci bucăți: 80 de lei.", sapun);
    // Cât scade un preț se socotește după legea reducerilor, nu din două prețuri puse alături.
    brings("nums", "119 lei în loc de 199. Economisești 80 de lei.", {
      price: { now: "119", old: "199", min30: "149", ship: "19" },
    });
    const carti = { text: "Pe raft sunt doar 6 cărți la 24 de copii.", price: {} };
    clean("6 cărți la 24 de copii. Dacă fiecare vrea una, 18 rămân cu mâna goală.", carti);
    clean("Sunt 24 de copii. Cu câte una de la fiecare, raftul ajunge de la 6 cărți la 30.", carti);
    clean("6 cărți la 24 de copii: o carte se împarte la patru.", carti);
    brings("nums", "6 cărți la 24 de copii: o carte se împarte la cinci.", carti);
    brings("nums", "6 cărți la 24 de copii. În grup sunt 18 familii.", carti);
    // Al doilea preț stă des fără „lei”, iar o diferență mare se vede din cele două numere de lângă ea.
    const aparat = {
      text: "Aparat de la 2.400 lei pe arcadă. Vizita: 150 lei.",
      price: { now: "150" },
    };
    clean("Aparat de la 2.400 lei sus sau jos, 4.800 ambele. Plată și lunară.", aparat);
    brings("nums", "Aparat de la 2.400 lei sus sau jos, 5.800 ambele.", aparat);
    brings("nums", "Aparat pentru ambele arcade: 4.800.", aparat);
    clean("Aparatul începe de la 2.400 lei sus și 2.400 jos, adică 4.800 în total.", aparat);
    brings("nums", "Aparatul începe de la 2.400 lei, adică 4.800 în total.", aparat);
    const break_ = { text: "212.000 km. Distribuția, schimbată la 180.000.", price: {} };
    clean("La 180.000 am schimbat distribuția. Acum are 212.000: a mers 32.000 cu ea.", break_);
    brings("nums", "La 180.000 am schimbat distribuția. Acum are 212.000: a mers 20.000.", break_);
    brings("nums", "Are 212.000 km. Distribuția are doar 32.000.", break_);
    const ora = { text: "90 de minute, din care 20 de test.", price: {} };
    clean("90 de minute: 20 de test, iar restul de 70, lucrat împreună.", ora);
    brings("nums", "90 de minute: 20 de test. Vin 70 de elevi.", ora);
    // Câte lucruri ale autorului sunt înșirate alături se vede; o durată sau un lucru nou în șir, nu.
    const sir = "mentă, fenicul, tei și coada-șoricelului",
      ceai = { text: `Ceai cu ${sir}. 20 de plicuri, 35 lei.`, price: {} };
    clean(`În cană ai patru plante: ${sir}.`, ceai);
    clean(`Ai ${sir} în același plic. Nu cauți 4 pungi prin dulap.`, ceai);
    clean(`Ai ${sir} în același plic.\nNu cauți patru pungi prin dulap.`, ceai);
    brings("nums", `Ai ${sir} în plic. Se păstrează patru ani.`, ceai);
    brings("nums", `Cinci plante: ${sir}.`, ceai);
    brings("nums", "Patru plante: mentă, fenicul, ginseng și tei.", ceai);
    brings("nums", "Patru plante alese de noi, într-un singur plic.", ceai);
    // Din două prețuri mari puse alături nu iese o economie.
    const doua = { text: "Unul costă 1.990 lei, celălalt 3.190 lei.", price: {} };
    brings("nums", "Unul: 1.990 lei. Celălalt: 3.190 lei. Economisești 1.200 lei.", doua);
    // La Google un titlu stă singur, iar prețul pe metru e în altul; în rest, trebuie să se vadă lângă total.
    const jgheab = {
      kind: "reclama-google",
      text: "Curățare jgheaburi: 12 lei metrul.",
      price: {},
    };
    clean("30 de metri: 360 de lei", jgheab);
    brings("nums", "30 de metri: 300 de lei", jgheab);
    brings("nums", "30 de metri: 360 de lei", { ...jgheab, kind: "reclama-text" });
  });
  it("vede cifre, superlative, grabă și sănătate care nu erau", () => {
    assert.deepEqual(newInAd(given, "Peste 5.000 de clienți îl poartă.").nums, [5000]);
    // Cuvintele cu cratimă și începutul unui rând nu sunt nume noi.
    const intreaba = { text: "Te-ai săturat să cauți laptopul?" };
    assert.deepEqual(
      newInAd(intreaba, "Laptopul are locul lui\nTe-ai săturat să-l cauți?").names,
      [],
    );
    assert.deepEqual(newInAd(intreaba, "Rucsacul de la Popescu.").names, ["Popescu"]);
    assert.deepEqual(newInAd(intreaba, "Livrăm în toată țara.").sure, []);
    assert.deepEqual(newInAd(intreaba, "Livrăm în 24 de ore.").sure, ["Livrăm în 24 de ore"]);
    // „Ultimele 30 de zile” e din lege, dar doar dacă omul a dat prețul acela.
    const din30 = "149 lei: cel mai mic preț din ultimele 30 de zile.";
    assert.deepEqual(newInAd({ text: "Rucsac.", price: { min30: "149" } }, din30).nums, []);
    assert.deepEqual(newInAd({ text: "Rucsac, 149 lei." }, din30).nums, [30]);
    brings("nums", "Are cinci buzunare.");
    // Câte lucruri tocmai s-au înșirat sau câte cuvinte scrie omul nu e un fapt despre produs.
    clean("Culoarea, mărimea și prețul: atât. Scrie-ne aceste patru cuvinte și gata.");
    brings("claims", "Cel mai bun rucsac din oraș.");
    // Superlativul despre cititor sau despre ai lui nu laudă ce se vinde.
    clean(
      "Dă-i-l celui mai grăbit coleg. Sau celui mai mic: cel mai mofturos coleg îl vrea pe gri.",
    );
    brings("claims", "Cel mai cerut rucsac, cel mai bun meseriaș.");
    // „Fără bani” și „gratuit” spun același lucru; un cadou în plus, nu.
    const proba = { text: "Prima dată primiți două porții de probă, fără bani.", price: {} };
    clean("Prima dată primiți două porții de probă, gratuit.", proba);
    brings("free", "Primiți două porții de probă și un desert cadou, plus un cadou.", proba);
    brings("free", "Livrare gratuită la orice comandă.", { text: "Rucsac, 119 lei.", price: {} });
    brings("push", "Doar azi, la 119 lei.");
    brings("health", "Tratează durerile de spate.");
  });
  it("nu ia drept nume prima vorbă de după un cadru și nici „de mâna ta” drept „lucrat de mână”", () => {
    const sofer = { text: "Ședințe de condus, cu instructor. Pâine cu maia." };
    clean("[se vede: strada, de la volan] Frânează instructorul.", { ...sofer, price: {} });
    brings("names", "[se vede: strada] Lângă tine stă Popescu.", { ...sofer, price: {} });
    clean("Scoți din cuptor o pâine făcută de mâna ta.", { ...sofer, price: {} });
    brings("made", "O pâine făcută de mână.", { ...sofer, price: {} });
    // „realizat manual” la autor e același lucru cu „făcut manual”; un manual de folosire nu e.
    clean("Făcut manual, din lavandă.", { text: "Săpun realizat manual, cu lavandă.", price: {} });
    brings("made", "Făcut manual.", { text: "Vine cu manual de folosire.", price: {} });
  });
  it("vede și ce stă chiar înaintea punctului", () => {
    brings("push", "La prețul ăsta, doar azi.");
    brings("claims", "Un rucsac certificat.");
  });
  it("vede clienți, păreri și nume inventate", () => {
    brings("voices", "Clienții noștri îl recomandă.");
    brings("voices", "Mii de oameni îl poartă zilnic.");
    brings("voices", "„Nu mai plec nicăieri fără rucsacul ăsta.”");
    brings("names", "Ana din Cluj îl poartă la birou.");
    clean("Apasă pe „Adaugă în coș”.");
  });
  it("întrebarea cititorului, sărbătoarea și aceeași durată spusă altfel nu sunt inventate", () => {
    clean("„Unde pun laptopul când plec la birou?” În buzunarul lui.");
    clean("Cadoul de Crăciun pentru drumul la birou.");
    clean("De 8 Martie, un rucsac în trei culori.");
    clean("Garanție 2 ani.");
    clean("Garanție 24 de luni.", { text: "Rucsac. Garanție 2 ani." });
    clean("Ajunge în 48 de ore.", { text: "Rucsac. Ajunge în 2 zile." });
    brings("nums", "Garanție 36 de luni.");
    brings("nums", "Garanție 5 ani.");
  });
  it("vede lucruri date pe gratis, garanții și însușiri inventate", () => {
    brings("free", "Livrare gratuită.");
    brings("free", "Primești o husă cadou.");
    clean("Livrare gratuită.", { price: { ship: "0" } });
    clean("Un cadou pentru cineva drag.");
    brings("sure", "Banii înapoi, fără întrebări.");
    brings("made", "Lucrat manual, din pânză bio.");
  });
  it("un loc lăsat de completat nu e o promisiune, dar o notă de imagine se verifică", () => {
    clean("Returul: [de completat: câte zile, de pildă 14, și cine plătește transportul].");
    brings("nums", "[CADRU: 5.000 de oameni cu rucsacul în spate]");
  });
  it("numele din fața unui loc gol întreabă; o promisiune cu un loc gol în ea promite", () => {
    const bare = { text: "Rucsac din poliester de 600D." };
    clean("Garanția: [de completat: câte luni].", bare);
    clean("Recenzii: [de completat: două, de la clienți adevărați].", bare);
    brings("sure", "Banii înapoi în [de completat: câte zile] zile.", bare);
    brings("free", "Livrare gratuită [de completat: peste ce sumă].", bare);
  });
});
