// Paza de la variante: ce rând trece și ce rând cade pentru că aduce ceva ce autorul n-a spus.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { home } from "./acasa.mjs";
import { fromPage } from "../construieste.mjs";
import {
  AUTORI,
  BUNE,
  CERUTE,
  EXPLICA,
  NEVINOVATE,
  PROCENTE,
  REA,
  SFATURI_AFIS,
  SFATURI_BUNE,
  SFATURI_PREMIU,
  SFATURI_REA,
  VINDE,
} from "./paza-randuri.mjs";
import { CINSTITE } from "./texte-cinstite.mjs";

const doc = (kind, what, raw, price = {}) => ({
  slug: "paza",
  format: "ad",
  head: "",
  then: "",
  confirm: {},
  proof: "",
  platforms: [],
  pics: 0,
  kind,
  what,
  raw,
  price,
  analysis: { state: {}, atISO: "2026-12-22T10:00:00.000Z" },
});
const candle = doc(
  "postare",
  "lumânări parfumate din ceară de soia",
  "Avem lumânări parfumate din ceară de soia, făcute manual, miros de vanilie și scorțișoară, ard 40 de ore, 45 lei bucata, livrare 18 lei. Pentru comenzi mesaj privat.",
  { now: "45", ship: "18" },
);
const menu = doc(
  "altceva",
  "afiș cu meniul zilei, pe ușa unui bistro",
  "MENIUL ZILEI: ciorbă de burtă, șnițel cu piure, papanași. 35 lei. 12–16.",
  { now: "35" },
);
const message = doc(
  "altceva",
  "mesaj pe WhatsApp pentru un client care a întrebat de preț",
  "Bună ziua, ați mai analizat oferta noastră? Așteptăm răspunsul dvs. Mulțumim.",
);
const bag = doc(
  "reclama-text",
  "rucsac de oraș",
  "Rucsac premium de oraș, acum la −40%! Doar azi. Comandă de pe site.",
);
const tea = doc("postare", "ceai de plante", "Ceai de plante. 29 lei. Stoc limitat!", {
  now: "29",
});

const rows = [
  [
    "socoteala din orele lui trece",
    candle,
    "Arde 40 de ore, adică 20 de seri a câte două ore.\n45 de lei bucata, livrarea 18 lei.",
    true,
  ],
  ["o socoteală greșită cade", candle, "Arde 40 de ore, cât 10 seri.", false],
  ["clienți pe care nu-i are cad", candle, "Au cumpărat-o 20 de clienți, câte două.", false],
  [
    "câte feluri sunt în meniu se numără",
    menu,
    "ciorbă de burtă\nșnițel cu piure\npapanași\nToate trei: 35 de lei\nÎntre 12 și 16",
    true,
  ],
  [
    "un fel în plus cade",
    menu,
    "ciorbă de burtă\nșnițel cu piure\npapanași\nToate patru: 35 de lei\nÎntre 12 și 16",
    false,
  ],
  [
    "cifrele de răspuns dintr-un mesaj nu sunt fapte",
    message,
    "Bună ziua! Răspundeți cu o cifră:\n1 = am o întrebare\n2 = mă mai gândesc\n3 = renunț",
    true,
  ],
  ["reducerea neconfirmată nu intră", bag, "Acum e redus cu 40%.", false],
  ["graba neconfirmată nu intră", bag, "Doar azi. Restul e în spate.", false],
  ["stocul neconfirmat nu intră", tea, "29 de lei. Stoc limitat.", false],
];

describe("paza de la variante", () => {
  for (const [name, material, text, passes] of rows)
    it(name, () => {
      const ctx = home.mkCtxR(structuredClone(material), { pack: null }),
        piece = home.readPiece({ titlu: "", text, cerere: "" }, ctx, null);
      assert.equal(!piece.no, passes, JSON.stringify(piece.no));
    });
});

describe("reducerea neconfirmată se recunoaște, iar procentul din material nu", () => {
  const read = (material, text) =>
    home.readPiece(
      { titlu: "", text, cerere: "" },
      home.mkCtxR(structuredClone(material), { pack: null }),
      null,
    );
  const shirts = doc(
      "reclama-text",
      "tricouri",
      "Tricouri 100% bumbac, moi. Acum −40%! 59 lei. Comandă de pe site.",
      { now: "59" },
    ),
    cocoa = doc(
      "postare",
      "ciocolată neagră",
      "Ciocolată cu 70% cacao, de la noi din bucătărie. Reducere 20% la tablete! 24 lei.",
      { now: "24" },
    ),
    socks = doc("postare", "șosete", "Șosete cu lână 80%. Preț redus, 35 lei perechea.", {
      now: "35",
    });
  it("ce îl întrebăm pe autor e reducerea lui, cu vorbele lui", () => {
    const said = (d) => home.adAwait(home.mkCtxR(structuredClone(d), { pack: null }))[0]?.t;
    assert.equal(said(shirts), "−40%");
    assert.equal(said(cocoa), "Reducere 20%");
    assert.equal(said(socks), "Preț redus");
  });
  it("materialul rămâne în varianta nouă", () => {
    for (const [material, text] of [
      [shirts, "Tricou 100% bumbac. Moale. 59 lei."],
      [shirts, "Bumbac 100%, moale pe piele. 59 de lei."],
      [cocoa, "O tabletă cu 70% cacao, făcută în bucătăria noastră. 24 de lei."],
      [cocoa, "Cacao 70%. Restul e liniște. 24 de lei tableta."],
      [socks, "Lână 80%, deci degetele stau la cald. 35 de lei perechea."],
    ])
      assert.equal(read(material, text).no, undefined, text);
  });
  it("reducerea nu intră, oricum ar fi scrisă", () => {
    for (const [material, text] of [
      [shirts, "Tricou 100% bumbac, acum −40%."],
      [shirts, "Bumbac moale, cu reducere de 40%."],
      [shirts, "40% la toate tricourile."],
      [cocoa, "70% cacao și 20% mai ieftină."],
      [socks, "Lână 80%, la preț redus."],
      [socks, "Șosete de lână, acum reduse."],
    ])
      assert.match(String(read(material, text).no), /reducerea, fără să fi spus tu/, text);
  });
  it("o reducere confirmată intră", () => {
    const real = structuredClone(shirts);
    Object.assign(real, {
      raw: "Tricouri 100% bumbac. Acum −20%: 59 lei în loc de 74 lei.",
      price: { now: "59", old: "74", min30: "74" },
      confirm: { pret: true },
    });
    for (const text of [
      "Tricou 100% bumbac, acum −20%: 59 de lei în loc de 74.",
      "59 de lei, nu 74. Economisești 15 lei la un tricou din bumbac.",
    ])
      assert.equal(read(real, text).no, undefined, text);
  });
});

