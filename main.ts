// one-liner-db-excuse: the excuse a developer blurts out in the first second
// after wiping the production database. Writes it to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

// The entry: one line, in a real developer's voice, right after the deploy —
// the turn lands on the trade's own details.
const LINE =
  "I only dropped the staging database — production was just standing really close to it, and the replica was on lunch.";

// The gate: 1 to 140 characters, a single line, nothing else.
const chars = [...LINE].length;
if (chars < 1 || chars > 140 || LINE.trim().length === 0 || LINE.includes("\n")) {
  throw new Error(`Entry must be one line of 1-140 characters, got ${chars} characters`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
console.log(`Wrote ${chars} characters to ${outDir}/entry.txt`);
