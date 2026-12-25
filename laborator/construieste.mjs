// Leagă laboratorul la un loc:
//   1. scoate atlasul din src/lib/nous (aceleași legi și același statut ca în aplicație);
//   2. lipește pagina din bucățile din laborator/pagina, în ordinea din ordine.json;
//   3. scrie public/laborator/ (varianta deschisă din aplicația Nous) și laborator/gata/ (fișierele de pus în claude.ai);
//   4. scrie laborator/REGULI.md din regulile aflate chiar în pagină.
// Doar REGULI.md stă în Git. Restul se refac singure la `npm run dev` și `npm run build`, deci nu se bat cap în cap.
// Rulare: npm run laborator        (doar verificare, fără să scrie: npm run laborator -- --check)
// Cu --bland, o greșeală de aici e doar un avertisment: aplicația pornește și se construiește oricum.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { citeste, deFolosit, locuri } from "../unelte/invatat.mjs";
import { traduce } from "../unelte/ts.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const at = (...parts) => path.join(root, ...parts);

// Doar câmpurile pe care le citește laboratorul.
const FIELDS = [
  "id",
  "domain",
  "title",
  "kicker",
  "summary",
  "mechanism",
  "evidence",
  "recognize",
  "design",
  "refuse",
  "limits",
  "tags",
  "related",
  "protocols",
];

// Statutul se socotește cu regula aplicației (src/lib/nous/protocol.ts), nu cu o copie a ei:
//   st     cât de sigură e legea, dacă are un studiu cu un număr de oameni citit;
//   cum    la „mic”, de ce: efect, o-data, putine sau asemanator;
//   faraN  studiile fără un astfel de număr; aplicația scrie la ele „Fără N”.
// O versiune mai veche a aplicației, cu care se compară legile, nu are lawStatus: acolo hotăra doar studiul.
const statutVechi = (leadProtocol, hasCountedN) => (entry) => {
  const lead = leadProtocol(entry.protocols);
  return lead && hasCountedN(lead.n) ? lead.status : null;
};
function forLab(
  entry,
  {
    hasCountedN,
    leadProtocol,
    lawStatus = statutVechi(leadProtocol, hasCountedN),
    smallBecause = () => undefined,
  },
) {
  const fields = FIELDS.filter((key) => entry[key] !== undefined).map((key) => [key, entry[key]]);
  return {
    ...Object.fromEntries(fields),
    ...(entry.protocols && {
      protocols: entry.protocols.map((item) =>
        hasCountedN(item.n) ? item : { ...item, faraN: true },
      ),
    }),
    st: lawStatus(entry) ?? null,
    ...(smallBecause(entry) && { cum: smallBecause(entry) }),
  };
}

// `base` = unde sunt fișierele aplicației; altceva decât repo-ul doar când se compară cu o versiune mai veche.
export async function atlasFromApp(base = root) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "nous-atlas-"));
  try {
    const [catalog, protocol] = traduce(
      ["src/lib/nous/catalog.ts", "src/lib/nous/protocol.ts"],
      base,
      dir,
    );
    const { entries } = await import(catalog);
    const rules = await import(protocol);
    return entries.map((entry) => forLab(entry, rules));
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
}

// O lege pe rând, ca să se vadă ușor ce s-a schimbat.
export const atlasJson = (entries) =>
  `[\n${entries.map((entry) => JSON.stringify(entry)).join(",\n")}\n]\n`;

// ---------- pagina, din bucăți ----------
// Un nume cu @ în față e un fișier din afara paginii, folosit și de uneltele din repo; în pagină intră fără „export” și
// fără „import”: ce îi trebuie vine dintr-o bucată pusă înaintea lui în ordine.json. Un fișier de date devine o constantă cu
// numele lui: arsenal.json e ARSENAL.
const date = (name) =>
  `const ${path.basename(name, ".json").toUpperCase()} = ${JSON.stringify(JSON.parse(fs.readFileSync(at(name.slice(1)), "utf8"))).replace(/</g, "\\u003c")};\n`;
export const piece = (name) =>
  name.startsWith("@") && name.endsWith(".json")
    ? date(name)
    : name.startsWith("@")
      ? fs.readFileSync(at(name.slice(1)), "utf8").replace(/^(?:export |import .*;\n)/gm, "")
      : fs.readFileSync(at("laborator/pagina", name), "utf8");
