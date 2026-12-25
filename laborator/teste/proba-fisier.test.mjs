// „Proba fișierului”: ce se aude și ce se vede dintr-un clip, din măsurători făcute aici cu mâna.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { fromPage } from "../construieste.mjs";

const { PB, pbLumina, pbSunet, pbForma, pbGaseste, pbCitit, pbHtml } = fromPage(
  ["PB", "pbLumina", "pbSunet", "pbForma", "pbGaseste", "pbCitit", "pbHtml"],
  ["comun/baza.js", "clipuri/proba.js"],
);
const feluri = (L) => L.map((x) => x.fel);
/* lumina, de 15 ori pe secundă */
const film = (dur, cat) =>
  Array.from({ length: Math.round(dur * 15) }, (_, i) => ({ t: i / 15, l: cat(i / 15) }));
/* sunet, din 50 în 50 de milisecunde; `sus` = ce rămâne în difuzorul telefonului */
const sunet = (dur, cat, sus = (t) => cat(t) - 4, taiat = 0) => {
  const L = Array.from({ length: Math.round(dur * 20) }, (_, i) => i / 20);
  return { pas: 0.05, tot: L.map(cat), sus: L.map(sus), taiat };
};
const bun = sunet(20, () => -17);

describe("proba fișierului: imaginea", () => {
  it("un clip obișnuit nu primește nimic", () => {
    assert.deepEqual(
      pbLumina(
        film(20, (t) => 110 + 15 * Math.sin(t)),
        20,
      ),
      [],
    );
    assert.deepEqual(pbForma({ w: 1080, h: 1920, dur: 20 }), []);
  });
  it("vede întunericul, negrul de la capete și ecranul negru din mijloc", () => {
    assert.deepEqual(
      feluri(
        pbLumina(
          film(10, () => 15),
          10,
        ),
      ),
      ["intuneric"],
    );
    const L = pbLumina(
      film(10, (t) => (t < 0.4 || (t > 5 && t < 6) || t > 9.5 ? 0 : 120)),
      10,
    );
    assert.deepEqual(feluri(L), ["negru", "negru", "negru"]);
    assert.match(L[0].ce, /începe cu 0,4 s de negru/);
    assert.match(L[1].ce, /Ecran negru la 5,1 s, cât 0,9 s/);
    assert.match(L[2].ce, /se termină cu 0,5 s de negru/);
  });
  it("un fișier negru de la un capăt la altul se spune o singură dată", () => {
    assert.deepEqual(
      feluri(
        pbLumina(
          film(10, () => 2),
          10,
        ),
      ),
      ["negru"],
    );
  });
  it("numără clipirile, nu tăieturile: patru pe secundă e prea mult, trei nu", () => {
    const clipeste = (peSecunda) =>
      pbLumina(
        film(10, (t) => (t > 4 && t < 6 && (t * peSecunda) % 1 < 0.5 ? 200 : 90)),
        10,
      );
    assert.deepEqual(feluri(clipeste(5)), ["clipiri"]);
    assert.ok(clipeste(5)[0].t >= 4 && clipeste(5)[0].t < 5);
    assert.deepEqual(clipeste(2), []);
    /* o tăietură la fiecare jumătate de secundă schimbă lumina, dar nu clipește */
    assert.deepEqual(
      pbLumina(
        film(10, (t) => [60, 100, 140, 95, 150, 70][Math.floor(t * 2) % 6]),
        10,
      ),
      [],
    );
  });
  it("spune când imaginea e mică, culcată sau cu benzi negre", () => {
    assert.deepEqual(feluri(pbForma({ w: 480, h: 854, dur: 20 })), ["mic"]);
    assert.deepEqual(feluri(pbForma({ w: 1920, h: 1080, dur: 20 })), ["culcat"]);
    assert.match(pbForma({ w: 1080, h: 1080, dur: 20 })[0].ce, /pătrat/);
    assert.deepEqual(feluri(pbForma({ w: 1080, h: 1920, dur: 20, margini: 0.4 })), ["margini"]);
    assert.deepEqual(pbForma({}), []);
  });
});

