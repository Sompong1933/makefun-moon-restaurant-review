// One-Sentence Moon Restaurant Review — make.fun entry
// Writes exactly one sentence to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
// Node 22, no dependencies. Deterministic: same bytes on every run.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The sentence is a critic's verdict in one breath: praise for the tasting
// menu, a docked star, and three Moon-only specifics — a $38 bread roll lost
// to the gravity, a waiter who blames that gravity, and a sommelier who
// calls the 1969 "still young". No atmosphere puns, no cheese, no "one
// small step": the joke is the restaurant taking itself seriously.
const SENTENCE =
  "The tasting menu was superb, but I dock a star: the $38 bread roll floated off my plate, the waiter blamed the gravity, and the sommelier called the 1969 'still young'.";

// Validate the gate before writing anything.
if (SENTENCE.trim().length === 0) {
  throw new Error("entry sentence must not be only whitespace");
}
if (SENTENCE.includes("\n") || SENTENCE.includes("\r")) {
  throw new Error("entry sentence must be exactly one line");
}
if (SENTENCE.length < 1 || SENTENCE.length > 240) {
  throw new Error(`entry sentence must be 1-240 characters, got ${SENTENCE.length}`);
}
if ((SENTENCE.match(/\./g) || []).length !== 1 || !SENTENCE.endsWith(".")) {
  throw new Error("entry must be exactly one sentence ending in a full stop");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, SENTENCE, "utf8");

// Read back and confirm the file holds exactly the validated sentence.
const written = readFileSync(outPath, "utf8");
if (written !== SENTENCE) {
  throw new Error("entry.txt does not match the validated sentence");
}
console.log(`wrote ${outPath} (${SENTENCE.length} characters)`);
