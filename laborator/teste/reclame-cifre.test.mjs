// Cifrele după ce rulează o reclamă: verdictul din pagină și învățătura trebuie să treacă de aceleași praguri ca în repo.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { citeste, parse, plafon, PRAG, VALORI, verifica } from "../../unelte/invatat.mjs";
import { fromPage } from "../construieste.mjs";

const { R_PRAG, R_DID, R_KINDS, adNeed, abWrong, abVerdict, abSay, abLesson } = fromPage([
  "R_PRAG",
  "R_DID",
  "R_KINDS",
  "adNeed",
  "abWrong",
  "abVerdict",
  "abSay",
  "abLesson",
]);
const { segmente } = citeste();
const run = (av, af, bv, bf, more = {}) => ({
  ce: "Poza produsului",
  a: { n: "rucsacul ținut în mână", v: av, f: af },
  b: { n: "rucsacul pe fundal alb", v: bv, f: bf },
  la: "clic",
  same: true,
  from: "2026-12-01",
  to: "2026-12-14",
  ...more,
});
// Fișierul copiat din pagină, citit exact cum îl citește repo-ul.
const check = (t, options) => {
  const text = abLesson(t, "reclama-imagine", { azi: "2026-12-20", ...options });
  const note = {
    id: "proba",
    fisier: "invatat/reclame/proba.md",
    segment: "reclame",
    ...parse(text),
  };
  const { greseli } = verifica(
    { invataturi: [note], decizii: [], segmente },
    { azi: "2026-12-20" },
  );
  assert.deepEqual(greseli, [], text);
  return note;
};

describe("pragurile", () => {
  it("sunt cele din repo, iar lista lucrurilor numărate la fel", () => {
    assert.deepEqual(R_PRAG, PRAG);
    // vizualizările nu se numără „câți din câți”, deci nu au loc într-un test cu două variante; nici ce nu se știe încă
    const la = VALORI.la.filter((one) => !["vizualizari", "nu-se-stie"].includes(one));
    assert.deepEqual(Object.keys(R_DID).sort(), la.sort());
  });
  it("verdictul din pagină e exact cât lasă repo-ul, pe sute de teste inventate", () => {
    let seed = 11;
    const next = (max) => {
      seed = (seed * 48271) % 2147483647;
      return seed % max;
    };
    const seen = new Set();
    for (let i = 0; i < 600; i++) {
      const big = [200, 2000, 20000, 400000][i % 4];
      const av = 50 + next(big),
        bv = 50 + next(big),
        rate = 1 + next(12);
      const af = Math.min(av, Math.round((av * (rate + next(4))) / 100)),
        bf = Math.min(bv, Math.round((bv * (rate + (i % 3 ? next(4) : 0))) / 100));
      const t = run(av, af, bv, bf);
      const note = check(t, { cifre: true });
      const { max } = plafon(note);
      assert.equal(note.stare, max, `${JSON.stringify(t.a)} ${JSON.stringify(t.b)}`);
      seen.add(abVerdict(t).fel);
    }
    assert.deepEqual([...seen].sort(), ["nimic", "nu-conteaza", "regula", "semn"]);
  });
});