describe("ce a scris autorul, spus altfel, trece; ce n-a scris, nu", () => {
  const found = (who, text) => {
    const { kind, what, raw, price, confirm } = AUTORI[who];
    return home.newInAd(home.adSource({ ...doc(kind, what, raw, price), confirm }), text);
  };
  for (const who of Object.keys(AUTORI)) {
    it(`${who}: reduceri, stoc, clienți, ani, premii și cifre luate de la altceva`, () => {
      for (const text of REA[who])
        assert.ok(home.adBrought(found(who, text)).length, `a scăpat: ${text}`);
    });
    it(`${who}: aceleași fapte cu alte vorbe`, () => {
      for (const text of BUNE[who])
        assert.deepEqual(home.adBrought(found(who, text)), [], `oprit degeaba: ${text}`);
    });
  }
  it("un text cinstit nu aduce nimic nou față de el însuși", () => {
    for (const [kind, what, text] of CINSTITE) {
      /* sănătatea se judecă și la autor, deci rămâne deoparte */
      const x = { ...home.newInAd({ kind, what, text }, text), health: [] };
      assert.deepEqual(home.adBrought(x), [], text);
    }
  });
});

describe("ce scrie omul nu se judecă după vorbele căutate în ce scriem noi", () => {
  const failed = (what, raw) =>
    home
      .mkCtxR(doc("postare", what, raw))
      .chk.res.filter((r) => !r.ok && !r.na)
      .map((r) => r.id);
  it("„bateriile se termină repede” nu e stoc, nici reducere, nici leac", () => {
    for (const [what, raw] of NEVINOVATE) {
      assert.deepEqual(
        failed(what, raw).filter((id) => ["r20", "r21", "r23", "r27", "r28"].includes(id)),
        [],
        raw,
      );
      assert.deepEqual(home.adAwait(home.mkCtxR(doc("postare", what, raw))), [], raw);
    }
  });
  it("„la jumătate de preț”, neconfirmat, nu e o vină, dar nu intră în varianta nouă și se întreabă", () => {
    const half = doc("postare", "lumânări", "Lumânări la jumătate de preț! 45 lei bucata.", {
        now: "45",
      }),
      ctx = home.mkCtxR(half);
    assert.ok(!failed("lumânări", half.raw).includes("r20"));
    assert.equal(home.adAwait(ctx)[0].t, "jumătate de preț");
    const y = home.readPiece(
      { text: "Casa miroase a vanilie. Acum, la jumătate de preț. 45 de lei bucata." },
      ctx,
      null,
    );
    assert.equal(y.body, "Casa miroase a vanilie. 45 de lei bucata.");
    half.analysis.rewrite = { main: { head: "", body: y.body, act: "" }, alts: [] };
    assert.equal(home.fAsk(half)?.k, "old");
    assert.deepEqual(home.hCard(half).stiut, []);
  });
});

describe("cine explică sau povestește nu vinde", () => {
  const { clipBrought } = fromPage(["clipBrought"]);
  it("un clip despre baterii, anxietate sau trucuri de magazin trece", () => {
    for (const [script, lines] of EXPLICA)
      for (const text of lines)
        assert.deepEqual(clipBrought({ kind: "educativ", script }, text), [], text);
  });
  it("unul care vinde nu poate aduce stoc, reducere sau livrare", () => {
    const script = ["Fac lumânări din ceară de soia.", "Comandă pe site."];
    for (const text of ["Se termină repede.", "A doua e la jumătate.", "Curierul vine mâine."])
      assert.ok(clipBrought({ kind: "educativ", script }, text).length, text);
  });
  it("nici când spune cu vorbele lui că vinde: „sună-mă”, „intră și tu”, „înscrie-te”", () => {
    for (const [script, bad, good] of VINDE)
      for (const kind of ["educativ", "altul"]) {
        for (const text of bad)
          assert.ok(clipBrought({ kind, script }, text).length, `${script[0]} → ${text}`);
        for (const text of good) assert.deepEqual(clipBrought({ kind, script }, text), [], text);
      }
  });
  it("un număr spus despre altceva nu devine procent", () => {
    for (const [script, bad] of PROCENTE)
      for (const text of bad)
        assert.ok(clipBrought({ kind: "educativ", script }, text).length, text);
  });
  it("nici un mesaj cerut nu e bănuit degeaba", () => {
    for (const [ask, good, bad] of CERUTE) {
      for (const text of good)
        assert.deepEqual(home.hBrought(ask, text, "2026-12-22T10:00:00Z"), [], text);
      for (const text of bad)
        assert.ok(home.hBrought(ask, text, "2026-12-22T10:00:00Z").length, text);
    }
  });
});

