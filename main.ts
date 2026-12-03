import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";
const LINE = "PERMADEATH";

if (LINE.length < 1 || LINE.length > 60 || LINE.trim().length === 0) {
  throw new Error("Entry must be 1-60 non-blank characters.");
}

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, LINE, "utf8");
