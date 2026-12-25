// Citește fișierele TypeScript ale aplicației fără s-o construiască. Folosește doar compilatorul „typescript”, scris în
// JavaScript, deci merge la fel pe Linux, Mac și Windows, fără nimic de instalat.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import ts from "typescript";

const compilerOptions = {
  module: ts.ModuleKind.ESNext,
  target: ts.ScriptTarget.ES2022,
  allowImportingTsExtensions: true,
};

// Fișierul din repo la care duce un import scris „@/…” sau „./…”. Pachetele și modulele Node nu se traduc.
function fisierul(nume, dinFisier, base) {
  if (!/^(@|\.{1,2})\//.test(nume)) return null;
  const cale = nume.startsWith("@/")
    ? path.join(base, "src", nume.slice(2))
    : path.resolve(path.dirname(dinFisier), nume);
  const gasit = [cale, `${cale}.ts`, path.join(cale, "index.ts")].find(
    (file) => fs.existsSync(file) && fs.statSync(file).isFile(),
  );
  if (!gasit)
    throw new Error(`${path.relative(base, dinFisier)} importă „${nume}”, care nu există`);
  return gasit;
}

// Traduce fișierele date (căi din `base`) și tot ce importă ele în dosarul `out`; întoarce adresele de importat. Cu `mutabil`,
// fișierele se cheamă unul pe altul prin drumuri scurte, deci dosarul se poate muta pe alt calculator.
export function traduce(fisiere, base, out, { mutabil = false } = {}) {
  const traduse = new Map();
  const pentru = (adresa, tinta) => {
    if (!mutabil) return adresa;
    const drum = path.relative(path.dirname(tinta), fileURLToPath(adresa)).replaceAll("\\", "/");
    return drum.startsWith(".") ? drum : `./${drum}`;
  };
  const unul = (file) => {
    if (traduse.has(file)) return traduse.get(file);
    const tinta = path.join(out, path.relative(base, file).replace(/\.ts$/, ".mjs"));
    traduse.set(file, pathToFileURL(tinta).href);
    let cod = ts.transpileModule(fs.readFileSync(file, "utf8"), { compilerOptions }).outputText;
    // De la ultimul la primul, ca pozițiile să rămână bune. `pos` e ghilimeaua de la începutul numelui.
    for (const { fileName, pos } of ts.preProcessFile(cod, true, true).importedFiles.reverse()) {
      const local = fisierul(fileName, file, base);
      if (local)
        cod = `${cod.slice(0, pos)}${JSON.stringify(pentru(unul(local), tinta))}${cod.slice(pos + fileName.length + 2)}`;
    }
    fs.mkdirSync(path.dirname(tinta), { recursive: true });
    fs.writeFileSync(tinta, cod);
    return traduse.get(file);
  };
  return fisiere.map((name) => unul(path.join(base, name)));
}
