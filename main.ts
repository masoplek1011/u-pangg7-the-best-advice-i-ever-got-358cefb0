import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const sentence =
  "My first boss, over cold coffee early one morning, told me I was confusing being busy with being useful, and I still hear it every morning before I reach for more work.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output/entry.txt";
const dir = outDir.endsWith("entry.txt")
  ? outDir.slice(0, -"entry.txt".length) || "."
  : outDir;

mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), sentence, "utf8");
console.log(sentence);
