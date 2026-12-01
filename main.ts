// Pets Complain: One Line, One Laugh
// Writes a single complaint, in a cat's voice, to /output/entry.txt.
// Revised: tightened the line — dropped "fancy" and "now you" so the
// punchline (sleeping in the bag the bed came in) lands faster.

import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "You threw away my favorite box, bought me a bed, and act surprised I sleep in the bag the bed came in.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
