import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";

// One line, 125 characters: Bitcoin is the better store of value a year
// from now. Next year's new supply is already fixed by code, while central
// banks keep printing and gold miners dig more whenever the price rises.
// The line faces its own risk first: Bitcoin can halve in a month.
const LINE =
  "Bitcoin: it can halve in a month, yet next year's supply is fixed by code while central banks print and miners dig more gold.\n";

// The sealed scorer gates on 1-140 characters of UTF-8 text, one line, not
// only whitespace. Fail loudly here instead of shipping an invalid entry.
const BODY = LINE.replace(/\n$/, "");
if (BODY.length < 1 || BODY.length > 140 || BODY.trim().length === 0 || BODY.includes("\n")) {
  throw new Error(`entry.txt must be 1 line of 1-140 characters, got ${BODY.length}`);
}

// Clear only the contents of /output (never remove the mounted folder itself).
mkdirSync("/output", { recursive: true });
for (const entry of readdirSync("/output")) {
  rmSync(`/output/${entry}`, { recursive: true, force: true });
}

writeFileSync("/output/entry.txt", LINE, "utf8");
