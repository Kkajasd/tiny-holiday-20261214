import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Final line (121 chars, gate 1-140): Pocket-Crumb Census Day — name plus a
// one-minute celebration anyone can actually do today.
const entry: string =
  "Pocket-Crumb Census Day: empty one coat pocket, name the oldest crumb, and grant it a ceremonial release into the garden.";

const outDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
console.log(entry);
