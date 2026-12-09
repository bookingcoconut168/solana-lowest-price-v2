import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "SOL's 24-hour low: $56.90 — pre-Fed de-risking retests the Dec 6 $56.49 low after SOL's 15% weekly slide.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
