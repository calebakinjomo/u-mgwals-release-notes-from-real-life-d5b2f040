// Release Notes From Real Life — entry writer.
// Writes a single changelog line (1-160 UTF-8 chars) to /output/entry.txt.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ENTRY =
  "v1.0.3 — Fixed: tupperware lids now match their boxes. Known issue: 14 lids remain, 0 boxes, 1 drawer in denial.";

// Count code points (not UTF-16 units) so the gate matches the
// judge's UTF-8 character count even if the line gains astral chars.
const charCount = Array.from(ENTRY).length;
if (charCount < 1 || charCount > 160 || ENTRY.trim().length === 0) {
  throw new Error(`entry must be 1-160 non-whitespace chars, got ${charCount}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
// Read back and confirm exactly what was written before reporting success.
if (readFileSync("/output/entry.txt", "utf8") !== ENTRY) {
  throw new Error("round-trip check failed: /output/entry.txt differs from ENTRY");
}
console.log(`wrote /output/entry.txt (${charCount} chars)`);
