// Carnetul: ce a postat omul, cât se aștepta, ce a ieșit. Totul fără AI: se citește din vorbe, se păstrează în partea lui din
// bază, se compară numai pe aceeași rețea și nu se spune nimic sigur înainte să fie destule.
import assert from "node:assert/strict";
import { beforeEach, test } from "node:test";
import { home } from "./acasa.mjs";

const {
  ARSENAL,
  CAR,
  H_TREBI,
  S,
  carAdauga,
  carArata,
  carCifraCit,
  carDeIntrebat,
  carDocPentru,
  carDupa,
  carFace,
  carFraze,
  carGaseste,
  carIa,
  carInterval,
  carLinie,
  carMerge,
  carMiscari,
  carNrDin,
  carPariuri,
  carPlus,
  carPuneCifra,
  carPunePariu,
  carRow,
  carScrieCit,
  carSeamana,
  carSemn,
  carSpus,
  carStart,
  carSterge,
  carText,
  carTitlu,
  carVrea,
  carZi,
} = home;
const AZI = "2026-12-25";
const azi = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};
const acum = (n = 0) => carPlus(azi(), n);
const M = ARSENAL.map((x) => x.id);
let nr = 0;
const rand = (more = {}) => ({
  id: `rand${++nr}`,
  la: `${more.zi || acum(-20)}T09:05:00.000Z`,
  zi: acum(-20),
  retea: "tiktok",
  nume: "Clipul cu fântâna",
  ...more,
});
const pune = (L) => {
  if (S.db) baza.set("data/users/eu/carnet-2026-12", { randuri: structuredClone(L) });
  carIa([["carnet-2026-12", { randuri: L }]]);
};
/* o bază de date în memorie, cu forma celei din claude.ai */
let baza;
const cuBaza = () => {
  baza = new Map();
  S.db = {
    doc: (p) => ({
      get: async () => ({ exists: baza.has(p), data: () => baza.get(p), metadata: {} }),
      set: async (v) => void baza.set(p, structuredClone(v)),
      delete: async () => void baza.delete(p),
    }),
    collection: (c) => ({
      onSnapshot: (cb) =>
        cb({
          docs: [...baza]
            .filter(([p]) => p.startsWith(`${c}/`))
            .map(([p, v]) => ({ id: p.split("/").pop(), data: () => v })),
        }),
    }),
  };
  Object.assign(S.car, { cale: "data/users/eu", stiut: true });
};
beforeEach(() => {
  Object.assign(S.car, {
    cale: "",
    stiut: true,
    intreb: "",
    tacut: false,
    spus: "",
    sigur: "",
    pune: "",
  });
  S.db = null;
  S.user = null;
  S.clips = [];
  S.car.form.clear();
  carIa([]);
});

test("o postare spusă cu vorbele omului: numele, ziua, rețeaua și pariul", () => {
  const of = (q) => carScrieCit(q, AZI);
  assert.deepEqual(of("am postat clipul cu ușa ieri, mă aștept la 5.000"), {
    nume: "clipul cu ușa",
    zi: "2026-12-24",
    retea: "",
    pariu: { a: 2500, b: 10000, cam: 5000 },
  });
  assert.deepEqual(
    of("Azi am pus pe Instagram reelul cu pâinea la pungă, cred că face între 2 și 5 mii"),
    {
      nume: "reelul cu pâinea la pungă",
      zi: AZI,
      retea: "instagram",
      pariu: { a: 2000, b: 5000 },
    },
  );
  assert.deepEqual(of("trece în carnet: poza cu echipa, Facebook, ieri, mă aștept la 300-800"), {
    nume: "poza cu echipa",
    zi: "2026-12-24",
    retea: "facebook",
    pariu: { a: 300, b: 800 },
  });
  assert.deepEqual(of("am postat pe 3 decembrie clipul cu mingea și a făcut 12.000"), {
    nume: "clipul cu mingea",
    zi: "2026-12-03",
    retea: "",
    n: 12000,
  });
  assert.equal(of("postez mâine clipul cu anvelopa, mă aștept la peste 10.000").zi, "2026-12-26");
  assert.deepEqual(of("l-am postat luni pe tiktok, sper la 3000").zi, "2026-12-21");
  assert.equal(of("am postat clipul cu ușa, nu mă aștept la mult").pariu, undefined);
  assert.equal(of("am postat clipul cu ușa, mă aștept la 10 comenzi").alt, true);
  const cu = of(
    "am postat asta azi pe TikTok, mă aștept la 5.000: Știi de ce cade frunza? Pomul își închide robinetele.",
  );
  assert.equal(cu.text, "Știi de ce cade frunza? Pomul își închide robinetele.");
});

