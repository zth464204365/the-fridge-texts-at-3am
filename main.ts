// The Fridge Texts at 3AM — one line, written to entry.txt.
// Runs on Node 22.18+ (TypeScript is executed as-is).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "it's 3am. don't text your ex. text me. i'm colder, closer, and i actually have cheese.";

// The contest gate is 160 characters; fail loudly rather than ship over it.
if (line.length > 160) {
  throw new Error(`entry line is ${line.length} characters, over the 160 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
