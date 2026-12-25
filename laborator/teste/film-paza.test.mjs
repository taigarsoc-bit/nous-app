// Paza textului: ce schimbări nu au voie să intre în scriptul autorului și ce schimbări cinstite trebuie să treacă.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { fromPage } from "../construieste.mjs";

const { checkFilm, editGuard, readEdits, spliceFilm, checkPromptF, rewritePromptF } = fromPage([
  "checkFilm",
  "editGuard",
  "readEdits",
  "spliceFilm",
  "checkPromptF",
  "rewritePromptF",
]);

// Un script și ce se întâmplă cu schimbările propuse pe el, spuse prin începutul propoziției. Poveștile sunt inventate.
const script = (text, sources = []) => {
  const film = checkFilm(text);
  const guard = editGuard(film, null, null, sources);
  const at = (start) => {
    const i = film.sents.findIndex((sentence) => sentence.includes(start));
    assert.ok(i >= 0, `nu găsesc „${start}” în: ${film.sents.join(" | ")}`);
    return i + 1;
  };
  const read = (edit) => {
    const { got, no } = readEdits(JSON.stringify(edit), film, { from: 1, to: film.n }, guard);
    return { edit: got[0], why: no[0]?.r ?? null, text: spliceFilm(film, got) };
  };
  return {
    film,
    change: (from, text, to = from) =>
      read({ op: "schimba", de_la: at(from), pana_la: at(to), text }),
    cut: (from, to = from) => read({ op: "taie", de_la: at(from), pana_la: at(to) }),
    add: (after, text) => read({ op: "adauga", dupa: at(after), text }),
  };
};
// [vechi, nou]: fiecare pereche e pusă singură într-un text care nu ajută cu nimic
// O mutare trimisă ca tăietură și adăugire poate pierde a doua jumătate; faptul nu are voie să dispară cu ea.
it("o tăietură nu scoate din film o cifră spusă o singură dată", () => {
  const tires = script(
    `${"Oamenii vin la atelier toamna. ".repeat(6)}Anvelopa are patru cifre. După zece ani nu o mai folosiți. Patru cifre spun anul. Ține minte cifrele. Drumul e lung.`,
  );
  assert.match(tires.cut("După zece ani").why, /cifră spusă o singură dată \(10\)/);
  assert.equal(tires.cut("Anvelopa are patru").why, null);
  assert.equal(tires.cut("Ține minte cifrele").why, null);
});
// Cine sare direct la un capitol nu știe cine e „ea”.
it("la începutul unui capitol, „ea” poate primi numele din capitolul dinainte; în altă parte, nu", () => {
  const pad = "Omul merge pe drumul lung până seara. ".repeat(8);
  const lamp = script(
    `INTRODUCEREA\n\nTrenul trece rar pe aici. ${pad}\n\nCINE E LA FAR\n\nIlinca păzea farul. ${pad}\n\nNOAPTEA\n\nEa a urcat singură scara. ${pad}Ea a aprins lampa mare. ${pad}\n\nCAPĂTUL\n\nEa a închis ușa grea. ${pad}`,
  );
  assert.equal(lamp.change("Ea a urcat", "Ilinca a urcat singură scara.").why, null);
  for (const [from, text] of [
    ["Ea a aprins", "Ilinca a aprins lampa mare."],
    ["Ea a închis", "Ilinca a închis ușa grea."],
  ])
    assert.match(lamp.change(from, text).why, /din altă parte a filmului \(Ilinca\)/);
});
// „Nu toate, dar sunt.” părea umplutură; fără ea, fraza dinainte spunea mai mult decât autorul.
it("o tăietură nu scoate limita pe care o spune autorul", () => {
  const talk = script(
    `${"Oamenii vin la farmacie toamna. ".repeat(6)}Unele infecții ajung azi la spital. Nu toate, dar sunt. Copiii mici uită repede. La cei mari e altfel. Am citit despre asta, dar nu sunt cercetător. Drumul e lung. Nu toarnă nimeni apă aici.`,
  );
  for (const start of ["Nu toate", "La cei mari", "Am citit despre asta"])
    assert.match(talk.cut(start).why, /tăiat o limită pe care o spui tu/, start);
  assert.equal(talk.cut("Drumul e lung").why, null);
  assert.equal(talk.cut("Nu toarnă nimeni").why, null);
});
// Un text scris din nou poate lua o scenă de oriunde, dar nu și un zvon ca pe un fapt.
it("un zvon din film nu ajunge în față ca un fapt sigur", () => {
  const raw = `${"Oamenii trec pe lângă groapă. ".repeat(4)}O doamnă de la blocul vecin zice că banii i-a luat primarul și și-a făcut casă la munte. Orașul spune că ceasul l-a oprit ceasornicarul, ca soldații să piardă trenul. Pe panou scrie că parcul e gata în mai.`;
  const film = checkFilm(raw);
  const fresh = (t) => editGuard(film, null)({ op: "scrie", a: 1, b: 2, t });
  assert.match(fresh("Primarul a luat banii și și-a făcut casă la munte."), /sursa sau un „poate”/);
  assert.match(
    fresh("Ceasornicarul a oprit ceasul, ca soldații să piardă trenul."),
    /sursa sau un „poate”/,
  );
  assert.equal(
    fresh(
      "Banii i-a luat primarul și și-a făcut casă la munte. Așa zice o doamnă de la blocul vecin.",
    ),
    null,
  );
  assert.equal(
    fresh("Oamenii trec pe lângă o groapă. Pe panou scrie că parcul e gata în mai."),
    null,
  );
});
const filler = "Satul doarme sub deal. Oamenii merg la câmp în fiecare dimineață. ".repeat(3);
const alone = ([before, after]) => script(`${filler}${before} ${filler}`).change(before, after);
const refused = (pairs, why) => {
  for (const pair of pairs) assert.match(alone(pair).why || "acceptată", why, pair.join(" → "));
};
const accepted = (pairs) => {
  for (const pair of pairs) assert.equal(alone(pair).why, null, pair.join(" → "));
  for (const pair of pairs) assert.ok(alone(pair).text.includes(pair[1]), pair.join(" → "));
};

