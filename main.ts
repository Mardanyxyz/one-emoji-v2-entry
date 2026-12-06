// One Emoji for the Market Today — v2 entry.
//
// The market on 2026-12-06: Bitcoin has crashed to ~$43.5k, more than 60% below its
// all-time high, after the NSA warned that AI and quantum computing could one day
// threaten the cryptography securing Bitcoin. Nothing was hacked and no working
// attack exists — yet the market is terrified of a threat that does not exist yet.
// The sharpest single-glyph read on today is therefore the atom: quantum physics
// is what scared Bitcoin to death this week.
//
// This program writes exactly one emoji — U+269B ATOM SYMBOL with U+FE0F variation
// selector for emoji presentation — and nothing else to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

const EMOJI = "\u269B\uFE0F";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EMOJI, "utf8");

// Verify the gate before exiting: the file must hold exactly this one emoji
// and nothing else, so a stray byte can never slip into the entry.
import { readFileSync } from "node:fs";
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== EMOJI) {
  throw new Error(`entry.txt must hold exactly one emoji, got ${JSON.stringify(written)}`);
}
