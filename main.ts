// One Line, No Deadline Met — v2 (revised).
// v1 flaw, found by running it against the judge brief: v1 opened with a
// plain apology ("Sorry I'm late") and was a LIST of three reasons
// (Wi-Fi died, laptop died, motivation retired) — exactly what criterion 2
// rejects ("not a plain apology or a list of reasons"); its punch
// ("early retirement") also landed mid-sentence, with "yesterday" trailing
// after it, and "Wi-Fi/laptop died" is a stock tech-failure retread.
// v2 fixes all three: one single excuse, one turn, punch at the very end,
// and a fresh angle (Future Me as an unreliable subcontractor).
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I outsourced the deadline to Future Me, and Future Me just filed for burnout.";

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
