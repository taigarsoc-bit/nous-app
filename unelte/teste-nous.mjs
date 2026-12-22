// Rulează testele agentului Nous (src/lib/nous/*.test.ts). Ele importă aplicația prin „@/”, deci întâi se leagă.
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { rolldown } from "rolldown";

const root = path.resolve(import.meta.dirname, "..");
const dir = path.join(root, "src/lib/nous");
const files = fs.readdirSync(dir).filter((name) => name.endsWith(".test.ts"));
const out = fs.mkdtempSync(path.join(os.tmpdir(), "nous-teste-"));
try {
  for (const name of files) {
    const bundle = await rolldown({
      input: path.join(dir, name),
      resolve: { alias: { "@": path.join(root, "src") } },
      platform: "node",
      logLevel: "silent",
    });
    await bundle.write({ dir: out, format: "esm", entryFileNames: name.replace(/\.ts$/, ".mjs") });
    await bundle.close();
  }
  const run = spawnSync(
    process.execPath,
    ["--test", ...files.map((name) => path.join(out, name.replace(/\.ts$/, ".mjs")))],
    {
      stdio: "inherit",
    },
  );
  process.exitCode = run.status ?? 1;
} finally {
  fs.rmSync(out, { recursive: true, force: true });
}
