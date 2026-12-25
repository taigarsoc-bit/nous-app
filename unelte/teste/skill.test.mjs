// Plugin-ul Nous pleacă din repo în conturile oamenilor: ce promite trebuie să existe aici, iar nimic privat nu are voie în el.
import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { describe, it } from "node:test";
import { peScurt, intreaga } from "../arata-legi.mjs";
import { LOCURI } from "../arsenal.mjs";
import { raspunsuri, toate } from "../cauta.mjs";
import { FELURI } from "../filtru.mjs";
import { root } from "../invatat.mjs";
import { legileDeAcum } from "../legi.mjs";
import { cautaPrivat } from "../privat.mjs";
import { deTrecut, tura } from "../skill-nous/hooks/la-final.mjs";

const plugin = "unelte/skill-nous";
const citeste = (name) => fs.readFileSync(path.join(root, name), "utf8");
const skill = citeste(`${plugin}/skills/nous/SKILL.md`);
const urma = citeste(`${plugin}/skills/nous/urma.md`);
const agent = citeste(`${plugin}/agents/nous.md`);
const inceput = citeste(`${plugin}/hooks/la-inceput.md`);
const deCautare = (text) => /description: >-\n([\s\S]*?)\n(?:---|\w+:)/.exec(text)[1];

describe("plugin-ul Nous", () => {
  it("cere doar comenzi, fișiere și feluri de material care există", () => {
    const { scripts } = JSON.parse(citeste("package.json"));
    const comenzi = [...(skill + urma + agent).matchAll(/npm run ([a-z]+)/g)].map(
      (match) => match[1],
    );
    assert.ok(comenzi.length);
    for (const nume of comenzi) assert.ok(scripts[nume], nume);
    for (const [, name] of skill.matchAll(/`([\w-]+\/[\w./-]+\.md|[A-Z-]+\.md)`/g))
      assert.ok(fs.existsSync(path.join(root, name)), name);
    for (const [, fel] of skill.matchAll(/filtru ([a-z-]+)/g)) assert.ok(FELURI.includes(fel), fel);
    for (const fel of ["reclama-google", "altceva"]) {
      assert.ok(FELURI.includes(fel), fel);
      assert.ok(skill.includes(`\`${fel}\``), fel);
    }
  });
  it("legile din exemple există", async () => {
    const legi = new Set((await legileDeAcum()).map(({ id }) => id));
    const folosite = [...urma.matchAll(/"lege": "([\w-]+)"/g)].map((match) => match[1]);
    assert.ok(folosite.length);
    for (const id of folosite) assert.ok(legi.has(id), id);
  });
  it("nu are nimic privat și spune când să fie folosit", () => {
    for (const text of [skill, urma, agent, inceput]) assert.deepEqual(cautaPrivat(text), []);
    for (const text of [skill, agent]) {
      assert.match(text, /^---\nname: nous\ndescription: /);
      assert.ok(deCautare(text).length < 1024, `${deCautare(text).length}`);
    }
  });
  it("e scurt, arată locurile din arsenal și trimite treburile întregi unde trebuie", () => {
    assert.ok(Buffer.byteLength(skill) < 12_500, `${Buffer.byteLength(skill)}`);
    for (const loc of LOCURI) assert.ok(skill.includes(loc), loc);
    assert.ok(skill.includes("`urma.md`") && agent.includes("`urma.md`"));
    // Ce citește orice sesiune la pornire: fără asta, o campanie era scrisă din cap.
    assert.match(inceput, /„Treburi întregi”/);
    assert.match(skill, /^## Treburi întregi$/m);
  });
  it("magazinul de plugin-uri trimite la el, iar cârligele la fișiere care există", () => {
    const { plugins } = JSON.parse(citeste(".claude-plugin/marketplace.json"));
    const { name } = JSON.parse(citeste(`${plugin}/.claude-plugin/plugin.json`));
    assert.equal(plugins[0].name, name);
    assert.ok(fs.existsSync(path.join(root, plugins[0].source, "skills/nous/SKILL.md")));
    // Numele întreg, `plugin:agent`, e cel pe care îl caută Claude.
    assert.ok(inceput.includes(`\`${name}:nous\``) && skill.includes(`\`${name}:nous\``));
    const { hooks } = JSON.parse(citeste(`${plugin}/hooks/hooks.json`));
    assert.deepEqual(Object.keys(hooks), ["SessionStart", "Stop"]);
    for (const { command } of Object.values(hooks).flatMap(([{ hooks: h }]) => h)) {
      const [, file] = /\$\{CLAUDE_PLUGIN_ROOT\}\/([\w./-]+)/.exec(command);
      assert.ok(fs.existsSync(path.join(root, plugin, file)), file);
    }
  });
  it("legile se văd toate, cu statutul lor, și încap într-o singură citire", async () => {
    const legi = await legileDeAcum();
    const lista = legi.map(peScurt);
    assert.ok(lista.join("\n").length < 300 * legi.length);
    for (const line of lista) assert.doesNotMatch(line, /undefined|\[\]/);
    const ancorare = intreaga(legi.find(({ id }) => id === "ancorare"));
    for (const ce of ["Cum o folosești:", "Nu face:", "Cât de sigur:", "Studii:"])
      assert.ok(ancorare.includes(ce), ce);
    assert.doesNotMatch(ancorare, /undefined/);
  });
});

describe("nous.sh", () => {
  const sh = path.join(root, plugin, "skills/nous/nous.sh");
  const ruleaza = (cwd, dir, ...args) =>
    spawnSync("sh", [sh, ...args], {
      cwd,
      encoding: "utf8",
      env: { ...process.env, NOUS_DIR: dir },
    });
  it("folosește dosarul în care lucrează omul fără să-l schimbe și citește fișierele din dosarul de unde e chemat", () => {
    const acasa = fs.mkdtempSync(path.join(os.tmpdir(), "nous-sh-"));
    try {
      fs.writeFileSync(path.join(acasa, "text.txt"), "Cremă de mâini, 45 de lei. Comandă pe site.");
      const inainte = execFileSync("git", ["-C", root, "rev-parse", "HEAD"], { encoding: "utf8" });
      const { stdout, status, stderr } = spawnSync("sh", [sh, "filtru", "postare", "text.txt"], {
        cwd: acasa,
        encoding: "utf8",
        env: { ...process.env, NOUS_DIR: root },
      });
      assert.ok(status === 0 || status === 1, stderr);
      assert.match(stdout, /lege|regul|trece|text/i);
      assert.equal(
        execFileSync("git", ["-C", root, "rev-parse", "HEAD"], { encoding: "utf8" }),
        inainte,
      );
      // Nici în dosarul omului, nici lângă el nu rămâne ceva; o copie de lucru Git are `.git` ca fișier, nu ca dosar.
      for (const loc of [root, path.dirname(root)])
        assert.deepEqual(
          fs.readdirSync(loc).filter((name) => /text\.txt|\.nou\./.test(name)),
          [],
        );
    } finally {
      fs.rmSync(acasa, { recursive: true });
    }
  });
  it("spune ce știe când comanda e greșită", () => {
    const { status, stderr } = ruleaza(root, root, "altceva");
    assert.equal(status, 1);
    assert.match(stderr, /legi, cauta, filtru, unde/);
  });
  it("arată doar ce e la zi și cum chemi mai departe din dosarul altui proiect", async () => {
    const lucruri = await toate();
    const [{ parte }, ...rest] = raspunsuri("la-zi whatsapp oferte lista", lucruri);
    assert.equal(rest.length, 0);
    assert.ok(parte.length > 1 && parte.length <= 6);
    for (const { id } of parte) assert.match(id, /^zi:/);
    assert.ok(parte.some(({ id }) => id === "zi:whatsapp-si-sms-doar-cu-da"));
    assert.deepEqual(raspunsuri("la-zi zzzz", lucruri), []);
    const { stdout } = ruleaza(os.tmpdir(), root, "arsenal", "text");
    assert.match(stdout, /nous\.sh' arsenal text opreste/);
    assert.doesNotMatch(stdout, /npm run/);
  });
  it("spune că o copie veche nu știe încă o comandă", () => {
    const vechi = fs.mkdtempSync(path.join(os.tmpdir(), "nous-vechi-"));
    try {
      fs.mkdirSync(path.join(vechi, ".git"));
      const { status, stderr } = ruleaza(os.tmpdir(), vechi, "treaba");
      assert.equal(status, 1);
      assert.match(stderr, /e mai veche și nu știe „treaba”/);
    } finally {
      fs.rmSync(vechi, { recursive: true });
    }
  });
  it("nu scrie peste un dosar în care e altceva", () => {
    const altul = fs.mkdtempSync(path.join(os.tmpdir(), "nous-altul-"));
    try {
      fs.writeFileSync(path.join(altul, "tezaur.txt"), "al omului");
      const { status, stderr } = ruleaza(os.tmpdir(), altul, "unde");
      assert.equal(status, 1);
      assert.match(stderr, /altceva, nu Nous/);
      assert.deepEqual(fs.readdirSync(altul), ["tezaur.txt"]);
    } finally {
      fs.rmSync(altul, { recursive: true });
    }
  });
});

describe("siguranța de la sfârșit", () => {
  const om = (text) => ({
    type: "user",
    origin: { kind: "human" },
    message: { role: "user", content: text },
  });
  const unealta = (name, input) => ({
    type: "assistant",
    message: { content: [{ type: "tool_use", name, input }] },
  });
  const rezultat = { type: "user", message: { content: [{ type: "tool_result", content: "ok" }] } };
  const text =
    "Iată postarea:\n\n> Rucsacul care ține 20 de ani.\n> Cusut de mână la Sibiu.\n\nSpor!";
  const trimis = (linii, raspuns) => Boolean(deTrecut(tura(linii), raspuns));

  it("trimite înapoi ce e făcut pentru oameni și n-a trecut prin Nous", () => {
    assert.ok(trimis([om("Fă-mi o postare pentru rucsac")], text));
    assert.ok(
      trimis(
        [
          om("Fă un afiș pentru concert"),
          unealta("mcp__Canva__generate-design", {}),
          rezultat,
          unealta("Write", { file_path: "/tmp/afis.html" }),
          rezultat,
        ],
        "Gata, afișul e în afis.html.",
      ),
    );
    assert.ok(trimis([om("Scrie-mi scenariul pentru clipul de mâine")], "0–3 s: …".repeat(80)));
  });
  it("tace după ce Nous a trecut pe acolo", () => {
    for (const trecut of [
      unealta("Agent", { subagent_type: "nous:nous", prompt: "…" }),
      unealta("Skill", { skill: "nous:nous" }),
      unealta("Bash", { command: "sh /x/skills/nous/nous.sh filtru postare text.txt" }),
    ])
      assert.ok(!trimis([om("Fă-mi o postare pentru rucsac"), trecut, rezultat], text));
    assert.ok(!trimis([om("Fă-mi o postare")], `${text}\n\nTrecut prin Nous: am scurtat titlul.`));
  });
  it("lasă în pace codul, calculele, întrebările și discuțiile", () => {
    for (const [cerere, raspuns] of [
      [
        "Repară butonul din pagina de vânzare, dă eroare",
        "Am reparat funcția din cos.js. ".repeat(30),
      ],
      ["Cât fac 17% din 4.300?", "731."],
      ["Fă-mi un tabel cu cheltuielile pe luna mai", "| zi | sumă |\n|---|---|\n".repeat(40)],
      ["Fă-mi o reclamă", "Pentru ce produs și cât costă?"],
      ["Mulțumesc!", "Cu drag."],
    ])
      assert.ok(!trimis([om(cerere)], raspuns), cerere);
  });
  it("nu ia vorba „clip”, „ofertă” sau „ads” drept o comandă pentru ochii altora", () => {
    const lung = "Un răspuns lung despre altceva. ".repeat(40);
    for (const cerere of [
      "Scrie un script pentru backup zilnic la baza mea de date",
      "Citește PDF-ul ăsta și spune-mi ce scrie în ofertă",
      "Cât am cheltuit pe Google Ads luna trecută?",
      "Explică-mi cum funcționează algoritmul TikTok",
      "Descarcă clipul ăsta și taie primele 10 secunde",
      "Transcrie clipul ăsta",
      "Verifică dacă merge site-ul meu, îmi dă 502",
      "schimba numele fisierului meniu_final2.docx in meniu.docx",
      "Fă-mi o listă de cumpărături pentru meniul de duminică",
      "Pune datele din catalogul școlii într-un tabel",
    ])
      assert.ok(!trimis([om(cerere)], lung), cerere);
  });
  it("vede ce e pentru oameni și când e spus altfel", () => {
    const lung = "Text pentru oameni. ".repeat(40);
    for (const cerere of [
      // „bug” din „buget” și „api” din „apicultor” le făceau să pară treburi de programator
      "Fă-mi o campanie, am un buget de 300 de lei",
      "Fă-mi reclama la mierea mea, sunt apicultor",
      "scrie un mesaj pt clienti ca suntem inchisi pe 2 ianuarie",
      "Fă-mi mesajele magazinului",
      "Ce răspund la recenzia asta?",
      "refa bio-ul de instagram ca nu zice nimic",
      "Un afiș pentru hram, te rog",
      "Rescrie campania de iarnă",
    ])
      assert.ok(trimis([om(cerere)], lung), cerere);
  });
  it("se uită doar la ce s-a cerut ultima dată", () => {
    const linii = [
      om("Fă-mi o postare pentru rucsac"),
      unealta("Write", { file_path: "/tmp/postare.md" }),
      rezultat,
      om("Mersi. Cât e ceasul la Tokio?"),
    ];
    assert.ok(!trimis(linii, "Acolo e 23:40. ".repeat(50)));
  });
  it("citește înregistrarea adevărată și nu trimite a doua oară", () => {
    const dosar = fs.mkdtempSync(path.join(os.tmpdir(), "nous-final-"));
    try {
      const file = path.join(dosar, "sesiune.jsonl");
      fs.writeFileSync(
        file,
        [om("Fă-mi o postare pentru rucsac"), "stricat"].map((x) => JSON.stringify(x)).join("\n") +
          "\n{rupt",
      );
      const cere = (extra) =>
        execFileSync("node", [path.join(root, plugin, "hooks/la-final.mjs")], {
          encoding: "utf8",
          input: JSON.stringify({ transcript_path: file, last_assistant_message: text, ...extra }),
        });
      const raspuns = JSON.parse(cere({}));
      assert.equal(raspuns.decision, "block");
      assert.match(raspuns.reason, /nous:nous/);
      assert.equal(cere({ stop_hook_active: true }), "");
      assert.equal(cere({ transcript_path: path.join(dosar, "lipsa.jsonl") }), "");
    } finally {
      fs.rmSync(dosar, { recursive: true });
    }
  });
});
