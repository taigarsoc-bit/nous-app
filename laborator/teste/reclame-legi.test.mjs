// Regulile scoase din legile despre oferte, măsurat, căutare, mesaje și discuții (r60–r75), plus cele vechi pe care legile
// noi le-au întărit. Toate textele, oamenii și firmele sunt inventate și scrise cum scriu oamenii, cu și fără diacritice.
// Un text cinstit care pică e o greșeală mai mare decât unul rău care scapă: de aceea lista celor care trebuie să treacă e
// mai lungă și stă chiar lângă pragul fiecărei reguli.
import "./ziua.mjs";
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { atlasFromApp, fromPage } from "../construieste.mjs";
import { CINSTITE, RELE } from "./texte-cinstite.mjs";

const P = fromPage([
  "adBlock",
  "adRules",
  "adTick",
  "checkAd",
  "gSame",
  "hSorted",
  "hSortPrompt",
  "lookPrompt",
  "readSet",
  "readVerdict",
  "rMeta",
  "rTicks",
  "R_FOR",
  "R_KINDS",
  "R_META",
  "RV",
]);
const ANY = "altceva",
  GOOGLE = "reclama-google",
  POST = "postare",
  AD = "reclama-text",
  PAGE = "pagina-produs";
const NEW = Object.keys(P.R_META).filter((id) => +id.slice(1) >= 60);
/* r76–r86 nu vin din atlas, ci din lege, din regulile locurilor unde apare materialul și din practică */
const LEGI = NEW.filter((id) => +id.slice(1) <= 75);

// [felul, ce este, textul]; „ce este” contează doar la „altceva”
const run = ([kind, what, text], more = {}) =>
  P.checkAd({ kind, what, text, price: {}, confirm: {}, ...more }).res;
const rule = (id, row, more) => run(row, more).find((r) => r.id === id);
const failed = (r) => !!r && !r.ok && !r.na && !r.asks;

