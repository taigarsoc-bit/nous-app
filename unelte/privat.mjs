// Repo-ul poate fi văzut de oricine. Aici se caută ce nu are voie să ajungă în el: date de contact, chei, linkuri
// private, căi de pe calculatorul cuiva și cuvintele scrise în invatat/.privat (nume, firmă, clienți), un fișier care
// rămâne doar pe calculatorul tău.
import fs from "node:fs";
import path from "node:path";
import { root } from "./invatat.mjs";
import { simplu } from "./simplu.mjs";

export const INTERZISE = [
  // example.com e adresa rezervată pentru exemple, iar noreply nu duce la nimeni; restul pot fi ale cuiva.
  [
    /(?<![\w.+-])(?!(?:noreply|no-reply)@)[\w.+-]+@(?!example\.(?:com|org|net)\b|users\.noreply\.github\.com\b)[\w-]+(?:\.[\w-]+)*\.[a-z]{2,}/i,
    "o adresă de email",
  ],
  [/claude\.ai\/(?!code\b)[a-z]+\/[\w-]{8,}/i, "un link privat din claude.ai"],
  // În adresa unui document public un id lung e normal; în rest duce la contul sau la sesiunea cuiva.
  [
    /(?<!https?:\/\/[^\s)"'<>]*)\b[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\b/i,
    "un id lung",
  ],
  [
    /\bsk-[\w-]{16,}|\bgh[pousr]_\w{20,}|\bgithub_pat_\w{20,}|\bxai-\w{20,}|\bAKIA[A-Z0-9]{12,}|\bAIza[\w-]{30,}|\bxox[abps]-[\w-]{10,}|-----BEGIN [A-Z ]*PRIVATE KEY/,
    "o cheie",
  ],
  [/(^|[\s"'`(])\/(home|Users|root)\/[\w.-]+/m, "o cale de pe calculatorul cuiva"],
  [/(?<![\d.])(?:\+?40|0)\s?7\d{2}[\s.-]?\d{3}[\s.-]?\d{3}(?![\d.])/, "un număr de telefon"],
];

export function cuvintePrivate(base = root) {
  const file = path.join(base, "invatat/.privat");
  if (!fs.existsSync(file)) return null;
  return fs
    .readFileSync(file, "utf8")
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line && !line.startsWith("#"));
}

export function cautaPrivat(text, private_ = []) {
  const found = [];
  for (const [pattern, ce] of INTERZISE) {
    const hit = text.match(pattern);
    if (hit) found.push(`${ce}: ${hit[0].trim()}`);
  }
  if (private_?.length) {
    const cuvinte = ` ${simplu(text)} `;
    for (const word of private_)
      if (simplu(word) && cuvinte.includes(` ${simplu(word)} `))
        found.push("un cuvânt din lista ta privată");
  }
  return [...new Set(found)];
}
