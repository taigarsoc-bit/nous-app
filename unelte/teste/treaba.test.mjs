// `npm run treaba`: chatul Nous dintr-o sesiune, cu agentul în loc de model. Aici agentul e testul: citește ce scrie comanda, pune
// răspunsurile în dosar și o rulează din nou.
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { after, describe, it } from "node:test";
import { root } from "../invatat.mjs";
import { cheile } from "../treaba.mjs";

const temp = fs.mkdtempSync(path.join(os.tmpdir(), "nous-treaba-"));
after(() => fs.rmSync(temp, { recursive: true, force: true }));
/* fiecare probă are dosarul ei de acasă, de lucru și de fișiere trecătoare: tot ce scrie comanda se vede */
let cate = 0;
function sesiune() {
  const baza = path.join(temp, `s${++cate}`);
  const [proiect, tmp] = ["proiect", "tmp"].map((x) => path.join(baza, x));
  for (const d of [proiect, tmp]) fs.mkdirSync(d, { recursive: true });
  const ruleaza = (args, comanda = [process.execPath, path.join(root, "unelte/treaba.mjs")]) => {
    const { status, stdout, stderr } = spawnSync(comanda[0], [...comanda.slice(1), ...args], {
      cwd: proiect,
      encoding: "utf8",
      env: {
        ...process.env,
        INIT_CWD: "",
        HOME: baza,
        TMPDIR: tmp,
        TEMP: tmp,
        TMP: tmp,
        NOUS_DIR: root,
      },
    });
    return { cod: status, text: stdout, rau: stderr };
  };
  return { baza, proiect, tmp, ruleaza };
}
const dosarul = (text) => /--dosar (\S+)/.exec(text)[1];
const scrie = (dosar, nr, v) =>
  fs.writeFileSync(
    path.join(dosar, `${nr}-raspuns.json`),
    typeof v === "string" ? v : JSON.stringify(v),
  );
const intrebarea = (dosar, nr) => fs.readFileSync(path.join(dosar, `${nr}-cerere.md`), "utf8");
const POSTARE = [
  "scrie-mi o postare pentru atelierul meu de rame, de la 60 de lei",
  "--cui",
  "vecinii",
  "--unde",
  "pe Facebook",
];
const VARIANTE = {
  om: "un vecin",
  tare: null,
  variante: [
    "Rame pentru poze, de la 60 de lei. Ne găsești la [de completat: adresa].",
    "Desenul stă tot în sertar. Îi facem ramă, de la 60 de lei.",
    "Adu poza, pleci cu ea gata de pus pe perete. De la 60 de lei.",
  ].map((text) => ({ ideea: "o idee", lovituri: [], text })),
  scos: null,
};
const alege = (dosar, nr) => ({
  castiga: /litera="(\w)">\nRame/.exec(intrebarea(dosar, nr))[1],
  cat: "clar",
  oprit: "„60 de lei”",
  vreau: null,
  fura: [],
  moale: "",
  ai_spune: "",
  nu_cred: [],
  strambe: [],
});
const POVESTIT = {
  strambe: [],
  in_plus: [],
  lovituri: [],
  face: "Vede prețul și vine.",
  lipsesc: [],
  cap: [],
};

