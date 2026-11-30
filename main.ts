// One-Line Language Roast — entry program.
// Writes a single original line (93 chars, within the 1-160 gate)
// to /output/entry.txt, with no trailing newline. Nothing else is written.
// OUTPUT_DIR (or MAKEFUN_OUTPUT_DIR) overrides the output directory, so
// the gate can be checked locally before submitting.
// Joke construction: COBOL still runs the banks is the known setup; the
// fresh twist is that its unreadability is what keeps it alive — nobody
// can read it well enough to switch it off. The punch lands in the last
// few words, the language is named up front, and the jab is at the
// language itself (its unreadability), not at the people who write it.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "COBOL is still running your bank because nobody alive can read it well enough to turn it off.";

// Gate guard: the entry must be a single line of 1-160 chars. Fail loudly
// instead of writing an out-of-gate file the grader would reject.
if (LINE.length < 1 || LINE.length > 160) {
  throw new Error(
    `entry line is ${LINE.length} chars, outside the 1-160 gate`,
  );
}

const outDir =
  process.env.OUTPUT_DIR ?? process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
