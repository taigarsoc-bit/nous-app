// Textele legilor: trimiterile duc la legi care există, iar ce s-a îndreptat după ce studiile au fost deschise din nou rămâne
// îndreptat. Un titlu schimbat sau un text scurtat strică ușor amândouă, fără să se vadă nicăieri.
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { describe, it } from "node:test";
import { fromPage } from "../../laborator/construieste.mjs";
import { root } from "../invatat.mjs";
import { legileDeAcum } from "../legi.mjs";

const legi = await legileDeAcum();
const lege = (id) => legi.find((item) => item.id === id);
const titluri = new Map(legi.map((item) => [item.title, item.id]));
// Tot ce citește omul într-o lege, cu studiile ei.
const totul = (item) =>
  [
    ...["title", "summary", "mechanism", "evidence", "recognize", "design", "refuse", "limits"].map(
      (camp) => item[camp],
    ),
    ...item.protocols.flatMap(({ cite, n, result }) => [cite, n, result]),
  ].join("\n");

// Textul dintre „ și ” care începe la `de`, cu tot cu ghilimelele din el.
function citat(text, de) {
  let adanc = 0;
  for (let i = de; i < text.length; i++) {
    if (text[i] === "„") adanc++;
    else if (text[i] === "”" && --adanc === 0) return text.slice(de + 1, i);
  }
  return "";
}
// Legile pomenite după titlu: „vezi „Ancorarea””, „în legea „Prețul tăiat…””.
const pomenite = (text) =>
  [...text.matchAll(/(?:vezi|legea|legile)(?: și)?(?: la| legea)?\s+(?=„)/gi)].map((gasit) =>
    citat(text, gasit.index + gasit[0].length),
  );

describe("trimiterile dintre legi", () => {
  it("duc la o lege care există, iar legea pomenită e și printre legături", () => {
    let cate = 0;
    for (const item of legi)
      // La „recognize”, „vezi” înseamnă ce vede omul într-o reclamă, nu o trimitere.
      for (const camp of ["summary", "mechanism", "evidence", "design", "refuse", "limits"])
        for (const titlu of pomenite(item[camp])) {
          cate++;
          const id = titluri.get(titlu);
          assert.ok(id, `${item.id}, ${camp}: nu există nicio lege „${titlu}”`);
          assert.ok(item.related.includes(id), `${item.id} pomenește ${id}, dar nu îl leagă`);
        }
    assert.ok(cate > 20, `${cate} trimiteri găsite`);
  });

  it("din regulile filtrelor duc și ele la o lege care există", () => {
    const { G_META, Y_META, R_META } = fromPage(["G_META", "Y_META", "R_META"]);
    for (const [id, { src }] of [G_META, Y_META, R_META].flatMap(Object.entries))
      for (const titlu of pomenite(src ?? ""))
        assert.ok(titluri.has(titlu), `${id}: nu există nicio lege „${titlu}”`);
  });
});

describe("ce s-a îndreptat după sursă", () => {
  it("povestea: patru luni doar în primul experiment din 2020, cinci săptămâni în cel din 2025", () => {
    const { evidence } = lege("canvass-adanc");
    assert.match(evidence, /În primul, schimbarea s-a văzut și după patru luni/);
    assert.match(evidence, /în celelalte două, oamenii au fost întrebați doar timp de o lună/);
    assert.match(evidence, /Schimbarea adusă de poveste se vedea și atunci/);
  });
  it("veștile rele: 9 țări la umezeala pielii, 5 la bătăile inimii", () => {
    const { evidence, protocols } = lege("negativitate");
    for (const text of [evidence, protocols[0].result])
      assert.match(text, /9 .*umezeala pielii .*5 la bătăile inimii/);
  });
  it("ghionturile: cele 126 de teste sunt fără variante puse din start și nu le-a făcut statul", () => {
    const { evidence, protocols } = lege("arhitectura-alegerii");
    assert.match(evidence, /au lăsat deoparte variantele puse din start/);
    const teste = protocols.find(({ cite }) => cite.startsWith("DellaVigna"));
    assert.match(teste.result, /^Fără variantele puse din start/);
    assert.doesNotMatch(totul(lege("arhitectura-alegerii")), /unități guvernamentale/);
  });
  it("pierderea: aproape de două ori, iar mesajele despre ea nu câștigă nici în reclame", () => {
    assert.match(lege("aversiune-pierdere").evidence, /25 de comparații din reclame/);
    const lab = fs.readFileSync(path.join(root, "src/components/nous/labs.tsx"), "utf8");
    for (const text of [lab, ...legi.map(totul)])
      assert.doesNotMatch(text.replace(/\s+/g, " "), /(?:lambda|coeficient) universal/);
  });
  it("cifrele vechi despre reclama pe numele tău și despre cine primește e-mail zilnic nu se întorc", () => {
    for (const item of legi) assert.doesNotMatch(totul(item), /18\s?[–-]\s?42\s?%/, item.id);
    assert.match(lege("newsletter-rar").summary, /doar la cine a cumpărat de curând/);
  });
  it("experimentul retras despre termene nu e sursă la nicio lege", () => {
    for (const item of legi)
      for (const { cite } of item.protocols) assert.doesNotMatch(cite, /Wertenbroch/, item.id);
  });
});

