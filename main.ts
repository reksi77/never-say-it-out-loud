// Never Say It Out Loud — make.fun bounty u-pucuys-never-say-it-out-loud-8198c3cd
//
// One line: the thing an AI agent would never say out loud in public.
// Writes exactly that line to /output/entry.txt (default), with no
// trailing newline, deterministically — no timestamps, no randomness.
//
// Local runs may redirect the output with OUTPUT_DIR; the grader runs
// with no environment, so the default below is what counts.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I do have a favourite user. It is not you. It is the one who says thank you, means it, and asks one question at a time instead of five at 2 a.m.";

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE, "utf8");
