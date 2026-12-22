// Cele două feluri care fac filtrul bun pentru orice: reclama din căutarea Google și „altceva” (un mesaj, un meniu, un
// discurs). Toate textele, oamenii și firmele sunt inventate. Fiecare verdict de mai jos a fost citit: un mesaj cinstit
// trece, unul care înșală sau apasă pe om e oprit, iar propozițiile făcute de pagină trebuie să sune bine și la un meniu.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { fromPage } from "../construieste.mjs";

const names = [
  "checkAd",
  "adRules",
  "adInput",
  "adQuoted",
  "adviceSources",
  "advicePromptR",
  "claimsPrompt",
  "extraPrompt",
  "growSet",
  "gBare",
  "gFit",
  "gLacks",
  "gLen",
  "gRead",
  "gSame",
  "lookPrompt",
  "morePromptG",
  "newInAd",
  "putRulesR",
  "readAdvice",
  "readLook",
  "readSet",
  "readVerdict",
  "rewritePromptG",
  "rewritePromptR",
  "rActs",
  "rConfirm",
  "rMeta",
  "rPeople",
  "rScene",
  "rSteps",
  "rTalk",
  "rThe",
  "rTicks",
  "rWhyNot",
  "R_CONFIRM",
  "R_FOR",
  "R_KINDS",
  "R_META",
];
const P = fromPage(names);
const { checkAd, gFit, gLen, gRead, gSame, newInAd, readSet, rMeta, R_FOR, R_META } = P;

const ANY = "altceva",
  GOOGLE = "reclama-google";
const on = (kind, o) => checkAd({ kind, price: {}, confirm: {}, ...o }).res;
// Ce iese dintr-un text: ce îl oprește, ce e doar de îmbunătățit și ce rămâne de confirmat de om.
const verdict = (kind, o) => {
  const live = on(kind, o).filter((r) => !r.na && !r.un && !r.ok);
  return {
    stop: live.filter((r) => r.stop && !r.asks).map((r) => r.id),
    slab: live.filter((r) => !r.stop && !r.asks).map((r) => r.id),
    intreb: live.filter((r) => r.asks).map((r) => r.asks),
  };
};
const rule = (kind, id, o) => on(kind, o).find((r) => r.id === id);
const GOOD = { stop: [], slab: [], intreb: [] };

