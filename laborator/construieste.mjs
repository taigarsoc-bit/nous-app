// Face varianta laboratorului care merge din aplicația Nous:
//   1. scoate atlasul din src/lib/nous (aceleași legi ca în aplicație) în public/laborator/nous_atlas.json;
//   2. pune pagina laborator/laborator.html în public/laborator/index.html, cu antetul unui document întreg;
//   3. scrie laborator/REGULI.md din regulile aflate chiar în pagină.
// Rulare: npm run laborator        (doar verificare, fără să scrie: npm run laborator -- --check)
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { rolldown } from "rolldown";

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

export async function atlasFromApp() {
  const bundle = await rolldown({
    input: at("src/lib/nous/catalog.ts"),
    resolve: { alias: { "@": at("src") } },
    platform: "node",
    logLevel: "silent",
  });
  const { output } = await bundle.generate({ format: "esm" });
  await bundle.close();
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "nous-atlas-"));
  try {
    const file = path.join(dir, "catalog.mjs");
    fs.writeFileSync(file, output[0].code);
    const { entries } = await import(pathToFileURL(file).href);
    return entries.map((entry) =>
      Object.fromEntries(
        FIELDS.filter((key) => entry[key] !== undefined).map((key) => [key, entry[key]]),
      ),
    );
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
}

// O lege pe rând, ca să se vadă ușor ce s-a schimbat.
export const atlasJson = (entries) =>
  `[\n${entries.map((entry) => JSON.stringify(entry)).join(",\n")}\n]\n`;

export const pageSource = () => fs.readFileSync(at("laborator/laborator.html"), "utf8");

export const standalone = (page) =>
  `<!doctype html>
<html lang="ro"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><style>:root{padding:env(safe-area-inset-top,0px) 0 env(safe-area-inset-bottom,0px)}body{margin:0}img{max-width:100%}[hidden]{display:none!important}</style></head><body>
${page}
</body></html>
`;

// Citește o listă de reguli chiar din pagină. `scope` = numele pe care lista le folosește din restul paginii.
function objectIn(page, name, scope = {}) {
  const start = page.indexOf(`const ${name}={`);
  if (start < 0) return null;
  const end = page.indexOf("}};", start);
  const source = page.slice(start + `const ${name}=`.length, end + 2);
  return Function(...Object.keys(scope), `return ${source}`)(...Object.values(scope));
}

const stringIn = (page, name) => page.match(new RegExp(`const ${name}='([^']*)';`))?.[1] ?? "";

export function rulesDoc(page) {
  const table = (meta) =>
    Object.entries(meta)
      .map(
        ([id, rule]) =>
          `### ${id}. ${rule.name}\n\n- **Dovada:** ${rule.ev}\n- **De ce contează:** ${rule.why}\n- **De unde:** ${rule.src}\n${rule.q ? `- **Întrebarea pusă lui Claude:** ${rule.q}\n` : ""}`,
      )
      .join("\n");
  const clip = objectIn(page, "G_META");
  const film = objectIn(page, "Y_META", { G_META: clip, YT: stringIn(page, "YT") });
  return `# Regulile laboratorului

Fișier făcut automat din \`laborator/laborator.html\` (\`npm run laborator\`). Nu-l schimba de mână.

Eticheta spune de unde vine regula: ghidul unei platforme, un studiu, practica creatorilor sau doar o orientare.
Niciuna nu spune câte vizualizări iei.

## Clipuri scurte

${table(clip)}${film ? `\n## Filme lungi de YouTube\n\n${table(film)}` : ""}`;
}

async function main() {
  const check = process.argv.includes("--check");
  const page = pageSource();
  const entries = await atlasFromApp();
  const files = {
    "public/laborator/nous_atlas.json": atlasJson(entries),
    "public/laborator/index.html": standalone(page),
    "laborator/REGULI.md": rulesDoc(page),
  };
  let stale = 0;
  for (const [name, text] of Object.entries(files)) {
    const file = at(name);
    const same = fs.existsSync(file) && fs.readFileSync(file, "utf8") === text;
    if (same) continue;
    stale++;
    if (!check) {
      fs.mkdirSync(path.dirname(file), { recursive: true });
      fs.writeFileSync(file, text);
    }
    console.log(`${check ? "trebuie refăcut" : "scris"}: ${name}`);
  }
  console.log(
    `${entries.length} legi în atlas; ${stale ? `${stale} fișiere ${check ? "vechi" : "scrise"}` : "totul e la zi"}`,
  );
  if (check && stale) process.exitCode = 1;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url))
  await main();
