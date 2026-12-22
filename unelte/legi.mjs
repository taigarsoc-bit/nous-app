// Verifică legile din src/lib/nous: să fie întregi, să nu se dubleze, să nu dea statute diferite aceluiași studiu fără
// explicație și să nu dispară ori să-și schimbe statutul pe tăcute.
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { atlasFromApp } from "../laborator/construieste.mjs";
import { lista, root, slug } from "./invatat.mjs";
import { simplu } from "./simplu.mjs";

const OBLIGATORII = [
  "title",
  "kicker",
  "summary",
  "mechanism",
  "evidence",
  "recognize",
  "design",
  "refuse",
  "limits",
];

export const legileDeAcum = () => atlasFromApp();

// Legile de la un alt moment din istoria repo-ului (de exemplu main de pe GitHub).
export async function legileDin(ref) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "nous-legi-"));
  try {
    const tar = execFileSync("git", ["archive", ref, "src/lib/nous"], {
      cwd: root,
      maxBuffer: 1 << 28,
    });
    execFileSync("tar", ["-x", "-C", dir], { input: tar });
    return await atlasFromApp(dir);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
}

export const temaStudiului = (cite) => `studiu:${slug(cite)}`;

export function verificaLegile(legi, decizii, inainte = null) {
  const greseli = [];
  const ids = new Map();
  const titluri = new Map();
  for (const lege of legi) {
    if (ids.has(lege.id)) greseli.push(`legea ${lege.id} apare de două ori`);
    ids.set(lege.id, lege);
    const titlu = simplu(lege.title);
    if (titluri.has(titlu))
      greseli.push(`legile ${titluri.get(titlu)} și ${lege.id} au același titlu`);
    titluri.set(titlu, lege.id);
    const lipsa = OBLIGATORII.filter((camp) => !String(lege[camp] ?? "").trim());
    if (lipsa.length) greseli.push(`legii ${lege.id} îi lipsește: ${lipsa.join(", ")}`);
    if (!lege.protocols?.length) greseli.push(`legea ${lege.id} nu are niciun studiu`);
  }
  for (const lege of legi)
    for (const alta of lege.related ?? [])
      if (!ids.has(alta)) greseli.push(`legea ${lege.id} trimite la „${alta}”, care nu există`);

  const hotarate = (tema, ...intre) =>
    decizii.some(
      (item) =>
        !item.gresit &&
        item.tema === tema &&
        intre.every((id) => lista(item.intre).includes(`lege:${id}`)),
    );
  const studii = new Map();
  for (const lege of legi)
    for (const studiu of lege.protocols ?? []) {
      const cheie = temaStudiului(studiu.cite);
      studii.set(cheie, [...(studii.get(cheie) ?? []), { lege: lege.id, ...studiu }]);
    }
  for (const [tema, unde] of studii) {
    if (new Set(unde.map((item) => item.status)).size < 2) continue;
    if (hotarate(tema, ...new Set(unde.map((item) => item.lege)))) continue;
    greseli.push(
      `SE BAT CAP ÎN CAP: „${unde[0].cite}” are statute diferite: ${unde.map((item) => `${item.lege} spune „${item.status}”`).join(", ")}. Potrivește-le sau explică într-o decizie cu tema ${tema}.`,
    );
  }

  for (const veche of inainte ?? []) {
    const noua = ids.get(veche.id);
    const tema = `lege:${veche.id}`;
    const explicata = decizii.some((item) => !item.gresit && item.tema === tema);
    if (!noua) {
      if (!explicata)
        greseli.push(
          `legea ${veche.id} a dispărut; dacă nu mai e bună, spune de ce într-o decizie`,
        );
    } else if (noua.st !== veche.st && !explicata)
      greseli.push(
        `legea ${veche.id} a trecut de la „${veche.st ?? "fără N"}” la „${noua.st ?? "fără N"}”; spune de ce într-o decizie cu tema ${tema}`,
      );
  }
  return greseli;
}
