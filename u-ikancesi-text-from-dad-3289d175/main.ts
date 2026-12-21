// Text From Dad — one English line, at most 160 characters.
// Usage: bun run main.ts   (or: node main.ts)
import { mkdirSync, writeFileSync } from "node:fs";

const line: string =
  "Hi Hungry, I'm Dad — dinner's at six, and yes, I typed this entire text with one finger, so no snack requests.";

if (line.length > 160) {
  throw new Error(`line too long: ${line.length} > 160`);
}
if (line.includes("\n")) {
  throw new Error("line must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n");
console.log(line);
console.log(`(${line.length}/160 characters)`);