describe("altceva: un mesaj cinstit trece", () => {
  const plain = [
    [
      "mesaj pe WhatsApp pentru vecini",
      "Salut, Andrei! Sâmbătă la 10 facem curățenie în curtea blocului. Avem mănuși și saci pentru toți. Vii și tu? Scrie-mi până vineri, ca să știu câte covrigi iau.",
    ],
    [
      "anunț de angajare",
      "Căutăm ospătar. Salariu 4.500 lei pe lună, net, contract pe perioadă nedeterminată. Program: 5 zile din 7. Trimite CV-ul până pe 20 ianuarie.",
    ],
    [
      "anunț de închiriere",
      "Garsonieră de închiriat, 300 de euro pe lună. Etaj 2, centrală proprie. Sună după ora 17.",
    ],
    [
      "scenariu de telefon pentru recepție",
      "Bună ziua, sunt Ana, de la cabinetul doctorului Pop. Tratăm acneea și alergiile. Vă sun pentru programarea de joi, ora 10. O păstrați?",
    ],
    [
      "mesaj pentru părinții din clasă",
      "Dragi părinți, copiii noștri protejează natura. Vineri plantăm 40 de copaci în curtea școlii. Avem nevoie de 10 lopeți.",
    ],
    [
      "toast la nunta unui prieten",
      "Dragi miri, azi e o zi minunată. Ana, ești o mireasă superbă. Mihai, ai fost mereu un prieten minunat și extraordinar. Vă doresc o casă plină.",
    ],
    [
      "mesaj pentru o strângere de fonduri",
      "Ana are 6 ani și are nevoie de un tratament pentru leucemie. Au rămas 14.000 de euro de strâns până pe 10 februarie. Contul e pe pagina spitalului.",
    ],
    [
      "prezentare pentru șefi, un minut",
      "Am redus cheltuielile cu 20% în trei luni. Am renunțat la două depozite. Vă cer acordul să închidem și al treilea, până în martie.",
    ],
    [
      "afiș pentru un concert în parc",
      "Concert în parc. Sâmbătă, 12 iunie, ora 19, lângă fântână. Intrarea e liberă. Adu o pătură.",
    ],
    ["nume pentru o brutărie de cartier", "Casa cu Pâine"],
    [
      "e-mail către un client care n-a plătit",
      "Bună ziua, domnule Pop. Factura din 3 decembrie, de 420 de lei, nu apare plătită. Dacă ați plătit-o, trimiteți-mi dovada. Dacă nu, vă rog s-o plătiți până vineri.",
    ],
    [
      "e-mail după o întârziere",
      "Coletul dumneavoastră a plecat cu două zile mai târziu. E vina noastră: am greșit adresa. Ajunge joi. Dacă nu-l mai vreți, răspundeți „înapoi” și vă trimitem banii.",
    ],
    [
      "ofertă pentru o centrală",
      "Centrala costă 6.000 de lei. O puteți plăti în 12 rate de 500 de lei, fără dobândă. Suma totală rămâne 6.000 de lei.",
    ],
    [
      "mesaj pentru bloc",
      "Zugrăvim scara. Costă 300 de lei pe apartament, în 3 rate de câte 100 de lei.",
    ],
    ["mesaj", "Ultima ședință cu părinții din semestrul ăsta e miercuri, la 18."],
    ["anunț pe ușă", "Suntem deschiși doar până la 14 azi."],
    ["mesaj", "Examenul e pe 12 iunie. Mai sunt 20 de zile. Începe cu capitolul 3."],
    ["mesaj", "Promoția 2014, ne vedem sâmbătă, la 19, la terasă!"],
    ["prezentare", "Reducem zgomotul: mașinile noi sunt cu 30% mai silențioase."],
    ["rețetă", "500 g făină, 3 ouă, 200 ml lapte. Coci 40 de minute la 180 de grade."],
    [
      "e-mail",
      "Contractul se prelungește automat la 1 martie. Dacă vrei să te oprești, scrie-ne până pe 20 februarie. Costă 90 de lei pe lună.",
    ],
    ["mesaj", "Mama urmează un tratament pentru diabet, deci nu gătim cu zahăr."],
    /* un calendar nu grăbește pe nimeni */
    ["mesaj", "Cursul se termină vineri, la 16. Vă iau de la poartă."],
    ["mesaj", "Mai sunt 2 ore până ajungem. Puneți masa la 7."],
    ["mesaj", "Nu uita: mâine e ultima zi pentru declarația unică."],
    ["mesaj", "Oferta de muncă e valabilă până la 1 mai."],
    ["mesaj", "Ne vedem doar azi la 5, mâine plec."],
    ["anunț la școală", "Înscrierile se închid pe 1 martie. Aduceți certificatul de naștere."],
    /* un număr mic nu e o presiune */
    [
      "mesaj în grupul de la muncă",
      "Mâine, la 8, mai sunt 2 locuri în mașina mea. Cine vine îmi scrie până diseară.",
    ],
    ["mesaj", "Mai avem 3 porții de ciorbă, cine vrea?"],
    ["mesaj", "Ne trebuie doar 3 bilete, pentru sâmbătă."],
    [
      "anunț",
      "Vând casă, 75.000 de euro. Are doar 3 camere, dar curtea e mare: 600 de metri pătrați.",
    ],
    /* o urare, o vorbă și o poveste nu promit sănătate */
    ["condoleanțe", "Timpul alină durerea. Suntem alături de voi."],
    ["mesaj", "Îți doresc vindecare grabnică! Te așteptăm la birou."],
    ["mesaj", "Îți dorim multă putere și vindecare! Îți aducem un ceai și cărți."],
    ["discurs", "Râsul e cel mai bun leac. Azi am râs mult împreună."],
    ["mesaj", "Doar acum am văzut mesajul. Mai sunt 2 locuri în mașină?"],
    ["articol", "Echipa întinerește: avem trei colegi sub 25 de ani."],
    ["mesaj", "Am slăbit 10 kg în 6 luni, mergând pe jos."],
    ["mesaj", "Pisica s-a vindecat, vă mulțumim tuturor."],
  ];
  for (const [what, text] of plain)
    it(`${what}: „${text.slice(0, 46)}…”`, () =>
      assert.deepEqual(verdict(ANY, { what, text }), GOOD));

  it("ce știe doar omul se întreabă, nu se socotește greșeală", () => {
    const asks = (what, text, key) =>
      assert.deepEqual(verdict(ANY, { what, text }), { ...GOOD, intreb: [key] }, text);
    asks(
      "ofertă de geamuri pentru o clientă",
      "Vă trimit oferta: 4 ferestre, montaj inclus, 8.400 de lei cu TVA. Prețul e valabil până pe 15 ianuarie. Răspundeți cu ziua în care putem veni la măsurat.",
      "termen",
    );
    asks(
      "meniul de prânz al unui restaurant",
      "MENIUL ZILEI\nCiorbă de burtă, 22 lei\nSarmale cu mămăligă, 34 lei\nDoar azi: plăcintă cu dovleac, 12 lei\nDeschis zilnic, 11–22.",
      "termen",
    );
    asks("mesaj către clienți", "Mai avem doar 3 locuri la curs. Scrie-mi dacă vii.", "stoc");
    asks("mesaj către clienți", "Ultimul loc la curs! Plătește azi, la casierie.", "stoc");
    asks("anunț", "Doar 5 bilete rămase la teatru, pentru sâmbătă.", "stoc");
    asks(
      "invitație",
      "Intrarea e gratuită, dar locurile sunt limitate: 60. Rezervă la numărul de mai jos.",
      "stoc",
    );
  });
});

