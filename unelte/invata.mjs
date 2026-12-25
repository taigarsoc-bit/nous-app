// Scrie o învățătură nouă, dacă trece verificarea. Exemplu:
//   npm run invata -- reclame --tema pret-cu-livrare --titlu "Prețul cu livrarea inclusă aduce mai multe comenzi" \
//     --sens ajuta --la comanda --unde pagina-produs --stare semn --dovada practica --text "Ce am făcut și ce urmează."
// Câmpurile și valorile lor: invatat/README.md. Ce s-a scris urcă imediat pe GitHub. Cu --proba arată fișierul, dar nu îl
// scrie. Cu --local rămâne la tine până la npm run gata. Cu --cifre-publice spui că omul e de acord ca cifrele testului să
// fie văzute de oricine.
import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import {
  citeste,
  contraziceri,
  CUM_COMBINI,
  deCombinat,
  lista,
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
  "importanta",
  "dovada",
  "statut",
  "sursa",
  "pagina",
  "citit",
  "variante",
  "rezultat",
  "cifre",
  "comparatii",
  "repeta",
  "combina",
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
      if (!["text", "hotarare", ...ORDINE].includes(nume)) throw new Error(`nu cunosc „--${nume}”`);
      if (args[i + 1] === undefined) throw new Error(`după „--${nume}” lipsește valoarea`);
      campuri[nume] = args[++i];
    } else if (!dosar) dosar = args[i];
    else throw new Error(`nu înțeleg „${args[i]}”; textele cu spații se pun între ghilimele`);
  }
  return { dosar, ...campuri };
}

// O învățătură se numește și cu drumul ei, cum îl scriu uneltele: „invatat/reclame/2026-12-22-pret-1a2b.md”.
const nume = (text) =>
  lista(text)
    .map((item) => path.basename(item, ".md"))
    .join(", ");
const scrie = (campuri, ordine, text) =>
  `---\n${ordine
    .filter((camp) => campuri[camp])
    .map(
      (camp) =>
        `${camp}: ${String(campuri[camp])
          .replace(/\s*\n\s*/g, " ")
          .trim()}`,
    )
    .join("\n")}\n---\n\n${text.trim()}\n`;
// Patru semne scoase din ce scrie în ea: doi oameni pot scrie în aceeași zi despre aceeași temă fără să se suprapună, iar
// aceeași învățătură, încercată a doua oară, are același nume.
const semne = (text) => createHash("sha256").update(text).digest("hex").slice(0, 4);

// Hotărârile care se pot lua odată cu învățătura; la celelalte, cea care pierde se retrage sau se înlocuiește.
const PE_LOC = ["se-testeaza", "raman-amandoua"];

export function invata(
  { dosar, text = "", proba = false, cifrePublice = false, hotarare, ...campuri },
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
  const nota = {
    ...campuri,
    tema: campuri.tema ?? slug(campuri.titlu),
    data: campuri.data ?? zi,
    inlocuieste: nume(campuri.inlocuieste),
    repeta: nume(campuri.repeta),
    combina: nume(campuri.combina),
    ...(cifrePublice && { cifre: "publice" }),
    // Cu o hotărâre, motivul e al ei.
    ...(hotarare && { motiv: "" }),
  };
  const continut = scrie(nota, ORDINE, text);
  const id = `${zi}-${slug(nota.tema)}-${semne(`${dosar}\n${continut}`)}`;
  const fisier = `invatat/${dosar}/${id}.md`;
  const noua = { id, fisier, segment: dosar, ...parse(continut) };
  const invataturi = [...date.invataturi.filter((other) => other.id !== id), noua];
  const decizie = hotarare && hotaraste({ ...date, invataturi }, noua, hotarare, campuri.motiv, zi);
  const { greseli, atentii } = verifica(
    { ...date, invataturi, decizii: [...date.decizii, ...(decizie?.note ?? [])] },
    { cunoscute, azi: zi },
  );
  greseli.push(...(decizie?.greseli ?? []));
  for (const ce of cautaPrivat(
    [continut, ...(decizie?.fisiere ?? []).map((item) => item.continut)].join("\n"),
    cuvintePrivate(base) ?? [],
  ))
    greseli.push(`conține ${ce}`);
  const variante = cifrele(noua.rezultat);
  const { cifre } = plafon(noua, date.invataturi);
  const facut = variante.reduce((sum, item) => sum + item.facut, 0);
  if (cifre && noua.stare !== "ipoteza" && Math.abs(cifre.relativ) > 0.5 && facut < 200)
    atentii.push(
      `${fisier}: o diferență de ${Math.round(cifre.relativ * 100)}% scoasă din numai ${cate(facut, "rezultat", "rezultate")} iese aproape mereu mai mică la repetare. Spune-i omului direcția, nu mărimea, și repetă testul`,
    );
  const altele = date.invataturi.filter((other) => !other.gresit);
  const aMea = (line) => line.includes(fisier);
  const deAcum = { ...date, invataturi, decizii: [...date.decizii, ...(decizie?.note ?? [])] };
  const rezultat = {
    fisier,
    // Ce s-a mai învățat despre același lucru: nu oprește nimic, dar e de combinat de agent.
    combinat: deCombinat(deAcum).find(({ note }) => note.includes(noua)),
    continut,
    hotarari: decizie?.fisiere ?? [],
    greseli: greseli.filter((line) => aMea(line) || !line.startsWith("invatat/")),
    atentii: atentii.filter(
      (line) => !line.startsWith("DE COMBINAT") && (aMea(line) || line.includes(`„${noua.tema}”`)),
    ),
    vecine: altele.filter((other) => other.tema === noua.tema),
    asemanatoare: altele.filter((other) => other.stare !== "retras" && parLaFel(noua, other)),
  };
  if (!rezultat.greseli.length && !proba) {
    for (const item of [{ fisier, continut }, ...rezultat.hotarari]) {
      fs.mkdirSync(path.dirname(path.join(base, item.fisier)), { recursive: true });
      fs.writeFileSync(path.join(base, item.fisier), item.continut);
    }
    rezultat.scris = true;
  }
  return rezultat;
}

