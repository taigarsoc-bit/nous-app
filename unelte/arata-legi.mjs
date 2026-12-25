// Toate legile din Nous, pe scurt, ca un material să treacă prin fiecare; sau câteva, întregi.
//   npm run legi                         lista: numele, cât de sigură e, ce spune, după ce o recunoști
//   npm run legi -- ancorare text-mediu  legile astea, cu tot ce trebuie ca să le aplici
import { pathToFileURL } from "node:url";
import { legileDeAcum } from "./legi.mjs";
import { comanda } from "./comanda.mjs";
import { cate } from "./simplu.mjs";

const SIGUR = {
  ține: "ține",
  mic: "efect mic sau nerepetat",
  contestat: "contestată",
  mort: "a căzut la repetare",
};
// La legile „mici” se spune și de ce (cum, din laborator/construieste.mjs).
const CUM = {
  efect: "efect mic",
  "o-data": "am găsit o singură cercetare",
  putine: "am găsit doar câteva cercetări",
  asemanator: "s-a măsurat doar pe ceva asemănător",
};
export const statut = (lege) => CUM[lege?.cum] ?? SIGUR[lege?.st] ?? "fără număr de oameni";
const prima = (text, max) => {
  const fraza = /^[\s\S]*?[.!?](?=\s|$)/.exec(text)?.[0] ?? text;
  return fraza.length > max ? `${fraza.slice(0, max - 1).trimEnd()}…` : fraza;
};

export const peScurt = (lege) =>
  `${lege.id} [${statut(lege)}] ${lege.title}. Semn: ${prima(lege.recognize, 110)}`;

export function intreaga(lege) {
  const studii = (lege.protocols ?? [])
    .map((s) => `  - ${s.cite}; ${s.n}; ${SIGUR[s.status]}: ${s.result}`)
    .join("\n");
  return [
    `# ${lege.title}  (lege:${lege.id}, ${statut(lege)})`,
    lege.summary,
    `De ce se întâmplă, probabil: ${lege.mechanism}`,
    `Cum o recunoști: ${lege.recognize}`,
    `Cum o folosești: ${lege.design}`,
    `Nu face: ${lege.refuse}`,
    `Cât de sigur: ${lege.limits}`,
    `Studii:\n${studii}`,
    lege.related?.length ? `Legate: ${lege.related.join(", ")}` : "",
  ]
    .filter(Boolean)
    .join("\n");
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const cerute = process.argv.slice(2).map((id) => id.replace(/^lege:/, ""));
  const legi = await legileDeAcum();
  if (!cerute.length) {
    console.log(
      `${cate(legi.length, "lege", "legi")}. Treci materialul prin fiecare: lucrează, lipsește, e folosită greșit sau nu se aplică. Apoi citește-le întregi pe cele alese: ${comanda("legi")} nume nume\n`,
    );
    for (const lege of legi) console.log(peScurt(lege));
  } else {
    const gasite = cerute.map((id) => [id, legi.find((lege) => lege.id === id)]);
    console.log(
      gasite
        .map(([id, lege]) =>
          lege ? intreaga(lege) : `Nu există legea „${id}”. Caută: ${comanda("cauta")} ${id}`,
        )
        .join("\n\n"),
    );
    if (gasite.some(([, lege]) => !lege)) process.exitCode = 1;
  }
}
