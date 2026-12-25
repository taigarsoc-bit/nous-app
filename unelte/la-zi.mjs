// Ce e „la zi” în Nous se învechește: rețelele își schimbă regulile, legile intră în vigoare, uneltele dispar. Unealta spune ce
// merită recitit acum și ține minte ziua în care a fost recitit. Nu deschide ea paginile și nu schimbă ce scrie în ele.
//   npm run la-zi                    ce e de recitit, cele mai grabnice întâi (cel mult 12)
//   npm run la-zi -- 40              cel mult 40
//   npm run la-zi -- ID citit        ai deschis pagina și spune la fel: ziua citirii devine azi
// Dacă pagina spune altceva, schimbi rândul în src/lib/nous/data/lazi.json (titlu, ce, fa, din, citit), apoi `npm run verifica`.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { root } from "./invatat.mjs";

const FISIER = "src/lib/nous/data/lazi.json";
// Câte zile ține o citire, după felul lucrului: regulile rețelelor se schimbă des, o măsurătoare rămâne aceeași.
const TINE = { regula: 60, lege: 90, masurat: 240, semn: 240, cazut: 365 };
const zile = (de, la) => Math.round((Date.parse(la) - Date.parse(de)) / 864e5);
export const azi = () => new Date().toLocaleDateString("sv-SE", { timeZone: "Europe/Bucharest" });

// Cele de recitit, cu motivul. Întâi cele care urmau să se schimbe și le-a venit ziua: acolo, ce scrie s-a împlinit sau s-a
// amânat.
export function deRecitit(lista, ziua = azi()) {
  return lista
    .map((x) => {
      const vechi = zile(x.citit, ziua),
        venit = x.din && x.din > x.citit && x.din <= ziua,
        tine = TINE[x.sigur] ?? 90;
      return {
        id: x.id,
        titlu: x.titlu,
        url: x.url ?? "",
        citit: x.citit,
        grad: (venit ? 10 : 0) + vechi / tine,
        de_ce: venit
          ? `era anunțat pentru ${x.din}: s-a întâmplat?`
          : `citit acum ${vechi} de zile; lucrurile de felul ăsta țin vreo ${tine}`,
      };
    })
    .filter((x) => x.grad >= 1)
    .sort((a, b) => b.grad - a.grad);
}
// Schimbă doar ziua citirii, în text, ca restul fișierului să rămână literă cu literă.
export function scrieCitit(text, id, ziua = azi()) {
  const at = text.indexOf(`"id": ${JSON.stringify(id)}`);
  if (at < 0) throw new Error(`Nu există niciun lucru la zi cu numele „${id}”.`);
  const urm = text.indexOf('"id": ', at + 6),
    bucata = text.slice(at, urm < 0 ? undefined : urm),
    nou = bucata.replace(/"citit": "\d{4}-\d{2}-\d{2}"/, `"citit": "${ziua}"`);
  if (nou === bucata && !bucata.includes(`"citit": "${ziua}"`))
    throw new Error(`Rândul „${id}” nu are ziua citirii.`);
  return text.slice(0, at) + nou + (urm < 0 ? "" : text.slice(urm));
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const [cine, ce] = process.argv.slice(2),
    fisier = path.join(root, FISIER),
    text = fs.readFileSync(fisier, "utf8");
  if (ce === "citit") {
    fs.writeFileSync(fisier, scrieCitit(text, cine));
    console.log(`„${cine}” e citit azi, ${azi()}.`);
  } else {
    const L = deRecitit(JSON.parse(text)),
      cate = Number(cine) || 12;
    console.log(
      L.length
        ? `${L.length} de recitit${L.length > cate ? `, primele ${cate}` : ""}:\n${L.slice(0, cate)
            .map((x) => `- ${x.id}: ${x.titlu}\n    ${x.de_ce}\n    ${x.url || "fără pagină"}`)
            .join("\n")}`
        : "Tot ce e la zi a fost citit de curând.",
    );
  }
}