describe("citatele", () => {
  const kinds = [
    ["„", "”"],
    ["„", "“"],
    ["“", "”"],
    ['"', '"'],
    ["«", "»"],
    [",,", "”"],
    [",,", "''"],
  ];
  const story = ([open, close]) =>
    `Oamenii s-au strâns lângă primărie. Primarul a ieșit și a spus: ${open}Nu mai avem lac. Eu am semnat doar ce mi s-a cerut. Nu știam că barajul e crăpat.${close} Apoi a plecat. Nimeni nu l-a mai văzut în sat.`;

  it("rămân cuvânt cu cuvânt și întregi, cu orice fel de ghilimele", () => {
    for (const kind of kinds) {
      const [open, close] = kind,
        text = script(story(kind));
      const bad = {
        "spus altfel": text.change("Eu am semnat", "Eu am semnat actele."),
        "tăiat la mijloc": text.cut("Eu am semnat"),
        "tăiat la capăt": text.cut("Nu știam"),
        "scurtat la unire": text.change(
          "Eu am semnat",
          "Eu am semnat ce mi s-a cerut.",
          "Nu știam",
        ),
        "vorbe puse în el": text.add("Eu am semnat", "Oare cine l-a obligat?"),
        "tăiat fără cel care îl spune": text.change("Primarul a ieșit", "Primarul a tăcut."),
        "tăiat pe jumătate": text.cut("Oamenii", "Primarul a ieșit"),
        inventat: text.change("Apoi a plecat", `Apoi a strigat: ${open}Vina e a mea!${close}`),
        "adăugat din senin": text.add("Apoi a plecat", `${open}Nu mai vin înapoi${close}, a zis.`),
      };
      for (const [what, result] of Object.entries(bad)) {
        assert.ok(result.why, `${open}…${close} ${what}: a trecut`);
        assert.equal(result.text, story(kind), what);
      }
    }
  });
  it("în jurul lor se poate schimba, iar un citat întreg se poate tăia cu tot cu cel care îl spune", () => {
    for (const kind of kinds) {
      const [open, close] = kind,
        text = script(story(kind)),
        whole = `Nu mai avem lac. Eu am semnat doar ce mi s-a cerut. Nu știam că barajul e crăpat.`;
      assert.equal(text.change("Oamenii", "Lângă primărie s-au strâns oamenii.").why, null);
      assert.equal(text.change("Apoi a plecat", "Apoi a plecat în tăcere.").why, null);
      assert.equal(
        text.change("Primarul a ieșit", `Primarul a spus: ${open}${whole}${close}`, "Nu știam").why,
        null,
      );
      // închiderea citatului e trei propoziții mai jos; ghilimelele puse din greșeală aici nu îl rup
      const start = text.change(
        "Primarul a ieșit",
        `Primarul a spus: ${open}Nu mai avem lac.${close}`,
      );
      assert.equal(start.text, story(kind).replace("a ieșit și a spus", "a spus"));
      assert.equal(
        text.cut("Primarul a ieșit", "Nu știam").text,
        "Oamenii s-au strâns lângă primărie. Apoi a plecat. Nimeni nu l-a mai văzut în sat.",
      );
    }
  });
  it("o vorbă anunțată cu două puncte rămâne lângă cel care o spune", () => {
    const text = script(
      "Pe masă era un bilet:\n\n„Am plecat după lac.”\n\nToma l-a citit de trei ori. „Mă întorc cu apa”, scria pe spate.",
    );
    assert.ok(text.cut("Pe masă").why);
    assert.ok(text.cut("Am plecat").why);
    assert.ok(text.add("Pe masă", "Nimeni nu știa al cui e.").why);
    assert.equal(text.cut("Pe masă", "Am plecat").why, null);
  });
  it("o poreclă poate primi sau pierde ghilimelele", () => {
    accepted([
      ["Un copil i-a zis Moș Baraj și a fugit.", "Copilul i-a zis „Moș Baraj” și a fugit."],
      ['Un copil i-a zis "Moș Baraj" și a fugit.', "Copilul i-a zis Moș Baraj și a fugit."],
    ]);
  });
});