describe("proba fișierului: sunetul", () => {
  it("un sunet bun nu primește nimic, iar lipsa lui nu se inventează", () => {
    assert.deepEqual(pbSunet(bun, 20), []);
    assert.deepEqual(pbSunet(null, 20), []);
  });
  it("vede sunetul care vine târziu, coada mută și golul din mijloc", () => {
    const L = pbSunet(
      sunet(20, (t) => (t < 1.2 || (t > 8 && t < 10.5) || t > 18 ? -80 : -17)),
      20,
    );
    assert.deepEqual(feluri(L), ["tarziu", "capat", "gol"]);
    assert.match(L[0].ce, /până la 1,2 s/);
    assert.match(L[1].ce, /Ultimele 1,9 s sunt mute|Ultimele 2 s sunt mute/);
    assert.match(L[2].ce, /La 8,1 s e liniște deplină, cât 2,[45] s/);
  });
  it("o pauză scurtă de respirat nu e un gol", () => {
    assert.deepEqual(
      pbSunet(
        sunet(20, (t) => (t % 4 < 0.6 && t > 1 ? -80 : -17)),
        20,
      ),
      [],
    );
  });
  it("vede stingerea lentă, volumul mic, sunetul stricat și clipul mut", () => {
    const stins = pbSunet(
      sunet(20, (t) => (t < 18.4 ? -17 : -17 - (t - 18.4) * 20)),
      20,
    );
    assert.deepEqual(feluri(stins), ["stins"]);
    const incet = pbSunet(
      sunet(20, () => -34),
      20,
    );
    assert.deepEqual(feluri(incet), ["incet"]);
    assert.match(incet[0].fa, /vreo 18 dB/);
    assert.deepEqual(feluri(pbSunet({ ...bun, taiat: 0.01 }, 20)), ["taiat"]);
    assert.deepEqual(
      feluri(
        pbSunet(
          sunet(20, () => -90),
          20,
        ),
      ),
      ["mut"],
    );
  });
  it("pauzele nu fac o voce bună să pară înceată", () => {
    assert.deepEqual(
      pbSunet(
        sunet(30, (t) => (t % 3 < 1.2 ? -42 : -20)),
        30,
      ),
      [],
    );
  });
  it("vede loviturile care se simt doar în căști, nu și ritmul muzicii", () => {
    const clip = (secunde, inTelefon) => {
      const lovit = (t) => secunde.some((x) => t >= x && t < x + 0.2);
      return pbSunet(
        sunet(
          15,
          (t) => (lovit(t) ? -8 : -20),
          (t) => (lovit(t) ? inTelefon : -24),
        ),
        15,
      );
    };
    const L = clip([3, 9], -24);
    assert.deepEqual(feluri(L), ["telefon"]);
    assert.match(L[0].ce, /Loviturile de la 3 s, 9 s nu se aud pe telefon/);
    assert.match(clip([6], -40)[0].ce, /Lovitura de la 6 s nu se aude pe telefon: e doar/);
    assert.deepEqual(clip([3, 9], -12), [], "o lovitură care se aude și pe telefon");
    assert.deepEqual(clip([1, 3, 5, 7, 9, 11, 13], -24), [], "ritmul muzicii");
  });
});

describe("proba fișierului: ce vede omul", () => {
  it("lucrurile vin în ordinea din clip, cu ce e de făcut", () => {
    const L = pbGaseste({
      w: 1080,
      h: 1920,
      dur: 20,
      lumina: film(20, (t) => (t > 19.5 ? 0 : 120)),
      sunet: sunet(20, (t) => (t < 1 ? -80 : -17)),
    });
    assert.deepEqual(feluri(L), ["tarziu", "negru"]);
    for (const x of L) assert.ok(x.ce.length < 140 && x.fa.length < 140);
  });
  it("de pe fișă se citește doar ce are forma bună, fără cod străin", () => {
    assert.equal(pbCitit(null), null);
    assert.equal(pbCitit({ repara: "x" }), null);
    const v = pbCitit({ repara: [{ ce: "<img src=x>", fa: "Taie.", t: "2" }, 3], vazut: true });
    assert.deepEqual(v, {
      repara: [{ ce: "<img src=x>", fa: "Taie.", t: 2 }],
      vazut: true,
      auzit: false,
    });
    assert.doesNotMatch(pbHtml(v), /<img/);
    assert.match(pbHtml({ repara: [], vazut: true, auzit: true }), /Fișierul e curat/);
    assert.match(pbHtml(v), /nu spune câți îl vor vedea/);
    assert.equal(pbHtml({ repara: [], vazut: false, auzit: false }), "");
    assert.ok(PB.lung < 600);
  });
});
