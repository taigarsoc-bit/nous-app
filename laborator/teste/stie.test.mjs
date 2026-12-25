// „Tot ce poți să-i ceri”: fiecare cerere din listă ajunge chiar la treaba ei. node --test laborator/teste/stie.test.mjs
import assert from "node:assert/strict";
import test from "node:test";
import { home } from "./acasa.mjs";

const { H_TREBI, STIE, stieAcum, stieHtml, stieNota, stiePune, S } = home;
const toate = STIE.flatMap((g) => g.ce);
/* cine ia un mesaj văzut doar din vorbe, fără Claude */
const cine = (text) =>
  [...H_TREBI].filter(([, T]) => T.limpede?.(text) && T.vrea(null, text)).map(([fel]) => fel);
const LIPIT = {
  "textul tău":
    "Pâinea de marți e mai bună miercuri. Aluatul stă 18 ore la rece, iar coaja rămâne crocantă două zile.",
  recenzia: "„Am așteptat o oră și a venit rece.”",
  "textul clipului":
    "Asta e o roată de tractor, 180 de kile. La jumătatea drumului n-a mai vrut la poartă. Uite ce am făcut cu ea.",
  "reclama, apoi textul paginii":
    "Reclama: Miere de tei, 35 de lei borcanul.\n\nPagina: Miere de tei din stupina noastră. Borcan de 900 g, 35 de lei. Livrare în două zile. Adaugă în coș.",
  "ce scrie la adresa site-ului tău, cu /robots.txt la sfârșit":
    "User-agent: *\nDisallow: /cos\n\nUser-agent: OAI-SearchBot\nDisallow: /",
  "vorbirea întreagă": `${"Am început cu un singur cuptor, într-un garaj. Prima pâine a ieșit arsă, a doua crudă. ".repeat(60)}`,
};

test("fiecare cerere din listă ajunge la treaba ei, și la nicio alta", () => {
  for (const x of toate) {
    if (x.lipeste) assert.ok(LIPIT[x.lipeste], `nu știu ce se lipește: ${x.lipeste}`);
    const luat = cine(stiePune(x) + (LIPIT[x.lipeste] || ""));
    if (!x.fel || !H_TREBI.has(x.fel)) assert.deepEqual(luat, [], x.cere);
    else assert.ok(!luat.length || luat[0] === x.fel, `${x.cere} → ${luat}`);
  }
});

test("„ce știi să faci?” răspunde cu lista, fără Claude", () => {
  for (const q of [
    "ce știi să faci?",
    "Ce poți să faci?",
    "salut, ce știi să faci?",
    "cu ce mă poți ajuta?",
    "ce mai știi să faci?",
    "ce pot să-ți cer?",
    "la ce ești bun?",
    "ajutor",
  ])
    assert.deepEqual(cine(q), ["stie"], q);
  for (const q of [
    "ce pot să fac altfel față de concurent?",
    "ce știi despre culori?",
    "ce poți să faci cu reclama asta: „Rucsac, 119 lei”?",
    "am nevoie de ajutor cu un titlu",
    "cu ce mă ajută un site?",
  ])
    assert.ok(!cine(q).includes("stie"), q);
});

test("lista arată numai ce poate face pagina acum", () => {
  const was = S.sample;
  S.sample = null;
  const fara = stieAcum().flatMap((g) => g.ce);
  assert.ok(fara.length > 2);
  assert.ok(fara.every((x) => x.fel && H_TREBI.get(x.fel).fara));
  /* fără Claude nu are cine ghici: cererea trebuie înțeleasă din vorbe */
  for (const x of fara)
    assert.equal(cine(stiePune(x) + (LIPIT[x.lipeste] || ""))[0], x.fel, x.cere);
  S.sample = () => {};
  const cu = stieAcum().flatMap((g) => g.ce);
  assert.equal(cu.length, toate.filter((x) => !x.fel || H_TREBI.has(x.fel)).length);
  const html = stieHtml();
  assert.equal(html.match(/data-h-cere=/g).length, cu.length);
  assert.ok(!/undefined|null/.test(html));
  S.sample = was;
});

test("ce ajunge în căsuță se termină acolo unde omul are de lipit", () => {
  for (const x of toate) {
    assert.ok(x.lipeste ? /[:?] $/.test(stiePune(x)) : stiePune(x) === x.cere, x.cere);
    assert.match(stieNota(x), /Trimite/);
  }
});