test("ce seamănă cu o postare trecută în carnet, dar e altceva, rămâne al celorlalți", () => {
  for (const q of [
    "am pus 5 clipuri: 1200, 800, 15.000, 900 și 1100 de vizualizări. care a mers?",
    "am postat clipul cu mingea și n-a mers, ce schimb?",
    "am postat clipul, e bine?",
    "am postat clipul cu ușa, scrie-mi și o descriere",
    "am postat un anunț pe OLX",
    "am pus 300 de lei pe facebook",
    "am pus pe facebook reclama și m-au sunat 3 oameni",
    "am postat 3 clipuri pe săptămână",
    "Am pus copilul la somn și am postat o poză",
    "Am urcat pe munte cu mașina. A fost frumos.",
    "Mă aștept la mult de la voi, colegi!",
    "am postat\nun text\npe rânduri",
    "",
  ])
    assert.equal(carScrieCit(q, AZI), null, q);
});

test("pariul: un interval, un singur număr, peste, sub", () => {
  assert.deepEqual(carInterval("între 2.000 și 5.000"), { a: 2000, b: 5000 });
  assert.deepEqual(carInterval("5000-2000"), { a: 2000, b: 5000 });
  assert.deepEqual(carInterval("vreo cinci mii"), { a: 2500, b: 10000, cam: 5000 });
  assert.deepEqual(carInterval("peste 10k"), { a: 10000, b: null });
  assert.deepEqual(carInterval("cel mult 500"), { a: 0, b: 500 });
  assert.deepEqual(carInterval("20 de comenzi"), { alt: true });
  assert.equal(carInterval("mult"), null);
  assert.equal(carNrDin("12.000"), 12000);
  assert.equal(carNrDin("12,5k de vizualizări"), 12500);
  assert.equal(carNrDin("habar n-am"), null);
});

test("ziua: spusă, socotită sau anul trecut", () => {
  const of = (q, v) => carZi(q, AZI, v)?.zi;
  assert.equal(of("alaltaieri"), "2026-12-23");
  assert.equal(of("acum 2 saptamani"), "2026-12-11");
  assert.equal(of("pe 3.12"), "2026-12-03");
  assert.equal(of("vineri"), AZI);
  assert.equal(of("joi"), "2026-12-24");
  assert.equal(carZi("pe 28 decembrie", "2027-01-04").zi, "2026-12-28");
  assert.equal(of("pe 31 februarie"), undefined);
  assert.equal(of("clipul cu usa"), undefined);
});

test("„clipul cu ușa a făcut 12.000” găsește rândul; când se potrivesc două, întreabă", () => {
  assert.equal(carVrea("clipul cu ușa a făcut 12.000"), null, "fără carnet nu e treaba lui");
  const [a, b, c] = [
    rand({ nume: "Clipul cu ușa roșie", zi: acum(-9) }),
    rand({ nume: "Clipul cu ușa de lemn", zi: acum(-8), retea: "instagram" }),
    rand({ nume: "Pâinea la pungă", zi: acum(-3) }),
  ];
  pune([a, b, c]);
  assert.deepEqual(carVrea("clipul cu ușa a făcut 12.000"), {
    ce: "care",
    ids: [b.id, a.id],
    n: 12000,
  });
  assert.deepEqual(carVrea("pâinea la pungă a făcut 3 mii, e bine?"), {
    ce: "cifra",
    id: c.id,
    n: 3000,
  });
  assert.equal(carVrea("clipul cu ușa de pe tiktok a făcut 900").id, a.id);
  assert.equal(carVrea("ultimul clip a făcut 900").id, c.id);
  assert.deepEqual(carVrea("clipul cu mingea a făcut 900"), { ce: "care", ids: [], n: 900 });
  for (const q of [
    "clipul cu ușa a făcut 40.000, de obicei fac 800",
    "clipul cu ușa a făcut 40.000, ce fac acum?",
    "clipul cu ușa are 30 de secunde",
    "clipul cu mingea a făcut 900, e bine?",
    "am făcut 12.000 de pași azi",
  ])
    assert.equal(carVrea(q), null, q);
  const U = H_TREBI.get("carnet").urmare,
    out = { ce: "care", ids: [b.id, a.id], n: 12000 };
  assert.equal(U("al doilea", { out }).id, a.id);
  assert.equal(U("cea de pe Instagram", { out }).id, b.id);
  assert.equal(U("cea roșie", { out }).id, a.id);
  assert.equal(U("de ce crezi că a mers?", { out }), null);
});