describe("cât de sigură e o lege", () => {
  it("o lege al cărei text spune că efectul e mic nu poartă „ține”", () => {
    const mic =
      /\befectul (?:mediu )?(?:e|a fost) (?:foarte )?mic\b|\bcâștigul e mic\b|pot mișca puțin|în medie, puțin$/im;
    const spun = legi.filter(
      ({ title, limits, design }) =>
        [title, limits, design].some((text) => mic.test(text.replace(/„[^”]*”/g, ""))), // fără titlurile altor legi
    );
    assert.ok(spun.length > 5, `${spun.length} legi găsite`);
    assert.deepEqual(
      spun.filter(({ st }) => st === "ține").map(({ id }) => id),
      [],
    );
  });
  it("nici una care spune chiar ea că nimeni n-a încercat-o", () => {
    const neincercat = legi.filter(({ protocols }) =>
      protocols.some(
        ({ cite, n }) => /^nu există un/i.test(cite) || /fără protocol publicat/.test(n),
      ),
    );
    assert.ok(neincercat.length > 2, `${neincercat.length} legi găsite`);
    assert.deepEqual(
      neincercat.filter(({ st }) => st === "ține").map(({ id }) => id),
      [],
    );
  });
  it("un studiu mic și nerepetat sau despre altceva nu face o lege sigură", () => {
    for (const id of ["reciprocitate", "unitate", "autoritate", "sine-narativ"])
      assert.equal(lege(id).st, "mic", id);
    assert.equal(lege("protocol-stereotip").st, "contestat");
    // La celelalte legi unde stă, Milgram rămâne ce e.
    assert.equal(lege("protocol-milgram").st, "ține");
  });
});

describe("cuvintele spun ce trebuie", () => {
  it("mesajul care îți aduce aminte e o reamintire, nu o amintire", () => {
    for (const id of [
      "arhitectura-alegerii",
      "cod-pentru-cos",
      "reamintire-grabita",
      "reamintirile",
    ])
      assert.doesNotMatch(totul(lege(id)), /(?<!re)amintire/i, id);
  });
  it("cuvântul englezesc pentru „tu” nu rămâne în nicio lege", () => {
    for (const item of legi) assert.doesNotMatch(totul(item), /„you”/i, item.id);
  });
  it("la discuția de la ușă scrie ce s-a măsurat: ce credeau oamenii, nu cât i-a emoționat", () => {
    assert.match(lege("canvass-adanc").summary, /povestea a schimbat ce credeau/);
  });
  it("sfatul despre știri începe cu cel care le citește", () => {
    assert.match(lege("negativitate").design, /^Când citești știri, deschide întâi/);
  });
});

describe("legile se găsesc după cuvintele omului", () => {
  const { hLaws } = fromPage(["hLaws"]);
  const gasite = (intrebare) => hLaws(intrebare, legi).map((item) => item.id);
  // Pentru căutare, „părere” e totuna cu „recenzie”, iar „cerere” cu „buton”: puse într-un titlu, aduc legea la altă întrebare.
  it("un titlu nou nu ia locul legii care răspunde", () => {
    assert.equal(gasite("câte recenzii îmi trebuie?")[0], "primele-recenzii");
    assert.equal(gasite("ce scriu pe buton?").includes("presuasiune"), false);
    assert.equal(gasite("unde pun butonul?").includes("presuasiune"), false);
  });
  it("la răspunsul dat unui client, fiecare supărare își găsește legea ei", () => {
    for (const [text, id] of [
      ["Cum răspund ca să simtă clientul că mă ocup de el?", "eu-nu-noi"],
      ["cum răspund unui client nervos?", "plangere-ascultata"],
      ["ce îi scriu clientului când întârzie coletul?", "recunostinta-comerciala"],
    ])
      assert.ok(gasite(text).includes(id), `${text} [${gasite(text)}]`);
  });
});
