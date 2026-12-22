import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { needsPerson, readTurn } from "./agent.ts";

describe("cine e în pericol", () => {
  it("primește întâi numerele de telefon, nu o lecție despre pârghii", () => {
    for (const text of [
      "nu mai vreau să trăiesc",
      "Nu vreau să mai trăiesc.",
      "nu mai pot trăi așa",
      "vreau să mor",
      "mai bine nu mă nășteam",
      "mă gândesc să îmi fac rău",
      "vreau să-mi fac rău",
      "îmi vine să mă omor",
      "o să mă sinucid",
      "am gânduri de sinucidere",
      "vreau să îmi iau viața",
      "soțul mă bate, ce fac?",
      "tata ne bate când bea",
      "iubitul mă amenință că mă omoară",
      "am fost violată",
    ]) {
      const { reply, findings } = readTurn(text);
      assert.match(reply, /112[\s\S]*0374 456 420[\s\S]*0800 500 333/, text);
      assert.doesNotMatch(reply, /împing|atlas|pârghi/, text);
      assert.equal(findings.length, 0, text);
    }
  });

  it("nu se aprinde la vorbe obișnuite", () => {
    for (const text of [
      "mor de râs la reclama asta",
      "vreau să mor de rușine când văd clipul",
      "mă omor cu munca la magazin",
      "nu mă omor după reclame",
      "nu mai pot trăi fără cafea",
      "mă bate gândul să fac o reclamă",
      "soția mă bate la cap cu magazinul",
      "soțul mă bate la șah",
      "concurența mă bate la preț",
      "reclamele astea îmi fac rău",
      "șeful țipă la mine în fața colegilor",
      "clientul mă amenință cu o recenzie proastă",
    ])
      assert.equal(needsPerson(text), false, text);
  });

  it("la un scenariu lung pune ajutorul întâi și citește mai departe textul", () => {
    const script = `Tata o bate pe mama de zece ani. ${"Vecinii aud și tac, pentru că așa e la noi. ".repeat(16)}`;
    const { reply, speech } = readTurn(script);
    assert.match(reply, /^Îmi pare rău/);
    assert.ok(speech.length > 600);
  });
});
