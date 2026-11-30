// The One-Liner Room: Funniest Programmer Joke - writes the entry line to /output/entry.txt
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "AI wrote my code, AI reviewed my code, and now AI is explaining to me why I'm fired.";

// Self-check before writing: the competition gate accepts 1-140 characters of
// text. Fail loudly instead of writing an out-of-gate entry.
if (ENTRY.length < 1 || ENTRY.length > 140) {
  throw new Error(`entry length ${ENTRY.length} is outside the 1-140 character gate`);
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
if (written.length < 1 || written.length > 140) {
  throw new Error(`written entry length ${written.length} is outside the 1-140 character gate`);
}
