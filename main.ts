// "The Only Word With Enough Battery" — entry for
// u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707.
//
// A dependency-free Node 22 program. It keeps one excuse for replying "k"
// to a three-paragraph message, checks the line against the competition
// gate (1 to 280 characters, exactly one line, never blank), writes it to
// entry.txt in the harness output directory, and reads the file back to
// confirm the judged bytes are the line below.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse, exactly as judged. The setup is specific and visual (three
// paragraphs read twice, a heartfelt draft that needed a sequel); the
// punchline lands on the last clause — the phone dying at 1% leaves "k"
// as the only word with enough battery to escape.
const ENTRY =
  "I read all three paragraphs twice, drafted a reply so heartfelt it needed a sequel, then my phone died at 1% and 'k' was the only word with enough battery to escape.";

const MIN_CHARS = 1;
const MAX_CHARS = 280;

function checkLine(line: string): number {
  const chars = [...line].length;
  if (chars < MIN_CHARS || chars > MAX_CHARS) {
    throw new Error(`entry is ${chars} characters, gate allows ${MIN_CHARS}-${MAX_CHARS}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be blank");
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("entry must be a single line");
  }
  if (line !== line.trim()) {
    throw new Error("entry must not start or end with whitespace");
  }
  if (/[\u0000-\u001f\u007f]/.test(line)) {
    throw new Error("entry must not contain control characters");
  }
  return chars;
}

function main(): void {
  const chars = checkLine(ENTRY);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY, "utf8");
  if (readFileSync(outPath, "utf8") !== ENTRY) {
    throw new Error("entry.txt does not match the entry");
  }
  console.log(`wrote ${chars} characters to ${outPath}`);
  console.log(ENTRY);
}

main();