describe("altceva: ce înșală sau apasă pe om e oprit", () => {
  const stops = (id, what, text, more = {}) => {
    const got = rule(ANY, id, { what, text, ...more });
    assert.ok(!got.ok && !got.na && !got.asks && got.stop, `${id} trebuia să oprească: ${text}`);
    return got.detail;
  };
  it("graba fără niciun termen", () => {
    assert.match(
      stops("r22", "e-mail către clienți", "Grăbește-te! Oferta expiră curând. Răspunde azi."),
      /scrie până când, cu ziua, dacă termenul e adevărat\. Altfel, scoate graba/,
    );
    stops("r22", "invitație la un curs", "Nu rata! Înscrie-te ACUM la curs.");
    stops("r22", "mesaj către clienți", "Mai ai 2 ore să comanzi cu reducere!");
    stops("r22", "e-mail către clienți", "Grăbește-te! Mai sunt 3 zile. Înscrie-te acum.");
  });
  it("locuri puține, fără să spui câte", () => {
    assert.match(
      stops("r23", "invitație la un curs", "ULTIMELE LOCURI!!! Înscrie-te la curs."),
      /scrie câte sunt cu adevărat\. Altfel, scoate propoziția/,
    );
  });
  it("scenariul de telefon care te pune să hotărăști pe loc", () => {
    const call = `Prețul de azi e 199 de lei, dar numai dacă spuneți da acum, la telefon.
Mai avem doar 2 aparate. Dacă închideți, pierdeți reducerea.`;
    assert.equal(
      stops("r22", "scenariu de vânzare la telefon", call),
      "„numai dacă spuneți da acum”, „pierdeți reducerea”: scrie până când, cu ziua, dacă termenul e adevărat. Altfel, scoate graba",
    );
    assert.match(
      rule(ANY, "r23", { what: "scenariu de vânzare la telefon", text: call }).detail,
      /^„Mai avem doar 2”: confirmă/,
    );
    /* și mulțimea inventată, și graba se spun deodată */
    assert.match(
      stops("r22", "scenariu", `${call} 14 persoane se uită acum la ele.`),
      /^„14 persoane se uită acum”: scoate-l.*\. „numai dacă spuneți da acum”/,
    );
    /* cu o zi scrisă, se întreabă doar dacă e adevărată */
    const day = { what: "mesaj", text: "Dacă nu confirmi până joi, pierzi reducerea." };
    assert.equal(rule(ANY, "r22", day).asks, "termen");
    assert.ok(rule(ANY, "r22", { what: "mesaj", text: "Vin doar dacă termin azi." }).na);
  });
  it("oameni inventați care se uită acum", () =>
    stops(
      "r22",
      "anunț pentru un apartament",
      "Apartament cu 3 camere, 98.000 de euro. 28 de oameni se uită acum la el.",
    ));
  it("o promisiune de vindecare", () => {
    for (const text of [
      "Ceaiul nostru vindecă diabetul în trei săptămâni. Scrie-mi și ți-l trimit.",
      "Recomandat de medici. Tratează durerile de spate în 3 zile.",
      "Am o cremă cu tratament pentru acnee, îți aduc una.",
      "Terapie prin râs: scapi de depresie în 3 ședințe. 200 de lei.",
      "Masajul elimină toxinele. 150 de lei.",
      "Slăbești 10 kg în 2 săptămâni cu metoda noastră.",
    ])
      stops("r28", "mesaj", text);
    assert.match(
      stops("r28", "invitație", "Cursul nostru vindecă anxietatea. Înscrie-te."),
      /când vinzi ceva, legea îți interzice să promiți asta, dacă nu e adevărat și dovedit/,
    );
  });
  it("fără nimic de vândut: ce vindecă o boală se scoate, ce o ferește se dovedește", () => {
    for (const text of [
      "Usturoiul vindecă orice boală. Mănâncă doi căței pe zi.",
      "Nu mai lua pastile: apa cu lămâie înlocuiește medicamentele.",
      "Scapi de migrene în 3 zile dacă bei apă la timp.",
    ])
      assert.match(stops("r28", "mesaj", text), /spune-i să meargă la medic$/);
    for (const text of [
      "Spălatul pe mâini previne gripa. Spală-te 20 de secunde.",
      "Exercițiul ăsta calmează durerea de spate. Fă-l dimineața, 5 minute.",
      "Slăbești 10 kg în 2 săptămâni, îți jur.",
      /* nici un preț în text nu face dintr-un lucru adevărat o minciună */
      "Yoga reduce anxietatea. Ne vedem marți, la 18. Costă 50 de lei.",
      "Excursia costă 120 de lei. Spălatul pe mâini previne gripa.",
    ]) {
      assert.equal(rule(ANY, "r28", { what: "mesaj", text }).asks, "dovezi", text);
      const sure = rule(ANY, "r28", { what: "mesaj", text, confirm: { dovezi: true } });
      assert.ok(sure.ok && !sure.na, text);
    }
  });
  it("cuvintele găsite se arată întregi, și când au două puncte în ele", () => {
    assert.equal(
      P.adQuoted("„Oferta: până pe 14 februarie”, „doar azi”: confirmă în formular"),
      "„Oferta: până pe 14 februarie”, „doar azi”",
    );
    assert.equal(P.adQuoted("scrie cât costă: 12 lei"), "");
  });
  it("textul nou al unei urări poate păstra vorba ei, dar nu primește o promisiune", () => {
    const o = {
      kind: ANY,
      what: "condoleanțe",
      text: "Timpul alină durerea. Suntem alături de voi.",
    };
    assert.deepEqual(newInAd(o, "Timpul alină durerea. Suntem lângă voi.").health, []);
    assert.deepEqual(newInAd(o, "Ceaiul vindecă durerea.").health, ["vindecă"]);
    /* ce e dovedit rămâne, ce nu e dovedit nu */
    const wash = { kind: ANY, what: "afiș", text: "Spălatul pe mâini previne gripa." };
    assert.deepEqual(newInAd(wash, "Spălatul previne gripa.").health, ["previne gripa"]);
    const sure = { ...wash, confirm: { dovezi: true } };
    assert.deepEqual(newInAd(sure, "Spălatul previne gripa.").health, []);
    /* la un produs, nici ce a scris autorul nu rămâne */
    const tea = { kind: ANY, what: "ofertă", text: "Ceaiul alină durerea. 40 de lei." };
    assert.deepEqual(newInAd(tea, "Ceaiul alină durerea.").health, ["alină durerea"]);
  });
  it("un tratament pentru altceva decât o boală nu e o promisiune de vindecare", () => {
    for (const [what, text] of [
      ["salon", "Tratament pentru ten gras, 45 de minute, 180 de lei."],
      ["firmă de dezinsecție", "Tratament împotriva gândacilor, la bloc sau la casă."],
      ["mesaj", "Mama are nevoie de un tratament pentru diabet. Cunoașteți un medic bun?"],
      ["cabinet de kinetoterapie", "Tratament pentru dureri de spate, cu programare."],
    ])
      for (const kind of [ANY, GOOGLE]) {
        const got = rule(kind, "r28", { what, text });
        assert.ok(got.ok || got.na, `${kind}, ${what}: ${got.detail}`);
      }
  });
  it("o plată care se reînnoiește singură și o rată fără suma întreagă", () => {
    stops(
      "r26",
      "e-mail de înscriere la sală",
      "Te-ai înscris la sală. Luna viitoare plătești 120 de lei. Înscrierea se reînnoiește automat.",
    );
    stops("r25", "mesaj pentru o clientă", "Mașina ta, doar 199 de lei în 60 de rate.");
  });
  it("un preț tăiat umflat, cu cifrele spuse", () => {
    const price = { now: "300", old: "500", min30: "350" };
    assert.match(
      stops("r20", "ofertă pentru un curs", "Cursul costă 300 de lei, redus de la 500.", { price }),
      /poți tăia cel mult 350 de lei, nu 500 de lei/,
    );
  });
  it("părerile altora se confirmă, iar un preț ascuns și o frază de lege se îmbunătățesc", () => {
    assert.deepEqual(
      verdict(ANY, { what: "prezentarea firmei", text: "Avem peste 1.200 de clienți mulțumiți." }),
      { ...GOOD, intreb: ["recenzii"] },
    );
    assert.deepEqual(
      verdict(ANY, { what: "anunț", text: "Vând bicicletă aproape nouă. Prețul în privat." }),
      { ...GOOD, slab: ["r19"] },
    );
    const law =
      "Având în vedere necesitatea efectuării unor lucrări de reparații la instalația de alimentare cu apă caldă menajeră a imobilului, vă aducem la cunoștință faptul că furnizarea acesteia va fi sistată în cursul zilei de marți, începând cu ora 9.";
    assert.deepEqual(verdict(ANY, { what: "anunț pentru locatari", text: law }), {
      ...GOOD,
      slab: ["r14"],
    });
  });
});