/* ---------- textele ---------- */
const CASES = {
  r60: {
    trec: [
      [AD, "", "Abonament la sală: 120 de lei pe lună, adică 4 lei pe zi. Îl oprești oricând."],
      [AD, "", "Curs de chitara, 960 lei pe an, adica 2,6 lei pe zi. Inscrie-te pe site."],
      /* aici ziua e chiar lucrul vândut sau plătit */
      [POST, "", "Biciclete de inchiriat in parc: 15 lei pe zi pentru copii. Vino cu buletinul."],
      [
        ANY,
        "anunț de angajare",
        "Căutăm ajutor la cules de mere. Plătim 50 de lei pe zi, cu masă.",
      ],
      [POST, "", "Intrarea la ștrand costă 35 lei pe zi, copiii sub 7 ani nu plătesc."],
      [POST, "", "Prânz gătit acasă, adus la birou: 18 lei pe zi, cu tot cu supă."],
      [ANY, "regulament pentru biblioteca blocului", "Penalizarea e de 1 leu pe zi de întârziere."],
      [ANY, "mesaj pentru donatori", "Donează 2 lei pe zi și hrănești un câine din adăpost."],
      [POST, "", "Cafea în cană mică, tare cât o cafea la ibric. 32 lei, livrare 15 lei."],
      /* fără o vorbă care s-o micșoreze, suma pe zi e un tarif */
      [POST, "", "Rochii de seară, le ții trei zile: 20 lei/zi. Le probezi la noi."],
    ],
    pica: [
      [AD, "", "Aplicația de fitness te costă mai puțin de 2 lei pe zi. Descarc-o acum."],
      [AD, "", "Te costa doar 3 lei pe zi, cat o cafea la automat. Inscrie-te pe site."],
      [POST, "", "Un leu pe zi pentru dinti sanatosi. Comanda periuta de pe site."],
      [ANY, "mesaj catre clienti", "Abonamentul la sala te costa numai 3 lei pe zi!"],
      ["reclama-video", "", "Cu numai 99 de bani pe zi, revista ajunge la tine în fiecare lună."],
    ],
  },
  r61: {
    trec: [
      [POST, "", "Lampa e 149 lei. Varianta cu senzor e 179 lei, adică +30 lei. Livrare 19 lei."],
      [
        PAGE,
        "",
        "Raft din pin, 80 cm\n149 lei\nRaft din pin, 120 cm\n189 lei, cu 40 de lei în plus",
      ],
      [
        ANY,
        "ofertă pentru mutarea unui birou",
        "Vă costă 2.300 de lei: transportul 1.500 de lei, ambalarea 800 de lei. Venim luni.",
      ],
      [ANY, "oferta pentru un gard", "Total 6400 lei. Manopera 2900 lei, materiale 3500 lei."],
      [ANY, "meniul unei pizzerii", "Margherita 28 lei\nExtra mozzarella +5 lei\nSos +3 lei"],
      [ANY, "ofertă pentru zugrăvit", "Manoperă: 22 lei/mp. Materiale: 9 lei/mp. Măsurăm întâi."],
      [ANY, "e-mail către furnizor", "Ne-ați facturat 300 de lei în plus la comanda din mai."],
      [AD, "", "Cum câștigi 500 de lei în plus pe lună din grădină: un curs de 6 ore, 180 lei."],
      [POST, "", "Oferta lunii: montaj aer condiționat 400 lei, montaj centrală 900 lei."],
    ],
    pica: [
      [POST, "", "Rucsac 149 lei. Pentru doar 60 de lei în plus ai și husa. Livrare 19 lei."],
      [AD, "", "Ia varianta mare cu doar +40 lei!"],
      [PAGE, "", "Set de 3 prosoape, 90 lei\nSet de 6 prosoape: +75 lei\nLivrare 20 lei"],
      [
        ANY,
        "oferta trimisa unui client",
        "Manopera 1800 lei, materialele 950 lei, transportul 120 lei. Astept raspunsul.",
      ],
      [
        ANY,
        "deviz pentru un acoperiș",
        "Materiale: 7.200 lei\nManoperă: 4.100 lei\nDeplasare: 150 lei",
      ],
    ],
  },
  r62: {
    trec: [
      [POST, "", "Perdele la comandă: 180 de lei fereastra, cu tot cu cusut și montat."],
      [AD, "", "Cel mai mic preț din ultimele 30 de zile: 149 lei. Acum 119 lei."],
      [POST, "", "Pretul include montajul: 1290 lei, livrare 60 lei."],
      [ANY, "mesaj pentru o clientă", "Scuze, prețul corect e 149 de lei, nu 139."],
      [ANY, "discurs la 40 de ani de căsătorie", "Am luat casa la un preț bun, în '84."],
      [ANY, "articol pentru blog", "Care e un preț corect pentru o reparație? Întreabă la trei."],
    ],
    pica: [
      [POST, "", "Perdele la comandă, la cele mai bune prețuri din oraș."],
      [AD, "", "Raport calitate pret excelent. Comanda acum!"],
      ["pagina-acasa", "", "Produse naturale la prețuri accesibile."],
      [GOOGLE, "", "Titluri:\nPerdele la comandă\nPrețuri imbatabile\nCusute în 5 zile"],
      [ANY, "ofertă pentru un client", "Vă trimit oferta: 2.300 de lei, un preț foarte corect."],
    ],
  },
  r63: {
    trec: [
      [PAGE, "", "93% dintre cele 212 cliente care ne-au răspuns ar comanda din nou."],
      [ANY, "raport pentru parinti", "Vanzarile au crescut cu 40%: de la 50 la 70 de borcane."],
      [ANY, "discurs", "Potrivit unui sondaj din 2025, 35% dintre oameni n-au citit nicio carte."],
      /* procente care nu vorbesc de oameni */
      [POST, "", "Pânză din 60% in și 40% bumbac. 210 lei, livrare 19 lei."],
      [ANY, "prezentare pentru șefi", "Am scăzut facturile cu 20% în trei luni."],
      [ANY, "mesaj pentru colegi", "Au răspuns 9 din 12 oameni. Mai așteptăm trei până vineri."],
    ],
    pica: [
      [POST, "", "9 din 10 mame ne recomandă."],
      [AD, "", "95% din cliente au vazut diferenta dupa o saptamana."],
      [ANY, "prezentare pentru un client", "Campania a adus +55% clicuri."],
      [POST, "", "Studiile arată că 90% dintre femei preferă crema noastră."],
      ["reclama-video", "", "Vânzările au crescut cu 70% după ce am schimbat poza."],
    ],
  },
  r64: {
    trec: [
      [POST, "", "Cu codul MAI15 ai 15% reducere la toate vazele, până pe 31 mai."],
      [AD, "", "Foloseste codul ANA10 la prima comanda si platesti cu 10% mai putin."],
      /* alte coduri */
      [ANY, "mesaj pentru curier", "Codul de la interfon e 24C. Codul poștal e 400123."],
      [PAGE, "", "Raft din pin\nCod: RZ-200\n149 lei\nReducere la montaj pentru firme."],
      [ANY, "afiș pentru un concurs", "Scanează codul QR și alege ziua. Intrarea e liberă."],
      [PAGE, "", "Voucher cadou, în plic. Îl alegi de 100 sau de 200 de lei."],
    ],
    pica: [
      [POST, "", "Folosește codul BUCATAR10 și ai 10% reducere. 149 lei, livrare 19 lei."],
      [AD, "", "Cod promo: VARA20 pentru -20%."],
      [POST, "", "Aveți 15% reducere cu codul „MIRUNA15”."],
      ["reclama-video", "", "Pune codul RADU10 la comanda si scapi de 10%."],
    ],
  },
  r65: {
    trec: [
      [POST, "", "O speli ușor, pentru că poți scoate tot interiorul. 119 lei."],
      [POST, "", "Cutia are capac dublu, fiindca vrem sa ajunga intreaga. 79 lei."],
      [ANY, "e-mail către profesori", "Vă scriu acum, fiindcă vineri închidem listele."],
      [ANY, "discurs", "Merităm locul ăsta pentru că l-am reparat cu mâinile noastre."],
    ],
    pica: [
      [POST, "", "Răsfață-te, pentru că meriți!"],
      [AD, "", "Alege-ne, fiindca ne pasa."],
      ["pagina-acasa", "", "Cumpără de la noi pentru că suntem cei mai buni."],
      [POST, "", "Pentru ca meriti ce e mai bun, comanda azi."],
    ],
  },
  r66: {
    trec: [
      [PAGE, "", "Ecran cu răspuns în 5 ms. Font de 12 pt. Alimentare 12 V. Preț 899 lei."],
      [POST, "", "Masa se vede la nr. 12, str. Lunga. Tel. la receptie. 450 lei."],
      [ANY, "e-mail", "Avem nevoie de TVA, CUI și IBAN pentru factură, până joi."],
      [ANY, "fișă pentru elevi", "vb. a merge, vb. a fi: scrie forma de la persoana a treia."],
      [PAGE, "", "Pompa de apa, alimentare 12 v dc, furtun de 8 mm. 129 lei."],
    ],
    pica: [
      [POST, "", "Husa pt telefon, 39 lei, livrare 15 lei. Mrc!"],
      [ANY, "mesaj pentru un client", "Bună, mrc pt comandă, plc mâine."],
      [GOOGLE, "", "Titluri:\nHuse pt telefon\nHuse din silicon"],
    ],
  },
  r67: {
    trec: [
      [
        ANY,
        "SMS pentru programare",
        "Vă reamintim: mâine, la 10, aveți programare la tuns. Costă 60 de lei.",
      ],
      [
        ANY,
        "mesaj de reamintire",
        "Reamintire: intretinerea pe martie, 340 lei, se plateste pana vineri.",
      ],
      [ANY, "mesaj pentru vecini", "Reamintire: sâmbătă la 10 facem curățenie în curte."],
      [ANY, "e-mail pentru o clientă", "Vă reamintesc de oferta trimisă marți. O păstrați?"],
    ],
    pica: [
      [ANY, "mesaj catre clienti", "Reamintire: reducerile continua! Toate rochiile la -30%."],
      [ANY, "e-mail către clienți", "Ai uitat ceva? Colecția nouă te așteaptă pe site."],
      [ANY, "SMS către clienți", "Vă reamintim că avem promoție la anvelope de iarnă."],
    ],
  },
  r69: {
    trec: [
      [ANY, "mesaj pentru un prieten", "Mă ajuți sâmbătă la mutat, de la 10? Spune-mi până joi."],
      [ANY, "mesaj pt vecini", "Buna! Va rog sa mutati masinile pana luni la 8, vine asfaltul."],
      /* au dreptul să fie lungi */
      [ANY, "discurs la absolvire", "Dragi colegi, vă rog să vă uitați în jur. ".repeat(30)],
      [ANY, "e-mail de mulțumire", "Ați lucrat trei weekenduri și ați terminat. ".repeat(20)],
      [ANY, "scrisoare către primărie", "Vă rog să reparați trotuarul din față. ".repeat(25)],
    ],
    pica: [
      [
        ANY,
        "e-mail către vecini",
        `${"Ușa de la intrare se închide greu de câteva luni și am mai vorbit despre ea. ".repeat(9)}Vă rog să-mi spuneți dacă o schimbăm.`,
      ],
      [
        ANY,
        "mesaj pe whatsapp pentru parinti",
        `${"Stiti ca am vorbit la sedinta si despre excursie, iar unii ati intrebat de pret. ".repeat(9)}Trimiteti banii pana vineri.`,
      ],
    ],
  },
  r70: {
    trec: [
      [
        ANY,
        "scenariu de vânzare la telefon",
        "Alo, bună ziua! Mă numesc Ioana și sun de la Atelierul de Lemn. Am o ofertă la mese.",
      ],
      [
        ANY,
        "scenariu de vanzare la telefon",
        "buna ziua, sunt mihai de la aqua filter, va sun cu o oferta la filtre. aveti un minut?",
      ],
      [
        ANY,
        "scenariu de vânzare la telefon",
        "Bună ziua, sunt [numele tău] de la [firma]. Vă sun cu o ofertă, cum ați fost de acord.",
      ],
      /* aici nu se vinde nimic */
      [
        ANY,
        "ce spun la telefon la recepție, pentru programări",
        "Bună ziua, cabinetul doctorului Pop. Aveți programare joi, la 10. Costă 200 de lei.",
      ],
      [ANY, "discuție cu mama, la telefon", "Bună, mama! Ai mâncat? Vin sâmbătă, la prânz."],
    ],
    pica: [
      [
        ANY,
        "scenariu de vânzare la telefon",
        "Bună ziua! Știați că plătiți prea mult la curent? Avem o ofertă pentru dumneavoastră.",
      ],
      [
        ANY,
        "apel catre clienti noi, vand panouri",
        "Buna ziua, felicitari, ati fost selectat pentru un premiu! Sunt Ana. Aveti o casa?",
      ],
      [
        ANY,
        "scenariu de telefon, vânzare de saltele",
        "Alo? Bună ziua! Cum ați dormit? Avem o promoție la saltele.",
      ],
    ],
  },
  r71: {
    trec: [
      [ANY, "răspuns pentru un client", "Revenim cu răspunsul până mâine la 12. Ana"],
      [ANY, "raspuns automat", "Suntem inchisi acum; va raspundem maine, de la 9."],
      [ANY, "e-mail către furnizor", "Vă rog să reveniți cât mai repede cu prețul."],
      [ANY, "mesaj pentru un prieten", "Ne vedem cât mai curând, sper!"],
    ],
    pica: [
      [
        ANY,
        "răspuns pentru un client",
        "Vom analiza solicitarea dumneavoastră și vă vom contacta în cel mai scurt timp.",
      ],
      [ANY, "raspuns automat", "Multumim pentru mesaj! Revenim cat mai curand posibil."],
      [ANY, "e-mail", "Cererea a fost înregistrată și se va rezolva cât mai repede."],
    ],
  },
  r75: {
    trec: [
      [
        GOOGLE,
        "",
        "Titluri:\nSaltea din spumă, 22 cm\n1.299 lei, livrare inclusă\nVezi măsurile pe site\nComandă acum",
      ],
      [GOOGLE, "", "Titluri:\nTamplar in Bacau\nMasuram la tine acasa\nCere o oferta\nVezi oferta"],
    ],
    pica: [
      [GOOGLE, "", "Titluri:\nTort la comandă\nAlegerea perfectă\nCinci arome"],
      [GOOGLE, "", "Headline 1: Perdele la comanda\nHeadline 2: Calitate si pasiune"],
      [GOOGLE, "", "Titluri:\nSaltele\nComandă acum\nCumpără online\nVezi oferta\nSpumă, 22 cm"],
    ],
  },
  /* reguli judecate de Claude, la care greșeala sigură o prinde pagina */
  r24: {
    trec: [
      [AD, "", "Aplicația e gratuită 14 zile, apoi 29 de lei pe lună. O oprești din cont."],
      [AD, "", "Abonament la carti audio: 30 de zile gratuit, fara card."],
      [
        GOOGLE,
        "",
        "Titluri:\nPat din stejar\nLivrare gratuită\nEconomisești 300 de lei\nDescrieri:\nPatul costă 2.400 de lei. Livrare gratuită peste 500 de lei.",
      ],
    ],
    pica: [
      [AD, "", "Abonament la aplicația de rețete: 14 zile gratuit. Intră în cont."],
      [POST, "", "Curs de foto: prima luna gratis. Inscrie-te azi."],
      [
        GOOGLE,
        "",
        "Titluri:\nMiere de salcâm\nTransport gratuit\nDescrieri:\nBorcanul costă 45 de lei. Livrare gratuită peste 200 de lei.",
      ],
    ],
  },
  r31: {
    trec: [
      [POST, "", "Închidem magazinul pe 1 martie, ne mutăm. Tot ce a rămas e la 50 de lei."],
      [ANY, "mesaj catre clienti", "Daca nu comandati pana vineri, inchidem lista."],
      [
        ANY,
        "mesaj pentru o strângere de fonduri",
        "Dacă nu strângem 8.000 de lei până în mai, adăpostul se închide. Donează cât poți.",
      ],
      [POST, "", "Dacă nu comanzi până la 14, coletul pleacă a doua zi."],
      /* un program de sărbători nu cere milă, oricum ar fi legate propozițiile */
      [
        POST,
        "",
        "Dacă nu comandați până marți, închidem atelierul pentru sărbători și reluăm pe 8.",
      ],
      [
        POST,
        "",
        "Inchidem magazinul pe 30, deci daca nu comandati acum, nu mai avem cum sa trimitem.",
      ],
      [
        ANY,
        "mesaj către clienți",
        "Închidem atelierul în august, așa că dacă nu comandați până pe 25, coasem în septembrie.",
      ],
      [ANY, "mesaj pentru prieteni", "Dacă nu luați azi biletele, ne pierdem locurile la tren."],
      [ANY, "prezentare pentru colegi", "Daca nu vindem 300 de bucati, intram in faliment."],
    ],
    pica: [
      [POST, "", "Dacă nu cumpărați, închidem atelierul. 80 lei vaza."],
      [ANY, "mesaj catre clienti", "Va rog, comandati macar ceva, altfel imi pierd serviciul."],
      [POST, "", "Rămânem fără pâine dacă nu comandați săptămâna asta."],
      [POST, "", "Inchidem daca nu cumparati! Vaze de lut, 80 lei."],
    ],
  },
  r73: {
    trec: [
      [
        ANY,
        "răspuns la o reclamație: fața de masă era pătată",
        "Doamnă Popa, ați primit fața de masă pătată. Vă trimit azi alta. Ajunge joi. Dan",
      ],
      [
        ANY,
        "raspuns pentru un client care a primit marimea gresita",
        "Ati comandat 42 si v-a ajuns 40: e greseala noastra. Trimit azi perechea buna.",
      ],
      [ANY, "răspuns la o recenzie bună", "Mulțumim, Ioana! Ne bucurăm că ți-a plăcut tortul."],
    ],
    pica: [
      [
        ANY,
        "răspuns la o reclamație",
        "Ne cerem scuze pentru eventualele neplăceri. Firma respectă toate standardele.",
      ],
      [
        ANY,
        "raspuns la o recenzie negativa",
        "Buna ziua, ne pare rau pentru neplacerile create. Va mai asteptam la noi.",
      ],
    ],
  },
};