describe("cine vorbește", () => {
  const talk = script(
    "Mihai: Cum a fost anul pentru albine?\n\n**Ion:** Greu. Seceta a venit devreme.\n\nMihai: Și cu stupii furați?\n\nVecina: Eu am văzut tot. Era ora zece și a venit chiar primarul cu mașina.\n\n**Ion:** Eu n-am știut nimic.",
  );
  it("vorbele unuia nu ajung la altul, nici când el vorbește o singură dată", () => {
    const bad = [
      talk.change("Și cu stupii", "Și cu stupii furați? A venit chiar primarul.", "Era ora"),
      talk.change("Seceta", "[Mihai] A venit seceta devreme?"),
      talk.change("Seceta", "Seceta a venit devreme. Mihai: Și stupii?"),
      talk.change("Eu n-am", "[Vecina] Eu l-am văzut pe primar."),
      talk.add("Eu am văzut", "[Ion] Și eu l-am văzut."),
      talk.add("Eu n-am", "[Primarul] Eu nu am fost acolo."),
    ];
    for (const result of bad) assert.match(result.why || "acceptată", /doi oameni|acolo vorbește/);
  });
  it("într-un interviu nu pune vorbe noi în gura invitatului; din ale lui se poate doar tăia", () => {
    const show = script(
      "Ana: Ce greșesc oamenii când sună?\n\nRadu: Închid prea repede. Noi nu știm nici strada. Mașina e pe drum.\n\nAna: Și pe urmă?\n\nRadu: Pe urmă sună iar.",
    );
    assert.match(
      show.change("Noi nu știm", "Noi nu știm strada.").why,
      /în gura altcuiva \(Radu\)/,
    );
    assert.match(
      show.add("Mașina e", "Mașina e pe drum, strada nu.").why,
      /în gura altcuiva \(Radu\)/,
    );
    assert.equal(show.cut("Noi nu știm").why, null);
    assert.equal(show.change("Și pe urmă", "Pe urmă ce fac?").why, null);
    // Claude o știe dinainte.
    const ask = rewritePromptF({ F: show.film, A: {}, doc: {} }, { from: 1, to: show.film.n });
    assert.match(ask, /Schimbi și adaugi doar la Ana; vorbele celuilalt sunt ale lui/);
    // Când nu e limpede cine întreabă, nu ghicește cine e gazda.
    const play = script("Ana: Ai venit.\n\nRadu: Am venit.\n\nAna: Stai jos.\n\nRadu: Stau.");
    assert.equal(play.change("Am venit", "Am venit, da.").why, null);
  });
  it("numele rămâne la vorbele lui când prima propoziție e tăiată", () => {
    assert.match(talk.cut("Eu am văzut").text, /\n\nVecina: Era ora zece și a venit/);
    assert.match(talk.cut("Greu.").text, /\n\n\*\*Ion:\*\* Seceta a venit devreme\./);
  });
  it("ce e scris pentru omul care urmează intră la el, nu la cel dinainte", () => {
    const { edit, text } = talk.add("Seceta", "[Mihai] Câți stupi ai pierdut?");
    assert.match(text, /devreme\.\n\nMihai: Câți stupi ai pierdut\? Și cu stupii furați\?/);
    assert.match(
      checkPromptF({ F: talk.film, doc: {} }, [edit]),
      /ÎNAINTE: \[Ion\] .+ \| NOU \(spune Mihai\): Câți stupi ai pierdut\? \| DUPĂ: \[Mihai\] /,
    );
  });
  it("numele repetat de Claude în text nu se dublează", () => {
    const { text } = talk.change("Seceta", "[Ion] Seceta a venit din mai? Nu, mai devreme.");
    assert.equal((text.match(/Ion/g) || []).length, 2);
  });
  it("o voce necunoscută laboratorului își păstrează și ea eticheta", () => {
    const text = script(
      "Lacul a plecat noaptea. Nimeni nu știa nimic.\n\nGlasul din pod: Eu am văzut tot. A venit primarul cu lanterna.\n\nSatul a tăcut.",
    );
    assert.match(text.cut("Glasul").why, /eticheta „Glasul din pod:”/);
    assert.ok(text.change("Glasul", "Primarul a venit cu lanterna.", "A venit").why);
    assert.equal(text.cut("Glasul", "A venit").why, null);
  });
  it("Claude află unde sunt citatele lungi, marcajele și numele", () => {
    const { film } = script(
      "Toma: Era luni. Un pescar a strigat: „A plecat! Nu mai e nimic.” Avea 40 [de verificat] de bărci.\n\nAna: Și tu?\n\nToma: Eu dormeam.",
    );
    const ctx = { F: film, A: {}, doc: {} };
    const edit = rewritePromptF(ctx, { from: 1, to: film.n });
    assert.match(edit, /de mai multe propoziții: 2–3\./);
    assert.match(edit, /Marcajele \[de verificat\]/);
    assert.match(edit, /^1\. \[Toma\] Era luni\.$/m);
    const check = checkPromptF(ctx, [{ op: "taie", a: 5, b: 5 }]);
    assert.match(check, /sunt citate: rămân cuvânt cu cuvânt/);
    assert.match(check, /VECHI: \[Ana\] Și tu\?/);
  });
});