// Bucățile de formular ale fiecărui segment stau în dosarul lui: <!-- bucata: reclame/formular.html -->
const withPieces = (html) =>
  html.replace(/^[ \t]*<!-- bucata: (\S+) -->\n/gm, (_, name) => piece(name));
const order = () => JSON.parse(piece("ordine.json"));
export const pieces = () => order().js;
const pageStyle = () => order().css.map(piece).join("");
export const pageScript = () =>
  pieces()
    .map((name) => `/* ===== ${name} ===== */\n${piece(name)}`)
    .join("\n");

// `inainte` = ce primește pagina înaintea scriptului ei; doar varianta din aplicație are ceva aici.
export const pageSource = (inainte = "") =>
  `${piece("comun/cap.html")}<style>
${pageStyle()}</style>
${withPieces(piece("comun/corp.html"))}${inainte}<script>
{
${pageScript()}}
</script>
${piece("comun/dupa.html")}`;

// Funcțiile și regulile din bucățile care doar citesc text, fără browser. Bucățile cu ecranul nu se pot încărca așa.
const READERS = [
  "@unelte/cifre.mjs",
  "@unelte/simplu.mjs",
  "@unelte/cuvinte.mjs",
  "@src/lib/nous/data/intrebari.ts",
  "@src/lib/nous/intrebari.ts",
  "comun/baza.js",
  "comun/invatat.js",
  "comun/lazi.js",
  "@src/lib/nous/data/arsenal.json",
  "comun/arsenal.js",
  "comun/cap.js",
  "comun/spectatori.js",
  "clipuri/text.js",
  "clipuri/date.js",
  "clipuri/rescriere.js",
  "clipuri/pasi.js",
  "filme/text.js",
  "filme/pasi.js",
  "filme/deschidere.js",
  "reclame/text.js",
  "reclame/google.js",
  "reclame/altceva.js",
  "reclame/pret.js",
  "reclame/mesaje.js",
  "reclame/cifre.js",
  "reclame/intrebari.js",
  "reclame/pasi.js",
  "@src/lib/nous/pericol.ts",
  "acasa/numere.js",
  "acasa/text.js",
  "acasa/eu.js",
  "acasa/scris.js",
];
export const fromPage = (names, files = READERS) =>
  /* atlasul vine separat; aici e gol, ca întrebările care își aleg legile din el să se poată totuși face */
  new Function(
    `const ATLAS = [], atlasById = new Map();\n${files.map(piece).join("\n")}\nreturn {${names.join(",")}};`,
  )();

// Pagina întreagă, gata de deschis. Începutul e literă cu literă cel pus de claude.ai la o pagină urcată cu unealta
// Artifact; așa, fișierul din gata/ merge urcat cu oricare unealtă, iar claude.ai nu-l îmbracă a doua oară.
const HEAD =
  '<!doctype html><html><head><meta charset=utf8><meta name=viewport content="width=device-width,initial-scale=1,viewport-fit=cover"><style>:root{color-scheme:light;box-sizing:border-box;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}html{scroll-padding-top:env(safe-area-inset-top,0px)}body{margin:0;padding:0;font:14px -apple-system,BlinkMacSystemFont,sans-serif;background:#fff;color:#000}img{max-width:100%}[hidden]:not([hidden=until-found i]){display:none!important}</style></head><body>';
const document_ = (body, inCap = "") =>
  `${HEAD.replace("</head>", `${inCap}</head>`)}\n${body}\n</body></html>\n`;

