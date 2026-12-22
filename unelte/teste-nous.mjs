// Rulează testele agentului Nous (src/lib/nous/*.test.ts). Ele importă aplicația prin „@/”, deci întâi se traduc.
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { traduce } from "./ts.mjs";

const root = path.resolve(import.meta.dirname, "..");
const files = fs
  .readdirSync(path.join(root, "src/lib/nous"))
  .filter((name) => name.endsWith(".test.ts"))
  .map((name) => `src/lib/nous/${name}`);
const out = fs.mkdtempSync(path.join(os.tmpdir(), "nous-teste-"));
try {
  const teste = traduce(files, root, out).map((url) => fileURLToPath(url));
  const run = spawnSync(process.execPath, ["--test", ...teste], { stdio: "inherit" });
  process.exitCode = run.status ?? 1;
} finally {
  fs.rmSync(out, { recursive: true, force: true });
}
