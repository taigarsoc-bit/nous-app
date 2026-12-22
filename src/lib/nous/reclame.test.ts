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

  it("nu prind mesajele personale, textele lipite și celelalte întrebări", () => {
    for (const text of [
      "m-am săturat de tot",
      "fata mea nu mă ascultă",
      "am un coș pe față, ce fac?",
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
