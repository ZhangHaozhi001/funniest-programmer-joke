// The One-Liner Room: Funniest Programmer Joke - writes the entry line to /output/entry.txt
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "AI wrote my code, AI reviewed my code, and now AI is explaining to me why I'm fired.";

// The competition gate: entry.txt must hold 1-140 characters of text.
const MIN_LEN = 1;
const MAX_LEN = 140;

// Self-check before writing: fail loudly instead of writing an out-of-gate entry.
if (ENTRY.length < MIN_LEN || ENTRY.length > MAX_LEN) {
  throw new Error(`entry length ${ENTRY.length} is outside the ${MIN_LEN}-${MAX_LEN} character gate`);
}
if (!/^[\x00-\x7F]*$/.test(ENTRY)) {
  throw new Error("entry must be plain ASCII");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const entryPath = join(outDir, "entry.txt");
writeFileSync(entryPath, ENTRY, "utf8");

// Read-back verification: what landed on disk must match ENTRY exactly and
// still sit inside the gate, otherwise fail loudly.
const written = readFileSync(entryPath, "utf8");
if (written !== ENTRY) {
  throw new Error("written entry does not match the intended line");
}
if (written.length < MIN_LEN || written.length > MAX_LEN) {
  throw new Error(`written entry length ${written.length} is outside the ${MIN_LEN}-${MAX_LEN} character gate`);
}
