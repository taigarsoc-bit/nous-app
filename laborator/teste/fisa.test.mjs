// Fișa, cazul cu cazul: ce spune când lipsește ceva, când a ales AI-ul, când n-are cine termina și unde intră un preț.
import "./ziua.mjs";
import assert from "node:assert/strict";
import { afterEach, beforeEach, describe, it } from "node:test";
import { home } from "./acasa.mjs";
import { adNew, clipNew, filmNew, passDoc, photoNew } from "./documente.mjs";

const { S } = home;
const card = (doc) => home.hCard(doc);
const html = (doc, opt) => home.hCardHtml(card(doc), opt);
const stiut = (doc) => card(doc).stiut.join("\n");

/* o postare despre mai multe feluri de prăjituri, cu o reducere la unul singur */
const cakes = (more = {}) => {
  const doc = adNew();
  Object.assign(doc, {
    kind: "postare",
    name: "Cofetăria de pe colț",
    what: "prăjituri, torturi la comandă și ecler redus, pentru clienții cofetăriei",
    price: {},
    head: "",
    raw: "Prăjituri de casă și torturi la comandă. Facem și livrare. Doar azi, −20% la ecler.",
    ...more,
  });
  doc.analysis.claims.items = [];
  doc.analysis.rewrite.main = {
    head: "Vin musafirii?",
    body: "Găsiți prăjituri de casă și ecler.\nFacem și livrare.",
    act: "Scrieți-ne un mesaj.",
    plus: [],
  };
  delete doc.analysis.rewrite.alts;
  return doc;
};
const answer = (doc, said) => home.fApply(doc, home.fAsk(doc).k, said);

describe("fișa: prețul spune al cui e", () => {
  it("reducerea numește produsul: îl numesc și întrebarea, și rândul, iar rândul nu stă sub livrare", () => {
    const doc = cakes();
    assert.equal(home.fAsk(doc).q, "Cât costă acum (ecler)?");
    assert.ok(answer(doc, "35").ok);
    assert.equal(
      card(doc).noua.copie,
      "Vin musafirii?\nGăsiți prăjituri de casă și ecler.\nEcler: 35 de lei.\nFacem și livrare.\nScrieți-ne un mesaj.",
    );
    assert.match(home.fAsk(doc).q, /^Cât costa înainte \(ecler\)\? Pune cel mai mic preț/);
    assert.ok(answer(doc, "50").ok);
    assert.match(card(doc).noua.copie, /\nEcler: acum 35 de lei, înainte 50 de lei, −30%\.\n/);
    assert.doesNotMatch(card(doc).noua.copie, /Ecler: 35/);
  });
  it("la mai multe produse, fără să se știe la care, prețul nu se mai întreabă", () => {
    const doc = cakes({ raw: "Prăjituri de casă și torturi la comandă. Facem și livrare." });
    assert.notEqual(home.fAsk(doc)?.k, "now");
    // „−10% la casă” spune unde se plătește, nu ce se vinde.
    const desk = cakes({
      what: "tricouri și hanorace",
      raw: "Tricouri și hanorace. −10% la casă.",
    });
    assert.notEqual(home.fAsk(desk)?.k, "now");
  });
  it("un singur produs, oricâte ar avea pe el, primește întrebarea simplă", () => {
    for (const what of [
      "rucsac de oraș, 20 de litri",
      "geantă cu fermoar și curea",
      "buchete de flori proaspete, cu livrare în oraș, pentru orice ocazie",
      "cremă de mâini, 75 ml",
    ]) {
      const doc = cakes({
        what,
        raw: "E gata de pus în coș. Comandă de pe site.",
        name: "Produsul",
      });
      assert.equal(home.fAsk(doc)?.q, "Cât costă acum?", what);
      assert.equal(home.fAnswer(doc, "now", "119").rand, "119 lei.");
    }
  });
  it("răspunsul intră și în ideile de rezervă, nu doar în prima", () => {
    const doc = cakes();
    doc.analysis.rewrite.alts = [
      {
        head: "Cuptorul stă stins",
        body: "Prăjituri de casă și ecler.",
        act: "Sunați-ne.",
        plus: [],
      },
      { head: "Musafiri la ușă?", body: "Avem ecler și torturi.", act: "Scrieți-ne.", plus: [] },
    ];
    answer(doc, "35");
    const { copie, alte } = card(doc).noua;
    assert.equal(alte.length, 2);
    for (const t of [copie, ...alte.map((x) => x.copie)]) assert.match(t, /\nEcler: 35 de lei\.\n/);
  });
});

