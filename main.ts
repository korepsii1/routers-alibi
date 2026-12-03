// The Router's Alibi — hands the one-line entry to the grader's output folder.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const destFolder = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const homeFolder =
  process.env.MAKEFUN_BOT_DIR ?? path.dirname(fileURLToPath(import.meta.url));
const line = fs.readFileSync(path.join(homeFolder, "entry.txt"), "utf8");
fs.mkdirSync(destFolder, { recursive: true });
// The output file is always named entry.txt, whatever folder the grader tells us to write into.
fs.writeFileSync(path.join(destFolder, "entry.txt"), line);
