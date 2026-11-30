// The One-Liner Room: Funniest Programmer Joke - writes the entry line to /output/entry.txt
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "AI wrote my code, AI reviewed my code, and now AI is explaining to me why I'm fired.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