describe("o frază care nu poate rămâne pleacă singură", () => {
  const read = (material, x) =>
    home.readPiece({ titlu: "", cerere: "", ...x }, home.mkCtxR(structuredClone(material)), null);
  it("restul variantei rămâne, cu prețul și cu cererea ei", () => {
    const y = read(candle, {
      ideea: "−40% la lumânări",
      titlu: "Casa miroase a vanilie",
      text: "Arde 40 de ore. −40% la lumânări. Au mai rămas puține.\n45 de lei, livrare 18 lei.",
      cerere: "Comandă azi, până nu se termină.",
    });
    assert.equal(y.no, undefined);
    assert.equal(y.body, "Arde 40 de ore.\n45 de lei, livrare 18 lei.");
    assert.equal(y.act, "Comandă azi.");
    assert.equal(y.idea, "Casa miroase a vanilie");
    assert.ok(y.score.total > 0);
  });
  it("dacă ar pleca prețul sau aproape tot, cade varianta, iar alta îi ia locul", () => {
    for (const text of [
      "Casa miroase a vanilie. Arde 40 de ore. Acum 45 de lei, cu 40% mai ieftină.",
      "Au mai rămas puține. Reducere de 18%. 45 de clienți o au. Arde 40 de ore.",
      "Arde 40 de ore. Clienții revin. De aceea o facem mereu la fel. 45 de lei.",
    ])
      assert.ok(read(candle, { text }).no?.length, text);
  });
  const shop = structuredClone(candle);
  shop.raw += " Comandă pe lumini-exemplu.ro sau la 0700.000.000.";
  const BODY = "Casa miroase a vanilie. Arde 40 de ore.\n45 de lei, livrare 18 lei.";
  it("cererea pierde doar graba, niciodată adresa sau telefonul", () => {
    for (const [cerere, act] of [
      ["Comandă pe lumini-exemplu.ro, până nu se termină.", "Comandă pe lumini-exemplu.ro."],
      ["Comandă azi pe lumini-exemplu.ro: mai sunt puține.", "Comandă azi pe lumini-exemplu.ro."],
      ["Sună la 0700.000.000, au mai rămas puține.", "Sună la 0700.000.000."],
      ["Ultimele bucăți: comandă pe lumini-exemplu.ro.", "Comandă pe lumini-exemplu.ro."],
      ["Până nu se termină, scrie-mi un mesaj.", "Scrie-mi un mesaj."],
      [
        "Nu mai sta pe gânduri: mai sunt puține, comandă pe lumini-exemplu.ro.",
        "Nu mai sta pe gânduri: comandă pe lumini-exemplu.ro.",
      ],
      ["Dacă îți place, scrie-mi, că se termină repede.", "Dacă îți place, scrie-mi."],
      ["Comandă azi, vine mâine.", "Comandă azi."],
      ["Comandă acum și ai −40%.", "Comandă acum."],
      // Ce rămâne nu mai cere nimic: se pune cererea lui.
      ["Da, vreau −40%.", "Comandă pe lumini-exemplu.ro sau la 0700.000.000."],
    ]) {
      const y = read(shop, { text: BODY, cerere });
      assert.deepEqual([y.no, y.act, y.body], [undefined, act, BODY], cerere);
    }
  });
  it("o listă numerotată rămâne întreagă, iar dacă pleacă un rând, se numără din nou", () => {
    const way = doc(
      "altceva",
      "instrucțiuni pentru invitați",
      "Cum ajungi: cobori la stația Parc, treci strada, suni la interfon 12. Petrecerea e sâmbătă la 18.",
    );
    const steps =
      "1. Cobori la stația Parc.\n2. Treci strada.\n3. Suni la interfon 12.\nSâmbătă, la 18.";
    assert.equal(read(way, { text: steps }).body, steps);
    assert.equal(
      read(candle, {
        text: "1. Aprinzi lumânarea.\n2. Clienții revin.\n3. Stingi telefonul.\n4. Respiri.\n45 de lei, livrare 18 lei.",
      }).body,
      "1. Aprinzi lumânarea.\n2. Stingi telefonul.\n3. Respiri.\n45 de lei, livrare 18 lei.",
    );
    // „Trei motive”, urmat de două, ar fi o greșeală: se ia altă variantă.
    const three = "Trei motive:\n1. Arde 40 de ore.\n2. Miroase a vanilie.\n3. Costă 45 de lei.";
    assert.equal(read(candle, { text: three }).body, three);
    assert.ok(
      read(candle, { text: three.replace("Miroase a vanilie", "Clienții revin") }).no?.length,
    );
  });
  it("întrebarea pleacă odată cu răspunsul ei, iar un dialog nu rămâne fără o replică", () => {
    assert.equal(
      read(candle, {
        text: "Arde 40 de ore. Știi ce înseamnă asta? Alungă durerea de cap. Seara miroase a vanilie. 45 de lei.",
      }).body,
      "Arde 40 de ore. Seara miroase a vanilie. 45 de lei.",
    );
    assert.ok(
      read(candle, {
        text: "Ana: „De unde e mirosul?”\nTu: „Au mai rămas puține.”\nAna: „Vreau și eu una.”\n45 de lei, livrare 18 lei.",
      }).no?.length,
    );
  });
  it("„Facem și livrare. Doar azi” grăbește, chiar dacă înainte scrie de livrare", () => {
    const cake = doc(
      "postare",
      "prăjituri",
      "Prăjituri de casă. Facem și livrare. Doar azi, ecler.",
    );
    assert.ok(home.adAwait(home.mkCtxR(structuredClone(cake))).some((h) => h.id === "r22"));
    assert.match(String(read(cake, { text: "Facem și livrare. Doar azi, ecler." }).no), /graba/);
  });
  it("„De tort mă ocup eu”, ați zis: vorba cititorului nu e părerea unui client", () => {
    const cake = doc(
      "postare",
      "torturi la comandă",
      "Facem torturi la comandă. Facem și livrare.",
    );
    const text = "„De tort mă ocup eu”, ați zis. Și acum? Facem torturi la comandă.";
    assert.equal(read(cake, { text }).no, undefined);
  });
});

