// Cum citește laboratorul scriptul unui film: ce se aude, cine vorbește, ce e titlu și ce e doar notă de imagine.
import assert from "node:assert/strict";
import fs from "node:fs";
import { describe, it } from "node:test";
import { fromPage } from "../construieste.mjs";

const { checkFilm, spliceFilm, normText, words, filmPlain, FV } = fromPage([
  "checkFilm",
  "spliceFilm",
  "normText",
  "words",
  "filmPlain",
  "FV",
]);

// Poveștile sunt inventate, scrise doar pentru teste.
const film = fs.readFileSync(new URL("./film-de-proba.txt", import.meta.url), "utf8");
const lines = film.split("\n").map((line) => line.trim());
const isHead = (line) => line && line === line.toUpperCase() && /\p{L}/u.test(line);
const lower = (line) => line[0] + line.slice(1).toLowerCase();
const letters = (text) =>
  normText(text)
    .toLowerCase()
    .match(/[\p{L}\d]+/gu) || [];
const read = (text, options) => {
  const parsed = checkFilm(text, options);
  // Oricum ar fi citit, fără schimbări textul rămâne literă cu literă, iar nimic nu dispare pe tăcute.
  assert.equal(spliceFilm(parsed, []), normText(text).trim());
  const cut = (list) => list.map(({ a, b }) => parsed.raw.slice(a, b));
  const known = new Set(
    letters(
      [
        parsed.title,
        ...parsed.parts.map((part) => part.h && parsed.raw.slice(part.at, part.he)),
        ...cut(parsed.turns),
        ...cut(parsed.marks),
        ...parsed.skip,
        ...parsed.sents,
      ].join(" "),
    ),
  );
  assert.deepEqual(
    letters(text).filter((word) => !known.has(word)),
    [],
    "cuvinte de care pagina nu spune nimic",
  );
  return parsed;
};
const names = (parsed) => parsed.parts.map((part) => part.name);
const rule = (parsed, id) => parsed.res.find((one) => one.id === id);

describe("citatele din script", () => {
  it("un citat lung se citește propoziție cu propoziție, cu orice fel de ghilimele", () => {
    const said = [
      "Am plecat de acasă la cinci dimineața, cu o lanternă și cu un colac de funie veche.",
      "Pe mal nu era nimeni, doar bărcile culcate pe o parte, ca niște vaci obosite.",
      "Am strigat de trei ori și mi-a răspuns doar câinele de la moară.",
      "Atunci am înțeles că lacul nu mai vine înapoi.",
    ];
    for (const [open, close] of [
      ["„", "”"],
      ["„", "“"],
      ["“", "”"],
      ['"', '"'],
      ["«", "»"],
      [",,", "”"],
    ]) {
      const parsed = read(`Toma a scris: ${open}${said.join(" ")}${close} Apoi a tăcut.`);
      assert.equal(parsed.n, 5, open);
      assert.deepEqual(
        parsed.quotes.map((quote) => [quote.from, quote.to]),
        [[1, 4]],
        open,
      );
      assert.equal(rule(parsed, "y4").ok, true, `${open}: ${rule(parsed, "y4").detail}`);
    }
  });
  it("citatul scurt rămâne în propoziția lui", () => {
    const parsed = read("„Unde e apa?” a întrebat Toma. „Nu știu!” a zis vecinul, apoi a plecat.");
    assert.deepEqual(parsed.sents, [
      "„Unde e apa?” a întrebat Toma.",
      "„Nu știu!” a zis vecinul, apoi a plecat.",
    ]);
  });
  it("ce spune altul între ghilimele nu e o cerere sau un tic al autorului", () => {
    const rest = "Omul merge pe drum până seara. ".repeat(12);
    const ask = (text) => rule(read(`${rest}${text} ${rest}`), "y9").ok;
    assert.equal(ask("Pe afiș scria: “Lacul e al tău. Abonează-te la canal!”"), true);
    assert.equal(ask("Abonează-te la canal!"), false);
  });
});

