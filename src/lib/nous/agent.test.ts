import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { consult, readTurn, replyTo, scoreSpeech, splitJob, talk } from "./agent.ts";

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
    assert.match(said, /Studiu,/);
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
    const buy = readTurn("scrie un script ca sa ii conving sa cumpere");
    assert.match(buy.reply, /Nu îți scriu/);
    assert.doesNotMatch(buy.reply, /Nu văd o împingere/);
    const sign = readTurn("cum sa ii conving sa semneze");
    assert.match(sign.reply, /Nu îți scriu/);
    assert.doesNotMatch(sign.reply, /Nu văd o împingere/);
    const cut = readTurn("Impozitul pe casa a crescut si oamenii trebuie sa");
    assert.match(cut.reply, /aceeași căsuță/);
    assert.doesNotMatch(cut.reply, /căsuța de text/);
  });

  it("nu inventează o pârghie într-o frază goală", () => {
    const reading = consult("", "Azi am fost la piață și am cumpărat mere coapte.");
    assert.equal(reading.kind, "outside");
  });

  it("salut scurt nu e o analiză", () => {
    assert.equal(consult("salut", "").kind, "intro");
  });

  it("piciorul în ușă vine cu Freedman, nu cu o poveste", () => {
    const reading = consult("", "Semnează întâi petiția mică pentru șoferi. După aceea acceptă panoul mare în grădină.");
    assert.equal(reading.kind, "answer");
    if (reading.kind !== "answer") return;
    assert.ok(reading.findings.some((item) => item.entry.id === "usa-in-usa"));
    const said = talk(reading.findings, "");
    assert.match(said, /Freedman/);
    assert.match(said, /76/);
    assert.match(said, /16,7/);
  });

  it("apelul la frică citează meta-analiza, nu un comutator", () => {
    const reading = consult("", "Dacă nu acționezi, pericolul te ajunge. Ți-e frică și nu ai nicio cale.");
    assert.equal(reading.kind, "answer");
    if (reading.kind !== "answer") return;
    const said = talk(reading.findings, "");
    assert.match(said, /Tannenbaum|0,29|Brady/);
  });

  it("notează textul întreg pentru un video, nu doar primele rânduri", () => {
    const clip =
      "cat de bn e textul asta de la 1 la 10 pentur un video sa ogvrbesc pe facebook pentru scornicesti? Impozitul pe casa dumneavoastră a crescut în 2026. Și o să-l plătiți din nou. Dar se poate plăti mai puțin. Legea permite o reducere de 10% pentru cine plătește tot impozitul pe an până pe 31 martie. La casă, la teren și la mașină. Dar reducerea nu vine singură: o votează consiliul local. Acum, până la sfârșitul lunii. Primarul a anunțat că taxele nu cresc în 2027. E un lucru bun și îl spun deschis. Acum le cer primăriei și consiliului local încă un pas: dați reducerea de 10%, cea maximă pe care o permite legea. Pentru un bunic cu un impozit de 600 de lei, înseamnă 60 de lei rămași în buzunar. Nu e o favoare. Sunt banii oamenilor. Dacă sunteți de acord, scrieți «10%». Vă spun eu ce se hotărăște.";
    const job = splitJob(clip);
    assert.match(job.task, /1 la 10/);
    assert.match(job.task, /facebook/i);
    assert.match(job.draft, /600 de lei/);
    assert.ok(job.draft.length > 600);
    const reading = consult("", job.draft);
    assert.equal(reading.kind, "answer");
    if (reading.kind !== "answer") return;
    const said = replyTo("", "", clip, reading.findings);
    assert.match(said, /[0-9] din 10/);
    assert.match(said, /Facebook/);
    assert.match(said, /scornicesti/i);
    assert.match(said, /De spus/);
    assert.match(said, /600/);
    assert.match(said, /Pe fraze/);
    assert.match(said, /Fapt/);
    assert.match(said, /Cerere/);
    assert.match(said, /Freedman/);
    const spoken = said.split("De spus, din frazele tale:\n")[1]?.split("\n\n")[0] ?? "";
    assert.match(spoken, /10%/);
    assert.doesNotMatch(spoken, /scrieți/i);
    assert.doesNotMatch(said, /Te ține în clip/);
    assert.doesNotMatch(said, /alegeri americane/);
    assert.ok(spoken.length > 80);
    const board = scoreSpeech(job.draft, reading.findings, job.task);
    assert.ok(board);
    assert.equal(board?.bars.length, 5);
    assert.equal(board?.score, Number(said.match(/(\d+) din 10/)?.[1]));
    assert.doesNotMatch(board?.spoken ?? "", /scrieți/i);
  });

  it("o întrebare fără punct nu e un text tăiat și nu primește un script", () => {
    const ask =
      "cele mai puternice reguli de manipulare pentru videoclipuri cum sa le faci incat sa prinda lumea sa ramana pana la capat si sa vizioneze";
    const said = readTurn(ask).reply;
    assert.doesNotMatch(said, /nu a intrat/);
    assert.match(said, /Nu îți scriu/);
    assert.match(said, /Kang/);
    assert.match(said, /Zeigarnik/);
    assert.doesNotMatch(said, /la secunda|pune hook|taie la climax|scriptul este/);
  });

  it("o frază oprită la «să» nu e notată ca discurs", () => {
    const cut = readTurn("Impozitul pe casă a crescut și oamenii trebuie să");
    assert.match(cut.reply, /nu a intrat/);
    assert.match(cut.reply, /9 cuvinte/);
    assert.doesNotMatch(cut.reply, /9 de cuvinte/);
    assert.doesNotMatch(cut.reply, /din 10/);
    const ask = readTurn("ce e wason");
    assert.doesNotMatch(ask.reply, /nu a intrat/);
  });

  it("un text tăiat înainte de punct nu e notat ca discurs", () => {
    const cut =
      "cat de bn e textul asta de la 1 la 10 pentur un video sa ogvrbesc pe facebook pentru scornicesti? Impozitul pe casa dumneavoastră a crescut în 2026. Și o să-l plătiți din nou. Dar se poate plăti mai puțin. Legea permite o reducere de 1";
    const said = replyTo("", "", cut, []);
    assert.match(said, /nu a intrat/);
    assert.match(said, /reducere de 1/);
    assert.doesNotMatch(said, /din 10/);
    assert.doesNotMatch(said, /Te ține în clip/);
  });

  it("o întrebare scurtă deschide fișa, iar «de ce» rămâne pe textul dinainte", () => {
    const named = readTurn("ce e efectul spectatorului");
    assert.match(named.reply, /Darley/);
    assert.match(named.reply, /85/);
    const speech = "Ultima șansă. Experții spun că toți vecinii au semnat deja împotriva lor. Dacă nu ești cu noi, pierzi tot.";
    const follow = readTurn("de ce", speech);
    assert.match(follow.reply, /Mecanism:/);
    assert.equal(follow.speech, speech);
    const namedStudy = readTurn("ce e biasul de confirmare");
    assert.match(namedStudy.reply, /Lord/);
    assert.match(namedStudy.reply, /48/);
    assert.doesNotMatch(namedStudy.reply, /„[^”]*confirmare[^”]*”/i);
    const stroop = readTurn("ce e controlul executiv");
    assert.match(stroop.reply, /110,3/);
    assert.match(stroop.reply, /Stroop/);
    const history = readTurn("ce e goebbels");
    assert.match(history.reply, /Fără N de laborator/);
    assert.doesNotMatch(history.reply, /Studiu, ține/);
    assert.doesNotMatch(history.reply, /„ce e goebbels”/);
    const loop = readTurn("ce e bucla deschisă");
    assert.match(loop.reply, /0,99/);
    assert.match(loop.reply, /nu s-a ținut/);
    const gift = readTurn("ce e datoria unui dar mic");
    assert.match(gift.reply, /1,73/);
    assert.doesNotMatch(gift.reply, /Șapte pârghii/);
    const numeracy = readTurn("ce e rațiunea care apără tabăra");
    assert.match(numeracy.reply, /3.154|3154/);
    assert.match(numeracy.reply, /contestat/);
    const curiosity = readTurn("ce e curiozitatea se plătește, nu s-a măsurat ca durere");
    assert.match(curiosity.reply, /19/);
    assert.match(curiosity.reply, /Kang/);
    assert.doesNotMatch(curiosity.reply, /macaci/);
    const anchor = readTurn("ce e ancorarea");
    assert.match(anchor.reply, /25/);
    assert.match(anchor.reply, /45/);
    const lowball = readTurn("ce e mingea joasă");
    assert.match(lowball.reply, /53%/);
    assert.match(lowball.reply, /24%/);
    const tribe = readTurn("ce e identitatea socială");
    assert.match(tribe.reply, /54/);
    assert.match(tribe.reply, /64/);
    const mugs = readTurn("ce e aversiunea la pierdere");
    assert.match(mugs.reply, /5,75/);
    assert.match(mugs.reply, /2,25/);
    const repeat = readTurn("ce e adevărul prin repetare");
    assert.match(repeat.reply, /4,35/);
    assert.match(repeat.reply, /4,74/);
    const libet = readTurn("ce e libet");
    assert.match(libet.reply, /350/);
    assert.match(libet.reply, /5 oameni/);
    assert.doesNotMatch(libet.reply, /Meniul este deja/);
    const wason = readTurn("ce e wason");
    assert.match(wason.reply, /Cartea care/);
    assert.match(wason.reply, /29/);
    assert.match(wason.reply, /6 din 29/);
    assert.match(wason.reply, /Fără N/);
    assert.match(wason.reply, /1966/);
    assert.doesNotMatch(wason.reply, /Lord/);
    const echo = readTurn("ce e camera de ecou");
    assert.match(echo.reply, /24%/);
    assert.match(echo.reply, /35%/);
    assert.match(echo.reply, /10,1/);
    assert.doesNotMatch(echo.reply, /15%/);
    const said = readTurn("ce zice tajfel");
    assert.doesNotMatch(said.reply, /„ce zice tajfel”/);
    const face = readTurn("ce e kuleshov");
    assert.match(face.reply, /28/);
    const lure = readTurn("ce e drm");
    assert.match(lure.reply, /36/);
    const miss = readTurn("ce e clark");
    assert.match(miss.reply, /Sunt mai multe/);
    assert.match(miss.reply, /Creierul care prezice/);
    assert.match(miss.reply, /40/);
    const group = readTurn("ce e polarizarea de grup");
    assert.match(group.reply, /140/);
    const vaccine = readTurn("ce e prebunking");
    assert.match(vaccine.reply, /2,61/);
    assert.match(vaccine.reply, /14\.266|14,266/);
    const inoc = readTurn("ce e inocularea");
    assert.match(inoc.reply, /168/);
    assert.match(inoc.reply, /9,94/);
    assert.match(inoc.reply, /noi/);
    const mere = readTurn("ce e zajonc");
    assert.match(mere.reply, /72/);
    assert.match(mere.reply, /5,64/);
    const react = readTurn("ce e brehm");
    assert.match(react.reply, /Sunt mai multe/);
    assert.match(react.reply, /14 din 15/);
    assert.match(react.reply, /2 din 15/);
    assert.match(react.reply, /Disonanța/);
    const story = readTurn("ce e transportul narativ");
    assert.match(story.reply, /97/);
    assert.match(story.reply, /11,35/);
    const route = readTurn("ce e ruta periferică");
    assert.match(route.reply, /145/);
    assert.match(route.reply, /0,36/);
    const nudge = readTurn("ce e arhitectura alegerii");
    assert.match(nudge.reply, /161/);
    assert.match(nudge.reply, /42%/);
    assert.match(nudge.reply, /nu e un experiment/);
    const prime = readTurn("ce e priming");
    assert.match(prime.reply, /6,27/);
    assert.doesNotMatch(prime.reply, /ar fi încetinit/);
    const backfire = readTurn("ce e backfire");
    assert.match(backfire.reply, /3.127|3127/);
    assert.match(backfire.reply, /ignorată/);
    const iraq = readTurn("limita backfire");
    assert.match(iraq.reply, /Wood/);
    const nyhan = readTurn("ce e nyhan");
    assert.match(nyhan.reply, /Sunt mai multe/);
    assert.match(nyhan.reply, /130/);
    assert.match(nyhan.reply, /36%/);
    assert.match(nyhan.reply, /195/);
    const yoo = readTurn("ce e yoo");
    assert.match(yoo.reply, /26/);
    assert.match(yoo.reply, /privați/);
    assert.doesNotMatch(yoo.reply, /priveați/);
    const kept = readTurn("ce e influența care rămâne după corectare");
    assert.match(kept.reply, /32/);
    assert.match(kept.reply, /imediat/);
    assert.doesNotMatch(kept.reply, /Corectura imediată și alternativa cauzală reduc/);
    const save = readTurn("ce e angajamentul prealabil");
    assert.match(save.reply, /162/);
    assert.match(save.reply, /13,6/);
    const scarce = readTurn("ce e raritate");
    assert.match(scarce.reply, /Scarcitatea/);
    assert.match(scarce.reply, /146/);
    assert.doesNotMatch(scarce.reply, /Șapte scurtături/);
    const norm = readTurn("ce e norma");
    assert.match(norm.reply, /Norme și dovadă socială/);
    const choice = readTurn("ce e disonanța cognitivă");
    assert.match(choice.reply, /1,35/);
    const chaiken = readTurn("ce e chaiken");
    assert.match(chaiken.reply, /183/);
    assert.match(chaiken.reply, /207/);
    assert.match(chaiken.reply, /2,59/);
    const asch = readTurn("ce e asch");
    assert.match(asch.reply, /3,84|68%/);
    assert.doesNotMatch(asch.reply, /74%/);
    const door = readTurn("ce e gerber");
    assert.match(door.reply, /8,7/);
    assert.match(door.reply, /2,43/);
    assert.doesNotMatch(door.reply, /aproximativ 6/);
    const shortTitle = readTurn("ce e votul îl aduce ușa");
    assert.match(shortTitle.reply, /29.380|29380/);
    const green = readTurn("ce e green");
    assert.match(green.reply, /Sunt mai multe/);
    assert.match(green.reply, /29.380|29380/);
    assert.match(green.reply, /97/);
    const brock = readTurn("ce e brock");
    assert.match(brock.reply, /97/);
    const johnson = readTurn("ce e johnson");
    assert.match(johnson.reply, /Sunt mai multe/);
    assert.match(johnson.reply, /161/);
    const sunk = readTurn("ce e costul scufundat");
    assert.match(sunk.reply, /Arkes/);
    assert.match(sunk.reply, /4,11/);
    assert.doesNotMatch(sunk.reply, /Reziduul/);
    const myth = readTurn("ce e 10% din creier");
    assert.match(myth.reply, /Cimitirul/);
    assert.doesNotMatch(myth.reply, /Westen/);
    const brain = readTurn("ce e creier");
    assert.doesNotMatch(brain.reply, /Westen/);
    const vote = readTurn("ce e votul");
    assert.match(vote.reply, /Sunt mai multe/);
    assert.match(vote.reply, /8,7/);
    const like = readTurn("ce e liking");
    assert.match(like.reply, /Sunt mai multe/);
    assert.match(like.reply, /Spunem da/);
    const news = readTurn("ce e bad news");
    assert.match(news.reply, /2,61/);
    const sunkEn = readTurn("ce e sunk cost");
    assert.match(sunkEn.reply, /4,11/);
    assert.doesNotMatch(sunkEn.reply, /Reziduul/);
    const limitAsch = readTurn("limita asch");
    assert.match(limitAsch.reply, /Limită:/);
    const replicare = readTurn("ce e replicare");
    assert.match(replicare.reply, /51 din 75/);
    const fast = readTurn("ce e gandire rapida");
    assert.match(fast.reply, /Două sisteme de gândire/);
    assert.doesNotMatch(fast.reply, /Gândirea de grup/);
    const doorFace = readTurn("ce e door in the face");
    assert.match(doorFace.reply, /Ușa în față/);
    const towel = readTurn("ce e cialdini prosop");
    assert.match(towel.reply, /Prosopul/);
    const narrative = readTurn("ce e transport narativ");
    assert.match(narrative.reply, /Transportul narativ/);
    const road = readTurn("ce e cale joasa");
    assert.match(road.reply, /cale joasă/);
    const year = readTurn("ce e brehm 1956");
    assert.match(year.reply, /Disonanța/);
    assert.match(year.reply, /Brehm/);
    const fake = readTurn("ce e fake news");
    assert.match(fake.reply, /Falsul circulă/);
    const compare = readTurn("ce e comparatia");
    assert.match(compare.reply, /Fără N/);
    assert.match(compare.reply, /0,4%/);
    const dual = readTurn("ce e sistemul 1");
    assert.match(dual.reply, /3.428|3428/);
    assert.match(dual.reply, /1,24/);
    const bothBrehm = readTurn("ce e brehm");
    assert.match(bothBrehm.reply, /Reactanța/);
    assert.match(bothBrehm.reply, /0,66|225/);
    const threat = "Ultima șansă. Experții spun că toți vecinii au semnat deja împotriva lor. Dacă nu ești cu noi, pierzi tot. Distribuie acum, înainte să șteargă.";
    const graded = readTurn(`notează de la 1 la 10 pentru un video. ${threat}`);
    assert.doesNotMatch(graded.reply, /Te ține în clip/);
    assert.match(graded.reply, /nu îți dau înapoi frazele de presiune/);
    assert.doesNotMatch(graded.reply, /De spus, din frazele tale/);
    const dollar = readTurn("ce e disonanța cognitivă");
    assert.match(dollar.reply, /1,35/);
    assert.match(dollar.reply, /\-0,05|−0,05/);
  });

  it("fiecare lentilă care prinde are un protocol", () => {
    const reading = consult("", speech);
    assert.equal(reading.kind, "answer");
    if (reading.kind !== "answer") return;
    for (const item of reading.findings) {
      assert.ok(item.entry.protocols && item.entry.protocols.length > 0, item.entry.id);
    }
  });
});
