// Regulile r76–r86, rândurile care apar doar la un fel de lucru și „La zi” pentru cine scrie. Toate textele sunt inventate.
import "./ziua.mjs";
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { fromPage } from "../construieste.mjs";

const P = fromPage([
  "adBlock",
  "adInput",
  "adMat",
  "adNamed",
  "adRobot",
  "adRules",
  "checkAd",
  "finalPromptR",
  "laziPune",
  "lookPrompt",
  "photoPrompt",
  "besidePromptG",
  "readBeside",
  "readRewrite",
  "readSet",
  "readVerdict",
  "rewritePromptG",
  "rewritePromptR",
  "rFel",
  "rLaziOm",
  "rPlats",
  "rPlatsOf",
  "rWhere",
  "R_KINDS",
  "R_META",
]);
const ANY = "altceva";
const make = (kind, what, raw, more = {}) => ({
  kind,
  what,
  raw,
  head: "",
  price: {},
  confirm: {},
  proof: "",
  platforms: [],
  ...more,
  analysis: { state: {}, ...more.analysis },
});
const context = (doc, pics = 0) => ({
  doc,
  A: doc.analysis,
  kind: doc.kind,
  chk: P.checkAd(P.adInput(doc), doc.analysis.look?.texts),
  seen: null,
  pack: pics ? { blobs: Array(pics), note: "Ai o imagine." } : null,
});
const asked = (doc, pics) =>
  [...P.lookPrompt(context(doc, pics)).matchAll(/^(r\d+)\. /gm)].map((m) => m[1]);
const rule = (id, doc) => P.checkAd(P.adInput(doc)).res.find((r) => r.id === id);

const zi = (id, more) => ({
  id,
  tema: ["facebook"],
  unde: ["postare"],
  cand: "cand-scrii",
  titlu: `Lucrul ${id}`,
  ce: "Ce e.",
  fa: `Faci ${id}.`,
  sigur: "regula",
  tara: "peste tot",
  sursa: "o pagină",
  url: "https://example.com",
  citit: "2026-12-20",
  cuvinte: ["a", "b", "c", "d", "e"],
  intrebari: ["una?", "două?"],
  ...more,
});
const LISTA = [
  zi("fb-unu"),
  zi("fb-doi"),
  zi("fb-link", { cand: "la-publicare", titlu: "Linkurile se numără" }),
  zi("fb-ora", { cand: "la-publicare", titlu: "Ora nu contează" }),
  zi("fb-cazut", { sigur: "cazut" }),
  zi("fb-semn", { sigur: "semn" }),
  zi("fb-alegi", { cand: "cand-alegi" }),
  zi("ig-unu", { tema: ["instagram"] }),
  zi("pin-unu", { tema: ["pinterest"], unde: ["postare", "poza-produs"] }),
  zi("supliment", { tema: ["lege", "magazin", "facebook"], unde: ["postare", "pagina-produs"] }),
  zi("general", { tema: ["general"] }),
  zi("magazin-plata", { tema: ["livrare-plata"], unde: ["pagina-produs"] }),
  zi("google-unu", { tema: ["google-ads"], unde: ["reclama-google"] }),
  zi("tt-reclama", { tema: ["tiktok-ads"], unde: ["reclama-text"] }),
];

