// A Poem for the Last Message You Never Sent.
// The program writes one poem to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
// No network, no extra files, no model calls: the poem is fixed text,
// drafted and shaped with AI in the build session, rendered byte-identical.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SETUP_LINES = [
  "Typed at 2 a.m., deleted by 2:01 —",
  "my thumb has learned the way back.",
  "Three winters it has waited in my drafts,",
  "still addressed to you, still unread:",
];

// The unsent message itself is the punchline: the poem builds to it and stops.
const PUNCHLINE = "Come home. The door is unlocked.";

function renderPoem(): string {
  return [...SETUP_LINES, PUNCHLINE].join("\n") + "\n";
}

const POEM = renderPoem();

function outputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

// The gate admits 1-1000 UTF-8 chars of non-blank text; refuse to write
// anything outside it rather than ship an invalid entry.
function validatePoem(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 1000) {
    throw new Error(`poem is ${chars} chars, outside the 1-1000 gate`);
  }
  if (text.trim().length === 0) {
    throw new Error("poem is blank");
  }
}

function main(): void {
  const dir = outputDir();
  validatePoem(POEM);
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, POEM, "utf8");
  // Determinism guard: the file on disk must be byte-identical to the poem.
  if (readFileSync(target, "utf8") !== POEM) {
    throw new Error("entry.txt on disk differs from the poem");
  }
}

main();