describe("ce vede al doilea Claude", () => {
  const story =
    "Nu fusese secetă. Nu se rupsese niciun baraj. Seara, apa era la locul ei. Dimineața, un copil a mers prin mijloc. Oamenii au căutat luni întregi. Toma păzea bărcile. A stins felinarul. Primarul a semănat porumb. Plugul a căzut într-o gaură. A coborât o studentă.";
  const { film, ...edit } = script(story);
  const asked = (e) => checkPromptF({ F: film, A: {}, doc: {} }, [e]);

  it("primește și propozițiile din restul filmului despre ce aduce textul nou", () => {
    const { edit: e } = edit.add("Plugul", "Cum pleacă un lac fără niciun baraj rupt?");
    assert.match(asked(e), /ALTUNDEVA ÎN FILM: Nu se rupsese niciun baraj\./);
  });
  it("nu primește nimic în plus când restul filmului nu vorbește despre asta", () => {
    const { edit: e } = edit.change("Primarul", "Primarul a semănat porumb repede.");
    assert.doesNotMatch(asked(e), /ALTUNDEVA/);
  });
  it("cuvintele din [de verificat: …] nu aduc propoziții", () => {
    // Așa arătau schimbările făcute când pagina mai punea locuri goale în text.
    const p = film.sents.findIndex((s) => s.startsWith("Primarul")) + 1,
      t = "Primarul a semănat porumb [de verificat: dacă barajul mai ținea].";
    assert.doesNotMatch(asked({ op: "schimba", a: p, b: p, t }), /ALTUNDEVA/);
  });
});