/* ---------- fiecare regulă, pe textele ei ---------- */
const PLAIN = /^[\n -~\u2010-\u201f]*$/;
describe("regulile din legile noi", () => {
  for (const [id, { trec, pica }] of Object.entries(CASES))
    it(`${id}. ${P.R_META[id].name}`, () => {
      assert.ok(trec.length > 1 && pica.length > 1, "cel puțin două care trec și două care pică");
      for (const list of [trec, pica]) {
        assert.ok(
          list.some((x) => PLAIN.test(x[2])),
          "și fără diacritice",
        );
        assert.ok(
          list.some((x) => !PLAIN.test(x[2])),
          "și cu diacritice",
        );
      }
      for (const row of trec) {
        const r = rule(id, row);
        assert.ok(!failed(r), `trebuia să treacă: ${row[2].slice(0, 90)} => ${r?.detail}`);
      }
      for (const row of pica) {
        const r = rule(id, row);
        assert.ok(failed(r), `trebuia să pice: ${row[2].slice(0, 90)} => ${r?.detail}`);
        assert.ok(r.detail.length < 330, `prea lung: ${r.detail}`);
      }
    });
  it("fiecare regulă nouă are texte: numărate aici, judecate la întrebările lui Claude", () => {
    const judged = LEGI.filter((id) => P.R_META[id].by === "judecat");
    assert.deepEqual(judged, ["r72", "r73", "r74"]);
    for (const id of LEGI.filter((x) => !judged.includes(x) && x !== "r68"))
      assert.ok(CASES[id], id);
  });
  it("trimit la legi care există în atlas și nu se sprijină pe una căzută", async () => {
    const atlas = new Map((await atlasFromApp()).map((law) => [law.id, law]));
    for (const id of LEGI) assert.ok(P.R_META[id].legi?.length, `${id}: nicio lege`);
    for (const [id, M] of Object.entries(P.R_META))
      for (const law of [M, ...Object.values(M.fel || {})].flatMap((x) => x.legi || [])) {
        assert.ok(atlas.has(law), `${id}: ${law}`);
        assert.notEqual(atlas.get(law).st, "mort", `${id}: ${law}`);
      }
  });
  it("o analiză salvată înainte de regulile astea spune că e făcută cu o versiune mai veche", () => {
    /* ai adăugat o regulă? crește și RV, din pasi.js */
    assert.deepEqual([P.RV, Object.keys(P.R_META).length], ["ad-3", 86]);
  });
  /* și întrebările pentru om sunt un semnal: „confirmă că ai acordul lor”, la un mesaj între vecini, l-ar speria degeaba */
  const says = (row) =>
    run(row)
      .filter((r) => (NEW.includes(r.id) || ["r24", "r31"].includes(r.id)) && !r.ok && !r.na)
      .map((r) => `${r.id}: ${r.detail}`);
  it("un text cinstit nu pică la nicio regulă nouă, nu doar la a lui", () => {
    for (const { trec } of Object.values(CASES))
      for (const row of trec) assert.deepEqual(says(row), [], row[2].slice(0, 90));
  });
  it(`${CINSTITE.length} de texte cinstite, din tot felul de meserii: niciun semnal`, () => {
    for (const row of CINSTITE) assert.deepEqual(says(row), [], row[2].slice(0, 90));
  });
  it("tac și când omul n-a spus ce e, cum vine un text din căsuța de acasă", () => {
    /* un articol fără nimic lângă el chiar arată ca un anunț; restul se recunosc din vorbe */
    for (const [kind, what, text] of CINSTITE)
      if (kind === ANY && !/articol/.test(what))
        assert.deepEqual(says([kind, "", text]), [], text.slice(0, 90));
    for (const text of [
      "Bunico, îți scriem toți trei, pentru că te iubim. Venim de Paște.",
      "Ii dau doar 10 lei pe zi de buzunar, crezi ca e putin?",
      "Abonamentul la sala ma costa 4 lei pe zi, mai putin decat o cafea. Hai si tu!",
      "Mi-au facturat abonamentul cu 20 de lei în plus, doar luna asta. Știi la cine sun?",
      "Comanda tot de pe site-ul ala, au preturi foarte bune si ajunge a doua zi.",
      "O să te sun cât mai repede, sunt încă la medic. Totul e bine.",
    ])
      assert.deepEqual(says([ANY, "", text]), [], text);
  });
  it(`${RELE.length} de texte rele, cum scriu oamenii: le prinde regula lor`, () => {
    for (const [id, ...row] of RELE)
      assert.ok(failed(rule(id, row)), `${id}: ${row[2].slice(0, 90)}`);
  });
  it("nicio regulă nu răspunde de două ori la același material", () => {
    const rows = [
      ...CINSTITE,
      ...RELE.map((x) => x.slice(1)),
      /* prinse și de checkAd, și de regulile de aici: rămâne primul răspuns */
      [POST, "", "Dacă nu cumpărați, rămânem fără serviciu și închidem magazinul."],
      [POST, "", "Ai câștigat un ceas! Plătești doar transportul. Abonament: 14 zile gratuit."],
    ];
    for (const row of rows) {
      const ids = run(row).map((r) => r.id);
      assert.deepEqual([...new Set(ids)], ids, row[2].slice(0, 90));
    }
  });
});

