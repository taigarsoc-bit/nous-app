// „Pregătit de publicare”: din ce bifează omul, ce scrie, ce buton pornește și pe ce rețea. Fiecare rând stă pe un lucru „la zi”.
import assert from "node:assert/strict";
import fs from "node:fs";
import { test } from "node:test";
import { home } from "./acasa.mjs";

const { PUB_ESTE, PUB_REGULI, PUB_RETELE, S, laziPune, pubHtml, pubLista, pubMerge } = home;
const lazi = JSON.parse(
  fs.readFileSync(new URL("../../src/lib/nous/data/lazi.json", import.meta.url), "utf8"),
);
laziPune(lazi);
const src = (more = {}) => ({
  at: "1:0",
  fel: "postare",
  nume: "o postare",
  text: "Pâine.",
  ...more,
});
const spune = (retele, este) => pubLista(retele, este).map((r) => `${r.pe}|${r.scrii || r.fa}`);

test("fiecare rând are de unde să fie știut și se poate bifa", () => {
  const ids = new Set(lazi.map((x) => x.id)),
    este = new Set(PUB_ESTE.map(([k]) => k)),
    retele = new Set(PUB_RETELE.map(([k]) => k));
  for (const r of PUB_REGULI) {
    assert.ok(ids.has(r.zi), `nu există „${r.zi}” în lazi.json`);
    assert.ok(
      [...r.la, ...(r.fara || [])].every((k) => este.has(k)),
      r.fa,
    );
    assert.ok(
      (r.unde || []).every((k) => retele.has(k)),
      r.fa,
    );
  }
  for (const k of este)
    assert.ok(
      PUB_REGULI.some((r) => r.la.includes(k)),
      `nimic la „${k}”`,
    );
});

test("vocea lui clonată: etichetă pe Instagram, nu și pe YouTube", () => {
  const L = spune(["instagram", "youtube"], ["clona"]);
  assert.ok(L.some((x) => x.startsWith("Instagram|Pornește eticheta AI")));
  assert.ok(L.some((x) => /^YouTube\|.*„No”/.test(x)));
  /* dacă mai e și o scenă AI care pare reală, răspunsul la YouTube se schimbă */
  const M = spune(["youtube"], ["clona", "ai"]);
  assert.ok(M.some((x) => /„Yes”/.test(x)) && !M.some((x) => /„No”/.test(x)));
});

test("colaborarea se spune la fel peste tot, o singură dată", () => {
  const L = spune(["facebook", "tiktok"], ["platit"]);
  assert.deepEqual(
    L.filter((x) => /Publicitate/.test(x)),
    ["|Publicitate"],
  );
  assert.equal(L.filter((x) => /parteneriat/.test(x)).length, 1);
});

test("muzica și concursul: fiecare rețea cu regula ei, notarul o singură dată", () => {
  const L = spune(["instagram", "tiktok"], ["muzica", "concurs"]);
  assert.ok(L.some((x) => /^Instagram\|.*Sound Collection/.test(x)));
  assert.ok(L.some((x) => /^TikTok\|.*Commercial Music Library/.test(x)));
  assert.ok(L.some((x) => /^Instagram\|Nu cere distribuire/.test(x)));
  assert.equal(L.filter((x) => /notar/.test(x)).length, 1);
  assert.ok(!spune(["youtube"], ["concurs"]).some((x) => /Meta/.test(x)));
});

test("nimic bifat înseamnă nimic de pus", () => {
  assert.deepEqual(pubLista(["facebook"], []), []);
  assert.deepEqual(pubLista([], ["marfa"]), []);
  S.pub.clear();
  assert.match(pubHtml(src({ unde: "pe Facebook" })), /Ești gata/);
});

test("rețeaua spusă de om e deja aleasă, iar la reclamă e bifat că se plătește", () => {
  S.pub.clear();
  const h = pubHtml(src({ fel: "reclama-imagine", unde: "pe Instagram" }));
  assert.match(h, /aria-pressed="true" data-pub="retele\|instagram/);
  assert.match(h, /aria-pressed="true" data-pub="este\|reclama/);
  assert.doesNotMatch(h, /Are muzică/);
  S.pub.clear();
  assert.match(pubHtml(src({ fel: "clip" })), /Are muzică/);
});

test("la mesaje, pagini și căutarea Google nu apare", () => {
  for (const x of [
    { nume: "un mesaj pentru părinți", unde: "pe grupul de WhatsApp al clasei" },
    { nume: "un e-mail" },
    { fel: "pagina-produs" },
    { fel: "reclama-google" },
  ]) {
    assert.equal(pubMerge(src(x)), false, JSON.stringify(x));
    assert.equal(pubHtml(src(x)), "");
  }
  assert.ok(pubMerge(src({ nume: "o postare", unde: "pe Facebook" })));
});

test("ce vine din text nu devine cod în pagină", () => {
  S.pub.clear();
  const h = pubHtml(src({ at: '"><img src=x onerror=alert(1)>', fel: "clip" }));
  assert.doesNotMatch(h, /<img/);
});
