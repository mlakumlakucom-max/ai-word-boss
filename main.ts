// One Word for the Boss — make.fun entry.
// Writes exactly one word describing the boss to /output/entry.txt.
// The word: "Teflon" — nothing sticks to this boss: blame, deadlines
// and decisions all slide right off, while the team holds the pan.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const WORD = "Teflon";

// The sealed scorer accepts UTF-8 text of 1 to 30 characters, not only
// whitespace, and the task wants exactly one word — enforce both here.
if (WORD.length < 1 || WORD.length > 30 || WORD.trim().split(/\s+/).length !== 1) {
  throw new Error(`Invalid entry word: ${JSON.stringify(WORD)}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), WORD + "\n", "utf8");
console.log(`Wrote ${WORD.length} characters to ${join(outDir, "entry.txt")}`);
