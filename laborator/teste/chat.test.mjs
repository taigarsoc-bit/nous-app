// Chatul fără pagină (local/chat.mjs): aceleași treburi, aceleași texte și aceleași numere de ajutor ca în căsuța de acasă, cu un
// model de probă care răspunde în forma cerută.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { caText, chat } from "../../local/chat.mjs";
import { cuModel } from "../../local/trece.mjs";
import { nous } from "../../unelte/treaba.mjs";

/* Un răspuns făcut chiar din forma scrisă la sfârșitul întrebării: destul ca drumul să meargă până la capăt. */
function dinForma(cerere) {
  const forma = cerere.slice(cerere.search(/\{(?![^]*JSON:\s*\{)/));
  let adanc = 0;
  let intre = false;
  let i = 0;
  for (; i < forma.length; i++) {
    const c = forma[i];
    if (c === "\\") i++;
    else if (c === '"') intre = !intre;
    else if (!intre && /[{[]/.test(c)) adanc++;
    else if (!intre && /[}\]]/.test(c) && !--adanc) break;
  }
  return JSON.stringify(
    new Function(
      `return ${forma
        .slice(0, i + 1)
        .replace(/…(?=[\]}])/g, "")
        .replace(/,\s*…/g, "")}`,
    )(),
  );
}
const model = (raspunde = () => null) => {
  const cereri = [];
  const sample = cuModel(async ({ messages, obiect }) => {
    const cerere = messages.map((m) => m.content).join("\n");
    cereri.push(cerere);
    const spus = raspunde(cerere, cereri.length);
    if (spus) return { text: typeof spus === "string" ? spus : JSON.stringify(spus) };
    return { text: obiect ? dinForma(cerere) : "Da, fiindcă se vede prețul." };
  });
  return { sample, cereri };
};
const intreaba = async (cerere, m = null, o) => chat(await nous(), cerere, m && m.sample, o);
const VORBIRE =
  "Am pornit cu trei stupi primiți de la un unchi. În prima vară am scos miere de două ori și eram mândru. În februarie am deschis primul stup și nu se auzea nimic. Un stup iarna zumzăie încet, ca un frigider. Al meu tăcea. La doi centimetri de albine era o ramă cu miere, dar era prea frig ca să ajungă la ea. De atunci toamna cântăresc fiecare stup. ".repeat(
    5,
  );

describe("fiecare treabă a chatului, fără pagină", async () => {
  const P = await nous();
  P.S.sample = true;
  /* cele care nu stau în lista „Ce știi să faci?” */
  const ALTELE = {
    stie: { mesaj: "Ce știi să faci?" },
    roboti: { mesaj: "Verifică-mi robots.txt:\nUser-agent: *\nDisallow: /" },
    vizite: { mesaj: "Mi-au scăzut vizitele de la Google din 12 noiembrie, de la 900 la 300" },
    legatura: {
      mesaj: "Se potrivește reclama cu pagina?",
      fisiere: [
        {
          text: "Reclama:\nRucsac de oraș, 119 lei, livrat mâine.\n\nPagina:\nRucsac de oraș. Încape un laptop. 149 de lei, livrare în trei zile. Adaugă în coș.",
        },
      ],
    },
  };
  const cereri = new Map(
    P.stieAcum()
      .flatMap((g) => g.ce)
      .filter((x) => x.fel)
      .map((x) => [
        x.fel,
        { mesaj: x.cere, ...(x.lipeste ? { fisiere: [{ nume: "a.txt", text: VORBIRE }] } : {}) },
      ])
      .concat(Object.entries(ALTELE)),
  );
  /* unde „…” nu ajunge ca răspuns */
  const raspunde = (cerere) =>
    /"pasi":\[/.test(cerere)
      ? {
          ...JSON.parse(dinForma(cerere)),
          pasi: Array.from({ length: 60 }, (_, i) => ({ p: i + 1, vrea: "de ce tăcea?" })),
        }
      : /"cereri":\[/.test(cerere)
        ? {
            cereri: [
              {
                fel: "imagine",
                ce: "Cana, pentru postare",
                cere: "A white ceramic mug on a wooden table, soft morning light from the left, photo.",
                verifica: ["cana are o singură toartă"],
              },
            ],
            filmezi: [],
          }
        : null;
  for (const [fel, T] of P.H_TREBI) {
    /* „mut” se uită la un video, iar cele fără face() stau doar sub un text */
    if (!T.face || fel === "mut") continue;
    it(`${fel}: ${T.nume}`, async () => {
      assert.ok(cereri.has(fel), "pune-o în STIE, ca omul să afle de ea, sau aici");
      const m = model(raspunde);
      const R = await intreaba({ ...cereri.get(fel), fel }, m, { scurt: true });
      assert.equal(R.fel, fel, R.text.slice(0, 300));
      assert.equal(R.inteles, T.nume);
      assert.equal(R.stare, "gata");
      assert.ok(R.text.length > 40, R.text);
      assert.doesNotMatch(R.text, /<\/?[a-z]+[ >]|undefined|\[object/);
      assert.ok(
        !m.cereri.some((c) => /^Nous are \d+/.test(c)),
        "ce s-a cerut pe nume nu se mai alege",
      );
    });
  }
  it("una înscrisă mâine merge fără niciun rând în plus", async () => {
    const Q = await nous();
    Q.H_TREBI.set("noua", {
      nume: "ceva nou",
      vrea: (v, text) => (/ceva nou/.test(text) ? {} : null),
      limpede: (text) => /ceva nou/.test(text),
      face: async (t, want, { ask }) => ask('Răspunde DOAR cu JSON: {"iese":"…"}'),
      arata: (o) => `<p>A ieșit <b>${o.iese}</b>.</p>`,
      text: (o) => o.iese,
      citeste: (o) => o,
    });
    const R = await chat(Q, { mesaj: "fă-mi ceva nou" }, model(() => ({ iese: "bine" })).sample, {
      scurt: true,
    });
    assert.deepEqual([R.fel, R.inteles, R.text], ["noua", "ceva nou", "A ieșit **bine**."]);
  });
});

describe("texte, idei, întrebări și materiale", () => {
  const VARIANTE = {
    om: "un vecin",
    tare: null,
    scos: null,
    variante: [
      "Rame pentru poze, de la 60 de lei. Ne găsești la [de completat: adresa].",
      "Desenul stă tot în sertar. Îi facem ramă, de la 60 de lei.",
      "Adu poza, pleci cu ea gata de pus pe perete. De la 60 de lei.",
    ].map((text) => ({ ideea: "o idee", lovituri: [], text })),
  };
  const scrie = (cerere) =>
    /^Scrii în locul/.test(cerere)
      ? VARIANTE
      : /^Ești omul de mai jos/.test(cerere)
        ? {
            castiga: /litera="(\w)">\nRame/.exec(cerere)[1],
            cat: "clar",
            oprit: "„60 de lei”",
            vreau: null,
            fura: [],
            moale: "",
            ai_spune: "",
            nu_cred: [],
            strambe: [],
          }
        : /^Faci varianta finală/.test(cerere)
          ? { text: "Rame de la 60 de lei. Ne găsești la [de completat: adresa].", ideea: "x" }
          : null;
  it("un text: trei variante, alegerea oarbă, varianta finală, iar ce lipsește se spune separat", async () => {
    const m = model(scrie);
    const R = await intreaba(
      {
        mesaj: "scrie-mi o postare pentru atelierul meu de rame, de la 60 de lei",
        cui: "vecinii din cartier",
        unde: "pe Facebook",
        pas: "vin la atelier",
      },
      m,
    );
    assert.equal(m.cereri.length, 4);
    assert.match(m.cereri[0], /Nu el te citește, ci vecinii din cartier, pe Facebook/);
    assert.match(m.cereri[0], /până la pas \(„vin la atelier”\)/);
    assert.equal(R.fel, "text");
    assert.equal(R.texte[0], "Rame de la 60 de lei. Ne găsești la [de completat: adresa].");
    assert.ok(R.text.startsWith(`\`\`\`\n${R.texte[0]}\n\`\`\``));
    assert.deepEqual(R.de_completat, ["adresa"]);
    /* discuția merge mai departe din ce s-a întors, ca după o reîncărcare a paginii */
    const mai = model((c, n) =>
      n === 1
        ? { legi: [], scrie: "text", acum: "1", cum: "mai scurt", ce: "o postare" }
        : scrie(c),
    );
    await intreaba(
      { mesaj: "fă-l mai scurt", inainte: [JSON.parse(JSON.stringify(R.mesajul))] },
      mai,
    );
    assert.match(mai.cereri[1], /<acum>\nRame de la 60 de lei\. Ne găsești/);
  });
  it("o zi care nu se potrivește cu data se spune din calendar, nu se ghicește", async () => {
    const m = model(scrie);
    const R = await intreaba(
      {
        mesaj: "scrie-mi o postare pentru concertul de vineri, 9 ianuarie 2027, bilet 40 lei",
        cui: "vecinii",
      },
      m,
    );
    assert.match(m.cereri[0], /ZIUA NU SE POTRIVEȘTE CU DATA[^]*9 ianuarie 2027 cade sâmbătă/);
    assert.match(R.text, /Ai scris vineri, dar 9 ianuarie 2027 cade sâmbătă/);
  });
  it("după o seară întreagă, planul știe încă ce face omul și ce a cerut la început", async () => {
    const inainte = [
      "fac săpunuri și le vând la târguri, dă-mi idei de clipuri",
      "scrie-mi clipul cu mâinile negre",
      "fă-l și pentru facebook",
      "e gata de pus?",
      "a făcut 340 de vizualizări, de obicei fac 150",
      "vreau 3 săpunuri la 50 de lei, unul e 20 și mă costă 7",
    ].map((text) => ({ rol: "om", text }));
    const m = model();
    await intreaba({ mesaj: "fă-mi un plan de postări pe o săptămână", inainte }, m);
    const plan = m.cereri.find((c) => /Un om vrea un plan de postări/.test(c));
    assert.match(plan, /<inainte>\nOMUL: \(mai devreme\) „fac săpunuri și le vând la târguri/);
    assert.match(plan, /3 săpunuri la 50 de lei/);
    assert.match(plan, /nu întrebi ce a spus deja/);
  });
  it("„fă-l mai tare” și un fișier schimbă textul din fișier", async () => {
    const m = model(scrie);
    const text = "Atelierul nostru de rame oferă servicii de calitate superioară, de la 60 de lei.";
    await intreaba({ mesaj: "Fă-l mai tare", fisiere: [{ text }], cui: "vecinii" }, m);
    assert.match(m.cereri[0], new RegExp(`<acum>\\n${text}\\n</acum>`));
    assert.ok(m.cereri[1].includes(text), "și textul lui intră la ales");
  });
  it("ideile: doi scriitori, cine alege, varianta reparată", async () => {
    const IDEI = [
      "Florarul leagă un buchet cu ochii închiși",
      "Un trandafir călcat de o bicicletă își revine în apă",
      "Bunica alege între două garoafe și se răzgândește",
      "Câte lalele încap într-un singur pantof",
      "Pisica din vitrină păzește ultimul crin",
      "Un copil plătește buchetul cu monede numărate pe tejghea",
    ].map((idee) => ({
      idee,
      se_vede: `De aproape: ${idee}`,
      prima: `Uite: ${idee}.`,
      apoi: "Ultima clipă schimbă tot.",
      cum: "1. Pui telefonul. 2. Filmezi.",
    }));
    let scriitor = 0;
    const m = model((c) =>
      /^Un autor cere idei/.test(c) ? { idei: IDEI.slice(3 * scriitor++).slice(0, 3) } : null,
    );
    const R = await intreaba(
      { mesaj: "Dă-mi idei de clipuri", despre: "florărie, buchet de 80 de lei" },
      m,
    );
    assert.equal(m.cereri.filter((c) => /^Un autor cere idei/.test(c)).length, 2);
    assert.match(m.cereri[0], /florărie, buchet de 80 de lei/);
    assert.equal(R.fel, "idei");
    assert.match(R.text, /#### 1\. /);
  });
  it("o întrebare: legile alese, apoi răspunsul cu dovada lui", async () => {
    const m = model((c) =>
      /^Nous are \d+/.test(c)
        ? { legi: ["ancorare"], reguli: [], scrie: null, idei: null, treaba: null }
        : "Pune întâi prețul mare [lege:ancorare].\n- unu\n- doi",
    );
    const R = await intreaba({ mesaj: "Ce preț pun primul în ofertă?" }, m, { scurt: true });
    assert.equal(R.fel, "intrebare");
    assert.match(R.text, /^Pune întâi prețul mare \[1\]/);
    assert.match(R.text, /\n- unu\n- doi/);
    assert.deepEqual(
      R.legi.map((x) => [x.id, x.cat_de_sigur]),
      [["ancorare", "ține în studii"]],
    );
    assert.ok(m.cereri[0].length < 25_000, "o sesiune nu primește toate legile");
  });
  it("la o întrebare limpede, legile le găsește Nous singur: un AI de pe calculator citește o singură dată", async () => {
    const m = model(() => "Pui livrarea lângă preț [lege:cost-ascuns].");
    const R = await intreaba({ mesaj: "de ce pleacă lumea de pe site când vede livrarea?" }, m, {
      scurt: true,
    });
    assert.equal(m.cereri.length, 1);
    assert.match(m.cereri[0], /<lege id="cost-ascuns"/);
    assert.equal(m.cereri[0].match(/<lege id=/g).length <= 5, true);
    assert.deepEqual(
      R.legi.map((x) => x.id),
      ["cost-ascuns"],
    );
    /* cine cere un text sau pare la greu trece întâi pe la AI */
    for (const mesaj of [
      "cum îi scriu unui client că întârzie comanda?",
      "de ce nu mai am chef de nimic și plâng seara?",
    ]) {
      const n = model();
      await intreaba({ mesaj }, n, { scurt: true });
      assert.match(n.cereri[0], /^Nous are \d+/, mesaj);
    }
  });
  it("un material trece prin filtre, iar fișa lui rămâne pentru întrebarea de după", async () => {
    const m = model();
    const R = await intreaba(
      {
        mesaj: "Rucsac de oraș, 20 de litri, 119 lei. Intră un laptop de 15 inci. Comandă pe site.",
        fel: "reclama-text",
      },
      m,
    );
    assert.equal(R.fel, "reclama-text");
    assert.equal(R.stare, "gata");
    assert.ok(R.mesajul.document.analysis.rules.length);
    const mai = model((c) => (/^Nous are/.test(c) ? { legi: [], material: true } : "Fiindcă."));
    await intreaba({ mesaj: "de ce?", inainte: [R.mesajul] }, mai);
    assert.match(mai.cereri.at(-1), /TEXTUL OMULUI:\nRucsac de oraș/);
  });
  it("ține cont de ce știe numai despre omul ăsta", async () => {
    const m = model(scrie);
    await intreaba(
      {
        mesaj: "scrie-mi o postare pentru atelierul meu de rame",
        cui: "vecinii",
        despre_mine: ["nu punem niciodată semnul exclamării"],
      },
      m,
    );
    assert.match(m.cereri[0], /nu punem niciodată semnul exclamării/);
  });
  it("spune ce lipsește, în loc să ghicească", async () => {
    const fara = await intreaba({ mesaj: "verifică reclama asta" }, model());
    assert.equal(fara.stare, "cere");
    assert.match(fara.text, /nu văd materialul\. Pune aici textul întreg, apoi trimite/);
    /* despre ce e vorba nu se știe, iar un link de clip nu se deschide */
    const nimic = model((c) => (/^Nous are/.test(c) ? { material: true } : null));
    assert.equal((await intreaba({ mesaj: "fă-l mai scurt" }, nimic)).stare, "gata");
    const link = await intreaba(
      {
        mesaj:
          "https://www.tiktok.com/@cineva/video/123 Am spart o piatră de râu. Înăuntru era un melc viu, cât unghia, iar casa lui era plină cu nisip.",
        fel: "clip",
      },
      model(),
    );
    assert.equal(link.stare, "gata");
    assert.doesNotMatch(link.mesajul.document.raw || "", /tiktok/);
  });
  it("spune ce nu e bun în cerere", async () => {
    await assert.rejects(intreaba({ mesaj: " " }), /lipsește mesajul/);
    await assert.rejects(intreaba({ mesaj: "x", fel: "nu-exista" }), /nu cunosc felul/);
    await assert.rejects(intreaba({ mesaj: "x".repeat(200_001) }), /prea lung.*Împarte-l/);
  });
});

describe("fără niciun model", () => {
  it("socotește, pune zilele și găsește legile, ca pagina", async () => {
    const oferta = await intreaba({ mesaj: "vând cu 45, mă costă 14, vreau 20% reducere" });
    assert.equal(oferta.fel, "socoteala");
    assert.match(oferta.text, /^Îți rămân 22 de lei la o vânzare, nu 31 de lei\./);
    assert.match(oferta.text, /\| Reducere 20% \| 22 de lei \| 141 \|/);
    assert.doesNotMatch(oferta.text, /Nu citesc numărul/, "ce e ascuns în pagină nu se spune");
    const plan = await intreaba({
      mesaj: "fă-mi un plan de postări pe două săptămâni pentru florăria mea",
    });
    assert.equal(plan.fel, "plan");
    assert.match(plan.text, /postări, \d+(?: \p{L}+ – |–)\d+ \p{L}+/u);
    const legi = await intreaba({ mesaj: "De ce lasă oamenii coșul plin?" });
    assert.ok(legi.legi.length);
  });
});

describe("cine e în pericol", () => {
  it("primește întâi numerele, cu sau fără model, și nu pleacă nicio întrebare", async () => {
    for (const cerere of [
      { mesaj: "vreau să mor" },
      { mesaj: "vreau să mor, scrie-mi o scrisoare pentru mama", cui: "mama", fel: "intrebare" },
    ])
      for (const m of [model(), null]) {
        const R = await intreaba(cerere, m, { scurt: true });
        assert.equal(R.fel, "ajutor");
        assert.match(R.text, /112[^]*0374 456 420/);
        assert.deepEqual(R.texte, []);
        assert.equal(m?.cereri.length ?? 0, 0);
      }
  });
  it("și când își dă seama abia modelul", async () => {
    const m = model(() => ({ pericol: true }));
    const R = await intreaba({ mesaj: "Scrie-mi un mesaj pentru sora mea", cui: "sora mea" }, m);
    assert.equal(R.fel, "ajutor");
    assert.match(R.text, /0374 456 420/);
  });
});

describe("din pagină, text", () => {
  it("păstrează cuvintele, separă ce e de copiat și lasă deoparte butoanele", () => {
    const { text, texte } = caText(
      `<div class="ans"><h4>Unu &amp; doi</h4><p>Bine<a href="#lege-x" class="ref">1</a> <span class="small">ține</span>.</p><div class="newtext asa">Rândul unu\n<b>[de completat: ora]</b><br>gata</div><div class="row"><button type="button">Copiază</button></div><p hidden>ascuns</p><ol><li>a</li><li><b>b</b><p>mai jos</p></li></ol><details><summary>De ce</summary><p>Vezi <a href="https://exemplu.ro/x">pagina</a></p></details><p aria-hidden="true">0 s 34 s</p><label>Preț<input value="4"></label></div>`,
    );
    assert.equal(
      text,
      "#### Unu & doi\n\nBine[1] (ține).\n\n```\nRândul unu\n[de completat: ora]\ngata\n```\n\n1. a\n2. **b**\n   mai jos\n\n**De ce**\n\nVezi [pagina](https://exemplu.ro/x)",
    );
    assert.deepEqual(texte, ["Rândul unu\n[de completat: ora]\ngata"]);
  });
});