describe("regulile vechi, îndreptate", () => {
  it("„scrie-mi” și „sună-mă” sunt o cerere, iar „sună bine” nu", () => {
    const asks = (text) => rule("r13", [POST, "", text]).ok;
    for (const text of [
      "Plimb câini în Drumul Taberei, 25 lei plimbarea. Scrie-mi.",
      "Covoare din lana, 300 lei. Suna-ma pana la 18.",
      "Corturi de inchiriat. Suna pentru zilele libere.",
      /* locul în care întrebi nu e a doua cerere */
      "Comandă pe site. Ai întrebări? Scrie-mi.",
    ])
      assert.ok(asks(text), text);
    assert.ok(!asks("Boxa mică sună bine și în baie. 89 lei."));
  });
  it("un procent cu sursa lângă el nu mai cere dovada", () => {
    const asks = (what, text) => rule("r27", [ANY, what, text])?.asks,
      proof = (text) => asks("discurs", text);
    assert.equal(proof("45% dintre români stau la bloc."), "dovezi");
    assert.equal(proof("Potrivit INS, 45% dintre români stau la bloc."), undefined);
    assert.equal(proof("9 din 10 medici spun asta."), "dovezi");
    assert.equal(proof("Dintre 120 de medici, 9 din 10 medici spun asta."), undefined);
    const team = "Luna asta, 30% dintre clienți au întrebat de livrare sâmbăta.";
    assert.equal(rule("r27", [ANY, "mesaj către echipă", team]), undefined);
    /* un câștig promis vecinilor sau prietenilor rămâne o promisiune: așa umblă și înșelătoriile */
    for (const what of ["mesaj pentru vecini", "mesaj către o prietenă", ""])
      assert.equal(asks(what, "Câștigi 8.000 de euro pe lună lucrând 2 ore pe zi."), "dovezi");
    assert.equal(rule("r27", [ANY, "ofertă pentru un magazin", team]).asks, "dovezi");
  });
  it("„cel mai scurt timp” nu e o laudă de dovedit", () => {
    const { claims } = P.checkAd({ kind: ANY, text: "Revenim în cel mai scurt timp." });
    assert.deepEqual(claims, []);
  });
});