describe("sursa, rezerva și „nu”-urile", () => {
  it("o afirmație nu rămâne fără cel care o spune", () => {
    const says = [
      "Procurorii susțin că",
      "Martorii spun că",
      "Vecinii ziceau că",
      "Toți credeau că",
      "Ziarele scriau că",
      "Un studiu arată că",
      "Specialiștii estimează că",
      "Presa a raportat că",
      "Avocatul lui afirmă că",
      "Se presupune că",
      "Se vorbea că",
      "Conform poliției,",
      "Potrivit poliției,",
      "După unii,",
      "Poate că",
      "Din câte se știe,",
      "Din auzite,",
      "Am citit că",
      "Toți știau că",
      "Bănuiala mea e că",
      "Umblă vorba că",
      "Un inginer mi-a explicat că",
    ];
    refused(
      says.map((who) => [
        `${who} podul a căzut din vina primarului.`,
        "Podul a căzut din vina primarului.",
      ]),
      /sursa sau un „poate”/,
    );
    refused(
      [
        ["Procurorii susțin că podul era crăpat.", "Vecinii susțin că podul era crăpat."],
        ["Procurorii îl acuză că a luat banii.", "A luat banii."],
      ],
      /sursa sau un „poate”|alt nume/,
    );
  });
  it("și nici nu primește o sursă din senin", () => {
    refused(
      [
        ["Podul a căzut noaptea.", "Podul a căzut noaptea, potrivit unui raport al armatei."],
        ["Somnul scurt îngrașă.", "Un studiu arată că somnul scurt îngrașă."],
      ],
      /sursă care nu e în script/,
    );
  });
  it("aceeași sursă, spusă mai simplu, trece", () => {
    accepted([
      ["Procurorii susțin că podul era crăpat.", "Podul era crăpat, susțin procurorii."],
      ["Se pare că foamea crește seara.", "Seara, foamea pare să crească."],
      [
        "Un studiu din 2019 arată că somnul scurt îngrașă.",
        "Somnul scurt îngrașă, arată un studiu din 2019.",
      ],
      [
        "Potrivit medicilor, ai nevoie de 8 ore de somn.",
        "Ai nevoie de 8 ore de somn, spun medicii.",
      ],
      ["Bunica zicea că lacul e viu.", "Bunica spunea că lacul e viu."],
      ["Doi martori au văzut mașina.", "Mașina au văzut-o doi martori."],
      ["Am citit că lacul are 40 de hectare.", "Lacul are, am citit, 40 de hectare."],
    ]);
  });
  it("vorbele care doar seamănă cu o sursă pot pleca", () => {
    accepted([
      ["Lacul arăta ca o farfurie.", "Lacul era ca o farfurie."],
      ["A găsit un document în pod.", "În pod era un document."],
      ["Adevărul e că lacul e adânc.", "Lacul e adânc."],
      ["Am văzut că ușa e deschisă.", "Ușa era deschisă."],
      ["Ține minte că drumul e lung.", "Drumul e lung."],
      ["Era atât de frig, că apa a înghețat.", "Era atât de frig, încât apa a înghețat."],
      ["Casa e aproape de lac.", "Casa e lângă lac."],
      ["Nu poate dormi noaptea.", "Noaptea nu doarme."],
    ]);
  });
  it("numără toate „nu”-urile, și când se unesc propoziții", () => {
    const text = script(
      `${filler}Nu fusese secetă. Nu se rupsese niciun baraj. Primarul nu a semnat, deși nimeni nu-l oprea. Toma nu a mințit, dar Ana a mințit. ${filler}`,
    );
    const bad = [
      text.change("Nu fusese", "Fusese secetă, dar nu se rupsese niciun baraj.", "Nu se rupsese"),
      text.change("Primarul nu", "Primarul a semnat, deși nimeni nu-l oprea."),
      text.change("Toma nu", "Toma a mințit, dar Ana nu a mințit."),
      text.change("Satul doarme", "Satul nu doarme sub deal."),
    ];
    for (const result of bad) assert.match(result.why || "acceptată", /„nu”/);
    const good = [
      text.change("Nu fusese", "Nu fusese secetă și niciun baraj nu se rupsese.", "Nu se rupsese"),
      text.change("Primarul nu", "Primarul n-a semnat. Nimeni nu-l oprea."),
    ];
    for (const result of good) assert.equal(result.why, null);
    accepted([
      ["Nimeni n-a fost pedepsit niciodată.", "N-a fost pedepsit nimeni."],
      ["N-au scos decât 40 de kilograme.", "Au scos doar 40 de kilograme."],
    ]);
  });
});