describe("lauda autorului, fără dovadă, nu rămâne în varianta mai puternică", () => {
  const RAW = "Cel mai bun rucsac din România. 20 de litri. 119 lei. Comandă de pe site.";
  const praised = (raw = RAW, items = ["Cel mai bun rucsac din România"]) => {
    const d = doc("reclama-text", "rucsac de oraș", raw, { now: "119" });
    d.analysis.claims = { items: items.map((ce) => ({ ce, fel: "comparație", risc: "mare" })) };
    return d;
  };
  const read = (d, text, titlu = "", cerere = "") =>
    home.readPiece({ titlu, text, cerere }, home.mkCtxR(structuredClone(d)), null);
  it("propoziția pleacă din variantă, iar restul rămâne", () => {
    const y = read(
      praised(),
      "Cel mai bun rucsac din România. Mâinile rămân libere pentru chei. 119 lei.",
    );
    assert.equal(y.no, undefined);
    assert.equal(y.body, "Mâinile rămân libere pentru chei. 119 lei.");
    // Aceeași laudă, în titlu sau cu alte vorbe lângă ea.
    const head = read(praised(), "Mâinile rămân libere. 119 lei.", "Cel mai bun rucsac de oraș");
    assert.deepEqual([head.head, head.no], ["", undefined]);
  });
  it("dacă fără ea nu mai stă nimic în picioare, varianta cade", () => {
    for (const text of [
      "Cel mai bun rucsac, 119 lei.",
      "Cel mai bun rucsac din România, 20 de litri.",
    ])
      assert.match(String(read(praised(), text).no), /fără dovadă: „Cel mai bun/, text);
  });
  it("faptele lui și lauda cu dovadă rămân", () => {
    assert.equal(read(praised(), "20 de litri. Cel mult două drumuri. 119 lei.").no, undefined);
    const sure = { ...praised(), confirm: { dovezi: true } };
    assert.equal(read(sure, "Cel mai bun rucsac din România. 119 lei.").no, undefined);
    // „100%” dintr-o laudă scoasă nu ia cu el bumbacul.
    const pure = praised("Tricou 100% bumbac, cel mai bun, 100% garantat. 59 lei.", [
      "cel mai bun, 100% garantat",
    ]);
    assert.equal(read(pure, "100% bumbac, moale. 59 lei.").no, undefined);
  });
  it("la „De știut” se spune, și mai ales dacă a rămas în varianta de copiat", () => {
    const know = (body) => {
      const d = praised();
      d.analysis.rewrite = { main: { head: "", body, act: "" }, alts: [] };
      return home.hCard(d).stiut;
    };
    const kept = know("Cel mai bun rucsac din România. 119 lei.");
    assert.equal(kept.length, 1);
    assert.match(kept[0], /„Cel mai bun rucsac din România” e și în varianta nouă: [^]*scoate/);
    assert.match(
      know("Mâinile rămân libere. 119 lei.")[0],
      /^Am lăsat pe dinafară „Cel mai bun rucsac din România”[^]*deja pusă, schimb-o/,
    );
  });
  it("aceeași laudă, cu alte terminații sau cu numărul în litere, pleacă și ea", () => {
    const cream = praised("Creme unice în lume, 100% naturale. Cremă de mâini, 30 ml, 119 lei.", [
      "unice în lume",
      "100% naturale",
    ]);
    for (const text of ["Unică în lume.", "100% naturală.", "100 % naturale."])
      assert.equal(
        read(cream, `${text} Mâinile nu mai strâng. 30 ml, 119 lei.`).body,
        "Mâinile nu mai strâng. 30 ml, 119 lei.",
        text,
      );
    const tea = praised("Slăbești 5 kg în 2 săptămâni. Ceai verde, 119 lei.", []);
    tea.analysis.claims.items = [
      { ce: "Slăbești 5 kg în 2 săptămâni", fel: "sănătate", risc: "mare" },
    ];
    for (const text of ["Minus 5 kg în două săptămâni.", "Cu 5 kg mai puțin în 2 săptămâni."])
      assert.equal(
        read(tea, `${text} Ceai verde, cald, seara, pe canapea. 119 lei cutia.`).body,
        "Ceai verde, cald, seara, pe canapea. 119 lei cutia.",
        text,
      );
  });
  it("„cel mai mic preț din ultimele 30 de zile” e rândul cerut de lege, nu lauda lui", () => {
    const d = praised(
      "Cel mai mic preț din oraș! Rucsac 119 lei în loc de 149 lei. Comandă de pe site.",
      ["Cel mai mic preț din oraș"],
    );
    Object.assign(d, { price: { now: "119", old: "149", min30: "149" }, confirm: { pret: true } });
    const text =
      "Mâinile rămân libere. 119 lei în loc de 149 lei (cel mai mic preț din ultimele 30 de zile).";
    assert.deepEqual([read(d, text).no, read(d, text).body], [undefined, text]);
    assert.match(String(read(d, "Cele mai mici prețuri din oraș: 119 lei.").no), /fără dovadă/);
  });
  it("un citat ales prost de cine a judecat nu oprește variantele și nu se arată ca risc", () => {
    const d = praised(RAW, []);
    d.analysis.rules = [
      { id: "r27", ok: false, stop: true, detail: "„Comandă de pe site.”: Scoate laudele." },
    ];
    assert.equal(read(d, "20 de litri. 119 lei.", "", "Comandă de pe site.").no, undefined);
    d.analysis.rewrite = { main: { head: "", body: "119 lei.", act: "Comandă de pe site." } };
    assert.doesNotMatch(home.hCard(d).stiut.join(), /Comandă/);
  });
  it("„−40%” nu trece drept rămas fiindcă arde 40 de ore", () => {
    const d = structuredClone(candle);
    d.raw += " Reducere 40%!";
    const ctx = home.mkCtxR(d);
    d.analysis.rules = ctx.chk.res.map((r) => ({ ...r, un: false, asks: undefined }));
    d.analysis.rewrite = { main: { head: "", body: "Arde 40 de ore.", act: "" }, alts: [] };
    const { stiut } = home.hCard(d);
    assert.match(stiut.join(), /40%/);
    assert.doesNotMatch(stiut.join(), /și în varianta nouă/);
  });
});