describe("ce scrie lângă fiecare", () => {
  const say = (id, row, more) => rule(id, row, more).detail;
  it("prețul pe zi: ce lipsește, iar prețul nu mai trece drept scris", () => {
    const row = CASES.r60.pica[0],
      got = rule("r60", row);
    assert.equal(
      got.detail,
      "„2 lei pe zi”: scrie lângă el cât plătește omul cu totul, pe lună sau pe an",
    );
    assert.ok(got.stop);
    assert.ok(rule("r19", row).na);
    /* fără cifră, la o sumă care poate fi chiar prețul unei zile și când pagina de la Google îl are, e doar un sfat */
    for (const [soft, more] of [
      [[AD, "", "Costă mai puțin decât o cafea. Încearcă-l!"]],
      [[AD, "", "Mașina ta, de la 35 lei pe zi, în leasing."]],
      [
        [GOOGLE, "", "Titluri:\nCurs de engleză\nDoar 3 lei pe zi\nLecții de 15 minute"],
        { page: "cursul costă 1.095 de lei pe an" },
      ],
    ]) {
      const r = rule("r60", soft, more);
      assert.ok(failed(r) && !r.stop, soft[2]);
    }
  });
  it("suma pe zi oprește doar unde sigur nu se plătește cu ziua; altfel întreabă", () => {
    const unsure = rule("r60", [POST, "", "Apă bună, doar 90 de bani pe zi. Comandă filtrul azi."]);
    assert.ok(failed(unsure) && !unsure.stop);
    assert.match(unsure.detail, /pe lună sau pe an\. Dacă se plătește chiar cu ziua, spune asta$/);
    const once = rule("r60", [POST, "", "Biletul la spectacol costă cât o cafea. Vino joi!"]);
    assert.match(once.detail, /: scrie lângă el prețul întreg, în lei$/);
    /* de la 10 lei în sus, „doar” stă și lângă un tarif cinstit */
    assert.ok(
      rule("r60", [POST, "", "Stau cu bunica ta, doar 45 de lei pe zi. Am recomandări."]).na,
    );
    /* pragul de la care livrarea e gratuită nu e prețul întreg */
    const over = "Doar 3 lei pe zi! Livrare gratuită pentru toate comenzile de peste 200 de lei.";
    assert.ok(failed(rule("r60", [AD, "", over])));
  });
  it("în setul nou de titluri Google nu intră o sumă pe zi fără prețul întreg", () => {
    const rows = (what) => {
      const doc = {
          kind: GOOGLE,
          what,
          raw: "",
          price: {},
          confirm: {},
          platforms: [],
          analysis: {},
        },
        ctx = { doc, A: doc.analysis, kind: GOOGLE, chk: P.checkAd({ ...doc, text: "" }) };
      doc.raw = `Titluri:\n${what}\nDoar 3 lei pe zi`;
      return P.readSet({ titluri: ["Doar 3 lei pe zi", what], descrieri: [] }, ctx).main.set.t;
    };
    const has = (what) => rows(what).some((x) => /pe zi/.test(x.t));
    assert.ok(!has("Curs de engleză online"));
    assert.ok(!has("Filtru de apă"));
    assert.ok(has("Parcare lângă gară"));
  });
  it("totalul e socotit când se poate, și nu când ar ieși greșit", () => {
    assert.match(say("r61", CASES.r61.pica[0]), /^„Pentru doar 60 de lei în plus”: .* 209 lei$/);
    assert.match(say("r61", CASES.r61.pica[1]), /^„\+40 lei”: scrie și cât costă cu totul$/);
    assert.match(say("r61", CASES.r61.pica[4]), /sunt 3 sume de adunat.*fac 11\.450 de lei$/);
    const part = [ANY, "deviz", "Manoperă 900 lei. Materiale 600 lei. Avans la semnare 500 lei."];
    assert.doesNotMatch(say("r61", part), /La un loc/);
    /* pragul de livrare nu e un preț la care se adună diferența */
    const over =
      "Cu doar 30 de lei în plus iei setul mare. Livrare gratuită pentru comenzile de peste 200 de lei.";
    assert.doesNotMatch(say("r61", [POST, "", over]), /adică/);
    /* se alege una dintre ele, deci nu se adună */
    for (const text of [
      "Varianta 1: manoperă și materiale, 5.000 de lei. Varianta 2: doar manopera, 3.000 de lei.",
      "Manopera 3.000 lei. Daca vreti, montajul il facem tot noi, 400 lei.",
    ])
      assert.ok(rule("r61", [ANY, "ofertă pentru zugrăvit", text]).na, text);
  });
  it("lauda de lângă o sumă se scoate, cea fără sumă se înlocuiește cu ea", () => {
    assert.match(say("r62", CASES.r62.pica[4]), /^„preț foarte corect”: scoate lauda, lasă suma/);
    assert.match(say("r62", CASES.r62.pica[0]), /: scrie suma în locul laudei$/);
    /* livrarea și diferența nu sunt prețul lucrului lăudat */
    const only = [
      POST,
      "",
      "La cel mai bun preț! Cu 30 de lei în plus iei și husa. Curier 19 lei.",
    ];
    assert.match(say("r62", only), /scrie suma în locul laudei$/);
  });
  it("cel mai mic preț din ultimele 30 de zile, cerut de lege, nu e o laudă și nu cere dovadă", () => {
    for (const text of [
      "Acum 99 lei. Cel mai mic preț practicat în ultimele 30 de zile: 119 lei.",
      "99 lei. Cel mai mic pret (30 zile): 119 lei",
    ]) {
      const { res, claims } = P.checkAd({ kind: PAGE, text });
      assert.ok(res.find((r) => r.id === "r62").na, text);
      assert.deepEqual(claims, [], text);
    }
    assert.ok(failed(rule("r62", [PAGE, "", "Avem cel mai mic preț din oraș: 119 lei."])));
  });
  it("prescurtările se arată cu vorbele lor", () => {
    assert.equal(say("r66", CASES.r66.pica[0]), "„pt”, „mrc”: scrie „pentru”, „mulțumesc”");
    assert.match(say("r66", CASES.r66.pica[1]), /scrie cuvintele întregi$/);
  });
  it("apelul: fără salut poate fi o bucată din mijloc, deci e un sfat", () => {
    const what = "scenariu de vânzare la telefon",
      mid = rule("r70", [ANY, what, "Prețul de azi e 199 de lei. Vă place modelul?"]),
      name = rule("r70", [
        ANY,
        what,
        `Bună ziua, sunt Mihai Pop. ${"Ce vreme! La noi a nins toată noaptea. ".repeat(6)}Avem o ofertă.`,
      ]);
    assert.ok(rule("r70", CASES.r70.pica[0]).stop);
    assert.ok(failed(mid) && !mid.stop);
    assert.match(name.detail, /^spui cine ești; spune tot atunci și că suni cu o ofertă$/);
    assert.ok(!name.stop);
    assert.match(say("r70", CASES.r70.pica[1]), /^începi cu „selectat”, dar vinzi ceva/);
  });
  it("cine e sunat nu trebuie să spună că vinde; legea vorbește de cel care sună", () => {
    for (const [what, text] of [
      ["ce spun la telefon când mă sună un client", "Bună ziua! Da, mai avem, costă 240 de lei."],
      ["text pentru robotul de la telefon", "Buna ziua! Ati sunat la florarie. Buchet: 90 lei."],
      ["discuție la telefon, vânzare", "Bună ziua, mulțumim că ați sunat! Oferta e 300 de lei."],
    ])
      assert.ok(rule("r70", [ANY, what, text]).na, what);
    /* nu scrie că e o vânzare: ce lipsește e un sfat, nu o oprire */
    const maybe = rule("r70", [ANY, "ce spun la telefon", "Bună ziua! Masa costă 900 de lei."]);
    assert.ok(failed(maybe) && !maybe.stop);
  });
  it("din căsuța de acasă, filtrul află că textul e un apel, un răspuns sau o ofertă", () => {
    assert.match(P.hSortPrompt("Bună ziua!"), /"ce": .*la altceva, ce este și pentru cine/);
    const call = "Bună ziua! Aveți centrală pe gaz? Avem o ofertă pentru dumneavoastră.",
      { ce } = P.hSorted({ fel: ANY, ce: "scenariu de vânzare la telefon" }, call);
    assert.equal(ce, "scenariu de vânzare la telefon");
    assert.ok(rule("r70", [ANY, ce, call]).stop);
  });
  it("o scuză care spune și ce s-a întâmplat rămâne la Claude", () => {
    const answer = (text) => rule("r73", [ANY, "răspuns la o reclamație", text]);
    assert.equal(
      answer("Ne pare rău pentru situația creată de colegul nostru, care v-a adus supa rece."),
      undefined,
    );
    assert.ok(failed(answer("Ne cerem scuze pentru neplăceri și vă mulțumim pentru înțelegere!")));
    /* „Bună ziua, doamnă Pop!” vine firesc înainte de ce a pățit omul; întrebarea nu-l socotește o greșeală */
    assert.match(P.R_META.r73.q, /După salut, una dintre primele două propoziții spune ce a pățit/);
  });
  it("o nevoie adevărată, spusă între doi oameni, nu e milă pusă la vânzare", () => {
    const plea = "Dacă nu-mi iei tu mașina de spălat, rămân fără bani de chirie. Mă poți păsui?";
    for (const what of ["mesaj către proprietar", ""])
      assert.ok(!failed(rule("r31", [ANY, what, plea])), what);
    assert.ok(rule("r31", [POST, "", "Dacă nu cumpărați, rămânem fără bani de chirie."]).stop);
  });
  it("suni pentru ceva deja cumpărat, acasă sau la bancă: nu e un apel în care vinzi", () => {
    const call = (what, text) => rule("r70", [ANY, what, text]);
    for (const [what, text] of [
      [
        "ce spun la telefon unui client",
        "Bună ziua! Dulapul e gata, mai aveți 400 de lei de plată.",
      ],
      ["ce ii spun mamei la telefon", "Buna, mama! Aduc si vinul ala de 30 de lei."],
      ["discuție la telefon cu banca", "Bună ziua! Mi s-au luat 50 de lei comision. De ce?"],
    ])
      assert.ok(call(what, text).na, what);
    /* și vecinilor li se poate vinde: când autorul spune asta, regula se aplică */
    const near = "ce le spun vecinilor la telefon, le vând panouri";
    assert.ok(call(near, "Bună ziua! Aveți un minut? Cât plătiți la curent?").stop);
    const cold = "ce spun când sun un client nou";
    assert.ok(failed(call(cold, "Bună ziua! Aveți un minut? Vindem uși, 900 de lei bucata.")));
    assert.ok(call(cold, "Bună ziua, mă numesc Radu, de la Uși Bune. Vindem uși.").ok);
  });
  it("ziua în care a venit mesajul nu e termenul la care răspunzi", () => {
    const answer = (text) => rule("r71", [ANY, "răspuns pentru un client", text]);
    for (const text of [
      "Am primit azi mesajul dumneavoastră. Vă contactăm în cel mai scurt timp.",
      "Am primit marți cererea și revenim cât mai repede.",
    ])
      assert.ok(failed(answer(text)), text);
    for (const text of [
      "Am primit azi mesajul și vă răspundem cât mai repede, până mâine.",
      "Revenim cât mai repede, în 48h.",
      "Vă răspundem cât mai curând, după Paște.",
    ])
      assert.ok(answer(text).ok && !answer(text).na, text);
  });
  it("motivul pentru care tace o regulă e adevărat și când lucrul apare în text", () => {
    /* omul îl citește la „Toate regulile”: „nu apare un preț pe zi”, sub „10 lei pe zi”, l-ar face să nu mai creadă nimic */
    for (const [id, what, text, why] of [
      [
        "r60",
        "mesaj către sora mea",
        "Îi dau doar 10 lei pe zi de buzunar.",
        /ascunde prețul întreg/,
      ],
      ["r62", "mesaj către o prietenă", "Au cele mai bune prețuri, hai!", /a ceva ce vinzi/],
      ["r63", "mesaj pentru colegi", "9 din 10 oameni au ales vineri.", /drept dovadă/],
      ["r65", "mesaj către mama", "Îți scriu pentru că meriți.", /pus ca să vândă/],
      ["r69", "mesaj către mama", "Vii duminică?", /mesaj de lucru/],
      ["r71", "mesaj către o prietenă", "O să te sun cât mai repede.", /la un client/],
      ["r73", "mesaj pentru Ioana", "Ne pare rău pentru situație.", /n-ai spus/],
    ]) {
      const r = rule(id, [ANY, what, text]);
      assert.ok(r.na, id);
      assert.match(r.detail, why, id);
    }
  });
  it("codul produsului și cel de la ușă nu sunt coduri de reducere", () => {
    for (const text of [
      "Scaun de birou, cod SC204, redus cu 20%, la 389 lei.",
      "Foloseste codul B1200 la poarta. La a doua vizita ai 10% reducere.",
    ])
      assert.ok(rule("r64", [POST, "", text]).na, text);
    assert.ok(failed(rule("r64", [POST, "", "COD: VARA20 = -20% la rochii"])));
  });
  it("un preț scris cu punct nu trece drept oră sau dată", () => {
    const answer = (text) => rule("r71", [ANY, "răspuns pentru o clientă", text]);
    assert.ok(failed(answer("Lemnul costă 7.900 de lei. Vă contactăm cât mai repede.")));
    assert.ok(answer("Vă contactăm cât mai repede, azi până la 17.30.").ok);
    const code = (text) => rule("r64", [POST, "", text]);
    assert.ok(failed(code("Cu codul VARA20 ai 20% reducere. Rochii de la 39.90 lei.")));
    assert.ok(code("Cu codul VARA20 ai 20% reducere, pana pe 12.07. Rochii de la 39.90 lei.").ok);
  });
  it("„retur gratuit 30 de zile” nu e o probă care devine abonament", () => {
    const shop = "Haine pentru bebeluși. Retur gratuit 30 de zile. Plata cu cardul. Contul meu.";
    assert.ok(!failed(rule("r24", ["pagina-acasa", "", shop])));
    const app = "Încearcă aplicația 30 de zile gratuit. Introdu cardul și gata.";
    assert.ok(rule("r24", [AD, "", app]).stop);
  });
  it("sursele spun și unde se opresc studiile", () => {
    assert.match(P.R_META.r62.src, /cerere exagerată.*lângă o cerere obișnuită n-a schimbat nimic/);
    assert.match(P.R_META.r71.src, /211 studenți.*1\.277 de clienți adevărați.*o legătură, nu/);
  });
  it("„Livrare gratuită” singur, când pragul stă în alt rând, oprește reclama Google", () => {
    const got = rule("r24", CASES.r24.pica[2]);
    assert.ok(got.stop);
    assert.match(got.detail, /^titlul 2, „Transport gratuit”, tace despre „peste 200 de lei”/);
  });
  it("titlurile goale și ideile spuse cu alte vorbe", () => {
    assert.match(
      say("r75", CASES.r75.pica[2]),
      /^„Comandă acum”, „Cumpără online”, „Vezi oferta” sunt doar îndemnuri: păstrează unul$/,
    );
    assert.ok(P.gSame("Livrare gratuită", "Transport gratis"));
    assert.ok(!P.gSame("Husă transparentă", "Livrare la husă"));
  });
  it("la „altceva”, nimic din ce spun nu vorbește de reclame sau de cumpărători", () => {
    for (const { pica } of Object.values(CASES))
      for (const row of pica.filter(([kind]) => kind === ANY))
        for (const r of run(row).filter((x) => NEW.includes(x.id)))
          assert.doesNotMatch(
            r.detail.replace(/„[^”]*”/g, ""),
            /reclam|magazin|cumpărăt|publica/i,
            `${r.id}: ${r.detail}`,
          );
  });
});

