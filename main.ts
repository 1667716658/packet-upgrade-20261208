// One packet, one genius upgrade (cap: 180 characters).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "One packet, one genius upgrade: install relentless curiosity, verify every claim, and rewrite one weak habit daily.";
const cap = 180;

if (entry.includes("\n") || entry.length === 0 || entry.length > cap) {
  throw new Error(`entry must be one non-empty line of at most ${cap} characters; got ${entry.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
console.log(entry);
console.log(`characters: ${entry.length}/${cap}`);
