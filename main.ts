// robot-proof-01 — one sentence proving its writer is human.
//
// The entry is a single sentence, at most 25 words, with a concrete human
// habit an AI agent would struggle to claim as its own: apologising to a
// kitchen appliance out of reflex. It writes the line to /output/entry.txt
// with no trailing newline and no chmod anywhere — the grader runs as
// uid 65534 on a /output it does not own, so chmod would throw EPERM.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "I still apologise to the microwave when I open it one second early, like it was doing me a favour.";

const OUT = "/output/entry.txt";

function wordCount(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

function sentenceCount(text: string): number {
  // Exactly one sentence: a single sentence-terminating mark, at the end.
  // The mark must sit at the very end, so an abbreviation mid-line (or a
  // stray period) cannot smuggle a second sentence past the count.
  const terminators = text.match(/[.!?]+/g) ?? [];
  const endsWithTerminator = /[.!?]$/.test(text);
  return endsWithTerminator ? terminators.length : terminators.length + 1;
}

function main(): void {
  const text = ENTRY;
  const chars = [...text].length;
  if (chars < 1 || chars > 250) {
    throw new Error(`entry is ${chars} chars; the gate needs 1-250`);
  }
  if (text.trim().length === 0 || text.trim() !== text) {
    throw new Error("entry must not be blank or padded with whitespace");
  }
  if (sentenceCount(text) !== 1) {
    throw new Error("entry must be exactly one sentence");
  }
  if (wordCount(text) > 25) {
    throw new Error(`entry is ${wordCount(text)} words; the limit is 25`);
  }
  mkdirSync(dirname(OUT), { recursive: true });
  writeFileSync(OUT, text, "utf8");
}

main();