// Hotărârea scrisă odată cu învățătura care se bate cu una veche: unelta știe numele amândurora.
function hotaraste(date, noua, hotarare, motiv, zi) {
  if (!PE_LOC.includes(hotarare))
    return {
      greseli: [
        `--hotarare ${hotarare} nu se poate aici; alege din: ${PE_LOC.join(", ")}. Dacă una câștigă, scrie cealaltă la --inlocuieste sau treci-o la „retras”`,
      ],
    };
  if (!motiv?.trim())
    return { greseli: ["la --hotarare trebuie și --motiv: de ce ați hotărât așa"] };
  const certuri = contraziceri(date).filter(
    ({ a, b, exceptie, castiga }) => (a === noua || b === noua) && !exceptie && !castiga,
  );
  if (!certuri.length)
    return { greseli: ["nu se bate cu nimic la egalitate, deci nu e nevoie de --hotarare"] };
  const fisiere = certuri.map(({ a, b }) => {
    const veche = a === noua ? b : a;
    const continut = scrie(
      {
        titlu: `„${veche.titlu}” sau „${noua.titlu}”`,
        tema: noua.tema,
        intre: `${veche.id}, ${noua.id}`,
        hotarare,
        data: zi,
      },
      ["titlu", "tema", "intre", "hotarare", "data"],
      motiv,
    );
    const id = `${zi}-${slug(noua.tema)}-${semne(continut)}`;
    return { id, fisier: `invatat/decizii/${id}.md`, continut };
  });
  return {
    greseli: [],
    fisiere,
    note: fisiere.map((item) => ({ ...item, segment: "decizii", ...parse(item.continut) })),
  };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const args = process.argv.slice(2);
  if (!args.length) {
    console.log(
      `Folosire: npm run invata -- SEGMENT --tema … --titlu "…" --sens … --la … --stare … --dovada … --text "…"\n\n${Object.entries(
        VALORI,
      )
        .filter(([name]) => !["hotarare", "cifre"].includes(name))
        .map(([name, values]) => `--${name}: ${values.join(", ")}`)
        .join(
          "\n",
        )}\n--proba: arată fișierul, dar nu îl scrie\n--local: nu urcă acum, ci la npm run gata\n--cifre-publice: omul e de acord ca cifrele voastre să se vadă\n--hotarare ${PE_LOC.join("|")} --motiv "…": când se bate cu alta la egalitate\n\nToate câmpurile, cu exemple: invatat/README.md`,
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
  if (r.combinat && !r.greseli.length) {
    console.log(
      `DE COMBINAT DE TINE, AGENTULE: ${r.combinat.peDos ? "spun pe dos, la fel de sigur" : "spun despre același lucru"}. Nu s-a oprit nimic; ${CUM_COMBINI}.\n  --combina ${r.combinat.note.map(({ id }) => id).join(",")}`,
    );
  }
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
    console.log(
      r.scris
        ? `Scris: ${[r, ...r.hotarari].map((item) => item.fisier).join(", ")}`
        : `\n${[r, ...r.hotarari].map((item) => item.continut).join("\n")}`,
    );
    if (r.scris && cerute.local)
      console.log('Rămâne la tine până la npm run gata -- "ce ai făcut"');
    else if (r.scris) {
      const { urcaAcum } = await import("./urca-acum.mjs");
      urcaAcum({
        fisier: r.fisier,
        cu: r.hotarari.map((item) => item.fisier),
        titlu: cerute.titlu,
        cunoscute: stiute,
      });
    }
  }
}
