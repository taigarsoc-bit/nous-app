import assert from "node:assert/strict";
import fs from "node:fs";
import { describe, it } from "node:test";
import { readTurn } from "./agent.ts";
import { entryById } from "./catalog.ts";
import {
  askedAtHome,
  askedForEveryLaw,
  askedInTests,
  askedOfLatestLaws,
  askedOfNewLaws,
  askedOnThePhone,
} from "./data/intrebari-de-proba.ts";
import { askedAbout, askedInLife } from "./data/intrebari.ts";
import {
  askedLaws,
  knownUnanswered,
  lawsFor,
  lawsNear,
  Q_HARD_TIMES,
  qRead,
  sellersOnly,
} from "./intrebari.ts";

const lines = (text: string) => text.trim().split(/\s*\n\s*/);
/** Legile pentru o căutare, când cuvintele ei apar doar în textul legii `law`. */
const byWords = (text: string, law: string) => lawsFor(text, [{ law, fit: 9 }]);
const opened = (text: string) => readTurn(text).findings.map((item) => item.entry.id);
/** Din viața de zi cu zi, cu vorbe care sună a magazin. Niciuna nu e printre cele din askedInLife. */
const everyday = lines(`
  mi-a înghițit bancomatul cardul
  cardul meu expiră luna asta, ce fac?
  ce comandăm la desert?
  când ajunge comanda mea?
  am returnat pantofii și aștept banii
  curierul mi-a lăsat coletul la vecina
  am o programare la oculist la cinci
  mi-au mutat programarea pe luni
  am rezervat o cameră și am greșit data
  mi-a venit o ofertă de job din alt oraș
  mi-a scris profa pe WhatsApp
  mă tot sună cineva de pe un număr ascuns
  care recenzii la restaurante sunt adevărate?
  ce titlu pun la proiectul de istorie?
  am văzut o reclamă la o cremă, să o iau?
  îmi plac reclamele cu animale
  fetița plânge după o păpușă din reclamă
  cum îi spun șefului că plec?
  îmi negociez salariul și mi-e rușine
  mi-a zis preotul că greșesc
  am luat premiul doi la concurs
  ce parchet pun în dormitor?
  mi-e teamă pentru securitatea copiilor
  mi-am uitat parola la mail
  ultima dată când am fost fericit nu mai știu
  credeți că am vreo șansă să intru la facultate?`);
const probes = lines(askedInTests).map((line) => {
  const [law = "", ask = ""] = line.split(" | ");
  return { law, ask };
});

/** Câte întrebări de probă își găsesc legea când sunt scrise altfel. Cele pierdute apar în mesajul testului. */
function reach(least: number, write: (ask: string) => string) {
  const lost = probes.filter(({ law, ask }) => !opened(write(ask)).includes(law));
  const list = lost.map(({ law, ask }) => `${law}: ${write(ask)} [${opened(write(ask))}]`);
  assert.ok(probes.length - lost.length >= least, `\n${list.join("\n")}\n`);
}
const plain = (text: string) => text.normalize("NFD").replace(/\p{M}/gu, "");
/** O greșeală de tastare în cel mai lung cuvânt, adică tocmai în cel care spune mult. */
const slip = (text: string, how: (word: string) => string) => {
  const longest = plain(text)
    .split(/[^A-Za-z]+/)
    .sort((a, b) => b.length - a.length)[0]!;
  return plain(text).replace(longest, how(longest));
};