test("rândul se scrie în partea lui, pe luni; pariul nu se mai schimbă, iar ștergerea îl scoate", async () => {
  cuBaza();
  const luna = `data/users/eu/carnet-${new Date().toISOString().slice(0, 7)}`;
  const r = await carAdauga({
    nume: "Clipul cu ușa",
    zi: acum(-1),
    retea: "tiktok",
    text: "x".repeat(3000),
    mut: [M[0], "lovitura-inventata"],
    pariu: { a: 2000, b: 5000 },
  });
  const [doc] = baza.get(luna).randuri;
  assert.equal(doc.text.length <= 600, true);
  assert.deepEqual(doc.mut, [M[0]]);
  assert.ok(!isNaN(Date.parse(doc.pariu.la)));
  await carPunePariu(S.car.L[0], { a: 1, b: 2 });
  assert.deepEqual([S.car.L[0].pariu.a, S.car.L[0].pariu.b], [2000, 5000]);
  /* pus între timp de pe telefon: nu se pierde */
  baza.get(luna).randuri.push(rand({ id: "telefon" }));
  await carPuneCifra(S.car.L[0], 900);
  assert.deepEqual(
    baza.get(luna).randuri.map((x) => [x.id, x.dev?.n]),
    [
      [r.id, 900],
      ["telefon", undefined],
    ],
  );
  for (const x of [...S.car.L]) await carSterge(x);
  assert.equal(baza.has(luna), false);
  S.car.cale = "";
  await assert.rejects(carAdauga({ nume: "x y", zi: AZI }), (e) =>
    /nu se păstrează/.test(e.message),
  );
});

test("spusă de două ori, aceeași postare rămâne un singur rând, iar pariul uitat se poate adăuga", async () => {
  cuBaza();
  S.car.gata();
  const a = await carFace({ om: "am postat pe tiktok clipul cu ușa" }, { ce: "scrie" }),
    b = await carFace(
      { om: "am postat azi pe tiktok clipul cu ușa, mă aștept la 2-5 mii" },
      { ce: "scrie" },
    );
  assert.equal(a.id, b.id);
  assert.deepEqual([S.car.L.length, S.car.L[0].pariu.a], [1, 2000]);
  const c = await carFace(
    { om: "am postat pe tiktok clipul cu ușa, mă aștept la 9-10 mii" },
    { ce: "scrie" },
  );
  assert.equal(c.era, true);
  assert.equal(S.car.L[0].pariu.a, 2000);
  assert.match(carArata(c, {}, { n: 1 }), /Era deja în carnet/);
  /* „între 500 și 900”, după „la cât te aștepți?” */
  const d = await carFace({ om: "am postat pe facebook poza cu echipa" }, { ce: "scrie" });
  assert.match(carArata(d, {}, { n: 1 }), /La cât te aștepți\?/);
  const w = H_TREBI.get("carnet").urmare("între 500 și 900", { out: d });
  await carFace({ om: "" }, w);
  assert.equal(S.car.L.find((r) => r.id === d.id).pariu.b, 900);
});

test("un document plin nu mai primește nimic: scrisul trece în următorul", () => {
  const la = "2026-12-05T10:00:00.000Z",
    mare = Array.from({ length: 150 }, () =>
      rand({ la, text: "ă".repeat(600), q: "ș".repeat(150) }),
    );
  pune(mare.slice(0, 20));
  assert.equal(carDocPentru({ ...rand(), la }), "carnet-2026-12");
  pune(mare);
  assert.equal(carDocPentru({ ...rand(), la }), "carnet-2026-12-2");
  assert.ok(CAR.doc <= 200000);
});

test("din bază trece doar ce are forma unui rând, iar pe ecran nimic nu devine cod", () => {
  const X = '"><img src=x onerror=alert(1)><script>alert(1)</script>';
  for (const bad of [
    null,
    4,
    {},
    { id: "abcd" },
    rand({ zi: "2026-02-31" }),
    rand({ nume: " " }),
    rand({ id: X }),
  ])
    assert.equal(carRow(bad), null);
  const r = carRow(
    rand({
      nume: X,
      text: X,
      q: X,
      retea: X,
      at: X,
      ref: "javascript:alert(1)",
      legi: [X, 4],
      mut: "nu e listă",
      pariu: { a: 9, b: 2, la: AZI },
      fin: { n: "12", la: 5 },
    }),
  );
  assert.deepEqual([r.pariu, r.fin, r.ref, r.legi, r.mut, r.retea], Array(6).fill(undefined));
  S.car.cale = "data/users/eu";
  pune([
    r,
    rand({ nume: X, text: X, zi: acum(-3), pariu: { a: 1, b: 2, la: `${acum(-3)}T10:00:00Z` } }),
  ]);
  for (const html of [
    carArata({ ce: "vezi", retea: "" }, {}, { n: 1 }),
    carArata({ ce: "care", ids: [r.id], n: 5 }, {}, { n: 1 }),
    carArata({ ce: "scrie", id: r.id }, {}, { n: 1 }),
    carLinie(),
  ]) {
    assert.ok(html.length > 50);
    assert.doesNotMatch(html, /<img|<script/);
  }
});