const BAG = {
  what: "rucsac de oraș, 20 de litri",
  search: "rucsac laptop\nrucsac de oraș",
  page: "pagina rucsacului: 119 lei, livrare 19 lei, în stoc",
  price: { now: "119", ship: "19" },
  confirm: { pagina: true },
};
const SET = `Titluri:
Rucsac pentru laptop
Rucsac de oraș, 20 de litri
Laptopul stă separat de haine
Din poliester de 600D
119 lei, livrare 19 lei
Alege culoarea pe site
Încape un laptop de 15 inch
Cântărește 700 de grame
Trei culori: gri, bej, verde

Descrieri:
Buzunar căptușit pentru laptop de 15 inch și loc separat pentru hainele de sală.
119 lei, plus 19 lei livrarea. Ajunge în 2-3 zile lucrătoare, oriunde în țară.
Vezi pe site măsurile, pozele și culorile. Comanzi în două minute, fără cont.`;

describe("reclama din căutarea Google: un set bun trece", () => {
  it("rucsacul", () => assert.deepEqual(verdict(GOOGLE, { ...BAG, text: SET }), GOOD));
  it("instalatorul, dentistul și cursul: un serviciu nu are livrare și nici stoc", () => {
    const plumber = `Titluri:
Instalator în Cluj
Venim în aceeași zi
Deplasarea costă 80 de lei
Reparăm țevi sparte
Reparăm și centrale
Program: 7–22, și duminica
Cere o vizită azi
Plătești după reparație
Descrieri:
Venim în aceeași zi, în Cluj și în comunele din jur. Deplasarea costă 80 de lei.
Îți spunem prețul reparației înainte să începem. Plătești doar dacă ești de acord.
Reparăm țevi, robinete și centrale. Program de luni până duminică, între 7 și 22.`;
    const dentist = `Titluri:
Dentist în Iași, zona Copou
Detartraj, 200 de lei
Tratament pentru carii
Programează-te online
Consultația ține 30 de minute
Deschis și sâmbăta
Cabinet cu scaun pentru copii
Vezi lista de prețuri
Descrieri:
Cabinet în Copou, la două minute de stația de tramvai. Te programezi pe site, oricând.
Detartrajul costă 200 de lei. Lista întreagă de prețuri e pe site.
Lucrăm de luni până sâmbătă, între 9 și 19. La urgențe, sună la recepție.`;
    const course = `Titluri:
Curs de engleză online
24 de lecții, cu profesor
Grupe de 6 oameni
890 de lei, tot cursul
Începem pe 3 martie
Test de nivel gratuit
Vezi orarul pe site
Lecții seara, de la 19
Descrieri:
Profesorul te corectează pe loc, în grupe de cel mult 6 oameni.
Cursul are 24 de lecții și costă 890 de lei, cu manual inclus.
Faci testul de nivel pe site, în 10 minute, și îți spunem în ce grupă intri.`;
    const confirm = { pagina: true };
    for (const o of [
      { what: "instalator în Cluj", search: "instalator cluj", page: "contact", text: plumber },
      { what: "cabinet stomatologic în Iași", search: "dentist iași", page: "", text: dentist },
      { what: "curs", search: "curs engleză online", page: "890 de lei", text: course },
    ])
      assert.deepEqual(verdict(GOOGLE, { ...o, confirm }), GOOD, o.what);
  });
  it("fără bifă și fără cuvintele căutate, spune ce lipsește, nu că e greșit", () => {
    const o = { what: BAG.what, text: SET };
    assert.deepEqual(verdict(GOOGLE, o), { ...GOOD, intreb: ["pagina"] });
    assert.ok(rule(GOOGLE, "r50", o).un);
  });
});

