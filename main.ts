// Last Words at 1 Percent — one line, 1-200 characters.
// The program copies entry.txt to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
// The phone's own last words at 1%: 2:15 a.m., back seat of a Grab, OTP, corpse.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const entry = readFileSync(join(here, "entry.txt"), "utf8");
if (entry.length < 1 || entry.length > 200) {
  throw new Error(`entry.txt must be 1-200 characters, got ${entry.length}`);
}
if (entry.includes("\n") || entry.includes("\r")) {
  throw new Error("entry.txt must be a single line, no newline allowed");
}
if (entry.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`wrote ${entry.length} chars to ${join(outDir, "entry.txt")}`);