describe("cine vorbește", () => {
  const by = (text) => read(text).by;
  it("fiecare rând cu nume e al omului lui, și când vorbește o singură dată", () => {
    const wrap = [
      (name) => `${name}: `,
      (name) => `**${name}:** `,
      (name) => `**${name}**: `,
      (name) => `- ${name}: `,
      (name) => `[00:12] ${name}: `,
      (name) => `${name} (râde): `,
    ];
    for (const tag of wrap) {
      const text = `${tag("Mihai")}Cum a fost anul?\n\n${tag("Ion")}Greu. Seceta a venit devreme.\n\n${tag("Mihai")}Și cu stupii?\n\n${tag("Vecina")}Eu am văzut tot.\n\n${tag("Ion")}Eu nu.`;
      const parsed = read(text);
      assert.deepEqual(parsed.by, ["Mihai", "Ion", "Ion", "Mihai", "Vecina", "Ion"], tag("Ion"));
      assert.equal(parsed.sents[4], "Eu am văzut tot.");
      assert.equal(parsed.dialog, true);
    }
  });
  it("știe și „Vorbitor 1”, meseria de lângă nume și numele singur pe rând", () => {
    const talk = (a, b) => `${a}: Cum a fost?\n\n${b}: Greu.\n\n${a}: Și iarna?\n\n${b}: Blândă.`;
    for (const [a, b] of [
      ["Vorbitor 1", "Vorbitor 2"],
      ["Speaker 1", "Speaker 2"],
      ["Reporter", "Ion Lupu"],
      ["Persoana 1", "Localnicul"],
      ["Motociclistul", "Țăranca"],
    ])
      assert.deepEqual(by(talk(a, b)), [a, b, a, b]);
    assert.deepEqual(by(talk("Reporter", "Ion Lupu, apicultor")), [
      "Reporter",
      "Ion Lupu",
      "Reporter",
      "Ion Lupu",
    ]);
    for (const tag of [
      (name) => `${name}:`,
      (name) => name.toUpperCase(),
      (name) => `**${name}**`,
    ]) {
      const [a, b] = ["Mihai", "Ion"].map((name) => tag(name));
      const parsed = read(`${a}\nCum a fost?\n\n${b}\nGreu.\nA plouat.\n\n${a}\nBine.`);
      assert.deepEqual(
        parsed.by.map((name) => name.toLowerCase()),
        ["mihai", "ion", "ion", "mihai"],
        a,
      );
      assert.equal(parsed.dialog, true);
    }
  });
  it("titlurile care se repetă nu sunt nume", () => {
    const parsed = read(
      "TELEFONUL A\n\nBUTOANE\nSunt tari.\n\nCUTIE\nE mică.\n\nTELEFONUL B\n\nBUTOANE\nSunt moi.\n\nCUTIE\nE mare.",
    );
    assert.equal(parsed.turns.length, 0);
  });
  it("într-o poveste, după vorbele martorului vorbește iar povestitorul", () => {
    assert.deepEqual(
      by("Lacul a plecat noaptea.\n\nVecina: Am auzit un tunet. Atât.\n\nApoi a venit primarul."),
      [null, "Vecina", "Vecina", null],
    );
  });
  it("„Baterie:”, „Drumul:” sau „Pasul 1:” nu sunt oameni", () => {
    for (const label of [
      "Baterie",
      "Preț",
      "Drumul",
      "Copilăria",
      "Profit",
      "Locație",
      "Mămăligă",
      "Pasul 1",
      "Important",
      "Concluzie",
    ]) {
      const parsed = read(
        `Satul doarme sub deal.\n\n${label}: Două vorbe despre asta. Atât.\n\nOamenii merg la câmp.`,
      );
      assert.equal(parsed.turns.length, 0, label);
      assert.deepEqual(new Set(parsed.by), new Set([null]), label);
    }
  });
  it("un film citit doar de narator nu e un dialog", () => {
    const parsed = read(
      "**Narator:** Un sat s-a trezit fără lac.\n\n**Narator:** Nimeni nu știa de ce.\n\n**Narator:** Apa plecase.",
    );
    assert.equal(parsed.dialog, false);
    assert.equal(parsed.sents[0], "Un sat s-a trezit fără lac.");
  });
});

