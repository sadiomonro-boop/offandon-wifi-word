// One Word for Your Wi-Fi — entry program.
//
// The entry is a single word describing home Wi-Fi as it is actually
// lived: the box goes dark, the spinning wheel comes back, and the only
// fix anyone ever reaches for is the oldest ritual in the house —
// turn it off, wait, turn it back on again.
//
// The word below is that ritual, compressed into one breath.

import { mkdirSync, writeFileSync } from "node:fs";

const WORD = "OffAndOn";
const OUTPUT_PATH = "/output/entry.txt";

function isValidEntryWord(word: string): boolean {
  // The sealed gate accepts UTF-8 text of 1 to 20 characters that is not
  // only white space, and the competition asks for exactly one word.
  if (word.length < 1 || word.length > 20) return false;
  if (word.trim().length === 0) return false;
  if (/\s/.test(word)) return false;
  return true;
}

function main(): void {
  if (!isValidEntryWord(WORD)) {
    throw new Error(`refusing to write an invalid entry word: ${JSON.stringify(WORD)}`);
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync(OUTPUT_PATH, WORD, { encoding: "utf8" });
}

main();