describe("fișa: când varianta nouă lipsește", () => {
  beforeEach(() => Object.assign(S, { sample: {}, canEdit: true, db: {} }));
  afterEach(() => Object.assign(S, { sample: null, canEdit: false, db: null }));
  const half = () => {
    const doc = adNew();
    delete doc.analysis.rewrite;
    doc.analysis.partial = true;
    return doc;
  };
  it("trimite la un buton doar când butonul există", () => {
    assert.match(html(half()), /Mai am puțin[^]*Apasă „Vezi tot”/);
    assert.match(
      html(half(), { continua: true }),
      /Mai am puțin[^]*Apasă „Continuă” și o termin\./,
    );
    // Desenată o dată în discuție, fișa nu rămâne cu „Continuă” și în listă.
    const c = card(half());
    home.hCardHtml(c, { continua: true });
    assert.doesNotMatch(home.hCardHtml(c), /„Continuă”/);
    S.canEdit = false;
    assert.match(html(half(), { continua: true }), /O poate termina doar cine a făcut analiza\./);
    assert.doesNotMatch(html(half(), { continua: true }), /Apasă/);
    Object.assign(S, { canEdit: true, sample: null });
    assert.match(html(half()), /Aici n-am AI cu care s-o termin\./);
  });
  it("când toate variantele au fost respinse, nu spune că n-au apucat să vină", () => {
    const ad = adNew(),
      R = ad.analysis.rewrite;
    R.main.no = ["cifra 5.000"];
    R.alts = [{ head: "", body: "5.000 de clienți", act: "", no: ["cifra 5.000"] }];
    ad.analysis.partial = true;
    const clip = clipNew();
    clip.analysis.rewrite.items = [];
    clip.analysis.partial = true;
    for (const doc of [ad, clip]) {
      assert.match(
        html(doc, { continua: true }),
        /Nicio variantă n-a trecut de verificare[^]*Apasă „Continuă” și scriu altele\./,
      );
      assert.match(html(doc), /Apasă „Vezi tot”, iar de acolo poți cere altele cu o apăsare\./);
      assert.doesNotMatch(html(doc), /n-a apucat să vină/);
    }
  });
  it("fără AI, reclama spune de ce nu e o variantă nouă și ce schimbă omul, nu doar că poate lua amendă", () => {
    S.sample = null;
    const doc = adNew();
    delete doc.analysis.rewrite;
    doc.analysis.rules = [
      { id: "r22", ok: false, stop: true, detail: "„Doar azi”: scrie ziua și ora" },
      { id: "r1", ok: false, detail: "" },
    ];
    const h = html(doc);
    assert.match(
      h,
      /Aici n-am AI, deci varianta nouă n-o pot scrie\. Îți spun mai jos ce schimbi tu\./,
    );
    assert.match(h, /Ce schimbi acum[^]*Scrie ziua și ora la care se termină oferta/);
    assert.doesNotMatch(h, /mai puternic|Continuă|nu e întreagă|schimb-o și acolo/);
    for (const t of card(doc).numar) assert.doesNotMatch(t, /amendă|undefined/);
  });
  it("un film fără început nou dă textul îmbunătățit întreg și spune motivul adevărat", () => {
    const doc = filmNew();
    delete doc.analysis.open;
    doc.analysis.state = {
      ...doc.analysis.state,
      open: { s: "skip", m: "nu văd unde se termină deschiderea: pune punct" },
    };
    const c = card(doc),
      h = home.hCardHtml(c);
    assert.equal(c.noua.titlu, "Filmul tău, îmbunătățit");
    assert.match(h, /Am schimbat (?:un loc|\d+ (?:de )?locuri) din text\./);
    assert.match(h, /class="acc"[^>]*data-ce="tot">Copiază tot filmul/);
    assert.match(h, /Începutul nu l-am rescris: nu văd unde se termină deschiderea: pune punct\./);
    assert.doesNotMatch(h, /n-a apucat să vină|Copiază începutul/);
    // În chat nu pleacă filmul întreg.
    assert.equal(c.noua.copie, "");
    // Nici schimbări, nici început: motivul rămâne, iar „Continuă” nu se mai promite pentru el.
    doc.analysis.rewrite.edits = [];
    doc.analysis.partial = true;
    const none = html(doc);
    assert.match(none, /Începutul nu l-am rescris/);
    assert.doesNotMatch(none, /n-a apucat să vină/);
  });
});

