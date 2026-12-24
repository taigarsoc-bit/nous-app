// Filtrul din linia de comandă, pe texte inventate.
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { after, describe, it } from "node:test";
import { fromPage } from "../../laborator/construieste.mjs";
import { raspunsuri, toate } from "../cauta.mjs";
import { comune, radacini } from "../cuvinte.mjs";
import { arata, argumente, FELURI, filtreaza } from "../filtru.mjs";

const RELE = `RUCSAC PREMIUM incredibil!!! Doar azi -50%
Rucsacul ecologic e cel mai bun și tratează durerile de spate. Scrie INFO pentru preț în privat.`;
const BUNE = `Laptopul stă separat de haine.
Rucsac de oraș, 20 de litri, cu buzunar căptușit pentru laptop de 15 inch. 149 lei, livrare prin curier 19 lei.
Vezi culorile pe site.`;
const ids = (list) => list.map((item) => item.id);
const { askedInTests, sellersOnly } = fromPage(
  ["askedInTests", "sellersOnly"],
  ["intrebari-de-proba.ts", "intrebari.ts", "../intrebari.ts"].map(
    (name) => `@src/lib/nous/data/${name}`,
  ),
);

describe("ce primește filtrul", () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "nous-filtru-"));
  after(() => fs.rmSync(dir, { recursive: true, force: true }));
  const unealta = path.join(import.meta.dirname, "../filtru.mjs");
  const ruleaza = (args, input) =>
    spawnSync(process.execPath, [unealta, "reclama-text", ...args], { input, encoding: "utf8" });
  const cu = (nume, octeti, ...rest) => {
    const file = path.join(dir, nume);
    fs.writeFileSync(file, octeti);
    return ruleaza([file, ...rest]);
  };
  const oprit = "Ceaiul nostru vindecă diabetul, garantat 100%! Doar azi, -70%.";
  const mic = Buffer.from(`\uFEFF${oprit}`, "utf16le");
  it("citește la fel textul salvat ca UTF-8 sau ca UTF-16", () => {
    const bun = cu("utf8.txt", oprit);
    assert.equal(bun.status, 0);
    for (const id of ["r22", "r28"]) assert.match(bun.stdout, new RegExp(`^  ${id}\\. `, "m"));
    const mare = Buffer.from(mic).swap16();
    for (const [nume, octeti] of Object.entries({ mic, mare, semn: `\uFEFF${oprit}` }))
      assert.equal(cu(`${nume}.txt`, octeti).stdout, bun.stdout, nume);
    assert.equal(ruleaza(["-"], mic).stdout, bun.stdout, "de la intrare");
  });
  it("citește un text bun chiar dacă are un emoji stricat sau un octet gol la coadă", () => {
    const bun = cu("bun.txt", oprit);
    for (const [nume, octeti] of Object.entries({
      emoji: `${oprit} \uFFFD`,
      coada: `${oprit}\0`,
    })) {
      const r = cu(`${nume}.txt`, octeti);
      assert.equal(r.status, 0, nume);
      for (const id of ["r22", "r28"])
        assert.match(r.stdout, new RegExp(`^  ${id}\\. `, "m"), nume);
      assert.doesNotMatch(r.stderr, /litere pierdute/, nume);
    }
    // O literă pierdută ascunde cuvântul de filtru: se spune, iar textul se citește mai departe.
    const pierdut = cu("pierdut.txt", oprit.replace("diabetul", "diab\uFFFDtul"));
    assert.equal(pierdut.status, bun.status);
    assert.match(pierdut.stderr, /litere pierdute/);
  });
  it("la un fișier care nu e text sau e gol o spune, nu numără reguli trecute", () => {
    const png = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0, 0, 0, 13]);
    for (const [nume, octeti, spune] of [
      ["poza.png", png, /Nu pot citi fișierul ca text/],
      ["fara-semn.txt", mic.subarray(2), /Nu pot citi fișierul ca text/],
      ["taiat.txt", mic.subarray(0, 21), /Nu pot citi fișierul ca text/],
      ["vechi.txt", Buffer.from([0x63, 0xe3, 0x72, 0xfe, 0x69]), /Nu pot citi fișierul ca text/],
      ["gol.txt", "", /fișierul e gol/],
      ["spatii.txt", "\uFEFF \n\n", /fișierul e gol/],
    ]) {
      const { status, stdout } = cu(nume, octeti);
      assert.equal(status, 1, nume);
      assert.match(stdout, spune, nume);
      assert.doesNotMatch(stdout, /reguli trec/, nume);
    }
    // O poză fără niciun cuvânt pe ea are voie: ajunge ce s-a citit de pe ea.
    const citit = path.join(dir, "citit.json");
    fs.writeFileSync(citit, "[]");
    assert.match(cu("gol.txt", "", "--imagine", citit).stdout, /reguli trec/);
  });
});