describe("regulile care privesc doar un fel de lucru", () => {
  const POST = "postare";
  it("la un brutar nu se întreabă de medici, roboți, recenzii sau colete", () => {
    P.laziPune([]);
    for (const [kind, what, raw] of [
      [POST, "pâine cu maia, brutărie de cartier", "Pâinea iese la 7. 12 lei. Te așteptăm."],
      [ANY, "mesaj pentru vecini", "Sâmbătă la 10 curățăm curtea. Ai mănuși? Vino!"],
      ["reclama-text", "capsule de cafea compatibile", "50 de capsule de cafea, 60 lei."],
      ["reclama-text", "tort la comandă", "Tort cu nuci. Comanda ta e gata în două zile."],
    ])
      for (const id of ["r76", "r77", "r78", "r79", "r85"])
        assert.ok(!asked(make(kind, what, raw)).includes(id), `${id}: ${raw}`);
  });
  it("se întreabă acolo unde e cazul", () => {
    for (const [id, kind, what, raw] of [
      ["r76", POST, "supliment cu magneziu", "Doctorul ne-a zis de el. 45 lei."],
      ["r76", "reclama-video", "", "[se vede: cutia] Capsule cu valeriană, 39 lei."],
      ["r77", ANY, "primul mesaj al robotului de pe site", "Bună, sunt Ana! Cu ce te ajut?"],
      ["r77", ANY, "mesaj de bun venit", "Salut, sunt Ana, asistentul AI."],
      ["r78", ANY, "mesaj după comandă", "Lasă-ne o recenzie de 5 stele și primești 10%."],
      ["r78", POST, "brutărie", "Scrie-ne o părere pe Google și intri la tombolă!"],
      ["r79", ANY, "SMS către cliente", "Coletul tău ajunge mâine. Plătești taxa aici."],
    ])
      assert.ok(asked(make(kind, what, raw)).includes(id), `${id}: ${raw}`);
    /* o poză fără nicio vorbă nu spune încă ce e */
    assert.ok(asked(make(POST, "", "", { pics: 1 }), 1).includes("r76"));
  });
  it("„nimic” e un răspuns bun la cele unde DA înseamnă că nu apare așa ceva", () => {
    for (const id of ["r76", "r83", "r85"])
      assert.equal(
        P.readVerdict(id, { r: "DA", citat: "nimic", de_ce: "Nu apare." }, "x", 1).r,
        "DA",
      );
  });
  it("imaginea și butonul se judecă doar când e o imagine", () => {
    const post = make(POST, "căni de lut", "Căni de lut, 40 lei."),
      page = make("pagina-produs", "cană de lut", "Cană de lut\n40 lei, livrare 15 lei.");
    assert.ok(!asked(post).includes("r80") && asked(post, 1).includes("r80"));
    assert.ok(!asked(page).includes("r83") && asked(page, 1).includes("r83"));
    assert.ok(asked(page).includes("r84") && asked(page).includes("r81"));
  });
  it("fiecare lucru cu regula lui își aduce rândul, iar la o geantă nu vine niciunul", () => {
    const line = (kind, what, raw) => P.rFel(make(kind, what, raw));
    assert.match(line("reclama-text", "supliment cu magneziu", "60 de capsule."), /pe etichetă/);
    assert.match(line(POST, "vin roșu de casă", "Vin roșu, 30 lei."), /unui adult/);
    assert.match(line(POST, "jucării din lemn", "Jucării, 40 lei."), /cu părintele/);
    assert.match(line(POST, "rochii", "Rochie de in, 180 lei."), /nu despre corpul/);
    assert.match(line(ANY, "sms cu oferte", "Reducere 10%."), /telefon sau un link/);
    assert.match(line(ANY, "mesaj", "Ai lăsat ceva în coș."), /coș lăsat/);
    assert.match(line(ANY, "mesaj către clienți", "De la 1 mai scumpim tunsul."), /suma veche/);
    for (const [what, raw] of [
      ["mesaj pe chatul blocului", "Sâmbătă curățăm curtea."],
      ["mesaj pentru colegi", "Spuneți-mi o părere despre meniu. Aduc și robotul de bucătărie."],
      /* un text despre roboți nu e spus de un robot, iar un colet primit nu e un mesaj de livrare */
      ["discurs la concursul de robotică", "Copii, azi roboții voștri au mers."],
      ["ofertă pentru un client", "Vă fac un chatbot pentru site, 900 lei."],
      ["mesaj unui prieten", "Mi-a venit coletul, mersi!"],
      ["mesaj", "Dacă vrei o cină la hotelul de 4 stele, scrie-mi."],
    ])
      assert.equal(line(ANY, what, raw), "", raw);
    assert.match(line(ANY, "mesaj", "Lasă-ne o recenzie pe Google."), /Fără premiu/);
    assert.match(line(ANY, "primul mesaj al robotului de pe site", "Bună!"), /spune că e automat/);
    for (const [what, raw] of [
      ["geantă de umăr", "Geantă din pânză, 90 lei. Livrare prin curier, 15 lei."],
      ["concert", "Oamenii vin sâmbătă la 8. Intrare 20 lei."],
      ["ceai de plante", "Ceai cu ginseng, 29 lei."],
      ["rucsac", "Rucsac cu un buzunar suplimentar."],
      ["lenjerie de pat", "Lenjerie de pat din bumbac, 180 lei."],
      ["capsula timpului", "Capsule de timp pentru școli."],
      ["seturi", "Supliment de preț: 10 lei."],
    ])
      assert.equal(line(POST, what, raw), "", raw);
  });
  it("la un supliment, „te liniștește” e o întrebare, nu o oprire", () => {
    const r28 = (what, raw, more) => rule("r28", make("reclama-text", what, raw, more));
    for (const raw of [
      "Capsule cu valeriană. Te liniștește seara.",
      "Supliment pentru imunitate, 45 lei.",
      "Comprimate cu magneziu: contribuie la reducerea oboselii.",
    ]) {
      assert.equal(r28("", raw).asks, "dovezi", raw);
      assert.ok(r28("", raw, { confirm: { dovezi: true } }).ok, raw);
    }
    for (const [what, raw] of [
      ["capsule de cafea", "Capsule de cafea. Te liniștește dimineața."],
      ["pernă de lână", "Pernă de lână. Dormi mai bine."],
      ["mobilă", "Supliment de preț la ridicarea la etaj. Dormi mai bine."],
      ["saltea", "Saltea cu o pernă suplimentară. Dormi mai bine."],
    ])
      assert.ok(r28(what, raw).ok, raw);
  });
});

