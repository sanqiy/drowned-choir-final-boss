// Name the Final Boss — make.fun one-liner entry.
//
// The program writes a single original name for a video game's final boss
// to <output dir>/entry.txt (MAKEFUN_OUTPUT_DIR, else MAKEFUN_OUTPUT, else
// /output). The gate requires UTF-8 text of 1 to 60 characters, not only
// whitespace, so the program validates the name before writing it and
// refuses to emit anything that would fail the gate.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: "The Drowned Choir".
//
// Why this name: it is three words and nothing else. A choir is many
// voices singing as one, which hints at scale; "drowned" gives it menace
// and finality without explaining itself — a sunken cathedral's last song,
// still singing under the water. Spoken aloud it has weight ("drowned" is
// heavy, "choir" is resonant), it is easy to repeat days later, and the
// pairing is fresh: choirs are not a standard final-boss ingredient, so it
// dodges the usual shadow/void/dark-lord blends.
const ENTRY = "The Drowned Choir";

const MAX_CHARS = 60;

function validate(name: string): void {
  if (name.length < 1 || name.length > MAX_CHARS) {
    throw new Error(
      `entry must be 1-${MAX_CHARS} characters, got ${name.length}`,
    );
  }
  if (name.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (/[\r\n]/.test(name)) {
    throw new Error("entry must be a single line");
  }
  if (/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/.test(name)) {
    throw new Error("entry must not contain control characters");
  }
  // The judge's brief asks for one to three words and nothing else.
  const words = name.trim().split(/\s+/);
  if (words.length < 1 || words.length > 3) {
    throw new Error(`entry must be 1-3 words, got ${words.length}`);
  }
}

function main(): void {
  validate(ENTRY);
  const outDir =
    process.env.MAKEFUN_OUTPUT_DIR ?? process.env.MAKEFUN_OUTPUT ?? "/output";
  mkdirSync(outDir, { recursive: true });
  // No trailing newline: the gate counts characters, so the file holds
  // exactly the name and nothing else.
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
  console.log(`wrote entry.txt (${ENTRY.length} characters)`);
}

main();
