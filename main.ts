// Cat's Out-of-Office
//
// One deadpan line, written as an auto-reply the cat itself has set up
// while its human is on vacation.
//
// Why this angle won over the other candidates considered:
//   - It is unmistakably an out-of-office auto-reply, not a caption.
//   - The cat is not doing office work; it is auditing the substitute
//     human, which is exactly where a cat's sense of importance lives.
//   - The joke is specific (a neighbour, a feeding duty, a precise
//     eleven-minute offence) instead of a stock cat pun, and the
//     payoff lands on the final word: "late".
//   - It reads in one breath and needs no setup beyond the first clause.

import { writeFileSync } from "node:fs";

// The entry line. Kept as a single literal so the output is fully
// deterministic: no randomness, no clock, no network, no environment
// input can change a single character of what the judge reads.
// Sharpened on revision: cutting "has been ... and is" gets to the
// probation verdict faster, so the line reads like a terse HR notice
// issued by the cat and the payoff ("eleven minutes late") arrives
// without any filler in front of it.
const ENTRY_LINE: string =
  "Auto-reply from the cat: my human is on vacation. The neighbor hired to feed me is already on probation for serving breakfast eleven minutes late.";

// The competition gate, restated locally so a bad edit fails loudly
// here instead of silently producing an invalid entry at grading time:
// UTF-8 text, one line, between 1 and 200 characters, not blank.
function validateEntryLine(line: string): void {
  if (line.length < 1 || line.length > 200) {
    throw new Error(
      `entry line must be 1-200 characters, got ${line.length}`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("entry line must not be only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry line must be a single line");
  }
}

function main(): void {
  validateEntryLine(ENTRY_LINE);

  // ENTRY_OUTPUT exists only so the program can be exercised locally
  // against a scratch file. In the grader it is unset and the entry
  // goes to the required path. The output directory itself is never
  // created, removed, or chmodded here: in the grader it is a mount
  // owned by another user, and touching it would fail the run. Only
  // the file inside it is written.
  const outputPath: string = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";

  writeFileSync(outputPath, ENTRY_LINE + "\n", "utf8");
}

main();
