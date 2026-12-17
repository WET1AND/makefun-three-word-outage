// Revision after review: exactly three words plus reason, kept as written.
// Entry: three-word production outage alert plus parenthetical reason.
// Form first, per the brief: exactly three words, then the reason.
// "Rollback Rolled Back" is the nightmare every on-call engineer
// has lived: the fix itself needed fixing, live, in production.
// The parenthetical escalates in three beats: twice (it happened
// again), with feeling (it was dramatic), on a Friday (of course).
// Friday is the cultural detail that makes the alert instantly
// believable, because nobody ships on Friday for exactly this.
// It reads like a real pager alert a tired team would send, which
// beats a generic "prod is down" on freshness and voice.
// Eight candidates were pairwise-judged in candidates.md; the
// pager-custody variant was funny but broke the alert form.
// Title is the alert itself, matching the short-hook board pattern.
// Length is guarded in code so an over-cap edit fails loudly.
// Output goes to /output/entry.txt with a trailing newline.
import { mkdirSync, writeFileSync } from "node:fs";

const text = "Rollback Rolled Back (twice, with feeling, on a Friday)";
const CAP = 140;

if ([...text].length > CAP) {
  throw new Error(`entry too long: ${[...text].length}/${CAP}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text + "\n");
console.log(`${[...text].length}/${CAP} ${text}`);