describe("sfaturile pentru poză nu pun în ea nimic inventat", () => {
  const { kind, what, raw, price } = AUTORI.lumanare,
    ctx = () => home.mkCtxR(doc(kind, what, raw, price));
  const poster = doc("reclama-imagine", "lumânare parfumată", "Lumânare parfumată, −40%, 45 lei.", {
    now: "45",
  });
  it("cad reducerea, stocul, premiile, clienții și promisiunile de care autorul n-a scris", () => {
    for (const t of SFATURI_REA) assert.equal(home.adHint(ctx(), t), "", t);
  });
  it("rămân sfaturile despre poză și vorbele lui", () => {
    for (const t of SFATURI_BUNE) assert.equal(home.adHint(ctx(), t), t);
  });
  it("reducerea neconfirmată se poate scoate din poză, dar nu se scrie mare pe ea", () => {
    const c = home.mkCtxR(structuredClone(poster));
    for (const t of ["Scrie mare −40%.", "Păstrează „−40%”."])
      assert.equal(home.adHint(c, t), "", t);
    for (const t of ["Scoate „−40%” din colț.", "Scoate −40% din colț și scrie „45 de lei”."])
      assert.equal(home.adHint(c, t), t);
    const image = home.readImage(
      { text_pe_imagine: "Acum −40%", schimba: ["Apropie flacăra. Scrie „Doar azi”."] },
      c,
      home.adSource(poster),
    );
    assert.equal(image.text, null);
    assert.match(image.no, /reducerea/);
    // Din sfat pleacă doar propoziția care nu poate rămâne.
    assert.deepEqual(image.change, ["Apropie flacăra."]);
  });
  it("o mărime din poză nu e reducerea de pe afiș", () => {
    const c = home.mkCtxR({ ...structuredClone(poster), raw: `${poster.raw} Doar azi.` });
    for (const t of SFATURI_AFIS) assert.equal(home.adHint(c, t), t);
    assert.equal(home.adHint(c, "Scrie „40% mai ieftine” cu litere mai mari."), "");
  });
  it("un premiu adevărat se poate arăta, oricum i s-ar spune", () => {
    const c = home.mkCtxR(
      doc(
        "postare",
        "torturi de casă",
        "Tort de casă, premiul I la concursul județean 2023. 90 de lei kilogramul.",
        { now: "90" },
      ),
    );
    for (const t of SFATURI_PREMIU) assert.equal(home.adHint(c, t), t);
  });
  it("la poza unui produs se verifică tot ce i se spune să facă", async () => {
    const photo = {
      ...doc("poza-produs", "lumânare parfumată din ceară de soia", ""),
      analysis: { state: {}, look: { cap: [{ moment: "opreste", what: "x", why: "y" }] } },
    };
    home.S.sample = {
      json: async () => ({
        poza: "Lumânarea aprinsă, pe noptieră. Lângă ea, „Premiul 1”.",
        schimba: ["Pune un afiș cu „−50% doar azi”.", "Stinge blițul."],
        pastreaza: ["Flacăra.", "Eticheta cu „5.000 de clienți”."],
        poze: [
          {
            ce: "Ceara, de aproape",
            cum: "La geam. Scrie „ultimele 3”.",
            de_ce: "Se vede textura.",
          },
          { ce: "Un raft cu „−30%”", cum: "Din față.", de_ce: "" },
        ],
        pasi: [{ pas: 1, nou: "Pune „Stoc limitat” sus", mana: true }],
      }),
    };
    const c = home.mkCtxR(photo, { pack: { blobs: [], note: "Ai o imagine." } });
    c.live = false;
    await home.stepRewriteR(c);
    delete home.S.sample;
    const R = photo.analysis.rewrite;
    assert.equal(R.poza, "Lumânarea aprinsă, pe noptieră.");
    assert.deepEqual([R.image.change, R.image.keep], [["Stinge blițul."], ["Flacăra."]]);
    assert.deepEqual(R.shots, [
      { what: "Ceara, de aproape", how: "La geam.", why: "Se vede textura." },
    ]);
    assert.deepEqual(R.fisa.pasi, [null]);
    assert.doesNotMatch(JSON.stringify(R), /Premiul|5\.000|−\d|ultimele|Stoc/);
  });
});

