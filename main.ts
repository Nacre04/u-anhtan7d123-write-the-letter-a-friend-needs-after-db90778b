// Write the Letter a Friend Needs After Their First Crypto Mistake —
// make.fun entry (program/v1, Node 22, stdlib only). Writes the entry to
// entry.txt in $MAKEFUN_OUTPUT_DIR (or /output), exactly as-is with no
// trailing newline, after passing the kit's gate: UTF-8 text, 1–700
// characters, not only whitespace. Internal line breaks are allowed by
// the gate (it is a letter), but there must be no trailing newline.
// Revised (v2): pre-write validateEntry() gate + post-write round-trip
// verification + chmod 0644. The entry letter itself is unchanged from v1.

import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = `Dear friend,

I know that sick, hollow feeling: refreshing your phone, hoping the number changes, too embarrassed to tell anyone. I've been there, after risking money I couldn't afford to lose on something I barely understood, afraid of being left behind.

Here's the lesson I wish someone had given me: never let urgency decide. If you can't explain in plain words what you're buying, why, and how much you can lose, wait a day. That boring pause would have saved me more than any tip.

This doesn't make you foolish; you're learning an expensive, unforgiving thing. Rest, write down what happened while you're honest about it, and start smaller next time. Keep going — I'm in your corner.

— Me`;

// Pre-write validation gate: reject the entry before writing anything.
function validateEntry(entry: string): void {
  const chars = [...entry].length;
  if (chars < 1 || chars > 700) {
    throw new Error(`gate failed: entry is ${chars} characters, must be 1–700`);
  }
  if (entry.trim().length === 0) {
    throw new Error("gate failed: entry is only whitespace");
  }
  if (entry.includes("\r")) {
    throw new Error("gate failed: entry must use LF line breaks only (contains CR)");
  }
  if (entry !== entry.trim()) {
    throw new Error("gate failed: entry must not start or end with whitespace");
  }
}

validateEntry(ENTRY);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");
chmodSync(outPath, 0o644);

// Post-write verification: read the file back and verify round-trip equality.
const roundTrip = readFileSync(outPath, "utf8");
if (roundTrip !== ENTRY) {
  throw new Error("gate failed: round-trip read does not match entry");
}
if (roundTrip.endsWith("\n") || roundTrip.endsWith("\r")) {
  throw new Error("gate failed: file must not end with a trailing newline");
}

console.log(`wrote ${[...ENTRY].length} characters to ${outPath}`);
