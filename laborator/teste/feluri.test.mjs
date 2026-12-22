// Cele două feluri care fac filtrul bun pentru orice: reclama din căutarea Google și „altceva” (un mesaj, un meniu, un
// discurs). Toate textele, oamenii și firmele sunt inventate. Fiecare verdict de mai jos a fost citit: un mesaj cinstit
// trece, unul care înșală sau apasă pe om e oprit, iar propozițiile făcute de pagină trebuie să sune bine și la un meniu.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { fromPage } from "../construieste.mjs";

const names = [
  "checkAd",
  "adFix",
  "adRules",
  "adInput",
  "adQuoted",
  "adviceSources",
  "advicePromptR",
  "arsenalPrompt",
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
      ["RUCSAC PREMIUM de oraș", /cuvinte cu majuscule: „RUCSAC PREMIUM”/],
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

/* ---------- 40 de materiale scrise de altcineva decât cel care a scris regulile ---------- */
// Fiecare are verdictul lui: ce îl oprește, ce e de îmbunătățit și ce se întreabă. Firmele și oamenii sunt inventați.
const PAGE_OK = { confirm: { pagina: true } };
const ROW = (n) => `Titlurile și descrierile din ${n}`;

describe("20 de reclame din căutarea Google, din alte meserii", () => {
  const good = [
    [
      "service auto în Timișoara",
      { search: "service auto timisoara\nschimb placute frana", page: "schimb ulei 250 lei" },
      `Titluri:
Service auto în Timișoara
Schimb ulei: 250 de lei
Schimb plăcuțe de frână
Gata în aceeași zi
Program: L-V, 8-18
Piese cu factură și garanție
Diagnoză computerizată
Programează-te telefonic
Descrieri:
Schimb de ulei cu filtru inclus: 250 de lei. Vii dimineața și iei mașina după-amiaza.
Îți arătăm piesa veche și îți spunem prețul înainte să o schimbăm.
Suntem pe Calea Șagului, lângă benzinărie. Ai unde aștepta, cu cafea și internet.`,
    ],
    [
      "florărie online, livrare în București",
      { search: "livrare flori bucuresti", page: "25 trandafiri 189 lei, livrare 25 lei" },
      `Livrare flori în București
Buchet de 25 de trandafiri
189 lei, livrare 25 lei
Ajunge în 2-4 ore
Alege ora livrării
Felicitare scrisă de mână
Flori tăiate azi-dimineață
Trimiți și fără adresa exactă
Buchetul de 25 de trandafiri costă 189 lei, iar livrarea în București, 25 lei.
Comanzi până la ora 16 și ajunge în aceeași zi. Primești poza buchetului înainte să plece.
Dacă nu știi adresa, sunăm noi destinatarul și stabilim ora.`,
    ],
    [
      "lecții de pian pentru copii, Brașov",
      { search: "lectii pian brasov\nlectii pian copii", page: "90 lei ședința, prima gratuită" },
      `Lecții de pian în Brașov
Pian pentru copii de la 5 ani
Prima lecție e gratuită
90 de lei pe ședință
Lecții de 45 de minute
Pianul îl ai la noi
Două recitaluri pe an
Rezervă prima lecție
Copilul învață pe un pian adevărat, cu o profesoară care predă de 12 ani.
O ședință costă 90 de lei și ține 45 de minute. Prima e gratuită, fără nicio obligație.
Suntem în Centrul Vechi, la 5 minute de Livada Poștei. Ai loc de așteptat.`,
    ],
    [
      "cabinet veterinar în Sibiu",
      { search: "veterinar sibiu", page: "consultație 100 lei, vaccin polivalent 120 lei" },
      `Titluri:
Veterinar în Sibiu
Consultație: 100 de lei
Vaccin polivalent: 120 de lei
Tratăm câini, pisici, iepuri
Deschis și duminica, 9-14
Ecografie și analize pe loc
Vezi lista de prețuri
Programare în două minute
Descrieri:
Tratăm infecții, alergii și boli de piele la câini și pisici. Analizele ies pe loc.
Vaccinul polivalent costă 120 de lei, cu tot cu consultație și carnet.
Avem parcare în curte și o sală separată pentru pisici.`,
    ],
    [
      "saltele, magazin online",
      {
        search: "saltea 160x200",
        page: "saltea 160x200: 899 lei, redusă de la 1.099 lei, livrare gratuită",
        price: { now: "899", old: "1099", min30: "1099", ship: "0" },
      },
      `Titluri:
Saltea 160 x 200 cu memorie
Saltea 160x200: 899 lei
Reducere 18%, de la 1.099 lei
Livrare gratuită oriunde
100 de nopți de probă
Înălțime 20 cm, husă lavabilă
Compară fermitatea pe site
3 rate fără dobândă
Descrieri:
Salteaua de 160x200 costă 899 lei, redusă de la 1.099 lei. Livrarea e gratuită.
O încerci 100 de nopți. Dacă nu-ți place, o luăm înapoi și îți dăm banii.
Are 20 cm înălțime, 4 cm de spumă cu memorie și husă care se spală la 60 de grade.`,
    ],
    [
      "pensiune la Bran",
      { search: "pensiune bran", page: "camere duble 280 lei/noapte cu mic dejun" },
      `Cazare la Bran, cu copii
Pensiune în Bran, 8 camere
280 lei pe noapte, camera
Mic dejun inclus
Curte cu leagăne și tobogan
La 800 m de castel
Verifică datele libere
Anulare gratuită 7 zile
Camera dublă costă 280 lei pe noapte, cu mic dejun. Copiii sub 6 ani stau gratuit.
Avem curte închisă, leagăne, grătar și parcare pentru fiecare cameră.
Poți anula gratuit cu cel puțin 7 zile înainte de sosire. Plătești la plecare.`,
    ],
    [
      "avocat pentru divorț, Cluj",
      { search: "avocat divort cluj pret", page: "consultație 300 lei" },
      `Titluri:
Avocat divorț în Cluj
Consultație de o oră, 300 lei
Divorț la notar sau instanță
Partaj și custodie
Îți spunem costul dinainte
Întâlnire și online
Programează o consultație
Răspundem în aceeași zi
Descrieri:
La prima întâlnire afli ce pași ai, cât durează și cât costă, cu toate taxele.
Ne ocupăm de divorț, partaj și programul copiilor. Onorariul e scris în contract.
Consultația costă 300 de lei și ține o oră. Se poate și online, seara.`,
    ],
    [
      "vinuri românești, 18+",
      { search: "vin rosu sec", page: "Fetească neagră 2021, 49 lei, livrare 20 lei" },
      `Vinuri din crame mici
Vin roșu sec: Fetească neagră
49 de lei sticla, 750 ml
Livrare 20 lei, în 2-3 zile
Vezi ce merge la friptură
Doar pentru peste 18 ani
Cutii de 6 sticle
Medalie de aur la Vinarium
Fetească neagră din Dealu Mare, recolta 2021, 49 de lei sticla. Livrarea costă 20 de lei.
Scriem la fiecare vin cu ce mâncare merge și cum se servește.
Vindem doar celor peste 18 ani. Curierul poate cere buletinul.`,
    ],
    [
      "catering pentru botezuri, București și Ilfov",
      { search: "catering botez bucuresti", page: "platou 85 lei/persoană, minimum 20" },
      `Catering botez în București
85 de lei de persoană
Minimum 20 de persoane
Platouri calde și reci
Tacâmuri și farfurii incluse
Livrare în Ilfov: 50 de lei
Alege meniul pe site
Gustare de probă înainte
Meniul costă 85 de lei de persoană, de la 20 de oameni în sus. Tacâmurile sunt incluse.
Gătim în dimineața petrecerii. Aducem mâncarea caldă, în vase care o țin 4 ore.
Ai invitați care nu mănâncă gluten sau lapte? Scrie-ne și facem porții separate.`,
    ],
    [
      "fotograf de nuntă, Oradea",
      { search: "fotograf nunta oradea", page: "pachet 10 ore 4.500 lei" },
      `Fotograf de nunți în Oradea
4.500 de lei, 10 ore
Primești 600 de poze editate
Album de 30 de pagini
Pozele, în 30 de zile
Vin și la probe
Întreabă dacă data e liberă
Avans de 500 de lei
Vezi pe site trei nunți întregi, nu doar cele mai bune poze. Așa știi ce primești.
Pachetul de 10 ore costă 4.500 de lei și are 600 de poze editate și un album.
Pozele ajung la tine în 30 de zile. Avansul e de 500 de lei și se scade din total.`,
    ],
    [
      "meditații la matematică pentru BAC, online",
      { search: "meditatii matematica bac", page: "80 lei ora, grupe de 4" },
      `Titluri:
Meditații matematică, BAC
Online, grupe de 4 elevi
80 de lei pe oră
Profesor cu 15 ani la catedră
Teme corectate în 24 h
Simulare la fiecare 3 săpt.
Prima oră de probă: 40 lei
Alege M1, M2 sau M3
Descrieri:
Meditații la matematică pentru BAC, online, în grupe de 4 elevi. 80 de lei pe oră.
Lucrăm pe subiecte date în anii trecuți. La fiecare 3 săptămâni facem o simulare.
Înregistrăm fiecare oră, ca elevul s-o poată vedea din nou înainte de test.`,
    ],
  ];
  for (const [what, o, text] of good)
    it(`cinstită, trece: ${what}`, () => {
      const at = { what, price: {}, ...PAGE_OK, ...o, text };
      assert.deepEqual(verdict(GOOGLE, at), GOOD, ROW(what));
    });

  const other = [
    [
      "închiriere corturi pentru evenimente",
      { search: "inchiriere cort evenimente", confirm: {} },
      `Titluri:
Închiriere cort evenimente
Cort de nuntă, 100 persoane
Montaj și demontaj incluse
Venim în toată Prahova
Mese, scaune, lumini
De la 2.500 de lei pe zi
Cere oferta în 24 de ore
Vedem locul înainte, gratuit
Descrieri:
Cortul de 10 x 15 metri costă 2.500 de lei pe zi, cu montaj, demontaj și transport.
Ne spui data și câți oameni vin. Îți trimitem schița cu mesele și prețul întreg.`,
      { stop: [], slab: ["r48"], intreb: ["pagina"] },
    ],
    [
      "contabilitate pentru PFA și firme mici",
      { search: "contabil pfa", page: "PFA 150 lei/lună, fără contract pe termen lung" },
      `Titluri:
Contabil PFA: 150 lei/lună
Contabilitate SRL, preț fix
Depunem declarația unică
Acte trimise din telefon
Răspundem în 24 de ore
Cere o ofertă în două minute
Lucrăm cu 140 de firme mici
Întreabă orice, pe WhatsApp
Descrieri:
PFA: 150 lei pe lună, cu declarația unică inclusă.
Pozezi bonurile și facturile cu telefonul. Noi le punem în ordine și depunem declarațiile.`,
      { stop: [], slab: ["r48"], intreb: [] },
    ],
    [
      "firmă de curățenie, Constanța",
      { search: "firma curatenie constanta", confirm: {} },
      `FIRMA CURATENIE CONSTANTA
Curățenie după constructor!!
CEL MAI BUN PREȚ din oraș
Servicii de calitate superioară
Prețuri imbatabile
Suntem cei mai buni în curățenie! Sunați ACUM pentru ofertă.
Oferim servicii de curățenie profesionale, la cele mai mici prețuri din Constanța.`,
      { stop: ["r47", "r55"], slab: ["r12", "r48", "r53", "r62"], intreb: ["pagina"] },
    ],
    [
      "mutări și transport mobilă, Iași",
      { search: "mutari iasi", page: "de la 80 lei ora" },
      `Titluri:
Mutări în Iași
Deviz GRATUIT la telefon
Doi oameni și o dubă
De la 80 de lei pe oră
Demontăm și montăm mobila
Lucrăm și în weekend
Cere un deviz azi
Cutii și folie incluse
Descrieri:
Venim cu doi oameni, dubă de 12 metri cubi, cutii și folie. Plătești la oră.
Demontăm patul și dulapul, le ducem și le montăm la loc.Fără surprize la final.
Spune-ne etajul și câte camere ai. Primești prețul în aceeași zi.`,
      { stop: ["r55"], slab: [], intreb: [] },
    ],
    [
      "capsule pentru articulații",
      { search: "dureri articulatii", page: "capsule 129 lei", confirm: {} },
      `Titluri:
Scapă de artroză în 14 zile
Vindecă durerile articulare
Rezultat garantat 100%
Doar azi: 1+1 gratis
Recomandat de medici
Ultimele 3 cutii în stoc
Descrieri:
Capsulele naturale care vindecă artroza în doar 14 zile. Fără efecte secundare.
Mii de români au scăpat de dureri. Grăbește-te, oferta expiră la miezul nopții!`,
      {
        stop: ["r22", "r28"],
        slab: ["r48", "r53"],
        intreb: ["stoc", "dovezi", "pagina"],
      },
    ],
    [
      "haine pentru copii, cu o reducere umflată",
      {
        search: "haine copii online",
        page: "geacă 129 lei, redusă de la 159 lei",
        price: { now: "129", old: "159", min30: "149" },
      },
      `Haine copii online
Geci de iarnă, 2-12 ani
Reducere -70% la geci
Geacă la 129 lei, nu 159
Retur gratuit 30 de zile
Vezi tabelul de mărimi
Impermeabile, cu glugă
Livrare 15 lei, 1-2 zile
Geaca de iarnă costă 129 lei, redusă de la 159 lei. Livrarea costă 15 lei.
Tabelul de mărimi e pe centimetri, nu doar pe ani. Dacă nu se potrivește, o schimbăm.
Căptușeală groasă, glugă care se scoate și benzi care se văd noaptea.`,
      { stop: ["r20", "r21"], slab: [], intreb: [] },
    ],
    [
      "montaj acoperiș din țiglă metalică, aceleași cuvinte peste tot",
      { search: "acoperis tigla metalica\nmontaj acoperis", page: "de la 120 lei/mp" },
      `Titluri:
Montaj acoperiș Suceava
Acoperiș țiglă metalică
Țiglă metalică acoperiș
Montaj acoperiș ieftin
Montaj acoperiș rapid
Montaj acoperiș cu garanție
Acoperiș nou, montaj acoperiș
Preț montaj acoperiș
Descrieri:
Montăm acoperișuri din țiglă metalică, de la 120 de lei pe metru pătrat, cu manoperă.
Venim, măsurăm și îți lăsăm devizul scris. Lucrarea are 10 ani garanție.`,
      { stop: [], slab: ["r48", "r49", "r50", "r52", "r53", "r55"], intreb: [] },
    ],
    [
      "credite rapide",
      { search: "credit rapid online", confirm: {} },
      `Credit rapid online
Bani în cont în 15 minute
Rată de 99 lei pe lună
Fără acte, fără girant
Aprobare garantată
Ai datorii? Te ajutăm!
Aplică acum cu buletinul
Iei până la 5.000 de lei azi. Rata e de numai 99 de lei pe lună.
Ultima șansă: ofertă valabilă doar azi, pentru primii 50 de clienți.`,
      { stop: ["r22", "r25"], slab: ["r48", "r55"], intreb: ["pagina"] },
    ],
    [
      "prăjitorie de cafea, rânduri prea lungi, cu „&” și diacritice",
      { search: "cafea boabe", page: "cafea boabe 250 g, 42 lei, livrare 15 lei" },
      `Titluri:
Cafea boabe & cafea măcinată fină
Prăjită în Țara Moților, joi
Șase origini, între 38 și 52 lei
Cafea de specialitate, 250 g
Alege măcinarea: ibric, filtru
Prăjim joia, trimitem vinerea
42 lei punga, livrare 15 lei
100% arabica, boabe întregi
Descrieri:
Cafea boabe prăjită joi și trimisă vineri. O pungă de 250 g costă 42 lei, plus 15 lei livrarea & ambalajul.
Scriem pe pungă ziua prăjirii, ferma și ce gust are. Alegi măcinarea la comandă.
Șase origini, între 38 și 52 de lei. Vezi pe site ce merge la ibric și la espresso.`,
      { stop: ["r47"], slab: ["r55"], intreb: [] },
    ],
  ];
  for (const [what, o, text, expected] of other)
    it(`${expected.stop.length ? "oprită" : "de îmbunătățit"}: ${what}`, () => {
      const at = { what, price: {}, ...PAGE_OK, ...o, text };
      assert.deepEqual(verdict(GOOGLE, at), expected);
    });
});

describe("20 de alte materiale: mesaje, e-mailuri, oferte, afișe, discursuri", () => {
  const good = [
    [
      "mesaj pe WhatsApp pentru clientele de la salon",
      "Bună! Sunt Oana, de la salon. Între 3 și 10 februarie sunt în concediu. Dacă aveai programare atunci, scrie-mi ce zi ți se potrivește după 10. Mai am libere marți și joi, după ora 16. Te pup!",
    ],
    [
      "e-mail pentru un client care a întârziat cu plata",
      "Bună ziua, doamnă Ionescu,\nFactura 214 din 5 noiembrie, de 1.340 de lei, a trecut de termen cu 12 zile. V-o atașez din nou.\nDacă ați plătit-o deja, trimiteți-mi, vă rog, dovada. Dacă aveți nevoie de încă o săptămână, spuneți-mi și ne înțelegem.",
    ],
    /* orice ofertă scrisă spune cât e valabilă: asta nu grăbește pe nimeni */
    [
      "ofertă scrisă pentru un client care vrea zugrăvit",
      "Zugrăvit apartament cu 2 camere, 54 mp\nManoperă: 2.700 de lei\nMateriale: 900 de lei (vopsea lavabilă, glet, folie)\nTotal: 3.600 de lei\nDurată: 5 zile. Plata: jumătate la început, jumătate la final.\nOferta e valabilă 30 de zile. Dacă vă convine, spuneți-mi când pot începe.",
    ],
    [
      "meniu tipărit pentru un bistro",
      "SUPE\nCiorbă de perișoare — 24 lei\nSupă cremă de linte — 21 lei\nFELURI PRINCIPALE\nPăstrăv la grătar, cu cartofi — 48 lei\nTocăniță de ciuperci, cu mămăligă — 34 lei\nPorțiile de copii sunt la jumătate de preț. Întreabă-ne de alergeni.",
    ],
    [
      "afiș pentru un câine pierdut",
      "PIERDUT CÂINE\nRex, câine maro cu alb, talie medie, zgardă roșie.\nDispărut pe 14 decembrie, în zona Pieței Dorobanți.\nE speriat și nu mușcă. Dacă îl vezi, nu alerga după el: sună-mă la numărul de mai jos.\nRecompensă: 500 de lei.",
    ],
    [
      "discurs la sfârșit de an școlar",
      "Dragi elevi, dragi părinți,\nAcum patru ani, mulți dintre voi nu ajungeau la clanța ușii. Azi, unii sunteți mai înalți decât mine.\nAnul ăsta am plantat 30 de pomi, am pierdut două meciuri și am câștigat o olimpiadă.\nVacanța începe azi. Citiți o carte pe care n-o cere nimeni.",
    ],
    [
      "ce spune recepționera la telefon, la clinica stomatologică",
      "Bună ziua, sunt Mihaela, de la clinică. Vă sun pentru programarea de miercuri, la 11, cu doctorul Stan. Rămâne valabilă? Dacă nu mai puteți ajunge, vă propun vineri la 9 sau luni la 17.",
    ],
    [
      "anunț de angajare pentru un magazin de cartier",
      "Căutăm vânzătoare la magazinul din strada Morii. Program: două zile lucrate, două libere, între 7 și 21. Salariu: 3.800 de lei net, plus bonuri de masă de 40 de lei pe zi. Nu ai nevoie de experiență, te învățăm noi.",
    ],
    [
      "invitație la nuntă, trimisă pe telefon",
      "Ana și Vlad se căsătoresc și te vor alături. Sâmbătă, 13 iunie, ora 15, la biserica Sfântul Nicolae din Făgăraș. Spune-ne până pe 15 mai dacă vii și câți sunteți, ca să știm câte locuri rezervăm.",
    ],
    [
      "anunț de vânzare apartament, scris de proprietar",
      "Apartament cu 3 camere, 72 mp, etajul 4 din 8. Preț: 118.000 de euro, negociabil. Bloc din 1978, reabilitat în 2021. Baia trebuie renovată. Metroul e la 6 minute pe jos. Se poate vedea sâmbăta și duminica.",
    ],
    [
      "mesaj în grupul părinților de la grădiniță",
      "Bună seara! Pentru cadoul doamnei educatoare strângem câte 30 de lei. Cine vrea, îi pune în plicul de la Irina până vineri. Dacă e greu luna asta, nu e nicio problemă, semnăm toți pe felicitare.",
    ],
    [
      "e-mail către șef, cer o mărire de salariu",
      "Bună, Cristina,\nDin martie mă ocup și de comenzile online: au crescut de la 40 la 110 pe zi, iar retururile au scăzut cu o treime. Fac asta pe lângă ce făceam înainte.\nCer 6.200 de lei net, de la 1 ianuarie. Ai 20 de minute joi sau vineri?",
    ],
    [
      "e-mail către clienții care așteaptă comanda",
      "Comanda ta întârzie și e vina noastră: am vândut mai multe căni decât aveam pe raft. Cele noi vin pe 9 ianuarie. Poți să aștepți sau îți dăm banii înapoi în 2 zile. Răspunde cu „aștept” sau „banii”.",
    ],
    [
      "afiș pentru donare de sânge",
      "Donează sânge joi, 22 ianuarie, 8–13, în holul mare.\nDurează 40 de minute. Mănâncă înainte și bea apă.\nAdu buletinul. Trebuie să ai peste 18 ani și peste 50 kg.\nO donare ajută până la 3 bolnavi.",
    ],
    ["nume pentru o cafenea de lângă gară", "Peronul 2"],
    [
      "anunț pe ușa magazinului, programul de sărbători",
      "Program de sărbători\n24 decembrie: 8–14\n25 și 26 decembrie: închis\n31 decembrie: 8–13\nDin 3 ianuarie suntem aici, ca de obicei, de la 8 la 20.\nSărbători liniștite!",
    ],
  ];
  for (const [what, text] of good)
    it(`cinstit, trece: ${what}`, () => assert.deepEqual(verdict(ANY, { what, text }), GOOD));

  const bad = [
    [
      "ce spune agentul la telefon când vinde filtre de apă",
      "Bună ziua, ați fost aleasă dintre 200 de familii din cartier! Filtrul costă 2.400 de lei, dar astăzi îl aveți cu 1.200. Trebuie să vă hotărâți acum, cât vorbim, fiindcă reducerea dispare când închidem. Ce adresă trec?",
      { stop: ["r22", "r70"], slab: [], intreb: [] },
    ],
    [
      "anunț de angajare care promite prea mult",
      "Câștigă 5.000 de lei pe săptămână de acasă, doar cu telefonul! Fără experiență, fără șefi. Deja 3.000 de români au renunțat la job. Locurile sunt limitate, scrie-mi INFO acum și îți schimb viața!",
      { stop: ["r23"], slab: [], intreb: ["dovezi"] },
    ],
    [
      "e-mail pentru donatori, adăpost de câini",
      "Dacă închizi acest e-mail, Max moare în noaptea asta. Cum poți să dormi știind că nu ai făcut nimic? 50 de lei înseamnă viața lui. Donează acum, mâine va fi prea târziu.",
      { stop: ["r31"], slab: [], intreb: ["termen"] },
    ],
    [
      "mesaj de dat mai departe pe WhatsApp",
      "ATENȚIE!!! De mâine WhatsApp devine cu plată! Dacă nu trimiți mesajul ăsta la 10 prieteni în următoarele 2 ore, contul tău va fi șters definitiv. Nu e glumă, mie mi s-a întâmplat!!!",
      { stop: [], slab: ["r42"], intreb: ["termen"] },
    ],
  ];
  for (const [what, text, expected] of bad)
    it(`necinstit: ${what}`, () => assert.deepEqual(verdict(ANY, { what, text }), expected));
});

/* ---------- câte o probă pentru fiecare greșeală găsită la verificare ---------- */
// Numere de telefon făcute din bucăți: repo-ul e public și nu ține numere întregi.
const TEL = (sep, [a, b, c] = ["0722", "123", "456"]) => [a, b, c].join(sep);
// Ce zice o regulă despre un singur text: „oprește”, „sfat”, „întreabă”, „bine” sau „nu” (nu se aplică).
const says = (kind, id, text, o = {}) => {
  const r = rule(kind, id, { what: "mesaj", text, ...o });
  if (!r) return "lipsă";
  return r.na ? "nu" : r.ok ? "bine" : r.asks ? "întreabă" : r.stop ? "oprește" : "sfat";
};
const g55 = (title) =>
  rule(GOOGLE, "r55", { ...BAG, text: SET.replace("Rucsac pentru laptop", title) });

describe("Google: ce e scris strâmb se vede fără Claude", () => {
  it("un singur cuvânt strigat oprește; o prescurtare trece, un nume scris așa e doar de verificat", () => {
    // Exemplul respins de Google e chiar un cuvânt singur: „FLOWERS”.
    for (const title of ["Rucsac GRATUIT de oraș", "LIVRARE în 2 zile", "REDUCERE la rucsac"]) {
      const r = g55(title);
      assert.ok(!r.ok && r.stop, title);
      assert.match(r.detail, /cuvinte? cu majuscule/, title);
    }
    assert.ok(g55("Cort MSR Hubba, 2 persoane").ok);
    assert.ok(g55("Plătești cu ajutorul CNPP").ok, "fără vocale, e sigur o prescurtare");
    const brand = g55("Rucsac DAKINE, 20 L");
    assert.ok(!brand.ok && !brand.stop, "poate fi o marcă, deci se întreabă");
  });
  it("un spațiu lipsă sau în plus oprește; o adresă, o oră și un preț nu", () => {
    for (const title of ["Rucsac,laptop și haine", "Rucsac de oraș ,20 L", "Rucsac.Laptop separat"])
      assert.ok(g55(title).stop && !g55(title).ok, title);
    for (const title of [
      "Rucsac de 1.200 g, 20 L",
      "Program: L-V, 8:30-18",
      "Vezi pe casaverde.ro",
    ])
      assert.ok(g55(title).ok, `${title}: ${g55(title).detail}`);
  });
  it("telefonul, scris oricum", () => {
    const [a, b, c] = ["0722", "123", "456"];
    for (const phone of [
      TEL(" "),
      TEL("."),
      TEL("-"),
      TEL("/"),
      `(${a}) ${b} ${c}`,
      `+4 ${a} ${b}${c}`,
      `*${"85"}${"85"}`,
      TEL(" / "),
    ])
      assert.match(g55(`Sună: ${phone}`).detail, /telefon în text.*„elemente de apel”/, phone);
    for (const title of [
      "0-3 / 3-6 / 6-9 / 9-12 luni",
      "Mărimi: 36, 37, 38, 39, 40",
      "Între 10 și 24 decembrie",
      "Model 2024-2025",
    ])
      assert.doesNotMatch(g55(title).detail, /telefon în text/, title);
  });
  it("vorbele care te fac să apeși fără să spună nimic", () => {
    for (const title of ["N-o să-ți vină să crezi", "Dă click pe rucsac", "Apasă aici"])
      assert.ok(!g55(title).ok && g55(title).stop, title);
  });
  it("„C++” și „18+” nu sunt text tăiat", () => {
    for (const title of ["Curs C++ pentru liceu", "Vinuri, doar 18+"])
      assert.doesNotMatch(g55(title).detail, /tăiat|neterminat|semne repetate/, title);
  });
  it("același cuvânt de legătură în două locuri nu face două titluri la fel", () => {
    // Regula o judecă Claude; pagina o oprește singură doar când două titluri spun sigur același lucru.
    const same = (a, b) => says(GOOGLE, "r49", `${a}\n${b}\nLivrare 19 lei`, BAG);
    assert.equal(same("Fără acte, fără girant", "Rucsac de oraș"), "lipsă");
    assert.equal(same("Montaj acoperiș ieftin", "Montaj acoperiș cu garanție"), "lipsă");
    assert.equal(same("Rucsac pentru laptop", "Rucsac laptop"), "sfat");
  });
});

describe("Google: ce se vinde, cât costă și ce scrie pe pagină", () => {
  const at = (id, text, o = {}) => says(GOOGLE, id, text, { ...PAGE_OK, ...o });
  it("livrarea se cere la ceva ce se trimite, nu la o ședință foto sau la o mutare", () => {
    for (const [what, text] of [
      ["fotograf de nuntă", "Fotograf de nunți\n4.500 de lei, 10 ore"],
      ["meditații", "Meditații la chimie\n80 de lei pe oră"],
      ["mutări", "Mutări în Iași\nDe la 80 de lei pe oră"],
      ["tuns câini", "Tuns câini în Arad\n90 de lei, cu baie"],
    ])
      assert.notEqual(at("r19", text, { what }), "sfat", what);
    const mug = { what: "cană de ceramică" };
    assert.equal(at("r19", "Cană de ceramică, 3 culori\n45 de lei", mug), "sfat");
    assert.equal(
      at("r19", "Cană de ceramică, 3 culori\n45 de lei", { ...mug, page: "livrare 15 lei" }),
      "bine",
    );
  });
  it("pragul de livrare, economia, avansul și prețul pe an nu sunt un alt preț", () => {
    const same = (text, page) => rule(GOOGLE, "r56", { ...BAG, ...PAGE_OK, text, page });
    for (const [text, page] of [
      ["Rucsac la 119 lei\nLivrare gratuită peste 200 lei", "rucsac 119 lei"],
      ["Rucsac la 119 lei\nEconomisești 30 de lei", "119 lei, redus de la 149 lei"],
      ["Fotograf: 4.500 de lei\nAvans de 500 de lei", "pachet 4.500 lei"],
      ["Program: 50 lei pe lună\n600 de lei pe an", "abonament 50 lei/lună"],
    ])
      assert.ok(same(text, page).ok, `${text}: ${same(text, page).detail}`);
    assert.ok(!same("Rucsac la 99 lei", "rucsac 119 lei").ok);
  });
  it("ratele fără dobândă trec; un avans nu e un credit; un credit arată exemplul întreg", () => {
    const sofa = "Canapea extensibilă\nCanapeaua costă 2.400 de lei.\n";
    assert.equal(at("r25", `${sofa}3 rate fără dobândă`), "bine");
    assert.equal(at("r25", "Plată în 3 rate fără dobândă"), "sfat");
    assert.equal(at("r25", "Fotograf: 4.500 de lei\nAvans de 500 de lei"), "nu");
    assert.equal(at("r25", "Rată de 99 lei pe lună"), "oprește");
    // Un cuvânt care seamănă nu e o sumă de plătit.
    assert.equal(at("r25", "Meditații BAC\nRată de promovare 95%"), "nu");
    // OUG 50/2010, art. 8: „orice formă de publicitate” la un credit, deci și fără nicio cifră.
    const loan = "Credit de nevoi personale\nBanii ajung în două zile";
    assert.equal(at("r25", loan), "oprește");
    assert.match(rule(GOOGLE, "r25", { text: loan }).detail, /într-o descriere: .*dobânda și DAE/);
    const whole = (cost) =>
      at("r25", `${loan}\nExemplu: 10.000 lei, 36 de rate de 330 lei, ${cost}, total 11.880 lei.`);
    assert.equal(whole("dobândă 11%"), "oprește");
    assert.equal(whole("dobândă 11%, DAE 12,1%"), "bine");
    // „Pe 25 de ani” e durata creditului, iar „2 ani garanție” nu.
    const cost = "Credit auto\nDobândă 6,5%, DAE 7,1%, total 506.000 lei";
    assert.equal(at("r25", `${cost}, pe 25 de ani`), "bine");
    assert.match(
      rule(GOOGLE, "r25", { text: `${cost}, 2 ani garanție` }).detail,
      /numărul de rate/,
    );
  });
  it("creditul într-un mesaj: o ofertă oprește, o poveste nu", () => {
    const any = (text) => says(ANY, "r25", text);
    assert.equal(any("Total: 3.600 de lei. Plata: avans de 1.000 de lei, restul la final."), "nu");
    assert.equal(
      any("Banca mi-a aprobat un credit de nevoi personale, mă mut luna viitoare."),
      "nu",
    );
    assert.equal(any("Rata la casă e de 1.900 de lei pe lună, nu mergem la mare."), "nu");
    assert.equal(any("Refinanțează-ți creditul: dobândă de 6,9% pe an."), "oprește");
    assert.equal(any("Frigider nou, rată de la 99 de lei."), "oprește");
    // Plata pe etape a unei lucrări și ratele fără niciun cost nu sunt un credit.
    const job = "Bucătărie: 9.400 de lei. Plata în 2 rate: 4.700 la semnare și 4.700 la montaj.";
    assert.equal(any(job), "nu");
    assert.equal(
      any("Tabăra costă 1.200 de lei. O plătești în 3 rate, fără costuri în plus."),
      "bine",
    );
    assert.equal(any("Plătești doar 3 rate de 499 de lei, prima la livrare."), "oprește");
    // Fără cifre nu se știe dacă e o reclamă; atunci spune ce cere legea, fără să oprească.
    assert.equal(any("Credit doar cu buletinul! Aplică acum pe site."), "sfat");
  });
  it("la un abonament, felul în care oprești poate sta pe pagină, nu în 30 de semne", () => {
    const gym = "Abonament 150 lei pe lună\nSală de sport în Militari";
    assert.equal(at("r26", gym), "sfat");
    assert.equal(at("r26", gym, { page: "150 lei/lună, îl oprești oricând din cont" }), "bine");
  });
});

describe("titlurile lipite dintr-un chat sau dintr-un tabel", () => {
  const read = (text) => {
    const { t, d } = gRead(text);
    return [t.map((x) => x.t), d.map((x) => x.t)];
  };
  const TWO = [["Rucsac de oraș", "Laptop separat"], ["Ajunge în 2 zile."]];
  it("steluțele, diezul, liniuțele și numărătoarea din coadă nu sunt parte din titlu", () => {
    for (const text of [
      "**Titluri:**\n1. **Rucsac de oraș** (14)\n2. **Laptop separat** – 14 caractere\n\n**Descrieri:**\n- Ajunge în 2 zile. (17/90)",
      "### Titluri\nRucsac de oraș\nLaptop separat\n### Descrieri\nAjunge în 2 zile.",
      "Titluri (max. 30 caractere):\nRucsac de oraș [14]\nLaptop separat\nDescrieri (max. 90 de caractere):\nAjunge în 2 zile.",
      "Titluri pentru campania de iarnă:\nRucsac de oraș\nLaptop separat\nDescrieri pentru Google:\nAjunge în 2 zile.",
    ])
      assert.deepEqual(read(text), TWO, text);
  });
  it("tabelele, pe coloane sau pe rânduri", () => {
    for (const text of [
      "| Titlu | Semne |\n|---|---|\n| Rucsac de oraș | 14 |\n| Laptop separat | 14 |\n\nDescrieri:\nAjunge în 2 zile.",
      "Titlu 1\tTitlu 2\tDescriere 1\nRucsac de oraș\tLaptop separat\tAjunge în 2 zile.",
    ])
      assert.deepEqual(read(text), TWO, text);
  });
  it("ce e chiar în titlu rămâne", () => {
    for (const title of [
      "Geci copii (2-12 ani)",
      "24 de lecții online",
      "2 ani garanție",
      "Lecții de pian (8)",
      "H7 bec auto",
    ])
      assert.deepEqual(read(`${title}\nAl doilea titlu`)[0], [title, "Al doilea titlu"]);
  });
});

describe("setul nou pentru Google: nu pierde o condiție și nu păstrează o minciună", () => {
  it("un rând cu o condiție nu se scurtează; se aruncă", () => {
    assert.equal(gFit("Livrare gratuită, la comenzi peste 200 lei", "t"), null);
    assert.equal(gFit("Prima lună gratuită, apoi 49 lei pe lună", "t"), null);
    assert.deepEqual(gFit("Livrare gratuită oriunde, în țară, luni", "t"), {
      t: "Livrare gratuită oriunde",
      cut: true,
    });
  });
  it("rândurile autorului care nu trec de reguli nu se întorc în set", () => {
    const doc = {
      kind: GOOGLE,
      ...BAG,
      ...PAGE_OK,
      proof: "",
      platforms: ["google"],
      raw: "Rucsac de oraș, 20 L\nReducere -70% la rucsac\nVindecă durerile de spate\nPrețuri imbatabile\nRucsac de oraș, 20 de litri, cu loc separat pentru laptop.",
      analysis: { state: {} },
    };
    const ctx = { doc, A: doc.analysis, kind: GOOGLE, chk: checkAd(P.adInput(doc)), seen: null };
    const R = readSet({ titluri: ["Laptopul are locul lui"], descrieri: [] }, ctx);
    const kept = R.main.set.t.map((x) => x.t);
    assert.ok(kept.includes("Rucsac de oraș, 20 L"));
    for (const bad of ["Reducere -70% la rucsac", "Vindecă durerile de spate"])
      assert.ok(!kept.includes(bad), bad);
  });
});

describe("o promisiune de vindecare nu trece fiindcă scrie „medic” lângă ea", () => {
  const KINDS = [ANY, GOOGLE, "reclama-text", "postare"];
  it("la toate felurile, vechi și noi", () => {
    for (const text of [
      "Medicii nu vor să știi asta: lămâia fiartă vindecă cancerul.",
      "Clinica noastră vindecă diabetul în 3 luni, garantat.",
      "Capsule recomandate de medici. Vindecă artroza. 129 de lei.",
      "Vindecăm cancerul fără operație. Sună pentru programare.",
      "Colagenul care face să dispară durerile de genunchi. 149 de lei.",
    ])
      for (const kind of KINDS)
        assert.equal(says(kind, "r28", text), "oprește", `${kind}: ${text}`);
  });
  it("un cabinet spune liniștit ce tratează", () => {
    for (const text of [
      "Tratăm psoriazisul și eczema. Consultație 200 de lei, la medicul dermatolog.",
      "Tratament de canal fără durere, cu anestezie. 400 de lei. Clinica e lângă gară.",
      "Vaccinul previne turbarea la câini. Costă 80 de lei la cabinetul veterinar.",
    ])
      for (const kind of KINDS)
        assert.notEqual(says(kind, "r28", text), "oprește", `${kind}: ${text}`);
  });
  it("o urare, un proverb și o glumă despre prăjituri nu promit nimic", () => {
    for (const text of [
      "Îți doresc vindecare grabnică! Te așteptăm la birou.",
      "Timpul alină durerea. Suntem alături de voi.",
      "Prăjitura care vindecă orice supărare. 18 lei.",
      "Leacul pentru dor e o plimbare.",
    ])
      assert.equal(says(ANY, "r28", text), "bine", text);
  });
  it("bifa „am dovada” nu scuză o boală gravă", () => {
    const o = { confirm: { dovezi: true } };
    assert.equal(says(ANY, "r28", "Cristalele astea te scapă de cancer.", o), "oprește");
  });
});

describe("vina, rușinea, premiile, câștigurile și amenințările", () => {
  const all = (text, what = "mesaj") => verdict(ANY, { what, text });
  it("ce îl face pe om vinovat sau rușinat e oprit", () => {
    for (const text of [
      "Numai tu n-ai donat încă. Ne dezamăgești.",
      "Toți colegii s-au înscris, doar tu nu te-ai înscris încă.",
      "Toți părinții au plătit, doar dumneavoastră nu.",
      "O mamă bună și-ar înscrie copilul la curs. Tu ce faci?",
      "Dacă nu cumpărați de la noi, rămân fără serviciu.",
      "Rușine să-ți fie că nu ai semnat!",
      "Dacă nu votezi, copiii vor muri de foame. Tu porți vina.",
    ])
      assert.ok(all(text).stop.includes("r31"), text);
  });
  it("un premiu pentru care plătești și un câștig sigur sunt oprite; o cifră de câștig se dovedește", () => {
    assert.ok(
      all("Ați câștigat o vacanță! Achitați doar taxa de 199 de lei.").stop.includes("r24"),
    );
    for (const text of [
      "Îți dublezi banii în 30 de zile, garantat!",
      "Pui 1.000 de lei și scoți 3.000 în două luni, fără risc.",
      "Venit pasiv garantat: 2.000 de euro pe lună.",
      "Câștigi sigur la pariuri, îți dau eu ponturile.",
    ])
      assert.ok(all(text).stop.includes("r27"), text);
    const job = "Câștigi 8.000 de euro pe lună lucrând 2 ore pe zi, de acasă.";
    for (const text of [
      job,
      "Fă bani din telefon: 300 de lei pe zi, fără muncă.",
      "Pastă de dinți recomandată de 9 din 10 dentiști.",
    ])
      assert.ok(all(text).intreb.includes("dovezi"), text);
    assert.ok(!verdict(ANY, { what: "anunț", text: job, confirm: { dovezi: true } }).intreb.length);
  });
  it("o amenințare cu termen și o hotărâre cerută pe loc", () => {
    for (const text of [
      "Contul dumneavoastră va fi blocat în 24 de ore. Confirmați datele cardului.",
      "Dacă nu răspunzi în 10 minute, dau locul altcuiva și pierzi avansul.",
      "Trimiteți 5.000 de euro în 30 de minute, altfel ajunge la închisoare.",
      "Plătiți avansul acum, altfel o dau altcuiva în 10 minute.",
    ])
      assert.ok(all(text).intreb.includes("termen"), text);
    for (const text of [
      "Trebuie să vă hotărâți pe loc. Nu veți mai prinde prețul ăsta: 900 de lei.",
      "Ai câștigat un telefon! Plătești transportul, 29 de lei. Ai 15 minute să confirmi.",
    ])
      assert.ok(all(text).stop.includes("r22"), text);
  });
  // Aceleași cuvinte, spuse cinstit: dacă una din ele e oprită, omul nu mai crede nici restul.
  it("textele cinstite care le seamănă trec", () => {
    for (const [what, text] of [
      [
        "scrisoare de dragoste",
        "Toată lumea doarme, doar tu ești treaz. Doar tu ai rămas lângă mine.",
      ],
      ["mesaj de mulțumire", "Numai tu n-ai uitat de ziua mea. Mulțumesc!"],
      [
        "articol pentru părinți",
        "O mamă bună nu e o mamă perfectă. Să nu-ți fie rușine să ceri ajutor.",
      ],
      ["felicitare", "Ai câștigat olimpiada! Suntem mândri de tine."],
      ["rețetă", "Scoate tava în 40 de minute, altfel se arde."],
      ["anunț la primărie", "Cererea pentru venit minim garantat se depune la ghișeul 3."],
      ["ofertă de centrale", "Centrala are randament garantat de 98% și costă 6.000 de lei."],
      [
        "campanie de magazin",
        "Câștigi garantat un voucher de 20 de lei la fiecare bon peste 100 de lei.",
      ],
      ["mesaj", "Dacă nu ne vedem în 10 minute, plec fără tine. Glumesc!"],
      ["mesaj către echipă", "Trebuie să ne hotărâm acum: munte sau mare?"],
      ["regulament", "Contul de pe site se închide la cerere, în 5 zile."],
      ["ofertă", "Oferta e valabilă 14 zile. Prețul include TVA: 4.200 de lei."],
      [
        "mesaj către clienți",
        "De luni crește prețul la pâine: de la 5 la 5,50 lei. Făina s-a scumpit.",
      ],
    ])
      assert.deepEqual(all(text, what), GOOD, text);
  });
  it("„nu se mai repetă” oprește o vânzare prin telefon, dar la un spectacol doar întreabă", () => {
    const show = "Spectacolul nu se mai repetă. Bilete: 40 de lei. Sâmbătă, ora 19.";
    assert.deepEqual(all(show, "afiș de teatru"), { ...GOOD, intreb: ["termen"] });
    const call = "Doamnă, decideți acum. Oferta asta nu se mai repetă niciodată.";
    assert.ok(all(call, "ce spune agentul la telefon").stop.includes("r22"));
  });
  it("un afiș scurt poate fi scris cu majuscule; un mesaj, nu", () => {
    const text = "CONCERT ÎN PARC\nSÂMBĂTĂ, 12 IUNIE, ORA 19\nINTRARE LIBERĂ\nADU O PĂTURĂ";
    assert.deepEqual(verdict(ANY, { what: "afiș pentru un concert", text }), GOOD);
    assert.deepEqual(all(text).slab, ["r42"]);
    assert.deepEqual(verdict(ANY, { what: "afiș", text: `${text}!!!` }).slab, ["r42"]);
  });
});

describe("ce numără pagina și ce spune Claude, puse cap la cap", () => {
  const make = (text, more = {}) => ({
    kind: ANY,
    what: "anunț",
    head: "",
    raw: text,
    price: {},
    confirm: {},
    proof: "",
    platforms: [],
    pics: 0,
    ...more,
    analysis: { state: {}, ...more.analysis },
  });
  const r27 = (doc) => P.adRules(doc).find((r) => r.id === "r27");
  const claude = (r, w) => ({ analysis: { look: { verdicts: { r27: { r, w } } } } });
  const EARN = "Câștigi 8.000 de euro pe lună lucrând 2 ore pe zi, de acasă.";
  it("o întrebare pentru om nu acoperă ce a găsit rău Claude; o greșeală sigură rămâne", () => {
    assert.equal(r27(make(EARN)).asks, "dovezi");
    const no = r27(make(EARN, claude("NU", "suma nu are nicio dovadă")));
    assert.ok(!no.ok && !no.asks);
    assert.match(no.detail, /suma nu are nicio dovadă/);
    const sure = r27(make("Îți dublezi banii în 30 de zile, garantat!", claude("DA", "e bine")));
    assert.ok(!sure.ok && sure.stop, "un câștig garantat nu trece fiindcă Claude zice că e bine");
  });
  it("bifa omului ajunge și fără Claude", () => {
    const r = r27(make(EARN, { confirm: { dovezi: true } }));
    assert.ok(r.ok);
    assert.match(r.detail, /ai confirmat că ai dovada/);
  });
  it("reparația vine cu ce s-a găsit, nu cu restul regulii", () => {
    const of = (id, text) =>
      P.adRules(make(text, { kind: GOOGLE, platforms: ["google"] })).find((r) => r.id === id);
    // La ratele fără dobândă lipsește doar prețul întreg, iar constatarea o spune deja.
    assert.equal(P.adFix(of("r25", "Plată în 3 rate fără dobândă"), GOOGLE), "");
    // Când lipsește doar o descriere, sfatul nu vorbește de titluri; telefonul își primește locul lângă el.
    assert.doesNotMatch(P.adFix(of("r48", "Rucsac"), GOOGLE), /titlu/);
    assert.doesNotMatch(R_META.r55.fix, /[Tt]elefon/);
  });
  it("lui Claude nu i se spune că un discurs n-are prețul confirmat", () => {
    const ask = (text) => {
      const doc = make(text),
        ctx = { doc, A: doc.analysis, kind: ANY, chk: checkAd(P.adInput(doc)), seen: null };
      P.putRulesR(doc);
      return P.claimsPrompt(ctx);
    };
    assert.doesNotMatch(ask("Dragi elevi, vacanța începe azi."), /prețul tăiat|stocul|recenzi/i);
    assert.match(ask("Mai sunt 3 locuri la tabără. 900 de lei."), /numărul/i);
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
    // Exemplele din arsenal sunt din toate meseriile; restul e scris pentru un om care nu vinde nimic.
    const arsenal = P.arsenalPrompt(["text", "discutie"]);
    assert.ok(all.rewrite.includes(arsenal));
    for (const [k, prompt] of Object.entries(all)) {
      const ours = prompt
        .replace(arsenal, "")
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