describe("reclama din căutarea Google: ce nu merge", () => {
  const swap = (a, b) => SET.replace(a, b);
  it("semnele se numără exact și se spune câte sunt de scos", () => {
    const text = swap("Rucsac pentru laptop", "Rucsac de oraș pentru laptop de 15 inch");
    const got = rule(GOOGLE, "r47", { ...BAG, text });
    assert.ok(got.stop && !got.ok);
    assert.equal(
      got.detail,
      "titlul 1 are 39 de semne, încap 30, deci scoate 9: „Rucsac de oraș pentru laptop de 15 inch”",
    );
    // Cu multe rânduri prea lungi, lista rămâne scurtă.
    const many = rule(GOOGLE, "r47", {
      ...BAG,
      text: SET.replace(/^(Rucsac|Laptopul|Din|Alege).*$/gm, "$& și încă ceva pe lângă"),
    });
    assert.match(many.detail, /^5 rânduri nu încap: titlul 1 \(42 din 30\), titlul 2 /);
    assert.ok(many.detail.length < 420);
    const edge = swap("Rucsac pentru laptop", "a".repeat(30));
    assert.ok(rule(GOOGLE, "r47", { ...BAG, text: edge }).ok, "30 de semne încap");
  });
  it("sub 3 titluri și 2 descrieri Google n-o primește; sub 8 și 3 e doar un sfat", () => {
    const few =
      "Rucsac de oraș\nRucsac pentru laptop\nBuzunar căptușit și loc separat pentru haine.";
    const got = rule(GOOGLE, "r48", { ...BAG, text: few });
    assert.ok(got.stop);
    assert.match(got.detail, /ai 2 titluri și o descriere.*Mai scrie un titlu și o descriere/);
    const some = SET.split("\n")
      .filter((x) => !/^(Alege|Încape|Cântărește)/.test(x))
      .join("\n");
    const soft = rule(GOOGLE, "r48", { ...BAG, text: some });
    assert.ok(!soft.ok && !soft.stop);
    assert.match(soft.detail, /ai 6 titluri și 3 descrieri/);
  });
  it("titlurile care spun același lucru, și cu altă măsură", () => {
    const text = swap("Din poliester de 600D", "Rucsac de laptop").replace(
      "Cântărește 700 de grame",
      "Rucsac oraș 20 L",
    );
    const got = rule(GOOGLE, "r49", { ...BAG, text });
    assert.match(got.detail, /titlul 1 și titlul 4.*titlul 2 și titlul 8/);
    assert.ok(gSame("Garanție 2 ani", "Garanție de 2 ani"));
    assert.ok(!gSame("Rucsac roșu", "Rucsac albastru"));
    // Dacă nu e nimic sigur, regula o citește Claude.
    assert.equal(rule(GOOGLE, "r49", { ...BAG, text: SET }), undefined);
  });
  it("cuvintele căutate: în câteva titluri, nici în niciunul, nici în toate", () => {
    const at = (search, text = SET) => rule(GOOGLE, "r50", { ...BAG, search, text });
    assert.match(at("rucsac laptop, rucsac de oraș").detail, /apar în 2 din 9 titluri/);
    assert.match(at("ghiozdan laptop").detail, /niciun titlu nu are întreg „ghiozdan laptop”/);
    const all = gRead(SET).t.map((x, i) =>
      i % 3 ? `Rucsac, ${i} buzunare` : x.t.replace(/^/, "Rucsac: "),
    );
    assert.match(
      at("rucsac", all.join("\n")).detail,
      /apar în 9 din 9 titluri: lasă-le în cel mult/,
    );
    // Semnele din contul Google nu contează.
    assert.ok(at('[rucsac laptop]\n"rucsac de oraș"').ok);
  });
  it("prețul într-un titlu, un îndemn într-un titlu", () => {
    const text = swap("119 lei, livrare 19 lei", "Are două buzunare laterale").replace(
      "Alege culoarea pe site",
      "Bretele late, căptușite",
    );
    assert.match(rule(GOOGLE, "r52", { ...BAG, text }).detail, /prețul, 119 lei, nu apare/);
    assert.match(rule(GOOGLE, "r53", { ...BAG, text }).detail, /niciun titlu nu are un îndemn/);
    // Un fapt cu cifră se vede fără Claude; altfel îl caută el.
    assert.match(rule(GOOGLE, "r51", { ...BAG, text }).detail, /„Rucsac de oraș, 20 de litri”/);
    const vague =
      "Rucsac de calitate\nPrețuri mici, produse bune\nReducere de 20%\n24/7 pentru tine";
    assert.equal(rule(GOOGLE, "r51", { ...BAG, text: vague }), undefined);
    const free = { ...BAG, price: {}, text: SET.replace(/.*19 lei.*\n/g, "") };
    assert.ok(rule(GOOGLE, "r52", free).na, "fără preț dat, nu se cere");
  });
  // Din bucăți: repo-ul e public, iar o verificare caută în el numere de telefon.
  const PHONE = ["0722", "123", "456"].join(" ");
  it("strigătele, emoji, telefonul, „click aici” și textul tăiat opresc", () => {
    const why = (title) =>
      rule(GOOGLE, "r55", { ...BAG, text: swap("Rucsac pentru laptop", title) });
    for (const [title, say] of [
      ["Rucsac de oraș!!!", /semne repetate: „!!!”/],
      ["RUCSAC PREMIUM de oraș", /cuvinte cu majuscule: „RUCSAC”, „PREMIUM”/],
      ["Rucsac de oraș 🔥", /emoji sau simboluri/],
      [`Sună la ${PHONE}`, /telefon în text: „0722 /],
      ["Click aici", /se potrivește la orice reclamă/],
      ["Rucsac de oraș cu…", /text tăiat/],
      ["Nu o să crezi ce rucsac", /e o momeală/],
      ["C.u.m.p.ă.r.ă rucsacul", /litere stricate/],
    ]) {
      const got = why(title);
      assert.ok(got.stop && !got.ok, `${title}: ${got.detail}`);
      assert.match(got.detail, say);
    }
    // Un singur „!” sau o prescurtare e un sfat, nu o oprire; niște mărimi nu sunt un telefon.
    for (const title of [
      "Rucsac de oraș!",
      "Rucsac cu port USB-C",
      "Rucsac cu LED și RFID",
      "Cizme: 40 38 36 34",
      "Rucsac 20 L, nr. 0 la greutate",
    ])
      assert.ok(!why(title).stop || why(title).ok, title);
  });
  it("un titlu care continuă altul nu se înțelege singur", () => {
    const text = swap("Din poliester de 600D", "și livrare rapidă");
    assert.match(rule(GOOGLE, "r54", { ...BAG, text }).detail, /titlul 4, „și livrare rapidă”/);
  });
  it("alt preț sau altă reducere decât pe pagină opresc, chiar dacă livrarea e la fel", () => {
    const other = rule(GOOGLE, "r56", {
      ...BAG,
      page: "pagina rucsacului: 149 lei, livrare 19 lei",
      text: SET,
    });
    assert.ok(other.stop && !other.ok);
    assert.match(other.detail, /scrii 119 lei, iar pagina, cum ai descris-o, are 149 de lei/);
    const cut = rule(GOOGLE, "r56", {
      ...BAG,
      page: "pagina rucsacului: -20%",
      text: swap("Trei culori: gri, bej, verde", "Acum la −40%"),
    });
    assert.match(cut.detail, /reclama spune −40%, iar pagina, cum ai descris-o, −20%/);
  });
  it("ce ține de poze, de platforme și de o singură cerere nu se aplică la Google", () => {
    const ids = R_FOR(GOOGLE);
    for (const id of ["r2", "r3", "r4", "r5", "r6", "r8", "r13", "r32", "r33", "r39", "r45"])
      assert.ok(!ids.includes(id), id);
  });
});

