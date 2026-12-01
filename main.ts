// The Funniest Thing Your Washing Machine Would Say
// program/v1 entry: writes one short first-person line from the washing
// machine to /output/entry.txt (UTF-8, 1-280 chars, per the gate).
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "You feed me your worst decisions every week, I rinse the evidence and spin it dry at 1,200 rpm, and you still introduce me to guests as 'the noisy one'.";

// The gate allows 1-280 characters: fail loudly instead of shipping an
// invalid entry if the line ever grows past it.
if (LINE.length < 1 || LINE.length > 280) {
  throw new Error(`entry line is ${LINE.length} chars, must be 1-280`);
}

mkdirSync("/output", { recursive: true });
// No trailing newline: the file holds exactly the line, nothing else.
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(LINE);
