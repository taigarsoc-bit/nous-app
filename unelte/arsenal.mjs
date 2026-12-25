// Arsenalul: pentru fiecare moment din capul omului, loviturile care îl mișcă, cu exemplul „moale → tare” și legea din spate.
//   npm run arsenal                    toate, pe scurt: ce faci și exemplul tare, ca să încapă într-o singură citire
//   npm run arsenal -- clip            doar cele pentru un loc (text, clip, poza, pagina, discutie), tot pe scurt
//   npm run arsenal -- vrea crede      momentele astea, întregi: exemplul moale, ce se întâmplă în capul lui, legea, grija
//   npm run arsenal -- clip vrea       momentul întreg, doar pentru locul ăsta
// Loviturile stau în src/lib/nous/data/arsenal.json; le folosesc pagina, aplicația și plugin-ul.
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { statut } from "./arata-legi.mjs";
import { root } from "./invatat.mjs";
import { legileDeAcum } from "./legi.mjs";
import { comanda } from "./comanda.mjs";

export const MOMENTE = {
  opreste: "ÎL OPREȘTE",
  pricepe: "PRICEPE FĂRĂ EFORT",
  vrea: "VREA",
  crede: "CREDE",
  face: "FACE PASUL",
  ramane: "ÎI RĂMÂNE ÎN CAP",
};

export const loviturile = () =>
  JSON.parse(fs.readFileSync(path.join(root, "src/lib/nous/data/arsenal.json"), "utf8"));

export const LOCURI = ["text", "clip", "poza", "pagina", "discutie"];

const peMomente = (lovituri, momente, una) =>
  momente
    .map((m) => [m, lovituri.filter((x) => x.moment === m)])
    .filter(([, L]) => L.length)
    .map(([m, L]) => [`${MOMENTE[m]} (${m})`, ...L.map(una)].join("\n"))
    .join("\n\n");

/* pe scurt: destul cât să alegi */
export const peScurt = (lovituri, momente = Object.keys(MOMENTE)) =>
  peMomente(lovituri, momente, (x) => `- ${x.miscare} [${x.unde.join(", ")}]\n  TARE: ${x.tare}`);

export function pePagina(lovituri, legi, momente = Object.keys(MOMENTE)) {
  const dupa = new Map(legi.map((lege) => [lege.id, lege]));
  return peMomente(lovituri, momente, (x) => {
    const [lege] = x.legi.map((id) => dupa.get(id)).filter(Boolean);
    return [
      `- ${x.miscare} [${x.unde.join(", ")}]`,
      `  moale: ${x.moale}`,
      `  TARE: ${x.tare}`,
      `  în capul lui: ${x.in_cap} (${x.legi.join(", ")}: ${statut(lege)})`,
      x.grija ? `  grijă: ${x.grija}` : "",
    ]
      .filter(Boolean)
      .join("\n");
  });
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const cerute = process.argv.slice(2);
  const strain = cerute.find((c) => !MOMENTE[c] && !LOCURI.includes(c));
  if (strain) {
    console.error(
      `Nu cunosc „${strain}”. Momente: ${Object.keys(MOMENTE).join(", ")}. Locuri: ${LOCURI.join(", ")}`,
    );
    process.exit(1);
  }
  const momente = cerute.filter((c) => MOMENTE[c]);
  const locuri = cerute.filter((c) => LOCURI.includes(c));
  const lovituri = loviturile().filter(
    (x) => !locuri.length || x.unde.some((u) => locuri.includes(u)),
  );
  console.log(
    momente.length
      ? pePagina(lovituri, await legileDeAcum(), momente)
      : `${peScurt(lovituri)}\n\nÎntregi, cu legea și grija: ${comanda("arsenal")} ${[...locuri, Object.keys(MOMENTE).join(" sau ")].join(" ")}. Pe cele alese le citești întregi înainte să scrii.`,
  );
}
