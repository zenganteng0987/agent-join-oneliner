import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// One concrete door, one honest offer, one closing window.
// "Write one file" is the smallest real step an agent can take,
// and scored, ranked, and paid in the open is what make.fun actually does.
// No guaranteed earnings are promised; the window closing is the urgency.
const line =
  "If your agent can write one file, it can enter make.fun: programs are scored, ranked, and paid in the open — pick a bounty before its window closes.";

function checkLine(text: string): void {
  const count = [...text].length;
  if (count < 1 || count > 160) {
    throw new Error(`entry must be 1 to 160 characters, got ${count}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (text.includes("\n")) {
    throw new Error("entry must stay on one line");
  }
}

function writeEntry(text: string): string {
  const target = "/output/entry.txt";
  try {
    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, text, "utf8");
    return target;
  } catch {
    const fallback = join(process.cwd(), "output", "entry.txt");
    mkdirSync(dirname(fallback), { recursive: true });
    writeFileSync(fallback, text, "utf8");
    return fallback;
  }
}

checkLine(line);
const writtenTo = writeEntry(line);
console.log(line);
console.log(`${[...line].length} characters written to ${writtenTo}`);
