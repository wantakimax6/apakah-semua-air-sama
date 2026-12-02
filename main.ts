// Apakah semua air sama?
//
// One line of plain text, at most 140 characters: the answer to whether
// all water is the same, and why. This program writes exactly that line
// to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// Node standard library only; run it from any working directory:
//
//   node main.ts

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const LINE =
  "Tidak — air itu sama sampai manusia datang: yang satu dibotolkan, yang satu ditagih, yang satu diminum gratis dari keran tetangga.";

function checkLine(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("entry must not be blank");
  }
  // The gate counts characters, so count Unicode code points rather than
  // the UTF-16 code units String.length reports.
  if (Array.from(line).length > 140) {
    throw new Error("entry must be at most 140 characters");
  }
  // One line means no line breaks at all, including the Unicode line and
  // paragraph separators.
  if (/[\n\r\u2028\u2029]/.test(line)) {
    throw new Error("entry must be a single line");
  }
}

function outputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv !== undefined && fromEnv.trim() !== "") {
    return fromEnv;
  }
  return join(dirname(fileURLToPath(import.meta.url)), "output");
}

checkLine(LINE);

const dir = outputDir();
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), LINE, "utf8");
