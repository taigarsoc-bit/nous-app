// Treburile pe care le face chatul pe lângă întrebări, idei și texte: cum se înscrie una, cum se recunoaște și ce rămâne din
// ea la reîncărcare. Fiecare treabă are și testele ei.
import assert from "node:assert/strict";
import { after, test } from "node:test";
import { atlas, home } from "./acasa.mjs";

const { H_TREBI, hPicked, hPickPrompt, hReadTreaba, hTreaba, hTreabaCeruta, hTrebiAlege } = home;
const { hTreabaLanga, hTextLanga, hTreabaPeLoc } = home;
const proba = {
  nume: "o probă",
  gata: "Proba e gata.",
  alege: "când scrie „proba”; câmpul „cat” e un număr.",
  vrea: (v, text) =>
    v ? (v.cat > 0 ? { cat: v.cat } : null) : /proba/.test(text) ? { cat: 1 } : null,
  limpede: (text) => /^proba limpede/.test(text),
  fara: true,
  text: (out) => `au ieșit ${out.n}`,
  citeste: (out) => (Number.isInteger(out.n) ? { n: out.n } : null),
};
hTreaba("proba-de-test", proba);
after(() => H_TREBI.delete("proba-de-test"));

test("fiecare treabă are tot ce-i trebuie ca să se recunoască, să se arate și să se păstreze", () => {
  for (const [fel, T] of H_TREBI) {
    /* cele care stau doar sub text nu trec prin discuție */
    if (fel === "proba-de-test" || (T.peLoc && !T.face)) continue;
    for (const k of ["nume", "gata"]) assert.ok(T[k]?.length > 3, `${fel}: ${k}`);
    for (const k of ["vrea", "face", "arata", "text", "citeste"])
      assert.equal(typeof T[k], "function", `${fel}: ${k}`);
    assert.equal(T.citeste({}, {}), null, `${fel}: din bază nu se ia orice`);
    assert.equal(T.vrea({}, "bună ziua"), null, `${fel}: un câmp gol nu e o cerere`);
    assert.ok(!T.limpede?.("De ce lasă oamenii coșul plin?"), `${fel}: o întrebare nu e o treabă`);
  }
});

test("Claude află când se cere fiecare și ce câmpuri are", () => {
  assert.match(hTrebiAlege(), /\{"fel":"proba-de-test", …\}: când scrie „proba”/);
  const p = hPickPrompt("fă o probă", atlas);
  assert.match(p, /"idei":null,"treaba":null\}/);
  assert.match(p, /"scrie" și "idei" sunt null/);
});

test("treaba aleasă de Claude câștigă, dar numai dacă are ce-i trebuie", () => {
  assert.deepEqual(hTreabaCeruta({ treaba: { fel: "proba-de-test", cat: 3 } }, "x"), {
    fel: "proba-de-test",
    want: { cat: 3 },
  });
  assert.equal(hTreabaCeruta({ treaba: { fel: "proba-de-test" } }, "x"), null);
  assert.equal(hTreabaCeruta({ treaba: { fel: "constructor", cat: 3 } }, "x"), null);
  assert.equal(hTreabaCeruta({ treaba: "proba-de-test" }, "x"), null);
});

test("fără Claude, treaba se vede din vorbe doar când e limpede", () => {
  assert.deepEqual(hTreabaCeruta(null, "proba limpede, te rog")?.want, { cat: 1 });
  assert.equal(hTreabaCeruta(null, "ce e o proba?"), null);
});

