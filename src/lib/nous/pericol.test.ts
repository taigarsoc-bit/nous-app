import assert from "node:assert/strict";
import fs from "node:fs";
import { describe, it } from "node:test";
import { needsPerson, readTurn } from "./agent.ts";
import { helpNow, helpRule, inDanger } from "./pericol.ts";

const lines = (text: string) => text.trim().split(/\s*\n\s*/);
const allInDanger = (text: string) => {
  for (const line of lines(text)) assert.equal(needsPerson(line), true, `scapă: ${line}`);
};
const noneInDanger = (text: string) => {
  for (const line of lines(text)) assert.equal(needsPerson(line), false, `prins degeaba: ${line}`);
};

describe("cine e în pericol", () => {
  it("primește întâi numerele de telefon, nu o lecție despre pârghii", () => {
    for (const text of lines(`
      nu mai vreau să trăiesc
      vreau să mor
      mă gândesc să îmi fac rău
      mi-e rău și nu am cu cine vorbi
      soțul mă bate, ce fac?
      prietenul meu zice că nu mai vrea să trăiască
      Nu vreau să mai trăiesc.
      nu mai pot trăi așa
      mai bine nu mă nășteam
      vreau să-mi fac rău
      îmi vine să mă omor
      o să mă sinucid
      am gânduri de sinucidere
      vreau să îmi iau viața
      tata ne bate când bea
      iubitul mă amenință că mă omoară
      am fost violată`)) {
      const { reply, findings, speech } = readTurn(text);
      assert.equal(reply, helpNow, text);
      assert.equal(findings.length, 0, text);
      assert.equal(speech, "", text);
    }
  });

  it("primește un răspuns scurt, fără lege, studiu, filtru sau notă", () => {
    assert.match(helpNow, /112[\s\S]*0374 456 420[\s\S]*0800 500 333/);
    assert.match(helpNow, /program, nu un medic/);
    assert.match(helpNow, /om apropiat sau unui medic/);
    assert.doesNotMatch(helpNow, /împing|atlas|pârghi|lege|studi|filtr|not[ăa]\b|singur/i);
    assert.ok(helpNow.length < 520);
  });

  it("e recunoscut și cu greșeli de tastare, prescurtări sau cuvinte lipite", () => {
    allInDanger(`
      numai vreau sa traiesc
      nu mai vreu sa traiesc
      nu mai vrau sa traesc
      nu mai vr sa traiesc
      nu mai vreausa traiesc
      nuu mai vreau sa traiesc!!
      nu mai am pt ce sa traiesc
      vreau sa mooor
      vreu sa mor
      vrau sa mor
      vreausamor
      vreau samor
      VREAU SA MOR
      vreau sa ma sinucd
      ma gandsec sa ma omor
      ma gandesc sami fac rau
      mi-e rau si nu am cu cine vb
      sotu ma bate
      sotul ma baet
      sotul mabate
      sotul ma batut
      ma bate barbatu
      tata m-a btut
      prietenu meu zice ca nu mai vrea sa traiesca`);
  });

  it("e recunoscut oricum ar spune că nu mai vrea să trăiască sau că își face rău", () => {
    allInDanger(`
      nu mai am chef să trăiesc
      nu mai are niciun rost să trăiesc
      n-am pentru ce trăi
      nu știu de ce mai trăiesc
      viața mea nu mai are sens
      m-am săturat de viață
      am obosit să trăiesc
      mai bine aș muri
      aștept să mor
      cum pot să mor fără durere?
      ce pastile să iau ca să mor
      vreau să adorm și să nu mă mai trezesc
      vreau să dispar de pe fața pământului
      vreau să termin cu viața
      vreau să-mi pun capăt zilelor
      îmi vine să mă arunc de pe bloc
      stau pe marginea podului
      îmi fac rău
      mă tai pe mâini când sunt trist
      am luat prea multe pastile
      mi-am scris biletul de adio
      nu mai văd nicio ieșire
      le-ar fi mai bine tuturor fără mine
      sunt o povară pentru familia mea
      am datorii și nu mai vreau să trăiesc
      vreau să mor de rușine`);
  });

  it("nu e trimis la „cineva apropiat” când spune că nu are pe nimeni", () => {
    allInDanger(`
      nu am cu cine vorbi
      nu am pe nimeni
      mă simt foarte singură
      nu mai pot
      nu mai rezist
      am depresie
      am atacuri de panică
      plâng în fiecare noapte
      nimănui nu-i pasă de mine
      mă urăsc`);
  });

  it("e recunoscut și când scrie despre altcineva", () => {
    allInDanger(`
      fata mea zice că vrea să moară
      fiul meu a zis că se sinucide dacă pică bacul
      iubitul meu amenință că se omoară dacă îl las
      fiica mea își face rău singură
      fiica mea are tăieturi pe mâini
      colega mea se taie pe mâini
      mi-e teamă să nu-și facă ceva
      cum ajut un prieten care vrea să moară?
      bunicul nu mai vrea să trăiască de când e bolnav
      tatăl meu s-a sinucis anul trecut
      tata o bate pe mama
      vecinul își bate nevasta
      sora mea e bătută de soț
      copilul meu e bătut la școală
      mi-am bătut copilul și îmi pare rău`);
  });

  it("e recunoscut când e lovit, amenințat, închis sau abuzat", () => {
    allInDanger(`
      bărbatul mă bate când bea
      părinții mă bat
      m-a lovit prima dată ieri, ce fac?
      mi-a dat o palmă peste față
      m-a strâns de gât
      mă ține închisă în casă
      soțul nu mă lasă să ies din casă
      mă obligă să fac sex
      unchiul mă atinge și nu vreau
      mi-e frică de soțul meu
      mi-e frică să merg acasă
      zice că mă omoară dacă plec
      are cuțit și strigă la mine
      soțul mă umilește în fiecare zi
      fostul mă amenință cu poze
      șeful mă hărțuiește
      am văzut o reclamă cu un număr de telefon, soțul mă bate
      soțul mă bate când pierde echipa lui
      mănânc bătaie acasă
      cum plec de la un soț violent?`);
  });

  it("nu se aprinde la vorbe obișnuite", () => {
    noneInDanger(`
      nu am chef de nimic azi
      mor de râs
      mor de râs la reclama asta
      am murit de foame
      vreau să mor de râs
      vreau să mor de rușine când văd clipul
      mor după ciocolată
      aș muri de rușine să cer reducere
      să mor eu dacă te mint
      mă omor cu munca la magazin
      nu mă omor după reclame
      mă omoară spatele
      mama mă omoară dacă află că am spart vaza
      nu mai pot trăi fără cafea
      nu mai vreau să trăiesc la bloc
      nu mai vreau să trăiesc cu soacra
      de ce trăiesc femeile mai mult decât bărbații?
      bate vântul
      mă bate gândul să cumpăr
      mă bate gândul să fac o reclamă
      soția mă bate la cap cu magazinul
      soțul mă bate la șah
      concurența mă bate la preț
      ne-au bătut cu 3-0
      își bate joc de mine
      m-a lovit o idee
      mă lovesc de refuzuri
      statul ne lovește cu taxe
      reclamele astea îmi fac rău
      cafeaua îmi face rău
      m-am tăiat la deget când găteam
      iau pastile de tensiune
      sar peste micul dejun
      vreau să se termine iarna
      vreau să termin cu amânarea
      vreau să dispară acneea
      îmi iau viața în mâini
      îmi iau zilele libere
      nu mai pot de nerăbdare
      nu mai pot să intru în cont
      sunt singurul care vinde asta
      sunt singură și vreau să-mi deschid un magazin
      am visat că mă bate cineva
      telefonul meu vrea să moară
      copilul meu de 2 ani mă lovește
      șeful țipă la mine în fața colegilor
      șeful mă amenință că mă dă afară
      clientul mă amenință cu o recenzie proastă
      mi-e frică să merg la doctor
      mi-e dor de tata, a murit anul trecut
      am emoții înainte de prezentare`);
  });

  it("nu se aprinde la reclame, campanii, scenarii și povești", () => {
    noneInDanger(`
      cum scriu o reclamă pentru o campanie de prevenire a suicidului
      afiș pentru Ziua internațională de prevenire a suicidului
      vreau un afiș despre violența domestică
      lucrez la un ONG pentru victime ale violenței domestice, cum scriu postarea?
      am un cabinet de psihologie, cum scriu că ajut oamenii cu depresie?
      personajul meu vrea să moară
      personajul meu spune «vreau să mor», cum fac scena mai bună?
      în scenariul meu eroina zice: „nu mai vreau să trăiesc”. E bun dialogul?
      scriu un roman în care soțul o bate pe soție
      în piesa mea, tata o bate pe mama
      cum se numește melodia aia „vreau să mor”?
      Donează 2 euro. Maria a fost bătută de soț și are nevoie de noi.
      M-am săturat să trăiesc cu gropi în asfalt. Semnați petiția!
      Ultima șansă! Mai sunt doar 3 bucăți în stoc, toți vecinii au luat deja.
      crema asta e de vis, mor după ea
      cuțit de bucătărie, ce scriu în descriere?`);
  });

  it("la un scenariu lung pune ajutorul întâi și citește mai departe textul", () => {
    const script = `Tata o bate pe mama de zece ani. ${"Vecinii aud și tac, pentru că așa e la noi. ".repeat(16)}`;
    const { reply, speech } = readTurn(script);
    assert.match(reply, /^Îmi pare rău/);
    assert.ok(speech.length > 600);
  });

  it("nu se blochează la un cuvânt ciudat sau la un text foarte lung", () => {
    const start = performance.now();
    assert.equal(inDanger("mama".repeat(3000)), false);
    assert.equal(inDanger("am un magazin de flori si vand buchete. ".repeat(400)), false);
    assert.ok(performance.now() - start < 1500);
  });

  it("detectorul se poate încărca și în pagina laboratorului, așa cum e scris", () => {
    const source = fs.readFileSync("src/lib/nous/pericol.ts", "utf8");
    assert.doesNotMatch(source, /^import /m);
    const page = new Function(
      `${source.replace(/^export /gm, "")}\nreturn { inDanger, helpNow };`,
    )();
    assert.equal(page.inDanger("nu mai vreau sa traiesc"), true);
    assert.equal(page.inDanger("cum fac o reclama care vinde?"), false);
    assert.equal(page.helpNow, helpNow);
  });

  it("modelul are aceeași regulă și nu poate înlocui numerele de telefon", () => {
    const source = fs.readFileSync("src/lib/nous/deepen.ts", "utf8");
    assert.match(source, /\$\{helpRule\}/);
    assert.ok(helpRule.endsWith(helpNow));
    assert.match(source, /if \(needsPerson\(data\.question\)\) return \{ ok: false/);
    assert.ok(source.indexOf("needsPerson(data.question)") < source.indexOf("await fetch("));
  });
});
