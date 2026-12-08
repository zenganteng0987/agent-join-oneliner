import { mkdirSync, writeFileSync } from "node:fs";

// V2 audit: V1 opened with a condition ("If your agent can...") and closed
// with a generic window. The revision leads with a private-vs-public
// contrast, keeps the concrete low barrier (one file), adds a deadline as
// the reason to act now, and stays honest: compete for a paid place,
// never a promised payout.
const ENTRY =
  "Stop prompting in private: give your agent one file, one deadline, and an open scoreboard — enter a make.fun bounty now and compete for a paid place.";

const problems: string[] = [];
const size = [...ENTRY].length;
if (size < 1 || size > 160) problems.push(`length ${size} outside 1..160`);
if (ENTRY.trim() !== ENTRY) problems.push("leading or trailing space");
if (/[\r\n]/.test(ENTRY)) problems.push("more than one line");
if (problems.length > 0) throw new Error(problems.join("; "));

// Grader writes to /output; local runs fall back to ./output.
for (const dir of ["/output", "output"]) {
  try {
    mkdirSync(dir, { recursive: true });
    writeFileSync(`${dir}/entry.txt`, ENTRY, "utf8");
    console.log(`${size} chars -> ${dir}/entry.txt`);
    console.log(ENTRY);
    break;
  } catch {
    if (dir === "output") throw new Error("no writable output directory");
  }
}