test("o cerere scrisă lângă un text lipit face treaba ei, nu filtrul întreg", () => {
  const text = "Am spart o piatră de râu. Înăuntru era un melc.";
  assert.deepEqual(hTreabaLanga("unde se plictisesc oamenii?", "clip", text), {
    fel: "harta",
    want: { text },
  });
  assert.equal(hTreabaLanga("îi ține până la capăt?", "clip", text).fel, "harta");
  assert.equal(hTreabaLanga("unde pleacă oamenii?", "pagina-produs", text), null);
  /* fără niciun text lipit nu e ce mută: cererea pornește de la zero */
  const singura = "Fă-mi regulamentul pentru un concurs pe Instagram, cu premiu o masă pentru doi.";
  assert.equal(hTextLanga(singura, singura.toLowerCase()), "");
  assert.equal(hTextLanga(singura, null), singura);
  assert.equal(hTextLanga(`Fă-l și pentru LinkedIn: ${text}`, "Fă-l și pentru LinkedIn"), text);
  assert.equal(hTreabaLanga(singura, "intrebare", hTextLanga(singura, singura)), null);
  assert.deepEqual(hTreabaLanga("fă-l și pentru LinkedIn", "text", text), {
    fel: "retele",
    want: { retele: ["linkedin"], text },
  });
  hTreaba("proba-lunga", {
    ...proba,
    langa: (c) => (c === "taie-l" ? { cat: 1 } : null),
    lung: true,
  });
  assert.deepEqual(
    hTreabaLanga("taie-l", "clip", text).want,
    { cat: 1 },
    "textul lung rămâne în mesaj",
  );
  H_TREBI.delete("proba-lunga");
  for (const q of ["", null, "e prea lung?", "verifică asta", "e bun pentru Facebook?"])
    assert.equal(hTreabaLanga(q, "clip", text), null, q);
});

test("un singur lucru deodată: cine cere o treabă nu primește și un text, și idei", () => {
  const v = {
    legi: [],
    treaba: { fel: "proba-de-test", cat: 2 },
    scrie: "text",
    ce: "o postare",
    idei: { de: "clip", despre: "pâine", cate: 3 },
  };
  const p = hPicked(v, atlas, "scrie-mi o postare");
  assert.equal(p.treaba.fel, "proba-de-test");
  assert.equal(p.scrie, null);
  assert.equal(p.idei, null);
});

test("din bază vine doar ce are forma lui", () => {
  const good = { fel: "proba-de-test", want: { cat: 1 }, out: { n: 4, altceva: "x" } };
  assert.deepEqual(hReadTreaba(good), { fel: "proba-de-test", want: { cat: 1 }, out: { n: 4 } });
  for (const bad of [
    null,
    "x",
    { ...good, fel: "nu-exista" },
    { ...good, out: { n: "4" } },
    { ...good, want: null },
  ])
    assert.equal(hReadTreaba(bad), null);
});

test("cine spune lângă o cerere limpede că îi e greu trece întâi pe la Claude, chiar legat cu virgulă", () => {
  Object.assign(globalThis, { hHurt: () => false, hPics: () => 0, hPrev: () => [] });
  const cereri = [
    "Fă-mi un plan de postări pe două săptămâni pentru cofetăria mea",
    "Vând cu 45 de lei, mă costă 14, vreau să dau 20% reducere",
    "Clipul a făcut 12.000 de vizualizări, de obicei fac 800",
    "Am postat ieri clipul cu ușa, mă aștept la 5.000",
    "Au scăzut vizitele din google de la 1200 la 300 din 5 martie",
  ];
  const greu = [
    "simt că mă sufoc",
    "după aia nu mai sunt aici",
    "nu mai dorm de o lună",
    "m-am săturat",
    "el îmi ia toți banii și telefonul",
    "am datorii la cămătari",
    "nu mai am ce da de mâncare la copii",
  ];
  for (const c of cereri) {
    assert.ok(hTreabaPeLoc({ om: c, n: 1 }), c);
    for (const g of greu)
      for (const leg of [", ", ". "])
        assert.equal(hTreabaPeLoc({ om: c + leg + g, n: 1 }), null, c + leg + g);
  }
  /* o vorbă de politețe sau un amănunt de lucru nu costă o întrebare în plus */
  for (const x of [", te rog frumos", ", mă ajuți?", ". Mulțumesc mult de tot"])
    assert.ok(hTreabaPeLoc({ om: cereri[0] + x, n: 1 }), x);
});

test("„ține minte: …” e de ținut minte, chiar dacă în el sunt un preț sau un plan; o postare intră în carnet", () => {
  Object.assign(globalThis, { hHurt: () => false, hPics: () => 0, hPrev: () => [] });
  for (const om of [
    "Ține minte: la noi nu spunem nimănui că luăm 40% adaos la torturi.",
    "Ține minte: vând cu 45 și mă costă 14",
    "Notează: nu facem plan de postări pe două săptămâni",
  ])
    assert.equal(hTreabaPeLoc({ om, n: 1 }), null, om);
  const om = "Notează: am postat ieri clipul cu ușa, mă aștept la 5.000";
  assert.equal(hTreabaPeLoc({ om, n: 1 })?.fel, "carnet");
});
