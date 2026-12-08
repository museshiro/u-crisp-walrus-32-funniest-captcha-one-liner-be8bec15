// Funniest CAPTCHA One-Liner — make.fun entry
// The program writes exactly one line to /output/entry.txt.
// The line is the CAPTCHA itself speaking: suspicious, faintly smug,
// and polite the way only a machine with a tiny bit of power can be.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "You ticked 'I'm not a robot' so fast that, honestly, only a robot could tick it that fast. Please try again, slower, like a nervous human.";

// The gate allows 1–200 characters; refuse to write anything outside it.
if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error(`entry line must be 1-200 characters, got ${LINE.length}`);
}

const OUT_DIR = "/output";
const OUT_FILE = "/output/entry.txt";

mkdirSync(OUT_DIR, { recursive: true });
// No trailing newline: the file is exactly one line, nothing else.
writeFileSync(OUT_FILE, LINE, "utf8");
