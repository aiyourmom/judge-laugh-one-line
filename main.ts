// Make the Judge Laugh in One Line (email-baru)
// One funny line, 200 characters or fewer, any topic.
// Judge (comedy club booker, criteria in order): a funny one-liner a stranger
// gets in one read; surprise (setup then break); tight (laugh lands at the end);
// fresh (not a stock joke); reads cleanly out loud with no context needed.
//
// Chosen line (115 chars): a smoke detector as a clingy entity that beeps at
// 3 a.m. not because it is broken, but to check whether you still believe in
// it. Specific numbers (once a month, 3 a.m.), escalation, punch in the LAST
// clause — "checking whether I still believe in it" — a second-read payoff.
import { writeFileSync, mkdirSync } from "node:fs";

const LINE =
  "My smoke detector beeps once a month at 3 a.m. It is not broken. It is just checking whether I still believe in it.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
// Gate guard (fail hard before writing): 1–200 chars, one line, not blank.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`line is ${LINE.length} characters; gate is 1–200`);
}
if (LINE.trim().length === 0 || LINE.trim().split("\n").length !== 1) {
  throw new Error("line must be a single non-blank line");
}
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
console.log(`saved ${LINE.length} characters to entry.txt`);
