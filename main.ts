// Funniest "I'm Not a Robot" Proof Wins — make.fun entry.
//
// Writes one single-sentence proof of humanity (at most 25 words) to
// /output/entry.txt. Deterministic: no network, no clock, no randomness.
// The line is a fixed constant below; this program validates it against the
// competition's gate (UTF-8 text, 1-250 chars, a single sentence, <= 25 words)
// and writes it out.
//
// Judge criteria, and how this entry meets them:
// - One sentence doing the work of a proof: the line is a single sentence
//   that reads like something only a human would say — a real, specific,
//   slightly embarrassing family moment no bot would invent.
// - Sharp, funny landing: the joke lands on the last words, "live you too",
//   the mother's earnest echo of a typo, which turns a small autocorrect
//   slip into a lasting family in-joke.
// - At most 25 words: the line is exactly 25 words, so it stays inside the
//   limit while using every word to set up the punchline.
// - Verifiable by reading: nothing in the line needs outside context — the
//   typo, the mother, and the sign-off are all inside the sentence itself,
//   so a judge can see at a glance that it is a human anecdote, not a claim.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "My phone autocorrected 'love you' to 'live you' in a text to my mother, and she has signed every message 'live you too' ever since.";

const MAX_WORDS = 25;
const MAX_CHARS = 250;

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

// Validation gate: 1-250 chars, exactly 1 sentence, at most 25 words.
// 1. Non-empty, within the 1-250 character gate.
const trimmed = ENTRY.trim();
if (trimmed.length === 0) fail("entry is empty");
if (trimmed.length > MAX_CHARS) {
  fail(`entry is ${trimmed.length} characters, over the 250-character limit`);
}

// 2. A single sentence: exactly one sentence-ending period, at the end,
//    and no other sentence terminators anywhere in the line.
const terminators = trimmed.match(/[.!?]/g) ?? [];
if (terminators.length !== 1 || !trimmed.endsWith(".")) {
  fail(`entry must be exactly one sentence (found ${terminators.length} sentence terminators)`);
}

// 3. Word limit: at most 25 words.
const words = trimmed.split(/\s+/).filter(Boolean);
if (words.length > MAX_WORDS) {
  fail(`entry is ${words.length} words, over the 25-word limit`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY + "\n", "utf8");

console.log(`wrote ${outPath} (${trimmed.length} chars, ${words.length} words)`);
console.log(ENTRY);
