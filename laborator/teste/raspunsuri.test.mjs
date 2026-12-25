// Răspunsurile omului la întrebarea de pe fișă: ce intră în text, ce nu intră și ce i se spune.
import "./ziua.mjs";
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { home } from "./acasa.mjs";
import { adNew, googleDoc } from "./documente.mjs";

/* o reclamă fără preț, cu reducere și grabă neconfirmate */
const bare = () => {
  const doc = adNew();
  doc.price = {};
  doc.raw = "Rucsac premium de oraș, acum la −40%! Doar azi. Comandă de pe site.";
  doc.analysis.claims.items = [];
  doc.analysis.rewrite.main = {
    head: "Laptopul are locul lui",
    body: "Rucsac de oraș, cu buzunar separat pentru laptop.",
    act: "Comandă de pe site.",
    plus: [],
  };
  return doc;
};
const say = (doc, answer) => home.fApply(doc, home.fAsk(doc).k, answer);
const text = (doc) => home.hCard(doc).noua.copie;

describe("răspunsul la întrebarea de pe fișă", () => {
  it("prețul, prețul dinainte, termenul și faptul intră în text, pe rând", () => {
    const doc = bare();
    assert.equal(home.fAsk(doc).k, "now");
    assert.ok(say(doc, "0").no);
    assert.ok(say(doc, "119").ok);
    assert.match(text(doc), /\n119 lei\.\nComandă de pe site\.$/);
    assert.equal(home.fAsk(doc).k, "old");
    assert.match(say(doc, "99").no, /mai mare decât prețul de acum, 119 lei/);
    assert.ok(say(doc, "199").ok);
    assert.match(text(doc), /Acum 119 lei, înainte 199 de lei: −40%\./);
    assert.doesNotMatch(text(doc), /\n119 lei\./);
    assert.equal(home.fAsk(doc).k, "end");
    assert.match(say(doc, "marți").no, /ziua, și ora/);
    assert.ok(say(doc, "marți, ora 20").ok);
    assert.match(text(doc), /Prețul ăsta ține până marți, ora 20\./);
    assert.deepEqual(doc.confirm, { pret: true, termen: true });
    assert.equal(home.fAsk(doc).k, "fapt");
    assert.ok(say(doc, "20").ok);
    assert.match(text(doc), /^Laptopul are locul lui\nÎncap 20 de litri\./);
    assert.equal(home.fAsk(doc), null);
  });
  it("după o ofertă terminată, fișa întreabă doar cât costă acum", () => {
    const doc = bare();
    doc.raw = "Rucsac de oraș, −40% până pe 10 decembrie. Costă 119 lei. Comandă de pe site.";
    doc.price = { now: "119", old: "199", min30: "199", end: "10 decembrie" };
    assert.equal(home.fAsk(doc).k, "now");
    assert.ok(say(doc, "199").ok);
    assert.match(text(doc), /\n199 de lei\.\nComandă de pe site\.$/);
    assert.deepEqual(doc.price, { now: "199", old: "", min30: "", end: "" });
    assert.ok(!["old", "end"].includes(home.fAsk(doc)?.k));
  });
  it("o analiză veche, deschisă după ce s-a terminat oferta, spune că textul nu mai e bun de pus", () => {
    const doc = bare();
    doc.raw =
      "Rucsac de oraș, 119 lei în loc de 149 lei, până pe 10 decembrie. Comandă de pe site.";
    doc.price = { now: "119", old: "149", min30: "149", end: "10 decembrie" };
    doc.analysis.version = "ad-2";
    doc.analysis.rewrite.main.body =
      "Rucsac de oraș.\n119 lei în loc de 149, până pe 10 decembrie.";
    assert.match(
      home.hCard(doc).stiut[0],
      /s-a terminat pe 10 decembrie.*trimite-mi textul din nou/,
    );
    /* prețul nou s-ar lipi lângă cel vechi, deci nu se cere aici */
    assert.notEqual(home.fAsk(doc)?.k, "now");
    doc.raw = doc.raw.replace("10 decembrie", "10 ianuarie");
    doc.price.end = "10 ianuarie";
    doc.analysis.rewrite.main.body = "Rucsac de oraș.\n119 lei în loc de 149, până pe 10 ianuarie.";
    assert.ok(!home.hCard(doc).stiut.some((t) => /s-a terminat/.test(t)));
  });
  it("vorbe în loc de număr nu trec: mai ales nu devin „Livrarea e gratuită.”", () => {
    for (const k of ["now", "old", "ship", "stoc"])
      for (const said of ["nu știu", "gratis", "habar n-am", "-"])
        assert.match(home.fAnswer(adNew(), k, said).no, /doar un număr/, `${k}: ${said}`);
    assert.match(home.fAnswer(adNew(), "now", "  ").no, /Nu știu/);
  });
  it("„nu știu” scris în căsuță trece mai departe la orice întrebare și nu ajunge în text", () => {
    for (const said of [
      "nu știu",
      "Nu stiu.",
      "nu",
      "habar n-am",
      "n-am măsurat",
      "nu are",
      "-",
      "?",
    ]) {
      const doc = bare(),
        before = text(doc),
        asked = [];
      for (let q; (q = home.fAsk(doc));) {
        asked.push(q.k);
        assert.ok(home.fApply(doc, q.k, said).ok, `${q.k}: ${said}`);
        assert.ok(asked.length < 9, `${said}: ${asked}`);
      }
      assert.ok(asked.includes("now") && asked.includes("fapt"), asked.join());
      assert.equal(text(doc), before, said);
    }
    // Cu o cifră lângă el nu se ghicește; un răspuns care începe la fel rămâne răspuns.
    assert.match(home.fApply(adNew(), "fapt", "nu știu, cam 20").no, /doar răspunsul/);
    const doc = adNew();
    assert.ok(home.fApply(doc, "fapt", "numai 20 de litri").ok);
    assert.match(text(doc), /Încap numai 20 de litri\./);
  });
  it("rândul scris de model intră doar dacă n-aduce o laudă; ce a confirmat omul răspunzând, da", () => {
    const ask = (q, rand) => {
      const doc = claim({ body: "119 lei.", plus: [] });
      doc.analysis.rewrite.fisa = { intreb: { q, rand, dupa: "" }, proba: "Cântărește-l." };
      return home.fAsk(doc);
    };
    for (const [q, rand] of [
      ["Cât cântărește?", "Cea mai bună lumânare de pe piață, testată în laborator: ___ grame."],
      ["Câți litri are cel mai bun rucsac?", "Cel mai bun rucsac are ___ litri."],
      ["Cât ține?", "Garantat ___ ani, iar dacă nu, banii înapoi."],
      ["Câte buzunare are?", "Are ___ buzunare și 5.000 de clienți."],
    ])
      assert.equal(ask(q, rand), null, rand);
    // Fără întrebare rămâne proba de acasă, iar varianta merge și așa.
    for (const [q, rand] of [
      ["Câte fire are cel mai mic buchet?", "Cel mai mic buchet are ___ fire."],
      ["Câte luni garanție dai?", "Garanție ___ luni."],
      ["Câte prăjituri intră într-o cutie mare?", "Într-o cutie mare intră ___ prăjituri."],
      ["Câte grame de făină îi dai seara?", "Porția ei: ___ grame de făină."],
    ])
      assert.equal(ask(q, rand)?.k, "fapt", rand);
  });
  it("livrarea, zilele și stocul", () => {
    const row = (k, v) => home.fAnswer(adNew(), k, v);
    assert.equal(row("ship", "0").rand, "Livrarea e gratuită.");
    assert.equal(row("ship", "18").rand, "Livrarea costă 18 lei.");
    assert.equal(row("zile", "2-3").rand, "Ajunge în 2–3 zile.");
    assert.equal(row("zile", "1").rand, "Ajunge în 1 zi.");
    assert.ok(row("zile", "multe").no);
    assert.equal(row("stoc", "12").rand, "Mai sunt 12 bucăți.");
    assert.equal(row("stoc", "1").rand, "Mai e o singură bucată.");
    assert.ok(row("stoc", "0").no);
    assert.match(row("stoc", "200").spune, /graba nu se mai crede/);
  });
  it("„E adevărat?”: da o lasă, nu scoate propoziția", () => {
    for (const [said, kept] of [
      ["da", true],
      ["nu", false],
    ]) {
      const doc = bare();
      doc.price = { now: "119" };
      doc.confirm = { pret: true, termen: true };
      doc.raw = "Rucsac de oraș, 119 lei.";
      doc.analysis.rewrite.main.body = "Rucsac de oraș. Are fermoar ascuns.";
      doc.analysis.rewrite.main.plus = [{ t: "Are fermoar ascuns.", q: "Are fermoar ascuns?" }];
      assert.equal(home.fAsk(doc).k, "plus");
      assert.ok(home.fApply(doc, "plus", said).ok);
      assert.equal(text(doc).includes("fermoar"), kept, said);
      assert.notEqual(home.fAsk(doc)?.k, "plus");
    }
  });
  /* o variantă cu două idei curate, fără alte întrebări de pus */
  const claim = (main, alts = []) => {
    const doc = bare();
    doc.price = { now: "119" };
    doc.confirm = { pret: true, termen: true };
    doc.raw = "Rucsac de oraș, 119 lei.";
    Object.assign(doc.analysis.rewrite, {
      main: { head: "Pe umăr", act: "", ...main },
      alts: alts.map((x) => ({ act: "", plus: [], ...x })),
    });
    return doc;
  };
  it("„Nu, scoate” scoate tot ce spune asta, oricum ar fi scris, sau nu spune că a scos", () => {
    const said = { t: "Stofa nu lasă apa. / Laptopul rămâne uscat.", q: "Ține la ploaie?" };
    for (const body of [
      "Rucsac de oraș. Stofa nu lasă apa. Laptopul rămâne uscat. 119 lei.",
      "Rucsac de oraș.\nStofa nu lasă apa.\nLaptopul rămâne uscat. 119 lei.",
    ]) {
      const doc = claim({ body, plus: [said] });
      assert.equal(home.fApply(doc, "plus", "nu").spune, "Am scos-o.");
      assert.equal(text(doc).replace(/\n/g, " "), "Pe umăr Rucsac de oraș. 119 lei.");
    }
    // Spusă de mai multe ori, cu alte terminații și în celelalte idei.
    const doc = claim(
      {
        body: "Cheile stau în buzunar ascuns. 119 lei. Din buzunarul ascuns nu cad.",
        plus: [
          { t: "buzunar ascuns", q: "Are buzunar ascuns?" },
          { t: "nu cad", q: "Se închide?" },
        ],
      },
      [{ head: "Unde ți-s cheile?", body: "În buzunar ascuns. 119 lei." }],
    );
    doc.analysis.rewrite.fisa = { prinde: "La „buzunar ascuns” răsuflă ușurat.", pasi: [] };
    assert.ok(home.fApply(doc, "plus", "nu").ok);
    assert.equal(text(doc), "Pe umăr\n119 lei.");
    assert.deepEqual(
      home.hCard(doc).noua.alte.map((x) => x.copie),
      ["Unde ți-s cheile?\n119 lei."],
    );
    // Nici explicația nu mai vorbește de ce a plecat, nici întrebarea despre o vorbă care nu mai e.
    assert.equal(home.hCard(doc).prinde, null);
    assert.notEqual(home.fAsk(doc)?.k, "plus");
    // Când n-ar mai rămâne nimic, o spune și întrebarea rămâne.
    const only = claim({ body: "", plus: [{ t: "Pe umăr", q: "Se poartă pe umăr?" }] });
    assert.match(home.fApply(only, "plus", "nu").no, /nu mai rămâne nimic/);
    assert.equal(text(only), "Pe umăr");
  });
  it("un singur cuvânt inventat pleacă și cu altă terminație; al autorului rămâne", () => {
    const wet = { t: "impermeabil", q: "E impermeabil?" },
      one = claim({
        body: "Rucsac impermeabil de oraș. Buzunare impermeabile. 119 lei.",
        plus: [wet],
      });
    assert.equal(home.fApply(one, "plus", "nu").spune, "Am scos-o.");
    // Numele, plecat și el, se întoarce pe rândul lui, din ce a scris autorul.
    assert.equal(text(one), "Pe umăr\nRucsac de oraș.\n119 lei.");
    // Nici ideea care îi ia locul nu o mai spune.
    const two = claim(
      { head: "Rucsac impermeabil", body: "Stofa e impermeabilă. 119 lei.", plus: [wet] },
      [{ head: "Pleci?", body: "Husă impermeabilă. 119 lei." }],
    );
    assert.equal(home.fApply(two, "plus", "nu").spune, "Am scos-o.");
    assert.doesNotMatch(JSON.stringify(home.hCard(two).noua), /impermeabil/);
    const alt = claim({ body: "119 lei.", plus: [] }, [
      {
        head: "La drum",
        body: "Rucsac matlasat, pentru birou. Laptopul stă în spate, iar mâinile rămân libere. 119 lei.",
        plus: [{ t: "matlasat", q: "E matlasat?" }],
      },
    ]);
    assert.deepEqual(
      home.hCard(alt).noua.alte.map((x) => x.copie),
      ["La drum\nRucsac de oraș.\nLaptopul stă în spate, iar mâinile rămân libere. 119 lei."],
    );
    // „Rucsac” e scris de autor: „nu” scoate doar vorba întrebată, nu tot ce spune el despre rucsac.
    const his = claim({
      body: "Un rucsac mare. Rucsacul de oraș, 119 lei.",
      plus: [{ t: "Un rucsac mare.", q: "E mare?" }],
    });
    his.raw = "Rucsacul mare de oraș, 119 lei.";
    his.analysis.rewrite.main.plus[0].t = "un rucsac";
    assert.ok(home.fApply(his, "plus", "nu").ok);
    assert.equal(text(his), "Pe umăr\nRucsacul de oraș, 119 lei.");
  });
  it("după „Nu, scoate”, fișa nu mai explică și nu mai întreabă nimic despre ce a plecat", () => {
    for (const t of ["buzunarul ascuns", "Cheile stau în buzunarul ascuns."]) {
      const doc = claim({
          body: "Rucsac de oraș cu loc pentru laptop. Cheile stau în buzunarul ascuns. 119 lei.",
          plus: [{ t, q: "Are buzunar ascuns?" }],
        }),
        R = doc.analysis.rewrite;
      doc.analysis.look.cap = [
        { see: "Rucsac de oraș", what: "știe ce e", why: "scrie", ok: true },
        { see: "119 lei", what: "știe cât dă", why: "scrie" },
      ];
      R.fisa = {
        prinde: "Se vede cu laptopul la locul lui.",
        pasi: [{ nou: "Știe că are cheile în buzunarul ascuns" }, { nou: "Vede prețul" }],
        ramane: "un buzunar ascuns pentru chei",
        bun: [],
        intreb: {
          q: "Câte chei încap în buzunarul ascuns?",
          rand: "În buzunarul ascuns încap ___ chei.",
          dupa: "",
        },
        proba: "Pune cheile în buzunarul ascuns.",
      };
      R.image = { keep: [], change: ["Arată de aproape buzunarul ascuns."], text: null };
      const old = structuredClone(R.fisa);
      assert.ok(home.fApply(doc, "plus", "nu").ok);
      const c = home.hCard(doc);
      assert.equal(c.intreb, null);
      assert.doesNotMatch(JSON.stringify(c), /ascuns/);
      assert.match(JSON.stringify(c), /la locul lui[^]*Vede prețul/);
      // O fișă venită după răspuns nu aduce înapoi întrebarea.
      R.fisa = old;
      assert.equal(home.fAsk(doc), null);
    }
  });
  it("prețul și livrarea nu pleacă odată cu propoziția în care stătea ce nu e adevărat", () => {
    const no = (body, t, main = {}, more = {}, price = {}) => {
      const doc = Object.assign(claim({ body, plus: [{ t, q: "Așa e?" }], ...main }), more);
      doc.price = { now: "119", ship: "19", ...price };
      assert.equal(home.fApply(doc, "plus", "nu").spune, "Am scos-o.");
      return text(doc);
    };
    // Propoziția pleacă întreagă, iar ce știe documentul se pune la loc, pe rânduri scurte.
    const act = { act: "Comandă de pe site." },
      name = "Rucsac de oraș.",
      paid = "Livrarea costă 19 lei.";
    for (const [body, t, ...left] of [
      [
        "Rucsac cu fermoar ascuns, 119 lei, livrarea 19 lei",
        "cu fermoar ascuns",
        name,
        "119 lei.",
        paid,
      ],
      ["La 119 lei, rucsacul are fermoar ascuns.", "fermoar ascuns", name, "119 lei."],
      ["Căptușit cu lână, 119 lei, livrarea 19 lei.", "Căptușit cu lână", "119 lei.", paid],
      ["Cu fermoarul ascuns și 119 lei, pleci liniștit.", "fermoarul ascuns", "119 lei."],
      ["Are husă? Are. 119 lei.", "husă", "119 lei."],
      ["Fermoarul e ascuns. El ține cheile. 119 lei.", "ascuns", "119 lei."],
    ])
      assert.equal(no(body, t, act), ["Pe umăr", ...left, "Comandă de pe site."].join("\n"), body);
    // Prețul dinainte se întoarce și el, cu procentul lui.
    assert.equal(
      no("Matlasat, de la 199 de lei la 119 lei.", "matlasat", act, {}, { old: "199" }),
      "Pe umăr\nAcum 119 lei, înainte 199 de lei: −40%.\nComandă de pe site.",
    );
    // Cererea pleacă doar pentru vorba întreagă: „la comandă” nu e „Comandă de pe site”.
    assert.match(
      no("Rucsac făcut la comandă. 119 lei.", "la comandă", act),
      /\nComandă de pe site\.$/,
    );
    // Un preț la care a spus „nu” nu se întoarce.
    assert.doesNotMatch(no("Rucsac de oraș. Livrarea 19 lei.", "Livrarea 19 lei."), /19 lei/);
    // La fel la „Altă idee”.
    const doc = claim({ body: "119 lei.", plus: [] }, [
      {
        head: "La drum",
        body: "Stă bine în spate și lasă mâinile libere. Căptușit cu lână, 119 lei, livrarea 19 lei.",
        plus: [{ t: "Căptușit cu lână" }],
      },
    ]);
    doc.price.ship = "19";
    assert.deepEqual(
      home.hCard(doc).noua.alte.map((x) => x.copie),
      ["La drum\nStă bine în spate și lasă mâinile libere.\n119 lei.\nLivrarea costă 19 lei."],
    );
  });
  it("după „Nu, scoate” nicio propoziție nu rămâne ruptă, vorba nu mai e nicăieri, iar prețul și livrarea rămân", () => {
    const frames = [
        (t) => `La 119 lei, rucsacul are ${t}.`,
        (t) => `Rucsacul are ${t}, costă 119 lei.`,
        (t) => `Rucsacul are ${t}, iar prețul e 119 lei.`,
        (t) => `119 lei, iar rucsacul vine cu ${t}.`,
        (t) => `Pentru 119 lei ai un rucsac care are ${t}, orice ai face.`,
        (t) => `Bretele moi, ${t}, 119 lei.`,
        (t) => `La 119 lei iei rucsacul și ${t}.`,
        (t) => `Primești și ${t}. 119 lei.`,
        (t) => `Rucsacul, cu ${t}! Doar 119 lei?`,
        (t) => `Nu te taie la umeri, are ${t} și ține.\n• 119 lei`,
      ],
      denied = [
        ["fermoar ascuns", "Fermoarul nu se vede.", /fermoar|ascuns/i],
        ["căptușeală de lână", "E căptușit gros. Lâna ține cald.", /căptuș|lân/i],
        [
          "buzunar impermeabil",
          "Stofa e impermeabilă, și buzunarele la fel.",
          /impermeabil|buzunar/i,
        ],
        ["husă pictată manual", "Pictura nu se șterge. O pictăm în atelier.", /husă|pict|manual/i],
        ["curea reglabilă", "Reglezi totul cu un deget.", /curea|regl/i],
        ["garanție 10 ani", "Garantat, orice ai face.", /garan|10/i],
      ],
      short = ["Rucsac de oraș.", "119 lei.", "Livrarea costă 19 lei."],
      cut = (s) => s.split(/(?<=[.!?])\s+|\n/);
    for (const [t, again, kin] of denied)
      for (const frame of frames)
        for (const his of ["", " Nu are husă.", " Lâna se vinde separat."])
          for (const [before, after] of [
            ["", " Livrarea 19 lei."],
            ["Stă drept pe umăr. ", " Se deschide cu o mână. Îl iei și pleci. Livrarea 19 lei."],
          ]) {
            const body = `${before}${frame(t)} ${again}${after}`,
              doc = claim({ body, act: "Comandă de pe site.", plus: [{ t, q: "Așa e?" }] });
            doc.raw = `Rucsac de oraș, 119 lei. Livrarea 19 lei.${his}`;
            assert.equal(home.fApply(doc, "plus", "nu").spune, "Am scos-o.", body);
            const now = text(doc),
              old = new Set([...cut(body), ...short, "Pe umăr", "Comandă de pe site."]);
            for (const s of cut(now)) assert.ok(old.has(s), `${body}\n→ ${s}`);
            assert.doesNotMatch(now, kin, body);
            assert.match(now, /119 lei/, body);
            assert.match(now, /Livrarea (?:costă )?19 lei/, body);
            assert.match(now, /^Pe umăr\n[^]*\nComandă de pe site\.$/, body);
          }
  });
  /* varianta după „Nu, scoate”: raw e textul autorului, body cel nou */
  const refused = (raw, body, t, more = {}) => {
    const { what = "rucsac de oraș", price = {}, act = "", q = `Are ${t}?`, ...main } = more,
      doc = claim({ body, act, plus: [{ t, q }], ...main });
    Object.assign(doc, { raw, what, price });
    assert.equal(home.fApply(doc, "plus", "nu").spune, "Am scos-o.", body);
    return text(doc);
  };
  it("o vorbă lungă pleacă și spusă pe jumătate, iar cifra ei și scrisă în litere", () => {
    const end = "Se deschide cu o mână. Pleci cu mâinile libere. 119 lei.",
      raw = "Rucsac de oraș, 119 lei.";
    for (const [t, told, kin] of [
      [
        "lanternă, busolă și fluier de urgență",
        "Vine cu lanternă, busolă și fluier de urgență. Lanterna ține toată noaptea.",
        /lantern|busol|fluier/i,
      ],
      [
        "Buzunar secret la spate, cu fermoar YKK",
        "Buzunar secret la spate, cu fermoar YKK. Fermoarul nu se blochează.",
        /fermoar|secret/i,
      ],
      [
        "Vine cu husă de ploaie galbenă, impermeabilă.",
        "Vine cu husă de ploaie galbenă, impermeabilă. Husa intră în buzunarul lateral. E galbenă, să te vadă șoferii.",
        /husă|husa|galben/i,
      ],
      [
        "buzunar ascuns din piele întoarsă",
        "Are buzunar ascuns din piele întoarsă. Buzunarul ține cheile. Pielea se înmoaie în timp.",
        /buzunar|piele/i,
      ],
      ["Garanție 5 ani", "Garanție 5 ani. Cinci ani îl repari pe banii mei.", /garan|ani/i],
      ["Rezistă 5 ani", "Rezistă 5 ani. Cinci ani nu mai cauți altul.", /5|cinci/i],
      ["20 de litri", "Încap 20 de litri. Douăzeci de litri ajung pentru un weekend.", /litri/i],
      ["Ține 10 ani", "Ține 10 ani. Zece ani de drumuri cu același rucsac.", /10|zece/i],
    ]) {
      const now = refused(raw, `${told} ${end}`, t);
      assert.doesNotMatch(now, kin, told);
      assert.ok(now.includes(end.slice(0, 40)), now);
    }
  });
  it("după ce a plecat o propoziție nu rămâne nici întrebarea ei, nici „Ce primești:”, nici un „1.” gol", () => {
    const raw = "Rucsac de oraș, 119 lei.",
      end = "Stă bine în spate. 119 lei.";
    for (const [body, t, left] of [
      [
        `Are două buzunare ascunse. Unul pentru chei, altul pentru telefon. ${end}`,
        "două buzunare ascunse",
        end,
      ],
      [`Are trei culori. Alege-o pe a ta: negru, gri sau verde. ${end}`, "trei culori", end],
      [`Cum stau cheile în siguranță? În buzunarul ascuns. ${end}`, "buzunarul ascuns", end],
      [`Ce primești:\n• husă de ploaie\n${end}`, "husă de ploaie", end],
      [
        `Ce primești:\n• rucsacul\n• husă de ploaie\n${end}`,
        "husă de ploaie",
        `Ce primești:\n• rucsacul\n${end}`,
      ],
      [
        "1. Husă de ploaie.\n2. Loc de laptop.\n3. Mâini libere.\n119 lei.",
        "Husă de ploaie",
        "1. Loc de laptop.\n2. Mâini libere.\n119 lei.",
      ],
      // O întrebare la care nu răspundea ce a plecat rămâne.
      [
        `Unde ții laptopul acum? Rucsacul are fermoar ascuns, deci pleci liniștit. ${end}`,
        "fermoar ascuns",
        `Rucsac de oraș.\nUnde ții laptopul acum? ${end}`,
      ],
    ])
      assert.equal(refused(raw, body, t), `Pe umăr\n${left}`, body);
  });
  it("cererea care spunea și ea vorba scoasă lasă locul cererii autorului", () => {
    const go = (t, act) =>
      refused(
        "Rucsac de oraș, 119 lei. Comandă de pe site.",
        `${t}. Stă bine în spate. 119 lei.`,
        t,
        {
          act,
          q: "Așa e?",
        },
      );
    assert.match(
      go("Livrare gratuită", "Comandă azi și livrarea e gratuită."),
      /119 lei\.\nComandă de pe site\.$/,
    );
    assert.match(go("Husă de ploaie", "Comandă azi."), /\nComandă azi\.$/);
  });
  it("prețul și livrarea se întorc cu vorbele autorului: „de la 80 lei” nu devine „80 lei”", () => {
    for (const [raw, body, t, row, no, more] of [
      [
        "Buchete de flori. Prețuri de la 80 lei.",
        "Trandafiri, lalele sau bujori, de la 80 lei, legați cu panglică.",
        "legați cu panglică",
        "Prețuri de la 80 lei.",
        /^80 de lei/m,
        { what: "buchete de flori", price: { now: "80" } },
      ],
      [
        "Torturi la comandă, de la 120 lei/kg.",
        "Tort cu frișcă naturală, de la 120 lei/kg.",
        "frișcă naturală",
        "De la 120 lei/kg.",
        /120 de lei/,
        { what: "torturi" },
      ],
      [
        "Închiriez garsonieră, 300 euro pe lună.",
        "Garsonieră cu parcare, 300 euro pe lună.",
        "cu parcare",
        "300 euro pe lună.",
        /300 euro\.|300 de euro/,
        { what: "garsonieră de închiriat" },
      ],
      [
        "Masaj de relaxare, 150 lei/oră.",
        "Masaj cu uleiuri calde, 150 lei/oră.",
        "uleiuri calde",
        "150 lei/oră.",
        /150 de lei/,
        { what: "masaj de relaxare" },
      ],
      [
        "Săpunuri, 3 la 50 lei.",
        "Săpunuri cu lavandă, 3 la 50 lei.",
        "cu lavandă",
        "3 la 50 lei.",
        /^50 de lei/m,
        { what: "săpunuri" },
      ],
      [
        "Sală pentru nunți, 100 de locuri. Avans 500 lei.",
        "Rezervi cu un avans de 500 lei, înapoiat dacă anulezi.",
        "înapoiat dacă anulezi",
        "Avans 500 lei.",
        /^500 de lei/m,
        { what: "sală de nuntă" },
      ],
      [
        "Rucsac de oraș. Husa costă 30 lei.",
        "Husa matlasată costă 30 lei.",
        "matlasată",
        "Husa costă 30 lei.",
        /^30 de lei/m,
      ],
      [
        "Rucsac de oraș, 119 lei. Livrare gratuită la două bucăți.",
        "Livrare gratuită la două bucăți, în aceeași zi.",
        "în aceeași zi",
        "Livrare gratuită la două bucăți.",
        /Livrarea e gratuită/,
      ],
      [
        "Rucsac de oraș, 119 lei. Livrare 15 lei în oraș, 25 lei în țară.",
        "Livrare cu ambalaj cadou: 15 lei în oraș, 25 lei în țară.",
        "cu ambalaj cadou",
        "Livrare 15 lei în oraș, 25 lei în țară.",
        /Livrarea costă/,
      ],
      [
        "Rucsac de oraș, 119 lei. Livrare de la 15 lei.",
        "Livrare rapidă, de la 15 lei.",
        "rapidă",
        "Livrare de la 15 lei.",
        /Livrarea costă/,
      ],
      // Unde la el e doar suma, rândul scurt ajunge.
      [
        "Rucsac de oraș, 119 lei, livrarea 19 lei.",
        "Rucsac matlasat, 119 lei, livrarea 19 lei.",
        "matlasat",
        "119 lei.\nLivrarea costă 19 lei.",
        /matlasat/,
      ],
    ]) {
      const now = refused(raw, `${body} Stă bine și pleci liniștit la drum.`, t, more);
      assert.ok(`\n${now}\n`.includes(`\n${row}\n`), `${body}\n→ ${now}`);
      assert.doesNotMatch(now, no, body);
    }
  });
  it("telefonul sau adresa scrise de autor nu pleacă odată cu vorba scoasă", () => {
    const tel = ["0722", "123", "456"].join(" "),
      call = `Sună la ${tel}.`,
      place = "Ne găsești pe Strada Mare 5, deschis 9-18.";
    for (const [mine, body, t] of [
      [call, `Rucsac de oraș. Sună la ${tel}, răspund și seara. 119 lei.`, "răspund și seara"],
      [place, "Ne găsești pe Strada Mare 5, cu parcare, deschis 9-18. 119 lei.", "cu parcare"],
    ])
      assert.ok(
        refused(`Rucsac de oraș, 119 lei. ${mine}`, `${body} Stă bine în spate.`, t).includes(mine),
        body,
      );
  });
  it("fără titlu, îi ia locul o propoziție bună de titlu; propoziția autorului, cuvânt cu cuvânt, rămâne", () => {
    const wet = { t: "impermeabil", q: "E impermeabil?" },
      body = "119 lei. Pleci cu mâinile libere la birou. Laptopul stă în spate.",
      doc = claim({ head: "Rucsac impermeabil", body, plus: [wet] });
    assert.ok(home.fApply(doc, "plus", "nu").ok);
    assert.equal(
      text(doc),
      "Pleci cu mâinile libere la birou\nRucsac de oraș.\n119 lei. Laptopul stă în spate.".replace(
        "birou\n",
        "birou.\n",
      ),
    );
    const his = claim({ body: "Buzunarul e impermeabil. 119 lei.", plus: [wet] });
    his.raw = "Rucsac de oraș, 119 lei. Buzunarul e impermeabil.";
    assert.match(home.fApply(his, "plus", "nu").spune, /chiar propoziția ta/);
    assert.equal(text(his), "Pe umăr\nBuzunarul e impermeabil. 119 lei.");
    assert.notEqual(home.fAsk(his)?.k, "plus");
  });
  /* o fișă cu o singură întrebare, cea scrisă de model */
  const asked = (q, rand) => {
    const doc = claim({ body: "Rucsac de oraș. 119 lei.", plus: [] });
    doc.analysis.rewrite.fisa = { intreb: { q, rand, dupa: "" }, proba: "" };
    return doc;
  };
  it("„nu știu”, oricum ar fi scris, nu ajunge în text; unde e o măsură merge doar un număr", () => {
    const weight = () => asked("Cât cântărește?", "Cântărește ___ grame."),
      cloth = () => asked("Din ce e făcută husa?", "Husa e din ___.");
    for (const said of [
      ...["nustiu", "nuștiu", "pai nu stiu", "nici eu nu știu", "chiar nu știu", "sincer nu știu"],
      ...["încă nu știu", "hmm, nu știu", "n am idee", "depinde", "idk", "n/a", "nu știm"],
      ...["nu-mi amintesc", "nu prea știu", "trebuie să măsor", "nu  știu", "cine știe", "să văd"],
      ...["am uitat", "de unde să știu", "n.a.", "skip", "pas", "nuj", "trebuie întrebat"],
      ...["întreb furnizorul", "nimic", "altă întrebare"],
    ])
      for (const doc of [weight(), cloth()]) {
        const before = text(doc);
        assert.ok(home.fApply(doc, "fapt", said).ok, said);
        assert.equal(text(doc), before, said);
        assert.equal(home.fAsk(doc), null, said);
      }
    for (const said of ["mult", "piele", "jumătate de kilogram"])
      assert.match(home.fApply(weight(), "fapt", said).no, /doar un număr/, said);
    // Cu un răspuns lângă el, nu se sare pe tăcute și nici nu se ghicește.
    for (const [doc, said] of [
      [weight(), "sincer nu știu, 20?"],
      [weight(), "nu știu, vreo douăzeci"],
      [cloth(), "nu știu sigur, piele"],
      [cloth(), "piele dar nu știu ce fel"],
      [cloth(), "da"],
    ]) {
      assert.match(home.fApply(doc, "fapt", said).no, /doar răspunsul/, said);
      assert.equal(home.fAsk(doc)?.k, "fapt", said);
    }
    for (const [doc, said, row] of [
      [weight(), "cam 20", "Cântărește cam 20 de grame."],
      [weight(), "douăzeci", "Cântărește douăzeci de grame."],
      [weight(), "5", "Cântărește 5 grame."],
      [cloth(), "piele care nu are miros", "Husa e din piele care nu are miros."],
      [cloth(), "lână, nu poliester", "Husa e din lână, nu poliester."],
      [cloth(), "din piele", "Husa e din piele."],
    ]) {
      assert.ok(home.fApply(doc, "fapt", said).ok, said);
      assert.ok(text(doc).includes(row), `${said}: ${text(doc)}`);
    }
  });
  it("rândul scris de model se ia întreg sau deloc: nimic neconfirmat și nimic tăiat din el", () => {
    // O vorbă pe care n-o confirmă nici întrebarea, nici autorul, nici varianta: nu se întreabă deloc.
    for (const [q, rand] of [
      ["Cât cântărește?", "Verificată de medici: ___ grame."],
      ["Câți litri are?", "___ litri, din piele adevărată."],
      ["Câte ore arde?", "Arde ___ ore, de două ori mai mult decât altele."],
      ["Câte ore arde?", "Arde ___ ore, fără fum și fără miros."],
      ["Câte buzunare are?", "Unic în România: ___ buzunare."],
      ["Câte grame are?", "Are ___ grame. E din aluminiu de avion."],
      ["Câte grame are?", "Are ___ grame deoarece e din aluminiu."],
      ["Câte grame are?", "Are ___ grame din lână merinos pură."],
      ["Câte ore ține?", "Ține ___ ore. Dublu față de altele."],
      ["Câte ore ține?", "Nu se încinge. Ține ___ ore."],
      ["Câte ore ține bateria?", "Bateria ține ___ ore! Nu se încinge."],
      ["Câte ore ține?", "Ține ___ ore pe ploaie."],
      ["Câte kilograme duce?", "Duce ___ kg, dar numai pe podea dreaptă."],
      ["Câte ore ține?", "Ține ___ ore, iar dacă nu, banii înapoi."],
      ["Câte mese sunt?", "___ mese și ___ scaune."],
      // „Cât rezistă” nu e o garanție, iar mânerul din piele nu face buzunarele din piele.
      ["Câți ani rezistă?", "Garanție: ___ ani."],
      ["Câți ani ține?", "Garanție ___ ani."],
      ["Câte buzunare are?", "Are ___ buzunare din piele."],
    ])
      assert.equal(home.fAsk(asked(q, rand)), null, rand);
    for (const [q, rand, said, row] of [
      // Ce spune întrebarea, ce a scris el, numele rubricii și limita rămân.
      [
        "Cât de înalt e cel mai înalt brad?",
        "Cel mai înalt brad are ___ metri.",
        "20",
        "Cel mai înalt brad are 20 de metri.",
      ],
      ["Cât cântărește?", "Greutate: ___ grame.", "20", "Greutate: 20 de grame."],
      ["Câți litri încap?", "Rucsac de oraș, ___ litri.", "20", "Rucsac de oraș, 20 de litri."],
      ["Câte buzunare are?", "Vine cu ___ buzunare.", "20", "Vine cu 20 de buzunare."],
      ["Din ce e făcută?", "Material: ___.", "bumbac", "Material: bumbac."],
      ["Unde vă găsim?", "Adresa: ___.", "Strada Mare 5", "Adresa: Strada Mare 5."],
      [
        "Unde ridică?",
        "Ridicare personală: ___.",
        "din atelier",
        "Ridicare personală: din atelier.",
      ],
      ["Când e gata?", "Termen de lucru: ___.", "două zile", "Termen de lucru: două zile."],
      ["Ce are?", "Pachetul conține: ___.", "rucsac și husă", "Pachetul conține: rucsac și husă."],
      [
        "Câte zile rezistă florile?",
        "Rezistă ___ zile, dacă schimbi apa.",
        "7",
        "Rezistă 7 zile, dacă schimbi apa.",
      ],
      ["Din ce e?", "___, din atelier.", "lână", null],
      ["Din ce e?", "___.", "lână", "Lână."],
    ]) {
      const doc = asked(q, rand);
      assert.equal(home.fAsk(doc)?.k, row ? "fapt" : undefined, rand);
      if (!row) continue;
      assert.ok(home.fApply(doc, "fapt", said).ok, rand);
      assert.equal(text(doc), `Pe umăr\n${row}\nRucsac de oraș. 119 lei.`);
    }
  });
  it("numărul și unitatea: aceeași se scrie o dată, alta îi ia locul, orice altceva se cere din nou", () => {
    const grams = ["Cât cântărește?", "Cântărește ___ grame."],
      strap = ["Cât de lungă e cureaua?", "Cureaua are ___ cm."],
      oven = ["Câte grade are?", "Are ___ de grade."],
      wool = ["Cât la sută e lână?", "___% lână."],
      years = ["Câți ani garanție?", "Garanție ___ ani."],
      go = ([q, rand], said) => home.fApply(asked(q, rand), "fapt", said),
      put = ([q, rand], said) => {
        const doc = asked(q, rand);
        home.fApply(doc, "fapt", said);
        return doc.analysis.rewrite.put?.at(-1).rand;
      };
    for (const [f, said, row] of [
      [grams, "20 g", "Cântărește 20 de grame."],
      [grams, "20g", "Cântărește 20 de grame."],
      [grams, "20 de grame.", "Cântărește 20 de grame."],
      [grams, "20-30", "Cântărește 20-30 de grame."],
      [grams, "peste 1.200", "Cântărește peste 1.200 de grame."],
      [grams, "douăzeci și cinci", "Cântărește douăzeci și cinci de grame."],
      [grams, "20 kg", "Cântărește 20 kg."],
      [grams, "două kile", "Cântărește două kile."],
      [grams, "2,5 kilograme", "Cântărește 2,5 kilograme."],
      [strap, "120", "Cureaua are 120 cm."],
      [strap, "1,2 metri", "Cureaua are 1,2 metri."],
      [strap, "30x20", "Cureaua are 30 x 20 cm."],
      [oven, "220 °C", "Are 220 de grade."],
      [oven, "5", "Are 5 grade."],
      [wool, "80%", "80% lână."],
      [wool, "80 la sută", "80% lână."],
      [years, "1", "Garanție 1 an."],
      [years, "doi ani", "Garanție doi ani."],
    ])
      assert.equal(put(f, said), row, said);
    // Răspunsuri de fiecare zi: „o oră”, „un an”, „una”, „250 g” la „Câtă cafea?”.
    const hours = ["Câte ore ține?", "Ține ___ ore."],
      room = ["Ce suprafață are?", "Are ___ metri pătrați."],
      mp = ["Câți metri pătrați are?", "Are ___ mp."],
      coffee = ["Câtă cafea e în pungă?", "Punga are ___ de cafea."],
      water = ["Câtă apă încape?", "Încape ___ de apă."],
      soon = ["În cât timp ajunge?", "Ajunge în ___ lucrătoare."],
      from = ["Din ce e făcută husa?", "Husa e din ___."];
    for (const [f, said, row] of [
      [hours, "o oră", "Ține o oră."],
      [hours, "una", "Ține o oră."],
      [hours, "o oră și jumătate", "Ține o oră și jumătate."],
      [hours, "8 ore și jumătate", "Ține 8 ore și jumătate."],
      [years, "un an", "Garanție un an."],
      [["Câte zile durează?", "Durează ___ zile."], "o săptămână", "Durează o săptămână."],
      [["Câte zile durează?", "Durează ___ zile."], "o zi", "Durează o zi."],
      [["Câte luni garanție dai?", "Garanție ___ luni."], "un an", "Garanție un an."],
      [room, "55 metri pătrați", "Are 55 de metri pătrați."],
      [mp, "55 de metri pătrați", "Are 55 mp."],
      [["Ce putere are?", "Are ___ W."], "60W", "Are 60 W."],
      [coffee, "250 g", "Punga are 250 g de cafea."],
      [water, "2 litri", "Încape 2 litri de apă."],
      [["Câtă lână are?", "Are ___ lână."], "80%", "Are 80% lână."],
      [soon, "2 zile", "Ajunge în 2 zile lucrătoare."],
      [from, "e din pânză", "Husa e din pânză."],
      [from, "husa e din pânză", "Husa e din pânză."],
      [
        ["Ce scrie pe felicitare?", "Pe felicitare scrie ___."],
        "O idee de cadou",
        "Pe felicitare scrie O idee de cadou.",
      ],
    ])
      assert.equal(put(f, said), row, said);
    // Un număr gol, unde nu se știe de ce anume, se cere din nou cu măsura lui.
    for (const [f, said] of [
      [coffee, "250"],
      [water, "1"],
      [soon, "2"],
    ])
      assert.match(go(f, said).no, /măsura/, said);
    for (const [f, said] of [
      [grams, "20 grame fără husă"],
      [grams, "20 cm"],
      [grams, "20, cu tot cu husă"],
      [strap, "2 kg"],
      [years, "3 luni și ceva"],
      [["Câte culori are?", "Vine în ___ culori."], "roșu și verde"],
    ])
      assert.match(go(f, said).no, /doar un număr/, said);
  });
  it("livrarea și prețurile răspunse se văd mereu; se tac doar când chiar scriu deja în variantă", () => {
    const put = (body, k, v, rand, act = "") => {
      const doc = claim({ body, act, plus: [] });
      doc.analysis.rewrite.put = [{ k, v, rand }];
      return text(doc).split("\n").includes(rand);
    };
    const free = ["ship", "0", "Livrarea e gratuită."],
      paid = ["ship", "19", "Livrarea costă 19 lei."],
      old = ["old", "199", "Acum 119 lei, înainte 199 de lei: −40%."],
      now = ["now", "19", "19 lei."];
    for (const [body, p] of [
      ["Cană de lut. 45 lei, TVA inclus. Livrăm în toată țara.", free],
      ["Cană de lut, 45 lei. O livrăm ambalată, cu felicitare gratuită.", free],
      ["Livrare gratuită peste 200 de lei. Cana, 45 lei.", free],
      ["Cana e 19 lei, o livrăm oriunde în țară.", paid],
      ["Rucsac 119 lei. Husa costă 199 lei.", old],
      ["Rucsac de oraș. Livrarea costă 19 lei.", now],
      ["Rucsac 119 lei. Livrare rapidă, cana 19 lei.", paid],
    ])
      assert.ok(put(body, ...p), body);
    for (const [body, p] of [
      ["Cană de lut, 45 lei, livrare gratuită.", free],
      ["Cană de lut, 45 lei, cu transport inclus.", free],
      ["Cana e 45 lei, livrarea 19 lei.", paid],
      ["Cana e 45 lei. O livrăm cu 19 lei.", paid],
      ["45 lei cana, 19 lei livrarea.", paid],
      ["Rucsac 119 lei, față de 199 de lei.", old],
      ["Cana, 19 lei, livrare inclusă.", now],
      ["Cana e 45 lei. Livrare 19 RON.", paid],
      ["45 lei, iar livrarea, 19 lei.", paid],
      ["45 lei. Livrarea prin curier rapid, în toată țara, 19 lei.", paid],
    ])
      assert.ok(!put(body, ...p), body);
    // Costul livrării din variantă nu ține loc de preț.
    const doc = claim({
      body: "Rucsac de oraș. Livrarea costă 19 lei.",
      act: "Comandă.",
      plus: [],
    });
    Object.assign(doc, { raw: "Rucsac de oraș.", price: { ship: "19" } });
    assert.equal(home.fAsk(doc).k, "now");
    assert.ok(say(doc, "119").ok);
    assert.equal(text(doc), "Pe umăr\n119 lei.\nRucsac de oraș. Livrarea costă 19 lei.\nComandă.");
  });
  it("fără primul rând, îi ia locul o idee curată; cea stricată nu se mai oferă", () => {
    const wool = { t: "Căptușit cu lână", q: "Are căptușeală de lână?" },
      doc = claim({ head: "Căptușit cu lână", body: "119 lei.", plus: [wool] }, [
        { head: "Căptușit cu lână, pentru oraș", body: "119 lei.", plus: [wool] },
        { head: "Pleci la birou?", body: "Rucsac de oraș, 119 lei." },
      ]);
    assert.ok(home.fApply(doc, "plus", "nu").ok);
    const { noua, intreb } = home.hCard(doc);
    assert.equal(noua.copie, "Pleci la birou?\nRucsac de oraș, 119 lei.");
    assert.deepEqual([noua.alte, intreb?.k === "plus"], [[], false]);
  });
  it("ce a plecat nu se întoarce din baza de date, care unește ce e nou cu ce era", () => {
    const merge = (was, now) => {
      const whole = (v) => !!v && typeof v === "object" && !Array.isArray(v);
      for (const [k, v] of Object.entries(now))
        was[k] = whole(v) && whole(was[k]) ? merge(was[k], v) : v;
      return was;
    };
    const wool = { t: "căptușit cu lână", q: "Are lână?" },
      alt = { idea: "b", head: "Pleci la birou?", body: "119 lei." };
    for (const head of ["Rucsac căptușit cu lână", "Pe umăr"]) {
      const main = { idea: "a", head, body: "Rucsac căptușit cu lână. 119 lei.", plus: [wool] },
        doc = claim({ ...main, why: "x", onImage: "119 lei" }, [alt]);
      Object.assign(doc.analysis.rewrite, {
        omul: { win: "autor", n: 3 },
        changed: ["Am pus lâna sus."],
        fisa: { prinde: "La „căptușit cu lână” se încălzește.", lege: "concret", pasi: [] },
      });
      const next = home.hTidy(structuredClone(doc));
      assert.ok(home.fApply(next, "plus", "nu").ok);
      const { price, confirm, analysis } = JSON.parse(JSON.stringify(next)),
        saved = merge(structuredClone(doc), { price, confirm, analysis });
      assert.deepEqual(home.hCard(saved), home.hCard(next));
      assert.equal(home.hCard(saved).prinde, null);
      assert.doesNotMatch(home.hCardText(home.hCard(saved)), /lână/);
      assert.equal(home.secRewriteR(saved), home.secRewriteR(next));
    }
  });
  it("dacă textul lui a câștigat, dar i-a luat locul altă idee, fișa nu mai zice că e al lui", () => {
    const wool = { t: "Rucsac cu lână", q: "Are lână?" },
      doc = claim(
        { idea: "a", head: "Rucsac cu lână", body: "Rucsac de oraș, 119 lei.", plus: [wool] },
        [{ idea: "b", head: "Pleci la birou?", body: "119 lei." }],
      ),
      R = doc.analysis.rewrite;
    Object.assign(R, { omul: { win: "autor", n: 3 }, changed: ["Am pus lâna sus."] });
    assert.equal(home.hCard(doc).noua.own, true);
    home.fApply(doc, "plus", "nu");
    const c = home.hCard(doc);
    assert.equal(c.noua.copie, "Pleci la birou?\nRucsac de oraș, 119 lei.");
    assert.deepEqual([c.noua.own, /deja tare/.test(c.noua.titlu)], [false, false]);
    assert.doesNotMatch(home.secRewriteR(doc), /A câștigat varianta ta|Am pus lâna/);
  });
  it("„A câștigat varianta ta” spune drept ce s-a schimbat la ea", () => {
    const see = (body, changed) => {
      const doc = claim({ idea: "a", head: "", body, plus: [] });
      Object.assign(doc, {
        head: "",
        raw: "Rucsac de oraș. 20 de litri. 119 lei. Livrarea 19 lei.",
      });
      Object.assign(doc.analysis.rewrite, { omul: { win: "autor", n: 3 }, changed });
      return home.secRewriteR(doc);
    };
    assert.match(see("Rucsac de oraș. 20 de litri. 119 lei. Livrarea 19 lei."), /exact cum era/);
    assert.match(
      see("Rucsac de oraș. 20 de litri. Doar 119 lei. Livrarea 19 lei."),
      /se putea strânge/,
    );
    // Scurtat mult, dar numai cu vorbele lui: tot al lui e.
    assert.match(see("Rucsac de 20 de litri. Livrarea 19 lei.", ["x"]), /schimbat doar ce scrie/);
    assert.match(see("Urci cu mâinile libere. 119 lei.", ["x"]), /e scrisă din nou/);
    // Propozițiile lui sunt toate acolo, dar cele mai multe rânduri sunt scrise de altcineva.
    const doc = claim({
      idea: "a",
      head: "Urci scările cu mâinile libere",
      body: "Te-ai dus după pâine și te întorci ca un jongler: chei în dinți, telefon sub bărbie, plasa pe deget. Pune totul în spate și deschide ușa ca un om liniștit. Rucsac de oraș, 20 de litri. 119 lei.",
      plus: [],
    });
    Object.assign(doc, { head: "", raw: "Rucsac de oraș, 20 de litri. 119 lei." });
    Object.assign(doc.analysis.rewrite, { omul: { win: "autor", n: 3 }, changed: ["x"] });
    assert.deepEqual(
      [home.hCard(doc).noua.own, home.hCard(doc).noua.titlu],
      [false, "Reclama ta, mai puternică"],
    );
    assert.match(home.secRewriteR(doc), /e scrisă din nou/);
    Object.assign(doc.analysis.rewrite.main, { head: "Rucsacul tău de oraș", body: doc.raw });
    assert.equal(home.hCard(doc).noua.own, true);
  });
  it("„sunt deja rezolvate” se spune doar când chiar sunt: nu la livrarea unei pagini, nici la ce scrie pe poză", () => {
    const see = (more, main, rewrite = {}) => {
      const doc = Object.assign(claim({ idea: "x", plus: [], ...main }), more);
      doc.analysis.claims.items = [];
      doc.analysis.look = more.look || {};
      Object.assign(doc.analysis.rewrite, rewrite);
      home.putRulesR(doc);
      return home.secGate(doc, false) + home.adMended(doc, doc.analysis.rewrite);
    };
    const page = {
      kind: "pagina-produs",
      head: "Rucsac de oraș",
      raw: "Rucsac din poliester. 20 de litri. 119 lei.\nAdaugă în coș",
    };
    const shop = see(page, { body: "Rucsac din poliester. 119 lei.", act: "Adaugă în coș" });
    assert.match(shop, /De schimbat în varianta ta: 2 lucruri/);
    assert.doesNotMatch(shop, /deja rezolvat|nu mai e aici/);
    const tea = {
        kind: "postare",
        what: "ceai de casă",
        raw: "Ceai de casă, 19 lei.",
        pics: 1,
        look: { pics: 1, texts: [{ i: 1, t: "Vindecă răceala în 2 zile" }] },
      },
      warm = { head: "Ceai cald", body: "Ceai de casă, 19 lei." };
    const still = see(tea, warm, { image: { keep: [], change: [], text: null } });
    assert.match(still, /De schimbat în varianta ta/);
    assert.doesNotMatch(still, /deja rezolvat|nu mai e aici/);
    // Cu alt text pe poză, chiar e rezolvat.
    const fixed = see(tea, warm, { image: { keep: [], change: [], text: "Ceai de casă" } });
    assert.match(fixed, /deja rezolvat[^]*nu mai e aici/);
    // Un singur text propus nu acoperă două poze.
    const both = [
      { i: 1, t: "Vindecă răceala în 2 zile" },
      { i: 2, t: "Slăbești 5 kg în 7 zile" },
    ];
    const two = see({ ...tea, pics: 2, look: { pics: 2, texts: both } }, warm, {
      image: { keep: [], change: [], text: "Ceai de casă" },
    });
    assert.match(two, /De schimbat în varianta ta/);
    assert.doesNotMatch(two, /deja rezolvat|nu mai e aici/);
  });
  it("o promisiune rămasă pe poză nu se dă drept scoasă", () => {
    const boast = "Cea mai ieftină miere din țară",
      know = (image, texts = [{ i: 1, t: boast }]) => {
        const doc = Object.assign(claim({ body: "Miere de salcâm. 119 lei.", plus: [] }), {
          kind: "pagina-produs",
          raw: "Miere de salcâm. 119 lei.",
          pics: texts.length,
        });
        doc.analysis.look = { pics: texts.length, texts };
        doc.analysis.claims.items = [{ ce: boast, fel: "comparație", risc: "mare" }];
        doc.analysis.rewrite.image = { keep: [], change: [], text: image };
        return home.hCard(doc).stiut.join("\n");
      };
    assert.match(know(null), /„Cea mai ieftină miere din țară” a rămas pe poză/);
    assert.doesNotMatch(know(null), /pe dinafară/);
    assert.match(know("Miere de salcâm"), /Am lăsat pe dinafară „Cea mai ieftină/);
    assert.match(
      know("Miere", [
        { i: 1, t: boast },
        { i: 2, t: "Borcan" },
      ]),
      /a rămas pe poză/,
    );
  });
  it("o promisiune e „și în varianta nouă” doar dacă e toată acolo, cu cifrele ei", () => {
    const boast = "Rucsac de 20 de litri care ține 10 ani",
      know = (body) => {
        const doc = claim({ body, plus: [] });
        doc.raw = `${boast}. 119 lei.`;
        doc.analysis.claims.items = [{ ce: boast, fel: "rezultat", risc: "mare" }];
        return home.hCard(doc).stiut.join("\n");
      };
    assert.match(know("Rucsac de 20 de litri. Costă 119 lei."), /pe dinafară „Rucsac de 20/);
    for (const body of [`${boast}. 119 lei.`, "Rucsac de 20 de litri. Ține 10 ani. 119 lei."])
      assert.match(know(body), /e și în varianta nouă/, body);
    // „Ușor” nu spune „cel mai ușor”, iar „100 de grame” nu spune „100%”.
    const says = (ce, body) => {
      const doc = claim({ body, plus: [] });
      doc.raw = `${ce}. 119 lei.`;
      doc.analysis.claims.items = [{ ce, fel: "comparație", risc: "mare" }];
      return home.hCard(doc).stiut.join("\n");
    };
    for (const [ce, body] of [
      ["Cel mai ușor rucsac", "Rucsac ușor de pus în spate. 119 lei."],
      ["Cea mai bună pâine din oraș", "Pâine bună, coaptă la noi în oraș. 119 lei."],
      ["Cel mai ieftin din oraș", "Rucsac de oraș, ieftin. 119 lei."],
      ["100% natural", "Săpun cu unt natural, 100 de grame. 119 lei."],
    ])
      assert.doesNotMatch(says(ce, body), /și în varianta nouă/, ce);
    assert.match(
      says("Cel mai ușor rucsac", "Ai cel mai ușor rucsac. 119 lei."),
      /și în varianta nouă/,
    );
  });
  it("„Altă idee” vine fără ce a găsit a doua citire în plus; dacă nu mai e întreagă, nu vine", () => {
    const plus = [{ t: "Căptușit cu lână de merinos", w: "nu scrie" }],
      alte = (x) =>
        home
          .hCard(claim({ body: "119 lei.", plus: [] }, [{ ...x, plus }]))
          .noua.alte.map((y) => y.copie);
    assert.deepEqual(alte({ head: "Căptușit cu lână de merinos", body: "119 lei." }), []);
    const body = "Căptușit cu lână de merinos. Lâna nu înțeapă. Pleci cu mâinile libere. 119 lei.";
    assert.deepEqual(alte({ head: "La drum, spre birou", body }), [
      "La drum, spre birou\nPleci cu mâinile libere. 119 lei.",
    ]);
    // Din care n-ar rămâne nici jumătate nu mai e o idee.
    assert.deepEqual(alte({ head: "Drum", body: "Căptușit cu lână de merinos. 119 lei." }), []);
  });
  it("la Google, rândurile fixate rămân lângă ale lor după ce pleacă unul", () => {
    const doc = googleDoc(),
      { main } = doc.analysis.rewrite;
    main.plus = [{ t: "Livrare 19 lei", q: "Atât costă livrarea?" }];
    main.pins = [
      { k: "t", i: 2, at: 1 },
      { k: "t", i: 3, at: 2 },
    ];
    assert.ok(home.fApply(doc, "plus", "nu").ok);
    assert.deepEqual(main.pins, [{ k: "t", i: 2, at: 2 }]);
    assert.equal(main.set.t[1].t, "Loc separat de haine");
    assert.doesNotMatch(main.body, /Livrare/);
  });
  it("la „Vezi tot” varianta are aceleași răspunsuri în ea ca pe fișă", () => {
    const doc = claim({ body: "Rucsac de oraș, 119 lei.", act: "Comandă de pe site.", plus: [] }),
      R = doc.analysis.rewrite,
      see = () => home.adPiece(doc, R.main, 0),
      copied = () => {
        const x = home.adFilled(doc);
        return [x.head, x.body, x.act].filter(Boolean).join("\n");
      };
    assert.equal(copied(), text(doc));
    R.put = [
      { k: "ship", v: "19", rand: "Livrarea costă 19 lei." },
      { k: "fapt", v: "20", rand: "Încap 20 de litri.", dupa: "Comandă de pe site." },
    ];
    assert.equal(copied(), text(doc));
    assert.match(text(doc), /119 lei\.\nLivrarea costă 19 lei\.\nÎncap 20 de litri\.\nComandă/);
    assert.match(see(), /Livrarea costă 19 lei\.<br>Încap 20 de litri\./);
    // Celelalte idei și documentul rămân cum erau.
    assert.equal(R.main.body, "Rucsac de oraș, 119 lei.");
    // Dacă varianta spune deja livrarea, răspunsul nu se vede de două ori.
    R.main.body = "Rucsac de oraș, 119 lei, livrarea 19 lei.";
    assert.doesNotMatch(text(doc), /Livrarea costă/);
    // Nimic nu urcă deasupra titlului, chiar dacă prețul e în el.
    Object.assign(R.main, { head: "Rucsac, 119 lei", body: "Pentru oraș." });
    R.put = [{ k: "old", v: "199", rand: "Acum 119 lei, înainte 199 de lei: −40%." }];
    assert.match(text(doc), /^Rucsac, 119 lei\nAcum 119 lei/);
  });
  it("la o pagină, răspunsul și returul stau în primul ecran sau înaintea butonului, nu lipesc bucățile", () => {
    const doc = claim({
      body: "20 de litri.\n119 lei.\n\nHusa se scoate.\nSe spală.",
      act: "Adaugă în coș",
      idea: "x",
      plus: [],
    });
    doc.kind = "pagina-produs";
    doc.analysis.rewrite.put = [{ k: "ship", v: "19", rand: "Livrarea costă 19 lei." }];
    assert.equal(
      home.adFilled(doc).body,
      "20 de litri.\n119 lei.\nLivrarea costă 19 lei.\n\nHusa se scoate.\nSe spală.",
    );
  });
  it("la Google, setul de la „Vezi tot” are și el răspunsul, iar fixările rămân", () => {
    const doc = googleDoc(),
      { main } = doc.analysis.rewrite;
    doc.analysis.rewrite.put = [{ k: "fapt", v: "20", rand: "Încap 20 de litri." }];
    const full = home.adFilled(doc);
    assert.equal(full.set.t.at(-1).t, "Încap 20 de litri");
    assert.match(full.body, /\nÎncap 20 de litri\n\nDescrieri:/);
    assert.equal(main.set.t.length, 3);
    assert.match(home.hCard(doc).noua.copie, /^Titluri:\nÎncap 20 de litri\n/);
  });
  it("la Google, răspunsul intră în set", () => {
    const doc = googleDoc();
    doc.price = {};
    doc.analysis.rewrite.main.set.t.splice(1, 1);
    assert.ok(home.fApply(doc, "now", "119").ok);
    assert.match(home.hCard(doc).noua.copie, /^Titluri:\n119 lei\n/);
  });
});