test("fără bază, o spune într-un rând și nu întreabă nimic", async () => {
  const o = await carFace(
    { om: "am postat clipul cu ușa ieri, mă aștept la 5.000" },
    { ce: "scrie" },
  );
  assert.deepEqual(o, { ce: "fara" });
  assert.match(carArata(o), /nu se păstrează nimic/);
  assert.equal(carLinie(), "");
  assert.equal(
    H_TREBI.get("carnet")
      .peLoc({ text: "Bună ziua, avem pâine.", at: "1:0", nume: "", fel: "text" })
      .includes("O postez"),
    false,
  );
});

test("întreabă la 2 zile și la o săptămână, o postare o dată, și tace când i se spune", async () => {
  cuBaza();
  pune([rand({ zi: acum(-1), nume: "Prea nouă" })]);
  assert.equal(carLinie(), "");
  pune([rand({ zi: acum(-2), nume: "De două zile" }), rand({ zi: acum(-60), nume: "Uitată" })]);
  assert.match(
    carLinie(),
    /Cum a mers <b>„De două zile”<\/b>, pus pe TikTok .*Scrie-mi cifra[^]*Nu mai întreba/,
  );
  assert.equal(carLinie().match(/Cum a mers/g).length, 1);
  const r = S.car.L[0];
  assert.deepEqual(carVrea("12.000"), { ce: "cifra", id: r.id, n: 12000 });
  assert.equal(carVrea("12.000 de lei"), null);
  await carPuneCifra(r, 300);
  assert.equal(carDeIntrebat(), null, "la o săptămână mai întreabă o dată, nu mâine");
  assert.equal(carDeIntrebat(acum(5)).id, r.id);
  assert.equal(carLinie(), "", "nu trece la alta în aceeași deschidere");
  pune([rand({ zi: acum(-8), tac: true })]);
  assert.equal(carDeIntrebat(), null);
});

test("cifra unui clip analizat se citește de la analiza lui, nu se scrie a doua oară", () => {
  S.clips = [{ slug: "fantana", real: { d7: { fy: 5200 } } }];
  const r = rand({ ref: "clips/fantana", zi: acum(-9) });
  pune([r]);
  assert.match(carSpus(S.car.L[0]), /5\.200<\/b>, din analiza clipului/);
  assert.equal(S.car.L[0].fin, undefined);
  assert.equal(carDeIntrebat(), null);
  assert.match(carText(), /După o săptămână: 5\.200 \(„Pentru tine”\)/);
  /* „Pentru tine” și toate vizualizările nu se amestecă într-un singur obicei */
  pune([r, ...[900, 1000, 1100].map((n) => rand({ fin: { n, la: AZI } }))]);
  assert.doesNotMatch(carSpus(S.car.L.find((x) => x.ref)), /de obicei/);
});

test("obiceiul și comparația stau numai pe aceeași rețea", () => {
  const mici = [800, 1000, 1200].map((n, i) => rand({ zi: acum(-20 - i), fin: { n, la: AZI } })),
    mari = [90000, 95000, 99000].map((n, i) =>
      rand({ zi: acum(-20 - i), retea: "youtube", fin: { n, la: AZI } }),
    ),
    nou = rand({
      zi: acum(-9),
      fin: { n: 5000, la: AZI },
      pariu: { a: 500, b: 2000, la: `${acum(-9)}T10:00:00Z` },
    });
  pune([...mici, ...mari, nou]);
  const r = S.car.L.find((x) => x.id === nou.id);
  assert.match(
    carSpus(r),
    /Te așteptai la 500–2\.000\. A făcut <b>5\.000<\/b>, de 5 ori mai mult decât de obicei/,
  );
  const D = carDupa(r);
  assert.equal(D.h, "A ieșit mai mult decât te așteptai.");
  assert.match(D.p, /de 5 ori peste ce faci de obicei/);
});

