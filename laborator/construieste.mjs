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
import { fileURLToPath, pathToFileURL } from "node:url";
import { rolldown } from "rolldown";
import { citeste, deFolosit, locuri } from "../unelte/invatat.mjs";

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
//   st     statutul legii, după studiul care o reprezintă, dacă are un număr de oameni citit;
//   faraN  studiile fără un astfel de număr; aplicația scrie la ele „Fără N”.
const ENTRY = "atlas-pentru-laborator";
const SOURCE = `export { entries } from "@/lib/nous/catalog";
export { hasCountedN, leadProtocol } from "@/lib/nous/protocol";`;

function forLab(entry, { hasCountedN, leadProtocol }) {
  const lead = leadProtocol(entry.protocols);
  const fields = FIELDS.filter((key) => entry[key] !== undefined).map((key) => [key, entry[key]]);
  return {
    ...Object.fromEntries(fields),
    ...(entry.protocols && {
      protocols: entry.protocols.map((item) =>
        hasCountedN(item.n) ? item : { ...item, faraN: true },
      ),
    }),
    st: lead && hasCountedN(lead.n) ? lead.status : null,
  };
}

// `base` = unde sunt fișierele aplicației; altceva decât repo-ul doar când se compară cu o versiune mai veche.
export async function atlasFromApp(base = root) {
  const bundle = await rolldown({
    input: ENTRY,
    plugins: [
      {
        name: ENTRY,
        resolveId: (id) => (id === ENTRY ? id : null),
        load: (id) => (id === ENTRY ? SOURCE : null),
      },
    ],
    resolve: { alias: { "@": path.join(base, "src") } },
    platform: "node",
    logLevel: "silent",
  });
  const { output } = await bundle.generate({ format: "esm" });
  await bundle.close();
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "nous-atlas-"));
  try {
    const file = path.join(dir, "catalog.mjs");
    fs.writeFileSync(file, output[0].code);
    const app = await import(pathToFileURL(file).href);
    return app.entries.map((entry) => forLab(entry, app));
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
}

// O lege pe rând, ca să se vadă ușor ce s-a schimbat.
export const atlasJson = (entries) =>
  `[\n${entries.map((entry) => JSON.stringify(entry)).join(",\n")}\n]\n`;

// ---------- pagina, din bucăți ----------
// Un nume cu @ în față e un fișier din afara paginii, folosit și de uneltele din repo; în pagină intră fără „export”.
const piece = (name) =>
  name.startsWith("@")
    ? fs.readFileSync(at(name.slice(1)), "utf8").replace(/^export /gm, "")
    : fs.readFileSync(at("laborator/pagina", name), "utf8");
// Bucățile de formular ale fiecărui segment stau în dosarul lui: <!-- bucata: reclame/formular.html -->
const withPieces = (html) =>
  html.replace(/^[ \t]*<!-- bucata: (\S+) -->\n/gm, (_, name) => piece(name));
export const pieces = () => JSON.parse(piece("ordine.json")).js;
export const pageScript = () =>
  pieces()
    .map((name) => `/* ===== ${name} ===== */\n${piece(name)}`)
    .join("\n");

export const pageSource = () =>
  `${piece("comun/cap.html")}<style>
${piece("comun/stil.css")}</style>
${withPieces(piece("comun/corp.html"))}<script>
{
${pageScript()}}
</script>
${piece("comun/dupa.html")}`;

// Funcțiile și regulile din bucățile care doar citesc text, fără browser. Bucățile cu ecranul nu se pot încărca așa.
const READERS = [
  "@unelte/cifre.mjs",
  "comun/baza.js",
  "clipuri/text.js",
  "filme/text.js",
  "filme/pasi.js",
  "reclame/text.js",
  "reclame/cifre.js",
  "reclame/intrebari.js",
  "reclame/pasi.js",
];
export const fromPage = (names, files = READERS) =>
  new Function(`${files.map(piece).join("\n")}\nreturn {${names.join(",")}};`)();

export const standalone = (page) =>
  `<!doctype html>
<html lang="ro"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><style>:root{padding:env(safe-area-inset-top,0px) 0 env(safe-area-inset-bottom,0px)}body{margin:0}img{max-width:100%}[hidden]{display:none!important}</style></head><body>
<nav style="padding:4px max(5vw,16px);background:light-dark(#fff,#1e2023);font:500 15px/1.5 system-ui,sans-serif"><a href="../?view=lab" style="display:inline-flex;align-items:center;min-height:44px;color:inherit">Înapoi în Nous</a></nav>
${page}
</body></html>
`;

