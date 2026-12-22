// Ce știm despre ceva? Caută în legi, în regulile filtrului, în ce s-a învățat și în cercetare. Înțelege cuvintele după
// rădăcină și după sens: „discount” găsește și „reducere” (lista e în cuvinte.mjs).
//   npm run cauta -- pret livrare          cele mai potrivite răspunsuri, cu statutul lor
//   npm run cauta -- cum raspund unui client suparat          la fel, cu o întrebare întreagă
//   npm run cauta -- lege:ancorare         o lege întreagă; la fel clip:g3, film:y15, reclama:r20
// De rulat înainte să scrii ceva nou: poate există deja sau spune pe dos.
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { fromPage } from "../laborator/construieste.mjs";
import { potrivesc, radacini } from "./cuvinte.mjs";
import { citeste, root } from "./invatat.mjs";
import { legileDeAcum } from "./legi.mjs";

// Aceleași întrebări-model ca în aplicație și în pagină, ca o întrebare să ducă peste tot la aceleași legi.
const { lawsFor } = fromPage(
  ["lawsFor"],
  ["@src/lib/nous/data/intrebari.ts", "@src/lib/nous/intrebari.ts"],
);

const REGULI = { clip: "G_META", film: "Y_META", reclama: "R_META" };
const CERCETARE = "reclame/cercetare";
const FELURI = [
  ["CE AM ÎNVĂȚAT NOI", (id) => id.startsWith("invatat/")],
  ["REGULI DIN FILTRU", (id) => /^(clip|film|reclama):/.test(id)],
  ["LEGI", (id) => id.startsWith("lege:")],
  ["CERCETARE", (id) => id.startsWith(CERCETARE)],
];

// Fiecare lucru știut: { id, titlu, cat (cât de sigur e), scurt (ce se arată), greu (cuvinte care cântăresc mult), tot }.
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
            text: bloc,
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

const tot = (value) =>
  value && typeof value === "object"
    ? Object.values(value).map(tot).join(" ")
    : String(value ?? "");
// Unde se caută și cât cântărește: titlul mult, textul lung puțin.
const GREUTATI = { titlu: 5, greu: 4, scurt: 2, lung: 1 };
const cuRadacini = new WeakMap();
function radacinile(item) {
  if (!cuRadacini.has(item))
    cuRadacini.set(item, {
      titlu: radacini(item.titlu),
      greu: radacini(item.greu),
      scurt: radacini(item.scurt),
      lung: radacini(tot(item.tot)),
    });
  return cuRadacini.get(item);
}

export function potrivite(intrebare, lucruri, cate = 12) {
  const cerute = radacini(intrebare);
  if (!cerute.length) return [];
  const gasit = lucruri.map((item) => {
    const texte = radacinile(item);
    return cerute.map((cuvant) =>
      Object.entries(GREUTATI).reduce(
        (sum, [camp, greutate]) =>
          sum + (texte[camp].some((other) => potrivesc(cuvant, other)) ? greutate : 0),
        0,
      ),
    );
  });
  // Un cuvânt care apare peste tot („reclamă”) spune puțin; unul rar („livrare”) spune mult.
  const rar = cerute.map((_, i) =>
    Math.log((1 + lucruri.length) / (1 + gasit.filter((puncte) => puncte[i]).length)),
  );
  const destule = Math.min(2, Math.ceil(cerute.length / 2));
  return lucruri
    .map((item, k) => ({
      ...item,
      gasite: gasit[k].filter(Boolean).length,
      puncte: gasit[k].reduce((sum, value, i) => sum + value * rar[i], 0),
    }))
    .filter((item) => item.gasite >= destule && item.puncte > 0)
    .sort((a, b) => b.puncte - a.puncte)
    .slice(0, cate);
}

// Legile, întâi după cum e pusă întrebarea, apoi după cuvintele ei: „cine spune primul prețul” nu are niciun cuvânt din
// titlul legii care îi răspunde.
function legile(intrebare, dupaCuvinte, lucruri) {
  const nume = (item) => item.id.replace("lege:", "");
  return lawsFor(intrebare, dupaCuvinte.map(nume))
    .map((id) => lucruri.find((item) => item.id === `lege:${id}`))
    .filter(Boolean);
}

// Răspunsurile, pe feluri: din fiecare, doar ce se potrivește aproape la fel de bine ca primul.
export function raspunsuri(intrebare, lucruri) {
  const gasite = potrivite(intrebare, lucruri, 60);
  return FELURI.map(([nume, potrivit]) => {
    const parte = gasite.filter((item) => potrivit(item.id) && item.puncte >= gasite[0].puncte / 3);
    return { nume, parte: nume === "LEGI" ? legile(intrebare, parte, lucruri) : parte.slice(0, 5) };
  }).filter(({ parte }) => parte.length);
}

// Un câmp, scris ca să se poată citi: listele pe rânduri, golurile spuse pe nume.
function frumos(valoare) {
  if (valoare === null || valoare === undefined || valoare === "") return "—";
  if (!Array.isArray(valoare)) return tot(valoare);
  if (valoare.every((item) => typeof item !== "object")) return valoare.join(", ");
  return valoare
    .map(
      (item) =>
        `\n  - ${Object.entries(item)
          .map(([camp, text]) => `${camp}: ${frumos(text)}`)
          .join("; ")}`,
    )
    .join("");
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
    console.log(`cât de sigur: ${exact.cat}`);
    for (const [camp, valoare] of Object.entries(exact.tot))
      if (camp !== "st") console.log(`${camp}: ${frumos(valoare)}`);
  } else {
    const gasite = raspunsuri(intrebare, lucruri);
    for (const { nume, parte } of gasite) {
      console.log(`${nume}\n`);
      for (const item of parte)
        console.log(`[${item.cat}] ${item.titlu}  (${item.id})\n      ${item.scurt}\n`);
    }
    console.log(
      gasite.length
        ? "Întreg: npm run cauta -- lege:NUME. O lege „contestată” sau „moartă” nu e un motiv; un semn se încearcă, nu se crede."
        : "N-am găsit nimic cu cuvintele astea. Încearcă unul mai obișnuit (preț, poză, titlu, recenzii, grabă, emoție) sau spune altfel. Dacă tot nu iese nimic, nu știm încă: spune-i omului asta, nu ghici. Ce afli cu dovadă scrii cu npm run invata.",
    );
  }
}
