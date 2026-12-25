// Face dosarul „Nous pe calculatorul tău”: pagina, legile, motorul și serverul mic, gata de mutat pe orice calculator cu Node.
//   npm run local              scrie local/gata/ (se poate copia ca orice dosar)
// Tot ce iese de aici vine din repo: după o schimbare la legi sau la pagină, comanda îl reface.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import {
  atlasFromApp,
  atlasJson,
  laziJson,
  lessonsJson,
  peCalculator,
  pentruLocal,
} from "../laborator/construieste.mjs";
import { cunostinte } from "./cunostinte.mjs";
import { codulMotorului } from "./motor.mjs";
import { traduce } from "./ts.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SURSE = path.join(root, "local");

// Ghidul, ca pagină: titluri, paragrafe, liste, tabele, îngroșat, comenzi și linkuri, cât se folosește în el.
export function caPagina(md) {
  const text = (t) =>
    t
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/`([^`]+)`/g, "<code>$1</code>")
      .replace(/\*\*(.+?)\*\*/g, "<b>$1</b>")
      .replace(/\[([^\]]+)\]\((https:[^)]+)\)/g, '<a href="$2">$1</a>');
  const bucata = (b) => {
    const [prima] = b;
    const titlu = /^(#+) (.+)/.exec(prima);
    if (titlu) return `<h${titlu[1].length}>${text(titlu[2])}</h${titlu[1].length}>`;
    if (prima.startsWith("|")) {
      const [cap, , ...randuri] = b.map((r) => r.split("|").slice(1, -1));
      const rand = (celule, fel) =>
        `<tr>${celule.map((c) => `<${fel}>${text(c.trim())}</${fel}>`).join("")}</tr>`;
      return `<table>${rand(cap, "th")}${randuri.map((r) => rand(r, "td")).join("")}</table>`;
    }
    if (prima.startsWith("- "))
      return `<ul>${b
        .join("\n")
        .slice(2)
        .split("\n- ")
        .map((x) => `<li>${text(x)}</li>`)
        .join("")}</ul>`;
    return `<p>${text(b.join("\n"))}</p>`;
  };
  const corp = md
    .trim()
    .split(/\n\s*\n/)
    .map((b) => bucata(b.split("\n")))
    .join("\n");
  return `<!doctype html>
<html lang="ro"><meta charset="utf-8"><meta name="viewport" content="width=device-width">
<title>${/^# (.+)/.exec(md)[1]}</title>
<style>body{max-width:44rem;margin:2rem auto;padding:0 1rem;font:17px/1.6 system-ui,sans-serif;color:#1c1c1a;background:#fbfaf7}
code{background:#eceae3;padding:.1em .35em;border-radius:4px;user-select:all}
table{border-collapse:collapse;width:100%}td,th{border:1px solid #d6d3ca;padding:.5rem;text-align:left;vertical-align:top}</style>
${corp}
</html>
`;
}

export async function construieste(out = path.join(SURSE, "gata")) {
  const pune = (nume, continut) => {
    const fisier = path.join(out, nume);
    fs.mkdirSync(path.dirname(fisier), { recursive: true });
    fs.writeFileSync(fisier, continut);
  };
  // Ce a făcut omul („date”) și setările lui rămân; restul se scrie din nou.
  for (const nume of fs.existsSync(out) ? fs.readdirSync(out) : [])
    if (!["date", "setari.json"].includes(nume))
      fs.rmSync(path.join(out, nume), { recursive: true, force: true });
  for (const nume of fs.readdirSync(SURSE))
    if (/\.(?:mjs|cmd|sh|md|json)$/.test(nume))
      // Windows citește fișierele .cmd rând cu rând doar cu sfârșitul lui de rând.
      pune(
        nume,
        nume.endsWith(".cmd")
          ? fs.readFileSync(path.join(SURSE, nume), "utf8").replace(/\r?\n/g, "\r\n")
          : fs.readFileSync(path.join(SURSE, nume)),
      );
  // Pe Windows, un fișier .md se deschide cu semnele lui cu tot sau nu se deschide deloc; pagina asta se deschide în browser.
  pune("CITESTE-MA.html", caPagina(fs.readFileSync(path.join(SURSE, "CITESTE-MA.md"), "utf8")));
  if (process.platform !== "win32") fs.chmodSync(path.join(out, "porneste.sh"), 0o755);
  const atlas = await atlasFromApp();
  pune("pagina/index.html", peCalculator());
  pune("pagina/nous_atlas.json", atlasJson(atlas));
  pune("pagina/invatat.json", lessonsJson());
  pune("pagina/lazi.json", laziJson());
  // Cu vorbele paginii de pe calculator: aici răspunde AI-ul instalat, nu Claude.
  pune("motor/pagina.mjs", pentruLocal(codulMotorului()));
  traduce(["src/lib/nous/agent.ts", "src/lib/nous/cere.server.ts"], root, path.join(out, "motor"), {
    mutabil: true,
  });
  pune(
    "motor.mjs",
    `// Făcut de unelte/local.mjs.
export { incarca } from "./motor/pagina.mjs";
export { readTurn } from "./motor/src/lib/nous/agent.mjs";
export { SISTEM } from "./motor/src/lib/nous/cere.server.mjs";
`,
  );
  const { SISTEM, incarca } = await import(
    `${pathToFileURL(path.join(out, "motor.mjs")).href}?${Date.now()}`
  );
  const { askedAbout } = await import(
    pathToFileURL(path.join(out, "motor/src/lib/nous/data/intrebari.mjs")).href
  );
  const lectii = JSON.parse(lessonsJson());
  // cu un AI pornit, ca lista să fie întreagă
  const P = incarca(atlas);
  P.S.sample = () => {};
  for (const [nume, text] of Object.entries(
    cunostinte(atlas, lectii, JSON.parse(laziJson()), SISTEM, {
      intrebari: askedAbout,
      stie: P.stieAcum(),
    }),
  ))
    pune(nume, text);
  return out;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const out = await construieste();
  console.log(
    `Gata: ${out}\nPe Windows, dublu clic pe porneste.cmd. Pașii: ${path.join(out, "CITESTE-MA.html")}`,
  );
}