test("cât de bine ghicește: de la zece încolo, cu partea în care greșește; pariul scris târziu nu se numără", () => {
  const p = (n, late = 0, i = 0) =>
      rand({
        zi: acum(-20 - i),
        fin: { n, la: AZI },
        pariu: { a: 1000, b: 3000, la: `${acum(-20 - i + late)}T10:00:00.000Z` },
      }),
    html = () => carArata({ ce: "vezi", retea: "" }, {}, { n: 1 });
  S.car.cale = "data/users/eu";
  pune([p(2000), p(200), p(2000, 5)]);
  assert.deepEqual(carPariuri(), { n: 2, da: 1, sub: 1, peste: 0 });
  assert.match(html(), /1 din 2 au nimerit\. Mai lipsesc 8 /);
  assert.match(html(), /Pariul e scris prea târziu/);
  pune([2000, 2000, 1500, 2500, 900, 200, 300, 100, 250, 5000].map((n, i) => p(n, 0, i)));
  assert.match(
    html(),
    /ai nimerit 4 din 10\..*iese aproape mereu mai puțin decât crezi: de 5 ori din 6/,
  );
});

test("ce merge la el: sub 30 spune cât lipsește, iar ce nu are mișcări scrise nu se numără", () => {
  assert.equal(carMerge().h, "Încă nu știm ce merge la tine.");
  pune([
    ...Array.from({ length: 12 }, (_, i) =>
      rand({ zi: acum(-10 - i), mut: [M[0]], fin: { n: 900 + i, la: AZI } }),
    ),
    ...Array.from({ length: 30 }, (_, i) =>
      rand({ zi: acum(-40 - i), fin: { n: 900 + i, la: AZI } }),
    ),
    rand({ mut: [M[1]] }),
  ]);
  assert.match(carMerge().p, /Mai lipsesc 18 postări pe TikTok/);
  assert.equal(carMerge().tine, undefined);
});

test("printre multe mișcări deodată, norocul nu trece drept dovadă, iar o diferență mare se vede", () => {
  let s = 11;
  const R = () => (s = (s * 16807) % 2147483647) / 2147483647,
    set = (n, ori) =>
      Array.from({ length: n }, (_, i) => {
        const mut = M.slice(0, 10)
          .filter(() => R() < 0.35)
          .slice(0, 4);
        if (!mut.length) mut.push(M[11]);
        const g = Math.sqrt(-2 * Math.log(R())) * Math.cos(6.28 * R());
        return rand({
          zi: carPlus("2026-01-01", i * 2),
          mut,
          fin: { n: Math.round(1000 * 10 ** (0.35 * g) * (mut.includes(M[0]) ? ori : 1)), la: AZI },
        });
      });
  let fals = 0;
  for (let i = 0; i < 25; i++) {
    pune(set(40, 1));
    fals += carMiscari(S.car.L).M.some((m) => m.fel === "sigur");
  }
  assert.ok(fals <= 2, `${fals} alarme false din 25`);
  pune(set(70, 6));
  const [m] = carMiscari(S.car.L).M;
  assert.deepEqual([m.id, m.fel, m.bine], [M[0], "sigur", true]);
  /* celelalte nu trec drept bune numai fiindcă au stat lângă ea */
  assert.ok(
    !carMiscari(S.car.L)
      .M.slice(1)
      .some((x) => x.fel === "sigur"),
  );
  const J = carMerge("tiktok");
  assert.match(J.h, /^Pe TikTok îți merge asta: „.+”\.$/);
  assert.match(J.p, /Din noroc iese așa mai rar de o dată din 100|Din noroc iese așa cam/);
  assert.match(J.p, /feluri deodată[^]*poate fi și subiectul/);
  assert.ok(J.tine);
});

test("o idee nouă care seamănă cu una veche se spune; vorbele din toate postările nu fac asemănarea", () => {
  const vechi = rand({
    zi: acum(-22),
    nume: "Pâinea la pungă",
    q: "De ce se strică pâinea în pungă?",
    text: "Pâinea caldă pusă în pungă de plastic mucegăiește a doua zi. Aburul rămâne înăuntru și coaja se înmoaie.",
  });
  const alte = [
    "Cuptorul nostru are optzeci de ani și e încălzit cu lemne de fag, iar pâinea iese dimineața.",
    "Maiaua crește toată noaptea, iar pâinea o frământă bunica cu mâna dreaptă.",
    "Covrigii cu mac se termină la ora opt, pâinea la ora zece.",
    "Făina de secară vine de la moară, pâinea neagră se vinde vinerea.",
    "Am scăpat tava și pâinea a căzut pe jos chiar lângă ușă.",
  ].map((text, i) => rand({ zi: acum(-30 - i), nume: `Postarea ${i}`, text }));
  pune([vechi, ...alte]);
  const of = (x) => carSeamana({ at: "9:i0", nume: "", ...x })?.id;
  assert.equal(
    of({
      q: "De ce se strică pâinea ținută la pungă?",
      text: "Două pâini, una în pungă de plastic și una în prosop, filmate trei zile. Care mucegăiește?",
    }),
    vechi.id,
  );
  assert.equal(
    of({ text: "Un client a cerut pâinea tăiată felii foarte subțiri pentru nunta fetei lui." }),
    undefined,
  );
  assert.equal(of({ at: vechi.at, text: "" }), undefined);
});