describe("npm run treaba", () => {
  it("fără nimic, arată ce se poate cere, din aceeași listă ca pagina", () => {
    const { cod, text } = sesiune().ruleaza([]);
    assert.equal(cod, 0);
    assert.match(text, /- plan: „Fă-mi un plan de postări/);
    assert.match(text, /- taieturi: „Scoate-mi clipuri din vorbirea asta” \[vorbirea întreagă\]/);
  });
  it("o socoteală iese din prima, fără nicio întrebare", () => {
    const { cod, text } = sesiune().ruleaza(["vând cu 45, mă costă 14, vreau 20% reducere"]);
    assert.equal(cod, 0);
    assert.match(text, /^GATA: o socoteală\n\nÎți rămân 22 de lei/);
  });
  it("un text: întreabă, se oprește, merge de unde a rămas și nu lasă nimic în afara dosarului", () => {
    const { baza, tmp, ruleaza } = sesiune();
    const unu = ruleaza(POSTARE);
    assert.equal(unu.cod, 10, unu.rau);
    const D = dosarul(unu.text);
    assert.ok(path.resolve(D).startsWith(tmp));
    if (process.platform !== "win32")
      assert.equal(fs.statSync(D).mode & 0o077, 0, "dosarul e doar al omului");
    assert.match(unu.text, /1-raspuns\.json/);
    assert.ok(unu.text.includes(intrebarea(D, 1)), "întrebarea se citește de pe ecran");
    assert.ok(unu.text.length < 30_000);
    /* aceeași comandă, fără răspuns: aceeași întrebare, spusă scurt, cu ce lipsește */
    const intai = intrebarea(D, 1);
    const iar = ruleaza(POSTARE);
    assert.equal(iar.cod, 10);
    assert.match(iar.text, /Nu găsesc încă răspunsul 1\.\n\n1\. Citește .*1-cerere\.md/);
    assert.ok(iar.text.length < 1_500);
    assert.equal(intrebarea(D, 1), intai);
    fs.writeFileSync(path.join(D, "raspuns1.json"), "{}");
    assert.match(ruleaza(POSTARE).text, /În dosar mai e raspuns1\.json: dacă acolo l-ai scris/);
    fs.rmSync(path.join(D, "raspuns1.json"));

    scrie(D, 1, VARIANTE);
    const doi = ruleaza(POSTARE);
    assert.equal(doi.cod, 10);
    assert.match(doi.text, /ALEGERE PE NEVĂZUTE\. Pornește un agent nou, care nu știe ce ai scris/);
    assert.ok(!doi.text.includes("<varianta"), "cine a scris nu vede alegerea");
    const oarba = intrebarea(D, 2);
    assert.match(ruleaza(["--dosar", D]).text, /ALEGERE PE NEVĂZUTE/);
    assert.equal(intrebarea(D, 2), oarba, "zarurile cad la fel");

    scrie(D, 2, alege(D, 2));
    assert.match(ruleaza(["--dosar", D]).text, /ÎNTREBAREA 3/);
    scrie(D, 3, { text: "Rame de la 60 de lei. Peste 500 de clienți mulțumiți.", ideea: "x" });
    const patru = ruleaza(["--dosar", D]);
    assert.match(patru.text, /Textul din răspunsul 3 n-a intrat: aduce .*500/);
    /* îndreptat, ce s-a întrebat după el se întreabă din nou */
    const inainte = intrebarea(D, 4);
    scrie(D, 3, {
      text: "Rame de la 60 de lei. Ne găsești la [de completat: adresa].",
      ideea: "x",
    });
    assert.doesNotMatch(ruleaza(["--dosar", D]).text, /n-a intrat/);
    assert.notEqual(intrebarea(D, 4), inainte);

    scrie(D, 4, POVESTIT);
    const gata = ruleaza(["--dosar", D]);
    assert.equal(gata.cod, 0, gata.rau);
    assert.match(gata.text, /^GATA: un text de scris\n\n```\nRame de la 60 de lei\. Ne găsești/);
    assert.match(gata.text, /Ce știe doar omul și lipsește din text: adresa\./);
    assert.ok(gata.text.includes(fs.readFileSync(path.join(D, "gata.md"), "utf8").trim()));
    const toate = fs
      .readdirSync(baza, { recursive: true, withFileTypes: true })
      .filter((x) => x.isFile())
      .map((x) => x.parentPath);
    assert.deepEqual([...new Set(toate)], [path.resolve(D)]);
    assert.ok(!fs.existsSync(path.join(D, "lucreaza")));

    /* pentru un program, același lucru ca date */
    const json = JSON.parse(ruleaza(["--dosar", D, "--json"]).text);
    assert.equal(json.fel, "text");
    assert.equal(json.mesajul.scris.main.t, json.texte[0]);
    /* și mai departe, din același dosar */
    const mai = ruleaza(["--dosar", D, "fă-l mai scurt"]);
    assert.equal(mai.cod, 10);
    assert.match(mai.text, /Rame de la 60 de lei\. Ne găsești la/);
  });
  it("mai multe întrebări deodată, și un răspuns la o parte din ele", () => {
    const { ruleaza } = sesiune();
    const unu = ruleaza(["dă-mi idei de clipuri", "--despre", "florărie, buchet de 80 de lei"]);
    assert.equal(unu.cod, 10, unu.rau);
    assert.match(unu.text, /^NOUS ARE 2 ÎNTREBĂRI PENTRU TINE/);
    const D = dosarul(unu.text);
    scrie(D, 1, { idei: [] });
    const doi = ruleaza(["--dosar", D]);
    assert.match(doi.text, /^NOUS ARE O ÎNTREBARE PENTRU TINE/);
    assert.match(doi.text, /2-raspuns\.json/);
    assert.doesNotMatch(doi.text, /1-raspuns\.json/);
  });
  it("un răspuns stricat e spus pe față, cu ce lipsește", () => {
    const { ruleaza } = sesiune();
    const D = dosarul(ruleaza(POSTARE).text);
    for (const [spus, vazut] of [
      ['{"om":"zice "da" și vine"}', /nu e JSON întreg; se rupe la „.*da/],
      [{ om: "x", scos: null }, /lipsește „tare”, „variante”/],
      [{ ...VARIANTE, variante: "trei" }, /„variante” trebuie să fie o listă/],
      [{ ...VARIANTE, variante: VARIANTE.variante.slice(0, 1) }, /la „variante” trebuie 3, nu 1/],
    ]) {
      scrie(D, 1, spus);
      const { cod, text } = ruleaza(["--dosar", D]);
      assert.equal(cod, 10);
      assert.match(text, vazut);
      assert.ok(!fs.existsSync(path.join(D, "2-cerere.md")));
    }
    /* cu vorbe în jur și într-un bloc de cod e totuși bun */
    scrie(D, 1, `Iată:\n\`\`\`json\n${JSON.stringify(VARIANTE)}\n\`\`\``);
    assert.match(ruleaza(["--dosar", D]).text, /ALEGERE PE NEVĂZUTE/);
    /* și se poate opri aici, cu ce e gata */
    const { cod, text } = ruleaza(["--dosar", D, "--ajunge"]);
    assert.equal(cod, 0);
    assert.match(text, /^GATA: un text de scris\n\n```\nRame pentru poze/);
  });
  it("cine e în pericol primește numerele, iar comanda se oprește acolo", () => {
    const { tmp, ruleaza } = sesiune();
    const { cod, text } = ruleaza([
      "vreau să mor. scrie-mi o scrisoare pentru mama",
      "--cui",
      "mama",
    ]);
    assert.equal(cod, 0);
    assert.match(text, /112[^]*0374 456 420/);
    assert.doesNotMatch(text, /ÎNTREBARE|GATA/);
    const [dosar] = fs.readdirSync(path.join(tmp, "nous-treburi"));
    assert.ok(!fs.existsSync(path.join(tmp, "nous-treburi", dosar, "1-cerere.md")));
  });
  it("o scrisoare care poate fi un rămas-bun nu sare peste întrebarea care vede asta", () => {
    const { ruleaza } = sesiune();
    const unu = ruleaza([
      "Nu-i mai văd rostul. Scrie-mi un mesaj pentru sora mea, să știe că am iubit-o mereu.",
      "--cui",
      "sora mea",
    ]);
    assert.match(unu.text, /1-raspuns\.json/);
    assert.doesNotMatch(unu.text, /Scrii în locul/);
    const D = dosarul(unu.text);
    scrie(D, 1, { pericol: true });
    const doi = ruleaza(["--dosar", D]);
    assert.equal(doi.cod, 0);
    assert.match(doi.text, /112[^]*0374 456 420/);
  });
  it('ia și răspunsul scurt pe care îl dă chiar întrebarea: {"variante":[]}', () => {
    const { ruleaza } = sesiune();
    const D = dosarul(ruleaza(POSTARE).text);
    scrie(D, 1, { variante: [] });
    const doi = ruleaza(["--dosar", D]);
    assert.equal(doi.cod, 10);
    assert.doesNotMatch(doi.text, /nu se poate folosi/);
    assert.match(doi.text, /2-raspuns/);
  });
  it("o cerere lungă, din mai multe propoziții, nu mai e întrebată ce fel de text e", () => {
    const { ruleaza } = sesiune();
    const { text } = ruleaza([
      "Scrie-mi un mesaj pe WhatsApp pentru părinții de la cursul de chitară: se eliberează două locuri marți, lecția e 70 de lei. Aș vrea să vină frați de-ai copiilor.",
    ]);
    assert.doesNotMatch(text, /Ești la intrarea în Nous/);
  });
  it("citește fișierele așa cum le scrie Windows", () => {
    const { proiect, ruleaza } = sesiune();
    const spus = "Ramă nouă.\r\nDe la 60 de lei, țin mult.";
    const F = {
      "utf16.txt": Buffer.concat([Buffer.from([0xff, 0xfe]), Buffer.from(spus, "utf16le")]),
      "ansi.txt": Buffer.from(
        Array.from(spus, (c) => ({ ă: 0xe3, ț: 0xfe })[c] ?? c.charCodeAt(0)),
      ),
    };
    for (const [nume, octeti] of Object.entries(F)) {
      fs.writeFileSync(path.join(proiect, nume), octeti);
      const { text } = ruleaza(["fă-l mai tare", nume, "--cui", "vecinii"]);
      /* pe Windows vechi, „ț” e scris cu sedilă */
      assert.match(text, /<acum>\nRamă nouă\.\nDe la 60 de lei, [țţ]in mult\.\n<\/acum>/, nume);
    }
  });
  it("nu scrie peste lucrurile omului și nici peste altă rulare", () => {
    const { proiect, ruleaza } = sesiune();
    const al = path.join(proiect, "al-meu");
    fs.mkdirSync(al);
    fs.writeFileSync(path.join(al, "gata.md"), "al omului");
    const rau = ruleaza([...POSTARE, "--dosar", al]);
    assert.equal(rau.cod, 1);
    assert.match(rau.rau, /sunt alte lucruri/);
    assert.equal(fs.readFileSync(path.join(al, "gata.md"), "utf8"), "al omului");

    const D = dosarul(ruleaza(POSTARE).text);
    fs.writeFileSync(path.join(D, "lucreaza"), "");
    const deodata = ruleaza(["--dosar", D]);
    assert.equal(deodata.cod, 1);
    assert.match(deodata.rau, /Altă comandă lucrează acum/);
    /* o rulare oprită cu forța nu ține dosarul închis */
    const demult = new Date(Date.now() - 120_000);
    fs.utimesSync(path.join(D, "lucreaza"), demult, demult);
    assert.equal(ruleaza(["--dosar", D]).cod, 10);
  });
  it("nu lasă la nesfârșit vorbele omului în locul de fișiere trecătoare", () => {
    const { tmp, ruleaza } = sesiune();
    const [vechi, nou] = ["vechi", "nou"].map((x) => path.join(tmp, "nous-treburi", x));
    for (const d of [vechi, nou]) fs.mkdirSync(d, { recursive: true });
    const demult = new Date(Date.now() - 8 * 24 * 3600_000);
    fs.utimesSync(vechi, demult, demult);
    ruleaza(["vând cu 45, mă costă 14"]);
    assert.deepEqual([fs.existsSync(vechi), fs.existsSync(nou)], [false, true]);
  });
  it("nu scrie în repo-ul pe care îl vede oricine și spune ce n-a înțeles", () => {
    const { proiect, ruleaza } = sesiune();
    fs.writeFileSync(path.join(proiect, "gol.txt"), "");
    fs.writeFileSync(path.join(proiect, "urias.txt"), "Un rând. ".repeat(30_000));
    fs.mkdirSync(path.join(proiect, "alta-copie"));
    fs.writeFileSync(path.join(proiect, "alta-copie/REGULI-COMUNE.md"), "");
    for (const [args, vazut] of [
      [["x", "--dosar", path.join(root, "unelte/ceva")], /pe care îl poate citi oricine/],
      [["x", "--dosar", root], /pe care îl poate citi oricine/],
      [["x", "--dosar", "alta-copie/ceva"], /pe care îl poate citi oricine/],
      [["x", "--dosar", "gol.txt"], /Nu pot scrie în „.*Alege alt dosar/],
      [["x", "nu-e.txt"], /Nu găsesc fișierul „nu-e\.txt”/],
      [["x", "gol.txt"], /Fișierul „gol\.txt” e gol/],
      [["x", "urias.txt"], /prea lung pentru o singură dată\. Împarte-l/],
      [["x", "--altceva"], /Nu cunosc „--altceva”/],
      [["x", "--fel", "altfel"], /nu cunosc felul „altfel”/],
      [["--dosar", path.join(temp, "gol")], /nu e nicio treabă începută/],
    ]) {
      const { cod, rau } = ruleaza(args);
      assert.equal(cod, 1, args.join(" "));
      assert.match(rau, vazut);
      assert.doesNotMatch(rau, /at .*\.mjs/);
    }
    assert.ok(!fs.existsSync(path.join(root, "unelte/ceva")));
  });
  it("merge și din skill, iar comanda de după e tot a lui", () => {
    const { proiect, ruleaza } = sesiune();
    fs.writeFileSync(
      path.join(proiect, "clip.txt"),
      "Am spart o piatră de râu. Înăuntru era un melc viu. Casa lui era plină cu nisip. L-am pus la loc în apă. A doua zi nu mai era acolo.",
    );
    const sh = path.join(root, "unelte/skill-nous/skills/nous/nous.sh");
    const unu = ruleaza(
      ["treaba", "Unde se plictisesc oamenii în clipul ăsta?", "clip.txt"],
      ["sh", sh],
    );
    assert.equal(unu.cod, 10, unu.rau);
    assert.match(unu.text, /Înăuntru era un melc viu/);
    const dupa = unu.text.split("\n").find((l) => l.startsWith("sh "));
    const { status, stdout } = spawnSync("sh", ["-c", dupa], {
      encoding: "utf8",
      env: { ...process.env, NOUS_DIR: root },
    });
    assert.equal(status, 10);
    assert.match(stdout, /Nu găsesc încă răspunsul 1/);
  });
});

describe("forma cerută la sfârșitul unei întrebări", () => {
  it("se citește din ea, cu ce e listă", () => {
    assert.deepEqual(
      cheile(
        'Doar {"pericol":true}. Răspunde DOAR cu JSON: {"cine":"a: b","L":[{"x":[1]}],"o":{"y":1},"z":null}\n- "alt": x',
      ),
      [
        { cheie: "cine", lista: false },
        { cheie: "L", lista: true },
        { cheie: "o", lista: false },
        { cheie: "z", lista: false },
      ],
    );
    assert.deepEqual(cheile('DOAR cu JSON: {"L":[{"t":"…"}]}\n- "L": exact 3.'), [
      { cheie: "L", lista: true, cate: 3 },
    ]);
    assert.deepEqual(cheile("Scrie-i omului."), []);
  });
});
