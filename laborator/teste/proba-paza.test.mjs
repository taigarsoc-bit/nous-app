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