test("același subiect se recunoaște, unul doar din aceeași meserie nu", () => {
  pune([
    rand({
      nume: "Cauciucul cu cuiul în el",
      q: "Poți merge acasă cu cuiul în cauciuc?",
      text: "Un client a venit cu un cui înfipt în cauciuc. Nu l-a scos. Bine a făcut: cuiul ține aerul înăuntru ca un dop.",
    }),
    rand({
      nume: "Periuța tare",
      q: "Periuța tare curăță mai bine?",
      text: "Periuța tare nu curăță mai bine. Zgârie smalțul și împinge gingia în jos. Ia una moale.",
    }),
  ]);
  const of = (text, q = "") => carSeamana({ at: "9:0", nume: "", q, text })?.nume || "";
  assert.equal(
    of("Nu-l scoate. Cuiul ține aerul în cauciuc, ca un dop.", "Ai un cui în cauciuc?"),
    "Cauciucul cu cuiul în el",
  );
  assert.equal(
    of("Dacă ai periuță tare, gingia se retrage. Una moale curăță la fel și nu zgârie smalțul."),
    "Periuța tare",
  );
  for (const t of [
    "Rotim roțile la zece mii de kilometri, ca să se tocească la fel. Durează un sfert de oră.",
    "Copilul se teme de dentist? Lasă-l să numere el dinții ursului, apoi pe ai lui.",
  ])
    assert.equal(of(t), "");
});

test("șase cuvinte la rând, spuse și altădată, ies la iveală; semnul lui se păstrează", async () => {
  cuBaza();
  pune([
    rand({
      zi: acum(-22),
      text: "Vino dimineața, când iese prima tavă din cuptor. Noi suntem aici de la cinci.",
    }),
  ]);
  const nou = "Azi avem covrigi. Vino dimineața, când iese prima tavă din cuptor, și ia-i calzi.";
  const [f] = carFraze(nou);
  assert.equal(f.fraza, "Vino dimineața, când iese prima tavă din cuptor");
  assert.equal(carFraze("Vino dimineața, când iese pâinea.").length, 0);
  /* același text, pus din nou, nu e o frază repetată */
  assert.equal(carFraze("Vino dimineața, când iese prima tavă din cuptor.").length, 0);
  await carSemn(f.fraza);
  assert.equal(carFraze(nou).length, 0);
  assert.equal(baza.get("data/users/eu/carnet").semne.length, 1);
});

test("o mie de rânduri se citesc și se socotesc repede", () => {
  pune(
    Array.from({ length: 1300 }, (_, i) =>
      rand({
        zi: carPlus("2023-01-01", i),
        mut: [M[i % 15], M[(i * 7) % 15]],
        fin: { n: 500 + ((i * 37) % 900), la: AZI },
      }),
    ),
  );
  const t = Date.now();
  carMerge("tiktok");
  assert.ok(Date.now() - t < 5000);
  assert.ok(carMiscari(S.car.L.slice(0, CAR.randuri)).n <= 1000);
});

test("carnetul copiat e text simplu, iar în discuție nu rămân cifrele", async () => {
  const r = rand({
    zi: "2026-12-03",
    nume: "Clipul cu ușa",
    q: "Câte chei umblă prin oraș?",
    pariu: { a: 2000, b: 5000, la: "2026-12-03T12:05:00.000Z" },
    fin: { n: 12000, la: AZI },
  });
  pune([r]);
  assert.match(
    carText(),
    /3 decembrie 2026 · TikTok · Clipul cu ușa\nMă așteptam la 2\.000–5\.000 \(scris [^)]+\)\nDupă o săptămână: 12\.000\nÎntrebarea: Câte chei/,
  );
  const T = H_TREBI.get("carnet");
  S.car.cale = "data/users/eu";
  for (const ce of ["vezi", "cifra", "scrie"]) assert.doesNotMatch(T.text({ ce, id: r.id }), /\d/);
  assert.match(T.acum({ ce: "vezi", retea: "" }), /Clipul cu ușa[^]*12\.000/);
  assert.deepEqual(T.citeste({ ce: "cifra", id: r.id, x: 1 }), { ce: "cifra", id: r.id });
  for (const bad of [{}, null, { ce: "cifra" }, { ce: "care" }, { ce: "constructor" }])
    assert.equal(T.citeste(bad), null);
});

