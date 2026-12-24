// Omul dă doar linkul: agentul află singur pe ce lucrează omul, dacă poate urca și ce mesaj îi dă dacă nu.
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { describe, it } from "node:test";
import { accesul, ceLipseste, eStapanul, poateUrca, segmentulLui } from "../acces.mjs";
import { git, raspunsul, setare } from "../git.mjs";
import { root } from "../invatat.mjs";
import { lume } from "./lume.mjs";

const config = JSON.parse(fs.readFileSync(path.join(root, "invatat/segmente.json"), "utf8"));

describe("doar linkul", () => {
  it("stăpânul repo-ului lucrează pe clipuri, oricine altcineva pe reclame", () => {
    const [stapan] = config.repo.split("/");
    assert.equal(segmentulLui(config, stapan.toUpperCase()), "clipuri");
    assert.equal(segmentulLui(config, "altcineva"), "reclame");
    assert.equal(segmentulLui(config, null), null);
    assert.equal(eStapanul(config, stapan.toUpperCase()), true);
    for (const cont of ["altcineva", "", null, `${stapan}2`])
      assert.equal(eStapanul(config, cont), false);
    assert.equal(eStapanul({}, stapan), false);
  });

  it("segmentul se ține minte; dacă nu se poate afla, agentul îl întreabă o dată", () => {
    const dan = lume().om("dan");
    setare(dan.dir, "nous.cont", "altcineva");
    assert.match(dan.incepe(), /SEGMENTUL OMULUI TĂU: Reclame, produse/);
    dan.incepe("filme");
    assert.match(dan.incepe(), /SEGMENTUL OMULUI TĂU: Filme lungi/);
    // Fără cont și fără trecut.
    git(dan.dir, ["config", "--unset", "nous.segment"]);
    const fara = JSON.parse(dan.citeste("invatat/segmente.json"));
    delete fara.repo;
    dan.scrie("invatat/segmente.json", JSON.stringify(fara));
    assert.match(dan.incepe(), /Întreabă-l o dată: „Clipuri și filme sau reclame și produse\?”/);
  });

  it("află dacă poate urca fără să lase nimic în repo", () => {
    const { om, github } = lume();
    const dan = om("dan");
    assert.equal(poateUrca(dan.dir), "ok");
    assert.equal(git(github, ["for-each-ref", "refs/heads"]).out.split("\n").length, 1);
    const spus = [];
    accesul(dan.dir, config, (line) => spus.push(line));
    assert.deepEqual(spus, []);
    assert.equal(setare(dan.dir, "nous.acces"), "da");
    fs.renameSync(github, `${github}-plecat`);
    assert.equal(poateUrca(dan.dir), "fara-net");
  });

  it("la fiecare piedică dă un singur mesaj, gata de trimis, și spune că se poate lucra oricum", () => {
    const fara = ceLipseste("interzis", config.repo, "contul-lui");
    assert.ok(
      fara.includes(
        `Adaugă-mă la Nous. Pe GitHub sunt contul-lui: https://github.com/${config.repo}/settings/access`,
      ),
    );
    assert.match(fara, /poate lucra deja[^]*urcă singur după aceea/);
    assert.match(ceLipseste("interzis", config.repo, null), /află-l tu/);
    // Adăugat deja, dar invitația nu se poate accepta de aici: un singur lucru de apăsat, nu încă un mesaj de trimis.
    const adaugat = ceLipseste("interzis", config.repo, "contul-lui", true);
    assert.match(adaugat, /\/invitations și apasă Accept invitation/);
    assert.doesNotMatch(adaugat, /Adaugă-mă/);
    assert.match(ceLipseste("neconectat", config.repo, null), /gh auth login --web/);
    assert.match(
      ceLipseste("nelegat", config.repo, null),
      /add_repo[^]*claude\.ai\/connect-github/,
    );
    for (const cum of ["ok", "fara-net", "pazit", "altceva"])
      assert.equal(ceLipseste(cum, config.repo, null), null);
    assert.equal(
      raspunsul(
        "remote: access denied by the git proxy: x/y is not in this session's authorized repository set\nfatal: unable to access 'https://github.com/x/y/': The requested URL returned error: 403",
      ),
      "nelegat",
    );
  });
});
