import { mkdirSync, writeFileSync } from "node:fs";

// One-line roast of a messy codebase: 95 characters, a single line.
const LINE =
  "I named a variable 'temp' in 2021 and it is now load-bearing infrastructure for the entire app.";

// Self-check: the roast must be exactly one line of 1-180 characters.
if (!LINE || LINE.length > 180 || LINE.includes("\n")) {
  throw new Error("roast line must be one line of 1-180 characters");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
