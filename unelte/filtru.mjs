// Filtrul, pentru agenți: numără tot ce se poate număra dintr-un text și le dă întrebările la care trebuie să răspundă ei.
//   npm run filtru -- clip text.txt --cuvant "impozit PFA"
//   npm run filtru -- film scenariu.txt --titlu "De ce a dispărut lacul"
//   npm run filtru -- reclama-imagine text.txt --vand "rucsac de oraș, 20 de litri" --pret-acum 119 --pret-taiat 149
//       --pret-minim-30 149 --livrare 19 --pana-la "28 decembrie, ora 23" --adevarat pret,termen --imagine citit.json
// Felurile: clip, film, reclama-imagine, reclama-text, reclama-video, postare, poza-produs, pagina-produs, pagina-acasa.
// Textul vine dintr-un fișier sau, cu „-”, de la intrare. --json dă rezultatul pentru calculator.
// Cum se folosește, pas cu pas: reclame/FILTRU.md.
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { fromPage } from "../laborator/construieste.mjs";
import { peScurt } from "./inceput.mjs";
import { citeste, deFolosit } from "./invatat.mjs";

const page = fromPage([
  "checkScript",
  "checkFilm",
  "checkAd",
  "judgeQ",
  "fq",
  "G_META",
  "G_JUDGE",
  "Y_META",
  "F_JUDGE",
  "R_META",
  "R_JUDGE",
  "R_FOR",
  "R_KINDS",
  "R_CONFIRM",
]);
export const FELURI = ["clip", "film", ...page.R_KINDS.map(([name]) => name)];
const SEGMENT = (fel) => (fel === "clip" ? "clipuri" : fel === "film" ? "filme" : "reclame");

const OPTIUNI = {
  cuvant: "cuvântul pe care l-ar căuta cineva",
  titlu: "titlul (al filmului, al reclamei sau al produsului)",
  vand: "ce se vinde și pentru cine",
  "pret-acum": "prețul de acum",
  "pret-taiat": "prețul tăiat",
  "pret-minim-30": "cel mai mic preț din ultimele 30 de zile dinaintea reducerii",
  livrare: "costul livrării",
  "pana-la": "până când ține oferta",
  adevarat: `ce a confirmat omul: ${Object.keys(page.R_CONFIRM).join(", ")}`,
  dovezi: "ce dovezi are omul pentru ce promite",
  imagine: "fișier JSON cu textele citite de pe imagine",
};

export function argumente(args) {
  const optiuni = {};
  const restul = [];
  for (let i = 0; i < args.length; i++) {
    if (args[i] === "--json") optiuni.json = true;
    else if (args[i].startsWith("--")) {
      const nume = args[i].slice(2);
      if (!(nume in OPTIUNI)) throw new Error(`nu cunosc „--${nume}”`);
      if (args[i + 1] === undefined) throw new Error(`după „--${nume}” lipsește valoarea`);
      optiuni[nume] = args[++i];
    } else restul.push(args[i]);
  }
  return { fel: restul[0], fisier: restul[1], ...optiuni };
}

export function filtreaza(fel, text, o = {}, imagine = null) {
  let res;
  let intrebari;
  let afirmatii = [];
  if (fel === "clip") {
    const check = page.checkScript(text, { keyword: o.cuvant });
    res = check.res;
    intrebari = page.G_JUDGE.map((id) => [id, page.G_META[id], page.judgeQ(id, check.n)]);
  } else if (fel === "film") {
    const film = page.checkFilm(text, { title: o.titlu, keyword: o.cuvant });
    res = film.res;
    intrebari = page.F_JUDGE.map((id) => [id, page.Y_META[id], page.fq(id, film)]);
  } else {
    const confirmat = (o.adevarat ?? "")
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);
    const straine = confirmat.filter((item) => !(item in page.R_CONFIRM));
    if (straine.length) throw new Error(`nu cunosc la „--adevarat”: ${straine.join(", ")}`);
    const check = page.checkAd(
      {
        kind: fel,
        what: o.vand,
        head: o.titlu,
        text,
        proof: o.dovezi,
        price: {
          now: o["pret-acum"],
          old: o["pret-taiat"],
          min30: o["pret-minim-30"],
          ship: o.livrare,
          end: o["pana-la"],
        },
        confirm: Object.fromEntries(confirmat.map((item) => [item, true])),
      },
      imagine,
    );
    res = check.res;
    afirmatii = check.claims;
    const care = page.R_FOR(fel).filter((id) => page.R_JUDGE.includes(id));
    intrebari = care.map((id) => [id, page.R_META[id], page.R_META[id].q]);
    // Ce se măsoară pe imagine și nu a fost citit încă.
    if (!imagine)
      for (const id of page
        .R_FOR(fel)
        .filter((name) => page.R_META[name].img && !page.R_JUDGE.includes(name)))
        intrebari.push([
          id,
          page.R_META[id],
          "Citește textele puse pe imagine și dă-le filtrului cu --imagine: o listă JSON de { t: textul, h: înălțimea literei mici în % din lățimea imaginii, fg și bg: culoarea literei și a fundalului, main: true la mesajul principal }.",
        ]);
  }
  // Aceleași explicații ca în pagină, dar aici nu există formular.
  const numarate = res
    .filter((rule) => !rule.na)
    .map((rule) => ({ ...rule, detail: rule.detail.replaceAll(" în formular", "") }));
  // Ce știe doar omul și n-a spus încă sau ce n-a putut fi citit nu e nici trecut, nici picat.
  const deIntrebat = numarate.filter((rule) => rule.asks && !rule.ok);
  const necitite = numarate.filter((rule) => rule.un && !rule.ok);
  const conteaza = numarate.filter(
    (rule) => !deIntrebat.includes(rule) && !necitite.includes(rule),
  );
  return {
    fel,
    trec: conteaza.filter((rule) => rule.ok).length,
    din: conteaza.length,
    opresc: conteaza.filter((rule) => !rule.ok && rule.stop),
    pica: conteaza.filter((rule) => !rule.ok && !rule.stop),
    trecute: conteaza.filter((rule) => rule.ok),
    deIntrebat: deIntrebat.map((rule) => ({
      ...rule,
      detail: page.R_CONFIRM[rule.asks]
        ? `întreabă omul dacă e adevărat: „${page.R_CONFIRM[rule.asks]}”. Dacă da, adaugă --adevarat ${rule.asks}`
        : rule.detail,
    })),
    necitite,
    afirmatii,
    intrebari: intrebari.map(([id, meta, q]) => ({
      id,
      nume: meta.name,
      dovada: meta.ev,
      intrebare: q,
    })),
    invatat: deFolosit(citeste(), SEGMENT(fel)).map((nota) => ({
      stare: nota.stare,
      text: peScurt(nota),
    })),
  };
}