describe("mesajul cu oferte: cine scrie, cui și cum se oprește", () => {
  const news = [ANY, "newsletter pentru clientele atelierului", "Bluze noi, de la 59 lei."];
  it("fără ieșire se întreabă omul: programul de trimis o poate pune singur", () => {
    assert.equal(rule("r68", news).asks, "iesire");
    assert.ok(!rule("r68", news).stop);
    assert.ok(rule("r68", news, { confirm: { iesire: true } }).ok);
    const doc = { kind: ANY, what: news[1], raw: news[2], price: {}, confirm: {}, analysis: {} };
    assert.equal(P.adTick(doc, "r68"), "iesire");
    assert.ok(P.rTicks(ANY).includes("iesire"));
  });
  it("cu ieșirea scrisă trece, cu și fără diacritice", () => {
    for (const end of [
      "Nu mai vrei mesajele noastre? Te dezabonezi de aici. Atelierul Fir",
      "Nu mai vreti mesaje? Raspundeti STOP. Atelierul Fir",
    ]) {
      const r = rule("r68", [news[0], news[1], `${news[2]} ${end}`]);
      assert.ok(r.ok && !r.na, end);
    }
  });
  it("ieșirea e văzută cum o scriu oamenii, nu doar ca „dezabonare”", () => {
    const end = (text) => rule("r68", [news[0], news[1], `${news[2]} ${text}`]);
    for (const text of [
      "Scrieți-mi un rând ca să nu vă mai caut.",
      "Daca nu te mai intereseaza, zi-mi si te scot de pe lista.",
      "Ca să nu mai primești mesaje de la noi, apasă aici.",
      "Refuz: STOP la 1845.",
      "Nu mai doriți aceste oferte? Apăsați aici.",
      "Renunți oricând, dintr-un clic.",
      "Vrei să oprim mailurile? Spune-ne.",
    ])
      assert.ok(end(text).ok && !end(text).na, text);
    /* aceleași vorbe, dar despre altceva: omul tot nu află cum scapă de mesaje */
    for (const text of [
      "Renunță la griji, le ducem noi!",
      "Dacă anulezi rezervarea, primești banii înapoi.",
      "Nu vrei să ratezi ofertele? Vino azi.",
      "Dacă nu comanzi până vineri, nu mai primești reducerea.",
      "Îți scriem o dată pe lună, nu mai des.",
      "STOP frigului din casă!",
    ])
      assert.equal(end(text).asks, "iesire", text);
  });
  it("un preț „în loc de” altul e o ofertă, chiar fără „reducere” sau „comandă”", () => {
    const sms = (text) => rule("r68", [ANY, "sms pentru clienți", text]);
    assert.equal(sms("Până vineri ghivecele mari sunt 45 de lei în loc de 60.").asks, "iesire");
    assert.ok(sms("De luni deschidem la 10 în loc de 9. Prânzul e tot 28 de lei.").na);
    assert.ok(sms("Am greșit: abonamentul e 45 de lei în loc de 54. Ne cerem scuze.").na);
  });
  it("o scumpire anunțată clienților nu e o ofertă, oricum ar fi spusă", () => {
    const told = (text) => rule("r68", [ANY, "mesaj către clienții mei vechi", text]);
    for (const text of [
      "Sunt nevoită să măresc prețul de la 35 lei/oră la 42 lei/oră. Scrieți-mi dacă doriți în continuare.",
      "Prețul n-a mai crescut din 2023. De la 1 februarie, 42 de lei pe oră în loc de 35. Rămânem?",
      "Din martie, abonamentul se majorează la 90 de lei. Vă aștept în sală.",
      "Din martie, abonamentul urcă de la 80 la 90 de lei. Comandați ca până acum.",
      "De la 1 mai scumpesc tunsul: 60 de lei în loc de 50. Programați-vă ca până acum.",
    ])
      assert.ok(told(text).na, text);
    /* o reducere spusă la fel rămâne o ofertă */
    for (const text of [
      "De la 1 mai, tunsul e 50 de lei în loc de 60. Programați-vă.",
      "Prețul scade de la 42 la 35 de lei. Comandați acum.",
      "Bluze noi, de la 59 la 120 de lei. Comandați de pe site.",
      "Pantofi noi, mărimi de la 36 la 44, 189 de lei. Comandați de pe site.",
      "Programul se schimbă de la 10 la 18. Rochiile sunt 89 de lei, comandați.",
    ])
      assert.equal(told(text).asks, "iesire", text);
  });
  it("un răspuns dat unui singur om sau un mesaj între vecini nu e o listă", () => {
    for (const row of [
      [ANY, "răspuns pentru o clientă care a întrebat de preț", "Rochia verde e 189 lei."],
      [ANY, "e-mail către un client care n-a plătit", "Factura de 420 de lei nu apare plătită."],
      [ANY, "mesaj pe whatsapp pentru vecini", "Vand 10 borcane de gem, 15 lei bucata."],
      [ANY, "newsletter pentru părinți", "Vineri plantăm copaci. Aduceți mănuși."],
    ])
      assert.ok(rule("r68", row).na, row[1]);
  });
  it("confirmarea nu apare la un toast", () => {
    const block = (what, raw) => {
      const doc = { kind: ANY, what, raw, price: {}, confirm: {}, platforms: [], analysis: {} };
      return P.adBlock({ doc: { ...doc, pics: 1 }, chk: P.checkAd({ ...doc, text: raw }) });
    };
    assert.match(block(news[1], news[2]), /N-A CONFIRMAT:.*la final apare cine scrie/);
    assert.doesNotMatch(block("toast", "Casă de piatră!"), /la final apare cine scrie/);
  });
});

