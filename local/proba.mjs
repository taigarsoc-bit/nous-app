// Cât de bun e modelul de pe calculatorul tău pentru Nous: câteva întrebări puse exact ca în pagină, la care se știe dinainte ce
// lege răspunde. Primește cinci legi găsite de Nous și trebuie să se sprijine pe cea bună. Spune câte a nimerit, dacă a inventat
// vreo lege și cât a durat.
//   node proba.mjs        6 întrebări
//   node proba.mjs 12     toate
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { citesteSetari, gaseste, intreaba } from "./model.mjs";
import { cuModel } from "./trece.mjs";

const AICI = import.meta.dirname;
// Întrebări de oameni, fiecare cu legile care îi răspund; oricare dintre ele e bună. Niciuna nu are în ea vorbele din titlul legii.
export const INTREBARI = [
  [
    "Reducerea îmi face produsul să pară mai slab?",
    ["scump-si-bun", "reducere-in-lei", "pret-taiat", "cel-mult-cateva-reduceri"],
  ],
  [
    "Magazinul meu e nou și nu mă știe nimeni. Ce pun ca să aibă oamenii încredere?",
    ["insigne-sigilii", "primele-recenzii", "nota-si-numarul", "mai-multe-dovezi"],
  ],
  [
    "plătesc puțin pe un clic și totuși nu vând, unde greșesc?",
    ["clicuri-amagitoare", "vizualizari-nu-vanzari"],
  ],
  [
    "Cineva a lăsat o rochie în coș acum o oră. Îi scriu deja?",
    ["reamintire-grabita", "cod-pentru-cos", "reamintirile"],
  ],
  ["Câte pachete să fac și pe care să-l pun la mijloc?", ["pachetul-mediu", "momeala-pe-raft"]],
  ["e o problemă că verific cifrele testului de zece ori pe zi?", ["pandirea-cifrei"]],
  ["Trec transportul separat pe ofertă sau îl includ?", ["taxe-desprinse", "cost-ascuns"]],
  ["Ce preț să cer când știu că omul o să negocieze?", ["suta-rotunda", "cifra-indrazneata"]],
  ["De ce la al doilea test câștigul a ieșit mai mic?", ["blestemul-castigatorului"]],
  ["Merită să-mi iau aparat de card?", ["fara-bancnote"]],
  [
    "Vizualizările se văd bine, dar comenzi nu vin. De ce?",
    ["vizualizari-nu-vanzari", "clicuri-amagitoare"],
  ],
  ["Oamenii chiar sunt atenți doar 8 secunde?", ["pestisorul-auriu"]],
];
const COD = /\[\s*(?:lege|regula|zi)\s*:\s*([a-z0-9-]+)/gi;
const acum = () => performance.now() / 1000;

// `sample` = modelul, ca în trece.mjs (cuModel); `spune` primește fiecare rezultat pe măsură ce vine.
export async function probeaza({ motor, atlas, lectii = [], lazi = [], sample, cate = 6, spune }) {
  const P = motor.incarca(atlas, lectii, lazi);
  const legea = new Map(atlas.map((e) => [e.id, e]));
  const out = [];
  for (const [om, bune] of INTREBARI.slice(0, cate)) {
    const x = { om, nimerit: false, inventate: [], spus: "", secunde: 0, gresit: "" };
    const t0 = acum();
    try {
      // Ca în pagină: la o întrebare limpede, legile le găsește Nous, iar modelul doar răspunde.
      const ales = P.hPicked(P.hAlesDeAici(om), atlas, om);
      const laZi = P.hLaZi(om, 3);
      const intrebare = P.hAnswerPrompt({
        laws: ales.legi.map((id) => legea.get(id)).filter(Boolean),
        total: atlas.length,
        rules: ales.reguli,
        lazi: laZi,
        scurt: true,
      });
      const { text } = await sample([
        { role: "user", content: intrebare },
        { role: "user", content: om },
      ]);
      x.spus = text.trim();
      const date = new Set([...ales.legi, ...ales.reguli, ...laZi.map((z) => z.id)]);
      const folosite = [...new Set([...x.spus.matchAll(COD)].map((m) => m[1]))];
      x.nimerit = folosite.some((id) => bune.includes(id));
      x.inventate = folosite.filter((id) => !date.has(id));
      // Un model prea mic trece pe engleză sau scrie fără diacritice.
      if ((x.spus.match(/[ăâîșț]/gi) ?? []).length < 5) x.gresit = "nu scrie bine în română";
    } catch (e) {
      x.gresit = e.message;
    }
    x.secunde = acum() - t0;
    out.push(x);
    spune?.(x, out.length);
  }
  return out;
}

export function verdict(L) {
  const bune = L.filter((x) => x.nimerit && !x.gresit && !x.inventate.length).length;
  const secunde = Math.round(L.reduce((s, x) => s + x.secunde, 0) / Math.max(1, L.length));
  const parte = bune / Math.max(1, L.length);
  return {
    bune,
    secunde,
    text: [
      parte >= 0.8
        ? "E bun pentru Nous."
        : parte >= 0.5
          ? "Merge la întrebări simple, dar mai greșește legea. Pentru lucruri importante, întreabă Nous-ul din claude.ai."
          : "E prea slab: alege din tabel un model mai mare.",
      secunde > 180
        ? "E foarte încet: modelul nu încape pe placa video. Alege unul mai mic sau lasă-l să lucreze și întoarce-te."
        : "",
    ]
      .filter(Boolean)
      .join(" "),
  };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const citeste = (nume) => JSON.parse(fs.readFileSync(path.join(AICI, nume), "utf8"));
  const setari = {
    ...(await import("./modele.mjs")).default,
    ...citesteSetari(AICI),
  };
  const m = await gaseste(setari);
  if (!m?.model) {
    console.log(
      "Nu găsesc niciun AI pornit pe calculator. Pornește Ollama, apoi încearcă din nou.",
    );
    process.exit(1);
  }
  const cate = Math.min(INTREBARI.length, Math.max(1, Number(process.argv[2]) || 6));
  console.log(
    `\nÎi pun lui ${m.model} ${cate} întrebări, ca în pagină. Lasă fereastra deschisă.\n`,
  );
  const motor = await import("./motor.mjs");
  const sample = cuModel(async (q, { signal } = {}) => {
    let text = "";
    let taiat = false;
    const messages = [{ role: "system", content: motor.SISTEM }, ...q.messages];
    for await (const b of intreaba({ ...q, messages }, m, { signal, setari })) {
      if (b.d) text += b.d;
      if (b.gata) taiat = b.taiat;
    }
    return { text, taiat };
  });
  const L = await probeaza({
    motor,
    atlas: citeste("pagina/nous_atlas.json"),
    lectii: citeste("pagina/invatat.json"),
    lazi: citeste("pagina/lazi.json"),
    sample,
    cate,
    spune: (x, i) =>
      console.log(
        `${i}. ${x.om}\n   ${x.gresit ? `n-a mers: ${x.gresit}` : x.nimerit ? "s-a sprijinit pe legea bună" : "a răspuns fără legea bună"}${x.inventate.length ? `; a inventat: ${x.inventate.join(", ")}` : ""}; ${Math.round(x.secunde)} secunde`,
      ),
  });
  const v = verdict(L);
  console.log(
    `\n${v.bune} din ${L.length} bune, cam ${v.secunde} secunde la un răspuns. ${v.text}\n`,
  );
}