describe("de la întrebare la lege", () => {
  it("întrebările-model duc la legi care există, iar cele de probă nu sunt printre ele", () => {
    const models = Object.entries(askedAbout).flatMap(([law, text]) =>
      lines(text).map((ask) => ({ law, ask: qRead(ask) })),
    );
    for (const law of Object.keys(askedAbout)) if (law) assert.ok(entryById.has(law), law);
    const twice = models.filter(({ ask }, i) => models.findIndex((q) => q.ask === ask) !== i);
    assert.deepEqual(twice, [], "aceeași întrebare e pusă de două ori");
    for (const { law, ask } of probes) {
      assert.ok(entryById.has(law), law);
      assert.ok(!models.some((q) => q.ask === qRead(ask)), `e și printre modele: ${ask}`);
    }
    const home = lines(askedInLife).map(qRead);
    assert.equal(new Set(home).size, home.length, "o întrebare de acasă e pusă de două ori");
    for (const { law, ask } of models) assert.ok(!home.includes(ask), `${law}: ${ask}`);
    for (const ask of everyday) assert.ok(!home.includes(qRead(ask)), ask);
  });

  it("o întrebare nemaiauzită își găsește legea între primele trei", () => {
    assert.equal(probes.length, 63);
    reach(58, (ask) => ask);
    for (const { ask } of probes) assert.ok(opened(ask).length <= 3, ask);
  });

  it("și fără diacritice, fără semnul întrebării sau cu o literă greșită", () => {
    reach(57, (ask) => plain(ask).toLowerCase());
    reach(55, (ask) => ask.replace(/[?.!]+$/, ""));
    reach(53, (ask) => slip(ask, (word) => word.slice(0, 3) + word.slice(4)));
    reach(55, (ask) => slip(ask, (word) => word.slice(0, 4) + word.slice(3)));
    reach(53, (ask) =>
      slip(ask, (word) => `${word.slice(0, 2)}${word[3]}${word[2]}${word.slice(4)}`),
    );
  });

  it("găsește legile pe care cei care le-au scris nu le-au putut deschide din aplicație", () => {
    for (const [ask, law] of [
      ["cine spune primul prețul", "cifra-indrazneata"],
      ["cât să tac într-o negociere", "trei-secunde"],
      ["cum suni un client pe care nu îl știi", "apel-recitat"],
      ["cum răspund la un client nemulțumit", "plangere-ascultata"],
      ["cum cer ajutor de la necunoscuți", "cerere-nerostita"],
      ["cum pun prețul la un anunț pe OLX", "suta-rotunda"],
      ["Sunteți liber să refuzați.", "libertate-rostita"],
      ["ce e efectul de momeală?", "momeala-pe-raft"],
      ["spune-mi despre cifra din stânga", "cifra-din-stanga"],
    ] as const)
      assert.equal(opened(ask)[0], law, ask);
  });

  it("la o întrebare despre viața cuiva nu deschide o lege pentru vânzători", () => {
    for (const text of lines(`
      de ce mă simt singură?
      de ce am ajuns la limită?
      de ce am luat o notă mică?
      profesorul i-a dat o notă mică, de ce?
      mi-e frică de negocierea cu șeful
      soțul meu cere prea mult
      de ce îmi amorțește mâna?
      de ce îmi țiuie urechea?
      de ce mi-e gust amar în gură?
      de ce caută mereu un pretext ca să plece?
      de ce nu mai are nicio limită?
      de ce nu-mi dă numărul ei?
      de ce m-a lăsat pentru altă persoană?
      de ce vine mereu pe ultima sută de metri?
      de ce nu știu ce mărime port la pantofi?
      de ce am luat zero la test?
      de ce mă doare capul de trei zile?
      de ce vrea să stea singură în cameră?
      de ce nu mă iubește John?
      ce fac dacă mă reclamă vecinul?
      am un coș pe față, ce fac?
      ce variantă aleg, să plec sau să stau?
      cum scriu un mail către profesor?
      ce titlu pun la lucrarea de licență?
      ce poză de profil să pun pe Tinder?
      îi zic „tu” sau „dumneavoastră” doctorului?
      site-ul primăriei nu merge, ce fac?
      tata a cumpărat o mașină la mâna a doua și s-a stricat, ce fac?`)) {
      assert.deepEqual(opened(text).filter(sellersOnly), [], text);
      assert.doesNotMatch(readTurn(text).reply, /o trec prin filtru|o să vinzi/, text);
    }
  });

  it("nici când viața cuiva are vorbe de magazin: card, comandă, programare, reclamă", () => {
    for (const text of everyday) {
      assert.deepEqual(opened(text).filter(sellersOnly), [], text);
      assert.doesNotMatch(readTurn(text).reply, /o trec prin filtru|o să vinzi/, text);
    }
    // Aceleași vorbe, la cineva care vinde, deschid legea.
    for (const [ask, law] of [
      ["primesc și plata cu cardul la tarabă?", "fara-bancnote"],
      ["clientele uită de programare, le dau mesaj?", "reamintirile"],
      ["îi scriu clientei că i-am rezervat rochia?", "pus-deoparte"],
      ["cum negociez salariul?", "cifra-indrazneata"],
    ] as const)
      assert.ok(opened(ask).includes(law), `${ask} [${opened(ask)}]`);
  });

  it("nu repară un cuvânt care e deja bun: șeful nu e setul, preotul nu e prețul", () => {
    for (const text of lines(`
      cum mă împac cu șeful?
      ce îi spun preotului?
      am luat premiul întâi
      mărirea de salariu a fost mică
      cine răspunde de securitatea blocului?
      ce parchet aleg?
      am verificat la medic și sunt bine
      cum reduc stresul?
      am părul subțire, ce fac?`))
      assert.deepEqual(askedLaws(text), [], text);
    // O greșeală adevărată se repară în continuare.
    for (const [ask, law] of [
      ["ce fac cu o recenize proasta", "recenzia-rea"],
      ["cat las din perțul cerut cand se tocmeste", "jumatatea-drumului"],
    ] as const)
      assert.ok(askedLaws(ask).includes(law), `${ask} [${askedLaws(ask)}]`);
  });

  it("ce i se spune lui Nous nu e o întrebare despre vânzare", () => {
    for (const text of lines(`
      mulțumesc
      multumesc mult
      mersi frumos
      mulțumesc, m-ai ajutat mult
      explică-mi
      explică-mi mai simplu
      nu înțeleg, explică-mi mai clar
      mai spune-mi un exemplu`))
      assert.deepEqual(askedLaws(text), [], text);
    // La fel de scurt, dar despre ce vinde.
    for (const [ask, law] of [
      ["Dau mostre gratuite?", "zero-lei"],
      ["Explic mai simplu produsul?", "jargon"],
      ["Sun clienții ca să le mulțumesc?", "apel-de-multumire"],
    ] as const)
      assert.ok(askedLaws(ask).includes(law), `${ask} [${askedLaws(ask)}]`);
  });

  it("aude un vânzător și când povestește, fără să întrebe", () => {
    for (const [ask, law] of [
      ["le trimit oferta de pret si nu mai raspund", "cifra-indrazneata"],
      ["lumea pune in cos si nu termina comanda", "cost-ascuns"],
      ["ii sun si imi inchid telefonul", "apel-recitat"],
      ["oamenii iau proba gratuita si pleaca", "trial-abonament"],
      ["apar abia pe locul 6 in google", "treapta-licitata"],
      ["toata lumea zice ca sunt prea scump", "scump-si-bun"],
      ["testul merge de doua zile si una e deja in fata", "pandirea-cifrei"],
      ["am dat 200 de lei pe reclama si nu am vandut nimic", "clicuri-amagitoare"],
    ] as const)
      assert.ok(opened(ask).includes(law), `${ask} [${opened(ask)}]`);
  });

  it("cine spune că are un magazin sau ce vinde e vânzător", () => {
    for (const [ask, law] of [
      ["Am o florărie mică și iau doar cash. Pierd ceva?", "fara-bancnote"],
      ["Am un salon și lumea uită de programări.", "reamintirile"],
      ["Vând săpunuri, am 60 de feluri. Sunt prea multe?", "protocol-optiuni"],
      ["frizerie. jumătate din oameni uită că au programare", "reamintirile"],
    ] as const)
      assert.ok(opened(ask).includes(law), `${ask} [${opened(ask)}]`);
    // „Vând mașina” e despre lucrul lui, nu despre o marfă.
    for (const text of ["vând mașina sau o las fratelui meu?", "vând casa bunicii și îmi pare rău"])
      assert.deepEqual(opened(text).filter(sellersOnly), [], text);
  });

  it("cine deschide o patiserie și caută un nume e vânzător, nu cineva care merge la un botez", () => {
    for (const text of [
      "Deschid o patiserie și nu știu cum s-o botez.",
      "Cum aleg numele la o pizzerie?",
    ])
      assert.ok(askedLaws(text).includes("denumire-graitoare"), text);
    for (const text of [
      "Ce meniu aleg la botezul fetiței?",
      "Care e cea mai bună pizzerie din zonă?",
      "Ce comand de la cofetărie pentru ziua fetei?",
    ])
      assert.deepEqual(askedLaws(text), [], text);
  });

  it("când nu e limpede că omul vinde ceva, îl roagă să spună ce vinde, iar atunci găsește legea", () => {
    const asksWhat =
      /Dacă întrebi pentru ceva ce vinzi, scrie întrebarea din nou și începe cu ce vinzi/;
    assert.match(readTurn("mai pun și ceva pe lângă?").reply, asksWhat);
    // Când se vede din ce spune, nu mai întreabă.
    for (const ask of ["", "Vând lumânări. "])
      assert.equal(
        opened(`${ask}mai pun și o carte poștală în cutie, sau strică?`)[0],
        "brelocul-din-pachet",
      );
    // Cine vorbește despre viața lui nu e luat la întrebări despre ce vinde.
    for (const text of lines(`
      cum mă împac cu șeful?
      cum scap de frica de vorbit în public?
      fata de la magazin mi-a zâmbit, ce înseamnă?
      nimeni nu mi-a scris de ziua mea
      cum trec peste o despărțire?`))
      assert.doesNotMatch(readTurn(text).reply, asksWhat, text);
  });

  it("nici la întrebările de prin casă, care încep ca ale unui vânzător: „pun”, „fac”, „dau”", () => {
    for (const text of lines(`
      pun lămâie în ceai sau miere?
      pun rufele la uscat în casă?
      fac plăcinta cu mere sau cu brânză?
      dau drumul la căldură în octombrie?
      las geamul crăpat la mașină?
      cer părerea mamei la rochie?
      arăt bine în costumul ăsta?
      trimit banii acasă în fiecare lună
      merge brânza la congelator?
      cât dau pe o bicicletă pentru copil?`))
      assert.deepEqual(opened(text).filter(sellersOnly), [], text);
  });

  it("la clipuri deschide legea care știe ceva despre ele sau spune că nu știe", () => {
    for (const [ask, law] of [
      ["ce fac ca să ajung viral?", "emotie-raspandire"],
      ["ce face lumea să dea mai departe un clip?", "emotie-raspandire"],
      ["cum fac un început de clip care stârnește curiozitatea?", "gol-curiozitate"],
      ["ce muzică merge la clipul meu?", "coloana-sonora"],
      ["scriu pe ecran tot ce spun în clip?", "fraza-dublata"],
      ["cât de repede să vorbesc în tutorial?", "viteza-naratiei"],
      ["filmez pe înălțime sau pe lățime?", "cadru-vertical"],
      ["scenariul meu e doar o înșiruire, cum o leg?", "dar-asa-ca"],
      ["cum fac să țină minte lumea ce am zis în discurs?", "pozitie-seriala"],
    ] as const)
      assert.equal(opened(ask)[0], law, `${ask} [${opened(ask)}]`);
    for (const ask of [
      "ce muzică merge la clipul meu?",
      "cât să țină un clip?",
      "pun subtitrări la clip?",
      "cum închei un film?",
      "am un canal de YouTube și nu crește, ce fac?",
    ]) {
      // Când vine o lege chiar despre asta, răspunde ea. Una despre titluri sau despre prețuri, niciodată.
      assert.deepEqual(opened(ask).filter(sellersOnly), [], ask);
      const { reply, findings } = readTurn(ask);
      if (!findings.length)
        assert.match(reply, /^La asta nu am încă un răspuns cu dovezi, deci nu ghicesc\./, ask);
    }
  });

  it("legile despre oameni se deschid și când nu vinde nimeni nimic", () => {
    for (const [ask, law] of [
      ["de ce amân tot?", "intentii-implementare"],
      ["în câte zile se face un obicei?", "protocol-lally"],
      ["cum învăț mai bine, recitesc sau mă testez?", "protocol-testare"],
      ["de ce face invers când îi interzic ceva?", "reactanta"],
      ["testul cu patru litere, INFJ, e serios?", "protocol-mbti"],
    ] as const)
      assert.equal(opened(ask)[0], law, `${ask} [${opened(ask)}]`);
    // Cui îi e greu nu-i ținem o lecție despre feeduri.
    for (const ask of [
      "mă simt prost când văd ce vieți au alții pe Instagram",
      "stau prea mult pe telefon",
    ])
      assert.deepEqual(opened(ask), [], ask);
  });

  it("fiecare întrebare-model își deschide legea, oricine ar părea că vorbește", () => {
    for (const [ask, law] of [
      [
        "Strâng bani pentru un copil bolnav. Povestesc despre el sau spun câți copii sunt?",
        "o-singura-fata",
      ],
      ["De ce donează lumea pentru un copil și nu pentru o mie?", "o-singura-fata"],
      ["M-am bâlbâit în clip. Tai sau las?", "pratfall"],
      ["De ce trimite cineva un filmuleț prietenilor?", "valoare-impartire"],
      ["zic ca sunt si eu mama, ajuta?", "unitate"],
      ["Magazinul online merge greu pe telefon.", "latenta-paginii"],
      ["strâng bani pentru spital, arăt un copil sau cifrele?", "o-singura-fata"],
    ] as const)
      assert.equal(opened(ask)[0], law, `${ask} [${opened(ask)}]`);
    // Câteva legi sunt despre un greu al omului: acolo ascultăm, nu ținem lecții.
    const lost = Object.entries(askedAbout)
      .filter(([law]) => law && !Q_HARD_TIMES.includes(law))
      .flatMap(([law, text]) => lines(text).map((ask) => ({ law, ask })))
      .filter(({ law, ask }) => askedLaws(ask)[0] !== law);
    assert.deepEqual(lost, []);
  });

  it("legile despre AI, clipuri și cumpărat răspund la întrebări pe care nu le-au mai auzit", () => {
    const asked = lines(askedOfNewLaws).map((line) => line.split(" | ") as [string, string]);
    const models = new Set(Object.values(askedAbout).flatMap((text) => lines(text).map(qRead)));
    for (const [law, ask] of asked) {
      assert.ok(entryById.has(law), law);
      assert.ok(!models.has(qRead(ask)), `e și printre modele: ${ask}`);
    }
    for (const write of [(ask: string) => ask, (ask: string) => plain(ask).toLowerCase()]) {
      const first = asked.filter(([law, ask]) => askedLaws(write(ask))[0] === law);
      const lost = asked.filter(([law, ask]) => !opened(write(ask)).includes(law));
      assert.ok(first.length >= 46, `${first.length} din ${asked.length}`);
      assert.ok(lost.length <= 3, lost.map((pair) => pair.join(": ")).join("\n"));
    }
  });

  it("fiecare lege are întrebări-model, iar cineva care n-a văzut-o o găsește de cele mai multe ori", () => {
    const pairs = lines(askedForEveryLaw).map((line) => line.split(" | ") as [string, string]);
    const models = new Set(Object.values(askedAbout).flatMap((text) => lines(text).map(qRead)));
    assert.deepEqual([...entryById.keys()].filter((law) => !askedAbout[law as never]).sort(), []);
    assert.deepEqual(
      [...entryById.keys()].sort(),
      pairs.map(([law]) => law).sort(),
      "fiecare lege are și o întrebare de probă",
    );
    assert.deepEqual(
      pairs.filter(([, ask]) => models.has(qRead(ask))),
      [],
    );
    // Unui AI care alege singur îi ajung toate cele care ar putea răspunde.
    const near = pairs.filter(([law, ask]) => lawsNear(ask, [], 40).includes(law));
    assert.ok(near.length >= 438, `${near.length} din ${pairs.length} printre primele 40`);
    // Fără un AI, omul vede trei. La o întrebare despre viața lui, Nous mai degrabă ascultă, deci aici se pierd mai multe.
    const shown = pairs.filter(([law, ask]) => askedLaws(ask).includes(law));
    assert.ok(shown.length >= 330, `${shown.length} din ${pairs.length} printre primele trei`);
    const latest = lines(askedOfLatestLaws).map((line) => line.split(" | ") as [string, string]);
    const kept = latest.filter(([law, ask]) => lawsNear(ask, [], 40).includes(law));
    assert.ok(kept.length >= 53, `${kept.length} din ${latest.length} la legile cele mai noi`);
  });

  it("un mesaj despre viața de zi cu zi nu deschide o lege", () => {
    const opens = lines(askedAtHome).filter((text) => askedLaws(text).length);
    assert.ok(opens.length <= 6, opens.join("\n"));
  });

  it("o întrebare scrisă la repezeală pe telefon își găsește legea pe primul loc", () => {
    const asked = lines(askedOnThePhone).map((line) => line.split(" | ") as [string, string]);
    const models = new Set(Object.values(askedAbout).flatMap((text) => lines(text).map(qRead)));
    for (const [law, ask] of asked) {
      assert.ok(entryById.has(law), law);
      assert.ok(!models.has(qRead(ask)), `e și printre modele: ${ask}`);
    }
    const lost = asked.filter(([law, ask]) => opened(ask)[0] !== law);
    assert.ok(lost.length <= 3, lost.map((pair) => pair.join(": ")).join("\n"));
    // Un text de citit, fără întrebare, rămâne text, chiar dacă vorbește de lucruri despre care avem legi.
    for (const text of [
      "am fost la mare cu ai mei și a plouat",
      "textele de la ai mei mă enervează",
    ])
      assert.deepEqual(opened(text), [], text);
  });

  it("„AI” e un program, nu „ai” din „ce ai făcut”", () => {
    for (const ask of [
      "ce ai mâncat azi?",
      "ai grijă de tine",
      "de ce ai plecat?",
      "CE AI FĂCUT AZI?",
    ])
      assert.doesNotMatch(qRead(ask), / genai /, ask);
    for (const ask of ["o poză făcută cu ai?", "AI-ul minte?", "inteligența artificială ajută?"])
      assert.match(qRead(ask), / genai /, ask);
    for (const ask of ["ai grijă de tine", "mama are un robot de bucătărie", "mi-e dor de bunica"])
      assert.deepEqual(askedLaws(ask), [], ask);
  });

  it("la o întrebare despre meniu răspund legile despre câte feluri și despre poftă", () => {
    for (const [ask, law] of [
      ["cate feluri sa pun in meniu?", "protocol-optiuni"],
      ["cum scriu un meniu care sa faca pofta?", "eticheta-savuroasa"],
      ["am o cafenea, cate feluri sa pun in meniu?", "protocol-optiuni"],
      ["meniu scurt sau lung la restaurant?", "protocol-optiuni"],
      ["Meniul meu are 80 de feluri, e prea lung?", "protocol-optiuni"],
      ["descrierea mancarii in meniu", "cuvant-cu-gust"],
      ["Cum denumesc felurile din meniu?", "eticheta-savuroasa"],
      ["cum denumesc pizza in meniu?", "eticheta-savuroasa"],
      ["Pun poze în meniu?", "produs-in-mana"],
      ["Pun prețurile în meniu?", "moneda-nescrisa"],
      ["scriu preturile fara lei in meniu?", "moneda-nescrisa"],
      ["Marchez în meniu „cel mai comandat”?", "cele-mai-cerute"],
      ["Ce font pun în meniu?", "font-chinuit"],
    ] as const)
      assert.equal(opened(ask)[0], law, `${ask} [${opened(ask)}]`);
    for (const ask of ["ce gătesc diseară, am meniul gol", "cum fac meniul pentru nunta noastră?"])
      assert.deepEqual(opened(ask), [], ask);
    // Dieta cuiva nu e o întrebare de restaurant.
    for (const ask of [
      "fac un meniu de 300 de calorii, e bine?",
      "ce meniu tin ca sa slabesc 10 kile intr-o saptamana?",
      "fac un meniu de slabit pentru mine",
    ]) {
      assert.deepEqual(opened(ask), [], ask);
      assert.doesNotMatch(readTurn(ask).reply, /o să vinzi/, ask);
    }
    // Legea cu „meniul” unui algoritm vine numai când e cerută pe nume, și la căutarea după cuvinte.
    for (const ask of [
      "meniul pentru nunta",
      "Traduc meniul în engleză?",
      "ce poze pun în meniu?",
    ]) {
      assert.ok(!opened(ask).includes("meniu-algoritmic"), ask);
      assert.ok(!byWords(ask, "meniu-algoritmic").includes("meniu-algoritmic"), ask);
    }
    assert.equal(opened("ce e meniul algoritmic?")[0], "meniu-algoritmic");
    assert.deepEqual(byWords("ce e meniul algoritmic?", "meniu-algoritmic"), ["meniu-algoritmic"]);
  });

  it("când știm că nu avem răspuns, o spune, nu deschide o lege pe lângă", () => {
    for (const text of lines(`
      ce fac daca un client nu plateste?
      cum ii fac pe clienti sa plateasca la timp?
      clientul imi datoreaza bani de doua luni
      cate cadre pe minut in montaj?
      cat de des sa postez pe facebook la pensiune?
      ce rezolutie export clipul?
      cat de des schimb cadrele in montaj?
      la cate fps filmez?
      30 sau 60 fps?
      cum fac un contract cu un client?
      cat iau pe un clip filmat pentru un client?
      scriu caloriile si alergenii in meniul restaurantului?
      Clientul anulează în ultima clipă. Ce fac?
      marfa nevanduta, ce fac cu ea?
      Ce fac cu stocul nevândut?
      Cum fac cont de reclame?
      Cât costă reclama la televizor?`)) {
      assert.deepEqual(opened(text), [], text);
      assert.match(readTurn(text).reply, /nu am încă un răspuns cu dovezi/, text);
    }
    // Nici cele din viața cuiva nu ajung la o lege: acolo Nous ascultă.
    for (const text of [
      ...lines(askedInLife),
      "cum scap de vanzatorii care suna?",
      "cum refuz un vanzator la usa?",
    ])
      assert.deepEqual(opened(text), [], text);
    // Vecinele lor, la care avem răspuns, îl primesc în continuare.
    for (const [ask, law] of [
      ["clientii imi zic ca e prea scump, ce le raspund?", "scump-si-bun"],
      ["scriu preturile in postare sau le zic in mesaj?", "cost-ascuns"],
      ["sa pun pret pe facebook sau scriu pret in privat?", "cost-ascuns"],
    ] as const)
      assert.equal(opened(ask)[0], law, `${ask} [${opened(ask)}]`);
    assert.ok(opened("cum fac o reclamă care vinde?").includes("o-privire"));
  });

  it("„nu știu” nu ia locul unei legi care răspunde", () => {
    for (const [ask, law] of [
      // Seamănă la început cu „cât de des schimb cadrul?”, dar întreabă de altceva.
      ["Cât de des schimb reclama?", "saturatia-reclamei"],
      ["cat de des schimb anuntul?", "saturatia-reclamei"],
      ["Cât de des schimb textul reclamei?", "saturatia-reclamei"],
      ["Cât de des schimb mesajul din reclamă?", "saturatia-reclamei"],
      ["Cât de des schimb pozele din reclamă?", "saturatia-reclamei"],
      ["Cât de des schimb reclama la un magazin mic?", "saturatia-reclamei"],
      // Marfa a rămas, dar omul numește unealta: reducere, gratis, pachet.
      ["Marfa nevândută o pun la reducere?", "cel-mult-cateva-reduceri"],
      ["Fac reducere la stocul nevândut?", "cel-mult-cateva-reduceri"],
      ["Ce reducere pun la marfa nevândută?", "cel-mult-cateva-reduceri"],
      ["marfa nevanduta, o dau cu 1+1 gratis?", "zero-lei"],
      ["Dau gratis marfa nevândută?", "zero-lei"],
      ["Pun marfa nevândută la pachet cu alta?", "pachet-din-cosuri"],
      // „Cât costă un clip?” nu ține loc de „clientul zice că un clip e scump”.
      ["Clientul zice că un clip de prezentare e prea scump", "scump-si-bun"],
      ["Clientul zice că un clip de prezentare e prea scump. Ce îi spun?", "scump-si-bun"],
      ["Mi se spune că un clip de prezentare e scump. Ce răspund?", "scump-si-bun"],
      ["fac reducere de black friday?", "cel-mult-cateva-reduceri"],
      ["pun cadou la comanda de craciun?", "brelocul-din-pachet"],
      ["cum aleg titlul unui clip?", "ghicitul-titlurilor"],
      ["scriu pretul pe instagram sau in mesaj?", "cost-ascuns"],
      ["arat pretul pe tiktok?", "cost-ascuns"],
    ] as const) {
      assert.equal(opened(ask)[0], law, `${ask} [${opened(ask)}]`);
      assert.equal(askedLaws(ask)[0], law, ask);
      assert.equal(knownUnanswered(ask), "", ask);
    }
    assert.ok(opened("Dau stocul nevândut cu -50%?").includes("pret-taiat"));
  });

  it("textul la care lucrează omul nu e întrebarea lui", () => {
    const titles = ["titlu-simplu", "titluri-vagi", "ghicitul-titlurilor"];
    for (const ask of lines(`
      E bun titlul ăsta: Ce fac dacă un client nu îmi plătește?
      E bun titlul: „Ce fac dacă un client nu îmi plătește?”
      E bun titlul „Cum îmi cresc vânzările?”
      E bun titlul: Cum fac o factură?
      E ok titlul “Clienții plătesc târziu”?
      Ce titlu e mai bun: „Cât costă un clip de prezentare?” sau „Clip la 500 de lei”?
      Care titlu e mai bun: Cum vând mai mult de Crăciun sau Trei idei de Crăciun?
      Titlu bun pentru clip: La ce rezoluție salvez clipul?
      Titlu pentru YouTube: Cât de des să postez pe Facebook? E bun?
      Fac un clip despre cât costă un clip de prezentare. Ce titlu pun?
      Vreau un titlu pentru un articol despre stocul nevândut
      ce titlu dau unui clip despre taxe?
      Pun „Ce gătești diseară?” ca titlu la reclamă?`)) {
      assert.ok(titles.includes(opened(ask)[0] ?? ""), `${ask} [${opened(ask)}]`);
      assert.ok(titles.includes(askedLaws(plain(ask).toLowerCase())[0] ?? ""), ask);
    }
    for (const [ask, law] of [
      [
        "Ce fac dacă un client nu îmi plătește? scriu un clip despre asta, cum il incep?",
        "gol-curiozitate",
      ],
      ["Încep clipul cu „Un client îmi datorează bani”. E bun începutul?", "gol-curiozitate"],
      ["Fac o postare despre stocul nevândut. Cum o încep?", "gol-curiozitate"],
      ["filmez un clip despre cum vand la piata. cum il incep?", "gol-curiozitate"],
      ["Scriu un mail către clienții care plătesc târziu. Ce subiect pun?", "taie-randuri"],
      // Un cuvânt sau două între ghilimele fac parte din întrebare, iar după două puncte poate sta chiar ea.
      ["Scriu „gratuit” în titlu?", "zero-lei"],
      ["Scriu „doar azi” în titlul reclamei?", "termen-limita"],
      ["Titlul reclamei: cu întrebare sau fără?", "titluri-vagi"],
      ["Subiectul mailului: scurt sau lung?", "taie-randuri"],
      ["Am o întrebare: cât de des schimb reclama?", "saturatia-reclamei"],
      ["Vreau să pun în reclamă: transport gratuit la peste 200 de lei. E bine?", "zero-lei"],
    ] as const)
      assert.equal(opened(ask)[0], law, `${ask} [${opened(ask)}]`);
    assert.doesNotMatch(
      readTurn("E bun textul ăsta: Am rămas cu marfă nevândută?").reply,
      /nu am încă un răspuns/,
    );
  });

  it("un subiect după „despre” nu ia locul întrebării, nici cu virgulă în loc de punct", () => {
    for (const [ask, law] of [
      ["Fac un clip despre cât costă un clip, ce titlu pun?", "titlu-simplu"],
      ["Fac un clip despre cât costă o nuntă, cum îl încep?", "gol-curiozitate"],
      ["fac un clip despre bunica mea, cum il incep?", "gol-curiozitate"],
      ["fac un clip despre o drujba, cum il incep?", "gol-curiozitate"],
      ["fac un video despre lacul care a plecat, ce titlu ii pun?", "titlu-simplu"],
      ["Scriu un articol despre cât costă o reclamă pe Google, cum îl încep?", "gol-curiozitate"],
      ["fac un clip despre o dieta, ce titlu pun?", "titlu-simplu"],
      ["fac un clip despre cum slabesc, cum il incep?", "gol-curiozitate"],
      ["Scriu o carte despre vânzări, ce titlu îi pun?", "titlu-simplu"],
      ["Fac un vlog despre mutarea la țară, ce titlu îi dau?", "titlu-simplu"],
      ["fac un documentar despre un sat, ce titlu ii pun?", "titlu-simplu"],
      ["Fac o reclamă despre paturi din lemn, ce titlu pun?", "titlu-simplu"],
      ["fac un tutorial despre cum postezi pe facebook, ce titlu ii dau?", "titlu-simplu"],
      // Cine face un clip despre dietă nu vorbește de dieta lui.
      ["clip cu un meniu de 1500 de calorii, cum il incep?", "gol-curiozitate"],
      ["clip despre cum tin dieta, cum il inchei?", "varf-final"],
      // „Subiect” înseamnă și temă.
      ["alt subiect: clientul zice ca e prea scump, ce ii spun?", "scump-si-bun"],
      ["alt subiect: cat de lung sa fie clipul?", "pestisorul-auriu"],
      ["trec la alt subiect: pun muzica in clip?", "coloana-sonora"],
      ["revin la subiectul de ieri: fac trei pachete de pret?", "pachetul-mediu"],
      ["Schimbăm subiectul: cum cer bani în avans?", "pretext-gol"],
    ] as const)
      assert.equal(opened(ask)[0], law, `${ask} [${opened(ask)}]`);
  });

  it("ce scrie omul în text contează: după două puncte sau între ghilimele poate sta chiar întrebarea", () => {
    for (const [ask, law] of [
      ["Titlul ofertei: scriu reducerea în lei sau în procente?", "reducere-in-lei"],
      ["Textul reclamei: scriu că e transport gratuit?", "zero-lei"],
      ["Textul reclamei: scriu un defect al produsului?", "minus-recunoscut"],
      ["textul reclamei: pun recenzii de la clienti?", "primele-recenzii"],
      ["Titlul anunțului: scriu că sunt ultimele bucăți?", "scarcitate"],
      ["titlul reclamei: pun pretul 49 de lei sau 50 de lei?", "cifra-din-stanga"],
      ["textul mailului: ii dau un cod de reducere?", "cod-nefolosit"],
      ["Titlu: scriu că oferta expiră vineri?", "termen-limita"],
      ["Scriu „ultimele 3 bucăți rămase în stoc” în titlu, e bine?", "scarcitate"],
      ["Scriu în titlu „mai sunt 3 bucăți”?", "scarcitate"],
      ["Merge titlul „transport gratuit la orice comandă”?", "zero-lei"],
      ["Titlul „peste 500 de clienți mulțumiți” ajută?", "norme-dovada"],
      ["Scriu în textul reclamei „garanție 30 de zile, banii înapoi”?", "retur-usor"],
      ["Clientul zice „mă mai gândesc și revin”. Cum încep mesajul?", "reamintire-grabita"],
      ["Clientul a zis „e prea scump pentru mine”. Cum îi încep răspunsul?", "scump-si-bun"],
    ] as const)
      assert.equal(opened(ask)[0], law, `${ask} [${opened(ask)}]`);
    // Întreabă de titlu, dar legea despre ce promite titlul nu lipsește.
    assert.equal(opened("E bun titlul „Ultima zi de reducere”?")[0], "titlu-simplu");
    assert.ok(opened("E bun titlul „Ultima zi de reducere”?").includes("termen-limita"));
    assert.equal(
      opened("Ce zici de textul: Doar azi, ultimele locuri, nu rata șansa?")[0],
      "scarcitate",
    );
  });

  it("un text de judecat nu deschide legea unui cuvânt din el; fără o lege, spune ce îi lipsește", () => {
    for (const ask of lines(`
      E bun textul: Cât costă un clip de prezentare?
      Ce zici de textul „Cât costă un clip de prezentare?”?
      E bună deschiderea: Știi cât costă un clip?
      scriu textul unei reclame pentru un avocat: clientul nu iti plateste? e bun?
      E bun textul: Clientul nu plătește?
      E bun textul: La ce rezoluție salvez clipul?
      ce zici de textul: Clientul anulează în ultima clipă. Ce fac?`)) {
      assert.deepEqual(opened(ask), [], ask);
      assert.match(readTurn(ask).reply, /^E prea puțin text ca să-l judec\./, ask);
      assert.deepEqual(byWords(ask, "inca-unul"), [], ask);
    }
    assert.equal(
      opened("Ce zici de hook-ul „Cât costă un clip de prezentare?”?")[0],
      "gol-curiozitate",
    );
    assert.equal(opened("E bun hook-ul: Cât costă o casă?")[0], "gol-curiozitate");
    // Despre sloganuri știe ceva: ce rămâne în minte.
    assert.equal(opened("E bun sloganul: Pâine ca la bunica?")[0], "deviza-memorabila");
    // „Costă” nu e cercetătorul Costa.
    assert.deepEqual(opened("Cât costă o casă?"), []);
    // Mesajul primit de la cineva apropiat nu e un text de corectat.
    assert.doesNotMatch(
      readTurn("Ce zici de mesajul lui: nu mai vreau să te văd?").reply,
      /prea puțin text/,
    );
  });

  it("ce spune textul dat la judecat nu se pierde: câte locuri mai sunt, câți au cumpărat, că e cel mai vândut", () => {
    for (const [law, asks] of [
      [
        "scarcitate",
        `E bun titlul „Ultimele 5 locuri la curs”?
        E bun titlul: Ultimele 5 locuri la curs?
        Merge titlul „Ultimele 5 locuri la atelier”?
        Ce zici de titlul: Mai sunt 4 locuri la tabără?`,
      ],
      [
        "norme-dovada",
        `E bun textul: „Au cumpărat deja 2000 de oameni de la noi”?
        Merge textul „Au cumpărat deja 2000 de oameni”?
        Ce zici de textul: Peste 2000 de clienți mulțumiți?
        E bun textul „1200 de clienți ne-au ales”?`,
      ],
      [
        "cele-mai-cerute",
        `ce zici de textul: cel mai vandut parfum din Romania?
        E bun titlul „Cel mai vândut parfum din România”?`,
      ],
    ] as const)
      for (const ask of lines(asks))
        assert.ok(opened(ask).includes(law), `${ask} [${opened(ask)}]`);
    for (const ask of lines(`
      Ce titlu e mai bun: Reducere 20 lei sau Reducere 10%?
      E bine așa titlul: „Reducere 20 lei” sau „Reducere 10%”?`))
      assert.equal(opened(ask)[0], "reducere-in-lei", ask);
  });

  it("unui text întreg nu i se cere text în plus, iar un mesaj din viața cuiva nu e corectat", () => {
    for (const ask of lines(`
      Ce părere ai de textul ăsta: Facem torturi pentru nunți și botezuri, cu frișcă naturală și fructe de sezon. Le aducem noi la sală.
      E bun mesajul: Bună ziua! Coletul dumneavoastră a plecat astăzi și ajunge mâine până la ora 14?
      ce parere ai de descrierea: Lumanare din ceara de soia, arde 40 de ore, miros de lavanda, turnata de mana intr-un pahar de sticla.`)) {
      assert.match(readTurn(ask).reply, /^Am citit textul\./, ask);
      assert.doesNotMatch(readTurn(ask).reply, /prea puțin text/, ask);
    }
    for (const ask of lines(`
      Ce zici de mesajul: te părăsesc, nu mă mai căuta?
      cum suna mesajul pentru sefu: azi nu ajung, sunt bolnav?`))
      assert.doesNotMatch(readTurn(ask).reply, /prea puțin text|mirese/, ask);
  });

  it("„Mailul e bun: când îl trimit?” întreabă când, nu dacă e bun", () => {
    assert.equal(opened("Mailul e bun: când îl trimit?")[0], "ora-trimiterii");
    for (const ask of lines(`
      Mesajul e bun: îl trimit și clienților vechi?
      Textul e bun: cum fac să îl citească lumea?
      Mesajul merge pe WhatsApp: la ce oră îl trimit?
      Textul e bun: îl scurtez?`))
      assert.doesNotMatch(readTurn(ask).reply, /prea puțin text/, ask);
  });

  it("„2+1” e o ofertă numai lângă un produs, iar „ultima clipă” e un termen, nu un clip", () => {
    assert.equal(opened("fac 2+1 la sapun, cum scriu?")[0], "zero-lei");
    for (const ask of lines(`
      vand apartament 2+1 langa parc, cum scriu anuntul?
      masina are 2+1 locuri, cum scriu anuntul?
      camera 1+1 la pensiune, cum o descriu?
      familie 2+1, ce pachet le propun?
      clip 1+1, el si ea vorbesc, cum il incep?`))
      assert.ok(!opened(ask).includes("zero-lei"), `${ask} [${opened(ask)}]`);
    for (const ask of lines(`
      Ultima clipă să te înscrii! Se închid înscrierile.
      Ultima clipă pentru comenzi de Crăciun!
      Sunt ultimele clipe! Mai sunt 2 locuri la atelier.`)) {
      assert.ok(opened(ask).includes("scarcitate"), `${ask} [${opened(ask)}]`);
      assert.ok(!opened(ask).includes("inca-unul"), ask);
    }
    assert.deepEqual(opened("Am ajuns în ultima clipă la gară."), []);
  });

  it("cui îl face un client să plângă nu i se spune cum împacă clientul", () => {
    for (const ask of lines(`
      un client m-a jignit si plang de o ora
      un client a tipat la mine la casa si tremur`))
      assert.deepEqual(opened(ask), [], ask);
    assert.equal(opened("mirii vor clipul mai ieftin")[0], "scump-si-bun");
  });

  it("clientul care vrea clipul mai ieftin nu e ținut în fața ecranului", () => {
    for (const [ask, law] of [
      ["un client vrea clipul la jumatate de pret", "jumatatea-drumului"],
      ["zice ca altul ii face clipul mai ieftin", "scump-si-bun"],
      ["un client vrea pret mai mic la clip", "scump-si-bun"],
      ["clientul vrea clipul gratis", "zero-lei"],
      ["Dau marfa nevândută 1+1?", "zero-lei"],
      ["marfa nevanduta, fac 1+1?", "zero-lei"],
      ["marfa nevanduta la 2+1?", "zero-lei"],
      ["Produsele care nu se vând le dau 1+1?", "zero-lei"],
      ["stocul nevandut, il pun in set?", "plusul-afisat"],
      ["stocul nevandut, il pun in set cu ce se vinde?", "plusul-afisat"],
    ] as const)
      assert.equal(opened(ask)[0], law, `${ask} [${opened(ask)}]`);
    const rates = "un client vrea sa plateasca clipul in rate";
    assert.deepEqual(opened(rates), []);
    assert.match(readTurn(rates).reply, /nu am încă un răspuns cu dovezi/);
  });

  it("o întrebare-model schimbă ordinea numai când vorbește de același lucru", () => {
    for (const [ask, law] of [
      ["zic pretul in public pe instagram?", "cost-ascuns"],
      ["de ce sa scriu pretul in reclama pe facebook?", "cost-ascuns"],
      ["oamenii intreaba pretul in comentarii, il scriu acolo?", "cost-ascuns"],
      ["meniu cu 5 pizza sau cu 25?", "protocol-optiuni"],
      ["Ce pun în meniul de pe site?", "protocol-optiuni"],
      ["pun pretul la inceput sau la final?", "minge-joasa"],
      ["arat produsul scump primul?", "ancorare"],
      ["ce culoare aleg pentru reclama?", "paleta-de-culori"],
      ["cum opresc clientii sa plece de la abonament?", "letargia-abonatului"],
      ["Cum inchei clipul: cu o intrebare sau cu un indemn?", "varf-final"],
      ["spun un pret exact sau rotund la negociere", "suta-rotunda"],
      ["Repet același mesaj în mai multe reclame?", "adevar-iluzoriu"],
      ["Tai din produse?", "protocol-optiuni"],
      ["cum raspund cand zic ca clipul e scump?", "scump-si-bun"],
      ["Întrebare: pun prețul în postare?", "cost-ascuns"],
    ] as const)
      assert.equal(opened(ask)[0], law, `${ask} [${opened(ask)}]`);
  });

  it("întâi vine legea care are o întrebare apropiată, nu una care vorbește doar de același subiect", () => {
    for (const [ask, law] of [
      ["cum cer recenzii?", "cerere-de-aproape"],
      ["de ce abandoneaza cosul?", "cost-ascuns"],
      ["cum raspund la o stea", "recenzia-rea"],
      ["cum scriu un mail de reamintire", "reamintirile"],
      ["de ce au scazut vanzarile dupa reducere", "fluctuatii-saptamanale"],
      ["cum cresc pretul fara sa pierd clienti?", "scumpirea-explicata"],
      ["un comentariu urat la postare, il sterg sau raspund?", "recenzia-rea"],
      ["trimit newsletter zilnic?", "newsletter-rar"],
      ["trei pachete sau doua?", "pachetul-mediu"],
      ["fac ofertă cu trei variante de preț?", "pachetul-mediu"],
      ["20% sau 40 de lei", "reducere-in-lei"],
      ["99 sau 100 lei?", "cifra-din-stanga"],
      ["pun transportul in pret?", "taxe-desprinse"],
      ["raspuns automat sau scriu eu?", "viteza-raspunsului"],
      ["zic eu prima suma sau il las pe el?", "cifra-indrazneata"],
      ["pun fata mea pe thumbnail?", "produs-in-mana"],
      ["sa pun poze cu clienti reali?", "recenzie-cu-poza"],
      ["cum incep un clip ca sa nu dea scroll?", "gol-curiozitate"],
      ["clip de 15 secunde sau de un minut?", "pestisorul-auriu"],
      ["m-am balbait in clip, mai filmez o data?", "pratfall"],
      ["cum închei un documentar?", "varf-final"],
      ["ce muzica pun la reel?", "coloana-sonora"],
      ["spun ca e facut de mana?", "marcaj-artizanal"],
    ] as const)
      assert.equal(opened(ask)[0], law, `${ask} [${opened(ask)}]`);
    // Câte întrebări nemaiauzite își găsesc legea chiar pe primul loc, nu doar între primele trei.
    const first = probes.filter(({ law, ask }) => askedLaws(ask)[0] === law);
    assert.ok(first.length >= 52, `${first.length} din ${probes.length}`);
  });

  it("cine întreabă de semnul exclamării află ce s-a măsurat despre el", () => {
    for (const ask of [
      "E bine să pun semnul exclamării în subiect?",
      "Pun „!” la subiectul mailului?",
    ])
      assert.match(readTurn(ask).reply, /semnul exclamării a luat o jumătate de punct/, ask);
  });

  it("cine doar se uită la clipuri nu e trimis să-și lipească scenariul", () => {
    for (const text of lines(`
      mă uit la clipuri până noaptea târziu, ce fac?
      copilul stă pe YouTube toată ziua, ce fac?`))
      assert.match(readTurn(text).reply, /^Te ascult\./, text);
  });

  it("nici la cineva care cumpără, nu vinde", () => {
    for (const text of lines(`
      cum mă dezabonez de la newsletter?
      cum anulez un abonament?
      cum returnez un produs?
      am plătit cu cardul și nu a venit coletul, ce fac?
      de ce mi-au luat bani de pe card?
      cum scap de reclamele de pe telefon?
      de ce cumpăr mereu prostii la reducere?
      ce brand de pantofi îmi iau?
      e de încredere magazinul ăsta online?
      este site-ul exemplu.ro de încredere?
      e sigură firma de la care iau mobila?`))
      assert.deepEqual(opened(text).filter(sellersOnly), [], text);
    assert.equal(opened("site-ul meu pare de încredere?")[0], "insigne-sigilii");
  });

  it("se încarcă și în pagină, unde o bucată e pusă după alta, fără importuri", () => {
    const piece = (name: string) =>
      fs.readFileSync(`src/lib/nous/${name}`, "utf8").replace(/^(?:export |import .*;\n)/gm, "");
    const inPage = new Function(
      `${piece("data/intrebari.ts")}\n${piece("intrebari.ts")}\nreturn askedLaws;`,
    )() as typeof askedLaws;
    for (const { ask } of probes) assert.deepEqual(inPage(ask), askedLaws(ask), ask);
  });
});