export function rulesDoc() {
  const table = (meta) =>
    Object.entries(meta)
      .map(
        ([id, rule]) =>
          `### ${id}. ${rule.name}\n\n- **Dovada:** ${rule.ev}\n- **De ce contează:** ${rule.why}\n- **De unde:** ${rule.src}\n${rule.q ? `- **Întrebarea pusă lui Claude:** ${rule.q}\n` : ""}`,
      )
      .join("\n");
  const {
    G_META: clip,
    Y_META: film,
    R_META: ads,
    R_KINDS: kinds,
  } = fromPage(["G_META", "Y_META", "R_META", "R_KINDS"]);
  // La reclame, o regulă ține de felul materialului, are o reparație și poate opri publicarea.
  const label = new Map(kinds);
  const by = { numarat: "numărată de pagină", judecat: "citită de Claude", om: "confirmată de om" };
  const adTable = Object.entries(ads)
    .map(([id, rule]) =>
      [
        `### ${id}. ${rule.name}\n`,
        `- **La:** ${rule.la.length === kinds.length ? "orice material" : rule.la.map((kind) => label.get(kind)).join("; ")}`,
        `- **Cum se verifică:** ${by[rule.by]}${rule.stop ? "; **dacă pică, nu se publică așa**" : ""}`,
        `- **Dovada:** ${rule.ev}`,
        `- **Ce faci dacă pică:** ${rule.fix}`,
        `- **De ce contează:** ${rule.why}`,
        `- **De unde:** ${rule.src}`,
        ...(rule.q ? [`- **Întrebarea pusă lui Claude:** ${rule.q}`] : []),
        "",
      ].join("\n"),
    )
    .join("\n");
  return `# Regulile laboratorului

Fișier făcut automat din regulile paginii (\`npm run laborator\`). Nu-l schimba de mână.

Eticheta spune de unde vine regula: ghidul unei platforme, un studiu, practica creatorilor sau doar o orientare.
Niciuna nu spune câte vizualizări iei.

## Clipuri scurte

${table(clip)}
## Filme lungi de YouTube

${table(film)}
## Reclame, produse, poze și pagini

Se verifică înainte de publicare. O regulă de lege e aici ca listă de verificat, nu ca sfat juridic, iar niciuna nu spune
cât vinzi. Ce n-a putut fi verificat nu se socotește nici trecut, nici picat.

${adTable}`;
}

// Ce au învățat amândoi, pe scurt, ca filtrul din pagină să țină cont: o învățătură pe rând.
export function lessonsJson() {
  const date = citeste();
  const lines = deFolosit(date, null).map((nota) => {
    const { titlu, tema, sens, la, cand, stare, dovada } = nota;
    return JSON.stringify({
      titlu,
      tema,
      sens,
      la,
      unde: locuri(nota, date.segmente),
      cand: cand || undefined,
      stare,
      dovada,
    });
  });
  return `[\n${lines.join(",\n")}\n]\n`;
}

// Ce stă în Git trebuie să fie la zi; restul doar se reface.
export const TRACKED = ["laborator/REGULI.md"];

export async function outputs() {
  const page = pageSource();
  const atlas = atlasJson(await atlasFromApp());
  const lessons = lessonsJson();
  return {
    "public/laborator/index.html": standalone(page),
    "public/laborator/nous_atlas.json": atlas,
    "public/laborator/invatat.json": lessons,
    "laborator/gata/index.html": page,
    "laborator/gata/nous_atlas.json": atlas,
    "laborator/gata/invatat.json": lessons,
    "laborator/gata/verificare.py": fs.readFileSync(at("laborator/verificare.py"), "utf8"),
    "laborator/REGULI.md": rulesDoc(),
  };
}

async function build(check) {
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
    console.log(`${check ? "trebuie refăcut" : "scris"}: ${name}`);
  }
  if (!stale) console.log("laboratorul e la zi");
  if (check && stale) process.exitCode = 1;
}

async function main() {
  const bland = process.argv.includes("--bland");
  try {
    await build(process.argv.includes("--check"));
  } catch (error) {
    if (!bland) throw error;
    console.warn(
      `laboratorul nu s-a putut reface, rămâne varianta de dinainte: ${error?.message ?? error}`,
    );
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url))
  await main();
