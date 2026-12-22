// Scrie o învățătură nouă, dacă trece verificarea. Exemplu:
//   npm run invata -- reclame --tema pret-cu-livrare --titlu "Prețul cu livrarea inclusă aduce mai multe comenzi" \
//     --sens ajuta --la comanda --unde pagina-produs --stare semn --dovada practica --text "Ce am făcut și ce urmează."
// Câmpurile și valorile lor: invatat/README.md. Cu --proba arată fișierul, dar nu îl scrie.
import { randomBytes } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { citeste, parse, root, slug, temeApropiate, VALORI, verifica } from "./invatat.mjs";
import { cautaPrivat, cuvintePrivate } from "./privat.mjs";

const ORDINE = [
  "titlu",
  "tema",
  "sens",
  "la",
  "unde",
  "cand",
  "stare",
  "dovada",
  "statut",
  "sursa",
  "pagina",
  "citit",
  "variante",
  "rezultat",
  "comparatii",
  "repeta",
  "data",
  "de-la",
  "inlocuieste",
  "motiv",
];

export function dinArgumente(args) {
  const campuri = {};
  let dosar = null;
  for (let i = 0; i < args.length; i++) {
    if (args[i] === "--proba") campuri.proba = true;
    else if (args[i].startsWith("--")) {
      const nume = args[i].slice(2);
      if (nume !== "text" && !ORDINE.includes(nume)) throw new Error(`nu cunosc „--${nume}”`);
      if (args[i + 1] === undefined) throw new Error(`după „--${nume}” lipsește valoarea`);
      campuri[nume] = args[++i];
    } else if (!dosar) dosar = args[i];
    else throw new Error(`nu înțeleg „${args[i]}”; textele cu spații se pun între ghilimele`);
  }
  return { dosar, ...campuri };
}

export function invata(
  { dosar, text = "", proba = false, ...campuri },
  { cunoscute = null, base = root, azi } = {},
) {
  const zi = azi ?? new Date().toISOString().slice(0, 10);
  const date = citeste(base);
  const dosare = ["general", ...Object.keys(date.segmente)];
  if (!dosare.includes(dosar))
    return { greseli: [`spune întâi segmentul: ${dosare.join(", ")}`], atentii: [], vecine: [] };
  const nota = { ...campuri, tema: campuri.tema ?? slug(campuri.titlu), data: campuri.data ?? zi };
  const rand = (value) =>
    String(value)
      .replace(/\s*\n\s*/g, " ")
      .trim();
  const continut = `---\n${ORDINE.filter((camp) => nota[camp])
    .map((camp) => `${camp}: ${rand(nota[camp])}`)
    .join("\n")}\n---\n\n${text.trim()}\n`;
  // Patru semne la întâmplare: doi oameni pot scrie în aceeași zi despre aceeași temă fără să se suprapună.
  const id = `${zi}-${slug(nota.tema)}-${randomBytes(2).toString("hex")}`;
  const fisier = `invatat/${dosar}/${id}.md`;
  const noua = { id, fisier, segment: dosar, ...parse(continut) };
  const { greseli, atentii } = verifica(
    { ...date, invataturi: [...date.invataturi, noua] },
    { cunoscute, azi: zi },
  );
  for (const ce of cautaPrivat(continut, cuvintePrivate(base))) greseli.push(`conține ${ce}`);
  if (!text.trim())
    greseli.push("spune în --text, în două-trei propoziții, ce ai făcut, ce a ieșit și ce urmează");
  const vecine = date.invataturi.filter((other) => !other.gresit && other.tema === noua.tema);
  const apropiate = temeApropiate(noua.tema, [
    ...new Set(date.invataturi.map((other) => other.tema)),
  ]);
  const aMea = (line) => line.includes(fisier) || line.includes("SE BAT CAP");
  const rezultat = {
    fisier,
    continut,
    greseli: greseli.filter((line) => aMea(line) || !line.startsWith("invatat/")),
    atentii: atentii.filter((line) => aMea(line) || line.includes(`„${noua.tema}”`)),
    vecine,
    apropiate,
  };
  if (!rezultat.greseli.length && !proba) {
    fs.mkdirSync(path.join(base, "invatat", dosar), { recursive: true });
    fs.writeFileSync(path.join(base, fisier), continut);
    rezultat.scris = true;
  }
  return rezultat;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const args = process.argv.slice(2);
  if (!args.length) {
    console.log(
      `Folosire: npm run invata -- SEGMENT --tema … --titlu "…" --sens … --la … --stare … --dovada … --text "…"\n\n${Object.entries(
        VALORI,
      )
        .filter(([name]) => name !== "hotarare")
        .map(([name, values]) => `--${name}: ${values.join(", ")}`)
        .join("\n")}\n\nToate câmpurile, cu exemple: invatat/README.md`,
    );
    process.exit(1);
  }
  const { cunoscute } = await import("./verifica.mjs");
  const { legileDeAcum } = await import("./legi.mjs");
  let cerute;
  try {
    cerute = dinArgumente(args);
  } catch (error) {
    console.log(error.message);
    process.exit(1);
  }
  const r = invata(cerute, { cunoscute: cunoscute(await legileDeAcum()) });
  if (r.vecine?.length) {
    console.log("Despre aceeași temă știm deja:");
    for (const nota of r.vecine)
      console.log(`  - [${nota.stare}, ${nota.sens} la ${nota.la}] ${nota.titlu} (${nota.fisier})`);
  }
  if (r.apropiate?.length) console.log(`Teme care par la fel: ${r.apropiate.join(", ")}`);
  for (const line of r.atentii) console.log(`De citit: ${line}`);
  if (r.greseli.length) {
    console.log("Nu am scris nimic:");
    for (const line of r.greseli) console.log(`  - ${line}`);
    process.exitCode = 1;
  } else {
    console.log(r.scris ? `Scris: ${r.fisier}` : `\n${r.continut}`);
    if (r.scris) console.log('Urcă pe GitHub la sfârșit, cu: npm run gata -- "ce ai făcut"');
  }
}
