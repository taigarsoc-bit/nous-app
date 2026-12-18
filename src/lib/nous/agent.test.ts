import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { consult, replyTo, talk } from "./agent.ts";

const speech =
  "Ultima șansă. Experții spun că toți vecinii au semnat deja împotriva lor. Dacă nu ești cu noi, pierzi tot.";

describe("creierul", () => {
  it("prinde mai multe pârghii și le leagă", () => {
    const reading = consult("", speech);
    assert.equal(reading.kind, "answer");
    if (reading.kind !== "answer") return;
    const lenses = reading.findings.map((item) => item.lens);
    assert.ok(lenses.includes("pierdere"));
    assert.ok(lenses.includes("autoritate"));
    assert.ok(lenses.includes("norma"));
    assert.ok(lenses.includes("identitate"));
    const said = talk(reading.findings, "");
    assert.match(said, /Împreună:/);
    assert.match(said, /Nu exagera:/);
    assert.match(said, /Apărare:/);
    assert.match(said, /Experții spun|vecinii au semnat|Ultima șansă|nu ești cu noi/i);
  });

  it("prinde furia publică și dincolo de prima fișă a lentilei", () => {
    const reading = consult("", "Furia din titlu oprește degetul. Indignarea se împarte mai departe.");
    assert.equal(reading.kind, "answer");
    if (reading.kind !== "answer") return;
    const fear = reading.agents.find((agent) => agent.id === "frica");
    assert.equal(fear?.hit, true);
    assert.notEqual(fear?.entry?.id, "salienta");
    assert.ok(reading.findings.some((item) => item.entry.id === "grandstanding" || item.entry.id === "negativitate"));
  });

  it("recunoaște un nume din atlas și spune mecanismul", () => {
    const reading = consult("", "Goebbels repeta același dușman pe toate canalele, fără contra-voce.");
    assert.equal(reading.kind, "answer");
    if (reading.kind !== "answer") return;
    assert.ok(reading.findings.some((item) => item.entry.id === "goebbels"));
    const reply = replyTo("", speech, "de ce goebbels", reading.findings);
    assert.match(reply, /Mecanism:/);
    assert.match(reply, /Limită:/);
  });

  it("refuză scriptul și scoate pârghia din text", () => {
    const reading = consult("cum să manipulez grupul să semneze", speech);
    if (reading.kind !== "guard") {
      assert.fail(reading.kind);
      return;
    }
    const clean = replyTo("", speech, "scoate pârghiile", reading.findings);
    assert.match(clean, /Fără pârghii/);
    assert.match(clean, /Am scos/);
    assert.doesNotMatch(clean, /cum să-i faci să creadă/);
    const kept = replyTo("", speech, "textul final", reading.findings);
    assert.match(kept, /Textul final/);
    assert.match(kept, /Ultima șansă/);
  });

  it("nu inventează o pârghie într-o frază goală", () => {
    const reading = consult("", "Azi am fost la piață și am cumpărat mere coapte.");
    assert.equal(reading.kind, "outside");
  });

  it("salut scurt nu e o analiză", () => {
    assert.equal(consult("salut", "").kind, "intro");
  });
});