describe("fișa: ce e de știut", () => {
  it("ce s-a scos se spune ca scos, într-o frază întreagă", () => {
    const doc = adNew();
    doc.analysis.claims.items = [
      { ce: "Calitate superioară la prețuri imbatabile", p: 1, fel: "comparație", risc: "mare" },
      { ce: "cel mai bun de pe piață", p: 1, fel: "comparație", risc: "mare" },
    ];
    assert.match(
      stiut(doc),
      /Am lăsat pe dinafară „[^”]+”(?:, „[^”]+”)* și „[^”]+”, fiindcă ți se poate cere dovada și poți lua amendă\. Dacă varianta veche e deja pusă, schimb-o și acolo\./,
    );
    delete doc.analysis.rewrite;
    assert.match(stiut(doc), /”: ți se poate cere dovada și poți lua amendă\.$/m);
    assert.doesNotMatch(stiut(doc), /schimb-o|pe dinafară/);
  });
  it("un clip: tot ce a pus varianta în plus se numește, nu doar primele două", () => {
    const doc = clipNew(),
      R = doc.analysis.rewrite;
    const said = [
      "Miroase a ars",
      "Se înnegrește peretele",
      "Poate lua foc noaptea",
      "Se topește izolația",
    ];
    R.items = said.map((s) => ({ s: `${s}.`, din: [] }));
    R.plus = said.map((t) => ({ t }));
    const text = stiut(doc);
    for (const t of said) assert.ok(text.includes(`„${t}”`), t);
    assert.match(
      text,
      / și „Se topește izolația”: astea nu le-ai spus tu\. Fă să fie așa la filmare sau scoate vorbele\./,
    );
    R.plus = [{ t: said[0] }];
    assert.match(
      stiut(doc),
      /„Miroase a ars”: asta n-ai spus-o tu\. Fă să fie așa la filmare sau scoate vorba\./,
    );
  });
  it("un clip citit de vidIQ: vorbele pot fi greșite", () => {
    const doc = clipNew();
    assert.doesNotMatch(stiut(doc), /descrierea clipului/);
    doc.scriptFrom = "vidIQ";
    assert.match(
      stiut(doc),
      /Vorbele le-am scos din descrierea clipului, deci poate lipsește sau e greșit vreunul/,
    );
  });
  it("o reclamă: când a doua citire n-a mers, se spune lângă variantă, nu ca risc de lege", () => {
    const doc = adNew();
    assert.doesNotMatch(html(doc), /A doua citire/);
    doc.analysis.rewrite.unread = "fără net";
    assert.match(html(doc), /mai puternică<\/h3><p class="small">A doua citire n-a mers/);
    assert.doesNotMatch(stiut(doc), /citire/);
  });
  it("un clip: când a doua citire n-a venit, se spune și pe fișă", () => {
    const doc = clipNew();
    assert.doesNotMatch(stiut(doc), /N-am apucat să caut/);
    doc.analysis.rewrite.alts = [];
    doc.analysis.rewrite.lack = ["citire"];
    assert.match(
      stiut(doc),
      /N-am apucat să caut ce am pus în plus față de tine\. Citește-l tu întâi\./,
    );
  });
  it("un dialog: fiecare replică pe rândul ei, cu numele în față; notele autorului sunt vorbele lui", () => {
    const doc = clipNew();
    doc.analysis.rewrite.vazut = [];
    doc.analysis.rewrite.items = [
      { s: "Atenție: cade frunza!", by: "Mama", din: [1] },
      { s: "De ce cade?", by: "Ion", din: [2] },
    ];
    const h = html(doc);
    assert.match(h, /<b>Mama:<\/b> „Atenție: cade frunza!”/);
    assert.match(h, /<b>Ion:<\/b> „De ce cade\?”/);
    doc.raw = "Mama: Atenție: cade frunza!\n[pe ecran: intrarea 25 de lei]";
    assert.match(home.hSource(doc), /25 de lei/);
  });
  it("un film: îndoielile celui de-al doilea cititor despre începutul și sfârșitul nou ajung pe fișă", () => {
    const doc = filmNew(),
      O = doc.analysis.open;
    assert.doesNotMatch(stiut(doc), /De verificat/);
    O.main.q = "Anul nu e în film";
    O.end.main.q = "satul are alt nume mai sus.";
    assert.match(stiut(doc), /De verificat în începutul nou: anul nu e în film\./);
    assert.match(stiut(doc), /De verificat în ultimele cuvinte: satul are alt nume mai sus\./);
    // Ce a rămas al lui nu se pune la îndoială.
    O.main.same = true;
    assert.doesNotMatch(stiut(doc), /începutul nou/);
  });
});