export function arata(r, log = console.log) {
  const rand = (rule) =>
    `  ${rule.id}. ${rule.name}: ${rule.detail}\n      cum repari: ${rule.fix ?? "—"}\n      de ce: ${rule.why}\n      dovada: ${rule.ev}. ${rule.src}${rule.link ? `\n      citit la ${rule.citit}: ${rule.link}` : ""}`;
  log(`NUMĂRAT DIN TEXT: ${r.trec} din ${r.din} reguli trec`);
  if (r.opresc.length) {
    log("\nNU PUBLICA AȘA. Legea sau platforma nu lasă:");
    r.opresc.forEach((rule) => log(rand(rule)));
  }
  if (r.pica.length) {
    log("\nPICĂ:");
    r.pica.forEach((rule) => log(rand(rule)));
  }
  if (r.deIntrebat.length) {
    log("\nDE ÎNTREBAT OMUL:");
    r.deIntrebat.forEach((rule) => log(rand(rule)));
  }
  if (r.necitite.length) {
    log("\nNU S-A PUTUT VERIFICA:");
    r.necitite.forEach((rule) => log(`  ${rule.id}. ${rule.name}: ${rule.detail}`));
  }
  if (r.afirmatii.length)
    log(`\nVORBE CARE CER DOVADĂ: ${r.afirmatii.map((item) => `„${item}”`).join(", ")}`);
  log(
    "\nDE JUDECAT DE TINE, AGENTULE. Răspunde la fiecare cu DA, NU sau NU SE APLICĂ și cu un citat:",
  );
  for (const item of r.intrebari)
    log(`  ${item.id}. ${item.nume} [${item.dovada}]\n      ${item.intrebare}`);
  log("\nCE AM ÎNVĂȚAT PÂNĂ ACUM:");
  if (!r.invatat.length) log("  nimic încă la segmentul ăsta");
  for (const item of r.invatat)
    log(`  [${item.stare === "regula" ? "regulă" : "semn"}] ${item.text}`);
  log(
    "\nApoi: treci materialul prin toate legile (npm run legi le arată pe scurt, npm run legi -- nume nume, întregi) și spune-i omului întâi ce oprește publicarea, apoi trei lucruri de reparat, apoi textul rescris. Pașii: reclame/FILTRU.md.",
  );
}

// npm pornește uneltele din dosarul repo-ului, dar omul scrie numele fișierului față de dosarul în care se află.
function deschide(name) {
  if (name === "-") return fs.readFileSync(0, "utf8");
  const file = path.resolve(process.env.INIT_CWD ?? ".", name);
  if (!fs.existsSync(file)) throw new Error(`Nu găsesc fișierul ${name} (l-am căutat la ${file}).`);
  return fs.readFileSync(file, "utf8");
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    const { fel, fisier, json, imagine, ...o } = argumente(process.argv.slice(2));
    // O poză poate să nu aibă niciun text: ajunge ce s-a citit de pe ea.
    if (!FELURI.includes(fel) || !(fisier || imagine)) {
      console.log(
        `Folosire: npm run filtru -- FEL FIȘIER [opțiuni]\nFeluri: ${FELURI.join(", ")}\n${Object.entries(
          OPTIUNI,
        )
          .map(([name, ce]) => `  --${name}: ${ce}`)
          .join("\n")}`,
      );
      process.exit(1);
    }
    const text = fisier ? deschide(fisier) : "";
    const r = filtreaza(fel, text, o, imagine ? JSON.parse(deschide(imagine)) : null);
    if (json) console.log(JSON.stringify(r, null, 1));
    else arata(r);
  } catch (error) {
    console.log(error.message);
    process.exitCode = 1;
  }
}
