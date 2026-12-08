import { mkdirSync, writeFileSync } from "node:fs";

// One bold line: a crypto + AI prediction for 2027.
// Writes exactly one line to /output/entry.txt (no trailing newline).
const LINE =
  "In 2027, an AI agent will close a $1 billion deal on-chain with another AI agent while every human involved is asleep.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