// ---------- aceeași pagină, în aplicația Nous ----------
// Acolo răspunde modelul aplicației, nu Claude, iar întrebările se plătesc din creditele ei. Puntea îi dă paginii uneltele pe
// care le-ar fi avut în claude.ai; aici se potrivesc doar vorbele, ca omul să știe cine îi răspunde, unde îi pleacă textul și
// ce rămâne din ce face.
const VORBE = [
  // Unde pleacă textul se spune la fiecare formular, cu numele celui care îl citește.
  [
    /la Claude pleacă doar câteva imagini, cu cadrele puse în grile/g,
    "la AI-ul aplicației (Grok, de la xAI) pleacă textul și câteva imagini, cu cadrele puse în grile",
  ],
  [
    /Folosește limitele tale din claude\.ai: cam/g,
    "Textul și imaginile pleacă la AI-ul aplicației (Grok, de la xAI) și consumă din creditele ei: cam",
  ],
  [
    /Pașii cu Claude folosesc limitele tale din claude\.ai/g,
    "Pașii cu AI consumă din creditele aplicației",
  ],
  [
    /Folosește (?:din )?limitele tale (?:din claude\.ai|Claude)/g,
    "Consumă din creditele aplicației",
  ],
  [
    /la Claude, din contul tău, și folose(?:sc|ște) limitele tale/g,
    "la AI-ul aplicației (Grok, de la xAI) și consumă din creditele ei",
  ],
  // Limita e a aplicației, nu a omului, iar serverul știe când merită încercat din nou. Al treilea rând e locul din pagină
  // care recunoaște limita după vorbele ei.
  [/rate_limited: "/g, 'rate_limited: e?.message || "'],
  [
    /([Aa])i atins limita(?: de folosire)?(?: a lui Claude)?/g,
    "$1plicația a ajuns la limita ei de întrebări",
  ],
  [/\/limita de folosire\//g, "/limita ei de întrebări|(?:multe|câte) (?:întrebări|cereri)/"],
  // Ce spune omul rămâne în browserul lui: de acolo nu-l ia nicio actualizare, iar verificarea zilnică nu rulează.
  [
    /Ajunge în creierul comun la următoarea actualizare zilnică[^"]*/g,
    "Rămâne doar pe aparatul ăsta. În creierul comun ajunge abia când îi spui și agentului cu care lucrezi la Nous. Acolo îl poate citi oricine: nu-i da nume de clienți sau cifre pe care nu vrei să le vadă lumea.",
  ],
  [/Până atunci o vezi la/g, "O găsești la"],
  [/Așteaptă actualizarea zilnică/g, "Ținut minte pe aparatul ăsta"],
  [
    /verificarea rulează singură, în fiecare zi/g,
    "verificarea o pornești tu, la „Auto-îmbunătățire”",
  ],
  [/În fiecare zi, verificarea pune/g, "Când apeși „Verifică acum”, verificarea pune"],
  [
    /Baza de date nu răspunde încă\.[^"]*/g,
    "Durează să citesc ce ai făcut până acum. Lasă pagina deschisă: apare singur.",
  ],
  [/în varianta din claude\.ai/g, "când răspunde"],
  [/pe claude\.ai/g, "când răspunde AI-ul"],
  [/să-l folosească pe Claude/g, "să folosească AI-ul"],
  [/(al doilea|alt) Claude/g, "$1 AI"],
  [/lui Claude/g, "AI-ului"],
  [/(de|la|după|[Ff]ără) Claude/g, "$1 AI"],
  // Numai cuvântul: rămân cum sunt numele din cod, roboții (ClaudeBot, Claude-User) și Claude numit lângă ChatGPT, ca unul
  // dintre asistenți.
  [/(?<![\w$-]|(?:nume|cine|pierzi): "|ChatGPT și )Claude(?![\w$-])/g, "AI-ul"],
];
const cuVorbele = (vorbe, html) => vorbe.reduce((text, [ce, cu]) => text.replace(ce, cu), html);
export const pentruAplicatie = (html) => cuVorbele(VORBE, html);

// ---------- aceeași pagină, pe calculatorul omului (local/) ----------
// Răspunde un AI instalat la el: nimic nu pleacă nicăieri și nu costă nimic, doar durează, după cât de bun e calculatorul.
const VORBE_LOCALE = [
  // Chemat din alt program, Nous nu scrie în carnet; pagina de pe același calculator, da.
  [
    /Aici nu am unde să țin carnetul, deci nu se păstrează nimic\. Merge pe claude\.ai\./g,
    "De aici nu pot scrie în carnet, deci nu s-a păstrat nimic. Deschide pagina Nous și scrie acolo același lucru.",
  ],
  [
    /la Claude pleacă doar câteva imagini, cu cadrele puse în grile/g,
    "AI-ul de pe calculatorul tău primește textul și câteva imagini, cu cadrele puse în grile",
  ],
  [
    /Folosește limitele tale din claude\.ai: cam/g,
    "Nimic nu pleacă din calculator, doar durează: cam",
  ],
  [
    /Pașii cu Claude folosesc limitele tale din claude\.ai/g,
    "Pașii cu AI nu costă nimic, doar durează",
  ],
  [/Folosește (?:din )?limitele tale (?:din claude\.ai|Claude)/g, "Nu costă nimic, doar durează"],
  [
    /Textul( și imaginile)? pleacă( doar)? la Claude, din contul tău, și folose(?:sc|ște) limitele tale/g,
    "Textul$1 rămân$2 pe calculatorul tău; nu costă nimic, doar durează",
  ],
  [/Textul rămân/g, "Textul rămâne"],
  [/[Aa]i atins limita(?: de folosire)?(?: a lui Claude)?/g, "AI-ul e ocupat"],
  [/Durează cam un minut\./g, "Durează câteva minute, după cât de bun e calculatorul."],
];
export const pentruLocal = (html) => pentruAplicatie(cuVorbele(VORBE_LOCALE, html));
// Aplicația e întunecată toată (src/styles.css); pagina îi ia fundalul, ca trecerea de la un ecran la altul să nu clipească.
const CULORI =
  "<style>html:root{color-scheme:dark;--bg:#090a0c;--sf:#121418;--sf2:#1a1d22;--line:#2c3036;--ink:#eceae4}</style>";
const punte = (inainte = "") =>
  `<script>\n${inainte}${fs.readFileSync(at("laborator/aplicatie/punte.js"), "utf8")}</script>\n`;
const inAplicatie = () => document_(pentruAplicatie(pageSource(punte())), CULORI);
// Literele vin din Windows, nu de la Google: pagina se deschide la fel și fără internet, iar nimeni nu află când o deschizi.
export const peCalculator = () =>
  document_(pentruLocal(pageSource(punte("window.nousPeDisc = true;\n")))).replace(
    /<link [^>]*fonts\.(?:googleapis|gstatic)\.com[^>]*>\n?/g,
    "",
  );

export function rulesDoc() {
  const { G_META, Y_META, R_META, R_KINDS } = fromPage(["G_META", "Y_META", "R_META", "R_KINDS"]);
  const feluri = new Map(R_KINDS);
  const CUM = {
    numarat: "numărată de calculator",
    judecat: "citită de Claude",
    om: "confirmată de om",
  };
  const rand = (nume, text, tab = "") => (text ? [`${tab}- **${nume}:** ${text}`] : []);
  // O regulă care lipsește de la cel mult trei feluri se spune prin ele, nu prin lista celor unde se aplică.
  const unde = (la) => {
    const lipsa = [...feluri.keys()].filter((fel) => !la.includes(fel));
    const nume = (list) => list.map((fel) => feluri.get(fel)).join("; ");
    if (!lipsa.length) return "orice material";
    return lipsa.length < 4 ? `orice material, în afară de: ${nume(lipsa)}` : nume(la);
  };
  // Legile din atlas se numesc doar; ce spun și cât țin stă la ele: npm run legi -- nume.
  const legile = (rule) => rule.legi?.map((id) => `\`lege:${id}\``).join(", ");
  const deUnde = (rule) =>
    rule.link ? `${rule.src} ([pagina citită la ${rule.citit}](${rule.link}))` : rule.src;
  // Aceeași regulă, spusă altfel la un fel de material: se scriu doar lucrurile care diferă.
  const altfel = (rule) =>
    Object.entries(rule.fel ?? {}).flatMap(([fel, own]) => [
      `- **Altfel la „${feluri.get(fel)}”:**`,
      ...rand("Se numește", own.name, "  "),
      ...rand("Dovada", own.ev, "  "),
      ...rand("De ce contează", own.why, "  "),
      ...rand("Cum repari", own.fix, "  "),
      ...rand("De unde", own.src && deUnde({ ...rule, ...own }), "  "),
      ...rand("Din atlas", legile(own), "  "),
      ...rand("Întrebarea pusă lui Claude", own.q, "  "),
    ]);
  const table = (meta) =>
    Object.entries(meta)
      .map(([id, rule]) =>
        [
          `### ${id}. ${rule.name}\n`,
          ...rand("La", rule.la && unde(rule.la)),
          ...rand("Cum se verifică", CUM[rule.by]),
          ...rand("Dovada", rule.ev),
          ...rand("De ce contează", rule.why),
          ...rand("Cum repari", rule.fix),
          ...rand("De unde", deUnde(rule)),
          ...rand("Din atlas", legile(rule)),
          ...(rule.stop ? ["- **Poate opri publicarea.**"] : []),
          ...rand("Întrebarea pusă lui Claude", rule.q),
          ...altfel(rule),
          "",
        ].join("\n"),
      )
      .join("\n");
  return `# Regulile laboratorului

Fișier făcut automat din regulile paginii (\`npm run laborator\`). Nu-l schimba de mână.

Eticheta spune de unde vine regula: o lege, regula unei platforme, un studiu, practica sau doar o orientare.
Niciuna nu spune câte vizualizări iei sau cât vinzi. La „poate opri publicarea”, filtrul zice dacă e cazul: o încălcare
sigură oprește, o lipsă care se repară doar pică. Ce n-a putut fi verificat nu se socotește nici trecut, nici picat.

## Clipuri scurte

${table(G_META)}
## Filme lungi de YouTube

${table(Y_META)}
## Reclame, produse, pagini de magazin și orice altceva

„${R_KINDS.at(-1)[1]}” înseamnă orice alt material: un mesaj, o ofertă, un meniu, un afiș, un discurs, un nume. Acolo se
aplică doar regulile care țin la orice text sau imagine; cele din lege opresc materialul și când nu se vinde nimic, fiindcă
o grabă falsă sau o părere inventată păcălește la fel.

Regulile din lege și cele ale platformelor sunt o listă de verificare, nu sfat de avocat. Legile românești au fost citite în
copii neoficiale la zi, fiindcă portalul oficial nu s-a deschis; la o amendă sau la un caz neclar, verifică pe
legislatie.just.ro sau întreabă un avocat.

${table(R_META)}`;
}

// Ce au învățat amândoi, pe scurt, ca filtrul din pagină să țină cont: o învățătură pe rând.
export function lessonsJson() {
  const date = citeste();
  const lines = deFolosit(date, null).map((nota) => {
    const { titlu, tema, sens, la, cand, stare, importanta, dovada, segment, data, text } = nota;
    return JSON.stringify({
      titlu,
      tema,
      sens,
      la,
      unde: locuri(nota, date.segmente),
      cand: cand || undefined,
      stare,
      importanta: Number(importanta) || undefined,
      dovada,
      /* cui îi aparține și povestea ei pe scurt: pagina arată de la cine vine, iar chatul o poate citi */
      segment,
      data,
      text: text ? text.slice(0, 620) : undefined,
    });
  });
  return `[\n${lines.join(",\n")}\n]\n`;
}

// Ce e adevărat acum la lege, rețele, reclame și unelte: un lucru pe rând, ca legile.
export const laziJson = () =>
  atlasJson(JSON.parse(fs.readFileSync(at("src/lib/nous/data/lazi.json"), "utf8")));

// Ce stă în Git trebuie să fie la zi; restul doar se reface.
export const TRACKED = ["laborator/REGULI.md"];

export async function outputs() {
  const page = pageSource();
  const atlas = atlasJson(await atlasFromApp());
  const lessons = lessonsJson();
  return {
    "public/laborator/index.html": inAplicatie(),
    "public/laborator/nous_atlas.json": atlas,
    "public/laborator/invatat.json": lessons,
    "public/laborator/lazi.json": laziJson(),
    "laborator/gata/index.html": document_(page),
    "laborator/gata/nous_atlas.json": atlas,
    "laborator/gata/invatat.json": lessons,
    "laborator/gata/lazi.json": laziJson(),
    "laborator/gata/verificare.py": fs.readFileSync(at("laborator/verificare.py"), "utf8"),
    "laborator/REGULI.md": rulesDoc(),
  };
}

export async function refa({ check = false, spune = console.log } = {}) {
  let stale = 0;
  for (const [name, text] of Object.entries(await outputs())) {
    const file = at(name);
    if (fs.existsSync(file) && fs.readFileSync(file, "utf8") === text) continue;
    if (check && !TRACKED.includes(name)) continue;
    stale++;
    if (!check) {
      fs.mkdirSync(path.dirname(file), { recursive: true });
      fs.writeFileSync(file, text);
    }
    spune(`${check ? "trebuie refăcut" : "scris"}: ${name}`);
  }
  if (!stale) spune("laboratorul e la zi");
  if (check && stale) process.exitCode = 1;
}

async function main() {
  const bland = process.argv.includes("--bland");
  try {
    await refa({ check: process.argv.includes("--check") });
  } catch (error) {
    if (!bland) throw error;
    console.warn(
      `laboratorul nu s-a putut reface, rămâne varianta de dinainte: ${error?.message ?? error}`,
    );
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url))
  await main();
