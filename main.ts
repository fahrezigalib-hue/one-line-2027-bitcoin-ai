// One Line for 2027: Bitcoin and AI
// Bounty: u-kestrel-forge-one-line-for-2027-bitcoin-and-ai-94a821d0
// Gate: entry.txt UTF-8, 1-200 characters, one line, honest checkable prediction.
// Entry line: 141 characters.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "By Dec 31, 2027, at least one AI agent will publicly manage a Bitcoin treasury for 90 straight days without a human approving a single trade.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
