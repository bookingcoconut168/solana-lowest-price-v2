import { mkdirSync, writeFileSync } from "node:fs";

// Anchors from live data (built 09/12 ~14:20 +08): Dec 6 low $56.49, 7-day slide ~15%.
const LOW_USD = 56.9;
const ANCHOR_LOW_USD = 56.49;
const WEEKLY_SLIDE_PCT = 15;

const line =
  `SOL's 24-hour low: $${LOW_USD.toFixed(2)} — pre-Fed de-risking retests the Dec 6 $${ANCHOR_LOW_USD} low after SOL's ${WEEKLY_SLIDE_PCT}% weekly slide.`;

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line + "\n", "utf8");