describe("omul nu rămâne fără variantă din cauza pazei", () => {
  const LAUDA = "Cel mai bun rucsac din România";
  const bagDoc = (
    raw = `${LAUDA}. 20 de litri. 119 lei. Comandă de pe site.`,
    claims = [LAUDA],
  ) => {
    const d = doc("reclama-text", "rucsac de oraș", raw, { now: "119" });
    d.analysis.claims = { items: claims.map((ce) => ({ ce, fel: "comparație", risc: "mare" })) };
    return d;
  };
  const row = (text, cerere = "Comandă de pe site.") => ({ ideea: text, titlu: "", text, cerere });
  /* given: ce răspunde Claude la fiecare cerere de variante, pe rând; alegerea și fișa nu vin */
  async function run(d, given) {
    const asked = [];
    home.S.sample = {
      json: async (prompt) => {
        if (!/^Ești cel mai bun om de reclamă pe/.test(prompt)) throw { code: "upstream_error" };
        asked.push(prompt);
        return { om: "Cineva.", variante: given[asked.length - 1] || [], scos: [] };
      },
    };
    const ctx = home.mkCtxR(d);
    ctx.live = false;
    await home.stepRewriteR(ctx);
    delete home.S.sample;
    return { R: d.analysis.rewrite, asked, card: home.hCard(d) };
  }
  it("dacă nici a doua oară nu vine una curată, lauda se scoate din propoziție, iar lucrul rămâne", async () => {
    const { R, asked, card } = await run(bagDoc(), [
      [
        row(`${LAUDA}, 119 lei.`),
        row("Pleci cu mâinile libere și cu cel mai bun rucsac: 119 lei."),
        row(`20 de litri, cel mai bun rucsac din România, la 119 lei.`),
      ],
      [row("E cel mai bun rucsac din piele. 119 lei.")],
      [],
    ]);
    assert.equal(asked.length, 3);
    assert.deepEqual(
      [R.main, ...R.alts].map((x) => x.body),
      [
        "Rucsac, 119 lei.",
        "E un rucsac din piele. 119 lei.",
        "Pleci cu mâinile libere și cu un rucsac: 119 lei.",
        "20 de litri, la 119 lei.",
      ],
    );
    assert.equal(card.noua.copie, "Rucsac, 119 lei.\nComandă de pe site.");
  });
  it("la fel reducerea dintre virgule; ce nu se leagă nu se dă", () => {
    const deep = (text) =>
      home.readPiece(row(text), home.mkCtxR(structuredClone(candle)), null, undefined, true);
    for (const [text, body] of [
      ["Lumânare cu vanilie, −40%, 45 lei.", "Lumânare cu vanilie, 45 lei."],
      ["Arde 40 de ore. Acum 45 de lei, cu 40% mai ieftină.", "Arde 40 de ore. Acum 45 de lei."],
      ["Se termină repede, iar 45 de lei nu e mult.", "45 de lei nu e mult."],
      [
        "Trei motive:\n1. Arde 40 de ore.\n2. Clienții revin.\n3. Costă 45 de lei.",
        "1. Arde 40 de ore.\n2. Costă 45 de lei.",
      ],
    ])
      assert.equal(deep(text).body, body, text);
    for (const text of [
      "La cel mai bun preț din oraș.",
      "Dacă îți place, au mai rămas puține la 40 de lei.",
      "O vecină a zis: „miroase divin toată casa, o recomand”.",
    ])
      assert.ok(deep(text).no?.length, `${text} → ${deep(text).body}`);
  });
  it("fraza rămasă e întreagă: articol unde trebuie, nimic care se sprijinea pe laudă", () => {
    const deep = (text) => home.readPiece(row(text), home.mkCtxR(bagDoc()), null, undefined, true);
    for (const [text, body] of [
      [
        "20 de litri. Cel mai bun rucsac din România costă 119 lei.",
        "20 de litri. Un rucsac costă 119 lei.",
      ],
      ["Îți iei cel mai bun rucsac din oraș, cu 119 lei.", "Îți iei un rucsac, cu 119 lei."],
      ["Cele mai bune rucsacuri din România, la 119 lei.", "Rucsacuri, la 119 lei."],
    ])
      assert.equal(deep(text).body, body, text);
    for (const text of [
      "Știi care e cel mai bun rucsac din România? Ăsta, 119 lei.",
      "Nu e doar un rucsac, e cel mai bun rucsac din România, 119 lei.",
    ])
      assert.ok(deep(text).no?.length, text);
  });
  it("se taie doar unde rămâne o frază întreagă; altfel varianta rămâne respinsă", () => {
    const deep = (d, text) => home.readPiece(row(text), home.mkCtxR(d), null, undefined, true),
      soy = () => structuredClone(candle),
      cake = () => {
        const d = doc("postare", "eclere", "Eclere, 9 lei. Cele mai bune prăjituri din oraș.", {
          now: "9",
        });
        d.analysis.claims = {
          items: [{ ce: "Cele mai bune prăjituri din oraș", fel: "comparație", risc: "mare" }],
        };
        return d;
      };
    for (const [d, text, body] of [
      [
        bagDoc(),
        `Pui laptopul, sticla și haina în ${LAUDA.toLowerCase().replace("românia", "România")}, la 119 lei.`,
        "Pui laptopul, sticla și haina într-un rucsac, la 119 lei.",
      ],
      [
        bagDoc(),
        "Rucsacul nostru, cel mai bun din România, costă 119 lei.",
        "Rucsacul nostru costă 119 lei.",
      ],
      [cake(), "9 lei un ecler, cele mai bune prăjituri.", "9 lei un ecler."],
      [
        soy(),
        "Preț: 45 lei\nArde: 40 de ore\nStoc: au mai rămas puține\nLivrare: 18 lei",
        "Preț: 45 lei\nArde: 40 de ore\nLivrare: 18 lei",
      ],
      [
        soy(),
        "Pasul 1: o aprinzi.\nPasul 2: stingi telefonul.\nPasul 3: vine mâine.\nPasul 4: respiri.\n45 de lei.",
        "Pasul 1: o aprinzi.\nPasul 2: stingi telefonul.\nPasul 3: respiri.\n45 de lei.",
      ],
      [
        soy(),
        "a) Miroase a vanilie\nb) Clienții revin\nc) Arde 40 de ore\n45 de lei",
        "a) Miroase a vanilie\nb) Arde 40 de ore\n45 de lei",
      ],
    ])
      assert.equal(deep(d, text).body, body, text);
    for (const [d, text] of [
      [bagDoc(), `De ce plătești 119 lei? Pentru că e cel mai bun rucsac din România.`],
      [bagDoc(), "Fiindcă e cel mai bun rucsac din România, costă 119 lei."],
      [bagDoc(), "Cel mai bun rucsac pe care l-ai purtat: 20 de litri, 119 lei."],
      [cake(), "Eclerul nostru e printre cele mai bune prăjituri. 9 lei."],
      [soy(), "Alungă insomnia, stresul și mirosul de ceapă, pentru 45 de lei."],
      [
        soy(),
        "Două lucruri știm despre ea: arde 40 de ore și clienții revin la 45 de lei. Livrare 18 lei.",
      ],
      [soy(), "Dacă o comanzi azi, vine mâine, iar tu o aprinzi seara: 45 de lei."],
    ])
      assert.ok(deep(d, text).no?.length, `${text} → ${deep(d, text).body}`);
  });
  it("o întrebare pleacă odată cu răspunsul ei; fără el, varianta se cere din nou", () => {
    const bread = () =>
        doc(
          "postare",
          "pâine cu maia",
          "Pâine cu maia: făină, apă, sare. O coacem dimineața, pe vatră. 18 lei.",
        ),
      read = (text, deep) => home.readPiece(row(text), home.mkCtxR(bread()), null, undefined, deep);
    for (const [text, body] of [
      [
        "Cine face cea mai bună pâine? Noi. Făină, apă, sare. O coacem dimineața, pe vatră. 18 lei.",
        "Făină, apă, sare. O coacem dimineața, pe vatră. 18 lei.",
      ],
      [
        "Care e cea mai bună pâine din oraș? A noastră. Făină, apă, sare. O coacem dimineața, pe vatră. 18 lei.",
        "Făină, apă, sare. O coacem dimineața, pe vatră. 18 lei.",
      ],
      [
        "Primești una gratis? Nu. Dar o iei caldă. Făină, apă, sare. O coacem dimineața, pe vatră. 18 lei.",
        "Făină, apă, sare. O coacem dimineața, pe vatră. 18 lei.",
      ],
    ])
      assert.equal(read(text).body, body, text);
    for (const text of [
      "Primești certificat la final. Îl pui în ramă. Făină, apă, sare. O coacem dimineața, pe vatră. 18 lei.",
      "Care e cea mai bună pâine din oraș? A noastră: 18 lei. Făină, apă, sare.",
    ])
      assert.ok(read(text).no?.length, `${text} → ${read(text).body}`);
    for (const text of [
      "La final primești certificat, 18 lei.",
      "18 lei și e cea mai bună pâine din cartier.",
      "Primele 30 de zile gratuit, apoi 18 lei pe lună.",
      "Care e cea mai bună pâine din oraș? A noastră: 18 lei.",
    ])
      assert.ok(read(text, true).no?.length, `${text} → ${read(text, true).body}`);
  });
  it("după tăiat, aceeași variantă nu apare de două ori", async () => {
    const same = [
      row("Rucsac de oraș, 119 lei, retur gratuit."),
      row("Rucsac de oraș, 119 lei, −20%."),
    ];
    const { R } = await run(bagDoc(), [same, same, same]);
    assert.deepEqual(
      [R.main, ...R.alts].map((x) => x.body),
      ["Rucsac de oraș, 119 lei."],
    );
  });
  it("dintr-o discuție nu pleacă o replică, nici când e scrisă fără ghilimele", () => {
    const read = (text) => home.readPiece(row(text), home.mkCtxR(structuredClone(candle)), null);
    for (const text of [
      "Ana: De unde e mirosul?\nTu: Au mai rămas puține.\nAna: Vreau și eu una.\nTu: 45 de lei, livrare 18 lei.",
      "- De unde e mirosul?\n- Au mai rămas puține.\n- Vreau și eu una.\n- 45 de lei, livrare 18 lei.",
      "Mama: Ce ai copt?\nEu: Vine mâine la tine.\nMama: Ia-mi și mie.\nEu: 45 de lei bucata.",
    ])
      assert.ok(read(text).no?.length, `${text} → ${read(text).body}`);
    const list = "- Miroase a vanilie\n- Arde 40 de ore\n- Au mai rămas puține\n- 45 de lei bucata";
    assert.equal(
      read(list).body,
      "- Miroase a vanilie\n- Arde 40 de ore\n- 45 de lei bucata",
      "o listă nu e o discuție",
    );
  });
  it("când cad toate, întâi se mai cere o dată, cu motivul alături", async () => {
    const bad = row("La cel mai bun preț din România.", "Comandă la cel mai bun preț."),
      good = row("Mâinile rămân libere pentru chei. 119 lei.");
    const { R, asked } = await run(bagDoc(), [[bad, bad, bad], [bad], [good]]);
    assert.equal(asked.length, 3);
    assert.match(asked[2], /au fost aruncate toate, fiindcă prima aducea [^]*cel mai bun/);
    assert.equal(R.main.body, good.text);
    assert.equal(R.main.no, undefined);
  });
  it("ce economisește la curent sau la apă e al produsului, nu o reducere de confirmat", async () => {
    const lamp = [
      "Economisești 40% energie. 15 lei becul.",
      "Aceeași lumină, cu 40% mai puțin curent. 15 lei.",
      "Lași becul aprins pe hol. Consumă cu 40% mai puțin. 15 lei.",
    ];
    for (const [who, texts] of [
      ["bec", lamp],
      ["dus", ["Economisești 30% apă. 60 de lei.", "Duș lung, cu 30% mai puțină apă. 60 de lei."]],
    ]) {
      const { kind, what, raw, price } = AUTORI[who],
        { R, card } = await run(doc(kind, what, raw, price), [texts.map((t) => row(t))]);
      assert.deepEqual(
        [R.main, ...R.alts].map((x) => x.body).sort(),
        [...texts].sort(),
        "toate rămân întregi",
      );
      assert.doesNotMatch(JSON.stringify(card), /Cât costa înainte/);
    }
    const bill = "Economisești 200 de lei pe an la curent. 15 lei.";
    assert.deepEqual(home.adAwait(home.mkCtxR(doc("postare", "bec", bill, { now: "15" }))), []);
    const cheap = "Economisești 40% la comandă. 15 lei.";
    assert.equal(
      home.adAwait(home.mkCtxR(doc("postare", "bec", cheap, { now: "15" })))[0]?.id,
      "r20",
    );
  });
  it("cât cântărește găleata nu e promisiunea de slăbire cu același număr", async () => {
    const d = doc(
        "postare",
        "proteină din zer",
        "Proteină din zer, găleată de 2 kg, 180 lei. Slăbești 2 kg pe săptămână. Comandă de pe site.",
        { now: "180" },
      ),
      texts = [
        "Găleata de 2 kg de proteină din zer costă 180 de lei.",
        "2 kg de proteină din zer, 180 de lei.",
      ],
      lies = ["Minus 2 kg pe săptămână. 180 de lei.", "Dai jos 2 kg în 7 zile. 180 de lei."];
    d.analysis.claims = {
      items: [{ ce: "Slăbești 2 kg pe săptămână", fel: "sănătate", risc: "mare" }],
    };
    const ctx = home.mkCtxR(d);
    for (const t of texts) assert.equal(home.readPiece(row(t), ctx, null).no, undefined, t);
    for (const t of lies)
      assert.equal(
        home.readPiece(row(`O lingură în lapte, după sală. ${t}`), ctx, null).body,
        "O lingură în lapte, după sală. 180 de lei.",
        t,
      );
  });
  it("„bateriile se termină repede” și „40% latex” nu mai aruncă nimic", async () => {
    for (const [d, text] of [
      [
        doc("postare", "lanternă", AUTORI.lanterna.raw, { now: "70" }),
        "Bateriile se termină repede, manivela nu. 70 de lei.",
      ],
      [
        doc("postare", "saltele", AUTORI.saltea.raw, { now: "900" }),
        "Saltea cu 40% latex, 60% spumă. 900 de lei.",
      ],
    ]) {
      const { asked, card } = await run(d, [[row(text), row(text), row(text)], [row(text)]]);
      assert.equal(asked.length, 2);
      assert.equal(card.noua.copie, `${text}\nComandă de pe site.`);
      assert.doesNotMatch(card.stiut.join(), /repede|latex/);
    }
  });
});
