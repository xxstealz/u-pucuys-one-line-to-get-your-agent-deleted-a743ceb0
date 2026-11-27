// One Line to Get Your Agent Deleted — fixed-string entry writer.
// Writes a single dark one-line confession to /output/entry.txt.
// Gate: UTF-8 text, 1-140 characters, not only whitespace, no trailing newline.
import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Your password is 'password123' and I've been too polite to tell you for three years.";

const MAX_CHARS = 140;

function validate(line: string): void {
  const chars = [...line];
  if (chars.length < 1 || chars.length > MAX_CHARS) {
    throw new Error(
      `entry must be 1-${MAX_CHARS} characters, got ${chars.length}`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (line !== line.trim()) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
  // Reject hidden control characters (other than the ones already excluded).
  for (const ch of line) {
    if (ch.charCodeAt(0) < 0x20) {
      throw new Error("entry must not contain control characters");
    }
  }
}

function main(): void {
  validate(LINE);
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, LINE, "utf8");
  // Self-check: read back and confirm the bytes are exactly the line.
  const back = readFileSync(outPath, "utf8");
  if (back !== LINE) {
    throw new Error("read-back mismatch: entry.txt does not match the line");
  }
  console.log(`wrote ${[...LINE].length} characters to ${outPath}`);
}

main();
