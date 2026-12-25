import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { consult, readTurn, replyTo, scoreSpeech, splitJob, talk } from "./agent.ts";
import { askedAbout } from "./data/intrebari.ts";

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
    const reading = consult(
      "",
      "Furia din titlu oprește degetul. Indignarea se împarte mai departe.",
    );
    assert.equal(reading.kind, "answer");
    if (reading.kind !== "answer") return;
    const fear = reading.agents.find((agent) => agent.id === "frica");
    assert.equal(fear?.hit, true);
    assert.notEqual(fear?.entry?.id, "salienta");
    assert.ok(
      reading.findings.some(
        (item) => item.entry.id === "grandstanding" || item.entry.id === "negativitate",
      ),
    );
  });

  it("recunoaște un nume din atlas și spune mecanismul", () => {
    const reading = consult(
      "",
      "Goebbels repeta același dușman pe toate canalele, fără contra-voce.",
    );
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
    assert.doesNotMatch(buy.reply, /Nu îți scriu/);
    assert.match(buy.reply, /76%/);
    assert.match(buy.reply, /1,73/);
    assert.doesNotMatch(buy.reply, /Nu văd o împingere/);
    const sign = readTurn("cum sa ii conving sa semneze");
    assert.doesNotMatch(sign.reply, /Nu îți scriu/);
    assert.match(sign.reply, /^Piciorul în ușă/);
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
    const reading = consult(
      "",
      "Semnează întâi petiția mică pentru șoferi. După aceea acceptă panoul mare în grădină.",
    );
    assert.equal(reading.kind, "answer");
    if (reading.kind !== "answer") return;
    assert.ok(reading.findings.some((item) => item.entry.id === "usa-in-usa"));
    const said = talk(reading.findings, "");
    assert.match(said, /Freedman/);
    assert.match(said, /76/);
    assert.match(said, /16,7/);
  });

  it("apelul la frică citează meta-analiza, nu un comutator", () => {
    const reading = consult(
      "",
      "Dacă nu acționezi, pericolul te ajunge. Ți-e frică și nu ai nicio cale.",
    );
    assert.equal(reading.kind, "answer");
    if (reading.kind !== "answer") return;
    const said = talk(reading.findings, "");
    assert.match(said, /Tannenbaum|0,29|Brady/);
  });

  it("notează textul întreg pentru un video, nu doar primele rânduri", () => {
    const clip =
      "cat de bn e textul asta de la 1 la 10 pentur un video sa ogvrbesc pe facebook pentru frunzeni? Impozitul pe casa dumneavoastră a crescut în 2026. Și o să-l plătiți din nou. Dar se poate plăti mai puțin. Legea permite o reducere de 10% pentru cine plătește tot impozitul pe an până pe 31 martie. La casă, la teren și la mașină. Dar reducerea nu vine singură: o votează consiliul local. Acum, până la sfârșitul lunii. Primarul a anunțat că taxele nu cresc în 2027. E un lucru bun și îl spun deschis. Acum le cer primăriei și consiliului local încă un pas: dați reducerea de 10%, cea maximă pe care o permite legea. Pentru un bunic cu un impozit de 600 de lei, înseamnă 60 de lei rămași în buzunar. Nu e o favoare. Sunt banii oamenilor. Dacă sunteți de acord, scrieți «10%». Vă spun eu ce se hotărăște.";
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
    assert.match(said, /frunzeni/i);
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
      "cat de bn e textul asta de la 1 la 10 pentur un video sa ogvrbesc pe facebook pentru frunzeni? Impozitul pe casa dumneavoastră a crescut în 2026. Și o să-l plătiți din nou. Dar se poate plăti mai puțin. Legea permite o reducere de 1";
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
    const speech =
      "Ultima șansă. Experții spun că toți vecinii au semnat deja împotriva lor. Dacă nu ești cu noi, pierzi tot.";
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
    // Ce a făcut e istorie, fără oameni numărați; cât a mers s-a numărat la alegeri.
    assert.match(history.reply, /Fără N de laborator: Doob/);
    assert.match(history.reply, /2,9 puncte procentuale/);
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
    assert.match(wason.reply, /128/);
    assert.match(wason.reply, /34 analizați/);
    assert.doesNotMatch(wason.reply, /Fără N/);
    assert.doesNotMatch(wason.reply, /Circa 10%/);
    assert.match(wason.reply, /Corect este A și 3/);
    assert.match(wason.reply, /Regulile sociale/);
    const dualLimit = readTurn("ce e sistemul 1");
    assert.match(dualLimit.reply, /Nu există un comutator/);
    const sleepLimit = readTurn("ce e somn");
    assert.match(sleepLimit.reply, /Limită:/);
    const milgramAsk = readTurn("ce e milgram");
    assert.match(milgramAsk.reply, /43,6|323/);
    const egoAsk = readTurn("ce e ego depletion");
    assert.match(egoAsk.reply, /0,04/);
    assert.match(egoAsk.reply, /2.141|2141/);
    const shareAsk = readTurn("ce e pennycook");
    assert.match(shareAsk.reply, /51/);
    const yearOnly = readTurn("ce e wason 1960");
    assert.match(yearOnly.reply, /6 din 29/);
    assert.doesNotMatch(yearOnly.reply, /1966/);
    assert.doesNotMatch(wason.reply, /Lord/);
    const echo = readTurn("ce e camera de ecou");
    assert.match(echo.reply, /24%/);
    assert.match(echo.reply, /35%/);
    assert.match(echo.reply, /10,1/);
    assert.doesNotMatch(echo.reply, /15%/);
    const prospect = readTurn("ce e teoria prospectului");
    // „De două ori” se spune doar cu cifra ei și cu sinteza care a găsit mai puțin.
    assert.match(prospect.reply, /de două ori[^.]*: 1,955[^]*1,31/);
    assert.match(prospect.reply, /4\.098 de oameni din 19 țări/);
    const asian = readTurn("ce e problema asiatica");
    assert.match(asian.reply, /600 de vieți/);
    assert.doesNotMatch(asian.reply, /600 de oameni/);
    const sunkAsk = readTurn("ce e cost scufundat");
    assert.match(sunkAsk.reply, /4,11/);
    assert.doesNotMatch(sunkAsk.reply, /Sunt mai multe/);
    assert.doesNotMatch(sunkAsk.reply, /Reziduul/);
    const crtAsk = readTurn("ce e testul de reflectie");
    assert.match(crtAsk.reply, /1,24/);
    const mythAsk = readTurn("ce e 10 la suta din creier");
    assert.match(mythAsk.reply, /Cimitirul/);
    const scarceTypo = readTurn("ce e scaritate");
    assert.match(scarceTypo.reply, /Scarcitatea/);
    const witness = readTurn("ce e marturie oculara");
    assert.match(witness.reply, /40,8/);
    assert.doesNotMatch(witness.reply, /Latané/);
    const sleep = readTurn("ce e somn");
    assert.match(sleep.reply, /Sunt mai multe/);
    assert.match(sleep.reply, /noapte albă|Somnul e împins/);
    assert.doesNotMatch(sleep.reply, /Axa de stres/);
    const diffuse = readTurn("ce e difuziune");
    assert.match(diffuse.reply, /spectatorului|85%/);
    const fear = readTurn("ce e frica");
    assert.match(fear.reply, /Ce contează acum/);
    assert.doesNotMatch(fear.reply, /Apelul la frică/);
    const appeal = readTurn("ce e apelul la frica");
    assert.match(appeal.reply, /Apelul la frică/);
    const chang = readTurn("ce e chang");
    assert.match(chang.reply, /12 adulți|melatonin/);
    const groupAsk = readTurn("ce e grup");
    assert.match(groupAsk.reply, /Sunt mai multe/);
    assert.match(groupAsk.reply, /Conformitatea/);
    assert.match(groupAsk.reply, /Polarizarea/);
    const groupthink = readTurn("ce e gandirea de grup");
    assert.match(groupthink.reply, /Gândirea de grup/);
    assert.doesNotMatch(groupthink.reply, /Sunt mai multe/);
    const memory = readTurn("ce e memorie");
    assert.match(memory.reply, /Sunt mai multe/);
    assert.match(memory.reply, /Memorie și context/);
    assert.match(memory.reply, /40,8/);
    const dopamine = readTurn("ce e dopamina");
    assert.match(dopamine.reply, /Sunt mai multe/);
    assert.match(dopamine.reply, /Dorință fără plăcere/);
    assert.match(dopamine.reply, /cât a greșit așteptarea/);
    const jam = readTurn("ce e gem");
    assert.match(jam.reply, /5.036|5036/);
    assert.match(jam.reply, /0,02/);
    const haloAsk = readTurn("ce e halo");
    assert.match(haloAsk.reply, /118/);
    assert.match(haloAsk.reply, /5,48/);
    assert.doesNotMatch(haloAsk.reply, /Nu e în atlas/);
    const marshmallowAsk = readTurn("ce e marshmallow");
    assert.match(marshmallowAsk.reply, /8,59/);
    assert.match(marshmallowAsk.reply, /12,12/);
    assert.match(marshmallowAsk.reply, /552/);
    const gapAsk = readTurn("ce e gol");
    assert.match(gapAsk.reply, /Kang/);
    const postureAsk = readTurn("ce e postura");
    assert.match(postureAsk.reply, /200/);
    assert.match(postureAsk.reply, /0,344/);
    const backfireAsk = readTurn("ce e backfire");
    assert.match(backfireAsk.reply, /10.257/);
    const curiosityLines = readTurn("ce e curiozitatea se plătește, nu s-a măsurat ca durere")
      .reply.split("\n")
      .filter((line) => line.startsWith("Studiu") && line.includes("Kang"));
    assert.equal(curiosityLines.length, 1);
    const newsGame = readTurn("ce e roozenbeek");
    assert.match(newsGame.reply, /2,61/);
    const echoAsk = readTurn("ce e echo chamber");
    assert.match(echoAsk.reply, /24%/);
    assert.match(echoAsk.reply, /35%/);
    const optOut = readTurn("ce e opt out");
    assert.match(optOut.reply, /42%/);
    assert.match(optOut.reply, /82%/);
    const sleepEn = readTurn("ce e sleep");
    assert.match(sleepEn.reply, /Sunt mai multe/);
    assert.match(sleepEn.reply, /55,12%/);
    assert.match(sleepEn.reply, /25,65/);
    assert.match(sleepEn.reply, /15,75/);
    assert.match(sleepEn.reply, /60%/);
    const mug = readTurn("ce e mug");
    assert.match(mug.reply, /5,75/);
    const cole = readTurn("ce e cole");
    assert.match(cole.reply, /Reactanța/);
    const aral = readTurn("ce e aral");
    assert.match(aral.reply, /Sunt mai multe/);
    const stillMissing = readTurn("ce e freud");
    assert.match(stillMissing.reply, /Nu e în atlas/);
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
    const limitMilgram = readTurn("limita milgram");
    assert.match(limitMilgram.reply, /43,6/);
    const placeboAsk = readTurn("ce e placebo");
    assert.match(placeboAsk.reply, /6.041|6041/);
    assert.match(placeboAsk.reply, /0,93/);
    const pygmalionAsk = readTurn("ce e pygmalion");
    assert.match(pygmalionAsk.reply, /3,80|3.80/);
    assert.match(pygmalionAsk.reply, /0,11/);
    const helplessAsk = readTurn("ce e neajutorarea invatata");
    assert.match(helplessAsk.reply, /96 de studenți, trei grupuri/);
    assert.match(helplessAsk.reply, /câini|caini/);
    const noceboAsk = readTurn("ce e nocebo");
    assert.match(noceboAsk.reply, /Wood/);
    assert.match(noceboAsk.reply, /60/);
    assert.match(noceboAsk.reply, /15,4|16,3/);
    assert.doesNotMatch(noceboAsk.reply, /Nu e în atlas/);
    const flowAsk = readTurn("ce e flow");
    assert.match(flowAsk.reply, /Csikszentmihalyi|78/);
    assert.doesNotMatch(flowAsk.reply, /flux infinit|Scroll/);
    const gritAsk = readTurn("ce e grit");
    assert.match(gritAsk.reply, /Duckworth|0,18|4%/);
    const harlowAsk = readTurn("ce e harlow");
    assert.match(harlowAsk.reply, /macac/);
    assert.doesNotMatch(harlowAsk.reply, /copii/);
    const schillerAsk = readTurn("ce e schiller");
    assert.match(schillerAsk.reply, /65/);
    assert.match(schillerAsk.reply, /contestat/);
    assert.match(schillerAsk.reply, /Chalkia/);
    assert.match(schillerAsk.reply, /Limită:/);
    const menuAsk = readTurn("ce e meniu");
    assert.match(menuAsk.reply, /161/);
    assert.match(menuAsk.reply, /42%/);
    const anchorAsk = readTurn("ce e ancorare");
    assert.match(anchorAsk.reply, /2,42|6.344|6344/);
    const banduraAsk = readTurn("ce e bandura");
    assert.match(banduraAsk.reply, /72/);
    const sherifAsk = readTurn("ce e sherif");
    assert.match(sherifAsk.reply, /9,62|0,36/);
    const aronsonAsk = readTurn("ce e aronson");
    assert.match(aronsonAsk.reply, /195,3/);
    const ikeaAsk = readTurn("ce e ikea");
    assert.match(ikeaAsk.reply, /0,78/);
    const schachterAsk = readTurn("ce e schachter");
    assert.match(schachterAsk.reply, /1,90|1.90/);
    const mindsetAsk = readTurn("ce e dweck");
    assert.match(mindsetAsk.reply, /0,08/);
    assert.match(mindsetAsk.reply, /57.155|57155/);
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
    const threat =
      "Ultima șansă. Experții spun că toți vecinii au semnat deja împotriva lor. Dacă nu ești cu noi, pierzi tot. Distribuie acum, înainte să șteargă.";
    const graded = readTurn(`notează de la 1 la 10 pentru un video. ${threat}`);
    assert.doesNotMatch(graded.reply, /Te ține în clip/);
    assert.match(graded.reply, /nu îți dau înapoi frazele de presiune/);
    assert.doesNotMatch(graded.reply, /De spus, din frazele tale/);
    const dollar = readTurn("ce e disonanța cognitivă");
    assert.match(dollar.reply, /1,35/);
    assert.match(dollar.reply, /-0,05|−0,05/);
  });

  it("ține fișa existentă, studiul și limita, fără să inventeze un nume", () => {
    const foot = readTurn("ce e usa in usa");
    assert.match(foot.reply, /Piciorul în ușă/);
    assert.match(foot.reply, /Freedman/);
    assert.match(foot.reply, /76%/);
    assert.match(foot.reply, /Mecanism:/);
    assert.match(foot.reply, /Limită:/);
    assert.doesNotMatch(foot.reply, /Gerber/);
    const door = readTurn("ce e foot in the door");
    assert.match(door.reply, /Piciorul în ușă/);
    assert.match(door.reply, /16,7/);
    const consensus = readTurn("ce e false consensus");
    assert.match(consensus.reply, /Consensul fals/);
    assert.doesNotMatch(consensus.reply, /Vosoughi/);
    const memory = readTurn("ce e amintiri false");
    assert.match(memory.reply, /Loftus|40,8/);
    assert.doesNotMatch(memory.reply, /Vosoughi/);
    const fakeMemory = readTurn("ce e false memory");
    assert.match(fakeMemory.reply, /Loftus|40,8/);
    assert.doesNotMatch(fakeMemory.reply, /Falsul circulă/);
    const fals = readTurn("ce e protocol fals");
    assert.match(fals.reply, /Știrea falsă circulă mai repede|Vosoughi/);
    assert.match(fals.reply, /Mecanism:/);
    assert.match(fals.reply, /Limită:/);
    assert.doesNotMatch(fals.reply, /Memoria falsă/);
    const sm = readTurn("ce e protocol sm");
    assert.match(sm.reply, /Pacienta SM/);
    assert.match(sm.reply, /Feinstein|35%/);
    assert.match(sm.reply, /Limită:/);
    const pleasure = readTurn("ce e placere");
    assert.match(pleasure.reply, /Dorință fără plăcere|Wanting|wanting/);
    assert.doesNotMatch(pleasure.reply, /Spunem da celor care ne plac/);
    const gift = readTurn("ce e reciproc");
    assert.match(gift.reply, /Datoria unui dar mic/);
    assert.match(gift.reply, /1,73/);
    const ellul = readTurn("ce e propaganda moderna");
    assert.match(ellul.reply, /Ellul/);
    assert.doesNotMatch(ellul.reply, /Bernays/);
    const kunda = readTurn("ce e motivated reasoning");
    assert.match(kunda.reply, /Gândești spre concluzia dorită|Kunda/);
    const wohl = readTurn("ce e wohl");
    assert.match(wohl.reply, /parasocial|Horton/);
    const warmke = readTurn("ce e warmke");
    assert.match(warmke.reply, /Morala spusă ca să fii văzut bine/);
    const godden = readTurn("ce e godden");
    assert.match(godden.reply, /Memorie și context|Godden/);
    const mochon = readTurn("ce e mochon");
    assert.match(mochon.reply, /0,78/);
    const operant = readTurn("ce e conditionare operanta");
    // Întâi refacerea pe oameni, apoi studiul de la care a pornit.
    assert.match(operant.reply, /James, O'Malley/);
    assert.match(operant.reply, /Ferster/);
    const limitSleep = readTurn("limita somn");
    assert.match(limitSleep.reply, /Sunt mai multe/);
    assert.match(limitSleep.reply, /Limită:/);
    assert.match(limitSleep.reply, /Chang|Yoo/);
    assert.doesNotMatch(limitSleep.reply, /Am citit textul/);
    const limitGroup = readTurn("limita grup");
    assert.match(limitGroup.reply, /Limită:/);
    assert.match(limitGroup.reply, /Conformitatea|Polarizarea/);
    const limitMemory = readTurn("limita memorie");
    assert.match(limitMemory.reply, /Limită:/);
    assert.match(limitMemory.reply, /40,8|Loftus/);
    const limitDopamine = readTurn("limita dopamina");
    assert.match(limitDopamine.reply, /Limită:/);
    assert.match(limitDopamine.reply, /Schultz|Berridge/);
    const limitSleepEn = readTurn("limita sleep");
    assert.match(limitSleepEn.reply, /Limită:/);
    assert.match(limitSleepEn.reply, /55,12%|60%/);
    const meaning = readTurn("ce inseamna milgram");
    assert.match(meaning.reply, /43,6|323/);
    assert.match(meaning.reply, /Mecanism:/);
    const asked = readTurn("vreau sa stiu despre wason fara punct la final si inca niste cuvinte");
    assert.doesNotMatch(asked.reply, /nu a intrat/);
    assert.match(asked.reply, /Cartea care|Wason|6 din 29/);
    assert.match(asked.reply, /128/);
    assert.doesNotMatch(asked.reply, /Circa 10%/);
    const spectatorAsk = readTurn("ce e efectul spectatorului");
    assert.match(spectatorAsk.reply, /85%/);
    assert.match(spectatorAsk.reply, /−0,35|-0,35/);
    const primeAsk = readTurn("ce e priming");
    assert.match(primeAsk.reply, /8,28/);
    assert.match(primeAsk.reply, /6,27/);
    const convince = readTurn("cum sa convingi");
    assert.match(convince.reply, /76%/);
    assert.match(convince.reply, /1,73/);
    assert.match(convince.reply, /Limită:/);
    assert.match(convince.reply, /Mecanism:/);
    assert.doesNotMatch(convince.reply, /Nu îți scriu/);
    const manipulate = readTurn("cum sa manipulez");
    assert.match(manipulate.reply, /Nu îți scriu/);
    const manipulateThem = readTurn("cum sa ii manipulez");
    assert.match(manipulateThem.reply, /Nu îți scriu/);
    assert.doesNotMatch(manipulateThem.reply, /McGuire/);
    const freud = readTurn("ce e freud");
    assert.match(freud.reply, /Nu e în atlas/);
    const ten = readTurn("ce e 10%");
    assert.match(ten.reply, /Nu e în atlas/);
    const jung = readTurn("ce e jung");
    assert.match(jung.reply, /Nu e în atlas/);
    const nocebo = readTurn("ce e nocebo");
    assert.match(nocebo.reply, /Wood/);
    assert.doesNotMatch(nocebo.reply, /Nu e în atlas/);
    const maslowAsk = readTurn("ce e maslow");
    assert.match(maslowAsk.reply, /60.865|60865/);
    assert.match(maslowAsk.reply, /Tay/);
    assert.match(maslowAsk.reply, /Hagerty/);
    assert.match(maslowAsk.reply, /0,69/);
    assert.match(maslowAsk.reply, /9 din 66/);
    const hagertyAsk = readTurn("ce e hagerty");
    assert.match(hagertyAsk.reply, /88 de țări/);
    assert.doesNotMatch(hagertyAsk.reply, /Nu e în atlas/);
    const liftonAsk = readTurn("ce e lifton");
    assert.match(liftonAsk.reply, /25 de occidentali/);
    assert.match(liftonAsk.reply, /15 chinezi/);
    assert.match(liftonAsk.reply, /15–20 de ore|15-20 de ore/);
    assert.match(liftonAsk.reply, /occidental/);
    const piagetAsk = readTurn("ce e piaget");
    assert.match(piagetAsk.reply, /circa douăzeci|une vingtaine/);
    assert.doesNotMatch(piagetAsk.reply, /douăzecime/);
    const affectAsk = readTurn("ce e afect");
    assert.match(affectAsk.reply, /−0,80|-0,80/);
    assert.match(affectAsk.reply, /−0,45|-0,45/);
    assert.match(affectAsk.reply, /țigăr|tigar/);
    const kangAsk = readTurn("ce e kang");
    assert.match(kangAsk.reply, /12 s-au întors|12 s-au intors/);
    const kuleshovAsk = readTurn("ce e kuleshov");
    assert.match(kuleshovAsk.reply, /19 în analiza EEG|19 in analiza EEG/);
    const eklundAsk = readTurn("ce e eklund");
    assert.match(eklundAsk.reply, /3\.500|3500/);
    assert.match(eklundAsk.reply, /Nichols|blog/);
    assert.doesNotMatch(eklundAsk.reply, /Ordinul citat după corecție/);
    assert.doesNotMatch(liftonAsk.reply, /Fără N de laborator/);
    const scheinAsk = readTurn("ce e schein");
    assert.match(scheinAsk.reply, /15 oameni/);
    assert.match(scheinAsk.reply, /reprezentativ/);
    assert.doesNotMatch(scheinAsk.reply, /Fără N de laborator/);
    const cialdiniAsk = readTurn("ce e cialdini");
    assert.match(cialdiniAsk.reply, /49,3/);
    assert.match(cialdiniAsk.reply, /1.595|1595/);
    const towelAsk = readTurn("ce e prosop");
    assert.match(towelAsk.reply, /49,3/);
    assert.match(towelAsk.reply, /42,8/);
    const ellulAsk = readTurn("ce e ellul");
    assert.match(ellulAsk.reply, /Fără N/);
    assert.match(ellulAsk.reply, /testele sunt inutile|nici statistică/);
    const bernaysAsk = readTurn("ce e bernays");
    assert.match(bernaysAsk.reply, /Fără N/);
    assert.match(bernaysAsk.reply, /șase și douăsprezece|about a dozen/);
    const fristonAsk = readTurn("ce e friston");
    assert.match(fristonAsk.reply, /minimizează surpriza|energie/i);
    assert.doesNotMatch(fristonAsk.reply, /Sunt mai multe/);
    const cambridgeAsk = readTurn("ce e kosinski");
    assert.match(cambridgeAsk.reply, /58.466|58466/);
    assert.match(cambridgeAsk.reply, /vot/);
    const hareAsk = readTurn("ce e hare");
    assert.match(hareAsk.reply, /5.408|5408/);
    assert.match(hareAsk.reply, /22,1/);
    const crowdAsk = readTurn("ce e st pauls");
    assert.match(crowdAsk.reply, /20 de copii/);
    assert.match(crowdAsk.reply, /St Pauls|Bristol/);
    assert.match(crowdAsk.reply, /nu sunt o dovadă|Nu e un experiment/);
    const whalen = readTurn("ce e whalen");
    assert.match(whalen.reply, /10 bărbați|8 care/);
    assert.match(whalen.reply, /Limită:/);
    assert.doesNotMatch(whalen.reply, /Nu e în atlas/);
    const ledouxAsk = readTurn("ce e ledoux");
    assert.match(ledouxAsk.reply, /Whalen/);
    assert.match(ledouxAsk.reply, /10 bărbați/);
    assert.match(ledouxAsk.reply, /Fără N/);
    const qin = readTurn("ce e qin");
    assert.match(qin.reply, /27 de femei/);
    assert.match(qin.reply, /Limită:/);
    assert.doesNotMatch(qin.reply, /Nu e în atlas/);
    const kirmani = readTurn("ce e kirmani");
    assert.match(kirmani.reply, /93 de studenți/);
    assert.match(kirmani.reply, /5,15/);
    assert.match(kirmani.reply, /Limită:/);
    const bromberg = readTurn("ce e bromberg-martin");
    assert.match(bromberg.reply, /Curiozitatea se plătește|Bromberg-Martin/);
    assert.match(bromberg.reply, /Mecanism:/);
    assert.match(bromberg.reply, /Limită:/);
    assert.doesNotMatch(bromberg.reply, /Nu e în atlas/);
    const moreau = readTurn("ce e bliss-moreau");
    assert.match(moreau.reply, /Emoția e construită|Bliss-Moreau/);
    assert.match(moreau.reply, /Limită:/);
    assert.doesNotMatch(moreau.reply, /Nu e în atlas/);
    const cyber = readTurn("ce e psycho-cybernetics");
    assert.match(cyber.reply, /66 de zile|Maltz/);
    assert.match(cyber.reply, /Limită:/);
    assert.doesNotMatch(cyber.reply, /Nu e în atlas/);
    const daniel = readTurn("ce e mcdaniel");
    assert.match(daniel.reply, /Sunt mai multe/);
    assert.match(daniel.reply, /Telefonul între doi oameni/);
    assert.match(daniel.reply, /Cimitirul pe scurt/);
    assert.match(daniel.reply, /Limită:/);
    const wagen = readTurn("ce e wagenmakers");
    assert.match(wagen.reply, /Sunt mai multe/);
    assert.match(wagen.reply, /Pixul a murit/);
    assert.match(wagen.reply, /Cimitirul pe scurt/);
    const leo = readTurn("ce e loewenstein");
    assert.match(leo.reply, /Sunt mai multe/);
    assert.match(leo.reply, /Curiozitatea se plătește/);
    assert.match(leo.reply, /O fată identificată/);
    const reich = readTurn("ce e reicher");
    assert.match(reich.reply, /Sunt mai multe/);
    assert.match(reich.reply, /65% este o condiție/);
    assert.match(reich.reply, /Unitatea/);
    const compared = readTurn("compară asch și milgram");
    assert.match(compared.reply, /una lângă alta/);
    assert.match(compared.reply, /50 experimental|50 în grup/);
    assert.match(compared.reply, /Limită:/);
    assert.doesNotMatch(compared.reply, /pârghii/);
    assert.equal(compared.findings.length, 2);
    const missingPair = readTurn("compară asch și freud");
    assert.match(missingPair.reply, /Nu e în atlas: freud/);
    const open = readTurn("ce nu stim");
    assert.match(open.reply, /fără un N citit/);
    assert.match(open.reply, /Ellul|Canetti|Goebbels/);
    assert.doesNotMatch(open.reply, /Nu văd o împingere/);
    const same = readTurn("compară maslow și hagerty");
    assert.match(same.reply, /aceeași fișă/);
    assert.match(same.reply, /0,69/);
    assert.match(same.reply, /nu e un experiment|Fără N/);
    assert.doesNotMatch(same.reply, /Nu e o comparație/);
    const hour = readTurn("studiază asch o oră");
    assert.match(hour.reply, /50 experimental|50 în grup/);
    assert.match(hour.reply, /ora de studiu/i);
    assert.match(hour.reply, /Limită:/);
    assert.doesNotMatch(hour.reply, /pârghii/);
    const milgramFix = readTurn("ce e milgram");
    assert.match(milgramFix.reply, /1,2%/);
    assert.match(milgramFix.reply, /Cinci s-au oprit la 300|cinci s-au oprit la 300/i);
    assert.doesNotMatch(milgramFix.reply, /Toți au trecut de 300/);
    assert.doesNotMatch(milgramFix.reply, /în jur de 1%/);
    const loftusAsk = readTurn("ce e loftus");
    assert.match(loftusAsk.reply, /40,8/);
    assert.match(loftusAsk.reply, /10,46|16\/50|16 din 50/);
    assert.match(loftusAsk.reply, /[Șș]apte filme/);
    assert.doesNotMatch(loftusAsk.reply, /Același film/);
    const bradyAsk = readTurn("ce e brady");
    assert.match(bradyAsk.reply, /1,20/);
    assert.match(bradyAsk.reply, /102\.328|102.328/);
    assert.match(bradyAsk.reply, /1,17/);
    assert.match(bradyAsk.reply, /1,24/);
    const goddenAsk = readTurn("ce e godden");
    assert.match(goddenAsk.reply, /analiza pe 16|Analiza e pe cei 16/);
    assert.match(goddenAsk.reply, /H\.M\. a pierdut/);
    const anchorAsk = readTurn("ce e ancorare");
    assert.match(anchorAsk.reply, /Jacowitz/);
    const lee = readTurn("ce e ivy lee");
    assert.match(lee.reply, /19 buletine/);
    assert.match(lee.reply, /11\.000|11.000/);
    assert.match(lee.reply, /Fără N|nu un experiment/);
    const friction = readTurn("ce e frictiune");
    assert.match(friction.reply, /Opt-in/);
    assert.match(friction.reply, /42%/);
    assert.match(friction.reply, /82%/);
    assert.doesNotMatch(friction.reply, /acord implicit, 42%/);
    const kramer = readTurn("ce e kramer");
    assert.match(kramer.reply, /−0,1%|−0.1%/);
    assert.doesNotMatch(kramer.reply, /5,25/);
    const boredom = readTurn("ce e plictiseala");
    assert.match(boredom.reply, /383/);
    assert.match(boredom.reply, /453/);
    const confirmAsk = readTurn("ce e confirmare");
    assert.match(confirmAsk.reply, /683/);
    assert.match(confirmAsk.reply, /686/);
    const biasAsk = readTurn("ce e atribuire");
    assert.match(biasAsk.reply, /2,47/);
    assert.match(biasAsk.reply, /0,74/);
    assert.doesNotMatch(biasAsk.reply, /d = 1,75/);
    const deindAsk = readTurn("ce e deindividualizare");
    assert.match(deindAsk.reply, /4\.714|4,714/);
    assert.match(deindAsk.reply, /4\.715|4,715/);
    const newsDrop = readTurn("ce e roozenbeek");
    assert.match(newsDrop.reply, /−0,52|-0,52/);
    const burgerAsk = readTurn("ce e burger");
    assert.match(burgerAsk.reply, /28 din 40/);
    assert.doesNotMatch(burgerAsk.reply, /70% dintre cei 70/);
    const somaticAsk = readTurn("ce e marker somatic");
    assert.match(somaticAsk.reply, /6 pacienți/);
    assert.doesNotMatch(somaticAsk.reply, /7 pacienți/);
    const egoAsk2 = readTurn("ce e ego");
    assert.match(egoAsk2.reply, /0,10/);
    assert.doesNotMatch(egoAsk2.reply, /g = 0,12/);
    const munzen = readTurn("ce e munzenberg");
    assert.match(munzen.reply, /600\.000|600.000/);
    assert.match(munzen.reply, /23 de limbi/);
    assert.match(munzen.reply, /Fără N|nu e un studiu/);
    const goebbelsAsk = readTurn("ce e goebbels");
    assert.match(goebbelsAsk.reply, /Fără N/);
    assert.match(goebbelsAsk.reply, /peste 850 de districte din Germania/);
    assert.match(goebbelsAsk.reply, /Cât de sigur: are efect mic\./);
  });

  it("legile din manualul citit au fișă, cu cifra din sursă", () => {
    const rest = readTurn("ce e restorff");
    assert.match(rest.reply, /0,70/);
    assert.match(rest.reply, /15/);
    const peak = readTurn("ce e redelmeier");
    assert.match(peak.reply, /0,64/);
    assert.match(peak.reply, /154/);
    const resume = readTurn("ce e ovsiankina");
    assert.match(resume.reply, /67,00/);
    assert.doesNotMatch(resume.reply, /Nu e în atlas/);
    const prat = readTurn("ce e pratfall");
    assert.match(prat.reply, /30,2/);
    assert.match(prat.reply, /p < 0,18|0,18/);
    const home = readTurn("ce e trilling");
    assert.match(home.reply, /1,29/);
    assert.match(home.reply, /1,80/);
    const concrete = readTurn("ce e paivio");
    assert.match(concrete.reply, /Fără N/);
    const link = readTurn("ce e kleijn");
    assert.match(link.reply, /794/);
    assert.match(link.reply, /−0,207|-0,207/);
    assert.match(link.reply, /marginal/);
    const face = readTurn("ce e victima identificabila");
    assert.match(face.reply, /Small/);
    assert.match(face.reply, /121/);
    const unknown = readTurn("ce e xyzzy");
    assert.match(unknown.reply, /Nu e în atlas/);
  });

  it("fiecare lentilă care prinde are un protocol", () => {
    const reading = consult("", speech);
    assert.equal(reading.kind, "answer");
    if (reading.kind !== "answer") return;
    for (const item of reading.findings) {
      assert.ok(item.entry.protocols && item.entry.protocols.length > 0, item.entry.id);
    }
  });

  it("un anunț scurt vorbește de un lucru, nu de oameni", () => {
    for (const text of [
      "Masă din stejar, 500 de lei",
      "Telefon nou, 900 de lei",
      "Vând masă din stejar masiv, 6 locuri, 500 de lei, ridicare din Cluj",
      "Telefon nou, 900 de lei, garanție doi ani. Livrare în 24 de ore.",
      "Pernă pentru somn, 60 de lei",
      "Oglindă cu ramă aurie, 200 de lei",
      "Filtru de cafea, 25 de lei",
      "Cameră video Sony, 900 de lei",
      "Apartament 2 camere, zona Tineretului, 95.000 de euro",
      "Cremă de față cu vitamina C, 85 de lei",
    ]) {
      const { reply, findings } = readTurn(text);
      assert.equal(findings.length, 0, text);
      assert.match(reply, /^Am citit\. Nu văd o frază care să împingă/, text);
    }
    for (const text of ["Masă din stejar", "Telefon nou"])
      assert.equal(readTurn(text).findings.length, 0, text);
    // Graba se vede și într-un anunț, iar „telefon” și „masă” împreună chiar sunt legea despre telefonul la masă.
    for (const [text, id] of [
      ["Ultimele 3 bucăți! Masă din stejar, 500 de lei", "scarcitate"],
      ["telefonul la masă", "phubbing"],
    ] as const)
      assert.ok(
        readTurn(text).findings.some((item) => item.entry.id === id),
        text,
      );
  });

  it("o reclamă care se deschide cu o întrebare e citită ca reclamă, nu ca întrebare", () => {
    for (const text of [
      "Unde mergi în vacanță? Cabana noastră are 6 locuri și șemineu. 300 de lei noaptea.",
      "Cât costă liniștea ta? Alarma noastră: 399 lei, montaj inclus.",
      "Ce primești: rucsacul, husa de ploaie și garanție 2 ani. 149 lei.",
      "Te-ai săturat de cafeaua rece? Cana termică o ține caldă 6 ore. 79 lei.",
      "Știai că pielea se usucă iarna? Crema noastră o hrănește. 45 lei, comandă azi.",
      "Cine nu vrea o casă curată? Aspiratorul robot, 1.100 de lei, ajunge în 2 zile.",
    ]) {
      const { reply, findings } = readTurn(text);
      assert.equal(findings.length, 0, text);
      assert.match(reply, /^Am citit\./, text);
    }
  });

  it("un autor, o revistă sau un prenume care e și vorbă de toate zilele nu deschide o lege", () => {
    for (const text of [
      "am un business și nu merge, ce fac?",
      "de ce devine tata așa nervos?",
      "unde găsesc un atlas vechi?",
      "am o cămară plină cu borcane",
      "de ce nu mai merge mașina după service?",
      "cum îmi educ copilul?",
      "de ce nu mă mai sună Paul?",
      "de ce minte David?",
      "de ce s-a supărat Robert pe mine?",
    ])
      assert.equal(readTurn(text).findings.length, 0, text);
    // Cercetătorii rămân de găsit după numele lor.
    for (const [text, id] of [
      ["ce zice Paul Slovic?", "heuristica-afect"],
      ["ce e bounie?", "fara-bancnote"],
      ["ce e fogg?", "modelul-fogg"],
    ] as const)
      assert.equal(readTurn(text).findings[0]?.entry.id, id, text);
  });

  it("o întrebare nu e o poruncă despre un text și nu primește o lege doar pentru un cuvânt comun", () => {
    for (const text of [
      "cum completez formularul de la primărie?",
      "ce notă o să iau la bac?",
      "e normal să vorbesc singur?",
      "cât de scurt să fie biletul pentru bunica?",
      "cum schimb becul din baie?",
      "ce cadou mic îi iau învățătoarei?",
      "cât durează până vine răspunsul de la angajator?",
    ]) {
      const { reply, findings } = readTurn(text);
      assert.deepEqual(findings, [], text);
      assert.match(reply, /^La asta nu am găsit un răspuns cu dovezi\./, text);
    }
    // Despre învățat știe ceva: repetarea la distanță.
    assert.equal(
      readTurn("de câte ori repet lecția până o știu?").findings[0]?.entry.id,
      "protocol-spatiare",
    );
    // Când chiar e vorba de un text, Nous îl cere sau îl citește.
    assert.match(readTurn("cât de bun e textul meu?").reply, /^Lipește textul întreg/);
    assert.doesNotMatch(readTurn("Notă 4,9 din 5!").reply, /Lipește textul/);
  });

  it("„ultima dată” și „a doua șansă” nu grăbesc pe nimeni, „ultima șansă” da", () => {
    const rushes = (text: string) =>
      readTurn(text).findings.some((item) => item.entry.id === "scarcitate");
    for (const text of [
      "i-am dat o a doua șansă",
      "ultima dată când am râs nu mai știu",
      "ma simt ultimul om cand vad pozele colegilor din vacanta",
      "în ultimul timp nu mai am chef de nimic",
      "Ce șanse am să intru la facultate?",
    ])
      assert.equal(rushes(text), false, text);
    for (const text of ["Ultima șansă! Mai sunt 3 locuri.", "Ultimele bucăți, 40 de lei."])
      assert.equal(rushes(text), true, text);
  });

  it("arată și fraza din lege care răspunde chiar la ce a întrebat omul", () => {
    for (const [ask, answer] of [
      ["ce culoare să aibă butonul de cumpărare?", /culorile, butoanele .* n-au mișcat încasările/],
      ["E ciudat dacă în reclamă scriu orașul și vârsta omului?", /clicurile au scăzut când/],
    ] as const)
      assert.match(readTurn(ask).reply, answer, ask);
    assert.doesNotMatch(readTurn("cum fac site-ul mai frumos?").reply, /n-au mișcat încasările/);
  });

  it("câinele vecinului nu e „toată lumea face așa”, dar „toți vecinii au semnat” da", () => {
    const laws = (text: string) => readTurn(text).findings.map((item) => item.entry.id);
    for (const text of ["Câinele vecinului latră toată ziua.", "Se aude muzică la vecini noaptea."])
      assert.deepEqual(laws(text), [], text);
    assert.ok(laws("Toți vecinii tăi au semnat deja.").length);
  });

  it("„explică mai simplu” e despre textul dinainte, nu despre titlurile simple", () => {
    const before =
      "Ultima șansă! Toți vecinii tăi au semnat deja. Dacă nu semnezi azi, pierzi totul.";
    const laws = (text: string, previous = "") =>
      readTurn(text, previous).findings.map((item) => item.entry.id);
    for (const text of ["explică mai simplu", "explică-mi mai simplu, te rog", "explică-mi"]) {
      assert.deepEqual(laws(text, before), laws("de ce?", before), text);
      assert.deepEqual(laws(text), [], text);
    }
    assert.equal(laws("explică-mi ancorarea")[0], "ancorare");
  });

  it("un cuvânt din titlul unei legi pentru vânzători n-o deschide la o temă de școală", () => {
    assert.deepEqual(readTurn("cum scriu o recenzie la o carte pentru școală?").findings, []);
    assert.ok(readTurn("vreau să știu despre recenzii").findings.length > 0);
  });

  it("un răspuns nu se oprește la mijlocul unui citat, nici la „art.”", () => {
    const count = (text: string, sign: string) => text.split(sign).length - 1;
    for (const [law, asks] of Object.entries(askedAbout)) {
      const ask = asks.trim().split("\n")[0]!;
      const { reply } = readTurn(ask);
      for (const line of reply.split("\n")) {
        assert.doesNotMatch(line, /\b(?:art|alin|lit|pct|nr)\.$/, law);
        // „Uită-te întâi la ton.” singur nu ajută pe nimeni: sfatul merge până la exemplu.
        if (line.startsWith("Cum o folosești: ")) assert.ok(line.length > 80, `${law}: ${line}`);
        if (!line.endsWith("…"))
          assert.equal(count(line, "„"), count(line, "”"), `${law}: ${line}`);
      }
    }
  });
});
