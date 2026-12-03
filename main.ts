// The One Percent Excuse — make.fun entry
// Writes one line: the excuse a laptop gives for dying at 1% battery.
// Gate (kit RULES.txt): /output/entry.txt, UTF-8, 1-200 chars, single line,
// not only whitespace, no trailing newline.

import { mkdirSync, writeFileSync, readFileSync } from "node:fs";

const ENTRY = "I saw one percent and decided to ghost you first.";

// validate() enforces every gate rule from the kit, each rule naming its
// own failure so a bad entry can never slip through silently:
//  - length: 1-200 characters (kit gate, RULES.txt line 15)
//  - single line: no CR or LF anywhere in the text
//  - not blank: more than whitespace
//  - valid UTF-8: the entry is a JS string, so any lone surrogate would
//    break encoding; check it round-trips through a UTF-8 buffer.
function validate(entry: string): void {
  if (entry.length < 1) {
    throw new Error("validate:length — entry is empty, need 1-200 chars");
  }
  if (entry.length > 200) {
    throw new Error(
      `validate:length — entry is ${entry.length} chars, max is 200`,
    );
  }
  if (/[\r\n]/.test(entry)) {
    throw new Error("validate:single-line — entry contains a newline");
  }
  if (entry.trim().length === 0) {
    throw new Error("validate:not-blank — entry is only whitespace");
  }
  const roundTrip = Buffer.from(entry, "utf8").toString("utf8");
  if (roundTrip !== entry) {
    throw new Error("validate:utf8 — entry does not round-trip as UTF-8");
  }
}

// writeVerified() writes the entry with NO trailing newline, then reads
// the file back and verifies it byte-for-byte against the entry. A write
// that silently truncates, appends a newline, or mangles encoding fails
// here instead of shipping a broken artifact to the judge.
function writeVerified(path: string, entry: string): void {
  writeFileSync(path, entry, "utf8");
  const back = readFileSync(path, "utf8");
  if (back !== entry) {
    throw new Error(
      `writeVerified:read-back — ${path} differs from entry ` +
        `(wrote ${entry.length} chars, read back ${back.length})`,
    );
  }
  if (back.endsWith("\n") || back.endsWith("\r")) {
    throw new Error("writeVerified:trailing-newline — output ends with newline");
  }
}

function main(): void {
  // Rule: the output directory must exist before writing.
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });

  validate(ENTRY);

  const path = `${outDir}/entry.txt`;
  writeVerified(path, ENTRY);
  console.log(`wrote ${path} (${ENTRY.length} chars)`);
}

main();