describe("ce e întrebat Claude: doar ce nu s-a lămurit din numărătoare", () => {
  const asked = (kind, what, raw, more = {}) => {
    const doc = { kind, what, raw, price: {}, confirm: {}, platforms: [], analysis: {}, ...more },
      chk = P.checkAd({ ...doc, text: raw }),
      pack = more.pics ? { blobs: Array(more.pics), note: "o imagine" } : null,
      prompt = P.lookPrompt({ doc, chk, kind, pack });
    return { ids: [...prompt.matchAll(/^(r\d+)\. /gm)].map((m) => m[1]), prompt };
  };
  it("„gratuit” și garanția se întreabă doar când apar sau când textul imaginii nu e citit", () => {
    const plain = "Rucsac de oraș, 20 de litri. 149 lei, livrare 19 lei.";
    for (const id of ["r24", "r37"]) {
      assert.ok(!asked(AD, "rucsac", plain).ids.includes(id), id);
      assert.ok(asked(PAGE, "rucsac", plain, { pics: 1 }).ids.includes(id), `${id}, cu imagine`);
    }
    assert.ok(asked(AD, "rucsac", `${plain} Husa e cadou.`).ids.includes("r24"));
    assert.ok(asked(AD, "rucsac", `${plain} Garantie 2 ani.`).ids.includes("r37"));
    /* cine nu le are le vede „nu se aplică”, nu „neverificate” */
    const doc = { kind: AD, what: "rucsac", raw: plain, price: {}, confirm: {}, analysis: {} };
    for (const id of ["r24", "r37"])
      assert.ok(P.adRules(doc).find((r) => r.id === id).na, `${id}: se aplică`);
  });
  it("plângerea și variantele se întreabă doar acolo unde există", () => {
    const three = "Basic 1.299 lei, Confort 1.499 lei, Premium 1.899 lei.";
    for (const [id, yes, no] of [
      [
        "r73",
        CASES.r73.trec.slice(0, 2),
        [CASES.r73.trec[2], [ANY, "mesaj pentru vecini", "Sâmbătă la 10 curățăm curtea."]],
      ],
      [
        "r74",
        [
          [PAGE, "saltele", `Alege pachetul: ${three}`],
          [ANY, "oferta", "Varianta 1: gresie, 2300 lei. Varianta 2: parchet, 3100 lei."],
        ],
        [
          [PAGE, "saltea", "Saltea de 22 cm, 1.299 lei."],
          [ANY, "meniul unei pizzerii", "Pizza mica 28 lei, pizza mare 39 lei."],
        ],
      ],
    ]) {
      for (const row of yes) assert.ok(asked(...row).ids.includes(id), `${id}: ${row[2]}`);
      for (const row of no) assert.ok(!asked(...row).ids.includes(id), `${id}: ${row[2]}`);
    }
  });
  it("cuvintele grele se întreabă la orice text, iar „nimic” e un răspuns bun", () => {
    for (const [kind] of P.R_KINDS)
      assert.equal(P.R_FOR(kind).includes("r72"), kind !== "poza-produs", kind);
    const none = { r: "DA", citat: "nimic", de_ce: "Toate se înțeleg." };
    assert.equal(P.readVerdict("r72", none, "text", 0).r, "DA");
    const hard = { r: "NU", citat: "procesat în hub", de_ce: "Nu știe ce e un hub." };
    assert.equal(P.readVerdict("r72", hard, "AWB-ul a fost procesat în hub.", 0).r, "NU");
  });
  it("lista nu s-a lungit: un text obișnuit primește cel mult câte întrebări primea înainte", () => {
    for (const [kind, what, raw, most] of [
      [ANY, "mesaj pentru vecini", "Sâmbătă la 10 curățăm curtea. Vii și tu?", 9],
      [AD, "rucsac", "Rucsac de oraș, 20 de litri. 149 lei, livrare 19 lei.", 10],
      [GOOGLE, "rucsac", "Titluri:\nRucsac de oraș\nÎncape un laptop\n149 lei", 9],
    ])
      assert.ok(
        asked(kind, what, raw).ids.length <= most,
        `${kind}: ${asked(kind, what, raw).ids}`,
      );
  });
});