describe("unde îl pui", () => {
  it("la o postare, Facebook și Instagram sunt două rețele; o analiză veche se citește la fel", () => {
    assert.ok(!P.rPlats("postare").includes("meta") && P.rPlats("postare").includes("linkedin"));
    assert.ok(P.rPlats("reclama-text").includes("meta"));
    assert.ok(!P.rPlats("reclama-text").includes("facebook"));
    assert.deepEqual(P.rPlatsOf({ kind: "postare", platforms: ["meta"] }), [
      "facebook",
      "instagram",
    ]);
    assert.deepEqual(P.rWhere({ kind: "reclama-text", platforms: ["meta"] }), [
      "Facebook și Instagram",
    ]);
  });
  it("rețeaua numită de om se bifează singură; una pomenită în text, nu", () => {
    const named = (kind, what, raw = "") => P.adNamed(kind, what, raw);
    assert.deepEqual(named("reclama-video", "", "Reclamă video pentru TikTok, scenariu: Căni."), [
      "tiktok",
    ]);
    assert.deepEqual(named("postare", "postare pe LinkedIn pentru patroni"), ["linkedin"]);
    assert.deepEqual(named("reclama-text", "", "Reclamă pentru Facebook: Cizme."), ["meta"]);
    assert.deepEqual(named("postare", "căni", "Căni de lut. Ne găsiți și pe Instagram: @lut"), []);
    assert.deepEqual(named("reclama-text", "căni de lut"), []);
    assert.deepEqual(named("reclama-text", "reclamă în ChatGPT"), ["chatgpt"]);
    /* ce vinde omul nu spune unde pleacă postarea */
    assert.deepEqual(named("postare", "agenție care face reclame pe TikTok"), []);
    assert.deepEqual(named("postare", "pin metalic pentru rucsac"), []);
    assert.deepEqual(named("postare", "", "Mă găsești pe LinkedIn: căni de lut."), []);
  });
  it("pică doar ce nu încape sau nu e primit; ce e doar recomandat rămâne sfat", () => {
    const r82 = (platforms, raw, head = "") =>
      rule("r82", make("reclama-text", "rucsac", raw, { platforms, head }));
    const lung = "Rucsac de oraș cu loc de laptop. ".repeat(12);
    assert.match(r82(["chatgpt"], lung).detail, /ChatGPT, textul are \d+ de semne și încap 100/);
    assert.match(r82(["linkedin"], "Scurt.", "x".repeat(201)).detail, /titlul are 201 semne/);
    assert.match(r82(["tiktok"], "Rucsac, 149 lei #rucsac www.exemplu.ro").detail, /„#rucsac”/);
    for (const r of [r82(["chatgpt"], lung), r82(["tiktok"], "Vezi pe exemplu.ro")])
      assert.ok(!r.ok && !r.stop);
    assert.ok(r82(["meta"], lung).ok);
    assert.match(r82(["meta"], lung).detail, /în primele rânduri/);
    assert.ok(r82(["tiktok"], "Rucsac de 20 de litri. Costă 149.50 lei.").ok);
    assert.ok(r82(["site"], lung).na);
    assert.ok(r82(["tiktok"], "Locul #1 la rucsacuri.").ok);
    assert.match(r82(["tiktok"], "Scrie la ion@example.com").detail, /„ion@example\.com”/);
    /* cine scrie pentru ChatGPT află limita înainte, nu după */
    const ctx = context(make("reclama-text", "rucsac", "Rucsac.", { platforms: ["chatgpt"] }));
    assert.match(P.rewritePromptR(ctx), /doar 50 de semne la titlu și 100/);
  });
});

describe("„La zi”: omului ce are de făcut, celui care scrie doar ce schimbă vorbele", () => {
  const ids = (L) => L.map((x) => x.id);
  it("omul vede ce ține de locul bifat, pe rând de la fiecare rețea, fără lege, semne sau lucruri căzute", () => {
    P.laziPune(LISTA);
    const om = (kind, ...platforms) => ids(P.rLaziOm({ kind, platforms }));
    assert.deepEqual(om("postare", "meta"), ["fb-unu", "ig-unu", "fb-doi", "fb-link", "fb-ora"]);
    assert.deepEqual(om("postare", "pinterest"), ["pin-unu"]);
    assert.deepEqual(om("postare"), []);
    assert.deepEqual(om("pagina-produs", "site"), ["magazin-plata"]);
    assert.deepEqual(om("reclama-google", "google"), ["google-unu"]);
    assert.deepEqual(om(ANY), []);
    P.laziPune(Array.from({ length: 20 }, (_, i) => zi(`mult-${i}`)));
    assert.equal(om("postare", "facebook").length, 6);
  });
  it("cine scrie primește cel mult trei, doar îndemnurile despre vorbe; o pagină, niciunul", () => {
    P.laziPune([
      zi("cont", { fa: "Verifică-ți contul." }),
      zi("scrie-unu", { fa: "Scrie pentru cine nu te știe. Restul e la tine." }),
      ...[2, 3, 4].map((i) => zi(`scrie-${i}`, { fa: "Spune lucrul pe nume." })),
      zi("card", { tema: ["livrare-plata"], unde: ["pagina-produs"], fa: "Scrie că iei și card." }),
    ]);
    const said = (kind, platforms) =>
      P.rewritePromptR(context(make(kind, "căni de lut", "Căni de lut, 40 lei.", { platforms })));
    const post = said("postare", ["facebook"]);
    assert.match(
      post,
      /LA ZI, despre locul[^\n]*\n- Lucrul scrie-unu\. Scrie pentru cine nu te știe\.\n/,
    );
    assert.equal(post.match(/^- Lucrul scrie-/gm).length, 3);
    assert.doesNotMatch(post, /Verifică-ți contul|Restul e la tine/);
    assert.doesNotMatch(said("postare", []), /LA ZI/);
    assert.doesNotMatch(said("pagina-produs", ["site"]), /LA ZI/);
  });
  it("cine judecă o postare are titlurile lângă r85, iar fără ele nu se întreabă", () => {
    P.laziPune(LISTA);
    const doc = make("postare", "căni de lut", "Căni de lut, 40 lei.", { platforms: ["facebook"] }),
      look = P.lookPrompt(context(doc));
    assert.match(look, /LA ZI, pentru r85, despre Facebook:\n- Linkurile se numără\.\n\n/);
    assert.match(look, /^r85\. /m);
    /* un titlu despre toate rețelele nu ajunge: vine și propoziția despre a lui */
    P.laziPune([
      zi("link", {
        tema: ["facebook", "instagram", "x"],
        titlu: "Unde pui linkul",
        ce: "Facebook: cel mult 8 pe lună. Instagram: doar în profil. X: poate sta în postare.",
      }),
    ]);
    assert.match(
      P.lookPrompt(context(doc)),
      /\n- Unde pui linkul\. Facebook: cel mult 8 pe lună\.\n\n/,
    );
    P.laziPune([]);
    assert.ok(!asked(doc).includes("r85"));
    assert.ok(P.adRules(doc).find((r) => r.id === "r85").na);
  });
});

describe("cererile care scriu", () => {
  const post = () => make("postare", "căni de lut", "Căni de lut, făcute de mine, 40 lei.");
  it("o pagină primește și reclama din care vine omul, ca dată", () => {
    const page = (from) =>
      P.rewritePromptR(
        context(make("pagina-produs", "rucsac", "Rucsac de oraș\n149 lei", { from })),
      );
    const cu = page("Dana urca zilnic cu laptopul într-o sacoșă.");
    assert.match(cu, /Reclama din care vine omul: Dana urca[^]*<\/material>/);
    assert.match(cu, /primul ecran o duce mai departe/);
    assert.doesNotMatch(page(""), /Reclama din care vine|o duce mai departe/);
    /* numele din reclama lui nu e un nume nou */
    const ctx = context(
        make("pagina-produs", "rucsac", "Rucsac de oraș\n149 lei", {
          from: "Dana urca zilnic cu laptopul într-o sacoșă.",
        }),
      ),
      read = (text) =>
        P.readRewrite({ variante: [{ titlu: "Rucsac de oraș", text }] }, ctx).main.no;
    assert.ok(!read("De azi, Dana nu mai duce laptopul în sacoșă.\n149 lei"));
    assert.ok(read("De azi, Mihai nu mai duce laptopul în sacoșă.\n149 lei"));
  });
  it("poza: fundalul se poate schimba, produsul nu", () => {
    const prompt = P.photoPrompt(context(make("poza-produs", "cană", "")));
    assert.match(prompt, /Schimbă doar fundalul[^]*Nu cere produsul din descriere/);
    assert.match(prompt, /pare făcută cu AI, chiar când e adevărată/);
  });
  it("lângă reclama Google stau doar fapte ale lui, care încap și nu repetă un titlu", () => {
    const ctx = context(
        make("reclama-google", "rucsac de oraș, 20 de litri", "Titluri:\nRucsac de oraș", {
          search: "rucsac laptop",
          page: "rucsacul: 119 lei, livrare 19 lei, retur 30 de zile",
          platforms: ["google"],
        }),
      ),
      R = P.readSet({ titluri: [{ t: "Rucsac de oraș, 119 lei" }], descrieri: [] }, ctx),
      read = (v) => P.readBeside(v, ctx, R);
    assert.match(P.besidePromptG(ctx, R), /SUNT DEJA ÎN RECLAMĂ[^]*- Rucsac de oraș, 119 lei/);
    assert.deepEqual(
      read({
        scurte: [
          "Livrare 19 lei.",
          "Retur 30 de zile",
          "Retur 30 de zile",
          "Garanție 5 ani",
          "Rucsac de oraș, 119 lei",
          "Un text mult prea lung ca să încapă aici",
        ],
        linkuri: [
          {
            t: "Livrare și retur",
            d: ["Livrarea costă 19 lei", "Returul, 30 de zile"],
            pagina: "livrare",
          },
          { t: "Pentru laptop", d: ["Doar un rând"], pagina: "rucsacul" },
          { t: "Magazin în Cluj", d: [], pagina: "contact" },
        ],
      }),
      {
        short: ["Livrare 19 lei", "Retur 30 de zile"],
        links: [
          {
            t: "Livrare și retur",
            d: ["Livrarea costă 19 lei", "Returul, 30 de zile"],
            page: "livrare",
          },
          { t: "Pentru laptop", d: [], page: "rucsacul" },
        ],
      },
    );
    /* unul singur nu apare la Google */
    assert.deepEqual(read({ scurte: ["Livrare 19 lei"], linkuri: "x" }), { short: [], links: [] });
    assert.deepEqual(read(null), { short: [], links: [] });
  });
  it("semnele unui text făcut la grămadă se numără și se spun doar când sunt", () => {
    const x = (body) => ({ head: "", body, act: "" });
    const egal =
      "Vasul acesta este foarte frumos. Lutul acesta este foarte bun. Culoarea aceasta este foarte caldă. Forma aceasta este foarte simplă. Toarta aceasta este foarte comodă. Cana aceasta este foarte rezistentă.";
    assert.match(P.adRobot(x(egal)), /aceeași lungime/);
    const gol =
      "Un gust bun. Dimineața începe altfel cu o cafea caldă și multă liniște în casă. Aroma umple bucătăria. Totul pare mai simplu atunci. Pauza devine un ritual plăcut pentru oricine iubește cafeaua. Atât.";
    assert.match(P.adRobot(x(gol)), /niciun om și niciun fapt/);
    for (const bun of [
      "Le fac eu, la roată. Una pe seară. Lutul vine de la un olar din sat, bun și roșu, cu nisip fin. Costă 40 de lei. Vrei una? Scrie-mi.",
      "Pâine caldă, 12 lei.",
      "1. Tai pâinea.\n2. Pui untul.\n3. Pui sarea.\n4. Pui ceapa.\n5. Pui ouăle.\n6. Mănânci tot.",
    ])
      assert.equal(P.adRobot(x(bun)), "", bun);
    const ctx = context(post()),
      R = P.readRewrite({ variante: [{ titlu: "Căni de lut", text: egal }] }, ctx);
    if (!R.main.no) assert.match(P.finalPromptR(ctx, R), /Sună făcută la grămadă/);
  });
});

/* azi, în teste, e 22 decembrie 2026: între perioade */
describe("„soldări” și „lichidare”, la vremea lor", () => {
  const vezi = (text, kind = "postare") => rule("r86", make(kind, "", text));
  it("în afara perioadei se scrie „reduceri”", () => {
    for (const t of [
      "Soldări de iarnă! Cizme la 149 de lei.",
      "SOLDURI: geci cu 40% mai ieftine",
      "Perioada soldurilor a început. Paltoane de la 199 lei.",
      "Solduri până pe 10 ianuarie la toate hainele de iarnă.",
    ]) {
      const r = vezi(t);
      assert.ok(!r.ok && !r.na && r.stop, t);
      assert.match(r.detail, /15 ianuarie și 15 aprilie/, t);
    }
  });
  it("în perioada lor trece, după ziua scrisă în text", () => {
    assert.ok(vezi("Soldări de iarnă, 15 ianuarie – 28 februarie. Cizme la 149 de lei.").ok);
    assert.ok(vezi("Solduri de vara: 5 august - 10 septembrie, rochii 89 lei").ok);
  });
  it("lichidarea are condițiile ei, dar nu oprește", () => {
    const r = vezi("Lichidare de stoc: tricouri la 25 de lei.");
    assert.ok(!r.ok && !r.stop);
    assert.match(r.detail, /primărie/);
  });
  it("șoldurile, soldul contului și firma care lichidează firme sunt altceva", () => {
    for (const t of [
      "Pantaloni largi pe șolduri, 129 de lei.",
      "Fusta cade frumos pe solduri. 89 lei",
      "Vezi soldul contului în aplicație.",
      "Înființare și lichidare firme, de la 500 de lei.",
      "Reduceri de iarnă la cizme: 149 de lei în loc de 199.",
    ])
      assert.ok(vezi(t).na, t);
  });
});

describe("cabinetele au regulile breslei lor", () => {
  it("la dentist, reducerea nu intră în reclamă; la un magazin nu apare niciun rând", () => {
    const linii = (raw) => P.rFel(make("reclama-video", "", raw));
    assert.match(linii("Detartraj la cabinetul nostru, 160 de lei."), /cabinet stomatologic/);
    assert.match(linii("Clinica noastră are un nou cardiolog."), /clinică: spui ce se face/);
    assert.doesNotMatch(linii("Rucsac de oraș, 119 lei."), /cabinet|clinic/);
  });
});