describe("fișa: ce nu se știe se spune", () => {
  it("cine a ales e închipuit de AI, iar „am umblat” se spune doar când chiar s-a umblat", () => {
    const clip = clipNew(),
      R = clip.analysis.rewrite;
    R.omul = { win: "autor", of: 5 };
    clip.script = R.items.map((x) => x.s);
    R.items = R.items.map((x, i) => ({ ...x, din: [i + 1], schimbat: false }));
    assert.match(
      html(clip),
      /oameni închipuiți de AI au citit variantele[^]*a ieșit prima a ta\.<\/p>/,
    );
    R.items[0].schimbat = true;
    assert.match(html(clip), /a ieșit prima a ta\. Am umblat doar unde se putea strânge\./);
    R.due = true;
    assert.doesNotMatch(html(clip), /Am umblat/);
    const film = filmNew();
    film.analysis.open.main.same = true;
    film.analysis.open.end.main.same = true;
    assert.match(html(film), /Un om închipuit de AI[^]*a ales-o pe a ta\.<\/p>/);
    for (const doc of [clip, film]) assert.doesNotMatch(html(doc), /Un cititor/);
  });
  it("fără nicio lege în spate, pașii sunt o părere, nu „știut din studii cu .”", () => {
    for (const make of [adNew, clipNew, filmNew, photoNew]) {
      const doc = make(),
        A = doc.analysis;
      assert.match(html(doc), /Știut din studii cu \p{L}/u);
      for (const cap of [A.look?.cap, A.map?.cap, doc.sheet?.cap])
        for (const step of cap || []) delete step.law;
      assert.match(html(doc), /Pașii ăștia sunt o părere, nu vin dintr-un studiu\./);
      assert.doesNotMatch(html(doc), /Știut din studii/);
    }
    const old = passDoc();
    old.nu = [{ ce: "începe cu un salut", de_ce: "nu spune nimic" }];
    delete old.merge;
    delete old.cap;
    const c = home.hPass(old);
    if (c?.creier) assert.match(c.creier.din, /părere/);
  });
  it("numerele din „ce tai” sunt numere: nimic din document nu ajunge cod pe pagină", () => {
    const doc = filmNew();
    doc.analysis.open.fisa.taie = { de_la: "<img src=x onerror=alert(1)>", pana_la: 3 };
    assert.doesNotMatch(html(doc), /<img src=x|Undefined|–3/);
    doc.analysis.open.fisa.taie = { de_la: 2, pana_la: 3 };
    assert.match(html(doc), /propozițiile 2–3\.<\/p>/);
    doc.analysis.open.fisa.taie.de_ce = "spun același lucru";
    assert.match(html(doc), /propozițiile 2–3\. Spun același lucru\.<\/p>/);
  });
});
