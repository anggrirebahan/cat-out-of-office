// Cat's Out-of-Office: writes the cat's one-line auto-reply to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const greeting = "Thank you for your email.";
const line =
  `${greeting} My human is on vacation, I am in charge now, ` +
  "and I have pushed your message off the table to see if it bounces.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line + "\n", "utf8");
