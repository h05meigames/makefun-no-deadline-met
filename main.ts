// One Line, No Deadline Met — v3 (revised, round 2).
// v2 flaw, found by re-reading against the judge brief: the "Future Me"
// subcontractor angle was solid, but round 2 must be a TOTALLY different
// angle, not a variation. v3 swaps the angle entirely: the deadline is a
// gym membership — paid for, never attended, and now it bills you. One
// single excuse, one sentence, punch ("cancellation fee") at the very end,
// and it sounds like something a person would actually say when cornered.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I treated the deadline like a gym membership — I paid for it, never showed up, and now it wants a cancellation fee.";

const outDir = "/output";
mkdirSync(outDir, { recursive: true });

if (LINE.length < 1 || LINE.length > 200) {
  console.error(`entry length ${LINE.length} is outside the 1-200 gate`);
  process.exit(1);
}
if (LINE.trim().length === 0 || LINE.includes("\n")) {
  console.error("entry must be a single non-blank line");
  process.exit(1);
}

writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
console.log(LINE);
console.log(`(${LINE.length} characters)`);