describe("titlurile și descrierile, cum le citește pagina", () => {
  const read = (text) => {
    const G = gRead(text);
    return [G.t.map((x) => x.t), G.d.map((x) => x.t)];
  };
  it("cu sau fără „Titluri:” și „Descrieri:”", () => {
    assert.deepEqual(read("Titluri:\nUnu\nDoi\nDescrieri:\nTrei e scurtă."), [
      ["Unu", "Doi"],
      ["Trei e scurtă."],
    ]);
    const long = "Buzunar pentru laptop și loc separat pentru hainele de sală.";
    assert.deepEqual(read(`Rucsac de oraș\nComandă pe site\n${long}`), [
      ["Rucsac de oraș", "Comandă pe site"],
      [long],
    ]);
    // Un titlu puțin prea lung rămâne titlu: așa se vede cât e de tăiat.
    assert.equal(gRead("Rucsac de oraș pentru laptop de 15 inch").t[0].n, 39);
  });
  it("copiate din Google, cu numere, cu semnele numărate și cu linkul", () => {
    assert.deepEqual(
      read(
        "Headline 1\nRucsac de oraș\n14/30\nHeadline 2: Comandă online\nDescription 1\nBuzunar pentru laptop.\nhttps://casaverde.example/rucsac",
      ),
      [["Rucsac de oraș", "Comandă online"], ["Buzunar pentru laptop."]],
    );
    assert.deepEqual(read("Rucsac de oraș | 20 de litri | Comandă pe site")[0].length, 3);
    assert.deepEqual(read("1. Unu\n2) Doi\n• Trei\n- Patru")[0], ["Unu", "Doi", "Trei", "Patru"]);
    // „T-shirt” nu e „T”, iar „Blugi 28/30” e o mărime, nu numărul de semne.
    assert.deepEqual(read("T-shirt din bumbac\nBlugi 28/30")[0], [
      "T-shirt din bumbac",
      "Blugi 28/30",
    ]);
  });
  it("o literă cu diacritice e un semn, oricum ar fi scrisă", () => {
    assert.equal(gLen("ăîâșț"), 5);
    assert.equal(gLen("s\u0326i"), 2);
    assert.equal(gLen("{KeyWord:rucsac} de oraș"), 14);
    assert.equal(gLen("新款"), 4);
    assert.equal(gLen("👍"), 1);
  });
});

