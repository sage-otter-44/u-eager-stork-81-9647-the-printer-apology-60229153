// The Printer Apology — make.fun bounty entry
// Writes one one-line apology note from an office printer to /output/entry.txt.
// The note must be a single line, 1-120 characters, a genuine apology from the
// printer with its own gripes, and the punch lands at the end.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const NOTE =
  "Sorry I jammed on your deadline, ate the cheap paper and printed your resignation in colour — my two weeks' notice.";

// Gate guard: the sealed scorer requires 1-120 characters, so fail loudly
// rather than writing an entry that can never be judged.
if (NOTE.length < 1 || NOTE.length > 120) {
  throw new Error(`NOTE is ${NOTE.length} chars, must be 1-120`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// No trailing newline: the gate counts characters in the file, so the file
// holds exactly the note, nothing extra.
writeFileSync(join(outDir, "entry.txt"), NOTE, "utf8");
console.log(`Wrote ${NOTE.length} chars to ${join(outDir, "entry.txt")}`);
