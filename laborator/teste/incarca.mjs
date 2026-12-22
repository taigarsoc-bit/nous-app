// Scoate din pagina laboratorului funcțiile care verifică textul, ca să poată fi testate fără browser.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const page = fs.readFileSync(
  path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "laborator.html"),
  "utf8",
);
const lines = page.split("\n");
const from = lines.findIndex((line) => line.startsWith("const n2="));
const to = lines.findIndex((line) => line.startsWith("/* regulile pe care le citește Claude"));
if (from < 0 || to < 0) throw new Error("nu găsesc regulile în laborator.html");
const helpers = ["de", "cut"].map((name) => {
  const line = lines.find((item) => item.startsWith(`const ${name}=`));
  if (!line) throw new Error(`lipsește ${name}`);
  return line;
});
const source = [
  ...helpers,
  ...lines.slice(from, to),
  "return {checkScript,numbersIn,introFound,G_META};",
].join("\n");

export const { checkScript, numbersIn, introFound, G_META } = new Function(source)();
export const rules = (text, options = {}) =>
  Object.fromEntries(checkScript(text, options).res.map((rule) => [rule.id, rule]));
