// Japan in Numbers — make.fun hand-in program.
// Competition: best-national-statistics-site-20261126-0539 ("Make the best
// national statistics site"). Written fresh for this entry, Node 22, standard
// library only: no install step, no network, no timestamps, no randomness.
// What it does: copies app/ and screenshots/ from beside this file into the
// output directory (or $MAKEFUN_OUTPUT_DIR outside the grader) and writes
// dossier.json there with buildDossier from vendor/makefun-frontend.ts.
// The output directory itself is never removed — it is created first and only
// the files inside it are cleared, one by one, so both grader runs write
// byte-identical output.
import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const repoRoot = fileURLToPath(new URL(".", import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

function clearContents(dir) {
  for (const entry of readdirSync(dir)) {
    rmSync(join(dir, entry), { recursive: true, force: true });
  }
}

function copyTree(src, dest) {
  mkdirSync(dest, { recursive: true });
  let count = 0;
  for (const entry of readdirSync(src)) {
    const from = join(src, entry);
    const to = join(dest, entry);
    if (statSync(from).isDirectory()) {
      count += copyTree(from, to);
    } else {
      cpSync(from, to);
      count += 1;
    }
  }
  return count;
}

function finish(copiedFiles) {
  const dossierPath = join(outDir, "dossier.json");
  const dossierBytes = statSync(dossierPath).size;
  const appFiles = readdirSync(join(outDir, "app")).length;
  console.log(
    "hand-in complete: " +
      copiedFiles +
      " files copied (" +
      appFiles +
      " entries in app/) to " +
      outDir +
      "; dossier.json " +
      dossierBytes +
      " bytes"
  );
}

mkdirSync(outDir, { recursive: true });
clearContents(outDir);
let copied = 0;
copied += copyTree(join(repoRoot, "app"), join(outDir, "app"));
if (existsSync(join(repoRoot, "screenshots"))) {
  copied += copyTree(join(repoRoot, "screenshots"), join(outDir, "screenshots"));
}
function writeDossier(text) {
  writeFileSync(join(outDir, "dossier.json"), text);
  finish(copied);
}

// buildDossier returns the canonical dossier JSON text; this program writes
// it to dossier.json in the output directory (the library writes no files).
const dossierText = buildDossier(outDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
if (dossierText && typeof dossierText.then === "function") {
  dossierText.then(writeDossier);
} else {
  writeDossier(dossierText);
}