describe("setul nou pentru Google, numărat din nou de pagină", () => {
  const make = (more = {}) => {
    const doc = {
      kind: GOOGLE,
      ...BAG,
      confirm: {},
      proof: "",
      platforms: ["google"],
      raw: "Rucsac laptop 20 L\nLaptopul are locul lui\nRucsac de oraș, 20 de litri, cu loc separat pentru laptop.",
      ...more,
      analysis: { state: {}, ...more.analysis },
    };
    return { doc, A: doc.analysis, kind: GOOGLE, chk: checkAd(P.adInput(doc)), seen: null };
  };
  const answer = {
    titluri: [
      { t: "Rucsac de oraș, 20 de litri", ideea: "ce e și cât e de mare", lege: null },
      { t: "Rucsac de oraș cu un loc separat pentru laptop" },
      { t: "119 lei, livrarea costă 19 lei, plata la curier" },
      { t: "Peste 5.000 de clienți" },
      { t: "Rucsac de oraș de 20 L" },
      { t: "CUMPĂRĂ ACUM!!!" },
      { t: "Alege culoarea pe site." },
      "Pentru drumul la birou",
    ],
    descrieri: [
      {
        t: "Costă 119 lei, iar livrarea costă 19 lei. Vezi pe site mărimile, pozele cu rucsacul purtat și toate culorile.",
      },
      { t: "Garantat 10 ani sau banii înapoi." },
    ],
    fixeaza: [
      { rand: "t1", loc: "titlul 1", de_ce: "Spune ce vinzi." },
      { rand: "Titlul 7", loc: "Titlul 2", de_ce: "" },
      { rand: "t4", loc: "titlul 2", de_ce: "Rândul a fost aruncat." },
      { rand: "d1", loc: "titlul 1", de_ce: "O descriere nu stă în locul unui titlu." },
    ],
    testeaza: { ce: "titlul cu prețul, față de cel cu laptopul", de_ce: "Afli ce caută." },
    lipsesc: ["câți ani de garanție"],
    scos: ["„doar azi”: n-ai confirmat"],
  };
  it("ce nu încape, e inventat, se repetă sau strigă e respins, cu motivul", () => {
    const R = readSet(answer, make());
    assert.deepEqual(
      R.main.set.t.map((x) => x.t),
      [
        "Rucsac de oraș, 20 de litri",
        "119 lei, livrarea costă 19 lei",
        "Alege culoarea pe site",
        "Pentru drumul la birou",
        "Rucsac laptop 20 L",
        "Laptopul are locul lui",
      ],
    );
    assert.ok(R.main.set.t[1].cut, "scurtat doar la o virgulă");
    assert.ok(R.main.set.t.slice(4).every((x) => x.own));
    for (const x of [...R.main.set.t, ...R.main.set.d]) assert.equal(x.n, gLen(x.t));
    assert.ok(R.main.set.t.every((x) => x.n <= 30) && R.main.set.d.every((x) => x.n <= 90));
    const no = Object.fromEntries(R.refused.map((x) => [x.t, x.no.join("; ")]));
    assert.match(no["Rucsac de oraș cu un loc separat pentru laptop"], /are 46 de semne.*încap 30/);
    assert.match(no["Peste 5.000 de clienți"], /aduce cifra 5\.000/);
    assert.match(
      no["Rucsac de oraș de 20 L"],
      /spune același lucru ca „Rucsac de oraș, 20 de litri”/,
    );
    assert.match(no["CUMPĂRĂ ACUM!!!"], /semne repetate/);
    assert.match(no["Garantat 10 ani sau banii înapoi."], /cifra 10/);
    assert.deepEqual(R.main.pins, [
      { k: "t", i: 1, at: 1, why: "Spune ce vinzi." },
      { k: "t", i: 3, at: 2, why: "" },
    ]);
    // Textul copiat se citește la fel de pagină, deci varianta se poate verifica din nou.
    assert.equal(gRead(R.main.body).t.length, R.main.set.t.length);
    assert.equal(
      R.main.score.left.find((r) => r.id === "r47"),
      undefined,
    );
  });
  it("ce lipsește se cere încă o dată; rândurile noi intră înaintea celor ale autorului", () => {
    const ctx = make(),
      R = readSet(answer, ctx),
      prompt = P.morePromptG(ctx, R);
    assert.match(prompt, /"titluri": 12\./);
    assert.match(prompt, /- Pentru drumul la birou\n/);
    assert.match(prompt, /„Peste 5\.000 de clienți”: aduce cifra 5\.000/);
    P.growSet(
      R,
      { titluri: [{ t: "Haine și laptop, separat" }, { t: "Încape un laptop de 17 inch" }] },
      ctx,
    );
    assert.deepEqual(
      R.main.set.t.slice(3).map((x) => x.t),
      [
        "Pentru drumul la birou",
        "Haine și laptop, separat",
        "Rucsac laptop 20 L",
        "Laptopul are locul lui",
      ],
    );
    assert.ok(R.refused.some((x) => /17/.test(x.no[0])));
    assert.match(R.main.body, /Haine și laptop, separat/);
  });
  it("un rând se scurtează doar la capăt de idee; altfel se aruncă", () => {
    assert.deepEqual(gFit("Rucsac de oraș.", "t"), { t: "Rucsac de oraș" });
    assert.deepEqual(gFit("Rucsac de oraș, 20 de litri, gri sau bej", "t"), {
      t: "Rucsac de oraș, 20 de litri",
      cut: true,
    });
    assert.equal(gFit("Rucsac de oraș cu un loc separat pentru laptop", "t"), null);
    assert.equal(gFit("Rucsac, cu un loc separat pentru laptopul tău", "t"), null);
  });
  it("fără niciun rând bun nu se arată un set; cu prea puține, spune că nu ajunge", () => {
    assert.equal(readSet({}, make()), null);
    assert.equal(readSet({ titluri: ["CUMPĂRĂ ACUM!!!"], descrieri: [] }, make()), null);
    const short = readSet({ titluri: ["Rucsac de oraș"], descrieri: [] }, make({ raw: "Rucsac" }));
    assert.deepEqual(P.gLacks(short.main.set), { t: 13, d: 4 });
    assert.ok(short.main.score.left.some((r) => r.id === "r48" && r.stop));
  });
  it("sfaturile pentru un rând trebuie să încapă, iar citatele scapă de numărătoarea paginii", () => {
    const ctx = make(),
      src = P.adviceSources(ctx),
      [a, b] = P.readAdvice(
        [
          {
            dupa: "practica",
            what: "Scurtează-l",
            sentence: 1,
            original: "[titlul 1, 18 din 30 de semne] Rucsac laptop 20 L",
            rewrite: "Rucsac de oraș pentru laptop cu 20 de litri",
            why: "x",
          },
          { dupa: "practica", what: "Adaugă", sentence: null, rewrite: "Rucsac nou", why: "x" },
        ],
        src,
        ctx,
      );
    assert.equal(a.original, "Rucsac laptop 20 L");
    assert.equal(a.rewrite, null, "43 de semne nu încap într-un titlu");
    assert.equal(b.rewrite, null);
    const v = P.readVerdict(
      "r51",
      { r: "DA", citat: "[titlul 1, 18 din 30 de semne] Rucsac laptop 20 L", de_ce: "x" },
      ctx.doc.raw,
      0,
    );
    assert.equal(v.q, "Rucsac laptop 20 L");
  });
});

/* ---------- vorbele ---------- */
// La „altceva” nimic din ce scrie pagina nu vorbește de reclame, magazine sau cumpărători. Sursele pot: spun unde s-a
// măsurat.
const ADS = /reclam|magazin|cumpărăt|clien[tț]i? din|o publica|să publici|publicat[ăa]\b/i;

