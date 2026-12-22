// Scrie o învățătură nouă, dacă trece verificarea. Exemplu:
//   npm run invata -- reclame --tema pret-cu-livrare --titlu "Prețul cu livrarea inclusă aduce mai multe comenzi" \
//     --sens ajuta --la comanda --unde pagina-produs --stare semn --dovada practica --text "Ce am făcut și ce urmează."
// Câmpurile și valorile lor: invatat/README.md. Ce s-a scris urcă imediat pe GitHub. Cu --proba arată fișierul, dar nu îl
// scrie. Cu --local rămâne la tine până la npm run gata. Cu --cifre-publice spui că omul e de acord ca cifrele testului să
// fie văzute de oricine.
import { randomBytes } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import {
  citeste,
  parLaFel,
  parse,
  plafon,
  rezultat as cifrele,
  root,
  slug,
  VALORI,
  verifica,
} from "./invatat.mjs";
import { cautaPrivat, cuvintePrivate } from "./privat.mjs";
import { cate } from "./simplu.mjs";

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

// Steagurile, fără valoare după ele.
const STEAGURI = { "--proba": "proba", "--local": "local", "--cifre-publice": "cifrePublice" };

export function dinArgumente(args) {
  const campuri = {};
  let dosar = null;
  for (let i = 0; i < args.length; i++) {
    if (args[i] in STEAGURI) campuri[STEAGURI[args[i]]] = true;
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
  { dosar, text = "", proba = false, cifrePublice = false, ...campuri },
  { cunoscute = null, base = root, azi } = {},
) {
  const zi = azi ?? new Date().toISOString().slice(0, 10);
  const date = citeste(base);
  const dosare = ["general", ...Object.keys(date.segmente)];
  if (!dosare.includes(dosar))
    return {
      greseli: [`spune întâi segmentul: ${dosare.join(", ")}`],
      atentii: [],
      vecine: [],
      asemanatoare: [],
    };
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
  const variante = cifrele(noua.rezultat);
  const { cifre, max } = plafon(noua, date.invataturi);
  if (variante.length && max && !cifrePublice)
    greseli.push(
      `repo-ul poate fi văzut de oricine, deci și cifrele testului. Întreabă-l pe om. Dacă e de acord, adaugă --cifre-publice. Dacă nu, scrie --rezultat privat și --stare ${max === "ipoteza" ? "ipoteza" : "semn"}: fără cifre la vedere, mai mult nu se poate`,
    );
  const facut = variante.reduce((sum, item) => sum + item.facut, 0);
  if (cifre && noua.stare !== "ipoteza" && Math.abs(cifre.relativ) > 0.5 && facut < 200)
    atentii.push(
      `${fisier}: o diferență de ${Math.round(cifre.relativ * 100)}% scoasă din numai ${cate(facut, "rezultat", "rezultate")} iese aproape mereu mai mică la repetare. Spune-i omului direcția, nu mărimea, și repetă testul`,
    );
  const altele = date.invataturi.filter((other) => !other.gresit);
  const aMea = (line) => line.includes(fisier) || line.includes("SE BAT CAP");
  const rezultat = {
    fisier,
    continut,
    greseli: greseli.filter((line) => aMea(line) || !line.startsWith("invatat/")),
    atentii: atentii.filter((line) => aMea(line) || line.includes(`„${noua.tema}”`)),
    vecine: altele.filter((other) => other.tema === noua.tema),
    asemanatoare: altele.filter((other) => other.stare !== "retras" && parLaFel(noua, other)),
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
        .join(
          "\n",
        )}\n--proba: arată fișierul, dar nu îl scrie\n--local: nu urcă acum, ci la npm run gata\n--cifre-publice: omul e de acord ca cifrele testului să se vadă\n\nToate câmpurile, cu exemple: invatat/README.md`,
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
  const stiute = cunoscute(await legileDeAcum());
  const r = invata(cerute, { cunoscute: stiute });
  const arata = (titlu, note) => {
    if (!note.length) return;
    console.log(titlu);
    for (const nota of note.slice(0, 6))
      console.log(`  - [${nota.stare}, ${nota.sens} la ${nota.la}] ${nota.titlu} (${nota.fisier})`);
  };
  arata("Despre aceeași temă am mai învățat:", r.vecine);
  arata("Par despre același lucru; dacă sunt, folosește aceeași --tema:", r.asemanatoare);
  for (const line of r.atentii) console.log(`De citit: ${line}`);
  if (r.greseli.length) {
    console.log("Nu am scris nimic:");
    for (const line of r.greseli) console.log(`  - ${line}`);
    process.exitCode = 1;
  } else {
    // Creierul vechi și ce s-a aflat acum trebuie puse față în față de cineva care înțelege; calculatorul doar le aduce.
    const { raspunsuri, toate } = await import("./cauta.mjs");
    const stim = raspunsuri(`${cerute.titlu} ${cerute.tema ?? ""}`, await toate())
      .filter(({ nume }) => nume !== "CE AM ÎNVĂȚAT NOI")
      .flatMap(({ parte }) => parte.slice(0, 2));
    if (stim.length) {
      console.log("Nous mai știe despre asta (dacă spune altceva, spune-i omului):");
      for (const item of stim) console.log(`  - [${item.cat}] ${item.titlu} (${item.id})`);
    }
    console.log(r.scris ? `Scris: ${r.fisier}` : `\n${r.continut}`);
    if (r.scris && cerute.local)
      console.log('Rămâne la tine până la npm run gata -- "ce ai făcut"');
    else if (r.scris) {
      const { urcaAcum } = await import("./urca-acum.mjs");
      urcaAcum({ fisier: r.fisier, titlu: cerute.titlu, cunoscute: stiute });
    }
  }
}
