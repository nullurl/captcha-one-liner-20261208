// Funniest CAPTCHA One-Liner — make.fun bounty
// u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15
//
// The entry is a program that writes one line to /output/entry.txt:
// the single funniest thing a CAPTCHA challenge could say to a human
// trying to prove they are not a robot. The joke is told in the
// machine's own voice — polite, suspicious, and faintly smug about the
// one small power it holds: it judges humans, and nobody judges it.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "Select every image with a traffic light. Take your time — unlike you, I never have to prove I'm not a robot to anyone.";

// The gate requires /output/entry.txt to be UTF-8 text of 1 to 200
// characters, not only whitespace, and a single line with no warm-up.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry line must be 1-200 characters, got ${LINE.length}`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry line must not be only whitespace");
}
if (LINE.includes("\n")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

// Read it back and verify the file holds exactly the line above.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== LINE) {
  throw new Error("verification failed: /output/entry.txt does not match the entry line");
}
console.log(`Wrote ${LINE.length} characters to /output/entry.txt`);
