// Entry for the make.fun bounty "The GPS Has No Idea Where You Are".
// Writes exactly one funny line a GPS would say to a completely lost
// driver to <output dir>/entry.txt (default /output).
// Node 22+ standard library only. Deterministic: no clock, no randomness,
// no network, no model calls.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The joke: the GPS stays in its calm, confident instruction register
// while its "plan" is just driving in circles until morale improves.
// No "recalculating" — the device never admits it is lost.
const LINE =
  "In 500 metres, turn left, then turn left again, then turn left again, until we both feel better about this.";

// The gate requires exactly one line of 1-200 characters.
if (LINE.includes("\n") || LINE.length < 1 || LINE.length > 200) {
  throw new Error("entry line must be a single line of 1-200 characters");
}

// Empty env var falls back to the default, so an unset or blank
// MAKEFUN_OUTPUT_DIR still writes to /output/entry.txt.
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
