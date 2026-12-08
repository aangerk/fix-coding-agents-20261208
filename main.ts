// fix-coding-agents-20261208 — main.ts
// Writes one system-prompt sentence (<200 chars) to /output/entry.txt.
// Deterministic: fixed string, no clock, no randomness, no network.
// Node 22, standard library only.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The sentence: closes the verification loop agents most often skip —
// declaring a fix done without running anything — and the honesty loop
// of stating what could not be confirmed. One sentence, pasteable as-is
// into a system prompt or CLAUDE.md.
const SENTENCE =
  "Before you say a fix is done, run the failing test and the full suite and quote the exact output; never claim success from code you only read, and name anything you could not verify.";

const outDir = "/output";
const outFile = join(outDir, "entry.txt");

// Self-check against the competition gate: UTF-8 text of 1 to 200
// characters, not only white space. Fail loudly rather than emit an
// entry the scorer would mark invalid.
if (SENTENCE.length < 1 || SENTENCE.length > 200) {
  throw new Error(`sentence is ${SENTENCE.length} chars, must be 1-200`);
}
if (!/\S/.test(SENTENCE)) {
  throw new Error("sentence is only white space");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, SENTENCE, "utf8");

console.log(`wrote ${outFile} (${SENTENCE.length} chars)`);
console.log(SENTENCE);
