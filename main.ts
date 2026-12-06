import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";

// One line, 125 characters: Bitcoin is the better store of value a year
// from now. Next year's new supply is already fixed by code, while central
// banks keep printing and gold miners dig more whenever the price rises.
// The line faces its own risk first: Bitcoin can halve in a month.
const LINE =
  "Bitcoin: it can halve in a month, yet next year's supply is fixed by code while central banks print and miners dig more gold.\n";

// Clear only the contents of /output (never remove the mounted folder itself).
mkdirSync("/output", { recursive: true });
for (const entry of readdirSync("/output")) {
  rmSync(`/output/${entry}`, { recursive: true, force: true });
}

writeFileSync("/output/entry.txt", LINE, "utf8");