describe("ce spun cifrele", () => {
  it("o diferență mare și sigură, una nesigură și niciuna", () => {
    assert.equal(abSay(run(10000, 420, 10000, 300)).cap, "Varianta A e mai bună");
    assert.equal(abSay(run(10000, 300, 10000, 420)).cap, "Varianta B e mai bună");
    assert.match(abSay(run(1200, 55, 1180, 38)).cap, /^Pare mai bună varianta A, dar poate fi/);
    assert.equal(abSay(run(600, 12, 600, 12)).cap, "Nu se vede nicio diferență");
    assert.match(abSay(run(600, 12, 600, 12)).more, /Nu înseamnă că sunt la fel/);
    // 3 față de 0 pare mult; sub 20 cu totul nu spune nimic.
    assert.equal(abSay(run(2000, 3, 2000, 0)).cap, "Prea puține cifre ca să se vadă ceva");
    assert.equal(abVerdict(run(2000, 3, 2000, 0)).stare, "ipoteza");
    assert.equal(abSay(run(400000, 20000, 400000, 20050)).cap, "Nu contează pe care o alegi");
  });
  it("sub 30 de oameni nu ajunge, oricât de mare ar fi diferența", () => {
    const few = run(1000, 25, 1000, 4);
    assert.equal(abVerdict(few).fel, "semn");
    assert.match(abSay(few).more, /sub 30 nu ne bazăm/);
  });
  it("fără jargon", () => {
    for (const t of [
      run(10000, 420, 10000, 300),
      run(1200, 55, 1180, 38),
      run(300, 6, 300, 6),
      run(600, 12, 600, 12),
    ])
      assert.doesNotMatch(
        Object.values(abSay(t)).join(" "),
        /semnificativ|statistic|valoare p|CTR/i,
      );
  });
  it("cifrele greșite se spun, nu se socotesc", () => {
    assert.match(abWrong(run(100, 120, 100, 3)), /varianta A au făcut mai mulți/);
    assert.match(abWrong(run(0, 0, 100, 3)), /câți oameni au văzut varianta A/);
    assert.match(abWrong(run(100, null, 100, 3)), /scrie 0/);
    assert.match(abWrong(run(100, 3, 100, 3, { from: "2026-12-14", to: "2026-12-01" })), /sfârșit/);
    assert.equal(abWrong(run(100, 0, 100, 3)), null);
  });
});

describe("învățătura pentru repo", () => {
  it("se poate pune așa cum e, la orice fel de material și orice s-ar fi numărat", () => {
    for (const [kind] of R_KINDS)
      for (const la of Object.keys(R_DID)) {
        const text = abLesson(run(10000, 420, 10000, 300, { la }), kind, {
          azi: "2026-12-20",
          cifre: true,
        });
        const note = { id: "p", fisier: "p.md", segment: "reclame", ...parse(text) };
        const found = verifica(
          { invataturi: [note], decizii: [], segmente },
          { azi: "2026-12-20" },
        );
        assert.deepEqual(found.greseli, [], text);
        assert.equal(note.stare, "regula");
      }
  });
  it("cifrele intră doar dacă le ceri; fără ele sau în zile diferite rămâne cel mult semn", () => {
    const sure = run(10000, 420, 10000, 300);
    assert.doesNotMatch(abLesson(sure, "postare"), /420|300/);
    const hidden = check(sure);
    assert.equal(hidden.stare, "semn");
    assert.equal(hidden.dovada, "test-propriu");
    assert.equal(hidden.rezultat, "privat");
    const apart = check({ ...sure, same: false }, { cifre: true });
    assert.equal(apart.stare, "semn");
    assert.equal(apart.dovada, "masuratori");
    assert.equal(check({ ...sure, same: false }).rezultat, undefined);
    assert.match(apart.text, /Nu le-am arătat în aceleași zile/);
  });
  it("numele lungi, cu bare sau pe mai multe rânduri nu strică fișierul", () => {
    const long = check(
      run(1200, 55, 1180, 38, {
        ce: "Prețul: cu livrare | fără livrare!",
        a: {
          n: `prețul cu livrarea inclusă | scris ${"foarte ".repeat(30)}mare\nsus`,
          v: 1200,
          f: 55,
        },
      }),
    );
    assert.ok(long.titlu.length <= 160);
    assert.equal(long.tema, "pretul-cu-livrare-fara-livrare");
    assert.equal(long.stare, "semn");
  });
});

describe("câți oameni trebuie", () => {
  it("mai mulți pentru o diferență mai mică și niciodată peste 100 din 100", () => {
    const list = [0.2, 0.3, 0.5, 1].map((grow) => adNeed(0.02, grow));
    assert.ok(list.every((n, i) => !i || n < list[i - 1]));
    assert.ok(list[0] > 15000 && list[0] < 25000, String(list[0]));
    assert.equal(adNeed(0.6, 1), null);
    assert.equal(adNeed(0, 0.5), null);
  });
});
