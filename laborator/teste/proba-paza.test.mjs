// Paza de la variante: ce rând trece și ce rând cade pentru că aduce ceva ce autorul n-a spus.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { home } from "./acasa.mjs";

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