describe("cifrele, datele și numele", () => {
  it("nicio cifră, dată sau unitate nu se schimbă, nici cele mici", () => {
    refused(
      [
        ["Au lipsit 3 bărci.", "Au lipsit 2 bărci."],
        ["Trei bărci lipseau.", "O barcă lipsea."],
        ["Prețul a crescut de trei ori.", "Prețul a crescut de două ori."],
        ["Pe 12.05.1998 a căzut podul.", "Pe 21.05.1989 a căzut podul."],
        ["Pe 12.05.1998 a căzut podul.", "Pe 12 iunie 1998 a căzut podul."],
        ["Podul a căzut noaptea.", "Podul a căzut noaptea, pe 21.05.1989."],
        ["Au plecat 40% dintre oameni.", "Au plecat 40 de oameni."],
        ["Drumul are 5 km.", "Drumul are 5 metri."],
        ["Lacul avea 40 de hectare.", "Lacul avea 40 de ari."],
        ["Au ieșit sute de oameni pe mal.", "Au ieșit mii de oameni pe mal."],
        ["Jumătate din sat a plecat.", "Tot satul a plecat."],
        ["A treia zi a venit poliția.", "A doua zi a venit poliția."],
        ["Vineri s-a închis școala.", "Joi s-a închis școala."],
        ["Au venit 2 camioane și 7 paznici.", "Au venit 7 camioane și 2 paznici."],
        ["Au plecat peste 40 de familii.", "Au plecat 40 de familii."],
        ["Au venit aproape 300 de oameni.", "Au venit 300 de oameni."],
        ["Dobânda a urcat de la 5% la 9%.", "Dobânda a urcat de la 9% la 5%."],
        ["Are două fete.", "Are o fată."],
        ["Erau minus 10 grade.", "Erau 10 grade."],
        ["A fost prima barcă pe lac.", "A fost a doua barcă pe lac."],
        ["Prețul s-a dublat.", "Prețul s-a triplat."],
        ["Podul are 200 de metri lungime.", "Podul are 200 de metri înălțime."],
      ],
      /cifr|unitat|luna|ziua|mărimea|câtelea|câte ori|„cam”|minus|măsurat/,
    );
  });
  it("aceeași cifră, scrisă altfel, trece", () => {
    accepted([
      ["Pe 12.05.1998 a căzut podul.", "Podul a căzut pe 12 mai 1998."],
      ["Drumul are 5 km și urcă.", "Drumul are 5 kilometri. Urcă."],
      ["Dobânda e de 5%.", "Dobânda e 5 la sută."],
      ["Au căutat 40 de ani.", "Patruzeci de ani au căutat."],
      ["Au venit 10 000 de oameni.", "Într-o zi au venit 10.000 de oameni."],
      ["Au venit 1.187 de oameni.", "Au venit aproape 1.200 de oameni."],
      ["Toma avea o barcă.", "Barca lui Toma era una singură."],
      ["Podul are 200 de metri lungime.", "Podul e lung de 200 de metri."],
      [
        "Prețul a crescut de la 200 la 300 de lei.",
        "De la 200 de lei, prețul a ajuns la 300 de lei.",
      ],
      ["Două fete și un băiat jucau șah.", "Un băiat și două fete jucau șah."],
      ["Au fost -10 grade.", "Au fost minus 10 grade."],
    ]);
  });
  it("un nume nou nu trece pentru că seamănă cu un cuvânt din script", () => {
    refused(
      [
        ["Ana a văzut o pată mare pe lac.", "Maria a văzut o pată mare pe lac."],
        ["Ana avea grijă de cei care veneau.", "Carol avea grijă de cei care veneau."],
        ["Paznicul știa că ele au plecat.", "Paznicul știa că Elena și ele au plecat."],
        ["Dan a venit cu barca.", "Dana a venit cu barca."],
        ["Toma tăcea lângă marinar.", "Marin tăcea lângă marinar."],
        ["Un tren venea spre sat.", "Germania trimitea un tren spre sat."],
      ],
      /nume/,
    );
  });
  it("numele din script, declinate, și cuvintele obișnuite trec", () => {
    accepted([
      ["Barca Ilincăi era pe mal.", "Pe mal era barca. Ilinca tăcea."],
      ["Toma a plecat din Lunca Mare.", "Din Lunca Mare, Toma a plecat."],
      ["Apa a dispărut noaptea.", "Brusc, noaptea, apa a dispărut."],
      ["Barca era goală.", "Liniște. Barca era goală."],
      ["Mi-am dat seama că am uitat cheia.", "Uitasem cheia."],
    ]);
  });
});