test("numele unui rând sunt primele vorbe spuse, nu ce scrie pentru cine filmează", () => {
  assert.equal(
    carTitlu("[se vede: o oglindă, de aproape]\nFreci cu periuța tare. Ce crezi că iese?"),
    "Freci cu periuța tare",
  );
  assert.equal(carTitlu("[se vede: doar o oglindă]"), "[se vede: doar o oglindă]");
  assert.ok(
    carTitlu("Un rând foarte lung care nu se mai termină și merge tot înainte fără nicio pauză")
      .length <= 60,
  );
});

test("o bază fără partea lui nu strică nimic", async () => {
  S.db = { collection: () => ({ onSnapshot: (_, no) => no({ code: "permission_denied" }) }) };
  S.user = { id: async () => "eu" };
  await carStart();
  assert.equal(S.car.cale, "");
  assert.deepEqual(carGaseste({ nume: "ușa" }), []);
  assert.equal(carCifraCit("clipul cu ușa\na făcut 3"), null);
});

test("mesajele care doar pomenesc o postare, un necaz sau un alt număr nu ajung în carnet", () => {
  for (const q of [
    "bunica a murit ieri, am postat poza ei",
    "am postat poza cu tata, a murit ieri",
    "Am postat clipul nou! Intră pe pagină să-l vezi.",
    "am urcat pozele în drive",
    "am urcat clipul în drive",
    "am pus poza de profil",
    "am pus poza cu mama pe perete ieri",
    "le-am postat pe toate",
  ])
    assert.equal(carScrieCit(q, AZI), null, q);
  S.car.cale = "data/users/eu";
  pune([
    rand({ nume: "Pâinea la pungă", zi: acum(-3) }),
    rand({ nume: "Postarea despre implant", zi: acum(-8) }),
  ]);
  for (const q of [
    "pâinea la pungă are 500 de grame",
    "Pâinea la pungă a luat premiul 1",
    "Implantul are 3 bucăți: șurubul, bontul și coroana.",
    "postarea despre implant are 850 de caractere",
    "postarea despre implant are 3 greșeli",
  ])
    assert.equal(carVrea(q), null, q);
  for (const [q, n] of [
    ["pâinea la pungă a făcut deja vreo 5 mii", 5000],
    ["pâinea la pungă a făcut 3400 în 3 zile", 3400],
    ["pâinea la pungă a făcut pe tiktok 900 de vizualizări și 30 de like-uri", 900],
    ["postarea despre implant are 3400 vizualizari", 3400],
  ])
    assert.equal(carVrea(q)?.n, n, q);
});

test("numele postării: rețeaua din mijloc nu îl taie, iar ce stă între ghilimele nu se socotește", () => {
  const of = (q) => carScrieCit(q, AZI);
  assert.equal(
    of("am postat azi un clip pe tiktok cu baba, mă aștept la 5000").nume,
    "clip cu baba",
  );
  assert.equal(of("am postat duminica trecută clipul cu ușa").nume, "clipul cu ușa");
  assert.equal(of("am postat clipul cu ușa la 18:30, mă aștept la 1000").nume, "clipul cu ușa");
  assert.deepEqual(of("am postat clipul „Miercuri fără carne”, mă aștept la 500-900"), {
    nume: "Miercuri fără carne",
    zi: AZI,
    retea: "",
    pariu: { a: 500, b: 900 },
  });
  assert.equal(
    of("am postat „3 semne că ai bruxism” pe instagram, mă aștept la 800").retea,
    "instagram",
  );
  assert.ok(of("am postat clipul de 30 de secunde cu ușa, mă aștept la 5000").pariu);
  assert.equal(of("am postat clipul cu Ana pe shorts, zic că face 2000").retea, "youtube");
  assert.equal(of("mă aștept la 5.000, am postat clipul cu ușa ieri").pariu.b, 10000);
  assert.equal(carNrDin("10.000.000.000.000"), null);
});

