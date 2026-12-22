// Ce știm despre ceva? Caută în legi, în regulile filtrului, în ce s-a învățat și în cercetare.
//   npm run cauta -- pret livrare          cele mai potrivite răspunsuri, cu statutul lor
//   npm run cauta -- lege:ancorare         o lege întreagă; la fel clip:g3, film:y15, reclama:r20
// De rulat înainte să scrii ceva nou: poate există deja sau spune pe dos.
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { fromPage } from "../laborator/construieste.mjs";
import { citeste, root, simplu } from "./invatat.mjs";
import { legileDeAcum } from "./legi.mjs";

const REGULI = { clip: "G_META", film: "Y_META", reclama: "R_META" };
const CERCETARE = "reclame/cercetare";

// Fiecare lucru știut: { id, fel, titlu, cat (cât de sigur e), scurt, tot, greu (cuvintele care cântăresc mai mult) }.
export async function toate(base = root) {
  const legi = (await legileDeAcum()).map((lege) => ({
    id: `lege:${lege.id}`,
    titlu: lege.title,
    cat: lege.st ?? "fără N",
    scurt: `${lege.summary}\n      Cinstit: ${lege.design}\n      Nu așa: ${lege.refuse}`,
    greu: lege.tags.join(" "),
    tot: lege,
  }));
  const metas = fromPage(Object.values(REGULI));
  const reguli = Object.entries(REGULI).flatMap(([fel, name]) =>
    Object.entries(metas[name]).map(([id, rule]) => ({
      id: `${fel}:${id}`,
      titlu: rule.name,
      cat: rule.ev,
      scurt: `${rule.why}\n      De unde: ${rule.src}`,
      greu: "",
      tot: rule,
    })),
  );
  const invatat = citeste(base)
    .invataturi.filter((nota) => !nota.gresit)
    .map((nota) => ({
      id: nota.fisier,
      titlu: nota.titlu,
      cat: `${nota.stare}, ${nota.dovada}`,
      scurt: nota.text,
      greu: nota.tema,
      tot: nota,
    }));
  return [...invatat, ...reguli, ...legi, ...dinCercetare(base)];
}

function dinCercetare(base) {
  const dir = path.join(base, CERCETARE);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((name) => name.endsWith(".md") && name !== "README.md")
    .flatMap((name) => {
      const text = fs.readFileSync(path.join(dir, name), "utf8");
      const reguli = text
        .split(/^### /m)
        .slice(1)
        .map((bloc) => {
          const [titlu, , cat, , dece] = bloc.split("\n");
          return {
            titlu,
            cat: cat?.match(/\*\*Cât de sigur:\*\* ([^.]+)/)?.[1] ?? "",
            scurt: dece ?? "",
          };
        });
      const mituri = [...text.matchAll(/\*\*Se spune:\*\* (.+)\n\n\*\*De fapt:\*\* (.+)/g)].map(
        ([, titlu, scurt]) => ({
          titlu: `Se spune: ${titlu}`,
          cat: "mit",
          scurt: `De fapt: ${scurt}`,
        }),
      );
      return [...reguli, ...mituri].map((item) => ({
        ...item,
        id: `${CERCETARE}/${name}`,
        greu: "",
        tot: item,
      }));
    });
}

const FARA_ROST = new Set(
  "care pentru este sunt cum cand unde din sau mai pot trebuie vreau despre daca asta ce de la in pe cu si".split(
    " ",
  ),
);
// Un cuvânt se potrivește după începutul lui: „prețuri” găsește „preț”.
const radacini = (text) =>
  simplu(text)
    .split(" ")
    .filter((word) => word.length > 2 && !FARA_ROST.has(word))
    .map((word) => (word.length > 5 ? word.slice(0, 5) : word.slice(0, 4)));

export function potrivite(intrebare, lucruri, cate = 12) {
  const cerute = [...new Set(radacini(intrebare))];
  const are = (text, radacina) => ` ${simplu(text)}`.includes(` ${radacina}`);
  return lucruri
    .map((item) => {
      const puncte = cerute.map(
        (radacina) =>
          (are(item.titlu, radacina) ? 5 : 0) +
          (are(item.greu, radacina) ? 4 : 0) +
          (are(item.scurt, radacina) ? 2 : 0),
      );
      return {
        ...item,
        gasite: puncte.filter(Boolean).length,
        puncte: puncte.reduce((sum, value) => sum + value, 0),
      };
    })
    .filter((item) => cerute.length && item.gasite >= Math.ceil(cerute.length / 2))
    .sort((a, b) => b.gasite - a.gasite || b.puncte - a.puncte)
    .slice(0, cate);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const intrebare = process.argv.slice(2).join(" ").trim();
  if (!intrebare) {
    console.log("Folosire: npm run cauta -- cuvinte   sau   npm run cauta -- lege:ancorare");
    process.exit(1);
  }
  const lucruri = await toate();
  const exact = lucruri.find((item) => item.id === intrebare);
  if (exact) {
    for (const [camp, valoare] of Object.entries(exact.tot))
      console.log(`${camp}: ${typeof valoare === "string" ? valoare : JSON.stringify(valoare)}`);
  } else {
    const gasite = potrivite(intrebare, lucruri);
    for (const item of gasite)
      console.log(`[${item.cat}] ${item.titlu}  (${item.id})\n      ${item.scurt}\n`);
    console.log(
      gasite.length
        ? "Întreg: npm run cauta -- lege:NUME. O lege „contestată” sau „moartă” nu e un motiv; un semn se încearcă, nu se crede."
        : "Nu știm nimic despre asta. Dacă afli ceva cu dovadă, scrie-l: npm run invata.",
    );
  }
}