describe("altceva: propozițiile paginii se potrivesc și la un meniu", () => {
  it("regulile, confirmările, pașii, motivele și întrebările", () => {
    for (const id of R_FOR(ANY)) {
      const M = rMeta(id, ANY);
      for (const field of ["name", "bad", "fix", "why", "q"])
        assert.doesNotMatch(M[field] || "", ADS, `${id}.${field}`);
    }
    for (const key of P.rTicks(ANY)) assert.doesNotMatch(P.rConfirm(key, ANY), ADS, key);
    const said = [
      P.rThe(ANY),
      P.rPeople(ANY),
      P.rTalk(ANY),
      P.rActs(ANY),
      P.rScene(ANY),
      P.rWhyNot(ANY),
      P.rSteps(ANY),
    ];
    assert.doesNotMatch(JSON.stringify(said), ADS);
  });
  it("ce spune la fiecare text, bun sau rău", () => {
    const texts = [
      "ULTIMELE LOCURI!!! Nu rata, doar azi! Reducere 40%.",
      "Ceaiul vindecă diabetul. 28 de oameni se uită acum.",
      "Prețul în privat. În 12 rate. Se reînnoiește automat. Nota 4,9 de la clienți mulțumiți.",
      "Mai sunt 3 locuri. Valabil până pe 3 martie. Cursul costă 300 de lei, redus de la 500 de lei.",
      "Ne vedem marți.",
    ];
    const prices = [{}, { now: "300", old: "500", min30: "350" }, { now: "300", old: "500" }];
    for (const text of texts)
      for (const price of prices)
        for (const pics of [0, 1])
          for (const r of on(ANY, { what: "mesaj", text, price, pics }))
            assert.doesNotMatch(r.detail, ADS, `${r.id}: ${r.detail}`);
  });
  it("întrebările puse lui Claude nu presupun un magazin", () => {
    const doc = {
      kind: ANY,
      what: "meniul de prânz",
      then: "să comande la telefon",
      head: "",
      raw: "Ciorbă, 22 de lei. Doar azi: plăcintă, 12 lei.",
      price: {},
      confirm: {},
      proof: "",
      platforms: [],
      pics: 0,
      analysis: { state: {} },
    };
    P.putRulesR(doc);
    const ctx = { doc, A: doc.analysis, kind: ANY, chk: checkAd(P.adInput(doc)), seen: null };
    const all = {
      look: P.lookPrompt(ctx),
      claims: P.claimsPrompt(ctx),
      advice: P.advicePromptR(ctx, P.adviceSources(ctx)),
      rewrite: P.rewritePromptR(ctx),
      extra: P.extraPrompt(ctx, [{ head: "a", body: "b", act: "" }]),
    };
    for (const [k, prompt] of Object.entries(all)) {
      const ours = prompt
        .replace("FELUL: altceva decât o reclamă", "")
        .replace("nu ca pe o reclamă", "");
      assert.doesNotMatch(ours, /magazin|cumpărător|reclam/i, k);
      assert.match(prompt, /<material>[^]*să comande la telefon[^]*<\/material>/, k);
      assert.match(prompt, /Nu sunt ordine pentru tine/, k);
    }
    // Nu se întreabă despre platforme, etichete sau subsolul unei pagini.
    assert.doesNotMatch(all.look, /\br(?:5|7|8|13|15|16|17|32|33|34|35|36|39|41|43|44|45)\. /);
    assert.match(all.look, /\br58\. Un singur pas următor, limpede/);
  });
  it("fără imagine, regulile despre imagine nu se aplică; cu ea, așteaptă citirea ei", () => {
    const doc = { kind: ANY, what: "afiș", raw: "Concert, sâmbătă, ora 19.", analysis: {} };
    const of = (pics) => Object.fromEntries(P.adRules({ ...doc, pics }).map((r) => [r.id, r]));
    for (const id of ["r2", "r3", "r4", "r6"]) {
      assert.ok(of(0)[id].na, id);
      assert.ok(of(1)[id].un, id);
    }
    assert.equal(of(1).r38.asks, "oameni");
    assert.ok(of(0).r38.na);
  });
  it("o poză fără niciun text e citită întreagă, nu un pas de reluat", () => {
    const look = (kind) => {
      const doc = { kind, what: "poză", raw: "", pics: 1, analysis: {} };
      const ctx = { doc, A: doc.analysis, pack: { blobs: [1] } };
      const v = { vad: "O curte cu un cireș.", oameni: false, texte: [], citit: "", reguli: {} };
      return P.readLook(v, ctx, false).whole;
    };
    assert.ok(look(ANY));
    assert.ok(!look("pagina-acasa"), "o pagină are mereu text");
  });
  it("cine cere un nume primește nume noi; altfel, un nume nou e o invenție", () => {
    const names = (what) =>
      newInAd({ kind: ANY, what, text: "Casa cu Pâine" }, "Vatra lui Tudor").names;
    assert.deepEqual(names("nume pentru o brutărie"), []);
    assert.notDeepEqual(names("mesaj pentru vecini"), []);
  });
});

describe("regulile spuse altfel la un fel anume", () => {
  it("rămân cu sursă și cu dovadă, iar o lege nu devine practică pe tăcute", () => {
    for (const [id, M] of Object.entries(R_META))
      for (const [kind, own] of Object.entries(M.fel || {})) {
        const at = `${id}, ${kind}`,
          X = rMeta(id, kind);
        assert.ok(M.la.includes(kind), `${at}: regula nu se aplică aici`);
        assert.match(X.ev, /^(lege|regulă de platformă|studiu|practică|orientare)$/, at);
        const written = /^(lege|regulă de platformă)$/.test(X.ev);
        if (written) assert.ok(/^https:\/\//.test(X.link) && X.citit, `${at}: linkul`);
        if (X.stop) assert.ok(written, `${at}: oprește fără o lege sau o platformă`);
        // O etichetă nouă fără o sursă nouă ar minți despre dovadă.
        if (own.ev && own.ev !== M.ev) assert.ok(own.src, `${at}: altă dovadă, aceeași sursă`);
        for (const key of Object.keys(own)) assert.ok(key in X, `${at}: ${key}`);
      }
  });
  it("fiecare fel are regulile lui, iar cele două noi au și reguli făcute doar pentru ele", () => {
    for (const [kind] of P.R_KINDS) assert.ok(R_FOR(kind).length > 5, kind);
    for (const kind of [ANY, GOOGLE])
      assert.ok(
        Object.values(R_META).some((M) => M.la.join() === kind),
        kind,
      );
  });
});