describe("filtrul pentru agenți", () => {
  it("spune întâi ce oprește publicarea, apoi ce pică, și întreabă ce nu poate ști", () => {
    const r = filtreaza("postare", RELE);
    for (const id of ["r19", "r22", "r28", "r40"]) assert.ok(ids(r.opresc).includes(id), id);
    assert.ok(ids(r.pica).includes("r42"));
    assert.deepEqual(ids(r.deIntrebat), ["r34", "r38", "r39"]);
    assert.equal(r.trec + r.opresc.length + r.pica.length, r.din);
    const spus = [];
    arata(r, (line) => spus.push(line));
    const text = spus.join("\n");
    assert.match(
      text,
      /REPARI ÎN VARIANTA TA, ÎNAINTE DE ORICE \(legea[\s\S]*REPARI ȘI ASTA[\s\S]*DE ÎNTREBAT OMUL[\s\S]*DE JUDECAT DE TINE[\s\S]*CUM ÎL FACI SĂ LOVEASCĂ/,
    );
    assert.match(text, /citit la \d{4}-\d{2}-\d{2}: https:/);
    assert.doesNotMatch(text, /formular/);
  });
  it("ce așteaptă un „da” de la om îl judecă și agentul, iar ce s-a numărat sigur, nu", () => {
    const r = filtreaza(
      "reclama-text",
      "85% dintre femei au ales rucsacul ăsta. 149 lei, livrare 19 lei.",
    );
    assert.ok(ids(r.deIntrebat).includes("r27"));
    assert.ok(ids(r.intrebari).includes("r27"));
    /* nu apar „gratuit” și garanția, deci nu întreabă nimeni de ele */
    for (const id of ["r24", "r37"]) assert.ok(!ids(r.intrebari).includes(id), id);
    const spus = [];
    arata(r, (line) => spus.push(line));
    assert.match(spus.join("\n"), /în atlas: npm run legi -- blestemul-castigatorului/);
  });
  it("un text cinstit și confirmat nu e oprit de nimic", () => {
    const r = filtreaza("postare", BUNE, { adevarat: "eticheta, oameni, pagina" });
    assert.deepEqual([...ids(r.opresc), ...ids(r.pica), ...ids(r.deIntrebat)], []);
  });
  it("merge pentru fiecare fel de material și nu acceptă opțiuni necunoscute", () => {
    for (const fel of FELURI) {
      const r = filtreaza(fel, BUNE, { titlu: "Rucsac de oraș" });
      assert.ok(r.din + r.deIntrebat.length + r.intrebari.length > 3, fel);
      assert.ok(
        r.intrebari.every((item) => item.intrebare?.length > 20 && item.nume),
        fel,
      );
    }
    assert.throws(() => argumente(["postare", "x.txt", "--pret", "5"]), /nu cunosc/);
    assert.throws(() => filtreaza("postare", BUNE, { adevarat: "tot" }), /nu cunosc/);
  });
  it("cu imaginea citită, măsoară literele; fără ea, cere să fie citită", () => {
    const fara = filtreaza("reclama-imagine", BUNE);
    assert.ok(ids(fara.intrebari).includes("r3"));
    const cu = filtreaza("reclama-imagine", BUNE, {}, [
      { t: "Laptopul stă separat", h: 1.1, fg: "#000000", bg: "#ffffff", main: true },
    ]);
    assert.ok(ids(cu.pica).includes("r3"));
    assert.ok(!ids(cu.intrebari).includes("r3"));
    const nemasurata = filtreaza("reclama-imagine", BUNE, {}, [{ t: "Laptopul stă separat" }]);
    assert.deepEqual(ids(nemasurata.necitite), ["r3", "r4"]);
    assert.equal(
      nemasurata.trec + nemasurata.opresc.length + nemasurata.pica.length,
      nemasurata.din,
    );
  });
});

describe("filtrul la o reclamă din căutarea Google", () => {
  const TITLURI = `Titluri:
Rucsac laptop de oraș
Rucsac de oraș pentru laptop de 15 inch
Alege culoarea pe site

Descrieri:
Rucsac de oraș de 20 de litri, cu loc separat pentru laptop. Comandă de pe site.
Costă 119 lei, livrarea 19 lei.`;
  const DESPRE = {
    vand: "rucsac de oraș, 20 de litri",
    cauta: "rucsac laptop, rucsac de oraș",
    pagina: "pagina rucsacului: 119 lei, livrare 19 lei",
  };
  const spus = (r) => {
    const lines = [];
    arata(r, (line) => lines.push(line));
    return lines.join("\n");
  };
  it("arată semnele fiecărui rând și cât e de scos", () => {
    const r = filtreaza("reclama-google", TITLURI, DESPRE);
    assert.deepEqual(ids(r.opresc), ["r47"]);
    assert.deepEqual(ids(r.deIntrebat), ["r56"]);
    const text = spus(r);
    assert.match(text, /titlul 2, 39 din 30 \(scoate 9\): Rucsac de oraș pentru laptop/);
    assert.match(text, /descrierea 1, 80 din 90: /);
    assert.match(text, /REPARI ÎN VARIANTA TA, ÎNAINTE DE ORICE \(legea sau Google nu lasă\)/);
    assert.match(text, /setul întreg: 15 titluri și 4 descrieri[\s\S]*CUM ÎL FACI SĂ LOVEASCĂ/);
    assert.match(text, /același produs sau serviciu/);
  });
  it("cuvintele căutate și pagina contează, iar imaginea nu se cere", () => {
    const r = filtreaza("reclama-google", TITLURI, {
      ...DESPRE,
      pagina: "149 lei, livrare 19 lei",
    });
    assert.ok(ids(r.opresc).includes("r56"));
    assert.ok(ids(r.trecute).includes("r50"));
    const fara = filtreaza("reclama-google", TITLURI, { vand: "rucsac" });
    assert.ok(ids(fara.necitite).includes("r50"));
    assert.ok(!ids(r.intrebari).some((id) => ["r2", "r3", "r4"].includes(id)));
  });
});

describe("filtrul la orice altceva", () => {
  const MESAJ = `Dragi vecini, sâmbătă la 10 facem curățenie în curte.
Grăbiți-vă, nu ratați! Mai sunt 5 locuri.`;
  const DESPRE = { ce: "mesaj pe WhatsApp pentru vecini", pas: "să vină sâmbătă la 10" };
  it("nu vorbește de publicat, de reclame sau de cumpărători", () => {
    const r = filtreaza("altceva", MESAJ, DESPRE);
    assert.deepEqual(ids(r.opresc), ["r22"]);
    assert.deepEqual(ids(r.deIntrebat), ["r23"]);
    const lines = [];
    arata(r, (line) => lines.push(line));
    const text = lines.join("\n");
    assert.match(
      text,
      /REPARI ÎN VARIANTA TA, ÎNAINTE DE ORICE \(l-ar păcăli sau l-ar apăsa pe om/,
    );
    assert.match(text, /Numărul de locuri sau de bucăți scris e cel adevărat/);
    assert.match(text, /dovada: lege, dacă vinzi ceva\./);
    // Sursele spun unde s-a măsurat; restul se potrivește la un mesaj.
    const ours = text
      .split("\n")
      .filter((line) => !/^ +(?:dovada:|citit la)/.test(line))
      .join("\n")
      .replace(/Pașii: reclame.*$/, "");
    assert.doesNotMatch(ours, /reclam|cumpărăt|magazin|publica/i);
  });
  it("întreabă de imagine doar dacă există una", () => {
    const fara = filtreaza("altceva", MESAJ, DESPRE);
    assert.ok(!ids(fara.intrebari).some((id) => ["r2", "r3", "r4", "r6"].includes(id)));
    const cu = filtreaza("altceva", MESAJ, DESPRE, [
      { t: "Curățenie", h: 1, fg: "#000000", bg: "#ffffff", main: true },
    ]);
    assert.ok(ids(cu.intrebari).includes("r2"));
    assert.ok(ids(cu.pica).includes("r3"));
    assert.ok(ids(cu.deIntrebat).includes("r38"));
  });
  it("o greșeală sigură nu se mai judecă, dar o întrebare pentru om nu scutește agentul de citit", () => {
    const r = filtreaza(
      "altceva",
      "Câștigi 8.000 de euro pe lună lucrând 2 ore pe zi. Numai tu nu te-ai înscris încă.",
      { ce: "anunț" },
    );
    assert.deepEqual(ids(r.opresc), ["r31"]);
    assert.ok(!ids(r.intrebari).includes("r31"));
    // Omul spune dacă are dovada; agentul tot se uită dacă dovada chiar susține suma.
    assert.deepEqual(ids(r.deIntrebat), ["r27"]);
    assert.ok(ids(r.intrebari).includes("r27"));
  });
  it("un mesaj cinstit trece întreg", () => {
    const r = filtreaza(
      "altceva",
      "Sâmbătă la 10 facem curățenie în curte. Scrie „vin” aici.",
      DESPRE,
    );
    assert.deepEqual([...ids(r.opresc), ...ids(r.pica), ...ids(r.deIntrebat)], []);
  });
});

describe("cuvintele", () => {
  it("se recunosc după rădăcină și după sens", () => {
    const seamana = (a, b) => comune(radacini(a), radacini(b)).length > 0;
    for (const [a, b] of [
      ["prețurile", "preț"],
      ["discount", "reduceri"],
      ["Black Friday", "reducere"],
      ["ce fac alții", "popularitate"],
      ["testimoniale", "recenzie"],
      ["fotografia", "poze"],
      ["cumpărătorii", "comenzi"],
    ])
      assert.ok(seamana(a, b), `${a} ~ ${b}`);
    for (const [a, b] of [
      ["frica", "fricțiunea"],
      ["eco", "economie"],
      ["care este", "care sunt"],
    ])
      assert.ok(!seamana(a, b), `${a} ≁ ${b}`);
  });
});

describe("căutarea în tot ce știe Nous", async () => {
  const lucruri = await toate();
  const prime = (intrebare) =>
    raspunsuri(intrebare, lucruri).flatMap(({ parte }) => parte.map((item) => item.id));
  it("găsește regula, legea și cercetarea după cuvinte obișnuite, cu sau fără diacritice", () => {
    for (const [intrebare, id] of [
      ["mărimea textului pe imagine", "reclama:r3"],
      ["cât de mare să fie scrisul?", "reclama:r3"],
      ["prețul tăiat", "reclama:r20"],
      ["testimoniale", "reclama:r29"],
      ["ultimele bucăți", "lege:scarcitate"],
      ["ce fac alții", "lege:norme-dovada"],
      ["ancora", "lege:ancorare"],
      ["amigdala", "reclame/cercetare/emotie.md"],
      ["culoarea butonului", "reclame/cercetare/atentie.md"],
    ])
      assert.ok(prime(intrebare).includes(id), `${intrebare}: ${prime(intrebare)}`);
    assert.deepEqual(prime("mărimea textului pe imagine"), prime("marimea textului pe imagine"));
  });
  const legi = (intrebare) =>
    prime(intrebare)
      .filter((id) => id.startsWith("lege:"))
      .map((id) => id.replace("lege:", ""));
  it("o întrebare nemaiauzită își găsește legea între primele cinci", () => {
    const probe = askedInTests
      .trim()
      .split(/\s*\n\s*/)
      .map((rand) => rand.split(" | "));
    assert.equal(probe.length, 63);
    const faraDiacritice = (text) => text.normalize("NFD").replace(/\p{M}/gu, "");
    for (const scrie of [(text) => text, faraDiacritice, (text) => text.replace(/[?.!]+$/, "")]) {
      const pierdute = probe.filter(([lege, text]) => !legi(scrie(text)).includes(lege));
      assert.ok(pierdute.length <= 6, pierdute.map((rand) => rand.join(": ")).join("\n"));
      for (const [, text] of probe) assert.ok(legi(scrie(text)).length <= 5, text);
    }
  });
  it("„preț livrare” nu e despre povești, iar „transport narativ” e", () => {
    for (const intrebare of ["pret livrare", "preț livrare", "transport gratuit"])
      assert.ok(!legi(intrebare).includes("transport-narativ"), intrebare);
    assert.ok(legi("pret livrare").includes("cost-ascuns"));
    assert.ok(legi("transport narativ").includes("transport-narativ"));
    assert.ok(!legi("transport narativ").includes("cost-ascuns"));
  });
  it("la viața cuiva și la cineva care cumpără nu arată legi pentru vânzători", () => {
    for (const intrebare of [
      "de ce mă simt singură?",
      "de ce am ajuns la limită?",
      "de ce am luat o notă mică?",
      "mi-e frică de negocierea cu șeful",
      "soțul meu cere prea mult",
      "de ce îmi amorțește mâna?",
      "de ce nu-mi dă numărul ei?",
      "stau prea mult pe telefon",
      "cum mă dezabonez de la newsletter?",
      "cum returnez un produs?",
      // vorbe care sună a magazin, spuse de cineva care nu vinde
      "mi-a înghițit bancomatul cardul",
      "am o programare la oculist la cinci",
      "ce comandăm la desert?",
      "curierul mi-a lăsat coletul la vecina",
      "am văzut o reclamă la o cremă, să o iau?",
      "cum îi spun șefului că plec?",
    ])
      assert.deepEqual(legi(intrebare).filter(sellersOnly), [], intrebare);
  });
  it("nu răspunde la întâmplare când nu știe nimic", () => {
    assert.deepEqual(prime("xilofon submarin"), []);
    assert.deepEqual(prime("care este"), []);
  });
  it("fiecare lucru are nume, statut și o explicație", () => {
    // Ce scriem noi poate fi oricât de scurt; aici se verifică doar ce vine cu Nous.
    for (const item of lucruri.filter(({ id }) => !id.startsWith("invatat/")))
      assert.ok(item.id && item.titlu?.length > 3 && item.cat && item.scurt?.length > 10, item.id);
  });
});