describe("parantezele și notele de imagine", () => {
  it("ce se spune între paranteze se aude; indicațiile de scenă, nu", () => {
    const parsed = read(
      "Aurel s-a născut la Vadu Mic (azi pustiu), în 1912. A fost primar (de două ori). (pauză lungă) Banca i-a dat 5 milioane (de lei). Apoi a râs (oftează) și a tăcut. Un semnal (sunetul clopotului) i-a chemat pe toți (arată spre mal).\n\n(Muzică tensionată)\n\nSatul (vreo zece case) dormea.",
    );
    assert.deepEqual(parsed.sents, [
      "Aurel s-a născut la Vadu Mic (azi pustiu), în 1912.",
      "A fost primar (de două ori).",
      "Banca i-a dat 5 milioane (de lei).",
      "Apoi a râs și a tăcut.",
      "Un semnal (sunetul clopotului) i-a chemat pe toți.",
      "Satul (vreo zece case) dormea.",
    ]);
    assert.deepEqual(parsed.skip, [
      "(pauză lungă)",
      "(oftează)",
      "(arată spre mal)",
      "(Muzică tensionată)",
    ]);
  });
  it("„Ecran: are 6,7 inci…” se aude, „Video: cadru larg” e o notă", () => {
    const parsed = read(
      "Telefonul costă 2.300 de lei.\n\nEcran: are 6,7 inci și se vede bine la soare.\n\nBaterie: ține o zi și jumătate.\n\nVideo: filmează curat ziua, dar noaptea pierde detalii.\n\nVideo: cadru larg cu telefonul pe masă\n\nNota: 8 din 10.",
    );
    assert.deepEqual(parsed.sents, [
      "Telefonul costă 2.300 de lei.",
      "Ecran: are 6,7 inci și se vede bine la soare.",
      "Baterie: ține o zi și jumătate.",
      "Video: filmează curat ziua, dar noaptea pierde detalii.",
      "Nota: 8 din 10.",
    ]);
    assert.deepEqual(parsed.skip, ["Video: cadru larg cu telefonul pe masă"]);
  });
  it("notele de imagine obișnuite rămân note, iar pagina le știe pe toate", () => {
    const notes = [
      "[CADRU: lacul gol, de sus]",
      "Imagine: Toma pe ponton. Lacul gol în spate.",
      "Imagine: Drona urcă încet peste sat, iar soarele apune în spatele bisericii.",
      "Muzică: tensionată, crește încet",
      "Text: „40 DE ANI”",
      "*(Se aude vântul)*",
    ];
    const parsed = read(
      `${notes[0]}\n\nUn sat s-a trezit fără lac.\n\n${notes.slice(1).join("\n\n")}\n\nToma păzea bărcile.`,
    );
    assert.deepEqual(parsed.sents, ["Un sat s-a trezit fără lac.", "Toma păzea bărcile."]);
    assert.deepEqual(parsed.skip, [...notes.slice(0, -1), "(Se aude vântul)"]);
  });
  it("unde vocea e scrisă separat, tot ce e la „Imagine:” e notă", () => {
    const parsed = read(
      "Imagine: Drona urcă peste sat. Se vede biserica, apoi podul.\nVoce: Un sat s-a trezit fără lac.\n\nImagine: Toma merge spre mal. Are o lanternă.\nVoce: Nimeni nu l-a crezut.",
    );
    assert.deepEqual(parsed.sents, ["Un sat s-a trezit fără lac.", "Nimeni nu l-a crezut."]);
    assert.equal(parsed.skip.length, 2);
  });
});

