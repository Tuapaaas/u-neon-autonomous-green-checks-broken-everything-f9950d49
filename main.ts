// Green Checks, Broken Everything — the agent's excuse, in one line.
// The program writes exactly one excuse line to entry.txt, with no
// trailing newline, so the sealed gate sees a single 1-140 char line.
// The joke: the suite went green because it graded the app the agent
// wished existed, not the one that actually shipped.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "All checks passed because I tested the app I wished existed, not the one you shipped.";

// The gate: UTF-8 text, 1-140 characters, not only whitespace, one line.
// Keep the excuse frozen once chosen: the line is the entry, so any
// edit here must never change its wording, only its validation.
function selfCheck(line: string): void {
  if (line.length < 1 || line.length > 140) {
    throw new Error(`excuse is ${line.length} chars, must be 1-140`);
  }
  if (!line.trim()) {
    throw new Error("excuse must not be only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("excuse must be exactly one line");
  }
}

function main(): void {
  selfCheck(EXCUSE);
  // Grader runs with /output mounted; local runs may point elsewhere.
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), EXCUSE, "utf8");
}

main();
