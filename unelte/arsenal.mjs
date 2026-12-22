// Arsenalul: pentru fiecare moment din capul omului, loviturile care îl mișcă, cu exemplul „moale → tare” și legea din spate.
//   npm run arsenal               toate, pe momente
//   npm run arsenal -- vrea crede doar momentele astea
// Loviturile stau în src/lib/nous/data/arsenal.json; le folosesc pagina, aplicația și plugin-ul.
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { root } from "./invatat.mjs";
import { legileDeAcum } from "./legi.mjs";

export const MOMENTE = {
  opreste: "ÎL OPREȘTE",
  pricepe: "PRICEPE FĂRĂ EFORT",
  vrea: "VREA",
  crede: "CREDE",
  face: "FACE PASUL",
  ramane: "ÎI RĂMÂNE ÎN CAP",
};
const SIGUR = { ține: "ține", mic: "efect mic" };

export const loviturile = () =>
  JSON.parse(fs.readFileSync(path.join(root, "src/lib/nous/data/arsenal.json"), "utf8"));

export function pePagina(lovituri, legi, momente = Object.keys(MOMENTE)) {
  const dupa = new Map(legi.map((lege) => [lege.id, lege]));
  const una = (x) => {
    const [lege] = x.legi.map((id) => dupa.get(id)).filter(Boolean);
    return [
      `- ${x.miscare} [${x.unde.join(", ")}]`,
      `  moale: ${x.moale}`,
      `  TARE: ${x.tare}`,
      `  în capul lui: ${x.in_cap} (${x.legi.join(", ")}: ${SIGUR[lege?.st] ?? "nesigur"})`,
      x.grija ? `  grijă: ${x.grija}` : "",
    ]
      .filter(Boolean)
      .join("\n");
  };
  return momente
    .map((m) => [MOMENTE[m], ...lovituri.filter((x) => x.moment === m).map(una)].join("\n"))
    .join("\n\n");
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const cerute = process.argv.slice(2);
  const strain = cerute.find((m) => !MOMENTE[m]);
  if (strain) {
    console.error(`Nu cunosc momentul „${strain}”. Am: ${Object.keys(MOMENTE).join(", ")}`);
    process.exit(1);
  }
  console.log(pePagina(loviturile(), await legileDeAcum(), cerute.length ? cerute : undefined));
}
