// O vorbă lăsată de unul dintre noi celuilalt, pentru prima dată când pornește Nous. Repo-ul e public, iar vorba e doar a lor
// doi, deci stă încuiată în unelte/salut.txt: o deschide numai numele contului de GitHub al celui căruia îi e scrisă.
//   node unelte/salut.mjs CONT 2026-12-31 "textul"     scrie rândul încuiat; după ziua aceea nu se mai arată
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { contul } from "./acces.mjs";
import { setare } from "./git.mjs";

const cheia = (cont) => crypto.scryptSync(cont.toLowerCase(), "nous", 32);

export function incuie(cont, vorba) {
  const iv = crypto.randomBytes(12);
  const lacat = crypto.createCipheriv("aes-256-gcm", cheia(cont), iv);
  const text = Buffer.concat([lacat.update(JSON.stringify(vorba), "utf8"), lacat.final()]);
  return Buffer.concat([iv, lacat.getAuthTag(), text]).toString("base64");
}
// Cu alt cont nu se deschide: întoarce null.
export function descuie(cont, rand) {
  try {
    const tot = Buffer.from(rand, "base64");
    const lacat = crypto.createDecipheriv("aes-256-gcm", cheia(cont), tot.subarray(0, 12));
    lacat.setAuthTag(tot.subarray(12, 28));
    return JSON.parse(Buffer.concat([lacat.update(tot.subarray(28)), lacat.final()]).toString());
  } catch {
    return null;
  }
}

// Vorba lăsată pentru omul de aici sau null. Se spune o singură dată. Într-o sesiune din cloud fiecare copie e nouă; de aceea,
// după ce omul a învățat ceva pe Nous (`aLucrat`), nu mai e prima dată nici acolo.
export function vorbaLasata(dir, aLucrat, azi = new Date().toISOString().slice(0, 10)) {
  const file = path.join(dir, "unelte/salut.txt");
  if (aLucrat || setare(dir, "nous.salut") || !fs.existsSync(file)) return null;
  // Fără cont nu se știe cui îi e: se încearcă din nou data viitoare.
  const cont = contul(dir);
  if (!cont) return null;
  const vorba = fs
    .readFileSync(file, "utf8")
    .split("\n")
    .filter(Boolean)
    .map((rand) => descuie(cont, rand))
    .find((item) => item?.text && azi <= item.pana);
  if (!vorba) return null;
  setare(dir, "nous.salut", "da");
  return vorba.text;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const [cont, pana, text] = process.argv.slice(2);
  console.log(incuie(cont, { pana, text }));
}
