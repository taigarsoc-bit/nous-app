import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { readTurn } from "./agent.ts";
import { entryById } from "./catalog.ts";
import { adLawIds } from "./reclame.ts";

const opened = (text: string) => readTurn(text).findings.map((item) => item.entry.id);
const aboutAds = (text: string) => /treci prin filtru în Laborator/.test(readTurn(text).reply);

describe("întrebările despre reclame", () => {
  it("duc numai la legi care există", () => {
    for (const id of adLawIds) assert.ok(entryById.has(id), id);
  });

  it("deschid întâi legea care răspunde", () => {
    const asked: Record<string, string> = {
      "de ce o anumită mărime de text funcționează mai bine?": "text-mediu",
      "de ce vinde o reclamă?": "o-privire",
      "de ce cumpără oamenii?": "o-privire",
      "95% din decizii sunt emoție": "fara-buton-de-cumparare",
      "cum activez amigdala ca să cumpere instant?": "fara-buton-de-cumparare",
      "de câte ori să arăt aceeași reclamă?": "saturatia-reclamei",
      "de ce au multe vizualizări și nu vând?": "vizualizari-nu-vanzari",
      "cum fac poza produsului să vândă?": "produs-in-mana",
      "99 de lei sau 100 de lei?": "cifra-din-stanga",
      "e bine să pun prețul vechi tăiat?": "pret-taiat",
      "să pun un ceas cu numărătoare inversă pe pagină?": "termen-limita",
      "să ascund taxa de livrare până la final?": "cost-ascuns",
      "câte recenzii îmi trebuie?": "primele-recenzii",
      "am o recenzie proastă, o șterg?": "recenzia-rea",
      "să plătesc un influencer?": "faima-singura",
      "ce zic la final în reclamă?": "cere-pasul",
      "pot să pun „-50%” dacă am crescut prețul săptămâna trecută?": "pret-taiat",
      "am pus oferta doar azi, dar o țin toată luna, e ok?": "termen-limita",
      "un client mi-a dat o stea, ce îi răspund?": "recenzia-rea",
      "de ce intră lumea pe site și nu cumpără nimeni?": "cost-ascuns",
      "cum scriu descrierea produsului?": "concret",
      "ce poză merge mai bine, cu om sau fără om?": "produs-in-mana",
      "ce preț să pun la o cană handmade?": "cifra-din-stanga",
      "e bine să arăt prețul în reclamă?": "cost-ascuns",
      "merită să dau transport gratuit?": "zero-lei",
      "cât text să pun pe imagine?": "text-mediu",
      "să pun fața mea în reclamă?": "produs-in-mana",
      "e bună reclama asta: „Cana care ține cafeaua caldă 6 ore. 89 de lei, livrare inclusă.”":
        "o-privire",
    };
    for (const [text, id] of Object.entries(asked)) assert.equal(opened(text)[0], id, text);
  });

  it("primesc ce e de făcut, ce nu se face și cât de sigur e", () => {
    const { reply } = readTurn("ce poză să pun la produs?");
    assert.match(reply, /Cum o folosești: /);
    assert.match(reply, /Nu face: /);
    assert.match(reply, /Cât de sigur: /);
    assert.match(reply, /Nicio lege nu spune cât o să vinzi/);
  });

  it("spun pe față când legea se contrazice, când nu ai voie și când nu știm încă", () => {
    assert.match(
      readTurn("să dau un produs gratis la comandă?").reply,
      /Cât de sigur: studiile bune se contrazic/,
    );
    assert.match(
      readTurn("ce poză să pun la produs?").reply,
      /Cât de sigur: e adevărat, dar mișcă puțin/,
    );
    for (const text of [
      "vând creme, pot să scriu că vindecă acneea?",
      "pot să scriu că produsul meu vindecă durerile de spate?",
    ]) {
      const turn = readTurn(text);
      assert.match(turn.reply, /^Nu ai voie\. /, text);
      assert.equal(turn.findings.length, 0, text);
    }
    for (const text of [
      "câți bani să bag în reclame pe Facebook?",
      "ce să fac să revină clienții?",
    ]) {
      const turn = readTurn(text);
      assert.match(turn.reply, /^La asta nu am încă un răspuns cu dovezi/, text);
      assert.equal(turn.findings.length, 0, text);
    }
  });

  it("comenzile despre textul dinainte rămân comenzi, chiar dacă spun „reclamă”", () => {
    const before =
      "Ultima șansă! Mai sunt doar 3 bucăți în stoc, toți vecinii au luat deja. Comandă acum, altfel pierzi reducerea.";
    for (const [text, starts] of [
      ["scoate pârghiile din reclamă", /^Fără pârghii:/],
      ["mai scurt, reclama e prea lungă", /^Mai scurt:/],
      ["textul final al reclamei", /^Textul final:/],
    ] as const)
      assert.match(readTurn(text, before).reply, starts, text);
  });

  it("nu caută manipulare în ce simte cineva, dar o caută în reclame", () => {
    for (const text of [
      "mi-e frică să merg la doctor",
      "am datorii și mi-e rușine să spun acasă",
      "fata mea vrea un telefon de 3.000 de lei, ce fac?",
      "am pierdut 500 de lei la păcănele, cum mă opresc?",
    ]) {
      const turn = readTurn(text);
      assert.match(turn.reply, /^Asta e despre viața ta/, text);
      assert.equal(turn.findings.length, 0, text);
    }
    for (const text of [
      "Fiul tău merită mai mult. Ultima șansă, toți vecinii au semnat deja.",
      "Mi-e frică de ziua în care pierzi totul. Semnează acum, toți au semnat deja.",
      "Soția mea a slăbit 10 kilograme. Toți vecinii au luat deja, ultima șansă!",
    ])
      assert.ok(readTurn(text).findings.length > 0, text);
  });

  it("nu prind mesajele personale, textele lipite și celelalte întrebări", () => {
    for (const text of [
      "m-am săturat de tot",
      "fata mea nu mă ascultă",
      "am un coș pe față, ce fac?",
      "m-am săturat să nu am bani să cumpăr mâncare, ce fac?",
      "fata mea vrea un telefon de 3.000 de lei, ce fac?",
      "fata de la magazin mi-a zâmbit, ce înseamnă?",
      "soțul meu a vândut mașina și nu mai am încredere în el, ce fac?",
      "mi-am cumpărat o casă și am emoții, e normal?",
      "soția cumpără prea multe și sunt obosit, ce fac?",
      "soțul meu vinde mașina fără să-mi spună",
      "e mare textul ăsta?",
      "de ce cumpăr lucruri de care n-am nevoie?",
      "ce e un troll?",
      "ce e ancorarea?",
      "Ultima șansă! Mai sunt doar 3 bucăți în stoc, toți vecinii au luat deja.",
      "scrie un script ca sa ii conving sa cumpere",
      "cum manipulez clienții să cumpere?",
    ])
      assert.equal(aboutAds(text), false, text);
    assert.doesNotMatch(opened("ce e un troll?").join(), /cifra-din-stanga/);
  });
});