test("pe două rețele deodată, un rând ține una și o spune pe cealaltă", async () => {
  cuBaza();
  S.car.gata();
  const o = await carFace(
    { om: "am postat clipul cu ușa pe facebook și instagram, mă aștept la 300-500" },
    { ce: "scrie" },
  );
  assert.deepEqual([S.car.L[0].retea, o.si], ["facebook", "instagram"]);
  assert.match(
    carArata(H_TREBI.get("carnet").citeste(o), {}, { n: 1 }),
    /doar pe Facebook\.[^]*și pe Instagram/,
  );
});

test("„am postat ceva ieri” întreabă ce, iar răspunsul păstrează ziua și rețeaua", async () => {
  cuBaza();
  S.car.gata();
  const T = H_TREBI.get("carnet"),
    out = T.citeste(await carFace({ om: "am postat ceva ieri pe facebook" }, { ce: "scrie" }));
  assert.equal(out.ce, "ce");
  assert.equal(S.car.L.length, 0);
  for (const q of ["salut", "de ce întrebi?", "nu mai contează", "dă-mi idei de clipuri"])
    assert.equal(T.urmare(q, { out }), null, q);
  await carFace({ om: "clipul cu ușa" }, T.urmare("clipul cu ușa", { out }));
  const [r] = S.car.L;
  assert.deepEqual([r.nume, r.zi, r.retea], ["Clipul cu ușa", acum(-1), "facebook"]);
});

test("documentul rămâne sub limită și după ce vin pariurile și cifrele", async () => {
  cuBaza();
  for (let i = 0; i < 160; i++)
    await carAdauga({
      nume: "ă".repeat(60),
      zi: acum(-1),
      retea: "instagram",
      text: "ș".repeat(600),
      q: "ț".repeat(150),
      mut: M.slice(0, 6),
    });
  for (const r of [...S.car.L]) {
    await carPunePariu(r, { a: 1234567, b: 2345678 });
    await carPuneCifra(r, 1234567);
  }
  assert.ok(baza.size > 1);
  for (const d of baza.values()) assert.ok(new Blob([JSON.stringify(d)]).size <= 200000);
});

test("o bază care tace sau e numai de citit nu ține pagina în loc și nu e luată drept lipsă", async () => {
  cuBaza();
  S.car.gata();
  const doc = S.db.doc,
    was = CAR.stai,
    om = { om: "am postat clipul cu ușa" };
  CAR.stai = 40;
  S.db.doc = () => ({ get: () => new Promise(() => {}) });
  await assert.rejects(carFace(om, { ce: "scrie" }), (e) => /nu răspunde/.test(e.message));
  S.db.doc = (p) => ({
    ...doc(p),
    set: async () => {
      throw { code: "permission-denied", message: "doar de citit" };
    },
  });
  await assert.rejects(carFace(om, { ce: "scrie" }), (e) => /doar de citit/.test(e.message));
  S.db.doc = doc;
  CAR.stai = was;
  assert.equal((await carFace(om, { ce: "scrie" })).ce, "scrie", "scrierile de după merg");
  assert.equal(S.car.L.length, 1);
  /* nu se știe încă dacă are carnet: nu se spune că nu are unde */
  assert.match(carArata({ ce: "tarziu" }, {}, { n: 1 }), /nu răspunde acum/);
});

test("un text de zeci de pagini nu îngheață pagina cât caută frazele repetate", () => {
  pune(
    Array.from({ length: 1000 }, (_, i) =>
      rand({ text: `Cuvinte diferite numărul ${i} pentru postarea asta anume, `.repeat(9) }),
    ),
  );
  const t = Date.now();
  carFraze(`Azi avem ceva nou și ${"altceva mereu pe masă lângă geam ".repeat(1600)}`);
  assert.ok(Date.now() - t < 2000);
});

test("cine postează pe patru rețele nu vede de patru ori mai des un noroc drept dovadă", () => {
  let s = 5;
  const R = () => (s = (s * 48271) % 2147483647) / 2147483647,
    set = (retea) =>
      Array.from({ length: 40 }, (_, i) =>
        rand({
          zi: carPlus("2026-01-01", i),
          retea,
          mut: M.slice(0, 12)
            .filter((_, k) => R() < 0.3 || k === i % 12)
            .slice(0, 4),
          fin: { n: Math.round(1000 * 10 ** (R() + R() - 1)), la: AZI },
        }),
      );
  let fals = 0;
  for (let i = 0; i < 25; i++) {
    pune(["tiktok", "instagram", "facebook", "youtube"].flatMap(set));
    fals += /meargă|merge/.test(carMerge().h);
  }
  assert.ok(fals <= 11, `${fals} din 25`);
});
