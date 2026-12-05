// The Excuse You Blurt Out After Wiping Production
// Entry: a developer's first-second excuse after deleting the production
// database — blaming the confirmation prompt for meaning the other database.
// One line, 63 chars, well under the 140-char limit.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = "It said 'are you sure' and I swear it meant the other database.";

// Validation guard: the line must be 1–140 chars and a single line
// (no newline) before anything is written.
if (ENTRY.length < 1 || ENTRY.length > 140) {
  throw new Error(`ENTRY must be 1–140 chars, got ${ENTRY.length} chars.`);
}
if (/\n/.test(ENTRY)) {
  throw new Error("ENTRY must be a single line.");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