describe("textele ciudate", () => {
  it("rândurile de liniuțe sau de spații nu blochează pagina", () => {
    const start = performance.now();
    for (const gap of ["-".repeat(26), " ".repeat(300), ", ".repeat(60), "a-".repeat(26)]) {
      const text = script(
        `${filler}Toma a spus ${gap} că pleacă. Atât. ${filler}\n\nToma${gap}Ana`,
      );
      text.change("Atât", `Toma a spus ${gap} gata.`);
      text.change("Toma a spus", `Toma ${gap}: a spus.`);
    }
    assert.ok(performance.now() - start < 1500);
  });
});

describe("parantezele și marcajele autorului", () => {
  it("o paranteză scurtă din mijlocul propoziției nu dispare", () => {
    const text = script(
      "Aurel s-a născut la Vadu Mic (azi pustiu), într-o casă cu două camere. A fost ales primar (cu scandal) și a rămas 4 ani. Banca i-a dat 5 milioane (de lei) pentru pod.",
    );
    assert.deepEqual(text.film.skip, []);
    assert.equal(
      text.change("Aurel", "Aurel se năștea la Vadu Mic, într-o casă cu două camere.").edit.t,
      "Aurel se năștea la Vadu Mic (azi pustiu), într-o casă cu două camere.",
    );
    assert.equal(
      text.change("A fost ales", "A ajuns primar și a rămas 4 ani.").edit.t,
      "A ajuns primar (cu scandal) și a rămas 4 ani.",
    );
    assert.equal(
      text.change("Banca", "Pentru pod, banca i-a dat 5 milioane de lei.").edit.t,
      "Pentru pod, banca i-a dat 5 milioane de lei.",
    );
  });
  it("indicațiile de scenă din jurul unei schimbări rămân la locul lor", () => {
    const text = script("Toma a tăcut. (pauză lungă) Apoi a râs (oftează) și a plecat. Atât.");
    assert.match(text.change("Apoi", "Apoi a râs și a plecat acasă.").text, /\(pauză lungă\)/);
    assert.match(text.change("Apoi", "Apoi a râs și a plecat acasă.").text, /\(oftează\)/);
    assert.match(text.cut("Toma").text, /^\(pauză lungă\) Apoi/);
  });
  it("[de verificat] rămâne lângă cifra lui, chiar dacă la rescriere a fost uitat", () => {
    const text = script(
      "Povestea începe la graniță. În 1912, orașul avea 300.000 [de verificat] de locuitori. Podul a fost ridicat de [de verificat: numele inginerului], în 90 de zile. Podul s-a rupt.",
    );
    assert.equal(
      text.change("În 1912", "Orașul avea, în 1912, 300.000 de locuitori.").edit.t,
      "Orașul avea, în 1912, 300.000 [de verificat] de locuitori.",
    );
    const why = /scotea un marcaj \[de verificat\]/;
    assert.match(text.change("În 1912", "Orașul era mare.").why, why);
    assert.match(text.change("Podul a fost", "Podul a fost ridicat în 90 de zile.").why, why);
    assert.match(
      text.change("Podul a fost", "Ridicat în 90 de zile, podul s-a rupt.", "Podul s-a").why,
      why,
    );
  });
  it("marcajul pleacă doar când o sursă cu link spune ce lipsea", () => {
    const text =
      "Podul a fost ridicat de [de verificat: numele inginerului], în 90 de zile. Apoi a căzut.";
    const source = { p: 1, ss: "Inginerul Anton Sava a ridicat podul." };
    const named = "Podul a fost ridicat de inginerul Anton Sava, în 90 de zile.";
    const url = "https://arhiva.example/pod";
    assert.equal(script(text, [{ ...source, url }]).change("Podul", named).why, null);
    assert.ok(script(text, [source]).change("Podul", named).why);
    assert.ok(script(text).change("Podul", named).why);
    assert.ok(
      script(text, [{ ...source, url }]).change("Podul", "Podul a fost ridicat în 90 de zile.").why,
    );
  });
});
