// Proves the development-only copy editor is not in a production build:
// greps .next/static and .next/server for the overlay's marker string.
// Usage: npm run build && node scripts/check-he-edit-absent.mjs
// Exits non-zero (listing the files) if the marker is found.
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

// Built from two halves so this file itself never contains the whole marker.
export const MARKER = ["he-edit-overlay", "marker"].join("-");

/** Files under each dir whose bytes contain the marker. */
export function findMarker(dirs, marker = MARKER) {
  const hits = [];
  const needle = Buffer.from(marker);
  const walk = (p) => {
    let st;
    try { st = statSync(p); } catch { return; }
    if (st.isDirectory()) for (const e of readdirSync(p)) walk(join(p, e));
    else if (readFileSync(p).includes(needle)) hits.push(p);
  };
  for (const d of dirs) walk(d);
  return hits;
}

function main() {
  const root = join(fileURLToPath(import.meta.url), "..", "..");
  const dirs = [join(root, ".next/static"), join(root, ".next/server")];
  for (const d of dirs) {
    try { statSync(d); } catch { console.error(`${relative(root, d)} not found: run npm run build first`); process.exit(2); }
  }
  const hits = findMarker(dirs);
  if (hits.length) {
    console.log(`Edit overlay FOUND in the production build (${hits.length} files):`);
    for (const h of hits) console.log(relative(root, h));
    process.exit(1);
  }
  console.log(`Edit overlay absent: 0 files in .next/static and .next/server contain "${MARKER}".`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) main();
