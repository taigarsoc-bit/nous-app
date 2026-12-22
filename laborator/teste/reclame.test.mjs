// Regulile numărate pentru reclame, produse și pagini. Toate textele sunt inventate.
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
    assert.equal(moneyNum("119,9"), 119.9);
    assert.equal(moneyNum("4,8"), 4.8);
    assert.equal(moneyNum("49"), 49);
    assert.equal(moneyNum(""), null);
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
    fails("r13", "Comandă acum, dă follow și scrie în comentarii ce culoare vrei.");
    fails("r13", "Rucsac de 20 de litri, 149 lei.");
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
    ])
      fails("r32", bad);
    for (const good of [
      "Ai o cameră mică? Masa se pliază.",
      "Cremă pentru pielea uscată.",
      "Ai drum lung de făcut?",
    ])
      passes("r32", good);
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

describe("„Nu o publica așa” se spune doar când e cazul", () => {
  // O propoziție nevinovată care primește avertisment roșu strică încrederea în toate celelalte.
  const price = { now: "119", old: "149", min30: "149", ship: "19" };
  const stops = (value) =>
    checkAd({ kind: "postare", text: value, ...(/119 lei/.test(value) ? { price } : {}) })
      .res.filter((rule) => !rule.ok && !rule.na && rule.stop)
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
  // Repo-ul nu primește nicio adresă de email, nici inventată, deci cea de probă se leagă aici, pe un domeniu rezervat.
  const mail = ["contact", "magazin.example"].join("@");
  const page = `Rucsac de oraș, 20 de litri
149 lei. Livrare prin curier 19 lei, ajunge în 2-3 zile.
Din poliester de 600D, impermeabil. Măsoară 45 x 30 x 15 cm și cântărește 700 g.
Potrivit pentru cei care merg la birou cu laptop de 15 inch.
Pachetul conține rucsacul și husa de ploaie.
Se spală cu mâna, la 30 de grade. Garanție 24 de luni.
Retur în 14 zile, transportul îl plătești tu, banii vin în cel mult 14 zile.
Exemplu Magazin S.R.L., CUI RO12345678, Strada Lalelelor nr. 4. Telefon 0200 000 000, email ${mail}`;
  it("o pagină de produs întreagă trece", () => {
    const rules = run({ kind: "pagina-produs", text: page, confirm: DA });
    for (const id of ["r18", "r19", "r35", "r36"])
      assert.ok(rules[id].ok, `${id}: ${rules[id].detail}`);
  });
  it("fără livrare, retur, fapte și firmă, pică și spune ce lipsește", () => {
    const rules = run({
      kind: "pagina-produs",
      text: "Rucsac premium de cea mai bună calitate. 149 lei.",
    });
    for (const id of ["r18", "r19", "r35", "r36"]) assert.ok(!rules[id].ok, id);
    assert.match(rules.r36.detail, /livrarea, returul/);
    assert.match(rules.r35.detail, /telefonul, emailul/);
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
  it("vede cifre, superlative, grabă și sănătate care nu erau", () => {
    assert.deepEqual(newInAd(given, "Peste 5.000 de clienți îl poartă.").nums, [5000]);
    brings("nums", "Are cinci buzunare.");
    brings("claims", "Cel mai bun rucsac din oraș.");
    brings("push", "Doar azi, la 119 lei.");
    brings("health", "Tratează durerile de spate.");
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