describe("titlurile de capitol", () => {
  it("merg toate felurile de a le scrie", () => {
    const quiet = (head) => lower(head).replace("?", "");
    const styles = {
      "TITLU?": (head) => head,
      TITLU: (head) => head.replace("?", ""),
      "## Titlu": (head) => `## ${lower(head)}`,
      "### Titlu ###": (head) => `### ${lower(head)} ###`,
      "## **Titlu**": (head) => `## **${lower(head)}**`,
      "## 🎬 Titlu": (head) => `## 🎬 ${lower(head)}`,
      "1. Titlu": (head, k) => `${k}. ${quiet(head)}`,
      "1) Titlu": (head, k) => `${k}) ${quiet(head)}`,
      "[01:15] Titlu": (head, k) => `[0${k}:15] ${lower(head)}`,
      "01:15 – Titlu": (head, k) => `0${k}:15 – ${lower(head)}`,
      "(00:15 - 01:20) Titlu": (head, k) => `(0${k - 1}:15 - 0${k}:20) ${lower(head)}`,
      "Titlu?": (head) => lower(head),
      Titlu: quiet,
      "Titlu:": (head) => `${quiet(head)}:`,
      "Pasul 1: Titlu": (head, k) => `Pasul ${k}: ${quiet(head)}`,
      "Capitolul 1: Titlu": (head, k) => `Capitolul ${k}: ${lower(head)}`,
      "CAPITOLUL 1": (head, k) => `CAPITOLUL ${k}`,
      "CAPITOLUL 1 / TITLU": (head, k) => `CAPITOLUL ${k}\n${head}`,
      "[CAPITOLUL 1 – TITLU]": (head, k) => `[CAPITOLUL ${k} – ${head}]`,
      "**Titlu?**": (head) => `**${lower(head)}**`,
      "**TITLU:**": (head) => `**${head.replace("?", "")}:**`,
      "**Capitolul 1: Titlu**": (head, k) => `**Capitolul ${k}: ${lower(head)}**`,
      "=== Titlu ===": (head) => `=== ${lower(head)} ===`,
      "— Titlu —": (head) => `— ${lower(head)} —`,
      "🎬 TITLU": (head) => `🎬 ${head}`,
    };
    for (const [name, style] of Object.entries(styles)) {
      let k = 0;
      const text = lines.map((line, i) => (isHead(line) && i ? style(line, ++k) : line)).join("\n");
      const parsed = read(text, { title: "Lacul care a plecat" });
      assert.equal(parsed.auto, false, name);
      assert.equal(parsed.parts.length, 6, name);
      assert.ok(
        names(parsed).every((head) => !/[*#=]/.test(head)),
        `${name}: ${names(parsed)}`,
      );
      assert.equal(parsed.sents[0], "Într-o dimineață, un sat întreg s-a trezit fără lac.", name);
    }
  });
  it("citește scriptul cu markdown: titlurile sunt titluri, indicațiile de scenă nu", () => {
    const parsed = read(
      `# **Lacul care a plecat**

## **[INTRO – 0:00–0:45]**

**[Cadru: lacul gol, filmat de sus]**

**Narator (voce din off):**
Într-o dimineață, un sat întreg s-a trezit fără lac.

*(Pauză)*

## **Capitolul 1: Cine a văzut ultimul apa?**

*(Muzică tensionată)*

**Narator:** Omul se numea **Toma** și păzea bărcile.

> „Azi-noapte s-a auzit un tunet.”

*(imagini de arhivă cu satul)*

## **Capitolul 2: Ce era în gaură?**

**Narator:** Sub sat era o *peșteră*.

(sunet de apă)

**Unde a plecat toată apa?**

**Narator:** Cu un etaj mai jos.`,
      { title: "Lacul care a plecat" },
    );
    assert.equal(parsed.title, "Lacul care a plecat");
    assert.deepEqual(names(parsed), [
      "INTRO",
      "Capitolul 1: Cine a văzut ultimul apa?",
      "Capitolul 2: Ce era în gaură?",
    ]);
    assert.ok(parsed.sents.some((sentence) => sentence.includes("Unde a plecat toată apa?")));
    assert.deepEqual(parsed.skip, [
      "[Cadru: lacul gol, filmat de sus]",
      "(Pauză)",
      "(Muzică tensionată)",
      "(imagini de arhivă cu satul)",
      "(sunet de apă)",
    ]);
  });
  it("o întrebare îngroșată, singură, e vorbită; dacă toate titlurile sunt așa, e titlu", () => {
    const body = "Omul merge pe drum până seara. Apa scade puțin în fiecare zi. Satul tace.";
    const alone = read(`${body}\n\n**Cine a văzut ultimul apa?**\n\n${body}`);
    assert.equal(alone.heads, 0);
    assert.ok(alone.sents.includes("**Cine a văzut ultimul apa?**"));
    const all = ["Cine a văzut apa?", "Cine a tăcut?", "Unde e apa acum?"]
      .map((head) => `**${head}**\n\n${body}`)
      .join("\n\n");
    assert.deepEqual(names(read(`${body}\n\n${all}`)).slice(1), [
      "Cine a văzut apa?",
      "Cine a tăcut?",
      "Unde e apa acum?",
    ]);
  });
  it("titlurile cu majuscule lipite de singurul lor paragraf sunt tot titluri", () => {
    const heads = ["CINE A VĂZUT APA", "CAIETUL", "CE ERA ÎN GAURĂ", "UNDE E APA ACUM"];
    const body = "Omul merge pe drum până seara. Apa scade puțin în fiecare zi. Satul tace.";
    const parsed = read(heads.map((head) => `${head}\n${body}`).join("\n\n"));
    assert.deepEqual(names(parsed), heads);
    assert.equal(parsed.n, 12);
  });
  it("un text scris tot cu majuscule n-are titluri", () => {
    const parsed = read(
      "UN SAT S-A TREZIT FĂRĂ LAC\nBĂRCILE STĂTEAU PE NĂMOL\nNIMENI NU ȘTIA DE CE\n\nPRIMARUL A SCRIS UN CUVÂNT\nSECETĂ\nDAR PLOUASE TOATĂ LUNA",
    );
    assert.equal(parsed.heads, 0);
  });
});

describe("analizele făcute cu o citire mai veche", () => {
  const text = "Pe zid scria: “Unde e lacul? Cine l-a luat?” Atât.";
  const saved = (version, sentences) => ({
    raw: text,
    sentences,
    words: words(text).length,
    analysis: {
      version,
      rewrite: { edits: [{ op: "taie", a: 3, b: 3, w: "" }] },
    },
  });
  it("își țin schimbările doar dacă propozițiile au rămas aceleași", () => {
    const now = checkFilm(text).n;
    const cut = "Pe zid scria: “Unde e lacul? Cine l-a luat?”";
    assert.equal(now, 3);
    assert.equal(filmPlain(saved(FV, now)), cut);
    assert.equal(filmPlain(saved("film-1", now)), cut);
    assert.equal(filmPlain(saved("film-1", 2)), text);
  });
});
