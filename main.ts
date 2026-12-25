// Funniest One-Line Review of Your Own Life in 2026.
// Deterministic: no clock, no randomness, no network. Writes one line.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "2026: I filed 629 bounty entries to earn milk money for my kid, and the milk still cost more than every prize I won combined.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
